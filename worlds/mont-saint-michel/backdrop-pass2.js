/* ==========================================================================
   World Pack: Mont-Saint-Michel, France — backdrop-pass2.js
   Track B Monumental Landmark: 16-bit Gothic Pyramid Silhouette (1280x720)
   - Locked bounding box: x=420..955, y=16..505
   - Light direction: upper-left sunset apricot-gold key light,
     cool violet-slate shadow side on right, crisp 1px dark outlines.
   - Tiers:
     1. Fortified Ramparts & 4 cylindrical drum bastions (y=432..502)
        incl. glowing fortified Gatehouse (x=485..555, y=452..498)
     2. Cascading medieval abbey village along Grande Rue (y=325..442)
        with smoke chimney tops at [590, 358], [710, 336], [815, 362]
     3. Monumental La Merveille & vertical buttresses (y=198..338)
     4. Gothic Abbey Church, rose window, flying buttresses, needle spire
        (x=688, y=34..130) & golden Archangel Michael (x=688, y=16..34)
   - Strict Zero-GC, integer coordinates, pure hex palette tokens only.
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity = global.PixelCity || {};
  PC.MontSaintMichelPasses = PC.MontSaintMichelPasses || {};

  const mathHash = (PC.MathUtils && PC.MathUtils.hash2D)
    ? PC.MathUtils.hash2D
    : function (x, y) {
      let n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
      return n - Math.floor(n);
    };

  const floor = Math.floor;
  const round = Math.round;
  const min = Math.min;
  const max = Math.max;
  const abs = Math.abs;

  function clamp(v, lo, hi) {
    return v < lo ? lo : (v > hi ? hi : v);
  }

  // Curated sunset Gothic island palette (pure hex tokens only)
  const C = {
    // Ink & deepest crevices
    ink: '#1a1826',
    voidDark: '#12111c',
    rockDeep: '#201e2e',
    rockDark: '#2c293d',
    rockMid: '#3d394e',
    rockLit: '#5b4e5a',
    rockRim: '#7f625d',

    // Warm apricot-gold sunlit granite (left/NW faces)
    litPeak: '#ffdfa8',
    litGold: '#f2c682',
    litWarm: '#d6a772',
    litMid: '#b58c68',
    stoneTrans: '#987c6e',

    // Cool violet-slate shaded granite (right/SE faces)
    coolLight: '#8a8798',
    coolMid: '#6b6b84',
    coolDark: '#4a4c68',
    coolDeep: '#32354f',
    coolAbyss: '#23243b',

    // Steep Normandy slate roofs
    roofDeep: '#1d2236',
    roofDark: '#262c42',
    roofMid: '#38415c',
    roofLit: '#505c7a',
    roofEdge: '#7b809c',
    roofGold: '#cfa270',

    // Half-timbered cottage wood & plaster
    timberDark: '#291f24',
    timberMid: '#46312e',
    timberLit: '#6a483b',
    plasterLit: '#e3be8d',
    plasterMid: '#ba9979',
    plasterCool: '#7b7485',

    // Warm glowing amber interior windows & torches
    glowCore: '#fff6c9',
    glowBright: '#fff0b3',
    glowMid: '#ffe082',
    glowWarm: '#ffb84d',
    glowAmber: '#d97a26',
    glowDeep: '#8c3f1c',

    // Archangel Michael & spire gold
    goldAbyss: '#5e3b14',
    goldDark: '#8c5b1c',
    goldMid: '#bf8726',
    goldLit: '#e6ae3c',
    goldBright: '#ffd866',
    goldSpark: '#fff6bd',

    // Rock-clinging Normandy shrubs & twisted trees
    leafVoid: '#11201f',
    leafDeep: '#19302a',
    leafDark: '#244535',
    leafMid: '#366042',
    leafLit: '#527e4c',
    leafRim: '#8b995a',

    // Weathering, tide moss & iron
    mossDark: '#283d36',
    mossLit: '#3f5a46',
    ironDark: '#1f2230',
    ironMid: '#383d52',
    roadDark: '#363348',
    roadMid: '#544e61',
    roadLit: '#7d6b69'
  };

  /* ------------------------------------------------------------------------
     Integer Pixel Drawing Primitives
     ------------------------------------------------------------------------ */

  function px(ctx, x, y, w, h, color) {
    const ix = floor(x);
    const iy = floor(y);
    const iw = floor(w);
    const ih = floor(h);
    if (iw <= 0 || ih <= 0) return;
    ctx.fillStyle = color;
    ctx.fillRect(ix, iy, iw, ih);
  }

  function dot(ctx, x, y, color) {
    ctx.fillStyle = color;
    ctx.fillRect(floor(x), floor(y), 1, 1);
  }

  function lineInt(ctx, x0, y0, x1, y1, color) {
    let ix0 = round(x0);
    let iy0 = round(y0);
    const ix1 = round(x1);
    const iy1 = round(y1);
    const dx = abs(ix1 - ix0);
    const dy = -abs(iy1 - iy0);
    const sx = ix0 < ix1 ? 1 : -1;
    const sy = iy0 < iy1 ? 1 : -1;
    let err = dx + dy;
    ctx.fillStyle = color;
    while (true) {
      ctx.fillRect(ix0, iy0, 1, 1);
      if (ix0 === ix1 && iy0 === iy1) break;
      const e2 = err << 1;
      if (e2 >= dy) {
        err += dy;
        ix0 += sx;
      }
      if (e2 <= dx) {
        err += dx;
        iy0 += sy;
      }
    }
  }

  // Soft pixel-stepped warm halo using globalAlpha + pure hex (no rgba/blur)
  function drawWarmHalo(ctx, cx, cy, rOuter, rInner, colorOuter, colorInner) {
    const prevAlpha = ctx.globalAlpha;
    const icx = round(cx);
    const icy = round(cy);
    ctx.fillStyle = colorOuter;
    ctx.globalAlpha = 0.14;
    for (let dy = -rOuter; dy <= rOuter; dy++) {
      const span = floor(Math.sqrt(max(0, rOuter * rOuter - dy * dy)));
      if (span > 0) ctx.fillRect(icx - span, icy + dy, span * 2 + 1, 1);
    }
    ctx.globalAlpha = 0.28;
    ctx.fillStyle = colorInner;
    for (let dy = -rInner; dy <= rInner; dy++) {
      const span = floor(Math.sqrt(max(0, rInner * rInner - dy * dy)));
      if (span > 0) ctx.fillRect(icx - span, icy + dy, span * 2 + 1, 1);
    }
    ctx.globalAlpha = prevAlpha;
  }

  // Coursed ashlar granite wall with upper-left warm sunset falloff
  function fillAshlarRect(ctx, x, y, w, h, lightBias, courseH) {
    const ix = floor(x);
    const iy = floor(y);
    const iw = floor(w);
    const ih = floor(h);
    const ch = courseH || 5;
    if (iw <= 0 || ih <= 0) return;

    for (let ry = 0; ry < ih; ry++) {
      const row = floor(ry / ch);
      const isHorizMortar = (ry % ch) === 0;
      const yy = iy + ry;
      const wy = row * 17;

      for (let rx = 0; rx < iw; rx++) {
        const xx = ix + rx;
        const u = iw > 1 ? rx / (iw - 1) : 0.5;
        const v = ih > 1 ? ry / (ih - 1) : 0.5;
        // Upper-left lighting curve
        const lit = lightBias + (0.62 - u) * 0.72 + (0.28 - v) * 0.22;
        const bw = 7 + (row % 3) * 2;
        const stagger = (row & 1) ? floor(bw * 0.5) : 0;
        const isVertMortar = ((rx + stagger) % bw) === 0;
        const blockHash = mathHash(floor((rx + stagger) / bw) + xx * 0.01, wy + iy * 0.03);
        const fineNoise = mathHash(xx, yy);

        let col;
        if (isHorizMortar) {
          col = lit > 0.22 ? C.stoneTrans : (lit > -0.18 ? C.coolDark : C.coolAbyss);
        } else if (isVertMortar) {
          col = lit > 0.30 ? C.litMid : (lit > -0.12 ? C.coolMid : C.coolDeep);
        } else {
          const j = lit + (blockHash - 0.5) * 0.24 + (fineNoise - 0.5) * 0.08;
          if (j > 0.62) col = C.litGold;
          else if (j > 0.42) col = C.litWarm;
          else if (j > 0.24) col = C.litMid;
          else if (j > 0.08) col = C.stoneTrans;
          else if (j > -0.08) col = C.coolLight;
          else if (j > -0.26) col = C.coolMid;
          else if (j > -0.46) col = C.coolDark;
          else col = C.coolDeep;
        }
        ctx.fillStyle = col;
        ctx.fillRect(xx, yy, 1, 1);
      }
    }
  }

  // Sculpted cylindrical drum tower body with crisp sunset rim & right shadow
  function fillCylinder(ctx, cx, topY, radius, height, hasBaseBatter) {
    const icx = round(cx);
    const ity = floor(topY);
    const ih = floor(height);
    for (let ry = 0; ry < ih; ry++) {
      const yy = ity + ry;
      const batter = hasBaseBatter ? floor((ry / max(1, ih)) * 3.5) : 0;
      const r = radius + batter;
      const row = floor(ry / 5);
      const isMortarRow = (ry % 5) === 0;
      const stagger = (row & 1) ? 4 : 0;

      // Left & right crisp dark outline
      dot(ctx, icx - r - 1, yy, C.ink);
      dot(ctx, icx + r + 1, yy, C.ink);

      for (let dx = -r; dx <= r; dx++) {
        const nx = dx / max(1, r); // -1 left (sunlit) .. +1 right (shadow)
        const curved = -nx; // positive toward left sun
        const isVert = ((dx + r + stagger) % 8) === 0;
        const bHash = mathHash(floor((dx + r + stagger) / 8) + icx, row + ity);
        const ny = (ry / max(1, ih));
        let col;
        if (isMortarRow) {
          col = curved > 0.2 ? C.litMid : (curved > -0.25 ? C.coolDark : C.coolAbyss);
        } else if (isVert) {
          col = curved > 0.35 ? C.litWarm : (curved > -0.15 ? C.coolMid : C.coolDeep);
        } else {
          const val = curved * 0.72 + (0.28 - ny) * 0.16 + (bHash - 0.5) * 0.18;
          if (dx === -r) col = C.litPeak;
          else if (val > 0.55) col = C.litGold;
          else if (val > 0.32) col = C.litWarm;
          else if (val > 0.12) col = C.litMid;
          else if (val > -0.04) col = C.coolLight;
          else if (val > -0.22) col = C.coolMid;
          else if (val > -0.45) col = C.coolDark;
          else col = C.coolDeep;
        }
        ctx.fillStyle = col;
        ctx.fillRect(icx + dx, yy, 1, 1);
      }
    }
  }

  // Conical dark slate turret roof with sunset left edge & shingle bands
  function drawConicalSlateCap(ctx, cx, baseY, radius, height, finialH) {
    const icx = round(cx);
    const iby = floor(baseY);
    const ih = floor(height);
    for (let ry = 0; ry < ih; ry++) {
      const t = ry / max(1, ih - 1); // 0 tip .. 1 eave
      const halfW = max(1, round(t * (radius + 2)));
      const yy = iby - ih + ry;
      dot(ctx, icx - halfW - 1, yy, C.ink);
      dot(ctx, icx + halfW + 1, yy, C.ink);
      for (let dx = -halfW; dx <= halfW; dx++) {
        const nx = dx / max(1, halfW);
        const course = (ry % 4) === 0;
        const j = mathHash(icx + dx, yy);
        let col;
        if (dx === -halfW) col = C.roofGold;
        else if (dx === -halfW + 1) col = C.roofEdge;
        else if (nx < -0.35) col = course ? C.roofMid : C.roofLit;
        else if (nx < 0.08) col = course ? C.roofDark : C.roofMid;
        else if (nx < 0.55) col = course ? C.roofDeep : C.roofDark;
        else col = j > 0.45 ? C.roofDeep : C.ink;
        ctx.fillStyle = col;
        ctx.fillRect(icx + dx, yy, 1, 1);
      }
    }
    // Crisp eave shadow line
    px(ctx, icx - radius - 2, iby, (radius + 2) * 2 + 1, 1, C.ink);
    px(ctx, icx - radius - 1, iby - 1, radius + 1, 1, C.roofEdge);
    // Finial mast
    const fh = finialH || 6;
    px(ctx, icx, iby - ih - fh, 1, fh, C.ink);
    dot(ctx, icx, iby - ih - fh - 1, C.goldBright);
    dot(ctx, icx, iby - ih - fh + 2, C.goldMid);
  }

  // Pointed Gothic lancet glowing window
  function drawLancetWindow(ctx, x, y, w, h, warmStrength) {
    const ix = floor(x);
    const iy = floor(y);
    const iw = max(3, floor(w));
    const ih = max(6, floor(h));
    const mid = floor(iw / 2);

    // Outer stone recess & sill
    px(ctx, ix - 1, iy + 2, iw + 2, ih - 1, C.ink);
    px(ctx, ix - 1, iy + ih, iw + 2, 1, C.coolLight);
    px(ctx, ix - 1, iy + ih + 1, iw + 2, 1, C.ink);

    for (let ry = 0; ry < ih; ry++) {
      let rowL = 0;
      let rowR = iw - 1;
      if (ry < 3) {
        const shrink = 2 - ry;
        rowL = min(mid, shrink);
        rowR = max(mid, iw - 1 - shrink);
        dot(ctx, ix + rowL - 1, iy + ry, C.ink);
        dot(ctx, ix + rowR + 1, iy + ry, C.ink);
      }
      for (let rx = rowL; rx <= rowR; rx++) {
        const yy = iy + ry;
        const xx = ix + rx;
        // Center mullion on wider lancets
        if (iw >= 5 && rx === mid && ry > 1) {
          dot(ctx, xx, yy, C.ink);
          continue;
        }
        // Horizontal tracery transom
        if (ih >= 12 && ry === floor(ih * 0.45)) {
          dot(ctx, xx, yy, C.coolAbyss);
          continue;
        }
        let col;
        if (warmStrength > 0.72) {
          col = (ry > 2 && ry < ih - 2) ? C.glowBright : C.glowMid;
        } else if (warmStrength > 0.35) {
          col = (ry > 2 && ry < ih - 1) ? C.glowMid : C.glowWarm;
        } else {
          col = (ry < 3) ? C.glowAmber : C.glowWarm;
        }
        if (ry === ih - 1) col = C.glowAmber;
        dot(ctx, xx, yy, col);
      }
    }
    // Left sunlit jamb bevel
    px(ctx, ix - 1, iy + 3, 1, ih - 3, C.litWarm);
  }

  // Organic rock-clinging Normandy shrub / canopy cluster
  function drawShrubCluster(ctx, cx, cy, rx, ry, seed) {
    const icx = round(cx);
    const icy = round(cy);
    for (let dy = -ry; dy <= ry; dy++) {
      for (let dx = -rx; dx <= rx; dx++) {
        const nx = dx / max(1, rx);
        const ny = dy / max(1, ry);
        const d2 = nx * nx + ny * ny;
        const wob = (mathHash(icx + dx + seed, icy + dy * 2) - 0.5) * 0.42;
        if (d2 + wob > 0.96) continue;
        const xx = icx + dx;
        const yy = icy + dy;
        const sun = (-nx * 0.58 - ny * 0.62) + (mathHash(xx, yy) - 0.5) * 0.25;
        let col;
        if (sun > 0.68) col = C.leafRim;
        else if (sun > 0.34) col = C.leafLit;
        else if (sun > 0.0) col = C.leafMid;
        else if (sun > -0.35) col = C.leafDark;
        else col = C.leafDeep;
        // Edge silhouette darkening
        if (d2 + wob > 0.78 && ny > 0.05) col = C.leafVoid;
        dot(ctx, xx, yy, col);
      }
    }
  }

  /* ------------------------------------------------------------------------
     0. Rocky Granite Core Backing (prevents sky pinholes behind village)
     ------------------------------------------------------------------------ */

  function drawGraniteCore(ctx) {
    // Triangular-curved granite island profile spanning x=428..946, y=240..505
    for (let yy = 240; yy <= 505; yy++) {
      const t = (yy - 240) / 265; // 0 top .. 1 base
      const curve = Math.pow(t, 0.78);
      const halfLeft = round(140 + curve * 124);
      const halfRight = round(136 + curve * 122);
      const xStart = clamp(686 - halfLeft + floor((mathHash(yy, 11) - 0.5) * 14), 426, 680);
      const xEnd = clamp(686 + halfRight + floor((mathHash(yy, 29) - 0.5) * 14), 695, 948);

      for (let xx = xStart; xx <= xEnd; xx++) {
        const u = (xx - xStart) / max(1, xEnd - xStart);
        const strata = mathHash(floor(xx / 9), floor(yy / 6));
        const crag = mathHash(xx, yy);
        const lit = (0.52 - u) * 0.9 + (strata - 0.5) * 0.36 + (crag - 0.5) * 0.14;
        let col;
        if (lit > 0.45) col = C.rockRim;
        else if (lit > 0.22) col = C.rockLit;
        else if (lit > 0.0) col = C.rockMid;
        else if (lit > -0.26) col = C.rockDark;
        else col = C.rockDeep;
        dot(ctx, xx, yy, col);
      }
    }

    // Crisp jagged western & eastern rocky outcrops peeking beside ramparts
    for (let side = 0; side < 2; side++) {
      const isLeft = side === 0;
      const baseCx = isLeft ? 444 : 928;
      for (let i = 0; i < 6; i++) {
        const ox = baseCx + (isLeft ? i * 6 : -i * 6) + floor((mathHash(i, side * 19) - 0.5) * 8);
        const oy = 466 + i * 5;
        const rw = 10 + floor(mathHash(i * 3, 7) * 8);
        const rh = 12 + floor(mathHash(i * 5, 13) * 10);
        for (let dy = -rh; dy <= rh; dy++) {
          const span = max(0, floor(rw * (1 - abs(dy) / (rh + 2))));
          for (let dx = -span; dx <= span; dx++) {
            const j = mathHash(ox + dx, oy + dy);
            let col;
            if (isLeft && dx < -span * 0.3 && dy < 0) col = C.litMid;
            else if (isLeft && dx < 0) col = C.rockLit;
            else if (dx < 2) col = C.rockMid;
            else col = j > 0.4 ? C.rockDark : C.rockDeep;
            dot(ctx, ox + dx, oy + dy, col);
          }
        }
      }
    }
  }

  /* ------------------------------------------------------------------------
     Tier 4: Gothic Abbey Church, Rose Window, Spire & Golden Archangel
     Locked region: x=605..775, y=16..206 (spire centered at x=688)
     ------------------------------------------------------------------------ */

  function drawGoldenArchangel(ctx, cx, bottomY) {
    // Subtle sunset halo glow behind statue (pure hex, globalAlpha)
    drawWarmHalo(ctx, cx, bottomY - 9, 9, 4, C.goldMid, C.goldSpark);

    // Pedestal orb & lotus cap
    px(ctx, cx - 2, bottomY - 1, 5, 2, C.goldAbyss);
    px(ctx, cx - 1, bottomY - 2, 3, 1, C.goldLit);
    dot(ctx, cx - 1, bottomY - 1, C.goldMid);

    // Draped golden tunic & legs (y = bottomY - 11 .. bottomY - 2)
    px(ctx, cx - 1, bottomY - 5, 3, 3, C.goldMid);
    dot(ctx, cx - 1, bottomY - 5, C.goldLit);
    dot(ctx, cx + 1, bottomY - 3, C.goldDark);
    px(ctx, cx - 1, bottomY - 9, 3, 4, C.goldBright);
    dot(ctx, cx + 1, bottomY - 8, C.goldMid);
    dot(ctx, cx + 1, bottomY - 6, C.goldDark);
    dot(ctx, cx - 1, bottomY - 9, C.goldSpark);

    // Spread Archangel wings (x = cx-6 .. cx+6)
    const wingL = [
      [-2, -9], [-3, -10], [-4, -11], [-5, -12], [-6, -13],
      [-3, -8], [-4, -9], [-5, -10], [-4, -7]
    ];
    for (let i = 0; i < wingL.length; i++) {
      const wx = cx + wingL[i][0];
      const wy = bottomY + wingL[i][1];
      dot(ctx, wx, wy, i < 5 ? C.goldSpark : C.goldLit);
    }
    const wingR = [
      [2, -9], [3, -10], [4, -11], [5, -12], [6, -13],
      [3, -8], [4, -9], [5, -10], [4, -7]
    ];
    for (let i = 0; i < wingR.length; i++) {
      const wx = cx + wingR[i][0];
      const wy = bottomY + wingR[i][1];
      dot(ctx, wx, wy, i < 3 ? C.goldBright : C.goldMid);
    }

    // Head & halo pixels
    dot(ctx, cx, bottomY - 11, C.goldSpark);
    dot(ctx, cx, bottomY - 10, C.goldBright);
    // Faint sunlit halo crown around head
    dot(ctx, cx - 2, bottomY - 12, C.goldBright);
    dot(ctx, cx + 2, bottomY - 12, C.goldMid);

    // Raised golden sword soaring to y=16 (bottomY=34 -> 34-18=16)
    px(ctx, cx, bottomY - 18, 1, 7, C.goldSpark);
    dot(ctx, cx, bottomY - 18, C.glowCore);
    // Sword crossguard
    px(ctx, cx - 1, bottomY - 13, 3, 1, C.goldBright);
    // Right-hand subtle dark outline anchor near feet
    dot(ctx, cx + 2, bottomY - 1, C.ink);
    dot(ctx, cx - 2, bottomY - 1, C.ink);
  }

  function drawNeedleSpire(ctx, cx, baseY, topY) {
    // Tall slender crocketed Gothic needle spire (x=688, y=34..130)
    const h = baseY - topY;
    for (let ry = 0; ry <= h; ry++) {
      const t = ry / max(1, h); // 0 top .. 1 base
      const yy = topY + ry;
      const halfW = max(0, floor(Math.pow(t, 1.18) * 15));

      // Outer 1px crisp dark silhouette
      dot(ctx, cx - halfW - 1, yy, C.ink);
      dot(ctx, cx + halfW + 1, yy, C.ink);

      for (let dx = -halfW; dx <= halfW; dx++) {
        const nx = halfW > 0 ? dx / halfW : 0;
        let col;
        if (halfW <= 2) {
          col = dx <= 0 ? C.goldBright : C.goldMid;
        } else if (dx === -halfW) {
          col = t < 0.35 ? C.goldLit : C.litPeak;
        } else if (dx === -halfW + 1) {
          col = t < 0.25 ? C.goldMid : C.roofGold;
        } else if (nx < -0.25) {
          col = (ry % 4 === 0) ? C.roofEdge : C.roofLit;
        } else if (nx < 0.2) {
          col = (ry % 5 === 0) ? C.roofMid : C.roofDark;
        } else {
          col = (dx === halfW) ? C.coolAbyss : C.roofDeep;
        }
        dot(ctx, cx + dx, yy, col);
      }

      // Vertical stone ribbing along spire face
      if (halfW >= 5 && (ry % 2 === 0)) {
        dot(ctx, cx - floor(halfW * 0.45), yy, C.litWarm);
        dot(ctx, cx + floor(halfW * 0.45), yy, C.ink);
      }

      // Gothic crockets protruding rhythmically along edges
      if (ry > 12 && ry < h - 4 && (ry % 8 === 0)) {
        dot(ctx, cx - halfW - 2, yy, C.litGold);
        dot(ctx, cx - halfW - 1, yy - 1, C.litWarm);
        dot(ctx, cx + halfW + 2, yy, C.coolMid);
        dot(ctx, cx + halfW + 1, yy - 1, C.coolDark);
      }
    }

    // Slender gold finial band just below statue
    px(ctx, cx - 2, topY + 2, 5, 2, C.goldMid);
    px(ctx, cx - 2, topY + 2, 3, 1, C.goldSpark);
    px(ctx, cx - 1, topY + 6, 3, 1, C.goldLit);

    // Lantern belfry base collar where spire meets crossing tower
    px(ctx, cx - 16, baseY - 2, 33, 5, C.ink);
    fillAshlarRect(ctx, cx - 15, baseY - 1, 31, 4, 0.28, 4);
    for (let lx = cx - 12; lx <= cx + 12; lx += 6) {
      px(ctx, lx, baseY - 5, 2, 4, C.litGold);
      dot(ctx, lx + 1, baseY - 5, C.coolDark);
      dot(ctx, lx, baseY - 6, C.ink);
    }
  }

  function drawAbbeyPinnacle(ctx, cx, baseY, h) {
    for (let ry = 0; ry < h; ry++) {
      const t = ry / max(1, h - 1);
      const yy = baseY - h + ry;
      const hw = t < 0.45 ? 1 : (t < 0.78 ? 2 : 3);
      dot(ctx, cx - hw - 1, yy, C.ink);
      dot(ctx, cx + hw + 1, yy, C.ink);
      for (let dx = -hw; dx <= hw; dx++) {
        let col;
        if (dx === -hw) col = C.litGold;
        else if (dx < 0) col = C.litWarm;
        else if (dx === 0) col = C.stoneTrans;
        else col = C.coolDark;
        dot(ctx, cx + dx, yy, col);
      }
    }
    dot(ctx, cx, baseY - h - 1, C.litPeak);
    dot(ctx, cx, baseY - h - 2, C.goldBright);
  }

  function drawRoseWindow(ctx, cx, cy, r) {
    drawWarmHalo(ctx, cx, cy, r + 5, r + 2, C.glowWarm, C.glowMid);
    for (let dy = -r - 1; dy <= r + 1; dy++) {
      for (let dx = -r - 1; dx <= r + 1; dx++) {
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d > r + 1.15) continue;
        if (d > r - 0.15) {
          dot(ctx, cx + dx, cy + dy, (dx < 0 && dy < 0) ? C.litGold : C.ink);
          continue;
        }
        // Spokes of delicate Gothic stone tracery
        const isCardinal = abs(dx) === 0 || abs(dy) === 0;
        const isDiag = abs(abs(dx) - abs(dy)) <= 0 && d > 2;
        if (d < 1.6) {
          dot(ctx, cx + dx, cy + dy, C.glowCore);
        } else if (isCardinal || isDiag) {
          dot(ctx, cx + dx, cy + dy, d > r - 2 ? C.ink : C.coolAbyss);
        } else if (d < r * 0.55) {
          dot(ctx, cx + dx, cy + dy, C.glowBright);
        } else {
          dot(ctx, cx + dx, cy + dy, C.glowMid);
        }
      }
    }
  }

  function drawTier4AbbeyChurch(ctx) {
    const cx = 688;

    // 1. Choir & Nave steep dark slate roofs behind buttresses (y=164..206)
    const drawSteepRoof = function (x0, y0, w, h, peakShift) {
      for (let ry = 0; ry < h; ry++) {
        const t = ry / max(1, h - 1);
        const yy = y0 + ry;
        const lx = x0 + floor((1 - t) * peakShift);
        const rx = x0 + w - floor((1 - t) * 4);
        dot(ctx, lx - 1, yy, C.ink);
        dot(ctx, rx + 1, yy, C.ink);
        for (let xx = lx; xx <= rx; xx++) {
          const u = (xx - lx) / max(1, rx - lx);
          const rib = ((xx - x0) % 6 === 0);
          let col;
          if (ry === 0) col = C.litGold;
          else if (xx === lx) col = C.roofGold;
          else if (u < 0.25) col = rib ? C.roofEdge : C.roofLit;
          else if (u < 0.65) col = rib ? C.roofLit : C.roofMid;
          else col = rib ? C.roofDark : C.roofDeep;
          dot(ctx, xx, yy, col);
        }
      }
    };
    drawSteepRoof(608, 166, 62, 36, 12);
    drawSteepRoof(706, 166, 64, 36, 8);

    // 2. Flanking nave & choir Gothic wall bays (x=606..666 and x=710..770)
    fillAshlarRect(ctx, 608, 184, 58, 28, 0.36, 5);
    px(ctx, 607, 183, 1, 29, C.ink);
    px(ctx, 608, 183, 58, 1, C.litGold);

    fillAshlarRect(ctx, 710, 184, 58, 28, -0.22, 5);
    px(ctx, 768, 183, 1, 29, C.ink);
    px(ctx, 710, 183, 58, 1, C.coolMid);

    // Glowing clerestory lancets flanking the crossing tower
    for (let i = 0; i < 4; i++) {
      drawLancetWindow(ctx, 616 + i * 13, 188, 5, 16, 0.85);
      drawLancetWindow(ctx, 715 + i * 13, 188, 5, 16, 0.55);
    }

    // 3. Delicate flying buttress silhouettes springing from nave flanks
    const flyers = [
      { bx: 611, tx: 656, by: 196, ty: 168, left: true },
      { bx: 625, tx: 658, by: 190, ty: 162, left: true },
      { bx: 765, tx: 720, by: 196, ty: 168, left: false },
      { bx: 751, tx: 718, by: 190, ty: 162, left: false }
    ];
    for (let i = 0; i < flyers.length; i++) {
      const f = flyers[i];
      const topCol = f.left ? C.litGold : C.coolLight;
      const bodyCol = f.left ? C.litWarm : C.coolDark;
      lineInt(ctx, f.bx, f.by, f.tx, f.ty, topCol);
      lineInt(ctx, f.bx, f.by + 1, f.tx, f.ty + 1, bodyCol);
      lineInt(ctx, f.bx, f.by + 2, f.tx, f.ty + 2, C.ink);
      // Outer pinnacle pier
      drawAbbeyPinnacle(ctx, f.bx, f.by + 4, 15 + (i % 2) * 3);
    }

    // 4. Central Gothic Crossing Tower (x=654..722, y=130..208)
    px(ctx, 653, 129, 70, 80, C.ink);
    fillAshlarRect(ctx, 654, 130, 68, 78, 0.16, 5);
    // Warm sunlit left quoin edge & cool right face shadow
    px(ctx, 654, 130, 2, 78, C.litPeak);
    px(ctx, 656, 130, 2, 78, C.litGold);
    px(ctx, 718, 130, 4, 78, C.coolDeep);

    // Upper belfry gallery arcade (y=138..158)
    px(ctx, 654, 134, 68, 1, C.litGold);
    px(ctx, 654, 135, 68, 1, C.ink);
    for (let bx = 661; bx <= 711; bx += 10) {
      drawLancetWindow(ctx, bx, 140, 6, 17, bx < 688 ? 0.9 : 0.6);
    }

    // Ornate cornice moulding below belfry
    px(ctx, 652, 160, 72, 2, C.litWarm);
    px(ctx, 652, 162, 72, 1, C.ink);
    px(ctx, 688, 160, 36, 2, C.coolMid);

    // Iconic glowing rose window on crossing facade
    drawRoseWindow(ctx, cx, 178, 9);

    // Flank tall lancets beside rose window
    drawLancetWindow(ctx, 661, 170, 5, 22, 0.8);
    drawLancetWindow(ctx, 710, 170, 5, 22, 0.5);

    // Corner Gothic stone pinnacles flanking spire base
    drawAbbeyPinnacle(ctx, 655, 132, 26);
    drawAbbeyPinnacle(ctx, 668, 132, 16);
    drawAbbeyPinnacle(ctx, 708, 132, 16);
    drawAbbeyPinnacle(ctx, 721, 132, 26);

    // Tiny parapet merlons along crossing tower top
    for (let mx = 656; mx <= 716; mx += 4) {
      px(ctx, mx, 128, 2, 2, mx < 688 ? C.litGold : C.coolLight);
      dot(ctx, mx + 2, 129, C.ink);
    }

    // 5. Needle Spire (y=34..130) & Golden Archangel Michael (y=16..34)
    drawNeedleSpire(ctx, cx, 130, 34);
    drawGoldenArchangel(ctx, cx, 34);
  }

  /* ------------------------------------------------------------------------
     Tier 3: Monumental La Merveille & Abbey Buttresses
     Locked region: x=520..865, y=198..338
     ------------------------------------------------------------------------ */

  function drawTier3LaMerveille(ctx) {
    // Upper retaining & monastery base wall across x=522..862
    const xL = 524;
    const xR = 860;
    const topY = 204;
    const botY = 336;

    // Tight per-wing silhouette outlines matching actual stepped roof profiles
    // (avoids flat black L-shaped cutouts above the stepped-down wings)
    px(ctx, 589, 203, 204, 134, C.ink);
    px(ctx, 523, 227, 70, 110, C.ink);
    px(ctx, 791, 221, 70, 116, C.ink);

    // Upper-left sunlit west wing block (x=524..592)
    fillAshlarRect(ctx, 524, 228, 68, 108, 0.54, 5);
    px(ctx, 523, 227, 1, 109, C.ink);
    px(ctx, 524, 227, 68, 2, C.litPeak);
    // Steep slate roof capping west wing with tight sloped ridge outline
    px(ctx, 536, 213, 59, 1, C.ink);
    for (let ry = 0; ry < 14; ry++) {
      const y = 214 + ry;
      const rx0 = 524 + (13 - ry);
      const rx1 = 594;
      px(ctx, rx0 - 1, y, 1, 1, C.ink);
      px(ctx, rx0, y, rx1 - rx0, 1, ry < 3 ? C.roofGold : (rx0 < 560 ? C.roofLit : C.roofMid));
    }

    // Main sheer La Merveille Gothic wall (x=590..792, y=204..336)
    fillAshlarRect(ctx, 590, 204, 202, 132, 0.14, 5);

    // Lower sunlit horizontal string courses dividing 3 monumental abbey stories
    const courses = [242, 276, 308];
    for (let i = 0; i < courses.length; i++) {
      const cy = courses[i];
      px(ctx, 588, cy, 206, 1, C.litWarm);
      px(ctx, 692, cy, 102, 1, C.coolMid);
      px(ctx, 588, cy + 1, 206, 1, C.ink);
    }

    // Right-hand shadowed east wing stepping down (x=792..860)
    fillAshlarRect(ctx, 792, 222, 68, 114, -0.34, 5);
    px(ctx, 860, 221, 1, 115, C.ink);
    // Steep dark slate east wing roof with tight sloped ridge outline
    px(ctx, 790, 207, 58, 1, C.ink);
    for (let ry = 0; ry < 14; ry++) {
      const y = 208 + ry;
      const rx1 = 860 - (13 - ry);
      px(ctx, 790, y, rx1 - 790, 1, ry < 2 ? C.roofEdge : C.roofDeep);
      dot(ctx, rx1 + 1, y, C.ink);
    }

    // Tall Cloister Arcades & Monumental Gothic Lancet Windows (3 tiers)
    // Top cloister arcade (y=214..234)
    for (let wx = 598; wx <= 780; wx += 14) {
      drawLancetWindow(ctx, wx, 214, 5, 19, wx < 690 ? 0.92 : 0.56);
    }
    // Middle Salle des Chevaliers grand lancets (y=248..268)
    for (let wx = 532; wx <= 578; wx += 14) {
      drawLancetWindow(ctx, wx, 244, 5, 17, 0.88);
    }
    for (let wx = 600; wx <= 776; wx += 18) {
      drawLancetWindow(ctx, wx, 248, 6, 20, wx < 695 ? 0.78 : 0.48);
    }
    for (let wx = 800; wx <= 846; wx += 14) {
      drawLancetWindow(ctx, wx, 242, 4, 15, 0.42);
    }
    // Lower refectory & crypt lancets (y=282..300)
    for (let wx = 534; wx <= 576; wx += 15) {
      drawLancetWindow(ctx, wx, 282, 4, 13, 0.6);
    }
    for (let wx = 602; wx <= 774; wx += 18) {
      drawLancetWindow(ctx, wx, 282, 5, 15, wx < 700 ? 0.55 : 0.34);
    }
    for (let wx = 804; wx <= 844; wx += 15) {
      drawLancetWindow(ctx, wx, 280, 4, 13, 0.25);
    }

    // 11 Rhythmic towering vertical stone buttresses casting cool right shadows
    const buttresses = [
      { x: 526, top: 230, bot: 336, w: 6 },
      { x: 554, top: 230, bot: 336, w: 6 },
      { x: 586, top: 204, bot: 338, w: 8 },
      { x: 616, top: 204, bot: 338, w: 7 },
      { x: 644, top: 204, bot: 338, w: 7 },
      { x: 672, top: 204, bot: 338, w: 7 },
      { x: 700, top: 204, bot: 338, w: 7 },
      { x: 728, top: 204, bot: 338, w: 7 },
      { x: 756, top: 204, bot: 338, w: 7 },
      { x: 786, top: 206, bot: 338, w: 8 },
      { x: 822, top: 224, bot: 336, w: 7 },
      { x: 852, top: 224, bot: 336, w: 7 }
    ];

    for (let i = 0; i < buttresses.length; i++) {
      const b = buttresses[i];
      const u = (b.x - 520) / 340;
      const lit = 0.62 - u * 0.92;
      const bh = b.bot - b.top;

      // Cast crisp right-hand shadow strip against abbey wall
      px(ctx, b.x + b.w, b.top + 4, 4, bh - 4, C.coolAbyss);
      px(ctx, b.x + b.w + 4, b.top + 6, 2, bh - 6, C.coolDeep);

      // Buttress shaft with stepped lower batter offset
      fillAshlarRect(ctx, b.x, b.top, b.w, bh, lit, 5);
      // Crisp left sunlit rim & right outline
      px(ctx, b.x - 1, b.top, 1, bh, C.ink);
      px(ctx, b.x, b.top, 1, bh, u < 0.55 ? C.litPeak : C.litMid);
      px(ctx, b.x + b.w, b.top, 1, bh, C.ink);

      // Two sloped stone setback caps
      const stepY1 = b.top + floor(bh * 0.36);
      const stepY2 = b.top + floor(bh * 0.68);
      px(ctx, b.x - 1, stepY1, b.w + 2, 2, u < 0.6 ? C.litGold : C.coolLight);
      px(ctx, b.x - 1, stepY1 + 2, b.w + 2, 1, C.ink);
      px(ctx, b.x - 2, stepY2, b.w + 3, 2, u < 0.6 ? C.litWarm : C.coolMid);
      px(ctx, b.x - 2, stepY2 + 2, b.w + 3, 1, C.ink);

      // Tiny Gothic coping cap crowning each buttress
      px(ctx, b.x - 1, b.top - 3, b.w + 2, 3, u < 0.5 ? C.litGold : C.coolLight);
      px(ctx, b.x, b.top - 4, b.w, 1, u < 0.5 ? C.litPeak : C.coolMid);
      px(ctx, b.x - 1, b.top - 4, 1, 4, C.ink);
      px(ctx, b.x + b.w, b.top - 4, 1, 4, C.ink);
    }

    // Parapet machicolation frieze along top crest of La Merveille (y=200..205)
    for (let mx = 590; mx <= 788; mx += 4) {
      const mLit = mx < 688;
      px(ctx, mx, 200, 3, 3, mLit ? C.litGold : C.coolLight);
      px(ctx, mx + 3, 200, 1, 3, C.ink);
      dot(ctx, mx, 204, C.ink);
    }

    // Warm abbey interior glow washes behind middle row lancets
    drawWarmHalo(ctx, 636, 256, 16, 7, C.glowAmber, C.glowWarm);
    drawWarmHalo(ctx, 738, 256, 14, 6, C.glowAmber, C.glowWarm);
    drawWarmHalo(ctx, 688, 224, 18, 8, C.glowAmber, C.glowMid);

    // Subtle retaining rock ledge connecting La Merveille down into village tier
    for (let xx = 504; xx <= 878; xx++) {
      const wave = floor(Math.sin(xx * 0.08) * 3 + (mathHash(xx, 331) - 0.5) * 4);
      const ly = 330 + wave;
      px(ctx, xx, ly, 1, 10, xx < 690 ? C.rockLit : C.rockDark);
      dot(ctx, xx, ly, xx < 670 ? C.litMid : C.coolLight);
      dot(ctx, xx, ly + 1, C.ink);
    }
  }

  /* ------------------------------------------------------------------------
     Tier 2: Cascading Medieval Abbey Village along Grande Rue
     Locked region: x=455..925, y=325..442
     Includes exact chimney tops at [590, 358], [710, 336], [815, 362]
     ------------------------------------------------------------------------ */

  function drawVillageHouse(ctx, cfg) {
    const x = floor(cfg.x);
    const y = floor(cfg.y); // top of wall eaves
    const w = floor(cfg.w);
    const h = floor(cfg.h);
    const roofH = floor(cfg.roofH || 13);
    const side = cfg.side || 0; // -1 sunlit left, 0 center, +1 shaded right
    const style = cfg.style || 'granite'; // 'granite' or 'timber'
    const gable = cfg.gable || false;

    // 1. Cast slight right-bottom ground shadow
    px(ctx, x + 2, y + h, w + 2, 2, C.ink);

    // 2. Wall body
    px(ctx, x - 1, y, w + 2, h + 1, C.ink);
    if (style === 'timber') {
      const pCol = side < 0 ? C.plasterLit : (side === 0 ? C.plasterMid : C.plasterCool);
      px(ctx, x, y, w, h, pCol);
      // Warm left edge highlight
      px(ctx, x, y, 1, h, side <= 0 ? C.litPeak : C.litWarm);
      px(ctx, x + w - 1, y, 1, h, C.coolDeep);
      // Ground floor granite stone plinth
      const plinthH = max(5, floor(h * 0.36));
      fillAshlarRect(ctx, x, y + h - plinthH, w, plinthH, side < 0 ? 0.35 : -0.18, 4);
      // Half-timbered dark oak framing (horizontal + vertical + X braces)
      const tCol = side < 0 ? C.timberMid : C.timberDark;
      px(ctx, x, y, w, 1, tCol);
      px(ctx, x, y + h - plinthH, w, 1, tCol);
      for (let bx = x; bx < x + w; bx += 6) {
        px(ctx, bx, y, 1, h - plinthH, tCol);
      }
      if (w >= 14 && h - plinthH >= 10) {
        lineInt(ctx, x + 1, y + 1, x + 5, y + h - plinthH - 1, tCol);
        lineInt(ctx, x + w - 2, y + 1, x + w - 6, y + h - plinthH - 1, tCol);
      }
    } else {
      const bias = side < 0 ? 0.44 : (side === 0 ? 0.08 : -0.32);
      fillAshlarRect(ctx, x, y, w, h, bias, 4);
      px(ctx, x, y, 1, h, side < 0 ? C.litPeak : (side === 0 ? C.litWarm : C.coolLight));
      px(ctx, x + w - 1, y, 1, h, C.coolAbyss);
    }

    // 3. Steep dark slate gabled roof
    if (gable) {
      // Front-facing triangular gable peaking at center
      const midX = x + floor(w * 0.5);
      for (let ry = 0; ry < roofH; ry++) {
        const t = ry / max(1, roofH - 1);
        const half = floor(t * (w * 0.5 + 2));
        const yy = y - roofH + ry;
        dot(ctx, midX - half - 1, yy, C.ink);
        dot(ctx, midX + half + 1, yy, C.ink);
        for (let dx = -half; dx <= half; dx++) {
          let col;
          if (dx === -half) col = C.roofGold;
          else if (dx === -half + 1) col = C.roofEdge;
          else if (dx === half) col = C.ink;
          else if (dx < 0) col = (style === 'timber' ? C.plasterLit : C.litWarm);
          else col = (style === 'timber' ? C.plasterCool : C.coolDark);
          dot(ctx, midX + dx, yy, col);
        }
      }
      // Crisp bargeboard ridge pixels
      dot(ctx, midX, y - roofH - 1, C.litGold);
    } else {
      // Side-facing pitched slate roof with sunset edge & shingle lines
      const insetL = min(6, floor(w * 0.16));
      const insetR = min(5, floor(w * 0.12));
      for (let ry = 0; ry < roofH; ry++) {
        const t = ry / max(1, roofH - 1);
        const lx = x - 1 + floor((1 - t) * insetL);
        const rx = x + w + 1 - floor((1 - t) * insetR);
        const yy = y - roofH + ry;
        dot(ctx, lx - 1, yy, C.ink);
        dot(ctx, rx + 1, yy, C.ink);
        const course = (ry % 3 === 0);
        for (let xx = lx; xx <= rx; xx++) {
          const u = (xx - lx) / max(1, rx - lx);
          let col;
          if (ry === 0) col = side <= 0 ? C.litGold : C.roofEdge;
          else if (xx === lx) col = C.roofGold;
          else if (u < 0.28) col = course ? C.roofEdge : C.roofLit;
          else if (u < 0.68) col = course ? C.roofDark : C.roofMid;
          else col = course ? C.ink : C.roofDeep;
          dot(ctx, xx, yy, col);
        }
      }
      // Crisp roof eave overhang
      px(ctx, x - 2, y, w + 4, 1, C.ink);
      px(ctx, x - 1, y - 1, floor(w * 0.45), 1, C.roofEdge);
      // Optional dormer window peeking from slate roof
      if (cfg.dormer && w >= 18 && roofH >= 11) {
        const dx = x + floor(w * 0.42);
        const dy = y - floor(roofH * 0.62);
        px(ctx, dx - 1, dy - 1, 7, 7, C.ink);
        px(ctx, dx, dy, 5, 5, C.coolMid);
        px(ctx, dx + 1, dy + 1, 3, 3, C.glowWarm);
        dot(ctx, dx + 2, dy + 1, C.glowBright);
        px(ctx, dx - 1, dy - 2, 7, 1, C.litGold);
      }
    }

    // 4. Warm glowing amber windows bringing the twilight village alive
    const winRows = h >= 22 ? 2 : 1;
    const winCols = max(1, floor((w - 5) / 8));
    for (let wr = 0; wr < winRows; wr++) {
      const wy = y + 4 + wr * 10;
      if (wy + 5 > y + h - 2) continue;
      for (let wc = 0; wc < winCols; wc++) {
        const wx = x + 3 + wc * 8 + ((wr & 1) ? 1 : 0);
        if (wx + 4 > x + w - 2) continue;
        const litRoll = mathHash(wx + x, wy + y);
        const isLit = cfg.forceLit || litRoll > 0.24;
        px(ctx, wx - 1, wy - 1, 5, 6, C.ink);
        if (isLit) {
          px(ctx, wx, wy, 3, 4, litRoll > 0.68 ? C.glowBright : C.glowMid);
          px(ctx, wx, wy + 3, 3, 1, C.glowAmber);
          // Warm mullion dot
          dot(ctx, wx + 1, wy + 1, C.glowCore);
          // Glowing stone window sill
          px(ctx, wx - 1, wy + 4, 5, 1, C.litWarm);
        } else {
          px(ctx, wx, wy, 3, 4, C.roofDeep);
          dot(ctx, wx, wy, C.coolMid);
        }
      }
    }

    // Optional stone doorway glow at street level
    if (cfg.door && w >= 14) {
      const dx = x + floor(w * 0.5) - 2;
      const dy = y + h - 7;
      px(ctx, dx - 1, dy - 1, 6, 8, C.ink);
      px(ctx, dx, dy, 4, 7, C.glowAmber);
      px(ctx, dx + 1, dy + 1, 2, 5, C.glowWarm);
      dot(ctx, dx + 1, dy + 1, C.glowBright);
    }

    // 5. Optional chimney on roof
    if (cfg.chimney) {
      const chx = x + floor(w * 0.72);
      const chy = y - roofH - 4;
      drawChimneyStack(ctx, chx, chy + 6, chy);
    }
  }

  function drawChimneyStack(ctx, cx, botY, topY) {
    const h = max(4, floor(botY - topY));
    px(ctx, cx - 2, topY, 5, h, C.ink);
    px(ctx, cx - 1, topY, 3, h, C.litMid);
    px(ctx, cx - 1, topY, 1, h, C.litGold);
    px(ctx, cx + 1, topY, 1, h, C.coolDark);
    // Stone flue cap
    px(ctx, cx - 2, topY, 5, 1, C.litPeak);
    px(ctx, cx - 1, topY - 1, 3, 1, C.ink);
  }

  function drawGrandeRuePath(ctx) {
    // Winding medieval stone stair-street climbing from Gatehouse (520,446) up toward abbey
    const pts = [
      [518, 444], [548, 428], [588, 412], [634, 398],
      [682, 384], [730, 368], [768, 352], [798, 336]
    ];
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i];
      const p1 = pts[i + 1];
      const steps = 16;
      for (let s = 0; s <= steps; s++) {
        const t = s / steps;
        const pxX = round(p0[0] + (p1[0] - p0[0]) * t);
        const pxY = round(p0[1] + (p1[1] - p0[1]) * t);
        px(ctx, pxX - 6, pxY - 2, 13, 6, C.roadDark);
        px(ctx, pxX - 5, pxY - 1, 10, 3, C.roadMid);
        if ((s & 1) === 0) px(ctx, pxX - 4, pxY - 1, 5, 1, C.roadLit);
        dot(ctx, pxX - 6, pxY + 3, C.ink);
      }
      // Warm street lantern dot along Grande Rue
      drawWarmHalo(ctx, p0[0], p0[1] - 3, 5, 2, C.glowAmber, C.glowBright);
      dot(ctx, p0[0], p0[1] - 3, C.glowCore);
    }
  }

  function drawTier2Village(ctx) {
    // Upper village row hugging La Merveille cliff terraces (y=328..374)
    const upperRow = [
      { x: 486, y: 364, w: 22, h: 24, roofH: 13, side: -1, style: 'granite', gable: true },
      { x: 512, y: 356, w: 26, h: 28, roofH: 14, side: -1, style: 'timber', dormer: true },
      { x: 542, y: 348, w: 24, h: 30, roofH: 13, side: -1, style: 'granite', gable: false },
      { x: 572, y: 362, w: 28, h: 24, roofH: 12, side: -1, style: 'timber', dormer: true, forceLit: true },
      { x: 604, y: 344, w: 26, h: 30, roofH: 15, side: 0, style: 'granite', gable: true },
      { x: 634, y: 350, w: 28, h: 26, roofH: 14, side: 0, style: 'timber', dormer: true },
      { x: 666, y: 342, w: 26, h: 32, roofH: 15, side: 0, style: 'granite', gable: true, forceLit: true },
      { x: 696, y: 340, w: 28, h: 30, roofH: 14, side: 0, style: 'timber', dormer: true },
      { x: 728, y: 346, w: 26, h: 28, roofH: 13, side: 1, style: 'granite', gable: false },
      { x: 758, y: 352, w: 28, h: 28, roofH: 14, side: 1, style: 'timber', gable: true },
      { x: 790, y: 364, w: 30, h: 26, roofH: 13, side: 1, style: 'granite', dormer: true },
      { x: 826, y: 358, w: 24, h: 28, roofH: 13, side: 1, style: 'timber', gable: false },
      { x: 854, y: 368, w: 24, h: 26, roofH: 12, side: 1, style: 'granite', gable: true }
    ];
    for (let i = 0; i < upperRow.length; i++) {
      drawVillageHouse(ctx, upperRow[i]);
    }

    // Rock-clinging dark emerald shrubs nestled between upper terrace houses
    const upperShrubs = [
      [476, 378, 12, 8, 1], [506, 372, 9, 7, 2], [568, 344, 8, 6, 3],
      [632, 336, 9, 7, 4], [750, 338, 10, 6, 5], [848, 354, 11, 8, 6],
      [884, 382, 13, 9, 7]
    ];
    for (let i = 0; i < upperShrubs.length; i++) {
      const s = upperShrubs[i];
      drawShrubCluster(ctx, s[0], s[1], s[2], s[3], s[4]);
    }

    // Subtle diagonal Grande Rue stone stair-street weaving between rows
    drawGrandeRuePath(ctx);

    // Mid village row cascading organically down slope (y=380..418)
    const midRow = [
      { x: 462, y: 400, w: 24, h: 32, roofH: 13, side: -1, style: 'granite', chimney: true },
      { x: 490, y: 392, w: 26, h: 34, roofH: 14, side: -1, style: 'timber', gable: true, door: true },
      { x: 522, y: 386, w: 28, h: 32, roofH: 14, side: -1, style: 'granite', dormer: true, forceLit: true },
      { x: 556, y: 388, w: 24, h: 32, roofH: 13, side: -1, style: 'timber', gable: false },
      { x: 586, y: 380, w: 30, h: 36, roofH: 15, side: 0, style: 'granite', dormer: true, door: true },
      { x: 622, y: 384, w: 28, h: 34, roofH: 14, side: 0, style: 'timber', gable: true },
      { x: 656, y: 382, w: 28, h: 36, roofH: 14, side: 0, style: 'granite', dormer: true, forceLit: true },
      { x: 690, y: 386, w: 26, h: 32, roofH: 13, side: 0, style: 'timber', gable: false },
      { x: 722, y: 380, w: 30, h: 36, roofH: 15, side: 1, style: 'granite', dormer: true },
      { x: 758, y: 388, w: 28, h: 32, roofH: 13, side: 1, style: 'timber', gable: true, door: true },
      { x: 792, y: 392, w: 28, h: 32, roofH: 14, side: 1, style: 'granite', dormer: true },
      { x: 826, y: 394, w: 28, h: 34, roofH: 14, side: 1, style: 'timber', gable: false, forceLit: true },
      { x: 860, y: 398, w: 28, h: 32, roofH: 13, side: 1, style: 'granite', gable: true },
      { x: 892, y: 406, w: 26, h: 30, roofH: 12, side: 1, style: 'timber', chimney: true }
    ];
    for (let i = 0; i < midRow.length; i++) {
      drawVillageHouse(ctx, midRow[i]);
    }

    // Lower tucked village gables peeking right behind the rampart parapet (y=414..444)
    const lowerRow = [
      { x: 472, y: 422, w: 22, h: 20, roofH: 11, side: -1, style: 'timber', gable: true },
      { x: 562, y: 416, w: 26, h: 22, roofH: 12, side: -1, style: 'granite', forceLit: true },
      { x: 602, y: 418, w: 24, h: 22, roofH: 11, side: 0, style: 'timber', gable: true },
      { x: 642, y: 416, w: 28, h: 24, roofH: 12, side: 0, style: 'granite', dormer: true },
      { x: 682, y: 418, w: 26, h: 22, roofH: 11, side: 0, style: 'timber', gable: false },
      { x: 724, y: 416, w: 28, h: 24, roofH: 12, side: 1, style: 'granite', gable: true },
      { x: 774, y: 418, w: 26, h: 22, roofH: 11, side: 1, style: 'timber', forceLit: true },
      { x: 816, y: 418, w: 26, h: 22, roofH: 12, side: 1, style: 'granite', dormer: true },
      { x: 856, y: 422, w: 24, h: 22, roofH: 11, side: 1, style: 'timber', gable: true }
    ];
    for (let i = 0; i < lowerRow.length; i++) {
      drawVillageHouse(ctx, lowerRow[i]);
    }

    // Lush pocket trees & rock-clinging foliage along lower slopes & rampart shoulders
    const lowerShrubs = [
      [452, 424, 13, 9, 11], [548, 428, 10, 7, 12], [634, 426, 9, 7, 13],
      [766, 428, 10, 7, 14], [848, 426, 9, 7, 15], [912, 430, 13, 9, 16]
    ];
    for (let i = 0; i < lowerShrubs.length; i++) {
      const s = lowerShrubs[i];
      drawShrubCluster(ctx, s[0], s[1], s[2], s[3], s[4]);
    }

    // Three explicit landmark stone chimneys matching effects.js smoke wisps:
    // [590, 358], [710, 336], [815, 362]
    drawChimneyStack(ctx, 590, 376, 358);
    drawChimneyStack(ctx, 710, 352, 336);
    drawChimneyStack(ctx, 815, 378, 362);

    // Subtle warm window ambience pools across the village hillside
    drawWarmHalo(ctx, 535, 398, 14, 6, C.glowAmber, C.glowWarm);
    drawWarmHalo(ctx, 668, 396, 15, 6, C.glowAmber, C.glowWarm);
    drawWarmHalo(ctx, 795, 404, 12, 5, C.glowAmber, C.glowWarm);
  }

  /* ------------------------------------------------------------------------
     Tier 1: Medieval Fortified Ramparts & 4 Sculpted Drum Bastions
     Locked region: x=430..945, y=432..502
     ------------------------------------------------------------------------ */

  function drawMachicolationBand(ctx, x0, x1, y, isLitSide) {
    // Overhanging parapet corbels casting sharp dark shadow slots
    for (let mx = floor(x0); mx <= floor(x1) - 3; mx += 4) {
      const u = (mx - 430) / 515;
      const lit = isLitSide !== undefined ? isLitSide : (u < 0.52);
      px(ctx, mx, y, 2, 3, lit ? C.litWarm : C.coolLight);
      dot(ctx, mx, y, lit ? C.litGold : C.coolMid);
      px(ctx, mx + 2, y, 2, 3, C.ink);
      px(ctx, mx, y + 3, 4, 1, C.ink);
    }
  }

  function drawBattlementMerlons(ctx, x0, x1, y, step) {
    const st = step || 7;
    for (let mx = floor(x0); mx <= floor(x1) - 4; mx += st) {
      const u = (mx - 430) / 515;
      const lit = u < 0.5;
      px(ctx, mx - 1, y - 4, 6, 5, C.ink);
      px(ctx, mx, y - 3, 4, 4, lit ? C.litWarm : C.coolMid);
      px(ctx, mx, y - 3, 4, 1, lit ? C.litPeak : C.coolLight);
      px(ctx, mx + 3, y - 2, 1, 3, C.coolDeep);
    }
  }

  function drawTorchSconce(ctx, tx, ty) {
    // Pure hex globalAlpha torch glow halo
    drawWarmHalo(ctx, tx, ty - 2, 12, 5, C.glowAmber, C.glowBright);
    // Wrought iron wall bracket
    px(ctx, tx - 1, ty, 3, 5, C.ironDark);
    px(ctx, tx - 2, ty, 5, 1, C.ironMid);
    // Flickering layered flame
    px(ctx, tx - 1, ty - 3, 3, 3, C.glowWarm);
    px(ctx, tx, ty - 4, 1, 3, C.glowBright);
    dot(ctx, tx, ty - 5, C.glowCore);
    dot(ctx, tx, ty - 2, C.glowCore);
  }

  function drawGatehouse(ctx) {
    // Bastion de l'Avancée & glowing arched fortified Gatehouse (x=485..555, y=452..498)
    const gx0 = 485;
    const gx1 = 555;
    const midX = 520;
    const topY = 446;
    const botY = 499;

    // Main gatehouse block body
    px(ctx, gx0 - 1, topY - 1, gx1 - gx0 + 3, botY - topY + 2, C.ink);
    fillAshlarRect(ctx, gx0, topY, gx1 - gx0 + 1, botY - topY + 1, 0.36, 5);
    px(ctx, gx0, topY, 2, botY - topY + 1, C.litPeak);
    px(ctx, gx1 - 2, topY, 2, botY - topY + 1, C.coolDeep);

    // Twin flanking barbican drum turrets
    fillCylinder(ctx, 492, 444, 10, 56, true);
    drawMachicolationBand(ctx, 481, 504, 444, true);
    drawBattlementMerlons(ctx, 482, 503, 443, 6);
    drawConicalSlateCap(ctx, 492, 439, 9, 13, 5);

    fillCylinder(ctx, 548, 444, 10, 56, true);
    drawMachicolationBand(ctx, 537, 560, 444, true);
    drawBattlementMerlons(ctx, 538, 559, 443, 6);
    drawConicalSlateCap(ctx, 548, 439, 9, 13, 5);

    // Center battlement & machicolation crest between barbicans
    drawMachicolationBand(ctx, 502, 538, 447, true);
    drawBattlementMerlons(ctx, 503, 537, 446, 7);

    // Glowing arched stone portal (x=508..532, y=462..498)
    drawWarmHalo(ctx, midX, 482, 22, 11, C.glowAmber, C.glowMid);
    const aw = 12; // half-width
    const archSpringY = 474;
    // Recessed voussoir arch ring
    for (let dy = -aw - 3; dy <= 0; dy++) {
      for (let dx = -aw - 3; dx <= aw + 3; dx++) {
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d <= aw + 3 && d >= aw + 0.2) {
          const isKeystone = abs(dx) <= 2 && dy < -aw + 1;
          let col = isKeystone ? C.litPeak : (dx < 0 ? C.litGold : C.coolLight);
          if (d >= aw + 2.1) col = C.ink;
          dot(ctx, midX + dx, archSpringY + dy, col);
        }
      }
    }
    // Warm amber glowing interior opening
    for (let yy = archSpringY - aw; yy <= 498; yy++) {
      const dy = yy - archSpringY;
      const half = yy < archSpringY
        ? floor(Math.sqrt(max(0, aw * aw - dy * dy)))
        : aw;
      for (let dx = -half; dx <= half; dx++) {
        const edge = abs(dx) >= half - 1;
        let col;
        if (yy < 467) col = C.glowAmber;
        else if (yy < 474) col = edge ? C.glowAmber : C.glowWarm;
        else if (yy < 491) col = edge ? C.glowWarm : (abs(dx) < 6 ? C.glowCore : C.glowBright);
        else col = abs(dx) < 7 ? C.glowMid : C.glowAmber;
        dot(ctx, midX + dx, yy, col);
      }
    }
    // Raised wrought-iron portcullis grille at top of archway
    for (let pxX = midX - 9; pxX <= midX + 9; pxX += 3) {
      px(ctx, pxX, 464, 1, 13, C.ironDark);
    }
    px(ctx, midX - 10, 469, 21, 1, C.ironDark);
    px(ctx, midX - 10, 474, 21, 1, C.ironMid);

    // Cobblestone threshold lip grounding the gatehouse into Pass 1 causeway
    px(ctx, midX - 13, 497, 27, 2, C.roadMid);
    px(ctx, midX - 11, 498, 23, 1, C.glowWarm);
    px(ctx, midX - 14, 499, 29, 2, C.ink);

    // Twin wall torch sconces flanking the fortified portal
    drawTorchSconce(ctx, 504, 474);
    drawTorchSconce(ctx, 536, 474);
  }

  function drawTier1Ramparts(ctx) {
    // 1. Main battered granite curtain wall (x=430..945, y=444..502)
    px(ctx, 429, 443, 518, 60, C.ink);
    fillAshlarRect(ctx, 430, 444, 516, 56, 0.12, 5);

    // Overhanging parapet walk & machicolations
    drawMachicolationBand(ctx, 430, 945, 444);
    drawBattlementMerlons(ctx, 432, 944, 443, 7);

    // Sloped masonry weathering & dark tidal salt/moss band along footing
    for (let xx = 430; xx <= 945; xx++) {
      const mH = 4 + floor(mathHash(xx, 495) * 6);
      for (let yy = 500 - mH; yy <= 501; yy++) {
        const j = mathHash(xx, yy);
        if (yy >= 499) dot(ctx, xx, yy, C.ink);
        else if (j > 0.56) dot(ctx, xx, yy, xx < 670 ? C.mossLit : C.mossDark);
        else if (j > 0.25) dot(ctx, xx, yy, C.rockDeep);
      }
      // Crisp footing contact shadow onto tidal rock pedestal
      px(ctx, xx, 500, 1, 3 + (xx % 3 === 0 ? 1 : 0), C.voidDark);
    }

    // Arrow slits / embrasures along curtain wall spans
    const slits = [456, 470, 574, 592, 646, 666, 686, 706, 774, 796, 818, 840, 916, 932];
    for (let i = 0; i < slits.length; i++) {
      const sx = slits[i];
      px(ctx, sx, 464, 1, 12, C.ink);
      px(ctx, sx - 1, 469, 3, 1, C.ink);
      if (i % 3 === 0) dot(ctx, sx, 470, C.glowWarm);
      else dot(ctx, sx - 1, 464, sx < 680 ? C.litWarm : C.coolLight);
    }

    // Grounded boulder footing ledges wrapping lower wall edges
    for (let xx = 424; xx <= 952; xx += 6) {
      const w = 6 + floor(mathHash(xx, 501) * 5);
      const h = 3 + floor(mathHash(xx, 503) * 4);
      const topY = 502 - h;
      px(ctx, xx, topY, w, h, xx < 660 ? C.rockMid : C.rockDeep);
      px(ctx, xx, topY, max(2, w - 2), 1, xx < 650 ? C.litMid : C.coolMid);
      px(ctx, xx, 502, w, 1, C.ink);
    }

    // 2. Sculpted Cylindrical Drum Bastion #2: Tour du Roi (x=615)
    fillCylinder(ctx, 615, 440, 17, 61, true);
    drawMachicolationBand(ctx, 597, 633, 440, true);
    drawBattlementMerlons(ctx, 598, 632, 439, 7);
    drawConicalSlateCap(ctx, 615, 435, 16, 20, 7);
    // Arrow slits & subtle warm watch lamp inside Tour du Roi
    px(ctx, 608, 462, 1, 10, C.ink);
    dot(ctx, 608, 466, C.glowMid);
    px(ctx, 622, 462, 1, 10, C.ink);
    drawLancetWindow(ctx, 613, 452, 4, 9, 0.72);

    // 3. Sculpted Cylindrical Drum Bastion #3: Tour de l'Arcade (x=745)
    fillCylinder(ctx, 745, 436, 18, 65, true);
    drawMachicolationBand(ctx, 726, 764, 436, false);
    drawBattlementMerlons(ctx, 727, 763, 435, 7);
    // Stone watch lantern slit windows
    drawLancetWindow(ctx, 738, 450, 4, 10, 0.55);
    drawLancetWindow(ctx, 749, 450, 4, 10, 0.35);
    px(ctx, 745, 470, 1, 12, C.ink);
    dot(ctx, 745, 475, C.glowWarm);

    // 4. Sculpted Cylindrical Drum Bastion #4: Tour Gabriel (x=885)
    fillCylinder(ctx, 885, 438, 20, 63, true);
    drawMachicolationBand(ctx, 864, 906, 438, false);
    drawBattlementMerlons(ctx, 865, 905, 437, 7);
    drawConicalSlateCap(ctx, 885, 433, 18, 19, 6);
    drawLancetWindow(ctx, 876, 454, 4, 9, 0.45);
    px(ctx, 892, 464, 1, 12, C.ink);
    px(ctx, 884, 470, 1, 10, C.ink);

    // 5. Bastion de l'Avancée & Fortified Gatehouse (x=485..555, y=452..498)
    drawGatehouse(ctx);

    // 6. Grounded Normandy granite shore boulders & wet mossy footing under
    //    the rightmost rampart corner (x=895..955, y=494..512)
    const eastBoulders = [
      [900, 502, 11, 7],
      [914, 501, 14, 8],
      [929, 499, 13, 9],
      [942, 503, 10, 7],
      [949, 506, 7, 5],
      [920, 507, 15, 5],
      [936, 507, 12, 4]
    ];
    for (let i = 0; i < eastBoulders.length; i++) {
      const b = eastBoulders[i];
      const bx = b[0];
      const by = b[1];
      const rx = b[2];
      const ry = b[3];
      for (let dy = -ry; dy <= ry; dy++) {
        for (let dx = -rx; dx <= rx; dx++) {
          const nx = dx / max(1, rx);
          const ny = dy / max(1, ry);
          const wob = (mathHash(bx + dx, by + dy * 2) - 0.5) * 0.28;
          const d2 = nx * nx + ny * ny + wob;
          if (d2 > 1.0) continue;
          const xx = bx + dx;
          const yy = by + dy;
          if (yy < 494 || yy > 512) continue;
          let col;
          if (d2 > 0.82 && ny > 0.0) {
            col = C.ink;
          } else if (ny < -0.45 && nx < 0.15) {
            col = C.coolLight;
          } else if (ny > 0.32 && mathHash(xx, yy) > 0.42) {
            col = C.mossDark;
          } else if (ny > 0.5) {
            col = C.voidDark;
          } else {
            col = (nx < -0.2) ? C.rockMid : (nx < 0.35 ? C.rockDark : C.rockDeep);
          }
          dot(ctx, xx, yy, col);
        }
      }
    }
    // Wet mossy tide-line speckles & grounding contact shadow across x=895..955
    for (let xx = 895; xx <= 955; xx++) {
      const h = mathHash(xx, 509);
      if (h > 0.35) dot(ctx, xx, 508 + (h > 0.7 ? 1 : 0), C.voidDark);
      if (h > 0.62 && xx < 948) dot(ctx, xx, 500 + floor(h * 5), C.mossLit);
    }
  }

  /* ------------------------------------------------------------------------
     Final Polish Pass: Sunset Rim Glints & Edge Grounding
     ------------------------------------------------------------------------ */

  function drawSunsetPolishPass(ctx) {
    // Crisp golden sunset specular ticks along the upper-left Gothic silhouettes
    const rimPoints = [
      [682, 54], [678, 72], [674, 92], [671, 112],
      [655, 110], [654, 134], [654, 158],
      [586, 206], [616, 206], [524, 232],
      [486, 360], [512, 352], [462, 396],
      [482, 444], [598, 440]
    ];
    for (let i = 0; i < rimPoints.length; i++) {
      const rp = rimPoints[i];
      dot(ctx, rp[0], rp[1], C.litPeak);
      dot(ctx, rp[0], rp[1] + 1, C.litGold);
    }

    // Subtle cool twilight bounce ticks tucked into far-right rock footing
    for (let xx = 855; xx <= 944; xx += 4) {
      if (mathHash(xx, 504) > 0.45) {
        dot(ctx, xx, 502, C.coolDeep);
      }
    }
  }

  /* ------------------------------------------------------------------------
     Pass 2 Entry Point
     ------------------------------------------------------------------------ */

  function renderPass2(ctx /*, mask, cfg */) {
    if (!ctx) return;

    // 0. Rocky granite core backing filling behind clustered architecture
    drawGraniteCore(ctx);

    // 1. Tier 4 — Gothic Abbey Church, rose window, flying buttresses,
    //    needle spire (x=688, y=34..130) & golden Archangel Michael (x=688, y=16..34)
    drawTier4AbbeyChurch(ctx);

    // 2. Tier 3 — Monumental La Merveille & vertical buttresses (y=198..338)
    drawTier3LaMerveille(ctx);

    // 3. Tier 2 — Cascading medieval abbey village along Grande Rue (y=325..442)
    drawTier2Village(ctx);

    // 4. Tier 1 — Fortified ramparts, 4 cylindrical drum bastions & Gatehouse (y=432..502)
    drawTier1Ramparts(ctx);

    // 5. Final sunset apricot-gold rim glints & tidal footing grounding
    drawSunsetPolishPass(ctx);
  }

  PC.MontSaintMichelPasses.pass2 = renderPass2;
})(window);
