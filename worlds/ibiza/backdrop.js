/* Eivissa, looking across the water toward the white lanes of Dalt Vila. */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const hash = PC.MathUtils.hash2D;
  const round = Math.round;

  function sky(g) {
    const { ctx, rect, cloud, poly, line, oval } = g;
    ['#317fc5', '#388ed2', '#429ddc', '#4baae2', '#62b7ea', '#78c5ee', '#8ed3f2',
      '#a6dff2', '#c1ebf5', '#d6f5f0'].forEach((color, i) => {
      rect(0, i * 18, 1280, 19, color);
      if (i) PC.DrawUtils.drawDitherSeam(ctx, 0, i * 18 - 4, 1280, 4, color, 0.6);
    });
    PC.SkyWaterKit.drawCelestialGlow(ctx, 832, 81, [
      { rx: 101, ry: 94, col: '#fff3bb', alpha: 0.10 },
      { rx: 68, ry: 67, col: '#fff5bc', alpha: 0.14 },
      { rx: 44, ry: 44, col: '#fff9bc', alpha: 0.24 }
    ]);
    oval(832, 81, 30, 30, '#fffdde');
    const chalk = ['#9ccfe7', '#def0f0', '#ffffeb'];
    for (const [x, y, w] of [[65, 109, 122], [228, 75, 51], [495, 98, 86], [603, 64, 47],
      [699, 145, 80], [922, 131, 78], [1146, 79, 51], [1280, 86, 93]]) cloud(x, y, w, chalk, x);
    // A receding headland between the town and the open channel.
    poly([[0, 132], [211, 119], [392, 148], [508, 121], [547, 138], [611, 119],
      [655, 140], [705, 150], [765, 192], [848, 206], [862, 214], [0, 235]], '#72a8bb');
    poly([[0, 151], [312, 155], [495, 179], [601, 146], [661, 181], [693, 169],
      [787, 213], [836, 215], [857, 230], [0, 236]], '#538c9c');
    for (let i = 0; i < 172; i++) {
      const x = 515 + round(hash(i, 88) * 220), y = 179 + round(hash(i, 33) * 47);
      if (x > 660 + (y - 180) * 1.7) continue;
      rect(x, y, 5 + i % 7, 4, '#cfdbce');
      rect(x, y, 6 + i % 6, 1, '#fffada');
      line(x + 6, y + 1, x + 6, y + 3, '#618193');
    }
  }

  function islets(g) {
    const { poly, rect, line } = g;
    // Compressed panorama of Es Vedra's two walls and Es Vedranell.
    poly([[924, 187], [959, 170], [974, 157], [990, 152], [1007, 126], [1015, 86], [1026, 94],
      [1031, 111], [1046, 80], [1071, 60], [1085, 63], [1092, 94], [1104, 119], [1113, 107],
      [1123, 119], [1136, 158], [1173, 189]], '#476388');
    poly([[960, 172], [1007, 126], [1015, 86], [1024, 107], [1014, 163], [1009, 143], [984, 169]], '#94a8b6');
    poly([[1027, 136], [1046, 80], [1071, 60], [1085, 63], [1074, 76], [1064, 104], [1047, 164],
      [1049, 109], [1038, 133]], '#a2a7ad');
    poly([[1038, 99], [1046, 80], [1071, 60], [1085, 63], [1061, 80], [1051, 110], [1052, 88]], '#d3bca8');
    poly([[1060, 156], [1084, 82], [1087, 126], [1077, 145], [1076, 127]], '#697c96');
    poly([[1090, 169], [1113, 107], [1123, 119], [1113, 120], [1097, 165]], '#a9abad');
    poly([[925, 187], [988, 163], [1012, 170], [1040, 153], [1072, 157], [1088, 148],
      [1136, 161], [1175, 187]], '#3c647d');
    poly([[1160, 188], [1181, 176], [1199, 149], [1209, 143], [1218, 158], [1233, 139],
      [1241, 158], [1249, 150], [1251, 177], [1279, 188]], '#56728d');
    poly([[1177, 179], [1209, 143], [1212, 151], [1204, 168], [1202, 158]], '#c0b49d');
    for (let i = 0; i < 56; i++) {
      const x = 1028 + round(hash(i, 35) * 83), y = 84 + round(hash(i, 37) * 81);
      if (Math.abs(x - 1072) * 1.8 < y - 75) line(x, y, x - 2, y + 8, i % 3 ? '#657892' : '#8d989f');
    }
    for (let i = 0; i < 110; i++) {
      const x = 927 + round(hash(i, 13) * 353);
      rect(x, 188 + round(hash(i, 19) * 9), 2 + (i % 14), 1, i % 2 ? '#79c6d3' : '#457aa6');
    }
  }

  function sea(g) {
    const { rect, ctx, line } = g;
    // Fill the wedge beneath the bluffs before the horizontal water bands.
    g.poly([[725, 174], [861, 174], [861, 231], [789, 207]], '#337eaa');
    const bands = ['#307aaa', '#287eb1', '#2387b6', '#2392ba', '#1a9abe', '#18a4c0',
      '#17acc2', '#1db3c4', '#30bfca', '#44cacc', '#57d4ce', '#76ded1', '#93e5d2', '#b5efda'];
    for (let y = 174; y <= 564; y++) {
      const start = y < 231 ? 747 + Math.floor((y - 174) * 1.8) : 0;
      const idx = Math.min(bands.length - 1, Math.floor((y - 174) / 28));
      rect(start, y, 1280 - start, 1, bands[idx]);
      if (idx > 0 && (y - 174) % 28 < 8) {
        for (let x = start; x < 1280; x += 19) {
          if (hash(x, y) < 0.45) rect(x, y, 12, 1, bands[idx - 1]);
        }
      }
    }
    for (let i = 0; i < 2800; i++) {
      const x = round(hash(i, 91) * 1280), y = 175 + round(hash(i, 14) * 360);
      if (y < 231 && x < 860 - (231 - y) * 2) continue;
      ctx.globalAlpha = i % 3 ? 0.27 : 0.16;
      rect(x, y, 3 + i % 17, i % 8 === 0 ? 2 : 1, i % 2 ? '#cafbe8' : '#09568a');
    }
    ctx.globalAlpha = 1;
    line(755, 174, 1280, 174, '#e9f9f3');
    islets(g);
    // Shimmering sun path on open water.
    for (let i = 0; i < 350; i++) {
      const u = hash(i, 88);
      const x = 825 + (hash(i, 13) - 0.5) * (44 + u * 140);
      ctx.globalAlpha = 0.64 - u * 0.52;
      rect(x, 181 + u * 265, 1 + i % 13, 1, '#fff9be');
    }
    ctx.globalAlpha = 1;
  }

  function beach(g) {
    const { rect, poly, line, p, ink, paving, frame, shadow } = g;
    paving(509);
    rect(0, 498, 905, 12, '#a0735e');
    rect(0, 498, 905, 3, p.light);
    for (let i = 0; i < 902; i += 18) rect(i, 502, 17, 6, '#d9aa83');
    for (let j = 0; j < 4; j++) {
      rect(0, 564 + j * 3, 902, 2, j % 2 ? '#edcf9e' : '#b98c6d');
      rect(0, 654 + j * 3, 902, 2, j % 2 ? '#edcf9e' : '#b98c6d');
    }
    // Dry sand, high water mark and a curved lip of foam.
    for (let x = 882; x < 1280; x++) {
      const y = shoreline(x);
      rect(x, 499, 1, y - 499, '#8ee4d4');
      rect(x, y - 11, 1, 12, '#beefda');
      rect(x, y - 2, 1, 4, '#fffee8');
      rect(x, y + 2, 1, 10, '#ebb978');
      rect(x, y + 12, 1, 720 - y - 12, '#ffe0a0');
    }
    for (let i = 0; i < 1100; i++) {
      const x = 890 + round(hash(i, 9) * 390), y = 498 + round(hash(i, 10) * 223);
      if (y > shoreline(x) + 12) rect(x, y, 2 + i % 3, 1, i % 2 ? '#f5c782' : '#fff2bc');
    }
    poly([[863, 498], [893, 498], [916, 542], [907, 578], [888, 720], [872, 720],
      [893, 548]], '#b98260', ink);
    line(872, 500, 901, 545, p.light, 3);
    line(901, 545, 879, 719, p.light, 3);
    // Coarse paving in the shade at the edge of the cafe.
    g.ctx.globalAlpha = 0.20;
    poly([[0, 528], [239, 528], [303, 569], [0, 597]], p.glass);
    g.ctx.globalAlpha = 1;
    g.ctx.save();
    g.ctx.translate(164,0);
    // Jetty runs from the walkable terrace into the channel.
    shadow(662, 465, 48, 17);
    frame(621, 435, 75, 76, '#754e40');
    for (let i = 0; i < 11; i++) {
      rect(622, 436 + 7 * i, 73, 6, i % 3 ? '#d59a64' : '#eab678');
      rect(622, 436 + 7 * i, 73, 1, p.light);
      for (const x of [625, 688]) rect(x, 439 + 7 * i, 2, 2, p.shade);
    }
    for (const x of [622, 693]) {
      for (const y of [431, 463, 497]) {
        frame(x - 4, y - 5, 10, 18, '#864f37');
        rect(x - 4, y - 4, 9, 3, '#ffdd9a');
      }
    }
    g.ctx.restore();
  }

  function shoreline(x) {
    return round(512 + 35 * Math.sin((x - 882) * 0.0076) + 4 * Math.cos(x * 0.055));
  }

  function headland(g) {
    const { poly, cluster, p, rect, line } = g;
    poly([[0, 185], [98, 174], [173, 147], [298, 134], [470, 146], [572, 213],
      [677, 249], [717, 319], [696, 358], [0, 393]], '#737852');
    for (let i = 0; i < 120; i++) {
      const x = round(hash(i, 77) * 684);
      const y = 159 + Math.abs(317 - x) * (x < 317 ? 0.12 : 0.32) + 50 * hash(i, 7);
      cluster(x, round(y), 9 + i % 12, p.leaves, i);
    }
    // Quay and its weathered reflection.
    rect(0, 334, 712, 34, '#e2c394');
    rect(0, 368, 712, 12, '#485e6c');
    rect(0, 368, 712, 2, '#ffedbb');
    for (let x = 0; x < 711; x += 14) {
      rect(x, 371, 13, 5, '#976f58');
      rect(x + 1, 377, 12, 2, '#629799');
      if (x % 42 === 0) rect(x, 365, 4, 9, p.outline);
    }
    for (let i = 0; i < 690; i++) {
      const x = round(hash(i, 94) * 700);
      rect(x, 381 + round(hash(i, 46) * 29), i % 11 + 1, 1, i % 3 ? '#2097ae' : '#83d8cb');
    }
    g.poly([[712, 365], [741, 343], [750, 346], [711, 380]], '#866958', p.outline);
    line(712, 365, 741, 343, p.light, 3);
    g.frame(736, 327, 7, 20, '#f5eed1');
    g.frame(735, 326, 9, 7, '#bb4740');
  }

  // Pigments alternate by house. Window and roof details follow the facade,
  // leaving the main silhouettes readable on the tightly terraced hillside.
  function house(g, x, base, w, h, seed) {
    const { rect, block, frame, cluster, line, p, ink } = g;
    const whites = ['#fff6db', '#fffceb', '#e6e8da', '#ffe9bd', '#eef6e6'];
    const colors = ['#276590', '#258381', '#e07546', '#34649f', '#327870'];
    const y = base - h, c = colors[(seed * 7) % colors.length];
    const side = seed % 3 ? '#89a4b5' : '#8291a5';
    block(x, y, w, h, whites[seed % 5], side, '#fffbe1', 5 + seed % 6);
    rect(x, y - 2, w + 1, 3, '#708699');
    rect(x, y - 2, w + 1, 2, seed % 5 === 0 ? '#d67f52' : '#fff9e4');
    if (seed % 2 === 0) {
      frame(x + 6, y - 10, 7, 9, '#fff8dc', side);
      rect(x + 6, y - 10, 7, 2, c);
    }
    const count = Math.max(1, Math.floor(w / 11));
    for (let j = 0; j < count; j++) {
      const cx = x + round(w * (j + 0.5) / count);
      for (let row = 0; row < Math.floor(h / 14); row++) {
        const top = y + 5 + 14 * row;
        frame(cx - 2, top, 6, 8, c);
        rect(cx, top + 1, 1, 6, side);
        if (j % 2 === 0) rect(cx - 4, top, 2, 8, c);
        if (seed % 3 === 0) {
          rect(cx - 4, top + 7, 10, 2, ink);
          for (let i = -3; i <= 3; i += 3) rect(cx + i, top + 4, 1, 4, ink);
        }
      }
    }
    for (let j = 0; j < 2; j++) rect(x + w + 2, y + j * 12 + 3, 2, 6, ink);
    if (seed % 4 === 1) {
      for (let i = 0; i < 4; i++) cluster(x + w - 1, y + 2 + 4 * i, 5 - i, p.flowers, seed + i);
    }
    if (seed % 7 === 0) line(x + 14, y - 2, x + 14, y - 13, ink);
  }

  function cathedral(g) {
    const { block, frame, rect, poly, arch, line, oval, p, ink } = g;
    // Nave and chapels, red terracotta roof, stepped Gothic buttresses.
    block(261, 109, 113, 45, '#e1b07e', '#9e735a', p.light, 18);
    poly([[257, 109], [288, 84], [365, 84], [391, 99], [374, 109]], '#ce6941', ink);
    for (let i = 0; i < 17; i++) line(292 + i * 4, 85, 306 + i * 4, 107, '#ef9361');
    poly([[257, 110], [287, 83], [312, 110]], '#f8d697', ink);
    line(258, 108, 287, 82, p.light, 2);
    oval(287, 100, 6, 6, '#86534f');
    oval(287, 100, 4, 4, '#fcd994');
    rect(286, 96, 2, 9, ink);
    rect(283, 100, 9, 1, ink);
    for (let j = 0; j < 6; j++) {
      const x = 263 + j * 18;
      frame(x, 112, 5, 42, p.stucco, '#98655e');
      rect(x, 111, 5, 2, p.light);
      arch(x + 10, 137, 8, 21, '#685352', p.light);
    }
    // Rectangular bell tower with double openings and a low pyramidal cap.
    block(314, 57, 39, 91, '#edc98a', '#ad7a59', p.light, 12);
    poly([[310, 57], [336, 34], [369, 49], [353, 57]], '#ab5335', ink);
    poly([[310, 57], [336, 34], [353, 57]], '#ec9154', ink);
    line(336, 24, 336, 36, ink, 2);
    rect(332, 28, 10, 2, ink);
    for (const x of [324, 342]) {
      arch(x, 90, 14, 24, '#543842', p.light);
      rect(x - 2, 74, 5, 9, '#b67c43');
      rect(x - 4, 81, 9, 3, '#ebad50');
    }
    for (const y of [58, 92, 98, 134]) {
      rect(311, y, 46, 4, '#956353');
      rect(311, y, 45, 2, '#fff3c9');
    }
    for (const x of [317, 331, 348]) rect(x, 64, 2, 27, '#fce3aa');
    for (const y of [65, 105]) rect(357, y, 5, 16, '#674650');
    oval(334, 116, 9, 9, '#815149');
    oval(334, 116, 7, 7, '#fff1c6');
    line(334, 116, 334, 111, ink);
    line(334, 116, 338, 117, ink);
    for (const x of [284, 374]) {
      frame(x, 133, 24, 20, p.stucco);
      arch(x + 12, 152, 13, 15, '#824848', p.light);
    }
  }

  function castle(g) {
    const { rect, block, frame, p, arch } = g;
    block(383, 125, 134, 45, '#d19868', '#966c5d', p.stucco, 10);
    for (let j = 0; j < 9; j++) arch(392 + j * 14, 154, 10, 19, '#6d514a', '#e4b27e');
    for (const [x, y, w] of [[385, 108, 28], [431, 93, 37], [497, 119, 22]]) {
      block(x, y, w, 166 - y, '#e3b780', '#855858', '#fff2c1', 10);
      for (let k = 0; k < w; k += 9) frame(x + k, y - 6, 6, 8, p.stucco, '#946058');
      rect(x, y + 4, w, 2, '#aa7455');
      arch(x + (w >> 1), y + 27, 9, 17, '#3d394a', p.light);
      rect(x + 6, y + 35, 3, 8, '#795458');
    }
    rect(448, 60, 2, 35, p.outline);
    rect(450, 61, 29, 15, '#cf4437');
    rect(450, 65, 29, 7, '#ffd45d');
  }

  function windmill(g) {
    const { poly, frame, rect, p, ink } = g;
    poly([[77, 192], [83, 140], [106, 140], [114, 192]], '#fff5ce', ink);
    poly([[99, 142], [106, 140], [114, 192], [102, 192]], '#a7a69b');
    poly([[79, 142], [94, 122], [110, 142]], '#b25136', ink);
    frame(88, 174, 10, 18, '#32758e');
    rect(90, 154, 7, 8, '#324964');
    rect(91, 154, 2, 8, p.shade);
  }

  function wall(g, x, y, endX, endY, height, lit) {
    const { line, poly, rect, p, ink } = g;
    const slope = (endY - y) / (endX - x);
    const color = lit ? '#d5a574' : '#996f62';
    poly([[x, y], [endX, endY], [endX + 7, endY + height], [x, y + height]], color, ink);
    for (let i = 0; i < (endX - x) * height / 45; i++) {
      const left = x + round(hash(i, x) * (endX - x - 7));
      const top = y + round((left - x) * slope) + 5 + 4 * Math.floor(hash(i, endX) * (height - 9) / 4);
      rect(left, top, 3 + i % 6, 2, lit ? (i % 2 ? '#e6bc82' : '#bd8e70') : (i % 2 ? '#ab7b64' : '#825b57'));
    }
    line(x, y, endX, endY, ink, 4);
    line(x, y, endX, endY, p.stucco, 3);
    line(x, y, endX, endY, p.light);
    line(x, y + height - 1, endX + 6, endY + height - 1, '#714e4b', 2);
    for (let i = x + 6; i < endX - 4; i += 17) rect(i, y + round((i - x) * slope) + 6, 3, 4, '#7b5952');
  }

  function bastions(g) {
    const { poly, frame, rect, line, p, ink } = g;
    for (const [x, y, ex, ey, h, lit] of [
      [179, 170, 281, 144, 34, true], [281, 144, 363, 157, 34, false],
      [363, 157, 448, 144, 32, true], [448, 144, 539, 173, 32, false],
      [69, 246, 160, 211, 43, true], [160, 211, 261, 246, 43, false],
      [261, 246, 369, 224, 43, true], [369, 224, 503, 261, 43, false],
      [503, 261, 592, 243, 42, true], [592, 243, 690, 297, 43, false]
    ]) wall(g, x, y, ex, ey, h, lit);
    for (const [x, y] of [[160, 211], [369, 224], [592, 243], [281, 144], [448, 144]]) {
      frame(x - 6, y - 18, 14, 19, p.stucco);
      rect(x - 2, y - 13, 4, 7, ink);
      poly([[x - 9, y - 18], [x, y - 26], [x + 9, y - 18]], p.roof, ink);
      line(x - 5, y, x, y + 9, '#af7c5f', 3);
    }
  }

  function gate(g) {
    const { rect, poly, block, frame, arch, line, sign, ink, p } = g;
    block(257, 267, 128, 58, '#b88862', '#745850', '#efc68e', 12);
    block(291, 247, 61, 80, '#efca92', '#915b51', '#fff6d0', 9);
    for (let j = 0; j < 4; j++) {
      rect(291, 254 + j * 8, 62, 2, '#bd8b66');
      rect(290 + 19 * j, 241, 6, 9, '#ffe6ad');
    }
    arch(321, 325, 42, 48, '#473344', '#ffe3aa');
    arch(324, 325, 28, 42, '#28435b', '#96644e');
    frame(313, 255, 17, 19, '#9e5950');
    rect(317, 259, 9, 8, p.stucco);
    for (const x of [279, 362]) {
      frame(x, 301, 12, 20, '#946355');
      rect(x + 3, 284, 6, 17, '#ffe1ab');
      rect(x + 3, 277, 6, 6, p.light);
    }
    poly([[302, 318], [339, 318], [377, 355], [279, 355]], '#e3b477', ink);
    for (let i = 0; i < 9; i++) rect(302 - i * 2, 320 + i * 4, 39 + i * 5, 1, '#b48968');
    for (const [x, ex] of [[300, 277], [338, 378]]) {
      line(x, 311, ex, 351, ink, 5);
      line(x, 311, ex, 351, p.light, 3);
    }
    sign(321, 266, 'DALT VILA', '#774f46');
  }

  function oldTown(g) {
    const { ctx, p, cluster } = g;
    cathedral(g);
    castle(g);
    windmill(g);
    for (let row = 0; row < 4; row++) {
      let x = -12;
      while (x < 541 + row * 45) {
        const w = 23 + Math.floor(hash(x, row + 7) * 25);
        const h = 21 + Math.floor(hash(x, 13 + row) * 30);
        const y = round(211 + 31 * row + 0.00048 * (x - 296) ** 2 + 6 * Math.sin(x * 0.075));
        if (y < 342 && (row > 0 || x > 73 && x < 507)) {
          house(g, x, y, w, h, 25 + x + row * 5);
          if (x % 4 === 0) cluster(x + w, y - 5, 9, p.leaves, x);
        }
        x += w + 3;
      }
    }
    for (let i = 0; i < 28; i++) {
      const x = 596 + i * 4;
      cluster(x, 224 + round((x - 596) * 0.57), 10 + i % 6, p.leaves, 3 * i);
    }
    for (let i = 0; i < 26; i++) {
      const x = 116 + i * 5;
      cluster(x, 184 - round((x - 116) * 0.20) + i % 4, 7 + i % 6, p.leaves, x);
    }
    bastions(g);
    // Cypress gardens trace the foot of the upper wall, breaking up the
    // straight transition to the whitewashed lower roofs.
    for (const [x, y, count] of [[168, 202, 4], [256, 185, 4], [368, 192, 3], [468, 184, 7], [542, 207, 6]]) {
      for (let i = 0; i < count; i++) cluster(x + i * 6, y + round(i * 1.5), 6 + i % 4, p.leaves, i);
    }
    for (let i = 0; i < 21; i++) {
      const x = i * 32 + 6;
      cluster(x, round(279 + Math.cos(i * 3) * 10 + x * 0.049), 11 + i % 4, p.leaves, i);
    }
    for (const x of [33, 135, 235, 388, 416, 568, 602]) PC.FoliageKit.drawCypress(ctx, x, 276, 16, x, p, 'olive');
    gate(g);
  }

  function marina(g) {
    const { block, rect, awning, frame, p, sign, line, cluster } = g;
    const names = ['BAR', 'GELATO', 'FISH', 'TAPAS', 'PAN', 'CAFE', 'FERRY', 'SAIL', 'PORT', 'TAXI', 'BOATS', 'DIVE'];
    for (let i = 0; i < names.length; i++) {
      const x = i < 5 ? i * 52 - 3 : 386 + (i - 5) * 46;
      const w = i < 5 ? 50 : 44;
      const col = ['#1e6e8c', '#b84948', '#297467'][i % 3];
      house(g, x, 352, w, 47 + i * 21 % 28, i + 4);
      if (i===0 || i===3 || i===6 || i===8) {
        const shade=i%2?'#e99b56':'#e3d3ad';
        block(x,319,w,34,shade,p.shade,p.light,3);
        for(let j=0;j<2;j++){
          const cx=x+13+20*j;
          g.arch(cx,352,17,26,p.glass,p.light);
          rect(cx-5,335,10,14,j?'#62afaf':'#fdb566');rect(cx,335,1,15,p.glass);
        }
        if(i===3||i===6){
          frame(x-2,315,w+4,5,p.light);
          for(let j=0;j<5;j++)cluster(x+4+10*j,314,5,p.flowers,j);
        } else sign(x+round(w/2),312,names[i],col);
        continue;
      }
      frame(x + 3, 332, w - 6, 21, p.glass);
      rect(x + 5, 341, w - 12, 10, '#547892');
      rect(x + 15, 337, 2, 15, p.light);
      rect(x + 31, 337, 2, 15, p.light);
      awning(x + 3, 329, w - 2, 7, col);
      if (i < 10) sign(x + round(w / 2), 318, names[i], col);
      if (i % 4 === 1) cluster(x + 2, 312, 6, p.flowers, i);
    }
    for (const x of [48, 146, 429, 570]) {
      PC.FoliageKit.drawPalm(g.ctx, x, 332, 32, x + 3, {
        palmFrondDark: p.leaves[0], palmFrondMid: p.leaves[1], palmFrondLight: p.leaves[3]
      });
    }
    // Fish market canopy and timber boarding stage.
    block(609, 351, 80, 7, '#bd855a', p.shade, p.light, 6);
    for (const x of [611, 650, 688]) {
      rect(x, 327, 3, 25, p.outline);
      line(x, 326, x + 9, 314, p.glass);
    }
    awning(610, 320, 85, 10, '#237990');
    sign(650, 310, 'MERCAT', '#166c70');
  }

  function botafoc(g) {
    const { rect, frame, block, line, poly, ink, p, cluster } = g;
    poly([[1062, 301], [1109, 281], [1156, 277], [1179, 262], [1229, 261],
      [1280, 274], [1280, 307], [1203, 306]], '#836f62', ink);
    for (let i = 0; i < 110; i++) {
      const x = 1085 + round(hash(i, 9) * 200);
      const y = round(288 + hash(i, 28) * 12);
      const w = 4 + i % 8;
      poly([[x, y], [x + w, y - 6], [x + w + 5, y], [x + 4, y + 6]], i % 2 ? '#b49272' : '#937468', '#674e50');
      line(x, y, x + w, y - 6, '#e2c593', 2);
    }
    block(1163, 259, 68, 24, '#fff4d6', '#94a0a6', p.light, 9);
    for (let x = 1167; x < 1230; x += 13) frame(x, 266, 6, 12, '#4c828e');
    rect(1161, 256, 73, 5, p.roof);
    poly([[1178, 274], [1182, 233], [1198, 233], [1203, 274]], p.light, ink);
    poly([[1192, 274], [1193, 234], [1198, 234], [1203, 274]], '#9cb2b8');
    frame(1177, 231, 27, 5, p.stucco);
    frame(1184, 218, 13, 14, '#ffca64');
    rect(1189, 218, 2, 14, ink);
    for (let x = 1178; x <= 1203; x += 4) rect(x, 226, 1, 6, ink);
    poly([[1181, 219], [1190, 210], [1199, 219]], '#d23735', ink);
    rect(1190, 207, 1, 6, ink);
    rect(1187, 246, 4, 8, p.glass);
    for (const x of [1128, 1148, 1235, 1256, 1273]) cluster(x, 279, 12, p.leaves, x);
    for (let i = 0; i < 40; i++) rect(1092 + hash(i, 16) * 193, 307 + i % 10, 9, 1, '#7ad3cd');
  }

  function moorings(g) {
    const { line, rect, poly, p, ink, ctx } = g;
    for (let i = 0; i < 4; i++) {
      const x = 507 + i * 57, y = 393 + round(Math.sin(i * 11) * 8);
      const color = i % 2 ? p.roof : '#295d84', h = 31 + i * 11 % 23;
      for (let j = 0; j < 14; j++) {
        ctx.globalAlpha = 0.53 - j * 0.028;
        rect(x - 15 + hash(i, j) * 17, y + 7 + j, 8 + j % 14, 1, j % 2 ? p.light : color);
      }
      ctx.globalAlpha = 1;
      line(x - 15, y, x - 35, 369, '#48616a');
      line(x, y - h, x, y, ink, 2);
      line(x + 1, y - h, x + 1, y - 5, p.light);
      line(x, y - h + 8, x - 19, y - 5, '#775e50');
      line(x + 1, y - h + 7, x + 20, y - 6, '#775e50');
      poly([[x + 2, y - h], [x + 15, y - h + 3], [x + 2, y - h + 6]], color);
      poly([[x - 23, y - 3], [x + 24, y - 3], [x + 14, y + 6], [x - 18, y + 6]], p.light, ink);
      rect(x - 18, y + 2, 35, 3, color);
      rect(x - 9, y - 8, 17, 5, p.light);
      rect(x - 7, y - 7, 13, 3, ink);
      rect(x - 25, y + 7, 50, 1, '#cffff0');
    }
  }

  function cafe(g) {
    const { rect, frame, block, line, arch, awning, cluster, p, ink, sign, shadow } = g;
    shadow(123, 550, 154, 17);
    block(-12, 396, 248, 147, '#fff5da', '#88acb6', '#fffce8', 26);
    block(-13, 375, 121, 93, '#fff9e4', '#83a0a5', '#fffaf0', 16);
    rect(0, 529, 237, 14, '#276b99');
    for (let i = 0; i < 26; i++) {
      const x = i * 9;
      rect(x, 374 + (i < 12 ? 0 : 22), 8, 3, '#d68155');
      rect(x, 374 + (i < 12 ? 0 : 22), 5, 1, '#ffc685');
    }
    for (const x of [27, 78, 135, 199]) {
      const y = x < 100 ? 391 : 411;
      frame(x - 10, y, 21, 33, '#34678e');
      for (const dx of [-8, 13]) {
        frame(x + dx - 7, y, 10, 33, '#307ea1');
        for (let j = 0; j < 9; j++) rect(x + dx - 6, y + 4 + j * 3, 8, 1, '#69b7bd');
      }
      rect(x - 3, y, 7, 32, p.glass);
      rect(x - 22, y + 22, 45, 2, ink);
      rect(x - 23, y + 34, 47, 5, '#b6a893');
      for (let j = -20; j <= 20; j += 4) rect(x + j, y + 23, 1, 11, ink);
      for (let j = -2; j <= 2; j++) cluster(x + j * 7, y + 30, 5, j % 2 ? p.leaves : p.flowers, j + x);
    }
    for (const x of [29, 86, 145, 203]) {
      arch(x, 541, 45, 62, '#21587a', '#dad3b3');
      frame(x - 15, 505, 31, 37, '#214265');
      rect(x - 10, 508, 20, 26, '#b07250');
      for (let i = 0; i < 4; i++) rect(x - 9, 511 + i * 6, 18, 2, '#ffd681');
      rect(x - 1, 507, 3, 33, ink);
    }
    for (let i = 0; i < 5; i++) {
      const x = i * 58;
      rect(x - 3, 483, 9, 56, '#fff8d5');
      rect(x + 5, 483, 3, 56, '#c1a98f');
      frame(x - 4, 532, 13, 10, '#4888a0');
    }
    awning(3, 470, 236, 16, '#22659a');
    sign(116, 455, 'EIVISSA', '#1a5778', p.light, 2);
    sign(29, 457, 'CAFE', '#b0454f');
    sign(181, 457, 'TAPAS', '#b0454f');
    for (let i = 0; i < 48; i++) {
      const x = 227 + round(12 * Math.sin(i * 5)) - round(Math.max(0, 13 - i) * 5);
      const y = 387 + round(i * 1.8) + i % 7;
      cluster(x, y, 9 - Math.floor(i / 11), i % 3 ? p.flowers : p.leaves, i);
    }
    line(0, 548, 236, 548, '#966855', 3);
    line(0, 552, 234, 552, '#fff7d3', 3);
  }

  function quay(g) {
    const { line, frame, rect, sign, cluster, p, ink, ctx } = g;
    const {steps,bricks,bloom,bunting,fence}=PC.QuayKit.detail(g);
    const flags=['#d65042',p.light,'#21839f','#efaa27'];
    // Sandstone ramp over the moat, with casemates under the landing.
    g.poly([[210,365],[379,365],[550,500],[548,524],[271,524],[226,436]],'#ae7358',ink);
    for(let i=0;i<33;i++){
      const x=264+round(i*.45),y=378+i*4;
      bricks(x,y,73+round(i*3),5,'#c48b68','#955e46',i);
    }
    g.poly([[260,369],[284,369],[332,501],[272,501]],'#885240',ink);
    g.poly([[260,369],[272,369],[292,501],[271,501]],'#dea074',ink);
    for(let i=0;i<18;i++){
      const a=371+i*9,b=376+i*7;
      bricks(a-25,b,33,129-i*7,'#dca279','#905a4d',i);
    }
    for(let a=339;a<490;a+=47){
      g.arch(a,501,36,39,'#654344','#fad997');
      for(let j=-11;j<=11;j+=4) rect(a+j,479,2,21,ink);
    }
    g.poly([[248,366],[378,366],[544,491],[414,491]],'#f1bc83',ink);
    steps(292,368,84,26,6,'#e8ac71','#fff4c6','#98604c');
    for(let i=0;i<6;i++){
      const a=283+i*26,b=372+i*22;
      bloom(a-17,b+4,29);bloom(a+100,b+3,22);
    }
    fence(553,505,778,505,8,16);
    for(const a of [560,766,872])frame(a,434,4,69,'#bd794b');
    bunting(562,435,768,435,15,19,flags);
    bunting(768,435,874,435,7,14,flags);
    sign(754,469,'LA SAVINA','#216b77');
    // A diagonal line of vendor stalls, crates of oranges, herbs and sardines.
    for(const [x,y,name,col] of [[326,581,'FISH','#137795'],[426,612,'FRUIT','#d85e39'],[526,643,'HERBS','#208163']]){
      g.shadow(x+30,y,56,9);
      g.block(x-2,y-63,82,58,'#fff1cb','#bd7851','#fff9d8',6);
      frame(x+4,y-52,70,43,'#30415a');
      for(let i=0;i<7;i++){
        const a=x+8+i*9;
        rect(a,y-43,2,14,'#f8d595');
        g.oval(a,y-30,3,5,flags[i%4]);
      }
      g.awning(x-7,y-60,94,13,col);
      sign(x+38,y-74,name,col);
      g.block(x,y-17,77,17,'#bb7240','#874635','#ffe0a4',5);
      for(let k=0;k<3;k++){
        frame(x+k*25,y-20,25,12,'#5e3b32');
        for(let j=0;j<9;j++){
          const a=x+4+k*25+(j%4)*5,b=y-12-Math.floor(j/4)*5;
          g.oval(a,b,name==='FISH'?4:3,2,(name==='FISH'?['#78b7ca','#c4f7f4']:name==='FRUIT'?['#ffb32a','#ed5728']:['#b3d945','#4e9352'])[j%2]);
          rect(a,b-1,2,1,p.light);
        }
      }
      bloom(x-26,y,24);
    }
    // Bougainvillea terrace steps and the boardwalk to the surf.
    PC.Craft.path(ctx,[[897,641],[989,611],[1110,595],[1288,617]],34,'wood');
    steps(45,687,101,8,-3);
    for(const x of [165,302,451,675,801])bloom(x,719,112);
    // A pair of kayaks on the sand and splashes of beach grass.
    for (const [x, y, color] of [[1052, 579, '#e57542'], [1190, 561, '#298eaa']]) {
      g.shadow(x + 3, y, 28, 4);
      g.poly([[x - 30, y], [x - 20, y - 7], [x + 17, y - 5], [x + 28, y],
        [x + 10, y + 4], [x - 19, y + 3]], color, ink);
      g.oval(x - 3, y - 1, 11, 3, p.glass);
      line(x - 10, y - 6, x + 10, y + 6, p.light, 2);
    }
    for (const x of [920, 936, 1124, 1149, 1163]) {
      for (let i = -5; i < 6; i++) line(x, 717, x + 3 * i, 690 + i * i, p.leaves[Math.abs(i) % 4], 3);
    }
    for (const x of [8, 316, 791, 1256]) {
      PC.FoliageKit.drawPine(ctx, x, 713, 13, x, p);
      for (let j = -3; j < 4; j++) cluster(x + j * 11, 714 + j % 3, 12, p.leaves, j);
      for (let j = -4; j < 5; j++) cluster(x + 8 * j, 714 + j % 5, 7, p.flowers, j);
    }
    for (const x of [1073, 1140]) {
      const color = x === 1073 ? '#4587ae' : '#ef7357';
      g.poly([[x, 669], [x + 51, 670], [x + 35, 691], [x - 16, 690]], color, '#b88165');
      for (let i = 0; i < 3; i++) line(x + 7 + i * 14, 670, x - 8 + i * 14, 689, p.light, 3);
    }
  }

  const pack = PC.Worlds.ibiza;
  pack.shoreline = shoreline;
  PC.SceneComposer.defineBackdrop('ibiza', (composer, cfg) => {
    const draw = ctx => PC.StreetKit.painter(ctx, cfg.palette);
    composer.pass(1, 'islands, channel and beach', ctx => {
      const g = draw(ctx);
      sky(g);
      sea(g);
      headland(g);
      beach(g);
    });
    composer.pass(2, 'fortifications, lighthouse and fishing port', ctx => {
      const g = draw(ctx);
      oldTown(g);
      marina(g);
      botafoc(g);
      moorings(g);
      cafe(g);
    });
    composer.pass(3, 'terrace furniture and quay rail', ctx => quay(draw(ctx)));
  });
})(window);
