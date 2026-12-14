/* New York City 16-bit panorama: Manhattanhenge skyline, Brooklyn Bridge & Central Park. */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const hash = PC.MathUtils.hash2D;
  const round = Math.round;

  const AUTUMN_RED = ['#6e1f1b', '#a83328', '#c94a38', '#e8764a', '#ffba66'];
  const AUTUMN_GOLD = ['#7d3d16', '#b8621d', '#e68a2e', '#f2c94c', '#fff099'];
  const PARK_GREEN = ['#1a3d29', '#295c3c', '#3a7a4a', '#6ea353', '#b8cc66'];

  function sky(g) {
    const { ctx, rect, cloud, oval } = g;
    const bands = [
      '#264c82', '#315b94', '#3d6ba5', '#4c7db3', '#6690bd',
      '#8aa6c9', '#b5a8b8', '#d6a48e', '#e8a87c', '#f5be86', '#ffd996'
    ];
    for (let i = 0; i < bands.length; i++) {
      const y = i * 22;
      rect(0, y, 1280, 23, bands[i]);
      if (i > 0) PC.DrawUtils.drawDitherSeam(ctx, 0, y - 4, 1280, 4, bands[i], 0.58);
    }
    // Warm Manhattanhenge golden horizon glow extending cleanly to the harbor waterline
    rect(0, 242, 1280, 42, '#ffd996');
    rect(0, 284, 1280, 40, '#ffe4ab');
    PC.DrawUtils.drawDitherSeam(ctx, 0, 280, 1280, 4, '#ffe4ab', 0.55);
    // Warm Manhattanhenge golden afternoon sun behind Midtown
    PC.SkyWaterKit.drawCelestialGlow(ctx, 616, 132, [
      { rx: 126, ry: 96, col: '#ffdf9e', alpha: 0.11 },
      { rx: 82, ry: 68, col: '#ffe8a8', alpha: 0.16 },
      { rx: 48, ry: 44, col: '#fff3c4', alpha: 0.26 }
    ]);
    oval(616, 132, 28, 28, '#fff8d9');
    const cloudCols = ['#b09db0', '#f0bfa0', '#fff0cf'];
    const clouds = [
      [88, 66, 98], [268, 92, 74], [430, 58, 86], [790, 74, 92],
      [982, 54, 78], [1168, 84, 102], [1248, 122, 68]
    ];
    for (let i = 0; i < clouds.length; i++) {
      cloud(clouds[i][0], clouds[i][1], clouds[i][2], cloudCols, clouds[i][0] + i * 7);
    }
  }

  function harbor(g) {
    const { rect, ctx, line } = g;
    const waterBands = [
      '#28557d', '#2d5e87', '#336892', '#3a729c', '#3f78a3',
      '#4782ad', '#508cb5', '#5a96bd'
    ];
    for (let y = 318; y <= 514; y++) {
      const idx = Math.min(waterBands.length - 1, Math.floor((y - 318) / 25));
      rect(0, y, 1280, 1, waterBands[idx]);
      if (idx > 0 && (y - 318) % 25 < 7) {
        for (let x = 0; x < 1280; x += 18) {
          if (hash(x, y) < 0.44) rect(x, y, 11, 1, waterBands[idx - 1]);
        }
      }
    }
    // Crisp horizontal harbor ripples
    for (let i = 0; i < 1900; i++) {
      const x = round(hash(i, 41) * 1280);
      const y = 322 + round(hash(i, 19) * 184);
      ctx.globalAlpha = i % 3 ? 0.24 : 0.14;
      rect(x, y, 3 + (i % 15), 1, i % 2 ? '#8ec5e0' : '#183754');
    }
    ctx.globalAlpha = 1;
    // Manhattanhenge golden sun shimmer path across East River
    for (let i = 0; i < 340; i++) {
      const u = hash(i, 73);
      const x = 608 + (hash(i, 29) - 0.5) * (54 + u * 195);
      ctx.globalAlpha = 0.58 - u * 0.44;
      rect(x, 326 + u * 172, 2 + (i % 14), 1, '#ffe39c');
    }
    ctx.globalAlpha = 1;
    line(0, 324, 1280, 324, '#e8c499');
  }

  function promenadeBase(g) {
    const { rect, frame, poly, line, p, ink, paving, medallion, shadow } = g;
    paving(514);
    // Waterfront granite seawall & coping
    rect(0, 498, 1280, 16, '#6e6a66');
    rect(0, 498, 1280, 3, p.light);
    for (let x = 0; x < 1280; x += 22) {
      rect(x, 502, 20, 9, x % 44 === 0 ? '#a8a095' : '#968f84');
      rect(x, 502, 20, 1, '#d6cfc3');
    }
    // Decorative bluestone promenade bands
    for (let j = 0; j < 2; j++) {
      rect(258, 566 + j * 94, 658, 3, '#7d7873');
      rect(258, 569 + j * 94, 658, 2, '#e3dcd0');
    }
    // Bespoke NYC Art Deco / Bethesda-style Stone Star Medallion & DUMBO Granite Frame
    {
      const mx = 644, my = 620;
      // Subtle DUMBO granite & bluestone plaza border frame with brass corner rivets
      rect(536, 574, 216, 92, '#7d7873');
      rect(539, 577, 210, 86, '#bdb4a6');
      for (let gx = 544; gx < 744; gx += 12) {
        rect(gx, 575, 8, 2, '#dfd4c3');
        rect(gx, 663, 8, 2, '#dfd4c3');
      }
      for (const [rx, ry] of [[542, 580], [742, 580], [542, 656], [742, 656]]) {
        rect(rx, ry, 4, 4, '#2b3342');
        rect(rx + 1, ry + 1, 2, 2, '#e6b84c');
      }
      // Stepped elliptical charcoal slate, limestone & brushed brass Art Deco rings
      g.oval(mx, my, 92, 38, '#2b3342');
      g.oval(mx, my, 88, 36, '#d4a23c');
      g.oval(mx, my, 85, 34, '#dfd4c3');
      g.oval(mx, my, 76, 30, '#364052');
      g.oval(mx, my, 72, 28, '#efe6d5');
      // 8-point Art Deco sunburst star in charcoal slate, warm limestone & brass
      const pt = (ang, r) => [mx + round(Math.cos(ang) * r), my + round(Math.sin(ang) * r * 0.39)];
      for (let i = 0; i < 8; i++) {
        const a = Math.PI * 2 * i / 8;
        const rTip = i % 2 === 0 ? 70 : 50;
        const tip = pt(a, rTip);
        poly([[mx, my], pt(a - Math.PI / 8, 22), tip], i % 2 === 0 ? '#2b3342' : '#525f73');
        poly([[mx, my], pt(a + Math.PI / 8, 22), tip], i % 2 === 0 ? '#d4a23c' : '#cfc2ae');
        // Brass Art Deco tick inlay on outer ring
        const tick = pt(a, 80);
        rect(tick[0] - 2, tick[1] - 1, 4, 2, '#ffe082');
      }
      // Central stepped Bethesda brass & slate medallion seal
      g.oval(mx, my, 21, 9, '#2b3342');
      g.oval(mx, my, 18, 7, '#d4a23c');
      g.oval(mx, my, 14, 5, '#364052');
      g.oval(mx, my, 8, 3, '#ffe082');
    }

    // Central Park Autumn Terrace warm sandstone flagstone zone (right)
    rect(916, 514, 364, 206, '#cbb89d');
    for (let y = 514, row = 0; y < 720; row++) {
      const h = 11 + Math.floor(row * 0.5);
      const w = h * 2;
      for (let x = 916 - ((row & 1) ? (w >> 1) : 0); x < 1280; x += w) {
        const k = hash(x, y + 31);
        rect(Math.max(916, x), y, w, h, '#99846c');
        rect(Math.max(916, x) + 1, y + 1, w - 2, h - 2, k > 0.62 ? '#dfd0b8' : '#cbb89d');
      }
      y += h;
    }
    // Stone edge border separating Promenade from Central Park Terrace
    rect(912, 514, 7, 206, '#7a7269');
    rect(913, 514, 3, 206, '#efe6d5');

    // Fallen autumn leaves scattered on Central Park Terrace
    const leafCols = ['#c94a38', '#e68a2e', '#f2c94c', '#a83328'];
    for (let i = 0; i < 160; i++) {
      const lx = 922 + round(hash(i, 51) * 350);
      const ly = 530 + round(hash(i, 53) * 184);
      rect(lx, ly, 2 + (i % 3), 2, leafCols[i % 4]);
    }

    // East River Wooden Ferry Pier jutting out from promenade (x: 608..688, y: 446..518)
    shadow(648, 480, 48, 16);
    frame(608, 444, 80, 74, '#4a352b');
    for (let i = 0; i < 11; i++) {
      const py = 446 + i * 6;
      rect(610, py, 76, 5, i % 2 ? '#9c6e4e' : '#b3825d');
      rect(610, py, 76, 1, '#dbb288');
      rect(613, py + 2, 2, 2, '#3b2b24');
      rect(681, py + 2, 2, 2, '#3b2b24');
    }
    // Pier timber pilings
    for (const px of [608, 684]) {
      for (const py of [442, 472, 502]) {
        frame(px - 3, py - 5, 9, 17, '#5c3c2e');
        rect(px - 2, py - 4, 7, 3, '#c99b72');
      }
    }
    // Shade cast by left corner brownstone
    g.ctx.globalAlpha = 0.22;
    poly([[0, 534], [248, 534], [290, 578], [0, 600]], ink);
    g.ctx.globalAlpha = 1;
    line(0, 514, 1280, 514, '#807970');
  }

  function waterTower(g, x, y) {
    const { rect, poly, line, ink } = g;
    line(x + 2, y + 10, x, y + 18, ink);
    line(x + 8, y + 10, x + 10, y + 18, ink);
    line(x + 5, y + 10, x + 5, y + 18, ink);
    rect(x + 1, y + 3, 9, 8, '#8a5d44');
    rect(x + 2, y + 4, 3, 6, '#b58062');
    rect(x + 1, y + 5, 9, 1, ink);
    rect(x + 1, y + 8, 9, 1, ink);
    poly([[x, y + 3], [x + 5, y - 1], [x + 10, y + 3]], '#59423a', ink);
  }

  function distantSkyline(g) {
    const { rect, p } = g;
    // Hazy distant Jersey / Queens / Midtown silhouette filling the horizon
    for (let x = 0; x < 1280; x += 18) {
      const inHarborGap = x >= 238 && x <= 356;
      const h = inHarborGap ? (12 + round(hash(x, 12) * 14)) : (42 + round(hash(x, 12) * 112));
      const w = 14 + (x % 13);
      const top = 326 - h;
      const col = x % 36 === 0 ? '#5b7699' : '#4a6487';
      rect(x, top, w, h, col);
      rect(x, top, 2, h, '#7894b5');
      // Subtle lit sunset windows
      for (let wy = top + 6; wy < 318; wy += 7) {
        for (let wx = x + 3; wx < x + w - 3; wx += 4) {
          if (hash(wx, wy) > 0.62) rect(wx, wy, 2, 3, '#ffd996');
        }
      }
    }
    // Distant waterfront bulkhead
    rect(0, 318, 1280, 8, '#30435c');
    rect(0, 318, 1280, 2, p.stone);
  }

  function lowerManhattan(g) {
    const { rect, frame, poly, line, p, ink } = g;
    // Supporting Financial District skyscrapers (left x: 0..248)
    const towers = [
      [4, 186, 36, 138, '#7a6f6b', '#524b4d', '#cfc2b4'],
      [38, 152, 34, 172, '#c9baa5', '#877c72', '#f2e8d5'],
      [70, 206, 36, 118, '#537396', '#324a66', '#8db3d4'],
      [166, 168, 34, 156, '#b89f86', '#786659', '#e6d3bd'],
      [198, 214, 38, 110, '#627c99', '#3a506b', '#99b8d4']
    ];
    for (let i = 0; i < towers.length; i++) {
      const [x, y, w, h, face, side, hi] = towers[i];
      frame(x, y, w, h, face);
      rect(x + w - 6, y + 1, 5, h - 2, side);
      rect(x + 1, y + 1, 3, h - 2, hi);
      for (let wy = y + 6; wy < y + h - 8; wy += 6) {
        for (let wx = x + 5; wx < x + w - 8; wx += 5) {
          rect(wx, wy, 3, 3, hash(wx, wy) > 0.55 ? '#ffe39c' : '#2b3e57');
        }
      }
      if (i === 1) {
        // 40 Wall Street copper pyramid roof
        poly([[x + 2, y], [x + 17, y - 34], [x + 32, y]], '#459e84', ink);
        poly([[x + 17, y - 34], [x + 32, y], [x + 22, y]], '#2b6b59');
        line(x + 17, y - 44, x + 17, y - 34, ink);
      }
      if (i === 3) {
        // Woolworth-style neo-Gothic setback crown
        frame(x + 6, y - 24, 22, 25, '#dfd4c3');
        poly([[x + 6, y - 24], [x + 17, y - 42], [x + 28, y - 24]], '#459e84', ink);
      }
    }

    // ICONIC LANDMARK #1: One World Trade Center (x: 112..164, spire to y: 20)
    // Main gleaming faceted blue-glass shaft
    frame(114, 86, 48, 238, '#5687b5');
    // Signature alternating chamfered triangle facets
    poly([[115, 323], [138, 87], [161, 323]], '#7cb0d9');
    poly([[115, 87], [138, 87], [115, 323]], '#3b6894');
    poly([[138, 87], [161, 87], [161, 323]], '#9ed0f0');
    // Crisp specular glass edge highlights
    line(115, 323, 138, 87, '#d4ebfc');
    line(161, 323, 138, 87, '#29496b');
    // Subtle curtain-wall mullions & glowing golden reflection bands
    for (let wy = 96; wy < 316; wy += 6) {
      rect(116, wy, 44, 1, '#31577d');
      if (wy % 18 === 0) rect(120, wy + 2, 36, 2, '#d4ebfc');
      if (wy % 24 === 6) rect(126, wy + 2, 24, 2, '#ffe6a3');
    }
    // Roof parapet & silver communication ring
    frame(118, 78, 40, 9, '#b8cde0');
    frame(128, 72, 20, 7, '#dceaf5');
    // Towering broadcast spire (up to beacon at 138, 20)
    rect(136, 22, 4, 51, '#dceaf5');
    rect(137, 22, 2, 51, '#ffffff');
    rect(133, 52, 10, 3, '#8aa6c9');
    rect(134, 38, 8, 2, '#8aa6c9');
    // Podium base
    frame(110, 296, 56, 28, '#3d5878');
    for (let px = 114; px < 162; px += 6) rect(px, 300, 3, 20, '#8ec2e6');
  }

  function statueOfLiberty(g) {
    const { rect, frame, poly, line, oval, cluster, ink } = g;
    // Liberty Island mound & foliage
    poly([[252, 326], [268, 314], [326, 314], [342, 326]], '#3a6e47', ink);
    cluster(268, 314, 8, PARK_GREEN, 13);
    cluster(324, 314, 8, PARK_GREEN, 27);
    // Star-shaped Fort Wood stone base & tiered granite pedestal
    frame(274, 304, 46, 18, '#a69a88');
    rect(276, 306, 42, 4, '#dfd4c3');
    frame(281, 284, 32, 21, '#c9bda8');
    rect(283, 286, 28, 3, '#fff6de');
    for (let px = 285; px < 310; px += 5) rect(px, 291, 2, 11, '#786e63');
    frame(286, 276, 22, 9, '#dfd4c3');

    // Lady Liberty verdigris copper statue (x: 296, y: 226..276)
    // Flowing copper-green robes
    poly([[289, 276], [292, 250], [301, 250], [305, 276]], '#459e84', ink);
    poly([[292, 252], [296, 252], [294, 275], [290, 275]], '#6ec7aa');
    poly([[298, 252], [301, 252], [304, 275], [299, 275]], '#286658');
    // Left arm holding tablet
    rect(289, 253, 5, 7, '#6ec7aa');
    rect(287, 254, 4, 6, '#347d67');
    // Head & 7-ray crown
    oval(296, 245, 4, 4, '#459e84');
    rect(294, 243, 3, 2, '#6ec7aa');
    line(291, 241, 294, 243, '#6ec7aa');
    line(296, 238, 296, 241, '#6ec7aa');
    line(301, 241, 298, 243, '#6ec7aa');
    // Raised right arm & golden torch
    line(299, 250, 300, 233, '#459e84', 3);
    line(299, 250, 299, 233, '#6ec7aa', 1);
    rect(298, 229, 5, 5, '#459e84');
    rect(299, 225, 3, 5, '#f5c42e');
    rect(300, 224, 2, 3, '#fff6de');
    // Harbor wake line around Liberty Island
    rect(246, 326, 102, 2, '#9ed0f0');
  }

  function midtownSkyline(g) {
    const { rect, frame, poly, line, p, ink } = g;
    // Supporting Midtown office towers behind Flatiron, Empire State & Chrysler
    const fillers = [
      [388, 198, 34, 130, '#9c8b7a', '#695d54', '#d4c3b0'],
      [418, 168, 36, 160, '#5a7899', '#39516e', '#94b6d6'],
      [492, 154, 38, 174, '#b8a996', '#7d7164', '#e8dbc8'],
      [528, 186, 34, 142, '#637891', '#3f5066', '#9bb2cc'],
      [632, 162, 36, 166, '#a69888', '#6e6358', '#d9cbb8'],
      [666, 188, 36, 140, '#506f91', '#314966', '#88a9cc'],
      [750, 174, 32, 154, '#baa691', '#7d6e60', '#ebdac6']
    ];
    for (let i = 0; i < fillers.length; i++) {
      const [x, y, w, h, face, side, hi] = fillers[i];
      frame(x, y, w, h, face);
      rect(x + w - 6, y + 1, 5, h - 2, side);
      rect(x + 1, y + 1, 2, h - 2, hi);
      for (let wy = y + 6; wy < y + h - 8; wy += 6) {
        for (let wx = x + 4; wx < x + w - 8; wx += 5) {
          rect(wx, wy, 3, 3, hash(wx + i, wy) > 0.52 ? '#ffe49e' : '#263952');
        }
      }
      if (i === 0 || i === 3) waterTower(g, x + 8, y - 18);
    }

    // ICONIC LANDMARK #6: Flatiron Building (x: 448..490, y: 174..332)
    // Sharp triangular Beaux-Arts limestone prow
    poly([[468, 176], [490, 184], [490, 332], [448, 332], [448, 184]], '#dfd4c3', ink);
    poly([[468, 176], [490, 184], [490, 332], [468, 332]], '#b5a48e');
    line(468, 176, 468, 332, '#fff6de', 2);
    // Projecting Beaux-Arts roof cornice
    poly([[444, 182], [468, 172], [494, 182], [490, 186], [468, 178], [448, 186]], '#efe6d5', ink);
    // Horizontal rusticated stone bands & dense arched window bays
    for (let wy = 190; wy < 324; wy += 9) {
      rect(450, wy, 38, 1, '#9c8c78');
      for (let wx = 452; wx < 465; wx += 4) rect(wx, wy + 2, 2, 5, '#2b3e57');
      for (let wx = 472; wx < 486; wx += 4) rect(wx, wy + 2, 2, 5, '#4c5e78');
    }

    // ICONIC LANDMARK #1 (Centerpiece): Empire State Building (x: 560..632, spire to y: 14)
    // Stepped Art Deco limestone base & setbacks
    frame(560, 214, 72, 116, '#dfd4c3');
    rect(618, 215, 13, 114, '#a69682');
    rect(561, 215, 4, 114, '#fff6de');
    frame(568, 142, 56, 74, '#dfd4c3');
    rect(612, 143, 11, 72, '#a69682');
    rect(569, 143, 3, 72, '#fff6de');
    frame(578, 92, 36, 52, '#e8decb');
    rect(606, 93, 7, 50, '#a69682');
    // Vertical Art Deco stainless-steel window flutes
    for (let fx = 574; fx <= 614; fx += 6) {
      rect(fx, 146, 3, 178, '#4a5a70');
      for (let wy = 150; wy < 320; wy += 6) {
        if (hash(fx, wy) > 0.5) rect(fx, wy, 3, 2, '#ffe6a3');
      }
    }
    for (let fx = 582; fx <= 604; fx += 5) {
      rect(fx, 96, 2, 46, '#4a5a70');
      for (let wy = 98; wy < 138; wy += 6) {
        if (hash(fx, wy) > 0.45) rect(fx, wy, 2, 2, '#fff2bd');
      }
    }
    // 86th-floor observatory crown & Art Deco mooring mast
    frame(584, 74, 24, 19, '#efe6d5');
    rect(586, 78, 20, 4, '#ffd98a'); // Illuminated observatory ring
    frame(590, 52, 12, 23, '#dce6f0');
    rect(592, 54, 3, 19, '#ffffff');
    // Needle spire reaching beacon at (596, 14)
    rect(595, 16, 3, 37, '#e8f0f7');
    rect(595, 16, 1, 37, '#ffffff');
    rect(592, 42, 9, 2, '#9eb2c7');

    // ICONIC LANDMARK #3: Chrysler Building (x: 702..750, spire to y: 38)
    frame(704, 152, 44, 178, '#dfd4c3');
    rect(738, 153, 9, 176, '#9e9080');
    rect(705, 153, 3, 176, '#fff6de');
    frame(710, 122, 32, 32, '#e8decb');
    for (let wy = 128; wy < 322; wy += 7) {
      for (let wx = 708; wx < 740; wx += 5) {
        rect(wx, wy, 3, 3, hash(wx, wy) > 0.56 ? '#ffe39c' : '#354861');
      }
    }
    // Iconic terraced Art Deco stainless-steel sunburst crown
    const tiers = [
      [710, 112, 32, 12],
      [713, 100, 26, 13],
      [716, 89, 20, 12],
      [719, 79, 14, 11],
      [722, 70, 8, 10]
    ];
    for (let t = 0; t < tiers.length; t++) {
      const [tx, ty, tw, th] = tiers[t];
      poly([[tx, ty + th], [tx + 2, ty + 2], [tx + (tw >> 1), ty], [tx + tw - 2, ty + 2], [tx + tw, ty + th]], '#d5e2eb', ink);
      rect(tx + 3, ty + 2, Math.max(2, (tw >> 1) - 2), th - 3, '#f7fcff');
      // Triangular Art Deco sunburst windows
      for (let wx = tx + 4; wx < tx + tw - 4; wx += 5) {
        rect(wx, ty + 4, 2, 3, '#264c82');
        rect(wx, ty + 5, 2, 1, '#ffe699');
      }
    }
    // Stainless steel needle spire
    rect(725, 38, 3, 33, '#eef6fc');
    rect(725, 38, 1, 33, '#ffffff');
  }

  function timesSquare(g) {
    const { rect, frame, sign, ink } = g;
    // Stacked theater-district buildings (x: 778..966, y: 158..330)
    const blocks = [
      [780, 168, 44, 162, '#3a465c'],
      [822, 152, 52, 178, '#2d374a'],
      [872, 172, 46, 158, '#3d4559'],
      [916, 192, 48, 138, '#4a4d61']
    ];
    for (let i = 0; i < blocks.length; i++) {
      const [x, y, w, h, col] = blocks[i];
      frame(x, y, w, h, col);
      for (let wy = y + 6; wy < y + h - 8; wy += 7) {
        for (let wx = x + 4; wx < x + w - 6; wx += 6) {
          rect(wx, wy, 3, 4, hash(wx, wy) > 0.4 ? '#ffe49e' : '#1b2130');
        }
      }
    }
    // Dazzling stacked billboards & Broadway marquees (animated further in effects.js)
    frame(784, 186, 36, 26, '#e63b6f');
    rect(786, 188, 32, 10, '#ff85a8');
    frame(826, 168, 44, 34, '#29a3d6');
    rect(828, 170, 40, 14, '#7ce0ff');
    frame(826, 208, 44, 28, '#f5c42e');
    rect(828, 210, 40, 10, '#fff3a8');
    frame(876, 190, 38, 30, '#8f42cc');
    rect(878, 192, 34, 12, '#d49eff');
    frame(920, 212, 40, 26, '#e6632e');
    rect(922, 214, 36, 10, '#ffba75');
    // Vertical Broadway blade sign
    frame(868, 186, 12, 68, '#1b2130');
    rect(870, 188, 8, 64, '#e04238');
    // Crisp PixelFont signs in Times Square
    sign(848, 178, 'NYC', '#1b2130', '#fff6de', 1);
    sign(848, 215, 'BROADWAY', '#c94a38', '#ffe382', 1);
    sign(802, 224, 'SHOW', '#264c82', '#7ce0ff', 1);
    sign(895, 228, 'PIZZA', '#1b2130', '#f5c42e', 1);
    // Warm marquee light bars along street level
    rect(780, 294, 184, 12, '#1b2130');
    for (let x = 784; x < 960; x += 8) {
      rect(x, 297, 4, 6, x % 16 === 0 ? '#ffe382' : '#ff6b9d');
    }
    rect(780, 314, 184, 14, ink);
  }

  function centralParkDistant(g) {
    const { rect, frame, arch, cluster, p } = g;
    // Upper East Side & Central Park South skyline framing the park
    const ues = [
      [970, 146, 34, 160, '#cfc2ae', '#8f8273'],
      [1002, 118, 28, 188, '#9eb4cc', '#647b96'],
      [1032, 162, 40, 144, '#d9c7b0', '#968470'],
      [1074, 134, 32, 172, '#c7b59e', '#857666'],
      [1108, 174, 44, 132, '#b39d86', '#786655'],
      [1154, 142, 36, 164, '#d4c5b0', '#8f8070'],
      [1192, 166, 42, 140, '#8ba4bd', '#566d85'],
      [1236, 152, 44, 154, '#cbb9a3', '#877867']
    ];
    for (let i = 0; i < ues.length; i++) {
      const [x, y, w, h, face, side] = ues[i];
      frame(x, y, w, h, face);
      rect(x + w - 6, y + 1, 5, h - 2, side);
      for (let wy = y + 6; wy < y + h - 18; wy += 7) {
        for (let wx = x + 4; wx < x + w - 8; wx += 5) {
          rect(wx, wy, 3, 3, hash(wx, wy) > 0.55 ? '#ffe39c' : '#2d3f57');
        }
      }
      if (i === 2 || i === 6) waterTower(g, x + 10, y - 18);
    }

    // Elevated Central Park wooded bluff & lush multi-tone autumn foliage layers (x: 952..1280)
    const AUTUMN_DEEP = ['#4a1518', '#7a221d', '#a83328', '#d45b38', '#f09448'];
    // Back deep crimson/evergreen canopy tier
    rect(954, 286, 326, 36, '#1f3d2b');
    for (let i = 0; i < 30; i++) {
      const x = 958 + round(hash(i, 59) * 320);
      const y = 252 + round(hash(i, 61) * 28);
      cluster(x, y, 13 + (i % 8), i % 2 === 0 ? AUTUMN_DEEP : PARK_GREEN, i * 7);
    }
    // Mid scarlet, burnt-orange & golden maple tier framing Bow Bridge
    for (let i = 0; i < 34; i++) {
      const x = 958 + round(hash(i, 67) * 320);
      const y = 274 + round(hash(i, 71) * 28);
      if (x > 1036 && x < 1148 && y > 286) continue;
      const cols = i % 3 === 0 ? AUTUMN_RED : i % 3 === 1 ? AUTUMN_GOLD : PARK_GREEN;
      cluster(x, y, 10 + (i % 7), cols, i * 13);
    }

    // Serene Central Park Lake reflecting pond behind the granite seawall
    rect(1012, 304, 162, 14, '#1f496b');
    for (let ri = 0; ri < 28; ri++) {
      const rx = 1018 + round(hash(ri, 83) * 148);
      const ry = 307 + (ri % 9);
      rect(rx, ry, 4 + (ri % 8), 1, ri % 3 === 0 ? '#e68a2e' : ri % 3 === 1 ? '#c94a38' : '#78b0d4');
    }

    // Graceful Central Park Bow Bridge & Bethesda lakeside terrace
    // Left & right carved stone approach abutments
    frame(1016, 299, 32, 19, '#cfc2ae');
    rect(1018, 300, 28, 3, p.light);
    frame(1136, 299, 34, 19, '#cfc2ae');
    rect(1138, 300, 30, 3, p.light);
    // Ornamental stone urn finials flanking Bow Bridge
    for (const ux of [1024, 1044, 1140, 1162]) {
      rect(ux, 293, 4, 6, '#dfd4c3');
      rect(ux - 1, 292, 6, 2, p.light);
    }
    // Slender arched cast-iron & limestone Bow Bridge span over the pond
    frame(1046, 295, 92, 23, '#dfd4c3');
    arch(1092, 318, 74, 20, '#1f496b', '#efe6d5');
    rect(1044, 293, 96, 3, p.light);
    for (let bx = 1048; bx < 1136; bx += 6) {
      rect(bx, 296, 2, 5, '#4c5e78');
    }
    // Mirrored Bow Bridge arch reflection in the pond
    rect(1062, 313, 60, 2, '#99b8cf');
    rect(1070, 316, 44, 1, '#c9bfb0');

    // Continuous carved granite park embankment seawall separating Central Park from East River
    frame(952, 316, 328, 12, '#7d756c');
    rect(952, 316, 328, 3, '#efe6d5');
    for (let sx = 956; sx < 1276; sx += 18) {
      rect(sx, 320, 14, 6, sx % 36 === 0 ? '#a89f92' : '#968e82');
    }
    // Crisp embankment reflection line along East River waterline
    rect(952, 328, 328, 2, '#1a3854');
    for (let ri = 0; ri < 26; ri++) {
      rect(960 + ri * 12, 330 + (ri % 3), 7, 1, ri % 2 ? '#c94a38' : '#e68a2e');
    }
  }

  function brooklynBridge(g) {
    const { rect, frame, poly, arch, line, p, ink, ctx } = g;
    // Twin Neo-Gothic Granite Towers at cx = 424 and cx = 742
    const towers = [424, 742];

    // Water reflections beneath the granite piers
    for (let i = 0; i < towers.length; i++) {
      const cx = towers[i];
      for (let j = 0; j < 14; j++) {
        ctx.globalAlpha = 0.34 - j * 0.02;
        rect(cx - 24 + (j % 3), 436 + j * 2, 48 - (j % 5), 1, j % 2 ? '#b5a898' : '#28405c');
      }
    }
    ctx.globalAlpha = 1;

    // Sweeping catenary main cables (drawn behind tower caps, connecting anchors to towers)
    const deckY = 398;
    const towerTopY = 294;
    // Left approach span (x: 220..424)
    for (let x = 220; x <= 424; x += 2) {
      const u = (x - 220) / 204;
      const cy = round(deckY - (deckY - towerTopY) * (u * u));
      rect(x, cy, 3, 3, ink);
      rect(x, cy, 2, 1, '#e6dcc8');
      if (x % 10 === 0 && cy < deckY - 6) {
        line(x, cy + 2, x, deckY, '#6e7b8c');
      }
    }
    // Center main span (x: 424..742)
    for (let x = 424; x <= 742; x += 2) {
      const u = (x - 583) / 159;
      const cy = round(384 - (384 - towerTopY) * (u * u));
      rect(x, cy, 3, 3, ink);
      rect(x, cy, 2, 1, '#e6dcc8');
      if (x % 10 === 0 && cy < deckY - 4) {
        line(x, cy + 2, x, deckY, '#6e7b8c');
      }
    }
    // Right approach span (x: 742..954)
    for (let x = 742; x <= 954; x += 2) {
      const u = (954 - x) / 212;
      const cy = round(deckY - (deckY - towerTopY) * (u * u));
      rect(x, cy, 3, 3, ink);
      rect(x, cy, 2, 1, '#e6dcc8');
      if (x % 10 === 0 && cy < deckY - 6) {
        line(x, cy + 2, x, deckY, '#6e7b8c');
      }
    }

    // Iconic Brooklyn Bridge diagonal stay cable web radiating from both towers
    for (let i = 0; i < towers.length; i++) {
      const cx = towers[i];
      for (let d = 18; d <= 132; d += 19) {
        if (cx - d >= 230) line(cx - 12, towerTopY + 8, cx - d, deckY, '#8996a6');
        if (cx + d <= 948) line(cx + 12, towerTopY + 8, cx + d, deckY, '#8996a6');
      }
    }

    // Bridge roadway deck & steel truss lattice extending continuously across full span (x: 204..1280)
    rect(204, 394, 1076, 5, '#dfd4c3'); // Elevated pedestrian promenade
    rect(204, 399, 1076, 11, '#343e4f'); // Roadway for yellow NYC taxis
    rect(204, 404, 1076, 1, '#f5c42e'); // Double-yellow center line
    rect(204, 410, 1076, 5, '#596678'); // Steel truss & viaduct cornice
    for (let tx = 212; tx < 956; tx += 12) {
      rect(tx, 410, 2, 5, ink);
      line(tx, 410, tx + 6, 414, '#8b99ab');
    }

    // Left anchorage tucking cleanly behind the terracotta brownstone
    frame(200, 388, 26, 48, '#b5a898');
    rect(202, 390, 22, 4, '#efe6d5');

    // Right Brooklyn/DUMBO Granite Anchorage supporting the continuous deck (x: 944..980)
    frame(944, 411, 36, 27, '#b5a898');
    rect(946, 412, 32, 3, '#efe6d5');
    frame(940, 428, 44, 10, '#7d756c');
    rect(942, 429, 40, 2, '#cfc6b8');
    // Subtle anchorage parapet posts flanking the pedestrian walkway above deck
    frame(946, 389, 8, 6, '#cfc6b8');
    frame(970, 389, 8, 6, '#cfc6b8');

    // Monumental DUMBO Romanesque stone & brick approach arches reaching right edge (x: 978..1280)
    frame(978, 411, 302, 27, '#a89b8c');
    rect(978, 411, 302, 3, '#efe6d5');
    for (let ax = 1012; ax <= 1252; ax += 60) {
      arch(ax, 438, 42, 22, '#2d5e87', '#dfd4c3');
      // Brick/granite voussoir accents & pier shadow
      rect(ax - 29, 414, 6, 24, '#877d72');
      rect(ax - 28, 414, 2, 24, '#cfc6b8');
      // Pier waterline stone footing
      frame(ax - 31, 432, 10, 7, '#6e6860');
    }
    // Harbor reflections beneath the right anchorage & DUMBO viaduct piers
    for (let rj = 0; rj < 7; rj++) {
      ctx.globalAlpha = 0.26 - rj * 0.03;
      rect(942 + (rj % 3), 439 + rj * 2, 338, 1, rj % 2 ? '#9c9284' : '#24415e');
    }
    ctx.globalAlpha = 1;

    // Draw the two iconic Neo-Gothic Granite Towers
    for (let i = 0; i < towers.length; i++) {
      const cx = towers[i];
      // Granite foundation pier in the East River
      frame(cx - 26, 412, 52, 26, '#877e74');
      rect(cx - 24, 414, 48, 3, '#cfc6b8');
      // Main granite tower shaft
      frame(cx - 22, 290, 44, 124, '#c9bfb0');
      rect(cx - 21, 291, 5, 122, '#efe6d5'); // Sunlit left edge
      rect(cx + 15, 291, 6, 122, '#877e74'); // Shaded right edge
      // Stone masonry courses
      for (let my = 298; my < 410; my += 10) {
        rect(cx - 21, my, 42, 1, '#9c9284');
      }
      // Twin pointed Neo-Gothic arches!
      arch(cx - 10, 396, 14, 62, '#4c7db3', '#efe6d5');
      arch(cx + 10, 396, 14, 62, '#4c7db3', '#efe6d5');
      // Pointed Gothic gable tips above each arch
      poly([[cx - 16, 342], [cx - 10, 326], [cx - 4, 342]], '#4c7db3', ink);
      poly([[cx + 4, 342], [cx + 10, 326], [cx + 16, 342]], '#4c7db3', ink);
      // Heavy stepped granite cornice cap
      frame(cx - 26, 286, 52, 10, '#dfd4c3');
      rect(cx - 25, 287, 50, 3, p.light);
      for (let bx = cx - 22; bx <= cx + 18; bx += 8) {
        rect(bx, 292, 4, 3, '#7a7269');
      }
      // American flag atop each granite tower
      rect(cx, 268, 2, 19, ink);
      rect(cx + 2, 269, 14, 9, '#c94a38');
      rect(cx + 2, 269, 6, 5, '#264c82');
      rect(cx + 8, 271, 8, 1, '#fff6de');
      rect(cx + 8, 274, 8, 1, '#fff6de');
      rect(cx + 2, 276, 14, 1, '#fff6de');
    }
  }

  function bodegaAndBrownstone(g) {
    const { rect, frame, block, line, awning, sign, shadow, p, ink } = g;
    shadow(124, 554, 142, 16);
    // Classic NYC Terracotta Brick Brownstone & Corner Bodega (x: 0..248, y: 382..550)
    block(-8, 388, 248, 162, '#9e4b3c', '#693029', '#c46c56', 18);
    // Crisp terracotta brick texture courses
    for (let by = 394; by < 480; by += 6) {
      rect(0, by, 238, 1, '#7a372c');
      for (let bx = (by % 12 === 0 ? 4 : 12); bx < 236; bx += 16) {
        rect(bx, by + 1, 1, 5, '#7a372c');
      }
    }
    // Carved limestone roof cornice
    frame(-4, 380, 246, 12, '#dfd4c3');
    rect(0, 382, 240, 3, p.light);
    for (let cx = 6; cx < 236; cx += 14) rect(cx, 386, 6, 4, '#9c9082');

    // Upper brownstone sash windows with limestone sills & lintels
    const winXs = [26, 76, 126, 178];
    for (let i = 0; i < winXs.length; i++) {
      const wx = winXs[i];
      frame(wx - 2, 404, 28, 5, '#dfd4c3'); // Lintel
      frame(wx, 409, 24, 38, '#2b3e57');
      rect(wx + 2, 411, 20, 16, '#5c84ab');
      rect(wx + 2, 429, 20, 16, i % 2 ? '#ffd98a' : '#3a5778');
      rect(wx + 2, 427, 20, 2, p.light); // Sash bar
      rect(wx + 11, 411, 2, 34, p.light);
      frame(wx - 2, 447, 28, 4, '#dfd4c3'); // Sill
    }

    // Iconic NYC black cast-iron fire escape zig-zagging across the brownstone!
    frame(18, 442, 118, 4, ink);
    for (let fx = 20; fx <= 134; fx += 6) rect(fx, 430, 2, 13, ink);
    rect(18, 430, 118, 2, ink);
    line(48, 444, 108, 474, ink, 3);
    line(54, 444, 114, 474, ink, 2);

    // Ground-floor Corner Bodega / Deli & Pizza Storefront
    rect(0, 486, 240, 64, '#243042');
    for (const sx of [24, 114, 184]) {
      const sw = sx === 184 ? 48 : 80;
      frame(sx, 492, sw, 48, '#1b2130');
      rect(sx + 3, 495, sw - 6, 36, '#ffe49e');
      rect(sx + 3, 495, sw - 6, 10, '#e6b86a');
      // Shelves / deli counter details inside window
      rect(sx + 6, 514, sw - 12, 5, '#c94a38');
      rect(sx + 6, 522, sw - 12, 8, '#3a7a4a');
      rect(sx + (sw >> 1), 495, 2, 36, ink);
    }
    // Corner Bodega striped awning & crisp NYC signs
    awning(2, 474, 242, 15, '#246648');
    sign(64, 460, 'DELI', '#c94a38', '#fff6de', 2);
    sign(158, 460, 'PIZZA', '#264c82', '#f5c42e', 2);
    sign(218, 462, 'NYC', '#1b2130', '#fff6de', 1);
    // Brownstone curb step
    rect(0, 546, 242, 5, '#b5a898');
    rect(0, 550, 242, 3, p.light);
  }

  function promenadeAndTerrace(g) {
    const { rect, frame, line, oval, sign, cluster, p, ink } = g;
    // Brooklyn Heights wrought-iron harbor railing (x: 256..604 and x: 690..912)
    const railSpans = [[256, 604], [690, 912]];
    for (let s = 0; s < railSpans.length; s++) {
      const left = railSpans[s][0];
      const right = railSpans[s][1];
      rect(left, 484, right - left, 4, ink);
      rect(left, 484, right - left, 1, '#8b99ab');
      rect(left, 502, right - left, 3, ink);
      for (let rx = left; rx < right; rx += 8) {
        rect(rx, 487, 2, 16, ink);
      }
      for (let px = left; px <= right; px += 44) {
        frame(px - 2, 480, 6, 26, '#394659');
        rect(px - 1, 481, 2, 24, '#7d8fa6');
      }
    }

    // Pier entrance signage & harbor life ring
    sign(648, 488, 'FERRY', '#e86522', '#fff6de', 1);
    for (const bx of [598, 692]) {
      frame(bx, 486, 10, 20, '#364152');
      rect(bx + 1, 487, 8, 3, '#9aa8ba');
    }
    // Red/white life preserver mounted on pier piling
    oval(603, 496, 8, 8, ink);
    oval(603, 496, 7, 7, '#e04238');
    rect(601, 489, 4, 14, p.light);
    rect(596, 494, 14, 4, p.light);
    oval(603, 496, 3, 3, '#3f78a3');

    // Central Park Autumn Terrace carved limestone balustrade (x: 916..1280)
    frame(916, 484, 364, 7, '#dfd4c3');
    rect(916, 485, 364, 2, p.light);
    frame(916, 506, 364, 8, '#c7b8a3');
    for (let bx = 924; bx < 1274; bx += 12) {
      frame(bx, 491, 6, 15, '#dfd4c3');
      rect(bx + 1, 492, 2, 13, p.light);
    }
    // Carved Bethesda-style stone balustrade piers with urn finials
    for (const ux of [920, 1036, 1152, 1262]) {
      frame(ux - 5, 480, 14, 34, '#cfc2ae');
      rect(ux - 4, 481, 4, 32, p.light);
      frame(ux - 3, 470, 10, 10, '#dfd4c3');
      oval(ux + 2, 469, 6, 3, '#efe6d5');
    }

    // Foreground framing autumn maple & evergreen foliage at bottom edges
    for (const fx of [18, 294, 886, 1256]) {
      for (let j = -2; j <= 2; j++) {
        cluster(fx + j * 12, 714 + (j % 2) * 3, 11, j % 2 ? AUTUMN_RED : AUTUMN_GOLD, fx + j);
      }
    }
    // Small NYC street flag banner near promenade
    rect(468, 444, 3, 62, ink);
    rect(469, 445, 1, 60, p.light);
    sign(486, 446, 'NYC', '#264c82', '#f5c42e', 1);
    line(471, 458, 492, 462, '#f5c42e', 3);
  }

  PC.SceneComposer.defineBackdrop('new-york', (composer, cfg) => {
    const draw = ctx => PC.StreetKit.painter(ctx, cfg.palette);
    composer.pass(1, 'Manhattanhenge sky, East River harbor and promenade paving', ctx => {
      const g = draw(ctx);
      sky(g);
      harbor(g);
      promenadeBase(g);
    });
    composer.pass(2, 'Manhattan skyline, Statue of Liberty, Times Square, Central Park and Brooklyn Bridge', ctx => {
      const g = draw(ctx);
      distantSkyline(g);
      lowerManhattan(g);
      statueOfLiberty(g);
      midtownSkyline(g);
      timesSquare(g);
      centralParkDistant(g);
      brooklynBridge(g);
    });
    composer.pass(3, 'Corner Bodega brownstone, wrought-iron promenade rail and Central Park balustrade', ctx => {
      const g = draw(ctx);
      bodegaAndBrownstone(g);
      promenadeAndTerrace(g);
    });
  });
})(window);
