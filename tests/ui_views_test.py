#!/usr/bin/env python3
"""Interaction test on Xvfb, driven like a user with xdotool: what the window draws besides the
image's own pixels (D-102: split from tests/ui_test.py, whose harness tests/ui_driver.py both share):
  1. the title in the information bar's style with its fields (D-58); the gallery (D-60, D-65): G shows
     it, the current thumbnail on the highlight colour and the hovered one fainter, its tooltip
     (D-116), a click
     shows a thumbnail's image, the ring past the first image, the wheel scrolls, the tooltip follows
     the thumbnail under a still pointer after the wheel and the next image (D-124), a file saved
     again by an editor gets a new thumbnail (D-82), a folder that keeps changing gets every
     thumbnail (D-100), G hides it; large thumbnails and another highlight from the settings;
  2. an unreadable file shows the warning sign in the middle (D-63);
  3. the zoom's detail of an SVG (D-93, D-94, D-99): drawn at the zoom shown, sharp on the
     screen's pixel grid in every turn and mirror, 100 % by the document's own pixels;
  4. a folder of SVGs (D-94): one SVG worker per decoding thread, and the interface answers while
     they are read;
  5. the toolbar (D-87, D-112): T shows it, the information bar below it, a click on a button runs its
     command, Open Recent's menu under its button (D-125), the slideshow's buttons on it and the slideshow's own toolbar only without them, the
     "…" menu of a narrow window (D-148), Settings and Quit on the bar beside it (D-115); a double
     click on a row of the menu is never full screen, one on the image is;
  6. the color picker (D-115): K turns it on, the pointer a cross over the image (D-116), its
     swatch shows the pixel under the pointer as the image shows it, the checks outside the image, a click picks, the file's own value is read
     again, a click on a value copies it, Esc leaves it; a drag in a closed hand; the information
     panel's histogram and its choice from the panel (D-116);
  7. the magnifier (D-125 to D-127): Y turns it on and the picker off, its lens shows the pixels at 2:1 to
     32:1 through the wheel, its ring, Ctrl and the wheel its radius, never the view's zoom, both
     saved for the next launch, K and Esc leave it;
  8. the A/B comparison (D-140; a build without it skips this): B chosen with A, following A by name,
     100 % on B's pixels, the wipe's divider dragged, Shift+A, the toggle (a click and a double click
     flipping A and B, D-143; its hint how to flip them, kept while the pointer is on it, its "Don't
     show again", and the sides as they were in the next mode, D-145), the toolbar button's tooltip
     with its key, side by side and Show Comparison from its menu, the difference's band colour and
     legend, the mode shown chosen again turning it off, the picker on B, the arrows with pairs and an A without B, B's folder
     and file watched on disk, A off, Ctrl+A (with B chosen, and with none: B learnt against the A
     chosen); a B in A's folder moved by the arrows, Home and End, A staying, replaced when deleted (D-142);
     with A alone in its folder, B moved by the side zones and the slideshow; the magnifier and the
     picker's loupe beside B;
  9. the HDR quality checks (O7, D-169): Shift+C gives each luminance its zone's colour, striped above the
     display's peak, Shift+K the stripes of the colours outside the gamut the menu chooses, both saved
     (D-180), their legend at the bottom right (D-171); Shift+P the waveform above it, saved for the next
     launch, each of the image's columns at its luminance; at the left, where the Settings say so, both over
     the information panel and the color picker, all as wide as the widest, next to them where the window is
     not tall enough (D-170); the waveform, then the legend, gone without room; both themes; in the
     comparison, on A and B, the waveform the pointer's image's, none of them in the difference; Restore
     Defaults turns the three off;
  10. gain maps (D-183): a photograph whose base is its HDR version shows its SDR version on this SDR
     display; D shows the base and back, saved for the next launch, and in the comparison on A and B.
3 and 4 need the SVG renderer (scripts/build-svg.sh): a build without it skips them, CI fails.
The application runs with its own HOME, XDG_CONFIG_HOME and XDG_DATA_HOME (trash), so the
user's settings and trash are never touched.

usage: python3 tests/ui_views_test.py <ImageViewer> [vulkan|opengl]
needs: Xvfb, xdotool, xwd (x11-apps), ImageMagick `convert`, numpy, Pillow
env:   UI_TEST_DIR  where to keep the files, the log and the last screenshot (default: a temp dir)
"""
import os
import re
import shutil
import subprocess
import sys
import threading
import time

import numpy as np
from PIL import Image

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import gainmap_corpus
from ui_driver import (  # noqa: E402  the harness (D-102); it reads the command line
    MENU_SPACING, SPACING, edit_settings, exe, fail, find_dialog, focus_viewer, grab, launch, log_path, log_text, open_xfixes, rhi, server, settings_file,
    shot_path, stored, svg_renderer, viewer, wait_until, window_geometry, work, xdotool,
)
import xvfb  # noqa: E402

# The gallery starts hidden: G shows it (the first check), as after tests/ui_test.py's G.
edit_settings(("gallery", "show", "false"))

