#!/usr/bin/env python3
"""Pixel City Automated QA & Visual Inspection Generator.

Usage:
    python tools/qa-city.py <city_slug> [--out <dir>] [--skip-switch]
    python tools/qa-city.py <city_slug> --ref <image_path> [--prep-only] [--out <dir>]
    python tools/qa-city.py <city_slug> --review
    python tools/qa-city.py <city_slug> --check-review
    python tools/qa-city.py --all-worlds-smoke

Performs:
  1. JS syntax checks (`node --check`) on engine, manifest and world pack scripts.
  2. Comment-aware static Zero-GC, art-discipline & lifecycle hygiene audit across
     `backdrop*.js`, `effects.js`, and `sprites.js`.
  3. Live engine contract, 2px BFS flood-fill reachability, skin bounds, sprite/trait/
     globalAlpha integrity, blank-frame check, and HUD/dialogue interaction smoke test.
  4. Native 1280x720 full render + 4x 2x-zoomed quadrant crops (NW/NE/SW/SE)
     + 3 multi-frame motion snapshots (t=0s, t=3s, t=6s) with strict live-motion check
     for mandatory Agent Adversarial Visual Review.
  5. Multi-city repeated & rapid switch regression test with synthetic keydown leak check.
  6. Optional `--all-worlds-smoke` single-browser pass covering EVERY manifest world.
  7. Optional reference-image preprocessing (`--ref`, `--prep-only`) and unbiased
     quantitative comparison (RGB mean diff heatmap, layout_sim, edge_sim, rgb_corr, MAE).
"""

from __future__ import annotations

import argparse
import io
import json
import math
import re
import subprocess
import sys
import tempfile
import time
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageOps, ImageStat
from playwright.sync_api import Error as PlaywrightError, sync_playwright

from _review import motion_check, needs_review, require_review, template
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

# Explicit legacy art-direction allowlist (gradients warn instead of failing).
# All other existing and new worlds fail hard on canvas gradients.
LEGACY_GRADIENT_ALLOWLIST = {"niagara"}

_GRADIENT_RE = re.compile(r"\bcreate(?:Linear|Radial|Conic)Gradient\s*\(")
_SHADOW_BLUR_RE = re.compile(r"\.shadowBlur\b|\bshadowBlur\s*=")
_CTX_FILTER_RE = re.compile(r"\.filter\s*=")
_DYN_COLOR_RE = re.compile(
    r"['\"](?:rgba|rgb|hsla|hsl)\([^'\"]*['\"]\s*\+|`(?:rgba|rgb|hsla|hsl)\([^`]*\$\{"
)
_TO_FIXED_RE = re.compile(r"\.toFixed\s*\(")
_LOAD_LISTENER_RE = re.compile(r"\bwindow\.addEventListener\(\s*['\"]load['\"]")
_GLOBAL_LISTENER_RE = re.compile(r"\b(?:window|document)\.addEventListener\s*\(")


def strip_js_comments(source: str) -> str:
    """Strip // and /* */ comments while preserving single, double, and template strings."""
    out: list[str] = []
    i = 0
    n = len(source)
    while i < n:
        ch = source[i]
        nxt = source[i + 1] if i + 1 < n else ""
        if ch == "/" and nxt == "/":
            i += 2
            while i < n and source[i] != "\n":
                i += 1
            continue
        if ch == "/" and nxt == "*":
            i += 2
            while i + 1 < n and not (source[i] == "*" and source[i + 1] == "/"):
                if source[i] == "\n":
                    out.append("\n")
                i += 1
            i += 2
            continue
        if ch in ("'", '"', "`"):
            quote = ch
            out.append(ch)
            i += 1
            while i < n:
                c = source[i]
                out.append(c)
                if c == "\\" and i + 1 < n:
                    out.append(source[i + 1])
                    i += 2
                    continue
                i += 1
                if c == quote:
                    break
            continue
        out.append(ch)
        i += 1
    return "".join(out)


def get_manifest_world_ids() -> list[str]:
    res = subprocess.run(
        [
            "node",
            "-e",
            (
                "const fs=require('fs'),vm=require('vm');"
                "const ctx=vm.createContext({window:{},console});"
                "vm.runInContext(fs.readFileSync('engine/core.js','utf8'),ctx);"
                "vm.runInContext(fs.readFileSync('worlds/manifest.js','utf8'),ctx);"
                "console.log(JSON.stringify(ctx.window.PixelCity.Manifest.map(m=>m.id)));"
            ),
        ],
        cwd=str(REPO_ROOT),
        capture_output=True,
        text=True,
        check=True,
    )
    import json

    return json.loads(res.stdout)


def run_syntax_checks(city_slug: str | None = None) -> list[str]:
    issues: list[str] = []
    targets = sorted((REPO_ROOT / "engine").rglob("*.js"))
    targets.append(REPO_ROOT / "worlds" / "manifest.js")
    if city_slug:
        world_dir = REPO_ROOT / "worlds" / city_slug
        targets.extend(sorted(world_dir.glob("*.js")))
    else:
        targets.extend(sorted((REPO_ROOT / "worlds").rglob("*.js")))
    seen: set[Path] = set()
    for js_file in targets:
        if js_file in seen:
            continue
        seen.add(js_file)
        res = subprocess.run(["node", "--check", str(js_file)], capture_output=True, text=True)
        if res.returncode != 0:
            issues.append(f"SYNTAX ERROR in {js_file.relative_to(REPO_ROOT)}: {res.stderr.strip()}")
    return issues


def _has_active_world_guard(text: str, match_start: int) -> bool:
    window_slice = text[match_start : min(len(text), match_start + 320)]
    return "activeWorld" in window_slice


