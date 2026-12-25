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
    // Fort Wood, sloping granite socle and observation colonnade.
    poly([[255,321],[262,310],[282,306],[314,306],[335,312],[339,322],[301,319],[281,324]],'#8c776a',ink);
    poly([[268,313],[274,289],[278,288],[282,259],[312,259],[318,288],[322,290],[326,313]],'#b59c87',ink);
    poly([[269,311],[276,290],[280,288],[283,260],[300,260],[301,311]],'#ebcfac');
    for (let y = 272; y < 311; y += 4) line(281-(y-272)/4,y,314+(y-272)/4,y,'#c7ac96');
    for (const [x,y,w] of [[272,289,50],[276,269,42],[275,257,44],[281,251,32]]) {
      frame(x,y,w,5,'#bd9980');
      rect(x+1,y+1,w-2,2,'#ffe8c2');
    }
    for (let x=281; x<315; x+=5) {
      rect(x,262,3,7,'#51474b');
      rect(x-1,262,1,7,'#fff3cd');
    }
    frame(292,298,9,13,'#65514e');
    rect(293,296,7,3,'#65514e');

    // Liberty, facing the harbour. Leave sky between the torch and diadem.
    const patina = '#459989', shade = '#215a5b', sun = '#96d9ac', rim = '#d5efb3';
    poly([[282,251],[286,231],[285,216],[288,204],[285,193],[293,189],[302,190],[311,196],[310,232],[315,248],[306,251]],patina,ink);
    poly([[285,248],[289,217],[287,207],[301,195],[295,218],[294,241]],sun);
    poly([[287,250],[304,213],[300,232],[302,250]],shade);
    poly([[303,246],[306,221],[310,240],[313,248]],shade);
    for (let i=0; i<3; i++) {
      line(293+i*6,228,287+i*7,248,i===1?patina:rim);
      line(288,216+i*4,304,198+i*5,shade);
      line(288,215+i*4,304,197+i*5,sun);
    }
    // Tablet, hand and mantle crossing the chest.
    poly([[305,195],[315,191],[318,208],[308,214]],shade,ink);
    line(307,196,314,193,sun);
    poly([[298,192],[308,202],[315,203],[313,214],[303,208],[295,198]],patina,shade);
    line(298,193,307,203,rim,2);
    rect(312,202,5,5,sun);
    // Crown with seven distinct rays.
    for (const [x,y] of [[280,182],[282,175],[289,170],[296,166],[303,170],[310,175],[312,182]]) {
      poly([[294,180],[x,y],[299,181]],sun,shade);
    }
    oval(296,183,7,8,shade);
    poly([[292,180],[300,180],[300,187],[296,191],[292,188]],sun,shade);
    rect(298,182,2,5,patina);
    rect(293,183,2,1,shade);
    rect(297,183,2,1,shade);
    rect(295,187,3,1,shade);
    line(289,181,296,178,rim);
    line(296,178,303,181,sun);
    // Raised right arm, rolled sleeve, gallery and flame.
    poly([[288,203],[280,198],[281,191],[276,181],[273,164],[279,163],[284,180],[292,192]],patina,shade);
    line(275,166,279,180,rim,2);
    line(279,180,285,190,sun,2);
    line(281,192,288,187,shade,2);
    line(282,194,288,189,rim);
    frame(273,156,6,16,shade);
    rect(272,164,7,5,sun);
    poly([[268,153],[284,153],[279,160],[273,160]],patina,shade);
    rect(268,151,16,2,shade);
    for(let x=270;x<284;x+=3) rect(x,153,1,3,rim);
    poly([[272,150],[270,145],[275,139],[276,133],[281,143],[280,149]],'#ffc044','#af6228');
    line(274,148,277,140,'#fff7b8',2);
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

  function bowBridge(g) {
    const {ctx,rect,poly,oval,line,tree,cluster,p,ink,sign}=g;
    const {fence,steps,bloom}=PC.QuayKit.detail(g);
    // Autumn on the footpath and the Reservoir.
    poly([[770,720],[817,596],[952,448],[1280,441],[1280,720]],'#667346',ink);
    for(let i=0;i<1500;i++){
      const x=847+round(hash(3,i)*445),y=450+round(hash(i,2)*270);
      if(x<970-(y-452)*.78) continue;
      rect(x,y,4,2,i%5?'#748950':'#a9a044');
    }
    for(let j=0;j<11;j++){
      const x=943+j*35,y=491-(j%4)*3;
      tree(x,y,18+round(hash(x,y)*12),[AUTUMN_RED,PARK_GREEN,AUTUMN_GOLD][j%3]);
      cluster(x-10,y,13,PARK_GREEN,x);
    }
    PC.Craft.path(ctx,[[870,561],[963,517],[1164,517],[1257,559],[1299,564]],49,'sand');
    poly([[1009,562],[1091,556],[1147,603],[1163,719],[887,719],[936,672]],'#2a576b',ink);
    for(let i=0;i<550;i++){
      const y=566+round(hash(i,7)*156),x=927+round(hash(9,i)*231);
      if(x<1016-(y-560)*.65||x>1088+(y-560)*.41)continue;
      rect(x,y,4+i%12,1,i%4?'#54768a':'#dbab6d');
    }
    PC.Craft.path(ctx,[[762,670],[883,605],[955,601]],61,'sand');
    PC.Craft.path(ctx,[[1130,604],[1223,596],[1280,575]],70,'sand');
    PC.Craft.path(ctx,[[871,607],[889,552],[956,521]],55,'sand');
    // Lower walk curves over an open arch; the railing follows the deck.
    for(let i=0;i<=216;i++){
      const h=i*(216-i)/11664;
      const y=607-round(29*h);
      rect(922+i,y,1,84-round(51*h),ink);
      rect(922+i,y,1,77-round(51*h),'#ada18b');
      rect(922+i,y+70-round(51*h),1,5,p.light);
      rect(922+i,y-27,1,51,p.stone);
      rect(922+i,y+22,1,3,p.light);
      if(i%6===0)rect(922+i,y+6,2,16,p.light);
      rect(922+i,y+4,1,4,ink);rect(922+i,y+5,1,2,p.light);
      if(i%27===0){g.frame(919+i,y+3,7,19,p.light);oval(922+i,y,4,5,ink);oval(922+i,y,3,4,p.lampGlow);}
    }
    for(const x of [927,1135]){
      PC.Craft.lamp(ctx,x,585,48);
      bloom(x-17,635,41);
    }
    sign(1004,524,'CENTRAL PARK','#194732',p.light);
    for(let j=0;j<8;j++){
      const x=805+j*12;
      cluster(x,713-j*5,22,j%2?PARK_GREEN:AUTUMN_RED,j);
      cluster(1169+j*17,701,22,j%2?PARK_GREEN:AUTUMN_GOLD,12+j);
    }
    tree(1269,693,47,AUTUMN_RED);
  }

  function street(g) {
    const {rect,frame,block,poly,line,oval,p,ink,sign,ctx}=g;
    const {pavement,bricks,fence,bloom}=PC.QuayKit.detail(g);
    pavement([[0,475],[395,475],[613,516],[741,516],[968,445],[1280,445]],
      ['#957e72','#bfada0','#e3d4c5','#b29e92'],10);
    fence(364,477,611,520,9);fence(612,520,749,520,5);fence(749,520,962,452,8);
    rect(366,429,53,58,ink);
    for(let i=0;i<11;i++)rect(367,430+i*5,51,4,i%3?'#a55f36':'#efa353');
    for(const x of [364,415])for(const y of [430,452,476])frame(x,y-11,6,14,p.stone);
    // Distinct narrow tenements, iron balconies and a wooden rooftop tank.
    block(214,426,127,122,'#7a3d31','#542c27','#de9c76',15);
    bricks(215,428,125,118,'#c47a50','#5e2f2d');
    for(const x of [255,285,315]){
      for(const y of [434,469]){
        frame(x,y,17,28,ink);
        rect(x+2,y+2,13,24,x===285?'#6d85a4':'#ffda84');
        rect(x+8,y+3,1,22,ink);rect(x+1,y+12,14,2,ink);
        frame(x-2,y+26,21,4,p.stone);
      }
      frame(x,508,20,40,ink);rect(x+3,511,14,18,p.lampGlow);
    }
    g.awning(241,501,102,10,'#b54237');
    frame(281,372,40,42,'#854632');
    for(let j=0;j<8;j++)rect(282+j*5,373,3,40,j>5?'#6a3f31':'#b17648');
    for(const y of [377,389,405])rect(280,y,43,3,ink);
    poly([[276,373],[299,356],[326,373]],p.shade,ink);
    for(const x of [282,318])line(x,415,600-x,424,ink,3);
    sign(293,495,'BAGELS','#203f57',p.light);
    bodegaAndBrownstone(g);
    for(const x of [39,84,135,190]){
      frame(x,366,12,13,p.roof);frame(x-3,363,18,5,p.stone);
    }
    for(let j=0;j<10;j++)rect(49+j*6,443+j*3,8,2,p.shade);
    for(let i=0;i<16;i++){
      const x=26+(i%4)*18+Math.floor(i/4)*52;
      rect(x,508,6,7,['#996036','#ed7741','#468057','#e5a251'][i%4]);rect(x,508,5,1,p.light);
    }
    bloom(3,560,57);bloom(275,560,42);
    // Two-way avenue turns out of frame. A raised refuge protects the newsstand.
    for(let x=0;x<765;x++){
      const y=626+Math.max(0,round(Math.max(0,x-402)**2*.00063));
      rect(x,y,1,106,'#3e414e');
      for(const d of [0,101])rect(x,y+d,1,5,p.stone);
      if(x%47<24)rect(x,y+53,1,2,p.taxi);
      rect(x,y+11,1,1,p.light);rect(x,y+94,1,1,p.light);
    }
    for(let i=0;i<7;i++)rect(253,638+10*i,55,6,p.stone);
    for(const x of [185,354,429]){rect(x,696,2,20,p.stone);rect(x,696,24,2,p.stone);}
    for(let x=0;x<682;x+=7)rect(x,628+(x*31)%59+Math.max(0,round(Math.max(0,x-402)**2*.00063)),4,1,p.shade);
    bloom(757,709,61);
    for(const x of [119,365,559,813,1174]){
      for(let i=0;i<20;i++)rect(x+round(hash(x,i)*89),569+round(hash(i,x)*63),4,2,i%2?'#c65e28':'#f7c169');
    }
    bowBridge(g);
  }

  PC.SceneComposer.defineBackdrop('new-york', (composer, cfg) => {
    const draw = ctx => PC.StreetKit.painter(ctx, cfg.palette);
    composer.pass(1, 'Manhattanhenge sky, East River harbor and promenade paving', ctx => {
      const g = draw(ctx);
      sky(g);
      harbor(g);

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
      street(g);
    });
  });
})(window);
