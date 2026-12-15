/* Kyoto sakura-twilight panorama: Arashiyama Bamboo Grove, Kinkaku-ji,
   Kiyomizu-dera wooden stage, 5-story Yasaka Pagoda & Ninenzaka slope,
   Gion machiya roofs, Fushimi Inari & Senbon Torii, Kamo River,
   Sanjo Bridge, turtle stepping stones, Noryo-Yuka decks & Viewing Pier. */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const hash = PC.MathUtils.hash2D;
  const round = Math.round;

  function sky(g) {
    const { ctx, rect, cloud, oval, poly } = g;
    // 10 sakura-dusk sky bands from twilight indigo-violet to dusty rose-gold
    const bands = [
      '#242042', '#332b54', '#483869', '#614678', '#7f5682',
      '#a36887', '#c77f8a', '#e09a92', '#f2b89e', '#ffd8b0'
    ];
    for (let i = 0; i < bands.length; i++) {
      rect(0, i * 19, 1280, 20, bands[i]);
      if (i > 0) PC.DrawUtils.drawDitherSeam(ctx, 0, i * 19 - 4, 1280, 4, bands[i], 0.55);
    }

    // Soft twilight crescent moon & rose-gold horizon glow
    PC.SkyWaterKit.drawCelestialGlow(ctx, 292, 62, [
      { rx: 68, ry: 54, col: '#ffe8bf', alpha: 0.12 },
      { rx: 38, ry: 34, col: '#fff2d1', alpha: 0.22 },
      { rx: 22, ry: 20, col: '#fff9e6', alpha: 0.34 }
    ]);
    oval(292, 62, 13, 13, '#fff5d6');
    oval(298, 59, 11, 11, '#483869');

    // Distant twilight stars in upper sky
    for (let i = 0; i < 28; i++) {
      const sx = round(hash(i, 11) * 1260) + 10;
      const sy = round(hash(i, 29) * 74) + 6;
      rect(sx, sy, (i % 4 === 0) ? 2 : 1, 1, '#fff5e0');
    }

    // Sakura-dusk clouds lit from beneath in peach & dusty lavender
    const duskCloud = ['#5b4b75', '#b87687', '#f7c8b0'];
    const placements = [
      [96, 56, 72], [238, 92, 62], [434, 64, 84], [696, 52, 78],
      [888, 78, 88], [1124, 56, 76], [1246, 94, 58]
    ];
    for (let i = 0; i < placements.length; i++) {
      cloud(placements[i][0], placements[i][1], placements[i][2], duskCloud, placements[i][0]);
    }

    // Far western Arashiyama & Kitayama indigo mountain range
    poly([
      [0, 184], [64, 152], [148, 138], [238, 158], [336, 146],
      [442, 174], [548, 166], [662, 150], [786, 168], [918, 144],
      [1054, 132], [1182, 148], [1280, 142], [1280, 360], [0, 360]
    ], '#3b375c');

    // Closer Higashiyama wooded mountain ridge with misty twilight tint
    poly([
      [0, 212], [92, 188], [198, 194], [296, 176], [408, 198],
      [536, 184], [678, 192], [812, 182], [954, 168], [1096, 162],
      [1218, 178], [1280, 172], [1280, 360], [0, 360]
    ], '#2d2b4a');

    // Distant golden Kinkaku-ji (Golden Pavilion) glinting on the northwest hillside
    const kx = 168, ky = 178;
    rect(kx - 14, ky + 10, 28, 10, '#e8b948');
    rect(kx - 12, ky + 12, 24, 6, '#ffe38f');
    poly([[kx - 18, ky + 10], [kx, ky + 4], [kx + 18, ky + 10]], '#3b354a');
    rect(kx - 10, ky + 2, 20, 6, '#f2c85b');
    poly([[kx - 14, ky + 2], [kx, ky - 5], [kx + 14, ky + 2]], '#3b354a');
    rect(kx - 1, ky - 10, 2, 6, '#ffe38f');
    rect(kx - 3, ky - 9, 6, 2, '#fff5d6');
    // Mirror Pond gold reflection right beneath Kinkaku-ji
    rect(kx - 16, ky + 20, 32, 4, '#243152');
    rect(kx - 10, ky + 21, 20, 2, '#d9a441');
  }

  function kamoRiver(g) {
    const { rect, ctx, line } = g;
    // Deep twilight-indigo & plum Kamo River water bands (y=356..488)
    const bands = [
      '#242547', '#2b2d54', '#333661', '#3d3f6e',
      '#4a4978', '#575280', '#3d3d66', '#28294a'
    ];
    for (let y = 356; y <= 488; y++) {
      const idx = Math.min(bands.length - 1, Math.floor((y - 356) / 17));
      rect(0, y, 1280, 1, bands[idx]);
      if (idx > 0 && (y - 356) % 17 < 5) {
        for (let x = 0; x < 1280; x += 22) {
          if (hash(x, y) < 0.45) rect(x, y, 13, 1, bands[idx - 1]);
        }
      }
    }
    // Horizontal current ripple texture
    for (let i = 0; i < 1600; i++) {
      const x = round(hash(i, 71) * 1280);
      const y = 360 + round(hash(i, 23) * 120);
      ctx.globalAlpha = i % 3 ? 0.22 : 0.12;
      rect(x, y, 4 + (i % 16), 1, i % 2 ? '#a89ec9' : '#181730');
    }
    // Warm amber paper-lantern & sakura dusk reflections across Kamo River
    for (let i = 0; i < 240; i++) {
      const u = hash(i, 83);
      const rx = 180 + round(hash(i, 17) * 1060);
      ctx.globalAlpha = 0.44 - u * 0.28;
      rect(rx, 368 + round(u * 106), 4 + (i % 14), 1, (i % 3 === 0) ? '#f2b8c6' : '#ffd87d');
    }
    // Vertical glowing reflections of Yasaka Pagoda, Sanjo Bridge & Noryo-Yuka lanterns
    for (let i = 0; i < 110; i++) {
      const y = 374 + round(hash(i, 31) * 102);
      ctx.globalAlpha = 0.30;
      rect(536 + round((hash(i, 5) - 0.5) * 44), y, 5 + (i % 10), 2, '#ffd87d');
      rect(960 + round((hash(i, 9) - 0.5) * 140), y, 6 + (i % 12), 2, '#ffae63');
      rect(1120 + round((hash(i, 13) - 0.5) * 110), y, 5 + (i % 10), 2, '#c94432');
    }
    // Shadow band directly under the stone embankment quay wall
    ctx.globalAlpha = 0.50;
    rect(0, 478, 1280, 10, '#161429');
    ctx.globalAlpha = 1;
    line(0, 356, 1280, 356, '#d49a8e');

    // Mossy Kyoto granite embankment quay wall (y=486..514)
    rect(0, 486, 1280, 26, '#524b4d');
    rect(0, 486, 1280, 2, '#1d1826');
    for (let row = 0; row < 3; row++) {
      const ry = 489 + row * 6;
      const off = (row & 1) ? 14 : 0;
      for (let x = -off; x < 1280; x += 28) {
        rect(x, ry, 26, 5, (x + row * 7) % 56 === 0 ? '#696062' : '#5c5457');
        rect(x, ry, 26, 1, '#82787a');
        rect(x + 26, ry, 2, 5, '#332d30');
        if (hash(x, ry) > 0.78) rect(x + 4, ry + 3, 6, 2, '#4d6e46');
      }
    }
    // Waterline foam glint at base of granite wall
    for (let x = 6; x < 1280; x += 24) {
      rect(x, 485, 9 + (x % 8), 1, '#d6c8e0');
    }
  }

  function kyotoPlazaMosaic(g, cx, cy) {
    const { rect, oval, poly, line, ink } = g;
    // Traditional Kyoto granite medallion with five-petal cherry blossom (sakura-mon)
    oval(cx, cy, 88, 36, '#3b3545');
    oval(cx, cy, 84, 34, '#c9bfb2');
    oval(cx, cy, 76, 30, '#857c76');
    oval(cx, cy, 72, 28, '#aba198');
    // 10 radial stone spokes
    for (let i = 0; i < 10; i++) {
      const a = (Math.PI * 2 * i) / 10;
      const x1 = cx + round(Math.cos(a) * 28);
      const y1 = cy + round(Math.sin(a) * 11);
      const x2 = cx + round(Math.cos(a) * 72);
      const y2 = cy + round(Math.sin(a) * 28);
      line(x1, y1, x2, y2, i % 2 ? '#5c5457' : '#c94432', 2);
      rect(x2 - 2, y2 - 1, 4, 2, '#ece2d4');
    }
    // Inner dark slate ring framing a 5-petal sakura crest
    oval(cx, cy, 34, 15, ink);
    oval(cx, cy, 32, 14, '#4a415c');
    oval(cx, cy, 27, 11, '#282336');
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (Math.PI * 2 * i) / 5;
      const px = cx + round(Math.cos(a) * 13);
      const py = cy + round(Math.sin(a) * 5.5);
      oval(px, py, 7, 3, '#f2b8c6');
      oval(px, py, 4, 2, '#ffe3ec');
    }
    oval(cx, cy, 5, 2, '#ffd87d');
  }

  function promenadeAndPier(g) {
    const { rect, frame, paving, shadow } = g;
    paving(512);
    // Upper granite coping curb along the Kamo River embankment
    rect(0, 504, 1280, 10, '#6e6563');
    rect(0, 504, 1280, 3, '#ded4c8');
    for (let x = 0; x < 1280; x += 24) rect(x, 508, 22, 5, '#968c87');

    // River-stone dark cobble strip (y=514..540)
    for (let y = 515; y < 540; y += 7) {
      const off = ((y / 7) | 0) % 2 ? 7 : 0;
      for (let x = -off; x < 1280; x += 14) {
        const k = hash(x, y);
        rect(x, y, 13, 6, k > 0.6 ? '#7d7470' : (k > 0.25 ? '#6b6361' : '#595252'));
        rect(x, y, 12, 1, '#9c928d');
      }
    }
    rect(0, 540, 1280, 3, '#474042');
    rect(0, 543, 1280, 2, '#d9cfc3');

    // Hanamikoji ceremonial dark-slate & granite stepping band (y=612..652)
    rect(0, 610, 1280, 2, '#474042');
    for (let y = 612; y < 652; y += 10) {
      const off = ((y / 10) | 0) % 2 ? 16 : 0;
      for (let x = -off; x < 1280; x += 32) {
        const k = hash(x, y);
        rect(x, y, 31, 9, k > 0.55 ? '#807778' : '#70686b');
        rect(x, y, 30, 1, '#a69c99');
      }
    }
    rect(0, 652, 1280, 2, '#d9cfc3');
    rect(0, 654, 1280, 2, '#474042');

    // Fallen sakura petal flecks scattered across the stone promenade
    for (let i = 0; i < 140; i++) {
      const px = round(hash(i, 37) * 1268) + 6;
      const py = 522 + round(hash(i, 53) * 188);
      rect(px, py, 2, 1, (i % 3 === 0) ? '#ffe3ec' : '#f2b8c6');
    }

    // Kyoto Sakura Crest Plaza Medallion
    kyotoPlazaMosaic(g, 630, 626);

    // Wooden Kamo River Viewing Pier (x=582..678, y=452..524)
    shadow(632, 484, 54, 24);
    frame(582, 452, 96, 70, '#4a3531');
    for (let i = 0; i < 10; i++) {
      rect(584, 454 + i * 7, 92, 6, i % 2 ? '#8f6246' : '#a67554');
      rect(584, 454 + i * 7, 92, 1, '#cf9e78');
      rect(588, 457 + i * 7, 2, 2, '#2e201e');
      rect(670, 457 + i * 7, 2, 2, '#2e201e');
    }
    // Traditional cedar railing posts with vermilion & gold giboshi caps
    for (const x of [582, 676]) {
      for (const y of [450, 482, 512]) {
        frame(x - 4, y - 4, 10, 16, '#4a3531');
        rect(x - 3, y - 4, 8, 4, '#c94432');
        rect(x - 2, y - 6, 6, 3, '#e8b948');
      }
    }
  }

  function arashiyamaBamboo(g) {
    const { rect, cluster, sign } = g;
    const bambooGreens = ['#1d3b2b', '#2b573b', '#3f784c', '#609e63', '#94c482'];
    // Dense layered Arashiyama bamboo grove on far left (x=0..138)
    for (let i = 0; i < 24; i++) {
      const bx = 4 + i * 5 + (i % 3);
      const topY = 176 + round(hash(i, 13) * 34);
      const w = (i % 3 === 0) ? 4 : 3;
      const col = (i % 2 === 0) ? '#3f784c' : '#2b573b';
      rect(bx, topY, w, 356 - topY, col);
      rect(bx, topY, 1, 356 - topY, '#7bb876');
      for (let ny = topY + 14; ny < 348; ny += 18) {
        rect(bx - 1, ny, w + 2, 2, '#1d3b2b');
        rect(bx, ny - 1, w, 1, '#94c482');
      }
    }
    // Feathery bamboo leaf clusters overhead
    for (let i = 0; i < 16; i++) {
      const cx = 8 + i * 8;
      const cy = 186 + round(hash(i, 27) * 36);
      cluster(cx, cy, 11 + (i % 5), bambooGreens, i + 9);
    }
    sign(68, 304, 'ARASHIYAMA', '#1d3b2b', '#ffd87d', 1);
  }

  function kiyomizuDera(g) {
    const { rect, frame, block, poly, line, cluster, sign, p, ink } = g;
    const mapleCols = ['#4d1f26', '#7d292d', '#b53b32', '#db6242', '#f29a57'];
    // Wooded Mt. Otowa hillside with cherry blossoms & crimson maples behind stage
    for (let i = 0; i < 20; i++) {
      const tx = 148 + i * 11;
      const ty = 266 + round(hash(i, 19) * 48);
      cluster(tx, ty, 12 + (i % 6), (i % 3 === 0) ? p.leaves : mapleCols, i + 3);
    }
    // Iconic interlocking timber scaffolding (kakezukuri stilts) supporting the stage
    const sx = 176, sw = 176, sy = 264, sh = 92;
    for (let x = sx; x <= sx + sw; x += 16) {
      rect(x, sy, 4, sh, '#3d2824');
      rect(x + 1, sy, 1, sh, '#6b493f');
    }
    for (let y = sy + 10; y < sy + sh; y += 16) {
      rect(sx, y, sw + 4, 3, '#4a322c');
      rect(sx, y, sw + 4, 1, '#785449');
    }
    // Diagonal timber bracing beams
    for (let x = sx; x < sx + sw; x += 32) {
      line(x + 2, sy + 12, x + 32, sy + 44, '#3d2824', 2);
      line(x + 32, sy + 12, x + 2, sy + 44, '#3d2824', 2);
    }
    // Grand wooden viewing stage veranda & vermilion railing
    block(166, 250, 196, 16, '#87573e', '#4a3026', '#c78c65', 8);
    rect(166, 242, 196, 3, '#c94432');
    for (let x = 168; x <= 360; x += 12) rect(x, 243, 3, 8, '#c94432');

    // Kiyomizu-dera Main Hall (Hondo) timber body & warm glowing shrine interior
    block(190, 206, 148, 42, '#593b34', '#33211e', '#8c6154', 10);
    for (let x = 200; x <= 326; x += 14) {
      frame(x, 216, 10, 22, '#282336');
      rect(x + 2, 218, 6, 18, '#ffd87d');
      rect(x + 2, 226, 6, 2, '#593b34');
    }
    // Sweeping hinoki cypress-bark hip-and-gable (irimoya) roof
    poly([[162, 210], [202, 178], [326, 178], [366, 210]], '#3b323b', ink);
    poly([[170, 208], [206, 182], [322, 182], [358, 208]], '#524652');
    poly([[196, 182], [264, 160], [332, 182]], '#3b323b', ink);
    poly([[204, 180], [264, 164], [324, 180]], '#665866');
    rect(210, 160, 108, 4, '#241e26');
    rect(208, 157, 6, 6, '#e8b948');
    rect(314, 157, 6, 6, '#e8b948');

    // Foreground sakura & maple crowns framing the base of the timber stilts
    for (let i = 0; i < 10; i++) {
      cluster(164 + i * 22, 336 + (i % 2) * 8, 14, (i % 2) ? p.leaves : mapleCols, i + 41);
    }
    sign(264, 294, 'KIYOMIZU', '#4a3026', '#ffd87d', 1);
  }

  function yasakaPagodaAndNinenzaka(g) {
    const { rect, frame, block, poly, cluster, sign, p, ink } = g;
    // Stepped Ninenzaka machiya roofs flanking the pagoda (x=378..658)
    const roofs = [
      [382, 286, 66, 70], [418, 268, 56, 88],
      [584, 270, 62, 86], [622, 290, 52, 66]
    ];
    for (let i = 0; i < roofs.length; i++) {
      const [rx, ry, rw, rh] = roofs[i];
      block(rx, ry, rw, rh, '#4a3531', '#2b1e1c', '#735349', 8);
      poly([[rx - 6, ry + 2], [rx + 6, ry - 12], [rx + rw - 6, ry - 12], [rx + rw + 6, ry + 2]], '#485469', ink);
      poly([[rx - 2, ry], [rx + 8, ry - 9], [rx + rw - 8, ry - 9], [rx + rw + 2, ry]], '#63738f');
      for (let wx = rx + 8; wx < rx + rw - 10; wx += 14) {
        frame(wx, ry + 10, 9, 12, '#282336');
        rect(wx + 2, ry + 12, 5, 8, '#ffd87d');
      }
    }

    // Towering 5-story Yasaka Pagoda (Hokan-ji) centered at cx=536
    const cx = 536;
    // Stone foundation terrace
    block(cx - 46, 318, 92, 38, '#7a7270', '#4d4748', '#b8afa8', 8);

    // Five tapered pagoda tiers from bottom (tier 0) to top (tier 4)
    for (let tier = 0; tier < 5; tier++) {
      const baseY = 318 - tier * 38;
      const bodyW = 68 - tier * 8;
      const roofW = bodyW + 30;
      const bodyH = 26;
      const bx = cx - (bodyW >> 1);
      // White shikkui plaster & dark cedar pillar tier
      block(bx, baseY - bodyH, bodyW, bodyH, '#ece2d4', '#8c837c', '#fff5e6', 6);
      // Timber brackets & vermilion trim
      rect(bx, baseY - bodyH, bodyW, 3, '#4a3531');
      rect(bx + 2, baseY - 6, bodyW - 4, 2, '#c94432');
      // Warm glowing central lattice window
      frame(cx - 8, baseY - bodyH + 6, 16, 12, '#282336');
      rect(cx - 6, baseY - bodyH + 8, 12, 8, '#ffd87d');
      rect(cx - 1, baseY - bodyH + 8, 2, 8, '#4a3531');
      // Sweeping upturned slate-blue kawara tile eaves
      const ry = baseY - bodyH;
      const halfR = roofW >> 1;
      poly([
        [cx - halfR - 6, ry - 2],
        [cx - halfR + 12, ry - 14],
        [cx + halfR - 12, ry - 14],
        [cx + halfR + 6, ry - 2],
        [cx + halfR + 2, ry + 3],
        [cx - halfR - 2, ry + 3]
      ], '#485469', ink);
      poly([
        [cx - halfR, ry - 1],
        [cx - halfR + 14, ry - 11],
        [cx + halfR - 14, ry - 11],
        [cx + halfR, ry - 1]
      ], '#63738f');
      // Subtle tile rib lines
      for (let tx = cx - halfR + 10; tx < cx + halfR - 8; tx += 8) {
        rect(tx, ry - 9, 2, 9, '#313a4a');
      }
    }

    // Tall bronze sorin spire finial rising to y=58
    const topY = 128;
    poly([[cx - 16, topY - 12], [cx, topY - 26], [cx + 16, topY - 12]], '#485469', ink);
    rect(cx - 2, 58, 4, topY - 82, '#e8b948');
    rect(cx - 1, 58, 2, topY - 82, '#fff2b8');
    for (let sy = 70; sy <= 98; sy += 6) {
      rect(cx - 5, sy, 10, 2, '#e8b948');
    }
    rect(cx - 4, 58, 8, 4, '#ffd87d');

    // Blooming sakura trees tucked beside Ninenzaka slope
    cluster(412, 326, 16, p.leaves, 17);
    cluster(638, 328, 15, p.leaves, 29);
    sign(536, 322, 'YASAKA', '#282336', '#ffd87d', 1);
  }

  function gionMachiyaRow(g) {
    const { rect, frame, block, poly, sign, ink } = g;
    // Traditional Gion machiya townhouse roofs along x=676..886
    const houses = [
      [676, 276, 56, 80], [734, 264, 52, 92],
      [788, 274, 50, 82], [840, 268, 48, 88]
    ];
    for (let i = 0; i < houses.length; i++) {
      const [x, y, w, h] = houses[i];
      block(x, y, w, h, '#42302d', '#261b1a', '#6b4e47', 7);
      poly([[x - 4, y + 2], [x + 6, y - 10], [x + w - 6, y - 10], [x + w + 4, y + 2]], '#485469', ink);
      poly([[x, y], [x + 8, y - 8], [x + w - 8, y - 8], [x + w, y]], '#60708c');
      // Upper shoji windows & lower koshi latticework
      for (let wx = x + 6; wx < x + w - 10; wx += 14) {
        frame(wx, y + 10, 10, 14, '#282336');
        rect(wx + 2, y + 12, 6, 10, '#ffd87d');
        rect(wx + 5, y + 12, 1, 10, '#42302d');
      }
      // Hanging glowing red Gion lantern under eaves
      frame(x + (w >> 1) - 3, y + 28, 7, 10, '#c94432');
      rect(x + (w >> 1) - 1, y + 30, 3, 6, '#ffe38f');
    }
    sign(780, 320, 'GION', '#9e281e', '#fff2d6', 1);
  }

  function fushimiInari(g) {
    const { rect, frame, block, poly, cluster, sign, p, ink } = g;
    const pineCols = ['#1b3328', '#274a37', '#386649', '#51855e', '#7aa87e'];
    // Forested Mt. Inari cedar & sakura backdrop on right (x=888..1280)
    for (let i = 0; i < 24; i++) {
      const tx = 896 + i * 16;
      const ty = 196 + round(hash(i, 41) * 76);
      cluster(tx, ty, 14 + (i % 7), (i % 4 === 0) ? p.leaves : pineCols, i + 19);
    }

    // Winding vermilion Senbon Torii (Thousand Torii Tunnel) climbing Mt. Inari
    const path = [
      [1236, 206, 26, 28], [1206, 214, 28, 30], [1174, 222, 30, 32],
      [1144, 232, 32, 36], [1124, 244, 34, 38], [1142, 258, 36, 40],
      [1172, 272, 38, 42], [1196, 288, 40, 44], [1166, 304, 44, 48],
      [1132, 318, 48, 52], [1096, 330, 52, 56]
    ];
    for (let i = 0; i < path.length; i++) {
      const [cx, topY, w, h] = path[i];
      const hw = w >> 1;
      const pw = Math.max(3, round(w * 0.12));
      // Dark shadow passage inside tunnel
      rect(cx - hw + pw, topY + 6, w - pw * 2, h - 6, '#2b1921');
      // Vermilion pillars & black bases
      rect(cx - hw, topY + 5, pw, h - 5, '#c94432');
      rect(cx + hw - pw, topY + 5, pw, h - 5, '#c94432');
      rect(cx - hw, topY + h - 5, pw, 5, '#241e2b');
      rect(cx + hw - pw, topY + h - 5, pw, 5, '#241e2b');
      // Lower nuki crossbeam & curved top kasagi cap
      rect(cx - hw - 3, topY + 10, w + 6, 3, '#c94432');
      rect(cx - hw - 5, topY + 3, w + 10, 4, '#e05843');
      rect(cx - hw - 6, topY, w + 12, 3, '#241e2b');
    }

    // Fushimi Inari Grand Romon Shrine Gate (left of the tunnel, x=918..1056)
    block(932, 250, 108, 86, '#c94432', '#7a221a', '#eb6e5b', 10);
    // White shikkui upper gallery panels & gold shrine crest
    rect(940, 260, 92, 20, '#ece2d4');
    for (let x = 948; x <= 1024; x += 14) rect(x, 260, 4, 20, '#c94432');
    frame(974, 290, 24, 42, '#241c2b');
    rect(978, 296, 16, 32, '#ffd87d');
    rect(985, 296, 2, 32, '#87261c');
    // Curved double-tiered Romon roof
    poly([[910, 254], [936, 228], [1036, 228], [1062, 254]], '#485469', ink);
    poly([[918, 252], [940, 232], [1032, 232], [1054, 252]], '#63738f');
    poly([[928, 230], [986, 204], [1044, 230]], '#485469', ink);
    poly([[938, 228], [986, 209], [1034, 228]], '#7384a3');
    rect(960, 202, 52, 4, '#e8b948');

    // Pair of carved stone Kitsune (fox) guardians flanking the shrine entrance
    for (const fx of [956, 1016]) {
      frame(fx - 5, 322, 10, 12, '#aba198');
      rect(fx - 3, 312, 6, 10, '#d9d0c7');
      rect(fx - 3, 309, 2, 4, '#d9d0c7');
      rect(fx + 1, 309, 2, 4, '#d9d0c7');
      rect(fx - 3, 318, 6, 3, '#c94432'); // red votive bib
    }
    sign(986, 336, 'INARI', '#9e281e', '#ffd87d', 1);
  }

  function keihanViaduct(g) {
    const { rect, line, ink } = g;
    // Far-bank Keihan riverside embankment rail line (y=346..358)
    rect(0, 348, 1280, 10, '#5c5457');
    rect(0, 346, 1280, 2, '#9c928d');
    for (let x = 0; x < 1280; x += 24) rect(x, 350, 20, 6, '#474042');
    // Subtle overhead catenary poles & wire
    for (let x = 36; x < 1280; x += 96) {
      rect(x, 326, 2, 22, '#312c3d');
      rect(x - 4, 326, 10, 2, '#312c3d');
    }
    line(0, 328, 1280, 328, '#312c3d');
  }

  function sanjoBridgeAndSteppingStones(g) {
    const { rect, frame, oval, poly, block, sign, ink } = g;
    // Wooden Sanjo-ohashi Bridge spanning left-center Kamo River (x=180..620, y=370..408)
    // Stone & cedar bridge piers in the river
    for (let x = 204; x <= 596; x += 64) {
      frame(x, 388, 12, 26, '#594036');
      rect(x + 2, 390, 3, 22, '#8c6652');
      rect(x - 2, 412, 16, 3, '#9cb0c9'); // waterline ripple
    }
    // Bridge deck & timber crossbeams
    rect(180, 384, 440, 10, '#78523d');
    rect(180, 384, 440, 3, '#b88563');
    rect(180, 392, 440, 2, '#3d2822');
    // Wooden balustrade railing & iconic bronze giboshi onion finials
    rect(180, 372, 440, 3, '#96684d');
    rect(180, 378, 440, 2, '#6e4937');
    for (let x = 184; x <= 616; x += 36) {
      frame(x, 370, 6, 16, '#5c3c2e');
      // Bronze giboshi finial cap
      rect(x, 366, 6, 4, '#3e7868');
      rect(x + 1, 364, 4, 3, '#63a895');
      rect(x + 2, 362, 2, 2, '#ffd87d');
    }

    // Iconic Kamo River Turtle Stepping Stones (tobi-ishi) across x=646..834, y=422..448
    const stones = [
      [660, 424, true], [688, 434, false], [716, 426, true],
      [744, 438, false], [772, 428, true], [802, 436, false], [826, 424, true]
    ];
    for (let i = 0; i < stones.length; i++) {
      const [sx, sy, isTurtle] = stones[i];
      // Soft water ripple ring around each stone
      oval(sx, sy + 2, 12, 5, '#8590b8');
      oval(sx, sy, 10, 4, '#c9bfb2');
      oval(sx, sy - 1, 8, 3, '#e3dad0');
      if (isTurtle) {
        // Carved turtle head & four flippers
        rect(sx + 8, sy - 2, 4, 3, '#c9bfb2');
        rect(sx - 9, sy - 3, 3, 2, '#aba198');
        rect(sx - 9, sy + 1, 3, 2, '#aba198');
        rect(sx + 4, sy - 4, 3, 2, '#aba198');
        rect(sx + 4, sy + 2, 3, 2, '#aba198');
      }
    }

    // Noryo-Yuka riverside wooden dining decks on stilts (x=844..1276, y=354..418)
    for (let x = 856; x <= 1264; x += 28) {
      rect(x, 382, 4, 36, '#3d2824');
      rect(x + 1, 382, 1, 36, '#6e4c3e');
    }
    // Cross-braced platform floor & bamboo railings
    block(844, 372, 430, 12, '#8f6246', '#4a3026', '#c7936d', 6);
    rect(844, 362, 430, 2, '#b88563');
    for (let x = 848; x < 1272; x += 18) rect(x, 363, 2, 10, '#5c3c2e');
    // Glowing paper lanterns & low chabudai dining tables along the decks
    for (let x = 868; x <= 1252; x += 48) {
      frame(x, 366, 20, 6, '#3d2824');
      rect(x + 3, 364, 4, 3, '#fff2d6');
      rect(x + 12, 364, 4, 3, '#c94432');
      // Overhead lantern string pole & glowing chochin
      rect(x + 24, 344, 2, 28, '#2b1e1c');
      frame(x + 20, 346, 9, 11, '#ffd87d');
      rect(x + 22, 348, 5, 7, '#fff5d6');
      rect(x + 21, 347, 7, 2, '#c94432');
    }
    sign(1058, 390, 'NORYO-YUKA', '#3d2824', '#ffd87d', 1);
  }

  function gionCornerTeahouse(g) {
    const { rect, frame, block, poly, sign, shadow, ink } = g;
    // Historic Gion machiya teahouse framing the far-left embankment (x=-8..162)
    shadow(78, 534, 94, 14);
    block(-8, 418, 166, 114, '#473330', '#261a19', '#6e4f48', 14);
    // Sweeping kawara tiled overhang roof
    poly([[-10, 420], [10, 404], [156, 404], [172, 420]], '#485469', ink);
    poly([[-6, 418], [12, 407], [154, 407], [166, 418]], '#63738f');
    // Upper glowing shoji lattice windows
    for (const x of [16, 62, 108]) {
      frame(x, 428, 30, 28, '#282336');
      rect(x + 2, 430, 26, 24, '#ffd87d');
      for (let gx = x + 8; gx < x + 26; gx += 6) rect(gx, 430, 1, 24, '#473330');
      rect(x + 2, 442, 26, 2, '#473330');
    }
    // Lower koshi vertical cedar slats & glowing entrance noren
    rect(4, 466, 150, 62, '#332321');
    for (let x = 8; x < 150; x += 6) rect(x, 468, 2, 58, '#5c413a');
    frame(54, 474, 48, 52, '#282336');
    rect(56, 476, 44, 48, '#ffcf70');
    for (let i = 0; i < 3; i++) {
      frame(56 + i * 15, 474, 14, 18, '#2d3f6b');
      rect(59 + i * 15, 478, 8, 2, '#fff2d6');
    }
    // Hanging red-and-white Gion ochaya lanterns
    for (const lx of [36, 114]) {
      frame(lx, 470, 12, 16, '#c94432');
      rect(lx + 2, 474, 8, 8, '#ffe69e');
      rect(lx + 4, 468, 4, 2, ink);
    }
    // Curved bamboo inuyarai protective fence along lower facade
    frame(4, 514, 44, 16, '#8c694a');
    frame(108, 514, 46, 16, '#8c694a');
    for (let x = 8; x < 46; x += 4) rect(x, 516, 2, 12, '#c79e6b');
    for (let x = 112; x < 152; x += 4) rect(x, 516, 2, 12, '#c79e6b');
    sign(78, 456, 'GION CHAYA', '#9e281e', '#fff2d6', 1);
  }

  function promenadeDetails(g) {
    const { rect, frame, sign, cluster, p, ink } = g;
    // Cedar & vermilion waterfront balustrade along y=496..514 (leaving Pier x=582..678 open)
    const spans = [[166, 578], [682, 1272]];
    for (let s = 0; s < spans.length; s++) {
      const [left, right] = spans[s];
      rect(left, 496, right - left, 3, ink);
      rect(left, 496, right - left, 1, '#c94432');
      rect(left, 502, right - left, 2, '#5c3c2e');
      for (let x = left; x < right; x += 28) {
        frame(x, 494, 6, 20, '#4a3531');
        rect(x + 1, 493, 4, 3, '#e8b948');
        for (let b = x + 9; b < Math.min(right, x + 28); b += 6) {
          rect(b, 499, 2, 13, '#3b2926');
        }
      }
    }
    sign(630, 444, 'KAMO RIVER', '#282336', '#ffd87d', 1);

    // Foreground sakura & moss beds framing the bottom edge of the promenade
    for (const fx of [18, 296, 510, 796, 1028, 1262]) {
      for (let j = -2; j <= 2; j++) {
        cluster(fx + j * 10, 714 + (j & 1) * 2, 9, p.flowers, fx + j);
        cluster(fx + j * 8, 715, 6, p.leaves, fx + j + 5);
      }
    }
  }

  PC.SceneComposer.defineBackdrop('kyoto', (composer, cfg) => {
    const draw = ctx => PC.StreetKit.painter(ctx, cfg.palette);
    composer.pass(1, 'sakura twilight sky, Higashiyama ridges, Kamo River, promenade and pier', ctx => {
      const g = draw(ctx);
      sky(g);
      kamoRiver(g);
      promenadeAndPier(g);
    });
    composer.pass(2, 'Arashiyama Bamboo, Kiyomizu-dera, Yasaka Pagoda, Gion, Fushimi Inari and bridges', ctx => {
      const g = draw(ctx);
      arashiyamaBamboo(g);
      kiyomizuDera(g);
      yasakaPagodaAndNinenzaka(g);
      gionMachiyaRow(g);
      fushimiInari(g);
      keihanViaduct(g);
      sanjoBridgeAndSteppingStones(g);
      gionCornerTeahouse(g);
    });
    composer.pass(3, 'waterfront cedar balustrade, pier sign and foreground sakura foliage', ctx => {
      promenadeDetails(draw(ctx));
    });
  });
})(window);
