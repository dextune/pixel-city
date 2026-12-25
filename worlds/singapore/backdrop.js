/* Singapore Gardens by the Bay Glowing Supertree Park & Elevated Skywalk Amphitheater:
   Electric tropical twilight sky, Raffles Place CBD skyline, Cloud Forest & Flower Dome
   glass conservatories, Marina Bay Sands & cantilevered SkyPark, ArtScience Museum lotus,
   Singapore Flyer A-frame & terminal, right-midground diagonal Marina Bay crescent cove
   with spouting Merlion promontory, 3 colossal glowing Supertrees rising straight from
   the botanical park floor linked by the curving OCBC Skyway, and organic warm-teak
   boardwalks winding around two glowing tropical Lotus & Koi ponds. */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const hash = PC.MathUtils.hash2D;
  const round = Math.round;

  // Shared OCBC Skyway catenary height between the 3 colossal Supertrees (cx=190, 415, 680)
  function skywayY(x) {
    if (x <= 415) {
      const u = Math.max(0, Math.min(1, (x - 190) / 225));
      return 298 + (286 - 298) * u + Math.sin(u * Math.PI) * 20;
    }
    const u = Math.max(0, Math.min(1, (x - 415) / 265));
    return 286 + (294 - 286) * u + Math.sin(u * Math.PI) * 20;
  }

  function sky(g) {
    const { ctx, rect, cloud, oval, poly } = g;
    // 10-band electric tropical twilight sky (deep sapphire-violet zenith -> coral-magenta horizon)
    const bands = [
      '#080d24', '#101738', '#1c2150', '#2f2669', '#4b2d7d',
      '#703688', '#9a4188', '#c45180', '#e46c78', '#f59076'
    ];
    for (let i = 0; i < bands.length; i++) {
      const h = (i === bands.length - 1) ? 210 : 20;
      rect(0, i * 19, 1280, h, bands[i]);
      if (i > 0) PC.DrawUtils.drawDitherSeam(ctx, 0, i * 19 - 4, 1280, 4, bands[i], 0.52);
    }
    // Crisp twilight stars across upper indigo-sapphire sky
    for (let i = 0; i < 98; i++) {
      const sx = round(hash(i, 11) * 1274) + 3;
      const sy = round(hash(i, 29) * 116) + 5;
      const bright = hash(i, 53);
      rect(sx, sy, 1, 1, bright > 0.72 ? '#ffffff' : (bright > 0.35 ? '#c7e8ff' : '#f5b8e0'));
      if (bright > 0.88) {
        ctx.globalAlpha = 0.48;
        rect(sx - 1, sy, 3, 1, '#9ce8ff');
        rect(sx, sy - 1, 1, 3, '#9ce8ff');
        ctx.globalAlpha = 1;
      }
    }
    // Luminous tropical crescent moon & twilight halo
    PC.SkyWaterKit.drawCelestialGlow(ctx, 158, 48, [
      { rx: 64, ry: 44, col: '#f59278', alpha: 0.14 },
      { rx: 36, ry: 28, col: '#ffd1eb', alpha: 0.18 },
      { rx: 20, ry: 18, col: '#fff5e0', alpha: 0.26 }
    ]);
    oval(158, 48, 11, 11, '#fff5d6');
    oval(163, 45, 9, 9, '#1c2150');

    // Drifting coral-violet twilight clouds above the Supertrees & bayfront
    const twilightCloud = ['#4d3169', '#a64d80', '#f59c87'];
    const placements = [
      [78, 62, 62], [292, 48, 72], [516, 44, 78],
      [784, 58, 82], [984, 46, 70], [1202, 56, 62]
    ];
    for (let i = 0; i < placements.length; i++) {
      cloud(placements[i][0], placements[i][1], placements[i][2], twilightCloud, placements[i][0]);
    }

    // Distant twilight urban horizon ridge & tropical canopy haze behind the park
    poly([
      [0, 272], [180, 258], [380, 266], [620, 268], [880, 264],
      [1120, 262], [1280, 256], [1280, 396], [0, 396]
    ], '#1c2345');
    for (let x = 0; x < 1280; x += 24) {
      const h = 14 + Math.floor(hash(x, 37) * 32);
      rect(x, 286 - h, 20, h + 110, x % 48 === 0 ? '#161d3a' : '#23294d');
      if (hash(x, 61) > 0.56) {
        rect(x + 4, 290 - h, 2, 3, '#ffd285');
        rect(x + 11, 298 - h, 2, 3, '#3de0c8');
      }
    }
  }

  function rafflesAndConservatories(g) {
    const { ctx, rect, frame, block, poly, line, cluster, sign, p, ink } = g;

    // Far-Left Raffles Place CBD neon skyscrapers rising behind the conservatories (x=0..162, y=75..370)
    const towers = [
      [0, 122, 36, 248, '#243757', '#131f33', '#ffcf73'],
      [38, 78, 42, 292, '#2d466b', '#17263d', '#3de0c8'],
      [82, 108, 38, 262, '#1f3352', '#111d30', '#ffe594'],
      [122, 142, 38, 228, '#32496e', '#1a2840', '#ff85c9']
    ];
    for (let i = 0; i < towers.length; i++) {
      const [x, y, w, h, face, side, accent] = towers[i];
      block(x, y, w, h, face, side, '#6585ad', 7);
      rect(x + 2, y + 2, w - 4, 3, accent);
      for (let wy = y + 10; wy < 316; wy += 9) {
        for (let wx = x + 4; wx < x + w - 5; wx += 7) {
          const k = hash(wx, wy);
          if (k > 0.34) {
            rect(wx, wy, 4, 5, k > 0.72 ? accent : (k > 0.5 ? '#ffe8a8' : '#7ae8db'));
          } else {
            rect(wx, wy, 4, 5, '#132036');
          }
        }
      }
    }
    // One Raffles Place spire & UOB Plaza crown
    rect(58, 58, 2, 22, '#eef2f5');
    poly([[86, 108], [101, 92], [116, 108]], '#3de0c8', ink);

    // Lush emerald background jungle canopy framing the conservatories
    for (let x = 8; x <= 346; x += 26) {
      cluster(x, 386 + (x % 3) * 4, 22 + (x % 9), p.leaves, x + 7);
    }

    // 1) Cloud Forest Conservatory (taller glowing ribbed glass biodome, x=14..174, y=242..394)
    // Strictly clipped above y=394 so it sits cleanly grounded on land with ZERO oval bulge!
    ctx.save();
    ctx.beginPath();
    ctx.rect(10, 236, 170, 158);
    ctx.clip();
    // Outer ink shell & glowing pale-cyan glass dome body
    for (let dy = -146; dy <= 0; dy++) {
      const t = dy / 146;
      const span = round(78 * Math.sqrt(Math.max(0, 1 - t * t)));
      const y = 394 + dy;
      rect(92 - span - 2, y, span * 2 + 4, 1, ink);
      const col = dy < -95 ? '#d8f4fc' : (dy < -48 ? '#9ed9eb' : '#58a8c7');
      rect(92 - span, y, span * 2, 1, col);
      // Sunlit / moonlit western glass highlight
      if (span > 16) rect(92 - span + 3, y, round(span * 0.55), 1, dy < -60 ? '#f2fcff' : '#c4edf7');
    }
    // Silhouetted misty Cloud Mountain & waterfall glowing softly inside the dome!
    poly([[54, 394], [68, 304], [88, 282], [106, 302], [124, 394]], '#1b594b');
    rect(82, 294, 8, 98, '#8ef7eb');
    rect(84, 296, 4, 96, '#ffffff');
    // Curved white-and-cyan structural gridshell ribs arcing cleanly to apex (92, 248)
    for (let r = -3; r <= 3; r++) {
      let prevX = 92 + r * 22;
      let prevY = 394;
      for (let step = 1; step <= 14; step++) {
        const u = step / 14;
        const angle = u * Math.PI * 0.5;
        const nx = round(92 + r * 22 * Math.cos(angle));
        const ny = round(394 - 146 * Math.sin(angle));
        line(prevX, prevY, nx, ny, Math.abs(r) <= 1 ? '#eef9ff' : '#2e5573', 1);
        prevX = nx;
        prevY = ny;
      }
    }
    // Horizontal curved glass-panel mullion bands
    for (let hy = 276; hy <= 376; hy += 20) {
      const t = (hy - 394) / 146;
      const span = round(78 * Math.sqrt(Math.max(0, 1 - t * t)));
      rect(92 - span, hy, span * 2, 1, '#396887');
      rect(92 - span + 2, hy + 1, span * 2 - 4, 1, '#c8f5ff');
    }
    ctx.restore();

    // 2) Flower Dome Conservatory (sweeping wide white-and-cyan ribbed glass shell, x=142..334, y=306..400)
    // Strictly clipped above y=400 — ZERO oval bulge!
    ctx.save();
    ctx.beginPath();
    ctx.rect(138, 302, 200, 98);
    ctx.clip();
    for (let dy = -92; dy <= 0; dy++) {
      const t = dy / 92;
      const span = round(94 * Math.sqrt(Math.max(0, 1 - t * t)));
      const y = 400 + dy;
      rect(238 - span - 2, y, span * 2 + 4, 1, ink);
      const col = dy < -56 ? '#e2f6fc' : (dy < -24 ? '#a9deed' : '#65b4cf');
      rect(238 - span, y, span * 2, 1, col);
      // Warm golden-orchid botanical exhibition glow inside lower glass bays
      if (dy > -26 && span > 20) {
        rect(238 - span + 10, y, span * 2 - 20, 1, dy > -14 ? '#ffd485' : '#85e6d9');
      }
    }
    // Fanning white-and-steel architectural ribs from apex (238, 308)
    for (let r = -4; r <= 4; r++) {
      let prevX = 238 + r * 22;
      let prevY = 400;
      for (let step = 1; step <= 12; step++) {
        const u = step / 12;
        const angle = u * Math.PI * 0.5;
        const nx = round(238 + r * 22 * Math.cos(angle));
        const ny = round(400 - 92 * Math.sin(angle));
        line(prevX, prevY, nx, ny, r % 2 === 0 ? '#ffffff' : '#2e5775', 1);
        prevX = nx;
        prevY = ny;
      }
    }
    for (let hy = 330; hy <= 386; hy += 18) {
      const t = (hy - 400) / 92;
      const span = round(94 * Math.sqrt(Math.max(0, 1 - t * t)));
      rect(238 - span, hy, span * 2, 1, '#396887');
      rect(238 - span + 3, hy + 1, span * 2 - 6, 1, '#d9f8ff');
    }
    ctx.restore();

    // Solid grounded architectural stone plinth & glowing foyer terrace for both Conservatories
    frame(14, 388, 320, 16, '#2b3c57');
    rect(16, 390, 316, 3, '#eef2f5');
    rect(16, 394, 316, 2, '#3de0c8');
    for (let wx = 26; wx <= 316; wx += 18) {
      rect(wx, 397, 10, 5, wx % 36 === 26 ? '#ffe38f' : '#52ebdc');
    }
    sign(55, 379, 'CLOUD FOREST', '#101624', '#8ef7eb', 1);
  }

  function marinaBaySands(g) {
    const { rect, frame, poly, line, sign, ink } = g;
    // Center-Right Hero Marina Bay Sands (x=460..890, y=95..385): 3 curved towers + cantilevered SkyPark!
    const towers = [558, 652, 746];
    for (let t = 0; t < towers.length; t++) {
      const cx = towers[t];
      // Sweeping curved angled A-frame tower silhouette tapering toward SkyPark (y=138..385)
      poly([
        [cx - 36, 385], [cx - 25, 254], [cx - 19, 138],
        [cx + 19, 138], [cx + 25, 254], [cx + 36, 385]
      ], '#243959', ink);
      // Twilight-lit western glass facade highlight
      poly([
        [cx - 34, 385], [cx - 23, 254], [cx - 17, 138],
        [cx - 3, 138], [cx - 4, 385]
      ], '#3c5882');
      // Dramatic central architectural canyon notch at lower half of each tower
      poly([
        [cx - 9, 385], [cx - 4, 276], [cx + 4, 276], [cx + 9, 385]
      ], '#121c2e', ink);
      // Crisp structural glass fins
      line(cx - 18, 138, cx - 34, 385, '#9cb5d1', 1);
      line(cx + 18, 138, cx + 34, 385, '#152338', 1);
      line(cx, 138, cx, 274, '#3de0c8', 1);
      // Warm amber hotel room ribbons & cyan atrium windows
      for (let wy = 148; wy <= 354; wy += 9) {
        const u = (wy - 138) / (385 - 138);
        const halfW = round(16 + u * 15);
        for (let wx = cx - halfW + 2; wx <= cx + halfW - 6; wx += 6) {
          if (wy > 274 && Math.abs(wx - cx) < 8) continue;
          const k = hash(wx + t * 19, wy);
          if (k > 0.24) {
            rect(wx, wy, 4, 5, k > 0.65 ? '#ffe38f' : (k > 0.4 ? '#ffbe66' : '#52ebdc'));
          } else {
            rect(wx, wy, 4, 5, '#16253d');
          }
        }
      }
    }

    // Legendary Sands SkyPark cantilevered boat-shaped deck crowning all 3 towers (x=468..838, y=104..140)
    poly([
      [468, 114], [526, 108], [826, 108], [838, 120],
      [822, 138], [522, 138], [474, 126]
    ], '#eef2f5', ink);
    // Shaded steel hull underside
    poly([
      [474, 126], [522, 138], [822, 138], [834, 126], [518, 126]
    ], '#6e839e');
    // Glowing turquoise Infinity Pool waterline stripe running across the SkyPark!
    rect(508, 112, 312, 4, '#3de0c8');
    rect(516, 113, 296, 2, '#b8fff6');
    // Warm golden sky-bar & observation deck lights along bow & parapet
    for (let x = 478; x <= 824; x += 10) {
      rect(x, 121, 5, 3, x < 532 ? '#ffe594' : '#ffcf78');
    }
    // Tiny silhouetted tropical rooftop palms crowning the SkyPark!
    for (let px = 540; px <= 796; px += 28) {
      rect(px, 99, 2, 10, '#101624');
      rect(px - 5, 96, 12, 3, '#1b4f3d');
      rect(px - 3, 94, 8, 2, '#44a377');
    }

    // Illuminated Marina Bay Sands podium base grounded neatly behind the botanical park
    frame(492, 362, 336, 26, '#263854');
    rect(494, 364, 332, 3, '#eef2f5');
    rect(494, 368, 332, 2, '#3de0c8');
    for (let wx = 504; wx <= 812; wx += 18) {
      rect(wx, 373, 10, 10, wx % 36 === 0 ? '#ffe38f' : '#45e6d0');
    }
  }

  function rightBayfrontCove(g) {
    const { ctx, rect, frame, poly, oval, line, sign, ink } = g;

    // 1) ArtScience Museum iconic 10-petal white lotus (x=890..1040, y=285..380)
    const lcx = 965;
    const baseY = 380;
    // Tranquil reflecting lotus lily basin
    rect(890, 366, 150, 16, '#143d59');
    rect(890, 366, 150, 2, '#3de0c8');
    for (let x = 900; x <= 1030; x += 16) {
      oval(x, 374 + (x % 3), 4, 2, '#297558');
      if (x % 32 === 4) rect(x - 1, 372, 2, 2, '#ff85c9');
    }
    // Recessed dark glass waist
    poly([[lcx - 28, baseY - 2], [lcx - 36, 362], [lcx + 36, 362], [lcx + 28, baseY - 2]], '#1c2f47', ink);
    rect(lcx - 20, 366, 40, 8, '#3de0c8');
    // Ten asymmetric galleries turn outwards from a common rounded bowl.
    // Each course runs between two curved edges. A dark return beneath
    // the skylight separates neighbouring galleries at thumbnail size.
    function gallery(dx, top, width, tilt, rear) {
      const height = 361 - top;
      const root = lcx + round(dx * 0.21);
      const colors = rear
        ? ['#c0d2e4','#91a5c5','#7589aa','#586483']
        : ['#fffef5','#edf0f7','#c7d1e5','#8b96b8'];
      for (let y = 0; y <= height; y++) {
        const v = y / height;
        const bend = Math.sqrt(1 - v * v);
        const center = root + (lcx + dx - root) * bend;
        const half = width * (0.38 + 0.24 * v) * (1 - v ** 5 * 0.45);
        const x0 = round(center - half), x1 = round(center + half);
        for (let x = x0; x <= x1; x++) {
          const u = (x-x0) / (x1-x0);
          const py = top + y + round(tilt * (u-0.5) * (1-v));
          const tone = v * v * 2.8 + u * 0.95;
          let color = colors[Math.min(3, Math.floor(tone + 0.27))];
          if (y === 0 || x === x1) color = '#3b4262';
          else if (y < 4) color = rear ? '#8099be' : '#9ae6fa';
          else if (x === x0 || y === 4) color = '#fffef7';
          rect(x, py, 1, 2, color);
        }
      }
    }
    for (const [x,y,w,a] of [[-39,289,30,-8],[-11,264,33,-3],[22,249,35,5],[51,269,34,8]]) {
      gallery(x,y,w,a,true);
    }
    oval(lcx,333,58,29,'#838eb2');
    for (const [x,y,w,a] of [[-73,288,31,-10],[75,281,30,9],[-52,303,44,-5],
      [53,297,44,6],[22,278,49,5],[-17,286,51,-3]]) {
      gallery(x,y,w,a,false);
    }
    // Suspended lobby glazing, flared supports and reflected entrance lights.
    for (let x = 938; x <= 992; x += 6) {
      line(x,360,x + round((x-lcx)*0.26),374,'#7de1e2');
    }
    rect(918,375,95,3,'#a9d5eb');
    rect(927,378,76,2,'#61799c');
    sign(lcx, 366, 'ARTSCIENCE', '#101624', '#eef2f5', 1);

    // 2) Far-Right Singapore Flyer Terminal & Angled Steel A-Frame Struts (cx=1140, cy=215, r=76 in effects.js!)
    const fcx = 1140;
    const fcy = 215;
    frame(1078, 312, 194, 70, '#243754');
    rect(1080, 314, 190, 4, '#eef2f5');
    rect(1080, 319, 190, 2, '#e856a8');
    for (let wx = 1090; wx <= 1256; wx += 16) {
      rect(wx, 326, 10, 26, '#182942');
      rect(wx + 1, 328, 8, 12, wx % 32 === 10 ? '#ffe38f' : '#52ebdc');
    }
    // Giant angled steel A-frame support legs rising cleanly to hub (1140, 215)
    line(1100, 314, fcx - 2, fcy, ink, 6);
    line(1101, 314, fcx - 1, fcy, '#cfd9e3', 3);
    line(1180, 314, fcx + 2, fcy, ink, 6);
    line(1179, 314, fcx + 1, fcy, '#cfd9e3', 3);
    line(1114, 280, 1166, 280, '#8da2ba', 2);
    sign(fcx, 366, 'FLYER', '#101624', '#ff85c9', 1);

    // 3) Glimmering Diagonal Crescent Cove of Marina Bay ONLY in right-midground (x=835..1280, y=380..512)!
    const covePoly = [
      [835, 380], [1280, 380], [1280, 514], [1155, 510],
      [1040, 498], [948, 478], [888, 448], [852, 416]
    ];
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(covePoly[0][0], covePoly[0][1]);
    for (let i = 1; i < covePoly.length; i++) ctx.lineTo(covePoly[i][0], covePoly[i][1]);
    ctx.closePath();
    ctx.clip();

    const waterBands = [
      '#0d253d', '#10314c', '#143e5c', '#174b69',
      '#154461', '#113752', '#0e2a42', '#0a1e30'
    ];
    for (let y = 380; y <= 514; y++) {
      const idx = Math.min(waterBands.length - 1, Math.floor((y - 380) / 17));
      rect(835, y, 445, 1, waterBands[idx]);
      if (idx > 0 && (y - 380) % 17 < 4) {
        for (let x = 835; x < 1280; x += 20) {
          if (hash(x, y) < 0.45) rect(x, y, 12, 1, waterBands[idx - 1]);
        }
      }
    }
    // Fine twilight cove water ripples
    for (let i = 0; i < 620; i++) {
      const rx = 840 + round(hash(i, 71) * 436);
      const ry = 384 + round(hash(i, 23) * 124);
      ctx.globalAlpha = i % 3 ? 0.24 : 0.14;
      rect(rx, ry, 4 + (i % 14), 1, i % 2 ? '#2c7a96' : '#081524');
    }
    // Vibrant ArtScience white-cyan & Flyer violet-gold neon reflections strictly inside the right cove
    for (let i = 0; i < 84; i++) {
      const ry = 386 + round(hash(i, 31) * 114);
      ctx.globalAlpha = 0.34;
      rect(962 + round((hash(i, 19) - 0.5) * 116), ry, 6 + (i % 12), 2, i % 2 ? '#d9f0fa' : '#3de0c8');
      ctx.globalAlpha = 0.34;
      rect(1144 + round((hash(i, 41) - 0.5) * 124), ry, 6 + (i % 12), 2, i % 2 ? '#c47dff' : '#ffe08a');
    }
    ctx.globalAlpha = 1;
    line(835, 381, 1280, 381, '#f28c74');
    ctx.restore();

    // Organic curved stone shoreline embankment hugging the diagonal crescent cove
    const shorePts = [
      [835, 382], [852, 416], [888, 448], [948, 478],
      [1040, 498], [1155, 510], [1280, 514]
    ];
    for (let i = 0; i < shorePts.length - 1; i++) {
      const [x0, y0] = shorePts[i];
      const [x1, y1] = shorePts[i + 1];
      line(x0, y0 + 2, x1, y1 + 2, '#101624', 5);
      line(x0, y0, x1, y1, '#7e8fa3', 3);
      line(x0, y0 - 1, x1, y1 - 1, '#3de0c8', 1);
    }

    // 4) Curved Granite Merlion Promontory & Sculpted White Merlion Statue at (980, 455)!
    // Promontory jutting gracefully into the crescent cove
    oval(980, 472, 34, 15, ink);
    oval(980, 471, 32, 13, '#5c6e85');
    oval(980, 468, 29, 10, '#c9d3de');
    oval(980, 466, 24, 7, '#eef2f5');
    // Glowing cyan architectural cove accent ring around promontory base
    line(952, 472, 1008, 472, '#3de0c8', 2);

    // Sculpted gleaming white Merlion Statue perched at (980, 455) facing right!
    // Open fountain mouth sits at (998, 422), synced with the LIVE sparkling water arc in effects.js!
    const mcx = 980;
    frame(mcx - 16, 450, 34, 16, '#c9d3de');
    rect(mcx - 14, 452, 30, 3, '#eef2f5');
    rect(mcx - 14, 457, 30, 3, '#3de0c8');
    rect(mcx - 12, 461, 26, 3, '#7e8fa3');
    // Curved scaly fish tail sweeping up into lion chest
    poly([
      [mcx - 11, 450], [mcx - 14, 438], [mcx - 9, 419], [mcx + 7, 416],
      [mcx + 14, 429], [mcx + 10, 443], [mcx + 15, 450]
    ], '#eef2f5', ink);
    poly([[mcx - 9, 449], [mcx - 11, 438], [mcx - 7, 424], [mcx - 1, 449]], '#b8c7d9');
    rect(mcx - 5, 434, 12, 2, '#9fb0c4');
    rect(mcx - 3, 440, 12, 2, '#9fb0c4');
    rect(mcx - 5, 445, 14, 2, '#9fb0c4');
    // Proud Lion Head & radiating mane facing right into Marina Bay cove
    oval(mcx + 2, 416, 12, 12, ink);
    oval(mcx + 2, 416, 11, 11, '#eef2f5');
    poly([[mcx - 10, 409], [mcx - 14, 416], [mcx - 10, 423], [mcx - 3, 420], [mcx - 3, 411]], '#cfd9e3', ink);
    rect(mcx + 7, 411, 3, 3, '#101624');
    poly([[mcx + 9, 415], [mcx + 19, 418], [mcx + 18, 425], [mcx + 8, 424]], '#eef2f5', ink);
    rect(mcx + 15, 420, 4, 3, '#3de0c8');
  }

  function drawTeakPlanks(g, x0, y0, w, h) {
    const { rect } = g;
    rect(x0, y0, w, h, '#69492e');
    for (let y = y0 + 1; y < y0 + h - 1; y += 6) {
      const row = ((y - y0) / 6) | 0;
      const off = (row & 1) ? 14 : 0;
      for (let x = x0 - off; x < x0 + w; x += 28) {
        const sx = Math.max(x0 + 1, x);
        const ex = Math.min(x0 + w - 1, x + 27);
        if (ex <= sx) continue;
        const k = hash(x, y);
        rect(sx, y, ex - sx, 5, k > 0.6 ? '#a87d56' : (k > 0.28 ? '#946c48' : '#825d3d'));
        rect(sx, y, ex - sx, 1, '#c99e75');
      }
    }
  }

  function drawGraniteTerrace(g, x0, y0, w, h) {
    const { rect } = g;
    rect(x0, y0, w, h, '#48586e');
    for (let y = y0 + 1; y < y0 + h - 1; y += 11) {
      const row = ((y - y0) / 11) | 0;
      const off = (row & 1) ? 12 : 0;
      for (let x = x0 - off; x < x0 + w; x += 24) {
        const sx = Math.max(x0 + 1, x);
        const ex = Math.min(x0 + w - 1, x + 23);
        if (ex <= sx) continue;
        const k = hash(x + 3, y + 7);
        rect(sx, y, ex - sx, 10, k > 0.6 ? '#99abc0' : (k > 0.25 ? '#8698ad' : '#74879c'));
        rect(sx, y, ex - sx, 1, '#c5d3e0');
      }
    }
  }

  function botanicalParkGrounds(g) {
    const { rect, poly, line, cluster, p, ink } = g;

    // 1) Lush terraced emerald tropical botanical park lawn across the entire left & midground (x=0..960, y=386..720)
    // and curving smoothly beneath the right crescent cove shoreline (x=835..1280, y=506..720)
    poly([
      [0, 392], [838, 392], [856, 420], [892, 452], [950, 482],
      [1040, 502], [1155, 512], [1280, 514], [1280, 720], [0, 720]
    ], '#184734');
    // Subtle terraced emerald grass bands & organic botanical turf dither
    for (let y = 398; y < 720; y += 6) {
      const maxX = y < 514 ? (y < 420 ? 842 : (y < 454 ? 884 : (y < 484 ? 944 : 1140))) : 1280;
      const shade = y < 488 ? '#1e543d' : (y < 612 ? '#246348' : '#1b4f3a');
      rect(0, y, maxX, 4, shade);
      for (let x = (y % 12); x < maxX; x += 14) {
        const k = hash(x, y);
        if (k > 0.52) rect(x, y, 5, 2, k > 0.8 ? '#41966c' : '#2d7554');
        else if (k < 0.16) rect(x, y + 1, 3, 2, '#102e24');
      }
    }

    // Lush layered tropical rainforest canopy & fern beds grounding the conservatories & MBS behind the upper boardwalk (y=386..492)
    for (let x = 14; x <= 840; x += 43) {
      const jitter = round((hash(x, 19) - 0.5) * 14);
      cluster(x, 424 + jitter, 18 + (x % 13), p.leaves, x + 3);
      if (hash(x, 43) > 0.55) {
        cluster(x + 8, 454 + (x % 7), 16, p.leaves, x + 17);
      }
    }
    // Lower lush garden verge just north of the upper boardwalk (y=462..492) with glowing orchid accents
    for (let x = 22; x <= 832; x += 42) {
      cluster(x, 474 + (x % 5), 14, p.leaves, x + 29);
      if (hash(x, 77) > 0.45) {
        cluster(x + 6, 478, 7, p.flowers, x + 41);
      }
    }
    // Lush tropical bank hugging the diagonal cove shoreline between park & water (x=838..946, y=418..514)
    const coveBanks = [[854, 444, 18], [878, 468, 17], [912, 488, 16], [858, 496, 15]];
    for (let i = 0; i < coveBanks.length; i++) {
      cluster(coveBanks[i][0], coveBanks[i][1], coveBanks[i][2], p.leaves, 90 + i * 11);
      cluster(coveBanks[i][0] + 4, coveBanks[i][1] + 2, 7, p.flowers, 130 + i * 7);
    }

    // 2) Organic Warm-Teak Timber Boardwalks & Light-Granite Garden Paths matching walkableZones!
    // Left Satay by the Bay Hawker Lawn (light granite garden courtyard, x=14..174, y=526..618)
    drawGraniteTerrace(g, 14, 526, 160, 92);
    rect(14, 526, 160, 2, '#d4e0eb');
    rect(172, 526, 3, 92, '#c5d3e0');

    // Central Supertree Amphitheater Boardwalk (wide organic warm-teak timber deck, x=400..632, y=526..618)
    rect(398, 526, 236, 92, '#c5d3e0');
    drawTeakPlanks(g, 402, 526, 228, 92);
    // Subtle geometric timber-and-cyan amphitheater accent strips (NO circular medallion!)
    for (let y = 540; y <= 602; y += 20) {
      rect(406, y, 220, 1, '#5e4028');
    }
    rect(403, 528, 3, 88, '#3de0c8');
    rect(626, 528, 3, 88, '#3de0c8');

    // Upper Supertree Garden Walk (warm-teak elevated boardwalk passing right beneath the 3 colossal Supertrees!)
    rect(14, 490, 828, 46, '#23324a');
    rect(14, 490, 828, 2, '#d4e0eb');
    drawTeakPlanks(g, 16, 492, 824, 42);
    rect(16, 534, 824, 2, '#c5d3e0');
    // Soft glowing cyan architectural boardwalk edge dots along upper walk
    for (let x = 28; x < 832; x += 36) {
      rect(x, 493, 8, 2, '#3de0c8');
      rect(x + 16, 531, 8, 2, '#3de0c8');
    }

    // Right Merlion Cove & Flyer Terrace (curved bayfront light-granite terrace, x=848..1268, y=514..710)
    drawGraniteTerrace(g, 848, 514, 420, 196);
    rect(848, 514, 420, 3, '#eef2f5');
    rect(848, 517, 420, 2, '#3de0c8');
    // Warm teak viewing inset strip overlooking the Merlion cove & Flyer
    drawTeakPlanks(g, 864, 522, 388, 24);
    rect(864, 546, 388, 2, '#c5d3e0');

    // Sweeping Lower Botanical Promenade (x=14..1268, y=610..710) connecting the whole park!
    drawGraniteTerrace(g, 14, 610, 1254, 100);
    rect(14, 610, 1254, 2, '#d9e5f0');
    // Continuous warm-teak garden promenade ribbon running through the center of the lower walk
    rect(16, 624, 1248, 42, '#4a3320');
    drawTeakPlanks(g, 16, 626, 1248, 38);
    rect(16, 624, 1248, 2, '#c5d3e0');
    rect(16, 664, 1248, 2, '#c5d3e0');
    // Subtle glowing cyan & orchid-pink garden path uplight accents
    for (let x = 32; x < 1250; x += 56) {
      rect(x, 627, 10, 2, (x % 112 === 32) ? '#3de0c8' : '#ff85c9');
      rect(x + 24, 661, 10, 2, (x % 112 === 32) ? '#ff85c9' : '#3de0c8');
    }
    // Clean timber-to-granite threshold trim where upper & central boardwalks meet lower promenade
    line(402, 610, 630, 610, '#c99e75', 2);
    line(16, 708, 1264, 708, ink, 2);
  }

  function drawLotusPond(g, cx, cy, rx, ry, seed) {
    const { ctx, rect, oval, cluster, p, ink } = g;
    // Soft mossy garden basin recessed cleanly into emerald turf
    oval(cx, cy, rx + 8, ry + 5, '#123628');
    oval(cx, cy, rx + 4, ry + 3, '#2d4554');
    // Deep sapphire-emerald tropical pond water with multi-lobed organic contour
    oval(cx, cy, rx, ry, ink);
    oval(cx, cy, rx - 2, ry - 2, '#0d3145');
    oval(cx - round(rx * 0.22), cy - 2, round(rx * 0.68), round(ry * 0.78), '#13465e');
    oval(cx + round(rx * 0.24), cy + 2, round(rx * 0.62), round(ry * 0.72), '#16526b');
    // Subtle luminous bioluminescent cyan underwater rim
    ctx.globalAlpha = 0.42;
    oval(cx, cy, rx - 5, ry - 5, '#3de0c8');
    ctx.globalAlpha = 1;
    oval(cx, cy + 1, rx - 9, ry - 8, '#103b52');
    oval(cx + 6, cy - 2, round(rx * 0.54), round(ry * 0.56), '#175069');

    // Pond surface reflection glints (orchid-magenta & cyan from overhead Supertrees!)
    for (let i = 0; i < 24; i++) {
      const px = cx + round((hash(i + seed, 11) - 0.5) * rx * 1.45);
      const py = cy + round((hash(i + seed, 29) - 0.5) * ry * 1.35);
      ctx.globalAlpha = 0.32;
      rect(px, py, 5 + (i % 7), 1, i % 2 ? '#3de0c8' : '#ff85c9');
    }
    ctx.globalAlpha = 1;

    // Natural mossy granite river boulders & emerald ferns framing the curved pond shore
    const rocks = [
      [-0.92, -0.45, 9, 5], [-0.72, -0.82, 8, 4], [0.78, -0.78, 9, 5], [0.94, -0.32, 8, 5],
      [-0.86, 0.58, 9, 5], [-0.46, 0.88, 8, 4], [0.54, 0.86, 9, 5], [0.88, 0.54, 8, 5]
    ];
    for (let i = 0; i < rocks.length; i++) {
      const bx = cx + round(rocks[i][0] * rx);
      const by = cy + round(rocks[i][1] * ry);
      oval(bx, by, rocks[i][2], rocks[i][3], ink);
      oval(bx, by - 1, rocks[i][2] - 1, rocks[i][3] - 1, i % 2 ? '#607387' : '#788b9e');
      rect(bx - 3, by - rocks[i][3] + 1, 5, 1, '#c9d6e3');
      if (i % 2 === 0) cluster(bx + (i < 4 ? -4 : 4), by + 1, 6, p.leaves, seed + i * 9);
    }

    // Floating emerald lily pads & sacred pink/orchid lotus blossoms!
    const pads = [
      [-0.52, -0.22, 9, 4, true], [-0.34, 0.28, 10, 4, false], [-0.08, -0.42, 8, 3, true],
      [0.24, 0.34, 10, 4, true], [0.48, -0.18, 9, 4, false], [0.62, 0.14, 8, 3, true]
    ];
    for (let i = 0; i < pads.length; i++) {
      const lx = cx + round(pads[i][0] * rx);
      const ly = cy + round(pads[i][1] * ry);
      oval(lx, ly + 1, pads[i][2], pads[i][3], '#0a222e');
      oval(lx, ly, pads[i][2], pads[i][3], '#1b5e43');
      oval(lx - 1, ly - 1, pads[i][2] - 2, pads[i][3] - 1, '#338c62');
      // Characteristic V-notch in lily pad
      rect(lx + pads[i][2] - 3, ly, 3, 1, '#103b52');
      if (pads[i][4]) {
        // Glowing pink-and-gold sacred lotus flower perched on the pad
        rect(lx - 3, ly - 4, 7, 3, '#e856a8');
        rect(lx - 2, ly - 5, 5, 2, '#ff94cf');
        rect(lx - 1, ly - 5, 3, 1, '#ffe594');
      }
    }
  }

  function lotusAndKoiPonds(g) {
    // Left Tropical Lotus & Koi Pond (x=180..390, y=538..604) inside Island 1

    // Center-Right Tropical Lotus & Koi Pond (x=640..840, y=536..598) inside Island 2
    drawLotusPond(g, 740, 568, 94, 28, 53);
  }

  function drawColossalSupertree(g, cx, topY, baseY, canopyW, trunkW, seed) {
    const { rect, poly, oval, line, cluster, p, ink } = g;

    // 1) Raised granite & orchid vertical-garden root planter sitting cleanly on the park floor (y=476..495)
    oval(cx, baseY - 2, trunkW + 18, 10, ink);
    oval(cx, baseY - 4, trunkW + 16, 8, '#364963');
    oval(cx, baseY - 6, trunkW + 14, 6, '#7e8fa3');
    rect(cx - trunkW - 10, baseY - 5, (trunkW + 10) * 2, 2, '#3de0c8');

    // 2) Colossal waisted vertical-garden trunk rising straight from y=492 up into the flared trumpet canopy!
    const neckY = topY + 48;
    const midY = round((neckY + baseY) * 0.52);
    const waistW = round(trunkW * 0.58);
    poly([
      [cx - trunkW - 4, baseY - 5],
      [cx - waistW - 2, midY],
      [cx - waistW, neckY],
      [cx + waistW, neckY],
      [cx + waistW + 2, midY],
      [cx + trunkW + 4, baseY - 5]
    ], '#174033', ink);
    // Shaded eastern vertical-garden face & highlighted western lush fern face
    poly([
      [cx - trunkW - 2, baseY - 5],
      [cx - waistW, midY],
      [cx - waistW + 1, neckY],
      [cx - 2, neckY],
      [cx - 3, baseY - 5]
    ], '#24634a');

    // Dense climbing tropical ferns, bromeliads & orchids carpeting the towering concrete trunk!
    for (let y = neckY + 8; y < baseY - 12; y += 13) {
      const u = (y - neckY) / (baseY - neckY);
      const halfW = round(waistW + u * (trunkW - waistW + 2));
      for (let side = -1; side <= 1; side++) {
        const fx = cx + round(side * (halfW - 4));
        const r = 6 + ((y + seed) % 4);
        cluster(fx, y, r, p.leaves, y + seed + side * 7);
        if (hash(y, seed + side) > 0.52) {
          rect(fx - 2, y - 1, 4, 2, (y % 26 === 0) ? '#ff85c9' : '#3de0c8');
        }
      }
    }

    // Dramatic criss-crossing bioluminescent steel lattice ribs spiraling up the colossal trunk
    for (let y = neckY + 4; y < baseY - 16; y += 20) {
      const u1 = (y - neckY) / (baseY - neckY);
      const u2 = Math.min(1, (y + 20 - neckY) / (baseY - neckY));
      const w1 = round(waistW + u1 * (trunkW - waistW + 2));
      const w2 = round(waistW + u2 * (trunkW - waistW + 2));
      line(cx - w1 + 1, y, cx + w2 - 1, y + 20, '#e856a8', 1);
      line(cx + w1 - 1, y, cx - w2 + 1, y + 20, '#3de0c8', 1);
    }

    // 3) Massive Flared Futuristic Supertree Steel Trumpet Canopy Dish!
    poly([
      [cx - canopyW, topY + 2],
      [cx - round(canopyW * 0.65), topY - 4],
      [cx + round(canopyW * 0.65), topY - 4],
      [cx + canopyW, topY + 2],
      [cx + round(canopyW * 0.72), topY + 26],
      [cx + round(waistW * 1.15), neckY + 4],
      [cx - round(waistW * 1.15), neckY + 4],
      [cx - round(canopyW * 0.72), topY + 26]
    ], '#241b45', ink);

    // Rich glowing neon orchid-magenta & cyan under-vault interior
    poly([
      [cx - canopyW + 6, topY + 4],
      [cx + canopyW - 6, topY + 4],
      [cx + round(canopyW * 0.58), topY + 24],
      [cx + waistW, neckY + 2],
      [cx - waistW, neckY + 2],
      [cx - round(canopyW * 0.58), topY + 24]
    ], '#352259');

    // 11 dramatic curved structural ribs radiating up and out from the trunk throat to the flared crown!
    for (let i = -5; i <= 5; i++) {
      const f = i / 5;
      const topX = cx + round(f * (canopyW - 2));
      const topRibY = topY + round(f * f * 5) - 2;
      const midX = cx + round(f * canopyW * 0.58);
      const midRibY = topY + 24;
      const botX = cx + round(f * waistW * 0.9);
      const col = (i % 2 === 0) ? '#ff70bf' : '#3de0c8';
      line(botX, neckY + 2, midX, midRibY, col, 2);
      line(midX, midRibY, topX, topRibY, col, 2);
      // Crisp glowing crown finial tips
      rect(topX - 1, topRibY - 3, 3, 4, i % 2 === 0 ? '#ffd1eb' : '#aefcf2');
    }

    // Concentric luminous neon ring bands crowning the giant canopy
    rect(cx - canopyW + 4, topY + 2, canopyW * 2 - 8, 4, '#ff7ac6');
    rect(cx - round(canopyW * 0.82), topY + 9, round(canopyW * 1.64), 3, '#3de0c8');
    rect(cx - round(canopyW * 0.55), topY + 18, round(canopyW * 1.1), 3, '#e856a8');
    rect(cx - round(canopyW * 0.35), topY + 29, round(canopyW * 0.7), 2, '#9cfcf0');

    // Draped glowing bioluminescent neon orchid & cyan vines cascading down from the canopy rim!
    for (let i = -4; i <= 4; i++) {
      if (i === 0) continue;
      const vx = cx + round(i * (canopyW * 0.19));
      const vLen = 14 + Math.floor(hash(cx + i, seed) * 26);
      const vy = topY + 14 + Math.abs(i) * 2;
      line(vx, vy, vx + (i > 0 ? 2 : -2), vy + vLen, '#1b4f3d', 2);
      for (let d = 3; d < vLen; d += 5) {
        rect(vx, vy + d, 2, 2, ((d + i) & 1) ? '#ff85c9' : '#3de0c8');
      }
    }

    // Lush emerald ferns & orchid blooms hugging the base planter right at park level
    for (let k = -2; k <= 2; k++) {
      cluster(cx + k * round(trunkW * 0.65), baseY - 8, 9, p.leaves, seed + k * 13);
      if (k % 2 !== 0) cluster(cx + k * round(trunkW * 0.55), baseY - 10, 5, p.flowers, seed + k * 5);
    }
  }

  function colossalSupertreesAndSkyway(g) {
    const { rect, line, ink } = g;

    // 1) Draw the 3 COLOSSAL Glowing Gardens by the Bay Supertrees planted straight in the park (baseY=495)!
    drawColossalSupertree(g, 190, 200, 495, 68, 19, 11);
    drawColossalSupertree(g, 680, 188, 495, 74, 21, 37);
    drawColossalSupertree(g, 415, 156, 495, 86, 24, 23);

    // 2) Curving Glowing OCBC Skyway Overhead Pedestrian Bridge suspended between all 3 giant Supertrees!
    // Suspension cables dropping from the 3 giant Supertree canopies down to the curved Skyway deck
    const cables = [
      [212, 238, 244], [244, 218, 286], [356, 192, 330], [384, 206, 372],
      [446, 206, 464], [476, 192, 512], [622, 214, 588], [654, 230, 636]
    ];
    for (let i = 0; i < cables.length; i++) {
      const [ax, ay, bx] = cables[i];
      line(ax, ay, bx, round(skywayY(bx)), '#7e9cb8', 1);
    }

    // Smooth curved catenary steel girder, warm lit walkway deck & electric-cyan glass handrail
    for (let x = 190; x <= 680; x += 2) {
      const sy = round(skywayY(x));
      // Dark outline & under-deck structural steel arch
      rect(x, sy - 11, 3, 25, ink);
      // Transparent dark twilight safety railing glass
      rect(x, sy - 10, 2, 5, '#2a4a6e');
      // Glowing cyan top handrail LED tube
      rect(x, sy - 11, 2, 2, '#3de0c8');
      // Warm amber illuminated Skyway pedestrian walkway deck
      rect(x, sy-5, 2, 12, '#b08167');
      rect(x, sy-4, 2, 1, '#ffcd8d');
      rect(x, sy+6, 2, 1, '#ffe38f');
      // Sleek brushed-steel underside hull with orchid-pink uplight accents
      rect(x, sy + 8, 2, 4, '#364d6e');
      if (x % 14 === 0) {
        rect(x, sy - 10, 1, 6, '#eef2f5');
        rect(x, sy + 10, 4, 2, '#ff85c9');
      }
    }
  }

  function promenadeDetails(g) {
    const { rect, frame, line, cluster, sign, p, ink } = g;

    // Sleek curved stainless-steel & glass balustrade ONLY along the right crescent cove terrace edge (x=852..1268)
    for (let x = 852; x <= 1266; x += 2) {
      const u = (x - 852) / (1266 - 852);
      const ry = round(504 + Math.sin(u * Math.PI * 0.5) * 10);
      rect(x, ry + 3, 2, 9, '#223854');
      rect(x, ry + 4, 2, 2, '#4f7a9e');
      rect(x, ry, 2, 3, ink);
      rect(x, ry, 2, 1, '#eef2f5');
      if ((x - 852) % 34 === 0) {
        frame(x, ry - 2, 5, 16, '#c9d3de');
        rect(x + 1, ry - 1, 3, 2, '#3de0c8');
      }
    }

    // Sleek warm-teak viewing overlook handrail at the eastern tip of the upper garden walk (x=838..844, y=492..534)
    rect(839, 492, 4, 42, ink);
    rect(840, 493, 2, 40, '#c99e75');
    line(840, 493, 840, 533, '#3de0c8', 1);

    sign(980, 476, 'MERLION COVE', '#101624', '#3de0c8', 1);
    sign(415, 472, 'SUPERTREE GROVE', '#101624', '#ff85c9', 1);

    // Lush orchid-magenta bougainvillea & emerald tropical ferns tucking naturally along the bottom edge
    for (const fx of [18, 256, 512, 764, 1020, 1260]) {
      for (let j = -2; j <= 2; j++) {
        cluster(fx + j * 10, 714 + (j & 1) * 2, 9, p.leaves, fx + j);
        cluster(fx + j * 8, 715, 5, p.flowers, fx + j + 5);
      }
    }
  }

  function orchidBalconies(g){
    const {ctx,rect,oval,cluster,p,shadow,frame,line,ink}=g;
    const c=PC.Worlds.singapore.config;
    const fern=['#0d2933','#17463f','#1b6d55','#47a06d','#8cd276'];
    const blooms=['#29213d','#653469','#c14096','#ed85ca','#ffc4d4'];
    function palm(x,y,h,seed){
      shadow(x+5,y,h*.27,4);
      const lean=(seed%3-1)*12;
      line(x-2,y,x+lean-2,y-h,'#221934',6);
      line(x,y,x+lean,y-h,'#916455',3);
      for(let j=0;j<h;j+=6)rect(x-2+lean*j/h,y-j,5,2,'#55333f');
      for(let b=0;b<11;b++){
        const span=(b%2?1:-1)*(.12+.36*hash(seed,b))*h;
        const rise=(.01+.26*hash(b,seed))*h;
        for(let k=0;k<17;k++){
          const u=k/16;
          const X=round(x+lean+span*u),Y=round(y-h-4*u*(1-u)*rise+u*(b%3)*5);
          line(X,Y,X+span/11,Y+3+8*Math.sin(u*Math.PI),fern[b%3+1],2);
          rect(X,Y,3,1,fern[b%3+2]);
        }
      }
    }
    for(const [x,y,h] of [[115,458,72],[362,473,94],[468,484,61],[540,462,88],[622,462,65],[816,480,84],[902,497,75],[1246,678,80],[19,614,68]])palm(x,y,h,x+1);
    for(const [x,y,w] of [[229,600,45],[342,568,47],[375,603,22],[640,575,13],[825,591,18],[904,602,32],[1147,695,35]]){
      oval(x,y,w,13,'#142938');
      oval(x,y-4,w,13,'#729596');
      oval(x,y-6,w-2,12,'#283044');
      for(let j=-w+10;j<w;j+=10){
        cluster(x+j,y-9,12,fern,x+j);
        cluster(x+j,y-13,8,blooms,j+x);
      }
    }
    // Pier footings beneath both canopy approaches.
    for(const [x,y] of [[325,384],[265,340],[235,466],[757,322],[793,358]]){
      const low=462+round(Math.sin(x)*17);
      if(low<=y)continue;
      frame(x-4,y,9,low-y,'#504362');
      rect(x-2,y,2,low-y,'#b8bcd4');
      line(x,y+39,x-17,y,'#ac8c97',2);
      line(x,y+39,x+17,y,'#654c63',2);
      cluster(x,low,15,fern,x);
    }
    for(const approach of [c.orchids,c.bayLink]) {
      PC.Craft.path(ctx,approach,35,'wood');
      for(let j=0;j<approach.length-1;j++){
        const [x,y]=approach[j],[X,Y]=approach[j+1];
        const dx=X-x,dy=Y-y,len=Math.hypot(dx,dy);
        if(x===236||Y===509)continue;
        const n=Math.ceil(len/14);
        for(const s of [-16,16]){
          const ax=x+s*dy/len,ay=y-s*dx/len;
          line(ax,ay-8,ax+dx,ay+dy-8,ink,3);
          line(ax,ay-9,ax+dx,ay+dy-9,'#ffcb72',1);
          for(let i=0;i<n;i++) {
            const u=i/n;
            frame(ax+dx*u-1,ay+dy*u-10,4,12,'#7d6570');
            rect(ax+dx*u,ay+dy*u-10,2,3,'#66fecf');
          }
        }
      }
    }
    for(const [x,y] of [[190,298],[415,286],[680,294],[330,397],[790,372]]){
      oval(x,y+5,27,12,'#18243b');
      oval(x,y+2,27,12,'#36bdba');
      oval(x,y,27,12,'#554560');
      oval(x,y,24,10,'#c99770');
      rect(x-15,y,30,1,'#ffcf97');
    }
    for(const x of [190,415,680]){
      const y=round(skywayY(x));
      for(let j=-2;j<3;j++){
        const X=x+j*8,Y=y-round(Math.sqrt(400-(j*8)**2)*.5);
        rect(X,Y-8,2,8,'#423446');
        rect(X-1,Y-9,4,3,j%2?'#ff6fcd':'#4afaea');
        rect(X,Y+13,2,3,'#ffffbd');
      }
    }
    for(let j=0;j<26;j++){
      const x=1085+j*7;
      rect(x,348,5,21,'#0c1934');
      rect(x+1,349,3,10,j%3?'#517686':'#fba387');
    }
    for(const x of [483,714,877,991,1142,1260]){
      if(x>850) palm(x,712,60+x%45,x+9);
      else cluster(x,703,19,fern,x);
    }
    // Set a wide crossing flush with the teak deck.
    drawTeakPlanks(g,831,515,34,16);
  }

  function waterfront(g){
    const {rect,oval,line,frame,cluster,ink,p}=g;
    for(let j=0;j<36;j++){
      const x=798+j*14,y=261+round(hash(j,23)*44);
      const h=1260<x?315-y:377-y;
      frame(x,y,17,h,'#1a2442');
      rect(x+2,y-6,12,6,'#31405c');
      for(let u=0;u<2;u++)for(let v=6;v<h-3;v+=8){
        const r=hash(x+u,v);
        rect(x+3+u*7,y+v,3,4,r>.82?'#feac7c':r>.62?'#48859c':'#303756');
      }
    }
    for(let j=0;j<21;j++){
      const x=498+j*15,y=111-round(hash(j,21)*5);
      rect(x,y-5,2,11,'#77516a');
      cluster(x,y-7,7+j%4,p.leaves,x);
    }
  }

  PC.SceneComposer.defineBackdrop('singapore', (composer, cfg) => {
    const draw = ctx => PC.StreetKit.painter(ctx, cfg.palette);
    composer.pass(1, 'electric tropical twilight sky, Raffles CBD, Cloud Forest & Flower Dome conservatories, Marina Bay Sands & SkyPark, and right crescent cove with ArtScience, Flyer struts & Merlion', ctx => {
      const g = draw(ctx);
      sky(g);
      rafflesAndConservatories(g);
      marinaBaySands(g);
      waterfront(g);
      rightBayfrontCove(g);
    });
    composer.pass(2, 'lush emerald botanical park lawns, organic teak boardwalks, orchid beds, lotus pond, and 3 colossal Supertrees linked by curving OCBC Skyway', ctx => {
      const g = draw(ctx);
      botanicalParkGrounds(g);
      lotusAndKoiPonds(g);
      colossalSupertreesAndSkyway(g);
    });
    composer.pass(3, 'curved right cove balustrade, overlook rail, signage and tropical bougainvillea beds', ctx => {
      promenadeDetails(draw(ctx));
      orchidBalconies(draw(ctx));
    });
  });
})(window);
