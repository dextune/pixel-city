/* Shanghai twilight panorama: The Bund (Waitan) looking across the Huangpu River
   toward Oriental Pearl Tower, Jin Mao, SWFC, and Shanghai Tower. */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const hash = PC.MathUtils.hash2D;
  const round = Math.round;

  function sky(g) {
    const { ctx, rect, cloud, oval } = g;
    const bands = [
      '#141e3b', '#19264a', '#203461', '#2c4173', '#3d548a',
      '#58598d', '#7a5d8a', '#9e6285', '#c5777d', '#e89174'
    ];
    for (let i = 0; i < bands.length; i++) {
      const y = i * 31;
      rect(0, y, 1280, 33, bands[i]);
      if (i > 0) PC.DrawUtils.drawDitherSeam(ctx, 0, y - 4, 1280, 4, bands[i], 0.55);
    }
    rect(0, 305, 1280, 12, '#e89174');
    // Distant misty twilight city ridge along the river horizon
    for (let hx = 340; hx < 560; hx += 18) {
      const hh = 18 + Math.floor(hash(hx, 91) * 28);
      rect(hx, 312 - hh, 16, hh, '#2d3b66');
      rect(hx + 2, 312 - hh + 2, 12, 2, '#6d78a6');
    }
    // Twinkling twilight stars in the deep zenith
    for (let i = 0; i < 48; i++) {
      const sx = round(hash(i, 17) * 1276);
      const sy = 4 + round(hash(i, 43) * 86);
      ctx.globalAlpha = i % 3 === 0 ? 0.85 : 0.45;
      rect(sx, sy, i % 7 === 0 ? 2 : 1, 1, i % 4 === 0 ? '#9be8ff' : '#fff4d2');
    }
    ctx.globalAlpha = 1;
    // Warm twilight horizon glow behind the river bend
    PC.SkyWaterKit.drawCelestialGlow(ctx, 560, 198, [
      { rx: 190, ry: 72, col: '#e89174', alpha: 0.14 },
      { rx: 120, ry: 48, col: '#f7b286', alpha: 0.18 },
      { rx: 64, ry: 28, col: '#ffe0a8', alpha: 0.22 }
    ]);
    // Thin crescent moon high over Puxi
    oval(192, 46, 11, 11, '#fff4d2');
    oval(197, 44, 10, 10, '#19264a');
    // Twilight clouds tinted violet, rose, and coral
    const cloudCols = ['#364775', '#875c85', '#e89c84'];
    for (const [cx, cy, cw] of [
      [110, 88, 96], [335, 68, 74], [520, 106, 88],
      [772, 72, 68], [975, 96, 82], [1195, 76, 90]
    ]) {
      cloud(cx, cy, cw, cloudCols, cx);
    }
  }

  // Helper for illuminated Pudong curtain-wall skyscrapers
  function glassTower(g, x, topY, baseY, w, bodyCol, shadeCol, litA, litB, seed) {
    const { rect, frame, ink } = g;
    const h = baseY - topY;
    frame(x, topY, w, h, bodyCol, ink);
    rect(x + w - Math.max(4, Math.floor(w * 0.28)), topY + 1, Math.max(3, Math.floor(w * 0.28) - 1), h - 2, shadeCol);
    rect(x + 1, topY + 1, w - 2, 2, litA);
    for (let wy = topY + 6; wy < baseY - 6; wy += 6) {
      for (let wx = x + 3; wx < x + w - 4; wx += 5) {
        const v = hash(wx + seed, wy);
        if (v > 0.38) rect(wx, wy, 3, 2, v > 0.78 ? litB : litA);
      }
    }
  }

  function orientalPearl(g) {
    const { rect, poly, oval, line, ink } = g;
    const cx = 672;
    const baseY = 310;
    poly([[cx - 42, baseY], [cx - 26, 252], [cx - 18, 252], [cx - 30, baseY]], '#68799e', ink);
    poly([[cx + 42, baseY], [cx + 26, 252], [cx + 18, 252], [cx + 30, baseY]], '#485678', ink);
    poly([[cx - 8, baseY], [cx - 5, 252], [cx + 5, 252], [cx + 8, baseY]], '#899cc2', ink);
    for (const [sx, sy] of [[cx - 29, 278], [cx + 29, 278], [cx, 282]]) {
      oval(sx, sy, 6, 6, ink);
      oval(sx, sy, 5, 5, '#c94378');
      oval(sx - 1, sy - 1, 2, 2, '#ff8fc4');
    }
    for (const dx of [-10, 0, 10]) {
      rect(cx + dx - 3, 128, 6, 106, ink);
      rect(cx + dx - 2, 129, 4, 104, dx === 0 ? '#a4b5d9' : '#7b8db3');
      rect(cx + dx - 1, 130, 1, 102, '#dce6fa');
    }
    for (let by = 156; by <= 204; by += 24) {
      rect(cx - 12, by, 24, 3, ink);
      rect(cx - 11, by + 1, 22, 1, '#ff77aa');
    }
    oval(cx, 232, 27, 27, ink);
    oval(cx, 232, 26, 26, '#a62666');
    oval(cx - 2, 230, 22, 22, '#e03e85');
    oval(cx - 6, 226, 14, 14, '#ff6ead');
    oval(cx - 10, 222, 6, 6, '#ffc7e2');
    rect(cx - 25, 229, 50, 5, ink);
    rect(cx - 24, 230, 48, 3, '#42e8f5');
    oval(cx, 128, 19, 19, ink);
    oval(cx, 128, 18, 18, '#a62666');
    oval(cx - 2, 126, 15, 15, '#e03e85');
    oval(cx - 5, 123, 9, 9, '#ff6ead');
    oval(cx - 7, 121, 4, 4, '#ffc7e2');
    rect(cx - 17, 126, 34, 4, ink);
    rect(cx - 16, 127, 32, 2, '#f2c14e');
    rect(cx - 4, 74, 8, 38, ink);
    rect(cx - 3, 75, 6, 36, '#9cb0d6');
    oval(cx, 74, 9, 9, ink);
    oval(cx, 74, 8, 8, '#e03e85');
    oval(cx - 2, 72, 4, 4, '#ff99c8');
    line(cx, 66, cx, 24, ink, 3);
    line(cx, 65, cx, 25, '#dce6fa', 1);
    rect(cx - 3, 46, 6, 2, '#ff4d94');
    rect(cx - 2, 34, 4, 2, '#42e8f5');
  }

  function jinMaoTower(g) {
    const { rect, frame, line, ink } = g;
    const cx = 835;
    const tiers = [
      [258, 310, 54], [216, 258, 48], [182, 216, 42], [154, 182, 36],
      [130, 154, 30], [110, 130, 24], [94, 110, 18], [80, 94, 12]
    ];
    for (let i = 0; i < tiers.length; i++) {
      const [y0, y1, w] = tiers[i];
      const left = cx - Math.floor(w / 2);
      frame(left, y0, w, y1 - y0 + 1, '#31446b', ink);
      rect(left + 1, y0 + 1, Math.floor(w * 0.55), y1 - y0 - 1, '#58719c');
      rect(left - 1, y0, w + 2, 2, '#f2c14e');
      rect(cx - 2, y0 + 2, 4, y1 - y0 - 2, '#d6b478');
      for (let wy = y0 + 4; wy < y1 - 2; wy += 5) rect(left + 3, wy, w - 6, 1, '#ffe8a8');
    }
    line(cx, 80, cx, 62, ink, 3);
    line(cx, 79, cx, 63, '#ffe8a8', 1);
  }

  function swfcTower(g) {
    const { poly, rect, line, ink } = g;
    const cx = 933;
    poly([[cx - 32, 310], [cx - 22, 42], [cx + 22, 42], [cx + 32, 310]], '#223861', ink);
    poly([[cx - 30, 310], [cx - 20, 44], [cx + 4, 44], [cx + 6, 310]], '#3c5f94');
    line(cx + 4, 44, cx + 22, 309, '#79a7db', 2);
    line(cx - 20, 44, cx - 30, 309, '#99d5f5', 1);
    for (let wy = 92; wy < 306; wy += 6) {
      const frac = (wy - 42) / 268;
      const hw = Math.floor(21 + frac * 10);
      rect(cx - hw + 2, wy, hw * 2 - 4, 1, wy % 18 === 0 ? '#6beeff' : '#2a4a7a');
    }
    poly([[cx - 11, 56], [cx + 11, 56], [cx + 14, 82], [cx - 14, 82]], '#2c4173', ink);
    poly([[cx - 9, 58], [cx + 9, 58], [cx + 12, 80], [cx - 12, 80]], '#58598d');
    line(cx - 11, 56, cx + 11, 56, '#42e8f5', 2);
    line(cx - 14, 82, cx + 14, 82, '#42e8f5', 2);
    rect(cx - 21, 42, 42, 3, '#9be8ff');
  }

  function shanghaiTower(g) {
    const { poly, rect, line, ink } = g;
    const cx = 1046;
    poly([
      [cx - 38, 310], [cx - 36, 220], [cx - 30, 130], [cx - 20, 56],
      [cx - 8, 18], [cx + 6, 14], [cx + 18, 46], [cx + 28, 128],
      [cx + 35, 220], [cx + 38, 310]
    ], '#1c3259', ink);
    poly([
      [cx - 36, 310], [cx - 34, 220], [cx - 28, 130], [cx - 18, 56],
      [cx - 7, 20], [cx + 4, 18], [cx + 2, 130], [cx + 8, 310]
    ], '#35578a');
    for (let s = 0; s < 5; s++) {
      const yStart = 290 - s * 56;
      const yEnd = yStart - 64;
      if (yEnd < 18) continue;
      line(cx - 32 + s * 4, yStart, cx + 26 - s * 4, yEnd, '#42e8f5', 2);
      line(cx - 31 + s * 4, yStart + 2, cx + 27 - s * 4, yEnd + 2, '#9e6285', 1);
    }
    for (let wy = 32; wy < 306; wy += 7) {
      const frac = (wy - 14) / 296;
      const hw = Math.floor(8 + frac * 28);
      rect(cx - hw + 2, wy, hw * 2 - 4, 1, wy % 21 === 0 ? '#85f2ff' : '#4f76ad');
    }
    line(cx - 8, 18, cx + 6, 14, '#fff4d2', 2);
  }

  function pudongSkyline(g) {
    const { rect, frame, sign } = g;
    for (const [bx, by, bw] of [
      [540, 175, 28], [588, 152, 34], [634, 188, 30], [708, 162, 32],
      [786, 178, 28], [872, 148, 34], [970, 160, 32], [1090, 144, 38],
      [1140, 166, 34], [1192, 138, 42], [1240, 172, 40]
    ]) {
      rect(bx, by, bw, 310 - by, '#1a2747');
      rect(bx + 1, by + 1, bw - 2, 2, '#4c6294');
    }
    glassTower(g, 552, 186, 310, 42, '#22355c', '#162442', '#42e8f5', '#ffe08a', 11);
    glassTower(g, 600, 166, 310, 38, '#2b3d66', '#1a2847', '#ff6ead', '#fff4d2', 23);
    glassTower(g, 738, 158, 310, 44, '#1e3054', '#13203b', '#f2c14e', '#42e8f5', 37);
    sign(760, 172, 'PUDONG', '#13182b', '#f2c14e', 1);
    glassTower(g, 1106, 136, 310, 44, '#243a63', '#172745', '#42e8f5', '#fff4d2', 41);
    glassTower(g, 1158, 152, 310, 46, '#2b3f6b', '#1b2b4a', '#ff4d94', '#ffe08a', 53);
    glassTower(g, 1212, 126, 310, 66, '#1f3359', '#14223d', '#42e8f5', '#f2c14e', 67);
    sign(1244, 144, 'SHANGHAI', '#13182b', '#42e8f5', 1);

    jinMaoTower(g);
    swfcTower(g);
    shanghaiTower(g);
    orientalPearl(g);

    rect(510, 298, 770, 14, '#1a243b');
    rect(510, 298, 770, 2, '#ffe08a');
    for (let x = 520; x < 1276; x += 22) {
      frame(x, 302, 18, 8, '#293959');
      rect(x + 4, 304, 10, 2, x % 44 === 0 ? '#42e8f5' : '#ff4d94');
    }
  }

  function huangpuRiver(g) {
    const { rect, ctx } = g;
    const bands = ['#152b4f', '#173159', '#1a3864', '#1d4070', '#1b3a66', '#163056'];
    for (let y = 312; y <= 502; y++) {
      const idx = Math.min(bands.length - 1, Math.floor((y - 312) / 32));
      rect(0, y, 1280, 1, bands[idx]);
      if (idx > 0 && (y - 312) % 32 < 6) {
        for (let x = 0; x < 1280; x += 20) {
          if (hash(x, y) < 0.45) rect(x, y, 12, 1, bands[idx - 1]);
        }
      }
    }
    for (let i = 0; i < 1600; i++) {
      const rx = round(hash(i, 61) * 1280);
      const ry = 315 + round(hash(i, 29) * 180);
      ctx.globalAlpha = i % 3 === 0 ? 0.24 : 0.14;
      rect(rx, ry, 4 + (i % 16), 1, i % 2 === 0 ? '#2b558c' : '#0d1b36');
    }
    const reflections = [
      [168, 368, 44, '#f2c14e', '#ffe08a'],
      [302, 364, 52, '#288f7a', '#e3c89d'],
      [466, 342, 58, '#42e8f5', '#7ad8f5'],
      [672, 316, 48, '#ff4d94', '#ff8fc4'],
      [760, 316, 38, '#f2c14e', '#42e8f5'],
      [835, 316, 40, '#f2c14e', '#ffe8a8'],
      [933, 316, 42, '#42e8f5', '#85f2ff'],
      [1046, 316, 54, '#42e8f5', '#a875ff'],
      [1180, 316, 46, '#ff4d94', '#f2c14e']
    ];
    for (let r = 0; r < reflections.length; r++) {
      const [cx, startY, spread, colA, colB] = reflections[r];
      for (let i = 0; i < 72; i++) {
        const u = hash(i + r * 31, 73);
        const ry = startY + round(u * (488 - startY));
        const w = 4 + round((1 - u * 0.5) * (6 + (i % 14)));
        const dx = round((hash(i, r + 19) - 0.5) * (spread + u * 26));
        ctx.globalAlpha = 0.42 - u * 0.28;
        rect(cx + dx - (w >> 1), ry, w, i % 5 === 0 ? 2 : 1, i % 2 === 0 ? colA : colB);
      }
    }
    ctx.globalAlpha = 1;
  }

  // Anchored Waibaidu Bridge spanning Suzhou Creek from Bund quay (x=370) to North Bund embankment (x=585)
  function waibaiduBridge(g) {
    const { rect, frame, line, poly, cluster, p, ink } = g;
    const deckY = 326;

    // Right shore: North Bund / Hongkou stone embankment & approach ramp (x = 532..596)
    poly([[528, 346], [536, 310], [598, 298], [598, 340], [546, 346]], '#6b5b52', ink);
    poly([[536, 310], [598, 298], [598, 312], [538, 322]], '#9e8873', ink);
    rect(534, 314, 62, 3, '#ffe08a');
    for (let bx = 540; bx < 592; bx += 12) {
      frame(bx, 320, 10, 16, '#85705d');
      rect(bx + 1, 321, 8, 2, '#c9ad85');
    }
    // Riverside trees & streetlamp on the North Bund bridgehead
    cluster(564, 304, 10, p.leaves, 61);
    cluster(582, 302, 9, p.leaves, 73);
    rect(552, 294, 2, 16, ink);
    rect(551, 292, 4, 3, '#ffe08a');

    // Left shore: Stone Bund / Suzhou Creek quay abutment beside Peace Hotel (x = 362..406)
    poly([[362, 322], [404, 322], [408, 366], [362, 366]], '#856e57', ink);
    rect(362, 322, 42, 4, '#fff0c4');
    for (let ax = 366; ax < 398; ax += 14) {
      frame(ax, 330, 11, 24, '#6e5849');
      rect(ax + 1, 331, 9, 3, '#c9ad85');
    }
    // Approach ramp roadway connecting Peace Hotel quay to bridge deck
    poly([[366, 326], [404, 322], [404, 330], [366, 334]], '#5e7091', ink);

    // Center river pier & shore abutment piers resting firmly in the water
    for (const [px, py, ph] of [[396, deckY, 24], [466, deckY, 22], [536, deckY, 20]]) {
      frame(px - 6, py - 2, 13, ph, '#46546e', ink);
      rect(px - 5, py - 1, 4, ph - 2, '#7d92b5');
      rect(px - 7, py + ph - 3, 15, 3, '#25334d');
    }

    // Continuous roadway deck anchored from x = 392 to x = 544 with glowing cyan underside
    rect(390, deckY - 4, 156, 7, ink);
    rect(391, deckY - 3, 154, 3, '#7b92b5');
    rect(391, deckY, 154, 2, '#42e8f5');

    // Two riveted steel camelback trusses (span 1: 394..466, span 2: 466..538)
    for (const spanX of [394, 466]) {
      const topPts = [
        [spanX, deckY - 4], [spanX + 12, 294], [spanX + 27, 285],
        [spanX + 45, 285], [spanX + 60, 294], [spanX + 72, deckY - 4]
      ];
      for (let i = 0; i < topPts.length - 1; i++) {
        line(topPts[i][0], topPts[i][1], topPts[i + 1][0], topPts[i + 1][1], ink, 4);
        line(topPts[i][0], topPts[i][1], topPts[i + 1][0], topPts[i + 1][1], '#8fa8cc', 2);
      }
      for (let i = 1; i < topPts.length - 1; i++) {
        const [tx, ty] = topPts[i];
        line(tx, ty, tx, deckY - 4, '#6e84a8', 2);
        if (i < topPts.length - 2) {
          const [nx, ny] = topPts[i + 1];
          line(tx, ty, nx, deckY - 4, '#42e8f5', 1);
          line(nx, ny, tx, deckY - 4, '#5a7296', 1);
        }
      }
      rect(spanX + 34, 281, 4, 4, '#ffe08a');
    }
  }

  function peaceHotel(g) {
    const { ctx, rect, frame, block, poly, arch, line, p, ink } = g;
    // Fairmont Peace Hotel (x = 242..362, base y = 362) with rich 3D side wall & warm uplighting
    block(242, 244, 114, 118, '#d4b78c', '#735c4b', '#fff0c4', 16);
    // Perspective recessed windows on 3D shadowed eastern side wall
    for (let wy = 256; wy < 342; wy += 16) {
      rect(360, wy, 5, 9, '#2b324a');
      rect(361, wy + 1, 3, 7, wy % 32 === 0 ? '#d9a959' : '#3d4a6b');
    }
    // Warm golden floodlight uplighting glow wash along facade
    ctx.globalAlpha = 0.16;
    rect(244, 292, 110, 68, '#ffe08a');
    rect(244, 326, 110, 34, '#fff4d2');
    ctx.globalAlpha = 1;
    // Fluted Art Deco granite pilasters & recessed lit windows
    for (let x = 248; x < 352; x += 16) {
      rect(x, 248, 5, 112, '#ebd2a6');
      rect(x, 248, 2, 112, '#fff4d2');
      rect(x + 4, 248, 1, 112, '#8c745c');
      for (let wy = 256; wy < 326; wy += 14) {
        frame(x + 6, wy, 9, 10, '#24304a');
        rect(x + 7, wy + 1, 7, 8, (x + wy) % 3 === 0 ? '#ffe08a' : '#43557a');
        rect(x + 6, wy + 10, 9, 2, '#9e8468');
      }
    }
    // Rusticated ground-floor Art Deco arcade
    rect(242, 328, 116, 4, '#8c745c');
    rect(242, 329, 116, 2, p.gold);
    for (let x = 256; x <= 344; x += 22) {
      arch(x, 360, 16, 26, '#ffe08a', '#f2c14e');
    }
    // Projecting stepped cornice & parapet balustrade
    rect(239, 242, 122, 5, '#8c745c');
    rect(239, 242, 122, 2, '#fff4d2');
    rect(240, 247, 118, 2, '#5e4c3f');
    // Central Art Deco setback tower with 3D side face
    block(274, 204, 52, 52, '#e3c89d', '#7d6552', '#fff4d2', 14);
    rect(330, 212, 6, 28, '#2b324a');
    rect(331, 214, 4, 24, '#c79b52');
    for (let x = 280; x < 322; x += 10) {
      frame(x, 212, 6, 30, '#24304a');
      rect(x + 1, 214, 4, 26, '#ffe08a');
    }
    // Signature emerald-green pyramidal copper roof (y = 158..204)
    poly([[270, 204], [300, 158], [340, 196], [326, 204]], '#185e50', ink);
    poly([[270, 204], [300, 158], [312, 204]], '#288f7a', ink);
    line(271, 203, 300, 159, '#6bf0cc', 2);
    line(300, 158, 300, 148, ink, 2);
    rect(298, 152, 5, 2, p.gold);
    rect(272, 203, 58, 3, p.gold);
  }

  function customsHouse(g) {
    const { ctx, rect, frame, block, oval, line, poly, p, ink } = g;
    // Customs House (x = 104..232, base y = 366) with deep 3D cornice & uplighting
    block(104, 242, 122, 124, '#cfb288', '#735c4b', '#fce6ba', 16);
    // Side-wall shadow bays
    for (let wy = 262; wy < 342; wy += 20) {
      rect(230, wy, 6, 12, '#2b324a');
      rect(231, wy + 1, 4, 10, '#c79b52');
    }
    // Warm floodlight wash behind colonnade
    ctx.globalAlpha = 0.16;
    rect(108, 286, 114, 76, '#ffe08a');
    ctx.globalAlpha = 1;
    // Classical Doric portico colonnade with fluted highlights & capitals
    for (let x = 112; x < 220; x += 18) {
      frame(x, 276, 9, 86, '#e3c89d');
      rect(x + 1, 277, 3, 84, '#fff4d2');
      rect(x + 6, 277, 2, 84, '#9e8468');
      rect(x - 1, 274, 11, 3, p.gold);
      rect(x - 1, 358, 11, 3, '#8c745c');
      frame(x + 10, 286, 7, 20, '#ffe08a');
      frame(x + 10, 314, 7, 22, '#f2b866');
    }
    // Stepped classical entablature & shadow under eaves
    rect(101, 239, 129, 5, '#fff4d2');
    rect(101, 244, 129, 3, '#6e5849');
    rect(102, 270, 128, 4, '#8c745c');
    rect(102, 271, 128, 2, '#f2c14e');
    // Famous Bund Clock Tower rising above center (x = 144..192, y = 170..242)
    block(144, 170, 48, 72, '#e3c89d', '#7d6552', '#fff4d2', 14);
    rect(142, 170, 52, 3, p.gold);
    // Glowing four-faced clock dial (x = 168, y = 196)
    oval(168, 196, 15, 15, ink);
    oval(168, 196, 14, 14, p.gold);
    oval(168, 196, 11, 11, '#fff4d2');
    line(168, 196, 168, 188, ink, 2);
    line(168, 196, 175, 194, ink, 2);
    // Side clock dial glimpsed on 3D right wall
    oval(199, 194, 4, 9, ink);
    oval(199, 194, 3, 7, '#f2c14e');
    for (let bx = 150; bx <= 178; bx += 14) {
      frame(bx, 218, 8, 16, '#24304a');
      rect(bx + 1, 220, 6, 12, '#ffe08a');
    }
    poly([[142, 170], [168, 150], [202, 164], [192, 170]], '#288f7a', ink);
    line(143, 169, 168, 151, '#6bf0cc', 1);
    line(168, 150, 168, 142, ink, 2);
  }

  function nanjingRoadEdge(g) {
    const { ctx, rect, frame, block, sign, p } = g;
    // Heritage Art Deco corner building leading into Nanjing Road with 3D depth & pilasters
    block(-8, 222, 102, 164, '#b89674', '#634d42', '#e3c89d', 14);
    ctx.globalAlpha = 0.14;
    rect(0, 290, 94, 72, '#ffe08a');
    ctx.globalAlpha = 1;
    // Vertical stone pilasters & stepped cornice
    for (let px = 4; px < 92; px += 22) {
      rect(px, 226, 3, 134, '#d9be94');
      rect(px + 3, 226, 1, 134, '#6e5749');
    }
    rect(-4, 222, 100, 4, '#fff4d2');
    rect(-4, 226, 100, 2, '#5e4c3f');
    for (let wy = 236; wy < 350; wy += 20) {
      for (let wx = 10; wx < 88; wx += 22) {
        frame(wx, wy, 14, 13, '#24304a');
        rect(wx + 2, wy + 2, 10, 9, (wx + wy) % 4 === 0 ? '#ff6ead' : '#ffe08a');
        rect(wx, wy + 13, 14, 2, '#7d6552');
      }
    }
    // Side-wall twilight windows on 3D right face
    for (let wy = 242; wy < 346; wy += 24) {
      rect(98, wy, 5, 11, '#24304a');
      rect(99, wy + 1, 3, 9, '#d9a959');
    }
    // Iconic Nanjing Road vertical & horizontal neon signs
    frame(8, 240, 18, 66, '#13182b', '#42e8f5');
    rect(11, 244, 12, 58, '#1a2442');
    for (let sy = 248; sy < 296; sy += 10) rect(13, sy, 8, 6, '#ff4d94');
    sign(50, 212, 'NANJING', '#8c1d4a', '#ffe08a', 1);
    sign(58, 316, 'SILK', '#144b66', '#42e8f5', 1);
    sign(48, 344, 'BUND', '#8c2624', p.gold, 2);
    // Warm Bund granite quay embankment wall seamlessly anchoring to Waibaidu Bridge
    rect(0, 360, 396, 12, '#856e57');
    rect(0, 360, 396, 3, '#ffe08a');
    for (let qx = 6; qx < 390; qx += 24) rect(qx, 365, 16, 4, '#6e5849');
  }

  function cruisePier(g) {
    const { rect, frame, shadow, sign, p, ink } = g;
    shadow(652, 466, 48, 16);
    frame(610, 434, 84, 72, '#3a2c38', ink);
    for (let i = 0; i < 10; i++) {
      const py = 436 + i * 7;
      rect(612, py, 80, 6, i % 2 === 0 ? '#7d5f4e' : '#96745e');
      rect(612, py, 80, 1, '#c9ad85');
    }
    rect(612, 436, 2, 66, '#42e8f5');
    rect(690, 436, 2, 66, '#42e8f5');
    for (const bx of [612, 690]) {
      for (const by of [434, 464, 492]) {
        frame(bx - 4, by - 4, 9, 14, '#2b3957');
        rect(bx - 3, by - 3, 7, 3, p.gold);
      }
    }
    sign(652, 424, 'CRUISE', '#13182b', '#42e8f5', 1);
  }

  // Authentic Shanghai Art Deco Bund Sunburst & White Magnolia (Yulan) Medallion
  function shanghaiMedallion(g, cx, cy) {
    const { oval, poly, rect } = g;
    const rx = 98, ry = 40;
    // Outer granite & inlaid bronze Art Deco rings
    oval(cx, cy, rx, ry, '#5c4738');
    oval(cx, cy, rx - 3, ry - 1, '#f2c14e');
    oval(cx, cy, rx - 6, ry - 3, '#c9ad85');
    oval(cx, cy, rx - 14, ry - 6, '#3c4a63');
    oval(cx, cy, rx - 18, ry - 8, '#e3c89d');

    // 16 alternating bronze & gold Art Deco sunburst chevron rays
    const pt = (a, r) => [cx + round(Math.cos(a) * r), cy + round(Math.sin(a) * r * 0.41)];
    for (let i = 0; i < 16; i++) {
      const a = (Math.PI * 2 * i) / 16;
      const outerR = (i % 2 === 0) ? rx - 19 : rx - 28;
      const tip = pt(a, outerR);
      const col = (i % 2 === 0) ? '#8a6845' : '#b88c4a';
      poly([[cx, cy], pt(a - Math.PI / 20, 26), tip, pt(a + Math.PI / 20, 26)], col);
      // Small bronze diamond accents along outer granite border
      if (i % 2 === 0) {
        const dp = pt(a, rx - 10);
        rect(dp[0] - 2, dp[1] - 1, 4, 2, '#5c4738');
      }
    }

    // Inner jade-bronze Art Deco frame around the Shanghai White Magnolia
    oval(cx, cy, 34, 14, '#5c4738');
    oval(cx, cy, 31, 13, '#f2c14e');
    oval(cx, cy, 28, 11, '#205e54');

    // 8-petal stylized Shanghai White Magnolia (Yulan) blossom
    for (let i = 0; i < 8; i++) {
      const a = (Math.PI * 2 * i) / 8 + Math.PI / 8;
      const pTip = pt(a, 24);
      const pL = pt(a - 0.28, 12);
      const pR = pt(a + 0.28, 12);
      poly([[cx, cy], pL, pTip, pR], (i % 2 === 0) ? '#fff4d2' : '#e3c89d', '#8a6845');
    }
    // Golden magnolia center stamen
    oval(cx, cy, 8, 3, '#b8302c');
    oval(cx, cy, 5, 2, '#f2c14e');
  }

  // Drawn in Pass 3 over the promenade paving so the moon-gate arch, wooden threshold,
  // and stone steps are 100% crisp and never buried behind the seawall.
  function yuGardenPavilion(g) {
    const { rect, frame, poly, oval, arch, line, sign, shadow, cluster, p, ink } = g;
    shadow(108, 550, 118, 12);
    // Whitewashed courtyard garden wall & raised stone plinth
    frame(-4, 456, 224, 92, '#e3c89d', ink);
    rect(0, 456, 220, 8, '#212b42');
    // Raised granite courtyard plinth (y = 538..548)
    rect(0, 538, 220, 10, '#8f775d');
    rect(0, 538, 220, 2, '#fff0c4');
    // Complete ground-level Moon-Gate archway raised cleanly on stone steps
    arch(54, 538, 46, 52, '#24182b', '#b8302c');
    arch(54, 538, 36, 44, '#4f2433', '#f2c14e');
    // Warm glowing interior lantern glimpse inside moon gate
    oval(54, 512, 5, 6, '#ffe08a');
    // Carved wooden threshold & 2 granite entry steps cleanly meeting the promenade
    frame(32, 536, 44, 5, '#7a1c20');
    frame(26, 541, 56, 6, '#c9ad85');
    rect(28, 542, 52, 2, '#fff4d2');
    frame(20, 547, 68, 6, '#b59872');
    rect(22, 548, 64, 2, '#e3c89d');

    // Crimson lacquer pavilion facade
    for (const px of [104, 140, 176, 206]) {
      frame(px, 446, 7, 94, '#b8302c');
      rect(px + 1, 448, 2, 90, '#e85a50');
    }
    for (const wx of [114, 150, 184]) {
      frame(wx, 466, 22, 30, '#541419');
      rect(wx + 2, 468, 18, 26, '#ffe08a');
      rect(wx + 10, 468, 2, 26, '#8c2624');
      rect(wx + 2, 480, 18, 2, '#8c2624');
    }
    // Lower upturned pavilion eave (y = 426..452)
    poly([[-6, 448], [16, 424], [206, 424], [232, 448], [218, 454], [0, 454]], '#1c263b', ink);
    poly([[8, 445], [22, 426], [200, 426], [216, 445]], '#2b3a59');
    for (let rx = 24; rx <= 204; rx += 10) line(rx, 426, rx + (rx < 112 ? -5 : 5), 448, '#465d82');
    rect(224, 442, 8, 5, p.gold);
    // Upper pagoda tier (y = 384..426)
    frame(44, 404, 134, 22, '#b8302c');
    for (let wx = 54; wx < 168; wx += 18) rect(wx, 408, 10, 12, '#ffe08a');
    poly([[20, 404], [52, 378], [172, 378], [204, 404], [190, 409], [34, 409]], '#1c263b', ink);
    poly([[34, 401], [58, 380], [166, 380], [190, 401]], '#2d3f5e');
    rect(52, 376, 120, 3, p.gold);
    rect(20, 398, 7, 5, p.gold);
    rect(197, 398, 7, 5, p.gold);
    // String of glowing red lanterns under the eaves
    for (const lx of [28, 76, 122, 166, 208]) {
      rect(lx, 452, 1, 5, p.gold);
      oval(lx, 461, 5, 6, ink);
      oval(lx, 461, 4, 5, '#e83b3b');
      rect(lx - 1, 459, 2, 3, '#ffe08a');
      rect(lx - 2, 456, 5, 1, p.gold);
      rect(lx - 2, 466, 5, 1, p.gold);
    }
    // Nine-Turn zigzag stone parapet edge bordering right courtyard wing
    poly([[94, 546], [148, 554], [178, 546], [224, 546], [224, 553], [94, 553]], '#c9ad85', ink);
    sign(112, 412, 'YU GARDEN', '#8c2624', p.gold, 1);
    sign(168, 506, 'TEA', '#8c2624', '#ffe08a', 1);
    for (const [fx, fy] of [[18, 434], [218, 430], [224, 514]]) {
      cluster(fx, fy, 11, p.leaves, fx);
    }
  }

  function bundPromenade(g) {
    const { rect, frame, line, paving, sign, p, ink } = g;
    // Classic Waitan granite & limestone boardwalk paving
    paving(498);
    // Granite coping along the riverfront embankment
    rect(220, 494, 1060, 12, '#8f775d');
    rect(220, 494, 1060, 3, '#fff0c4');
    for (let x = 224; x < 1276; x += 20) rect(x, 498, 18, 6, '#c9ad85');

    // Decorative promenade border stripes
    for (let j = 0; j < 2; j++) {
      rect(220, 548 + j * 3, 1060, 2, j === 0 ? '#a48966' : '#fff0c4');
    }

    // Authentic Shanghai Art Deco Sunburst & White Magnolia plaza medallion
    shanghaiMedallion(g, 652, 604);

    // Ornate Art Deco Bund stone & wrought-iron balustrade along the river edge
    for (const [left, right] of [[228, 608], [696, 1272]]) {
      rect(left, 480, right - left, 4, ink);
      rect(left, 481, right - left, 2, '#e3c89d');
      for (let x = left; x < right; x += 28) {
        frame(x, 478, 7, 22, '#c9ad85');
        rect(x + 1, 479, 5, 2, '#fff4d2');
        line(x + 7, 486, x + 28, 486, '#364463', 1);
        line(x + 7, 492, x + 28, 492, '#364463', 1);
        rect(x + 15, 484, 4, 10, '#f2c14e');
      }
    }
    sign(486, 474, 'WAITAN', '#13182b', p.gold, 1);
    sign(804, 474, 'THE BUND', '#13182b', '#42e8f5', 1);
    sign(1168, 474, 'TRAM STOP', '#8c2624', '#ffe08a', 1);

    // Yu Garden pavilion sits cleanly on top of the western promenade paving
    yuGardenPavilion(g);

    // Dedicated Bund Sightseeing Tramway Avenue (y = 692..719, 100% unobstructed)
    rect(0, 691, 1280, 3, '#5c4738');
    rect(0, 692, 1280, 1, '#fff0c4');
    rect(0, 694, 1280, 26, '#5c5350');
    for (let x = 0; x < 1280; x += 24) {
      rect(x + 2, 696, 10, 22, '#4a4342');
      rect(x + 4, 704, 6, 10, '#6e6058');
    }
    // Dual gleaming steel sightseeing tram rails at y = 704 and y = 714
    rect(0, 703, 1280, 3, '#262f42');
    rect(0, 704, 1280, 1, '#dce6fa');
    rect(0, 713, 1280, 3, '#262f42');
    rect(0, 714, 1280, 1, '#dce6fa');
  }

  PC.SceneComposer.defineBackdrop('shanghai', (composer, cfg) => {
    const draw = ctx => PC.StreetKit.painter(ctx, cfg.palette);

    composer.pass(1, 'twilight sky, Lujiazui skyline and Huangpu River', ctx => {
      const g = draw(ctx);
      sky(g);
      pudongSkyline(g);
      huangpuRiver(g);
    });

    composer.pass(2, 'Historic Bund, anchored Waibaidu Bridge and Cruise Pier', ctx => {
      const g = draw(ctx);
      waibaiduBridge(g);
      peaceHotel(g);
      customsHouse(g);
      nanjingRoadEdge(g);
      cruisePier(g);
    });

    composer.pass(3, 'Waitan promenade, Magnolia medallion, Yu Garden and Tramway', ctx => {
      bundPromenade(draw(ctx));
    });
  });
})(window);
