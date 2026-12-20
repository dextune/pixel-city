/* ==========================================================================
   World Pack: Petra, Jordan — backdrop-pass3.js
   Track B — Monumental Landmark (1280x720 handcrafted 16-bit pixel art)
   - Registers SceneComposer.defineBackdrop('petra', ...)
   - Orchestrates:
     * Pass 1 (layout-and-masks): invokes PC.PetraPasses.pass1 and ensures
       cfg.regions polygons are present in RegionMask without duplicates.
     * Pass 2 (structures-and-foliage): Ground-Before-Buildings Seam Rule —
       paints the sculpted undulating sandy/flagstone wadi floor following
       Pass 1's cliffBaseY(x) per column (flat y=508..514 across stylobate)
       BEFORE invoking PC.PetraPasses.pass2, then grounds Al-Khazneh's
       stylobate and 4-step stairs with a Bayer-feathered contact shadow band
       along y=512..521.
     * Pass 3 (micro-details-and-fixtures):
       1. Foreshortened 3/4 Wadi Plaza refinements & Siq cliff-foot talus
          transitions (central axis x=570..710 ~2:1 flagstones; camel lane
          y=564..592, x=362..904 kept flat, calm, and completely clear).
       2. Nabataean Rock-Cut Water Channel (y=513..722, hugs left Siq cliff)
          with embedded spring culvert buttress, cobalt-teal ribbon &
          continuous terracotta pipe chase.
       3. Bedouin Tea Hearth Alcove centered at (986, 594) with ~2.13:1
          foreshortened woven kilim rug, stone-ring firepit, brass dallah,
          finjan cups, cushions & slumped ~2:1 khurj saddlebag.
       4. 12 Candle-Lit Nabataean Clay Luminaria with Bayer-dithered ground
          light pools at locked stylobate and entry path coordinates.
       5. Grounded sand-bank corner boulders, cliff-toe talus scree, sparse
          arid oleander/acacia flora strictly outside walkable plaza and on
          flat floor sand, and curved Bayer-dithered Siq rim shadows.
   - Pure hex color tokens only, integer coordinates, zero canvas gradients.
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity = global.PixelCity || {};
  const SK = PC.ShaderKit;
  const hash2D = PC.MathUtils.hash2D;
  const bayerAt = SK.bayerAt;
  const fbm2 = SK.fbm2;
  const ridge2 = SK.ridge2;
  const clamp = SK.clamp;
  const floor = Math.floor;
  const round = Math.round;
  const min = Math.min;
  const max = Math.max;
  const sin = Math.sin;
  const cos = Math.cos;

  const W = 1280;
  const H = 720;

  // Hoisted pure-hex color palette harmonized to Petra's rose-sandstone gorge
  const PAL = {
    ink: '#1a1118',
    crevice: '#24151d',
    shadowTint: '#1f131f',
    shadowPlum: '#2b1926',
    shadowMid: '#3d222c',
    sunTint: '#ffe3b3',
    sunRose: '#f7c296',

    // Wadi sand ramp harmonized with Pass 1 SAND_PAL -> sunlit golden-rose center
    sandAbyss: '#3a2528',
    sandPlum: '#4a3030',
    sandShadow: '#5c3a35',
    sandDusk: '#70453c',
    sandShade: '#875244',
    sandRose: '#9e644b',
    sandWarm: '#b87654',
    sandMid: '#ce8c62',
    sandBright: '#e8b786',
    sandGold: '#f2cc99',
    sandSun: '#fae0b4',

    // ~2:1 foreshortened Nabataean processional flagstones
    flagAbyss: '#332024',
    flagShadow: '#593736',
    flagDusk: '#7a4d45',
    flagMid: '#9c6c59',
    flagWarm: '#bd896e',
    flagLit: '#d8a685',
    flagBright: '#ecc29f',
    flagSun: '#f7d8b5',
    flagJointDeep: '#452829',
    flagJointWarm: '#8c5c4b',

    // Striated rose-plum foreground sandstone boulders & Siq talus
    rockInk: '#1c1018',
    rockAbyss: '#261620',
    rockPlum: '#382028',
    rockDark: '#4f2c30',
    rockRose: '#6b3b37',
    rockMid: '#874d42',
    rockTerracotta: '#a8644f',
    rockLight: '#c47e62',
    rockRim: '#de9d78',
    rockVeinDark: '#301a22',
    rockVeinOchre: '#b87f5a',

    // Nabataean rock-cut water channel & clear spring water (locked water tokens)
    chDryDark: '#3d2426',
    chDryMid: '#633c36',
    chDryLit: '#8f5a4a',
    chDryRim: '#b57c62',
    chWetAbyss: '#1e1a21',
    chWetDark: '#2c242b',
    chWetMid: '#423338',
    chWetRim: '#5c4648',
    waterDeep: '#2e5466',
    waterMid: '#4f8496',
    waterLit: '#8cc0c7',
    waterSpark: '#c9e6e8',

    // Exposed ancient Nabataean terracotta conduit pipe segments
    pipeBore: '#2b1512',
    pipeDark: '#692e1f',
    pipeMid: '#96472e',
    pipeWarm: '#bd6140',
    pipeLit: '#de855b',
    pipeMortar: '#8c7668',

    // Bedouin Tea Hearth Alcove — woven kilim rug (crimson / indigo / ochre / cream)
    kilimAbyss: '#3d151b',
    kilimCrimsonDark: '#6b1d24',
    kilimCrimson: '#9c2d2d',
    kilimCrimsonLit: '#c9493f',
    kilimIndigoDark: '#1c263d',
    kilimIndigo: '#2d4063',
    kilimIndigoLit: '#46618f',
    kilimOchreDark: '#9c6824',
    kilimOchre: '#c98e35',
    kilimOchreLit: '#ebb654',
    kilimCream: '#dfd0b2',
    kilimCreamLit: '#f2e6cf',

    // Hearth firepit stones, charred acacia wood, embers & burnished brass dallah
    ashAbyss: '#21191d',
    ashDark: '#33282a',
    ashMid: '#4f4140',
    ashLight: '#73615b',
    emberRed: '#8f2414',
    emberOrange: '#cf4c1f',
    emberBright: '#f58c2c',
    emberCore: '#ffe07a',
    hearthStoneDark: '#2e1d20',
    hearthStoneMid: '#523432',
    hearthStoneLit: '#824d3f',
    hearthStoneGlow: '#cf7c3a',
    brassDark: '#4f3014',
    brassMid: '#8a5820',
    brassWarm: '#c78c32',
    brassLit: '#f0c45e',
    brassSpec: '#fff2bd',
    cupClay: '#d6c6b0',
    cupRim: '#9c322b',

    // Clay luminaria & warm golden light pools
    lumDark: '#4d231e',
    lumMid: '#7d3c2e',
    lumWarm: '#ad583f',
    lumLit: '#d47c55',
    lumPaper: '#e8a866',
    lumPaperGlow: '#ffd480',
    flameOuter: '#cf6824',
    flameMid: '#f2a63d',
    flameCore: '#ffd978',
    flameHot: '#fff7d4',
    poolOuter: '#8c4e2a',
    poolMid: '#c27430',
    poolInner: '#eb9e42',
    poolCore: '#ffd478',

    // Sparse arid desert flora: oleander, dry straw grass & acacia
    leafAbyss: '#1e2920',
    leafDark: '#2d3f2e',
    leafMid: '#445e3d',
    leafLight: '#63804c',
    leafRim: '#88a163',
    oleanderDark: '#8c3b4c',
    oleanderMid: '#bd5c6c',
    oleanderLit: '#e39099',
    woodDark: '#2b1e1a',
    woodMid: '#4a332a',
    woodLit: '#704d3c',
    grassDark: '#473d2c',
    grassMid: '#6e5e40',
    grassLight: '#998354',
    grassSun: '#c4ab70'
  };

  const SAND_RAMP = [
    PAL.sandAbyss,
    PAL.sandPlum,
    PAL.sandShadow,
    PAL.sandDusk,
    PAL.sandShade,
    PAL.sandRose,
    PAL.sandWarm,
    PAL.sandMid,
    PAL.sandBright,
    PAL.sandGold,
    PAL.sandSun
  ];

  const ROCK_SHADOW_RAMP = [
    PAL.rockAbyss,
    PAL.rockPlum,
    PAL.rockDark,
    PAL.rockRose,
    PAL.rockMid
  ];

  const ROCK_LIT_RAMP = [
    PAL.rockDark,
    PAL.rockRose,
    PAL.rockMid,
    PAL.rockTerracotta,
    PAL.rockLight,
    PAL.rockRim
  ];

  // Locked Bedouin hearth firepit center (shifted 26px west of cliff rim; shared with effects.js)
  const HEARTH_CX = 986;
  const HEARTH_CY = 594;

  // Locked Nabataean clay luminaria coordinates
  const LUMINARIA_STYLOBATE = [
    [418, 514], [462, 516], [526, 516], [578, 516],
    [702, 516], [754, 516], [818, 516], [862, 514]
  ];
  const LUMINARIA_PATH = [
    [388, 636], [504, 646], [772, 646], [892, 636]
  ];

  // --------------------------------------------------------------------------
  // Zero-GC Integer Pixel Helpers
  // --------------------------------------------------------------------------
  function rect(ctx, x, y, w, h, col) {
    if (w <= 0 || h <= 0) return;
    ctx.fillStyle = col;
    ctx.fillRect(round(x), round(y), round(w), round(h));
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
    const dx = Math.abs(ix1 - ix0);
    const dy = Math.abs(iy1 - iy0);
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

  function evalProfile(pts, x) {
    const n = pts.length;
    if (x <= pts[0][0]) return pts[0][1];
    if (x >= pts[n - 1][0]) return pts[n - 1][1];
    for (let i = 0; i < n - 1; i++) {
      const x0 = pts[i][0];
      const x1 = pts[i + 1][0];
      if (x >= x0 && x <= x1) {
        const span = x1 - x0 || 1;
        const t = (x - x0) / span;
        return pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t;
      }
    }
    return pts[n - 1][1];
  }

  function smoothstep(e0, e1, x) {
    const t = clamp((x - e0) / (e1 - e0 || 1), 0, 1);
    return t * t * (3 - 2 * t);
  }

  // Safely invoke sibling pass1/pass2 whether defined as (ctx, mask, cfg, kits)
  // or (ctx, cfg, kits)
  function invokeSiblingPass(fn, ctx, mask, cfg, kits) {
    if (typeof fn !== 'function') return;
    if (fn.length >= 4) {
      fn(ctx, mask, cfg, kits);
    } else {
      fn(ctx, cfg, kits);
    }
  }

  // Ensure cfg.regions entries are registered without adding duplicate entries
  function ensureConfigRegions(mask, cfg) {
    if (!mask || !cfg || !Array.isArray(cfg.regions)) return;
    const existing = mask.getRegions ? mask.getRegions() : [];
    for (let i = 0; i < cfg.regions.length; i++) {
      const reg = cfg.regions[i];
      if (!reg || !reg.tag) continue;
      let minX = Infinity;
      let minY = Infinity;
      let maxX = -Infinity;
      let maxY = -Infinity;
      let isPoly = false;
      let rx = 0;
      let ry = 0;
      let rw = 0;
      let rh = 0;
      if (Array.isArray(reg.polygon) && reg.polygon.length >= 3) {
        isPoly = true;
        for (let p = 0; p < reg.polygon.length; p++) {
          const px = reg.polygon[p][0];
          const py = reg.polygon[p][1];
          if (px < minX) minX = px;
          if (py < minY) minY = py;
          if (px > maxX) maxX = px;
          if (py > maxY) maxY = py;
        }
      } else if (Array.isArray(reg.rect) && reg.rect.length >= 4) {
        rx = reg.rect[0];
        ry = reg.rect[1];
        rw = reg.rect[2];
        rh = reg.rect[3];
        minX = rx;
        minY = ry;
        maxX = rx + rw;
        maxY = ry + rh;
      } else if (
        typeof reg.x === 'number' &&
        typeof reg.y === 'number' &&
        typeof reg.w === 'number' &&
        typeof reg.h === 'number'
      ) {
        rx = reg.x;
        ry = reg.y;
        rw = reg.w;
        rh = reg.h;
        minX = rx;
        minY = ry;
        maxX = rx + rw;
        maxY = ry + rh;
      } else {
        continue;
      }
      let found = false;
      for (let e = 0; e < existing.length; e++) {
        const er = existing[e];
        if (
          er.tag === reg.tag &&
          er.minX === minX &&
          er.minY === minY &&
          er.maxX === maxX &&
          er.maxY === maxY
        ) {
          found = true;
          break;
        }
      }
      if (!found) {
        if (isPoly) mask.addPoly(reg.tag, reg.polygon);
        else mask.addRect(reg.tag, rx, ry, rw, rh);
      }
    }
  }

  // Exact Siq cliff wall contour queries shared with Pass 1 (with linear fallback)
  function siqLeftX(y) {
    const p = PC.PetraPasses;
    if (p && typeof p.leftCliffEdgeX === 'function') {
      return p.leftCliffEdgeX(y);
    }
    const t = clamp((y - 508) / 212, 0, 1);
    return round(255 - t * 60);
  }

  function siqRightX(y) {
    const p = PC.PetraPasses;
    if (p && typeof p.rightCliffEdgeX === 'function') {
      return p.rightCliffEdgeX(y);
    }
    const t = clamp((y - 508) / 212, 0, 1);
    return round(1030 + t * 45);
  }

  // Organic curve helpers for the left rock-cut Nabataean water channel
  // Exported on PC.PetraPasses so effects.js shares the exact single source of truth.
  function channelCenterX(y) {
    const t = clamp((y - 520) / 200, 0, 1);
    const edge = siqLeftX(y);
    return clamp(edge + 3 + t * 18 + sin(t * 2.6 + 0.4) * 2.5, 214, 248);
  }

  function channelHalfWidth(y) {
    const t = clamp((y - 520) / 200, 0, 1);
    return 8 + t * 8;
  }

  PC.PetraPasses = PC.PetraPasses || {};
  PC.PetraPasses.channelCenterX = channelCenterX;
  PC.PetraPasses.channelHalfWidth = channelHalfWidth;

  // Strict floor-sand guard against Pass 1 asymmetric Siq cliff edges
  function isOnFloorSand(x, y, margin) {
    const m = margin || 0;
    return x >= siqLeftX(y) + m && x <= siqRightX(y) - m && y >= 522 && y <= H;
  }

  // Check if a coordinate lies inside the calm walkable plaza band
  function isInWalkablePlaza(x, y) {
    return x >= 275 && x <= 985 && y >= 524 && y <= 655;
  }

  // Check if a coordinate lies inside the clear camel lane (y=564..592, x=362..904)
  function isInCamelLane(x, y) {
    return x >= 362 && x <= 904 && y >= 564 && y <= 592;
  }

  // Query Pass 1's undulating cliff-base horizon per column (flat across stylobate)
  function cliffFloorY(x) {
    if (x >= 384 && x <= 898) return 508;
    const p = PC.PetraPasses;
    if (p && typeof p.cliffBaseY === 'function') {
      return p.cliffBaseY(x);
    }
    return 508;
  }

  // --------------------------------------------------------------------------
  // Pass 2 Pre-Layer: Sculpted Undulating Wadi Floor & 3/4 Flagstones
  // (Ground-Before-Buildings Seam Rule — painted BEFORE pass2 renders!)
  // --------------------------------------------------------------------------
  function drawWadiFloorBase(ctx) {
    // 1. Undulating sandy desert wadi floor respecting Pass 1 cliffBaseY(x) per column
    //    (starts scanning at y=500 so high flanking cliff pockets fill cleanly; zero y=508 seam!)
    for (let y = 500; y < H; y += 2) {
      const depthT = clamp((y - 508) / 212, 0, 1);
      const wallL = siqLeftX(y);
      const wallR = siqRightX(y);
      const xStart = max(0, (wallL - 8) & ~1);
      const xEnd = min(W, wallR + 8);

      // Sunbeam center tracks Pass 1 diagonal ~32 deg light into central/lower-right floor
      const beamCenter = 646 + depthT * 52 + sin(depthT * 1.2) * 8;
      const beamHalfW = 200 + depthT * 74;

      for (let x = xStart; x < xEnd; x += 2) {
        const colBaseY = cliffFloorY(x);
        if (y < colBaseY) continue;

        const distFromBase = y - colBaseY;
        const wallRecessShade = distFromBase < 16 ? (16 - distFromBase) / 16 : 0;

        const distBeam = Math.abs(x - beamCenter);
        // Organic edge falloff between Siq cliff shadows and golden central sunbeam
        const wobble = (fbm2(x * 0.018 + 3.1, y * 0.028 + 1.4) - 0.5) * 44;
        const beamMask = 1 - smoothstep(beamHalfW - 95, beamHalfW + 85, distBeam + wobble);

        // Swept diagonal desert sand ripples (~2:1 compressed depth perspective)
        const nBroad = fbm2(x * 0.016 + 7.2, y * 0.036 + 2.8);
        const rippleFreq = 0.24 - depthT * 0.09;
        const ripple = sin((y - 508) * rippleFreq + x * 0.018 + nBroad * 3.8);
        const pebbleGrain = (hash2D(x >> 1, y >> 1) - 0.5) * 0.08;

        // Calm down ripple contrast strictly across the camel lane for crisp actor read
        const laneCalm = isInCamelLane(x, y) ? 0.35 : 1.0;

        // Soft ambient toe occlusion hugging Pass 1 asymmetric Siq canyon walls
        const cliffLeft = 1 - smoothstep(wallL - 2, wallL + 64, x);
        const cliffRight = smoothstep(wallR - 72, wallR + 2, x);
        const cliffShade = max(cliffLeft, cliffRight);

        const lum = clamp(
          0.24 +
          beamMask * 0.56 +
          ripple * 0.06 * laneCalm +
          (nBroad - 0.5) * 0.14 * laneCalm +
          pebbleGrain -
          cliffShade * 0.36 -
          wallRecessShade * 0.18 +
          (1 - depthT) * 0.04 +
          bayerAt(x >> 1, y >> 1) * 0.09,
          0,
          0.99
        );

        const idx = min(SAND_RAMP.length - 1, max(0, floor(lum * SAND_RAMP.length)));
        ctx.fillStyle = SAND_RAMP[idx];
        ctx.fillRect(x, y, 2, 2);

        // Soft Bayer-dithered cliff-base ambient feather across flanking rock toes (x<384, x>898)
        if ((x < 384 || x > 898) && distFromBase < 10) {
          const toeFade = 1 - distFromBase / 10;
          if (toeFade > 0.35 + bayerAt(x >> 1, y >> 1) * 0.72) {
            ctx.globalAlpha = clamp(toeFade * 0.42, 0.08, 0.42);
            ctx.fillStyle = distFromBase < 3 ? PAL.sandAbyss : PAL.sandPlum;
            ctx.fillRect(x, y, 2, 2);
            ctx.globalAlpha = 1;
          }
        }
      }

      // 2. Bayer-dithered cliff-toe ambient feather (zero straight vertical band seam)
      if (y >= 506) {
        for (let dx = -4; dx < 14; dx += 2) {
          const lx = wallL + dx;
          if (y >= cliffFloorY(lx)) {
            const b = bayerAt(lx >> 1, y >> 1);
            if (dx < 2 || (dx < 14 && (1 - (dx + 4) / 18) > 0.5 + b * 0.9)) {
              rect(ctx, lx, y, 2, 2, dx < 4 ? PAL.sandAbyss : PAL.sandPlum);
            }
          }
          const rx = wallR - dx - 2;
          if (y >= cliffFloorY(rx)) {
            const br = bayerAt((wallR - dx) >> 1, y >> 1);
            if (dx < 2 || (dx < 14 && (1 - (dx + 4) / 18) > 0.5 + br * 0.9)) {
              rect(ctx, rx, y, 2, 2, dx < 4 ? PAL.sandAbyss : PAL.sandPlum);
            }
          }
        }
      }
    }

    // 3. Foreshortened ~2:1 Nabataean sandstone flagstones along central processional axis
    //    (x=570..710, widening gently with foreground perspective — zero upright grids!)
    drawProcessionalFlagstones(ctx);

    // 4. Fine scattered desert sand pebbles & soft ripple ridges outside center calm strip
    drawSandRipplesAndGrit(ctx);
  }

  function drawProcessionalFlagstones(ctx) {
    // True perspective row stepping: shallower near Treasury (5px), deeper in foreground (13px)
    let y = 516;
    let row = 0;
    while (y < H) {
      const t = (y - 516) / (H - 516);
      const rowH = max(4, round(4 + t * 9));
      const halfSpan = round(58 + t * 24);
      const axisCx = 640 + round(sin(t * 1.1) * 3);
      const xStart = axisCx - halfSpan;
      const xEnd = axisCx + halfSpan;
      const tileStep = round(12 + t * 18);
      const stagger = (row & 1) ? (tileStep >> 1) : 0;

      // Calm value contrast subtly across the entire camel lane (y=564..592)
      const inLane = y >= 562 && y <= 594;

      let x = xStart - stagger;
      while (x < xEnd) {
        const h1 = hash2D(x * 0.37 + row * 7.3, y * 0.53);
        const h2 = hash2D(x * 0.71, row * 11.7 + y * 0.21);
        const tw = tileStep + floor((h1 - 0.5) * (4 + t * 6));
        const tx = max(xStart, x);
        const tr = min(xEnd, x + tw);
        const dw = tr - tx;

        // Leave natural sandy gaps where centuries of wind-blown sand buried stones
        const edgeDist = Math.min(tx - xStart, xEnd - tr) / max(1, halfSpan);
        const buryChance = edgeDist < 0.24 ? 0.52 : (inLane ? 0.34 : 0.22);

        if (dw >= 6 && h1 > buryChance) {
          // Slight horizontal foreshortening inset (bevel + weathered top lip)
          const slabH = max(3, rowH - (h2 > 0.7 ? 2 : 1));
          const driftSkew = (row & 1) ? 1 : -1;
          const sunBoost = (1 - Math.abs((tx + dw * 0.5 - axisCx) / max(1, halfSpan))) * 0.22;
          const tone = h2 * 0.52 + sunBoost + (1 - t) * 0.14;

          let faceCol = PAL.flagMid;
          if (tone > 0.72) faceCol = PAL.flagSun;
          else if (tone > 0.56) faceCol = PAL.flagBright;
          else if (tone > 0.38) faceCol = PAL.flagLit;
          else if (tone > 0.22) faceCol = PAL.flagWarm;
          else faceCol = PAL.flagDusk;

          ctx.globalAlpha = inLane ? 0.52 : (edgeDist < 0.2 ? 0.65 : 0.86);

          // Recessed joint groove along bottom and right edge
          rect(ctx, tx + 1, y + slabH, max(1, dw - 2), 1, t > 0.45 ? PAL.flagJointWarm : PAL.flagJointDeep);
          if (dw > 8) {
            rect(ctx, tr - 1, y + 1, 1, max(1, slabH - 1), PAL.flagJointWarm);
          }

          // Tapered ~2:1 top slab surface with sunlit upper bevel
          rect(ctx, tx + 1, y, max(1, dw - 2), slabH, faceCol);
          if (slabH >= 4 && dw >= 9) {
            rect(ctx, tx + 2, y, max(1, dw - 4), 1, tone > 0.48 ? PAL.flagSun : PAL.flagBright);
          }

          // Tiny worn sand crack / dust corner
          if (h2 > 0.78 && dw > 10 && slabH >= 5) {
            rect(ctx, tx + (dw >> 1) + driftSkew, y + 2, 2, 1, PAL.sandWarm);
          }
          if (h1 > 0.88 && dw > 12) {
            rect(ctx, tx + 2, y + slabH - 1, 4, 1, PAL.sandBright);
          }
          ctx.globalAlpha = 1;
        }
        x += max(8, tw);
      }
      y += rowH;
      row++;
    }
  }

  function drawSandRipplesAndGrit(ctx) {
    // Wind-swept foreshortened sand crescent ripples on open left/right plaza margins
    for (let i = 0; i < 68; i++) {
      const h1 = hash2D(i * 19.3, 4.7);
      const h2 = hash2D(i * 11.7, 31.1);
      const h3 = hash2D(i * 7.3, 53.9);
      const rx = 262 + floor(h1 * 725);
      const ry = 528 + floor(h2 * 184);
      // Skip camel lane and dense central stone paving
      if (isInCamelLane(rx, ry)) continue;
      if (rx >= 578 && rx <= 702 && ry <= 690 && h3 < 0.75) continue;

      const t = (ry - 520) / 200;
      const len = 10 + floor(h3 * (12 + t * 14));
      const inSun = rx > 420 && rx < 860;
      ctx.globalAlpha = inSun ? 0.36 : 0.28;
      rect(ctx, rx, ry, len, 1, inSun ? PAL.sandSun : PAL.sandRose);
      rect(ctx, rx + 1, ry + 1, max(4, len - 2), 1, inSun ? PAL.sandWarm : PAL.sandShadow);
    }
    ctx.globalAlpha = 1;

    // Fine scattered desert pebbles (strictly tiny 1-2px outside camel lane)
    for (let i = 0; i < 96; i++) {
      const h1 = hash2D(i * 23.1, 8.9);
      const h2 = hash2D(i * 13.7, 41.3);
      const px = 258 + floor(h1 * 760);
      const py = 526 + floor(h2 * 188);
      if (isInCamelLane(px, py)) continue;
      const inSun = px > 430 && px < 850;
      const col = hash2D(px, py) > 0.45
        ? (inSun ? PAL.sandSun : PAL.rockMid)
        : (inSun ? PAL.sandDusk : PAL.sandAbyss);
      rect(ctx, px, py, hash2D(i, 91) > 0.65 ? 2 : 1, 1, col);
    }
  }

  // Crisp Bayer-feathered contact shadow grounding Al-Khazneh stylobate & stairs (no horizontal cut!)
  function drawTreasuryContactShadow(ctx) {
    for (let x = 388; x <= 892; x += 2) {
      const distCenter = Math.abs(x - 640);
      const onSteps = distCenter <= 64;
      const inShadowWing = distCenter > 155;
      const wobble = (fbm2(x * 0.05 + 2.3, 1.7) - 0.5) * 4;
      const maxDepth = round((inShadowWing ? 9 : (onSteps ? 6 : 7.5)) + wobble);
      const startY = onSteps ? 514 : 512;

      for (let dy = 0; dy < maxDepth; dy += 1) {
        const y = startY + dy;
        const t = dy / max(1, maxDepth);
        const keep = (1 - t) * (inShadowWing ? 0.95 : (onSteps ? 0.68 : 0.82)) + bayerAt(x >> 1, y) * 0.45;
        if (keep < 0.34) continue;
        const col = t < 0.32 ? PAL.shadowTint : (t < 0.65 ? PAL.shadowPlum : PAL.sandShadow);
        ctx.globalAlpha = clamp((1 - t) * (inShadowWing ? 0.36 : (onSteps ? 0.22 : 0.28)), 0.05, 0.38);
        rect(ctx, x, y, 2, 1, col);
      }
    }
    ctx.globalAlpha = 1;
  }

  // --------------------------------------------------------------------------
  // Pass 3 Feature 1: Nabataean Rock-Cut Water Channel (y=514..722, hugs left Siq)
  // --------------------------------------------------------------------------
  function drawSpringCulvertHeadwall(ctx) {
    // Compact solidly contoured semicircular sandstone arch recessed directly into
    // leftCliffEdgeX(y) at y=508..532 (zero tall rectangular hut, zero Bayer smear!)
    const cx = round(channelCenterX(524));
    const archBot = 528;
    const wallTop = siqLeftX(510);

    // 1. Solid contoured sandstone shoulder hugging the curved left cliff toe
    const shoulderPts = [
      [wallTop - 10, 509],
      [cx - 8, 508],
      [cx + 6, 509],
      [cx + 12, 514],
      [cx + 14, 524],
      [cx + 15, archBot + 5],
      [siqLeftX(532) - 8, archBot + 5]
    ];
    fillPoly(ctx, shoulderPts, PAL.rockInk);
    fillPoly(ctx, [
      [wallTop - 9, 510],
      [cx - 8, 509],
      [cx + 5, 510],
      [cx + 11, 515],
      [cx + 13, 524],
      [cx + 14, archBot + 4],
      [siqLeftX(532) - 7, archBot + 4]
    ], PAL.rockDark);

    // Layered horizontal sedimentary rock strata inside the compact headwall
    for (let y = 510; y <= archBot + 3; y += 2) {
      const we = siqLeftX(y);
      const t = (y - 510) / (archBot + 3 - 510);
      const rEdge = round(cx + 5 + smoothstep(0.0, 0.78, t) * 8);
      const lEdge = max(we - 8, cx - 22);
      const bandCol = y <= 512
        ? PAL.rockTerracotta
        : (y <= 514 ? PAL.rockMid : ((y % 6 === 0) ? PAL.rockPlum : PAL.rockRose));
      rect(ctx, lEdge, y, max(2, rEdge - lEdge), 2, bandCol);
    }

    // Compact beveled stone brow coping right over the arch crown (y=508..513)
    rect(ctx, cx - 10, 509, 17, 2, PAL.rockLight);
    rect(ctx, cx - 9, 510, 15, 1, PAL.rockRim);
    rect(ctx, cx - 9, 512, 16, 1, PAL.rockAbyss);

    // 2. Crisp chiseled voussoir masonry ring framing the dark culvert mouth
    for (let ang = 0; ang <= 16; ang++) {
      const a = Math.PI + (ang / 16) * Math.PI;
      const vx = round(cx - 1 + cos(a) * 9);
      const vy = round(archBot - 5 + sin(a) * 7);
      const isKey = ang >= 6 && ang <= 10;
      rect(ctx, vx - 2, vy - 1, 4, 3, isKey ? PAL.chDryRim : PAL.chDryMid);
      rect(ctx, vx - 1, vy - 1, 2, 1, isKey ? PAL.sandBright : PAL.chDryLit);
    }

    // 3. Deep dark recessed arch interior void & wet limestone drip lip
    fillEllipse(ctx, cx - 1, archBot - 4, 7, 6, PAL.ink);
    fillEllipse(ctx, cx - 1, archBot - 3, 5, 5, PAL.chWetAbyss);
    rect(ctx, cx - 8, archBot - 1, 14, 2, PAL.chWetDark);
    rect(ctx, cx - 7, archBot, 12, 1, PAL.chWetRim);

    // 4. Right carved jamb catching subtle golden canyon bounce
    rect(ctx, cx + 8, 515, 4, 16, PAL.chDryMid);
    rect(ctx, cx + 10, 516, 2, 14, PAL.chDryLit);
    rect(ctx, cx + 11, 517, 1, 10, PAL.chDryRim);

    // 5. Crisp 2-3px glistening white-cyan spring trickle into frothy culvert basin
    rect(ctx, cx - 2, archBot - 4, 3, 10, PAL.waterMid);
    rect(ctx, cx - 1, archBot - 3, 2, 9, PAL.waterLit);
    rect(ctx, cx - 1, archBot - 1, 1, 6, PAL.waterSpark);
    rect(ctx, cx, archBot + 3, 1, 4, PAL.waterSpark);

    // 6. Frothy splash basin feeding continuously into the rock-cut trough below
    fillEllipse(ctx, cx, archBot + 5, 7, 3, PAL.waterDeep);
    fillEllipse(ctx, cx, archBot + 5, 5, 2, PAL.waterLit);
    rect(ctx, cx - 2, archBot + 4, 4, 1, PAL.waterSpark);
    rect(ctx, cx + 2, archBot + 6, 2, 1, PAL.waterLit);

    // 7. Grounded sand shoulders tucking right jamb organically onto wadi floor
    drawSoftSandBank(ctx, cx + 9, cx + 25, archBot - 2, 8, false);
  }

  function drawContinuousTerracottaChase(ctx) {
    // One continuous carved cliffside chase housing the Nabataean clay conduit
    // (subtle bell-and-spigot mortar collar rings every ~28px — zero dashed sticks!)
    for (let y = 528; y <= H + 2; y += 1) {
      const cx = channelCenterX(y);
      const hw = channelHalfWidth(y);
      const px = max(189, round(cx - hw - 6));
      const pw = y > 620 ? 7 : 6;
      const collarMod = (y - 528) % 28;
      const isCollar = collarMod <= 2;
      const isSeam = collarMod === 3;
      const drawX = isCollar ? px - 1 : px;
      const drawW = isCollar ? pw + 2 : pw;

      // Dark recessed carved stone chase framing pipe tightly into left cliff
      rect(ctx, drawX - 2, y, drawW + 4, 1, PAL.chWetAbyss);
      if (isSeam) {
        rect(ctx, drawX, y, drawW, 1, PAL.pipeMortar);
        continue;
      }
      // Continuous cylindrical clay shading
      rect(ctx, drawX, y, drawW, 1, PAL.pipeDark);
      rect(ctx, drawX + 1, y, max(2, drawW - 2), 1, isCollar ? PAL.pipeWarm : PAL.pipeMid);
      rect(ctx, drawX + 2, y, max(1, drawW - 4), 1, isCollar ? PAL.pipeLit : PAL.pipeWarm);
      if (isCollar) {
        rect(ctx, drawX + drawW - 2, y, 1, 1, PAL.pipeMortar);
      } else if (hash2D(drawX, y >> 2) > 0.35) {
        rect(ctx, drawX + drawW - 2, y, 1, 1, PAL.pipeLit);
      }
    }
  }

  function drawNabataeanWaterChannel(ctx) {
    // 1. Curved wet sandstone curbs extending organically past y=720
    for (let y = 526; y <= H + 2; y += 2) {
      const cx = channelCenterX(y);
      const hw = channelHalfWidth(y);
      const t = clamp((y - 520) / 200, 0, 1);
      const leftOuter = max(186, round(cx - hw - 10));
      const rightLipX = round(cx + hw);
      const lipW = max(5, round(5 + t * 5));

      // Wet sandstone darkening & contact apron fading gently into plaza sand
      ctx.globalAlpha = 0.24;
      rect(ctx, rightLipX + lipW, y, 6, 2, PAL.sandShadow);
      ctx.globalAlpha = 1;

      // Left carved rock shelf backing the continuous conduit chase
      rect(ctx, leftOuter, y, max(4, round(cx - hw) - leftOuter), 2, PAL.chDryDark);
      rect(ctx, max(188, round(cx - hw) - 8), y, 8, 2, PAL.chWetDark);

      // Right carved sandstone retaining lip / curb separating channel from plaza sand
      rect(ctx, rightLipX, y, lipW, 2, PAL.chWetMid);
      rect(ctx, rightLipX + 2, y, max(2, lipW - 3), 2, PAL.chDryMid);
      if (hash2D(rightLipX, y >> 1) > 0.25) {
        rect(ctx, rightLipX + lipW - 2, y, 2, 2, y > 610 ? PAL.chDryRim : PAL.chDryLit);
      }
      // Subtle chiseled stone block joints every ~18px
      if (y % 18 === 0) {
        rect(ctx, rightLipX, y, lipW + 1, 1, PAL.chWetAbyss);
      }
      // Irregular drifted sand feathers along outer curb edge
      const sandDrift = floor(hash2D(y >> 2, 17.3) * 4);
      if (sandDrift > 0) {
        rect(ctx, rightLipX + lipW, y, sandDrift, 2, y < 580 ? PAL.sandDusk : PAL.sandRose);
      }
    }

    // 2. Wet trough interior walls & cobalt-teal spring water ribbon extending past y=720
    for (let y = 526; y <= H + 2; y += 1) {
      const cx = channelCenterX(y);
      const hw = channelHalfWidth(y);
      const wLeft = round(cx - hw + 2);
      const wRight = round(cx + hw - 1);
      const wSpan = max(4, wRight - wLeft);
      const t = clamp((y - 520) / 200, 0, 1);

      // Dark damp rock recess along inner left trough wall
      rect(ctx, wLeft - 2, y, 2, 1, PAL.chWetAbyss);
      rect(ctx, wLeft - 1, y, 1, 1, PAL.chWetRim);

      // Deep cobalt-teal water edge shading (#2e5466)
      rect(ctx, wLeft, y, wSpan, 1, PAL.waterDeep);

      // Clear mid-stream spring ribbon (#4f8496)
      const midLeft = wLeft + max(1, round(wSpan * 0.18));
      const midW = max(2, round(wSpan * 0.64));
      rect(ctx, midLeft, y, midW, 1, PAL.waterMid);

      // Shimmering sky-reflecting current streaks (#8cc0c7) curving down the trough
      const streamWave = sin(y * 0.28 + t * 5.2) * (wSpan * 0.16);
      const hiX = round(cx + 1 + streamWave);
      const hiLen = max(1, round(2 + t * 3));
      if (hash2D(hiX >> 1, y >> 1) > 0.28) {
        rect(ctx, hiX, y, hiLen, 1, PAL.waterLit);
      }
      if (y % 7 === 0 || (hash2D(y, 89) > 0.88)) {
        rect(ctx, hiX + 1, y, max(1, hiLen - 1), 1, PAL.waterSpark);
      }

      if (y < 556 && y % 5 === 0) {
        rect(ctx, wLeft + 1, y, max(2, round(wSpan * 0.45)), 1, PAL.waterDeep);
      }
      if (hash2D(wRight, y >> 1) > 0.72) {
        rect(ctx, wRight - 1, y, 1, 1, PAL.waterLit);
      }
    }

    // 3. Continuous recessed terracotta pipe chase along left groove
    drawContinuousTerracottaChase(ctx);

    // 4. Shadowed rock-cut spring culvert arch / headwall mouth at top of channel
    drawSpringCulvertHeadwall(ctx);

    // 5. Recessed weathered sandstone foot-slab bridging channel seamlessly
    drawChannelCapSlab(ctx, 594);

    // 6. Damp maidenhair moss tufts pinned strictly to wet stone curb lips
    const mossYs = [548, 578, 616, 646, 682, 706];
    for (let i = 0; i < mossYs.length; i++) {
      const my = mossYs[i];
      const cx = channelCenterX(my);
      const hw = channelHalfWidth(my);
      const mx = (i & 1) === 0 ? round(cx + hw + 1) : round(cx - hw - 1);
      rect(ctx, mx, my, 3, 2, PAL.leafDark);
      rect(ctx, mx + 1, my - 1, 2, 1, i % 2 === 0 ? PAL.leafLight : PAL.leafMid);
    }
  }

  function drawChannelCapSlab(ctx, yTop) {
    const cx = round(channelCenterX(yTop + 6));
    const hw = round(channelHalfWidth(yTop + 6));
    const wallL = siqLeftX(yTop + 5);
    const sx = min(wallL - 3, cx - hw - 5);
    const rightEdge = cx + hw + 6;
    const sw = rightEdge - sx;
    // Recessed stone bank step tying slab smoothly into the left cliff wall
    fillPoly(ctx, [
      [wallL - 6, yTop - 4], [cx - hw - 1, yTop - 3],
      [cx - hw - 1, yTop + 12], [wallL - 6, yTop + 14]
    ], PAL.rockDark);
    rect(ctx, wallL - 5, yTop - 2, max(3, (cx - hw - 2) - (wallL - 5)), 2, PAL.rockRose);
    // Soft cool wet shadow cast on cobalt-teal spring water underneath slab
    ctx.globalAlpha = 0.44;
    rect(ctx, cx - hw + 2, yTop + 10, hw * 2 - 2, 4, PAL.waterDeep);
    rect(ctx, cx - hw + 2, yTop + 10, hw * 2 - 2, 2, PAL.chWetAbyss);
    ctx.globalAlpha = 1;
    // Weathered sandstone crossing slab seated flush with curb and left rock step
    rect(ctx, sx, yTop, sw, 10, PAL.chWetAbyss);
    rect(ctx, sx + 1, yTop, sw - 2, 6, PAL.chDryMid);
    rect(ctx, sx + 1, yTop, sw - 3, 2, PAL.chDryLit);
    rect(ctx, sx + 2, yTop, max(4, sw - 10), 1, PAL.chDryRim);
    rect(ctx, sx + 1, yTop + 6, sw - 2, 3, PAL.chDryDark);
    rect(ctx, sx + round(sw * 0.54), yTop + 1, 1, 8, PAL.chWetAbyss);
    // Tiny drifted sand blending right lip into wadi floor
    rect(ctx, rightEdge - 2, yTop + 1, 4, 3, PAL.sandDusk);
    rect(ctx, rightEdge, yTop + 4, 3, 4, PAL.sandShadow);
  }

  // --------------------------------------------------------------------------
  // Pass 3 Feature 2: Bedouin Tea Hearth Alcove (shifted 26px west -> firepit 986,594)
  // --------------------------------------------------------------------------
  function drawDitheredGlowPool(ctx, cx, cy, rx, ry, intensity) {
    const step = rx >= 24 ? 2 : 1;
    const y0 = floor(cy - ry);
    const y1 = floor(cy + ry);
    const x0 = floor(cx - rx);
    const x1 = floor(cx + rx);
    const invRx2 = 1 / max(1, rx * rx);
    const invRy2 = 1 / max(1, ry * ry);

    for (let y = y0; y <= y1; y += step) {
      const dy = y - cy;
      const ny = dy * dy * invRy2;
      if (ny >= 1) continue;
      for (let x = x0; x <= x1; x += step) {
        const dx = x - cx;
        const dSq = dx * dx * invRx2 + ny;
        if (dSq >= 1) continue;
        const d = Math.sqrt(dSq);
        const falloff = (1 - d) + bayerAt(x >> (step === 2 ? 1 : 0), y >> (step === 2 ? 1 : 0)) * 0.28;
        if (falloff <= 0.14) continue;
        let col = PAL.poolOuter;
        let alpha = 0.08 * intensity;
        if (falloff > 0.72) {
          col = PAL.poolCore;
          alpha = 0.26 * intensity;
        } else if (falloff > 0.48) {
          col = PAL.poolInner;
          alpha = 0.19 * intensity;
        } else if (falloff > 0.28) {
          col = PAL.poolMid;
          alpha = 0.13 * intensity;
        }
        ctx.globalAlpha = clamp(alpha, 0.03, 0.34);
        ctx.fillStyle = col;
        ctx.fillRect(x, y, step, step);
      }
    }
    ctx.globalAlpha = 1;
  }

  function drawBedouinTeaAlcove(ctx) {
    // 1. Organic curved sandstone ledge & feathered sand border (zero stark vertical bar!)
    const padCx = HEARTH_CX;
    const padCy = 595;
    for (let y = 562; y <= 628; y += 2) {
      for (let x = 922; x <= 1054; x += 2) {
        if (x > siqRightX(y) - 4) continue;
        const dx = (x - padCx) / 64;
        const dy = (y - padCy) / 31;
        const n = fbm2(x * 0.06 + 4.1, y * 0.09 + 1.8);
        const dist = dx * dx + dy * dy + (n - 0.5) * 0.34;
        if (dist > 1.05) continue;
        const b = bayerAt(x >> 1, y >> 1);
        if (dist > 0.86) {
          if (1 - (dist - 0.86) / 0.19 > 0.5 + b * 0.8) {
            ctx.globalAlpha = 0.32;
            rect(ctx, x, y, 2, 2, PAL.sandShadow);
          }
        } else {
          ctx.globalAlpha = 0.42;
          rect(ctx, x, y, 2, 2, dist > 0.72 ? PAL.sandAbyss : PAL.sandPlum);
        }
      }
    }
    ctx.globalAlpha = 1;

    // Low rounded stone shelf curbing only along lower-left curve (broken naturally by sand)
    const shelfStones = [
      [931, 586, 5, 3], [928, 597, 6, 3], [931, 610, 5, 3],
      [944, 622, 7, 3], [968, 624, 6, 3], [1004, 624, 7, 3]
    ];
    for (let i = 0; i < shelfStones.length; i++) {
      const st = shelfStones[i];
      if (!isOnFloorSand(st[0], st[1], 4)) continue;
      fillEllipse(ctx, st[0], st[1] + 2, st[2], 2, PAL.ink, 0.36);
      fillEllipse(ctx, st[0], st[1], st[2], st[3], PAL.rockRose);
      rect(ctx, st[0] - 2, st[1] - 2, max(2, st[2] - 2), 1, PAL.rockTerracotta);
    }

    // 2. Widened ~2.13:1 foreshortened Bedouin Kilim Rug centered around (986, 594)
    drawKilimRug34(ctx);

    // 3. Soft Bayer-dithered firelight bounce radiating outward from (986, 594)
    drawDitheredGlowPool(ctx, HEARTH_CX, HEARTH_CY + 1, 52, 23, 1.05);

    // 4. Stacked dry acacia firewood tucked neatly near eastern rug margin
    drawFirewoodBundle(ctx, 1022, 608);

    // 5. Low stuffed Bedouin cushions & slumped khurj resting cleanly on open sand east of fringe
    drawFloorCushion(ctx, 946, 569, 20, 9, PAL.kilimOchre, PAL.kilimCrimson, PAL.kilimOchreLit);
    drawFloorCushion(ctx, 998, 569, 18, 8, PAL.kilimIndigo, PAL.kilimCrimsonLit, PAL.kilimCream);
    drawSaddlebagKhurj(ctx, 1044, 592);

    // 6. Low stone-ring firepit centered EXACTLY at (986, 594)
    drawStoneRingFirepit(ctx, HEARTH_CX, HEARTH_CY);

    // 7. Burnished brass dallah coffee pot, brass tray, finjan cups & small tea kettle
    drawBrassDallah(ctx, 965, 591);
    drawCoffeeTrayAndCups(ctx, 954, 600);
    drawSmallTeaKettle(ctx, 1007, 599);
  }

  function drawKilimRug34(ctx) {
    // True ~2.13:1 foreshortened trapezoid lying flat centered at x=986 (zero cliff overhang!)
    const topY = 572;
    const botY = 618;
    const rugH = botY - topY;

    // Subtle curled-edge contact shadow under rug
    fillPoly(ctx, [
      [941, topY + 2], [1031, topY + 2], [1042, botY + 3], [931, botY + 3]
    ], PAL.ink, 0.38);

    for (let y = topY; y <= botY; y += 1) {
      const t = (y - topY) / rugH;
      const xL = round(942 - t * 10);
      const xR = round(1030 + t * 10);
      const rowW = xR - xL;
      const midX = (xL + xR) * 0.5;

      // Short woven goat-hair fringes lying flat along left & right edges
      if ((y & 3) === 0) {
        rect(ctx, xL - 4, y, 4, 1, (y & 4) === 0 ? PAL.kilimCream : PAL.kilimCrimson);
        rect(ctx, xR + 1, y, 4, 1, (y & 4) === 0 ? PAL.kilimCream : PAL.kilimCrimson);
      }

      for (let x = xL; x <= xR; x += 1) {
        const u = (x - xL) / (rowW || 1);
        const distBorderY = min(y - topY, botY - y);
        const distBorderX = min(x - xL, xR - x);

        let col = PAL.kilimCrimson;
        if (distBorderY <= 1 || distBorderX <= 1) {
          col = PAL.kilimAbyss;
        } else if (distBorderY <= 3 || distBorderX <= 4) {
          col = ((x + y) & 2) === 0 ? PAL.kilimIndigoDark : PAL.kilimOchre;
        } else if (distBorderY === 5 || distBorderX === 6) {
          col = PAL.kilimCream;
        } else if (distBorderY <= 8) {
          // Top & bottom geometric woven stripes compressed ~2:1
          col = ((x >> 2) & 1) === 0 ? PAL.kilimIndigo : PAL.kilimOchre;
        } else {
          // Foreshortened stepped Bedouin diamond lozenge pattern (2x wider than tall!)
          const dx = Math.abs(x - midX) * 0.52;
          const dy = Math.abs(y - (topY + rugH * 0.5));
          const manh = dx + dy;
          const sideDiam = Math.abs(Math.abs(u - 0.5) - 0.28) * 52 + dy * 1.1;

          if (manh < 18) {
            col = manh < 14 ? PAL.kilimIndigoDark : PAL.kilimOchreLit;
          } else if (sideDiam < 8) {
            col = sideDiam < 4 ? PAL.kilimCream : PAL.kilimIndigoLit;
          } else if ((y % 6) === 0) {
            col = PAL.kilimCrimsonDark;
          } else if (((x + y) % 5) === 0 && manh > 20) {
            col = PAL.kilimCrimsonLit;
          }
        }
        // Subtle weave slub variation
        if (col === PAL.kilimCrimson && hash2D(x, y) > 0.78) {
          col = PAL.kilimCrimsonDark;
        }
        ctx.fillStyle = col;
        ctx.fillRect(x, y, 1, 1);
      }
    }
  }

  function drawStoneRingFirepit(ctx, cx, cy) {
    // Ground contact shadow apron under stone ring
    fillEllipse(ctx, cx, cy + 2, 16, 8, PAL.ink, 0.58);
    // Warm dark ash pit interior bed
    fillEllipse(ctx, cx, cy, 12, 6, PAL.ashAbyss);
    fillEllipse(ctx, cx, cy, 10, 5, PAL.ashDark);
    fillEllipse(ctx, cx, cy, 7, 3, PAL.ashMid);

    // Individual ring cobbles around foreshortened ellipse (~2:1 rx=13, ry=6)
    const count = 10;
    for (let i = 0; i < count; i++) {
      const ang = (i / count) * Math.PI * 2 + 0.18;
      // Draw far stones first, near stones later
      if (sin(ang) >= 0) continue;
      drawHearthCobble(ctx, cx + round(cos(ang) * 13), cy + round(sin(ang) * 6), i);
    }

    // Crisscrossed charred acacia twigs & glowing bed of charcoal embers
    drawLine1px(ctx, cx - 7, cy + 1, cx + 6, cy - 2, PAL.woodDark);
    drawLine1px(ctx, cx - 5, cy - 2, cx + 7, cy + 2, PAL.ashAbyss);
    drawLine1px(ctx, cx - 3, cy + 2, cx + 5, cy - 1, PAL.woodLit);
    fillEllipse(ctx, cx, cy, 6, 3, PAL.emberRed);
    fillEllipse(ctx, cx, cy, 4, 2, PAL.emberOrange);
    rect(ctx, cx - 2, cy - 1, 4, 2, PAL.emberBright);
    rect(ctx, cx - 1, cy - 1, 2, 1, PAL.emberCore);
    // Tiny ember sparks peeking between ash chunks
    rect(ctx, cx - 5, cy + 1, 2, 1, PAL.emberOrange);
    rect(ctx, cx + 3, cy + 1, 2, 1, PAL.emberBright);
    rect(ctx, cx - 3, cy - 2, 1, 1, PAL.emberBright);

    // Subtle crisp low flame tongue anchoring the live effects.js fire plume
    rect(ctx, cx - 2, cy - 4, 4, 3, PAL.flameOuter);
    rect(ctx, cx - 1, cy - 5, 2, 3, PAL.flameMid);
    rect(ctx, cx - 1, cy - 3, 2, 2, PAL.flameCore);
    rect(ctx, cx, cy - 2, 1, 1, PAL.flameHot);

    // Near foreground ring cobbles overlapping ash lip cleanly
    for (let i = 0; i < count; i++) {
      const ang = (i / count) * Math.PI * 2 + 0.18;
      if (sin(ang) < 0) continue;
      drawHearthCobble(ctx, cx + round(cos(ang) * 13), cy + round(sin(ang) * 6), i);
    }
  }

  function drawHearthCobble(ctx, sx, sy, idx) {
    const w = (idx & 1) === 0 ? 6 : 5;
    const h = 4;
    const isTop = sy < HEARTH_CY;
    rect(ctx, sx - (w >> 1) - 1, sy - 2, w + 2, h + 1, PAL.ink);
    rect(ctx, sx - (w >> 1), sy - 2, w, h, isTop ? PAL.hearthStoneMid : PAL.hearthStoneDark);
    rect(ctx, sx - (w >> 1), sy - 2, w, 1, PAL.hearthStoneLit);
    // Fire-facing warm amber rim lighting on inner edge
    if (isTop) {
      rect(ctx, sx - (w >> 1) + 1, sy + 1, w - 2, 1, PAL.hearthStoneGlow);
    } else {
      rect(ctx, sx - (w >> 1) + 1, sy - 2, w - 2, 1, PAL.hearthStoneGlow);
    }
  }

  function drawBrassDallah(ctx, cx, cy) {
    // Contact shadow on rug
    fillEllipse(ctx, cx, cy + 5, 5, 2, PAL.ink, 0.55);
    // Flared brass pedestal base
    rect(ctx, cx - 3, cy + 3, 6, 2, PAL.brassDark);
    rect(ctx, cx - 2, cy + 2, 4, 2, PAL.brassMid);
    // Pear-shaped hammered brass belly catching warm firelight on right side
    rect(ctx, cx - 4, cy - 2, 8, 5, PAL.brassDark);
    rect(ctx, cx - 3, cy - 2, 6, 4, PAL.brassMid);
    rect(ctx, cx - 1, cy - 2, 4, 4, PAL.brassWarm);
    rect(ctx, cx + 1, cy - 1, 2, 2, PAL.brassLit);
    rect(ctx, cx + 2, cy - 1, 1, 1, PAL.brassSpec);
    // Narrow neck & domed lid with finial knob
    rect(ctx, cx - 2, cy - 5, 4, 3, PAL.brassWarm);
    rect(ctx, cx - 2, cy - 5, 2, 3, PAL.brassMid);
    rect(ctx, cx - 3, cy - 6, 6, 1, PAL.brassDark);
    rect(ctx, cx - 2, cy - 8, 4, 2, PAL.brassLit);
    rect(ctx, cx, cy - 10, 1, 2, PAL.brassSpec);
    // Graceful curved crescent pouring spout pointing left
    drawLine1px(ctx, cx - 4, cy + 1, cx - 7, cy - 3, PAL.brassMid);
    drawLine1px(ctx, cx - 7, cy - 3, cx - 9, cy - 5, PAL.brassLit);
    drawLine1px(ctx, cx - 4, cy, cx - 6, cy - 3, PAL.brassWarm);
    // Curved rear handle
    rect(ctx, cx + 4, cy - 4, 2, 1, PAL.brassDark);
    rect(ctx, cx + 5, cy - 3, 1, 4, PAL.brassMid);
    rect(ctx, cx + 4, cy + 1, 2, 1, PAL.brassDark);
  }

  function drawCoffeeTrayAndCups(ctx, cx, cy) {
    // Low hammered brass tray in ~2:1 perspective
    fillEllipse(ctx, cx, cy + 1, 8, 4, PAL.ink, 0.45);
    fillEllipse(ctx, cx, cy, 7, 3, PAL.brassDark);
    fillEllipse(ctx, cx, cy, 6, 2, PAL.brassWarm);
    rect(ctx, cx - 2, cy - 1, 4, 1, PAL.brassLit);
    // Two tiny porcelain Arabic finjan cups
    rect(ctx, cx - 4, cy - 3, 3, 3, PAL.cupClay);
    rect(ctx, cx - 4, cy - 3, 3, 1, PAL.cupRim);
    rect(ctx, cx + 1, cy - 2, 3, 3, PAL.cupClay);
    rect(ctx, cx + 1, cy - 2, 3, 1, PAL.cupRim);
  }

  function drawSmallTeaKettle(ctx, cx, cy) {
    fillEllipse(ctx, cx, cy + 4, 4, 2, PAL.ink, 0.48);
    rect(ctx, cx - 3, cy - 1, 6, 5, PAL.brassDark);
    rect(ctx, cx - 2, cy - 1, 4, 4, PAL.brassMid);
    rect(ctx, cx - 2, cy, 2, 2, PAL.brassLit);
    rect(ctx, cx - 1, cy - 3, 2, 2, PAL.brassWarm);
    drawLine1px(ctx, cx - 3, cy + 1, cx - 5, cy - 1, PAL.brassWarm);
    rect(ctx, cx + 3, cy - 1, 1, 3, PAL.brassDark);
  }

  function drawFloorCushion(ctx, x, y, w, h, bodyCol, stripeCol, trimCol) {
    // Contact shadow
    fillEllipse(ctx, x + (w >> 1), y + h, (w >> 1) + 1, 2, PAL.ink, 0.5);
    // Rounded bolster pillow shape
    rect(ctx, x + 1, y, w - 2, h, PAL.ink);
    rect(ctx, x, y + 2, w, h - 4, PAL.ink);
    rect(ctx, x + 1, y + 1, w - 2, h - 2, bodyCol);
    // Stuffed upper highlight catching hearth glow
    rect(ctx, x + 2, y + 1, w - 4, 2, trimCol);
    // Decorative vertical Bedouin woven band stripes
    rect(ctx, x + 5, y + 1, 3, h - 2, stripeCol);
    rect(ctx, x + w - 8, y + 1, 3, h - 2, stripeCol);
    rect(ctx, x + (w >> 1) - 1, y + 2, 2, h - 4, PAL.kilimCream);
    // Tiny corner tassels
    rect(ctx, x - 1, y + h - 3, 2, 2, PAL.kilimOchreLit);
    rect(ctx, x + w - 1, y + h - 3, 2, 2, PAL.kilimOchreLit);
  }

  function drawSaddlebagKhurj(ctx, x, y) {
    // Elongated slumped ~2.4:1 woven camel saddlebag resting cleanly on open sand beside rug
    const cx = x + 10;
    const cy = y + 12;
    fillEllipse(ctx, cx, cy + 4, 11, 2, PAL.ink, 0.42);
    // Resting horizontal pouch (~18px wide x 8px tall, 3-4px clear east of tassel tips)
    fillEllipse(ctx, cx, cy, 9, 4, PAL.ink);
    fillEllipse(ctx, cx, cy, 8, 3, PAL.kilimCrimson);
    fillEllipse(ctx, cx - 1, cy - 1, 6, 2, PAL.kilimCrimsonLit);
    // Curved draped indigo & saffron saddle-weave bands
    rect(ctx, cx - 6, cy - 1, 2, 4, PAL.kilimIndigoDark);
    rect(ctx, cx - 5, cy - 1, 1, 3, PAL.kilimOchreLit);
    rect(ctx, cx + 4, cy - 1, 2, 4, PAL.kilimIndigoDark);
    rect(ctx, cx + 5, cy - 1, 1, 3, PAL.kilimOchreLit);
    rect(ctx, cx - 1, cy - 2, 2, 5, PAL.kilimCream);
    // Short flat-lying goat-hair corner tassels resting on sand
    rect(ctx, cx + 8, cy + 2, 2, 1, PAL.kilimOchreLit);
    rect(ctx, cx + 6, cy + 4, 2, 1, PAL.kilimCream);
  }

  function drawFirewoodBundle(ctx, x, y) {
    fillEllipse(ctx, x + 9, y + 5, 10, 3, PAL.ink, 0.45);
    drawLine1px(ctx, x, y + 4, x + 14, y, PAL.woodDark);
    drawLine1px(ctx, x, y + 3, x + 14, y - 1, PAL.woodLit);
    drawLine1px(ctx, x + 2, y + 6, x + 16, y + 2, PAL.woodDark);
    drawLine1px(ctx, x + 2, y + 5, x + 16, y + 1, PAL.woodMid);
    drawLine1px(ctx, x + 3, y + 1, x + 17, y + 4, PAL.woodDark);
    drawLine1px(ctx, x + 4, y, x + 17, y + 3, PAL.woodLit);
  }

  // --------------------------------------------------------------------------
  // Pass 3 Feature 3: 12 Candle-Lit Nabataean Clay Luminaria + Stepped Pools
  // --------------------------------------------------------------------------
  function drawLuminariaPool(ctx, cx, cy, isForeground) {
    // Softly Bayer-dithered ~2.4:1 foreshortened pool (no crisp bullseye target ovals!).
    // Automatically attenuates opacity in the bright central sunbeam zone.
    const distFromBeam = Math.abs(cx - 646);
    const sunT = clamp(1 - distFromBeam / 245, 0, 1);
    const intensity = 1.0 - sunT * 0.56;
    const rx = isForeground ? 27 : 16;
    const ry = isForeground ? 11 : 6;
    drawDitheredGlowPool(ctx, cx, cy + 1, rx, ry, intensity);
  }

  function drawClayLuminaria(ctx, cx, cy, isForeground) {
    // Ground contact shadow right beneath base
    fillEllipse(ctx, cx, cy + 1, isForeground ? 6 : 4, 2, PAL.ink, 0.55);

    if (isForeground) {
      // Foreground entry path luminaria (~9px wide x 12px tall)
      rect(ctx, cx - 4, cy - 11, 9, 12, PAL.ink);
      rect(ctx, cx - 3, cy - 10, 7, 10, PAL.lumMid);
      // Shaded base & sunlit warm parchment upper rim
      rect(ctx, cx - 3, cy - 2, 7, 2, PAL.lumDark);
      rect(ctx, cx - 3, cy - 10, 7, 3, PAL.lumPaper);
      rect(ctx, cx - 2, cy - 10, 5, 1, PAL.lumPaperGlow);
      // Glowing diamond/arch cutout framing incandescent candle flame
      rect(ctx, cx - 1, cy - 7, 3, 5, PAL.flameOuter);
      rect(ctx, cx, cy - 6, 1, 3, PAL.flameCore);
      rect(ctx, cx - 1, cy - 5, 3, 2, PAL.flameMid);
      rect(ctx, cx, cy - 5, 1, 1, PAL.flameHot);
      // Subtle crinkled clay bag side highlight
      rect(ctx, cx + 3, cy - 9, 1, 7, PAL.lumLit);
      rect(ctx, cx - 3, cy - 9, 1, 7, PAL.lumWarm);
    } else {
      // Distant stylobate row luminaria (~7px wide x 9px tall)
      rect(ctx, cx - 3, cy - 8, 7, 9, PAL.ink);
      rect(ctx, cx - 2, cy - 7, 5, 7, PAL.lumMid);
      rect(ctx, cx - 2, cy - 1, 5, 1, PAL.lumDark);
      rect(ctx, cx - 2, cy - 7, 5, 2, PAL.lumPaper);
      rect(ctx, cx - 1, cy - 7, 3, 1, PAL.lumPaperGlow);
      // Glowing inner candle window
      rect(ctx, cx - 1, cy - 5, 3, 4, PAL.flameOuter);
      rect(ctx, cx, cy - 4, 1, 2, PAL.flameCore);
      rect(ctx, cx, cy - 3, 1, 1, PAL.flameHot);
    }
  }

  function drawAllLuminaria(ctx) {
    // Ground light pools painted first so bodies sit cleanly inside glow
    for (let i = 0; i < LUMINARIA_STYLOBATE.length; i++) {
      drawLuminariaPool(ctx, LUMINARIA_STYLOBATE[i][0], LUMINARIA_STYLOBATE[i][1], false);
    }
    for (let i = 0; i < LUMINARIA_PATH.length; i++) {
      drawLuminariaPool(ctx, LUMINARIA_PATH[i][0], LUMINARIA_PATH[i][1], true);
    }
    // Clay luminaria lanterns
    for (let i = 0; i < LUMINARIA_STYLOBATE.length; i++) {
      drawClayLuminaria(ctx, LUMINARIA_STYLOBATE[i][0], LUMINARIA_STYLOBATE[i][1], false);
    }
    for (let i = 0; i < LUMINARIA_PATH.length; i++) {
      drawClayLuminaria(ctx, LUMINARIA_PATH[i][0], LUMINARIA_PATH[i][1], true);
    }
  }

  // --------------------------------------------------------------------------
  // Pass 3 Feature 4: Sculpted Striated Rose-Plum Sandstone Boulders & Talus
  // --------------------------------------------------------------------------
  function drawSandstoneBoulder(ctx, topPts, botPts, ridgeX, ridgeSlope, seed, lightFromRight, featherRightW) {
    const startX = max(0, round(topPts[0][0]));
    const endX = min(W - 2, round(topPts[topPts.length - 1][0]));
    const fw = featherRightW > 0 ? featherRightW : 0;

    for (let x = startX; x <= endX; x += 2) {
      const ty = round(evalProfile(topPts, x));
      const by = min(H - 1, round(evalProfile(botPts, x)));
      if (by <= ty) continue;
      const colH = by - ty;

      // Crisp 1px plum-ink upper contour silhouette (suppressed where right edge fades into cliff)
      if (fw === 0) {
        rect(ctx, x, ty - 1, 2, 1, PAL.rockInk);
      } else {
        const effRightTop = endX - fbm2(ty * 0.055 + seed, seed * 1.3) * 12;
        if (clamp((effRightTop - x) / fw, 0, 1) >= 0.5) {
          rect(ctx, x, ty - 1, 2, 1, PAL.rockInk);
        }
      }

      for (let y = ty; y <= by; y += 2) {
        let fade = 1;
        if (fw > 0) {
          const effRight = endX - fbm2(y * 0.055 + seed, seed * 1.3) * 12;
          fade = clamp((effRight - x) / fw, 0, 1);
          if (fade + bayerAt(x >> 1, y >> 1) * 0.55 < 0.36) continue;
        }

        const yFrac = (y - ty) / max(1, colH);
        const diagRidge = ridgeX + (y - ty) * ridgeSlope;
        const n1 = fbm2(x * 0.036 + seed, y * 0.042 + seed * 0.7);
        const n2 = fbm2(x * 0.09 - seed * 0.4, y * 0.08 + seed * 1.3);
        const r1 = ridge2(x * 0.045 + seed * 1.1, y * 0.04 + seed * 0.5);

        // Sedimentary Petra sandstone bedding wave striations
        const strata = sin(y * 0.24 + n1 * 3.8 + x * 0.02 + seed);
        const isVeinDark = strata < -0.78 && n2 < 0.55;
        const isVeinOchre = strata > 0.76 && n1 > 0.52;
        const isCrack = r1 < 0.14;

        // Canyon lighting faces inward toward the central golden sunbeam!
        const distRidge = x - diagRidge + (n1 - 0.5) * 16;
        const isLitFace = lightFromRight ? (distRidge >= 0) : (distRidge <= 0);
        const topRim = y <= ty + 4;

        let col;
        if (fw > 0 && fade < 0.65) {
          col = fade < 0.38 ? PAL.rockAbyss : PAL.rockPlum;
        } else if (isCrack || y >= by - 1) {
          col = PAL.rockInk;
        } else if (isVeinDark && !topRim) {
          col = PAL.rockVeinDark;
        } else if (isLitFace) {
          const lv = clamp(
            0.34 + (topRim ? 0.34 : 0) + (isVeinOchre ? 0.18 : 0) +
            (n2 - 0.5) * 0.32 - yFrac * 0.28 + bayerAt(x >> 1, y >> 1) * 0.14,
            0, 0.99
          );
          col = ROCK_LIT_RAMP[min(ROCK_LIT_RAMP.length - 1, floor(lv * ROCK_LIT_RAMP.length))];
        } else {
          const sv = clamp(
            0.30 + (topRim ? 0.22 : 0) + (n1 - 0.5) * 0.28 -
            yFrac * 0.32 + bayerAt(x >> 1, y >> 1) * 0.12,
            0, 0.99
          );
          col = ROCK_SHADOW_RAMP[min(ROCK_SHADOW_RAMP.length - 1, floor(sv * ROCK_SHADOW_RAMP.length))];
        }
        ctx.fillStyle = col;
        ctx.fillRect(x, y, 2, 2);
      }
    }
  }

  // Soft downward-feathered sand drift banking (zero horizontal cutoff scratch line!)
  function drawSoftSandBank(ctx, x0, x1, topY, maxDepth, warm) {
    const span = max(1, x1 - x0);
    for (let x = x0; x <= x1; x += 2) {
      const u = (x - x0) / span;
      const taper = sin(u * Math.PI);
      const depth = (2 + fbm2(x * 0.04 + 1.2, topY * 0.03) * maxDepth) * taper;
      const id = round(depth);
      for (let dy = 0; dy < id; dy += 1) {
        const v = dy / max(1, id);
        if ((1 - v) + bayerAt(x >> 1, (topY + dy) >> 1) * 0.55 < 0.32) continue;
        ctx.globalAlpha = clamp((1 - v) * 0.48, 0.08, 0.48);
        const col = v < 0.28
          ? (warm ? PAL.sandMid : PAL.sandShadow)
          : (v < 0.65 ? (warm ? PAL.sandRose : PAL.sandDusk) : PAL.sandPlum);
        rect(ctx, x, topY + dy, 2, 1, col);
      }
    }
    ctx.globalAlpha = 1;
  }

  // Organic rounded sandstone scree stone seated flat on the sand plane
  function drawRoundedScreeStone(ctx, cx, cy, rx, ry, lightFromRight) {
    fillEllipse(ctx, cx, cy + ry - 1, rx + 1, max(1, round(ry * 0.55)), PAL.sandAbyss, 0.52);
    fillEllipse(ctx, cx, cy, rx, ry, PAL.rockInk);
    fillEllipse(ctx, cx, cy, max(1, rx - 1), max(1, ry - 1), PAL.rockDark);
    const shift = lightFromRight ? 1 : -1;
    fillEllipse(ctx, cx + shift, cy - 1, max(1, rx - 2), max(1, ry - 2), PAL.rockRose);
    if (rx >= 4) {
      rect(ctx, cx + (lightFromRight ? 0 : -rx + 2), cy - max(1, ry - 1), max(2, rx - 2), 1, PAL.rockTerracotta);
    }
  }

  // Sculpted angular faceted sandstone talus mass with Bayer-feathered cliff blend
  // (no repeating horizontal brick stripes, no hard vertical cut against cliff void!)
  function drawFeatheredTalusMass(ctx, y0, y1, innerPts, outerFadeW, ridgeOffset, ridgeSlope, seed, side) {
    const isRight = side === 'right';
    for (let y = y0; y <= y1; y += 2) {
      const t = (y - y0) / max(1, y1 - y0);
      // Taper gently at both top & bottom ends so no blunt horizontal cap ever forms
      const endTaper = smoothstep(0.0, 0.22, t) * smoothstep(1.0, 0.84, t);
      const wallEdge = isRight ? siqRightX(y) : siqLeftX(y);
      const innerX = round(evalProfile(innerPts, y));
      const outerEdge = isRight ? wallEdge + outerFadeW : wallEdge - outerFadeW;
      const xStart = isRight ? innerX : outerEdge;
      const xEnd = isRight ? outerEdge : innerX;
      const span = max(1, xEnd - xStart);

      for (let x = xStart; x <= xEnd; x += 2) {
        const uInner = isRight ? (x - xStart) / span : (xEnd - x) / span;
        const uWall = isRight
          ? clamp((outerEdge - x) / max(1, outerFadeW), 0, 1)
          : clamp((x - outerEdge) / max(1, outerFadeW), 0, 1);

        // Multi-scale angular rock noise & fracture cracks (matches foreground boulder craft)
        const n1 = fbm2(x * 0.042 + seed, y * 0.046 + seed * 0.7);
        const n2 = fbm2(x * 0.095 - seed * 0.4, y * 0.088 + seed * 1.2);
        const r1 = ridge2(x * 0.052 + seed * 1.1, y * 0.048 + seed * 0.5);
        const bayer = bayerAt(x >> 1, y >> 1);

        // Organic Bayer-feathered taper at inner sand toe and upper/lower ends
        const toeKeep = clamp(uInner * 3.8, 0, 1) * (0.35 + 0.65 * endTaper);
        if (uInner < 0.24 && toeKeep + bayer * 0.42 < 0.34) continue;
        if (endTaper < 0.35 && endTaper + bayer * 0.45 < 0.28) continue;

        // Bayer-feathered melt into deep outer cliff shadow (zero hard right/left edge!)
        const inWallBand = isRight ? (x > wallEdge - 4) : (x < wallEdge + 4);
        if (inWallBand) {
          const melt = uWall * 0.92 + bayer * 0.38;
          if (melt < 0.22) continue;
          ctx.globalAlpha = clamp(uWall * 0.95, 0.14, 1);
          rect(ctx, x, y, 2, 2, melt < 0.52 ? PAL.rockAbyss : PAL.sandAbyss);
          ctx.globalAlpha = 1;
          continue;
        }

        // Diagonal geological facet ridge angled away from sunlit canyon core
        const diagRidge = (isRight ? innerX + ridgeOffset : innerX - ridgeOffset) + (y - y0) * ridgeSlope;
        const isLitFacet = isRight
          ? (x - diagRidge + (n1 - 0.5) * 14 <= 0)
          : (x - diagRidge + (n1 - 0.5) * 14 >= 0);
        const isCrack = r1 < 0.155;
        const topSlope = t < 0.24;

        let col;
        if (isCrack) {
          col = PAL.rockInk;
        } else if (uInner < 0.20) {
          col = PAL.sandShadow;
        } else if (isLitFacet && uWall > 0.32) {
          const lv = clamp(
            0.30 + (topSlope ? 0.22 : 0) + (n2 - 0.5) * 0.36 -
            t * 0.24 - uInner * 0.22 + bayer * 0.14,
            0, 0.99
          );
          col = ROCK_LIT_RAMP[min(ROCK_LIT_RAMP.length - 1, floor(lv * ROCK_LIT_RAMP.length))];
        } else {
          const sv = clamp(
            0.28 + (topSlope ? 0.12 : 0) + (n1 - 0.5) * 0.30 -
            t * 0.28 - uInner * 0.32 + bayer * 0.12,
            0, 0.99
          );
          col = ROCK_SHADOW_RAMP[min(ROCK_SHADOW_RAMP.length - 1, floor(sv * ROCK_SHADOW_RAMP.length))];
        }
        rect(ctx, x, y, 2, 2, col);
      }
    }
    ctx.globalAlpha = 1;
  }

  // Bayer-feathered drifted sand apron crossing smoothly over lateral cliff-to-floor seams
  function drawLateralCliffDrift(ctx, y0, y1, side, inwardSpan, wallOverlap) {
    const isRight = side === 'right';
    for (let y = y0; y <= y1; y += 2) {
      const edge = isRight ? siqRightX(y) : siqLeftX(y);
      const wave = (fbm2(y * 0.038 + (isRight ? 7.4 : 1.9), 3.1) - 0.5) * 10;
      const inSpan = max(4, round(inwardSpan + wave));
      const xStart = isRight ? edge - inSpan : edge - wallOverlap;
      const xEnd = isRight ? edge + wallOverlap : edge + inSpan;
      for (let x = xStart; x <= xEnd; x += 2) {
        const distFromEdge = isRight ? (edge - x) / max(1, inSpan) : (x - edge) / max(1, inSpan);
        const fade = distFromEdge >= 0 ? (1 - distFromEdge) : (1 + distFromEdge * 0.5);
        // Gently ease drift around Bedouin hearth & khurj so rug reads vividly
        let hearthEase = 1;
        if (isRight) {
          const hdx = (x - (HEARTH_CX + 6)) / 66;
          const hdy = (y - HEARTH_CY) / 32;
          hearthEase = clamp((hdx * hdx + hdy * hdy) * 0.72, 0.08, 1);
        }
        if (fade * hearthEase + bayerAt(x >> 1, y >> 1) * 0.52 < 0.34) continue;
        ctx.globalAlpha = clamp(fade * hearthEase * 0.42, 0.06, 0.42);
        const col = Math.abs(distFromEdge) < 0.25 ? PAL.sandAbyss : (distFromEdge > 0.5 ? PAL.sandDusk : PAL.sandShadow);
        rect(ctx, x, y, 2, 2, col);
      }
    }
    ctx.globalAlpha = 1;
  }

  function drawMidgroundTalusAndDrifts(ctx) {
    // 1. Four irregular overlapping diagonally sloped sandstone talus masses on right cliff
    //    (all clear east of Bedouin rug 932..1040, fringe 1044, and khurj 1045..1065;
    //    right edges Bayer-feather smoothly into dark cliff shadow!)
    //    Upper recess spur tapering softly into floor at y=506..568 (zero blunt cap)
    drawFeatheredTalusMass(
      ctx, 506, 568,
      [[506, 1044], [520, 1034], [536, 1028], [552, 1036], [568, 1054]],
      20, 11, 0.18, 19.3, 'right'
    );
    //    Mid-wall low apron recessed safely east of khurj (x>=1068)
    drawFeatheredTalusMass(
      ctx, 562, 622,
      [[562, 1062], [580, 1069], [598, 1070], [612, 1066], [622, 1060]],
      20, 6, 0.08, 37.8, 'right'
    );
    //    Lower-mid bay spur curving organically toward east sand bank
    drawFeatheredTalusMass(
      ctx, 616, 672,
      [[616, 1062], [634, 1052], [652, 1048], [672, 1058]],
      22, 12, -0.16, 53.2, 'right'
    );
    //    Deep lower bank overlapping behind sculpted right foreground corner boulder
    drawFeatheredTalusMass(
      ctx, 654, 720,
      [[654, 1056], [676, 1046], [696, 1040], [720, 1034]],
      24, 14, -0.22, 73.6, 'right'
    );

    // 2. Left lateral cliff-to-channel faceted rock apron blending Siq toe into trough chase
    drawFeatheredTalusMass(
      ctx, 526, 720,
      [[526, 232], [568, 224], [620, 212], [676, 204], [720, 198]],
      16, 6, -0.04, 67.5, 'left'
    );

    // 3. Organic Bayer-feathered drifted sand crossing smoothly over BOTH lateral cliff edges
    drawLateralCliffDrift(ctx, 514, 720, 'right', 20, 12);
    drawLateralCliffDrift(ctx, 524, 720, 'left', 14, 8);

    // 4. Sparse rounded accent scree stones nestled along base transitions
    const rightAccentStones = [
      [1044, 548, 6, 3], [1052, 558, 7, 3], [1054, 632, 8, 4],
      [1042, 640, 6, 3], [1062, 666, 6, 3], [1058, 694, 7, 3]
    ];
    for (let i = 0; i < rightAccentStones.length; i++) {
      const s = rightAccentStones[i];
      if (!isOnFloorSand(s[0], s[1], 3) || isInWalkablePlaza(s[0], s[1])) continue;
      drawRoundedScreeStone(ctx, s[0], s[1], s[2], s[3], false);
    }

    const leftSandStones = [
      [256, 666, 4, 2], [248, 680, 5, 3], [245, 694, 4, 2], [262, 706, 5, 3],
      [246, 713, 6, 3], [276, 712, 4, 2]
    ];
    for (let i = 0; i < leftSandStones.length; i++) {
      const st = leftSandStones[i];
      if (!isOnFloorSand(st[0], st[1], 4)) continue;
      drawRoundedScreeStone(ctx, st[0], st[1], st[2], st[3], true);
    }

    // 5. Undulating Bayer-feathered rose-sand aprons banked against BOTH flanking cliff toes
    //    following Pass 1 cliffBaseY(x) per column (ZERO horizontal y=508/520 scratch seam!)
    drawCliffToeSandApron(ctx, 248, 394, 16);
    drawCliffToeSandApron(ctx, 888, 1044, 18);
    drawSoftSandBank(ctx, 1028, 1068, 540, 12, false);
    drawSoftSandBank(ctx, 1034, 1074, 626, 12, false);
  }

  function drawCliffToeSandApron(ctx, x0, x1, maxDepth) {
    const span = max(1, x1 - x0);
    for (let x = x0; x <= x1; x += 2) {
      const u = (x - x0) / span;
      const taper = sin(u * Math.PI);
      const topY = cliffFloorY(x);
      const depth = (3 + fbm2(x * 0.045 + 2.3, topY * 0.03) * maxDepth) * (0.25 + 0.75 * taper);
      const id = round(depth);
      for (let dy = 0; dy < id; dy += 1) {
        const v = dy / max(1, id);
        if ((1 - v) + bayerAt(x >> 1, (topY + dy) >> 1) * 0.55 < 0.30) continue;
        ctx.globalAlpha = clamp((1 - v) * 0.50, 0.08, 0.50);
        const col = v < 0.24 ? PAL.sandAbyss : (v < 0.55 ? PAL.sandDusk : PAL.sandRose);
        rect(ctx, x, topY + dy, 2, 1, col);
      }
    }
    ctx.globalAlpha = 1;
  }

  function drawForegroundFramingBoulders(ctx) {
    // Broad curved layered sandstone boulders melting naturally into the right cliff wall
    const rightCornerX = siqRightX(708);
    if (isOnFloorSand(rightCornerX - 18, 706, 6)) {
      fillEllipse(ctx, rightCornerX - 24, 717, 42, 7, PAL.ink, 0.46);
      drawSandstoneBoulder(
        ctx,
        [
          [rightCornerX - 58, 720], [rightCornerX - 48, 705],
          [rightCornerX - 32, 695], [rightCornerX - 16, 686],
          [rightCornerX + 2, 676], [rightCornerX + 26, 668]
        ],
        [[rightCornerX - 58, 720], [rightCornerX + 26, 720]],
        rightCornerX - 22, -0.20, 57.1, false, 28
      );
      drawSandstoneBoulder(
        ctx,
        [
          [rightCornerX - 78, 720], [rightCornerX - 64, 709],
          [rightCornerX - 44, 704], [rightCornerX - 26, 708],
          [rightCornerX - 18, 720]
        ],
        [[rightCornerX - 78, 720], [rightCornerX - 18, 720]],
        rightCornerX - 50, -0.15, 71.8, false
      );
      drawSoftSandBank(ctx, rightCornerX - 84, rightCornerX - 10, 711, 10, false);
    }

    // Left foreground sand-bank boulders tucked cleanly east of the channel curb (x>=244)
    if (isOnFloorSand(262, 710, 6)) {
      fillEllipse(ctx, 266, 718, 26, 6, PAL.ink, 0.44);
      drawSandstoneBoulder(
        ctx,
        [[242, 718], [250, 704], [268, 700], [284, 706], [292, 718]],
        [[242, 720], [292, 720]],
        266, 0.2, 29.7, true
      );
      drawSoftSandBank(ctx, 240, 298, 712, 8, false);
    }

    // Low rounded foreground scree pebbles anchored near the sand-bank boulders
    const pebbles = [
      [296, 708, true], [306, 714, true], [252, 672, true],
      [rightCornerX - 74, 710, false], [rightCornerX - 60, 692, false],
      [rightCornerX - 24, 674, false], [rightCornerX - 46, 662, false]
    ];
    for (let i = 0; i < pebbles.length; i++) {
      const px = pebbles[i][0];
      const py = pebbles[i][1];
      if (!isOnFloorSand(px, py, 4) || isInWalkablePlaza(px, py)) continue;
      drawRoundedScreeStone(ctx, px, py, 3 + (i & 1), 2, pebbles[i][2]);
    }
  }

  // --------------------------------------------------------------------------
  // Pass 3 Feature 5: Sparse Arid Desert Oleander, Acacia Shrub & Dry Grass
  // (Strictly OUTSIDE walkable plaza x=275..985, y=524..655 & camel lane!)
  // --------------------------------------------------------------------------
  function drawOleanderBush(ctx, cx, cy, scale, withFlowers, seed) {
    const r = round(8 * scale);
    // Subtle grounded contact shadow
    fillEllipse(ctx, cx, cy + 2, r + 2, max(2, round(3 * scale)), PAL.ink, 0.45);
    // Slender branching stems radiating upward
    drawLine1px(ctx, cx, cy + 1, cx - round(4 * scale), cy - round(6 * scale), PAL.woodDark);
    drawLine1px(ctx, cx, cy + 1, cx + round(4 * scale), cy - round(7 * scale), PAL.woodMid);
    drawLine1px(ctx, cx, cy + 1, cx, cy - round(9 * scale), PAL.woodDark);

    // Lance-shaped dusty sage-olive oleander leaf clusters
    const sprays = 7;
    for (let i = 0; i < sprays; i++) {
      const ang = -2.65 + (i / (sprays - 1)) * 2.15 + (hash2D(i, seed) - 0.5) * 0.2;
      const dist = (4 + hash2D(seed, i) * 6) * scale;
      const lx = cx + round(cos(ang) * dist);
      const ly = cy - round(2 * scale) + round(sin(ang) * dist * 0.85);
      const shade = i < 3 ? PAL.leafDark : (i < 5 ? PAL.leafMid : PAL.leafLight);
      rect(ctx, lx - 2, ly - 1, 5, 3, PAL.leafAbyss);
      rect(ctx, lx - 1, ly - 1, 4, 2, shade);
      rect(ctx, lx, ly - 2, 2, 2, i > 4 ? PAL.leafRim : PAL.leafLight);
      // Individual pointed lance blade tips
      drawLine1px(ctx, lx, ly, lx + round(cos(ang) * 4), ly + round(sin(ang) * 4), shade);

      // Muted rose desert oleander blossoms
      if (withFlowers && (i === 1 || i === 3 || i === 5)) {
        rect(ctx, lx - 1, ly - 2, 3, 2, PAL.oleanderDark);
        rect(ctx, lx, ly - 2, 2, 2, PAL.oleanderMid);
        rect(ctx, lx, ly - 2, 1, 1, PAL.oleanderLit);
      }
    }
  }

  function drawAridAcaciaShrub(ctx, cx, cy) {
    // Low gnarled desert acacia tucked far east on rocky shoulder (never blocks sightlines)
    fillEllipse(ctx, cx, cy + 3, 18, 4, PAL.ink, 0.44);
    // Twisting woody trunk & forked horizontal boughs
    drawLine1px(ctx, cx, cy + 2, cx - 2, cy - 10, PAL.woodDark);
    drawLine1px(ctx, cx + 1, cy + 2, cx - 1, cy - 10, PAL.woodMid);
    drawLine1px(ctx, cx - 1, cy - 8, cx - 14, cy - 16, PAL.woodDark);
    drawLine1px(ctx, cx - 1, cy - 9, cx + 12, cy - 17, PAL.woodDark);
    drawLine1px(ctx, cx - 2, cy - 10, cx - 4, cy - 19, PAL.woodMid);

    // Wide flat wispy desert acacia canopy tiers
    fillEllipse(ctx, cx - 12, cy - 17, 10, 3, PAL.leafAbyss);
    fillEllipse(ctx, cx - 12, cy - 18, 9, 3, PAL.leafDark);
    fillEllipse(ctx, cx - 13, cy - 19, 7, 2, PAL.leafMid);

    fillEllipse(ctx, cx + 10, cy - 18, 11, 3, PAL.leafAbyss);
    fillEllipse(ctx, cx + 10, cy - 19, 10, 3, PAL.leafDark);
    fillEllipse(ctx, cx + 9, cy - 20, 7, 2, PAL.leafMid);

    fillEllipse(ctx, cx - 1, cy - 21, 14, 4, PAL.leafAbyss);
    fillEllipse(ctx, cx - 1, cy - 22, 13, 3, PAL.leafDark);
    fillEllipse(ctx, cx - 2, cy - 23, 11, 2, PAL.leafMid);
    fillEllipse(ctx, cx - 3, cy - 24, 7, 1, PAL.leafLight);
    rect(ctx, cx - 8, cy - 24, 3, 1, PAL.leafRim);
    rect(ctx, cx + 2, cy - 21, 3, 1, PAL.leafLight);
  }

  function drawDryGrassTuft(ctx, cx, cy, blades, seed) {
    for (let i = 0; i < blades; i++) {
      const spread = (i - (blades - 1) * 0.5) * 2.2;
      const h = 4 + floor(hash2D(i + seed, seed * 1.7) * 6);
      const lean = spread < 0 ? -1 : 1;
      const col = (i & 1) === 0 ? PAL.grassMid : PAL.grassLight;
      const tipCol = hash2D(i * 3, seed) > 0.5 ? PAL.grassSun : PAL.grassLight;
      for (let s = 0; s < h; s++) {
        const bx = cx + round(spread) + (s > 3 ? lean : 0) + (s > 6 ? lean : 0);
        const by = cy - s;
        ctx.fillStyle = s === 0 ? PAL.grassDark : (s === h - 1 ? tipCol : col);
        ctx.fillRect(bx, by, 1, 1);
      }
    }
  }

  function drawAridDesertFlora(ctx) {
    // ALL flora strictly anchored onto flat sandy wadi floor margins inside
    // [leftCliffEdgeX(y)+8 .. rightCliffEdgeX(y)-8] and outside walkable plaza + camel lane!
    if (isOnFloorSand(1032, 676, 20) && !isInWalkablePlaza(1032, 676)) {
      drawAridAcaciaShrub(ctx, 1032, 676);
    }

    // Desert oleander bushes sipping moisture beside left channel bank & flat east sand bank
    const oleanders = [
      [266, 686, 0.92, true, 12.1],
      [298, 706, 0.80, true, 24.5],
      [996, 698, 0.92, true, 48.3],
      [1050, 646, 0.78, false, 61.7]
    ];
    for (let i = 0; i < oleanders.length; i++) {
      const o = oleanders[i];
      if (!isOnFloorSand(o[0], o[1], 12) || isInWalkablePlaza(o[0], o[1]) || isInCamelLane(o[0], o[1])) {
        continue;
      }
      drawOleanderBush(ctx, o[0], o[1], o[2], o[3], o[4]);
    }

    // Sparse dry straw grass tufts strictly on flat sandy margins (zero vertical rock wall tufts!)
    const tufts = [
      [256, 668, 4], [282, 698, 5], [322, 708, 4], [248, 709, 4],
      [978, 668, 5], [1012, 708, 5], [1048, 694, 4], [1058, 666, 4], [962, 696, 5]
    ];
    for (let i = 0; i < tufts.length; i++) {
      const tx = tufts[i][0];
      const ty = tufts[i][1];
      if (!isOnFloorSand(tx, ty, 8) || isInWalkablePlaza(tx, ty) || isInCamelLane(tx, ty)) continue;
      drawDryGrassTuft(ctx, tx, ty, tufts[i][2], 100 + i * 7);
    }
  }

  // --------------------------------------------------------------------------
  // Pass 3 Feature 6: Curved Bayer-Dithered Siq Canyon Shadows & Sunbeam Sheen
  // (Zero ruler-straight diagonal shadow triangles!)
  // --------------------------------------------------------------------------
  function drawSiqRimShadowsAndSunbeam(ctx) {
    // 1. Soft curved Bayer-dithered golden-rose sunbeam floor wash (~32 deg shaft)
    for (let y = 514; y < H; y += 2) {
      const depthT = (y - 514) / 206;
      const beamCx = 646 + depthT * 52;
      const beamHW = 162 + depthT * 62;
      const wallL = siqLeftX(y);
      const wallR = siqRightX(y);
      const x0 = max(wallL, floor((beamCx - beamHW) / 2) * 2);
      const x1 = min(wallR, floor((beamCx + beamHW) / 2) * 2);

      for (let x = x0; x <= x1; x += 2) {
        const edgeDist = Math.abs(x - beamCx) / beamHW;
        if (edgeDist > 1) continue;
        const wob = (fbm2(x * 0.02 + 5.1, y * 0.03 + 2.4) - 0.5) * 0.18;
        const w = 1 - edgeDist + wob;
        const b = bayerAt(x >> 1, y >> 1);
        if (w + b * 0.45 > 0.36) {
          ctx.globalAlpha = 0.05;
          ctx.fillStyle = w > 0.62 ? PAL.sunTint : PAL.sunRose;
          ctx.fillRect(x, y, 2, 2);
        }
      }
    }
    ctx.globalAlpha = 1;

    // 2. Curved, noise-modulated, Bayer-dithered canyon rim shadows echoing jagged Siq walls
    for (let y = 512; y < H; y += 2) {
      const t = (y - 512) / 208;
      const wallL = siqLeftX(y);
      const wallR = siqRightX(y);
      const jagL = (ridge2(y * 0.024 + 1.3, 3.7) - 0.5) * 24 + (fbm2(y * 0.05 + 8.1, 2.2) - 0.5) * 18;
      const jagR = (ridge2(y * 0.022 + 9.4, 5.1) - 0.5) * 28 + (fbm2(y * 0.048 + 4.3, 7.6) - 0.5) * 20;

      // Left shadow curves organically inward from jagged left Siq wall rim
      const reachL = 36 + t * 58 + sin(t * 2.4 + 0.3) * 14 + jagL;
      const endL = min(wallR - 10, round(wallL + reachL));
      for (let x = max(0, (wallL - 4) & ~1); x <= endL; x += 2) {
        const u = clamp((x - wallL) / max(1, reachL), 0, 1);
        const penumbra = (1 - u) + bayerAt(x >> 1, y >> 1) * 0.42;
        if (penumbra < 0.28) continue;
        ctx.globalAlpha = u < 0.38 ? 0.19 : 0.10;
        ctx.fillStyle = u < 0.30 ? PAL.ink : PAL.shadowPlum;
        ctx.fillRect(x, y, 2, 2);
      }

      // Right shadow echoes jagged right Siq wall (softens near Bedouin hearth at 986,594)
      const reachR = 40 + t * 68 + cos(t * 2.1 + 0.7) * 16 + jagR;
      const startR = max(wallL + 10, round(wallR - reachR));
      for (let x = startR; x <= min(W - 2, wallR + 4); x += 2) {
        const u = clamp((wallR - x) / max(1, reachR), 0, 1);
        const hearthDx = (x - HEARTH_CX) / 56;
        const hearthDy = (y - HEARTH_CY) / 34;
        const hearthEase = clamp((hearthDx * hearthDx + hearthDy * hearthDy) * 0.65, 0.2, 1);
        const penumbra = (1 - u) * hearthEase + bayerAt(x >> 1, y >> 1) * 0.42;
        if (penumbra < 0.28) continue;
        ctx.globalAlpha = (u < 0.36 ? 0.20 : 0.10) * hearthEase;
        ctx.fillStyle = u < 0.28 ? PAL.ink : PAL.shadowPlum;
        ctx.fillRect(x, y, 2, 2);
      }
    }
    ctx.globalAlpha = 1;
  }

  // --------------------------------------------------------------------------
  // Pass 3 Main Entry Point
  // --------------------------------------------------------------------------
  function drawPetraForeground(ctx) {
    drawMidgroundTalusAndDrifts(ctx);
    drawForegroundFramingBoulders(ctx);
    drawAridDesertFlora(ctx);
    // Cast Siq wall rim shadows & sunbeam dust BEFORE water highlights, hearth &
    // luminaria so spring water, firelight, and candles shine vividly through shadow
    drawSiqRimShadowsAndSunbeam(ctx);
    drawNabataeanWaterChannel(ctx);
    drawBedouinTeaAlcove(ctx);
    drawAllLuminaria(ctx);
    ctx.globalAlpha = 1;
  }

  // --------------------------------------------------------------------------
  // Register Petra 3-Pass Backdrop Composition
  // --------------------------------------------------------------------------
  PC.SceneComposer.defineBackdrop('petra', function (composer, cfg, kits) {
    // Ensure cfg.regions entries are registered upfront before mask compilation
    ensureConfigRegions(composer.mask, cfg);

    composer.pass(1, 'layout-and-masks', function (ctx, mask, c, k) {
      ensureConfigRegions(mask || composer.mask, c || cfg);
      const passes = PC.PetraPasses;
      if (passes && passes.pass1) {
        invokeSiblingPass(passes.pass1, ctx, mask || composer.mask, c || cfg, k || kits);
      }
      ctx.globalAlpha = 1;
    });

    composer.pass(2, 'structures-and-foliage', function (ctx, mask, c, k) {
      // Ground-Before-Buildings Seam Rule: paint sculpted wadi floor surface
      // (y=508..720) BEFORE pass2 so Al-Khazneh's stylobate & 4-step stairs
      // sit seamlessly on the sandy floor with zero horizontal cut seam.
      drawWadiFloorBase(ctx);

      const passes = PC.PetraPasses;
      if (passes && passes.pass2) {
        invokeSiblingPass(passes.pass2, ctx, mask || composer.mask, c || cfg, k || kits);
      }

      // Crisp ambient contact shadow grounding stylobate & stairs along y=512..518
      drawTreasuryContactShadow(ctx);
      ctx.globalAlpha = 1;
    });

    composer.pass(3, 'micro-details-and-fixtures', function (ctx) {
      drawPetraForeground(ctx);
      ctx.globalAlpha = 1;
    });
  });
})(window);
