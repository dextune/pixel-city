/* Cairo desert-sunset panorama: Great Pyramids of Giza & Great Sphinx,
   Sahara dunes, Cairo Tower on Gezira Island, Citadel of Saladin &
   Mosque of Muhammad Ali, Islamic Cairo rooftops, Nile River,
   Qasr El Nil Bridge with twin bronze lions, El Fishawi Café & Felucca Pier. */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const hash = PC.MathUtils.hash2D;
  const round = Math.round;

  function sky(g) {
    const { ctx, rect, cloud, oval, poly } = g;
    // 10 dramatic Egyptian desert sunset bands from violet-indigo zenith to blazing apricot-gold
    const bands = [
      '#24193d', '#3a224d', '#572c54', '#7d394e', '#a64942',
      '#cc6239', '#e6823c', '#f5a54a', '#fcc768', '#ffe394'
    ];
    for (let i = 0; i < bands.length; i++) {
      rect(0, i * 19, 1280, 20, bands[i]);
      if (i > 0) PC.DrawUtils.drawDitherSeam(ctx, 0, i * 19 - 4, 1280, 4, bands[i], 0.56);
    }
    // Extend warm horizon glow down behind the Sahara dunes so no dark gap ever shows
    rect(0, 188, 1280, 172, '#ffe394');

    // Giant low amber desert sun descending behind the Giza plateau
    PC.SkyWaterKit.drawCelestialGlow(ctx, 248, 174, [
      { rx: 164, ry: 96, col: '#ffae4d', alpha: 0.16 },
      { rx: 108, ry: 68, col: '#ffc966', alpha: 0.24 },
      { rx: 64, ry: 48, col: '#ffe28a', alpha: 0.36 },
      { rx: 38, ry: 34, col: '#fff2ba', alpha: 0.55 }
    ]);
    oval(248, 174, 29, 28, '#ffe694');
    oval(248, 173, 22, 21, '#fff6cc');

    // Subtle twilight stars sparkling in the upper desert zenith
    for (let i = 0; i < 32; i++) {
      const sx = round(hash(i, 13) * 1260) + 10;
      const sy = round(hash(i, 31) * 64) + 5;
      rect(sx, sy, (i % 4 === 0) ? 2 : 1, 1, (i % 3 === 0) ? '#ffe8b8' : '#fff5e0');
    }

    // Warm sunset desert clouds rim-lit in blazing apricot & saffron gold
    const desertCloud = ['#6e3b54', '#cc6b4b', '#ffd07d'];
    const placements = [
      [84, 58, 70], [344, 76, 86], [516, 48, 66], [748, 62, 88],
      [944, 52, 76], [1162, 74, 82]
    ];
    for (let i = 0; i < placements.length; i++) {
      cloud(placements[i][0], placements[i][1], placements[i][2], desertCloud, placements[i][0]);
    }

    // Far rolling Sahara golden-amber desert dune ridges
    poly([
      [0, 216], [78, 198], [174, 210], [286, 196], [412, 214],
      [536, 208], [674, 220], [826, 202], [964, 186], [1114, 178],
      [1236, 188], [1280, 184], [1280, 360], [0, 360]
    ], '#c27e46');

    // Closer warm desert escarpment & Mokattam limestone plateau foothills
    poly([
      [0, 248], [110, 232], [238, 240], [386, 234], [520, 252],
      [664, 248], [798, 238], [912, 214], [1054, 208], [1192, 216],
      [1280, 212], [1280, 360], [0, 360]
    ], '#9e623c');
  }

  function nileRiver(g) {
    const { rect, ctx, line } = g;
    // Turquoise-lapis Nile water bands reflecting the blazing desert sunset (y=356..488)
    const bands = [
      '#245675', '#2a6282', '#336f8f', '#2b5e7a',
      '#224d69', '#1c3e59', '#17334a', '#13283b'
    ];
    for (let y = 356; y <= 488; y++) {
      const idx = Math.min(bands.length - 1, Math.floor((y - 356) / 17));
      rect(0, y, 1280, 1, bands[idx]);
      if (idx > 0 && (y - 356) % 17 < 5) {
        for (let x = 0; x < 1280; x += 22) {
          if (hash(x, y) < 0.45) rect(x, y, 13, 1, bands[idx - 1]);
        }
      }
    }
    // Horizontal Nile current ripple texture
    for (let i = 0; i < 1600; i++) {
      const x = round(hash(i, 71) * 1280);
      const y = 360 + round(hash(i, 23) * 120);
      ctx.globalAlpha = i % 3 ? 0.22 : 0.12;
      rect(x, y, 4 + (i % 16), 1, i % 2 ? '#73b3c4' : '#0d1e2e');
    }
    // Blazing desert-sun amber shimmer path pouring across western Nile (x=120..380)
    for (let i = 0; i < 220; i++) {
      const u = hash(i, 47);
      const spread = 60 + u * 130;
      const rx = 248 + round((hash(i, 19) - 0.5) * spread * 2);
      ctx.globalAlpha = 0.56 - u * 0.34;
      rect(rx, 360 + round(u * 120), 6 + (i % 18), 1, (i % 3 === 0) ? '#fff2ba' : '#ffb854');
    }
    // Warm golden reflections of Cairo Tower, Qasr El Nil Bridge & Citadel lights
    for (let i = 0; i < 150; i++) {
      const y = 372 + round(hash(i, 31) * 106);
      ctx.globalAlpha = 0.32;
      rect(584 + round((hash(i, 5) - 0.5) * 44), y, 5 + (i % 10), 2, '#ffd275');
      rect(890 + round((hash(i, 11) - 0.5) * 160), y, 5 + (i % 12), 2, '#f5a54a');
      rect(1120 + round((hash(i, 17) - 0.5) * 140), y, 6 + (i % 12), 2, '#ffd275');
    }
    // Deep shadow directly under the sandstone Corniche quay wall
    ctx.globalAlpha = 0.48;
    rect(0, 478, 1280, 10, '#0f1c29');
    ctx.globalAlpha = 1;
    line(0, 356, 1280, 356, '#f5b864');

    // Carved limestone sandstone Corniche quay wall (y=486..514)
    rect(0, 486, 1280, 26, '#9e7852');
    rect(0, 486, 1280, 2, '#1f1410');
    for (let row = 0; row < 3; row++) {
      const ry = 489 + row * 6;
      const off = (row & 1) ? 14 : 0;
      for (let x = -off; x < 1280; x += 28) {
        rect(x, ry, 26, 5, (x + row * 7) % 56 === 0 ? '#c49d6e' : '#ad855b');
        rect(x, ry, 26, 1, '#dfc08e');
        rect(x + 26, ry, 2, 5, '#5e4030');
      }
    }
    // Waterline foam glints along base of sandstone wall
    for (let x = 6; x < 1280; x += 24) {
      rect(x, 485, 9 + (x % 8), 1, '#b8e0e6');
    }
  }

  function islamicPlazaMosaic(g, cx, cy) {
    const { rect, oval, poly, line, ink } = g;
    // Ornate 8-pointed Islamic geometric star & Nile lotus mosaic medallion (cx=630, cy=648)
    oval(cx, cy, 90, 37, '#5e4030');
    oval(cx, cy, 86, 35, '#f2dbb1');
    oval(cx, cy, 78, 31, '#1e4263');
    oval(cx, cy, 73, 29, '#2b667a');
    // 16 inlaid sandstone & crimson perimeter mosaic tiles
    for (let i = 0; i < 16; i++) {
      const a = (Math.PI * 2 * i) / 16;
      const tx = cx + round(Math.cos(a) * 65);
      const ty = cy + round(Math.sin(a) * 26);
      rect(tx - 3, ty - 1, 6, 3, (i & 1) ? '#ffd275' : '#c93832');
    }
    // 8-pointed Rub el Hizb Islamic geometric star (two overlapping rotated squares)
    const ptsA = [];
    const ptsB = [];
    for (let i = 0; i < 4; i++) {
      const a1 = (Math.PI / 2) * i;
      const a2 = a1 + Math.PI / 4;
      ptsA.push([cx + round(Math.cos(a1) * 56), cy + round(Math.sin(a1) * 23)]);
      ptsB.push([cx + round(Math.cos(a2) * 56), cy + round(Math.sin(a2) * 23)]);
    }
    poly(ptsA, '#d99e32', ink);
    poly(ptsB, '#e8b84d', ink);
    // Inner radial star rays
    for (let i = 0; i < 8; i++) {
      const a = (Math.PI * 2 * i) / 8;
      const x1 = cx + round(Math.cos(a) * 18);
      const y1 = cy + round(Math.sin(a) * 7);
      const x2 = cx + round(Math.cos(a) * 52);
      const y2 = cy + round(Math.sin(a) * 21);
      line(x1, y1, x2, y2, i % 2 ? '#c93832' : '#1e4263', 2);
    }
    // Central lotus rosette medallion
    oval(cx, cy, 24, 10, ink);
    oval(cx, cy, 22, 9, '#1e4263');
    oval(cx, cy, 16, 6, '#4ba8b0');
    for (let i = 0; i < 8; i++) {
      const a = (Math.PI * 2 * i) / 8;
      oval(cx + round(Math.cos(a) * 10), cy + round(Math.sin(a) * 4), 4, 2, '#f5c768');
    }
    oval(cx, cy, 6, 3, '#fff0cf');
  }

  function promenadeAndPier(g) {
    const { rect, frame, paving, shadow } = g;
    paving(512);
    // Upper carved sandstone coping curb along the Nile Corniche
    rect(0, 504, 1280, 10, '#8f6c49');
    rect(0, 504, 1280, 3, '#f2dbb1');
    for (let x = 0; x < 1280; x += 24) rect(x, 508, 22, 5, '#c7a273');

    // Geometric terracotta & sandstone inlaid Corniche walkway strip (y=514..540)
    for (let y = 515; y < 540; y += 7) {
      const off = ((y / 7) | 0) % 2 ? 8 : 0;
      for (let x = -off; x < 1280; x += 16) {
        const k = hash(x, y);
        rect(x, y, 15, 6, k > 0.65 ? '#b8764b' : (k > 0.25 ? '#c79767' : '#a8764f'));
        rect(x, y, 14, 1, '#e8caa0');
      }
    }
    rect(0, 540, 1280, 3, '#5e4030');
    rect(0, 543, 1280, 2, '#f2dbb1');

    // Khan el-Khalili ceremonial sandstone & lapis-bordered bazaar avenue (y=612..652)
    rect(0, 610, 1280, 2, '#5e4030');
    for (let y = 612; y < 652; y += 10) {
      const off = ((y / 10) | 0) % 2 ? 16 : 0;
      for (let x = -off; x < 1280; x += 32) {
        const k = hash(x, y);
        rect(x, y, 31, 9, k > 0.55 ? '#d4b081' : '#bf986b');
        rect(x, y, 30, 1, '#f0d7ac');
      }
    }
    rect(0, 652, 1280, 2, '#f2dbb1');
    rect(0, 654, 1280, 2, '#5e4030');

    // Warm windblown desert sand flecks scattered across the sandstone flags
    for (let i = 0; i < 120; i++) {
      const px = round(hash(i, 37) * 1268) + 6;
      const py = 524 + round(hash(i, 53) * 186);
      rect(px, py, 2, 1, (i % 3 === 0) ? '#ffe8b8' : '#dfc08e');
    }

    // Ornate 8-pointed Islamic geometric star & lotus mosaic medallion
    islamicPlazaMosaic(g, 630, 648);

    // Timber & sandstone Nile Felucca Landing Pier (x=582..678, y=452..524)
    shadow(632, 484, 54, 24);
    frame(582, 452, 96, 70, '#5c3824');
    for (let i = 0; i < 10; i++) {
      rect(584, 454 + i * 7, 92, 6, i % 2 ? '#9c6c46' : '#b37f54');
      rect(584, 454 + i * 7, 92, 1, '#dbab7c');
      rect(588, 457 + i * 7, 2, 2, '#3b2418');
      rect(670, 457 + i * 7, 2, 2, '#3b2418');
    }
    // Mooring bollards with hammered brass finial caps & coiled hemp rope
    for (const x of [582, 676]) {
      for (const y of [450, 482, 512]) {
        frame(x - 4, y - 4, 10, 16, '#5c3824');
        rect(x - 3, y - 4, 8, 4, '#246b75');
        rect(x - 2, y - 6, 6, 3, '#f0b849');
      }
    }
  }

  function drawPyramid(g, cx, baseY, halfW, height, hasSmoothCap) {
    const { poly, line, rect, ink } = g;
    const apexY = baseY - height;
    const ridgeX = cx + round(halfW * 0.14);
    // Sunlit golden-ochre western face (left)
    poly([[cx - halfW, baseY], [cx, apexY], [ridgeX, baseY]], '#e0a552', ink);
    // Warm burnt-amber & violet-umber shaded eastern face (right)
    poly([[ridgeX, baseY], [cx, apexY], [cx + halfW, baseY]], '#7d4a3a', ink);

    // Horizontal stepped limestone masonry courses across both faces
    for (let y = apexY + 10; y < baseY - 2; y += 7) {
      const frac = (y - apexY) / height;
      const lx = round(cx - halfW * frac);
      const mx = round(cx + (ridgeX - cx) * frac);
      const rx = round(cx + halfW * frac);
      if (!hasSmoothCap || frac > 0.28) {
        line(lx + 1, y, mx - 1, y, '#c7873c');
        line(lx + 2, y + 1, mx - 1, y + 1, '#f5c775');
        line(mx + 1, y, rx - 1, y, '#5e342c');
      }
    }

    // Iconic smooth pale-limestone casing cap on Khafre's apex
    if (hasSmoothCap) {
      const capY = apexY + round(height * 0.28);
      const capLx = round(cx - halfW * 0.28);
      const capMx = round(cx + (ridgeX - cx) * 0.28);
      const capRx = round(cx + halfW * 0.28);
      poly([[capLx, capY], [cx, apexY], [capMx, capY]], '#f7e1b5', ink);
      poly([[capMx, capY], [cx, apexY], [capRx, capY]], '#b58867', ink);
      rect(capLx + 2, capY, capRx - capLx - 4, 2, '#5e342c');
    }
  }

  function gizaPyramidsAndSphinx(g) {
    const { rect, poly, line, oval, sign, ink } = g;
    // 1. Pyramid of Menkaure (westmost, smaller)
    drawPyramid(g, 56, 326, 68, 92, false);
    // 2. Soaring Pyramid of Khafre (with smooth original limestone cap!)
    drawPyramid(g, 184, 332, 128, 178, true);
    // 3. Monumental Great Pyramid of Khufu
    drawPyramid(g, 344, 338, 126, 162, false);

    // Rocky Giza limestone plateau terrace & sunlit desert ridge (y=316..356)
    poly([
      [0, 326], [88, 318], [198, 324], [326, 318], [456, 328],
      [464, 356], [0, 356]
    ], '#c79358');
    poly([
      [0, 338], [134, 332], [274, 336], [420, 334], [464, 356], [0, 356]
    ], '#a36e42');

    // Great Sphinx of Giza crouching proudly in front of Khafre & Khufu (x=236..352, y=288..342)
    // Lion hindquarter & muscular limestone back
    poly([[238, 338], [244, 314], [282, 310], [306, 314], [310, 338]], '#d69f5c', ink);
    poly([[244, 314], [282, 310], [298, 322], [242, 324]], '#f0c57d');
    // Extended front limestone paws stretching eastward
    poly([[298, 332], [344, 330], [348, 338], [298, 340]], '#e3b26d', ink);
    rect(304, 332, 38, 3, '#f7d89c');
    // Carved chest & nemes royal headdress flaring down shoulders
    poly([[282, 314], [292, 290], [312, 290], [318, 316]], '#d69f5c', ink);
    poly([[284, 313], [293, 292], [302, 292], [298, 314]], '#f2cb85');
    // Royal nemes stripes
    for (let sy = 294; sy <= 310; sy += 4) {
      line(288, sy, 313, sy, '#8f5932');
    }
    // Calm sculpted Pharaoh face profile gazing east
    rect(299, 295, 11, 13, '#e8b974');
    rect(306, 297, 5, 8, '#f7d89c');
    rect(304, 298, 2, 2, '#5e342c'); // eye
    rect(308, 300, 3, 2, '#b87d44'); // nose ridge
    rect(305, 305, 4, 1, '#7d4a3a'); // serene mouth
    // Shadow beneath Sphinx paws
    rect(240, 339, 108, 3, '#6e422c');

    // Distant Giza Nile-edge date palm oasis silhouettes (x=14..220, x=364..448)
    const oasisXs = [22, 46, 74, 102, 134, 168, 378, 404, 430];
    for (let i = 0; i < oasisXs.length; i++) {
      const px = oasisXs[i];
      const h = 24 + (i % 3) * 8;
      const py = 352 - h;
      rect(px, py, 3, h, '#4f3324');
      oval(px + 1, py, 9, 4, '#244d30');
      oval(px - 4, py + 2, 5, 2, '#3d7344');
      oval(px + 6, py + 2, 5, 2, '#3d7344');
      oval(px + 1, py - 3, 5, 2, '#5ea158');
    }
    sign(184, 340, 'GIZA PLATEAU', '#5c3424', '#ffd275', 1);
  }

  function cairoTowerAndGezira(g) {
    const { rect, frame, block, line, oval, poly, sign, ink } = g;
    // Gezira Island & Zamalek cream-limestone skyline blocks flanking Cairo Tower (x=464..724)
    const blocks = [
      [464, 286, 46, 70, '#dfc08e'],
      [506, 266, 48, 90, '#c9a475'],
      [616, 272, 52, 84, '#d9b584'],
      [664, 290, 56, 66, '#c49b6c']
    ];
    for (let i = 0; i < blocks.length; i++) {
      const [bx, by, bw, bh, col] = blocks[i];
      block(bx, by, bw, bh, col, '#7d5a3e', '#f5deb3', 7);
      for (let wy = by + 10; wy < by + bh - 12; wy += 12) {
        for (let wx = bx + 6; wx < bx + bw - 8; wx += 11) {
          rect(wx, wy, 6, 7, '#2e2226');
          if (hash(wx, wy) > 0.35) rect(wx + 1, wy + 1, 4, 5, '#ffd275');
        }
      }
    }

    // Lush emerald Gezira riverside trees along the bank
    for (let x = 470; x < 720; x += 22) {
      oval(x, 344 + (x % 3), 11, 7, '#1c3b28');
      oval(x - 1, 342, 8, 5, '#3b7344');
      oval(x - 2, 340, 4, 3, '#6aa35d');
    }

    // Iconic Cairo Tower (Borg El-Qahira) centered at cx=584, rising from y=348 to y=52!
    const cx = 584;
    // Stepped Aswan rose-granite base podium
    block(cx - 26, 326, 52, 24, '#9e6b58', '#5e3b30', '#d49a81', 6);
    block(cx - 20, 310, 40, 18, '#b57b65', '#6e4538', '#e3b096', 5);

    // Flaring woven concrete lotus-lattice cylinder (y=118..312)
    const shaftTop = 118;
    const shaftBot = 312;
    const shaftH = shaftBot - shaftTop;
    for (let y = shaftTop; y <= shaftBot; y++) {
      const u = (y - shaftTop) / shaftH; // 0 at top, 1 at bottom
      // Slight graceful hourglass/lotus flare at top and base
      const halfW = round(14 + Math.pow(Math.abs(u - 0.55), 1.8) * 10 + (1 - u) * 3);
      rect(cx - halfW - 1, y, halfW * 2 + 3, 1, ink);
      // Warm sunlit limestone-ochre left half, shaded twilight-taupe right half
      rect(cx - halfW, y, halfW, 1, '#e6c89a');
      rect(cx, y, halfW, 1, '#9c7c63');
      rect(cx - halfW, y, 4, 1, '#fff0cf');
    }

    // Crisp diagonal diamond lotus-lattice concrete weave across the tower cylinder
    for (let y = shaftTop + 6; y < shaftBot - 4; y += 12) {
      const u = (y - shaftTop) / shaftH;
      const hw = round(13 + Math.pow(Math.abs(u - 0.55), 1.8) * 10 + (1 - u) * 3);
      line(cx - hw + 2, y, cx + hw - 2, y + 10, '#5e4438');
      line(cx + hw - 2, y, cx - hw + 2, y + 10, '#5e4438');
      line(cx - hw + 2, y + 1, cx, y + 6, '#f7dfb8');
    }

    // Circular lotus-petal observation crown & revolving restaurant (y=84..120)
    poly([
      [cx - 20, 120], [cx - 27, 106], [cx - 27, 94], [cx - 21, 86],
      [cx + 21, 86], [cx + 27, 94], [cx + 27, 106], [cx + 20, 120]
    ], '#dfc08e', ink);
    rect(cx - 25, 106, 50, 5, '#b88f60');
    rect(cx - 25, 92, 50, 13, '#241d29');
    // Glowing amber panoramic restaurant windows around crown
    for (let wx = cx - 22; wx <= cx + 18; wx += 6) {
      rect(wx, 94, 4, 9, '#ffd275');
      rect(wx + 1, 95, 2, 5, '#fff5cc');
    }
    // Lotus petal crenellations crowning the top rim
    for (let px = cx - 24; px <= cx + 20; px += 6) {
      poly([[px, 88], [px + 3, 81], [px + 6, 88]], '#f2dbb1', ink);
    }
    // Slender broadcast mast & glowing beacon spire rising to y=52
    frame(cx - 5, 76, 10, 8, '#c7a273');
    rect(cx - 1, 52, 3, 24, '#f2dbb1');
    rect(cx - 3, 62, 7, 2, '#dfc08e');
    rect(cx - 2, 52, 5, 4, '#ffd275');
    sign(cx, 336, 'CAIRO TOWER', '#3b2418', '#ffd275', 1);
  }

  function citadelAndIslamicCairo(g) {
    const { rect, frame, block, poly, oval, arch, sign, ink } = g;
    // Mokattam limestone cliff bluff supporting the Citadel of Saladin (x=834..1280, y=246..356)
    poly([
      [818, 356], [856, 286], [924, 266], [1168, 258], [1280, 264], [1280, 356]
    ], '#b88b5a', ink);
    poly([
      [840, 356], [872, 294], [944, 276], [1166, 270], [1280, 278], [1280, 356]
    ], '#966c44');

    // Citadel of Saladin crenellated golden-sandstone fortress walls & round bastions (x=870..1260)
    block(878, 246, 376, 44, '#d9b584', '#8c6945', '#f5deb3', 8);
    // Crenellated merlons along top of fortress rampart
    for (let mx = 880; mx < 1250; mx += 12) {
      rect(mx, 240, 7, 7, '#e8ca9c');
      rect(mx, 240, 7, 2, '#fff0cf');
      rect(mx + 7, 242, 5, 5, '#5e4030');
    }
    // Cylindrical fortress watchtowers / bastions
    for (const bx of [892, 984, 1138, 1234]) {
      frame(bx - 12, 236, 24, 56, '#dfc08e');
      rect(bx - 10, 238, 8, 52, '#f5deb3');
      rect(bx + 4, 238, 6, 52, '#9e7852');
      rect(bx - 2, 248, 4, 10, '#2b1b15');
    }

    // Mosque of Muhammad Ali (Alabaster Mosque) crowning the Citadel (cx=1062)
    const cx = 1062;
    // Mosque limestone-alabaster sanctuary facade & arched gallery
    block(cx - 84, 198, 168, 52, '#e8d4b0', '#9e8564', '#fff2d6', 8);
    for (let ax = cx - 72; ax <= cx + 64; ax += 18) {
      arch(ax + 4, 244, 11, 24, '#ffd275', '#b89668', '#2b1b15');
    }
    // Cascading Ottoman semi-domes flanking the central dome
    for (const dx of [-52, 52]) {
      oval(cx + dx, 198, 28, 18, ink);
      oval(cx + dx, 198, 26, 16, '#c7b8a8');
      oval(cx + dx - 4, 195, 16, 10, '#ede3d5');
      rect(cx + dx - 1, 174, 2, 8, '#f0b849');
    }
    // Smaller corner cupolas
    for (const dx of [-76, 76]) {
      oval(cx + dx, 200, 14, 10, ink);
      oval(cx + dx, 200, 12, 8, '#c7b8a8');
      oval(cx + dx - 2, 198, 7, 5, '#ede3d5');
    }
    // Grand central Ottoman alabaster dome with clerestory drum & golden crescent
    frame(cx - 38, 174, 76, 26, '#dfc08e');
    for (let wx = cx - 32; wx <= cx + 26; wx += 10) {
      rect(wx, 180, 5, 10, '#ffd275');
    }
    oval(cx, 174, 42, 32, ink);
    oval(cx, 174, 40, 30, '#bdb2a6');
    oval(cx - 6, 169, 28, 21, '#e6dcd1');
    oval(cx - 10, 164, 16, 12, '#fff5e6');
    // Golden crescent finial above central dome
    rect(cx - 1, 128, 3, 16, '#f0b849');
    oval(cx, 127, 5, 5, '#ffd275');
    oval(cx + 2, 126, 4, 4, '#cc6239');

    // Twin needle-slender Ottoman minarets (x=974 and x=1150) soaring to y=86
    for (const mx of [974, 1150]) {
      // Base & slender cylindrical alabaster shaft
      frame(mx - 6, 190, 12, 62, '#e3cda8');
      frame(mx - 4, 118, 8, 74, '#ede0c7');
      rect(mx - 3, 120, 3, 70, '#fff5e0');
      rect(mx + 1, 120, 2, 70, '#a88f6e');
      // Dual carved balconies (shurfa)
      frame(mx - 8, 166, 16, 5, '#d4b081');
      frame(mx - 7, 134, 14, 5, '#d4b081');
      // Tall pointed lead-grey pencil cone & golden crescent finial
      poly([[mx - 4, 118], [mx, 90], [mx + 4, 118]], '#525e6e', ink);
      poly([[mx - 3, 117], [mx, 93], [mx, 117]], '#8495ab');
      rect(mx - 1, 84, 2, 8, '#ffd275');
      rect(mx - 2, 84, 4, 2, '#fff0cf');
    }

    // Historic Islamic Cairo mashrabiya rooftops & Mamluk domes stepping toward the Nile (x=724..1280)
    const buildings = [
      [726, 294, 54, 62, '#c99f6e'], [782, 282, 58, 74, '#dfc08e'],
      [842, 298, 56, 58, '#b88758'], [900, 290, 62, 66, '#d4ac7b'],
      [964, 296, 58, 60, '#c49664'], [1024, 288, 66, 68, '#dfc08e'],
      [1092, 294, 58, 62, '#c79a69'], [1152, 286, 62, 70, '#d9b584'],
      [1216, 292, 64, 64, '#b8895a']
    ];
    for (let i = 0; i < buildings.length; i++) {
      const [bx, by, bw, bh, col] = buildings[i];
      block(bx, by, bw, bh, col, '#755238', '#f2dbb1', 6);
      // Small carved Mamluk dome on alternating rooftops
      if (i % 2 === 1) {
        oval(bx + (bw >> 1), by, 12, 10, ink);
        oval(bx + (bw >> 1), by, 10, 8, '#dfc08e');
        oval(bx + (bw >> 1) - 2, by - 2, 5, 4, '#fff0cf');
      }
      // Glowing arched Islamic mashrabiya windows
      for (let wx = bx + 8; wx < bx + bw - 10; wx += 14) {
        arch(wx + 4, by + 26, 8, 14, '#ffd275', '#5e4030', '#241815');
        rect(wx + 1, by + 34, 7, 10, '#4f3324');
        rect(wx + 2, by + 35, 5, 8, '#ffae52');
      }
    }
    sign(1062, 272, 'SALADIN CITADEL', '#4f2c1e', '#ffd275', 1);
  }

  function qasrElNilBridge(g) {
    const { rect, frame, poly, oval, sign, ink } = g;
    // Far-bank Nile stone embankment wall across x=0..1280, y=348..358
    rect(0, 348, 1280, 10, '#8c6945');
    rect(0, 348, 1280, 2, '#dfc08e');
    for (let x = 0; x < 1280; x += 24) rect(x, 351, 20, 5, '#6e4e35');

    // Iconic Qasr El Nil Bridge spanning western/central Nile (x=144..648, y=366..414)
    // Carved limestone arched piers standing in the river
    for (let x = 186; x <= 594; x += 68) {
      frame(x, 388, 16, 26, '#c7a273');
      rect(x + 2, 390, 5, 22, '#f2dbb1');
      rect(x + 11, 390, 3, 22, '#7a5a3e');
      rect(x - 3, 412, 22, 3, '#9cd1d9'); // Nile pier waterline ripple
    }
    // Arched bridge under-spandrels between piers
    for (let x = 202; x < 594; x += 68) {
      poly([[x, 394], [x + 10, 390], [x + 42, 390], [x + 52, 394], [x + 52, 388], [x, 388]], '#8f6c49');
    }
    // Road deck & wrought-iron balustrade railing
    rect(144, 380, 504, 10, '#6e5242');
    rect(144, 380, 504, 3, '#b89472');
    rect(144, 388, 504, 2, '#3b2418');
    rect(144, 371, 504, 2, '#3b2418');
    rect(144, 375, 504, 2, '#5e4030');
    // Classic Cairo vintage bridge lamp posts with warm amber globes
    for (let x = 184; x <= 608; x += 52) {
      rect(x, 358, 3, 22, '#2b1b15');
      oval(x + 1, 356, 4, 4, '#ffd275');
      oval(x + 1, 355, 2, 2, '#fff5d1');
    }

    // Twin iconic Bronze Qasr El Nil Lions on sandstone pedestals (x=158 and x=626)
    for (const lx of [158, 626]) {
      const dir = lx < 300 ? 1 : -1;
      frame(lx - 10, 372, 20, 20, '#dfc08e');
      rect(lx - 8, 374, 16, 3, '#fff0cf');
      // Sculpted bronze crouching lion silhouette
      rect(lx - 8, 364, 16, 8, '#36453f');
      rect(lx - 6, 365, 12, 4, '#5a7368');
      // Proud lion mane & head
      oval(lx + dir * 5, 361, 5, 5, '#2b3833');
      oval(lx + dir * 5, 360, 3, 3, '#6e8c7f');
      // Extended bronze forepaws
      rect(lx + dir * 6, 369, dir > 0 ? 6 : -6, 3, '#36453f');
    }
    sign(396, 396, 'QASR EL NIL', '#3b2418', '#ffd275', 1);
  }

  function elFishawiCafe(g) {
    const { rect, frame, block, arch, awning, sign, shadow, ink } = g;
    // Historic Khan el-Khalili mashrabiya Café framing the far-left promenade (x=-8..162)
    shadow(78, 534, 94, 14);
    block(-8, 412, 166, 120, '#dfc08e', '#8c6945', '#f5deb3', 14);
    // Decorative crenellated Islamic rooftop parapet
    for (let mx = -4; mx < 156; mx += 12) {
      rect(mx, 405, 8, 8, '#f2dbb1');
      rect(mx + 2, 407, 4, 4, '#8c6945');
    }
    // Carved wooden Mashrabiya projecting lattice bay windows on upper floor
    for (const bx of [14, 96]) {
      block(bx, 424, 42, 34, '#6e452e', '#40251a', '#a36e48', 5);
      rect(bx + 4, 428, 34, 24, '#241815');
      rect(bx + 6, 430, 30, 20, '#ffd275');
      // Fine wooden mashrabiya lattice screen grid
      for (let gx = bx + 10; gx < bx + 34; gx += 6) rect(gx, 430, 2, 20, '#6e452e');
      for (let gy = 434; gy < 448; gy += 5) rect(bx + 6, gy, 30, 2, '#6e452e');
    }
    // Central arched brass-framed café balcony window
    arch(76, 456, 22, 28, '#ffcb6b', '#9e6840', '#241815');

    // Striped crimson & desert-gold café awning over entrance
    awning(4, 464, 150, 14, '#c93832', '#f5c768');

    // Ground floor glowing horseshoe-arched El Fishawi café doorway & gilded mirrors
    arch(78, 528, 52, 46, '#ffd275', '#8c5a38', '#241815');
    rect(60, 498, 36, 28, '#ffbe55');
    // Tall vintage gilded mirrors glowing inside
    frame(64, 502, 10, 22, '#fff2c2');
    frame(82, 502, 10, 22, '#fff2c2');
    // Hanging brass fanous lanterns flanking the arched café portal
    for (const lx of [34, 114]) {
      rect(lx + 4, 480, 2, 6, ink);
      frame(lx, 486, 10, 15, '#c7882c');
      rect(lx + 2, 488, 6, 11, '#fff0b3');
      rect(lx + 4, 487, 2, 13, '#8f5a1e');
    }
    // Lower geometric turquoise-and-ochre mosaic dado tiles
    for (const dx of [6, 106]) {
      frame(dx, 508, 42, 20, '#246b75');
      for (let tx = dx + 4; tx < dx + 38; tx += 8) {
        rect(tx, 512, 6, 12, '#4ba8b0');
        rect(tx + 2, 516, 2, 4, '#f5c768');
      }
    }
    sign(78, 408, 'EL FISHAWI', '#8f2420', '#fff0cf', 1);
    sign(128, 452, 'CAFE', '#241815', '#ffd275', 1);
  }

  function promenadeDetails(g) {
    const { rect, frame, sign, cluster, p, ink } = g;
    // Carved limestone parapet balustrade along the Nile Corniche (leaving Felucca Pier open)
    const spans = [[166, 578], [682, 1272]];
    for (let s = 0; s < spans.length; s++) {
      const [left, right] = spans[s];
      rect(left, 496, right - left, 3, ink);
      rect(left, 496, right - left, 1, '#f5deb3');
      rect(left, 503, right - left, 2, '#9e7852');
      for (let x = left; x < right; x += 28) {
        frame(x, 494, 7, 20, '#dfc08e');
        rect(x + 1, 493, 5, 3, '#f0b849');
        for (let b = x + 10; b < Math.min(right, x + 28); b += 6) {
          rect(b, 499, 3, 13, '#c7a273');
          rect(b, 499, 1, 13, '#f2dbb1');
        }
      }
    }
    sign(630, 444, 'FELUCCA PIER', '#1c4d59', '#ffd275', 1);

    // Desert hibiscus & bougainvillea planter beds framing bottom edge of promenade
    for (const fx of [20, 294, 508, 796, 1028, 1260]) {
      for (let j = -2; j <= 2; j++) {
        cluster(fx + j * 10, 714 + (j & 1) * 2, 9, p.flowers, fx + j);
        cluster(fx + j * 8, 715, 6, p.leaves, fx + j + 7);
      }
    }
  }

  PC.SceneComposer.defineBackdrop('cairo', (composer, cfg) => {
    const draw = ctx => PC.StreetKit.painter(ctx, cfg.palette);
    composer.pass(1, 'desert sunset sky, Sahara dunes, Nile River, Corniche promenade and Felucca pier', ctx => {
      const g = draw(ctx);
      sky(g);
      nileRiver(g);
      promenadeAndPier(g);
    });
    composer.pass(2, 'Giza Pyramids, Great Sphinx, Cairo Tower, Citadel Mosque, Qasr El Nil Bridge and El Fishawi', ctx => {
      const g = draw(ctx);
      gizaPyramidsAndSphinx(g);
      cairoTowerAndGezira(g);
      citadelAndIslamicCairo(g);
      qasrElNilBridge(g);
      elFishawiCafe(g);
    });
    composer.pass(3, 'carved limestone Corniche balustrade, pier sign and desert bougainvillea beds', ctx => {
      promenadeDetails(draw(ctx));
    });
  });
})(window);