def run_static_hygiene_audit(city_slug: str) -> tuple[list[str], list[str]]:
    errors: list[str] = []
    warnings: list[str] = []
    world_dir = REPO_ROOT / "worlds" / city_slug

    targets = [
        *sorted(world_dir.glob("backdrop*.js")),
        *(p for p in (world_dir / "effects.js", world_dir / "sprites.js") if p.exists()),
    ]
    for path in targets:
        raw = path.read_text(encoding="utf-8", errors="replace")
        code = strip_js_comments(raw)
        name = path.name
        is_runtime = name in ("effects.js", "sprites.js")

        if _GRADIENT_RE.search(code):
            msg = f"Art direction violation in {city_slug}/{name}: canvas gradient detected (use stepped bands + Bayer dithering)."
            if city_slug in LEGACY_GRADIENT_ALLOWLIST and name.startswith("backdrop"):
                warnings.append(f"[LEGACY ALLOWLIST] {msg}")
            else:
                errors.append(msg)
        if _SHADOW_BLUR_RE.search(code):
            errors.append(f"Art direction violation in {city_slug}/{name}: shadowBlur detected.")
        if _CTX_FILTER_RE.search(code):
            errors.append(f"Art direction violation in {city_slug}/{name}: canvas filter assignment detected.")

        if is_runtime:
            if _DYN_COLOR_RE.search(code):
                errors.append(
                    f"Zero-GC violation in {city_slug}/{name}: dynamic rgba/rgb/hsla/hsl string allocation detected."
                )
            if name == "effects.js" and _TO_FIXED_RE.search(code):
                errors.append(f"Zero-GC violation in {city_slug}/{name}: `.toFixed(` call detected.")
            if _LOAD_LISTENER_RE.search(code):
                errors.append(f"Lifecycle violation in {city_slug}/{name}: standalone window 'load' listener found.")
            for m in _GLOBAL_LISTENER_RE.finditer(code):
                if not _has_active_world_guard(code, m.start()):
                    errors.append(
                        f"Lifecycle violation in {city_slug}/{name}: global addEventListener without nearby `activeWorld` guard."
                    )

    return errors, warnings


def save_quadrant_crops(full_png: bytes, out_dir: Path) -> None:
    img = Image.open(io.BytesIO(full_png))
    w, h = img.size
    hw, hh = w // 2, h // 2
    quads = {
        "quad_nw.png": (0, 0, hw, hh),
        "quad_ne.png": (hw, 0, w, hh),
        "quad_sw.png": (0, hh, hw, h),
        "quad_se.png": (hw, hh, w, h),
    }
    for name, box in quads.items():
        crop = img.crop(box).resize((w, h), Image.Resampling.NEAREST)
        crop.save(out_dir / name)


def compute_image_stddev(png_bytes: bytes) -> float:
    img = Image.open(io.BytesIO(png_bytes)).convert("RGB")
    stat = ImageStat.Stat(img)
    return max(stat.stddev) if stat.stddev else 0.0


def compute_mean_diff(png_a: bytes, png_b: bytes) -> float:
    im_a = Image.open(io.BytesIO(png_a)).convert("RGB")
    im_b = Image.open(io.BytesIO(png_b)).convert("RGB")
    return compute_image_mae(im_a, im_b)


def compute_image_mae(im_a: Image.Image, im_b: Image.Image) -> float:
    diff = ImageChops.difference(im_a, im_b)
    hist = diff.histogram()
    total_pixels = im_a.size[0] * im_a.size[1] * 3
    weighted_sum = sum((i % 256) * count for i, count in enumerate(hist))
    return weighted_sum / max(1, total_pixels)


def _pearson_corr(seq_a, seq_b) -> float:
    n = len(seq_a)
    if n == 0:
        return 0.0
    mean_a = sum(seq_a) / n
    mean_b = sum(seq_b) / n
    cov = 0.0
    var_a = 0.0
    var_b = 0.0
    for xa, xb in zip(seq_a, seq_b):
        da = xa - mean_a
        db = xb - mean_b
        cov += da * db
        var_a += da * da
        var_b += db * db
    denom = math.sqrt(var_a * var_b)
    if denom <= 1e-9:
        return 0.0
    return (cov / denom) * 100.0


def compute_rgb_correlation(im_a: Image.Image, im_b: Image.Image) -> float:
    """Compute Pearson RGB correlation (%) on downsampled 160x90 images."""
    a_bytes = im_a.resize((160, 90), Image.Resampling.BILINEAR).tobytes()
    b_bytes = im_b.resize((160, 90), Image.Resampling.BILINEAR).tobytes()
    return _pearson_corr(a_bytes, b_bytes)


def _sobel_magnitude_160x90(im: Image.Image) -> list[float]:
    w, h = 160, 90
    g = im.convert("L").resize((w, h), Image.Resampling.BILINEAR).tobytes()
    mags: list[float] = []
    for y in range(1, h - 1):
        row_u = (y - 1) * w
        row_m = y * w
        row_d = (y + 1) * w
        for x in range(1, w - 1):
            gx = (
                -g[row_u + x - 1] + g[row_u + x + 1]
                - 2 * g[row_m + x - 1] + 2 * g[row_m + x + 1]
                - g[row_d + x - 1] + g[row_d + x + 1]
            )
            gy = (
                -g[row_u + x - 1] - 2 * g[row_u + x] - g[row_u + x + 1]
                + g[row_d + x - 1] + 2 * g[row_d + x] + g[row_d + x + 1]
            )
            mags.append(math.hypot(gx, gy))
    return mags


def compute_edge_similarity(im_a: Image.Image, im_b: Image.Image) -> float:
    """Compute Sobel gradient magnitude Pearson correlation (%) on 160x90 grayscale."""
    return _pearson_corr(_sobel_magnitude_160x90(im_a), _sobel_magnitude_160x90(im_b))


