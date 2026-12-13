"""Xvfb on a free display for the Linux GUI tests (screen, render, UI and animation tests).

Xvfb chooses the display number itself and writes it to -displayfd once it accepts
connections, so there is no fixed display number to collide with and no sleep.

-noreset: by default the server resets each time its last client leaves, and a client that
connects as the reset begins loses its connection. A viewer started while a screen grab (xwd) or
an xdotool call is the only other client could fail so ("could not connect to display", exit code
-6): in CI once, after many launches; here 3 of 1600 clients started beside back-to-back grabs,
and none of 1600 with -noreset.
"""
import os
import select
import subprocess
import time


def start(screen="640x480x24", timeout_s=30):
    """Start Xvfb; return (process, display) with display like ':1'."""
    read_fd, write_fd = os.pipe()
    process = subprocess.Popen(["Xvfb", "-displayfd", str(write_fd), "-screen", "0", screen, "-nolisten", "tcp",
                                "-noreset"],
                               pass_fds=(write_fd,), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    os.close(write_fd)
    reply = b""
    deadline = time.monotonic() + timeout_s
    try:
        while not reply.endswith(b"\n"):
            remaining = deadline - time.monotonic()
            if remaining <= 0 or not select.select([read_fd], [], [], remaining)[0]:
                raise RuntimeError(f"Xvfb did not report a display within {timeout_s} s")
            chunk = os.read(read_fd, 64)
            if not chunk:
                raise RuntimeError(f"Xvfb exited with code {process.wait(10)} before reporting a display")
            reply += chunk
    except BaseException:
        stop(process)
        raise
    finally:
        os.close(read_fd)
    return process, ":" + reply.decode().strip()


def grab(display, path):
    """The screen as an int array (rows, columns, RGB) through the PNG `path`, or None if the capture failed."""
    import numpy as np  # only the tests that look at the screen need them
    from PIL import Image
    # Two processes joined by a pipe, never a shell: a path with a space, a quote or a "$" stays one
    # argument (it came from SCREEN_TEST_DIR, UI_TEST_DIR or ANIMATION_TEST_DIR); "png:" keeps a
    # colon in it from naming another format to ImageMagick.
    xwd = subprocess.Popen(["xwd", "-root", "-silent", "-display", display], stdout=subprocess.PIPE,
                           stderr=subprocess.DEVNULL)
    try:
        converted = subprocess.run(["convert", "xwd:-", "png:" + path], stdin=xwd.stdout, stderr=subprocess.DEVNULL)
    finally:
        xwd.stdout.close()
        captured = xwd.wait()
    if captured != 0 or converted.returncode != 0 or not os.path.exists(path):
        return None
    return np.asarray(Image.open(path).convert("RGB")).astype(int)


def stop(process):
    process.terminate()
    try:
        process.wait(10)
    except subprocess.TimeoutExpired:
        process.kill()
        process.wait()
