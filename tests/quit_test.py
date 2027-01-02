#!/usr/bin/env python3
"""Quit test on macOS: the application menu's Quit must end the process cleanly.

The viewer opens an image in a folder of test images (so the neighbours are being preloaded)
and is quit the way users quit a Mac application: ImageViewer > Quit ImageViewer in the menu
bar, then Cmd+Q, then a "quit" Apple event, whichever this machine lets a script send. The
test fails when the process ends with a signal or a non-zero code, or when macOS wrote a
crash report for it. Two rounds: right after the image appears (a preload is usually still
decoding) and after the application has gone idle. A failing round is run again under lldb,
which prints every thread's backtrace at the crash. A viewer still running after a quit
that was sent fails too; only a machine that refuses every route skips the test.
In the idle round, first the menu bar (D-96, D-136): its menus and every item, in order (the Edit
menu as it is shown, opened), with none of AppKit's own (Enter Full Screen, Start Dictation,
Emoji & Symbols, AutoFill, Writing Tools), Image's A/B Comparison where the build has it (D-140, D-142); the application
menu's Check for Updates, About ImageViewer, a separator, Settings… (our words, not Qt's
"Preferences..."), a separator, and no Services (D-139); the keys its items show; About and
Settings open their windows; an item chosen with the mouse gives its command once, and so does a
key that an item shows, whichever of the window and the menu bar takes it (the viewer's log of its
commands); Edit's first item reads Undo, then Undo Move to Trash once the image is moved to the
trash, and Undo again once that is undone through it (D-139); Window > Fill maximizes the window to
the screen's free area, not full screen, and Window > Center puts it in the middle of that area, a
tenth of it free on every side (D-152, D-158); ⌘F fills it again; from full screen, Center and ⌘F
leave full screen first and then place the window as they do (D-158). Then the window's close button,
which must quit the viewer as before. Each round checks the theme (D-164): the first follows the
system's scheme in its own palette, the idle round chooses the other one, which macOS must give.

Meant for CI machines: macOS keeps preferences in cfprefsd, which no environment variable
redirects, so the viewer runs with the user's own preferences and saves its session there.

usage: python3 tests/quit_test.py <ImageViewer.app/Contents/MacOS/ImageViewer>
env:   QUIT_TEST_DIR  where to keep the images and the logs (default: a temp dir)
"""
import glob
import os
import re
import shutil
import subprocess
import sys
import tempfile
import time

DEADLINE_S = 60
EXIT_S = 20

exe = os.path.abspath(sys.argv[1])
here = os.path.dirname(os.path.abspath(__file__))
work = os.environ.get("QUIT_TEST_DIR") or tempfile.mkdtemp(prefix="imageviewer-quit-")
folder = os.path.join(work, "images")
os.makedirs(folder, exist_ok=True)
for name in os.listdir(os.path.join(here, "data")):
    shutil.copy(os.path.join(here, "data", name), folder)
image = os.path.join(folder, "p3red16.png")
reports = os.path.expanduser("~/Library/Logs/DiagnosticReports")


def crash_reports():
    return set(glob.glob(os.path.join(reports, "ImageViewer*"))) | set(glob.glob("/Library/Logs/DiagnosticReports/ImageViewer*"))


# The themes (the owner, D-164), which macOS gives to every window, menu and dialog of the application:
# the first round follows the system's scheme, the idle round chooses the other one. Chosen in the
# viewer's preferences as its Settings save them: QSettings keeps "window/theme" as "window.theme" in
# the domain of the organization's reversed domain and the application's name `[code: qsettings_mac.cpp]`.
PREFERENCES = "com.cristallumnis.ImageViewer"
system_scheme = []  # the system's, as the round that follows it found it


def choose_theme(theme):
    subprocess.run(["defaults", "write", PREFERENCES, "window.theme", "-string", theme], check=True, timeout=30)


def osascript(script):
    result = subprocess.run(["osascript", "-e", script], capture_output=True, text=True, timeout=30)
    return result.returncode == 0, (result.stdout + result.stderr).strip()


