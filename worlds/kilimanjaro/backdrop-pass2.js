/* ==========================================================================
   World Pack: Kilimanjaro, Tanzania — backdrop-pass2.js (Native 1280x720)
   Track C — Grand Nature Vista
   Midground Savanna Icons, Reflective Amboseli Watering Hole & Far Landmarks

   Sole Pass 2 owner of:
   - Reflective Amboseli Watering Hole (POOL_BOUNDS: cx=808, cy=554, rx=278, ry=62)
     with live inverted Bayer-dithered mirror reflection of Pass 1's Kibo snowcap,
     Mawenzi spire, cerulean sky, and golden morning mist, plus submerged mud shelf,
     terracotta red-ochre wet bank (4..12px apron), hoofprints, pebbles, and
     clustered emerald papyrus & golden sedge framing beds (keeping the bull
     elephant wading zone x=675..785, y=548..584 crystal clear!).
   - Three sculpted flat-topped Umbrella Acacias (Vachellia tortilis) with gnarled
     multi-forked bark trunks, sky-peeking branch lattices, sunlit golden crown
     edges, cool olive-slate underside shadows, grounded root flares & cast shadows:
       * Left hero  : (240, 425)  canopy y=358..388, w~138
       * Mid-right  : (935, 418)  canopy y=356..382, w~126
       * Far-right  : (1140, 455) canopy y=382..412, w~148
     (Giraffe bases at (985..1075, 482) and (1115, 496) stay cleanly clear!)
   - Eight softly hazed distant atmospheric acacias across y=364..394.
   - Weathered granite kopje outcrop (x=42..158, y=418..474) and two sculpted
     reddish-ochre termite mounds at (348, 432) and (1222, 476).

   Pure hex color tokens, integer coordinates, zero banned canvas calls.
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity = global.PixelCity || {};
  const K = (PC.KilimanjaroPasses = PC.KilimanjaroPasses || {});

  const W = 1280;
  const H = 720;

  const floor = Math.floor;
  const round = Math.round;
  const abs = Math.abs;
  const min = Math.min;
  const max = Math.max;
  const sin = Math.sin;
  const cos = Math.cos;
  const sqrt = Math.sqrt;
  const pow = Math.pow;

  const DEFAULT_POOL = { cx: 808, cy: 554, rx: 278, ry: 62 };

  // 4x4 Bayer ordered threshold matrix (0..15)
  const BAYER4 = [
     0,  8,  2, 10,
    12,  4, 14,  6,
     3, 11,  1,  9,
    15,  7, 13,  5
  ];

  // Curated Amboseli morning palette (pure hex tokens only; zero pure black)
  const HEX = {
    // Ground & softened warm atmospheric outlines (never harsh near-black)
    outlineBark: '#3a2b20',
    outlineLeaf: '#333b28',
    outlineRock: '#4b4039',
    shadowTint:  '#342d23',

    // Acacia bark (left morning key light -> right cool shade)
    bark0: '#3f2c1f',
    bark1: '#533927',
    bark2: '#6b4930',
    bark3: '#875f3e',
    bark4: '#a47950',
    bark5: '#be9161',

    // Umbrella acacia canopy (cool olive-slate shadow -> golden sunlit edge)
    leaf0: '#2e3b28',
    leaf1: '#37482d',
    leaf2: '#425530',
    leaf3: '#506431',
    leaf4: '#637535',
    leaf5: '#7a8739',
    leaf6: '#94953f',
    leaf7: '#afa448',
    leaf8: '#cab958',
    leaf9: '#e0cf74',

    // Distant atmospheric acacias (tier 1 mid-far, tier 2 very far)
    haze1Trunk: '#6a5b4d',
    haze1Dark:  '#58624d',
    haze1Mid:   '#727954',
    haze1Lit:   '#93905d',

    haze2Trunk: '#827766',
    haze2Dark:  '#727e73',
    haze2Mid:   '#8e8f6f',
    haze2Lit:   '#b1a87d',

    // Terracotta sandy mud shore & wet bank (blends smoothly with Pass 1 soil/grass)
    mud0: '#593622',
    mud1: '#6e432a',
    mud2: '#865432',
    mud3: '#9e653a',
    mud4: '#b37744',
    mud5: '#c48b50',
    mud6: '#d09f60',
    mudGlint: '#dfb474',
    wetSky:   '#9eb8ca',
    wetCream: '#d6ccb2',

    // River pebbles & scree
    peb0: '#5d5046',
    peb1: '#807163',
    peb2: '#a4937e',
    peb3: '#cbb89c',

    // Amboseli water depth/reflection absorption targets & calm shimmers
    waterDeep:    '#38698b',
    waterMid:     '#528aa8',
    waterShallow: '#6e8c90',
    waterSilt:    '#6c5d41',
    waterRipple0: '#b7d1df',
    waterRipple1: '#e6eff3',
    waterMistLit: '#f2d9a8',

    // Muted natural olive-emerald papyrus & marsh reeds (ochre-gold tips)
    pap0: '#2d3b27',
    pap1: '#3f5231',
    pap2: '#556936',
    pap3: '#737f3e',
    pap4: '#9a934c',
    pap5: '#c8b263',

    // Golden dry savanna sedge & grounding grass tufts
    grass0: '#6e562a',
    grass1: '#8e6c32',
    grass2: '#af883d',
    grass3: '#cfa74e',
    grass4: '#e5c66f',

    // Weathered angular granite kopje (soft warm atmospheric shadow planes)
    rock0: '#493f39',
    rock1: '#594c44',
    rock2: '#6b5b4e',
    rock3: '#7e6c5a',
    rock4: '#957f66',
    rock5: '#ad9474',
    rock6: '#c6aa84',
    rock7: '#dec49d',
    lichen0: '#979862',
    lichen1: '#bbb570',

    // Sculpted termite mounds (sun-baked ochre-sienna, warm softened shade)
    mound0: '#593320',
    mound1: '#6c3e26',
    mound2: '#844d2d',
    mound3: '#9d5f34',
    mound4: '#b5733d',
    mound5: '#ca8949',
    mound6: '#dda05c',
    mound7: '#ebb875'
  };

  function hexToTriple(hex) {
    const v = parseInt(hex.slice(1), 16);
    return [(v >> 16) & 255, (v >> 8) & 255, v & 255];
  }

  const COL = {};
  const hexKeys = Object.keys(HEX);
  for (let i = 0; i < hexKeys.length; i++) {
    const key = hexKeys[i];
    COL[key] = hexToTriple(HEX[key]);
  }

  const BARK_RAMP = [COL.bark0, COL.bark1, COL.bark2, COL.bark3, COL.bark4, COL.bark5];
  const LEAF_RAMP = [
    COL.leaf0, COL.leaf1, COL.leaf2, COL.leaf3, COL.leaf4,
    COL.leaf5, COL.leaf6, COL.leaf7, COL.leaf8, COL.leaf9
  ];
  const MUD_RAMP = [COL.mud0, COL.mud1, COL.mud2, COL.mud3, COL.mud4, COL.mud5, COL.mud6];
  const ROCK_RAMP = [
    COL.rock0, COL.rock1, COL.rock2, COL.rock3,
    COL.rock4, COL.rock5, COL.rock6, COL.rock7
  ];
  const MOUND_RAMP = [
    COL.mound0, COL.mound1, COL.mound2, COL.mound3,
    COL.mound4, COL.mound5, COL.mound6, COL.mound7
  ];
  const PAP_RAMP = [COL.pap0, COL.pap1, COL.pap2, COL.pap3, COL.pap4, COL.pap5];
  const GRASS_RAMP = [COL.grass0, COL.grass1, COL.grass2, COL.grass3, COL.grass4];
  const PEB_RAMP = [COL.peb0, COL.peb1, COL.peb2, COL.peb3];
  const _tmpCol = [0, 0, 0];

  // Exported architectural & landmark anchors for downstream passes/effects
  const HERO_ACACIAS = [
    { id: 'mid-right', x: 935,  y: 418, canopyW: 126, canopyTop: 356, canopyBot: 382, seed: 207 },
    { id: 'left-hero', x: 240,  y: 425, canopyW: 138, canopyTop: 358, canopyBot: 388, seed: 103 },
    { id: 'far-right', x: 1140, y: 455, canopyW: 148, canopyTop: 382, canopyBot: 412, seed: 311 }
  ];

  const DISTANT_ACACIAS = [
    { x: 68,   y: 386, w: 58, h: 25, tier: 1, arch: 'wide-twin',    lean: -3, seed: 11 },
    { x: 136,  y: 374, w: 36, h: 21, tier: 2, arch: 'leaning-tall', lean:  4, seed: 23 },
    { x: 184,  y: 388, w: 28, h: 17, tier: 1, arch: 'sapling',      lean: -2, seed: 37 },
    { x: 396,  y: 372, w: 46, h: 18, tier: 2, arch: 'tiered',       lean:  2, seed: 53 },
    { x: 448,  y: 384, w: 54, h: 24, tier: 1, arch: 'wide-twin',    lean:  3, seed: 67 },
    { x: 604,  y: 370, w: 32, h: 16, tier: 2, arch: 'sapling',      lean: -3, seed: 79 },
    { x: 662,  y: 378, w: 48, h: 21, tier: 2, arch: 'tiered',       lean: -2, seed: 97 },
    { x: 1216, y: 376, w: 44, h: 23, tier: 2, arch: 'leaning-tall', lean: -4, seed: 131 }
  ];

  const KOPJE_BOUNDS = { x0: 42, y0: 418, x1: 158, y1: 474 };
  const TERMITE_MOUNDS = [
    { x: 348,  y: 432, w: 34, h: 30, kind: 'dome',    seed: 401 },
    { x: 1222, y: 476, w: 34, h: 46, kind: 'chimney', seed: 509 }
  ];

  /* ------------------------------------------------------------------------
     Deterministic Math, Noise & Bayer Dither Helpers
     ------------------------------------------------------------------------ */

  function clamp(v, lo, hi) {
    return v < lo ? lo : (v > hi ? hi : v);
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function smoothstep(e0, e1, x) {
    if (e1 === e0) return x < e0 ? 0 : 1;
    const t = clamp((x - e0) / (e1 - e0), 0, 1);
    return t * t * (3 - 2 * t);
  }

  function bayerVal(x, y) {
    return BAYER4[((y & 3) << 2) | (x & 3)] / 16 - 0.5;
  }

  function hash2Fallback(ix, iy) {
    let n = (Math.imul(ix | 0, 374761393) + Math.imul(iy | 0, 668265263)) | 0;
    n = Math.imul(n ^ (n >>> 13), 1274126177);
    return ((n ^ (n >>> 16)) >>> 0) * 2.3283064365386963e-10;
  }

  function vnoiseFallback(x, y) {
    const ix = floor(x);
    const iy = floor(y);
    const fx = x - ix;
    const fy = y - iy;
    const ux = fx * fx * (3 - 2 * fx);
    const uy = fy * fy * (3 - 2 * fy);
    const a = hash2Fallback(ix, iy);
    const b = hash2Fallback(ix + 1, iy);
    const c = hash2Fallback(ix, iy + 1);
    const d = hash2Fallback(ix + 1, iy + 1);
    return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
  }

  function getNoiseFns() {
    const sk = PC.ShaderKit;
    if (sk && typeof sk.fbm2 === 'function' && typeof sk.ridge2 === 'function' && typeof sk.hash2 === 'function') {
      return {
        hash2: sk.hash2,
        vnoise: sk.vnoise,
        fbm2: sk.fbm2,
        ridge2: sk.ridge2
      };
    }
    return {
      hash2: hash2Fallback,
      vnoise: vnoiseFallback,
      fbm2: function (x, y) {
        return 0.6667 * vnoiseFallback(x, y) + 0.3333 * vnoiseFallback(x * 2.03 + 17.1, y * 2.01 + 9.7);
      },
      ridge2: function (x, y) {
        const a = 1 - abs(vnoiseFallback(x, y) * 2 - 1);
        const b = 1 - abs(vnoiseFallback(x * 2.07 + 13.1, y * 2.05 + 29.3) * 2 - 1);
        return a * 0.6667 + b * 0.3333;
      }
    };
  }

  function quantizeRamp(ramp, t, x, y, span) {
    const maxIdx = ramp.length - 1;
    const sc = clamp(t, 0, 1) * maxIdx;
    const i0 = floor(sc);
    const f = sc - i0;
    const idx = (i0 < maxIdx && f > 0.5 + bayerVal(x, y) * span) ? (i0 + 1) : i0;
    return ramp[idx];
  }

  /* ------------------------------------------------------------------------
     Direct Endian-Safe Byte Pixel Surface (1280 x 720)
     ------------------------------------------------------------------------ */

  function createSurface(width, height) {
    return {
      w: width,
      h: height,
      data: new Uint8ClampedArray(width * height * 4)
    };
  }

  function setPx(surf, x, y, col, alpha) {
    const ix = x | 0;
    const iy = y | 0;
    if (ix < 0 || iy < 0 || ix >= surf.w || iy >= surf.h) return;
    const idx = (iy * surf.w + ix) * 4;
    const d = surf.data;
    const a = alpha === undefined ? 255 : alpha;
    if (a >= 255) {
      d[idx] = col[0];
      d[idx + 1] = col[1];
      d[idx + 2] = col[2];
      d[idx + 3] = 255;
      return;
    }
    if (a <= 0) return;
    const dstA = d[idx + 3];
    if (dstA === 0) {
      d[idx] = col[0];
      d[idx + 1] = col[1];
      d[idx + 2] = col[2];
      d[idx + 3] = a;
      return;
    }
    const f = a / 255;
    const inv = 1 - f;
    d[idx] = round(d[idx] * inv + col[0] * f);
    d[idx + 1] = round(d[idx + 1] * inv + col[1] * f);
    d[idx + 2] = round(d[idx + 2] * inv + col[2] * f);
    d[idx + 3] = min(255, dstA + round((255 - dstA) * f));
  }

  function blendPxOnExisting(surf, x, y, col, strength) {
    if (strength <= 0) return;
    const ix = x | 0;
    const iy = y | 0;
    if (ix < 0 || iy < 0 || ix >= surf.w || iy >= surf.h) return;
    const idx = (iy * surf.w + ix) * 4;
    const d = surf.data;
    if (d[idx + 3] === 0) return;
    const f = strength > 1 ? 1 : strength;
    const inv = 1 - f;
    d[idx] = round(d[idx] * inv + col[0] * f);
    d[idx + 1] = round(d[idx + 1] * inv + col[1] * f);
    d[idx + 2] = round(d[idx + 2] * inv + col[2] * f);
  }

  function drawLinePx(surf, x0, y0, x1, y1, col, alpha) {
    let ix0 = round(x0);
    let iy0 = round(y0);
    const ix1 = round(x1);
    const iy1 = round(y1);
    const dx = abs(ix1 - ix0);
    const dy = abs(iy1 - iy0);
    const sx = ix0 < ix1 ? 1 : -1;
    const sy = iy0 < iy1 ? 1 : -1;
    let err = dx - dy;
    let guard = dx + dy + 4;
    while (guard-- > 0) {
      setPx(surf, ix0, iy0, col, alpha);
      if (ix0 === ix1 && iy0 === iy1) break;
      const e2 = err << 1;
      if (e2 > -dy) {
        err -= dy;
        ix0 += sx;
      }
      if (e2 < dx) {
        err += dx;
        iy0 += sy;
      }
    }
  }

  function drawTaperedBranch(surf, x0, y0, x1, y1, w0, w1, litBias, noise) {
    const dx = x1 - x0;
    const dy = y1 - y0;
    const len = max(1, sqrt(dx * dx + dy * dy));
    const steps = max(2, round(len * 1.4));
    const nx = -dy / len;
    const ny = dx / len;
    // Left-morning light vector points from upper-left (-0.78, -0.62)
    const lx = -0.78;
    const ly = -0.62;

    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      // Subtle organic wood crook along mid-span
      const bend = sin(t * 3.14159) * (noise.vnoise(x0 * 0.05 + t * 2.1, y0 * 0.05) - 0.5) * min(5, len * 0.14);
      const px = x0 + dx * t + nx * bend;
      const py = y0 + dy * t + ny * bend;
      const halfW = max(0.45, lerp(w0, w1, t) * 0.5);
      const span = floor(halfW + 1);

      for (let s = -span; s <= span; s++) {
        const u = s / max(0.6, halfW);
        if (abs(u) > 1.02) continue;
        const ix = round(px + nx * s);
        const iy = round(py + ny * s);

        // Edge pixels carry warm dark bark outline
        if (halfW >= 1.15 && abs(u) > 0.84) {
          setPx(surf, ix, iy, COL.outlineBark);
          continue;
        }
        // Cylindrical normal lit from upper-left morning sun
        const surfDot = clamp((nx * s / max(0.6, halfW)) * lx + (ny * s / max(0.6, halfW)) * ly, -1, 1);
        const barkGrain = (noise.vnoise(ix * 0.25, iy * 0.11) - 0.5) * 0.28;
        const shade = clamp(0.42 + surfDot * 0.42 + litBias * 0.16 + barkGrain, 0, 1);
        setPx(surf, ix, iy, quantizeRamp(BARK_RAMP, shade, ix, iy, 0.7));
      }
    }
  }

  function drawCastShadowEllipse(surf, cx, cy, rx, ry, skewX, maxAlpha, noise) {
    const x0 = max(0, floor(cx - rx - abs(skewX) - 2));
    const x1 = min(W - 1, Math.ceil(cx + rx + abs(skewX) + 2));
    const y0 = max(0, floor(cy - ry - 2));
    const y1 = min(H - 1, Math.ceil(cy + ry + 2));

    for (let y = y0; y <= y1; y++) {
      const dy = (y - cy) / max(1, ry);
      if (abs(dy) > 1.05) continue;
      for (let x = x0; x <= x1; x++) {
        const dx = (x - cx - dy * skewX) / max(1, rx);
        const d2 = dx * dx + dy * dy;
        const jitter = (noise.fbm2(x * 0.06, y * 0.11) - 0.5) * 0.22;
        const edge = d2 + jitter;
        if (edge > 1.02) continue;
        const fall = 1 - smoothstep(0.32, 1.02, edge);
        // Subtle Bayer edge break so morning shadow hugs grass blades naturally
        if (edge > 0.68 && (bayerVal(x, y) + 0.5) > fall * 1.15) continue;
        const alpha = round(maxAlpha * (0.45 + 0.55 * fall));
        setPx(surf, x, y, COL.shadowTint, alpha);
      }
    }
  }

  function drawGrassTuft(surf, bx, by, bladeCount, maxH, seed, isDry, noise) {
    const ramp = isDry ? GRASS_RAMP : [COL.pap1, COL.pap2, COL.grass2, COL.grass3, COL.grass4];
    for (let i = 0; i < bladeCount; i++) {
      const h1 = noise.hash2(seed + i * 7, 19);
      const h2 = noise.hash2(seed + i * 13, 47);
      const ox = (i - (bladeCount - 1) * 0.5) * 1.7 + (h1 - 0.5) * 2.2;
      const bh = max(2, round(maxH * (0.5 + h2 * 0.55)));
      const lean = (ox * 0.42 + (h1 - 0.5) * 3.8);
      for (let s = 0; s <= bh; s++) {
        const t = s / bh;
        const gx = round(bx + ox + lean * t * t);
        const gy = round(by - s);
        const shade = clamp(0.16 + t * 0.68 + (lean < 0 ? 0.12 : -0.04), 0, 1);
        setPx(surf, gx, gy, quantizeRamp(ramp, shade, gx, gy, 0.35));
      }
    }
  }

  function drawPebble(surf, cx, cy, rx, ry, seed, noise) {
    const x0 = floor(cx - rx - 1);
    const x1 = Math.ceil(cx + rx + 1);
    const y0 = floor(cy - ry - 1);
    const y1 = Math.ceil(cy + ry + 1);
    for (let y = y0; y <= y1; y++) {
      for (let x = x0; x <= x1; x++) {
        const dx = (x - cx) / max(0.7, rx);
        const dy = (y - cy) / max(0.7, ry);
        if (dx * dx + dy * dy > 1.0 + (noise.hash2(seed, x + y * 5) - 0.5) * 0.25) continue;
        const lit = clamp(0.55 - dx * 0.38 - dy * 0.42, 0, 1);
        setPx(surf, x, y, quantizeRamp(PEB_RAMP, lit, x, y, 0.35));
      }
    }
  }

  /* ------------------------------------------------------------------------
     Fallback Organic Watering Hole Test (if Pass 1 omits isInWateringHole)
     ------------------------------------------------------------------------ */

  function makeWaterMaskFn(pool, noise) {
    if (typeof K.isInWateringHole === 'function') {
      return K.isInWateringHole;
    }
    const cx = pool.cx;
    const cy = pool.cy;
    const rx = pool.rx;
    const ry = pool.ry;
    return function (x, y) {
      const dx = (x - cx) / rx;
      const dy = (y - cy) / ry;
      const ang = Math.atan2(dy, dx);
      const wobble =
        sin(ang * 3 + 0.7) * 0.032 +
        sin(ang * 5 - 1.1) * 0.020 +
        sin(ang * 9 + 2.3) * 0.011 +
        (noise.fbm2(x * 0.018, y * 0.036) - 0.5) * 0.04;
      const r2 = dx * dx + dy * dy;
      const lim = 1 + wobble;
      return r2 <= lim * lim;
    };
  }

  // Exact chamfer distance fields around water mask for mud apron & submerged shelf
  function buildPoolFields(pool, isWaterFn) {
    const pad = 26;
    const x0 = max(0, floor(pool.cx - pool.rx - pad));
    const x1 = min(W - 1, Math.ceil(pool.cx + pool.rx + pad));
    const y0 = max(0, floor(pool.cy - pool.ry - pad));
    const y1 = min(H - 1, Math.ceil(pool.cy + pool.ry + pad));
    const bw = x1 - x0 + 1;
    const bh = y1 - y0 + 1;
    const total = bw * bh;

    const inside = new Uint8Array(total);
    const dOut = new Uint16Array(total);
    const dIn = new Uint16Array(total);
    const INF = 9999;

    let waterTop = H;
    let waterBot = 0;
    let waterLeft = W;
    let waterRight = 0;

    for (let j = 0; j < bh; j++) {
      const wy = y0 + j;
      const rowOff = j * bw;
      for (let i = 0; i < bw; i++) {
        const wx = x0 + i;
        const w = isWaterFn(wx, wy) ? 1 : 0;
        const idx = rowOff + i;
        inside[idx] = w;
        if (w) {
          dOut[idx] = 0;
          dIn[idx] = INF;
          if (wy < waterTop) waterTop = wy;
          if (wy > waterBot) waterBot = wy;
          if (wx < waterLeft) waterLeft = wx;
          if (wx > waterRight) waterRight = wx;
        } else {
          dOut[idx] = INF;
          dIn[idx] = 0;
        }
      }
    }

    // Two-pass chamfer (3/4 scaled by 3 => exact pixel distance = val / 3)
    const diag = 4;
    const orth = 3;
    for (let j = 0; j < bh; j++) {
      const rowOff = j * bw;
      for (let i = 0; i < bw; i++) {
        const idx = rowOff + i;
        let vOut = dOut[idx];
        let vIn = dIn[idx];
        if (i > 0) {
          const lOut = dOut[idx - 1] + orth;
          const lIn = dIn[idx - 1] + orth;
          if (lOut < vOut) vOut = lOut;
          if (lIn < vIn) vIn = lIn;
        }
        if (j > 0) {
          const u = idx - bw;
          const uOut = dOut[u] + orth;
          const uIn = dIn[u] + orth;
          if (uOut < vOut) vOut = uOut;
          if (uIn < vIn) vIn = uIn;
          if (i > 0) {
            const ulOut = dOut[u - 1] + diag;
            const ulIn = dIn[u - 1] + diag;
            if (ulOut < vOut) vOut = ulOut;
            if (ulIn < vIn) vIn = ulIn;
          }
          if (i < bw - 1) {
            const urOut = dOut[u + 1] + diag;
            const urIn = dIn[u + 1] + diag;
            if (urOut < vOut) vOut = urOut;
            if (urIn < vIn) vIn = urIn;
          }
        }
        dOut[idx] = vOut;
        dIn[idx] = vIn;
      }
    }
    for (let j = bh - 1; j >= 0; j--) {
      const rowOff = j * bw;
      for (let i = bw - 1; i >= 0; i--) {
        const idx = rowOff + i;
        let vOut = dOut[idx];
        let vIn = dIn[idx];
        if (i < bw - 1) {
          const rOut = dOut[idx + 1] + orth;
          const rIn = dIn[idx + 1] + orth;
          if (rOut < vOut) vOut = rOut;
          if (rIn < vIn) vIn = rIn;
        }
        if (j < bh - 1) {
          const dn = idx + bw;
          const dOutN = dOut[dn] + orth;
          const dInN = dIn[dn] + orth;
          if (dOutN < vOut) vOut = dOutN;
          if (dInN < vIn) vIn = dInN;
          if (i < bw - 1) {
            const drOut = dOut[dn + 1] + diag;
            const drIn = dIn[dn + 1] + diag;
            if (drOut < vOut) vOut = drOut;
            if (drIn < vIn) vIn = drIn;
          }
          if (i > 0) {
            const dlOut = dOut[dn - 1] + diag;
            const dlIn = dIn[dn - 1] + diag;
            if (dlOut < vOut) vOut = dlOut;
            if (dlIn < vIn) vIn = dlIn;
          }
        }
        dOut[idx] = vOut;
        dIn[idx] = vIn;
      }
    }

    return {
      x0: x0,
      y0: y0,
      bw: bw,
      bh: bh,
      inside: inside,
      dOut: dOut,
      dIn: dIn,
      waterTop: waterTop < waterBot ? waterTop : pool.cy - pool.ry,
      waterBot: waterBot > waterTop ? waterBot : pool.cy + pool.ry,
      waterLeft: waterLeft < waterRight ? waterLeft : pool.cx - pool.rx,
      waterRight: waterRight > waterLeft ? waterRight : pool.cx + pool.rx
    };
  }

  /* ------------------------------------------------------------------------
     Reflective Amboseli Watering Hole & Terracotta Red-Ochre Mud Bank
     ------------------------------------------------------------------------ */

  // Find shoreline mud-apron Y just outside water along column x
  function findBankY(fields, x, isSouth, targetDistPx) {
    const i = x - fields.x0;
    if (i < 0 || i >= fields.bw) return -1;
    if (isSouth) {
      for (let j = fields.bh - 1; j >= 0; j--) {
        const idx = j * fields.bw + i;
        const d = fields.dOut[idx] / 3;
        if (fields.inside[idx] === 0 && d <= targetDistPx && d >= 1.5) {
          // Ensure we pick the outer south bank, not north bank
          const y = fields.y0 + j;
          if (y > (fields.waterTop + fields.waterBot) * 0.5) return y;
        }
      }
    } else {
      for (let j = 0; j < fields.bh; j++) {
        const idx = j * fields.bw + i;
        const d = fields.dOut[idx] / 3;
        if (fields.inside[idx] === 0 && d <= targetDistPx && d >= 1.5) {
          const y = fields.y0 + j;
          if (y < (fields.waterTop + fields.waterBot) * 0.5) return y;
        }
      }
    }
    return -1;
  }

  function renderWateringHole(surf, srcData, pool, fields, horizonY, kiboPeak, mountainYFn, noise) {
    const x0 = fields.x0;
    const y0 = fields.y0;
    const bw = fields.bw;
    const bh = fields.bh;
    const inside = fields.inside;
    const dOut = fields.dOut;
    const dIn = fields.dIn;
    const waterTop = fields.waterTop;
    const waterBot = fields.waterBot;
    const poolH = max(40, waterBot - waterTop);
    const hasSrc = Boolean(srcData && srcData.length >= W * max(1, round(horizonY)) * 4);

    // Optical mirror compression: fits Kibo dome (y~82..106) and Mawenzi (y~132)
    // directly beneath their true skyline X positions (sx = x, zero fake shift)
    // plus a serene band of cerulean equatorial sky along the southern rim.
    const kiboY = kiboPeak && typeof kiboPeak.y === 'number' ? kiboPeak.y : 82;
    const srcHorizon = max(140, min(H - 120, round(horizonY)));
    const targetSpan = max(160, srcHorizon - max(8, kiboY - 14));
    const vScale = targetSpan / max(58, poolH * 0.77);

    const wDeep = COL.waterDeep;
    const wMid = COL.waterMid;
    const wShal = COL.waterShallow;
    const wSilt = COL.waterSilt;
    const surfData = surf.data;

    for (let j = 0; j < bh; j++) {
      const y = y0 + j;
      const rowOff = j * bw;
      const isWaterRow = y >= waterTop && y <= waterBot;
      const tPoolY = clamp((y - waterTop) / poolH, 0, 1);

      // Incommensurate dual-frequency gentle morning ripples (zero sawtooth zigzags)
      const rippleAmp = 0.42 + tPoolY * 1.40;
      const slowW = sin(tPoolY * 34 + sin(tPoolY * 15) * 1.6) * 0.58;
      const fastW = sin(tPoolY * 87 + tPoolY * tPoolY * 22) * 0.42;
      const rowRipple = (slowW + fastW) * rippleAmp;

      // Inverted vertical sample row climbing north->south across mountain & sky
      const syFloat = srcHorizon - 3 - (y - waterTop) * vScale;
      const syBase = clamp(round(syFloat), 4, srcHorizon - 2);

      // Subtle atmospheric water tint deepens from misty morning teal-slate to cerulean
      const tgtR = tPoolY < 0.4
        ? lerp(wShal[0], wMid[0], tPoolY / 0.4)
        : lerp(wMid[0], wDeep[0], (tPoolY - 0.4) / 0.6);
      const tgtG = tPoolY < 0.4
        ? lerp(wShal[1], wMid[1], tPoolY / 0.4)
        : lerp(wMid[1], wDeep[1], (tPoolY - 0.4) / 0.6);
      const tgtB = tPoolY < 0.4
        ? lerp(wShal[2], wMid[2], tPoolY / 0.4)
        : lerp(wMid[2], wDeep[2], (tPoolY - 0.4) / 0.6);

      for (let i = 0; i < bw; i++) {
        const x = x0 + i;
        const idx = rowOff + i;
        const bayer = bayerVal(x, y);

        if (inside[idx]) {
          if (!isWaterRow) continue;
          const distIn = dIn[idx] / 3;
          const microW = sin(y * 0.68 + x * 0.017) * (rippleAmp * 0.32);
          const sx = clamp(x + round(rowRipple + microW), 0, W - 1);

          let rr = tgtR;
          let rg = tgtG;
          let rb = tgtB;

          if (hasSrc) {
            const sIdx = (syBase * W + sx) * 4;
            const sr = srcData[sIdx];
            const sg = srcData[sIdx + 1];
            const sb = srcData[sIdx + 2];

            // Use actual Pass 1 mountain ridge height so Kibo/Mawenzi read crisply
            const mY = mountainYFn ? mountainYFn(sx) : srcHorizon;
            const onMountain = syBase >= mY;
            const isSnow = onMountain && sr > 192 && sg > 194 && sb > 190;
            const isWarmMist = sr > sb + 24 && sr > 165;
            const reflClarity = isSnow ? 0.86 : (onMountain ? 0.74 : (isWarmMist ? 0.74 : 0.64));
            const distTint = clamp(
              0.15 + tPoolY * 0.22 - (isSnow ? 0.14 : (onMountain ? 0.08 : 0)) - (isWarmMist ? 0.06 : 0),
              0.07, 0.46
            );

            // Slight horizontal pool wave modulation for silky water bands
            const sheen = 0.94 + 0.06 * cos(y * 0.58 + x * 0.009);
            const mix = clamp((1 - reflClarity) * 0.5 + distTint, 0.09, 0.50);
            rr = (sr * (1 - mix) + tgtR * mix) * sheen;
            rg = (sg * (1 - mix) + tgtG * mix) * sheen;
            rb = (sb * (1 - mix) + tgtB * mix) * sheen;
          }

          // Subtle calm horizontal ripple glint flecks on open center (keeps elephant edge clear)
          const rNoise = noise.vnoise(x * 0.055 + rowRipple * 0.3, y * 0.48);
          if (distIn > 5 && rNoise > 0.79 && sin(y * 0.85 + x * 0.021) > 0.35) {
            const gMix = 0.22 + (rNoise - 0.79) * 0.95;
            const hiCol = tPoolY < 0.34 ? COL.waterMistLit : COL.waterRipple0;
            rr = lerp(rr, hiCol[0], min(0.45, gMix));
            rg = lerp(rg, hiCol[1], min(0.45, gMix));
            rb = lerp(rb, hiCol[2], min(0.45, gMix));
          }

          // Shallow submerged olive-silt shelf hugging shoreline (soft irregular taper)
          const shelfNoise = (noise.fbm2(x * 0.048, y * 0.095) - 0.5) * 4.0;
          const isNotchedNorth = x >= 668 && x <= 842 && y >= 490 && y <= 506;
          const shelfW = isNotchedNorth ? (4.4 + shelfNoise * 0.72) : (6.2 + shelfNoise);
          if (distIn < shelfW) {
            const sT = 1 - smoothstep(0.4, max(1.8, shelfW), distIn);
            rr = lerp(rr, wSilt[0], sT * (isNotchedNorth ? 0.60 : 0.52));
            rg = lerp(rg, wSilt[1], sT * (isNotchedNorth ? 0.60 : 0.52));
            rb = lerp(rb, wSilt[2], sT * (isNotchedNorth ? 0.60 : 0.52));
          }

          // Crisp shallow silt contact hugging notched northern hummocks (x=670..840, y=492..502)
          // while keeping the rest of the perimeter softly broken (no 360° bathtub ring)
          const lipBreak = noise.fbm2(x * 0.055 + 2.3, y * 0.11);
          const northCell = j > 0 && inside[idx - bw] === 0;
          if (isNotchedNorth && northCell) {
            const hummock = noise.vnoise(x * 0.085 + 1.7, y * 0.22);
            const crispF = 0.28 + hummock * 0.16;
            rr = lerp(rr, COL.mud1[0], crispF);
            rg = lerp(rg, COL.mud1[1], crispF);
            rb = lerp(rb, COL.mud1[2], crispF);
          } else if (isNotchedNorth && distIn <= 2.2 && lipBreak > 0.36) {
            const stepF = (1 - distIn / 2.4) * 0.22;
            rr = lerp(rr, COL.mud2[0], stepF);
            rg = lerp(rg, COL.mud2[1], stepF);
            rb = lerp(rb, COL.mud2[2], stepF);
          } else if (northCell && lipBreak > 0.44) {
            const shadeF = 0.18 + (lipBreak - 0.44) * 0.24;
            rr = lerp(rr, COL.mud2[0], min(0.28, shadeF));
            rg = lerp(rg, COL.mud2[1], min(0.28, shadeF));
            rb = lerp(rb, COL.mud2[2], min(0.28, shadeF));
          }

          // Soft sunlit pale-blue meniscus glint along open south-east edge
          const southLip = j < bh - 1 && inside[idx + bw] === 0;
          if (southLip && lipBreak > 0.48 && !(x > 685 && x < 775)) {
            rr = lerp(rr, COL.wetSky[0], 0.34);
            rg = lerp(rg, COL.wetSky[1], 0.34);
            rb = lerp(rb, COL.wetSky[2], 0.34);
          }

          // Subtle open-water mirror boost directly in central pool reflecting Kibo/Mawenzi
          if (abs(x - pool.cx) < 170 && distIn > 8 && hasSrc) {
            rr += 2;
            rg += 3;
            rb += 4;
          }

          // Silky 16-bit Bayer ordered quantization
          const pIdx = (y * W + x) * 4;
          surfData[pIdx] = clamp(round((rr + bayer * 9) / 4) * 4, 0, 255);
          surfData[pIdx + 1] = clamp(round((rg + bayer * 9) / 4) * 4, 0, 255);
          surfData[pIdx + 2] = clamp(round((rb + bayer * 9) / 4) * 4, 0, 255);
          surfData[pIdx + 3] = 255;
        } else {
          // Organic varied sandy-mud shoreline (wide SW approach, soft grassy N edge)
          const distOut = dOut[idx] / 3;
          if (distOut > 20) continue;

          const dxN = (x - pool.cx) / pool.rx;
          const dyN = (y - pool.cy) / pool.ry;
          const apronN = noise.fbm2(x * 0.036 + 4.1, y * 0.068 + 1.9);
          const edgeBreak = noise.vnoise(x * 0.09, y * 0.14);

          // Wide damp trampled sand along SW/south approach; slim grassy edge along north
          const swBoost = (dyN > 0.10 && dxN < 0.35) ? (4.8 * smoothstep(0.35, -0.55, dxN) + 2.2) : 0;
          const seTaper = (dyN > 0.15 && dxN >= 0.35) ? 2.4 : 0;
          const isNorthGrassy = dyN < -0.22;
          const baseW = isNorthGrassy ? (1.6 + apronN * 4.2) : (3.4 + apronN * 5.8 + swBoost + seTaper);
          const mudWidth = clamp(baseW, 1.4, 15.2);

          if (distOut > mudWidth + 3.6) continue;

          // Frequent grassy tufts encroaching onto narrow northern edge to dissolve rim
          if (isNorthGrassy && distOut > 1.2 && edgeBreak > 0.56) {
            setPx(surf, x, y, edgeBreak > 0.72 ? COL.grass3 : COL.grass2, 165);
            continue;
          }

          // Smooth alpha + Bayer feather fading sandy edge softly into Pass 1 savanna
          let alpha = 235;
          if (distOut > mudWidth - 2.2) {
            const fadeT = smoothstep(mudWidth - 2.2, mudWidth + 3.6, distOut);
            const ditherCut = 1 - fadeT;
            if (bayer + 0.5 > ditherCut) continue;
            alpha = round(clamp(ditherCut * 225, 55, 225));
          } else if (distOut <= 1.2) {
            alpha = 205;
          }

          // Warm moisture transition: soft wet umber-clay -> warm sandy ochre (no dark ring!)
          const micro = (noise.fbm2(x * 0.14, y * 0.22) - 0.5) * 0.22;
          const westSun = dxN < 0 ? 0.08 : -0.04;
          const tMud = clamp(0.16 + (distOut / max(2.2, mudWidth)) * 0.82 + westSun + micro, 0, 1);
          const col = quantizeRamp(MUD_RAMP, tMud, x, y, 0.58);
          setPx(surf, x, y, col, alpha);

          // Tiny damp sky sheen pixel along sunlit wet sand lip
          if (distOut <= 1.6 && dyN > 0.22 && noise.hash2(x, y * 3) > 0.72) {
            setPx(surf, x, y, COL.wetCream, 145);
          }
        }
      }
    }

    // Sparse animal hoofprints & elephant tracks strictly pinned onto the mud apron
    // (keep elephant display spot x=675..785, y=548..584 uncluttered)
    const trackSpecs = [
      { x: 608, south: true, d: 5.5, rx: 2, ry: 1 },
      { x: 626, south: true, d: 4.5, rx: 3, ry: 1 },
      { x: 642, south: true, d: 6.5, rx: 3, ry: 2 },
      { x: 658, south: true, d: 5.0, rx: 2, ry: 1 },
      { x: 894, south: true, d: 5.0, rx: 3, ry: 1 },
      { x: 912, south: true, d: 6.2, rx: 2, ry: 1 },
      { x: 938, south: true, d: 4.8, rx: 3, ry: 1 },
      { x: 954, south: true, d: 6.0, rx: 2, ry: 1 },
      { x: 562, south: true, d: 5.5, rx: 2, ry: 1 },
      { x: 578, south: true, d: 4.8, rx: 2, ry: 1 },
      { x: 758, south: false, d: 4.5, rx: 2, ry: 1 },
      { x: 786, south: false, d: 5.2, rx: 2, ry: 1 },
      { x: 806, south: false, d: 4.6, rx: 2, ry: 1 }
    ];
    for (let t = 0; t < trackSpecs.length; t++) {
      const tr = trackSpecs[t];
      const ty = findBankY(fields, tr.x, tr.south, tr.d);
      if (ty < 0) continue;
      for (let oy = -tr.ry; oy <= tr.ry; oy++) {
        for (let ox = -tr.rx; ox <= tr.rx; ox++) {
          const px = tr.x + ox;
          const py = ty + oy;
          const pi = px - x0;
          const pj = py - y0;
          if (pi < 0 || pj < 0 || pi >= bw || pj >= bh) continue;
          if (inside[pj * bw + pi]) continue;
          if ((ox * ox) / (tr.rx * tr.rx + 0.2) + (oy * oy) / (tr.ry * tr.ry + 0.2) <= 1.0) {
            setPx(surf, px, py, COL.mud0, 210);
          }
        }
      }
      setPx(surf, tr.x + tr.rx, ty + 1, COL.mudGlint, 155);
    }

    // Half-embedded weathered mud-shore pebbles strictly pinned onto outer mud bank
    const pebSpecs = [
      { x: 586, south: true, d: 6.0, rx: 3, ry: 2, s: 12 },
      { x: 646, south: true, d: 4.2, rx: 2, ry: 1, s: 25 },
      { x: 720, south: true, d: 6.5, rx: 3, ry: 1, s: 31 },
      { x: 834, south: true, d: 5.2, rx: 3, ry: 2, s: 44 },
      { x: 874, south: true, d: 6.8, rx: 2, ry: 1, s: 58 },
      { x: 966, south: true, d: 5.5, rx: 3, ry: 2, s: 63 },
      { x: 998, south: true, d: 4.8, rx: 2, ry: 1, s: 71 },
      { x: 702, south: false, d: 4.8, rx: 3, ry: 1, s: 82 },
      { x: 826, south: false, d: 5.5, rx: 2, ry: 1, s: 95 },
      { x: 974, south: false, d: 5.0, rx: 3, ry: 1, s: 108 }
    ];
    for (let p = 0; p < pebSpecs.length; p++) {
      const pb = pebSpecs[p];
      const py = findBankY(fields, pb.x, pb.south, pb.d);
      if (py < 0) continue;
      drawPebble(surf, pb.x, py, pb.rx, pb.ry, pb.s, noise);
    }
  }

  /* ------------------------------------------------------------------------
     Clustered Emerald Papyrus & Golden Sedge Reed Beds
     ------------------------------------------------------------------------ */

  function drawPapyrusStem(surf, bx, by, height, lean, hasUmbel, seed, isWaterFn, noise) {
    const h = max(4, round(height));
    let tipX = bx;
    let tipY = by - h;

    // Subtle dark submerged reflection mirroring stem downward onto water pixels
    const reflLen = min(8, max(3, round(h * 0.28)));
    for (let r = 1; r <= reflLen; r++) {
      const ry = by + r;
      const rx = round(bx + sin(r * 0.9 + seed) * 0.8);
      if (isWaterFn(rx, ry)) {
        blendPxOnExisting(surf, rx, ry, COL.pap0, 0.34 - r * 0.03);
      }
    }

    // Slender gracefully arching culm in muted olive-sage & ochre-gold tips
    for (let s = 0; s <= h; s++) {
      const t = s / h;
      const px = round(bx + lean * t * t);
      const py = round(by - s);
      const shade = clamp(0.10 + t * 0.52 + (lean < 0 ? 0.07 : -0.03), 0, 1);
      const col = quantizeRamp(PAP_RAMP, shade, px, py, 0.28);
      setPx(surf, px, py, col);
      // Mossy culm base blades wrapping mud entry
      if (s < 4) {
        setPx(surf, px + 1, py, s < 2 ? COL.pap0 : COL.pap1);
        if (s < 2) setPx(surf, px - 1, py, COL.pap1);
      }
      if (s === h) {
        tipX = px;
        tipY = py;
      }
    }

    // Compact drooping olive-ochre papyrus tuft (natural, not neon starburst!)
    if (hasUmbel) {
      const rayCount = 5 + (seed % 3);
      const radius = 2 + (seed % 2);
      setPx(surf, tipX, tipY, COL.pap2);
      for (let i = 0; i < rayCount; i++) {
        const ang = -2.7 + (i / max(1, rayCount - 1)) * 2.25 + (noise.hash2(seed, i) - 0.5) * 0.28;
        const rLen = radius + (noise.hash2(seed + 19, i) > 0.6 ? 1 : 0);
        for (let st = 1; st <= rLen; st++) {
          const rx = round(tipX + cos(ang) * st);
          const droop = st >= rLen ? 1 : 0;
          const ry = round(tipY + sin(ang) * st * 0.72 + droop);
          const lit = clamp(0.36 + (st / rLen) * 0.42 - cos(ang) * 0.14, 0, 1);
          setPx(surf, rx, ry, quantizeRamp(PAP_RAMP, lit, rx, ry, 0.25));
        }
      }
    }
  }

  function drawReedCluster(surf, cx, cy, count, minH, maxH, spreadX, spreadY, papyrusRatio, seed, isWaterFn, noise) {
    // Soft mossy mud-bank apron grounding dense reed clump
    for (let dx = -round(spreadX * 0.58); dx <= round(spreadX * 0.58); dx++) {
      for (let dy = -1; dy <= 2; dy++) {
        const nh = noise.hash2(cx + dx, cy + dy);
        if (nh > 0.34) {
          setPx(surf, cx + dx, cy + dy, nh > 0.66 ? COL.pap0 : COL.mud2, 96);
        }
      }
    }
    const denseCount = count + 4;
    for (let i = 0; i < denseCount; i++) {
      const h1 = noise.hash2(seed + i * 11, 3);
      const h2 = noise.hash2(seed + i * 17, 7);
      const h3 = noise.hash2(seed + i * 23, 13);
      const bx = round(cx + (h1 - 0.5) * spreadX);
      const by = round(cy + (h2 - 0.5) * spreadY);
      const stH = round(lerp(minH, maxH, h3));
      const lean = (bx - cx) * 0.16 + (h1 - 0.5) * 3.8;
      const isPap = h2 < papyrusRatio && stH >= 10 && i < count;
      if (isPap) {
        drawPapyrusStem(surf, bx, by, stH, lean, true, seed + i * 5, isWaterFn, noise);
      } else {
        drawGrassTuft(surf, bx, by, 3, max(4, round(stH * 0.60)), seed + i * 9, h3 > 0.38, noise);
      }
    }
  }

  function renderPoolFoliage(surf, isWaterFn, noise) {
    // Keep elephant wading zone (x=675..785, y=548..584) and south-center viewing lip completely open!

    // 1. Far north lip — west cluster (x=598..664, y=488..508)
    drawReedCluster(surf, 616, 502, 11, 9, 17, 26, 6, 0.55, 701, isWaterFn, noise);
    drawReedCluster(surf, 648, 497, 9, 8, 15, 22, 5, 0.48, 727, isWaterFn, noise);

    // 2. Far north lip — east cluster (x=845..964, y=488..508), stopping cleanly west of giraffe legs (985+)
    drawReedCluster(surf, 864, 494, 10, 8, 16, 28, 5, 0.52, 743, isWaterFn, noise);
    drawReedCluster(surf, 904, 497, 12, 10, 19, 32, 6, 0.62, 761, isWaterFn, noise);
    drawReedCluster(surf, 944, 502, 9, 7, 14, 24, 5, 0.44, 787, isWaterFn, noise);

    // 3. West cove framing bed (x=524..588, y=506..584)
    drawReedCluster(surf, 566, 514, 11, 10, 20, 24, 7, 0.62, 809, isWaterFn, noise);
    drawReedCluster(surf, 540, 532, 14, 12, 23, 22, 10, 0.70, 823, isWaterFn, noise);
    drawReedCluster(surf, 534, 554, 15, 13, 24, 22, 10, 0.68, 839, isWaterFn, noise);
    drawReedCluster(surf, 546, 574, 12, 10, 19, 24, 8, 0.58, 857, isWaterFn, noise);
    drawReedCluster(surf, 574, 581, 8, 6, 12, 18, 5, 0.30, 877, isWaterFn, noise);

    // 4. Far east corner framing bed (x=1010..1090, y=528..598)
    drawReedCluster(surf, 1034, 534, 10, 8, 15, 22, 6, 0.48, 887, isWaterFn, noise);
    drawReedCluster(surf, 1068, 546, 13, 11, 21, 22, 9, 0.66, 907, isWaterFn, noise);
    drawReedCluster(surf, 1076, 568, 14, 12, 22, 20, 10, 0.68, 929, isWaterFn, noise);
    drawReedCluster(surf, 1052, 586, 11, 9, 17, 24, 7, 0.52, 947, isWaterFn, noise);
    drawReedCluster(surf, 1022, 594, 8, 6, 11, 18, 5, 0.25, 967, isWaterFn, noise);

    // 5. Minimal low outer dry sedge tufts (max 5..8px, never intruding into elephant zone!)
    drawGrassTuft(surf, 598, 603, 4, 6, 981, true, noise);
    drawGrassTuft(surf, 616, 608, 3, 5, 991, true, noise);
    drawGrassTuft(surf, 872, 617, 4, 6, 1009, true, noise);
    drawGrassTuft(surf, 904, 616, 5, 7, 1019, true, noise);
    drawGrassTuft(surf, 938, 613, 4, 6, 1031, true, noise);
  }

  /* ------------------------------------------------------------------------
     Distant Atmospheric Umbrella Acacias (8 hazed silhouettes, y=364..394)
     ------------------------------------------------------------------------ */

  function drawDistantAcacia(surf, spec, noise) {
    const bx = round(spec.x);
    const by = round(spec.y);
    const cw = spec.w;
    const ch = spec.h;
    const seed = spec.seed;
    const isFar = spec.tier === 2;
    const arch = spec.arch || 'wide-twin';
    const lean = spec.lean || 0;

    const cTrunk = isFar ? COL.haze2Trunk : COL.haze1Trunk;
    const cDark = isFar ? COL.haze2Dark : COL.haze1Dark;
    const cMid = isFar ? COL.haze2Mid : COL.haze1Mid;
    const cLit = isFar ? COL.haze2Lit : COL.haze1Lit;
    const trA = isFar ? 175 : 215;
    const lfA = isFar ? 185 : 220;

    // Faint horizon ground shadow scaled to tree width
    drawCastShadowEllipse(surf, bx + round(ch * 0.58), by + 1, round(cw * 0.44), 2, 3, isFar ? 22 : 34, noise);

    const trunkTopY = by - round(ch * (arch === 'leaning-tall' ? 0.66 : (arch === 'sapling' ? 0.58 : 0.52)));
    drawLinePx(surf, bx, by, bx + lean, trunkTopY + 2, cTrunk, trA);
    if (!isFar || cw >= 44) {
      drawLinePx(surf, bx + 1, by, bx + lean + 1, trunkTopY + 4, cTrunk, trA - 40);
    }

    // Distinct distant silhouettes so none clone a UFO mushroom
    let pads;
    if (arch === 'wide-twin') {
      drawLinePx(surf, bx + lean, trunkTopY + 3, bx + lean - cw * 0.28, trunkTopY - 2, cTrunk, trA - 15);
      drawLinePx(surf, bx + lean, trunkTopY + 3, bx + lean + cw * 0.30, trunkTopY - 3, cTrunk, trA - 15);
      pads = [
        [bx + lean - cw * 0.28, trunkTopY - 3, cw * 0.26, max(2, ch * 0.17)],
        [bx + lean + cw * 0.29, trunkTopY - 4, cw * 0.24, max(2, ch * 0.16)]
      ];
    } else if (arch === 'leaning-tall') {
      drawLinePx(surf, bx + lean, trunkTopY + 4, bx + lean * 1.4 - cw * 0.16, trunkTopY - 2, cTrunk, trA - 15);
      drawLinePx(surf, bx + lean, trunkTopY + 2, bx + lean * 1.4 + cw * 0.26, trunkTopY - 4, cTrunk, trA - 15);
      pads = [
        [bx + lean * 1.4 - cw * 0.14, trunkTopY - 2, cw * 0.26, max(2, ch * 0.16)],
        [bx + lean * 1.4 + cw * 0.22, trunkTopY - 5, cw * 0.30, max(2, ch * 0.18)]
      ];
    } else if (arch === 'sapling') {
      drawLinePx(surf, bx + lean, trunkTopY + 2, bx + lean + cw * 0.18, trunkTopY - 3, cTrunk, trA - 20);
      pads = [
        [bx + lean + cw * 0.08, trunkTopY - 3, cw * 0.38, max(2, ch * 0.18)],
        [bx + lean - cw * 0.20, trunkTopY - 1, cw * 0.20, max(1.5, ch * 0.14)]
      ];
    } else {
      // 'tiered': staggered upper & lower flat horizontal browse shelves
      drawLinePx(surf, bx + lean, trunkTopY + 3, bx + lean - cw * 0.24, trunkTopY - 1, cTrunk, trA - 15);
      drawLinePx(surf, bx + lean, trunkTopY + 2, bx + lean + cw * 0.20, trunkTopY - 6, cTrunk, trA - 15);
      pads = [
        [bx + lean - cw * 0.24, trunkTopY - 1, cw * 0.28, max(2, ch * 0.15)],
        [bx + lean + cw * 0.05, trunkTopY - 6, cw * 0.30, max(2, ch * 0.16)],
        [bx + lean + cw * 0.30, trunkTopY - 4, cw * 0.19, max(1.5, ch * 0.13)]
      ];
    }

    for (let p = 0; p < pads.length; p++) {
      const px = round(pads[p][0]);
      const py = round(pads[p][1]);
      const pw = max(3, round(pads[p][2]));
      const ph = max(2, round(pads[p][3]));
      for (let oy = -ph; oy <= ph; oy++) {
        for (let ox = -pw; ox <= pw; ox++) {
          const dx = ox / max(1, pw);
          const dy = oy / max(1, ph);
          const n = (noise.vnoise((px + ox) * 0.32 + seed, (py + oy) * 0.38) - 0.5) * 0.48;
          const shape = dx * dx + (dy < 0 ? dy * dy * 1.65 : dy * dy * 0.96) + n;
          if (shape > 0.88) continue;
          const sunLit = dy < -0.18 || (dx < -0.22 && dy < 0.15);
          const col = sunLit ? cLit : (dy > 0.26 ? cDark : cMid);
          setPx(surf, px + ox, py + oy, col, lfA);
        }
      }
    }
  }

  /* ------------------------------------------------------------------------
     Sculpted Hero Umbrella Acacias (Vachellia tortilis)
     Multi-forked gnarled bark, sky-peeking branches, flat-topped lacy crown
     ------------------------------------------------------------------------ */

  function drawHeroAcacia(surf, spec, noise) {
    const bx = round(spec.x);
    const by = round(spec.y);
    const cw = spec.canopyW;
    const cTop = spec.canopyTop;
    const cBot = spec.canopyBot;
    const cMidY = round((cTop + cBot) * 0.5);
    const seed = spec.seed;
    const h = by - cTop;

    // 1. Soft morning ground cast shadow stretching east-southeast
    const shCx = bx + round(h * 0.72);
    const shCy = by + 4;
    drawCastShadowEllipse(surf, shCx, shCy, round(cw * 0.54), 8, 18, 66, noise);
    // Tapered trunk shadow link from root base to canopy shadow
    for (let s = 0; s <= 18; s++) {
      const t = s / 18;
      const sx = round(lerp(bx + 2, shCx - cw * 0.22, t));
      const sy = round(lerp(by + 1, shCy, t));
      const sw = round(lerp(4, 2, t));
      for (let w = -sw; w <= sw; w++) {
        setPx(surf, sx, sy + w, COL.shadowTint, 56);
      }
    }

    // 2. Subtle dry ochre soil mound cradling the buttress root flare
    for (let oy = -2; oy <= 3; oy++) {
      for (let ox = -14; ox <= 16; ox++) {
        const d2 = (ox / 15) * (ox / 15) + (oy / 3.2) * (oy / 3.2);
        const nj = (noise.vnoise((bx + ox) * 0.22, (by + oy) * 0.4) - 0.5) * 0.35;
        if (d2 + nj > 1.0) continue;
        const lit = clamp(0.65 - ox * 0.025 - oy * 0.08, 0, 1);
        setPx(surf, bx + ox, by + oy, quantizeRamp(MUD_RAMP, 0.55 + lit * 0.4, bx + ox, by + oy, 0.45), d2 > 0.7 ? 150 : 230);
      }
    }

    // 3. Gnarled buttress roots + curved main trunk + forked primary & secondary limbs
    const leanX = (seed === 207 ? -4 : (seed === 103 ? 5 : -6));
    const forkY = round(by - h * 0.44);
    const forkX = bx + leanX;

    // Buttress root toes gripping ground
    drawTaperedBranch(surf, bx - 9, by + 2, bx - 2, by - 8, 3.2, 4.4, 0.7, noise);
    drawTaperedBranch(surf, bx + 10, by + 2, bx + 2, by - 7, 3.0, 4.2, -0.35, noise);
    drawTaperedBranch(surf, bx - 4, by + 3, bx, by - 6, 2.8, 4.0, 0.35, noise);

    // Main curved trunk
    const midTrunkX = bx + round(leanX * 0.45);
    const midTrunkY = round((by + forkY) * 0.5);
    drawTaperedBranch(surf, bx, by + 1, midTrunkX, midTrunkY, 8.2, 6.2, 0.35, noise);
    drawTaperedBranch(surf, midTrunkX, midTrunkY, forkX, forkY, 6.2, 5.0, 0.40, noise);

    // Subtle knot burl on trunk
    setPx(surf, midTrunkX - 2, midTrunkY + 1, COL.bark0);
    setPx(surf, midTrunkX - 1, midTrunkY + 1, COL.bark4);

    // Iconic wide V-forked primary limbs differentiated per hero acacia
    let primaryLimbs;
    let padList;
    if (seed === 207) {
      // Mid-right (935, 418): open central fork window + east browse shelf for giraffe
      primaryLimbs = [
        { tx: bx - round(cw * 0.36), ty: cBot - 3, w0: 3.6, w1: 1.4, bias: 0.72 },
        { tx: bx - round(cw * 0.14), ty: cBot - 8, w0: 3.4, w1: 1.5, bias: 0.44 },
        { tx: bx + round(cw * 0.22), ty: cBot - 6, w0: 3.7, w1: 1.5, bias: -0.22 },
        { tx: bx + round(cw * 0.43), ty: cBot - 1, w0: 3.1, w1: 1.3, bias: -0.46 }
      ];
      padList = [
        { dx: -cw * 0.33, dy:  2, rx: cw * 0.17, ry: 5.4, tier: -0.22 },
        { dx:  cw * 0.35, dy:  4, rx: cw * 0.19, ry: 5.2, tier: -0.24 },
        { dx: -cw * 0.25, dy: -3, rx: cw * 0.20, ry: 6.4, tier:  0.16 },
        { dx:  cw * 0.27, dy: -2, rx: cw * 0.21, ry: 6.2, tier:  0.08 },
        { dx: -cw * 0.08, dy: -9, rx: cw * 0.18, ry: 4.8, tier:  0.42 },
        { dx:  cw * 0.14, dy: -8, rx: cw * 0.15, ry: 4.4, tier:  0.34 },
        { dx:  cw * 0.46, dy:  1, rx: cw * 0.12, ry: 4.0, tier:  0.06 }
      ];
    } else if (seed === 103) {
      // Left-hero (240, 425): majestic wide windswept east sweep, airy inner sky windows
      primaryLimbs = [
        { tx: bx - round(cw * 0.40), ty: cBot - 2, w0: 3.5, w1: 1.4, bias: 0.78 },
        { tx: bx - round(cw * 0.19), ty: cBot - 7, w0: 3.9, w1: 1.6, bias: 0.50 },
        { tx: bx + round(cw * 0.07), ty: cBot - 9, w0: 3.4, w1: 1.4, bias: 0.10 },
        { tx: bx + round(cw * 0.30), ty: cBot - 4, w0: 3.5, w1: 1.4, bias: -0.28 },
        { tx: bx + round(cw * 0.45), ty: cBot - 1, w0: 2.9, w1: 1.2, bias: -0.45 }
      ];
      padList = [
        { dx: -cw * 0.36, dy:  3, rx: cw * 0.18, ry: 5.5, tier: -0.20 },
        { dx:  cw * 0.38, dy:  2, rx: cw * 0.18, ry: 5.0, tier: -0.22 },
        { dx: -cw * 0.24, dy: -5, rx: cw * 0.20, ry: 6.4, tier:  0.18 },
        { dx:  cw * 0.08, dy: -8, rx: cw * 0.22, ry: 6.2, tier:  0.24 },
        { dx:  cw * 0.31, dy: -3, rx: cw * 0.18, ry: 5.4, tier:  0.04 },
        { dx: -cw * 0.12, dy: -10, rx: cw * 0.16, ry: 4.4, tier: 0.44 },
        { dx:  cw * 0.22, dy: -9, rx: cw * 0.14, ry: 4.2, tier:  0.34 }
      ];
    } else {
      // Far-right (1140, 455): rugged crooked multi-fork with lower west giraffe browse shelf
      primaryLimbs = [
        { tx: bx - round(cw * 0.44), ty: cBot + 2, w0: 3.4, w1: 1.4, bias: 0.72 },
        { tx: bx - round(cw * 0.20), ty: cBot - 5, w0: 3.8, w1: 1.6, bias: 0.48 },
        { tx: bx + round(cw * 0.06), ty: cBot - 8, w0: 3.7, w1: 1.5, bias: 0.08 },
        { tx: bx + round(cw * 0.31), ty: cBot - 6, w0: 3.4, w1: 1.4, bias: -0.30 }
      ];
      padList = [
        { dx: -cw * 0.44, dy:  5, rx: cw * 0.16, ry: 4.8, tier: -0.14 },
        { dx: -cw * 0.26, dy: -1, rx: cw * 0.20, ry: 6.2, tier:  0.10 },
        { dx:  cw * 0.05, dy: -7, rx: cw * 0.22, ry: 6.8, tier:  0.22 },
        { dx:  cw * 0.30, dy: -4, rx: cw * 0.20, ry: 6.0, tier:  0.04 },
        { dx:  cw * 0.36, dy:  3, rx: cw * 0.16, ry: 5.0, tier: -0.22 },
        { dx: -cw * 0.04, dy: -11, rx: cw * 0.15, ry: 4.4, tier: 0.42 },
        { dx:  cw * 0.20, dy: -9, rx: cw * 0.14, ry: 4.2, tier:  0.34 }
      ];
    }

    for (let i = 0; i < primaryLimbs.length; i++) {
      const lm = primaryLimbs[i];
      const mx = lerp(forkX, lm.tx, 0.50);
      const my = lerp(forkY, lm.ty, 0.46) + 2;
      drawTaperedBranch(surf, forkX, forkY + 2, mx, my, lm.w0, (lm.w0 + lm.w1) * 0.55, lm.bias, noise);
      drawTaperedBranch(surf, mx, my, lm.tx, lm.ty, (lm.w0 + lm.w1) * 0.55, lm.w1, lm.bias, noise);

      // Forking secondary twigs fanning under canopy pads
      const sLeftX = lm.tx - round(cw * 0.08 + (i === 0 ? 5 : 0));
      const sRightX = lm.tx + round(cw * 0.08 + (i === primaryLimbs.length - 1 ? 6 : 0));
      drawTaperedBranch(surf, mx, my, sLeftX, lm.ty - 3, 2.0, 0.9, lm.bias + 0.25, noise);
      drawTaperedBranch(surf, mx, my, sRightX, lm.ty - 2, 1.9, 0.9, lm.bias - 0.15, noise);
    }

    const extraRight = seed === 207 ? 14 : 4;
    const extraLeft = seed === 311 ? 14 : 4;

    // Local canopy buffer so outer silhouette edges get crisp softened 1px outline
    const minX = floor(bx - cw * 0.62 - extraLeft);
    const maxX = Math.ceil(bx + cw * 0.62 + extraRight);
    const minY = floor(cTop - 12);
    const maxY = Math.ceil(cBot + 12);
    const lw = maxX - minX + 1;
    const lh = maxY - minY + 1;
    const occ = new Uint8Array(lw * lh);
    const colBuf = new Uint8Array(lw * lh * 3);

    for (let p = 0; p < padList.length; p++) {
      const pd = padList[p];
      const pcx = bx + pd.dx;
      const pcy = cMidY + pd.dy;
      const prx = pd.rx;
      const pry = pd.ry;

      const xStart = max(minX, floor(pcx - prx - 3));
      const xEnd = min(maxX, Math.ceil(pcx + prx + 3));
      const yStart = max(minY, floor(pcy - pry - 3));
      const yEnd = min(maxY, Math.ceil(pcy + pry + 3));

      for (let y = yStart; y <= yEnd; y++) {
        const dy = (y - pcy) / max(1, pry);
        for (let x = xStart; x <= xEnd; x++) {
          const dx = (x - pcx) / max(1, prx);
          // Flat-topped umbrella profile: crisp level top, wispy scalloped fringe below
          const flatTop = dy < 0 ? dy * dy * 1.75 : dy * dy * 0.94;
          const nMacro = noise.fbm2((x + seed) * 0.095, (y + seed * 0.3) * 0.14);
          const nLeaf = noise.vnoise((x + seed * 2) * 0.36, y * 0.42);
          const edgeWarp = (nMacro - 0.5) * 0.58 + (nLeaf - 0.5) * 0.40;
          const d = dx * dx + flatTop + edgeWarp;
          if (d > 0.90) continue;

          // Generous lacy sky-peeking windows inside crown layers & branch forks
          const holeZone = d > 0.24 && dy > -0.25;
          if (holeZone && nLeaf > 0.63 && nMacro < 0.52) continue;

          // Morning leaf-cluster lighting (left/top warm gold -> right/under cool olive)
          const heightLit = clamp((cBot - y) / max(8, cBot - cTop), 0, 1);
          const sideLit = clamp((bx + cw * 0.45 - x) / max(12, cw), 0, 1);
          const padLit = clamp(-dy * 0.42 + 0.5, 0, 1);
          const microFleck = (nLeaf - 0.48) * 0.34;
          let lum = heightLit * 0.48 + padLit * 0.28 + sideLit * 0.16 + pd.tier * 0.24 + microFleck;

          // Crisp sunlit golden crown rim along top 2px of windward pads
          if (dy < -0.56 && sideLit > 0.22 && nLeaf > 0.34) {
            lum += 0.20;
          }
          // Cool olive-slate underside shadow tucked under overhanging tiers
          if (dy > 0.44) {
            lum -= 0.22;
          }

          const col = quantizeRamp(LEAF_RAMP, clamp(lum, 0, 1), x, y, 0.55);
          const li = (y - minY) * lw + (x - minX);
          occ[li] = 1;
          colBuf[li * 3] = col[0];
          colBuf[li * 3 + 1] = col[1];
          colBuf[li * 3 + 2] = col[2];
        }
      }
    }

    // Selective 1px outline (dark olive along lower/outer silhouette; bright crown stays soft)
    for (let j = 0; j < lh; j++) {
      const wy = minY + j;
      for (let i = 0; i < lw; i++) {
        const li = j * lw + i;
        if (!occ[li]) continue;
        const wx = minX + i;
        const emptyDn = (j === lh - 1) || !occ[li + lw];
        const emptyLt = (i === 0) || !occ[li - 1];
        const emptyRt = (i === lw - 1) || !occ[li + 1];
        const emptyUp = (j === 0) || !occ[li - lw];
        if (emptyDn || emptyRt) {
          setPx(surf, wx, wy, COL.outlineLeaf);
        } else if (emptyLt && !emptyUp) {
          _tmpCol[0] = colBuf[li * 3];
          _tmpCol[1] = colBuf[li * 3 + 1];
          _tmpCol[2] = colBuf[li * 3 + 2];
          setPx(surf, wx, wy, _tmpCol);
        } else if (emptyUp) {
          // Topmost edge pixel stays bright sunlit golden-olive (never harsh dark box!)
          _tmpCol[0] = min(255, colBuf[li * 3] + 10);
          _tmpCol[1] = min(255, colBuf[li * 3 + 1] + 9);
          _tmpCol[2] = min(255, colBuf[li * 3 + 2] + 3);
          setPx(surf, wx, wy, _tmpCol);
        } else {
          _tmpCol[0] = colBuf[li * 3];
          _tmpCol[1] = colBuf[li * 3 + 1];
          _tmpCol[2] = colBuf[li * 3 + 2];
          setPx(surf, wx, wy, _tmpCol);
        }
      }
    }

    // Grounded golden savanna grass tufts curling around the root toes
    drawGrassTuft(surf, bx - 10, by + 2, 4, 8, seed + 17, true, noise);
    drawGrassTuft(surf, bx + 9, by + 2, 4, 7, seed + 31, true, noise);
    drawGrassTuft(surf, bx - 2, by + 3, 3, 6, seed + 47, true, noise);
  }

  /* ------------------------------------------------------------------------
     Weathered Angular Faceted Granite Kopje (x=42..158, y=418..474)
     Explicit convex polygon slabs, flat cleavage planes & sunlit WNW ridges
     ------------------------------------------------------------------------ */

  function pointInConvexPoly(px, py, poly) {
    let sign = 0;
    const n = poly.length;
    for (let i = 0; i < n; i++) {
      const a = poly[i];
      const b = poly[(i + 1) % n];
      const cross = (b[0] - a[0]) * (py - a[1]) - (b[1] - a[1]) * (px - a[0]);
      if (cross === 0) continue;
      if (sign === 0) {
        sign = cross > 0 ? 1 : -1;
      } else if ((cross > 0 ? 1 : -1) !== sign) {
        return false;
      }
    }
    return true;
  }

  // Draw an angular polygon granite slab with flat top bevel, front face & shaded east plane
  function drawFacetedSlab(surf, poly, splitY, splitX, overhangY, seed, noise) {
    let x0 = W;
    let x1 = 0;
    let y0 = H;
    let y1 = 0;
    for (let i = 0; i < poly.length; i++) {
      if (poly[i][0] < x0) x0 = poly[i][0];
      if (poly[i][0] > x1) x1 = poly[i][0];
      if (poly[i][1] < y0) y0 = poly[i][1];
      if (poly[i][1] > y1) y1 = poly[i][1];
    }
    x0 = max(0, floor(x0));
    x1 = min(W - 1, Math.ceil(x1));
    y0 = max(0, floor(y0));
    y1 = min(H - 1, Math.ceil(y1));
    const bw = x1 - x0 + 1;
    const bh = y1 - y0 + 1;
    const occ = new Uint8Array(bw * bh);
    const colBuf = new Uint8Array(bw * bh * 3);

    for (let y = y0; y <= y1; y++) {
      for (let x = x0; x <= x1; x++) {
        // Subtle 1px organic rock-chipping along polygon borders (keeps sharp angular corners)
        const chipX = x + (noise.vnoise(x * 0.22 + seed, y * 0.22) - 0.5) * 1.4;
        const chipY = y + (noise.vnoise(x * 0.19, y * 0.25 + seed) - 0.5) * 1.4;
        if (!pointInConvexPoly(chipX, chipY, poly)) continue;

        const tx = (x - x0) / max(1, bw);
        const ty = (y - y0) / max(1, bh);
        const grain = (noise.fbm2(x * 0.15 + seed, y * 0.18) - 0.5) * 0.14;
        const ridgeTilt = (noise.vnoise(x * 0.08 + seed, 3.1) - 0.5) * 4.0;

        // Distinct planar cleavage faces (NO zebra stripes!):
        //   1) Sunlit WNW top bevel slab
        //   2) Warm mid front face
        //   3) Shaded right/east cleavage face
        //   4) Deep stepped overhang base
        let lum;
        if (y < splitY + ridgeTilt && x < splitX + (y - splitY) * 0.7) {
          // Flat sunlit WNW upper shelf
          lum = 0.84 - tx * 0.16 - ty * 0.14 + grain;
        } else if (x >= splitX + (y - splitY) * 0.35 + ridgeTilt * 0.5) {
          // Cool shaded eastern fracture plane
          lum = 0.28 - (tx - 0.5) * 0.18 - ty * 0.12 + grain * 0.8;
        } else {
          // Broad angled sunlit-mid front cleavage plane
          lum = 0.56 - tx * 0.22 - ty * 0.16 + grain;
        }

        // Sharp crisp ridge highlight exactly along top-left split seam
        if (abs(y - (splitY + ridgeTilt)) < 0.9 && x < splitX) {
          lum = min(1, lum + 0.18);
        }
        // Subtle vertical fractured joint crack (irregular broken path)
        const crackX = splitX - 10 + sin(y * 0.17 + seed) * 2.2;
        if (abs(x - crackX) < 0.65 && y >= splitY + 1 && y < y1 - 3 && noise.vnoise(x, y * 0.25 + seed) > 0.34) {
          lum = max(0.08, lum - 0.34);
        }
        // Stepped base overhang crevice shadow grounded onto plain
        if (overhangY > 0 && y >= overhangY) {
          lum = max(0.06, lum - 0.32);
        }

        let col = quantizeRamp(ROCK_RAMP, clamp(lum, 0, 1), x, y, 0.38);

        // Sparse olive-gold granite lichen specks on flat sunlit upper shelf
        if (y < splitY + 2 && x < splitX && noise.vnoise(x * 0.30 + seed, y * 0.32) > 0.80) {
          col = lum > 0.72 ? COL.lichen1 : COL.lichen0;
        }

        const li = (y - y0) * bw + (x - x0);
        occ[li] = 1;
        colBuf[li * 3] = col[0];
        colBuf[li * 3 + 1] = col[1];
        colBuf[li * 3 + 2] = col[2];
      }
    }

    // Softened atmospheric edge: sunlit WNW rim stays bright buff; SE/bottom edge warm-umber
    for (let j = 0; j < bh; j++) {
      const wy = y0 + j;
      for (let i = 0; i < bw; i++) {
        const li = j * bw + i;
        if (!occ[li]) continue;
        const wx = x0 + i;
        const emptyDn = (j === bh - 1) || !occ[li + bw];
        const emptyRt = (i === bw - 1) || !occ[li + 1];
        const emptyUp = (j === 0) || !occ[li - bw];
        const emptyLt = (i === 0) || !occ[li - 1];
        if (emptyDn || emptyRt) {
          setPx(surf, wx, wy, COL.outlineRock, 215);
        } else if (emptyUp || emptyLt) {
          _tmpCol[0] = min(255, colBuf[li * 3] + 10);
          _tmpCol[1] = min(255, colBuf[li * 3 + 1] + 8);
          _tmpCol[2] = min(255, colBuf[li * 3 + 2] + 5);
          setPx(surf, wx, wy, _tmpCol);
        } else {
          _tmpCol[0] = colBuf[li * 3];
          _tmpCol[1] = colBuf[li * 3 + 1];
          _tmpCol[2] = colBuf[li * 3 + 2];
          setPx(surf, wx, wy, _tmpCol);
        }
      }
    }
  }

  function renderKopje(surf, noise) {
    // Grounded east-southeast cast shadow + dusty ochre gravel halo
    drawCastShadowEllipse(surf, 118, 469, 64, 8, 13, 52, noise);
    for (let oy = -4; oy <= 5; oy++) {
      for (let ox = -62; ox <= 64; ox++) {
        const px = 100 + ox;
        const py = 469 + oy;
        const d2 = (ox / 62) * (ox / 62) + (oy / 5.5) * (oy / 5.5);
        if (d2 + (noise.fbm2(px * 0.08, py * 0.16) - 0.5) * 0.45 > 1.0) continue;
        setPx(surf, px, py, quantizeRamp(MUD_RAMP, 0.72 + (ox * 0.002), px, py, 0.45), d2 > 0.6 ? 95 : 145);
      }
    }

    // Back-to-front angular granite kopje slabs (x=42..158, y=418..474)
    // 1. Back-east angled monolith shoulder
    drawFacetedSlab(surf, [[92, 424], [126, 428], [140, 444], [136, 466], [88, 466], [86, 438]], 436, 116, 461, 601, noise);
    // 2. Hero central flat-crowned angular capstone slab
    drawFacetedSlab(surf, [[62, 424], [94, 419], [116, 426], [112, 446], [58, 448], [56, 434]], 429, 92, 444, 619, noise);
    // 3. West sloped buttress slab
    drawFacetedSlab(surf, [[44, 452], [62, 439], [80, 442], [82, 468], [46, 469], [42, 460]], 449, 66, 465, 631, noise);
    // 4. Broad stepped lower bench slab spanning front center
    drawFacetedSlab(surf, [[68, 449], [108, 444], [130, 450], [134, 468], [66, 470]], 453, 108, 466, 647, noise);
    // 5. Angular fallen far-east boulder shard
    drawFacetedSlab(surf, [[128, 456], [148, 452], [158, 462], [154, 470], [127, 469]], 458, 146, 467, 661, noise);

    // Angular scree pebbles & gravel fragments along base
    drawPebble(surf, 46, 470, 3, 2, 673, noise);
    drawPebble(surf, 74, 471, 4, 2, 683, noise);
    drawPebble(surf, 128, 470, 3, 2, 691, noise);
    drawPebble(surf, 155, 468, 3, 1, 697, noise);

    // 1-2px dark rock-cleft AO cradle grounding the scrub bush firmly into the granite seam
    for (let ox = -6; ox <= 7; ox++) {
      const a0 = abs(ox) < 5 ? 215 : 145;
      setPx(surf, 106 + ox, 441, COL.rock0, a0);
      if (abs(ox) < 5 && (ox !== 0)) {
        setPx(surf, 106 + ox, 442, COL.rock1, 155);
      }
    }

    // Hardy olive scrub bush tucked inside stepped granite cleft at (106, 439)
    for (let oy = -5; oy <= 2; oy++) {
      for (let ox = -7; ox <= 8; ox++) {
        const d2 = (ox / 7.5) * (ox / 7.5) + (oy / 4.2) * (oy / 4.2);
        const nj = (noise.vnoise((106 + ox) * 0.4, (439 + oy) * 0.4) - 0.5) * 0.55;
        if (d2 + nj > 0.90) continue;
        const lit = clamp(0.45 - oy * 0.09 - ox * 0.04, 0, 1);
        setPx(surf, 106 + ox, 439 + oy, quantizeRamp(LEAF_RAMP, lit, 106 + ox, 439 + oy, 0.4));
      }
    }

    // Golden savanna grass skirt blending kopje bottom edge smoothly into turf
    const skirtXs = [46, 58, 70, 82, 98, 114, 128, 142, 152];
    for (let i = 0; i < skirtXs.length; i++) {
      drawGrassTuft(surf, skirtXs[i], 469 + (i % 3), 4, 6 + (i % 3) * 2, 710 + i * 13, true, noise);
    }
  }

  /* ------------------------------------------------------------------------
     Asymmetric Weathered Termite Mounds (Macrotermes)
     West: broad eroded ancient dome | East: tall crooked leaning chimney
     ------------------------------------------------------------------------ */

  function drawTermiteMound(surf, spec, noise) {
    const bx = round(spec.x);
    const by = round(spec.y);
    const w = spec.w;
    const h = spec.h;
    const seed = spec.seed;
    const isChimney = spec.kind === 'chimney';

    // Grounded east-southeast morning shadow
    drawCastShadowEllipse(surf, bx + round(h * (isChimney ? 0.36 : 0.28)), by + 2, round(w * 0.68), 4, isChimney ? 9 : 5, 48, noise);

    // Wide feathered dusty terracotta apron blending mound skirt into golden grass
    const apRx = round(w * 0.88);
    for (let oy = -3; oy <= 4; oy++) {
      for (let ox = -apRx; ox <= apRx; ox++) {
        const d2 = (ox / apRx) * (ox / apRx) + (oy / 4.2) * (oy / 4.2);
        const nj = (noise.fbm2((bx + ox) * 0.18, (by + oy) * 0.32) - 0.5) * 0.42;
        if (d2 + nj > 1.0) continue;
        const a = d2 > 0.62 ? 105 : 195;
        setPx(surf, bx + ox, by + oy, quantizeRamp(MUD_RAMP, 0.72 - ox * 0.012, bx + ox, by + oy, 0.45), a);
      }
    }

    // Completely differentiated forms: broad weathered dome vs crooked leaning cathedral chimney
    const lobes = isChimney
      ? [
          { ox: -w * 0.25, sh: h * 0.44, sw: w * 0.24, lean:  2.2 }, // low western buttress rib
          { ox:  w * 0.24, sh: h * 0.62, sw: w * 0.20, lean: -2.6 }, // mid eastern shoulder spire
          { ox: -w * 0.02, sh: h * 1.00, sw: w * 0.23, lean: -5.2 }  // tall crooked leaning main chimney
        ]
      : [
          { ox: -w * 0.29, sh: h * 0.54, sw: w * 0.26, lean:  1.4 }, // stubby weathered west shoulder
          { ox:  w * 0.30, sh: h * 0.40, sw: w * 0.24, lean: -1.0 }, // slumped eroded east terrace
          { ox: -w * 0.04, sh: h * 1.00, sw: w * 0.38, lean:  2.4 }  // broad rounded ancient dome
        ];

    const minX = bx - round(w * 0.72);
    const maxX = bx + round(w * 0.72);
    const minY = by - h - 2;
    const maxY = by + 2;
    const lw = maxX - minX + 1;
    const lh = maxY - minY + 1;
    const occ = new Uint8Array(lw * lh);
    const colBuf = new Uint8Array(lw * lh * 3);

    for (let p = 0; p < lobes.length; p++) {
      const lb = lobes[p];
      const baseCx = bx + lb.ox;
      for (let y = max(minY, by - round(lb.sh)); y <= by + 1; y++) {
        const ht = clamp((by - y) / max(1, lb.sh), 0, 1);
        // Crooked organic drift (S-bend on chimney, soft slump on dome)
        const drift = isChimney
          ? lb.lean * pow(ht, 1.35) + sin(ht * 4.4) * 1.4
          : lb.lean * ht * 0.75;
        const scx = baseCx + drift;
        const taper = isChimney
          ? (1.28 - pow(ht, 0.70) * 0.98)
          : (1.22 - pow(ht, 1.45) * 0.94);
        const halfW = lb.sw * taper + (noise.vnoise(y * 0.20 + seed, p * 5) - 0.5) * 1.7;
        if (halfW <= 0.45) continue;

        for (let x = max(minX, floor(scx - halfW - 1)); x <= min(maxX, Math.ceil(scx + halfW + 1)); x++) {
          const dx = (x - scx) / max(0.8, halfW);
          if (abs(dx) > 1.0) continue;

          // Sculpted rain-rilled vertical flutes (deep on chimney, softer weathered ribs on dome)
          const fluteAmp = isChimney ? 0.16 : 0.10;
          const flute = sin((dx * (isChimney ? 6.0 : 4.2)) + noise.vnoise(x * 0.22 + seed, y * 0.08) * 1.8);
          let lit = clamp(0.58 - dx * 0.46 + ht * 0.14 + flute * fluteAmp, 0, 1);

          // Asymmetric tapered fluted rain-shadow creases (zero doorway silhouette!)
          if (isChimney && p === 2 && ht > 0.36 && ht < 0.64) {
            const tC = (ht - 0.36) / 0.28;
            const cCenter = 0.22 + (tC - 0.5) * 0.14;
            const cHalf = 0.018 + sin(tC * 3.14159) * 0.044;
            if (abs(dx - cCenter) < cHalf) {
              lit *= 0.26;
            }
          } else if (!isChimney && p === 2 && ht > 0.24 && ht < 0.58) {
            const tD = (ht - 0.24) / 0.34;
            const dCenter = -0.14 + (tD - 0.5) * 0.26 + sin(tD * 4.5) * 0.03;
            const dHalf = 0.012 + sin(tD * 3.14159) * 0.036;
            if (abs(dx - dCenter) < dHalf) {
              lit = max(0.08, lit - 0.34 * (1 - abs(dx - dCenter) / dHalf));
            }
          }
          const col = quantizeRamp(MOUND_RAMP, clamp(lit, 0, 1), x, y, 0.42);
          const li = (y - minY) * lw + (x - minX);
          occ[li] = 1;
          colBuf[li * 3] = col[0];
          colBuf[li * 3 + 1] = col[1];
          colBuf[li * 3 + 2] = col[2];
        }
      }
    }

    // Softened warm-sienna exterior outline only on shaded east/base edge (sunlit west melts into sky/grass)
    for (let j = 0; j < lh; j++) {
      const wy = minY + j;
      for (let i = 0; i < lw; i++) {
        const li = j * lw + i;
        if (!occ[li]) continue;
        const wx = minX + i;
        const emptyDn = (j === lh - 1) || !occ[li + lw];
        const emptyRt = (i === lw - 1) || !occ[li + 1];
        const emptyUp = (j === 0) || !occ[li - lw];
        const emptyLt = (i === 0) || !occ[li - 1];
        if (emptyDn || emptyRt) {
          setPx(surf, wx, wy, COL.mound0, 215);
        } else if (emptyUp || emptyLt) {
          _tmpCol[0] = min(255, colBuf[li * 3] + 8);
          _tmpCol[1] = min(255, colBuf[li * 3 + 1] + 6);
          _tmpCol[2] = min(255, colBuf[li * 3 + 2] + 3);
          setPx(surf, wx, wy, _tmpCol);
        } else {
          _tmpCol[0] = colBuf[li * 3];
          _tmpCol[1] = colBuf[li * 3 + 1];
          _tmpCol[2] = colBuf[li * 3 + 2];
          setPx(surf, wx, wy, _tmpCol);
        }
      }
    }

    // Grounding savanna grass skirt wrapping flared base
    drawGrassTuft(surf, bx - round(w * 0.42), by + 2, 4, 7, seed + 19, true, noise);
    drawGrassTuft(surf, bx + round(w * 0.36), by + 2, 4, 6, seed + 37, true, noise);
    drawGrassTuft(surf, bx - 4, by + 3, 3, 5, seed + 53, true, noise);
  }

  /* ------------------------------------------------------------------------
     Pass 2 Entry Point
     ------------------------------------------------------------------------ */

  function renderPass2(ctx) {
    if (!ctx) return;
    ctx.imageSmoothingEnabled = false;
    ctx.globalAlpha = 1;

    const noise = getNoiseFns();
    const horizonY = typeof K.HORIZON_Y === 'number' ? K.HORIZON_Y : 358;
    const kiboPeak = K.KIBO_PEAK || { x: 560, y: 82 };
    const pool = K.POOL_BOUNDS || DEFAULT_POOL;
    const mountainYFn = typeof K.mountainY === 'function' ? K.mountainY : null;
    const isWaterFn = makeWaterMaskFn(pool, noise);

    // 1. Sample live Pass 1 canvas (sky + Kibo snowcap + Mawenzi + morning mist)
    //    for true mathematically inverted watering-hole reflection
    let srcData = null;
    try {
      const sampleH = max(60, min(H, round(horizonY) + 4));
      if (typeof ctx.getImageData === 'function') {
        const snap = ctx.getImageData(0, 0, W, sampleH);
        if (snap && snap.data) srcData = snap.data;
      }
    } catch (err) {
      srcData = null;
    }

    const surf = createSurface(W, H);
    const fields = buildPoolFields(pool, isWaterFn);

    // 2. Reflective Amboseli Watering Hole + terracotta red-ochre mud shore
    renderWateringHole(surf, srcData, pool, fields, horizonY, kiboPeak, mountainYFn, noise);

    // 3. Eight softly hazed distant atmospheric acacias (y=364..394)
    for (let i = 0; i < DISTANT_ACACIAS.length; i++) {
      drawDistantAcacia(surf, DISTANT_ACACIAS[i], noise);
    }

    // 4. Far west weathered granite kopje + west-mid termite mound (348, 432)
    renderKopje(surf, noise);
    drawTermiteMound(surf, TERMITE_MOUNDS[0], noise);

    // 5. Three sculpted hero Umbrella Acacias (back-to-front depth)
    for (let i = 0; i < HERO_ACACIAS.length; i++) {
      drawHeroAcacia(surf, HERO_ACACIAS[i], noise);
    }

    // 6. Closer east termite mound (1222, 476)
    drawTermiteMound(surf, TERMITE_MOUNDS[1], noise);

    // 7. Clustered emerald papyrus & golden sedge beds (elephant edge stays wide open!)
    renderPoolFoliage(surf, isWaterFn, noise);

    // Blit full-scene Pass 2 layer onto main canvas via temporary offscreen buffer
    if (typeof document !== 'undefined' && typeof document.createElement === 'function') {
      const offCanvas = document.createElement('canvas');
      offCanvas.width = W;
      offCanvas.height = H;
      const offCtx = offCanvas.getContext('2d');
      if (offCtx && typeof offCtx.createImageData === 'function') {
        offCtx.imageSmoothingEnabled = false;
        const imgData = offCtx.createImageData(W, H);
        imgData.data.set(surf.data);
        offCtx.putImageData(imgData, 0, 0);
        ctx.drawImage(offCanvas, 0, 0);
      }
      // Reclaim temporary offscreen buffer immediately
      offCanvas.width = 0;
      offCanvas.height = 0;
    }

    // 8. Subtle calm horizontal dawn sheen glints floating lightly across open water
    //    (keeps elephant wading/drinking center x=675..785, y=548..584 uncluttered)
    ctx.fillStyle = HEX.waterRipple1;
    const glints = [
      [620, 526, 18], [678, 514, 24], [748, 522, 20],
      [818, 534, 28], [862, 548, 22], [908, 536, 19],
      [948, 558, 24], [830, 578, 30], [902, 586, 20],
      [632, 576, 14]
    ];
    for (let i = 0; i < glints.length; i++) {
      const g = glints[i];
      ctx.globalAlpha = 0.16 + (i % 3) * 0.05;
      ctx.fillRect(g[0], g[1], g[2], 1);
    }

    ctx.fillStyle = HEX.waterMistLit;
    ctx.globalAlpha = 0.14;
    ctx.fillRect(712, 504, 34, 1);
    ctx.fillRect(784, 510, 42, 1);
    ctx.fillRect(856, 518, 26, 1);

    ctx.globalAlpha = 1;
  }

  // Register Pass 2 & non-destructive anchor metadata
  K.heroAcacias = HERO_ACACIAS;
  K.distantAcacias = DISTANT_ACACIAS;
  K.kopjeBounds = KOPJE_BOUNDS;
  K.termiteMounds = TERMITE_MOUNDS;
  K.pass2 = renderPass2;
})(window);
