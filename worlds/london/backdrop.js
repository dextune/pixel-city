/* London blue-hour Thames dusk panorama: Palace of Westminster & Big Ben,
   London Eye base, St. Paul's Cathedral, Walkie-Talkie, The Gherkin, The Shard,
   Tower Bridge, River Thames reflections, Victorian Corner Pub & South Bank Promenade. */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const hash = PC.MathUtils.hash2D;
  const round = Math.round;

  function sky(g) {
    const { ctx, rect, cloud, oval, poly } = g;
    // 10-band crisp blue-hour London twilight sky with Bayer dither seams
    const bands = [
      '#0b1429', '#101d3b', '#182a52', '#233866', '#324878',
      '#475482', '#665c87', '#8f6a82', '#bd7c74', '#e09c72'
    ];
    for (let i = 0; i < bands.length; i++) {
      const h = (i === bands.length - 1) ? 180 : 20;
      rect(0, i * 19, 1280, h, bands[i]);
      if (i > 0) PC.DrawUtils.drawDitherSeam(ctx, 0, i * 19 - 4, 1280, 4, bands[i], 0.54);
    }

    // Crisp stars emerging in the deep royal-navy upper sky
    PC.SkyWaterKit.drawStars(ctx, 14, 6, 1250, 92, 62, 43, ['#fff4d6', '#d8e8ff', '#ffe2b8', '#b8d0f2']);

    // Pale twilight crescent moon & atmospheric halo over Westminster
    PC.SkyWaterKit.drawCelestialGlow(ctx, 198, 52, [
      { rx: 64, ry: 44, col: '#6983b5', alpha: 0.14 },
      { rx: 36, ry: 28, col: '#b8cbe8', alpha: 0.18 },
      { rx: 19, ry: 17, col: '#eef4ff', alpha: 0.28 }
    ]);
    oval(198, 52, 11, 11, '#fff8e3');
    oval(203, 49, 9, 9, '#182a52');

    // Soft dusk clouds tinted indigo-violet with warm apricot twilight rims
    const duskCloud = ['#3a466b', '#6d6b8c', '#c99482'];
    const placements = [
      [112, 82, 74], [310, 56, 68], [492, 78, 86],
      [688, 60, 74], [946, 76, 82], [1160, 54, 72]
    ];
    for (let i = 0; i < placements.length; i++) {
      cloud(placements[i][0], placements[i][1], placements[i][2], duskCloud, placements[i][0] + 11);
    }

    // Distant hazy London twilight skyline backdrop behind the north bank
    poly([
      [0, 244], [90, 232], [186, 236], [278, 224], [392, 238],
      [512, 226], [648, 232], [776, 214], [920, 224], [1084, 236],
      [1280, 228], [1280, 358], [0, 358]
    ], '#22314d');
    for (let x = 0; x < 1280; x += 22) {
      const h = 14 + Math.floor(hash(x, 31) * 34);
      rect(x, 256 - h, 18, h + 102, (x % 44 === 0) ? '#1e2c45' : '#263654');
      if (hash(x, 67) > 0.45) {
        rect(x + 4, 260 - h, 3, 3, '#ffd885');
        rect(x + 10, 266 - h, 3, 3, '#a8c6e8');
      }
    }
  }

  function riverThames(g) {
    const { rect, ctx, line } = g;
    // Deep blue-hour River Thames stepped water bands (y=356..490)
    const bands = [
      '#10213d', '#13294a', '#173259', '#1b3b66',
      '#1f4573', '#1a3a63', '#132c4d', '#0e1f38'
    ];
    for (let y = 356; y <= 490; y++) {
      const idx = Math.min(bands.length - 1, Math.floor((y - 356) / 17));
      rect(0, y, 1280, 1, bands[idx]);
      if (idx > 0 && (y - 356) % 17 < 5) {
        for (let x = 0; x < 1280; x += 22) {
          if (hash(x, y) < 0.48) rect(x, y, 13, 1, bands[idx - 1]);
        }
      }
    }

    // Crisp river ripple grain
    for (let i = 0; i < 1800; i++) {
      const x = round(hash(i, 71) * 1280);
      const y = 360 + round(hash(i, 23) * 124);
      ctx.globalAlpha = i % 3 ? 0.24 : 0.14;
      rect(x, y, 4 + (i % 18), 1, i % 2 ? '#5982b0' : '#091426');
    }

    // Warm golden landmark reflections across the twilight Thames
    PC.SkyWaterKit.drawWaterReflection(ctx, 56, 360, 52, 118, '#ffd885', 0.44, 13);   // Big Ben clock glow
    PC.SkyWaterKit.drawWaterReflection(ctx, 118, 360, 122, 102, '#e6b467', 0.30, 29); // Westminster Palace
    PC.SkyWaterKit.drawWaterReflection(ctx, 304, 362, 132, 106, '#7cb2d9', 0.26, 47); // London Eye
    PC.SkyWaterKit.drawWaterReflection(ctx, 540, 360, 120, 112, '#e8cfa0', 0.32, 61); // St. Paul's Dome
    PC.SkyWaterKit.drawWaterReflection(ctx, 730, 360, 164, 114, '#79a2cc', 0.28, 79); // City & Shard
    PC.SkyWaterKit.drawWaterReflection(ctx, 1022, 360, 58, 118, '#ffd885', 0.40, 89); // Tower Bridge W
    PC.SkyWaterKit.drawWaterReflection(ctx, 1144, 360, 58, 118, '#ffd885', 0.40, 97); // Tower Bridge E
    PC.SkyWaterKit.drawWaterReflection(ctx, 1076, 360, 74, 96, '#5992c7', 0.28, 103); // Bridge Blue Chains

    // Deep embankment shadow & waterline foam glint
    ctx.globalAlpha = 0.48;
    rect(0, 478, 1280, 10, '#091324');
    ctx.globalAlpha = 0.30;
    for (let x = 0; x < 1280; x += 16) {
      rect(x, 476 + (x % 3), 8, 1, '#9abfe0');
    }
    ctx.globalAlpha = 1;
    line(0, 356, 1280, 356, '#c78c6d');

    // Carved Portland granite Westminster / South Bank embankment wall (y=486..514)
    rect(0, 486, 1280, 26, '#5f687a');
    rect(0, 486, 1280, 2, '#141926');
    for (let row = 0; row < 3; row++) {
      const ry = 489 + row * 6;
      const off = (row & 1) ? 14 : 0;
      for (let x = -off; x < 1280; x += 28) {
        rect(x, ry, 26, 5, (x + row * 7) % 56 === 0 ? '#8c94a3' : '#737c8c');
        rect(x, ry, 26, 1, '#b5bcc9');
        rect(x + 26, ry, 2, 5, '#3b4252');
      }
    }
    // Cast-iron Thames mooring rings & vertical stone buttresses
    for (let x = 212; x < 1240; x += 84) {
      if (x > 570 && x < 690) continue;
      rect(x, 487, 8, 25, '#4c5466');
      rect(x + 1, 488, 2, 23, '#9aa2b3');
      rect(x + 2, 496, 4, 4, '#141926');
      rect(x + 3, 497, 2, 2, '#d9a43b');
    }
    for (let x = 4; x < 1280; x += 26) {
      rect(x, 485, 11 + (x % 8), 1, '#b8d4ed');
    }
  }

  function tudorRoseMosaic(g, cx, cy) {
    const { rect, oval, line, poly, ink } = g;
    // Royal Navy & Portland Stone Compass Ring
    oval(cx, cy, 94, 39, '#192a47');
    oval(cx, cy, 90, 37, '#d9ceb8');
    oval(cx, cy, 82, 33, '#213a63');
    oval(cx, cy, 78, 31, '#b5ac9c');
    // 16 compass rays in crimson & royal blue
    for (let i = 0; i < 16; i++) {
      const a = (Math.PI * 2 * i) / 16;
      const x1 = cx + round(Math.cos(a) * 30);
      const y1 = cy + round(Math.sin(a) * 12);
      const x2 = cx + round(Math.cos(a) * 78);
      const y2 = cy + round(Math.sin(a) * 31);
      line(x1, y1, x2, y2, i % 2 ? '#1f4482' : '#c9342b', 2);
      rect(x2 - 2, y2 - 1, 4, 2, '#fff4d6');
    }
    // Central Tudor Rose emblem (crimson outer petals, white inner petals, gold heart)
    oval(cx, cy, 38, 17, ink);
    oval(cx, cy, 36, 16, '#d9a43b');
    oval(cx, cy, 32, 14, '#192a47');
    for (let i = 0; i < 5; i++) {
      const a = (Math.PI * 2 * i) / 5 - Math.PI / 2;
      const px = cx + round(Math.cos(a) * 16);
      const py = cy + round(Math.sin(a) * 7);
      oval(px, py, 10, 5, '#c9342b');
      const ix = cx + round(Math.cos(a + 0.62) * 9);
      const iy = cy + round(Math.sin(a + 0.62) * 4);
      oval(ix, iy, 6, 3, '#fff4d6');
    }
    poly([[cx, cy - 6], [cx + 9, cy], [cx, cy + 6], [cx - 9, cy]], '#ffd885', ink);
    oval(cx, cy, 5, 3, '#fff4d6');
  }

  function promenadeAndPier(g) {
    const { rect, frame, paving, shadow } = g;
    paving(512);
    // Upper Portland stone coping curb along the Thames embankment
    rect(0, 504, 1280, 10, '#626b7d');
    rect(0, 504, 1280, 3, '#d9ceb8');
    for (let x = 0; x < 1280; x += 24) rect(x, 508, 22, 5, '#8c94a3');

    // Granite riverside terrace walk strip (y=514..544)
    for (let y = 515; y < 543; y += 7) {
      const off = ((y / 7) | 0) % 2 ? 12 : 0;
      for (let x = -off; x < 1280; x += 24) {
        const k = hash(x, y);
        rect(x, y, 23, 6, k > 0.55 ? '#8f97a8' : (k > 0.25 ? '#7c8496' : '#6c7485'));
        rect(x, y, 22, 1, '#b5bcc9');
      }
    }
    rect(0, 543, 1280, 3, '#3b4252');
    rect(0, 546, 1280, 2, '#d9ceb8');

    // Royal crimson-brick & Yorkstone South Bank promenade runner (y=578..598)
    rect(0, 576, 1280, 2, '#353d4d');
    rect(0, 578, 1280, 20, '#6e454a');
    for (let row = 0; row < 4; row++) {
      const ry = 578 + row * 5;
      const off = (row & 1) ? 7 : 0;
      for (let x = -off; x < 1280; x += 14) {
        const k = hash(x, ry);
        rect(x, ry, 13, 4, k > 0.55 ? '#875156' : '#5e3b40');
        rect(x, ry, 12, 1, '#a87074');
      }
    }
    for (let x = 18; x < 1265; x += 44) {
      if (x > 330 && x < 382) continue;
      if (x > 520 && x < 740) continue;
      rect(x, 587, 16, 2, '#d9ceb8');
    }
    rect(0, 598, 1280, 2, '#d9ceb8');
    rect(0, 600, 1280, 2, '#353d4d');

    // Lower Yorkstone flagstone border band (y=674..720)
    rect(0, 672, 1280, 3, '#3b4252');
    rect(0, 675, 1280, 2, '#d9ceb8');
    for (let y = 677; y < 720; y += 11) {
      const off = ((y / 11) | 0) % 2 ? 12 : 0;
      for (let x = -off; x < 1280; x += 24) {
        const k = hash(x, y + 3);
        rect(x, y, 23, 10, k > 0.5 ? '#878f9e' : '#737b8c');
        rect(x, y, 22, 1, '#b5bcc9');
      }
    }

    // Iconic London pedestrian zebra crossing at x=338..372
    for (let y = 550; y <= 686; y += 14) {
      rect(338, y, 34, 7, '#ece4d3');
      rect(338, y + 6, 34, 1, '#474f61');
    }

    // Central Tudor Rose / Royal Compass Plaza Mosaic at cx=630, cy=648
    tudorRoseMosaic(g, 630, 648);

    // Central Westminster Thames Pier Viewing Deck (x=582..678, y=452..530)
    shadow(634, 488, 54, 24);
    frame(582, 452, 96, 76, '#3b332c');
    for (let i = 0; i < 11; i++) {
      rect(584, 454 + i * 7, 92, 6, i % 2 ? '#6e5846' : '#806753');
      rect(584, 454 + i * 7, 92, 1, '#a88c74');
      rect(588, 457 + i * 7, 2, 2, '#1f1b18');
      rect(670, 457 + i * 7, 2, 2, '#1f1b18');
    }
    // Cast-iron crimson & gold pier bollards
    for (const x of [582, 676]) {
      for (const y of [450, 484, 516]) {
        frame(x - 4, y - 4, 10, 16, '#1f283b');
        rect(x - 3, y - 3, 8, 3, '#c9342b');
        rect(x - 2, y - 4, 6, 2, '#ffd885');
      }
    }
  }

  function westminsterAndBigBen(g) {
    const { rect, frame, block, poly, oval, arch, line, sign, ink } = g;

    // Victoria Tower rising on far-left behind Palace of Westminster (x=14..46, y=178..356)
    block(14, 184, 30, 172, '#c7bba3', '#7a705f', '#e8dec8', 7);
    for (const px of [14, 42]) {
      poly([[px - 2, 184], [px + 1, 162], [px + 4, 184]], '#445166', ink);
    }
    // Tiny fluttering Union Jack atop Victoria Tower
    rect(28, 164, 2, 20, ink);
    rect(30, 165, 13, 8, '#1c3e80');
    rect(30, 168, 13, 2, '#fff4d6');
    rect(35, 165, 3, 8, '#fff4d6');
    rect(30, 169, 13, 1, '#c9342b');
    rect(36, 165, 1, 8, '#c9342b');

    // Palace of Westminster neo-Gothic river facade (x=40..246, y=248..356)
    block(40, 254, 204, 102, '#d9ceb8', '#877d6a', '#f2e8d3', 8);
    // Warm floodlit lower terrace embankment & stone parapet
    rect(40, 336, 204, 20, '#b5aa94');
    rect(40, 334, 204, 3, '#fff4d6');
    // Gothic pinnacle turrets along roofline
    for (let tx = 50; tx <= 238; tx += 26) {
      frame(tx - 2, 236, 6, 20, '#d9ceb8');
      poly([[tx - 3, 236], [tx + 1, 218], [tx + 5, 236]], '#445166', ink);
      rect(tx, 214, 2, 5, '#ffd885');
    }
    // Central Gothic central lobby spire behind Westminster
    poly([[158, 254], [172, 198], [186, 254]], '#445166', ink);
    rect(171, 186, 2, 14, '#ffd885');
    // Symmetrical glowing Gothic pointed windows
    for (let x = 52; x <= 234; x += 14) {
      arch(x, 294, 8, 24, '#ffd885', '#9c907b');
      rect(x - 1, 276, 2, 16, '#6e6454');
      arch(x, 330, 8, 26, '#ffcf73', '#9c907b');
      rect(x - 1, 310, 2, 18, '#6e6454');
    }

    // Iconic Big Ben — Elizabeth Tower (centered at bx=82, soaring y=54..356)
    const bx = 82;
    // Tall carved Gothic limestone shaft
    block(bx - 16, 170, 32, 186, '#d9ceb8', '#807664', '#f2e8d3', 7);
    // Vertical Gothic stone tracery flutes
    for (let fx = bx - 12; fx <= bx + 12; fx += 6) {
      rect(fx, 174, 2, 178, '#a69a83');
      rect(fx + 1, 176, 1, 174, '#ece2cc');
    }
    // Warm lit narrow stair lancets
    for (let wy = 192; wy <= 316; wy += 24) {
      rect(bx - 6, wy, 3, 10, '#ffd885');
      rect(bx + 3, wy, 3, 10, '#ffd885');
    }
    // Ornate square gilded clock housing & belfry gallery (y=128..172)
    frame(bx - 20, 128, 40, 44, '#c7b897');
    rect(bx - 19, 129, 38, 4, '#ffd885');
    rect(bx - 19, 168, 38, 3, '#8c7e62');
    // Corner Gothic spirelets flanking the clock stage
    for (const sx of [bx - 20, bx + 16]) {
      frame(sx, 114, 4, 16, '#d9ceb8');
      poly([[sx - 1, 114], [sx + 2, 102], [sx + 5, 114]], '#445166', ink);
    }
    // Glowing warm opal-glass circular Big Ben clockface (cx=82, cy=150, r=13)
    oval(bx, 150, 14, 14, ink);
    oval(bx, 150, 13, 13, '#d9a43b');
    oval(bx, 150, 11, 11, '#fff6d1');
    oval(bx, 150, 9, 9, '#ffe394');
    // Subtle Roman numeral rim ticks & clock hands (~6:25 blue hour)
    rect(bx - 1, 140, 2, 3, ink);
    rect(bx - 1, 158, 2, 3, ink);
    rect(bx - 10, 149, 3, 2, ink);
    rect(bx + 8, 149, 3, 2, ink);
    line(bx, 150, bx, 158, ink, 2);      // Hour hand
    line(bx, 150, bx + 6, 155, ink, 1);  // Minute hand
    rect(bx - 1, 149, 2, 2, '#c9342b');

    // Stepped dark-slate Gothic pyramid spire & gilt lantern belfry (y=58..128)
    poly([[bx - 19, 128], [bx - 11, 96], [bx + 11, 96], [bx + 19, 128]], '#3b485e', ink);
    rect(bx - 13, 114, 26, 2, '#ffd885');
    rect(bx - 10, 102, 20, 2, '#ffd885');
    // Open belfry lantern stage
    frame(bx - 8, 82, 16, 15, '#445166');
    rect(bx - 6, 84, 3, 11, '#ffd885');
    rect(bx - 1, 84, 3, 11, '#ffd885');
    rect(bx + 4, 84, 3, 11, '#ffd885');
    // Upper slate spire & glowing Ayrton Light finial
    poly([[bx - 8, 82], [bx, 58], [bx + 8, 82]], '#354257', ink);
    rect(bx - 1, 52, 2, 8, '#ffd885');
    sign(168, 326, 'WESTMINSTER', '#1f324d', '#ffd885', 1);
  }

  function londonEyeBase(g) {
    const { rect, frame, block, arch, line, cluster, oval, sign, p, ink } = g;
    // County Hall classical curved waterfront building behind the London Eye (x=264..474, y=276..356)
    block(264, 282, 208, 74, '#ccc2ae', '#787165', '#e8dec8', 7);
    // Steep slate mansard roof
    rect(264, 272, 208, 12, '#3a465c');
    rect(266, 272, 204, 2, '#6c7c96');
    for (let x = 276; x <= 460; x += 18) {
      arch(x, 314, 10, 20, '#ffd885', '#a89f8c');
      arch(x, 348, 12, 24, '#e6b865', '#a89f8c');
    }
    // Jubilee Gardens twilight plane trees along the embankment
    for (let x = 266; x <= 474; x += 26) {
      if (x > 332 && x < 408) continue;
      cluster(x, 336 + ((x / 26) & 1) * 4, 14, p.leaves, x + 9);
    }

    // Cantilevered concrete Thames pier platform & steel A-frame support legs for the London Eye
    // (The slowly rotating spoked wheel & 16 glass passenger capsules are rendered LIVE in effects.js!)
    const cx = 370, cy = 254;
    frame(302, 340, 136, 16, '#8c94a3');
    rect(304, 342, 132, 3, '#d9e3f0');
    // Twin diagonal white-silver steel A-frame legs rising to hub (370, 254)
    line(316, 346, cx - 4, cy, ink, 6);
    line(316, 346, cx - 4, cy, '#cfd9e8', 3);
    line(424, 346, cx + 4, cy, ink, 6);
    line(424, 346, cx + 4, cy, '#a8b7cc', 3);
    // Horizontal cross-strut & central hub mount
    line(338, 308, 402, 308, ink, 3);
    line(338, 308, 402, 308, '#cfd9e8', 1);
    oval(cx, cy, 8, 8, ink);
    oval(cx, cy, 6, 6, '#e3ebf5');
    oval(cx, cy, 3, 3, '#ffd885');
    sign(370, 342, 'LONDON EYE', '#1f324d', '#ffd885', 1);
  }

  function stPaulsCathedral(g) {
    const { rect, frame, block, poly, oval, arch, sign, ink } = g;
    const cx = 600;
    // Classical Baroque Portland stone base & colonnaded podium (x=514..686, y=266..356)
    block(514, 272, 172, 84, '#d9ceb8', '#7d7567', '#f0e6d2', 8);
    // Classical pediment over main portico
    poly([[556, 272], [cx, 250], [644, 272]], '#e6dcc5', ink);
    poly([[564, 270], [cx, 256], [636, 270]], '#b8ae99');
    // Paired Corinthian portico columns & warm floodlit arches
    for (let x = 524; x <= 676; x += 16) {
      arch(x, 314, 10, 24, '#24344d', '#f0e6d2');
      rect(x - 2, 298, 4, 14, '#ffd885');
      arch(x, 352, 12, 26, '#1c283d', '#e6dcc5');
      rect(x - 3, 336, 6, 14, '#f0b865');
    }

    // Twin Western Bell Towers flanking the great dome (x=526 & x=654)
    for (const tx of [526, 654]) {
      block(tx, 212, 20, 62, '#d9ceb8', '#877e6e', '#f2e8d3', 5);
      arch(tx + 10, 248, 8, 18, '#ffd885', '#9c927f');
      // Dark slate ogee Baroque cupola & gold finial cross
      oval(tx + 10, 210, 10, 12, ink);
      oval(tx + 10, 210, 9, 11, '#445166');
      oval(tx + 8, 208, 4, 7, '#6f8099');
      rect(tx + 9, 190, 2, 12, '#ffd885');
      rect(tx + 7, 193, 6, 2, '#ffd885');
    }

    // Iconic Great Dome of St. Paul's Cathedral (centered at cx=600)
    // Colonnaded Peristyle Drum (y=212..258)
    frame(cx - 42, 214, 84, 44, '#d9ceb8');
    rect(cx - 44, 212, 88, 4, '#f2e8d3');
    rect(cx - 44, 254, 88, 4, '#9c927f');
    for (let x = cx - 36; x <= cx + 36; x += 9) {
      rect(x, 218, 4, 34, '#24344d');
      rect(x + 1, 224, 2, 22, '#ffd885');
      rect(x + 5, 218, 2, 34, '#f2e8d3');
    }
    // Sweeping dark lead-clad dome (cx=600, cy=214, rx=45, ry=46)
    oval(cx, 214, 46, 46, ink);
    oval(cx, 214, 45, 45, '#3b485e');
    // Subtle dome ribs & twilight light catch on western curve
    oval(cx - 8, 212, 32, 38, '#536480');
    oval(cx - 16, 210, 18, 28, '#7386a6');
    // Mask lower half of dome cleanly behind peristyle cornice
    rect(cx - 48, 214, 96, 48, '#d9ceb8');
    frame(cx - 42, 214, 84, 44, '#d9ceb8');
    rect(cx - 44, 212, 88, 4, '#f2e8d3');
    for (let x = cx - 36; x <= cx + 36; x += 9) {
      rect(x, 218, 4, 34, '#24344d');
      rect(x + 1, 224, 2, 22, '#ffd885');
      rect(x + 5, 218, 2, 34, '#f2e8d3');
    }
    // Stone Lantern, Golden Gallery & Gleaming Ball & Cross (y=130..168)
    frame(cx - 10, 152, 20, 18, '#ece4d3');
    rect(cx - 6, 155, 3, 12, '#ffd885');
    rect(cx + 3, 155, 3, 12, '#ffd885');
    poly([[cx - 10, 152], [cx, 142], [cx + 10, 152]], '#445166', ink);
    oval(cx, 140, 4, 4, '#ffd885');
    rect(cx - 1, 128, 2, 12, '#ffd885');
    rect(cx - 4, 132, 8, 2, '#ffd885');
    sign(cx, 326, 'ST PAULS', '#1f324d', '#ffd885', 1);
  }

  function citySkylineAndShard(g) {
    const { rect, block, poly, oval, line, ink } = g;

    // 1. Walkie-Talkie (20 Fenchurch St) — flared curved glass crown (x=710..752, y=170..356)
    poly([
      [718, 356], [710, 180], [724, 170], [742, 170], [754, 180], [746, 356]
    ], '#354d6e', ink);
    poly([[712, 182], [724, 172], [734, 172], [728, 356], [718, 356]], '#5678a3');
    // Glowing Sky Garden upper glass band
    rect(713, 178, 38, 12, '#ffd885');
    for (let x = 716; x < 750; x += 5) rect(x, 178, 1, 12, '#354d6e');
    for (let y = 198; y < 348; y += 10) {
      rect(718, y, 28, 2, '#1c2b42');
      if (hash(y, 17) > 0.35) rect(721 + (y % 12), y + 3, 8, 4, '#ffe099');
    }

    // 2. The Gherkin (30 St Mary Axe) — iconic curved lattice egg (cx=783, y=132..356)
    const gx = 783;
    poly([
      [gx - 15, 356], [gx - 22, 236], [gx - 19, 178], [gx - 11, 144],
      [gx, 130], [gx + 11, 144], [gx + 19, 178], [gx + 22, 236], [gx + 15, 356]
    ], '#2b4769', ink);
    // Twilight specular blue-glass left face
    poly([
      [gx - 14, 356], [gx - 21, 236], [gx - 18, 178], [gx - 10, 146],
      [gx - 2, 134], [gx - 2, 356]
    ], '#4d739e');
    // Iconic diagonal spiral diamond lattice bands
    for (let y = 152; y < 348; y += 18) {
      const halfW = y < 180 ? 13 : (y < 280 ? 20 : 16);
      line(gx - halfW, y, gx + halfW, y + 18, '#16253b', 2);
      line(gx + halfW, y, gx - halfW, y + 18, '#8ec2e6', 1);
      if (hash(y, 53) > 0.4) rect(gx - 6, y + 4, 12, 3, '#ffd885');
    }
    oval(gx, 134, 6, 4, '#9ecdf0');

    // 3. The Shard — soaring 310m crystalline glass pyramid spire (cx=863, y=38..356)
    const sx = 863;
    // Main crystalline faceted pyramid body
    poly([
      [sx - 38, 356], [sx - 18, 146], [sx - 7, 56], [sx - 1, 38],
      [sx + 6, 54], [sx + 18, 148], [sx + 38, 356]
    ], '#355175', ink);
    // Bright icy-blue sunlit western glass shard plane
    poly([
      [sx - 36, 356], [sx - 17, 146], [sx - 6, 56], [sx - 1, 40],
      [sx - 3, 356]
    ], '#5e84b0');
    // Pale shimmering twilight specular sliver along left edge
    poly([
      [sx - 28, 356], [sx - 14, 148], [sx - 5, 62], [sx - 2, 46],
      [sx - 14, 356]
    ], '#98bde0');
    // Fractured glass crown notches near spire summit
    line(sx - 4, 48, sx - 16, 170, '#d9ecff', 1);
    line(sx + 4, 52, sx + 16, 176, '#1a2b42', 1);
    // Horizontal glowing office & observation floor bands
    for (let y = 96; y < 348; y += 12) {
      const frac = (y - 38) / 318;
      const half = Math.max(3, round(frac * 34));
      rect(sx - half + 2, y, half * 2 - 4, 1, '#1d2f4a');
      if (hash(y, 89) > 0.36) {
        rect(sx - half + 4, y + 2, Math.max(4, half - 2), 3, hash(y, 21) > 0.5 ? '#ffe099' : '#c7e3ff');
      }
    }

    // 4. Flanking City Embankment glass & Portland stone blocks (x=904..944, y=236..356)
    block(904, 240, 38, 116, '#445978', '#223147', '#89a3c4', 6);
    for (let wy = 248; wy < 346; wy += 10) {
      for (let wx = 909; wx < 936; wx += 8) {
        rect(wx, wy, 5, 5, hash(wx, wy) > 0.42 ? '#ffd885' : '#1b283d');
      }
    }
  }

  function towerBridge(g) {
    const { rect, frame, block, poly, arch, line, sign, ink } = g;
    const deckY = 294;
    const t1 = 1030, t2 = 1152; // Twin neo-Gothic towers (width 42 each: 1030..1072, 1152..1194)

    // River shore abutment towers at far left (942..964) & far right (1258..1280)
    block(942, 272, 22, 84, '#b8ae9a', '#6e6658', '#e6dcc5', 5);
    poly([[941, 272], [953, 252], [965, 272]], '#3a465c', ink);
    block(1258, 272, 22, 84, '#b8ae9a', '#6e6658', '#e6dcc5', 5);
    poly([[1257, 272], [1269, 252], [1281, 272]], '#3a465c', ink);

    // Signature Powder-Blue Suspension Chains sweeping to outer abutments
    const steps = 18;
    for (let side = 0; side < 2; side++) {
      let prevX = side === 0 ? 952 : 1194;
      let prevY = side === 0 ? 290 : 214;
      for (let i = 1; i <= steps; i++) {
        const u = i / steps;
        const x = side === 0
          ? round(952 + u * (t1 - 952))
          : round(1194 + u * (1276 - 1194));
        const sag = side === 0
          ? 290 - (u * u) * 76
          : 214 + (1 - (1 - u) * (1 - u)) * 76;
        const y = round(sag);
        // Vertical powder-blue suspender rods down to bridge deck
        if (i % 2 === 0 && y < deckY - 3) {
          line(x, y, x, deckY, '#5b9cd4', 1);
        }
        line(prevX, prevY, x, y, ink, 4);
        line(prevX, prevY - 1, x, y - 1, '#68b0eb', 2);
        prevX = x; prevY = y;
      }
    }

    // Twin High-Level Pedestrian Walkways between the two towers (x=1070..1154, y=216..232)
    frame(1070, 216, 84, 16, '#4c7fb5');
    rect(1072, 218, 80, 3, '#a8d4f7');
    rect(1072, 222, 80, 7, '#1d2d45');
    for (let wx = 1076; wx <= 1146; wx += 8) {
      rect(wx, 223, 5, 5, '#ffe099');
    }
    rect(1072, 230, 80, 2, '#2d4d73');

    // Bridge Roadway & Bascule Deck (x=942..1280, y=294..312)
    frame(942, deckY, 338, 16, '#39689c');
    rect(944, deckY + 1, 334, 3, '#a8d4f7');
    rect(944, deckY + 11, 334, 4, '#233b5c');
    // Ornate white-and-blue Victorian girder filigree along road deck
    for (let x = 948; x < 1276; x += 10) {
      rect(x, deckY + 5, 6, 4, (x % 20 === 8) ? '#ece4d3' : '#5b9cd4');
    }

    // Twin Monumental Neo-Gothic Granite Towers (t1=1030, t2=1152)
    for (const tx of [t1, t2]) {
      // Heavy granite river pier base supporting the tower (y=310..356)
      block(tx - 6, 310, 54, 46, '#9c9484', '#595348', '#d9ceb8', 6);
      rect(tx - 4, 320, 50, 2, '#595348');
      // Main Gothic Portland-stone tower shaft (y=196..312)
      block(tx, 196, 42, 116, '#d9ceb8', '#7d7567', '#f2e8d3', 7);
      // Signature white & blue horizontal heraldic bands
      rect(tx + 1, 214, 40, 4, '#4c88c4');
      rect(tx + 1, 248, 40, 4, '#4c88c4');
      rect(tx + 1, 280, 40, 3, '#877e6e');
      // Grand central roadway archway
      arch(tx + 21, 310, 22, 34, '#1b2b42', '#f2e8d3');
      // Tall glowing Gothic lancet windows
      for (const wy of [238, 272]) {
        arch(tx + 12, wy, 7, 18, '#ffd885', '#9c927f');
        arch(tx + 30, wy, 7, 18, '#ffd885', '#9c927f');
      }
      // Steep dark-slate Gothic roof & corner turquoise-and-gold spirelets (y=158..198)
      poly([[tx - 2, 196], [tx + 21, 160], [tx + 44, 196]], '#354257', ink);
      poly([[tx + 4, 196], [tx + 21, 164], [tx + 21, 196]], '#4f6280');
      // Twin slender corner turrets with gilt tips
      for (const cx of [tx, tx + 38]) {
        frame(cx - 2, 182, 6, 16, '#d9ceb8');
        poly([[cx - 3, 182], [cx + 1, 168], [cx + 5, 182]], '#3c7a78', ink);
        rect(cx, 164, 2, 5, '#ffd885');
      }
      // Golden crown finial atop main spire
      rect(tx + 20, 155, 2, 7, '#ffd885');
      rect(tx + 18, 158, 6, 2, '#ffd885');
    }
    sign(1112, 314, 'TOWER BRIDGE', '#1f324d', '#ffd885', 1);
  }

  function victorianCornerPub(g) {
    const { rect, frame, block, arch, awning, sign, shadow, oval, ink } = g;
    // Traditional Victorian Corner Pub on far-left foreground (x=-8..162, y=406..534)
    shadow(84, 534, 96, 14);
    block(-8, 408, 168, 126, '#d9ceb8', '#6b6358', '#f0e6d2', 14);
    // Dark slate Victorian parapet & dormer roof trim
    rect(0, 404, 162, 6, '#354257');
    rect(0, 404, 162, 2, '#d9a43b');
    // Upper Portland stone sash windows with warm amber parlor glow
    for (const x of [16, 62, 108]) {
      frame(x, 418, 28, 30, '#141926');
      rect(x + 2, 420, 24, 26, '#ffcf73');
      rect(x + 2, 420, 24, 6, '#d98c42');
      rect(x + 13, 420, 2, 26, '#141926');
      rect(x + 2, 432, 24, 2, '#141926');
      rect(x - 1, 448, 30, 3, '#f0e6d2');
    }
    // Lower dark British racing-green & mahogany Victorian pub facade
    rect(0, 466, 160, 68, '#193b2e');
    rect(0, 466, 160, 3, '#d9a43b');
    // Arched etched leaded-glass pub windows & warm glowing entrance doorway
    for (const x of [30, 82, 134]) {
      arch(x, 532, 38, 52, '#3b2418', '#d9a43b');
      rect(x - 13, 494, 26, 34, '#ffdf8c');
      rect(x - 13, 494, 26, 6, '#e09a43');
      // Etched Victorian leaded-glass panes
      rect(x - 1, 494, 2, 34, '#3b2418');
      rect(x - 13, 508, 26, 2, '#3b2418');
      rect(x - 13, 520, 26, 2, '#3b2418');
    }
    // Hanging brass pub bracket & golden crown emblem on right corner
    rect(158, 438, 14, 2, '#141926');
    frame(162, 440, 14, 16, '#193b2e', '#d9a43b');
    oval(169, 448, 4, 3, '#ffd885');
    awning(2, 466, 158, 13, '#7d2230', '#f5ebd6');
    sign(50, 452, 'THE CROWN', '#193b2e', '#ffd885', 1);
    sign(126, 452, 'PUB', '#7d2230', '#fff4d6', 1);
  }

  function promenadeDetails(g) {
    const { rect, frame, oval, sign, cluster, p, ink } = g;
    // Ornate Victorian cast-iron dolphin/globe parapet railings (open at Thames Pier x=582..678)
    const spans = [[166, 578], [682, 1268]];
    for (let s = 0; s < spans.length; s++) {
      const [left, right] = spans[s];
      rect(left, 496, right - left, 3, ink);
      rect(left, 496, right - left, 1, '#8c99b0');
      for (let x = left; x < right; x += 28) {
        frame(x, 494, 6, 20, '#1e283b');
        rect(x + 1, 495, 4, 2, '#d9a43b');
        // Glowing amber Victorian parapet globe finial every 3rd post
        if (((x - left) / 28) % 3 === 1) {
          oval(x + 3, 490, 4, 4, ink);
          oval(x + 3, 490, 3, 3, '#ffd885');
          rect(x + 2, 489, 1, 1, '#fff9db');
        }
        for (let b = x + 8; b < Math.min(right, x + 28); b += 5) {
          rect(b, 499, 1, 13, '#1a2333');
        }
      }
    }
    sign(630, 444, 'THAMES PIER', '#1f324d', '#ffd885', 1);
    sign(1118, 488, 'SOUTH BANK', '#7d2230', '#fff4d6', 1);

    // Foreground London park flower beds along the bottom promenade edge
    for (const fx of [18, 298, 536, 728, 1024, 1262]) {
      for (let j = -2; j <= 2; j++) {
        cluster(fx + j * 10, 714 + (j & 1) * 2, 9, p.leaves, fx + j);
        cluster(fx + j * 8, 715, 5, p.flowers, fx + j + 5);
      }
    }
  }

  PC.SceneComposer.defineBackdrop('london', (composer, cfg) => {
    const draw = ctx => PC.StreetKit.painter(ctx, cfg.palette);
    composer.pass(1, 'blue-hour twilight sky, River Thames reflections, embankment wall, promenade and pier', ctx => {
      const g = draw(ctx);
      sky(g);
      riverThames(g);
      promenadeAndPier(g);
    });
    composer.pass(2, 'Palace of Westminster & Big Ben, London Eye base, St. Paul\'s, City Skyline, Tower Bridge and Victorian Pub', ctx => {
      const g = draw(ctx);
      westminsterAndBigBen(g);
      londonEyeBase(g);
      stPaulsCathedral(g);
      citySkylineAndShard(g);
      towerBridge(g);
      victorianCornerPub(g);
    });
    composer.pass(3, 'Victorian parapet railings, globe finials, pier signage and foreground flower beds', ctx => {
      promenadeDetails(draw(ctx));
    });
  });
})(window);
