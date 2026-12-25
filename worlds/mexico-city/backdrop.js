/* The Valley of Mexico in late afternoon. All coordinates are native pixels. */
(function (global) {
  'use strict';
  const PC = global.PixelCity;
  const hash = PC.MathUtils.hash2D;
  const round = Math.round;

  function valley(g) {
    const { ctx, rect, oval, poly, line, cloud } = g;
    const sky = ['#7771ad', '#9779ad', '#bb80a7', '#da88a0', '#ee9294', '#fb9e88',
      '#ffae80', '#ffbb81', '#ffcc88', '#ffdc98', '#ffe7ad'];
    sky.forEach((col, i) => {
      rect(0, i * 18, 1280, 20, col);
      if (i) PC.DrawUtils.drawDitherSeam(ctx, 0, i * 18 - 4, 1280, 4, col, 0.6);
    });
    PC.SkyWaterKit.drawCelestialGlow(ctx, 557, 124, [
      { rx: 117, ry: 104, col: '#ffcd83', alpha: 0.15 }, { rx: 82, ry: 76, col: '#ffcd83', alpha: 0.22 },
      { rx: 60, ry: 55, col: '#ffe695', alpha: 0.35 }, { rx: 45, ry: 45, col: '#fff2ae', alpha: 0.52 }
    ]);
    oval(557, 124, 37, 37, '#fff7c9');
    const peach = ['#e98287', '#ffb089', '#ffdb99'];
    for (const [x, y, w] of [[40, 77, 87], [269, 87, 67], [660, 69, 59], [862, 85, 86], [1270, 93, 73]]) {
      cloud(x, y, w, peach, x);
    }
    for (let i = 0; i < 70; i++) {
      const y = 41 + Math.floor(hash(i, 73) * 117);
      rect(hash(i, 51) * 1280, y, 11 + (i * 13) % 72, 1 + i % 2, y < 86 ? '#f4a198' : '#ffcf91');
    }
    PC.DrawUtils.drawMountainRidge(ctx, 0, 1280, 164, 17, '#da8990', 0.012, 233);
    // The long broken ridge of Iztaccihuatl and the steep, snow-streaked cone.
    poly([[663, 187], [785, 149], [827, 127], [851, 124], [885, 99], [900, 103], [929, 88],
      [947, 90], [982, 118], [999, 116], [1062, 167], [1085, 212], [676, 212]], '#ad7390');
    poly([[794, 154], [885, 99], [900, 103], [929, 88], [947, 90], [980, 117], [943, 102],
      [936, 121], [927, 103], [878, 129], [893, 110]], '#efaa99');
    poly([[859, 119], [885, 99], [900, 103], [929, 88], [947, 90], [964, 107], [942, 96],
      [932, 108], [928, 98], [895, 113], [882, 107]], '#ffdfb0');
    poly([[926, 179], [1035, 129], [1109, 69], [1130, 66], [1164, 99], [1211, 140],
      [1280, 163], [1280, 217], [924, 216]], '#90638a');
    poly([[933, 181], [1035, 129], [1109, 69], [1130, 66], [1116, 87], [1097, 102],
      [1058, 151], [1068, 124], [1021, 153], [1021, 144]], '#db8c8b');
    poly([[1033, 131], [1109, 69], [1130, 66], [1174, 108], [1138, 91], [1158, 129],
      [1126, 94], [1107, 119], [1114, 94], [1081, 128], [1099, 99], [1060, 125], [1074, 108]], '#eeb4aa');
    poly([[1068, 104], [1109, 69], [1130, 66], [1149, 87], [1127, 76], [1101, 99],
      [1109, 82]], '#ffebc2');
    for (let i = 0; i < 70; i++) {
      const x = 1005 + round(hash(i, 73) * 230), y = 107 + round(hash(i, 7) * 58);
      if (Math.abs(x - 1120) < y - 77) line(x, y, x + (x > 1120 ? 5 : -7), y + 9, i % 2 ? '#a66d8f' : '#c18295', 2);
    }
    PC.DrawUtils.drawMountainRidge(ctx, 0, 1280, 184, 19, '#835e82', 0.021, 249);
    PC.DrawUtils.drawMountainRidge(ctx, 0, 1280, 204, 14, '#674f75', 0.026, 296);
    for (let i = 0; i < 700; i++) rect(hash(i, 41) * 1280, 192 + hash(i, 18) * 58, 1 + i % 3, 1, '#f4ad88');
    PC.ArchKit.drawDistantSkyline(ctx, {
      x0: 0, x1: 1280, step: 8, baseY: 294, minH: 43, maxH: 101, seed: 483,
      windowCol: '#ffd791', windowProb: 0.42, coolWinCol: '#9c91ae',
      palettes: [
        { lit: '#d79285', shade: '#81576e' }, { lit: '#987387', shade: '#6f5676' },
        { lit: '#be8281', shade: '#725470' }, { lit: '#927592', shade: '#52466d' },
        { lit: '#b0777c', shade: '#724863' }
      ]
    });
    rect(0, 288, 1280, 149, '#87636a');
  }

  function boulevard({ rect, line, paving, p, ink }) {
    rect(0, 417, 1280, 72, '#b27570');
    rect(0, 419, 1280, 14, '#dc9f7b');
    for (let i = 0; i < 1280; i += 14) rect(i, 430, 13, 4, '#ffce90');
    rect(0, 435, 1280, 50, '#57465b');
    rect(0, 436, 1280, 3, '#3e3449');
    rect(0, 459, 1280, 1, '#d18963');
    for (let i = 0; i < 1280; i += 32) rect(i, 461, 19, 1, '#ebac78');
    for (const x of [269, 628, 981]) {
      for (let j = 0; j < 8; j++) rect(x + (j - 4) * (x < 500 ? -1 : 1), 439 + j * 6, 36, 3, '#ebc394');
      for (const sx of [x - 3, x + 39]) line(sx, 438, sx, 483, '#be9482');
    }
    rect(0, 484, 1280, 6, ink);
    for (let i = 0; i < 1280; i += 19) rect(i, 485, 18, 4, i % 2 ? p.light : p.roof);
    paving(490);
  }

  function tower(g, x, y, w, base, glass, steel, face, spacing = 6) {
    const { block, rect } = g;
    block(x, y, w, base - y, face, steel, '#ffbe8d', 9);
    for (let yy = y + 4; yy < base - 2; yy += spacing) {
      rect(x + 2, yy, w - 3, spacing - 2, glass);
      for (let j = x + 3; j < x + w - 4; j += 5) {
        const k = hash(j, yy);
        rect(j, yy, 3, spacing - 3, k > 0.76 ? '#ffd683' : (k > 0.39 ? face : steel));
      }
      rect(x + w + 2, yy - 2, 5, 1, glass);
    }
    rect(x + 1, y + 1, 2, base - y - 2, '#ffb783');
  }

  function reforma(g) {
    const { rect, line, poly, block, sign, ink } = g;
    const blue = ['#433a5b', '#504364', '#8e7c97'];
    const rose = ['#734860', '#573b58', '#be7a7c'];
    for (const [x, y, w] of [[-12, 136, 38], [31, 122, 26], [72, 169, 57], [150, 102, 43],
      [206, 154, 34], [250, 121, 47], [454, 166, 26], [490, 177, 34], [905, 164, 32], [1205, 171, 39]]) {
      tower(g, x, y, w, 303, ...(x % 3 ? blue : rose), 7);
    }
    // Slanted Reforma tower and diamond lattice of the adjacent office block.
    poly([[152, 102], [193, 67], [202, 81], [202, 107], [194, 102]], '#554667', ink);
    for (let j = 0; j < 6; j++) line(157 + j * 6, 101, 192, 72 + j * 5, '#cc8880');
    for (let i = 0; i < 4; i++) {
      line(251, 123 + i * 30, 296, 153 + i * 30, '#ffbd88');
      line(296, 123 + i * 30, 251, 153 + i * 30, '#cf9d8b');
    }
    g.ctx.save();
    g.ctx.translate(-79, 0);
    // The setbacks and radio mast of the Torre Latinoamericana.
    for (const [x, y, w, base] of [[390, 186, 62, 281], [398, 116, 46, 186],
      [404, 93, 34, 116], [409, 78, 24, 93], [414, 68, 15, 78]]) {
      tower(g, x, y, w, base, '#343653', '#423955', '#8b8794', 5);
      rect(x - 1, y, w + 3, 2, '#ffda9e');
    }
    block(418, 59, 9, 9, '#ffc678', '#794457', '#ffe5ad', 3);
    line(424, 22, 424, 62, ink, 2);
    for (let j = 0; j < 4; j++) {
      rect(421, 38 + j * 6, 7, 2, ink);
      rect(424, 26 + j * 8, 1, 5, '#ff8653');
    }
    sign(422, 173, 'LATINO', '#69354f');
    g.ctx.restore();
  }

  function cornice(g, x, y, w, stone = '#f6c796') {
    const { rect, ink, p } = g;
    rect(x - 2, y, w + 5, 5, ink);
    rect(x - 2, y + 1, w + 5, 1, p.light);
    rect(x - 1, y + 2, w + 3, 2, stone);
    for (let j = 1; j < w; j += 5) rect(x + j, y + 4, 2, 2, stone);
  }

  function column(g, x, top, base, w, color) {
    const { frame, rect, p } = g;
    frame(x, top, w, base - top, color);
    rect(x + 1, top + 1, 2, base - top - 2, p.light);
    rect(x + w - 3, top + 2, 2, base - top - 3, p.shade);
    for (const y of [top, base - 5]) {
      rect(x - 1, y, w + 2, 4, p.shade);
      rect(x - 1, y, w + 1, 2, p.stucco);
      rect(x - 2, y + 3, w + 4, 1, p.light);
    }
  }

  // Curved ceramic ribs follow the ellipse and change glaze towards the base.
  function dome(g, cx, y, r, h, glaze) {
    const { rect, frame, ink, p } = g;
    for (let i = 0; i < h; i++) {
      const radius = Math.sqrt(1 - (i / h - 1) ** 2) * r;
      const w = round(radius);
      rect(cx - w - 1, y + i, w * 2 + 3, 1, ink);
      rect(cx - w, y + i, w * 2 + 1, 1, glaze[Math.floor(3 * i / h)]);
      rect(cx + w * 0.48, y + i, w * 0.53, 1, glaze[3]);
      for (let k = -4; k <= 4; k++) {
        const x = cx + round(Math.sin(k * 0.36) * w);
        rect(x, y + i, 1, 1, glaze[3]);
        if (k < 3 && i % 6 !== 5) rect(x - 1, y + i, 1, 1, p.light);
      }
    }
    cornice(g, cx - r, y + h, r * 2);
    frame(cx - 4, y - 6, 9, 9, glaze[1]);
    rect(cx - 2, y - 5, 2, 4, p.light);
    rect(cx - 1, y - 13, 3, 8, ink);
    rect(cx, y - 13, 1, 7, p.stucco);
  }

  function revolution(g) {
    const { block, rect, arch, p } = g;
    dome(g, 208, 183, 42, 36, ['#e8b476', '#bc6a51', '#934750', '#69364c']);
    block(164, 223, 88, 66, '#c37f68', '#72445b', p.light, 9);
    arch(208, 290, 60, 60, '#724c64', '#ffd596');
    arch(212, 290, 43, 48, '#ad7482', '#75485e');
    for (let j = 0; j < 5; j++) {
      const x = 193 + j * 8, y = 262 + j % 3 * 3;
      rect(x, y, 8, 290 - y, '#735475');
      for (let yy = y + 2; yy < 289; yy += 5) rect(x + 2, yy, 3, 2, '#e7a17c');
    }
    for (const x of [163, 239]) {
      column(g, x, 217, 290, 16, '#cf8e67');
      for (let j = 0; j < 3; j++) rect(x + 4 * j, 213 - j * 3, 5, 12, '#764655');
    }
    cornice(g, 159, 221, 101);
  }

  function angel(g) {
    const { rect, frame, poly, line, oval, ink } = g;
    for (let i = 0; i < 5; i++) frame(34 + i * 6, 405 - i * 7, 104 - i * 12, 9, '#ce8766');
    frame(62, 346, 47, 32, '#b3785a');
    column(g, 74, 222, 349, 24, '#e9aa77');
    for (let i = 0; i < 17; i++) rect(78 + i, 227, 1, 112, i % 3 ? '#cb8d68' : '#ffd799');
    for (const y of [218, 228, 329, 344, 368]) cornice(g, 68, y, 36);
    // Sculpted bronze relief on the pedestal.
    for (let i = 0; i < 5; i++) {
      oval(76 + 5 * i, 359, 3, 5, '#744049');
      rect(75 + 5 * i, 355, 2, 6, '#df955a');
    }
    for (const x of [55, 102]) {
      frame(x, 359, 15, 19, '#72414a');
      oval(x + 8, 353, 6, 9, '#583747');
      rect(x + 4, 352, 5, 5, '#cb8357');
    }
    // Winged Victory with the laurel wreath held above her left shoulder.
    for (const d of [-1, 1]) {
      poly([[86, 195], [86 + d * 12, 175], [86 + d * 31, 160], [86 + d * 26, 180],
        [86 + d * 14, 192]], '#f7a939', ink);
      for (let j = 0; j < 5; j++) line(86 + d * (6 + j), 188 + j, 86 + d * (28 - j), 165 + j * 4, '#ffe784', 2);
    }
    poly([[82, 182], [91, 182], [89, 197], [99, 218], [76, 218], [83, 197]], '#f6a72e', ink);
    line(85, 186, 82, 215, '#fff49e', 3);
    oval(86, 178, 5, 6, ink);
    oval(85, 177, 4, 5, '#ffdb65');
    line(83, 185, 70, 165, '#ffe888', 3);
    oval(68, 159, 7, 8, '#ffef85');
    oval(68, 159, 4, 5, '#b87871');
  }

  function bellasArtes(g) {
    const { rect, frame, block, arch, line, poly, oval, shadow, p, sign, ink } = g;
    const marble = '#ffdcad', side = '#b77870';
    const amber = ['#ffda66', '#ffae35', '#f06b2c', '#a14139'];
    shadow(422, 411, 143, 10);
    block(312, 303, 221, 102, marble, side, '#fff3c6', 16);
    for (const x of [333, 505]) {
      dome(g, x, 271, 23, 24, amber);
      block(x - 24, 298, 48, 95, marble, side, '#fff3c6', 10);
      for (let j = -1; j <= 1; j++) {
        arch(x + j * 13, 339, 11, 26, '#78465a', p.light);
        arch(x + j * 13, 393, 11, 36, '#78465a', p.light);
        rect(x + j * 13 - 2, 368, 3, 20, '#ffbf70');
      }
      for (const y of [301, 342, 350, 393]) cornice(g, x - 25, y, 50);
    }
    block(367, 261, 104, 71, '#e9a875', side, marble, 12);
    dome(g, 419, 196, 53, 59, amber);
    for (let i = 0; i < 12; i++) {
      const x = 369 + i * 9;
      rect(x, 261, 6, 23, ink);
      rect(x + 1, 263, 3, 19, '#dc8b51');
    }
    for (const y of [257, 278, 285]) cornice(g, 365, y, 108);
    block(352, 301, 134, 99, marble, side, '#fff3c6', 13);
    arch(419, 351, 72, 60, '#52667a', '#fff2c6');
    for (let i = -4; i <= 4; i++) {
      line(419, 347, 419 + i * 7, 298 + i * i, '#f1b37e', 2);
    }
    for (let i = -2; i <= 2; i++) {
      frame(412 + i * 15, 356, 14, 42, '#86483f');
      rect(414 + i * 15, 357, 9, 15, '#ffc268');
      rect(418 + i * 15, 357, 1, 40, ink);
    }
    for (const x of [353, 367, 460, 474]) column(g, x, 310, 400, 11, marble);
    cornice(g, 349, 302, 139, marble);
    cornice(g, 350, 347, 137, marble);
    sign(419, 342, 'BELLAS ARTES', '#814b48', '#ffdc95');
    poly([[351, 300], [418, 277], [487, 300]], marble, ink);
    for (let i = -4; i <= 4; i++) {
      oval(419 + i * 9, 295, 4, 7 - Math.abs(i), '#b86f4e');
      rect(418 + i * 9, 292, 2, 5, p.light);
    }
    for (let i = 0; i < 5; i++) {
      rect(345 - i * 5, 400 + 3 * i, 148 + 10 * i, 3, side);
      rect(345 - i * 5, 400 + 3 * i, 148 + 10 * i, 1, marble);
    }
    for (const x of [315, 522]) {
      frame(x - 9, 389, 18, 21, '#cb8559');
      poly([[x - 9, 388], [x - 14, 376], [x - 4, 380], [x, 368], [x + 7, 380],
        [x + 15, 376], [x + 8, 388]], '#4a5651', ink);
    }
  }

  function bellTower(g, x) {
    const { block, frame, rect, arch, p, ink } = g;
    const cantera = '#c18570';
    block(x - 27, 238, 54, 171, cantera, '#6f4556', p.stucco, 10);
    for (const y of [241, 288]) {
      for (const offset of [-11, 11]) {
        arch(x + offset, y + 38, 17, 32, '#51344b', '#f3bf88');
        rect(x + offset - 2, y + 17, 4, 9, '#d08c58');
        rect(x + offset - 4, y + 24, 8, 3, '#eba95b');
        rect(x + offset, y + 27, 1, 2, p.stucco);
      }
      for (const dx of [-26, -3, 20]) column(g, x + dx, y + 5, y + 40, 6, cantera);
      cornice(g, x - 29, y + 40, 58);
    }
    for (let i = 0; i < 3; i++) {
      frame(x - 22 + i * 16, 343, 13, 47, '#9b5c53', '#845057');
      arch(x - 16 + i * 16, 382, 11, 30, '#58364a', p.stucco);
    }
    for (const y of [233, 239, 284, 334, 393, 402]) cornice(g, x - 28, y, 56);
    block(x - 18, 217, 36, 17, '#ce8c60', '#724059', p.stucco, 6);
    dome(g, x, 190, 18, 23, ['#82b59a', '#599584', '#39727a', '#384d61']);
    for (const dx of [-24, -13, 0, 13, 24]) {
      rect(x + dx - 1, 221, 4, 12, ink);
      rect(x + dx - 1, 219, 2, 11, p.light);
    }
    rect(x - 5, 180, 11, 2, ink);
  }

  function cathedral(g) {
    const { rect, line, block, poly, oval, arch, frame, shadow, ink, p } = g;
    shadow(730, 414, 159, 10);
    block(595, 317, 269, 90, '#c49074', '#704354', p.light, 15);
    dome(g, 746, 208, 49, 48, ['#d9ca80', '#8e9d71', '#597569', '#3d4c53']);
    block(700, 261, 93, 51, '#d5a471', '#704354', p.light, 9);
    for (let i = 0; i < 8; i++) arch(706 + i * 11, 289, 9, 21, '#483847', p.light);
    bellTower(g, 626);
    bellTower(g, 826);
    for (const x of [673, 779]) {
      block(x - 17, 314, 36, 95, '#b27968', '#71425a', p.light, 6);
      for (const y of [317, 351, 400]) cornice(g, x - 19, y, 38);
      arch(x, 346, 19, 24, '#60384c', p.stucco);
      arch(x, 403, 25, 43, '#492b39', p.light);
      rect(x, 369, 1, 33, p.stone);
    }
    block(690, 295, 73, 117, '#ca8e68', '#774650', p.light, 5);
    poly([[683, 300], [704, 282], [719, 274], [726, 263], [741, 281], [770, 300]], '#e5a777', ink);
    line(684, 299, 726, 272, p.light, 2);
    line(726, 272, 769, 299, p.light, 2);
    for (const y of [298, 342, 351, 403]) cornice(g, 687, y, 79);
    for (const x of [690, 700, 746, 756]) {
      column(g, x, 304, 342, 7, '#f6b178');
      column(g, x, 354, 405, 8, '#e9aa78');
    }
    for (const x of [682, 726, 770]) {
      frame(x - 2, x === 726 ? 251 : 286, 5, 14, p.stucco);
      oval(x, x === 726 ? 250 : 285, 2, 3, '#754658');
    }
    oval(726, 287, 10, 10, ink);
    oval(726, 287, 8, 8, p.light);
    line(726, 287, 723, 282, ink, 2);
    line(726, 287, 732, 287, ink);
    arch(726, 339, 27, 33, '#633752', p.light);
    for (let x = 716; x < 738; x += 4) rect(x, 316, 2, 22, '#eda461');
    arch(726, 407, 33, 51, '#532d3e', '#ffd994');
    for (const x of [715, 728]) frame(x, 375, 11, 29, '#793636');
    for (let y = 406; y <= 415; y += 3) {
      rect(592, y, 278, 3, '#875867');
      rect(592, y, 278, 1, p.stucco);
    }
  }

  function palace(g) {
    const { rect, block, frame, arch, sign, p, ink } = g;
    block(919, 302, 362, 105, '#b85440', '#763545', p.stucco, 14);
    for (let i = 0; i < 18; i++) {
      const x = 928 + 20 * i;
      for (const y of [313, 346]) {
        frame(x, y, 11, 19, '#70404c', '#f8bb79');
        rect(x + 2, y + 3, 7, 10, i % 3 ? '#ffc569' : '#976363');
        rect(x + 5, y + 1, 1, 16, ink);
        rect(x - 2, y + 14, 15, 2, ink);
      }
      arch(x + 5, 405, 16, 25, '#5c3140', '#e69964');
      rect(x, 296, 5, 6, '#ffe29f');
    }
    for (const y of [302, 335, 369, 405]) cornice(g, 917, y, 365);
    block(1021, 296, 67, 112, '#d87c56', '#7c4255', p.light, 6);
    for (const x of [1023, 1032, 1070, 1079]) column(g, x, 301, 407, 7, '#bd775d');
    arch(1055, 407, 27, 44, '#482538', p.stucco);
    frame(1043, 315, 24, 34, '#833849', p.stucco);
    rect(1054, 316, 2, 32, '#ffca76');
    for (let x = 1037; x < 1074; x += 3) rect(x, 342, 1, 10, ink);
    cornice(g, 1035, 349, 39);
    for (const [x, col] of [[1043, '#1b7868'], [1051, '#ffe8b2'], [1059, '#de413c']]) rect(x, 338, 8, 10, col);
    sign(1054, 292, 'PALACIO', '#773338');
    frame(1045, 278, 19, 14, p.stucco);
    arch(1054, 292, 13, 13, ink, p.stone);
    rect(1052, 284, 5, 6, '#f99e4e');
  }

  function temploMayor(g) {
    const { block, rect, line, sign, p } = g;
    for (let i = 0; i < 5; i++) {
      const x = 1120 + i * 11, y = 401 - i * 10, w = 141 - i * 20;
      block(x, y, w, 11, '#995957', '#63384b', p.stone, 16);
      for (let j = 0; j < w - 7; j += 7) rect(x + j + 1, y + 4, 6, 2, j % 2 ? '#653749' : '#cd8968');
    }
    for (let i = 0; i < 12; i++) rect(1168 - i * 2, 365 + i * 4, 30 + i, 2, '#efb083');
    for (const x of [1166, 1199]) line(x, 364, x - 20, 411, '#ffd195', 3);
    sign(1208, 391, 'TEMPLO MAYOR', '#733946');
  }

  function centro(g) {
    const { block, rect, frame, p, ink, awning, sign, arch } = g;
    const colors = ['#cb6253', '#e39450', '#d38b89', '#5a8e88', '#b36167', '#eab166'];
    const signs = { 1: 'CINE', 11: 'TEATRO', 18: 'CAFE', 21: 'CENTRO', 24: 'HOTEL' };
    for (let i = 0; i < 26; i++) {
      const x = i * 51 - 20, y = 242 + Math.floor(hash(77, i) * 42);
      block(x, y, 49, 90, colors[(i + 1) % 6], '#805166', p.stucco, 9);
      for (let k = 0; k < 4; k++) {
        for (let j = 0; j < 3; j++) {
          frame(x + 4 + k * 11, y + 9 + j * 20, 8, 14, (j + k) % 3 ? '#ffbf71' : '#634458');
          rect(x + 3 + k * 11, y + 18 + j * 20, 10, 2, ink);
        }
      }
      cornice(g, x, y, 49);
      if (signs[i]) sign(x + 25, y - 9, signs[i], '#743d53');
    }
    for (const [x, y, name, idx] of [[0, 306, 'HOTEL', 2], [130, 316, 'CAFE', 0], [182, 308, 'LIBROS', 1],
      [236, 330, 'ALAMEDA', 3], [535, 323, 'ARTE', 5], [867, 284, 'MUSEO', 4]]) {
      block(x, y, 52, 411 - y, colors[idx], '#643346', p.light, 9);
      for (let j = 0; j < 3; j++) {
        arch(x + 10 + 16 * j, y + 33, 11, 22, '#673949', p.stucco);
        arch(x + 10 + 16 * j, 408, 15, 31, '#552941', p.light);
        rect(x + 6 + 16 * j, 386, 6, 15, '#ffc86d');
      }
      cornice(g, x, y, 52);
      cornice(g, x, y + 33, 52);
      sign(x + 27, x === 867 ? 274 : 358, name, '#77354c');
      awning(x + 1, 373, 53, 7, idx % 2 ? '#bb4432' : '#258275');
    }
  }

  function gardens(g) {
    const { tree, p, ctx, cluster, rect } = g;
    for (const [x, r] of [[6, 12], [38, 10], [123, 18], [149, 10], [229, 13], [294, 11], [569, 8],
      [582, 15], [880, 11], [920, 16], [1001, 12], [1102, 14], [1264, 17]]) {
      tree(x, 414, r, x % 2 ? p.flowers : p.leaves);
    }
    for (const x of [58, 112, 270, 553, 892, 1087, 1250]) PC.FoliageKit.drawCypress(ctx, x, 397, 12, x, p, 'olive');
    for (const start of [5, 125, 227, 534, 874, 971, 1096, 1241]) {
      for (let i = 0; i < 5; i++) cluster(start + i * 9, 410, 7, p.leaves, i);
      rect(start - 5, 414, 47, 4, p.stone);
    }
    for (const x of [52, 119, 180, 282, 341, 492, 593, 659, 794, 862, 945, 1018, 1093, 1250]) {
      PC.ArchKit.drawStreetlampPost(ctx, x, 403, p);
    }
  }

  function square(g) {
    const { rect, line, p, sign, cluster, medallion, ctx } = g;
    medallion(646, 596, 146, ['#b37863', '#f4c287', '#b56b53', '#e6ae83'], 24);
    // Stepped fret border and stone sun face inside the plaza mosaic.
    for (let i = 0; i < 64; i++) {
      const a = i * Math.PI / 32;
      const x = 646 + round(Math.cos(a) * 124), y = 596 + round(Math.sin(a) * 50);
      rect(x - 2, y - 1, 5, 3, i % 2 ? '#bd6b54' : '#f9d091');
      line(x, y, 646 + round(Math.cos(a) * 110), 596 + round(Math.sin(a) * 45), '#ca8164');
    }
    g.oval(646, 596, 42, 18, '#bb7058');
    g.oval(646, 596, 38, 16, '#f4c284');
    for (const d of [-1, 1]) {
      rect(639 + d * 17, 589, 14, 3, '#bd7454');
      rect(642 + d * 15, 592, 7, 2, '#bd7454');
      line(646 + d * 4, 592, 646 + d * 9, 598, '#bd7454', 2);
    }
    rect(633, 602, 27, 3, '#bd7454');
    for (const x of [464, 827]) {
      line(x, 490, x + (x < 600 ? -87 : 87), 720, '#ad685a', 4);
      line(x + 4, 490, x + (x < 600 ? -83 : 91), 720, '#f7ca90', 2);
    }
    for (const x of [16, 75, 161, 254, 318, 419, 495, 762, 847, 929, 1000, 1128, 1239]) {
      rect(x, 487, 4, 11, p.outline);
      rect(x - 1, 486, 6, 2, p.light);
    }
    sign(647, 484, 'ZOCALO', '#97443e');
    sign(198, 485, 'MERCADO', '#3e6057');
    sign(1094, 485, 'PORTALES', '#673446');
    // The beds run off the frame and keep the plaza path open in the middle.
    for (const x of [0, 1017]) {
      for (let i = 0; i < 18; i++) cluster(x + i * 15, 722 - (i % 3) * 3, 14, p.leaves, i);
      for (let i = 0; i < 24; i++) cluster(x + i * 11, 715 + (i % 4) * 2, 6, p.flowers, i);
    }
    // Long evening shadows converge on the base of each foreground prop.
    for (const [type, x, y] of PC.Worlds['mexico-city'].config.placements) {
      const wide = type === 'jacaranda', narrow = type === 'flag' || type === 'lamp';
      const w = wide ? 24 : narrow ? 4 : 16;
      const dx = x < 520 ? -26 : 28;
      ctx.globalAlpha = 0.16;
      g.poly([[x - w, y - 4], [x + w, y - 4], [x + dx + w, y + 10], [x + dx - w, y + 10]], p.outline);
      ctx.globalAlpha = 1;
    }
    // Agave beds frame the edge of the square.
    for (const [x, y] of [[15, 613], [55, 704], [177, 716], [1149, 717], [1234, 717], [1269, 598]]) {
      for (let j = -4; j <= 4; j++) {
        const tip = y - 33 + Math.abs(j) * 5;
        g.poly([[x, y], [x + j * 6, tip], [x + 7, y - 2]], j % 2 ? '#488379' : '#275c57', p.outline);
        line(x + 3, y - 3, x + j * 6, tip + 1, '#94aa6d');
      }
      g.block(x - 10, y - 4, 24, 6, p.roof, p.shade, p.stucco, 3);
    }
    for (const x of [3, 1267]) {
      PC.FoliageKit.drawPine(ctx, x, 637, 21, 2, p);
      PC.FoliageKit.drawMapleTree(ctx, x, 690, 23, 5, p, 'orange');
    }
  }

  function localDetails(g) {
    const { ctx, rect, line, frame, block, oval, poly, arch, shadow, sign, awning, cluster, ink, p } = g;
    const { path, lamp, tree } = PC.Craft;

    const light='#ffe0a1',marigold=['#8d2423','#bf381b','#ed7414','#ffa821','#ffcc42'];
    // Metro alley cuts diagonally between jacarandas and flower merchants.
    path(ctx,[[337,554],[246,600],[120,667],[49,689]],31,'brick');
    for(let i=0;i<50;i++){
      const x=61+5*i,y=685-i*2.54;
      for(const s of [-1,1]){
        if(i%12===0)lamp(ctx,x,y+s*21,29);
        if(i%9<4){
          rect(x,y+s*17,4,2,'#ae3419');
          rect(x,y+s*17,2,1,'#ffd445');
        }
      }
    }
    for(let i=0;i<5;i++){
      const x=27+i*16,y=602-i*6;
      block(x,y,14,12,'#9a5730','#753a2c','#cc8a52',5);
      cluster(x+7,y-3,12,p.leaves,54+i);
      cluster(x+7,y-7,10,marigold,8+i);
    }
    tree(ctx,411,568,69,'pink');
    tree(ctx,233,554,57,'green');
    // Reinstate the exposed basalt courses, twin steps and cut-stone altar.
    for(let j=0;j<5;j++){
      const y=363+j*10,x=1167-j*9,w=67+j*13;
      block(x,y,w,9,'#885452','#603644','#d58654',7);
      for(let k=0;k<w-13;k+=14){
        rect(x+k+3,y+3,9,4,(j+k)%3?'#653643':'#c17b53');
        rect(x+k+3,y+3,7,1,'#dca16b');
      }
    }
    for(let i=0;i<12;i++){
      const x=1177-i*2,y=365+i*4;
      rect(x,y,29,4,'#69313a');
      rect(x,y,29,2,'#e49361');
      rect(x,y,3,4,'#ffca88');
      rect(x+26,y,3,4,'#ffca88');
    }
    sign(1227,389,'TEMPLO','#603743',light);
    // Traditional charro ensemble on a carved timber platform.
    shadow(1052,654,79,11);
    block(982,643,142,13,'#a34826','#5b2f35','#e99756',16);
    for(let i=0;i<14;i++){
      rect(985+i*10,646,6,7,i%2?'#e6ae34':'#116654');
      rect(986+i*10,647,3,3,'#ffe189');
    }
    for(const x of [985,1127]){
      lamp(ctx,x,643,73);
      cluster(x,643,12,p.leaves,x);
      cluster(x,639,9,marigold,x);
    }
    for(let i=0;i<4;i++){
      const x=1007+i*31,y=640-4*(i%2);
      shadow(x,y,11,3);
      for(const s of [-1,1]){
        rect(x+s*3-2,y-14,5,14,ink);
        rect(x+s*3-2,y-14,1,10,'#f9b63a');
        rect(x+s*4-3,y-2,6,3,'#2f1a2b');
      }
      frame(x-7,y-26,15,15,'#322339');
      rect(x-4,y-25,8,5,light);
      rect(x-5,y-24,10,3,'#d43741');
      frame(x-5,y-35,11,11,'#cb7846');
      rect(x-3,y-31,2,2,ink);
      rect(x+2,y-31,2,2,ink);
      rect(x-2,y-28,5,2,'#622730');
      oval(x,y-35,13,4,ink);
      oval(x,y-36,12,3,'#efa44e');
      frame(x-6,y-43,13,8,'#a04c29');
      rect(x-5,y-39,11,2,'#fac561');
      if(i===1){
        line(x,y-24,x+16,y-27,'#a46425',3);
        poly([[x+11,y-27],[x+18,y-33],[x+18,y-22],[x+11,y-24]],'#fec452',ink);
        rect(x+17,y-31,2,8,light);
      }else{
        const r=i===2?7:5;
        oval(x-5,y-15,r,r+1,'#6f311c');
        oval(x-5,y-15,r-1,r,'#ffad4b');
        oval(x+1,y-18,5,5,'#cf6a29');
        line(x+1,y-18,x+12,y-26,'#522b27',3);
        line(x+1,y-17,x+12,y-25,light);
        oval(x-3,y-15,2,2,ink);
      }
    }
    // Delicate floral carpet follows the incised sun stone instead of the grid.
    for(let i=0;i<66;i++){
      const a=i*Math.PI/33,x=646+147*Math.cos(a),y=596+61*Math.sin(a);
      if(i%11>8)continue;
      oval(x,y,3,2,'#b64c21');
      oval(x,y-1,2,1,i%2?'#ff9f26':'#ffe174');
    }
    // High contrast zebra stripes sit between the paired pedestrian signals.
    rect(624,435,45,52,'#55394f');
    for(let i=0;i<8;i++)rect(626,438+6*i,41,3,'#fff5bd');
    for(const x of [618,673]){
      const y=x===618?484:433;
      rect(x-1,y-33,3,33,ink);
      frame(x-4,y-36,10,17,'#6f3c46');
    }

  }

  PC.SceneComposer.defineBackdrop('mexico-city', (composer, cfg) => {
    const draw = ctx => PC.StreetKit.painter(ctx, cfg.palette);
    composer.pass(1, 'basin and boulevard', ctx => {
      const g = draw(ctx);
      valley(g);
      boulevard(g);
    });
    composer.pass(2, 'Reforma to the historic center', ctx => {
      const g = draw(ctx);
      reforma(g);
      centro(g);
      revolution(g);
      angel(g);
      bellasArtes(g);
      cathedral(g);
      palace(g);
      temploMayor(g);
    });
    composer.pass(3, 'Alameda, arcades and square', ctx => {
      const g = draw(ctx);
      gardens(g);
      square(g);
      localDetails(PC.StreetKit.painter(ctx, cfg.palette));
      PC.Craft.masonry(ctx, 595, 312, 261, 89);
      PC.Craft.masonry(ctx, 595, 231, 67, 79);
      PC.Craft.masonry(ctx, 794, 230, 61, 79);
      PC.Craft.masonry(ctx, 699, 258, 98, 54);
      PC.Craft.masonry(ctx, 952, 307, 328, 97);
      PC.Craft.masonry(ctx, 308, 304, 219, 94);
    });
  });
})(window);
