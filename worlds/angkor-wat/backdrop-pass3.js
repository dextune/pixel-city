/* ==========================================================================
   World Pack: Angkor Wat, Cambodia — backdrop-pass3.js (Round 2 Overhaul)
   Track B — Monumental Heritage Citadel (1280x720 handcrafted 16-bit art)
   Five-Lotus Temple, Naga Causeway, Lotus Moat & Banyan Ruins at Dawn
   - Registers SceneComposer.defineBackdrop('angkor-wat', ...)
   - Round 2 fixes:
     * C1: Ceremonial diagonal Seven-Headed Naga causeway routed straight
           across the moat into the Western Gopura stairs:
           [[608, 346], [672, 346], [518, 596], [358, 596]]
     * C2: Serene, low-contrast perspective-foreshortened Khmer sandstone
           terrace converging gently toward (640, 346) with Bayer-dithered
           mossy turf shoulders (replaces rigid flat brick wall).
     * C3: Grounded shallow reeds & pebble shoal beside wading egret at y=552..562;
           relocated lotus skiff lane x=880..1130, y=474..496 kept clear.
     * C5: Ta Prohm banyan gallery arch with 3/4 shaded west return wall,
           corbeled Khmer doorway with dithered dawn bounce, flattened flaring
           silver-ash buttress roots grounded in mossy rubble, and jagged
           multi-tier Bayer-dithered pixel leaf canopy matching Pass 2 jungle.
     * C6/M7: Fierce sculpted 3/4 flared spade/fan Seven-Headed cobra Naga
              hoods curving into smooth diagonal sandstone serpent balustrades
              with zero zebra striping; unified stone ramp into south terrace.
     * C7: Flush mossy octagonal Khmer shrine courtyard inlay matching the
           terrace palette (no bright peach coin pancake).
     * M3: Lush overlapping curved palmate Borassus sugar palm crowns grounded
           on mossy hillocks (y=612..674, zero pinwheels or clipped bases).
     * M6: Organic varying-height dark-olive mossy turf, ferns & asymmetrically
           grouped angular sandstone chunks framing lower corners.
     * M11: Every single lotus blossom sits squarely atop its own supporting
            foreshortened lily pad, strictly inside y < southBankY(x) and clear
            of palm crowns and eastern ruins.
   - Pure hex color tokens only, integer coordinates, zero canvas blur/fades.
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity = global.PixelCity || {};
  const passesRef = PC.AngkorWatPasses = PC.AngkorWatPasses || {};

  const W = 1280;
  const H = 720;
  const VPX = 640;
  const VPY = 346;

  const floor = Math.floor;
  const round = Math.round;
  const min = Math.min;
  const max = Math.max;
  const abs = Math.abs;
  const sin = Math.sin;
  const cos = Math.cos;
  const sqrt = Math.sqrt;
  const pow = Math.pow;

  const BAYER4 = [
    -0.46875,  0.03125, -0.34375,  0.15625,
     0.28125, -0.21875,  0.40625, -0.09375,
    -0.28125,  0.21875, -0.40625,  0.09375,
     0.46875, -0.03125,  0.34375, -0.15625
  ];

  function clamp(v, lo, hi) {
    return v < lo ? lo : (v > hi ? hi : v);
  }

  function smoothstep(e0, e1, x) {
    const t = clamp((x - e0) / (e1 - e0 || 1), 0, 1);
    return t * t * (3 - 2 * t);
  }

  function hash2D(ix, iy) {
    if (PC.MathUtils && typeof PC.MathUtils.hash2D === 'function') {
      return PC.MathUtils.hash2D(ix | 0, iy | 0);
    }
    let n = (Math.imul(ix | 0, 374761393) + Math.imul(iy | 0, 668265263)) | 0;
    n = Math.imul(n ^ (n >>> 13), 1274126177);
    return ((n ^ (n >>> 16)) >>> 0) * 2.3283064365386963e-10;
  }

  function bayerAt(x, y) {
    if (PC.ShaderKit && typeof PC.ShaderKit.bayerAt === 'function') {
      return PC.ShaderKit.bayerAt(x, y);
    }
    return BAYER4[((y & 3) << 2) | (x & 3)];
  }

  function vnoise(x, y) {
    const ix = floor(x);
    const iy = floor(y);
    const fx = x - ix;
    const fy = y - iy;
    const ux = fx * fx * (3 - 2 * fx);
    const uy = fy * fy * (3 - 2 * fy);
    const a = hash2D(ix, iy);
    const b = hash2D(ix + 1, iy);
    const c = hash2D(ix, iy + 1);
    const d = hash2D(ix + 1, iy + 1);
    return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
  }

  function fbm2(x, y) {
    if (PC.ShaderKit && typeof PC.ShaderKit.fbm2 === 'function') {
      return PC.ShaderKit.fbm2(x, y);
    }
    return 0.6667 * vnoise(x, y) + 0.3333 * vnoise(x * 2.03 + 17.1, y * 2.01 + 9.7);
  }

  // --------------------------------------------------------------------------
  // Locked Stage-0 Walkable & Structural Coordinates (Round 2: C1 re-routed)
  // --------------------------------------------------------------------------
  const NAGA_CAUSEWAY = [
    [608, 346],
    [672, 346],
    [518, 596],
    [358, 596]
  ];

  const SOUTH_MOAT_BANK = [
    [180, 586],
    [855, 586],
    [875, 692],
    [118, 692]
  ];

  const BANYAN_SHRINE_WALK = [
    [825, 590],
    [1085, 590],
    [1085, 692],
    [825, 692]
  ];

  const SKY_POLY = [
    [0, 0],
    [1280, 0],
    [1280, 290],
    [0, 290]
  ];

  const TEMPLE_POLY = [
    [220, 96],
    [1060, 96],
    [1060, 346],
    [220, 346]
  ];

  const MOAT_POLY = [
    [0, 346],
    [1280, 346],
    [1280, 572],
    [0, 572]
  ];

  const BANK_POLY = [
    [0, 556],
    [1280, 556],
    [1280, 720],
    [0, 720]
  ];

  const RUINS_POLY = [
    [1085, 448],
    [1280, 448],
    [1280, 720],
    [1085, 720]
  ];

  const SHRINE_CX = 935;
  const SHRINE_CY = 620;

  // Protected reflection, pulled-back skiff lane & wading egret shoal sightlines
  const REFLECT_WEST_TOWERS = { x0: 365, x1: 550, y0: 348, y1: 452 };
  const REFLECT_EAST_TOWERS = { x0: 715, x1: 915, y0: 348, y1: 452 };
  const SKIFF_LANE = { x0: 860, x1: 1086, y0: 468, y1: 504 };
  const EGRET_SHOAL = { x0: 712, x1: 748, y0: 546, y1: 562 };

  // Four fierce 7-headed Naga hood anchors strictly outside walkable edges
  const NAGA_HOODS = {
    farLeft:   { x: 594, y: 352, scale: 0.44, side: -1 },
    farRight:  { x: 684, y: 352, scale: 0.44, side:  1 },
    nearLeft:  { x: 344, y: 596, scale: 1.00, side: -1 },
    nearRight: { x: 532, y: 596, scale: 1.00, side:  1 }
  };

  function localSouthBankY(x) {
    const xx = clamp(x, 0, W);
    return round(
      565 +
      sin(xx * 0.008) * 4.2 +
      sin(xx * 0.023) * 2.2 +
      sin(xx * 0.061 + 0.7) * 0.8
    );
  }

  function southBankY(x) {
    if (passesRef && typeof passesRef.southBankY === 'function' && passesRef.southBankY !== southBankY) {
      return clamp(round(passesRef.southBankY(x)), 540, 580);
    }
    return localSouthBankY(x);
  }

  // Exact diagonal causeway edges matching [[608,346],[672,346],[518,596],[358,596]]
  function causewayLeftX(y) {
    const t = clamp((y - 346) / 250, 0, 1);
    return 608 - 250 * t;
  }

  function causewayRightX(y) {
    const t = clamp((y - 346) / 250, 0, 1);
    return 672 - 154 * t;
  }

  // Export non-destructive helpers for sibling scripts
  if (typeof passesRef.southBankY !== 'function') {
    passesRef.southBankY = localSouthBankY;
  }
  passesRef.causewayLeftX = causewayLeftX;
  passesRef.causewayRightX = causewayRightX;
  passesRef.causewayPoly = NAGA_CAUSEWAY;
  passesRef.nagaHoodAnchors = NAGA_HOODS;
  passesRef.regions = {
    sky: SKY_POLY,
    temple: TEMPLE_POLY,
    moat: MOAT_POLY,
    causeway: NAGA_CAUSEWAY,
    bank: BANK_POLY,
    ruins: RUINS_POLY,
    walkable: [NAGA_CAUSEWAY, SOUTH_MOAT_BANK, BANYAN_SHRINE_WALK]
  };

  // --------------------------------------------------------------------------
  // Harmonized Khmer Dawn Palette (plum-bronze stone, serene moss, silver bark)
  // --------------------------------------------------------------------------
  const PAL = {
    ink: '#1a1522',
    voidDeep: '#15121d',
    dawnPlum: '#2b2033',
    dawnRose: '#6e4552',
    dawnApricot: '#c98863',
    dawnGold: '#f0be7a',

    // Deepened moat waterline & horizontal ripple accents
    waterAbyss: '#121b28',
    waterDeep: '#1a2738',
    waterSheen: '#4d586b',
    waterRippleWarm: '#a67665',

    // Lush atmospheric Khmer mossy turf (matches Pass 2 jungle greens!)
    earthInk: '#121c18',
    earthDeep: '#18261d',
    earthDark: '#203324',
    mossAbyss: '#16281f',
    mossDeep: '#213826',
    mossDark: '#2e4a2d',
    mossMid: '#3d5e34',
    mossWarm: '#52733b',
    mossLit: '#6f8f48',
    mossDawn: '#93a659',

    // Unified serene Khmer sandstone/laterite terrace & causeway ramp
    // (Low-contrast grout so saffron monks & heritage props read instantaneously!)
    groutSoft: '#494145',
    groutMid: '#52494b',
    terrace0: '#4f4649',
    terrace1: '#594e4f',
    terrace2: '#635756',
    terrace3: '#6e605c',
    terrace4: '#7a6961',
    terrace5: '#877368',
    terrace6: '#947e6e',
    terrace7: '#a38975',

    // Subtle weathered rose-laterite accent slabs (soft & earthy, never bright brick)
    latSoft0: '#5e4544',
    latSoft1: '#6e4f49',
    latSoft2: '#7e5a50',
    latSoft3: '#8f6758',

    // Architectural plum-bronze-ochre stone (bridges Pass 2 temple <-> Pass 3 foreground)
    stoneInk: '#1c1622',
    stoneAbyss: '#28202c',
    stoneWet: '#1a2224',
    stoneWetMid: '#283330',
    stoneShade: '#3d333d',
    stoneMid: '#52464c',
    stoneOchre: '#6b5b58',
    stoneWarm: '#877164',
    stoneLit: '#a68c74',
    stoneSun: '#c4a480',
    stoneGold: '#e3be8d',

    // Ta Prohm silk-cotton (Tetrameles nudiflora) pale silver-ash buttress roots
    rootInk: '#1e1b26',
    rootAbyss: '#33303d',
    rootDark: '#4d4854',
    rootMid: '#69626a',
    rootAsh: '#877e80',
    rootSilver: '#a89d97',
    rootPale: '#c9bbb0',
    rootRim: '#e6d2bc',

    // Pass 2-matched jungle canopy, ferns, reeds & palmate sugar palm fronds
    leafInk: '#101c1a',
    leafAbyss: '#162922',
    leafDark: '#203a2a',
    leafMid: '#2e5033',
    leafBright: '#42693a',
    leafLit: '#608745',
    leafDawn: '#8ea356',
    leafRimGold: '#baa962',

    reedDark: '#233627',
    reedMid: '#3a5234',
    reedLit: '#667a44',
    reedTip: '#b0965e',

    // Sugar palm (Borassus) ringed trunks
    palmInk: '#1b151e',
    palmDark: '#2d222b',
    palmMid: '#433338',
    palmWarm: '#5f4743',
    palmLit: '#866251',
    palmRim: '#bd8765',
    palmFruit: '#2d1e24',
    palmFruitLit: '#543536',

    // Lotus pads & sacred cupped pink/ivory blossoms
    padShadow: '#111e26',
    padRim: '#182e29',
    padDark: '#224234',
    padMid: '#335d42',
    padBright: '#4a7b52',
    padLit: '#6c9864',
    padDew: '#d4b492',
    lotusStem: '#2b4d32',
    lotusBase: '#662841',
    lotusDeep: '#943c5e',
    lotusMid: '#c46282',
    lotusPink: '#e697b0',
    lotusPale: '#f5c6d4',
    lotusIvory: '#fceee8',
    lotusStamen: '#eebf52',

    // Subtle localized shrine warmth
    shrineHint: '#b37a4b'
  };

  const MOSS_RAMP = [
    PAL.earthInk,
    PAL.earthDeep,
    PAL.mossAbyss,
    PAL.mossDeep,
    PAL.mossDark,
    PAL.mossMid,
    PAL.mossWarm,
    PAL.mossLit
  ];

  const TERRACE_RAMP = [
    PAL.terrace0,
    PAL.terrace1,
    PAL.terrace2,
    PAL.terrace3,
    PAL.terrace4,
    PAL.terrace5,
    PAL.terrace6,
    PAL.terrace7
  ];

  const CANOPY_RAMP = [
    PAL.leafInk,
    PAL.leafAbyss,
    PAL.leafDark,
    PAL.leafMid,
    PAL.leafBright,
    PAL.leafLit,
    PAL.leafDawn,
    PAL.leafRimGold
  ];

  // --------------------------------------------------------------------------
  // Zero-GC Integer Pixel Helpers
  // --------------------------------------------------------------------------
  function rect(ctx, x, y, w, h, col) {
    const rw = round(w);
    const rh = round(h);
    if (rw <= 0 || rh <= 0) return;
    ctx.fillStyle = col;
    ctx.fillRect(round(x), round(y), rw, rh);
  }

  function fillPoly(ctx, pts, col, alpha) {
    if (alpha !== undefined) ctx.globalAlpha = alpha;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(round(pts[0][0]), round(pts[0][1]));
    for (let i = 1; i < pts.length; i++) {
      ctx.lineTo(round(pts[i][0]), round(pts[i][1]));
    }
    ctx.closePath();
    ctx.fill();
    if (alpha !== undefined) ctx.globalAlpha = 1;
  }

  function fillEllipse(ctx, cx, cy, rx, ry, col, alpha) {
    if (rx <= 0 || ry <= 0) return;
    if (alpha !== undefined) ctx.globalAlpha = alpha;
    ctx.fillStyle = col;
    const icx = round(cx);
    const icy = round(cy);
    const iry = max(1, round(ry));
    const invRy2 = 1 / (ry * ry);
    for (let dy = -iry; dy <= iry; dy++) {
      const ny = dy * dy * invRy2;
      if (ny > 1) continue;
      const span = floor(rx * sqrt(1 - ny));
      ctx.fillRect(icx - span, icy + dy, span * 2 + 1, 1);
    }
    if (alpha !== undefined) ctx.globalAlpha = 1;
  }

  function fillDisk(ctx, cx, cy, r, col) {
    const ir = max(1, round(r));
    fillEllipse(ctx, cx, cy, ir, ir, col);
  }

  function drawLine1px(ctx, x0, y0, x1, y1, col) {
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

  function drawSlabSpan(ctx, x0, x1, y, h, col) {
    const ix0 = round(x0);
    const ix1 = round(x1);
    if (ix1 <= ix0) return;
    ctx.fillStyle = col;
    ctx.fillRect(ix0, round(y), ix1 - ix0, max(1, round(h)));
  }

  function invokeSiblingPass(fn, ctx, mask, cfg, kits) {
    if (typeof fn !== 'function') return;
    if (fn.length >= 4) {
      fn(ctx, mask, cfg, kits);
    } else {
      fn(ctx, cfg, kits);
    }
  }

  function addPolyIfMissing(mask, tag, poly) {
    if (!mask || !poly || poly.length < 3) return;
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    for (let i = 0; i < poly.length; i++) {
      const px = poly[i][0];
      const py = poly[i][1];
      if (px < minX) minX = px;
      if (py < minY) minY = py;
      if (px > maxX) maxX = px;
      if (py > maxY) maxY = py;
    }
    const existing = mask.getRegions ? mask.getRegions() : [];
    for (let e = 0; e < existing.length; e++) {
      const er = existing[e];
      if (
        er.tag === tag &&
        er.minX === minX &&
        er.minY === minY &&
        er.maxX === maxX &&
        er.maxY === maxY
      ) {
        return;
      }
    }
    mask.addPoly(tag, poly);
  }

  function ensureAngkorRegions(mask, cfg) {
    if (!mask) return;
    if (cfg && Array.isArray(cfg.regions)) {
      for (let i = 0; i < cfg.regions.length; i++) {
        const reg = cfg.regions[i];
        if (!reg || !reg.tag) continue;
        if (Array.isArray(reg.polygon) && reg.polygon.length >= 3) {
          addPolyIfMissing(mask, reg.tag, reg.polygon);
        }
      }
    }
    addPolyIfMissing(mask, 'sky', SKY_POLY);
    addPolyIfMissing(mask, 'temple', TEMPLE_POLY);
    addPolyIfMissing(mask, 'moat', MOAT_POLY);
    addPolyIfMissing(mask, 'causeway', NAGA_CAUSEWAY);
    addPolyIfMissing(mask, 'bank', BANK_POLY);
    addPolyIfMissing(mask, 'ruins', RUINS_POLY);
    addPolyIfMissing(mask, 'walkable', NAGA_CAUSEWAY);
    addPolyIfMissing(mask, 'walkable', SOUTH_MOAT_BANK);
    addPolyIfMissing(mask, 'walkable', BANYAN_SHRINE_WALK);
  }

  // Soft curved organic footprint of the serene Khmer sandstone terrace
  function terraceEdgeY(x, isNorth) {
    // Organic curved boundary flaring gently around Naga causeway (358..518)
    // and east incense shrine court (935), tapering smoothly toward ends
    if (isNorth) {
      let ny = 588;
      ny -= 4 * Math.exp(-((x - 438) * (x - 438)) / (118 * 118));
      ny -= 3 * Math.exp(-((x - 935) * (x - 935)) / (95 * 95));
      ny += 3 * smoothstep(285, 195, x) + 3 * smoothstep(1005, 1072, x);
      ny += sin(x * 0.019 + 0.4) * 1.4;
      return round(ny);
    }
    let sy = 671;
    sy += 6 * Math.exp(-((x - 438) * (x - 438)) / (135 * 135));
    sy += 5 * Math.exp(-((x - 935) * (x - 935)) / (108 * 108));
    sy -= 4 * Math.exp(-((x - 690) * (x - 690)) / (115 * 115));
    sy -= 5 * smoothstep(280, 190, x) + 5 * smoothstep(1000, 1068, x);
    sy += sin(x * 0.021 + 1.8) * 1.3;
    return round(sy);
  }

  function terraceCoverage(x, y) {
    const ny = terraceEdgeY(x, true);
    const sy = terraceEdgeY(x, false);
    if (y < ny - 4 || y > sy + 4) return 0;
    const westFade = smoothstep(166, 224, x);
    const eastFade = 1 - smoothstep(1024, 1074, x);
    const northFade = smoothstep(ny - 3, ny + 6, y);
    const southFade = 1 - smoothstep(sy - 5, sy + 3, y);
    return westFade * eastFade * northFade * southFade;
  }

  // --------------------------------------------------------------------------
  // Pass 2 Pre-Layer: Mossy Bank Base & Serene Perspective Sandstone Terrace
  // (C2 + C7 + Round 3 Coping Curb: painted BEFORE pass2 runs!)
  // --------------------------------------------------------------------------
  function drawSouthBankBase(ctx) {
    // 1. Lush undulating mossy tropical earth bank following southBankY(x)
    for (let x = 0; x < W; x += 2) {
      const sy = southBankY(x);
      for (let y = sy; y < H; y += 2) {
        const dt = clamp((y - sy) / 155, 0, 1);
        const nBroad = fbm2(x * 0.015 + 3.2, y * 0.036 + 7.4);
        const nFine = fbm2(x * 0.052 + 11.7, y * 0.095 + 1.9);
        const dawnPool = Math.exp(-((x - 520) * (x - 520)) / (380 * 380)) * (1 - dt * 0.35);
        const westShade = smoothstep(235, 25, x) * 0.24;
        const eastShade = smoothstep(1010, 1215, x) * 0.26;
        const botVignette = smoothstep(676, 720, y) * 0.18;
        const b = bayerAt(x >> 1, y >> 1) * 0.12;
        const lum = clamp(
          0.32 + nBroad * 0.28 + nFine * 0.14 + dawnPool * 0.16
          - westShade - eastShade - botVignette + b,
          0,
          0.99
        );
        const idx = min(MOSS_RAMP.length - 1, max(0, floor(lum * MOSS_RAMP.length)));
        ctx.fillStyle = MOSS_RAMP[idx];
        ctx.fillRect(x, y, 2, 2);
      }
    }

    // 2. Serene low-contrast perspective-foreshortened Khmer sandstone terrace (C2)
    //    Joints converge smoothly toward the Western Gopura vanishing point (640, 346)!
    drawPerspectiveKhmerTerrace(ctx);

    // 2b. Grounded irregular mossy stone coping curbs along curved north/south edges
    drawTerraceCopingCurb(ctx);

    // 3. Flush weathered octagonal shrine courtyard inlay matching terrace ramp (C7)
    drawShrineCourtyardApron(ctx);
  }

  function drawTerraceCopingCurb(ctx) {
    // South front coping curb blocks (3-4px tall beveled face + 1px contact shadow)
    // Grounding the curved terrace edge naturally onto the mossy embankment turf!
    let sx = 196;
    let blockIdx = 0;
    while (sx < 1038) {
      const sHash = hash2D(blockIdx * 23 + 7, 13);
      const bw = round(13 + sHash * 11);
      const gap = hash2D(blockIdx * 17, 41) > 0.72 ? round(2 + hash2D(blockIdx, 5) * 3) : 1;
      const bx0 = sx;
      const bx1 = min(1040, sx + bw);
      const w = bx1 - bx0;
      const cy = terraceEdgeY((bx0 + bx1) * 0.5, false);

      // Intentional tiny weathered break where mossy turf creeps onto terrace edge
      if (w >= 7 && hash2D(blockIdx * 31, 9) > 0.08) {
        const dropH = (sHash > 0.52) ? 4 : 3;
        // 1px dark contact drop shadow onto grass directly beneath coping stone
        rect(ctx, bx0, cy + dropH + 1, w, 1, PAL.earthInk);
        rect(ctx, bx0 + 1, cy + dropH + 2, max(1, w - 2), 1, PAL.mossAbyss);
        // Subtle outer dark seam separating curb face from adjacent blocks
        rect(ctx, bx0 - 1, cy, 1, dropH + 1, PAL.groutSoft);
        // Sunlit top bevel lip flush with terrace paving
        rect(ctx, bx0, cy - 1, w, 1, sHash > 0.62 ? PAL.terrace6 : PAL.terrace5);
        // Beveled vertical south drop face
        rect(ctx, bx0, cy, w, dropH, PAL.stoneShade);
        rect(ctx, bx0, cy, w, 1, PAL.stoneOchre);
        rect(ctx, bx0, cy + dropH - 1, w, 1, PAL.stoneAbyss);
        // Weathered left edge highlight & moss patches on stone seams
        rect(ctx, bx0, cy, 1, dropH - 1, PAL.stoneMid);
        if (sHash > 0.56) {
          const mw = max(2, round(w * 0.34));
          const mx = bx0 + floor(hash2D(blockIdx * 11, 29) * max(1, w - mw));
          rect(ctx, mx, cy - 1, mw, 2, PAL.mossDark);
          rect(ctx, mx + 1, cy - 1, max(1, mw - 2), 1, PAL.mossLit);
        }
      }
      sx += bw + gap;
      blockIdx++;
    }

    // North shoreline-facing low weathered curb stones (keeps Naga entrance 358..518 WIDE OPEN!)
    let nx = 204;
    let nIdx = 0;
    while (nx < 1034) {
      // Wide-open ceremonial Naga causeway mouth x=352..526
      if (nx > 340 && nx < 528) {
        nx = 528;
        continue;
      }
      const nHash = hash2D(nIdx * 19 + 3, 71);
      const bw = round(11 + nHash * 10);
      const gap = hash2D(nIdx * 29, 17) > 0.64 ? round(3 + nHash * 4) : 1;
      const bx0 = nx;
      const bx1 = nx < 340 ? min(344, nx + bw) : min(1034, nx + bw);
      const w = bx1 - bx0;
      const cy = terraceEdgeY((bx0 + bx1) * 0.5, true);

      if (w >= 6 && hash2D(nIdx * 13, 37) > 0.14) {
        // Soft shadow anchoring low curb behind grass edge
        rect(ctx, bx0, cy - 2, w, 1, PAL.mossAbyss);
        // Low weathered sandstone cap (2-3px) with chipped dawn-facing top edge
        rect(ctx, bx0, cy - 1, w, 3, PAL.stoneMid);
        rect(ctx, bx0, cy - 1, w, 1, nHash > 0.5 ? PAL.terrace6 : PAL.stoneOchre);
        rect(ctx, bx0, cy + 1, w, 1, PAL.groutSoft);
        if (nHash > 0.55) {
          rect(ctx, bx0 + 2, cy - 1, max(2, round(w * 0.35)), 1, PAL.mossDark);
          rect(ctx, bx0 + 2, cy - 2, max(1, round(w * 0.25)), 1, PAL.mossMid);
        }
      }
      nx += bw + gap;
      nIdx++;
    }
  }

  function drawPerspectiveKhmerTerrace(ctx) {
    // Variable perspective course heights from north (580) to south (690)
    const courseYs = [580, 586, 593, 601, 610, 620, 631, 643, 656, 670, 686, 694];

    for (let y = 578; y <= 692; y++) {
      // Find perspective row index & local vertical fraction
      let row = 0;
      for (let r = 0; r < courseYs.length - 1; r++) {
        if (y >= courseYs[r] && y < courseYs[r + 1]) {
          row = r;
          break;
        }
      }
      const y0 = courseYs[row];
      const y1 = courseYs[row + 1];
      const onHJoint = (y === y0);
      const onBevel = (y === y0 + 1);
      // Perspective scale grows smoothly with distance from horizon (VPY=346)
      const pDepth = (y - VPY) / (640 - VPY);
      const slabWorldW = 28;
      const staggerU = (row & 1) ? 0.5 : 0.0;

      for (let x = 140; x <= 1084; x += 1) {
        const cov = terraceCoverage(x, y);
        const edgeNoise = (fbm2(x * 0.028 + 7.1, y * 0.058 + 3.9) - 0.5) * 0.44;
        const b = bayerAt(x, y) * 0.24;
        const effCov = cov + edgeNoise + b;

        if (effCov < 0.26) continue;

        // Soft mossy soil shoulder feathering naturally between grass and stone
        if (effCov < 0.44) {
          const mossPatch = hash2D(x >> 1, y >> 1) > 0.45 ? PAL.mossDark : PAL.terrace0;
          ctx.fillStyle = mossPatch;
          ctx.fillRect(x, y, 1, 1);
          continue;
        }

        // True perspective projection onto the vanishing point (VPX=640, VPY=346)
        const u = (x - VPX) / (pDepth * slabWorldW) + staggerU;
        const colIdx = floor(u);
        const fu = u - colIdx;
        const onVJoint = fu < 0.045;

        const slabHash = hash2D(colIdx * 17 + 13, row * 29 + 7);
        const isSubtleLat = slabHash > 0.84;
        const wearCenter = Math.exp(-((x - 455) * (x - 455)) / (290 * 290)) * 0.22;
        const shrineWarm = Math.exp(-((x - SHRINE_CX) * (x - SHRINE_CX) + (y - SHRINE_CY) * (y - SHRINE_CY) * 2.2) / (96 * 96)) * 0.14;
        const broad = (fbm2(x * 0.018 + 2.3, y * 0.045 + 6.7) - 0.5) * 0.18;
        const slabShift = (slabHash - 0.5) * 0.14;
        const southCool = smoothstep(642, 690, y) * 0.16;

        // Muted calm value range so monks & silhouettes pop effortlessly!
        const lum = clamp(
          0.32 + wearCenter + shrineWarm + broad + slabShift - southCool + bayerAt(x, y) * 0.07,
          0,
          0.99
        );
        const ti = min(TERRACE_RAMP.length - 1, max(0, floor(lum * TERRACE_RAMP.length)));

        let col;
        if (onHJoint || onVJoint) {
          // Soft low-contrast grout — occasionally kissed with creeping moss near shoulders
          col = (effCov < 0.62 && hash2D(x + row * 11, y) > 0.42) ? PAL.mossDeep : PAL.groutSoft;
        } else if (isSubtleLat) {
          const li = min(3, max(0, floor(lum * 3.6)));
          col = li === 0 ? PAL.latSoft0 : (li === 1 ? PAL.latSoft1 : (li === 2 ? PAL.latSoft2 : PAL.latSoft3));
          if (onBevel && li < 3) {
            col = li === 0 ? PAL.latSoft1 : (li === 1 ? PAL.latSoft2 : PAL.latSoft3);
          }
        } else {
          col = TERRACE_RAMP[ti];
          if (onBevel && ti < TERRACE_RAMP.length - 1) {
            col = TERRACE_RAMP[ti + 1];
          }
        }

        // Occasional worn moss tufts peeking from shoulder cracks
        if (effCov < 0.58 && (onHJoint || onVJoint) && hash2D(x * 3, y + 19) > 0.56) {
          col = PAL.mossMid;
        }
        ctx.fillStyle = col;
        ctx.fillRect(x, y, 1, 1);
      }
    }
  }

  function drawShrineCourtyardApron(ctx) {
    // C7: Flush weathered stone circular/octagonal inlay matching the terrace's
    // muted stone ramp with broken mossy seams (zero bright peach coin pop!).
    const rx = 56;
    const ry = 22;

    // Soft mossy perimeter seam blending flush into surrounding pavers
    for (let y = SHRINE_CY - ry - 3; y <= SHRINE_CY + ry + 3; y++) {
      for (let x = SHRINE_CX - rx - 4; x <= SHRINE_CX + rx + 4; x++) {
        const dx = (x - SHRINE_CX) / rx;
        const dy = (y - SHRINE_CY) / ry;
        const d = sqrt(dx * dx + dy * dy);
        if (d > 1.07) continue;

        const n = fbm2(x * 0.08 + 5.1, y * 0.14 + 2.7);
        const ang = Math.atan2(dy, dx);
        const radialJoint = abs(((ang + Math.PI) / (Math.PI / 6)) % 1 - 0.5) > 0.46;

        let col = null;
        if (d >= 0.96 && d <= 1.05) {
          // Broken mossy inlay ring border
          col = n > 0.62 ? PAL.mossDark : PAL.groutSoft;
        } else if (d < 0.96) {
          // Inner weathered sandstone slabs matching terrace values
          const innerRing = abs(d - 0.62) < 0.045;
          if (innerRing || (radialJoint && d > 0.34)) {
            col = n > 0.68 ? PAL.mossDeep : PAL.groutMid;
          } else {
            const baseLum = clamp(0.40 + (1 - d) * 0.22 + (n - 0.5) * 0.20 + bayerAt(x, y) * 0.08, 0, 0.99);
            const idx = min(TERRACE_RAMP.length - 1, max(1, floor(baseLum * (TERRACE_RAMP.length - 1))));
            col = TERRACE_RAMP[idx];
          }
        }
        if (col) {
          ctx.fillStyle = col;
          ctx.fillRect(x, y, 1, 1);
        }
      }
    }

    // Ultra-subtle localized warmth right under the incense altar plinth
    // (Primary bright glow lives strictly in effects.js near the urns!)
    ctx.globalAlpha = 0.09;
    fillEllipse(ctx, SHRINE_CX, SHRINE_CY - 1, 20, 8, PAL.shrineHint);
    ctx.globalAlpha = 1;

    // Sparse delicate fallen lotus & frangipani petals
    const petals = [
      [902, 629, PAL.lotusPink], [912, 635, PAL.lotusIvory],
      [949, 636, PAL.lotusIvory], [964, 628, PAL.lotusPale],
      [924, 606, PAL.lotusIvory]
    ];
    for (let i = 0; i < petals.length; i++) {
      rect(ctx, petals[i][0], petals[i][1], 2, 1, petals[i][2]);
    }
  }

  // --------------------------------------------------------------------------
  // Pass 3 Feature 1: Moat Lotus Pads & Supported Pink/Ivory Blossoms (C3/M11)
  // --------------------------------------------------------------------------
  function isClearOfSightlines(x, y, padRx, padRy) {
    // West tower pair reflection clear zone
    if (x + padRx >= REFLECT_WEST_TOWERS.x0 && x - padRx <= REFLECT_WEST_TOWERS.x1 &&
        y + padRy >= REFLECT_WEST_TOWERS.y0 && y - padRy <= REFLECT_WEST_TOWERS.y1) {
      return false;
    }
    // East tower pair reflection clear zone
    if (x + padRx >= REFLECT_EAST_TOWERS.x0 && x - padRx <= REFLECT_EAST_TOWERS.x1 &&
        y + padRy >= REFLECT_EAST_TOWERS.y0 && y - padRy <= REFLECT_EAST_TOWERS.y1) {
      return false;
    }
    // Relocated wooden lotus skiff lane (x=890..1050, y=468..504)
    if (x + padRx >= SKIFF_LANE.x0 && x - padRx <= SKIFF_LANE.x1 &&
        y + padRy >= SKIFF_LANE.y0 && y - padRy <= SKIFF_LANE.y1) {
      return false;
    }
    // Wading egret shoal clearance so ankles stand cleanly among pebbles & ripples
    if (x + padRx >= EGRET_SHOAL.x0 && x - padRx <= EGRET_SHOAL.x1 &&
        y + padRy >= EGRET_SHOAL.y0 && y - padRy <= EGRET_SHOAL.y1) {
      return false;
    }
    // Re-routed diagonal Naga causeway + balustrades + piers clearance
    if (y >= 342 && y <= 600) {
      const t = clamp((y - 346) / 250, 0, 1);
      const marginL = 18 + t * 14;
      const marginR = 20 + t * 16;
      const lx = causewayLeftX(y) - marginL;
      const rx = causewayRightX(y) + marginR;
      if (x + padRx >= lx && x - padRx <= rx) {
        return false;
      }
    }
    // Keep strictly clear of left sugar palm canopies (zero ghost pink behind fronds!)
    if (x < 172 && y < 532) {
      return false;
    }
    // Keep strictly clear of eastern Ta Prohm ruin arch & canopy (zero ghost lotuses!)
    if (x + padRx > 1086 && y < 572) {
      return false;
    }
    // Keep EVERY pad & flower strictly inside moat water north of southBankY(x)
    const sx = clamp(round(x), 0, W - 1);
    const edgeBank = min(southBankY(sx), min(southBankY(clamp(sx - round(padRx), 0, W - 1)), southBankY(clamp(sx + round(padRx), 0, W - 1))));
    if (y + padRy + 2 >= edgeBank) {
      return false;
    }
    return true;
  }

  function drawLotusPad(ctx, cx, cy, rx, ry, seed, hasFlower) {
    const icx = round(cx);
    const icy = round(cy);
    const irx = max(4, round(rx));
    const iry = max(2, round(ry));
    const notchAngle = (seed * 6.28318) % 6.28318;
    const ndx = cos(notchAngle);
    const ndy = sin(notchAngle);

    // Subtle dark wet underside shadow in moat water
    fillEllipse(ctx, icx + 1, icy + 2, irx + 1, iry, PAL.padShadow, 0.42);

    const invRx2 = 1 / (irx * irx);
    const invRy2 = 1 / (iry * iry);
    for (let dy = -iry; dy <= iry; dy++) {
      for (let dx = -irx; dx <= irx; dx++) {
        const d2 = dx * dx * invRx2 + dy * dy * invRy2;
        if (d2 > 1.0) continue;

        if (dx !== 0 || dy !== 0) {
          const nx = dx / irx;
          const ny = dy / iry;
          const mag = sqrt(nx * nx + ny * ny);
          const dot = (nx * ndx + ny * ndy) / (mag || 1);
          if (dot > 0.90 && mag > 0.14) continue;
        }

        let col = PAL.padMid;
        if (d2 > 0.78) {
          col = dy < 0 ? PAL.padDark : PAL.padRim;
        } else if (dy <= -1 && dx * dx * invRx2 < 0.56) {
          col = (dy === -iry + 1 && d2 > 0.42) ? PAL.padLit : PAL.padBright;
        } else if (dy >= 1) {
          col = PAL.padDark;
        }
        if (irx >= 8 && dx === 0 && dy > -iry + 1 && dy < iry - 1) {
          col = PAL.padDark;
        }
        ctx.fillStyle = col;
        ctx.fillRect(icx + dx, icy + dy, 1, 1);
      }
    }

    if (irx >= 7 && seed > 0.36) {
      rect(ctx, icx - 1, icy - iry + 1, 2, 1, PAL.padDew);
    }
    rect(ctx, icx, icy, 1, 1, PAL.padRim);

    if (hasFlower) {
      const fx = icx + (seed > 0.5 ? 1 : -1);
      drawLotusBlossom(ctx, fx, icy - 1, irx >= 10 ? 1.0 : (irx >= 7 ? 0.78 : 0.62), seed);
    }
  }

  function drawLotusBlossom(ctx, cx, cy, scale, seed) {
    const icx = round(cx);
    const icy = round(cy);
    const isBud = seed > 0.78;
    const isIvory = seed < 0.24;

    const tipCol = isIvory ? PAL.lotusIvory : PAL.lotusPale;
    const midCol = isIvory ? PAL.lotusPale : PAL.lotusPink;
    const innerCol = isIvory ? PAL.lotusPink : PAL.lotusMid;

    if (isBud) {
      const bh = max(4, round(6 * scale));
      rect(ctx, icx - 1, icy - 1, 3, 2, PAL.lotusStem);
      rect(ctx, icx - 2, icy - bh + 2, 5, bh - 2, PAL.lotusDeep);
      rect(ctx, icx - 1, icy - bh + 1, 3, bh - 2, midCol);
      rect(ctx, icx, icy - bh, 1, max(2, bh - 3), tipCol);
      return;
    }

    const w = max(3, round(5 * scale));
    const h = max(3, round(4 * scale));

    rect(ctx, icx - w + 1, icy + 1, max(3, w * 2 - 2), 1, PAL.lotusBase);
    rect(ctx, icx - w, icy - 1, 2, 2, PAL.lotusDeep);
    rect(ctx, icx - w, icy - 2, 1, 1, midCol);
    rect(ctx, icx + w - 1, icy - 1, 2, 2, PAL.lotusDeep);
    rect(ctx, icx + w, icy - 2, 1, 1, tipCol);

    rect(ctx, icx - w + 1, icy - h + 2, max(4, w * 2 - 2), h - 1, innerCol);
    rect(ctx, icx - w + 2, icy - h + 1, max(2, w * 2 - 4), h - 1, midCol);
    rect(ctx, icx - w + 1, icy - h + 1, 2, 1, tipCol);
    rect(ctx, icx + w - 2, icy - h + 1, 2, 1, tipCol);
    rect(ctx, icx - 1, icy - h, 3, 2, tipCol);

    if (scale >= 0.72) {
      rect(ctx, icx, icy - h + 2, 1, 1, PAL.lotusStamen);
      if (scale >= 0.95) {
        rect(ctx, icx - 1, icy - h + 2, 1, 1, PAL.lotusStamen);
        rect(ctx, icx + 1, icy - h + 2, 1, 1, PAL.lotusStamen);
      }
    }
  }

  function drawLotusCluster(ctx, cx, cy, spreadX, spreadY, count, seedBase, flowerChance) {
    const ys = [];
    for (let i = 0; i < count; i++) {
      const s1 = hash2D(seedBase + i * 13, 17);
      const s2 = hash2D(seedBase + i * 29, 43);
      const ang = s1 * Math.PI * 2;
      const dist = sqrt(s2);
      const px = cx + cos(ang) * spreadX * dist;
      const py = cy + sin(ang) * spreadY * dist;
      ys.push([py, px, hash2D(seedBase + i * 7, 91)]);
    }
    ys.sort(function (a, b) { return a[0] - b[0]; });

    for (let i = 0; i < ys.length; i++) {
      const py = ys[i][0];
      const px = ys[i][1];
      const szSeed = ys[i][2];
      const persp = clamp((py - 418) / 145, 0, 1);
      const rx = 5 + persp * 9 + szSeed * 3.2;
      const ry = max(2, rx * 0.34);
      if (!isClearOfSightlines(px, py, rx + 2, ry + 2)) continue;
      const flowerSeed = hash2D(round(px) + seedBase, round(py) * 3);
      drawLotusPad(ctx, px, py, rx, ry, szSeed, flowerSeed < flowerChance);
    }
  }

  function drawMoatLotusGarden(ctx) {
    // 1. Left foreground lotus cove (south/east of palm crowns; clear of west reflection)
    drawLotusCluster(ctx, 250, 498, 72, 18, 12, 211, 0.36);
    drawLotusCluster(ctx, 214, 536, 94, 18, 18, 257, 0.42);
    drawLotusCluster(ctx, 118, 546, 72, 12, 11, 307, 0.40);
    drawLotusCluster(ctx, 326, 546, 48, 12, 8, 353, 0.42);

    // 2. Right edge lotus cove framing east bank strictly south of relocated skiff lane
    drawLotusCluster(ctx, 996, 528, 72, 14, 12, 409, 0.36);
    drawLotusCluster(ctx, 1028, 548, 62, 11, 11, 461, 0.40);
    drawLotusCluster(ctx, 934, 460, 40, 8, 6, 503, 0.28);

    // 3. Natural continuous south shoreline lily ribbon flanking causeway & egret shoal
    drawLotusCluster(ctx, 616, 549, 54, 9, 10, 563, 0.38);
    drawLotusCluster(ctx, 768, 550, 48, 8, 9, 613, 0.34);
    drawLotusCluster(ctx, 856, 549, 68, 9, 12, 661, 0.38);

    // 4. M11: Hero foreground blossoms — EVERY SINGLE ONE sits on its OWN supporting pad!
    const heroPads = [
      [148, 548, 13, 4.4, 0.14],
      [204, 536, 12, 4.0, 0.56],
      [246, 550, 14, 4.6, 0.38],
      [308, 549, 12, 4.0, 0.18],
      [598, 550, 12, 4.0, 0.44],
      [668, 550, 13, 4.4, 0.21],
      [774, 551, 12, 4.0, 0.55],
      [896, 550, 13, 4.4, 0.15],
      [982, 546, 13, 4.4, 0.48],
      [1044, 548, 12, 4.0, 0.22]
    ];
    for (let i = 0; i < heroPads.length; i++) {
      const hp = heroPads[i];
      if (!isClearOfSightlines(hp[0], hp[1], hp[2] + 1, hp[3] + 1)) continue;
      // Draw supporting lily pad first, then blossom anchored cleanly on pad center!
      drawLotusPad(ctx, hp[0], hp[1], hp[2], hp[3], hp[4], false);
      drawLotusBlossom(ctx, hp[0] + (i & 1 ? 1 : -1), hp[1] - 1, 1.0, hp[4]);
    }
  }

  // --------------------------------------------------------------------------
  // Pass 3 Feature 2: Organic Shoreline, Egret Shallows & Reeds (C3)
  // --------------------------------------------------------------------------
  function drawShoreBoulder(ctx, cx, sy, w, h, seed) {
    const icx = round(cx);
    const isy = round(sy);
    const rx = max(4, round(w * 0.5));
    const ry = max(3, round(h * 0.5));

    ctx.globalAlpha = 0.28;
    for (let dy = 1; dy <= min(8, ry + 3); dy++) {
      const rw = max(2, rx * 2 - dy * 1.3 + sin(dy * 2.3 + seed * 9) * 1.8);
      rect(ctx, icx - rw * 0.5, isy + dy, rw, 1, PAL.waterAbyss);
    }
    ctx.globalAlpha = 1;

    fillEllipse(ctx, icx, isy - ry * 0.45, rx + 1, ry + 1, PAL.stoneInk);
    fillEllipse(ctx, icx, isy - 1, rx, max(2, round(ry * 0.45)), PAL.stoneWet);
    fillEllipse(ctx, icx, isy - ry * 0.65, rx - 1, max(2, round(ry * 0.72)), PAL.stoneShade);
    fillEllipse(ctx, icx - 1, isy - ry * 0.85, max(2, rx - 2), max(2, round(ry * 0.55)), PAL.stoneOchre);
    fillEllipse(ctx, icx - (seed > 0.5 ? 1 : -1), isy - ry * 1.06, max(2, rx - 3), max(1, round(ry * 0.30)), PAL.mossDark);
    rect(ctx, icx - max(1, round(rx * 0.45)), isy - round(ry * 1.24), max(2, round(rx * 0.85)), 1, PAL.mossLit);

    rect(ctx, icx - rx - 1, isy + 1, rx * 2 + 2, 1, PAL.waterSheen);
    if (seed > 0.42) {
      rect(ctx, icx - rx + 2, isy + 1, max(2, rx), 1, PAL.waterRippleWarm);
    }
  }

  function drawReedTuft(ctx, bx, by, height, count, seed) {
    const ibx = round(bx);
    const iby = round(by);
    fillEllipse(ctx, ibx, iby + 1, max(3, count), 2, PAL.mossAbyss, 0.52);

    for (let i = 0; i < count; i++) {
      const s = hash2D(seed + i * 17, ibx);
      const s2 = hash2D(seed + i * 31, iby);
      const ox = round((i - (count - 1) * 0.5) * 2.1 + (s - 0.5) * 2);
      const bh = round(height * (0.68 + s2 * 0.44));
      const lean = round((s - 0.48) * bh * 0.46);
      const tipX = ibx + ox + lean;
      const tipY = iby - bh;
      const midX = ibx + ox + round(lean * 0.38);
      const midY = iby - round(bh * 0.55);

      drawLine1px(ctx, ibx + ox, iby, midX, midY, PAL.reedDark);
      drawLine1px(ctx, midX, midY, tipX, tipY, s2 > 0.45 ? PAL.reedLit : PAL.reedMid);
      if (s > 0.3) {
        rect(ctx, tipX, tipY, 1, 1, PAL.reedTip);
      }
      if (bh >= 14 && s > 0.78) {
        rect(ctx, tipX, tipY + 1, 2, 4, PAL.palmWarm);
        rect(ctx, tipX, tipY + 1, 1, 3, PAL.palmRim);
      }
    }
  }

  function drawEgretShallowsShoal(ctx) {
    // C3: Natural emergent pebbles & shallow water reeds around y=552..562 beside
    // southBankY(730) where the scaled-down wading egret stalks calmly!
    const shoalX = 730;
    const baseY = southBankY(shoalX);
    const shoalY = min(baseY - 2, 558);

    // Subtle murky olive-slate submerged sandbar patch
    ctx.globalAlpha = 0.28;
    fillEllipse(ctx, shoalX, shoalY, 44, 6, PAL.stoneWetMid);
    fillEllipse(ctx, shoalX - 10, shoalY + 1, 22, 4, PAL.mossAbyss);
    ctx.globalAlpha = 1;

    // Tiny emergent mossy river pebbles breaking the shallow surface
    const pebbles = [
      [702, shoalY + 1, 5, 2], [716, shoalY - 2, 4, 2],
      [742, shoalY, 6, 3],     [758, shoalY + 2, 4, 2]
    ];
    for (let i = 0; i < pebbles.length; i++) {
      const p = pebbles[i];
      fillEllipse(ctx, p[0], p[1], p[2], p[3], PAL.stoneWet);
      rect(ctx, p[0] - floor(p[2] * 0.5), p[1] - 1, max(2, p[2] - 1), 1, PAL.stoneOchre);
      rect(ctx, p[0] - p[2], p[1] + p[3] - 1, p[2] * 2, 1, PAL.waterSheen);
    }

    // Sparse delicate emergent sedge reeds flanking egret shoal without blocking it
    drawReedTuft(ctx, 694, shoalY + 3, 13, 5, 1103);
    drawReedTuft(ctx, 764, shoalY + 2, 12, 5, 1129);
    drawReedTuft(ctx, 782, baseY + 1, 16, 7, 1151);
  }

  function drawShorelineTransition(ctx) {
    for (let x = 0; x < W; x++) {
      const sy = southBankY(x);
      const onCausewayWidth = x >= causewayLeftX(sy) - 10 && x <= causewayRightX(sy) + 12;
      const n = fbm2(x * 0.045 + 2.1, 1.3);

      const refH = 3 + floor(n * 6);
      ctx.globalAlpha = 0.24;
      rect(ctx, x, sy - refH, 1, refH, PAL.waterAbyss);
      ctx.globalAlpha = 1;

      if (!onCausewayWidth) {
        if (((x * 13 + floor(n * 19)) & 7) < 3) {
          rect(ctx, x, sy - 1, 1, 1, PAL.waterSheen);
        } else if (hash2D(x, sy) > 0.88) {
          rect(ctx, x, sy - 2, 2, 1, PAL.waterRippleWarm);
        }

        const lipH = 2 + floor(n * 4);
        rect(ctx, x, sy, 1, lipH, n > 0.52 ? PAL.mossDark : PAL.mossAbyss);
        if (n > 0.62 && (x & 1) === 0) {
          rect(ctx, x, sy - 1, 1, 2, PAL.mossMid);
        }
        if (hash2D(x + 17, 5) > 0.68) {
          rect(ctx, x, sy + 1, 1, 1, PAL.mossWarm);
        }
      }
    }

    const stones = [
      [18, 18, 10], [52, 14, 8], [134, 15, 9], [166, 11, 7],
      [258, 16, 9], [312, 13, 8],
      [564, 16, 10], [608, 13, 8],
      [818, 15, 8], [886, 18, 10], [1038, 16, 9], [1074, 19, 10]
    ];
    for (let i = 0; i < stones.length; i++) {
      const sx = stones[i][0];
      drawShoreBoulder(ctx, sx, southBankY(sx) + 1, stones[i][1], stones[i][2], hash2D(sx, i * 19));
    }

    const reedSpots = [
      [34, 15, 7], [78, 17, 7], [116, 13, 6], [198, 16, 7], [244, 14, 6],
      [288, 13, 5], [554, 15, 6], [588, 12, 5],
      [836, 14, 6], [916, 16, 7], [1008, 15, 6], [1062, 18, 8]
    ];
    for (let i = 0; i < reedSpots.length; i++) {
      const rx = reedSpots[i][0];
      drawReedTuft(ctx, rx, southBankY(rx) + 2, reedSpots[i][1], reedSpots[i][2], 800 + i * 29);
    }

    drawEgretShallowsShoal(ctx);
  }

  // --------------------------------------------------------------------------
  // Pass 3 Feature 3: Re-Routed Ceremonial Naga Causeway -> Western Gopura (C1/C6/M7)
  // [[608, 346], [672, 346], [518, 596], [358, 596]]
  // --------------------------------------------------------------------------
  function drawCausewayPiersAndFlank(ctx) {
    // 1. Stepped gopura abutment landing anchoring y=346..354 into Pass 2 laterite wall
    rect(ctx, 592, 345, 96, 8, PAL.stoneInk);
    rect(ctx, 593, 346, 94, 4, PAL.stoneOchre);
    rect(ctx, 593, 346, 94, 1, PAL.stoneGold);
    rect(ctx, 593, 350, 94, 3, PAL.stoneWet);

    // 2. Smooth exposed east-facing vertical stone bridge flank down to southBankY
    for (let y = 348; y <= 576; y++) {
      const t = clamp((y - 346) / 250, 0, 1);
      const rx = round(causewayRightX(y)) + 2;
      const railW = round(5 + 9 * t);
      const outerX = rx + railW;
      const sy = southBankY(outerX);
      if (y > sy + 2) continue;
      const dropH = min(sy - y + 2, round(7 + 12 * t));
      if (dropH <= 0) continue;

      rect(ctx, outerX - 1, y, 2, dropH, PAL.stoneInk);
      rect(ctx, outerX - 6, y, 5, max(1, dropH - 1), PAL.stoneAbyss);
      rect(ctx, outerX - 5, y, 4, max(1, dropH - 2), PAL.stoneShade);
      rect(ctx, outerX - 5, y + 1, 4, 2, PAL.stoneMid);
      if (dropH >= 5) {
        rect(ctx, outerX - 5, y + dropH - 3, 4, 3, PAL.stoneWet);
      }
    }

    // 3. Six sturdy carved Khmer sandstone piers supporting the diagonal bridge over water
    const pierTs = [0.12, 0.27, 0.42, 0.56, 0.70, 0.83];
    for (let i = 0; i < pierTs.length; i++) {
      const t = pierTs[i];
      const py = round(346 + 250 * t);
      const rx = round(causewayRightX(py)) + 2;
      const railW = round(5 + 9 * t);
      const px = rx + railW - 4;
      const sy = southBankY(px);
      if (py + 6 > sy) continue;

      const pw = max(4, round(5 + 6 * t));
      const waterY = min(sy - 1, py + round(14 + 14 * t));
      const h = waterY - py;
      if (h < 5) continue;

      // Soft rippled underwater pier reflection
      ctx.globalAlpha = 0.26;
      for (let ry = 1; ry <= min(12, round(6 + 6 * t)); ry++) {
        const j = round(sin(ry * 1.5 + i * 1.9) * (0.8 + t * 0.6));
        rect(ctx, px + j, waterY + ry, pw, 1, ry % 3 === 0 ? PAL.waterDeep : PAL.waterAbyss);
      }
      ctx.globalAlpha = 1;

      rect(ctx, px - 1, py + 1, pw + 2, h, PAL.stoneInk);
      rect(ctx, px, py + 1, pw, max(1, h - 4), PAL.stoneMid);
      rect(ctx, px, py + 1, max(1, floor(pw * 0.4)), max(1, h - 4), PAL.stoneOchre);
      rect(ctx, px + pw - 2, py + 1, 2, max(1, h - 4), PAL.stoneShade);
      // Corbeled pier cap
      rect(ctx, px - 1, py + 1, pw + 2, 2, PAL.stoneWarm);
      // Wet dark algae waterline band plunging into moat
      rect(ctx, px, max(py + 3, waterY - 4), pw, 4, PAL.stoneWet);
      rect(ctx, px, max(py + 3, waterY - 4), pw, 1, PAL.mossDark);
      // Horizontal dawn meniscus ripple
      rect(ctx, px - 2, waterY, pw + 4, 1, PAL.waterSheen);
      if (i >= 2) {
        rect(ctx, px - 1, waterY, max(2, floor(pw * 0.6)), 1, PAL.waterRippleWarm);
      }
    }
  }

  function drawCausewayDeckAndSlabs(ctx) {
    // 1. Continuous unified sandstone deck spanning exact causeway trapezoid
    for (let y = 346; y <= 596; y++) {
      const lx = causewayLeftX(y);
      const rx = causewayRightX(y);
      drawSlabSpan(ctx, lx - 2, rx + 2, y, 1, PAL.groutSoft);
      drawSlabSpan(ctx, lx, rx, y, 1, PAL.terrace3);
    }

    // 2. Smoothly feathered threshold apron bridging causeway (y=596) into south terrace
    //    using the EXACT same stone palette & perspective rays (ZERO horizontal cut seam!)
    for (let y = 594; y <= 620; y++) {
      const dt = (y - 594) / 26;
      const spread = round(dt * 18);
      const x0 = 358 - spread;
      const x1 = 518 + spread;
      const pDepth = (y - VPY) / (640 - VPY);

      for (let x = x0; x <= x1; x++) {
        const b = bayerAt(x, y) * 0.34;
        if (dt + b > 0.90) continue;

        const u = (x - VPX) / (pDepth * 28);
        const colIdx = floor(u);
        const fu = u - colIdx;
        const onVJoint = fu < 0.045;
        const onHJoint = (y === 601 || y === 610);
        const n = fbm2(x * 0.032 + 4.1, y * 0.068 + 1.9);
        const wearCenter = Math.exp(-((x - 438) * (x - 438)) / (110 * 110)) * 0.16;
        const lum = clamp(0.38 + wearCenter + (n - 0.5) * 0.16, 0, 0.99);
        const ti = min(TERRACE_RAMP.length - 1, max(1, floor(lum * TERRACE_RAMP.length)));
        ctx.fillStyle = (onVJoint || onHJoint) ? PAL.groutSoft : TERRACE_RAMP[ti];
        ctx.fillRect(x, y, 1, 1);
      }
    }

    // 3. Twenty true 1-point perspective sandstone courses from y=346..596
    //    Harmonized muted Khmer palette matching the south terrace seamlessly!
    const courses = 20;
    for (let i = 0; i < courses; i++) {
      const t0 = pow(i / courses, 1.55);
      const t1 = pow((i + 1) / courses, 1.55);
      const y0 = round(346 + t0 * 250);
      const y1 = max(y0 + 1, round(346 + t1 * 250));
      const cols = i < 6 ? 4 : (i < 13 ? 5 : 6);
      const rowH = y1 - y0;

      for (let c = 0; c < cols; c++) {
        const shift = (i & 1) ? 0.18 : 0;
        const u0 = clamp((c - shift) / cols, 0, 1);
        const u1 = clamp((c + 1 - shift) / cols, 0, 1);
        if (u1 - u0 < 0.06) continue;

        const midU = (u0 + u1) * 0.5;
        const centerWear = 1 - abs(midU - 0.48) * 1.1;
        const gopuraGlow = (1 - t0) * 0.30;
        const slabHash = hash2D(i * 19 + c, c * 31 + 11);
        const isSoftLat = slabHash > 0.85;
        const lum = clamp(0.32 + centerWear * 0.24 + gopuraGlow + (slabHash - 0.5) * 0.16, 0, 0.99);
        const idx = min(TERRACE_RAMP.length - 1, max(1, floor(lum * TERRACE_RAMP.length)));
        const bodyCol = isSoftLat
          ? (lum > 0.52 ? PAL.latSoft2 : PAL.latSoft1)
          : TERRACE_RAMP[idx];
        const bevelCol = isSoftLat
          ? PAL.latSoft3
          : TERRACE_RAMP[min(TERRACE_RAMP.length - 1, idx + 1)];

        for (let py = y0; py < y1; py++) {
          const lx = causewayLeftX(py);
          const rx = causewayRightX(py);
          const w = rx - lx;
          const sx0 = round(lx + u0 * w) + (c === 0 ? 1 : 0);
          const sx1 = round(lx + u1 * w) - (c === cols - 1 ? 1 : 0);
          if (sx1 <= sx0) continue;

          // Subtle low-contrast stone joints (zero harsh black grids!)
          if (py === y1 - 1 && rowH >= 3) {
            drawSlabSpan(ctx, sx0, sx1, py, 1, PAL.groutSoft);
          } else if (py === y0 && rowH >= 4) {
            drawSlabSpan(ctx, sx0, sx1, py, 1, bevelCol);
          } else {
            drawSlabSpan(ctx, sx0, sx1, py, 1, bodyCol);
          }
          if (c > 0 && rowH >= 3) {
            ctx.fillStyle = PAL.groutSoft;
            ctx.fillRect(sx0 - 1, py, 1, 1);
          }
        }

        // Tiny delicate moss flecks along balustrade margins
        if ((c === 0 || c === cols - 1) && i >= 6 && hash2D(i * 23, c + 7) > 0.62) {
          const my = y0 + floor(rowH * 0.5);
          const mx = c === 0 ? round(causewayLeftX(my)) + 2 : round(causewayRightX(my)) - 4;
          rect(ctx, mx, my, 3, max(1, min(2, rowH - 1)), PAL.mossDark);
        }
      }
    }

    // Subtle soft gopura dawn light spilling gently onto upper stair slabs
    for (let y = 346; y <= 386; y++) {
      const f = 1 - (y - 346) / 40;
      const lx = round(causewayLeftX(y)) + 4;
      const rx = round(causewayRightX(y)) - 4;
      ctx.globalAlpha = f * 0.24;
      drawSlabSpan(ctx, lx, rx, y, 1, PAL.dawnGold);
    }
    ctx.globalAlpha = 1;
  }

  function drawNagaBalustrade(ctx, side) {
    // M7: Smooth sculpted diagonal sandstone serpent balustrade on sturdy
    // spaced stone support blocks — ZERO black picket-fence zebra striping!

    // 1. Evenly spaced carved Khmer stone support pedestals under belly
    const blockTs = [0.10, 0.25, 0.40, 0.55, 0.70, 0.85, 0.96];
    for (let i = 0; i < blockTs.length; i++) {
      const t = blockTs[i];
      const by = round(346 + t * 250);
      const bw = max(4, round(5 + 9 * t));
      const bx = side < 0 ? round(causewayLeftX(by)) - 2 - bw : round(causewayRightX(by)) + 2;
      const bh = max(3, round(3 + 6 * t));

      rect(ctx, bx - 1, by, bw + 2, bh + 1, PAL.stoneInk);
      rect(ctx, bx, by + 1, bw, bh - 1, side < 0 ? PAL.stoneMid : PAL.stoneShade);
      rect(ctx, bx + 1, by + 1, max(1, bw - 2), 1, PAL.stoneOchre);
      if (t > 0.5 && hash2D(i * 11, side + 5) > 0.55) {
        rect(ctx, bx, by + bh - 2, max(2, floor(bw * 0.4)), 2, PAL.mossDark);
      }
    }

    // 2. Build clean smooth extruded 3D serpent rail polygons (no black crossbars!)
    //    Non-degenerate top crest (elev+capH .. elev) + vertical flank (elev .. y+1)
    const nPts = 20;
    const outerCapPts = [];
    const innerCapPts = [];
    const outerMidPts = [];
    const innerMidPts = [];
    const outerBotPts = [];
    const innerBotPts = [];
    const shadowPts = [];

    for (let i = 0; i <= nPts; i++) {
      const t = i / nPts;
      const y = 346 + t * 250;
      const bw = 5 + 9 * t;
      const flankH = 3 + 5 * t;
      const capH = 2.5 + 3.5 * t;
      const xIn = side < 0 ? causewayLeftX(y) - 2 : causewayRightX(y) + 2;
      const xOut = side < 0 ? xIn - bw : xIn + bw;

      outerCapPts.push([xOut + (side < 0 ? 1 : -1), y - flankH - capH]);
      innerCapPts.push([xIn + (side < 0 ? -1 : 1), y - flankH - capH]);
      outerMidPts.push([xOut, y - flankH]);
      innerMidPts.push([xIn, y - flankH]);
      outerBotPts.push([xOut, y + 1]);
      innerBotPts.push([xIn, y + 1]);
      if (side < 0) {
        shadowPts.push([xIn + 2 + (2 + 5 * t), y + 1]);
      }
    }

    // Soft cast deck shadow falling gently east of left balustrade
    if (side < 0) {
      const shPoly = [];
      for (let i = 0; i <= nPts; i++) shPoly.push([innerBotPts[i][0] + 1, innerBotPts[i][1] - 2]);
      for (let i = nPts; i >= 0; i--) shPoly.push(shadowPts[i]);
      fillPoly(ctx, shPoly, PAL.stoneAbyss, 0.28);
    }

    // Outer 1px crisp dark silhouette shell enclosing full 3D beam
    const bodyOuter = [];
    for (let i = 0; i <= nPts; i++) bodyOuter.push([outerCapPts[i][0] + (side < 0 ? -2 : 2), outerCapPts[i][1] - 1]);
    for (let i = nPts; i >= 0; i--) bodyOuter.push([innerBotPts[i][0] + (side < 0 ? 1 : -1), innerBotPts[i][1] + 1]);
    fillPoly(ctx, bodyOuter, PAL.stoneInk);

    // Lower vertical sandstone body flank (smooth uniform tone — zero zebra ticks!)
    const flankPoly = [];
    for (let i = 0; i <= nPts; i++) flankPoly.push(outerMidPts[i]);
    for (let i = nPts; i >= 0; i--) flankPoly.push(outerBotPts[i]);
    fillPoly(ctx, flankPoly, side < 0 ? PAL.stoneShade : PAL.stoneMid);

    // Inner deck-facing vertical flank
    const innerFlank = [];
    for (let i = 0; i <= nPts; i++) innerFlank.push(innerMidPts[i]);
    for (let i = nPts; i >= 0; i--) innerFlank.push(innerBotPts[i]);
    fillPoly(ctx, innerFlank, side < 0 ? PAL.stoneMid : PAL.stoneShade);

    // Smooth solid core bridging innerMid..outerBot across diagonal sweep
    const corePoly = [];
    for (let i = 0; i <= nPts; i++) corePoly.push(outerMidPts[i]);
    for (let i = nPts; i >= 0; i--) corePoly.push(innerBotPts[i]);
    fillPoly(ctx, corePoly, side < 0 ? PAL.stoneMid : PAL.stoneShade);

    // Rounded cylindrical top serpent back catching warm dawn light
    const topPoly = [];
    for (let i = 0; i <= nPts; i++) topPoly.push(outerCapPts[i]);
    for (let i = nPts; i >= 0; i--) topPoly.push(innerMidPts[i]);
    fillPoly(ctx, topPoly, PAL.stoneOchre);

    // Broad upper-lit stone bevel & unbroken dawn crest highlight spine
    const bevelPoly = [];
    for (let i = 0; i <= nPts; i++) bevelPoly.push(outerCapPts[i]);
    for (let i = nPts; i >= 0; i--) bevelPoly.push(innerCapPts[i]);
    fillPoly(ctx, bevelPoly, PAL.stoneLit);

    for (let i = 0; i < nPts; i++) {
      const a = outerCapPts[i];
      const b = outerCapPts[i + 1];
      const ai = innerCapPts[i];
      const bi = innerCapPts[i + 1];
      drawLine1px(ctx, a[0], a[1], b[0], b[1], PAL.stoneSun);
      drawLine1px(ctx, (a[0] + ai[0]) * 0.5, (a[1] + ai[1]) * 0.5, (b[0] + bi[0]) * 0.5, (b[1] + bi[1]) * 0.5, PAL.stoneGold);
      drawLine1px(ctx, outerMidPts[i][0], outerMidPts[i][1], outerMidPts[i + 1][0], outerMidPts[i + 1][1], PAL.stoneAbyss);
    }
  }

  function drawNagaHood(ctx, cx, cy, scale, side) {
    // Round 3 MAJOR #3: Iconic Khmer 7-headed Cobra Naga hood with deeply notched
    // protruding serpent crowns (NO smooth oval clamshell/scallop fan!)
    const icx = round(cx);
    const icy = round(cy);
    const s = scale;
    const pedW = max(8, round(24 * s));
    const pedH = max(5, round(13 * s));

    // Grounded contact shadow beneath stepped Khmer plinth
    fillEllipse(ctx, icx + (side < 0 ? 2 : 1), icy + round(6 * s), max(5, pedW * 0.58), max(2, round(4 * s)), PAL.voidDeep, 0.44);

    // 1. Stepped sandstone lotus pedestal connecting directly to balustrade end
    const py = icy - round(2 * s);
    rect(ctx, icx - round(pedW * 0.5) - 1, py + round(3 * s), pedW + 2, pedH, PAL.stoneInk);
    rect(ctx, icx - round(pedW * 0.5), py + round(4 * s), pedW, pedH - 2, PAL.stoneShade);
    rect(ctx, icx - round(pedW * 0.5) + 1, py + round(4 * s), max(2, pedW - 3), 2, PAL.stoneWarm);
    rect(ctx, icx - round(pedW * 0.42), py + round(1 * s), round(pedW * 0.84), max(2, round(4 * s)), PAL.stoneMid);
    rect(ctx, icx - round(pedW * 0.42), py + round(1 * s), round(pedW * 0.84), 1, PAL.stoneLit);
    if (s >= 0.7) {
      rect(ctx, icx - round(pedW * 0.44), py + round(pedH * 0.8), round(5 * s), 2, PAL.mossDark);
    }

    // 2. Ribbed muscular S-neck rising boldly into flared hood collar cheeks
    const nW = max(4, round(12 * s));
    const nTop = py - round(7 * s);
    const collarY = nTop - round(2 * s);
    fillPoly(ctx, [
      [icx - nW * 0.56, py + round(2 * s)],
      [icx - nW * 0.44, nTop],
      [icx + nW * 0.44, nTop],
      [icx + nW * 0.56, py + round(2 * s)]
    ], PAL.stoneInk);
    fillPoly(ctx, [
      [icx - nW * 0.42, py + round(1 * s)],
      [icx - nW * 0.30, nTop + 1],
      [icx + nW * 0.30, nTop + 1],
      [icx + nW * 0.42, py + round(1 * s)]
    ], PAL.stoneOchre);
    rect(ctx, icx - max(1, round(1.5 * s)), nTop + 1, max(1, round(3 * s)), max(3, round(8 * s)), PAL.stoneLit);
    // Horizontal carved throat ribs curving up neck
    if (s >= 0.7) {
      for (let r = 0; r < 3; r++) {
        rect(ctx, icx - round(nW * 0.32), py - round((1.5 + r * 2.4) * s), round(nW * 0.64), 1, PAL.stoneShade);
      }
    }

    // 3. Compact flared cobra hood-collar cheeks (stops BELOW upper crown notches!)
    const fW = max(7, round(15 * s));
    const fH = max(8, round(16 * s));
    const fanCy = collarY - round(5 * s);
    fillPoly(ctx, [
      [icx - nW * 0.48, collarY + round(2 * s)],
      [icx - fW * 0.94, collarY - round(4 * s)],
      [icx - fW * 0.62, fanCy - round(3 * s)],
      [icx + fW * 0.62, fanCy - round(3 * s)],
      [icx + fW * 0.94, collarY - round(4 * s)],
      [icx + nW * 0.48, collarY + round(2 * s)]
    ], PAL.stoneInk);
    fillPoly(ctx, [
      [icx - nW * 0.36, collarY + round(1 * s)],
      [icx - fW * 0.80, collarY - round(4 * s)],
      [icx - fW * 0.50, fanCy - round(2 * s)],
      [icx + fW * 0.50, fanCy - round(2 * s)],
      [icx + fW * 0.80, collarY - round(4 * s)],
      [icx + nW * 0.36, collarY + round(1 * s)]
    ], PAL.stoneShade);
    fillPoly(ctx, [
      [icx - nW * 0.24, collarY],
      [icx - fW * 0.62, collarY - round(4 * s)],
      [icx - fW * 0.42, fanCy - round(2 * s)],
      [icx + fW * 0.42, fanCy - round(2 * s)],
      [icx + fW * 0.62, collarY - round(4 * s)],
      [icx + nW * 0.24, collarY]
    ], PAL.stoneMid);

    // 4. Seven DISTINCT protruding cobra crown heads separated by deep 2-3px crevices!
    //    Ordered outer -> inner so the taller king cobra (#4) commands center foreground
    const headSpecs = [
      // [angleRad, reachScale, halfWidthPx, heightTier]
      [-2.74, 1.06, 2.5, 0], // #1 far left flaring wing cobra
      [-0.40, 1.06, 2.5, 0], // #7 far right flaring wing cobra
      [-2.32, 1.18, 2.7, 1], // #2 lower-mid left
      [-0.82, 1.18, 2.7, 1], // #6 lower-mid right
      [-1.94, 1.32, 2.9, 2], // #3 upper-mid left
      [-1.20, 1.32, 2.9, 2], // #5 upper-mid right
      [-1.57, 1.62, 3.6, 3]  // #4 central sovereign king cobra
    ];

    for (let i = 0; i < headSpecs.length; i++) {
      const a = headSpecs[i][0];
      const reach = headSpecs[i][1];
      const hw = max(1.6, headSpecs[i][2] * s);
      const tier = headSpecs[i][3];
      const dx = cos(a);
      const dy = sin(a);
      const nx = -dy;
      const ny = dx;

      const rootX = icx + dx * (3.2 * s);
      const rootY = collarY - round(1.5 * s) + dy * (2.5 * s);
      const neckEndX = icx + dx * (fW * reach * 0.72);
      const neckEndY = fanCy + dy * (fH * reach * 0.68);
      const snoutX = icx + dx * (fW * reach * 1.00);
      const snoutY = fanCy + dy * (fH * reach * 0.98);
      const spireX = snoutX + dx * (tier === 3 ? 4.2 * s : 2.6 * s);
      const spireY = snoutY + dy * (tier === 3 ? 4.2 * s : 2.6 * s);

      // Thick dark ink cobra outline carving deep 2-3px sky/shadow notches between heads!
      fillPoly(ctx, [
        [rootX + nx * (hw * 0.75 + 1), rootY + ny * (hw * 0.75 + 1)],
        [neckEndX + nx * (hw + 1.1), neckEndY + ny * (hw + 1.1)],
        [snoutX + nx * (hw * 0.72 + 1), snoutY + ny * (hw * 0.72 + 1)],
        [spireX, spireY],
        [snoutX - nx * (hw * 0.72 + 1), snoutY - ny * (hw * 0.72 + 1)],
        [neckEndX - nx * (hw + 1.1), neckEndY - ny * (hw + 1.1)],
        [rootX - nx * (hw * 0.75 + 1), rootY - ny * (hw * 0.75 + 1)]
      ], PAL.stoneInk);

      // Individual shaded serpent neck & flared cobra hood body
      const fillCol = tier === 3 ? PAL.stoneOchre : (tier === 2 ? PAL.stoneMid : PAL.stoneOchre);
      fillPoly(ctx, [
        [rootX + nx * (hw * 0.62), rootY + ny * (hw * 0.62)],
        [neckEndX + nx * (hw * 0.96), neckEndY + ny * (hw * 0.96)],
        [snoutX + nx * (hw * 0.56), snoutY + ny * (hw * 0.56)],
        [spireX - dx * 0.8 * s, spireY - dy * 0.8 * s],
        [snoutX - nx * (hw * 0.56), snoutY - ny * (hw * 0.56)],
        [neckEndX - nx * (hw * 0.96), neckEndY - ny * (hw * 0.96)],
        [rootX - nx * (hw * 0.62), rootY - ny * (hw * 0.62)]
      ], fillCol);

      // Dawn-lit upper sandstone crest ridge & pointed Khmer finial tip
      const crestCol = tier === 3 ? PAL.stoneGold : (tier === 2 ? PAL.stoneSun : PAL.stoneLit);
      drawLine1px(ctx, rootX, rootY, snoutX, snoutY, PAL.stoneWarm);
      fillPoly(ctx, [
        [neckEndX + nx * (hw * 0.62), neckEndY + ny * (hw * 0.62)],
        [spireX - dx * 1.1 * s, spireY - dy * 1.1 * s],
        [neckEndX - nx * (hw * 0.62), neckEndY - ny * (hw * 0.62)]
      ], crestCol);

      // Crisp dark recessed brow, eye & fang shadow ticks on the 5 largest foreground heads
      if (s >= 0.65 && tier >= 1) {
        const faceX = round(neckEndX + dx * (1.2 * s));
        const faceY = round(neckEndY + dy * (1.2 * s));
        const eyOff = tier === 3 ? 2 : 1;
        // Eyes flanking central snout ridge
        rect(ctx, faceX - eyOff, faceY, 1, 1, PAL.stoneInk);
        rect(ctx, faceX + eyOff, faceY, 1, 1, PAL.stoneInk);
        // Dark brow / mouth fang cleft line below eyes on king & inner cobras
        if (tier >= 2) {
          rect(ctx, faceX - eyOff, faceY + 2, eyOff * 2 + 1, 1, PAL.stoneAbyss);
          rect(ctx, faceX - 1, faceY + 3, 1, 1, PAL.stoneGold);
          rect(ctx, faceX + 1, faceY + 3, 1, 1, PAL.stoneGold);
        }
      }
    }

    // Crisp carved double lotus collar ring unifying all 7 necks into the pedestal throat
    rect(ctx, icx - round(fW * 0.44), collarY - 1, round(fW * 0.88), max(1, round(2 * s)), PAL.stoneLit);
    rect(ctx, icx - round(fW * 0.36), collarY + max(1, round(1 * s)), round(fW * 0.72), 1, PAL.stoneAbyss);
  }

  function drawNagaCauseway(ctx) {
    drawCausewayPiersAndFlank(ctx);
    // Far Naga hoods flank the Western Gopura embankment landing (y=352)
    drawNagaHood(ctx, NAGA_HOODS.farLeft.x, NAGA_HOODS.farLeft.y, NAGA_HOODS.farLeft.scale, -1);
    drawNagaHood(ctx, NAGA_HOODS.farRight.x, NAGA_HOODS.farRight.y, NAGA_HOODS.farRight.scale, 1);

    drawCausewayDeckAndSlabs(ctx);
    drawNagaBalustrade(ctx, -1);
    drawNagaBalustrade(ctx, 1);

    // Hero foreground Seven-Headed Naga hoods framing wide-open entrance x=358..518, y=596
    drawNagaHood(ctx, NAGA_HOODS.nearLeft.x, NAGA_HOODS.nearLeft.y, NAGA_HOODS.nearLeft.scale, -1);
    drawNagaHood(ctx, NAGA_HOODS.nearRight.x, NAGA_HOODS.nearRight.y, NAGA_HOODS.nearRight.scale, 1);
  }

  // --------------------------------------------------------------------------
  // Pass 3 Feature 4: Lush Palmate Sugar Palms & Ferns on Hillocks (M3)
  // --------------------------------------------------------------------------
  function drawTropicalFern(ctx, cx, cy, scale, seed) {
    const icx = round(cx);
    const icy = round(cy);
    const fronds = 7;
    fillEllipse(ctx, icx, icy + 1, round(8 * scale), round(3 * scale), PAL.mossAbyss, 0.52);

    for (let i = 0; i < fronds; i++) {
      const a = -Math.PI + 0.16 + (i / (fronds - 1)) * (Math.PI - 0.32) + (hash2D(seed, i) - 0.5) * 0.22;
      const len = (11 + hash2D(i * 11, seed) * 9) * scale;
      const dirX = cos(a);
      const dirY = sin(a) * 0.66 - 0.22;
      const steps = max(5, round(len * 0.72));
      for (let s = 1; s <= steps; s++) {
        const u = s / steps;
        const droop = u * u * 5.2 * scale;
        const px = round(icx + dirX * len * u);
        const py = round(icy + dirY * len * u + droop);
        const leafW = max(1, round((1 - u * 0.72) * 3.6 * scale));
        const col = u > 0.72 ? PAL.leafLit : (u > 0.36 ? PAL.leafBright : PAL.leafDark);
        rect(ctx, px, py, 1, 1, PAL.leafAbyss);
        rect(ctx, px - floor(leafW * 0.5), py - 1, leafW, 1, col);
        if (s === steps && u > 0.85) {
          rect(ctx, px, py - 1, 1, 1, PAL.leafDawn);
        }
      }
    }
  }

  function drawElephantEarLeaf(ctx, cx, cy, scale, tilt) {
    // Round 3 MAJOR #7: Sculpted notched heart-shaped (sagittate) Alocasia leaf
    // with cleft basal lobes, pointed drooping drip-tip, curved petiole & veins!
    const icx = round(cx);
    const icy = round(cy);
    const dir = tilt >= 0 ? 1 : -1;
    const s = scale;
    const sinusX = icx + dir * round(3 * s);
    const sinusY = icy - round(2 * s);

    // Angled curved shaded green petiole stem anchoring into mossy soil
    const stemBaseX = icx - dir * round(2 * s);
    const stemBaseY = icy + round(12 * s);
    drawLine1px(ctx, stemBaseX, stemBaseY, icx, icy + round(5 * s), PAL.leafAbyss);
    drawLine1px(ctx, stemBaseX + 1, stemBaseY, icx + 1, icy + round(5 * s), PAL.leafDark);
    drawLine1px(ctx, icx, icy + round(5 * s), sinusX, sinusY, PAL.leafDark);

    // Heart-shaped sagittate Alocasia blade polygon (cleft top lobes -> drooping tip)
    const tipX = sinusX + dir * round(8 * s);
    const tipY = sinusY + round(10 * s);
    const w = 8.5 * s;
    const outerPts = [
      [sinusX, sinusY - 1], // basal notch cleft
      [sinusX - dir * (w * 0.55), sinusY - 6.5 * s],
      [sinusX - dir * (w * 0.96), sinusY - 2.0 * s],
      [sinusX - dir * (w * 0.72), sinusY + 4.8 * s],
      [tipX, tipY + 1], // drooping drip tip
      [sinusX + dir * (w * 1.15), sinusY + 3.2 * s],
      [sinusX + dir * (w * 1.05), sinusY - 3.6 * s],
      [sinusX + dir * (w * 0.42), sinusY - 6.2 * s]
    ];
    fillPoly(ctx, outerPts, PAL.leafInk);

    // Shaded inner base lobe
    const innerPts = [
      [sinusX, sinusY + 0.5],
      [sinusX - dir * (w * 0.48), sinusY - 5.2 * s],
      [sinusX - dir * (w * 0.80), sinusY - 1.4 * s],
      [sinusX - dir * (w * 0.58), sinusY + 4.0 * s],
      [tipX - dir * 1, tipY - 0.5],
      [sinusX + dir * (w * 0.96), sinusY + 2.4 * s],
      [sinusX + dir * (w * 0.88), sinusY - 2.8 * s],
      [sinusX + dir * (w * 0.34), sinusY - 4.9 * s]
    ];
    fillPoly(ctx, innerPts, PAL.leafDark);

    // Dawn-lit upper half of the broad leaf blade catching morning skylight
    fillPoly(ctx, [
      [sinusX, sinusY + 0.5],
      [sinusX - dir * (w * 0.44), sinusY - 4.8 * s],
      [sinusX - dir * (w * 0.72), sinusY - 1.2 * s],
      [tipX - dir * 1.2, tipY - 1],
      [sinusX + dir * (w * 0.32), sinusY - 3.6 * s]
    ], PAL.leafMid);

    // Prominent raised central midrib & angled lateral side veins
    drawLine1px(ctx, sinusX, sinusY, tipX - dir * 1, tipY - 1, PAL.leafLit);
    for (let v = 1; v <= 3; v++) {
      const f = v * 0.25;
      const vx = sinusX + (tipX - sinusX) * f;
      const vy = sinusY + (tipY - sinusY) * f;
      drawLine1px(ctx, vx, vy, vx - dir * (4.2 * s * (1 - f * 0.35)), vy - 1.8 * s, PAL.leafBright);
      drawLine1px(ctx, vx, vy, vx + dir * (4.6 * s * (1 - f * 0.35)), vy - 2.4 * s, PAL.leafLit);
    }
    // Crisp basal cleft notch accent
    rect(ctx, round(sinusX), round(sinusY - 1), 1, 2, PAL.leafInk);
  }

  function drawPalmateFanFrond(ctx, cx, cy, angle, radius, isBacklit, isLower, seed) {
    // M3: Solid dense overlapping curved palmate fan wedge + drooping notched blades
    // (Replaces radial bicycle-spoke pinwheel dandelions completely!)
    const petLen = radius * (isLower ? 0.34 : 0.44);
    const fx = cx + cos(angle) * petLen;
    const fy = cy + sin(angle) * petLen * 0.84 + (isLower ? 3 : 0);

    // Rigid curved stem
    drawLine1px(ctx, cx, cy, fx, fy, PAL.palmWarm);

    const spread = 1.24;
    const bladeCount = 9;
    const fanColDark = isLower ? PAL.leafInk : PAL.leafAbyss;
    const fanColMid  = isLower ? PAL.leafAbyss : PAL.leafDark;
    const fanColTop  = isBacklit ? PAL.leafBright : PAL.leafMid;
    const tipCol     = isBacklit ? PAL.leafRimGold : PAL.leafLit;

    // 1. Solid filled inner fan web so zero background sky/lotus ghosts leak inside crown!
    const webPts = [[fx, fy]];
    for (let b = 0; b < bladeCount; b++) {
      const ba = angle - spread * 0.5 + (b / (bladeCount - 1)) * spread;
      const webR = radius * (0.48 + (b === 4 ? 0.08 : 0));
      webPts.push([
        fx + cos(ba) * webR,
        fy + sin(ba) * webR * 0.86 + (isLower ? 2.5 : 0.8)
      ]);
    }
    fillPoly(ctx, webPts, PAL.leafInk);

    const webInner = [[fx, fy]];
    for (let b = 0; b < bladeCount; b++) {
      const ba = angle - spread * 0.46 + (b / (bladeCount - 1)) * spread * 0.92;
      const webR = radius * (0.42 + (hash2D(seed + b, 9) - 0.5) * 0.05);
      webInner.push([
        fx + cos(ba) * webR,
        fy + sin(ba) * webR * 0.86 + (isLower ? 2 : 0.5)
      ]);
    }
    fillPoly(ctx, webInner, isLower ? fanColMid : fanColTop);

    // 2. Overlapping curved drooping pointed palmate blade fingers radiating from web edge
    for (let b = 0; b < bladeCount; b++) {
      const u = b / (bladeCount - 1);
      const ba = angle - spread * 0.5 + u * spread + (hash2D(seed, b * 7) - 0.5) * 0.08;
      const bLen = radius * (0.76 - abs(u - 0.5) * 0.34 + (b & 1) * 0.06);
      const midR = bLen * 0.52;
      const droop = (isLower ? 6.5 : 3.2) + abs(cos(ba)) * 2.5;
      const mx = fx + cos(ba) * midR;
      const my = fy + sin(ba) * midR * 0.86 + droop * 0.25;
      const tx = fx + cos(ba) * bLen;
      const ty = fy + sin(ba) * bLen * 0.86 + droop;
      const nx = -sin(ba);
      const ny = cos(ba);
      const wBase = max(1.8, radius * 0.085);

      fillPoly(ctx, [
        [fx + nx * wBase, fy + ny * wBase],
        [mx + nx * (wBase * 0.7), my + ny * (wBase * 0.7)],
        [tx, ty + 1],
        [mx - nx * (wBase * 0.7), my - ny * (wBase * 0.7)],
        [fx - nx * wBase, fy - ny * wBase]
      ], PAL.leafInk);

      fillPoly(ctx, [
        [fx + nx * (wBase * 0.65), fy + ny * (wBase * 0.65)],
        [mx + nx * (wBase * 0.48), my + ny * (wBase * 0.48)],
        [tx, ty],
        [mx - nx * (wBase * 0.48), my - ny * (wBase * 0.48)],
        [fx - nx * (wBase * 0.65), fy - ny * (wBase * 0.65)]
      ], (b === 0 || b === bladeCount - 1 || isLower) ? fanColDark : (b === 4 ? fanColTop : fanColMid));

      // Warm backlit dawn rim along upper/outer edge of blade fingers
      if (isBacklit && !isLower && b >= 2 && b <= 6) {
        drawLine1px(ctx, mx, my - 1, tx, ty - 1, tipCol);
      } else if (isBacklit && b >= 3 && b <= 5) {
        drawLine1px(ctx, mx, my, tx, ty, PAL.leafBright);
      }
    }
  }

  function drawSugarPalm(ctx, baseX, baseY, crownX, crownY, frondRadius, seed) {
    const ctrlX = (baseX + crownX) * 0.5 + (crownX >= baseX ? -10 : 10);
    const ctrlY = (baseY + crownY) * 0.5 + 16;
    const steps = 60;

    // Grounded contact shadow on mossy hillock
    fillEllipse(ctx, round(baseX) + 3, round(baseY) + 2, 12, 4, PAL.earthInk, 0.58);
    fillEllipse(ctx, round(baseX), round(baseY), 8, 3, PAL.palmDark);

    // Slender curving ringed Borassus trunk
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const omt = 1 - t;
      const tx = round(omt * omt * baseX + 2 * omt * t * ctrlX + t * t * crownX);
      const ty = round(omt * omt * baseY + 2 * omt * t * ctrlY + t * t * crownY);
      const thick = max(4, round(8.8 - t * 4.6 + (t < 0.08 ? (0.08 - t) * 38 : 0)));
      const x0 = tx - floor(thick * 0.5);

      rect(ctx, x0 - 1, ty - 1, thick + 2, 3, PAL.palmInk);
      rect(ctx, x0, ty - 1, thick, 3, PAL.palmDark);
      rect(ctx, x0 + 1, ty - 1, max(1, thick - 2), 3, PAL.palmMid);
      rect(ctx, x0 + thick - 2, ty - 1, 1, 3, PAL.palmWarm);
      rect(ctx, x0 + thick - 1, ty - 1, 1, 2, PAL.palmRim);
      if ((i % 5) === 0) {
        rect(ctx, x0, ty, thick, 1, PAL.palmInk);
      }
    }

    const cx = round(crownX);
    const cy = round(crownY);

    // Sugar palm fruit cluster tucked beneath crownshaft
    fillDisk(ctx, cx - 3, cy + 7, 3, PAL.palmFruit);
    fillDisk(ctx, cx + 3, cy + 7, 3, PAL.palmFruit);
    rect(ctx, cx - 4, cy + 6, 1, 1, PAL.palmFruitLit);
    rect(ctx, cx + 2, cy + 6, 1, 1, PAL.palmFruitLit);

    // Back tier: drooping shaded lower palmate fans
    const lowerFans = [0.22, 0.78, 2.36, 2.92];
    for (let i = 0; i < lowerFans.length; i++) {
      const a = lowerFans[i] + (hash2D(seed + i, 17) - 0.5) * 0.16;
      drawPalmateFanFrond(ctx, cx, cy, a, frondRadius * 0.96, false, true, seed + i * 19);
    }
    // Core dark foliage heart tying fans together naturally
    fillEllipse(ctx, cx, cy + 1, round(frondRadius * 0.34), round(frondRadius * 0.28), PAL.leafInk);
    fillEllipse(ctx, cx, cy, round(frondRadius * 0.28), round(frondRadius * 0.22), PAL.leafAbyss);

    // Mid & upper tier: lush asymmetric overlapping sunlit palmate fans
    const upperFans = [-2.68, -2.06, -1.42, -0.78, -0.22];
    for (let i = 0; i < upperFans.length; i++) {
      const a = upperFans[i] + (hash2D(seed + i * 3, 29) - 0.5) * 0.16;
      const isLit = a > -2.3 && a < -0.15;
      drawPalmateFanFrond(ctx, cx, cy - 1, a, frondRadius * (0.94 + (i === 2 ? 0.10 : 0)), isLit, false, seed + 100 + i * 13);
    }
  }

  function drawTexturedPalmHillocks(ctx) {
    // Round 3 MAJOR #7: Bayer-dithered fbm2-mottled earthen mound blending
    // seamlessly into drawSouthBankBase (ZERO flat concentric green ovals!)
    for (let y = 594; y <= 690; y += 2) {
      for (let x = 0; x <= 146; x += 2) {
        const d1 = sqrt(((x - 52) / 68) * ((x - 52) / 68) + ((y - 634) / 34) * ((y - 634) / 34));
        const d2 = sqrt(((x - 74) / 56) * ((x - 74) / 56) + ((y - 664) / 26) * ((y - 664) / 26));
        const d3 = sqrt(((x - 20) / 38) * ((x - 20) / 38) + ((y - 670) / 24) * ((y - 670) / 24));
        const m = max(0, 1 - min(d1, min(d2, d3)));
        if (m <= 0.02) continue;

        const n = fbm2(x * 0.055 + 2.3, y * 0.085 + 6.1);
        const fine = vnoise(x * 0.16 + 4.9, y * 0.18 + 1.3);
        const b = bayerAt(x >> 1, y >> 1) * 0.24;
        const weight = m + (n - 0.5) * 0.34 + b * 0.55;
        if (weight < 0.24) continue;

        // Subtle north-east dawn warmth vs deep shaded root underside
        const shade = ((y - 614) / 76) * 0.28 + (1 - n) * 0.24 - fine * 0.12;
        const col = shade > 0.44 ? PAL.mossAbyss : (shade > 0.28 ? PAL.mossDeep : (shade > 0.14 ? PAL.mossDark : PAL.mossMid));
        rect(ctx, x, y, 2, 2, col);
      }
    }

    // Scattered wild grass tufts breaking mound contour organically
    for (let i = 0; i < 16; i++) {
      const gx = round(6 + hash2D(i * 19, 13) * 116);
      const gy = round(608 + hash2D(i * 29, 7) * 74);
      const gh = round(4 + hash2D(i * 13, 31) * 5);
      drawLine1px(ctx, gx, gy, gx - 1, gy - gh, PAL.mossAbyss);
      drawLine1px(ctx, gx + 1, gy, gx + 2, gy - gh + 1, i & 1 ? PAL.mossMid : PAL.mossLit);
    }
  }

  function drawLeftPalmGrove(ctx) {
    drawTexturedPalmHillocks(ctx);

    // 4 lush leaning Borassus sugar palms (bases cleanly y=614..668 — zero bottom clip!)
    drawSugarPalm(ctx, 32, 622, 74, 466, 30, 911);
    drawSugarPalm(ctx, 68, 614, 132, 488, 25, 947);
    drawSugarPalm(ctx, 18, 668, 46, 534, 28, 977);
    drawSugarPalm(ctx, 98, 658, 118, 558, 20, 997);

    // Heart-shaped Alocasia elephant-ear & fern understorey clear of walkable edge
    drawElephantEarLeaf(ctx, 44, 642, 1.15, -1);
    drawElephantEarLeaf(ctx, 84, 634, 0.96, 1);
    drawElephantEarLeaf(ctx, 34, 676, 1.18, 1);

    drawTropicalFern(ctx, 16, 626, 1.15, 31);
    drawTropicalFern(ctx, 62, 646, 1.06, 57);
    drawTropicalFern(ctx, 112, 612, 0.90, 79);
    drawTropicalFern(ctx, 52, 682, 1.20, 113);
    drawTropicalFern(ctx, 94, 678, 0.98, 139);
  }

  // --------------------------------------------------------------------------
  // Pass 3 Feature 5: Ta Prohm Ruin Gallery Arch & Buttress Banyan Roots (C5)
  // --------------------------------------------------------------------------
  function drawWeatheredAshlar(ctx, x, y, w, h, seed, shadeBoost, isDawnTop) {
    const ix = round(x);
    const iy = round(y);
    const iw = max(4, round(w));
    const ih = max(3, round(h));
    const tone = clamp(hash2D(ix + 11, iy + seed) + (shadeBoost || 0), 0, 1);

    const colBody = tone > 0.68 ? PAL.stoneOchre : (tone > 0.34 ? PAL.stoneMid : PAL.stoneShade);
    rect(ctx, ix - 1, iy - 1, iw + 2, ih + 2, PAL.stoneInk);
    rect(ctx, ix, iy, iw, ih, colBody);
    // Crisp west dawn edge catching sky light
    rect(ctx, ix, iy, 1, ih, shadeBoost < -0.1 ? PAL.stoneMid : PAL.stoneWarm);
    rect(ctx, ix + iw - 1, iy, 1, ih, PAL.stoneAbyss);
    rect(ctx, ix, iy, iw - 1, 1, isDawnTop ? PAL.stoneGold : PAL.stoneLit);
    rect(ctx, ix, iy + ih - 1, iw, 1, PAL.stoneAbyss);

    // Subtle mossy pockets on shaded ledges
    if (tone > 0.42 && iw >= 10) {
      const mw = max(3, round(iw * 0.36));
      const mx = ix + floor(hash2D(seed, ix) * max(1, iw - mw));
      rect(ctx, mx, iy, mw, 2, PAL.mossDark);
      rect(ctx, mx + 1, iy, max(1, mw - 2), 1, PAL.mossLit);
    }
    if (iw >= 12 && ih >= 6 && hash2D(iy, ix * 3) > 0.64) {
      rect(ctx, ix + floor(iw * 0.55), iy + 2, 1, max(2, ih - 3), PAL.stoneAbyss);
    }
  }

  function evalPolylineSmooth(pts, u) {
    const n = pts.length - 1;
    const f = clamp(u, 0, 1) * n;
    const idx = min(n - 1, floor(f));
    const t = f - idx;
    const p0 = pts[max(0, idx - 1)];
    const p1 = pts[idx];
    const p2 = pts[idx + 1];
    const p3 = pts[min(n, idx + 2)];
    const t2 = t * t;
    const t3 = t2 * t;
    const x = 0.5 * ((2 * p1[0]) + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3);
    const y = 0.5 * ((2 * p1[1]) + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3);
    return [x, y];
  }

  function drawButtressRoot(ctx, pts, wStart, wEnd, seed) {
    // Round 3 MAJOR #6: Heavy ancient silver-bark buttress roots with crooked
    // organic wobble, stronger stone crevice AO & rough mottled bark texture!
    const segs = pts.length - 1;
    const samples = max(26, segs * 24);
    const leftEdge = [];
    const rightEdge = [];
    const shadowEdgeL = [];
    const shadowEdgeR = [];
    const spineMid = [];
    const spineLit = [];

    for (let i = 0; i <= samples; i++) {
      const u = i / samples;
      const p = evalPolylineSmooth(pts, u);
      const pNext = evalPolylineSmooth(pts, min(1, u + 0.02));
      const pPrev = evalPolylineSmooth(pts, max(0, u - 0.02));
      let tx = pNext[0] - pPrev[0];
      let ty = pNext[1] - pPrev[1];
      const mag = sqrt(tx * tx + ty * ty) || 1;
      tx /= mag;
      ty /= mag;
      const nx = -ty;
      const ny = tx;

      // Crooked gnarled edge wobble + flaring buttress planks
      const sway = (fbm2(u * 13 + seed * 1.7, seed) - 0.5) * 3.0;
      const flareTop = pow(max(0, 1 - u * 2.8), 2) * (wStart * 0.48);
      const flareBot = pow(max(0, (u - 0.70) / 0.30), 2) * (wEnd * 0.68);
      const knot = sin(u * 21 + seed * 1.4) * 1.4 + (vnoise(u * 19 + seed, 4.1) - 0.5) * 2.6;
      const hw = max(1.3, (wStart + (wEnd - wStart) * u) * 0.5 + flareTop + flareBot + knot);

      const lx = p[0] + nx * (sway - hw);
      const ly = p[1] + ny * (sway - hw);
      const rx = p[0] + nx * (sway + hw);
      const ry = p[1] + ny * (sway + hw);
      leftEdge.push([lx, ly]);
      rightEdge.push([rx, ry]);
      shadowEdgeL.push([lx + 4, ly + 3]);
      shadowEdgeR.push([rx + 4.5, ry + 3.5]);
      spineMid.push([p[0] + nx * (sway - hw * 0.14), p[1] + ny * (sway - hw * 0.14)]);
      spineLit.push([p[0] + nx * (sway - hw * 0.52), p[1] + ny * (sway - hw * 0.52)]);
    }

    // 1. Deeper, stronger crevice AO cast onto masonry beneath/east of root
    const shPoly = [];
    for (let i = 0; i <= samples; i++) shPoly.push(shadowEdgeL[i]);
    for (let i = samples; i >= 0; i--) shPoly.push(shadowEdgeR[i]);
    fillPoly(ctx, shPoly, PAL.voidDeep, 0.66);

    // 2. Dark gnarled bark outer outline ribbon
    const inkPoly = [];
    for (let i = 0; i <= samples; i++) inkPoly.push([leftEdge[i][0] - 1, leftEdge[i][1] - 1]);
    for (let i = samples; i >= 0; i--) inkPoly.push([rightEdge[i][0] + 1, rightEdge[i][1] + 1]);
    fillPoly(ctx, inkPoly, PAL.rootInk);

    // 3. Base shaded ash-violet underside
    const bodyPoly = [];
    for (let i = 0; i <= samples; i++) bodyPoly.push(leftEdge[i]);
    for (let i = samples; i >= 0; i--) bodyPoly.push(rightEdge[i]);
    fillPoly(ctx, bodyPoly, PAL.rootDark);

    // 4. Curved midtone silver-ash bark plane
    const midPoly = [];
    for (let i = 0; i <= samples; i++) midPoly.push(leftEdge[i]);
    for (let i = samples; i >= 0; i--) midPoly.push(spineMid[i]);
    fillPoly(ctx, midPoly, PAL.rootMid);

    // 5. Dawn-lit pale alabaster bark flank catching morning light
    const litPoly = [];
    for (let i = 0; i <= samples; i++) litPoly.push([leftEdge[i][0] + 0.5, leftEdge[i][1]]);
    for (let i = samples; i >= 0; i--) litPoly.push(spineLit[i]);
    fillPoly(ctx, litPoly, PAL.rootSilver);

    // 6. Rough ancient bark mottling, longitudinal fissures & moss pockets
    for (let i = 0; i < samples; i++) {
      const a = leftEdge[i];
      const b = leftEdge[i + 1];
      drawLine1px(ctx, a[0] + 0.5, a[1], b[0] + 0.5, b[1], (i % 5 === 0) ? PAL.rootMid : ((i & 3) === 0 ? PAL.rootRim : PAL.rootPale));

      // Mottled bark patches & deep wood fissure cracks along root face
      const barkH = hash2D(i * 11, round(seed * 31));
      if (barkH > 0.36) {
        drawLine1px(ctx, spineMid[i][0], spineMid[i][1], spineMid[i + 1][0], spineMid[i + 1][1], PAL.rootAbyss);
      }
      if (barkH < 0.24) {
        const mx = round((spineLit[i][0] + spineMid[i][0]) * 0.5);
        const my = round((spineLit[i][1] + spineMid[i][1]) * 0.5);
        rect(ctx, mx, my, 2, 2, PAL.rootAsh);
      } else if (barkH > 0.78) {
        rect(ctx, round(rightEdge[i][0] - 2), round(rightEdge[i][1]), 2, 2, PAL.rootInk);
      }
      // Subtle weathered moss clinging on horizontal bends & damp pockets
      if (abs(b[1] - a[1]) < 0.8 && hash2D(i * 7, round(seed * 19)) > 0.42) {
        rect(ctx, round(a[0]), round(a[1] - 1), 2, 2, PAL.mossDark);
        rect(ctx, round(a[0]), round(a[1] - 1), 1, 1, PAL.mossLit);
      }
    }
  }

  // Pre-allocated Zero-GC mask buffer for the unified Ta Prohm canopy crown
  const CANOPY_X0 = 1102;
  const CANOPY_Y0 = 436;
  const CANOPY_W = 179;
  const CANOPY_H = 72;
  const CANOPY_MASK = new Uint8Array(CANOPY_W * CANOPY_H);

  // Asymmetric multi-lobe silhouette [cx, cy, rx, ry] around trunk center (1196, 460)
  const CANOPY_LOBES = [
    [1126, 473, 18, 12],
    [1143, 462, 20, 13],
    [1160, 468, 22, 13],
    [1177, 453, 24, 15],
    [1198, 450, 23, 14],
    [1218, 456, 22, 14],
    [1236, 459, 23, 14],
    [1254, 465, 22, 14],
    [1266, 480, 20, 15],
    [1269, 493, 18, 12],
    [1208, 466, 24, 13]
  ];

  function drawUnifiedTaProhmCanopy(ctx) {
    // Round 5 MAJOR #3: Single unified multi-lobe silhouette mask with
    // exterior-only leafInk outline (zero internal bubble seams!), global
    // upper-west dawn shading, underside crevices & 5x4 leaf-bunch tufts.
    CANOPY_MASK.fill(0);

    // 1. Rasterize all asymmetric overlapping lobes into one unified crown mask
    for (let my = 1; my < CANOPY_H - 1; my++) {
      const y = CANOPY_Y0 + my;
      for (let mx = 1; mx < CANOPY_W - 1; mx++) {
        const x = CANOPY_X0 + mx;
        const wob = fbm2(x * 0.095 + 1.7, y * 0.12 + 3.1) * 0.28 +
                    vnoise(x * 0.29 + 5.3, y * 0.29 + 2.7) * 0.16 - 0.14;
        for (let l = 0; l < CANOPY_LOBES.length; l++) {
          const lb = CANOPY_LOBES[l];
          const dx = (x - lb[0]) / lb[2];
          const dy = (y - lb[1]) / lb[3];
          if (sqrt(dx * dx + dy * dy) - wob <= 0.94) {
            CANOPY_MASK[my * CANOPY_W + mx] = 1;
            break;
          }
        }
      }
    }

    // 2. Render exterior-only perimeter outline & unified globally shaded crown
    for (let my = 1; my < CANOPY_H - 1; my++) {
      const y = CANOPY_Y0 + my;
      const rowOff = my * CANOPY_W;
      for (let mx = 1; mx < CANOPY_W - 1; mx++) {
        if (!CANOPY_MASK[rowOff + mx]) continue;
        const x = CANOPY_X0 + mx;
        const isEdge = !CANOPY_MASK[rowOff + mx - 1] ||
                       (x < W - 1 && !CANOPY_MASK[rowOff + mx + 1]) ||
                       !CANOPY_MASK[rowOff - CANOPY_W + mx] ||
                       !CANOPY_MASK[rowOff + CANOPY_W + mx];
        if (isEdge) {
          ctx.fillStyle = PAL.leafInk;
          ctx.fillRect(x, y, 1, 1);
          continue;
        }

        // Global dawn light gradient from upper-west crown down to deep emerald underside
        const gx = (x - 1106) / 172;
        const gy = (y - 438) / 64;
        const broad = fbm2(x * 0.065 + 4.2, y * 0.085 + 1.9);
        const micro = vnoise(x * 0.26 + 8.1, y * 0.26 + 3.7);
        // Subtle organic underside pocket cavities breaking flat lower rim
        const underPocket = (gy > 0.56 && broad < 0.42) ? -0.22 : 0;
        const b = bayerAt(x, y) * 0.16;
        const lum = clamp(0.76 - gy * 0.72 - gx * 0.16 + (broad - 0.5) * 0.36 + (micro - 0.5) * 0.18 + underPocket + b, 0, 0.99);
        const idx = min(CANOPY_RAMP.length - 1, max(1, floor(lum * CANOPY_RAMP.length)));
        ctx.fillStyle = CANOPY_RAMP[idx];
        ctx.fillRect(x, y, 1, 1);
      }
    }

    // 3. Stamp organic 5x4 leaf-bunch clusters inside interior echoing Pass 2 jungle
    for (let cy = CANOPY_Y0 + 5; cy < CANOPY_Y0 + CANOPY_H - 6; cy += 5) {
      const rowShift = ((cy / 5) & 1) ? 3 : 0;
      for (let cx = CANOPY_X0 + 4 + rowShift; cx < CANOPY_X0 + CANOPY_W - 6; cx += 7) {
        const jx = cx + round((hash2D(cx, cy) - 0.5) * 3);
        const jy = cy + round((hash2D(cy, cx + 19) - 0.5) * 2);
        const mx = jx - CANOPY_X0;
        const my = jy - CANOPY_Y0;
        if (mx < 3 || my < 3 || mx >= CANOPY_W - 4 || my >= CANOPY_H - 4) continue;
        // Stay cleanly inside perimeter so exterior leafInk outline stays crisp
        if (!CANOPY_MASK[my * CANOPY_W + mx] ||
            !CANOPY_MASK[(my - 2) * CANOPY_W + mx] ||
            !CANOPY_MASK[(my + 2) * CANOPY_W + mx] ||
            !CANOPY_MASK[my * CANOPY_W + mx - 2] ||
            !CANOPY_MASK[my * CANOPY_W + mx + 2]) {
          continue;
        }
        const gx = (jx - 1106) / 172;
        const gy = (jy - 438) / 64;
        const h = hash2D(jx * 3, jy * 7);
        if (h < 0.28) continue;

        const baseIdx = clamp(floor((0.82 - gy * 0.68 - gx * 0.14 + (h - 0.5) * 0.22) * CANOPY_RAMP.length), 1, CANOPY_RAMP.length - 1);
        const shadeCol = CANOPY_RAMP[max(0, baseIdx - 1)];
        const litCol = CANOPY_RAMP[min(CANOPY_RAMP.length - 1, baseIdx + 1)];

        // Subtle shadowed lower-right leaf cup + dawn-lit upper-left 5x4 bunch crown
        rect(ctx, jx - 1, jy + 1, 5, 2, shadeCol);
        rect(ctx, jx - 2, jy - 1, 5, 2, CANOPY_RAMP[baseIdx]);
        if (gy < 0.62 && h > 0.45) {
          rect(ctx, jx - 2, jy - 2, 3, 1, litCol);
        }
      }
    }
  }

  function drawVineTendril(ctx, x, y0, len, swaySeed) {
    const px = round(x);
    for (let dy = 0; dy < len; dy++) {
      const drift = round(sin(dy * 0.26 + swaySeed) * 1.4);
      ctx.fillStyle = dy > len * 0.72 ? PAL.leafBright : PAL.leafDark;
      ctx.fillRect(px + drift, round(y0 + dy), 1, 1);
      if ((dy % 5) === 2) {
        ctx.fillStyle = PAL.leafMid;
        ctx.fillRect(px + drift + (dy & 1 ? 1 : -1), round(y0 + dy), 1, 1);
      }
    }
  }

  function drawAngularRubbleChunk(ctx, pts, shadeCol, litCol, mossTop) {
    // Fractured angular Khmer sandstone rubble block (replaces egg-shaped ovals!)
    let minY = Infinity;
    let maxY = -Infinity;
    let minX = Infinity;
    let maxX = -Infinity;
    for (let i = 0; i < pts.length; i++) {
      if (pts[i][0] < minX) minX = pts[i][0];
      if (pts[i][0] > maxX) maxX = pts[i][0];
      if (pts[i][1] < minY) minY = pts[i][1];
      if (pts[i][1] > maxY) maxY = pts[i][1];
    }
    fillEllipse(ctx, (minX + maxX) * 0.5 + 2, maxY + 1, (maxX - minX) * 0.52, 3, PAL.earthInk, 0.55);

    const outPts = [];
    const cx = (minX + maxX) * 0.5;
    const cy = (minY + maxY) * 0.5;
    for (let i = 0; i < pts.length; i++) {
      outPts.push([pts[i][0] + (pts[i][0] < cx ? -1 : 1), pts[i][1] + (pts[i][1] < cy ? -1 : 1)]);
    }
    fillPoly(ctx, outPts, PAL.stoneInk);
    fillPoly(ctx, pts, shadeCol);

    // Top chipped sunlit bevel
    if (pts.length >= 3) {
      drawLine1px(ctx, pts[0][0], pts[0][1], pts[1][0], pts[1][1], litCol);
      drawLine1px(ctx, pts[0][0], pts[0][1] + 1, pts[1][0], pts[1][1] + 1, litCol);
      if (mossTop) {
        const mx0 = pts[0][0] + 1;
        const mx1 = pts[1][0] - 2;
        if (mx1 > mx0) {
          drawLine1px(ctx, mx0, pts[0][1], mx1, pts[1][1], PAL.mossDark);
          drawLine1px(ctx, mx0 + 1, pts[0][1], max(mx0 + 1, mx1 - 2), pts[1][1], PAL.mossLit);
        }
      }
    }
  }

  function drawEasternBanyanRuins(ctx) {
    // 1. Extended mossy embankment berm supporting ruin solid above shoreline y=558..720
    for (let y = 550; y < H; y++) {
      const mLeft = 1096 - round(sin(clamp((y - 550) / 160, 0, 1) * Math.PI) * 8) + floor(fbm2(y * 0.08, 2.3) * 8);
      for (let x = max(1086, mLeft); x < W; x += 2) {
        const edge = smoothstep(mLeft, mLeft + 26, x);
        const n = fbm2(x * 0.04 + 1.2, y * 0.06 + 8.9);
        const b = bayerAt(x >> 1, y >> 1) * 0.22;
        if (edge + b < 0.26) continue;
        const col = n > 0.64 ? PAL.mossMid : (n > 0.36 ? PAL.mossDark : PAL.earthDeep);
        rect(ctx, x, y, 2, 2, col);
      }
    }

    // 2. Stepped mossy terrace foundation firmly seated on east berm (x=1100..1280)
    fillEllipse(ctx, 1192, 660, 96, 26, PAL.voidDeep, 0.44);
    drawWeatheredAshlar(ctx, 1104, 646, 56, 16, 1, -0.05, false);
    drawWeatheredAshlar(ctx, 1160, 648, 66, 15, 2, -0.08, false);
    drawWeatheredAshlar(ctx, 1226, 644, 54, 18, 3, -0.10, false);

    // 3. Solid 3/4 shaded left/west return wall giving real architectural depth!
    const returnWall = [[1102, 514], [1124, 522], [1124, 648], [1102, 642]];
    fillPoly(ctx, returnWall, PAL.stoneInk);
    fillPoly(ctx, [[1103, 516], [1123, 523], [1123, 646], [1103, 641]], PAL.stoneShade);
    for (let ry = 532; ry <= 634; ry += 18) {
      drawLine1px(ctx, 1103, ry, 1123, ry + 5, PAL.stoneAbyss);
      drawLine1px(ctx, 1103, ry + 1, 1123, ry + 6, PAL.stoneMid);
    }
    // Warm dawn rim along outer west corner edge
    drawLine1px(ctx, 1103, 516, 1103, 641, PAL.stoneWarm);

    // 4. Recessed dark gallery doorway void (x=1154..1226, y=525..648)
    rect(ctx, 1154, 525, 72, 124, PAL.voidDeep);

    // Subtle Bayer-dithered dawn bounce filtering softly across receding chamber floor
    for (let y = 560; y <= 636; y++) {
      const f = clamp((y - 560) / 76, 0, 1);
      for (let x = 1172; x <= 1206; x++) {
        const dx = abs(x - 1189) / (9 + f * 9);
        if (dx > 1) continue;
        const glow = (1 - dx) * (0.28 + f * 0.22) + bayerAt(x, y) * 0.28;
        if (glow > 0.56) {
          ctx.fillStyle = PAL.dawnApricot;
          ctx.globalAlpha = 0.22;
          ctx.fillRect(x, y, 1, 1);
        } else if (glow > 0.34) {
          ctx.fillStyle = PAL.dawnRose;
          ctx.globalAlpha = 0.18;
          ctx.fillRect(x, y, 1, 1);
        }
      }
    }
    ctx.globalAlpha = 1;

    // Worn receding rubble steps inside dark gallery doorway (aligned to x=1170..1208)
    rect(ctx, 1168, 634, 42, 5, PAL.stoneAbyss);
    rect(ctx, 1170, 634, 38, 1, PAL.stoneShade);
    rect(ctx, 1164, 640, 50, 6, PAL.stoneShade);
    rect(ctx, 1166, 640, 46, 1, PAL.stoneOchre);

    // 5. Left & right weathered sandstone gallery piers (gapless masonry!)
    const leftCourses = [
      [1123, 628, 35, 18], [1124, 610, 34, 18], [1123, 592, 35, 18],
      [1125, 574, 33, 18], [1123, 556, 35, 18], [1124, 538, 34, 18],
      [1122, 522, 38, 16]
    ];
    for (let i = 0; i < leftCourses.length; i++) {
      const c = leftCourses[i];
      drawWeatheredAshlar(ctx, c[0], c[1], c[2], c[3], 10 + i * 7, 0.08, i === leftCourses.length - 1);
      rect(ctx, c[0] + 6, c[1] + 2, 2, c[3] - 4, PAL.stoneAbyss);
      rect(ctx, c[0] + 8, c[1] + 2, 1, c[3] - 4, PAL.stoneLit);
    }

    const rightCourses = [
      [1222, 628, 58, 18], [1224, 610, 56, 18], [1222, 592, 58, 18],
      [1224, 574, 56, 18], [1222, 556, 58, 18], [1225, 538, 55, 18],
      [1220, 522, 60, 16], [1234, 506, 46, 16], [1246, 492, 34, 14]
    ];
    for (let i = 0; i < rightCourses.length; i++) {
      const c = rightCourses[i];
      drawWeatheredAshlar(ctx, c[0], c[1], c[2], c[3], 40 + i * 5, -0.06, i >= 7);
    }

    // 6. Solid gapless Khmer corbeled lintel frieze & broken triangular pediment
    drawWeatheredAshlar(ctx, 1110, 508, 166, 16, 81, 0.04, false);
    for (let fx = 1126; fx <= 1252; fx += 14) {
      rect(ctx, fx, 513, 8, 6, PAL.stoneAbyss);
      rect(ctx, fx + 1, 514, 6, 4, PAL.stoneWarm);
      rect(ctx, fx + 3, 515, 2, 2, PAL.stoneSun);
    }
    drawWeatheredAshlar(ctx, 1120, 494, 146, 14, 87, 0.06, true);
    drawWeatheredAshlar(ctx, 1138, 480, 108, 14, 93, 0.08, true);
    drawWeatheredAshlar(ctx, 1156, 466, 70, 14, 97, 0.10, true);
    drawWeatheredAshlar(ctx, 1172, 454, 34, 12, 101, 0.12, true);
    drawWeatheredAshlar(ctx, 1124, 485, 10, 10, 105, 0.06, true);
    drawWeatheredAshlar(ctx, 1250, 476, 12, 14, 109, 0.02, true);

    // 6b. Round 5 MAJOR #2: Crisp stepped Khmer corbeled arch anchored FLUSH onto
    //     inner jamb edges x=1170..1208 (38px -> 12px apex, zero overhang notches!)
    rect(ctx, 1154, 526, 72, 34, PAL.voidDeep);
    // [y, h, leftVoidX, rightVoidX, leftTone, rightTone]
    const archTiers = [
      [526, 7, 1183, 1195, PAL.stoneOchre, PAL.stoneMid],   // dark apex: 12px (1183..1195)
      [533, 7, 1179, 1199, PAL.stoneMid,   PAL.stoneShade], // dark gap:  20px (1179..1199)
      [540, 7, 1176, 1202, PAL.stoneOchre, PAL.stoneMid],   // dark gap:  26px (1176..1202)
      [547, 7, 1173, 1205, PAL.stoneMid,   PAL.stoneShade], // dark gap:  32px (1173..1205)
      [554, 6, 1170, 1208, PAL.stoneOchre, PAL.stoneMid]    // flush on inner jambs: 38px (1170..1208)
    ];
    for (let s = 0; s < archTiers.length; s++) {
      const t = archTiers[s];
      const ty = t[0];
      const th = t[1];
      const lv = t[2];
      const rv = t[3];
      const lw = lv - 1154;
      const rw = 1226 - rv;

      // Left solid coursed stone spandrel & stepped corbel riser
      rect(ctx, 1154, ty, lw, th, t[4]);
      rect(ctx, 1154, ty, lw, 1, PAL.stoneWarm);
      rect(ctx, 1154, ty, 1, th - 1, PAL.stoneOchre);
      rect(ctx, 1162, ty + 1, 1, max(1, th - 2), PAL.stoneAbyss);
      rect(ctx, lv - 1, ty, 1, th - 1, PAL.stoneWarm);
      rect(ctx, 1154, ty + th - 1, lw, 1, PAL.stoneInk);

      // Right solid coursed stone spandrel & stepped corbel riser
      rect(ctx, rv, ty, rw, th, t[5]);
      rect(ctx, rv, ty, rw, 1, PAL.stoneOchre);
      rect(ctx, rv, ty, 1, th - 1, PAL.stoneWarm);
      rect(ctx, 1218, ty + 1, 1, max(1, th - 2), PAL.stoneInk);
      rect(ctx, rv, ty + th - 1, rw, 1, PAL.stoneInk);
    }

    // Crisp narrow shadow slot capping apex directly below frieze (y=525)
    rect(ctx, 1154, 525, 72, 1, PAL.stoneInk);

    // Carved Khmer pilaster capitals & inner jambs aligned FLUSH at x=1170 / x=1208!
    // Left jamb column (x=1154..1170) & right jamb column (x=1208..1226)
    rect(ctx, 1154, 560, 16, 86, PAL.stoneShade);
    rect(ctx, 1154, 560, 16, 3, PAL.stoneOchre);
    rect(ctx, 1154, 560, 16, 1, PAL.stoneWarm);
    rect(ctx, 1154, 563, 16, 1, PAL.stoneInk);
    rect(ctx, 1158, 564, 2, 82, PAL.stoneAbyss);
    rect(ctx, 1168, 564, 2, 82, PAL.stoneMid);
    rect(ctx, 1170, 560, 1, 86, PAL.stoneWarm); // flush inner jamb highlight at x=1170

    rect(ctx, 1208, 560, 18, 86, PAL.stoneAbyss);
    rect(ctx, 1208, 560, 18, 3, PAL.stoneShade);
    rect(ctx, 1208, 560, 18, 1, PAL.stoneOchre);
    rect(ctx, 1208, 563, 18, 1, PAL.stoneInk);
    rect(ctx, 1208, 560, 1, 86, PAL.stoneMid); // flush inner jamb edge at x=1208
    rect(ctx, 1218, 564, 2, 82, PAL.stoneInk);

    // 7. Fallen angular mossy sandstone rubble chunks anchoring ruin base
    drawAngularRubbleChunk(ctx, [[1096, 658], [1116, 654], [1124, 670], [1092, 672]], PAL.stoneShade, PAL.stoneWarm, true);
    drawAngularRubbleChunk(ctx, [[1126, 668], [1152, 664], [1158, 680], [1122, 684]], PAL.stoneMid, PAL.stoneLit, true);
    drawAngularRubbleChunk(ctx, [[1192, 664], [1222, 662], [1226, 678], [1186, 680]], PAL.stoneShade, PAL.stoneOchre, true);
    drawAngularRubbleChunk(ctx, [[1240, 668], [1274, 664], [1278, 684], [1234, 686]], PAL.stoneAbyss, PAL.stoneMid, true);

    // 8. Massive gnarled Tetrameles trunk base collar & ancient silver-bark buttress roots
    // Thick flared trunk collar anchored solidly from canopy down into pediment stone (x=1168..1222, y=458..508)
    fillPoly(ctx, [
      [1168, 458], [1222, 458], [1228, 496], [1218, 510],
      [1162, 510], [1166, 494]
    ], PAL.rootInk);
    fillPoly(ctx, [
      [1170, 459], [1220, 459], [1225, 496], [1216, 508],
      [1165, 508], [1168, 494]
    ], PAL.rootDark);
    fillPoly(ctx, [
      [1171, 460], [1202, 460], [1198, 508], [1166, 508], [1169, 494]
    ], PAL.rootMid);
    fillPoly(ctx, [
      [1171, 460], [1186, 460], [1180, 508], [1167, 508]
    ], PAL.rootSilver);
    // Deep vertical bark flutes & moss crevices across trunk base
    for (let tx = 1174; tx <= 1216; tx += 7) {
      drawLine1px(ctx, tx, 462, tx - 2, 506, PAL.rootAbyss);
      if (tx <= 1196) drawLine1px(ctx, tx - 1, 462, tx - 3, 506, PAL.rootPale);
    }
    rect(ctx, 1172, 488, 6, 4, PAL.mossDark);
    rect(ctx, 1173, 488, 3, 2, PAL.mossLit);
    rect(ctx, 1204, 492, 5, 3, PAL.mossDark);

    // Twin flared trunk forks anchoring trunk collar into buttress cascade
    drawButtressRoot(ctx, [[1184, 476], [1178, 492], [1168, 504], [1156, 514]], 20, 12, 1.1);
    drawButtressRoot(ctx, [[1210, 476], [1216, 492], [1224, 504], [1232, 514]], 18, 12, 2.4);

    // Hero buttress 1 — pouring over west pediment ledge down left pier into mossy earth
    drawButtressRoot(ctx, [
      [1160, 502], [1140, 518], [1132, 548], [1130, 586],
      [1124, 622], [1108, 650], [1096, 674], [1090, 692]
    ], 15, 6, 3.1);

    // Buttress 2 — shifted ~10px west so left stepped corbel arch reads sharply unobstructed
    drawButtressRoot(ctx, [
      [1152, 508], [1146, 532], [1143, 566], [1141, 606],
      [1139, 646], [1142, 674], [1148, 688]
    ], 8.5, 4.2, 4.7);

    // Buttress 3 — clinging tightly across carved frieze down west return corner into moss
    drawButtressRoot(ctx, [
      [1156, 508], [1130, 514], [1110, 524], [1106, 558], [1102, 598], [1098, 640], [1094, 668]
    ], 8.5, 3.8, 5.9);

    // Buttress 4 — right main cascade hugging doorway shoulder down into rubble
    drawButtressRoot(ctx, [
      [1224, 504], [1232, 528], [1234, 564], [1230, 602],
      [1236, 636], [1228, 664], [1216, 682], [1208, 694]
    ], 16, 6.2, 7.2);

    // Buttress 5 — sweeping outer right buttress clutching frame edge into turf
    drawButtressRoot(ctx, [
      [1230, 506], [1254, 522], [1262, 556], [1266, 594],
      [1264, 632], [1270, 666], [1276, 694]
    ], 12, 5.2, 8.8);

    // Crooked secondary sub-root forks gripping over stone joints & rubble
    drawButtressRoot(ctx, [
      [1128, 616], [1148, 638], [1166, 660], [1178, 680], [1190, 696]
    ], 7.0, 3.0, 10.2);
    drawButtressRoot(ctx, [
      [1132, 558], [1118, 574], [1112, 598], [1108, 622]
    ], 5.2, 2.2, 12.6);
    drawButtressRoot(ctx, [
      [1234, 574], [1248, 588], [1252, 616], [1256, 646], [1262, 672]
    ], 6.0, 2.4, 14.1);
    drawButtressRoot(ctx, [
      [1232, 628], [1216, 646], [1202, 666], [1194, 684]
    ], 4.8, 2.0, 15.8);

    // 9. Delicate hanging aerial banyan vine tendrils tucked at outer arch corners
    //    (Leaves the stepped corbeled arch x=1158..1222, y=526..560 completely clear!)
    drawVineTendril(ctx, 1150, 526, 14, 1.3);
    drawVineTendril(ctx, 1155, 526, 10, 2.8);
    drawVineTendril(ctx, 1223, 526, 15, 4.1);
    drawVineTendril(ctx, 1228, 526, 11, 5.5);
    drawVineTendril(ctx, 1112, 520, 22, 0.9);

    // 10. Round 5 MAJOR #3: Single unified multi-lobe canopy silhouette (zero internal rings!)
    fillEllipse(ctx, 1196, 474, 38, 7, PAL.leafInk, 0.44);
    drawUnifiedTaProhmCanopy(ctx);

    // Grounded tropical ferns & elephant-ear leaves nestled around rubble
    drawElephantEarLeaf(ctx, 1106, 678, 1.0, -1);
    drawTropicalFern(ctx, 1126, 686, 1.12, 211);
    drawTropicalFern(ctx, 1174, 682, 1.02, 229);
    drawTropicalFern(ctx, 1250, 688, 1.22, 241);
    drawTropicalFern(ctx, 1216, 684, 0.94, 257);
  }

  // --------------------------------------------------------------------------
  // Pass 3 Feature 6: Organic Mossy Turf, Ferns & Corner Rubble Frame (M6)
  // --------------------------------------------------------------------------
  function drawBottomForegroundFrame(ctx) {
    // M6: Varying-height organic olive-moss Bayer-dithered corner vignette
    // (ZERO flat near-black gutter bar and ZERO identical grey egg boulders!)
    for (let x = 0; x < W; x += 2) {
      const cornerWeight = max(
        smoothstep(300, 0, x),
        smoothstep(940, 1280, x)
      );
      const nWave = fbm2(x * 0.022 + 5.7, 3.1);
      const startY = round(706 - cornerWeight * 16 - nWave * 10);

      for (let y = startY; y < H; y += 2) {
        const dt = clamp((y - startY) / max(1, H - startY), 0, 1);
        const nTex = fbm2(x * 0.065 + 3.4, y * 0.085 + 1.8);
        const b = bayerAt(x >> 1, y >> 1) * 0.28;
        if (dt + b < 0.20) continue;

        const lum = clamp(0.18 + nTex * 0.26 - dt * (0.14 + cornerWeight * 0.16), 0, 0.99);
        const col = lum > 0.32 ? PAL.mossDark : (lum > 0.20 ? PAL.mossDeep : PAL.earthDark);
        rect(ctx, x, y, 2, 2, col);
      }
    }

    // Subtle organic tufts of wild olive grass scattered asymmetrically along lower margin
    for (let i = 0; i < 28; i++) {
      const gx = round(18 + hash2D(i * 37, 91) * 1244);
      const isCenter = gx > 320 && gx < 910;
      const gy = round((isCenter ? 708 : 698) + hash2D(i * 19, 43) * 12);
      const gh = round((isCenter ? 4 : 7) + hash2D(i * 11, 7) * 5);
      drawLine1px(ctx, gx, gy, gx - 2, gy - gh, PAL.mossAbyss);
      drawLine1px(ctx, gx + 1, gy, gx + 2, gy - gh + 1, PAL.mossMid);
      if (i % 3 === 0) {
        drawLine1px(ctx, gx - 1, gy, gx, gy - gh - 1, PAL.mossLit);
      }
    }

    // Asymmetrically grouped angular fractured mossy sandstone chunks (3 natural clusters)
    // Cluster A — west palm bank toe
    drawAngularRubbleChunk(ctx, [[106, 704], [128, 698], [136, 712], [100, 714]], PAL.stoneShade, PAL.stoneOchre, true);
    drawAngularRubbleChunk(ctx, [[140, 709], [156, 706], [160, 716], [138, 717]], PAL.stoneAbyss, PAL.stoneMid, false);
    // Cluster B — sparse mid-east bank stone edge (calm open center!)
    drawAngularRubbleChunk(ctx, [[752, 710], [770, 706], [776, 716], [748, 717]], PAL.stoneShade, PAL.stoneOchre, true);
    // Cluster C — east ruin approach rubble
    drawAngularRubbleChunk(ctx, [[998, 706], [1024, 700], [1032, 714], [992, 716]], PAL.stoneShade, PAL.stoneWarm, true);
    drawAngularRubbleChunk(ctx, [[1036, 708], [1052, 704], [1058, 716], [1032, 717]], PAL.stoneAbyss, PAL.stoneMid, true);
    drawAngularRubbleChunk(ctx, [[1084, 704], [1108, 698], [1114, 714], [1078, 715]], PAL.stoneMid, PAL.stoneOchre, true);

    // Richer layered ferns framing bottom-left & bottom-right corners
    const cornerFerns = [
      [26, 712, 1.24, 301], [72, 714, 1.05, 311], [176, 714, 0.88, 331],
      [964, 714, 0.90, 367], [1068, 714, 1.02, 383], [1158, 712, 1.18, 397],
      [1238, 710, 1.28, 419]
    ];
    for (let i = 0; i < cornerFerns.length; i++) {
      const bf = cornerFerns[i];
      drawTropicalFern(ctx, bf[0], bf[1], bf[2], bf[3]);
    }
  }

  // --------------------------------------------------------------------------
  // Pass 3 Main Entry Point
  // --------------------------------------------------------------------------
  function drawAngkorForeground(ctx) {
    drawMoatLotusGarden(ctx);
    drawShorelineTransition(ctx);
    drawNagaCauseway(ctx);
    drawLeftPalmGrove(ctx);
    drawEasternBanyanRuins(ctx);
    drawBottomForegroundFrame(ctx);
    ctx.globalAlpha = 1;
  }

  // --------------------------------------------------------------------------
  // Register Angkor Wat 3-Pass Backdrop Composition
  // --------------------------------------------------------------------------
  PC.SceneComposer.defineBackdrop('angkor-wat', function (composer, cfg, kits) {
    // Register RegionMask polygons upfront so compiled mode captures every tag
    ensureAngkorRegions(composer.mask, cfg);

    composer.pass(1, 'layout-and-masks', function (ctx, mask, c, k) {
      ensureAngkorRegions(mask || composer.mask, c || cfg);
      const passes = PC.AngkorWatPasses;
      if (passes && passes.pass1) {
        invokeSiblingPass(passes.pass1, ctx, mask || composer.mask, c || cfg, k || kits);
      }
      ctx.globalAlpha = 1;
    });

    composer.pass(2, 'structures-and-foliage', function (ctx, mask, c, k) {
      // Ground-Before-Buildings Seam Rule: paint continuous mossy south bank,
      // serene perspective Khmer sandstone terrace, and flush shrine inlay
      // BEFORE pass2 draws.
      drawSouthBankBase(ctx);

      const passes = PC.AngkorWatPasses;
      if (passes && passes.pass2) {
        invokeSiblingPass(passes.pass2, ctx, mask || composer.mask, c || cfg, k || kits);
      }
      ctx.globalAlpha = 1;
    });

    composer.pass(3, 'micro-details-and-fixtures', function (ctx) {
      drawAngkorForeground(ctx);
      ctx.globalAlpha = 1;
    });
  });
})(window);
