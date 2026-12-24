#!/usr/bin/env python3
"""Pixel City Official Showcase Media Generator (PNG, 20s 12fps GIF, 25s 30fps MP4, 9:16 Shorts MP4).

Usage:
    python tools/capture-media.py <city_slug> [--only all|png|gif|mp4|short|all+short]

Outputs into `assets/<city_slug>/`:
  - pixel-city-<city_slug>.png       (1280x720 crisp still frame)
  - pixel-city-<city_slug>.gif       (1280x720, 12fps, 20s / 240 deterministic frames)
  - pixel-city-<city_slug>-25s.mp4   (1280x720, 30fps, 25s / 750 deterministic frames, H.264 High)
  - pixel-city-<city_slug>-short.mp4 (1080x1920 9:16 vertical pan, 30fps, 25s, H.264 High)
"""

from __future__ import annotations

import argparse
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

from playwright.sync_api import sync_playwright

from _review import motion_check, needs_review, require_review
from _city_runner import (
    REPO_ROOT,
    LocalStaticServer,
    ensure_clean_dir,
    install_deterministic_stepper,
    launch_browser,
    open_city_page,
    step_and_capture_png,
    validate_city_slug,
)

GIF_FPS = 12
GIF_DURATION_SEC = 20
GIF_FRAMES = GIF_FPS * GIF_DURATION_SEC  # 240 frames

MP4_FPS = 30
MP4_DURATION_SEC = 25
MP4_FRAMES = MP4_FPS * MP4_DURATION_SEC  # 750 frames
WARMUP_FRAMES = MP4_FPS * 3              # 3s deterministic warmup

# Pan an exact 9:16 window over the native RGB frame before uniform scaling.
SHORT_VF = (
    "crop=405:720:x='round(875*(0.5-0.5*cos(PI*min(1,max(0,(t-1.5)/22)))))':y=0:exact=1,"
    "scale=1080:1920:flags=neighbor,setsar=1"
)


def start_mp4_encoder(out_path: Path, vf: str | None = None) -> tuple[subprocess.Popen, object]:
    """Launch an H.264 High MP4 FFmpeg encoder accepting PNG frames on stdin."""
    cmd = [
        "ffmpeg", "-y",
        "-f", "image2pipe",
        "-vcodec", "png",
        "-framerate", str(MP4_FPS),
        "-i", "-",
    ]
    if vf:
        cmd.extend(["-vf", vf])
    cmd.extend([
        "-c:v", "libx264",
        "-profile:v", "high",
        "-pix_fmt", "yuv420p",
        "-crf", "16",
        "-preset", "medium",
        "-movflags", "+faststart",
        "-an",
        str(out_path),
    ])
    stderr_file = tempfile.TemporaryFile()
    proc = subprocess.Popen(
        cmd,
        stdin=subprocess.PIPE,
        stdout=subprocess.DEVNULL,
        stderr=stderr_file,
    )
    return proc, stderr_file


def finish_mp4_encoder(proc: subprocess.Popen, stderr_file: object) -> tuple[int, str]:
    """Close stdin, wait for FFmpeg exit, and return (returncode, stderr_text)."""
    if proc.stdin is not None:
        try:
            proc.stdin.close()
        except Exception:
            pass
    proc.wait()
    stderr_file.seek(0)
    err_text = stderr_file.read().decode("utf-8", errors="replace")
    stderr_file.close()
    return proc.returncode, err_text


