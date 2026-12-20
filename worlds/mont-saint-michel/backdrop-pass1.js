/* ==========================================================================
   World Pack: Mont-Saint-Michel, France — backdrop-pass1.js
   Track B: Monumental Landmark — Normandy golden-to-indigo twilight sky,
   sculpted sunlit-rim Atlantic cumulus clouds framing the Abbey spire,
   distant Normandy coastline silhouettes, luminous wet tidal mirror flats
   and rippling bay channels, inverted ripple-warped island & spire reflection
   with warm golden window glints, and rugged Normandy granite island pedestal.
   640x360 offscreen pixel-shader render (upscaled 2x nearest-neighbor)
   powered by PixelCity.ShaderKit (ridge3 + fbm3 + 4x4 BAYER4 dithering).
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity = global.PixelCity || {};
  PC.MontSaintMichelPasses = PC.MontSaintMichelPasses || {};

  const SK = PC.ShaderKit;
  const { BAYER4, clamp, lerp, smoothstep, hash2, vnoise, fbm2, fbm3, ridge3, quantize } = SK;

  const W = 640;
  const H = 360;
  const HORIZON_Y = 408;          // 1280x720 locked horizon
  const HORIZON_BUF_Y = 204;      // 640x360 buffer horizon

  // --------------------------------------------------------------------------
  // Palettes (all RGB integer triplets, zero alpha strings)
  // --------------------------------------------------------------------------

  // Deep royal indigo -> dusty violet-rose -> luminous sunset apricot-gold
  const SKY_PAL = [
    [ 20,  29,  66], // 0  #141d42 deep royal indigo zenith
    [ 28,  39,  84], // 1
    [ 38,  52, 104], // 2  #263468 royal indigo
    [ 56,  54, 106], // 3
    [ 78,  56, 106], // 4
    [108,  63, 107], // 5  #6c3f6b dusty violet-rose
    [142,  74, 100], // 6
    [184,  90,  92], // 7  #b85a5c rose-crimson band
    [214, 118,  86], // 8
    [239, 154,  80], // 9  #ef9a50 sunset apricot
    [249, 188, 106], // 10
    [255, 216, 132], // 11 #ffd884 warm horizon gold
    [255, 242, 184]  // 12 #fff2b8 soft solar horizon glow
  ];

  // Sculpted Atlantic cumulus clouds: slate-indigo crown -> coral-apricot-gold belly
  const CLOUD_PAL = [
    [ 28,  36,  72], // 0 deep slate-indigo crown shadow
    [ 44,  52,  92], // 1 cool twilight slate
    [ 72,  64, 104], // 2 dusty plum mid
    [118,  76, 106], // 3 violet-rose rim
    [176,  96,  96], // 4 coral underside
    [224, 136,  88], // 5 apricot rim
    [250, 186, 110], // 6 sunlit gold belly
    [255, 232, 162]  // 7 incandescent solar lip
  ];

  // Distant Normandy coastline misty violet-blue silhouette
  const COAST_PAL = [
    [ 44,  48,  82],
    [ 58,  58,  96],
    [ 78,  66, 106],
    [104,  76, 108]
  ];

  // Normandy bay rippling indigo-teal water channels
  const CHANNEL_PAL = [
    [ 18,  30,  54], // 0 deep bay trough
    [ 26,  43,  76], // 1 #1a2b4c indigo-teal water
    [ 35,  58,  92], // 2
    [ 45,  74, 110], // 3 #2d4a6e mid channel steel-blue
    [ 74,  76, 104], // 4 twilight plum sheen
    [110,  90, 104], // 5 #6e5a68 rose-slate glint
    [164, 112,  92], // 6 warm dusk reflection
    [212, 136,  88], // 7 #d48858 apricot ripple
    [245, 198, 120]  // 8 #f5c678 golden shimmer
  ];

  // Wet tidal mirror sandbar tint (rich twilight gold/rose/indigo blend)
  const SAND_PAL = [
    [ 34,  38,  64],
    [ 54,  48,  72],
    [ 86,  62,  76],
    [126,  82,  80],
    [176, 114,  82],
    [218, 152, 102],
    [246, 198, 132]
  ];

  // Granite tidal island cliff palettes
  const GRANITE_LIT_PAL = [
    [ 48,  42,  54],
    [ 74,  60,  66],
    [108,  82,  78],
    [146, 106,  88],
    [188, 136,  98],
    [226, 168, 114]
  ];

  const GRANITE_SHADE_PAL = [
    [ 18,  20,  34],
    [ 26,  28,  46],
    [ 38,  40,  60],
    [ 54,  54,  74],
    [ 74,  68,  86],
    [ 98,  84,  98]
  ];

  // Dark mossy seaweed tidal rim anchoring rock into bay
  const KELP_PAL = [
    [ 14,  20,  26],
    [ 20,  30,  32],
    [ 30,  44,  38],
    [ 44,  58,  44],
    [ 64,  72,  48]
  ];

  // Cloud puff definitions [cx, cy, rx, ry] in 640x360 buffer coordinates
  // Upper-left bank: x=0..230, y=10..110 (0..460, 20..220 in 1280x720)
  // Upper-right bank: x=430..640, y=17..120 (860..1280, 35..240 in 1280x720)
  // Spire open framing zone: x=280..405, y=5..90 (560..810, 10..180 in 1280x720)
  const CLOUD_PUFFS_LEFT = [
    [ 18,  46, 60, 30],
    [ 68,  34, 54, 27],
    [122,  44, 52, 26],
    [168,  60, 44, 21],
    [204,  78, 30, 15],
    [ 36,  78, 66, 22],
    [104,  82, 58, 20],
    [158,  92, 42, 16],
    [ 80,  62, 48, 22],
    [ 12,  94, 46, 15]
  ];

  const CLOUD_PUFFS_RIGHT = [
    [458,  84, 32, 16],
    [496,  66, 46, 22],
    [548,  52, 58, 28],
    [606,  48, 66, 32],
    [486,  92, 44, 16],
    [544,  88, 60, 21],
    [608,  94, 64, 23],
    [572,  70, 52, 22],
    [632,  74, 48, 24]
  ];

  // Reflected abbey + spire silhouette profile helper (normalized height above waterline)
  // Buffer span x=220..470 (440..940 in 1280x720), spire peak centered at x=342 (684)
  function evalMontSilhouetteHeight(bx) {
    if (bx < 224 || bx > 466) return 0;

    // Wide fortified island base & village tiers
    let h = 0;
    const baseLeft = smoothstep(224, 250, bx);
    const baseRight = smoothstep(466, 438, bx);
    h = Math.max(h, baseLeft * baseRight * 22);

    // Lower terraced medieval village rampart slopes
    const vMid = smoothstep(242, 284, bx) * smoothstep(446, 404, bx);
    h = Math.max(h, vMid * 42);

    // Abbey upper block & buttressed nave
    const abbey = smoothstep(292, 314, bx) * smoothstep(392, 368, bx);
    h = Math.max(h, abbey * 62);

    // Stepped gothic transept & bell tower core
    const towerDist = Math.abs(bx - 342);
    if (towerDist < 22) {
      h = Math.max(h, 68 + (1.0 - towerDist / 22) * 14);
    }

    // Slender iconic Abbey spire reaching down to y ~ 345 when inverted
    if (towerDist < 8) {
      h = Math.max(h, 80 + (1.0 - towerDist / 8) * 18);
    }
    if (towerDist < 2.2) {
      h = Math.max(h, 96 + (1.0 - towerDist / 2.2) * 4);
    }

    // Subtle organic parapet variation on village flanks
    if (bx > 235 && bx < 455) {
      h += Math.sin(bx * 0.42) * 1.4 + Math.cos(bx * 0.91) * 0.9;
    }

    return h;
  }

  // Zero-GC RGB linear mix with 4x4 Bayer dithering
  function mixRgbDither(out, a, b, t, bayer) {
    const dt = clamp(t + bayer * 0.14, 0, 1);
    out[0] = (lerp(a[0], b[0], dt) + 0.5) | 0;
    out[1] = (lerp(a[1], b[1], dt) + 0.5) | 0;
    out[2] = (lerp(a[2], b[2], dt) + 0.5) | 0;
  }

  // Evaluate cloud density for one puff group
  function evalCloudDensity(x, y, puffs, nSeed) {
    let dMax = 0;
    for (let i = 0; i < puffs.length; i++) {
      const p = puffs[i];
      const dx = (x - p[0]) / p[2];
      const dy = (y - p[1]) / p[3];
      const r2 = dx * dx + dy * dy;
      if (r2 < 1.35) {
        const w = 1.0 - Math.sqrt(r2);
        if (w > dMax) {
          dMax = w;
        } else if (w > 0) {
          dMax = dMax + w * 0.24;
        }
      }
    }
    if (dMax <= 0.001) return 0;

    // Billowing cumulus displacement using fbm3
    const n1 = fbm3(x * 0.055 + nSeed, y * 0.072 + 3.1);
    const n2 = vnoise(x * 0.12 + 11.4, y * 0.14 + nSeed * 1.7);
    const edge = dMax + (n1 - 0.46) * 0.42 + (n2 - 0.5) * 0.12;
    return clamp(edge, 0, 1.5);
  }

  // Precompute skyline profiles into reusable typed arrays
  function buildCoastTop(arr) {
    for (let x = 0; x < W; x++) {
      let cy = 212; // hidden under horizon
      if (x < 176) {
        // Far-left misty Normandy headland (0..340 -> 0..170)
        const fade = smoothstep(176, 128, x);
        const ridge = fbm2(x * 0.028 + 3.4, 1.7) * 5.2 + vnoise(x * 0.09, 5.2) * 1.6;
        cy = lerp(HORIZON_BUF_Y + 2, 198.5 + (1.0 - fade) * 5.5 - ridge * 0.65, fade);
      } else if (x > 484) {
        // Far-right Normandy distant coast (980..1280 -> 490..640)
        const fade = smoothstep(484, 536, x);
        const ridge = fbm2(x * 0.026 + 17.8, 2.3) * 4.8 + vnoise(x * 0.085, 8.9) * 1.5;
        cy = lerp(HORIZON_BUF_Y + 2, 199.0 + (1.0 - fade) * 5.0 - ridge * 0.6, fade);
      }
      arr[x] = cy;
    }
  }

  // Precompute granite tidal island pedestal top & tidal base rim
  // Locked range: x=410..960, y=385..510 -> buffer x=205..480, y=192..255
  function buildIslandProfile(topArr, botArr) {
    for (let x = 0; x < W; x++) {
      if (x < 204 || x > 486) {
        topArr[x] = 999;
        botArr[x] = -1;
        continue;
      }

      // Asymmetric iconic rock profile: steeper sunlit western crag, broader eastern flank
      const u = (x - 205) / 281; // 0..1
      const arch = Math.sin(clamp(u, 0, 1) * Math.PI);
      const shoulderL = smoothstep(0.0, 0.24, u);
      const shoulderR = smoothstep(1.0, 0.72, u);
      const rockCrag = (ridge3(x * 0.068 + 4.2, 2.1) - 0.5) * 11.5;
      const micro = (vnoise(x * 0.19 + 9.7, 3.3) - 0.5) * 3.8;

      // Pedestal crown spans y=214..232 with rugged buttresses rising to y=198..208 on flanks
      let topY = 247 - arch * 26 - shoulderL * shoulderR * 12 + rockCrag + micro;

      // Iconic steeper left granite crag shoulder
      const cragL = Math.exp(-((u - 0.24) * (u - 0.24)) / 0.012);
      topY -= cragL * 11;

      // Right rampart bastion rock outcrop extending firmly under eastern wall (x=445..479)
      const cragR = Math.exp(-((u - 0.76) * (u - 0.76)) / 0.018);
      topY -= cragR * 8;
      const eastBastion = smoothstep(0.80, 0.90, u) * smoothstep(1.0, 0.95, u);
      topY -= eastBastion * 5.5;

      // Central slight saddle flattening where Pass 2 Abbey/village anchors cleanly
      const centerFlat = Math.exp(-((u - 0.50) * (u - 0.50)) / 0.045);
      topY = lerp(topY, 210 + rockCrag * 0.35, centerFlat * 0.45);

      // Gentle curving wet shoreline base dipping into waterline (extended under x=445..479)
      const shoreCurve = Math.sin(clamp(u, 0, 1) * Math.PI);
      const shoreNoise = (fbm2(x * 0.095 + 13.1, 7.4) - 0.5) * 3.0;
      const eastAnchor = smoothstep(0.80, 0.92, u) * smoothstep(1.0, 0.96, u) * 7.5;
      const botY = 246 + shoreCurve * 9.5 + eastAnchor + shoreNoise;

      topArr[x] = clamp(topY, 193, 252);
      botArr[x] = clamp(botY, topArr[x] + 2, 258);
    }
  }

  function renderPass1(ctx) {
    const off = document.createElement('canvas');
    off.width = W;
    off.height = H;
    const octx = off.getContext('2d');
    const img = octx.createImageData(W, H);
    const data = img.data;

    // Precompute profiles & sky reflection cache (Zero-GC inside render loop)
    const coastTop = new Float32Array(W);
    const islandTop = new Float32Array(W);
    const islandBot = new Float32Array(W);
    buildCoastTop(coastTop);
    buildIslandProfile(islandTop, islandBot);

    const skyCacheH = HORIZON_BUF_Y + 4;
    const skyCache = new Uint8Array(W * skyCacheH * 3);

    const col = [0, 0, 0];
    const tmpA = [0, 0, 0];
    const tmpB = [0, 0, 0];
    const solarGlowCol = [255, 242, 184];
    const apricotCol = [245, 168, 92];
    const starColA = [248, 244, 224];
    const starColB = [212, 226, 255];
    const rimGoldCol = [255, 206, 128];
    const rimMistCol = [96, 82, 114];
    const reflDarkCol = [24, 26, 46];
    const reflMidCol = [48, 42, 66];
    const glintWarmA = [255, 184, 77];  // #ffb84d
    const glintWarmB = [255, 224, 130]; // #ffe082

    // Solar glow anchor (left-center horizon: x=280..540, y=340..405 -> buf 140..270, 170..202)
    const sunX = 202;
    const sunY = 194;

    // ========================================================================
    // PASS A: Sky, Twilight Stars, Atlantic Cumulus Clouds & Distant Coastline
    // ========================================================================
    for (let y = 0; y < skyCacheH; y++) {
      const sy = y / HORIZON_BUF_Y; // 0 zenith -> 1 horizon
      // Slightly exponential twilight curve keeps top deep royal indigo longer
      const gradT = Math.pow(clamp(sy, 0, 1), 1.28);

      for (let x = 0; x < W; x++) {
        const bayer = BAYER4[((y & 3) << 2) | (x & 3)];

        // Subtle atmospheric lateral warmth shift toward left solar horizon
        const dxSun = (x - sunX) / 230;
        const dySun = (y - sunY) / 96;
        const sunDist2 = dxSun * dxSun + dySun * dySun;
        const sunGlow = Math.exp(-sunDist2 * 1.15);
        const sunCore = Math.exp(-((x - sunX) * (x - sunX)) / 3600 - ((y - sunY) * (y - sunY)) / 420);

        const skyT = clamp(gradT + sunGlow * 0.14 - (x / W) * 0.045, 0, 1);
        const sq = quantize(SKY_PAL, skyT, bayer, 0.72);
        col[0] = sq[0];
        col[1] = sq[1];
        col[2] = sq[2];

        // Soft solar horizon glow (#fff2b8 / #ffd884)
        if (sunGlow > 0.06) {
          mixRgbDither(col, col, apricotCol, sunGlow * 0.44, bayer);
        }
        if (sunCore > 0.08) {
          mixRgbDither(col, col, solarGlowCol, sunCore * 0.72, bayer);
        }

        // Faint high-altitude cirrus streaks in mid-upper sky (outside spire box)
        let cirrusMask = 0;
        if (y > 46 && y < 146 && (x < 270 || x > 420)) {
          const warp = fbm2(x * 0.015 + 2.3, y * 0.08 + 1.1);
          const band = fbm2(x * 0.022 + warp * 1.6, y * 0.16 + 4.7);
          const envY = Math.sin(clamp((y - 46) / 100, 0, 1) * Math.PI);
          cirrusMask = smoothstep(0.60, 0.80, band) * envY * 0.42;
          if (cirrusMask > 0.02) {
            const cLit = clamp(sy * 0.9 + (sunGlow * 0.4), 0, 1);
            const cQ = quantize(CLOUD_PAL, lerp(0.32, 0.86, cLit), bayer, 0.65);
            mixRgbDither(col, col, cQ, cirrusMask, bayer);
          }
        }

        // Sculpted sunlit-rim Atlantic cumulus banks (upper-left & upper-right)
        let cloudD = 0;
        if (x < 260 && y < 122) {
          cloudD = evalCloudDensity(x, y, CLOUD_PUFFS_LEFT, 5.3);
        } else if (x > 410 && y < 128) {
          cloudD = evalCloudDensity(x, y, CLOUD_PUFFS_RIGHT, 17.9);
        }

        // Keep iconic Abbey spire sky completely crisp and clear (x=280..405, y=5..90)
        if (x >= 274 && x <= 412 && y <= 96) {
          const keepOpen = smoothstep(274, 286, x) * smoothstep(412, 398, x) * smoothstep(96, 80, y);
          cloudD *= (1.0 - keepOpen);
        }

        if (cloudD > 0.24) {
          // Sample vertical light gradient so crowns are slate-indigo and bellies burn gold/coral
          const dBelow = (x < 260)
            ? evalCloudDensity(x + 2, y + 7, CLOUD_PUFFS_LEFT, 5.3)
            : evalCloudDensity(x - 2, y + 7, CLOUD_PUFFS_RIGHT, 17.9);
          const dAbove = (x < 260)
            ? evalCloudDensity(x - 2, y - 6, CLOUD_PUFFS_LEFT, 5.3)
            : evalCloudDensity(x + 2, y - 6, CLOUD_PUFFS_RIGHT, 17.9);

          const underRim = clamp((cloudD - dBelow) * 1.45, 0, 1);
          const crownShade = clamp((cloudD - dAbove) * 0.9, 0, 1);
          const sunFacing = smoothstep(20, 110, y) * (x < 260 ? 1.0 : 0.86);
          const lit = clamp(0.18 + underRim * 0.68 * sunFacing + (1.0 - crownShade) * 0.12 - (1.0 - sy) * 0.22, 0, 1);

          const cQ = quantize(CLOUD_PAL, lit, bayer, 0.56);
          const alpha = smoothstep(0.24, 0.42, cloudD);
          mixRgbDither(col, col, cQ, alpha, bayer);

          // Crisp sunlit lip on bottom-most cumulus edge
          if (underRim > 0.42 && cloudD > 0.30 && cloudD < 0.58 && y > 48) {
            mixRgbDither(col, col, rimGoldCol, smoothstep(0.42, 0.72, underRim) * 0.55, bayer);
          }
        }

        // Subtle crisp twilight stars in top indigo band (y=4..47 -> 8..95 in 1280x720)
        // Strictly away from clouds and spire framing zone (x=280..405)
        if (y >= 4 && y <= 47 && cloudD <= 0.10 && cirrusMask <= 0.04 && (x < 276 || x > 408)) {
          const sh = hash2(x, y);
          if (sh > 0.9966) {
            const fadeTop = smoothstep(48, 8, y);
            const bright = (sh - 0.9966) / 0.0034;
            const sCol = (hash2(x + 19, y + 7) > 0.5) ? starColA : starColB;
            mixRgbDither(col, col, sCol, fadeTop * (0.45 + bright * 0.55), 0);
          }
        }

        // Store clean sky/cloud color into reflection cache BEFORE coastline
        const cIdx = (y * W + x) * 3;
        skyCache[cIdx] = col[0];
        skyCache[cIdx + 1] = col[1];
        skyCache[cIdx + 2] = col[2];

        // Distant Normandy coastline silhouette on far-left & far-right horizon
        const ct = coastTop[x];
        if (y >= ct && y <= HORIZON_BUF_Y + 2) {
          const cDepth = clamp((y - ct) / 10, 0, 1);
          const cNoise = fbm2(x * 0.08 + 6.1, y * 0.18 + 2.2);
          const coastLit = clamp(0.32 + (1.0 - cDepth) * 0.34 + (cNoise - 0.5) * 0.25 + sunGlow * 0.22, 0, 1);
          const csQ = quantize(COAST_PAL, coastLit, bayer, 0.55);
          const blend = smoothstep(ct - 0.5, ct + 1.1, y);
          mixRgbDither(col, col, csQ, blend * 0.88, bayer);
        }

        if (y < HORIZON_BUF_Y) {
          const pIdx = (y * W + x) * 4;
          data[pIdx] = col[0];
          data[pIdx + 1] = col[1];
          data[pIdx + 2] = col[2];
          data[pIdx + 3] = 255;
        }
      }
    }

    // ========================================================================
    // PASS B: Luminous Wet Tidal Mirror Flats, Rippling Bay & Spire Reflection
    // ========================================================================
    const reflBaseY = 247; // reflection anchor (y=494 in 1280x720)
    for (let y = HORIZON_BUF_Y; y < H; y++) {
      const wNorm = (y - HORIZON_BUF_Y) / (H - HORIZON_BUF_Y); // 0 horizon -> 1 bottom edge
      const mirrorY = clamp(Math.floor(HORIZON_BUF_Y - 1 - (y - HORIZON_BUF_Y) * 1.18), 0, HORIZON_BUF_Y - 1);

      // Perspective-scaled horizontal ripple frequency
      const ripScale = 0.045 + (1.0 - wNorm) * 0.14;

      for (let x = 0; x < W; x++) {
        const bayer = BAYER4[((y & 3) << 2) | (x & 3)];

        // Perspective-foreshortened organic fbm2 tidal mudflat pools (no periodic zebra ribbons)
        const py = Math.pow(wNorm, 0.58) * 3.6;
        const warpPool = fbm2(x * 0.0085 + 3.2, py + 1.4);
        const poolField = fbm2(x * 0.012 + warpPool * 1.15 + 7.4, py * 1.45 + 4.1);
        const isChannel = smoothstep(0.32, 0.72, poolField);

        // Subtle horizontal reflection ripples (low-frequency lateral variation)
        const ripWave = Math.sin(y * (0.42 + (1.0 - wNorm) * 0.35) + warpPool * 2.1 + x * (ripScale * 0.25));
        const warpX = clamp((x + Math.round(ripWave * (0.9 + wNorm * 1.8))) | 0, 0, W - 1);
        const scIdx = (mirrorY * W + warpX) * 3;
        tmpA[0] = skyCache[scIdx];
        tmpA[1] = skyCache[scIdx + 1];
        tmpA[2] = skyCache[scIdx + 2];

        // Wet mirror-sandbar color: faithfully reflects twilight gold/rose/indigo sky
        const sandT = clamp(0.18 + (1.0 - wNorm) * 0.58 + (ripWave * 0.03) + Math.exp(-((x - sunX) * (x - sunX)) / 28000) * 0.16, 0, 1);
        const sandQ = quantize(SAND_PAL, sandT, bayer, 0.65);
        mixRgbDither(tmpB, tmpA, sandQ, 0.30 + wNorm * 0.16, bayer);

        // Soft rippling indigo-teal Normandy sea channels
        const chRipple = fbm2(x * 0.022 + 9.2, y * (0.22 + (1.0 - wNorm) * 0.22));
        const sunGlintLane = Math.exp(-((x - sunX) * (x - sunX)) / (13000 + wNorm * 28000));
        const chT = clamp(0.16 + (1.0 - wNorm) * 0.34 + (chRipple - 0.48) * 0.28 + sunGlintLane * 0.32 + (ripWave > 0.76 ? 0.07 : 0), 0, 1);
        const chQ = quantize(CHANNEL_PAL, chT, bayer, 0.58);

        // Gentle organic blend between wet sandbar mirrors & tidal bay channels
        mixRgbDither(col, tmpB, chQ, isChannel * (0.58 + wNorm * 0.16), bayer);

        // Delicate horizontal golden/rose shimmer glints across mirror pools
        const microRip = fbm2(x * 0.024 + 13.7, y * 0.65 + warpPool * 1.4);
        if (ripWave > 0.76 && microRip > 0.52 && (sunGlintLane > 0.14 || (isChannel < 0.5 && wNorm < 0.56))) {
          const shimmer = smoothstep(0.76, 0.98, ripWave) * smoothstep(0.52, 0.80, microRip) * (0.22 + sunGlintLane * 0.32);
          mixRgbDither(col, col, (sunGlintLane > 0.34) ? solarGlowCol : rimGoldCol, shimmer, bayer);
        }

        // Darken far foreground corners gently to frame the luminous central reflection
        const edgeVign = smoothstep(0.12, 0.98, Math.abs((x - 328) / 360)) * smoothstep(0.25, 1.0, wNorm) * 0.32;
        if (edgeVign > 0.02) {
          mixRgbDither(col, col, reflDarkCol, edgeVign, bayer);
        }

        // ---- Inverted Mirror Reflection of Mont-Saint-Michel (x=220..470, y=247..347) ----
        if (x >= 218 && x <= 472 && y >= reflBaseY && y <= 348) {
          const dyRefl = y - reflBaseY;
          const amp = 0.8 + (dyRefl / 100) * 3.4;
          const rShift = Math.sin(y * 0.62 + x * 0.035) * amp + Math.cos(y * 1.18 - x * 0.05) * (amp * 0.35);
          const rx = x + rShift;
          const silH = evalMontSilhouetteHeight(rx);

          if (dyRefl <= silH && silH > 1.0) {
            const depthNorm = clamp(dyRefl / 96, 0, 1);
            // Ripple scanline modulation slices light across the dark inverted reflection
            const scanBreak = smoothstep(-0.35, 0.75, Math.sin(y * 0.92 + rShift * 0.6));
            const rOpacity = (0.76 - depthNorm * 0.28) * (0.62 + scanBreak * 0.38);
            const rCol = (depthNorm < 0.34) ? reflDarkCol : reflMidCol;
            mixRgbDither(col, col, rCol, rOpacity, bayer);

            // Soft horizontal ripple-sliced golden shimmer streaks beneath Abbey windows
            if (dyRefl >= 6 && dyRefl <= 56 && rx >= 268 && rx <= 438) {
              const colNoise = vnoise(Math.floor(rx * 0.28) * 1.9 + 5.1, 2.3);
              const streakGate = Math.sin(y * 1.55 + colNoise * 4.0) * 0.5 + 0.5;
              const horizStreak = fbm2(rx * 0.085 + 11.2, y * 0.92 + 3.7);
              const winFocus = smoothstep(0.42, 0.78, colNoise) * smoothstep(0.56, 0.84, horizStreak);
              const distFade = smoothstep(56, 8, dyRefl);
              const glintAmt = winFocus * smoothstep(0.38, 0.92, streakGate) * distFade;
              if (glintAmt > 0.10) {
                const gw = (glintAmt > 0.42) ? glintWarmB : glintWarmA;
                mixRgbDither(col, col, gw, clamp(glintAmt * 0.72, 0, 0.66), bayer);
              }
            }
          }
        }

        // Subtle waterline reflection sheen & dark contact shadow directly under island rim
        const ib = islandBot[x];
        if (ib > 0 && y > ib && y <= ib + 5) {
          const contact = smoothstep(ib + 5, ib, y);
          mixRgbDither(col, col, reflDarkCol, contact * 0.58, bayer);
          if (y === (ib | 0) + 1 && (hash2(x, y) > 0.45)) {
            mixRgbDither(col, col, (x < 330) ? rimGoldCol : rimMistCol, 0.42, 0);
          }
        }

        const pIdx = (y * W + x) * 4;
        data[pIdx] = col[0];
        data[pIdx + 1] = col[1];
        data[pIdx + 2] = col[2];
        data[pIdx + 3] = 255;
      }
    }

    // ========================================================================
    // PASS C: Rugged Normandy Granite Tidal Island Pedestal (x=205..486)
    // ========================================================================
    for (let x = 204; x <= 486; x++) {
      const topY = islandTop[x];
      const botY = islandBot[x];
      if (topY > botY) continue;

      const yStart = Math.max(0, Math.floor(topY));
      const yEnd = Math.min(H - 1, Math.ceil(botY));
      const u = (x - 205) / 281;

      for (let y = yStart; y <= yEnd; y++) {
        const bayer = BAYER4[((y & 3) << 2) | (x & 3)];
        const heightNorm = clamp((y - topY) / Math.max(1, botY - topY), 0, 1);

        // Granite facet normal approximation using ridge3 + fbm3
        const r0 = ridge3(x * 0.085 + 3.4, y * 0.11 + 1.8);
        const rx = ridge3((x + 1.6) * 0.085 + 3.4, y * 0.11 + 1.8);
        const ry = ridge3(x * 0.085 + 3.4, (y + 1.6) * 0.11 + 1.8);
        const crag = fbm3(x * 0.055 + 8.1, y * 0.075 + 4.9);

        // Directional twilight light from lower-left sunset horizon
        const nSlopeX = (r0 - rx) * 2.4;
        const nSlopeY = (r0 - ry) * 1.6;
        const sideLit = clamp(1.0 - smoothstep(0.18, 0.68, u), 0, 1);
        const lit = clamp(0.18 + sideLit * 0.42 + nSlopeX + nSlopeY * 0.65 + (crag - 0.45) * 0.32 - heightNorm * 0.18, 0, 1);

        // Dark mossy seaweed tidal rim at waterline (bottom 5..7 buffer px)
        const rimDist = botY - y;
        let qCol;
        if (rimDist < 5.5 + (crag - 0.5) * 3.0) {
          const kelpLit = clamp(0.24 + (1.0 - clamp(rimDist / 6, 0, 1)) * 0.14 + (crag - 0.5) * 0.38 + sideLit * 0.16, 0, 1);
          qCol = quantize(KELP_PAL, kelpLit, bayer, 0.55);
        } else if (sideLit > 0.36) {
          qCol = quantize(GRANITE_LIT_PAL, lit, bayer, 0.58);
        } else {
          qCol = quantize(GRANITE_SHADE_PAL, lit, bayer, 0.58);
        }

        col[0] = qCol[0];
        col[1] = qCol[1];
        col[2] = qCol[2];

        // Warm sunset rim highlight along left granite cliff edge
        if (y - topY < 2.2 && sideLit > 0.42) {
          mixRgbDither(col, col, rimGoldCol, sideLit * 0.52, bayer);
        } else if (y - topY < 1.8 && sideLit <= 0.42) {
          mixRgbDither(col, col, rimMistCol, 0.34, bayer);
        }

        const pIdx = (y * W + x) * 4;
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

  PC.MontSaintMichelPasses.HORIZON_Y = HORIZON_Y;
  PC.MontSaintMichelPasses.pass1 = renderPass1;
})(window);
