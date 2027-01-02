"""Gain maps (O1, D-183) against an independent calculation: what the viewer shows of a file that has one.

The files and their references come from tests/gainmap_corpus.py: each kind of metadata (Adobe's XMP, ISO
21496-1, Apple's XMP and maker notes), one and three channels, an SDR and an HDR base, in JPEG, AVIF, JPEG XL and HEIC
(D-186; where there is a decoder of HEVC, so in CI on macOS).
Each is drawn by `ImageViewer --render`, which also compares the GPU with the CPU's own mix, and the result is
compared here with the reference:
  - without --gain-map, the base as the file stores it, and so on every display the base is made for;
  - with it, the alternate version on a display bright enough, and in between the mix ISO 21496-1 defines,
    on an extended-range, an scRGB and a PQ output;
  - on an SDR display, an SDR base pixel for pixel as without its map, an HDR base as its SDR version;
  - the quality checks (D-169) on the HDR version whatever the display, and a reduced view;
  - the A/B comparison's four modes, with a map in A, in B and in both;
  - a map that cannot be used: the base, and `--info` says why.

usage: python3 tests/gainmap_test.py <ImageViewer> [vulkan|opengl]
  Linux:          Xvfb + xcb; Vulkan (default) or OpenGL.
  Windows, macOS: offscreen platform; the native backend (D3D11, Metal), no argument.
exit:  0 pass, 1 fail, 4 no usable GPU/QRhi on this machine (the harness's own code)
needs: numpy, Pillow; on Linux also Xvfb
env:   GAINMAP_TEST_DIR  where to keep the files and the GPU results (default: a temp dir)
"""
import itertools
import os
import platform
import re
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor

import numpy as np

import gainmap_corpus as corpus
import hdr_corpus as hdr

SYSTEM = platform.system()
NATIVE = {"Windows": "d3d11", "Darwin": "metal"}
GPU_UNAVAILABLE = 4  # ImageViewer --render: the GPU/QRhi could not be initialised
# Of a pixel's brightest component: RGBA16F rounds each of the two versions by up to 5e-4, which a colour at the
# edge of BT.2020, stored in BT.709 with a large negative component, grows to 2.8e-3 in the mix (0.004 stops).
TOLERANCE = 3e-3
DARKEST = 2e-4       # and of SDR white (0.04 cd/m²), where a base of 8 bits has no finer step

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
exe = os.path.abspath(sys.argv[1])
rhi = sys.argv[2] if len(sys.argv) > 2 else NATIVE.get(SYSTEM, "vulkan")
allowed = ("vulkan", "opengl") if SYSTEM == "Linux" else (NATIVE.get(SYSTEM),)
if rhi not in allowed:
    sys.exit(f"usage: gainmap_test.py <ImageViewer> [{'|'.join(filter(None, allowed))}] (on {SYSTEM})")
work = os.environ.get("GAINMAP_TEST_DIR") or tempfile.mkdtemp(prefix="imageviewer-gainmap-")
os.makedirs(work, exist_ok=True)

env = dict(os.environ)
server = None
if SYSTEM == "Linux":  # the Vulkan and OpenGL loaders need an X display
    import xvfb
    server, display = xvfb.start()
    env.update(DISPLAY=display, QT_QPA_PLATFORM="xcb", IMAGEVIEWER_RHI=rhi, LC_ALL="C.UTF-8")
else:
    env.update(QT_QPA_PLATFORM="offscreen")

failures = []
counter = itertools.count()
drawn = 0


def run(*args):
    return subprocess.run([exe, *args], env=env, capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=120)


def read_pfm(path):
    with open(path, "rb") as f:
        assert f.readline().strip() == b"PF"
        w, h = map(int, f.readline().split())
        scale = float(f.readline())
        data = np.frombuffer(f.read(), dtype="<f4" if scale < 0 else ">f4")
    return data.reshape(h, w, 3)[::-1].astype(np.float64)


def write_pfm(path, rgb):
    with open(path, "wb") as f:
        f.write(f"PF\n{rgb.shape[1]} {rgb.shape[0]}\n-1.0\n".encode())
        f.write(np.ascontiguousarray(rgb[::-1], dtype="<f4").tobytes())