def build_heatmap_image(ref_img: Image.Image, render_img: Image.Image) -> Image.Image:
    """Build an unbiased 1280x720 per-pixel RGB-mean MAE heatmap (blue=low, yellow/red=high)."""
    dr, dg, db = ImageChops.difference(ref_img, render_img).split()
    r_b = dr.tobytes()
    g_b = dg.tobytes()
    b_b = db.tobytes()
    mean_bytes = bytes((r + g + b) // 3 for r, g, b in zip(r_b, g_b, b_b))
    diff_mean = Image.frombytes("L", ref_img.size, mean_bytes)

    lut_r: list[int] = []
    lut_g: list[int] = []
    lut_b: list[int] = []
    for i in range(256):
        t = min(1.0, (i / 255.0) * 2.2)
        if t < 0.33:
            u = t / 0.33
            r, g, b = int(12 * u), int(24 * u), int(40 + 160 * u)
        elif t < 0.66:
            u = (t - 0.33) / 0.33
            r, g, b = int(12 + 230 * u), int(24 + 196 * u), int(200 * (1.0 - u))
        else:
            u = (t - 0.66) / 0.34
            r, g, b = 242, int(220 * (1.0 - u * 0.85)), int(20 * u)
        lut_r.append(r)
        lut_g.append(g)
        lut_b.append(b)
    return Image.merge("RGB", (diff_mean.point(lut_r), diff_mean.point(lut_g), diff_mean.point(lut_b)))


def prepare_reference_artifacts(ref_path: Path, out_dir: Path, grid_step: int = 80) -> Image.Image:
    """Center-crop to 16:9, resize to 1280x720, and write ref_1280x720.png + ref_grid.png."""
    if not ref_path.is_file():
        raise FileNotFoundError(f"Reference image not found: {ref_path}")
    src = Image.open(ref_path).convert("RGB")
    ref_img = ImageOps.fit(src, (1280, 720), method=Image.Resampling.LANCZOS)
    ref_img.save(out_dir / "ref_1280x720.png")

    grid_img = ref_img.copy()
    draw = ImageDraw.Draw(grid_img, "RGBA")
    w, h = grid_img.size
    for x in range(0, w + 1, grid_step):
        draw.line([(x, 0), (x, h)], fill=(255, 255, 255, 115), width=1)
        if x < w:
            label = str(x)
            draw.rectangle([x + 2, 2, x + 30, 15], fill=(10, 14, 24, 185))
            draw.text((x + 4, 3), label, fill=(255, 240, 160, 255))
    for y in range(0, h + 1, grid_step):
        draw.line([(0, y), (w, y)], fill=(255, 255, 255, 115), width=1)
        if y > 0 and y < h:
            label = str(y)
            draw.rectangle([2, y + 2, 30, y + 15], fill=(10, 14, 24, 185))
            draw.text((4, y + 3), label, fill=(255, 240, 160, 255))
    grid_img.save(out_dir / "ref_grid.png")
    return ref_img


def generate_reference_comparison(ref_img: Image.Image, render_png: bytes, out_dir: Path) -> dict:
    """Generate stacked/quadrant reference comparisons, unbiased diff heatmap, and metrics."""
    render_img = Image.open(io.BytesIO(render_png)).convert("RGB")
    if render_img.size != ref_img.size:
        render_img = render_img.resize(ref_img.size, Image.Resampling.NEAREST)

    mae = compute_image_mae(ref_img, render_img)
    pixel_sim = (1.0 - mae / 255.0) * 100.0

    ref_small = ref_img.resize((160, 90), Image.Resampling.BILINEAR)
    ren_small = render_img.resize((160, 90), Image.Resampling.BILINEAR)
    layout_mae = compute_image_mae(ref_small, ren_small)
    layout_sim = (1.0 - layout_mae / 255.0) * 100.0
    rgb_corr = compute_rgb_correlation(ref_img, render_img)
    edge_sim = compute_edge_similarity(ref_img, render_img)

    w, h = ref_img.size
    stacked = Image.new("RGB", (w, h * 2))
    stacked.paste(ref_img, (0, 0))
    stacked.paste(render_img, (0, h))
    stacked.save(out_dir / "compare_ref_vs_render.png")

    build_heatmap_image(ref_img, render_img).save(out_dir / "diff_heatmap.png")

    hw, hh = w // 2, h // 2
    quads = {
        "quad_ref_nw.png": (0, 0, hw, hh),
        "quad_ref_ne.png": (hw, 0, w, hh),
        "quad_ref_sw.png": (0, hh, hw, h),
        "quad_ref_se.png": (hw, hh, w, h),
    }
    for name, box in quads.items():
        pair = Image.new("RGB", (w, hh))
        pair.paste(ref_img.crop(box), (0, 0))
        pair.paste(render_img.crop(box), (hw, 0))
        pair.save(out_dir / name)

    return {
        "layout_sim": round(layout_sim, 2),
        "edge_sim": round(edge_sim, 2),
        "rgb_corr": round(rgb_corr, 2),
        "pixel_sim": round(pixel_sim, 2),
        "mae": round(mae, 2),
    }


_GEOMETRY_CHECK_JS = """([slug, review]) => {
    const PC = window.PixelCity;
    const world = PC.activeWorld;
    const cfg = world && world.config;
    const col = PC.CollisionSystem;
    const mu = PC.MathUtils;
    const manifestIds = (PC.Manifest || []).map(m => m.id);
    const eff = (cfg && cfg.effects) || {};
    const effKeys = [
        'trafficLanes', 'pathVehicles', 'crowdStreams', 'watercraft',
        'flickerLights', 'beacons', 'mediaFacades', 'fireworks',
        'wordFireworks', 'plane', 'driftingSprites'
    ];
    let activeEffectGroups = 0;
    for (let k = 0; k < effKeys.length; k++) {
        const val = eff[effKeys[k]];
        if (Array.isArray(val) ? val.length > 0 : Boolean(val)) activeEffectGroups++;
    }
    if (eff.weather && eff.weather.type && eff.weather.type !== 'none') activeEffectGroups++;

    const res = {
        registeredInManifest: manifestIds.includes(slug),
        manifestIds,
        width: cfg ? cfg.width : 0,
        height: cfg ? cfg.height : 0,
        walkableZoneCount: (cfg && cfg.walkableZones ? cfg.walkableZones.length : 0),
        colliderCount: (cfg && cfg.colliders ? cfg.colliders.length : 0),
        foregroundPropCount: (cfg && cfg.foregroundProps ? cfg.foregroundProps.length : 0),
        landmarkCount: (cfg && cfg.landmarks ? cfg.landmarks.length : 0),
        npcCount: (cfg && cfg.npcSpawns ? cfg.npcSpawns.length : 0),
        activeEffectGroups,
        hasCustomEntities: Boolean(world && typeof world.createEntities === 'function'),
        spawnWalkable: false,
        unreachableLandmarks: [],
        badLandmarkPages: [],
        npcsInColliders: [],
        badNpcSkins: [],
        missingPropSprites: [],
        zeroWorldSprites: [],
        unknownTraits: [],
        bufferGlobalAlpha: PC.Renderer && PC.Renderer.bufferCtx ? PC.Renderer.bufferCtx.globalAlpha : 1,
    };

    if (cfg && cfg.spawn) {
        res.spawnWalkable = col.isPointWalkable(cfg.spawn.x, cfg.spawn.y);
    }

    // 2px BFS flood-fill reachability from spawn.
    const fw = Math.floor((cfg.width || 0) / 2);
    const fh = Math.floor((cfg.height || 0) / 2);
    const seen = new Uint8Array(fw * fh);
    const queue = [];
    const visit = (x, y) => {
        if (x < 0 || y < 0 || x >= cfg.width || y >= cfg.height) return;
        const idx = (y >> 1) * fw + (x >> 1);
        if (seen[idx] || !col.isPointWalkable(x, y)) return;
        seen[idx] = 1;
        queue.push(idx);
    };
    if (cfg && cfg.spawn) {
        visit(Math.round(cfg.spawn.x) & ~1, Math.round(cfg.spawn.y) & ~1);
    }
    for (let head = 0; head < queue.length; head++) {
        const x = (queue[head] % fw) * 2;
        const y = Math.floor(queue[head] / fw) * 2;
        visit(x + 2, y);
        visit(x - 2, y);
        visit(x, y + 2);
        visit(x, y - 2);
    }
    const isConnected = (x, y) => {
        const gx = Math.floor(x / 2);
        const gy = Math.floor(y / 2);
        if (gx < 0 || gy < 0 || gx >= fw || gy >= fh) return false;
        return seen[gy * fw + gx] === 1 && col.isPointWalkable(x, y);
    };

    const landmarks = (cfg && cfg.landmarks) || [];
    for (let i = 0; i < landmarks.length; i++) {
        const lm = landmarks[i];
        // Use the live nearest-landmark rule. Overlapping radii can hide a story.
        const player = PC.EntityPool.player;
        const ox = player.x, oy = player.y;
        let reachable = false;
        const radius = Math.ceil(lm.radius || 0);
        for (let dy = -radius; dy <= radius && !reachable; dy++) {
            for (let dx = -radius; dx <= radius; dx++) {
                if (!isConnected(lm.x + dx, lm.y + dy)) continue;
                player.x = lm.x + dx;
                player.y = lm.y + dy;
                if (PC.Game._findNearbyLandmark() === lm) {
                    reachable = true;
                    break;
                }
            }
        }
        if (review && reachable) {
            const dialogue = PC.DialogueSystem;
            dialogue.open(lm);
            if (!dialogue.active) throw Error('Cannot open ' + lm.id);
            for (let n = 0; n < 4 && dialogue.active; n++) {
                PC.Game.step(1/30);
                dialogue.advance();
            }
            if (dialogue.active) throw Error('Cannot close ' + lm.id);
        }
        player.x = ox;
        player.y = oy;
        if (!reachable) {
            res.unreachableLandmarks.push(`${lm.id || lm.name} (${lm.x},${lm.y})`);
        }
        if (!Array.isArray(lm.pages) || lm.pages.length !== 2 ||
            lm.pages.some(pg => typeof pg !== 'string' || !pg.trim())) {
            res.badLandmarkPages.push(lm.id || lm.name || `lm#${i}`);
        }
    }

    const npcs = (cfg && cfg.npcSpawns) || [];
    const cols = (cfg && cfg.colliders) || [];
    const maxSkin = 9 + (cfg && Array.isArray(cfg.extraSkins) ? cfg.extraSkins.length : 0);
    const missingTraits = new Set();
    for (let i = 0; i < npcs.length; i++) {
        const n = npcs[i];
        if (!Number.isInteger(n.skin) || n.skin < 0 || n.skin >= maxSkin) {
            res.badNpcSkins.push(`${n.id || i}:${n.skin}`);
        }
        if (Array.isArray(n.traits)) {
            for (let t = 0; t < n.traits.length; t++) {
                const tr = n.traits[t];
                if (!PC.EntityFactory.traits[tr]) missingTraits.add(tr);
            }
        }
        if (typeof n.x !== 'number' || typeof n.y !== 'number') continue;
        for (let j = 0; j < cols.length; j++) {
            const c = cols[j];
            if (mu.aabbOverlap(n.x - 4, n.y - 3, 8, 6, c.x, c.y, c.w, c.h)) {
                res.npcsInColliders.push(`npc#${i} (${n.x},${n.y})`);
                break;
            }
        }
    }
    res.unknownTraits = [...missingTraits];

    const missingProps = new Set();
    const props = (cfg && cfg.foregroundProps) || [];
    for (let i = 0; i < props.length; i++) {
        const pr = props[i];
        const sp = PC.SpriteAtlas.props && PC.SpriteAtlas.props[pr.type];
        if (!sp || sp.width === 0 || sp.height === 0) missingProps.add(pr.type);
    }
    res.missingPropSprites = [...missingProps];

    const ws = PC.SpriteAtlas.worldSprites || {};
    for (const key of Object.keys(ws)) {
        const sp = ws[key];
        if (sp && (sp.width === 0 || sp.height === 0)) res.zeroWorldSprites.push(key);
    }

    return res;
}"""


def _evaluate_geometry_errors(city_slug: str, geo: dict) -> list[str]:
    errs: list[str] = []
    if not geo["registeredInManifest"]:
        errs.append(f"City '{city_slug}' is not registered in worlds/manifest.js.")
    if geo["width"] != 1280 or geo["height"] != 720:
        errs.append(f"Canvas dimensions must be 1280x720 (got {geo['width']}x{geo['height']}).")
    if geo["landmarkCount"] < 6:
        errs.append(f"City '{city_slug}' must have at least 6 landmarks (got {geo['landmarkCount']}).")
    if not geo["spawnWalkable"]:
        errs.append("Player spawn is outside walkableZones or overlaps a collider.")
    if geo["unreachableLandmarks"]:
        errs.append(
            f"Unreachable landmarks via 2px flood-fill ({len(geo['unreachableLandmarks'])}): "
            f"{', '.join(geo['unreachableLandmarks'][:5])}"
        )
    if geo["badLandmarkPages"]:
        errs.append(f"Invalid landmark pages ({len(geo['badLandmarkPages'])}): {', '.join(geo['badLandmarkPages'][:5])}")
    if geo["npcsInColliders"]:
        errs.append(
            f"NPC spawns overlapping colliders ({len(geo['npcsInColliders'])}): {', '.join(geo['npcsInColliders'][:5])}"
        )
    if geo["badNpcSkins"]:
        errs.append(f"Out-of-range NPC skin indices: {', '.join(geo['badNpcSkins'][:5])}")
    if geo["missingPropSprites"]:
        errs.append(f"Missing or 0x0 foregroundProp sprites: {', '.join(geo['missingPropSprites'])}")
    if geo["zeroWorldSprites"]:
        errs.append(f"Disposed/0x0 worldSprites detected: {', '.join(geo['zeroWorldSprites'])}")
    if geo["unknownTraits"]:
        errs.append(f"Unknown NPC traits referenced: {', '.join(geo['unknownTraits'])}")
    if geo["bufferGlobalAlpha"] != 1:
        errs.append(f"Renderer bufferCtx.globalAlpha leaked ({geo['bufferGlobalAlpha']} != 1).")
    return errs


def run_browser_qa(city_slug: str, out_dir: Path, run_switch_test: bool, review=False) -> tuple[list[str], list[str], dict]:
    errors: list[str] = []
    warnings: list[str] = []
    report: dict = {}

    with LocalStaticServer(REPO_ROOT) as server:
        with sync_playwright() as p:
            browser = launch_browser(p)
            try:
                # 1. Inspect target city + geometry/contract checks + visual captures
                page, page_errors, failed_reqs = open_city_page(browser, server.base_url, city_slug)
                initial_metrics = page.evaluate("() => ({ ...window.__pixelCityMetrics })")

                # Deterministic warmup + multi-frame visual capture
                install_deterministic_stepper(page, fps=30, warmup_frames=90)
                png_t0 = step_and_capture_png(page, steps=0, fps=30)
                png_t3 = step_and_capture_png(page, steps=90, fps=30)
                png_t6 = step_and_capture_png(page, steps=90, fps=30)

                display_png_data = page.evaluate(
                    "() => window.PixelCity.Renderer.displayCanvas.toDataURL('image/png')"
                )
                import base64

                display_png = base64.b64decode(display_png_data.split(",", 1)[1])

                geo = page.evaluate(_GEOMETRY_CHECK_JS, [city_slug, review])
                report["geometry"] = geo
                errors.extend(_evaluate_geometry_errors(city_slug, geo))

                (out_dir / "full.png").write_bytes(png_t0)
                (out_dir / "motion_t0.png").write_bytes(png_t0)
                (out_dir / "motion_t3.png").write_bytes(png_t3)
                (out_dir / "motion_t6.png").write_bytes(png_t6)
                save_quadrant_crops(png_t0, out_dir)

                buf_std = compute_image_stddev(png_t0)
                disp_std = compute_image_stddev(display_png)
                report["frame_stddev"] = {"buffer": round(buf_std, 2), "display": round(disp_std, 2)}
                if buf_std < 3.0:
                    errors.append(f"Rendered bufferCanvas appears blank or monochrome (stddev={buf_std:.2f}).")
                if disp_std < 3.0:
                    errors.append(f"Rendered displayCanvas appears blank or monochrome (stddev={disp_std:.2f}).")

                delta_0_3 = compute_mean_diff(png_t0, png_t3)
                delta_3_6 = compute_mean_diff(png_t3, png_t6)
                report["motion_delta"] = {"t0_to_t3": round(delta_0_3, 4), "t3_to_t6": round(delta_3_6, 4)}
                report["resource_metrics_initial"] = initial_metrics
                if delta_0_3 < 0.02 and delta_3_6 < 0.02:
                    errors.append(
                        f"Scene appears static between t=0s, t=3s, t=6s (mean diff {delta_0_3:.4f}, {delta_3_6:.4f})."
                    )

                # Live HUD / UI hide / dialogue interaction smoke test
                interaction = page.evaluate(
                    """(slug) => {
                        const sel = document.getElementById('hud-city-select');
                        const shell = document.getElementById('game-shell');
                        const dlg = document.getElementById('dialogue-box');
                        const PC = window.PixelCity;
                        const lm = (PC.activeWorld.config.landmarks || [])[0];
                        const res = {
                            selectMatches: Boolean(sel && sel.value === slug),
                            hideWorked: false,
                            showWorked: false,
                            dialogueOpened: false,
                            dialogueClosed: false,
                        };
                        if (shell) {
                            window.dispatchEvent(new KeyboardEvent('keydown', { key: 'h', code: 'KeyH' }));
                            window.dispatchEvent(new KeyboardEvent('keyup', { key: 'h', code: 'KeyH' }));
                            res.hideWorked = shell.classList.contains('ui-hidden');
                            window.dispatchEvent(new KeyboardEvent('keydown', { key: 'h', code: 'KeyH' }));
                            window.dispatchEvent(new KeyboardEvent('keyup', { key: 'h', code: 'KeyH' }));
                            res.showWorked = !shell.classList.contains('ui-hidden');
                        }
                        if (lm && dlg) {
                            PC.DialogueSystem.open(lm);
                            res.dialogueOpened = !dlg.classList.contains('hidden');
                            for (let k = 0; k < lm.pages.length * 2 + 2; k++) {
                                if (!PC.DialogueSystem.active) break;
                                PC.DialogueSystem.advance();
                            }
                            res.dialogueClosed = !PC.DialogueSystem.active && dlg.classList.contains('hidden');
                        }
                        return res;
                    }""",
                    city_slug,
                )
                report["interaction"] = interaction
                if not interaction["selectMatches"]:
                    errors.append("HUD city selector value does not match active city slug.")
                if not (interaction["hideWorked"] and interaction["showWorked"]):
                    errors.append(f"HUD hide/show toggle (H) failed: {interaction}")
                if not (interaction["dialogueOpened"] and interaction["dialogueClosed"]):
                    errors.append(f"Landmark dialogue open/advance/close smoke test failed: {interaction}")

                if review:
                    errors.extend(motion_check(page, out_dir))
                errors.extend(page_errors)
                errors.extend(failed_reqs)
                page.close()

                # 2. Multi-city switch regression test (verifies disposeWorld / rebuild lifecycle)
                manifest_ids = geo.get("manifestIds", [])
                other_ids = [cid for cid in manifest_ids if cid != city_slug]
                if run_switch_test and other_ids:
                    sw_page, sw_errors, sw_failed = open_city_page(browser, server.base_url, other_ids[0])
                    switch_initial_metrics = sw_page.evaluate("() => ({ ...window.__pixelCityMetrics })")
                    sw_page.evaluate(
                        "() => { window.__pixelCityShared = { backdrop: PixelCity.MapBackdrop.canvas, buffer: PixelCity.Renderer.bufferCanvas }; }"
                    )
                    forward = [city_slug] + other_ids
                    for target in forward:
                        sw_page.select_option("#hud-city-select", target)
                        sw_page.wait_for_function(
                            f"() => window.PixelCity.activeWorld && window.PixelCity.activeWorld.id === '{target}'",
                            timeout=15000,
                        )
                        time.sleep(0.10)
                    # Dispatch a synthetic keydown on another city to catch unguarded global listeners.
                    sw_page.evaluate("() => window.dispatchEvent(new KeyboardEvent('keydown', { key: 'c', code: 'KeyC' }))")
                    warm_metrics = sw_page.evaluate("() => ({ ...window.__pixelCityMetrics })")
                    reentry = list(reversed(other_ids)) + [city_slug]
                    for target in reentry:
                        sw_page.select_option("#hud-city-select", target)
                        sw_page.wait_for_function(
                            f"() => window.PixelCity.activeWorld && window.PixelCity.activeWorld.id === '{target}'",
                            timeout=15000,
                        )
                        time.sleep(0.10)
                    rapid = [other_ids[0], city_slug, other_ids[-1], city_slug, other_ids[0], city_slug]
                    for target in rapid:
                        sw_page.select_option("#hud-city-select", target)
                        time.sleep(0.08)
                    sw_page.wait_for_function(
                        """id => PixelCity.activeWorld.id === id &&
                          document.getElementById('hud-city-select').value === id""",
                        arg=city_slug,
                        timeout=15000,
                    )
                    final_metrics = sw_page.evaluate("() => ({ ...window.__pixelCityMetrics })")
                    metric_delta = {
                        key: final_metrics.get(key, 0) - switch_initial_metrics.get(key, 0)
                        for key in ("canvasCreates", "listenerAdds", "listenerRemoves")
                    }
                    reentry_delta = {
                        key: final_metrics.get(key, 0) - warm_metrics.get(key, 0)
                        for key in ("canvasCreates", "listenerAdds", "listenerRemoves")
                    }
                    report["resource_metrics_final"] = final_metrics
                    report["resource_metrics_delta"] = metric_delta
                    report["resource_metrics_reentry_delta"] = reentry_delta
                    shared_stable = sw_page.evaluate(
                        "() => PixelCity.MapBackdrop.canvas === window.__pixelCityShared.backdrop && "
                        "PixelCity.Renderer.bufferCanvas === window.__pixelCityShared.buffer"
                    )
                    report["shared_canvas_identity_stable"] = shared_stable
                    if not shared_stable:
                        errors.append("Shared MapBackdrop or Renderer canvas identity changed during world switching.")
                    if reentry_delta["listenerAdds"] > reentry_delta["listenerRemoves"]:
                        errors.append(
                            "Listener count increased during world re-entry and rapid switch sequence "
                            f"({reentry_delta['listenerAdds']} adds vs {reentry_delta['listenerRemoves']} removes)."
                        )
                    errors.extend(sw_errors)
                    errors.extend(sw_failed)
                    report["switch_regression"] = (
                        f"Tested {len(forward) + len(reentry) + len(rapid)} switches across {len(manifest_ids)} manifest worlds"
                    )
                    sw_page.close()
            finally:
                browser.close()

    return errors, warnings, report


def run_all_worlds_smoke() -> int:
    print("=== Pixel City All-Worlds Smoke QA ===")
    ids = get_manifest_world_ids()
    all_errors = run_syntax_checks(None)
    all_warnings: list[str] = []
    reviewed = {cid for cid in ids if needs_review(cid)}
    for cid in ids:
        if cid in reviewed:
            try:
                require_review(cid)
            except ValueError as exc:
                all_errors.append(f"[{cid}] {exc}")
        herrs, hwarns = run_static_hygiene_audit(cid)
        all_errors.extend(herrs)
        all_warnings.extend(hwarns)

    if not all_errors:
        with LocalStaticServer(REPO_ROOT) as server:
            with sync_playwright() as p:
                browser = launch_browser(p)
                try:
                    page, page_errors, failed_reqs = open_city_page(browser, server.base_url, ids[0])
                    for phase, seq in (("first-entry", ids), ("re-entry", list(reversed(ids)))):
                        for cid in seq:
                            page_errors.clear()
                            failed_reqs.clear()
                            page.evaluate("(id) => window.PixelCity.switchWorld(id)", cid)
                            page.wait_for_function(
                                "(id) => window.PixelCity.activeWorld && window.PixelCity.activeWorld.id === id",
                                arg=cid,
                                timeout=15000,
                            )
                            install_deterministic_stepper(page, fps=30, warmup_frames=10)
                            png_a = step_and_capture_png(page, steps=1, fps=30)
                            png_b = step_and_capture_png(page, steps=90, fps=30)
                            geo = page.evaluate(_GEOMETRY_CHECK_JS, [cid, cid in reviewed and phase == "first-entry"])
                            g_errs = _evaluate_geometry_errors(cid, geo)
                            for err in g_errs:
                                all_errors.append(f"[{phase}/{cid}] {err}")
                            std = compute_image_stddev(png_a)
                            if std < 3.0:
                                all_errors.append(f"[{phase}/{cid}] Blank/monochrome frame (stddev={std:.2f}).")
                            delta = compute_mean_diff(png_a, png_b)
                            if delta < 0.02:
                                all_errors.append(f"[{phase}/{cid}] Static scene (t0->t3 delta={delta:.4f}).")
                            if phase == "first-entry" and cid in reviewed:
                                all_errors.extend(f"[{cid}] {e}" for e in motion_check(page))
                            for err in page_errors + failed_reqs:
                                all_errors.append(f"[{phase}/{cid}] {err}")
                            if phase == "first-entry":
                                print(
                                    f"  [OK?] {cid}: lm={geo['landmarkCount']} npcs={geo['npcCount']} "
                                    f"std={std:.1f} motion={delta:.3f}",
                                    flush=True,
                                )
                    page.close()
                finally:
                    browser.close()

    if all_warnings:
        print(f"\nWARNINGS ({len(all_warnings)}):")
        for w in all_warnings:
            print(f"  [WARN] {w}")
    if all_errors:
        print(f"\nFAILED ({len(all_errors)} errors):")
        for e in all_errors:
            print(f"  [FAIL] {e}")
        return 1
    print(f"\nALL {len(ids)} WORLDS PASSED FIRST-ENTRY + RE-ENTRY SMOKE QA.")
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(description="Run Pixel City QA checks and generate zoomed visual crops.")
    parser.add_argument("city_slug", nargs="?", help="Lowercase city slug (e.g., seoul, napoli, petra)")
    parser.add_argument("--out", help="Output directory for QA snapshots (defaults to system temp dir)")
    parser.add_argument("--skip-switch", action="store_true", help="Skip multi-city switch regression test")
    parser.add_argument("--ref", help="Optional path to a visual reference image for Stage 0 grid & quantitative QA")
    parser.add_argument("--min-layout-sim", type=float, help="Fail when reference layout similarity is below this percentage")
    parser.add_argument("--max-mae", type=float, help="Fail when reference mean absolute error exceeds this value")
    parser.add_argument("--static-only", action="store_true", help="Run syntax and static hygiene checks without launching a browser")
    parser.add_argument("--all-worlds-smoke", action="store_true", help="Run syntax, static, and single-browser live smoke QA on every manifest world")
    parser.add_argument(
        "--prep-only",
        action="store_true",
        help="Only generate ref_1280x720.png and ref_grid.png (requires --ref; usable before worlds/<city>/ exists)",
    )
    group = parser.add_mutually_exclusive_group()
    group.add_argument("--review", action="store_true", help="Run release QA and prepare independent review evidence")
    group.add_argument("--check-review", action="store_true", help="Validate the saved review against the current city source")
    args = parser.parse_args()
    if (args.review or args.check_review) and (args.static_only or args.skip_switch or args.prep_only or args.all_worlds_smoke):
        parser.error("Review commands require a single city without shortcuts.")

    if args.all_worlds_smoke:
        return run_all_worlds_smoke()

    if not args.city_slug:
        parser.error("city_slug is required unless --all-worlds-smoke is specified.")

    if args.prep_only and not args.ref:
        print("[ERROR] --prep-only requires --ref <image_path>.", file=sys.stderr)
        return 1

    try:
        if args.prep_only:
            city_slug = args.city_slug.strip().lower()
            if not re.fullmatch(r"[a-z0-9-]+", city_slug):
                raise ValueError(f"Invalid city slug '{args.city_slug}': use lowercase letters, digits, and hyphens.")
        else:
            city_slug = validate_city_slug(args.city_slug)
            if args.check_review:
                print(f"{city_slug} review passed: {require_review(city_slug)}/100")
                return 0
    except Exception as exc:
        print(f"[ERROR] {exc}", file=sys.stderr)
        return 1

    out_dir = Path(args.out) if args.out else Path(tempfile.gettempdir()) / "pixel-city-qa" / city_slug
    ensure_clean_dir(out_dir)
    (out_dir / "review-template.json").unlink(missing_ok=True)

    ref_img: Image.Image | None = None
    if args.ref:
        try:
            ref_img = prepare_reference_artifacts(Path(args.ref), out_dir)
        except Exception as exc:
            print(f"[ERROR] Failed to prepare reference image: {exc}", file=sys.stderr)
            return 1
        if args.prep_only:
            print(f"=== Pixel City Reference Prep: {city_slug} ===")
            print(f"Reference Artifacts: {out_dir}")
            print("  - ref_1280x720.png, ref_grid.png")
            return 0

    print(f"=== Pixel City QA: {city_slug} ===")
    all_errors = run_syntax_checks(city_slug)
    hygiene_errors, all_warnings = run_static_hygiene_audit(city_slug)
    all_errors.extend(hygiene_errors)

    browser_qa_blocked = False
    if not all_errors and not args.static_only:
        try:
            b_errors, b_warnings, report = run_browser_qa(city_slug, out_dir, not args.skip_switch, args.review)
            all_errors.extend(b_errors)
            all_warnings.extend(b_warnings)
        except (RuntimeError, PlaywrightError) as exc:
            browser_qa_blocked = True
            report = {"browser_qa_status": "blocked", "browser_qa_error": str(exc)}
            all_warnings.append(f"BROWSER_QA_BLOCKED: {exc}")
        full_png_path = out_dir / "full.png"
        if ref_img is not None and full_png_path.is_file():
            report["ref_metrics"] = generate_reference_comparison(ref_img, full_png_path.read_bytes(), out_dir)
            ref_metrics = report["ref_metrics"]
            if args.min_layout_sim is not None and ref_metrics["layout_sim"] < args.min_layout_sim:
                all_errors.append(
                    f"Reference layout similarity {ref_metrics['layout_sim']}% is below --min-layout-sim {args.min_layout_sim}%"
                )
            if args.max_mae is not None and ref_metrics["mae"] > args.max_mae:
                all_errors.append(
                    f"Reference MAE {ref_metrics['mae']} exceeds --max-mae {args.max_mae}"
                )
    else:
        report = {}

    if "geometry" in report:
        g = report["geometry"]
        print(
            f"Geometry: {g['width']}x{g['height']} | walkableZones={g['walkableZoneCount']} | "
            f"colliders={g['colliderCount']} | fgProps={g.get('foregroundPropCount', 0)} | "
            f"landmarks={g['landmarkCount']} | npcs={g['npcCount']} | spawnOK={g['spawnWalkable']}"
        )
    if "frame_stddev" in report:
        fs = report["frame_stddev"]
        print(f"Frame Stddev: buffer={fs['buffer']} | display={fs['display']}")
    if "motion_delta" in report:
        md = report["motion_delta"]
        print(f"Live Motion Delta: t0->t3={md['t0_to_t3']} | t3->t6={md['t3_to_t6']}")
    if "ref_metrics" in report:
        rm = report["ref_metrics"]
        print(
            f"Reference Metrics: layout_sim={rm['layout_sim']}% | edge_sim={rm['edge_sim']}% | "
            f"rgb_corr={rm['rgb_corr']}% | pixel_sim={rm['pixel_sim']}% | MAE={rm['mae']}"
        )
    if "switch_regression" in report:
        print(f"Switch Regression: {report['switch_regression']}")
    if "resource_metrics_delta" in report:
        print(f"Resource Metrics Delta: {report['resource_metrics_delta']}")
    if report.get("browser_qa_status") == "blocked":
        print("Browser QA: BLOCKED (browser executable unavailable)")
    elif args.static_only:
        print("Browser QA: SKIPPED (--static-only)")

    if not args.static_only and (out_dir / "full.png").is_file():
        print(f"Visual QA Artifacts: {out_dir}")
        print("  - full.png, quad_nw.png, quad_ne.png, quad_sw.png, quad_se.png")
        print("  - motion_t0.png, motion_t3.png, motion_t6.png")
        if args.review:
            print("  - pass1.png, pass2.png, pass3.png, motion_t12.png, motion_t18.png, motion_t25.png")
        if ref_img is not None:
            print("  - ref_1280x720.png, ref_grid.png, compare_ref_vs_render.png, diff_heatmap.png")
            print("  - quad_ref_nw.png, quad_ref_ne.png, quad_ref_sw.png, quad_ref_se.png")

    if all_warnings:
        print(f"\nWARNINGS ({len(all_warnings)}):")
        for w in all_warnings:
            print(f"  [WARN] {w}")

    if all_errors:
        print(f"\nFAILED ({len(all_errors)} errors):")
        for e in all_errors:
            print(f"  [FAIL] {e}")
        return 1
    if browser_qa_blocked:
        print("\nBROWSER QA BLOCKED — static checks completed, browser checks remain unresolved.")
        return 2

    if args.review:
        target = out_dir / "review-template.json"
        target.write_text(json.dumps(template(city_slug), indent=2) + "\n", encoding="utf-8")
        print(f"QA passed. Independent inspection required. See {target} and the city generation playbook.")
    elif args.static_only:
        print("\nSTATIC SYNTAX & HYGIENE CHECKS PASSED — browser and visual checks were skipped.")
    else:
        print(
            "\nRUNTIME & GEOMETRY CHECKS PASSED — ART NOT YET APPROVED:\n"
            "  Run --review for the full evidence and obtain an independent visual review before export."
        )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
