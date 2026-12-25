/* Kyoto sakura-twilight panorama — iconic stepped Higashiyama Ninenzaka pagoda
   street climbing straight toward the 5-story Yasaka Pagoda (Hokan-ji), framed
   on both sides by dark-cedar Gion & Higashiyama machiya townhouses, Arashiyama
   emerald bamboo grove, golden Kinkaku-ji on the misty upper slope, Kiyomizu-dera
   wooden stage on a crimson-maple cliff, a lower-left Zen koi garden with arched
   vermilion drum bridge, and Mount Inari's zig-zagging Senbon Torii tunnel. */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const hash = PC.MathUtils.hash2D;
  const round = Math.round;

  // Reusable machiya townhouse helper for stepped Higashiyama & Gion rows
  function drawMachiya(g, x, y, w, h, opts) {
    const { rect, frame, block, poly, ink } = g;
    const wall = opts.wall || '#45312e';
    const side = opts.side || '#261a19';
    const top = opts.top || '#6e4e47';
    const depth = opts.depth || 7;

    block(x, y, w, h, wall, side, top, depth);

    // Sweeping Kyoto slate-blue kawara tiled roof with upturned eave tips
    poly([
      [x - 7, y + 3], [x + 6, y - 13], [x + w - 6, y - 13],
      [x + w + 7, y + 3], [x + w + 3, y + 6], [x - 3, y + 6]
    ], '#485469', ink);
    poly([
      [x - 2, y + 2], [x + 8, y - 10], [x + w - 8, y - 10], [x + w + 2, y + 2]
    ], '#62728f');
    for (let tx = x + 4; tx < x + w - 4; tx += 7) {
      rect(tx, y - 9, 2, 11, '#313a4a');
    }
    // White shikkui ridge crest
    rect(x + 7, y - 15, w - 14, 3, '#2d3545');
    rect(x + 9, y - 14, w - 18, 1, '#d9cfc5');

    // Upper floor warm glowing shoji lattice windows
    const winY = y + 11;
    const winH = Math.min(20, Math.max(11, round(h * 0.24)));
    for (let wx = x + 8; wx <= x + w - 18; wx += 18) {
      frame(wx, winY, 13, winH, '#282336');
      rect(wx + 2, winY + 2, 9, winH - 4, '#ffd87d');
      rect(wx + 2, winY + 2, 9, 3, '#e8a252');
      rect(wx + 6, winY + 2, 1, winH - 4, '#45312e');
      rect(wx + 2, winY + (winH >> 1), 9, 1, '#45312e');
    }

    // Mid-level projecting tiled rain eave (hisashi)
    const midY = winY + winH + 6;
    if (midY + 18 < y + h) {
      poly([
        [x - 3, midY + 5], [x + 2, midY], [x + w - 2, midY], [x + w + 3, midY + 5]
      ], '#3b4557', ink);
      rect(x + 1, midY + 1, w - 2, 2, '#62728f');

      // Lower dark-cedar koshi vertical lattice facade
      const lowH = (y + h) - (midY + 6);
      rect(x + 3, midY + 6, w - 6, lowH - 2, '#2e1f1e');
      for (let lx = x + 6; lx < x + w - 6; lx += 5) {
        rect(lx, midY + 7, 2, lowH - 4, '#593e37');
      }

      // Warm backlit doorway with noren curtain if wide enough
      if (opts.noren && w >= 48) {
        const dx = x + round(w * 0.34);
        const dw = Math.min(34, round(w * 0.36));
        const dh = Math.max(16, lowH - 4);
        frame(dx, midY + 7, dw, dh, '#282336');
        rect(dx + 2, midY + 9, dw - 4, dh - 3, '#ffcf70');
        const panels = 3;
        const pw = Math.floor((dw - 4) / panels);
        for (let p = 0; p < panels; p++) {
          frame(dx + 2 + p * pw, midY + 7, pw - 1, Math.min(13, dh - 6), opts.noren);
          rect(dx + 4 + p * pw, midY + 10, Math.max(2, pw - 5), 2, '#fff2d6');
        }
      }

      // Curved golden-bamboo inuyarai protective skirt at street level
      if (opts.inuyarai && lowH >= 16) {
        const iy = y + h - 12;
        frame(x + 3, iy, Math.min(28, round(w * 0.28)), 11, '#8c694a');
        for (let bx = x + 6; bx < x + Math.min(28, round(w * 0.28)); bx += 4) {
          rect(bx, iy + 2, 2, 8, '#c79e6b');
        }
        const rx = x + w - Math.min(30, round(w * 0.28)) - 3;
        frame(rx, iy, Math.min(28, round(w * 0.28)), 11, '#8c694a');
        for (let bx = rx + 3; bx < rx + Math.min(26, round(w * 0.28)); bx += 4) {
          rect(bx, iy + 2, 2, 8, '#c79e6b');
        }
      }
    }

    // Hanging crimson & cream Gion chochin lantern under eaves
    if (opts.lantern) {
      const lx = x + round(w * opts.lantern);
      const ly = midY + 7;
      frame(lx - 4, ly, 9, 12, '#c94432');
      rect(lx - 2, ly + 2, 5, 8, '#ffe69e');
      rect(lx - 2, ly + 1, 5, 2, '#c94432');
      rect(lx - 2, ly + 9, 5, 2, '#c94432');
      rect(lx - 1, ly - 2, 3, 2, ink);
    }
  }

  function skyAndMountains(g) {
    const { ctx, rect, cloud, oval, poly } = g;
    // 10 sakura-twilight dusk bands from indigo-violet zenith to rose-gold horizon
    const bands = [
      '#1f1b3d', '#2d264f', '#423363', '#5c4275', '#7b5380',
      '#a16686', '#c77f8a', '#e09a92', '#f2b89e', '#ffd8b0'
    ];
    for (let i = 0; i < bands.length; i++) {
      rect(0, i * 20, 1280, 21, bands[i]);
      if (i > 0) PC.DrawUtils.drawDitherSeam(ctx, 0, i * 20 - 4, 1280, 4, bands[i], 0.55);
    }

    // Soft twilight crescent moon & pale golden halo
    PC.SkyWaterKit.drawCelestialGlow(ctx, 296, 56, [
      { rx: 68, ry: 52, col: '#ffe8bf', alpha: 0.12 },
      { rx: 38, ry: 32, col: '#fff2d1', alpha: 0.22 },
      { rx: 21, ry: 19, col: '#fff9e6', alpha: 0.34 }
    ]);
    oval(296, 56, 13, 13, '#fff5d6');
    oval(302, 53, 11, 11, '#423363');

    // Crisp twilight stars across upper indigo sky
    for (let i = 0; i < 34; i++) {
      const sx = round(hash(i, 11) * 1260) + 10;
      const sy = round(hash(i, 29) * 78) + 6;
      rect(sx, sy, (i % 4 === 0) ? 2 : 1, 1, '#fff5e0');
    }

    // Rose-lit dusk clouds framing the upper valley
    const duskCloud = ['#5b4b75', '#b87687', '#f7c8b0'];
    const placements = [
      [88, 52, 74], [228, 88, 60], [456, 62, 86], [798, 56, 82],
      [992, 82, 84], [1166, 54, 72]
    ];
    for (let i = 0; i < placements.length; i++) {
      cloud(placements[i][0], placements[i][1], placements[i][2], duskCloud, placements[i][0]);
    }

    // Far Kitayama & Arashiyama indigo mountain range
    poly([
      [0, 178], [76, 144], [164, 130], [268, 150], [374, 138],
      [484, 166], [588, 158], [696, 148], [818, 162], [946, 136],
      [1082, 126], [1202, 144], [1280, 138], [1280, 290], [0, 290]
    ], '#3b375c');

    // Soft rose-lavender mountain valley mist band
    ctx.globalAlpha = 0.26;
    rect(0, 156, 1280, 26, '#e0a5a8');
    ctx.globalAlpha = 1;

    // Closer forested Higashiyama ridge enveloping the left & right slopes
    poly([
      [0, 198], [96, 172], [204, 168], [312, 164], [434, 194],
      [548, 206], [632, 214], [728, 202], [858, 182], [992, 164],
      [1134, 156], [1238, 170], [1280, 164], [1280, 480], [0, 480]
    ], '#292845');

    // Gleaming golden Kinkaku-ji (Golden Pavilion) tucked high on misty upper-left slope
    const kx = 204, ky = 156;
    // Misty wooded knoll & Mirror Pond sliver beneath Kinkaku-ji
    oval(kx, ky + 22, 34, 6, '#1f2b42');
    rect(kx - 20, ky + 19, 40, 4, '#293e5c');
    rect(kx - 13, ky + 20, 26, 2, '#d9a441');
    // Ground white shinden floor
    rect(kx - 16, ky + 12, 32, 7, '#ece2d4');
    rect(kx - 12, ky + 14, 24, 3, '#4a3a3a');
    // Second & third stories gleaming in pure gold leaf
    rect(kx - 14, ky + 4, 28, 8, '#e8b948');
    rect(kx - 12, ky + 6, 24, 4, '#ffe38f');
    poly([[kx - 20, ky + 5], [kx, ky - 2], [kx + 20, ky + 5]], '#352f45');
    rect(kx - 10, ky - 4, 20, 6, '#f2c85b');
    rect(kx - 8, ky - 2, 16, 3, '#fff0b3');
    poly([[kx - 15, ky - 4], [kx, ky - 11], [kx + 15, ky - 4]], '#352f45');
    // Gleaming bronze phoenix finial at (204, 142)
    rect(kx - 1, ky - 16, 2, 6, '#ffe38f');
    rect(kx - 3, ky - 14, 6, 2, '#fff5d6');
  }

  function hillsidesAndFlagstoneStreet(g) {
    const { ctx, rect, poly, line } = g;
    // Deep twilight forest terrain fill behind hillside structures
    rect(0, 240, 1280, 340, '#222238');

    // Warm weathered Kyoto stone flagstones (ishidatami) across foreground stage (y=456..720)
    rect(0, 456, 1280, 264, '#968d86');
    for (let y = 456, row = 0; y < 720; row++) {
      const h = 8 + Math.floor(row * 0.56);
      const w = h * 2 + 4;
      const off = (row & 1) ? (w >> 1) : 0;
      for (let x = -w + off; x < 1280; x += w) {
        const k = hash(x, y + 17);
        rect(x, y, w, h, '#59514e');
        const col = k > 0.72 ? '#b8afa6' : (k > 0.35 ? '#9c938c' : '#857d78');
        rect(x + 1, y + 1, w - 1, h - 1, col);
        rect(x + 1, y + 1, w - 2, 1, '#c9c0b7');
        if (k > 0.52) rect(x + 3, y + 3, Math.min(w - 6, 4 + ((k * 10) | 0)), 1, '#ada49c');
      }
      y += h;
    }

    // Ceremonial central granite runner slabs (nobe-ishi) climbing straight toward Yasaka Pagoda
    for (let y = 458, row = 0; y < 720; row++) {
      const h = 11 + Math.floor(row * 0.65);
      const t = (y - 458) / 262;
      const halfW = round(34 + t * 24);
      const cx = 632;
      rect(cx - halfW - 2, y, halfW * 2 + 4, h, '#4f4847');
      rect(cx - halfW, y + 1, halfW * 2, h - 2, (row & 1) ? '#bdb4ab' : '#cfc6bc');
      rect(cx - halfW, y + 1, halfW * 2, 2, '#e3dad0');
      // Subtle twin granite slab seam
      rect(cx - 1, y + 1, 2, h - 2, '#69605d');
      y += h;
    }

    // Side granite approach stones angling right-upward to Fushimi Inari Torii (x=834..934, y=522..590)
    for (let i = 0; i < 6; i++) {
      const sy = 524 + i * 11;
      const sx = 860 - i * 4;
      rect(sx, sy, 52 + i * 4, 9, '#59514e');
      rect(sx + 1, sy + 1, 50 + i * 4, 7, (i & 1) ? '#b5aca4' : '#c9c0b7');
      rect(sx + 1, sy + 1, 50 + i * 4, 1, '#ded6cc');
    }

    // Converging side stone drainage gutters (mizo) framing the winding Ninenzaka street
    // Left gutter: (526, 458) -> (292, 574) -> (110, 720)
    poly([[520, 458], [530, 458], [298, 574], [286, 574]], '#474142');
    poly([[286, 574], [298, 574], [122, 720], [106, 720]], '#474142');
    line(520, 458, 286, 574, '#cfc6bc', 2);
    line(286, 574, 106, 720, '#cfc6bc', 2);
    line(530, 458, 298, 574, '#6e6664', 1);
    line(298, 574, 122, 720, '#6e6664', 1);

    // Right gutter: (738, 458) -> (960, 574) -> (1168, 720)
    poly([[734, 458], [744, 458], [968, 574], [956, 574]], '#474142');
    poly([[956, 574], [968, 574], [1174, 720], [1158, 720]], '#474142');
    line(744, 458, 968, 574, '#cfc6bc', 2);
    line(968, 574, 1174, 720, '#cfc6bc', 2);
    line(734, 458, 956, 574, '#6e6664', 1);
    line(956, 574, 1158, 720, '#6e6664', 1);

    // Subtle stone gutter drain grates along the diagonal channels
    for (let i = 1; i <= 5; i++) {
      const f = i / 6;
      const lx = round(292 + (114 - 292) * f);
      const ly = round(574 + (720 - 574) * f);
      rect(lx - 4, ly - 1, 9, 4, '#282336');
      rect(lx - 3, ly, 7, 1, '#756d6b');
      const rx = round(962 + (1166 - 962) * f);
      const ry = round(574 + (720 - 574) * f);
      rect(rx - 4, ry - 1, 9, 4, '#282336');
      rect(rx - 3, ry, 7, 1, '#756d6b');
    }

    // Warm golden evening lantern light pools resting softly on the flagstones
    const glowPools = [
      [116, 596, 36, 12], [180, 628, 48, 14], [358, 548, 32, 10],
      [516, 544, 34, 10], [538, 496, 30, 10], [726, 496, 30, 10],
      [748, 544, 34, 10], [1040, 622, 48, 14], [1132, 600, 36, 12]
    ];
    ctx.globalAlpha = 0.14;
    for (let i = 0; i < glowPools.length; i++) {
      const [gx, gy, rx, ry] = glowPools[i];
      g.oval(gx, gy, rx, ry, '#ffd87d');
    }
    ctx.globalAlpha = 1;

    // Fallen sakura petals drifted along flagstones and gutter seams
    for (let i = 0; i < 150; i++) {
      const px = round(hash(i, 37) * 1260) + 10;
      const py = 468 + round(hash(i, 53) * 242);
      rect(px, py, (i % 5 === 0) ? 3 : 2, 1, (i % 3 === 0) ? '#ffe3ec' : '#f2b8c6');
    }
  }

  function yasakaPagodaAndStairs(g) {
    const { rect, frame, block, poly, cluster, sign, p, ink } = g;
    const cx = 632;

    // Distant twilight cypress & sakura trees flanking the Yasaka Pagoda terrace
    const pineCols = ['#1b3328', '#274a37', '#386649', '#51855e', '#7aa87e'];
    for (let i = 0; i < 10; i++) {
      const tx = 492 + i * 31;
      const ty = 294 + round(hash(i, 61) * 44);
      cluster(tx, ty, 15 + (i % 5), (i % 2 === 0) ? p.leaves : pineCols, i + 7);
    }

    // Elevated Kyoto granite retaining terrace supporting Yasaka Pagoda (base y=355)
    block(cx - 56, 330, 112, 28, '#7a7270', '#4d4748', '#b8afa8', 8);
    for (let row = 0; row < 3; row++) {
      const sy = 334 + row * 7;
      for (let sx = cx - 52 + (row & 1) * 8; sx < cx + 50; sx += 18) {
        rect(sx, sy, 16, 5, '#8c837f');
        rect(sx, sy, 16, 1, '#c4bbb2');
      }
    }

    // 5-Story Yasaka Pagoda (Hokan-ji) soaring heroically in dead center (cx=632, tip y=52, base y=355)
    for (let tier = 0; tier < 5; tier++) {
      const baseY = 330 - tier * 39;
      const bodyW = 76 - tier * 9;
      const roofW = bodyW + 36;
      const bodyH = 26;
      const bx = cx - (bodyW >> 1);
      // White shikkui plaster & dark cedar timber framing
      block(bx, baseY - bodyH, bodyW, bodyH, '#ece2d4', '#8c837c', '#fff5e6', 6);
      // Timber eave brackets (tokyo) & vermilion sanctuary trim
      rect(bx, baseY - bodyH, bodyW, 4, '#45312e');
      for (let br = bx + 4; br < bx + bodyW - 4; br += 7) {
        rect(br, baseY - bodyH + 3, 3, 3, '#6e4e47');
      }
      rect(bx + 2, baseY - 6, bodyW - 4, 2, '#c94432');
      // Corner dark cedar columns
      rect(bx + 2, baseY - bodyH + 4, 3, bodyH - 4, '#3d2a28');
      rect(bx + bodyW - 5, baseY - bodyH + 4, 3, bodyH - 4, '#3d2a28');
      // Warm glowing central shoji lattice window
      const ww = Math.max(12, 18 - tier);
      frame(cx - (ww >> 1), baseY - bodyH + 7, ww, 12, '#282336');
      rect(cx - (ww >> 1) + 2, baseY - bodyH + 9, ww - 4, 8, '#ffd87d');
      rect(cx - 1, baseY - bodyH + 9, 2, 8, '#45312e');

      for(const side of [-1,1]){
        const x=cx+side*((bodyW>>1)+1);
        rect(x-2,baseY-22,5,24,'#391e26');
        rect(x,baseY-20,1,18,'#ae5743');
        frame(x-5,baseY-16,10,10,'#713738');
        rect(x-3,baseY-15,6,7,'#ffb161');
      }
      for(let x=bx+6;x<bx+bodyW-4;x+=4)rect(x,baseY-5,2,5,'#722a1f');
      // Sweeping upturned slate-blue kawara tiled eaves
      const ry = baseY - bodyH;
      const halfR = roofW >> 1;
      poly([
        [cx - halfR - 8, ry - 3],
        [cx - halfR + 13, ry - 15],
        [cx + halfR - 13, ry - 15],
        [cx + halfR + 8, ry - 3],
        [cx + halfR + 3, ry + 3],
        [cx - halfR - 3, ry + 3]
      ], '#485469', ink);
      poly([
        [cx - halfR - 2, ry - 1],
        [cx - halfR + 15, ry - 12],
        [cx + halfR - 15, ry - 12],
        [cx + halfR + 2, ry - 1]
      ], '#657591');
      // Crisp slate tile rib lines
      for (let tx = cx - halfR + 10; tx < cx + halfR - 8; tx += 8) {
        rect(tx, ry - 10, 2, 10, '#313a4a');
      }
      for(const s of [-1,1]){
        const x=cx+s*halfR;
        g.line(x,ry-4,x+11*s,ry-9,'#433342',3);
        rect(x+11*s,ry-11,2,4,'#ffc365');
        rect(x-s*6,ry+4,3,5,'#d39b67');
      }
      // Pale twilight moonlight edge on roof ridges
      rect(cx - halfR + 14, ry - 13, roofW - 28, 1, '#98a8c4');
    }

    // Top pyramid tile roof & soaring golden-bronze sorin spire reaching tip y=52
    const topY = 135;
    frame(cx - 13, 118, 26, 20, "#6d4f4b");
    rect(cx - 9, 123, 18, 10, "#d4b08d");
    rect(cx - 5, 125, 10, 9, "#452e32");
    poly([[cx - 22, topY - 12], [cx, topY - 30], [cx + 22, topY - 12]], '#485469', ink);
    poly([[cx - 16, topY - 13], [cx, topY - 26], [cx + 16, topY - 13]], '#6b7c99');
    rect(cx - 2, 52, 4, topY - 80, '#e8b948');
    rect(cx - 1, 52, 2, topY - 80, '#fff2b8');
    // Nine sacred kurin rings along the spire
    for (let sy = 64; sy <= 100; sy += 5) {
      rect(cx - 5, sy, 10, 2, '#e8b948');
      rect(cx - 3, sy, 6, 1, '#fff5d6');
    }
    // Radiant flame jewel finial at exact tip (632, 52)
    rect(cx - 4, 54, 8, 4, '#ffd87d');
    rect(cx - 2, 52, 4, 3, '#fff9e6');

    // Wide stepped Ninenzaka granite stairs descending from Yasaka Pagoda (y=355..518)
    // Fanning out in natural linear perspective from x=558..706 at top to x=526..738 at bottom
    const steps = 16;
    for (let i = 0; i < steps; i++) {
      const f0 = i / steps;
      const f1 = (i + 1) / steps;
      const y0 = round(355 + f0 * 155);
      const y1 = round(355 + f1 * 155);
      const h = Math.max(4, y1 - y0);
      const halfW = round(74 + f0 * 32);
      const left = cx - halfW;
      const w = halfW * 2;
      // Stone riser shadow + bright granite tread
      rect(left, y0, w, h, '#5c5452');
      rect(left + 1, y0, w - 2, Math.max(2, h - 3), (i & 1) ? '#ada49c' : '#bfb6ad');
      rect(left + 1, y0, w - 2, 2, '#ded5cb');
      // Individual granite slab seams across each stair tread
      const slabW = 24 + (i >> 1);
      for (let sx = left + slabW; sx < left + w - 8; sx += slabW) {
        rect(sx, y0, 1, h, '#5c5452');
      }
      // Subtle moss flecks along step edges
      if (hash(i, 71) > 0.55) rect(left + 3, y0 + h - 3, 6, 2, '#4d6e46');
      if (hash(i, 83) > 0.55) rect(left + w - 9, y0 + h - 3, 6, 2, '#4d6e46');
    }

    // Flanking stepped stone retaining walls (ishigaki) & glowing paper chochin lanterns lining Ninenzaka stairs
    for (let i = 0; i < 5; i++) {
      const f = (i + 0.4) / 5;
      const ly = round(366 + f * 124);
      const halfW = round(76 + f * 31);
      for (const side of [-1, 1]) {
        const px = cx + side * (halfW + 4);
        // Low granite balustrade curb stone
        frame(px - 4, ly + 8, 9, 14, '#7d7572');
        rect(px - 3, ly + 9, 7, 2, '#c4bbb2');
        // Dark cedar lantern post & hanging glowing chochin lantern
        rect(px - 1, ly - 10, 3, 20, '#362523');
        rect(px - 4, ly - 12, 9, 3, '#485469');
        frame(px - 4, ly - 8, 9, 11, '#c94432');
        rect(px - 2, ly - 6, 5, 7, '#ffe69e');
        rect(px - 1, ly - 5, 3, 5, '#fff9e6');
      }
    }

    sign(cx, 336, 'YASAKA', '#282336', '#ffd87d', 1);
  }

  function kiyomizuDeraCliff(g) {
    const { rect, frame, block, poly, line, cluster, sign, p, ink } = g;
    const mapleCols = ['#4d1f26', '#7d292d', '#b53b32', '#db6242', '#f29a57'];
    const cliffCols = ['#2a2333', '#3b3242', '#4f4454'];

    // Steep rocky Mt. Otowa cliff base on upper-left hillside (x=115..380, y=245..390)
    poly([
      [112, 392], [116, 286], [178, 256], [288, 248], [378, 276], [392, 392]
    ], cliffCols[0]);
    poly([
      [126, 366], [184, 278], [286, 270], [364, 304], [374, 376]
    ], cliffCols[1]);

    // Dense crimson autumn maples & sakura blossoms enveloping the cliff behind Kiyomizu-dera
    for (let i = 0; i < 22; i++) {
      const tx = 122 + i * 12;
      const ty = 248 + round(hash(i, 19) * 58);
      cluster(tx, ty, 12 + (i % 6), (i % 3 === 0) ? p.leaves : mapleCols, i + 3);
    }

    // Iconic interlocking zelkova timber scaffolding (kakezukuri stilts) supporting the stage
    const sx = 148, sw = 196, sy = 258, sh = 104;
    for (let x = sx; x <= sx + sw; x += 16) {
      rect(x, sy, 4, sh, '#3d2824');
      rect(x + 1, sy, 1, sh, '#6e4c41');
    }
    for (let y = sy + 12; y < sy + sh; y += 17) {
      rect(sx, y, sw + 4, 3, '#4a322c');
      rect(sx, y, sw + 4, 1, '#7d594d');
    }
    // Crisp diagonal X-bracing beams
    for (let x = sx; x < sx + sw; x += 32) {
      line(x + 2, sy + 13, x + 32, sy + 46, '#3d2824', 2);
      line(x + 32, sy + 13, x + 2, sy + 46, '#3d2824', 2);
      line(x + 2, sy + 48, x + 32, sy + 82, '#3d2824', 2);
      line(x + 32, sy + 48, x + 2, sy + 82, '#3d2824', 2);
    }

    // Grand wooden viewing stage veranda & vermilion railing (x=136..360, y=242..260)
    block(136, 244, 220, 16, '#87573e', '#4a3026', '#c78c65', 8);
    rect(136, 236, 220, 3, '#c94432');
    for (let x = 138; x <= 354; x += 12) rect(x, 237, 3, 8, '#c94432');

    // Kiyomizu-dera Hondo Main Hall timber body & glowing warm temple sanctuary bays
    block(162, 198, 168, 44, '#593b34', '#33211e', '#8c6154', 10);
    for (let x = 172; x <= 316; x += 15) {
      frame(x, 208, 11, 24, '#282336');
      rect(x + 2, 210, 7, 20, '#ffd87d');
      rect(x + 2, 219, 7, 2, '#593b34');
    }

    // Sweeping hinoki cypress-bark hip-and-gable (irimoya) roof (y=155..204)
    poly([[130, 204], [174, 172], [318, 172], [362, 204]], '#3b323b', ink);
    poly([[140, 202], [178, 176], [314, 176], [352, 202]], '#544854');
    poly([[168, 176], [246, 155], [324, 176]], '#3b323b', ink);
    poly([[178, 174], [246, 159], [314, 174]], '#695b69');
    rect(188, 155, 116, 4, '#241e26');
    rect(184, 152, 7, 6, '#e8b948');
    rect(301, 152, 7, 6, '#e8b948');

    // Crimson maple & pink cherry canopies hugging the base of the timber stilts
    for (let i = 0; i < 12; i++) {
      const x=130+i*21;
      const y=344+round(hash(x,54)*22);
      line(x,y+43,x,y,'#72453e',3);
      line(x,y+33,x+9,y+8,'#432e35',3);
      cluster(x,y,16,(i%3)?mapleCols:p.leaves,i+41);
      cluster(x+4,y+26,18,['#1d2030','#282e3e','#333e42','#495353','#686859'],i+8);
    }
    sign(246, 286, 'KIYOMIZU', '#4a3026', '#ffd87d', 1);
  }

  function arashiyamaBambooGrove(g) {
    const { rect, cluster, sign } = g;
    const bambooGreens = ['#193325', '#275237', '#3b7348', '#5c9c60', '#94c482'];

    // Deep forest green backdrop for far-left Arashiyama edge (x=0..118, y=180..495)
    rect(0, 195, 116, 300, '#14261d');

    // Back shadow layer of towering bamboo stalks
    for (let i = 0; i < 20; i++) {
      const bx = 2 + i * 6;
      const topY = 178 + round(hash(i, 17) * 26);
      rect(bx, topY, 3, 495 - topY, '#1d3b2b');
      for (let ny = topY + 16; ny < 488; ny += 20) {
        rect(bx - 1, ny, 5, 1, '#12241a');
      }
    }

    // Foreground sunlit emerald & jade bamboo culms with crisp internode rings
    for (let i = 0; i < 19; i++) {
      const bx = 3 + i * 6 + (i % 2);
      const topY = 175 + round(hash(i, 13) * 32);
      const w = (i % 3 === 0) ? 5 : 4;
      const col = (i % 2 === 0) ? '#3f784c' : '#2d5c3d';
      const bottomY = 472 + round(hash(i, 41) * 24);
      rect(bx, topY, w, bottomY - topY, col);
      rect(bx, topY, 1, bottomY - topY, '#7fc27a');
      rect(bx + w - 1, topY, 1, bottomY - topY, '#193325');
      for (let ny = topY + 14; ny < bottomY - 8; ny += 19) {
        rect(bx - 1, ny, w + 2, 2, '#183022');
        rect(bx, ny - 1, w, 1, '#9cd18a');
      }
    }

    // Lush feathery bamboo leaf clusters arching overhead and along the cliff edge
    for (let i = 0; i < 18; i++) {
      const cx = 6 + (i % 9) * 13;
      const cy = 182 + round(hash(i, 27) * 56) + (i >= 9 ? 76 : 0);
      cluster(cx, cy, 12 + (i % 5), bambooGreens, i + 9);
    }
    sign(58, 398, 'ARASHIYAMA', '#193325', '#ffd87d', 1);
  }

  function fushimiInariHillside(g) {
    const { rect, frame, block, poly, cluster, sign, p, ink } = g;
    const pineCols = ['#182e24', '#244533', '#356145', '#4f825b', '#7aa87e'];
    const mapleCols = ['#4d1f26', '#7d292d', '#b53b32', '#db6242', '#f29a57'];

    // Steep forested Mount Inari slope on right hillside (x=760..1280, y=165..475)
    for (let i = 0; i < 36; i++) {
      const tx = 770 + (i % 18) * 29 + (i >= 18 ? 14 : 0);
      const ty = 178 + (i >= 18 ? 96 : 0) + round(hash(i, 41) * 86);
      const cols = (i % 5 === 0) ? p.leaves : ((i % 7 === 0) ? mapleCols : pineCols);
      if(i%3===0) {
        g.line(tx,ty+26,tx,ty,'#362b34',4);
        g.line(tx,ty+27,tx+7,ty+31,'#271929',3);
        cluster(tx,ty+26,14,pineCols,i+1);
      }
      cluster(tx, ty, 15 + (i % 7), i%3===0?cols:pineCols, i + 19);
    }

    // Iconic Winding Vermilion Senbon Torii Tunnel zig-zagging UP Mount Inari (x=865..1270, y=185..460)
    // Drawn top-to-bottom so nearer lower torii gates overlap higher distant gates naturally!
    const toriiPath = [
      // Upper ridge climb (y=188..248)
      [1246, 188, 22, 26], [1222, 196, 24, 28], [1196, 204, 26, 30],
      [1168, 214, 28, 32], [1138, 224, 30, 34], [1106, 236, 32, 36],
      // Left switchback bend (y=248..318)
      [1078, 250, 34, 38], [1058, 266, 36, 40], [1074, 282, 38, 42],
      [1108, 298, 40, 44], [1146, 314, 42, 46],
      // Right switchback & lower shrine tunnel descent (y=330..448)
      [1180, 332, 44, 48], [1144, 350, 46, 50], [1098, 368, 48, 52],
      [1048, 386, 50, 54], [998, 404, 52, 56], [952, 422, 54, 58]
    ];
    PC.Craft.path(g.ctx, toriiPath.map(([x,y,w,h]) => [x,y+h]), 36, 'steps');
    for (let i = 0; i < toriiPath.length; i++) {
      const [cx, topY, w, h] = toriiPath[i];
      const hw = w >> 1;
      const pw = Math.max(3, round(w * 0.13));
      // Shaded sacred passage inside tunnel
      g.shadow(cx,topY+h,hw+3,4);
      rect(cx-hw-2,topY+h,5+2*hw,2,'#d28966');
      // Vermilion hashira pillars & black nemaki bases
      rect(cx - hw, topY + 5, pw, h - 5, '#c94432');
      rect(cx + hw - pw, topY + 5, pw, h - 5, '#c94432');
      rect(cx - hw, topY + 5, 1, h - 5, '#f0715d');
      rect(cx + hw - pw, topY + 5, 1, h - 5, '#f0715d');
      rect(cx - hw, topY + h - 5, pw, 5, '#241e2b');
      rect(cx + hw - pw, topY + h - 5, pw, 5, '#241e2b');
      // Lower nuki tie-beam & curved kasagi lintel cap
      rect(cx - hw - 3, topY + 10, w + 6, 3, '#c94432');
      rect(cx - hw - 5, topY + 3, w + 10, 4, '#e05843');
      rect(cx - hw - 6, topY, w + 12, 3, '#241e2b');
      // Gold central gakuzuka shrine tablet on nearer gates
      if (w >= 34) {
        rect(cx - 2, topY + 4, 4, 8, '#241e2b');
        rect(cx - 1, topY + 5, 2, 6, '#e8b948');
      }
    }

    // Glowing stone shrine lanterns punctuating the Senbon Torii switchbacks
    const shrineLamps = [[1040, 294], [1206, 368], [1072, 412], [916, 444]];
    for (let i = 0; i < shrineLamps.length; i++) {
      const [lx, ly] = shrineLamps[i];
      frame(lx - 4, ly, 9, 14, '#8f867d');
      rect(lx - 2, ly + 2, 5, 5, '#ffd87d');
      rect(lx - 1, ly + 3, 3, 3, '#fff9e6');
      poly([[lx - 6, ly + 1], [lx, ly - 4], [lx + 6, ly + 1]], '#7a726d', ink);
    }

    // Fushimi Inari Grand Shrine Hall (Romon / Haiden) perched at x=790..948, y=230..388
    block(806, 274, 118, 86, '#c94432', '#7a221a', '#eb6e5b', 10);
    // White shikkui upper gallery & vermilion colonnade
    rect(814, 284, 102, 20, '#ece2d4');
    for (let x = 822; x <= 908; x += 14) rect(x, 284, 4, 20, '#c94432');
    // Glowing golden inner sanctuary & sacred shimenawa rope with white shide zigzags
    frame(848, 312, 34, 44, '#241c2b');
    rect(852, 318, 26, 34, '#ffd87d');
    rect(864, 318, 2, 34, '#87261c');
    rect(844, 310, 42, 4, '#d9b573');
    for (const sx of [852, 864, 876]) {
      rect(sx, 314, 3, 6, '#fff5e6');
    }
    // Sweeping double-tiered curved shrine roof
    poly([[784, 278], [812, 252], [918, 252], [946, 278]], '#485469', ink);
    poly([[792, 276], [816, 256], [914, 256], [938, 276]], '#63738f');
    poly([[804, 254], [865, 228], [926, 254]], '#485469', ink);
    poly([[814, 252], [865, 233], [916, 252]], '#7384a3');
    for(let j=-7;j<=7;j++) {
      g.line(865+j*5,257,865+j*10,275,'#33384d');
      g.line(865+j*3,241,865+j*7,251,'#4a516e');
    }
    for(const sx of [814,833,892,912]){
      frame(sx-2,280,6,78,'#84332b');
      rect(sx-1,282,2,73,'#f56944');
      frame(sx-3,308,9,16,'#a12825');
      rect(sx-1,310,5,11,'#fabc5f');
      rect(sx+1,312,1,8,'#b8362f');
    }
    for(let x=815;x<922;x+=10)rect(x,280,6,4,'#533037');
    rect(851,228,28,3,'#e8b948');

    // Pair of miniature carved stone Kitsune foxes flanking the upper shrine hall
    for (const fx of [828, 902]) {
      frame(fx - 5, 346, 10, 12, '#aba198');
      rect(fx - 3, 336, 6, 10, '#d9d0c7');
      rect(fx - 3, 333, 2, 4, '#d9d0c7');
      rect(fx + 1, 333, 2, 4, '#d9d0c7');
      rect(fx - 3, 342, 6, 3, '#c94432');
    }
    sign(865, 362, 'INARI', '#9e281e', '#ffd87d', 1);
  }

  function steppedMachiyaCanyon(g) {
    const { rect, sign, shadow, cluster, p } = g;

    // 1) Stepped LEFT-side Gion Machiya descending diagonally along Ninenzaka steps (x=330..524, y=342..516)
    drawMachiya(g, 444, 354, 78, 124, { wall: '#473330', noren: '#2d3f6b', lantern: 0.22 });
    drawMachiya(g, 384, 388, 92, 124, { wall: '#3d2b29', noren: '#9e281e', lantern: 0.78 });
    drawMachiya(g, 326, 420, 96, 98, { wall: '#4a3531', noren: '#31522b', inuyarai: true, lantern: 0.18 });

    // Overhanging weeping cherry tree beside the upper-left machiya eaves
    cluster(508, 364, 18, p.leaves, 31);
    cluster(338, 412, 16, p.leaves, 47);

    // 2) Foreground-LEFT Gion Machiya framing left side of walkable street (x=0..150, y=446..572)
    shadow(74, 574, 82, 8);
    drawMachiya(g, -6, 448, 152, 124, {
      wall: '#45312e', side: '#261a19', top: '#6e4e47', depth: 10,
      noren: '#2d3f6b', inuyarai: true, lantern: 0.18
    });
    // Second hanging ochaya lantern on the right of the left machiya
    g.frame(118, 496, 10, 14, '#c94432');
    rect(120, 499, 6, 8, '#ffe69e');
    sign(46, 480, 'GION', '#9e281e', '#fff2d6', 1);
    sign(108, 480, 'OCHAYA', '#282336', '#ffd87d', 1);

    // 3) Stepped RIGHT-side Higashiyama Machiya descending along right flank of Ninenzaka steps (x=740..880, y=354..516)
    drawMachiya(g, 742, 358, 82, 120, { wall: '#42302d', noren: '#9e281e', lantern: 0.78 });
    drawMachiya(g, 774, 396, 88, 120, { wall: '#4a3531', noren: '#2d3f6b', inuyarai: true, lantern: 0.22 });
    // Elevated scarlet tea veranda railing tucked on the stepped Higashiyama machiya
    rect(778, 424, 78, 3, '#c94432');
    for (let rx = 782; rx <= 852; rx += 10) rect(rx, 425, 2, 10, '#c94432');
    cluster(754, 366, 17, p.leaves, 59);

    // 4) Foreground-RIGHT Higashiyama Machiya & Tea Terrace framing right street edge (x=962..1280, y=434..572)
    shadow(1122, 574, 162, 8);
    drawMachiya(g, 962, 442, 104, 130, {
      wall: '#473330', depth: 9, noren: '#9e281e', inuyarai: true, lantern: 0.16
    });
    drawMachiya(g, 1068, 434, 108, 138, {
      wall: '#3d2b29', depth: 9, noren: '#31522b', inuyarai: true, lantern: 0.82
    });
    drawMachiya(g, 1178, 448, 110, 124, {
      wall: '#4a3531', depth: 8, noren: '#2d3f6b', inuyarai: true, lantern: 0.24
    });
    sign(1014, 476, 'KYOTO', '#282336', '#ffd87d', 1);
    sign(1122, 470, 'TEAHOUSE', '#9e281e', '#fff2d6', 1);
  }

  function zenKoiGardenAndBridge(g) {
    const { ctx, rect, frame, oval, poly, line, cluster, p, ink } = g;
    const mossCols = ['#1e3826', '#2e5235', '#447346', '#679960', '#96bf82'];

    // Mossy bamboo garden backdrop between left machiya (x=146) and Ninenzaka curb (x=290)
    rect(144, 488, 188, 84, '#243828');
    for (let i = 0; i < 12; i++) {
      cluster(152 + i * 16, 496 + (i % 3) * 6, 11, (i % 4 === 0) ? p.leaves : mossCols, i + 73);
    }

    // Upper mountain spring rill winding down from mossy boulders (x=256..328, y=494..522)
    poly([
      [322, 496], [286, 502], [254, 516], [282, 522], [326, 508]
    ], '#2a4563');
    line(316, 500, 266, 516, '#87b8cf', 1);
    // Tiny rocky cascade splash stones
    oval(304, 502, 10, 5, '#6e6865');
    oval(276, 510, 9, 5, '#7a7470');
    rect(294, 503, 5, 2, '#d6eef5');

    // Tranquil crescent Zen Koi Pond (x=146..286, y=516..564) — completely north of y=576 street!
    oval(216, 542, 70, 25, '#4f4a48');
    oval(216, 542, 66, 22, '#1d324a');
    oval(216, 543, 58, 18, '#26445e');
    oval(214, 544, 46, 13, '#315773');

    // Soft twilight & lantern reflections on the miniature Zen pond
    ctx.globalAlpha = 0.28;
    rect(168, 534, 24, 2, '#ffd87d');
    rect(236, 548, 28, 2, '#f2b8c6');
    rect(182, 550, 32, 2, '#8cb8cc');
    ctx.globalAlpha = 1;

    // Floating emerald lily pads & tiny pink lotus blooms
    const pads = [[166, 544], [176, 551], [262, 536], [270, 546], [252, 553]];
    for (let i = 0; i < pads.length; i++) {
      const [lx, ly] = pads[i];
      oval(lx, ly, 6, 3, '#2d5738');
      oval(lx - 1, ly - 1, 4, 2, '#4f8553');
      if (i === 1 || i === 3) rect(lx, ly - 2, 2, 2, '#f2b8c6');
    }

    // Irregular mossy granite garden boulders ringing the pond bank
    const rocks = [
      [152, 522, 12, 7], [172, 516, 14, 6], [252, 518, 14, 7],
      [278, 526, 11, 7], [154, 558, 13, 6], [274, 558, 12, 6]
    ];
    for (let i = 0; i < rocks.length; i++) {
      const [rx, ry, rw, rh] = rocks[i];
      oval(rx, ry, rw, rh, '#4a4545');
      oval(rx - 1, ry - 1, rw - 2, rh - 2, '#7d7773');
      oval(rx - 2, ry - 2, rw - 5, Math.max(2, rh - 3), '#aba49e');
      rect(rx - 4, ry - 2, 6, 2, '#4d7346');
    }

    // Arched Vermilion Drum Bridge (taiko-bashi) curving gracefully over the Zen pond (x=188..252, y=522..554)
    // Dark reflection beneath the bridge arch
    ctx.globalAlpha = 0.42;
    oval(220, 550, 28, 6, '#121c2b');
    ctx.globalAlpha = 1;
    // Cedar bridge arch deck
    for (let dx = -30; dx <= 30; dx++) {
      const u = dx / 30;
      const archY = round(527 + u * u * 19);
      rect(220 + dx, archY, 1, 9, '#5c3c2e');
      rect(220 + dx, archY, 1, 3, '#a67554');
      if ((dx + 30) % 5 === 0) rect(220 + dx, archY + 1, 1, 7, '#36221b');
      // Vermilion curved parapet rail & lower beam
      rect(220 + dx, archY - 9, 1, 2, '#c94432');
      rect(220 + dx, archY - 8, 1, 1, '#f0715d');
      rect(220 + dx, archY - 4, 1, 2, '#9e281e');
    }
    // Bridge posts with gleaming golden giboshi finials
    for (const dx of [-28, -14, 0, 14, 28]) {
      const u = dx / 30;
      const archY = round(527 + u * u * 19);
      rect(220 + dx - 1, archY - 10, 3, 12, '#c94432');
      rect(220 + dx - 1, archY - 12, 3, 3, '#e8b948');
      rect(220 + dx, archY - 13, 1, 2, '#fff5d6');
    }

    // Carved Kyoto granite garden curb separating the Zen pond cleanly from the walkable stone street
    rect(144, 566, 148, 8, '#665e5c');
    rect(144, 566, 148, 2, '#d4cbc0');
    for (let cx = 148; cx < 288; cx += 22) rect(cx, 569, 20, 4, '#8c837d');
    // Right vertical granite garden border along x=286..292, y=520..574
    rect(286, 520, 7, 54, '#665e5c');
    rect(286, 520, 2, 54, '#d4cbc0');
  }

  function streetFinishingDetails(g) {
    const { rect, cluster, p } = g;

    // Overhanging weeping sakura boughs framing the upper Ninenzaka stairs & flanking machiya eaves
    for (const [bx, by, r] of [[522, 396, 14], [742, 404, 14], [148, 472, 13], [964, 468, 13]]) {
      g.line(bx,by+42,bx+2,by,'#371f27',3);
      g.line(bx,by+23,bx+9,by+8,'#5f3e3a',2);
      cluster(bx, by, r, p.leaves, bx);
      for (let d = -1; d <= 1; d++) {
        rect(bx + d * 6, by + 10, 2, 11, '#f2b8c6');
        rect(bx + d * 6 + 1, by + 15, 2, 8, '#ffe3ec');
      }
    }

    // Subtle foreground moss & fallen blossom beds tucking the bottom viewport corners
    for (const fx of [22, 236, 488, 774, 1020, 1258]) {
      for (let j = -2; j <= 2; j++) {
        cluster(fx + j * 10, 715 + (j & 1) * 2, 8, p.flowers, fx + j);
        cluster(fx + j * 8, 716, 5, p.leaves, fx + j + 5);
      }
    }
  }

  function lanternWood(g) {
    const { rect, frame, line, poly, oval, cluster, p, ctx } = g;
    // Layers of hazy wooded ridgelines with a strip of lantern-lit homes.
    const moss = ['#20233b','#263043','#334451','#465758','#59635c'];
    for (let i = 0; i < 84; i++) {
      const x = i * 16, y = 194 + round(17 * Math.sin(i / 4) + hash(i,12) * 19);
      cluster(x, y, 14 + i % 9, moss, i);
      const h = 12 + round(hash(i,55)*19);
      frame(x, 234-h, 18, h, '#453142');
      poly([[x-3,235-h],[x+6,228-h],[x+13,228-h],[x+21,235-h]], '#232239');
      for (let u = 0; u < 3; u++) rect(x + 3+u*4,239-h,2,3,hash(i,u)>.6?'#ffb978':'#915268');
    }
    // No detached blossoms. Bank the roots in terraces under the approach.
    for (let j=0;j<10;j++) {
      const y=239+j*22;
      for (let x=8;x<1304;x+=34) {
        const v=y+round(hash(x,j)*15);
        oval(x,v,31,15,'#262739');
        line(x,v,x-7,v-15,'#523f3a',3);
        line(x,v,x+5,v-18,'#634844',2);
        cluster(x,v-16,21,hash(x,j+2)>.87?p.leaves:moss,j+x);
      }
    }
    // Tiered lantern workshop above the bamboo.
    drawMachiya(g,376,267,92,76,{wall:'#593339',noren:'#882633',lantern:.6});
    drawMachiya(g,465,281,64,65,{wall:'#644237',noren:'#714076',lantern:.4});
    drawMachiya(g,705,265,75,82,{wall:'#43323c',noren:'#412628',lantern:.7});
    for(const x of [122,160,227,297,370,432,523,761,962,1137,1256]) {
      PC.Craft.tree(ctx,x,404+round(hash(x,91)*37),63+round(hash(x,0)*49),x%3?'pink':'pine');
    }
    // Inlaid stones and hanging red lanterns under the switchbacks.
    g.block(772,357,172,47,'#774e47','#463341','#d19777',10);
    for(let j=0;j<6;j++) for(let x=776+j%2*6;x<932;x+=14)
      rect(x,361+7*j,12,6,hash(x,j)>.48?'#966a5d':'#675057');
  }

  function festival(g) {
    const {line,rect,frame,oval,sign,ctx} = g;
    // Bell chamber on the right side of the mountain stairs.
    g.block(675,348,32,20,'#462935','#322034','#aa6d59',3);
    g.poly([[669,348],[678,339],[703,339],[712,348]],'#636f88',g.ink);
    oval(691,355,6,5,'#cf854a');
    rect(685,355,12,8,'#a4794e');
    rect(684,362,14,2,'#e8ac57');
    rect(687,355,2,5,'#f4cf73');
    for (let i=0;i<19;i++) {
      const x=494+i*15,y=285+round(32*Math.sin(Math.PI*i/18));
      if(x>564&&x<704) continue;
      if(i&&x!==704) line(x-15,285+round(32*Math.sin(Math.PI*(i-1)/18)),x,y,'#201923');
      frame(x-4,y,9,12,'#b7443b'); rect(x-2,y+2,5,8,'#ffb35f');
      rect(x,y+3,1,6,'#fff5c2');
    }
    for(const [x,y] of [[255,602],[446,568],[935,576],[1136,604]]) {
      g.shadow(x,y,14,4);
      frame(x-6,y-9,13,9,'#805348');
      for(let j=-1;j<2;j++)g.cluster(x+j*5,y-10,6,g.p.flowers,x+j);
    }
    for (const x of [548,714]) {
      line(x,423,x,310,'#372238',3);
      PC.Craft.lamp(ctx,x,429,35);
      PC.Craft.lamp(ctx,x,464,38);
    }
    for (const [x,y] of [[73,444],[368,410],[1066,438],[1193,442]]) {
      const off=x===368?135:80;
      for(let k=0;k<5;k++){
        const cx=x+k*9;
        frame(cx-4,y+off-23,9,17,'#a9362d');
        rect(cx-2,y+off-20,5,11,'#fb9554');
        rect(cx,y+off-17,1,6,'#661f34');
      }
    }
    for(let j=0;j<2;j++){
      const x=830+j*72;
      frame(x-2,371,4,30,'#723232');
      for(let k=0;k<4;k++) {
        rect(x-10+k*6,375+(k%2)*5,5,8,'#e7b565');
        rect(x-8+k*6,377+(k%2)*5,1,5,'#c04128');
      }
    }
    PC.Craft.path(ctx, PC.Worlds.kyoto.config.inariSteps, 58, 'steps');
    sign(853,394,'EMA','#6c3b35','#ffd287');
    for(const x of [47,264,501,770,946,1190]) {
      g.shadow(x+6,716,39,6);
      for(let j=0;j<5;j++) g.cluster(x-24+j*13,716-j%2*4,11,g.p.leaves,j+x);
    }
  }

  PC.SceneComposer.defineBackdrop('kyoto', (composer, cfg) => {
    const draw = ctx => PC.StreetKit.painter(ctx, cfg.palette);
    composer.pass(1, 'sakura twilight sky, Higashiyama ridges, Kinkaku-ji and Ninenzaka flagstone street', ctx => {
      const g = draw(ctx);
      skyAndMountains(g);
      hillsidesAndFlagstoneStreet(g);
      lanternWood(g);
    });
    composer.pass(2, 'Yasaka Pagoda, Ninenzaka stairs, Kiyomizu-dera, Arashiyama bamboo, Fushimi Inari, machiya canyon and Zen koi bridge', ctx => {
      const g = draw(ctx);
      kiyomizuDeraCliff(g);
      arashiyamaBambooGrove(g);
      fushimiInariHillside(g);
      yasakaPagodaAndStairs(g);
      steppedMachiyaCanyon(g);
      zenKoiGardenAndBridge(g);
    });
    composer.pass(3, 'overhanging sakura drapes and foreground street blossom accents', ctx => {
      streetFinishingDetails(draw(ctx));
      festival(draw(ctx));
    });
  });
})(window);
