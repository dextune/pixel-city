/* Paris Grand Axial Champs-Elysees & Champ de Mars Garden Vista (1-Point Perspective):
   Golden-hour sunset sky, Montmartre & Sacre-Coeur, Les Invalides dome,
   Arc de Triomphe & stepped Haussmann facades (left), Palais du Louvre & Glass Pyramid +
   Notre-Dame Cathedral (right), colossal centered Eiffel Tower, cobbled Champs-Elysees
   boulevard with crosswalks, and Champ de Mars parterre gardens & reflecting fountain. */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const hash = PC.MathUtils.hash2D;
  const round = Math.round;

  // Helper: Eiffel Tower outer & inner half-width at height y (base 428 -> summit 66)
  function eiffelOuterHalfW(y) {
    if (y >= 316) {
      const t = (y - 316) / 112; // 0 at 1st deck -> 1 at base
      return 90 + 56 * Math.pow(t, 1.38);
    }
    if (y >= 224) {
      const t = (y - 224) / 92; // 0 at 2nd deck -> 1 at 1st deck
      return 48 + 40 * Math.pow(t, 1.25);
    }
    const t = Math.max(0, (y - 66) / 158); // 0 at summit -> 1 at 2nd deck
    return 12 + 34 * Math.pow(t, 1.55);
  }

  function eiffelInnerHalfW(y) {
    if (y >= 316) {
      const t = (y - 316) / 112;
      return 48 + 38 * Math.pow(t, 1.28);
    }
    if (y >= 224) {
      const t = (y - 224) / 92;
      return 14 + 28 * Math.pow(t, 1.2);
    }
    return 0;
  }

  function skyAndHorizon(g) {
    const { ctx, rect, cloud, oval, poly, line, ink } = g;
    // 11 golden-hour rose-amber-gold Parisian sunset bands (y=0..220) with Bayer dithering
    const bands = [
      '#1e2347', '#2f2e59', '#4b386b', '#704678', '#99567d', '#c2697a',
      '#df8472', '#f2a370', '#f9c27a', '#ffdd94', '#ffedb0'
    ];
    for (let i = 0; i < bands.length; i++) {
      rect(0, i * 20, 1280, 21, bands[i]);
      if (i > 0) PC.DrawUtils.drawDitherSeam(ctx, 0, i * 20 - 4, 1280, 4, bands[i], 0.58);
    }
    // Lower horizon warm haze behind buildings
    rect(0, 220, 1280, 208, '#f0b682');

    // Low golden sun glow directly behind the colossal Eiffel Tower (cx=640, cy=204)
    PC.SkyWaterKit.drawCelestialGlow(ctx, 640, 204, [
      { rx: 220, ry: 120, col: '#ffcf80', alpha: 0.16 },
      { rx: 148, ry: 84, col: '#ffe29c', alpha: 0.24 },
      { rx: 88, ry: 52, col: '#fff1bd', alpha: 0.36 },
      { rx: 42, ry: 28, col: '#fff9de', alpha: 0.52 }
    ]);

    // First twilight stars in upper indigo zenith
    for (let i = 0; i < 28; i++) {
      const sx = round(hash(i, 13) * 1260) + 10;
      const sy = round(hash(i, 31) * 56) + 6;
      rect(sx, sy, (i % 5 === 0) ? 2 : 1, 1, '#fff5db');
    }

    // Rose-lit clouds illuminated from below, framing the Eiffel Tower spire cleanly
    const sunsetCloud = ['#74527a', '#d68284', '#ffdaa8'];
    const clouds = [
      [86, 56, 74], [254, 84, 66], [428, 52, 76],
      [852, 54, 78], [1032, 82, 68], [1208, 56, 72]
    ];
    for (let i = 0; i < clouds.length; i++) {
      cloud(clouds[i][0], clouds[i][1], clouds[i][2], sunsetCloud, clouds[i][0] + i * 17);
    }

    // Distant hazy Parisian skyline silhouette & Montmartre Butte (far-upper-left)
    poly([
      [0, 194], [62, 174], [136, 158], [198, 160], [268, 180], [344, 206],
      [480, 212], [640, 216], [800, 212], [952, 202], [1120, 206],
      [1280, 200], [1280, 320], [0, 320]
    ], '#6e5878');

    // Distant slate Mansard skyline across the horizon behind the avenues
    for (let x = 280; x < 1100; x += 26) {
      if (x > 550 && x < 720) continue; // Keep central horizon bright behind Eiffel Tower
      const h = 14 + round(hash(x, 29) * 18);
      const ry = 224 - h;
      rect(x, ry, 23, h + 24, '#56496b');
      poly([[x - 2, ry], [x + 3, ry - 5], [x + 20, ry - 5], [x + 25, ry]], '#433b5c');
      rect(x + 6, ry - 8, 3, 4, '#433b5c');
    }

    // Distant golden dome of Les Invalides rising cleanly on far-upper-right (cx=984)
    const ix = 984, iy = 186;
    rect(ix - 22, iy, 44, 28, '#6b5a78');
    rect(ix - 18, iy - 12, 36, 14, '#8a7482');
    for (let cx = ix - 14; cx <= ix + 12; cx += 6) rect(cx, iy - 10, 2, 10, '#4d415c');
    oval(ix, iy - 12, 17, 15, '#c99338');
    oval(ix - 2, iy - 14, 11, 11, '#ffd670');
    oval(ix - 5, iy - 16, 4, 7, '#fff5cc');
    rect(ix - 1, iy - 34, 2, 9, '#ffd670');
    rect(ix - 3, iy - 27, 6, 2, '#ffe89e');

    // Wooded Montmartre hill slope on far-upper-left
    poly([
      [0, 214], [54, 188], [134, 170], [202, 174], [278, 198], [326, 224], [326, 300], [0, 300]
    ], '#484061');

    // Pearly-white Sacre-Coeur Basilica crowning Montmartre (cx=168, base y=178)
    const sx = 168, sy = 178;
    rect(sx - 28, sy - 16, 56, 22, '#e8dcc6');
    rect(sx - 26, sy - 14, 52, 6, '#fff5e0');
    oval(sx - 18, sy - 18, 8, 10, '#f5ebd6');
    oval(sx + 18, sy - 18, 8, 10, '#f5ebd6');
    rect(sx - 19, sy - 30, 2, 4, '#fff5e0');
    rect(sx + 17, sy - 30, 2, 4, '#fff5e0');
    rect(sx - 10, sy - 28, 20, 14, '#e8dcc6');
    oval(sx, sy - 30, 11, 15, '#fff5e0');
    oval(sx - 3, sy - 32, 4, 9, '#ffffff');
    rect(sx - 1, sy - 50, 2, 8, '#fff5e0');
    for (let x = sx - 22; x <= sx + 18; x += 8) rect(x, sy - 8, 4, 8, '#6e6273');

    // Distant crimson Moulin Rouge windmill on Montmartre's lower slope (cx=242, y=194)
    const mx = 242, my = 194;
    poly([[mx - 8, my], [mx - 4, my - 20], [mx + 4, my - 20], [mx + 8, my]], '#a82834', ink);
    rect(mx - 3, my - 9, 6, 5, '#ffd670');
    oval(mx, my - 20, 5, 4, '#c93842');
    line(mx - 12, my - 30, mx + 12, my - 10, '#d9454f', 2);
    line(mx + 12, my - 30, mx - 12, my - 10, '#d9454f', 2);
    rect(mx - 2, my - 22, 4, 4, '#ffd670');
  }

  function champsElyseesBoulevard(g) {
    const { rect, line, ink } = g;
    // North boulevard limestone sidewalk & curb apron (y=424..434)
    rect(0, 424, 1280, 10, '#cfc3b0');
    rect(0, 424, 1280, 2, '#efe5d1');
    for (let x = 0; x < 1280; x += 24) {
      rect(x, 426, 22, 6, (x % 48 === 0) ? '#ddd2bf' : '#c4b8a5');
      rect(x, 432, 23, 2, '#69615e');
    }

    // Multi-lane cobbled Parisian Champs-Elysees granite paves roadway (y=434..488)
    rect(0, 434, 1280, 54, '#474352');
    rect(0, 434, 1280, 3, '#2e2a38');
    // Cobblestone paves grid texture
    for (let y = 437; y < 487; y += 5) {
      const off = ((y / 5) | 0) % 2 ? 6 : 0;
      for (let x = -off; x < 1280; x += 12) {
        const k = hash(x, y);
        const col = k > 0.66 ? '#5c5769' : (k > 0.30 ? '#4d4959' : '#3d3947');
        rect(x, y, 11, 4, col);
        if (k > 0.72) rect(x + 1, y, 7, 1, '#756f82');
      }
    }
    // Warm golden-hour sunset sheen down the central Eiffel Tower axis on the cobblestones
    for (let y = 438; y < 486; y += 3) {
      for (let i = 0; i < 16; i++) {
        const rx = 540 + round(hash(i, y) * 200);
        rect(rx, y, 6 + (i % 8), 1, '#9c8376');
      }
    }

    // Subtle traffic lane dividers & central double dashed Champs-Elysees median (y=460)
    rect(0, 459, 1280, 1, '#78707d');
    for (let x = 8; x < 1280; x += 36) {
      if (x > 602 && x < 676) continue;
      rect(x, 460, 20, 2, '#f2d9a0');
    }
    // Subtle secondary lane dashes
    for (let x = 18; x < 1280; x += 48) {
      rect(x, 447, 14, 1, '#706a7a');
      rect(x, 474, 14, 1, '#706a7a');
    }

    // Four crisp white perspective-slanted Parisian zebra crosswalks (passages pietons)
    const crosswalks = [
      [82, -1], [474, -0.5], [764, 0.5], [1156, 1]
    ];
    for (let c = 0; c < crosswalks.length; c++) {
      const [cx, slant] = crosswalks[c];
      for (let s = 0; s < 8; s++) {
        const sy = 438 + s * 6;
        const sx = round(cx + (s - 3.5) * slant * 2);
        rect(sx, sy, 42, 4, '#efe7d8');
        rect(sx, sy + 3, 42, 1, '#b8afa0');
      }
      line(cx - 5, 437, round(cx - 5 + slant * 8), 485, '#cfc5b4');
      line(cx + 46, 437, round(cx + 46 + slant * 8), 485, '#cfc5b4');
    }

    // Center stone Champs-Elysees median refuge island (x=612..668, y=456..465)
    rect(612, 456, 56, 9, ink);
    rect(613, 457, 54, 7, '#d9ceb8');
    rect(614, 457, 52, 2, '#fff5e0');
    // Two miniature cast-iron refuge bollards
    for (const bx of [620, 658]) {
      rect(bx, 450, 4, 10, '#1f4739');
      rect(bx + 1, 448, 2, 3, '#ffd670');
    }

    // South boulevard limestone curb & coping bordering Champ de Mars (y=488..498)
    rect(0, 488, 1280, 10, '#787069');
    rect(0, 488, 1280, 2, ink);
    for (let x = 0; x < 1280; x += 28) {
      rect(x, 490, 26, 6, (x % 56 === 0) ? '#e8dcc6' : '#d6cab4');
      rect(x, 490, 26, 2, '#fff5e0');
    }
    rect(0, 496, 1280, 2, '#5e5752');
  }

  function drawParterreGarden(g, x, y, w, h) {
    const { rect, frame, oval, cluster, p, ink } = g;
    // Drop shadow along south & east edges of raised stone curb
    rect(x + 3, y + h, w, 4, '#6e655c');
    rect(x + w, y + 3, 3, h, '#6e655c');

    // Raised Parisian cream-limestone border curb
    frame(x, y, w, h, '#d9cdb8', '#4d4642');
    rect(x + 1, y + 1, w - 2, 2, '#fff5e0');
    rect(x + 1, y + 1, 2, h - 2, '#f2e8d5');

    // Outer clipped emerald boxwood hedge border
    const gx = x + 5, gy = y + 5, gw = w - 10, gh = h - 10;
    frame(gx, gy, gw, gh, '#2f5c37', '#1a3322');
    rect(gx + 1, gy + 1, gw - 2, 2, '#5a914f');

    // Manicured emerald French lawn turf with subtle mowed stripes
    const lx = gx + 5, ly = gy + 5, lw = gw - 10, lh = gh - 10;
    rect(lx, ly, lw, lh, '#3b6e3f');
    for (let sx = lx; sx < lx + lw; sx += 16) {
      rect(sx, ly, 8, lh, '#488049');
    }

    // Formal French parterre pale-gravel inner ribbon framing flower beds
    frame(lx + 10, ly + 8, lw - 20, lh - 16, '#d9cdb8', '#2a4d30');
    rect(lx + 14, ly + 12, lw - 28, lh - 24, '#34633a');

    // Central formal blooming Parisian tulip & rose diamond/oval scroll bed
    const cx = x + (w >> 1);
    const cy = y + (h >> 1);
    oval(cx, cy, 46, 16, '#23422b');
    oval(cx, cy, 42, 13, '#3b6e3f');
    oval(cx, cy, 32, 9, '#d94c5b');
    oval(cx, cy, 20, 6, '#f2a2a8');
    oval(cx, cy, 10, 3, '#ffd670');

    // Flanking blooming tulip & rose parterre ribbon beds (left & right of center)
    const bloomCols = ['#d94c5b', '#f2a2a8', '#ffd670', '#fff3d6', '#c9384a'];
    for (const bx of [lx + 38, lx + lw - 38]) {
      oval(bx, cy, 22, 10, '#23422b');
      oval(bx, cy, 18, 8, '#38693d');
      for (let i = 0; i < 18; i++) {
        const fx = bx + round((hash(bx + i, 19) - 0.5) * 28);
        const fy = cy + round((hash(bx + i, 43) - 0.5) * 12);
        rect(fx, fy, 3, 2, bloomCols[i % bloomCols.length]);
      }
    }
    // Scattered flower highlights inside central bed
    for (let i = 0; i < 22; i++) {
      const fx = cx + round((hash(x + i, 71) - 0.5) * 58);
      const fy = cy + round((hash(x + i, 89) - 0.5) * 14);
      rect(fx, fy, 2, 2, bloomCols[(i + 2) % bloomCols.length]);
    }

    // Four sculpted conical boxwood topiaries in cream limestone corner urns
    const corners = [
      [lx + 6, ly + 6], [lx + lw - 7, ly + 6],
      [lx + 6, ly + lh - 7], [lx + lw - 7, ly + lh - 7]
    ];
    for (let i = 0; i < corners.length; i++) {
      const [tx, ty] = corners[i];
      rect(tx - 4, ty - 2, 8, 6, '#cfc3ae');
      rect(tx - 3, ty - 2, 6, 2, '#fff5e0');
      cluster(tx, ty - 6, 6, p.leaves, tx + i * 11);
      rect(tx - 1, ty - 11, 2, 3, '#9cb55c');
    }

    // Low dark-green Parisian cast-iron garden border hoops (arceaux)
    for (let hx = x + 10; hx < x + w - 10; hx += 18) {
      rect(hx, y - 2, 10, 2, '#1f4739');
      rect(hx + 2, y - 3, 6, 1, '#3f8578');
      rect(hx, y + h - 2, 10, 2, '#1f4739');
    }
    // Subtle dark corner rivets
    rect(x + 2, y + 2, 2, 2, ink);
    rect(x + w - 4, y + 2, 2, 2, ink);
  }

  function reflectingFountainBasin(g) {
    const { ctx, rect, frame, poly, oval, ink } = g;
    // Rectangular Parisian reflecting fountain basin (x=548..732, y=518..568)
    const x = 548, y = 518, w = 184, h = 50;
    // Subtle ground shadow under basin coping
    rect(x + 3, y + h, w, 4, '#6e655c');
    rect(x + w, y + 3, 3, h, '#6e655c');

    // Stepped cream Haussmann limestone basin rim
    frame(x, y, w, h, '#cfc3ae', ink);
    rect(x + 2, y + 2, w - 4, 3, '#fff5e0');
    rect(x + 2, y + 2, 3, h - 4, '#f2e8d5');
    frame(x + 6, y + 5, w - 12, h - 10, '#4f4b52', '#7d7369');

    // Deep shimmering indigo-gold reflecting water surface (x=556..724, y=525..561)
    const wx = x + 8, wy = y + 7, ww = w - 16, wh = h - 14;
    const waterBands = ['#24385c', '#2e4970', '#3d5e85', '#527396', '#3d5b7d', '#293f63'];
    for (let r = 0; r < wh; r++) {
      const idx = Math.min(waterBands.length - 1, Math.floor((r / wh) * waterBands.length));
      rect(wx, wy + r, ww, 1, waterBands[idx]);
    }
    // Inner dark water shadow right under north coping edge
    rect(wx, wy, ww, 3, '#1a2742');

    // Golden-hour inverted mirror reflection of the Eiffel Tower centered at cx=640!
    ctx.globalAlpha = 0.45;
    poly([
      [612, wy + 2], [668, wy + 2], [648, wy + wh - 2], [632, wy + wh - 2]
    ], '#d99e57');
    ctx.globalAlpha = 0.35;
    poly([
      [626, wy + 4], [654, wy + 4], [644, wy + wh - 4], [636, wy + wh - 4]
    ], '#ffe39c');
    // Horizontal water ripple shimmer strokes
    ctx.globalAlpha = 0.25;
    for (let i = 0; i < 42; i++) {
      const rx = wx + 4 + round(hash(i, 29) * (ww - 16));
      const ry = wy + 3 + round(hash(i, 61) * (wh - 6));
      rect(rx, ry, 5 + (i % 10), 1, (i % 2 === 0) ? '#ffe8b0' : '#8cb4d6');
    }
    ctx.globalAlpha = 1;

    // Three dark-bronze ornamental fountain nozzle pedestals (animated water jets in effects.js)
    for (const nx of [594, 640, 686]) {
      oval(nx, 544, 7, 3, '#1f4739');
      oval(nx, 543, 5, 2, '#3f8578');
      rect(nx - 2, 539, 4, 5, '#1f4739');
      rect(nx - 1, 538, 2, 2, '#ffd670');
    }
  }

  function champDeMarsStage(g) {
    const { rect, poly, line, paving } = g;
    // Base Trocadero pale sandstone & limestone esplanade paving (y=498..720)
    paving(498);

    // Subtle warm herringbone Parisian cafe terrace stone accents on far-left & far-right
    for (const [tx, tw] of [[0, 170], [1110, 170]]) {
      for (let y = 500; y < 718; y += 12) {
        for (let x = tx; x < tx + tw; x += 20) {
          const k = hash(x, y);
          rect(x, y, 19, 11, k > 0.55 ? '#c7baa6' : '#b8ab98');
          rect(x, y, 18, 1, '#e8decb');
        }
      }
      // Stone curb divider separating cafe terraces from the garden walkways
      const borderX = tx === 0 ? 170 : 1108;
      rect(borderX, 498, 2, 222, '#787069');
      rect(borderX + (tx === 0 ? -2 : 2), 498, 2, 222, '#ebe0cc');
    }

    // Grand Central Champ de Mars Pale-Gravel & Limestone Axial Avenue (x=450..830, y=498..720)
    rect(450, 498, 380, 222, '#d6cab4');
    // Subtle perspective pale-gravel surface texture
    for (let y = 500; y < 720; y += 8) {
      for (let x = 454; x < 826; x += 16) {
        const k = hash(x, y);
        rect(x, y, 15, 7, k > 0.62 ? '#e3d8c3' : (k > 0.28 ? '#d6cab4' : '#c9bca5'));
        if (k > 0.78) rect(x + 2, y + 2, 3, 1, '#f5ebd6');
      }
    }
    // Crisp 1-point perspective limestone curb lines leading straight toward the Eiffel Tower!
    poly([[446, 498], [454, 498], [454, 720], [446, 720]], '#ebe0cc');
    poly([[826, 498], [834, 498], [834, 720], [826, 720]], '#ebe0cc');
    line(446, 498, 446, 720, '#6e655c');
    line(834, 498, 834, 720, '#6e655c');

    // Subtle converging limestone perspective guide inlays along the central gravel axis (NO medallion!)
    for (const signDir of [-1, 1]) {
      line(640 + signDir * 98, 498, 640 + signDir * 144, 720, '#b5a894', 2);
      line(640 + signDir * 96, 498, 640 + signDir * 142, 720, '#f2e8d5', 1);
    }

    // Elegant rectangular geometric Trocadero limestone border band along bottom promenade (y=630..642)
    rect(172, 622, 274, 3, '#7d7369');
    rect(172, 625, 274, 2, '#f2e8d5');
    rect(834, 622, 274, 3, '#7d7369');
    rect(834, 625, 274, 2, '#f2e8d5');

    // Rectangular Parisian Reflecting Fountain Basin in upper-center garden (x=548..732, y=518..568)
    reflectingFountainBasin(g);

    // Two Lush Emerald Trimmed French Parterre Garden Lawns (Left & Right)

    drawParterreGarden(g, 835, 542, 270, 72);

    // Scattered warm autumn plane-tree leaves on the gravel & sandstone paths
    for (let i = 0; i < 95; i++) {
      const px = round(hash(i, 37) * 1264) + 8;
      const py = 502 + round(hash(i, 53) * 208);
      // Skip water basin interior
      if (px > 548 && px < 732 && py > 518 && py < 568) continue;
      rect(px, py, 2, 1, (i % 3 === 0) ? '#e6c56c' : '#c98849');
    }
  }

  function drawHaussmannBlock(g, x, y, w, h, awnCol, label, floors) {
    const { rect, frame, block, poly, awning, sign, ink } = g;
    // Cream Parisian ashlar limestone body
    block(x, y, w, h, '#e8dcc6', '#9e907d', '#fff3d6', 7);
    // Horizontal ashlar stone banding grooves
    for (let sy = y + 18; sy < y + h - 32; sy += 26) {
      rect(x + 2, sy, w - 4, 1, '#cfc1a9');
    }
    // Blue-gray zinc Mansard roof with standing ribs & terracotta chimneys
    const roofH = 18;
    poly([[x - 2, y + 2], [x + 8, y - roofH], [x + w - 8, y - roofH], [x + w + 2, y + 2]], '#4a586e', ink);
    poly([[x + 2, y], [x + 10, y - roofH + 3], [x + w - 10, y - roofH + 3], [x + w - 2, y]], '#687b99');
    for (let rx = x + 14; rx < x + w - 14; rx += 12) {
      rect(rx, y - roofH + 3, 1, roofH - 3, '#394559');
    }
    // Chimneys & terracotta pots along ridge
    for (const chx of [x + 16, x + w - 24]) {
      rect(chx, y - roofH - 8, 8, 10, '#8c7e6d');
      rect(chx + 1, y - roofH - 11, 2, 4, '#c96d49');
      rect(chx + 5, y - roofH - 11, 2, 4, '#c96d49');
    }
    // Glowing Mansard dormer windows
    for (let dx = x + 14; dx < x + w - 16; dx += 22) {
      frame(dx, y - 12, 10, 10, '#ffd670', '#313b4d');
      rect(dx + 4, y - 10, 2, 6, '#594c47');
    }
    // Tall Parisian French windows with warm golden interior light & wrought-iron balconies
    const usableH = h - 42;
    const rowStep = Math.floor(usableH / floors);
    for (let f = 0; f < floors; f++) {
      const wy = y + 10 + f * rowStep;
      for (let wx = x + 10; wx < x + w - 12; wx += 18) {
        frame(wx, wy, 11, Math.min(20, rowStep - 6), '#252638');
        const lit = ((wx + f * 3) % 4 !== 0);
        rect(wx + 2, wy + 2, 7, Math.min(16, rowStep - 10), lit ? '#ffd670' : '#3a4663');
        rect(wx + 5, wy + 2, 1, Math.min(16, rowStep - 10), '#594c47');
      }
      // Continuous black wrought-iron Haussmann balcony on alternating stories
      if (f === 0 || f === floors - 1) {
        const by = wy + Math.min(14, rowStep - 10);
        rect(x + 2, by, w - 4, 2, ink);
        rect(x + 2, by + 5, w - 4, 2, '#9e907d');
        for (let bx = x + 4; bx < x + w - 4; bx += 5) {
          rect(bx, by + 1, 1, 4, '#252638');
        }
      }
    }
    // Ground-floor Parisian cafe / brasserie / galerie storefront with striped awning
    const gfY = y + h - 34;
    rect(x + 4, gfY, w - 8, 32, '#2d1a21');
    rect(x + 6, gfY + 6, w - 12, 22, '#ffcf70');
    for (let vx = x + 22; vx < x + w - 14; vx += 24) {
      rect(vx, gfY + 6, 3, 22, '#3b2128');
    }
    awning(x + 4, gfY - 2, w - 8, 10, awnCol, '#fff3d6');
    if (label) {
      sign(x + (w >> 1), gfY - 12, label, '#2b1319', '#ffd670', 1);
    }
  }

  function leftWingParis(g) {
    const { rect, frame, block, arch, cluster, sign, p } = g;

    // 1. Monumental Arc de Triomphe rising prominently at the head of the left avenue (x=42..172, y=184..342)
    const ax = 44, ay = 184, aw = 124, ah = 156;
    block(ax, ay, aw, ah, '#e8dcc6', '#9e907d', '#fff3d6', 10);
    // Upper attic parapet & sculpted relief frieze
    rect(ax - 3, ay - 6, aw + 6, 8, '#f5ebd6');
    rect(ax - 3, ay + 2, aw + 6, 3, '#9e907d');
    rect(ax + 5, ay + 12, aw - 10, 10, '#d4c5ab');
    for (let x = ax + 9; x < ax + aw - 10; x += 11) {
      rect(x, ay + 14, 7, 6, '#b8a88e');
      rect(x + 1, ay + 15, 5, 3, '#f5ebd6');
    }
    // Stepped cornice ledge
    rect(ax - 2, ay + 26, aw + 4, 4, '#f5ebd6');
    rect(ax - 2, ay + 30, aw + 4, 2, '#857766');
    // Left & right high-relief sculpture panels (La Marseillaise)
    for (const px of [ax + 9, ax + aw - 27]) {
      frame(px, ay + 40, 18, 32, '#cfc1a9', '#857766');
      rect(px + 3, ay + 44, 12, 22, '#f2e6cf');
      frame(px, ay + 80, 18, 44, '#d9cbb3', '#857766');
      rect(px + 4, ay + 86, 10, 32, '#fff3d6');
    }
    // Grand central barrel vault arch with coffered shadow & glowing Eternal Flame
    arch(ax + 62, ay + ah - 10, 52, 92, '#2d334a', '#cfc1a9', '#524b52');
    rect(ax + 57, ay + ah - 18, 10, 5, '#4a413b');
    rect(ax + 59, ay + ah - 23, 6, 6, '#ff9838');
    rect(ax + 61, ay + ah - 25, 2, 5, '#fff5bd');
    sign(ax + 62, ay + 32, 'ARC DE TRIOMPHE', '#252638', '#ffd670', 1);

    // 2. Stepped Haussmann Limestone Boulevard Facades receding in depth toward Champ de Mars (x=0..438)
    // Inner-left facade (deepest / smallest in perspective)
    drawHaussmannBlock(g, 310, 286, 128, 138, '#3f8578', null, 3);
    // Mid-left tall Haussmann corner block
    drawHaussmannBlock(g, 162, 256, 146, 168, '#8f2230', 'BRASSERIE', 4);
    // Near-left Cafe de Flore Haussmann frontage (sitting ABOVE the boulevard at y=288..424!)
    drawHaussmannBlock(g, -4, 288, 164, 136, '#a82834', 'CAFE DE FLORE', 3);

    // 3. Rows of clipped Parisian plane trees (platanes) flanking the left north boulevard sidewalk
    for (let tx = 20; tx <= 432; tx += 36) {
      // Trunk
      rect(tx - 2, 404, 4, 20, '#4f443d');
      rect(tx - 1, 404, 1, 18, '#8c7e73');
      // Formal French clipped canopy
      cluster(tx, 398 + (tx % 3), 14, p.leaves, tx + 19);
    }
  }

  function rightWingParis(g) {
    const { rect, frame, block, poly, oval, arch, line, awning, cluster, sign, p, ink } = g;

    // 1. Palais du Louvre Renaissance Limestone Wings & Glowing Glass Pyramid Courtyard (x=840..1076)
    const wings = [
      [842, 266, 56, 130],   // West Denon Pavilion
      [896, 282, 124, 114],  // Central Cour Napoleon Wing
      [1018, 266, 56, 130]   // East Richelieu Pavilion
    ];
    for (let i = 0; i < wings.length; i++) {
      const [x, y, w, h] = wings[i];
      block(x, y, w, h, '#e8dcc6', '#9e907d', '#fff5e0', 6);
      // Slate Mansard pavilion roof with gilded crest
      poly([[x - 2, y + 2], [x + 7, y - 16], [x + w - 7, y - 16], [x + w + 2, y + 2]], '#4a586e', ink);
      poly([[x + 1, y], [x + 9, y - 13], [x + w - 9, y - 13], [x + w - 1, y]], '#657894');
      rect(x + 7, y - 18, w - 14, 3, '#ffd670');
      for (let dx = x + 12; dx < x + w - 14; dx += 16) {
        frame(dx, y - 10, 7, 8, '#ffd670', '#313b4d');
      }
      // Classical arched limestone colonnade & warm amber windows
      for (let row = 0; row < 3; row++) {
        const wy = y + 10 + row * 28;
        for (let wx = x + 7; wx < x + w - 9; wx += 13) {
          frame(wx, wy, 8, 17, '#252638');
          rect(wx + 2, wy + 2, 4, 13, row === 2 ? '#ffb85c' : '#ffd670');
          rect(wx + 3, wy + 2, 1, 13, '#7d6654');
        }
      }
      if (i !== 1) {
        const pcx = x + (w >> 1);
        poly([[pcx - 16, y + 6], [pcx, y - 4], [pcx + 16, y + 6]], '#f5ebd6', ink);
      }
    }

    // Cour Napoleon limestone courtyard & turquoise reflecting pools flanking the Pyramid
    rect(844, 382, 228, 16, '#cfc3ae');
    rect(856, 388, 42, 6, '#355378');
    rect(1018, 388, 42, 6, '#355378');
    rect(860, 390, 34, 2, '#ffd670');
    rect(1022, 390, 34, 2, '#ffd670');

    // Flanking mini glass pyramids
    for (const mx of [892, 1024]) {
      poly([[mx - 14, 392], [mx, 374], [mx + 14, 392]], '#5e88a8', ink);
      poly([[mx - 11, 391], [mx, 377], [mx + 1, 391]], '#96c4de');
      line(mx, 374, mx, 392, '#ffe39c', 1);
    }

    // Glowing Main Louvre Glass Pyramid (cx=958, apex y=308, base y=394, halfW=58)
    const px = 958, pyTop = 308, pyBot = 394, halfW = 58;
    poly([[px - halfW, pyBot], [px, pyTop], [px + halfW, pyBot]], '#3c5e7d', ink);
    poly([[px - halfW + 2, pyBot - 1], [px, pyTop + 2], [px + 6, pyBot - 1]], '#6da1c2');
    poly([[px - 36, pyBot - 1], [px, pyTop + 32], [px + 36, pyBot - 1]], '#e8b664');
    poly([[px - 22, pyBot - 1], [px, pyTop + 48], [px + 22, pyBot - 1]], '#ffe599');
    // Diamond steel lattice mullions
    for (let i = 1; i <= 5; i++) {
      const f = i / 6;
      const ly = round(pyTop + (pyBot - pyTop) * f);
      const lw = round(halfW * f);
      line(px - lw, ly, px + lw, ly, '#252638', 1);
      line(px - lw, ly, px + round(halfW * (1 - f)), pyBot, '#252638', 1);
      line(px + lw, ly, px - round(halfW * (1 - f)), pyBot, '#252638', 1);
    }
    line(px - halfW, pyBot, px, pyTop, '#fff5d6', 1);
    line(px + halfW, pyBot, px, pyTop, ink, 1);

    // Tuileries / Rue de Rivoli arcade frontage along north curb with PATISSERIE & GALERIE awnings
    rect(840, 396, 236, 28, '#e0d3bd');
    rect(840, 396, 236, 2, '#fff5e0');
    // Left arcade bay: PATISSERIE
    rect(848, 404, 102, 20, '#252638');
    rect(850, 406, 98, 16, '#ffd670');
    awning(848, 398, 102, 8, '#3f8578', '#fff3d6');
    sign(899, 390, 'PATISSERIE', '#234a43', '#ffd670', 1);
    // Right arcade bay: GALERIE
    rect(966, 404, 102, 20, '#252638');
    rect(968, 406, 98, 16, '#ffd670');
    awning(966, 398, 102, 8, '#2b4778', '#fff3d6');
    sign(1017, 390, 'GALERIE', '#233659', '#fff3d6', 1);

    // 2. Cathedrale Notre-Dame de Paris rising majestically on the right (x=1082..1278, y=124..424)
    const ncx = 1162;

    // Eastern flying buttresses & nave roof along far right
    block(1228, 250, 56, 152, '#d9cbb3', '#8c7e6d', '#f5ebd6', 5);
    poly([[1230, 250], [1238, 226], [1280, 226], [1280, 250]], '#4a586e', ink);
    for (let x = 1236; x <= 1268; x += 16) {
      rect(x, 242, 5, 154, '#cfc1a9');
      line(x, 260, x - 10, 248, '#f5ebd6', 2);
      line(x, 290, x - 10, 278, '#f5ebd6', 2);
      frame(x + 6, 266, 7, 24, '#252638');
      rect(x + 8, 268, 3, 20, '#d97854');
    }

    // Soaring central verdigris Gothic fleche spire reaching y=124!
    poly([[ncx - 8, 222], [ncx, 124], [ncx + 8, 222]], '#3f8578', ink);
    line(ncx, 124, ncx, 222, '#65b3a3', 1);
    rect(ncx - 10, 194, 20, 4, '#2b5e54');
    rect(ncx - 6, 168, 12, 3, '#ffd670');
    rect(ncx - 2, 122, 4, 6, '#ffd670');

    // Main West Facade limestone body (x=1086..1238, y=220..406)
    block(1086, 220, 152, 186, '#e8dcc6', '#9e907d', '#fff3d6', 8);

    // Iconic Twin Flat-Topped Gothic Bell Towers (y=158..228)
    for (const tx of [1086, 1190]) {
      block(tx, 158, 48, 66, '#e8dcc6', '#9e907d', '#fff3d6', 7);
      for (const lx of [tx + 8, tx + 26]) {
        arch(lx + 6, 214, 12, 44, '#2b324a', '#cfc1a9', '#4a586e');
        for (let ly = 182; ly < 210; ly += 4) rect(lx + 2, ly, 8, 1, '#6e6258');
      }
      rect(tx - 2, 156, 52, 4, '#f5ebd6');
      for (let bx = tx; bx < tx + 48; bx += 6) rect(bx, 154, 3, 3, '#fff5e0');
    }

    // Open Gothic colonnade gallery connecting the twin towers (y=218..242)
    rect(1134, 222, 56, 20, '#363d54');
    for (let x = 1136; x <= 1186; x += 6) {
      rect(x, 222, 3, 20, '#f5ebd6');
    }

    // Radiant Great Stained-Glass Rose Window (cx=1162, cy=274)
    oval(ncx, 274, 20, 20, ink);
    oval(ncx, 274, 18, 18, '#2b4778');
    oval(ncx, 274, 13, 13, '#c93848');
    oval(ncx, 274, 8, 8, '#ffd670');
    oval(ncx, 274, 3, 3, '#fff8de');
    line(ncx - 18, 274, ncx + 18, 274, '#252638', 1);
    line(ncx, 256, ncx, 292, '#252638', 1);
    line(ncx - 13, 261, ncx + 13, 287, '#252638', 1);
    line(ncx + 13, 261, ncx - 13, 287, '#252638', 1);
    // Flanking Gothic lancet windows
    for (const lx of [1108, 1216]) {
      arch(lx, 300, 19, 44, '#4a6494', '#cfc1a9', '#252638');
      rect(lx - 3, 268, 6, 24, '#ffd670');
    }

    // Gallery of Kings sculptural frieze band (y=308..324)
    rect(1086, 308, 152, 16, '#d4c5ab');
    for (let x = 1090; x < 1234; x += 6) {
      rect(x, 310, 3, 12, '#f5ebd6');
      rect(x + 3, 310, 3, 12, '#786c5e');
    }

    // Three Recessed Pointed Gothic Entrance Portals (y=332..406)
    arch(1112, 404, 28, 54, '#2b2433', '#cfc1a9', '#6b6054');
    arch(ncx, 404, 36, 60, '#ffd670', '#f5ebd6', '#4a3d38');
    arch(1212, 404, 28, 54, '#2b2433', '#cfc1a9', '#6b6054');
    rect(ncx - 1, 364, 2, 40, '#362d2a');
    sign(ncx, 384, 'NOTRE-DAME', '#252638', '#ffd670', 1);

    // Clipped Parisian plane trees flanking the right boulevard curb
    for (const tx of [852, 958, 1074, 1112, 1212, 1256]) {
      rect(tx - 2, 406, 4, 18, '#4f443d');
      cluster(tx, 402 + (tx % 3), 13, p.leaves, tx + 41);
    }
  }

  function colossalEiffelTower(g) {
    const { rect, poly, line, oval, cluster, p, ink } = g;
    const cx = 640;
    const baseY = 428;

    // 1. Distant hazy Parisian horizon buildings & lush Champ de Mars park behind the Eiffel Tower
    for (let hx = 442; hx < 834; hx += 24) {
      const hh = 22 + ((hx * 7) % 18);
      rect(hx, 386 - hh, 22, hh, '#615070');
      rect(hx + 2, 386 - hh, 18, 3, '#7d698c');
    }
    // Rooftop silhouettes continue through the distant arches.
    for (let x=438;x<836;x+=18) {
      const y = 221+round(hash(x,5)*54);
      rect(x,y,17,354-y,'#695575');
      rect(x,y,17,4,'#a87c84');
      for(let v=y+7;v<350;v+=8)
        for(let u=x+3;u<x+16;u+=5)
          rect(u,v,2,4,hash(u,v)>.82?'#f9c881':'#473c62');
    }
    rect(438, 386, 404, 38, '#365e3b');
    rect(438, 386, 404, 4, '#5a8f4e');
    // Converging perspective gravel avenue leading directly beneath the Eiffel Tower arch
    poly([[520, 424], [586, 388], [694, 388], [760, 424]], '#d6cab4');
    // Distant axial water mirror strip directly under the tower's central arch
    poly([[596, 424], [616, 402], [664, 402], [684, 424]], '#3d5e85');
    poly([[612, 424], [626, 406], [654, 406], [668, 424]], '#d9a45b');
    // Lush Champ de Mars avenue tree groves flanking the Eiffel Tower base
    for (let tx = 442; tx <= 520; tx += 18) {
      cluster(tx, 394 + (tx % 5), 14, p.leaves, tx + 7);
    }
    for (let tx = 760; tx <= 838; tx += 18) {
      cluster(tx, 394 + (tx % 5), 14, p.leaves, tx + 13);
    }

    // Palette for the monumental golden-hour wrought-iron Eiffel Tower
    const ironDeep = '#241c29';
    const ironDark = '#3d2e38';
    const ironMid = '#6b4e4c';
    const ironLit = '#ab7d63';
    const ironGold = '#ffd670';

    // 2. Back recessed rear piers (gives unmistakable 3D 4-legged Eiffel depth!)
    for (let y = 316; y <= baseY; y += 2) {
      const iW = round(eiffelInnerHalfW(y));
      const bW = Math.max(8, round(iW * 0.22));
      rect(cx - iW + 2, y, bW, 2, ironDeep);
      rect(cx + iW - bW - 2, y, bW, 2, ironDeep);
    }

    // 3. Four sweeping curved wrought-iron legs (base y=428 -> 1st deck y=316)
    for (let y = 316; y <= baseY; y++) {
      const oW = round(eiffelOuterHalfW(y));
      const iW = round(eiffelInnerHalfW(y));
      const legW = Math.max(8, oW - iW);
      // Left leg (sunlit bronze-gold left rim)
      rect(cx - oW - 1, y, legW + 2, 1, ink);
      rect(cx - oW, y, legW, 1, ironMid);
      rect(cx - oW, y, Math.max(3, round(legW * 0.28)), 1, ironLit);
      rect(cx - oW, y, 2, 1, ironGold);
      // Right leg (warm shaded bronze)
      rect(cx + iW - 1, y, legW + 2, 1, ink);
      rect(cx + iW, y, legW, 1, ironDark);
      rect(cx + iW, y, Math.max(2, round(legW * 0.22)), 1, ironMid);
    }
    // Crisp dark sky-piercing lattice diamond cutouts & X-truss girders inside the lower legs
    for (let y = 324; y < 418; y += 15) {
      const oW0 = round(eiffelOuterHalfW(y));
      const iW0 = round(eiffelInnerHalfW(y));
      const oW1 = round(eiffelOuterHalfW(y + 14));
      const iW1 = round(eiffelInnerHalfW(y + 14));
      // Left leg truss bay
      line(cx - oW0 + 3, y, cx - iW1 - 2, y + 14, ironDeep, 2);
      line(cx - iW0 - 2, y, cx - oW1 + 3, y + 14, ironLit, 1);
      rect(cx - oW0 + 2, y, oW0 - iW0 - 4, 2, ironDark);
      // Right leg truss bay
      line(cx + iW0 + 2, y, cx + oW1 - 3, y + 14, ironDeep, 2);
      line(cx + oW0 - 3, y, cx + iW1 + 2, y + 14, ironMid, 1);
      rect(cx + iW0 + 2, y, oW0 - iW0 - 4, 2, ironDeep);
    }
    // Masonry stone pier shoes anchoring the four legs onto Champ de Mars
    for (const sx of [cx - 148, cx + 82]) {
      rect(sx, baseY - 6, 66, 7, ink);
      rect(sx + 1, baseY - 5, 64, 5, '#cfc3ae');
      rect(sx + 2, baseY - 5, 62, 2, '#fff5e0');
    }

    // 4. Iconic ornate semicircular Grand Decorative Arch spanning beneath the 1st deck (y=344..404)
    for (let dx = -74; dx <= 74; dx++) {
      const t = dx / 74;
      const archY = round(344 + t * t * 56);
      rect(cx + dx, archY - 2, 1, 9, ink);
      rect(cx + dx, archY - 1, 1, 7, ironMid);
      rect(cx + dx, archY, 1, 2, ironLit);
      rect(cx + dx, archY + 5, 1, 2, ironGold);
      // Delicate scalloped vertical spandrel ironwork rising from arch to 1st deck
      if (Math.abs(dx) % 5 === 0 && archY > 324) {
        rect(cx + dx, 322, 1, archY - 322, (Math.abs(dx) % 10 === 0) ? ironLit : ironDark);
      }
    }

    // 5. 1st Deck -> 2nd Deck sweeping curved lattice section (y=224..306)
    for (let y = 224; y <= 306; y++) {
      const oW = round(eiffelOuterHalfW(y));
      const iW = round(eiffelInnerHalfW(y));
      const legW = Math.max(6, oW - iW);
      // Left leg
      rect(cx - oW - 1, y, legW + 2, 1, ink);
      rect(cx - oW, y, legW, 1, ironMid);
      rect(cx - oW, y, Math.max(3, round(legW * 0.30)), 1, ironLit);
      rect(cx - oW, y, 2, 1, ironGold);
      // Right leg
      rect(cx + iW - 1, y, legW + 2, 1, ink);
      rect(cx + iW, y, legW, 1, ironDark);
      rect(cx + iW, y, Math.max(2, round(legW * 0.25)), 1, ironMid);
    }
    // Open center arch & crisp X-truss bracing between 1st and 2nd deck
    for (let y = 230; y < 302; y += 13) {
      const oW0 = round(eiffelOuterHalfW(y));
      const iW0 = round(eiffelInnerHalfW(y));
      const oW1 = round(eiffelOuterHalfW(y + 12));
      const iW1 = round(eiffelInnerHalfW(y + 12));
      line(cx - oW0 + 2, y, cx - iW1 - 2, y + 12, ironDeep, 2);
      line(cx - iW0 - 2, y, cx - oW1 + 2, y + 12, ironLit, 1);
      line(cx + iW0 + 2, y, cx + oW1 - 2, y + 12, ironDeep, 2);
      line(cx + oW0 - 2, y, cx + iW1 + 2, y + 12, ironMid, 1);
      rect(cx - oW0 + 2, y, oW0 - iW0 - 3, 2, ironDark);
      rect(cx + iW0 + 1, y, oW0 - iW0 - 3, 2, ironDeep);
    }
    // Small secondary arch directly beneath the 2nd observation deck
    for (let dx = -24; dx <= 24; dx++) {
      const t = dx / 24;
      const ay = round(232 + t * t * 18);
      rect(cx + dx, ay, 1, 4, ironMid);
      rect(cx + dx, ay, 1, 1, ironGold);
    }

    // 6. 2nd Deck -> Summit tall graceful concave spire (y=66..216)
    for (let y = 66; y <= 216; y++) {
      const oW = round(eiffelOuterHalfW(y));
      rect(cx - oW - 1, y, oW * 2 + 2, 1, ink);
      rect(cx - oW, y, oW * 2, 1, ironDark);
      rect(cx - oW, y, Math.max(3, round(oW * 0.92)), 1, ironMid);
      rect(cx - oW, y, Math.max(2, round(oW * 0.32)), 1, ironLit);
      rect(cx - oW, y, 2, 1, ironGold);
    }
    // Open sky-lit lattice slots down the spine so the golden sunset shines cleanly through!
    for (let y = 78; y < 208; y += 16) {
      const oW = round(eiffelOuterHalfW(y));
      const gapW = Math.max(4, round(oW * 0.56));
      const skyCol = y < 120 ? '#c2697a' : (y < 160 ? '#df8472' : (y < 188 ? '#f9c27a' : '#ffe39c'));
      rect(cx - (gapW >> 1), y + 2, gapW, 11, skyCol);
      // X-truss diagonal iron crossbars across every open bay
      line(cx - oW + 2, y, cx + oW - 2, y + 14, ironDeep, 2);
      line(cx + oW - 2, y, cx - oW + 2, y + 14, ironMid, 1);
      rect(cx - oW + 1, y, oW * 2 - 2, 2, ironDark);
      rect(cx - oW + 1, y, oW - 1, 1, ironLit);
    }

    // 7. 1st Observation Deck (y=306..324) — bold illuminated Belle Epoque gallery
    rect(cx - 102, 306, 204, 18, ink);
    rect(cx - 100, 308, 200, 14, ironMid);
    rect(cx - 100, 308, 200, 3, ironGold);
    rect(cx - 98, 319, 196, 2, ironDark);
    for (let x = cx - 94; x <= cx + 90; x += 8) {
      rect(x, 312, 5, 5, '#ffe599');
      rect(x + 1, 313, 3, 2, '#fff9de');
    }
    // Top railing teeth along 1st deck
    for (let x = cx - 98; x <= cx + 98; x += 6) rect(x, 304, 2, 2, ironLit);

    // 8. 2nd Observation Deck (y=214..228)
    rect(cx - 56, 214, 112, 14, ink);
    rect(cx - 54, 216, 108, 10, ironMid);
    rect(cx - 54, 216, 108, 2, ironGold);
    for (let x = cx - 48; x <= cx + 44; x += 7) {
      rect(x, 220, 4, 4, '#ffe599');
    }
    for (let x = cx - 52; x <= cx + 52; x += 5) rect(x, 212, 2, 2, ironLit);

    // 9. 3rd Summit Observation Platform, Lantern Pavilion, Cupola & Broadcast Spire (y=18..68)
    rect(cx - 19, 60, 38, 9, ink);
    rect(cx - 17, 62, 34, 5, ironLit);
    rect(cx - 15, 63, 30, 2, '#ffe599');
    // Glowing glass lantern observation chamber
    rect(cx - 12, 46, 24, 14, ink);
    rect(cx - 10, 48, 20, 10, ironMid);
    rect(cx - 8, 50, 16, 6, '#ffd670');
    rect(cx - 6, 51, 12, 3, '#fff8de');
    // Rounded iron cupola & slender antenna broadcast mast ascending cleanly to y=18!
    oval(cx, 44, 10, 6, ink);
    oval(cx, 44, 8, 4, ironLit);
    rect(cx - 4, 34, 8, 9, ironDark);
    rect(cx - 3, 26, 6, 10, ironMid);
    rect(cx - 1, 18, 2, 16, ironLit);
    rect(cx - 2, 18, 4, 3, '#fff5cc');
  }

  function boulevardAndGardenDetails(g) {
    const { rect, oval, cluster, sign, p, ink } = g;

    // Ornate dark-green cast-iron Champs-Elysees streetlamps along the north boulevard curb (y=394..432)
    const lampXs = [48, 138, 232, 326, 418, 862, 954, 1048, 1142, 1232];
    for (let i = 0; i < lampXs.length; i++) {
      const lx = lampXs[i];
      rect(lx - 2, 424, 5, 8, '#1f4739');
      rect(lx - 1, 404, 3, 22, '#1f4739');
      rect(lx, 406, 1, 18, '#3f8578');
      rect(lx - 5, 404, 11, 2, '#1f4739');
      // Glowing warm double lantern globes
      oval(lx - 4, 400, 3, 3, ink);
      oval(lx - 4, 400, 2, 2, '#ffd670');
      oval(lx + 4, 400, 3, 3, ink);
      oval(lx + 4, 400, 2, 2, '#ffd670');
      rect(lx - 5, 399, 1, 1, '#fff9de');
      rect(lx + 3, 399, 1, 1, '#fff9de');
    }

    // Subtle foreground rose & ivy clusters framing only the far bottom-left & bottom-right corners
    for (const fx of [22, 1258]) {
      for (let j = -1; j <= 1; j++) {
        cluster(fx + j * 10, 714 + (j & 1) * 2, 8, p.flowers, fx + j);
        cluster(fx + j * 8, 715, 5, p.leaves, fx + j + 7);
      }
    }
  }

  function localDetails(g) {
    const { ctx, rect, line, frame, block, oval, poly, arch, shadow, sign, awning, cluster, ink, p } = g;
    const { path, lamp, tree } = PC.Craft;

    // Recessed road below the sloping stone fan at the feet of the tower.
    poly([[454,492],[576,409],[707,409],[806,491],[814,496],[442,496]],'#302736',ink);
    for (let i=0;i<17;i++) {
      const y=408+i*5,x=563-i*6;
      rect(x,y,152+i*12,5,'#796271');
      rect(x,y,151+i*12,3,i%2?'#eec28e':'#dec092');
      rect(x+1,y,149+i*12,1,'#ffe5b9');
      for(let u=x+9+i%2*8;u<1270-x;u+=18) rect(u,y+1,1,2,'#946e6e');
    }
    for(const dir of [-1,1]){
      for(let i=0;i<17;i++){
        const x=640+dir*(80+i*6), y=402+i*5;
        rect(x-4,y,9,12,'#442f3b');
        rect(x-3,y+1,6,10,'#906768');
        rect(x-4,y+2,8,2,'#efd4a1');
        if(i%4===0) lamp(ctx,x,y+2,36);
      }
      for(let i=0;i<4;i++)tree(ctx,640+dir*(209+i*42),432,51+i%3*10,i%2?'green':'gold');
    }
    path(ctx,[[637,413],[644,378],[653,341]],24,'stone');
    for(let j=0;j<5;j++)for(const d of [-1,1])
      tree(ctx,649+d*(22+j*7),348+j*12,17+j*5,'green');
    // Splendid Second Empire cornices, red pelargoniums and open shutters.
    for(const [x,y,w] of [[0,309,157],[164,271,140],[311,302,123]]){
      for(let yy=y;yy<380;yy+=31){
        rect(x,yy,w,3,'#a68778');rect(x,yy-1,w,2,'#fff6cf');
        for(let xx=x+3;xx<x+w-10;xx+=20){
          rect(xx,yy+2,4,5,'#ac8b79');rect(xx+1,yy+2,2,4,'#ffeecc');
          if((xx+yy)%4<2){
            rect(xx+3,yy-5,12,3,'#61343b');
            for(let a=0;a<10;a++)rect(xx+4+a,yy-7+(a%3),1,2,a%3?'#85343f':'#e86852');
          }
        }
      }
    }

    // Notre-Dame's stonework gallery and narrow vertical buttresses.
    for (const x of [1086,1131,1189,1235]) {
      block(x-2,165,5,233,'#c6a689','#876474','#ffe3b2',4);
      for(const y of [165,214,241,303,333,383,398]){
        rect(x-4,y,11,4,'#715564');rect(x-4,y,11,2,'#fff0c5');
      }
      poly([[x-5,166],[x,140],[x+6,166]],'#e7caa6',ink);
      rect(x,150,2,13,'#ad8177');
    }
    for(const x of [1112,1162,1212]){
      for(let i=0;i<3;i++){
        const h=316+i*6;
        line(x-22+i*2,357,x,h,'#926b65',2);line(x,h,x+22-i*2,357,'#87687a',2);
        line(x-22+i*2,354,x,h-2,'#fff1cf');line(x,h-2,x+22-i*2,354,'#fff1cf');
      }
    }
    for(let x=1091;x<1234;x+=9){
      arch(x+2,241,6,19,'#554457','#b19181');
      rect(x+2,233,1,7,'#fcda9f');
    }
    for(const y of [218,243,306,323]) {
      rect(1081,y,164,3,'#966d63');rect(1081,y-1,164,2,'#ffeac0');
    }
    for(let j=0;j<18;j++){
      const a=j*Math.PI/9;
      oval(1162+Math.cos(a)*23,274+Math.sin(a)*23,4,4,'#8e6675');
      oval(1162+Math.cos(a)*23,274+Math.sin(a)*23,2,2,j%2?'#fcbb74':'#6072a6');
    }
    for(let k=0;k<2;k++)for(const x of [1085,1229]){
      tree(ctx,x+k*16,416,52+k*14,'gold');
    }
    for(const d of [-1,1])for(let j=0;j<3;j++){
      const x=640+d*(92+j*19),y=464+j*8;
      cluster(x,y,15,p.leaves,65+j);cluster(x-5,y-6,10,p.leaves,63+j);
      for(let t=0;t<16;t++)oval(x-10+t*1.3,y-9+(t*59)%22,2,1,t%3?'#ed5363':'#fbc978');
    }
    // Autumn arboretum and the painters' walk descend towards the left-bank cafe.
    poly([[142,539],[376,532],[451,544],[448,622],[275,622],[170,599]],'#635242',ink);
    poly([[142,536],[376,529],[450,541],[446,618],[275,618],[170,595]],'#838248','#fbe8bd');
    for(let i=0;i<75;i++){
      const x=196+((i*19)%225),y=539+(i*31)%63;
      oval(x,y,4+i%5,2,i%2?'#979453':'#626645');
    }
    path(ctx,[[140,538],[239,561],[348,601],[442,653]],42,'sand');
    for(const [x,y,h] of [[216,548,37],[310,563,42],[355,570,55],[398,583,64],[428,602,59],[184,596,55],[20,430,67],[1270,541,65],[891,612,72],[1083,595,85],[1265,718,68]])tree(ctx,x,y,h,x%3?'gold':'green');
    for(const [x,y] of [[228,599],[258,609],[293,620]]){
      shadow(x,y,14,3);
      line(x,y-40,x-9,y,'#493039',2);line(x,y-40,x+9,y,'#62413c',2);
      frame(x-11,y-34,23,25,'#fff1d0');rect(x-9,y-31,19,9,'#ddb58b');
      rect(x-9,y-22,19,9,'#91a5a5');
      line(x,y-30,x-4,y-17,'#58414b',2);line(x,y-30,x+4,y-17,'#58414b',2);
      rect(x-8,y-15,17,2,'#966041');
    }
    // Berets, palettes, easel braces and a paintbox by the orchard path.
    for(const [x,y,coat] of [[213,602,'#234d52'],[244,612,'#9f3d32'],[278,622,'#33537c']]){
      shadow(x,y,8,2);
      rect(x-4,y-7,3,8,ink);
      rect(x+1,y-7,3,8,ink);
      frame(x-5,y-18,11,12,coat);
      rect(x-4,y-14,8,1,'#ffe3ad');
      rect(x-4,y-11,8,1,'#ffe3ad');
      frame(x-4,y-26,9,9,'#e89b6b');
      rect(x+2,y-23,1,2,ink);
      oval(x-1,y-26,6,3,ink);
      rect(x-5,y-30,3,2,ink);
      oval(x-6,y-11,5,3,'#fcc071');
      rect(x-6,y-12,2,2,'#db4332');
      rect(x-9,y-11,2,2,'#264675');
      line(x+3,y-15,x+8,y-16,coat,3);
      line(x+7,y-17,x+14,y-24,'#593634');
      rect(x+12,y-25,3,2,'#ae4531');
    }
    for(const [x,y] of [[456,680],[702,691],[569,663],[1110,683],[164,678],[942,697],[752,701]]){
      shadow(x+15,y+3,22,3);
      block(x,y-9,31,10,'#ad6645','#824434','#eda773',4);
      for(let j=0;j<4;j++){
        cluster(x+4+j*8,y-11,7,p.leaves,x+j);
        cluster(x+5+j*8,y-14,5,['#83343e','#bb3445','#df4551','#ec6552','#ffd078'],x+j);
      }
    }
    // East end, a compact glass conservatory with curved ribs and wrought-iron finials.
    block(933,553,116,44,'#476663','#234445','#afc5a3',9);
    for(let x=936;x<1045;x+=14){
      arch(x+6,592,12,35,'#f6c384','#a6c0a0');
      rect(x+6,565,1,26,'#36494a');rect(x+1,576,11,1,'#495356');
      cluster(x+5,586,5,p.leaves,x);
    }
    for(let i=-65;i<=65;i++){
      const h=Math.round(34*Math.sqrt(1-i*i/4225));
      rect(991+i,552-h,1,h,i%12?'#648487':'#2b4847');
      rect(991+i,550-h,1,2,'#efdaab');
      if(i%12)rect(991+i,552-h,1,h/3,'#95b7ac');
    }
    for(let j=0;j<=3;j++)rect(927,551+j*2,130,2,j%2?'#2b4748':'#a3b999');
    sign(991,550,'ORANGERIE','#223937','#ffe3a2');
    for(let j=0;j<3;j++)oval(991,515-j*4,4-j,3,'#df9d42');

  }

  PC.SceneComposer.defineBackdrop('paris', (composer, cfg) => {
    const draw = ctx => PC.StreetKit.painter(ctx, cfg.palette);
    composer.pass(1, 'golden-hour sky, Montmartre & Invalides, Champs-Elysees boulevard, and Champ de Mars gardens & reflecting basin', ctx => {
      const g = draw(ctx);
      skyAndHorizon(g);
      champsElyseesBoulevard(g);
      champDeMarsStage(g);
    });
    composer.pass(2, 'Arc de Triomphe, stepped Haussmann facades, Louvre & Pyramid, Notre-Dame Cathedral, and colossal centered Eiffel Tower', ctx => {
      const g = draw(ctx);
      leftWingParis(g);
      rightWingParis(g);
      colossalEiffelTower(g);
    });
    composer.pass(3, 'Champs-Elysees boulevard streetlamps, Champ de Mars plaque, and corner floral accents', ctx => {
      boulevardAndGardenDetails(draw(ctx));
      localDetails(PC.StreetKit.painter(ctx, cfg.palette));
      PC.Craft.masonry(ctx, 1, 281, 437, 109);
      PC.Craft.masonry(ctx, 165, 250, 144, 31);
      PC.Craft.masonry(ctx, 848, 277, 229, 112);
      PC.Craft.masonry(ctx, 1082, 218, 163, 164);
    });
  });
})(window);