# The menu bar on macOS (D-136): its menus, and each one's items in order ("missing value": a separator).
MENUS = ["Apple", "ImageViewer", "File", "Edit", "View", "Image", "Color & HDR", "Jump to", "Window", "Help"]
ITEMS = {  # the context menu's groups, in its order and its words (D-137), but Edit's (D-139)
    "File": ["Open…", "Open Recent", "Show in Finder", "Open With", "missing value", "Rename…", "Move to Trash…",
             "Delete Permanently…"],
    "Edit": ["Undo", "missing value", "Copy Image", "Copy File Path"],  # "Undo" with nothing to undo
    "View": ["Magnifier", "Zoom In", "Zoom Out", "Lock Zoom", "missing value", "Fit to Window", "Fit to Width",
             "Fit to Height", "Fill Window", "Actual Size (100 %)", "missing value", "Gallery", "Toolbar",
             "Information Panel", "Information Bar", "Grid Lines", "Checkerboard Background", "missing value",
             "Slideshow"],
    "Image": ["Rotate Left", "Rotate Right", "missing value", "Flip Horizontally", "Flip Vertically"],
    "Color & HDR": ["Increase Exposure (+½ EV)", "Decrease Exposure (−½ EV)", "Reset Exposure",
                    "Tone Mapping (BT.2390)", "HDR Gain Map", "missing value", "Highlight Altered Pixels", "False Color",
                    "Gamut Warning", "Warning Gamut", "Waveform", "missing value",
                    "Color Picker"],  # the gain maps (D-183), the HDR quality checks (D-169, D-172)
    "Jump to": ["First Image", "Last Image", "missing value", "Previous Image", "Next Image", "missing value", "Pause",
                "Previous Frame", "Next Frame"],
    "Window": ["Minimize", "Fill", "Center", "Full Screen"],  # the owner's order (D-152)
    "Help": ["About ImageViewer", "About Qt"],
}
# The A/B comparison's submenu heads the Image menu, a separator after it (the owner, D-142), where this build
# has it (IMAGEVIEWER_COMPARISON, D-140).
if "--compare" in subprocess.run([exe, "--help"], capture_output=True, text=True, timeout=60).stdout:
    ITEMS["Image"][:0] = ["A/B Comparison", "missing value"]
# Keys the items show: the character and the modifiers as the accessibility API gives them
# (0: ⌘; 8: no ⌘): the plain key wherever a command has one (the owner, D-158).
KEYS = [("File", "Open…", "O", 8), ("View", "Gallery", "G", 8), ("Window", "Full Screen", "F", 8),
        ("Window", "Minimize", "M", 8), ("Window", "Fill", "F", 0), ("Edit", "Copy Image", "C", 0),
        ("Color & HDR", "HDR Gain Map", "D", 8)]


def command_count(log_path, command):
    """How many times the viewer has given a command, by its log (imageviewer.commands)."""
    text = open(log_path, encoding="utf-8", errors="replace").read()
    return sum(1 for line in text.splitlines() if line.rstrip().endswith(f"imageviewer.commands: command {command}"))


def once(log_path, command, action):
    """"" when `action` makes the viewer give `command` exactly once, otherwise what it did."""
    before = command_count(log_path, command)
    ok, output = action()
    if not ok:
        return f"could not be sent: {output}"
    for _ in range(20):
        time.sleep(0.25)
        if command_count(log_path, command) > before:
            break
    time.sleep(1.5)  # a second time would come by now
    given = command_count(log_path, command) - before
    return "" if given == 1 else f"gave {command} {given} times"


def free_area():
    """The main screen's free area, its visibleFrame, as [x, y, width, height] from the screen's top-left;
    None when this machine lets no script read it."""
    script = ('ObjC.import("AppKit"); var s = $.NSScreen.mainScreen; var f = s.frame, v = s.visibleFrame; '
              '[v.origin.x, f.size.height - v.origin.y - v.size.height, v.size.width, v.size.height].join(" ")')
    try:
        result = subprocess.run(["osascript", "-l", "JavaScript", "-e", script], capture_output=True, text=True, timeout=30)
    except subprocess.TimeoutExpired:
        return None
    try:
        numbers = [int(round(float(n))) for n in result.stdout.split()] if result.returncode == 0 else []
    except ValueError:
        return None
    return numbers if len(numbers) == 4 else None


