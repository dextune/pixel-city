/* ==========================================================================
   World Pack: Kilimanjaro, Tanzania — backdrop-pass3.js
   Track C — Grand Nature Vista (1280x720 handcrafted 16-bit pixel art)
   Snow-Capped Kibo Massif, Golden Acacia Savanna & Watering Hole
   - Registers SceneComposer.defineBackdrop('kilimanjaro', ...)
   - Locked walkable geometry (aligned pixel-for-pixel with map-config.js):
     * safari_deck: [[105, 560], [455, 560], [455, 686], [105, 686]]
     * watering_hole_trail: [[410, 622], [1120, 622], [1120, 694], [410, 694]]
   - Pure hex color tokens, integer pixel coordinates, zero canvas blurs.
   - Zero commercial stalls, kiosks, shops, or urban signs.
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity = global.PixelCity || {};
  const passesRef = PC.KilimanjaroPasses = PC.KilimanjaroPasses || {};

  const W = 1280;
  const H = 720;
  const VPX = 640;
  const VPY = 292;

  const floor = Math.floor;
  const round = Math.round;
  const min = Math.min;
  const max = Math.max;
  const abs = Math.abs;
  const sin = Math.sin;
  const cos = Math.cos;
  const sqrt = Math.sqrt;
  const exp = Math.exp;

  const BAYER4 = [
    -0.46875,  0.03125, -0.34375,  0.15625,
     0.28125, -0.21875,  0.40625, -0.09375,
    -0.28125,  0.21875, -0.40625,  0.09375,
     0.46875, -0.03125,  0.34375, -0.15625
  ];

  // --------------------------------------------------------------------------
  // Deterministic Noise & Bayer Helpers (Zero-GC)
  // --------------------------------------------------------------------------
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
  // Locked Stage-0 Walkable & Spatial Mask Geometry
  // --------------------------------------------------------------------------
  const SAFARI_DECK = [
    [105, 560],
    [455, 560],
    [455, 686],
    [105, 686]
  ];

  const WATERING_HOLE_TRAIL = [
    [410, 622],
    [1120, 622],
    [1120, 694],
    [410, 694]
  ];

  const KOPJE_LEFT_POLY = [
    [0, 648],
    [92, 662],
    [104, 688],
    [116, 720],
    [0, 720]
  ];

  const KOPJE_RIGHT_POLY = [
    [1126, 650],
    [1280, 636],
    [1280, 720],
    [1118, 720]
  ];

  const SKY_POLY = [
    [0, 0],
    [1280, 0],
    [1280, 260],
    [0, 260]
  ];

  const MOUNTAIN_POLY = [
    [140, 262],
    [418, 126],
    [662, 114],
    [946, 174],
    [1156, 272],
    [1156, 336],
    [140, 336]
  ];

  const SAVANNA_POLY = [
    [0, 330],
    [1280, 330],
    [1280, 720],
    [0, 720]
  ];

  const WATER_POLY = [
    [530, 492],
    [1086, 492],
    [1086, 616],
    [530, 616]
  ];

  // Deck structural constants (3/4 trapezoid flaring south & east-projecting stairs)
  const DECK_X0 = 105;
  const DECK_X1 = 455;
  const DECK_Y0 = 560;
  const DECK_Y1 = 686;
  const DECK_FLARE_W = 13; // 105@560 -> 92@686 (encloses walkable x>=105!)
  const DECK_FLARE_E = 5;  // 455@560 -> 460@686 (encloses walkable x<=455!)
  const STEP_SPLIT_X = 454;
  const STEP_COUNT = 3;
  const STEP_TREAD_W = 14;
  const STEP_END_X = STEP_SPLIT_X + STEP_COUNT * STEP_TREAD_W;
  const TRAIL_JOIN_Y0 = 622;
  const TRAIL_JOIN_Y1 = 686;
  const PIER_BASE_Y = 700;

  function deckLeftX(y) {
    return round(DECK_X0 - DECK_FLARE_W * clamp((y - DECK_Y0) / (DECK_Y1 - DECK_Y0), 0, 1));
  }

  function deckRightX(y) {
    return round(DECK_X1 + DECK_FLARE_E * clamp((y - DECK_Y0) / (DECK_Y1 - DECK_Y0), 0, 1));
  }

  function stepBaseX(y) {
    // Seamless 454@622 -> 460@686 flare keeping NE newel (453,622) on main deck
    return round(STEP_SPLIT_X + 6 * clamp((y - TRAIL_JOIN_Y0) / (TRAIL_JOIN_Y1 - TRAIL_JOIN_Y0), 0, 1));
  }

  // Foreshortened horizontal plank courses (6px back -> 10px front)
  const PLANK_YS = [
    560, 566, 572, 579, 586, 593, 601, 609,
    618, 627, 636, 646, 656, 666, 676, 686
  ];

  // Low-profile boardwalk pier x positions aligned to flared 92..460 south rim
  const PIER_XS = [96, 166, 236, 306, 376, 444];

  // --------------------------------------------------------------------------
  // Kilimanjaro / Amboseli Dawn Pure-Hex Palette
  // (Morning light from upper-west WNW; cool plum-umber shadows lower-east)
  // --------------------------------------------------------------------------
  const PAL = {
    // Deep ink, earth shadow & cast shade
    ink: '#1a1319',
    earthInk: '#241b1a',
    earthShadow: '#33241f',
    underShadow: '#23191d',
    deckCast: '#3d2824',
    railCast: '#443027',

    // Weathered acacia/cedar deck timber (softened internal seams for calm floor)
    woodInk: '#22171b',
    woodDeep: '#332325',
    woodSeam: '#47312e',
    seamSoft: '#634839',
    seamDrift: '#69574a',
    jointSoft: '#594034',
    woodShade: '#573d34',
    woodDark: '#674a3c',
    woodMid: '#785744',
    woodWarm: '#89664d',
    woodSun: '#9a7556',
    lipSoft: '#9d7959',
    lipDrift: '#97806b',
    woodBright: '#ad8762',
    woodBevel: '#c19a70',
    woodRim: '#d7b383',
    woodDawn: '#ebd09d',

    // UV-bleached silvered acacia variation planks
    drift0: '#5e4c42',
    drift1: '#6e5a4d',
    drift2: '#7e6959',
    drift3: '#8f7865',
    drift4: '#a18973',
    drift5: '#b59d84',

    // Forged iron deck bolts & rail brackets
    ironDark: '#231f27',
    ironMid: '#3a3540',
    ironLit: '#5b5461',

    // Rustic sisal/hemp rope wrap on north-east terminal post
    ropeDark: '#6e5235',
    ropeMid: '#94734a',
    ropeLit: '#be9a68',

    // Amboseli terracotta red-earth safari trail
    terraInk: '#3d201d',
    terraCrack: '#522c26',
    terraDeep: '#66382f',
    terraDark: '#7a4436',
    terraMid: '#8e513e',
    terraWarm: '#a15f46',
    terraLit: '#b36f4e',
    terraDust: '#c4835b',
    terraPale: '#d69d6e',

    // Scattered laterite & basalt pebbles
    pebInk: '#2d2324',
    pebDark: '#4a3836',
    pebMid: '#685149',
    pebLit: '#8d7261',
    pebSun: '#b3957a',

    // Golden dry savanna soil & tallgrass blades
    grassInk: '#261e19',
    grassShadow: '#3a2d20',
    grassDark: '#4f3d26',
    grassOlive: '#5c522c',
    grassMid: '#6c582f',
    grassWarm: '#846935',
    grassAmber: '#9d7c3c',
    grassGold: '#b89448',
    grassBright: '#cfa956',
    grassLit: '#e3c16c',
    grassDawn: '#f0d88b',

    // Sage-olive grass accents for subtle botanical richness
    sageDark: '#434a2b',
    sageMid: '#5c6638',
    sageLit: '#7d8849',

    // Weathered granite kopje boulders (warm grey-ochre-plum)
    rockInk: '#1b161f',
    rockAbyss: '#28202c',
    rockShade0: '#39303d',
    rockShade1: '#4c414d',
    rockMid: '#61535b',
    rockWarm: '#786667',
    rockTaupe: '#907a71',
    rockOchre: '#a8907b',
    rockLit: '#c0a788',
    rockSun: '#d7be98',
    rockRim: '#ebd4ae',

    // East African crustose lichen specks on granite kopjes
    lichenRustDark: '#8f4120',
    lichenRustMid: '#bc602c',
    lichenRustLit: '#df8842',
    lichenSageDark: '#59692f',
    lichenSageMid: '#7b8c3d',
    lichenSageLit: '#9fb053',

    // Spiky succulent aloe rosettes
    aloeInk: '#1b2620',
    aloeDeep: '#27382d',
    aloeDark: '#364d3b',
    aloeMid: '#4c694b',
    aloeLit: '#68875b',
    aloePale: '#88a36d',
    aloeTip: '#b0c283',

    // Crimson-tipped red-hot poker (Kniphofia) flower spikes
    stemDark: '#344225',
    stemMid: '#4e6134',
    stemLit: '#708446',
    pokerGold: '#edc44e',
    pokerAmber: '#e09d30',
    pokerOrange: '#db6c26',
    pokerTangerine: '#ed8a33',
    pokerScarlet: '#c94032',
    pokerCrimson: '#9c2a29',
    pokerDeep: '#6c1e22'
  };

  const CEDAR_RAMP = [
    PAL.woodDark,
    PAL.woodMid,
    PAL.woodWarm,
    PAL.woodSun,
    PAL.woodBright,
    PAL.woodBevel
  ];

  const DRIFT_RAMP = [
    PAL.drift0,
    PAL.drift1,
    PAL.drift2,
    PAL.drift3,
    PAL.drift4,
    PAL.drift5
  ];

  const TERRA_RAMP = [
    PAL.terraDeep,
    PAL.terraDark,
    PAL.terraMid,
    PAL.terraWarm,
    PAL.terraLit,
    PAL.terraDust,
    PAL.terraPale
  ];

  const SAVANNA_RAMP = [
    PAL.grassShadow,
    PAL.grassDark,
    PAL.grassOlive,
    PAL.grassMid,
    PAL.grassWarm,
    PAL.grassAmber,
    PAL.grassGold
  ];

  const GRANITE_RAMP = [
    PAL.rockAbyss,
    PAL.rockShade0,
    PAL.rockShade1,
    PAL.rockMid,
    PAL.rockWarm,
    PAL.rockTaupe,
    PAL.rockOchre,
    PAL.rockLit,
    PAL.rockSun
  ];

  // --------------------------------------------------------------------------
  // Zero-GC Integer Pixel Primitives
  // --------------------------------------------------------------------------
  function rect(ctx, x, y, w, h, col) {
    const rw = round(w);
    const rh = round(h);
    if (rw <= 0 || rh <= 0) return;
    ctx.fillStyle = col;
    ctx.fillRect(round(x), round(y), rw, rh);
  }

  function px(ctx, x, y, col) {
    ctx.fillStyle = col;
    ctx.fillRect(round(x), round(y), 1, 1);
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

  function drawQuadCurve(ctx, x0, y0, cx, cy, x1, y1, col, thickness, steps) {
    const n = steps || 12;
    let px0 = x0;
    let py0 = y0;
    for (let i = 1; i <= n; i++) {
      const t = i / n;
      const mt = 1 - t;
      const nx = mt * mt * x0 + 2 * mt * t * cx + t * t * x1;
      const ny = mt * mt * y0 + 2 * mt * t * cy + t * t * y1;
      if (thickness > 1) {
        const w = thickness;
        const ix0 = round(px0);
        const iy0 = round(py0);
        const ix1 = round(nx);
        const iy1 = round(ny);
        const d = max(1, max(abs(ix1 - ix0), abs(iy1 - iy0)));
        ctx.fillStyle = col;
        for (let s = 0; s <= d; s++) {
          const f = s / d;
          ctx.fillRect(round(ix0 + (ix1 - ix0) * f), round(iy0 + (iy1 - iy0) * f), w, 1);
        }
      } else {
        drawLine1px(ctx, px0, py0, nx, ny, col);
      }
      px0 = nx;
      py0 = ny;
    }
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

  function pointInPoly(x, y, poly) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const xi = poly[i][0];
      const yi = poly[i][1];
      const xj = poly[j][0];
      const yj = poly[j][1];
      const hit = ((yi > y) !== (yj > y)) &&
        (x < ((xj - xi) * (y - yi)) / ((yj - yi) || 1e-6) + xi);
      if (hit) inside = !inside;
    }
    return inside;
  }

  function invokeSiblingPass(fn, ctx, mask, cfg, kits) {
    if (typeof fn !== 'function') return;
    if (fn.length >= 4) {
      fn(ctx, mask, cfg, kits);
    } else {
      fn(ctx, cfg, kits);
    }
  }

  // --------------------------------------------------------------------------
  // RegionMask Registration (Respects map-config.js polygons upfront)
  // --------------------------------------------------------------------------
  function maskHasTag(mask, tag) {
    const existing = mask.getRegions ? mask.getRegions() : [];
    for (let i = 0; i < existing.length; i++) {
      if (existing[i].tag === tag) return true;
    }
    return false;
  }

  function addPolyIfMissing(mask, tag, poly) {
    if (!mask || !poly || poly.length < 3) return;
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    for (let i = 0; i < poly.length; i++) {
      const pxv = poly[i][0];
      const pyv = poly[i][1];
      if (pxv < minX) minX = pxv;
      if (pyv < minY) minY = pyv;
      if (pxv > maxX) maxX = pxv;
      if (pyv > maxY) maxY = pyv;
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

  function addPolyIfTagMissing(mask, tag, poly) {
    if (!mask || maskHasTag(mask, tag)) return;
    mask.addPoly(tag, poly);
  }

  function ensureKilimanjaroRegions(mask, cfg) {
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
    addPolyIfTagMissing(mask, 'sky', SKY_POLY);
    addPolyIfTagMissing(mask, 'mountain', MOUNTAIN_POLY);
    addPolyIfTagMissing(mask, 'savanna', SAVANNA_POLY);
    addPolyIfTagMissing(mask, 'water', WATER_POLY);
    addPolyIfMissing(mask, 'deck', SAFARI_DECK);
    addPolyIfMissing(mask, 'trail', WATERING_HOLE_TRAIL);
    addPolyIfMissing(mask, 'kopje', KOPJE_LEFT_POLY);
    addPolyIfMissing(mask, 'kopje', KOPJE_RIGHT_POLY);
    addPolyIfMissing(mask, 'walkable', SAFARI_DECK);
    addPolyIfMissing(mask, 'walkable', WATERING_HOLE_TRAIL);
  }

  // --------------------------------------------------------------------------
  // Organic Trail & Embankment Contour Functions
  // --------------------------------------------------------------------------
  function trailCenterY(x) {
    // Organic ±6-8px drift hugging pool's south bay & easing smoothly off x=1280 behind SE kopje
    const drift = sin(x * 0.0086 + 0.8) * 5.2 + sin(x * 0.019 + 2.4) * 2.2
      + (fbm2(x * 0.016 + 4.1, 2.3) - 0.5) * 4.6;
    const base = 657.0 + drift;
    const bendT = smoothstep(1060, 1290, x);
    return base - bendT * bendT * 28;
  }

  function trailHalfWidth(x) {
    // Gently pinches tighter mid-trail around x=780 so it never reads as a flat strip
    const midPinch = exp(-((x - 785) * (x - 785)) / (165 * 165)) * 4.8;
    const bayWave = sin(x * 0.0105 + 0.2) * 2.6 + (fbm2(x * 0.021 + 9.4, 7.2) - 0.5) * 2.8;
    const base = 39.0 - midPinch + bayWave;
    const taperT = smoothstep(1065, 1285, x);
    return max(14, base * (1 - 0.55 * taperT));
  }

  function trailNorthY(x) {
    return trailCenterY(x) - trailHalfWidth(x);
  }

  function trailSouthY(x) {
    return trailCenterY(x) + trailHalfWidth(x);
  }

  function embankmentTopY(x) {
    // Low organic contour staying strictly beneath Pass 1/Pass 2 watering hole
    // (south shore reaches y=616 at x=808) and distant acacias: rises gently
    // beneath the deck and dips toward corners.
    const underDeck = smoothstep(76, 112, x) * (1 - smoothstep(446, 482, x));
    const rightCorner = smoothstep(1088, 1228, x) * 14;
    const base = 615 + sin(x * 0.007 + 1.1) * 2.2 + (fbm2(x * 0.014 + 3.2, 5.1) - 0.5) * 5.0;
    const leftLift = (1 - smoothstep(0, 102, x)) * 28;
    return round(base + leftLift - underDeck * 57 - rightCorner);
  }

  // --------------------------------------------------------------------------
  // 1. Ground-Before-Props: Undulating Golden-Ochre Savanna Embankment Base
  // --------------------------------------------------------------------------
  function drawSavannaEmbankmentBase(ctx) {
    const inPool = typeof passesRef.isInWateringHole === 'function' ? passesRef.isInWateringHole : null;
    for (let x = 0; x < W; x += 2) {
      const topY = max(552, embankmentTopY(x));
      for (let y = topY; y < H; y += 2) {
        if (inPool && inPool(x + 1, y + 1)) continue;
        const dt = clamp((y - topY) / 14, 0, 1);
        const nBroad = fbm2(x * 0.016 + 1.7, y * 0.042 + 4.3);
        const nFine = fbm2(x * 0.068 + 11.2, y * 0.11 + 2.8);
        const b = bayerAt(x >> 1, y >> 1);

        // Soft Bayer-dithered fade dissolving seamlessly into Pass 1/2 savanna
        if (dt + b * 0.42 + (nBroad - 0.5) * 0.25 < 0.28) continue;

        const morningPool = exp(-((x - 360) * (x - 360)) / (390 * 390)) * 0.14;
        const trailWarm = exp(-((y - 658) * (y - 658)) / (60 * 60)) * smoothstep(380, 560, x) * 0.11;
        const botDepth = smoothstep(690, 720, y) * 0.24;
        const cornerShade = (smoothstep(125, 0, x) + smoothstep(1125, 1280, x)) * 0.15;

        const lum = clamp(
          0.42 + nBroad * 0.28 + nFine * 0.14 + morningPool + trailWarm
          - botDepth - cornerShade + b * 0.11,
          0,
          0.99
        );
        const idx = min(SAVANNA_RAMP.length - 1, max(0, floor(lum * SAVANNA_RAMP.length)));
        let col = SAVANNA_RAMP[idx];

        // Occasional warm reddish-ochre soil patch peeking beneath grass
        if (y > 684 && nFine > 0.67 && idx <= 3) {
          col = PAL.terraDeep;
        }
        ctx.fillStyle = col;
        ctx.fillRect(x, y, 2, 2);
      }
    }

    // Soft bare red-ochre earth bank grounding the flared boardwalk piers & stair base
    for (let y = 682; y < 712; y++) {
      for (let x = 80; x <= 518; x++) {
        const edgeX = smoothstep(80, 102, x) * (1 - smoothstep(490, 518, x));
        const edgeY = smoothstep(682, 690, y) * (1 - smoothstep(703, 712, y));
        const n = fbm2(x * 0.045 + 6.3, y * 0.085 + 2.1);
        if (edgeX * edgeY + (n - 0.5) * 0.34 + bayerAt(x, y) * 0.22 < 0.32) continue;
        const shade = clamp(0.28 + n * 0.32 - smoothstep(692, 710, y) * 0.16 + bayerAt(x, y) * 0.08, 0, 0.99);
        const ti = min(4, max(0, floor(shade * 5)));
        px(ctx, x, y, TERRA_RAMP[ti]);
      }
    }
  }

  // --------------------------------------------------------------------------
  // 2. Organic Terracotta Red-Earth Safari Footpath (x=410..1120 -> NE curve)
  // --------------------------------------------------------------------------
  function drawWateringHoleTrail(ctx) {
    // Pass A: Bayer-dithered undulating red-earth body exiting cleanly off x=1280 behind SE kopje
    for (let x = 402; x < W; x++) {
      const ny = trailNorthY(x);
      const sy = trailSouthY(x);
      if (sy - ny < 8) continue;

      const midY = (ny + sy) * 0.5;
      const halfH = (sy - ny) * 0.5;
      const westFade = smoothstep(402, 424, x);

      for (let y = floor(ny - 5); y <= round(sy + 5); y++) {
        if (y >= H) continue;
        if (y < 618 && typeof passesRef.isInWateringHole === 'function' && passesRef.isInWateringHole(x, y)) continue;
        const distN = y - ny;
        const distS = sy - y;
        const insideMargin = min(distN, distS);
        const normEdge = clamp((insideMargin + 3) / 10, 0, 1);

        const nBroad = fbm2(x * 0.017 + 8.4, y * 0.045 + 3.1);
        const nEdge = fbm2(x * 0.055 + 2.7, y * 0.095 + 14.2);
        const b = bayerAt(x, y);

        const cov = normEdge * westFade + (nEdge - 0.5) * 0.36 + b * 0.24;
        if (cov < 0.28) continue;

        // Soft olive-ochre dusty shoulder blending into golden savanna grass
        if (cov < 0.48) {
          const dustMix = (nBroad + b * 0.3) > 0.52 ? PAL.terraDeep : PAL.grassWarm;
          px(ctx, x, y, dustMix);
          continue;
        }

        // True 3/4 foreshortened gentle twin worn boot/wheel ruts
        const relY = (y - midY) / max(1, halfH);
        const rutN = exp(-((relY + 0.34) * (relY + 0.34)) / 0.095);
        const rutS = exp(-((relY - 0.31) * (relY - 0.31)) / 0.105);
        const rutWear = max(rutN, rutS) * (1 - smoothstep(1105, 1185, x)) * 0.24;

        // Calm morning illumination (sunlit west-center, slight shade toward east turnoff)
        const sunSweep = (1 - smoothstep(460, 1180, x)) * 0.14;
        const southTint = smoothstep(0.45, 1.0, relY) * 0.12;
        const deckProximity = (1 - smoothstep(455, 515, x)) * 0.08;
        const grit = (hash2D(x, y) - 0.5) * 0.05;

        const lum = clamp(
          0.34 + nBroad * 0.22 + rutWear + sunSweep + deckProximity
          - southTint + grit + b * 0.08,
          0,
          0.99
        );
        const ti = min(TERRA_RAMP.length - 1, max(0, floor(lum * TERRA_RAMP.length)));
        px(ctx, x, y, TERRA_RAMP[ti]);
      }
    }

    // Pass B: Sparse 3/4 foreshortened dry-earth hairline cracks (~2:1 horizontal)
    for (let i = 0; i < 22; i++) {
      const cx0 = round(488 + hash2D(i * 31 + 7, 19) * 620);
      const ny = trailNorthY(cx0) + 9;
      const sy = trailSouthY(cx0) - 9;
      if (sy <= ny) continue;
      const cy0 = round(ny + hash2D(i * 17 + 3, 43) * (sy - ny));
      const len = round(8 + hash2D(i * 13, 61) * 14);
      const dy = round((hash2D(i * 23, 11) - 0.5) * 4);
      drawLine1px(ctx, cx0, cy0, cx0 + len, cy0 + dy, PAL.terraCrack);
      if (i % 3 === 0) {
        const fx = cx0 + round(len * 0.55);
        const fy = cy0 + round(dy * 0.55);
        drawLine1px(ctx, fx, fy, fx + 4, fy + (i % 2 === 0 ? 2 : -2), PAL.terraCrack);
      }
      // Subtle sunlit upper rim beside faint crack
      if (i % 2 === 0) {
        px(ctx, cx0 + 2, cy0 - 1, PAL.terraDust);
        px(ctx, cx0 + 5, cy0 - 1, PAL.terraLit);
      }
    }

    // Pass C: Calm scattered laterite & basalt pebbles (denser along shoulders)
    for (let i = 0; i < 84; i++) {
      const pbx = round(478 + hash2D(i * 41 + 5, 29) * 685);
      const ny = trailNorthY(pbx);
      const sy = trailSouthY(pbx);
      if (sy - ny < 12) continue;
      const edgeBias = hash2D(i * 19, 83);
      let pby;
      if (edgeBias < 0.42) {
        pby = round(ny + 2 + hash2D(i * 7, 37) * 13);
      } else if (edgeBias < 0.84) {
        pby = round(sy - 3 - hash2D(i * 11, 53) * 12);
      } else {
        pby = round(ny + 18 + hash2D(i * 29, 71) * max(1, sy - ny - 34));
      }
      const pw = hash2D(i * 13, 97) > 0.72 ? 3 : 2;
      const ph = hash2D(i * 23, 17) > 0.80 ? 2 : 1;
      px(ctx, pbx + 1, pby + ph, PAL.terraCrack);
      rect(ctx, pbx, pby, pw, ph, i % 3 === 0 ? PAL.pebDark : PAL.pebMid);
      px(ctx, pbx, pby, i % 4 === 0 ? PAL.pebSun : PAL.pebLit);
    }

    // Pass D: Subtle dusty warm ochre foot-scuff drift strictly east of Step 3 lip
    for (let y = 626; y <= 694; y++) {
      const startX = stepBaseX(min(TRAIL_JOIN_Y1, max(TRAIL_JOIN_Y0, y))) + STEP_COUNT * STEP_TREAD_W;
      for (let x = startX; x <= 524; x++) {
        const d = (x - startX) / max(1, 524 - startX);
        const n = fbm2(x * 0.08 + 1.2, y * 0.11 + 5.7);
        if (1 - d + (n - 0.5) * 0.4 + bayerAt(x, y) * 0.25 > 0.72) {
          px(ctx, x, y, n > 0.55 ? PAL.terraDust : PAL.terraPale);
        }
      }
    }
  }

  // --------------------------------------------------------------------------
  // 3. Low-Profile Boardwalk Cast Shadow, Fascia & Grounded Piers (~14px drop)
  // --------------------------------------------------------------------------
  function drawDeckPiersAndShadow(ctx) {
    const frontL = deckLeftX(DECK_Y1);
    const frontR = stepBaseX(DECK_Y1);
    const stairEndBot = frontR + STEP_COUNT * STEP_TREAD_W;

    // A. Soft dappled morning cast shadow beneath flared boardwalk skirt & stairs
    for (let y = DECK_Y1 + 2; y <= 707; y++) {
      const drop = (y - DECK_Y1) / 21;
      const xStart = round(frontL + 4 + drop * 4);
      const xEnd = round(stairEndBot + 6 + drop * 3);
      for (let x = xStart; x <= xEnd; x++) {
        const n = fbm2(x * 0.06 + 2.4, y * 0.12 + 4.9);
        const fadeBottom = 1 - smoothstep(701, 707, y);
        const fadeRight = 1 - smoothstep(stairEndBot - 6, xEnd, x);
        const density = fadeBottom * fadeRight + (n - 0.5) * 0.24 + bayerAt(x, y) * 0.24;
        if (density > 0.38) {
          ctx.globalAlpha = 0.30;
          px(ctx, x, y, PAL.deckCast);
        }
      }
    }
    ctx.globalAlpha = 1;

    // B. Shallow recessed shadow gap beneath slim sill beam (y=691..699, matches 3-step drop!)
    rect(ctx, frontL + 5, DECK_Y1 + 5, frontR - frontL - 6, 8, PAL.underShadow);

    // Subtle receding timber joist ends visible inside the low shadow gap
    for (let x = frontL + 26; x < frontR - 8; x += 34) {
      rect(ctx, x, DECK_Y1 + 5, 4, 5, PAL.woodDeep);
      px(ctx, x, DECK_Y1 + 5, PAL.woodShade);
    }

    // C. Lighter, richly beveled weathered cedar fascia beam (y=686..692, 6px tall)
    rect(ctx, frontL, DECK_Y1, frontR - frontL + 1, 6, PAL.woodShade);
    rect(ctx, frontL, DECK_Y1, frontR - frontL + 1, 1, PAL.woodBevel);
    rect(ctx, frontL, DECK_Y1 + 1, frontR - frontL + 1, 1, PAL.woodWarm);
    rect(ctx, frontL, DECK_Y1 + 2, frontR - frontL + 1, 1, PAL.woodMid);
    rect(ctx, frontL, DECK_Y1 + 5, frontR - frontL + 1, 1, PAL.woodDeep);
    // Sunlit west corner bevel softening heavy box edge
    rect(ctx, frontL, DECK_Y1, 2, 5, PAL.woodSun);
    px(ctx, frontL, DECK_Y1, PAL.woodRim);

    // Individual plank end-grain notches & forged coach bolts along fascia
    for (let fx = frontL + 6; fx < frontR; fx += 14) {
      rect(ctx, fx, DECK_Y1, 1, 2, PAL.seamSoft);
      if (hash2D(fx, 13) > 0.42) {
        px(ctx, fx + 4, DECK_Y1 + 1, PAL.woodBright);
      }
    }
    for (let i = 0; i < PIER_XS.length; i++) {
      const bx = PIER_XS[i] + 3;
      px(ctx, bx, DECK_Y1 + 3, PAL.ironDark);
      px(ctx, bx + 4, DECK_Y1 + 3, PAL.ironDark);
      px(ctx, bx, DECK_Y1 + 2, PAL.ironLit);
      px(ctx, bx + 4, DECK_Y1 + 2, PAL.ironLit);
    }

    // D. Low sturdy square timber footing piers anchored into mounded red-earth (~11-12px exposed)
    for (let i = 0; i < PIER_XS.length; i++) {
      const px0 = PIER_XS[i];
      const pw = (i === 0 || i === PIER_XS.length - 1) ? 11 : 10;
      const buryY = PIER_BASE_Y + (i % 2 === 0 ? 2 : 0) + (i === 2 ? 1 : 0);

      // Grounded red-earth mound & dark soil contact collar first
      for (let dy = -3; dy <= 3; dy++) {
        const halfW = round(pw * 0.72 + (3 - abs(dy)) * 1.4);
        const mx = px0 + round(pw * 0.5);
        for (let dx = -halfW; dx <= halfW; dx++) {
          const sx = mx + dx;
          const sy = buryY + dy;
          if (sy >= H) continue;
          const dist = abs(dx) / max(1, halfW);
          if (dist + bayerAt(sx, sy) * 0.25 > 0.90) continue;
          const mc = dy < 0 ? PAL.terraDark : (dx < 0 ? PAL.terraMid : PAL.earthShadow);
          px(ctx, sx, sy, mc);
        }
      }

      // Pier vertical body: warm sunlit west face, weathered wood core, shaded east edge
      const pTop = DECK_Y1 + 4;
      rect(ctx, px0, pTop, pw, buryY - pTop + 1, PAL.woodShade);
      rect(ctx, px0, pTop, 3, buryY - pTop, PAL.woodMid);
      rect(ctx, px0, pTop, 1, buryY - pTop, PAL.woodSun);
      rect(ctx, px0 + pw - 2, pTop, 2, buryY - pTop + 1, PAL.woodDeep);
      rect(ctx, px0 + pw - 1, pTop, 1, buryY - pTop + 1, PAL.woodInk);

      // Soil damp darkening & iron bracket collar at sill join
      rect(ctx, px0, buryY - 2, pw, 3, PAL.earthShadow);
      rect(ctx, px0, buryY - 1, pw, 1, PAL.earthInk);
      rect(ctx, px0 + 1, pTop + 1, pw - 2, 3, PAL.ironDark);
      rect(ctx, px0 + 1, pTop + 1, 3, 1, PAL.ironLit);

      // Small grounded pebbles tucked beside every pier footing
      px(ctx, px0 - 2, buryY + 1, PAL.pebDark);
      px(ctx, px0 - 1, buryY, PAL.pebLit);
      px(ctx, px0 + pw + 1, buryY, PAL.pebMid);
      px(ctx, px0 + pw + 2, buryY + 1, PAL.pebDark);
    }

    // E. Tapered east-side low skirt beam under NE deck flank (y=560..622)
    for (let y = DECK_Y0 + 2; y < TRAIL_JOIN_Y0; y++) {
      const rx = deckRightX(y);
      const sh = (fbm2(y * 0.14, 3.3) > 0.35) ? 5 : 4;
      ctx.globalAlpha = 0.26;
      rect(ctx, rx + 2, y, sh, 1, PAL.grassShadow);
      ctx.globalAlpha = 1;
      rect(ctx, rx, y, 2, 1, y % 8 === 0 ? PAL.woodDeep : PAL.woodShade);
      px(ctx, rx + 2, y, PAL.woodDeep);
    }

    // Soft flared west-edge ground shadow hugging trapezoid edge
    for (let y = DECK_Y0 + 14; y < DECK_Y1; y++) {
      const lx = deckLeftX(y);
      ctx.globalAlpha = 0.22;
      rect(ctx, lx - 3, y, 3, 1, PAL.grassShadow);
    }
    ctx.globalAlpha = 1;
  }

  // --------------------------------------------------------------------------
  // 4. 3/4 Trapezoidal Observation Deck, 3-Tread Staircase & Flagstone Fan Apron
  // --------------------------------------------------------------------------
  function drawPlankRowSpan(ctx, y0, y1, rowIdx, getLeftX, getRightX, isStep, stepLevel) {
    const pDepth = ((y0 + y1) * 0.5 - VPY) / (640 - VPY);
    const plankWorldSpan = 104;
    const staggerU = ((rowIdx * 37) % 100) / 100;

    for (let y = y0; y < y1; y++) {
      const xLeft = typeof getLeftX === 'function' ? getLeftX(y) : getLeftX;
      const xRight = typeof getRightX === 'function' ? getRightX(y) : getRightX;
      const isTopLip = (y === y0);
      const isBotSeam = (y === y1 - 1);
      const isUpperGrain = (y === y0 + 2 && (y1 - y0) >= 7);

      for (let x = xLeft; x < xRight; x++) {
        // Gentle perspective projection of staggered butt joints
        const u = isStep
          ? (x - xLeft) / 220
          : (x - VPX) / (pDepth * plankWorldSpan) + staggerU;
        const plankIdx = floor(u);
        const fu = u - plankIdx;
        const onButtJoint = !isStep && (fu < 0.013);
        const onLeftBevel = !isStep && fu >= 0.013 && fu < 0.028;

        const pHash = hash2D(plankIdx * 23 + 11, rowIdx * 41 + 7);
        const isDrift = !isStep && pHash > 0.72;
        const sunPool = (1 - smoothstep(105, 455, x)) * 0.12 + (1 - smoothstep(560, 682, y)) * 0.08;
        const dustTrack = isStep
          ? smoothstep(xLeft + 4, xRight + 1, x) * (stepLevel === 3 ? 0.50 : stepLevel * 0.10)
          : smoothstep(388, 454, x) * smoothstep(622, 680, y) * 0.20;
        const grainN = fbm2(x * 0.035 + plankIdx * 5.3, y * 0.45 + rowIdx * 3.7);
        const fineGrain = hash2D(floor(x * 0.5), y * 3 + rowIdx);

        // Calm narrowed plank tone range (~40% lower stripe contrast so NPCs pop!)
        const stepShift = -stepLevel * 0.035;
        const lum = clamp(
          0.38 + (pHash - 0.5) * 0.14 + (grainN - 0.5) * 0.14 + sunPool + stepShift
          + bayerAt(x, y) * 0.05,
          0,
          0.99
        );

        const ramp = isDrift ? DRIFT_RAMP : CEDAR_RAMP;
        const idx = min(ramp.length - 1, max(0, floor(lum * ramp.length)));
        let col = ramp[idx];

        if (isBotSeam) {
          // Soft muted mid-warm seam instead of harsh dark striping
          col = isStep ? PAL.woodMid : (isDrift ? PAL.seamDrift : PAL.seamSoft);
        } else if (onButtJoint) {
          col = PAL.jointSoft;
        } else if (isTopLip || onLeftBevel) {
          col = isStep ? PAL.woodSun : (isDrift ? PAL.lipDrift : PAL.lipSoft);
        } else if (isUpperGrain && fineGrain > 0.85) {
          col = PAL.woodDark;
        } else if (fineGrain < 0.045 && grainN < 0.40) {
          col = PAL.seamSoft;
        }

        // Red-earth dust tracked onto east deck edge & descending treads
        if (dustTrack > 0.04 && !isBotSeam && !onButtJoint) {
          const dustRoll = fbm2(x * 0.09 + 4.1, y * 0.14 + 2.9) + bayerAt(x, y) * 0.28;
          if (dustRoll < dustTrack) {
            col = dustRoll > dustTrack * 0.55 ? PAL.terraDust : PAL.terraWarm;
          }
        }

        px(ctx, x, y, col);
      }
    }

    // Subtle wood knots + muted forged iron nail heads over hidden joists
    if (!isStep && (y1 - y0) >= 6) {
      const midL = typeof getLeftX === 'function' ? getLeftX(y0) : getLeftX;
      const midR = typeof getRightX === 'function' ? getRightX(y0) : getRightX;
      for (let j = 0; j < PIER_XS.length; j++) {
        const jx = PIER_XS[j] + 5;
        if (jx <= midL + 5 || jx >= midR - 5) continue;
        px(ctx, jx, y0 + 2, PAL.woodDeep);
        if (y1 - y0 >= 8) {
          px(ctx, jx + 1, y1 - 3, PAL.woodDeep);
        }
      }
      if (rowIdx % 4 === 1) {
        const kx = round(midL + 36 + hash2D(rowIdx * 17, 53) * max(1, midR - midL - 72));
        const ky = round((y0 + y1) * 0.5);
        rect(ctx, kx, ky, 3, 2, PAL.seamSoft);
        px(ctx, kx + 1, ky, PAL.woodDark);
      }
    }
  }

  function drawFlagstoneSlab(ctx, poly, seed) {
    let minX = W;
    let maxX = 0;
    let minY = H;
    let maxY = 0;
    for (let i = 0; i < poly.length; i++) {
      if (poly[i][0] < minX) minX = poly[i][0];
      if (poly[i][0] > maxX) maxX = poly[i][0];
      if (poly[i][1] < minY) minY = poly[i][1];
      if (poly[i][1] > maxY) maxY = poly[i][1];
    }
    for (let y = floor(minY - 1); y <= round(maxY + 1); y++) {
      const stepEnd = stepBaseX(min(TRAIL_JOIN_Y1, max(TRAIL_JOIN_Y0, y))) + STEP_COUNT * STEP_TREAD_W;
      for (let x = floor(minX - 1); x <= round(maxX + 1); x++) {
        if (x < stepEnd + 2 || x > 523) continue;
        const wx = x + (fbm2(x * 0.14 + seed * 3.1, y * 0.18 + seed * 1.9) - 0.5) * 1.8;
        const wy = y + (fbm2(x * 0.14 + seed * 5.7, y * 0.18 + seed * 4.3) - 0.5) * 1.6;
        if (!pointInPoly(wx, wy, poly)) continue;
        const inR = pointInPoly(wx + 1.2, wy, poly);
        const inD = pointInPoly(wx, wy + 1.2, poly);
        const inL = pointInPoly(wx - 1.1, wy, poly);
        const inU = pointInPoly(wx, wy - 1.1, poly);
        if (!inR || !inD) {
          px(ctx, x, y, PAL.terraCrack);
        } else if (!inL || !inU) {
          px(ctx, x, y, seed % 2 === 0 ? PAL.rockLit : PAL.rockOchre);
        } else {
          const g = hash2D(x + seed * 13, y);
          px(ctx, x, y, g > 0.64 ? PAL.rockOchre : (g > 0.25 ? PAL.rockTaupe : PAL.pebMid));
        }
      }
    }
  }

  function drawThresholdApron(ctx) {
    // Broad diagonal Bayer-dithered dust & gravel fan strictly east of Step 3 lip
    // (stops at x=524, well clear of shifted fieldPack [540, 682] left edge ~527!)
    for (let y = 626; y <= 698; y++) {
      const startX = stepBaseX(min(TRAIL_JOIN_Y1, max(TRAIL_JOIN_Y0, y))) + STEP_COUNT * STEP_TREAD_W;
      for (let x = startX; x <= 524; x++) {
        const d = (x - startX) / max(1, 524 - startX);
        const n = fbm2(x * 0.09 + 1.9, y * 0.12 + 5.1);
        const edgeFade = smoothstep(626, 636, y) * (1 - smoothstep(688, 698, y));
        if ((1 - d) * edgeFade + (n - 0.5) * 0.46 + bayerAt(x, y) * 0.28 > 0.56) {
          px(ctx, x, y, n > 0.58 ? PAL.terraDust : (n > 0.36 ? PAL.terraWarm : PAL.terraLit));
        }
      }
    }

    // Staggered irregular fan of 6 flat polygonal flagstones (x=502..522, >=2px east of Step 3!)
    const slabs = [
      [[502, 632], [512, 631], [514, 637], [505, 639], [501, 636]],
      [[509, 642], [520, 641], [522, 647], [512, 650], [506, 646]],
      [[504, 653], [514, 652], [516, 659], [505, 661], [503, 657]],
      [[511, 662], [520, 661], [522, 667], [514, 670], [509, 666]],
      [[506, 672], [515, 671], [517, 677], [508, 679], [505, 675]],
      [[510, 683], [520, 682], [522, 688], [512, 690], [508, 686]]
    ];
    for (let s = 0; s < slabs.length; s++) {
      drawFlagstoneSlab(ctx, slabs[s], s + 11);
    }

    // Feathered gravel scatter strictly east of Step 3 lip & west of fieldPack (<=524)
    for (let i = 0; i < 18; i++) {
      const gy = round(630 + hash2D(i * 23 + 7, 41) * 64);
      const minGx = stepBaseX(min(TRAIL_JOIN_Y1, max(TRAIL_JOIN_Y0, gy))) + STEP_COUNT * STEP_TREAD_W + 2;
      const gx = round(minGx + hash2D(i * 17 + 3, 29) * max(1, 524 - minGx));
      px(ctx, gx, gy, i % 2 === 0 ? PAL.pebLit : PAL.pebDark);
    }
  }

  function drawSafariDeck(ctx) {
    // 1. Main deck planks in genuine 3/4 trapezoid perspective (west 105->92, east 455->460)
    for (let r = 0; r < PLANK_YS.length - 1; r++) {
      const y0 = PLANK_YS[r];
      const y1 = PLANK_YS[r + 1];
      const overlapsTrail = y1 > TRAIL_JOIN_Y0 && y0 < TRAIL_JOIN_Y1;

      if (!overlapsTrail) {
        drawPlankRowSpan(ctx, y0, y1, r, deckLeftX, deckRightX, false, 0);
      } else if (y0 < TRAIL_JOIN_Y0) {
        drawPlankRowSpan(ctx, y0, TRAIL_JOIN_Y0, r, deckLeftX, deckRightX, false, 0);
        drawPlankRowSpan(ctx, TRAIL_JOIN_Y0, y1, r, deckLeftX, stepBaseX, false, 0);
      } else {
        drawPlankRowSpan(ctx, y0, y1, r, deckLeftX, stepBaseX, false, 0);
      }
    }

    // Crisp weathered north sill lip flush at y=560 & tapered sunlit west rim bevel
    rect(ctx, DECK_X0, DECK_Y0, DECK_X1 - DECK_X0, 1, PAL.woodBevel);
    rect(ctx, DECK_X0, DECK_Y0 + 1, DECK_X1 - DECK_X0, 1, PAL.seamSoft);
    for (let y = DECK_Y0; y < DECK_Y1; y++) {
      const lx = deckLeftX(y);
      rect(ctx, lx, y, 2, 1, PAL.woodBright);
    }

    // Low-profile 2-3px south deck toe-curb with beveled sunlit top (y=684..686, MINOR #12)
    const frontL = deckLeftX(DECK_Y1);
    const frontR = stepBaseX(DECK_Y1);
    rect(ctx, frontL, DECK_Y1 - 3, frontR - frontL + 1, 1, PAL.woodBevel);
    rect(ctx, frontL, DECK_Y1 - 2, frontR - frontL + 1, 1, PAL.woodMid);
    rect(ctx, frontL, DECK_Y1 - 1, frontR - frontL + 1, 1, PAL.seamSoft);

    // ------------------------------------------------------------------
    // East-Projecting 3-Tread Wide Staircase (x=454..502, y=622..695)
    // NE newel (453, 622) anchors solidly on deck landing (zero tread below!).
    // ------------------------------------------------------------------
    const groundY = PIER_BASE_Y + 1;

    // South-side solid sloped timber stringer carriage beneath the 3 wide treads
    for (let s = 0; s < STEP_COUNT; s++) {
      const sx0 = stepBaseX(TRAIL_JOIN_Y1) + s * STEP_TREAD_W;
      const treadBotY = TRAIL_JOIN_Y1 + (s + 1) * 3;
      const riserH = max(2, groundY - treadBotY + 1);
      rect(ctx, sx0, treadBotY, STEP_TREAD_W + 1, riserH, PAL.woodShade);
      // Crisp sunlit front step riser face below tread lip
      rect(ctx, sx0, treadBotY, STEP_TREAD_W, 1, PAL.woodWarm);
      rect(ctx, sx0, treadBotY + 1, STEP_TREAD_W, 1, PAL.woodDark);
      rect(ctx, sx0, groundY, STEP_TREAD_W + 1, 2, PAL.earthShadow);
      rect(ctx, sx0, groundY + 1, STEP_TREAD_W + 1, 1, PAL.earthInk);
      px(ctx, sx0 + 4, treadBotY + 2, PAL.ironDark);
    }

    // Flush north side stringer descending gently east from (453, 622) newel base
    for (let s = 0; s < STEP_COUNT; s++) {
      const sx0 = STEP_SPLIT_X + s * STEP_TREAD_W;
      const nyTop = TRAIL_JOIN_Y0 - 1 + s * 2;
      rect(ctx, sx0, nyTop - 2, STEP_TREAD_W + 1, 3, PAL.woodShade);
      rect(ctx, sx0, nyTop - 2, STEP_TREAD_W + 1, 1, PAL.woodSun);
      px(ctx, sx0 + STEP_TREAD_W, nyTop, PAL.woodDeep);
    }

    // Render 3 wide lower-profile stepped treads (soft seams, no shutter stripes!)
    for (let s = 0; s < STEP_COUNT; s++) {
      const yShiftN = s * 2;
      const yShiftS = (s + 1) * 3;
      const topEdge = TRAIL_JOIN_Y0 + yShiftN;
      const botEdge = TRAIL_JOIN_Y1 + yShiftS;
      const stepL = (y) => stepBaseX(min(TRAIL_JOIN_Y1, max(TRAIL_JOIN_Y0, y))) + s * STEP_TREAD_W;
      const stepR = (y) => stepL(y) + STEP_TREAD_W;

      for (let r = 8; r < PLANK_YS.length - 1; r++) {
        const y0 = max(topEdge, PLANK_YS[r] + yShiftN);
        const y1 = min(botEdge, PLANK_YS[r + 1] + yShiftN);
        if (y1 <= y0) continue;
        drawPlankRowSpan(ctx, y0, y1, r, stepL, stepR, true, s + 1);
      }
      drawPlankRowSpan(ctx, max(topEdge, PLANK_YS[PLANK_YS.length - 1] + yShiftN), botEdge, PLANK_YS.length - 2, stepL, stepR, true, s + 1);

      // Subtle 1px sunlit nose on west lip & soft 1px riser groove on east drop (no ink bars!)
      for (let y = topEdge; y < botEdge; y++) {
        const xl = stepL(y);
        const xr = stepR(y);
        px(ctx, xl, y, s === 0 ? PAL.woodBevel : PAL.woodSun);
        px(ctx, xr - 1, y, PAL.woodShade);
      }
      // Crisp 2px horizontal south front lip on each wide tread
      rect(ctx, stepL(botEdge) + 1, botEdge - 2, STEP_TREAD_W - 2, 1, PAL.woodBright);
      rect(ctx, stepL(botEdge), botEdge - 1, STEP_TREAD_W, 1, PAL.woodShade);
    }

    // Staggered fan of 6 flat polygonal flagstones & gravel apron (west of fieldPack x=532!)
    drawThresholdApron(ctx);
  }

  // --------------------------------------------------------------------------
  // 5. Complete Rustic Timber Overlook Safety Railing
  //    west: x=105, y=542..684 | north: x=105..453, y=542..560
  //    east flank: x=453, y=560..622 (anchors cleanly at stair newel post!)
  //    stair opening y=622..686 stays 100% OPEN!
  // --------------------------------------------------------------------------
  function drawRailShadowBand(ctx, pts, alpha) {
    fillPoly(ctx, pts, PAL.railCast, alpha);
  }

  function drawLogPost(ctx, cx, baseY, w, h, isCorner) {
    const x0 = round(cx - w * 0.5);
    const y0 = baseY - h;

    // Grounded collar bracket seated flush onto deck planks
    rect(ctx, x0 - 1, baseY - 2, w + 2, 3, PAL.ironDark);
    rect(ctx, x0 - 1, baseY - 2, 3, 1, PAL.ironLit);

    // Main weathered square/chamfered post shaft
    rect(ctx, x0, y0 + 1, w, h - 2, PAL.woodMid);
    rect(ctx, x0, y0 + 1, max(2, floor(w * 0.32)), h - 2, PAL.woodBright);
    rect(ctx, x0, y0 + 1, 1, h - 2, PAL.woodRim);
    rect(ctx, x0 + w - max(2, floor(w * 0.28)), y0 + 1, max(2, floor(w * 0.28)), h - 2, PAL.woodShade);
    rect(ctx, x0 + w - 1, y0 + 1, 1, h - 2, PAL.woodInk);

    // Subtle weathered vertical woodgrain crack
    rect(ctx, x0 + floor(w * 0.52), y0 + 5, 1, max(4, h - 10), PAL.woodDeep);

    // Chamfered weather-cap saddle top
    rect(ctx, x0 + 1, y0, w - 2, 2, PAL.woodBevel);
    rect(ctx, x0 + 1, y0, max(2, floor(w * 0.45)), 1, PAL.woodDawn);
    rect(ctx, x0 + w - 2, y0 + 1, 1, 1, PAL.woodShade);

    if (isCorner) {
      // Notched mortise collar strap securing corner post & rail joint
      rect(ctx, x0 - 1, y0 + 5, w + 2, 2, PAL.ropeMid);
      rect(ctx, x0 - 1, y0 + 5, 3, 1, PAL.ropeLit);
      rect(ctx, x0 + w - 1, y0 + 6, 2, 1, PAL.ropeDark);
      px(ctx, x0 + floor(w * 0.5), y0 + 3, PAL.woodInk);
    }
  }

  function drawSlopedLogRail(ctx, x0, y0, x1, y1, radius) {
    const adx = abs(round(x1 - x0));
    const ady = abs(round(y1 - y0));
    const verticalRun = ady > adx;
    const steps = max(1, max(adx, ady));
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      const rx = round(x0 + (x1 - x0) * t);
      const ry = round(y0 + (y1 - y0) * t);
      const knot = (s % 29 === 14) || (s % 47 === 31);
      if (verticalRun) {
        // Cylindrical cross-section across X for north-south side rails
        px(ctx, rx + radius, ry, PAL.woodInk);
        for (let d = -radius + 1; d < radius; d++) {
          let col = PAL.woodWarm;
          if (d <= -radius + 1) col = PAL.woodDawn;
          else if (d === -radius + 2) col = PAL.woodBevel;
          else if (d >= radius - 1) col = PAL.woodDeep;
          else if (knot && d === 0) col = PAL.woodInk;
          else if (hash2D(rx + d, ry) > 0.84) col = PAL.woodShade;
          px(ctx, rx + d, ry, col);
        }
        px(ctx, rx - radius, ry, PAL.woodRim);
      } else {
        // Cylindrical cross-section across Y for east-west north rail
        rect(ctx, rx, ry + radius, 1, 1, PAL.woodInk);
        for (let d = -radius + 1; d < radius; d++) {
          let col = PAL.woodWarm;
          if (d <= -radius + 1) col = PAL.woodDawn;
          else if (d === -radius + 2) col = PAL.woodBevel;
          else if (d >= radius - 1) col = PAL.woodDeep;
          else if (knot && d === 0) col = PAL.woodInk;
          else if (hash2D(rx, ry + d) > 0.84) col = PAL.woodShade;
          px(ctx, rx, ry + d, col);
        }
        px(ctx, rx, ry - radius, PAL.woodRim);
      }
    }
  }

  function drawDeckRailing(ctx) {
    const northPostsX = [105, 163, 222, 280, 338, 396, 453];
    // Flared trapezoid west posts following deckLeftX (105@560 -> 93@682)
    const westPosts = [
      [105, 560, 9, 22, true],
      [102, 594, 9, 24, false],
      [98, 634, 10, 26, false],
      [93, 682, 11, 29, true]
    ];
    // East flank posts tracking flared deckRightX taper (455@560 -> 457@622)
    const eastPosts = [
      [453, 560, 9, 21, true],
      [454, 591, 8, 22, false],
      [455, 622, 10, 25, true]
    ];

    // Step 1: Cast morning shadows onto deck planks & NE ground FIRST (WNW sun!)
    drawRailShadowBand(ctx, [[111, 567], [454, 567], [454, 570], [111, 570]], 0.22);
    drawRailShadowBand(ctx, [[113, 575], [454, 575], [454, 578], [113, 578]], 0.18);
    for (let i = 0; i < northPostsX.length; i++) {
      const px0 = northPostsX[i];
      const maxSh = min(DECK_X1 - 1, px0 + 18);
      drawRailShadowBand(ctx, [
        [px0 + 2, 561],
        [min(DECK_X1 - 1, px0 + 7), 561],
        [maxSh, 578],
        [min(DECK_X1 - 1, px0 + 13), 578]
      ], 0.25);
    }
    // East flank rail morning shadow falling softly east onto savanna earth
    drawRailShadowBand(ctx, [[457, 564], [470, 574], [471, 622], [459, 620]], 0.18);
    // Angled twin west rail shadows following tapered west trapezoid edge
    drawRailShadowBand(ctx, [[122, 566], [127, 566], [118, 682], [112, 682]], 0.20);
    drawRailShadowBand(ctx, [[112, 568], [116, 568], [107, 682], [102, 682]], 0.22);
    for (let i = 0; i < westPosts.length; i++) {
      const wp = westPosts[i];
      const shLen = 14 + i * 3;
      const shDrop = 7 + i * 2;
      drawRailShadowBand(ctx, [
        [wp[0] + 4, wp[1] - 1],
        [wp[0] + 4 + shLen, wp[1] + shDrop],
        [wp[0] + 4 + shLen, min(DECK_Y1 - 2, wp[1] + shDrop + 5)],
        [wp[0] + 4, wp[1] + 2]
      ], 0.22);
    }

    // Step 2: North safety railing running continuously from NW (105) -> NE corner post (453)
    drawSlopedLogRail(ctx, 101, 544, 456, 544, 2);
    drawSlopedLogRail(ctx, 102, 552, 455, 552, 2);

    for (let i = 0; i < northPostsX.length; i++) {
      const isEnd = (i === 0 || i === northPostsX.length - 1);
      drawLogPost(ctx, northPostsX[i], 560, isEnd ? 9 : 8, isEnd ? 21 : 20, isEnd);
      px(ctx, northPostsX[i], 544, PAL.ironDark);
      px(ctx, northPostsX[i], 552, PAL.ironDark);
    }

    // Step 3: 3/4 oblique east flank railing tracking flared taper (453@560 -> 455@622)
    // Draw posts slightly behind outer rail bevel so grass & light peek between rails
    for (let i = 1; i < eastPosts.length; i++) {
      const ep = eastPosts[i];
      drawLogPost(ctx, ep[0], ep[1], ep[2], ep[3], ep[4]);
    }
    // Lower rail tucked inward-left (-2px) & lower; upper rail outward-right (+2px) & higher
    drawSlopedLogRail(ctx, 451, 553, 453, 612, 1);
    drawSlopedLogRail(ctx, 455, 543, 457, 600, 2);
    // Clean south cap end on stair-opening newel post saddle
    rect(ctx, 455, 599, 5, 3, PAL.woodSun);
    rect(ctx, 456, 600, 3, 2, PAL.woodDeep);

    // Step 4: 3/4 oblique west railing following tapered edge (105@560 -> 93@682)
    // Draw posts first so outer upper rail sits cleanly forward with 4px air gap to lower rail
    for (let i = 1; i < westPosts.length; i++) {
      const wp = westPosts[i];
      drawLogPost(ctx, wp[0], wp[1], wp[2], wp[3], wp[4]);
    }
    // Lower rail shifted inward-right (+2px) & lower; upper rail outward-left (-2px) & higher
    drawSlopedLogRail(ctx, 107, 553, 95, 669, 1);
    drawSlopedLogRail(ctx, 103, 543, 91, 656, 2);
    rect(ctx, 89, 655, 5, 3, PAL.woodSun);
    rect(ctx, 90, 656, 3, 2, PAL.woodDeep);
    // Flush iron bracket anchored squarely onto flared corner deckLeftX(686)=92
    rect(ctx, 92, 681, 8, 4, PAL.ironDark);
    rect(ctx, 92, 681, 3, 1, PAL.ironLit);
  }

  // --------------------------------------------------------------------------
  // 6. Multi-Faceted Granite Kopje Boulders (No Eggs, No Sawtooth Triangles!)
  // --------------------------------------------------------------------------
  function drawKopjeLichenPatch(ctx, cx, cy, r, isRust, seed) {
    const ir = max(1, round(r));
    const dark = isRust ? PAL.lichenRustDark : PAL.lichenSageDark;
    const mid = isRust ? PAL.lichenRustMid : PAL.lichenSageMid;
    const lit = isRust ? PAL.lichenRustLit : PAL.lichenSageLit;
    for (let dy = -ir; dy <= ir; dy++) {
      for (let dx = -ir - 1; dx <= ir + 1; dx++) {
        const dist = (dx * dx) / ((ir + 1) * (ir + 1)) + (dy * dy) / (ir * ir);
        const n = hash2D(cx + dx + seed * 7, cy + dy + seed * 13);
        if (dist + (n - 0.5) * 0.65 > 0.72) continue;
        const c = (dx < 0 && dy <= 0) ? lit : (n > 0.38 ? mid : dark);
        px(ctx, cx + dx, cy + dy, c);
      }
    }
  }

  function drawKopjeBoulder(ctx, outerPoly, facets, cracks, lichens, seed) {
    let minX = W;
    let maxX = 0;
    let minY = H;
    let maxY = 0;
    for (let i = 0; i < outerPoly.length; i++) {
      if (outerPoly[i][0] < minX) minX = outerPoly[i][0];
      if (outerPoly[i][0] > maxX) maxX = outerPoly[i][0];
      if (outerPoly[i][1] < minY) minY = outerPoly[i][1];
      if (outerPoly[i][1] > maxY) maxY = outerPoly[i][1];
    }

    // Step 1: Soft grounded cast shadow displaced lower-right onto soil
    for (let y = max(0, round(minY + 12)); y <= min(H - 1, round(maxY + 6)); y++) {
      for (let x = max(0, round(minX + 4)); x <= min(W - 1, round(maxX + 12)); x++) {
        const sx = x - 8;
        const sy = y - 4;
        if (pointInPoly(sx, sy, outerPoly)) {
          if (bayerAt(x, y) > -0.22) {
            ctx.globalAlpha = 0.42;
            px(ctx, x, y, PAL.rockInk);
          }
        }
      }
    }
    ctx.globalAlpha = 1;

    // Step 2: Faceted fbm2-warped scanline stone render with Bayer dithering
    const x0 = max(0, floor(minX - 3));
    const x1 = min(W - 1, round(maxX + 3));
    const y0 = max(0, floor(minY - 3));
    const y1 = min(H - 1, round(maxY + 3));

    for (let y = y0; y <= y1; y++) {
      for (let x = x0; x <= x1; x++) {
        // Gentle fbm2 rock-chip edge warp (breaks ruler-straight polygon edges!)
        const wx = x + (fbm2(x * 0.08 + seed * 3.1, y * 0.08 + seed * 1.7) - 0.5) * 3.4;
        const wy = y + (fbm2(x * 0.08 + seed * 5.9, y * 0.08 + seed * 4.3) - 0.5) * 3.4;
        if (!pointInPoly(wx, wy, outerPoly)) continue;

        // Check crisp dark outline along bottom/right rim of rock
        const inRight = pointInPoly(wx + 1.5, wy, outerPoly);
        const inDown = pointInPoly(wx, wy + 1.5, outerPoly);
        const inLeft = pointInPoly(wx - 1.4, wy, outerPoly);
        const inUp = pointInPoly(wx, wy - 1.4, outerPoly);

        // Select internal planar granite facet
        let baseLight = 0.44;
        for (let f = 0; f < facets.length; f++) {
          if (pointInPoly(wx, wy, facets[f].poly)) {
            baseLight = facets[f].light;
            break;
          }
        }

        // Coarse mineral crystal grain + subtle west-to-east directional slope
        const nx = (x - minX) / max(1, maxX - minX);
        const ny = (y - minY) / max(1, maxY - minY);
        const crystal = (fbm2(x * 0.075 + seed * 2.3, y * 0.09 + seed * 6.7) - 0.5) * 0.24;
        const fine = (hash2D(x + seed * 11, y) - 0.5) * 0.06;
        const dirBias = (0.5 - nx) * 0.14 + (0.45 - ny) * 0.12;
        const lum = clamp(baseLight + crystal + fine + dirBias + bayerAt(x, y) * 0.09, 0, 0.99);

        let col;
        if (!inRight && !inDown) {
          col = PAL.rockInk;
        } else if (!inLeft || !inUp) {
          // Sunlit WNW ridge bevel highlight
          col = baseLight > 0.56 ? PAL.rockRim : (baseLight > 0.36 ? PAL.rockSun : PAL.rockTaupe);
        } else {
          const ri = min(GRANITE_RAMP.length - 1, max(0, floor(lum * GRANITE_RAMP.length)));
          col = GRANITE_RAMP[ri];
        }
        px(ctx, x, y, col);
      }
    }

    // Step 3: Deep fractured angular crevice seams inside granite planes
    for (let c = 0; c < cracks.length; c++) {
      const cr = cracks[c];
      drawLine1px(ctx, cr[0], cr[1], cr[2], cr[3], PAL.rockInk);
      if (cr[4]) {
        drawLine1px(ctx, cr[0] - 1, cr[1] - 1, cr[2] - 1, cr[3] - 1, PAL.rockSun);
      } else {
        drawLine1px(ctx, cr[0] + 1, cr[1] + 1, cr[2] + 1, cr[3] + 1, PAL.rockShade0);
      }
    }

    // Step 4: Organic East African crustose orange-rust & chartreuse lichen specks
    for (let l = 0; l < lichens.length; l++) {
      const li = lichens[l];
      drawKopjeLichenPatch(ctx, li[0], li[1], li[2], li[3], seed + l);
    }
  }

  function drawKopjeBoulders(ctx) {
    // ------------------------------------------------------------------
    // Bottom-Left Granite Kopje Outcrop (x=0..115, y=652..720)
    // ------------------------------------------------------------------
    // Hero tilted flat-top anchor boulder hugging bottom-left frame
    drawKopjeBoulder(
      ctx,
      [[-8, 656], [28, 652], [58, 666], [68, 694], [60, 724], [-8, 724]],
      [
        { poly: [[-8, 656], [28, 652], [52, 668], [20, 678], [-8, 674]], light: 0.78 },
        { poly: [[-8, 674], [20, 678], [32, 724], [-8, 724]], light: 0.52 },
        { poly: [[20, 678], [52, 668], [68, 694], [60, 724], [32, 724]], light: 0.24 }
      ],
      [
        [20, 678, 52, 668, true],
        [20, 678, 30, 718, false],
        [28, 652, 20, 678, true],
        [40, 686, 56, 704, false]
      ],
      [
        [10, 668, 3, true],
        [34, 662, 2, false],
        [44, 696, 3, false],
        [14, 698, 2, true]
      ],
      11
    );

    // Companion stepped granite block wedged cleanly against lower-left grass
    drawKopjeBoulder(
      ctx,
      [[42, 684], [74, 678], [96, 692], [104, 724], [38, 724]],
      [
        { poly: [[42, 684], [74, 678], [82, 694], [52, 698]], light: 0.72 },
        { poly: [[42, 684], [52, 698], [54, 724], [38, 724]], light: 0.46 },
        { poly: [[52, 698], [82, 694], [96, 692], [104, 724], [54, 724]], light: 0.22 }
      ],
      [
        [52, 698, 82, 694, true],
        [52, 698, 54, 722, false]
      ],
      [
        [62, 688, 2, true],
        [80, 708, 2, false]
      ],
      23
    );

    // Low chipped flat spall stone resting south-west of corner pier
    drawKopjeBoulder(
      ctx,
      [[84, 704], [106, 699], [116, 712], [112, 722], [80, 722]],
      [
        { poly: [[84, 704], [106, 699], [104, 712], [82, 712]], light: 0.68 },
        { poly: [[82, 712], [104, 712], [116, 712], [112, 722], [80, 722]], light: 0.28 }
      ],
      [[84, 712, 106, 710, true]],
      [[94, 706, 2, false]],
      37
    );

    // ------------------------------------------------------------------
    // Calm Asymmetric Low Granite Stones (bottom margin only — open center!)
    // ------------------------------------------------------------------
    drawKopjeBoulder(
      ctx,
      [[516, 708], [538, 704], [548, 714], [544, 722], [514, 722]],
      [
        { poly: [[516, 708], [538, 704], [534, 714], [514, 714]], light: 0.64 },
        { poly: [[514, 714], [534, 714], [548, 714], [544, 722], [514, 722]], light: 0.28 }
      ],
      [[518, 714, 536, 712, true]],
      [[526, 708, 1, true]],
      49
    );

    drawKopjeBoulder(
      ctx,
      [[876, 708], [902, 703], [916, 714], [910, 722], [872, 722]],
      [
        { poly: [[876, 708], [902, 703], [898, 714], [874, 715]], light: 0.66 },
        { poly: [[874, 715], [898, 714], [916, 714], [910, 722], [872, 722]], light: 0.26 }
      ],
      [[876, 714, 898, 713, true]],
      [[888, 709, 2, false]],
      57
    );

    // ------------------------------------------------------------------
    // Bottom-Right Granite Kopje Outcrop (shifted +20px E, +8px S so curved
    // east trail visibly bends around the sunlit kopje shoulder!)
    // ------------------------------------------------------------------
    // Hero right-edge split inselberg granite shelf
    drawKopjeBoulder(
      ctx,
      [[1196, 680], [1228, 654], [1272, 648], [1296, 658], [1296, 724], [1188, 724]],
      [
        { poly: [[1196, 680], [1228, 654], [1272, 648], [1258, 680], [1216, 690]], light: 0.80 },
        { poly: [[1196, 680], [1216, 690], [1226, 724], [1188, 724]], light: 0.56 },
        { poly: [[1216, 690], [1258, 680], [1272, 648], [1296, 658], [1296, 724], [1226, 724]], light: 0.22 }
      ],
      [
        [1216, 690, 1258, 680, true],
        [1258, 680, 1272, 648, true],
        [1216, 690, 1228, 720, false],
        [1258, 680, 1276, 718, false],
        [1236, 702, 1264, 696, false]
      ],
      [
        [1234, 666, 3, true],
        [1252, 660, 2, false],
        [1208, 700, 2, true],
        [1266, 698, 3, false]
      ],
      71
    );

    // Secondary angular slab wedged along the west shoulder of right kopje
    drawKopjeBoulder(
      ctx,
      [[1144, 702], [1176, 688], [1214, 698], [1218, 724], [1138, 724]],
      [
        { poly: [[1144, 702], [1176, 688], [1194, 704], [1162, 710]], light: 0.74 },
        { poly: [[1144, 702], [1162, 710], [1166, 724], [1138, 724]], light: 0.48 },
        { poly: [[1162, 710], [1194, 704], [1214, 698], [1218, 724], [1166, 724]], light: 0.24 }
      ],
      [
        [1162, 710, 1194, 704, true],
        [1162, 710, 1166, 722, false]
      ],
      [
        [1172, 698, 2, true],
        [1192, 714, 2, false]
      ],
      83
    );

    // Low foreground lichen boulder framing right bottom edge
    drawKopjeBoulder(
      ctx,
      [[1214, 706], [1248, 699], [1278, 708], [1282, 724], [1208, 724]],
      [
        { poly: [[1214, 706], [1248, 699], [1254, 712], [1220, 714]], light: 0.70 },
        { poly: [[1220, 714], [1254, 712], [1278, 708], [1282, 724], [1208, 724]], light: 0.26 }
      ],
      [[1220, 714, 1254, 712, true]],
      [
        [1236, 706, 2, false],
        [1264, 716, 2, true]
      ],
      97
    );
  }

  // --------------------------------------------------------------------------
  // 7. Layered Golden Savanna Tallgrass, Wheat Heads, Aloe & Red-Hot Pokers
  // --------------------------------------------------------------------------
  function drawWheatHead(ctx, x, y, lean, lit) {
    const dir = lean >= 0 ? 1 : -1;
    const cMain = lit ? PAL.grassDawn : PAL.grassLit;
    const cDark = lit ? PAL.grassGold : PAL.grassAmber;
    for (let k = 0; k < 4; k++) {
      const sx = x + dir * k;
      const sy = y + round(k * 0.8);
      px(ctx, sx, sy, cDark);
      px(ctx, sx, sy - 1, cMain);
      if (k === 1 || k === 2) px(ctx, sx + dir, sy, cMain);
    }
  }

  function drawGrassClump(ctx, cx, baseY, count, minH, maxH, hasWheat, seed) {
    // Tiny grounded turf contact shadow beneath clump root
    rect(ctx, cx - 5, baseY - 1, 10, 2, PAL.grassInk);
    rect(ctx, cx - 3, baseY, 7, 1, PAL.grassShadow);

    for (let i = 0; i < count; i++) {
      const r1 = hash2D(i * 19 + seed * 7, seed * 13 + 3);
      const r2 = hash2D(i * 31 + seed * 5, seed * 29 + 11);
      const r3 = hash2D(i * 13 + seed * 17, seed * 7 + 23);

      const ox = round((r1 - 0.5) * 14);
      const h = round(minH + r2 * (maxH - minH));
      // Gentle savanna morning breeze lean slightly eastward
      const lean = round((r1 - 0.34) * h * 0.68 + 2.5);
      const tipX = cx + ox + lean;
      const tipY = baseY - h;
      const ctrlX = cx + ox + round(lean * 0.28);
      const ctrlY = baseY - round(h * 0.58);

      // Depth layered tones: dark bronze-olive back, golden-amber mid, dawn-lit front
      const layer = r3;
      let colBase = PAL.grassShadow;
      let colTip = PAL.grassGold;
      if (layer < 0.28) {
        colBase = PAL.sageDark;
        colTip = PAL.sageLit;
      } else if (layer < 0.58) {
        colBase = PAL.grassDark;
        colTip = PAL.grassBright;
      } else if (layer < 0.82) {
        colBase = PAL.grassMid;
        colTip = PAL.grassLit;
      } else {
        colBase = PAL.grassAmber;
        colTip = PAL.grassDawn;
      }

      drawQuadCurve(ctx, cx + ox, baseY, ctrlX, ctrlY, tipX, tipY, colBase, h > 26 ? 2 : 1, 9);
      // Sunlit upper segment kissing morning dawn light
      const midX = (cx + ox + ctrlX * 2 + tipX) * 0.25;
      const midY = (baseY + ctrlY * 2 + tipY) * 0.25;
      drawQuadCurve(ctx, midX, midY, (midX + tipX) * 0.5, (midY + tipY) * 0.5 - 1, tipX, tipY, colTip, 1, 5);

      if (hasWheat && i % 3 === 0 && h >= 22) {
        drawWheatHead(ctx, tipX, tipY, lean, layer > 0.55);
      }
    }
  }

  function drawAloeBlade(ctx, x0, y0, tipX, tipY, halfBase, isFront) {
    const cx = (x0 + tipX) * 0.5 + (tipX > x0 ? -2 : 2);
    const cy = (y0 + tipY) * 0.5 - 6;
    const colShade = isFront ? PAL.aloeDark : PAL.aloeDeep;
    const colMid = isFront ? PAL.aloeMid : PAL.aloeDark;
    const colLit = isFront ? PAL.aloeLit : PAL.aloeMid;
    const colEdge = isFront ? PAL.aloePale : PAL.aloeLit;

    const steps = 16;
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      const mt = 1 - t;
      const bx = mt * mt * x0 + 2 * mt * t * cx + t * t * tipX;
      const by = mt * mt * y0 + 2 * mt * t * cy + t * t * tipY;
      const hw = max(0, round(halfBase * (1 - t)));
      if (hw === 0) {
        px(ctx, bx, by, PAL.aloeTip);
        continue;
      }
      for (let d = -hw; d <= hw; d++) {
        let c = colMid;
        if (d <= -hw) c = colEdge;
        else if (d < 0) c = colLit;
        else if (d >= hw) c = PAL.aloeInk;
        else if (d > 0) c = colShade;
        px(ctx, bx + d, by, c);
      }
      // Signature serrated pale marginal aloe teeth
      if (isFront && s % 4 === 2 && hw >= 1) {
        px(ctx, bx - hw - 1, by, PAL.aloeTip);
        px(ctx, bx + hw + 1, by, PAL.aloePale);
      }
    }
  }

  function drawAloeRosette(ctx, cx, baseY, scale) {
    const s = scale || 1;
    // Shadow anchor sitting squarely in rock crevice
    rect(ctx, cx - round(8 * s), baseY - 1, round(16 * s), 3, PAL.aloeInk);

    // Back darker spiky fleshy blades
    drawAloeBlade(ctx, cx - 3, baseY, cx - round(22 * s), baseY - round(19 * s), max(2, round(4 * s)), false);
    drawAloeBlade(ctx, cx + 3, baseY, cx + round(23 * s), baseY - round(17 * s), max(2, round(4 * s)), false);
    drawAloeBlade(ctx, cx - 1, baseY, cx - round(8 * s), baseY - round(30 * s), max(2, round(4 * s)), false);
    drawAloeBlade(ctx, cx + 1, baseY, cx + round(10 * s), baseY - round(29 * s), max(2, round(4 * s)), false);

    // Front sunlit grey-green succulent blades
    drawAloeBlade(ctx, cx - 2, baseY + 1, cx - round(16 * s), baseY - round(10 * s), max(2, round(3.5 * s)), true);
    drawAloeBlade(ctx, cx + 2, baseY + 1, cx + round(18 * s), baseY - round(9 * s), max(2, round(3.5 * s)), true);
    drawAloeBlade(ctx, cx, baseY, cx - round(2 * s), baseY - round(25 * s), max(2, round(3.8 * s)), true);
    drawAloeBlade(ctx, cx + 1, baseY + 1, cx + round(7 * s), baseY - round(18 * s), max(2, round(3.0 * s)), true);
  }

  function drawRedHotPoker(ctx, baseX, baseY, stalkH, lean) {
    const tipX = baseX + lean;
    const tipY = baseY - stalkH;
    const ctrlX = baseX + round(lean * 0.35);
    const ctrlY = baseY - round(stalkH * 0.55);

    // Slender curved olive stalk
    drawQuadCurve(ctx, baseX, baseY, ctrlX, ctrlY, tipX, tipY + 4, PAL.stemDark, 2, 10);
    drawQuadCurve(ctx, baseX, baseY, ctrlX, ctrlY, tipX, tipY + 4, PAL.stemLit, 1, 10);

    // Tubular torch-like flower head: gold base -> tangerine -> crimson-scarlet tip
    const headH = 14;
    for (let dy = 0; dy < headH; dy++) {
      const t = dy / (headH - 1); // 0 = base (gold), 1 = top tip (crimson)
      const hw = t < 0.25 ? 2 : (t < 0.72 ? 3 : (t < 0.90 ? 2 : 1));
      const fy = tipY + 8 - dy;
      const fx = tipX + round((1 - t) * (lean >= 0 ? -1 : 1) * 0.5);

      let cDark = PAL.pokerAmber;
      let cMid = PAL.pokerGold;
      let cLit = PAL.grassDawn;
      if (t >= 0.78) {
        cDark = PAL.pokerDeep;
        cMid = PAL.pokerCrimson;
        cLit = PAL.pokerScarlet;
      } else if (t >= 0.48) {
        cDark = PAL.pokerCrimson;
        cMid = PAL.pokerScarlet;
        cLit = PAL.pokerTangerine;
      } else if (t >= 0.24) {
        cDark = PAL.pokerOrange;
        cMid = PAL.pokerTangerine;
        cLit = PAL.pokerGold;
      }

      for (let dx = -hw; dx <= hw; dx++) {
        // Staggered organic drooping tubular florets
        if (abs(dx) === hw && (dy % 2 === 1)) continue;
        const c = dx < 0 ? cLit : (dx === hw ? cDark : cMid);
        px(ctx, fx + dx, fy, c);
      }
    }
    px(ctx, tipX, tipY - 6, PAL.pokerDeep);
  }

  function drawBackCornerFlora(ctx) {
    // 1. Back golden tallgrass & wheat clusters emerging from behind kopje shelves
    drawGrassClump(ctx, 18, 668, 12, 22, 46, true, 3);
    drawGrassClump(ctx, 48, 668, 10, 18, 38, true, 7);
    drawGrassClump(ctx, 84, 676, 11, 16, 36, true, 13);
    drawGrassClump(ctx, 96, 620, 7, 12, 24, false, 19);

    drawGrassClump(ctx, 1166, 692, 10, 16, 30, true, 23);
    drawGrassClump(ctx, 1198, 676, 12, 20, 42, true, 29);
    drawGrassClump(ctx, 1240, 658, 12, 22, 46, true, 31);
    drawGrassClump(ctx, 1268, 660, 14, 24, 50, true, 37);

    // 2. Crimson-tipped red-hot poker (Kniphofia) stalks rising behind rock faces
    drawRedHotPoker(ctx, 14, 670, 46, 5);
    drawRedHotPoker(ctx, 26, 674, 54, 8);
    drawRedHotPoker(ctx, 42, 674, 40, 4);
    drawRedHotPoker(ctx, 62, 688, 38, 9);

    drawRedHotPoker(ctx, 1204, 692, 38, -6);
    drawRedHotPoker(ctx, 1222, 680, 48, -3);
    drawRedHotPoker(ctx, 1240, 674, 44, 4);
    drawRedHotPoker(ctx, 1256, 672, 54, -4);
    drawRedHotPoker(ctx, 1270, 676, 44, -8);
  }

  function drawFrontCornerFlora(ctx) {
    // 3. Spiky succulent aloe rosettes nested into front kopje crevices
    drawAloeRosette(ctx, 30, 686, 1.05);
    drawAloeRosette(ctx, 82, 704, 0.72);

    drawAloeRosette(ctx, 1172, 702, 0.84);
    drawAloeRosette(ctx, 1234, 682, 1.12);
    drawAloeRosette(ctx, 1266, 702, 0.88);

    // 4. Organic grass skirts wrapping flared boardwalk piers, west rim, NE flank & apron
    //    (Strictly clear of walkable deck floor & trail interior!)
    for (let i = 0; i < PIER_XS.length; i++) {
      const gx = PIER_XS[i] + (i % 2 === 0 ? -1 : 10);
      drawGrassClump(ctx, gx, PIER_BASE_Y + 4 + (i % 2), 6, 7, 15, false, 61 + i * 5);
    }
    // Soft tufts wrapping flared west trapezoid edge & NE east skirt base
    drawGrassClump(ctx, 89, 650, 7, 8, 18, false, 81);
    drawGrassClump(ctx, 85, 688, 8, 10, 20, true, 83);
    drawGrassClump(ctx, 463, 586, 6, 8, 16, false, 89);
    drawGrassClump(ctx, 465, 616, 6, 8, 16, false, 91);
    // Flanking tufts anchoring south stair stringer & fanned flagstone apron corners
    drawGrassClump(ctx, 476, 704, 6, 7, 14, false, 93);
    drawGrassClump(ctx, 502, 703, 7, 8, 16, false, 95);
    drawGrassClump(ctx, 496, 626, 5, 6, 12, false, 97);

    // North trail shoulder wispy grass (flanks elephant sightline x=675..785!)
    const northTufts = [516, 558, 612, 650, 822, 886, 954, 1024, 1086, 1142];
    for (let i = 0; i < northTufts.length; i++) {
      const tx = northTufts[i];
      const ty = round(trailNorthY(tx)) + 1;
      const isShore = tx >= 535 && tx <= 1040;
      drawGrassClump(ctx, tx, ty, isShore ? 5 : 6, isShore ? 5 : 8, isShore ? 11 : 16, !isShore && i % 3 === 0, 101 + i * 7);
    }

    // Sparse low south border & trail shoulder tufts (calm center, lush ends)
    const southTufts = [118, 152, 208, 274, 342, 404, 526, 578, 646, 734, 820, 868, 952, 1042, 1102];
    for (let i = 0; i < southTufts.length; i++) {
      const sx = southTufts[i];
      const isCenter = sx > 515 && sx < 1075;
      const sy = isCenter ? round(trailSouthY(sx)) + 10 : 716;
      const minH = isCenter ? 6 : 9;
      const maxH = isCenter ? 13 : 19;
      drawGrassClump(ctx, sx, min(719, sy), isCenter ? 5 : 7, minH, maxH, i % 4 === 0, 151 + i * 11);
    }

    // 5. Lush front corner tallgrass overlapping lower kopje toes cleanly
    drawGrassClump(ctx, 10, 718, 14, 18, 42, true, 211);
    drawGrassClump(ctx, 56, 719, 12, 14, 32, true, 223);
    drawGrassClump(ctx, 98, 718, 10, 12, 28, false, 229);

    drawGrassClump(ctx, 1134, 718, 12, 14, 32, true, 233);
    drawGrassClump(ctx, 1188, 719, 14, 16, 36, true, 241);
    drawGrassClump(ctx, 1248, 718, 16, 20, 44, true, 251);
  }

  // --------------------------------------------------------------------------
  // 8. Soft Bayer-Dithered Bottom Ground AO (Zero Flat Horizontal Black Bars!)
  // --------------------------------------------------------------------------
  function drawForegroundLighting(ctx) {
    ctx.fillStyle = PAL.earthInk;
    for (let y = 706; y < H; y++) {
      const dt = (y - 706) / 14;
      for (let x = 0; x < W; x++) {
        const cornerW = smoothstep(180, 0, x) + smoothstep(1100, W, x);
        const n = fbm2(x * 0.032 + 5.7, y * 0.14 + 2.3);
        const strength = dt * (0.28 + cornerW * 0.36) + (n - 0.5) * 0.18;
        if (strength + bayerAt(x, y) * 0.42 > 0.36) {
          ctx.globalAlpha = dt > 0.7 ? 0.16 : 0.09;
          ctx.fillRect(x, y, 1, 1);
        }
      }
    }
    ctx.globalAlpha = 1;
  }

  // --------------------------------------------------------------------------
  // Pass 3 Main Entry Point (Strict Ground-Before-Props & Z-Depth Order)
  // --------------------------------------------------------------------------
  function drawKilimanjaroForeground(ctx) {
    drawSavannaEmbankmentBase(ctx);
    drawWateringHoleTrail(ctx);
    drawDeckPiersAndShadow(ctx);
    drawSafariDeck(ctx);
    drawDeckRailing(ctx);
    drawBackCornerFlora(ctx);
    drawKopjeBoulders(ctx);
    drawFrontCornerFlora(ctx);
    drawForegroundLighting(ctx);
    ctx.globalAlpha = 1;
  }

  // --------------------------------------------------------------------------
  // Register Kilimanjaro 3-Pass Backdrop Composition
  // --------------------------------------------------------------------------
  PC.SceneComposer.defineBackdrop('kilimanjaro', function (composer, cfg, kits) {
    // Register RegionMask polygons upfront so compiled mode captures every tag
    ensureKilimanjaroRegions(composer.mask, cfg);

    composer.pass(1, 'layout-and-masks', function (ctx, mask, c, k) {
      ensureKilimanjaroRegions(mask || composer.mask, c || cfg);
      const passes = PC.KilimanjaroPasses;
      if (passes && passes.pass1) {
        invokeSiblingPass(passes.pass1, ctx, mask || composer.mask, c || cfg, k || kits);
      }
      ctx.globalAlpha = 1;
    });

    composer.pass(2, 'structures-and-foliage', function (ctx, mask, c, k) {
      const passes = PC.KilimanjaroPasses;
      if (passes && passes.pass2) {
        invokeSiblingPass(passes.pass2, ctx, mask || composer.mask, c || cfg, k || kits);
      }
      ctx.globalAlpha = 1;
    });

    composer.pass(3, 'micro-details-and-fixtures', function (ctx) {
      drawKilimanjaroForeground(ctx);
      ctx.globalAlpha = 1;
    });
  });

  // Expose helper hook cleanly in case external QA inspects passes
  passesRef.pass3 = drawKilimanjaroForeground;
})(window);

(function(PC){
  'use strict';
  const world=PC.Worlds['kilimanjaro'], cfg=world.config;
  const {path,route,rect:r,oval:o,line:l,shade,lamp,tree,awning,rng}=PC.Craft;
  const base=world.renderBackdrop;
  world.renderBackdrop=function(c,config,math,utils,opts){
    base.call(world,c,config,math,utils,opts);
    if(opts && opts.maxPass<3)return;
    c.save();
    const rand=rng(1839), ink='#392935',R=Math.round;
    const sign=(x,y,s)=>PC.PixelFont.drawText(c,s,x,y,{align:'center',color:'#ffecb7',outlineColor:ink});

    const way=cfg.trail;
    path(c,way,35,'sand');
    path(c,cfg.camp,28,'sand');
    for(let j=0;j<1200;j++){
      const x=58+rand()*458,y=498+rand()*120;
      if(x<318&&y>560)continue;
      r(c,x,y,1+rand()*2,1,rand()<.5?'#8f512344':'#ffcc7844');
    }
    for(let i=0;i<510;i++){
      const x=rand()*1280,y=386+rand()*116;
      if(x>285&&x<657&&y>423)continue;
      const h=2+rand()*6;
      for(let j=-1;j<=1;j++)l(c,x,y,x+j*3,y-h*rand(),'#8d702d');
    }
    // Canvas safari camp with open porch, storm ropes and a thatch lookout.
    function tent(x,y,w){
      const a=R(w/2);
      o(c,x,y,w*.77,10,'#68422580');
      r(c,x-a,y-28,w,29,ink);r(c,x-a+1,y-27,w-2,25,'#b57039');
      for(let j=0;j<24;j++)r(c,x-a-8+j*.89,y-29-j,w+16-j*1.78,1,shade('#d99045',rand()*24-j/3));
      for(let j=-a;j<=a;j++){
        const h=R(25*(1-Math.abs(j)/a));
        r(c,x+j,y-h-25,1,h+21,shade('#f5c474',Math.sin(j*.52)*9));
      }
      for(const side of [-1,1]){
        l(c,x,y-54,x+side*(a+7),y-24,ink,2);
        l(c,x+side*(a+5),y-24,x+side*(a+16),y+1,'#694023');
        r(c,x+side*(a+16),y-3,2,6,ink);
        r(c,x+side*(a-6),y-25,3,26,ink);
      }
      for(let j=0;j<26;j++){const q=4+j*.42;r(c,x-q,y-26+j,q*2,1,'#452f2c');}
      r(c,x-2,y-46,4,43,'#6f462c');r(c,x-1,y-46,1,43,'#ebc775');
      for(let j=0;j<3;j++)r(c,x-a-3,y-6+3*j,w+6,2,'#754330');
      lamp(c,x+a-5,y+4,22);
    }
    tent(114,522,100);tent(236,515,85);
    for(let i=0;i<4;i++){
      const x=380+i*25;
      r(c,x,395,5,42,ink);r(c,x+1,397,2,40,'#b26d32');
      if(i>0)l(c,x,436,x-25,403,'#663520',3);
    }
    for(let j=0;j<26;j++)r(c,360+j*1.75,398-j,116-3.5*j,1,shade('#a5632e',rand()*49-j));
    for(let i=0;i<92;i++)l(c,409+rand()*17,372,361+rand()*114,399,rand()<.5?'#ecc468':'#77401f');
    for(let i=0;i<3;i++)r(c,374,414+i*10,88,4,ink);
    r(c,389,414,60,13,'#55362c');sign(419,418,'HIDE 01');
    // Low boardwalk and rope rail with an opening onto the observation deck.
    for(let i=4;i<way.length;i++){
      const a=way[i-1],b=way[i];
      if(i>5)path(c,[a,b],27,'wood');
      for(let j=0;j<4;j++){
        const x=a[0]+(b[0]-a[0])*j/4,y=a[1]+(b[1]-a[1])*j/4+15;
        r(c,x,y-12,3,16,ink);r(c,x,y-12,2,3,'#f7db95');
        l(c,x,y-7,x+(b[0]-a[0])/4,y+(b[1]-a[1])/4-7,'#88602f');
      }
    }
    // Screen, viewing scopes and timber caps at the blind.
    for(let i=0;i<13;i++){
      const x=608+i*3;
      r(c,x,451-15,3,33,ink);r(c,x+1,437,2,30,shade('#a66a37',rand()*34));
    }
    for(const x of [534,583]){
      r(c,x,425,3,18,ink);r(c,x-4,424,13,6,ink);r(c,x-4,424,11,2,'#baa778');
      r(c,x+7,423,3,8,ink);r(c,x+9,424,2,3,'#79ced2');
    }
    // Distant gnus have slimmer legs and a darker neck than their backs.
    for(let i=0;i<24;i++){
      const x=523+i*13+rand()*9,y=383+rand()*39,sz=(y-350)/8;
      o(c,x,y,sz+2,1,'#7a5c32');o(c,x,y-sz,sz,sz*.41,'#59402c');
      for(const j of [-1,1])l(c,x+j*sz*.6,y-sz,x+j*sz*.73,y-1,ink);
      o(c,x+sz,y-sz,2,3,ink);l(c,x+sz,y-sz-1,x+sz+3,y-sz-4,ink);
    }
    // Pods of red hot pokers and tufted sedge border the near side of the spring.
    for(let i=0;i<92;i++){
      const x=510+rand()*646,y=611-((x-795)/62)**2+rand()*6;
      for(let k=-2;k<=2;k++)l(c,x,y,x+k*2,y-2-rand()*10,rand()<.5?'#646727':'#d3a442');
      if(i%4===0){r(c,x,y-17,2,11,'#50601f');r(c,x-1,y-18,3,6,'#cd4322');r(c,x-1,y-15,2,3,'#ffbe42');}
    }
    c.restore();
  };
})(window.PixelCity);
