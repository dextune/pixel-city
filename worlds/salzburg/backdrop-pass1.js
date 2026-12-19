/* ==========================================================================
   World Pack: Salzburg, Austria — backdrop-pass1.js (v2_r3 Full Structural Fix)
   - 16-step full-spread (0.90) BAYER4 sky & sun glow (zero dotted lines, zero
     concentric Mach-band sun rings)
   - Craggy snow-veined Untersberg Alps, wooded Kapuzinerberg & Festungsberg
     Dolomite cliff (zero floating diving-board bars)
   - Grounded 74px steel-lattice Untersbergbahn pylon anchored onto green
     Kapuzinerberg ridge + open dark summit docking bay + valley plinth
   - Terrace-grounded Festungsbahn viaduct & lower station clear of church roofs
   - FULL-HEIGHT (y=298..720) perspective-curved Salzach River & continuous
     Schwarzstrasse 2-lane avenue (connected at Staatsbruecke T-junction &
     Rathausbogen gate at north, exiting cleanly through y=720 at south —
     ZERO dead-end road wall, ZERO y=495 horizontal split!)
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  PC.SalzburgPasses = PC.SalzburgPasses || {};

  const SK = PC.ShaderKit;
  const { BAYER4, clamp, smoothstep, fbm2, fbm3, ridge3, evalProfile, quantize } = SK;
  const hash = PC.MathUtils.hash2D;
  const round = Math.round;

  const W = 640;
  const H = 360;

  // Full-height perspective-curved Salzach River channel (y = 298 .. 720)!
  // Physically separates West Bank (Old Town) from East Bank (Schwarzstrasse & Mirabell)
  // all the way to y=720, crossed by Makartsteg (upper-mid) and walkable Mozartsteg (foreground)!
  function riverLeftX(y) {
    const t = clamp((y - 298) / 422, 0, 1);
    return 686 - Math.sin(t * Math.PI) * 26 + t * t * 90;
  }

  function riverRightX(y) {
    const t = clamp((y - 298) / 422, 0, 1);
    return 754 + Math.pow(t, 0.82) * 162;
  }

  // Shared transit & bridge coordinates (100% grounded & continuous!)
  const FUNICULAR = { x0: 328, y0: 294, x1: 286, y1: 196 };
  const BRIDGE = { x0: 662, y0: 414, x1: 818, y1: 384 };
  const MOZARTSTEG = { x0: 706, x1: 896, y: 594, h: 42 };
  const STAATSBRUECKE = { x0: 676, x1: 774, y: 304 };
  const UNTERSBERG_CABLE = { ax: 800, ay: 238, px: 884, py: 186, bx: 992, by: 146 };
  const FIAKER_LANE = { y0: 322, y1: 704, offsetFromRiver: 52 };

  PC.SalzburgPasses.riverLeftX = riverLeftX;
  PC.SalzburgPasses.riverRightX = riverRightX;
  PC.SalzburgPasses.FUNICULAR = FUNICULAR;
  PC.SalzburgPasses.BRIDGE = BRIDGE;
  PC.SalzburgPasses.MOZARTSTEG = MOZARTSTEG;
  PC.SalzburgPasses.STAATSBRUECKE = STAATSBRUECKE;
  PC.SalzburgPasses.UNTERSBERG_CABLE = UNTERSBERG_CABLE;
  PC.SalzburgPasses.FIAKER_LANE = FIAKER_LANE;

  // 16-step closely spaced atmospheric sky ramp (with spread=0.90 -> zero Mach rings!)
  const SKY_PAL = [
    [ 44,  82, 136],
    [ 54,  94, 148],
    [ 66, 106, 160],
    [ 80, 119, 171],
    [ 96, 132, 180],
    [113, 146, 188],
    [131, 159, 195],
    [150, 172, 200],
    [169, 184, 203],
    [188, 194, 201],
    [206, 203, 196],
    [221, 209, 189],
    [234, 215, 182],
    [243, 223, 182],
    [249, 232, 190],
    [253, 241, 204]
  ];

  const CLOUD_PAL = [
    [184, 178, 194],
    [210, 200, 204],
    [234, 222, 214],
    [248, 238, 224],
    [255, 249, 236]
  ];

  const ALPS_PAL = [
    [ 56,  74, 104],
    [ 78,  98, 130],
    [108, 128, 158],
    [148, 166, 190],
    [198, 210, 224],
    [244, 245, 244]
  ];

  const FOREST_HILL_PAL = [
    [ 30,  54,  40],
    [ 46,  78,  54],
    [ 66, 104,  68],
    [ 92, 132,  82],
    [126, 162, 102]
  ];

  const CLIFF_PAL = [
    [ 44,  50,  62],
    [ 68,  74,  86],
    [ 96, 102, 112],
    [130, 134, 138],
    [166, 166, 160],
    [204, 198, 186]
  ];

  const CLIFF_MOSS_PAL = [
    [ 28,  52,  36],
    [ 46,  78,  50],
    [ 70, 106,  64],
    [102, 138,  82]
  ];

  const ALPS_PROFILE = [
    [216, 154], [264, 118], [304, 132], [346,  92], [386, 114],
    [430,  84], [462, 106], [496,  73], [536, 102], [584,  68],
    [620,  86], [640,  78]
  ];

  const KAPUZINER_PROFILE = [
    [324, 154], [362, 136], [400, 118], [442, 124], [492, 116],
    [544,  98], [596,  98], [640, 108]
  ];

  const FESTUNG_CLIFF_TOP = [
    [  0,  84], [ 96,  82], [158,  88], [186, 112], [210, 152], [226, 198]
  ];

  const CUMULUS_LOBES = [
    [194, 33, 44, 10], [220, 30, 34,  9],
    [324, 23, 48, 11], [352, 26, 36,  9],
    [456, 36, 40,  9], [574, 28, 44, 10]
  ];

  function renderShaderBackdrop(ctx) {
    const off = document.createElement('canvas');
    off.width = W;
    off.height = H;
    const octx = off.getContext('2d');
    const img = octx.createImageData(W, H);
    const data = img.data;

    const alpsTop = new Float32Array(W);
    const kapTop = new Float32Array(W);
    const cliffTop = new Float32Array(W);

    for (let x = 0; x < W; x++) {
      alpsTop[x] = x >= 216 ? evalProfile(ALPS_PROFILE, x) - (ridge3(x * 0.075, 2.3) - 0.5) * 6.0 : 999;
      kapTop[x] = x >= 324 ? evalProfile(KAPUZINER_PROFILE, x) - (fbm2(x * 0.06, 5.1) - 0.5) * 4.0 : 999;
      cliffTop[x] = x <= 226 ? evalProfile(FESTUNG_CLIFF_TOP, x) + (fbm2(x * 0.08, 1.7) - 0.5) * 3.0 : 999;
    }

    for (let y = 0; y < 258; y++) {
      const by4 = (y & 3) << 2;
      const skyGrad = Math.pow(clamp(y / 188, 0, 1), 0.92);

      for (let x = 0; x < W; x++) {
        const bayer = BAYER4[by4 | (x & 3)];
        const pIdx = (y * W + x) << 2;

        // Full-spread (0.90) Bayer dithering across 16 closely spaced sky tones:
        // completely dissolves concentric sun rings AND horizontal seams!
        const atmNoise = (fbm2(x * 0.03 + 1.3, y * 0.05 + 0.7) - 0.5) * 0.035;
        const sdx = (x - 434) / 170;
        const sdy = (y - 88) / 108;
        const sd2 = sdx * sdx + sdy * sdy;
        const sunHalo = sd2 < 1.0 ? Math.pow(1.0 - sd2, 2.6) * 0.22 : 0;
        let col = quantize(SKY_PAL, clamp(skyGrad + sunHalo + atmNoise, 0, 1), bayer, 0.90);
        if (sd2 < 0.012 + (bayer - 0.5) * 0.006) {
          col = [255, 250, 230];
        }

        if (y < 68) {
          let cVal = 0;
          for (let i = 0; i < CUMULUS_LOBES.length; i++) {
            const c = CUMULUS_LOBES[i];
            const dx = (x - c[0]) / c[2];
            const dy = (y - c[1]) / c[3];
            const d2 = dx * dx + dy * dy;
            if (d2 < 1.2) {
              const n = fbm3(x * 0.06 + 3.1, y * 0.12 + 1.4);
              const w = (1.0 - d2 / 1.2) * 0.88 + (n - 0.5) * 0.45;
              if (w > cVal) cVal = w;
            }
          }
          if (cVal > 0.34) {
            const clit = clamp((cVal - 0.32) * 1.45 + (1 - y / 72) * 0.22, 0, 1);
            col = quantize(CLOUD_PAL, clit, bayer, 0.45);
          }
        }

        const aTop = alpsTop[x];
        if (y >= aTop && y < 176) {
          const px = x * 0.055 + 1.8;
          const py = y * 0.068 + 0.7;
          const h0 = ridge3(px, py) * 0.65 + fbm3(px * 1.3, py * 1.3) * 0.35;
          const hx = ridge3(px + 0.12, py) * 0.65 + fbm3((px + 0.12) * 1.3, py * 1.3) * 0.35;
          const depth = clamp((y - aTop) / 70, 0, 1);
          const snow = smoothstep(0.52, 0.72, h0) * 0.34 + smoothstep(0.35, 0.0, depth) * 0.26;
          const lit = clamp(0.42 + (hx - h0) * 2.9 + snow - depth * 0.24, 0, 1);
          col = quantize(ALPS_PAL, lit, bayer, 0.28);
          if (y - aTop < 1.1) {
            col = lit > 0.55 ? [246, 244, 240] : [96, 116, 148];
          }
        }

        const kTop = kapTop[x];
        if (y >= kTop && y < 168) {
          const n = fbm3(x * 0.09 + 4.2, y * 0.11 + 2.6);
          const nx = fbm3((x + 1.6) * 0.09 + 4.2, y * 0.11 + 2.6);
          const depth = clamp((y - kTop) / 58, 0, 1);
          const lit = clamp(0.48 + (nx - n) * 2.2 + (n - 0.5) * 0.42 - depth * 0.22, 0, 1);
          col = quantize(FOREST_HILL_PAL, lit, bayer, 0.28);
        }

        const cTop = cliffTop[x];
        if (y >= cTop && y < 204 && x <= 226) {
          const px = x * 0.068 + 6.4;
          const py = y * 0.058 + 2.1;
          const r0 = ridge3(px, py) * 0.66 + fbm3(px * 1.4, py * 1.4) * 0.34;
          const rx = ridge3(px + 0.12, py) * 0.66 + fbm3((px + 0.12) * 1.4, py * 1.4) * 0.34;
          const ry = ridge3(px, py + 0.12) * 0.66 + fbm3(px * 1.4, (py + 0.12) * 1.4) * 0.34;
          const mossMask = fbm3(x * 0.085 + 1.1, y * 0.095 + 7.3);
          const lowerForest = y > 150 && mossMask > 0.36;
          const isFoliage = lowerForest || (mossMask > 0.56 && (y > cTop + 8 || x > 162));
          if (isFoliage) {
            const flit = clamp(0.46 + (rx - r0) * 2.4 + (mossMask - 0.48) * 1.1, 0, 1);
            col = quantize(CLIFF_MOSS_PAL, flit, bayer, 0.26);
          } else {
            const clit = clamp(0.44 + (rx - r0) * 3.2 - (ry - r0) * 1.9, 0, 1);
            col = quantize(CLIFF_PAL, clit, bayer, 0.26);
          }
        }

        data[pIdx] = col[0];
        data[pIdx + 1] = col[1];
        data[pIdx + 2] = col[2];
        data[pIdx + 3] = 255;
      }
    }

    octx.putImageData(img, 0, 0);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(off, 0, 0, W * 2, H * 2);
    off.width = 0;
    off.height = 0;
  }

  // Pixel-tufted organic trees (jagged multi-rect leaf clusters, ZERO round lollipop balls!)
  function drawOrganicTuftTree(g, cx, baseY, scale, species) {
    const { rect, ink } = g;
    const th = round(8 * scale);
    rect(cx - 2, baseY - th, 4, th + 1, '#3b261b');
    rect(cx - 1, baseY - th, 2, th, '#5c3d2b');

    if (species === 0) {
      // Irregular Alpine spruce
      for (let i = 0; i < 4; i++) {
        const ty = baseY - th + 2 - round(i * 4.5 * scale);
        const hw = Math.max(3, round((4.4 - i) * 2.5 * scale));
        const shift = (i & 1) ? 1 : -1;
        rect(cx - hw + shift, ty - 4, hw * 2, 5, '#173021');
        rect(cx - hw + shift + 1, ty - 5, Math.max(2, hw * 2 - 3), 4, '#2d593b');
        rect(cx - hw + shift + 2, ty - 5, Math.max(1, hw - 1), 2, '#588c5a');
      }
    } else {
      // Jagged multi-cluster pixel-tuft broadleaf oak / linden (no smooth circles!)
      const w = round(14 * scale);
      const h = round(12 * scale);
      const cy = baseY - th - (h >> 1) + 2;
      const cDark = species === 2 ? '#234229' : '#1b3824';
      const cMid = species === 2 ? '#4d7d3e' : '#35663b';
      const cHi = species === 2 ? '#88b85a' : '#68a15a';
      // Irregular stepped pixel-cluster silhouette
      rect(cx - (w >> 1) - 1, cy - 2, w + 2, h - 2, ink);
      rect(cx - (w >> 1) + 2, cy - (h >> 1) - 1, w - 4, h + 1, ink);
      rect(cx - (w >> 1), cy - 1, w, h - 4, cDark);
      rect(cx - (w >> 1) + 3, cy - (h >> 1), w - 6, h - 1, cDark);
      // Asymmetric sunlit upper-left leaf tufts
      rect(cx - (w >> 1) + 1, cy - 2, round(w * 0.65), round(h * 0.55), cMid);
      rect(cx - (w >> 1) + 3, cy - (h >> 1), round(w * 0.55), round(h * 0.5), cMid);
      rect(cx - (w >> 1) + 3, cy - (h >> 1) + 1, round(w * 0.36), round(h * 0.32), cHi);
      rect(cx + 1, cy - 2, round(w * 0.28), round(h * 0.28), cHi);
    }
  }

  function drawHillsideBasilicaCablewayAndFunicular(g) {
    const { rect, frame, poly, oval, line, ink } = g;

    // 1. Twin-spired 3/4 Maria Plain Hillside Pilgrimage Basilica (1118..1202)
    const mx = 1118;
    const my = 182;
    poly([[mx - 2, my + 24], [mx + 76, my + 24], [mx + 82, my + 34], [mx - 8, my + 34]], '#757b88', ink);
    rect(mx - 1, my + 25, 76, 3, '#a7adb8');
    frame(mx + 6, my + 2, 54, 23, '#f2ead8', ink);
    poly([[mx + 60, my + 2], [mx + 74, my - 3], [mx + 74, my + 21], [mx + 60, my + 25]], '#b5ab96', ink);
    poly([[mx + 4, my + 3], [mx + 33, my - 9], [mx + 62, my + 3]], '#9e4536', ink);
    poly([[mx + 33, my - 9], [mx + 62, my + 3], [mx + 75, my - 2], [mx + 47, my - 13]], '#732e23', ink);
    const bTowers = [mx + 2, mx + 50];
    for (let i = 0; i < 2; i++) {
      const tx = bTowers[i];
      frame(tx, my - 18, 12, 43, '#f5efe0', ink);
      rect(tx + 9, my - 17, 2, 41, '#c7bda8');
      rect(tx + 4, my - 12, 4, 7, '#2d3648');
      oval(tx + 6, my - 21, 6, 5, '#3b7869');
      oval(tx + 5, my - 22, 4, 3, '#7cc4b0');
      rect(tx + 5, my - 29, 2, 6, '#e8c45f');
    }
    for (let wx = mx + 18; wx <= mx + 40; wx += 11) {
      rect(wx, my + 9, 5, 8, '#313a4d');
      rect(wx + 1, my + 10, 3, 6, '#ffd87a');
    }

    // 2. Grounded Untersbergbahn Cableway: 74px A-Frame Lattice Pylon anchored ON Green Hill Ridge (y=258)!
    const cb = UNTERSBERG_CABLE;
    // Wide stone foundation terrace embedding valley terminal solidly into green hillside (zero overhang!)
    poly([[cb.ax - 18, cb.ay + 11], [cb.ax + 19, cb.ay + 11], [cb.ax + 24, cb.ay + 24], [cb.ax - 22, cb.ay + 24]], '#7c828f', ink);
    rect(cb.ax - 16, cb.ay + 12, 33, 3, '#abaeb8');
    frame(cb.ax - 14, cb.ay - 4, 24, 16, '#dfd8c7', ink);
    poly([[cb.ax + 10, cb.ay - 4], [cb.ax + 18, cb.ay - 7], [cb.ax + 18, cb.ay + 9], [cb.ax + 10, cb.ay + 12]], '#ada593', ink);
    poly([[cb.ax - 16, cb.ay - 3], [cb.ax - 2, cb.ay - 11], [cb.ax + 12, cb.ay - 3]], '#8f392c', ink);
    rect(cb.ax + 1, cb.ay - 1, 8, 10, '#121624'); // dark open gondola exit bay!

    // Tall 74px steel lattice A-frame pylon anchored all the way down into Kapuzinerberg green ridge (y=258)!
    const pyBase = 258;
    frame(cb.px - 13, pyBase - 4, 26, 8, '#6e7582', ink);
    rect(cb.px - 11, pyBase - 3, 22, 2, '#9fa6b2');
    line(cb.px - 10, pyBase - 4, cb.px - 2, cb.py, '#263045', 2);
    line(cb.px + 10, pyBase - 4, cb.px + 2, cb.py, '#263045', 2);
    for (let cy = cb.py + 12; cy < pyBase - 6; cy += 14) {
      const hw = round(2 + ((cy - cb.py) / (pyBase - cb.py)) * 8);
      line(cb.px - hw, cy, cb.px + hw, cy, '#3e4c66', 1);
      line(cb.px - hw, cy, cb.px + hw - 2, cy - 10, '#3e4c66', 1);
    }
    rect(cb.px - 6, cb.py - 2, 12, 3, '#1e2638');

    // Summit mountain terminal with 3/4 flat roof plane & DARK OPEN GONDOLA DOCKING BAY!
    frame(cb.bx - 12, cb.by + 6, 32, 7, '#7c8596', ink);
    poly([
      [cb.bx - 10, cb.by - 9], [cb.bx - 3, cb.by - 12],
      [cb.bx + 19, cb.by - 12], [cb.bx + 12, cb.by - 9]
    ], '#6c7a94', ink);
    frame(cb.bx - 10, cb.by - 9, 22, 16, '#525f75', ink);
    poly([[cb.bx + 12, cb.by - 9], [cb.bx + 19, cb.by - 12], [cb.bx + 19, cb.by + 4], [cb.bx + 12, cb.by + 7]], '#364052', ink);
    rect(cb.bx - 8, cb.by - 7, 18, 3, '#c9342b');
    rect(cb.bx - 10, cb.by - 3, 8, 9, '#121624');
    rect(cb.bx + 1, cb.by - 2, 8, 6, '#ffd87a');

    // Continuous track cables entering open dark docking bays cleanly!
    line(cb.ax + 5, cb.ay + 2, cb.px, cb.py - 1, '#283347', 1);
    line(cb.px, cb.py - 1, cb.bx - 6, cb.by + 1, '#283347', 1);

    // 3. Terrace-Grounded Festungsbahn Arched Stone Viaduct & Lower Portal (clear of Franciscan church!)
    const fn = FUNICULAR;
    // Lower stone retaining bastion arcade behind Old Town roofs (x=302..352, y=316..348)
    frame(304, 316, 46, 28, '#9e9786', ink);
    for (let ax = 310; ax <= 336; ax += 13) {
      rect(ax, 322, 8, 18, '#4f4c45');
    }
    // Tall stone viaduct piers extending ALL THE WAY DOWN into rock & bastion (zero floating bars!)
    for (let i = 1; i <= 3; i++) {
      const t = i / 4;
      const fx = round(fn.x0 + (fn.x1 - fn.x0) * t);
      const fy = round(fn.y0 + (fn.y1 - fn.y0) * t);
      const pierBottom = 318 - i * 20;
      const pierH = Math.max(24, pierBottom - fy);
      frame(fx - 5, fy + 3, 11, pierH, '#9c9584', ink);
      rect(fx - 3, fy + 5, 4, pierH - 4, '#d1cab8');
    }
    poly([
      [fn.x0 - 7, fn.y0 + 7], [fn.x1 - 7, fn.y1 + 7],
      [fn.x1 + 8, fn.y1 - 6], [fn.x0 + 8, fn.y0 - 6]
    ], '#c4bda8', ink);
    line(fn.x0 - 2, fn.y0 + 1, fn.x1 - 2, fn.y1 + 1, '#283042', 2);
    line(fn.x0 + 4, fn.y0 - 3, fn.x1 + 4, fn.y1 - 3, '#283042', 2);

    // Lower tunnel portal station resting directly on the stone arcade bastion (22px clear of church!)
    frame(314, 284, 30, 34, '#dfd8c7', ink);
    poly([[344, 284], [351, 280], [351, 314], [344, 318]], '#ada593', ink);
    poly([[311, 285], [329, 273], [348, 285]], '#993f31', ink);
    frame(319, 291, 16, 22, '#121624');

    // Varied irregular clusters of organic tufted hillside trees (zero equidistant clones!)
    const hillTrees = [
      [24, 272, 1.05, 0], [46, 276, 0.9, 1], [148, 292, 1.0, 2], [176, 288, 1.1, 0],
      [636, 295, 0.8, 1], [654, 294, 0.85, 0], [672, 296, 0.75, 2],
      [758, 293, 0.95, 1], [776, 291, 1.15, 0], [824, 294, 1.05, 2],
      [846, 296, 0.9, 0], [908, 295, 1.15, 1], [944, 296, 0.95, 2]
    ];
    for (let i = 0; i < hillTrees.length; i++) {
      const t = hillTrees[i];
      drawOrganicTuftTree(g, t[0], t[1], t[2], t[3]);
    }
  }

  function drawFullHeightSalzachAndSchwarzstrasse(g) {
    const { ctx, rect, frame, poly, oval, line, ink } = g;

    // 1. West-Bank Old Town ground base (y=384..720, x=0..riverLeftX(y))
    const westPoly = [[0, 384]];
    for (let y = 384; y <= 720; y += 28) {
      westPoly.push([round(riverLeftX(y)), y]);
    }
    westPoly.push([0, 720]);
    poly(westPoly, '#d4cbb8');
    poly([
      [590, 300], [round(riverLeftX(300)), 300],
      [round(riverLeftX(390)), 390], [590, 390]
    ], '#d8d0be');

    // 2. East-Bank Neustadt, Continuous Schwarzstrasse & Mirabell dry landmass (y=298..720)
    const eastPoly = [];
    for (let y = 298; y <= 720; y += 28) {
      eastPoly.push([round(riverRightX(y)), y]);
    }
    eastPoly.push([1280, 720], [1280, 298]);
    poly(eastPoly, '#dfd7c3');

    // 3. Distant river bend curving westward behind wooded shore (y=288..304)
    poly([
      [648, 288], [724, 288], [round(riverRightX(302)), 302], [round(riverLeftX(302)), 302]
    ], '#367c87');
    oval(650, 293, 32, 5, '#356140');

    // 4. FULL-HEIGHT Perspective-Curved Emerald Salzach River Channel (y=298..720!)
    for (let y = 298; y <= 720; y += 2) {
      const xl = round(riverLeftX(y));
      const xr = round(riverRightX(y));
      const span = Math.max(12, xr - xl);
      rect(xl, y, span, 2, '#255d69');
      rect(xl + 8, y, Math.max(4, span - 16), 2, '#38828b');
      if (span > 44) {
        rect(xl + 18, y, span - 36, 2, '#52a3a8');
      }
      if (span > 92) {
        rect(xl + 34, y, span - 68, 2, '#6ec0c2');
      }
    }
    for (let i = 0; i < 145; i++) {
      const t = hash(i, 41);
      const ry = 316 + round(t * 396);
      const xl = riverLeftX(ry) + 12;
      const xr = riverRightX(ry) - 16;
      if (xr <= xl + 14) continue;
      const rx = round(xl + hash(i, 17) * (xr - xl - 12));
      const rw = 4 + round(t * 9) + (i % 3) * 2;
      ctx.fillStyle = (i % 3 === 0) ? '#d4f6f9' : (i % 2 === 0 ? '#8ad8db' : '#21545e');
      ctx.fillRect(rx, ry, rw, 2);
    }

    // 5. Continuous 3D Dressed-Stone River Quay Embankments on BOTH Banks (y=306..720, zero stair-teeth!)
    const lCopingOut = [];
    const lWallTop = [];
    const lWater = [];
    const rWater = [];
    const rWallTop = [];
    const rQuayOut = [];
    for (let y = 306; y <= 720; y += 23) {
      const xl = round(riverLeftX(y));
      const xr = round(riverRightX(y));
      lCopingOut.push([xl - 12, y]);
      lWallTop.push([xl - 2, y]);
      lWater.push([xl + 6, y]);
      rWater.push([xr - 5, y]);
      rWallTop.push([xr + 4, y]);
      rQuayOut.push([xr + 20, y]);
    }
    poly(lWallTop.concat(lWater.slice().reverse()), '#8a8373', ink);
    poly(lCopingOut.concat(lWallTop.slice().reverse()), '#e3dccb', ink);
    poly(rWater.concat(rWallTop.slice().reverse()), '#b3ab98', ink);
    poly(rWallTop.concat(rQuayOut.slice().reverse()), '#e8e1d2', ink);
    for (let y = 316; y < 716; y += 14) {
      const xl = round(riverLeftX(y));
      const xr = round(riverRightX(y));
      line(xl - 1, y, xl + 5, y, '#6b6558', 1);
      line(xr - 4, y, xr + 3, y, '#8c8575', 1);
    }

    // 6. CONTINUOUS 2-Lane Schwarzstrasse Carriage Avenue (y=304..720 — ZERO dead-end walls!)
    const roadIn = [];
    const roadOut = [];
    for (let y = 304; y <= 720; y += 23) {
      const xr = round(riverRightX(y));
      roadIn.push([xr + 20, y]);
      roadOut.push([xr + 66, y]);
    }
    poly(roadIn.concat(roadOut.slice().reverse()), '#565d6e', ink);

    // 7. Distant 3-Arch Stone Vehicular Staatsbruecke CONNECTED via Asphalt T-Junction & Rathausbogen Gate!
    const sb = STAATSBRUECKE;
    // curved asphalt approach connecting Staatsbruecke directly into Schwarzstrasse!
    poly([
      [sb.x0 - 18, sb.y - 3], [round(riverRightX(304) + 66), sb.y - 3],
      [round(riverRightX(312) + 66), sb.y + 8], [sb.x0 - 18, sb.y + 4]
    ], '#565d6e', ink);
    // Stone bridge spandrel & 3 clipped stone arches underneath roadway
    frame(sb.x0 - 4, sb.y + 3, sb.x1 - sb.x0 + 8, 11, '#cfc7b4', ink);
    for (let a = 0; a < 3; a++) {
      const ax = sb.x0 + 16 + a * 31;
      rect(ax - 9, sb.y + 6, 18, 8, '#1d4952');
      rect(ax - 7, sb.y + 4, 14, 2, '#1d4952');
      if (a < 2) {
        frame(ax + 11, sb.y + 4, 9, 10, '#bfb7a4', ink);
      }
    }
    // Old Town Stone River-Gate Archway ("Rathausbogen") receiving Staatsbruecke traffic on west bank!
    frame(642, 286, 26, 28, '#e8e0cf', ink);
    poly([[640, 287], [655, 277], [670, 287]], '#9c4132', ink);
    frame(649, 295, 13, 18, '#1a202e');
    // Grounded catenary masts ON Staatsbruecke piers (zero wire floating in forest!)
    rect(sb.x0 + 2, sb.y - 16, 2, 14, '#2b3445');
    rect(sb.x1 - 2, sb.y - 16, 2, 14, '#2b3445');
    line(sb.x0 - 10, sb.y - 15, sb.x1 + 10, sb.y - 15, '#364154', 1);

    // Dashed yellow center line down full-height Schwarzstrasse (pausing at both crosswalks!)
    for (let yA = 318; yA < 708; yA += 22) {
      if ((yA >= 372 && yA <= 394) || (yA >= 584 && yA <= 638)) continue;
      const yB = yA + 11;
      line(round(riverRightX(yA) + 43), yA, round(riverRightX(yB) + 43), yB, '#ebd28a', 2);
    }
    // Zebra crosswalk #1 at Makartsteg east landing (y=378..390)
    for (let s = 0; s < 5; s++) {
      rect(round(riverRightX(384) + 24 + s * 8), 378, 5, 11, '#f2eee4');
    }
    // Zebra crosswalk #2 (Walkable!) connecting foreground Mozartsteg directly into Mirabell Gardens Gate!
    poly([
      [round(riverRightX(588) + 20), 588], [round(riverRightX(588) + 66), 588],
      [round(riverRightX(636) + 66), 636], [round(riverRightX(636) + 20), 636]
    ], '#686f80', ink);
    for (let wy = 593; wy <= 629; wy += 9) {
      rect(round(riverRightX(wy) + 25), wy, 36, 5, '#f5f1e8');
    }

    // 8. Left-Bank Rudolfskai Promenade & Riverside Iron Balustrade (pausing at Makartsteg & Mozartsteg!)
    poly([
      [626, 312], [round(riverLeftX(312)) - 12, 312],
      [round(riverLeftX(486)) - 12, 486], [626, 486]
    ], '#ddd5c3', ink);
    for (let y = 318; y <= 712; y += 18) {
      if ((y >= 402 && y <= 430) || (y >= 582 && y <= 642)) continue;
      const qx = round(riverLeftX(y) - 9);
      rect(qx, y - 7, 2, 8, '#232b3d');
      if (y + 18 <= 714 && !((y + 18 >= 402 && y + 18 <= 430) || (y + 18 >= 582 && y + 18 <= 642))) {
        line(qx, y - 5, round(riverLeftX(y + 18) - 9), y + 13, '#364054', 1);
      }
    }
    // Right-Bank Elisabethkai Railing (pausing at Makartsteg & Mozartsteg!)
    for (let y = 318; y <= 712; y += 18) {
      if ((y >= 372 && y <= 398) || (y >= 582 && y <= 642)) continue;
      const qx = round(riverRightX(y) + 6);
      rect(qx, y - 7, 2, 8, '#232b3d');
      if (y + 18 <= 714 && !((y + 18 >= 372 && y + 18 <= 398) || (y + 18 >= 582 && y + 18 <= 642))) {
        line(qx, y - 5, round(riverRightX(y + 18) + 6), y + 13, '#364054', 1);
      }
    }

    // 9. Mirabellufer Park Edge & Palace Lawn (between Schwarzstrasse & Mirabell Palace, y=304..490)
    poly([
      [round(riverRightX(304) + 67), 304], [1280, 304],
      [1280, 490], [round(riverRightX(490) + 67), 490]
    ], '#558c4b', ink);
    for (let ly = 312; ly < 486; ly += 10) {
      const lx = round(riverRightX(ly) + 82);
      rect(lx, ly, Math.max(8, 1278 - lx), 5, ((ly / 10) | 0) % 2 === 0 ? '#629c56' : '#4b7d42');
    }
    // Continuous east paved sidewalk along full-height Schwarzstrasse (y=304..720)
    const walkIn = [];
    const walkOut = [];
    for (let y = 304; y <= 720; y += 23) {
      const xr = round(riverRightX(y));
      walkIn.push([xr + 66, y]);
      walkOut.push([xr + 80, y]);
    }
    poly(walkIn.concat(walkOut.slice().reverse()), '#e6dfd0', ink);

    // Makartsteg crosswalk garden path into Mirabell forecourt
    poly([
      [round(riverRightX(378) + 79), 378], [966, 378],
      [966, 391], [round(riverRightX(391) + 79), 391]
    ], '#e8e0cf', ink);

    for (let y = 318; y <= 474; y += 26) {
      const hx = round(riverRightX(y) + 81);
      if (y !== 370 && y !== 396) {
        frame(hx, y, 10, 22, '#285232', ink);
        rect(hx + 2, y + 2, 6, 18, '#467d49');
      }
      frame(hx - 2, y - 3, 9, 9, '#ece6d8', ink);
    }
    const parkTrees = [
      [862, 332, 1.15, 1], [886, 366, 1.2, 2], [912, 418, 1.15, 1], [936, 462, 1.2, 2]
    ];
    for (let i = 0; i < parkTrees.length; i++) {
      const pt = parkTrees[i];
      drawOrganicTuftTree(g, pt[0], pt[1], pt[2], pt[3]);
    }

    // Upper Mirabell Palace Cream Limestone Forecourt extended up to y=418 so Mirabell's
    // angled 3/4 western side wall (y=422..432) rests 100% flush on dry stone (zero green gap!)
    poly([
      [944, 418], [1280, 418], [1280, 490], [956, 490]
    ], '#eae2cf', ink);
    for (let ty = 434; ty < 488; ty += 12) {
      line(956, ty, 1278, ty, '#d4cbb6', 1);
    }
  }

  function renderPass1(ctx, _mask, cfg) {
    renderShaderBackdrop(ctx);
    const g = PC.StreetKit.painter(ctx, cfg.palette);
    drawFullHeightSalzachAndSchwarzstrasse(g);
    drawHillsideBasilicaCablewayAndFunicular(g);
  }

  PC.SalzburgPasses.pass1 = renderPass1;
})(window);
