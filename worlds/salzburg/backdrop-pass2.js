/* ==========================================================================
   World Pack: Salzburg, Austria — backdrop-pass2.js (v2_r3 Full Structural Fix)
   - True angled 3/4 receding side walls (14-22px polygons with sloped eaves,
     receding baselines & side windows) on Hohensalzburg, Dom & Mirabell Palace
   - Makartsteg pedestrian bridge with explicit west & east approach staircases,
     off-deck pier plaque (zero deck-blocking pole!), and solid 22px under-arch
     girder redraw so the river boat is 100% occluded while passing underneath
   - Mirabell Palace centered on cx=1104 Baroque Grand Axis with Avant-corps,
     mullioned Orangery wing & 4 asymmetric blooming magnolias
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const hash = PC.MathUtils.hash2D;
  const round = Math.round;

  function drawSculptedCopperDome(g, cx, baseY, w, h, hasLantern) {
    const { rect, ink } = g;
    const hw = w >> 1;
    rect(cx - hw - 2, baseY - 3, w + 4, 4, ink);
    rect(cx - hw - 1, baseY - 2, w + 2, 2, '#dfd8c7');

    const bodyH = hasLantern ? Math.round(h * 0.66) : h;
    for (let dy = 0; dy < bodyH; dy++) {
      const t = dy / Math.max(1, bodyH - 1);
      const curve = Math.sin((1 - t * 0.88) * Math.PI * 0.58) + Math.sin(t * Math.PI) * 0.14 * (1 - t);
      const rw = Math.max(2, round(hw * curve));
      const sy = baseY - 3 - dy;
      rect(cx - rw - 1, sy, rw * 2 + 2, 1, ink);
      const fullW = rw * 2;
      rect(cx - rw, sy, fullW, 1, '#468a78');
      rect(cx - rw, sy, Math.max(1, round(fullW * 0.56)), 1, '#66b39e');
      rect(cx - rw + Math.max(1, round(fullW * 0.14)), sy, Math.max(1, round(fullW * 0.24)), 1, '#9be0cb');
      rect(cx + rw - Math.max(1, round(fullW * 0.24)), sy, Math.max(1, round(fullW * 0.24)), 1, '#295c4f');
      if (rw > 6) {
        rect(cx, sy, 1, 1, '#214d42');
      }
    }

    let topY = baseY - 3 - bodyH;
    if (hasLantern) {
      const lw = Math.max(8, round(w * 0.34));
      const lh = Math.max(8, h - bodyH);
      const lhw = lw >> 1;
      rect(cx - lhw - 1, topY - lh, lw + 2, lh + 1, ink);
      rect(cx - lhw, topY - lh + 1, lw, lh - 1, '#5ca894');
      rect(cx - lhw + 1, topY - lh + 1, Math.max(2, lhw - 1), lh - 1, '#8cd4be');
      rect(cx - 1, topY - lh + 3, 3, Math.max(3, lh - 5), '#253042');
      for (let k = 0; k < 6; k++) {
        const cw = Math.max(1, lhw + 1 - k);
        rect(cx - cw - 1, topY - lh - k, cw * 2 + 2, 1, ink);
        rect(cx - cw, topY - lh - k, cw * 2, 1, k < 3 ? '#68b5a0' : '#9be0cb');
      }
      topY = topY - lh - 6;
    }

    rect(cx - 2, topY - 3, 4, 3, '#e8b948');
    rect(cx - 1, topY - 11, 2, 9, '#ffd966');
    rect(cx - 4, topY - 8, 8, 2, '#ffd966');
  }

  // Helper: True angled 3/4 receding eastern side wall polygon (optional flat top-cap so zero corner fins stick up!)
  function drawSideReturn34(g, x, y, h, depthX, liftY, col, winCol, topFlush) {
    const { poly, rect, ink } = g;
    const topY = topFlush ? y + 2 : y - liftY;
    poly([
      [x, y],
      [x + depthX, topY],
      [x + depthX, y + h - liftY],
      [x, y + h]
    ], col, ink);
    if (winCol) {
      const wx = x + Math.max(3, (depthX >> 1) - 2);
      for (let wy = y + 14; wy < y + h - 22; wy += 26) {
        rect(wx, wy - (liftY >> 1), 4, 11, '#262e40');
        rect(wx + 1, wy - (liftY >> 1) + 1, 2, 9, winCol);
      }
    }
  }

  function drawCylinderTower(g, x, y, w, h, roofH) {
    const { rect, poly, ink } = g;
    rect(x - 1, y, w + 2, h + 1, ink);
    rect(x, y + 1, w, h - 1, '#dcd5c7');
    rect(x + 2, y + 1, Math.round(w * 0.42), h - 1, '#f5f0e4');
    rect(x + Math.round(w * 0.66), y + 1, Math.round(w * 0.34), h - 1, '#b5ae9e');
    rect(x + Math.round(w * 0.82), y + 1, Math.max(2, w - Math.round(w * 0.82)), h - 1, '#948d7e');
    for (let my = y + 9; my < y + h - 4; my += 11) {
      rect(x + 1, my, w - 2, 1, '#c4bdb0');
    }
    rect(x, y + 1, w, 3, '#8a8375');
    const cx = x + (w >> 1);
    poly([[x - 5, y + 2], [cx, y - roofH], [x + w + 5, y + 2]], '#873629', ink);
    poly([[x - 3, y + 1], [cx, y - roofH + 2], [cx + 2, y + 1]], '#c75c48');
    poly([[x + 1, y + 1], [cx, y - roofH + 3], [cx - 3, y + 1]], '#df7862');
  }

  function drawPitchedTileRoof(g, x, y, w, h, depthX, liftY) {
    const { rect, poly, line, ink } = g;
    rect(x + 1, y + 2, w - 2, 3, '#968e7e');
    poly([[x - 4, y + 2], [x + 12, y - h], [x + w - 12, y - h], [x + w + 2, y + 2]], '#b8503e', ink);
    for (let ry = y - h + 4; ry < y; ry += 4) {
      const inset = Math.round(((y - ry) / h) * 12);
      line(x - 1 + inset, ry, x + w - 1 - inset, ry, '#913829', 1);
    }
    if (depthX > 0) {
      poly([
        [x + w - 12, y - h],
        [x + w + depthX - 6, y - h - (liftY >> 1)],
        [x + w + depthX + 2, y - liftY + 2],
        [x + w + 2, y + 2]
      ], '#752b20', ink);
    }
    line(x + 12, y - h, x + w - 12, y - h, '#e68c75', 2);
  }

  function drawHohensalzburgFortress(g) {
    const { rect, frame, poly, oval, line, sign, ink } = g;

    // 1. Stepped medieval cliff bastions & sloped counterfort buttresses (tucked cleanly under Hasenturm!)
    poly([[14, 174], [54, 174], [56, 186], [12, 186]], '#969083', ink);
    rect(24, 175, 2, 10, '#787368');
    rect(38, 175, 2, 10, '#787368');
    poly([[46, 168], [262, 168], [278, 160], [278, 184], [42, 188]], '#aba596', ink);
    for (let bx = 58; bx <= 242; bx += 36) {
      poly([[bx, 152], [bx + 10, 152], [bx + 14, 188], [bx - 2, 188]], '#cfc9ba', ink);
      rect(bx + 8, 154, 4, 32, '#948e80');
    }

    // 2. Main crenellated curtain wall + TRUE angled 3/4 receding eastern bastion with top wall-walk!
    poly([[244, 112], [285, 112], [261, 120], [236, 120]], '#d6d0c2', ink);
    frame(46, 120, 216, 52, '#eee9de', ink);
    drawSideReturn34(g, 261, 120, 52, 24, 8, '#afa99a', '#e0be6c', false);
    rect(48, 127, 212, 4, '#8c8679');
    for (let mx = 50; mx < 258; mx += 14) {
      frame(mx, 115, 9, 7, '#f5f1e6', ink);
      rect(mx + 2, 128, 4, 5, '#2b3345');
    }
    for (let wy = 136; wy <= 160; wy += 8) {
      rect(48, wy, 212, 1, '#d1cbbd');
    }
    for (let wx = 60; wx < 250; wx += 24) {
      frame(wx - 1, 141, 10, 15, '#aba596');
      frame(wx, 142, 8, 13, '#2b3345');
      rect(wx + 2, 144, 4, 9, '#ffd87a');
    }

    drawCylinderTower(g, 14, 96, 36, 80, 24);
    frame(26, 114, 7, 12, '#2b3345');
    rect(28, 116, 3, 8, '#ffd87a');

    // Mid-citadel residential courtyard wing + angled 3/4 return
    frame(56, 90, 54, 34, '#e3ddd0', ink);
    drawPitchedTileRoof(g, 56, 90, 54, 17, 0, 0);
    for (let wx = 64; wx <= 94; wx += 15) {
      frame(wx, 99, 8, 12, '#2d3547');
      rect(wx + 2, 101, 4, 8, '#ffd87a');
    }

    // Monumental 3/4 Hoher Stock Citadel Keep with 22px angled receding eastern flank!
    frame(112, 58, 86, 66, '#f5f1e6', ink);
    drawSideReturn34(g, 197, 58, 66, 22, 9, '#aea89a', '#d9b566');
    drawPitchedTileRoof(g, 112, 58, 86, 22, 22, 9);
    frame(142, 43, 26, 16, '#f5f1e6', ink);
    poly([[139, 44], [155, 35], [171, 44]], '#9e4030', ink);
    rect(150, 46, 10, 9, '#fff5cc');
    rect(154, 47, 2, 5, ink);
    rect(155, 51, 3, 2, ink);

    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 4; c++) {
        const wx = 122 + c * 18;
        const wy = 68 + r * 23;
        frame(wx, wy, 10, 15, '#2b3345');
        rect(wx + 2, wy + 2, 6, 11, '#ffd87a');
        rect(wx + 4, wy + 2, 1, 11, '#5c4638');
      }
    }

    drawCylinderTower(g, 236, 80, 34, 44, 21);
    frame(248, 94, 7, 11, '#2b3345');
    rect(250, 96, 3, 7, '#ffd87a');
    line(226, 116, 226, 46, '#262e40', 2);

    // Upper Festungsbahn Terminal House with angled 3/4 side wall & dark open tunnel arch
    frame(262, 168, 42, 30, '#e3ddd0', ink);
    drawSideReturn34(g, 303, 168, 30, 11, 5, '#a8a293', null);
    drawPitchedTileRoof(g, 262, 168, 42, 12, 11, 5);
    frame(272, 178, 22, 20, '#121624');
    oval(283, 179, 10, 5, '#121624');

    sign(154, 132, 'FESTUNG', '#8f2226', '#fff5e0', 1);
  }

  function drawBaroqueSkyline(g) {
    const { rect, frame, poly, oval, line, sign, ink } = g;

    // 1. Dense Old Town Mid-Ground 3/4 Baroque Roofs & Kollegienkirche Dome
    frame(104, 306, 48, 48, '#ece7dc', ink);
    drawSideReturn34(g, 151, 306, 48, 12, 5, '#b5afa0', null, true);
    drawSculptedCopperDome(g, 128, 306, 38, 28, true);
    for (let wx = 112; wx <= 138; wx += 12) {
      rect(wx, 316, 6, 11, '#313a4d');
      rect(wx + 1, 317, 4, 9, '#ffd87a');
    }

    const midClusters = [
      [  6, 326, 66, 60, '#dfd4be', 16],
      [ 64, 318, 50, 62, '#e6c5a8', 15],
      [158, 324, 64, 60, '#d8e2d2', 16],
      [218, 318, 66, 64, '#ebd4c5', 17],
      [278, 330, 74, 58, '#e8d8a8', 15]
    ];
    for (let i = 0; i < midClusters.length; i++) {
      const [bx, by, bw, bh, col, rh] = midClusters[i];
      frame(bx, by, bw, bh, col, ink);
      drawSideReturn34(g, bx + bw - 1, by, bh, 11, 5, '#ab9f8c', null);
      drawPitchedTileRoof(g, bx, by, bw, rh, 11, 5);
      rect(bx + 16, by - rh - 5, 6, 7, '#8c3d2e');
      for (let wx = bx + 10; wx < bx + bw - 12; wx += 16) {
        frame(wx, by + 10, 8, 12, '#2f384d');
        rect(wx + 2, by + 12, 4, 8, hash(wx, by) > 0.2 ? '#ffd87a' : '#262f42');
      }
    }

    // 2. St. Peter's Abbey & Franciscan Spire (shifted to x=366..436 -> 22px clear of funicular station!)
    frame(366, 288, 66, 86, '#ebd294', ink);
    drawSideReturn34(g, 431, 288, 86, 12, 6, '#b3985b', null);
    drawPitchedTileRoof(g, 366, 288, 66, 19, 12, 6);
    for (let wx = 376; wx <= 414; wx += 18) {
      frame(wx, 302, 9, 14, '#313a4d');
      rect(wx + 2, 304, 5, 10, '#ffd87a');
    }
    frame(384, 208, 22, 82, '#f0e6d2', ink);
    drawSideReturn34(g, 405, 208, 82, 9, 4, '#bab09a', null, true);
    poly([[381, 210], [395, 126], [412, 210]], '#3c7a6b', ink);
    poly([[384, 208], [395, 130], [397, 208]], '#7bc4b0');
    rect(394, 116, 2, 11, '#ffd966');

    // 3. MONUMENTAL 3/4 SALZBURG CATHEDRAL ("DOM", x=436..576) with angled 18px 3/4 Nave & Tower flanks!
    const dx = 436;
    const dy = 244;
    frame(dx + 38, dy - 32, 64, 36, '#e6e0d0', ink);
    rect(dx + 88, dy - 30, 13, 32, '#b0a999');
    for (let wx = dx + 43; wx <= dx + 93; wx += 10) {
      rect(wx, dy - 23, 5, 13, '#2d3648');
      rect(wx + 1, dy - 22, 3, 10, '#ffd87a');
    }
    drawSculptedCopperDome(g, dx + 70, dy - 32, 64, 50, true);

    frame(dx + 10, dy, 118, 144, '#f5f0e5', ink);
    drawSideReturn34(g, dx + 127, dy, 144, 18, 8, '#b3aca0', '#d9b86c', true);

    poly([[dx + 36, dy + 2], [dx + 70, dy - 22], [dx + 104, dy + 2]], '#f7f3ea', ink);
    poly([[dx + 43, dy], [dx + 70, dy - 17], [dx + 97, dy]], '#dcd5c5');
    oval(dx + 70, dy - 7, 6, 5, '#d9a429');
    rect(dx + 69, dy - 9, 2, 5, '#fff5cc');
    oval(dx + 35, dy - 4, 8, 6, ink);
    oval(dx + 35, dy - 4, 7, 5, '#e6dfd0');
    oval(dx + 105, dy - 4, 8, 6, ink);
    oval(dx + 105, dy - 4, 7, 5, '#cfc8b8');
    rect(dx + 11, dy + 36, 116, 4, '#cfc8b8');
    rect(dx + 11, dy + 72, 116, 4, '#cfc8b8');
    for (let px = dx + 38; px <= dx + 98; px += 20) {
      rect(px, dy + 4, 5, 132, '#e3ddd0');
      rect(px + 4, dy + 4, 1, 132, '#c7c0b0');
    }

    const towers = [dx + 2, dx + 104];
    for (let i = 0; i < 2; i++) {
      const tx = towers[i];
      frame(tx, dy - 42, 32, 186, '#f2ede2', ink);
      drawSideReturn34(g, tx + 31, dy - 42, 186, 10, 5, '#aba496', null, true);
      rect(tx + 1, dy - 10, 30, 4, '#c7c0b0');
      rect(tx + 1, dy + 28, 30, 4, '#c7c0b0');
      rect(tx + 1, dy + 68, 30, 3, '#cfc8b8');
      frame(tx + 9, dy - 30, 14, 18, '#2b3345');
      rect(tx + 11, dy - 28, 10, 14, '#ffd87a');
      frame(tx + 10, dy + 4, 12, 18, '#343e52');
      rect(tx + 12, dy + 6, 8, 14, '#566985');
      frame(tx + 10, dy + 42, 12, 18, '#2d3648');
      rect(tx + 12, dy + 44, 8, 14, '#ffd87a');
      drawSculptedCopperDome(g, tx + 16, dy - 42, 32, 42, true);
    }

    oval(dx + 70, dy + 18, 10, 10, ink);
    oval(dx + 70, dy + 18, 8, 8, '#ffd87a');
    line(dx + 62, dy + 18, dx + 78, dy + 18, '#594236', 1);
    line(dx + 70, dy + 10, dx + 70, dy + 26, '#594236', 1);
    for (let p = 0; p < 3; p++) {
      const px = dx + 45 + p * 19;
      frame(px, dy + 45, 11, 18, '#313a4d');
      rect(px + 2, dy + 47, 7, 14, '#ffd87a');
      oval(px + 5, dy + 86, 7, 6, ink);
      frame(px - 1, dy + 86, 13, 38, '#968f80', ink);
      rect(px + 1, dy + 88, 9, 35, '#364d45');
      rect(px + 5, dy + 88, 1, 35, '#1d2b26');
    }
    sign(dx + 70, dy + 69, 'DOM', '#3c7a6b', '#fff5e0', 1);

    // 4. Residenz Upper Wing & Glockenspiel Carillon Tower with true angled 3/4 returns!
    frame(568, 294, 58, 104, '#ebd07e', ink);
    drawSideReturn34(g, 625, 294, 104, 11, 5, '#b59848', null);
    drawPitchedTileRoof(g, 568, 294, 58, 18, 11, 5);

    const gx = 594;
    frame(gx, 192, 30, 204, '#f2d888', ink);
    drawSideReturn34(g, gx + 29, 192, 204, 10, 5, '#b89b4c', null, true);
    for (let gy = 254; gy < 386; gy += 34) {
      rect(gx + 2, gy, 26, 2, '#c9ad5d');
      frame(gx + 9, gy + 8, 12, 16, '#313a4d');
      rect(gx + 11, gy + 10, 8, 12, '#ffd87a');
    }
    oval(gx + 15, 218, 8, 8, ink);
    oval(gx + 15, 218, 7, 7, '#fff9e6');
    rect(gx + 14, 213, 2, 6, ink);
    rect(gx + 15, 217, 4, 2, ink);
    drawSculptedCopperDome(g, gx + 15, 192, 30, 38, true);
    sign(gx + 15, 240, 'GLOCKEN', '#8f2226', '#fff5e0', 1);
  }

  // Solid 26px-deep arched girder + dense love-lock mesh redraw: completely occludes the river boat
  // across BOTH the concrete girder AND the upper handrail/love-lock band (sy-9 .. sy+17)!
  function redrawMakartstegDeck(ctx) {
    const b = PC.SalzburgPasses.BRIDGE;
    const dx = b.x1 - b.x0;
    const dy = b.y1 - b.y0;
    for (let sx = b.x0; sx <= b.x1; sx += 2) {
      const u = (sx - b.x0) / dx;
      const archLift = Math.sin(u * Math.PI) * 10;
      const sy = round(b.y0 + dy * u - archLift);
      // Solid iron-mesh love-lock backing across sy-9..sy-4 (zero boat bleed through railing!)
      ctx.fillStyle = '#334054';
      ctx.fillRect(sx, sy - 8, 3, 5);
      // Solid 21px opaque bridge girder + lower steel kickplate (sy-4 .. sy+17)
      ctx.fillStyle = '#1a202e';
      ctx.fillRect(sx, sy - 4, 3, 21);
      ctx.fillStyle = '#dfd8c7';
      ctx.fillRect(sx, sy - 3, 3, 3);
      ctx.fillStyle = '#f5f1e8';
      ctx.fillRect(sx, sy, 3, 4);
      ctx.fillStyle = '#cbc3b2';
      ctx.fillRect(sx, sy + 4, 3, 7);
      ctx.fillStyle = '#4e586e';
      ctx.fillRect(sx, sy + 11, 3, 5);
      if (((sx / 2) | 0) % 3 === 0) {
        ctx.fillStyle = '#202738';
        ctx.fillRect(sx, sy - 8, 2, 5);
        ctx.fillStyle = (sx % 3 === 0) ? '#d9483b' : (sx % 5 === 0 ? '#f0c44d' : '#4fa3d9');
        ctx.fillRect(sx, sy - 6, 2, 2);
      }
      ctx.fillStyle = '#1a202e';
      ctx.fillRect(sx, sy - 9, 3, 2);
    }
    for (let i = 0; i < 4; i++) {
      const t = i / 3;
      const mx = round(b.x0 + dx * t);
      const my = round(b.y0 + dy * t - Math.sin(t * Math.PI) * 10);
      ctx.fillStyle = '#242c3e';
      ctx.fillRect(mx - 1, my - 22, 2, 14);
      ctx.fillStyle = '#ffd87a';
      ctx.fillRect(mx - 3, my - 25, 6, 4);
    }
  }

  PC.SalzburgPasses.redrawMakartstegDeck = redrawMakartstegDeck;

  function drawMakartstegBridge(g) {
    const { ctx, rect, frame, poly, sign, ink } = g;
    const { x0, y0, x1, y1 } = PC.SalzburgPasses.BRIDGE;
    const dx = x1 - x0;
    const dy = y1 - y0;

    // 1. Explicit Stepped Stone Approach Ramps/Stairs at BOTH Ends (ZERO 18px sheer concrete drop!)
    // West approach stairs stepping smoothly down onto Rudolfskai promenade (x=642..662)
    for (let s = 0; s < 4; s++) {
      frame(x0 - 20 + s * 4, y0 + s * 4, 18 - s * 2, 5, s % 2 === 0 ? '#f2ece0' : '#d6cebc', ink);
    }
    // East approach stairs stepping smoothly down onto Elisabethkai & zebra crosswalk (x=818..836)
    for (let s = 0; s < 3; s++) {
      frame(x1 + s * 4, y1 + s * 4, 14 - s * 2, 5, s % 2 === 0 ? '#f2ece0' : '#d6cebc', ink);
    }

    // 2. Twin tapered river piers near banks (t=0.18, 0.82 -> wide 100px center navigation span!)
    const piers = [0.18, 0.82];
    for (let i = 0; i < piers.length; i++) {
      const t = piers[i];
      const archLift = Math.sin(t * Math.PI) * 10;
      const px = round(x0 + dx * t);
      const py = round(y0 + dy * t - archLift) + 14;
      poly([
        [px - 7, py], [px + 7, py], [px + 10, py + 30], [px - 10, py + 30]
      ], '#c9c1ad', ink);
      rect(px + 2, py + 2, 4, 26, '#99917e');
      rect(px - 12, py + 28, 24, 2, '#cef4f7');
    }

    redrawMakartstegDeck(ctx);

    // Compact bridge nameplate mounted ON the stone pier below the arch (100% clear of Residenz & deck!)
    sign(x0 + 24, y0 + 20, 'MAKARTSTEG', '#2c6975', '#fff5e0', 1);
  }

  function drawMirabellPalaceOnDryTerrace(g) {
    const { rect, frame, poly, oval, line, sign, ink } = g;

    // 3/4 Mirabell Palace centered strictly on cx=1104 Baroque Grand Axis! (x=976..1232, y=308..434)
    const mx = 976;
    const my = 308;
    const mw = 256;
    const mh = 124;
    const pcx = 1104;

    // Angled 3/4 cast ground shadow on palace forecourt
    poly([[mx - 22, my + mh - 8], [mx, my + mh], [mx + mw + 44, my + mh], [mx + mw + 44, my + mh + 5], [mx - 18, my + mh + 4]], '#b5ad99');

    // TRUE Angled 3/4 Shaded Western Palace Wing extending all the way down to cream forecourt (y=424..432)!
    poly([
      [mx - 22, my + 2],
      [mx, my],
      [mx, my + mh],
      [mx - 22, my + mh - 8]
    ], '#ab9e84', ink);
    for (let wy = my + 18; wy <= my + 84; wy += 32) {
      frame(mx - 16, wy - 2, 9, 18, '#283042');
      rect(mx - 14, wy, 5, 14, '#deb662');
    }

    // Eastern Baroque Orangery Pavilion wing (x=1231..1276)
    frame(mx + mw - 1, my + 38, 46, mh - 38, '#ebe1cd', ink);
    poly([[mx + mw - 2, my + 39], [mx + mw + 10, my + 24], [mx + mw + 46, my + 24], [mx + mw + 48, my + 39]], '#434d63', ink);
    for (let ox = mx + mw + 7; ox <= mx + mw + 26; ox += 18) {
      oval(ox + 6, my + 66, 6, 5, ink);
      frame(ox, my + 66, 12, 36, '#2f384d');
      rect(ox + 2, my + 68, 8, 32, '#ffd87a');
      rect(ox + 5, my + 68, 1, 32, '#594236');
      rect(ox + 2, my + 80, 8, 1, '#594236');
    }

    frame(mx, my, mw, mh, '#f7f0e2', ink);
    rect(mx + 2, my + 2, mw - 4, 4, '#bfb5a0');
    rect(mx + 2, my + 78, mw - 4, 44, '#e6dac2');
    for (let sy = my + 84; sy < my + mh - 2; sy += 7) {
      rect(mx + 2, sy, mw - 4, 1, '#c9bda4');
    }
    for (let px = mx + 36; px < mx + mw - 20; px += 36) {
      rect(px, my + 4, 4, mh - 6, '#dfd3ba');
    }

    // Projecting Central Baroque Avant-Corps with 3D shaded side reveal
    frame(pcx - 38, my - 4, 76, mh + 4, '#fbf6ec', ink);
    rect(pcx + 36, my - 2, 4, mh, '#b5ab96');

    poly([[mx - 24, my + 2], [mx, my + 2], [mx + 14, my - 24], [mx - 8, my - 18]], '#2e3547', ink);
    poly([[mx - 3, my + 2], [mx + 14, my - 24], [mx + mw - 14, my - 24], [mx + mw + 3, my + 2]], '#4a546b', ink);
    for (let ry = my - 20; ry < my; ry += 5) {
      line(mx + 12, ry, mx + mw - 12, ry, '#3c4559', 1);
    }
    const dormers = [mx + 24, mx + 64, mx + mw - 76, mx + mw - 36];
    for (let i = 0; i < dormers.length; i++) {
      const dx = dormers[i];
      frame(dx, my - 18, 13, 14, '#f2e6cf', ink);
      poly([[dx - 2, my - 18], [dx + 6, my - 24], [dx + 15, my - 18]], '#636e87', ink);
      rect(dx + 3, my - 15, 7, 9, '#ffd87a');
    }

    poly([[pcx - 42, my - 2], [pcx, my - 26], [pcx + 42, my - 2]], '#fbf6ec', ink);
    poly([[pcx - 34, my - 4], [pcx, my - 21], [pcx + 34, my - 4]], '#dfd5c0');
    oval(pcx, my - 11, 7, 5, '#c9342b');
    oval(pcx, my - 11, 4, 3, '#ffd87a');
    for (let a = -1; a <= 1; a++) {
      const ax = pcx + a * 20 - 8;
      oval(ax + 8, my + 88, 7, 5, ink);
      frame(ax, my + 88, 16, 34, '#313a4d');
      rect(ax + 2, my + 90, 12, 30, '#ffd87a');
      rect(ax + 7, my + 90, 2, 30, '#594236');
    }

    for (let r = 0; r < 2; r++) {
      const wy = my + 14 + r * 32;
      for (let c = 0; c < 7; c++) {
        const wx = mx + 14 + c * 36;
        poly([[wx - 2, wy], [wx + 7, wy - 5], [wx + 16, wy]], '#d6c8ad', ink);
        frame(wx, wy, 14, 19, '#313a4d');
        rect(wx + 2, wy + 2, 10, 15, '#ffd87a');
        rect(wx + 6, wy + 2, 2, 15, '#594236');
        rect(wx + 2, wy + 9, 10, 1, '#594236');
        rect(wx - 3, wy + 1, 3, 17, '#3b7059');
        rect(wx + 14, wy + 1, 3, 17, '#3b7059');
        rect(wx - 2, wy + 19, 18, 3, '#4a3228');
        rect(wx, wy + 17, 4, 3, '#e8463a');
        rect(wx + 9, wy + 17, 4, 3, '#f2c94c');
      }
    }

    line(mx + 32, my - 24, mx + 32, my - 48, '#2b3347', 2);
    line(mx + mw - 32, my - 24, mx + mw - 32, my - 48, '#2b3347', 2);
    sign(pcx, my + 74, 'MIRABELL', '#8f2226', '#fff5e0', 1);

    // 4 Symmetrical Multi-Cluster Rounded Blooming Magnolias (organic blossom tufts, ZERO T-anvil!)
    const mags = [1002, 1048, 1160, 1206];
    for (let i = 0; i < mags.length; i++) {
      const tx = mags[i];
      const ty = 460;
      frame(tx - 11, ty - 3, 22, 7, '#cfc7b4', ink);
      rect(tx - 9, ty - 2, 18, 2, '#4a3628');
      rect(tx - 2, ty - 16, 4, 14, '#4d3326');
      line(tx - 1, ty - 13, tx - 6, ty - 20, '#4d3326', 2);
      line(tx + 1, ty - 13, tx + 6, ty - 20, '#4d3326', 2);
      // Multi-lobe rounded pixel blossom clusters (left, right, lower-center, upper crown)
      const tufts = [
        [tx - 11, ty - 26, 10, 7], [tx + 1, ty - 26, 10, 7],
        [tx - 8, ty - 31, 16, 9], [tx - 5, ty - 34, 10, 5]
      ];
      for (let k = 0; k < tufts.length; k++) {
        const [bx, by, bw, bh] = tufts[k];
        rect(bx - 1, by - 1, bw + 2, bh + 2, ink);
      }
      rect(tx - 11, ty - 26, 10, 7, '#b55574');
      rect(tx + 1, ty - 26, 10, 7, '#9e4562');
      rect(tx - 8, ty - 31, 16, 8, '#d97998');
      rect(tx - 6, ty - 33, 11, 5, '#f2aec4');
      rect(tx - 4, ty - 34, 6, 3, '#ffe8f0');
      rect(tx - 8, ty - 20, 4, 2, '#497d44');
      rect(tx + 4, ty - 20, 4, 2, '#497d44');
    }
  }

  function renderPass2(ctx, _mask, cfg) {
    const g = PC.StreetKit.painter(ctx, cfg.palette);
    drawHohensalzburgFortress(g);
    drawBaroqueSkyline(g);
    drawMakartstegBridge(g);
    drawMirabellPalaceOnDryTerrace(g);
  }

  PC.SalzburgPasses.pass2 = renderPass2;
})(window);
