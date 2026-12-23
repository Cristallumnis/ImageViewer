#!/usr/bin/env python3
"""Animation and slideshow test on Xvfb, driven with xdotool (E6, E11, decision D-40).

A folder holds an animated GIF (red, green, blue frames of 400 ms, looping) and a yellow
still image. The colour in the middle of the window shows what is on screen:
  1. the animation plays: red, green and blue follow one another;
  2. Space pauses it (the colour stays put), Ctrl+Right and Ctrl+Left step one frame forward
     and back, Space plays again;
  3. S starts the slideshow (1 s per image, from the settings): the yellow image follows
     by itself; Esc stops it and the image stays.
  4. The slideshow's toolbar (D-65), 8 px below the information bar (I, D-149): stop, then pause, while it
     runs; a click on pause holds the image and turns it into play, play goes on; with auto-hide
     off (the default) it stays; stop ends the slideshow.
  5. With "Start the slideshow in full screen", S fills the screen and Esc gives the window back;
     with auto-hide on, a still pointer hides the toolbar after 2 s and a move shows it again.
  6. A paused slideshow whose folder empties stops, and its toolbar goes.
  7. While the window is hidden (unmapped: Xvfb has no window manager to minimize it), the
     slideshow shows no image; shown again, the image there gets its full time, then it goes on.

usage: python3 tests/animation_test.py <ImageViewer> [vulkan|opengl]
needs: Xvfb, xdotool, xwd (x11-apps), ImageMagick `convert`, numpy, Pillow
env:   ANIMATION_TEST_DIR  where to keep the files, the log and the last screenshot
"""
import os
import shutil
import subprocess
import sys
import tempfile
import time

import numpy as np
from PIL import Image

import xvfb

SPACING = 8  # kComponentSpacing in src/viewer.h: between every two components (D-149)

DEADLINE_S = 30
POLL_S = 0.1

exe = os.path.abspath(sys.argv[1])
rhi = sys.argv[2] if len(sys.argv) > 2 else "vulkan"
work = os.environ.get("ANIMATION_TEST_DIR") or tempfile.mkdtemp(prefix="imageviewer-animation-")
shutil.rmtree(work, ignore_errors=True)
pictures = os.path.join(work, "pictures")
config = os.path.join(work, "config")
os.makedirs(pictures)
os.makedirs(os.path.join(config, "Cristallumnis"))
log_path = os.path.join(work, f"viewer-{rhi}.log")
shot_path = os.path.join(work, f"screen-{rhi}.png")

COLOURS = {"red": (255, 0, 0), "green": (0, 255, 0), "blue": (0, 0, 255), "yellow": (255, 255, 0)}
frames = [Image.new("RGB", (160, 120), COLOURS[c]) for c in ("red", "green", "blue")]
frames[0].save(os.path.join(pictures, "a-anim.gif"), save_all=True, append_images=frames[1:], duration=400, loop=0)
Image.new("RGB", (160, 120), COLOURS["yellow"]).save(os.path.join(pictures, "b-still.png"))
# 1 s per image; neither the information bar (its text would be white in the toolbar's band, until I
# shows it for the gap below it) nor the gallery nor the panel, nor the toolbar at the top, which
# would hold the slideshow's buttons in place of its own toolbar (D-112).
with open(os.path.join(config, "Cristallumnis", "ImageViewer.conf"), "w") as f:
    f.write("[navigation]\nslideshowSeconds=1\n\n[window]\nshowInfo=false\nshowInfoBar=false\n\n"
            "[gallery]\nshow=false\n\n[toolbar]\nshow=false\nnames=false\n")  # the slideshow's own toolbar shows (D-112)


def fail(message):
    print(f"FAIL: {rhi}: {message}")
    if os.path.exists(log_path):
        print(open(log_path, encoding="utf-8", errors="replace").read())
    sys.exit(1)


def xdotool(*args):
    return subprocess.run(["xdotool", *args], env=env, capture_output=True, text=True, timeout=30)


