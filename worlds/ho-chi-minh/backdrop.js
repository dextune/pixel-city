/* Ho Chi Minh City (Saigon) — 16-bit golden-hour sunset panorama across District 1, Saigon River & Landmark 81. */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const hash = PC.MathUtils.hash2D;
  const round = Math.round;

  // ── PASS 1: Tropical Dusk Sky, Distant Horizon, Saigon River & Promenade ─────────────────────────
  function sky(g) {
    const { ctx, rect, cloud, oval, poly } = g;
    const bands = [
      '#264878', '#2e558a', '#3f6fa3', '#5c78a6', '#8d7d96',
      '#bf8176', '#e88c5f', '#f4a96c', '#ffc177', '#ffd482'
    ];
    for (let i = 0; i < bands.length; i++) {
      const y = i * 26;
      rect(0, y, 1280, 27, bands[i]);
      if (i > 0) PC.DrawUtils.drawDitherSeam(ctx, 0, y - 4, 1280, 4, bands[i], 0.55);
    }
    rect(0, 260, 1280, 110, '#ffd482');

    // Tropical sunset sun & warm stepped celestial halo
    PC.SkyWaterKit.drawCelestialGlow(ctx, 542, 134, [
      { rx: 112, ry: 96, col: '#ffd482', alpha: 0.14 },
      { rx: 74, ry: 68, col: '#ffe299', alpha: 0.20 },
      { rx: 46, ry: 44, col: '#fff2ba', alpha: 0.30 }
    ]);
    oval(542, 134, 28, 28, '#fff8d4');

    // Warm sunset clouds
    const duskCloud = ['#b87d87', '#f0a67a', '#ffe7b3'];
    const clouds = [
      [95, 76, 84], [278, 56, 66], [428, 92, 74], [652, 68, 72],
      [842, 98, 94], [1038, 62, 68], [1220, 88, 76]
    ];
    for (const [cx, cy, cw] of clouds) cloud(cx, cy, cw, duskCloud, cx);

    // Distant Thu Thiem & Binh Thanh skyline haze
    poly([
      [0, 348], [0, 284], [90, 278], [180, 286], [310, 276], [460, 282],
      [580, 272], [690, 282], [810, 288], [930, 278], [1040, 268], [1280, 274], [1280, 348]
    ], '#566487');

    // Subtle distant mid-rise silhouettes across the eastern river bend
    for (let x = 760; x < 1030; x += 22) {
      const h = 18 + Math.floor(hash(x, 19) * 32);
      const w = 12 + Math.floor(hash(x, 31) * 9);
      rect(x, 340 - h, w, h, x % 44 === 0 ? '#445478' : '#506185');
      for (let wy = 340 - h + 4; wy < 334; wy += 6) {
        if (hash(x, wy) > 0.55) rect(x + 3, wy, w - 6, 2, '#f5c782');
      }
    }
  }

  function saigonRiver(g) {
    const { ctx, rect, line, cluster, p } = g;

    // District 1 colonial terrace & lush Saigon tamarind park canopy behind Ben Thanh & Bui Vien (x: 0..524)
    rect(0, 330, 524, 170, '#c79b6b');
    rect(0, 332, 524, 18, '#e6c592');
    rect(0, 350, 524, 6, '#9c7352');
    rect(0, 356, 524, 144, '#19473a');
    for (let tx = 8; tx < 520; tx += 20) {
      cluster(tx, 366 + (tx % 9), 15 + (tx % 5), p.leaves, tx + 11);
      cluster(tx + 8, 388 + (tx % 7), 14 + (tx % 4), p.leaves, tx + 29);
    }

    // Far Thu Thiem riverbank green edge across center channel (x: 520..1024)
    rect(520, 336, 504, 14, '#19473a');
    for (let x = 524; x < 1020; x += 14) {
      const r = 4 + (x % 5);
      rect(x, 332 - (x % 4), r + 6, 8, x % 28 === 0 ? '#266945' : '#1f573d');
      rect(x + 2, 333 - (x % 4), r, 2, '#4ca356');
    }
    rect(520, 346, 504, 4, '#6e6573');
    rect(520, 346, 504, 1, '#ffd482');

    // Stepped jade-teal Saigon River bands
    const bands = ['#256d75', '#29767d', '#2f8285', '#38948e', '#409e94', '#38948e', '#2d7d82'];
    for (let y = 350; y < 464; y++) {
      const idx = Math.min(bands.length - 1, Math.floor((y - 350) / 16));
      rect(518, y, 762, 1, bands[idx]);
      if (idx > 0 && (y - 350) % 16 < 5) {
        for (let x = 520; x < 1280; x += 17) {
          if (hash(x, y) < 0.45) rect(x, y, 10, 1, bands[idx - 1]);
        }
      }
    }

    // Water texture ripples
    for (let i = 0; i < 1100; i++) {
      const x = 522 + round(hash(i, 71) * 754);
      const y = 352 + round(hash(i, 43) * 108);
      ctx.globalAlpha = i % 3 === 0 ? 0.28 : 0.16;
      rect(x, y, 3 + (i % 15), 1, i % 2 ? '#8be0cf' : '#164b54');
    }
    ctx.globalAlpha = 1;

    // Golden sunset & skyscraper water reflections (Bitexco, Ba Son pylon, Landmark 81)
    const refl = [
      [726, 26, '#ffd482', '#386f99'],
      [964, 22, '#fff6d6', '#e88c5f'],
      [1164, 36, '#ffe066', '#4ca3c4']
    ];
    for (const [rx, rw, hi, mid] of refl) {
      for (let y = 354; y < 454; y += 3) {
        const spread = Math.sin(y * 0.4) * 5;
        ctx.globalAlpha = 0.34 - (y - 354) * 0.0024;
        rect(rx - rw / 2 + spread, y, rw - (y - 354) * 0.08, 2, (y & 1) ? hi : mid);
      }
    }
    ctx.globalAlpha = 1;
    line(520, 350, 1280, 350, '#a6e8db');

    // Stone quay embankment supporting Cafe Apartments (42 Nguyen Hue) & Bitexco riverfront (x: 520..786)
    rect(520, 346, 268, 22, '#a68666');
    rect(520, 346, 268, 3, '#fff6d6');
    rect(520, 366, 268, 4, '#1b5059');
    for (let qx = 524; qx < 782; qx += 18) {
      rect(qx, 352, 14, 11, '#c7a47e');
    }

    // Grounded Thu Thiem / Vinhomes Central Park lush riverside park embankment & seawall (x: 1018..1280, y: 325..352)
    rect(1018, 324, 262, 16, '#266945');
    rect(1018, 324, 262, 4, '#4ca356');
    rect(1018, 336, 262, 4, '#19473a');
    // Granite waterfront seawall & promenade coping
    rect(1016, 339, 264, 13, '#8f8275');
    rect(1016, 339, 264, 3, '#fff6d6');
    rect(1016, 342, 264, 2, '#c7b8a3');
    for (let sx = 1020; sx < 1278; sx += 16) {
      rect(sx, 344, 12, 6, '#a89a8c');
    }
    rect(1016, 351, 264, 3, '#194f59');
  }

  // Authentic Saigon Lotus-Petal Granite Mosaic Medallion for Nguyen Hue Walking Street
  function lotusMosaic(g, cx, cy) {
    const { oval, poly, rect, ink } = g;
    // Outer granite mosaic border rings (perspective ellipse rx:94, ry:38)
    oval(cx, cy, 94, 39, '#256d75');
    oval(cx, cy, 90, 37, '#fff6d6');
    oval(cx, cy, 85, 35, '#be996e');
    oval(cx, cy, 81, 33, '#edd3a8');
    oval(cx, cy, 74, 30, '#d9ba8c');

    // Subtle radial stone paving joint ticks around outer granite ring
    for (let i = 0; i < 16; i++) {
      const a = (Math.PI * 2 * i) / 16;
      const x1 = cx + round(Math.cos(a) * 84);
      const y1 = cy + round(Math.sin(a) * 34);
      rect(x1 - 1, y1 - 1, 3, 2, '#256d75');
    }

    // Inner jade-teal granite lotus pool ring
    oval(cx, cy, 62, 25, '#256d75');
    oval(cx, cy, 58, 23, '#38948e');

    // 8 outer crimson-terracotta lotus petals
    const pt = (ang, rx, ry) => [cx + round(Math.cos(ang) * rx), cy + round(Math.sin(ang) * ry)];
    for (let i = 0; i < 8; i++) {
      const a = (Math.PI * 2 * i) / 8 + Math.PI / 8;
      poly([
        pt(a - 0.28, 18, 7),
        pt(a - 0.16, 46, 19),
        pt(a, 60, 24),
        pt(a + 0.16, 46, 19),
        pt(a + 0.28, 18, 7)
      ], '#c4513d', ink);
      poly([
        pt(a - 0.14, 22, 9),
        pt(a, 52, 21),
        pt(a + 0.14, 22, 9)
      ], '#e87a64');
    }

    // 8 inner warm rose-gold & cream lotus petals
    for (let i = 0; i < 8; i++) {
      const a = (Math.PI * 2 * i) / 8;
      poly([
        pt(a - 0.26, 12, 5),
        pt(a - 0.14, 36, 15),
        pt(a, 48, 19),
        pt(a + 0.14, 36, 15),
        pt(a + 0.26, 12, 5)
      ], '#f5ad6e', ink);
      poly([
        pt(a - 0.12, 16, 6),
        pt(a, 40, 16),
        pt(a + 0.12, 16, 6)
      ], '#fff6d6');
    }

    // Golden Saigon lotus-seed heart
    oval(cx, cy, 18, 7, ink);
    oval(cx, cy, 16, 6, '#f0c975');
    oval(cx, cy, 12, 4, '#ffe066');
    for (const [dx, dy] of [[-6, 0], [0, -2], [6, 0], [0, 2], [0, 0]]) {
      rect(cx + dx - 1, cy + dy - 1, 2, 2, '#256d75');
    }
  }

  function promenade(g) {
    const { rect, frame, line, paving, shadow, sign, p, ink } = g;

    // Ton Duc Thang Riverside Boulevard (asphalt road for animated motorbikes)
    rect(516, 460, 764, 4, '#9c8672');
    rect(516, 460, 764, 1, '#fff6d6');
    rect(516, 464, 764, 34, '#3e3a4d');
    rect(516, 464, 764, 2, '#2a2636');
    for (let i = 0; i < 240; i++) {
      const rx = 520 + round(hash(i, 12) * 756);
      const ry = 467 + round(hash(i, 29) * 28);
      rect(rx, ry, 2 + (i % 4), 1, i % 2 ? '#4d485e' : '#322e40');
    }
    // Dashed golden Saigon boulevard center lane markings
    for (let x = 528; x < 1272; x += 28) {
      rect(x, 480, 14, 2, '#f0c975');
    }
    rect(516, 496, 764, 4, '#c79b6b');
    rect(516, 496, 764, 1, '#fff6d6');

    // Warm Saigon granite promenade paving across y: 500..720
    paving(500);

    // Decorative Saigon granite border bands along Nguyen Hue & Bach Dang Wharf
    for (const y of [550, 666]) {
      rect(14, y, 1252, 2, '#b88c60');
      rect(14, y + 2, 1252, 2, '#f7e5c0');
      for (let bx = 524; bx < 854; bx += 20) {
        rect(bx, y + 1, 8, 2, '#256d75');
      }
    }
    // Subtle longitudinal granite framing lines for Nguyen Hue Walking Street
    for (const x of [522, 856]) {
      rect(x, 552, 3, 114, '#c4a078');
      rect(x + 1, 552, 1, 114, '#fff6d6');
    }

    // Authentic Saigon Lotus-Petal Granite Mosaic Medallion
    lotusMosaic(g, 640, 628);

    // Bach Dang Waterbus Pier jutting out into the Saigon River (walkable!)
    shadow(942, 462, 46, 18);
    frame(896, 426, 82, 76, '#6e493b');
    for (let i = 0; i < 11; i++) {
      rect(898, 428 + i * 7, 78, 5, i % 2 ? '#d6a06b' : '#e6b780');
      rect(898, 428 + i * 7, 78, 1, p.light);
      rect(901, 430 + i * 7, 2, 2, '#5b433a');
      rect(971, 430 + i * 7, 2, 2, '#5b433a');
    }
    for (const px of [896, 974]) {
      for (const py of [424, 456, 490]) {
        frame(px - 3, py - 5, 9, 16, '#7d4a35');
        rect(px - 2, py - 4, 7, 3, '#ffe066');
      }
    }
    rect(900, 412, 3, 18, ink);
    rect(971, 412, 3, 18, ink);
    frame(897, 404, 80, 10, '#256d75');
    rect(899, 406, 76, 3, '#ffe066');
    sign(937, 392, 'WATERBUS', '#256d75', '#ffe066', 1);
    line(896, 500, 978, 500, '#fff6d6', 2);
  }

  // ── PASS 2: 12 Iconic Saigon Landmarks & Volumetric Skyline Architecture ─────────────────────────

  // 1. Saigon Notre-Dame Basilica (Volumetric 3D Twin Red-Brick Bell Towers & Courtyard)
  function notreDame(g) {
    const { rect, block, poly, arch, oval, line, cluster, p, ink } = g;
    // Central nave body with 3D shaded eastern flank
    block(46, 212, 82, 120, '#c4513d', '#852e25', '#e68467', 10);
    // Pitched nave terracotta roof receding behind gable
    poly([[54, 212], [87, 174], [99, 168], [132, 206], [120, 212]], '#96382b', ink);
    poly([[54, 214], [87, 174], [120, 214]], '#c4513d', ink);
    line(54, 213, 87, 173, '#f7e5c0', 2);
    line(87, 173, 120, 213, '#f7e5c0', 2);
    // Circular rose window with stone tracery
    oval(87, 204, 11, 11, '#f7e5c0');
    oval(87, 204, 9, 9, '#2b3954');
    oval(87, 204, 5, 5, '#ffe066');
    rect(86, 195, 2, 18, '#f7e5c0');
    rect(78, 203, 18, 2, '#f7e5c0');
    // Recessed brick blind arcades & shadowed grand portal
    for (let i = 0; i < 3; i++) {
      arch(65 + i * 22, 266, 14, 26, '#382c3d', '#f0d8b0');
    }
    arch(87, 329, 28, 44, '#1f1929', '#f5e2c0');
    rect(78, 298, 18, 30, '#4f2f2b');
    rect(86, 298, 2, 30, ink);

    // Twin 3D Red-Brick Bell Towers with Extruded Shaded Flanks & Faceted Slate Spires
    for (const tx of [22, 112]) {
      block(tx, 146, 32, 186, '#c4513d', '#7d2a23', '#e88b6d', 9);
      rect(tx + 2, 148, 7, 182, '#d9694e'); // warm sunlit brick left edge
      // Horizontal limestone string courses wrapping around 3D flank
      for (const sy of [150, 186, 224, 264, 300]) {
        rect(tx - 1, sy, 34, 3, '#f5e2c0');
        rect(tx - 1, sy + 3, 34, 1, '#7d2a23');
        line(tx + 33, sy + 1, tx + 41, sy - 4, '#c7b08e', 2);
      }
      // 3D Faceted Pointed Slate Spire
      poly([[tx - 2, 146], [tx + 16, 94], [tx + 34, 146]], '#384663', ink);
      poly([[tx + 16, 94], [tx + 34, 146], [tx + 42, 141]], '#1f263b', ink);
      line(tx + 16, 82, tx + 16, 96, ink, 2);
      rect(tx + 12, 86, 9, 2, ink);
      // Deep louvered belfry arches
      arch(tx + 16, 182, 16, 26, '#231d2e', '#f5e2c0');
      for (let ly = 162; ly < 180; ly += 4) rect(tx + 11, ly, 10, 2, '#5e4347');
      arch(tx + 16, 220, 14, 24, '#231d2e', '#f5e2c0');
      arch(tx + 16, 258, 14, 22, '#231d2e', '#f5e2c0');
      for (let by = 192; by < 320; by += 8) {
        rect(tx + 4 + (by % 6), by, 5, 1, '#96382b');
      }
    }
    // Staggered courtyard greenery linking Notre-Dame to Post Office
    cluster(18, 326, 12, p.leaves, 3);
    cluster(152, 328, 11, p.leaves, 17);
  }

  // 2. Saigon Central Post Office (3D Ochre Facade, Vaulted Glass Roof & Shaded Flank)
  function postOffice(g) {
    const { rect, block, poly, arch, oval, line, sign, cluster, p, ink } = g;
    // Iron-and-glass vaulted barrel roof receding behind pediment
    poly([[170, 232], [188, 204], [266, 204], [288, 232]], '#476878', ink);
    poly([[266, 204], [288, 232], [298, 226], [276, 199]], '#2e4754', ink);
    for (let rx = 186; rx <= 268; rx += 12) line(rx, 205, rx, 231, '#79a8b8');

    // Main ochre stucco body with 3D volumetric shaded right flank
    block(158, 232, 136, 106, '#f0c975', '#b88c46', '#fff0be', 10);
    rect(160, 234, 132, 4, '#fff4cc');
    rect(160, 282, 132, 3, '#fff0be');
    rect(160, 285, 132, 2, '#b88c46');

    // 3D hipped terracotta wing roofs with shaded east slope
    poly([[154, 232], [168, 214], [202, 214], [206, 232]], '#c4513d', ink);
    poly([[246, 232], [250, 214], [288, 214], [298, 232]], '#c4513d', ink);
    poly([[288, 214], [298, 232], [306, 227], [295, 210]], '#8c3125', ink);

    // Projecting central pavilion with 3D flank & iconic round clock
    block(202, 218, 48, 120, '#f5d484', '#c29346', '#fff6d6', 6);
    poly([[198, 218], [226, 198], [254, 218]], '#fff0be', ink);
    poly([[226, 198], [254, 218], [260, 214], [232, 195]], '#c29346', ink);
    oval(226, 236, 13, 13, '#fff6d6');
    oval(226, 236, 11, 11, '#2a2838');
    oval(226, 236, 9, 9, '#fff9e6');
    line(226, 236, 226, 229, ink, 2);
    line(226, 236, 232, 238, ink, 1);

    // Flanking arched green-louvered shutters with deep arch shadows
    for (const wx of [170, 188, 266, 284]) {
      arch(wx, 276, 13, 28, '#1d5440', '#fff0be');
      for (let ly = 256; ly < 274; ly += 3) rect(wx - 4, ly, 8, 1, '#4ca356');
      arch(wx, 326, 14, 32, '#1d5440', '#fff0be');
      for (let ly = 302; ly < 324; ly += 3) rect(wx - 4, ly, 8, 1, '#4ca356');
    }
    // Central grand entrance arch
    arch(226, 336, 30, 46, '#232c3d', '#fff0be');
    rect(217, 304, 18, 29, '#c77c3c');
    rect(225, 304, 2, 29, ink);
    sign(226, 256, 'POST', '#246950', '#ffe066', 1);
    cluster(304, 334, 12, p.leaves, 41);
  }

  // 3. Saigon Opera House (Volumetric 3D Beaux-Arts White Portico & Slate Mansard)
  function operaHouse(g) {
    const { rect, block, frame, poly, arch, oval, cluster, p, ink } = g;
    // 3D Slate-blue mansard roof & shaded dome
    poly([[316, 250], [330, 224], [418, 224], [430, 250]], '#3b516e', ink);
    poly([[418, 224], [430, 250], [441, 244], [428, 219]], '#26364d', ink);
    oval(374, 224, 25, 13, '#4c688a');
    oval(382, 224, 14, 11, '#314561');
    rect(373, 204, 2, 12, ink);

    // Volumetric 3D white limestone facade with shaded east flank
    block(312, 250, 120, 96, '#f7eed9', '#b8ab95', '#ffffff', 11);
    rect(314, 252, 116, 4, '#ffffff');
    rect(314, 294, 116, 3, '#cfc3ab');

    // Central grand portico arch, recessed shadow & pediment
    poly([[344, 250], [372, 228], [400, 250]], '#fff8e8', ink);
    poly([[372, 228], [400, 250], [407, 246], [379, 225]], '#cfc3ab', ink);
    arch(372, 340, 36, 56, '#232a3d', '#ffffff');
    rect(360, 306, 24, 32, '#3d4861');
    // Paired Ionic pilasters with side shading
    for (const cx of [342, 351, 391, 400]) {
      frame(cx, 260, 6, 82, '#fff8e8');
      rect(cx + 1, 261, 2, 80, '#ffffff');
      rect(cx + 4, 261, 1, 80, '#cfc3ab');
    }
    // Side arched theater windows glowing warm gold
    for (const wx of [326, 418]) {
      arch(wx, 290, 14, 24, '#ffe066', '#ffffff');
      arch(wx, 336, 14, 28, '#2f3b52', '#ffffff');
    }
    rect(310, 344, 124, 5, '#d9cdb6');
    cluster(442, 338, 12, p.leaves, 59);
  }

  // 4. City Hall (People's Committee — 3D Colonial Palace & Clock Tower)
  function cityHall(g) {
    const { rect, block, poly, arch, oval, line, cluster, p, ink } = g;
    // 3D Central clock tower
    block(496, 212, 26, 54, '#f0c975', '#b88c46', '#fff6d6', 7);
    poly([[492, 212], [509, 186], [524, 212]], '#c4513d', ink);
    poly([[509, 186], [524, 212], [531, 208], [516, 183]], '#852e25', ink);
    line(509, 174, 509, 188, ink, 2);
    oval(509, 228, 7, 7, '#fff6d6');
    oval(509, 228, 5, 5, '#2b2838');
    rect(508, 225, 2, 4, '#ffe066');

    // Main ochre colonial palace with 3D shaded flank & hipped roof
    block(450, 256, 114, 96, '#f0c975', '#b88c46', '#fff6d6', 10);
    poly([[446, 256], [458, 238], [556, 238], [566, 256]], '#c4513d', ink);
    poly([[556, 238], [566, 256], [575, 251], [564, 234]], '#852e25', ink);
    rect(452, 298, 110, 3, '#fff6d6');
    for (let i = 0; i < 5; i++) {
      const wx = 463 + i * 22;
      arch(wx, 294, 12, 24, '#1d5440', '#fff6d6');
      arch(wx, 346, 12, 30, '#2c2738', '#fff6d6');
    }
    // Lush tamarind & palm trees framing City Hall square
    for (const tx of [458, 492, 530, 566]) {
      cluster(tx, 346, 12, p.leaves, tx);
    }
  }

  // 5. Cafe Apartments (42 Nguyen Hue — 9-Story Honeycomb Boutique Cafes)
  function cafeApartments(g) {
    const { rect, frame, block, sign, ink } = g;
    block(582, 176, 94, 192, '#d9cfb8', '#8a8173', '#fff6d6', 10);
    frame(594, 162, 16, 14, '#7d8a96');
    sign(638, 158, 'CAFE 42', '#c4513d', '#ffe066', 1);

    const glows = ['#ffe066', '#ff9466', '#5ad6c4', '#ff5a5f', '#fff2ba', '#7bc460'];
    for (let floor = 0; floor < 8; floor++) {
      const fy = 184 + floor * 22;
      rect(584, fy + 19, 90, 2, '#9e927f');
      for (let col = 0; col < 4; col++) {
        const cx = 588 + col * 21;
        const glowCol = glows[(floor * 3 + col * 5) % glows.length];
        frame(cx, fy, 18, 18, '#2b2838');
        rect(cx + 2, fy + 2, 14, 12, glowCol);
        if ((floor + col) % 2 === 0) {
          rect(cx + 1, fy + 2, 16, 3, col % 2 ? '#c4513d' : '#256d75');
        }
        rect(cx + 1, fy + 12, 16, 1, ink);
        for (let rx = cx + 3; rx < cx + 16; rx += 3) rect(rx, fy + 12, 1, 5, ink);
        if ((floor + col) % 3 === 1) rect(cx + 3, fy + 11, 5, 3, '#4ca356');
      }
    }
  }

  // 6. Ba Son Bridge (Thu Thiem 2 — Asymmetric Cable-Stayed Bridge Spanning Embankment to Embankment)
  function baSonBridge(g) {
    const { rect, poly, line, ink } = g;
    // Left concrete riverfront viaduct approach & grounded abutment pier behind Bitexco (x: 738..792)
    poly([[736, 352], [750, 340], [794, 340], [794, 350], [754, 350], [744, 358]], '#8793a3', ink);
    rect(752, 341, 42, 6, '#e6edf5');
    // Grounded District 1 concrete viaduct pier
    rect(764, 346, 16, 20, '#788494');
    rect(766, 346, 5, 20, '#cfd8e3');
    rect(762, 364, 20, 4, '#5b6675');

    // Stay cables fanning from leaning pylon apex (960, 128) to bridge deck (y=342)
    for (let i = 0; i < 12; i++) {
      const targetX = 790 + i * 15;
      const anchorY = 136 + i * 9;
      line(960 + Math.floor(i * 1.3), anchorY, targetX, 342, '#fff6d6', 1);
    }
    for (let i = 0; i < 8; i++) {
      const targetX = 1006 + i * 10;
      const anchorY = 140 + i * 11;
      line(968 + Math.floor(i * 1.5), anchorY, targetX, 342, '#e6edf5', 1);
    }

    // Sweeping asymmetric curved white concrete pylon anchored cleanly in the river
    poly([
      [988, 358], [974, 240], [954, 128], [966, 128],
      [988, 238], [1006, 358]
    ], '#f5f2e9', ink);
    poly([
      [996, 358], [982, 240], [962, 128], [966, 128],
      [988, 238], [1006, 358]
    ], '#b8c4d4');

    // Bridge concrete river piers & Thu Thiem embankment abutment (x: 1030..1082)
    for (const px of [846, 994]) {
      rect(px - 6, 348, 14, 16, '#8793a3');
      rect(px - 5, 348, 4, 16, '#dce6f0');
    }
    // Right bridgehead landing cleanly onto the Thu Thiem park embankment (x: 1020..1084)
    poly([[1020, 340], [1072, 340], [1086, 346], [1020, 350]], '#d6dee8', ink);
    rect(1022, 346, 20, 14, '#7d8896');
    rect(1024, 346, 6, 14, '#cfd8e3');

    // Sleek white cable-stayed bridge roadway deck spanning cleanly x: 752..1074
    rect(752, 340, 322, 10, ink);
    rect(752, 341, 322, 6, '#f5f2e9');
    rect(752, 346, 322, 3, '#a4b2c4');
    // Warm golden bridge streetlights along deck
    for (let lx = 772; lx <= 1060; lx += 32) {
      rect(lx, 334, 1, 7, '#5b566e');
      rect(lx - 1, 332, 3, 2, '#ffe066');
    }
  }

  // 7. Bitexco Financial Tower (Lotus-Bud Skyscraper + Cantilevered Helipad, cleanly in front of left viaduct)
  function bitexco(g) {
    const { rect, poly, line, ink } = g;
    poly([
      [702, 356], [700, 220], [706, 140], [716, 86], [732, 74],
      [744, 92], [754, 152], [760, 232], [758, 356]
    ], '#23466b', ink);
    poly([
      [703, 354], [702, 220], [708, 142], [717, 88], [728, 78],
      [726, 354]
    ], '#3b6d96');
    poly([
      [705, 354], [704, 220], [710, 144], [718, 92], [721, 92],
      [714, 354]
    ], '#7ab4d4');
    // Sunset orange-gold glass reflection strip
    poly([
      [707, 294], [711, 160], [717, 160], [713, 294]
    ], '#f5ad6e');
    // Horizontal lotus-petal steel floor ribs
    for (let y = 98; y < 348; y += 11) {
      const t = (y - 74) / 276;
      const lx = round(716 - t * 14);
      const rx = round(744 + t * 14);
      line(lx, y, rx, y + 2, '#1a2f4d');
      if (y % 22 === 0) line(lx + 4, y + 3, rx - 4, y + 4, '#ffe066');
    }
    // Iconic Cantilevered Helipad jutting out to the right at y=154
    line(752, 174, 782, 158, ink, 2);
    line(753, 168, 774, 158, '#8faac4', 1);
    rect(750, 152, 36, 6, ink);
    rect(752, 153, 32, 3, '#dce6f0');
    rect(756, 154, 24, 1, '#ffe066');
    line(730, 62, 730, 76, ink, 2);
  }

  // 8. Landmark 81 & Vinhomes Central Park Towers (Grounded on Lush Park Embankment y=328)
  function landmark81District(g) {
    const { rect, frame, line, cluster, p, ink } = g;
    const base = 328; // firmly grounded on the green Vinhomes park embankment above the seawall!

    // Supporting Vinhomes residential glass towers flanking Landmark 81
    const towers = [
      [1066, 206, 28, base - 206, '#2d4b73', '#49739c'],
      [1098, 180, 26, base - 180, '#264266', '#426b94'],
      [1206, 190, 28, base - 190, '#2d4b73', '#4e7ba6'],
      [1238, 218, 26, base - 218, '#243c5e', '#3c628a']
    ];
    for (const [tx, ty, tw, th, dark, lit] of towers) {
      frame(tx, ty, tw, th, dark);
      rect(tx + 2, ty + 2, Math.floor(tw / 2), th - 4, lit);
      for (let wy = ty + 8; wy < base - 6; wy += 8) {
        rect(tx + 4, wy, tw - 8, 2, (wy % 16 === 0) ? '#ffe066' : '#8fd3e8');
      }
    }

    // Landmark 81 — Iconic bundled-tube bamboo-inspired supertall glass spire
    const tubes = [
      [1132, 170, 11, base - 170, '#284a70', '#4f82ad'],
      [1142, 120, 11, base - 120, '#2f5885', '#68a2cc'],
      [1152, 72, 11, base - 72, '#356696', '#82c0e6'],
      [1162, 32, 12, base - 32, '#3c74a8', '#9ee0ff'],
      [1173, 84, 11, base - 84, '#2c537d', '#68a2cc'],
      [1183, 136, 11, base - 136, '#26456b', '#4f82ad'],
      [1193, 188, 11, base - 188, '#213a5c', '#3c668f']
    ];
    for (const [tx, ty, tw, th, baseCol, litCol] of tubes) {
      frame(tx, ty, tw, th, baseCol);
      rect(tx + 1, ty + 2, 4, th - 4, litCol);
      for (let wy = ty + 10; wy < base - 6; wy += 12) {
        rect(tx + 2, wy, tw - 4, 2, wy % 24 === 0 ? '#ffe066' : '#b8f2ff');
      }
      rect(tx + 1, ty + 1, tw - 2, 2, '#ffe066');
    }
    // Soaring crown spire antenna
    line(1165, 18, 1165, 34, ink, 2);
    line(1166, 20, 1166, 33, '#fff6d6', 1);

    // Lush Vinhomes Central Park canopy & riverside park path grounding all towers cleanly above seawall
    for (let x = 1030; x < 1276; x += 16) {
      cluster(x, 329 - (x % 5), 11 + (x % 4), p.leaves, x + 7);
    }
    // Warm park promenade lamps along the Vinhomes embankment
    for (let lx = 1044; lx < 1270; lx += 38) {
      rect(lx, 331, 1, 8, '#4a4559');
      rect(lx - 1, 329, 3, 2, '#ffe066');
    }
  }

  // 9. Ben Thanh Market (Iconic Cream & Terracotta Hall + Central Clock Tower)
  function benThanhMarket(g) {
    const { rect, frame, poly, arch, oval, awning, line, sign, shadow, ink } = g;
    shadow(134, 502, 134, 12);

    frame(6, 408, 254, 90, '#f5e4bc');
    poly([[2, 408], [22, 384], [106, 384], [114, 408]], '#c4513d', ink);
    poly([[154, 408], [162, 384], [244, 384], [264, 408]], '#c4513d', ink);
    for (let tx = 20; tx < 104; tx += 8) line(tx, 385, tx - 4, 407, '#99392c');
    for (let tx = 166; tx < 246; tx += 8) line(tx, 385, tx + 4, 407, '#99392c');

    frame(104, 356, 58, 142, '#f7e9c6');
    rect(106, 358, 10, 138, '#fff7dc');
    rect(152, 358, 8, 138, '#d4bc8c');
    poly([[100, 356], [133, 338], [166, 356]], '#c4513d', ink);
    rect(102, 356, 62, 3, '#fff6d6');
    oval(133, 384, 16, 16, '#c4513d');
    oval(133, 384, 13, 13, '#fff9e6');
    line(133, 384, 133, 375, ink, 2);
    line(133, 384, 140, 386, ink, 2);
    arch(133, 496, 42, 54, '#2b2436', '#fff6d6');
    rect(118, 464, 30, 30, '#e89b48');
    rect(122, 468, 22, 26, '#ffe066');
    sign(133, 412, 'BEN THANH', '#c4513d', '#ffe066', 1);

    for (const bx of [18, 60, 174, 216]) {
      arch(bx + 15, 494, 28, 42, '#3a2c38', '#fff6d6');
      rect(bx + 5, 468, 20, 24, '#ffab5e');
      rect(bx + 7, 474, 16, 14, '#ffe066');
    }
    awning(10, 444, 92, 10, '#c4513d', '#fff6d6');
    awning(164, 444, 92, 10, '#256d75', '#fff6d6');
    sign(56, 426, 'MARKET', '#256d75', '#fff6d6', 1);
    sign(210, 426, 'SPICES', '#c4513d', '#ffe066', 1);
  }

  // 10. Bui Vien Lantern Alley & Street Food Shophouses
  function buiVienAndStreetFood(g) {
    const { rect, frame, block, awning, sign, line, oval, cluster, p, ink } = g;
    const shops = [
      { x: 268, w: 58, h: 112, wall: '#f0c975', trim: '#c4513d', label: 'BUI VIEN', col: '#ff5a5f' },
      { x: 328, w: 58, h: 100, wall: '#e8d8b5', trim: '#256d75', label: 'PHO', col: '#256d75' },
      { x: 388, w: 60, h: 118, wall: '#f2b880', trim: '#c4513d', label: 'BANH MI', col: '#c4513d' },
      { x: 450, w: 62, h: 104, wall: '#f5e4bc', trim: '#246950', label: 'SAIGON', col: '#246950' }
    ];

    for (let i = 0; i < shops.length; i++) {
      const s = shops[i];
      const top = 496 - s.h;
      block(s.x, top, s.w, s.h, s.wall, '#998268', '#fff6d6', 8);
      for (const wx of [s.x + 10, s.x + s.w - 22]) {
        frame(wx, top + 14, 13, 22, '#246950');
        rect(wx + 2, top + 16, 9, 18, (i + wx) % 2 ? '#ffe066' : '#3a5d66');
        rect(wx - 2, top + 34, 17, 2, ink);
      }
      frame(s.x + 5, 456, s.w - 10, 38, '#2b2436');
      rect(s.x + 7, 462, s.w - 14, 30, '#e89b48');
      rect(s.x + 11, 468, s.w - 22, 18, '#ffe066');
      awning(s.x + 3, 444, s.w - 2, 10, s.trim, '#fff6d6');
      sign(s.x + Math.floor(s.w / 2), 426, s.label, s.col, '#ffe066', 1);
    }

    line(272, 412, 508, 418, ink, 2);
    line(272, 422, 508, 410, ink, 1);
    for (let lx = 282; lx <= 498; lx += 24) {
      const ly = 414 + round(Math.sin(lx * 0.04) * 4);
      const isRed = ((lx / 24) | 0) % 2 === 0;
      oval(lx, ly + 6, 5, 6, ink);
      oval(lx, ly + 6, 4, 5, isRed ? '#ff5a5f' : '#ffe066');
      oval(lx, ly + 6, 2, 3, '#fff6d6');
    }

    for (const gx of [264, 514]) cluster(gx, 404, 11, p.leaves, gx);
  }

  // ── PASS 3: Waterfront Balustrade, Pier Details & Foreground Framing ─────────────────────────────
  function waterfrontTrim(g) {
    const { rect, frame, line, oval, sign, cluster, p, ink } = g;

    for (const [left, right] of [[522, 892], [982, 1272]]) {
      rect(left, 492, right - left, 3, ink);
      rect(left, 492, right - left, 1, '#fff6d6');
      for (let x = left; x < right; x += 28) {
        frame(x, 488, 6, 18, '#a67b5b');
        rect(x + 1, 489, 4, 2, '#fff6d6');
        line(x + 5, 496, x + 28, 496, '#5b566e', 1);
      }
    }

    sign(640, 495, 'NGUYEN HUE', '#256d75', '#ffe066', 1);
    sign(1062, 495, 'BACH DANG', '#c4513d', '#fff6d6', 1);
    for (const bx of [899, 975]) {
      oval(bx, 488, 7, 7, ink);
      oval(bx, 488, 6, 6, '#ff5a5f');
      rect(bx - 1, 482, 2, 12, '#fff6d6');
      rect(bx - 6, 487, 12, 2, '#fff6d6');
      oval(bx, 488, 3, 3, '#256d75');
    }

    for (const fx of [16, 256, 516, 856, 1264]) {
      for (let j = -2; j <= 2; j++) {
        cluster(fx + j * 11, 715 + Math.abs(j), 10, p.leaves, fx + j);
      }
      cluster(fx, 714, 7, p.flowers, fx + 3);
    }
  }

  PC.SceneComposer.defineBackdrop('ho-chi-minh', (composer, cfg) => {
    const draw = ctx => PC.StreetKit.painter(ctx, cfg.palette);
    composer.pass(1, 'tropical dusk sky, Saigon River, embankment and lotus promenade', ctx => {
      const g = draw(ctx);
      sky(g);
      saigonRiver(g);
      promenade(g);
    });
    composer.pass(2, 'volumetric colonial heritage, skyline, Ba Son Bridge and Ben Thanh Market', ctx => {
      const g = draw(ctx);
      notreDame(g);
      postOffice(g);
      operaHouse(g);
      cityHall(g);
      cafeApartments(g);
      landmark81District(g);
      baSonBridge(g);
      bitexco(g);
      benThanhMarket(g);
      buiVienAndStreetFood(g);
    });
    composer.pass(3, 'waterfront balustrade, pier trim and tropical framing', ctx => {
      waterfrontTrim(draw(ctx));
    });
  });
})(window);
