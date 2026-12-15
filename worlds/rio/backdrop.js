/* Rio de Janeiro tropical Carioca sunset & Carnival twilight panorama:
   Corcovado & Christ the Redeemer, Two Brothers Peak, Tijuca Rainforest,
   Santa Teresa & Escadaria Selaron, Arcos da Lapa, Copacabana Palace & Skyline,
   Sugarloaf Mountain & Morro da Urca, Guanabara Bay, Copacabana Beach & Wave Calcadao. */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const hash = PC.MathUtils.hash2D;
  const round = Math.round;

  function sky(g) {
    const { ctx, rect, cloud, oval, poly } = g;
    // Tropical Carioca sunset bands: twilight violet -> coral-pink -> mango-gold
    const bands = [
      '#2d2c66', '#453573', '#6b407d', '#994c7d', '#c45b73',
      '#df6f64', '#f08e54', '#f7ae5c', '#fcc96f', '#ffe394'
    ];
    for (let i = 0; i < bands.length; i++) {
      const h = (i === bands.length - 1) ? 180 : 21;
      rect(0, i * 20, 1280, h, bands[i]);
      if (i > 0) PC.DrawUtils.drawDitherSeam(ctx, 0, i * 20 - 4, 1280, 4, bands[i], 0.55);
    }
    // Warm tropical sunset sun glowing above the central bay horizon
    PC.SkyWaterKit.drawCelestialGlow(ctx, 480, 174, [
      { rx: 160, ry: 102, col: '#fcc96f', alpha: 0.16 },
      { rx: 102, ry: 70, col: '#ffe394', alpha: 0.22 },
      { rx: 56, ry: 44, col: '#fff5c2', alpha: 0.32 }
    ]);
    oval(480, 174, 24, 24, '#fff8d9');

    // Tropical sunset clouds lit from below in coral & mango-gold
    const sunsetCloud = ['#7d4c78', '#d9716c', '#ffd185'];
    const placements = [
      [78, 56, 74], [210, 40, 60], [418, 66, 86], [620, 48, 76],
      [796, 72, 88], [978, 50, 70], [1228, 44, 62]
    ];
    for (let i = 0; i < placements.length; i++) {
      cloud(placements[i][0], placements[i][1], placements[i][2], sunsetCloud, placements[i][0]);
    }

    // Distant Two Brothers Peak (Morro Dois Irmaos) silhouette on far west
    poly([
      [0, 224], [28, 152], [58, 128], [86, 158], [108, 140],
      [138, 174], [186, 218], [186, 356], [0, 356]
    ], '#354969');
    poly([
      [58, 128], [86, 158], [108, 140], [138, 174], [96, 218], [52, 218]
    ], '#475e7d');

    // Distant Serra dos Orgaos blue-violet mountain haze across center-right bay
    poly([
      [420, 232], [495, 206], [568, 216], [648, 202], [730, 218],
      [818, 204], [898, 218], [950, 234], [950, 356], [420, 356]
    ], '#575882');
  }

  function corcovadoAndChrist(g) {
    const { rect, poly, cluster, line, ink } = g;
    // Steep lush Tijuca rainforest granite peak of Corcovado (x=150..420, summit x=280, y=96)
    poly([
      [126, 260], [182, 198], [228, 144], [256, 102], [280, 94],
      [304, 102], [334, 146], [386, 202], [438, 260]
    ], '#1c4f3d', ink);
    // Sunlit eastern granite cliff face catching mango-gold light
    poly([
      [280, 94], [304, 102], [334, 146], [372, 196], [316, 230], [278, 180]
    ], '#2a6b4f');
    poly([
      [256, 102], [280, 94], [284, 134], [260, 148]
    ], '#5a7368');
    // Dense Tijuca rainforest canopy puffs clothing the Corcovado slopes
    const ridgeLeaves = ['#163b2d', '#1f573d', '#2f7a4e', '#569c56', '#94bd62'];
    for (let i = 0; i < 34; i++) {
      const u = hash(i, 17);
      const x = 152 + round(u * 246);
      const dist = Math.abs(x - 280);
      const minY = 128 + round(dist * 0.72);
      const y = minY + round(hash(i, 31) * 78);
      if (y < 246) cluster(x, y, 10 + (i % 8), ridgeLeaves, i + 11);
    }

    // Art Deco stone pedestal on Corcovado summit (x=268..292, y=80..96)
    rect(267, 81, 26, 16, ink);
    rect(268, 82, 24, 14, '#cfc3ae');
    rect(268, 82, 12, 14, '#efe4cf');
    rect(284, 82, 8, 14, '#8c8173');
    rect(266, 80, 28, 3, '#fff6dc');

    // Iconic Art Deco Christ the Redeemer (Cristo Redentor) statue (x=250..310, y=34..80)
    // Outstretched arms silhouette with dark crisp rim
    rect(250, 44, 61, 8, ink);
    rect(251, 45, 59, 6, '#e6dcc8');
    rect(251, 45, 59, 2, '#fff8e3');
    rect(251, 49, 59, 2, '#9e9588');
    // Flowing Art Deco torso & robe
    poly([[272, 46], [288, 46], [290, 80], [270, 80]], '#e6dcc8', ink);
    // Sunlit left side & soft violet-stone shadow right side
    rect(273, 47, 7, 32, '#fff8e3');
    rect(281, 47, 7, 32, '#a89f91');
    // Draped sleeve folds under arms
    poly([[256, 51], [272, 51], [272, 57]], '#cfc3ae', ink);
    poly([[288, 51], [304, 51], [288, 57]], '#9e9588', ink);
    // Sculpted head & gentle halo glint
    rect(276, 35, 9, 10, ink);
    rect(277, 36, 7, 8, '#f5ebd6');
    rect(277, 36, 3, 8, '#fff8e3');
    rect(281, 36, 3, 8, '#a89f91');
    // Subtle vertical Art Deco pleat lines
    line(279, 52, 279, 78, '#b8ae9e');
    line(283, 52, 283, 78, '#857c70');
  }

  function sugarloafAndUrca(g) {
    const { rect, frame, poly, line, cluster, ink } = g;
    const tropLeaves = ['#153d2e', '#1e5c40', '#2d7d4f', '#579e55', '#99bf62'];

    // Morro da Urca (left peak: x=886..1048, summit at x=966, y=150)
    poly([
      [882, 356], [902, 250], [928, 184], [952, 154], [978, 152],
      [1006, 178], [1038, 240], [1058, 356]
    ], '#225942', ink);
    // Warm sunset-lit western granite slab on Morro da Urca
    poly([
      [928, 184], [952, 154], [968, 156], [952, 248], [916, 290]
    ], '#7c7b7d');
    poly([
      [936, 184], [954, 156], [960, 176], [944, 224]
    ], '#b89f8d');

    // Iconic Sugarloaf Mountain (Pao de Acucar) granite monolith (x=1030..1280, summit x=1162, y=72)
    poly([
      [1028, 356], [1052, 246], [1082, 158], [1114, 100], [1144, 74],
      [1172, 72], [1198, 92], [1226, 148], [1262, 234], [1280, 356]
    ], '#4d5263', ink);
    // Sunlit western granite dome face (warm rose-gold stone)
    poly([
      [1082, 158], [1114, 100], [1144, 74], [1162, 74], [1146, 178], [1106, 260], [1052, 246]
    ], '#8c8384');
    poly([
      [1108, 114], [1144, 74], [1156, 78], [1136, 148], [1096, 192]
    ], '#cfab91');
    // Deep eastern twilight cliff shadow
    poly([
      [1172, 72], [1198, 92], [1226, 148], [1262, 234], [1280, 356], [1174, 356], [1166, 168]
    ], '#30394f');
    // Subtle granite striation cracks
    line(1118, 118, 1094, 214, '#5e5a63', 2);
    line(1152, 96, 1142, 206, '#52525e', 2);

    // Lush emerald rainforest foliage clinging to base of Morro da Urca & Sugarloaf
    for (let i = 0; i < 42; i++) {
      const x = 890 + round(hash(i, 41) * 380);
      const y = 248 + round(hash(i, 59) * 102);
      cluster(x, y, 11 + (i % 9), tropLeaves, i + 23);
    }

    // White Bondinho cable car station perched on Morro da Urca (x=950..982, y=144..158)
    frame(950, 144, 32, 14, '#f5e8d0');
    rect(952, 146, 28, 4, '#24344d');
    rect(954, 147, 24, 2, '#ffe07a');
    rect(948, 142, 36, 3, '#1e9c89');

    // White Bondinho cable car station perched on Sugarloaf Summit (x=1142..1174, y=78..92)
    frame(1142, 78, 32, 14, '#f5e8d0');
    rect(1144, 80, 28, 4, '#24344d');
    rect(1146, 81, 24, 2, '#ffe07a');
    rect(1140, 76, 36, 3, '#1e9c89');

    // Taut steel Bondinho cableway wires spanning Morro da Urca (966,152) -> Sugarloaf (1156,86)
    line(966, 150, 1156, 84, '#1a1d2b', 1);
    line(966, 154, 1156, 88, '#39465e', 1);
  }

  function santaTeresaAndSelaron(g) {
    const { rect, frame, block, poly, cluster, sign, p, ink } = g;
    // Lush Tijuca hillside foliage behind Santa Teresa
    for (let i = 0; i < 36; i++) {
      const x = 4 + round(hash(i, 13) * 244);
      const y = 208 + round(hash(i, 29) * 92);
      cluster(x, y, 11 + (i % 8), p.leaves, i + 5);
    }
    // Colorful tiered colonial houses of Santa Teresa (x=0..226, y=236..356)
    const houses = [
      [4, 248, 46, 56, '#f2c84b', '#b58d26', '#cc5b3e'],
      [54, 240, 44, 64, '#eb6b76', '#a33c48', '#b84a39'],
      [102, 254, 48, 52, '#4bc7b4', '#278274', '#cc5b3e'],
      [154, 246, 52, 60, '#f5e8d0', '#aba08e', '#cc5b3e'],
      [14, 294, 54, 62, '#f58c42', '#ad5723', '#a63e2e'],
      [74, 290, 56, 66, '#f5e8d0', '#a39785', '#cc5b3e'],
      [136, 296, 58, 60, '#3a86a8', '#22546e', '#b84a39']
    ];
    for (let i = 0; i < houses.length; i++) {
      const [x, y, w, h, face, side, roofCol] = houses[i];
      block(x, y, w, h, face, side, '#fff6dc', 8);
      // Terracotta pitched roof
      poly([[x - 2, y], [x + (w >> 1), y - 12], [x + w + 2, y]], roofCol, ink);
      // Colonial shuttered windows with glowing twilight interiors
      for (let wx = x + 7; wx < x + w - 10; wx += 15) {
        frame(wx, y + 10, 9, 14, '#24344d');
        rect(wx + 2, y + 12, 5, 10, hash(wx, y) > 0.35 ? '#ffe07a' : '#455373');
        rect(wx - 1, y + 24, 11, 2, '#fff6dc');
      }
      for (let wx = x + 7; wx < x + w - 10; wx += 15) {
        if (y + 34 < 346) {
          frame(wx, y + 32, 9, 14, '#24344d');
          rect(wx + 2, y + 34, 5, 10, '#f7b85c');
        }
      }
    }

    // Iconic Escadaria Selaron colorful ceramic tile steps (x=202..244, y=282..356)
    frame(202, 282, 42, 74, '#b83232');
    const stepCols = ['#f2c84b', '#1f8f4e', '#25528a', '#eb5367', '#fff6dc', '#1e9c89'];
    for (let s = 0; s < 14; s++) {
      const sy = 285 + s * 5;
      rect(206, sy, 34, 3, stepCols[s % stepCols.length]);
      rect(206, sy + 3, 34, 2, '#1a1d2b');
      // Mosaic tile glints on side walls
      rect(203, sy, 3, 4, stepCols[(s + 2) % stepCols.length]);
      rect(240, sy, 3, 4, stepCols[(s + 4) % stepCols.length]);
    }
    sign(116, 338, 'SANTA TERESA', '#24344d', '#ffe07a', 1);
  }

  function arcosDaLapa(g) {
    const { rect, frame, arch, line, sign, ink } = g;
    // Iconic white double-tiered colonial Arcos da Lapa Aqueduct (x=246..548, y=246..356)
    // Upper tier deck & parapet carrying the yellow Santa Teresa Bondinho tram
    rect(246, 246, 302, 54, '#f5efe4');
    rect(246, 244, 302, 4, '#fff9eb');
    rect(246, 248, 302, 2, '#bfb6a6');
    // Subtle plaster weathering & cornice band
    rect(246, 298, 302, 58, '#ebe3d5');
    rect(246, 296, 302, 4, '#fff9eb');
    rect(246, 300, 302, 2, '#aba293');
    // Upper Roman arches
    for (let x = 266; x <= 530; x += 38) {
      arch(x, 298, 26, 40, '#5a6382', '#fff9eb', '#8f877b');
    }
    // Lower taller Roman arches
    for (let x = 266; x <= 530; x += 38) {
      arch(x, 356, 28, 48, '#2b3954', '#f5efe4', '#7d756b');
    }
    // Overhead trolley wire poles along aqueduct crown
    for (let x = 258; x <= 538; x += 56) {
      rect(x, 224, 2, 22, '#2d3b4d');
      rect(x - 3, 224, 8, 2, '#2d3b4d');
    }
    line(246, 226, 548, 226, '#2d3b4d');
    frame(368, 290, 56, 16, '#24344d');
    sign(396, 292, 'LAPA', '#1f8f4e', '#ffe07a', 1);
  }

  function copacabanaSkyline(g) {
    const { rect, frame, block, arch, sign } = g;
    // Pastel tropical beachfront high-rises framing Copacabana Palace (x=554..892)
    const towers = [
      [554, 232, 42, 124, '#e8d8c3', '#968775'],
      [600, 214, 42, 142, '#f2cfa5', '#a6825b'],
      [790, 224, 44, 132, '#d5e3e0', '#7c9491'],
      [838, 240, 48, 116, '#f2d9c9', '#9c8070']
    ];
    for (let i = 0; i < towers.length; i++) {
      const [x, y, w, h, face, side] = towers[i];
      block(x, y, w, h, face, side, '#fff6dc', 9);
      for (let wy = y + 10; wy < y + h - 12; wy += 11) {
        for (let wx = x + 5; wx < x + w - 7; wx += 9) {
          const lit = hash(wx, wy) > 0.34;
          rect(wx, wy, 6, 6, lit ? (hash(wy, wx) > 0.5 ? '#ffe07a' : '#f7b060') : '#2d4059');
        }
      }
    }

    // Grand Art Deco Copacabana Palace Hotel centerpiece (x=644..786, y=246..356)
    block(644, 246, 142, 110, '#f7f1e3', '#a69c8d', '#ffffff', 12);
    // Stepped classical roofline & pediment
    block(686, 232, 58, 15, '#fff9eb', '#b0a696', '#ffffff', 6);
    rect(644, 286, 142, 4, '#cfc5b4');
    rect(644, 284, 142, 2, '#ffffff');
    rect(644, 322, 142, 3, '#cfc5b4');
    // Arched luxury hotel balconies glowing warm gold
    for (let x = 656; x <= 774; x += 17) {
      arch(x, 282, 11, 22, '#24344d', '#ffffff');
      rect(x - 3, 268, 6, 12, '#ffe07a');
      arch(x, 318, 11, 22, '#24344d', '#ffffff');
      rect(x - 3, 304, 6, 12, '#ffd26b');
      arch(x, 354, 12, 24, '#24344d', '#f5e8d0');
      rect(x - 3, 338, 6, 14, '#f7b85c');
    }
    // Terracotta hotel canopy accents
    rect(644, 244, 142, 3, '#cc5b3e');
    sign(715, 234, 'COPACABANA', '#24344d', '#ffe07a', 1);
  }

  function bayAndBeach(g) {
    const { rect, ctx, line, oval, poly, frame, sign, ink } = g;
    // Turquoise Atlantic Ocean & Guanabara Bay (y=356..428)
    const waterBands = [
      '#135875', '#176e8c', '#1c859e', '#229dad',
      '#32b5ba', '#4ec9c4', '#72dbd0'
    ];
    for (let y = 356; y <= 428; y++) {
      const idx = Math.min(waterBands.length - 1, Math.floor((y - 356) / 11));
      rect(0, y, 1280, 1, waterBands[idx]);
      if (idx > 0 && (y - 356) % 11 < 4) {
        for (let x = 0; x < 1280; x += 20) {
          if (hash(x, y) < 0.45) rect(x, y, 12, 1, waterBands[idx - 1]);
        }
      }
    }
    // Ocean swell ripples
    for (let i = 0; i < 1100; i++) {
      const x = round(hash(i, 71) * 1280);
      const y = 360 + round(hash(i, 23) * 62);
      ctx.globalAlpha = i % 3 ? 0.24 : 0.14;
      rect(x, y, 4 + (i % 16), 1, i % 2 ? '#a8f0e4' : '#0e4259');
    }
    // Golden sunset shimmer path on open bay water
    for (let i = 0; i < 180; i++) {
      const u = hash(i, 83);
      const x = 478 + (hash(i, 17) - 0.5) * (46 + u * 150);
      ctx.globalAlpha = 0.52 - u * 0.34;
      rect(x, 360 + u * 60, 4 + (i % 14), 1, '#ffe89c');
    }
    ctx.globalAlpha = 1;
    line(0, 356, 1280, 356, '#f7c986');

    // Rolling white Atlantic surf foam edge (y=420..434)
    for (let x = 0; x < 1280; x += 6) {
      const wave = round(Math.sin(x * 0.032) * 3);
      rect(x, 422 + wave, 8, 5, '#e8fbf8');
      rect(x, 427 + wave, 8, 3, '#c7b897');
    }

    // Golden Copacabana Sand Beach (y=428..506)
    const sandBands = ['#f0d69c', '#edd091', '#e6c580', '#dbb770'];
    for (let y = 428; y <= 506; y++) {
      const idx = Math.min(sandBands.length - 1, Math.floor((y - 428) / 20));
      rect(0, y, 1280, 1, sandBands[idx]);
    }
    // Subtle sunlit sand grain speckles
    for (let i = 0; i < 1200; i++) {
      const x = round(hash(i, 19) * 1280);
      const y = 434 + round(hash(i, 61) * 68);
      rect(x, y, 2, 1, i % 2 ? '#fae6b8' : '#c9a45f');
    }

    // Lifeguard Tower (Posto 5) on the western-central beach (x=426..464, y=440..486)
    frame(432, 464, 24, 22, '#9e6238');
    rect(436, 466, 16, 18, '#6e4124');
    frame(428, 444, 32, 22, '#f5efe4');
    rect(432, 448, 24, 10, '#24344d');
    rect(434, 450, 20, 6, '#ffe07a');
    poly([[424, 444], [444, 434], [464, 444]], '#eb5367', ink);
    sign(444, 466, 'POSTO 5', '#25528a', '#fff6dc', 1);

    // Colorful Copacabana beach umbrellas & towels dotted across the golden sand
    const umbrellas = [
      [148, 464, '#eb5367', '#fff6dc'],
      [216, 474, '#1e9c89', '#ffe07a'],
      [304, 460, '#f2c84b', '#25528a'],
      [368, 478, '#eb5367', '#ffe07a'],
      [512, 466, '#1e9c89', '#fff6dc'],
      [718, 464, '#f58c42', '#fff6dc'],
      [898, 466, '#eb5367', '#fff6dc'],
      [968, 476, '#1f8f4e', '#f2c84b'],
      [1066, 462, '#25528a', '#ffe07a'],
      [1146, 474, '#eb5367', '#fff6dc'],
      [1222, 460, '#1e9c89', '#ffe07a']
    ];
    for (let i = 0; i < umbrellas.length; i++) {
      const [ux, uy, c1, c2] = umbrellas[i];
      // Sand shadow & towel
      ctx.globalAlpha = 0.22;
      oval(ux + 2, uy + 10, 12, 3, ink);
      ctx.globalAlpha = 1;
      rect(ux - 10, uy + 9, 20, 5, i % 2 ? c2 : c1);
      // Pole & striped canopy
      rect(ux, uy - 2, 2, 13, '#5c3c28');
      poly([[ux - 13, uy + 1], [ux, uy - 9], [ux + 13, uy + 1]], c1, ink);
      poly([[ux - 5, uy + 1], [ux, uy - 8], [ux + 5, uy + 1]], c2);
    }

    // Footvolley / Beach Volleyball Net on Copacabana sand (x=764..848, y=456..484)
    rect(764, 456, 3, 28, '#5c3c28');
    rect(846, 456, 3, 28, '#5c3c28');
    rect(766, 458, 80, 2, '#fff6dc');
    rect(766, 470, 80, 1, '#fff6dc');
    for (let nx = 770; nx < 846; nx += 6) {
      rect(nx, 460, 1, 10, '#e8e2d5');
    }
    rect(766, 464, 80, 1, '#e8e2d5');
    // Flying yellow footvolley ball above net
    oval(808, 449, 3, 3, '#f2c84b');
  }

  function cariocaSunburstMosaic(g, cx, cy) {
    const { rect, oval, line, ink } = g;
    // Festive emerald, gold & cobalt Carioca mosaic medallion at the heart of Copacabana Plaza
    oval(cx, cy, 94, 39, '#1a1d2b');
    oval(cx, cy, 90, 37, '#f7f2e8');
    oval(cx, cy, 82, 33, '#1f8f4e');
    oval(cx, cy, 76, 31, '#f2c84b');
    oval(cx, cy, 66, 27, '#f7f2e8');
    for (let i = 0; i < 16; i++) {
      const a = (Math.PI * 2 * i) / 16;
      const x1 = cx + round(Math.cos(a) * 28);
      const y1 = cy + round(Math.sin(a) * 12);
      const x2 = cx + round(Math.cos(a) * 66);
      const y2 = cy + round(Math.sin(a) * 27);
      line(x1, y1, x2, y2, i % 2 ? '#1e9c89' : '#25528a', 2);
      rect(x2 - 2, y2 - 1, 4, 2, '#1a1d2b');
    }
    oval(cx, cy, 34, 15, ink);
    oval(cx, cy, 32, 14, '#25528a');
    // Stylized golden globe band & stars inspired by Rio's crest
    line(cx - 24, cy + 2, cx + 24, cy - 2, '#fff6dc', 2);
    rect(cx - 10, cy - 6, 2, 2, '#ffe07a');
    rect(cx + 8, cy - 5, 2, 2, '#ffe07a');
    rect(cx - 2, cy + 5, 2, 2, '#ffe07a');
    rect(cx + 12, cy + 4, 2, 2, '#ffe07a');
    rect(cx - 14, cy + 4, 2, 2, '#ffe07a');
  }

  function copacabanaPromenadeAndPier(g) {
    const { rect, frame, shadow } = g;
    // Base Portuguese limestone promenade
    rect(0, 504, 1280, 216, '#f4efe4');

    // Sandstone seawall coping curb separating beach sand from promenade (y=504..516)
    rect(0, 504, 1280, 12, '#9e9688');
    rect(0, 504, 1280, 3, '#fff9eb');
    for (let x = 0; x < 1280; x += 26) {
      rect(x, 508, 24, 6, '#c7bfb0');
    }

    // Iconic Black-and-White Copacabana Wave Pavement (Calcadao) along y=516..672
    // Sinuous alternating black basalt & white limestone waves across the entire promenade
    for (let x = 0; x < 1280; x += 4) {
      const wave = Math.sin(x * 0.044) * 10;
      for (let band = 0; band < 5; band++) {
        const yTop = round(522 + band * 30 + wave);
        const yBot = Math.min(672, yTop + 14);
        const yStart = Math.max(516, yTop);
        if (yBot > yStart) {
          rect(x, yStart, 4, yBot - yStart, '#232633');
          // Subtle basalt stone texture flecks inside black wave
          if (((x >> 2) + band) % 3 === 0 && yStart + 3 < yBot) {
            rect(x + 1, yStart + 3, 2, 2, '#34394a');
          }
        }
      }
    }
    // Crisp Portuguese stone grout stippling across the white wave bands
    for (let y = 518; y < 672; y += 8) {
      for (let x = (y % 16 === 0 ? 4 : 12); x < 1280; x += 24) {
        if (hash(x, y) > 0.55) rect(x, y, 2, 1, '#cfc7b8');
      }
    }

    // Authentic Rio red-terracotta beachfront bicycle lane (Ciclovia) along y=674..694
    rect(0, 672, 1280, 2, '#232633');
    rect(0, 674, 1280, 20, '#b8493b');
    for (let x = 0; x < 1280; x += 28) {
      rect(x, 675, 26, 2, '#d46657');
    }
    // White painted ciclovia center dashes
    for (let x = 18; x < 1260; x += 46) {
      rect(x, 683, 18, 2, '#fff6dc');
    }
    rect(0, 694, 1280, 2, '#232633');

    // Warm sandstone flagstones along the bottom edge (y=696..720)
    for (let y = 696; y < 720; y += 12) {
      const off = ((y / 12) | 0) % 2 ? 12 : 0;
      for (let x = -off; x < 1280; x += 24) {
        rect(x, y, 23, 11, hash(x, y) > 0.5 ? '#d9ceb8' : '#c9bda6');
        rect(x, y, 22, 1, '#f2ead9');
      }
    }

    // Carioca Sunburst Plaza Mosaic at center of Copacabana Promenade
    cariocaSunburstMosaic(g, 630, 616);

    // Arpoador Timber Beach Pier jutting onto the golden sand (x=582..678, y=452..524)
    shadow(634, 486, 54, 24);
    frame(582, 452, 96, 70, '#5e3c24');
    for (let i = 0; i < 10; i++) {
      rect(584, 454 + i * 7, 92, 6, i % 2 ? '#b8824d' : '#cfa06b');
      rect(584, 454 + i * 7, 92, 1, '#f2d3a2');
      rect(588, 457 + i * 7, 2, 2, '#3d281a');
      rect(670, 457 + i * 7, 2, 2, '#3d281a');
    }
    for (const x of [582, 676]) {
      for (const y of [450, 482, 512]) {
        frame(x - 4, y - 4, 10, 16, '#1e9c89');
        rect(x - 3, y - 3, 8, 3, '#ffe07a');
      }
    }
  }

  function promenadeDetails(g) {
    const { rect, frame, poly, line, sign, cluster, p, ink } = g;
    // Coastal wooden & rope balustrade along the beach curb (opening for Pier x=582..678)
    const spans = [[14, 578], [682, 1266]];
    for (let s = 0; s < spans.length; s++) {
      const [left, right] = spans[s];
      rect(left, 498, right - left, 3, ink);
      rect(left, 498, right - left, 1, '#f5e8d0');
      for (let x = left; x < right; x += 32) {
        frame(x, 496, 6, 18, '#8f623c');
        rect(x + 1, 497, 4, 2, '#ffe07a');
      }
    }
    sign(630, 442, 'ARPOADOR', '#1e9c89', '#ffe07a', 1);

    // Festive Carnival bunting strung across Lapa Samba Plaza left edge (x=18..258)
    line(18, 520, 258, 520, ink, 1);
    const buntingCols = ['#f2c84b', '#1f8f4e', '#eb5367', '#25528a', '#ffe07a', '#1e9c89'];
    for (let i = 0; i < 16; i++) {
      const bx = 22 + i * 15;
      const sag = round(Math.sin((i / 15) * Math.PI) * 5);
      poly([[bx, 521 + sag], [bx + 12, 521 + sag], [bx + 6, 530 + sag]], buntingCols[i % buntingCols.length], ink);
    }

    // Lush tropical hibiscus & bougainvillea flowerbeds framing the bottom promenade edge
    for (const fx of [18, 298, 548, 732, 1054, 1262]) {
      for (let j = -2; j <= 2; j++) {
        cluster(fx + j * 10, 714 + (j & 1) * 2, 9, p.leaves, fx + j);
        cluster(fx + j * 8, 715, 5, p.flowers, fx + j + 3);
      }
    }
  }

  PC.SceneComposer.defineBackdrop('rio', (composer, cfg) => {
    const draw = ctx => PC.StreetKit.painter(ctx, cfg.palette);
    composer.pass(1, 'tropical sunset sky, Corcovado, Sugarloaf, Guanabara Bay and Copacabana beach', ctx => {
      const g = draw(ctx);
      sky(g);
      corcovadoAndChrist(g);
      sugarloafAndUrca(g);
      bayAndBeach(g);
      copacabanaPromenadeAndPier(g);
    });
    composer.pass(2, 'Santa Teresa colonial hillside, Selaron steps, Arcos da Lapa and Copacabana skyline', ctx => {
      const g = draw(ctx);
      santaTeresaAndSelaron(g);
      arcosDaLapa(g);
      copacabanaSkyline(g);
    });
    composer.pass(3, 'beachfront balustrade, Carnival bunting and tropical hibiscus flowerbeds', ctx => {
      promenadeDetails(draw(ctx));
    });
  });
})(window);
