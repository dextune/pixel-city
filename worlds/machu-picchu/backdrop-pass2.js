/* ==========================================================================
   World Pack: Machu Picchu, Peru — backdrop-pass2.js
   Postcard Citadel & Cascading Curved Andenes Architecture Pass (1280x720)
   - Key light: upper-right Andean morning sunlight (bright chartreuse grass
     tops, warm gray-ochre sunlit stone faces, cool recessed undercuts).
   - Locked 1280x720 landmark regions:
     1. Intihuatana Pyramid / Temple Hill    (x=320..540,  y=186..258)
     2. 11 Cascading Curved Andenes Terraces (x=55..670,   y=205..625)
        + Cloud-forest cliff drop-off        (x=0..210,    y=310..625)
        + Diagonal Inca Stone Stairway       (x=462..588,  y=232..372)
     3. Sunken Emerald Main Plaza Lawn       (x=665..1240, y=285..445)
        (open llama grazing band at x=740..1080, y=336..382)
     4. Eastern Urban Sector                 (x=755..1280, y=215..365)
        + Roofless pitched-gable stone houses
        + Curved Sun Temple / Torreon        (x=960..1070, y=250..345)
        + Thatched Guardian's Wayrana hut    (x=1135..1245,y=238..330)
   - Zero-GC, integer coordinates, pure hex palette tokens only.
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  PC.MachuPicchuPasses = PC.MachuPicchuPasses || {};

  const hash = PC.MathUtils.hash2D;
  const SK = PC.ShaderKit;
  const round = Math.round;
  const floor = Math.floor;
  const max = Math.max;
  const min = Math.min;
  const clamp = SK && SK.clamp ? SK.clamp : function (v, lo, hi) {
    return v < lo ? lo : (v > hi ? hi : v);
  };

  // Curated Machu Picchu daylight postcard palette
  const C = {
    // Structural pixel separation & deep crevices
    ink: '#24211e',
    crevice: '#2c2824',
    deepVoid: '#1a1a18',
    interiorDark: '#2e2b27',
    shadowUndercut: '#302d28',

    // Warm gray-ochre dry-stone Inca granite masonry
    stoneDeep: '#47433c',
    stoneShade: '#5d574c',
    stoneCool: '#70695d',
    stoneMid: '#8a806e',
    stoneWarm: '#a69880',
    stoneLit: '#c2b294',
    stoneRim: '#dcd0b4',
    stoneGold: '#ede0c2',

    // Natural dark-grey Andean bedrock supporting Torreon
    rockDeep: '#2e3438',
    rockShade: '#42484c',
    rockMid: '#5b6060',
    rockLit: '#797c74',
    rockRim: '#9b9a8a',

    // Luminous sunlit chartreuse-emerald Andenes terrace turf
    turfDeep: '#3d6f18',
    turfDark: '#4f8820',
    turfBase: '#5c9c26',
    turfMid: '#8cc936',
    turfLit: '#bce04a',
    turfSun: '#daf070',

    // Central sunken emerald Main Plaza lawn
    plazaEdge: '#4f8d24',
    plazaLow: '#68ab2e',
    plazaMid: '#8fd03c',
    plazaLit: '#b8e350',
    plazaSun: '#d4ef74',

    // Deep Andean cloud-forest canyon drop-off foliage
    forestVoid: '#10241c',
    forestDeep: '#1a3826',
    forestDark: '#264d30',
    forestMid: '#376938',
    forestLit: '#4e8a40',
    forestRim: '#76b04a',

    // Golden highland ichhu grass thatch roof & aged timber
    thatchDeep: '#5b4322',
    thatchShade: '#7a5a2e',
    thatchMid: '#9c7739',
    thatchWarm: '#bf9448',
    thatchLit: '#deb65e',
    thatchRim: '#f3d688',
    timberDark: '#382519',
    timberMid: '#5c3d26',
    timberLit: '#845b3a',

    // Subtle Andean moss & pale lichen flecks
    mossDark: '#2f5422',
    mossMid: '#4c7a2e',
    mossLit: '#75a63e',
    lichenPale: '#a8b08a'
  };

  /* ------------------------------------------------------------------------
     Shared Low-Level Integer Pixel Primitives
     ------------------------------------------------------------------------ */

  // Jagged, irregular multi-tone 16-bit pixel-art Andean cloud-forest canopy cluster
  // (Zero smooth ovals/spheres: crisp stepped leaf teeth, sunlit upper-left moss tips, deep shadow base)
  function drawJaggedCanopy(ctx, cx, cy, rx, ry, seed, shade, dark, mid, lit, tip) {
    const ix = round(cx);
    const iy = round(cy);
    const rxi = max(3, round(rx));
    const ryi = max(2, round(ry));

    // Irregular stepped sub-lobes forming an authentic ragged jungle silhouette
    const lobes = 5;
    for (let l = 0; l < lobes; l++) {
      const a = (l / lobes) * Math.PI * 2 + hash(seed + l * 7, iy) * 0.7;
      const offX = round(Math.cos(a) * rxi * (l === 0 ? 0 : 0.44));
      const offY = round(Math.sin(a) * ryi * (l === 0 ? -0.18 : 0.34));
      const lrx = max(3, round(rxi * (l === 0 ? 0.62 : 0.42 + hash(seed, l * 13) * 0.24)));
      const lry = max(2, round(ryi * (l === 0 ? 0.60 : 0.38 + hash(l * 11, seed) * 0.24)));

      for (let dy = -lry; dy <= lry; dy++) {
        const ny = dy / max(1, lry);
        const rawHw = lrx * Math.sqrt(max(0, 1 - ny * ny));
        const jagL = round((hash(seed + dy * 5 + l * 17, ix) - 0.35) * 3);
        const jagR = round((hash(ix + l * 19, seed + dy * 7) - 0.35) * 3);
        const x0 = ix + offX - max(1, floor(rawHw) + jagL);
        const x1 = ix + offX + max(1, floor(rawHw) + jagR);
        const w = x1 - x0;
        if (w <= 0) continue;
        const py = iy + offY + dy;

        // Deep shadowed base & silhouette
        ctx.fillStyle = shade;
        ctx.fillRect(x0, py, w, 1);

        // Rich dark-emerald mid-body receding slightly upward
        if (dy < lry * 0.62 && w >= 3) {
          const mw = max(2, round(w * 0.82));
          ctx.fillStyle = dark;
          ctx.fillRect(x0, py, mw, 1);
        }

        // Crisp mid-green foliage teeth on upper two-thirds
        if (dy < lry * 0.12 && w >= 3) {
          const fw = max(2, round(w * 0.68));
          ctx.fillStyle = mid;
          ctx.fillRect(x0, py, fw, 1);
        }

        // Sunlit upper-left moss highlights
        if (dy < -lry * 0.15 && w >= 3) {
          const lw = max(1, round(w * 0.44));
          ctx.fillStyle = lit;
          ctx.fillRect(x0, py, lw, 1);
        }

        // Single-cluster mossy chartreuse rim teeth at very top-left crown
        if (tip && dy <= -lry * 0.65 && w >= 2) {
          const tw = max(1, round(w * 0.28));
          ctx.fillStyle = tip;
          ctx.fillRect(x0, py, tw, 1);
        }
      }
    }

    // Crisp ragged 1px dark undercut notches and leaf-tip pixel flecks
    const flecks = max(4, round(rxi * 0.4));
    for (let f = 0; f < flecks; f++) {
      const fx = ix - rxi + floor(hash(seed + f * 23, ix) * (rxi * 2));
      const fy = iy - ryi + floor(hash(iy, seed + f * 29) * (ryi * 2));
      const h = hash(fx, fy);
      if (fy < iy - 1 && fx < ix + 2 && h > 0.48) {
        ctx.fillStyle = tip || lit;
        ctx.fillRect(fx, fy, 2, 1);
      } else if (fy > iy + 1 && h < 0.42) {
        ctx.fillStyle = C.forestVoid;
        ctx.fillRect(fx, fy, 2, 1);
      }
    }
  }

  // Backward-compatible alias for small shrub tufts
  function drawFoliagePuff(ctx, cx, cy, rx, ry, shade, mid, lit, rim) {
    drawJaggedCanopy(ctx, cx, cy, rx, ry, (round(cx) * 7 + round(cy) * 13), shade, mid, lit, rim || lit, rim);
  }

  // Hand-fitted polygonal dry-stone Inca ashlar wall with optional batter
  function drawIncaAshlarWall(g, x, y, w, h, opts) {
    const o = opts || {};
    const { ctx, poly, line, ink } = g;
    const batter = o.batter || 0;
    const seed = o.seed || (x * 13 + y);
    const shaded = !!o.shaded;
    const cyclopean = !!o.cyclopean;
    const mossProb = o.mossProb !== undefined ? o.mossProb : 0.18;

    const tl = x + batter;
    const tr = x + w - batter;
    const bl = x;
    const br = x + w;

    poly([[tl, y], [tr, y], [br, y + h], [bl, y + h]], C.crevice, ink);

    let cy = y + 1;
    let row = 0;
    while (cy < y + h - 1) {
      const progress = (cy - y) / max(1, h);
      const baseCourseH = cyclopean ? (progress > 0.5 ? 7 : 6) : (progress > 0.55 ? 6 : 4);
      const ch = min(baseCourseH + (hash(seed + row * 7, cy) > 0.6 ? 1 : 0), y + h - 1 - cy);
      if (ch <= 1) break;

      const tTop = (cy - y) / max(1, h);
      const rowLeft = round(tl - batter * tTop) + 1;
      const rowRight = round(tr + batter * tTop) - 1;
      const offset = (row & 1) ? (cyclopean ? 6 : 4) : 0;

      let bx = rowLeft - offset;
      let colIdx = 0;
      while (bx < rowRight) {
        const bwRaw = cyclopean
          ? 8 + floor(hash(bx + seed, row * 5 + colIdx) * 9)
          : 6 + floor(hash(bx + seed, row * 5 + colIdx) * 7);
        const sx = max(rowLeft, bx);
        const ex = min(rowRight, bx + bwRaw - 1);
        const sw = ex - sx;
        if (sw >= 2) {
          const n = hash(sx * 3 + seed, cy * 5 + row);
          const litFactor = (sx - rowLeft) / max(1, rowRight - rowLeft);
          let stoneCol;
          if (shaded) {
            stoneCol = n > 0.62 ? C.stoneCool : (n > 0.28 ? C.stoneShade : C.stoneDeep);
          } else if (litFactor > 0.66 && n > 0.28) {
            stoneCol = n > 0.72 ? C.stoneLit : C.stoneWarm;
          } else {
            stoneCol = n > 0.74 ? C.stoneWarm : (n > 0.34 ? C.stoneMid : C.stoneCool);
          }

          ctx.fillStyle = stoneCol;
          ctx.fillRect(sx, cy, sw, ch);

          // Upper catchlight bevel
          ctx.fillStyle = shaded ? C.stoneCool : (litFactor > 0.5 ? C.stoneRim : C.stoneLit);
          ctx.fillRect(sx + 1, cy, max(1, sw - 1), 1);

          // Subtle right catchlight on sunlit stones
          if (!shaded && sw >= 4) {
            ctx.fillStyle = litFactor > 0.58 ? C.stoneGold : C.stoneLit;
            ctx.fillRect(ex - 1, cy, 1, max(1, ch - 1));
          }

          // Bottom recessed stone bevel
          ctx.fillStyle = shaded ? C.crevice : C.stoneShade;
          ctx.fillRect(sx, cy + ch - 1, sw, 1);

          // Occasional moss/lichen flecks
          const m = hash(sx + 53, cy + seed);
          if (m < mossProb * 0.5) {
            ctx.fillStyle = C.mossMid;
            ctx.fillRect(sx, cy + ch - 1, min(3, sw), 1);
          } else if (m > 0.92 && sw >= 4) {
            ctx.fillStyle = C.lichenPale;
            ctx.fillRect(sx + 1, cy + 1, 2, 1);
          }
        }
        bx += bwRaw;
        colIdx++;
      }

      if (cy + ch < y + h - 1) {
        ctx.fillStyle = C.crevice;
        ctx.fillRect(rowLeft, cy + ch, max(1, rowRight - rowLeft), 1);
      }
      cy += ch + 1;
      row++;
    }

    if (batter > 0) {
      line(tl, y, bl, y + h, ink, 1);
      line(tr, y, br, y + h, ink, 1);
    }
    if (o.coping) {
      ctx.fillStyle = ink;
      ctx.fillRect(tl - 1, y - 2, tr - tl + 3, 3);
      ctx.fillStyle = shaded ? C.stoneCool : C.stoneLit;
      ctx.fillRect(tl, y - 1, tr - tl + 1, 2);
      ctx.fillStyle = shaded ? C.stoneMid : C.stoneRim;
      ctx.fillRect(tl + 1, y - 1, max(1, tr - tl - 1), 1);
    }
  }

  // Authentic Inca trapezoidal doorway or window opening
  function drawTrapezoidOpening(g, cx, baseY, botW, topW, h, opts) {
    const o = opts || {};
    const { ctx, poly, line, ink } = g;
    const topY = baseY - h;
    const hb = botW >> 1;
    const ht = topW >> 1;

    // Monolithic granite lintel above opening
    const lintelW = topW + (o.lintelPad || 4);
    const lintelH = o.lintelH || 3;
    ctx.fillStyle = ink;
    ctx.fillRect(cx - (lintelW >> 1) - 1, topY - lintelH, lintelW + 2, lintelH + 1);
    ctx.fillStyle = C.stoneWarm;
    ctx.fillRect(cx - (lintelW >> 1), topY - lintelH + 1, lintelW, lintelH - 1);
    ctx.fillStyle = C.stoneRim;
    ctx.fillRect(cx - (lintelW >> 1), topY - lintelH + 1, lintelW, 1);

    poly([
      [cx - ht, topY],
      [cx + ht, topY],
      [cx + hb, baseY],
      [cx - hb, baseY]
    ], o.fill || C.deepVoid, ink);

    if (o.litJamb) {
      line(cx - ht + 1, topY + 1, cx - hb + 1, baseY - 1, C.stoneWarm, 1);
    }
    if (o.sill) {
      ctx.fillStyle = ink;
      ctx.fillRect(cx - hb - 1, baseY, botW + 2, 2);
      ctx.fillStyle = C.stoneLit;
      ctx.fillRect(cx - hb, baseY, botW, 1);
    }
  }

  // Steep golden ichhu thatched gable roof with strict midpoint symmetry
  function drawIchhuRoof(g, x, eaveY, w, peakY, depthX, liftY, overhang) {
    const { ctx, poly, line, ink } = g;
    const cx = x + (w >> 1);
    const ov = overhang || 5;
    const lx = x - ov;
    const rx = x + w + ov;
    const ridgeFarX = cx - depthX;
    const ridgeFarY = peakY - liftY;
    const eaveFarX = lx - depthX;
    const eaveFarY = eaveY - liftY;

    // 1. Shaded 3/4 left receding thatch roof slope
    if (depthX > 0) {
      poly([
        [cx, peakY],
        [ridgeFarX, ridgeFarY],
        [eaveFarX, eaveFarY],
        [lx, eaveY]
      ], C.thatchDeep, ink);

      const tiers = max(3, floor((eaveY - peakY) / 7));
      for (let i = 1; i < tiers; i++) {
        const t = i / tiers;
        const x0 = round(ridgeFarX + (eaveFarX - ridgeFarX) * t);
        const y0 = round(ridgeFarY + (eaveFarY - ridgeFarY) * t);
        const x1 = round(cx + (lx - cx) * t);
        const y1 = round(peakY + (eaveY - peakY) * t);
        line(x0 + 1, y0, x1 - 1, y1, C.thatchShade, 1);
        line(x0 + 1, y0 + 1, x1 - 1, y1 + 1, C.timberDark, 1);
      }
    }

    // 2. Front gable roof mass
    poly([
      [cx, peakY],
      [lx, eaveY],
      [rx, eaveY]
    ], C.thatchMid, ink);

    // Sunlit right slope
    poly([
      [cx, peakY],
      [cx + 1, eaveY],
      [rx, eaveY]
    ], C.thatchWarm);

    // Layered horizontal ichhu straw courses with strict midpoint symmetry
    const courseStep = 5;
    for (let ry = peakY + courseStep; ry < eaveY - 1; ry += courseStep) {
      const t = (ry - peakY) / max(1, eaveY - peakY);
      const sx = round(cx + (lx - cx) * t) + 1;
      const ex = round(cx + (rx - cx) * t) - 1;
      if (ex - sx < 3) continue;
      ctx.fillStyle = C.thatchDeep;
      ctx.fillRect(sx, ry, ex - sx, 1);
      const mid = round((sx + ex) * 0.5);
      ctx.fillStyle = C.thatchLit;
      ctx.fillRect(mid, ry - 1, max(1, ex - mid), 1);
      for (let tx = sx + 2; tx < ex - 2; tx += 4) {
        const h = hash(tx, ry);
        ctx.fillStyle = tx > mid
          ? (h > 0.55 ? C.thatchRim : C.thatchLit)
          : (h > 0.55 ? C.thatchMid : C.thatchShade);
        ctx.fillRect(tx, ry - 3, 1, 3);
      }
    }

    line(cx, peakY, rx, eaveY, C.thatchRim, 2);
    line(cx, peakY - 1, rx + 1, eaveY, ink, 1);
    line(cx, peakY, lx, eaveY, C.thatchShade, 2);
    line(cx, peakY - 1, lx - 1, eaveY, ink, 1);

    if (depthX > 0) {
      line(ridgeFarX, ridgeFarY - 1, cx, peakY - 1, C.thatchLit, 2);
      line(ridgeFarX, ridgeFarY - 2, cx, peakY - 2, C.thatchRim, 1);
      ctx.fillStyle = C.timberDark;
      ctx.fillRect(cx - 2, peakY - 2, 5, 3);
      ctx.fillStyle = C.timberLit;
      ctx.fillRect(cx - 1, peakY - 2, 3, 1);
    }

    // Overhanging cut straw fringe + dark under-eave shadow
    ctx.fillStyle = ink;
    ctx.fillRect(lx + 2, eaveY + 1, rx - lx - 4, 2);
    for (let ex = lx; ex <= rx; ex += 2) {
      const len = 2 + (hash(ex, eaveY) > 0.52 ? 2 : 0);
      ctx.fillStyle = ex > cx ? C.thatchLit : C.thatchShade;
      ctx.fillRect(ex, eaveY - 1, 2, len);
    }
  }

  /* ------------------------------------------------------------------------
     1. Left Cloud-Forest Cliff Drop-Off Backing (x = 0..220, organic taper)
        No flat horizontal top cut: tapers diagonally into Pass 1 canyon!
     ------------------------------------------------------------------------ */

  function drawLeftCliffBacking(ctx) {
    // Organic diagonal canyon contour starting narrow near upper spur (y=266)
    // and widening downward into the foreground cliffside drop-off.
    for (let y = 266; y <= 626; y++) {
      const t = (y - 266) / 360;
      const diagSlope = 212 + t * 102;
      // Taper left cliff edge organically away from sky/canyon on upper rows
      const topFade = t < 0.18 ? (t / 0.18) : 1;
      const jag = (hash(y * 5, 43) - 0.5) * 18 + Math.sin(t * 7.5) * 10;
      const leftStart = t < 0.18 ? round((1 - topFade) * 170 + jag * 0.4) : 0;
      const rightEnd = round(diagSlope - t * 145 + jag);
      const x0 = max(0, leftStart);
      const x1 = max(x0, rightEnd);
      if (x1 <= x0) continue;

      const span = x1 - x0;
      ctx.fillStyle = C.forestVoid;
      ctx.fillRect(x0, y, span, 1);

      // Stepped dark-emerald rock & moss strata bands
      const bandW = max(10, round(span * 0.48));
      ctx.fillStyle = C.forestDeep;
      ctx.fillRect(x0, y, bandW, 1);
      if (hash(y * 3, 91) > 0.32) {
        ctx.fillStyle = C.forestDark;
        ctx.fillRect(x0, y, max(6, round(bandW * 0.58)), 1);
      }
      // Subtle rocky slate cliff peek near upper sheer drop-off
      if (t > 0.12 && t < 0.55 && hash(y * 7, 13) > 0.68) {
        ctx.fillStyle = C.rockDeep;
        ctx.fillRect(x0 + 4, y, min(14, round(span * 0.22)), 1);
      }
    }

    // Crisp jagged multi-tone pixel-art cloud-forest canopy mounds clinging to slope
    const mounds = [
      [182, 304, 24, 13, 301], [142, 326, 28, 15, 313], [104, 348, 30, 17, 329],
      [68,  372, 32, 18, 341], [34,  398, 34, 19, 353], [12,  432, 28, 18, 367],
      [88,  412, 26, 15, 379], [52,  448, 32, 18, 391], [26,  486, 30, 19, 409],
      [76,  488, 24, 14, 421], [44,  528, 34, 20, 433], [16,  564, 32, 19, 449],
      [62,  580, 28, 16, 461], [28,  608, 32, 18, 479], [86,  612, 24, 14, 491]
    ];
    for (let i = 0; i < mounds.length; i++) {
      const m = mounds[i];
      drawJaggedCanopy(ctx, m[0], m[1], m[2], m[3], m[4],
        C.forestVoid, C.forestDeep, C.forestDark, C.forestMid, C.forestLit);
    }
  }

  /* ------------------------------------------------------------------------
     2. Intihuatana Pyramid / Temple Hill (x = 320..540, y = 186..258)
     ------------------------------------------------------------------------ */

  function drawIntihuatanaHill(g) {
    const { ctx, poly, line, ink } = g;

    // Stepped earthen green summit shoulder cradling the sanctuary ruins
    poly([
      [320, 242],
      [348, 214],
      [410, 198],
      [468, 202],
      [518, 220],
      [542, 258],
      [318, 258]
    ], C.turfDark, ink);
    poly([
      [340, 228],
      [388, 204],
      [452, 202],
      [500, 218],
      [524, 236],
      [338, 240]
    ], C.turfBase);
    poly([
      [384, 206],
      [446, 203],
      [496, 216],
      [472, 224],
      [392, 220]
    ], C.turfMid);

    // Lower retaining platform spanning x=326..534, y=236..258
    drawIncaAshlarWall(g, 326, 236, 208, 22, {
      batter: 4,
      seed: 401,
      cyclopean: true,
      mossProb: 0.24
    });
    // Sunlit green grass bench topping lower platform
    ctx.fillStyle = ink;
    ctx.fillRect(327, 232, 206, 5);
    ctx.fillStyle = C.turfBase;
    ctx.fillRect(328, 233, 204, 3);
    ctx.fillStyle = C.turfLit;
    ctx.fillRect(360, 233, 162, 2);
    ctx.fillStyle = C.turfSun;
    ctx.fillRect(420, 233, 94, 1);

    // Upper sanctuary platform x=362..498, y=214..233
    drawIncaAshlarWall(g, 362, 214, 136, 20, {
      batter: 3,
      seed: 419,
      cyclopean: true,
      coping: true,
      mossProb: 0.2
    });
    // Shaded left sanctuary wall return
    poly([
      [365, 214],
      [350, 220],
      [348, 234],
      [362, 234]
    ], C.stoneShade, ink);

    // Flanking small ruined Inca shrine wall on upper-right crest
    drawIncaAshlarWall(g, 456, 202, 34, 13, {
      batter: 2,
      seed: 433,
      mossProb: 0.14
    });
    drawTrapezoidOpening(g, 473, 213, 8, 6, 8, { lintelPad: 2, lintelH: 2 });

    // Flanking ruined dry-stone parapet on upper-left crest
    drawIncaAshlarWall(g, 372, 203, 30, 12, {
      batter: 2,
      seed: 441,
      shaded: true,
      mossProb: 0.16
    });
    drawTrapezoidOpening(g, 387, 213, 7, 5, 7, { lintelPad: 2, lintelH: 2 });

    // Green summit grass pad beneath Intihuatana stone
    ctx.fillStyle = C.turfMid;
    ctx.fillRect(402, 210, 54, 4);
    ctx.fillStyle = C.turfLit;
    ctx.fillRect(410, 210, 42, 2);

    // Carved Intihuatana plinth & iconic solar hitching-post stone silhouette (y=186..212)
    // Stepped broad base block
    poly([
      [410, 212],
      [414, 202],
      [444, 202],
      [448, 212]
    ], C.stoneWarm, ink);
    ctx.fillStyle = C.stoneShade;
    ctx.fillRect(412, 204, 10, 7);
    ctx.fillStyle = C.stoneLit;
    ctx.fillRect(424, 203, 18, 3);
    ctx.fillStyle = C.stoneRim;
    ctx.fillRect(428, 203, 14, 1);

    // Vertical carved granite gnomon pillar rising cleanly to y=186
    poly([
      [424, 202],
      [425, 187],
      [432, 186],
      [435, 188],
      [436, 202]
    ], C.stoneLit, ink);
    ctx.fillStyle = C.stoneShade;
    ctx.fillRect(425, 189, 3, 12);
    ctx.fillStyle = C.stoneGold;
    ctx.fillRect(432, 188, 3, 13);
    line(425, 187, 432, 186, C.stoneGold, 1);

    // Natural summit foliage tufts anchoring hill into mountain backdrop
    drawFoliagePuff(ctx, 352, 232, 10, 6, C.forestDeep, C.forestMid, C.forestLit, C.turfLit);
    drawFoliagePuff(ctx, 502, 232, 12, 6, C.forestDark, C.forestMid, C.turfMid, C.turfSun);
    drawFoliagePuff(ctx, 526, 240, 8, 5, C.forestDeep, C.forestDark, C.forestMid, null);
  }

  /* ------------------------------------------------------------------------
     3. Central Sunken Emerald Main Plaza Lawn (x = 665..1240, y = 285..445)
        Framed by 3 stepped Inca stone terrace walls rising to the right.
     ------------------------------------------------------------------------ */

  function drawMainPlazaLawn(g) {
    const { ctx, poly, line, ink } = g;

    // 1. Main sunlit lime-emerald meadow floor (clean open expanse for grazing llamas!)
    poly([
      [620, 318],
      [940, 290],
      [1280, 330],
      [1280, 445],
      [645, 445]
    ], C.plazaLow, ink);

    // Stepped bright sunlit emerald diagonal turf bands across the meadow
    poly([
      [655, 336],
      [930, 304],
      [1185, 336],
      [1190, 412],
      [660, 412]
    ], C.plazaMid);

    // Luminous sunlit lime-emerald centerpiece (grazing zone x=740..1080, y=336..382)
    poly([
      [702, 344],
      [924, 318],
      [1112, 340],
      [1106, 394],
      [698, 396]
    ], C.plazaLit);

    // Peak morning highlight stripe sweeping gently across lawn
    poly([
      [760, 348],
      [950, 330],
      [1082, 346],
      [1070, 376],
      [762, 378]
    ], C.plazaSun);

    // Subtle pixel grass turf dither flecks (very gentle so llamas pop cleanly)
    for (let i = 0; i < 160; i++) {
      const gx = 678 + floor(hash(i * 11, 701) * 480);
      const gy = 316 + floor(hash(709, i * 17) * 116);
      if (gx >= 738 && gx <= 1082 && gy >= 334 && gy <= 384) {
        if (hash(gx, gy) > 0.7) {
          ctx.fillStyle = C.plazaLit;
          ctx.fillRect(gx, gy, 3, 1);
        }
      } else {
        ctx.fillStyle = hash(gx, gy) > 0.45 ? C.plazaMid : C.plazaEdge;
        ctx.fillRect(gx, gy, 3, 1);
      }
    }

    // 2. Three crisp stepped Inca stone terrace retaining walls extending cleanly to x=1280
    // Step 1 (outermost lower plaza riser, diagonal right flank)
    drawSteppedDiagonalWall(g, 995, 318, 1280, 362, 13, 611);
    poly([
      [995, 308],
      [1280, 352],
      [1280, 362],
      [995, 318]
    ], C.plazaLit, ink);

    // Step 2 (middle plaza terrace wall rising right to edge)
    drawSteppedDiagonalWall(g, 1020, 298, 1280, 340, 12, 623);
    poly([
      [1020, 288],
      [1280, 330],
      [1280, 340],
      [1020, 298]
    ], C.plazaMid, ink);

    // Step 3 (upper terrace border beneath Eastern Urban Sector, running flush to x=1280)
    drawSteppedDiagonalWall(g, 745, 294, 1280, 320, 12, 637);
    poly([
      [745, 286],
      [1280, 312],
      [1280, 320],
      [745, 294]
    ], C.plazaLow, ink);

    // Lower lawn stone apron retaining lip tying cleanly across to x=1280
    drawSteppedDiagonalWall(g, 665, 428, 1280, 424, 14, 649);
    line(665, 427, 1280, 423, C.plazaSun, 1);
  }

  // Helper: angled dry-stone Inca terrace riser between two endpoints
  function drawSteppedDiagonalWall(g, x0, y0, x1, y1, wallH, seed) {
    const { ctx, ink } = g;
    const dx = max(1, x1 - x0);
    for (let x = x0; x <= x1; x++) {
      const t = (x - x0) / dx;
      const topY = round(y0 + (y1 - y0) * t);
      const botY = topY + wallH;

      // Crisp 1px top & bottom ink bevels
      ctx.fillStyle = ink;
      ctx.fillRect(x, topY, 1, 1);
      ctx.fillRect(x, botY, 1, 1);

      // Recessed dark undercut directly below turf lip
      ctx.fillStyle = C.shadowUndercut;
      ctx.fillRect(x, topY + 1, 1, 2);

      // Coursed polygonal ashlar vertical slices
      for (let py = topY + 3; py < botY; py++) {
        const course = floor((py - topY) / 4);
        const jointX = (course & 1) ? 4 : 0;
        const blockIdx = floor((x + jointX) / 8);
        const isJoint = ((x + jointX) % 8 === 0) || ((py - topY) % 4 === 0);
        if (isJoint) {
          ctx.fillStyle = C.crevice;
        } else {
          const n = hash(blockIdx * 7 + seed, course * 13);
          ctx.fillStyle = n > 0.72 ? C.stoneLit : (n > 0.36 ? C.stoneWarm : C.stoneMid);
        }
        ctx.fillRect(x, py, 1, 1);
      }
    }
  }

  /* ------------------------------------------------------------------------
     4. Eastern Urban Sector (x = 755..1280, y = 215..365)
        - Authentic roofless pitched-gable Inca dry-stone houses
        - Curved Sun Temple (Torreon) masonry (x = 960..1070, y = 250..345)
        - Thatched Guardian's Wayrana hut (x = 1135..1245, y = 238..330)
     ------------------------------------------------------------------------ */

  // Authentic 3/4 angled Machu Picchu roofless dry-stone house with eroded roofline
  // style: 'tallGable' | 'eroded' | 'stepped' (avoids identical triangular silhouettes)
  function drawIncaGableHouse(g, x, baseY, w, wallH, gableH, seed, doors, style) {
    const { ctx, poly, line, ink } = g;
    const wallTop = baseY - wallH;
    const peakY = wallTop - gableH;
    const depthX = 14;
    const liftY = 8;

    // 1. Recessed shaded inner back wall & dark roofless interior cavity
    poly([
      [x - depthX + 2, wallTop - liftY + 2],
      [x + w - depthX - 2, wallTop - liftY + 2],
      [x + w - 4, baseY],
      [x + 4, baseY]
    ], C.interiorDark, ink);
    // Faint sunlit masonry courses on visible inner back wall
    for (let iy = wallTop - liftY + 6; iy < wallTop + 8; iy += 5) {
      line(x - depthX + 4, iy, x + w - depthX - 5, iy, C.stoneDeep, 1);
    }

    // 2. 3/4 shaded left return wall receding upward-left
    poly([
      [x, wallTop],
      [x - depthX, wallTop - liftY],
      [x - depthX, baseY - liftY],
      [x, baseY]
    ], C.stoneShade, ink);
    for (let ly = wallTop + 5; ly < baseY - 2; ly += 5) {
      const t = (ly - wallTop) / max(1, wallH);
      line(x - depthX + 1, round(wallTop - liftY + (baseY - wallTop) * t), x - 1, ly, C.crevice, 1);
    }

    // 3. Varied eroded / pitched left gable end silhouette
    if (style === 'tallGable') {
      poly([
        [x, wallTop],
        [x - 4, peakY + 2],
        [x - 9, peakY],
        [x - depthX, wallTop - liftY]
      ], C.stoneMid, ink);
      line(x - 9, peakY, x, wallTop, C.stoneRim, 1);
      // Small blind niche inside left inner gable
      ctx.fillStyle = C.deepVoid;
      ctx.fillRect(x - 8, wallTop - 4, 4, 6);
    } else if (style === 'eroded') {
      // Partially crumbled stepped gable crest
      poly([
        [x, wallTop],
        [x - 3, wallTop - floor(gableH * 0.65)],
        [x - 7, wallTop - floor(gableH * 0.5)],
        [x - 10, wallTop - floor(gableH * 0.85)],
        [x - depthX, wallTop - liftY]
      ], C.stoneMid, ink);
      line(x - 10, wallTop - floor(gableH * 0.85), x - 3, wallTop - floor(gableH * 0.65), C.stoneLit, 1);
    } else {
      // Low stepped ruined wall parapet
      poly([
        [x, wallTop],
        [x - 4, wallTop - 6],
        [x - 10, wallTop - 9],
        [x - depthX, wallTop - liftY]
      ], C.stoneCool, ink);
      line(x - 10, wallTop - 9, x, wallTop, C.stoneLit, 1);
    }

    // 4. Front polygonal dry-stone masonry wall
    drawIncaAshlarWall(g, x, wallTop, w, wallH, {
      batter: 2,
      seed: seed,
      coping: style !== 'eroded',
      mossProb: 0.18
    });

    // Subtle eroded top notch cut on weathered house wall
    if (style === 'eroded') {
      ctx.fillStyle = C.interiorDark;
      ctx.fillRect(x + round(w * 0.48), wallTop - 1, 9, 4);
      ctx.fillStyle = ink;
      ctx.fillRect(x + round(w * 0.48), wallTop + 3, 9, 1);
    }

    // 5. Right inner angled wall edge with varied silhouette
    const rX = x + w - 2;
    if (style === 'tallGable') {
      poly([
        [rX, wallTop],
        [rX - 6, peakY + 3],
        [rX - 11, peakY + 6],
        [rX - 15, wallTop]
      ], C.stoneWarm, ink);
      line(rX - 6, peakY + 3, rX, wallTop, C.stoneGold, 1);
    } else if (style === 'eroded') {
      poly([
        [rX, wallTop],
        [rX - 5, wallTop - floor(gableH * 0.55)],
        [rX - 12, wallTop - 3],
        [rX - 14, wallTop]
      ], C.stoneWarm, ink);
      line(rX - 5, wallTop - floor(gableH * 0.55), rX, wallTop, C.stoneRim, 1);
    } else {
      poly([
        [rX, wallTop],
        [rX - 7, wallTop - 7],
        [rX - 13, wallTop - 4],
        [rX - 14, wallTop]
      ], C.stoneLit, ink);
    }

    // Gable peg stones & stone shadows
    ctx.fillStyle = C.stoneShade;
    ctx.fillRect(x + 8, wallTop + 3, 2, 2);
    ctx.fillRect(rX - 6, wallTop - 4, 2, 2);

    // 6. Recessed trapezoidal doorways with inner depth shadows
    const count = doors || 2;
    for (let i = 0; i < count; i++) {
      const dx = round(x + ((i + 0.5) / count) * w);
      drawTrapezoidOpening(g, dx, baseY - 1, 10, 7, max(10, floor(wallH * 0.54)), {
        lintelPad: 4,
        lintelH: 3,
        litJamb: true
      });
      // Cast interior doorway shadow wedge
      ctx.fillStyle = C.ink;
      ctx.fillRect(dx - 3, baseY - max(9, floor(wallH * 0.5)) + 2, 3, max(7, floor(wallH * 0.45)));
    }
  }

  // Curved Sun Temple (Torreon) masonry anchored onto sculpted faceted granite bedrock
  function drawSunTempleTorreon(g) {
    const { ctx, poly, line, ink } = g;
    // Locked bounds: x = 960..1070, y = 250..345
    const x0 = 964;
    const x1 = 1066;
    const w = x1 - x0;
    const wallTop = 266;
    const wallBot = 312;

    // 1. Naturally sculpted faceted granite bedrock outcrop (lit from upper-left!)
    poly([
      [956, 345], [960, 324], [972, 310], [984, 304],
      [1002, 307], [1022, 302], [1044, 306], [1058, 315],
      [1069, 328], [1072, 345]
    ], C.rockMid, ink);

    // Upper-left sunlit granite facets (layered planes matching curved upper ashlar)
    poly([[960, 324], [972, 310], [984, 304], [996, 318], [976, 330]], C.rockLit);
    poly([[972, 310], [984, 304], [992, 312], [978, 316]], C.rockRim);
    poly([[962, 323], [971, 313], [976, 319], [967, 328]], C.stoneLit);
    poly([[984, 316], [998, 309], [1006, 322], [988, 330]], C.rockLit);
    poly([[1002, 307], [1022, 302], [1026, 318], [1004, 322]], C.rockLit);
    poly([[1012, 305], [1022, 302], [1023, 310], [1010, 313]], C.rockRim);
    poly([[976, 330], [998, 324], [1006, 336], [982, 341]], C.rockMid);
    poly([[984, 327], [994, 325], [996, 329], [985, 331]], C.stoneWarm);

    // Lower-right shadowed granite planes & fractured ledges
    poly([[1022, 302], [1044, 306], [1058, 315], [1044, 345], [1022, 345]], C.rockShade);
    poly([[1044, 306], [1058, 315], [1069, 328], [1072, 345], [1048, 345]], C.rockDeep);
    poly([[956, 345], [960, 324], [976, 330], [972, 345]], C.rockShade);

    // Angular & horizontal granite strata fissures + sunlit upper-edge catchlights
    line(968, 336, 992, 322, C.rockDeep, 1);
    line(994, 322, 1004, 342, C.ink, 1);
    line(972, 320, 994, 320, C.rockDeep, 1);
    line(973, 319, 992, 319, C.rockRim, 1);
    line(1000, 326, 1026, 326, C.rockDeep, 1);
    line(1001, 325, 1020, 325, C.stoneLit, 1);
    line(980, 334, 1004, 334, C.ink, 1);
    line(1022, 332, 1048, 332, C.rockDeep, 1);
    line(1018, 318, 1036, 334, C.rockDeep, 1);
    line(1038, 314, 1054, 328, C.ink, 1);
    line(976, 315, 988, 312, C.stoneLit, 1);
    line(1008, 310, 1018, 307, C.stoneLit, 1);

    // Natural lichen & pixel moss tufts clinging along rock ledges & seams
    ctx.fillStyle = C.mossDark;
    ctx.fillRect(982, 314, 5, 2);
    ctx.fillRect(995, 322, 6, 2);
    ctx.fillRect(1026, 310, 6, 2);
    ctx.fillRect(1014, 325, 5, 2);
    ctx.fillRect(969, 331, 4, 2);
    ctx.fillStyle = C.mossMid;
    ctx.fillRect(983, 313, 3, 1);
    ctx.fillRect(996, 321, 4, 1);
    ctx.fillRect(1028, 309, 3, 1);
    ctx.fillRect(1015, 324, 3, 1);
    ctx.fillRect(970, 330, 2, 1);
    ctx.fillStyle = C.mossLit;
    ctx.fillRect(983, 312, 2, 1);
    ctx.fillRect(997, 320, 2, 1);
    ctx.fillStyle = C.lichenPale;
    ctx.fillRect(968, 321, 3, 2);
    ctx.fillRect(1006, 324, 3, 1);
    ctx.fillRect(1034, 322, 3, 2);

    // 2. Curved cylindrical battered golden-grey ashlar drum (x=968..1060, y=266..312)
    for (let px = x0 + 4; px <= x1 - 6; px++) {
      const u = (px - (x0 + 4)) / max(1, w - 10);
      const curveY = round(Math.pow((u - 0.5) * 2, 2) * 5);
      const top = wallTop + curveY;
      const bot = wallBot + round(curveY * 0.6);

      ctx.fillStyle = ink;
      ctx.fillRect(px, top - 1, 1, 2);
      ctx.fillRect(px, bot, 1, 1);

      for (let py = top + 1; py < bot; py++) {
        const course = floor((py - top) / 5);
        const shift = (course & 1) ? 5 : 0;
        const isJoint = ((py - top) % 5 === 0) || (((px + shift) % 10) === 0);
        if (isJoint) {
          ctx.fillStyle = C.crevice;
        } else {
          const n = hash(floor((px + shift) / 10) * 17, course * 29 + 901);
          // Cylindrical lighting harmonized with upper-left sunlight direction
          if (u < 0.28) {
            ctx.fillStyle = n > 0.45 ? C.stoneGold : C.stoneRim;
          } else if (u < 0.56) {
            ctx.fillStyle = n > 0.52 ? C.stoneLit : C.stoneWarm;
          } else if (u < 0.80) {
            ctx.fillStyle = n > 0.55 ? C.stoneMid : C.stoneCool;
          } else {
            ctx.fillStyle = n > 0.5 ? C.stoneShade : C.stoneDeep;
          }
        }
        ctx.fillRect(px, py, 1, 1);
      }
    }

    // Crisp rim coping capping curved Torreon parapet
    for (let px = x0 + 4; px <= x1 - 6; px++) {
      const u = (px - (x0 + 4)) / max(1, w - 10);
      const curveY = round(Math.pow((u - 0.5) * 2, 2) * 5);
      ctx.fillStyle = u < 0.45 ? C.stoneGold : C.stoneLit;
      ctx.fillRect(px, wallTop + curveY - 1, 1, 2);
      ctx.fillStyle = ink;
      ctx.fillRect(px, wallTop + curveY - 2, 1, 1);
    }

    // Side parapet wall step dipping down toward left ruin
    poly([
      [x0 + 4, 270],
      [x0 - 2, 278],
      [x0 - 2, 314],
      [x0 + 4, 314]
    ], C.stoneWarm, ink);

    // 3. Famous trapezoidal solstice windows set into the curved drum
    drawTrapezoidOpening(g, 998, 298, 12, 9, 17, {
      lintelPad: 4,
      lintelH: 3,
      litJamb: true,
      sill: true
    });
    drawTrapezoidOpening(g, 1030, 298, 12, 9, 17, {
      lintelPad: 4,
      lintelH: 3,
      litJamb: true,
      sill: true
    });
  }

  // Thatched Guardian's Wayrana hut seated atop stepped stone retaining terraces
  // Terrace extends flush to x=1280 so it never terminates bluntly in mid-air.
  function drawGuardianWayrana(g) {
    const { ctx, poly, ink } = g;
    const tx = 1135;
    const tw = 145; // runs cleanly to x=1280
    const terraceTop = 304;
    const baseY = 330;

    // Stepped stone retaining terrace base extending to right frame edge
    drawIncaAshlarWall(g, tx, terraceTop, tw, baseY - terraceTop, {
      batter: 2,
      seed: 951,
      cyclopean: true,
      mossProb: 0.22
    });
    // Sunlit green turf crown capping terrace
    ctx.fillStyle = ink;
    ctx.fillRect(tx, terraceTop - 3, tw, 4);
    ctx.fillStyle = C.turfBase;
    ctx.fillRect(tx + 1, terraceTop - 2, tw - 1, 2);
    ctx.fillStyle = C.turfLit;
    ctx.fillRect(tx + 14, terraceTop - 2, tw - 14, 1);

    // Stone Wayrana hut body (x = 1152..1230, y = 272..303)
    const hx = 1152;
    const hw = 78;
    const hTop = 272;
    const hh = 31;

    // Shaded 3/4 left gable return
    poly([
      [hx, hTop],
      [hx - 12, hTop - 7],
      [hx - 12, hTop + hh - 7],
      [hx, hTop + hh]
    ], C.stoneShade, ink);

    // Recessed panoramic open Wayrana interior
    ctx.fillStyle = C.deepVoid;
    ctx.fillRect(hx + 12, hTop + 3, hw - 24, hh - 3);
    ctx.fillStyle = C.interiorDark;
    ctx.fillRect(hx + 14, hTop + 5, hw - 28, hh - 5);

    // Flanking stone corner piers
    drawIncaAshlarWall(g, hx, hTop, 16, hh, { batter: 1, seed: 963, mossProb: 0.14 });
    drawIncaAshlarWall(g, hx + hw - 16, hTop, 16, hh, { batter: 1, seed: 977, mossProb: 0.14 });

    // Timber lintel beam & slender central stone pillar
    ctx.fillStyle = ink;
    ctx.fillRect(hx + 15, hTop, hw - 30, 4);
    ctx.fillStyle = C.timberMid;
    ctx.fillRect(hx + 16, hTop + 1, hw - 32, 2);
    ctx.fillStyle = C.timberLit;
    ctx.fillRect(hx + 16, hTop + 1, hw - 32, 1);
    ctx.fillStyle = ink;
    ctx.fillRect(hx + 37, hTop + 4, 4, hh - 4);
    ctx.fillStyle = C.stoneMid;
    ctx.fillRect(hx + 38, hTop + 4, 2, hh - 4);

    // Steep golden ichhu thatched gable roof (peakY = 238, strict midpoint symmetry)
    drawIchhuRoof(g, hx - 2, hTop + 2, hw + 4, 238, 13, 7, 5);
  }

  function drawEasternUrbanSector(g) {
    // Low dry-stone enclosure terrace wall anchoring upper urban ruins
    drawIncaAshlarWall(g, 755, 274, 222, 22, {
      batter: 2,
      seed: 801,
      mossProb: 0.2
    });

    // Row of authentic 3/4 Machu Picchu roofless houses with varied eroded rooflines
    drawIncaGableHouse(g, 766, 286, 62, 34, 20, 811, 2, 'tallGable');
    drawIncaGableHouse(g, 838, 288, 54, 30, 15, 827, 2, 'eroded');
    drawIncaGableHouse(g, 900, 290, 56, 26, 11, 843, 1, 'stepped');

    // Crisp jagged shrubs tucked naturally beside compound walls
    drawJaggedCanopy(g.ctx, 760, 284, 9, 6, 861, C.forestDeep, C.forestDark, C.forestMid, C.forestLit, null);
    drawJaggedCanopy(g.ctx, 1084, 298, 14, 9, 877, C.forestDeep, C.forestDark, C.forestMid, C.turfMid, C.turfLit);
    drawJaggedCanopy(g.ctx, 1114, 296, 12, 8, 889, C.forestDeep, C.forestDark, C.forestMid, C.forestLit, C.turfLit);

    // Curved Sun Temple (Torreon)
    drawSunTempleTorreon(g);

    // Thatched Guardian's Wayrana hut on far-right terrace (runs flush to x=1280)
    drawGuardianWayrana(g);
  }

  /* ------------------------------------------------------------------------
     5. 11 Dramatic Cascading Curved Andenes Terraces (x=55..670, y=205..625)
        Sweeping diagonally down the mountain spur in crisp 3/4 perspective!
     ------------------------------------------------------------------------ */

  // Parametric curved tier definitions (top tier 0 -> foreground tier 10)
  // Each tier wraps around the rounded mountain spur with graceful diagonal arc.
  const ANDENES_TIERS = [
    { x0: 300, x1: 562, y0: 256, yMid: 244, y1: 266, benchH:  8, wallH: 13 }, // 0
    { x0: 264, x1: 586, y0: 278, yMid: 263, y1: 288, benchH:  9, wallH: 14 }, // 1
    { x0: 228, x1: 608, y0: 302, yMid: 285, y1: 312, benchH: 10, wallH: 15 }, // 2
    { x0: 196, x1: 626, y0: 328, yMid: 309, y1: 338, benchH: 11, wallH: 16 }, // 3
    { x0: 168, x1: 642, y0: 356, yMid: 335, y1: 366, benchH: 12, wallH: 17 }, // 4
    { x0: 144, x1: 654, y0: 387, yMid: 364, y1: 396, benchH: 13, wallH: 18 }, // 5
    { x0: 122, x1: 662, y0: 420, yMid: 395, y1: 428, benchH: 14, wallH: 19 }, // 6
    { x0: 102, x1: 666, y0: 456, yMid: 428, y1: 462, benchH: 15, wallH: 20 }, // 7
    { x0:  84, x1: 668, y0: 495, yMid: 464, y1: 499, benchH: 16, wallH: 21 }, // 8
    { x0:  68, x1: 669, y0: 537, yMid: 503, y1: 540, benchH: 18, wallH: 22 }, // 9
    { x0:  55, x1: 670, y0: 583, yMid: 545, y1: 584, benchH: 20, wallH: 24 }  // 10
  ];

  // Smooth quadratic contour curve across a terrace spur for column u in [0..1]
  function evalTierY(tier, u) {
    const inv = 1 - u;
    return round(inv * inv * tier.y0 + 2 * inv * u * tier.yMid + u * u * tier.y1);
  }

  function drawCurvedAndenesTier(ctx, tier, idx) {
    const x0 = tier.x0;
    const x1 = tier.x1;
    const span = max(1, x1 - x0);
    const seed = 1100 + idx * 73;

    for (let x = x0; x <= x1; x++) {
      const u = (x - x0) / span;
      // Subtle tapering of bench & wall height near outermost left/right cliff flanks
      const taper = clamp(Math.sin(u * Math.PI) * 1.18 + 0.22, 0.42, 1.0);
      const localBenchH = max(4, round(tier.benchH * taper));
      const localWallH = max(8, round(tier.wallH * clamp(taper + 0.14, 0.55, 1.0)));

      const wallTopY = evalTierY(tier, u);
      const benchTopY = wallTopY - localBenchH;
      const wallBotY = wallTopY + localWallH;

      // 1. Crisp 1px top ink separation outline along back edge of grass bench
      ctx.fillStyle = C.ink;
      ctx.fillRect(x, benchTopY - 1, 1, 1);

      // 2. Luminous sunlit chartreuse-emerald grass terrace bench
      for (let py = benchTopY; py < wallTopY; py++) {
        const v = (py - benchTopY) / max(1, localBenchH);
        const n = hash(x + seed, py * 3);
        let col;
        // Brightest morning sunlight washes across upper-right curve of the spur
        if (u > 0.62) {
          col = v < 0.25 ? C.turfSun : (v < 0.62 ? C.turfLit : (v < 0.88 ? C.turfMid : C.turfBase));
        } else if (u > 0.28) {
          col = v < 0.22 ? C.turfLit : (v < 0.65 ? C.turfMid : C.turfBase);
        } else {
          col = v < 0.25 ? C.turfMid : (v < 0.68 ? C.turfBase : C.turfDark);
        }
        // Subtle organic grass tuft speckles
        if (n > 0.86 && v > 0.15 && v < 0.85) {
          col = u > 0.45 ? C.turfSun : C.turfLit;
        } else if (n < 0.12 && v > 0.45) {
          col = C.turfDeep;
        }
        ctx.fillStyle = col;
        ctx.fillRect(x, py, 1, 1);
      }

      // 3. Crisp 1px overhanging turf lip + cool recessed shadow undercut
      ctx.fillStyle = C.turfDeep;
      ctx.fillRect(x, wallTopY - 1, 1, 1);
      ctx.fillStyle = C.ink;
      ctx.fillRect(x, wallTopY, 1, 1);
      ctx.fillStyle = C.shadowUndercut;
      ctx.fillRect(x, wallTopY + 1, 1, 2);

      // 4. Coursed polygonal gray-ochre dry-stone Inca retaining wall
      const courseH = localWallH >= 19 ? 5 : 4;
      for (let py = wallTopY + 3; py < wallBotY; py++) {
        const relY = py - wallTopY - 3;
        const course = floor(relY / courseH);
        const blockW = localWallH >= 19 ? 9 : 7;
        const shift = (course & 1) ? (blockW >> 1) : 0;
        const isHorizJoint = (relY % courseH === 0) && relY > 0;
        const isVertJoint = ((x + shift) % blockW === 0);

        if (isHorizJoint || isVertJoint) {
          ctx.fillStyle = C.crevice;
        } else {
          const blockIdx = floor((x + shift) / blockW);
          const n = hash(blockIdx * 13 + seed, course * 19 + idx);
          const rowLocalY = relY % courseH;
          const isTopBevel = (rowLocalY === 1);
          const isBotBevel = (rowLocalY === courseH - 1);

          // Left curved face in cool granite shade; right sweeping spur catches warm sun!
          if (u < 0.24) {
            if (isBotBevel) ctx.fillStyle = C.stoneDeep;
            else if (isTopBevel) ctx.fillStyle = C.stoneCool;
            else ctx.fillStyle = n > 0.55 ? C.stoneShade : C.stoneDeep;
          } else if (u < 0.54) {
            if (isBotBevel) ctx.fillStyle = C.stoneShade;
            else if (isTopBevel) ctx.fillStyle = C.stoneLit;
            else ctx.fillStyle = n > 0.65 ? C.stoneWarm : (n > 0.28 ? C.stoneMid : C.stoneCool);
          } else {
            if (isBotBevel) ctx.fillStyle = C.stoneMid;
            else if (isTopBevel) ctx.fillStyle = C.stoneRim;
            else ctx.fillStyle = n > 0.62 ? C.stoneLit : (n > 0.26 ? C.stoneWarm : C.stoneMid);
          }
          // Occasional tiny moss flecks near lower courses
          if (course >= 2 && hash(x + 31, py + seed) < 0.08) {
            ctx.fillStyle = C.mossMid;
          }
        }
        ctx.fillRect(x, py, 1, 1);
      }

      // 5. Crisp 1px bottom ink bevel separation along foot of stone retaining wall
      ctx.fillStyle = C.ink;
      ctx.fillRect(x, wallBotY, 1, 1);
    }

    // Subtle organic green tuft hanging off left/right curve edges
    if (idx >= 2 && idx % 2 === 0) {
      drawFoliagePuff(
        ctx,
        x0 + 6,
        tier.y0 + 3,
        6 + (idx & 1) * 2,
        4,
        C.forestDeep, C.forestDark, C.turfBase, C.turfMid
      );
    }
  }

  function drawAllAndenes(ctx) {
    for (let i = 0; i < ANDENES_TIERS.length; i++) {
      drawCurvedAndenesTier(ctx, ANDENES_TIERS[i], i);
    }
  }

  /* ------------------------------------------------------------------------
     6. Carved Inca Stone Stairway (x = 462..588, y = 232..372)
        Recessed flights cut flush into each terrace retaining wall with
        perspective width (narrow at Intihuatana peak, wider at base).
     ------------------------------------------------------------------------ */

  function drawDiagonalIncaStairway(g) {
    const { ctx, ink } = g;

    // Carve 5 discrete stepped stair flights directly into tiers 0..4
    for (let i = 0; i <= 4; i++) {
      const tier = ANDENES_TIERS[i];
      const nextTier = ANDENES_TIERS[i + 1];
      const tTop = i / 4;

      // Stair center glides diagonally down the spur flank
      const flightCenterX = round(472 + tTop * 96);
      const u = clamp((flightCenterX - tier.x0) / max(1, tier.x1 - tier.x0), 0.1, 0.92);

      // Flush top & bottom vertical bounds tied exactly to this tier's retaining wall
      const wallTopY = evalTierY(tier, u);
      const wallBotY = wallTopY + max(8, round(tier.wallH * 0.96));
      const landingTopY = wallTopY - max(4, round(tier.benchH * 0.85));

      // Perspective stair width: narrower near summit (9px), wider at base (18px)
      const stairW = round(9 + tTop * 9);
      const halfW = stairW >> 1;
      const sx0 = flightCenterX - halfW;
      const sx1 = sx0 + stairW;

      // 1. Stone landing pad recessed flush into the grass terrace bench
      ctx.fillStyle = ink;
      ctx.fillRect(sx0 - 3, landingTopY, stairW + 6, (wallTopY - landingTopY) + 1);
      ctx.fillStyle = C.stoneMid;
      ctx.fillRect(sx0 - 1, landingTopY + 1, stairW + 2, max(1, wallTopY - landingTopY - 1));
      ctx.fillStyle = C.stoneLit;
      ctx.fillRect(sx0, landingTopY + 1, stairW, max(1, wallTopY - landingTopY - 2));

      // 2. Low flanking dry-stone cheek-walls matched to tier lighting & undercut shadow
      const flightH = max(6, wallBotY - wallTopY);
      const stepCount = max(3, floor(flightH / 3.5));

      for (let s = 0; s < stepCount; s++) {
        const st = s / stepCount;
        const stepY = round(wallTopY + st * flightH);
        const stepH = max(2, round(flightH / stepCount));
        // Slight outward slant per step matching terrace perspective
        const stepX = sx0 + round(st * 4);

        // Recessed cool shadow undercut + left cheek wall (tucked into tier shadow)
        ctx.fillStyle = ink;
        ctx.fillRect(stepX - 3, stepY, 3, stepH + 1);
        ctx.fillStyle = C.stoneDeep;
        ctx.fillRect(stepX - 2, stepY, 2, stepH);
        ctx.fillStyle = C.stoneCool;
        ctx.fillRect(stepX - 2, stepY, 1, 1);

        // Right low sunlit stone cheek wall
        ctx.fillStyle = ink;
        ctx.fillRect(stepX + stairW, stepY, 3, stepH + 1);
        ctx.fillStyle = C.stoneWarm;
        ctx.fillRect(stepX + stairW, stepY, 2, stepH);
        ctx.fillStyle = C.stoneRim;
        ctx.fillRect(stepX + stairW, stepY, 2, 1);

        // Individual stone stair tread (crisp sunlit top + shadowed riser)
        ctx.fillStyle = ink;
        ctx.fillRect(stepX, stepY, stairW, stepH + 1);
        ctx.fillStyle = C.stoneShade;
        ctx.fillRect(stepX, stepY + 1, stairW, max(1, stepH - 1));
        ctx.fillStyle = C.stoneLit;
        ctx.fillRect(stepX, stepY, stairW, 1);
        if (stairW >= 12) {
          ctx.fillStyle = C.stoneGold;
          ctx.fillRect(stepX + 1, stepY, stairW - 4, 1);
        }
      }

      // Subtle shaded connector path strip crossing the next bench to keep flow continuous
      if (nextTier && i < 4) {
        const nextCx = round(472 + ((i + 1) / 4) * 96);
        const nu = clamp((nextCx - nextTier.x0) / max(1, nextTier.x1 - nextTier.x0), 0.1, 0.92);
        const nextBenchTop = evalTierY(nextTier, nu) - max(4, round(nextTier.benchH * 0.85));
        const px0 = min(sx0 + 3, nextCx - (stairW >> 1));
        const pw = max(stairW, absDiff(nextCx, sx0 + 4) + stairW);
        if (nextBenchTop > wallBotY - 2) {
          ctx.fillStyle = C.stoneShade;
          ctx.fillRect(px0, wallBotY, min(pw, 26), max(1, nextBenchTop - wallBotY + 1));
        }
      }
    }
  }

  function absDiff(a, b) {
    return a > b ? (a - b) : (b - a);
  }

  /* ------------------------------------------------------------------------
     7. Foreground Left Canyon Cloud-Forest Shrubs (x = 0..210, y = 310..625)
        Crisp jagged 16-bit pixel-art canopy clusters (no smooth spheres).
     ------------------------------------------------------------------------ */

  function drawLeftCliffFoliageOverlay(ctx) {
    const clusters = [
      [184, 326, 17, 11, 1201], [156, 354, 21, 13, 1217], [132, 386, 20, 12, 1231],
      [110, 420, 22, 14, 1249], [90,  456, 23, 14, 1263], [72,  494, 22, 13, 1277],
      [56,  534, 24, 15, 1291], [44,  576, 25, 15, 1307], [30,  612, 26, 16, 1321],
      [42,  362, 24, 14, 1339], [24,  428, 27, 16, 1357], [16,  498, 26, 16, 1373],
      [12,  558, 23, 14, 1389], [6,   610, 24, 15, 1409]
    ];
    for (let i = 0; i < clusters.length; i++) {
      const c = clusters[i];
      drawJaggedCanopy(ctx, c[0], c[1], c[2], c[3], c[4],
        C.forestVoid, C.forestDeep, C.forestDark, C.forestMid, C.forestLit);
    }

    // Fine sunlit upper-left moss leaf pixel flecks along jagged canopy ridges
    for (let i = 0; i < 48; i++) {
      const fx = floor(hash(i * 19, 1403) * 168);
      const fy = 334 + floor(hash(1417, i * 23) * 282);
      if (fx > 195 - (fy - 310) * 0.45) continue;
      ctx.fillStyle = hash(fx, fy) > 0.48 ? C.forestLit : C.turfBase;
      ctx.fillRect(fx, fy, 2, 1);
      ctx.fillStyle = C.forestRim;
      ctx.fillRect(fx, fy, 1, 1);
    }
  }

  /* ------------------------------------------------------------------------
     Pass 2 Entry Point
     ------------------------------------------------------------------------ */

  function renderPass2(ctx, mask, cfg) {
    const basePal = (cfg && cfg.palette) || (mask && mask.palette) || {};
    const pal = Object.assign({}, basePal, { outline: C.ink, light: C.stoneGold });
    const g = PC.StreetKit.painter(ctx, pal);

    // 1. Steep left canyon cloud-forest slope backing
    drawLeftCliffBacking(ctx);

    // 2. Central sunken emerald Main Plaza lawn (clean grazing expanse)
    drawMainPlazaLawn(g);

    // 3. Eastern Urban Sector: roofless gable houses, Sun Temple & Wayrana
    drawEasternUrbanSector(g);

    // 4. Intihuatana Pyramid / Temple Hill crowning the terrace ridge
    drawIntihuatanaHill(g);

    // 5. 11 dramatic cascading curved Andenes terraces (top-to-bottom depth order)
    drawAllAndenes(ctx);

    // 6. Diagonal Inca Stone Stairway climbing the terrace flank
    drawDiagonalIncaStairway(g);

    // 7. Organic left cliffside cloud-forest shrub overlays
    drawLeftCliffFoliageOverlay(ctx);
  }

  PC.MachuPicchuPasses.pass2 = renderPass2;
})(window);
