/* ==========================================================================
   World Pack: Santorini, Greece — backdrop-pass3.js
   Track A — Dense Stepped Cliffside Urban (1280x720 handcrafted 16-bit art)
   Oia Blue Domes, Cycladic Windmill & Aegean Caldera Sunset
   - Registers SceneComposer.defineBackdrop('santorini', ...)
   - Orchestrates:
     * Pass 1 (layout-and-masks): invokes PC.SantoriniPasses.pass1 and ensures
       sea, cliff, walkable, parapet, and terrace RegionMask polygons exist.
     * Pass 2 (structures-and-foliage): Ground-Before-Buildings Seam Rule —
       paints the unified foreshortened whitewashed Aegean marble terrace
       paving across oia_marble_walk, caldera_belvedere, and taverna_terrace
       (plus volcanic skirt edge and Cycladic wave meander curb border) BEFORE
       invoking PC.SantoriniPasses.pass2, then grounds shopfronts with a gentle
       cool lavender contact shadow band along y=466..471.
     * Pass 3 (micro-details-and-fixtures):
       1. Whitewashed caldera parapet wall following cliffEdgeX(y) diagonally
          from y=464 down to y=720 with sunset-amber coping lip, shaded
          cobalt-lavender inner wall, 4 arched drainage scuppers, volcanic rock
          bonding, corner piers, 3 terracotta coping pots, and Bayer-dithered
          eastward cast shadows.
       2. Finished bottom terraced retaining edge (y=684..720) with stone cap
          coping, recessed lower-Oia stair lip, volcanic basalt boulders, coastal
          herbs, and terracotta geranium planters — zero flat cutoff at y=686.
       3. Overhead upper-right cedar & cane bougainvillea pergola
          (x=1140..1280, y=418..470) supported by an off-lane pillar (x=1246..1258).
       4. Diagonal wall/post braces and dim catenary festoon wire draped across
          taverna_terrace (x=960..1235, y=464..496; live bulbs & glow animated
          in effects.js).
       5. Grounded right-edge garden corner (x=1225..1280, y=560..720) with
          ribbed terracotta planters, cascading magenta bougainvillea, silvery
          olive branches, and prickly-pear cactus paddles, keeping x<=1240
          walkable lanes and y=632..680 open.
   - Pure hex color tokens only, integer coordinates, zero canvas blur/fades.
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity = global.PixelCity || {};
  const passesRef = PC.SantoriniPasses = PC.SantoriniPasses || {};

  const W = 1280;
  const H = 720;

  const floor = Math.floor;
  const round = Math.round;
  const min = Math.min;
  const max = Math.max;
  const abs = Math.abs;
  const sin = Math.sin;
  const cos = Math.cos;

  // Safe deterministic math fallbacks in case a unit test loads standalone
  function clamp(v, lo, hi) {
    return v < lo ? lo : (v > hi ? hi : v);
  }

  const BAYER4 = [
    -0.46875,  0.03125, -0.34375,  0.15625,
     0.28125, -0.21875,  0.40625, -0.09375,
    -0.28125,  0.21875, -0.40625,  0.09375,
     0.46875, -0.03125,  0.34375, -0.15625
  ];

  function hash2D(ix, iy) {
    if (PC.MathUtils && typeof PC.MathUtils.hash2D === 'function') {
      return PC.MathUtils.hash2D(ix | 0, iy | 0);
    }
    let n = (Math.imul(ix | 0, 374761393) + Math.imul(iy | 0, 668265263)) | 0;
    n = Math.imul(n ^ (n >>> 13), 1274126177);
    return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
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

  function smoothstep(e0, e1, x) {
    const t = clamp((x - e0) / (e1 - e0 || 1), 0, 1);
    return t * t * (3 - 2 * t);
  }

  // --------------------------------------------------------------------------
  // Locked Stage-0 Coordinates & Shared Single-Source-of-Truth Queries
  // --------------------------------------------------------------------------
  const BASE_CLIFF_PTS = [
    [445, 720],
    [515, 585],
    [575, 450],
    [595, 325],
    [710, 285],
    [875, 245],
    [1120, 212],
    [1280, 198]
  ];

  const OIA_MARBLE_WALK = [
    [635, 466],
    [1240, 466],
    [1240, 566],
    [542, 566],
    [588, 512]
  ];

  const CALDERA_BELVEDERE = [
    [545, 558],
    [860, 558],
    [840, 686],
    [492, 686],
    [516, 622],
    [534, 578]
  ];

  const TAVERNA_TERRACE = [
    [830, 540],
    [1240, 540],
    [1240, 686],
    [820, 686]
  ];

  const SEA_POLY = [
    [0, 260],
    [660, 260],
    [710, 285],
    [595, 325],
    [575, 450],
    [515, 585],
    [445, 720],
    [0, 720]
  ];

  const CLIFF_POLY = [
    [445, 720],
    [515, 585],
    [575, 450],
    [595, 325],
    [710, 285],
    [875, 245],
    [1120, 212],
    [1280, 198],
    [1280, 720]
  ];

  const PARAPET_POLY = [
    [574, 466],
    [588, 466],
    [570, 512],
    [551, 558],
    [540, 578],
    [520, 622],
    [491, 686],
    [472, 720],
    [450, 720],
    [468, 686],
    [501, 622],
    [523, 578],
    [532, 558],
    [552, 512]
  ];

  const FESTOON_X0 = 978;
  const FESTOON_Y0 = 421;
  const FESTOON_X1 = 1264;
  const FESTOON_Y1 = 423;
  const FESTOON_SAG = 10;

  const PERGOLA_BOUNDS = { x0: 1140, x1: 1280, y0: 418, y1: 470 };

  function localCliffEdgeX(y) {
    if (y >= BASE_CLIFF_PTS[0][1]) return BASE_CLIFF_PTS[0][0];
    const last = BASE_CLIFF_PTS.length - 1;
    if (y <= BASE_CLIFF_PTS[last][1]) return BASE_CLIFF_PTS[last][0];
    for (let i = 0; i < last; i++) {
      const x0 = BASE_CLIFF_PTS[i][0];
      const y0 = BASE_CLIFF_PTS[i][1];
      const x1 = BASE_CLIFF_PTS[i + 1][0];
      const y1 = BASE_CLIFF_PTS[i + 1][1];
      if (y <= y0 && y >= y1) {
        const t = (y0 - y) / ((y0 - y1) || 1);
        return x0 + (x1 - x0) * t;
      }
    }
    return BASE_CLIFF_PTS[last][0];
  }

  function cliffEdgeX(y) {
    if (passesRef && typeof passesRef.cliffEdgeX === 'function' && passesRef.cliffEdgeX !== cliffEdgeX) {
      return passesRef.cliffEdgeX(y);
    }
    return localCliffEdgeX(y);
  }

  function parapetOuterX(y) {
    const dt = clamp((y - 466) / 220, 0, 1);
    return round(cliffEdgeX(y) + 5 + dt * 1);
  }

  function parapetCopingWidth(y) {
    const dt = clamp((y - 466) / 220, 0, 1);
    return round(10 + dt * 7);
  }

  function parapetInnerX(y) {
    return parapetOuterX(y) + parapetCopingWidth(y);
  }

  function parapetWallFaceSpan(y) {
    const dt = clamp((y - 466) / 220, 0, 1);
    return round(6 + dt * 6);
  }

  function parapetBaseX(y) {
    return parapetInnerX(y) + parapetWallFaceSpan(y);
  }

  // Exact 13 festoon bulb socket coordinates matching effects.js (u = i / 12)
  const FESTOON_BULB_COUNT = 13;
  const FESTOON_BULBS = [];
  for (let i = 0; i < FESTOON_BULB_COUNT; i++) {
    const u = i / (FESTOON_BULB_COUNT - 1);
    const bx = round(FESTOON_X0 + u * (FESTOON_X1 - FESTOON_X0));
    const by = round((FESTOON_Y0 + u * (FESTOON_Y1 - FESTOON_Y0)) + 4 * FESTOON_SAG * u * (1 - u));
    FESTOON_BULBS.push([bx, by]);
  }

  function festoonY(x) {
    const t = clamp((x - FESTOON_X0) / (FESTOON_X1 - FESTOON_X0), 0, 1);
    return round(FESTOON_Y0 + (FESTOON_Y1 - FESTOON_Y0) * t + 4 * FESTOON_SAG * t * (1 - t));
  }

  // Export shared helpers safely without overwriting Pass 1's cliffEdgeX
  if (typeof passesRef.cliffEdgeX !== 'function') {
    passesRef.cliffEdgeX = localCliffEdgeX;
  }
  passesRef.parapetOuterX = parapetOuterX;
  passesRef.parapetInnerX = parapetInnerX;
  passesRef.parapetBaseX = parapetBaseX;
  passesRef.festoonY = festoonY;
  passesRef.festoonBulbs = FESTOON_BULBS;
  passesRef.festoonAnchors = {
    x0: FESTOON_X0,
    y0: FESTOON_Y0,
    x1: FESTOON_X1,
    y1: FESTOON_Y1,
    sag: FESTOON_SAG,
    count: FESTOON_BULB_COUNT
  };
  passesRef.pergolaBounds = PERGOLA_BOUNDS;
  passesRef.regions = {
    sea: SEA_POLY,
    cliff: CLIFF_POLY,
    walkable: [OIA_MARBLE_WALK, CALDERA_BELVEDERE, TAVERNA_TERRACE],
    parapet: PARAPET_POLY,
    terrace: TAVERNA_TERRACE
  };

  // --------------------------------------------------------------------------
  // Pure Hex Palette — Cycladic Sunset Bounce Light & Aegean Shadow Harmony
  // --------------------------------------------------------------------------
  const PAL = {
    ink: '#1e192b',
    shadowDeep: '#323557',
    shadowMid: '#4c5078',
    shadowSoft: '#6a6d96',
    shadowPale: '#8c8eb5',
    shadowWash: '#aeaed1',

    // Deepened golden-hour dusk marble paving (~18-24% richer sunset-to-lavender value ramp)
    // so whitewashed walls, telescopes, linen NPCs, and lantern pools POP clearly!
    slabSunPeak: '#f0c898',
    slabSunGold: '#e3b286',
    slabSunPeach: '#d49d7d',
    slabWarmIvory: '#c48e7b',
    slabIvory: '#b08282',
    slabAlabaster: '#9c788a',
    slabPearl: '#8a6f8f',
    slabLavender: '#79678f',
    slabShade: '#695f8a',
    slabDeepShade: '#57527d',
    jointSun: '#7a595c',
    jointMid: '#5a4e70',
    jointShade: '#3d395c',
    crackCol: '#4c4466',

    // Soft warm glow tones spilling gently from arcade doors & kafenio court
    warmSpillCore: '#f5b86e',
    warmSpillSoft: '#d48d68',

    // Cycladic meander mosaic trim (harmonized muted Aegean indigo + dusk cream)
    mosaicInk: '#2c4166',
    mosaicBlue: '#43628c',
    mosaicSky: '#6380a8',
    mosaicIvory: '#cfc0ba',

    // Whitewashed limewash parapet & curb plaster (crisp sunlit edge vs cool shade)
    limeSunLip: '#fff1d1',
    limeAmber: '#ffd494',
    limeApricot: '#ebaa73',
    limeCrown: '#f2e3d5',
    limeMid: '#dfd0ce',
    limeCool: '#c2b9cc',
    limeShade1: '#a29ec2',
    limeShade2: '#8281ab',
    limeShade3: '#646591',
    limeShade4: '#4a4c78',
    limeBaseAO: '#2a2d4f',
    outlineDark: '#23223b',
    scupperVoid: '#181a30',
    scupperInner: '#2a2d4a',
    dampStain: '#4b4f75',

    // Santorini volcanic scoria & basalt cliff rocks (matched to Pass 1 BASALT_PAL & RUST_TUFF_PAL)
    rockInk: '#120f1d',
    rockAbyss: '#1c162a',
    rockDark: '#282034',
    rockMid: '#382c3e',
    rockSlate: '#4a3a48',
    rockMauve: '#624a50',
    rockRustDark: '#58282c',
    rockRust: '#763430',
    rockWarm: '#944234',
    rockSunRim: '#cc8a62',
    rockAmberRim: '#e48e5c',

    // Terracotta Aegean clay pots & amphorae
    clayInk: '#2b1214',
    clayDark: '#692a1e',
    clayMid: '#963f2a',
    clayWarm: '#bf5938',
    clayLit: '#de794e',
    clayRim: '#f5a578',
    soilDark: '#241819',
    soilMid: '#3f2924',

    // Foliage: Mediterranean olive, herbs, ivy & prickly-pear cactus
    leafInk: '#13241d',
    leafDark: '#1e3828',
    leafMid: '#305435',
    leafBright: '#4e7a43',
    leafSun: '#7da157',
    oliveDark: '#374a39',
    oliveMid: '#587056',
    oliveLight: '#82997a',
    oliveRim: '#b3c4a3',
    cactusDark: '#1f3b2b',
    cactusMid: '#375c40',
    cactusLight: '#5a8554',
    cactusRim: '#8cb370',
    cactusFig: '#cf484f',
    cactusFigLit: '#f28274',

    // Vibrant Santorini magenta bougainvillea & scarlet geraniums
    bougInk: '#3b0e28',
    bougDeep: '#661642',
    bougMid: '#9e245c',
    bougBright: '#d43c7a',
    bougLit: '#f26ea2',
    bougSpark: '#ffabc9',
    geranDark: '#75182d',
    geranMid: '#b5283d',
    geranBright: '#e34952',
    geranLit: '#ff8a80',

    // Weathered driftwood cedar pergola, bamboo canes & wrought iron festoon
    woodInk: '#211314',
    woodDark: '#3d261e',
    woodMid: '#664030',
    woodWarm: '#8f5d3e',
    woodLit: '#ba8252',
    woodSun: '#e0aa6e',
    caneDark: '#4f3826',
    caneMid: '#7c5939',
    caneLit: '#ab8254',
    ironDark: '#1e1929',
    ironMid: '#3a344a',
    brassDark: '#4d3a24',
    brassLit: '#8f6e3b',
    bulbGlass: '#d6c8b2',
    bulbWarm: '#ffe6ad',
    bulbDim: '#9c8c7e'
  };

  const SLAB_SUN_RAMP = [
    PAL.slabDeepShade,
    PAL.slabShade,
    PAL.slabLavender,
    PAL.slabPearl,
    PAL.slabAlabaster,
    PAL.slabIvory,
    PAL.slabWarmIvory,
    PAL.slabSunPeach,
    PAL.slabSunGold,
    PAL.slabSunPeak
  ];

  // Hand-placed parapet terracotta coping pots: [y, radiusScale, flowerType]
  const PARAPET_POTS = [
    [522, 0.72, 'geranium'],
    [594, 0.86, 'boug'],
    [676, 1.00, 'geranium']
  ];

  // Arched drainage scupper positions along parapet inner shaded face
  const SCUPPER_YS = [516, 566, 618, 666];

  // Bottom retaining curb geranium & herb pots seated squarely on flat sill (y=690)
  // Spaced clear of agavePlanter (712,678), lowerOiaStepDown (752..812) & strolling lanes!
  const BOTTOM_POTS = [
    [516, 690, 'bowl',   0.86, 'geranium'],
    [556, 690, 'small',  0.76, 'olive'],
    [618, 690, 'tall',   0.82, 'geranium'],
    [648, 690, 'small',  0.78, 'boug'],
    [686, 690, 'bowl',   0.82, 'geranium'],
    [840, 690, 'bowl',   0.84, 'boug'],
    [944, 690, 'urn',    0.84, 'olive'],
    [1056, 690, 'bowl',  0.80, 'geranium'],
    [1132, 690, 'small', 0.76, 'geranium'],
    [1220, 690, 'bowl',  0.84, 'boug']
  ];

  // Pass 1-matched volcanic cliff ramps for continuous bottom basalt strata band (y=693..720)
  const BASALT_HEX_RAMP = [
    '#120f1d', '#1c162a', '#282034', '#382c3e', '#4a3a48',
    '#624a50', '#7e5c58', '#a4725c', '#cc8a62'
  ];
  const RUST_HEX_RAMP = [
    '#261626', '#3c1e2a', '#58282c', '#763430', '#944234',
    '#b0543a', '#cc6c46', '#e48e5c'
  ];

  // Warm glowing Pass 2 arcade doorway floor spill anchors: [cx, topY, rx, ry]
  const DOOR_SPILLS = [
    [667, 486, 24, 15],
    [781, 486, 26, 17],
    [818, 486, 30, 19],
    [855, 486, 26, 17],
    [1020, 486, 26, 16],
    [1146, 486, 22, 14]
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
      const span = floor(rx * Math.sqrt(1 - ny));
      ctx.fillRect(icx - span, icy + dy, span * 2 + 1, 1);
    }
    if (alpha !== undefined) ctx.globalAlpha = 1;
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

  // Safely invoke sibling pass1/pass2 regardless of parameter count
  function invokeSiblingPass(fn, ctx, mask, cfg, kits) {
    if (typeof fn !== 'function') return;
    if (fn.length >= 4) {
      fn(ctx, mask, cfg, kits);
    } else {
      fn(ctx, cfg, kits);
    }
  }

  // Deduplicated RegionMask helper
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

  function ensureSantoriniRegions(mask, cfg) {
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
    addPolyIfMissing(mask, 'sea', SEA_POLY);
    addPolyIfMissing(mask, 'cliff', CLIFF_POLY);
    addPolyIfMissing(mask, 'parapet', PARAPET_POLY);
    addPolyIfMissing(mask, 'walkable', OIA_MARBLE_WALK);
    addPolyIfMissing(mask, 'walkable', CALDERA_BELVEDERE);
    addPolyIfMissing(mask, 'walkable', TAVERNA_TERRACE);
    addPolyIfMissing(mask, 'terrace', TAVERNA_TERRACE);
  }

  // --------------------------------------------------------------------------
  // Pass 2 Pre-Layer: Unified Foreshortened Aegean Marble Terrace Paving
  // (Ground-Before-Buildings Seam Rule — painted BEFORE pass2 renders!)
  // --------------------------------------------------------------------------
  function drawTerracePavingBase(ctx) {
    // 1. Deepened dusk sunset-to-lavender marble field following cliffEdgeX(y)
    //    continuously down to y=696 (zero blinding white washout!).
    for (let y = 462; y <= 696; y += 2) {
      const westX = max(0, parapetOuterX(y));
      const dt = clamp((y - 462) / 224, 0, 1);
      for (let x = westX; x < W; x += 2) {
        const nx = (x - westX) / max(1, W - westX);
        const sunGlow = 1 - smoothstep(0.0, 0.72, nx);
        const broad = (fbm2(x * 0.014 + 2.1, y * 0.030 + 4.7) - 0.5) * 0.16;
        const northShade = y < 494 ? (494 - y) / 32 : 0;
        const eastShade = smoothstep(0.54, 0.96, nx) * 0.28;
        const b = bayerAt(x >> 1, y >> 1) * 0.09;
        const lum = clamp(
          0.26 + sunGlow * 0.56 + broad - northShade * 0.18 - eastShade + (1 - dt) * 0.03 + b,
          0,
          0.99
        );
        const idx = min(SLAB_SUN_RAMP.length - 1, max(0, floor(lum * SLAB_SUN_RAMP.length)));
        ctx.fillStyle = SLAB_SUN_RAMP[idx];
        ctx.fillRect(x, y, 2, 2);
      }
    }

    // 2. Varied organic foreshortened ~2.6:1 marble flagstones (breaks rigid spreadsheet lines!)
    let y = 464;
    let row = 0;
    while (y < 685) {
      const dt = clamp((y - 464) / 220, 0, 1);
      const rowH = max(5, round(5 + dt * 5));
      const tileStep = round(16 + dt * 15);
      const stagger = floor(hash2D(row * 17.3, 4.9) * tileStep);
      const westLimit = parapetOuterX(y + (rowH >> 1)) + 2;
      const inCalmLane = y >= 630 && y <= 680;
      const inTavernaArea = y >= 546 && y <= 624;

      let x = westLimit - stagger;
      let colIdx = 0;
      while (x < W) {
        const h1 = hash2D(x * 0.37 + row * 13.7, y * 0.61 + 2.3);
        const h2 = hash2D(x * 0.79 + 5.1, row * 7.9 + y * 0.29);
        const h3 = hash2D(colIdx * 9.3 + row * 3.1, 17.7);
        // Dramatic organic width variety (0.62x narrow keystones .. 1.65x broad slabs)
        const widthFactor = h3 < 0.22 ? 0.62 : (h3 > 0.78 ? 1.62 : (0.85 + h1 * 0.42));
        const tw = max(9, round(tileStep * widthFactor));
        const tx = max(westLimit, x);
        const tr = min(W, x + tw);
        const dw = tr - tx;

        if (dw >= 4) {
          const cx = tx + dw * 0.5;
          const distWest = (cx - westLimit) / max(1, W - westLimit);
          const sunBias = 1 - smoothstep(0.0, 0.72, distWest);
          const northAO = y < 494 ? (494 - y) / 30 : 0;
          const eastAO = smoothstep(0.56, 0.99, distWest) * 0.28;
          const wobble = (h2 - 0.5) * (inCalmLane ? 0.14 : 0.24);
          // Organic warm stone wash beneath kafenio bistro tables (no hard border box!)
          const kafenioDx = (cx - 1114) / 112;
          const kafenioDy = (y - 586) / 40;
          const kafenioWarm = inTavernaArea
            ? max(0, 1 - (kafenioDx * kafenioDx + kafenioDy * kafenioDy)) * 0.16
            : 0;

          const slabLum = clamp(
            0.24 + sunBias * 0.60 + kafenioWarm + wobble - northAO * 0.18 - eastAO + (1 - dt) * 0.03,
            0.03,
            0.96
          );
          const sIdx = min(SLAB_SUN_RAMP.length - 1, max(0, floor(slabLum * SLAB_SUN_RAMP.length)));
          const slabCol = SLAB_SUN_RAMP[sIdx];

          const jointCol = sunBias > 0.52
            ? PAL.jointSun
            : (sunBias > 0.22 ? PAL.jointMid : PAL.jointShade);

          // Main slab face
          rect(ctx, tx, y, dw, rowH, slabCol);

          // Organic occasional 2-row merged flagstone breaking horizontal spreadsheet banding
          const canSpanDouble = !inCalmLane && (h3 > 0.89) && (y + rowH * 2 < 684) && dw >= 14;
          const effH = canSpanDouble ? rowH + max(5, round(5 + clamp((y + rowH - 464) / 220, 0, 1) * 5)) : rowH;
          if (canSpanDouble) {
            rect(ctx, tx, y, dw, effH, slabCol);
          }

          // Subtle recessed mortar grooves (softer inside guest/donkey lane)
          ctx.globalAlpha = inCalmLane ? 0.24 : 0.44;
          rect(ctx, tx, y + effH - 1, dw, 1, jointCol);
          if (tx > westLimit + 1) {
            // Skip occasional vertical seam slightly to soften strict brick grid
            if (h1 > 0.12) {
              ctx.globalAlpha = inCalmLane ? 0.22 : 0.40;
              rect(ctx, tx, y, 1, effH, jointCol);
            }
          }
          ctx.globalAlpha = 1;

          // Selective crisp sunset rim bevel along sunlit west slabs
          if (sunBias > 0.36 && dw >= 10 && rowH >= 5 && h2 > 0.26) {
            ctx.globalAlpha = inCalmLane ? 0.28 : 0.46;
            rect(ctx, tx + 1, y, max(2, dw - 3), 1, sunBias > 0.66 ? PAL.limeAmber : PAL.slabSunPeak);
            if (h1 > 0.52 && tx > westLimit + 1) {
              rect(ctx, tx + 1, y, 1, max(1, effH - 2), PAL.slabSunGold);
            }
            ctx.globalAlpha = 1;
          } else if (sunBias <= 0.36 && dw >= 10 && h2 > 0.66) {
            ctx.globalAlpha = 0.20;
            rect(ctx, tx + 1, y, max(2, dw - 4), 1, PAL.slabIvory);
            ctx.globalAlpha = 1;
          }

          // Weathered cracks & subtle dusk stone speckles
          if (!inCalmLane && dw >= 14 && rowH >= 6 && h1 > 0.80) {
            ctx.globalAlpha = 0.46;
            const crx = tx + 3 + floor(h2 * max(1, dw - 8));
            const cry = y + 2 + floor(h1 * max(1, rowH - 4));
            rect(ctx, crx, cry, 2, 1, PAL.crackCol);
            rect(ctx, crx + 2, cry + 1, 2, 1, PAL.crackCol);
            if (h3 > 0.5) rect(ctx, crx - 1, cry + 1, 1, 1, PAL.jointShade);
            ctx.globalAlpha = 1;
          } else if (sunBias > 0.60 && h2 > 0.80 && dw >= 12 && rowH >= 5) {
            ctx.globalAlpha = inCalmLane ? 0.22 : 0.36;
            rect(ctx, tx + 2, y + 1, 3, 1, PAL.limeAmber);
            ctx.globalAlpha = 1;
          }
        }
        x += tw;
        colIdx++;
      }
      y += rowH;
      row++;
    }

    // 3. Soft Bayer-feathered warm golden bounce across kafenio dining court
    //    (ZERO dashed marquee rectangle! Completely clear of menuSignpost!)
    drawKafenioWarmPool(ctx);

    // 4. Understated Cycladic wave meander edging shifted cleanly east of telescopes
    //    (562,608 and 528,660 sit completely outside the mosaic border!)
    drawBelvedereMeanderBorder(ctx);
  }

  function drawKafenioWarmPool(ctx) {
    // Organic sunset/candlelit floor tint anchoring the 4 bistro sets naturally
    for (let y = 550; y <= 624; y += 2) {
      for (let x = 1008; x <= 1222; x += 2) {
        const dx = (x - 1118) / 106;
        const dy = (y - 588) / 36;
        const r2 = dx * dx + dy * dy;
        if (r2 >= 1) continue;
        const fall = (1 - r2) * (1 - r2);
        if (fall + bayerAt(x >> 1, y >> 1) * 0.45 > 0.34) {
          ctx.globalAlpha = clamp(fall * 0.14, 0.03, 0.14);
          ctx.fillStyle = fall > 0.52 ? PAL.warmSpillCore : PAL.warmSpillSoft;
          ctx.fillRect(x, y, 2, 2);
        }
      }
    }
    ctx.globalAlpha = 1;
  }

  function drawBelvedereMeanderBorder(ctx) {
    // Shifted ~20px further east so viewing telescopes at (562,608) & (528,660)
    // sit cleanly OUTSIDE the Cycladic mosaic wave strip, extending flush to y=684!
    const topBx = parapetBaseX(556) + 44;
    const topBw = 8;
    // Crisp 2-3px cobalt/ivory end-cap return terminating the strip cleanly at y=556
    ctx.globalAlpha = 0.56;
    rect(ctx, topBx - 2, 553, topBw + 4, 3, PAL.mosaicIvory);
    ctx.globalAlpha = 0.66;
    rect(ctx, topBx - 1, 554, topBw + 2, 2, PAL.mosaicInk);
    rect(ctx, topBx, 554, topBw, 1, PAL.mosaicSky);
    ctx.globalAlpha = 1;

    let y = 556;
    let step = 0;
    while (y < 684) {
      const dt = (y - 556) / 128;
      const bandH = round(5 + dt * 3);
      const drawH = min(bandH, 684 - y);
      const bx = parapetBaseX(y) + round(44 + dt * 6);
      const bw = round(8 + dt * 3);

      // Subtle dusk-ivory backing track harmonized to deepened marble
      ctx.globalAlpha = 0.48;
      rect(ctx, bx - 2, y, bw + 4, drawH, PAL.mosaicIvory);

      // Thin outer slate-indigo runner rails
      ctx.globalAlpha = 0.58;
      rect(ctx, bx - 1, y, 1, drawH, PAL.mosaicSky);
      rect(ctx, bx + bw, y, 1, drawH, PAL.mosaicSky);

      // Foreshortened interlocking Cycladic key/wave glyph
      const phase = step & 3;
      const midCol = phase === 0 || phase === 2 ? PAL.mosaicBlue : PAL.mosaicInk;
      if (drawH >= 4) {
        if (phase === 0) {
          rect(ctx, bx + 1, y + 1, bw - 2, 1, midCol);
          rect(ctx, bx + bw - 2, y + 1, 1, drawH - 2, midCol);
          rect(ctx, bx + 2, y + drawH - 2, bw - 3, 1, midCol);
        } else if (phase === 1) {
          rect(ctx, bx + 1, y + 1, 1, drawH - 2, PAL.mosaicBlue);
          rect(ctx, bx + 2, y + 1, bw - 4, 1, midCol);
          rect(ctx, bx + 3, y + floor(drawH * 0.5), max(2, bw - 5), 1, PAL.mosaicSky);
        } else if (phase === 2) {
          rect(ctx, bx + 1, y + 1, bw - 2, 1, midCol);
          rect(ctx, bx + 1, y + 1, 1, drawH - 2, midCol);
          rect(ctx, bx + 1, y + drawH - 2, bw - 3, 1, midCol);
        } else {
          rect(ctx, bx + bw - 2, y + 1, 1, drawH - 2, PAL.mosaicBlue);
          rect(ctx, bx + 2, y + floor(drawH * 0.5), max(2, bw - 4), 1, PAL.mosaicSky);
        }
      } else {
        // Flush terminal tick sitting directly above curb crease at y=684
        rect(ctx, bx, y, bw, drawH, PAL.mosaicBlue);
      }

      if (y + drawH >= 684) {
        ctx.globalAlpha = 0.64;
        rect(ctx, bx - 1, 683, bw + 2, 1, PAL.mosaicInk);
      }

      ctx.globalAlpha = 1;
      y += bandH;
      step++;
    }
  }

  // Rich cool cobalt-indigo contact shadow & warm doorway light spills grounding Pass 2 arcade
  function drawShopfrontContactShadow(ctx) {
    // 1. Crisp dusk AO contact band along arcade stone footing (y=486..493)
    for (let x = 582; x < 1266; x += 2) {
      const wobble = (fbm2(x * 0.06 + 1.8, 3.4) - 0.5) * 3;
      const depth = round(6 + wobble);
      for (let dy = 0; dy < depth; dy++) {
        const y = 486 + dy;
        const t = dy / max(1, depth);
        if ((1 - t) + bayerAt(x >> 1, y) * 0.48 < 0.30) continue;
        ctx.globalAlpha = clamp((1 - t) * 0.32, 0.06, 0.32);
        rect(ctx, x, y, 2, 1, dy < 2 ? PAL.outlineDark : (dy < 4 ? PAL.shadowDeep : PAL.shadowMid));
      }
    }

    // 2. Smooth stepped low-alpha amber doorway fans (zero gritty dot speckles!)
    for (let i = 0; i < DOOR_SPILLS.length; i++) {
      const s = DOOR_SPILLS[i];
      const cx = s[0];
      const topY = s[1];
      const rx = s[2];
      const ry = s[3];
      for (let tier = 0; tier < 3; tier++) {
        const scale = tier === 0 ? 1.0 : (tier === 1 ? 0.68 : 0.40);
        const trx = max(4, round(rx * scale));
        const tryH = max(3, round(ry * scale));
        ctx.globalAlpha = tier === 0 ? 0.06 : (tier === 1 ? 0.08 : 0.10);
        ctx.fillStyle = tier === 0 ? PAL.warmSpillSoft : PAL.warmSpillCore;
        for (let dy = 0; dy <= tryH; dy++) {
          const ny = dy / max(1, tryH);
          const span = floor(trx * Math.sqrt(max(0, 1 - ny * ny)));
          ctx.fillRect(cx - span, topY + dy, span * 2 + 1, 1);
        }
      }
    }
    ctx.globalAlpha = 1;
  }

  // --------------------------------------------------------------------------
  // Pass 3 Feature 1: Diagonal Whitewashed Caldera Parapet Wall
  // (Follows cliffEdgeX(y) organically from y=464 to y=720 — zero straight cuts!)
  // --------------------------------------------------------------------------
  function drawParapetCastShadow(ctx) {
    // Richer eastward sunset cast shadow popping decisively against the deepened dusk marble
    for (let y = 484; y <= 685; y += 2) {
      const dt = clamp((y - 466) / 220, 0, 1);
      const baseX = parapetBaseX(y);
      const wobble = (fbm2(y * 0.045 + 6.2, 1.9) - 0.5) * 6;
      let potBump = 0;
      for (let p = 0; p < PARAPET_POTS.length; p++) {
        const dy = abs(y - PARAPET_POTS[p][0]);
        if (dy < 15) {
          potBump = max(potBump, (1 - dy / 15) * 14 * PARAPET_POTS[p][1]);
        }
      }
      const reach = round(16 + dt * 18 + wobble + potBump);
      for (let dx = 0; dx < reach; dx += 2) {
        const px = baseX + dx;
        if (px >= W) break;
        const u = dx / max(1, reach);
        const keep = (1 - u) * 1.05 + bayerAt(px >> 1, y >> 1) * 0.44;
        if (keep < 0.28) continue;
        ctx.globalAlpha = u < 0.28 ? 0.44 : (u < 0.62 ? 0.30 : 0.15);
        rect(ctx, px, y, 2, 2, u < 0.26 ? PAL.outlineDark : (u < 0.60 ? PAL.shadowDeep : PAL.shadowMid));
      }
    }
    ctx.globalAlpha = 1;
  }

  function drawCalderaParapet(ctx) {
    // Cast eastward sunset shadow FIRST so parapet & pots sit solidly atop it
    drawParapetCastShadow(ctx);

    // Start parapet smoothly from Pass 2 western bastion footing (y=482..487)
    for (let y = 482; y <= 720; y++) {
      const dt = clamp((y - 466) / 220, 0, 1);
      const cEdge = cliffEdgeX(y);
      const wobble = round((fbm2(y * 0.06 + 2.7, 5.1) - 0.5) * 2);
      const outerX = round(cEdge + 6 + dt * 1 + wobble * 0.6);
      const copW = parapetCopingWidth(y);
      const innerX = outerX + copW;
      const faceW = parapetWallFaceSpan(y);
      const baseX = innerX + faceW;

      // 1. Jagged exposed volcanic basalt & rust-scoria cliff rim protruding 6..13px
      //    beneath/outside parapetOuterX(y) so Pass 1's cliff supports the wall visually!
      const jagTeeth = abs(sin(y * 0.11 + 0.7)) * 4 + fbm2(y * 0.09 + 11.4, 3.3) * 5;
      const skirtW = round(6 + jagTeeth);
      for (let sx = outerX - skirtW; sx < outerX; sx++) {
        if (sx < 0) continue;
        const u = (sx - (outerX - skirtW)) / max(1, skirtW);
        const facetN = fbm2(sx * 0.22 + 1.4, y * 0.15 + 3.8);
        let rockCol = PAL.rockAbyss;
        if (sx === outerX - skirtW) rockCol = PAL.rockInk;
        else if (u > 0.78 && facetN > 0.54) rockCol = PAL.rockAmberRim;
        else if (u > 0.62 && facetN > 0.42) rockCol = PAL.rockSunRim;
        else if (facetN > 0.62) rockCol = PAL.rockWarm;
        else if (facetN > 0.46) rockCol = PAL.rockRust;
        else if (facetN > 0.30) rockCol = PAL.rockSlate;
        else if (facetN > 0.16) rockCol = PAL.rockDark;
        rect(ctx, sx, y, 1, 1, rockCol);
      }

      // 2. Rounded thick limewashed coping top face catching blazing western sun
      for (let x = outerX; x < innerX; x++) {
        const u = (x - outerX) / max(1, copW);
        const plasterN = (fbm2(x * 0.18 + 3.1, y * 0.12 + 8.4) - 0.5) * 0.14;
        const b = bayerAt(x, y) * 0.07;
        const v = u + plasterN + b;

        let col = PAL.limeMid;
        if (x === outerX) col = PAL.rockSunRim;
        else if (v < 0.16) col = PAL.limeSunLip;
        else if (v < 0.30) col = PAL.limeAmber;
        else if (v < 0.44) col = PAL.limeApricot;
        else if (v < 0.68) col = PAL.limeCrown;
        else if (v < 0.86) col = PAL.limeMid;
        else col = PAL.limeCool;

        // Subtle foreshortened limewash expansion joints every ~28..46px
        const jointPeriod = round(28 + dt * 18);
        if (y > 486 && y < 680 && ((y - 468) % jointPeriod === 0) && u > 0.16 && u < 0.92) {
          col = u < 0.45 ? PAL.limeApricot : PAL.limeShade2;
        }
        rect(ctx, x, y, 1, 1, col);
      }

      // Crisp 1px inner coping edge dividing sunlit top from shaded vertical face
      rect(ctx, innerX - 1, y, 1, 1, PAL.limeShade2);

      // 3. Cool cobalt-lavender east-facing shaded inner wall elevation
      for (let x = innerX; x < baseX; x++) {
        const u = (x - innerX) / max(1, faceW);
        const plasterN = (fbm2(x * 0.22 + 9.1, y * 0.15 + 1.2) - 0.5) * 0.16;
        const v = u + plasterN + bayerAt(x, y) * 0.08;

        let col = PAL.limeShade2;
        if (v < 0.16) col = PAL.limeShade1;
        else if (v < 0.42) col = PAL.limeShade2;
        else if (v < 0.68) col = PAL.limeShade3;
        else if (v < 0.88) col = PAL.limeShade4;
        else col = PAL.limeBaseAO;

        if (u > 0.58 && u < 0.84 && fbm2(x * 0.31, y * 0.26) > 0.78) {
          col = PAL.limeCool;
        }
        rect(ctx, x, y, 1, 1, col);
      }

      // Crisp 1px dark outline seam where parapet base meets marble slabs
      if (y <= 685) {
        rect(ctx, baseX, y, 1, 1, PAL.outlineDark);
      }
    }

    // 4. Outlined rounded Cycladic coping cap piers at bastion join (y=478) & south corner (y=678)
    drawParapetPierCap(ctx, parapetOuterX(482) - 1, 478, 20, 12);
    drawParapetPierCap(ctx, parapetOuterX(684) - 2, 678, 28, 18);

    // 5. Four arched Cycladic drainage scuppers with curved shadow arches & damp trickle streaks
    for (let i = 0; i < SCUPPER_YS.length; i++) {
      const sy = SCUPPER_YS[i];
      const dt = clamp((sy - 466) / 220, 0, 1);
      const sx = parapetInnerX(sy) + round(1 + dt * 2);
      const sw = round(4 + dt * 2);
      const sh = round(4 + dt * 2);
      // Damp slate mineral trickle fanning & running downward from scupper lip
      ctx.globalAlpha = 0.38;
      rect(ctx, sx + 1, sy + sh, max(2, sw - 1), 3 + round(dt * 2), PAL.dampStain);
      fillEllipse(ctx, sx + sw + 3, sy + sh + 1, 4 + round(dt * 3), 2, PAL.dampStain);
      ctx.globalAlpha = 1;
      // Curved dark masonry arch crown + recessed void
      rect(ctx, sx - 1, sy + 1, sw + 2, sh, PAL.outlineDark);
      rect(ctx, sx, sy, sw, sh + 1, PAL.scupperInner);
      rect(ctx, sx + 1, sy - 1, max(2, sw - 2), 1, PAL.outlineDark);
      rect(ctx, sx + 1, sy + 1, max(2, sw - 2), sh - 1, PAL.scupperVoid);
      rect(ctx, sx, sy - 2, sw, 1, PAL.limeShade1);
      rect(ctx, sx + 1, sy + sh, max(2, sw - 1), 1, PAL.shadowDeep);
    }

    // 6. Built-in curved whitewashed Cycladic bench tucked flush to diagonal parapet slope
    //    (non-walkable bend y=496..510, cobalt cushion strip — zero crate look!)
    drawCurvedCycladicBench(ctx, 496, 14, 15);

    // 7. Small terracotta coping pots perched neatly on wide limewashed parapet top
    for (let i = 0; i < PARAPET_POTS.length; i++) {
      const py = PARAPET_POTS[i][0];
      const scale = PARAPET_POTS[i][1];
      const kind = PARAPET_POTS[i][2];
      const px = parapetOuterX(py) + round(parapetCopingWidth(py) * 0.52);
      drawTerracottaPotWithPlant(ctx, px, py + 4, 'small', scale, kind, 40 + i * 17);
    }

    // 8. Tiny tucked whitewashed corner planter in non-walkable triangle at y=486..495
    const bendBaseX = parapetBaseX(488);
    rect(ctx, bendBaseX, 486, 13, 10, PAL.outlineDark);
    rect(ctx, bendBaseX + 1, 487, 11, 8, PAL.limeShade3);
    rect(ctx, bendBaseX + 1, 485, 11, 3, PAL.limeCrown);
    rect(ctx, bendBaseX + 1, 485, 4, 3, PAL.limeAmber);
    rect(ctx, bendBaseX + 2, 488, 9, 2, PAL.soilMid);
    drawBougainvilleaCluster(ctx, bendBaseX + 6, 484, 7, 5, 71.3, true);
  }

  function drawCurvedCycladicBench(ctx, topY, h, spanW) {
    // Follows parapetBaseX(y) flush row-by-row with rounded whitewashed masonry nose,
    // small arched kick-recess, and crisp Aegean cobalt seat cushion strip!
    const botY = topY + h - 1;
    // Soft floor cast shadow curving out southeast from bench base
    ctx.globalAlpha = 0.34;
    for (let dy = 2; dy <= h; dy++) {
      const py = topY + dy;
      const bx = parapetBaseX(py);
      const curve = round(sin((dy / h) * Math.PI) * 2);
      rect(ctx, bx + spanW - 2 + curve, py + 1, 5, 2, PAL.outlineDark);
    }
    ctx.globalAlpha = 1;

    // 1. Curved limewashed seat body & shaded masonry base flush against parapet
    for (let dy = 0; dy < h; dy++) {
      const py = topY + dy;
      const bx = parapetBaseX(py) - 1;
      const taper = dy < 2 ? -1 : (dy >= h - 2 ? -1 : 0);
      const w = spanW + taper;
      const isSeat = dy < 6;
      const isLip = dy === 5;
      const isBottom = dy === h - 1;
      const isArchVoid = dy >= 9 && dy <= h - 2 && w >= 10;

      // Crisp outer dark border on right nose & top/bottom edges
      rect(ctx, bx + w, py, 1, 1, PAL.outlineDark);
      if (dy === 0 || isBottom) {
        rect(ctx, bx, py, w + 1, 1, PAL.outlineDark);
        continue;
      }

      if (isSeat) {
        // Rounded sunlit whitewashed stone coping lip
        rect(ctx, bx, py, w, 1, dy <= 2 ? PAL.limeCrown : PAL.limeMid);
        rect(ctx, bx, py, min(4, w), 1, dy <= 2 ? PAL.limeSunLip : PAL.limeAmber);
        if (isLip) {
          rect(ctx, bx, py, w, 1, PAL.limeShade1);
          rect(ctx, bx + 1, py + 1, w - 1, 1, PAL.outlineDark);
        }
      } else {
        // Shaded cobalt-lavender masonry pedestal with subtle arch cut-out
        rect(ctx, bx, py, w, 1, dy < 9 ? PAL.limeShade2 : PAL.limeShade3);
        rect(ctx, bx, py, 2, 1, PAL.limeShade4);
        if (isArchVoid) {
          rect(ctx, bx + 3, py, max(3, w - 7), 1, PAL.limeBaseAO);
          if (dy === 9) rect(ctx, bx + 4, py - 1, max(1, w - 9), 1, PAL.outlineDark);
        }
      }
    }

    // 2. Crisp Aegean cobalt woven cushion strip hugging seat top flush to parapet
    for (let dy = 1; dy <= 4; dy++) {
      const py = topY + dy;
      const bx = parapetBaseX(py);
      const cw = spanW - 4;
      rect(ctx, bx, py, cw, 1, dy === 1 ? PAL.mosaicSky : (dy === 4 ? PAL.mosaicInk : PAL.mosaicBlue));
      if (dy === 2) rect(ctx, bx + 2, py, max(2, cw - 5), 1, PAL.mosaicSky);
    }
    // Crisp dark cushion edge stitch separating cobalt pad from whitewashed lip
    const midBx = parapetBaseX(topY + 2);
    rect(ctx, midBx + spanW - 4, topY + 1, 1, 4, PAL.mosaicInk);
  }

  function drawParapetPierCap(ctx, x, y, w, h) {
    // Crisp dark-outlined domed Cycladic limewashed cap block
    fillEllipse(ctx, x + w * 0.5, y + h * 0.5, w * 0.58 + 1, h * 0.52 + 1, PAL.outlineDark);
    fillEllipse(ctx, x + w * 0.5, y + h * 0.5, w * 0.54, h * 0.48, PAL.limeShade3);
    fillEllipse(ctx, x + w * 0.45, y + h * 0.44, w * 0.48, h * 0.42, PAL.limeCrown);
    fillEllipse(ctx, x + w * 0.28, y + h * 0.36, w * 0.24, h * 0.24, PAL.limeSunLip);
    rect(ctx, x + 2, y + h - 3, max(4, w - 4), 2, PAL.limeShade4);
    rect(ctx, x + 3, y + h - 1, max(4, w - 6), 1, PAL.outlineDark);
  }

  // --------------------------------------------------------------------------
  // Pass 3 Feature 2: Flat Continuous Curb Sill, Outlined Stairs & Angular Basalt
  // (Zero potato ovals, zero floating pots — all planters sit solidly on sill!)
  // --------------------------------------------------------------------------
  function drawBottomTerraceEdge(ctx) {
    const startX = parapetOuterX(686) + 8;

    // 1. Flat continuous whitewashed stone curb sill (y=684..694) with crisp dark outlines
    for (let x = startX; x < W; x++) {
      const sunW = 1 - smoothstep(480, 1140, x);
      const inStepGap = x >= 752 && x <= 812;
      if (inStepGap) continue;

      // Top dark crease separating curb sill from terrace paving
      rect(ctx, x, 684, 1, 1, PAL.outlineDark);

      // Flat continuous sill top (y=685..690) — seats ALL bottom terracotta pots cleanly!
      for (let y = 685; y < 691; y++) {
        const u = (y - 685) / 6;
        let col = PAL.limeMid;
        if (u < 0.24) col = sunW > 0.42 ? PAL.limeSunLip : PAL.limeCrown;
        else if (u < 0.62) col = sunW > 0.56 ? PAL.limeAmber : (sunW > 0.22 ? PAL.limeCrown : PAL.limeCool);
        else col = sunW > 0.35 ? PAL.limeMid : PAL.limeShade1;
        if (x % 42 === 0 && u > 0.1) col = PAL.limeShade3;
        rect(ctx, x, y, 1, 1, col);
      }

      // Crisp 1px sill nosing highlight & dark underside lip
      rect(ctx, x, 691, 1, 1, PAL.limeShade4);
      rect(ctx, x, 692, 1, 1, PAL.outlineDark);
    }

    // 2. Continuous fbm2-warped, Bayer-dithered volcanic basalt strata band (y=693..720)
    //    Matches Pass 1 BASALT_PAL & RUST_TUFF_PAL — zero repeating sawtooth triangles!
    drawVolcanicStrataBand(ctx, startX);

    // 3. Outlined recessed Cycladic stone stair descending at x=752..812
    drawLowerOiaStepDown(ctx, 752, 812);

    // 4. Low coastal Mediterranean thyme/sage tufts nestled cleanly beneath sill lip
    const herbs = [
      [544, 699, 5], [596, 701, 5], [636, 698, 4], [722, 700, 4],
      [852, 699, 5], [906, 699, 5], [998, 699, 5], [1048, 700, 4],
      [1102, 699, 5], [1148, 700, 5], [1198, 700, 4], [1244, 699, 4]
    ];
    for (let i = 0; i < herbs.length; i++) {
      drawCoastalHerbTuft(ctx, herbs[i][0], herbs[i][1], herbs[i][2], 200 + i * 11);
    }

    // 5. All bottom terracotta planters seated squarely onto flat continuous sill (baseY=690)
    for (let i = 0; i < BOTTOM_POTS.length; i++) {
      const p = BOTTOM_POTS[i];
      drawTerracottaPotWithPlant(ctx, p[0], p[1], p[2], p[3], p[4], 120 + i * 23);
    }
  }

  function drawLowerOiaStepDown(ctx, x0, x1) {
    const w = x1 - x0;
    // Outlined stepped Cycladic cheek walls flanking stair opening
    rect(ctx, x0 - 6, 683, 7, 37, PAL.outlineDark);
    rect(ctx, x0 - 5, 684, 5, 36, PAL.limeShade3);
    rect(ctx, x0 - 5, 684, 4, 22, PAL.limeCrown);
    rect(ctx, x0 - 5, 684, 2, 18, PAL.limeAmber);
    rect(ctx, x0 - 5, 697, 5, 1, PAL.outlineDark);

    rect(ctx, x1 - 1, 683, 7, 37, PAL.outlineDark);
    rect(ctx, x1, 684, 5, 36, PAL.limeShade4);
    rect(ctx, x1, 684, 4, 20, PAL.limeMid);
    rect(ctx, x1, 684, 2, 18, PAL.limeCool);
    rect(ctx, x1, 697, 5, 1, PAL.outlineDark);

    // Tread 1 (y=685..695) with dark recessed nosing shadow
    rect(ctx, x0 + 1, 684, w - 2, 1, PAL.outlineDark);
    rect(ctx, x0 + 1, 685, w - 2, 9, PAL.slabAlabaster);
    rect(ctx, x0 + 1, 685, 22, 9, PAL.slabSunPeach);
    rect(ctx, x0 + 1, 685, 10, 9, PAL.slabSunGold);
    rect(ctx, x0 + 1, 693, w - 2, 1, PAL.outlineDark);
    rect(ctx, x0 + 1, 694, w - 2, 4, PAL.limeShade3);
    rect(ctx, x0 + 1, 694, w - 2, 2, PAL.limeBaseAO);
    rect(ctx, x0 + 1, 698, w - 2, 1, PAL.outlineDark);

    // Tread 2 (y=699..708)
    rect(ctx, x0 + 1, 699, w - 2, 8, PAL.slabPearl);
    rect(ctx, x0 + 1, 699, 16, 8, PAL.slabIvory);
    rect(ctx, x0 + 1, 706, w - 2, 1, PAL.outlineDark);
    rect(ctx, x0 + 1, 707, w - 2, 5, PAL.limeShade4);
    rect(ctx, x0 + 1, 707, w - 2, 2, PAL.limeBaseAO);
    rect(ctx, x0 + 1, 712, w - 2, 1, PAL.outlineDark);

    // Tread 3 dipping out of frame (y=713..720)
    rect(ctx, x0 + 1, 713, w - 2, 7, PAL.slabShade);
    rect(ctx, x0 + 1, 713, 14, 7, PAL.slabLavender);
    // Faint vertical inner cheek shadows casting onto stair treads
    ctx.globalAlpha = 0.28;
    rect(ctx, x0 + 1, 685, 4, 35, PAL.outlineDark);
    rect(ctx, x1 - 4, 685, 3, 35, PAL.outlineDark);
    ctx.globalAlpha = 1;
  }

  function drawVolcanicStrataBand(ctx, startX) {
    // Painterly stepped basalt & rust-tuff strata matching Pass 1 ShaderKit cliff craft
    for (let y = 693; y < H; y++) {
      const cliffX = max(startX, round(cliffEdgeX(y) + 1));
      const depthT = (y - 693) / 26;
      // Soft overhang crease darkening immediately beneath the whitewashed curb sill
      const sillAO = y < 697 ? (697 - y) / 4 : 0;

      for (let x = cliffX; x < W; x++) {
        if (x >= 752 && x <= 812) continue;

        // Multi-scale organic warp breaking any horizontal or periodic pattern
        const warpBroad = fbm2(x * 0.017 + 3.4, y * 0.045 + 1.9);
        const warpFine = fbm2(x * 0.055 + 9.2, y * 0.085 + 6.1);
        const warpX = x + (warpBroad - 0.5) * 46 + (warpFine - 0.5) * 14;

        // Dipping layered basalt bedding ledges + irregular facet plane orientation
        const strataPhase = y * 0.31 + warpBroad * 5.8 + sin(warpX * 0.019) * 1.4;
        const strataWave = sin(strataPhase);
        const ledgeStep = floor(strataPhase * 0.65);
        const ledgeJitter = (hash2D(floor(warpX * 0.045), ledgeStep) - 0.5) * 0.24;

        // Broad irregular west-facing sunlit vs east-facing shaded rock facets
        const facetNoise = fbm2(warpX * 0.032 + 12.7, y * 0.062 + 4.3);
        const westSun = 1 - smoothstep(450, 1240, x);
        const faceLit = clamp((facetNoise - 0.38) * 1.45, -0.35, 0.55);

        // Irregular diagonal & vertical volcanic fracture cracks (zero uniform spacing)
        const crackFieldA = abs(vnoise(x * 0.039 + y * 0.026 + warpBroad * 1.8, y * 0.048 + 2.3) - 0.5);
        const crackFieldB = abs(vnoise(x * 0.068 - y * 0.034 + warpFine * 1.3, y * 0.071 + 14.1) - 0.5);
        const isDeepCrack = crackFieldA < 0.028 || (crackFieldB < 0.020 && warpFine > 0.42);

        // Warm Santorini iron-oxide rust-scoria band pockets woven organically into basalt
        const rustField = fbm2(x * 0.013 + 7.1, y * 0.038 + 11.5);
        const useRust = rustField + westSun * 0.14 - depthT * 0.08 > 0.56;

        // Steep horizontal overhang rim catchlight along sharp upper strata lips
        const prevStrata = sin((y - 1) * 0.31 + warpBroad * 5.8 + sin(warpX * 0.019) * 1.4);
        const isLedgeLip = strataWave > 0.35 && prevStrata <= 0.35 && y > 696 && faceLit > 0.02;

        // Stepped Bayer-dithered luminance ramp matching Pass 1 value hierarchy
        const b = bayerAt(x, y) * 0.12;
        let lum = clamp(
          0.26 +
          westSun * 0.24 +
          faceLit * 0.46 +
          strataWave * 0.14 +
          ledgeJitter +
          (warpFine - 0.5) * 0.18 -
          sillAO * 0.42 -
          depthT * 0.10 +
          b,
          0,
          0.98
        );

        let col;
        if (isDeepCrack) {
          col = (sillAO > 0.35 || depthT > 0.5) ? BASALT_HEX_RAMP[0] : BASALT_HEX_RAMP[1];
        } else if (isLedgeLip && !isDeepCrack) {
          col = useRust
            ? RUST_HEX_RAMP[min(RUST_HEX_RAMP.length - 1, 5 + (westSun > 0.4 ? 2 : 0))]
            : BASALT_HEX_RAMP[min(BASALT_HEX_RAMP.length - 1, 6 + (westSun > 0.4 ? 2 : 0))];
        } else if (useRust) {
          const ri = min(RUST_HEX_RAMP.length - 1, max(0, floor(lum * RUST_HEX_RAMP.length)));
          col = RUST_HEX_RAMP[ri];
        } else {
          const bi = min(BASALT_HEX_RAMP.length - 1, max(0, floor(lum * BASALT_HEX_RAMP.length)));
          col = BASALT_HEX_RAMP[bi];
        }
        ctx.fillStyle = col;
        ctx.fillRect(x, y, 1, 1);
      }
    }
  }

  function drawCoastalHerbTuft(ctx, cx, baseY, size, seed) {
    for (let i = -size; i <= size; i++) {
      const h = hash2D(cx + i * 3 + seed, baseY);
      const bladeH = 2 + floor(h * (size * 0.85 + 2));
      const lean = i < 0 ? -1 : (i > 0 ? 1 : 0);
      const col = i < -1 ? PAL.oliveLight : (i < 2 ? PAL.oliveMid : PAL.oliveDark);
      for (let b = 0; b < bladeH; b++) {
        const px = cx + i + (b > 3 ? lean : 0);
        const py = baseY - b;
        if (py >= 686 && py < H) rect(ctx, px, py, 1, 1, col);
      }
      if (h > 0.78 && bladeH >= 4) {
        rect(ctx, cx + i, baseY - bladeH, 1, 1, PAL.oliveRim);
      }
    }
  }

  // --------------------------------------------------------------------------
  // Reusable Handcrafted Terracotta Pots & Mediterranean Flora
  // --------------------------------------------------------------------------
  function drawTerracottaPotWithPlant(ctx, cx, baseY, style, scale, plantType, seed) {
    let potW = 14;
    let potH = 12;
    let rimExtra = 2;
    if (style === 'bowl') {
      potW = 18;
      potH = 11;
      rimExtra = 3;
    } else if (style === 'tall') {
      potW = 13;
      potH = 18;
      rimExtra = 2;
    } else if (style === 'urn') {
      potW = 20;
      potH = 18;
      rimExtra = 3;
    } else if (style === 'small') {
      potW = 11;
      potH = 9;
      rimExtra = 2;
    }
    potW = max(8, round(potW * scale));
    potH = max(7, round(potH * scale));
    const topY = baseY - potH;

    // Soft ambient shadow tucking base into marble/stone
    ctx.globalAlpha = 0.28;
    fillEllipse(ctx, cx + 2, baseY, round(potW * 0.56), 2, PAL.shadowDeep);
    ctx.globalAlpha = 1;

    // Tapered clay pot body with west sunset highlight & east terracotta shade
    for (let dy = 0; dy < potH; dy++) {
      const t = dy / max(1, potH - 1);
      const bulge = style === 'urn' ? sin(t * Math.PI) * 3 : 0;
      const half = max(3, round((potW * 0.5) * (1 - t * 0.26) + bulge));
      const py = topY + dy;
      const isRib = (dy === 4 || dy === potH - 4) && potH >= 10;
      for (let dx = -half; dx <= half; dx++) {
        const u = (dx + half) / max(1, half * 2);
        let col = PAL.clayMid;
        if (dx === -half || dx === half) col = PAL.clayInk;
        else if (u < 0.20) col = PAL.clayRim;
        else if (u < 0.38) col = PAL.clayLit;
        else if (u < 0.58) col = PAL.clayWarm;
        else if (u < 0.78) col = PAL.clayMid;
        else col = PAL.clayDark;
        if (isRib && dx > -half && dx < half) {
          col = u < 0.45 ? PAL.clayLit : PAL.clayDark;
        }
        rect(ctx, cx + dx, py, 1, 1, col);
      }
    }

    // Thick rolled terracotta lip rim
    const rimHalf = round(potW * 0.5) + rimExtra;
    rect(ctx, cx - rimHalf, topY - 2, rimHalf * 2 + 1, 3, PAL.clayDark);
    rect(ctx, cx - rimHalf, topY - 2, round(rimHalf * 1.1), 2, PAL.clayWarm);
    rect(ctx, cx - rimHalf, topY - 2, round(rimHalf * 0.65), 1, PAL.clayRim);
    rect(ctx, cx - rimHalf + 1, topY + 1, rimHalf * 2 - 1, 1, PAL.clayInk);

    // Rich dark soil peeking inside rim
    rect(ctx, cx - rimHalf + 2, topY - 1, max(2, rimHalf * 2 - 3), 1, PAL.soilDark);

    // Plant crown growing out of pot
    if (plantType === 'geranium') {
      drawGeraniumCluster(ctx, cx, topY - 2, round(potW * 0.62), round(potH * 0.72), seed);
    } else if (plantType === 'boug') {
      drawBougainvilleaCluster(ctx, cx, topY - 3, round(potW * 0.72), round(potH * 0.85), seed, true);
    } else if (plantType === 'olive') {
      drawOliveSprig(ctx, cx, topY - 2, round(potW * 0.68), round(potH * 1.15), seed);
    }
  }

  function drawGeraniumCluster(ctx, cx, cy, rx, ry, seed) {
    // Broad scalloped green leaf base
    for (let i = 0; i < 12; i++) {
      const h1 = hash2D(seed + i * 7, 13);
      const h2 = hash2D(seed + i * 11, 29);
      const lx = cx + round((h1 - 0.5) * rx * 2.1);
      const ly = cy - round(h2 * ry * 0.75) + 1;
      const col = lx < cx - 2 ? PAL.leafBright : (lx < cx + 3 ? PAL.leafMid : PAL.leafDark);
      fillEllipse(ctx, lx, ly, 3 + (i & 1), 2 + (h1 > 0.5 ? 1 : 0), col);
      if (lx < cx) rect(ctx, lx - 1, ly - 1, 2, 1, PAL.leafSun);
    }
    // Bright scarlet-coral geranium flower umbels
    for (let i = 0; i < 7; i++) {
      const h1 = hash2D(seed + i * 17, 43);
      const h2 = hash2D(seed + i * 23, 59);
      const fx = cx + round((h1 - 0.5) * rx * 1.85);
      const fy = cy - round(h2 * ry * 1.15) - 1;
      fillEllipse(ctx, fx, fy, 2, 2, PAL.geranDark);
      rect(ctx, fx - 1, fy - 1, 2, 2, PAL.geranMid);
      rect(ctx, fx - 1, fy - 1, 2, 1, fx < cx + 2 ? PAL.geranBright : PAL.geranMid);
      if (fx < cx + 1) rect(ctx, fx - 1, fy - 1, 1, 1, PAL.geranLit);
    }
  }

  function drawBougainvilleaCluster(ctx, cx, cy, rx, ry, seed, trailing) {
    const leafCount = max(10, round(rx * 1.3));
    for (let i = 0; i < leafCount; i++) {
      const h1 = hash2D(seed + i * 5, 19);
      const h2 = hash2D(seed + i * 13, 37);
      const lx = cx + round((h1 - 0.5) * rx * 2.1);
      const ly = cy + round((h2 - 0.65) * ry * 1.5);
      fillEllipse(ctx, lx, ly, 3, 2, PAL.leafInk);
      fillEllipse(ctx, lx, ly, 2, 2, lx < cx - 2 ? PAL.leafBright : PAL.leafMid);
      if (lx < cx && h2 < 0.45) rect(ctx, lx - 1, ly - 1, 1, 1, PAL.leafSun);
    }
    // Vibrant Santorini magenta-fuchsia paper bracts
    const bloomCount = max(10, round(rx * 1.5));
    for (let i = 0; i < bloomCount; i++) {
      const h1 = hash2D(seed + i * 19, 71);
      const h2 = hash2D(seed + i * 29, 83);
      const fx = cx + round((h1 - 0.5) * rx * 2.1);
      const fy = cy + round((h2 - 0.6) * ry * 1.6);
      const isLeftLit = fx < cx + 2 || h2 < 0.36;
      rect(ctx, fx - 1, fy - 1, 4, 3, PAL.bougDeep);
      rect(ctx, fx - 1, fy - 1, 3, 2, isLeftLit ? PAL.bougBright : PAL.bougMid);
      if (isLeftLit && h1 < 0.72) rect(ctx, fx - 1, fy - 1, 2, 1, PAL.bougLit);
      if (h2 < 0.25 && fx < cx + 1) rect(ctx, fx, fy - 1, 1, 1, PAL.bougSpark);
    }
    if (trailing) {
      for (let t = 0; t < 3; t++) {
        const tx = cx + (t - 1) * max(3, round(rx * 0.45));
        const len = 4 + floor(hash2D(seed + t * 31, 97) * 6);
        for (let k = 0; k < len; k++) {
          rect(ctx, tx + (k > 3 ? (t === 0 ? -1 : 1) : 0), cy + 2 + k, 2, 1, k % 2 === 0 ? PAL.bougBright : PAL.leafMid);
        }
      }
    }
  }

  function drawOliveSprig(ctx, cx, baseY, rx, height, seed) {
    // Slender gnarled silver-bark trunk
    const trunkH = round(height * 0.48);
    drawLine1px(ctx, cx, baseY, cx - 2, baseY - trunkH, PAL.woodDark);
    drawLine1px(ctx, cx + 1, baseY, cx - 1, baseY - trunkH, PAL.woodMid);
    drawLine1px(ctx, cx - 1, baseY - round(trunkH * 0.6), cx + 5, baseY - trunkH - 3, PAL.woodDark);
    // Airy silvery-green Mediterranean olive leaf puffs
    const puffs = [
      [cx - 3, baseY - trunkH - 4, round(rx * 0.75)],
      [cx + 5, baseY - trunkH - 6, round(rx * 0.68)],
      [cx + 1, baseY - trunkH - 10, round(rx * 0.78)]
    ];
    for (let p = 0; p < puffs.length; p++) {
      const px = puffs[p][0];
      const py = puffs[p][1];
      const pr = max(4, puffs[p][2]);
      fillEllipse(ctx, px, py + 1, pr, round(pr * 0.65), PAL.oliveDark);
      fillEllipse(ctx, px - 1, py, max(3, pr - 1), max(2, round(pr * 0.56)), PAL.oliveMid);
      fillEllipse(ctx, px - 2, py - 1, max(2, round(pr * 0.6)), max(2, round(pr * 0.4)), PAL.oliveLight);
      for (let d = 0; d < 4; d++) {
        const dx = round((hash2D(seed + p * 7 + d, 11) - 0.65) * pr);
        const dy = round((hash2D(seed + p * 13 + d, 29) - 0.7) * pr * 0.5);
        rect(ctx, px + dx, py + dy, 2, 1, PAL.oliveRim);
      }
    }
  }

  // --------------------------------------------------------------------------
  // Pass 3 Feature 3: Upper-Right Bougainvillea Pergola (x=1140..1280, y=418..470)
  // --------------------------------------------------------------------------
  function drawUpperRightPergola(ctx) {
    // 1. Grounded masonry-plinth & cedar corner post seated cleanly at facade depth
    //    (y=484..494, x=1264..1273 — clears Pass 2 doorway x=1240..1258 & zero mid-plaza float!)
    //    Eastward cast shadow on marble paving
    ctx.globalAlpha = 0.34;
    rect(ctx, 1266, 488, 14, 6, PAL.outlineDark);
    ctx.globalAlpha = 1;
    // Outlined Cycladic stone plinth base matching adjacent facade footing line (y=486..492)
    rect(ctx, 1259, 482, 20, 11, PAL.outlineDark);
    rect(ctx, 1260, 483, 18, 9, PAL.limeShade3);
    rect(ctx, 1260, 483, 8, 9, PAL.limeCrown);
    rect(ctx, 1260, 483, 4, 3, PAL.limeAmber);
    rect(ctx, 1260, 490, 18, 2, PAL.limeBaseAO);
    // Grounded cedar corner post rising cleanly into side trellis return
    rect(ctx, 1263, 421, 11, 63, PAL.woodInk);
    rect(ctx, 1264, 422, 9, 61, PAL.woodDark);
    rect(ctx, 1265, 422, 5, 61, PAL.woodMid);
    rect(ctx, 1264, 422, 2, 61, PAL.woodWarm);
    rect(ctx, 1264, 422, 1, 60, PAL.woodLit);
    // Diagonal timber knee-brace tying post to main overhead beam
    for (let k = 0; k < 22; k++) {
      rect(ctx, 1264 - k, 448 - k, 3, 4, PAL.woodInk);
      rect(ctx, 1264 - k, 448 - k, 2, 2, PAL.woodWarm);
    }

    // 2. Left wall-anchored masonry ledger corbel moved onto solid pier (x=1122..1128, y=420..436)
    //    Clears East Villa glowing arched doorway (x=1138..1153, y=440..485) completely!
    rect(ctx, 1121, 419, 8, 18, PAL.woodInk);
    rect(ctx, 1122, 420, 6, 16, PAL.woodDark);
    rect(ctx, 1122, 420, 4, 15, PAL.woodMid);
    rect(ctx, 1122, 420, 1, 14, PAL.woodLit);
    // Compact high timber corbel + iron bolt straps strictly above y=436
    for (let k = 0; k < 8; k++) {
      rect(ctx, 1126 + k, 434 - k, 3, 3, PAL.woodInk);
      rect(ctx, 1126 + k, 434 - k, 2, 1, PAL.woodWarm);
    }
    rect(ctx, 1122, 422, 6, 2, PAL.ironDark);
    rect(ctx, 1122, 433, 6, 2, PAL.ironDark);

    // 3. Overhead timber pergola header beam & converging depth rafters (x=1122..1280, y=418..444)
    for (let x = 1122; x < W; x++) {
      const t = (x - 1122) / 158;
      const beamY = round(423 - t * 5);
      rect(ctx, x, beamY - 1, 1, 1, PAL.woodInk);
      rect(ctx, x, beamY, 1, 7, PAL.woodDark);
      rect(ctx, x, beamY + 1, 1, 4, PAL.woodMid);
      rect(ctx, x, beamY + 1, 1, 2, x < 1205 ? PAL.woodLit : PAL.woodWarm);
      if (x < 1168) rect(ctx, x, beamY, 1, 1, PAL.woodSun);
      rect(ctx, x, beamY + 7, 1, 2, PAL.woodInk);
    }
    // Side-return converging beams anchoring pergola back into east facade (perspective depth!)
    for (let rx = 1152; rx < W; rx += 22) {
      const rafterLen = rx < 1195 ? 12 : 18;
      for (let d = 0; d < rafterLen; d++) {
        const px = rx + floor(d * 0.55);
        const py = 425 + d;
        if (px < W && py <= 444) {
          rect(ctx, px, py, 3, 2, d < 7 ? PAL.caneDark : PAL.caneMid);
          rect(ctx, px, py, 1, 1, PAL.caneLit);
        }
      }
    }
    for (let cy = 427; cy <= 439; cy += 4) {
      for (let x = 1144; x < W; x += 2) {
        if ((x + cy) % 6 === 0) continue;
        if (x < 1192 && cy > 435) continue;
        rect(ctx, x, cy, 2, 2, cy < 434 ? PAL.caneDark : PAL.caneMid);
        if (cy % 8 === 0) rect(ctx, x, cy, 1, 1, PAL.caneLit);
      }
    }

    // 4. Cascading Santorini bougainvillea canopy (airy west, lush far-right frame)
    const canopyClusters = [
      [1156, 428, 12, 8, 31.1],
      [1184, 426, 15, 10, 47.2],
      [1212, 430, 17, 12, 62.5],
      [1240, 433, 19, 14, 78.3],
      [1266, 434, 21, 16, 93.7],
      [1266, 454, 14, 11, 108.4]
    ];
    for (let i = 0; i < canopyClusters.length; i++) {
      const c = canopyClusters[i];
      drawBougainvilleaCluster(ctx, c[0], c[1], c[2], c[3], c[4], false);
    }

    // Delicate trailing vine tips on extreme right (away from doors/signs!)
    const trails = [
      [1216, 444, 14],
      [1262, 450, 18],
      [1273, 454, 15]
    ];
    for (let i = 0; i < trails.length; i++) {
      const tx = trails[i][0];
      const ty = trails[i][1];
      const len = trails[i][2];
      for (let k = 0; k < len; k++) {
        const sway = round(sin(k * 0.45 + i) * 1.4);
        rect(ctx, tx + sway, ty + k, 2, 1, k % 3 === 0 ? PAL.leafBright : PAL.leafDark);
        if (k % 3 === 1) {
          rect(ctx, tx + sway - 1, ty + k, 3, 2, k < len * 0.55 ? PAL.bougBright : PAL.bougMid);
          rect(ctx, tx + sway - 1, ty + k, 1, 1, PAL.bougLit);
        }
      }
    }
  }

  // --------------------------------------------------------------------------
  // Pass 3 Feature 4: Overhead Catenary Festoon Wire & Mounts
  // (x=978..1264, y0=421, y1=423, sag=10 — driven directly from FESTOON_BULBS)
  // --------------------------------------------------------------------------
  function drawFestoonStringAndMounts(ctx) {
    // Compact left iron/timber mounting bracket on gallery right pier (x=975..980, y=416..425)
    rect(ctx, 975, 416, 4, 9, PAL.woodInk);
    rect(ctx, 976, 417, 2, 7, PAL.woodMid);
    rect(ctx, 975, 417, 1, 6, PAL.woodLit);
    rect(ctx, 975, 418, 5, 2, PAL.ironDark);
    rect(ctx, 977, 420, 3, 2, PAL.ironDark);
    rect(ctx, 975, 423, 3, 2, PAL.ironDark);

    // Direct iron anchor collar on grounded pergola cedar post (1264, 423)
    rect(ctx, 1262, 421, 5, 3, PAL.ironDark);
    rect(ctx, 1263, 421, 2, 1, PAL.ironMid);

    // Main overhead catenary iron cable connecting exact FESTOON_BULBS sockets (1px above center)
    for (let i = 0; i < FESTOON_BULBS.length - 1; i++) {
      const a = FESTOON_BULBS[i];
      const b = FESTOON_BULBS[i + 1];
      drawLine1px(ctx, a[0], a[1] - 1, b[0], b[1] - 1, PAL.ironDark);
    }

    // Exact 13 brass bulb sockets & dim pear globes locked to FESTOON_BULBS
    for (let i = 0; i < FESTOON_BULBS.length; i++) {
      const bx = FESTOON_BULBS[i][0];
      const by = FESTOON_BULBS[i][1];
      rect(ctx, bx - 1, by - 2, 3, 2, PAL.brassDark);
      rect(ctx, bx - 1, by - 2, 1, 1, PAL.brassLit);
      rect(ctx, bx - 1, by, 3, 3, PAL.bulbDim);
      rect(ctx, bx, by, 2, 2, PAL.bulbGlass);
      rect(ctx, bx, by + 1, 1, 1, PAL.bulbWarm);
    }
  }

  // --------------------------------------------------------------------------
  // Pass 3 Feature 5: Right Garden Corner (x=1225..1280, y=560..720)
  // (Planter bases at x>=1244 keep strolling lane x<=1240, y=632..680 open!)
  // --------------------------------------------------------------------------
  function drawRightGardenCorner(ctx) {
    // 1. Subtle dappled bamboo pergola shade slats on upper-east paving
    ctx.globalAlpha = 0.14;
    for (let sy = 496; sy <= 556; sy += 7) {
      const sx0 = 1152 + (sy - 496);
      for (let x = sx0; x < 1268; x += 2) {
        rect(ctx, x, sy, 2, 3, PAL.outlineDark);
      }
    }
    ctx.globalAlpha = 1;

    // 2. Grounded low corner plinth ledge seating the east olive urn (x=1246..1280, y=597..613)
    ctx.globalAlpha = 0.36;
    rect(ctx, 1248, 612, 32, 4, PAL.outlineDark);
    ctx.globalAlpha = 1;
    rect(ctx, 1245, 597, 35, 16, PAL.outlineDark);
    rect(ctx, 1246, 598, 34, 14, PAL.limeShade3);
    rect(ctx, 1246, 598, 34, 5, PAL.limeMid);
    rect(ctx, 1246, 598, 12, 5, PAL.limeCrown);
    rect(ctx, 1246, 610, 34, 2, PAL.limeBaseAO);

    // 3. Large ribbed terracotta urn seated solidly on corner ledge at (1260, 603)
    drawTerracottaPotWithPlant(ctx, 1260, 603, 'urn', 1.12, 'olive', 311.4);
    drawOliveSprig(ctx, 1254, 581, 13, 24, 329.1);

    // 4. Tall flared Cycladic amphora nudged north to (1266, 666) to cleanly separate
    //    its base from the cactus bowl rim (1258, 690)!
    drawTerracottaPotWithPlant(ctx, 1266, 666, 'tall', 1.15, 'boug', 401.7);
    drawBougainvilleaCluster(ctx, 1256, 624, 16, 19, 419.3, true);
    drawBougainvilleaCluster(ctx, 1249, 611, 11, 10, 437.8, false);

    // 5. Low wide terracotta cactus basin seated cleanly on bottom curb sill (baseY=690)
    drawTerracottaPotWithPlant(ctx, 1258, 690, 'bowl', 1.08, 'olive', 503.1);
    drawPricklyPearCactus(ctx, 1250, 681);
    drawPricklyPearCactus(ctx, 1266, 678);
  }

  function drawPricklyPearCactus(ctx, cx, baseY) {
    // Base pad
    drawCactusPad(ctx, cx, baseY - 6, 6, 8);
    // Left upper pad angling slightly west into golden sunset light
    drawCactusPad(ctx, cx - 7, baseY - 18, 5, 7);
    // Right upper pad
    drawCactusPad(ctx, cx + 6, baseY - 19, 5, 7);
    // Crown tiny pad
    drawCactusPad(ctx, cx - 5, baseY - 29, 4, 5);
    // Bright coral prickly-pear figs crowning pads
    rect(ctx, cx - 9, baseY - 25, 3, 3, PAL.cactusFig);
    rect(ctx, cx - 9, baseY - 25, 1, 2, PAL.cactusFigLit);
    rect(ctx, cx + 7, baseY - 26, 3, 3, PAL.cactusFig);
    rect(ctx, cx + 7, baseY - 26, 1, 2, PAL.cactusFigLit);
    rect(ctx, cx - 4, baseY - 35, 3, 3, PAL.cactusFig);
    rect(ctx, cx - 4, baseY - 35, 1, 1, PAL.cactusFigLit);
  }

  function drawCactusPad(ctx, cx, cy, rx, ry) {
    fillEllipse(ctx, cx, cy, rx + 1, ry + 1, PAL.leafInk);
    fillEllipse(ctx, cx, cy, rx, ry, PAL.cactusDark);
    fillEllipse(ctx, cx - 1, cy - 1, max(2, rx - 1), max(2, ry - 1), PAL.cactusMid);
    fillEllipse(ctx, cx - 2, cy - 1, max(2, rx - 2), max(2, ry - 2), PAL.cactusLight);
    rect(ctx, cx - rx + 1, cy - 2, 1, max(2, ry - 2), PAL.cactusRim);
    // Tiny sparse spine flecks
    rect(ctx, cx - 2, cy - 2, 1, 1, PAL.cactusRim);
    rect(ctx, cx + 2, cy + 1, 1, 1, PAL.cactusRim);
    rect(ctx, cx, cy - 4, 1, 1, PAL.cactusRim);
  }

  // --------------------------------------------------------------------------
  // Pass 3 Main Entry Point
  // --------------------------------------------------------------------------
  function drawSantoriniForeground(ctx) {
    drawCalderaParapet(ctx);
    drawBottomTerraceEdge(ctx);
    drawRightGardenCorner(ctx);
    drawUpperRightPergola(ctx);
    drawFestoonStringAndMounts(ctx);
    ctx.globalAlpha = 1;
  }

  // --------------------------------------------------------------------------
  // Register Santorini 3-Pass Backdrop Composition
  // --------------------------------------------------------------------------
  function localDetails(g) {
    const { ctx, rect, line, frame, block, oval, poly, arch, shadow, sign, awning, cluster, ink, p } = g;
    const { path, lamp, tree } = PC.Craft;

    const blue='#28539c', white='#fff5e7', shadowBlue='#777597';
    const bends=[[625,335],[573,356],[544,389],[574,410],[513,472],[531,492],[611,508]];
    // Lava cliff rises from the sea to carry an out-and-back stone stair.
    poly([[598,328],[620,332],[597,469],[562,532],[502,548],[465,520],[472,473],[504,442],[517,397],[542,363]],'#573949','#302536');
    poly([[465,510],[583,461],[533,555],[493,579],[463,552],[454,544]],'#58323d','#282239');
    for(let i=0;i<33;i++){
      const x=472+i%11*6+Math.floor(i/11)*23,y=489+i%2*7-Math.floor(i/11)*44;
      const h=42+i*7%16;
      poly([[x,y],[x+14,y-23],[x+30,y+30],[x+8,y+h]],i%2?'#814246':'#583341');
      line(x,y,x+8,y+h,i%3?'#89534e':'#ac5944',2);
      if(i%4===1)line(x+5,y+14,x+11,y+26,'#e69762');
    }
    for(let j=0;j<8;j++){
      const x=470+j*6,y=550+j*3-4*Math.sin(j);
      cluster(x,y,10,p.leaves,23+j);
      cluster(x+3,y-4,6,p.flowers,13+j);
    }
    for(let i=0;i<6;i++){
      const [a,b]=bends[i],[u,v]=bends[i+1],n=Math.ceil((v-b)/4);
      for(let j=0;j<=n;j++){
        const x=Math.round(a+(u-a)*j/n),y=Math.round(b+(v-b)*j/n);
        rect(x-17,y,37,i===5?9:21,shadowBlue);
        rect(x-17,y,33,i===5?6:17,'#d59e81');
        rect(x-18,y,36,6,'#8a7082');
        rect(x-18,y,35,4,'#f5d2ac');
        rect(x-18,y,35,1,white);
        rect(x-17,y-6,5,10,'#936771');
        rect(x-18,y-6,5,8,white);
        if(j===n){
          rect(x-20,y-15,8,20,white);
          rect(x-21,y-16,10,3,blue);
          lamp(ctx,x-17,y-13,22);
          cluster(x-28,y+4,11,p.leaves,i);
          cluster(x-25,y+3,8,p.flowers,i);
        }
      }
    }
    // A sun compass inlaid in the plaza. Two rings of individual blue tesserae.
    const cx=837,cy=583;
    oval(cx,cy,102,54,'#8c645e');
    oval(cx,cy,100,53,'#f3bf8f');
    oval(cx,cy,92,49,'#544467');
    oval(cx,cy,88,46,'#f6d09e');
    for(let i=0;i<104;i++){
      const a=i*Math.PI/52;
      rect(cx+96*Math.cos(a)-2,cy+51*Math.sin(a)-1,4,3,i%2?blue:white);
    }
    for(let i=0;i<16;i++){
      const a=i*Math.PI/8,r=i%2?52:82;
      const tip=[cx+r*Math.cos(a),cy+r*.51*Math.sin(a)];
      for(const s of [-1,1]){
        const b=a+s*Math.PI/16;
        poly([[cx,cy],[cx+30*Math.cos(b),cy+16*Math.sin(b)],tip],s===1?'#33548d':'#92b3ce','#484161');
      }
    }
    oval(cx,cy,21,11,blue);
    oval(cx,cy,17,9,'#ffc653');
    oval(cx-2,cy-1,13,7,'#ffeba9');
    // Vine-covered dining terrace. Stagger the projecting joists over the tables.
    for(const x of [1001,1116,1227]){
      shadow(x,542,12,3);
      rect(x-4,488,9,54,'#55364b');
      rect(x-3,490,4,50,'#d68d63');
      rect(x-6,536,13,6,white);
    }
    for(let i=0;i<16;i++){
      const x=992+i*16;
      line(x,479,x+11,490,'#6c384a',4);
      line(x,479,x+11,490,'#edb084',2);
    }
    frame(992,489,248,5,'#9d5940');
    for(let i=0;i<30;i++){
      const x=995+i*8,y=490+i*7%5;
      cluster(x,y,8,p.leaves,11+i);
      if(i%5<3)cluster(x,y+4,7,p.flowers,7+i);
      if(i%4===0){
        rect(x,y+5,1,12,ink);
        frame(x-3,y+14,7,10,'#e16926');
        rect(x-2,y+15,4,7,'#fff5a5');
      }
    }
    // Glazed amphorae on the seaward parapet.
    for(const [x,y,r] of [[979,687,10],[999,687,7],[961,687,6],[633,685,8],[654,685,10],[1016,687,5]]){
      shadow(x,y,r+2,2);
      for(const s of [-1,1]){
        oval(x+r*s,y-r*2,4,5,'#7d494e');
        oval(x+r*s,y-r*2,2,3,'#bc8871');
      }
      oval(x,y-r-3,r,r+3,'#843b33');
      oval(x-1,y-r-4,r-2,r+1,'#ed9252');
      frame(x-r/2,y-3*r,r,r,'#ca693d');
      rect(x-r+1,y-r-7,2*r-2,5,blue);
      rect(x-r+2,y-r-6,2*r-4,2,white);
      oval(x,y-3*r,r-2,2,white);
      oval(x,y-3*r,r-4,1,ink);
    }

  }

  PC.SceneComposer.defineBackdrop('santorini', function (composer, cfg, kits) {
    // Register RegionMask polygons upfront so compiled lookup mode captures them
    ensureSantoriniRegions(composer.mask, cfg);

    composer.pass(1, 'layout-and-masks', function (ctx, mask, c, k) {
      ensureSantoriniRegions(mask || composer.mask, c || cfg);
      const passes = PC.SantoriniPasses;
      if (passes && passes.pass1) {
        invokeSiblingPass(passes.pass1, ctx, mask || composer.mask, c || cfg, k || kits);
      }
      ctx.globalAlpha = 1;
    });

    composer.pass(2, 'structures-and-foliage', function (ctx, mask, c, k) {
      // Ground-Before-Buildings Seam Rule: paint unified foreshortened marble
      // terrace paving BEFORE pass2 so shopfronts, chapels, and lower steps
      // sit seamlessly atop the Cycladic stones with zero horizontal cut seams.
      drawTerracePavingBase(ctx);

      const passes = PC.SantoriniPasses;
      if (passes && passes.pass2) {
        invokeSiblingPass(passes.pass2, ctx, mask || composer.mask, c || cfg, k || kits);
      }

      // Gentle cool cobalt-lavender contact shadow grounding lower shopfronts
      drawShopfrontContactShadow(ctx);
      ctx.globalAlpha = 1;
    });

    composer.pass(3, 'micro-details-and-fixtures', function (ctx) {
      drawSantoriniForeground(ctx);
      ctx.globalAlpha = 1;
      localDetails(PC.StreetKit.painter(ctx, cfg.palette));
    });
  });
})(window);
