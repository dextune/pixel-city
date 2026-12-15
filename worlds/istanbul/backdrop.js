/* Istanbul Anatolian crimson-gold sunset panorama: Blue Mosque (6 minarets),
   Hagia Sophia (4 minarets), Topkapi Palace, Bosphorus Suspension Bridge,
   Maiden's Tower (Kiz Kulesi), Galata Tower, Karakoy terraced houses,
   Galata Bridge with fishermen, Spice Bazaar arcade & Eminonu Promenade. */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const hash = PC.MathUtils.hash2D;
  const round = Math.round;

  function sky(g) {
    const { ctx, rect, cloud, oval, poly, line } = g;
    // Anatolian crimson-gold sunset bands: deep plum-indigo to saffron-honey
    const bands = [
      '#2b1e3d', '#3e244a', '#592b52', '#7a3354', '#9e3e50',
      '#bf5149', '#d96e48', '#eb9150', '#f5b769', '#fad98e'
    ];
    for (let i = 0; i < bands.length; i++) {
      const h = (i === bands.length - 1) ? 175 : 22;
      rect(0, i * 21, 1280, h, bands[i]);
      if (i > 0) PC.DrawUtils.drawDitherSeam(ctx, 0, i * 21 - 4, 1280, 4, bands[i], 0.55);
    }
    // Crisp twilight crescent moon & subtle stars in the upper plum-indigo sky
    oval(148, 44, 11, 11, '#fff3d1');
    oval(153, 41, 10, 10, '#3e244a');
    for (let i = 0; i < 24; i++) {
      const sx = round(hash(i, 13) * 1240) + 20;
      const sy = 10 + round(hash(i, 29) * 58);
      if (sx > 130 && sx < 168 && sy > 28 && sy < 60) continue;
      rect(sx, sy, (i % 4 === 0) ? 2 : 1, (i % 4 === 0) ? 2 : 1, i % 2 ? '#ffe5a3' : '#f2c4b8');
    }
    // Low golden sunset sun behind the Historic Peninsula
    PC.SkyWaterKit.drawCelestialGlow(ctx, 496, 178, [
      { rx: 165, ry: 108, col: '#f5b769', alpha: 0.16 },
      { rx: 108, ry: 74, col: '#ffd77a', alpha: 0.22 },
      { rx: 58, ry: 46, col: '#fff1bd', alpha: 0.32 }
    ]);
    oval(496, 178, 26, 26, '#fff7d9');
    // Sunset clouds lit from beneath in rose-crimson and saffron gold
    const sunsetCloud = ['#6e3a59', '#c96b59', '#f7c582'];
    const placements = [
      [78, 72, 72], [256, 54, 68], [468, 76, 86], [684, 58, 76],
      [878, 78, 84], [1114, 52, 74], [1238, 88, 60]
    ];
    for (let i = 0; i < placements.length; i++) {
      cloud(placements[i][0], placements[i][1], placements[i][2], sunsetCloud, placements[i][0]);
    }
    // Distant Anatolian shore hills (Uskudar / Kadikoy silhouette)
    poly([
      [0, 232], [72, 214], [180, 208], [312, 224], [488, 218],
      [648, 212], [790, 226], [924, 216], [1084, 204], [1280, 214],
      [1280, 360], [0, 360]
    ], '#4d3a54');

    // Distant Bosphorus Suspension Bridge spanning the upper strait (x=760..990)
    const bY = 258;
    // Bridge deck
    rect(752, bY, 248, 4, '#2d2438');
    rect(752, bY, 248, 1, '#f2b56b');
    // Twin steel suspension towers (x=816, x=936)
    for (const tx of [816, 936]) {
      rect(tx - 4, 154, 3, 124, '#6e4c5e');
      rect(tx + 3, 154, 3, 124, '#473142');
      rect(tx - 4, 166, 10, 3, '#c23b34');
      rect(tx - 4, 198, 10, 3, '#c23b34');
      rect(tx - 4, 230, 10, 3, '#c23b34');
      rect(tx - 2, 150, 6, 4, '#ffd77a');
    }
    // Parabolic main suspension cables & vertical hangers
    for (let x = 758; x <= 994; x += 3) {
      let cy = bY;
      if (x < 816) {
        const u = (816 - x) / 58;
        cy = 156 + round(u * u * 100);
      } else if (x <= 936) {
        const u = (x - 876) / 60;
        cy = 156 + round((1 - u * u) * 78);
      } else {
        const u = (x - 936) / 58;
        cy = 156 + round(u * u * 100);
      }
      rect(x, cy, 3, 2, '#f2c48d');
      if (x % 9 === 0 && cy < bY - 4) {
        line(x, cy + 2, x, bY, '#6e4c5e');
      }
    }
  }

  function bosphorusWater(g) {
    const { rect, ctx, line } = g;
    // Shimmering Aegean-teal to deep indigo Bosphorus & Golden Horn water
    const bands = [
      '#153240', '#1c4454', '#235669', '#2b697a',
      '#347887', '#296373', '#1f4d5c', '#163847'
    ];
    for (let y = 355; y <= 488; y++) {
      const idx = Math.min(bands.length - 1, Math.floor((y - 355) / 17));
      rect(0, y, 1280, 1, bands[idx]);
      if (idx > 0 && (y - 355) % 17 < 5) {
        for (let x = 0; x < 1280; x += 22) {
          if (hash(x, y) < 0.46) rect(x, y, 13, 1, bands[idx - 1]);
        }
      }
    }
    // Horizontal Bosphorus current texture
    for (let i = 0; i < 1800; i++) {
      const x = round(hash(i, 71) * 1280);
      const y = 358 + round(hash(i, 23) * 124);
      ctx.globalAlpha = i % 3 ? 0.24 : 0.14;
      rect(x, y, 4 + (i % 18), 1, i % 2 ? '#7fc2c9' : '#0f2430');
    }
    // Warm saffron-gold sunset reflection path across the central strait
    for (let i = 0; i < 220; i++) {
      const u = hash(i, 83);
      const x = 492 + (hash(i, 17) - 0.5) * (50 + u * 185);
      ctx.globalAlpha = 0.52 - u * 0.34;
      rect(x, 362 + u * 112, 3 + (i % 16), 1, '#ffd985');
    }
    // Glowing reflections of Blue Mosque, Hagia Sophia, Maiden's Tower & Galata Tower
    for (let i = 0; i < 100; i++) {
      const y = 364 + round(hash(i, 31) * 108);
      ctx.globalAlpha = 0.28;
      rect(176 + round((hash(i, 5) - 0.5) * 96), y, 6 + (i % 12), 2, '#9aa5b8');
      rect(448 + round((hash(i, 9) - 0.5) * 92), y, 6 + (i % 12), 2, '#de8b66');
      rect(804 + round((hash(i, 11) - 0.5) * 32), y, 5 + (i % 9), 2, '#ffd77a');
      rect(1072 + round((hash(i, 15) - 0.5) * 44), y, 5 + (i % 10), 2, '#e8b574');
    }
    // Quay shadow band beneath the Eminonu limestone wall
    ctx.globalAlpha = 0.48;
    rect(0, 478, 1280, 10, '#0f212b');
    ctx.globalAlpha = 0.28;
    for (let x = 0; x < 1280; x += 14) {
      rect(x, 476 + (x % 3), 8, 1, '#7fc2c9');
    }
    ctx.globalAlpha = 1;
    line(0, 355, 1280, 355, '#f2b76d');

    // Cut-limestone Eminonu embankment quay wall (y=486..514)
    rect(0, 486, 1280, 26, '#594e4c');
    rect(0, 486, 1280, 2, '#1e1924');
    for (let row = 0; row < 3; row++) {
      const ry = 489 + row * 6;
      const off = (row & 1) ? 14 : 0;
      for (let x = -off; x < 1280; x += 28) {
        rect(x, ry, 26, 5, (x + row * 7) % 56 === 0 ? '#786961' : '#665a55');
        rect(x, ry, 26, 1, '#9c8c7e');
        rect(x + 26, ry, 2, 5, '#3b3233');
      }
    }
    // Waterline foam glint at base of stone quay
    for (let x = 4; x < 1280; x += 24) {
      rect(x, 485, 10 + (x % 9), 1, '#b8e3e6');
    }
  }

  // Ornate Ottoman Iznik Tulip & 8-Pointed Star Plaza Mosaic at Eminonu Promenade
  function iznikPlazaMosaic(g, cx, cy) {
    const { rect, oval, line, ink } = g;
    oval(cx, cy, 98, 41, '#283044');
    oval(cx, cy, 94, 39, '#dfc8a4');
    oval(cx, cy, 86, 35, '#2a6f73');
    oval(cx, cy, 80, 32, '#e0d1b8');
    // 16 radial Iznik tile spokes alternating turquoise & Turkish crimson
    for (let i = 0; i < 16; i++) {
      const a = (Math.PI * 2 * i) / 16;
      const x1 = cx + round(Math.cos(a) * 34);
      const y1 = cy + round(Math.sin(a) * 14);
      const x2 = cx + round(Math.cos(a) * 80);
      const y2 = cy + round(Math.sin(a) * 32);
      line(x1, y1, x2, y2, i % 2 ? '#2a6f73' : '#c23b34', 2);
      rect(x2 - 2, y2 - 1, 4, 2, '#fff3d1');
    }
    // Inner Ottoman medallion with stylized crimson tulip & golden crescent star
    oval(cx, cy, 40, 18, ink);
    oval(cx, cy, 38, 17, '#c23b34');
    oval(cx, cy, 33, 14, '#f2e2c4');
    oval(cx, cy, 29, 12, '#1f5459');
    // Golden geometric star & crimson tulip petals in center
    rect(cx - 8, cy - 2, 16, 4, '#ffd77a');
    rect(cx - 2, cy - 8, 4, 16, '#ffd77a');
    rect(cx - 6, cy - 5, 12, 10, '#c23b34');
    rect(cx - 4, cy - 7, 2, 3, '#e85d52');
    rect(cx + 2, cy - 7, 2, 3, '#e85d52');
    rect(cx - 2, cy - 3, 4, 6, '#ffd77a');
    rect(cx - 1, cy - 1, 2, 2, '#fff3d1');
  }

  function promenadeAndPier(g) {
    const { rect, frame, paving, shadow } = g;
    paving(512);
    // Upper travertine coping curb along the Bosphorus embankment
    rect(0, 504, 1280, 10, '#786961');
    rect(0, 504, 1280, 3, '#f2e2c4');
    for (let x = 0; x < 1280; x += 24) rect(x, 508, 22, 5, '#b09e8c');

    // Waterfront cobblestone border strip (y=514..544)
    for (let y = 515; y < 543; y += 7) {
      const off = ((y / 7) | 0) % 2 ? 7 : 0;
      for (let x = -off; x < 1280; x += 14) {
        const k = hash(x, y);
        rect(x, y, 13, 6, k > 0.6 ? '#9c8c7e' : (k > 0.25 ? '#87786d' : '#73665f'));
        rect(x, y, 12, 1, '#bfa995');
      }
    }
    rect(0, 543, 1280, 3, '#594a5e');
    rect(0, 546, 1280, 2, '#f2e2c4');

    // Terracotta Ottoman herringbone walkway accent band along y=576..596
    rect(0, 574, 1280, 2, '#594a5e');
    rect(0, 576, 1280, 20, '#a8473b');
    for (let row = 0; row < 4; row++) {
      const ry = 576 + row * 5;
      const off = (row & 1) ? 7 : 0;
      for (let x = -off; x < 1280; x += 14) {
        const k = hash(x, ry);
        rect(x, ry, 13, 4, k > 0.55 ? '#c25444' : '#943c32');
        rect(x, ry, 12, 1, '#d9765f');
      }
    }
    rect(0, 596, 1280, 2, '#f2e2c4');
    rect(0, 598, 1280, 2, '#594a5e');

    // Lower limestone & travertine curb band (y=674..720)
    rect(0, 672, 1280, 3, '#594a5e');
    rect(0, 675, 1280, 2, '#f2e2c4');
    for (let y = 677; y < 720; y += 11) {
      const off = ((y / 11) | 0) % 2 ? 12 : 0;
      for (let x = -off; x < 1280; x += 24) {
        const k = hash(x, y + 3);
        rect(x, y, 23, 10, k > 0.5 ? '#bdab94' : '#a89682');
        rect(x, y, 22, 1, '#e0d1b8');
      }
    }

    // Ottoman Iznik Tulip & Star Plaza Mosaic in center of Eminonu Promenade
    iznikPlazaMosaic(g, 624, 622);

    // Galata Ferry Pier (Vapur Iskele) jutting into the Bosphorus (x=576..672, y=452..524)
    shadow(626, 484, 54, 24);
    frame(576, 452, 96, 70, '#593d32');
    for (let i = 0; i < 10; i++) {
      rect(578, 454 + i * 7, 92, 6, i % 2 ? '#b88558' : '#cfa06e');
      rect(578, 454 + i * 7, 92, 1, '#f0d2a8');
      rect(582, 457 + i * 7, 2, 2, '#3d2a24');
      rect(664, 457 + i * 7, 2, 2, '#3d2a24');
    }
    // Mooring bollards with brass caps
    for (const x of [576, 670]) {
      for (const y of [450, 482, 512]) {
        frame(x - 4, y - 4, 10, 16, '#3b4457');
        rect(x - 3, y - 3, 8, 3, '#ffd77a');
      }
    }
  }

  // Helper: Draw a slender Ottoman minaret with serefe balconies & pointed lead spire
  function minaret(g, cx, baseY, height, spireColor, bodyColor) {
    const { rect, poly, ink } = g;
    const topY = baseY - height;
    // Square plinth & slender fluted shaft
    rect(cx - 5, baseY - 22, 10, 22, ink);
    rect(cx - 4, baseY - 21, 8, 20, bodyColor);
    rect(cx - 3, topY + 26, 6, height - 46, ink);
    rect(cx - 2, topY + 26, 4, height - 46, bodyColor);
    rect(cx - 2, topY + 26, 1, height - 46, '#fff3d1');
    // Two carved serefe (balconies) with warm lantern glow
    for (const by of [topY + 42, topY + 72]) {
      if (by < baseY - 26) {
        rect(cx - 6, by, 12, 4, ink);
        rect(cx - 5, by + 1, 10, 2, '#f2e2c4');
        rect(cx - 4, by - 1, 8, 1, '#ffd77a');
      }
    }
    // Conical lead-gray spire & golden alem finial
    poly([[cx - 4, topY + 26], [cx, topY + 4], [cx + 4, topY + 26]], spireColor, ink);
    rect(cx, topY - 4, 1, 9, '#ffd77a');
    rect(cx - 1, topY - 2, 3, 2, '#ffd77a');
  }

  // Helper: Draw a shaded Ottoman lead-gray or terracotta dome
  function dome(g, cx, baseY, rx, ry, mainCol, hiCol, shadeCol, finialCol) {
    const { rect, ink } = g;
    for (let dy = -ry; dy <= 0; dy++) {
      const span = round(rx * Math.sqrt(Math.max(0, 1 - (dy * dy) / (ry * ry))));
      rect(cx - span - 1, baseY + dy, span * 2 + 2, 1, ink);
      rect(cx - span, baseY + dy, span * 2, 1, mainCol);
      if (span > 6) rect(cx - span + 2, baseY + dy, round(span * 0.58), 1, hiCol);
      if (span > 10) rect(cx + round(span * 0.25), baseY + dy, round(span * 0.68), 1, shadeCol);
    }
    if (finialCol) {
      rect(cx, baseY - ry - 11, 2, 12, finialCol);
      rect(cx - 2, baseY - ry - 8, 6, 2, finialCol);
    }
  }

  // Blue Mosque (Sultanahmet Camii) — cascading lead-gray domes & 6 slender minarets
  function blueMosque(g) {
    const { rect, block, arch, sign } = g;
    // Six iconic slender minarets (2 outer courtyard, 4 main hall corners)
    minaret(g, 52, 342, 186, '#5c6678', '#e6d5b8');
    minaret(g, 88, 326, 206, '#5c6678', '#efe0c6');
    minaret(g, 124, 310, 212, '#697487', '#f2e2c4');
    minaret(g, 224, 310, 212, '#697487', '#f2e2c4');
    minaret(g, 260, 326, 206, '#5c6678', '#efe0c6');
    minaret(g, 294, 342, 186, '#5c6678', '#e6d5b8');

    // Limestone courtyard & lower prayer hall walls
    block(74, 274, 200, 82, '#dfc8a4', '#85715f', '#f5e7ce', 12);
    // Cascading side semi-domes & corner cupolas
    dome(g, 114, 274, 32, 24, '#6e788a', '#9aa5b8', '#475061', '#e8b948');
    dome(g, 234, 274, 32, 24, '#6e788a', '#9aa5b8', '#475061', '#e8b948');
    // Upper central nave & cascading main semi-domes
    block(118, 242, 112, 56, '#e8d7bc', '#85715f', '#fff3d1', 10);
    dome(g, 138, 244, 28, 22, '#6e788a', '#9aa5b8', '#475061', null);
    dome(g, 210, 244, 28, 22, '#6e788a', '#9aa5b8', '#475061', null);
    // Grand central drum & monumental lead-gray dome
    block(140, 218, 68, 28, '#efe0c6', '#85715f', '#fff3d1', 6);
    for (let wx = 146; wx <= 200; wx += 8) {
      rect(wx, 226, 4, 10, '#283044');
      rect(wx + 1, 228, 2, 7, '#ffd77a');
    }
    dome(g, 174, 218, 42, 38, '#6e788a', '#a3aec2', '#475061', '#ffd77a');

    // Rhythmic Ottoman arched windows & blue Iznik tile accents on the facade
    for (let wx = 88; wx <= 260; wx += 18) {
      arch(wx, 316, 11, 22, '#283044', '#f5e7ce');
      rect(wx - 2, 302, 4, 10, '#ffd77a');
      arch(wx, 346, 11, 20, '#2a6f73', '#dfc8a4');
    }
    sign(174, 336, 'BLUE MOSQUE', '#1f5459', '#ffd77a', 1);
  }

  // Hagia Sophia (Ayasofya) — monumental ochre dome, massive buttresses & 4 minarets
  function hagiaSophia(g) {
    const { rect, block, arch, sign } = g;
    // Four Ottoman minarets framing Hagia Sophia (including the red-brick left minaret)
    minaret(g, 338, 346, 214, '#5c6678', '#b85c49');
    minaret(g, 372, 326, 202, '#697487', '#e6d2b5');
    minaret(g, 520, 326, 202, '#697487', '#e6d2b5');
    minaret(g, 554, 346, 214, '#5c6678', '#e6d2b5');

    // Massive terracotta-ochre & rose-plaster basilica body
    block(356, 260, 180, 96, '#d99b72', '#824d3b', '#f2c89b', 14);
    // Horizontal Byzantine plaster banding
    rect(357, 294, 178, 5, '#b86c4d');
    rect(357, 324, 178, 5, '#b86c4d');
    // Four heavy stepped stone flying buttresses
    for (const bx of [366, 404, 476, 514]) {
      block(bx, 286, 16, 70, '#dfc8a4', '#856e5c', '#f5e7ce', 6);
    }
    // Flanking semi-domes in weathered ochre-terracotta
    dome(g, 396, 260, 34, 24, '#bd6a4c', '#de8b66', '#7d3d2b', null);
    dome(g, 496, 260, 34, 24, '#bd6a4c', '#de8b66', '#7d3d2b', null);
    // Iconic central tympanum wall with rows of glowing arched windows
    block(404, 224, 84, 44, '#e3ad84', '#8c5540', '#f7d5b0', 8);
    for (let wx = 412; wx <= 480; wx += 10) {
      arch(wx, 258, 7, 16, '#283044', '#f7d5b0');
      rect(wx - 1, 246, 3, 9, '#ffd77a');
    }
    // Clerestory drum ringed with glowing windows + monumental ochre dome
    block(406, 204, 80, 22, '#d99b72', '#824d3b', '#f5cba0', 6);
    for (let wx = 410; wx <= 482; wx += 6) {
      rect(wx, 210, 3, 10, '#ffd77a');
    }
    dome(g, 446, 204, 48, 42, '#c46d4e', '#e39671', '#85402c', '#ffd77a');

    // Ground-level Byzantine arcade arches
    for (let wx = 388; wx <= 506; wx += 20) {
      arch(wx, 346, 14, 26, '#283044', '#f2d9b6');
      rect(wx - 3, 330, 6, 12, '#e8a85a');
    }
    sign(446, 336, 'HAGIA SOPHIA', '#7a2c24', '#ffd77a', 1);
  }

  // Topkapi Palace & Seraglio Point cypress hilltop
  function topkapiPalace(g) {
    const { rect, block, poly, arch, oval, sign, ink } = g;
    // Green cypress-clad Seraglio Point hill
    poly([[574, 356], [596, 280], [656, 266], [728, 282], [758, 356]], '#243d30');
    // Tall dark Mediterranean cypress silhouettes crowning the hilltop
    const cypX = [586, 602, 620, 646, 684, 712, 730, 744];
    for (let i = 0; i < cypX.length; i++) {
      const cx = cypX[i];
      const ch = 36 + (i % 3) * 14;
      const by = 296 + (i % 2) * 10;
      oval(cx, by - (ch >> 1), 6, ch >> 1, '#1a2e25');
      oval(cx - 1, by - (ch >> 1), 3, (ch >> 1) - 4, '#2f523e');
    }
    // Crenellated Ottoman fortress wall along the waterfront
    block(584, 316, 160, 40, '#d6c19e', '#7d6b5a', '#f2e2c4', 8);
    for (let x = 588; x < 740; x += 14) {
      rect(x, 310, 8, 6, '#e6d5b8');
    }
    // Imperial pavilion kiosks with overhanging eaves
    block(606, 276, 52, 40, '#f2e2c4', '#8c7866', '#fff3d1', 8);
    poly([[598, 276], [632, 260], [666, 276]], '#6e788a', ink);
    for (const wx of [618, 632, 646]) {
      arch(wx, 304, 8, 16, '#283044', '#fff3d1');
      rect(wx - 2, 294, 4, 8, '#ffd77a');
    }
    // Iconic Tower of Justice (Adalet Kulesi) with steep conical spire
    block(668, 232, 24, 84, '#efe0c6', '#85715f', '#fff3d1', 6);
    rect(672, 242, 4, 10, '#ffd77a');
    rect(680, 242, 4, 10, '#ffd77a');
    poly([[665, 232], [680, 184], [695, 232]], '#5c6678', ink);
    poly([[669, 232], [680, 190], [683, 232]], '#9aa5b8');
    rect(679, 174, 2, 12, '#ffd77a');
    sign(664, 336, 'TOPKAPI', '#243d30', '#ffd77a', 1);
  }

  // Maiden's Tower (Kiz Kulesi) on a rocky Bosphorus islet (x=768..840, y=366..442)
  function maidensTower(g) {
    const { rect, block, poly, oval, arch, sign, ink } = g;
    // Rocky islet & tiny stone quay in the shimmering Bosphorus
    oval(804, 434, 40, 10, '#163847');
    oval(804, 431, 36, 8, '#6e635c');
    rect(774, 422, 60, 10, '#dfc8a4');
    rect(774, 422, 60, 2, '#fff3d1');
    // Whitewashed octagonal pavilion & red-tiled roof
    block(780, 402, 48, 22, '#f5ebd8', '#998978', '#fff8e8', 6);
    poly([[776, 402], [804, 392], [832, 402]], '#c23b34', ink);
    // Central whitewashed watchtower & conical cupola
    block(794, 380, 20, 42, '#f5ebd8', '#998978', '#fff8e8', 5);
    arch(804, 398, 6, 12, '#283044', '#fff8e8');
    rect(802, 390, 4, 6, '#ffd77a');
    // Lantern gallery & steep pointed spire
    rect(792, 376, 24, 4, '#283044');
    rect(796, 377, 16, 2, '#ffd77a');
    poly([[795, 376], [804, 360], [813, 376]], '#5c6678', ink);
    rect(803, 354, 2, 7, '#ffd77a');
    sign(804, 444, 'KIZ KULESI', '#1f5459', '#ffd77a', 1);
  }

  // Galata Tower & colorful Karakoy / Beyoglu terraced houses on the right slope
  function galataAndKarakoy(g) {
    const { rect, frame, block, poly, arch, sign, ink } = g;
    // Layered colorful Beyoglu & Karakoy terraced houses climbing the hill
    const houses = [
      [924, 286, 46, 72, '#d98c5f', '#874c34', '#c23b34'],
      [966, 266, 52, 92, '#e6c58a', '#947850', '#b84a39'],
      [1014, 248, 44, 110, '#c7685c', '#7a3733', '#9e3b34'],
      [1096, 244, 54, 114, '#5c948f', '#325957', '#b84a39'],
      [1146, 264, 52, 94, '#e0a965', '#8c6239', '#c23b34'],
      [1194, 242, 48, 116, '#d97b66', '#824136', '#9e3b34'],
      [1238, 268, 44, 90, '#efe0c6', '#94836e', '#b84a39']
    ];
    for (let i = 0; i < houses.length; i++) {
      const [x, y, w, h, face, side, roofCol] = houses[i];
      block(x, y, w, h, face, side, '#fff3d1', 8);
      poly([[x - 2, y], [x + (w >> 1), y - 12], [x + w + 2, y]], roofCol, ink);
      for (let wy = y + 10; wy < y + h - 14; wy += 16) {
        for (let wx = x + 6; wx < x + w - 8; wx += 12) {
          frame(wx, wy, 7, 10, '#283044');
          if (hash(wx, wy) > 0.35) rect(wx + 1, wy + 2, 5, 6, '#ffd77a');
        }
      }
    }

    // Iconic medieval stone Galata Tower (x=1046..1098, y=110..346)
    const tx = 1048;
    frame(tx, 174, 48, 174, '#cbb99e');
    // Cylindrical limestone shading (sunlit left, warm mid, cool twilight right)
    rect(tx + 2, 175, 11, 172, '#efe0c6');
    rect(tx + 13, 175, 16, 172, '#d6c19e');
    rect(tx + 29, 175, 10, 172, '#a8937b');
    rect(tx + 39, 175, 7, 172, '#736257');
    // Stone masonry courses
    for (let y = 190; y < 340; y += 16) {
      rect(tx + 2, y, 44, 1, '#8c7a69');
    }
    // Arched medieval windows ascending the tower shaft
    for (const wy of [224, 264, 304]) {
      arch(tx + 24, wy, 10, 18, '#283044', '#f2e2c4');
      rect(tx + 22, wy - 12, 4, 9, '#ffd77a');
    }
    // Overhanging corbelled observation balcony & glowing arched gallery
    block(tx - 4, 172, 56, 10, '#9c8a78', '#5e5049', '#f2e2c4', 4);
    for (let cx = tx - 2; cx <= tx + 48; cx += 6) rect(cx, 182, 3, 4, '#5e5049');
    frame(tx + 2, 152, 44, 22, '#dfd0b8');
    for (let gx = tx + 6; gx <= tx + 38; gx += 8) {
      arch(gx + 2, 172, 6, 14, '#283044', '#fff3d1');
      rect(gx + 1, 162, 3, 8, '#ffd77a');
    }
    // Steep conical lead-gray Galata roof with dormers & golden finial
    poly([[tx - 3, 152], [tx + 24, 104], [tx + 51, 152]], '#5c6678', ink);
    poly([[tx + 1, 152], [tx + 24, 109], [tx + 27, 152]], '#8f9cb0');
    poly([[tx + 28, 152], [tx + 24, 109], [tx + 49, 152]], '#3d4554');
    // Tiny roof dormers
    rect(tx + 14, 136, 4, 6, '#ffd77a');
    rect(tx + 30, 136, 4, 6, '#ffd77a');
    rect(tx + 23, 92, 2, 14, '#ffd77a');
    rect(tx + 21, 95, 6, 2, '#ffd77a');
    sign(1072, 336, 'GALATA', '#283044', '#ffd77a', 1);
  }

  // Double-deck Galata Bridge spanning the Golden Horn with fish restaurants & fishermen
  function galataBridge(g) {
    const { rect, arch, line, sign, ink } = g;
    // Lower deck with warm glowing seafood restaurants & piers (x=856..1280, y=384..414)
    rect(856, 384, 424, 30, '#4a5366');
    rect(856, 382, 424, 3, '#dfc8a4');
    for (let x = 876; x < 1268; x += 36) {
      arch(x, 414, 26, 24, '#283044', '#9aa5b8');
      rect(x - 8, 396, 16, 12, '#ffcf75');
      rect(x - 8, 396, 16, 3, '#c23b34');
    }
    // Upper roadway deck & railings (y=364..382)
    rect(856, 366, 424, 16, '#697285');
    rect(856, 364, 424, 3, '#f2e2c4');
    rect(856, 358, 424, 2, ink);
    for (let x = 860; x < 1278; x += 12) {
      rect(x, 358, 2, 8, '#343b4a');
    }
    // Silhouettes of iconic Istanbul anglers with slender fishing rods along the bridge
    const anglers = [884, 916, 952, 1004, 1046, 1102, 1148, 1196, 1236];
    for (let i = 0; i < anglers.length; i++) {
      const ax = anglers[i];
      rect(ax, 350, 4, 12, '#1e1924');
      rect(ax + 1, 347, 2, 3, '#e0a984');
      line(ax + 3, 353, ax + 16, 336, '#343b4a');
      line(ax + 16, 336, ax + 18, 408, '#9aa5b8');
    }
    sign(1018, 388, 'GALATA BRIDGE', '#1e1924', '#ffd77a', 1);
  }

  // Far-left Spice Bazaar (Misir Carsisi) Ottoman Stone Arcade (x=0..176, y=412..534)
  function spiceBazaarArcade(g) {
    const { rect, frame, block, arch, awning, oval, sign, shadow, ink } = g;
    shadow(86, 536, 100, 14);
    block(-10, 412, 182, 122, '#dfc8a4', '#7a685c', '#f5e7ce', 16);
    // Ottoman alternating red-brick & stone striping on upper facade
    for (let y = 418; y < 462; y += 8) {
      rect(0, y, 172, 3, '#b85344');
    }
    // Lead-gray bazaar roof edge
    rect(0, 408, 174, 5, '#5c6678');
    // Upper arched bazaar windows
    for (const x of [24, 72, 120]) {
      frame(x, 424, 26, 28, '#283044');
      rect(x + 2, 426, 22, 24, '#f2b866');
      rect(x + 12, 426, 2, 24, '#283044');
      rect(x + 2, 437, 22, 2, '#283044');
    }
    // Lower vaulted stone bazaar arches with hanging mosaic lamps
    for (const x of [36, 92, 146]) {
      arch(x, 532, 38, 52, '#281d2b', '#f5e7ce');
      rect(x - 12, 496, 24, 32, '#ffd478');
      oval(x, 502, 4, 5, ink);
      oval(x, 502, 3, 4, '#52c7bd');
    }
    awning(2, 468, 172, 13, '#c23b34');
    sign(86, 454, 'SPICE BAZAAR', '#7a222b', '#ffd77a', 1);
  }

  // Far-right Karakoy Ottoman Stone Arch & Iznik Tile Wall (x=1072..1276, y=452..514)
  function karakoyTerraceWall(g) {
    const { rect, frame, arch, oval, sign, ink } = g;
    frame(1072, 458, 204, 54, '#dfc8a4');
    frame(1070, 454, 208, 6, '#8f7d6b');
    rect(1072, 455, 204, 2, '#f5e7ce');
    // Three Iznik blue-and-crimson tiled recessed arches
    for (let i = 0; i < 3; i++) {
      const ax = 1106 + i * 64;
      arch(ax, 510, 42, 42, '#1f5459', '#f5e7ce');
      // Floral Iznik tile diamond motif inside each arch
      rect(ax - 12, 480, 24, 20, '#2a6f73');
      oval(ax, 490, 7, 7, '#f2e2c4');
      oval(ax, 490, 4, 4, '#c23b34');
      rect(ax - 1, 489, 2, 2, '#ffd77a');
    }
    // Cozy tuxedo Istanbul street cat lounging atop the Karakoy wall
    oval(1138, 452, 6, 3, ink);
    oval(1138, 452, 5, 2, '#1e1924');
    rect(1136, 452, 4, 2, '#fff3d1');
    rect(1134, 448, 2, 2, '#1e1924');
    rect(1139, 448, 2, 2, '#1e1924');
    sign(1174, 442, 'KARAKOY', '#1f5459', '#ffd77a', 1);
  }

  // Balustrade, lounging Istanbul street cats & foreground Turkish tulip beds
  function promenadeDetails(g) {
    const { rect, frame, oval, sign, cluster, p, ink } = g;
    // Ornate Ottoman waterfront balustrade along y=496..514 (with opening for Ferry Pier)
    const spans = [[182, 572], [676, 1068]];
    for (let s = 0; s < spans.length; s++) {
      const [left, right] = spans[s];
      rect(left, 496, right - left, 3, ink);
      rect(left, 496, right - left, 1, '#dfc8a4');
      for (let x = left; x < right; x += 24) {
        frame(x, 494, 6, 20, '#5a4a5e');
        rect(x + 1, 495, 4, 2, '#ffd77a');
        for (let b = x + 8; b < Math.min(right, x + 24); b += 5) {
          rect(b, 499, 1, 13, '#283044');
        }
      }
    }
    // Lounging Istanbul street cats curled along the waterfront balustrade & pier bollard
    const cats = [
      [318, 494, '#e0853c', '#fff3d1'], // Ginger tabby
      [578, 447, '#d6cfc4', '#8c6a4a'], // Calico on pier bollard
      [796, 494, '#343b4a', '#ffd77a']  // Charcoal cat with golden collar
    ];
    for (let i = 0; i < cats.length; i++) {
      const [cx, cy, coat, accent] = cats[i];
      oval(cx, cy, 6, 3, ink);
      oval(cx, cy, 5, 2, coat);
      rect(cx - 4, cy - 4, 2, 2, coat);
      rect(cx + 1, cy - 4, 2, 2, coat);
      rect(cx - 2, cy, 3, 1, accent);
    }

    sign(624, 442, 'BOSPHORUS', '#1f5459', '#ffd77a', 1);
    karakoyTerraceWall(g);

    // Foreground Turkish tulip flowerbeds framing the bottom promenade edge
    for (const fx of [18, 298, 536, 728, 1054, 1262]) {
      for (let j = -2; j <= 2; j++) {
        cluster(fx + j * 10, 714 + (j & 1) * 2, 9, p.leaves, fx + j);
        cluster(fx + j * 8, 715, 5, p.flowers, fx + j + 3);
      }
    }
  }

  PC.SceneComposer.defineBackdrop('istanbul', (composer, cfg) => {
    const draw = ctx => PC.StreetKit.painter(ctx, cfg.palette);
    composer.pass(1, 'Anatolian crimson-gold sunset sky, Bosphorus Bridge, strait and Eminonu promenade', ctx => {
      const g = draw(ctx);
      sky(g);
      bosphorusWater(g);
      promenadeAndPier(g);
    });
    composer.pass(2, 'Blue Mosque, Hagia Sophia, Topkapi Palace, Maiden\'s Tower, Galata Tower and Galata Bridge', ctx => {
      const g = draw(ctx);
      blueMosque(g);
      hagiaSophia(g);
      topkapiPalace(g);
      galataAndKarakoy(g);
      galataBridge(g);
      maidensTower(g);
      spiceBazaarArcade(g);
    });
    composer.pass(3, 'waterfront balustrade, lounging Istanbul street cats, Karakoy wall and tulip beds', ctx => {
      promenadeDetails(draw(ctx));
    });
  });
})(window);