def render(path, *args):
    """The picture drawn and what the harness says of it; None where the harness fails (and the test with it)."""
    global drawn
    pfm = os.path.join(work, f"{rhi}-{next(counter)}.pfm")
    result = run("--render", path, "--pfm", pfm, *args)
    drawn += 1
    if result.returncode == GPU_UNAVAILABLE:
        raise SystemExit(GPU_UNAVAILABLE)
    if result.returncode != 0:
        failures.append(f"{os.path.basename(path)} {' '.join(args)}: harness exit {result.returncode} "
                        f"{result.stdout.strip()[-300:]} {result.stderr.strip()[-300:]}")
        return None, result.stdout
    return read_pfm(pfm), result.stdout


def compare(what, got, want, scale=1.0):
    """`got` and `want` in linear light; `scale`: SDR white."""
    if got is None:
        return
    if got.shape != want.shape:
        failures.append(f"{what}: {got.shape[1]}x{got.shape[0]}, expected {want.shape[1]}x{want.shape[0]}")
        return
    error = np.abs(got - want) / (np.abs(want).max(axis=-1, keepdims=True) * TOLERANCE + DARKEST * scale)
    if not error.max() <= 1:  # a NaN fails too
        y, x, _ = np.unravel_index(np.argmax(np.nan_to_num(error, nan=np.inf)), error.shape)
        failures.append(f"{what}: {error.max():.3g} times the tolerance at ({x}, {y}): {got[y, x]}, expected {want[y, x]}")


def same(what, first, second):
    if first is not None and second is not None and not np.array_equal(first, second):
        failures.append(f"{what}: {np.count_nonzero(np.any(first != second, axis=-1))} pixels differ")


def limited(light, peak):
    """Cut at the display's peak, in BT.2020: the outputs wider than BT.709 are (§6)."""
    return np.minimum(light @ hdr.BT709_TO_BT2020.T, peak) @ np.linalg.inv(hdr.BT709_TO_BT2020).T


def check(case, path):
    meta, name = case.meta, case.name
    linear = ["--output", "edr", "--no-tonemap", "--peak"]
    info = run("--info", path).stdout
    said = re.search(r"^gain map: +(.+), up to ([\d.]+) stops, headroom ([\d.]+) to ([\d.]+)$", info, re.MULTILINE)
    if not said:
        failures.append(f"{name}: --info names no gain map: {info[-300:]}")
        return
    if said[1] != case.kind or abs(float(said[3]) - meta.base_headroom) > 2e-3 or abs(float(said[4]) - meta.other_headroom) > 2e-3:
        failures.append(f"{name}: --info says {said[0]}, expected {case.kind}, {meta.base_headroom} to {meta.other_headroom}")

    # Off: the base on any display. On: the whole of the mix, from one end of it to the other.
    base = render(path, *linear, "4096")[0]
    if case.exact or base is None or base.shape != case.base.shape:
        compare(f"{name}, the base", base, case.base)
    else:  # within two steps of 8 bits; the map is then applied to what was decoded
        steps = np.abs(corpus.srgb_encode(base) - corpus.srgb_encode(case.base)).max() * 255
        if not steps <= 2:
            failures.append(f"{name}, the base: {steps:.2f} steps of 8 bits away")
        case.follow(base)
    low, high = sorted((meta.base_headroom, meta.other_headroom))
    headrooms = [4096.0, *(2 ** (low + (high - low) * part) for part in (0.15, 0.5, 0.85))]
    for headroom in headrooms:
        got, text = render(path, "--gain-map", *linear, repr(headroom))
        compare(f"{name} at {headroom:.4g} times SDR white", got,
                limited(corpus.shown(case.base, case.other, meta, headroom), headroom))
        weight = re.search(r"^gain map: .*, weight ([\d.e-]+)$", text, re.MULTILINE)
        if got is not None and (not weight or abs(float(weight[1]) - corpus.weight(meta, headroom)) > 2e-3):
            failures.append(f"{name} at {headroom:.4g} times SDR white: weight {weight and weight[1]}, "
                            f"expected {corpus.weight(meta, headroom):.4g}")
    # scRGB (1.0 = 80 cd/m²) and PQ, whose headroom is the display's peak over its SDR white.
    got, _ = render(path, "--gain-map", "--no-tonemap", "--output", "scrgb", "--white", "240", "--peak", "600")
    compare(f"{name} on scRGB", got, limited(corpus.shown(case.base, case.other, meta, 600 / 240) * 3, 7.5), 3.0)
    got, _ = render(path, "--gain-map", "--no-tonemap", "--output", "pq", "--white", "203", "--peak", "1000")
    if got is not None:  # clipped in BT.2020, whose negative components PQ cannot store either
        want = corpus.shown(case.base, case.other, meta, 1000 / 203) * 203 @ hdr.BT709_TO_BT2020.T
        compare(f"{name} on PQ", hdr.pq_to_nits(got), np.clip(want, 0, 1000), 203.0)

    # An SDR display, tone mapping on as in the window.
    off, on = render(path, "--output", "sdr")[0], render(path, "--gain-map", "--output", "sdr")[0]
    if meta.base_headroom == 0:
        same(f"{name} on an SDR display, with and without its map", off, on)
    elif on is not None and low == 0:
        compare(f"{name} on an SDR display", corpus.srgb_decode(on), np.clip(case.other, 0, 1))

    # The checks measure the HDR version: as of a file that holds nothing else.
    version = os.path.join(work, f"{rhi}-{name}.hdr.pfm")
    write_pfm(version, case.other if meta.other_headroom > meta.base_headroom else case.base)
    for checks in (["--false-color"], ["--false-color", "--reduce", "2"], ["--gamut-warning", "p3"]):
        painted, alone = (render(p, *more, "--output", "sdr", "--no-tonemap", *checks)[0]
                          for p, more in ((path, ["--gain-map"]), (version, [])))
        if painted is None or alone is None or checks[0] != "--false-color":
            continue  # the Gamut Warning's stripes lie over what the display shows: the harness compares them
        differing = np.any(np.abs(painted - alone) > 0.01, axis=-1).mean()
        if differing > 0.005:  # next to a zone's bound a rounding decides
            failures.append(f"{name} {' '.join(checks)}: {differing:.1%} of the pixels differ from the HDR version's own")


