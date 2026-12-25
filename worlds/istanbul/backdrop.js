/* Istanbul elevated Galata Tower hillside panorama at golden-rose sunset:
   Colossal cylindrical Galata Tower (far-left hero), cascading terracotta
   Karakoy/Beyoglu cumba rooftops with cypresses, upper-right diagonal Golden
   Horn & Galata Bridge facing Hagia Sophia (4 minarets) and Blue Mosque
   (6 minarets), cobblestone Istiklal Avenue tramway, Grand Bazaar ornate
   archway (right), and Galata Cobblestone Plaza (no circular medallion, no pier). */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const hash = PC.MathUtils.hash2D;
  const round = Math.round;

  // Shared diagonal Golden Horn water boundaries (upper-right wedge ONLY: x=445..1280)
  function waterTopY(x) {
    if (x <= 860) return round(326 - (x - 445) * 0.053);
    return round(304 - (x - 860) * 0.033);
  }

  function waterBotY(x) {
    if (x <= 560) return round(326 + (x - 445) * 0.47);
    if (x <= 760) return round(380 + (x - 560) * 0.16);
    if (x <= 1020) return round(412 + (x - 760) * 0.054);
    return round(426 + (x - 1020) * 0.031);
  }

  // Helper: Draw a slender Ottoman minaret with carved serefe balconies & pointed spire
  function minaret(g, cx, baseY, height, spireColor, bodyColor) {
    const { rect, poly, ink } = g;
    const topY = baseY - height;
    rect(cx - 4, baseY - 18, 9, 18, ink);
    rect(cx - 3, baseY - 17, 7, 16, bodyColor);
    rect(cx - 3, topY + 24, 6, Math.max(8, height - 40), ink);
    rect(cx - 2, topY + 24, 4, Math.max(8, height - 40), bodyColor);
    rect(cx - 2, topY + 24, 1, Math.max(8, height - 40), '#fff3d1');
    for (const by of [topY + 38, topY + 66]) {
      if (by < baseY - 22) {
        rect(cx - 5, by, 11, 4, ink);
        rect(cx - 4, by + 1, 9, 2, '#f2e2c4');
        rect(cx - 3, by - 1, 7, 1, '#ffd77a');
      }
    }
    poly([[cx - 4, topY + 24], [cx, topY + 4], [cx + 4, topY + 24]], spireColor, ink);
    rect(cx, topY - 4, 1, 9, '#ffd77a');
    rect(cx - 1, topY - 2, 3, 2, '#ffd77a');
  }

  // Helper: Draw a shaded Ottoman lead-gray or terracotta dome
  function dome(g, cx, baseY, rx, ry, mainCol, hiCol, shadeCol, finialCol) {
    const { rect, ink } = g;
    for (let dy = -ry; dy <= 0; dy++) {
      const span = round(rx * Math.sqrt(Math.max(0, 1 - (dy * dy) / (ry * ry))));
      rect(cx - span - 1, baseY + dy, span * 2 + 2, 1, ink);
      rect(cx - span, baseY + dy, span * 2, 1, mainCol);
      if (span > 6) rect(cx - span + 2, baseY + dy, round(span * 0.52), 1, hiCol);
      if (span > 10) rect(cx + round(span * 0.25), baseY + dy, round(span * 0.68), 1, shadeCol);
      if (span>8) for(let r=-4;r<5;r++) {
        const X=cx+round(span*r*.208);
        rect(X,baseY+dy,1,1,r<1?hiCol:mainCol);
        rect(X+1,baseY+dy,1,1,PC.Craft.shade(mainCol,-18));
      }
    }
    if (finialCol) {
      rect(cx, baseY - ry - 11, 2, 12, finialCol);
      rect(cx - 2, baseY - ry - 8, 6, 2, finialCol);
    }
  }

  // Helper: Slender hillside Mediterranean cypress silhouette with warm sunset rim
  function hillCypress(g, cx, baseY, h) {
    const { rect, oval, ink } = g;
    const rx = Math.max(4, round(h * 0.16));
    rect(cx - 1, baseY - 8, 3, 9, ink);
    rect(cx, baseY - 7, 1, 7, '#6b4737');
    const tiers = 5;
    for (let i = 0; i < tiers; i++) {
      const frac = i / (tiers - 1);
      const ty = baseY - 10 - round(frac * (h - 14));
      const tr = Math.max(2, round(rx * (1 - frac * 0.68)));
      const tryH = Math.max(4, round(h * 0.16));
      oval(cx, ty, tr + 1, tryH + 1, ink);
      oval(cx, ty, tr, tryH, '#192e25');
      oval(cx + 1, ty - 1, Math.max(1, tr - 2), Math.max(2, tryH - 2), '#294b39');
      if (i > 0 && tr > 2) rect(cx + tr - 2, ty - 2, 2, 4, '#b89450');
    }
  }

  // 1. Golden-Rose Ottoman Sunset Sky (plum-violet -> coral-crimson -> blazing apricot-gold)
  function sunsetSky(g) {
    const { ctx, rect, cloud, oval, poly } = g;
    const bands = [
      '#241838', '#382047', '#542852', '#783154', '#9e3d50',
      '#c25247', '#de7246', '#f0974f', '#f9c26f', '#fde29a'
    ];
    for (let i = 0; i < bands.length; i++) {
      const h = (i === bands.length - 1) ? 140 : 20;
      rect(0, i * 19, 1280, h, bands[i]);
      if (i > 0) PC.DrawUtils.drawDitherSeam(ctx, 0, i * 19 - 4, 1280, 4, bands[i], 0.56);
    }
    // Crisp twilight crescent moon & subtle evening stars
    oval(286, 40, 11, 11, '#fff5d6');
    oval(291, 37, 10, 10, '#382047');
    for (let i = 0; i < 28; i++) {
      const sx = round(hash(i, 17) * 1240) + 20;
      const sy = 8 + round(hash(i, 37) * 62);
      if (sx > 268 && sx < 306 && sy > 24 && sy < 56) continue;
      if (sx > 60 && sx < 140 && sy > 36) continue;
      rect(sx, sy, (i % 5 === 0) ? 2 : 1, (i % 5 === 0) ? 2 : 1, i % 2 ? '#ffe9ad' : '#f5c7ba');
    }
    // Blazing sunset sun glowing softly behind the Sultanahmet peninsula
    PC.SkyWaterKit.drawCelestialGlow(ctx, 788, 198, [
      { rx: 195, ry: 112, col: '#f7b96b', alpha: 0.16 },
      { rx: 126, ry: 78, col: '#ffd97d', alpha: 0.22 },
      { rx: 68, ry: 48, col: '#fff3c4', alpha: 0.34 }
    ]);
    oval(788, 198, 28, 26, '#fff8dc');

    // Glowing sunset clouds lit from underneath in coral-rose and apricot-gold
    const sunsetCloud = ['#693253', '#cc6252', '#f9c882'];
    const placements = [
      [230, 68, 70], [435, 50, 82], [652, 74, 86],
      [918, 52, 78], [1142, 68, 76], [1252, 92, 54]
    ];
    for (let i = 0; i < placements.length; i++) {
      cloud(placements[i][0], placements[i][1], placements[i][2], sunsetCloud, placements[i][0]);
    }

    // Distant Anatolian / Marmara violet-plum hills framing the upper-right horizon
    poly([
      [234, 294], [380, 268], [460, 246], [568, 238], [712, 248],
      [856, 236], [1030, 228], [1180, 238], [1280, 232],
      [1280, 325], [234, 325]
    ], '#5c3c57');
  }

  // 2. Upper-Right Sultanahmet Peninsula: Hagia Sophia (4 minarets) & Blue Mosque (6 minarets)
  function sultanahmetPeninsula(g) {
    const { rect, block, poly, arch, oval } = g;

    // Historic Peninsula ridge massing sloping slightly toward the Golden Horn
    poly([
      [428, 332], [496, 286], [625, 272], [790, 276],
      [960, 266], [1140, 264], [1280, 272], [1280, 310],
      [860, 316], [428, 336]
    ], '#2c3d35');

    for(let i=0;i<34;i++) {
      const x=281+i*8,y=287-round(i*.8)+round(hash(i,4)*9),h=15+round(hash(i,23)*30);
      rect(x,y-h,12,h+49,'#644052');
      rect(x,y-h-3,8,3,'#9f5354');
      for(let j=0;j<h;j+=6) rect(x+3,y-j,3,4,hash(i,j)>.75?'#eea36c':'#945864');
    }
    // === HAGIA SOPHIA (x=530..820, y=140..315) ===
    // Four Ottoman minarets (leftmost red-brick minaret + three warm limestone minarets)
    minaret(g, 548, 314, 162, '#5c6678', '#b85c49');
    minaret(g, 594, 304, 156, '#697487', '#e6d2b5');
    minaret(g, 756, 304, 156, '#697487', '#e6d2b5');
    minaret(g, 802, 310, 160, '#5c6678', '#e6d2b5');

    // Broad lead cap above the brick tympanum. Recess the great arch
    // between paired buttresses, behind the lower tombs and half domes.
    block(563,239,220,48,'#d58965','#833f42','#f6bd86',10);
    for (const x of [605,745]) {
      block(x-36,223,72,50,'#c67758','#8d433d','#edac80',7);
      dome(g,x,224,36,27,'#776272','#b78d88','#493e56',null);
      for (let j=-2; j<=2; j++) arch(x+j*12,249,8,18,'#442f40','#fbc384');
    }
    block(608,182,134,95,'#e09369','#924a46','#fbc693',7);
    for (let x=615; x<740; x+=7) arch(x,194,4,10,'#653b41','#ffe1a8');
    dome(g,675,182,69,30,'#736276','#b79996','#493d56','#ffd77a');
    rect(607,182,137,2,'#ffcb82');
    // Concentric voussoirs and three tiers of recessed windows.
    for (const [r,color] of [[57,'#89423d'],[54,'#ffc489'],[51,'#ac503b'],[48,'#743345']]) {
      oval(675,254,r,r,color);
      rect(675-r,254,r*2,28,color);
    }
    for (let j=-4; j<=4; j++) {
      const x = 675+j*10;
      for (const y of [229,249,269]) {
        if (Math.hypot(x-675,y-266)>46) continue;
        arch(x,y,7,16,'#262740','#cc7358');
        rect(x-1,y-10,2,8,'#e49958');
      }
    }
    for (const side of [-1,1]) {
      for (let i=0; i<2; i++) {
        const x = 675+side*(57+i*22), y = 191+i*29;
        block(x-10,y,18,282-y,'#e49c70','#8f4945','#ffcb91',6);
        rect(x-8,y+4,4,274-y,'#ffc490');
        rect(x-10,y+19,18,2,'#964d43');
        dome(g,x,y,11,8,'#827589','#a2949b','#56455b',null);
        arch(x, y+42,6,17,'#784043','#f7d59e');
      }
    }
    for (const [x,w,y] of [[588,25,262],[762,26,260],[636,22,270],[716,21,266],[675,34,259]]) {
      block(x-w,y,2*w,289-y,'#eebb87','#94504b','#ffe5ac',5);
      dome(g,x,y,w,round(w*0.65),'#806777','#b8978e','#52445e','#ffd77a');
      for (let j=-1;j<=1;j++) arch(x+j*11,y+18,7,13,'#523242','#fff1c1');
    }

    // === BLUE MOSQUE — SULTANAHMET CAMII (x=865..1235, y=125..310) ===
    // Six iconic slender limestone minarets with glowing serefe balconies
    minaret(g, 882, 304, 166, '#566278', '#e6d5b8');
    minaret(g, 926, 294, 169, '#5c6980', '#efe0c6');
    minaret(g, 974, 282, 157, '#68778f', '#f5e7ce');
    minaret(g, 1122, 282, 157, '#68778f', '#f5e7ce');
    minaret(g, 1170, 294, 169, '#5c6980', '#efe0c6');
    minaret(g, 1214, 304, 166, '#566278', '#e6d5b8');

    // Limestone courtyard & lower prayer hall
    block(904, 244, 288, 60, '#dfc8a4', '#85715f', '#f5e7ce', 10);
    // Cascading outer blue-gray semi-domes & corner cupolas
    dome(g, 948, 244, 36, 24, '#5f6f87', '#94a7c2', '#3d495c', '#e8b948');
    dome(g, 1148, 244, 36, 24, '#5f6f87', '#94a7c2', '#3d495c', '#e8b948');
    // Upper central nave & inner cascading blue-gray semi-domes
    block(980, 214, 136, 44, '#e8d7bc', '#85715f', '#fff3d1', 8);
    dome(g, 1004, 216, 32, 22, '#62738c', '#9cb0cc', '#3f4b5e', null);
    dome(g, 1092, 216, 32, 22, '#62738c', '#9cb0cc', '#3f4b5e', null);
    // Windowed central drum & grand cascading blue-gray dome
    block(1010, 190, 76, 26, '#efe0c6', '#85715f', '#fff3d1', 5);
    for (let wx = 1016; wx <= 1078; wx += 8) {
      rect(wx, 197, 4, 10, '#283044');
      rect(wx + 1, 199, 2, 7, '#ffd77a');
    }
    dome(g, 1048, 190, 46, 40, '#5c6e8a', '#98aec9', '#3b475c', '#ffd77a');

    // Rhythmic Ottoman arched windows & blue Iznik tile panels on the facade
    for (let wx = 922; wx <= 1174; wx += 18) {
      arch(wx, 276, 10, 18, '#283044', '#f5e7ce');
      rect(wx - 2, 264, 4, 8, '#ffd77a');
      arch(wx, 300, 10, 16, '#2a6f73', '#dfc8a4');
    }

    // A lower colonnade with small lead cupolas wraps the prayer hall.
    for (let x=915; x<1190; x+=24) {
      dome(g,x,261,12,9,'#707f92','#c6cdd2','#394761',null);
      rect(x-12,262,24,3,'#fff4d5');
      arch(x,281,16,16,'#414058','#bc936d');
      rect(x-2,272,4,8,'#ffd77a');
    }
    for(let i=0;i<12;i++){
      const x=985+i*11;
      arch(x,242,9,18,'#414458','#ac967e');
      rect(x-2,230,4,9,'#ffd77a');
    }
    rect(984,244,130,4,'#657588');
    // Mediterranean cypresses & twilight waterfront silhouettes along Sultanahmet shore
    const ridgeCypress = [466, 484, 504, 522, 822, 840, 858, 1230, 1248, 1266];
    for (let i = 0; i < ridgeCypress.length; i++) {
      const cx = ridgeCypress[i];
      const by = waterTopY(cx) + 2;
      const ch = 26 + (i % 3) * 10;
      oval(cx, by - (ch >> 1), 5, ch >> 1, '#1a2e25');
      oval(cx + 1, by - (ch >> 1), 2, (ch >> 1) - 3, '#2f523e');
    }
    // A slope of cypresses, tiled houses and a continuous quay lift both
    // complexes above the water. Follow the same grade as the ferry lane.
    for (let x=448; x<1280; x++) {
      const y=waterTopY(x);
      rect(x,y-24,1,24,'#374039');
      rect(x,y-10,1,11,'#725153');
      rect(x,y-10,1,2,'#efaf7e');
      rect(x,y-3,1,3,'#302835');
    }
    for (let x=458; x<1280; x+=13) {
      const y=waterTopY(x);
      oval(x,y-22,13,6+round(hash(x,51)*7),'#294139');
      if (hash(x,8)>0.65) hillCypress(g,x,y-15,24+round(hash(x,7)*22));
      rect(x,y-8,1,5,'#432f42');
      if (hash(x,4)>0.45) rect(x+3,y-6,3,2,'#ffca78');
    }
    for (const start of [505,617,737,876,996,1137,1235]) {
      for (let i=0; i<3; i++) {
        const x=start+i*19, y=waterTopY(x)-10, h=9+round(hash(x,5)*10);
        block(x,y-h,18,h,i===1?'#be7552':'#de9e76','#593443','#daa16d',3);
        poly([[x-1,y-h],[x+5,y-h-5],[x+15,y-h-5],[x+20,y-h]],'#984144','#462e3e');
        for(let a=3;a<17;a+=5) rect(x+a,y-h+3,3,5,a===8?'#ffd57a':'#4d3546');
      }
    }
  }

  // 3. Upper-Right Diagonal Golden Horn & Bosphorus Strait (x=445..1280 ONLY!)
  function diagonalGoldenHorn(g) {
    const { ctx, rect } = g;
    const bands = [
      '#1a3a4a', '#214d5e', '#296073', '#337385',
      '#2a6273', '#204e5e', '#173a48'
    ];
    for (let x = 445; x < 1280; x += 2) {
      const ty = waterTopY(x);
      const by = waterBotY(x);
      const span = by - ty;
      if (span <= 0) continue;
      for (let y = ty; y < by; y++) {
        const frac = (y - ty) / Math.max(1, span);
        const idx = Math.min(bands.length - 1, Math.floor(frac * bands.length));
        rect(x, y, 2, 1, bands[idx]);
      }
      // Subtle horizon shoreline shimmer
      rect(x, ty, 2, 1, '#f2b872');
    }

    // Horizontal current ripples strictly inside the upper-right diagonal strait
    for (let i = 0; i < 950; i++) {
      const x = 468 + round(hash(i, 71) * 804);
      const ty = waterTopY(x) + 3;
      const by = waterBotY(x) - 3;
      if (by <= ty + 4) continue;
      const y = ty + round(hash(i, 23) * (by - ty));
      const w = Math.min(4 + (i % 15), 1278 - x);
      ctx.globalAlpha = i % 3 ? 0.24 : 0.14;
      rect(x, y, w, 1, i % 2 ? '#87cbd1' : '#102633');
    }

    // Blazing apricot-gold sunset reflection track shimmering across the Golden Horn
    for (let i = 0; i < 210; i++) {
      const u = hash(i, 83);
      const x = round(786 + (hash(i, 19) - 0.5) * (46 + u * 190));
      if (x < 500 || x > 1265) continue;
      const ty = waterTopY(x) + 4;
      const by = waterBotY(x) - 4;
      const y = ty + round(u * Math.max(4, by - ty));
      ctx.globalAlpha = 0.54 - u * 0.30;
      rect(x, y, 4 + (i % 15), 1, '#ffde8a');
    }

    // Soft reflections of Hagia Sophia (terracotta) and Blue Mosque (slate-blue & gold)
    for (let i = 0; i < 90; i++) {
      const hx = 618 + round(hash(i, 5) * 116);
      const hty = waterTopY(hx) + 4;
      const hby = waterBotY(hx) - 6;
      if (hby > hty + 4) {
        ctx.globalAlpha = 0.26;
        rect(hx, hty + round(hash(i, 31) * (hby - hty)), 6 + (i % 10), 2, '#de8864');
      }
      const bx = 970 + round(hash(i, 11) * 160);
      const bty = waterTopY(bx) + 4;
      const bby = waterBotY(bx) - 6;
      if (bby > bty + 4) {
        ctx.globalAlpha = 0.24;
        rect(bx, bty + round(hash(i, 37) * (bby - bty)), 6 + (i % 12), 2, i % 3 === 0 ? '#ffd77a' : '#8da1bd');
      }
    }
    ctx.globalAlpha = 1;
  }

  // 4. Diagonal Galata Bridge spanning the Golden Horn from Karakoy (572, 392) to Sultanahmet (862, 305)
  function diagonalGalataBridge(g) {
    const { rect, line, ink } = g;
    const x0 = 568, y0 = 394;
    const x1 = 862, y1 = 305;
    const steps = 11;

    // Dark stone piers & glowing lower-deck seafood restaurant arches along the diagonal span
    for (let i = 0; i < steps; i++) {
      const t0 = i / steps;
      const t1 = (i + 1) / steps;
      const tm = (t0 + t1) * 0.5;
      const ax = round(x0 + (x1 - x0) * t0);
      const ay = round(y0 + (y1 - y0) * t0);
      const mx = round(x0 + (x1 - x0) * tm);
      const my = round(y0 + (y1 - y0) * tm);
      const pierH = round(18 - tm * 8);
      // Bridge pier foot
      rect(ax - 3, ay, 6, pierH, '#363d4f');
      rect(ax - 2, ay, 2, pierH, '#5b667d');
      // Glowing lower-deck fish-restaurant arch bays
      const bayW = Math.max(8, round(15 - tm * 5));
      const bayH = Math.max(4, round(8 - tm * 3));
      rect(mx - (bayW >> 1), my + 3, bayW, bayH, '#242938');
      rect(mx - (bayW >> 1) + 2, my + 4, bayW - 4, Math.max(2, bayH - 2), '#ffcf75');
      rect(mx - (bayW >> 1) + 2, my + 4, bayW - 4, 2, '#c23b34');
    }

    // Upper roadway deck, steel truss & bright sunlit railing
    for (let dy = 0; dy < 7; dy++) {
      const col = dy === 0 ? '#f5e4c6' : (dy < 3 ? '#7c869c' : '#434b5e');
      line(x0, y0 + dy, x1, y1 + dy, col, 2);
    }
    line(x0, y0 - 4, x1, y1 - 4, ink, 1);

    // Bridge lamp posts & tiny silhouetted Istanbul fishermen along the diagonal deck
    for (let i = 1; i < 14; i++) {
      const t = i / 14;
      const fx = round(x0 + (x1 - x0) * t);
      const fy = round(y0 + (y1 - y0) * t);
      // Railing stanchion
      rect(fx, fy - 4, 1, 5, '#343b4a');
      if (i % 3 === 0) {
        // Warm bridge lamp
        rect(fx, fy - 11, 1, 8, ink);
        rect(fx - 1, fy - 13, 3, 2, '#ffe599');
      } else if (i < 11) {
        // Silhouetted angler casting a slender fishing rod toward the Golden Horn
        rect(fx - 1, fy - 9, 3, 7, ink);
        line(fx + 1, fy - 7, fx + 9, fy - 15, '#3b4354');
      }
    }
  }

  // Helper: Stepped Ottoman bay-window (cumba) house for cascading Karakoy/Beyoglu hillside
  function cumbaHouse(g, x, y, w, h, wallCol, sideCol, roofCol, bayCol, seed) {
    const { rect, frame, block, poly, ink } = g;
    // Main stepped hillside house massing
    block(x, y, w, h, wallCol, sideCol, '#f2dfc2', 7);
    // Projecting upper wooden Ottoman bay window (cumba) with dark timber brackets
    const bayW = Math.max(18, w - 10);
    const bayX = x + 4;
    const bayH = Math.min(26, Math.max(14, round(h * 0.42)));
    frame(bayX - 2, y + 6, bayW + 4, bayH, bayCol);
    rect(bayX, y + 7, bayW, 2, '#fff0d4');
    // Timber corbel brackets beneath the cumba bay
    for (let bx = bayX; bx <= bayX + bayW - 3; bx += 7) {
      rect(bx, y + 6 + bayH, 3, 4, '#473028');
    }
    // Warm lit dusk windows across cumba & lower story
    for (let wx = bayX + 2; wx <= bayX + bayW - 7; wx += 9) {
      frame(wx, y + 11, 6, 9, '#283044');
      if (hash(wx + seed, y) > 0.25) rect(wx + 1, y + 13, 4, 5, '#ffd77a');
    }
    for (let wy = y + bayH + 14; wy < y + h - 12; wy += 16) {
      for (let wx = x + 6; wx < x + w - 9; wx += 11) {
        frame(wx, wy, 6, 9, '#283044');
        if (hash(wx, wy + seed) > 0.45) rect(wx + 1, wy + 2, 4, 5, '#ffca6b');
      }
    }
    // Pitched terracotta pantile roof with subtle ridge highlights & chimney
    const peakH = Math.max(10, round(w * 0.22));
    poly([[x - 3, y + 1], [x + (w >> 1), y - peakH], [x + w + 5, y + 1]], roofCol, ink);
    poly([[x + (w >> 1), y - peakH + 2], [x + w + 3, y], [x + (w >> 1) + 4, y]], '#de6e52');
    // Subtle roof tile ridges
    for (let ry = y - peakH + 4; ry < y; ry += 3) {
      const span = round(((ry - (y - peakH)) / peakH) * (w * 0.48));
      rect(x + (w >> 1) - span, ry, span * 2, 1, '#7a2c24');
    }
    if(seed%4===1){
      frame(x+3,y-7,w-8,9,'#774740');
      rect(x+5,y-5,w-12,3,'#cd8063');
    }
    if(seed%3===2){
      frame(x+3,y+22,w-6,5,'#623935');
      for(let i=0;i<w-16;i+=8)g.cluster(x+7+i,y+21,4,g.p.flowers,i+y);
    } else if(seed%3===0) {
      g.awning(x+3,y+5,w-6,8,seed%2?'#a63a39':'#2a6f73');
    } else {
      for(let i=8;i<w-5;i+=9)rect(x+i,y+13,1,7,sideCol);
      for(let i=0;i<3;i++)rect(x+4,y+25+i*3,w-8,1,sideCol);
    }
    // Little brick chimney
    frame(x + w - 12, y - peakH + 1, 6, 10, '#a64d3f');
  }

  // 5. Cascading Terracotta Karakoy / Beyoglu Hillside Rooftops (x=150..645, y=260..456)
  //    plus Karakoy waterfront retaining embankment along the lower edge of the Golden Horn
  function cascadingHillsideRooftops(g) {
    const { rect, frame, poly, arch } = g;

    // Warm shaded hillside slope massing descending from Galata (left) to Golden Horn (right)
    poly([
      [0, 268], [160, 256], [280, 286], [420, 326],
      [560, 378], [760, 412], [1020, 426], [1280, 434],
      [1280, 458], [0, 458]
    ], '#403445');

    // Stone Karakoy embankment terrace wall separating the Golden Horn from the lower slope
    for (let x = 540; x < 1020; x += 18) {
      const by = waterBotY(x);
      rect(x, by - 2, 18, 456 - by, '#6e5e5c');
      rect(x, by - 2, 17, 3, '#dfc8a4');
      for (let ry = by + 4; ry < 450; ry += 10) {
        rect(x + 1, ry, 15, 8, (x + ry) % 36 === 0 ? '#85736c' : '#756460');
        rect(x + 1, ry, 15, 1, '#a89687');
      }
    }

    // Back-to-front cascading tiers of Ottoman bay-window (cumba) hillside houses
    // Tier 1 (upper hillside descending right toward the inner Golden Horn)
    const tier1 = [
      [158, 266, 48, 72, '#e3ba78', '#8f6c43', '#b84435', '#d9a45b'],
      [204, 278, 52, 74, '#cf6f64', '#7d3a37', '#a3382c', '#de8676'],
      [254, 292, 46, 70, '#4d827e', '#294d4c', '#b84435', '#689e99'],
      [298, 304, 54, 72, '#e8cda0', '#947e5e', '#c7513c', '#f0dbb4'],
      [350, 318, 48, 66, '#d68c54', '#854e2e', '#a83b2e', '#e3a26b'],
      [396, 330, 50, 62, '#c7685e', '#753734', '#b54335', '#d98073'],
      [444, 344, 48, 58, '#e0b36c', '#8c693c', '#a3382c', '#ebc583'],
      [490, 358, 46, 54, '#568c87', '#2f5452', '#c24d3b', '#72a8a2']
    ];
    for (let i = 0; i < tier1.length; i++) {
      const h = tier1[i];
      cumbaHouse(g, h[0], h[1], h[2], h[3], h[4], h[5], h[6], h[7], i * 13 + 7);
    }

    // Mid-slope cypresses peeking up between Tier 1 and Tier 2 roofs
    hillCypress(g, 198, 342, 48);
    hillCypress(g, 294, 360, 44);
    hillCypress(g, 392, 378, 42);
    hillCypress(g, 486, 396, 38);
    hillCypress(g, 542, 408, 40);

    // Tier 2 (middle cascading Karakoy rooftops with larger cumba detail)
    const tier2 = [
      [152, 326, 56, 86, '#d98e55', '#824d2c', '#b54133', '#e6a56e'],
      [206, 338, 60, 84, '#467a77', '#254747', '#c44f3b', '#639994'],
      [264, 350, 54, 82, '#e8c484', '#94754a', '#a3382c', '#f2d59b'],
      [316, 360, 58, 78, '#c9685d', '#7a3733', '#b84435', '#db8072'],
      [372, 372, 54, 72, '#e6d3b3', '#8f7d64', '#c7513c', '#f2e4ca'],
      [424, 382, 56, 66, '#d99a59', '#855830', '#a6392d', '#e6b173'],
      [478, 392, 54, 60, '#bd5b4a', '#703028', '#993329', '#d4745f'],
      [530, 400, 52, 54, '#528783', '#2c504f', '#b84435', '#6ea39e'],
      [580, 408, 52, 46, '#e3ba78', '#8f6c43', '#c24d3b', '#edd095']
    ];
    for (let i = 0; i < tier2.length; i++) {
      const h = tier2[i];
      cumbaHouse(g, h[0], h[1], h[2], h[3], h[4], h[5], h[6], h[7], i * 19 + 31);
    }

    // Lower terraced rooftop eaves & Karakoy arched garden vaults stepping right toward Bazaar
    const lowerRoofs = [
      [636, 418, 54, 36, '#d98c57', '#824d2e', '#b54234', '#e6a670'],
      [692, 422, 50, 32, '#e6d1b0', '#8c7a62', '#a83b2e', '#f2e2c4'],
      [744, 424, 52, 30, '#4c807c', '#294c4a', '#c24e3a', '#689c97'],
      [798, 426, 54, 28, '#c96b5f', '#783834', '#a6392d', '#db8474'],
      [854, 426, 54, 28, '#e3ba78', '#8f6c43', '#b84435', '#f0cf92'],
      [910, 426, 62, 28, '#d69458', '#82522d', '#a83b2e', '#e3ad74']
    ];
    for (let i = 0; i < lowerRoofs.length; i++) {
      const h = lowerRoofs[i];
      cumbaHouse(g, h[0], h[1], h[2], h[3], h[4], h[5], h[6], h[7], i * 23 + 53);
    }

    // Prominent flame-shaped Mediterranean cypresses punctuating the terraced hillside
    const fgCypress = [
      [172, 444, 62], [258, 446, 56], [354, 446, 52],
      [464, 446, 50], [568, 446, 48], [668, 446, 46],
      [776, 446, 48], [890, 446, 52], [970, 446, 54]
    ];
    for (let i = 0; i < fgCypress.length; i++) {
      hillCypress(g, fgCypress[i][0], fgCypress[i][1], fgCypress[i][2]);
    }

    // Small glowing hillside terrace windows peeking along the lower stone retaining wall
    for (let x = 180; x < 960; x += 48) {
      if (hash(x, 89) > 0.4) {
        arch(x, 446, 12, 16, '#283044', '#dfc8a4');
        rect(x - 3, 436, 6, 7, '#ffcf75');
      }
    }
  }

  // 6a. North Overlook Balustrade, Catenary Poles & Upper Cobblestone Roadway (behind Galata Tower plinth)
  function istiklalNorthAndPoles(g) {
    const { rect, frame, oval, ink } = g;

    // Panoramic stone overlook balustrade along the north edge of Istiklal Avenue (y=440..456)
    rect(152, 442, 844, 14, '#7d6e66');
    rect(152, 440, 844, 3, '#f2e2c4');
    rect(152, 443, 844, 2, ink);
    for (let x = 160; x < 992; x += 26) {
      frame(x, 439, 7, 17, '#594a5e');
      rect(x + 1, 440, 5, 2, '#ffd77a');
      for (let b = x + 9; b < Math.min(990, x + 26); b += 5) {
        rect(b, 445, 1, 9, '#283044');
      }
    }

    // North travertine sidewalk strip (y=456..468)
    rect(0, 456, 998, 12, '#cbb89e');
    rect(0, 456, 998, 2, '#efe0c6');
    rect(0, 466, 998, 2, '#5c4e57');

    // Upper cobblestone Istiklal Avenue tramway roadway (y=468..493)
    rect(0, 468, 998, 26, '#695c63');
    for (let y = 469; y < 493; y += 6) {
      const off = ((y / 6) | 0) % 2 ? 6 : 0;
      for (let x = -off; x < 998; x += 12) {
        const k = hash(x, y);
        const col = k > 0.65 ? '#8a7a78' : (k > 0.30 ? '#78696c' : '#63565e');
        rect(x, y, 11, 5, col);
        rect(x, y, 10, 1, '#a6968d');
      }
    }

    // Vintage cast-iron Istiklal overhead catenary poles (x=194..944)
    const poles = [194, 384, 574, 764, 944];
    for (let i = 0; i < poles.length; i++) {
      const px = poles[i];
      frame(px - 2, 412, 5, 50, '#2c3345');
      rect(px - 1, 414, 2, 46, '#58647d');
      rect(px - 10, 420, 20, 2, ink);
      oval(px, 412, 4, 4, ink);
      oval(px, 412, 3, 3, '#ffd77a');
      rect(px - 1, 411, 2, 2, '#fff7db');
    }
  }

  // 6b. Foreground Istiklal Tramway Track Bed, Twin Steel Rails, Overhead Wire & Plaza Curb
  function istiklalRailsAndWire(g) {
    const { rect, ink } = g;

    // Lower cobblestone track bed running full-width directly in front of Galata Tower's base
    rect(0, 492, 998, 22, '#695c63');
    for (let y = 493; y < 513; y += 6) {
      const off = ((y / 6) | 0) % 2 ? 6 : 0;
      for (let x = -off; x < 998; x += 12) {
        const k = hash(x, y);
        const col = k > 0.65 ? '#8a7a78' : (k > 0.30 ? '#78696c' : '#63565e');
        rect(x, y, 11, 5, col);
        rect(x, y, 10, 1, '#a6968d');
      }
    }

    // Twin gleaming steel Istiklal tramway rails (y=495 and y=507)
    for (const ry of [495, 507]) {
      rect(0, ry - 1, 996, 4, '#241e29');
      rect(0, ry, 996, 2, '#a8b2c4');
      rect(0, ry, 996, 1, '#f2dfc0');
    }
    // Wooden sleeper ties peeking between granite setts
    for (let x = 8; x < 994; x += 20) {
      rect(x, 498, 4, 8, '#52444a');
    }

    // Raised limestone curb separating the tramway from the walkable Galata Plaza (y=514..520)
    rect(0, 513, 996, 2, ink);
    rect(0, 515, 996, 5, '#dfc8a4');
    rect(0, 515, 996, 2, '#fff0d4');
    for (let x = 0; x < 996; x += 28) {
      rect(x, 517, 1, 3, '#857366');
    }

    // Overhead catenary support wire & live pantograph contact wire (y=456)
    rect(0, 422, 994, 1, '#282230');
    rect(0, 456, 994, 2, '#1e1924');
    rect(0, 456, 994, 1, '#58637a');
    for (let x = 166; x < 990; x += 44) {
      rect(x, 423, 1, 33, '#2d2638');
    }
  }

  // 7. Far-Left Towering Hero: COLOSSAL CYLINDRICAL GALATA TOWER (x=18..178, y=58..515)
  function colossalGalataTower(g) {
    const { rect, frame, block, poly, arch, oval, ink } = g;

    // Grounding Beyoglu side-house & dark cypress tucked behind the tower's far-left flank
    block(-12, 326, 54, 168, '#b86854', '#6b3830', '#e3a884', 8);
    poly([[-14, 326], [16, 304], [46, 326]], '#9e382c', ink);
    for (let wy = 342; wy < 462; wy += 24) {
      frame(6, wy, 12, 16, '#283044');
      rect(8, wy + 2, 8, 12, wy === 390 ? '#5c6678' : '#ffd77a');
    }
    hillCypress(g, 24, 488, 68);

    // === GALATA TOWER CYLINDRICAL SHAFT (x=42..152, base y=505) ===
    const x0 = 42;
    const w = 110;
    const cx = x0 + (w >> 1); // 97

    // Main outer stone outline & 5-tone cylindrical limestone shading (sunset-lit on right!)
    rect(x0 - 2, 204, w + 4, 294, ink);
    rect(x0, 204, 14, 292, '#5c4e5e');       // Deep twilight left shadow
    rect(x0 + 14, 204, 20, 292, '#85736e');  // Cool taupe mid-shade
    rect(x0 + 34, 204, 34, 292, '#bfa890');  // Warm limestone core
    rect(x0 + 68, 204, 26, 292, '#dfc8a6');  // Sunlit travertine
    rect(x0 + 94, 204, 16, 292, '#f7dfb8');  // Blazing sunset golden rim

    // Horizontal ashlar stone masonry courses & staggered weathered block joints
    for (let y = 216; y < 490; y += 14) {
      rect(x0, y, w, 1, '#5e5059');
      rect(x0 + 34, y, 76, 1, '#8c7a6b');
      const off = ((y / 14) | 0) % 2 ? 12 : 0;
      for (let bx = x0 + 8 + off; bx < x0 + w - 6; bx += 22) {
        rect(bx, y + 1, 1, 13, bx < x0 + 34 ? '#4d404f' : '#857364');
      }
    }

    // Subtle medieval weathered stone patches for 16-bit texture
    for (let i = 0; i < 42; i++) {
      const sx = x0 + 6 + round(hash(i, 43) * (w - 16));
      const sy = 218 + round(hash(i, 79) * 246);
      rect(sx, sy, 6 + (i % 6), 3, sx > x0 + 70 ? '#f2d9b3' : '#736264');
    }

    // Four ascending tiers of deep arched medieval illuminated windows
    const winRows = [254, 316, 378, 436];
    for (let r = 0; r < winRows.length; r++) {
      const wy = winRows[r];
      // Central tall arched medieval window
      arch(cx, wy, 18, 28, '#283044', '#f5e7ce');
      rect(cx - 5, wy - 19, 10, 15, '#ffd77a');
      rect(cx - 1, wy - 19, 2, 15, '#283044');
      rect(cx - 5, wy - 12, 10, 2, '#283044');
      // Flanking narrow curved-perspective windows on left & right curves
      arch(cx - 34, wy + 2, 10, 20, '#283044', '#b5a191');
      rect(cx - 36, wy - 11, 4, 9, '#f0b865');
      arch(cx + 34, wy + 2, 10, 20, '#283044', '#fff0d4');
      rect(cx + 32, wy - 11, 4, 9, '#ffe28f');
    }

    // Battered stone base plinth & medieval arched Galata entrance portal (y=452..494)
    frame(34, 456, 126, 36, '#9c8a7c');
    rect(36, 458, 22, 32, '#695b66');
    rect(58, 458, 44, 32, '#baa48c');
    rect(102, 458, 38, 32, '#dfc8a6');
    rect(140, 458, 18, 32, '#f5dfb8');
    // Recessed arched medieval entrance glowing warm amber
    arch(cx, 490, 34, 36, '#281d2b', '#f2e2c4');
    rect(cx - 10, 466, 20, 22, '#ffcf75');
    rect(cx - 2, 466, 4, 22, '#593d32');
    // Stepped stone plinth base grounding onto the hillside tramway edge (base y=488..495)
    frame(28, 486, 138, 8, '#cbb99e');
    rect(30, 487, 134, 2, '#fff0d4');

    // === CORBELLED OBSERVATION BALCONY RING (x=30..164, y=184..216) ===
    // Stone machicolation brackets beneath the overhanging circular deck
    frame(34, 198, 126, 12, '#85736b');
    rect(36, 199, 122, 3, '#f2e2c4');
    for (let bx = 38; bx <= 152; bx += 10) {
      rect(bx, 209, 5, 7, '#4d404f');
      rect(bx + 1, 209, 3, 5, bx > 100 ? '#d9c2a3' : '#786764');
    }
    // Wrought-iron balcony railing & tiny silhouetted sunset sightseers
    rect(31, 184, 132, 3, ink);
    rect(31, 184, 132, 1, '#ffd77a');
    for (let rx = 32; rx <= 162; rx += 6) {
      rect(rx, 186, 2, 12, '#283044');
    }
    // Tiny silhouetted visitors admiring the view from Galata Balcony
    for (const vx of [54, 78, 112, 138]) {
      rect(vx, 178, 4, 10, ink);
      rect(vx + 1, 175, 2, 3, '#e8b994');
    }

    // === UPPER CYLINDRICAL ARCHED GALLERY DRUM (x=46..148, y=148..186) ===
    frame(46, 148, 102, 38, '#d9c4a6');
    rect(48, 150, 16, 34, '#6e5e69');
    rect(64, 150, 26, 34, '#bda78e');
    rect(90, 150, 38, 34, '#e3cca8');
    rect(128, 150, 18, 34, '#fae3be');
    // Seven perspective-curved glowing gallery arches wrapping around the drum
    const arches = [
      [54, 8], [66, 11], [81, 13], [97, 14], [113, 13], [128, 11], [140, 8]
    ];
    for (let i = 0; i < arches.length; i++) {
      const [ax, aw] = arches[i];
      arch(ax, 184, aw, 24, '#283044', '#fff0d4');
      rect(ax - Math.max(1, (aw >> 1) - 2), 166, Math.max(2, aw - 4), 15, '#ffe082');
    }

    // === STEEP CONICAL SLATE-GRAY LEAD SPIRE (tip y=58, flared eaves y=148) ===
    // Sweeping flared conical roof rasterized with curved cylindrical slate shading
    for (let y = 58; y <= 148; y++) {
      const t = (y - 58) / 90;
      // Subtle concave flare at the bottom eaves for iconic Galata silhouette
      const halfW = round(2 + t * 54 + t * t * 10);
      rect(cx - halfW - 1, y, halfW * 2 + 2, 1, ink);
      rect(cx - halfW, y, halfW * 2, 1, '#58637a');
      if (halfW > 4) {
        // Cool deep twilight slate on left
        rect(cx - halfW, y, round(halfW * 0.45), 1, '#373e52');
        // Warm rose-lit slate on right
        rect(cx + round(halfW * 0.25), y, round(halfW * 0.55), 1, '#858fa6');
        // Blazing sunset rim highlight on far right edge
        rect(cx + halfW - Math.max(2, round(halfW * 0.16)), y, Math.max(2, round(halfW * 0.16)), 1, '#d9a47c');
      }
    }
    // Conical lead seam ribs radiating from spire apex (97, 58)
    for (const dx of [-36, -16, 16, 36]) {
      g.line(cx, 62, cx + dx, 147, '#2d3345');
    }
    // Twin glowing conical roof dormers
    for (const dx of [75, 119]) {
      frame(dx - 5, 118, 10, 15, '#3d4659');
      rect(dx - 3, 121, 6, 10, '#ffe082');
      poly([[dx - 7, 118], [dx, 110], [dx + 7, 118]], '#58637a', ink);
    }
    // Gleaming golden Ottoman spire alem finial (y=40..58)
    rect(cx - 1, 40, 2, 19, '#ffd77a');
    oval(cx, 53, 4, 3, '#e8b948');
    oval(cx, 47, 3, 2, '#ffd77a');
    oval(cx, 42, 3, 3, '#fff3d1');
    oval(cx + 1, 41, 2, 2, '#382047');
  }

  // 8. Foreground Galata Cobblestone Plaza & Diagonal Travertine Terrace (NO circular medallion!)
  function galataCobblestonePlaza(g) {
    const { rect, poly, oval, cluster, p, ink } = g;

    // Warm interlocking granite & travertine cobblestones across y=518..720
    rect(0, 518, 1280, 202, p.paving);
    for (let y = 519, row = 0; y < 720; row++) {
      const h = 9 + Math.floor(row * 0.52);
      const w = h * 2;
      const off = (row & 1) ? h : 0;
      for (let x = -w + off; x < 1280; x += w) {
        const k = hash(x, y + 13);
        rect(x, y, w, h, p.grout);
        rect(x + 1, y + 1, w - 1, h - 1, k > 0.66 ? p.tile : (k > 0.28 ? p.paving : '#b8a38a'));
        rect(x + 1, y + 1, w - 2, 1, '#ebe0cc');
        if (k > 0.55) rect(x + 3, y + 3, Math.floor(k * 7), 1, '#f2e5cf');
      }
      y += h;
    }

    // Sweeping Diagonal Sunlit Travertine Walkway connecting Galata Tower (left) to Grand Bazaar (right)
    // Border strip in Ottoman turquoise & terracotta stone runner (straight/diagonal — NOT circular!)
    poly([
      [54, 520], [198, 520], [1168, 608], [1238, 654], [992, 676], [28, 574]
    ], '#857366');
    poly([
      [62, 520], [190, 520], [1156, 610], [1222, 650], [996, 670], [36, 568]
    ], '#dfd0b8');
    // Crisp terracotta & Iznik-teal mosaic trim stripes bordering the diagonal walkway
    g.line(62, 520, 36, 568, '#2a6f73', 2);
    g.line(190, 520, 1156, 610, '#2a6f73', 3);
    g.line(190, 523, 1156, 613, '#c23b34', 2);
    g.line(36, 568, 996, 670, '#c23b34', 2);
    g.line(36, 571, 996, 673, '#2a6f73', 3);

    // Subtle limestone flagstone joints inside the diagonal walkway
    for (let i = 0; i < 24; i++) {
      const t = i / 23;
      const sx = round(50 + t * 1060);
      const sy = round(544 + t * 92);
      g.line(sx, sy - 22, sx + 22, sy + 24, '#b5a28c', 1);
    }

    // Stepped warm stone terrace edge along the bottom foreground (y=698..720)
    rect(0, 696, 1280, 3, '#594a5e');
    rect(0, 699, 1280, 2, '#fff0d4');
    for (let y = 701; y < 720; y += 10) {
      const off = ((y / 10) | 0) % 2 ? 14 : 0;
      for (let x = -off; x < 1280; x += 28) {
        const k = hash(x, y + 5);
        rect(x, y, 27, 9, k > 0.5 ? '#c4b197' : '#b09d85');
        rect(x, y, 26, 1, '#ebe0cc');
      }
    }

    // Foreground Turkish tulip flowerbeds & curled sleeping street cat along warm bottom stones
    for (const fx of [22, 344, 654, 988, 1258]) {
      for (let j = -2; j <= 2; j++) {
        cluster(fx + j * 10, 714 + (j & 1) * 2, 9, p.leaves, fx + j);
        cluster(fx + j * 8, 715, 5, p.flowers, fx + j + 3);
      }
    }
    // Cozy calico street cat curled asleep on the warm lower Galata step
    oval(412, 700, 6, 3, ink);
    oval(412, 700, 5, 2, '#f0e6d8');
    rect(410, 699, 3, 2, '#d97b38');
    rect(414, 700, 2, 1, '#282430');
    rect(408, 696, 2, 2, '#f0e6d8');
    rect(413, 696, 2, 2, '#d97b38');
  }

  // 9. Right-Side Grand Bazaar Ornate Archway (x=990..1280, y=420..595)
  function grandBazaarArchway(g) {
    const { rect, frame, block, arch, oval, sign, shadow, ink } = g;

    // Ground cast shadow onto the Bazaar forecourt cobblestones
    shadow(1138, 598, 148, 12);

    // Three lead-gray Ottoman Bazaar roof domes crowning the ornate archway
    dome(g, 1044, 430, 32, 24, '#5e6b82', '#95a5bd', '#3c4557', '#ffd77a');
    dome(g, 1136, 426, 42, 32, '#5e6b82', '#95a5bd', '#3c4557', '#ffd77a');
    dome(g, 1230, 430, 32, 24, '#5e6b82', '#95a5bd', '#3c4557', '#ffd77a');

    // Main monumental stone-and-brick banded Grand Bazaar gateway wall (x=990..1280, y=430..595)
    block(990, 430, 294, 165, '#dfc8a4', '#7a6558', '#f5e7ce', 12);
    // Scalloped stone crenellations along roof parapet
    for (let x = 994; x < 1278; x += 14) {
      frame(x, 424, 10, 8, '#ebe0cc');
      rect(x + 2, 425, 6, 2, '#fff3d1');
    }
    // Historic alternating Ottoman terracotta brick & cream limestone courses
    for (let y = 440; y < 588; y += 12) {
      rect(992, y, 286, 4, '#b54d3e');
      rect(992, y + 4, 286, 1, '#85342b');
    }

    // Ornate turquoise & cobalt Iznik floral tile panel framing the archway spandrels
    frame(1004, 466, 264, 127, '#e8d8be');
    rect(1008, 470, 256, 36, '#1f5b61');
    for (let tx = 1014; tx < 1258; tx += 16) {
      rect(tx, 474, 10, 28, '#2d7d82');
      oval(tx + 5, 488, 4, 4, '#f5e8cc');
      oval(tx + 5, 488, 2, 2, '#c23b34');
      rect(tx + 4, 487, 2, 2, '#ffd77a');
    }

    // === GRAND CENTRAL POINTED PORTAL ARCH (cx=1136, base=595, w=122, h=110) ===
    arch(1136, 595, 124, 110, '#241826', '#f5e7ce');
    // Warm golden vaulted Bazaar interior recess
    rect(1082, 514, 108, 79, '#4a2630');
    rect(1088, 520, 96, 73, '#73383b');
    rect(1096, 536, 80, 57, '#d98a47');
    rect(1106, 548, 60, 45, '#ffcf75');
    // Conical spice piles & draped Anatolian carpets inside the Bazaar entrance
    const spices = [
      [1094, '#e8b938'], [1108, '#c23b34'], [1162, '#d96e38'], [1176, '#5c9442']
    ];
    for (let i = 0; i < spices.length; i++) {
      const [sx, col] = spices[i];
      g.poly([[sx - 8, 592], [sx, 576], [sx + 8, 592]], col, ink);
    }
    // Seven hanging glowing colorful Ottoman mosaic glass lamps across the Grand Bazaar arch
    const archLamps = [
      [1092, 518, '#ffd77a'], [1106, 510, '#52c7bd'], [1121, 504, '#e85d52'],
      [1136, 500, '#ffd77a'], [1151, 504, '#c97ae8'], [1166, 510, '#52c7bd'],
      [1180, 518, '#f2a54a']
    ];
    for (let i = 0; i < archLamps.length; i++) {
      const [lx, ly, col] = archLamps[i];
      rect(lx, 494, 1, ly - 494, ink);
      oval(lx, ly + 4, 5, 6, ink);
      oval(lx, ly + 4, 4, 5, col);
      rect(lx - 1, ly + 3, 2, 2, '#fff8de');
    }

    // === FLANKING IZNIK-TILED SIDE NICHES WITH HANGING NAZAR CHARMS & LANTERNS ===
    for (const sx of [1034, 1238]) {
      arch(sx, 592, 46, 76, '#1f4e54', '#f5e7ce');
      rect(sx - 14, 534, 28, 54, '#2a6f73');
      // Hanging mosaic lantern in each side niche
      rect(sx, 524, 1, 12, ink);
      oval(sx, 540, 4, 5, ink);
      oval(sx, 540, 3, 4, '#ffd77a');
      rect(sx - 1, 539, 2, 2, '#fff8de');
      // Hanging cobalt-blue Nazar evil-eye charms
      for (const nx of [sx - 10, sx + 10]) {
        rect(nx, 532, 1, 22, ink);
        oval(nx, 544, 3, 3, '#1d56c4');
        rect(nx - 1, 543, 2, 2, '#f5f2ea');
        rect(nx, 544, 1, 1, '#12203d');
        oval(nx, 554, 3, 3, '#1d56c4');
        rect(nx - 1, 553, 2, 2, '#f5f2ea');
        rect(nx, 554, 1, 1, '#12203d');
      }
      // Small arched carpet display below
      frame(sx - 10, 566, 20, 22, '#c23b34');
      rect(sx - 4, 572, 8, 8, '#ffd77a');
    }

    // Crisp Ottoman painted tile signage: GRAND BAZAAR & BAZAAR
    sign(1136, 444, 'GRAND BAZAAR', '#7a1f24', '#ffd77a', 2);
    sign(1136, 474, 'BAZAAR', '#1b4a4f', '#fff3d1', 1);

    // Warm stone entry step threshold into the walkable Bazaar Forecourt (y=593..599)
    frame(1070, 592, 132, 7, '#dfc8a4');
    rect(1072, 593, 128, 2, '#fff3d1');
  }

  function marketPassage(g) {
    const {ctx,frame,line,rect,shadow,ink,arch,sign}=g,c=PC.Worlds.istanbul.config;
    // Consecutive projecting vaults support the climb to the tower.
    for(let i=0;i<12;i++) {
      const x=180+i*29, y=370+round(i*6.6);
      if(i<11) {
        g.block(x-6,y,33,448-y,'#8d5d4c','#683e39','#eea670',4);
        arch(x+11,444,26,Math.min(38,440-y),'#3a2533','#cf8e54');
        if(i<7) {
          frame(x+1,429,18,13,'#f3b950');
          for(let u=0;u<5;u++)rect(x+3+u*3,430,1,11,'#9b4b2c');
          g.awning(x-1,420,25,10,i%2?'#c44437':'#237b77');
        }
      }
    }
    for(let i=0;i<11;i++){
      const x=569+i*26,y=394-round(i*7.9);
      rect(x-2,y+9,6,15,'#343246');
      frame(x+3,y+8,18,9,'#56323a');
      rect(x+6,y+10,11,3,'#ffc169');
    }
    PC.Craft.path(ctx,c.crossing,21,'slate');
    PC.Craft.path(ctx,c.ascent.slice(1),30,'steps');
    for(let i=0;i<10;i++){
      const x=585+i*26,y=390-round(i*7.9);
      line(x-14,y+10,x+14,y+1,'#ffdf95');
      rect(x,y-16,2,11,'#412d33');
      frame(x-2,y-19,6,6,'#f8bb58');
      if(i%2===1)line(x,y+5,x+13,y-15,'#392d47');
    }
    // The crossover passes above the overhead wire. Mask the tram between the rails.
    PC.Craft.path(ctx,[[535,533],[535,455]],34,'steps');
    for(const x of [516,551]){
      frame(x,451,5,84,'#8c6450');
      rect(x+1,452,1,81,'#ffd88f');
      for(let y=451;y<534;y+=16){
        frame(x-1,y-2,7,6,'#543541');
        rect(x,y-1,5,2,'#ffc578');
      }
    }
    for(const [x,y] of [[175,358],[276,380],[365,401],[449,422],[566,448]])PC.Craft.lamp(ctx,x,y,30);
    for(const x of [203,345,424,483,609,715,887])PC.Craft.tree(ctx,x,449,37+x%23,'green');
    // Attendants at the two kilim dealers stand in the shade of long eaves.
    for(const [x,col] of [[967,'#b94735'],[1185,'#20746f']]){
      shadow(x+52,596,57,8);
      for(const v of [x+4,x+89])frame(v-2,550,5,47,'#723d2c');
      frame(x+10,556,75,37,'#583330');
      for(let i=0;i<6;i++){
        const X=x+12+i*12;
        frame(X,560,11,30,i%2?'#204970':col);
        for(let j=0;j<4;j++) {
          g.oval(X+5,565+j*6,4,2,'#e29745');
          rect(X+4,564+j*6,3,3,'#ffed99');
        }
      }
      g.awning(x,538,97,21,col);
    }
    for(let k=0;k<16;k++){
      const x=120+k*57, y=550+round(.096*(x-120));
      for(let j=0;j<4;j++){
        const X=x+j*14;
        line(X-8,y-18+j,X+6,y-17+j,'#f4e3c9');
        line(X,y+22+j,X+14,y+23+j,'#bfae95');
        for(const off of [-17,20]){
          g.oval(X,y+off+j,3,2,'#a66346');
          rect(X-1,y+off+j-1,3,3,j%2?'#2f7273':'#e6ab59');
        }
      }
    }
  }

  PC.SceneComposer.defineBackdrop('istanbul', (composer, cfg) => {
    const draw = ctx => PC.StreetKit.painter(ctx, cfg.palette);
    composer.pass(1, 'Golden-rose Ottoman sunset sky, Sultanahmet peninsula, Hagia Sophia, Blue Mosque, diagonal Golden Horn and Galata Bridge', ctx => {
      const g = draw(ctx);
      sunsetSky(g);
      sultanahmetPeninsula(g);
      diagonalGoldenHorn(g);
      diagonalGalataBridge(g);
    });
    composer.pass(2, 'Cascading terracotta Karakoy/Beyoglu cumba rooftops, cypresses, colossal Galata Tower and cobblestone Istiklal tramway', ctx => {
      const g = draw(ctx);
      cascadingHillsideRooftops(g);
      istiklalNorthAndPoles(g);
      colossalGalataTower(g);
      istiklalRailsAndWire(g);
    });
    composer.pass(3, 'Galata cobblestone plaza, diagonal travertine terrace, Grand Bazaar ornate archway and foreground details', ctx => {
      const g = draw(ctx);
      galataCobblestonePlaza(g);
      grandBazaarArchway(g);
      marketPassage(g);
    });
  });
})(window);
