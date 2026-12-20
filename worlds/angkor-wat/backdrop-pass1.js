/* ==========================================================================
   World Pack: Angkor Wat, Cambodia — backdrop-pass1.js (Native 1x1 1280x720)
   Track B — Monumental Heritage Citadel (Five-Lotus Temple at Dawn)
   Powered by PixelCity.ShaderKit at native 1280x720 resolution:
   - 22-stop Bayer-dithered rose-saffron dawn sky with extra deep indigo-violet
     zenith stops and calmed upper-sky dither, transitioning from sparse stars
     through misty orchid-rose & coral to wide saffron-gold radiance at (640,276)
   - Asymmetric feathered dawn stratocirrus streaks (5:1..14:1 streak aspect)
     with fine wispy high-cirrus filament breakup and sunlit amber undersides
   - Soft rose-amber dawn horizon mist hugging y=310..348 (Pass 2 cleanly owns
     the flanking Angkor jungle canopies and Borassus sugar palms!)
   - Glassy lotus moat mirror (y=346..southBankY(x)) reflecting pure sky,
     clouds, horizon mist, and central golden sunrise column with subtle 1-2px
     shimmer flecks and calm perspective dawn ripples
   - Perspective-foreshortened mossy Khmer laterite soil bank base below
     southBankY(x) with organic wet shoreline undercut for Pass 3 layering
   Pure hex reference tokens and integer channel triples only.
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity = global.PixelCity || {};
  const A = (PC.AngkorWatPasses = PC.AngkorWatPasses || {});

  const W = 1280;
  const H = 720;
  const MOAT_TOP_Y = 346;
  const SUN_X = 640;
  const SUN_Y = 276;
  const TOWER_CX = Object.freeze([394, 518, 640, 762, 886]);
  const CAUSEWAY_POLY = Object.freeze([
    Object.freeze([608, 346]),
    Object.freeze([672, 346]),
    Object.freeze([518, 596]),
    Object.freeze([358, 596])
  ]);

  function southBankY(x) {
    const xx = x < 0 ? 0 : (x > W ? W : x);
    return Math.round(
      565 +
      Math.sin(xx * 0.008) * 4.2 +
      Math.sin(xx * 0.023) * 2.2 +
      Math.sin(xx * 0.061 + 0.7) * 0.8
    );
  }

  function isOnMoat(x, y) {
    if (x < 0 || x >= W) return false;
    return y >= MOAT_TOP_Y && y < southBankY(x);
  }

  const LAYOUT = Object.freeze({
    width: W,
    height: H,
    moatTopY: MOAT_TOP_Y,
    sunX: SUN_X,
    sunY: SUN_Y,
    towerCx: TOWER_CX,
    causewayPoly: CAUSEWAY_POLY
  });

  // --------------------------------------------------------------------------
  // Stepped Integer Color Triples (Hex Reference Noted Beside Each Entry)
  // --------------------------------------------------------------------------

  // 22-stop rose-saffron Angkor dawn sky (extra dark indigo stops calm zenith)
  const SKY_PAL = [
    [ 20,  16,  46], // #14102e deep indigo-plum zenith
    [ 23,  19,  53], // #171335 velvety midnight indigo
    [ 27,  22,  60], // #1b163c twilight deep indigo
    [ 32,  25,  67], // #201943 dusk iris-indigo
    [ 37,  28,  74], // #251c4a royal dawn violet
    [ 50,  34,  86], // #322256 dusky plum-violet
    [ 66,  41,  94], // #42295e misty twilight plum
    [ 86,  48,  98], // #563062 soft orchid-plum
    [108,  55,  99], // #6c3763 muted magenta-mauve
    [132,  63,  97], // #843f61 dawn mauve-rose
    [156,  72,  92], // #9c485c Angkor dusky rose
    [179,  82,  85], // #b35255 warm lotus rose
    [199,  95,  77], // #c75f4d terracotta rose-coral
    [216, 110,  69], // #d86e45 glowing coral-peach
    [229, 128,  62], // #e5803e sunrise tangerine
    [239, 148,  58], // #ef943a rich marigold
    [245, 169,  60], // #f5a93c deep saffron amber
    [249, 189,  68], // #f9bd44 glowing saffron gold
    [252, 207,  86], // #fccf56 luminous honey gold
    [253, 222, 116], // #fdde74 warm butter saffron
    [254, 236, 154], // #feec9a pale champagne gold
    [255, 245, 192]  // #fff5c0 soft sunlit crown
  ];

  // 12-stop stratocirrus cloud ramp (cool plum tops to rich saffron bellies)
  const CLOUD_PAL = [
    [ 42,  32,  68], // #2a2044 cool indigo-plum shadow
    [ 58,  40,  82], // #3a2852 twilight violet crest
    [ 78,  48,  92], // #4e305c dusty mauve top
    [106,  57,  96], // #6a3960 plum-rose body
    [138,  68,  94], // #8a445e warm orchid wisp
    [170,  81,  88], // #aa5158 dusky rose flank
    [198,  98,  78], // #c6624e coral-salmon fold
    [222, 120,  68], // #de7844 tangerine-amber rim
    [240, 148,  64], // #f09440 warm marigold belly
    [250, 178,  72], // #fab248 glowing saffron edge
    [254, 206, 102], // #fece66 luminous honey wisp
    [255, 228, 146]  // #ffe492 backlit saffron fringe
  ];

  // Sky glow, stars & horizon mist helpers
  const STAR_COOL     = [208, 210, 244]; // #d0d2f4 faint dawn star cool
  const STAR_WARM     = [252, 226, 184]; // #fce2b8 faint dawn star warm
  const SUN_CORE      = [255, 248, 206]; // #fff8ce luminous solar center
  const SUN_WASH      = [252, 198,  94]; // #fcc65e diffused saffron veil
  const RAY_GOLD      = [248, 186,  88]; // #f8ba58 faint crepuscular shaft
  const MIST_ROSE     = [212, 126, 114]; // #d47e72 soft rose horizon veil
  const MIST_AMBER    = [244, 176,  98]; // #f4b062 warm amber dawn mist
  const MIST_GOLD     = [250, 204, 122]; // #facc7a sunlit moat horizon mist
  const MIST_MAUVE    = [132,  90, 116]; // #845a74 cool flank morning haze

  // Moat depth tints & sunrise shimmer flecks
  const MOAT_DEEP_TEAL = [ 16,  32,  48]; // #102030 cool flank shadow water
  const MOAT_INDIGO    = [ 22,  26,  52]; // #161a34 foreground reflection depth
  const MOAT_CANOPY_SH = [ 14,  28,  38]; // #0e1c26 soft flank shadow base
  const MOAT_BANK_AO   = [ 11,  18,  22]; // #0b1216 wet bank edge undercut
  const MOAT_SHALLOW   = [ 34,  44,  38]; // #222c26 calm shallow moss tint
  const MOAT_RIPPLE_DK = [ 24,  28,  48]; // #181c30 delicate dark wave trough

  const GLINT_PAL = [
    [164,  88,  72], // #a45848 soft coral ripple edge
    [198, 112,  66], // #c67042 muted amber fleck
    [226, 138,  64], // #e28a40 glowing apricot glint
    [242, 168,  68], // #f2a844 marigold shimmer
    [250, 196,  86], // #fac456 saffron glint core
    [253, 220, 118], // #fddc76 honey specular
    [255, 238, 162]  // #ffeea2 crisp dawn sparkle
  ];

  // Perspective-foreshortened mossy Khmer turf & weathered laterite soil base
  const BANK_MOSS_PAL = [
    [ 16,  26,  20], // #101a14 deep shaded bank moss
    [ 25,  38,  25], // #192619 dark tropical turf
    [ 37,  52,  30], // #25341e damp olive moss
    [ 52,  67,  36], // #344324 Angkor meadow grass
    [ 68,  79,  41], // #444f29 dawn-touched olive turf
    [ 88,  88,  46]  // #58582e warm moss crest
  ];

  const BANK_LATERITE_PAL = [
    [ 42,  26,  22], // #2a1a16 wet shadowed laterite
    [ 60,  37,  30], // #3c251e dark Khmer ironstone
    [ 82,  49,  37], // #523125 weathered red-brown earth
    [104,  62,  44], // #683e2c warm laterite clay
    [126,  76,  52], // #7e4c34 dawn-kissed soil
    [146,  90,  58]  // #925a3a subtle ochre wear
  ];

  const BANK_WARM_BOUNCE = [166, 108, 70]; // #a66c46 subtle dawn bounce sheen
  const BANK_CANOPY_SH   = [ 14,  20, 22]; // #0e1416 flank shade under trees
  const BANK_RIM_MOSS    = [ 62,  76, 42]; // #3e4c2a muted shoreline turf tuft

  // --------------------------------------------------------------------------
  // Asymmetric Feathered Stratocirrus Dawn Cloud Streaks
  // [cx, cy, rx, ry, tiltSlope, strength, kind]  kind: 0=wispy cirrus 1=bank
  // --------------------------------------------------------------------------
  const CLOUD_BANDS = [
    // Sweeping high delicate cirrus ribbons (asymmetric, finely broken wisps)
    [ 188,  48, 228, 18,  0.068, 0.66, 0],
    [ 430,  78, 182, 15,  0.044, 0.50, 0],
    [1068,  38, 250, 19, -0.062, 0.72, 0],
    // Feathered wispy eastern cirrus across [780..980, 75..115]
    [ 876,  95, 206, 14, -0.040, 0.44, 0],
    // Broad mid-sky feathered stratocirrus streaks fanning away from dawn core
    [ 136, 128, 232, 24,  0.056, 0.84, 1],
    [ 386, 148, 198, 20,  0.038, 0.70, 0],
    [1146, 118, 218, 26, -0.068, 0.88, 1],
    [ 928, 152, 210, 21, -0.044, 0.74, 0],
    [  62, 190, 176, 20,  0.032, 0.78, 0],
    [1220, 178, 188, 23, -0.038, 0.82, 1],
    // Lower saffron-lit wispy horizon ribbons framing central 5-lotus sanctuary
    [ 272, 206, 206, 19,  0.026, 0.76, 0],
    [ 998, 204, 218, 20, -0.028, 0.78, 0],
    [ 148, 246, 168, 15,  0.018, 0.64, 0],
    [1122, 242, 182, 16, -0.020, 0.68, 0],
    [ 448, 196, 124, 11,  0.022, 0.42, 0],
    [ 814, 192, 134, 12, -0.022, 0.46, 0],
    [ 374, 256, 136, 11,  0.010, 0.44, 0],
    [ 896, 252, 142, 11, -0.010, 0.46, 0]
  ];

  // --------------------------------------------------------------------------
  // Zero-Allocation Color Helpers
  // --------------------------------------------------------------------------

  function getSK(kits) {
    return (kits && kits.ShaderKit) || PC.ShaderKit;
  }

  function blendToward(out, base, tint, amt, clamp) {
    const k = clamp(amt, 0, 1);
    out[0] = base[0] + (tint[0] - base[0]) * k;
    out[1] = base[1] + (tint[1] - base[1]) * k;
    out[2] = base[2] + (tint[2] - base[2]) * k;
  }

  function quantizeInto(out, pal, t, bayer, span, SK) {
    const c = SK.quantize(pal, t, bayer, span);
    out[0] = c[0];
    out[1] = c[1];
    out[2] = c[2];
  }

  // --------------------------------------------------------------------------
  // Pass 1 Native 1280x720 Pixel-Shader Renderer
  // --------------------------------------------------------------------------

  function renderPass1(ctx, cfg, kits) {
    const maybeKits = arguments.length >= 4 ? arguments[3] : kits;
    const SK = getSK(maybeKits || kits);
    const { BAYER4, clamp, smoothstep, hash2, vnoise, fbm2, fbm3 } = SK;

    const off = document.createElement('canvas');
    off.width = W;
    off.height = H;
    const octx = off.getContext('2d');
    const img = octx.createImageData(W, H);
    const data = img.data;

    // Precompute south bank shoreline integers once
    const bankArr = new Int32Array(W);
    for (let x = 0; x < W; x++) {
      bankArr[x] = southBankY(x);
    }

    // Precompute sparse 1-2px shimmer row IDs (anti-zebra sunrise reflections)
    const glintCoreId = new Int32Array(H);
    const glintMidId = new Int32Array(H);
    const glintFleckId = new Int32Array(H);
    glintCoreId.fill(-1);
    glintMidId.fill(-1);
    glintFleckId.fill(-1);

    let gy = MOAT_TOP_Y + 4;
    let gid = 1;
    while (gy < 548) {
      const vM = (gy - MOAT_TOP_Y) / 225;
      const thick = gy < 462 ? 1 : (hash2(gid, 41) > 0.78 ? 2 : 1);
      for (let t = 0; t < thick && gy + t < H; t++) glintCoreId[gy + t] = gid;
      const gap = Math.floor(2 + vM * 3.8 + hash2(gid, 17) * (2.4 + vM * 3.2));
      gy += thick + gap;
      gid++;
    }
    gy = MOAT_TOP_Y + 6;
    gid = 101;
    while (gy < 548) {
      const vM = (gy - MOAT_TOP_Y) / 225;
      glintMidId[gy] = gid;
      const gap = Math.floor(3 + vM * 4.4 + hash2(gid, 29) * (2.6 + vM * 3.4));
      gy += 1 + gap;
      gid++;
    }
    gy = MOAT_TOP_Y + 8;
    gid = 201;
    while (gy < 540) {
      const vM = (gy - MOAT_TOP_Y) / 225;
      glintFleckId[gy] = gid;
      const gap = Math.floor(3 + vM * 4.8 + hash2(gid, 37) * (3.2 + vM * 3.8));
      gy += 1 + gap;
      gid++;
    }

    const bandCount = CLOUD_BANDS.length;
    const activeBandIdx = new Int32Array(bandCount);
    let activeCount = 0;

    const col = [0, 0, 0];
    const tmpA = [0, 0, 0];
    const tmpB = [0, 0, 0];

    // ========================================================================
    // STAGE 1: Sky (y = 0 .. MOAT_TOP_Y - 1) — Calm Zenith, Saffron Dawn,
    //          Feathered Stratocirrus & Soft Rose-Amber Horizon Mist Haze
    //          (Pass 2 owns flanking jungle canopies and sugar palms!)
    // ========================================================================
    for (let y = 0; y < MOAT_TOP_Y; y++) {
      const by4 = (y & 3) << 2;
      activeCount = 0;
      if (y >= 8 && y <= 282) {
        for (let i = 0; i < bandCount; i++) {
          const cb = CLOUD_BANDS[i];
          const maxDy = cb[3] * 1.9 + Math.abs(cb[4]) * cb[2] * 1.35 + 10;
          if (y >= cb[1] - maxDy && y <= cb[1] + maxDy) {
            activeBandIdx[activeCount++] = i;
          }
        }
      }

      const vNorm = y / (MOAT_TOP_Y - 1);
      const tVert = Math.pow(clamp(vNorm, 0, 1), 1.12);
      // Calmer dither spread in the dark indigo zenith (y=0..85)
      const zenithCalm = smoothstep(10, 118, y);

      for (let x = 0; x < W; x++) {
        const bayer = BAYER4[by4 | (x & 3)];
        const pIdx = (y * W + x) << 2;

        const sdx = x - SUN_X;
        const sdy = y - SUN_Y;
        const absDx = Math.abs(sdx);

        // Wide amber-saffron atmospheric glow — sweeps horizontally, zero white cone
        const flankCool = smoothstep(230, 650, absDx) * (1.0 - tVert * 0.34) * 0.16;
        const haloWide = Math.exp(-(sdx * sdx) / 290000.0 - (sdy * sdy) / 26000.0);
        const haloMid  = Math.exp(-(sdx * sdx) / 56000.0  - (sdy * sdy) / 10500.0);
        const haloNear = Math.exp(-(sdx * sdx + sdy * sdy * 1.25) / 3600.0);

        const horizWarm = smoothstep(282, MOAT_TOP_Y, y) * 0.07;
        const skyTone = clamp(
          tVert * 0.78 - flankCool + haloWide * 0.15 + haloMid * 0.09 + haloNear * 0.09 + horizWarm,
          0, 1
        );

        const baseSpan = 0.44 + zenithCalm * 0.22;
        const skySpan = (haloWide > 0.05 || tVert > 0.56) ? 0.80 : baseSpan;
        quantizeInto(col, SKY_PAL, skyTone, bayer, skySpan, SK);

        // Soft diffused golden-saffron veil tightly embracing solar corridor
        if (haloMid > 0.08) {
          blendToward(col, col, SUN_WASH, smoothstep(0.08, 0.96, haloMid) * 0.14, clamp);
        }

        // Delicate crepuscular dawn shafts fanning upwards (subtle, noise-broken)
        if (y > 46 && y < 304 && absDx < 460 && sdy < 22) {
          const distR = Math.sqrt(sdx * sdx + sdy * sdy);
          if (distR > 26 && distR < 400) {
            const ang = Math.atan2(sdy, sdx);
            const shaftWave = Math.sin(ang * 11.0 + 0.42) * Math.sin(ang * 5.0 - 0.72);
            const shaftN = vnoise(ang * 7.5 + 2.1, distR * 0.011);
            const shaft = smoothstep(0.32, 0.92, shaftWave) * smoothstep(0.34, 0.80, shaftN);
            const rFade = smoothstep(400, 44, distR) * smoothstep(24, 62, distR) * smoothstep(38, 155, y);
            if (shaft * rFade > 0.04) {
              blendToward(col, col, RAY_GOLD, shaft * rFade * 0.12, clamp);
            }
          }
        }

        // Sparse faint dawn stars near deep indigo zenith (y=4..116)
        if (y >= 4 && y <= 116) {
          const gx = x >> 4;
          const gyCell = y >> 4;
          const sh = hash2(gx * 37 + 11, gyCell * 19 + 7);
          if (sh > 0.888) {
            const sxStar = (gx << 4) + ((hash2(gx + 5, gyCell + 13) * 14) | 0) + 1;
            const syStar = (gyCell << 4) + ((hash2(gx + 17, gyCell + 3) * 14) | 0) + 1;
            if (x === sxStar && y === syStar) {
              const sFade = smoothstep(116, 10, y) * smoothstep(120, 400, absDx + y * 1.4);
              if (sFade > 0.14) {
                blendToward(col, col, sh > 0.955 ? STAR_WARM : STAR_COOL, sFade * 0.78, clamp);
              }
            }
          }
        }

        // Tight incandescent sunrise core peeking right behind central tower (640, 276)
        const sunDist = Math.sqrt(sdx * sdx + sdy * sdy);
        if (sunDist < 38.0) {
          const coreGlow = smoothstep(38.0, 8.0, sunDist);
          const jitterCore = clamp(coreGlow + bayer * 0.08, 0, 1);
          blendToward(col, col, SUN_CORE, jitterCore * jitterCore * 0.78, clamp);
        }

        // Asymmetric feathered stratocirrus streaks & wisps (soft translucent edges)
        if (activeCount > 0) {
          let bestDensity = 0;
          let bestLit = 0;
          let bestHighWisp = 0;
          for (let k = 0; k < activeCount; k++) {
            const i = activeBandIdx[k];
            const cb = CLOUD_BANDS[i];
            const dxC = x - cb[0];
            const rx = cb[2];
            if (dxC > rx * 1.38 || dxC < -rx * 1.38) continue;
            const ry = cb[3];
            const kind = cb[6];
            const isHighWisp = (kind === 0 && cb[1] < 116) ? 1 : 0;

            // Fine horizontal drift curl — airy streaks rather than heavy bands
            const curlWarp = kind === 1
              ? (fbm2(x * 0.015 + i * 3.7, y * 0.042 + i * 1.9) - 0.5) * ry * 0.78
              : (vnoise(x * 0.022 + i * 2.3, y * 0.072 + i * 1.1) - 0.5) * ry * 0.54;
            const dyC = (y - cb[1]) - dxC * cb[4] + curlWarp;
            if (dyC > ry * 1.65 || dyC < -ry * 1.75) continue;

            const nxC = dxC / rx;
            const yScale = (kind === 1 && dyC > 0) ? 0.62 : (kind === 1 ? 1.18 : 1.0);
            const nyC = dyC / (ry * yScale);
            const awayFromSun = (cb[0] < SUN_X ? (dxC < 0) : (dxC > 0)) ? 0.78 : 1.14;
            const env = 1.0 - (nxC * nxC * awayFromSun + nyC * nyC * 1.24);
            if (env <= -0.22) continue;

            // Horizontally elongated cirrus fiber noise + finer filament breakup on high streaks
            const nFreqX = isHighWisp ? 0.018 : (kind === 0 ? 0.013 : 0.020);
            const nFreqY = isHighWisp ? 0.118 : (kind === 0 ? 0.076 : 0.056);
            const cNoise = fbm2(x * nFreqX + i * 6.7, y * nFreqY + i * 3.1);
            const wisp = vnoise(x * (isHighWisp ? 0.056 : 0.042) + i * 2.9, y * (isHighWisp ? 0.145 : 0.105) + i * 4.3) - 0.5;
            let dRaw = env * cb[5] + (cNoise - 0.46) * 0.68 + wisp * (isHighWisp ? 0.44 : 0.34);

            // Extra delicate wispy breakup across eastern high cirrus [780..980, 75..115]
            if (x >= 740 && x <= 1020 && y >= 68 && y <= 122 && i === 3) {
              const veilCut = fbm2(x * 0.038 + 9.2, y * 0.19 + 4.7);
              const featherEdge = smoothstep(0.36, 0.74, veilCut);
              dRaw = (dRaw - 0.08) * (0.42 + 0.68 * featherEdge);
            }

            if (dRaw > bestDensity) {
              bestDensity = dRaw;
              bestHighWisp = isHighWisp;
              const sunNear = smoothstep(700, 40, absDx);
              const underLit = smoothstep(-ry * 0.88, ry * 0.58, dyC);
              const lowGlow = smoothstep(50, 250, y) * 0.28;
              bestLit = clamp(
                0.04 + underLit * 0.58 + sunNear * 0.26 + lowGlow +
                (kind === 0 ? 0.06 : 0) - Math.max(0, 0.24 - env) * 0.28,
                0, 1
              );
            }
          }

          if (bestDensity > 0.16) {
            const sunClear = sunDist < 54 ? smoothstep(22, 54, sunDist) * 0.62 + 0.12 : 1.0;
            const cAlpha = smoothstep(0.16, bestHighWisp ? 0.62 : 0.56, bestDensity) * sunClear;
            if (cAlpha > 0.04) {
              quantizeInto(tmpA, CLOUD_PAL, bestLit, bayer, bestHighWisp ? 0.56 : 0.64, SK);
              if (bestLit > 0.72 && cAlpha > 0.20) {
                blendToward(tmpA, tmpA, SUN_WASH, (bestLit - 0.72) * 0.95, clamp);
              }
              const maxBlend = bestHighWisp ? 0.48 : 0.66;
              const cBlend = Math.min(maxBlend, cAlpha * (bestHighWisp ? 0.52 : 0.62));
              blendToward(col, col, tmpA, cBlend, clamp);
            }
          }
        }

        // Soft rose-amber dawn mist hugging the horizon (y=302..346)
        if (y >= 302) {
          const mWisp = fbm2(x * 0.016 + 3.4, y * 0.11 + 1.9);
          const mBand = fbm2(x * 0.008 + 7.1, y * 0.24 + 5.2);
          const mGrad = smoothstep(302, MOAT_TOP_Y - 1, y);
          const mSun = smoothstep(560, 0, absDx);
          const mAmt = mGrad * (0.14 + 0.20 * (mWisp * 0.65 + mBand * 0.35)) * (0.68 + 0.32 * mSun);
          blendToward(tmpA, MIST_ROSE, MIST_AMBER, 0.28 + mSun * 0.52, clamp);
          blendToward(tmpA, tmpA, MIST_GOLD, mSun * mGrad * 0.48, clamp);
          if (absDx > 390) {
            blendToward(tmpA, tmpA, MIST_MAUVE, smoothstep(390, 640, absDx) * 0.42, clamp);
          }
          blendToward(col, col, tmpA, mAmt, clamp);
        }

        data[pIdx]     = col[0] < 0 ? 0 : (col[0] > 255 ? 255 : Math.round(col[0]));
        data[pIdx + 1] = col[1] < 0 ? 0 : (col[1] > 255 ? 255 : Math.round(col[1]));
        data[pIdx + 2] = col[2] < 0 ? 0 : (col[2] > 255 ? 255 : Math.round(col[2]));
        data[pIdx + 3] = 255;
      }
    }

    // ========================================================================
    // STAGE 2: Glassy Lotus Reflection Moat (y=346..southBankY(x)) — Pure Sky,
    //          Cloud & Horizon Mist Reflection
    //          + Perspective Mossy Khmer Laterite Bank Base (y >= southBankY)
    // ========================================================================
    for (let y = MOAT_TOP_Y; y < H; y++) {
      const by4 = (y & 3) << 2;
      const vMoat = (y - MOAT_TOP_Y) / 225.0;
      const vClamped = clamp(vMoat, 0, 1);
      const reflBaseY = MOAT_TOP_Y - 1 - (y - MOAT_TOP_Y) * (1.02 + vMoat * 0.26);
      const sunColHalfW = 70.0 + Math.pow(vClamped, 0.78) * 108.0;
      const wavePhaseY = Math.pow(vClamped, 0.62) * 135.0;
      const gCoreR = glintCoreId[y];
      const gMidR = glintMidId[y];
      const gFleckR = glintFleckId[y];
      const glintFade = smoothstep(548, 420, y) * 0.55 + 0.45;
      const fineRippleRow = ((y & 1) === 0);

      for (let x = 0; x < W; x++) {
        const bayer = BAYER4[by4 | (x & 3)];
        const pIdx = (y * W + x) << 2;
        const bY = bankArr[x];

        if (y < bY) {
          // --- GLASSY LOTUS MOAT MIRROR (SKY & CLOUDS ONLY) ---
          const absDx = Math.abs(x - SUN_X);
          const distBank = bY - y;

          const wNoise = vnoise(x * 0.022 + 3.1, wavePhaseY * 0.16 + 7.4) - 0.5;
          const waveSin = Math.sin(wavePhaseY + wNoise * 3.6 + x * 0.011);
          const wobbleX = (waveSin * 0.7 + wNoise * 1.8) * (0.28 + vClamped * 1.45);
          const wobbleY = wNoise * (0.6 + vClamped * 2.1);

          const srcX = clamp(Math.round(x + wobbleX), 0, W - 1);
          const srcY = clamp(Math.round(reflBaseY + wobbleY), 0, MOAT_TOP_Y - 1);
          const sIdx = (srcY * W + srcX) << 2;

          // Sample sky, stratocirrus & horizon mist reflection cleanly
          col[0] = data[sIdx];
          col[1] = data[sIdx + 1];
          col[2] = data[sIdx + 2];

          // Gentle vertical water-surface softening across ripples
          const srcY2 = clamp(srcY + 1, 0, MOAT_TOP_Y - 1);
          const sIdx2 = (srcY2 * W + srcX) << 2;
          col[0] = col[0] * 0.68 + data[sIdx2] * 0.32;
          col[1] = col[1] * 0.68 + data[sIdx2 + 1] * 0.32;
          col[2] = col[2] * 0.68 + data[sIdx2 + 2] * 0.32;

          // Fresnel-inspired calm depth darkening toward foreground south bank
          const fresnelDark = 0.12 + Math.pow(vClamped, 0.88) * 0.36;
          blendToward(tmpA, MOAT_DEEP_TEAL, MOAT_INDIGO, clamp(vClamped * 0.88, 0, 1), clamp);
          blendToward(col, col, tmpA, fresnelDark, clamp);

          // Soft cool teal-indigo shadow flanks prepared beneath Pass 2's canopy
          const flankMask = Math.max(smoothstep(260, 20, x), smoothstep(1020, 1260, x));
          if (flankMask > 0.01) {
            const flankAO = flankMask * (0.24 + 0.14 * (1.0 - smoothstep(0, 130, y - MOAT_TOP_Y)));
            blendToward(col, col, MOAT_CANOPY_SH, flankAO, clamp);
          }

          // Subtle liquid horizontal dawn ripples separating water from flat copy
          const fineRip = vnoise(x * (0.044 - vClamped * 0.020) + 5.2, wavePhaseY * 0.68 + y * 0.16);
          const ripBand = waveSin * 0.55 + (fineRip - 0.5) * 0.92;
          if (ripBand > 0.44) {
            blendToward(col, col, MIST_GOLD, clamp((ripBand - 0.44) * 0.14 * (1.0 - flankMask * 0.72), 0, 0.12), clamp);
          } else if (ripBand < -0.38 || (fineRippleRow && fineRip < 0.30)) {
            blendToward(col, col, MOAT_RIPPLE_DK, clamp((0.40 - ripBand) * 0.10, 0.05, 0.16), clamp);
          }

          // Warm golden sunrise column wash (x=460..820)
          const nxS = absDx / sunColHalfW;
          if (nxS < 2.2) {
            const colEnv = Math.exp(-nxS * nxS * 2.05);
            const warmLift = colEnv * (0.18 * (1.0 - vClamped * 0.42));
            blendToward(col, col, SUN_WASH, warmLift, clamp);
          }

          // Fine 1-2px staggered stepped sunrise shimmer flecks (gentle foreground fade)
          if (absDx < sunColHalfW * 1.75 && (gCoreR !== -1 || gMidR !== -1 || gFleckR !== -1)) {
            const env = Math.exp(-nxS * nxS * 2.45);
            const cellSpan = 12.0 + vClamped * 14.0;
            const maxHalf = 1.6 + vClamped * 3.8;
            let hitLvl = -1;
            let hitAmt = 0;

            if (gFleckR !== -1 && env > 0.10) {
              const sp = cellSpan * 1.24;
              const pxC = x + hash2(gFleckR, 71) * sp * 2.1;
              const cx = Math.floor(pxC / sp);
              const lx = (pxC - cx * sp) - sp * (0.28 + hash2(cx * 11, gFleckR + 5) * 0.44);
              const sh = hash2(cx * 17 + 3, gFleckR * 13 + 7);
              const hp = clamp(1.0 + hash2(cx * 29, gFleckR) * (maxHalf * 0.65), 1.0, 4.2);
              const da = Math.abs(lx);
              if (sh > 0.60 - env * 0.26 && da < hp) {
                hitLvl = nxS < 0.85 ? 2 : 0;
                hitAmt = (0.18 + env * 0.22) * smoothstep(hp, hp * 0.2, da) * glintFade;
              }
            }
            if (gMidR !== -1 && env > 0.18) {
              const sp = cellSpan * 1.02;
              const pxC = x + hash2(gMidR, 83) * sp * 1.8;
              const cx = Math.floor(pxC / sp);
              const lx = (pxC - cx * sp) - sp * (0.26 + hash2(cx * 13, gMidR + 11) * 0.48);
              const sh = hash2(cx * 23 + 11, gMidR * 19 + 5);
              const hp = clamp(1.1 + hash2(cx * 31, gMidR + 3) * (maxHalf * 0.78), 1.1, 4.8);
              const da = Math.abs(lx);
              if (sh > 0.60 - env * 0.30 && da < hp) {
                hitLvl = env > 0.56 ? 4 : 3;
                hitAmt = (0.24 + env * 0.24) * smoothstep(hp, hp * 0.18, da) * glintFade;
              }
            }
            if (gCoreR !== -1 && env > 0.30) {
              const sp = cellSpan * 0.88;
              const pxC = x + hash2(gCoreR, 97) * sp * 1.7;
              const cx = Math.floor(pxC / sp);
              const lx = (pxC - cx * sp) - sp * (0.24 + hash2(cx * 19, gCoreR + 17) * 0.52);
              const sh = hash2(cx * 37 + 13, gCoreR * 23 + 9);
              const hp = clamp(1.2 + hash2(cx * 19, gCoreR + 7) * (maxHalf * 0.84), 1.2, 5.2);
              const da = Math.abs(lx);
              if (sh > 0.58 - env * 0.30 && da < hp) {
                const tf = smoothstep(hp, hp * 0.18, da);
                hitLvl = tf > 0.66 && env > 0.62 ? 6 : (env > 0.48 ? 5 : 4);
                hitAmt = (0.28 + env * 0.28) * (0.45 + 0.55 * tf) * glintFade;
              }
            }
            if (hitLvl >= 0) {
              blendToward(col, col, GLINT_PAL[hitLvl], clamp(hitAmt, 0, 0.62), clamp);
            }
          }

          // Gentle 4x4 Bayer stepped quantization for cohesive 16-bit moat palette
          const stepQ = 6.0;
          const dShift = bayer * stepQ;
          col[0] = Math.round((col[0] + dShift) / stepQ) * stepQ;
          col[1] = Math.round((col[1] + dShift) / stepQ) * stepQ;
          col[2] = Math.round((col[2] + dShift) / stepQ) * stepQ;

          // Subtle soft rose-amber mist hugging far moat waterline (y=346..354)
          if (y < MOAT_TOP_Y + 9) {
            const mStreak = vnoise(x * 0.036 + 2.8, y * 0.52 + 3.1);
            const hFade = smoothstep(MOAT_TOP_Y + 9, MOAT_TOP_Y, y);
            const centerBoost = smoothstep(540, 0, absDx);
            blendToward(tmpA, MIST_ROSE, MIST_GOLD, 0.28 + centerBoost * 0.72, clamp);
            blendToward(col, col, tmpA, hFade * (0.18 + 0.16 * mStreak), clamp);
          }

          // Organic wet bank undercut AO along southBankY(x) (zero ruler line)
          if (distBank <= 18) {
            const sTex = vnoise(x * 0.095 + 1.7, y * 0.18 + 4.3);
            const aoAmt = smoothstep(18, 0, distBank) * (0.42 + 0.22 * sTex);
            blendToward(col, col, MOAT_SHALLOW, smoothstep(14, 0, distBank) * 0.22, clamp);
            blendToward(col, col, MOAT_BANK_AO, aoAmt, clamp);
          }
        } else {
          // --- PERSPECTIVE MOSSY KHMER LATERITE BANK BASE (y >= southBankY) ---
          const depth = y - bY;
          const vBank = clamp(depth / (H - 558), 0, 1);
          const patchN = fbm3(x * 0.015 + 4.3, y * 0.058 + 7.1);
          const turfTex = fbm2(x * 0.085 + 1.8, y * 0.20 + 3.4);
          const grit = hash2(x, y);

          const wearZone = smoothstep(14, 88, depth) * (0.35 + 0.65 * smoothstep(520, 80, Math.abs(x - 520)));
          const latMask = smoothstep(0.58, 0.82, patchN + wearZone * 0.18 + (turfTex - 0.5) * 0.14);

          const sunLift = smoothstep(560, 0, Math.abs(x - SUN_X)) * 0.14;
          const bankShade = smoothstep(190, 0, Math.min(x, W - x)) * 0.18;
          const gTone = clamp(
            0.34 + (patchN - 0.42) * 0.30 + (turfTex - 0.5) * 0.22 +
            sunLift - bankShade - vBank * 0.22 + (grit - 0.5) * 0.07,
            0, 1
          );

          quantizeInto(tmpA, BANK_MOSS_PAL, gTone, bayer, 0.48, SK);
          quantizeInto(tmpB, BANK_LATERITE_PAL, clamp(gTone * 0.90 + 0.04, 0, 1), bayer, 0.48, SK);
          blendToward(col, tmpA, tmpB, latMask * 0.72, clamp);

          if (sunLift > 0.03 && depth < 76) {
            blendToward(col, col, BANK_WARM_BOUNCE, sunLift * smoothstep(76, 6, depth) * 0.42, clamp);
          }

          if (bankShade > 0.02) {
            blendToward(col, col, BANK_CANOPY_SH, bankShade * 2.4, clamp);
          }

          const lipW = 2.5 + vnoise(x * 0.12 + 2.3, 9.7) * 3.6;
          if (depth < lipW) {
            blendToward(col, col, MOAT_BANK_AO, smoothstep(lipW, 0, depth) * 0.54, clamp);
            if (depth <= 1 && vnoise(x * 0.16 + 5.1, 1.4) > 0.52) {
              blendToward(col, col, BANK_RIM_MOSS, 0.18, clamp);
            }
          }
        }

        data[pIdx]     = col[0] < 0 ? 0 : (col[0] > 255 ? 255 : Math.round(col[0]));
        data[pIdx + 1] = col[1] < 0 ? 0 : (col[1] > 255 ? 255 : Math.round(col[1]));
        data[pIdx + 2] = col[2] < 0 ? 0 : (col[2] > 255 ? 255 : Math.round(col[2]));
        data[pIdx + 3] = 255;
      }
    }

    octx.putImageData(img, 0, 0);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(off, 0, 0);
    off.width = 0;
    off.height = 0;
    ctx.globalAlpha = 1;
  }

  // --------------------------------------------------------------------------
  // Export Shared Geometry Constants, Helpers & Pass 1 Renderer
  // --------------------------------------------------------------------------

  A.W = W;
  A.H = H;
  A.MOAT_TOP_Y = MOAT_TOP_Y;
  A.SUN_X = SUN_X;
  A.SUN_Y = SUN_Y;
  A.TOWER_CX = TOWER_CX;
  A.CAUSEWAY_POLY = CAUSEWAY_POLY;
  A.layout = LAYOUT;
  A.southBankY = southBankY;
  A.isOnMoat = isOnMoat;
  A.pass1 = renderPass1;
})(window);
