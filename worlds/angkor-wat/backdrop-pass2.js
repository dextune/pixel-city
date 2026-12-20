/* ==========================================================================
   World Pack: Angkor Wat, Cambodia — backdrop-pass2.js
   Track B — Monumental Heritage Citadel (1280x720 16-bit pixel art)
   Five-Lotus Temple, Backlit Dawn Gopura, Laterite Moat Embankment,
   Flanking Jungle & Sugar Palms, and Rippled Mirror Reflection

   - Key light: dawn sunrise directly behind temple at (SUN_X=640, SUN_Y=276).
     Silhouettes the five Khmer lotus-bud prang towers in warm plum-bronze
     and weathered slate-charcoal sandstone with delicate golden-saffron
     dawn rim light along every sun-facing petal, cornice, and ante-fix.
   - Locked spatial anchors:
     * MOAT_TOP_Y         : 346 (laterite wall meets mirror moat water)
     * Tower centers      : cx = [394, 518, 640, 762, 886]
     * Outer tower peaks  : y=192 (cx 394, 886)
     * Mid tower peaks    : y=146 (cx 518, 762)
     * Central hero peak  : y=96  (cx 640, crowned with subtle trisula finial)
     * Outer wing bounds  : x=220..1060, y=274..346
     * Library pavilions  : x=300..368 & x=912..980
     * Western gopura     : x=582..698, y=268..346 (arch glow center 640, 318)
     * Flanking jungle    : x=0..258 & x=1022..1280, y=150..354
     * Mirror reflection  : y=348..540 (strictly clipped above southBankY(x))
   - Pure hex color tokens only, integer coordinates, endian-safe pixel writes.
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity = global.PixelCity || {};
  PC.AngkorWatPasses = PC.AngkorWatPasses || {};

  const W = 1280;
  const SRC_H = 360;

  const floor = Math.floor;
  const round = Math.round;
  const abs = Math.abs;
  const min = Math.min;
  const max = Math.max;
  const sin = Math.sin;
  const cos = Math.cos;
  const pow = Math.pow;

  // 4x4 Bayer ordered threshold matrix (0..15) for silky 16-bit transitions
  const BAYER4 = [
     0,  8,  2, 10,
    12,  4, 14,  6,
     3, 11,  1,  9,
    15,  7, 13,  5
  ];

  // Curated Angkor Wat dawn palette (pure hex only; zero harsh pure black)
  const HEX = {
    // Structural outlines & deepest architectural recesses
    outline: '#1d1524',
    voidDeep: '#191220',
    cavity: '#211829',
    plumVoid: '#271c30',

    // Core backlit sandstone ramp (cool atmospheric plum-slate -> bronze -> saffron rim)
    stone0: '#271e31',
    stone1: '#31253a',
    stone2: '#3d2c42',
    stone3: '#4b3549',
    stone4: '#5b3f50',
    stone5: '#6d4a56',
    stone6: '#81575b',
    stone7: '#99675f',
    stone8: '#b47a61',
    stone9: '#cf9163',
    stone10: '#e6ac68',
    stone11: '#f5c678',
    stone12: '#ffde94',
    stone13: '#fff0b8',

    // Cool sky-bounce ramp for outer edges away from sunrise
    coolRim0: '#4a3d5a',
    coolRim1: '#5d4a6a',
    coolRim2: '#755c7c',
    coolRim3: '#92728d',

    // Misty distance gallery tone behind central towers
    haze0: '#463348',
    haze1: '#5b3f51',
    haze2: '#764e58',
    haze3: '#98635d',
    haze4: '#be8061',

    // Laterite embankment blockwork & wet moat waterline
    lat0: '#2b1b24',
    lat1: '#3b242c',
    lat2: '#4e2e33',
    lat3: '#633839',
    lat4: '#784540',
    lat5: '#8f5547',
    wet0: '#1c1624',
    wet1: '#231c2c',
    moss0: '#243429',
    moss1: '#334832',
    moss2: '#465d3a',
    moss3: '#5e7343',

    // Warm sunrise gopura arch backlighting ramp
    arch0: '#fff5cc',
    arch1: '#ffe399',
    arch2: '#ffc568',
    arch3: '#f29a48',
    arch4: '#d46f3c',
    arch5: '#a14c3f',
    arch6: '#6c3441',

    // Jungle canopy & Cambodian sugar palm (Borassus) tones
    mistTree0: '#21223a',
    mistTree1: '#2b2c44',
    mistTree2: '#37344b',
    leaf0: '#121d20',
    leaf1: '#172825',
    leaf2: '#1f352b',
    leaf3: '#294431',
    leaf4: '#355437',
    leaf5: '#46673d',
    leafRim0: '#657e46',
    leafRim1: '#8b954e',
    leafRim2: '#bca95b',
    leafRim3: '#e1bc6d',
    palm0: '#1f1825',
    palm1: '#2f232f',
    palm2: '#43323a',
    palm3: '#614645',
    palm4: '#886352',
    palm5: '#b48763',

    // Dawn water meniscus & reflection tint anchors
    waterDeep: '#222140',
    waterMid: '#372b4e',
    waterWarm: '#5c384f',
    meniscus0: '#b8837b',
    meniscus1: '#e6ae83',
    meniscus2: '#ffd999'
  };

  function hexToTriple(hex) {
    const clean = hex.charAt(0) === '#' ? hex.slice(1) : hex;
    const n = parseInt(clean, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  const COL = {};
  const hexKeys = Object.keys(HEX);
  for (let i = 0; i < hexKeys.length; i++) {
    const k = hexKeys[i];
    COL[k] = hexToTriple(HEX[k]);
  }

  // Precomputed linear tonal ramps for silky shader-style stone/leaf selection
  const STONE_RAMP = [
    COL.stone0, COL.stone1, COL.stone2, COL.stone3,
    COL.stone4, COL.stone5, COL.stone6, COL.stone7,
    COL.stone8, COL.stone9, COL.stone10, COL.stone11,
    COL.stone12, COL.stone13
  ];
  const COOL_RAMP = [COL.stone1, COL.coolRim0, COL.coolRim1, COL.coolRim2, COL.coolRim3];
  const ARCH_RAMP = [COL.arch6, COL.arch5, COL.arch4, COL.arch3, COL.arch2, COL.arch1, COL.arch0];
  const LAT_RAMP = [COL.lat0, COL.lat1, COL.lat2, COL.lat3, COL.lat4, COL.lat5];
  const LEAF_RAMP = [
    COL.leaf0, COL.leaf1, COL.leaf2, COL.leaf3,
    COL.leaf4, COL.leaf5, COL.leafRim0, COL.leafRim1,
    COL.leafRim2, COL.leafRim3
  ];
  const PALM_RAMP = [COL.palm0, COL.palm1, COL.palm2, COL.palm3, COL.palm4, COL.palm5];

  const DEFAULT_TOWER_CX = [394, 518, 640, 762, 886];

  // Exported real glow anchors for effects.js sunrise bloom & subtle shrine lamps
  const GOPURA_GLOW = { x: 640, y: 318 };
  const DAWN_LANTERNS = [
    { x: 616, y: 326 },
    { x: 664, y: 326 },
    { x: 640, y: 318 }
  ];

  function hash2D(x, y) {
    let n = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263);
    n = Math.imul(n ^ (n >>> 13), 1274126177);
    return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
  }

  function clamp(v, lo, hi) {
    return v < lo ? lo : (v > hi ? hi : v);
  }

  function bayerVal(x, y) {
    return BAYER4[((y & 3) << 2) | (x & 3)] / 16 - 0.5;
  }

  function southBankYFallback() {
    return 564;
  }

  /* ------------------------------------------------------------------------
     Direct Endian-Safe Byte Pixel Surface (1280 x 360)
     ------------------------------------------------------------------------ */

  function createSurface(width, height) {
    const data = new Uint8ClampedArray(width * height * 4);
    return { w: width, h: height, data: data };
  }

  function setPx(surf, x, y, col, a) {
    const ix = x | 0;
    const iy = y | 0;
    if (ix < 0 || iy < 0 || ix >= surf.w || iy >= surf.h) return;
    const idx = (iy * surf.w + ix) * 4;
    const d = surf.data;
    const alpha = a === undefined ? 255 : a;
    if (alpha >= 255) {
      d[idx] = col[0];
      d[idx + 1] = col[1];
      d[idx + 2] = col[2];
      d[idx + 3] = 255;
      return;
    }
    if (alpha <= 0) return;
    const dstA = d[idx + 3];
    if (dstA === 0) {
      d[idx] = col[0];
      d[idx + 1] = col[1];
      d[idx + 2] = col[2];
      d[idx + 3] = alpha;
      return;
    }
    const f = alpha / 255;
    const inv = 1 - f;
    d[idx] = round(d[idx] * inv + col[0] * f);
    d[idx + 1] = round(d[idx + 1] * inv + col[1] * f);
    d[idx + 2] = round(d[idx + 2] * inv + col[2] * f);
    d[idx + 3] = min(255, dstA + round((255 - dstA) * f));
  }

  function blendPx(surf, x, y, col, strength) {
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

  function hasPx(surf, x, y) {
    const ix = x | 0;
    const iy = y | 0;
    if (ix < 0 || iy < 0 || ix >= surf.w || iy >= surf.h) return false;
    return surf.data[(iy * surf.w + ix) * 4 + 3] > 20;
  }

  function fillRect(surf, x, y, w, h, col) {
    const x0 = max(0, x | 0);
    const y0 = max(0, y | 0);
    const x1 = min(surf.w, (x + w) | 0);
    const y1 = min(surf.h, (y + h) | 0);
    const d = surf.data;
    const r = col[0];
    const g = col[1];
    const b = col[2];
    for (let yy = y0; yy < y1; yy++) {
      let idx = (yy * surf.w + x0) * 4;
      for (let xx = x0; xx < x1; xx++) {
        d[idx] = r;
        d[idx + 1] = g;
        d[idx + 2] = b;
        d[idx + 3] = 255;
        idx += 4;
      }
    }
  }

  function hSpan(surf, x0, x1, y, col) {
    if (x1 < x0) return;
    fillRect(surf, x0, y, x1 - x0 + 1, 1, col);
  }

  function vSpan(surf, x, y0, y1, col) {
    if (y1 < y0) return;
    fillRect(surf, x, y0, 1, y1 - y0 + 1, col);
  }

  function pickRamp(ramp, t, x, y, ditherAmt) {
    const maxIdx = ramp.length - 1;
    const dv = ditherAmt === undefined ? 0.55 : ditherAmt;
    const v = clamp(t * maxIdx + bayerVal(x, y) * dv, 0, maxIdx);
    return ramp[round(v)];
  }

  function drawLine(surf, x0, y0, x1, y1, col) {
    let ix0 = round(x0);
    let iy0 = round(y0);
    const ix1 = round(x1);
    const iy1 = round(y1);
    const dx = abs(ix1 - ix0);
    const dy = -abs(iy1 - iy0);
    const sx = ix0 < ix1 ? 1 : -1;
    const sy = iy0 < iy1 ? 1 : -1;
    let err = dx + dy;
    for (;;) {
      setPx(surf, ix0, iy0, col);
      if (ix0 === ix1 && iy0 === iy1) break;
      const e2 = err * 2;
      if (e2 >= dy) { err += dy; ix0 += sx; }
      if (e2 <= dx) { err += dx; iy0 += sy; }
    }
  }

  /* ------------------------------------------------------------------------
     Architectural Shader Helpers (Backlit Dawn Sandstone)
     ------------------------------------------------------------------------ */

  // Returns stone color index ratio (0..1) based on distance from sun center
  function sunWarmth(x, y, sunX, sunY) {
    const dx = (x - sunX) / 360;
    const dy = (y - sunY) / 215;
    const d2 = dx * dx + dy * dy;
    return clamp(1 / (1 + d2 * 0.95), 0, 1);
  }

  // Draws coursed sandstone wall block with subtle joints, weathering, and dawn rim
  function fillAshlarRect(surf, x, y, w, h, sunX, sunY, baseBias, courseH, rimL, rimR, outlineEdges) {
    const x0 = x | 0;
    const y0 = y | 0;
    const x1 = x0 + (w | 0) - 1;
    const y1 = y0 + (h | 0) - 1;
    if (x1 < x0 || y1 < y0) return;
    const ch = courseH || 4;
    const cxWall = (x0 + x1) * 0.5;
    const sideDir = cxWall < sunX ? 1 : (cxWall > sunX ? -1 : 0);

    for (let yy = y0; yy <= y1; yy++) {
      const rowInCourse = (yy - y0) % ch;
      const courseId = floor((yy - y0) / ch);
      const stagger = (courseId & 1) * 5;
      const vShade = (yy === y0 ? 0.06 : 0) - (yy === y1 ? 0.08 : 0);

      for (let xx = x0; xx <= x1; xx++) {
        const warmth = sunWarmth(xx, yy, sunX, sunY);
        const hNoise = hash2D(floor((xx - x0 + stagger) / 10), courseId + (x0 & 7));
        const pxGrain = (hash2D(xx, yy) - 0.5) * 0.04;
        const rainStreak = hash2D(xx >> 1, y0) > 0.87 ? -0.07 : 0;

        let t = baseBias + warmth * 0.24 + (hNoise - 0.5) * 0.08 + pxGrain + vShade + rainStreak;

        // Horizontal mortar line & crisp subtle bevel highlight underneath
        if (rowInCourse === ch - 1 && yy < y1) {
          t -= 0.14;
        } else if (rowInCourse === 0 && yy > y0) {
          t += 0.045;
        }
        // Staggered vertical stone joint
        if (((xx - x0 + stagger) % 10 === 0) && xx > x0 && xx < x1 && rowInCourse < ch - 1) {
          t -= 0.10;
        }

        const isLeft = xx === x0;
        const isRight = xx === x1;
        const isLeftNear = xx === x0 + 1;
        const isRightNear = xx === x1 - 1;

        // Backlit dawn rim highlights along edges facing SUN_X
        let col;
        if (isLeft && rimL) {
          col = sideDir <= 0 ? pickRamp(STONE_RAMP, 0.56 + warmth * 0.36, xx, yy, 0.25) : pickRamp(COOL_RAMP, 0.48 + warmth * 0.3, xx, yy, 0.3);
        } else if (isRight && rimR) {
          col = sideDir >= 0 ? pickRamp(STONE_RAMP, 0.56 + warmth * 0.36, xx, yy, 0.25) : pickRamp(COOL_RAMP, 0.48 + warmth * 0.3, xx, yy, 0.3);
        } else if (isLeftNear && rimL && sideDir <= 0) {
          col = pickRamp(STONE_RAMP, t + 0.20 + warmth * 0.14, xx, yy, 0.35);
        } else if (isRightNear && rimR && sideDir >= 0) {
          col = pickRamp(STONE_RAMP, t + 0.20 + warmth * 0.14, xx, yy, 0.35);
        } else {
          col = pickRamp(STONE_RAMP, t, xx, yy, 0.52);
        }

        // Subtle mossy damp tint near low plinth areas
        if (yy >= 322 && hash2D(xx >> 1, yy >> 1) > 0.78 && t < 0.36) {
          col = COL.moss0;
        }
        setPx(surf, xx, yy, col);
      }
    }

    if (outlineEdges) {
      if (outlineEdges & 1) hSpan(surf, x0 - 1, x1 + 1, y0 - 1, COL.outline);
      if (outlineEdges & 2) hSpan(surf, x0 - 1, x1 + 1, y1 + 1, COL.outline);
      if (outlineEdges & 4) vSpan(surf, x0 - 1, y0, y1, COL.outline);
      if (outlineEdges & 8) vSpan(surf, x1 + 1, y0, y1, COL.outline);
    }
  }

  /* ------------------------------------------------------------------------
     Authentic Khmer Multi-Lobed Undulating Fronton Pediment & Corbeled Roof
     ------------------------------------------------------------------------ */

  // Draws iconic Angkor Wat undulating flame-arched pediment (fronton)
  function drawKhmerFronton(surf, cx, baseY, halfW, height, sunX, sunY, isHero) {
    const icx = round(cx);
    const iby = round(baseY);
    const ihw = round(halfW);
    const ih = round(height);
    const facingSunSide = icx < sunX ? 1 : (icx > sunX ? -1 : 0);

    for (let dy = 0; dy <= ih; dy++) {
      const u = dy / max(1, ih); // 0 = apex, 1 = eave base
      const y = iby - ih + dy;
      // Undulating triple-lobe Khmer gable flare (NOT a plain straight triangle!)
      const baseCurve = pow(u, 0.78);
      const lobe = sin(u * Math.PI * 3) * (ihw * 0.085) * (1 - u * 0.25);
      const tipFlare = u > 0.80 ? pow((u - 0.80) / 0.20, 1.4) * (ihw * 0.19) : 0;
      const hw = max(0, round(ihw * baseCurve + lobe + tipFlare));

      // Upturned Naga-head corner curls at outer lower wings
      if (u > 0.78 && u < 0.90) {
        setPx(surf, icx - hw - 1, y - 1, facingSunSide <= 0 ? COL.stone11 : COL.coolRim2);
        setPx(surf, icx + hw + 1, y - 1, facingSunSide >= 0 ? COL.stone11 : COL.coolRim2);
        setPx(surf, icx - hw - 2, y - 2, COL.outline);
        setPx(surf, icx + hw + 2, y - 2, COL.outline);
      }

      // Soft dark 1px outer silhouette border hugging the pediment
      setPx(surf, icx - hw - 1, y, COL.outline);
      setPx(surf, icx + hw + 1, y, COL.outline);

      const warmth = sunWarmth(icx, y, sunX, sunY);
      for (let dx = -hw; dx <= hw; dx++) {
        const xx = icx + dx;
        const adx = abs(dx);
        const edgeDist = hw - adx;
        const onSunEdge = (facingSunSide === 0) ? (edgeDist <= 1) : ((dx * facingSunSide > 0) && edgeDist <= 1);
        const onCoolEdge = (facingSunSide !== 0) && ((dx * facingSunSide < 0) && edgeDist <= 0);

        if (dy === 0 || (onSunEdge && dy < ih - 1)) {
          setPx(surf, xx, y, pickRamp(STONE_RAMP, 0.72 + warmth * 0.24 - edgeDist * 0.08, xx, y, 0.2));
        } else if (edgeDist <= 2) {
          // Carved undulating flame-border molding
          const rib = ((dy + adx) & 3) === 0 ? 0.12 : 0;
          const rimBoost = onCoolEdge ? 0 : 0.14;
          setPx(surf, xx, y, pickRamp(STONE_RAMP, 0.34 + warmth * 0.24 + rib + rimBoost, xx, y, 0.35));
        } else if (edgeDist <= 4 && u > 0.25) {
          // Dark recessed relief groove outlining the inner tympanum
          setPx(surf, xx, y, COL.stone1);
        } else {
          // Sculpted bas-relief tympanum (concentric lotus medallions / devata relief feel)
          const archR = abs(adx / max(1, hw * 0.56)) + (1 - u) * 0.65;
          const reliefWave = sin(dy * 0.85 + adx * 0.35) * 0.06;
          const medallion = isHero && abs(adx) < ihw * 0.24 && u > 0.34 && u < 0.78
            ? (sin(adx * 1.1) * cos((u - 0.55) * 14) > 0.15 ? 0.16 : -0.05)
            : 0;
          const ty = 0.21 + warmth * 0.20 + reliefWave + medallion + (archR < 0.9 ? 0.06 : -0.04);
          setPx(surf, xx, y, pickRamp(STONE_RAMP, ty, xx, y, 0.45));
        }
      }
    }

    // Crisp crown finial atop pediment peak
    const finTop = iby - ih - (isHero ? 6 : 3);
    for (let yy = iby - ih - 1; yy >= finTop; yy--) {
      setPx(surf, icx - 1, yy, COL.outline);
      setPx(surf, icx + 1, yy, COL.outline);
      setPx(surf, icx, yy, yy === finTop ? COL.stone12 : COL.stone10);
    }
    setPx(surf, icx, finTop - 1, COL.outline);

    // Lower pediment cornice horizontal beam with undercut shadow
    fillRect(surf, icx - ihw - 2, iby, ihw * 2 + 5, 2, COL.stone5);
    hSpan(surf, icx - ihw - 2, icx + ihw + 2, iby, COL.stone8);
    hSpan(surf, icx - ihw - 1, icx + ihw + 1, iby + 2, COL.stone0);
  }

  // Draws double-tiered curved Khmer corbeled sandstone gallery roof with hipped ends
  function drawGalleryRoof(surf, x0, x1, ridgeY, eaveY, sunX, sunY, hasAnteFixes) {
    const ix0 = x0 | 0;
    const ix1 = x1 | 0;
    const iry = ridgeY | 0;
    const iey = eaveY | 0;
    const rh = max(4, iey - iry);
    const roofSpan = ix1 - ix0;
    const canHip = roofSpan >= 28;
    const topInset = canHip ? min(5, max(2, floor(roofSpan * 0.06))) : 0;

    // Upper crest spine highlight (catches dawn sky & sunrise wrap)
    const rx0 = ix0 + topInset;
    const rx1 = ix1 - topInset;
    for (let x = rx0; x <= rx1; x++) {
      const warmth = sunWarmth(x, iry, sunX, sunY);
      setPx(surf, x, iry - 1, COL.outline);
      setPx(surf, x, iry, pickRamp(STONE_RAMP, 0.56 + warmth * 0.36, x, iry, 0.22));
      // Subtle scalloped ridge ante-fix cresting every 9px
      if (hasAnteFixes && ((x - rx0) % 9 === 4) && x > rx0 + 3 && x < rx1 - 3) {
        setPx(surf, x, iry - 1, pickRamp(STONE_RAMP, 0.66 + warmth * 0.28, x, iry - 1, 0.2));
        setPx(surf, x, iry - 2, COL.outline);
      }
    }

    // Upturned curved Khmer naga-tip finials perched on each ridge corner
    if (canHip) {
      setPx(surf, rx0 - 1, iry - 1, COL.stone10);
      setPx(surf, rx0 - 2, iry - 2, COL.outline);
      setPx(surf, rx1 + 1, iry - 1, COL.stone10);
      setPx(surf, rx1 + 2, iry - 2, COL.outline);
    }

    // Sloped barrel-vaulted Khmer sandstone roof tiles with curved hipped gables
    for (let y = iry + 1; y <= iey; y++) {
      const u = (y - iry) / rh;
      const isTierBreak = abs(u - 0.52) < 0.08;
      const tierCurve = sin(u * Math.PI);
      const hipShrink = u < 0.48 ? round(topInset * (1 - u / 0.48)) : 0;
      const eaveFlare = u > 0.72 ? round((u - 0.72) * 5.5) : 0;
      const lx = ix0 + hipShrink - eaveFlare;
      const rx = ix1 - hipShrink + eaveFlare;

      setPx(surf, lx - 1, y, COL.outline);
      setPx(surf, rx + 1, y, COL.outline);

      // Crisp upturned lower corner eave curls
      if (y === iey - 1 && canHip) {
        setPx(surf, lx - 1, y - 1, lx > sunX ? COL.stone10 : COL.coolRim2);
        setPx(surf, rx + 1, y - 1, rx < sunX ? COL.stone10 : COL.coolRim2);
        setPx(surf, lx - 2, y - 1, COL.outline);
        setPx(surf, rx + 2, y - 1, COL.outline);
      }

      for (let x = lx; x <= rx; x++) {
        const warmth = sunWarmth(x, y, sunX, sunY);
        const tileRib = ((x & 3) === 0) ? 0.075 : (((x & 3) === 2) ? -0.055 : 0);
        const courseBand = ((y - iry) % 3 === 0) ? -0.045 : 0.015;
        let t = 0.21 + warmth * 0.20 - u * 0.14 + tileRib + courseBand + tierCurve * 0.04;
        if (isTierBreak) t = (y === iry + round(rh * 0.52)) ? t - 0.15 : t + 0.11;
        if (y === iey) t = 0.06;
        if (y === iey - 1) t += 0.14;

        if (x === lx || x === rx) {
          const edgeSun = (x === lx && x > sunX) || (x === rx && x < sunX);
          setPx(surf, x, y, edgeSun ? pickRamp(STONE_RAMP, 0.72 + warmth * 0.24, x, y, 0.2) : COL.coolRim1);
        } else {
          setPx(surf, x, y, pickRamp(STONE_RAMP, t, x, y, 0.42));
        }
      }
    }

    // Crisp dark horizontal shadow slot under overhanging eave
    hSpan(surf, ix0 - 2, ix1 + 2, iey + 1, COL.outline);
  }

  /* ------------------------------------------------------------------------
     Layer 1: Iconic Khmer Five-Lotus-Bud Towers (Quincunx Prangs)
     ------------------------------------------------------------------------ */

  // Evaluates authentic bulbous curved corbeled lotus-bud profile at height u (0=peak..1=base)
  function lotusTierProfile(u, tiers) {
    // 1. Finial spike & lotus bud bead
    if (u < 0.055) return 1.1;
    if (u < 0.095) return 2.2 + sin(((u - 0.055) / 0.04) * Math.PI) * 1.4;
    // 2. Smooth bulbous ogive lotus body (NOT a triangle or pyramid!)
    let env;
    if (u < 0.24) {
      env = 0.14 + 0.28 * pow((u - 0.095) / 0.145, 0.52);
    } else if (u < 0.76) {
      const m = (u - 0.24) / 0.52;
      // Convex swelling waist characteristic of Angkor Wat lotus prangs
      env = 0.42 + 0.50 * pow(sin(m * Math.PI * 0.52), 0.80);
    } else {
      const b = (u - 0.76) / 0.24;
      // Slight inward necking above pedestal, then grounded flared base collar
      env = 0.90 + 0.14 * b - sin(b * Math.PI) * 0.05;
    }

    // 3. Corbeled stacked lotus-petal tier modulation across middle & upper body
    if (u >= 0.16 && u <= 0.86) {
      const tu = (u - 0.16) / 0.70;
      const tierPhase = (tu * tiers) % 1;
      // Sharp scalloped outer lotus lip near top-mid of tier, tight necking shadow at bottom
      let lip = 0;
      if (tierPhase < 0.14) {
        lip = -0.05 + (tierPhase / 0.14) * 0.12;
      } else if (tierPhase < 0.55) {
        lip = 0.07 * sin(((tierPhase - 0.14) / 0.41) * Math.PI * 0.85) + 0.04;
      } else if (tierPhase < 0.84) {
        lip = 0.04 * (1 - (tierPhase - 0.55) / 0.29) - 0.025;
      } else {
        lip = -0.065;
      }
      env += lip * (0.65 + (1 - tu) * 0.35);
    }
    return env;
  }

  function drawLotusTower(surf, cx, peakY, baseY, maxHalfW, tiers, sunX, sunY, seed, isHero) {
    const icx = round(cx);
    const ipy = round(peakY);
    const iby = round(baseY);
    const height = max(20, iby - ipy);
    const distFromSun = icx - sunX; // negative = left of sun, positive = right of sun
    const isLeftTower = distFromSun < -20;
    const isRightTower = distFromSun > 20;

    // Precompute exact silhouette half-width per scanline for clean 1px outlines & ante-fixes
    const hws = new Int16Array(height + 1);
    for (let dy = 0; dy <= height; dy++) {
      const u = dy / height;
      const p = lotusTierProfile(u, tiers);
      if (u < 0.055) {
        hws[dy] = u < 0.02 ? 0 : 1;
      } else if (u < 0.095) {
        hws[dy] = max(1, round(p));
      } else {
        hws[dy] = max(2, round(p * maxHalfW));
      }
    }

    // Subtle Khmer trisula / trident crown silhouette above the hero central tower
    if (isHero) {
      setPx(surf, icx, ipy - 4, COL.stone12);
      setPx(surf, icx, ipy - 3, COL.stone13);
      setPx(surf, icx - 2, ipy - 2, COL.stone10);
      setPx(surf, icx + 2, ipy - 2, COL.stone10);
      setPx(surf, icx - 1, ipy - 1, COL.stone11);
      setPx(surf, icx + 1, ipy - 1, COL.stone11);
      setPx(surf, icx, ipy - 2, COL.stone13);
      setPx(surf, icx, ipy - 5, COL.outline);
      setPx(surf, icx - 3, ipy - 2, COL.outline);
      setPx(surf, icx + 3, ipy - 2, COL.outline);
      setPx(surf, icx - 1, ipy - 4, COL.outline);
      setPx(surf, icx + 1, ipy - 4, COL.outline);
    } else {
      setPx(surf, icx, ipy - 2, COL.stone11);
      setPx(surf, icx, ipy - 3, COL.outline);
      setPx(surf, icx - 1, ipy - 1, COL.stone9);
      setPx(surf, icx + 1, ipy - 1, COL.stone9);
      setPx(surf, icx, ipy - 1, COL.stone12);
    }

    for (let dy = 0; dy <= height; dy++) {
      const y = ipy + dy;
      const u = dy / height;
      const hw = hws[dy];
      const warmth = sunWarmth(icx, y, sunX, sunY);

      // Compute current tier phase for horizontal petal moldings, grooves & ante-fixes
      let tierIdx = -1;
      let tierPhase = 0;
      let isNeckShadow = false;
      let isPetalLip = false;
      if (u >= 0.16 && u <= 0.86) {
        const tf = ((u - 0.16) / 0.70) * tiers;
        tierIdx = floor(tf);
        tierPhase = tf - tierIdx;
        isNeckShadow = tierPhase > 0.84;
        isPetalLip = tierPhase >= 0.18 && tierPhase <= 0.36;
      }

      // Redented cruciform stepped vertical planes (Khmer signature!)
      const hwMid = round(hw * 0.77);
      const hwCore = round(hw * 0.44);

      // Upturned carved flame ante-fix corner flourishes at outer silhouette edges
      const isAnteFixRow = (tierIdx >= 0 && tierPhase > 0.10 && tierPhase < 0.36 && hw >= 8);
      let anteExtraL = 0;
      let anteExtraR = 0;
      if (isAnteFixRow) {
        const chipL = hash2D(seed, tierIdx * 3 + 1) < 0.10;
        const chipR = hash2D(seed, tierIdx * 3 + 2) < 0.10;
        const peakLift = tierPhase < 0.24 ? 2 : 1;
        anteExtraL = chipL ? 0 : peakLift;
        anteExtraR = chipR ? 0 : peakLift;
      }

      // 1px dark outer architectural outline around entire lotus contour
      setPx(surf, icx - hw - anteExtraL - 1, y, COL.outline);
      setPx(surf, icx + hw + anteExtraR + 1, y, COL.outline);

      // Draw upturned ante-fix tips with crisp golden sunrise edge catch
      if (anteExtraL > 0) {
        for (let k = 1; k <= anteExtraL; k++) {
          const ax = icx - hw - k;
          const sunFacing = !isLeftTower; // inner left edge faces sun on right/center towers
          const col = sunFacing
            ? pickRamp(STONE_RAMP, 0.74 + warmth * 0.22 - (k - 1) * 0.08, ax, y, 0.2)
            : pickRamp(COOL_RAMP, 0.45 + warmth * 0.25, ax, y, 0.25);
          setPx(surf, ax, y, col);
          if (tierPhase < 0.19) setPx(surf, ax, y - 1, COL.outline);
        }
      }
      if (anteExtraR > 0) {
        for (let k = 1; k <= anteExtraR; k++) {
          const ax = icx + hw + k;
          const sunFacing = !isRightTower; // inner right edge faces sun on left/center towers
          const col = sunFacing
            ? pickRamp(STONE_RAMP, 0.74 + warmth * 0.22 - (k - 1) * 0.08, ax, y, 0.2)
            : pickRamp(COOL_RAMP, 0.45 + warmth * 0.25, ax, y, 0.25);
          setPx(surf, ax, y, col);
          if (tierPhase < 0.19) setPx(surf, ax, y - 1, COL.outline);
        }
      }

      // Shade every interior pixel of the redented lotus tower
      for (let dx = -hw; dx <= hw; dx++) {
        const xx = icx + dx;
        const adx = abs(dx);
        const edgeDist = hw - adx;
        const nx = hw > 0 ? dx / hw : 0; // -1 left edge, +1 right edge

        // Subtle sandstone coursed block joints
        const courseY = (dy % 4 === 3);
        const stagger = ((dy >> 2) & 1) * 4;
        const vJoint = ((xx + stagger) % 8 === 0) && !courseY;
        const blockHash = hash2D(floor((xx + stagger) / 8), floor(dy / 4) + seed * 17);

        // Determine redented cruciform plane offset for crisp 3D depth reading
        let planeVal = 0.0; // core closest, outer recessed
        let isStepCrevice = false;
        let isStepLip = false;
        if (hw >= 10) {
          if (adx === hwCore + 1 || adx === hwMid + 1) isStepCrevice = true;
          else if (adx === hwCore || adx === hwMid) isStepLip = true;
          if (adx <= hwCore) planeVal = 0.08;
          else if (adx <= hwMid) planeVal = 0.03;
          else planeVal = -0.05;
        }

        // Curved horizontal cylindrical wrap falloff (rich backlit plum-slate core, blazing gold edges!)
        const wrap = pow(abs(nx), 1.72);

        // Compute directional backlit sunrise rim strength
        let rim = 0;
        let coolSideRim = 0;
        if (isHero || (!isLeftTower && !isRightTower)) {
          // Central hero tower directly backlit: radiant golden-saffron rim BOTH sides!
          rim = wrap * (0.50 + warmth * 0.26);
          if (edgeDist === 0) rim += 0.44;
          else if (edgeDist === 1) rim += 0.26;
          else if (edgeDist === 2) rim += 0.10;
        } else if (isLeftTower) {
          // Left tower: right edge faces rising sun brightly, left edge catches cool sky bounce
          if (dx > 0) {
            rim = wrap * (0.60 + warmth * 0.24);
            if (edgeDist === 0) rim += 0.46;
            else if (edgeDist === 1) rim += 0.26;
            else if (edgeDist === 2) rim += 0.10;
          } else {
            coolSideRim = wrap * 0.36 + (edgeDist === 0 ? 0.34 : (edgeDist === 1 ? 0.14 : 0));
          }
        } else {
          // Right tower: left edge faces rising sun brightly, right edge catches cool sky bounce
          if (dx < 0) {
            rim = wrap * (0.60 + warmth * 0.24);
            if (edgeDist === 0) rim += 0.46;
            else if (edgeDist === 1) rim += 0.26;
            else if (edgeDist === 2) rim += 0.10;
          } else {
            coolSideRim = wrap * 0.36 + (edgeDist === 0 ? 0.34 : (edgeDist === 1 ? 0.14 : 0));
          }
        }

        // Tiered lotus petal scallop shading & carved miniature central frontons
        let petalMod = 0;
        if (tierIdx >= 0) {
          if (isNeckShadow) petalMod = -0.19;
          else if (isPetalLip) petalMod = 0.11;
          else petalMod = (0.5 - tierPhase) * 0.08;

          // Carved repeating vertical lotus petal ribs along each tier
          if (tierPhase > 0.20 && tierPhase < 0.80 && hw >= 9) {
            const petalWave = sin(dx * 0.92 + (tierIdx & 1) * 0.4);
            if (petalWave > 0.58) petalMod += 0.06;
            else if (petalWave < -0.62) petalMod -= 0.06;
          }

          // Miniature arched central false pediment on core bay of each lower tier
          if (hw >= 12 && tierIdx >= 1 && tierIdx < tiers - 1 && adx <= round(hwCore * 0.72)) {
            const archTop = 0.22 + (adx / max(1, hwCore * 0.72)) * 0.52;
            if (abs(tierPhase - archTop) < 0.10) petalMod += 0.13;
            else if (tierPhase > archTop + 0.12 && adx <= max(1, round(hwCore * 0.34)) && tierPhase < 0.80) {
              petalMod -= 0.16; // deep dark miniature sanctuary niche arch
            }
          }
        }

        // Slight crown apex brightness where dawn glow wraps the delicate spire
        const crownGlow = u < 0.18 ? (0.18 - u) * 1.45 : 0;
        // Slight haze brightening near lower tower base closest to sun horizon
        const baseGlow = u > 0.72 ? (u - 0.72) * warmth * 0.36 : 0;

        // Masonry & weathering nuance
        let mason = (blockHash - 0.5) * 0.05;
        if (courseY && edgeDist > 1) mason -= 0.06;
        if (vJoint && edgeDist > 1 && !isNeckShadow) mason -= 0.04;
        if (isStepCrevice && !isPetalLip) mason -= 0.13;
        if (isStepLip) {
          const innerSunStep = (isHero && edgeDist > 0) || (isLeftTower && dx > 0) || (isRightTower && dx < 0);
          mason += innerSunStep ? 0.16 : 0.05;
        }

        // Final color pick (richer backlit plum-charcoal core -> blazing golden-saffron rims)
        if (coolSideRim > 0.28 && edgeDist <= 1 && !isNeckShadow) {
          setPx(surf, xx, y, pickRamp(COOL_RAMP, coolSideRim + warmth * 0.20 + (isPetalLip ? 0.12 : 0), xx, y, 0.24));
        } else {
          let tone = 0.11 + warmth * 0.13 + planeVal + petalMod + mason + rim + crownGlow + baseGlow;
          if (coolSideRim > 0) tone += coolSideRim * 0.20;
          if (isNeckShadow && edgeDist > 1) tone = min(tone, 0.16 + warmth * 0.09);
          setPx(surf, xx, y, pickRamp(STONE_RAMP, tone, xx, y, 0.38));
        }
      }
    }

    // Solid stepped pedestal molding seating every tower seamlessly onto its terrace
    const baseW = maxHalfW + 5;
    fillAshlarRect(surf, icx - baseW, iby - 4, baseW * 2 + 1, 8, sunX, sunY, 0.19, 3, true, true, 1 | 4 | 8);
    hSpan(surf, icx - baseW - 2, icx + baseW + 2, iby - 4, COL.stone9);
    hSpan(surf, icx - baseW - 2, icx + baseW + 2, iby + 3, COL.stone0);
  }

  /* ------------------------------------------------------------------------
     Layer 1B & 2: Upper / Middle Terraced Khmer Galleries & Connecting Roofs
     ------------------------------------------------------------------------ */

  function drawColonnadeBay(surf, x0, x1, yTop, yBot, bayW, pillarW, sunX, sunY, glowLevel) {
    const ix0 = x0 | 0;
    const ix1 = x1 | 0;
    const yt = yTop | 0;
    const yb = yBot | 0;

    // Deep warm backlit cloister interior
    for (let y = yt; y <= yb; y++) {
      const vy = (y - yt) / max(1, yb - yt);
      for (let x = ix0; x <= ix1; x++) {
        const w = sunWarmth(x, y, sunX, sunY);
        if (glowLevel > 0) {
          const g = glowLevel * w * (0.45 + 0.55 * vy);
          if (g > 0.30) {
            setPx(surf, x, y, pickRamp(ARCH_RAMP, g * 0.72, x, y, 0.35));
            continue;
          }
        }
        // Subtle moody dusk interior behind pillars
        const depth = 0.04 + w * 0.14 * vy;
        setPx(surf, x, y, pickRamp(STONE_RAMP, depth, x, y, 0.3));
      }
    }

    // Half-wall carved Khmer stone balusters in outer bays
    const balTop = yt + floor((yb - yt) * 0.56);
    if (glowLevel < 0.45 && yb - balTop >= 4) {
      for (let x = ix0; x <= ix1; x++) {
        const local = (x - ix0) % bayW;
        if (local >= pillarW) {
          if (x % 3 === 1) {
            vSpan(surf, x, balTop, yb, COL.stone2);
            setPx(surf, x, balTop, COL.stone5);
          } else {
            vSpan(surf, x, balTop + 1, yb - 1, COL.voidDeep);
          }
        }
      }
      hSpan(surf, ix0, ix1, balTop, COL.stone4);
      hSpan(surf, ix0, ix1, yb - 1, COL.stone3);
    }

    // Repeating square chamfered Khmer sandstone pillars with subtle relief wall piers
    for (let bx = ix0; bx <= ix1; bx += bayW) {
      const bayIdx = floor((bx - ix0) / bayW);
      const isDoublePier = (bayW >= 11) && (bayIdx % 5 === 2);
      const px0 = bx;
      const px1 = min(ix1, bx + pillarW + (isDoublePier ? 2 : -1));
      if (px1 < px0) continue;
      const pWarm = sunWarmth(px0, (yt + yb) * 0.5, sunX, sunY);
      const facingSunLeft = px0 > sunX;
      for (let y = yt; y <= yb; y++) {
        for (let x = px0; x <= px1; x++) {
          const isSunEdge = (facingSunLeft && x === px0) || (!facingSunLeft && x === px1);
          const isCapBase = (y <= yt + 1 || y >= yb - 1);
          if (isSunEdge) {
            setPx(surf, x, y, pickRamp(STONE_RAMP, 0.44 + pWarm * 0.36, x, y, 0.22));
          } else if (isCapBase) {
            setPx(surf, x, y, pickRamp(STONE_RAMP, 0.22 + pWarm * 0.15, x, y, 0.22));
          } else {
            const devata = isDoublePier && x === px0 + 2 && y > yt + 4 && y < yb - 4 ? 0.08 : 0;
            setPx(surf, x, y, pickRamp(STONE_RAMP, 0.11 + pWarm * 0.11 + devata, x, y, 0.28));
          }
        }
      }
      // Subtle wider carved pillar capital corbel & base plinth molding
      if (px1 - px0 >= 1) {
        setPx(surf, px0 - 1, yt + 1, COL.stone4);
        setPx(surf, px1 + 1, yt + 1, COL.stone4);
        setPx(surf, px0 - 1, yb, COL.stone3);
        setPx(surf, px1 + 1, yb, COL.stone3);
      }
    }

    // Shadow lintel beam right under gallery roof eave
    hSpan(surf, ix0, ix1, yt, COL.outline);
  }

  function drawUpperTerraceComplex(surf, tcx, sunX, sunY) {
    // Connecting sanctuary corridors between all 5 towers (stepped height hierarchy)
    const leftOuter = tcx[0];
    const leftMid = tcx[1];
    const center = tcx[2];
    const rightMid = tcx[3];
    const rightOuter = tcx[4];

    // Uppermost inner sanctum gallery connecting Mid-L -> Center -> Mid-R (y=232..268)
    drawGalleryRoof(surf, leftMid - 8, rightMid + 8, 232, 246, sunX, sunY, true);
    drawColonnadeBay(surf, leftMid - 4, rightMid + 4, 247, 265, 8, 3, sunX, sunY, 0.25);
    fillAshlarRect(surf, leftMid - 10, 265, (rightMid - leftMid) + 21, 9, sunX, sunY, 0.21, 3, true, true, 1 | 2);

    // Subtle stepped connecting wings reaching out behind outer towers
    drawGalleryRoof(surf, leftOuter - 14, leftMid + 6, 246, 259, sunX, sunY, true);
    drawColonnadeBay(surf, leftOuter - 10, leftMid + 2, 260, 275, 8, 3, sunX, sunY, 0.08);
    drawGalleryRoof(surf, rightMid - 6, rightOuter + 14, 246, 259, sunX, sunY, true);
    drawColonnadeBay(surf, rightMid - 2, rightOuter + 10, 260, 275, 8, 3, sunX, sunY, 0.08);

    // Small sculpted sanctuary frontons crowning upper connecting bays
    drawKhmerFronton(surf, round((leftMid + center) * 0.5), 248, 20, 17, sunX, sunY, false);
    drawKhmerFronton(surf, round((center + rightMid) * 0.5), 248, 20, 17, sunX, sunY, false);
    drawKhmerFronton(surf, round((leftOuter + leftMid) * 0.5), 260, 16, 13, sunX, sunY, false);
    drawKhmerFronton(surf, round((rightMid + rightOuter) * 0.5), 260, 16, 13, sunX, sunY, false);
  }

  function drawMiddleTerraceGallery(surf, sunX, sunY) {
    // Broad grand second enclosure gallery stepping down from outer towers (x=298..982)
    drawGalleryRoof(surf, 304, 976, 264, 278, sunX, sunY, true);
    drawColonnadeBay(surf, 308, 972, 279, 297, 11, 4, sunX, sunY, 0.14);
    fillAshlarRect(surf, 300, 297, 681, 10, sunX, sunY, 0.15, 3, true, true, 1 | 2 | 4 | 8);
    hSpan(surf, 298, 982, 297, COL.stone8);
    hSpan(surf, 298, 982, 306, COL.outline);

    // Stepped cross-axial corner & mid pavilions breaking the long horizontal rhythm
    const pavs = [
      { cx: 324, hw: 24, roofTop: 255, eaveY: 271, pW: 19, pH: 15 },
      { cx: 462, hw: 22, roofTop: 254, eaveY: 272, pW: 20, pH: 17 },
      { cx: 818, hw: 22, roofTop: 254, eaveY: 272, pW: 20, pH: 17 },
      { cx: 956, hw: 24, roofTop: 255, eaveY: 271, pW: 19, pH: 15 }
    ];
    for (let i = 0; i < pavs.length; i++) {
      const p = pavs[i];
      drawGalleryRoof(surf, p.cx - p.hw, p.cx + p.hw, p.roofTop, p.eaveY, sunX, sunY, true);
      fillAshlarRect(surf, p.cx - p.hw + 3, p.eaveY + 1, p.hw * 2 - 5, 26, sunX, sunY, 0.20, 4, true, true, 4 | 8);
      // Recessed false arched doorway inside each pavilion
      fillRect(surf, p.cx - 6, p.eaveY + 7, 13, 19, COL.voidDeep);
      hSpan(surf, p.cx - 7, p.cx + 7, p.eaveY + 6, COL.stone6);
      vSpan(surf, p.cx - 7, p.eaveY + 7, p.eaveY + 25, COL.stone5);
      vSpan(surf, p.cx + 7, p.eaveY + 7, p.eaveY + 25, COL.stone5);
      drawKhmerFronton(surf, p.cx, p.eaveY + 2, p.pW, p.pH, sunX, sunY, false);
    }
  }

  /* ------------------------------------------------------------------------
     Layer 3: Outer First Enclosure Wings, Flanking Libraries & Entrance Gopura
     ------------------------------------------------------------------------ */

  function drawLibraryPavilion(surf, cx, baseY, sunX, sunY) {
    const icx = round(cx);
    const iby = round(baseY);
    const hw = 32;

    // Solid stepped Khmer library platform grounded onto moat embankment terrace
    fillAshlarRect(surf, icx - hw - 4, iby - 12, (hw + 4) * 2 + 1, 13, sunX, sunY, 0.19, 3, true, true, 1 | 2 | 4 | 8);
    hSpan(surf, icx - hw - 5, icx + hw + 5, iby - 12, COL.stone8);

    // Main cruciform masonry body with recessed baluster gallery windows
    fillAshlarRect(surf, icx - hw, iby - 34, hw * 2 + 1, 22, sunX, sunY, 0.21, 4, true, true, 4 | 8);
    // Double side windows with delicate turned vertical balusters
    const winOffsets = [-21, 11];
    for (let i = 0; i < winOffsets.length; i++) {
      const wx = icx + winOffsets[i];
      fillRect(surf, wx, iby - 28, 10, 12, COL.voidDeep);
      for (let bx = wx + 2; bx < wx + 9; bx += 2) {
        vSpan(surf, bx, iby - 27, iby - 17, COL.stone4);
        setPx(surf, bx, iby - 25, COL.stone6);
      }
      hSpan(surf, wx - 1, wx + 10, iby - 29, COL.stone6);
      hSpan(surf, wx - 1, wx + 10, iby - 16, COL.stone7);
    }

    // Central projecting sanctuary doorway
    fillRect(surf, icx - 6, iby - 31, 13, 19, COL.cavity);
    vSpan(surf, icx - 7, iby - 31, iby - 13, COL.stone5);
    vSpan(surf, icx + 7, iby - 31, iby - 13, COL.stone5);

    // Double-tiered vaulted library roof + stacked Khmer pediments
    drawGalleryRoof(surf, icx - hw - 2, icx + hw + 2, iby - 47, iby - 34, sunX, sunY, true);
    drawGalleryRoof(surf, icx - 20, icx + 20, iby - 57, iby - 47, sunX, sunY, true);
    drawKhmerFronton(surf, icx, iby - 32, 18, 16, sunX, sunY, false);
    drawKhmerFronton(surf, icx, iby - 47, 13, 12, sunX, sunY, false);
  }

  function drawCornerPavilion(surf, cx, baseY, sunX, sunY) {
    const icx = round(cx);
    const iby = round(baseY);
    const hw = 24;

    fillAshlarRect(surf, icx - hw - 2, iby - 11, (hw + 2) * 2 + 1, 12, sunX, sunY, 0.16, 3, true, true, 1 | 2 | 4 | 8);
    fillAshlarRect(surf, icx - hw, iby - 37, hw * 2 + 1, 26, sunX, sunY, 0.18, 4, true, true, 4 | 8);

    // Tall shadowed corner doorway portal
    fillRect(surf, icx - 6, iby - 31, 13, 20, COL.voidDeep);
    hSpan(surf, icx - 7, icx + 7, iby - 32, COL.stone5);
    vSpan(surf, icx - 7, iby - 31, iby - 12, COL.stone4);
    vSpan(surf, icx + 7, iby - 31, iby - 12, COL.stone4);

    // Stepped double Khmer roof crown
    drawGalleryRoof(surf, icx - hw - 2, icx + hw + 2, iby - 50, iby - 37, sunX, sunY, true);
    drawGalleryRoof(surf, icx - 14, icx + 14, iby - 60, iby - 50, sunX, sunY, true);
    drawKhmerFronton(surf, icx, iby - 36, 17, 15, sunX, sunY, false);
    drawKhmerFronton(surf, icx, iby - 51, 11, 10, sunX, sunY, false);
  }

  function drawOuterEnclosureWings(surf, moatTopY, sunX, sunY) {
    const wallBaseY = moatTopY - 9; // y=337 (seated atop laterite embankment!)

    // Long left outer bas-relief gallery wing (x=220..586)
    drawGalleryRoof(surf, 224, 588, 298, 312, sunX, sunY, true);
    drawColonnadeBay(surf, 226, 584, 313, 333, 12, 4, sunX, sunY, 0.24);
    fillAshlarRect(surf, 222, 333, 366, wallBaseY - 332, sunX, sunY, 0.14, 3, true, true, 1);

    // Long right outer bas-relief gallery wing (x=694..1060)
    drawGalleryRoof(surf, 692, 1056, 298, 312, sunX, sunY, true);
    drawColonnadeBay(surf, 696, 1054, 313, 333, 12, 4, sunX, sunY, 0.24);
    fillAshlarRect(surf, 692, 333, 366, wallBaseY - 332, sunX, sunY, 0.14, 3, true, true, 1);

    // Subtle secondary projecting wing entry gables midway along each outer wing
    drawGalleryRoof(surf, 456, 508, 291, 306, sunX, sunY, true);
    fillAshlarRect(surf, 464, 307, 37, 26, sunX, sunY, 0.17, 4, true, true, 4 | 8);
    fillRect(surf, 476, 314, 13, 19, COL.voidDeep);
    drawKhmerFronton(surf, 482, 309, 17, 15, sunX, sunY, false);

    drawGalleryRoof(surf, 772, 824, 291, 306, sunX, sunY, true);
    fillAshlarRect(surf, 780, 307, 37, 26, sunX, sunY, 0.17, 4, true, true, 4 | 8);
    fillRect(surf, 792, 314, 13, 19, COL.voidDeep);
    drawKhmerFronton(surf, 798, 309, 17, 15, sunX, sunY, false);

    // Flanking Outer Library Pavilions shifted slightly inward for clean separation from corner pavilions
    drawLibraryPavilion(surf, 362, wallBaseY + 1, sunX, sunY);
    drawLibraryPavilion(surf, 918, wallBaseY + 1, sunX, sunY);

    // Outer Corner Entrance Pavilions (anchoring x=220 & x=1060 gracefully into jungle)
    drawCornerPavilion(surf, 244, wallBaseY + 1, sunX, sunY);
    drawCornerPavilion(surf, 1036, wallBaseY + 1, sunX, sunY);
  }

  // Grand Central Western Entrance Gopura Pavilion (x=582..698, y=268..346)
  // Glowing warm amber-saffron sunrise backlighting right through central arch!
  function drawWesternGopura(surf, moatTopY, sunX, sunY) {
    const cx = 640;
    const xL = 582;
    const xR = 698;
    const thresholdY = moatTopY - 2; // y=344

    // Outer flanking gopura wings (x=582..612, 668..698)
    drawGalleryRoof(surf, xL, xR, 289, 305, sunX, sunY, true);
    fillAshlarRect(surf, xL + 2, 306, (xR - xL) - 3, thresholdY - 306, sunX, sunY, 0.16, 4, true, true, 4 | 8);

    // Flanking side passage portals with soft dusky-amber sunrise glow
    const sidePortals = [598, 682];
    for (let i = 0; i < sidePortals.length; i++) {
      const px = sidePortals[i];
      for (let y = 315; y <= 337; y++) {
        const vy = (y - 315) / 22;
        for (let x = px - 5; x <= px + 5; x++) {
          const dx = abs(x - px) / 5;
          const glow = clamp(0.68 - dx * 0.36 - abs(vy - 0.58) * 0.42, 0.08, 0.85);
          setPx(surf, x, y, pickRamp(ARCH_RAMP, glow * 0.78, x, y, 0.3));
        }
      }
      // Side doorway jambs & lintel rim
      vSpan(surf, px - 6, 315, 337, COL.stone7);
      vSpan(surf, px + 6, 315, 337, COL.stone7);
      hSpan(surf, px - 7, px + 7, 314, COL.stone9);
      hSpan(surf, px - 6, px + 6, 338, COL.stone4);
      drawKhmerFronton(surf, px, 309, 12, 11, sunX, sunY, false);
    }

    // Central projecting multi-tiered entrance pavilion block (x=608..672)
    drawGalleryRoof(surf, 608, 672, 278, 296, sunX, sunY, true);
    fillAshlarRect(surf, 610, 297, 61, thresholdY - 297, sunX, sunY, 0.18, 4, true, true, 4 | 8);

    // Twin projecting chamfered outer pilasters framing the central arch
    const pilXs = [612, 661];
    for (let i = 0; i < pilXs.length; i++) {
      const bx = pilXs[i];
      fillAshlarRect(surf, bx, 299, 7, 41, sunX, sunY, 0.27, 4, true, true, 4 | 8);
      // Warm dawn amber bounce onto inner edges facing central portal glow
      const innerEdge = i === 0 ? bx + 6 : bx;
      const innerNext = i === 0 ? bx + 5 : bx + 1;
      for (let y = 302; y <= 338; y++) {
        const py = 1 - abs(y - 320) / 22;
        setPx(surf, innerEdge, y, pickRamp(STONE_RAMP, 0.68 + py * 0.28, innerEdge, y, 0.2));
        setPx(surf, innerNext, y, pickRamp(STONE_RAMP, 0.44 + py * 0.24, innerNext, y, 0.25));
      }
      // Subtle shrine oil lamp glow dot on flanking pedestal niche
      setPx(surf, bx + 3, 326, COL.arch1);
      setPx(surf, bx + 3, 325, COL.arch0);
      setPx(surf, bx + 2, 326, COL.arch3);
      setPx(surf, bx + 4, 326, COL.arch3);
    }

    // Grand central arched Khmer gateway portal (x=624..656, y=300..340)
    // Backlit with radiant warm amber-saffron sunrise directly behind!
    for (let y = 299; y <= 340; y++) {
      const uTop = max(0, (309 - y) / 10);
      const archHalf = y < 309 ? max(6, round(15 * pow(1 - uTop * uTop, 0.6))) : 15;
      const x0 = cx - archHalf;
      const x1 = cx + archHalf;

      // Stepped carved stone inner jamb catching intense golden sunrise rim
      setPx(surf, x0 - 2, y, COL.stone8);
      setPx(surf, x0 - 1, y, COL.stone11);
      setPx(surf, x1 + 1, y, COL.stone11);
      setPx(surf, x1 + 2, y, COL.stone8);

      for (let x = x0; x <= x1; x++) {
        const nx = (x - cx) / max(1, archHalf);
        const ny = (y - 322) / 20;
        const radial = Math.sqrt(nx * nx * 0.85 + ny * ny * 0.72);
        // Brightest golden core centered near (640, 318..326) with soft warm edge roll-off
        const glow = clamp(1.06 - radial * 0.68, 0.22, 1);
        let col = pickRamp(ARCH_RAMP, glow, x, y, 0.35);

        // Two subtle internal recessed doorway guardian pilaster silhouettes inside corridor depth
        if (y >= 308 && y <= 339 && (abs(x - cx) === 11 || abs(x - cx) === 12)) {
          col = pickRamp(ARCH_RAMP, glow * 0.64, x, y, 0.25);
        }
        setPx(surf, x, y, col);
      }
    }

    // Subtle soft amber sunrise bloom halo spilling 2-3px onto dark jamb stonework
    for (let y = 304; y <= 340; y++) {
      for (let side = -1; side <= 1; side += 2) {
        for (let k = 1; k <= 3; k++) {
          const sx = cx + side * (16 + k);
          blendPx(surf, sx, y, COL.arch2, (0.28 / k) * (1 - abs(y - 322) / 26));
        }
      }
    }

    // Grand multi-lobed Khmer main entrance pediment crowning the gateway (peak y=268)
    drawKhmerFronton(surf, cx, 299, 27, 23, sunX, sunY, true);

    // Broad stepped entrance stone stair terrace locked cleanly to [608,346]..[672,346]
    fillAshlarRect(surf, 608, 338, 65, 9, sunX, sunY, 0.23, 3, true, true, 1 | 4 | 8);
    // Horizontal stone stair risers aligning exact width x=608..672 onto Naga causeway at y=346
    hSpan(surf, 609, 671, 339, COL.stone9);
    hSpan(surf, 609, 671, 341, COL.stone1);
    hSpan(surf, 608, 672, 342, COL.stone8);
    hSpan(surf, 608, 672, 344, COL.stone1);
    hSpan(surf, 608, 672, 345, COL.stone7);
    hSpan(surf, 608, 672, 346, COL.stone4);
    // Flanking causeway curb anchor cheeks at x=608..610 & x=670..672
    fillRect(surf, 608, 340, 3, 7, COL.stone5);
    fillRect(surf, 670, 340, 3, 7, COL.stone5);
    vSpan(surf, 608, 340, 346, COL.coolRim1);
    vSpan(surf, 672, 340, 346, COL.coolRim1);
    vSpan(surf, 610, 340, 346, COL.stone9);
    vSpan(surf, 670, 340, 346, COL.stone9);

    // Glowing golden-amber sunrise path spilling forward across the threshold steps!
    for (let y = 338; y <= 346; y++) {
      const spread = 13 + (y - 338) * 1.45;
      const strength = 0.78 - (y - 338) * 0.052;
      for (let x = round(cx - spread); x <= round(cx + spread); x++) {
        if (x < 611 || x > 669) continue;
        const edge = max(0, 1 - abs(x - cx) / max(1, spread));
        if (edge <= 0) continue;
        blendPx(surf, x, y, y < 342 ? COL.arch1 : COL.arch2, clamp(strength * pow(edge, 0.7), 0, 0.85));
      }
    }
  }

  /* ------------------------------------------------------------------------
     Layer 4: Laterite Moat Embankment, Moss Seepage & Wet Waterline
     ------------------------------------------------------------------------ */

  // Asymmetric emergent north shoreline profile under far-left & far-right groves
  function northBankBotY(x, moatTopY) {
    if (x < 222) {
      const u = 1 - x / 222; // 1 at x=0 -> 0 at x=222
      const bump = sin(x * 0.045) * 1.2 + cos(x * 0.11 + 0.4) * 0.7;
      return round(moatTopY + pow(u, 0.82) * 8.0 + bump * u);
    }
    if (x > 1058) {
      const u = (x - 1058) / 222; // 0 at x=1058 -> 1 at x=1280
      const bump = sin(x * 0.052 + 1.1) * 1.1 + cos(x * 0.095) * 0.7;
      return round(moatTopY + pow(u, 0.88) * 6.8 + bump * u);
    }
    return moatTopY;
  }

  function drawLateriteEmbankment(surf, moatTopY, sunX, sunY) {
    const topY = moatTopY - 10; // y=336

    // Continuous authentic reddish-brown Cambodian laterite block wall + emergent flank banks
    for (let x = 0; x < W; x++) {
      const botY = northBankBotY(x, moatTopY);
      const isFlankBank = x < 222 || x > 1058;

      for (let y = topY; y <= botY; y++) {
        // Leave central causeway stair landing intact ([608..672, 338..346])
        if (x >= 608 && x <= 672 && y >= 338) continue;

        const isCoping = y === topY;
        const isWet = y >= botY - 2;
        const courseId = floor((y - topY) / 3);
        const stagger = (courseId & 1) * 6;
        const inCourse = (y - topY) % 3;

        const w = sunWarmth(x, y, sunX, sunY);
        const blockHash = hash2D(floor((x + stagger) / 12), courseId + 91);
        let t = 0.28 + w * 0.24 + (blockHash - 0.5) * 0.14;

        // Flanking bank areas under deep jungle shade transition into mossy laterite soil
        const flankFade = x < 222 ? (222 - x) / 222 : (x > 1058 ? (x - 1058) / 222 : 0);
        t -= flankFade * 0.28;

        if (isCoping && !isFlankBank) {
          t += 0.22;
        } else if (inCourse === 2 && !isFlankBank) {
          t -= 0.18;
        }
        if ((x + stagger) % 12 === 0 && !isCoping && !isFlankBank) {
          t -= 0.16;
        }

        let col;
        if (isWet) {
          const dampNoise = hash2D(x >> 1, y);
          col = (y === botY) ? COL.wet0 : (dampNoise > 0.45 ? COL.wet1 : pickRamp(LAT_RAMP, t * 0.34, x, y, 0.3));
        } else if (isFlankBank && y >= moatTopY - 4) {
          // Solid emergent mossy earth/laterite bank ground holding boulders & reeds
          const soilN = hash2D(x >> 1, y >> 1);
          const mossBand = sin(x * 0.08 + y * 0.35) + (soilN - 0.5) * 0.9;
          if (mossBand > 0.35) col = y < moatTopY ? COL.moss2 : COL.moss1;
          else if (mossBand > -0.15) col = COL.moss0;
          else col = pickRamp(LAT_RAMP, t * 0.58, x, y, 0.35);
        } else {
          col = pickRamp(LAT_RAMP, t, x, y, 0.45);
        }

        // Authentic mossy seepage patches clinging along damp north moat wall
        if (!isFlankBank) {
          const mossPatch = sin(x * 0.045 + blockHash * 2.1) + cos(x * 0.11);
          if (mossPatch > 0.72 && y >= topY + 2 && y <= moatTopY - 1 && (x < 595 || x > 685)) {
            const mCol = y <= topY + 5 ? COL.moss2 : (y <= topY + 7 ? COL.moss1 : COL.moss0);
            if (hash2D(x, y) > 0.22) col = mCol;
          }
        }

        setPx(surf, x, y, col);
      }

      // Shimmering wet shoreline meniscus edge curving smoothly along bank base
      if (x < 608 || x > 672) {
        const centerGlow = clamp(1 - abs(x - 640) / 210, 0, 1);
        if (centerGlow > 0.65 || ((x + (x >> 3)) & 3) !== 0) {
          setPx(surf, x, botY + 1, centerGlow > 0.55 ? COL.meniscus1 : (isFlankBank ? COL.wet1 : COL.meniscus0));
        }
      }
    }
  }

  /* ------------------------------------------------------------------------
     Layer 5: Lush Flanking Jungle Canopy & Cambodian Sugar Palms (Borassus)
     ------------------------------------------------------------------------ */

  // Draws layered crisp 16-bit tropical tree canopy tuft with scalloped foliage sub-lobes
  function drawLeafCluster(surf, cx, cy, rx, ry, sunX, sunY, isBackMist, seed) {
    const x0 = max(0, floor(cx - rx - 4));
    const x1 = min(W - 1, round(cx + rx + 4));
    const y0 = max(0, floor(cy - ry - 4));
    const y1 = min(SRC_H - 1, round(cy + ry + 4));
    const facingDir = cx < sunX ? 1 : -1;

    for (let y = y0; y <= y1; y++) {
      const dy = (y - cy) / max(1, ry);
      for (let x = x0; x <= x1; x++) {
        const dx = (x - cx) / max(1, rx);
        // Crisp organic multi-frequency scalloped foliage edge
        const ang = Math.atan2(dy, dx);
        const lobe = sin(ang * 5 + seed) * 0.16 + cos(ang * 11 - seed * 1.9) * 0.10 + sin(ang * 19 + seed * 0.7) * 0.05;
        const d2 = dx * dx + dy * dy;
        const lim = 1.0 + lobe;
        if (d2 > lim) continue;

        if (isBackMist) {
          const edge = 1 - (d2 / lim);
          const sunSide = (dx * facingDir + 1) * 0.5;
          const m = edge * 0.4 + sunSide * 0.45 - dy * 0.25;
          setPx(surf, x, y, m > 0.62 ? COL.mistTree2 : (m > 0.32 ? COL.mistTree1 : COL.mistTree0));
          continue;
        }

        // Crisp 16-bit leaf-bunch clusters inside canopy (not smooth oval pillows!)
        const clumpX = floor((x + sin(y * 0.23 + seed) * 1.5) / 5);
        const clumpY = floor((y + cos(x * 0.21 - seed) * 1.5) / 4);
        const clumpTone = (hash2D(clumpX, clumpY + seed * 7) - 0.5) * 0.24;
        const subEdge = ((x + clumpY * 2) % 5 === 0) && ((y + clumpX) % 4 === 3);
        const n = hash2D(x, y);
        const rimFactor = clamp((dx * facingDir * 0.52 - dy * 0.48 + (d2 / lim) * 0.28), -0.65, 1.0);
        const warmth = sunWarmth(x, y, sunX, sunY);

        const isOuterEdge = d2 > lim - 0.14;
        if (isOuterEdge && rimFactor < 0.24) {
          setPx(surf, x, y, COL.leaf0);
          continue;
        }

        let shade = 0.24 + rimFactor * 0.34 + warmth * 0.14 + clumpTone + (n - 0.5) * 0.09;
        if (subEdge && rimFactor < 0.35) shade -= 0.18; // crisp dark leaf-pocket crevice
        const bellyLine = 0.34 + sin(dx * 3.1 + seed) * 0.14;
        if (dy > bellyLine) shade -= min(0.22, (dy - bellyLine) * 0.55); // smooth curved tropical canopy underside
        if (isOuterEdge && rimFactor >= 0.40) shade += 0.28; // sunlit golden-sage leaf tips!

        setPx(surf, x, y, pickRamp(LEAF_RAMP, shade, x, y, 0.38));
      }
    }
  }

  // Draws authentic Cambodian sugar palm (Borassus flabellifer) with fan fronds
  function drawSugarPalm(surf, baseX, baseY, topX, topY, frondR, sunX, sunY, seed, curveBow) {
    const steps = max(48, round(abs(baseY - topY) * 1.6));
    const bow = curveBow === undefined ? (baseX < sunX ? -12 : 12) : curveBow;
    const ctrlX = (baseX + topX) * 0.5 + bow;
    const ctrlY = (baseY + topY) * 0.48;
    const facingDir = topX < sunX ? 1 : -1;

    // Curved slender ringed trunk tapering cleanly toward the crown
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const omt = 1 - t;
      const px = omt * omt * baseX + 2 * omt * t * ctrlX + t * t * topX;
      const py = omt * omt * baseY + 2 * omt * t * ctrlY + t * t * topY;
      const hw = t < 0.18 ? 2.6 : (t < 0.65 ? 1.8 : 1.2);
      const x0 = floor(px - hw);
      const x1 = round(px + hw);
      const y = round(py);
      const ring = (i % 5 === 0) ? -0.14 : 0;

      for (let x = x0; x <= x1; x++) {
        const isSun = (facingDir > 0 && x === x1) || (facingDir < 0 && x === x0);
        const edge = (x === x0 && facingDir > 0) || (x === x1 && facingDir < 0);
        const tVal = isSun ? (0.68 + sunWarmth(x, y, sunX, sunY) * 0.24) : (edge ? 0.08 : 0.30 + ring);
        setPx(surf, x, y, pickRamp(PALM_RAMP, tVal, x, y, 0.3));
      }
      setPx(surf, x0 - 1, y, COL.outline);
      setPx(surf, x1 + 1, y, COL.outline);
    }

    // Authentic lush Borassus fan-palm crown: dark shadow core tucked BEHIND fronds
    const frondCount = 11;
    const warmth = sunWarmth(topX, topY, sunX, sunY);
    const hubRx = max(5, round(frondR * 0.25));
    const hubRy = max(4, round(frondR * 0.22));
    for (let dy = -hubRy; dy <= hubRy; dy++) {
      for (let dx = -hubRx; dx <= hubRx; dx++) {
        const d2 = (dx * dx) / (hubRx * hubRx) + (dy * dy) / (hubRy * hubRy);
        if (d2 > 1.0) continue;
        const sunSide = dx * facingDir > 0 && dy < 0;
        const col = d2 > 0.65 && sunSide ? COL.leaf2 : (dy > 1 ? COL.outline : COL.leaf0);
        setPx(surf, round(topX + dx), round(topY + 1 + dy), col);
      }
    }

    // Back-to-front: draw petioles & dark-filled palmate fan wedges, then crisp pointed tips
    for (let f = 0; f < frondCount; f++) {
      const ang = -Math.PI + (f / (frondCount - 1)) * Math.PI * 1.48 - 0.72 + (hash2D(seed, f) - 0.5) * 0.14;
      const len = frondR * (0.78 + hash2D(f, seed + 3) * 0.30);
      const petX = topX + cos(ang) * len * 0.44;
      const petY = topY + sin(ang) * len * 0.42 + (sin(ang) > 0 ? 3 : -1);
      const perpX = -sin(ang);
      const perpY = cos(ang);

      // Slightly thicker leaf stalk (petiole) linking crown hub cleanly into fan wedge
      drawLine(surf, topX, topY, petX, petY, COL.palm1);
      drawLine(surf, topX + perpX * 0.9, topY + perpY * 0.9, petX, petY, COL.leaf0);

      // Dark-filled palmate fan wedge (solid 2-3px base expanding across frond throat)
      const wedgeLen = len * 0.54;
      const wedgeSteps = max(6, round(wedgeLen));
      for (let s = 0; s <= wedgeSteps; s++) {
        const u = s / wedgeSteps;
        const halfSpread = 1.4 + u * (len * 0.36);
        const cxW = petX + cos(ang) * (u * wedgeLen);
        const cyW = petY + sin(ang) * (u * wedgeLen) + u * u * 1.6;
        const isSunFace = (cos(ang) * facingDir > -0.1) || sin(ang) < -0.35;
        const span = round(halfSpread);
        for (let k = -span; k <= span; k++) {
          const wx = round(cxW + perpX * k);
          const wy = round(cyW + perpY * k);
          // Small serrated notches at outer wedge lip between ribs
          if (u > 0.78 && ((k + f) & 3) === 0) continue;
          const rim = abs(k) >= span - 1 && isSunFace;
          const col = rim && u > 0.45
            ? pickRamp(LEAF_RAMP, 0.52 + warmth * 0.24, wx, wy, 0.22)
            : (u < 0.38 || (k * perpY > 0.5) ? COL.leaf0 : COL.leaf1);
          setPx(surf, wx, wy, col);
        }
      }

      // Palmate fan of 7 stiff pointed serrated blades radiating cleanly beyond wedge
      for (let b = -3; b <= 3; b++) {
        const bAng = ang + b * 0.19;
        const bLen = len * (0.64 - abs(b) * 0.055);
        const bx = petX + cos(bAng) * bLen;
        const by = petY + sin(bAng) * bLen + 3;
        const dx = bx - petX;
        const dy = by - petY;
        const bladeSteps = max(8, round(Math.sqrt(dx * dx + dy * dy)));
        for (let s = 0; s <= bladeSteps; s++) {
          const u = s / bladeSteps;
          const sx = round(petX + dx * u);
          const sy = round(petY + dy * u + u * u * 2.4);
          const isSunBlade = (cos(bAng) * facingDir > -0.05) || sin(bAng) < -0.32;
          const col = (u > 0.62 && isSunBlade)
            ? pickRamp(LEAF_RAMP, 0.70 + warmth * 0.24, sx, sy, 0.22)
            : (u > 0.32 ? COL.leaf2 : COL.leaf1);
          setPx(surf, sx, sy, col);
          // 2px dark blade backing on base/mid section so silhouette reads lush, never spindly
          if (u < 0.74) {
            setPx(surf, sx, sy + 1, COL.leaf0);
            if (u < 0.42 && abs(b) <= 1) {
              setPx(surf, sx + (facingDir < 0 ? 1 : -1), sy, COL.leaf0);
            }
          }
        }
      }

      // Subtle warm dawn tip catch at outer frond center rib
      const endX = petX + cos(ang) * (len * 0.64);
      const endY = petY + sin(ang) * (len * 0.64) + 5;
      blendPx(surf, round(endX), round(endY), COL.leafRim2, warmth * 0.32);
    }
  }

  // Draws faceted grey-brown mossy bank boulder solidly seated on emergent flank land
  function drawMossyBoulder(surf, cx, baseY, rx, ry, sunX, sunY, seed) {
    const x0 = max(0, floor(cx - rx - 1));
    const x1 = min(W - 1, round(cx + rx + 1));
    const yTop = max(0, floor(baseY - ry));
    const facingDir = cx < sunX ? 1 : -1;

    for (let y = yTop; y <= baseY; y++) {
      const uy = (baseY - y) / max(1, ry); // 0 at base .. 1 at crest
      for (let x = x0; x <= x1; x++) {
        const dx = (x - cx) / max(1, rx);
        const facet = sin(dx * 3.1 + seed) * 0.14;
        const cap = pow(max(0, 1 - dx * dx), 0.62) + facet;
        if (uy > cap) continue;

        const isEdge = uy > cap - 0.14 || y === yTop;
        if (isEdge && uy > 0.35 && hash2D(x, y + seed) > 0.28) {
          setPx(surf, x, y, (dx * facingDir > 0.15) ? COL.moss3 : COL.moss1);
        } else if (y === baseY) {
          setPx(surf, x, y, COL.wet0);
        } else {
          const lit = (dx * facingDir) * 0.28 + uy * 0.32 + (hash2D(x >> 1, y >> 1) - 0.5) * 0.14;
          setPx(surf, x, y, pickRamp(LAT_RAMP, 0.12 + lit, x, y, 0.3));
        }
      }
    }
  }

  function drawFlankingJungle(surf, moatTopY, sunX, sunY) {
    // 1. Asymmetric misty distant dipterocarp ridge (taller/denser LEFT, lower/airier RIGHT)
    const mistL = [
      [14, 224, 62, 84], [74, 236, 58, 72], [134, 250, 56, 62],
      [188, 272, 46, 48], [220, 294, 30, 34]
    ];
    const mistR = [
      [1264, 248, 58, 64], [1198, 264, 56, 52], [1132, 278, 48, 44],
      [1078, 294, 34, 34]
    ];
    for (let i = 0; i < mistL.length; i++) {
      drawLeafCluster(surf, mistL[i][0], mistL[i][1], mistL[i][2], mistL[i][3], sunX, sunY, true, i * 3 + 1);
    }
    for (let i = 0; i < mistR.length; i++) {
      drawLeafCluster(surf, mistR[i][0], mistR[i][1], mistR[i][2], mistR[i][3], sunX, sunY, true, i * 4 + 17);
    }

    // 2. Single clean asymmetric Borassus sugar palm set (5 LEFT, 4 RIGHT; zero mirror clone!)
    drawSugarPalm(surf, 28, 346, 40, 148, 28, sunX, sunY, 11, -14);
    drawSugarPalm(surf, 74, 345, 62, 184, 24, sunX, sunY, 22, 10);
    drawSugarPalm(surf, 124, 346, 136, 166, 27, sunX, sunY, 33, -10);
    drawSugarPalm(surf, 174, 345, 166, 214, 22, sunX, sunY, 44, 8);
    drawSugarPalm(surf, 216, 344, 206, 242, 18, sunX, sunY, 55, 6);

    drawSugarPalm(surf, 1062, 344, 1076, 232, 20, sunX, sunY, 67, -8);
    drawSugarPalm(surf, 1122, 345, 1108, 188, 25, sunX, sunY, 79, 13);
    drawSugarPalm(surf, 1190, 345, 1206, 174, 26, sunX, sunY, 91, -11);
    drawSugarPalm(surf, 1246, 346, 1230, 206, 23, sunX, sunY, 103, 9);

    // 3. Asymmetric layered emerald-olive rain-tree & banyan canopy domes
    const domesL = [
      [12, 274, 52, 62], [68, 286, 48, 52], [122, 298, 44, 44],
      [172, 308, 38, 36], [216, 318, 30, 28], [244, 326, 20, 18],
      [34, 324, 54, 26], [108, 328, 48, 24], [182, 332, 36, 16]
    ];
    const domesR = [
      [1264, 296, 46, 46], [1206, 306, 46, 40], [1152, 312, 38, 34],
      [1098, 318, 34, 28], [1052, 326, 24, 20],
      [1242, 330, 48, 22], [1166, 332, 42, 18], [1096, 334, 32, 14]
    ];
    for (let i = 0; i < domesL.length; i++) {
      drawLeafCluster(surf, domesL[i][0], domesL[i][1], domesL[i][2], domesL[i][3], sunX, sunY, false, i * 5 + 7);
    }
    for (let i = 0; i < domesR.length; i++) {
      drawLeafCluster(surf, domesR[i][0], domesR[i][1], domesR[i][2], domesR[i][3], sunX, sunY, false, i * 6 + 23);
    }

    // 4. Sculpted mossy boulders & shoreline reeds seated solidly on emergent bank land
    const boulders = [
      [30, 16, 8, 1], [86, 11, 6, 3], [156, 13, 6, 5],
      [1104, 12, 6, 7], [1178, 14, 7, 9], [1248, 17, 8, 11]
    ];
    for (let i = 0; i < boulders.length; i++) {
      const b = boulders[i];
      const by = northBankBotY(b[0], moatTopY) - 1;
      drawMossyBoulder(surf, b[0], by, b[1], b[2], sunX, sunY, b[3]);
    }

    const reedXsL = [16, 48, 72, 108, 140, 176, 202];
    const reedXsR = [1074, 1094, 1130, 1160, 1200, 1232, 1262];
    for (let i = 0; i < reedXsL.length; i++) {
      const rxL = reedXsL[i];
      const byL = northBankBotY(rxL, moatTopY) - 1;
      const hL = 6 + ((i * 5) % 9);
      drawLine(surf, rxL, byL, rxL + (i & 1 ? 2 : -2), byL - hL, COL.leaf3);
      drawLine(surf, rxL + 3, byL, rxL + 6, byL - hL + 3, COL.leafRim0);

      const rxR = reedXsR[i];
      const byR = northBankBotY(rxR, moatTopY) - 1;
      const hR = 5 + ((i * 3) % 8);
      drawLine(surf, rxR, byR, rxR + (i & 1 ? -2 : 2), byR - hR, COL.leaf3);
      drawLine(surf, rxR - 3, byR, rxR - 6, byR - hR + 2, COL.leafRim0);
    }
  }

  /* ------------------------------------------------------------------------
     Layer 6: Bayer-Dithered Inverted Mirror Reflection in the Moat
     ------------------------------------------------------------------------ */

  function renderMoatReflection(ctx, srcSurf, moatTopY, southBankFn) {
    const reflTop = moatTopY + 1; // y=347 seamless join against wet waterline
    const reflBot = 566;
    const reflH = reflBot - reflTop;
    const vScale = 0.776; // central hero tower peak y=96 -> ry=540 exactly!

    // Read Pass 1's dawn moat water pixels underneath so reflections blend seamlessly
    let dstImg;
    let hasLiveBackdrop = false;
    try {
      dstImg = ctx.getImageData(0, reflTop, W, reflH);
      hasLiveBackdrop = true;
    } catch (e) {
      dstImg = ctx.createImageData(W, reflH);
    }
    const dst = dstImg.data;
    const src = srcSurf.data;

    const wDeep = COL.waterDeep;
    const wMid = COL.waterMid;
    const wWarm = COL.waterWarm;

    for (let ry = reflTop; ry < reflBot; ry++) {
      const localY = ry - reflTop;
      const dist = ry - moatTopY; // distance south of waterline (1..219)
      const tDist = clamp(dist / 196, 0, 1);

      // Source row mirrored vertically across MOAT_TOP_Y with subtle wave compression
      const syFloat = moatTopY - dist / vScale;
      const syBase = round(syFloat);
      if (syBase < 0 || syBase >= moatTopY) continue;

      // Incommensurate dual-frequency organic lake shimmer (no regular sawtooth zigzags!)
      const rippleAmp = 0.35 + tDist * 1.75;
      const slowWave = sin(dist * 0.43 + sin(dist * 0.19) * 1.8) * 0.56;
      const fastWave = sin(dist * 1.13 + dist * dist * 0.002) * 0.44;
      const rowWave = (slowWave + fastWave) * rippleAmp;

      // Soft dawn moat atmospheric tint target shifts rose-plum -> mauve -> deep indigo
      const targetR = tDist < 0.45
        ? wWarm[0] + (wMid[0] - wWarm[0]) * (tDist / 0.45)
        : wMid[0] + (wDeep[0] - wMid[0]) * ((tDist - 0.45) / 0.55);
      const targetG = tDist < 0.45
        ? wWarm[1] + (wMid[1] - wWarm[1]) * (tDist / 0.45)
        : wMid[1] + (wDeep[1] - wMid[1]) * ((tDist - 0.45) / 0.55);
      const targetB = tDist < 0.45
        ? wWarm[2] + (wMid[2] - wWarm[2]) * (tDist / 0.45)
        : wMid[2] + (wDeep[2] - wMid[2]) * ((tDist - 0.45) / 0.55);

      // Smooth fade curve southward (high clarity near waterline, dissolving past y=536)
      const baseFade = 0.86 * (1 - pow(clamp(dist / 212, 0, 1), 1.40));
      const bandSheen = 0.91 + 0.09 * cos(dist * 0.46);

      for (let x = 0; x < W; x++) {
        // Never overwrite emergent north flank banks or dry south foreground land
        if (ry <= northBankBotY(x, moatTopY) || ry >= southBankFn(x) - 1) continue;

        const isFlank = (x < 240 || x > 1040) ? 1.18 : 1.0;
        const microWave = sin(dist * 0.77 + x * 0.013) * (rippleAmp * 0.32 * isFlank);
        const sx = clamp(x + round(rowWave * isFlank + microWave), 0, W - 1);
        const sIdx = (syBase * W + sx) * 4;
        const sa = src[sIdx + 3];

        if (sa < 128) continue;

        const sr = src[sIdx];
        const sg = src[sIdx + 1];
        const sb = src[sIdx + 2];

        // Warm sunrise pixels (gopura arch & golden lotus rims) shimmer brightest down the moat
        const isGolden = sr > sb + 30 && sr > 155;
        const goldenBoost = isGolden ? 0.22 : 0;
        const centerPathBoost = (abs(x - 640) < 34 && syBase >= 296) ? 0.14 : 0;

        // Soft vertical feathering at very tip (dist > 160) with delicate Bayer ripple streaks
        let alpha = clamp((baseFade + goldenBoost + centerPathBoost) * bandSheen, 0, 0.92);
        const bayer = bayerVal(x, ry);
        if (dist > 162) {
          const tipT = (dist - 162) / 48;
          if (bayer + 0.5 > 1 - tipT * 0.72 && (sin(dist * 0.9 + x * 0.04) < 0.2)) {
            continue; // delicate organic ripple thinning instead of hard horizontal cutoff
          }
        }

        // Mix reflected temple tone into calm dawn moat atmospheric tint
        const tintMix = clamp(0.18 + tDist * 0.44 - (isGolden ? 0.16 : 0), 0.06, 0.68);
        const rr = sr * (1 - tintMix) + targetR * tintMix;
        const rg = sg * (1 - tintMix) + targetG * tintMix;
        const rb = sb * (1 - tintMix) + targetB * tintMix;

        const dIdx = (localY * W + x) * 4;
        let outR;
        let outG;
        let outB;
        if (hasLiveBackdrop && dst[dIdx + 3] > 0) {
          outR = dst[dIdx] * (1 - alpha) + rr * alpha;
          outG = dst[dIdx + 1] * (1 - alpha) + rg * alpha;
          outB = dst[dIdx + 2] * (1 - alpha) + rb * alpha;
        } else {
          outR = rr;
          outG = rg;
          outB = rb;
        }

        // Gentle 16-bit Bayer ordered quantization (silky steps, zero noisy holes)
        const q = 8;
        dst[dIdx] = clamp(round((outR + bayer * q) / 4) * 4, 0, 255);
        dst[dIdx + 1] = clamp(round((outG + bayer * q) / 4) * 4, 0, 255);
        dst[dIdx + 2] = clamp(round((outB + bayer * q) / 4) * 4, 0, 255);
        dst[dIdx + 3] = 255;
      }
    }

    ctx.putImageData(dstImg, 0, reflTop);

    // Subtle crisp dawn water shimmer lines under glowing gopura arch & embankment lip
    ctx.fillStyle = HEX.meniscus2;
    for (let i = 0; i < 14; i++) {
      const ry = reflTop + 1 + i * 3 + (i > 6 ? (i - 6) : 0);
      const halfLen = max(4, round(24 - i * 1.15));
      const shift = round(sin(i * 1.4) * 3);
      ctx.globalAlpha = clamp(0.56 - i * 0.032, 0.14, 0.6);
      ctx.fillRect(640 + shift - halfLen, ry, halfLen * 2, 1);
    }

    // Ultra-delicate pale lavender-rose meniscus sheen lines hugging y=349..354
    ctx.fillStyle = HEX.meniscus0;
    ctx.globalAlpha = 0.24;
    for (let x = 230; x <= 1050; x += 26) {
      const len = 8 + ((x * 7) % 14);
      const ry = reflTop + 1 + ((x * 3) % 5);
      ctx.fillRect(x, ry, len, 1);
    }
    ctx.globalAlpha = 1;
  }

  /* ------------------------------------------------------------------------
     Pass 2 Entry Point
     ------------------------------------------------------------------------ */

  function renderPass2(ctx) {
    if (!ctx) return;
    ctx.imageSmoothingEnabled = false;
    ctx.globalAlpha = 1;

    const A = PC.AngkorWatPasses || {};
    const moatTopY = typeof A.MOAT_TOP_Y === 'number' ? round(A.MOAT_TOP_Y) : 346;
    const sunX = typeof A.SUN_X === 'number' ? round(A.SUN_X) : 640;
    const sunY = typeof A.SUN_Y === 'number' ? round(A.SUN_Y) : 276;
    const tcx = (A.TOWER_CX && A.TOWER_CX.length === 5) ? A.TOWER_CX : DEFAULT_TOWER_CX;
    const southBankFn = typeof A.southBankY === 'function' ? A.southBankY : southBankYFallback;

    const surf = createSurface(W, SRC_H);

    // 1. Five iconic corbeled Khmer lotus-bud prang towers (back-to-front depth)
    drawLotusTower(surf, tcx[0], 192, 260, 22, 6, sunX, sunY, 1, false);
    drawLotusTower(surf, tcx[4], 192, 260, 22, 6, sunX, sunY, 2, false);
    drawLotusTower(surf, tcx[1], 146, 252, 27, 7, sunX, sunY, 3, false);
    drawLotusTower(surf, tcx[3], 146, 252, 27, 7, sunX, sunY, 4, false);
    drawLotusTower(surf, tcx[2], 96, 246, 35, 9, sunX, sunY, 5, true);

    // 2. Upper sanctuary connecting cloisters & middle second-enclosure terrace
    drawUpperTerraceComplex(surf, tcx, sunX, sunY);
    drawMiddleTerraceGallery(surf, sunX, sunY);

    // 3. Outer enclosure gallery wings, flanking libraries & corner pavilions
    drawOuterEnclosureWings(surf, moatTopY, sunX, sunY);

    // 4. Grand central western entrance gopura with glowing sunrise arch
    drawWesternGopura(surf, moatTopY, sunX, sunY);

    // 5. Continuous weathered laterite moat embankment & wet waterline
    drawLateriteEmbankment(surf, moatTopY, sunX, sunY);

    // 6. Lush flanking tropical jungle canopy & Cambodian sugar palms
    drawFlankingJungle(surf, moatTopY, sunX, sunY);

    // Blit temple + jungle onto main canvas via reusable temporary surface
    const offCanvas = document.createElement('canvas');
    offCanvas.width = W;
    offCanvas.height = SRC_H;
    const offCtx = offCanvas.getContext('2d');
    offCtx.imageSmoothingEnabled = false;
    const imgData = offCtx.createImageData(W, SRC_H);
    imgData.data.set(surf.data);
    offCtx.putImageData(imgData, 0, 0);
    ctx.drawImage(offCanvas, 0, 0);

    // 7. Mathematically inverted rippled Bayer-dithered moat reflection (y=348..540)
    renderMoatReflection(ctx, surf, moatTopY, southBankFn);

    // Release temporary offscreen surface immediately
    offCanvas.width = 0;
    offCanvas.height = 0;
    ctx.globalAlpha = 1;
  }

  PC.AngkorWatPasses.gopuraGlow = GOPURA_GLOW;
  PC.AngkorWatPasses.dawnLanterns = DAWN_LANTERNS;
  PC.AngkorWatPasses.pass2 = renderPass2;
})(window);
