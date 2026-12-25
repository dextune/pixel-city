/* Rio de Janeiro — Dramatic Sweeping S-Curve Copacabana Crescent Bay,
   Towering Emerald Corcovado Peak & Christ the Redeemer, Cascading Colorful
   Santa Teresa Hillside, White Multi-Arched Arcos da Lapa Aqueduct,
   Escadaria Selaron Mosaic Steps, Twin-Peak Sugarloaf Mountain, and Curving
   Black-and-White Burle Marx Wave Calcadao Promenade. */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const hash = PC.MathUtils.hash2D;
  const round = Math.round;

  // Bold diagonal S-curve Atlantic shoreline: (475, 395) -> (860, 455) -> (1280, 505)
  function shoreY(x) {
    const u = (x - 475) / 805;
    return round(395 + 110 * u + 8 * Math.sin(u * Math.PI) - 5 * Math.sin(u * Math.PI * 2));
  }

  // Curving Copacabana Wave Promenade seawall curb (strictly above all walkable zones)
  function promY(x) {
    if (x <= 430) return 524;
    const v = (x - 430) / 850;
    return round(524 + 48 * v - 4 * Math.sin(v * Math.PI * 2));
  }

  // Curved stone transition border between Lapa cobblestone terrace & Copacabana wave calcadao
  function lapaBorderX(y) {
    const t = (y - 524) / 196;
    return round(428 - 44 * t + 18 * Math.sin(t * Math.PI * 1.35));
  }

  // Gently arching crown height of the Arcos da Lapa Aqueduct (x=110..500)
  function aqueductY(x) {
    const u = (x - 110) / 390;
    return round(318 + 24 * u - 6 * Math.sin(u * Math.PI));
  }

  // Curved far shoreline of Guanabara Bay wrapping from behind Lapa toward Morro da Urca
  function farShoreY(x) {
    if (x < 875) {
      const u = (x - 450) / 425;
      return round(296 - 30 * Math.sin(u * Math.PI) + 6 * u);
    }
    const v = (x - 875) / 405;
    return round(302 + 20 * v - 6 * Math.sin(v * Math.PI));
  }

  function sky(g) {
    const { ctx, rect, cloud, oval, poly } = g;
    // Radiant Brazilian golden-afternoon tropical sky:
    // turquoise-cobalt zenith -> sunlit aqua -> mango-gold horizon
    const bands = [
      '#155f9e', '#1c77b5', '#2991c7', '#42add4', '#6bc6cf',
      '#a8dbb0', '#e3db8a', '#ffd26e', '#ffbe59', '#ffac52'
    ];
    for (let i = 0; i < bands.length; i++) {
      const h = (i === bands.length - 1) ? 140 : 21;
      rect(0, i * 20, 1280, h, bands[i]);
      if (i > 0) PC.DrawUtils.drawDitherSeam(ctx, 0, i * 20 - 4, 1280, 4, bands[i], 0.55);
    }

    // Glowing afternoon tropical sun near Sugarloaf (cx=824, cy=146)
    PC.SkyWaterKit.drawCelestialGlow(ctx, 824, 146, [
      { rx: 168, ry: 108, col: '#ffd26e', alpha: 0.18 },
      { rx: 108, ry: 74, col: '#ffe89c', alpha: 0.24 },
      { rx: 58, ry: 44, col: '#fff7cc', alpha: 0.36 }
    ]);
    oval(824, 146, 24, 24, '#fffbe3');
    oval(822, 144, 18, 18, '#ffffff');

    // Warm sunlit tropical cumulus clouds
    const tropCloud = ['#e69d75', '#ffd899', '#fff7db'];
    const placements = [
      [53, 48, 72], [370, 40, 82], [564, 62, 88],
      [742, 46, 68], [1004, 52, 74], [1222, 42, 58]
    ];
    for (let i = 0; i < placements.length; i++) {
      cloud(placements[i][0], placements[i][1], placements[i][2], tropCloud, placements[i][0] + 7);
    }

    // Distant hazy blue-turquoise Serra dos Orgaos & Niteroi ridge across the open bay
    poly([
      [440, 266], [492, 232], [546, 242], [608, 224], [666, 236],
      [726, 222], [784, 238], [846, 226], [908, 248], [940, 286], [440, 286]
    ], '#5c8aa8');
    poly([
      [512, 264], [574, 244], [638, 250], [708, 238], [772, 252],
      [838, 244], [898, 266], [898, 294], [512, 294]
    ], '#759fb5');
  }

  function corcovadoAndChrist(g) {
    const { frame, rect, poly, cluster, line, ink } = g;
    const ridgeLeaves = ['#113627', '#1a5237', '#2b7a4b', '#54a356', '#99c95e'];

    // Secondary western Tijuca jungle ridge framing far-left (x=0..165)
    poly([
      [0, 178], [32, 146], [68, 142], [116, 172], [168, 234], [168, 320], [0, 320]
    ], '#1a4f3b', ink);
    poly([
      [68, 142], [116, 172], [142, 214], [92, 228], [58, 178]
    ], '#2a704c');

    // Towering emerald Corcovado Peak (summit cx=210, y=118, sweeping diagonally down-right to x=510)
    poly([
      [34, 292], [96, 214], [148, 158], [186, 122], [210, 116],
      [234, 122], [274, 158], [336, 210], [414, 258], [504, 306], [504, 355], [34, 355]
    ], '#174c37', ink);
    // Sunlit eastern granite cliff & emerald slope catching golden afternoon light
    poly([
      [210, 116], [234, 122], [274, 158], [336, 210], [398, 252], [320, 276], [238, 214], [208, 162]
    ], '#2a734c');
    // Sheer sunlit Corcovado granite crag right beneath Christ's pedestal
    poly([
      [194, 122], [210, 116], [228, 124], [234, 162], [208, 174], [184, 156]
    ], '#6e8275');
    poly([
      [210, 116], [228, 124], [232, 154], [212, 162]
    ], '#a8b099');
    line(206, 124, 198, 162, '#43574f', 1);
    line(222, 128, 226, 158, '#5a6b60', 1);

    // Dense Tijuca tropical rainforest canopy puffs cascading diagonally down Corcovado
    for (let i = 0; i < 54; i++) {
      const u = hash(i, 17);
      const x = 18 + round(u * 452);
      const slopeY = x < 210
        ? 148 + round((210 - x) * 0.52)
        : 144 + round((x - 210) * 0.56);
      const y = slopeY + round(hash(i, 31) * 76);
      if (y < 306) cluster(x, y, 10 + (i % 9), ridgeLeaves, i + 11);
    }

    // The dark chapel cuts a clear plinth into the ridge.
    poly([[190,119],[193,99],[227,99],[230,119]], '#484956', ink);
    poly([[194,101],[205,101],[205,117],[192,117]], '#68666a');
    rect(206,101,19,16,'#97867a');
    frame(207,108,7,10,'#403e47');
    rect(208,106,5,2,'#403e47');
    rect(191,99,39,3,'#d7cab5');
    rect(187,117,47,2,'#e2d3b2');
    rect(190,119,41,2,'#524f55');

    // Corcovado, frontal view. The underside of each sleeve breaks at
    // the wrist, leaving the upturned hands clear of the drapery.
    const stone = '#e4e1cf', lit = '#fff9df', cool = '#97a6ab', dark = '#586571';
    for (const side of [-1, 1]) {
      const arm = (pts, color, edge) => poly(pts.map(([u,y]) => [210 + side * u,y]), color, edge);
      arm([[34,33],[39,33],[42,31],[43,32],[48,31],[48,33],[43,36],[34,37]],stone,dark);
      arm([[5,29],[18,31],[37,32],[35,36],[32,37],[29,43],[22,42],[10,46]],stone,dark);
      arm([[6,30],[25,32],[36,33],[30,35],[16,34]],lit);
      arm([[15,34],[30,41],[23,41],[11,45]],cool);
      arm([[34,35],[29,42],[26,39]],cool);
      line(210+side*14,33,210+side*22,40,'#b3bab6');
      line(210+side*10,34,210+side*15,41,dark);
    }
    poly([[204,29],[216,29],[222,38],[220,59],[222,97],[198,97],[200,63],[198,38]],stone,dark);
    for (let i = 0; i < 6; i++) {
      const x = 201 + i * 3;
      line(x,58,x+i-3,96,i < 3 ? cool : '#b3bcb9',1);
      line(x+1,59,x+i-2,96,lit,1);
    }
    poly([[199,37],[206,33],[219,48],[220,72],[203,62],[199,63]],cool);
    poly([[207,31],[216,30],[221,38],[219,54],[220,69],[205,59],[199,60],[201,43]],stone,dark);
    poly([[211,34],[216,31],[219,38],[218,65],[214,55]],lit);
    poly([[200,58],[203,43],[209,34],[205,55],[215,63]],'#bcc4be');
    line(202,39,207,33,lit);
    line(207,58,217,64,lit);
    rect(209,38,3,2,'#a89e84');
    rect(210,40,1,1,dark);
    // Hair, recessed brow, nose and short beard.
    poly([[204,30],[205,20],[207,17],[213,17],[215,20],[216,30],[210,33]],cool,dark);
    poly([[207,20],[213,20],[214,25],[211,30],[208,29],[206,25]],stone);
    rect(207,21,2,5,'#a2aba9');
    rect(210,21,1,5,lit);
    rect(207,23,2,1,dark);
    rect(211,23,2,1,dark);
    rect(209,27,3,1,dark);
    line(198,97,222,97,dark);
    rect(195,98,31,2,lit);
  }

  function sugarloafAndUrca(g) {
    const { rect, frame, poly, line, cluster, ink } = g;
    const tropLeaves = ['#123c2d', '#1c5e41', '#2c8251', '#58a857', '#9ec962'];

    // Morro da Urca (upper-right inner peak: x=865..1055, summit x=955, y=188)
    poly([
      [865, 306], [886, 248], [916, 208], [940, 188], [968, 186],
      [998, 206], [1034, 248], [1058, 314]
    ], '#215c44', ink);
    // Sunlit western granite bluff on Morro da Urca
    poly([
      [902, 232], [940, 188], [958, 188], [942, 260], [892, 286]
    ], '#9e8c82');
    poly([
      [918, 214], [942, 190], [950, 208], [928, 248]
    ], '#d6b292');
    // Deep eastern shadow on Morro da Urca
    poly([
      [968, 186], [998, 206], [1034, 248], [1054, 310], [972, 310], [964, 224]
    ], '#1a4738');

    // Iconic Sugarloaf Monolith (Pao de Acucar: x=1024..1278, summit x=1158, y=105)
    poly([
      [1022, 316], [1048, 238], [1078, 174], [1110, 128], [1140, 106],
      [1172, 105], [1198, 122], [1228, 168], [1260, 238], [1280, 324]
    ], '#4d5b70', ink);
    // Golden-afternoon sunlit western granite dome face
    poly([
      [1078, 174], [1110, 128], [1140, 106], [1158, 106], [1142, 198], [1096, 268], [1046, 250]
    ], '#9e8e85');
    poly([
      [1102, 140], [1140, 106], [1154, 110], [1132, 176], [1088, 214]
    ], '#e0b792');
    // Cool cobalt-slate eastern cliff shadow
    poly([
      [1172, 105], [1198, 122], [1228, 168], [1260, 238], [1280, 324], [1166, 322], [1162, 188]
    ], '#2c3d54');
    // Granite striation fissures catching sunlight
    line(1116, 138, 1088, 226, '#696266', 2);
    line(1148, 122, 1138, 220, '#595966', 2);
    line(1190, 140, 1216, 232, '#1f2c3d', 2);

    // Emerald Atlantic rainforest apron clinging to the bases of Urca & Sugarloaf
    for (let i = 0; i < 44; i++) {
      const x = 874 + round(hash(i, 41) * 394);
      const maxY = farShoreY(x) - 4;
      const y = maxY - 12 - round(hash(i, 59) * 44);
      cluster(x, y, 10 + (i % 8), tropLeaves, i + 23);
    }

    // White & teal Bondinho station on Morro da Urca (cx=955, y=174..188)
    frame(939, 174, 32, 14, '#f7ebd4');
    rect(941, 176, 28, 4, '#213a54');
    rect(943, 177, 24, 2, '#ffe484');
    rect(937, 172, 36, 3, '#1ca392');

    // White & teal Bondinho station on Sugarloaf Summit (cx=1156, y=108..122)
    frame(1140, 108, 32, 14, '#f7ebd4');
    rect(1142, 110, 28, 4, '#213a54');
    rect(1144, 111, 24, 2, '#ffe484');
    rect(1138, 106, 36, 3, '#1ca392');

    // Taut diagonal steel cables spanning Morro da Urca (955,185) -> Sugarloaf (1156,115)
    line(955, 185, 1156, 115, '#192233', 1);
    line(955, 189, 1156, 119, '#394c66', 1);
    // Lower access cable descending from Morro da Urca toward Praia Vermelha
    line(856, 258, 944, 184, '#2b3b52', 1);
  }

  function farBayShoreline(g) {
    const { rect, ctx } = g;
    // Distant curved crescent of Botafogo / Copacabana sunlit beachfront Art Deco buildings
    // hugging the curving far shoreline (x=470..865) — gradually curving back & shrinking!
    const bCols = ['#f5ebd8', '#f2d3b1', '#dcebe6', '#f7dfd0', '#ede2cc'];
    const sCols = ['#a89d8c', '#b08b6a', '#85a39e', '#ad8f7e', '#9e927f'];
    for (let x = 474; x < 854; x += 14) {
      const base = farShoreY(x);
      const u = (x - 474) / 380;
      const distScale = 1 - Math.sin(u * Math.PI) * 0.35;
      const w = 10 + (x % 5);
      const h = round((16 + hash(x, 19) * 20) * distScale);
      const ci = (x / 14 | 0) % bCols.length;
      rect(x, base - h, w, h, bCols[ci]);
      rect(x + w - 3, base - h, 3, h, sCols[ci]);
      rect(x, base - h, w, 2, '#fff9eb');
      // Tiny sunlit facade windows
      ctx.fillStyle = '#3b5875';
      for (let wy = base - h + 4; wy < base - 3; wy += 4) {
        rect(x + 2, wy, 2, 2, '#3b5875');
        if (w > 10) rect(x + 6, wy, 2, 2, hash(x, wy) > 0.5 ? '#ffe484' : '#3b5875');
      }
    }
    // Thin sunlit golden sand ribbon hugging the far crescent bay shore
    for (let x = 468; x < 872; x += 4) {
      rect(x, farShoreY(x) - 1, 4, 3, '#f2d69b');
    }
  }

  function curvingBayAndBeach(g) {
    const { rect, ctx, oval, poly, frame, sign, ink } = g;

    // 1. CURVING TURQUOISE ATLANTIC OCEAN & GUANABARA BAY (x=445..1280)
    // Water color bands follow DISTANCE from the curving S-curve shoreline, NEVER flat horizontal stripes!
    const waterBands = [
      '#7ee6da', // translucent seafoam shallows right next to surf
      '#47cfc8', // luminous tropical turquoise
      '#24b3bd', // vibrant Atlantic teal
      '#1793ab', // rich ocean cyan
      '#127596', // deep bay cerulean
      '#0e5b80'  // outer deep sapphire-cobalt
    ];
    for (let x = 444; x < 1280; x += 2) {
      const top = farShoreY(x);
      const bot = shoreY(x);
      for (let y = top; y <= bot; y += 2) {
        const dist = bot - y;
        let idx = 5;
        if (dist < 14) idx = 0;
        else if (dist < 32) idx = 1;
        else if (dist < 56) idx = 2;
        else if (dist < 84) idx = 3;
        else if (dist < 118) idx = 4;
        // Organic pixel dither along curved depth contours
        if (idx > 0 && ((dist % 14) < 3) && hash(x, y) < 0.45) idx -= 1;
        rect(x, y, 2, 2, waterBands[idx]);
      }
    }

    // Subtle rocky granite foam wash around the base of Morro da Urca & Sugarloaf
    for (let x = 870; x < 1280; x += 6) {
      const sy = farShoreY(x);
      rect(x, sy, 6, 2, '#d8faf5');
      rect(x + 2, sy + 2, 4, 1, '#7ee6da');
    }

    // Diagonal sunlit ocean swell ripples following the S-curve flow
    for (let i = 0; i < 950; i++) {
      const x = 465 + round(hash(i, 71) * 805);
      const top = farShoreY(x) + 4;
      const bot = shoreY(x) - 10;
      if (bot <= top) continue;
      const y = top + round(hash(i, 23) * (bot - top));
      ctx.globalAlpha = i % 3 ? 0.28 : 0.16;
      rect(x, y, 5 + (i % 14), 1, i % 2 ? '#b8fcf2' : '#0b4463');
    }

    // Diagonal golden afternoon sun-path shimmer reflecting from sun (x=824) across the curving bay
    for (let i = 0; i < 210; i++) {
      const u = hash(i, 83);
      const sx = 824 + round((u - 0.15) * 95) + round((hash(i, 17) - 0.5) * (44 + u * 150));
      if (sx < 470 || sx > 1272) continue;
      const top = farShoreY(sx) + 2;
      const bot = shoreY(sx) - 14;
      const sy = top + round(u * Math.max(4, bot - top));
      ctx.globalAlpha = 0.58 - u * 0.34;
      rect(sx, sy, 5 + (i % 13), 1, '#fff0ad');
    }
    ctx.globalAlpha = 1;

    // 2. CURVING GOLDEN COPACABANA SAND BEACH (from shoreY(x) down to promY(x) + 12)
    for (let x = 420; x < 1280; x += 2) {
      const sy = shoreY(x);
      const py = promY(x) + 14;
      // Wet-sand dark golden edge kissed by surf
      rect(x, sy, 2, 8, '#cfa968');
      for (let y = sy + 8; y <= py; y += 2) {
        const d = y - sy;
        let col = '#f5dc9f';
        if (d > 78) col = '#e6c077';
        else if (d > 44) col = '#efd08b';
        rect(x, y, 2, 2, col);
      }
    }

    // Crisp angled white Atlantic surf foam hugging the diagonal S-curve shoreline
    for (let x = 446; x < 1280; x += 4) {
      const w = round(Math.sin(x * 0.042) * 3);
      const sy = shoreY(x) + w;
      rect(x, sy - 3, 6, 4, '#f2fffd');
      rect(x, sy + 1, 6, 2, '#c8f2ec');
      // Secondary curling offshore breaker line
      if ((x % 24) < 16) {
        rect(x, sy - 14 + round(Math.cos(x * 0.03) * 2), 6, 2, '#e2fcf8');
      }
    }

    // Warm sunlit sand grain sparkles across the curved beach
    for (let i = 0; i < 1100; i++) {
      const x = 440 + round(hash(i, 19) * 835);
      const top = shoreY(x) + 9;
      const bot = promY(x) - 2;
      if (bot <= top) continue;
      const y = top + round(hash(i, 61) * (bot - top));
      rect(x, y, 2, 1, i % 2 ? '#fff0c4' : '#cfa863');
    }

    // 3. BEACH LIFE FOLLOWING THE CURVED SAND ARC
    // Lifeguard Tower (Posto 6) perched along the upper-center golden curve (x=554..592)
    const postBase = shoreY(572) + 66;
    frame(560, postBase - 22, 24, 22, '#a36438');
    rect(564, postBase - 20, 16, 18, '#6e4124');
    frame(556, postBase - 42, 32, 22, '#f7f1e3');
    rect(560, postBase - 38, 24, 10, '#213a54');
    rect(562, postBase - 36, 20, 6, '#ffe484');
    poly([[552, postBase - 42], [572, postBase - 52], [592, postBase - 42]], '#eb5367', ink);
    sign(572, postBase - 20, 'POSTO 6', '#225494', '#fff8e0', 1);

    // Colorful Copacabana beach umbrellas & Carioca cangas sweeping diagonally along the sand
    const umbrellaXs = [496, 628, 686, 756, 822, 892, 1098, 1166, 1234];
    const uPal = [
      ['#eb5367', '#fff8e0'], ['#1ca392', '#ffe27a'], ['#f4c842', '#225494'],
      ['#f58c42', '#fff8e0'], ['#1c944f', '#f4c842'], ['#eb5367', '#ffe27a']
    ];
    for (let i = 0; i < umbrellaXs.length; i++) {
      const ux = umbrellaXs[i];
      const offset = 34 + (i % 3) * 14;
      const uy = Math.min(promY(ux) - 18, shoreY(ux) + offset);
      const [c1, c2] = uPal[i % uPal.length];
      ctx.globalAlpha = 0.22;
      oval(ux + 3, uy + 10, 12, 3, ink);
      ctx.globalAlpha = 1;
      rect(ux - 10, uy + 9, 20, 5, i % 2 ? c2 : c1);
      rect(ux, uy - 2, 2, 13, '#5c3c28');
      poly([[ux - 13, uy + 1], [ux, uy - 9], [ux + 13, uy + 1]], c1, ink);
      poly([[ux - 5, uy + 1], [ux, uy - 8], [ux + 5, uy + 1]], c2);
    }

    // Upright colorful surfboards planted in the golden sand near the water's edge
    const sandBoards = [[654, '#eb5367', '#ffe27a'], [856, '#1ca392', '#fff8e0'], [1132, '#f4c842', '#225494']];
    for (let i = 0; i < sandBoards.length; i++) {
      const [bx, body, stripe] = sandBoards[i];
      const by = shoreY(bx) + 26;
      poly([[bx, by - 16], [bx + 3, by - 8], [bx + 2, by + 2], [bx - 2, by + 2], [bx - 3, by - 8]], body, ink);
      rect(bx, by - 12, 1, 13, stripe);
    }

    // Beach Volleyball / Footvolley Net angled diagonally on the lower-right golden sand (x=956..1048)
    const nL = shoreY(958) + 48;
    const nR = shoreY(1044) + 52;
    rect(956, nL - 26, 3, 28, '#5c3c28');
    rect(1042, nR - 26, 3, 28, '#5c3c28');
    for (let k = 0; k <= 14; k++) {
      const nx = 958 + round((k / 14) * 84);
      const ny = round(nL - 24 + (k / 14) * (nR - nL));
      rect(nx, ny, 6, 2, '#fff8e0');
      rect(nx, ny + 12, 6, 1, '#fff8e0');
      rect(nx, ny + 2, 1, 10, '#ebe4d5');
      rect(nx, ny + 6, 6, 1, '#ebe4d5');
    }
    // Soaring yellow-and-blue footvolley ball above the net

    // Tiny lively beach silhouettes playing footvolley
    rect(976, nL - 8, 4, 9, '#eb5367');
    rect(977, nL - 11, 2, 3, '#c98863');
    rect(1024, nR - 9, 4, 9, '#1ca392');
    rect(1025, nR - 12, 2, 3, '#996043');
  }

  function drawColonialHouse(g, x, y, w, h, face, side, roofCol) {
    const { rect, frame, block, poly, ink } = g;
    block(x, y, w, h, face, side, '#fff8e0', 7);
    poly([[x - 2, y], [x + (w >> 1), y - 10], [x + w + 2, y]], roofCol, ink);
    // Warm sunlit terracotta roof ridge highlight
    rect(x + (w >> 1) - 2, y - 9, 4, 2, '#f2956b');
    const kind = Math.floor(hash(x,y)*5);
    if (kind===1 || kind===3) {
      frame(x-1,y-6,w+2,7,'#ffe7c1');
      rect(x+2,y-4,w-4,2,side);
      frame(x+4,y-12,13,7,'#ae5e49');
    } else {
      for(let t=0;t<6;t++) {
        const rise=t*2-5;
        g.line(x+w/2+rise,y-9,x+w/2+rise*4,y,'#f79660');
      }
    }
    if(kind===2) g.awning(x+4,y+h-15,w-5,7,'#136869');
    // Colonial shuttered windows
    for (let wx = x + 6; wx < x + w - 9; wx += 14) {
      frame(wx, y + 8, 8, 12, '#1e354f');
      rect(wx + 2, y + 10, 4, 8, hash(wx, y) > 0.35 ? '#ffe484' : '#3a5d7a');
      rect(wx - 1, y + 20, 10, 2, '#fff8e0');
      if(kind===4||kind===0) {
        rect(wx-2,y+7,2,15,side);
        rect(wx+8,y+7,2,15,side);
        rect(wx,y+13,9,1,ink);
      }
      if (h > 40) {
        frame(wx, y + 26, 8, 12, '#1e354f');
        rect(wx + 2, y + 28, 4, 8, hash(y, wx) > 0.4 ? '#f7bd63' : '#2f4e69');
      }
    }
    if(kind===1||kind===3) {
      g.block(x-1,y+21,w,5,'#64392c','#4a2933','#ffe8b0',3);
      rect(x-1,y+14,w,1,ink);
      for(let t=0;t<w;t+=4)rect(x+t,y+14,1,7,ink);
      if(kind===3) g.cluster(x+7,y+18,5,g.p.flowers,x);
    }
    if(h>46) {
      g.arch(x+(w>>1),y+h,14,19,'#5c423a','#fff1c2');
      rect(x+5,y+h-17,6,9,'#34766c');
    }
  }

  function santaTeresaUpperHillside(g) {
    const { cluster, p } = g;
    // Lush cascading emerald Tijuca jungle behind upper Santa Teresa (x=0..460, y=215..360)
    for (let i = 0; i < 48; i++) {
      const x = round(hash(i, 13) * 445);
      const y = 224 + round((x / 445) * 90) + round(hash(i, 29) * 58);
      cluster(x, y, 11 + (i % 8), p.leaves, i + 5);
    }

    // Upper tier of vibrant cascading Santa Teresa colonial homes tumbling diagonally down-right
    const upperHouses = [
      [4, 232, 42, 48, '#f4c842', '#b88e22', '#cf5d3e'],
      [48, 246, 44, 52, '#eb5965', '#a63340', '#b84836'],
      [96, 260, 42, 48, '#26b5a2', '#177a6d', '#cf5d3e'],
      [142, 272, 46, 52, '#f7ebd4', '#aba08e', '#c45235'],
      [192, 286, 44, 48, '#e07043', '#9e4726', '#a83c2b'],
      [240, 298, 44, 46, '#2e6da4', '#1d4970', '#cf5d3e'],
      [2, 278, 48, 56, '#26b5a2', '#177a6d', '#b84836'],
      [54, 292, 52, 54, '#f7ebd4', '#a39785', '#cf5d3e'],
      [110, 306, 48, 50, '#f4c842', '#b88e22', '#a83c2b']
    ];
    for (let i = 0; i < upperHouses.length; i++) {
      const [x, y, w, h, face, side, roof] = upperHouses[i];
      drawColonialHouse(g, x, y, w, h, face, side, roof);
    }

    // Tropical palms & bougainvillea spilling between the upper colonial roofs
    for (let i = 0; i < 16; i++) {
      const x = 18 + i * 24;
      const y = 266 + round(i * 4.5) + (i % 2) * 14;
      cluster(x, y, 7 + (i % 4), p.leaves, i + 41);
      if (i % 3 === 0) cluster(x + 4, y + 3, 4, p.flowers, i + 61);
    }
  }

  function arcosDaLapaAqueduct(g) {
    const { rect, frame, arch, line, sign } = g;
    // Iconic White Multi-Arched Arcos da Lapa Aqueduct curving across the left-midground valley (x=110..500)
    // Paint solid whitewashed masonry along the gently arching aqueduct curve
    for (let x = 110; x <= 500; x += 2) {
      const top = aqueductY(x);
      // Upper parapet & sunlit coping ledge
      rect(x, top - 2, 2, 4, '#fffcf2');
      rect(x, top + 2, 2, 2, '#c7bdb0');
      // Upper arcade spandrel wall
      rect(x, top + 4, 2, 34, '#f7f1e6');
      // Mid-level projecting cornice
      rect(x, top + 36, 2, 4, '#fffcf2');
      rect(x, top + 40, 2, 2, '#b0a698');
      // Lower taller arcade masonry
      rect(x, top + 42, 2, 46, '#ede5d8');
    }

    // Crisp double-tiered Roman colonial arches following the aqueduct slope
    for (let cx = 128; cx <= 482; cx += 38) {
      const top = aqueductY(cx);
      const upperFill = cx >= 410 ? '#2b88a8' : '#2f5370';
      const lowerFill = cx >= 410 ? '#1b6d8a' : '#1f4259';
      // Upper tier Roman arch
      arch(cx, top + 36, 22, 28, upperFill, '#fffcf2', '#8f877b');
      // Lower tier taller Roman arch revealing lush valley/bay depths behind
      arch(cx, top + 86, 24, 40, lowerFill, '#f7f1e6', '#7d756b');
    }

    // Overhead Santa Teresa Bondinho tram wire & iron poles along aqueduct crown
    for (let x = 120; x <= 490; x += 60) {
      const top = aqueductY(x);
      rect(x, top - 20, 2, 20, '#2a3c52');
      rect(x - 3, top - 20, 8, 2, '#2a3c52');
    }
    for (let x = 110; x < 500; x += 10) {
      line(x, aqueductY(x) - 18, x + 10, aqueductY(x + 10) - 18, '#2a3c52', 1);
    }

    // Small colonial LAPA plaque embedded in the central pier
    const midY = aqueductY(305);
    frame(281, midY + 32, 48, 14, '#1e354f');
    sign(305, midY + 33, 'LAPA', '#1c944f', '#ffe27a', 1);
  }

  function lowerLapaCascadingHouses(g) {
    const { cluster, poly, p, ink } = g;

    // Lush emerald rocky coastal headland tucking the Lapa hillside cleanly into the curving bay (x=426..504)
    poly([
      [420, 392], [456, 386], [488, 398], [504, 418], [472, 434], [420, 434]
    ], '#1c5e41', ink);
    for (let i = 0; i < 16; i++) {
      const x = 424 + round(hash(i, 47) * 68);
      const y = 382 + round(hash(i, 53) * 38);
      cluster(x, y, 8 + (i % 6), p.leaves, i + 77);
    }

    // Cascading lower Santa Teresa & Lapa colorful colonial houses (x=0..465, y=344..526)
    // Stepped diagonally down from the left hillside while keeping Arcos da Lapa arches prominent!
    const lowerHouses = [
      // Left hillside cascade framing Arcos da Lapa
      [0, 344, 46, 62, '#eb5965', '#a63340', '#b84836'],
      [50, 360, 48, 60, '#f4c842', '#b88e22', '#cf5d3e'],
      [102, 384, 46, 56, '#2e6da4', '#1d4970', '#c45235'],
      // Mid-valley colorful homes tucked cleanly below the tall lower arches
      [152, 404, 48, 52, '#f7ebd4', '#aba08e', '#cf5d3e'],
      [204, 412, 46, 50, '#26b5a2', '#177a6d', '#b84836'],
      [254, 418, 48, 50, '#e07043', '#9e4726', '#a83c2b'],
      [306, 424, 46, 50, '#f4c842', '#b88e22', '#cf5d3e'],
      [356, 430, 46, 48, '#eb5965', '#a63340', '#b84836'],
      [406, 436, 48, 48, '#f7ebd4', '#a39785', '#cf5d3e'],
      // Front Lapa hillside tier stepping right down to the cobblestone terrace & Selaron steps
      [0, 414, 52, 74, '#f7ebd4', '#aba08e', '#cf5d3e'],
      [56, 424, 52, 68, '#26b5a2', '#177a6d', '#b84836'],
      [112, 436, 52, 86, '#e07043', '#9e4726', '#a83c2b'],
      [168, 446, 54, 78, '#f4c842', '#b88e22', '#cf5d3e'],
      [226, 454, 54, 72, '#2e6da4', '#1d4970', '#c45235'],
      [284, 460, 54, 66, '#eb5965', '#a63340', '#b84836'],
      [342, 466, 56, 60, '#f7ebd4', '#aba08e', '#cf5d3e'],
      [402, 472, 54, 54, '#26b5a2', '#177a6d', '#b84836']
    ];
    for (let i = 0; i < lowerHouses.length; i++) {
      const [x, y, w, h, face, side, roof] = lowerHouses[i];
      drawColonialHouse(g, x, y, w, h, face, side, roof);
    }

    // Lush hillside tropical foliage & vibrant magenta bougainvillea weaving between terraces
    const bushPos = [
      [44, 410], [104, 426], [160, 442], [220, 450], [278, 456],
      [338, 462], [398, 468], [452, 478], [446, 506]
    ];
    for (let i = 0; i < bushPos.length; i++) {
      const [bx, by] = bushPos[i];
      cluster(bx, by, 9 + (i % 4), p.leaves, i + 91);
      if (i % 2 === 0) cluster(bx + 3, by - 2, 5, p.flowers, i + 107);
    }
  }

  function escadariaSelaron(g) {
    const { rect, poly, cluster, sign, p, ink } = g;
    // Iconic Escadaria Selaron colorful mosaic tiled steps climbing the far-left edge (x=14..135, y=476..556)
    // Vibrant Selaron crimson-red ceramic tile cheek walls framing the ascending steps
    poly([[14, 546], [56, 478], [68, 478], [30, 550]], '#c72c3b', ink);
    poly([[102, 548], [122, 478], [134, 478], [122, 550]], '#c72c3b', ink);

    // 15 vivid hand-laid Brazilian mosaic tile risers climbing diagonally up into Santa Teresa
    const tileCols = ['#f4c842', '#1c944f', '#225494', '#eb5367', '#fff8e0', '#1ca392'];
    for (let s = 0; s < 15; s++) {
      const t = s / 14;
      const sy = round(480 + t * 66);
      const xL = round(62 - t * 34);
      const xR = round(120 - t * 14);
      const w = xR - xL;
      const col = tileCols[s % tileCols.length];
      rect(xL, sy, w, 3, col);
      rect(xL, sy + 3, w, 2, ink);
      // Individual hand-painted ceramic mosaic tile glints across each riser
      for (let tx = xL + 4; tx < xR - 4; tx += 9) {
        rect(tx, sy, 4, 2, tileCols[(s + tx) % tileCols.length]);
      }
      // Colorful mosaic tile inlays along the crimson side cheek walls
      rect(xL - 8, sy, 5, 3, tileCols[(s + 2) % tileCols.length]);
      rect(xR + 3, sy, 5, 3, tileCols[(s + 4) % tileCols.length]);
    }

    // Lush tropical ferns draping over the red Selaron cheek walls
    cluster(34, 488, 9, p.leaves, 141);
    cluster(130, 492, 8, p.leaves, 149);
    cluster(22, 514, 7, p.flowers, 157);
    sign(39, 471, 'SELARON', '#c72c3b', '#ffe27a', 1);
  }

  function promenadeAndLapaTerrace(g) {
    const { rect, frame, poly, line, ink } = g;

    // 1. BASE CURVING COPACABANA PORTUGUESE LIMESTONE PROMENADE (x=340..1280, y=promY(x)..720)
    for (let x = 340; x < 1280; x += 2) {
      const top = promY(x);
      rect(x, top, 2, 720 - top, '#ded3bd');
    }

    // 2. ICONIC BLACK-AND-WHITE BURLE MARX WAVE-PATTERNED COPACABANA CALCADAO
    // Every black basalt & white limestone wave sweeps diagonally parallel to the curving seawall promY(x)!
    for (let x = 356; x < 1280; x += 2) {
      const top = promY(x) + 10;
      const wave = Math.sin(x * 0.048) * 7;
      for (let band = 0; band < 7; band++) {
        const yTop = round(top + 8 + band * 28 + wave);
        const yBot = Math.min(720, yTop + 6);
        const yStart = Math.max(top, yTop);
        if (yBot > yStart) {
          rect(x, yStart, 2, yBot - yStart, '#928c83');
          // Subtle Portuguese basalt stone tesserae texture flecks
          if (((x >> 2) + band) % 3 === 0 && yStart + 3 < yBot) {
            rect(x, yStart + 3, 2, 2, '#766e6d');
          }
        }
      }
    }
    // Crisp white Portuguese limestone grout stippling
    for (let y = 536; y < 718; y += 8) {
      for (let x = Math.max(368, lapaBorderX(y) + 8); x < 1278; x += 22) {
        if (y > promY(x) + 12 && hash(x, y) > 0.52) {
          rect(x, y, 2, 1, '#d6cebe');
        }
      }
    }

    // 3. WARM COLONIAL SANTA TERESA / LAPA COBBLESTONE TERRACE (far-left, y=522..720 up to lapaBorderX(y))
    for (let y = 522; y < 720; y += 2) {
      const bx = lapaBorderX(y);
      rect(0, y, bx, 2, '#e3d2b5');
    }
    // Warm sunlit fan-laid colonial Portuguese flagstones & cobbles
    for (let y = 524; y < 720; y += 12) {
      const row = ((y - 524) / 12) | 0;
      const bx = lapaBorderX(y);
      const off = (row & 1) ? 10 : 0;
      for (let x = -off; x < bx - 4; x += 20) {
        const w = Math.min(19, bx - x - 2);
        if (w <= 2) continue;
        const k = hash(x, y + 17);
        const col = k > 0.66 ? '#efe2c8' : (k > 0.33 ? '#e3d0b1' : '#d4bd9b');
        rect(x, y, w, 11, '#9e8b72');
        rect(x + 1, y + 1, w - 1, 9, col);
        rect(x + 1, y + 1, w - 2, 1, '#faf2e1');
      }
    }

    // Colorful hand-laid Escadaria Selaron mosaic landing apron at the foot of the steps (x=14..144, y=544..566)
    const apronCols = ['#f4c842', '#1c944f', '#225494', '#eb5367', '#1ca392', '#fff8e0'];
    for (let y = 544; y < 564; y += 4) {
      for (let x = 16; x < 138; x += 6) {
        const dist = Math.hypot((x - 76) * 0.6, (y - 544) * 1.4);
        if (dist < 42) {
          rect(x, y, 5, 3, apronCols[((x + y) / 2 | 0) % apronCols.length]);
        }
      }
    }

    // Curved mosaic stone trim border separating Lapa cobblestones from Copacabana wave calcadao
    for (let y = 524; y < 720; y += 4) {
      const bx = lapaBorderX(y);
      rect(bx - 3, y, 7, 4, '#212636');
      rect(bx - 2, y, 5, 3, (y % 8 === 0) ? '#f4c842' : '#fff8e0');
    }

    // 4. CURVING SANDSTONE SEAWALL COPING & COASTAL POSTS FOLLOWING promY(x) (x=428..1280)
    for (let x = 428; x < 1280; x += 2) {
      const py = promY(x);
      rect(x, py - 2, 2, 12, '#a3998a');
      rect(x, py - 2, 2, 3, '#fffaf0');
      rect(x, py + 2, 2, 6, '#cfc6b6');
      rect(x, py + 10, 2, 2, '#212636');
    }
    // Stone coping joint lines & low beachside timber/stone bollards curving down the shore
    for (let x = 448; x < 1264; x += 48) {
      const py = promY(x);
      rect(x, py + 1, 1, 9, '#7a7266');
      frame(x - 3, py - 10, 7, 15, '#96653d');
      rect(x - 2, py - 9, 5, 2, '#ffe484');
    }

    // 5. COLONIAL STONE PARAPET & WROUGHT-IRON OVERLOOK RAILING ALONG LAPA TERRACE (x=136..430)
    rect(136, 518, 296, 8, '#b5a996');
    rect(136, 518, 296, 2, '#fff9eb');
    rect(136, 526, 296, 2, ink);
    line(136, 510, 430, 510, ink, 2);
    for (let x = 140; x <= 428; x += 24) {
      frame(x, 508, 6, 18, '#8a5d3b');
      rect(x + 1, 509, 4, 2, '#ffe484');
    }

    // Festive Brazilian Carnival bunting strung above the Lapa terrace (x=138..396)
    line(138, 516, 396, 520, ink, 1);
    const buntingCols = ['#f4c842', '#1c944f', '#eb5367', '#225494', '#ffe27a', '#1ca392'];
    for (let i = 0; i < 16; i++) {
      const bx = 142 + i * 16;
      const sag = round(Math.sin((i / 15) * Math.PI) * 5);
      const base = round(516 + (i / 15) * 4) + sag;
      poly([[bx, base], [bx + 12, base], [bx + 6, base + 9]], buntingCols[i % buntingCols.length], ink);
    }
  }

  function foregroundAccents(g) {
    const { cluster, p } = g;
    // Lush tropical hibiscus & magenta bougainvillea clusters framing the lower foreground edges
    for (const fx of [24, 168, 410, 718, 994, 1258]) {
      for (let j = -2; j <= 2; j++) {
        cluster(fx + j * 10, 714 + (j & 1) * 2, 9, p.leaves, fx + j);
        cluster(fx + j * 8, 715, 5, p.flowers, fx + j + 3);
      }
    }
  }

  function alleyAndPosto(g) {
    const { ctx, rect, line, shadow, frame, sign, cluster, p, arch } = g;
    const c = PC.Worlds.rio.config;
    for(let j=0;j<5;j++) {
      const x=109+j*20, y=457-j*6;
      g.block(x,y,23,55,'#dd9550','#a04735','#ffe272',5);
      arch(x+10,y+48,15,21,'#493045','#f9cd78');
      rect(x+7,y+17,9,6,'#944238');
    }
    PC.Craft.path(ctx,c.hillside.slice(1),45,'steps');
    for(let j=0;j<11;j++){
      const x=105+j*9, y=476-round(j*3.3+Math.max(0,j-7)*5);
      frame(x-2,y-11,5,11,'#5b463f');
      rect(x-2,y-10,5,4,j%2?'#ffcf36':'#4a9889');
      if(j)line(x-9,y-5+(j>7?5:0),x,y-8,'#684739');
    }
    PC.Craft.path(ctx,c.beach.slice(0,3),38,'wood');
    PC.Craft.path(ctx,c.beach.slice(-2),38,'wood');
    for (const [x,y,w] of [[84,440,39],[156,413,35],[179,388,28]]){
      shadow(x,y+3,w/2,4);
      frame(x-w/2,y-17,w,15,'#655548');
      for(let j=0;j<6;j++) rect(x-w/2+2+j*4,y-13,3,7,['#ed6656','#eea356','#f1d447','#3aca98','#43c4cc','#457398'][j]);
      g.awning(x-w/2+3,y-25,w,7,'#a73538');
    }
    for(let i=0;i<32;i++) {
      const x=496+i*17, y=promY(x)-8;
      if(Math.abs(x-571)>35&&Math.abs(x-979)>36&&i%5!==2)
        cluster(x,y,5+i%3,p.leaves,i*13);
    }
    for(const x of [110, 183, 408]) {
      const y=round(427-x/6);
      PC.Craft.tree(ctx,x,y,47,'green');
    }
    // Two beach vendors with push carts, folded chairs and parasols.
    for(const [x,y,top] of [[696,499,'#206fa6'],[1150,554,'#bb332d']]) {
      shadow(x,y,17,3);
      frame(x-12,y-12,25,10,top);
      for(const a of [-8,8]) g.oval(x+a,y,3,3,p.outline);
      rect(x-3,y-28,2,17,p.outline);
      g.poly([[x-17,y-22],[x-3,y-31],[x+17,y-22]],top,p.outline);
      g.poly([[x-8,y-22],[x-3,y-30],[x+5,y-22]],p.light);
      for(let j=0;j<6;j++) rect(x-9+j*3,y-15,2,4,j%2?'#ffb724':'#cae6e1');
      sign(x,y-12,'ICE',top);
    }
    // Ponto vendors chalk geometric patterns into the sand.
    for(let k=0;k<125;k++){
      const x=506+round(hash(k,14)*735);
      const y=shoreY(x)+11+round(hash(k,8)*27);
      rect(x,y,2+k%4,1,k%3?'#fff7be':'#ce975c');
    }
    for(const x of [525,807,1102,1204]){
      const y=shoreY(x)+26;
      g.shadow(x,y,12,4);
      line(x-6,y,x+2,y-16,'#744042',2);
      line(x+4,y-1,x+10,y-16,'#744042',2);
      for(let v=1;v<9;v++)line(x-6+v,y-2,x+2+v,y-15,v%2?'#eb6d41':'#fffeba');
    }
    // Sailing club on the far headland.
    for(let i=0;i<14;i++){
      const x=890+i*23, y=farShoreY(x)-6;
      if(i%4===3) {
        PC.Craft.tree(ctx,x+7,y,32,'pine');
        continue;
      }
      g.block(x,y-12,18,12,i%2?'#fcdfad':'#fff1cd','#827784','#fff1cd',3);
      rect(x+2,y-9,13,3,'#574452');
      rect(x-1,y-14,20,3,'#d66545');
    }
  }

  function granite(g) {
    const {rect,cluster} = g;
    // Vertical runnels follow the curvature of Sugarloaf's granite shell.
    for(let j=-43;j<43;j++) {
      const x=1155+j*2.76, u=Math.abs(j/43);
      const top=110+round(190*Math.pow(u,2.0));
      const y0=top+round(hash(j,77)*15);
      const end=262+round(hash(j,20)*36);
      for(let y=y0;y<end;y+=2){
        const k=hash(j,Math.floor(y/10));
        const sx=x+(y-top)*j*.006+Math.sin(y*.07+j)*2;
        g.ctx.globalAlpha=.08+.19*k;
        rect(sx,y,2+j%2,2,k>.58?'#ffe2a5':'#212f4a');
      }
    }
    g.ctx.globalAlpha=1;
    const green=['#143e37','#205d43','#388052','#70a055','#c2ce6a'];
    for(let i=0;i<166;i++) {
      const x=round(hash(i,163)*387);
      const y=round((x<210?146+(210-x)*.5:144+(x-210)*.61)+hash(i,152)*95);
      if(y<314) cluster(x,y,6+i%12,green,i*5);
    }
    for(let i=0;i<104;i++){
      const x=i*5-3;
      const y=round((x<210?136+(210-x)*.5:134+(x-210)*.61)+hash(i,99)*26);
      cluster(x,y,7+i%9,green,100+i);
    }
    for(let i=0;i<92;i++){
      const x=872+i*4.4;
      cluster(x,farShoreY(x)-12-hash(i,41)*21,10+i%8,green,i+115);
    }
  }

  PC.SceneComposer.defineBackdrop('rio', (composer, cfg) => {
    const draw = ctx => PC.StreetKit.painter(ctx, cfg.palette);
    composer.pass(1, 'golden-afternoon tropical sky, Corcovado & Christ, Sugarloaf, curving S-curve ocean and golden Copacabana beach', ctx => {
      const g = draw(ctx);
      sky(g);
      corcovadoAndChrist(g);
      sugarloafAndUrca(g);
      granite(g);
      farBayShoreline(g);
      curvingBayAndBeach(g);
    });
    composer.pass(2, 'cascading Santa Teresa colonial hillside and curved Arcos da Lapa Aqueduct', ctx => {
      const g = draw(ctx);
      // The terraced slope remains visible between the staggered house fronts.
      g.poly([[0,302],[136,302],[304,346],[446,389],[457,523],[0,533]],'#204b40');
      for(let i=0;i<140;i++){
        const x=round(430*hash(i,31));
        const y=round(312+x*.23+(185-x*.2)*hash(i,41));
        g.cluster(x,y,9+i%8,g.p.leaves,i+124);
      }
      santaTeresaUpperHillside(g);
      arcosDaLapaAqueduct(g);
      lowerLapaCascadingHouses(g);
    });
    composer.pass(3, 'Lapa cobblestone terrace, Escadaria Selaron mosaic steps, sweeping Burle Marx wave promenade and tropical flowerbeds', ctx => {
      const g = draw(ctx);
      promenadeAndLapaTerrace(g);
      g.block(-6,498,52,22,'#a65e43','#623d39','#f2af72',4);
      for(let j=0;j<3;j++) for(let x=-6;x<44;x+=13)
        g.rect(x+(j%2)*5,500+j*6,11,5,'#ca7952');
      for(let i=0;i<6;i++) {
        g.cluster(i*8,495,10,g.p.leaves,i+7);
        g.cluster(i*8,493-i%2*5,5,g.p.flowers,i+78);
      }
      escadariaSelaron(g);
      foregroundAccents(g);
      alleyAndPosto(g);
    });
  });
})(window);