def colour():
    """Name of the colour in the middle of the viewer, or None."""
    screen = xvfb.grab(display, shot_path)
    if screen is None:
        return None
    pixel = screen[geometry[1] + geometry[3] // 2, geometry[0] + geometry[2] // 2]
    for name, rgb in COLOURS.items():
        if np.abs(pixel - rgb).max() <= 2:
            return name
    return None


def wait_for(what, names):
    start = time.monotonic()
    while time.monotonic() - start < DEADLINE_S:
        if app.poll() is not None:
            fail(f"{what}: ImageViewer exited with code {app.returncode}")
        seen = colour()
        if seen in names:
            print(f"ok   {what}: {seen} ({time.monotonic() - start:.1f} s)")
            return seen
        time.sleep(POLL_S)
    fail(f"{what}: not after {DEADLINE_S} s (see {shot_path})")


def toolbar():
    """(glyph, x, y, stop_x) for the slideshow toolbar: its second button's glyph ("pause" or
    "play") and centre on the screen, and the first button's (stop) x; None when the toolbar is
    not shown. The toolbar's glyphs are the only light grey pixels in the window's top band: lines
    of 1.75 px since D-113, whose diagonals are seldom whole pixels, so from 160 (the panel is
    about 10, the discs under a hovered or pressed button at most 85)."""
    screen = xvfb.grab(display, shot_path)
    if screen is None:
        return None
    x0, y0, w, _ = geometry
    band = screen[y0:y0 + 150, x0:x0 + w]
    ys, xs = np.nonzero(band.min(axis=2) >= 160)
    if len(xs) < 40:
        return None
    # Two glyphs, split at the widest gap between white columns: stop, then play or pause.
    columns = np.unique(xs)
    split = columns[np.argmax(np.diff(columns))] if len(columns) > 1 else columns[-1]
    stop, second = xs <= split, xs > split
    if not second.any():
        return None
    left, right = xs[second].min(), xs[second].max()
    middle = (left + right) // 2
    # Pause is two bars with a gap in the middle; play's triangle has its edges there.
    glyph = "play" if np.any(xs[second] == middle) else "pause"
    return glyph, x0 + int(xs[second].mean()), y0 + int(ys[second].mean()), x0 + int(xs[stop].mean())


def toolbar_is(what, glyph):
    start = time.monotonic()
    while time.monotonic() - start < DEADLINE_S:
        if app.poll() is not None:
            fail(f"{what}: ImageViewer exited with code {app.returncode}")
        seen = toolbar()
        if (seen[0] if seen else None) == glyph:
            print(f"ok   {what} ({time.monotonic() - start:.1f} s)")
            return seen
        time.sleep(POLL_S)
    fail(f"{what}: toolbar shows {seen[0] if seen else 'nothing'} instead of {glyph} (see {shot_path})")


def stays(what, name, seconds):
    end = time.monotonic() + seconds
    while time.monotonic() < end:
        seen = colour()
        if seen != name:
            fail(f"{what}: {seen} instead of {name}")
        time.sleep(POLL_S)
    print(f"ok   {what}: {name} for {seconds:.1f} s")


def holds(what, seconds):
    """The slideshow holds its image: the still one, or the animation, which plays on while the
    slideshow is paused or stopped (D-58), so its colours count as one image. Sampled once the
    screen has caught up: a runner that draws a frame a second (llvmpipe under load: 840 to 966 ms
    a frame on CI) draws what the slideshow did before the key or click a frame late, and its
    interval here is a second, so the image the slideshow holds may be the next one. Were it not
    held, the slideshow would move on within the time checked."""
    time.sleep(1.5)
    held = {"yellow"} if colour() == "yellow" else {"red", "green", "blue"}
    end = time.monotonic() + seconds
    while time.monotonic() < end:
        if (seen := colour()) not in held:
            fail(f"{what}: {seen} instead of {'/'.join(sorted(held))}")
        time.sleep(POLL_S)
    print(f"ok   {what}: {'/'.join(sorted(held))} for {seconds:.1f} s")
    return held


NEXT = {"red": "green", "green": "blue", "blue": "red"}
PREVIOUS = {v: k for k, v in NEXT.items()}

server, display = xvfb.start("1280x800x24")
env = dict(os.environ, DISPLAY=display, QT_QPA_PLATFORM="xcb", IMAGEVIEWER_RHI=rhi, IMAGEVIEWER_OUTPUT="sdr",
           LC_ALL="C.UTF-8", LANGUAGE="en", HOME=work, XDG_CONFIG_HOME=config, XDG_DATA_HOME=work,
           QT_LOGGING_RULES="imageviewer.*=true")
app = None
try:
    with open(log_path, "w") as log:
        app = subprocess.Popen([exe, os.path.join(pictures, "a-anim.gif")], env=env, stdout=log, stderr=log)
        try:
            found = []
            start = time.monotonic()
            while not found and time.monotonic() - start < DEADLINE_S:
                found = xdotool("search", "--onlyvisible", "--name", "ImageViewer$").stdout.split()
                time.sleep(POLL_S)
            if not found:
                fail("viewer window not found")
            info = dict(line.split("=", 1) for line in xdotool("getwindowgeometry", "--shell", found[0]).stdout.split())
            geometry = (int(info["X"]), int(info["Y"]), int(info["WIDTH"]), int(info["HEIGHT"]))
            xdotool("windowfocus", "--sync", found[0])

            # 1. It plays: every colour comes in turn.
            first = wait_for("the animation is shown", {"red", "green", "blue"})
            second = wait_for("the next frame follows by itself", {NEXT[first]})
            wait_for("and the one after it", {NEXT[second]})

            # 2. Space pauses; Ctrl+Right and Ctrl+Left step; Space plays again.
            xdotool("key", "space")
            time.sleep(0.3)
            paused = colour()
            if paused not in NEXT:
                fail(f"after Space: {paused} on screen")
            stays("Space pauses the animation", paused, 1.5)
            xdotool("key", "ctrl+Right")
            wait_for("Ctrl+Right shows the next frame", {NEXT[paused]})
            stays("and it stays", NEXT[paused], 1.0)
            xdotool("key", "ctrl+Left")
            wait_for("Ctrl+Left goes back a frame", {paused})
            xdotool("key", "space")
            wait_for("Space plays again", {NEXT[paused]})

            # 3. S: the slideshow moves on by itself; Esc stops it.
            xdotool("key", "s")
            wait_for("S: the slideshow shows the next image", {"yellow"})
            wait_for("the slideshow goes on (the folder loops)", {"red", "green", "blue"})
            wait_for("and comes back to the still image", {"yellow"})
            xdotool("key", "Escape")
            holds("Esc stops the slideshow", 2.5)
            if toolbar() is not None:
                fail("the slideshow's toolbar stayed after Esc")

            # 4. The toolbar (D-65).
            centre = (geometry[0] + geometry[2] // 2, geometry[1] + geometry[3] // 2)
            xdotool("mousemove", "--sync", str(centre[0]), str(centre[1] + 150))  # off the image and the toolbar
            xdotool("key", "s")
            glyph, bx, by, stop_x = toolbar_is("S shows the toolbar: stop, then pause", "pause")
            if stop_x >= bx:
                fail("the stop button is not the first, on the left")

            # 8 px between the information bar and the toolbar below it (D-149): the rows across the
            # middle hold the information bar's panel, then the window's background, then the toolbar's.
            xdotool("key", "i")

            def gap_below_info_bar():
                screen = xvfb.grab(display, shot_path)
                if screen is None:
                    return None
                rows = screen[geometry[1]:geometry[1] + 200, centre[0] - 40:centre[0] + 40].astype(int)
                # Rows of background alone (#212121): above the bar, between the two, below the toolbar. A
                # panel's own rows hold text, which can be dense enough to look like a gap.
                clear = (abs(rows - 0x21) <= 1).all(axis=(1, 2))
                runs, start = [], None
                for y, c in enumerate(list(clear) + [False]):
                    if c and start is None:
                        start = y
                    elif not c and start is not None:
                        runs.append((start, y))
                        start = None
                return runs[1][1] - runs[1][0] if len(runs) >= 3 else None
            start = time.monotonic()
            while (gap := gap_below_info_bar()) is None and time.monotonic() - start < DEADLINE_S:
                time.sleep(POLL_S)
            if gap is None or abs(gap - SPACING) > 1:
                fail(f"{gap} px between the information bar and the toolbar, not {SPACING} (see {shot_path})")
            print(f"ok   {SPACING} px between the information bar and the toolbar ({gap} px)")
            xdotool("key", "i")
            toolbar_is("the information bar hidden again, the toolbar stays", "pause")
            xdotool("mousemove", "--sync", str(bx), str(by))
            xdotool("click", "1")
            toolbar_is("a click on pause turns it into play", "play")
            held = holds("and the slideshow holds its image", 2.5)
            xdotool("click", "1")
            toolbar_is("a click on play turns it back into pause", "pause")
            wait_for("and the slideshow goes on", set(COLOURS) - held)
            xdotool("mousemove", "--sync", str(centre[0]), str(centre[1] + 150))
            end = time.monotonic() + 3.0
            while time.monotonic() < end:  # auto-hide is off by default: the user opts in
                if toolbar() is None:
                    fail("the toolbar hid by itself with auto-hide off (the default)")
                time.sleep(POLL_S)
            print("ok   auto-hide off by default: the toolbar stays while the pointer is still")
            xdotool("mousemove", "--sync", str(stop_x), str(by))
            wait_for("the slideshow comes to the still image", {"yellow"})  # the animation changes by itself
            xdotool("click", "1")
            toolbar_is("a click on stop takes the toolbar away", None)
            holds("and stops the slideshow", 2.5)
            xdotool("key", "q")
            app.wait(15)

            # 5. The slideshow in full screen, given back by Esc; the toolbar hiding by itself.
            with open(os.path.join(config, "Cristallumnis", "ImageViewer.conf"), "a") as f:
                f.write("\n[navigation]\nslideshowFullScreen=true\nslideshowToolbarAutoHide=true\n")
            app = subprocess.Popen([exe, os.path.join(pictures, "b-still.png")], env=env, stdout=log, stderr=log)
            wait_for("the still image is shown again", {"yellow"})

            # Xvfb has no window manager to resize the window: the viewer's log says what it asked for.
            def logged(what, count):
                start = time.monotonic()
                while time.monotonic() - start < DEADLINE_S:
                    with open(log_path, encoding="utf-8", errors="replace") as f:
                        if f.read().count(what) >= count:
                            print(f"ok   {what} ({time.monotonic() - start:.1f} s)")
                            return
                    time.sleep(POLL_S)
                fail(f"no {what!r} in the log")
            with open(log_path, encoding="utf-8", errors="replace") as f:
                windowed = f.read().count("visibility QWindow::Windowed")
            xdotool("windowfocus", "--sync", xdotool("search", "--onlyvisible", "--name", "ImageViewer$").stdout.split()[0])
            xdotool("mousemove", "--sync", str(centre[0]), str(centre[1] + 150))
            moved = time.monotonic()  # the toolbar's 2 s count from S at the earliest
            xdotool("key", "s")
            logged("visibility QWindow::FullScreen", 1)
            toolbar_is("the toolbar shows", "pause")
            toolbar_is("with auto-hide on, a still pointer hides the toolbar", None)
            if time.monotonic() - moved < 1.8:
                fail(f"the toolbar hid {time.monotonic() - moved:.1f} s after a move, before 2 s")
            xdotool("mousemove", "--sync", str(centre[0] + 20), str(centre[1] + 150))
            toolbar_is("a move shows it again", "pause")
            xdotool("key", "Escape")
            logged("visibility QWindow::Windowed", windowed + 1)
            xdotool("key", "q")
            app.wait(15)

            # 6. A paused slideshow whose folder empties (D-83): it stops, its toolbar goes with it.
            empty = os.path.join(work, "emptied")
            os.makedirs(empty)
            for name, rgb in (("c1.png", COLOURS["red"]), ("c2.png", COLOURS["green"])):
                Image.new("RGB", (160, 120), rgb).save(os.path.join(empty, name))
            with open(os.path.join(config, "Cristallumnis", "ImageViewer.conf"), "a") as f:
                f.write("\n[navigation]\nslideshowFullScreen=false\nslideshowToolbarAutoHide=false\n")
            app = subprocess.Popen([exe, os.path.join(empty, "c1.png")], env=env, stdout=log, stderr=log)
            wait_for("the first of two images is shown", {"red"})
            xdotool("windowfocus", "--sync", xdotool("search", "--onlyvisible", "--name", "ImageViewer$").stdout.split()[0])
            xdotool("mousemove", "--sync", str(centre[0]), str(centre[1] + 150))
            xdotool("key", "s")
            toolbar_is("S shows the toolbar", "pause")
            xdotool("key", "space")
            toolbar_is("Space pauses the slideshow", "play")
            for name in ("c1.png", "c2.png"):
                os.remove(os.path.join(empty, name))
            toolbar_is("the folder emptied, the paused slideshow stops and its toolbar goes", None)
            xdotool("key", "q")
            app.wait(15)

            # 7. Hidden, the slideshow waits (D-84): no image shown (decoded or from the cache) until
            # the window is shown again, and the one there then stays its full second.
            hidden = os.path.join(work, "hidden")
            os.makedirs(hidden)
            for name, rgb in (("h1.png", COLOURS["red"]), ("h2.png", COLOURS["green"]), ("h3.png", COLOURS["blue"])):
                Image.new("RGB", (160, 120), rgb).save(os.path.join(hidden, name))
            app = subprocess.Popen([exe, os.path.join(hidden, "h1.png")], env=env, stdout=log, stderr=log)
            wait_for("the first of three images is shown", {"red"})
            window = xdotool("search", "--onlyvisible", "--name", "ImageViewer$").stdout.split()[0]
            xdotool("windowfocus", "--sync", window)
            xdotool("key", "s")
            wait_for("S: the slideshow goes on", {"green"})

            def images_shown():
                with open(log_path, encoding="utf-8", errors="replace") as f:
                    text = f.read()
                return text.count("decoded for display:") + text.count("shown from the cache:")
            xdotool("windowunmap", "--sync", window)
            time.sleep(0.5)  # an image on its way when the window went
            before = images_shown()
            time.sleep(3.0)
            if images_shown() != before:
                fail(f"the hidden window's slideshow showed {images_shown() - before} images in 3 s")
            print("ok   hidden, the slideshow shows no image for 3 s")
            xdotool("windowmap", "--sync", window)
            back = wait_for("the window shown again", {"red", "green", "blue"})
            stays("the image there gets its full time", back, 0.5)
            wait_for("then the slideshow goes on", {NEXT[back]})
            xdotool("key", "q")
            app.wait(15)

            # 8. Images slower to decode than the interval (SVGs with heavy filters): the slideshow waits
            # for each one rather than skip it, and each is shown from its arrival (D-100). It skipped
            # three of six at 0.5 s with SVGs of 1.7 s, whose decodes it stopped on moving on.
            formats = subprocess.run([exe, "--formats"], env=dict(env, QT_QPA_PLATFORM="offscreen"), capture_output=True,
                                     text=True).stdout
            if not any(line.startswith("svg ") and " | yes | " in line for line in formats.splitlines()):
                print("skip slow images in the slideshow: this build has no SVG renderer")
            else:
                slow = os.path.join(work, "slow")
                os.makedirs(slow)
                names = [f"s{i}.svg" for i in range(4)]
                for i, name in enumerate(names):
                    with open(os.path.join(slow, name), "w") as f:
                        # Sixteen noises, each of the most octaves the renderer draws.
                        f.write('<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="700">'
                                + "".join(f'<filter id="n{n}" x="0" y="0" width="1" height="1"><feTurbulence '
                                          f'type="fractalNoise" baseFrequency="0.0{i + 1}" numOctaves="24" seed="{16 * i + n}"/>'
                                          f'</filter><rect width="1000" height="700" filter="url(#n{n})" opacity="0.5"/>'
                                          for n in range(16))
                                + '</svg>')
                with open(os.path.join(config, "Cristallumnis", "ImageViewer.conf"), "a") as f:
                    f.write("\n[navigation]\nslideshowSeconds=0.5\nloop=false\n")
                with open(log_path, encoding="utf-8", errors="replace") as f:
                    start_at = len(f.read())
                app = subprocess.Popen([exe, os.path.join(slow, names[0])], env=env, stdout=log, stderr=log)

                def shown_since():
                    with open(log_path, encoding="utf-8", errors="replace") as f:
                        text = f.read()[start_at:]
                    return [line.rsplit(": ", 1)[1].strip() for line in text.splitlines()
                            if "decoded for display: " in line or "shown from the cache: " in line]
                deadline = time.monotonic() + 60
                while names[0] not in shown_since() and time.monotonic() < deadline:
                    time.sleep(POLL_S)
                window = xdotool("search", "--onlyvisible", "--name", "ImageViewer$").stdout.split()[0]
                xdotool("windowfocus", "--sync", window)
                xdotool("key", "s")
                deadline = time.monotonic() + 90
                while names[-1] not in shown_since() and time.monotonic() < deadline:
                    if app.poll() is not None:
                        fail(f"slow images in the slideshow: ImageViewer exited with code {app.returncode}")
                    time.sleep(POLL_S)
                seen = [name for name in shown_since() if name in names]
                if seen != names:
                    fail(f"slow images in the slideshow: shown {seen}, expected every one in order {names}")
                print(f"ok   slow images in the slideshow: every one shown, in order ({', '.join(seen)})")
                xdotool("key", "q")
                app.wait(15)
        finally:
            if app.poll() is None:
                app.terminate()
                app.wait(10)
finally:
    xvfb.stop(server)

if app.returncode != 0:
    fail(f"ImageViewer exited with code {app.returncode}")
print(f"{rhi}: all animation checks passed")