def check_menu_bar(pid, log_path):
    """The menu bar (D-96, D-136): None when this machine lets no script read the menu bar,
    otherwise "" or what is wrong; every menu's differences are reported together."""
    process = f'tell application "System Events" to tell (first process whose unix id is {pid})\n'
    app_menu = "menu 1 of menu bar item 2 of menu bar 1"
    ok, menus = osascript(process + "set frontmost to true\nname of every menu bar item of menu bar 1\nend tell")
    if not ok:
        print(f"menu bar not readable: {menus}")
        return None
    problems = []
    if menus.split(", ") != MENUS:
        problems.append(f"the menu bar shows {menus!r}, not {MENUS!r}")
    ok, names = osascript(process + f"name of every menu item of {app_menu}\nend tell")
    items = names.split(", ") if ok else []
    expected = ["Check for Updates", "About ImageViewer", "missing value", "Settings…", "missing value"]
    if items[:5] != expected:
        problems.append(f"the application menu begins {items[:5]!r}, not {expected!r}")
    if "Services" in items or any(a == b == "missing value" for a, b in zip(items, items[1:])):
        problems.append(f"the application menu has Services, or two separators together: {items!r}")
    for menu, expected in ITEMS.items():
        ok, names = osascript(process + f'name of every menu item of menu 1 of menu bar item "{menu}" of menu bar 1\nend tell')
        items = names.split(", ") if ok else [names]
        if menu == "Edit":
            # As it is shown: AppKit adds items of its own (AutoFill, Writing Tools), which the viewer
            # removes before the menu opens; closed, the menu may hold them for a moment.
            if items != expected:
                print(f"menu bar: Edit, closed: {items!r}")
            ok, names = osascript(process + 'set frontmost to true\nclick menu bar item "Edit" of menu bar 1\ndelay 0.5\n'
                                            'set shown to name of every menu item of menu 1 of menu bar item "Edit" of menu bar 1\n'
                                            'key code 53\nreturn shown\nend tell')
            items = names.split(", ") if ok else [names]
        if menu == "Help":  # the system's search field, when it shows, is an item without a name
            items = [item for item in items if item != "missing value"]
        if menu == "File":  # without the confirmation of Settings, Move to Trash has no "…"
            items = ["Move to Trash…" if item == "Move to Trash" else item for item in items]
        if items != expected:
            problems.append(f"the {menu} menu has {items!r}, not {expected!r}")
        else:
            print(f"menu bar: {menu}: {len(items)} items as expected")
    for menu, item, char, modifiers in KEYS:
        where = f'menu item "{item}" of menu 1 of menu bar item "{menu}" of menu bar 1'
        ok, shown = osascript(process + f'{{value of attribute "AXMenuItemCmdChar" of {where}, '
                                        f'value of attribute "AXMenuItemCmdModifiers" of {where}}}\nend tell')
        if shown.lower() != f"{char}, {modifiers}".lower():
            problems.append(f"{menu} > {item} shows the key {shown!r}, not {char!r} with modifiers {modifiers}")
    if problems:
        return "; ".join(problems)
    print("menu bar: every menu, item and key as expected")

    # A key an item shows gives its command once (a plain key, Shift and ⌘), and so does an item chosen
    # with the mouse, in a menu and in a submenu; each twice, which leaves the viewer as it was.
    def keystroke(key, using=""):
        return lambda: osascript(process + f'set frontmost to true\nkeystroke "{key}"{using}\nend tell')

    def click(path):
        return lambda: osascript(process + f"set frontmost to true\nclick {path}\nend tell")

    view = 'menu 1 of menu bar item "View" of menu bar 1'
    grid = f'menu 1 of menu item "Grid Lines" of {view}'
    for label, command, action in (
            ("G", "Gallery", keystroke("g")), ("G again", "Gallery", keystroke("g")),
            ("Shift+L", "MoreGridLines", keystroke("l", " using {shift down}")),
            ("Cmd+L", "FewerGridLines", keystroke("l", " using {command down}")),
            ("View > Gallery", "Gallery", click(f'menu item "Gallery" of {view}')),
            ("View > Gallery again", "Gallery", click(f'menu item "Gallery" of {view}')),
            ("View > Grid Lines > More Grid Lines", "MoreGridLines", click(f'menu item "More Grid Lines" of {grid}')),
            ("View > Grid Lines > Fewer Grid Lines", "FewerGridLines", click(f'menu item "Fewer Grid Lines" of {grid}')),
            ("Edit > Copy File Path", "CopyPath", click('menu item "Copy File Path" of menu 1 of menu bar item "Edit" of menu bar 1'))):
        if failure := once(log_path, command, action):
            return f"{label}: {failure}"
        print(f"menu bar: {label} gives {command} once")

    # Window > Fill and Center (the owner, D-152): Fill maximizes the window, not full screen, to the screen's
    # free area; Center puts it in the middle of that area, a tenth of it free on every side, its frame
    # included (D-158). Fill's frame is that area, which Center's is checked against (±2 px). Then ⌘F, Fill's
    # key, fills it again; and from full screen, Center and ⌘F leave it first, as Minimize does (D-158).
    window_menu = 'menu 1 of menu bar item "Window" of menu bar 1'

    def frame():
        ok, value = osascript(process + "get {position, size} of window 1\nend tell")
        numbers = [int(round(float(n))) for n in re.findall(r"-?\d+(?:\.\d+)?", value)] if ok else []
        return numbers if len(numbers) == 4 else None

    def settled():
        last = None
        for _ in range(40):
            time.sleep(0.25)
            now = frame()
            if now is not None and now == last:
                return now
            last = now
        return last

    before = settled()
    if failure := once(log_path, "FillScreen", click(f'menu item "Fill" of {window_menu}')):
        return f"Window > Fill: {failure}"
    filled = settled()
    ok, full = osascript(process + 'value of attribute "AXFullScreen" of window 1\nend tell')
    if before is None or filled is None or (ok and full == "true") or filled[2] * filled[3] < before[2] * before[3]:
        return f"Window > Fill took the window from {before} to {filled} (full screen: {full})"
    if failure := once(log_path, "CenterWindow", click(f'menu item "Center" of {window_menu}')):
        return f"Window > Center: {failure}"
    centred = settled()
    # The screen's free area itself, NSScreen's visibleFrame (Qt's availableGeometry()): the frame macOS
    # gives a filled window can be a few pixels shorter, and not always the same (681 px of 684 from the
    # first window on CI's runner, 684 from a centred one), which a tenth of it then misses by 3 px. From
    # the top-left, as the accessibility API gives a window's frame.
    area = free_area() or filled

    def fills(frame):
        """The window maximized to the free area: at its corner, as wide and high or up to 4 px shorter."""
        return (frame is not None and all(abs(a - b) <= 2 for a, b in zip(frame[:2], area[:2]))
                and all(0 <= b - a <= 4 for a, b in zip(frame[2:], area[2:])))
    x, y, w, h = area
    mx, my = round(w * 0.1), round(h * 0.1)
    expected = [x + mx, y + my, w - 2 * mx, h - 2 * my]
    if centred is None or any(abs(a - b) > 2 for a, b in zip(centred, expected)):
        return (f"Window > Center put the window at {centred} (position, size), not {expected}, in the free area {area} "
                f"(the filled window: {filled})")
    print(f"menu bar: Fill fills the free area {area} ({filled}); Center puts the window at {centred}, a tenth free on every side")

    def full_screen():
        ok, value = osascript(process + 'value of attribute "AXFullScreen" of window 1\nend tell')
        return ok and value == "true"

    def until_full_screen(wanted):
        for _ in range(60):
            time.sleep(0.25)
            if full_screen() == wanted:
                return True
        return False

    if failure := once(log_path, "FillScreen", keystroke("f", " using {command down}")):
        return f"Cmd+F: {failure}"
    if not fills(now := settled()):
        return f"Cmd+F put the window at {now}, not the free area {area}"
    for label, command, action, place, placed in (
            ("Window > Center", "CenterWindow", click(f'menu item "Center" of {window_menu}'), f"centred {centred}",
             lambda frame: frame is not None and all(abs(a - b) <= 2 for a, b in zip(frame, centred))),
            ("Cmd+F", "FillScreen", keystroke("f", " using {command down}"), f"the free area {area}", fills)):
        if failure := once(log_path, "FullScreen", keystroke("f")):
            return f"F, before {label} from full screen: {failure}"
        if not until_full_screen(True):
            return f"F did not put the window in full screen before {label}"
        if failure := once(log_path, command, action):
            return f"{label} in full screen: {failure}"
        if not until_full_screen(False):
            return f"{label} in full screen did not leave full screen"
        if not placed(now := settled()):
            return f"{label} in full screen put the window at {now}, not {place}"
        print(f"menu bar: {label} in full screen leaves it and puts the window at {now}")

    # Edit's first item (the owner, D-139): "Undo" while there is nothing to undo, "Undo Move to Trash"
    # once the image is in the trash (File > Move to Trash, its confirmation, when it asks, accepted
    # with Return, its default button), and "Undo" again once the item itself has undone it.
    edit = 'menu 1 of menu bar item "Edit" of menu bar 1'

    def first_edit_item():
        ok, name = osascript(process + f'set frontmost to true\nclick menu bar item "Edit" of menu bar 1\ndelay 0.5\n'
                                       f'set shown to name of menu item 1 of {edit}\nkey code 53\nreturn shown\nend tell')
        return name if ok else f"unreadable: {name}"

    def windows():
        ok, count = osascript(process + "count of windows\nend tell")
        return int(count) if ok and count.isdigit() else 0

    ok, output = osascript(process + 'set frontmost to true\nclick (first menu item of menu 1 of menu bar item "File" '
                                     'of menu bar 1 whose name starts with "Move to Trash")\nend tell')
    if not ok:
        return f"File > Move to Trash could not be chosen: {output}"
    for _ in range(40):
        time.sleep(0.25)
        if not os.path.exists(image):
            break
        if windows() > 1:  # the confirmation (Return alone, without it, would be Rename's key)
            osascript(process + "set frontmost to true\nkey code 36\nend tell")
            for _ in range(20):
                time.sleep(0.25)
                if not os.path.exists(image):
                    break
            break
    if os.path.exists(image):
        return "File > Move to Trash did not move the image to the trash"
    if (name := first_edit_item()) != "Undo Move to Trash":
        return f"with the image in the trash, Edit's first item reads {name!r}, not 'Undo Move to Trash'"
    if failure := once(log_path, "UndoTrash", click(f'menu item "Undo Move to Trash" of {edit}')):
        return f"Edit > Undo Move to Trash: {failure}"
    if not os.path.exists(image):
        return "Edit > Undo Move to Trash did not bring the image back"
    if (name := first_edit_item()) != "Undo":
        return f"once undone, Edit's first item reads {name!r}, not 'Undo'"
    print("menu bar: Edit's first item reads Undo, Undo Move to Trash with the image in the trash, Undo once undone")

    for menu_path, item, title in ((app_menu, "About ImageViewer", "About ImageViewer"), (app_menu, "Settings…", "Settings"),
                                   ('menu 1 of menu bar item "Help" of menu bar 1', "About ImageViewer", "About ImageViewer")):
        ok, output = osascript(process + f'click menu item "{item}" of {menu_path}\nend tell')
        if not ok:
            return f"the menu item {item} could not be chosen: {output}"
        for _ in range(20):
            time.sleep(0.5)
            ok, windows = osascript(process + "name of every window\nend tell")
            if ok and title in windows.split(", "):
                break
        else:
            return f"the menu item {item} opened no {title} window (windows: {windows!r})"
        osascript(process + "key code 53\nend tell")  # Escape closes it
        for _ in range(20):
            time.sleep(0.5)
            ok, windows = osascript(process + "name of every window\nend tell")
            if ok and title not in windows.split(", "):
                break
        else:
            return f"the {title} window did not close on Escape"
        print(f"menu bar: {item} opens the {title} window")
    return ""


