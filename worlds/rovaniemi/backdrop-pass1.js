/* ==========================================================================
   World Pack: Rovaniemi, Finland — backdrop-pass1.js
   640x360 Offscreen ImageData Pixel Shader (upscaled 2x nearest-neighbor)
   powered by PixelCity.ShaderKit (fbm2 + fbm3 + ridge3 + 4x4 BAYER4 dithering):
   - 16-step seamless polar night sky (zero grid seams, zero Mach-band rings)
   - Waxing silver moon with crater shading & Bayer-dithered polar halo
   - Subtle baked emerald-teal & Arctic violet aurora base veil
   - Multi-layered snow-blanketed Ounasvaara fells + ski jump tower + glass igloos
   - Snow-laden Finnish Tykky spruce forest framing a continuous rolling snow bowl
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  PC.RovaniemiPasses = PC.RovaniemiPasses || {};

  const SK = PC.ShaderKit;
  const { BAYER4, clamp, lerp, smoothstep, hash2, vnoise, fbm2, fbm3, ridge3, evalProfile, quantize } = SK;

  const W = 640;
  const H = 360;

  // 16 closely-spaced polar night sky stops: #091026 zenith -> #122042 sapphire -> #263f6b horizon
  const SKY_PAL = [
    [  9,  16,  38], // 0  #091026
    [ 11,  19,  43], // 1
    [ 13,  22,  49], // 2
    [ 15,  26,  55], // 3
    [ 17,  29,  61], // 4
    [ 18,  32,  66], // 5  #122042
    [ 20,  35,  70], // 6
    [ 22,  38,  74], // 7
    [ 24,  41,  78], // 8
    [ 26,  45,  82], // 9
    [ 28,  48,  86], // 10
    [ 30,  51,  90], // 11
    [ 32,  54,  94], // 12
    [ 34,  57,  99], // 13
    [ 36,  60, 103], // 14
    [ 38,  63, 107]  // 15 #263f6b
  ];

  // Ounasvaara distant ridge palette (misty indigo -> cool twilight snow)
  const FAR_FELL_PAL = [
    [ 24,  38,  64],
    [ 31,  48,  78],
    [ 42,  63,  96],
    [ 60,  86, 122],
    [ 88, 118, 152],
    [126, 156, 188],
    [168, 194, 219]
  ];

  // Ounasvaara mid/main fell palette (deep indigo shadow -> moonlight cyan-white crest)
  const MAIN_FELL_PAL = [
    [ 27,  43,  72], // #1b2b48 deep shadowed slope
    [ 35,  54,  88],
    [ 43,  65, 102], // #2b4166 indigo slope
    [ 62,  89, 128],
    [ 92, 122, 160],
    [130, 160, 194],
    [168, 195, 223], // #a8c3df cool moonlight snow
    [198, 218, 238],
    [220, 233, 247]  // #dce9f7 bright moonlit ridge
  ];

  // Lower rolling snow-bowl base palette (continuous moonlit Lapland snow)
  const SNOW_BOWL_PAL = [
    [ 44,  64,  98],
    [ 66,  92, 128],
    [ 96, 125, 160],
    [132, 160, 192],
    [168, 194, 220],
    [198, 218, 238],
    [220, 234, 248],
    [238, 246, 255]
  ];

  // Night-lit polar cloud wisp palette (lavender shadow -> pale silver rim)
  const CLOUD_PAL = [
    [ 41,  52,  86],
    [ 58,  70, 108],
    [ 86, 102, 140],
    [124, 144, 178],
    [172, 192, 218]
  ];

  // Far horizon rolling Lapland fells (640x360 space, y1280 = 135..220)
  const FAR_FELL_PTS = [
    [  0,  86], [ 46,  77], [ 96,  71], [150,  81],
    [206,  89], [268,  84], [330,  94], [394,  88],
    [452,  79], [516,  83], [576,  73], [640,  78]
  ];

  // Main Ounasvaara fell ridge (grounds ski jump tower at x640=116, y640=102 and igloos at x640=480..620)
  const MAIN_FELL_PTS = [
    [  0, 118], [ 44, 112], [ 84, 104], [118, 100],
    [156, 109], [202, 117], [254, 123], [312, 128],
    [372, 126], [428, 120], [478, 112], [536, 105],
    [594, 109], [640, 103]
  ];

  // Wispy polar night cloud bands (cx, cy, rx, ry, strength)
  const CLOUD_WISPS = [
    [ 92,  34, 62,  7, 0.72],
    [232,  52, 54,  6, 0.62],
    [388,  28, 70,  7, 0.68],
    [486,  49, 48,  6, 0.64],
    [586,  62, 46,  6, 0.56]
  ];

  // Distant glass igloo pod specs in 1280x720 coordinates: [cx, cy, radius]
  // Seated on carved snow terraces along the eastern Ounasvaara hillside
  const GLASS_IGLOOS = [
    [ 980, 224, 10],
    [1018, 232, 11],
    [1056, 222,  9],
    [1094, 236, 12],
    [1136, 226, 10],
    [1176, 240, 12],
    [1216, 230, 10],
    [1250, 244, 11]
  ];

  // Mix two RGB colors cleanly with Bayer threshold for zero muddy banding
  function mixRgbDither(a, b, t, bayer) {
    const tc = clamp(t, 0, 1);
    const k = tc + bayer * 0.16;
    if (k <= 0.02) return a;
    if (k >= 0.98) return b;
    const s = Math.round(clamp(tc, 0, 1) * 5 + bayer * 0.85) * 0.2;
    const f = clamp(s, 0, 1);
    return [
      Math.round(a[0] + (b[0] - a[0]) * f),
      Math.round(a[1] + (b[1] - a[1]) * f),
      Math.round(a[2] + (b[2] - a[2]) * f)
    ];
  }

  // Deterministic pseudo-random helper for tree placement
  function seeded(seed) {
    let s = seed | 0;
    return function () {
      s = (Math.imul(s, 1664525) + 1013904223) | 0;
      return (s >>> 0) * 2.3283064365386963e-10;
    };
  }

  // Draw a crisp pixel-art filled circle using integer horizontal scanlines (Zero-GC, no rgba)
  function fillPixelCircle(ctx, cx, cy, r, color) {
    ctx.fillStyle = color;
    const ri = Math.round(r);
    const r2 = ri * ri;
    for (let dy = -ri; dy <= ri; dy++) {
      const hw = Math.floor(Math.sqrt(r2 - dy * dy));
      if (hw > 0) {
        ctx.fillRect(Math.round(cx) - hw, Math.round(cy) + dy, hw * 2, 1);
      }
    }
  }

  // Waxing silver gibbous moon with smooth curved elliptical terminator & 3 soft circular glow discs
  function drawMoonAndStars(ctx) {
    const mx = 1110;
    const my = 62;
    const mr = 20;

    // 3 ultra-soft translucent circular polar glow halos (zero hard target rings, zero square Bayer box!)
    ctx.fillStyle = '#8cb4e8';
    ctx.globalAlpha = 0.03;
    fillPixelCircle(ctx, mx, my, 46, '#8cb4e8');
    ctx.globalAlpha = 0.055;
    fillPixelCircle(ctx, mx, my, 34, '#a8cbf5');
    ctx.globalAlpha = 0.09;
    fillPixelCircle(ctx, mx, my, 25, '#c6dffb');
    ctx.globalAlpha = 1;

    // Dark earthshine base disc
    fillPixelCircle(ctx, mx, my, mr, '#233659');

    // Smooth curved elliptical waxing-gibbous lit face + subtle pixel craters
    const mr2 = mr * mr;
    for (let dy = -mr; dy <= mr; dy++) {
      const hw = Math.floor(Math.sqrt(Math.max(0, mr2 - dy * dy)));
      if (hw <= 0) continue;
      const ny = dy / mr;
      // Curved elliptical terminator sweeping smoothly from top pole to bottom pole
      const termCurve = -0.34 * Math.sqrt(Math.max(0, 1 - ny * ny));
      const termX = Math.round(termCurve * mr);

      for (let dx = -hw; dx < hw; dx++) {
        const nx = dx / mr;
        if (dx < termX - 1) {
          // Cool earthshine cratered dark side
          const dc = hash2(mx + dx, my + dy);
          if (dc > 0.86) {
            ctx.fillStyle = '#1b2b4a';
            ctx.fillRect(mx + dx, my + dy, 1, 1);
          }
          continue;
        }
        const nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny));
        const lit = clamp(nx * 0.62 - ny * 0.22 + nz * 0.64, 0, 1);
        const penumbra = smoothstep(termX - 2, termX + 6, dx);
        const cNoise = fbm2((mx + dx) * 0.19 + 4.1, (my + dy) * 0.19 + 1.9);
        const val = clamp(lit * penumbra + (cNoise - 0.5) * 0.28, 0, 1);

        if (dx < termX + 2) {
          ctx.fillStyle = val > 0.45 ? '#8ca8cf' : '#4a6694';
        } else if (val > 0.78) {
          ctx.fillStyle = '#f2f7ff';
        } else if (val > 0.56) {
          ctx.fillStyle = '#d8e6f7';
        } else if (val > 0.36) {
          ctx.fillStyle = '#b4cae6';
        } else {
          ctx.fillStyle = '#8aa8cf';
        }
        ctx.fillRect(mx + dx, my + dy, 1, 1);
      }
    }

    // Crisp 1x1 and 2x2 polar stars strictly avoiding the moon glow core & horizon fells
    const srng = seeded(99173);
    const starColors = ['#eef5ff', '#d4e6ff', '#fff0cc', '#bfd8ff', '#ffffff'];
    for (let i = 0; i < 135; i++) {
      const sx = Math.floor(8 + srng() * 1264);
      const sy = Math.floor(6 + srng() * 150);
      const ddx = sx - mx;
      const ddy = sy - my;
      if (ddx * ddx + ddy * ddy < 34 * 34) continue;
      // Avoid crowding directly on lower western fell ridge
      if (sy > 136 && sx < 320) continue;
      ctx.fillStyle = starColors[Math.floor(srng() * starColors.length)];
      const sz = srng() > 0.84 ? 2 : 1;
      ctx.fillRect(sx, sy, sz, sz);
    }
  }

  // Helper: organic puffy snow-clump blob (irregular pixel clusters, not horizontal stripes)
  function drawSnowClump(ctx, x, y, rx, ry, shade, mid, lit) {
    const ix = Math.round(x);
    const iy = Math.round(y);
    const w = Math.max(3, Math.round(rx * 2));
    const h = Math.max(3, Math.round(ry * 2));
    ctx.fillStyle = shade;
    ctx.fillRect(ix - Math.floor(w * 0.5), iy - Math.floor(h * 0.3), w, Math.max(2, Math.round(h * 0.65)));
    ctx.fillRect(ix - Math.floor(w * 0.38), iy - Math.floor(h * 0.5), Math.max(2, Math.round(w * 0.76)), h);
    ctx.fillStyle = mid;
    ctx.fillRect(ix - Math.floor(w * 0.38), iy - Math.floor(h * 0.45), Math.max(2, Math.round(w * 0.76)), Math.max(2, Math.round(h * 0.52)));
    // Upper-right moonlit crest highlight
    ctx.fillStyle = lit;
    ctx.fillRect(ix - Math.floor(w * 0.1), iy - Math.floor(h * 0.5), Math.max(2, Math.round(w * 0.46)), Math.max(1, Math.round(h * 0.28)));
  }

  // Silhouette 0: Tall narrow Arctic spire spruce with irregular side nubs & tufted snow
  function drawTallSpruce(ctx, cx, baseY, h, w, tone, rng) {
    ctx.fillStyle = tone.shadow;
    ctx.fillRect(Math.round(cx - w * 0.38), Math.round(baseY - 1), Math.round(w * 0.76), 3);
    ctx.fillStyle = '#18242e';
    ctx.fillRect(Math.round(cx - 1), Math.round(baseY - Math.max(4, h * 0.16)), 2, Math.max(4, Math.round(h * 0.17)));

    const steps = Math.max(5, Math.floor(h / 9));
    for (let i = 0; i < steps; i++) {
      const t = i / (steps - 1);
      const y = baseY - h + t * (h * 0.86);
      const bw = Math.max(3, w * (0.16 + t * 0.58));
      const skew = (rng() - 0.5) * 3.0;
      // Dark pine branch core
      ctx.fillStyle = i % 2 === 0 ? tone.core : tone.pine;
      ctx.fillRect(Math.round(cx - bw * 0.5 + skew), Math.round(y), Math.round(bw), Math.max(4, Math.round(h / steps) + 2));
      // Patchy organic snow clusters biased toward right moon side
      if (rng() > 0.22 || i < 2) {
        drawSnowClump(ctx, cx + skew + bw * 0.14, y + 1, bw * 0.34, 2.2 + t * 0.9, tone.snowShade, tone.snowMid, tone.snowLit);
      }
      if (rng() > 0.45 && bw > 7) {
        drawSnowClump(ctx, cx + skew - bw * 0.24, y + 2, bw * 0.24, 1.8, tone.snowShade, tone.snowMid, tone.snowLit);
      }
    }
    drawSnowClump(ctx, cx, baseY - h, 2.2, 2.2, tone.snowShade, tone.snowMid, tone.snowLit);
  }

  // Silhouette 1: Wide shaggy snow-heavy Tykky spruce (billowing irregular snow pillows)
  function drawShaggyTykky(ctx, cx, baseY, h, w, tone, rng) {
    ctx.fillStyle = tone.shadow;
    ctx.fillRect(Math.round(cx - w * 0.45), Math.round(baseY - 1), Math.round(w * 0.9), 3);
    ctx.fillStyle = '#192630';
    ctx.fillRect(Math.round(cx - 2), Math.round(baseY - Math.max(4, h * 0.14)), 4, Math.max(4, Math.round(h * 0.15)));

    // Deep irregular evergreen mass underneath snow pillows
    const coreH = Math.round(h * 0.88);
    for (let k = 0; k < 5; k++) {
      const t = k / 4;
      const y = baseY - coreH + t * (coreH * 0.72);
      const cw = Math.max(6, Math.round(w * (0.34 + t * 0.62)));
      const ox = Math.round((rng() - 0.5) * 4);
      ctx.fillStyle = k < 2 ? tone.pine : tone.core;
      ctx.fillRect(Math.round(cx - cw * 0.5) + ox, Math.round(y), cw, Math.max(5, Math.round(coreH * 0.28)));
    }

    // Thick billowing irregular snow clumps (staggered L/R, never horizontal stripes)
    const clumpCount = h > 52 ? 8 : 6;
    for (let c = 0; c < clumpCount; c++) {
      const t = c / (clumpCount - 1);
      const cy = baseY - h + t * (h * 0.76) + (rng() - 0.5) * 4;
      const side = (c % 2 === 0 ? -1 : 1) * (0.12 + rng() * 0.26);
      const ox = w * side * (0.3 + t * 0.75);
      const rx = Math.max(2.6, w * (0.18 + t * 0.14 + rng() * 0.08));
      const ry = Math.max(2.2, 2.4 + rng() * 2.2);
      drawSnowClump(ctx, cx + ox, cy, rx, ry, tone.snowShade, tone.snowMid, tone.snowLit);
    }
    drawSnowClump(ctx, cx + 1, baseY - h + 1, Math.max(3, w * 0.18), 3.0, tone.snowShade, tone.snowMid, tone.snowLit);
  }

  // Silhouette 2: Asymmetric wind-sculpted leaning Arctic pine
  function drawLeaningPine(ctx, cx, baseY, h, w, tone, rng) {
    const lean = rng() > 0.5 ? 1 : -1;
    ctx.fillStyle = tone.shadow;
    ctx.fillRect(Math.round(cx - w * 0.36), Math.round(baseY - 1), Math.round(w * 0.72), 3);

    // Slightly curved leaning dark trunk
    const trunkSteps = 6;
    for (let i = 0; i < trunkSteps; i++) {
      const t = i / (trunkSteps - 1);
      const tx = Math.round(cx + lean * t * 5.5);
      const ty = Math.round(baseY - t * h * 0.85);
      ctx.fillStyle = '#252b36';
      ctx.fillRect(tx - 1, ty - 2, Math.max(2, Math.round(3 - t)), 5);
    }

    // Asymmetric drooping bough clusters weighted on the leeward side
    const clusters = 5;
    for (let c = 0; c < clusters; c++) {
      const t = c / (clusters - 1);
      const bx = cx + lean * (1 - t) * 5.5 + (c % 2 === 0 ? lean * 4 : -lean * 2.5);
      const by = baseY - h * 0.92 + t * (h * 0.62);
      const cw = Math.max(6, Math.round(w * (0.28 + t * 0.36)));
      const ch = Math.max(4, Math.round(5 + rng() * 4));
      ctx.fillStyle = tone.core;
      ctx.fillRect(Math.round(bx - cw * 0.5), Math.round(by), cw, ch);
      ctx.fillStyle = tone.pine;
      ctx.fillRect(Math.round(bx - cw * 0.4), Math.round(by - 1), Math.round(cw * 0.8), Math.max(2, ch - 2));
      drawSnowClump(ctx, bx + lean * 1.2, by - 1, cw * 0.42, 2.2, tone.snowShade, tone.snowMid, tone.snowLit);
    }
  }

  // Silhouette 3: Bare silver Finnish winter birch with fine frost-rimmed forked branches
  function drawWinterBirch(ctx, cx, baseY, h, rng) {
    ctx.fillStyle = '#283f62';
    ctx.fillRect(Math.round(cx - 5), Math.round(baseY - 1), 10, 2);

    const sway = (rng() - 0.5) * 3;
    const segs = Math.max(6, Math.floor(h / 6));
    for (let i = 0; i < segs; i++) {
      const t = i / (segs - 1);
      const tx = Math.round(cx + sway * t * t);
      const ty = Math.round(baseY - t * h);
      const tw = t < 0.35 ? 2 : 1;
      // Silver-white birch bark with classic dark lenticel ticks
      ctx.fillStyle = (i & 3) === 1 && tw === 2 ? '#3a4659' : (t > 0.6 ? '#b4c9e0' : '#d2e2f2');
      ctx.fillRect(tx, ty - 6, tw, 7);

      // Forked bare winter twigs starting mid-trunk
      if (t > 0.30 && i % 2 === 0) {
        const dir = (i % 4 === 0) ? 1 : -1;
        const len = Math.round(4 + (1 - t) * 7 + rng() * 3);
        ctx.fillStyle = '#7d98b8';
        for (let b = 1; b <= len; b++) {
          ctx.fillRect(tx + dir * b, ty - Math.round(b * 0.72), 1, 1);
        }
        // Subtle moonlight frost tip on outer branch
        ctx.fillStyle = '#dcebfa';
        ctx.fillRect(tx + dir * len, ty - Math.round(len * 0.72) - 1, 1, 1);
      }
    }
  }

  // Dispatch 1 of 4 varied Arctic tree silhouettes
  function drawArcticTree(ctx, cx, baseY, h, w, tone, rng, allowBirch) {
    const pick = rng();
    if (allowBirch && pick > 0.80) {
      drawWinterBirch(ctx, cx, baseY, h * 0.92, rng);
    } else if (pick > 0.56) {
      drawTallSpruce(ctx, cx, baseY, h * 1.08, w * 0.78, tone, rng);
    } else if (pick > 0.30) {
      drawShaggyTykky(ctx, cx, baseY, h * 0.96, w * 1.06, tone, rng);
    } else {
      drawLeaningPine(ctx, cx, baseY, h * 0.94, w * 0.92, tone, rng);
    }
  }

  // Multi-layered Lapland Arctic forest framing the snow bowl (varied silhouettes, staggered spacing)
  function drawTykkyForest(ctx) {
    const rng = seeded(20261219);

    const FAR_TONE = {
      shadow: '#1e3252',
      core: '#132a33',
      pine: '#1f4246',
      snowShade: '#5d7fa1',
      snowMid: '#8fb2cc',
      snowLit: '#bcd4e9'
    };
    const MID_TONE = {
      shadow: '#273f64',
      core: '#0d2624',
      pine: '#173d36',
      snowShade: '#8fb2cc',
      snowMid: '#cfe3f5',
      snowLit: '#eef6ff'
    };
    const FORE_TONE = {
      shadow: '#2c4469',
      core: '#0a1f1e',
      pine: '#153832',
      snowShade: '#7fa4c2',
      snowMid: '#d5e7f7',
      snowLit: '#f2f8ff'
    };

    // Layer 1: Staggered distant treeline (pushed cleanly below eastern glass igloo terraces x=950..1270)
    for (let x = 10; x < 1272; ) {
      const step = 15 + rng() * 14;
      const inIglooZone = x > 948 && x < 1270;
      const edgeLift = x < 240 ? (240 - x) * 0.04 : 0;
      const baseY = inIglooZone
        ? 294 + (rng() - 0.5) * 10
        : 266 + Math.sin(x * 0.013) * 10 + edgeLift + (rng() - 0.5) * 14;
      const h = inIglooZone ? 22 + rng() * 10 : 22 + rng() * 18 + edgeLift * 0.38;
      const w = 13 + rng() * 9;
      drawArcticTree(ctx, x, baseY, h, w, FAR_TONE, rng, !inIglooZone);
      x += step;
    }

    // Layer 2: Varied mid-ground forest belt (strictly below/flanking igloos on east slope)
    for (let x = 6; x < 1274; ) {
      const step = 20 + rng() * 18;
      const inCenter = x > 250 && x < 1030;
      const inIglooZone = x > 955;
      const baseY = inIglooZone
        ? 316 + (rng() - 0.5) * 10
        : (inCenter ? 294 : 306) + Math.sin(x * 0.015 + 1.2) * 9 + (rng() - 0.5) * 16;
      const h = inIglooZone
        ? 26 + rng() * 12
        : (inCenter ? 30 : 40) + rng() * 20;
      const w = (inCenter ? 18 : 22) + rng() * 10;
      drawArcticTree(ctx, x, baseY, h, w, MID_TONE, rng, true);
      x += step;
    }

    // Layer 3: Outer West (x=0..180) framing slope — taller & closer for circular snow-bowl depth
    const westTrees = [
      [  8, 344, 62, 34], [ 34, 330, 52, 28], [ 62, 350, 60, 32],
      [ 92, 328, 46, 25], [124, 342, 54, 28], [156, 326, 44, 24],
      [ 20, 388, 72, 38], [ 58, 398, 66, 34], [102, 380, 56, 30],
      [142, 368, 48, 26], [174, 354, 42, 22],
      [ 16, 420, 76, 40], [ 76, 418, 64, 34], [128, 406, 52, 28]
    ];
    for (let i = 0; i < westTrees.length; i++) {
      const t = westTrees[i];
      drawArcticTree(ctx, t[0], t[1], t[2], t[3], FORE_TONE, rng, i % 4 === 2);
    }

    // Layer 4: Outer East (x=1140..1280) framing slope — strictly below igloo terraces
    const eastTrees = [
      [1146, 342, 46, 24], [1178, 352, 52, 28], [1214, 340, 54, 29],
      [1248, 354, 60, 32], [1274, 346, 58, 31],
      [1158, 378, 50, 27], [1198, 388, 60, 32], [1240, 394, 66, 35],
      [1268, 390, 68, 36],
      [1176, 414, 56, 30], [1224, 418, 66, 35], [1264, 420, 72, 38]
    ];
    for (let i = 0; i < eastTrees.length; i++) {
      const t = eastTrees[i];
      drawArcticTree(ctx, t[0], t[1], t[2], t[3], FORE_TONE, rng, i % 4 === 1);
    }
  }

  // Sculpted Ounasvaara Ski Jump Tower grounded solidly on western ridge (232, 146..210)
  function drawOunasvaaraSkiJump(ctx) {
    const bx = 232;
    const topY = 146;
    const baseY = 212;

    // Embedded concrete/stone foundation anchoring tower into snowy fell slope
    ctx.fillStyle = '#202d45';
    ctx.fillRect(bx - 14, baseY - 6, 28, 12);
    ctx.fillStyle = '#384c6e';
    ctx.fillRect(bx - 12, baseY - 5, 24, 5);
    // Snow mound banking around base
    ctx.fillStyle = '#a8c3df';
    ctx.fillRect(bx - 16, baseY + 1, 14, 4);
    ctx.fillRect(bx + 2, baseY + 2, 16, 4);
    ctx.fillStyle = '#dce9f7';
    ctx.fillRect(bx - 15, baseY, 10, 2);

    // Steel-and-timber lattice vertical tower legs
    ctx.fillStyle = '#151e30';
    ctx.fillRect(bx - 8, topY + 6, 3, baseY - topY - 10);
    ctx.fillRect(bx + 5, topY + 6, 3, baseY - topY - 10);
    ctx.fillStyle = '#3b4a66';
    ctx.fillRect(bx - 7, topY + 6, 1, baseY - topY - 10);
    ctx.fillRect(bx + 6, topY + 6, 1, baseY - topY - 10);

    // Cross-bracing struts
    for (let y = topY + 14; y < baseY - 8; y += 10) {
      ctx.fillStyle = '#283650';
      ctx.fillRect(bx - 6, y, 12, 2);
      ctx.fillStyle = '#1d2940';
      ctx.fillRect(bx - 5, y + 3, 2, 2);
      ctx.fillRect(bx - 2, y + 5, 2, 2);
      ctx.fillRect(bx + 1, y + 7, 2, 2);
      ctx.fillRect(bx + 3, y + 3, 2, 2);
      ctx.fillRect(bx + 0, y + 5, 2, 2);
      ctx.fillRect(bx - 3, y + 7, 2, 2);
    }

    // Sloped glowing jump ramp angled down-right from tower top
    const steps = 28;
    for (let i = 0; i < steps; i++) {
      const t = i / (steps - 1);
      const rx = Math.round(bx - 2 + t * 52);
      const curve = t * t * 0.35 + t * 0.65;
      const ry = Math.round(topY + 11 + curve * 46);
      // Dark steel underside truss
      ctx.fillStyle = '#141c2c';
      ctx.fillRect(rx, ry + 2, 3, 4);
      // Support pillar down into fell slope near mid/lower ramp
      if (i === 10 || i === 18 || i === 25) {
        const legH = Math.max(4, (baseY + 8) - (ry + 5));
        ctx.fillStyle = '#1f2b42';
        ctx.fillRect(rx, ry + 5, 2, legH);
      }
      // Illuminated icy snow track
      ctx.fillStyle = (i & 3) === 0 ? '#fff0bd' : '#cfe5fa';
      ctx.fillRect(rx, ry, 3, 2);
      ctx.fillStyle = '#eef7ff';
      ctx.fillRect(rx, ry - 1, 2, 1);
    }

    // Takeoff lip platform & snow-capped observation cabin at top
    ctx.fillStyle = '#151e30';
    ctx.fillRect(bx - 11, topY, 22, 11);
    ctx.fillStyle = '#485978';
    ctx.fillRect(bx - 9, topY + 2, 18, 7);
    // Warm observation cabin windows
    ctx.fillStyle = '#ffd573';
    ctx.fillRect(bx - 6, topY + 4, 3, 3);
    ctx.fillRect(bx - 1, topY + 4, 3, 3);
    ctx.fillRect(bx + 4, topY + 4, 3, 3);
    // Thick snow cap on cabin roof
    ctx.fillStyle = '#b9d1ea';
    ctx.fillRect(bx - 12, topY - 2, 24, 3);
    ctx.fillStyle = '#edf5ff';
    ctx.fillRect(bx - 10, topY - 3, 20, 2);

    // Top antenna mast + tiny warm beacon lights
    ctx.fillStyle = '#25324a';
    ctx.fillRect(bx - 1, topY - 12, 2, 9);
    ctx.fillStyle = '#ff6b52';
    ctx.fillRect(bx - 1, topY - 13, 2, 2);
    ctx.fillStyle = '#ffd980';
    ctx.fillRect(bx + 48, topY + 55, 2, 2);
    ctx.fillRect(bx - 9, topY + 24, 2, 2);
    ctx.fillRect(bx + 7, topY + 42, 2, 2);

    // Sculpted snowy landing outrun slope curving down-right from ramp bottom into the fell snow
    const landSteps = 56;
    for (let i = 0; i < landSteps; i++) {
      const t = i / (landSteps - 1);
      const lx = Math.round(bx + 48 + t * 104);
      // Concave-to-level ski landing profile sweeping smoothly down into hillside
      const ly = Math.round(topY + 58 + Math.sin(t * Math.PI * 0.52) * 44 + t * 10);
      const trackW = Math.round(8 + t * 10);

      // Deep shaded hillside snow cut beneath outrun embankment
      ctx.fillStyle = '#263c5e';
      ctx.fillRect(lx, ly + trackW - 2, 3, 7);
      // Packed icy-blue ski landing track
      ctx.fillStyle = '#a8c6e4';
      ctx.fillRect(lx, ly, 3, trackW);
      // Bright moonlit upper snow crest & carved track lines
      ctx.fillStyle = '#dcedfb';
      ctx.fillRect(lx, ly, 3, Math.max(2, Math.round(trackW * 0.45)));
      ctx.fillStyle = '#eef7ff';
      ctx.fillRect(lx, ly - 1, 2, 2);

      // Dark timber side rails lining both edges of the outrun slope
      ctx.fillStyle = '#2e2420';
      ctx.fillRect(lx, ly - 2, 3, 2);
      ctx.fillRect(lx, ly + trackW - 1, 3, 2);
      if (i % 6 === 0) {
        ctx.fillStyle = '#4a3830';
        ctx.fillRect(lx, ly - 5, 2, 5);
        ctx.fillRect(lx, ly + trackW - 3, 2, 6);
        if (i % 12 === 0) {
          // Tall night ski-jump floodlight pole with soft amber cone washing the landing track
          ctx.fillStyle = '#25324a';
          ctx.fillRect(lx, ly - 15, 2, 14);
          ctx.fillStyle = '#ffd980';
          ctx.fillRect(lx - 1, ly - 16, 4, 2);
          ctx.fillStyle = '#fff8d4';
          ctx.fillRect(lx, ly - 16, 2, 1);
          ctx.globalAlpha = 0.08;
          ctx.fillStyle = '#ffd87a';
          for (let cy = 0; cy < 16; cy += 2) {
            const cw = 4 + Math.round(cy * 0.7);
            ctx.fillRect(lx - (cw >> 1) + 1, ly - 14 + cy, cw, 2);
          }
          ctx.globalAlpha = 1;
        }
      }
    }
  }

  // Right hillside distant Glass Igloo Pods nestled organically into snowy hill mounds
  function drawGlassIgloos(ctx) {
    // Each igloo rests on its own rounded moonlight snow mound + warm snow-bounce collar (zero dark fortress wall!)
    for (let i = 0; i < GLASS_IGLOOS.length; i++) {
      const ig = GLASS_IGLOOS[i];
      const cx = ig[0];
      const cy = ig[1];
      const r = ig[2];

      // Natural curved elliptical snow mound tapering smoothly into the Ounasvaara hillside
      for (let dy = 0; dy <= 8; dy++) {
        const t = dy / 8;
        const hw = Math.round(r + 3 + Math.sin(t * Math.PI * 0.68) * 7 - Math.max(0, dy - 6) * 2);
        const shiftX = Math.round((dy - 3) * 0.35);
        if (dy <= 2) {
          ctx.fillStyle = '#c4daee';
        } else if (dy <= 5) {
          ctx.fillStyle = '#9bb6d4';
        } else {
          ctx.fillStyle = '#6f8eb3';
        }
        ctx.fillRect(cx - hw + shiftX, cy + dy, hw * 2, 1);
      }

      // Soft tucked contact shadow under dome base collar
      ctx.fillStyle = '#3b567a';
      ctx.fillRect(cx - r - 2, cy + 2, (r + 2) * 2, 2);

      // Subtle warm amber snow-bounce pool on snow mound around dome
      ctx.fillStyle = '#8c7766';
      ctx.fillRect(cx - r - 5, cy + 1, (r + 5) * 2, 2);
      ctx.fillStyle = '#cf964a';
      ctx.fillRect(cx - r + 0, cy + 1, r * 2, 1);

      // Thick grounded dark timber-and-stone base collar
      ctx.fillStyle = '#232c3d';
      ctx.fillRect(cx - r - 1, cy - 1, (r + 1) * 2, 4);
      ctx.fillStyle = '#38465e';
      ctx.fillRect(cx - r, cy - 2, r * 2, 2);

      // Stepped geodesic glass dome rows glowing amber-gold inside
      for (let dy = 0; dy <= r; dy++) {
        const hw = Math.round(Math.sqrt(Math.max(0, r * r - dy * dy)));
        if (hw <= 0) continue;
        const y = cy - dy - 2;
        ctx.fillStyle = '#2c3d59';
        ctx.fillRect(cx - hw, y, hw * 2, 1);
        if (hw > 1) {
          const glowColor = dy < r * 0.42 ? '#ffcf70' : (dy < r * 0.72 ? '#ffa942' : '#d6782a');
          ctx.fillStyle = glowColor;
          ctx.fillRect(cx - hw + 1, y, hw * 2 - 2, 1);
        }
      }

      // Cozy bright inner hearth highlight & dark glass ribs
      ctx.fillStyle = '#fff0b8';
      ctx.fillRect(cx - Math.max(2, Math.floor(r * 0.35)), cy - 5, Math.max(4, Math.floor(r * 0.7)), 2);
      ctx.fillStyle = '#3b4e6e';
      ctx.fillRect(cx, cy - r - 1, 1, r - 1);

      // Subtle cool moonlight glass specular arc on upper-right rim
      ctx.fillStyle = '#dceeff';
      ctx.fillRect(cx + Math.max(1, Math.floor(r * 0.3)), cy - Math.floor(r * 0.85) - 1, Math.max(2, Math.floor(r * 0.32)), 1);
      ctx.fillRect(cx + Math.max(2, Math.floor(r * 0.5)), cy - Math.floor(r * 0.65) - 1, 2, 1);

      // Thick drifted snow berm collar tucking both flanks of the dome securely into the terrace
      ctx.fillStyle = '#9bb8d8';
      ctx.fillRect(cx - r - 5, cy + 1, 6, 4);
      ctx.fillRect(cx + r - 1, cy + 1, 6, 4);
      ctx.fillStyle = '#d8e9fa';
      ctx.fillRect(cx - r - 4, cy, 5, 2);
      ctx.fillRect(cx + r - 1, cy, 5, 2);
    }
  }

  function renderPass1(ctx, _mask, _cfg) {
    const off = document.createElement('canvas');
    off.width = W;
    off.height = H;
    const octx = off.getContext('2d');
    const img = octx.createImageData(W, H);
    const data = img.data;

    // Precompute fell profiles in 640x360 buffer coordinates
    const farFellY = new Float32Array(W);
    const mainFellY = new Float32Array(W);
    for (let x = 0; x < W; x++) {
      const fNoise = (fbm2(x * 0.025 + 2.4, 1.7) - 0.5) * 4.5 + (ridge3(x * 0.045 + 6.1, 3.2) - 0.5) * 2.4;
      const mNoise = (fbm2(x * 0.022 + 9.2, 4.3) - 0.5) * 3.8;
      farFellY[x] = evalProfile(FAR_FELL_PTS, x) + fNoise;
      mainFellY[x] = evalProfile(MAIN_FELL_PTS, x) + mNoise;
    }

    // Moon center in 640x360 space (used for cloud lighting bias)
    const moonX = 555;

    // Precomputed aurora tint colors
    const AUR_DEEP = [27, 110, 95];    // #1b6e5f deep emerald-teal
    const AUR_BRIGHT = [45, 168, 136]; // #2da888 luminous emerald
    const AUR_VIOLET = [75, 53, 120];  // #4b3578 Arctic violet upper veil

    for (let y = 0; y < H; y++) {
      const by4 = (y & 3) << 2;
      const skyT = clamp(y / 145, 0, 1);

      for (let x = 0; x < W; x++) {
        const bayer = BAYER4[by4 | (x & 3)];
        const pIdx = (y * W + x) << 2;
        const skyLimitY = Math.min(farFellY[x], mainFellY[x]);

        // 1. 16-Step Seamless Polar Night Sky (spread = 0.90 eliminates grid seams & Mach bands)
        let col = quantize(SKY_PAL, skyT, bayer, 0.90);

        // 2. Subtle Baked Aurora Base Veil strictly ABOVE the Ounasvaara fell ridge silhouette
        if (y >= 6 && y < skyLimitY - 2) {
          const ridgeClear = smoothstep(skyLimitY - 1, skyLimitY - 10, y);
          const wave1 = 30 + Math.sin(x * 0.0115 + 0.4) * 12 + Math.cos(x * 0.023) * 4;
          const wave2 = 44 + Math.sin(x * 0.0095 + 2.1) * 10 + Math.sin(x * 0.019) * 3;
          const curtainN = fbm3(x * 0.028 + 3.7, y * 0.016 + 1.2);

          // Ribbon 1 (primary arching emerald curtain across northern sky)
          const d1 = (y - wave1) / (13 + curtainN * 8);
          let a1 = 0;
          if (d1 > -1.35 && d1 < 0.60) {
            const bottomFade = d1 > 0 ? smoothstep(0.60, 0.0, d1) : 1.0;
            const topFade = d1 < 0 ? smoothstep(-1.35, -0.08, d1) : 1.0;
            const horizFade = smoothstep(0, 68, x) * smoothstep(640, 560, x);
            a1 = bottomFade * topFade * horizFade * (0.36 + curtainN * 0.30);
          }

          // Ribbon 2 (softer secondary band with violet crown)
          const d2 = (y - wave2) / (11 + curtainN * 7);
          let a2 = 0;
          if (d2 > -1.25 && d2 < 0.50) {
            const bottomFade = d2 > 0 ? smoothstep(0.50, 0.0, d2) : 1.0;
            const topFade = d2 < 0 ? smoothstep(-1.25, -0.05, d2) : 1.0;
            const horizFade = smoothstep(10, 95, x) * smoothstep(620, 500, x);
            a2 = bottomFade * topFade * horizFade * (0.24 + curtainN * 0.24);
          }

          const aTotal = clamp((a1 + a2 * 0.78) * ridgeClear, 0, 0.58);
          if (aTotal > 0.04) {
            const violetMix = smoothstep(0.0, -1.0, Math.min(d1, d2));
            const aurCol = violetMix > 0.52
              ? mixRgbDither(AUR_DEEP, AUR_VIOLET, (violetMix - 0.52) * 1.9, bayer)
              : mixRgbDither(AUR_DEEP, AUR_BRIGHT, clamp(aTotal * 1.45, 0, 1), bayer);
            col = mixRgbDither(col, aurCol, aTotal * 0.55, bayer);
          }
        }

        // 3. Soft Wispy Night-Lit Polar Clouds (also clipped above fell ridge)
        if (y < 82 && y < skyLimitY - 2) {
          let cVal = 0;
          for (let c = 0; c < CLOUD_WISPS.length; c++) {
            const cw = CLOUD_WISPS[c];
            const dx = (x - cw[0]) / cw[2];
            const dy = (y - cw[1]) / cw[3];
            const d2 = dx * dx + dy * dy;
            if (d2 < 1.35) {
              const n = fbm3(x * 0.052 + 7.2, y * 0.14 + 3.1);
              const w = (1.0 - d2 / 1.35) * cw[4] + (n - 0.5) * 0.54;
              if (w > cVal) cVal = w;
            }
          }
          if (cVal > 0.36) {
            const moonBias = clamp(1.0 - Math.abs(x - moonX) / 260, 0, 1) * 0.22;
            const cLit = clamp((cVal - 0.34) * 1.38 + moonBias, 0, 1);
            const cloudCol = quantize(CLOUD_PAL, cLit, bayer, 0.85);
            col = mixRgbDither(col, cloudCol, smoothstep(0.36, 0.56, cVal) * 0.70, bayer);
          }
        }

        // 6. Far Horizon Rolling Arctic Lapland Fells
        const fTop = farFellY[x];
        if (y >= fTop && y < 160) {
          const depth = clamp((y - fTop) / 50, 0, 1);
          const n0 = ridge3(x * 0.032 + 1.8, y * 0.055 + 0.9);
          const nx = ridge3((x + 2.0) * 0.032 + 1.8, y * 0.055 + 0.9);
          const ny = ridge3(x * 0.032 + 1.8, (y + 2.0) * 0.055 + 0.9);
          // Key moonlight from upper-right
          const lit = clamp(0.56 + (nx - n0) * 2.1 - (ny - n0) * 1.4 - depth * 0.40, 0, 1);
          col = quantize(FAR_FELL_PAL, lit, bayer, 0.72);
          // Crisp moonlight crest rim on top pixel of ridge
          if (y - fTop < 1.15) {
            col = [168, 198, 228];
          }
        }

        // 7. Mid-Distance Main Ounasvaara Fell (strong moonlight sculptural shading)
        const mTop = mainFellY[x];
        if (y >= mTop && y < 192) {
          const depth = clamp((y - mTop) / 62, 0, 1);
          const s0 = fbm3(x * 0.028 + 5.3, y * 0.052 + 2.1) * 0.58 + ridge3(x * 0.038 + 3.1, y * 0.048) * 0.42;
          const sx = fbm3((x + 2.2) * 0.028 + 5.3, y * 0.052 + 2.1) * 0.58 + ridge3((x + 2.2) * 0.038 + 3.1, y * 0.048) * 0.42;
          const sy = fbm3(x * 0.028 + 5.3, (y + 2.2) * 0.052 + 2.1) * 0.58 + ridge3(x * 0.038 + 3.1, (y + 2.2) * 0.048) * 0.42;
          const eastLight = smoothstep(0, 640, x) * 0.16;
          const lit = clamp(0.52 + (sx - s0) * 2.8 - (sy - s0) * 1.9 - depth * 0.34 + eastLight, 0, 1);
          col = quantize(MAIN_FELL_PAL, lit, bayer, 0.68);

          // Soft frosty crest rim separating fell from horizon mist
          if (y - mTop < 1.2) {
            col = [220, 235, 248];
          }
        }

        // 8. Softly Sculpted Rolling Snow-Bowl Base (y1280 = 290..445 -> y640 = 145..223 and below)
        if (y >= 142) {
          const driftTop = 146 + Math.sin(x * 0.012 + 0.6) * 4 + (fbm2(x * 0.024 + 3.3, 2.2) - 0.5) * 6;
          if (y >= driftTop) {
            const dNorm = clamp((y - driftTop) / 190, 0, 1);
            const w0 = fbm3(x * 0.020 + 2.1, y * 0.042 + 6.4);
            const wy = fbm3(x * 0.020 + 2.1, (y + 2.4) * 0.042 + 6.4);
            const waveBand = Math.sin(y * 0.11 + x * 0.008 + w0 * 3.8) * 0.08;
            // Subtle curved snow-bowl vignette: slightly brighter snow in center clearing
            const centerGlow = smoothstep(380, 90, Math.abs(x - 320)) * 0.14;
            const snowLit = clamp(0.42 + (wy - w0) * 2.1 + waveBand + centerGlow + dNorm * 0.18, 0, 1);
            const bowlCol = quantize(SNOW_BOWL_PAL, snowLit, bayer, 0.78);
            const edgeBlend = smoothstep(driftTop, driftTop + 7, y);
            col = mixRgbDither(col, bowlCol, edgeBlend, bayer);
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

    // Crisp 1280x720 polar moon/stars, high-detail Lapland landmarks & varied Arctic forest
    drawMoonAndStars(ctx);
    drawOunasvaaraSkiJump(ctx);
    drawGlassIgloos(ctx);
    drawTykkyForest(ctx);
  }

  PC.RovaniemiPasses.pass1 = renderPass1;
})(window);
