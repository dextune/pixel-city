/* Sydney golden-afternoon harbour panorama: Luna Park, Sydney Harbour Bridge,
   Sydney Opera House on Bennelong Point, Customs House, Sydney Tower Eye,
   Barangaroo/Circular Quay CBD skyline, Sydney Harbour, Circular Quay & Botanic Garden. */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const hash = PC.MathUtils.hash2D;
  const round = Math.round;

  function sky(g) {
    const { ctx, rect, cloud, oval, poly, cluster, p } = g;
    const bands = [
      '#1f64a8', '#2a75ba', '#3b88cc', '#559cd9', '#77b3e3',
      '#a0c8e8', '#c8dbe6', '#e6d8c3', '#f5cfa3', '#fbdba9'
    ];
    for (let i = 0; i < bands.length; i++) {
      const h = (i === bands.length - 1) ? 180 : 21;
      rect(0, i * 20, 1280, h, bands[i]);
      if (i > 0) PC.DrawUtils.drawDitherSeam(ctx, 0, i * 20 - 4, 1280, 4, bands[i], 0.52);
    }
    // Radiant Australian golden-afternoon sun over the western harbour
    PC.SkyWaterKit.drawCelestialGlow(ctx, 292, 152, [
      { rx: 148, ry: 96, col: '#fbdba9', alpha: 0.16 },
      { rx: 96, ry: 66, col: '#ffe8b8', alpha: 0.22 },
      { rx: 52, ry: 42, col: '#fff7d9', alpha: 0.34 }
    ]);
    oval(292, 152, 23, 23, '#fffbeb');
    // Crisp sunlit cumulus clouds drifting over Port Jackson
    const dayCloud = ['#9ebbd6', '#e8eef5', '#fffaf0'];
    const placements = [
      [96, 56, 78], [268, 44, 62], [516, 68, 90], [724, 52, 76],
      [918, 72, 84], [1166, 54, 76], [1252, 92, 58]
    ];
    for (let i = 0; i < placements.length; i++) {
      cloud(placements[i][0], placements[i][1], placements[i][2], dayCloud, placements[i][0]);
    }
    // Distant North Sydney, Kirribilli & Cremorne wooded headlands
    poly([
      [0, 224], [74, 206], [168, 202], [254, 216], [356, 210],
      [482, 226], [612, 224], [768, 228], [940, 222], [1120, 212],
      [1280, 218], [1280, 360], [0, 360]
    ], '#567896');
    // North Sydney & Kirribilli low distant towers & eucalyptus ridge on the left
    for (let x = 0; x < 540; x += 20) {
      const h = 10 + Math.floor(hash(x, 23) * 28);
      rect(x, 226 - h, 17, h + 128, x % 40 === 0 ? '#466685' : '#537391');
      rect(x + 14, 226 - h, 3, h + 128, '#344f6b');
      if (hash(x, 47) > 0.48) {
        rect(x + 3, 228 - h + 4, 3, 4, '#ffe8b8');
        rect(x + 9, 228 - h + 10, 3, 4, '#a6d2ed');
      }
    }
    // Green Kirribilli headland foliage tucked along the northern shore
    for (let i = 0; i < 28; i++) {
      const fx = 8 + i * 21;
      const fy = 266 + round(hash(i, 19) * 34);
      cluster(fx, fy, 11 + (i % 7), p.leaves, i + 17);
    }
  }

  function sydneyHarbour(g) {
    const { rect, ctx, line } = g;
    // Sparkling cobalt-to-turquoise Sydney Harbour water (y=356..488)
    const bands = [
      '#15487d', '#19568f', '#1e65a1', '#2475b0',
      '#2c87bd', '#3396c4', '#2679a8', '#1b5b87'
    ];
    for (let y = 356; y <= 488; y++) {
      const idx = Math.min(bands.length - 1, Math.floor((y - 356) / 17));
      rect(0, y, 1280, 1, bands[idx]);
      if (idx > 0 && (y - 356) % 17 < 5) {
        for (let x = 0; x < 1280; x += 22) {
          if (hash(x, y) < 0.48) rect(x, y, 13, 1, bands[idx - 1]);
        }
      }
    }
    // Crisp sunlit harbour wave texture
    for (let i = 0; i < 1900; i++) {
      const x = round(hash(i, 71) * 1280);
      const y = 360 + round(hash(i, 23) * 122);
      ctx.globalAlpha = i % 3 ? 0.25 : 0.15;
      rect(x, y, 4 + (i % 18), 1, i % 2 ? '#8ed4e8' : '#0f3359');
    }
    // Golden afternoon sun-path on the western harbour beneath the Bridge
    for (let i = 0; i < 220; i++) {
      const u = hash(i, 83);
      const x = 296 + (hash(i, 17) - 0.5) * (46 + u * 170);
      ctx.globalAlpha = 0.52 - u * 0.34;
      rect(x, 364 + u * 112, 3 + (i % 16), 1, '#ffebb3');
    }
    // Shimmering reflections of the Opera House white shells, Bridge pylons & Sydney Tower
    for (let i = 0; i < 110; i++) {
      const y = 364 + round(hash(i, 31) * 110);
      ctx.globalAlpha = 0.30;
      rect(760 + round((hash(i, 5) - 0.5) * 195), y, 7 + (i % 14), 2, '#f6f0e4');
      rect(368 + round((hash(i, 11) - 0.5) * 160), y, 5 + (i % 10), 2, '#9eb0c4');
      rect(1084 + round((hash(i, 9) - 0.5) * 34), y, 4 + (i % 10), 2, '#f5c75d');
    }
    // Deep seawall shadow & gentle wave glint along the sandstone quay wall
    ctx.globalAlpha = 0.45;
    rect(0, 478, 1280, 10, '#0e2845');
    ctx.globalAlpha = 0.32;
    for (let x = 0; x < 1280; x += 14) {
      rect(x, 476 + (x % 3), 8, 1, '#a6e0f0');
    }
    ctx.globalAlpha = 1;
    line(0, 356, 1280, 356, '#f5cfa3');

    // Warm Hawkesbury sandstone Circular Quay seawall (y=486..514)
    rect(0, 486, 1280, 26, '#8f795e');
    rect(0, 486, 1280, 2, '#162333');
    for (let row = 0; row < 3; row++) {
      const ry = 489 + row * 6;
      const off = (row & 1) ? 14 : 0;
      for (let x = -off; x < 1280; x += 28) {
        rect(x, ry, 26, 5, (x + row * 7) % 56 === 0 ? '#b39a78' : '#a18868');
        rect(x, ry, 26, 1, '#d9be98');
        rect(x + 26, ry, 2, 5, '#5e4f3d');
      }
    }
    // Weathered timber wharf pilings along the seawall
    for (let x = 198; x < 860; x += 68) {
      if (x > 570 && x < 690) continue;
      rect(x, 482, 6, 30, '#594230');
      rect(x + 1, 483, 2, 28, '#87684e');
    }
    // White harbour foam glint at waterline
    for (let x = 4; x < 1280; x += 24) {
      rect(x, 485, 10 + (x % 9), 1, '#d9f2fa');
    }
  }

  function sydneyPlazaMosaic(g, cx, cy) {
    const { rect, oval, line, ink } = g;
    // Circular Quay Maritime Compass Rose & Southern Cross sandstone mosaic
    oval(cx, cy, 98, 41, '#1e4266');
    oval(cx, cy, 94, 39, '#e3d6be');
    oval(cx, cy, 86, 35, '#2a7b8c');
    oval(cx, cy, 82, 33, '#d9be98');
    // 16 maritime compass spokes
    for (let i = 0; i < 16; i++) {
      const a = (Math.PI * 2 * i) / 16;
      const x1 = cx + round(Math.cos(a) * 32);
      const y1 = cy + round(Math.sin(a) * 13);
      const x2 = cx + round(Math.cos(a) * 82);
      const y2 = cy + round(Math.sin(a) * 33);
      line(x1, y1, x2, y2, i % 2 ? '#1f64a8' : '#c4583c', 2);
      rect(x2 - 2, y2 - 1, 4, 2, '#fff7e0');
    }
    // Deep harbour-blue central medallion with stylized Southern Cross stars
    oval(cx, cy, 40, 18, ink);
    oval(cx, cy, 38, 17, '#f5c75d');
    oval(cx, cy, 33, 14, '#f4ecdc');
    oval(cx, cy, 29, 12, '#1a4978');
    // Five golden Southern Cross stars inside the compass medallion
    const stars = [[0, -7], [-11, -1], [11, -2], [0, 7], [6, 2]];
    for (let i = 0; i < stars.length; i++) {
      const sx = cx + stars[i][0];
      const sy = cy + stars[i][1];
      rect(sx - 2, sy, 5, 1, '#ffe594');
      rect(sx, sy - 2, 1, 5, '#ffe594');
      rect(sx, sy, 1, 1, '#ffffff');
    }
  }

  function promenadeAndWharf(g) {
    const { rect, frame, paving, shadow } = g;
    paving(512);
    // Upper Hawkesbury sandstone coping curb along the harbour seawall
    rect(0, 504, 1280, 10, '#8f795e');
    rect(0, 504, 1280, 3, '#f4ecdc');
    for (let x = 0; x < 1280; x += 24) rect(x, 508, 22, 5, '#c7b08e');

    // Sunlit timber harbour boardwalk strip along Circular Quay (y=514..544)
    for (let y = 515; y < 543; y += 7) {
      const off = ((y / 7) | 0) % 2 ? 12 : 0;
      for (let x = -off; x < 1280; x += 24) {
        const k = hash(x, y);
        rect(x, y, 23, 6, k > 0.55 ? '#b88e65' : (k > 0.25 ? '#a67d56' : '#946e4a'));
        rect(x, y, 22, 1, '#d6b289');
      }
    }
    rect(0, 543, 1280, 3, '#594838');
    rect(0, 546, 1280, 2, '#f4ecdc');

    // Warm ochre-sandstone & teal harbourfront promenade runner (y=578..598)
    rect(0, 576, 1280, 2, '#4a607a');
    rect(0, 578, 1280, 20, '#b57b52');
    for (let row = 0; row < 4; row++) {
      const ry = 578 + row * 5;
      const off = (row & 1) ? 7 : 0;
      for (let x = -off; x < 1280; x += 14) {
        const k = hash(x, ry);
        rect(x, ry, 13, 4, k > 0.55 ? '#c98c60' : '#a36c45');
        rect(x, ry, 12, 1, '#deb087');
      }
    }
    for (let x = 18; x < 1265; x += 44) {
      if (x > 330 && x < 382) continue;
      if (x > 520 && x < 740) continue;
      rect(x, 587, 16, 2, '#f4ecdc');
    }
    rect(0, 598, 1280, 2, '#f4ecdc');
    rect(0, 600, 1280, 2, '#4a607a');

    // Lower sandstone flagstone terrace band (y=674..720)
    rect(0, 672, 1280, 3, '#5c5042');
    rect(0, 675, 1280, 2, '#f4ecdc');
    for (let y = 677; y < 720; y += 11) {
      const off = ((y / 11) | 0) % 2 ? 12 : 0;
      for (let x = -off; x < 1280; x += 24) {
        const k = hash(x, y + 3);
        rect(x, y, 23, 10, k > 0.5 ? '#c7b497' : '#b5a387');
        rect(x, y, 22, 1, '#e6d7be');
      }
    }

    // Pedestrian crosswalk connecting The Rocks & Circular Quay at x=340..374
    for (let y = 550; y <= 686; y += 14) {
      rect(340, y, 34, 7, '#f5eee0');
      rect(340, y + 6, 34, 1, '#7a6f60');
    }

    // Circular Quay Maritime Compass Rose & Southern Cross Plaza Mosaic
    sydneyPlazaMosaic(g, 632, 622);

    // Circular Quay Ferry Wharf Pier jutting into Sydney Harbour (x=582..678, y=452..524)
    shadow(634, 484, 54, 24);
    frame(582, 452, 96, 70, '#594230');
    for (let i = 0; i < 10; i++) {
      rect(584, 454 + i * 7, 92, 6, i % 2 ? '#b88b5e' : '#cca174');
      rect(584, 454 + i * 7, 92, 1, '#f0d6b2');
      rect(588, 457 + i * 7, 2, 2, '#3d2c20');
      rect(670, 457 + i * 7, 2, 2, '#3d2c20');
    }
    // Green-and-gold wharf safety bollards
    for (const x of [582, 676]) {
      for (const y of [450, 482, 512]) {
        frame(x - 4, y - 4, 10, 16, '#247a4b');
        rect(x - 3, y - 3, 8, 3, '#f5c75d');
      }
    }
  }

  function lunaPark(g) {
    const { rect, frame, oval, poly, line, sign, ink } = g;
    // Iconic Luna Park Ferris Wheel rising behind the North Shore entrance
    const wx = 44, wy = 236, wr = 34;
    line(wx, wy, wx - 16, 326, '#384c63', 2);
    line(wx, wy, wx + 16, 326, '#384c63', 2);
    for (let i = 0; i < 12; i++) {
      const a = (Math.PI * 2 * i) / 12;
      const gx = wx + round(Math.cos(a) * wr);
      const gy = wy + round(Math.sin(a) * wr);
      line(wx, wy, gx, gy, '#d9e3f0', 1);
      rect(gx - 2, gy - 2, 5, 5, i % 2 ? '#e05248' : '#f5c75d');
    }
    oval(wx, wy, 5, 5, '#ffe594');

    // Art Deco carnival twin towers flanking the smiling entrance
    for (const tx of [12, 114]) {
      frame(tx, 256, 20, 98, '#f4ecdc');
      rect(tx + 2, 258, 16, 10, '#d43f35');
      rect(tx + 2, 272, 16, 6, '#f5c75d');
      poly([[tx - 1, 256], [tx + 10, 232], [tx + 21, 256]], '#d43f35', ink);
      rect(tx + 9, 222, 2, 12, '#f5c75d');
      rect(tx + 6, 286, 8, 12, '#ffe594');
    }
    // The legendary giant smiling Luna Park Face archway (x=32..114, y=266..354)
    oval(73, 304, 42, 40, ink);
    oval(73, 304, 40, 38, '#f7dfb8');
    oval(73, 296, 36, 26, '#ffedd1');
    // Rosy cheeks & arched eyebrows
    oval(46, 306, 7, 5, '#e87a72');
    oval(100, 306, 7, 5, '#e87a72');
    // Bright eyes
    oval(58, 292, 6, 5, '#ffffff');
    oval(88, 292, 6, 5, '#ffffff');
    oval(58, 292, 3, 3, '#1f64a8');
    oval(88, 292, 3, 3, '#1f64a8');
    // Red nose
    oval(73, 303, 5, 6, '#d43f35');
    // Iconic wide toothy smiling entrance mouth
    rect(46, 314, 54, 40, '#162333');
    rect(48, 316, 50, 7, '#fffaf0');
    for (let x = 54; x < 96; x += 7) rect(x, 316, 1, 7, '#162333');
    // Warm lit carnival boardwalk inside mouth
    rect(52, 325, 42, 29, '#f5a951');
    rect(58, 332, 30, 22, '#ffe594');
    sign(73, 252, 'LUNA PARK', '#d43f35', '#ffe594', 1);
  }

  function harbourBridge(g) {
    const { rect, frame, block, line, arch, sign, ink } = g;
    const xL = 166, xR = 546;
    const deckY = 224;
    const archSpan = xR - xL;
    const midX = (xL + xR) / 2;

    // Steel approach viaducts extending beyond the granite pylons
    rect(96, deckY, 72, 16, '#5b6c80');
    rect(544, deckY, 76, 16, '#5b6c80');
    for (let x = 104; x < 164; x += 20) arch(x, 354, 16, 114, '#2a4666', '#9eb0c4');
    for (let x = 556; x < 614; x += 20) arch(x, 354, 16, 114, '#2a4666', '#9eb0c4');

    // Upper & lower parabolic steel arch chords ("The Coathanger")
    const steps = 38;
    let prevUx = xL, prevUy = deckY - 40;
    let prevLx = xL, prevLy = deckY - 12;
    for (let i = 1; i <= steps; i++) {
      const u = i / steps;
      const x = round(xL + u * archSpan);
      const norm = (x - midX) / (archSpan / 2);
      const lift = 1 - norm * norm;
      const uy = round(deckY - 40 - lift * 112);
      const ly = round(deckY - 12 - lift * 96);
      // Diagonal steel truss X-bracing between upper & lower chords
      line(prevUx, prevUy, x, ly, '#455569', 1);
      line(prevLx, prevLy, x, uy, '#6f8299', 1);
      // Vertical steel hanger cables dropping to the bridge road/rail deck
      if (i % 2 === 0 && ly < deckY - 4) {
        line(x, ly, x, deckY, '#5b6c80', 1);
      }
      // Thick steel chords with sunlit top rim
      line(prevUx, prevUy, x, uy, ink, 3);
      line(prevUx, prevUy - 1, x, uy - 1, '#9fb0c4', 1);
      line(prevLx, prevLy, x, ly, ink, 3);
      line(prevLx, prevLy - 1, x, ly - 1, '#8496ab', 1);
      prevUx = x; prevUy = uy;
      prevLx = x; prevLy = ly;
    }

    // Main steel deck girder carrying Sydney Trains & Cahill Expressway
    frame(110, deckY, 502, 18, '#536478');
    rect(112, deckY + 1, 498, 3, '#a6b7cc');
    rect(112, deckY + 14, 498, 3, '#2d3b4d');
    for (let x = 120; x < 606; x += 12) {
      rect(x, deckY + 4, 2, 10, '#364559');
    }

    // Twin monumental Moruya granite pylons (North & South-East)
    for (const px of [144, 536]) {
      // Lower sandstone abutment base
      block(px - 6, 240, 44, 116, '#b5a288', '#6b5e4e', '#e3d3b8', 10);
      // Tall carved granite pylon shaft rising above the deck
      block(px, 148, 32, 208, '#c7b69c', '#736759', '#f0e4cc', 9);
      // Classic arched observation windows & recessed vertical stone ribs
      rect(px + 2, 166, 28, 3, '#7a6e5f');
      rect(px + 2, 240, 28, 3, '#7a6e5f');
      arch(px + 16, 214, 12, 34, '#233b56', '#f0e4cc');
      rect(px + 14, 196, 4, 14, '#ffe594');
      arch(px + 16, 304, 14, 42, '#233b56', '#e3d3b8');
      // Crown parapet cap
      rect(px - 2, 144, 36, 5, '#d9cab0');
      rect(px - 2, 144, 36, 2, '#fff7e0');
    }
    // Australian flags fluttering atop the arch apex
    rect(368, 56, 2, 18, ink);
    rect(370, 57, 12, 7, '#1f4d99');
    rect(370, 57, 5, 4, '#d43f35');
    rect(377, 61, 2, 2, '#ffffff');
    sign(368, 244, 'HARBOUR BRIDGE', '#233b56', '#ffe594', 1);
  }

  // Helper to paint one billowing glazed-ceramic Opera House shell sail
  function drawOperaShell(g, baseX, baseY, tipX, tipY, width, leanDir) {
    const { poly, line, ink } = g;
    const leftX = baseX - round(width * 0.5);
    const rightX = baseX + round(width * 0.5);
    const midOuterX = round((leanDir > 0 ? leftX : rightX) * 0.45 + tipX * 0.55 - leanDir * 8);
    const midOuterY = round(baseY * 0.42 + tipY * 0.58);
    const midInnerX = round((leanDir > 0 ? rightX : leftX) * 0.55 + tipX * 0.45 - leanDir * 4);
    const midInnerY = round(baseY * 0.55 + tipY * 0.45);

    // Outer vaulted ceramic shell body
    const pts = leanDir > 0
      ? [[leftX, baseY], [midOuterX, midOuterY], [tipX, tipY], [midInnerX, midInnerY], [rightX, baseY]]
      : [[leftX, baseY], [midInnerX, midInnerY], [tipX, tipY], [midOuterX, midOuterY], [rightX, baseY]];
    poly(pts, '#f4ecdc', ink);

    // Sunlit warm-cream ridge highlight on the western (left) face
    poly([
      [leftX + 2, baseY - 1],
      [midOuterX + 1, midOuterY + 1],
      [tipX, tipY + 2],
      [baseX - 2, baseY - 1]
    ], '#fffbf2');

    // Subtle cool blue-gray shadow facet on the eastern/lower curve
    poly([
      [baseX + 3, baseY - 1],
      [tipX, tipY + 4],
      [midInnerX - 1, midInnerY + 1],
      [rightX - 2, baseY - 1]
    ], '#d9d2c5');

    // Recessed dark bronze-glass curtain mouth tucked beneath the open sail rim
    const mouthX1 = leanDir > 0 ? baseX + 2 : leftX + 4;
    const mouthX2 = leanDir > 0 ? rightX - 3 : baseX - 2;
    const mouthTipX = round((mouthX1 + mouthX2) * 0.5 + leanDir * 4);
    const mouthTipY = round(baseY - (baseY - tipY) * 0.48);
    poly([[mouthX1, baseY], [mouthTipX, mouthTipY], [mouthX2, baseY]], '#26384d', ink);
    // Warm sunlit golden mullions inside the glass atrium
    line(mouthTipX, mouthTipY + 4, mouthX1 + 4, baseY - 1, '#c99b5b', 1);
    line(mouthTipX, mouthTipY + 4, mouthX2 - 4, baseY - 1, '#c99b5b', 1);
    line(mouthTipX, mouthTipY + 5, mouthTipX, baseY - 1, '#ffe594', 1);
  }

  function sydneyOperaHouse(g) {
    const { rect, frame, arch, sign } = g;
    // Bennelong Point broad pink-granite podium & waterfront concourse (x=616..956, y=322..358)
    frame(616, 326, 340, 32, '#c9a68b');
    rect(618, 328, 336, 4, '#f4e3d0');
    rect(618, 352, 336, 5, '#8c6d58');
    // Monumental podium arcade arches glowing warmly along the seawall
    for (let x = 634; x <= 936; x += 22) {
      arch(x, 354, 14, 18, '#233b56', '#e8ccb5');
      rect(x - 3, 342, 6, 10, '#f5c75d');
    }

    // Cluster 3 (Far Right): Bennelong Restaurant smaller twin sails
    drawOperaShell(g, 922, 326, 944, 266, 52, 1);
    drawOperaShell(g, 900, 326, 916, 250, 56, 1);

    // Cluster 2 (Center-Right): Joan Sutherland Theatre sails
    drawOperaShell(g, 804, 326, 782, 236, 66, -1);
    drawOperaShell(g, 836, 326, 858, 198, 80, 1);
    drawOperaShell(g, 864, 326, 888, 224, 68, 1);

    // Cluster 1 (Hero Center-Left): Tall Concert Hall billowing sails
    drawOperaShell(g, 658, 326, 636, 234, 68, -1);
    drawOperaShell(g, 704, 326, 728, 180, 88, 1);
    drawOperaShell(g, 742, 326, 768, 206, 78, 1);
    drawOperaShell(g, 774, 326, 796, 244, 58, 1);

    // Crisp horizontal podium terrace step in front of the sails
    rect(618, 322, 336, 5, '#e8ccb5');
    rect(618, 322, 336, 2, '#fff7e0');
    sign(786, 332, 'OPERA HOUSE', '#233b56', '#ffe594', 1);
  }

  function cbdAndSydneyTower(g) {
    const { rect, frame, block, poly, arch, sign, ink } = g;
    // Circular Quay & Barangaroo sunlit glass skyscrapers (x=966..1280)
    const towers = [
      [968, 198, 46, 158, '#6b8aa6', '#364d63'],
      [1020, 174, 52, 182, '#537391', '#283e54'],
      [1120, 156, 54, 200, '#7896b0', '#3d556b'],
      [1180, 188, 48, 168, '#5c7c99', '#2e455c'],
      [1234, 166, 46, 190, '#6b859e', '#35495e']
    ];
    for (let i = 0; i < towers.length; i++) {
      const [x, y, w, h, face, side] = towers[i];
      block(x, y, w, h, face, side, '#b8d1e6', 9);
      for (let wy = y + 8; wy < y + h - 18; wy += 10) {
        for (let wx = x + 5; wx < x + w - 6; wx += 8) {
          const lit = hash(wx, wy) > 0.34;
          rect(wx, wy, 5, 6, lit ? (hash(wy, wx) > 0.5 ? '#ffe8b0' : '#a8d5f0') : '#23374d');
        }
      }
    }

    // Iconic Sydney Tower Eye at x=1084 with golden faceted turret & cable shaft
    const tx = 1084;
    // Tall slender shaft with diagonal tension cables
    poly([[tx - 7, 122], [tx + 7, 122], [tx + 12, 356], [tx - 12, 356]], '#9fb0c4', ink);
    rect(tx - 6, 122, 5, 234, '#e6eef5');
    rect(tx + 3, 122, 5, 234, '#596d82');
    // Spire & red/white aviation mast
    rect(tx - 1, 20, 2, 66, '#f4ecdc');
    rect(tx - 2, 56, 4, 28, '#d9a43b');
    // Faceted golden observation turret (y=84..122)
    poly([
      [tx - 14, 84], [tx + 14, 84], [tx + 24, 102],
      [tx + 16, 122], [tx - 16, 122], [tx - 24, 102]
    ], '#d99e32', ink);
    poly([
      [tx - 14, 84], [tx, 84], [tx - 4, 122], [tx - 16, 122], [tx - 23, 102]
    ], '#ffe07d');
    // Observation deck panoramic windows
    rect(tx - 21, 98, 42, 8, '#162333');
    for (let wx = tx - 19; wx <= tx + 17; wx += 4) {
      rect(wx, 99, 2, 6, '#fff2ba');
    }
    rect(tx - 18, 110, 36, 4, '#233b56');

    // Heritage 1845 Customs House at the base of Circular Quay (x=966..1074, y=278..356)
    block(966, 282, 106, 74, '#d9be98', '#877156', '#f7ead5', 10);
    rect(967, 314, 104, 3, '#8f795e');
    // Classical pediment & rooftop clock
    poly([[994, 282], [1019, 266], [1044, 282]], '#e8d4b5', ink);
    frame(1014, 272, 10, 8, '#fff7e0');
    rect(1018, 274, 2, 4, ink);
    // Warm sunlit arched colonnade
    for (let x = 978; x <= 1060; x += 16) {
      arch(x, 312, 10, 20, '#233b56', '#fff7e0');
      rect(x - 2, 298, 4, 11, '#ffe594');
      arch(x, 352, 12, 26, '#1f3247', '#f0dfc2');
      rect(x - 3, 336, 6, 14, '#f5c75d');
    }
    sign(1019, 320, 'QUAY', '#233b56', '#ffe594', 1);
  }

  function rocksArcadeCorner(g) {
    const { rect, frame, block, arch, awning, sign, shadow } = g;
    // Historic Hawkesbury sandstone building at The Rocks (far-left foreground edge)
    shadow(88, 536, 102, 14);
    block(-10, 412, 182, 122, '#d9be98', '#7d6850', '#f4e6ce', 16);
    // Terracotta slate roof band
    rect(0, 410, 174, 5, '#c4583c');
    // Upper heritage sandstone windows
    for (const x of [24, 72, 120]) {
      frame(x, 424, 26, 30, '#233b56');
      rect(x + 2, 426, 22, 26, '#f5c97a');
      rect(x + 12, 426, 2, 26, '#233b56');
      rect(x + 2, 438, 22, 2, '#233b56');
    }
    // Ground-floor arched market & pub doorways
    for (const x of [36, 92, 146]) {
      arch(x, 532, 38, 52, '#233b56', '#f4e6ce');
      rect(x - 12, 496, 24, 32, '#ffe099');
      rect(x - 1, 496, 2, 32, '#233b56');
    }
    awning(2, 468, 172, 14, '#247a4b');
    sign(44, 454, 'THE ROCKS', '#233b56', '#ffe594', 1);
    sign(130, 454, 'MARKET', '#c4583c', '#fff7e0', 1);
  }

  function botanicGardenEdge(g) {
    const { rect, frame, cluster, sign, p, ink } = g;
    // Royal Botanic Garden sandstone terrace wall & lush Australian flora (x=872..1274)
    frame(872, 480, 402, 34, '#d9be98');
    rect(874, 481, 398, 3, '#fff7e0');
    for (let x = 880; x < 1270; x += 32) {
      rect(x, 485, 2, 28, '#9e8564');
      frame(x + 8, 490, 16, 16, '#c7ab85');
    }
    // Wrought-iron heritage garden fence atop sandstone wall
    rect(872, 464, 402, 2, ink);
    for (let x = 876; x < 1272; x += 8) {
      rect(x, 466, 2, 14, '#233b56');
    }
    // Lush Moreton Bay fig, eucalyptus & crimson waratah blooms behind the wall
    for (let x = 884; x < 1266; x += 28) {
      cluster(x, 468 + ((x / 28) & 1) * 4, 18, p.leaves, x);
      if ((x / 28) % 2 === 0) {
        cluster(x + 6, 464, 7, p.flowers, x + 5);
      }
    }
    sign(1072, 450, 'BOTANIC GARDEN', '#1e3b2f', '#ffe594', 1);
  }

  function promenadeDetails(g) {
    const { rect, frame, sign, cluster, p, ink } = g;
    // Circular Quay waterfront railing along y=496..514 (open at Ferry Wharf Pier x=582..678)
    const spans = [[182, 578], [682, 868]];
    for (let s = 0; s < spans.length; s++) {
      const [left, right] = spans[s];
      rect(left, 496, right - left, 3, ink);
      rect(left, 496, right - left, 1, '#f4ecdc');
      for (let x = left; x < right; x += 24) {
        frame(x, 494, 6, 20, '#2a7b8c');
        rect(x + 1, 495, 4, 2, '#ffe594');
        for (let b = x + 8; b < Math.min(right, x + 24); b += 5) {
          rect(b, 499, 1, 13, '#233b56');
        }
      }
    }
    sign(630, 444, 'WHARF 3', '#247a4b', '#ffe594', 1);
    sign(786, 488, 'WHARF 4', '#247a4b', '#ffe594', 1);
    botanicGardenEdge(g);
    // Foreground native waratah & eucalyptus planters along the bottom edge
    for (const fx of [16, 304, 542, 728, 1068, 1264]) {
      for (let j = -2; j <= 2; j++) {
        cluster(fx + j * 10, 714 + (j & 1) * 2, 9, p.leaves, fx + j);
        cluster(fx + j * 8, 715, 5, p.flowers, fx + j + 3);
      }
    }
  }

  PC.SceneComposer.defineBackdrop('sydney', (composer, cfg) => {
    const draw = ctx => PC.StreetKit.painter(ctx, cfg.palette);
    composer.pass(1, 'sunlit afternoon sky, Sydney Harbour, sandstone seawall, promenade and ferry wharf', ctx => {
      const g = draw(ctx);
      sky(g);
      sydneyHarbour(g);
      promenadeAndWharf(g);
    });
    composer.pass(2, 'Luna Park, Sydney Harbour Bridge, Sydney Opera House, Customs House and Sydney Tower Eye', ctx => {
      const g = draw(ctx);
      lunaPark(g);
      harbourBridge(g);
      sydneyOperaHouse(g);
      cbdAndSydneyTower(g);
      rocksArcadeCorner(g);
    });
    composer.pass(3, 'Circular Quay railings, Wharf signage, Royal Botanic Garden wall and foreground flora', ctx => {
      promenadeDetails(draw(ctx));
    });
  });
})(window);
