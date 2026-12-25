/* Cairo desert-sunset panorama: Golden Sahara Giza Plateau (Great Pyramids of
   Menkaure, Khafre & Khufu, weathered Valley Temple ruins & monumental Great Sphinx),
   Cairo Tower & narrow upper-right Nile Oasis valley bend, dramatic Mokattam Cliff
   Saladin Citadel & Mosque of Muhammad Ali, rolling Sahara sand dunes with oasis
   palm groves & camel caravan trail, stepped Giza Overlook Terrace, asymmetrical
   Khan el-Khalili Sandstone Souk Courtyard, and far-right Khan el-Khalili Gate &
   El Fishawi Mashrabiya Bazaar Buildings. */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const hash = PC.MathUtils.hash2D;
  const round = Math.round;

  function sky(g) {
    const { ctx, rect, cloud, oval, poly } = g;
    // 10 dramatic Egyptian desert sunset bands (y=0..220): violet-indigo zenith to blazing saffron-gold
    const bands = [
      '#1e1438', '#331e4a', '#522752', '#78344e', '#a34340',
      '#cc5c36', '#e67e39', '#f5a147', '#fcc562', '#ffe291'
    ];
    for (let i = 0; i < bands.length; i++) {
      rect(0, i * 22, 1280, 23, bands[i]);
      if (i > 0) PC.DrawUtils.drawDitherSeam(ctx, 0, i * 22 - 4, 1280, 4, bands[i], 0.56);
    }
    // Extend warm blazing saffron-gold horizon fill all the way down to y=410 so ZERO black gap ever appears
    rect(0, 216, 1280, 194, '#ffe291');

    // Colossal golden desert sun setting right between the Great Pyramids (Khafre & Khufu)
    PC.SkyWaterKit.drawCelestialGlow(ctx, 352, 196, [
      { rx: 210, ry: 120, col: '#ff9e42', alpha: 0.16 },
      { rx: 146, ry: 88, col: '#ffc25c', alpha: 0.24 },
      { rx: 92, ry: 66, col: '#ffe085', alpha: 0.36 },
      { rx: 58, ry: 52, col: '#fff2ba', alpha: 0.56 }
    ]);
    oval(352, 196, 46, 44, '#ffe694');
    oval(352, 195, 36, 34, '#fff6cc');

    // Twilight desert stars sparkling in the upper indigo zenith
    for (let i = 0; i < 36; i++) {
      const sx = round(hash(i, 13) * 1260) + 10;
      const sy = round(hash(i, 31) * 72) + 5;
      rect(sx, sy, (i % 4 === 0) ? 2 : 1, 1, (i % 3 === 0) ? '#ffe8b8' : '#fff5e0');
    }

    // Warm sunset desert clouds rim-lit in apricot & saffron gold
    const desertCloud = ['#6e3852', '#cc6747', '#ffd07d'];
    const placements = [
      [78, 56, 72], [326, 68, 92], [534, 48, 70], [728, 62, 84],
      [948, 52, 78], [1168, 72, 84]
    ];
    for (let i = 0; i < placements.length; i++) {
      cloud(placements[i][0], placements[i][1], placements[i][2], desertCloud, placements[i][0]);
    }

    // Distant hazy golden Sahara horizon plateau behind the monuments
    poly([
      [0, 326], [112, 312], [268, 320], [440, 308], [620, 318],
      [758, 324], [890, 310], [1036, 294], [1280, 286],
      [1280, 412], [0, 412]
    ], '#d99e57');
  }

  function nileOasisBend(g) {
    const { ctx, rect, poly, oval } = g;
    // Narrow diagonal upper-right Nile Oasis valley bend (x=710..1040, y=355..420)
    // Lush emerald oasis riverbank framing the diagonal valley ribbon
    poly([
      [702, 358], [768, 348], [860, 354], [958, 368], [1042, 396],
      [1042, 424], [932, 424], [818, 404], [704, 382]
    ], '#305e3a');
    poly([
      [718, 356], [802, 352], [906, 366], [1034, 400],
      [1028, 416], [898, 392], [786, 376], [712, 368]
    ], '#4d824b');

    // Shimmering turquoise-lapis diagonal crescent Nile ribbon
    poly([
      [726, 360], [814, 364], [916, 380], [1032, 410],
      [1014, 420], [896, 398], [790, 382], [714, 370]
    ], '#1f5970');
    poly([
      [738, 363], [820, 369], [916, 385], [1018, 412],
      [1004, 418], [898, 395], [798, 379], [728, 369]
    ], '#2d7a91');
    poly([
      [756, 367], [834, 375], [918, 390], [998, 412],
      [986, 414], [902, 393], [816, 379], [748, 370]
    ], '#4ba5b5');

    // Warm sunset amber & pale turquoise shimmer streaks tucked inside the diagonal bend
    for (let i = 0; i < 65; i++) {
      const u = hash(i, 61);
      const rx = round(734 + u * 270);
      const midY = 365 + u * 46;
      const ry = round(midY + (hash(i, 29) - 0.5) * 10);
      ctx.globalAlpha = 0.52;
      rect(rx, ry, 5 + (i % 9), 1, (i % 3 === 0) ? '#ffe8b8' : ((i % 2 === 0) ? '#8ad6e0' : '#ffbe66'));
    }
    ctx.globalAlpha = 1;

    // Tiny emerald riverside palm tufts along the northern valley shore
    for (let x = 724; x <= 964; x += 26) {
      const y = round(354 + (x - 724) * 0.14);
      oval(x, y, 10, 5, '#1e422b');
      oval(x - 1, y - 1, 7, 3, '#3b7344');
      oval(x - 2, y - 2, 4, 2, '#6aa35d');
    }
  }

  function rollingSaharaDunes(g) {
    const { ctx, rect, poly } = g;
    // Sweeping curved golden Sahara sand dunes replacing the old horizontal river (y=390..504)
    // Wave 1: Far sunlit saffron-gold dune ridge sweeping from the Giza plateau toward the oasis
    poly([
      [0, 396], [94, 386], [218, 398], [358, 392], [504, 404],
      [646, 394], [768, 408], [898, 418], [1024, 416], [1280, 420],
      [1280, 504], [0, 504]
    ], '#e6b263');
    // Shadowed leeward trough behind first dune crest
    poly([
      [0, 416], [140, 406], [292, 418], [462, 408], [634, 416],
      [796, 426], [964, 424], [1280, 434], [1280, 504], [0, 504]
    ], '#c98c44');

    // Wave 2: Broad golden caravan dune crest sweeping across midground (y=424..468)
    poly([
      [0, 434], [86, 424], [196, 436], [322, 428], [456, 438],
      [588, 426], [718, 436], [858, 444], [998, 438], [1280, 448],
      [1280, 504], [0, 504]
    ], '#e3ac5b');
    // Bright sunlit top edge highlight along the sweeping caravan ridge
    for (let x = 0; x < 980; x += 6) {
      const crestY = round(434 + Math.sin(x * 0.011) * 6 + (x > 650 ? (x - 650) * 0.03 : 0));
      rect(x, crestY, 7, 3, '#f7d58b');
      rect(x, crestY + 3, 7, 2, '#ecc172');
    }

    // Beaten pale-sand camel caravan trail winding along the golden ridge (x=0..760)
    for (let x = 0; x < 760; x += 5) {
      const trailY = round(441 + Math.sin(x * 0.011) * 6);
      rect(x, trailY, 6, 4, '#f2cf88');
      if (x % 15 === 0) rect(x + 1, trailY + 2, 3, 1, '#b5773a');
    }

    // Wave 3: Closer warm sunset-ochre sand slope hugging the terrace & courtyard walls (y=452..504)
    poly([
      [0, 464], [128, 454], [280, 466], [428, 456], [568, 464],
      [726, 454], [880, 462], [1032, 458], [1280, 466],
      [1280, 504], [0, 504]
    ], '#bd7c3e');
    poly([
      [0, 478], [186, 470], [386, 478], [588, 472], [790, 476],
      [982, 472], [1280, 480], [1280, 504], [0, 504]
    ], '#965c33');

    // Crisp wind-rippled Sahara sand striations across the midground dunes
    for (let i = 0; i < 260; i++) {
      const x = round(hash(i, 43) * 1240);
      const y = 404 + round(hash(i, 79) * 78);
      const w = 8 + (i % 18);
      ctx.globalAlpha = (i % 2 === 0) ? 0.34 : 0.24;
      rect(x, y, w, 1, (i % 3 === 0) ? '#ffe39c' : '#854e29');
    }
    ctx.globalAlpha = 1;
  }

  function drawWovenStreetRug(g, x, y, w, h, primary, border, motif) {
    const { rect, frame, poly, ink } = g;
    // Flat handwoven Egyptian bazaar kilim laid directly on the courtyard flagstones
    frame(x, y, w, h, border, '#4f3222');
    rect(x + 3, y + 3, w - 6, h - 6, primary);
    rect(x + 5, y + 5, w - 10, 2, '#f5c768');
    rect(x + 5, y + h - 7, w - 10, 2, '#f5c768');
    // Repeating woven geometric diamond medallions along rug center
    const step = 22;
    const cy = y + (h >> 1);
    for (let rx = x + 16; rx <= x + w - 16; rx += step) {
      poly([[rx, cy - 6], [rx + 8, cy], [rx, cy + 6], [rx - 8, cy]], motif, ink);
      poly([[rx, cy - 3], [rx + 4, cy], [rx, cy + 3], [rx - 4, cy]], '#ffd275');
    }
    // White cotton fringes along left & right edges
    for (let fy = y + 2; fy < y + h - 2; fy += 3) {
      rect(x - 3, fy, 3, 1, '#f2e8d5');
      rect(x + w, fy, 3, 1, '#f2e8d5');
    }
  }

  function steppedBazaarStage(g) {
    const { ctx, rect, poly } = g;
    // 1. Left Sandstone Desert Overlook & Ancient Obelisk Terrace (x=0..456, y=492..720)
    rect(0, 492, 460, 228, '#cfa775');
    for (let y = 496, row = 0; y < 720; row++) {
      const h = 11 + Math.floor(row * 0.55);
      const w = h * 2;
      for (let x = -w + ((row & 1) ? h : 0); x < 458; x += w) {
        const k = hash(x, y + 11);
        rect(x, y, w, h, '#876242');
        rect(x + 1, y + 1, w - 1, h - 1, k > 0.62 ? '#e8caa0' : (k > 0.28 ? '#d6b081' : '#c79e6e'));
        rect(x + 1, y + 1, w - 2, 1, '#f5deb3');
      }
      y += h;
    }
    // Carved sandstone desert overlook northern coping border
    rect(0, 494, 456, 8, '#b88d5e');
    rect(0, 494, 456, 2, '#f7e1b5');
    for (let x = 0; x < 456; x += 26) rect(x, 496, 24, 4, '#dfc08e');

    // 2. Central Bustling Asymmetrical Souk Courtyard & Lower Alley (x=462..1280, y=480..720)
    rect(460, 480, 820, 240, '#bf8d5e');
    for (let y = 482, row = 0; y < 720; row++) {
      const h = 10 + Math.floor(row * 0.52);
      const w = h * 2;
      for (let x = 456 + ((row & 1) ? h : 0) - w; x < 1280; x += w) {
        const k = hash(x, y + 29);
        const col = k > 0.72 ? '#d9b080' : (k > 0.42 ? '#c49162' : '#b3754a');
        rect(x, y, w, h, '#6e4a32');
        rect(x + 1, y + 1, w - 1, h - 1, col);
        rect(x + 1, y + 1, w - 2, 1, '#e8c496');
      }
      y += h;
    }

    // Terracotta-and-sandstone inlaid courtyard promenade runner connecting steps -> fountain -> souk alley
    rect(472, 608, 796, 2, '#5e4030');
    for (let y = 610; y < 642; y += 8) {
      const off = ((y / 8) | 0) % 2 ? 12 : 0;
      for (let x = 472 - off; x < 1268; x += 24) {
        const k = hash(x, y);
        rect(x, y, 23, 7, k > 0.55 ? '#c77a4a' : '#d6a470');
        rect(x, y, 22, 1, '#f0d2a3');
      }
    }
    rect(472, 642, 796, 2, '#f2dbb1');
    rect(472, 644, 796, 2, '#5e4030');

    // Warm octagonal sandstone paving apron beneath the right-center courtyard fountain (cx=710, cy=576)
    poly([
      [662, 598], [758, 598], [774, 578], [758, 554],
      [662, 554], [646, 578]
    ], '#8c6543');
    poly([
      [666, 595], [754, 595], [768, 578], [754, 557],
      [666, 557], [652, 578]
    ], '#e6c89a');

    // 3. Wide Stepped Sandstone Flagstones descending from Giza Overlook (x=444..472) into Souk Courtyard
    for (let s = 0; s < 3; s++) {
      const sx = 444 + s * 9;
      rect(sx, 494, 7, 226, s === 0 ? '#e6c696' : (s === 1 ? '#d4ad7d' : '#c29868'));
      rect(sx, 494, 2, 226, '#fff0cf');
      rect(sx + 7, 494, 2, 226, '#5e4030');
      for (let sy = 504; sy < 716; sy += 24) {
        rect(sx, sy, 8, 1, '#8c6543');
      }
    }

    // 4. Two colorful asymmetrical handwoven Egyptian street rugs (NO circular central medallion!)
    drawWovenStreetRug(g, 520, 648, 98, 28, '#b8322a', '#214569', '#246b75');
    drawWovenStreetRug(g, 834, 656, 84, 26, '#235e6e', '#a83428', '#d99e32');

    // 5. Warm lantern light pools spilling onto the terracotta Khan el-Khalili souk alley flags
    ctx.globalAlpha = 0.22;
    poly([[1006, 600], [1102, 600], [1132, 656], [978, 656]], '#ffd275');
    poly([[1160, 600], [1252, 600], [1274, 656], [1138, 656]], '#ffbe55');
    ctx.globalAlpha = 1;

    // 6. Windblown golden Sahara sand drifts & warm sandstone pebbles across the overlook & courtyard
    for (let i = 0; i < 140; i++) {
      const px = round(hash(i, 37) * 1264) + 8;
      const py = 500 + round(hash(i, 53) * 208);
      rect(px, py, (i % 4 === 0) ? 3 : 2, 1, (i % 3 === 0) ? '#ffe8b8' : '#dfc08e');
    }
  }

  function drawPyramid(g, cx, baseY, halfW, height, hasSmoothCap) {
    const { poly, line, rect, ink } = g;
    const apexY = baseY - height;
    const ridgeX = cx + round(halfW * 0.16);
    // Sunlit blazing golden-ochre western face (left)
    poly([[cx - halfW, baseY], [cx, apexY], [ridgeX, baseY]], '#e3a752', ink);
    // Deep burnt-umber & twilight-violet shaded eastern face (right)
    poly([[ridgeX, baseY], [cx, apexY], [cx + halfW, baseY]], '#754136', ink);

    // Warm sunlit western rim glow along left slope
    line(cx - halfW + 1, baseY, cx, apexY + 1, '#ffd985', 2);

    // Rich horizontal stepped limestone masonry courses across both pyramid faces
    for (let y = apexY + 10; y < baseY - 2; y += 7) {
      const frac = (y - apexY) / height;
      const lx = round(cx - halfW * frac);
      const mx = round(cx + (ridgeX - cx) * frac);
      const rx = round(cx + halfW * frac);
      if (!hasSmoothCap || frac > 0.27) {
        line(lx + 2, y, mx - 1, y, '#c48339');
        line(lx + 3, y + 1, mx - 1, y + 1, '#f7ca78');
        line(mx + 1, y, rx - 1, y, '#592e28');
        for (let u=lx+3; u<rx-9; u+=10) {
          const lit = u<mx;
          const col = PC.Craft.shade(lit?'#e4a658':'#78433a',hash(y,u)*35-19);
          rect(u,y+2,9,5,col);
          rect(u+2,y+3,1+round(hash(u,y)*4),1,lit?'#f3c26d':'#8f5443');
        }
        // Occasional weathered limestone block joints
        for (let bx = lx + 12; bx < mx - 6; bx += 22) {
          if (hash(bx, y) > 0.55) rect(bx, y, 2, 5, '#b87633');
        }
      }
    }

    // Iconic smooth pale-alabaster limestone casing cap crowning Khafre's peak
    if (hasSmoothCap) {
      const capY = apexY + round(height * 0.27);
      const capLx = round(cx - halfW * 0.27);
      const capMx = round(cx + (ridgeX - cx) * 0.27);
      const capRx = round(cx + halfW * 0.27);
      poly([[capLx, capY], [cx, apexY], [capMx, capY]], '#faecc8', ink);
      poly([[capMx, capY], [cx, apexY], [capRx, capY]], '#b58867', ink);
      line(capLx + 1, capY, cx, apexY + 1, '#fff8e3', 2);
      // Jagged eroded edge where original smooth casing meets stepped courses
      for (let x = capLx + 2; x < capRx - 2; x += 6) {
        rect(x, capY, 4, 2 + (x % 3), '#592e28');
      }
    }
  }

  function gizaPyramidsAndSphinx(g) {
    const { rect, frame, poly, line, sign, ink } = g;
    // 1. Great Pyramid of Khufu (monumental center-left peak at y=114, drawn behind Khafre's shoulder)
    drawPyramid(g, 482, 398, 190, 284, false);
    // 2. Soaring Pyramid of Khafre (iconic white limestone casing cap peak at y=96!)
    drawPyramid(g, 226, 390, 176, 294, true);
    // 3. Pyramid of Menkaure (far-left pyramid peak at y=236)
    drawPyramid(g, 52, 380, 92, 144, false);

    // Sunlit Giza limestone bedrock shelf & desert basin (x=0..742, y=358..418)
    poly([
      [0, 366], [96, 358], [238, 366], [392, 360], [568, 372], [728, 382],
      [742, 416], [0, 416]
    ], '#d49a55');
    poly([
      [0, 386], [156, 378], [326, 386], [516, 382], [696, 396],
      [738, 418], [0, 418]
    ], '#b87c42');

    // Weathered Ancient Giza Valley Temple Ruins & sandstone colonnade (x=136..312, y=362..410)
    // Stepped temple sanctuary platform
    frame(142, 392, 162, 16, '#b8854e');
    rect(144, 394, 158, 3, '#ecc486');
    // Broken sandstone lintel & weathered temple pillars
    for (const px of [152, 178, 204, 242, 268]) {
      const ph = (px === 204 || px === 268) ? 20 : 28;
      frame(px, 394 - ph, 11, ph, '#d9a968');
      rect(px + 2, 396 - ph, 4, ph - 3, '#f5d495');
      rect(px + 7, 396 - ph, 3, ph - 3, '#8f5d38');
    }
    frame(148, 362, 46, 7, '#dfc08e');
    rect(150, 363, 42, 2, '#faecc8');
    // Small ruined subsidiary pyramidion shrine on right edge of ruins
    poly([[282, 404], [298, 376], [314, 404]], '#c99050', ink);
    poly([[298, 404], [298, 376], [314, 404]], '#7d4a34');

    // Monumental Great Sphinx crouching prominently in the center-midground basin (x=340..570, y=310..425)
    // Shadow anchor beneath the Sphinx & paws
    rect(344, 416, 224, 5, '#6e3f28');

    // Muscular sculpted lion haunches & layered limestone body (x=346..482, y=354..418)
    poly([
      [346, 416], [352, 380], [374, 362], [434, 356], [482, 364], [486, 416]
    ], '#d99f58', ink);
    // Sunlit golden upper back & shoulder contour
    poly([
      [356, 384], [376, 364], [434, 358], [474, 368], [462, 386], [362, 388]
    ], '#f5cb82');
    // Horizontal eroded limestone bedrock strata lines along lion flank
    for (let sy = 374; sy <= 410; sy += 6) {
      line(354, sy, 480, sy, (sy % 12 === 2) ? '#b87d40' : '#8f5834');
    }
    // Shaded haunch contour & curled carved lion tail
    poly([[348, 414], [352, 390], [378, 392], [386, 414]], '#b87d40');
    line(356, 404, 374, 398, '#f5cb82', 2);

    // Monumental outstretched front limestone paws stretching eastward (x=466..568, y=392..422)
    // Far left paw behind
    poly([[482, 408], [554, 404], [562, 416], [482, 418]], '#b87d40', ink);
    // Near sunlit right paw foreground
    poly([[466, 398], [558, 396], [568, 410], [564, 421], [466, 421]], '#e3b068', ink);
    rect(474, 399, 84, 4, '#fae0a5');
    rect(472, 411, 90, 8, '#c28848');
    // Sculpted lion toe ridges at front of paw
    for (const tx of [548, 554, 560]) rect(tx, 411, 2, 9, '#7d4a34');

    // Ancient Rose-Granite Dream Stele nestled between the Sphinx's front paws
    frame(502, 382, 18, 28, '#965c4a');
    rect(504, 384, 14, 24, '#b87761');
    for (let hy = 388; hy <= 402; hy += 4) rect(506, hy, 10, 1, '#f2cf88');

    // Carved chest & flaring royal Pharaonic Nemes headdress (x=428..504, y=310..380)
    poly([
      [428, 376], [442, 326], [456, 310], [486, 312], [502, 336], [504, 378]
    ], '#d99f58', ink);
    // Sunlit left flare of Nemes headdress
    poly([
      [432, 374], [444, 328], [458, 312], [472, 314], [466, 374]
    ], '#f5cb82');
    // Crisp royal Nemes horizontal headdress stripes
    for (let sy = 318; sy <= 370; sy += 6) {
      line(438, sy, 496, sy, '#8f5632');
      line(440, sy + 2, 470, sy + 2, '#fce1a6');
    }
    // Royal Cobra Uraeus brow emblem
    rect(478, 312, 4, 8, '#f5c768');
    rect(479, 311, 2, 3, '#c93832');

    // Calm monumental Pharaoh face profile gazing eastward (x=462..494, y=322..358)
    poly([[462, 324], [488, 322], [494, 336], [490, 356], [466, 358]], '#e8b974', ink);
    rect(468, 325, 18, 28, '#f5cb82');
    rect(482, 326, 8, 16, '#fae0a5'); // sunlit cheek & brow
    rect(478, 332, 4, 3, '#4f2c22');  // carved pharaonic eye
    rect(486, 336, 5, 5, '#c28848');  // weathered nose bridge
    rect(480, 346, 8, 2, '#7d4a34');  // serene mouth
    rect(474, 354, 10, 4, '#c28848'); // strong chin

    // Golden windblown sand drift lapping gently against the Sphinx's base
    poly([[336, 424], [398, 412], [478, 420], [574, 412], [588, 426], [332, 426]], '#e6b263');
    sign(226, 398, 'GIZA PLATEAU', '#5c3424', '#ffd275', 1);
  }

  function cairoTowerAndValley(g) {
    const { rect, frame, block, line, poly, sign, ink } = g;
    // Cream-limestone Zamalek & Gezira Island skyline nestled above the Nile oasis bend (x=722..888)
    const villas = [
      [724, 330, 36, 36, '#dfc08e'],
      [758, 318, 34, 48, '#cfa676'],
      [826, 324, 34, 44, '#d9b584'],
      [858, 336, 32, 36, '#c49868']
    ];
    for (let i = 0; i < villas.length; i++) {
      const [bx, by, bw, bh, col] = villas[i];
      block(bx, by, bw, bh, col, '#7d5a3e', '#f5deb3', 5);
      for (let wy = by + 8; wy < by + bh - 8; wy += 9) {
        for (let wx = bx + 5; wx < bx + bw - 6; wx += 9) {
          rect(wx, wy, 4, 5, '#2e2226');
          if (hash(wx, wy) > 0.35) rect(wx + 1, wy + 1, 2, 3, '#ffd275');
        }
      }
    }

    // Iconic Cairo Tower (Borg El-Qahira) rising sleekly at x=770..835, y=72..370 (cx=802)
    const cx = 802;
    // Stepped Aswan rose-granite base podium
    block(cx - 24, 348, 48, 22, '#9e6b58', '#5e3b30', '#d49a81', 5);
    block(cx - 18, 334, 36, 16, '#b57b65', '#6e4538', '#e3b096', 4);

    // Flaring woven concrete lotus-lattice cylinder (y=132..336)
    const shaftTop = 132;
    const shaftBot = 336;
    const shaftH = shaftBot - shaftTop;
    for (let y = shaftTop; y <= shaftBot; y++) {
      const u = (y - shaftTop) / shaftH;
      const halfW = round(12 + Math.pow(Math.abs(u - 0.55), 1.8) * 9 + (1 - u) * 3);
      rect(cx - halfW - 1, y, halfW * 2 + 3, 1, ink);
      rect(cx - halfW, y, halfW, 1, '#e8ca9a');
      rect(cx, y, halfW, 1, '#997860');
      rect(cx - halfW, y, 4, 1, '#fff0cf');
    }

    // Crisp diagonal diamond lotus-lattice concrete weave across the shaft
    for (let y = shaftTop + 5; y < shaftBot - 4; y += 11) {
      const u = (y - shaftTop) / shaftH;
      const hw = round(11 + Math.pow(Math.abs(u - 0.55), 1.8) * 9 + (1 - u) * 3);
      line(cx - hw + 2, y, cx + hw - 2, y + 9, '#5c4236');
      line(cx + hw - 2, y, cx - hw + 2, y + 9, '#5c4236');
      line(cx - hw + 2, y + 1, cx, y + 5, '#faecc8');
    }

    // Circular lotus-petal observation crown & glowing revolving restaurant (y=100..134)
    poly([
      [cx - 18, 134], [cx - 25, 120], [cx - 25, 108], [cx - 19, 100],
      [cx + 19, 100], [cx + 25, 108], [cx + 25, 120], [cx + 18, 134]
    ], '#dfc08e', ink);
    rect(cx - 23, 120, 46, 5, '#b88f60');
    rect(cx - 23, 106, 46, 13, '#241d29');
    for (let wx = cx - 20; wx <= cx + 16; wx += 6) {
      rect(wx, 108, 4, 9, '#ffd275');
      rect(wx + 1, 109, 2, 5, '#fff5cc');
    }
    // Lotus-petal crenellations crowning the top rim
    for (let px = cx - 22; px <= cx + 18; px += 6) {
      poly([[px, 102], [px + 3, 95], [px + 6, 102]], '#f2dbb1', ink);
    }
    // Slender broadcast mast & glowing beacon spire reaching y=72
    frame(cx - 5, 90, 10, 8, '#c7a273');
    rect(cx - 1, 72, 3, 18, '#f2dbb1');
    rect(cx - 3, 80, 7, 2, '#dfc08e');
    rect(cx - 2, 71, 5, 4, '#ffd275');
    sign(cx, 356, 'CAIRO TOWER', '#3b2418', '#ffd275', 1);
  }

  function mokattamCitadelAndMosque(g) {
    const { rect, frame, block, poly, oval, arch, sign, ink } = g;
    // Dramatic stepped Mokattam sandstone limestone cliff on the far right (x=930..1280, y=278..435)
    poly([
      [924, 434], [946, 352], [978, 304], [1032, 282], [1280, 278], [1280, 434]
    ], '#c28f58', ink);
    // Craggy stepped sunlit & shaded limestone cliff strata
    poly([
      [942, 434], [966, 366], [1006, 316], [1074, 294], [1280, 290], [1280, 434]
    ], '#9e6d42');
    poly([
      [968, 434], [998, 378], [1048, 342], [1166, 326], [1280, 324], [1280, 434]
    ], '#7d5234');
    // Sunlit western cliff escarpment ledges catching the desert sunset
    for (let ly = 296; ly <= 410; ly += 22) {
      const lx = 1004 - Math.floor((ly - 296) * 0.45);
      rect(lx, ly, 276 - (lx - 930), 3, '#e6b87a');
      rect(lx + 4, ly + 4, 260 - (lx - 930), 2, '#694128');
    }

    // Citadel of Saladin crenellated golden-sandstone fortress walls & bastions (x=956..1278, y=248..294)
    block(962, 248, 316, 44, '#d9b584', '#8c6945', '#f5deb3', 8);
    for (let mx = 964; mx < 1272; mx += 12) {
      rect(mx, 242, 7, 7, '#e8ca9c');
      rect(mx, 242, 7, 2, '#fff0cf');
      rect(mx + 7, 244, 5, 5, '#5e4030');
    }
    for (const bx of [974, 1054, 1184, 1258]) {
      frame(bx - 11, 238, 22, 56, '#dfc08e');
      rect(bx - 9, 240, 7, 52, '#f5deb3');
      rect(bx + 3, 240, 6, 52, '#9e7852');
      rect(bx - 2, 250, 4, 9, '#2b1b15');
    }

    // Gleaming Alabaster Mosque of Muhammad Ali crowning the Citadel (cx=1116, y=135..252)
    const cx = 1116;
    block(cx - 78, 204, 156, 48, '#ebdab8', '#a38968', '#fff4db', 7);
    for (let ax = cx - 68; ax <= cx + 60; ax += 16) {
      arch(ax + 4, 246, 10, 22, '#ffd275', '#b89668', '#2b1b15');
    }
    // Cascading Ottoman alabaster semi-domes flanking the central dome
    for (const dx of [-46, 46]) {
      oval(cx + dx, 204, 26, 17, ink);
      oval(cx + dx, 204, 24, 15, '#c9bcb0');
      oval(cx + dx - 4, 201, 15, 9, '#f0e7db');
      rect(cx + dx - 1, 181, 2, 7, '#f0b849');
    }
    // Corner cupolas
    for (const dx of [-70, 70]) {
      oval(cx + dx, 206, 13, 9, ink);
      oval(cx + dx, 206, 11, 7, '#c9bcb0');
      oval(cx + dx - 2, 204, 6, 4, '#f0e7db');
    }
    // Grand central Ottoman alabaster dome with clerestory drum & golden crescent
    frame(cx - 34, 182, 68, 24, '#dfc08e');
    for (let wx = cx - 28; wx <= cx + 22; wx += 10) {
      rect(wx, 187, 5, 9, '#ffd275');
    }
    oval(cx, 182, 38, 28, ink);
    oval(cx, 182, 36, 26, '#bfb5a8');
    oval(cx - 5, 177, 25, 18, '#eae0d5');
    oval(cx - 9, 173, 14, 10, '#fff7eb');
    // Golden crescent finial above central dome
    rect(cx - 1, 142, 3, 14, '#f0b849');
    oval(cx, 141, 4, 4, '#ffd275');
    oval(cx + 2, 140, 3, 3, '#cc5c36');

    // Twin needle-slender Ottoman minarets (x=1030 and x=1202) soaring cleanly to y=136
    for (const mx of [1030, 1202]) {
      frame(mx - 6, 196, 12, 56, '#e3cda8');
      frame(mx - 4, 158, 8, 40, '#ede0c7');
      rect(mx - 3, 160, 3, 36, '#fff5e0');
      rect(mx + 1, 160, 2, 36, '#a88f6e');
      frame(mx - 8, 192, 16, 4, '#d4b081');
      frame(mx - 7, 168, 14, 4, '#d4b081');
      // Pointed lead-grey pencil cone & golden crescent finial
      poly([[mx - 4, 158], [mx, 138], [mx + 4, 158]], '#525e6e', ink);
      poly([[mx - 3, 157], [mx, 140], [mx, 157]], '#8495ab');
      rect(mx - 1, 133, 2, 7, '#ffd275');
      rect(mx - 2, 133, 4, 2, '#fff0cf');
    }

    // Tiered historic Islamic Cairo sandstone rooftops & Mamluk domes stepping down the cliff (x=868..1004)
    const buildings = [
      [870, 342, 42, 46, '#cfa472'],
      [910, 326, 46, 62, '#dfc08e'],
      [952, 314, 52, 74, '#c79968']
    ];
    for (let i = 0; i < buildings.length; i++) {
      const [bx, by, bw, bh, col] = buildings[i];
      block(bx, by, bw, bh, col, '#755238', '#f2dbb1', 5);
      if (i > 0) {
        oval(bx + (bw >> 1), by, 10, 8, ink);
        oval(bx + (bw >> 1), by, 8, 6, '#e8d4b0');
        oval(bx + (bw >> 1) - 2, by - 2, 4, 3, '#fff0cf');
      }
      for (let wx = bx + 6; wx < bx + bw - 8; wx += 12) {
        arch(wx + 3, by + 24, 7, 12, '#ffd275', '#5e4030', '#241815');
      }
    }
    sign(1116, 274, 'SALADIN CITADEL', '#4f2c1e', '#ffd275', 1);
  }

  function khanElKhaliliBazaarGate(g) {
    const { rect, frame, block, arch, awning, oval, sign, shadow, ink } = g;
    // Far-Right Grand Arched Khan el-Khalili Gate & Mashrabiya Bazaar Buildings (x=970..1280, y=418..602)
    shadow(1126, 602, 160, 12);

    // Main Mamluk sandstone bazaar facade block with left 3D return wall
    block(972, 428, 308, 172, '#dfc08e', '#7d5a3e', '#f5deb3', 10);

    // Classic Mamluk ablaq horizontal stone striping (alternating warm cream & terracotta-ochre courses)
    for (let y = 434; y < 596; y += 14) {
      rect(974, y, 304, 5, '#c99463');
      rect(974, y, 304, 1, '#f2dbb1');
    }

    // Carved trefoil Islamic rooftop crenellations along the bazaar parapet (y=420..428)
    for (let mx = 974; mx < 1276; mx += 12) {
      rect(mx, 420, 8, 8, '#f2dbb1');
      rect(mx + 2, 417, 4, 3, '#fff0cf');
      rect(mx + 2, 422, 4, 4, '#9e754c');
    }
    // Sculpted Mamluk ribbed sandstone dome crowning the Khan el-Khalili Gate
    oval(1054, 422, 26, 18, ink);
    oval(1054, 422, 24, 16, '#d9b584');
    oval(1050, 419, 14, 10, '#f5deb3');
    rect(1053, 398, 2, 8, '#f0b849');

    // Upper-floor carved wooden Mashrabiya projecting lattice bay windows (x=996..1246, y=444..486)
    for (const bx of [992, 1084, 1176]) {
      block(bx, 444, 46, 36, '#6e452e', '#3d2217', '#a36e48', 5);
      rect(bx + 4, 448, 38, 26, '#241815');
      rect(bx + 6, 450, 34, 22, '#ffd275');
      // Fine wooden mashrabiya lattice screen grid
      for (let gx = bx + 10; gx < bx + 38; gx += 6) rect(gx, 450, 2, 22, '#6e452e');
      for (let gy = 454; gy < 470; gy += 5) rect(bx + 6, gy, 34, 2, '#6e452e');
      // Carved corbel brackets supporting the projecting bay
      rect(bx + 4, 480, 6, 5, '#4f2f1e');
      rect(bx + 36, 480, 6, 5, '#4f2f1e');
    }

    // 1. GRAND ARCHED KHAN EL KHALILI GATEWAY (left bay: cx=1054, y=506..600)
    // Ornate carved stone spandrel frame
    frame(994, 502, 120, 98, '#cfa676');
    rect(996, 504, 116, 3, '#fff0cf');
    // Pointed horseshoe bazaar archway opening into glowing lantern-lit souk interior
    arch(1054, 599, 92, 84, '#2e1b14', '#8c5a38', '#1f1410');
    arch(1054, 599, 80, 74, '#ffcb6b', '#b84232', '#241815');
    // Warm recessed bazaar alley depth & stacked brassware silhouettes inside the gate
    rect(1022, 548, 64, 51, '#d9883b');
    rect(1032, 558, 44, 41, '#ffd275');
    rect(1038, 566, 32, 33, '#fff0b8');
    // Distant recessed souk arch inside the passage
    arch(1054, 599, 34, 34, '#ffae52', '#7d4428', '#3b2016');
    // Hanging bazaar rug & copper trays flanking inside the arch
    rect(1018, 558, 10, 28, '#c93832');
    rect(1020, 562, 6, 4, '#ffd275');
    rect(1080, 558, 10, 28, '#246b75');
    rect(1082, 564, 6, 4, '#ffd275');
    // Striped crimson & saffron souk awning above the gate
    awning(994, 492, 120, 12, '#c93832', '#f5c768');

    // 2. LEGENDARY EL FISHAWI MIRROR CAFÉ ARCHED PORTAL (right bay: cx=1204, y=508..600)
    frame(1148, 506, 114, 94, '#dfc08e');
    // Striped turquoise & desert-gold café awning
    awning(1148, 494, 114, 12, '#246b75', '#f5c768');
    // Glowing horseshoe El Fishawi café archway with tall vintage gilded mirrors inside!
    arch(1204, 599, 86, 78, '#ffcb6b', '#8c5a38', '#241815');
    rect(1168, 548, 72, 51, '#ffbe55');
    // Three tall glowing vintage gilded mirrors lining El Fishawi's interior wall
    for (const mx of [1174, 1196, 1218]) {
      frame(mx, 554, 16, 36, '#c7882c');
      rect(mx + 2, 556, 12, 32, '#fff5cc');
      rect(mx + 3, 558, 4, 28, '#ffffff');
    }
    // Lower turquoise Zellige mosaic dado panels flanking the bazaar arches
    for (const dx of [976, 1118, 1264]) {
      frame(dx, 560, 26, 38, '#246b75');
      for (let ty = 564; ty < 592; ty += 8) {
        rect(dx + 3, ty, 20, 6, '#4ba8b0');
        rect(dx + 10, ty + 2, 6, 2, '#f5c768');
      }
    }

    // Crisp overhead carved bazaar stone signage plaques
    sign(1054, 480, 'KHAN EL KHALILI', '#8f2420', '#fff0cf', 1);
    sign(1204, 482, 'EL FISHAWI', '#1c4d59', '#ffd275', 1);
  }

  function oasisAndCourtyardDetails(g) {
    const { rect, frame, oval, poly, line, cluster, p, ink } = g;
    // 1. Midground Sahara oasis date-palm clusters tucked into the golden dune hollows
    const oasisPalms = [
      [54, 444, 30], [82, 452, 36], [116, 446, 28], [150, 454, 32],
      [608, 442, 34], [642, 450, 38], [678, 444, 30], [714, 452, 28],
      [842, 444, 32], [876, 452, 36], [912, 446, 30]
    ];
    for (let i = 0; i < oasisPalms.length; i++) {
      const [px, baseY, h] = oasisPalms[i];
      const topY = baseY - h;
      const sway = (i & 1) ? 3 : -3;
      // Curved ringed palm trunk
      line(px, baseY, px + sway, topY, '#3d251a', 4);
      line(px, baseY, px + sway, topY, '#7d5336', 2);
      // Arching emerald oasis fronds
      const cx = px + sway;
      oval(cx, topY, 13, 5, '#1c3b28');
      oval(cx - 8, topY + 3, 7, 3, '#2c5938');
      oval(cx + 8, topY + 3, 7, 3, '#2c5938');
      oval(cx, topY - 3, 9, 4, '#447d4a');
      oval(cx - 2, topY - 4, 5, 2, '#78b863');
    }

    // 2. Left Desert Overlook carved sandstone parapet wall (x=0..456, y=482..498)
    rect(0, 486, 456, 12, '#b88d5e');
    rect(0, 485, 456, 2, ink);
    rect(0, 487, 456, 2, '#f5deb3');
    for (let x = 0; x < 454; x += 48) {
      // Carved sandstone lotus-cap overlook pilasters
      frame(x, 478, 12, 22, '#dfc08e');
      rect(x + 2, 480, 4, 18, '#fff0cf');
      rect(x - 1, 476, 14, 3, '#f0b849');
      // Pierced geometric stone parapet openings between pilasters
      for (let bx = x + 16; bx < Math.min(454, x + 46); bx += 10) {
        rect(bx, 490, 6, 6, '#5e4030');
        rect(bx + 1, 491, 4, 4, '#d99e57');
      }
    }

    // 3. Northern Souk Courtyard crenellated sandstone wall (x=462..970, y=470..486)
    rect(462, 474, 508, 12, '#a87d52');
    rect(462, 473, 508, 2, ink);
    rect(462, 475, 508, 2, '#f2dbb1');
    for (let x = 464; x < 966; x += 56) {
      frame(x, 466, 11, 20, '#dfc08e');
      rect(x + 2, 468, 4, 16, '#fff0cf');
      rect(x + 2, 463, 7, 3, '#f0b849');
    }
    // Small windblown golden sand drifts hugging the parapet base
    poly([[18, 500], [64, 496], [108, 500]], '#e8c484');
    poly([[298, 500], [348, 495], [396, 500]], '#e8c484');

    // 4. Festive Khan el-Khalili triangular bazaar pennants strung between courtyard & gate
    const flags = ['#c93832', '#f5c768', '#246b75', '#e67e39', '#c93832', '#f5c768', '#246b75'];
    for (let i = 0; i < flags.length; i++) {
      const fx = 880 + i * 14;
      const sag = round(Math.sin((i + 0.5) / flags.length * Math.PI) * 10);
      const fy = 456 + sag;
      line(fx - 7, fy - 2, fx + 7, fy, ink);
      poly([[fx - 5, fy], [fx + 5, fy], [fx, fy + 9]], flags[i], ink);
    }

    // 5. Desert hibiscus & bougainvillea planter beds framing bottom edge
    for (const fx of [20, 214, 444, 728, 926, 1084]) {
      for (let j = -2; j <= 2; j++) {
        cluster(fx + j * 10, 714 + (j & 1) * 2, 8, p.flowers, fx + j);
        cluster(fx + j * 8, 715, 6, p.leaves, fx + j + 7);
      }
    }
  }

  function desertQuarter(g) {
    const {rect,line,block,frame,arch,oval,poly,ctx,p,ink}=g;
    // Interlock the foothill district with the Nile escarpment.
    for(let row=0;row<2;row++) for(let j=0;j<8;j++){
      const x=525+26*j+row*9,y=374+row*26+round(11*Math.sin(j*.65)),h=14+round(hash(j,row)*26);
      block(x,y-h,26,h,row?'#c68751':'#a96a47','#69383a','#ffc276',5);
      for(let u=0;u<4;u++){
        rect(x+u*6,y-h-3,4,5,'#e9a765');
        for(let v=0;v<h-10;v+=10) frame(x+u*6+2,y-h+5+v,4,6,hash(u,j+v)>.6?'#fcca6d':'#754038');
      }
      if(j%3===1){
        oval(x+14,y-h-6,10,9,'#875044');
        oval(x+11,y-h-7,7,8,'#ffcc7c');
        rect(x+13,y-h-20,2,9,'#fce08b');
      }
    }
    poly([[504,405],[617,390],[692,397],[758,414],[542,414]],'#d68845');
    for(let j=0;j<180;j++){
      const x=560+round(184*hash(j,21));
      rect(x,406+round(5*Math.sin(x*.04)+13*hash(j,45)),2+j%7,1,j%3?'#f6b860':'#b46436');
    }
    // Bonded limestone courses and projecting, shadowed bastions.
    for(let row=0;row<18;row++){
      const y=294+row*7,start=994-round(row*3.1);
      for(let x=start;x<1280;x+=17){
        const col=PC.Craft.shade(x>1100&&x<1200?'#a06541':'#c2834e',hash(x,row)*33-21);
        rect(x,y,17,7,col);
        rect(x,y,17,1,'#6a3e32'); rect(x+row%2*8,y,1,7,'#8c4a31');
        if(hash(row,x)>.75) rect(x+3,y+1,11,1,'#efaa68');
      }
    }
    for(const [x,y,h] of [[1003,331,57],[1185,310,86],[1108,381,47],[1241,370,64]]){
      block(x,y-h,41,h,'#d0945b','#83412d','#eab675',9);
      for(let j=0;j<h;j+=7)rect(x+2,y-j-2,38,1,'#b67143');
      for(let j=0;j<4;j++){
        frame(x+j*11,y-h-7,8,10,'#ffca84');
        rect(x+j*10+4,y-h+10,3,10,ink);
      }
      rect(x+1,y-h+4,39,3,'#995538');
    }
    block(1054,295,66,53,'#e4a567','#764534','#ffca86',6);
    arch(1087,348,48,47,'#543038','#ffdb82',ink);
    for(const x of [1059,1114]) PC.Craft.lamp(ctx,x,348,29);
    for (const x of [1004,1138,1174,1219,1274]) PC.Craft.tree(ctx,x,426,47+x%27,'pine');
    for(const x of [1141,1195,1237]){
      block(x,374,36,48,'#c7773c','#713630','#ffc578',7);
      arch(x+20,404,13,20,'#473339','#f8bc67',ink);
      rect(x+15,393,2,9,'#faab49');
    }
    // Tile ribs fade from ivory to violet on the main dome.
    for(let i=-4;i<5;i++)for(let y=157;y<192;y++){
      const x=1116+round(i*8*Math.sqrt(1-((182-y)/27)**2));
      rect(x,y,1,1,i<1?'#fffbdd':'#a89687');
    }
    frame(1081,193,70,15,'#ccae8e');
    for(let i=0;i<9;i++)arch(1088+7*i,205,5,10,'#ffdb86','#ac7b48',ink);
  }

  function sandstonePaths(g){
    const {ctx,rect,frame,arch,line,sign}=g,c=PC.Worlds.cairo.config;
    PC.Craft.path(ctx,c.plateau,54,'sand');
    PC.Craft.path(ctx,c.escarpment,41,'sand');
    for(const [x,y,w] of [[332,482,51],[890,460,40],[1087,341,36]]){
      for(let k=0;k<5;k++){
        rect(x-w/2,y+k*6,w,2,'#955639');
        rect(x-w/2,y+k*6+2,w,1,'#ffe19f');
      }
      for(const side of [-1,1])g.block(x+side*(w/2+4)-4,y-12,8,x===1087?32:41,'#a56748','#522d2d','#ffeab2',3);
    }
    for(const [x,y] of [[229,453],[311,438],[928,410],[1000,379],[1047,364]]) {
      frame(x-4,y-13,8,13,'#d39058');
      rect(x-5,y-13,10,3,'#ffe295');
    }
    for(const [x,y,s] of [[86,410,18],[135,424,16],[596,420,16],[626,419,12],[1016,417,12],[1168,421,14]]) {
      g.shadow(x,y,s,4);
      g.cluster(x,y-5,s,g.p.leaves,x);
    }
    for(const x of [1000,1045,1090,1155,1200,1245]){
      for(let k=0;k<9;k++) rect(x+k*4,441,2,33,'#885232');
      for(let k=0;k<7;k++) rect(x,441+k*5,34,1,'#885232');
    }
    for(const x of [552,718]){
      for(const u of [x,x+90])frame(u-1,456,4,37,'#8b513a');
      for(let j=0;j<11;j++) {
        const X=x+j*9,y=462+round(14*Math.sin(j*.314));
        if(j)line(X-9,462+round(14*Math.sin((j-1)*.314)),X,y,g.ink);
        if(j%2===0){
          frame(X-3,y,7,10,'#a43d2e');
          rect(X-2,y+2,5,6,'#ffbd55');
        }
      }
    }
  }

  PC.SceneComposer.defineBackdrop('cairo', (composer, cfg) => {
    const draw = ctx => PC.StreetKit.painter(ctx, cfg.palette);
    composer.pass(1, 'blazing desert sunset sky, upper-right Nile oasis bend, rolling Sahara dunes and stepped bazaar stage', ctx => {
      const g = draw(ctx);
      sky(g);
      nileOasisBend(g);
      rollingSaharaDunes(g);
      steppedBazaarStage(g);
    });
    composer.pass(2, 'Great Pyramids of Giza, Valley Temple ruins, Great Sphinx, Cairo Tower, Mokattam Citadel and Khan el-Khalili Gate', ctx => {
      const g = draw(ctx);
      gizaPyramidsAndSphinx(g);
      cairoTowerAndValley(g);
      mokattamCitadelAndMosque(g);
      desertQuarter(g);
      khanElKhaliliBazaarGate(g);
    });
    composer.pass(3, 'Sahara oasis palm groves, sandstone overlook parapet, courtyard wall, bazaar pennants and bougainvillea', ctx => {
      oasisAndCourtyardDetails(draw(ctx));
      sandstonePaths(draw(ctx));
    });
  });
})(window);
