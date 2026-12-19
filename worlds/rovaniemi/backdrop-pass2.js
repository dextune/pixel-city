/* ==========================================================================
   World Pack: Rovaniemi, Finland — backdrop-pass2.js
   Lapland Architecture Pass (1280x720, Santa Claus Village & Aurora Night)
   - Staggered 3/4 hero landmarks from back to front:
     1. IGLOO VILLAGE (3 geodesic glass igloos) & Frost-Cyan ICE BAR
     2. ROOSEVELT COTTAGE (1950 Lapland round-log cabin)
     3. SANTA OFFICE (iconic towering A-frame spire, Arctic clock, star finial)
     4. SAMI KOTA (octagonal hearth hall w/ antlers) & SALMON smokehouse
     5. SANTA POST (2-story log Post Office) & Elf Toy Workshop wing
     6. HUSKY PARK (Falu-red Finnish barn, white X-mullions, paddock)
   - Pure integer pixel fills using hex palette tokens only.
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  PC.RovaniemiPasses = PC.RovaniemiPasses || {};

  const hash = PC.MathUtils.hash2D;
  const round = Math.round;

  // Shared Arctic night palette tokens for crisp, cohesive 16-bit architecture
  const C = {
    ink: '#0d1524',
    shadow: '#162848',
    snowDeep: '#7d9bc2',
    snowMid: '#b8d1eb',
    snowLit: '#e3f0fa',
    snowRim: '#f6fcff',
    iceDark: '#1c4d6b',
    iceDeep: '#2a6d8f',
    iceMid: '#48a8cc',
    iceLit: '#6ed4f0',
    iceRim: '#c8f4ff',
    logDark: '#3b2419',
    logShade: '#573624',
    logMid: '#784c31',
    logLit: '#9a6643',
    logEnd: '#b68156',
    darkWood: '#231614',
    darkTimber: '#2f1e1a',
    darkTimberLit: '#482e25',
    stoneDark: '#343c4d',
    stoneMid: '#556075',
    stoneLit: '#7d8a9f',
    amberDeep: '#9e4d18',
    amberMid: '#d97f26',
    amberWarm: '#ffba4d',
    amberLit: '#ffd87a',
    amberCore: '#ffeaa8',
    goldDark: '#8c621c',
    goldMid: '#d4a138',
    goldLit: '#ffe07d',
    faluDark: '#4f1616',
    faluShade: '#661d1c',
    faluMid: '#8f2c2b',
    faluLit: '#ad3e3c',
    redFestive: '#b8252a',
    redLit: '#e04242',
    pineDark: '#122922',
    pineMid: '#1f4a39',
    pineLit: '#327054',
    whiteTrim: '#eef3f7',
    whiteShade: '#bcc9d6',
    roofSlate: '#262f42',
    roofSlateLit: '#3a465e'
  };

  /* ------------------------------------------------------------------------
     Shared Architectural Primitives (Reusable, Anti-Flat 3/4 Geometry)
     ------------------------------------------------------------------------ */

  function drawGroundShadow(g, x, y, w, h, slant) {
    const { ctx, poly } = g;
    ctx.globalAlpha = 0.28;
    poly([
      [x, y],
      [x + w, y],
      [x + w + slant, y + h],
      [x + slant * 0.5, y + h]
    ], C.shadow);
    ctx.globalAlpha = 1;
  }

  function drawOvalShadow(g, cx, cy, rx, ry) {
    const { ctx, oval } = g;
    ctx.globalAlpha = 0.28;
    oval(cx, cy, rx, ry, C.shadow);
    ctx.globalAlpha = 1;
  }

  function drawLogWall(g, x, y, w, h, logH, cMid, cLit, cDark, cEnd, leftNotch, rightNotch) {
    const { rect, ink } = g;
    rect(x - 1, y, w + 2, h + 1, ink);
    rect(x, y, w, h, cMid);
    const rows = Math.max(1, Math.floor(h / logH));
    for (let i = 0; i < rows; i++) {
      const ly = y + i * logH;
      rect(x, ly, w, 1, cLit);
      if (i > 0) rect(x, ly - 1, w, 1, cDark);
      // Subtle timber grain speckle
      if (hash(x + i * 7, ly) > 0.45) {
        const gx = x + 4 + Math.floor(hash(ly, i + 3) * Math.max(1, w - 12));
        rect(gx, ly + 2, 4, 1, cDark);
      }
      // Alternating notched protruding corner log ends
      const protrude = (i & 1) === 0 ? 3 : 2;
      if (leftNotch) {
        rect(x - protrude - 1, ly, protrude + 1, logH, ink);
        rect(x - protrude, ly + 1, protrude, Math.max(1, logH - 2), (i & 1) === 0 ? cEnd : cLit);
        rect(x - protrude + 1, ly + 2, 1, 1, cDark);
      }
      if (rightNotch) {
        rect(x + w, ly, protrude + 1, logH, ink);
        rect(x + w, ly + 1, protrude, Math.max(1, logH - 2), (i & 1) === 0 ? cEnd : cLit);
      }
    }
  }

  // True angled 3/4 receding shaded return wall (optional flush top so no corner fins stick up)
  function drawSideReturn34(g, x, y, h, depthX, liftY, col, lineCol, logH, topFlush, winCount) {
    const { poly, line, rect, ink } = g;
    const topY = topFlush ? y + 2 : y - liftY;
    const botY = y + h - liftY;
    poly([
      [x, y],
      [x + depthX, topY],
      [x + depthX, botY],
      [x, y + h]
    ], col, ink);

    if (logH > 0) {
      for (let ly = y + logH; ly < y + h; ly += logH) {
        const t = (ly - y) / Math.max(1, h);
        const ry = round(topY + (botY - topY) * t);
        if (ry > topY + 1 && ry < botY) {
          line(x + 1, ly, x + depthX - 1, ry, lineCol, 1);
        }
      }
    }

    if (winCount > 0) {
      const step = Math.floor(h / (winCount + 1));
      const wx = x + Math.max(3, (depthX >> 1) - 2);
      const liftMid = liftY >> 1;
      for (let i = 1; i <= winCount; i++) {
        const wy = y + i * step - 5 - liftMid;
        if (wy > topY + 4 && wy + 10 < botY - 2) {
          rect(wx - 1, wy - 1, 6, 11, ink);
          rect(wx, wy, 4, 9, C.amberMid);
          rect(wx + 1, wy + 1, 2, 7, C.amberLit);
          rect(wx, wy + 4, 4, 1, C.darkWood);
        }
      }
    }
  }

  function drawFoundation(g, x, y, w, h) {
    const { rect, ink } = g;
    rect(x - 1, y, w + 2, h + 1, ink);
    rect(x, y, w, h, C.stoneDark);
    for (let sx = x; sx < x + w; sx += 7) {
      const sw = Math.min(6, x + w - sx);
      rect(sx, y + 1, sw, h - 2, (hash(sx, y) > 0.45) ? C.stoneMid : C.stoneLit);
      rect(sx, y + 1, sw, 1, C.snowDeep);
    }
  }

  function drawAmberWindow(g, x, y, w, h, cols, rows, frameCol, sillSnow) {
    const { rect, ink } = g;
    rect(x - 1, y - 1, w + 2, h + 2, ink);
    rect(x, y, w, h, frameCol || C.darkWood);
    const ix = x + 1, iy = y + 1, iw = w - 2, ih = h - 2;
    if (iw <= 0 || ih <= 0) return;
    // Tiered warm amber glow inside glass (pure integer pixel fills)
    rect(ix, iy, iw, ih, C.amberMid);
    rect(ix, iy, iw, Math.max(1, round(ih * 0.65)), C.amberWarm);
    rect(ix + 1, iy + 1, Math.max(1, iw - 2), Math.max(1, round(ih * 0.48)), C.amberLit);
    if (iw >= 5 && ih >= 5) {
      rect(ix + 1, iy + 1, Math.max(1, iw >> 1), Math.max(1, ih >> 2), C.amberCore);
    }
    // Dark muntin bars
    for (let c = 1; c < cols; c++) {
      rect(ix + round(iw * c / cols), iy, 1, ih, frameCol || C.darkWood);
    }
    for (let r = 1; r < rows; r++) {
      rect(ix, iy + round(ih * r / rows), iw, 1, frameCol || C.darkWood);
    }
    // Soft upper window lintel
    rect(x - 1, y - 2, w + 2, 1, ink);
    if (sillSnow) {
      rect(x - 1, y + h, w + 2, 3, ink);
      rect(x - 1, y + h, w + 2, 2, C.snowLit);
      rect(x, y + h, w, 1, C.snowRim);
    }
  }

  function drawArchedWindow(g, cx, baseY, w, h, frameCol, sillSnow) {
    const { rect, ink } = g;
    const hw = w >> 1;
    const r = hw;
    for (let dx = -r; dx <= r; dx++) {
      const dy = round(Math.sqrt(Math.max(0, r * r - dx * dx)));
      const top = baseY - h + r - dy;
      rect(cx + dx, top - 1, 1, baseY - top + 2, ink);
      if (Math.abs(dx) < r) {
        rect(cx + dx, top, 1, baseY - top, frameCol || C.darkWood);
        if (Math.abs(dx) < r - 1) {
          rect(cx + dx, top + 1, 1, baseY - top - 2, C.amberWarm);
          if (Math.abs(dx) < r - 2) {
            rect(cx + dx, top + 2, 1, Math.max(1, round((baseY - top) * 0.5)), C.amberLit);
          }
        }
      }
    }
    // Cross muntins
    rect(cx, baseY - h + 2, 1, h - 3, frameCol || C.darkWood);
    rect(cx - r + 1, baseY - (h >> 1), w - 2, 1, frameCol || C.darkWood);
    if (sillSnow) {
      rect(cx - hw - 1, baseY, w + 2, 2, C.snowLit);
      rect(cx - hw, baseY, w, 1, C.snowRim);
    }
  }

  function drawIcicles(g, x0, y0, x1, y1, seed) {
    const { rect } = g;
    const dist = Math.max(1, Math.abs(x1 - x0));
    const step = 6;
    const n = Math.floor(dist / step);
    for (let i = 1; i < n; i++) {
      const t = i / n;
      const ix = round(x0 + (x1 - x0) * t);
      const iy = round(y0 + (y1 - y0) * t);
      const h = hash(seed + i * 3, iy) > 0.55 ? 4 : 2;
      rect(ix, iy, 1, h, C.iceRim);
      if (h >= 3) rect(ix, iy + 1, 1, h - 2, C.iceLit);
    }
  }

  function drawSnowEaveDrift(g, x0, y0, x1, y1, thickness, seed, withIcicles) {
    const { line, rect, oval } = g;
    // Shadow belly
    line(x0, y0 + 2, x1, y1 + 2, C.snowDeep, thickness);
    // Midtone snow body
    line(x0, y0, x1, y1, C.snowMid, thickness);
    // Lit upper crust
    line(x0, y0 - 1, x1, y1 - 1, C.snowLit, Math.max(1, thickness - 1));
    line(x0, y0 - 2, x1, y1 - 2, C.snowRim, 1);
    // Pillowy scalloped edge puffs
    const len = Math.max(1, Math.hypot(x1 - x0, y1 - y0));
    const count = Math.max(2, Math.floor(len / 9));
    for (let i = 0; i <= count; i++) {
      const t = i / count;
      const px = round(x0 + (x1 - x0) * t);
      const py = round(y0 + (y1 - y0) * t);
      const r = 2 + (hash(seed + i, py) > 0.55 ? 1 : 0);
      oval(px, py + 1, r, Math.max(1, r - 1), C.snowMid);
      rect(px - 1, py - 1, 2, 1, C.snowRim);
    }
    if (withIcicles) {
      drawIcicles(g, x0, y0 + thickness + 1, x1, y1 + thickness + 1, seed + 17);
    }
  }

  function drawStoneChimney(g, x, y, w, h, emberGlow) {
    const { rect, oval, ink } = g;
    rect(x - 1, y, w + 2, h + 1, ink);
    rect(x, y, w, h, C.stoneDark);
    for (let ry = y + 2; ry < y + h - 1; ry += 4) {
      const off = ((ry >> 2) & 1) ? 2 : 0;
      for (let rx = x + off; rx < x + w; rx += 5) {
        const sw = Math.min(4, x + w - rx);
        rect(rx, ry, sw, 3, (hash(rx, ry) > 0.5) ? C.stoneMid : C.stoneLit);
      }
    }
    // Cap + snow cushion
    rect(x - 2, y - 2, w + 4, 3, ink);
    rect(x - 1, y - 1, w + 2, 2, C.stoneLit);
    oval(x + (w >> 1), y - 2, (w >> 1) + 2, 2, C.snowLit);
    rect(x, y - 4, w - 1, 1, C.snowRim);
    if (emberGlow) {
      rect(x + 2, y - 1, Math.max(2, w - 4), 1, C.amberWarm);
    }
  }

  function drawWreath(g, cx, cy, r) {
    const { oval, rect } = g;
    oval(cx, cy, r, r, C.pineDark);
    oval(cx, cy, r - 1, r - 1, C.pineLit);
    oval(cx, cy, Math.max(1, r - 2), Math.max(1, r - 2), C.darkWood);
    // Tiny red bow & gold berries
    rect(cx - 1, cy - r, 3, 2, C.redLit);
    rect(cx - r + 1, cy, 1, 1, C.redLit);
    rect(cx + r - 1, cy, 1, 1, C.goldLit);
  }

  function drawLantern(g, cx, cy) {
    const { rect, ink } = g;
    rect(cx, cy - 2, 1, 2, ink);
    rect(cx - 2, cy, 5, 1, C.goldDark);
    rect(cx - 2, cy + 1, 5, 5, ink);
    rect(cx - 1, cy + 1, 3, 4, C.amberWarm);
    rect(cx, cy + 2, 1, 2, C.amberCore);
    rect(cx - 2, cy + 5, 5, 1, C.goldDark);
  }

  function drawGarland(g, x0, y0, x1, y1, sag, bulbs) {
    const { rect } = g;
    const steps = Math.max(8, Math.abs(x1 - x0));
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const gx = round(x0 + (x1 - x0) * t);
      const gy = round(y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * sag);
      rect(gx, gy, 2, 2, C.pineDark);
      if ((i & 1) === 0) rect(gx, gy, 1, 1, C.pineLit);
      if (bulbs && i > 1 && i < steps - 1 && i % 6 === 0) {
        const bcol = ((i / 6) % 3 === 0) ? C.redLit : ((i / 6) % 3 === 1) ? C.goldLit : C.amberCore;
        rect(gx, gy + 1, 2, 2, bcol);
      }
    }
  }

  function drawFasciaSign(g, cx, y, text, bg, fg, trim) {
    const { rect, ink } = g;
    const tw = PC.PixelFont.measureWidth(text, 1, 1);
    const w = tw + 6;
    const h = 10;
    const left = round(cx - w / 2);
    rect(left - 1, y - 1, w + 2, h + 2, ink);
    rect(left, y, w, h, trim || C.goldDark);
    rect(left + 1, y + 1, w - 2, h - 2, bg);
    PC.PixelFont.drawText(g.ctx, text, round(cx), y + 2, { color: fg, scale: 1, align: 'center' });
  }

  /* ------------------------------------------------------------------------
     1. IGLOO VILLAGE (3 Geodesic Glass Igloos) & Frost-Cyan ICE BAR
        Bounds: x = 246..468, base y = 408
     ------------------------------------------------------------------------ */

  function drawGeodesicIgloo(g, cx, baseY, rx, ry, seed, entranceDir) {
    const { rect, oval, line, poly, ink } = g;
    const ironCol = '#241d20';
    drawOvalShadow(g, cx + 6, baseY + 2, rx + 8, 6);

    // Warm translucent amber-to-gold layered glowing glass dome
    for (let dy = 0; dy <= ry; dy++) {
      const t = dy / ry;
      const span = round(rx * Math.sqrt(Math.max(0, 1 - t * t)));
      if (span <= 0) continue;
      const sy = baseY - dy;
      rect(cx - span - 1, sy, span * 2 + 2, 1, ink);
      // Outer glass shell rim + deep warm interior falloff
      let fill = '#5e2c14';
      if (t < 0.18) fill = '#4d2210';
      else if (t < 0.36) fill = '#9c481a';
      else if (t < 0.56) fill = '#d47324';
      else if (t < 0.78) fill = '#b86228';
      else fill = '#633824';
      rect(cx - span, sy, span * 2, 1, fill);

      // Rich layered amber -> gold -> pale-cream glowing cabin core
      const glowW1 = round(span * 0.80);
      if (t > 0.08 && t < 0.76 && glowW1 > 2) {
        rect(cx - glowW1, sy, glowW1 * 2, 1, t < 0.45 ? '#e0882c' : '#c9762a');
      }
      const glowW2 = round(span * 0.58);
      if (t > 0.16 && t < 0.62 && glowW2 > 2) {
        rect(cx - glowW2 + entranceDir, sy, glowW2 * 2, 1, '#ffbd52');
      }
      const glowW3 = round(span * 0.36);
      if (t > 0.24 && t < 0.48 && glowW3 > 2) {
        rect(cx - glowW3 + entranceDir, sy, glowW3 * 2, 1, '#ffe89e');
      }
      if (t > 0.30 && t < 0.40 && glowW3 > 5) {
        rect(cx - (glowW3 >> 1) + entranceDir, sy, glowW3, 1, '#fff5cc');
      }

      // Moonlit cyan-white curved glass reflection streaks on upper-left panes
      if (t > 0.36 && t < 0.90 && span > 6) {
        const reflW = Math.max(2, round(span * 0.24));
        rect(cx - span + 2, sy, reflW, 1, t > 0.58 ? '#8ce0f5' : '#4fa8c9');
        if (t > 0.52 && t < 0.84) {
          rect(cx - span + 3, sy, Math.max(1, round(span * 0.12)), 1, t > 0.68 ? '#f2fcff' : '#c6f2ff');
        }
      }
    }

    // Interior cozy low bed silhouette & warm pendant lantern glow
    rect(cx - 10, baseY - 9, 20, 4, '#471e10');
    rect(cx - 9, baseY - 10, 6, 2, '#f5d9a8');
    rect(cx + 1, baseY - ry + 5, 1, 6, ironCol);
    rect(cx, baseY - ry + 11, 3, 2, '#fff5cc');

    // Clean curved dark-iron (#241d20) geodesic ribs hugging the dome curvature
    const latLevels = [0.24, 0.50, 0.74];
    for (let i = 0; i < latLevels.length; i++) {
      const lt = latLevels[i];
      const lSpan = round(rx * Math.sqrt(1 - lt * lt));
      const baseLy = baseY - round(ry * lt);
      // Slight gentle downward bow toward front center for true 3D spherical feel
      const bow = 3 + i;
      for (let dx = -lSpan; dx <= lSpan; dx++) {
        const nx = dx / Math.max(1, lSpan);
        const py = baseLy + round((1 - nx * nx) * bow);
        rect(cx + dx, py, 1, 1, ironCol);
      }
    }
    const lonFactors = [-0.62, 0.0, 0.62];
    for (let i = 0; i < lonFactors.length; i++) {
      const f = lonFactors[i];
      for (let s = 0; s <= ry; s++) {
        const t = s / ry;
        const arcX = round(rx * f * Math.sqrt(Math.max(0, 1 - t * t)));
        const py = baseY - s;
        rect(cx + arcX, py, 1, 1, ironCol);
      }
    }
    // Crisp apex ring cap
    oval(cx, baseY - ry + 2, 4, 2, ironCol);
    rect(cx - 2, baseY - ry + 1, 4, 1, '#9be4f7');

    // Grounded thick snow berm collar hugging the dome base
    oval(cx, baseY + 1, rx + 5, 5, C.snowDeep);
    for (let i = -4; i <= 4; i++) {
      const ox = cx + round(i * rx * 0.22);
      const orx = round(rx * 0.22) + (hash(seed + i, baseY) > 0.5 ? 2 : 0);
      oval(ox, baseY - 1, orx, 4, C.snowMid);
      oval(ox - 1, baseY - 2, Math.max(2, orx - 2), 2, C.snowLit);
      if (i <= 0) rect(ox - 2, baseY - 3, Math.max(2, orx - 2), 1, C.snowRim);
    }

    // Clearly sculpted snow-covered arched entry tunnel
    const ex = cx + entranceDir * round(rx * 0.44);
    const ew = 18, eh = 15;
    const half = ew >> 1;
    // Tunnel outer shadow side wall
    poly([
      [ex + entranceDir * half, baseY + 2],
      [ex + entranceDir * (half + 5), baseY - 1],
      [ex + entranceDir * (half + 5), baseY - eh + 3],
      [ex + entranceDir * half, baseY - eh + 5]
    ], C.snowDeep, ink);
    // Main arched snow tunnel body
    poly([
      [ex - half, baseY + 2],
      [ex - half, baseY - eh + 5],
      [ex - 3, baseY - eh],
      [ex + 3, baseY - eh],
      [ex + half, baseY - eh + 5],
      [ex + half, baseY + 2]
    ], C.snowMid, ink);
    // Pillowy bright snow arch roof ridge
    oval(ex, baseY - eh + 4, half + 1, 4, C.snowLit);
    rect(ex - 4, baseY - eh, 8, 1, C.snowRim);
    // Recessed dark arch doorway + warm amber glow spilling onto threshold
    rect(ex - 5, baseY - eh + 6, 10, eh - 4, ink);
    rect(ex - 4, baseY - eh + 7, 8, eh - 5, '#6e3014');
    rect(ex - 3, baseY - eh + 8, 6, eh - 6, C.amberWarm);
    rect(ex - 2, baseY - eh + 9, 4, eh - 7, C.amberCore);
    // Warm golden glow spilled on snow threshold
    rect(ex - 5, baseY + 2, 10, 2, C.amberLit);
    rect(ex - 3, baseY + 2, 6, 1, C.amberCore);
    // Tiny curved snow drift framing tunnel base
    oval(ex - half - 1, baseY + 1, 4, 2, C.snowLit);
    oval(ex + half + 1, baseY + 1, 4, 2, C.snowMid);
  }

  function drawIceBarPavilion(g) {
    const { rect, poly, oval, line, ink } = g;
    const x = 386, y = 372, w = 64, h = 36;
    const baseY = y + h;
    drawGroundShadow(g, x, baseY - 1, w + 14, 7, 10);

    // Angled 3/4 shaded ice side return wall (14px deep)
    poly([
      [x + w, y],
      [x + w + 14, y - 8],
      [x + w + 14, baseY - 8],
      [x + w, baseY]
    ], C.iceDark, ink);
    // Ice-block horizontal mortar lines on shaded flank
    for (let ry = y + 8; ry < baseY; ry += 8) {
      line(x + w + 1, ry, x + w + 13, ry - 8, C.iceDeep, 1);
    }
    rect(x + w + 4, y + 8, 5, 7, C.iceMid);
    rect(x + w + 5, y + 9, 2, 5, C.iceLit);

    // Main translucent frost-cyan ice-block front facade
    rect(x - 1, y, w + 2, h + 1, ink);
    rect(x, y, w, h, C.iceDeep);
    for (let row = 0; row < 4; row++) {
      const by = y + row * 9;
      const off = (row & 1) ? 5 : 0;
      for (let bx = x - off; bx < x + w; bx += 11) {
        const sx = Math.max(x, bx);
        const ex = Math.min(x + w, bx + 10);
        if (ex - sx <= 1) continue;
        const bcol = (hash(sx, by) > 0.52) ? C.iceMid : C.iceLit;
        rect(sx, by + 1, ex - sx, 7, bcol);
        rect(sx, by + 1, ex - sx, 1, C.iceRim);
      }
    }

    // Sculpted ice-arch doorway revealing warm glowing amber bar counter inside
    const acx = x + (w >> 1);
    const aw = 26, ah = 24;
    const ar = aw >> 1;
    for (let dx = -ar; dx <= ar; dx++) {
      const dy = round(Math.sqrt(Math.max(0, ar * ar - dx * dx)));
      const top = baseY - ah + ar - dy;
      rect(acx + dx, top - 1, 1, baseY - top + 2, ink);
      if (Math.abs(dx) < ar) {
        rect(acx + dx, top, 1, baseY - top, C.iceLit);
        if (Math.abs(dx) < ar - 2) {
          rect(acx + dx, top + 2, 1, baseY - top - 2, '#3a2216');
        }
      }
    }
    // Glowing amber bar counter & glasses inside ice arch
    rect(acx - 9, baseY - 12, 18, 5, C.amberMid);
    rect(acx - 8, baseY - 11, 16, 3, C.amberLit);
    rect(acx - 10, baseY - 7, 20, 7, C.iceDeep);
    rect(acx - 9, baseY - 6, 18, 2, C.iceLit);
    // Tiny glowing bottles / hanging bulb
    rect(acx - 5, baseY - 16, 2, 4, C.amberCore);
    rect(acx + 2, baseY - 15, 2, 3, C.iceRim);
    rect(acx - 1, baseY - 21, 2, 2, C.amberCore);

    // Side frosted ice windows
    drawAmberWindow(g, x + 5, y + 15, 10, 11, 1, 2, C.iceDark, true);
    drawAmberWindow(g, x + w - 15, y + 15, 10, 11, 1, 2, C.iceDark, true);

    // Thick sculpted snow & ice roof cap
    poly([
      [x - 4, y + 2],
      [x + 6, y - 9],
      [x + w + 8, y - 15],
      [x + w + 16, y - 7],
      [x + w + 2, y + 2]
    ], C.snowMid, ink);
    drawSnowEaveDrift(g, x - 3, y + 1, x + w + 2, y + 1, 3, 211, true);
    drawSnowEaveDrift(g, x + 6, y - 9, x + w + 6, y - 14, 2, 219, false);
    oval(acx, y - 3, 18, 4, C.snowLit);

    // Crisp ICE BAR fascia sign
    drawFasciaSign(g, acx, y + 1, 'ICE BAR', C.iceDark, C.iceRim, C.iceLit);
  }

  function drawIglooVillage(g) {
    // Back-to-front ordering of 3 geodesic glass igloos
    drawGeodesicIgloo(g, 278, 396, 29, 26, 31, 1);
    drawGeodesicIgloo(g, 360, 400, 24, 22, 47, -1);
    drawGeodesicIgloo(g, 318, 410, 34, 30, 59, 1);
    drawIceBarPavilion(g);
  }

  /* ------------------------------------------------------------------------
     2. ROOSEVELT COTTAGE (Historic 1950 Lapland Log Cabin)
        Bounds: x = 786..880, base y = 412
     ------------------------------------------------------------------------ */

  function drawRooseveltCottage(g) {
    const { rect, poly, line, ink } = g;
    const x = 790, w = 72, wallTop = 374, baseY = 412, h = baseY - wallTop;
    drawGroundShadow(g, x - 2, baseY - 1, w + 20, 7, 10);

    // River-rock chimney rising behind left roof slope
    drawStoneChimney(g, x + 6, 324, 11, 40, true);

    // Angled 3/4 shaded side return wall (16px deep, flush top under sloped eave)
    drawSideReturn34(g, x + w, wallTop, h, 16, 10, C.logDark, C.darkWood, 5, true, 1);

    // Stone plinth foundation
    drawFoundation(g, x, baseY - 5, w, 5);

    // Aged Finnish pine round-log front wall
    drawLogWall(g, x, wallTop, w, h - 5, 5, C.logMid, C.logLit, C.logDark, C.logEnd, true, false);

    // Steep snow-laden gable roof with shaded rear flank
    const peakX = x + (w >> 1);
    const peakY = 336;
    poly([
      [peakX, peakY],
      [x + w + 18, wallTop - 9],
      [x + w + 2, wallTop + 2],
      [x + w - 2, wallTop + 2]
    ], C.snowDeep, ink);
    poly([
      [x - 6, wallTop + 3],
      [peakX, peakY],
      [x + w + 5, wallTop + 3]
    ], C.snowMid, ink);
    // Warm timber gable triangle inset
    poly([
      [x + 7, wallTop + 1],
      [peakX, peakY + 12],
      [x + w - 7, wallTop + 1]
    ], C.logShade, ink);
    drawLogWall(g, x + 18, peakY + 21, w - 36, 16, 4, C.logMid, C.logLit, C.logDark, C.logEnd, false, false);
    // Thick overhanging pillowy snow slopes + tiny icicles
    drawSnowEaveDrift(g, x - 6, wallTop + 2, peakX, peakY, 3, 301, true);
    drawSnowEaveDrift(g, peakX, peakY, x + w + 5, wallTop + 2, 3, 307, true);
    drawSnowEaveDrift(g, x - 5, wallTop + 3, x + w + 4, wallTop + 3, 2, 311, false);
    line(peakX, peakY - 1, x + w + 16, wallTop - 10, C.snowRim, 2);

    // Cozy upper gable attic window
    drawAmberWindow(g, peakX - 6, peakY + 18, 12, 10, 2, 1, C.darkWood, true);

    // Front arched heavy wooden door with porch overhang & warm lantern
    const dx = peakX;
    rect(dx - 9, baseY - 22, 18, 22, ink);
    rect(dx - 8, baseY - 21, 16, 21, C.logDark);
    rect(dx - 6, baseY - 19, 12, 19, '#5e2b1d');
    rect(dx - 5, baseY - 18, 10, 18, '#7a3a26');
    rect(dx + 2, baseY - 11, 2, 2, C.goldLit);
    drawWreath(g, dx, baseY - 14, 3);
    // Porch bracket canopy & snow
    rect(dx - 11, baseY - 24, 22, 3, C.darkWood);
    rect(dx - 11, baseY - 26, 22, 2, C.snowLit);
    drawLantern(g, dx + 10, baseY - 20);

    // Flanking warm multi-pane amber windows
    drawAmberWindow(g, x + 8, wallTop + 14, 15, 13, 2, 2, C.darkWood, true);
    drawAmberWindow(g, x + w - 23, wallTop + 14, 15, 13, 2, 2, C.darkWood, true);

    // Crisp ROOSEVELT wood plaque
    drawFasciaSign(g, peakX, wallTop - 1, 'ROOSEVELT', C.darkWood, C.goldLit, C.logEnd);
  }

  /* ------------------------------------------------------------------------
     3. SANTA OFFICE (Main Iconic Centerpiece!)
        Bounds: x = 486..776, spire top y = 178, base y = 420
     ------------------------------------------------------------------------ */

  function drawPolarStarFinial(g, cx, cy) {
    const { rect, line } = g;
    // Brass pedestal pole
    rect(cx, cy + 2, 1, 10, C.goldDark);
    rect(cx - 2, cy + 9, 5, 2, C.goldMid);
    // 8-point gilded Polar Star
    line(cx, cy - 6, cx, cy + 6, C.goldLit, 1);
    line(cx - 6, cy, cx + 6, cy, C.goldLit, 1);
    line(cx - 4, cy - 4, cx + 4, cy + 4, C.goldMid, 1);
    line(cx - 4, cy + 4, cx + 4, cy - 4, C.goldMid, 1);
    rect(cx - 1, cy - 1, 3, 3, C.amberCore);
    rect(cx, cy, 1, 1, C.snowRim);
  }

  function drawArcticClockDial(g, cx, cy, r) {
    const { oval, line, rect, ink } = g;
    oval(cx, cy, r + 2, r + 2, ink);
    oval(cx, cy, r + 1, r + 1, C.goldDark);
    oval(cx, cy, r, r, C.goldMid);
    oval(cx, cy, r - 2, r - 2, C.goldLit);
    oval(cx, cy, r - 3, r - 3, '#fff4cf');
    // Subtle warm radial tick marks (12 positions)
    for (let i = 0; i < 12; i++) {
      const a = (Math.PI * 2 * i) / 12;
      const tr = r - 4;
      const tx = cx + round(Math.cos(a) * tr);
      const ty = cy + round(Math.sin(a) * tr);
      rect(tx, ty, (i % 3 === 0) ? 2 : 1, (i % 3 === 0) ? 2 : 1, C.darkWood);
    }
    // Clock hands pointing close to magical midnight (11:55)
    line(cx, cy, cx - 2, cy - r + 6, C.darkWood, 2);
    line(cx, cy, cx + 5, cy - r + 8, C.redFestive, 1);
    rect(cx - 1, cy - 1, 3, 3, C.goldDark);
    // Brass crown ring highlight
    rect(cx - 2, cy - r, 4, 1, C.amberCore);
  }

  function drawCandyCanePillar(g, x, y, h) {
    const { rect, ink } = g;
    rect(x - 1, y, 6, h, ink);
    for (let py = y; py < y + h; py += 2) {
      const red = ((py >> 1) & 1) === 0;
      rect(x, py, 4, 2, red ? C.redFestive : C.whiteTrim);
      if (red) rect(x, py, 2, 1, C.redLit);
    }
    rect(x - 1, y - 2, 6, 3, C.goldMid);
    rect(x - 1, y + h - 2, 6, 3, C.goldDark);
  }

  function drawSideWing(g, x, baseY, w, h, hasRightReturn, seed) {
    const { poly, rect, line, ink } = g;
    const topY = baseY - h;
    if (hasRightReturn) {
      drawSideReturn34(g, x + w, topY, h, 16, 10, C.logDark, C.darkWood, 5, true, 1);
    } else {
      // Soft receding left buttress shadow strip
      rect(x - 5, topY + 2, 5, h - 2, C.logDark);
      line(x - 5, topY + 2, x, topY, ink, 1);
    }

    drawFoundation(g, x, baseY - 6, w, 6);
    drawLogWall(g, x, topY, w, h - 6, 5, C.logMid, C.logLit, C.logDark, C.logEnd, !hasRightReturn, hasRightReturn);

    // Snow-draped pitched wing roof
    const ridgeY = topY - 34;
    if (hasRightReturn) {
      poly([
        [x - 4, topY + 2],
        [x + 6, ridgeY],
        [x + w + 16, ridgeY - 8],
        [x + w + 18, topY - 8],
        [x + w + 4, topY + 2]
      ], C.darkTimber, ink);
      drawSnowEaveDrift(g, x + 6, ridgeY, x + w + 14, ridgeY - 8, 3, seed, false);
      drawSnowEaveDrift(g, x - 4, topY + 1, x + w + 4, topY + 1, 3, seed + 5, true);
    } else {
      poly([
        [x - 6, topY + 2],
        [x + 2, ridgeY - 6],
        [x + w + 4, ridgeY],
        [x + w + 4, topY + 2]
      ], C.darkTimber, ink);
      drawSnowEaveDrift(g, x + 2, ridgeY - 6, x + w + 4, ridgeY, 3, seed, false);
      drawSnowEaveDrift(g, x - 6, topY + 1, x + w + 4, topY + 1, 3, seed + 5, true);
    }

    // Warm dormer window poking through snow roof
    const dcx = x + (w >> 1);
    rect(dcx - 9, topY - 22, 18, 16, ink);
    rect(dcx - 8, topY - 21, 16, 15, C.darkTimberLit);
    drawAmberWindow(g, dcx - 5, topY - 17, 10, 10, 2, 2, C.darkWood, false);
    poly([
      [dcx - 11, topY - 20],
      [dcx, topY - 30],
      [dcx + 11, topY - 20]
    ], C.snowLit, ink);
    rect(dcx - 2, topY - 29, 4, 1, C.snowRim);

    // Wing main glowing windows + festive garland
    drawAmberWindow(g, x + 12, topY + 10, 16, 18, 2, 2, C.darkWood, true);
    drawAmberWindow(g, x + w - 28, topY + 10, 16, 18, 2, 2, C.darkWood, true);
    drawGarland(g, x + 4, topY + 3, x + w - 4, topY + 3, 7, true);
  }

  function drawSantaOffice(g) {
    const { poly, rect, oval, line, ink } = g;
    const cx = 626;
    const baseY = 420;

    // Ground shadow cast toward lower-right
    drawGroundShadow(g, 488, baseY - 2, 286, 11, 14);

    // Symmetrical projecting side wings
    drawSideWing(g, 492, 414, 74, 48, false, 401);
    drawSideWing(g, 686, 414, 74, 48, true, 417);

    // Central lower main timber log hall
    const hallX = 560, hallW = 132, hallTop = 338;
    drawFoundation(g, hallX, baseY - 6, hallW, 6);
    drawLogWall(g, hallX, hallTop, hallW, baseY - hallTop - 6, 5, C.logMid, C.logLit, C.logDark, C.logEnd, true, true);

    // Towering iconic dark-timber A-frame spire rising to y=178
    const spireTopY = 186;
    const eaveLeftX = 528;
    const eaveRightX = 724;
    const eaveY = 344;

    // Rear shaded snow-crusted right roof thickness
    poly([
      [cx, spireTopY],
      [cx + 18, spireTopY + 8],
      [eaveRightX + 16, eaveY - 8],
      [eaveRightX + 2, eaveY + 2]
    ], C.snowDeep, ink);

    // Main dramatic steep A-frame triangular gable facade
    poly([
      [cx, spireTopY],
      [eaveLeftX, eaveY],
      [eaveRightX, eaveY]
    ], C.darkTimber, ink);

    // Recessed warm dark-timber vertical plank inlay inside A-frame
    poly([
      [cx, spireTopY + 22],
      [eaveLeftX + 26, eaveY - 4],
      [eaveRightX - 26, eaveY - 4]
    ], C.logDark, ink);

    // Vertical dark timber battens & bracing beams
    for (let bx = eaveLeftX + 34; bx < eaveRightX - 30; bx += 12) {
      const distRatio = Math.abs(bx - cx) / ((eaveRightX - eaveLeftX) * 0.5 - 22);
      const top = round(spireTopY + 24 + distRatio * (eaveY - spireTopY - 28));
      line(bx, top, bx, eaveY - 5, C.darkWood, 1);
    }

    // Thick pillowy snow-draped A-frame roof slopes + icicles
    drawSnowEaveDrift(g, eaveLeftX - 4, eaveY, cx, spireTopY, 5, 501, true);
    drawSnowEaveDrift(g, cx, spireTopY, eaveRightX + 4, eaveY, 5, 509, true);
    // Horizontal snow ledge along A-frame collar beam
    drawSnowEaveDrift(g, eaveLeftX + 10, eaveY - 2, eaveRightX - 10, eaveY - 2, 3, 521, false);

    // Upper loft triangle window near spire peak
    drawArchedWindow(g, cx, 232, 12, 16, C.darkWood, false);

    // Gilded 8-point Polar Star finial atop the spire (y = 170..186)
    drawPolarStarFinial(g, cx, 176);

    // Illuminated brass-rimmed Arctic clock dial centered near y = 264
    drawArcticClockDial(g, cx, 264, 16);

    // Ornate crossed timber collar beam & festoon garlands below clock
    rect(cx - 48, 290, 96, 5, C.darkTimberLit);
    rect(cx - 48, 290, 96, 1, C.logEnd);
    drawGarland(g, cx - 50, 294, cx, 304, 8, true);
    drawGarland(g, cx, 304, cx + 50, 294, 8, true);

    // Grand upper balcony arched windows flanking clock zone
    drawArchedWindow(g, cx - 34, 332, 16, 22, C.darkWood, true);
    drawArchedWindow(g, cx + 34, 332, 16, 22, C.darkWood, true);

    // Festive crimson-and-gold festoon garlands sweeping across eaves
    drawGarland(g, hallX + 2, hallTop + 8, cx - 28, hallTop + 14, 7, true);
    drawGarland(g, cx + 28, hallTop + 14, hallX + hallW - 2, hallTop + 8, 7, true);

    // Main-floor flanking arched windows
    drawArchedWindow(g, hallX + 18, baseY - 12, 18, 26, C.darkWood, true);
    drawArchedWindow(g, hallX + hallW - 18, baseY - 12, 18, 26, C.darkWood, true);

    // Grand arched wooden SANTA CLAUS portico entrance
    const px = cx - 36, pw = 72, py = 362;
    // Warm amber threshold steps spilling light onto snow
    rect(cx - 26, baseY - 3, 52, 4, C.stoneLit);
    rect(cx - 30, baseY, 60, 3, C.amberMid);
    rect(cx - 24, baseY, 48, 2, C.amberLit);

    // Portico dark recessed backing & arched oak double-doors
    rect(cx - 18, baseY - 40, 36, 37, ink);
    rect(cx - 16, baseY - 38, 32, 35, C.darkWood);
    for (let dx = -13; dx <= 13; dx++) {
      const dy = round(Math.sqrt(Math.max(0, 13 * 13 - dx * dx)));
      const dtop = baseY - 34 + 13 - dy;
      rect(cx + dx, dtop, 1, baseY - 3 - dtop, dx < 0 ? '#69311e' : '#572617');
    }
    // Center seam & warm glowing window panes in double doors
    rect(cx, baseY - 34, 1, 31, ink);
    drawAmberWindow(g, cx - 10, baseY - 27, 7, 9, 1, 1, C.darkWood, false);
    drawAmberWindow(g, cx + 3, baseY - 27, 7, 9, 1, 1, C.darkWood, false);
    rect(cx - 2, baseY - 14, 1, 2, C.goldLit);
    rect(cx + 2, baseY - 14, 1, 2, C.goldLit);

    // Giant red-and-white candy-cane pillars flanking doorway
    drawCandyCanePillar(g, cx - 24, py + 6, 48);
    drawCandyCanePillar(g, cx + 20, py + 6, 48);

    // Hanging golden brass lanterns beside pillars
    drawLantern(g, cx - 31, py + 18);
    drawLantern(g, cx + 31, py + 18);

    // Snow-capped gabled portico hood
    poly([
      [px - 4, py + 6],
      [cx, py - 14],
      [px + pw + 4, py + 6]
    ], C.darkTimber, ink);
    drawSnowEaveDrift(g, px - 4, py + 5, cx, py - 14, 4, 541, true);
    drawSnowEaveDrift(g, cx, py - 14, px + pw + 4, py + 5, 4, 547, true);
    drawWreath(g, cx, py - 2, 5);

    // Crisp SANTA CLAUS brass-rimmed fascia sign
    drawFasciaSign(g, cx, py + 6, 'SANTA CLAUS', C.redFestive, C.goldLit, C.goldMid);
  }

  /* ------------------------------------------------------------------------
     4. SAMI KOTA (Octagonal Hearth Hall w/ Antlers) & SALMON Smokehouse
        Bounds: x = 892..1072, base y = 424
     ------------------------------------------------------------------------ */

  function drawReindeerAntlers(g, cx, cy) {
    const { line, rect } = g;
    // Left antler sweep
    line(cx - 1, cy, cx - 10, cy - 8, '#cbb593', 2);
    line(cx - 5, cy - 4, cx - 6, cy - 11, '#e6d4b3', 1);
    line(cx - 9, cy - 7, cx - 14, cy - 12, '#e6d4b3', 1);
    line(cx - 10, cy - 8, cx - 15, cy - 6, '#cbb593', 1);
    // Right antler sweep
    line(cx + 1, cy, cx + 10, cy - 8, '#cbb593', 2);
    line(cx + 5, cy - 4, cx + 6, cy - 11, '#e6d4b3', 1);
    line(cx + 9, cy - 7, cx + 14, cy - 12, '#e6d4b3', 1);
    line(cx + 10, cy - 8, cx + 15, cy - 6, '#cbb593', 1);
    // Center timber mounting shield
    rect(cx - 2, cy - 2, 5, 5, C.darkWood);
    rect(cx - 1, cy - 1, 3, 3, C.goldMid);
  }

  function drawSamiKotaAndSalmon(g) {
    const { poly, rect, oval, line, ink } = g;
    // --- A. Octagonal Sami Kota ---
    const kcx = 954, baseY = 424, wallTop = 382, h = baseY - wallTop;
    drawGroundShadow(g, 896, baseY - 2, 118, 9, 12);

    // Three visible facets of authentic octagonal log hall
    // Left angled facet
    poly([
      [kcx - 48, wallTop + 5],
      [kcx - 24, wallTop],
      [kcx - 24, baseY],
      [kcx - 48, baseY - 6]
    ], C.logShade, ink);
    for (let ly = wallTop + 8; ly < baseY - 6; ly += 5) {
      line(kcx - 47, ly, kcx - 25, ly - 3, C.logDark, 1);
    }
    // Right angled 3/4 shaded facet
    poly([
      [kcx + 24, wallTop],
      [kcx + 48, wallTop + 5],
      [kcx + 48, baseY - 6],
      [kcx + 24, baseY]
    ], C.logDark, ink);
    for (let ly = wallTop + 6; ly < baseY - 6; ly += 5) {
      line(kcx + 25, ly, kcx + 47, ly + 3, C.darkWood, 1);
    }
    // Front main log facet
    drawFoundation(g, kcx - 24, baseY - 6, 48, 6);
    drawLogWall(g, kcx - 24, wallTop, 48, h - 6, 5, C.logMid, C.logLit, C.logDark, C.logEnd, true, true);

    // Steep conical snow-crusted cedar shingle roof
    const apexY = 330;
    poly([
      [kcx - 56, wallTop + 6],
      [kcx, apexY],
      [kcx + 56, wallTop + 6]
    ], '#402c22', ink);
    // Shaded right cone facet
    poly([
      [kcx, apexY],
      [kcx + 22, wallTop + 4],
      [kcx + 56, wallTop + 6]
    ], C.darkTimber, ink);
    // Pillowy snow patches & drifts curving down the cone
    drawSnowEaveDrift(g, kcx - 55, wallTop + 5, kcx, apexY, 4, 601, true);
    drawSnowEaveDrift(g, kcx, apexY, kcx + 55, wallTop + 5, 4, 607, true);
    drawSnowEaveDrift(g, kcx - 34, wallTop + 4, kcx + 34, wallTop + 4, 3, 613, false);

    // Glowing smoke cupola louver at apex emitting warm hearth firelight
    rect(kcx - 10, apexY - 8, 20, 10, ink);
    rect(kcx - 9, apexY - 7, 18, 8, C.amberDeep);
    rect(kcx - 7, apexY - 6, 14, 6, C.amberWarm);
    rect(kcx - 5, apexY - 5, 10, 4, C.amberCore);
    // Dark louver slats across fire glow
    rect(kcx - 9, apexY - 4, 18, 1, C.darkWood);
    rect(kcx - 9, apexY - 1, 18, 1, C.darkWood);
    // Snow-topped cupola cap
    poly([
      [kcx - 14, apexY - 7],
      [kcx, apexY - 16],
      [kcx + 14, apexY - 7]
    ], C.snowLit, ink);
    oval(kcx, apexY - 13, 5, 2, C.snowRim);

    // Glowing round-log side windows on angled facets
    drawAmberWindow(g, kcx - 40, wallTop + 14, 9, 11, 1, 2, C.darkWood, true);
    drawAmberWindow(g, kcx + 31, wallTop + 14, 9, 11, 1, 2, C.darkWood, true);

    // Projecting entrance gable with crossed reindeer antlers
    poly([
      [kcx - 16, wallTop + 11],
      [kcx, wallTop - 10],
      [kcx + 16, wallTop + 11]
    ], C.logShade, ink);
    drawSnowEaveDrift(g, kcx - 17, wallTop + 11, kcx, wallTop - 10, 3, 619, false);
    drawSnowEaveDrift(g, kcx, wallTop - 10, kcx + 17, wallTop + 11, 3, 623, false);
    drawReindeerAntlers(g, kcx, wallTop - 4);

    // Glowing timber entrance doorway
    rect(kcx - 10, baseY - 26, 20, 26, ink);
    rect(kcx - 9, baseY - 25, 18, 25, '#592817');
    drawAmberWindow(g, kcx - 4, baseY - 20, 8, 9, 2, 1, C.darkWood, false);
    drawLantern(g, kcx + 12, baseY - 20);
    drawFasciaSign(g, kcx, wallTop + 9, 'SAMI KOTA', C.darkTimber, C.goldLit, C.logEnd);

    // --- B. Adjoining SALMON Smokehouse (x = 1014..1070) ---
    const sx = 1014, sw = 42, sy = 390, sBase = 422, sh = sBase - sy;
    drawGroundShadow(g, sx, sBase - 1, sw + 16, 6, 8);
    drawStoneChimney(g, sx + 4, 356, 9, 34, true);
    drawSideReturn34(g, sx + sw, sy, sh, 14, 8, C.logDark, C.darkWood, 5, true, 0);
    drawFoundation(g, sx, sBase - 4, sw, 4);
    drawLogWall(g, sx, sy, sw, sh - 4, 5, '#8a4c2d', '#b0663d', C.logDark, C.logEnd, true, false);
    // Snow-draped pitched smokehouse roof with red-and-gold trim
    poly([
      [sx - 4, sy + 2],
      [sx + (sw >> 1), sy - 20],
      [sx + sw + 14, sy - 8],
      [sx + sw + 3, sy + 2]
    ], C.redFestive, ink);
    drawSnowEaveDrift(g, sx - 4, sy + 1, sx + (sw >> 1), sy - 20, 3, 631, true);
    drawSnowEaveDrift(g, sx + (sw >> 1), sy - 20, sx + sw + 3, sy + 1, 3, 635, false);
    drawAmberWindow(g, sx + 6, sy + 12, 11, 11, 1, 2, C.darkWood, true);
    rect(sx + 22, sBase - 20, 12, 20, ink);
    rect(sx + 23, sBase - 19, 10, 19, '#5e281a');
    rect(sx + 29, sBase - 11, 2, 2, C.goldLit);
    drawFasciaSign(g, sx + (sw >> 1), sy - 1, 'SALMON', C.redFestive, C.goldLit, C.goldMid);
  }

  /* ------------------------------------------------------------------------
     5. SANTA POST (2-Story Finnish Log Post Office & Elf Workshop)
        Bounds: x = 18..226, base y = 432
     ------------------------------------------------------------------------ */

  function drawPostalHorn(g, cx, cy) {
    const { oval, rect } = g;
    oval(cx, cy, 5, 4, C.goldDark);
    oval(cx, cy, 4, 3, C.goldLit);
    oval(cx, cy, 2, 2, C.darkTimber);
    rect(cx - 7, cy - 1, 3, 2, C.goldLit);
    rect(cx + 4, cy - 2, 3, 4, C.goldMid);
  }

  function drawGiftStackWindow(g, x, y, w, h) {
    const { rect, ink } = g;
    drawAmberWindow(g, x, y, w, h, 2, 1, C.darkWood, true);
    // Tiny colorful wrapped gift silhouettes visible inside warm window glass
    const by = y + h - 7;
    rect(x + 3, by, 6, 6, C.redFestive);
    rect(x + 5, by, 2, 6, C.goldLit);
    rect(x + 11, by - 2, 7, 8, C.pineLit);
    rect(x + 14, by - 2, 1, 8, C.redLit);
    rect(x + 20, by + 1, 6, 5, C.goldMid);
    rect(x + 22, by + 1, 2, 5, C.redFestive);
    rect(x + 2, by + 5, w - 4, 1, ink);
  }

  function drawSantaPostAndWorkshop(g) {
    const { poly, rect, line, ink } = g;
    // --- A. Grand 2-Story Finnish Log Post Office (x = 20..176) ---
    const x = 22, w = 136, wallTop = 344, baseY = 432, h = baseY - wallTop;
    drawGroundShadow(g, 18, baseY - 2, 208, 10, 12);

    // Tall river-rock hearth chimney on left slope
    drawStoneChimney(g, x + 12, 294, 14, 52, true);

    // Angled 3/4 shaded side return wall (18px deep)
    drawSideReturn34(g, x + w, wallTop, h, 18, 12, C.logDark, C.darkWood, 5, true, 2);

    drawFoundation(g, x, baseY - 7, w, 7);
    drawLogWall(g, x, wallTop, w, h - 7, 5, C.logMid, C.logLit, C.logDark, C.logEnd, true, false);

    // Steep snow-capped gable roof peaking at y = 302
    const cx = x + (w >> 1);
    const peakY = 302;
    poly([
      [cx, peakY],
      [x + w + 20, wallTop - 11],
      [x + w + 3, wallTop + 2],
      [x + w - 4, wallTop + 2]
    ], C.snowDeep, ink);
    poly([
      [x - 6, wallTop + 3],
      [cx, peakY],
      [x + w + 5, wallTop + 3]
    ], C.darkTimber, ink);
    // Warm attic timber gable insert
    poly([
      [x + 18, wallTop + 1],
      [cx, peakY + 14],
      [x + w - 18, wallTop + 1]
    ], C.logShade, ink);
    drawSnowEaveDrift(g, x - 6, wallTop + 2, cx, peakY, 4, 701, true);
    drawSnowEaveDrift(g, cx, peakY, x + w + 5, wallTop + 2, 4, 709, true);
    drawSnowEaveDrift(g, x - 5, wallTop + 3, x + w + 4, wallTop + 3, 2, 717, false);
    drawAmberWindow(g, cx - 10, peakY + 19, 20, 14, 3, 2, C.darkWood, true);

    // Upper-story glowing mail-sorting arched windows & festive bunting
    drawArchedWindow(g, x + 26, wallTop + 36, 18, 22, C.darkWood, true);
    drawArchedWindow(g, cx, wallTop + 36, 20, 24, C.darkWood, true);
    drawArchedWindow(g, x + w - 26, wallTop + 36, 18, 22, C.darkWood, true);
    drawGarland(g, x + 6, wallTop + 6, x + w - 6, wallTop + 6, 8, true);

    // Hanging brass postal horn emblem on facade
    drawPostalHorn(g, cx - 44, wallTop + 46);
    drawPostalHorn(g, cx + 44, wallTop + 46);

    // Ground floor horizontal fascia trim & double arched postal doors
    rect(x - 1, wallTop + 44, w + 2, 4, C.darkWood);
    rect(x, wallTop + 45, w, 2, C.logEnd);

    // Double arched entrance doors with wreath & glowing steps
    rect(cx - 22, baseY - 3, 44, 4, C.stoneLit);
    rect(cx - 18, baseY - 36, 36, 33, ink);
    rect(cx - 16, baseY - 34, 32, 31, '#5e241b');
    drawAmberWindow(g, cx - 11, baseY - 27, 8, 12, 1, 2, C.darkWood, false);
    drawAmberWindow(g, cx + 3, baseY - 27, 8, 12, 1, 2, C.darkWood, false);
    drawWreath(g, cx, baseY - 38, 4);
    drawLantern(g, cx - 22, baseY - 28);
    drawLantern(g, cx + 22, baseY - 28);

    // Ground floor side arched mail windows
    drawArchedWindow(g, x + 24, baseY - 12, 18, 22, C.darkWood, true);
    drawArchedWindow(g, x + w - 24, baseY - 12, 18, 22, C.darkWood, true);

    // Crisp SANTA POST sign
    drawFasciaSign(g, cx, wallTop + 40, 'SANTA POST', C.redFestive, C.goldLit, C.goldMid);

    // --- B. Adjoining Elf Toy Workshop Wing (x = 166..226, base y = 430) ---
    const wx = 166, ww = 46, wy = 382, wBase = 430, wh = wBase - wy;
    drawSideReturn34(g, wx + ww, wy, wh, 12, 8, C.logDark, C.darkWood, 5, true, 0);
    drawFoundation(g, wx, wBase - 5, ww, 5);
    drawLogWall(g, wx, wy, ww, wh - 5, 5, C.logMid, C.logLit, C.logDark, C.logEnd, false, false);
    // Scalloped snow roof on workshop wing
    poly([
      [wx - 3, wy + 2],
      [wx + 18, wy - 24],
      [wx + ww + 12, wy - 10],
      [wx + ww + 2, wy + 2]
    ], C.pineDark, ink);
    drawSnowEaveDrift(g, wx - 3, wy + 1, wx + 18, wy - 24, 3, 733, true);
    drawSnowEaveDrift(g, wx + 18, wy - 24, wx + ww + 10, wy - 10, 3, 739, false);
    line(wx + ww, wy + 2, wx + ww, wBase - 5, C.redFestive, 2);
    // Showcase gift-stack glowing window
    drawGiftStackWindow(g, wx + 7, wy + 14, 31, 20);
    drawLantern(g, wx + 22, wy + 5);
  }

  /* ------------------------------------------------------------------------
     6. HUSKY PARK (Falu-Red Finnish Barn, White X-Mullions & Paddock)
        Bounds: x = 1084..1262, base y = 446
     ------------------------------------------------------------------------ */

  function drawXMullionWindow(g, x, y, w, h) {
    const { line, rect } = g;
    drawAmberWindow(g, x, y, w, h, 1, 1, C.whiteTrim, true);
    line(x + 1, y + 1, x + w - 2, y + h - 2, C.whiteTrim, 1);
    line(x + w - 2, y + 1, x + 1, y + h - 2, C.whiteTrim, 1);
    rect(x - 1, y - 1, w + 2, 1, C.whiteTrim);
  }

  function drawDoghouse(g, x, baseY) {
    const { rect, poly, ink } = g;
    drawGroundShadow(g, x, baseY - 1, 16, 4, 4);
    rect(x, baseY - 10, 14, 10, ink);
    rect(x + 1, baseY - 9, 12, 9, C.logMid);
    rect(x + 4, baseY - 7, 6, 7, ink);
    rect(x + 5, baseY - 6, 4, 6, C.amberDeep);
    poly([
      [x - 2, baseY - 9],
      [x + 7, baseY - 16],
      [x + 16, baseY - 9]
    ], C.snowLit, ink);
  }

  function drawHuskyPark(g) {
    const { poly, rect, oval, line, ink } = g;
    const x = 1096, w = 138, wallTop = 366, baseY = 442, h = baseY - wallTop;
    const retW = 20;
    const retLift = 12;
    drawGroundShadow(g, 1088, baseY - 2, 172, 11, 10);

    // Angled 3/4 shaded Falu-red side return wall (20px wide)
    drawSideReturn34(g, x + w, wallTop, h, retW, retLift, C.faluShade, C.faluDark, 0, true, 0);
    // Vertical board-and-batten lines on shaded return wall
    for (let sx = x + w + 4; sx < x + w + retW - 2; sx += 4) {
      const t = (sx - (x + w)) / retW;
      const topSy = round(wallTop + 2 - t * 2);
      const botSy = round(baseY - 7 - t * retLift);
      line(sx, topSy, sx, botSy, C.faluDark, 1);
    }
    // Crisp white belt course continuing across sloped return wall
    line(x + w, wallTop + 35, x + w + retW, wallTop + 35 - retLift, C.whiteShade, 2);
    // Crisp white corner trim board along far-right receding edge
    line(x + w + retW - 2, wallTop + 2, x + w + retW - 2, baseY - retLift - 1, C.whiteTrim, 2);
    // Overhanging snow roof eave shadow band on top of return wall
    line(x + w + 1, wallTop + 3, x + w + retW - 1, wallTop + 3 - retLift + 10, C.faluDark, 3);
    // Small glowing X-mullion side loft window on shaded return wall
    const swx = x + w + 5, swy = wallTop + 12;
    rect(swx - 1, swy - 1, 10, 12, ink);
    rect(swx, swy, 8, 10, C.whiteTrim);
    rect(swx + 1, swy + 1, 6, 8, C.amberWarm);
    rect(swx + 2, swy + 2, 4, 4, C.amberCore);
    line(swx + 1, swy + 1, swx + 6, swy + 8, C.whiteTrim, 1);
    line(swx + 6, swy + 1, swx + 1, swy + 8, C.whiteTrim, 1);
    rect(swx - 1, swy + 10, 10, 2, C.snowLit);
    // Grounded snowdrift along the right base of the return wall
    oval(x + w + 11, baseY - 6, 13, 4, C.snowMid);
    oval(x + w + 10, baseY - 8, 10, 3, C.snowLit);
    rect(x + w + 4, baseY - 10, 10, 1, C.snowRim);

    drawFoundation(g, x, baseY - 7, w, 7);

    // Main Falu-red vertical board-and-batten facade
    rect(x - 1, wallTop, w + 2, h - 6, ink);
    rect(x, wallTop, w, h - 7, C.faluMid);
    for (let bx = x + 4; bx < x + w; bx += 5) {
      rect(bx, wallTop, 1, h - 7, C.faluShade);
      rect(bx + 1, wallTop, 1, h - 7, C.faluLit);
    }
    // Crisp white Finnish corner trim pilasters & horizontal belt course
    rect(x, wallTop, 4, h - 7, C.whiteTrim);
    rect(x + w - 4, wallTop, 4, h - 7, C.whiteTrim);
    rect(x, wallTop + 34, w, 3, C.whiteTrim);

    // Heavy overhanging pillowy snow barn roof
    const cx = x + (w >> 1);
    const peakY = 326;
    poly([
      [cx, peakY],
      [x + w + retW + 2, wallTop - retLift + 2],
      [x + w + 4, wallTop + 2],
      [x + w - 2, wallTop + 2]
    ], C.snowDeep, ink);
    poly([
      [x - 6, wallTop + 3],
      [cx, peakY],
      [x + w + 6, wallTop + 3]
    ], C.faluMid, ink);
    // Crisp white gable rake boards
    line(x - 5, wallTop + 2, cx, peakY, C.whiteTrim, 2);
    line(cx, peakY, x + w + 5, wallTop + 2, C.whiteTrim, 2);
    // Thick scalloped snow overhang + icicles
    drawSnowEaveDrift(g, x - 6, wallTop + 2, cx, peakY, 4, 801, true);
    drawSnowEaveDrift(g, cx, peakY, x + w + 6, wallTop + 2, 4, 809, true);
    drawSnowEaveDrift(g, x + w + 6, wallTop + 2, x + w + retW + 2, wallTop - retLift + 2, 3, 813, true);
    drawSnowEaveDrift(g, x - 5, wallTop + 3, x + w + 5, wallTop + 3, 2, 817, false);

    // Upper hayloft double-door with crisp white X-brace
    rect(cx - 14, peakY + 14, 28, 22, ink);
    rect(cx - 13, peakY + 15, 26, 20, C.faluDark);
    line(cx - 12, peakY + 16, cx + 12, peakY + 34, C.whiteTrim, 2);
    line(cx + 12, peakY + 16, cx - 12, peakY + 34, C.whiteTrim, 2);
    rect(cx, peakY + 15, 1, 20, C.whiteTrim);
    rect(cx - 13, peakY + 15, 26, 1, C.whiteTrim);
    rect(cx - 13, peakY + 34, 26, 1, C.whiteTrim);

    // Barn ground-floor double door with white X-brace & warm lantern
    rect(cx - 20, baseY - 34, 40, 27, ink);
    rect(cx - 19, baseY - 33, 38, 26, C.faluDark);
    line(cx - 18, baseY - 32, cx - 1, baseY - 8, C.whiteTrim, 2);
    line(cx - 1, baseY - 32, cx - 18, baseY - 8, C.whiteTrim, 2);
    line(cx + 1, baseY - 32, cx + 18, baseY - 8, C.whiteTrim, 2);
    line(cx + 18, baseY - 32, cx + 1, baseY - 8, C.whiteTrim, 2);
    rect(cx - 1, baseY - 33, 2, 26, C.whiteTrim);
    drawLantern(g, cx - 26, baseY - 26);
    drawLantern(g, cx + 26, baseY - 26);

    // Crisp white X-mullion windows on upper and lower walls
    drawXMullionWindow(g, x + 16, wallTop + 10, 18, 16);
    drawXMullionWindow(g, x + w - 34, wallTop + 10, 18, 16);
    drawXMullionWindow(g, x + 16, baseY - 31, 20, 18);
    drawXMullionWindow(g, x + w - 36, baseY - 31, 20, 18);

    // Crisp HUSKY PARK sign on belt course
    drawFasciaSign(g, cx, wallTop + 31, 'HUSKY PARK', C.faluDark, C.whiteTrim, C.whiteShade);

    // Tiny wooden sled doghouses inside paddock corners
    drawDoghouse(g, 1102, 456);
    drawDoghouse(g, 1226, 458);

    // Warm lit wooden-rail paddock fence (x = 1086..1258, y = 442..466)
    const fy = 450;
    const fx0 = 1086, fx1 = 1258;
    // Horizontal rails
    rect(fx0, fy + 3, fx1 - fx0, 2, C.logDark);
    rect(fx0, fy + 3, fx1 - fx0, 1, C.logLit);
    rect(fx0, fy + 9, fx1 - fx0, 2, C.logDark);
    rect(fx0, fy + 9, fx1 - fx0, 1, C.logMid);
    // Posts with snow caps & warm corner fence lanterns
    for (let px = fx0; px <= fx1; px += 22) {
      rect(px - 1, fy - 2, 4, 17, ink);
      rect(px, fy - 1, 2, 15, C.logMid);
      rect(px - 1, fy - 3, 4, 2, C.snowLit);
      if (px === fx0 || px === fx0 + 66 || px >= fx1 - 22) {
        drawLantern(g, px + 1, fy - 9);
      }
    }
  }

  /* ------------------------------------------------------------------------
     Pass 2 Entry Point
     ------------------------------------------------------------------------ */

  function renderPass2(ctx, _mask, cfg) {
    const pal = (cfg && cfg.palette) || (_mask && _mask.palette) || { outline: C.ink, light: C.snowRim };
    const g = PC.StreetKit.painter(ctx, pal);

    // Draw all 6 staggered 3/4 hero landmarks from back to front
    drawIglooVillage(g);
    drawRooseveltCottage(g);
    drawSantaOffice(g);
    drawSamiKotaAndSalmon(g);
    drawSantaPostAndWorkshop(g);
    drawHuskyPark(g);
  }

  PC.RovaniemiPasses.pass2 = renderPass2;
})(window);
