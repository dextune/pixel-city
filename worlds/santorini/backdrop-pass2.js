/* ==========================================================================
   World Pack: Santorini, Greece — backdrop-pass2.js
   Track A — Dense Stepped Cliffside Urban (1280x720 16-bit pixel art)
   Oia Blue Domes, Cycladic Windmill & Aegean Caldera Sunset

   - Key light: low Aegean sunset on LEFT at (SUN_X=210, SUN_Y=215).
     Left-facing limewash planes catch warm sunlit cream, golden-peach, and
     blush-ivory light; right-facing returns and curved shaded sides drop
     cleanly into cool Mediterranean lavender, periwinkle, and slate-indigo.
   - Locked spatial anchors (Cliff headland poly:
     [445,720],[515,585],[575,450],[595,325],[710,285],[875,245],[1120,212],[1280,198]):
     * Hero Cycladic Windmill : cx=640, baseY=322, conical thatch peak y=230,
                                hub recess (640, 250) [NO static sails —
                                rotating 12-spoke sails drawn in effects.js],
                                circular stone plinth x=605..676, y=318..342
     * Lower-left blue dome   : cx=855, cy=245, r=26 (cross top y=207)
     * 3-bell kampanario      : cx=908, cy=212 (real sky through all 3 arches)
     * Upper-right blue dome  : cx=958, cy=222, r=30 (cross top y=177)
     * East-ridge blue dome   : cx=1118, cy=174, r=24 (cross top y=138)
     * 19 stepped hyposkafa cave houses, villas, arched loggias, staircases
     * Foreground arcade base : x=562..1280, y=466..486 (meeting walkway)
     * PixelFont signage      : OIA, TAVERNA, BAKERY, KAFENIO, ART, BOOKS, CALDERA
   - Pure hex color tokens only, integer coordinates, zero dynamic allocation.
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity = global.PixelCity || {};
  PC.SantoriniPasses = PC.SantoriniPasses || {};

  const floor = Math.floor;
  const round = Math.round;
  const abs = Math.abs;
  const min = Math.min;
  const max = Math.max;
  const sqrt = Math.sqrt;

  // Fallback cliff headland polyline matching locked spatial contract
  const CLIFF_POLY = [
    [445, 720],
    [515, 585],
    [575, 450],
    [595, 325],
    [710, 285],
    [875, 245],
    [1120, 212],
    [1280, 198]
  ];

  // 4x4 Bayer threshold matrix (0..15) for authentic 16-bit ordered dithering
  const BAYER4 = [
     0,  8,  2, 10,
    12,  4, 14,  6,
     3, 11,  1,  9,
    15,  7, 13,  5
  ];

  // Curated Santorini sunset Cycladic palette (pure hex only; never pure black)
  const C = {
    // Structural outlines & deepest architectural shadows
    outline: '#2b2846',
    outlineSoft: '#49476b',
    outlineWarm: '#564154',
    deepVoid: '#1e1b33',
    archDark: '#262440',
    archMid: '#3a395c',

    // Limewash white ramp (tighter silky steps: warm sunlit cream LEFT -> cool lavender RIGHT)
    whiteSpec: '#fffaf2',
    whiteLit: '#fff4e8',
    whiteWarm: '#f9eae0',
    whiteMid: '#f1e1d9',
    whiteTint: '#e3d5dc',
    whiteLav: '#c7c3d8',
    whiteShade: '#aaaccb',
    whiteCool: '#9094b8',
    whiteDeep: '#73779e',
    whiteDark: '#585c82',

    // Sunset peach-blush limewash ramp (tight velvety transitions)
    peachSpec: '#fff1e4',
    peachLit: '#fbe2d0',
    peachMid: '#f5d4c2',
    peachWarm: '#e9c0b0',
    peachRose: '#d8aa9f',
    peachShade: '#a8849a',
    peachCool: '#8a7392',
    peachDeep: '#6c5c80',

    // Muted apricot-ochre plaster ramp (silky warm-to-dusky steps)
    ochreSpec: '#ffebd0',
    ochreLit: '#f4d4ad',
    ochreMid: '#e6be96',
    ochreWarm: '#d6a985',
    ochreTrans: '#c1947c',
    ochreShade: '#94727c',
    ochreDeep: '#745b70',
    ochreDark: '#584760',

    // Iconic Aegean blue dome ramp (sunset golden rim -> vivid cobalt -> indigo)
    domeGoldRim: '#ffe5ba',
    domeSkyHi: '#85daf8',
    domeSkyMid: '#4ba6e6',
    domeAzure: '#2282d6',
    domeCobalt: '#1966be',
    domeDeep: '#144da1',
    domeRoyal: '#133a85',
    domeNight: '#172a62',
    domeShadow: '#1c224c',

    // Cobalt wooden doors, shutters & trims
    shutHi: '#4589cf',
    shutLit: '#2669b2',
    shutMid: '#1a4f8f',
    shutDark: '#14396b',
    shutDeep: '#112a50',

    // Conical straw-thatched windmill cap ramp
    thatchSpec: '#dfa972',
    thatchLit: '#bc8656',
    thatchMid: '#966644',
    thatchWarm: '#754e38',
    thatchUmber: '#5a3d36',
    thatchDark: '#433036',
    thatchDeep: '#312530',

    // Dark bronze bells & aged wrought iron
    bellHi: '#b58d63',
    bellMid: '#6e564a',
    bellShade: '#423539',
    bellDark: '#2a222b',
    iron: '#2f2d47',
    ironHi: '#595878',
    timberLit: '#8d5b42',
    timberMid: '#633e34',
    timberDark: '#3f2928',

    // Volcanic caldera basalt & scoria retaining cliffs
    rockLit: '#9a6258',
    rockWarm: '#7d4d49',
    rockMid: '#633d42',
    rockPlum: '#4d3340',
    rockShade: '#3d2c3c',
    rockCool: '#332c44',
    rockDeep: '#282136',

    // Dressed stone plinths, retaining walls & steps
    stoneLit: '#d9c1b6',
    stoneMid: '#b59d9e',
    stoneCool: '#8e869c',
    stoneShade: '#696580',
    stoneDark: '#4c4966',

    // Terracotta pots, amphorae & tiles
    terraHi: '#e0895c',
    terraMid: '#bf6544',
    terraShade: '#8c4437',
    terraDark: '#5f2d2c',

    // Glass & warm interior candle/tavern glow
    glassDark: '#1d2642',
    glassMid: '#2d3f66',
    glassGlint: '#80add9',
    glassSunset: '#f0bc96',
    glowCore: '#fff3c4',
    glowHot: '#ffd378',
    glowMid: '#f0a650',
    glowWarm: '#c9783e',
    glowSoft: '#9a543c',
    glowEdge: '#66383a',

    // Cascading bougainvillea & Mediterranean olive foliage
    bougTip: '#ff96c9',
    bougLit: '#f05da0',
    bougMid: '#d9387a',
    bougShade: '#9e1e56',
    bougDeep: '#6c1440',
    leafHi: '#6b8750',
    leafMid: '#4c6940',
    leafShade: '#354f34',
    leafDeep: '#25392a',

    // Signage wood & ceramic accents
    signBlue: '#1a4c8f',
    signBlueLit: '#2c68b2',
    signWood: '#5c3c31',
    signWoodLit: '#7d5440',
    signWoodDark: '#3d2724',
    signCream: '#fff6e6',
    signGold: '#f7d894'
  };

  // Pre-allocated glow window coordinates exported as PC.SantoriniPasses.glowWindows
  // Each entry: [cx, cy, radius] for real lit interior windows, arches & lanterns
  const GLOW_WINDOWS = [];

  const RAMPS = {
    white: {
      spec: C.whiteSpec, lit: C.whiteLit, front: C.whiteWarm,
      mid: C.whiteMid, dither: C.whiteTint,
      sideLit: C.whiteLav, sideMid: C.whiteShade, sideDeep: C.whiteCool,
      sideDark: C.whiteDeep, under: C.whiteDark, roof: C.whiteSpec,
      roofShade: C.whiteMid
    },
    peach: {
      spec: C.peachSpec, lit: C.peachLit, front: C.peachMid,
      mid: C.peachWarm, dither: C.peachRose,
      sideLit: C.peachShade, sideMid: C.peachCool, sideDeep: C.peachDeep,
      sideDark: C.whiteDark, under: C.whiteDeep, roof: C.whiteLit,
      roofShade: C.peachLit
    },
    ochre: {
      spec: C.ochreSpec, lit: C.ochreLit, front: C.ochreMid,
      mid: C.ochreWarm, dither: C.ochreTrans,
      sideLit: C.ochreShade, sideMid: C.ochreDeep, sideDeep: C.ochreDark,
      sideDark: C.whiteDark, under: C.rockPlum, roof: C.whiteWarm,
      roofShade: C.ochreLit
    },
    cream: {
      spec: C.whiteSpec, lit: C.whiteLit, front: C.peachSpec,
      mid: C.peachLit, dither: C.whiteWarm,
      sideLit: C.whiteLav, sideMid: C.whiteShade, sideDeep: C.whiteCool,
      sideDark: C.whiteDeep, under: C.whiteDark, roof: C.whiteSpec,
      roofShade: C.whiteWarm
    }
  };

  /* ------------------------------------------------------------------------
     Pure Integer Math & Pixel Primitives
     ------------------------------------------------------------------------ */

  const hash2 = (PC.MathUtils && PC.MathUtils.hash2D)
    ? PC.MathUtils.hash2D
    : function (x, y) {
      let n = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263);
      n = (n ^ (n >>> 13)) * 1274126177;
      return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
    };

  function bayer4(x, y) {
    return BAYER4[((y & 3) << 2) | (x & 3)];
  }

  function cliffEdgeXFallback(y) {
    if (y >= 720) return 445;
    if (y <= 198) return 1280;
    for (let i = 0; i < 3; i++) {
      const a = CLIFF_POLY[i];
      const b = CLIFF_POLY[i + 1];
      if (y <= a[1] && y >= b[1]) {
        const t = (a[1] - y) / (a[1] - b[1]);
        return round(a[0] + (b[0] - a[0]) * t);
      }
    }
    return 595;
  }

  // Exact upper cliff ridge silhouette y(x) for x >= 595
  function ridgeTopY(x) {
    if (x <= 595) return 325;
    if (x >= 1280) return 198;
    for (let i = 3; i < CLIFF_POLY.length - 1; i++) {
      const a = CLIFF_POLY[i];
      const b = CLIFF_POLY[i + 1];
      if (x >= a[0] && x <= b[0]) {
        const t = (x - a[0]) / (b[0] - a[0]);
        return round(a[1] + (b[1] - a[1]) * t);
      }
    }
    return 245;
  }

  function px(ctx, x, y, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x | 0, y | 0, 1, 1);
  }

  function rect(ctx, x, y, w, h, color) {
    if (w <= 0 || h <= 0) return;
    ctx.fillStyle = color;
    ctx.fillRect(x | 0, y | 0, w | 0, h | 0);
  }

  function hline(ctx, x0, x1, y, color) {
    if (x1 < x0) return;
    ctx.fillStyle = color;
    ctx.fillRect(x0 | 0, y | 0, ((x1 - x0) + 1) | 0, 1);
  }

  function vline(ctx, x, y0, y1, color) {
    if (y1 < y0) return;
    ctx.fillStyle = color;
    ctx.fillRect(x | 0, y0 | 0, 1, ((y1 - y0) + 1) | 0);
  }

  function line1(ctx, x0, y0, x1, y1, color) {
    let ax = x0 | 0;
    let ay = y0 | 0;
    const bx = x1 | 0;
    const by = y1 | 0;
    const dx = abs(bx - ax);
    const dy = abs(by - ay);
    const sx = ax < bx ? 1 : -1;
    const sy = ay < by ? 1 : -1;
    let err = dx - dy;
    ctx.fillStyle = color;
    for (let guard = 0; guard < 1600; guard++) {
      ctx.fillRect(ax, ay, 1, 1);
      if (ax === bx && ay === by) break;
      const e2 = err << 1;
      if (e2 > -dy) { err -= dy; ax += sx; }
      if (e2 < dx) { err += dx; ay += sy; }
    }
  }

  function fillDitherRect(ctx, x, y, w, h, cA, cB, threshold0to16) {
    const ix = x | 0;
    const iy = y | 0;
    const iw = w | 0;
    const ih = h | 0;
    for (let py = iy; py < iy + ih; py++) {
      for (let px0 = ix; px0 < ix + iw; px0++) {
        ctx.fillStyle = bayer4(px0, py) < threshold0to16 ? cA : cB;
        ctx.fillRect(px0, py, 1, 1);
      }
    }
  }

  function fillPolyScan(ctx, pts, color) {
    if (!pts || pts.length < 3) return;
    let minY = pts[0][1];
    let maxY = pts[0][1];
    for (let i = 1; i < pts.length; i++) {
      if (pts[i][1] < minY) minY = pts[i][1];
      if (pts[i][1] > maxY) maxY = pts[i][1];
    }
    const yStart = floor(minY);
    const yEnd = round(maxY);
    const xs = [];
    ctx.fillStyle = color;
    for (let y = yStart; y <= yEnd; y++) {
      xs.length = 0;
      const cy = y + 0.5;
      for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
        const yi = pts[i][1];
        const yj = pts[j][1];
        if ((yi > cy) !== (yj > cy)) {
          const xi = pts[i][0];
          const xj = pts[j][0];
          xs.push(xi + ((cy - yi) / (yj - yi)) * (xj - xi));
        }
      }
      xs.sort(function (a, b) { return a - b; });
      for (let k = 0; k + 1 < xs.length; k += 2) {
        const lx = round(xs[k]);
        const rx = round(xs[k + 1]);
        if (rx > lx) ctx.fillRect(lx, y, rx - lx, 1);
      }
    }
  }

  /* ------------------------------------------------------------------------
     Volcanic Cliff Rock & Retaining Terrace Substructure
     ------------------------------------------------------------------------ */

  function drawVolcanicPatch(ctx, x0, y0, x1, y1, jaggedLeft, cliffFn) {
    const startY = floor(y0);
    const endY = floor(y1);
    for (let y = startY; y <= endY; y++) {
      let lx = x0 | 0;
      if (jaggedLeft) {
        const edge = cliffFn(y);
        const crag = floor((hash2(19, y >> 3) - 0.5) * 9) +
                     floor(Math.sin(y * 0.09) * 3);
        lx = max(edge - 4, min(x1 - 2, x0 + crag));
        if (y >= 325 && y <= 486) {
          lx = min(lx, edge + 2);
        }
      }
      const rx = x1 | 0;
      for (let x = lx; x <= rx; x++) {
        const dx = x - lx;
        const strata = (y * 0.14 + Math.sin(x * 0.06) * 1.8 + (hash2(x >> 2, y >> 2) - 0.5) * 1.4);
        const band = ((floor(strata) % 5) + 5) % 5;
        const facet = hash2(x >> 3, y >> 3);
        const d = bayer4(x, y);
        let col = C.rockMid;
        if (dx <= 1 && jaggedLeft) {
          col = C.outline;
        } else if (dx <= 5 && jaggedLeft) {
          col = d < 10 ? C.rockLit : C.rockWarm;
        } else if (dx <= 14 && jaggedLeft && facet > 0.35) {
          col = band === 0 ? C.rockWarm : (d < 8 ? C.rockWarm : C.rockMid);
        } else if (band === 0) {
          col = d < 9 ? C.rockWarm : C.rockMid;
        } else if (band === 1) {
          col = facet > 0.5 ? C.rockMid : C.rockPlum;
        } else if (band === 2) {
          col = d < 7 ? C.rockPlum : C.rockShade;
        } else if (band === 3) {
          col = facet > 0.4 ? C.rockShade : C.rockCool;
        } else {
          col = d < 6 ? C.rockCool : C.rockDeep;
        }
        // Subtle vertical basalt crack seams
        if (hash2(x, y >> 2) > 0.965 && band >= 2) col = C.rockDeep;
        px(ctx, x, y, col);
      }
    }
  }

  function drawDryStoneWall(ctx, x, y, w, h, topRim) {
    const ix = x | 0;
    const iy = y | 0;
    const iw = w | 0;
    const ih = h | 0;
    rect(ctx, ix, iy, iw, ih, C.stoneShade);
    const courseH = 5;
    for (let cy = iy; cy < iy + ih; cy += courseH) {
      const row = ((cy - iy) / courseH) | 0;
      const offset = (row & 1) * 5;
      let sx = ix - offset;
      while (sx < ix + iw) {
        const bw = 7 + floor(hash2(sx, row + 17) * 5);
        const bx0 = max(ix, sx);
        const bx1 = min(ix + iw - 1, sx + bw - 1);
        if (bx1 > bx0) {
          const v = hash2(bx0 >> 1, row * 7 + 3);
          const litBias = ((ix + iw) - bx0) / max(1, iw);
          let col = C.stoneMid;
          if (v + litBias * 0.45 > 0.95) col = C.stoneLit;
          else if (v + litBias * 0.35 > 0.65) col = C.stoneMid;
          else if (v > 0.35) col = C.stoneCool;
          else col = C.stoneShade;
          rect(ctx, bx0, cy, bx1 - bx0, min(courseH - 1, iy + ih - cy), col);
          if (bx0 > ix) vline(ctx, bx0, cy, min(iy + ih - 1, cy + courseH - 1), C.stoneDark);
        }
        sx += bw;
      }
      if (cy > iy) hline(ctx, ix, ix + iw - 1, cy, C.stoneDark);
    }
    if (topRim) {
      hline(ctx, ix - 1, ix + iw, iy - 1, C.outlineSoft);
      hline(ctx, ix, ix + iw - 1, iy, C.stoneLit);
      hline(ctx, ix, ix + iw - 1, iy + 1, C.whiteMid);
      hline(ctx, ix, ix + iw - 1, iy + 2, C.stoneDark);
    }
    vline(ctx, ix, iy, iy + ih - 1, C.outline);
    vline(ctx, ix + iw - 1, iy, iy + ih - 1, C.outline);
  }

  function drawBackCliffMatrix(ctx, cliffFn) {
    // Solid volcanic basalt cliff mass behind the village below the ridge line
    // Leaves sky completely untouched above ridgeTopY(x) and left of cliffEdgeX(y)!
    // Also keeps x=886..930 above y=236 open for the 3-bell kampanario sky cutouts.
    for (let x = 572; x < 1280; x++) {
      let top = ridgeTopY(x);
      if (x >= 886 && x <= 930) top = max(top, 238);
      if (x < 688) top = max(top, 326);
      // Natural crag step along ridge backing
      const step = floor(hash2(x >> 3, 5) * 4) - 2;
      const startY = max(206, top + step);
      for (let y = startY; y <= 487; y++) {
        if (y >= 325 && x < cliffFn(y) - 2) continue;
        const h = hash2(x >> 2, y >> 2);
        const strata = ((floor(y * 0.16 + Math.sin(x * 0.04) * 1.4) % 4) + 4) % 4;
        const d = bayer4(x, y);
        let col = C.rockDeep;
        if (x < 612 && y > 325) {
          col = d < 9 ? C.rockWarm : C.rockMid;
        } else if (strata === 0) {
          col = h > 0.5 ? C.rockMid : C.rockPlum;
        } else if (strata === 1) {
          col = d < 8 ? C.rockPlum : C.rockShade;
        } else if (strata === 2) {
          col = h > 0.4 ? C.rockShade : C.rockCool;
        } else {
          col = d < 7 ? C.rockCool : C.rockDeep;
        }
        px(ctx, x, y, col);
      }
    }

    // Western headland crag buttress flaring beneath the windmill bluff
    drawVolcanicPatch(ctx, 578, 328, 636, 487, true, cliffFn);
    drawVolcanicPatch(ctx, 566, 405, 608, 487, true, cliffFn);

    // Subtle stratified cliff ledge shadows along headland rim
    for (let x = 594; x < 688; x++) {
      const ly = 328 + floor((x - 594) * 0.08) + floor(Math.sin(x * 0.17) * 2);
      hline(ctx, x, x + 2, ly, C.rockLit);
      hline(ctx, x, x + 2, ly + 1, C.rockWarm);
      hline(ctx, x, x + 2, ly + 3, C.rockDeep);
    }
  }

  /* ------------------------------------------------------------------------
     Blue Cycladic Domes (Spherical Sunset Shading + Drum + Cross Finial)
     ------------------------------------------------------------------------ */

  function drawBlueDome(ctx, cx, cy, r, drumH, opts) {
    const o = opts || {};
    const icx = cx | 0;
    const icy = cy | 0;
    const ir = r | 0;
    const idh = drumH | 0;
    const ribs = o.ribs !== false;
    const windows = o.windows || 3;
    const rimHighlight = o.rimHighlight !== false;

    // 1. Cylindrical / slightly octagonal limewashed drum beneath dome
    const drumHalfW = ir + 1;
    const drumTop = icy;
    const drumBot = icy + idh;
    const dLeft = icx - drumHalfW;
    const dRight = icx + drumHalfW;
    const dW = dRight - dLeft;

    for (let y = drumTop; y <= drumBot; y++) {
      for (let x = dLeft; x <= dRight; x++) {
        const nx = (x - icx) / drumHalfW; // -1..1
        const d = bayer4(x, y);
        let col = C.whiteWarm;
        if (nx < -0.68) col = C.whiteSpec;
        else if (nx < -0.35) col = d < 10 ? C.whiteLit : C.whiteWarm;
        else if (nx < 0.0) col = d < 8 ? C.whiteWarm : C.whiteMid;
        else if (nx < 0.28) col = d < 9 ? C.whiteTint : C.whiteLav;
        else if (nx < 0.56) col = d < 8 ? C.whiteLav : C.whiteShade;
        else if (nx < 0.80) col = d < 9 ? C.whiteCool : C.whiteDeep;
        else col = C.whiteDark;

        // Subtle curved horizontal plaster joints & under-eave shadow
        if (y <= drumTop + 2) col = nx < 0.15 ? C.whiteCool : C.whiteDark;
        else if (y === drumTop + 3 && nx < 0.2) col = C.whiteShade;
        else if (y === drumBot - 2) col = nx < 0 ? C.whiteMid : C.whiteDeep;
        else if (y === drumBot - 1) col = C.whiteDark;
        else if (y === drumBot) col = C.outline;
        else if (hash2(x >> 1, y >> 1) > 0.92 && y > drumTop + 4 && y < drumBot - 3) {
          col = nx < 0 ? C.whiteMid : C.whiteCool;
        }
        px(ctx, x, y, col);
      }
      // Crisp 1px plum-indigo drum side outlines
      px(ctx, dLeft, y, C.outlineSoft);
      px(ctx, dRight, y, C.outline);
    }

    // 2. Arched clerestory drum windows (curved perspective foreshortening)
    const winY = drumTop + max(6, floor(idh * 0.30));
    const winH = max(8, min(14, idh - 10));
    const winPositions = windows === 4
      ? [-0.62, -0.22, 0.22, 0.62]
      : [-0.55, 0.0, 0.55];
    for (let i = 0; i < winPositions.length; i++) {
      const nxp = winPositions[i];
      const wx = round(icx + nxp * (drumHalfW - 4));
      const ww = abs(nxp) > 0.45 ? 5 : 7;
      drawArchedDrumWindow(ctx, wx, winY, ww, winH, nxp < 0);
    }

    // 3. Whitewashed molded cornice collar beneath hemisphere
    const collarY = icy - 1;
    hline(ctx, icx - ir - 3, icx + ir + 3, collarY - 1, C.outlineSoft);
    for (let x = icx - ir - 3; x <= icx + ir + 3; x++) {
      const nx = (x - icx) / (ir + 3);
      px(ctx, x, collarY, nx < -0.1 ? C.whiteSpec : (nx < 0.35 ? C.whiteMid : C.whiteShade));
      px(ctx, x, collarY + 1, nx < -0.1 ? C.whiteMid : (nx < 0.35 ? C.whiteLav : C.whiteDark));
    }
    hline(ctx, icx - ir - 3, icx + ir + 3, collarY + 2, C.outline);

    // 4. Spherical hemisphere blue dome with sunset lighting from upper-left
    const ry = max(14, round(ir * 0.96));
    // Light vector from low-left Aegean sunset (-0.72, -0.50, 0.48)
    const lx = -0.72;
    const ly = -0.50;
    const lz = 0.48;

    for (let dy = -ry; dy <= 0; dy++) {
      const ny = dy / ry;
      const sliceSq = 1 - ny * ny;
      if (sliceSq <= 0) continue;
      const halfSpan = round(ir * sqrt(sliceSq));
      const py = icy - 2 + dy;

      for (let dx = -halfSpan; dx <= halfSpan; dx++) {
        const px0 = icx + dx;
        const isEdge = (dx === -halfSpan || dx === halfSpan || dy === -ry);
        if (isEdge) {
          px(ctx, px0, py, dx < 0 ? C.outlineSoft : C.outline);
          continue;
        }
        const nx = dx / ir;
        const nzSq = max(0, 1 - nx * nx - ny * ny);
        const nz = sqrt(nzSq);
        let ndl = nx * lx + ny * ly + nz * lz;

        // Subtle curved meridian tile ribs radiating from apex
        if (ribs && ir >= 20 && nz > 0.12) {
          const arcX = nx / max(0.25, sqrt(max(0.06, 1 - ny * ny)));
          const ribHit = abs((arcX * 3.0) - round(arcX * 3.0));
          if (ribHit < 0.055 && dy < -3) {
            ndl -= 0.09;
          } else if (ribHit < 0.11 && dx < 2 && dy < -4) {
            ndl += 0.04;
          }
        }

        // Glazed tile horizontal ring near collar
        if (dy === -1) ndl -= 0.18;

        // Upper-left warm sunset reflection crescent
        const d = bayer4(px0, py) / 16.0;
        let col = C.domeCobalt;
        if (rimHighlight && nx < -0.62 && ny < -0.18 && ndl > 0.62) {
          col = (d < 0.55 && nx < -0.75) ? C.domeGoldRim : C.domeSkyHi;
        } else if (ndl > 0.72) {
          col = d < 0.5 ? C.domeSkyHi : C.domeSkyMid;
        } else if (ndl > 0.54) {
          col = d < 0.5 ? C.domeSkyMid : C.domeAzure;
        } else if (ndl > 0.34) {
          col = d < 0.55 ? C.domeAzure : C.domeCobalt;
        } else if (ndl > 0.14) {
          col = d < 0.5 ? C.domeCobalt : C.domeDeep;
        } else if (ndl > -0.06) {
          col = d < 0.5 ? C.domeDeep : C.domeRoyal;
        } else if (ndl > -0.26) {
          col = d < 0.55 ? C.domeRoyal : C.domeNight;
        } else {
          col = d < 0.5 ? C.domeNight : C.domeShadow;
        }

        // Rim sky bounce on right-lower silhouette
        if (dx >= halfSpan - 2 && dy > -10 && dy < -2 && d > 0.55) {
          col = C.domeRoyal;
        }

        px(ctx, px0, py, col);
      }
    }

    // 5. Crisp whitewashed dome apex pedestal & Cycladic cross finial
    const apexY = icy - 2 - ry;
    rect(ctx, icx - 2, apexY - 3, 5, 4, C.whiteWarm);
    px(ctx, icx - 2, apexY - 3, C.whiteSpec);
    px(ctx, icx + 2, apexY - 3, C.whiteShade);
    px(ctx, icx + 2, apexY - 1, C.whiteDark);
    hline(ctx, icx - 3, icx + 3, apexY, C.whiteMid);
    hline(ctx, icx - 3, icx + 3, apexY + 1, C.domeNight);

    // Cross silhouette with 1px subtle right edge shadow
    const crossH = ir >= 26 ? 11 : 9;
    const armY = apexY - crossH + 3;
    vline(ctx, icx + 1, apexY - crossH, apexY - 3, C.outlineSoft);
    hline(ctx, icx - 3, icx + 4, armY + 1, C.outlineSoft);
    vline(ctx, icx, apexY - crossH, apexY - 3, C.whiteSpec);
    hline(ctx, icx - 3, icx + 3, armY, C.whiteSpec);
    px(ctx, icx + 3, armY, C.whiteLav);
    px(ctx, icx, apexY - crossH - 1, C.whiteSpec);
    // Tiny left sunset tip glint
    px(ctx, icx - 4, armY, C.domeGoldRim);
  }

  function drawArchedDrumWindow(ctx, cx, topY, w, h, leftLit) {
    const hw = w >> 1;
    const x0 = cx - hw;
    const x1 = x0 + w - 1;
    // Recessed arched surround
    for (let dy = 0; dy < h; dy++) {
      const py = topY + dy;
      const inArch = dy < hw + 1;
      const inset = inArch ? max(0, hw - dy) : 0;
      const lx = x0 + inset;
      const rx = x1 - inset;
      if (dy === 0) {
        hline(ctx, lx - 1, rx + 1, py - 1, leftLit ? C.whiteSpec : C.whiteCool);
      }
      for (let x = lx; x <= rx; x++) {
        let col = C.glassDark;
        if (x === lx) col = C.archMid;
        else if (x === rx && !leftLit) col = C.glassMid;
        else if (dy >= 2 && dy <= 4 && x === lx + 1) col = leftLit ? C.glassSunset : C.glassGlint;
        else if (dy > 4 && x < cx + 1) col = C.glassMid;
        px(ctx, x, py, col);
      }
      px(ctx, lx - 1, py, leftLit ? C.whiteDark : C.outlineSoft);
      px(ctx, rx + 1, py, leftLit ? C.whiteSpec : C.whiteLav);
    }
    // Sill
    hline(ctx, x0 - 1, x1 + 1, topY + h, C.whiteSpec);
    hline(ctx, x0 - 1, x1 + 1, topY + h + 1, C.whiteShade);
  }

  /* ------------------------------------------------------------------------
     Iconic Whitewashed Arched 3-Bell Kampanario Belfry (Real Sky Cutouts!)
     ------------------------------------------------------------------------ */

  function drawBellInArch(ctx, cx, topY, w, h) {
    const hw = w >> 1;
    // Dark horizontal timber cross-yoke beam inside arch
    hline(ctx, cx - hw, cx + hw, topY + 2, C.timberDark);
    hline(ctx, cx - hw, cx + hw, topY + 3, C.timberLit);
    // Suspension pin
    px(ctx, cx, topY + 4, C.bellShade);
    px(ctx, cx - 1, topY + 4, C.bellHi);
    // Bell crown & waist
    const by = topY + 5;
    rect(ctx, cx - 1, by, 3, 2, C.bellMid);
    px(ctx, cx - 1, by, C.bellHi);
    rect(ctx, cx - 2, by + 2, 5, 2, C.bellMid);
    px(ctx, cx - 2, by + 2, C.bellHi);
    px(ctx, cx + 2, by + 2, C.bellDark);
    // Bell flared skirt
    rect(ctx, cx - 3, by + 4, 7, 2, C.bellShade);
    px(ctx, cx - 3, by + 4, C.bellHi);
    px(ctx, cx - 2, by + 4, C.bellMid);
    px(ctx, cx + 3, by + 4, C.bellDark);
    hline(ctx, cx - 3, cx + 3, by + 6, C.bellDark);
    // Rim & clapper dot
    px(ctx, cx - 2, by + 5, C.bellHi);
    px(ctx, cx, by + 7, C.bellDark);
    if (h >= 14) {
      px(ctx, cx, by + 8, C.bellShade);
    }
  }

  function drawKampanario(ctx, cx, midY) {
    // Classic Oia stepped triangular triple-arch bell-gable at (908, 212)
    // Leaves ALL THREE arch interiors open so Pass 1 sunset sky glows through!
    const icx = cx | 0;
    const baseY = midY + 40; // y=252
    const leftX = icx - 19;  // 889
    const rightX = icx + 19; // 927

    // Arched opening cutout coordinates (pixel mask — unpainted sky!)
    const arches = [
      { cx: icx - 10, top: midY + 1, bot: midY + 16, hw: 4 }, // lower-left bell
      { cx: icx + 10, top: midY + 1, bot: midY + 16, hw: 4 }, // lower-right bell
      { cx: icx,      top: midY - 19, bot: midY - 2, hw: 5 }  // raised crown bell
    ];

    function isCutout(x, y) {
      for (let i = 0; i < arches.length; i++) {
        const a = arches[i];
        if (y < a.top || y > a.bot) continue;
        const dy = y - a.top;
        if (dy < a.hw) {
          const span = max(0, round(sqrt(max(0, a.hw * a.hw - (a.hw - dy) * (a.hw - dy)))));
          if (x >= a.cx - span && x <= a.cx + span) return true;
        } else {
          if (x >= a.cx - a.hw && x <= a.cx + a.hw) return true;
        }
      }
      return false;
    }

    // Main masonry gable body with stepped silhouette (no fill behind cutouts!)
    for (let y = midY - 28; y <= baseY; y++) {
      let x0 = leftX;
      let x1 = rightX;
      if (y < midY - 6) {
        // Upper central bell turret curving smoothly down to shoulders
        const t = (y - (midY - 28)) / 22;
        const hw = round(7 + 4 * sqrt(max(0, t)));
        x0 = icx - hw;
        x1 = icx + hw;
        if (y === midY - 28) { x0 = icx - 3; x1 = icx + 3; }
        else if (y === midY - 27) { x0 = icx - 5; x1 = icx + 5; }
      } else if (y < midY - 1) {
        // Flared curved shoulder cornice tying upper arch to twin lower arches
        const shoulder = (y - (midY - 6)) * 2;
        x0 = max(leftX, icx - 11 - shoulder);
        x1 = min(rightX, icx + 11 + shoulder);
      } else if (y >= midY + 26) {
        // Grounded wider base pedestal connecting solidly to church terrace
        x0 = leftX - 2;
        x1 = rightX + 2;
      }

      for (let x = x0; x <= x1; x++) {
        if (isCutout(x, y)) continue;
        const nx = (x - icx) / 20;
        const d = bayer4(x, y);
        let col = C.whiteWarm;
        if (x === x0) col = C.outlineSoft;
        else if (x === x1) col = C.outline;
        else if (x === x0 + 1) col = C.whiteSpec;
        else if (x === x1 - 1) col = C.whiteDark;
        else if (nx < -0.35) col = d < 10 ? C.whiteSpec : C.whiteLit;
        else if (nx < 0.15) col = d < 9 ? C.whiteWarm : C.whiteMid;
        else if (nx < 0.55) col = d < 8 ? C.whiteLav : C.whiteShade;
        else col = d < 8 ? C.whiteCool : C.whiteDeep;

        // Horizontal cornice stringcourse bands beneath upper & lower bells
        if (y === midY - 1 || y === midY + 17) col = nx < 0.1 ? C.whiteSpec : C.whiteMid;
        else if (y === midY || y === midY + 18) col = C.whiteDark;
        else if (y === midY + 25) col = nx < 0 ? C.whiteLit : C.whiteCool;
        else if (y === midY + 26) col = C.whiteDark;

        // Dark arch reveal edge pixels around sky cutouts
        if (isCutout(x - 1, y)) col = C.whiteDark;
        else if (isCutout(x + 1, y)) col = C.whiteSpec;
        else if (isCutout(x, y + 1)) col = C.whiteDeep;
        else if (isCutout(x, y - 1)) col = nx < 0.1 ? C.whiteSpec : C.whiteLav;

        px(ctx, x, y, col);
      }
    }

    // Crisp horizontal projecting molding sills
    hline(ctx, icx - 12, icx + 12, midY - 1, C.whiteSpec);
    hline(ctx, icx - 12, icx + 12, midY, C.whiteShade);
    hline(ctx, leftX - 2, rightX + 2, midY + 17, C.whiteSpec);
    hline(ctx, leftX - 2, rightX + 2, midY + 18, C.whiteShade);
    hline(ctx, leftX - 3, rightX + 3, midY + 26, C.whiteSpec);
    hline(ctx, leftX - 3, rightX + 3, midY + 27, C.outlineSoft);

    // Three dark bronze bell silhouettes suspended inside the open sky cutouts
    for (let i = 0; i < arches.length; i++) {
      const a = arches[i];
      drawBellInArch(ctx, a.cx, a.top + 1, a.hw * 2 - 1, a.bot - a.top);
    }

    // Delicate white Cycladic cross finial atop the central crown arch
    const topY = midY - 29;
    rect(ctx, icx - 2, topY - 1, 5, 2, C.whiteWarm);
    px(ctx, icx + 2, topY - 1, C.whiteShade);
    vline(ctx, icx + 1, topY - 11, topY - 1, C.outlineSoft);
    hline(ctx, icx - 3, icx + 4, topY - 7, C.outlineSoft);
    vline(ctx, icx, topY - 11, topY - 1, C.whiteSpec);
    hline(ctx, icx - 3, icx + 3, topY - 8, C.whiteSpec);
    px(ctx, icx + 3, topY - 8, C.whiteLav);
    px(ctx, icx - 4, topY - 8, C.domeGoldRim);
  }

  /* ------------------------------------------------------------------------
     Hero Round White Cycladic Windmill (cx=640, baseY=322, hub=640,250)
     NO static sails drawn — effects.js renders rotating 12-spoke sails!
     ------------------------------------------------------------------------ */

  function drawCycladicWindmill(ctx, cx, baseY, hubX, hubY) {
    const icx = cx | 0;
    const iby = baseY | 0;
    const towerTop = iby - 64; // y=258
    const baseHalfW = 25;      // base w=50 (615..665)
    const topHalfW = 22;       // top w=44 (618..662)

    // 1. Curved battered volcanic-stone plinth wrapping the round tower base (x=604..678, y=318..346)
    for (let dy = 0; dy < 28; dy++) {
      const py = iby - 4 + dy;
      const t = dy / 27;
      // Gently curving tapered retaining base flaring smoothly into the bluff
      const hw = round(31 + t * 8 + sqrt(t) * 3);
      for (let dx = -hw; dx <= hw; dx++) {
        const px0 = icx + dx;
        const nx = dx / max(1, hw);
        // Parabolic cylindrical course warp so masonry wraps around the round tower
        const courseY = dy - round((1 - nx * nx) * 2.5);
        const course = floor(courseY / 5);
        const mortarH = ((courseY % 5) + 5) % 5 === 0;
        const stoneSeed = dx + (course & 1) * 5;
        const stoneIdx = floor(stoneSeed / 8);
        const mortarV = (((stoneSeed % 8) + 8) % 8) === 0;
        const sv = hash2(stoneIdx + 17, course + 31);

        let col = C.stoneMid;
        if (dx === -hw || dx === hw) {
          col = dx < 0 ? C.outlineSoft : C.outline;
        } else if (dy <= 2) {
          // Curved coping rim hugging the cylinder base
          col = nx < -0.25 ? C.whiteSpec : (nx < 0.25 ? C.whiteWarm : (nx < 0.65 ? C.whiteLav : C.whiteCool));
        } else if (dy === 3) {
          col = nx < 0.1 ? C.whiteShade : C.stoneDark;
        } else if (mortarH || mortarV) {
          col = nx < 0 ? C.stoneShade : C.stoneDark;
        } else if (dy >= 22 && sv > 0.35) {
          // Lower courses blend organically into dark volcanic caldera rock
          col = nx < -0.2 ? C.rockWarm : (nx < 0.35 ? C.rockMid : C.rockShade);
        } else {
          const litScore = -nx * 0.65 + (sv - 0.5) * 0.45 - t * 0.22;
          if (litScore > 0.42) col = C.stoneLit;
          else if (litScore > 0.08) col = C.stoneMid;
          else if (litScore > -0.24) col = C.stoneCool;
          else col = C.stoneShade;
        }
        // Jagged organic lower skirt merging into volcanic bluff
        if (dy >= 23 && abs(dx) > hw - 3 && hash2(px0, py) > 0.52) continue;
        px(ctx, px0, py, col);
      }
    }
    // Curved ground-contact shadow under whitewashed tower skirt
    for (let dx = -26; dx <= 27; dx++) {
      const sag = round((1 - (dx / 27) * (dx / 27)) * 2);
      px(ctx, icx + dx, iby + sag - 1, dx < 0 ? C.whiteDeep : C.stoneDark);
    }

    // 2. Cylindrical tapered limewashed white tower (w=48 avg, h=64)
    for (let y = towerTop; y <= iby - 1; y++) {
      const t = (y - towerTop) / (iby - towerTop);
      const hw = round(topHalfW + (baseHalfW - topHalfW) * t);
      const lx = icx - hw;
      const rx = icx + hw;
      const underCap = y - towerTop;

      for (let x = lx; x <= rx; x++) {
        const nx = (x - icx) / hw; // -1..1
        const d = bayer4(x, y);
        let col = C.whiteWarm;

        if (x === lx) col = C.outlineSoft;
        else if (x === rx) col = C.outline;
        else if (nx < -0.78) col = C.domeGoldRim;
        else if (nx < -0.58) col = d < 12 ? C.whiteSpec : C.whiteLit;
        else if (nx < -0.32) col = d < 10 ? C.whiteLit : C.whiteWarm;
        else if (nx < -0.04) col = d < 9 ? C.whiteWarm : C.whiteMid;
        else if (nx < 0.22) col = d < 9 ? C.whiteTint : C.whiteLav;
        else if (nx < 0.46) col = d < 9 ? C.whiteLav : C.whiteShade;
        else if (nx < 0.72) col = d < 8 ? C.whiteCool : C.whiteDeep;
        else col = d < 8 ? C.whiteDeep : C.whiteDark;

        // Subtle curved limewash plaster trowel texture & weathered base dampness
        const plaster = hash2(x >> 1, y >> 1);
        if (plaster > 0.91 && nx > -0.7 && nx < 0.85 && underCap > 5) {
          col = nx < 0.05 ? C.whiteMid : C.whiteCool;
        }
        if (y >= iby - 4) {
          col = nx < -0.1 ? (d < 8 ? C.stoneLit : C.whiteMid) : C.whiteDark;
        }

        // Crisp overhanging shadow cast by conical thatch eaves (slightly lower on right)
        const shadowDepth = 3 + max(0, round((nx + 0.4) * 3.5));
        if (underCap < shadowDepth) {
          if (underCap === 0) col = C.deepVoid;
          else if (underCap < shadowDepth - 1) col = nx < 0 ? C.whiteDeep : C.archDark;
          else col = d < 9 ? (nx < 0 ? C.whiteShade : C.whiteDark) : col;
        }
        px(ctx, x, y, col);
      }
    }

    // 3. Recessed arched cobalt ground doorway (facing viewer-left)
    const doorX = icx - 10;
    const doorY = iby - 26;
    drawCycladicDoor(ctx, doorX, doorY, 13, 25, true, false);
    // Stone threshold landing step protruding slightly from curved base
    hline(ctx, doorX - 2, doorX + 14, iby - 1, C.stoneLit);
    hline(ctx, doorX - 3, doorX + 15, iby, C.stoneMid);
    hline(ctx, doorX - 3, doorX + 15, iby + 1, C.stoneDark);

    // 4. Tiny arched upper cobalt window
    drawArchedWindow(ctx, icx - 6, towerTop + 19, 8, 11, true, true, false);

    // Subtle right side tiny peep slit window
    rect(ctx, icx + 12, towerTop + 29, 3, 6, C.archDark);
    px(ctx, icx + 12, towerTop + 29, C.whiteShade);
    vline(ctx, icx + 15, towerTop + 29, towerTop + 34, C.whiteDeep);

    // 5. Dark weathered conical straw-thatched cap peaking at y=230
    const capPeakY = iby - 92; // y=230
    const capBaseY = towerTop + 4; // y=262 (flared overhang skirt)
    const capH = capBaseY - capPeakY; // 32px
    const capMaxHalfW = 28; // x=612..668 overhang

    for (let y = capPeakY; y <= capBaseY; y++) {
      const t = (y - capPeakY) / capH;
      // Gently convex conical thatched profile
      const hw = round(capMaxHalfW * (0.04 + 0.96 * Math.pow(t, 0.88)));
      const tier = ((y - capPeakY) % 5);
      for (let dx = -hw; dx <= hw; dx++) {
        const x = icx + dx;
        const nx = hw > 0 ? dx / hw : 0;
        const isRim = (dx === -hw || dx === hw);
        if (isRim) {
          px(ctx, x, y, dx < 0 ? C.outlineWarm : C.outline);
          continue;
        }
        // Jagged straw eaves bottom edge
        if (y === capBaseY && ((x + (hash2(x, 9) > 0.5 ? 1 : 0)) & 1) === 0 && abs(dx) < hw - 1) {
          px(ctx, x, y + 1, nx < 0 ? C.thatchUmber : C.thatchDeep);
        }

        const strand = hash2(dx + (y >> 1) * 3, y >> 2);
        const d = bayer4(x, y);
        let col = C.thatchMid;
        if (nx < -0.58) col = (d < 10 || strand > 0.6) ? C.thatchSpec : C.thatchLit;
        else if (nx < -0.22) col = d < 9 ? C.thatchLit : C.thatchMid;
        else if (nx < 0.08) col = d < 8 ? C.thatchMid : C.thatchWarm;
        else if (nx < 0.36) col = d < 9 ? C.thatchWarm : C.thatchUmber;
        else if (nx < 0.68) col = d < 8 ? C.thatchUmber : C.thatchDark;
        else col = d < 8 ? C.thatchDark : C.thatchDeep;

        // Horizontal thatched bundle ring shadow lines
        if (tier === 0 && y > capPeakY + 3 && y < capBaseY - 1) {
          col = nx < 0 ? C.thatchWarm : C.thatchDeep;
        } else if (tier === 1 && y > capPeakY + 4 && nx < -0.1) {
          col = C.thatchSpec;
        }
        // Radial reed streak texture
        if (strand < 0.14 && nx > -0.8) col = nx < 0.1 ? C.thatchWarm : C.thatchDeep;
        px(ctx, x, y, col);
      }
    }

    // Wooden apex cap finial spike
    rect(ctx, icx - 1, capPeakY - 3, 3, 4, C.timberMid);
    px(ctx, icx - 1, capPeakY - 3, C.thatchSpec);
    px(ctx, icx + 1, capPeakY - 3, C.timberDark);
    px(ctx, icx, capPeakY - 5, C.thatchLit);

    // 6. Dark timber hub recess at (hubX=640, hubY=250) — NO static sails!
    const ihx = hubX | 0;
    const ihy = hubY | 0;
    for (let dy = -5; dy <= 5; dy++) {
      for (let dx = -5; dx <= 5; dx++) {
        const d2 = dx * dx + dy * dy;
        if (d2 > 26) continue;
        let col = C.deepVoid;
        if (d2 >= 18) col = dy < 0 && dx < 0 ? C.thatchLit : C.timberDark;
        else if (d2 >= 11) col = dx < 0 ? C.timberLit : C.timberMid;
        else if (d2 >= 5) col = C.timberDark;
        else col = dx <= -1 && dy <= -1 ? C.ironHi : C.deepVoid;
        px(ctx, ihx + dx, ihy + dy, col);
      }
    }
    // Outer shadow bracket ring anchoring axle into thatch
    px(ctx, ihx - 4, ihy + 5, C.thatchDeep);
    px(ctx, ihx + 4, ihy + 5, C.thatchDeep);

    // 7. Grounded curved terrace landing + stepped parapet stair linking plinth to east terrace
    drawDryStoneWall(ctx, icx + 32, iby + 2, 28, 34, true);
    rect(ctx, icx + 58, iby + 6, 36, 44, C.stoneShade);
    drawStairFlight(ctx, icx + 56, iby + 2, 34, 30, 6, false);
    // Low whitewashed retaining parapet cheek sealing east stair cleanly to lower bluff
    hline(ctx, icx + 32, icx + 60, iby + 1, C.whiteSpec);
    hline(ctx, icx + 32, icx + 60, iby + 2, C.whiteMid);
  }

  /* ------------------------------------------------------------------------
     Architectural Primitives: Houses, Arches, Shutters, Stairs, Glows, Signs
     ------------------------------------------------------------------------ */

  function drawArchedWindow(ctx, x, y, w, h, hasShutters, litDusk, warmGlow) {
    const ix = x | 0;
    const iy = y | 0;
    const iw = w | 0;
    const ih = h | 0;
    const hw = iw >> 1;

    // Cobalt folded wooden shutters flanking the arched opening
    if (hasShutters && iw >= 7) {
      const sw = 4;
      for (let sy = iy + hw - 1; sy < iy + ih; sy++) {
        const isSlat = ((sy - iy) & 1) === 0;
        // Left shutter (sunlit cobalt)
        rect(ctx, ix - sw - 1, sy, sw, 1, isSlat ? C.shutHi : C.shutLit);
        px(ctx, ix - sw - 1, sy, C.outlineSoft);
        px(ctx, ix - 2, sy, C.shutDark);
        // Right shutter (shaded cobalt)
        rect(ctx, ix + iw + 1, sy, sw, 1, isSlat ? C.shutLit : C.shutMid);
        px(ctx, ix + iw + sw, sy, C.outline);
        px(ctx, ix + iw + 1, sy, C.shutDeep);
      }
      hline(ctx, ix - sw - 1, ix - 2, iy + hw - 2, C.outlineSoft);
      hline(ctx, ix - sw - 1, ix - 2, iy + ih, C.outlineSoft);
      hline(ctx, ix + iw + 1, ix + iw + sw, iy + hw - 2, C.outline);
      hline(ctx, ix + iw + 1, ix + iw + sw, iy + ih, C.outline);
    }

    // Arched dark recess & glass/warm interior panes
    for (let dy = 0; dy < ih; dy++) {
      const py = iy + dy;
      const inset = dy < hw ? max(0, round(hw - sqrt(max(0, hw * hw - (hw - dy) * (hw - dy))))) : 0;
      const lx = ix + inset;
      const rx = ix + iw - 1 - inset;
      // Top white arch lintel lip
      if (dy === 0) {
        hline(ctx, lx - 1, rx + 1, py - 1, C.whiteSpec);
      }
      for (let px0 = lx; px0 <= rx; px0++) {
        let col = C.glassDark;
        if (px0 === lx || dy === 0) col = C.archMid;
        else if (px0 === rx) col = C.whiteDeep;
        else if (warmGlow) {
          const gy = (dy / ih);
          if (gy > 0.65 && abs(px0 - (ix + hw)) <= 1) col = C.glowCore;
          else if (gy > 0.35) col = bayer4(px0, py) < 10 ? C.glowHot : C.glowMid;
          else col = bayer4(px0, py) < 8 ? C.glowMid : C.glowWarm;
        } else {
          if (dy <= 3 && px0 === lx + 1) col = litDusk ? C.glassSunset : C.glassGlint;
          else if (dy >= 4 && dy <= ih - 3 && px0 < ix + hw + 1) col = C.glassMid;
          // Delicate white window cross muntin
          if (dy === floor(ih * 0.56) || (px0 === ix + hw && dy >= 2)) col = C.whiteLav;
        }
        px(ctx, px0, py, col);
      }
      // Left recessed shadow reveal vs right lit edge
      px(ctx, lx - 1, py, C.whiteDark);
      px(ctx, rx + 1, py, C.whiteSpec);
    }
    // Projecting stone sill + contact shadow
    hline(ctx, ix - 2, ix + iw + 1, iy + ih, C.whiteSpec);
    hline(ctx, ix - 2, ix + iw + 1, iy + ih + 1, C.whiteShade);
    hline(ctx, ix - 1, ix + iw, iy + ih + 2, C.whiteDark);
  }

  function drawCycladicDoor(ctx, x, y, w, h, arched, warmGlow) {
    const ix = x | 0;
    const iy = y | 0;
    const iw = w | 0;
    const ih = h | 0;
    const hw = iw >> 1;

    for (let dy = 0; dy < ih; dy++) {
      const py = iy + dy;
      const inset = (arched && dy < hw)
        ? max(0, round(hw - sqrt(max(0, hw * hw - (hw - dy) * (hw - dy)))))
        : 0;
      const lx = ix + inset;
      const rx = ix + iw - 1 - inset;

      if (dy === 0 && arched) hline(ctx, lx - 1, rx + 1, py - 1, C.whiteSpec);

      for (let px0 = lx; px0 <= rx; px0++) {
        let col = C.shutMid;
        if (warmGlow) {
          // Cozy candlelit Cycladic interior with soft radial Bayer-dithered amber glow
          const cxMid = ix + hw;
          const lampY = iy + floor(ih * 0.34);
          const nx = (px0 - cxMid) / max(1, hw * 0.92);
          const ny = (py - lampY) / max(1, ih * 0.72);
          const dist = sqrt(nx * nx * 0.95 + ny * ny * 0.85);
          const d = bayer4(px0, py) / 16.0;
          if (px0 === lx || dy <= 1) col = C.timberDark;
          else if (dy === 2 && abs(px0 - cxMid) <= hw - 1) col = C.timberMid;
          else if (abs(px0 - cxMid) <= 0 && dy >= 2 && dy <= floor(ih * 0.28)) col = C.iron;
          else if (dist < 0.22) col = d < 0.65 ? C.glowCore : C.glowHot;
          else if (dist < 0.48) col = d < 0.55 ? C.glowHot : C.glowMid;
          else if (dist < 0.76) col = d < 0.55 ? C.glowMid : C.glowWarm;
          else if (dist < 1.05) col = d < 0.5 ? C.glowWarm : C.glowSoft;
          else col = d < 0.55 ? C.glowSoft : C.glowEdge;

          // Subtle recessed warm-umber lower jamb shading meeting the stone threshold cleanly
          if (ih >= 32) {
            if (px0 <= lx + 2 || px0 >= rx - 2) {
              col = (px0 === lx || px0 === rx) ? C.timberDark : (d < 0.5 ? C.glowEdge : C.glowSoft);
            } else if (dy >= ih - 4) {
              col = dy >= ih - 2 ? C.glowWarm : (d < 0.55 ? C.glowMid : C.glowWarm);
            }
          }
          // Pendant copper lamp shade glint
          if (dy === floor(ih * 0.30) && abs(px0 - cxMid) <= 2) col = C.timberLit;
          if (dy === floor(ih * 0.31) && abs(px0 - cxMid) <= 1) col = C.glowCore;
        } else {
          // Classic planked cobalt Cycladic wooden door
          const plank = ((px0 - ix) % 3) === 0;
          if (px0 === lx) col = C.shutDeep;
          else if (px0 === rx) col = C.shutHi;
          else if (plank) col = C.shutDark;
          else if (dy === floor(ih * 0.45)) col = C.shutHi;
          else if (dy === floor(ih * 0.45) + 1) col = C.shutDeep;
          else col = px0 < ix + hw ? C.shutLit : C.shutMid;
          // Small upper transom pane
          if (dy >= 4 && dy <= 7 && px0 >= ix + hw - 2 && px0 <= ix + hw + 1) {
            col = dy === 5 && px0 === ix + hw - 1 ? C.glassSunset : C.glassDark;
          }
          // Iron latch handle
          if (dy === floor(ih * 0.56) && px0 === ix + iw - 3) col = C.domeGoldRim;
        }
        px(ctx, px0, py, col);
      }
      // Plaster arch depth reveal
      px(ctx, lx - 1, py, C.whiteDark);
      px(ctx, rx + 1, py, C.whiteSpec);
    }
    if (!arched) {
      hline(ctx, ix - 2, ix + iw + 1, iy - 1, C.whiteSpec);
      hline(ctx, ix - 2, ix + iw + 1, iy, C.whiteDark);
    }
  }

  function drawDitherGlowSpill(ctx, cx, y0, halfW, h) {
    // Smooth low-alpha stepped warm amber trapezoid/ellipse fanning softly across marble plaza
    const icx = cx | 0;
    const iy = y0 | 0;
    const bands = [
      { dy0: 0, h: max(4, round(h * 0.25)), wScale: 0.72, alpha: 0.20, col: C.glowHot },
      { dy0: 1, h: max(6, round(h * 0.48)), wScale: 0.90, alpha: 0.14, col: C.glowMid },
      { dy0: 2, h: max(8, round(h * 0.76)), wScale: 1.08, alpha: 0.10, col: C.glowMid },
      { dy0: 3, h: max(10, round(h * 1.00)), wScale: 1.24, alpha: 0.08, col: C.glowWarm }
    ];
    for (let b = 0; b < bands.length; b++) {
      const band = bands[b];
      ctx.globalAlpha = band.alpha;
      ctx.fillStyle = band.col;
      for (let dy = band.dy0; dy < band.h; dy++) {
        const py = iy + dy;
        const t = dy / max(1, band.h);
        // Gentle flaring trapezoid tapering cleanly to rounded elliptical front lip
        const tipRound = t > 0.72 ? sqrt(max(0, 1 - ((t - 0.72) / 0.28) * ((t - 0.72) / 0.28))) : 1.0;
        const hw = round(halfW * band.wScale * (0.78 + t * 0.34) * tipRound);
        if (hw > 0) ctx.fillRect(icx - hw, py, hw * 2, 1);
      }
    }
    ctx.globalAlpha = 1;
  }

  function drawCycladicHouse(ctx, cfg) {
    const x = cfg.x | 0;
    const y = cfg.y | 0;
    const w = cfg.w | 0;
    const h = cfg.h | 0;
    const sideW = (cfg.sideW || 0) | 0;
    const ramp = RAMPS[cfg.tone || 'white'] || RAMPS.white;
    const vaulted = !!cfg.vaulted;
    const vaultH = cfg.vaultH ? (cfg.vaultH | 0) : max(8, min(16, floor(w * 0.2)));
    const terraceTop = cfg.terraceTop !== false;
    const outlineTop = cfg.outlineTop !== false;

    // 1. Optional soft cast sunset shadow falling rightward (narrow 3px dither seam only)
    if (cfg.castShadow !== false && sideW > 0) {
      const shW = min(6, max(3, sideW >> 1));
      const sx0 = x + w + sideW;
      for (let py = y + 6; py < y + h - 1; py++) {
        for (let sx = 0; sx < shW; sx++) {
          const px0 = sx0 + sx;
          if (sx < shW - 2) px(ctx, px0, py, C.whiteShade);
          else if (bayer4(px0, py) < (sx === shW - 2 ? 10 : 5)) px(ctx, px0, py, C.whiteLav);
        }
      }
    }

    // 2. Barrel-vaulted hyposkafa roof (silky solid tonal bands, 3px narrow edge dither)
    if (vaulted) {
      const vx0 = x;
      const vx1 = x + w;
      const vcx = x + (w >> 1);
      const vr = max(4, w >> 1);
      for (let dy = 0; dy < vaultH; dy++) {
        const py = y - vaultH + dy;
        const t = dy / vaultH;
        const span = round(vr * sqrt(max(0, 1 - (1 - t) * (1 - t))));
        const lx = max(vx0, vcx - span);
        const rx = min(vx1 - 1, vcx + span);
        for (let px0 = lx; px0 <= rx; px0++) {
          const nx = (px0 - vcx) / max(1, vr);
          const d = bayer4(px0, py) / 16.0;
          let col = ramp.roof;
          if (px0 === lx) col = outlineTop ? C.outlineSoft : ramp.spec;
          else if (px0 === rx) col = C.outlineSoft;
          else if (dy <= 1) col = nx < 0.2 ? C.whiteSpec : (nx < 0.55 ? ramp.lit : ramp.roofShade);
          else {
            const lum = -nx * 0.85 + (1 - t) * 0.18;
            if (lum > 0.48) col = C.whiteSpec;
            else if (lum > 0.36) col = d < 0.5 ? C.whiteSpec : ramp.lit;
            else if (lum > 0.18) col = ramp.lit;
            else if (lum > 0.06) col = d < 0.5 ? ramp.lit : ramp.front;
            else if (lum > -0.10) col = ramp.front;
            else if (lum > -0.22) col = d < 0.5 ? ramp.front : ramp.mid;
            else if (lum > -0.40) col = ramp.sideLit;
            else if (lum > -0.52) col = d < 0.5 ? ramp.sideLit : ramp.sideMid;
            else col = ramp.sideMid;
          }
          px(ctx, px0, py, col);
        }
        // Vault depth extrusion stretching back along shaded side return
        if (sideW > 0 && dy >= 1) {
          for (let sx = 0; sx < sideW; sx++) {
            const px0 = rx + 1 + sx;
            const drop = sx * (vaultH / max(1, sideW)) * 0.25;
            if (dy >= drop) {
              px(ctx, px0, py, sx === sideW - 1 ? C.outline : (sx < sideW * 0.55 ? ramp.sideMid : ramp.sideDeep));
            }
          }
        }
      }
      // Curved cornice overhang line under barrel vault
      hline(ctx, x - 1, x + w, y, C.whiteSpec);
      hline(ctx, x - 1, x + w, y + 1, ramp.under);
    } else if (terraceTop) {
      // Classic Cycladic flat parapet terrace roof with sunlit coping cap
      hline(ctx, x - 1, x + w + sideW, y - 3, outlineTop ? C.outlineSoft : ramp.spec);
      hline(ctx, x - 1, x + w - 1, y - 2, C.whiteSpec);
      hline(ctx, x - 1, x + w - 1, y - 1, ramp.lit);
      hline(ctx, x, x + w - 1, y, ramp.roofShade);
      hline(ctx, x, x + w - 1, y + 1, ramp.under);
      if (sideW > 0) {
        hline(ctx, x + w, x + w + sideW, y - 2, ramp.sideLit);
        hline(ctx, x + w, x + w + sideW, y - 1, ramp.sideMid);
        hline(ctx, x + w, x + w + sideW, y, ramp.sideDark);
      }
    }

    // 3. Lit front Cycladic facade (silky solid limewash — narrow 3-5px edge transition ONLY)
    for (let py = y + (vaulted ? 2 : 1); py < y + h; py++) {
      const fy = (py - y) / max(1, h);
      for (let px0 = x; px0 < x + w; px0++) {
        const dxL = px0 - x;
        const dxR = (x + w - 1) - px0;
        const d = bayer4(px0, py);
        const tex = hash2(px0 >> 2, py >> 2);
        let col = ramp.front;

        if (px0 === x) col = outlineTop ? C.outlineSoft : ramp.spec;
        else if (px0 === x + 1) col = ramp.spec;
        else if (px0 === x + w - 1 && sideW === 0) col = C.outline;
        else if (px0 === x + w - 1 && sideW > 0) col = ramp.lit;
        else if (dxL <= 5 && fy < 0.78) col = (dxL <= 2 || d < 8) ? ramp.lit : ramp.front;
        else if (dxR <= 5 && sideW === 0) col = (dxR <= 2 || d < 7) ? ramp.mid : ramp.front;
        else if (dxR <= 4 && sideW > 0) col = d < 6 ? ramp.lit : ramp.front;
        else if (tex > 0.945 && fy > 0.16 && fy < 0.82) col = ramp.mid;

        // Under-eave whisper shadow + grounded base plinth skirt
        if (py === y + 2 && !vaulted) col = d < 9 ? ramp.mid : ramp.front;
        if (py >= y + h - 5 && fy > 0.65) {
          col = py >= y + h - 2 ? C.stoneShade : (py === y + h - 3 ? C.stoneMid : ramp.mid);
        }
        px(ctx, px0, py, col);
      }
    }

    // 4. Shaded right side return (clean cool periwinkle/lavender, narrow 3px edge seam)
    if (sideW > 0) {
      const sx0 = x + w;
      for (let py = y + 1; py < y + h; py++) {
        const fy = (py - y) / max(1, h);
        for (let sx = 0; sx < sideW; sx++) {
          const px0 = sx0 + sx;
          const d = bayer4(px0, py);
          let col = ramp.sideMid;
          if (sx === sideW - 1) col = C.outline;
          else if (sx === 0) col = ramp.sideLit;
          else if (sx >= sideW - 4) col = (sx >= sideW - 2 || d < 8) ? ramp.sideDeep : ramp.sideMid;
          else if (sx <= 3) col = d < 7 ? ramp.sideLit : ramp.sideMid;
          if (py <= y + 3) col = ramp.sideDark;
          else if (py >= y + h - 5 && fy > 0.55) {
            col = py >= y + h - 2 ? C.stoneDark : (py === y + h - 3 ? C.stoneShade : ramp.sideDeep);
          }
          px(ctx, px0, py, col);
        }
      }
      // Subtle crisp corner highlight line separating front from side return
      vline(ctx, sx0 - 1, y + 2, y + h - 2, ramp.spec);
      vline(ctx, sx0, y + 2, y + h - 2, ramp.sideLit);
    }

    // Bottom foundation seam line
    hline(ctx, x, x + w + sideW - 1, y + h - 1, C.outline);

    // Optional rounded corner stone buttress or side drain lip
    if (cfg.buttressLeft) {
      for (let dy = 0; dy < min(18, h - 6); dy++) {
        const bw = 1 + floor(dy / 5);
        rect(ctx, x - bw, y + h - min(18, h - 6) + dy, bw, 1, dy < 4 ? ramp.spec : ramp.lit);
        px(ctx, x - bw, y + h - min(18, h - 6) + dy, C.outlineSoft);
      }
    }
    if (cfg.chimney) {
      drawCycladicChimney(ctx, x + (cfg.chimneyX !== undefined ? cfg.chimneyX : w - 10), vaulted ? y - vaultH + 2 : y - 3);
    }
  }

  function drawCycladicChimney(ctx, cx, baseY) {
    const icx = cx | 0;
    const iby = baseY | 0;
    rect(ctx, icx - 2, iby - 10, 5, 11, C.whiteWarm);
    vline(ctx, icx - 3, iby - 10, iby, C.outlineSoft);
    vline(ctx, icx - 2, iby - 10, iby, C.whiteSpec);
    vline(ctx, icx + 1, iby - 10, iby, C.whiteShade);
    vline(ctx, icx + 2, iby - 10, iby, C.outline);
    // Tiny hooded cap
    hline(ctx, icx - 4, icx + 3, iby - 11, C.whiteSpec);
    hline(ctx, icx - 3, icx + 2, iby - 12, C.whiteWarm);
    hline(ctx, icx - 1, icx + 1, iby - 13, C.outlineSoft);
    hline(ctx, icx - 2, icx + 1, iby - 10, C.deepVoid);
  }

  function drawStairFlight(ctx, x, y, w, h, steps, goingLeft) {
    const ix = x | 0;
    const iy = y | 0;
    const iw = w | 0;
    const ih = h | 0;
    const n = max(3, steps | 0);
    const stepW = iw / n;
    const stepH = ih / n;

    // Backing wall triangle under steps
    const poly = goingLeft
      ? [[ix, iy + ih], [ix + iw, iy], [ix + iw, iy + ih]]
      : [[ix, iy], [ix + iw, iy + ih], [ix, iy + ih]];
    fillPolyScan(ctx, poly, goingLeft ? C.whiteShade : C.whiteWarm);

    // Individual treads (sunlit cream) & risers (cool lavender shadow)
    for (let i = 0; i < n; i++) {
      const sy = round(iy + i * stepH);
      const nextY = round(iy + (i + 1) * stepH);
      const rh = max(2, nextY - sy);
      const sx = goingLeft
        ? round(ix + iw - (i + 1) * stepW)
        : round(ix + i * stepW);
      const sw = max(4, round(stepW) + 2);
      // Horizontal sunlit tread
      hline(ctx, sx, sx + sw, sy, C.whiteSpec);
      hline(ctx, sx, sx + sw, sy + 1, goingLeft ? C.whiteLit : C.whiteMid);
      // Vertical riser
      rect(ctx, sx, sy + 2, sw, rh - 1, goingLeft ? C.whiteShade : C.whiteCool);
      px(ctx, sx + (goingLeft ? 0 : sw - 1), sy + 2, C.outlineSoft);
      // Low stepped parapet edge
      const pxTop = goingLeft ? sx - 1 : sx + sw - 1;
      rect(ctx, pxTop, sy - 4, 2, rh + 4, goingLeft ? C.whiteSpec : C.whiteShade);
      px(ctx, pxTop, sy - 5, C.outlineSoft);
    }
    // Sweeping low railing cap diagonal
    line1(ctx,
      goingLeft ? ix + iw : ix, iy - 4,
      goingLeft ? ix : ix + iw, iy + ih - 4,
      C.whiteSpec
    );
    line1(ctx,
      goingLeft ? ix + iw : ix, iy - 3,
      goingLeft ? ix : ix + iw, iy + ih - 3,
      C.outlineSoft
    );
  }

  function drawPergola(ctx, x, y, w, postH) {
    const ix = x | 0;
    const iy = y | 0;
    const iw = w | 0;
    // Vertical timber posts
    if (postH > 0) {
      rect(ctx, ix + 1, iy + 2, 2, postH, C.timberMid);
      vline(ctx, ix + 1, iy + 2, iy + 2 + postH, C.timberLit);
      rect(ctx, ix + iw - 3, iy + 2, 2, postH, C.timberDark);
    }
    // Main horizontal beam & overhanging rafters
    hline(ctx, ix - 2, ix + iw + 2, iy, C.timberLit);
    hline(ctx, ix - 2, ix + iw + 2, iy + 1, C.timberMid);
    hline(ctx, ix - 2, ix + iw + 2, iy + 2, C.timberDark);
    for (let rx = ix + 2; rx < ix + iw; rx += 6) {
      rect(ctx, rx, iy - 2, 2, 2, C.timberLit);
      px(ctx, rx + 1, iy - 1, C.timberDark);
    }
  }

  function drawBalconyRail(ctx, x, y, w, h) {
    const ix = x | 0;
    const iy = y | 0;
    const iw = w | 0;
    const ih = h | 0;
    hline(ctx, ix, ix + iw, iy, C.shutHi);
    hline(ctx, ix, ix + iw, iy + 1, C.shutDark);
    hline(ctx, ix, ix + iw, iy + ih, C.shutDark);
    for (let bx = ix; bx <= ix + iw; bx += 4) {
      vline(ctx, bx, iy + 1, iy + ih - 1, bx < ix + (iw >> 1) ? C.shutLit : C.shutDark);
    }
  }

  function drawSignPlaque(ctx, pf, text, cx, cy, style) {
    if (!pf || !text) return;
    const scale = 1;
    const gap = text.length <= 4 ? 2 : 1;
    const tw = pf.measureWidth(text, scale, gap);
    const padX = 5;
    const pw = tw + padX * 2;
    const ph = 12;
    const x0 = round(cx - pw * 0.5);
    const y0 = round(cy - ph * 0.5);

    const isWood = style === 'wood';
    const bg = isWood ? C.signWood : C.signBlue;
    const bgTop = isWood ? C.signWoodLit : C.signBlueLit;
    const border = isWood ? C.signWoodDark : C.whiteSpec;
    const txtColor = isWood ? C.signGold : C.signCream;

    // Tiny iron bracket pins on top
    px(ctx, x0 + 3, y0 - 2, C.iron);
    px(ctx, x0 + pw - 4, y0 - 2, C.iron);
    px(ctx, x0 + 3, y0 - 1, C.ironHi);
    px(ctx, x0 + pw - 4, y0 - 1, C.ironHi);

    // Subtle cast drop shadow beneath plaque
    rect(ctx, x0 + 1, y0 + ph, pw, 2, C.whiteShade);

    // Outer frame & dark recessed face (NO text outline bleed at scale=1!)
    rect(ctx, x0, y0, pw, ph, border);
    rect(ctx, x0 + 1, y0 + 1, pw - 2, ph - 2, bg);
    hline(ctx, x0 + 1, x0 + pw - 2, y0 + 1, bgTop);
    hline(ctx, x0 + 1, x0 + pw - 2, y0 + ph - 2, isWood ? C.signWoodDark : C.shutDeep);

    // Subtle corner rivets / ceramic corner dots
    px(ctx, x0 + 1, y0 + 1, isWood ? C.domeGoldRim : border);
    px(ctx, x0 + pw - 2, y0 + 1, isWood ? C.domeGoldRim : border);
    px(ctx, x0 + 1, y0 + ph - 2, border);
    px(ctx, x0 + pw - 2, y0 + ph - 2, border);

    // Razor-crisp PixelFont text centered vertically (5px tall in 12px plaque)
    pf.drawText(ctx, text, round(cx), y0 + 4, {
      scale: scale,
      gap: gap,
      align: 'center',
      color: txtColor,
      outlineColor: null
    });
  }

  /* ------------------------------------------------------------------------
     Bougainvillea, Olive Shrubs, Terracotta Pots & Lanterns
     ------------------------------------------------------------------------ */

  function drawBougainvilleaCluster(ctx, cx, cy, rx, ry, seed) {
    const icx = cx | 0;
    const icy = cy | 0;
    const irx = max(3, rx | 0);
    const iry = max(3, ry | 0);

    // 1. Deep olive leaf shadow bed behind blossoms
    for (let dy = -iry - 1; dy <= iry + 1; dy++) {
      for (let dx = -irx - 1; dx <= irx + 1; dx++) {
        const d2 = (dx * dx) / ((irx + 1.2) * (irx + 1.2)) + (dy * dy) / ((iry + 1.2) * (iry + 1.2));
        const n = hash2(icx + dx + seed * 13, icy + dy + seed * 7);
        if (d2 + (n - 0.5) * 0.55 < 1.0) {
          const col = (dx < 0 && dy < 0) ? C.leafMid : (dy > 1 ? C.leafDeep : C.leafShade);
          px(ctx, icx + dx, icy + dy, col);
        }
      }
    }

    // 2. Layered magenta / fuchsia bougainvillea bracts (warm sunset left tips!)
    for (let dy = -iry; dy <= iry; dy++) {
      for (let dx = -irx; dx <= irx; dx++) {
        const nx = dx / irx;
        const ny = dy / iry;
        const d2 = nx * nx + ny * ny;
        const n = hash2(icx + dx * 2 + seed * 5, icy + dy * 2 + seed * 11);
        if (d2 + (n - 0.45) * 0.65 > 0.92) continue;
        // Let occasional deep olive leaves peek through inner cluster
        if (n < 0.22 && d2 < 0.65) {
          px(ctx, icx + dx, icy + dy, (nx < 0 && ny < 0) ? C.leafHi : C.leafShade);
          continue;
        }
        const lit = -nx * 0.55 - ny * 0.55 + (n - 0.5) * 0.6;
        let col = C.bougMid;
        if (lit > 0.55) col = C.bougTip;
        else if (lit > 0.22) col = C.bougLit;
        else if (lit > -0.15) col = C.bougMid;
        else if (lit > -0.45) col = C.bougShade;
        else col = C.bougDeep;
        px(ctx, icx + dx, icy + dy, col);
      }
    }
  }

  function drawVineCascade(ctx, x0, y0, count, dxStep, dyStep, seed) {
    let cx = x0;
    let cy = y0;
    for (let i = 0; i < count; i++) {
      const h = hash2(i + seed * 19, seed * 31);
      const rx = 5 + floor(h * 5);
      const ry = 4 + floor(hash2(seed * 7, i + 3) * 4);
      drawBougainvilleaCluster(ctx, round(cx), round(cy), rx, ry, seed + i * 3);
      // Connecting olive vine twig
      if (i > 0) {
        line1(ctx, round(cx - dxStep), round(cy - dyStep), round(cx), round(cy), C.leafDeep);
      }
      cx += dxStep + (h - 0.5) * 4;
      cy += dyStep + floor(hash2(i * 5, seed) * 3);
    }
  }

  function drawTerracottaPot(ctx, cx, baseY, size, hasFlower, seed) {
    const icx = cx | 0;
    const iby = baseY | 0;
    const h = size === 'lg' ? 11 : 7;
    const hw = size === 'lg' ? 5 : 3;

    // Ground contact shadow
    hline(ctx, icx - hw + 1, icx + hw + 2, iby, C.whiteDark);
    // Tapered amphora body
    for (let dy = 0; dy < h; dy++) {
      const py = iby - h + dy;
      const t = dy / h;
      const curHw = max(2, round(hw * (1.0 - t * 0.42)));
      for (let dx = -curHw; dx <= curHw; dx++) {
        let col = C.terraMid;
        if (dx === -curHw) col = C.terraHi;
        else if (dx === curHw) col = C.terraDark;
        else if (dx < 0) col = C.terraMid;
        else col = C.terraShade;
        px(ctx, icx + dx, py, col);
      }
    }
    // Lipped rim
    hline(ctx, icx - hw - 1, icx + hw + 1, iby - h, C.terraHi);
    hline(ctx, icx - hw - 1, icx + hw + 1, iby - h + 1, C.terraDark);

    // Olive shrub or flowering geranium tuft
    if (hasFlower) {
      drawBougainvilleaCluster(ctx, icx, iby - h - 4, hw + 2, 4, seed);
    } else {
      for (let dy = -6; dy <= -1; dy++) {
        for (let dx = -hw - 1; dx <= hw + 1; dx++) {
          const n = hash2(icx + dx + seed, iby + dy);
          if (dx * dx + dy * dy * 1.4 < (hw + 2) * (hw + 2) * (0.55 + n * 0.45)) {
            px(ctx, icx + dx, iby - h + dy, dx < 0 ? C.leafHi : (dy < -3 ? C.leafMid : C.leafDeep));
          }
        }
      }
    }
  }

  function drawWallLantern(ctx, x, y) {
    const ix = x | 0;
    const iy = y | 0;
    // Wrought-iron scroll arm
    hline(ctx, ix - 3, ix, iy - 3, C.iron);
    vline(ctx, ix - 3, iy - 3, iy, C.iron);
    px(ctx, ix, iy - 2, C.ironHi);
    // Lantern cap & housing
    hline(ctx, ix - 2, ix + 2, iy - 1, C.iron);
    rect(ctx, ix - 1, iy, 3, 4, C.glowHot);
    px(ctx, ix, iy + 1, C.glowCore);
    px(ctx, ix - 2, iy, C.iron);
    px(ctx, ix + 2, iy, C.iron);
    px(ctx, ix - 2, iy + 3, C.iron);
    px(ctx, ix + 2, iy + 3, C.iron);
    hline(ctx, ix - 1, ix + 1, iy + 4, C.iron);
    // Subtle dithered warm amber pixel halo
    const halo = [[-2, 1], [2, 1], [-1, -2], [1, -2], [0, 5], [-3, 2], [3, 2]];
    for (let i = 0; i < halo.length; i++) {
      if ((i & 1) === 0) px(ctx, ix + halo[i][0], iy + halo[i][1], C.glowWarm);
    }
  }

  /* ------------------------------------------------------------------------
     Round 2 Diverse Cycladic Facade Helpers (Zero Copy-Paste Templates!)
     ------------------------------------------------------------------------ */

  function drawBullseyeWindow(ctx, cx, cy, r, warmGlow) {
    const icx = cx | 0;
    const icy = cy | 0;
    const ir = max(3, r | 0);
    for (let dy = -ir - 1; dy <= ir + 1; dy++) {
      for (let dx = -ir - 1; dx <= ir + 1; dx++) {
        const d2 = dx * dx + dy * dy;
        if (d2 > (ir + 1) * (ir + 1) + 1) continue;
        if (d2 >= ir * ir) {
          px(ctx, icx + dx, icy + dy, (dx + dy < 0) ? C.whiteDark : C.whiteSpec);
        } else if (warmGlow) {
          px(ctx, icx + dx, icy + dy, d2 < 3 ? C.glowCore : (d2 < 7 ? C.glowHot : C.glowMid));
        } else {
          let col = C.glassDark;
          if (dx === 0 || dy === 0) col = C.whiteLav;
          else if (dx < 0 && dy < 0) col = C.glassGlint;
          else if (d2 < ir * ir - 2) col = C.glassMid;
          px(ctx, icx + dx, icy + dy, col);
        }
      }
    }
  }

  function drawClosedShuttersWindow(ctx, x, y, w, h) {
    const ix = x | 0;
    const iy = y | 0;
    const iw = w | 0;
    const ih = h | 0;
    hline(ctx, ix - 1, ix + iw, iy - 1, C.whiteSpec);
    for (let dy = 0; dy < ih; dy++) {
      const py = iy + dy;
      const isSlat = (dy & 1) === 0;
      for (let px0 = ix; px0 < ix + iw; px0++) {
        const isSeam = px0 === ix + (iw >> 1);
        let col = isSlat ? C.shutLit : C.shutMid;
        if (px0 === ix) col = C.shutHi;
        else if (px0 === ix + iw - 1 || isSeam) col = C.shutDeep;
        else if (isSlat && px0 < ix + (iw >> 1)) col = C.shutHi;
        px(ctx, px0, py, col);
      }
      px(ctx, ix - 1, py, C.whiteDark);
      px(ctx, ix + iw, py, C.whiteSpec);
    }
    // Small iron latch bar across middle
    hline(ctx, ix + (iw >> 1) - 1, ix + (iw >> 1) + 1, iy + (ih >> 1), C.iron);
    hline(ctx, ix - 2, ix + iw + 1, iy + ih, C.whiteSpec);
    hline(ctx, ix - 2, ix + iw + 1, iy + ih + 1, C.whiteShade);
  }

  function drawTallFrenchDoor(ctx, x, y, w, h, hasIronRail, warmGlow) {
    drawCycladicDoor(ctx, x, y, w, h, true, warmGlow);
    if (!warmGlow) {
      // Crisp double-French glass muntin panes inside tall blue door
      const midX = (x + (w >> 1)) | 0;
      vline(ctx, midX, y + 3, y + h - 3, C.shutDeep);
      for (let py = y + 5; py < y + h - 8; py += 5) {
        rect(ctx, x + 2, py, max(1, (w >> 1) - 3), 3, C.glassDark);
        px(ctx, x + 2, py, C.glassGlint);
        rect(ctx, midX + 1, py, max(1, (w >> 1) - 3), 3, C.glassDark);
        px(ctx, midX + 1, py, C.glassMid);
      }
    }
    if (hasIronRail) {
      const rx0 = x - 2;
      const rx1 = x + w + 1;
      const ry0 = y + h - 8;
      hline(ctx, rx0, rx1, ry0, C.ironHi);
      hline(ctx, rx0, rx1, ry0 + 1, C.iron);
      hline(ctx, rx0, rx1, y + h - 1, C.iron);
      for (let bx = rx0; bx <= rx1; bx += 3) {
        vline(ctx, bx, ry0 + 1, y + h - 1, C.iron);
      }
      // Subtle bracket lip underneath Juliet balcony
      hline(ctx, rx0 - 1, rx1 + 1, y + h, C.whiteSpec);
      hline(ctx, rx0 - 1, rx1 + 1, y + h + 1, C.whiteShade);
    }
  }

  function drawArchedLoggia(ctx, x, y, w, h, arches) {
    const ix = x | 0;
    const iy = y | 0;
    const iw = w | 0;
    const ih = h | 0;
    const n = max(2, arches | 0);
    const pierW = 4;
    const archW = floor((iw - pierW * (n + 1)) / n);
    const hw = archW >> 1;

    // Deep shaded inner gallery wall
    rect(ctx, ix, iy, iw, ih, C.whiteDeep);
    for (let i = 0; i < n; i++) {
      const ax = ix + pierW + i * (archW + pierW);
      for (let dy = 0; dy < ih; dy++) {
        const py = iy + dy;
        const inset = dy < hw ? max(0, round(hw - sqrt(max(0, hw * hw - (hw - dy) * (hw - dy))))) : 0;
        const lx = ax + inset;
        const rx = ax + archW - 1 - inset;
        for (let px0 = lx; px0 <= rx; px0++) {
          let col = dy < 6 ? C.archDark : (px0 < lx + 2 ? C.whiteDark : (dy > ih - 5 ? C.stoneShade : C.archMid));
          if (i === n - 1 && dy > 7 && dy < ih - 4 && px0 > lx + 1 && px0 < rx - 1) {
            // Subtle warm interior dusk glow inside rightmost loggia arch
            col = dy > ih - 10 ? C.glowWarm : C.glowSoft;
          }
          px(ctx, px0, py, col);
        }
        // Sunlit white column edge highlight on right inner arch
        if (dy >= hw) px(ctx, rx + 1, py, C.whiteSpec);
      }
      // Small arched lintel crest above each bay
      hline(ctx, ax, ax + archW - 1, iy - 1, C.whiteSpec);
    }
    // Crisp whitewashed gallery parapet plinth along lower lip
    hline(ctx, ix, ix + iw - 1, iy + ih - 5, C.whiteSpec);
    rect(ctx, ix, iy + ih - 4, iw, 4, C.whiteWarm);
    hline(ctx, ix, ix + iw - 1, iy + ih - 1, C.whiteShade);
  }

  function drawOrganicShoulder(ctx, x, y, w, h, ramp, onLeft) {
    const r = RAMPS[ramp || 'white'] || RAMPS.white;
    for (let dy = 0; dy < h; dy++) {
      const t = dy / max(1, h - 1);
      const span = max(1, round(w * (0.2 + 0.8 * sqrt(t))));
      const py = (y + dy) | 0;
      if (onLeft) {
        rect(ctx, x - span, py, span, 1, dy < 4 ? r.spec : r.lit);
        px(ctx, x - span, py, C.outlineSoft);
      } else {
        rect(ctx, x, py, span, 1, dy < 4 ? r.sideLit : r.sideMid);
        px(ctx, x + span, py, C.outline);
      }
    }
  }

  function drawCantileverVeranda(ctx, x, y, w) {
    const ix = x | 0;
    const iy = y | 0;
    const iw = w | 0;
    // Projecting slab & cast shadow beneath
    hline(ctx, ix - 1, ix + iw + 1, iy, C.whiteSpec);
    hline(ctx, ix - 1, ix + iw + 1, iy + 1, C.whiteWarm);
    hline(ctx, ix, ix + iw, iy + 2, C.whiteDark);
    for (let cx = ix + 2; cx < ix + iw - 1; cx += 8) {
      rect(ctx, cx, iy + 2, 2, 3, C.timberMid);
      px(ctx, cx, iy + 2, C.timberLit);
    }
    drawBalconyRail(ctx, ix, iy - 7, iw, 7);
  }

  function drawVaultedStairTunnel(ctx, x, y, w, h, isWarmBounce) {
    const ix = x | 0;
    const iy = y | 0;
    const iw = w | 0;
    const ih = h | 0;
    const hw = iw >> 1;
    const cx = ix + hw;

    // 1. Deep vaulted arch shell & narrowing perspective stone stair flight ascending upward
    for (let dy = 0; dy < ih; dy++) {
      const py = iy + dy;
      const inset = dy < hw ? max(0, round(hw - sqrt(max(0, hw * hw - (hw - dy) * (hw - dy))))) : 0;
      const lx = ix + inset;
      const rx = ix + iw - 1 - inset;

      // Top soffit curves into dark cool vault; lower 72% shows narrowing ascending steps!
      const stepZoneStart = floor(ih * 0.24);
      const tDepth = dy < stepZoneStart ? 0 : 1 - (dy - stepZoneStart) / max(1, ih - stepZoneStart); // 1 near top, 0 near bottom
      const treadHalf = max(3, round(hw * (1.0 - tDepth * 0.42)));

      for (let px0 = lx; px0 <= rx; px0++) {
        let col = C.archDark;
        if (dy < stepZoneStart) {
          // Deep shaded top vault ceiling with slight warm bounce on left wall if lantern present
          const distTop = dy / max(1, stepZoneStart);
          col = distTop < 0.45 ? C.deepVoid : (distTop < 0.78 ? C.archDark : C.archMid);
          if (isWarmBounce && px0 <= lx + 4 && distTop > 0.35) {
            col = bayer4(px0, py) < 8 ? C.glowEdge : C.archMid;
          }
        } else {
          // Side recessed walls narrowing cleanly around the ascending steps
          if (px0 < cx - treadHalf) {
            col = (px0 <= lx + 1) ? C.whiteDark : (isWarmBounce && dy < stepZoneStart + 16 ? C.glowEdge : C.whiteDeep);
          } else if (px0 > cx + treadHalf) {
            col = (px0 >= rx - 1) ? C.whiteLit : C.whiteCool;
          } else {
            // Authentic ascending stone treads (height compresses upward in perspective!)
            const relY = dy - stepZoneStart;
            const stepPos = relY + floor(relY * relY * 0.015);
            const bandH = max(3, round(6 - tDepth * 2.5));
            const phase = stepPos % bandH;
            if (phase === 0) {
              // Crisp sunlit horizontal marble tread lip
              col = tDepth > 0.6 ? C.whiteMid : (px0 < cx + 2 ? C.whiteSpec : C.whiteWarm);
            } else if (phase === 1) {
              col = tDepth > 0.55 ? C.whiteLav : C.whiteLit;
            } else {
              // Shaded vertical riser receding into dusk indigo
              col = tDepth > 0.65 ? C.archDark : (tDepth > 0.35 ? C.whiteDeep : C.whiteShade);
            }
          }
        }
        // Subtle inner arch reveal edge
        if (px0 === lx && dy >= hw) col = C.outlineSoft;
        if (px0 === rx && dy >= hw) col = C.whiteSpec;
        px(ctx, px0, py, col);
      }

      // Outer whitewashed arch surround ring
      if (dy < hw) {
        px(ctx, lx - 1, py, C.whiteDark);
        px(ctx, rx + 1, py, C.whiteSpec);
        if (dy === 0) hline(ctx, lx - 1, rx + 1, py - 1, C.whiteSpec);
      }
    }

    // 2. Diagonal wrought-iron ascending handrail bolted along right wall leading eye uphill
    const railTopX = cx + 4;
    const railTopY = iy + floor(ih * 0.34);
    const railBotX = ix + iw - 3;
    const railBotY = iy + ih - 9;
    line1(ctx, railTopX, railTopY, railBotX, railBotY, C.iron);
    line1(ctx, railTopX, railTopY + 1, railBotX, railBotY + 1, C.ironHi);
    // Support posts anchoring handrail to steps
    vline(ctx, railTopX, railTopY + 1, railTopY + 6, C.iron);
    vline(ctx, round((railTopX + railBotX) * 0.5), round((railTopY + railBotY) * 0.5) + 1, round((railTopY + railBotY) * 0.5) + 7, C.iron);
    vline(ctx, railBotX, railBotY + 1, railBotY + 8, C.iron);
    // Subtle lower bottom threshold step
    hline(ctx, ix - 1, ix + iw, iy + ih - 1, C.stoneLit);
  }

  function drawGroundedVinePergola(ctx, potX, potY, beamX, beamY, beamW, seed, postRight) {
    // 1. Terracotta pot anchored firmly at (potX, potY)
    drawTerracottaPot(ctx, potX, potY, 'sm', false, seed + 200);
    // 2. Visible timber pergola beam & support post(s)
    const postH = max(4, (potY - beamY) - 2);
    drawPergola(ctx, beamX, beamY, beamW, postH);
    if (postRight) {
      rect(ctx, beamX + beamW - 3, beamY + 2, 2, postH, C.timberDark);
    }
    // 3. Gnarled woody climbing trunk rising visibly from pot up onto pergola beam
    const trunkTopX = beamX + 2;
    line1(ctx, potX, potY - 8, potX + (trunkTopX > potX ? 1 : -1), round((potY + beamY) * 0.5), C.timberDark);
    line1(ctx, potX + (trunkTopX > potX ? 1 : -1), round((potY + beamY) * 0.5), trunkTopX, beamY + 1, C.timberMid);
    // 4. Bougainvillea clusters clinging strictly along the timber pergola beam
    const count = max(3, floor(beamW / 12));
    const step = beamW / count;
    for (let i = 0; i < count; i++) {
      const bx = round(beamX + 5 + i * step);
      const by = beamY + ((i & 1) === 0 ? 1 : 2);
      const rx = 5 + floor(hash2(i + seed, 11) * 3);
      const ry = 3 + floor(hash2(seed, i + 7) * 2);
      drawBougainvilleaCluster(ctx, bx, by, rx, ry, seed + i * 5);
    }
  }

  /* ------------------------------------------------------------------------
     Tier 1 — High Ridge Crown (y=130..242, x=754..1280)
     Keep x=849..930, y=166..234 OPEN so BOTH domeLower cross & kampanario shine!
     ------------------------------------------------------------------------ */

  function drawTier1HighRidge(ctx) {
    // Far-east apricot-ochre ridge villa bleeding off x=1280 (triple arched loggia + oculus!)
    drawCycladicHouse(ctx, { x: 1178, y: 152, w: 68, h: 78, sideW: 36, tone: 'ochre', vaulted: true, vaultH: 13, chimney: true, chimneyX: 52 });
    drawBullseyeWindow(ctx, 1212, 166, 4, false);
    drawArchedWindow(ctx, 1190, 160, 8, 12, false, true, false);
    drawClosedShuttersWindow(ctx, 1222, 178, 9, 12);

    // East ridge lower parapet wing (asymmetric French door + single closed shutter)
    drawCycladicHouse(ctx, { x: 1140, y: 184, w: 58, h: 64, sideW: 20, tone: 'white', chimney: true, chimneyX: 46 });
    drawTallFrenchDoor(ctx, 1154, 198, 11, 22, true, false);
    drawClosedShuttersWindow(ctx, 1178, 200, 8, 12);

    // Hero East-Ridge Blue-Domed Chapel — domeEast (1118, 174), r=24
    drawCycladicHouse(ctx, { x: 1074, y: 200, w: 72, h: 52, sideW: 24, tone: 'cream', vaulted: true, vaultH: 10, castShadow: true });
    drawOrganicShoulder(ctx, 1074, 212, 10, 38, 'cream', true);
    drawBlueDome(ctx, 1118, 174, 24, 30, { windows: 3, ribs: true });
    drawCycladicDoor(ctx, 1094, 222, 11, 20, true, false);
    drawArchedWindow(ctx, 1122, 214, 7, 10, false, false, true);
    GLOW_WINDOWS.push([1125, 219, 8]);

    // Ridge cave house #1 (curved shoulder + round attic oculus + warm corner window)
    drawCycladicHouse(ctx, { x: 1004, y: 178, w: 56, h: 64, sideW: 22, tone: 'peach', vaulted: true, vaultH: 10, chimney: true, chimneyX: 14 });
    drawBullseyeWindow(ctx, 1032, 192, 4, true);
    GLOW_WINDOWS.push([1032, 192, 7]);
    drawArchedWindow(ctx, 1018, 204, 8, 12, true, true, false);
    drawClosedShuttersWindow(ctx, 1040, 204, 8, 12);

    // Upper-left quiet ridge backdrop house — SHIFTED LEFT & LOWER so domeLower (855,245) cross gleams against dark sky!
    drawCycladicHouse(ctx, { x: 782, y: 214, w: 48, h: 60, sideW: 16, tone: 'peach', vaulted: false, chimney: true, chimneyX: 12 });
    drawTallFrenchDoor(ctx, 792, 226, 10, 20, true, false);
    drawClosedShuttersWindow(ctx, 814, 228, 8, 11);

    // Quiet low whitewashed neighbor hugging western shoulder of domeLower
    drawCycladicHouse(ctx, { x: 748, y: 236, w: 42, h: 48, sideW: 14, tone: 'white', chimney: false });
    drawArchedWindow(ctx, 760, 250, 7, 10, false, true, true);
    GLOW_WINDOWS.push([763, 255, 8]);

    // Hero Upper-Right Twin Blue-Domed Church — domeUpper (958, 222), r=30
    drawCycladicHouse(ctx, { x: 932, y: 254, w: 72, h: 68, sideW: 26, tone: 'white', vaulted: false, castShadow: true });
    drawCycladicHouse(ctx, { x: 924, y: 264, w: 16, h: 58, sideW: 0, tone: 'cream', terraceTop: true });
    drawBlueDome(ctx, 958, 222, 30, 38, { windows: 4, ribs: true });
    drawArchedLoggia(ctx, 942, 272, 48, 26, 2);

    // Far-east terraced wing descending along right canvas margin
    drawCycladicHouse(ctx, { x: 1222, y: 196, w: 46, h: 72, sideW: 16, tone: 'white', terraceTop: true });
    drawCantileverVeranda(ctx, 1226, 232, 36);
    drawTallFrenchDoor(ctx, 1236, 206, 11, 20, false, true);
    GLOW_WINDOWS.push([1241, 216, 9]);
  }

  /* ------------------------------------------------------------------------
     Tier 2 — Lower Twin Blue Dome, 3-Bell Kampanario & Mid-East Cluster
     ------------------------------------------------------------------------ */

  function drawTier2MidRidgeAndBelfry(ctx) {
    // Mid-east cave house #2 (below domeEast, grounded cleanly + organic left shoulder!)
    drawCycladicHouse(ctx, { x: 1012, y: 242, w: 58, h: 86, sideW: 22, tone: 'white', vaulted: true, vaultH: 11, buttressLeft: true });
    drawOrganicShoulder(ctx, 1012, 260, 8, 52, 'white', true);
    drawClosedShuttersWindow(ctx, 1022, 256, 8, 12);
    drawArchedWindow(ctx, 1044, 256, 9, 13, false, false, true);
    GLOW_WINDOWS.push([1048, 262, 8]);
    drawGroundedVinePergola(ctx, 1016, 326, 1014, 286, 40, 1, true);

    // Grounded whitewashed staircase bridging cave house #2 terrace solidly down to #10 roof!
    rect(ctx, 1066, 252, 26, 76, C.whiteWarm);
    rect(ctx, 1076, 254, 16, 74, C.whiteShade);
    // Stepped parapet return & small arched landing doorway at mid-east stair top (1088, 248)
    rect(ctx, 1073, 234, 15, 16, C.whiteWarm);
    vline(ctx, 1073, 234, 249, C.outlineSoft);
    hline(ctx, 1073, 1087, 234, C.whiteSpec);
    drawCycladicDoor(ctx, 1076, 238, 8, 12, true, false);
    drawStairFlight(ctx, 1054, 248, 36, 46, 7, true);
    hline(ctx, 1054, 1090, 247, C.whiteSpec);

    // Mid-east cave house #3 (apricot-ochre double loggia + cantilevered veranda, NO clipped door!)
    drawCycladicHouse(ctx, { x: 1088, y: 234, w: 66, h: 84, sideW: 24, tone: 'ochre', chimney: true, chimneyX: 54 });
    drawArchedLoggia(ctx, 1096, 248, 50, 28, 3);
    drawCantileverVeranda(ctx, 1094, 286, 52);

    // Tall narrow captain's house #4 (bull's-eye attic + slender French balcony door, clean lower wall!)
    drawCycladicHouse(ctx, { x: 1176, y: 242, w: 54, h: 88, sideW: 22, tone: 'peach', vaulted: true, vaultH: 12, chimney: true, chimneyX: 14 });
    drawBullseyeWindow(ctx, 1203, 256, 4, false);
    drawTallFrenchDoor(ctx, 1188, 266, 12, 26, true, true);
    GLOW_WINDOWS.push([1194, 279, 9]);
    drawClosedShuttersWindow(ctx, 1210, 268, 8, 12);

    // Eastern cliffside anchor house #5 extending off x=1280
    drawCycladicHouse(ctx, { x: 1246, y: 256, w: 42, h: 88, sideW: 0, tone: 'cream' });
    drawArchedWindow(ctx, 1256, 274, 8, 12, true, false, true);
    GLOW_WINDOWS.push([1260, 280, 8]);
    drawCantileverVeranda(ctx, 1248, 304, 30);

    // Iconic lower-left twin blue-domed church — domeLower (855, 245), r=26
    drawCycladicHouse(ctx, { x: 814, y: 278, w: 72, h: 60, sideW: 22, tone: 'cream', vaulted: false, castShadow: true });
    drawBlueDome(ctx, 855, 245, 26, 36, { windows: 3, ribs: true });
    drawCycladicDoor(ctx, 834, 306, 12, 26, true, false);
    drawBullseyeWindow(ctx, 864, 294, 4, true);
    GLOW_WINDOWS.push([864, 294, 7]);

    // Iconic 3-Bell Whitewashed Arched Kampanario at (908, 212) — sky glows through all 3 arches!
    drawKampanario(ctx, 908, 212);
    // Connecting stepped white parapet wall anchoring belfry solidly down onto church terrace
    drawCycladicHouse(ctx, { x: 890, y: 252, w: 36, h: 58, sideW: 8, tone: 'white', terraceTop: true, outlineTop: true });
    drawArchedWindow(ctx, 903, 266, 8, 12, false, true, false);
    rect(ctx, 886, 296, 30, 32, C.whiteWarm);
    drawStairFlight(ctx, 886, 290, 28, 34, 6, true);
  }

  /* ------------------------------------------------------------------------
     Tier 3 — Hero Windmill (640,322) & Mid-West Caldera Terraces
     Keep x=590..692, y=198..296 clear of taller structures for rotating sails!
     ------------------------------------------------------------------------ */

  function drawTier3WindmillAndWestTerrace(ctx) {
    // Low connecting white terrace wall east of windmill (kept below y=296 so sails clear!)
    drawDryStoneWall(ctx, 686, 320, 30, 44, true);

    // Cave house #6 — nestled lower-right of windmill (unoccluded upper openings above CALDERA roof y=340!)
    drawCycladicHouse(ctx, { x: 706, y: 298, w: 56, h: 66, sideW: 18, tone: 'peach', vaulted: true, vaultH: 10, chimney: true, chimneyX: 44 });
    drawOrganicShoulder(ctx, 706, 316, 9, 46, 'peach', true);
    drawClosedShuttersWindow(ctx, 716, 314, 8, 11);
    drawBullseyeWindow(ctx, 746, 310, 3, false);
    drawArchedWindow(ctx, 730, 318, 7, 10, false, false, true);
    GLOW_WINDOWS.push([733, 323, 8]);

    // Cave house #7 — double arched gallery loggia + grounded vine pergola
    drawCycladicHouse(ctx, { x: 770, y: 304, w: 58, h: 72, sideW: 18, tone: 'white', chimney: true, chimneyX: 12 });
    drawArchedLoggia(ctx, 778, 314, 42, 22, 2);
    drawGroundedVinePergola(ctx, 774, 374, 772, 342, 54, 19, true);

    // Hero Round White Cycladic Windmill — cx=640, baseY=322, hub=(640,250)
    drawCycladicWindmill(ctx, 640, 322, 640, 250);
  }

  /* ------------------------------------------------------------------------
     Tier 4 — Middle Cascading Hyposkafa Village & Iconic Plaques
     Signage: CALDERA, ART, OIA, BOOKS
     ------------------------------------------------------------------------ */

  function drawTier4MiddleVillage(ctx, pf) {
    // Cave house #14 — west sunset-blush terrace house ("CALDERA") with asymmetric shutter & warm tall window
    drawDryStoneWall(ctx, 666, 408, 86, 42, true);
    drawCycladicHouse(ctx, { x: 670, y: 350, w: 66, h: 82, sideW: 18, tone: 'peach', vaulted: true, vaultH: 10, buttressLeft: true });
    drawClosedShuttersWindow(ctx, 682, 380, 9, 12);
    drawArchedWindow(ctx, 712, 380, 9, 12, true, false, true);
    GLOW_WINDOWS.push([716, 386, 8]);
    drawSignPlaque(ctx, pf, 'CALDERA', 704, 362, 'blue');

    // Cave house #13 — cliff-hugging whitewashed hyposkafa directly below windmill bluff (all openings clear Kafenio y=403!)
    drawDryStoneWall(ctx, 594, 422, 82, 36, true);
    drawCycladicHouse(ctx, { x: 600, y: 368, w: 58, h: 66, sideW: 16, tone: 'white', vaulted: true, vaultH: 11, chimney: true, chimneyX: 44 });
    drawOrganicShoulder(ctx, 600, 384, 9, 44, 'white', true);
    drawTallFrenchDoor(ctx, 612, 372, 11, 21, false, false);
    drawBullseyeWindow(ctx, 638, 380, 4, true);
    drawCantileverVeranda(ctx, 604, 394, 50);
    GLOW_WINDOWS.push([638, 380, 7]);

    // Cave house #8 — peach-blush gallery facade below domeLower ("ART")
    drawCycladicHouse(ctx, { x: 830, y: 326, w: 70, h: 80, sideW: 22, tone: 'peach', buttressLeft: true, chimney: true, chimneyX: 54 });
    drawTallFrenchDoor(ctx, 842, 358, 11, 22, true, false);
    drawArchedWindow(ctx, 874, 360, 9, 12, true, false, true);
    GLOW_WINDOWS.push([878, 366, 8]);
    drawSignPlaque(ctx, pf, 'ART', 865, 342, 'wood');

    // Cave house #9 — central stepped village facade ("OIA") with grounded potted pergola
    drawCycladicHouse(ctx, { x: 916, y: 318, w: 72, h: 88, sideW: 20, tone: 'white', vaulted: true, vaultH: 13, chimney: true, chimneyX: 16 });
    drawArchedLoggia(ctx, 924, 354, 56, 26, 3);
    drawGroundedVinePergola(ctx, 918, 396, 918, 344, 68, 23, true);
    drawSignPlaque(ctx, pf, 'OIA', 952, 329, 'blue');

    // Cave house #10 — apricot-ochre house ("BOOKS") with grounded parapet stair backing
    drawCycladicHouse(ctx, { x: 1002, y: 328, w: 68, h: 84, sideW: 22, tone: 'ochre', chimney: true, chimneyX: 50 });
    drawClosedShuttersWindow(ctx, 1014, 360, 8, 12);
    drawArchedWindow(ctx, 1044, 360, 8, 12, true, false, true);
    GLOW_WINDOWS.push([1048, 366, 8]);
    drawSignPlaque(ctx, pf, 'BOOKS', 1034, 342, 'wood');
    // Solid retaining parapet sealing stair cleanly from upper landing y=334 down past Bakery roof y=406
    rect(ctx, 1068, 336, 32, 70, C.whiteWarm);
    rect(ctx, 1084, 336, 16, 70, C.whiteShade);
    drawStairFlight(ctx, 1068, 334, 34, 58, 8, true);

    // Cave house #11 — grand captain's kapetanospito (tall French balcony doors, NO clipped lower door!)
    drawCycladicHouse(ctx, { x: 1096, y: 320, w: 74, h: 98, sideW: 24, tone: 'cream', vaulted: false, chimney: true, chimneyX: 60 });
    drawTallFrenchDoor(ctx, 1110, 334, 12, 26, true, false);
    drawTallFrenchDoor(ctx, 1142, 334, 12, 26, true, true);
    GLOW_WINDOWS.push([1148, 347, 9]);
    // Grounded cantilevered limewashed terrace ledge with timber corbels supporting pot & pergola post
    hline(ctx, 1098, 1168, 390, C.whiteSpec);
    rect(ctx, 1098, 391, 71, 3, C.whiteWarm);
    hline(ctx, 1098, 1168, 394, C.whiteDark);
    hline(ctx, 1099, 1167, 395, C.whiteShade);
    hline(ctx, 1100, 1166, 396, C.whiteLav);
    const corbels = [1104, 1118, 1134, 1148, 1162];
    for (let i = 0; i < corbels.length; i++) {
      const cx = corbels[i];
      rect(ctx, cx, 394, 3, 4, C.timberDark);
      px(ctx, cx + 1, 394, C.timberLit);
      px(ctx, cx + 1, 395, C.timberMid);
      px(ctx, cx, 397, C.outline);
      px(ctx, cx + 2, 397, C.outline);
    }
    drawGroundedVinePergola(ctx, 1106, 390, 1102, 360, 64, 31, true);

    // Cave house #12 — eastern stepped villa (clean upper facade clear of Pass 3 pergola!)
    drawCycladicHouse(ctx, { x: 1188, y: 326, w: 68, h: 96, sideW: 28, tone: 'peach', vaulted: true, vaultH: 12, chimney: true, chimneyX: 16 });
    drawBullseyeWindow(ctx, 1222, 336, 4, true);
    GLOW_WINDOWS.push([1222, 336, 7]);
    drawArchedWindow(ctx, 1200, 348, 9, 13, true, true, false);
    drawClosedShuttersWindow(ctx, 1230, 348, 9, 13);
    drawCycladicHouse(ctx, { x: 1252, y: 336, w: 36, h: 86, sideW: 0, tone: 'white' });
    drawArchedWindow(ctx, 1262, 356, 8, 12, true, false, true);
    GLOW_WINDOWS.push([1266, 362, 8]);
  }

  /* ------------------------------------------------------------------------
     Tier 5 — Foreground Lower Village Arcade (meeting marble walkway y=466..486)
     Signage: KAFENIO, TAVERNA, BAKERY
     ------------------------------------------------------------------------ */

  function drawTier5ForegroundArcade(ctx, pf, cliffFn) {
    // Grounded volcanic rock skirt & retaining footing along the entire bottom edge y=476..486
    drawDryStoneWall(ctx, 574, 466, 706, 22, false);

    // 1. Far-west curved caldera corner bastion anchored solidly onto rocky cliff rim
    const bxEdge = max(558, cliffFn(476) - 4);
    drawVolcanicPatch(ctx, bxEdge, 434, 622, 487, true, cliffFn);
    drawCycladicHouse(ctx, { x: 576, y: 422, w: 46, h: 64, sideW: 10, tone: 'white', buttressLeft: true });
    drawBullseyeWindow(ctx, 598, 444, 4, false);
    hline(ctx, 576, 624, 421, C.whiteSpec);
    hline(ctx, 576, 624, 422, C.whiteWarm);
    hline(ctx, 576, 624, 423, C.whiteDark);

    // 2. Kafenio — open doorway cleanly reaches y=485 with split pier walls + 2px stone threshold lip
    drawCycladicHouse(ctx, { x: 622, y: 406, w: 86, h: 80, sideW: 18, tone: 'cream', vaulted: false, chimney: true, chimneyX: 74 });
    drawCycladicDoor(ctx, 634, 434, 21, 51, true, true);
    hline(ctx, 634, 654, 484, C.stoneLit);
    hline(ctx, 634, 654, 485, C.stoneMid);
    GLOW_WINDOWS.push([644, 456, 18]);
    drawArchedWindow(ctx, 684, 434, 9, 13, true, false, true);
    GLOW_WINDOWS.push([688, 440, 9]);
    drawSignPlaque(ctx, pf, 'KAFENIO', 666, 415, 'blue');
    drawDryStoneWall(ctx, 622, 478, 11, 8, true);
    drawDryStoneWall(ctx, 656, 478, 52, 8, true);
    drawDitherGlowSpill(ctx, 644, 484, 17, 13);

    // 3. Narrow Oia vaulted alley stair tunnel — open all the way down to y=485!
    drawCycladicHouse(ctx, { x: 722, y: 400, w: 34, h: 86, sideW: 0, tone: 'white', outlineTop: true });
    drawVaultedStairTunnel(ctx, 727, 420, 24, 65, true);
    hline(ctx, 727, 750, 484, C.stoneLit);
    hline(ctx, 727, 750, 485, C.stoneMid);
    drawDryStoneWall(ctx, 722, 478, 5, 8, true);
    drawDryStoneWall(ctx, 751, 478, 5, 8, true);

    // 4. Iconic Triple-Arch Cliffside Taverna — all 3 arches open cleanly to y=485!
    drawCycladicHouse(ctx, { x: 754, y: 392, w: 124, h: 94, sideW: 16, tone: 'peach', vaulted: true, vaultH: 12, castShadow: true });
    drawCycladicDoor(ctx, 768, 428, 26, 57, true, true);
    drawCycladicDoor(ctx, 804, 424, 28, 61, true, true);
    drawCycladicDoor(ctx, 842, 428, 26, 57, true, true);
    hline(ctx, 768, 793, 484, C.stoneLit);
    hline(ctx, 768, 793, 485, C.stoneMid);
    hline(ctx, 804, 831, 484, C.stoneLit);
    hline(ctx, 804, 831, 485, C.stoneMid);
    hline(ctx, 842, 867, 484, C.stoneLit);
    hline(ctx, 842, 867, 485, C.stoneMid);
    GLOW_WINDOWS.push([781, 452, 20], [818, 450, 22], [855, 452, 20]);
    drawSignPlaque(ctx, pf, 'TAVERNA', 818, 405, 'wood');
    drawDryStoneWall(ctx, 754, 478, 13, 8, true);
    drawDryStoneWall(ctx, 795, 478, 8, 8, true);
    drawDryStoneWall(ctx, 833, 478, 8, 8, true);
    drawDryStoneWall(ctx, 869, 478, 9, 8, true);
    drawDitherGlowSpill(ctx, 781, 484, 19, 13);
    drawDitherGlowSpill(ctx, 818, 484, 21, 13);
    drawDitherGlowSpill(ctx, 855, 484, 19, 13);

    // 5. Vaulted Courtyard Gallery & Ascending Stone Stair Tunnel — open down to y=485!
    drawCycladicHouse(ctx, { x: 892, y: 396, w: 86, h: 90, sideW: 16, tone: 'white', chimney: true, chimneyX: 70 });
    drawClosedShuttersWindow(ctx, 904, 416, 9, 13);
    drawArchedWindow(ctx, 956, 418, 9, 13, true, false, true);
    GLOW_WINDOWS.push([960, 424, 9]);
    drawVaultedStairTunnel(ctx, 926, 434, 20, 51, true);
    hline(ctx, 926, 945, 484, C.stoneLit);
    hline(ctx, 926, 945, 485, C.stoneMid);
    drawDryStoneWall(ctx, 892, 478, 33, 8, true);
    drawDryStoneWall(ctx, 947, 478, 31, 8, true);

    // 6. Traditional Cycladic Bakery — open doorway down to y=485 + split stone piers!
    drawCycladicHouse(ctx, { x: 992, y: 398, w: 108, h: 88, sideW: 18, tone: 'ochre', vaulted: true, vaultH: 10, chimney: true, chimneyX: 20 });
    drawCycladicDoor(ctx, 1008, 432, 24, 53, true, true);
    hline(ctx, 1008, 1031, 484, C.stoneLit);
    hline(ctx, 1008, 1031, 485, C.stoneMid);
    GLOW_WINDOWS.push([1020, 454, 18], [1054, 446, 12]);
    drawArchedWindow(ctx, 1044, 436, 20, 22, false, false, true);
    hline(ctx, 1045, 1062, 447, C.timberDark);
    hline(ctx, 1045, 1062, 453, C.timberDark);
    rect(ctx, 1047, 445, 4, 2, C.timberLit);
    rect(ctx, 1054, 444, 5, 3, C.ochreWarm);
    rect(ctx, 1048, 451, 5, 2, C.timberLit);
    rect(ctx, 1056, 451, 4, 2, C.ochreMid);
    drawClosedShuttersWindow(ctx, 1074, 434, 10, 14);
    for (let dx = 0; dx < 24; dx++) {
      const stripe = ((dx >> 2) & 1) === 0;
      for (let dy = 0; dy < 5; dy++) {
        px(ctx, 1042 + dx, 430 + dy, stripe ? C.whiteSpec : C.shutLit);
      }
      px(ctx, 1042 + dx, 435, stripe ? C.whiteShade : C.shutDeep);
    }
    drawSignPlaque(ctx, pf, 'BAKERY', 1048, 412, 'blue');
    drawDryStoneWall(ctx, 992, 478, 15, 8, true);
    drawDryStoneWall(ctx, 1033, 478, 67, 8, true);
    drawDitherGlowSpill(ctx, 1020, 484, 17, 13);

    // 7. East Promenade Arched Villa — clean upper wall clear of Pass 3 pergola, door open to y=485!
    drawCycladicHouse(ctx, { x: 1116, y: 402, w: 92, h: 84, sideW: 18, tone: 'white', buttressLeft: true });
    drawBullseyeWindow(ctx, 1138, 412, 4, false);
    drawClosedShuttersWindow(ctx, 1170, 412, 9, 11);
    drawCycladicDoor(ctx, 1138, 440, 16, 45, true, true);
    hline(ctx, 1138, 1153, 484, C.stoneLit);
    hline(ctx, 1138, 1153, 485, C.stoneMid);
    drawArchedWindow(ctx, 1172, 442, 16, 18, true, false, true);
    GLOW_WINDOWS.push([1146, 458, 14], [1180, 450, 10]);
    drawDryStoneWall(ctx, 1116, 478, 21, 8, true);
    drawDryStoneWall(ctx, 1155, 478, 53, 8, true);
    drawDitherGlowSpill(ctx, 1146, 484, 14, 13);

    // 8. Eastern Anchor Townhouse (clean sunlit plaster behind Pass 3 pergola pillar x=1246..1258)
    drawCycladicHouse(ctx, { x: 1222, y: 394, w: 62, h: 92, sideW: 0, tone: 'peach', vaulted: true, vaultH: 11 });
    drawBullseyeWindow(ctx, 1236, 410, 4, true);
    GLOW_WINDOWS.push([1236, 410, 7]);
    drawClosedShuttersWindow(ctx, 1258, 408, 9, 12);
    drawDryStoneWall(ctx, 1222, 478, 58, 8, true);
  }

  /* ------------------------------------------------------------------------
     Grounded Potted Bougainvillea Pergolas, Amphorae, Lanterns & Polish
     ZERO floating wall vines, ZERO awkward rooftop-seam pots!
     ------------------------------------------------------------------------ */

  function drawFoliageAndFinishingDetails(ctx) {
    // 1. Grounded terracotta-pot -> woody trunk -> timber pergola bougainvillea arbors (Pass 3 owns upper-right!)
    drawGroundedVinePergola(ctx, 620, 478, 624, 424, 82, 43, true);    // Kafenio arbor
    drawGroundedVinePergola(ctx, 760, 478, 756, 418, 120, 47, true);   // Lush Taverna arbor canopy
    drawTerracottaPot(ctx, 1122, 478, 'lg', true, 61);                 // Clean corner pot beneath Pass 3 pergola
    // Grounded pot tumbling organically over western caldera corner parapet!
    drawTerracottaPot(ctx, 578, 421, 'lg', true, 101);
    line1(ctx, 578, 416, 584, 424, C.timberDark);
    drawVineCascade(ctx, 582, 424, 4, -2, 7, 41);

    // 2. Grounded terracotta flowerpots & olive amphorae along foreground arcade stone lip (y=478)
    drawTerracottaPot(ctx, 696, 478, 'sm', true, 109);
    drawTerracottaPot(ctx, 718, 478, 'lg', false, 113);
    drawTerracottaPot(ctx, 798, 478, 'lg', false, 131);
    drawTerracottaPot(ctx, 836, 478, 'sm', true, 137);
    drawTerracottaPot(ctx, 1002, 478, 'sm', false, 157);
    drawTerracottaPot(ctx, 1038, 478, 'sm', true, 163);
    drawTerracottaPot(ctx, 1096, 478, 'lg', true, 167);
    drawTerracottaPot(ctx, 1164, 478, 'sm', true, 179);
    drawTerracottaPot(ctx, 1212, 478, 'lg', true, 181);
    // Grounded windmill plinth flanking pots (seated flat on stone terrace rim y=318!)
    drawTerracottaPot(ctx, 672, 318, 'sm', true, 191);
    drawTerracottaPot(ctx, 608, 318, 'sm', false, 193);

    // 3. Wrought-iron hanging lanterns mounted strictly on solid wall piers (NO occluded/floating lanterns!)
    const lanterns = [
      [629, 444], [739, 428], [798, 434], [836, 434],
      [920, 442], [1036, 442], [1092, 442], [1160, 446],
      [938, 384], [1118, 382], [610, 404]
    ];
    for (let i = 0; i < lanterns.length; i++) {
      drawWallLantern(ctx, lanterns[i][0], lanterns[i][1]);
      GLOW_WINDOWS.push([lanterns[i][0], lanterns[i][1] + 2, 7]);
    }
    // Right vaulted stair tunnel lantern suspended from arch soffit crown (936, 434) by iron chain rod
    hline(ctx, 935, 937, 434, C.iron);
    vline(ctx, 936, 434, 441, C.iron);
    px(ctx, 936, 437, C.ironHi);
    hline(ctx, 934, 938, 441, C.iron);
    rect(ctx, 935, 442, 3, 4, C.glowHot);
    px(ctx, 936, 443, C.glowCore);
    px(ctx, 934, 442, C.iron);
    px(ctx, 938, 442, C.iron);
    px(ctx, 934, 445, C.iron);
    px(ctx, 938, 445, C.iron);
    hline(ctx, 935, 937, 446, C.iron);
    GLOW_WINDOWS.push([936, 444, 7]);

    // 4. Scattered fallen fuchsia bougainvillea petals along the stone steps & foreground lip
    const petals = [
      [626, 480], [634, 482], [662, 481], [758, 481],
      [774, 482], [810, 480], [826, 483], [860, 481], [876, 482],
      [1118, 481], [1132, 482], [588, 456], [584, 470]
    ];
    for (let i = 0; i < petals.length; i++) {
      px(ctx, petals[i][0], petals[i][1], (i & 1) === 0 ? C.bougLit : C.bougMid);
    }

    // 5. Crisp sunset golden-cream specular glints along iconic left-facing arrises
    const glints = [
      [618, 268], [617, 282], [616, 298], [626, 238], [632, 234],
      [836, 228], [842, 224], [936, 206], [944, 198], [1102, 160],
      [891, 204], [891, 218], [901, 188], [901, 196]
    ];
    for (let i = 0; i < glints.length; i++) {
      px(ctx, glints[i][0], glints[i][1], C.domeGoldRim);
    }
  }

  /* ------------------------------------------------------------------------
     Pass 2 Entry Point
     ------------------------------------------------------------------------ */

  function renderPass2(ctx, cfg, kits) {
    if (!ctx) return;
    ctx.imageSmoothingEnabled = false;
    ctx.globalAlpha = 1;
    GLOW_WINDOWS.length = 0;

    const S = PC.SantoriniPasses || {};
    const cliffFn = typeof S.cliffEdgeX === 'function' ? S.cliffEdgeX : cliffEdgeXFallback;
    const pf = (kits && kits.PixelFont) || PC.PixelFont || null;

    // 0. Volcanic basalt & scoria retaining substructure beneath the village rim
    drawBackCliffMatrix(ctx, cliffFn);

    // 1. High Ridge Crown: east villa, domeEast (1118,174), domeUpper (958,222)
    drawTier1HighRidge(ctx);

    // 2. Twin Dome Church domeLower (855,245), 3-Bell Kampanario (908,212) & mid-east villas
    drawTier2MidRidgeAndBelfry(ctx);

    // 3. Hero Cycladic Windmill (cx=640, baseY=322, hub=640,250) & mid-west terraces
    drawTier3WindmillAndWestTerrace(ctx);

    // 4. Cascading Middle Hyposkafa Village & signage (CALDERA, ART, OIA, BOOKS)
    drawTier4MiddleVillage(ctx, pf);

    // 5. Foreground Lower Arcade grounded cleanly to y=466..486 (KAFENIO, TAVERNA, BAKERY)
    drawTier5ForegroundArcade(ctx, pf, cliffFn);

    // 6. Grounded bougainvillea arbors, amphorae, wrought-iron lanterns & sunset polish
    drawFoliageAndFinishingDetails(ctx);

    ctx.globalAlpha = 1;
  }

  PC.SantoriniPasses.glowWindows = GLOW_WINDOWS;
  PC.SantoriniPasses.pass2 = renderPass2;
})(window);
