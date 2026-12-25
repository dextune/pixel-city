/* London blue-hour Westminster & Piccadilly Street Crossroads + Upper-Right Diagonal Thames Bend:
   Colossal Big Ben & Palace of Westminster, St. Paul's Dome & Whitehall / West End Theatre Marquees,
   Upper-Right Diagonal Thames Bend with London Eye base, The Shard, The Gherkin & Tower Bridge,
   Sweeping London Red-Bus Avenue with Zebra Crossing & LOOK RIGHT paint,
   Sunken Trafalgar Square Turquoise Fountain & Bronze Lions, and Right-Side Victorian Crown Pub & Soho Arcade. */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const hash = PC.MathUtils.hash2D;
  const round = Math.round;

  // Shared diagonal roadway curve (matches effects.js live Red Double-Decker Buses & Black Cabs)
  function roadTop(x) {
    return round(412 + (x / 1280) * 24);
  }
  const ROAD_H = 54;

  // Upper-right diagonal Thames shoreline helpers (x=674..1280 only)
  function thamesFarY(x) {
    return round(268 + ((x - 674) / 606) * 28);
  }
  function thamesNearY(x) {
    return round(368 + ((x - 674) / 606) * 62);
  }

  function sky(g) {
    const { ctx, rect, cloud, oval, poly } = g;
    // 10-band crisp royal blue-hour London twilight sky with Bayer dither seams
    const bands = [
      '#0a1326', '#101e3d', '#182b54', '#243a69', '#344b7c',
      '#4b5785', '#6b5e89', '#926c82', '#bf7e75', '#e09d73'
    ];
    for (let i = 0; i < bands.length; i++) {
      const h = (i === bands.length - 1) ? 140 : 20;
      rect(0, i * 19, 1280, h, bands[i]);
      if (i > 0) PC.DrawUtils.drawDitherSeam(ctx, 0, i * 19 - 4, 1280, 4, bands[i], 0.54);
    }

    // Crisp stars emerging in the deep royal-indigo zenith
    PC.SkyWaterKit.drawStars(ctx, 14, 6, 1250, 92, 64, 43, ['#fff4d6', '#d8e8ff', '#ffe2b8', '#b8d0f2']);

    // Pale twilight crescent moon & atmospheric halo between Big Ben and St. Paul's
    PC.SkyWaterKit.drawCelestialGlow(ctx, 274, 52, [
      { rx: 60, ry: 42, col: '#6983b5', alpha: 0.14 },
      { rx: 34, ry: 26, col: '#b8cbe8', alpha: 0.18 },
      { rx: 18, ry: 16, col: '#eef4ff', alpha: 0.28 }
    ]);
    oval(274, 52, 11, 11, '#fff8e3');
    oval(279, 49, 9, 9, '#182b54');

    // Soft dusk clouds tinted indigo-violet with warm apricot twilight rims
    const duskCloud = ['#3a466b', '#6d6b8c', '#c99482'];
    const placements = [
      [82, 74, 68], [362, 58, 72], [588, 76, 78],
      [796, 56, 70], [1038, 74, 80], [1192, 52, 68]
    ];
    for (let i = 0; i < placements.length; i++) {
      cloud(placements[i][0], placements[i][1], placements[i][2], duskCloud, placements[i][0] + 13);
    }

    // Distant hazy London city silhouette receding toward the far horizon
    poly([
      [0, 246], [110, 234], [240, 238], [380, 224], [520, 232],
      [674, 226], [790, 238], [920, 242], [1080, 254], [1280, 260],
      [1280, 320], [0, 320]
    ], '#21304d');
    for (let x = 0; x < 1280; x += 24) {
      const h = 12 + Math.floor(hash(x, 37) * 28);
      const baseY = x < 674 ? 256 : thamesFarY(x);
      rect(x, baseY - h, 18, h + 18, (x % 48 === 0) ? '#1c2a42' : '#253554');
      if (hash(x, 67) > 0.48) {
        rect(x + 4, baseY - h + 4, 3, 3, '#ffd885');
        rect(x + 11, baseY - h + 9, 2, 3, '#a8c6e8');
      }
    }
  }

  function upperRightThamesBend(g) {
    const { ctx, rect, poly, line, cluster, p } = g;
    // Sweeping diagonal River Thames vista STRICTLY in the upper-right quadrant (x=674..1280)
    const waterBands = [
      '#10213d', '#142a4d', '#18345c', '#1c3e6b',
      '#21497a', '#193961', '#122947', '#0d1e36'
    ];

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(674, thamesFarY(674));
    ctx.lineTo(1280, thamesFarY(1280));
    ctx.lineTo(1280, thamesNearY(1280));
    ctx.lineTo(674, thamesNearY(674));
    ctx.closePath();
    ctx.clip();

    // Stepped blue-hour river depth bands inside the diagonal polygon
    for (let y = 266; y <= 434; y++) {
      const frac = Math.max(0, Math.min(1, (y - 268) / 162));
      const idx = Math.min(waterBands.length - 1, Math.floor(frac * waterBands.length));
      rect(674, y, 606, 1, waterBands[idx]);
      if (idx > 0 && ((y - 268) % 20) < 5) {
        for (let x = 674; x < 1280; x += 22) {
          if (hash(x, y) < 0.46) rect(x, y, 12, 1, waterBands[idx - 1]);
        }
      }
    }

    // Crisp river ripple grain within diagonal Thames bend
    for (let i = 0; i < 820; i++) {
      const x = 678 + round(hash(i, 71) * 600);
      const y = 272 + round(hash(i, 23) * 154);
      ctx.globalAlpha = i % 3 ? 0.25 : 0.14;
      rect(x, y, 4 + (i % 15), 1, i % 2 ? '#5982b0' : '#091426');
    }

    // Warm twilight reflections of London Eye, Gherkin, Shard & Tower Bridge
    PC.SkyWaterKit.drawWaterReflection(ctx, 738, 286, 86, 88, '#7cb2d9', 0.28, 41);   // London Eye
    PC.SkyWaterKit.drawWaterReflection(ctx, 846, 280, 44, 96, '#8ab4db', 0.26, 53);   // Gherkin
    PC.SkyWaterKit.drawWaterReflection(ctx, 900, 284, 58, 108, '#9ec4e8', 0.30, 67);  // Shard
    PC.SkyWaterKit.drawWaterReflection(ctx, 1038, 316, 48, 102, '#ffd885', 0.42, 83); // Tower Bridge W
    PC.SkyWaterKit.drawWaterReflection(ctx, 1158, 316, 48, 102, '#ffd885', 0.42, 97); // Tower Bridge E
    PC.SkyWaterKit.drawWaterReflection(ctx, 1084, 316, 76, 84, '#5992c7', 0.28, 109); // Blue Chains
    ctx.globalAlpha = 1;
    ctx.restore();

    // Crisp warm dusk horizon water rim along far Thames shore
    line(674, thamesFarY(674), 1280, thamesFarY(1280), '#c78c6d', 1);

    // Sweeping Diagonal Victoria Embankment Granite Retaining Wall & Riverside Terrace
    // Fills the triangle between nearY(x) and roadTop(x) from x=674 to x=1280
    poly([
      [674, thamesNearY(674)],
      [1280, thamesNearY(1280)],
      [1280, roadTop(1280) + 2],
      [674, roadTop(674) + 2]
    ], '#5f687a');

    // Portland stone parapet rail, masonry coping & tiny amber embankment lamps receding diagonally
    for (let x = 674; x < 1280; x += 6) {
      const ny = thamesNearY(x);
      rect(x, ny - 2, 6, 3, '#141926');
      rect(x, ny, 6, 2, '#d9ceb8');
      rect(x, ny + 2, 6, 4, '#7c8599');
      // Subtle water foam glint along embankment base
      if ((x % 24) === 0) rect(x, ny - 3, 10, 1, '#9abfe0');
    }
    // Embankment plane trees & warm Victoria Embankment lanterns lining the diagonal river bend
    for (let x = 696; x <= 1190; x += 58) {
      const ny = thamesNearY(x);
      const ry = roadTop(x);
      if (ry - ny > 14) {
        cluster(x + 18, ny + 6, 11, p.leaves, x + 7);
      }
      // Mini Victorian embankment globe post
      rect(x, ny - 10, 2, 12, '#141926');
      rect(x - 1, ny - 12, 4, 4, '#ffd885');
      rect(x, ny - 11, 2, 2, '#fff8db');
    }
  }

  function londonRedBusAvenue(g) {
    const { ctx, rect, poly, line, oval, ink } = g;

    // 1. North Whitehall & Victoria Embankment Granite Sidewalk Strip
    poly([
      [0, roadTop(0) - 10],
      [1280, roadTop(1280) - 8],
      [1280, roadTop(1280) + 1],
      [0, roadTop(0) + 1]
    ], '#858d9e');
    line(0, roadTop(0) - 10, 1280, roadTop(1280) - 8, '#3b4252', 1);
    line(0, roadTop(0) - 1, 1280, roadTop(1280) - 1, '#d9ceb8', 2);

    // 2. Sweeping Blue-Hour Damp Asphalt Tarmac Roadway (left y=412..466 -> right y=436..490)
    poly([
      [0, roadTop(0)],
      [1280, roadTop(1280)],
      [1280, roadTop(1280) + ROAD_H],
      [0, roadTop(0) + ROAD_H]
    ], '#252c3b');

    // Subtle damp tarmac asphalt texture & warm blue-hour streetlight sheen
    for (let x = 0; x < 1280; x += 8) {
      const ty = roadTop(x);
      // Darker tire wear tracks in both lanes
      rect(x, ty + 11, 8, 5, '#1e2431');
      rect(x, ty + 37, 8, 6, '#1e2431');
      // Subtle tarmac speckle
      if (hash(x, 19) > 0.45) rect(x + 2, ty + 6 + (x % 38), 3, 1, '#343d52');
      if (hash(x, 47) > 0.55) rect(x + 4, ty + 14 + (x % 34), 2, 1, '#1a202c');
    }

    // Subtle crimson-tinted London BUS STOP layby box on upper westbound lane (x=220..356)
    poly([
      [220, roadTop(220) + 5],
      [356, roadTop(356) + 5],
      [356, roadTop(356) + 22],
      [220, roadTop(220) + 22]
    ], '#4d2830');
    line(220, roadTop(220) + 5, 356, roadTop(356) + 5, '#e8be4a', 1);
    line(220, roadTop(220) + 22, 356, roadTop(356) + 22, '#e8be4a', 1);

    // 3. Iconic British Double Yellow Curb Lines (both sides of the sweeping avenue)
    line(0, roadTop(0) + 3, 1280, roadTop(1280) + 3, '#e8be4a', 1);
    line(0, roadTop(0) + 5, 1280, roadTop(1280) + 5, '#c99e34', 1);
    line(0, roadTop(0) + ROAD_H - 5, 1280, roadTop(1280) + ROAD_H - 5, '#c99e34', 1);
    line(0, roadTop(0) + ROAD_H - 3, 1280, roadTop(1280) + ROAD_H - 3, '#e8be4a', 1);

    // 4. Crisp White Dashed Center Lane Divider (skipping Zebra Crossing x=552..624)
    for (let x = 14; x < 1268; x += 34) {
      if (x > 508 && x < 664) continue;
      const y0 = roadTop(x) + 27;
      const y1 = roadTop(x + 18) + 27;
      line(x, y0, x + 18, y1, '#e8e2d5', 2);
    }

    // 5. Iconic London Pedestrian ZEBRA CROSSING (x=556..618) + White Zig-Zag Approach Lines!
    for (let row = 0; row < 5; row++) {
      const offY = 7 + row * 9;
      poly([
        [556, roadTop(556) + offY],
        [618, roadTop(618) + offY],
        [618, roadTop(618) + offY + 5],
        [556, roadTop(556) + offY + 5]
      ], '#f0ebe0');
    }
    // White zig-zag road markings flanking the zebra crossing (quintessential UK street detail!)
    const zigSides = [[512, 552], [622, 662]];
    for (let s = 0; s < zigSides.length; s++) {
      const [xA, xB] = zigSides[s];
      for (const laneOff of [8, 27, 45]) {
        const xm = round((xA + xB) * 0.5);
        const yA = roadTop(xA) + laneOff;
        const yM = roadTop(xm) + laneOff - 3;
        const yB = roadTop(xB) + laneOff;
        line(xA, yA, xm, yM, '#e8e2d5', 1);
        line(xm, yM, xB, yB, '#e8e2d5', 1);
      }
    }

    // Crisp white painted "LOOK RIGHT" British road warning text beside the zebra crossing
    PC.PixelFont.drawText(ctx, 'LOOK RIGHT', 668, roadTop(668) + 36, {
      color: '#ece6d8', scale: 1, align: 'left'
    });
    PC.PixelFont.drawText(ctx, 'BUS STOP', 288, roadTop(288) + 11, {
      color: '#ffd885', scale: 1, align: 'center'
    });

    // Twin iconic black-and-white striped Belisha Beacon poles flanking the Zebra Crossing
    for (const bx of [550, 622]) {
      const by = roadTop(bx) + ROAD_H + 1;
      for (let seg = 0; seg < 6; seg++) {
        rect(bx - 1, by - 22 + seg * 4, 3, 2, '#f0ebe0');
        rect(bx - 1, by - 20 + seg * 4, 3, 2, '#141926');
      }
      oval(bx, by - 24, 5, 5, ink);
      oval(bx, by - 24, 4, 4, '#ffae2b');
      oval(bx - 1, by - 25, 2, 2, '#fff4b8');
    }

    // 6. South Portland Granite Curb stepping down onto the foreground Trafalgar/Westminster Square
    poly([
      [0, roadTop(0) + ROAD_H],
      [1280, roadTop(1280) + ROAD_H],
      [1280, 498],
      [0, 498]
    ], '#70788a');
    line(0, roadTop(0) + ROAD_H, 1280, roadTop(1280) + ROAD_H, '#d9ceb8', 2);
    line(0, roadTop(0) + ROAD_H + 2, 1280, roadTop(1280) + ROAD_H + 2, '#3b4252', 1);
    for (let x = 0; x < 1280; x += 28) {
      const cy = roadTop(x) + ROAD_H + 3;
      rect(x, cy, 26, Math.max(2, 496 - cy), (x % 56 === 0) ? '#8e96a8' : '#7b8394');
      rect(x, cy, 25, 1, '#b5bcc9');
    }
  }

  function cobblestoneSquare(g) {
    const { ctx, rect, poly, line, paving } = g;
    // Asymmetric London Yorkstone & damp granite cobblestone foreground (NO circular medallion!)
    paving(492);

    // Raised granite sidewalk edge along the sweeping avenue
    rect(0, 492, 1280, 3, '#3b4252');
    rect(0, 495, 1280, 2, '#d9ceb8');

    // 1. Left-Center Trafalgar Fountain Portland-Stone Terrace Apron (x=180..440, y=516..628)
    rect(180, 518, 260, 110, '#626a7d');
    rect(182, 520, 256, 106, '#878f9e');
    for (let y = 522; y < 624; y += 12) {
      for (let x = 184; x < 436; x += 24) {
        rect(x, y, 22, 10, ((x + y) % 48 === 0) ? '#9aa2b3' : '#858d9e');
        rect(x, y, 22, 1, '#c7cedb');
      }
    }
    rect(180, 518, 260, 2, '#d9ceb8');
    rect(180, 626, 260, 2, '#3b4252');

    // 2. Asymmetric Whitehall-to-Soho Diagonal Yorkstone Flagstone Runner (from Zebra Crossing toward Soho!)
    poly([
      [554, 496], [622, 496], [656, 628], [520, 628]
    ], '#7c8496');
    for (let y = 502; y < 626; y += 10) {
      const frac = (y - 496) / 132;
      const xL = round(554 - frac * 34);
      const xR = round(622 + frac * 34);
      rect(xL, y, xR - xL, 1, '#a8b0c2');
      rect(xL, y + 8, xR - xL, 1, '#4b5366');
    }
    // Red-brick & Yorkstone Soho Pub Sidewalk Apron on the right boulevard (x=974..1280, y=624..686)
    rect(974, 624, 306, 62, '#69474c');
    for (let row = 0; row < 10; row++) {
      const ry = 626 + row * 6;
      const off = (row & 1) ? 8 : 0;
      for (let x = 974 - off; x < 1280; x += 16) {
        if (x < 974) continue;
        const k = hash(x, ry);
        rect(x, ry, 15, 5, k > 0.5 ? '#7d5257' : '#5e3d42');
        rect(x, ry, 14, 1, '#9c6c70');
      }
    }
    line(974, 624, 974, 686, '#d9ceb8', 2);

    // 3. Lower Yorkstone Flagstone Boulevard Border Band (y=684..720)
    rect(0, 682, 1280, 3, '#3b4252');
    rect(0, 685, 1280, 2, '#d9ceb8');
    for (let y = 687; y < 720; y += 11) {
      const off = ((y / 11) | 0) % 2 ? 12 : 0;
      for (let x = -off; x < 1280; x += 24) {
        const k = hash(x, y + 5);
        rect(x, y, 23, 10, k > 0.5 ? '#878f9e' : '#737b8c');
        rect(x, y, 22, 1, '#b5bcc9');
      }
    }

    // Subtle warm amber streetlight reflection pools baked onto damp cobblestones
    ctx.globalAlpha = 0.13;
    const pools = [
      [96, 608, 56, 16], [480, 558, 34, 12], [636, 514, 36, 12],
      [864, 606, 54, 16], [1084, 636, 86, 22], [1204, 636, 64, 18]
    ];
    for (let i = 0; i < pools.length; i++) {
      const [px, py, rx, ry] = pools[i];
      g.oval(px, py, rx, ry, '#ffd885');
    }
    ctx.globalAlpha = 1;
  }

  function citySkylineAndTowerBridge(g) {
    const { rect, frame, block, poly, oval, arch, line, sign, ink } = g;

    // 1. Walkie-Talkie (20 Fenchurch St) behind the Thames bend (x=812..846, y=166..278)
    poly([
      [818, 278], [812, 174], [824, 166], [838, 166], [848, 174], [842, 278]
    ], '#354d6e', ink);
    poly([[814, 176], [824, 168], [832, 168], [828, 278], [818, 278]], '#5678a3');
    rect(814, 173, 32, 10, '#ffd885');
    for (let x = 817; x < 845; x += 5) rect(x, 173, 1, 10, '#354d6e');
    for (let y = 190; y < 274; y += 9) {
      rect(818, y, 24, 2, '#1c2b42');
      if (hash(y, 17) > 0.35) rect(820 + (y % 10), y + 3, 7, 3, '#ffe099');
    }

    // 2. The Gherkin (30 St Mary Axe) — iconic spiral diamond lattice egg (cx=866, y=126..280)
    const gx = 866;
    poly([
      [gx - 14, 280], [gx - 20, 206], [gx - 17, 162], [gx - 10, 136],
      [gx, 124], [gx + 10, 136], [gx + 17, 162], [gx + 20, 206], [gx + 14, 280]
    ], '#2b4769', ink);
    poly([
      [gx - 13, 280], [gx - 19, 206], [gx - 16, 162], [gx - 9, 138],
      [gx - 2, 128], [gx - 2, 280]
    ], '#4d739e');
    for (let y = 144; y < 274; y += 16) {
      const halfW = y < 166 ? 12 : (y < 236 ? 18 : 14);
      line(gx - halfW, y, gx + halfW, y + 16, '#16253b', 2);
      line(gx + halfW, y, gx - halfW, y + 16, '#8ec2e6', 1);
      if (hash(y, 53) > 0.4) rect(gx - 5, y + 3, 10, 3, '#ffd885');
    }
    oval(gx, 128, 5, 3, '#9ecdf0');

    // 3. The Shard — soaring 310m crystalline glass pyramid spire (cx=928, y=42..284)
    const sx = 928;
    poly([
      [sx - 34, 284], [sx - 16, 134], [sx - 6, 58], [sx - 1, 42],
      [sx + 5, 56], [sx + 16, 136], [sx + 34, 284]
    ], '#355175', ink);
    poly([
      [sx - 32, 284], [sx - 15, 134], [sx - 5, 58], [sx - 1, 44],
      [sx - 3, 284]
    ], '#5e84b0');
    poly([
      [sx - 25, 284], [sx - 12, 136], [sx - 4, 62], [sx - 2, 48],
      [sx - 12, 284]
    ], '#98bde0');
    line(sx - 4, 50, sx - 14, 152, '#d9ecff', 1);
    line(sx + 4, 54, sx + 14, 158, '#1a2b42', 1);
    for (let y = 92; y < 278; y += 11) {
      const frac = (y - 42) / 242;
      const half = Math.max(3, round(frac * 31));
      rect(sx - half + 2, y, half * 2 - 4, 1, '#1d2f4a');
      if (hash(y, 89) > 0.36) {
        rect(sx - half + 4, y + 2, Math.max(4, half - 2), 3, hash(y, 21) > 0.5 ? '#ffe099' : '#c7e3ff');
      }
    }

    // Flanking City glass blocks (x=966..1006, y=206..288)
    block(966, 208, 36, 80, '#445978', '#223147', '#89a3c4', 6);
    for (let wy = 216; wy < 280; wy += 9) {
      for (let wx = 971; wx < 996; wx += 8) {
        rect(wx, wy, 5, 4, hash(wx, wy) > 0.42 ? '#ffd885' : '#1b283d');
      }
    }

    // 4. London Eye Cantilevered Pier & Steel A-Frame Support Legs (cx=780, cy=210, r=76)
    // (Rotating 180-step rim, spokes & 16 glowing capsules render LIVE in effects.js!)
    const ex = 780, ey = 210;
    frame(724, 280, 112, 14, '#8c94a3');
    rect(726, 282, 108, 3, '#d9e3f0');
    // Twin diagonal white-silver steel A-frame legs rising to hub (780, 210)
    line(736, 286, ex - 4, ey, ink, 5);
    line(736, 286, ex - 4, ey, '#cfd9e8', 3);
    line(824, 286, ex + 4, ey, ink, 5);
    line(824, 286, ex + 4, ey, '#a8b7cc', 3);
    line(754, 254, 806, 254, ink, 3);
    line(754, 254, 806, 254, '#cfd9e8', 1);
    oval(ex, ey, 7, 7, ink);
    oval(ex, ey, 5, 5, '#e3ebf5');
    oval(ex, ey, 3, 3, '#ffd885');
    sign(ex, 284, 'LONDON EYE', '#1f324d', '#ffd885', 1);

    // 5. Tower Bridge crossing the upper-right diagonal Thames bend (x=950..1268)
    const deckY = 304;
    const t1 = 1044, t2 = 1164; // Twin neo-Gothic granite towers (width 38 each)

    // Outer granite shore abutments
    block(948, 282, 18, 72, '#b8ae9a', '#6e6658', '#e6dcc5', 5);
    poly([[947, 282], [957, 264], [967, 282]], '#3a465c', ink);
    block(1254, 282, 18, 74, '#b8ae9a', '#6e6658', '#e6dcc5', 5);
    poly([[1253, 282], [1263, 264], [1273, 282]], '#3a465c', ink);

    // Signature Powder-Blue Suspension Chains sweeping to outer abutments
    const steps = 16;
    for (let side = 0; side < 2; side++) {
      let prevX = side === 0 ? 956 : 1202;
      let prevY = side === 0 ? 300 : 226;
      for (let i = 1; i <= steps; i++) {
        const u = i / steps;
        const x = side === 0
          ? round(956 + u * (t1 - 956))
          : round(1202 + u * (1266 - 1202));
        const sag = side === 0
          ? 300 - (u * u) * 74
          : 226 + (1 - (1 - u) * (1 - u)) * 74;
        const y = round(sag);
        if (i % 2 === 0 && y < deckY - 3) {
          line(x, y, x, deckY, '#5b9cd4', 1);
        }
        line(prevX, prevY, x, y, ink, 4);
        line(prevX, prevY - 1, x, y - 1, '#68b0eb', 2);
        prevX = x; prevY = y;
      }
    }

    // Twin High-Level Pedestrian Walkways between towers (x=1080..1166, y=228..242)
    frame(1080, 228, 86, 14, '#4c7fb5');
    rect(1082, 230, 82, 2, '#a8d4f7');
    rect(1082, 233, 82, 6, '#1d2d45');
    for (let wx = 1086; wx <= 1158; wx += 8) {
      rect(wx, 234, 5, 4, '#ffe099');
    }
    rect(1082, 240, 82, 2, '#2d4d73');

    // Bridge Roadway & Bascule Deck (x=948..1272, y=304..318)
    frame(948, deckY, 324, 14, '#39689c');
    rect(950, deckY + 1, 320, 3, '#a8d4f7');
    rect(950, deckY + 10, 320, 3, '#233b5c');
    for (let x = 954; x < 1268; x += 10) {
      rect(x, deckY + 4, 6, 4, (x % 20 === 4) ? '#ece4d3' : '#5b9cd4');
    }

    // Twin Monumental Neo-Gothic Granite Towers grounded in the diagonal Thames
    for (const tx of [t1, t2]) {
      block(tx - 5, 316, 48, 46, '#9c9484', '#595348', '#d9ceb8', 5);
      rect(tx - 4, 326, 46, 2, '#595348');
      block(tx, 206, 38, 112, '#d9ceb8', '#7d7567', '#f2e8d3', 6);
      rect(tx + 1, 224, 36, 4, '#4c88c4');
      rect(tx + 1, 256, 36, 4, '#4c88c4');
      rect(tx + 1, 288, 36, 3, '#877e6e');
      arch(tx + 19, 316, 20, 32, '#1b2b42', '#f2e8d3');
      for (const wy of [246, 278]) {
        arch(tx + 11, wy, 6, 16, '#ffd885', '#9c927f');
        arch(tx + 27, wy, 6, 16, '#ffd885', '#9c927f');
      }
      poly([[tx - 2, 206], [tx + 19, 172], [tx + 40, 206]], '#354257', ink);
      poly([[tx + 4, 206], [tx + 19, 176], [tx + 19, 206]], '#4f6280');
      for (const cx of [tx, tx + 34]) {
        frame(cx - 2, 192, 6, 15, '#d9ceb8');
        poly([[cx - 3, 192], [cx + 1, 178], [cx + 5, 192]], '#3c7a78', ink);
        rect(cx, 174, 2, 5, '#ffd885');
      }
      rect(tx + 18, 167, 2, 7, '#ffd885');
      rect(tx + 16, 170, 6, 2, '#ffd885');
    }
    sign(1122, 320, 'TOWER BRIDGE', '#1f324d', '#ffd885', 1);
  }

  function westminsterAndBigBen(g) {
    const { rect, frame, block, poly, oval, arch, line, sign, ink } = g;

    // 1. Victoria Tower rising on far-left behind Palace of Westminster (x=6..42, y=168..410)
    block(6, 174, 34, 236, '#c7bba3', '#7a705f', '#e8dec8', 7);
    for (const px of [6, 38]) {
      poly([[px - 2, 174], [px + 1, 150], [px + 4, 174]], '#445166', ink);
    }
    // Fluttering Union Jack atop Victoria Tower
    rect(22, 152, 2, 22, ink);
    rect(24, 153, 14, 9, '#1c3e80');
    rect(24, 156, 14, 3, '#fff4d6');
    rect(29, 153, 4, 9, '#fff4d6');
    rect(24, 157, 14, 1, '#c9342b');
    rect(30, 153, 2, 9, '#c9342b');

    // 2. Palace of Westminster Neo-Gothic Streetfront Facade (x=36..328, y=240..412)
    block(36, 246, 290, 166, '#d9ceb8', '#877d6a', '#f2e8d3', 9);
    // Warm floodlit Parliament terrace arcade & stone cornice
    rect(36, 376, 290, 36, '#b8ad96');
    rect(36, 374, 290, 3, '#fff4d6');
    // Gothic pinnacle turrets along Westminster roofline
    for (let tx = 48; tx <= 316; tx += 28) {
      if (tx > 134 && tx < 198) continue; // clear of colossal Big Ben shaft
      frame(tx - 2, 228, 6, 20, '#d9ceb8');
      poly([[tx - 3, 228], [tx + 1, 208], [tx + 5, 228]], '#445166', ink);
      rect(tx, 204, 2, 5, '#ffd885');
    }
    // Central Lobby Gothic spire rising behind the eastern wing (x=250..278)
    poly([[248, 246], [264, 184], [280, 246]], '#445166', ink);
    rect(263, 172, 2, 14, '#ffd885');
    // Three glowing tiers of Gothic pointed arches
    for (let x = 48; x <= 314; x += 16) {
      if (x > 136 && x < 196) continue;
      arch(x, 290, 10, 28, '#ffd885', '#9c907b');
      rect(x - 1, 270, 2, 18, '#6e6454');
      arch(x, 336, 10, 30, '#ffcf73', '#9c907b');
      rect(x - 1, 314, 2, 20, '#6e6454');
      arch(x, 408, 12, 28, '#26344a', '#e8dec8');
      rect(x - 3, 390, 6, 16, '#f2bd6b');
    }

    // 3. COLOSSAL BIG BEN (Elizabeth Tower) rising prominently at left-center (bx=166, y=42..412!)
    const bx = 166;
    // Tall carved Portland-stone Gothic shaft
    block(bx - 21, 178, 42, 234, '#d9ceb8', '#7d7361', '#f2e8d3', 9);
    // Vertical Gothic limestone tracery flutes
    for (let fx = bx - 16; fx <= bx + 16; fx += 8) {
      rect(fx, 182, 2, 224, '#a69a83');
      rect(fx + 1, 184, 1, 220, '#ece2cc');
    }
    // Warm lit narrow stair lancet windows
    for (let wy = 200; wy <= 356; wy += 26) {
      rect(bx - 8, wy, 4, 12, '#ffd885');
      rect(bx + 4, wy, 4, 12, '#ffd885');
    }
    // Grand Parliament ground-floor arched entry portal at Big Ben's base
    arch(bx, 410, 22, 34, '#1c293d', '#f2e8d3');
    rect(bx - 5, 392, 10, 16, '#ffd885');

    // Ornate square gilded clock housing & belfry gallery (y=124..180)
    frame(bx - 26, 124, 52, 56, '#c7b897');
    rect(bx - 25, 125, 50, 5, '#ffd885');
    rect(bx - 25, 175, 50, 4, '#8c7e62');
    // Corner Gothic spirelets flanking the clock stage
    for (const sx of [bx - 26, bx + 21]) {
      frame(sx, 108, 5, 18, '#d9ceb8');
      poly([[sx - 1, 108], [sx + 2, 92], [sx + 6, 108]], '#445166', ink);
      rect(sx + 2, 88, 1, 5, '#ffd885');
    }
    // Huge luminous opal-glass circular Big Ben clockface (cx=166, cy=152, r=18)
    oval(bx, 152, 19, 19, ink);
    oval(bx, 152, 17, 17, '#d9a43b');
    oval(bx, 152, 15, 15, '#fff6d1');
    oval(bx, 152, 12, 12, '#ffe394');
    // Crisp Roman numeral rim ticks & clock hands (~6:25 twilight)
    rect(bx - 1, 139, 2, 4, ink);
    rect(bx - 1, 162, 2, 4, ink);
    rect(bx - 13, 151, 4, 2, ink);
    rect(bx + 10, 151, 4, 2, ink);
    line(bx, 152, bx, 163, ink, 2);      // Hour hand
    line(bx, 152, bx + 9, 158, ink, 1);  // Minute hand
    rect(bx - 1, 151, 3, 3, '#c9342b');

    // Stepped dark-slate Gothic pyramid spire & glowing belfry lantern (y=42..124)
    poly([[bx - 25, 124], [bx - 14, 90], [bx + 14, 90], [bx + 25, 124]], '#3b485e', ink);
    rect(bx - 18, 110, 36, 2, '#ffd885');
    rect(bx - 14, 98, 28, 2, '#ffd885');
    // Glowing open belfry lantern stage
    frame(bx - 10, 74, 20, 17, '#445166');
    rect(bx - 8, 76, 4, 13, '#ffd885');
    rect(bx - 2, 76, 4, 13, '#ffd885');
    rect(bx + 4, 76, 4, 13, '#ffd885');
    // Steep upper slate spire & glowing Ayrton Light finial
    poly([[bx - 10, 74], [bx, 46], [bx + 10, 74]], '#354257', ink);
    rect(bx - 1, 39, 2, 9, '#ffd885');
    sign(254, 376, 'WESTMINSTER', '#1f324d', '#ffd885', 1);
  }

  function whitehallStPaulsAndWestEnd(g) {
    const { rect, frame, block, poly, oval, arch, awning, sign, ink } = g;

    // 1. St. Paul's Cathedral Great Baroque Dome & Twin Western Bell Towers rising behind Whitehall (cx=508, y=126..270)
    const cx = 508;
    // Twin Western Bell Towers flanking the great dome
    for (const tx of [cx - 74, cx + 54]) {
      block(tx, 206, 20, 62, '#d9ceb8', '#877e6e', '#f2e8d3', 5);
      arch(tx + 10, 242, 8, 18, '#ffd885', '#9c927f');
      oval(tx + 10, 204, 10, 12, ink);
      oval(tx + 10, 204, 9, 11, '#445166');
      oval(tx + 8, 202, 4, 7, '#6f8099');
      rect(tx + 9, 184, 2, 12, '#ffd885');
      rect(tx + 7, 187, 6, 2, '#ffd885');
    }
    // Sweeping dark lead-clad dome (cx=508, cy=210, rx=46, ry=46)
    oval(cx, 210, 47, 47, ink);
    oval(cx, 210, 46, 46, '#3b485e');
    oval(cx - 8, 208, 33, 39, '#536480');
    oval(cx - 16, 206, 18, 28, '#7386a6');
    // Colonnaded Peristyle Drum masking lower half cleanly (y=210..260)
    rect(cx - 48, 210, 96, 52, '#d9ceb8');
    frame(cx - 42, 210, 84, 48, '#d9ceb8');
    rect(cx - 44, 208, 88, 4, '#f2e8d3');
    rect(cx - 44, 254, 88, 4, '#9c927f');
    for (let x = cx - 36; x <= cx + 36; x += 9) {
      rect(x, 214, 4, 36, '#24344d');
      rect(x + 1, 220, 2, 24, '#ffd885');
      rect(x + 5, 214, 2, 36, '#f2e8d3');
    }
    // Stone Lantern, Golden Gallery & Gleaming Ball & Cross
    frame(cx - 10, 148, 20, 18, '#ece4d3');
    rect(cx - 6, 151, 3, 12, '#ffd885');
    rect(cx + 3, 151, 3, 12, '#ffd885');
    poly([[cx - 10, 148], [cx, 138], [cx + 10, 148]], '#445166', ink);
    oval(cx, 136, 4, 4, '#ffd885');
    rect(cx - 1, 124, 2, 12, '#ffd885');
    rect(cx - 4, 128, 8, 2, '#ffd885');

    // 2. Trafalgar / Whitehall Grand Classical National Gallery Portico (x=334..544, y=262..416)
    block(334, 272, 208, 144, '#d9ceb8', '#7d7567', '#f0e6d2', 8);
    // Classical slate domelet & triangular Greek pediment over Whitehall portico
    oval(438, 272, 26, 20, ink);
    oval(438, 272, 24, 18, '#3b485e');
    oval(432, 268, 11, 10, '#627694');
    poly([[382, 286], [438, 258], [494, 286]], '#ece4d3', ink);
    poly([[392, 284], [438, 265], [484, 284]], '#b5aa94');
    // Grand Corinthian colonnade & warm glowing gallery arches
    for (let x = 346; x <= 530; x += 18) {
      arch(x, 336, 11, 34, '#24344d', '#f0e6d2');
      rect(x - 3, 314, 6, 18, '#ffd885');
      arch(x, 408, 12, 34, '#1b283d', '#e8dec8');
      rect(x - 4, 386, 8, 18, '#f0b865');
    }
    rect(334, 344, 208, 4, '#f0e6d2');
    rect(334, 348, 208, 3, '#8c8370');
    sign(438, 346, 'WHITEHALL', '#1f324d', '#ffd885', 1);

    // 3. Illuminated Piccadilly & West End Theatre Marquee Streetfront (x=542..684, y=276..420)
    // Rich Victorian terracotta-brick & Portland stone theatre building curving into the Thames vista
    block(542, 282, 138, 138, '#8a4440', '#542929', '#c7897b', 8);
    // Mansard slate roof & decorative corner theatre cupola
    rect(542, 272, 138, 12, '#323e54');
    rect(544, 272, 134, 2, '#d9a43b');
    oval(664, 274, 14, 16, ink);
    oval(664, 274, 12, 14, '#3c7a78');
    rect(663, 252, 2, 10, '#ffd885');
    // Upper glowing arched theatre parlor windows
    for (const wx of [560, 594, 628, 660]) {
      arch(wx, 334, 18, 32, '#ffd885', '#f0e6d2');
      rect(wx - 1, 308, 2, 24, '#3b2418');
      rect(wx - 7, 320, 14, 2, '#3b2418');
    }
    // Grand glowing West End Theatre Marquee canopy & illuminated crimson-gold fascia
    frame(544, 342, 134, 24, '#7d2230', '#ffd885');
    rect(546, 344, 130, 20, '#9c2838');
    for (let bx = 548; bx <= 672; bx += 6) {
      rect(bx, 343, 2, 2, '#fff5cc');
      rect(bx, 363, 2, 2, '#fff5cc');
    }
    sign(596, 346, 'WEST END', '#141926', '#ffd885', 1);
    sign(656, 346, 'PUB', '#193b2e', '#fff4d6', 1);
    // Warm theatre box-office doors & glowing poster vitrines at street level
    awning(546, 366, 130, 10, '#c9342b', '#fff4d6');
    for (const dx of [564, 600, 636, 664]) {
      frame(dx - 11, 378, 22, 38, '#1b263b', '#d9a43b');
      rect(dx - 9, 380, 18, 34, '#ffe091');
      rect(dx - 9, 380, 18, 7, '#e09a43');
      rect(dx - 1, 380, 2, 34, '#3b2418');
    }
    sign(610, 326, 'THEATRE', '#7d2230', '#fff4d6', 1);
  }

  function drawBronzeLion(g, x, y, facing) {
    const { rect, frame, poly, ink } = g;
    // Carved Portland granite Trafalgar Lion pedestal
    frame(x, y + 14, 32, 18, '#b5aa94');
    rect(x + 1, y + 15, 30, 3, '#f0e6d2');
    rect(x + 2, y + 29, 28, 2, '#6e6658');
    // Crouching Landseer bronze lion sculpture (deep bronze-patina with verdigris highlights)
    if (facing < 0) {
      poly([[x + 4, y + 14], [x + 8, y + 5], [x + 15, y + 3], [x + 25, y + 7], [x + 29, y + 14]], '#3d473e', ink);
      rect(x + 7, y + 4, 8, 6, '#58695a'); // Mane highlight
      rect(x + 5, y + 6, 4, 4, '#728774'); // Lion head
      rect(x + 3, y + 12, 8, 2, '#58695a'); // Outstretched front paws
      rect(x + 16, y + 8, 9, 4, '#4c5c4e'); // Back haunch
    } else {
      poly([[x + 3, y + 14], [x + 7, y + 7], [x + 17, y + 3], [x + 24, y + 5], [x + 28, y + 14]], '#3d473e', ink);
      rect(x + 17, y + 4, 8, 6, '#58695a'); // Mane highlight
      rect(x + 23, y + 6, 4, 4, '#728774'); // Lion head
      rect(x + 21, y + 12, 8, 2, '#58695a'); // Outstretched front paws
      rect(x + 7, y + 8, 9, 4, '#4c5c4e'); // Back haunch
    }
  }

  function trafalgarFountainAndLions(g) {
    const { rect, oval, poly, shadow, ink } = g;
    const cx = 310, cy = 574;

    // Ground contact shadow beneath the sunken Trafalgar fountain
    shadow(cx, cy + 4, 114, 44);

    // Outer stepped octagonal/oval Portland granite fountain coping wall (x=202..418, y=528..618)
    oval(cx, cy, 108, 43, ink);
    oval(cx, cy, 106, 41, '#8c8577');
    oval(cx, cy - 2, 104, 39, '#d9ceb8');
    oval(cx, cy - 2, 98, 35, '#9c9484');
    oval(cx, cy - 1, 94, 33, '#545d6e');

    // Luminous turquoise-blue illuminated Trafalgar Fountain water basin
    oval(cx, cy, 90, 31, '#144d66');
    oval(cx, cy, 82, 27, '#1d6f8c');
    oval(cx, cy, 68, 22, '#2d99b3');
    oval(cx, cy, 48, 15, '#4ac4d6');
    oval(cx, cy, 28, 9, '#88eaf2');

    // Subtle stone coping highlights around the scalloped rim
    for (let i = 0; i < 12; i++) {
      const a = (Math.PI * 2 * i) / 12;
      const rx = cx + round(Math.cos(a) * 101);
      const ry = cy - 2 + round(Math.sin(a) * 37);
      rect(rx - 2, ry - 1, 4, 2, '#f5ebd6');
    }

    // Sculpted Baroque Tiered Stone & Verdigris-Bronze Center Pedestal (cx=310)
    // Lower granite plinth rising out of the turquoise pool
    oval(cx, cy, 24, 10, ink);
    oval(cx, cy - 1, 22, 9, '#b8ae9a');
    oval(cx, cy - 2, 18, 7, '#ece4d3');
    // Wide scalloped bronze lower water bowl
    rect(cx - 6, cy - 16, 12, 14, ink);
    rect(cx - 5, cy - 15, 10, 12, '#4a665f');
    oval(cx, cy - 16, 22, 8, ink);
    oval(cx, cy - 17, 20, 7, '#3c615b');
    oval(cx, cy - 18, 17, 5, '#7de0eb');
    // Upper lotus bronze basin & jet finial (water jets animate LIVE in effects.js!)
    rect(cx - 4, cy - 28, 8, 12, ink);
    rect(cx - 3, cy - 27, 6, 10, '#5a7d74');
    oval(cx, cy - 28, 12, 5, ink);
    oval(cx, cy - 29, 10, 4, '#5a7d74');
    oval(cx, cy - 30, 8, 3, '#a8f3fa');
    poly([[cx - 3, cy - 31], [cx, cy - 38], [cx + 3, cy - 31]], '#7ca196', ink);

    // Flanking Bronze Trafalgar Lion Plinths guarding the fountain's left & right corners
    drawBronzeLion(g, 192, 586, -1);
    drawBronzeLion(g, 396, 586, 1);
  }

  function rightVictorianPubAndSohoArcade(g) {
    const { rect, frame, block, arch, awning, sign, shadow, oval, ink } = g;
    // Right-Side Corner Victorian Pub ("THE CROWN PUB") & Soho Arcade (x=1010..1280, y=486..622)
    shadow(1148, 622, 136, 14);

    // Main Victorian red-brick & Portland stone upper body (x=1012..1280, y=490..622)
    block(1012, 492, 268, 130, '#d9ceb8', '#6b6358', '#f0e6d2', 12);

    // Dark slate Victorian mansard parapet & gilded cornice trim
    rect(1012, 486, 268, 8, '#354257');
    rect(1012, 486, 268, 2, '#d9a43b');
    // Decorative Victorian chimney pots on right roofline
    for (const cx of [1042, 1054, 1218, 1230]) {
      frame(cx, 474, 8, 14, '#7a443c');
      rect(cx + 1, 472, 6, 3, '#c7897b');
    }

    // Upper Portland-stone sash windows with warm amber parlor glow (both Pub & Soho wings)
    for (const wx of [1028, 1072, 1116, 1184, 1232]) {
      frame(wx, 502, 28, 30, '#141926');
      rect(wx + 2, 504, 24, 26, '#ffcf73');
      rect(wx + 2, 504, 24, 6, '#d98c42');
      rect(wx + 13, 504, 2, 26, '#141926');
      rect(wx + 2, 516, 24, 2, '#141926');
      rect(wx - 1, 532, 30, 3, '#f0e6d2');
    }

    // LEFT WING (x=1012..1168): "THE CROWN PUB" dark British racing-green & mahogany storefront
    rect(1012, 552, 156, 70, '#193b2e');
    rect(1012, 552, 156, 3, '#d9a43b');
    for (const px of [1040, 1090, 1140]) {
      arch(px, 620, 38, 52, '#3b2418', '#d9a43b');
      rect(px - 13, 582, 26, 34, '#ffdf8c');
      rect(px - 13, 582, 26, 6, '#e09a43');
      // Etched Victorian leaded-glass pub panes
      rect(px - 1, 582, 2, 34, '#3b2418');
      rect(px - 13, 596, 26, 2, '#3b2418');
      rect(px - 13, 608, 26, 2, '#3b2418');
    }
    // Hanging ornate brass pub sign bracket overhanging the LEFT corner of the pub (x=996..1012)
    rect(996, 524, 16, 2, '#141926');
    frame(994, 526, 14, 16, '#193b2e', '#d9a43b');
    oval(1001, 534, 4, 3, '#ffd885');
    awning(1014, 552, 152, 13, '#7d2230', '#f5ebd6');
    sign(1062, 538, 'THE CROWN', '#193b2e', '#ffd885', 1);
    sign(1138, 538, 'PUB', '#7d2230', '#fff4d6', 1);

    // RIGHT WING (x=1168..1280): Cozy "SOHO ARCADE" bookshop & vinyl gallery storefront
    rect(1168, 552, 112, 70, '#1c2f4d');
    rect(1168, 552, 112, 3, '#d9a43b');
    rect(1168, 552, 3, 70, '#d9a43b');
    // Illuminated arched Soho Arcade gallery bay & doorway
    arch(1204, 620, 44, 52, '#2b2019', '#d9a43b');
    rect(1188, 582, 32, 34, '#ffe599');
    rect(1188, 582, 32, 6, '#d98f45');
    // Tiny books & vinyl shelves visible inside the warm Soho Arcade window
    for (let sx = 1191; sx <= 1215; sx += 4) {
      rect(sx, 602, 3, 12, (sx % 8 === 3) ? '#c9342b' : '#26548a');
    }
    arch(1254, 620, 36, 50, '#2b2019', '#d9a43b');
    rect(1242, 584, 24, 32, '#ffd478');
    awning(1172, 552, 108, 12, '#1f4482', '#f5ebd6');
    sign(1224, 538, 'SOHO', '#1c2f4d', '#ffd885', 1);
  }

  function streetDetails(g) {
    const { rect, frame, sign, cluster, p } = g;

    // Classic Westminster black-and-gold cast-iron street bollards along the sweeping avenue curb
    for (let x = 26; x < 996; x += 68) {
      if (x > 536 && x < 638) continue; // open at Zebra Crossing
      const by = roadTop(x) + ROAD_H + 1;
      frame(x, by - 9, 6, 12, '#1e283b');
      rect(x + 1, by - 8, 4, 2, '#d9a43b');
    }

    // Iconic enameled Westminster street signs near Trafalgar Fountain & Whitehall
    sign(310, 522, 'TRAFALGAR SQ', '#141926', '#fff4d6', 1);
    sign(760, 492, 'EMBANKMENT', '#1f324d', '#ffd885', 1);

    // Lush foreground London park flower beds along the bottom frame edge
    for (const fx of [18, 274, 514, 782, 1062, 1266]) {
      for (let j = -2; j <= 2; j++) {
        cluster(fx + j * 10, 715 + (j & 1) * 2, 9, p.leaves, fx + j);
        cluster(fx + j * 8, 716, 5, p.flowers, fx + j + 5);
      }
    }
  }

  function localDetails(g) {
    const { ctx, rect, line, frame, block, oval, poly, arch, shadow, sign, awning, cluster, ink, p } = g;
    const { path, lamp, tree } = PC.Craft;

    const gold='#d39c54',stone='#e4c191',lilac='#725463',light='#ffe4aa',slate='#24334b';
    // Victoria and Elizabeth towers. Match the sprung arches and ribs to each bay.
    function moulding(x,y,w){
      rect(x,y,w,6,lilac);
      rect(x,y,w,3,stone);
      rect(x,y,w,1,light);
      for(let j=3;j<w-1;j+=5)rect(x+j,y+3,2,2,gold);
    }
    function turret(x,y,h){
      block(x-3,y,6,h,stone,lilac,light,3);
      rect(x,y,2,h,'#a87655');
      poly([[x-5,y],[x,y-21],[x+5,y]],slate,ink);
      line(x-4,y,x,y-21,gold);
      rect(x-1,y-24,2,5,light);
      for(let j=0;j<h-6;j+=39)moulding(x-4,y+j,10);
    }
    for(const x of [40,136,198,315]){
      turret(x,242,168);
      for(let i=0;i<5;i++)moulding(x+(x===40||x===198?0:-24),243+i*32,22);
    }
    for(const x of [40,200]){
      for(const y of [244,293,340,372])moulding(x,y,112);
      for(let i=0;i<6;i++){
        const u=x+7+16*i;
        arch(u,368,11,22,'#553847',gold);
        rect(u-1,351,3,13,'#e99b47');
        for(let j=0;j<2;j++){
          const y=268+j*44;
          rect(u,y,1,20,'#9a6644');
          rect(u-4,y+7,9,1,'#754651');
          rect(u-3,y+8,2,10,'#ffecab');
        }
        line(u-7,250,u-7,368,'#a97452');
      }
    }
    for(const x of [145,186])turret(x,183,225);
    moulding(139,124,54);
    moulding(139,175,54);
    for(const x of [141,190])turret(x,126,52);
    for(let i=0;i<4;i++){
      const x=153+i*8;
      arch(x,373,7,184,'#704452','#c48545');
      for(let j=0;j<9;j++)rect(x-1,202+j*19,3,13,j%3?'#f9ae5b':'#ffde8c');
    }
    for(let j=0;j<5;j++)moulding(149,216+j*38,34);
    oval(166,152,20,20,'#784832');
    oval(166,152,18,18,gold);
    oval(166,152,16,16,'#fff4bb');
    for(let i=0;i<12;i++){
      const a=i*Math.PI/6;
      rect(165+14*Math.cos(a),151+14*Math.sin(a),2,2,lilac);
    }
    line(165,152,156,145,ink,2);
    line(166,152,176,140,ink,2);
    oval(166,152,2,2,'#a85438');
    for(let i=0;i<3;i++){
      const y=194+i*63;
      for(const x of [16,28])arch(x,y+42,9,42,slate,gold);
      moulding(6,y+42,32);
    }
    for(const x of [7,36])turret(x,174,234);
    for(let i=0;i<11;i++){
      const x=338+i*18;
      block(x-2,294,5,115,'#fae2b9','#97756d','#fff2cc',2);
      for(const y of [292,341,368,402])moulding(x-3,y,9);
    }
    moulding(334,287,205);
    sign(437,345,'WHITEHALL',slate,light);
    for(const [x,y] of [[1046,205],[1078,205],[1166,205],[1198,205]]){
      turret(x,y,106);
      for(let j=0;j<3;j++)arch(x+6,y+20+29*j,6,13,'#95654b',gold);
    }
    for(let i=0;i<18;i++){
      const x=951+i*18;
      if((x<1034||x>1084)&&(x<1154||x>1205)){
        line(x,309,x+9,315,'#ebf1fa');
        line(x+9,315,x+18,309,'#ebf1fa');
      }
    }
    // Embankment access via a gilded cast-iron bridge above the double-deckers.
    path(ctx,[[700,391],[799,400],[865,404],[960,414],[1034,419]],28,'slate');
    for(let i=0;i<12;i++){
      const x=701+i*30,y=378+3*i;
      line(x,y,x+30,y+3,'#152536',3);
      lamp(ctx,x,y,19+i%2*4);
    }
    for(let x=829;x<=894;x+=59){
      rect(x,405,13,87,ink);
      rect(x+1,406,10,84,'#345655');
      rect(x+1,406,2,84,'#67ae97');
      for(let i=0;i<11;i++){
        const y=405+i*8;
        rect(x+2,y,8,2,gold);
        if(i%3===0)lamp(ctx,x+6,y,26);
      }
    }
    for(let i=0;i<20;i++){
      const y=408+i*4;
      rect(842,y,46,4,'#453344');
      rect(842,y,46,3,i%2?'#ad8e85':'#c9a699');
      rect(843,y,44,1,'#f9dca6');
    }
    // A recessed taxi bay with flared kerbs and broken yellow markings.
    const bay=[[644,477],[798,479],[784,497],[778,547],[768,558],[667,558],[652,543],[652,493]];
    poly(bay,'#2b2a3d');
    for(let j=0;j<7;j++){
      const [x,y]=bay[j+1],[u,v]=bay[(j+2)%8];
      line(x,y,u,v,'#49445c',5);
      line(x,y,u,v,'#bbe0dc',2);
    }
    for(let i=0;i<8;i++){
      rect(659+i*16,490,10,2,'#e3b348');
      rect(666+i*14,552,9,2,'#e3b348');
    }
    line(660,507,660,532,gold,2);
    line(660,532,656,526,gold,2);
    line(660,532,664,526,gold,2);
    line(773,507,773,532,gold,2);
    line(773,507,769,513,gold,2);
    line(773,507,777,513,gold,2);
    sign(719,495,'TAXIS',slate,'#ffe285');
    shadow(718,544,48,6);
    // Gilt pub crest and etched shop glazing.
    for(const [x,y] of [[1004,635],[1270,637],[785,635],[195,636],[439,641],[169,694],[931,690]]){
      cluster(x,y,12,p.leaves,x);
      cluster(x-5,y-3,6,p.flowers,x);
    }
    for(let j=0;j<5;j++){
      const x=1025+j*51;
      for(let i=0;i<4;i++)rect(x+i*8,588,2,26,'#6f4437');
      rect(x,599,30,3,'#7c4536');
      block(x-10,503,5,116,'#73393c','#421d34','#f6bb7c',3);
      lamp(ctx,x-7,590,24);
      rect(x-13,534,42,4,'#934333');
    }
    sign(1061,537,'THE CROWN','#223328',light);
    sign(1138,537,'PUB','#662232',light);
    sign(1223,537,'SOHO','#16233a',light);
    moulding(1012,492,268);
    for(let i=0;i<5;i++){
      const x=[100,267,442,641,790][i],y=707;
      tree(ctx,x,y,46+i%2*12,i%2?'gold':'green');
    }

  }

  PC.SceneComposer.defineBackdrop('london', (composer, cfg) => {
    const draw = ctx => PC.StreetKit.painter(ctx, cfg.palette);
    composer.pass(1, 'blue-hour twilight sky, upper-right diagonal Thames bend, sweeping Red-Bus Avenue and cobblestone square', ctx => {
      const g = draw(ctx);
      sky(g);
      upperRightThamesBend(g);
      londonRedBusAvenue(g);
      cobblestoneSquare(g);
    });
    composer.pass(2, 'City Skyline, London Eye base, Tower Bridge, colossal Big Ben & Westminster, St. Paul\'s & West End, Trafalgar Fountain & Lions, Right Victorian Crown Pub & Soho Arcade', ctx => {
      const g = draw(ctx);
      citySkylineAndTowerBridge(g);
      westminsterAndBigBen(g);
      whitehallStPaulsAndWestEnd(g);
      trafalgarFountainAndLions(g);
      rightVictorianPubAndSohoArcade(g);
    });
    composer.pass(3, 'Westminster bollards, street plaques and foreground London park flower beds', ctx => {
      streetDetails(draw(ctx));
      localDetails(PC.StreetKit.painter(ctx, cfg.palette));
      PC.Craft.masonry(ctx, 4, 170, 33, 240);
      PC.Craft.masonry(ctx, 40, 241, 282, 168);
      PC.Craft.masonry(ctx, 144, 179, 46, 62);
      PC.Craft.masonry(ctx, 334, 277, 198, 138);
      PC.Craft.masonry(ctx, 464, 209, 88, 49);
      PC.Craft.masonry(ctx, 1044, 201, 35, 104);
      PC.Craft.masonry(ctx, 1164, 201, 35, 104);
    });
  });
})(window);