def encode_gif(frames_dir: Path, out_gif: Path) -> None:
    palette_path = frames_dir / "palette.png"
    subprocess.run(
        [
            "ffmpeg", "-y",
            "-framerate", str(GIF_FPS),
            "-i", str(frames_dir / "frame_%04d.png"),
            "-vf", "palettegen=stats_mode=diff",
            str(palette_path),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.PIPE,
    )
    subprocess.run(
        [
            "ffmpeg", "-y",
            "-framerate", str(GIF_FPS),
            "-i", str(frames_dir / "frame_%04d.png"),
            "-i", str(palette_path),
            "-lavfi", "paletteuse=dither=bayer:bayer_scale=3:diff_mode=rectangle",
            str(out_gif),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.PIPE,
    )


def main() -> int:
    parser = argparse.ArgumentParser(description="Generate official Pixel City showcase media for a city.")
    parser.add_argument("city_slug", help="Lowercase city slug (e.g., seoul, napoli, tokyo)")
    parser.add_argument("--only", choices=("all", "png", "gif", "mp4", "short", "all+short"), default="all")
    args = parser.parse_args()

    try:
        city_slug = validate_city_slug(args.city_slug)
        reviewed = needs_review(city_slug)
        if reviewed:
            require_review(city_slug)
    except Exception as exc:
        print(f"[ERROR] {exc}", file=sys.stderr)
        return 1

    want_png = args.only in ("all", "all+short", "png")
    want_gif = args.only in ("all", "all+short", "gif")
    want_mp4 = args.only in ("all", "all+short", "mp4")
    want_short = args.only in ("all+short", "short")

    if (want_gif or want_mp4 or want_short) and shutil.which("ffmpeg") is None:
        print("[ERROR] ffmpeg is required on PATH to encode GIF/MP4 media.", file=sys.stderr)
        return 1

    assets_dir = ensure_clean_dir(REPO_ROOT / "assets" / city_slug)
    out_png = assets_dir / f"pixel-city-{city_slug}.png"
    out_gif = assets_dir / f"pixel-city-{city_slug}.gif"
    out_mp4 = assets_dir / f"pixel-city-{city_slug}-25s.mp4"
    out_short = assets_dir / f"pixel-city-{city_slug}-short.mp4"

    with LocalStaticServer(REPO_ROOT) as server:
        with sync_playwright() as p:
            browser = launch_browser(p)
            try:
                page, errors, failed_reqs = open_city_page(browser, server.base_url, city_slug)
                if reviewed:
                    errors.extend(motion_check(page))
                    if errors or failed_reqs:
                        print("Release QA failed:", *(errors + failed_reqs), file=sys.stderr)
                        return 1
                install_deterministic_stepper(page, fps=MP4_FPS, warmup_frames=WARMUP_FRAMES)

                if want_png and not want_gif and not want_mp4 and not want_short:
                    # Capture official PNG at consistent t = 5.0s (3s warmup + 60 frames at 30fps).
                    out_png.write_bytes(step_and_capture_png(page, steps=60, fps=MP4_FPS))
                    print(f"Saved PNG: {out_png} ({out_png.stat().st_size:,} bytes)")

                if want_gif:
                    with tempfile.TemporaryDirectory(prefix=f"pixel-city-gif-{city_slug}-") as tmp:
                        tmp_dir = Path(tmp)
                        print(f"Capturing {GIF_FRAMES} deterministic {GIF_FPS}fps frames for GIF...", flush=True)
                        for i in range(GIF_FRAMES):
                            # 5 substeps at 60fps = exact 1/12s per frame while staying below Game.loop's 0.05s dt clamp.
                            png_bytes = step_and_capture_png(page, steps=5, fps=60)
                            (tmp_dir / f"frame_{i:04d}.png").write_bytes(png_bytes)
                            if want_png and i == 23:
                                out_png.write_bytes(png_bytes)
                        encode_gif(tmp_dir, out_gif)
                        print(f"Saved GIF: {out_gif} ({out_gif.stat().st_size:,} bytes)")
                        if want_png:
                            print(f"Saved PNG: {out_png} ({out_png.stat().st_size:,} bytes)")
                            want_png = False

                if want_mp4 or want_short:
                    if want_gif:
                        # Reset loop state so MP4/Shorts always start cleanly at t = 3.0s, not t = 23.0s.
                        install_deterministic_stepper(page, fps=MP4_FPS, warmup_frames=WARMUP_FRAMES)
                    targets = []
                    if want_mp4:
                        targets.append("25s 720p MP4")
                    if want_short:
                        targets.append("25s 9:16 Shorts MP4 (1080x1920)")
                    print(f"Capturing {MP4_FRAMES} deterministic {MP4_FPS}fps frames for {' & '.join(targets)}...", flush=True)

                    encoders: list[tuple[str, Path, subprocess.Popen, object]] = []
                    if want_mp4:
                        proc, err_f = start_mp4_encoder(out_mp4)
                        encoders.append(("MP4", out_mp4, proc, err_f))
                    if want_short:
                        proc, err_f = start_mp4_encoder(out_short, vf=SHORT_VF)
                        encoders.append(("Shorts MP4", out_short, proc, err_f))

                    try:
                        for i in range(MP4_FRAMES):
                            png_bytes = step_and_capture_png(page, steps=1, fps=MP4_FPS)
                            for _, _, proc, _ in encoders:
                                proc.stdin.write(png_bytes)
                            if want_png and i == 59:
                                out_png.write_bytes(png_bytes)
                                want_png = False
                            if (i + 1) % 150 == 0:
                                print(f"  Captured {i + 1}/{MP4_FRAMES} frames...", flush=True)
                    finally:
                        failed_enc = False
                        for label, path, proc, err_f in encoders:
                            rc, err_text = finish_mp4_encoder(proc, err_f)
                            if rc != 0:
                                print(f"[{label} ERROR]\n{err_text}", file=sys.stderr)
                                failed_enc = True
                            else:
                                print(f"Saved {label}: {path} ({path.stat().st_size:,} bytes)")
                        if failed_enc:
                            return 1

                if errors or failed_reqs:
                    print("RUNTIME ERRORS DETECTED:", file=sys.stderr)
                    for e in errors + failed_reqs:
                        print(f"  {e}", file=sys.stderr)
                    return 1
            finally:
                browser.close()

    print("Zero runtime errors during media capture.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
