/* ==========================================================================
   World Pack: Petra, Jordan — backdrop-pass2.js
   Track B Monumental Landmark: Al-Khazneh (The Treasury) carved deep into
   the rose-red sandstone cliff (1280x720 16-bit pixel art).

   - Key light: upper-left ~32 deg (warm golden-peach sandstone lit faces,
     rose-terracotta midtones, deep plum-crimson shaded right sides).
   - Locked anchor coordinates:
     * Outer cliff niche cavity : x=372..908, y=98..508
     * Overhanging rock brow    : x=366..914, y=92..108
     * Hero monument bounds     : x=378..902, y=104..512
     * Nabataean Urn            : cx=640,     y=114..158
     * Conical Tholos roof      : cx=640,     y=156..198
     * Cylindrical Tholos drum  : cx=640,     y=198..288 (w=116)
     * Broken Pediments (L / R) : x=392..546 / x=734..888, y=156..294
     * Middle Frieze & Cornice  : x=390..890, y=290..332
     * Central Pediment         : x=532..748, y=308..336
     * 6 Hexastyle Columns      : x = [414, 488, 566, 714, 792, 866], y=332..494
     * Main Portal doorway      : x=598..682, y=384..496 (amber chamber core 640,478)
     * Stylobate & Foundation   : x=390..890, y=492..502 (base y=502..512)
     * 4-Step Grand Entry Stairs: x=586..694, y=496..514 (wadi floor y=514)
   - Strict Zero-GC, integer coordinates, pure hex tokens only.
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity = global.PixelCity || {};
  PC.PetraPasses = PC.PetraPasses || {};

  const mathHash = (PC.MathUtils && PC.MathUtils.hash2D)
    ? PC.MathUtils.hash2D
    : function (x, y) {
      let n = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263);
      n = (n ^ (n >>> 13)) * 1274126177;
      return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
    };

  const floor = Math.floor;
  const round = Math.round;
  const abs = Math.abs;
  const min = Math.min;
  const max = Math.max;
  const sqrt = Math.sqrt;
  const cos = Math.cos;
  const sin = Math.sin;

  // Curated Petra rose-red sandstone & Nabataean chamber palette (pure hex only)
  const C = {
    // Structural outline & deep carved cavities (never pure black)
    outline: '#231624',
    voidDeep: '#160d18',
    cavity: '#1e121e',
    cavitySoft: '#2b1623',
    nicheDark: '#361a27',
    nicheMid: '#47212e',

    // Core Al-Khazneh sandstone ramp (lit upper-left -> shaded right)
    spec: '#fbd6b2',
    goldRim: '#f6c298',
    lit: '#f2b086',
    warm: '#e69b75',
    midLit: '#de8b67',
    peachMid: '#d27959',
    mid: '#c4684d',
    midDeep: '#b25847',
    trans: '#a14c44',
    shadeSoft: '#8e423f',
    shade: '#7d383c',
    shadeMid: '#6a2f36',
    shadeDeep: '#572630',
    undercut: '#431e2a',

    // Subtle Petra geological sedimentary strata tints
    strataOchre: '#e2a373',
    strataGold: '#ecc08d',
    strataRose: '#d8826b',
    strataSalmon: '#cc745e',
    strataPlum: '#964b4b',
    strataViolet: '#713842',
    strataDusk: '#5c2d39',

    // Outer rough cliff fringe tones (blending into pass1 rose-red canyon)
    cliffPeak: '#d98563',
    cliffRim: '#ce7557',
    cliffMid: '#a85143',
    cliffDeep: '#843c3c',
    cliffShade: '#692d34',
    cliffDark: '#441f2a',
    cliffSand: '#c98862',
    sandLit: '#e7b585',
    sandMid: '#cd8e63',
    sandShade: '#9a5f46',

    // Warm Nabataean interior torch/candle amber glow
    torchCore: '#fff0b8',
    torchHot: '#ffcf75',
    torchBright: '#f0ac54',
    torchMid: '#d47f3d',
    torchWarm: '#b86135',
    torchDim: '#88412f',
    torchDeep: '#4a2324',
    torchEdge: '#321821'
  };

  // Ordered sandstone ramp indexable by brightness [0..11]
  const RAMP = [
    C.cavity,     // 0
    C.undercut,   // 1
    C.shadeDeep,  // 2
    C.shadeMid,   // 3
    C.shade,      // 4
    C.shadeSoft,  // 5
    C.trans,      // 6
    C.midDeep,    // 7
    C.mid,        // 8
    C.midLit,     // 9
    C.lit,        // 10
    C.spec        // 11
  ];

  // 4x4 Bayer threshold matrix (0..15) for crisp 16-bit ordered dithering
  const BAYER4 = [
     0,  8,  2, 10,
    12,  4, 14,  6,
     3, 11,  1,  9,
    15,  7, 13,  5
  ];

  // Locked hexastyle lower column centers
  const HEX_COLS = [414, 488, 566, 714, 792, 866];

  // Hand-tuned fluted shaft brightness indices (left -> right)
  const FLUTE_22 = [
    11, 10, 8, 10, 10, 7, 9, 9, 6, 8, 7, 4, 6, 5, 3, 5, 4, 2, 4, 3, 2, 1
  ];
  const FLUTE_16 = [
    11, 10, 7, 10, 8, 5, 9, 6, 4, 6, 4, 2, 4, 3, 2, 1
  ];
  const FLUTE_14 = [
    11, 10, 7, 9, 6, 8, 5, 6, 4, 5, 3, 3, 2, 1
  ];
  const FLUTE_12 = [
    10, 9, 6, 8, 5, 6, 3, 4, 2, 3, 2, 1
  ];

  // Horizontal sedimentary rock strata shift (-1, 0, +1) per y-band for seamless rock continuity
  const STRATA_SHIFT = new Int8Array(540);
  const STRATA_TINT = new Array(540);
  (function initStrata() {
    for (let y = 0; y < 540; y++) {
      const waveA = sin(y * 0.085) * 0.6 + cos(y * 0.21) * 0.4;
      const band = sin(y * 0.31 + waveA * 1.4);
      if (band > 0.72) {
        STRATA_SHIFT[y] = 1;
        STRATA_TINT[y] = y % 7 < 3 ? C.strataGold : C.strataOchre;
      } else if (band < -0.74) {
        STRATA_SHIFT[y] = -1;
        STRATA_TINT[y] = (y % 9 < 4) ? C.strataViolet : C.strataPlum;
      } else if (band > 0.28) {
        STRATA_SHIFT[y] = 0;
        STRATA_TINT[y] = C.strataRose;
      } else if (band < -0.3) {
        STRATA_SHIFT[y] = 0;
        STRATA_TINT[y] = C.strataSalmon;
      } else {
        STRATA_SHIFT[y] = 0;
        STRATA_TINT[y] = '';
      }
    }
  })();

  /* ------------------------------------------------------------------------
     Low-Level Integer Pixel Primitives
     ------------------------------------------------------------------------ */

  function rect(ctx, x, y, w, h, col) {
    if (w <= 0 || h <= 0) return;
    ctx.fillStyle = col;
    ctx.fillRect(floor(x), floor(y), floor(w), floor(h));
  }

  function dot(ctx, x, y, col) {
    ctx.fillStyle = col;
    ctx.fillRect(floor(x), floor(y), 1, 1);
  }

  function hline(ctx, x0, x1, y, col) {
    const a = floor(min(x0, x1));
    const b = floor(max(x0, x1));
    if (b < a) return;
    ctx.fillStyle = col;
    ctx.fillRect(a, floor(y), b - a + 1, 1);
  }

  function vline(ctx, x, y0, y1, col) {
    const a = floor(min(y0, y1));
    const b = floor(max(y0, y1));
    if (b < a) return;
    ctx.fillStyle = col;
    ctx.fillRect(floor(x), a, 1, b - a + 1);
  }

  function bayerVal(x, y) {
    return BAYER4[((y & 3) << 2) | (x & 3)];
  }

  function clampIdx(v) {
    return v < 0 ? 0 : (v > 11 ? 11 : v);
  }

  function powCurve(u) {
    const c = max(-1, min(1, u));
    return 1 - c * c;
  }

  // Deterministic 1D smooth value noise + multi-octave FBM & ridge helpers (Zero-GC)
  function smoothNoise1D(x, seed) {
    const ix = floor(x);
    const f = x - ix;
    const u = f * f * (3 - 2 * f);
    const a = mathHash(ix, seed);
    const b = mathHash(ix + 1, seed);
    return a + (b - a) * u;
  }

  function fbm1D(x, seed) {
    return (
      smoothNoise1D(x, seed) * 0.56 +
      smoothNoise1D(x * 2.13, seed + 17) * 0.29 +
      smoothNoise1D(x * 4.41, seed + 43) * 0.15
    );
  }

  function ridge1D(x, seed) {
    const n1 = 1 - abs(smoothNoise1D(x, seed) * 2 - 1);
    const n2 = 1 - abs(smoothNoise1D(x * 2.31, seed + 29) * 2 - 1);
    return n1 * n1 * 0.65 + n2 * 0.35;
  }

  // Organic curved cavern arch synchronized with pass1 PC.PetraPasses.cavernOuterY
  function cavernOuterY(x) {
    if (PC.PetraPasses && typeof PC.PetraPasses.cavernOuterY === 'function' && PC.PetraPasses.cavernOuterY !== cavernOuterY) {
      return round(PC.PetraPasses.cavernOuterY(x));
    }
    const u = min(1.08, abs(x - 640) / 272);
    const arch = Math.pow(u, 1.85) * 44;
    const crag = (fbm1D(x * 0.022, 19) - 0.5) * 5 + (ridge1D(x * 0.048, 73) - 0.5) * 3;
    return round(84 + arch + crag);
  }

  function cavernInnerY(x) {
    const u = min(1.08, abs(x - 640) / 272);
    const thickness = 14 + round(u * 4 + (fbm1D(x * 0.031, 51) - 0.5) * 4);
    return cavernOuterY(x) + thickness;
  }

  // Organic eroded flanking shoulder x-edges hugging alcove walls with zero protruding box seam
  function flankInnerX(y, isRight) {
    const t = max(0, min(1, (y - 128) / 382));
    const wave = (fbm1D(y * 0.024, isRight ? 131 : 89) - 0.5) * 12 +
      (ridge1D(y * 0.052, isRight ? 163 : 107) - 0.5) * 5;
    const shoulder = y < 176 ? round(Math.pow((176 - y) / 48, 1.4) * 10) : 0;
    const base = 382 + shoulder - round(t * 2) + round(wave);
    const lx = max(368, min(392, base));
    return isRight ? (1280 - lx) : lx;
  }

  function flankOuterX(y, isRight) {
    const dip = (fbm1D(y * 0.017, isRight ? 211 : 173) - 0.5) * 12 +
      (ridge1D(y * 0.043, isRight ? 239 : 191) - 0.5) * 6;
    const lx = max(354, min(374, 366 + round(dip)));
    return isRight ? (1280 - lx) : lx;
  }

  // Pass1-harmonized Nubian rose-terracotta palette ramp (12 stops, dark -> sunlit)
  const CLIFF_RAMP = [
    '#3a1e2e', '#4a2230', '#5c2b36', '#70323a',
    '#82383c', '#964240', '#a84b44', '#ba594a',
    '#c4664f', '#d67a5c', '#e48c68', '#f0a47c'
  ];

  // Draws a tapered muscular sculpted limb (2-3px upper -> 1-2px ankle + carved hoof/foot)
  function thickLimb(ctx, x0, y0, x1, y1, w0, w1, colLit, colSh) {
    const steps = max(1, max(abs(round(x1 - x0)), abs(round(y1 - y0))));
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const cx = x0 + (x1 - x0) * t;
      const cy = y0 + (y1 - y0) * t;
      const w = max(1, round(w0 + (w1 - w0) * t));
      const lx = round(cx - (w - 1) * 0.5);
      for (let k = 0; k < w; k++) {
        dot(ctx, lx + k, round(cy), (k === w - 1 && w > 1) ? colSh : colLit);
      }
    }
  }

  // Returns strata-adjusted sandstone tone so sedimentary veins flow across carved stone
  function strataColor(baseIdx, x, y, strength) {
    const yy = y + round(sin(x * 0.022) * 3.5 + cos(x * 0.008) * 2.0);
    const iy = yy < 0 ? 0 : (yy >= 540 ? 539 : yy);
    const shift = STRATA_SHIFT[iy];
    const s = strength || 1;
    let idx = baseIdx;
    if (shift !== 0 && mathHash(x >> 2, iy) < 0.42 * s) {
      idx += shift;
    }
    return RAMP[clampIdx(idx)];
  }

  function line1px(ctx, x0, y0, x1, y1, col) {
    let ix0 = round(x0);
    let iy0 = round(y0);
    const ix1 = round(x1);
    const iy1 = round(y1);
    const dx = abs(ix1 - ix0);
    const dy = abs(iy1 - iy0);
    const sx = ix0 < ix1 ? 1 : -1;
    const sy = iy0 < iy1 ? 1 : -1;
    let err = dx - dy;
    ctx.fillStyle = col;
    while (true) {
      ctx.fillRect(ix0, iy0, 1, 1);
      if (ix0 === ix1 && iy0 === iy1) break;
      const e2 = err * 2;
      if (e2 > -dy) { err -= dy; ix0 += sx; }
      if (e2 < dx) { err += dx; iy0 += sy; }
    }
  }

  function fillPoly(ctx, pts, col) {
    if (!pts || pts.length < 3) return;
    let minY = 9999;
    let maxY = -9999;
    for (let i = 0; i < pts.length; i++) {
      if (pts[i][1] < minY) minY = pts[i][1];
      if (pts[i][1] > maxY) maxY = pts[i][1];
    }
    minY = floor(minY);
    maxY = floor(maxY) + 1;
    ctx.fillStyle = col;
    const hits = [];
    for (let y = minY; y <= maxY; y++) {
      const sy = y + 0.5;
      let count = 0;
      for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
        const x0 = pts[j][0], y0 = pts[j][1];
        const x1 = pts[i][0], y1 = pts[i][1];
        if ((y0 <= sy && sy < y1) || (y1 <= sy && sy < y0)) {
          hits[count++] = x0 + ((sy - y0) * (x1 - x0)) / (y1 - y0);
        }
      }
      for (let i = 1; i < count; i++) {
        const v = hits[i];
        let j = i - 1;
        while (j >= 0 && hits[j] > v) {
          hits[j + 1] = hits[j];
          j--;
        }
        hits[j + 1] = v;
      }
      for (let i = 0; i + 1 < count; i += 2) {
        const l = floor(hits[i] + 0.5);
        const r = floor(hits[i + 1] + 0.5);
        if (r > l) ctx.fillRect(l, y, r - l, 1);
      }
    }
  }

  function applyStrataTexture(ctx, x0, y0, w, h, baseAlpha) {
    const prev = ctx.globalAlpha;
    ctx.globalAlpha = baseAlpha;
    const xEnd = x0 + w;
    const yEnd = y0 + h;
    for (let y = y0; y < yEnd; y++) {
      const wave = sin(x0 * 0.015 + y * 0.04) * 3;
      const sy = max(0, min(539, floor(y + wave)));
      const tint = STRATA_TINT[sy];
      if (!tint) continue;
      for (let x = x0; x < xEnd; x += 4) {
        const localWave = round(sin(x * 0.02 + y * 0.018) * 1.5);
        if (mathHash(x >> 2, y >> 1) < 0.66) {
          ctx.fillStyle = tint;
          ctx.fillRect(x, y + localWave, min(4, xEnd - x), 1);
        }
      }
    }
    ctx.globalAlpha = prev;
  }

  function drawChiselMarks(ctx, x0, y0, w, h, lightCol, darkCol, slantDir) {
    const prev = ctx.globalAlpha;
    ctx.globalAlpha = 0.38;
    const xEnd = x0 + w;
    const yEnd = y0 + h;
    for (let y = y0 + 3; y < yEnd - 3; y += 6) {
      for (let x = x0 + 2; x < xEnd - 2; x += 6) {
        const hVal = mathHash(x * 3, y * 7);
        if (hVal < 0.52) continue;
        dot(ctx, x, y, darkCol);
        dot(ctx, x + slantDir, y + 1, lightCol);
      }
    }
    ctx.globalAlpha = prev;
  }

  /* ------------------------------------------------------------------------
     Layer 0: Deep Rock-Cut Flanking Shadow Niche, Brow & Curved Tholos Apse
     ------------------------------------------------------------------------ */

  function drawRockCutNiche(ctx) {
    // 1. Deep backing cavern strictly bounded INSIDE arch & shoulders (zero corner leaks!)
    for (let x = 368; x <= 912; x++) {
      const yTop = max(cavernOuterY(x) + 4, cavernInnerY(x) - 2);
      vline(ctx, x, yTop, 510, C.cavity);
    }

    // 2. Left Deep Carved Niche Wall (x=flankOuter..394, faces right -> deep shadow)
    for (let y = 124; y <= 508; y++) {
      const xStart = max(368, flankOuterX(y, false) + 2);
      const yArch = cavernInnerY(xStart);
      if (y < yArch) continue;
      for (let x = xStart; x < 394; x++) {
        const t = (x - xStart) / max(1, 394 - xStart);
        let col = t < 0.28 ? C.cliffDark : (t < 0.62 ? C.nicheDark : (t < 0.88 ? C.cavitySoft : C.cavity));
        if (y < cavernInnerY(x) + 28) col = y < cavernInnerY(x) + 12 ? C.voidDeep : C.cavity;
        dot(ctx, x, y, col);
      }
    }
    applyStrataTexture(ctx, 372, 162, 22, 342, 0.14);
    drawChiselMarks(ctx, 374, 168, 16, 330, C.nicheMid, C.cavitySoft, 1);

    // 3. Right Deep Carved Niche Wall (x=886..flankOuter, grazing sun BELOW arch shadow)
    for (let y = 124; y <= 508; y++) {
      const xEnd = min(912, flankOuterX(y, true) - 2);
      if (y < cavernInnerY(xEnd)) continue;
      const strataEdge = (fbm1D(y * 0.036, 311) - 0.5) * 6;
      const litReach = 899 + strataEdge + (y > 280 ? (y - 280) * 0.03 : 0);
      for (let x = 886; x <= xEnd; x++) {
        const archBottom = cavernInnerY(x);
        const cornerDepth = y - archBottom;
        if (cornerDepth < 26) {
          dot(ctx, x, y, cornerDepth < 14 ? C.voidDeep : C.cavity);
          continue;
        }
        const dx = x - 886;
        let idx;
        if (dx < 5) idx = 0;
        else if (dx < 10) idx = 1;
        else if (x < litReach - 3) idx = 2;
        else if (x < litReach) idx = 4;
        else if (cornerDepth < 46) idx = 3;
        else if (x < litReach + 3 && y < 440) idx = 6;
        else if (y < 360) idx = (x >= 905 ? 7 : 6);
        else idx = 4;
        dot(ctx, x, y, strataColor(idx, x, y, 0.9));
      }
    }
    applyStrataTexture(ctx, 888, 164, 20, 340, 0.16);
    drawChiselMarks(ctx, 890, 174, 16, 326, C.shadeSoft, C.cavitySoft, -1);

    // 4. Flat Horizontal Rock-Cut Strata Striations Behind Upper Level & Tholos
    //    (Zero circular target halos or Bayer rings!)
    for (let y = 98; y < 292; y++) {
      const strataTone = STRATA_SHIFT[y];
      const depthBand = (y < 148) ? 0 : (y < 192 ? 1 : 2);
      for (let x = 390; x <= 890; x++) {
        const archBot = cavernInnerY(x);
        if (y < archBot - 2) continue;
        const underBrow = y - archBot;
        let col = C.cavity;
        if (underBrow < 14) {
          col = C.voidDeep;
        } else if (underBrow < 26) {
          // Subtle soft rock shadow drop with faint horizontal strata steps
          col = (strataTone > 0 && mathHash(x >> 3, y >> 1) > 0.72) ? C.cavity : C.voidDeep;
        } else if (strataTone > 0 && depthBand >= 1 && mathHash(x >> 4, y >> 1) > 0.68) {
          col = (x < 640 && y > 175) ? C.nicheDark : C.cavitySoft;
        } else if (strataTone < 0 && x > 648 && mathHash(x >> 3, y >> 1) > 0.62) {
          col = C.voidDeep;
        } else if (y > 224 && x < 632 && mathHash(x >> 4, y >> 2) > 0.76) {
          col = C.cavitySoft;
        }
        dot(ctx, x, y, col);
      }
    }

    // Deep concave vaulted overhang shadows tucked solidly into BOTH upper alcove corners
    for (let x = 368; x <= 912; x++) {
      const yStart = cavernInnerY(x) - 4;
      const cornerPush = abs(x - 640) > 195 ? round(Math.pow((abs(x - 640) - 195) / 80, 1.4) * 34) : 0;
      const jag = round((fbm1D(x * 0.04, 157) - 0.5) * 8);
      const yEnd = yStart + 16 + cornerPush + jag;
      for (let y = max(84, yStart); y < min(220, yEnd); y++) {
        dot(ctx, x, y, (y < yStart + 10 + floor(cornerPush * 0.4)) ? C.voidDeep : C.cavity);
      }
    }

    // 5. Discreet Petra Nabataean climbing footholds etched along both lower inner cheeks
    const leftFootholds = [312, 334, 356, 378, 400, 422, 444, 466, 486];
    for (let i = 0; i < leftFootholds.length; i++) {
      const fy = leftFootholds[i];
      const fx = 378 + (i % 2) * 2;
      rect(ctx, fx, fy, 6, 4, C.voidDeep);
      hline(ctx, fx + 1, fx + 4, fy - 1, C.shadeSoft);
      hline(ctx, fx, fx + 5, fy + 4, C.nicheMid);
    }
    const rightFootholds = [318, 340, 362, 384, 406, 428, 450, 472];
    for (let i = 0; i < rightFootholds.length; i++) {
      const fy = rightFootholds[i];
      const fx = 895 - (i % 2) * 2;
      rect(ctx, fx, fy, 6, 4, C.voidDeep);
      hline(ctx, fx + 1, fx + 5, fy - 1, C.midDeep);
      hline(ctx, fx, fx + 4, fy + 4, C.trans);
    }

    // 6. Narrow vertical Petra pigeonholes / drainage slots
    const slots = [
      [386, 178, 3, 12], [385, 232, 3, 10], [388, 298, 2, 11],
      [891, 178, 3, 13], [892, 232, 3, 11], [889, 292, 2, 10]
    ];
    for (let i = 0; i < slots.length; i++) {
      const s = slots[i];
      rect(ctx, s[0], s[1], s[2], s[3], C.voidDeep);
      vline(ctx, s[0] - 1, s[1], s[1] + s[3], C.shadeDeep);
    }
  }

  /* ------------------------------------------------------------------------
     Shared Classical Architecture Helpers (Columns, Capitals, Bases, Reliefs)
     ------------------------------------------------------------------------ */

  function drawFlutedShaft(ctx, cx, yTop, yBot, baseWidth, profile, isShadowed) {
    const h = yBot - yTop;
    const pLen = profile.length;
    for (let y = yTop; y < yBot; y++) {
      const t = (y - yTop) / max(1, h);
      const entasis = t < 0.3 ? (0.91 + t * 0.3) : 1.0;
      const w = max(8, round(baseWidth * entasis));
      const x0 = round(cx - w * 0.5);
      const x1 = x0 + w - 1;

      dot(ctx, x0 - 1, y, C.outline);
      dot(ctx, x1 + 1, y, C.outline);

      const bounce = y > yBot - 18 ? 1 : 0;
      for (let i = 0; i < w; i++) {
        const px = x0 + i;
        const pi = min(pLen - 1, floor((i * pLen) / w));
        let idx = profile[pi];
        if (isShadowed) idx -= 1;
        if (bounce && i > w * 0.3 && i < w * 0.8 && mathHash(px, y) > 0.55) {
          idx += 1;
        }
        if (mathHash(px >> 1, y) > 0.968 && i > 1 && i < w - 2) {
          idx -= 2;
        }
        dot(ctx, px, y, strataColor(idx, px, y, 1.0));
      }
    }
  }

  function drawCorinthianCapital(ctx, cx, yTop, width, height, shadeBias) {
    const b = shadeBias || 0;
    const abW = width + 6;
    const ax0 = round(cx - abW * 0.5);
    const ax1 = ax0 + abW - 1;

    // Abacus molded top slab
    hline(ctx, ax0 - 1, ax1 + 1, yTop - 1, C.outline);
    for (let x = ax0; x <= ax1; x++) {
      const t = (x - ax0) / max(1, abW - 1);
      const topIdx = (t < 0.42 ? 11 : (t < 0.65 ? 9 : (t < 0.84 ? 6 : 3))) - b;
      const midIdx = (t < 0.38 ? 9 : (t < 0.62 ? 7 : (t < 0.82 ? 4 : 2))) - b;
      dot(ctx, x, yTop, RAMP[clampIdx(topIdx)]);
      dot(ctx, x, yTop + 1, RAMP[clampIdx(midIdx)]);
      dot(ctx, x, yTop + 2, RAMP[clampIdx(midIdx - 2)]);
    }
    dot(ctx, ax0 - 1, yTop, C.outline);
    dot(ctx, ax0 - 1, yTop + 1, C.outline);
    dot(ctx, ax1 + 1, yTop, C.outline);
    dot(ctx, ax1 + 1, yTop + 1, C.outline);

    // Flared bell body + curled volute spirals + sculpted two-tier acanthus leaves
    const bodyH = height - 4;
    for (let dy = 0; dy < bodyH; dy++) {
      const y = yTop + 3 + dy;
      const t = dy / max(1, bodyH - 1);
      const curW = round(abW - 2 - t * (abW - width - 1));
      const x0 = round(cx - curW * 0.5);
      const x1 = x0 + curW - 1;

      dot(ctx, x0 - 1, y, C.outline);
      dot(ctx, x1 + 1, y, C.outline);

      for (let x = x0; x <= x1; x++) {
        const u = (x - x0) / max(1, curW - 1);
        let idx = round(9.8 - u * 6.5) - b;

        if (dy < 6 && (x - x0 <= 4 || x1 - x <= 4)) {
          const isEye = (dy === 2 || dy === 3) && (x - x0 === 2 || x1 - x === 2);
          const isRim = (dy === 0 || dy === 1) && (x - x0 <= 3 || x1 - x <= 3);
          idx = isEye ? 0 : (isRim ? (u < 0.5 ? 11 - b : 7 - b) : (u < 0.5 ? 10 - b : 5 - b));
        } else {
          const tier = dy < bodyH * 0.52 ? 0 : 1;
          const phase = tier === 0 ? 0.5 : 0.0;
          const count = width >= 20 ? 5.0 : 4.0;
          const leafPos = (u * count + phase) % 1;
          const localDy = tier === 0 ? dy : dy - floor(bodyH * 0.52);
          const isCrest = localDy === 1 || localDy === 2;
          if (leafPos < 0.14 || leafPos > 0.88) {
            idx = 1; // crisp undercut leaf separation
          } else if (isCrest && leafPos > 0.25 && leafPos < 0.78) {
            idx += 2; // golden curled acanthus tip
          } else if (localDy === 3) {
            idx -= 2; // tucked shadow under tip
          }
        }
        dot(ctx, x, y, RAMP[clampIdx(idx)]);
      }
    }

    // Astragal neck collar ring
    const neckY = yTop + height - 2;
    const nw = width + 2;
    const nx0 = round(cx - nw * 0.5);
    hline(ctx, nx0 - 1, nx0 + nw, neckY, C.outline);
    for (let x = nx0; x < nx0 + nw; x++) {
      const u = (x - nx0) / max(1, nw - 1);
      dot(ctx, x, neckY, RAMP[clampIdx(round(10 - u * 6.5) - b)]);
      dot(ctx, x, neckY + 1, RAMP[clampIdx(round(5 - u * 3.5) - b)]);
    }
    dot(ctx, nx0 - 1, neckY + 1, C.outline);
    dot(ctx, nx0 + nw, neckY + 1, C.outline);
  }

  function drawAtticBase(ctx, cx, yTop, width, height, shadeBias) {
    const b = shadeBias || 0;
    for (let dy = 0; dy < height; dy++) {
      const y = yTop + dy;
      let w = width;
      let litShift = 0;
      if (dy <= 1) {
        w = width + 2;
        litShift = dy === 0 ? 1 : -1;
      } else if (dy <= 3) {
        w = width;
        litShift = -3;
      } else if (dy <= 5) {
        w = width + 4;
        litShift = dy === 4 ? 1 : -1;
      } else {
        w = width + 6;
        litShift = dy === 6 ? 1 : (dy === height - 1 ? -2 : 0);
      }
      const x0 = round(cx - w * 0.5);
      const x1 = x0 + w - 1;
      dot(ctx, x0 - 1, y, C.outline);
      dot(ctx, x1 + 1, y, C.outline);
      for (let x = x0; x <= x1; x++) {
        const u = (x - x0) / max(1, w - 1);
        dot(ctx, x, y, RAMP[clampIdx(round(9.5 - u * 6.5) + litShift - b)]);
      }
    }
    hline(ctx, round(cx - (width + 6) * 0.5) - 1, round(cx + (width + 6) * 0.5), yTop + height, C.outline);
  }

  function drawRosette(ctx, cx, cy, r, isDarkSide) {
    const ix = round(cx);
    const iy = round(cy);
    rect(ctx, ix - r, iy - r, r * 2 + 1, r * 2 + 1, C.cavity);
    for (let dy = -r; dy <= r; dy++) {
      for (let dx = -r; dx <= r; dx++) {
        const d2 = dx * dx + dy * dy;
        if (d2 > r * r + 1) continue;
        const d = sqrt(d2);
        if (d < 1.3) {
          dot(ctx, ix + dx, iy + dy, isDarkSide ? C.midDeep : C.goldRim);
        } else {
          const petal = cos(Math.atan2(dy, dx) * 6);
          if (petal > 0.15) {
            const lit = (dx <= 0 && dy <= 0);
            dot(ctx, ix + dx, iy + dy, isDarkSide ? (lit ? C.mid : C.shade) : (lit ? C.lit : C.mid));
          } else {
            dot(ctx, ix + dx, iy + dy, C.undercut);
          }
        }
      }
    }
  }

  // Sculpted Winged Victory (Nike) relief with clean vertical drapery folds & swept wings
  function drawWingedVictoryRelief(ctx, cx, yTop, yBot, sideSign, isRightWing) {
    const bias = isRightWing ? -2 : 0;
    // Recessed arched shell niche
    for (let y = yTop; y <= yBot; y++) {
      const archDy = y - (yTop + 14);
      const halfW = archDy < 0 ? round(sqrt(max(0, 196 - archDy * archDy))) : 15;
      hline(ctx, cx - halfW, cx + halfW, y, isRightWing ? C.cavity : C.cavitySoft);
      if (archDy < 0) {
        dot(ctx, cx - halfW - 1, y, C.shadeDeep);
        dot(ctx, cx + halfW + 1, y, C.trans);
      }
    }
    // Delicate shell flutes in arch hood
    for (let rIdx = -3; rIdx <= 3; rIdx++) {
      line1px(ctx, cx, yTop + 12, cx + rIdx * 4, yTop + 3, isRightWing ? C.nicheDark : C.shadeDeep);
    }

    const colSpec = RAMP[clampIdx(11 + bias)];
    const colHi = RAMP[clampIdx(10 + bias)];
    const colMid = RAMP[clampIdx(8 + bias)];
    const colSh = RAMP[clampIdx(5 + bias)];
    const colDk = RAMP[clampIdx(3 + bias)];

    // Carved stepped pedestal
    rect(ctx, cx - 7, yBot - 5, 15, 5, colDk);
    hline(ctx, cx - 7, cx + 7, yBot - 5, colHi);
    hline(ctx, cx - 8, cx + 8, yBot - 1, C.voidDeep);

    // Swept-up classical carved angel wings (drawn behind torso!)
    for (let side = -1; side <= 1; side += 2) {
      for (let i = 0; i < 11; i++) {
        const wyTop = yTop + 14 - floor(i * 0.45) + (i > 6 ? i - 6 : 0);
        const wyBot = yTop + 26 + floor(i * 0.65);
        const wx = cx + side * (3 + i);
        for (let y = wyTop; y <= wyBot; y++) {
          const isLead = y <= wyTop + 2;
          const isFeatherGap = ((y - wyTop) % 4 === 3) && i > 2;
          let c = side < 0 ? (isLead ? colSpec : colHi) : (isLead ? colMid : colSh);
          if (isFeatherGap) c = colDk;
          dot(ctx, wx, y, c);
        }
      }
    }

    // Flowing vertical chiton drapery (clean classical vertical folds, zero checkerboard!)
    const skirtTop = yTop + 25;
    const skirtBot = yBot - 5;
    for (let y = skirtTop; y < skirtBot; y++) {
      const t = (y - skirtTop) / max(1, skirtBot - skirtTop);
      const hw = round(3.2 + t * 2.8);
      for (let dx = -hw; dx <= hw; dx++) {
        let c;
        if (dx === -hw) c = colSpec;
        else if (dx === -hw + 1) c = colHi;
        else if (dx === -1 || dx === 2) c = colDk; // clean vertical pleat shadow
        else if (dx === 0) c = colMid;
        else if (dx === hw) c = colDk;
        else c = dx < 0 ? colHi : colSh;
        dot(ctx, cx + dx, y, c);
      }
      // Curved draped waist overfold (peplos)
      if (y === skirtTop + 8) {
        hline(ctx, cx - 4, cx + 4, y, colDk);
        hline(ctx, cx - 4, cx + 2, y - 1, colHi);
      }
    }

    // Torso, diagonal sash, shoulders & outstretched arm holding laurel wreath
    rect(ctx, cx - 3, yTop + 17, 7, 8, colMid);
    vline(ctx, cx - 3, yTop + 17, yTop + 25, colHi);
    vline(ctx, cx + 3, yTop + 17, yTop + 25, colSh);
    line1px(ctx, cx - 2, yTop + 18, cx + 2, yTop + 24, colDk); // sash crease
    // Outstretched sculpted arm
    line1px(ctx, cx + sideSign * 3, yTop + 18, cx + sideSign * 8, yTop + 13, colHi);
    dot(ctx, cx + sideSign * 9, yTop + 12, colSpec); // small wreath glint

    // Sculpted head & subtle crown hair contour
    rect(ctx, cx - 2, yTop + 11, 4, 5, colMid);
    dot(ctx, cx - 2, yTop + 11, colSpec);
    dot(ctx, cx - 1, yTop + 10, colHi);
    dot(ctx, cx, yTop + 10, colMid);
    dot(ctx, cx + 2, yTop + 14, colDk);
  }

  // Crisp sculpted Nabataean eagle perched firmly on angled raking cornice peak
  function drawNabataeanEagle(ctx, cx, yCorniceTop, facingDir, isRightWing) {
    const b = isRightWing ? -2 : 0;
    const spec = RAMP[clampIdx(11 + b)];
    const hi = RAMP[clampIdx(10 + b)];
    const mid = RAMP[clampIdx(8 + b)];
    const sh = RAMP[clampIdx(4 + b)];
    const dk = RAMP[clampIdx(2 + b)];

    // Solid acroterion plinth rooted 3px deep onto sloping cornice top (ZERO floating gap!)
    const py = yCorniceTop;
    rect(ctx, cx - 7, py - 4, 15, 7, mid);
    hline(ctx, cx - 7, cx + 7, py - 4, spec);
    hline(ctx, cx - 7, cx + 7, py - 3, hi);
    vline(ctx, cx - 8, py - 4, py + 2, C.outline);
    vline(ctx, cx + 8, py - 4, py + 2, C.outline);
    hline(ctx, cx - 7, cx + 7, py + 2, C.outline);

    // Classic proud heraldic eagle silhouette: fanned tail, broad folded shoulders, hooked head
    const rows = [
      // [yOff, left, right, style]  (0 = base resting on plinth)
      [-5, -3, 3, 0],   // claws & fanned tail base
      [-6, -4, 4, 0],
      [-7, -5, 5, 1],   // lower chest & wing tips
      [-8, -6, 6, 1],
      [-9, -7, 7, 1],
      [-10, -8, 8, 2],  // bold rounded wing shoulders
      [-11, -9, 9, 2],
      [-12, -9, 9, 2],
      [-13, -8, 8, 2],
      [-14, -7, 7, 1],
      [-15, -5, 5, 0],  // eagle neck ruff
      [-16, -2, 2, 0]
    ];
    for (let i = 0; i < rows.length; i++) {
      const r = rows[i];
      const ry = py + r[0];
      const lx = cx + r[1];
      const rx = cx + r[2];
      dot(ctx, lx - 1, ry, C.outline);
      dot(ctx, rx + 1, ry, C.outline);
      for (let x = lx; x <= rx; x++) {
        const u = (x - lx) / max(1, rx - lx);
        let col = u < 0.32 ? hi : (u < 0.65 ? mid : sh);
        if (x === lx && u < 0.2) col = spec;
        if (r[3] === 2 && (x === cx - 3 || x === cx + 3)) col = dk; // folded wing crease!
        if (r[3] === 1 && (abs(x - cx) === 5)) col = dk;
        dot(ctx, x, ry, col);
      }
    }
    // Sculpted proud eagle head & hooked beak looking inward toward Tholos
    const hx = cx + facingDir;
    rect(ctx, hx - 2, py - 20, 4, 4, hi);
    dot(ctx, hx - 2, py - 20, spec);
    dot(ctx, hx + facingDir * 2, py - 19, spec); // hooked beak tip
    dot(ctx, hx + facingDir * 3, py - 18, C.outline);
    dot(ctx, hx + facingDir, py - 19, C.outline); // eye notch
    hline(ctx, hx - 2, hx + 2, py - 21, C.outline);
  }

  /* ------------------------------------------------------------------------
     Layer 1: Upper Level Left & Right Broken Pediments (y=156..294)
     ------------------------------------------------------------------------ */

  function drawBrokenPedimentWing(ctx, x0, x1, isRight) {
    const b = isRight ? -2 : 0;
    const outerColX = isRight ? 866 : 414;
    const midColX = isRight ? 792 : 488;
    const innerColX = isRight ? 747 : 533;
    const bayDir = isRight ? -1 : 1;

    // 1. Solid back wall masonry of the recessed pavilion (y=192..292)
    for (let y = 192; y < 292; y++) {
      for (let x = x0 + 2; x <= x1 - 2; x++) {
        const u = isRight ? (x1 - x) / (x1 - x0) : (x - x0) / (x1 - x0);
        let idx = (u > 0.68 ? 3 : 6) + b;
        if (y < 208) idx -= 2;
        dot(ctx, x, y, strataColor(idx, x, y, 1.0));
      }
    }

    // 2. Sculpted vertical side return edge facing outward/inward
    const outSideX = isRight ? x1 - 8 : x0;
    rect(ctx, outSideX, 178, 8, 114, isRight ? C.shadeDeep : C.lit);
    vline(ctx, isRight ? x1 : x0, 174, 292, C.outline);
    if (isRight) {
      vline(ctx, x1 - 1, 176, 292, C.undercut);
      vline(ctx, x1 - 2, 176, 292, C.shadeDeep);
    } else {
      vline(ctx, x0 + 1, 176, 292, C.spec);
      vline(ctx, x0 + 2, 176, 292, C.goldRim);
    }

    // 3. Recessed shadow bays & sculpted classical reliefs
    const outerBayCx = isRight ? 829 : 451;
    drawWingedVictoryRelief(ctx, outerBayCx, 214, 276, bayDir, isRight);
    drawRosette(ctx, outerBayCx, 205, 4, isRight);

    // Foreshortened inner angled bay with arched shell hood & sculpted draped relief
    const innerBayX0 = isRight ? 756 : 500;
    const innerBayX1 = isRight ? 781 : 525;
    const innerCx = floor((innerBayX0 + innerBayX1) * 0.5);
    rect(ctx, innerBayX0, 202, innerBayX1 - innerBayX0 + 1, 88, C.cavity);
    // Arched recessed niche hood framing sculpted classical figure
    for (let y = 222; y < 276; y++) {
      const ady = y - 231;
      const hw = ady < 0 ? round(sqrt(max(0, 81 - ady * ady))) : 9;
      hline(ctx, innerCx - hw, innerCx + hw, y, isRight ? C.cavitySoft : C.nicheDark);
      if (ady < 0) {
        dot(ctx, innerCx - hw - 1, y, isRight ? C.nicheDark : C.shadeDeep);
        dot(ctx, innerCx + hw + 1, y, isRight ? C.shadeDeep : C.trans);
      }
    }
    drawRosette(ctx, innerCx, 214, 3, true);
    // Sculpted draped classical figure (flared chiton folds, beveled shoulders, raised arm)
    const rcSpec = isRight ? C.mid : C.goldRim;
    const rcHi = isRight ? C.midDeep : C.warm;
    const rcMid = isRight ? C.shade : C.mid;
    const rcSh = isRight ? C.undercut : C.shadeDeep;
    // Molded pedestal grounded cleanly inside niche
    rect(ctx, innerCx - 6, 271, 13, 4, rcSh);
    hline(ctx, innerCx - 6, innerCx + 6, 271, rcSpec);
    // Flared pleated chiton skirt
    for (let y = 247; y < 271; y++) {
      const t = (y - 247) / 24;
      const hw = round(2.8 + t * 2.2);
      for (let dx = -hw; dx <= hw; dx++) {
        let col = rcMid;
        if (dx === -hw) col = rcSpec;
        else if (dx === -hw + 1) col = rcHi;
        else if (dx === 0) col = rcSh;
        else if (dx === hw) col = rcSh;
        else if (dx > 0) col = rcSh;
        dot(ctx, innerCx + dx, y, col);
      }
    }
    // Rounded sculpted shoulders, draped torso, waist sash & raised forearm
    hline(ctx, innerCx - 3, innerCx + 3, 240, rcHi);
    rect(ctx, innerCx - 4, 241, 9, 6, rcMid);
    vline(ctx, innerCx - 4, 241, 246, rcSpec);
    vline(ctx, innerCx + 4, 241, 246, rcSh);
    hline(ctx, innerCx - 3, innerCx + 3, 247, rcSh);
    thickLimb(ctx, innerCx + bayDir * 4, 242, innerCx + bayDir * 6, 236, 2, 1, rcHi, rcSh);
    // Sculpted head & subtle crown hair contour
    rect(ctx, innerCx - 2, 234, 4, 5, rcHi);
    dot(ctx, innerCx - 2, 234, rcSpec);
    dot(ctx, innerCx + 1, 237, rcSh);

    // Soft solid cast shadows from engaged columns onto back wall
    for (let cIdx = 0; cIdx < 2; cIdx++) {
      const cx = cIdx === 0 ? outerColX : midColX;
      rect(ctx, cx + 8, 206, 9, 84, C.voidDeep);
    }

    // 4. Engaged fluted Corinthian columns & corner pilasters
    const antX = isRight ? x1 - 12 : x0 + 3;
    rect(ctx, antX, 204, 9, 86, isRight ? C.shade : C.warm);
    vline(ctx, antX, 204, 290, isRight ? C.shadeSoft : C.spec);
    vline(ctx, antX + 8, 204, 290, C.outline);

    drawFlutedShaft(ctx, outerColX, 220, 282, 16, FLUTE_16, isRight);
    drawCorinthianCapital(ctx, outerColX, 205, 16, 15, isRight ? 2 : 0);
    drawAtticBase(ctx, outerColX, 282, 16, 8, isRight ? 2 : 0);

    drawFlutedShaft(ctx, midColX, 220, 282, 16, FLUTE_16, isRight);
    drawCorinthianCapital(ctx, midColX, 205, 16, 15, isRight ? 2 : 0);
    drawAtticBase(ctx, midColX, 282, 16, 8, isRight ? 2 : 0);

    drawFlutedShaft(ctx, innerColX, 222, 282, 12, FLUTE_12, true);
    drawCorinthianCapital(ctx, innerColX, 209, 12, 13, isRight ? 2 : 1);
    drawAtticBase(ctx, innerColX, 282, 12, 8, isRight ? 2 : 1);

    // 5. Horizontal Upper Entablature & Dentil band beneath broken pediment slope
    for (let y = 196; y < 208; y++) {
      for (let x = x0; x <= x1; x++) {
        let idx = (y < 200 ? 10 : (y < 204 ? 8 : 5)) + b;
        if (isRight && x > x1 - 10) idx -= 2;
        if (y === 202 && ((x & 3) < 2)) idx = 1;
        dot(ctx, x, y, RAMP[clampIdx(idx)]);
      }
    }
    hline(ctx, x0, x1, 195, C.outline);
    hline(ctx, x0, x1, 207, C.cavity);

    // 6. Iconic Broken Pediment — Slanted Raking Cornice sloping UP toward outer edge
    const xOuter = isRight ? x1 : x0;
    const xInner = isRight ? x0 : x1;
    const yOuter = 160;
    const yInner = 196;

    const wedge = [
      [xOuter, yOuter + 10],
      [xInner, yInner],
      [xOuter, yInner]
    ];
    fillPoly(ctx, wedge, isRight ? C.undercut : C.shadeDeep);
    drawRosette(ctx, isRight ? x1 - 24 : x0 + 24, 187, 5, isRight);

    for (let x = x0; x <= x1; x++) {
      const t = isRight ? (x - x0) / (x1 - x0) : (x1 - x) / (x1 - x0);
      const yTop = round(yInner - t * (yInner - yOuter));
      dot(ctx, x, yTop - 1, C.outline);
      for (let dy = 0; dy < 11; dy++) {
        const yy = yTop + dy;
        let idx;
        if (dy === 0) idx = (isRight ? 9 : 11);
        else if (dy <= 2) idx = (isRight ? 8 : 10);
        else if (dy === 3) idx = (isRight ? 5 : 8);
        else if (dy <= 5) idx = (isRight ? 7 : 9);
        else if (dy === 6 && ((x & 3) < 2)) idx = 1;
        else if (dy === 6) idx = (isRight ? 6 : 8);
        else if (dy <= 8) idx = (isRight ? 4 : 6);
        else idx = 2;
        dot(ctx, x, yy, strataColor(idx, x, yy, 0.7));
      }
      dot(ctx, x, yTop + 11, C.outline);
    }
    vline(ctx, x0 - 1, yOuter - 1, yOuter + 12, C.outline);
    vline(ctx, x1 + 1, yOuter - 1, yOuter + 12, C.outline);

    // 7. Crowning Sculpted Nabataean Eagle seated solidly onto the raking cornice slope!
    const eagleX = isRight ? 872 : 408;
    const tEagle = isRight ? (eagleX - x0) / (x1 - x0) : (x1 - eagleX) / (x1 - x0);
    const yEagleSeat = round(yInner - tEagle * (yInner - yOuter)) + 1;
    drawNabataeanEagle(ctx, eagleX, yEagleSeat, isRight ? -1 : 1, isRight);

    // Small classical palmette / flame acroterion perched solidly at inner tip
    const acX = isRight ? x0 + 6 : x1 - 6;
    rect(ctx, acX - 4, yInner - 10, 8, 12, isRight ? C.shade : C.mid);
    rect(ctx, acX - 2, yInner - 14, 4, 4, isRight ? C.trans : C.lit);
    dot(ctx, acX - 1, yInner - 16, isRight ? C.mid : C.spec);
    dot(ctx, acX, yInner - 16, isRight ? C.mid : C.spec);
    vline(ctx, acX - 5, yInner - 10, yInner, C.outline);
    vline(ctx, acX + 5, yInner - 10, yInner, C.outline);
  }

  /* ------------------------------------------------------------------------
     Layer 2: Top Level Center — Urn, Ribbed Cone & Tholos Drum (y=114..294)
     ------------------------------------------------------------------------ */

  function drawNabataeanUrn(ctx, cx, yTop) {
    const rows = [
      // Finial knob (y=114..120)
      [1, 1], [2, 1], [3, 1], [3, 1], [2, 2], [2, 2],
      // Flared lotus rim (y=120..124)
      [5, 1], [7, 1], [6, 2], [4, 2],
      // Narrow neck (y=124..128)
      [3, 2], [4, 2], [5, 1], [7, 1],
      // Bulbous amphora body (y=128..146)
      [9, 0], [10, 0], [11, 0], [12, 0], [12, 0], [12, 0],
      [12, 0], [11, 0], [11, 0], [10, 0], [9, 0], [8, 0],
      [6, 2], [5, 2], [4, 2], [5, 2],
      // Fluted stem & stepped pedestal base (y=144..158)
      [6, 1], [8, 1], [8, 2], [6, 2], [7, 1], [9, 1],
      [10, 1], [10, 2], [11, 1], [11, 2], [12, 1], [12, 2],
      [13, 1], [13, 2]
    ];

    for (let dy = 0; dy < rows.length; dy++) {
      const y = yTop + dy;
      const hw = rows[dy][0];
      const mode = rows[dy][1];
      dot(ctx, cx - hw - 1, y, C.outline);
      dot(ctx, cx + hw + 1, y, C.outline);
      for (let dx = -hw; dx <= hw; dx++) {
        const u = dx / max(1, hw);
        let idx;
        if (u < -0.4) idx = 11;
        else if (u < -0.05) idx = 10;
        else if (u < 0.2) idx = 8;
        else if (u < 0.48) idx = 5;
        else if (u < 0.74) idx = 3;
        else idx = 2;

        if (mode === 1) idx += 1;
        if (mode === 2) idx -= 1;

        if (dy >= 14 && dy <= 25 && (abs(dx) === 4 || abs(dx) === 8)) {
          idx -= 1;
        }
        // Subtle weathered Bedouin rifle pockmarks
        if ((dy === 19 && dx === 1) || (dy === 21 && dx === -3) || (dy === 18 && dx === 5)) {
          idx = 1;
        }
        dot(ctx, cx + dx, y, RAMP[clampIdx(idx)]);
      }
    }
    hline(ctx, cx - 2, cx + 2, yTop - 1, C.outline);
    hline(ctx, cx - 14, cx + 14, yTop + rows.length, C.outline);
  }

  function drawTholosRoof(ctx, cx, yTop, yBot) {
    const h = yBot - yTop;
    for (let dy = 0; dy <= h; dy++) {
      const y = yTop + dy;
      const t = dy / h;
      const curved = t * 0.42 + t * t * 0.58;
      const hw = round(12 + curved * 55);

      dot(ctx, cx - hw - 1, y, C.outline);
      dot(ctx, cx + hw + 1, y, C.outline);

      const isRim = dy >= h - 6;
      const isUnder = dy >= h - 2;

      for (let dx = -hw; dx <= hw; dx++) {
        const u = dx / max(1, hw);
        let idx = round(8.5 - u * 4.8);

        if (isUnder) {
          idx = ((dx + 64) & 3) < 2 ? 1 : 3;
        } else if (isRim) {
          idx = (dy === h - 6 ? 10 : (dy === h - 5 ? 11 : 7)) - round(max(0, u) * 3.8);
        } else {
          const ribPhase = (u * 4.5 + 4.5) % 1;
          if (ribPhase < 0.16) idx += 2;
          else if (ribPhase > 0.72) idx -= 2;
          if (u < -0.58) idx += 1;
        }
        dot(ctx, cx + dx, y, strataColor(idx, cx + dx, y, 0.5));
      }
    }
    for (let dx = -68; dx <= 68; dx++) {
      const sag = round(powCurve(dx / 68) * 3);
      dot(ctx, cx + dx, yBot + 1 + sag, C.outline);
      dot(ctx, cx + dx, yBot + 2 + sag, C.cavity);
    }
  }

  function drawIsisTycheRelief(ctx, cx, yTop, yBot) {
    // Classic carved Isis-Tyche standing inside the central Tholos bay
    rect(ctx, cx - 10, yTop, 20, yBot - yTop, C.cavitySoft);
    vline(ctx, cx - 10, yTop, yBot - 1, C.shadeDeep);

    // Pedestal
    rect(ctx, cx - 6, yBot - 5, 12, 5, C.shade);
    hline(ctx, cx - 6, cx + 5, yBot - 5, C.lit);

    // Clean vertical classical drapery folds (zero checkerboard!)
    const robeTop = yTop + 21;
    const robeBot = yBot - 5;
    for (let y = robeTop; y < robeBot; y++) {
      const t = (y - robeTop) / max(1, robeBot - robeTop);
      const hw = round(3.4 + t * 2.3);
      for (let dx = -hw; dx <= hw; dx++) {
        let col = C.mid;
        if (dx === -hw) col = C.spec;
        else if (dx === -hw + 1) col = C.lit;
        else if (dx === -1 || dx === 2) col = C.shadeDeep;
        else if (dx === 0) col = C.warm;
        else if (dx === hw) col = C.undercut;
        else if (dx > 0) col = C.shade;
        dot(ctx, cx + dx, y, col);
      }
      if (y === robeTop + 8) {
        hline(ctx, cx - 4, cx + 4, y, C.shadeDeep);
        hline(ctx, cx - 4, cx + 2, y - 1, C.goldRim);
      }
    }
    // Torso, diagonal sash, raised arm holding cornucopia & lowered sistrum arm
    rect(ctx, cx - 3, yTop + 13, 6, 9, C.midLit);
    vline(ctx, cx - 3, yTop + 13, yTop + 21, C.goldRim);
    vline(ctx, cx + 2, yTop + 13, yTop + 21, C.shade);
    line1px(ctx, cx - 3, yTop + 14, cx - 6, yTop + 9, C.lit);
    line1px(ctx, cx + 3, yTop + 15, cx + 5, yTop + 20, C.mid);
    dot(ctx, cx - 7, yTop + 8, C.spec);
    dot(ctx, cx - 6, yTop + 7, C.goldRim);

    // Head & iconic Isis solar-disc/horns crown
    rect(ctx, cx - 2, yTop + 8, 4, 5, C.warm);
    dot(ctx, cx - 2, yTop + 8, C.spec);
    dot(ctx, cx, yTop + 5, C.goldRim);
    dot(ctx, cx - 1, yTop + 6, C.lit);
    dot(ctx, cx + 1, yTop + 6, C.mid);
    dot(ctx, cx - 2, yTop + 5, C.spec);
    dot(ctx, cx + 2, yTop + 5, C.mid);
  }

  function drawTholosDrum(ctx, cx, yTop, yBot) {
    const rx = 58;
    for (let y = yTop; y <= yBot; y++) {
      for (let dx = -rx; dx <= rx; dx++) {
        const u = dx / rx;
        const curve = round(powCurve(u) * 3);
        const yy = y + curve;
        let idx = round(5.5 - u * 3.8);
        if (y < yTop + 22) idx -= 2;
        dot(ctx, cx + dx, yy, strataColor(idx, cx + dx, yy, 0.9));
      }
    }

    // Curved entablature & rosette frieze wrapping the drum top
    for (let dx = -rx - 2; dx <= rx + 2; dx++) {
      const u = dx / (rx + 2);
      const curve = round(powCurve(u) * 3);
      for (let dy = 0; dy < 16; dy++) {
        const yy = yTop + dy + curve;
        let idx = round(8.5 - u * 4.5);
        if (dy < 3) idx -= 2;
        else if (dy === 4 || dy === 5) idx += 1;
        else if (dy === 6 && ((dx + 70) & 3) < 2) idx = 1;
        else if (dy >= 9 && dy <= 12) {
          idx = (((dx + 70) % 10) < 3 && (dy === 10 || dy === 11)) ? idx + 2 : idx - 2;
        } else if (dy === 15) idx = 1;
        dot(ctx, cx + dx, yy, RAMP[clampIdx(idx)]);
      }
      dot(ctx, cx + dx, yTop + 16 + curve, C.cavity);
    }

    drawIsisTycheRelief(ctx, cx, yTop + 20, yBot - 6);

    // Sculpted flanking draped dancer niches with arched hoods & flared chiton folds
    const sideNiches = [
      [cx - 35, false, -1],
      [cx + 35, true, 1]
    ];
    for (let i = 0; i < sideNiches.length; i++) {
      const snx = sideNiches[i][0];
      const dark = sideNiches[i][1];
      const armDir = sideNiches[i][2];
      const spec = dark ? C.mid : C.spec;
      const hi = dark ? C.midDeep : C.goldRim;
      const mid = dark ? C.shade : C.mid;
      const sh = dark ? C.undercut : C.shadeDeep;
      const pedY = yBot - 13;

      // Arched recessed niche opening (smooth rounded top hood)
      for (let y = yTop + 22; y <= yBot - 9; y++) {
        const ady = y - (yTop + 29);
        const hw = ady < 0 ? round(sqrt(max(0, 49 - ady * ady))) : 7;
        hline(ctx, snx - hw, snx + hw, y, C.cavity);
        if (ady < 0) {
          dot(ctx, snx - hw - 1, y, dark ? C.nicheDark : C.shadeDeep);
          dot(ctx, snx + hw + 1, y, dark ? C.shadeDeep : C.trans);
        }
      }
      // Subtle sculpted veil/shell curve under arch
      hline(ctx, snx - 4, snx + 4, yTop + 24, dark ? C.nicheDark : C.shadeDeep);
      // Molded pedestal grounded cleanly
      rect(ctx, snx - 5, pedY, 11, 4, sh);
      hline(ctx, snx - 5, snx + 5, pedY, spec);
      // Flared pleated chiton skirt (grounded flush on pedestal!)
      const skTop = yTop + 47;
      for (let y = skTop; y < pedY; y++) {
        const t = (y - skTop) / max(1, pedY - skTop);
        const hw = round(2.5 + t * 2.5);
        for (let dx = -hw; dx <= hw; dx++) {
          let col = mid;
          if (dx === -hw) col = spec;
          else if (dx === -hw + 1) col = hi;
          else if (dx === -1 || dx === 2) col = sh;
          else if (dx > 0) col = sh;
          dot(ctx, snx + dx, y, col);
        }
      }
      // Rounded draped shoulders, waist sash & raised curved dancing arm
      hline(ctx, snx - 3, snx + 3, yTop + 40, hi);
      rect(ctx, snx - 4, yTop + 41, 9, 6, mid);
      vline(ctx, snx - 4, yTop + 41, yTop + 46, spec);
      vline(ctx, snx + 4, yTop + 41, yTop + 46, sh);
      hline(ctx, snx - 3, snx + 3, yTop + 46, sh);
      // Flowing scarf arc & raised sculpted arm
      thickLimb(ctx, snx + armDir * 3, yTop + 42, snx + armDir * 6, yTop + 35, 2, 1, spec, sh);
      line1px(ctx, snx + armDir * 6, yTop + 35, snx + armDir * 5, yTop + 49, hi);
      // Head & classic headdress bun
      rect(ctx, snx - 2, yTop + 34, 4, 5, hi);
      dot(ctx, snx - 2, yTop + 34, spec);
      dot(ctx, snx - armDir, yTop + 33, hi);
      dot(ctx, snx + 1, yTop + 37, sh);
    }

    const tholosCols = [
      [cx - 52, 12, FLUTE_12, false, 1],
      [cx - 20, 14, FLUTE_14, false, 2],
      [cx + 20, 14, FLUTE_14, true, 2],
      [cx + 52, 12, FLUTE_12, true, 1]
    ];
    for (let i = 0; i < tholosCols.length; i++) {
      const col = tholosCols[i];
      rect(ctx, col[0] + round(col[1] * 0.45), yTop + 18, 6, yBot - yTop - 22, C.voidDeep);
    }
    for (let i = 0; i < tholosCols.length; i++) {
      const tc = tholosCols[i];
      drawFlutedShaft(ctx, tc[0], yTop + 28 + tc[4], yBot - 7 + tc[4], tc[1], tc[2], tc[3]);
      drawCorinthianCapital(ctx, tc[0], yTop + 16 + tc[4], tc[1], 13, tc[3] ? 2 : 0);
      drawAtticBase(ctx, tc[0], yBot - 7 + tc[4], tc[1], 7, tc[3] ? 2 : 0);
    }

    for (let dx = -rx - 4; dx <= rx + 4; dx++) {
      const u = dx / (rx + 4);
      const curve = round(powCurve(u) * 2);
      for (let dy = 0; dy < 7; dy++) {
        let idx = round(9 - u * 4.5) + (dy === 0 ? 1 : (dy >= 5 ? -2 : 0));
        dot(ctx, cx + dx, yBot + dy + curve, RAMP[clampIdx(idx)]);
      }
      dot(ctx, cx + dx, yBot + 7 + curve, C.outline);
    }
    vline(ctx, cx - rx - 1, yTop, yBot + 6, C.outline);
    vline(ctx, cx + rx + 1, yTop, yBot + 6, C.outline);
  }

  /* ------------------------------------------------------------------------
     Layer 3: Middle Frieze & Main Entablature (x=390..890, y=290..332)
     ------------------------------------------------------------------------ */

  function drawMiddleEntablature(ctx) {
    const x0 = 390;
    const x1 = 890;

    rect(ctx, x1 + 1, 292, 6, 40, C.undercut);
    vline(ctx, x1 + 7, 292, 332, C.outline);
    rect(ctx, x0 - 4, 292, 4, 40, C.lit);
    vline(ctx, x0 - 5, 292, 332, C.outline);

    hline(ctx, x0 - 4, x1 + 6, 289, C.outline);
    for (let x = x0 - 4; x <= x1 + 6; x++) {
      const rightSh = x > 740 ? -2 : (x > 640 ? -1 : 0);
      dot(ctx, x, 290, RAMP[clampIdx(11 + rightSh)]);
      dot(ctx, x, 291, RAMP[clampIdx(10 + rightSh)]);
      dot(ctx, x, 292, RAMP[clampIdx(9 + rightSh)]);
      dot(ctx, x, 293, RAMP[clampIdx(6 + rightSh)]);
    }

    for (let y = 294; y < 300; y++) {
      for (let x = x0 - 3; x <= x1 + 5; x++) {
        const overWing = (x < 546 || x > 734);
        const rightSh = x > 760 ? -2 : (x > 630 ? -1 : 0);
        let idx = (y < 296 ? 10 : (y < 298 ? 8 : 5)) + rightSh;
        if (!overWing) idx -= 1;
        dot(ctx, x, y, strataColor(idx, x, y, 0.7));
      }
    }
    hline(ctx, x0 - 2, x1 + 4, 299, C.undercut);

    // 4px Dentil tooth band
    for (let x = x0; x <= x1; x++) {
      const rightSh = x > 760 ? -2 : (x > 640 ? -1 : 0);
      const isTooth = (x & 3) < 2;
      for (let y = 300; y < 305; y++) {
        if (isTooth) {
          dot(ctx, x, y, RAMP[clampIdx((y === 300 ? 10 : (y === 304 ? 6 : 8)) + rightSh)]);
        } else {
          dot(ctx, x, y, y === 300 ? C.voidDeep : C.cavity);
        }
      }
    }

    for (let x = x0; x <= x1; x++) {
      const rightSh = x > 760 ? -2 : (x > 640 ? -1 : 0);
      dot(ctx, x, 305, RAMP[clampIdx(6 + rightSh)]);
      dot(ctx, x, 306, RAMP[clampIdx(4 + rightSh)]);
      dot(ctx, x, 307, C.cavity);
    }

    // Sculptural frieze: clean rosette-and-garland wings terminating OUTSIDE central pediment!
    for (let y = 308; y < 324; y++) {
      for (let x = x0; x <= x1; x++) {
        const rightSh = x > 760 ? -2 : (x > 640 ? -1 : 0);
        let idx = ((y === 308 || y === 323) ? 3 : 6) + rightSh;
        // Behind central pediment (x=526..754): recessed plain ashlar frieze course (zero sliced loops!)
        if (x >= 526 && x <= 754) {
          idx -= 1;
          if ((x - 526) % 28 === 0) idx -= 1;
        }
        dot(ctx, x, y, strataColor(idx, x, y, 0.9));
      }
    }
    // Molded vertical framing stops flanking the central pediment zone
    const friezeStops = [522, 525, 755, 758];
    for (let i = 0; i < friezeStops.length; i++) {
      const fx = friezeStops[i];
      vline(ctx, fx, 308, 323, i < 2 ? C.lit : C.shade);
      vline(ctx, fx + 1, 308, 323, C.undercut);
    }

    // Left wing (408..516) & Right wing (764..872): symmetric complete rosettes & unbroken garlands
    const wingStarts = [410, 780];
    for (let w = 0; w < 2; w++) {
      const isRight = w === 1;
      const sx = wingStarts[w];
      for (let i = 0; i < 4; i++) {
        const rx = sx + i * 30;
        drawRosette(ctx, rx, 316, 4, isRight);
        if (i < 3) {
          const gx0 = rx + 6;
          const gx1 = rx + 24;
          for (let gx = gx0; gx <= gx1; gx++) {
            const u = (gx - (gx0 + 9)) / 9;
            const gy = 320 - round(u * u * 5);
            dot(ctx, gx, gy, isRight ? C.midDeep : C.lit);
            dot(ctx, gx, gy + 1, isRight ? C.shadeDeep : C.trans);
            if ((gx & 3) === 0) dot(ctx, gx, gy - 1, isRight ? C.mid : C.spec);
          }
          const vcx = rx + 15;
          rect(ctx, vcx - 1, 312, 3, 4, isRight ? C.midDeep : C.warm);
          dot(ctx, vcx, 311, isRight ? C.mid : C.spec);
        }
      }
    }

    // Stepped 3-fascia architrave
    for (let y = 324; y < 332; y++) {
      for (let x = x0; x <= x1; x++) {
        const rightSh = x > 760 ? -2 : (x > 640 ? -1 : 0);
        let idx;
        if (y === 324) idx = 9;
        else if (y === 325) idx = 8;
        else if (y === 326) idx = 5;
        else if (y === 327) idx = 8;
        else if (y === 328) idx = 7;
        else if (y === 329) idx = 4;
        else if (y === 330) idx = 6;
        else idx = 2;
        dot(ctx, x, y, strataColor(idx + rightSh, x, y, 0.8));
      }
    }
    hline(ctx, x0 - 1, x1 + 1, 332, C.outline);
  }

  /* ------------------------------------------------------------------------
     Layer 4: Lower Level — Portico Recess, Sculpted Side Reliefs & Main Portal
     ------------------------------------------------------------------------ */

  // Classical sculpted high-relief of Dioscuri (Castor / Pollux) with muscular horse
  function drawHorseAndRiderRelief(ctx, cx, yTop, yBot, faceDir, isRightBay) {
    const x0 = cx - 22;
    const x1 = cx + 22;
    rect(ctx, x0, yTop, 45, yBot - yTop, isRightBay ? C.cavity : C.cavitySoft);
    // Molded relief surround
    hline(ctx, x0 - 1, x1 + 1, yTop - 1, isRightBay ? C.shade : C.trans);
    hline(ctx, x0 - 1, x1 + 1, yBot, isRightBay ? C.midDeep : C.lit);
    vline(ctx, x0 - 1, yTop, yBot, isRightBay ? C.undercut : C.midDeep);
    vline(ctx, x1 + 1, yTop, yBot, isRightBay ? C.midDeep : C.shadeDeep);

    for (let y = yTop + 2; y < yBot - 2; y++) {
      for (let x = x0 + 2; x < x1 - 1; x++) {
        if (mathHash(x >> 1, y) > 0.8) {
          dot(ctx, x, y, isRightBay ? C.cavitySoft : C.nicheDark);
        }
      }
    }

    const spec = isRightBay ? C.midLit : C.spec;
    const hi = isRightBay ? C.mid : C.goldRim;
    const mid = isRightBay ? C.trans : C.midLit;
    const midDk = isRightBay ? C.shade : C.mid;
    const sh = isRightBay ? C.undercut : C.shadeDeep;
    const groundY = yBot - 7;

    // Ground ledge plinth supporting relief figures
    rect(ctx, x0 + 2, groundY, 41, 5, midDk);
    hline(ctx, x0 + 2, x1 - 2, groundY, spec);
    hline(ctx, x0 + 2, x1 - 2, groundY + 4, sh);

    // Heroic noble horse profile facing toward center portal (classical proportions!)
    const hcx = cx + faceDir * 6;
    const hy = groundY - 26;

    // Swept flowing carved tail (2px arching root tapering to curling tip!)
    thickLimb(ctx, hcx - faceDir * 9, hy + 4, hcx - faceDir * 13, hy + 11, 3, 2, mid, sh);
    thickLimb(ctx, hcx - faceDir * 13, hy + 11, hcx - faceDir * 12, hy + 19, 2, 1, midDk, sh);

    // Back-side far legs drawn first in darker relief tone
    // Far hind leg (muscular gaskin -> hock -> cannon -> hoof)
    thickLimb(ctx, hcx - faceDir * 4, hy + 11, hcx - faceDir * 6, hy + 18, 3, 2, midDk, sh);
    thickLimb(ctx, hcx - faceDir * 6, hy + 18, hcx - faceDir * 4, groundY - 1, 2, 1, midDk, sh);
    rect(ctx, hcx - faceDir * 4 - 1, groundY - 2, 3, 2, sh);
    // Far planted foreleg
    thickLimb(ctx, hcx + faceDir * 4, hy + 11, hcx + faceDir * 5, groundY - 1, 3, 2, midDk, sh);
    rect(ctx, hcx + faceDir * 5 - 1, groundY - 2, 3, 2, sh);

    // Rounded sculpted barrel torso: muscular croup/rump, tapered belly, broad chest
    for (let dx = -10; dx <= 10; dx++) {
      const lx = dx * faceDir; // -10 rump -> +10 chest
      let topOff = 1;
      let botOff = 11;
      if (lx < -6) {
        topOff = 0 + (lx < -8 ? 2 : 0);
        botOff = 10 - (lx < -8 ? 2 : 0);
      } else if (lx < -1) {
        topOff = 1; // croup crest
        botOff = 12;
      } else if (lx < 4) {
        topOff = 2; // subtle saddle back dip
        botOff = 11;
      } else {
        topOff = 0; // proud withers/chest
        botOff = lx > 8 ? 8 : 11;
      }
      for (let dy = topOff; dy <= botOff; dy++) {
        let c = mid;
        if (dy === topOff) c = spec;
        else if (dy <= topOff + 2) c = hi;
        else if (dy >= botOff - 1) c = sh;
        else if (dy >= botOff - 3) c = midDk;
        dot(ctx, hcx + dx, hy + dy, c);
      }
    }

    // Thick arched stallion crest neck sweeping seamlessly from withers/chest
    for (let i = 0; i <= 10; i++) {
      const nx = hcx + faceDir * (5 + round(i * 0.36));
      const ny = hy + 3 - i;
      const w = i < 4 ? 7 : (i < 8 ? 5 : 4);
      const lx = nx - floor(w * 0.5);
      for (let k = 0; k < w; k++) {
        const px = lx + k;
        const isFrontEdge = faceDir > 0 ? (k >= w - 2) : (k <= 1);
        const isManeEdge = faceDir > 0 ? (k === 0) : (k === w - 1);
        dot(ctx, px, ny, isFrontEdge ? hi : (isManeEdge ? sh : mid));
      }
    }
    // Layered arched mane ridge
    thickLimb(ctx, hcx + faceDir * 4, hy - 1, hcx + faceDir * 7, hy - 8, 2, 1, midDk, sh);

    // Sculpted horse head (brow, wide jaw/cheek, tapered muzzle & alert ear)
    const headX = hcx + faceDir * 9;
    const headY = hy - 9;
    rect(ctx, headX - 2, headY - 1, 5, 4, hi);
    hline(ctx, headX - 2, headX + 2, headY - 1, spec);
    // Tapered muzzle reaching slightly downward forward
    thickLimb(ctx, headX + faceDir * 2, headY + 1, headX + faceDir * 5, headY + 4, 3, 2, hi, midDk);
    dot(ctx, headX + faceDir * 5, headY + 5, sh);
    dot(ctx, headX - faceDir, headY - 2, spec); // ear base
    dot(ctx, headX - faceDir, headY - 3, spec); // alert ear tip
    dot(ctx, headX + faceDir, headY, sh); // sculpted eye hollow

    // Near-side foreground legs (bold 2-3px tapered classical relief!)
    // Near hind leg (broad muscular thigh -> angled hock -> cannon -> flat hoof)
    thickLimb(ctx, hcx - faceDir * 7, hy + 8, hcx - faceDir * 10, hy + 16, 4, 2, hi, sh);
    thickLimb(ctx, hcx - faceDir * 10, hy + 16, hcx - faceDir * 9, groundY - 1, 2, 2, mid, sh);
    rect(ctx, hcx - faceDir * 9 - 1, groundY - 2, 3, 2, hi);
    // Near noble raised stepping foreleg (high arched knee!)
    thickLimb(ctx, hcx + faceDir * 6, hy + 9, hcx + faceDir * 11, hy + 14, 3, 2, spec, midDk);
    thickLimb(ctx, hcx + faceDir * 11, hy + 14, hcx + faceDir * 9, groundY - 3, 2, 1, hi, sh);
    rect(ctx, hcx + faceDir * 9 - 1, groundY - 3, 3, 2, hi);

    // Standing Dioscuri twin beside the horse (classical contrapposto + billowing cloak!)
    const fx = cx - faceDir * 12;
    const fy = groundY - 46;
    // Flowing carved chlamys cloak billowing behind twin's shoulders in vertical folds
    for (let dy = 9; dy <= 30; dy++) {
      const drift = round((dy - 9) * 0.14);
      const bx = fx - faceDir * (4 + drift);
      dot(ctx, bx, fy + dy, midDk);
      dot(ctx, bx + faceDir, fy + dy, sh);
      if (dy > 14 && dy < 27) dot(ctx, bx - faceDir, fy + dy, sh);
    }
    // Sculpted stepping contrapposto legs (2-3px tapered thighs/calves!)
    thickLimb(ctx, fx - faceDir * 2, fy + 25, fx - faceDir * 3, groundY - 1, 3, 2, hi, midDk);
    thickLimb(ctx, fx + faceDir * 2, fy + 25, fx + faceDir * 4, groundY - 1, 3, 2, mid, sh);
    rect(ctx, fx - faceDir * 3 - 1, groundY - 2, 3, 2, spec);
    rect(ctx, fx + faceDir * 4 - 1, groundY - 2, 3, 2, mid);

    // Muscular draped torso & short belted chiton tunic skirt
    for (let dy = 18; dy <= 26; dy++) {
      const hw = dy > 22 ? 4 : 3;
      for (let dx = -hw; dx <= hw; dx++) {
        dot(ctx, fx + dx, fy + dy, dx < -1 ? hi : (dx === 0 ? midDk : (dx > 1 ? sh : mid)));
      }
    }
    rect(ctx, fx - 3, fy + 10, 7, 8, hi);
    hline(ctx, fx - 2, fx + 2, fy + 9, spec); // rounded shoulder crest
    vline(ctx, fx - 3, fy + 10, fy + 17, spec);
    vline(ctx, fx + 3, fy + 10, fy + 17, sh);
    hline(ctx, fx - 3, fx + 3, fy + 18, sh); // carved belt
    // Relaxed bent bridle arm dipping to elbow then rising to horse's cheek ring
    thickLimb(ctx, fx + faceDir * 3, fy + 11, fx + faceDir * 6, fy + 17, 2, 2, spec, midDk);
    thickLimb(ctx, fx + faceDir * 6, fy + 17, fx + faceDir * 10, headY + 4, 2, 1, hi, midDk);
    // Subtle curved slack leather rein beneath grip
    line1px(ctx, fx + faceDir * 10, headY + 5, headX + faceDir * 2, headY + 4, sh);
    // Head + classical rounded conical pilos cap (cleaner 2x zoom readability)
    rect(ctx, fx - 1, fy + 8, 3, 2, mid);
    dot(ctx, fx - 1, fy + 8, hi);
    rect(ctx, fx - 2, fy + 3, 5, 5, mid);
    dot(ctx, fx - 2, fy + 3, spec);
    dot(ctx, fx + 2, fy + 6, sh);
    hline(ctx, fx - 2, fx + 2, fy + 2, mid);
    hline(ctx, fx - 1, fx + 1, fy + 1, hi);
    dot(ctx, fx, fy + 1, hi);

    // Carved medallion rosette above relief panel
    drawRosette(ctx, cx, yTop - 16, 4, isRightBay);
  }

  // Helper returning true if pixel (x, y) lies inside a diagonal column shadow band
  function columnShadowLevel(x, y) {
    if (y < 340) return 0;
    const shift = floor((y - 334) * 0.14);
    for (let i = 0; i < HEX_COLS.length; i++) {
      const cx = HEX_COLS[i];
      const sx0 = cx + 8 + shift;
      const sx1 = sx0 + 18;
      if (x >= sx0 && x <= sx1) {
        // Feathered 2px outer edge for natural sunlit shadow falloff
        return (x === sx0 || x === sx1) ? 1 : 2;
      }
    }
    return 0;
  }

  function drawPorticoRecess(ctx) {
    // 1. Back wall ashlar masonry behind the 6 lower columns (x=392..888, y=332..494)
    for (let y = 332; y < 494; y++) {
      for (let x = 392; x <= 888; x++) {
        let idx;
        if (x < 488) idx = 3;
        else if (x < 566) idx = 2;
        else if (x < 714) idx = 1;
        else if (x < 792) idx = 1;
        else idx = 2;

        // Heavy cast shadow band under entablature
        if (y < 342) idx = 0;
        else if (y < 354) idx -= 1;

        // Warm diagonal sunlight grazing far-left portico bay
        if (x >= 394 && x <= 486) {
          const sunEdge = 408 + (y - 344) * 0.54;
          if (x < sunEdge && y > 356) idx = 4;
        }
        // Subtle warm bounce edge near lower inner-left vestibule
        if (x >= 554 && x <= 592 && y > 432) {
          if (x < 568 + (y - 432) * 0.28) idx = max(idx, 3);
        }

        // Solid soft column cast shadows (clean tone shift — zero checkerboard holes!)
        const shLvl = columnShadowLevel(x, y);
        if (shLvl === 2) idx -= 2;
        else if (shLvl === 1) idx -= 1;

        // Crisp subtle ashlar stone courses (solid joints, never dotted!)
        const isMortarH = ((y - 332) % 14) === 0;
        const rowShift = (((y - 332) / 14) | 0) & 1;
        const isMortarV = ((x + rowShift * 12) % 24) === 0;
        if (isMortarH || isMortarV) {
          dot(ctx, x, y, C.voidDeep);
        } else {
          dot(ctx, x, y, strataColor(idx, x, y, 0.85));
        }
      }
    }

    // Deep vertical flank walls inside outer colonnade ends
    rect(ctx, 392, 332, 14, 162, C.nicheDark);
    rect(ctx, 874, 332, 14, 162, C.cavity);

    // 2. Flanking Castor & Pollux horse-and-rider relief niches (cleanly un-occluded!)
    drawHorseAndRiderRelief(ctx, 451, 384, 458, 1, false);
    drawHorseAndRiderRelief(ctx, 829, 384, 458, -1, true);

    // Subtle recessed vertical darkening along right side of each relief niche
    const prevA = ctx.globalAlpha;
    ctx.globalAlpha = 0.22;
    for (let y = 384; y < 458; y++) {
      const shift = floor((y - 334) * 0.14);
      for (let i = 0; i < 2; i++) {
        const cx = i === 0 ? 414 : 792;
        const sx0 = max(i === 0 ? 431 : 809, cx + 8 + shift);
        const sx1 = min(i === 0 ? 471 : 849, cx + 26 + shift);
        if (sx1 >= sx0) hline(ctx, sx0, sx1, y, C.voidDeep);
      }
    }
    ctx.globalAlpha = prevA;

    // Subtle pilaster frames flanking inner doorway vestibule bays
    rect(ctx, 502, 344, 6, 150, C.shadeDeep);
    rect(ctx, 544, 344, 6, 150, C.undercut);
    rect(ctx, 730, 344, 6, 150, C.undercut);
    rect(ctx, 772, 344, 6, 150, C.cavity);

    // 3. Grand Framed Main Portal (x=598..682, y=384..496) + Triangular Mini-Pediment
    drawMainPortal(ctx);
  }

  // Smooth distance-based amber torchlight tone helper for doorway inner jamb reveals
  function torchBounceCol(y, baseCol) {
    const d = abs(y - 478);
    if (d < 16) return C.torchHot;
    if (d < 30) return C.torchBright;
    if (d < 46) return C.torchMid;
    if (d < 62) return C.torchWarm;
    if (d < 78) return C.torchDim;
    return baseCol;
  }

  function drawMainPortal(ctx) {
    const px0 = 598;
    const px1 = 682;
    const cx = 640;
    const pyTop = 384;
    const pyBot = 496;

    // Soft ambient warm aura radiating outward across vestibule stone
    for (let y = 374; y < 496; y++) {
      for (let x = 582; x <= 698; x++) {
        const dx = (x - cx) / 56;
        const dy = (y - 466) / 68;
        const d2 = dx * dx + dy * dy;
        if (d2 < 1.0 && bayerVal(x, y) < round((1 - d2) * 9)) {
          if (x < 612 || x > 668 || y < 386) {
            dot(ctx, x, y, d2 < 0.35 ? C.torchWarm : C.torchDeep);
          }
        }
      }
    }

    // Carved outer doorjamb pilasters with smooth vertical amber inner-reveal glow
    for (let y = pyTop; y < pyBot; y++) {
      for (let x = px0; x <= 611; x++) {
        const local = x - px0;
        let col = C.midDeep;
        if (local === 0) col = C.outline;
        else if (local <= 2) col = C.lit;
        else if (local === 3 || local === 7) col = C.shadeDeep;
        else if (local <= 6) col = C.mid;
        else if (local <= 9) col = C.shade;
        else if (local === 10) col = C.undercut;
        else if (local === 11) col = torchBounceCol(y, C.trans);
        else col = torchBounceCol(y, C.shadeDeep);
        dot(ctx, x, y, col);
      }
      for (let x = 669; x <= px1; x++) {
        const local = px1 - x;
        let col = C.shadeDeep;
        if (local === 0) col = C.outline;
        else if (local <= 2) col = C.undercut;
        else if (local === 3 || local === 7) col = C.cavity;
        else if (local <= 6) col = C.shade;
        else if (local <= 9) col = C.trans;
        else if (local === 10) col = C.undercut;
        else if (local === 11) col = torchBounceCol(y, C.midDeep);
        else col = torchBounceCol(y, C.shadeDeep);
        dot(ctx, x, y, col);
      }
    }

    // Carved doorway lintel & projecting mini-entablature (x=590..690, y=372..386)
    hline(ctx, 589, 691, 371, C.outline);
    for (let y = 372; y < 386; y++) {
      for (let x = 590; x <= 690; x++) {
        const u = (x - 590) / 100;
        let idx = round(9.0 - u * 4.5);
        if (y === 372) idx += 2;
        else if (y === 376 && ((x & 3) < 2)) idx = 1;
        else if (y === 380) idx -= 2;
        else if (y === 384) idx = 1;
        else if (y === 385) idx = 0;
        dot(ctx, x, y, RAMP[clampIdx(idx)]);
      }
    }
    vline(ctx, 589, 372, 385, C.outline);
    vline(ctx, 691, 372, 385, C.outline);

    // Carved triangular mini-pediment above doorway lintel (x=592..688, y=354..372)
    fillPoly(ctx, [[592, 372], [cx, 354], [688, 372]], C.cavity);
    for (let x = 592; x <= 688; x++) {
      const dist = abs(x - cx);
      const yR = round(354 + (dist / 48) * 18);
      dot(ctx, x, yR - 2, C.outline);
      dot(ctx, x, yR - 1, x <= cx ? C.spec : C.lit);
      dot(ctx, x, yR, x <= cx ? C.lit : C.mid);
      dot(ctx, x, yR + 1, x <= cx ? C.mid : C.shade);
      dot(ctx, x, yR + 2, C.undercut);
    }
    drawRosette(ctx, cx, 366, 3, false);

    // Dark Chamber Interior lit softly from within by warm amber Nabataean torch/candle glow
    const coreY = 478;
    for (let y = 386; y < pyBot; y++) {
      for (let x = 612; x <= 668; x++) {
        const wallDist = min(x - 612, 668 - x);
        const dx = (x - cx) / 28;
        const dy = (y - coreY) / 72;
        const r = sqrt(dx * dx + dy * dy * 0.92);
        const dither = (bayerVal(x, y) - 7.5) * 0.015;
        const v = r + dither;

        let col;
        if (v < 0.16 && y >= 472) col = C.torchCore;
        else if (v < 0.30) col = C.torchHot;
        else if (v < 0.45) col = C.torchBright;
        else if (v < 0.60) col = C.torchMid;
        else if (v < 0.74) col = C.torchWarm;
        else if (v < 0.88) col = C.torchDim;
        else if (v < 1.04) col = C.torchDeep;
        else if (v < 1.22) col = C.torchEdge;
        else col = C.voidDeep;

        if (wallDist < 6 && y > 392 && ((y - 392) % 10 === 0)) {
          col = v < 0.65 ? C.torchDeep : C.voidDeep;
        }
        if (y < 394) {
          col = y < 390 ? C.voidDeep : C.cavity;
        }
        dot(ctx, x, y, col);
      }
    }

    // Full-width perspective-receding Nabataean sanctuary floor & inner stone steps (x=612..668)
    for (let y = 474; y < 496; y++) {
      const t = (y - 474) / 22; // 0 deep interior -> 1 foreground threshold
      const isRiser = (y === 478 || y === 484 || y === 490);
      const isLip = (y === 479 || y === 485 || y === 491);
      for (let x = 612; x <= 668; x++) {
        const u = abs(x - cx) / 28;
        const lit = (0.48 + t * 0.42) * (1 - u * u * 0.78);
        let col;
        if (lit > 0.78) col = C.torchCore;
        else if (lit > 0.62) col = C.torchHot;
        else if (lit > 0.48) col = C.torchBright;
        else if (lit > 0.36) col = C.torchMid;
        else if (lit > 0.24) col = C.torchWarm;
        else if (lit > 0.14) col = C.torchDim;
        else col = C.torchDeep;

        // Subtle perspective-converging sandstone flagstone seams vanishing toward (cx, 450)
        const persp = (x - cx) / max(8, y - 450);
        const joint = abs(persp - round(persp * 2.2) / 2.2) < 0.024;
        if (isRiser) {
          col = lit > 0.56 ? C.torchMid : (lit > 0.30 ? C.torchWarm : C.torchDeep);
        } else if (isLip) {
          col = lit > 0.62 ? C.torchCore : (lit > 0.42 ? C.torchHot : C.torchBright);
        } else if (joint && u > 0.16 && u < 0.88 && y > 479) {
          col = lit > 0.48 ? C.torchWarm : C.torchDeep;
        }
        dot(ctx, x, y, col);
      }
    }
  }

  /* ------------------------------------------------------------------------
     Layer 5: Central Triangular Pediment & 6 Grand Hexastyle Columns
     ------------------------------------------------------------------------ */

  function drawCentralPediment(ctx) {
    const x0 = 532;
    const x1 = 748;
    const cx = 640;
    const yApex = 308;
    const yBase = 335;

    for (let x = x0; x <= x1; x++) {
      const dist = abs(x - cx);
      const yTop = round(yApex + (dist / 108) * (yBase - yApex));
      dot(ctx, x + 2, yTop + 1, C.voidDeep);
      if (yTop - 1 > 304) dot(ctx, x + 1, yTop - 1, C.cavity);
    }

    fillPoly(ctx, [[x0 + 8, yBase - 1], [cx, yApex + 5], [x1 - 8, yBase - 1]], C.shadeDeep);
    fillPoly(ctx, [[x0 + 10, yBase - 2], [cx - 2, yApex + 7], [cx - 2, yBase - 2]], C.shade);

    // Carved Sunlit Solar Disc Medallion inside tympanum center
    const discCy = 324;
    for (let dy = -6; dy <= 6; dy++) {
      for (let dx = -6; dx <= 6; dx++) {
        const d2 = dx * dx + dy * dy;
        if (d2 > 37) continue;
        const col = d2 < 9 ? C.spec : (dx <= 1 && dy <= 1 ? C.lit : (d2 < 26 ? C.mid : C.shadeDeep));
        dot(ctx, cx + dx, discCy + dy, col);
      }
    }
    for (let side = -1; side <= 1; side += 2) {
      for (let i = 0; i < 42; i++) {
        const sx = cx + side * (11 + i);
        const sy = round(328 - sin(i * 0.22) * 3 - (42 - i) * 0.04);
        if (sy > yApex + 9 + i * 0.22 && sy < yBase - 3) {
          dot(ctx, sx, sy, side < 0 ? C.lit : C.midDeep);
          if ((i % 7) === 0) dot(ctx, sx, sy - 1, side < 0 ? C.spec : C.warm);
          dot(ctx, sx, sy + 1, C.undercut);
        }
      }
    }

    for (let x = x0; x <= x1; x++) {
      const dist = abs(x - cx);
      const yR = round(yApex + (dist / 108) * (yBase - yApex));
      const isLeft = x <= cx;
      dot(ctx, x, yR - 2, C.outline);
      dot(ctx, x, yR - 1, isLeft ? C.spec : C.goldRim);
      dot(ctx, x, yR, isLeft ? C.lit : C.midLit);
      dot(ctx, x, yR + 1, isLeft ? C.warm : C.mid);
      dot(ctx, x, yR + 2, isLeft ? C.mid : C.shade);
      dot(ctx, x, yR + 3, C.undercut);
      dot(ctx, x, yR + 4, C.cavity);
    }

    for (let x = x0 - 2; x <= x1 + 2; x++) {
      const u = (x - x0) / (x1 - x0);
      const litIdx = round(10.5 - u * 5.0);
      dot(ctx, x, yBase - 2, RAMP[clampIdx(litIdx + 1)]);
      dot(ctx, x, yBase - 1, RAMP[clampIdx(litIdx)]);
      dot(ctx, x, yBase, RAMP[clampIdx(litIdx - 2)]);
      dot(ctx, x, yBase + 1, C.outline);
    }

    // Classical rounded palmette / anthemion acroteria (apex + flanking corners)
    function drawPalmette(pcx, pBaseY, size, isDark) {
      const pSpec = isDark ? C.midLit : C.spec;
      const pHi = isDark ? C.mid : C.goldRim;
      const pMid = isDark ? C.trans : C.lit;
      const pSh = isDark ? C.shadeDeep : C.shade;
      // Molded plinth seating flush on cornice
      hline(ctx, pcx - 4, pcx + 4, pBaseY, C.outline);
      rect(ctx, pcx - 3, pBaseY - 2, 7, 2, pMid);
      hline(ctx, pcx - 3, pcx + 3, pBaseY - 2, pSpec);
      // Curved lotus fan petals tapering gracefully to bright crest
      const rows = size === 'apex'
        ? [[4, 0], [5, 1], [5, 2], [4, 3], [3, 4], [2, 5], [1, 6]]
        : [[3, 0], [4, 1], [4, 2], [3, 3], [2, 4], [1, 5]];
      for (let r = 0; r < rows.length; r++) {
        const hw = rows[r][0];
        const ry = pBaseY - 3 - rows[r][1];
        dot(ctx, pcx - hw - 1, ry, C.outline);
        dot(ctx, pcx + hw + 1, ry, C.outline);
        for (let dx = -hw; dx <= hw; dx++) {
          let c = dx < 0 ? pHi : pMid;
          if (dx === -hw || (dx === 0 && r >= 2)) c = pSpec;
          else if (dx === hw) c = pSh;
          else if (abs(dx) === 2 && r < 4) c = pSh; // carved petal groove
          dot(ctx, pcx + dx, ry, c);
        }
      }
      dot(ctx, pcx, pBaseY - 3 - rows.length, C.outline);
    }
    drawPalmette(cx, yApex - 1, 'apex', false);
    drawPalmette(x0 + 3, yBase - 2, 'side', false);
    drawPalmette(x1 - 3, yBase - 2, 'side', true);
  }

  function drawHexastyleColumns(ctx) {
    for (let i = 0; i < HEX_COLS.length; i++) {
      const cx = HEX_COLS[i];
      const isRightSide = cx > 700;
      const shadeBias = isRightSide ? 1 : 0;

      rect(ctx, cx - 15, 333, 30, 8, C.voidDeep);
      drawFlutedShaft(ctx, cx, 354, 484, 22, FLUTE_22, isRightSide);
      drawCorinthianCapital(ctx, cx, 332, 22, 22, shadeBias);
      drawAtticBase(ctx, cx, 484, 22, 10, shadeBias);
    }
  }

  /* ------------------------------------------------------------------------
     Layer 6: Stylobate, Foundation Bedrock & 4-Step Grand Entry Stairs
     ------------------------------------------------------------------------ */

  function drawStylobateAndStairs(ctx) {
    hline(ctx, 389, 891, 491, C.outline);
    for (let y = 492; y < 502; y++) {
      for (let x = 390; x <= 890; x++) {
        const rightSh = x > 740 ? -2 : (x > 640 ? -1 : 0);
        let idx = (y === 492 ? 11 : (y === 493 ? 10 : (y === 494 ? 8 : (y === 501 ? 3 : 6)))) + rightSh;

        for (let ci = 0; ci < HEX_COLS.length; ci++) {
          const ccx = HEX_COLS[ci];
          if (x >= ccx - 10 && x <= ccx + 17 && y >= 493) {
            if (x > ccx + 4) idx -= 2;
            else if (y >= 495) idx -= 1;
          }
        }
        if ((x % 42 === 0) && y > 493) idx -= 2;
        dot(ctx, x, y, strataColor(idx, x, y, 0.85));
      }
    }
    rect(ctx, 891, 492, 6, 10, C.undercut);
    vline(ctx, 897, 492, 502, C.outline);
    rect(ctx, 384, 492, 6, 10, C.lit);
    vline(ctx, 383, 492, 502, C.outline);

    for (let y = 502; y <= 513; y++) {
      const flare = floor((y - 502) * 0.9);
      const lx = 382 - flare;
      const rx = 898 + flare;
      for (let x = lx; x <= rx; x++) {
        if (x >= 578 && x <= 702 && y >= 496) continue;
        const rightSh = x > 740 ? -2 : (x > 640 ? -1 : 0);
        let idx = (y === 502 ? 7 : (y < 507 ? 5 : 4)) + rightSh;
        if (x < 408 || x > 872) {
          idx += (mathHash(x >> 2, y) > 0.6 ? -2 : 0);
        }
        if (y === 512 && mathHash(x, 512) > 0.35) {
          dot(ctx, x, y, C.cliffSand);
        } else if (y === 513) {
          dot(ctx, x, y, mathHash(x >> 1, 513) > 0.3 ? C.outline : C.sandShade);
        } else {
          dot(ctx, x, y, strataColor(idx, x, y, 0.9));
        }
      }
    }

    // Flanking stepped cheek parapet walls grounding stairs solidly
    for (let side = 0; side < 2; side++) {
      const isR = side === 1;
      const wx0 = isR ? 692 : 576;
      const wx1 = isR ? 704 : 588;
      for (let y = 496; y <= 513; y++) {
        const taper = floor((y - 496) * 0.2);
        const ax0 = isR ? wx0 + taper : wx0 - taper;
        const ax1 = isR ? wx1 + taper : wx1 - taper;
        dot(ctx, ax0 - 1, y, C.outline);
        dot(ctx, ax1 + 1, y, C.outline);
        for (let x = ax0; x <= ax1; x++) {
          let idx = isR ? 4 : 8;
          if (y === 496) idx += 2;
          else if (x === ax0) idx += (isR ? -1 : 2);
          else if (x === ax1) idx -= 2;
          dot(ctx, x, y, RAMP[clampIdx(idx)]);
        }
      }
      hline(ctx, wx0 - 4, wx1 + 4, 514, C.outline);
    }

    // 4 foreshortened stone steps descending y=496 -> 514
    const steps = [
      [590, 690, 496, 500],
      [588, 692, 500, 505],
      [586, 694, 505, 509],
      [584, 696, 509, 514]
    ];
    for (let si = 0; si < steps.length; si++) {
      const st = steps[si];
      const sx0 = st[0];
      const sx1 = st[1];
      const sy0 = st[2];
      const sy1 = st[3];
      for (let y = sy0; y < sy1; y++) {
        const isTread = y === sy0 || (y === sy0 + 1 && si === 3);
        for (let x = sx0; x <= sx1; x++) {
          const distC = abs(x - 640);
          let col;
          if (isTread) {
            if (distC < 15 - si * 2) col = si < 2 ? C.torchBright : C.torchMid;
            else if (distC < 28 - si * 2) col = si < 2 ? C.goldRim : C.lit;
            else col = x < 640 ? C.lit : C.warm;
          } else {
            const riserBase = (x < 626 ? 6 : (x < 660 ? 5 : 3)) - (y === sy1 - 1 ? 1 : 0);
            col = RAMP[clampIdx(riserBase)];
            if ((x % 22 === 0) && distC > 10) col = C.undercut;
          }
          dot(ctx, x, y, col);
        }
      }
      hline(ctx, sx0, sx1, sy1 - 1, C.outline);
    }

    // Wind-blown golden wadi sand drifts tucked into base flanks & stair corners
    const drifts = [
      [386, 511, 46, 3], [552, 511, 34, 3], [696, 511, 36, 3], [848, 511, 52, 3]
    ];
    for (let i = 0; i < drifts.length; i++) {
      const d = drifts[i];
      for (let x = d[0]; x < d[0] + d[2]; x++) {
        const u = (x - d[0]) / d[2];
        const peak = round(sin(u * Math.PI) * d[3]);
        for (let dy = 0; dy < peak; dy++) {
          const yy = d[1] + 2 - dy;
          dot(ctx, x, yy, dy === peak - 1 ? C.sandLit : (dy === 0 ? C.sandShade : C.sandMid));
        }
      }
    }
    hline(ctx, 578, 702, 514, C.outline);
  }

  /* ------------------------------------------------------------------------
     Layer 7: Overhanging Rock Brow Fringe, Jagged Cliff Ledges & Weathering
     ------------------------------------------------------------------------ */

  // Solid stepped dipping sandstone strata ledges matching pass1 (zero Bayer dot sheet or plank bars!)
  function drawOrganicFlankShoulder(ctx, y0, y1, isRight) {
    for (let y = y0; y <= y1; y++) {
      const innerX = flankInnerX(y, isRight);
      const outerX = flankOuterX(y, isRight);
      const xMin = isRight ? innerX : outerX;
      const xMax = isRight ? outerX : innerX;
      const width = max(1, xMax - xMin);
      const yArch = cavernOuterY(isRight ? outerX : outerX);
      if (y < yArch + 4) continue;

      for (let x = xMin; x <= xMax; x++) {
        // Dist from carved inner opening (0) -> outer cliff shoulder merge (1)
        const u = isRight ? (x - xMin) / width : (xMax - x) / width;
        // Dipping cross-bedded diagonal sandstone strata (continuous across cliff face!)
        const dipRef = isRight ? (x - 912) * 0.42 : (368 - x) * 0.42;
        const warp = (fbm1D(y * 0.038 + dipRef * 0.03, isRight ? 401 : 353) - 0.5) * 14;
        const bedPhase = (y + dipRef + warp) * 0.14;
        const bedWave = sin(bedPhase) * 0.65 + cos(bedPhase * 2.1 + 0.7) * 0.35;

        let rampIdx;
        if (u < 0.09) {
          // Crisp deep rock-cut carved rim shadow along inner alcove seam only
          rampIdx = 0;
        } else {
          // Continuous warm terracotta -> rose tonal ramp matching pass1 sandstone!
          const base = isRight ? (6 + u * 2.4) : (4.4 + u * 1.4);
          const bedDelta = bedWave > 0.58 ? 1.5 : (bedWave < -0.58 ? -1.4 : bedWave * 0.6);
          const heightDark = y < 185 ? -1.2 : (y > 460 ? -0.6 : 0);
          rampIdx = round(base + bedDelta + heightDark);
          // Subtle fine 1px sedimentary crevice only inside inner rock face (never plank bars!)
          if (bedWave < -0.78 && u > 0.16 && u < 0.76) rampIdx = max(1, rampIdx - 2);
        }
        const ci = rampIdx < 0 ? 0 : (rampIdx > 11 ? 11 : rampIdx);
        dot(ctx, x, y, CLIFF_RAMP[ci]);
      }
    }
  }

  function drawOverhangingBrowAndWeathering(ctx) {
    // 1. Organically arched sandstone cavern brow flush with alcove walls (x=364..918)
    //    Gently blends the right brow end (x=904..918) deep into canyon shadow.
    for (let x = 364; x <= 918; x++) {
      const yTop = cavernOuterY(x);
      const yBot = cavernInnerY(x);
      if (yBot <= yTop + 1) continue;

      const distEdge = min(x - 364, 918 - x);
      const rimShade = distEdge < 12;
      const rightFade = x > 902 ? min(1, (x - 902) / 16) : 0;
      const rightDrop = round(rightFade * 5);

      for (let y = yTop; y <= yBot; y++) {
        // Never protrude outside flanking rock shoulder profile below the arch lip
        if (x < 374 && x < flankOuterX(y, false)) continue;
        if (x > 906 && x > flankOuterX(y, true)) continue;
        const v = (y - yTop) / max(1, yBot - yTop);
        const strataN = fbm1D(x * 0.042 + y * 0.024, 509);
        const bed = sin((y + (x - 640) * 0.08 + strataN * 10) * 0.28);
        let col;
        if (v < 0.16) {
          const lipIdx = rimShade ? (x < 640 ? 6 : max(1, 6 - rightDrop)) : (x < 700 ? 10 : 9);
          col = CLIFF_RAMP[lipIdx];
        } else if (v < 0.42) {
          const idx = (x < 640 ? 7 : 6) + (bed > 0.35 ? 1 : (bed < -0.4 ? -1 : 0)) - rightDrop;
          col = CLIFF_RAMP[max(1, min(10, idx))];
        } else if (v < 0.72) {
          const idx = (x < 700 ? 4 : 3) + (bed > 0.4 ? 1 : (bed < -0.4 ? -1 : 0)) - rightDrop;
          col = CLIFF_RAMP[max(1, min(7, idx))];
        } else if (v < 0.88) {
          col = rightFade > 0.55 ? CLIFF_RAMP[1] : C.cliffDark;
        } else {
          col = rightFade > 0.55 ? CLIFF_RAMP[0] : C.voidDeep;
        }
        dot(ctx, x, y, col);
      }
      if (distEdge > 8 && x <= 908) dot(ctx, x, yBot + 1, C.voidDeep);
    }

    // 2. Solid dipping cross-bedded sandstone shoulders merging seamlessly into pass1 cliffs
    drawOrganicFlankShoulder(ctx, 126, 511, false);
    drawOrganicFlankShoulder(ctx, 126, 511, true);

    // 3. Subtle weathered rainwater runoff streaks & hairline cracks
    const streaks = [
      [428, 178, 22], [472, 166, 26], [516, 198, 20],
      [608, 172, 18], [674, 174, 22],
      [764, 194, 24], [818, 168, 28], [858, 164, 22],
      [448, 300, 18], [520, 298, 16], [768, 300, 18], [842, 298, 22]
    ];
    for (let i = 0; i < streaks.length; i++) {
      const st = streaks[i];
      for (let dy = 0; dy < st[2]; dy++) {
        const wx = st[0] + round((mathHash(st[0], dy) - 0.5) * 1.4);
        if (mathHash(wx, st[1] + dy) > 0.35) {
          dot(ctx, wx, st[1] + dy, dy < 6 ? C.cavity : C.strataDusk);
        }
      }
    }

    const cracks = [
      [402, 294, 405, 314], [496, 494, 492, 506],
      [786, 495, 791, 508], [878, 294, 875, 312],
      [548, 326, 551, 333], [732, 324, 728, 332]
    ];
    for (let i = 0; i < cracks.length; i++) {
      const cr = cracks[i];
      line1px(ctx, cr[0], cr[1], cr[2], cr[3], C.undercut);
    }

    // 4. Crisp sunlit sandstone specular highlights on iconic arrises
    const sparkles = [
      [632, 128], [631, 134], [630, 140], [588, 191], [608, 182],
      [396, 162], [404, 152], [412, 196], [486, 196],
      [538, 332], [636, 309], [640, 308], [636, 321],
      [405, 332], [479, 332], [557, 332], [705, 332],
      [405, 368], [479, 372], [557, 364], [595, 372], [598, 402]
    ];
    for (let i = 0; i < sparkles.length; i++) {
      dot(ctx, sparkles[i][0], sparkles[i][1], C.spec);
    }
  }

  /* ------------------------------------------------------------------------
     Pass 2 Entry Point
     ------------------------------------------------------------------------ */

  function renderPass2(ctx /*, cfg, kits */) {
    if (!ctx) return;
    ctx.imageSmoothingEnabled = false;
    ctx.globalAlpha = 1;

    // 0. Deep rock-cut flanking shadow niche, apse cavity, mason chisel marks & footholds
    drawRockCutNiche(ctx);

    // 1. Upper Level — Left & Right Broken Pediments (sloping UP toward outer edges)
    drawBrokenPedimentWing(ctx, 392, 546, false);
    drawBrokenPedimentWing(ctx, 734, 888, true);

    // 2. Upper Level — Central Nabataean Urn, Conical Ribbed Roof & Tholos Rotunda Drum
    drawTholosDrum(ctx, 640, 198, 288);
    drawTholosRoof(ctx, 640, 156, 198);
    drawNabataeanUrn(ctx, 640, 114);

    // 3. Middle Frieze, Dentil Tooth Band & Main Entablature
    drawMiddleEntablature(ctx);

    // 4. Lower Level — Portico Recess Walls, Horse-and-Rider Reliefs & Amber-Lit Main Portal
    drawPorticoRecess(ctx);

    // 5. Lower Level — Central Triangular Pediment & 6 Tall Fluted Corinthian Columns
    drawCentralPediment(ctx);
    drawHexastyleColumns(ctx);

    // 6. Monolithic Stylobate, Foundation & 4-Step Grand Entry Stairs
    drawStylobateAndStairs(ctx);

    // 7. Overhanging Rock Brow Fringe, Jagged Cliff Ledges & Weathering Finish
    drawOverhangingBrowAndWeathering(ctx);

    ctx.globalAlpha = 1;
  }

  PC.PetraPasses.pass2 = renderPass2;
})(window);
