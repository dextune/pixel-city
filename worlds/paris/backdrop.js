/* Paris golden-hour Seine panorama: Montmartre & Sacre-Coeur, Moulin Rouge,
   Arc de Triomphe & Champs-Elysees, soaring Eiffel Tower & Champ de Mars,
   Palais du Louvre & Glass Pyramid, Haussmann boulevards, Notre-Dame Cathedral,
   River Seine, Pont Alexandre III, Pont Neuf, Cafe de Flore & Viewing Quai Pier. */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const hash = PC.MathUtils.hash2D;
  const round = Math.round;

  function sky(g) {
    const { ctx, rect, cloud, oval, poly, line, ink } = g;
    // 10 golden-hour Parisian sunset bands (cobalt-twilight -> dusty rose -> apricot -> honey-gold)
    const bands = [
      '#1d2447', '#2b3159', '#453b6b', '#694978', '#915a7d',
      '#bc6e7a', '#dc8874', '#efa872', '#f8c67c', '#ffe39c'
    ];
    for (let i = 0; i < bands.length; i++) {
      rect(0, i * 19, 1280, 20, bands[i]);
      if (i > 0) PC.DrawUtils.drawDitherSeam(ctx, 0, i * 19 - 4, 1280, 4, bands[i], 0.55);
    }

    // Low golden sunset celestial glow behind the Eiffel Tower horizon
    PC.SkyWaterKit.drawCelestialGlow(ctx, 344, 166, [
      { rx: 148, ry: 88, col: '#ffcf80', alpha: 0.14 },
      { rx: 94, ry: 58, col: '#ffe29c', alpha: 0.22 },
      { rx: 52, ry: 34, col: '#fff1bd', alpha: 0.34 },
      { rx: 24, ry: 18, col: '#fff9de', alpha: 0.52 }
    ]);

    // First twilight stars in upper cobalt zenith
    for (let i = 0; i < 24; i++) {
      const sx = round(hash(i, 13) * 1260) + 10;
      const sy = round(hash(i, 31) * 58) + 6;
      rect(sx, sy, (i % 5 === 0) ? 2 : 1, 1, '#fff5db');
    }

    // Rose & apricot sunset clouds illuminated from below
    const sunsetCloud = ['#6e5078', '#cf7f82', '#ffd8a6'];
    const placements = [
      [88, 54, 70], [214, 88, 56], [456, 58, 86], [678, 48, 80],
      [872, 76, 84], [1086, 54, 76], [1234, 88, 56]
    ];
    for (let i = 0; i < placements.length; i++) {
      cloud(placements[i][0], placements[i][1], placements[i][2], sunsetCloud, placements[i][0]);
    }

    // Distant hazy Parisian Haussmann skyline ridge & Montmartre Butte (far left)
    rect(0, 188, 1280, 172, '#4a3f5e');
    poly([
      [0, 174], [52, 152], [116, 134], [166, 138], [228, 156], [286, 182],
      [394, 184], [524, 178], [674, 176], [790, 172], [930, 178],
      [1080, 182], [1280, 176], [1280, 360], [0, 360]
    ], '#5c4b6e');

    // Closer misty slate silhouette of Right Bank mansard roofs
    for (let x = 310; x < 1260; x += 28) {
      const h = 16 + round(hash(x, 19) * 20);
      const ry = 204 - h;
      rect(x, ry, 24, h + 18, '#463f5e');
      poly([[x - 2, ry], [x + 3, ry - 6], [x + 21, ry - 6], [x + 26, ry]], '#3b3754');
      rect(x + 6, ry - 9, 3, 4, '#3b3754');
      rect(x + 15, ry - 8, 2, 3, '#3b3754');
    }

    // Distant gilded dome of Les Invalides / Pantheon glinting on the skyline (cx=784)
    oval(784, 170, 16, 14, '#d9a441');
    oval(781, 168, 8, 9, '#ffe39c');
    rect(783, 150, 2, 8, '#ffe39c');
    rect(768, 170, 32, 18, '#5a4e6b');

    // Montmartre Hill wooded slope on far left
    poly([
      [0, 198], [48, 172], [118, 152], [176, 158], [244, 182], [294, 212], [294, 360], [0, 360]
    ], '#3b3954');

    // Iconic pearly-white Sacre-Coeur Basilica crowning Montmartre (cx=124)
    const sx = 124, sy = 154;
    rect(sx - 28, sy - 16, 56, 22, '#e8dcc6');
    rect(sx - 26, sy - 14, 52, 6, '#fff5e0');
    // Flanking minor Byzantine domes
    oval(sx - 18, sy - 18, 8, 10, '#f5ebd6');
    oval(sx + 18, sy - 18, 8, 10, '#f5ebd6');
    rect(sx - 19, sy - 30, 2, 4, '#fff5e0');
    rect(sx + 17, sy - 30, 2, 4, '#fff5e0');
    // Tall central elongated Sacre-Coeur dome & lantern spire
    rect(sx - 10, sy - 28, 20, 14, '#e8dcc6');
    oval(sx, sy - 30, 11, 15, '#fff5e0');
    oval(sx - 3, sy - 32, 4, 9, '#ffffff');
    rect(sx - 1, sy - 50, 2, 8, '#fff5e0');
    // Tiny arched colonnade along facade
    for (let x = sx - 22; x <= sx + 18; x += 8) rect(x, sy - 8, 4, 8, '#6e6273');

    // Classic crimson Moulin Rouge windmill on Montmartre's lower right slope (cx=206)
    const mx = 206, my = 176;
    poly([[mx - 9, my], [mx - 5, my - 22], [mx + 5, my - 22], [mx + 9, my]], '#a82834', ink);
    rect(mx - 4, my - 10, 8, 6, '#ffd670');
    oval(mx, my - 22, 6, 4, '#c93842');
    // Crossed windmill sails
    line(mx - 14, my - 34, mx + 14, my - 10, '#d9454f', 2);
    line(mx + 14, my - 34, mx - 14, my - 10, '#d9454f', 2);
    rect(mx - 2, my - 24, 4, 4, '#ffd670');
  }

  function seineRiver(g) {
    const { rect, ctx, line } = g;
    // Deep Seine indigo-teal twilight water bands (y=356..494)
    const bands = [
      '#1e2d4a', '#243859', '#2b4569', '#355378',
      '#466182', '#586d8a', '#344768', '#1e2a45'
    ];
    for (let y = 356; y <= 492; y++) {
      const idx = Math.min(bands.length - 1, Math.floor((y - 356) / 17));
      rect(0, y, 1280, 1, bands[idx]);
      if (idx > 0 && (y - 356) % 17 < 5) {
        for (let x = 0; x < 1280; x += 22) {
          if (hash(x, y) < 0.45) rect(x, y, 13, 1, bands[idx - 1]);
        }
      }
    }
    // Horizontal Seine river ripple strokes
    for (let i = 0; i < 1650; i++) {
      const x = round(hash(i, 71) * 1280);
      const y = 360 + round(hash(i, 23) * 124);
      ctx.globalAlpha = i % 3 ? 0.20 : 0.11;
      rect(x, y, 4 + (i % 16), 1, i % 2 ? '#9fb8d4' : '#131d33');
    }
    // Broad honey-amber sunset & bridge lamp reflection column across the Seine
    for (let i = 0; i < 280; i++) {
      const u = hash(i, 83);
      const rx = 140 + round(hash(i, 17) * 1100);
      ctx.globalAlpha = 0.44 - u * 0.28;
      rect(rx, 366 + round(u * 112), 4 + (i % 15), 1, (i % 3 === 0) ? '#f2a47e' : '#ffd670');
    }
    // Vertical glowing reflections of Eiffel Tower, Louvre Pyramid & Notre-Dame
    for (let i = 0; i < 120; i++) {
      const y = 372 + round(hash(i, 31) * 106);
      ctx.globalAlpha = 0.30;
      rect(294 + round((hash(i, 5) - 0.5) * 70), y, 6 + (i % 12), 2, '#ffd670');
      rect(550 + round((hash(i, 9) - 0.5) * 90), y, 5 + (i % 10), 2, '#ffe39c');
      rect(1112 + round((hash(i, 13) - 0.5) * 100), y, 5 + (i % 10), 2, '#f2b87e');
    }
    // Shadow band directly under the Left Bank limestone quay wall
    ctx.globalAlpha = 0.52;
    rect(0, 478, 1280, 10, '#12182b');
    ctx.globalAlpha = 1;
    line(0, 356, 1280, 356, '#e0c69b');

    // Cut cream-grey Parisian limestone river quay wall (y=486..514)
    rect(0, 486, 1280, 28, '#877d73');
    rect(0, 486, 1280, 2, '#1c1724');
    for (let row = 0; row < 4; row++) {
      const ry = 489 + row * 6;
      const off = (row & 1) ? 16 : 0;
      for (let x = -off; x < 1280; x += 32) {
        rect(x, ry, 30, 5, (x + row * 9) % 64 === 0 ? '#a89d90' : '#968b7f');
        rect(x, ry, 30, 1, '#cfc3b2');
        rect(x + 30, ry, 2, 5, '#59514b');
      }
    }
    // Iron river mooring rings (anneaux) bolted into the limestone quay
    for (let x = 76; x < 1240; x += 140) {
      if (x > 570 && x < 690) continue;
      rect(x, 496, 6, 6, '#1c1724');
      rect(x + 1, 497, 4, 4, '#59514b');
      rect(x + 2, 498, 2, 2, '#877d73');
    }
    // Waterline foam glint at base of limestone quay
    for (let x = 6; x < 1280; x += 24) {
      rect(x, 485, 9 + (x % 8), 1, '#c8d6e6');
    }
  }

  function parisPlazaMedallion(g, cx, cy) {
    const { rect, oval, poly, line, ink } = g;
    // Ornate Parisian compass rose & golden fleur-de-lis plaza mosaic (cx=630, cy=648)
    oval(cx, cy, 88, 36, '#363a4a');
    oval(cx, cy, 84, 34, '#e8dcc6');
    oval(cx, cy, 76, 30, '#4a586e');
    oval(cx, cy, 72, 28, '#c9bda8');
    // 12 radial Parisian compass rays (alternating burgundy & slate-blue)
    for (let i = 0; i < 12; i++) {
      const a = (Math.PI * 2 * i) / 12;
      const x1 = cx + round(Math.cos(a) * 28);
      const y1 = cy + round(Math.sin(a) * 11);
      const x2 = cx + round(Math.cos(a) * 72);
      const y2 = cy + round(Math.sin(a) * 28);
      line(x1, y1, x2, y2, i % 2 ? '#4a586e' : '#8f2938', 2);
      rect(x2 - 2, y2 - 1, 4, 2, '#ffd670');
    }
    // Central royal-navy medallion framing a stylized golden Fleur-de-lis
    oval(cx, cy, 34, 15, ink);
    oval(cx, cy, 32, 14, '#2b3b5c');
    oval(cx, cy, 27, 11, '#1e2a45');
    // Fleur-de-lis central spearhead & curved side petals
    poly([[cx, cy - 9], [cx + 5, cy], [cx, cy + 8], [cx - 5, cy]], '#ffd670');
    oval(cx - 11, cy - 1, 6, 3, '#ffd670');
    oval(cx + 11, cy - 1, 6, 3, '#ffd670');
    rect(cx - 9, cy + 2, 18, 2, '#f5ebd6');
    rect(cx - 2, cy - 5, 4, 8, '#fff5d6');
  }

  function promenadeAndPier(g) {
    const { rect, frame, paving, shadow } = g;
    paving(512);
    // Raised cream Haussmann limestone quay coping curb (y=504..514)
    rect(0, 504, 1280, 10, '#857b72');
    rect(0, 504, 1280, 3, '#f2e8d5');
    for (let x = 0; x < 1280; x += 28) rect(x, 508, 26, 5, '#b8ae9e');

    // Classic Parisian dark-granite paves cobble border (y=514..540)
    for (let y = 515; y < 540; y += 7) {
      const off = ((y / 7) | 0) % 2 ? 7 : 0;
      for (let x = -off; x < 1280; x += 14) {
        const k = hash(x, y);
        rect(x, y, 13, 6, k > 0.6 ? '#7d7874' : (k > 0.25 ? '#6b6764' : '#575454'));
        rect(x, y, 12, 1, '#a39c96');
      }
    }
    rect(0, 540, 1280, 3, '#474345');
    rect(0, 543, 1280, 2, '#e8dcc6');

    // Ceremonial Left Bank pale-limestone & slate inlay promenade band (y=614..658)
    rect(0, 612, 1280, 2, '#4a586e');
    for (let y = 614; y < 658; y += 11) {
      const off = ((y / 11) | 0) % 2 ? 16 : 0;
      for (let x = -off; x < 1280; x += 32) {
        const k = hash(x, y);
        rect(x, y, 31, 10, k > 0.55 ? '#b8afa2' : '#a89f93');
        rect(x, y, 30, 1, '#e8dcc6');
      }
    }
    rect(0, 658, 1280, 2, '#e8dcc6');
    rect(0, 660, 1280, 2, '#4a586e');

    // Scattered warm autumn plane-tree leaves on the cobblestones
    for (let i = 0; i < 110; i++) {
      const px = round(hash(i, 37) * 1268) + 6;
      const py = 524 + round(hash(i, 53) * 184);
      rect(px, py, 2, 1, (i % 3 === 0) ? '#e6c56c' : '#c98849');
    }

    // Ornate Parisian Compass & Fleur-de-lis Medallion (cx=630, cy=648)
    parisPlazaMedallion(g, 630, 648);

    // Central Cut-Limestone Seine Viewing Quai Pier (x=584..676, y=456..532)
    shadow(632, 492, 54, 24);
    frame(584, 456, 92, 76, '#877d73');
    // Flagstone landing slabs
    for (let r = 0; r < 9; r++) {
      const sy = 458 + r * 8;
      const off = (r & 1) ? 14 : 0;
      for (let x = 586; x < 674; x += 22) {
        const w = Math.min(20, 674 - x);
        rect(x, sy, w, 7, ((x + off) % 44 === 0) ? '#d9ceb8' : '#c9bda8');
        rect(x, sy, w, 1, '#f5ebd6');
      }
    }
    // Limestone steps transition at bottom of viewing pier (y=520..532)
    rect(588, 520, 84, 4, '#f2e8d5');
    rect(588, 524, 84, 2, '#645d59');
    rect(588, 526, 84, 4, '#e0d4be');
    rect(588, 530, 84, 2, '#645d59');
    // Low limestone parapet & dark-green Art Nouveau railing posts along pier edges
    for (const x of [584, 674]) {
      rect(x - 2, 456, 5, 72, '#1f4739');
      rect(x - 1, 456, 2, 72, '#3f8578');
      for (const y of [454, 486, 518]) {
        frame(x - 4, y - 3, 10, 14, '#cfc3ae');
        rect(x - 3, y - 4, 8, 4, '#1f4739');
        rect(x - 2, y - 6, 6, 3, '#ffd670');
      }
    }
    // Front iron safety rail across north edge of pier
    rect(586, 456, 88, 3, '#1f4739');
    rect(586, 456, 88, 1, '#65b3a3');
  }

  function arcDeTriompheAndChamps(g) {
    const { rect, frame, block, arch, cluster, sign, p } = g;
    // Golden-hour Champs-Elysees chestnut tree groves framing the western avenue
    for (let i = 0; i < 12; i++) {
      cluster(10 + i * 15, 296 + (i % 3) * 14, 14 + (i % 4), p.leaves, i + 17);
    }

    // Monumental Arc de Triomphe (x=34..144, y=196..320) in warm cream Parisian limestone
    const ax = 36, ay = 198, aw = 104, ah = 122;
    block(ax, ay, aw, ah, '#e8dcc6', '#9e907d', '#fff3d6', 10);
    // Upper attic parapet & sculpted relief frieze
    rect(ax - 3, ay - 6, aw + 6, 8, '#f5ebd6');
    rect(ax - 3, ay + 2, aw + 6, 3, '#9e907d');
    rect(ax + 4, ay + 12, aw - 8, 8, '#d4c5ab');
    for (let x = ax + 8; x < ax + aw - 8; x += 10) {
      rect(x, ay + 13, 6, 6, '#b8a88e');
      rect(x + 1, ay + 14, 4, 3, '#f5ebd6');
    }
    // Cornice ledge & sculpted medallions flanking the grand arch
    rect(ax - 2, ay + 24, aw + 4, 4, '#f5ebd6');
    rect(ax - 2, ay + 28, aw + 4, 2, '#857766');
    // Left & right high-relief sculpture panels (La Marseillaise)
    for (const px of [ax + 8, ax + aw - 24]) {
      frame(px, ay + 38, 16, 28, '#cfc1a9', '#857766');
      rect(px + 3, ay + 42, 10, 18, '#f2e6cf');
      frame(px, ay + 74, 16, 38, '#d9cbb3', '#857766');
      rect(px + 4, ay + 80, 8, 26, '#fff3d6');
    }
    // Grand central barrel vault arch with coffered interior shadow & Eternal Flame
    arch(ax + 52, ay + ah, 46, 82, '#2d334a', '#cfc1a9', '#524b52');
    // Warm golden Eternal Flame glowing at center base of the arch
    rect(ax + 48, ay + ah - 8, 8, 5, '#4a413b');
    rect(ax + 50, ay + ah - 13, 4, 6, '#ff9838');
    rect(ax + 51, ay + ah - 15, 2, 5, '#fff5bd');

    // Low Champs-Elysees stone balustrade & trees along riverbank
    rect(0, 326, 184, 30, '#d9cbb3');
    for (let x = 8; x < 176; x += 22) {
      frame(x, 332, 14, 18, '#252638');
      rect(x + 2, 334, 10, 14, '#ffd670');
    }
    for (let i = 0; i < 6; i++) {
      cluster(14 + i * 32, 336 + (i % 2) * 6, 13, p.leaves, i + 71);
    }
    sign(88, 308, 'CHAMPS-ELYSEES', '#252638', '#ffd670', 1);
  }

  function eiffelTowerAndChampDeMars(g) {
    const { rect, poly, line, oval, cluster, sign, p, ink } = g;
    const cx = 294;
    const baseY = 342;

    // Distant twilight Parisian boulevard foliage behind Champ de Mars
    rect(180, 310, 240, 46, '#2f3d42');
    for (let tx = 186; tx <= 416; tx += 22) {
      cluster(tx, 314 + (tx % 5), 14, p.leaves, tx + 31);
    }

    // Iconic Eiffel Tower sweeping iron silhouette from y=342 up to summit y=24!
    // Outer sweeping profile (warm bronze-iron lit by golden hour)
    const ironDark = '#302733';
    const ironMid = '#5c474a';
    const ironLit = '#9c7863';
    const ironGold = '#ffd670';

    // Four curved pier legs from base (y=342, halfW=76) up to 1st deck (y=266, halfW=46)
    poly([
      [cx - 76, baseY], [cx - 46, 266], [cx - 28, 266], [cx - 48, baseY]
    ], ironMid, ink);
    poly([
      [cx + 76, baseY], [cx + 46, 266], [cx + 28, 266], [cx + 48, baseY]
    ], ironDark, ink);
    // Sunlit left inner bevel on legs
    poly([[cx - 72, baseY], [cx - 44, 266], [cx - 38, 266], [cx - 64, baseY]], ironLit);
    poly([[cx + 48, baseY], [cx + 30, 266], [cx + 34, 266], [cx + 54, baseY]], ironMid);

    // Ornate curved grand base arch connecting the outer piers
    for (let dx = -48; dx <= 48; dx++) {
      const t = dx / 48;
      const archY = round(290 + t * t * 44);
      rect(cx + dx, archY, 1, 6, ironMid);
      rect(cx + dx, archY, 1, 2, ironLit);
      if ((dx & 3) === 0) rect(cx + dx, archY - 4, 1, 4, ironDark);
    }

    // 1st deck -> 2nd deck tapering lattice section (y=266..204)
    poly([
      [cx - 44, 266], [cx - 25, 204], [cx - 12, 204], [cx - 26, 266]
    ], ironMid, ink);
    poly([
      [cx + 44, 266], [cx + 25, 204], [cx + 12, 204], [cx + 26, 266]
    ], ironDark, ink);
    poly([[cx - 41, 266], [cx - 23, 204], [cx - 19, 204], [cx - 36, 266]], ironLit);

    // 2nd deck -> Summit tapering tall needle spire (y=204..74)
    poly([
      [cx - 22, 204], [cx - 9, 76], [cx + 9, 76], [cx + 22, 204]
    ], ironMid, ink);
    poly([
      [cx - 20, 204], [cx - 8, 76], [cx - 1, 76], [cx - 6, 204]
    ], ironLit);
    // Open sky gaps down the center of the upper shaft
    for (let y = 90; y < 194; y += 16) {
      const gapW = Math.max(2, round((y - 76) * 0.14));
      rect(cx - (gapW >> 1), y, gapW, 10, '#efa872');
    }

    // Crisp X-shaped wrought-iron lattice trussing up the entire tower
    for (let y = 84; y < 200; y += 14) {
      const halfW = round(9 + (y - 76) * 0.10);
      line(cx - halfW, y, cx + halfW, y + 12, ironDark, 1);
      line(cx + halfW, y, cx - halfW, y + 12, ironDark, 1);
      rect(cx - halfW, y, halfW * 2, 1, ironLit);
    }
    for (let y = 212; y < 262; y += 12) {
      const halfW = round(25 + (y - 204) * 0.30);
      line(cx - halfW, y, cx - halfW + 14, y + 12, ironDark, 1);
      line(cx + halfW, y, cx + halfW - 14, y + 12, ironDark, 1);
      rect(cx - halfW, y, halfW * 2, 1, ironDark);
    }
    for (let y = 274; y < 334; y += 14) {
      const halfW = round(46 + (y - 266) * 0.38);
      line(cx - halfW, y, cx - halfW + 20, y + 14, ironDark, 1);
      line(cx + halfW, y, cx + halfW - 20, y + 14, ironDark, 1);
    }

    // 1st Observation Deck (y=260..272) with warm golden architectural lighting
    rect(cx - 50, 260, 100, 12, ink);
    rect(cx - 48, 262, 96, 8, ironMid);
    rect(cx - 48, 262, 96, 2, ironGold);
    for (let x = cx - 44; x <= cx + 42; x += 6) rect(x, 265, 3, 3, '#ffe39c');

    // 2nd Observation Deck (y=198..208)
    rect(cx - 30, 198, 60, 10, ink);
    rect(cx - 28, 200, 56, 6, ironMid);
    rect(cx - 28, 200, 56, 2, ironGold);
    for (let x = cx - 24; x <= cx + 22; x += 6) rect(x, 203, 3, 2, '#ffe39c');

    // 3rd Summit Observation Platform, Cupola & Broadcast Spire reaching y=24!
    rect(cx - 14, 70, 28, 8, ink);
    rect(cx - 12, 72, 24, 4, ironLit);
    rect(cx - 10, 73, 20, 2, '#ffe39c');
    rect(cx - 9, 58, 18, 12, ironMid);
    rect(cx - 6, 60, 12, 6, '#ffd670');
    oval(cx, 56, 8, 5, ironDark);
    oval(cx, 55, 6, 3, ironLit);
    // Tall slender antenna mast rising to y=24
    rect(cx - 3, 44, 6, 12, ironDark);
    rect(cx - 2, 34, 4, 12, ironMid);
    rect(cx - 1, 24, 2, 16, ironLit);
    rect(cx - 2, 24, 4, 3, '#ffe8a3');

    // Lush Champ de Mars manicured hedges & trees at the base of the tower (x=184..410)
    rect(184, 340, 228, 16, '#2b4d34');
    rect(184, 340, 228, 3, '#588a4e');
    for (let i = 0; i < 11; i++) {
      cluster(192 + i * 21, 336 + (i % 2) * 5, 13 + (i % 3), p.leaves, i + 23);
    }
    sign(cx, 326, 'TOUR EIFFEL', '#252638', '#ffd670', 1);
  }

  function louvreAndPyramid(g) {
    const { rect, frame, block, poly, line, sign, ink } = g;
    // Grand U-shaped Palais du Louvre limestone Renaissance wings (x=422..676)
    const wings = [
      [422, 238, 66, 114],  // West Denon Pavilion
      [486, 256, 128, 96],  // Central Cour Napoleon Wing
      [612, 238, 66, 114]   // East Richelieu Pavilion
    ];
    for (let i = 0; i < wings.length; i++) {
      const [x, y, w, h] = wings[i];
      block(x, y, w, h, '#e8dcc6', '#9e907d', '#fff5e0', 7);
      // Slate blue-gray Mansard pavilion roof with gold ridge
      poly([[x - 3, y + 2], [x + 8, y - 18], [x + w - 8, y - 18], [x + w + 3, y + 2]], '#4a586e', ink);
      poly([[x + 1, y], [x + 10, y - 15], [x + w - 10, y - 15], [x + w - 1, y]], '#657894');
      rect(x + 8, y - 20, w - 16, 3, '#ffd670');
      // Dormer windows in Mansard roof
      for (let dx = x + 14; dx < x + w - 16; dx += 18) {
        frame(dx, y - 11, 8, 9, '#ffd670', '#313b4d');
      }
      // Classical arched limestone colonnade & warm amber windows
      for (let row = 0; row < 3; row++) {
        const wy = y + 10 + row * 28;
        for (let wx = x + 8; wx < x + w - 10; wx += 14) {
          frame(wx, wy, 9, 18, '#252638');
          rect(wx + 2, wy + 2, 5, 14, row === 2 ? '#ffb85c' : '#ffd670');
          rect(wx + 4, wy + 2, 1, 14, '#7d6654');
        }
      }
      // Classical triangular pediment over center of each pavilion
      if (i !== 1) {
        const pcx = x + (w >> 1);
        poly([[pcx - 18, y + 6], [pcx, y - 4], [pcx + 18, y + 6]], '#f5ebd6', ink);
      }
    }

    // Cour Napoleon limestone plaza & turquoise reflecting pools flanking the Pyramid
    rect(456, 336, 188, 18, '#cfc3ae');
    rect(468, 342, 42, 6, '#355378');
    rect(590, 342, 42, 6, '#355378');
    rect(472, 344, 34, 2, '#ffd670');
    rect(594, 344, 34, 2, '#ffd670');

    // Mini glass pyramids flanking the grand center pyramid
    for (const mx of [490, 610]) {
      poly([[mx - 14, 344], [mx, 326], [mx + 14, 344]], '#5e88a8', ink);
      poly([[mx - 11, 343], [mx, 329], [mx + 1, 343]], '#96c4de');
      line(mx, 326, mx, 344, '#ffe39c', 1);
    }

    // Iconic glowing Louvre Glass Pyramid (cx=550, base y=346, apex y=274)
    const px = 550, pyTop = 274, pyBot = 346, halfW = 54;
    // Left sunlit glass face & right twilight glass face
    poly([[px - halfW, pyBot], [px, pyTop], [px + halfW, pyBot]], '#3c5e7d', ink);
    poly([[px - halfW + 2, pyBot - 1], [px, pyTop + 2], [px + 6, pyBot - 1]], '#6da1c2');
    // Warm golden interior glow shining up through the pyramid glass
    poly([[px - 34, pyBot - 1], [px, pyTop + 28], [px + 34, pyBot - 1]], '#e8b664');
    poly([[px - 22, pyBot - 1], [px, pyTop + 42], [px + 22, pyBot - 1]], '#ffe599');
    // Crisp diamond steel lattice grid across pyramid facets
    for (let i = 1; i <= 5; i++) {
      const f = i / 6;
      const ly = round(pyTop + (pyBot - pyTop) * f);
      const lw = round(halfW * f);
      line(px - lw, ly, px + lw, ly, '#252638', 1);
      line(px - lw, ly, px + round(halfW * (1 - f)), pyBot, '#252638', 1);
      line(px + lw, ly, px - round(halfW * (1 - f)), pyBot, '#252638', 1);
    }
    // Bright sunlit edge highlight along left ridge
    line(px - halfW, pyBot, px, pyTop, '#fff5d6', 1);
    line(px + halfW, pyBot, px, pyTop, '#1c1724', 1);
    sign(550, 346, 'LOUVRE', '#252638', '#ffd670', 1);
  }

  function haussmannBoulevard(g) {
    const { rect, frame, block, poly, awning, sign, ink } = g;
    // Iconic cream-stone Haussmann apartment facades with Mansard roofs & balconies (x=682..950)
    const buildings = [
      [682, 232, 66, 122, '#a82834'],
      [750, 220, 68, 134, '#3f8578'],
      [820, 228, 64, 126, '#2b4778'],
      [886, 236, 62, 118, '#a82834']
    ];
    for (let i = 0; i < buildings.length; i++) {
      const [x, y, w, h, awnCol] = buildings[i];
      // Cream limestone ashlar facade
      block(x, y, w, h, '#e8dcc6', '#9e907d', '#fff3d6', 6);
      // Blue-gray zinc Mansard roof with terracotta chimney pots
      poly([[x - 2, y + 2], [x + 6, y - 16], [x + w - 6, y - 16], [x + w + 2, y + 2]], '#4a586e', ink);
      poly([[x + 2, y], [x + 8, y - 13], [x + w - 8, y - 13], [x + w - 2, y]], '#687b99');
      // Chimneys along ridge
      for (const chx of [x + 12, x + w - 18]) {
        rect(chx, y - 24, 6, 10, '#857766');
        rect(chx + 1, y - 27, 2, 4, '#c96d49');
        rect(chx + 4, y - 27, 2, 4, '#c96d49');
      }
      // Roof dormer windows
      for (let dx = x + 10; dx < x + w - 12; dx += 18) {
        frame(dx, y - 10, 8, 9, '#ffd670', '#313b4d');
      }
      // Tall Parisian French windows across 3 upper stories
      for (let floor = 0; floor < 3; floor++) {
        const wy = y + 8 + floor * 26;
        for (let wx = x + 7; wx < x + w - 10; wx += 15) {
          frame(wx, wy, 10, 18, '#252638');
          const lit = ((wx + floor + i) % 3 !== 0);
          rect(wx + 2, wy + 2, 6, 14, lit ? '#ffd670' : '#3a4663');
          rect(wx + 4, wy + 2, 2, 14, '#594c47');
        }
        // Continuous wrought-iron Haussmann balcony on 1st & 3rd upper floors
        if (floor === 0 || floor === 2) {
          rect(x + 2, wy + 13, w - 4, 2, ink);
          rect(x + 2, wy + 18, w - 4, 2, '#9e907d');
          for (let bx = x + 4; bx < x + w - 4; bx += 5) {
            rect(bx, wy + 14, 1, 4, '#252638');
          }
        }
      }
      // Ground-floor Parisian bookshop / cafe storefront with striped awning
      rect(x + 4, y + h - 30, w - 8, 28, '#252638');
      rect(x + 6, y + h - 24, w - 12, 20, '#ffcb6b');
      awning(x + 4, y + h - 32, w - 8, 8, awnCol, '#fff3d6');
    }
    sign(816, 334, 'HAUSSMANN', '#252638', '#fff3d6', 1);
  }

  function notreDameCathedral(g) {
    const { rect, frame, block, poly, oval, arch, line, cluster, sign, p, ink } = g;
    const cx = 1112;

    // Eastern flying buttresses & nave roof extending right on Ile de la Cite
    block(1174, 232, 92, 118, '#d9cbb3', '#8c7e6d', '#f5ebd6', 6);
    poly([[1176, 232], [1186, 208], [1258, 208], [1268, 232]], '#4a586e', ink);
    for (let x = 1186; x <= 1254; x += 16) {
      rect(x, 224, 5, 120, '#cfc1a9');
      line(x, 240, x - 12, 228, '#f5ebd6', 2);
      line(x, 268, x - 12, 256, '#f5ebd6', 2);
      frame(x + 6, 246, 8, 24, '#252638');
      rect(x + 8, 248, 4, 20, '#d97854');
    }

    // Slender Gothic central fleche spire rising cleanly to y=102!
    poly([[cx - 8, 206], [cx, 102], [cx + 8, 206]], '#3f8578', ink);
    line(cx, 102, cx, 206, '#65b3a3', 1);
    rect(cx - 10, 178, 20, 4, '#2b5e54');
    rect(cx - 6, 152, 12, 3, '#ffd670');
    rect(cx - 2, 100, 4, 6, '#ffd670');

    // Main West Facade limestone body (x=1042..1182, y=206..350)
    block(1042, 206, 140, 144, '#e8dcc6', '#9e907d', '#fff3d6', 8);

    // Iconic Twin Flat-Topped Gothic Bell Towers (y=154..216)
    for (const tx of [1042, 1138]) {
      block(tx, 154, 44, 58, '#e8dcc6', '#9e907d', '#fff3d6', 7);
      // Tall twin louvered lancet belfry arches
      for (const lx of [tx + 8, tx + 24]) {
        arch(lx + 5, 204, 11, 38, '#2b324a', '#cfc1a9', '#4a586e');
        for (let ly = 176; ly < 200; ly += 4) rect(lx + 2, ly, 7, 1, '#6e6258');
      }
      // Crown balustrade filigree along top of each tower
      rect(tx - 2, 152, 48, 4, '#f5ebd6');
      for (let bx = tx; bx < tx + 44; bx += 6) rect(bx, 150, 3, 3, '#fff5e0');
    }

    // Open Gothic colonnade gallery connecting the twin towers (y=204..226)
    rect(1086, 208, 52, 18, '#363d54');
    for (let x = 1088; x <= 1134; x += 6) {
      rect(x, 208, 3, 18, '#f5ebd6');
    }

    // Glowing Great Stained-Glass Rose Window (cx=1112, cy=254)
    oval(cx, 254, 18, 18, ink);
    oval(cx, 254, 16, 16, '#2b4778');
    oval(cx, 254, 12, 12, '#c93848');
    oval(cx, 254, 7, 7, '#ffd670');
    oval(cx, 254, 3, 3, '#fff8de');
    // Radial stone tracery spokes on rose window
    line(cx - 16, 254, cx + 16, 254, '#252638', 1);
    line(cx, 238, cx, 270, '#252638', 1);
    line(cx - 11, 243, cx + 11, 265, '#252638', 1);
    line(cx + 11, 243, cx - 11, 265, '#252638', 1);
    // Flanking Gothic lancet windows
    for (const lx of [1062, 1162]) {
      arch(lx, 276, 18, 40, '#4a6494', '#cfc1a9', '#252638');
      rect(lx - 3, 248, 6, 22, '#ffd670');
    }

    // Gallery of Kings sculptural frieze band (y=282..298)
    rect(1042, 282, 140, 14, '#d4c5ab');
    for (let x = 1046; x < 1178; x += 6) {
      rect(x, 284, 3, 10, '#f5ebd6');
      rect(x + 3, 284, 3, 10, '#786c5e');
    }

    // Three Recessed Pointed Gothic Entrance Portals (y=302..350)
    arch(1066, 350, 26, 44, '#2b2433', '#cfc1a9', '#6b6054');
    arch(1112, 350, 32, 48, '#ffd670', '#f5ebd6', '#4a3d38');
    arch(1158, 350, 26, 44, '#2b2433', '#cfc1a9', '#6b6054');
    rect(1111, 316, 2, 34, '#362d2a');

    // Ile de la Cite riverside plane trees flanking Notre-Dame
    for (const tx of [968, 994, 1022, 1218, 1248, 1270]) {
      cluster(tx, 336 + (tx % 7), 15, p.leaves, tx);
    }
    sign(cx, 338, 'NOTRE-DAME', '#252638', '#ffd670', 1);
  }

  function seineBridges(g) {
    const { rect, frame, poly, oval, sign, ink } = g;

    // 1. Ornate Belle Epoque Pont Alexandre III (x=162..648, y=364..418)
    // Single graceful low cream-stone & verdigris steel arch spanning the Seine
    for (let x = 186; x <= 624; x++) {
      const u = (x - 405) / 219;
      const archBottom = round(394 + u * u * 26);
      rect(x, 384, 1, archBottom - 384, '#3f8578');
      rect(x, archBottom - 3, 1, 3, '#1f4739');
      rect(x, archBottom - 5, 1, 2, '#ffd670');
    }
    // Gilded royal keystone cartouche at arch crown (cx=405)
    oval(405, 392, 14, 7, '#b88228');
    oval(405, 391, 10, 5, '#ffd670');
    rect(403, 388, 4, 6, '#fff8de');

    // Cream limestone bridge deck & sculpted Belle Epoque balustrade
    rect(162, 380, 486, 8, '#e8dcc6');
    rect(162, 380, 486, 2, '#fff5e0');
    rect(162, 386, 486, 2, '#877d73');
    rect(162, 372, 486, 2, '#cfc3ae');
    for (let x = 166; x < 644; x += 12) rect(x, 374, 3, 6, '#9e907d');

    // Ornate golden Beaux-Arts candelabra streetlamps along Pont Alexandre III
    for (let x = 224; x <= 586; x += 52) {
      rect(x, 360, 2, 20, '#1f4739');
      rect(x - 4, 362, 10, 2, '#3f8578');
      oval(x - 4, 359, 2, 2, '#ffd670');
      oval(x + 5, 359, 2, 2, '#ffd670');
      oval(x + 1, 356, 3, 3, '#fff5d6');
    }

    // Four grand limestone bridge pylons topped with gleaming gilded Pegasus statues!
    for (const px of [170, 622]) {
      // Lower pier descending into water
      frame(px - 2, 384, 24, 34, '#cfc3ae');
      rect(px + 2, 386, 6, 30, '#f5ebd6');
      rect(px - 4, 416, 28, 3, '#b8cde0');
      // Tall stone pylon pedestal rising above deck
      frame(px + 2, 338, 16, 46, '#e8dcc6');
      rect(px + 4, 340, 5, 42, '#fff5e0');
      rect(px, 336, 20, 4, '#f5ebd6');
      // Gleaming gilded winged Pegasus sculpture atop pylon
      poly([[px + 2, 336], [px + 7, 322], [px + 16, 326], [px + 18, 336]], '#d9a441', ink);
      poly([[px + 6, 328], [px + 15, 316], [px + 18, 326]], '#ffd670');
      rect(px + 8, 320, 4, 4, '#fff8de');
    }
    sign(405, 404, 'PONT ALEXANDRE III', '#1f4739', '#ffd670', 1);

    // 2. Historic multi-arch Pont Neuf on right (x=864..1280, y=366..414)
    rect(864, 376, 416, 12, '#e0d2ba');
    rect(864, 376, 416, 3, '#fff3d6');
    rect(864, 370, 416, 2, '#cfc1a9');
    for (let i = 0; i < 5; i++) {
      const ax = 876 + i * 80;
      // Stone semicircular cutwater pier (bec) in the Seine
      frame(ax - 8, 384, 16, 30, '#c4b69f');
      rect(ax - 6, 386, 5, 26, '#f2e6cf');
      rect(ax - 10, 412, 20, 2, '#b8cde0');
      // Rounded limestone arch spandrel between piers
      for (let dx = 8; dx < 72; dx++) {
        const u = (dx - 40) / 32;
        const h = round(6 + u * u * 18);
        rect(ax + dx, 386, 1, h, '#cfc1a9');
        rect(ax + dx, 386 + h - 2, 1, 2, '#6b6054');
      }
      // Dark-green Parisian bridge lamp post above each pier
      rect(ax - 1, 358, 2, 16, '#1f4739');
      oval(ax, 356, 3, 3, '#ffd670');
    }
    sign(1072, 392, 'PONT NEUF', '#4a586e', '#fff3d6', 1);
  }

  function leftBankBrasserie(g) {
    const { rect, frame, block, poly, awning, sign, shadow, ink } = g;
    // Iconic Left Bank corner Brasserie / Cafe framing the far left (x=-8..162)
    shadow(78, 534, 94, 14);
    // Warm cream Haussmann limestone upper floor & mahogany cafe ground floor
    block(-8, 418, 166, 114, '#e8dcc6', '#9e907d', '#fff3d6', 14);
    // Slate-blue Mansard roof overhang with dormers
    poly([[-10, 420], [8, 402], [154, 402], [170, 420]], '#4a586e', ink);
    poly([[-6, 418], [10, 405], [152, 405], [164, 418]], '#687b99');
    for (const dx of [26, 76, 124]) {
      frame(dx, 407, 14, 11, '#ffd670', '#313b4d');
    }
    // Upper glowing Haussmann windows with wrought-iron Juliette balconies
    for (const x of [14, 62, 110]) {
      frame(x, 428, 30, 28, '#252638');
      rect(x + 2, 430, 26, 24, '#ffd670');
      rect(x + 14, 430, 2, 24, '#4a3a35');
      rect(x + 2, 442, 26, 2, '#4a3a35');
      // Iron Juliette balcony railing
      rect(x - 2, 448, 34, 2, ink);
      for (let bx = x; bx < x + 30; bx += 5) rect(bx, 450, 1, 7, ink);
    }
    // Rich mahogany & brass Left Bank brasserie ground floor
    rect(0, 466, 156, 66, '#381a21');
    // Glowing brass-framed cafe picture windows & entrance door
    frame(10, 480, 42, 42, '#b88c4a', ink);
    rect(12, 482, 38, 38, '#ffcf70');
    rect(12, 482, 38, 10, '#e09648');
    frame(60, 478, 38, 52, '#b88c4a', ink);
    rect(62, 480, 34, 48, '#ffe08a');
    rect(78, 480, 2, 48, '#381a21');
    frame(106, 480, 42, 42, '#b88c4a', ink);
    rect(108, 482, 38, 38, '#ffcf70');
    rect(108, 482, 38, 10, '#e09648');
    // Striped burgundy & cream cafe awning across storefront
    awning(2, 468, 154, 12, '#a82834', '#fff3d6');
    // Sidewalk chalkboard menu easel tucked against facade
    frame(44, 514, 14, 18, '#1c1724');
    rect(46, 516, 10, 14, '#252638');
    rect(48, 519, 6, 1, '#fff3d6');
    rect(48, 522, 5, 1, '#ffd670');
    rect(48, 525, 6, 1, '#fff3d6');
    sign(78, 412, 'CAFE DE FLORE', '#2b1319', '#ffd670', 1);
    sign(116, 456, 'BRASSERIE', '#781d27', '#fff3d6', 1);
  }

  function promenadeDetails(g) {
    const { rect, frame, sign, cluster, p, ink } = g;
    // Iconic Parisian dark-green Art Nouveau cast-iron balustrade (leaving Viewing Pier x=582..678 open)
    const spans = [[166, 578], [682, 1272]];
    for (let s = 0; s < spans.length; s++) {
      const [left, right] = spans[s];
      rect(left, 496, right - left, 3, ink);
      rect(left, 496, right - left, 1, '#65b3a3');
      rect(left, 502, right - left, 2, '#1f4739');
      for (let x = left; x < right; x += 28) {
        frame(x, 494, 6, 20, '#1f4739');
        rect(x + 1, 495, 2, 16, '#3f8578');
        rect(x + 1, 492, 4, 3, '#ffd670');
        for (let b = x + 9; b < Math.min(right, x + 28); b += 6) {
          rect(b, 499, 2, 13, '#264f42');
        }
      }
    }
    sign(630, 444, 'QUAI DE LA SEINE', '#1f4739', '#ffd670', 1);

    // Foreground Left Bank flower & ivy beds framing the bottom edge of the promenade
    for (const fx of [18, 296, 492, 796, 1022, 1262]) {
      for (let j = -2; j <= 2; j++) {
        cluster(fx + j * 10, 714 + (j & 1) * 2, 9, p.flowers, fx + j);
        cluster(fx + j * 8, 715, 6, p.leaves, fx + j + 7);
      }
    }
  }

  PC.SceneComposer.defineBackdrop('paris', (composer, cfg) => {
    const draw = ctx => PC.StreetKit.painter(ctx, cfg.palette);
    composer.pass(1, 'golden-hour sky, Montmartre & Sacre-Coeur, River Seine, promenade and pier', ctx => {
      const g = draw(ctx);
      sky(g);
      seineRiver(g);
      promenadeAndPier(g);
    });
    composer.pass(2, 'Arc de Triomphe, Eiffel Tower, Louvre, Haussmann facades, Notre-Dame, bridges and Cafe de Flore', ctx => {
      const g = draw(ctx);
      arcDeTriompheAndChamps(g);
      eiffelTowerAndChampDeMars(g);
      louvreAndPyramid(g);
      haussmannBoulevard(g);
      notreDameCathedral(g);
      seineBridges(g);
      leftBankBrasserie(g);
    });
    composer.pass(3, 'green Art Nouveau riverside balustrade, pier plaque and foreground flower beds', ctx => {
      promenadeDetails(draw(ctx));
    });
  });
})(window);