def quit_routes(pid, close_button):
    process = f"(first process whose unix id is {pid})"
    if close_button:  # the window's red button quits the viewer (the owner, D-96)
        yield "close button", (
            f'tell application "System Events" to tell {process}\n'
            "set frontmost to true\n"
            'click (first button of window 1 whose subrole is "AXCloseButton")\n'
            "end tell")
    yield "application menu", (
        f'tell application "System Events" to tell {process}\n'
        "set frontmost to true\n"
        'click (first menu item of menu 1 of menu bar item 2 of menu bar 1 whose name starts with "Quit")\n'
        "end tell")
    yield "Cmd+Q", (
        f'tell application "System Events"\nset frontmost of {process} to true\n'
        'keystroke "q" using command down\nend tell')
    yield "quit Apple event", 'tell application id "com.cristallumnis.imageviewer" to quit'


def run_round(label, settle_s, debugger=False):
    log_path = os.path.join(work, f"viewer-{label}.log")
    theme = "system"
    if label.startswith("idle"):
        theme = "light" if system_scheme == ["dark"] else "dark"
    choose_theme(theme)
    env = dict(os.environ, LANG="en_US.UTF-8",
               QT_LOGGING_RULES="imageviewer.*=true;qt.qpa.application=true",
               QT_MESSAGE_PATTERN="%{time process} %{category}: %{message}")
    before = crash_reports()
    command = [exe, image]
    if debugger:
        # On a crash, lldb's batch mode runs the -k commands: all threads' backtraces.
        command = ["lldb", "--batch", "-o", "run", "-k", "thread backtrace all", "-k", "quit 1", "--", exe, image]
    with open(log_path, "w") as log:
        app = subprocess.Popen(command, env=env, stdout=log, stderr=log)
        start = time.monotonic()
        shown = False
        while time.monotonic() - start < DEADLINE_S and app.poll() is None:
            time.sleep(0.3)
            text = open(log_path, encoding="utf-8", errors="replace").read()
            if "decoded for display" in text or "shown from the cache" in text:
                shown = True
                break
        pid = app.pid
        if debugger and shown:
            found = subprocess.run(["pgrep", "-n", "-x", "ImageViewer"], capture_output=True, text=True).stdout.split()
            shown = bool(found)
            pid = int(found[0]) if found else 0
        if not shown:
            app.kill()
            app.wait()
            print(open(log_path, encoding="utf-8", errors="replace").read())
            return f"{label}: the image was not shown within {DEADLINE_S} s (exit code {app.returncode})"
        time.sleep(settle_s)
        close_button = label == "idle"
        # Following the system, the system's own scheme and palette; the other theme chosen, its scheme
        # asked for and given, the system's own palette in it (Qt's own is never imposed on macOS).
        text = open(log_path, encoding="utf-8", errors="replace").read()
        followed = re.search(r"theme: (light|dark) following the system", text)
        if theme == "system" and followed and f"{followed[1]} palette: the system's" in text:
            system_scheme[:] = [followed[1]]
            print(f"ok   following the system: its {followed[1]} scheme, in the system's own palette")
        elif theme != "system" and all(line in text for line in (f"theme: {theme} chosen", f"color scheme: {theme}",
                                                                   f"{theme} palette: the system's")):
            print(f"ok   the {theme} theme chosen: its scheme asked for and given by macOS")
        else:
            app.kill()
            app.wait()
            print(text)
            return (f"{label}: following the system, the viewer was not in its scheme and palette" if theme == "system"
                    else f"{label}: the {theme} theme chosen, macOS did not give its scheme")
        if close_button and (failure := check_menu_bar(pid, log_path)):
            app.kill()
            app.wait()
            print(open(log_path, encoding="utf-8", errors="replace").read())
            return f"{label}: {failure}"
        used = None
        sent = []
        for route, script in quit_routes(pid, close_button):
            ok, output = osascript(script)
            print(f"{label}: {route}: {'sent' if ok else 'refused: ' + output}")
            if not ok:
                continue
            sent.append(route)
            try:
                app.wait(EXIT_S * (3 if debugger else 1))
                used = route
                break
            except subprocess.TimeoutExpired:
                print(f"{label}: still running {EXIT_S} s after {route}")
                if route == "close button":
                    app.kill()
                    app.wait()
                    return f"{label}: closing the window did not quit the viewer"
        if used is None:
            app.kill()
            app.wait()
            if sent:
                print(open(log_path, encoding="utf-8", errors="replace").read())
                return f"{label}: still running after the {', '.join(sent)}"
            return None  # nothing could quit it here: reported by the caller as skipped
    # ReportCrash writes the report a moment after the process ends.
    new_reports = []
    for _ in range(20):
        new_reports = sorted(crash_reports() - before)
        if new_reports or app.returncode == 0:
            break
        time.sleep(1)
    text = open(log_path, encoding="utf-8", errors="replace").read()
    print(text)
    for path in new_reports:
        print(f"--- {path}")
        with open(path, encoding="utf-8", errors="replace") as report:
            print("".join(report.readlines()[:300]))
    crashed = app.returncode != 0 or new_reports or (debugger and "stop reason = signal" in text)
    if crashed:
        return (f"{label}: quit through the {used} ended with code {app.returncode}"
                f"{' and a crash report' if new_reports else ''}")
    print(f"{label}: quit through the {used}: clean exit")
    return ""


failures = []
skipped = False
for label, settle_s in (("while-preloading", 0.0), ("idle", 3.0)):
    outcome = run_round(label, settle_s)
    if outcome is None:
        skipped = True
    elif outcome:
        failures.append(outcome)
        run_round(label + "-lldb", settle_s, debugger=True)  # for the backtraces only
subprocess.run(["defaults", "delete", PREFERENCES, "window.theme"], capture_output=True, timeout=30)  # as it was: Follow system
for failure in failures:
    print(f"FAIL: {failure}")
if skipped and not failures:
    print("::warning title=Quit test skipped::this machine refused every scripted way to quit an application")
sys.exit(1 if failures else 0)
