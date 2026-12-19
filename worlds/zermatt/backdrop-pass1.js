/* ==========================================================================
   World Pack: Zermatt, Switzerland — backdrop-pass1.js
   640x360 Offscreen ImageData Pixel Shader (upscaled 2x nearest-neighbor)
   powered by PixelCity.ShaderKit (ridge3 + fbm3 + 4x4 BAYER4 dithering):
   - Alpine twilight-to-rose sky, crisp stars, cirrus clouds
   - Monumental hooked Matterhorn Pyramid (shadowed North Face vs sunlit East Face)
   - Flanking Bernese/Valais snow ridges & natural jagged snowlines
   - Layered alpine cloud sea cradling the Matterhorn base
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  PC.ZermattPasses = PC.ZermattPasses || {};

  const SK = PC.ShaderKit;
  const { BAYER4, clamp, lerp, smoothstep, hash2, vnoise, fbm2, fbm3, ridge3, evalProfile, quantize } = SK;

  const W = 640;
  const H = 360;

  // Alpine twilight -> lavender -> rose-mauve -> warm sunset apricot horizon
  const SKY_PAL = [
    [ 22,  27,  46], // #161b2e deep zenith
    [ 34,  43,  74], // #222b4a crisp alpine indigo
    [ 52,  61, 102], // #343d66 high twilight blue
    [ 84,  76, 118], // #544c76 violet dusk
    [130,  92, 126], // #825c7e muted alpine plum
    [176, 114, 128], // #b07280 dusty rose
    [216, 144, 126], // #d8907e coral-peach
    [244, 184, 144]  // #f4b890 warm golden-rose horizon
  ];

  const CLOUD_PAL = [
    [ 92,  86, 122],
    [144, 122, 148],
    [206, 166, 166],
    [244, 210, 196],
    [255, 240, 224]
  ];

  // Matterhorn left icy-blue shadowed North Face
  const MH_NORTH_PAL = [
    [ 24,  34,  58], // #18223a deep abyss granite
    [ 38,  52,  84], // #263454 cold granite shadow
    [ 60,  80, 118], // #3c5076 blue-slate ridge rock
    [106, 134, 174], // #6a86ae frosty blue shadow snow
    [156, 186, 218], // #9cbada crisp twilight snow
    [206, 226, 245]  // #cee2f5 edge frost highlight
  ];

  // Matterhorn right craggy sunlit East Face
  const MH_EAST_PAL = [
    [ 44,  46,  68], // #2c2e44 warm slate crevice
    [ 78,  72,  92], // #4e485c exposed granite
    [122, 108, 122], // #7a6c7a dusk-warmed rock
    [178, 164, 172], // #b2a4ac frosty granite-snow transition
    [224, 218, 226], // #e0dae2 alpine snow
    [250, 238, 232]  // #faeee8 sunlit snow crest
  ];

  // Distant flanking alpine snow peaks (Dent Blanche / Breithorn / Monte Rosa)
  const FAR_PEAK_PAL = [
    [ 46,  56,  86],
    [ 74,  88, 122],
    [122, 138, 172],
    [178, 190, 214],
    [226, 226, 236]
  ];

  // Cloud sea billowing along valley floor behind viaduct
  const SEA_PAL = [
    [ 86,  98, 134],
    [126, 138, 172],
    [174, 180, 206],
    [216, 212, 226],
    [244, 232, 228]
  ];

  // Iconic hooked asymmetric Matterhorn silhouette in 640x360 space
  const MH_LEFT_Y = [
    [150, 224], [182, 202], [216, 176], [244, 146],
    [268, 114], [286,  82], [302,  52], [314,  34], [324,  26]
  ];
  const MH_RIGHT_Y = [
    [324,  26], [334,  34], [344,  54], [358,  78],
    [378, 104], [404, 132], [434, 162], [468, 190], [504, 222]
  ];
  // Sharp central Hornli Ridge curving subtly down-left from tip (324, 26)
  const HORNLI_X_OF_Y = [
    [ 26, 324], [ 52, 322], [ 84, 318], [122, 311],
    [164, 302], [202, 290], [232, 276]
  ];

  const FAR_LEFT_PEAK_Y = [
    [  0, 178], [ 42, 162], [ 76, 140], [114, 128], [148, 148], [192, 168], [238, 192]
  ];
  const FAR_RIGHT_PEAK_Y = [
    [418, 192], [456, 162], [496, 136], [534, 148], [568, 124], [608, 142], [640, 158]
  ];

  const CIRRUS_BANDS = [
    [ 78,  34, 86, 10, 0.85],
    [194,  54, 78, 11, 0.80],
    [474,  42, 92, 12, 0.90],
    [566,  72, 74, 10, 0.78]
  ];

  function evalMatterhornTop(x) {
    if (x < 150 || x > 504) return 999;
    const base = x <= 324 ? evalProfile(MH_LEFT_Y, x) : evalProfile(MH_RIGHT_Y, x);
    // Crisp craggy silhouette tooth from ridge3
    const crag = (ridge3(x * 0.085, 2.7) - 0.5) * 4.6;
    const distTip = Math.abs(x - 324);
    const tipLock = smoothstep(0, 12, distTip);
    return base - crag * tipLock;
  }

  function drawSummitLandmarks(ctx, cfg) {
    const g = PC.StreetKit.painter(ctx, cfg.palette);
    const { rect, frame, poly, line, sign, ink } = g;

    // 1. Hornli Hut mountaineering refuge perched on Matterhorn lower-right shoulder (~802, 260)
    const hx = 786;
    const hy = 256;
    // Stone terrace plinth anchored firmly into granite slope
    frame(hx - 4, hy + 12, 34, 8, '#555b70', ink);
    frame(hx, hy, 26, 13, '#6e4a38', ink);
    rect(hx + 2, hy + 2, 22, 3, '#4f3326');
    rect(hx + 4, hy + 5, 4, 4, '#ffd87a');
    rect(hx + 11, hy + 5, 4, 4, '#ffd87a');
    rect(hx + 18, hy + 5, 4, 4, '#ffae54');
    // Steep snow-dusted refuge roof & Swiss flag
    poly([[hx - 3, hy + 1], [hx + 13, hy - 9], [hx + 29, hy + 1]], '#474e63', ink);
    poly([[hx - 2, hy], [hx + 13, hy - 10], [hx + 28, hy], [hx + 26, hy + 2], [hx + 13, hy - 7], [hx, hy + 2]], '#eef5fc');
    line(hx + 30, hy + 12, hx + 30, hy - 10, ink, 1);
    rect(hx + 31, hy - 9, 8, 6, '#c9342b');
    rect(hx + 34, hy - 8, 2, 4, '#ffffff');
    rect(hx + 33, hy - 7, 4, 2, '#ffffff');
    sign(hx + 13, hy - 18, 'HORNLI', '#2b3347', '#fff2c2', 1);

    // 2. Kulmhotel Gornergrat Twin-Dome Observatory crowning right peak (~1136, 248)
    const kx = 1094;
    const ky = 248;
    // Terraced granite summit wall anchored solidly down into peak slopes
    frame(kx - 4, ky + 20, 92, 34, '#5c647a', ink);
    rect(kx, ky + 22, 84, 3, '#7b859e');
    // Subtle dark granite buttress stepping onto left/right snow shoulders
    poly([[kx - 14, ky + 54], [kx - 4, ky + 32], [kx - 4, ky + 54]], '#4d556b');
    poly([[kx + 98, ky + 54], [kx + 88, ky + 32], [kx + 88, ky + 54]], '#4d556b');
    // Main historic stone hotel body with glowing golden windows
    frame(kx + 14, ky + 2, 56, 20, '#8d92a6', ink);
    rect(kx + 16, ky + 4, 52, 4, '#dce8f5'); // snow cornice
    for (let wx = kx + 19; wx <= kx + 61; wx += 8) {
      rect(wx, ky + 10, 4, 4, '#ffd87a');
      rect(wx, ky + 16, 4, 4, '#ffae54');
    }
    // Left & Right octagonal observatory towers + metallic silver domes
    const domes = [kx + 6, kx + 78];
    for (let i = 0; i < 2; i++) {
      const dx = domes[i];
      frame(dx - 8, ky - 2, 16, 24, '#798199', ink);
      rect(dx - 3, ky + 6, 6, 5, '#ffd87a');
      // Curved stepped silver pixel observatory dome
      rect(dx - 9, ky - 5, 18, 4, ink);
      rect(dx - 8, ky - 4, 16, 3, '#b8c4d9');
      rect(dx - 7, ky - 9, 14, 5, ink);
      rect(dx - 6, ky - 8, 12, 4, '#d4dfee');
      rect(dx - 4, ky - 11, 8, 3, '#f0f5fc');
      // Shutter slit & high-altitude beacon mast
      rect(dx - 1, ky - 10, 2, 8, '#2b3347');
      line(dx, ky - 11, dx, ky - 19, ink, 1);
      rect(dx - 1, ky - 20, 2, 2, '#ff6854');
    }
    sign(kx + 42, ky - 8, 'KULM', '#8f2226', '#fff5e0', 1);
  }

  function renderPass1(ctx, _mask, cfg) {
    const off = document.createElement('canvas');
    off.width = W;
    off.height = H;
    const octx = off.getContext('2d');
    const img = octx.createImageData(W, H);
    const data = img.data;

    // Precompute profiles & export East-Face bounds for live Alpenglow wash in effects.js
    const mhTop = new Float32Array(W);
    const ridgeX = new Float32Array(H);
    const farLeftY = new Float32Array(W);
    const farRightY = new Float32Array(W);

    for (let x = 0; x < W; x++) {
      mhTop[x] = evalMatterhornTop(x);
      farLeftY[x] = x <= 238 ? evalProfile(FAR_LEFT_PEAK_Y, x) + (ridge3(x * 0.06, 4.1) - 0.5) * 4.0 : 999;
      farRightY[x] = x >= 418 ? evalProfile(FAR_RIGHT_PEAK_Y, x) + (ridge3(x * 0.06, 8.3) - 0.5) * 4.5 : 999;
    }
    for (let y = 0; y < H; y++) {
      const baseRx = evalProfile(HORNLI_X_OF_Y, y);
      ridgeX[y] = baseRx + (fbm2(y * 0.07, 3.2) - 0.5) * 5.2;
    }

    // Export compact 1280x720 east-face scanline rows (y=52..410 step 2) for Zero-GC live Alpenglow
    const eastRows = new Int16Array(180 * 3); // [y, xStart, xEnd]
    let eastCount = 0;

    for (let y = 0; y < H; y++) {
      const by4 = (y & 3) << 2;
      const skyT = clamp(y / 212, 0, 1);
      const rxAtY = ridgeX[y];
      let rowEastMin = 9999;
      let rowEastMax = -1;

      for (let x = 0; x < W; x++) {
        const bayer = BAYER4[by4 | (x & 3)];
        const pIdx = (y * W + x) << 2;

        // 1. Base twilight alpine sky + subtle low sunset glow around Matterhorn
        let glowBoost = 0;
        if (y > 40 && y < 220) {
          const dx = (x - 420) / 195;
          const dy = (y - 168) / 96;
          const d2 = dx * dx + dy * dy;
          if (d2 < 1.0) glowBoost = (1.0 - d2) * (1.0 - d2) * 0.19;
        }
        let col = quantize(SKY_PAL, clamp(skyT + glowBoost, 0, 1), bayer, 0.42);

        // Crisp upper sky stars
        if (y < 96 && hash2(x, y) > 0.9968 && (x < 280 || x > 370 || y < 24)) {
          col = (x + y) % 3 === 0 ? [255, 248, 224] : [214, 226, 250];
        }

        // Painterly high-altitude cirrus clouds
        if (y < 126) {
          let cSum = 0;
          for (let c = 0; c < CIRRUS_BANDS.length; c++) {
            const b = CIRRUS_BANDS[c];
            const dx = (x - b[0]) / b[2];
            const dy = (y - b[1]) / b[3];
            const d2 = dx * dx + dy * dy;
            if (d2 < 1.25) {
              const n = fbm3(x * 0.048 + 4.1, y * 0.11 + 1.9);
              const w = (1.0 - d2 / 1.25) * b[4] + (n - 0.5) * 0.58;
              if (w > cSum) cSum = w;
            }
          }
          if (cSum > 0.34) {
            const lit = clamp((cSum - 0.32) * 1.45 + (1 - y / 140) * 0.25, 0, 1);
            col = quantize(CLOUD_PAL, lit, bayer, 0.32);
          }
        }

        // 2. Flanking distant alpine snow peaks (Dent Blanche / Breithorn)
        const flTop = farLeftY[x];
        const frTop = farRightY[x];
        if (y >= flTop && y < 245 && x < 238) {
          const depth = clamp((y - flTop) / 72, 0, 1);
          const r = ridge3(x * 0.045, y * 0.062);
          const rx = ridge3((x + 2.0) * 0.045, y * 0.062);
          const slopeLit = clamp((rx - r) * 2.4 + 0.55 - depth * 0.32, 0, 1);
          const snowBoost = r > 0.56 ? 0.22 : 0;
          col = quantize(FAR_PEAK_PAL, clamp(slopeLit + snowBoost, 0, 1), bayer, 0.28);
        }
        if (y >= frTop && y < 245 && x >= 418) {
          const depth = clamp((y - frTop) / 76, 0, 1);
          const r = ridge3(x * 0.042 + 7.1, y * 0.060 + 2.3);
          const rx = ridge3((x + 2.0) * 0.042 + 7.1, y * 0.060 + 2.3);
          const slopeLit = clamp((rx - r) * 2.6 + 0.62 - depth * 0.28, 0, 1);
          const snowBoost = r > 0.52 ? 0.24 : 0;
          col = quantize(FAR_PEAK_PAL, clamp(slopeLit + snowBoost, 0, 1), bayer, 0.28);
        }

        // 3. MONUMENTAL HOOKED MATTERHORN PYRAMID (Hornli Ridge split!)
        const mTop = mhTop[x];
        if (y >= mTop && y < 246) {
          const hNorm = clamp((y - 26) / 196, 0, 1);
          const isEast = x >= rxAtY;

          // Anisotropic rock strata + sharp ridge3 crags
          const px = x * 0.056 + (isEast ? 0.0 : 12.7);
          const py = y * 0.068 - hNorm * 0.9;
          const h0 = ridge3(px, py) * 0.64 + fbm3(px * 1.4, py * 1.4) * 0.36;
          const hx = ridge3(px + 0.11, py) * 0.64 + fbm3((px + 0.11) * 1.4, py * 1.4) * 0.36;
          const hy = ridge3(px, py + 0.14) * 0.64 + fbm3(px * 1.4, (py + 0.14) * 1.4) * 0.36;

          // Diagonal directional key light from upper-right sunset
          const gradX = hx - h0;
          const gradY = hy - h0;
          const snowNoise = fbm3(x * 0.072 + 5.1, y * 0.088 + 9.4);

          if (!isEast) {
            // North Face: cold dramatic blue-indigo granite + wind-scoured snow veins
            let lit = 0.28 + gradX * 2.6 - gradY * 1.8;
            // Ridge rim light along Hornli edge
            const distRidge = rxAtY - x;
            if (distRidge < 4) lit += (4 - distRidge) * 0.14;
            // Natural jagged snowline & perched glacier ice ledges
            const ledgeMask = smoothstep(0.56, 0.72, h0) * 0.42 +
                              smoothstep(0.62, 0.78, snowNoise) * 0.38;
            const upperCap = smoothstep(0.38, 0.0, hNorm) * 0.35;
            lit = clamp(lit + ledgeMask * 0.55 + upperCap, 0, 1);
            col = quantize(MH_NORTH_PAL, lit, bayer, 0.26);
          } else {
            // East Face: warm sunlit granite crags + thick snow gullies (Alpenglow target!)
            let lit = 0.48 + gradX * 3.1 - gradY * 2.2;
            const distRidge = x - rxAtY;
            if (distRidge < 5) lit += (5 - distRidge) * 0.09;
            // Natural snow strata clinging to ledges & summit shoulder
            const snowCouloir = smoothstep(0.46, 0.66, h0) * 0.44 +
                                smoothstep(0.48, 0.68, snowNoise) * 0.42 +
                                smoothstep(0.34, 0.0, hNorm) * 0.32;
            // Lower jagged snowline transition
            const lowerSnowline = smoothstep(0.76, 0.96, hNorm + (snowNoise - 0.5) * 0.26) * 0.28;
            lit = clamp(lit + snowCouloir * 0.54 + lowerSnowline, 0, 1);
            col = quantize(MH_EAST_PAL, lit, bayer, 0.25);

            // Track sunlit East-Face bright pixels for dynamic Alpenglow overlay
            if ((y & 0) === 0 && lit > 0.42) {
              if (x < rowEastMin) rowEastMin = x;
              if (x > rowEastMax) rowEastMax = x;
            }
          }

          // Crisp 1px dark ridge silhouette separation along top edge & Hornli spine
          if (y - mTop < 1.1) {
            col = isEast ? [246, 232, 224] : [132, 162, 198];
          } else if (Math.abs(x - rxAtY) < 1.0 && y < 228) {
            col = [34, 42, 66];
          }
        }

        // 4. Layered Painterly Alpine Cloud Sea cradling the lower slopes (y=168..236)
        if (y >= 164 && y < 248) {
          const seaBase = 178 + Math.sin(x * 0.017) * 8 + Math.cos(x * 0.041) * 4;
          const nBig = fbm3(x * 0.028 + 1.4, y * 0.068 + 2.8);
          const nFine = fbm2(x * 0.095 + 8.3, y * 0.14 + 4.1);
          const topEdge = seaBase + (nBig - 0.5) * 26 + (nFine - 0.5) * 10;
          if (y >= topEdge) {
            const depth = clamp((y - topEdge) / 38, 0, 1);
            const cloudLit = clamp(0.84 - depth * 0.56 + (nFine - 0.5) * 0.28, 0, 1);
            col = quantize(SEA_PAL, cloudLit, bayer, 0.30);
          }
        }

        data[pIdx] = col[0];
        data[pIdx + 1] = col[1];
        data[pIdx + 2] = col[2];
        data[pIdx + 3] = 255;
      }

      if (y >= 26 && y < 176 && rowEastMax >= rowEastMin) {
        eastRows[eastCount * 3] = y * 2;
        eastRows[eastCount * 3 + 1] = rowEastMin * 2;
        eastRows[eastCount * 3 + 2] = rowEastMax * 2;
        eastCount += 1;
      }
    }

    octx.putImageData(img, 0, 0);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(off, 0, 0, W * 2, H * 2);
    off.width = 0;
    off.height = 0;

    // Crisp 1280x720 high-altitude summit landmarks (Hornli Hut & Kulmhotel Observatory)
    if (cfg && PC.StreetKit) {
      drawSummitLandmarks(ctx, cfg);
    }

    // Export East-Face scanline spans for crisp Zero-GC live Alpenglow bloom
    PC.ZermattPasses.eastRows = eastRows;
    PC.ZermattPasses.eastCount = eastCount;
  }

  PC.ZermattPasses.pass1 = renderPass1;
})(window);