app = None
try:
    with open(log_path, "w") as log:
        try:
            # 1. The gallery (D-60, D-61, D-65). Twelve images in a 1280 px window: nine thumbnails of the
            # default 96 px, 8 px apart, centred, the current one in the middle; navigation loops, so
            # the gallery is a ring. A click shows a thumbnail's image, the wheel scrolls; behind the
            # current thumbnail and the one under the pointer, the highlight colour (emerald by
            # default; fainter under the pointer).
            gallery_dir = os.path.join(work, "gallery")
            os.makedirs(gallery_dir)
            for i in range(12):
                Image.new("RGB", (160, 120), (20 * i, 100, 200 - 15 * i)).save(os.path.join(gallery_dir, f"g{i + 1:02}.png"))
            edit_settings(("window", "title", "infoBar"))  # D-58: the information bar's fields, in its style
            app = launch([os.path.join(gallery_dir, "g01.png")], log)
            wait_until("the title shows the information bar's fields in its style",
                       lambda: re.fullmatch(r"g01\.png   ·   160 × 120   ·   .+ — ImageViewer", viewer()[0]) is not None)
            shown = lambda name: lambda: viewer()[0].startswith(name + "   ·   ")
            focus_viewer()
            xdotool("key", "g")
            wait_until("G shows the gallery and saves it", lambda: stored(r"(?m)^show=true$"))
            wid = xdotool("search", "--onlyvisible", "--name", "ImageViewer$").stdout.split()[0]
            xdotool("windowsize", "--sync", wid, "1280", "800")  # the session left a narrower window
            wait_until("the window is 1280 px wide", lambda: window_geometry()[2] == 1280)
            x, y, w, h = window_geometry()

            def slot_centre(slot, thumb=96, enlargement=0, centred=False):
                """Screen centre of a thumbnail: `slot` from the middle one (0), for an odd count; `centred`:
                the enlarged thumbnail grows about the bar's middle line (Center, D-159), else upward."""
                count = (w - 2 * 128 - 8 - enlargement) // (thumb + 8)
                count -= 1 - count % 2
                if count < 3:
                    fail(f"a {w} px window holds only {count} thumbnails of {thumb} px")
                # The zoom on, its room shared out among the gaps between the thumbnails while none is
                # enlarged, the bar's ends kept at 8 px (D-154, D-155).
                gap = 8 + enlargement / (count - 1)
                # Below the bar, the components' spacing (D-149), or, growing about its middle line, the
                # enlarged tile's reach, so that it touches the window's bottom (D-61, D-151), enlarged or
                # not (D-154); growing upward, the spacing (D-159).
                below = max(SPACING, enlargement // 2 + 3 - 8) if centred else SPACING
                return x + w // 2 + round(slot * (thumb + gap)), y + h - below - 8 - thumb // 2

            def tile_colour(centre_x, top):
                """The highlight above a thumbnail: 160 × 120 fills 96 × 72, the tile shows above it."""
                shot = grab()
                return shot[top + 5, centre_x] if shot is not None else None

            def emerald_at(opacity):
                """Emerald at `opacity` % over the gallery's bar (black at 75 % over the #212121 background, D-164)."""
                bar = 0x21 * (1 - round(75 * 2.55) / 255)
                a = round(opacity * 2.55) / 255
                return [c * a + bar * (1 - a) for c in (80, 200, 120)]

            def near(colour, expected):
                return colour is not None and all(abs(int(c) - e) <= 3 for c, e in zip(colour, expected))
            mx, my = slot_centre(0)
            xdotool("mousemove", "--sync", str(x + w // 2), str(y + h // 3))  # off the gallery
            # Waited for, not sampled once: a frame of llvmpipe takes up to 0.9 s on a busy runner.
            wait_until("the current thumbnail sits on an emerald tile at 75 %",
                       lambda: near(tile_colour(mx, my - 48), emerald_at(75)))
            hx, hy = slot_centre(2)
            xdotool("mousemove", "--sync", str(hx), str(hy))
            # Not enlarged: the zoom is off by default (D-81); 20 points fainter (D-85).
            wait_until("the thumbnail under the pointer sits on emerald at 55 %",
                       lambda: near(tile_colour(hx, hy - 48), emerald_at(55)))

            def gallery_tip():
                # Its tooltip (D-116) once the pointer rests on it: above the thumbnail, on the hover's
                # emerald; the column above it otherwise holds the background (the image is narrower).
                shot = grab()
                if shot is None:
                    return False
                column = shot[y + h // 2:hy - 60, hx, :3].astype(int)
                return int(((column[:, 1] - column[:, 0]) > 30).sum()) >= 10
            wait_until("resting on a thumbnail shows its tooltip above it", gallery_tip)
            xdotool("click", "1")
            wait_until("a click on a thumbnail two to the right shows g03.png", shown("g03.png"))
            xdotool("key", "Home")
            wait_until("Home shows g01.png, in the middle again", shown("g01.png"))
            lx, ly = slot_centre(-1)
            xdotool("mousemove", "--sync", str(lx), str(ly))
            xdotool("click", "1")
            wait_until("left of the first image, the ring shows the last: g12.png", shown("g12.png"))
            xdotool("key", "Home")
            wait_until("Home shows g01.png", shown("g01.png"))
            def tip_since(mark, name):
                """A tooltip naming `name` drawn since the log held `mark` characters (D-124)."""
                return lambda: re.search(r"(?m)tooltip: " + re.escape(name) + "   ·   ", log_text()[mark:]) is not None
            mark = len(log_text())
            xdotool("mousemove", "--sync", str(mx), str(my))
            wait_until("resting on the middle thumbnail shows g01.png's tooltip", tip_since(mark, "g01.png"))
            # Every tooltip hides by itself after 8 s, kTooltipTimeoutMs (the owner, D-154, D-155), and shows
            # again only once the pointer leaves what it names: not while it moves on the same thumbnail.
            shown_at, mark = time.monotonic(), len(log_text())
            wait_until("the tooltip hides by itself", lambda: "tooltip timed out" in log_text()[mark:])
            if not 7.0 < time.monotonic() - shown_at < 9.5:
                fail(f"the tooltip hid after {time.monotonic() - shown_at:.1f} s, not 8 s")
            mark = len(log_text())
            xdotool("mousemove", "--sync", str(mx + 3), str(my + 2))
            time.sleep(1.5)
            if "tooltip:" in log_text()[mark:]:
                fail("the tooltip that timed out showed again while the pointer stayed on its thumbnail")
            mark = len(log_text())
            xdotool("click", "--repeat", "2", "--delay", "100", "5")  # two wheel steps down
            # The pointer stays where it is: once the wheel stops, the thumbnail now under it shows its
            # tooltip after the usual delay, never the one it had before the scroll (D-124).
            wait_until("after the wheel, the thumbnail under the still pointer shows its tooltip: g03.png",
                       tip_since(mark, "g03.png"))
            xdotool("click", "1")
            wait_until("the wheel scrolls the gallery: two steps on, the middle shows g03.png", shown("g03.png"))
            # The next image recentres the gallery under the still pointer: the tooltip names the new
            # thumbnail there, g04.png, then g03.png again (D-124).
            mark = len(log_text())
            xdotool("key", "Right")
            wait_until("Right shows g04.png", shown("g04.png"))
            wait_until("the recentred gallery's thumbnail under the still pointer shows its tooltip: g04.png",
                       tip_since(mark, "g04.png"))
            mark = len(log_text())
            xdotool("key", "Left")
            wait_until("Left shows g03.png again", shown("g03.png"))
            wait_until("...and the thumbnail under the pointer, g03.png, its tooltip", tip_since(mark, "g03.png"))
            # An editor saves the image beside it as editors do, a new file renamed over the old one
            # (the folder changes): the listing's size and time (D-82) give it a new thumbnail, a
            # 96 × 72 field of the new colour around the slot's centre.
            Image.new("RGB", (160, 120), (250, 250, 0)).save(os.path.join(gallery_dir, ".g04.tmp"), format="PNG")
            os.replace(os.path.join(gallery_dir, ".g04.tmp"), os.path.join(gallery_dir, "g04.png"))
            nx, ny = slot_centre(1)

            def rewritten_thumbnail():
                shot = grab()
                return shot is not None and np.abs(shot[ny, nx] - (250, 250, 0)).max() <= 2
            wait_until("a file saved again by an editor gets a new thumbnail", rewritten_thumbnail)
            xdotool("key", "g")
            wait_until("G again hides the gallery", lambda: stored(r"(?m)^show=false$"))
            xdotool("key", "q")
            app.wait(15)

            # A folder that keeps changing (a download beside the images, a tethered camera; D-100):
            # every listing dropped the thumbnails being decoded, so images slower to decode (6000 px,
            # about 1.4 s here) than the changes came (every 0.4 s, each one listed once the folder has
            # been still for 300 ms) never got one. Now only a thumbnail of a file found changed is.
            churn_dir = os.path.join(work, "churn")
            os.makedirs(churn_dir)
            rng = np.random.default_rng(7)
            blocks = np.kron(rng.integers(0, 216, size=(8, 8, 3), dtype=np.uint8), np.ones((750, 750, 1), dtype=np.uint8))
            blocks += rng.integers(0, 40, size=blocks.shape, dtype=np.uint8)
            Image.fromarray(blocks).save(os.path.join(churn_dir, "c0.png"), compress_level=1)
            del blocks
            for i in range(1, 5):
                shutil.copy(os.path.join(churn_dir, "c0.png"), os.path.join(churn_dir, f"c{i}.png"))
            edit_settings(("gallery", "show", "true"))
            stop_churn = threading.Event()

            def churn():
                n = 0
                while not stop_churn.wait(0.4):
                    with open(os.path.join(churn_dir, f"note-{n}.txt"), "w") as f:
                        f.write("x")
                    n += 1
            threading.Thread(target=churn, daemon=True).start()
            app = launch([os.path.join(churn_dir, "c0.png")], log)
            try:
                wait_until("c0.png shown with the gallery", shown("c0.png"))
                x, y, w, h = window_geometry()

                def churned_thumbnails():
                    # Five 96 px thumbnails of 8 × 8 coloured blocks, centred: drawn ones vary (a
                    # deviation of about 60), the placeholders of thumbnails still being decoded do not
                    # (at most 32, the current one's highlight).
                    shot = grab()
                    if shot is None:
                        return False
                    for slot in range(-2, 3):
                        cx, cy = slot_centre(slot)
                        if shot[cy - 30:cy + 30, cx - 30:cx + 30].std() < 45:
                            return False
                    return True
                wait_until("in a folder changing every 0.4 s, every slow image gets its thumbnail", churned_thumbnails)
            finally:
                stop_churn.set()
            xdotool("key", "q")
            app.wait(15)

            # A JPEG's thumbnail is read reduced (D-111): a 3648 x 2736 photograph is read at an eighth
            # of its size (456 x 342, twice the 228 px the gallery asks for) instead of pixel by pixel,
            # and the thumbnail is still the whole image, turned as its EXIF says (orientation 6: the
            # stored bottom left, blue, comes top left).
            reduced_dir = os.path.join(work, "reduced")
            os.makedirs(reduced_dir)
            quadrants = np.zeros((2736, 3648, 3), dtype=np.uint8)
            quadrants[:1368, :1824], quadrants[:1368, 1824:] = (230, 30, 30), (30, 200, 30)   # red, green
            quadrants[1368:, :1824], quadrants[1368:, 1824:] = (30, 30, 230), (230, 220, 30)  # blue, yellow
            exif = Image.Exif()
            exif[0x0112] = 6
            Image.fromarray(quadrants).save(os.path.join(reduced_dir, "p1.jpg"), quality=90, exif=exif)
            del quadrants
            for i in (0, 2, 3, 4):
                Image.new("RGB", (160, 120), (90, 90, 90)).save(os.path.join(reduced_dir, f"p{i}.png"))
            before = len(log_text())
            app = launch([os.path.join(reduced_dir, "p0.png")], log)
            wait_until("p0.png shown with the gallery", shown("p0.png"))
            time.sleep(1)  # the window has taken its size
            x, y, w, h = window_geometry()
            xdotool("mousemove", "--sync", str(x + w // 2), str(y + h // 3))  # off the gallery
            jx, jy = slot_centre(-1)  # five images, all in view in their order: the second, left of the middle

            def turned_quadrants():
                # 72 x 96 in its 96 px place: a quadrant's middle is 18 px and 24 px from the centre.
                shot = grab()
                if shot is None:
                    return False
                expected = {(-18, -24): (30, 30, 230), (18, -24): (230, 30, 30), (18, 24): (30, 200, 30), (-18, 24): (230, 220, 30)}
                return all(abs(int(c) - e) <= 12 for (dx, dy), colour in expected.items()
                           for c, e in zip(shot[jy + dy, jx + dx][:3], colour))
            wait_until("a JPEG's thumbnail shows the whole image, turned as its EXIF says", turned_quadrants)
            if not re.search(r'"p1\.jpg": 456x342, read', log_text()[before:]):
                fail("the JPEG's thumbnail was not read at an eighth of its size (456 x 342)")
            print("ok   a JPEG's thumbnail is read at an eighth of its size, and shows the whole image turned as its EXIF says")
            xdotool("key", "q")
            app.wait(15)

            # Large thumbnails (128 px) in ruby, enlarged by the most (100 px) about the bar's middle line
            # (Center, D-159), chosen in the settings.
            edit_settings(("gallery", "show", "true"), ("gallery", "thumbnailSize", "128"), ("app", "highlight", "#e0115f"),
                          ("gallery", "zoom", "true"), ("gallery", "enlargement", "100"), ("gallery", "position", "center"))
            app = launch([os.path.join(gallery_dir, "g01.png")], log)
            wait_until("g01.png shown with the gallery", shown("g01.png"))
            xdotool("windowsize", "--sync", xdotool("search", "--onlyvisible", "--name", "ImageViewer$").stdout.split()[0],
                    "1280", "800")
            wait_until("the window is 1280 px wide", lambda: window_geometry()[2] == 1280)
            x, y, w, h = window_geometry()
            mx, my = slot_centre(0, thumb=128, enlargement=100, centred=True)
            xdotool("mousemove", "--sync", str(x + w // 2), str(y + h // 3))

            def ruby(colour):
                return colour is not None and colour[0] > colour[1] + 60 and colour[0] > colour[2] + 20
            wait_until("the highlight follows the setting: ruby", lambda: ruby(tile_colour(mx, my - 64)))

            # The zoom on, no thumbnail enlarged: the bar already at the enlarged tile's reach above the
            # window's bottom, 100 / 2 + 3 - 8 = 45 px (the owner, D-154: never rising with the pointer),
            # and as wide as with one enlarged: five of 128 px, 5 · 136 + 8 + 100 = 788 px.
            reach, bar_left, bar_row = 45, x + (w - 788) // 2, y + h - 45 - 72

            def bar_placed():
                shot = grab()
                if shot is None:
                    return False
                free = shot[y + h - reach:y + h, mx, :3].astype(int)
                bar = shot[y + h - reach - 1, mx, :3].astype(int)
                outside = shot[bar_row, bar_left - 2, :3].astype(int)
                inside = shot[bar_row, bar_left + 2, :3].astype(int)
                return (int(abs(free - 0x21).max()) <= 2 and int(abs(bar - 0x21).max()) > 6
                        and int(abs(outside - 0x21).max()) <= 2 and int(abs(inside - 0x21).max()) > 6)
            wait_until(f"the zoom on, the bar {reach} px above the window's bottom and 788 px wide", bar_placed)
            rx, ry = slot_centre(1, thumb=128, enlargement=100, centred=True)
            xdotool("mousemove", "--sync", str(rx), str(ry))

            def tile_at_bottom():
                # 228 px enlarged, its tile 3 px around: it reaches past the components' spacing, down to
                # the window's bottom row, the bar risen by that reach, the spacing's one exception (D-61, D-151).
                shot = grab()
                if shot is None:
                    return False
                pixel = shot[y + h - 1, rx]
                return pixel[0] > pixel[1] + 40 and pixel[0] > pixel[2] + 10
            wait_until("enlarged by 100 px, the hovered thumbnail's tile reaches the window's bottom", tile_at_bottom)
            wait_until("a thumbnail enlarged, the bar at the same height and as wide", bar_placed)
            # The information panel the components' spacing above the bar, the zoom on as off; the enlarged
            # thumbnail reaches over it (the owner, D-157): the bar's top 45 + 144 px above the bottom.
            bar_top = y + h - reach - 144
            xdotool("key", "p")

            def panel_above_the_bar(present=True):
                shot = grab()
                if shot is None:
                    return False
                gap = shot[bar_top - SPACING:bar_top, x + SPACING + 20, :3].astype(int)
                panel = shot[bar_top - SPACING - 1, x + SPACING + 20, :3].astype(int)
                return int(abs(gap - 0x21).max()) <= 2 and (int(abs(panel - 0x21).max()) > 6) == present
            wait_until(f"the zoom on, the information panel {SPACING} px above the bar", panel_above_the_bar)
            xdotool("key", "p")
            wait_until("P again: the panel goes", lambda: panel_above_the_bar(False))
            xdotool("click", "1")
            wait_until("128 px thumbnails: a click on the next one shows g02.png", shown("g02.png"))
            xdotool("key", "q")
            app.wait(15)

            # Growing upward (Above, the default, the owner, D-159): the bar the components' spacing above
            # the window's bottom, a thumbnail enlarged or not; the enlarged square's bottom where it was
            # (the images are 160 × 120, centred in their squares: the tile shows above and below them), its
            # tile 100 + 3 - 8 = 95 px above the bar and never below it.
            edit_settings(("gallery", "position", "above"))
            app = launch([os.path.join(gallery_dir, "g01.png")], log)
            wait_until("g01.png shown with the gallery", shown("g01.png"))
            xdotool("windowsize", "--sync", xdotool("search", "--onlyvisible", "--name", "ImageViewer$").stdout.split()[0],
                    "1280", "800")
            wait_until("the window is 1280 px wide", lambda: window_geometry()[2] == 1280)
            x, y, w, h = window_geometry()
            xdotool("mousemove", "--sync", str(x + w // 2), str(y + h // 3))
            reach, bar_row = SPACING, y + h - SPACING - 72
            mx, my = slot_centre(0, thumb=128, enlargement=100)
            wait_until(f"growing upward, the zoom on, the bar {SPACING} px above the window's bottom and 788 px wide",
                       bar_placed)
            rx, ry = slot_centre(1, thumb=128, enlargement=100)
            xdotool("mousemove", "--sync", str(rx), str(ry))
            square_bottom = y + h - SPACING - 8  # 8 px inside the bar, enlarged or not

            def grown_upward():
                shot = grab()
                if shot is None:
                    return False
                top = shot[square_bottom - 228 + 4, rx]  # the tile above the image, inside the 228 px square
                bottom = shot[square_bottom - 4, rx]     # the tile below the image, at its square's bottom
                free = shot[y + h - SPACING:y + h, rx, :3].astype(int)  # nothing below the bar

                def hovered(pixel):  # the hovered tile, a little fainter than the current one's (D-85)
                    return pixel[0] > pixel[1] + 40 and pixel[0] > pixel[2] + 10
                return hovered(top) and hovered(bottom) and int(abs(free - 0x21).max()) <= 2
            wait_until("enlarged by 100 px, the hovered square grows upward from its bottom, nothing below the bar",
                       grown_upward)
            wait_until("a thumbnail enlarged, the bar where it was and as wide", bar_placed)
            xdotool("key", "q")
            app.wait(15)

            # 2. An error (D-63): a file that cannot be read shows the warning sign in the middle
            # of the window, its message below it; the sign's amber is drawn exactly in SDR.
            broken = os.path.join(work, "broken.png")
            with open(broken, "wb") as f:
                f.write(b"\x89PNG\r\n\x1a\nnot an image")
            app = launch([broken], log)

            def warning_in_the_middle():
                screen = grab()
                if screen is None:
                    return False
                x, y, w, h = window_geometry()
                ys, xs = np.nonzero(np.all(screen[y:y + h, x:x + w] == (255, 196, 0), axis=2))
                # The sign above the middle (the message is below it), centred across.
                return len(xs) > 2000 and abs(xs.mean() - w / 2) < 3 and h / 2 - 160 < ys.mean() < h / 2
            wait_until("an unreadable file shows the warning sign in the middle", warning_in_the_middle)
            xdotool("key", "q")
            app.wait(15)

            # 5. The toolbar (D-87, D-112): T shows it at the top margin and saves it, the information bar
            # below it; a click on a button runs its command; while the slideshow runs, its button is
            # stop and pause, and the slideshow's own toolbar does not show, until the toolbar hides.
            # The default bar with Open Recent chosen (off at first, D-127) is 810 px wide: Open, Open
            # Recent | First, Previous, Slideshow, Next, Last | the rotations, flips, color picker and
            # magnifier | checkerboard, gallery, full screen | Settings, Quit, buttons of 40 px 2 apart and
            # separators of 13 px, 6 px inside the panel.
            edit_settings(("gallery", "show", "false"),
                          ("toolbar", "buttons", "Open,OpenRecent,Separator,First,Previous,Slideshow,Next,Last,Separator,"
                           "RotateCounterclockwise,RotateClockwise,FlipHorizontal,FlipVertical,ColorPicker,Magnifier,"
                           "Separator,Checkerboard,Gallery,FullScreen,Separator,Settings,Quit"))
            app = launch([os.path.join(gallery_dir, "g01.png")], log)
            wait_until("g01.png shown without the gallery", shown("g01.png"))
            focus_viewer()
            xdotool("key", "t")
            wait_until("T shows the toolbar and saves it", lambda: stored(r"(?ms)^\[toolbar\]\n(?:[^\[]*\n)?show=true$"))
            x, y, w, h = window_geometry()
            left, middle = x + (w - 810) // 2, y + SPACING + 26  # the bar's left edge, its buttons' middle row
            panel = 0x21 * (1 - round(75 * 2.55) / 255)  # black at 75 % over the background (D-164)

            def bars_at_top():
                # The toolbar's panel at the top margin (in the first separator's slot, above its line),
                # the background in the 8 px below it (D-149), the information bar's panel below that.
                shot = grab()
                if shot is None:
                    return False
                cx = x + w // 2
                return (abs(int(shot[y + 20, left + 94][0]) - panel) <= 3 and abs(int(shot[y + SPACING + 52 + SPACING // 2, cx][0]) - 0x21) <= 2
                        and abs(int(shot[y + SPACING + 52 + SPACING + 3, cx][0]) - panel) <= 3)
            wait_until(f"the toolbar at the top margin, the information bar {SPACING} px below it", bars_at_top)
            xdotool("mousemove", "--sync", str(left + 247), str(middle))  # Next

            def toolbar_tip():
                # Drawn by us (D-116): 8 px under the bar, below the button, on the hover's colour (the
                # highlight, ruby since section 1, over the panels' black), where the grey background
                # is without it.
                shot = grab()
                if shot is None:
                    return False
                tip = shot[y + SPACING + 52 + SPACING + 4, left + 247][:3].astype(int)
                return int(tip.max() - tip.min()) > 30
            wait_until("resting on a button shows its tooltip, 8 px under the bar, on the hover's colour", toolbar_tip)
            xdotool("click", "1")
            wait_until("a click on the toolbar's Next shows g02.png", shown("g02.png"))
            # Open Recent (D-125): its menu, the context menu's own, under its button; its first file is
            # the one opened last, g01.png, which the keys choose.
            xdotool("mousemove", "--sync", str(left + 68), str(middle))  # Open Recent
            xdotool("click", "1")
            time.sleep(1)  # the menu shown
            xdotool("key", "Down", "Return")
            wait_until("Open Recent on the toolbar: its menu's first file, g01.png, opens", shown("g01.png"))
            xdotool("mousemove", "--sync", str(left + 247), str(middle))  # Next again
            xdotool("click", "1")
            wait_until("Next shows g02.png again", shown("g02.png"))

            def slideshow_toolbar():
                """The slideshow's own toolbar below the information bar: narrow, in the middle, so a column
                a little left of the middle crosses it (52 rows) where one further left, which crosses the
                toolbar and the information bar as that one does, holds the background; None before a frame."""
                shot = grab()
                if shot is None:
                    return None
                near = np.abs(shot[y:y + 260, x + w // 2 - 30, 0].astype(int) - 0x21) > 6
                far = np.abs(shot[y:y + 260, x + w // 2 - 200, 0].astype(int) - 0x21) > 6
                return bool((near & ~far).sum() > 40)
            xdotool("mousemove", "--sync", str(x + w // 2), str(y + h // 2))
            xdotool("key", "s")
            time.sleep(1.5)  # frames to draw what would show
            if slideshow_toolbar():
                fail("the slideshow's own toolbar shows while the toolbar holds its buttons")
            print("ok   S: the slideshow's buttons on the toolbar, not its own toolbar as well")
            # Stop where start was, pause after it: the bar, one button wider, moved 21 px left.
            xdotool("mousemove", "--sync", str(left - 21 + 205), str(middle))  # stop
            xdotool("click", "1")
            xdotool("key", "t")
            wait_until("T hides the toolbar and saves it", lambda: stored(r"(?ms)^\[toolbar\]\n(?:[^\[]*\n)?show=false$"))
            xdotool("mousemove", "--sync", str(x + w // 2), str(y + h // 2))
            time.sleep(1.5)
            if slideshow_toolbar():
                fail("the slideshow still runs after the toolbar's stop")
            print("ok   the toolbar's stop ends the slideshow")
            xdotool("key", "s")
            wait_until("without the toolbar, the slideshow shows its own toolbar", lambda: slideshow_toolbar())
            xdotool("key", "s")
            # A window of 644 px holds the bar up to the horizontal flip with "…" after it, then Settings
            # and Quit, which stay on the bar after their separator (589 px of 628, D-115, D-149): the vertical
            # flip, the color picker, the magnifier, the checkerboard, the gallery and full screen go
            # under "…", whose menu lists them below it (D-113), in the menus' look (D-148): 4 px below
            # the bar (MenuStyle::kMenuSpacing, D-152), 6 inside, 32 a row; a click on a row runs its command.
            xdotool("key", "t")
            wait_until("T shows the toolbar again", lambda: stored(r"(?ms)^\[toolbar\]\n(?:[^\[]*\n)?show=true$"))
            xdotool("windowsize", "--sync", xdotool("search", "--onlyvisible", "--name", "ImageViewer$").stdout.split()[0],
                    "644", "700")
            wait_until("the window is 644 px wide", lambda: window_geometry()[2] == 644)
            x, y, w, h = window_geometry()
            bar_left = x + (w - 589) // 2
            xdotool("mousemove", "--sync", str(bar_left + 468), str(y + SPACING + 26))  # "…"
            xdotool("click", "1")
            time.sleep(1)  # the menu shown
            xdotool("mousemove", "--sync", str(bar_left + 468), str(y + SPACING + 52 + MENU_SPACING + 6 + 3 * 32 + 16))  # its fourth row
            xdotool("click", "1")
            wait_until("the \"…\" menu's fourth row, the checkerboard, runs its command",
                       lambda: stored(r"(?m)^checkerboard=true$"))
            xdotool("mousemove", "--sync", str(bar_left + 521), str(y + SPACING + 26))  # Settings, still on the bar
            xdotool("click", "1")
            if not find_dialog("Settings"):
                fail("the Settings button beside \"…\" did not open Settings")
            print("ok   Settings and Quit stay on a narrow window's bar; Settings opens Settings")
            xdotool("key", "Escape")
            wait_until("Settings closes", lambda: not xdotool("search", "--onlyvisible", "--name", "^Settings$").stdout.split())
            # A double click on a row of the "…" menu is the row's click, then a click where the menu was:
            # never full screen (the review of 2026-12-07: it went full screen); one on the image is full
            # screen, and F leaves it.
            focus_viewer()
            mark = len(log_text())
            xdotool("mousemove", "--sync", str(bar_left + 468), str(y + SPACING + 26))  # "…"
            xdotool("click", "1")
            time.sleep(1)  # the menu shown
            xdotool("mousemove", "--sync", str(bar_left + 468), str(y + SPACING + 52 + MENU_SPACING + 6 + 3 * 32 + 16))  # its fourth row
            xdotool("click", "--repeat", "2", "--delay", "80", "1")
            wait_until("a double click on the menu's fourth row runs the checkerboard's command once",
                       lambda: stored(r"(?m)^checkerboard=false$"))
            time.sleep(1)
            if "command FullScreen" in log_text()[mark:]:
                fail("a double click on a row of the \"…\" menu went full screen")
            xdotool("mousemove", "--sync", str(x + w // 2), str(y + h // 2))
            xdotool("click", "--repeat", "2", "--delay", "80", "1")
            wait_until("a double click on the image: full screen", lambda: "command FullScreen" in log_text()[mark:])
            xdotool("key", "f")
            wait_until("F leaves it", lambda: log_text()[mark:].count("command FullScreen") == 2)
            # The size the next sections start from, which the session keeps (rememberGeometry).
            xdotool("windowsize", "--sync", xdotool("search", "--onlyvisible", "--name", "ImageViewer$").stdout.split()[0],
                    "1280", "800")
            wait_until("the window is 1280 px wide again", lambda: window_geometry()[2] == 1280)
            focus_viewer()
            xdotool("key", "q")
            app.wait(15)

            # 6. The color picker (D-115). An orange image and a 16-bit Display P3 one; the toolbar,
            # the checkerboard and the information bar off. K turns the picker on: its panel at the bottom
            # left, 190 px tall before a pick (the loupe, the swatches under it and the padding), the
            # swatch of the pixel under the pointer 10 px from its left, 130 from its top, 50 px a side
            # (D-116).
            picker_dir = os.path.join(work, "picker")
            os.makedirs(picker_dir)
            Image.new("RGB", (400, 300), (247, 145, 52)).save(os.path.join(picker_dir, "a-orange.png"))
            shutil.copy(os.path.join(os.path.dirname(os.path.abspath(__file__)), "data", "p3red16.png"),
                        os.path.join(picker_dir, "b-p3red16.png"))
            edit_settings(("toolbar", "show", "false"), ("window", "checkerboard", "false"),
                          ("window", "showInfoBar", "false"))
            before = len(log_text())
            app = launch([os.path.join(picker_dir, "a-orange.png")], log)
            wait_until("a-orange.png shown", lambda: "decoded for display: a-orange.png" in log_text()[before:])
            focus_viewer()
            x, y, w, h = window_geometry()
            pointer_hidden = open_xfixes()
            pointer = pointer_hidden.shape
            # Beside the image and off the side zones (100 px, the folder holds two images), moved
            # twice: a still pointer hides after 2 s (D-113), its image blank.
            xdotool("mousemove", "--sync", str(x + 201), str(y + h // 2))
            xdotool("mousemove", "--sync", str(x + 200), str(y + h // 2))
            time.sleep(0.3)
            arrow = pointer()
            xdotool("key", "k")
            xdotool("mousemove", "--sync", str(x + w // 2), str(y + h // 2))
            wait_until("while picking, the pointer is a cross over the image (D-116)", lambda: pointer() != arrow)
            time.sleep(0.3)
            cross = pointer()
            if cross == arrow or pointer_hidden():
                fail("while picking, the pointer over the image is not a cross")
            swatch = (x + SPACING + 35, y + h - SPACING - 190 + 155)  # the middle of the swatch under the pointer

            def swatch_is(colour):
                shot = grab()
                return shot is not None and tuple(int(v) for v in shot[swatch[1], swatch[0]][:3]) == colour
            wait_until("K: the swatch shows the pixel under the pointer as the image does",
                       lambda: swatch_is(tuple(int(v) for v in grab()[y + h // 2, x + w // 2][:3]))
                       and swatch_is((247, 145, 52)))
            xdotool("mousemove", "--sync", str(x + 40), str(y + 40))  # beside the image

            def checks():
                shot = grab()
                if shot is None:
                    return False
                a, b = shot[swatch[1], swatch[0]][:3].astype(int), shot[swatch[1], swatch[0] + 5][:3].astype(int)
                return abs(a - b).max() > 10 and abs(a - (247, 145, 52)).max() > 30
            wait_until("beside the image, the swatch shows the checkerboard", checks)
            xdotool("mousemove", "--sync", str(x + w // 2 + 30), str(y + h // 2 + 20))
            xdotool("click", "1")
            wait_until("a click picks the pixel: its values in sRGB and Lab, no file's value for 8-bit sRGB",
                       lambda: re.search(r"picked a-orange\.png HEX=#F79134; RGB=rgb\(247, 145, 52\); HSL=hsl\(29, 92%, 59%\); "
                                         r"HSV=hsv\(29, 79%, 97%\); CMYK=cmyk\(0%, 41%, 79%, 3%\); "
                                         r"Lab=lab\(70\.3% 34\.8 63\.1\); Pixel=\d+, \d+$",
                                         log_text()[before:], re.MULTILINE) is not None)
            # The picked panel: its values on the right; the first, HEX, copied by a click on it.
            time.sleep(1)
            panel_top = y + h - SPACING - int(re.findall(r"picker panel (\d+) px", log_text())[-1]) \
                if re.search(r"picker panel \d+ px", log_text()) else None
            if panel_top is None:
                fail("the picker's panel did not report its height")
            xdotool("mousemove", "--sync", str(x + SPACING + 260), str(panel_top + 10 + 8))
            xdotool("click", "1")
            wait_until("a click on HEX copies it", lambda: "copied: #F79134" in log_text()[before:])
            # The P3 image: its file's own 16-bit codes, read again.
            xdotool("mousemove", "--sync", str(x + w // 2), str(y + h // 2))
            xdotool("key", "Right")
            wait_until("b-p3red16.png shown", lambda: re.search(r"(decoded for display|shown from the cache): b-p3red16\.png",
                                                                 log_text()[before:]) is not None)
            xdotool("mousemove", "--sync", str(x + w // 2 + 1), str(y + h // 2 + 1))
            xdotool("click", "1")
            wait_until("a pixel of the P3 image: the file's value read again, 16-bit Display P3 red",
                       lambda: "file value: 65535, 0, 0 (16-bit)" in log_text()[before:])
            xdotool("key", "Escape")

            def no_panel():  # the window's background where the panel's bottom left corner was
                shot = grab()
                return shot is not None and abs(int(shot[y + h - SPACING - 6, x + SPACING + 6][0]) - 0x21) <= 2
            wait_until("Esc leaves the picker: its panel goes", no_panel)
            # A drag holds the image in a closed hand, whatever the mode (the owner, D-116): the image
            # enlarged past the window, a press and a move; released, the arrow again.
            xdotool("key", "Left")
            xdotool("key", "plus", "plus", "plus", "plus", "plus")
            time.sleep(1)
            xdotool("mousemove", "--sync", str(x + w // 2), str(y + h // 2))
            xdotool("mousedown", "1")
            xdotool("mousemove", "--sync", str(x + w // 2 + 40), str(y + h // 2 + 40))
            wait_until("dragging the image, the pointer is a closed hand", lambda: pointer() not in (arrow, cross))
            hand = pointer()
            xdotool("mouseup", "1")
            # A move shows the pointer, which hides when still (D-113's delay, 2 s).
            xdotool("mousemove", "--sync", str(x + w // 2 + 41), str(y + h // 2 + 41))
            wait_until("released, the hand goes: the arrow again",
                       lambda: not pointer_hidden() and pointer() not in (hand, cross))
            xdotool("key", "0")  # fitted again
            # The information panel's histogram (P): the orange's three channels, each a coloured line.
            wait_until("a-orange.png again", lambda: re.search(r"(decoded for display|shown from the cache): a-orange\.png",
                                                               log_text()[before:].split("file value:")[-1]) is not None)
            xdotool("mousemove", "--sync", str(x + w // 2), str(y + h // 2))
            xdotool("key", "p")

            def histogram_lines():
                """The orange's three spikes on the panel's plot, wherever the panel's width puts it (a
                long folder path widens it): blue at 52, green at 145, red at 247 of 255, so green lies
                93/195 of the way from blue to red. Red is told from the orange image (R − G = 102)."""
                shot = grab()
                if shot is None:
                    return False
                band = shot[y + h // 2:y + h - SPACING, x:x + w, :3].astype(int)
                r, g, b = band[..., 0], band[..., 1], band[..., 2]

                def column(mask):
                    columns = np.nonzero(mask.sum(axis=0) >= 10)[0]
                    return float(columns.mean()) if len(columns) else None
                red = column((r > g + 120) & (r > b + 120))
                green = column((g > r + 60) & (g > b + 60))
                blue = column((b > r + 60) & (b > g + 40))
                return (None not in (red, green, blue) and blue < green < red
                        and abs((green - blue) / (red - blue) - 93 / 195) < 0.05)
            wait_until("P: the panel's histogram shows the orange's blue, green and red where their codes are",
                       histogram_lines)
            # Its row above the plot (D-116): "Histogram" and the choice, which opens a menu as a combo
            # box (D-117) in the menus' look (D-148): its rows 32 px below the choice, the hovered one on
            # the interface's highlight (ruby since section 1), never the system's; None hides the plot,
            # the row stays. The choice is the brightest text of the row.
            shot = grab()
            band = shot[y + h // 2:y + h - SPACING, x:x + w, :3].astype(int)
            spikes = np.nonzero(((band[..., 1] > band[..., 0] + 60) & (band[..., 1] > band[..., 2] + 60)).any(axis=1))[0]
            plot_top = y + h // 2 + int(spikes.min()) - 4
            # The plot 128 px tall (the owner, D-150): the green spike, the tallest bin, nearly fills it (its
            # anti-aliased top and the axis at its foot are not counted).
            spike = int(spikes.max() - spikes.min() + 1)
            if not 128 - 12 <= spike <= 128:
                fail(f"the histogram's tallest spike is {spike} px: the plot is not 128 px tall (see {shot_path})")
            print(f"ok   the histogram's plot 128 px tall: its tallest spike {spike} px")
            row = shot[plot_top - 26:plot_top - 4, x + SPACING:x + SPACING + 400, :3].astype(int).min(axis=2)
            columns = np.nonzero((row > 200).any(axis=0))[0]
            if not len(columns):
                fail("the panel's histogram row: no text above the plot")
            words = np.split(columns, np.nonzero(np.diff(columns) > 12)[0] + 1)  # "Histogram", then the choice
            choice_x = x + SPACING + int(words[-1].mean())
            xdotool("mousemove", "--sync", str(choice_x), str(plot_top - 15))
            xdotool("click", "1")
            # The third row's middle: the menu MENU_SPACING below the row (D-153), 6 inside, 32 a row.
            none_y = plot_top + 80 + MENU_SPACING
            xdotool("mousemove", "--sync", str(choice_x), str(none_y))

            def hovered_row():
                shot = grab()
                if shot is None:
                    return False
                tile = shot[none_y, choice_x - 30:choice_x + 30, :3].astype(int)
                return int((tile.max(axis=1) - tile.min(axis=1) > 40).sum()) > 20
            wait_until("the histogram's menu opens below its choice, the row under the pointer on the highlight",
                       hovered_row)
            xdotool("click", "1")  # None
            wait_until("the panel's choice, None, hides the plot and is saved",
                       lambda: stored(r"(?m)^histogram=off$") and not histogram_lines())
            # The panels stacked at the window's side, the information panel and the picker's, take the
            # widest one's width at once, whichever opens first; alone, each its own (the owner, D-150).
            # The log tells each one's own width and the width it is drawn at.

            def stacked(after):
                found = re.findall(r"stacked panels: information (\d+) px \(its own (\d+)\), picker (\d+) px "
                                   r"\(its own (\d+)\)", log_text()[after:])
                return tuple(map(int, found[-1])) if found else None

            def aligned(after):
                s = stacked(after)
                return s is not None and s[0] == s[2] == max(s[1], s[3]) > 0
            mark = len(log_text())
            xdotool("key", "k")  # the picker after the information panel
            wait_until("K with the information panel on: both panels as wide as the wider", lambda: aligned(mark))
            mark = len(log_text())
            xdotool("key", "p")
            wait_until("P off: the picker alone, its own width",
                       lambda: (lambda s: s is not None and s[0] == 0 and s[2] == s[3] > 0)(stacked(mark)))
            mark = len(log_text())
            xdotool("key", "p")  # the information panel after the picker
            wait_until("P with the picker on: both panels as wide as the wider again", lambda: aligned(mark))
            # A long file name widens the information panel as before; the picker follows it.
            listings = log_text().count("listed:")
            shutil.copy(os.path.join(picker_dir, "a-orange.png"),
                        os.path.join(picker_dir, "c-a long file name that widens the information panel.png"))
            wait_until("the folder listed again with the long name", lambda: log_text().count("listed:") > listings)
            mark = len(log_text())
            xdotool("key", "End")
            wait_until("a long file name: the information panel its own width, wider than the picker's, which follows it",
                       lambda: (lambda s: s is not None and s[1] > s[3] and s[0] == s[2] == s[1])(stacked(mark)))
            # Restore Defaults, applied, closes the panels the settings hold, the information panel among
            # them, and the color picker's with them, which none holds (the owner, D-154). The settings
            # the next sections start from are kept and written back, the information panel off.
            with open(settings_file, encoding="utf-8") as f:
                kept = f.read()
            mark = len(log_text())

            def open_settings():
                xdotool("key", "ctrl+comma")
                dialog = find_dialog("Settings")
                if not dialog:
                    fail("Ctrl+, did not open the Settings dialog")
                xdotool("windowfocus", "--sync", dialog)
                return dialog

            def click_button(dialog, from_left=None, from_right=None):
                """One of the buttons at the dialog's bottom."""
                info = dict(line.split("=", 1) for line in xdotool("getwindowgeometry", "--shell", dialog).stdout.split())
                across = from_left if from_left is not None else int(info["WIDTH"]) - from_right
                xdotool("mousemove", "--sync", str(int(info["X"]) + across), str(int(info["Y"]) + int(info["HEIGHT"]) - 24))
                xdotool("click", "1")

            def click_defaults(dialog):
                click_button(dialog, from_left=60)  # Restore Defaults, the leftmost

            def apply_settings(dialog, defaults=False):
                """Apply, after Restore Defaults if asked to, the dialog left open."""
                if defaults:
                    click_defaults(dialog)
                click_button(dialog, from_right=50)  # Apply, the rightmost

            def restore_defaults():
                apply_settings(open_settings(), defaults=True)

            def close_settings():
                xdotool("key", "Escape")
                wait_until("the Settings dialog closes", lambda: not xdotool("search", "--onlyvisible", "--name", "^Settings$").stdout.split())
                focus_viewer()
            # What L turns on next goes back to Thirds with the rest (D-134; the review before 1.5).
            for _ in range(3):
                xdotool("key", "shift+l")  # none, then halves, thirds, quarters (D-135)
            wait_until("Shift+L three times: quarters, what L turns on next",
                       lambda: stored(r"(?m)^gridLines=quarters$") and stored(r"(?m)^gridLinesLast=quarters$"))
            # The button alone changes nothing until Apply or OK, Esc dropping it.
            dialog = open_settings()
            click_defaults(dialog)
            time.sleep(1)
            unchanged = r"(?m)^gridLinesLast=quarters$"
            if not stored(unchanged) or not stored(r"(?m)^showInfo=true$"):
                fail("Restore Defaults without Apply restored the defaults")
            close_settings()
            time.sleep(0.5)
            if not stored(unchanged) or "picker off" in log_text()[mark:]:
                fail("Esc did not drop what Restore Defaults showed")
            print("ok   Restore Defaults waits for Apply, and Esc drops it")
            restore_defaults()
            wait_until("Restore Defaults, applied, closes the information panel",
                       lambda: stored(r"(?m)^showInfo=false$"))
            wait_until("... the grid lines off, and Thirds what L turns on next",
                       lambda: stored(r"(?m)^gridLines=none$") and stored(r"(?m)^gridLinesLast=thirds$"))
            wait_until("... and the color picker", lambda: "picker off" in log_text()[mark:])
            close_settings()
            xdotool("key", "q")
            app.wait(15)
            with open(settings_file, "w", encoding="utf-8") as f:
                f.write(kept)
            edit_settings(("window", "showInfo", "false"))

            # 7. The magnifier (D-125 to D-127): Y turns it on, the picker off (one mode of the pointer at a
            # time); its lens of 75 px under the pointer shows the image's pixels at 2:1, then 4:1 and
            # 8:1 with the wheel over it, up to 32:1, each pixel a square: stripes 4 px wide at the image's
            # 100 % are 8, 16 and 32 px wide in it; its ring at its edge in the panels' grey; Ctrl and the wheel
            # change its radius by 25 px and never the view's zoom, which they change again once it is
            # off; its scale and radius are saved and come back in the next launch; Y and Esc turn it off.
            lens_dir = os.path.join(work, "lens")
            os.makedirs(lens_dir)
            stripes = np.zeros((300, 400, 3), np.uint8)
            for i in range(0, 400, 8):
                stripes[:, i:i + 4] = (220, 40, 40)
                stripes[:, i + 4:i + 8] = (40, 60, 220)
            Image.fromarray(stripes).save(os.path.join(lens_dir, "stripes.png"))
            edit_settings(("toolbar", "show", "false"), ("window", "showInfoBar", "false"), ("gallery", "show", "false"))
            before = len(log_text())
            app = launch([os.path.join(lens_dir, "stripes.png")], log)
            wait_until("stripes.png shown", lambda: "decoded for display: stripes.png" in log_text()[before:])
            focus_viewer()
            x, y, w, h = window_geometry()
            cx, cy = x + w // 2 - 37, y + h // 2  # over the image, shown at 100 % in the middle

            def stripe_width():
                # The median run of one colour along the row through the pointer, within 70 px of it.
                shot = grab()
                if shot is None:
                    return None
                row = shot[cy, cx - 70:cx + 70, 0].astype(int) > 128  # red or not
                edges = np.nonzero(np.diff(row.astype(int)))[0]
                return int(np.median(np.diff(edges))) if len(edges) > 2 else None
            xdotool("mousemove", "--sync", str(cx), str(cy))
            wait_until("without the lens the stripes are 4 px wide", lambda: stripe_width() == 4)
            xdotool("key", "k")
            wait_until("K turns the picker on", lambda: "picker panel" in log_text()[before:])
            mark = len(log_text())
            xdotool("key", "y")
            wait_until("Y turns the magnifier on at 2:1", lambda: "magnifier on 2" in log_text()[mark:])
            xdotool("mousemove", "--sync", str(cx + 1), str(cy))  # a move: the lens follows the pointer
            xdotool("mousemove", "--sync", str(cx), str(cy))
            wait_until("the lens shows the pixels at 2:1: stripes 8 px wide", lambda: stripe_width() == 8)

            def ring(radius=75):
                shot = grab()
                return shot is not None and int(shot[cy, cx + radius - 1, :3].min()) > 200  # its 2 px inside the edge
            wait_until("its ring in the panels' grey at its edge", ring)
            xdotool("click", "4")
            wait_until("the wheel over the lens: 4:1, stripes 16 px wide",
                       lambda: "magnifier zoom 4" in log_text()[mark:] and stripe_width() == 16)
            xdotool("click", "4")
            wait_until("...then 8:1, stripes 32 px wide", lambda: "magnifier zoom 8" in log_text()[mark:] and stripe_width() == 32)
            xdotool("click", "4", "click", "4", "click", "4")
            wait_until("...then 16:1 and 32:1, no further",
                       lambda: "magnifier zoom 32" in log_text()[mark:] and log_text()[mark:].count("magnifier zoom") == 4)
            xdotool("click", "5", "click", "5")
            wait_until("...and back to 8:1", lambda: "magnifier zoom 8" in log_text()[mark:].split("magnifier zoom 32")[-1])

            def ctrl_wheel(button, times=1):
                xdotool("keydown", "ctrl")
                for _ in range(times):
                    xdotool("click", button)
                xdotool("keyup", "ctrl")
            ctrl_wheel("4")
            wait_until("Ctrl and the wheel: a radius of 100 px",
                       lambda: "magnifier radius 100" in log_text()[mark:] and ring(100))
            ctrl_wheel("5", 3)
            wait_until("...down to 50 px, no smaller", lambda: "magnifier radius 50" in log_text()[mark:] and ring(50))
            wait_until("the zoom and the radius are saved",
                       lambda: stored(r"(?m)^magnifierZoom=8$") and stored(r"(?m)^magnifierRadius=50$"))
            mark = len(log_text())
            xdotool("key", "k")
            wait_until("K turns the magnifier off and the picker on", lambda: "magnifier off" in log_text()[mark:])
            wait_until("the stripes 4 px wide again: Ctrl and the wheel left the view's zoom alone",
                       lambda: stripe_width() == 4)
            ctrl_wheel("4")
            wait_until("with the magnifier off, Ctrl and the wheel zoom the view (125 %)", lambda: stripe_width() == 5)
            ctrl_wheel("5")
            wait_until("...and back to 100 %", lambda: stripe_width() == 4)
            xdotool("key", "y")
            wait_until("Y again: the magnifier, as it was left", lambda: "magnifier on 8 50" in log_text()[mark:])
            xdotool("key", "Escape")
            wait_until("Esc leaves it", lambda: log_text()[mark:].count("magnifier off") == 2)
            xdotool("key", "q")
            app.wait(15)
            before = len(log_text())
            app = launch([os.path.join(lens_dir, "stripes.png")], log)
            wait_until("stripes.png shown again", lambda: "decoded for display: stripes.png" in log_text()[before:])
            focus_viewer()
            xdotool("key", "y")
            wait_until("in the next launch the magnifier comes back at 8:1 and 50 px",
                       lambda: "magnifier on 8 50" in log_text()[before:])
            xdotool("key", "q")
            app.wait(15)

            # 8. The A/B comparison (D-138, D-140, D-142), where this build has it (IMAGEVIEWER_COMPARISON):
            # A with no B opens B's dialog; B, upscaled 2x beside A's folder, follows A by name ("_up") and
            # 100 % becomes B's pixels (A 320 px wide); the wipe's divider at the middle with its handle,
            # as tall as the images, dragged, stopping at their edge (D-165); Shift+A swaps the sides; the
            # toggle shows one image, Shift+A the other, and its hint how (D-145); the toolbar button's
            # tooltip names A, its key, and side by side from its menu, its line as tall as the images,
            # never shorter when they shrink (D-165),
            # each in its half; Show Comparison from it turns it off and on; the
            # difference in ΔE_ITP's band; the mode shown, chosen again, turns it off; the color picker
            # reads B; Right shows the next pair, and an A with no B alone with the label, until its B is
            # written into B's folder; a B rewritten on disk shows its new pixels; A turns it off; Ctrl+A
            # loads A and B follows it again. Then a B in A's own folder stays: the arrows, Home and End
            # move B through the folder, A passed over and staying; that B deleted, the next takes its place.
            if "--compare" not in subprocess.run([exe, "--help"], capture_output=True, text=True,
                                                 env=dict(os.environ, QT_QPA_PLATFORM="offscreen"), timeout=60).stdout:
                print("skip 8: no A/B comparison in this build (IMAGEVIEWER_COMPARISON off)")
            else:
                compare_dir = os.path.join(work, "compare")
                a_dir, b_dir = os.path.join(compare_dir, "a"), os.path.join(compare_dir, "b")
                os.makedirs(a_dir)
                os.makedirs(b_dir)
                colours = {"a1": (200, 40, 40), "a2": (40, 160, 40), "a3": (40, 40, 200),
                           "a1_up": (200, 40, 90), "a2_up": (90, 160, 40)}
                for name, colour in colours.items():
                    size = (240, 320) if name.endswith("_up") else (120, 160)
                    Image.fromarray(np.full(size + (3,), colour, np.uint8)).save(
                        os.path.join(b_dir if name.endswith("_up") else a_dir, f"{name}.png"))
                colours.update({"a3_up": (90, 40, 200), "a2_new": (220, 200, 40)})  # written while it runs
                edit_settings(("toolbar", "show", "true"), ("toolbar", "buttons", "Comparison"),
                              ("window", "showInfoBar", "false"), ("gallery", "show", "false"),
                              ("shortcuts", "CompareWipe", "Alt+1"), ("shortcuts", "CompareToggle", "Alt+2"),
                              ("shortcuts", "CompareDifference", "Alt+4"))
                before = len(log_text())
                app = launch([os.path.join(a_dir, "a1.png")], log)
                wait_until("a1.png shown", lambda: "decoded for display: a1.png" in log_text()[before:])
                focus_viewer()
                x, y, w, h = window_geometry()
                cx, cy = x + w // 2, y + h // 2

                def colour_at(*points):
                    shot = grab()
                    return None if shot is None else [tuple(int(v) for v in shot[py, px, :3]) for px, py in points]

                def shows(*expected):
                    """Each (x, y, colour name or None for neither image) as on screen, within 2 levels."""
                    got = colour_at(*[(px, py) for px, py, _ in expected])
                    if got is None:
                        return False
                    for (_, _, name), c in zip(expected, got):
                        close = {k: max(abs(a - b) for a, b in zip(c, v)) <= 2 for k, v in colours.items()}
                        if (name is None and any(close.values())) or (name is not None and not close[name]):
                            return False
                    return True
                wait_until("A alone at 100 %: 160 px wide", lambda: shows((cx + 70, cy, "a1"), (cx + 90, cy, None)))
                xdotool("key", "a")
                dialog = find_dialog("Load Image B")
                if not dialog:
                    fail("A with no B chosen did not open B's dialog")
                xdotool("windowfocus", "--sync", dialog)
                xdotool("type", "--delay", "20", os.path.join(b_dir, "a1_up.png"))
                xdotool("key", "Return")
                wait_until("B chosen, following A by name",
                           lambda: "B chosen: a1_up.png follows A" in log_text()[before:]
                           and "B shown: a1_up.png 320x240" in log_text()[before:])
                focus_viewer()
                wait_until("the wipe: A left of the divider, B right of it, both 320 px wide (100 % on B's pixels)",
                           lambda: shows((cx - 60, cy, "a1"), (cx - 150, cy, "a1"), (cx + 60, cy, "a1_up"),
                                         (cx + 150, cy, "a1_up"), (cx + 170, cy, None), (cx - 170, cy, None)))
                wait_until("the labels name A and B", lambda: "labels: A · a1.png | B · a1_up.png" in log_text()[before:])
                handle = colour_at((cx, cy))
                if handle is None or min(handle[0]) < 200:
                    fail(f"no divider's handle in the panels' grey at the images' middle: {handle}")

                def divider_near(px, *ys):
                    """On each row, the lightest pixel within 3 px of x = px, by its darkest component."""
                    shot = grab()
                    return None if shot is None else [int(shot[py, px - 3:px + 4, :3].min(axis=1).max()) for py in ys]
                # The divider as tall as the images (240 px), not the window (the owner, D-165).
                rows = divider_near(cx, cy - 100, cy - 140)
                if rows is None or rows[0] < 200 or rows[1] > 100:
                    fail(f"the divider not as tall as the images: within them, above them {rows}")
                xdotool("mousemove", "--sync", str(cx), str(cy))
                xdotool("mousedown", "1")
                for step in range(1, 11):
                    xdotool("mousemove", "--sync", str(cx + 30 * step), str(cy))
                # Dragged past the images, it stops at their right edge (D-165): A up to it, then the background.
                wait_until("the divider dragged past the images: at their edge",
                           lambda: shows((cx + 150, cy + 60, "a1"), (cx + 170, cy + 60, None)))
                for step in range(1, 21):
                    xdotool("mousemove", "--sync", str(cx + 300 - 10 * step), str(cy))
                xdotool("mouseup", "1")
                # 100 px right of the middle: 260 of the images' 320 px from their left edge.
                wait_until("the divider dragged back to 100 px right of the middle: A up to it",
                           lambda: re.search(r"divider 0\.81", log_text()[before:]) is not None
                           and shows((cx + 60, cy, "a1"), (cx + 130, cy, "a1_up")))
                mark = len(log_text())
                xdotool("mousemove", "--sync", str(cx - 200), str(cy - 150))  # off the divider
                xdotool("key", "shift+a")
                wait_until("Shift+A swaps the sides: B left of the divider",
                           lambda: "swapped true" in log_text()[mark:] and shows((cx + 60, cy, "a1_up"), (cx + 130, cy, "a1")))
                xdotool("key", "shift+a")
                wait_until("Shift+A again: A left of the divider",
                           lambda: re.search(r"swapped true[\s\S]*swapped false", log_text()[mark:]) is not None)
                # The toggle (D-143, D-145): A alone, its label without a key, and in the window's middle how
                # to flip them, "Don't show again" under it; the images checked below it.
                hint_drawn = r"toggle hint drawn: (.*) \| check at (\d+),(\d+) (\d+)x(\d+)"

                def hint_check(since):
                    """The check box's row of the hint drawn since `since`: its centre on the screen and size."""
                    found = re.findall(hint_drawn, log_text()[since:])
                    return None if not found else (x + int(found[-1][1]), y + int(found[-1][2]), int(found[-1][3]),
                                                   int(found[-1][4]))
                mark = len(log_text())
                xdotool("key", "alt+2")
                wait_until("the toggle shows A alone, its label without a key, and how to flip them (D-145)",
                           lambda: "mode toggle" in log_text()[mark:] and "toggle hint shown" in log_text()[mark:]
                           and re.search(r"(?m)labels: A · a1\.png \| *$", log_text()[mark:]) is not None
                           and re.search(r"(?m)toggle hint drawn: Mouse click or Shift\+A to toggle between images A and B\. \|",
                                         log_text()[mark:]) is not None
                           and shows((cx - 60, cy + 80, "a1"), (cx + 60, cy + 80, "a1"), (cx + 150, cy + 80, "a1")))
                hx, hy, hw, hh = hint_check(mark)
                wait_until("the hint's panel in the window's middle, over A",
                           lambda: shows((hx, hy + hh // 2 + 2, None), (hx, cy + 80, "a1")))
                mark = len(log_text())
                xdotool("key", "shift+a")
                wait_until("...Shift+A shows B alone, its label without a key, and the hint goes, read",
                           lambda: "toggle shows B" in log_text()[mark:] and "toggle hint hidden" in log_text()[mark:]
                           and re.search(r"(?m)labels: B · a1_up\.png \| *$", log_text()[mark:]) is not None
                           and shows((cx - 60, cy, "a1_up"), (cx, cy, "a1_up"), (cx + 150, cy, "a1_up")))
                # A click on the image flips them as Shift+A; a double click flips twice, never full screen.
                mark = len(log_text())
                xdotool("mousemove", "--sync", str(cx + 60), str(cy))
                xdotool("click", "1")
                wait_until("a click on the image shows A again, through its command (D-143)",
                           lambda: "command SwapComparison" in log_text()[mark:] and "toggle shows A" in log_text()[mark:]
                           and shows((cx - 60, cy, "a1"), (cx + 150, cy, "a1")))
                mark = len(log_text())
                xdotool("click", "--repeat", "2", "--delay", "60", "1")
                wait_until("a double click flips twice: B, then A again",
                           lambda: log_text()[mark:].count("command SwapComparison") == 2
                           and re.search(r"toggle shows B[\s\S]*toggle shows A", log_text()[mark:]) is not None
                           and shows((cx - 60, cy, "a1"), (cx + 150, cy, "a1")))
                if "command FullScreen" in log_text()[mark:]:
                    fail("a double click while toggling went full screen")
                # The information panel describes the image shown, B with its place in B's folder, and
                # follows a click or a key that flips them at once, the pointer still (the owner, D-160).
                mark = len(log_text())
                xdotool("key", "p")
                wait_until("the information panel on, over A: a1.png, 1 / 3 in A's folder",
                           lambda: "panel describes A · a1.png · 1 / 3" in log_text()[mark:])
                mark = len(log_text())
                xdotool("click", "1")
                wait_until("a click shows B, the panel describing it at once with its place: a1_up.png, 1 / 2 (D-160)",
                           lambda: "toggle shows B" in log_text()[mark:]
                           and "panel describes B · a1_up.png · 1 / 2" in log_text()[mark:])
                mark = len(log_text())
                xdotool("key", "shift+a")
                wait_until("...Shift+A shows A, the panel describing it at once",
                           lambda: "toggle shows A" in log_text()[mark:]
                           and "panel describes A · a1.png · 1 / 3" in log_text()[mark:])
                mark = len(log_text())
                xdotool("key", "p")
                wait_until("the information panel off", lambda: "command Info" in log_text()[mark:])
                # The owner's case (D-145): toggled to B, another mode has A on the left again, B on the right.
                mark = len(log_text())
                xdotool("mousemove", "--sync", str(cx - 200), str(cy - 150))  # off the image
                xdotool("key", "shift+a")
                wait_until("the toggle shows B", lambda: "toggle shows B" in log_text()[mark:])
                xdotool("key", "alt+1")
                wait_until("toggled to B, then the wipe: A left of the divider, B right of it, as before the toggle",
                           lambda: "mode wipe" in log_text()[mark:] and "labels: A · a1.png | B · a1_up.png" in log_text()[mark:]
                           and shows((cx + 60, cy, "a1"), (cx + 130, cy, "a1_up")))
                # The wipe: the panel describes the side under the pointer, B with its place (D-160).
                mark = len(log_text())
                xdotool("key", "p")
                xdotool("mousemove", "--sync", str(cx + 150), str(cy))
                wait_until("the wipe, the pointer over B: the panel describes a1_up.png, 1 / 2 (D-160)",
                           lambda: "panel describes B · a1_up.png · 1 / 2" in log_text()[mark:])
                mark = len(log_text())
                xdotool("mousemove", "--sync", str(cx - 100), str(cy))
                wait_until("...over A: a1.png, 1 / 3", lambda: "panel describes A · a1.png · 1 / 3" in log_text()[mark:])
                mark = len(log_text())
                xdotool("key", "p")
                wait_until("the information panel off", lambda: "command Info" in log_text()[mark:])
                xdotool("mousemove", "--sync", str(cx - 200), str(cy - 150))  # off the image, as before
                # The hint goes by itself after 5 s, the pointer elsewhere; on it, it stays; a click on its
                # "Don't show again" ticks it, saved at once, and flips nothing; the next toggle shows none.
                mark = len(log_text())
                started = time.monotonic()
                xdotool("key", "alt+2")
                wait_until("the hint when the toggle starts again", lambda: "toggle hint shown" in log_text()[mark:])
                wait_until("...gone by itself, the pointer elsewhere", lambda: "toggle hint hidden" in log_text()[mark:])
                if time.monotonic() - started < 4.5 or "toggle shows" in log_text()[mark:]:
                    fail(f"the toggle's hint went after {time.monotonic() - started:.1f} s, not its 5 s, or A and B flipped")
                xdotool("key", "alt+1")
                mark = len(log_text())
                xdotool("key", "alt+2")
                wait_until("the hint again", lambda: hint_check(mark) is not None)
                hx, hy, hw, hh = hint_check(mark)
                xdotool("mousemove", "--sync", str(hx), str(hy))
                time.sleep(6.5)  # past its 5 s
                if "toggle hint hidden" in log_text()[mark:]:
                    fail("the toggle's hint went with the pointer on it")
                xdotool("click", "1")
                wait_until("a click on its \"Don't show again\" ticks it, saved at once",
                           lambda: "toggle hint: don't show again true" in log_text()[mark:]
                           and stored(r"(?ms)^\[comparison\]\n(?:[^\[]*\n)?toggleHint=false$"))
                if "command SwapComparison" in log_text()[mark:]:
                    fail("a click on the hint's check box flipped A and B")
                xdotool("mousemove", "--sync", str(cx - 200), str(cy - 150))
                wait_until("...the pointer away, the hint goes", lambda: "toggle hint hidden" in log_text()[mark:])
                xdotool("key", "alt+1")
                mark = len(log_text())
                xdotool("key", "alt+2")
                wait_until("the toggle once more", lambda: "mode toggle" in log_text()[mark:])
                time.sleep(1.0)
                if "toggle hint shown" in log_text()[mark:]:
                    fail("the toggle's hint showed after \"Don't show again\"")
                xdotool("mousemove", "--sync", str(cx - 200), str(cy - 150))  # off the image again
                # The toolbar's one button (Comparison) in the middle of its bar: its tooltip with A's key
                # (D-142), then its menu: Show Comparison first (D-145), then the modes, Side by Side third.
                tip_mark = len(log_text())
                xdotool("mousemove", "--sync", str(cx), str(y + SPACING + 26))
                wait_until("the toolbar button's tooltip names its key: A/B Comparison (A)",
                           lambda: re.search(r"(?m)tooltip: A/B Comparison \(A\)$", log_text()[tip_mark:]) is not None)
                xdotool("click", "1")
                time.sleep(1.0)
                for key in ("Down", "Down", "Down", "Down", "Return"):
                    xdotool("key", key)
                wait_until("Side by Side from the toolbar button's menu: A in the left half, B in the right",
                           lambda: "mode side by side" in log_text()[mark:]
                           and shows((x + w // 4, cy, "a1"), (x + 3 * w // 4, cy, "a1_up"), (cx - 2, cy + 130, None)))
                # The line between the halves as tall as the images (240 px), as the wipe's (the owner, D-165).
                rows = divider_near(cx, cy - 100, cy - 140)
                if rows is None or rows[0] < 200 or rows[1] > 100:
                    fail(f"side by side's line not as tall as the images: within them, above them {rows}")
                # Zoomed out, the images shrink and the line stays as drawn; zoomed in past it, the line
                # grows with them; out again, it follows them back down to its first height (the owner,
                # D-165, D-167).
                focus_viewer()
                xdotool("key", "minus")  # 80 %: the images 192 px tall
                wait_until("side by side zoomed out: the images shorter, the line as it was",
                           lambda: shows((x + w // 4, cy - 105, None), (x + w // 4, cy - 90, "a1"))
                           and (divider_near(cx, cy - 110) or [0])[0] >= 200)
                xdotool("key", "plus")
                xdotool("key", "plus")  # 125 %: 300 px tall
                wait_until("side by side zoomed in: the line as tall as the taller images",
                           lambda: shows((x + w // 4, cy - 145, "a1"))
                           and (divider_near(cx, cy - 145) or [0])[0] >= 200)
                xdotool("key", "minus")  # 100 % again
                wait_until("side by side back to 100 %: the line back to the images' height",
                           lambda: shows((x + w // 4, cy - 125, None), (x + w // 4, cy - 110, "a1"))
                           and (lambda r: r is not None and r[0] >= 200 and r[1] <= 100)(
                               divider_near(cx, cy - 100, cy - 140)))
                # Side by side: the panel describes the half under the pointer, B with its place (D-160).
                mark = len(log_text())
                xdotool("key", "p")
                xdotool("mousemove", "--sync", str(x + 3 * w // 4), str(cy))
                wait_until("side by side, the pointer over B's half: the panel describes a1_up.png, 1 / 2 (D-160)",
                           lambda: "panel describes B · a1_up.png · 1 / 2" in log_text()[mark:])
                mark = len(log_text())
                xdotool("mousemove", "--sync", str(x + w // 4), str(cy))
                wait_until("...over A's half: a1.png, 1 / 3", lambda: "panel describes A · a1.png · 1 / 3" in log_text()[mark:])
                mark = len(log_text())
                xdotool("key", "p")
                wait_until("the information panel off", lambda: "command Info" in log_text()[mark:])
                xdotool("mousemove", "--sync", str(cx - 200), str(cy - 150))  # off the image, as before
                xdotool("key", "alt+4")

                def delta_e_itp(a, b):
                    def itp(rgb):
                        lin = [v / 255 / 12.92 if v / 255 <= 0.04045 else ((v / 255 + 0.055) / 1.055) ** 2.4 for v in rgb]
                        m = [[0.6274039, 0.3292830, 0.0433131], [0.0690973, 0.9195404, 0.0113623],
                             [0.0163914, 0.0880133, 0.8955953]]
                        r, g, bl = (max(sum(m[i][j] * lin[j] for j in range(3)), 0.0) * 203.0 for i in range(3))

                        def pq(nits):
                            m1, m2 = 2610 / 16384, 2523 / 4096 * 128
                            c1, c2, c3 = 3424 / 4096, 2413 / 4096 * 32, 2392 / 4096 * 32
                            yy = min(max(nits / 10000, 0.0), 1.0) ** m1
                            return ((c1 + c2 * yy) / (1 + c3 * yy)) ** m2
                        lp = pq((1688 * r + 2146 * g + 262 * bl) / 4096)
                        mp = pq((683 * r + 2951 * g + 462 * bl) / 4096)
                        sp = pq((99 * r + 309 * g + 3688 * bl) / 4096)
                        return (0.5 * lp + 0.5 * mp, 0.5 * (6610 * lp - 13613 * mp + 7003 * sp) / 4096,
                                (17933 * lp - 17390 * mp - 543 * sp) / 4096)
                    return 720 * sum((p - q) ** 2 for p, q in zip(itp(a), itp(b))) ** 0.5
                bands = [(58, 58, 58), (48, 96, 192), (31, 158, 137), (110, 206, 88), (253, 231, 37), (232, 56, 46)]
                delta = delta_e_itp(colours["a1"], colours["a1_up"])
                band = bands[sum(delta >= edge for edge in (1, 2, 4, 8, 16))]

                def difference_shown():
                    got = colour_at((cx, cy), (cx + 140, cy))
                    return got is not None and all(max(abs(a - b) for a, b in zip(c, band)) <= 2 for c in got)
                wait_until(f"the difference: ΔE_ITP {delta:.1f}, its band's colour {band}, and the legend",
                           lambda: "mode difference" in log_text()[mark:] and difference_shown()
                           and "| legend" in log_text()[mark:])
                xdotool("key", "alt+1")
                wait_until("back to the wipe, the divider where it was left", lambda: shows((cx - 60, cy, "a1"), (cx + 140, cy, "a1_up")))
                off_mark = len(log_text())
                xdotool("key", "alt+1")
                wait_until("the wipe chosen again turns the comparison off: A alone (D-142)",
                           lambda: "comparison off wipe" in log_text()[off_mark:] and shows((cx + 60, cy, "a1"), (cx + 90, cy, None)))
                xdotool("key", "alt+1")
                wait_until("...and once more, on in the wipe", lambda: "comparison on wipe" in log_text()[off_mark:]
                           and shows((cx - 60, cy, "a1"), (cx + 140, cy, "a1_up")))
                # Show Comparison, first in the toolbar button's menu, turns it off and on (the owner, D-145).
                for state, view in (("off", ((cx + 60, cy, "a1"), (cx + 90, cy, None))),
                                    ("on", ((cx - 60, cy, "a1"), (cx + 140, cy, "a1_up")))):
                    off_mark = len(log_text())
                    xdotool("mousemove", "--sync", str(cx), str(y + SPACING + 26))
                    xdotool("click", "1")
                    time.sleep(1.0)
                    for key in ("Down", "Return"):
                        xdotool("key", key)
                    wait_until(f"Show Comparison from the toolbar button's menu: {state}",
                               lambda state=state, view=view: f"comparison {state} wipe" in log_text()[off_mark:]
                               and shows(*view))
                focus_viewer()
                xdotool("key", "k")
                xdotool("mousemove", "--sync", str(cx + 140), str(cy + 20))
                xdotool("click", "1")
                wait_until("the color picker reads B", lambda: "picked B a1_up.png" in log_text()[mark:])
                xdotool("key", "k")
                xdotool("mousemove", "--sync", str(cx - 200), str(cy - 150))
                xdotool("key", "Right")
                wait_until("Right: the next A with its own B",
                           lambda: "B shown: a2_up.png 320x240" in log_text()[mark:]
                           and shows((cx - 60, cy, "a2"), (cx + 140, cy, "a2_up")))
                xdotool("key", "Right")
                wait_until("an A with no B: A alone, 100 % its own pixels, and the label says so",
                           lambda: "labels: A · a3.png | B · no image with this name" in log_text()[mark:]
                           and shows((cx - 60, cy, "a3"), (cx + 60, cy, "a3"), (cx + 90, cy, None)))
                # B's folder is watched as A's (D-142): its B written there shows at once.
                Image.fromarray(np.full((240, 320, 3), colours["a3_up"], np.uint8)).save(os.path.join(b_dir, "a3_up.png"))
                wait_until("its B written into B's folder: the pair",
                           lambda: "B shown: a3_up.png 320x240" in log_text()[mark:]
                           and shows((cx - 60, cy, "a3"), (cx + 140, cy, "a3_up")))
                xdotool("key", "Left")
                wait_until("Left: the pair again", lambda: shows((cx - 60, cy, "a2"), (cx + 140, cy, "a2_up")))
                # ...and the B shown: rewritten (an editor saved it), its new pixels at once, A kept.
                rewrite_mark = len(log_text())
                Image.fromarray(np.full((240, 320, 3), colours["a2_new"], np.uint8)).save(os.path.join(b_dir, "a2_up.png"))
                wait_until("B rewritten on disk: its new pixels beside A",
                           lambda: "B changed on disk: a2_up.png" in log_text()[rewrite_mark:]
                           and shows((cx - 60, cy, "a2"), (cx + 140, cy, "a2_new")))
                xdotool("key", "a")
                wait_until("A turns it off: A alone, 160 px wide",
                           lambda: "comparison off" in log_text()[rewrite_mark:] and shows((cx + 60, cy, "a2"), (cx + 90, cy, None)))
                xdotool("key", "ctrl+a")
                dialog = find_dialog("Load Image A")
                if not dialog:
                    fail("Ctrl+A did not open A's dialog")
                xdotool("windowfocus", "--sync", dialog)
                xdotool("type", "--delay", "20", os.path.join(a_dir, "a1.png"))
                xdotool("key", "Return")
                wait_until("Ctrl+A loads A and turns the comparison on, B following it",
                           lambda: log_text()[mark:].count("comparison on") >= 1
                           and log_text()[mark:].rfind("B shown: a1_up.png") > log_text()[mark:].rfind("comparison off"))
                focus_viewer()
                xdotool("key", "q")
                app.wait(15)

                # Ctrl+A with no image open and no B chosen: B's dialog follows A's, though A is still being
                # decoded, and B's names are learnt against the A chosen (D-140 (5)).
                before = len(log_text())
                app = launch([], log)
                wait_until("the window with no image", lambda: bool(viewer()) and "backend" in log_text()[before:])
                focus_viewer()
                # With no image the grid lines, drawn over one, are off as the comparison: L does nothing
                # (the owner, D-145), the toolbar's button greyed by the same rule.
                xdotool("key", "l")
                time.sleep(0.5)
                if "command ShowGridLines" in log_text()[before:]:
                    fail("L showed the grid lines with no image")
                # So are the switches with nothing to act on, and what describes the file (the owner, D-152):
                # the checkerboard, the zoom's lock, the tone mapping, the clipping, the panel, the bar, the gallery,
                # and the quality checks (D-169).
                xdotool("key", "b", "z", "ctrl+t", "d", "c", "p", "i", "g", "shift+c", "shift+k", "shift+p")
                time.sleep(0.5)
                given = [c for c in ("Checkerboard", "LockZoom", "ToneMap", "GainMap", "ClipWarning", "Info", "InfoBar", "Gallery",
                                     "FalseColor", "GamutWarning", "Waveform")
                         if f"command {c}" in log_text()[before:]]
                if given:
                    fail(f"with no image these commands ran: {given}")
                print("ok   with no image, B, Z, Ctrl+T, D, C, P, I, G, Shift+C, Shift+K and Shift+P give no command (D-152)")
                xdotool("key", "ctrl+a")
                dialog = find_dialog("Load Image A")
                if not dialog:
                    fail("Ctrl+A did not open A's dialog")
                xdotool("windowfocus", "--sync", dialog)
                xdotool("type", "--delay", "20", os.path.join(a_dir, "a1.png"))
                xdotool("key", "Return")
                dialog = find_dialog("Load Image B")
                if not dialog:
                    fail("Ctrl+A with no B chosen did not open B's dialog")
                xdotool("windowfocus", "--sync", dialog)
                xdotool("type", "--delay", "20", os.path.join(b_dir, "a1_up.png"))
                xdotool("key", "Return")
                wait_until("Ctrl+A, then B: B's names learnt against the A chosen, so B follows it",
                           lambda: "B chosen: a1_up.png follows A" in log_text()[before:]
                           and "B shown: a1_up.png 320x240" in log_text()[before:])
                focus_viewer()

                # A B in A's own folder stays, a reference: the arrows move B and A stays (the owner, D-142).
                # A's folder: a1 (A), a2, a3, all 160 px wide, A left of the divider, B right of it.
                x, y, w, h = window_geometry()
                cx, cy = x + w // 2, y + h // 2
                xdotool("key", "ctrl+b")
                dialog = find_dialog("Load Image B")
                if not dialog:
                    fail("Ctrl+B did not open B's dialog")
                xdotool("windowfocus", "--sync", dialog)
                xdotool("type", "--delay", "20", os.path.join(a_dir, "a2.png"))
                xdotool("key", "Return")
                wait_until("B in A's folder stays", lambda: "B chosen: a2.png stays" in log_text()[before:]
                           and "B shown: a2.png 160x120" in log_text()[before:])
                focus_viewer()
                wait_until("A a1 left, B a2 right", lambda: shows((cx - 40, cy, "a1"), (cx + 40, cy, "a2")))
                ref_mark = len(log_text())
                xdotool("key", "Right")
                wait_until("Right moves B to a3; A stays",
                           lambda: "B moved to a3.png" in log_text()[ref_mark:]
                           and "labels: A · a1.png | B · a3.png" in log_text()[ref_mark:]
                           and shows((cx - 40, cy, "a1"), (cx + 40, cy, "a3")))
                ref_mark = len(log_text())
                xdotool("key", "Home")
                wait_until("Home: B to the folder's first image but A, a2", lambda: "B moved to a2.png" in log_text()[ref_mark:]
                           and shows((cx - 40, cy, "a1"), (cx + 40, cy, "a2")))
                ref_mark = len(log_text())
                xdotool("key", "End")
                wait_until("End: B to the last, a3", lambda: "B moved to a3.png" in log_text()[ref_mark:]
                           and shows((cx - 40, cy, "a1"), (cx + 40, cy, "a3")))
                ref_mark = len(log_text())
                xdotool("key", "Left")
                wait_until("Left: B back to a2", lambda: "B moved to a2.png" in log_text()[ref_mark:]
                           and shows((cx - 40, cy, "a1"), (cx + 40, cy, "a2")))
                ref_mark = len(log_text())
                os.remove(os.path.join(a_dir, "a2.png"))
                wait_until("B deleted: the next image takes its place, A stays",
                           lambda: "B gone: a2.png" in log_text()[ref_mark:] and "B moved to a3.png" in log_text()[ref_mark:]
                           and shows((cx - 40, cy, "a1"), (cx + 40, cy, "a3")))
                xdotool("key", "q")
                app.wait(15)

                # An A alone in its folder, B a reference in another (a1, a3): the side zones and the
                # slideshow move B through its folder as the arrows do (D-142). A 240 px wide, B 160 px
                # inside it: on the bar beside B the view shows the background, never A, hidden there, and
                # neither the magnifier (as beyond A alone) nor the color picker's loupe shows A there.
                solo_dir = os.path.join(compare_dir, "solo")
                os.makedirs(solo_dir)
                Image.fromarray(np.full((120, 240, 3), colours["a2_new"], np.uint8)).save(os.path.join(solo_dir, "photo.png"))
                edit_settings(("navigation", "slideshowSeconds", "1"), ("navigation", "slideshowFullScreen", "false"))
                before = len(log_text())
                app = launch([os.path.join(solo_dir, "photo.png")], log)
                wait_until("photo.png shown", lambda: "decoded for display: photo.png" in log_text()[before:])
                focus_viewer()
                xdotool("key", "a")
                dialog = find_dialog("Load Image B")
                if not dialog:
                    fail("A with no B chosen did not open B's dialog")
                xdotool("windowfocus", "--sync", dialog)
                xdotool("type", "--delay", "20", os.path.join(a_dir, "a1.png"))
                xdotool("key", "Return")
                wait_until("B in another folder, its name not A's, stays", lambda: "B chosen: a1.png stays" in log_text()[before:])
                focus_viewer()
                x, y, w, h = window_geometry()
                ref_mark = len(log_text())
                xdotool("mousemove", "--sync", str(x + w - 8), str(y + h // 2))
                xdotool("click", "1")
                wait_until("the right side zone moves B to a3", lambda: "B moved to a3.png" in log_text()[ref_mark:])
                ref_mark = len(log_text())
                xdotool("mousemove", "--sync", str(x + 8), str(y + h // 2))
                xdotool("click", "1")
                wait_until("the left side zone moves B back to a1", lambda: "B moved to a1.png" in log_text()[ref_mark:])
                ref_mark = len(log_text())
                xdotool("mousemove", "--sync", str(x + w // 2), str(y + h // 4))
                xdotool("key", "s")
                wait_until("the slideshow moves B to a3", lambda: "B moved to a3.png" in log_text()[ref_mark:])
                cx, cy = x + w // 2, y + h // 2
                wait_until("A left of the divider, B right of it, the bar beside B the background",
                           lambda: shows((cx - 100, cy + 10, "a2_new"), (cx + 40, cy + 10, "a3"), (cx + 100, cy + 10, None)))
                xdotool("mousemove", "--sync", str(cx + 100), str(cy))
                xdotool("key", "y")
                wait_until("the magnifier over the bar beside B: none, the background, not A",
                           lambda: "magnifier on" in log_text()[ref_mark:] and shows((cx + 110, cy + 10, None)))
                # Toggling with B shown, A hidden: the color picker's loupe on the bar reads nothing, so no
                # pixel of A's colour is anywhere on the screen.
                xdotool("key", "k")
                xdotool("key", "alt+2")
                xdotool("key", "shift+a")

                def a_pixels():
                    shot = grab()
                    if shot is None:
                        return None
                    near = np.abs(shot[:, :, :3].astype(int) - np.array(colours["a2_new"])).max(axis=2) <= 2
                    return int(np.count_nonzero(near))
                wait_until("the picker's loupe on the bar beside B, A hidden: nothing of A on the screen",
                           lambda: re.search(r"(?m)labels: B · a3\.png \| *$", log_text()[ref_mark:]) is not None
                           and shows((cx, cy + 10, "a3")) and a_pixels() == 0)
                # Restore Defaults, applied, closes the comparison and stops the slideshow, as their
                # commands do, with the picker (the owner, D-154, D-155); the settings kept and written back.
                with open(settings_file, encoding="utf-8") as f:
                    kept = f.read()
                reset_mark = len(log_text())
                restore_defaults()
                wait_until("Restore Defaults, applied, turns the comparison off",
                           lambda: "comparison off" in log_text()[reset_mark:])
                wait_until("... stops the slideshow, as its command does",
                           lambda: re.search(r"(?m)command Slideshow$", log_text()[reset_mark:]) is not None)
                wait_until("... and closes the color picker", lambda: "picker off" in log_text()[reset_mark:])
                close_settings()
                wait_until("A alone on the screen again", lambda: shows((cx, cy + 10, "a2_new")))
                xdotool("key", "q")
                app.wait(15)
                with open(settings_file, "w", encoding="utf-8") as f:
                    f.write(kept)

            # 9. The HDR quality checks (O7, D-169), on an output of SDR white alone (203 cd/m² its peak):
            # six bars 80 px wide of 60, 500, 2000 and 8000 cd/m², then Display P3's green and BT.2020's.
            bars_dir = os.path.join(work, "bars")
            os.makedirs(bars_dir)
            NITS = [60.0, 500.0, 2000.0, 8000.0]
            bars = [(n / 203.0,) * 3 for n in NITS] + [(-0.22494, 1.04206, -0.07864), (-0.58764, 1.13290, -0.10058)]

            def write_bars(name, order):
                row = np.repeat(np.array([bars[i] for i in order], dtype="<f4"), 80, axis=0)
                with open(os.path.join(bars_dir, name), "wb") as f:
                    f.write(b"PF\n480 240\n-1.0\n" + np.repeat(row[None], 240, axis=0).tobytes())
            write_bars("bars.pfm", range(6))
            edit_settings(("toolbar", "show", "false"), ("window", "showInfoBar", "false"), ("gallery", "show", "false"),
                          ("window", "showInfo", "false"), ("window", "gridLines", "none"), ("session", "settingsTab", "5"))
            before = len(log_text())
            app = launch([os.path.join(bars_dir, "bars.pfm")], log)
            wait_until("bars.pfm shown", lambda: "decoded for display: bars.pfm" in log_text()[before:])
            focus_viewer()
            wid = xdotool("search", "--onlyvisible", "--name", "ImageViewer$").stdout.split()[0]
            xdotool("windowsize", "--sync", wid, "1280", "800")
            wait_until("the window is 1280 px wide", lambda: window_geometry()[2] == 1280)
            x, y, w, h = window_geometry()
            cx, cy = x + w // 2, y + h // 2
            CYAN, YELLOW, ORANGE, RED = (0, 213, 255), (255, 214, 10), (255, 138, 0), (215, 25, 28)

            def share(bar, colour, left=None):
                """How much of a bar shows a colour, within 2 levels: of its inner 60 x 200 px."""
                shot = grab()
                if shot is None:
                    return -1.0
                start = (cx - 240 if left is None else left) + 80 * bar + 10
                part = shot[cy - 100:cy + 100, start:start + 60, :3].astype(int)
                return float((np.abs(part - np.array(colour)).max(axis=2) <= 2).mean())

            def striped(bar, colour, left=None):
                """The colour and, darker, its stripes, half and half: above the display's peak."""
                dark = [round(c * 0.45) for c in colour]
                return abs(share(bar, colour, left) - 0.5) < 0.05 and abs(share(bar, dark, left) - 0.5) < 0.05

            def panels(since):
                """What the checks' panels showed last: their waveform's title, their legend, their size."""
                found = re.findall(r"quality: panels: (.*)", log_text()[since:])
                return found[-1] if found else None
            mark = len(log_text())
            xdotool("key", "shift+c")
            wait_until("Shift+C: 500, 2000 and 8000 cd/m² yellow, orange and red, striped above the display's peak",
                       lambda: striped(1, YELLOW) and striped(2, ORANGE) and striped(3, RED))
            grey_level = round(255 * (1.055 * (60 / 203) ** (1 / 2.4) - 0.055))
            wait_until("... 60 cd/m² grey, as its luminance", lambda: share(0, (grey_level,) * 3) > 0.99)
            wait_until("... and the legend says what the stripes mark",
                       lambda: (panels(mark) or "").startswith("no waveform | Above this display's peak 203 cd/m² | no gamut |"))

            def placed():
                """Where the checks' panels are (over the panels at the window's side, next to them, at the other
                side), how far from that side and up, and their rectangle on the screen."""
                found = re.findall(r"panels placed: (\w+), \d+ px wide, (\d+) px in, (\d+) px up", log_text())
                size = re.search(r"\| (\d+)x(\d+) plot", panels(0) or "")
                if not found or not size:
                    return None
                where, inward, up = found[-1][0], int(found[-1][1]), int(found[-1][2])
                width, height = map(int, size.groups())
                left = x + w - SPACING - inward - width if where == "opposite" else x + SPACING + inward
                return where, inward, up, left, y + h - SPACING - up - height, width, height

            def legend_colours():
                """The three zones' swatches on the panel at the window's bottom right (D-171)."""
                shot, at = grab(), placed()
                if shot is None or at is None or at[:3] != ("opposite", 0, 0):
                    return False
                left, top, width, height = at[3:]
                part = shot[top:top + height, left:left + width, :3].astype(int)
                return all((np.abs(part - np.array(c)).max(axis=2) <= 3).sum() > 100 for c in (YELLOW, ORANGE, RED))
            wait_until("... with the zones' colours, at the window's bottom right", legend_colours)
            mark = len(log_text())
            xdotool("key", "shift+k")
            wait_until("Shift+K: stripes on BT.2020's green, outside Display P3, none on P3's own",
                       lambda: abs(share(5, CYAN) - 3 / 8) < 0.05 and share(4, CYAN) == 0 and share(3, CYAN) == 0)
            wait_until("... and the legend names the gamut",
                       lambda: "| Outside gamut Display P3 |" in (panels(mark) or ""))
            xdotool("key", "shift+c")
            wait_until("Shift+C again: False Color off, the gamut's stripes stay",
                       lambda: "no zones | Outside gamut" in (panels(mark) or "") and share(3, (255, 255, 255)) > 0.99
                       and abs(share(5, CYAN) - 3 / 8) < 0.05)
            # Color & HDR's Warning Gamut (the fifth entry up from the menu's end, then the third up from the
            # submenu's), its first choice, sRGB.
            xdotool("mousemove", "--sync", str(x + 200), str(y + 100))
            xdotool("click", "3")
            time.sleep(0.5)
            for key in ("Up",) * 5 + ("Right",) + ("Up",) * 3 + ("Right", "Return"):
                xdotool("key", key)
                time.sleep(0.15)
            wait_until("the menu's Warning Gamut, sRGB: P3's green outside it too, and the choice saved",
                       lambda: stored(r"(?m)^gamutTarget=srgb$") and abs(share(4, CYAN) - 3 / 8) < 0.05
                       and "| Outside gamut sRGB |" in (panels(mark) or ""))
            focus_viewer()
            mark = len(log_text())
            xdotool("key", "shift+p")
            wait_until("Shift+P: the waveform above the legend, saved",
                       lambda: stored(r"(?m)^showWaveform=true$") and (panels(mark) or "").startswith("Waveform | no zones |"))

            def plot():
                """The waveform's plot on the screen: its brightness, by rows and columns."""
                inside = re.search(r"plot (\d+),(\d+) (\d+)x(\d+)$", panels(0) or "")
                shot, at = grab(), placed()
                if not inside or shot is None or at is None:
                    return None
                left, top, across, down = map(int, inside.groups())
                left, top = at[3] + left, at[4] + top
                return shot[top:top + down, left:left + across, :3].astype(int).sum(axis=2) / 3

            def traces(order):
                """Each grey bar of the image, in its columns, as a line at its luminance and nothing beside it."""
                p = plot()
                if p is None:
                    return False
                for column, bar in enumerate(order):
                    if bar >= len(NITS):
                        continue
                    middle = p[:, int((column + 0.5) * p.shape[1] / 6)]
                    at = (1 - PQ(NITS[bar])) * p.shape[0]
                    if abs(int(np.argmax(middle)) - at) > 2 or middle.max() < 180 or np.median(middle) > 80:
                        return False
                return True

            def PQ(nits):  # SMPTE ST 2084
                v = (nits / 10000) ** (2610 / 16384)
                return ((3424 / 4096 + 2413 / 128 * v) / (1 + 2392 / 128 * v)) ** (2523 / 32)
            wait_until("... each bar at its luminance in its columns", lambda: traces(range(6)))
            xdotool("key", "shift+w")  # mirrored
            wait_until("... mirrored as the image is", lambda: traces(range(5, -1, -1)))
            xdotool("key", "shift+w")
            wait_until("... and back", lambda: traces(range(6)))
            xdotool("key", "k", "p")
            wait_until("K and P: the color picker and the information panel, at the left",
                       lambda: stored(r"(?m)^showInfo=true$") and "picker on" in log_text()[mark:])
            wait_until("... and the two panels where they were, at the right", lambda: placed()[:3] == ("opposite", 0, 0) and traces(range(6)))
            xdotool("key", "k", "p")
            wait_until("... both closed", lambda: stored(r"(?m)^showInfo=false$") and "picker off" in log_text()[mark:])
            # Color & HDR's groups (D-172, D-174, D-175, D-180): the altered pixels' box heads the quality checks,
            # the fourth row, their colour is under it, its swatches one stop, at the first (ruby, then emerald),
            # the Gamut Warning's box is the eighth and its gamut ends them; all back as they were at the second
            # turn. The bars above the display's peak are painted in that colour, and the information panel says
            # so in its last line, under the tone mapping, after a disc of that colour.
            RUBY = (224, 17, 95)

            def disc():
                """The ruby disc below the image: its width, its height, how full, its middle above the window's bottom."""
                shot = grab()
                if shot is None:
                    return None
                found = np.abs(shot[cy + 130:y + h, x:x + w, :3].astype(int) - np.array(RUBY)).max(axis=2) <= 2
                if not found.any():
                    return ()
                rows, columns = np.nonzero(found.any(axis=1))[0], np.nonzero(found.any(axis=0))[0]
                down, across = rows[-1] - rows[0] + 1, columns[-1] - columns[0] + 1
                return across, down, found.sum() / (across * down), h // 2 - 130 - (rows[0] + rows[-1]) / 2
            for gamut, step, altered, swatch, colour in (("p3", "Down", "true", "space", "#e0115f"),
                                                         ("srgb", "Up", "false", "Right", "#50c878")):
                dialog = open_settings()
                time.sleep(0.5)
                for key in ("Tab",) * 4 + ("space", "Tab", swatch) + ("Tab",) * 3 + ("space", "Tab", step):
                    xdotool("key", key)
                    time.sleep(0.05)
                apply_settings(dialog)
                wait_until(f"the Settings' quality checks: the altered pixels {altered} first, the gamut {gamut} last",
                           lambda: stored(rf"(?m)^gamutTarget={gamut}$") and stored(rf"(?m)^clipWarning={altered}$"))
                close_settings()
                wait_until(f"... their colour {colour}, on the image too",
                           lambda: stored(rf"(?m)^clipColor={colour}$")
                           and all((share(bar, RUBY) > 0.99) == (altered == "true") for bar in (1, 2, 3)))
                shown = "false" if altered == "true" else "true"  # on before, by its key
                wait_until(f"... the Gamut Warning's box, clear or ticked: {shown}, its stripes and its legend with it",
                           lambda: stored(rf"(?m)^showGamutWarning={shown}$")
                           and ("no gamut" if shown == "false" else "Outside gamut sRGB") in (panels(mark) or "")
                           and (abs(share(4, CYAN) - 3 / 8) < 0.05 if shown == "true" else share(4, CYAN) == 0))
                xdotool("key", "p")
                if altered == "true":
                    wait_until("P: a ruby disc in the information panel's last line",
                               lambda: (lambda d: bool(d) and abs(d[0] - d[1]) <= 1 and 4 <= d[0] <= 16 and 0.6 < d[2] < 0.95
                                        and SPACING + 10 < d[3] < SPACING + 32)(disc()))
                    xdotool("key", "shift+c")
                    wait_until("... none under False Color, which shows another image in their place", lambda: disc() == ())
                    xdotool("key", "shift+c")
                    wait_until("... and back", lambda: bool(disc()))
                else:
                    wait_until("P: the information panel", lambda: stored(r"(?m)^showInfo=true$"))
                    time.sleep(0.5)
                    if disc() != ():
                        fail("a ruby disc in the information panel with nothing highlighted")
                xdotool("key", "p")
                wait_until("... closed", lambda: stored(r"(?m)^showInfo=false$"))
            dialog = open_settings()
            time.sleep(0.5)
            for key in ("Tab",) * 7 + ("Up",):  # the position, above the gamut, its first choice
                xdotool("key", key)
                time.sleep(0.05)
            apply_settings(dialog)
            wait_until("the Settings' left for the panels: at the window's left, saved",
                       lambda: stored(r"(?m)^waveformSide=panels$") and (placed() or [None])[0] == "stacked")
            close_settings()
            wait_until("... each bar at its luminance there too", lambda: traces(range(6)))
            # Over the panels at the window's side, all at the widest one's width (D-150, D-170): in the padding
            # at both their edges, the panels one over the other, SPACING apart.

            def column_of_panels(count, at_least=340):
                at, shot = placed(), grab()
                if at is None or shot is None or at[0] != "stacked" or at[5] < at_least:
                    return False
                spans = []
                for column in (at[3] + 4, at[3] + at[5] - 5):
                    dark = shot[at[4] + 10:y + h, column, :3].max(axis=1) < 24  # black at 75 % over #212121
                    edges = np.nonzero(np.diff(np.concatenate(([False], dark, [False])).astype(int)))[0]
                    spans.append([(int(a), int(b)) for a, b in zip(edges[::2], edges[1::2])])
                gaps = [after[0] - before[1] for before, after in zip(spans[0], spans[0][1:])]
                # Their rounded corners take a pixel or two of each end in these columns.
                return spans[0] == spans[1] and len(spans[0]) == count and all(SPACING <= gap <= SPACING + 6 for gap in gaps)
            xdotool("windowsize", "--sync", wid, "1600", "960")  # the image right of the widest one
            wait_until("the window is 1600 x 960", lambda: window_geometry()[2:] == (1600, 960))
            x, y, w, h = window_geometry()
            wait_until("the waveform and the legend alone at the window's side", lambda: column_of_panels(2))
            xdotool("key", "k")
            wait_until("K: over the color picker, all as wide", lambda: column_of_panels(3) and placed()[2] > 0)
            xdotool("key", "p")
            wait_until("P: over the information panel and the picker, all as wide", lambda: column_of_panels(4))
            stack = placed()[2]
            xdotool("windowsize", "--sync", wid, "1600", str(2 * SPACING + stack))
            wait_until("a window without the height for it: next to them, SPACING apart",
                       lambda: window_geometry()[3] == 2 * SPACING + stack and (placed() or [None])[0] == "beside")
            x, y, w, h = window_geometry()

            def next_to_them():
                at, shot = placed(), grab()
                if at is None or shot is None or at[0] != "beside" or at[2] != 0:
                    return False
                dark = shot[y + h - SPACING - 20, x:at[3] + at[5], :3].max(axis=1) < 24
                gap = dark[at[1] - SPACING:at[1] + SPACING]  # around the gap, SPACING wide, that ends at the panel's edge
                return not gap[SPACING:].any() and gap[:SPACING - 1].all() and bool(dark[at[1] + SPACING:at[1] + SPACING + 6].all())
            wait_until("... at the window's bottom", next_to_them)
            xdotool("key", "k", "p")
            xdotool("windowsize", "--sync", wid, "1280", "800")
            wait_until("the window is 1280 x 800 again", lambda: window_geometry()[2:] == (1280, 800))
            x, y, w, h = window_geometry()
            wait_until("both closed: at the window's side again", lambda: column_of_panels(2))
            # Without room the waveform goes first, then the legend.
            xdotool("key", "shift+c")
            wait_until("False Color, the Gamut Warning and the waveform at once",
                       lambda: re.match(r"Waveform \| Above .* \| Outside gamut sRGB \|", panels(mark) or "") is not None)
            xdotool("windowsize", "--sync", wid, "1280", "340")
            wait_until("a window 340 px tall: the legend alone",
                       lambda: re.match(r"no waveform \| Above .* \| Outside", panels(mark) or "") is not None)
            xdotool("windowsize", "--sync", wid, "640", "600")
            wait_until("a window 640 px wide, no information panel: both", lambda: (panels(mark) or "").startswith("Waveform | Above"))
            xdotool("key", "p")
            wait_until("... with the information panel, the legend over it",
                       lambda: re.match(r"no waveform \| Above .* \| Outside", panels(mark) or "") is not None and placed()[0] == "stacked")
            xdotool("windowsize", "--sync", wid, "640", "340")
            wait_until("... and 340 px tall, neither", lambda: panels(mark) == "none")
            xdotool("windowsize", "--sync", wid, "640", "600")
            xdotool("key", "p")
            wait_until("... without it, both again", lambda: (panels(mark) or "").startswith("Waveform | Above"))
            xdotool("windowsize", "--sync", wid, "1280", "800")
            wait_until("the window is 1280 px wide again", lambda: window_geometry()[2] == 1280)
            xdotool("key", "q")
            app.wait(15)

            # The next launch, in the light theme: the waveform and the Gamut Warning on again (D-180), its gamut
            # kept, False Color off; the panels white, the plot on the dark theme's well in both themes, as the histogram's (D-164 (5)).
            edit_settings(("window", "theme", "light"), ("session", "settingsTab", "5"))
            before = mark = len(log_text())
            app = launch([os.path.join(bars_dir, "bars.pfm")], log)
            wait_until("launched again in the light theme: the waveform and the Gamut Warning, False Color off",
                       lambda: (panels(before) or "").startswith("Waveform | no zones | Outside gamut sRGB |"))
            focus_viewer()
            xdotool("key", "shift+k")
            wait_until("Shift+K: the waveform alone, saved", lambda: stored(r"(?m)^showGamutWarning=false$")
                       and (panels(before) or "").startswith("Waveform | no zones | no gamut |"))
            x, y, w, h = window_geometry()
            cx, cy = x + w // 2, y + h // 2
            wait_until("... each bar at its luminance, light on the dark well", lambda: traces(range(6)))

            def panel_is(value):
                shot, at = grab(), placed()  # the panel's padding, between its left edge and its text
                part = shot[at[4] + 20:at[4] + at[6] - 20, at[3] + 4].astype(int)
                return bool((np.abs(part[:, :3] - value) <= 3).all())
            white_panel = round(255 * round(75 * 2.55) / 255 + 0xd0 * (1 - round(75 * 2.55) / 255))
            wait_until(f"... on a white panel at 75 % over the light background ({white_panel})", lambda: panel_is(white_panel))
            xdotool("key", "shift+k")
            wait_until("Shift+K: the gamut chosen before, sRGB", lambda: "| Outside gamut sRGB |" in (panels(before) or ""))
            with open(settings_file, encoding="utf-8") as f:
                kept = f.read()
            xdotool("key", "shift+c")
            wait_until("False Color with the rest", lambda: (panels(before) or "").startswith("Waveform | Above"))
            restore_defaults()
            wait_until("Restore Defaults, applied, turns the three off, their panels at the right again (D-171)",
                       lambda: panels(before) == "none" and stored(r"(?m)^showWaveform=false$") and share(5, CYAN) == 0
                       and stored(r"(?m)^showGamutWarning=false$")
                       and stored(r"(?m)^waveformSide=opposite$"))
            close_settings()
            xdotool("key", "q")
            app.wait(15)
            with open(settings_file, "w", encoding="utf-8") as f:
                f.write(kept)
            edit_settings(("window", "theme", "system"), ("color", "showWaveform", "false"), ("color", "gamutTarget", "p3"),
                          ("color", "showGamutWarning", "false"), ("color", "waveformSide", "opposite"))

            # In the comparison (D-140): B the bars in the other order.
            if "--compare" in subprocess.run([exe, "--help"], capture_output=True, text=True,
                                             env=dict(os.environ, QT_QPA_PLATFORM="offscreen"), timeout=60).stdout:
                write_bars("mirrored.pfm", range(5, -1, -1))
                edit_settings(("shortcuts", "CompareSideBySide", "Alt+3"), ("shortcuts", "CompareDifference", "Alt+4"))
                before = mark = len(log_text())
                app = launch([os.path.join(bars_dir, "bars.pfm")], log)
                wait_until("bars.pfm shown", lambda: "decoded for display: bars.pfm" in log_text()[before:])
                focus_viewer()
                x, y, w, h = window_geometry()
                cx, cy = x + w // 2, y + h // 2
                xdotool("key", "a")
                dialog = find_dialog("Load Image B")
                if not dialog:
                    fail("A with no B chosen did not open B's dialog")
                xdotool("windowfocus", "--sync", dialog)
                xdotool("type", "--delay", "20", os.path.join(bars_dir, "mirrored.pfm"))
                xdotool("key", "Return")
                wait_until("B shown", lambda: "B shown: mirrored.pfm" in log_text()[before:])
                focus_viewer()
                xdotool("key", "shift+c", "shift+k", "shift+p")
                # The divider in the middle: A's bars 0 to 2 left of it, B's (5 to 0) 3 to 5 right.
                wait_until("the wipe: False Color and the Gamut Warning on A and on B",
                           lambda: striped(1, YELLOW) and striped(2, ORANGE) and striped(3, ORANGE) and striped(4, YELLOW)
                           and share(0, (grey_level,) * 3) > 0.99 and share(5, (grey_level,) * 3) > 0.99)
                xdotool("mousemove", "--sync", str(cx - 150), str(cy - 150))
                xdotool("mousemove", "--sync", str(cx - 150), str(cy - 60))
                wait_until("the pointer on A: A's waveform", lambda: (panels(before) or "").startswith("Waveform · A |") and traces(range(6)))
                xdotool("mousemove", "--sync", str(cx + 150), str(cy - 60))
                wait_until("the pointer on B: B's",
                           lambda: (panels(before) or "").startswith("Waveform · B |") and traces(range(5, -1, -1)))
                xdotool("key", "alt+4")
                wait_until("the difference: none of the three", lambda: panels(before) == "none")
                mark = len(log_text())
                xdotool("key", "shift+p")
                time.sleep(1)
                if "command Waveform" in log_text()[mark:] or not stored(r"(?m)^showWaveform=true$"):
                    fail("the difference took Shift+P, which it has no use for")
                xdotool("key", "alt+3")
                wait_until("side by side: all of them again", lambda: re.match(r"Waveform · [AB] \| Above .* \| Outside", panels(before) or "") is not None)
                xdotool("key", "shift+c", "shift+k", "shift+p")
                wait_until("the three off", lambda: panels(before) == "none" and stored(r"(?m)^showWaveform=false$"))
                xdotool("key", "q")
                app.wait(15)

            # 10. Gain maps (D-183): four bars 80 px wide, each of its own gain, in a file whose base is the HDR
            # version: what this SDR display shows with the map is its SDR version, tests/gainmap_corpus.py's
            # calculation; without it the base, which is within SDR white here, as it is stored.
            map_dir = os.path.join(work, "gainmap")
            os.makedirs(map_dir)
            meta = gainmap_corpus.Meta(0.0, 2.0, base_headroom=2.0, other_headroom=0.0, space="bt709")
            bar_colours = {}

            def write_mapped(name, levels, gains):
                across = lambda values: np.repeat(np.array(values, dtype=np.uint8), 80)
                base = gainmap_corpus.jpeg(np.repeat(across(levels)[None, :, None], 240, axis=0).repeat(3, axis=2))
                gain_map = gainmap_corpus.jpeg(np.repeat(across(gains)[None], 240, axis=0))
                with open(os.path.join(map_dir, name), "wb") as f:
                    f.write(gainmap_corpus.with_gain_map(
                        base, gain_map, gainmap_corpus.xmp_segment(gainmap_corpus.announcement(0)), gainmap_corpus.xmp_segment(meta.adobe(1))))
                light = gainmap_corpus.srgb_decode(gainmap_corpus.jpeg_pixels(base))
                other = np.clip(gainmap_corpus.expected(light, gainmap_corpus.jpeg_pixels(gain_map), meta), 0, 1)
                encoded = np.where(other <= 0.0031308, other * 12.92, 1.055 * other ** (1 / 2.4) - 0.055)
                middle = slice(40, None, 80)
                bar_colours[name] = {"base": gainmap_corpus.jpeg_pixels(base)[120, middle] * 255, "mapped": encoded[120, middle] * 255}
            write_mapped("a.jpg", [250, 220, 180, 140], [255, 200, 120, 30])
            write_mapped("b.jpg", [130, 170, 210, 240], [60, 250, 0, 180])
            edit_settings(("color", "falseColor", "false"), ("color", "gamutWarning", "false"), ("color", "showWaveform", "false"),
                          ("shortcuts", "CompareSideBySide", "Alt+3"))

            def showing(version, names=("a.jpg",)):
                """Every bar of each image of `names`, side by side, within 2 levels of its colour in that version."""
                shot = grab()
                if shot is None:
                    return False
                x, y, w, h = window_geometry()
                for i, name in enumerate(names):
                    middle = x + w * (2 * i + 1) // (2 * len(names))
                    for bar, colour in enumerate(bar_colours[name][version]):
                        pixel = shot[y + h // 2, middle - 160 + 80 * bar + 40, :3].astype(float)
                        if np.abs(pixel - colour).max() > 2:
                            return False
                return True
            before = len(log_text())
            app = launch([os.path.join(map_dir, "a.jpg")], log)
            wait_until("a.jpg shown", lambda: "decoded for display: a.jpg" in log_text()[before:])
            focus_viewer()
            wait_until("a gain map: the SDR version of a photograph whose base is the HDR one", lambda: showing("mapped"))
            xdotool("key", "d")
            wait_until("D: the base, saved", lambda: showing("base") and stored(r"(?m)^gainMap=false$"))
            xdotool("key", "q")
            app.wait(15)
            before = len(log_text())
            app = launch([os.path.join(map_dir, "a.jpg")], log)
            wait_until("a.jpg shown", lambda: "decoded for display: a.jpg" in log_text()[before:])
            focus_viewer()
            wait_until("launched again: the base still", lambda: showing("base"))
            xdotool("key", "d")
            wait_until("D again: its SDR version", lambda: showing("mapped") and stored(r"(?m)^gainMap=true$"))
            if "--compare" in subprocess.run([exe, "--help"], capture_output=True, text=True,
                                             env=dict(os.environ, QT_QPA_PLATFORM="offscreen"), timeout=60).stdout:
                xdotool("key", "a")
                dialog = find_dialog("Load Image B")
                if not dialog:
                    fail("A with no B chosen did not open B's dialog")
                xdotool("windowfocus", "--sync", dialog)
                xdotool("type", "--delay", "20", os.path.join(map_dir, "b.jpg"))
                xdotool("key", "Return")
                wait_until("B shown", lambda: "B shown: b.jpg" in log_text()[before:])

                def wiped():
                    """The wipe on screen: A's second bar left of the divider, B's third right of it."""
                    shot = grab()
                    if shot is None:
                        return False
                    x, y, w, h = window_geometry()
                    return all(np.abs(shot[y + h // 4 * 2 - 60, x + w // 2 + side, :3].astype(float)
                                      - bar_colours[name]["mapped"][bar]).max() <= 2
                               for name, bar, side in (("a.jpg", 1, -40), ("b.jpg", 2, 40)))
                # Before the key: the dialog's window, still closing, would take the focus with it.
                wait_until("the wipe: the map of each", wiped)
                focus_viewer()
                xdotool("key", "alt+3")
                wait_until("side by side: the map of each", lambda: showing("mapped", ("a.jpg", "b.jpg")))
                xdotool("key", "d")
                wait_until("D: the base of each", lambda: showing("base", ("a.jpg", "b.jpg")))
                xdotool("key", "d")
                wait_until("D again: the map of each", lambda: showing("mapped", ("a.jpg", "b.jpg")))
            xdotool("key", "q")
            app.wait(15)

            # 3 and 4 need the SVG renderer (scripts/build-svg.sh): a build without it skips them,
            # CI ($CI set) fails instead.
            if not svg_renderer:
                if os.environ.get("CI"):
                    fail("no SVG renderer in this build")
                print("skip 3 and 4: no SVG renderer in this build (scripts/build-svg.sh)")
            else:
                # 3. The zoom's detail (D-93): an SVG enlarged on screen is drawn again at the zoom
                # shown, in every orientation. A line a quarter of a pixel wide, on the left half of the
                # image, is a light grey at 100 %; at 931 % the enlarged image keeps that grey, and the
                # detail draws it black and 2 px wide, where the view turns and mirrors it.
                line_dir = os.path.join(work, "line")
                os.makedirs(line_dir)
                line = os.path.join(line_dir, "line.svg")
                with open(line, "w") as f:
                    f.write('<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200">'
                            '<rect width="200" height="200" fill="#fff"/>'
                            '<path d="M20 100.5H100" stroke="#000" stroke-width="0.25"/></svg>')
                edit_settings(("view", "magnifierZoom", "16"), ("view", "magnifierRadius", "75"))
                before = len(log_text())
                app = launch([line], log)
                wait_until("the SVG shown", lambda: grab() is not None and "line.svg" in viewer()[0])
                x, y, w, h = window_geometry()
                cx, cy = x + w // 2, y + h // 2

                def sides():
                    """The darkest pixel left, right, above and below the window's centre."""
                    shot = grab()
                    if shot is None:
                        return None
                    s = shot.min(axis=2).astype(int)
                    return (s[cy - 8:cy + 9, cx - 80:cx - 10].min(), s[cy - 8:cy + 9, cx + 10:cx + 80].min(),
                            s[cy - 80:cy - 10, cx - 8:cx + 9].min(), s[cy + 10:cy + 80, cx - 8:cx + 9].min())
                xdotool("key", "1")
                wait_until("at 100 % the line is a light grey", lambda: (s := sides()) and 150 < s[0] < 230)

                # The magnifier over the detail (D-126): at 195 % the detail draws the line half a pixel
                # wide, a grey; the lens at 16:1 shows each of the detail's pixels as a square about eight
                # pixels wide, so across the line one or two greys, each over several rows, never the
                # ramp that reading between the detail's pixels would draw.
                zoomed = len(log_text())
                for _ in range(3):
                    xdotool("key", "plus")
                wait_until("at 195 % the detail drawn", lambda: "detail drawn: line.svg" in log_text()[zoomed:])
                xdotool("mousemove", "--sync", str(cx - 60), str(cy))
                xdotool("key", "y")
                wait_until("the magnifier on at 16:1", lambda: "magnifier on 16" in log_text()[zoomed:])
                xdotool("mousemove", "--sync", str(cx - 61), str(cy))

                def lens_greys():
                    shot = grab()
                    if shot is None:
                        return None
                    column = shot.min(axis=2).astype(int)[cy - 40:cy + 41, cx - 61]
                    return [int(v) for v in column if v < 245]

                def squares():
                    greys = lens_greys()
                    return bool(greys) and len(set(greys)) <= 2 and len(greys) >= 4
                wait_until("in the lens the detail's pixels are squares, not a ramp", squares)
                xdotool("key", "y")
                xdotool("mousemove", "--sync", str(cx), str(cy))
                xdotool("key", "1")
                wait_until("at 100 % again", lambda: (s := sides()) and 150 < s[0] < 230)
                for _ in range(10):
                    xdotool("key", "plus")
                wait_until("at 931 % the detail draws the line black, on the left", lambda: sides() == (0, 255, 255, 255))
                rows = (grab().min(axis=2)[cy - 10:cy + 11, cx - 40] < 128).sum()
                if not 2 <= rows <= 3:
                    fail(f"the line is {rows} px wide at 931 %, not 2.3 (see {shot_path})")
                for keys, want, where in ((("r",), (255, 255, 0, 255), "turned clockwise, above"),
                                          (("shift+h",), (255, 255, 255, 0), "flipped, below"),
                                          (("shift+r",), (255, 0, 255, 255), "turned back, on the right")):
                    xdotool("key", *keys)
                    wait_until(f"the detail follows the view: {where}", lambda: sides() == want)

                    # On the screen's pixel grid whatever the turn (D-94): across the line (2.3 px wide), at
                    # most four pixels short of white, one of them black; half a pixel off, the
                    # interpolation spreads it over five, none black. The detail drawn before the turn,
                    # turned by the shader, shows until the one drawn for the new view arrives.
                    def sharp(where=where):
                        shot = grab()
                        if shot is None:
                            return False
                        shot = shot.min(axis=2).astype(int)
                        across = shot[cy - 40, cx - 12:cx + 13] if where.endswith("above") else (
                            shot[cy + 40, cx - 12:cx + 13] if where.endswith("below") else shot[cy - 12:cy + 13, cx + 40])
                        grey = [int(v) for v in across if v < 250]
                        return 1 <= len(grey) <= 4 and min(grey) == 0
                    wait_until("... and sharp on the screen's pixel grid", sharp)
                # The details after the first draw the document their worker holds, sent once (D-95).
                if 'SVG document held by its worker: "line.svg"' not in log_text()[before:]:
                    fail("each detail sent and parsed the SVG again")
                xdotool("key", "1")
                wait_until("back at 100 %, the image's own pixels again", lambda: (s := sides()) and 150 < s[1] < 230)
                xdotool("key", "q")
                app.wait(15)
                # 100 % is the document's own size (D-99), sharp in every turn and mirror: an SVG larger
                # than the window, drawn at the window's size (D-94), gets its detail at 1, and its lines
                # one pixel wide are black on white. It was shown at 27 %; at 100 % (its sides rounded
                # up to whole texels) the detail was squeezed off the screen's pixel grid, mirrored too.
                large = os.path.join(line_dir, "large.svg")
                with open(large, "w") as f:
                    f.write('<svg xmlns="http://www.w3.org/2000/svg" width="4001" height="3001">'
                            '<rect width="4001" height="3001" fill="#fff"/>'
                            + "".join(f'<rect y="{v}" width="4001" height="1"/>' for v in range(5, 3001, 10))
                            + "".join(f'<rect x="{u}" width="1" height="3001"/>' for u in range(5, 4001, 10)) + '</svg>')
                before = len(log_text())
                app = launch([large], log)
                wait_until("the large SVG shown", lambda: "decoded for display: large.svg" in log_text()[before:])
                focus_viewer()

                def lines_sharp():
                    shot = grab()
                    if shot is None:
                        return False
                    x, y, w, h = window_geometry()
                    middle = shot[y + h // 4:y + 3 * h // 4, x + w // 4:x + 3 * w // 4].astype(int).max(axis=2)
                    return not ((middle > 20) & (middle < 235)).any() and (middle <= 20).mean() > 0.1
                def details_at_100():
                    return len(re.findall(r"detail drawn: large\.svg .* at 1 in ", log_text()[before:]))
                drawn = 0  # the first may come before 1 is pressed: 100 % may be the zoom kept (D-65)
                for keys in ([], ["shift+w"], ["r"]):
                    for key in keys:
                        xdotool("key", key)
                    xdotool("key", "1")
                    what = "at 100 %" + (" after " + " ".join(keys) if keys else "")
                    wait_until(f"{what} the large SVG's detail is drawn one document pixel per device pixel",
                               lambda: details_at_100() > drawn)
                    wait_until(f"{what} its lines one pixel wide are sharp", lines_sharp)
                    drawn = details_at_100()
                xdotool("key", "q")
                app.wait(15)
                # An SVG drawn for a smaller window (D-106): opened in the window, which then grows, it is
                # drawn again for the window once the window stays, in place of a detail of the whole
                # view; back at Fit after a zoom, its own texture serves, and no detail is drawn again.
                # Before, the fit needed a detail of the whole view, drawn again after every zoom.
                before = len(log_text())
                app = launch([large], log)
                wait_until("the large SVG shown", lambda: "decoded for display: large.svg" in log_text()[before:])
                focus_viewer()
                xdotool("key", "0")  # Fit to Window (100 % above is the zoom mode kept, D-65)
                time.sleep(1)
                if window_geometry()[2] >= 1600:
                    fail("the window did not open narrower than the screen")
                resized = len(log_text())
                wid = xdotool("search", "--onlyvisible", "--name", "ImageViewer$").stdout.split()[0]
                xdotool("windowsize", "--sync", wid, "1600", "1000")
                wait_until("the large SVG drawn again for the larger window (4001 x 3001 within 1600 x 1000)",
                           lambda: "drawn again for the window: large.svg 1334x1000" in log_text()[resized:])
                time.sleep(1)
                grown = log_text()[resized:]
                if re.search(r"detail drawn: large\.svg", grown):
                    fail("a detail of the whole view was drawn as well as the image for the window")
                for _ in range(2):
                    xdotool("key", "plus")
                wait_until("zoomed in past the window's size, the detail drawn",
                           lambda: re.search(r"detail drawn: large\.svg", log_text()[resized:]) is not None)
                zoomed = len(log_text())
                xdotool("key", "0")
                time.sleep(2)
                back = log_text()[zoomed:]
                if re.search(r"detail drawn: large\.svg|drawn again for the window", back):
                    fail("back at Fit, the SVG was drawn again (a detail or the image) instead of its own texture")
                xdotool("windowsize", "--sync", wid, "1280", "800")
                time.sleep(1)
                if "drawn again for the window" in log_text()[zoomed:]:
                    fail("a smaller window drew the SVG again")
                print("ok   an SVG drawn for a smaller window is drawn again once the window grows; Fit after a zoom needs no detail")
                xdotool("key", "q")
                app.wait(15)

                # An SVG turned a quarter (D-111) is drawn for the window as the turned view fits it: a
                # document of 1000 x 4000 in a window of 1280 x 800, 200 x 800 upright, is drawn again
                # 320 x 1280 once turned, and Fit after a zoom needs no detail. Before, it was drawn for
                # the window's other side, and every fit of the turned view needed a detail of all of it.
                tall_dir = os.path.join(work, "tall")
                os.makedirs(tall_dir)
                tall = os.path.join(tall_dir, "tall.svg")
                with open(tall, "w") as f:
                    f.write('<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="4000">'
                            '<rect width="1000" height="4000" fill="#fff"/>'
                            '<path d="M100 100H900V3900H100Z" fill="none" stroke="#000" stroke-width="20"/></svg>')
                before = len(log_text())
                app = launch([tall], log)
                wait_until("the tall SVG shown", lambda: "decoded for display: tall.svg" in log_text()[before:])
                focus_viewer()
                xdotool("key", "0")
                wid = xdotool("search", "--onlyvisible", "--name", "ImageViewer$").stdout.split()[0]
                xdotool("windowsize", "--sync", wid, "1280", "800")
                wait_until("the window is 1280 x 800", lambda: window_geometry()[2:] == (1280, 800))
                time.sleep(2)  # drawn for this window, if it opened smaller (D-106)
                turned = len(log_text())
                xdotool("key", "r")
                wait_until("turned a quarter, the tall SVG is drawn again for the window (320 x 1280)",
                           lambda: "drawn again for the window: tall.svg 320x1280" in log_text()[turned:])
                time.sleep(1)
                if re.search(r"detail drawn: tall\.svg", log_text()[turned:]):
                    fail("a detail of the whole turned view was drawn as well as the image for the window")
                xdotool("key", "plus")
                wait_until("the turned SVG zoomed in, the detail drawn",
                           lambda: re.search(r"detail drawn: tall\.svg", log_text()[turned:]) is not None)
                zoomed = len(log_text())
                xdotool("key", "0")
                time.sleep(2)
                if re.search(r"detail drawn: tall\.svg|drawn again for the window", log_text()[zoomed:]):
                    fail("back at Fit, the turned SVG was drawn again (a detail or the image) instead of its own texture")
                print("ok   an SVG turned a quarter is drawn again for the window as it fits; Fit after a zoom needs no detail")
                xdotool("key", "q")
                app.wait(15)

                # 4. A folder of SVGs (D-94): each decoding thread starts one SVG worker and keeps it,
                # rather than one process per document; the interface answers throughout (the latency
                # log: the event loop more than 100 ms late), the owner's artwork with 17 filters too.
                # The window opens on a PNG of the folder, larger than the window (drawn interpolated, as
                # an SVG always is), and the measure starts once it is up: its first frames build the
                # renderer's pipelines on the GUI thread, and llvmpipe compiles each sampling it meets
                # (half a second to two, a PNG's as an SVG's), which is not reading SVGs.
                svg_dir = os.path.join(work, "svgs")
                os.makedirs(svg_dir)
                for i in range(6):
                    with open(os.path.join(svg_dir, f"s{i}.svg"), "w") as f:
                        f.write(f'<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600">'
                                f'<rect width="800" height="600" fill="#{40 * i:02x}6090"/>'
                                f'<circle cx="400" cy="300" r="{60 + 30 * i}" fill="#fc0"/></svg>')
                shutil.copy(os.path.join(os.path.dirname(os.path.abspath(__file__)), "data", "IV_claude_v5_mix_v1.svg"),
                            os.path.join(svg_dir, "s6.svg"))
                Image.new("RGB", (2400, 1800), (40, 90, 150)).save(os.path.join(svg_dir, "a.png"))
                # With the gallery, whose threads (two to four, D-176) read the documents' thumbnails beside the image:
                # the workers this section is about. Set here, not left by the sections before it (the
                # toolbar's hides the gallery, and ran this section with one worker, D-119).
                edit_settings(("gallery", "show", "true"))
                before = len(log_text())
                app = launch([os.path.join(svg_dir, "a.png")], log)
                wait_until("the folder's PNG shown", lambda: "decoded for display: a.png" in log_text()[before:])
                time.sleep(3)  # the window's first frames (its pipelines) are done
                settled = len(log_text())
                for name in ("s0", "s1", "s2", "s3", "s4", "s5", "s6"):
                    xdotool("key", "Right")
                    wait_until(f"{name}.svg shown", lambda name=name: re.search(rf"(decoded for display|shown from the cache): {name}\.svg",
                                                                              log_text()[settled:]) is not None)
                time.sleep(1)
                xdotool("key", "q")
                app.wait(30)
                session = log_text()[before:]
                starts = session.count("SVG worker started")
                most = 2 + min(max(os.cpu_count() or 1, 2), 4)  # the decode thread, the detail's, the gallery's
                if not 1 <= starts <= most:
                    fail(f"{starts} SVG workers started for 7 documents and their thumbnails, at most {most} expected")
                print(f"ok   7 SVGs and their thumbnails: {starts} SVG workers started, one per decoding thread")
                # A late tick is the GPU's when render() named a frame as long just before it: llvmpipe
                # (OpenGL on the runners) compiles shader variants and makes mipmaps on the GUI thread.
                # Anything else that held the event loop up is ours, and fails.
                ours, frames, frame = [], [], 0
                for kind, ms in re.findall(r"(a frame took|the event loop answered) (\d+) ms", log_text()[settled:]):
                    if kind == "a frame took":
                        frame = max(frame, int(ms))
                        frames.append(int(ms))
                        continue
                    if int(ms) > 250 and frame < int(ms) - 60:
                        ours.append(int(ms))
                    frame = 0
                if ours:
                    fail(f"the interface did not answer for {max(ours)} ms while SVGs were read, outside drawing ({ours})")
                print(f"ok   the interface answered throughout: no stall but frames drawn ({frames or 'none'} ms)")

            # The themes (the owner, D-164). Follow system, the default, where the system names no scheme
            # (no desktop Qt knows a theme of: every section above): the dark theme, and the system giving
            # no dark palette, Qt's own, imposed, in Fusion, the menus on its window colour, #323232.
            if "theme: dark following the system" not in log_text() or "dark palette: Qt's own, in Fusion" not in log_text() \
                    or "menu panel #323232" not in log_text() or "menu panel #3f3f3f" in log_text():
                fail("without a desktop's theme, the dark theme's palette was not Qt's own, imposed, the menus not on #323232")
            print("ok   without a desktop's theme, the dark theme: Qt's own dark palette imposed, the menus on #323232")

            def grey(px, py, value, tolerance=2):
                shot = grab()
                return shot is not None and all(abs(int(c) - value) <= tolerance for c in shot[py, px][:3])

            def context_menu_on(what, matches):
                """The context menu opened down and right of the pointer on the background, its panel the
                colour the viewer logs (the palette's window colour, opaque) when `matches` holds for it, and
                on screen in that colour, above its first row's glyph and name."""
                at = (x + w // 3, y + h // 3)
                xdotool("mousemove", "--sync", str(at[0]), str(at[1]))
                xdotool("click", "3")
                panel = []

                def logged():
                    names = re.findall(r"menu panel #([0-9a-f]{6})", log_text()[before:])
                    panel[:] = [int(names[-1][i:i + 2], 16) for i in (0, 2, 4)] if names else []
                    return bool(panel) and matches(panel)
                wait_until(f"the context menu on the palette's window colour, {what}", logged)

                def drawn():
                    shot = grab()
                    return shot is not None and all(abs(int(c) - e) <= 2 for c, e in zip(shot[at[1] + 3, at[0] + 150][:3], panel))
                wait_until(f"the context menu drawn in it, #{''.join(f'{c:02x}' for c in panel)}", drawn)
                xdotool("key", "Escape")
                time.sleep(0.5)
                focus_viewer()

            # The dark theme chosen, under GNOME's theme: the dark scheme asked for and given, the same
            # palette as Qt's own (the dialogs themselves read black through xwd under Xvfb here, dark or not).
            edit_settings(("window", "theme", "dark"))
            before = len(log_text())
            app = launch([os.path.join(gallery_dir, "g01.png")], log, desktop="GNOME")
            wait_until("under GNOME's theme, the dark theme chosen: the dark scheme asked for and given",
                       lambda: "theme: dark chosen" in log_text()[before:] and "dark palette: the system's" in log_text()[before:])
            wait_until("g01.png shown", lambda: "decoded for display: g01.png" in log_text()[before:])
            time.sleep(2)  # the window's first frames
            focus_viewer()
            x, y, w, h = window_geometry()
            context_menu_on("#323232", lambda c: c == [0x32] * 3)
            xdotool("key", "q")
            app.wait(15)

            # The light theme chosen, the dark one's mirror: under GNOME's theme the light scheme asked for
            # and given, the menus on its palette's window colour (Qt's own light one, #efefef, where Qt has
            # no GTK plugin; GTK's theme's where it has, as CI's Qt), lighter than the fallback #c0c0c0; the
            # light theme's background, #d0d0d0, and its white panels: the information bar at 75 % over it.
            edit_settings(("window", "theme", "light"), ("window", "showInfoBar", "true"), ("toolbar", "show", "false"))
            before = len(log_text())
            app = launch([os.path.join(gallery_dir, "g01.png")], log, desktop="GNOME")
            wait_until("under GNOME's theme, the light theme chosen: the light scheme asked for and given",
                       lambda: "theme: light chosen" in log_text()[before:] and "light palette: the system's" in log_text()[before:])
            wait_until("g01.png shown", lambda: "decoded for display: g01.png" in log_text()[before:])
            time.sleep(2)
            focus_viewer()
            x, y, w, h = window_geometry()
            free = (x + w // 4, y + h // 2)  # the background, beside the image, past the side zone
            white_bar = round(255 * round(75 * 2.55) / 255 + 0xd0 * (1 - round(75 * 2.55) / 255))
            wait_until("the light theme's background, #d0d0d0", lambda: grey(*free, 0xd0))
            wait_until(f"the information bar white at 75 % over it ({white_bar})", lambda: grey(x + w // 2, y + SPACING + 3, white_bar, 3))
            context_menu_on("light, not the fallback #c0c0c0", lambda c: min(c) > 0xc0)
            # Restore Defaults, applied, gives Follow system back, at once, in the scheme GNOME's theme names:
            # none without its portal and a GTK theme Qt reads (here), so the dark theme, Qt's own dark palette
            # imposed again; the GTK theme's where Qt has its GTK plugin (CI's Qt: Adwaita's, light), given.
            # Its background follows; the Settings dialog, rebuilt in the new palette, stays open.
            before = len(log_text())
            restore_defaults()
            followed = []

            def following():
                found = re.search(r"theme: (light|dark) following the system\n(?:.*\n)*?.*\1 palette: (the system's|Qt's own, in Fusion)",
                                  log_text()[before:])
                followed[:] = [found[1], found[2]] if found else []
                return bool(found)
            wait_until("Restore Defaults: Follow system at once, in the scheme the system names", following)
            print(f"ok   ... the {followed[0]} theme, {followed[1]} palette")
            wait_until("... the theme saved as Follow system", lambda: stored(r"(?m)^theme=system$"))
            close_settings()
            background = 0xd0 if followed[0] == "light" else 0x21
            wait_until(f"... and the {followed[0]} theme's background, #{background:02x}{background:02x}{background:02x}",
                       lambda: grey(*free, background))
            xdotool("key", "q")
            app.wait(15)
        finally:
            if app is not None and app.poll() is None:
                app.terminate()
                app.wait(10)
finally:
    xvfb.stop(server)

if app is None or app.returncode != 0:
    print(open(log_path, encoding="utf-8", errors="replace").read())
    fail(f"ImageViewer exited with code {app.returncode}")
print(f"{rhi}: all interaction checks passed")