def check_refused(name, path, reason):
    info = run("--info", path)
    said = re.search(r"^gain map: +(.+)$", info.stdout, re.MULTILINE)
    want = f"not used: {reason}" if reason else None
    if info.returncode != 0 or (said and said[1]) != want:
        failures.append(f"{name}: --info exit {info.returncode}, gain map {said and said[1]!r}, expected {want!r}")
    shown = ["--output", "edr", "--peak", "8"]
    same(f"{name}, with its map asked for", render(path, *shown)[0], render(path, "--gain-map", *shown)[0])


def check_comparison(first, second):
    for mode in ("wipe", "toggle", "side", "difference"):
        render(first, "--gain-map", "--compare", second, "--compare-mode", mode, "--output", "edr", "--peak", "2")


try:
    jobs = []
    files = {}
    for case in corpus.cases():
        files[case.name] = os.path.join(work, case.name)
        with open(files[case.name], "wb") as f:
            f.write(case.data)
        jobs.append((check, case, files[case.name]))
    for name, data, reason in corpus.refused():
        files[name] = os.path.join(work, name)
        with open(files[name], "wb") as f:
            f.write(data)
        jobs.append((check_refused, name, files[name], reason))

    # One first, alone: whether there is a GPU, and which one draws.
    _, text = render(files["no-map.jpg"], "--output", "sdr")
    backend = re.search(r"^backend: +(\S+)", text, re.MULTILINE)
    wanted = {"vulkan": "Vulkan", "opengl": "OpenGL", "d3d11": "D3D11", "metal": "Metal"}[rhi]
    if not backend or backend[1] != wanted:
        failures.append(f"rendered with {backend and backend[1]}, expected {wanted}")
    if re.search(r"^gain map:", run("--info", files["avif-one-channel.avif"]).stdout, re.MULTILINE) is None and not os.environ.get("CI"):
        print("skip the AVIF files: this build's libheif gives no gain map")
        jobs = [job for job in jobs if not str(job[2]).endswith(".avif")]
    if SYSTEM != "Darwin" and run("--info", files["heic-no-map.heic"]).returncode != 0:
        print("skip the HEIC files: no decoder of HEVC here")
        jobs = [job for job in jobs if not str(job[2]).endswith(".heic")]
    if "--compare " in run("--help").stdout:
        one, three = files["adobe-one-channel.jpg"], files["iso-three-channels.jpg"]
        jobs += [(check_comparison, *pair) for pair in ((one, three), (one, files["no-map.jpg"]), (files["no-map.jpg"], three))]
    with ThreadPoolExecutor(min(4, os.cpu_count() or 1)) as pool:
        for future in [pool.submit(*job) for job in jobs]:
            future.result()
finally:
    if server:
        xvfb.stop(server)

for failure in sorted(failures):
    print("FAIL", failure)
print(f"{rhi}: {len(jobs)} groups of checks, {drawn} pictures drawn, {len(failures)} failures")
sys.exit(1 if failures else 0)
