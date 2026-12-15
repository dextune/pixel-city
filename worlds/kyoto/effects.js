/* Zero-GC Kyoto live animations: Kamo River lantern glints, Keihan riverside
   train, wooden wasen river boats, floating toro-nagashi paper lanterns,
   Kinkaku-ji golden shimmer and foreground drifting sakura petals. */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const world = PC.Worlds.kyoto;
  const round = Math.round;

  // Pre-allocated typed arrays (Strict Zero-GC in animation loop)
  const GLINT_COUNT = 92;
  const glints = new Int16Array(GLINT_COUNT * 2);
  for (let i = 0; i < GLINT_COUNT; i++) {
    glints[i * 2] = 18 + round(PC.MathUtils.hash2D(i, 43) * 1244);
    glints[i * 2 + 1] = 366 + round(PC.MathUtils.hash2D(i, 79) * 116);
  }

  // 14 floating toro-nagashi paper river lanterns drifting gently downstream
  const LANTERN_COUNT = 14;
  const riverLanterns = new Int16Array(LANTERN_COUNT * 3);
  for (let i = 0; i < LANTERN_COUNT; i++) {
    riverLanterns[i * 3] = round(PC.MathUtils.hash2D(i, 31) * 1280);
    riverLanterns[i * 3 + 1] = 432 + round(PC.MathUtils.hash2D(i, 67) * 44);
    riverLanterns[i * 3 + 2] = 5 + round(PC.MathUtils.hash2D(i, 89) * 5);
  }

  // 22 foreground sakura petals drifting across the lower promenade
  const PETAL_COUNT = 22;
  const petals = new Int16Array(PETAL_COUNT * 3);
  for (let i = 0; i < PETAL_COUNT; i++) {
    petals[i * 3] = round(PC.MathUtils.hash2D(i, 19) * 1280);
    petals[i * 3 + 1] = 514 + round(PC.MathUtils.hash2D(i, 61) * 190);
    petals[i * 3 + 2] = 10 + round(PC.MathUtils.hash2D(i, 97) * 12);
  }

  // Shimmering Kamo River lantern & twilight reflections
  function kamoGlints(ctx, t) {
    for (let i = 0; i < GLINT_COUNT; i++) {
      const x = glints[i * 2];
      const y = glints[i * 2 + 1];
      if (x > 578 && x < 682 && y > 448) continue;
      const phase = Math.sin(t * 2.2 + i * 0.85);
      if (phase < 0.40) continue;
      ctx.globalAlpha = phase * 0.68;
      ctx.fillStyle = (i % 4 === 0) ? '#f2b8c6' : '#ffd87d';
      ctx.fillRect(x + round(phase * 3), y, 4 + round(phase * 6), 1);
    }
    ctx.globalAlpha = 1;
  }

  // Classic emerald-green & cream Keihan riverside train gliding along the far bank
  function keihanTrain(ctx, t) {
    const trainLen = 180;
    const span = 1280 + trainLen + 140;
    const x = -trainLen + round((t * 48) % span);
    const y = 334;
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 326, 1280, 24);
    ctx.clip();
    for (let c = 0; c < 4; c++) {
      const cx = x + c * 45;
      ctx.fillStyle = '#1d1826';
      ctx.fillRect(cx, y, 43, 14);
      // Keihan deep green upper livery & soft cream lower band
      ctx.fillStyle = '#2d6347';
      ctx.fillRect(cx + 1, y + 1, 41, 7);
      ctx.fillStyle = '#ece2d4';
      ctx.fillRect(cx + 1, y + 8, 41, 5);
      ctx.fillStyle = '#73a668';
      ctx.fillRect(cx + 1, y + 7, 41, 1);
      // Warm glowing commuter windows
      ctx.fillStyle = '#ffe9ad';
      for (let w = 0; w < 5; w++) {
        ctx.fillRect(cx + 4 + w * 7, y + 3, 5, 4);
      }
      if (c < 3) {
        ctx.fillStyle = '#1d1826';
        ctx.fillRect(cx + 43, y + 3, 2, 9);
      }
    }
    // Front headlight beam
    ctx.fillStyle = '#fff5d6';
    ctx.fillRect(x + trainLen - 5, y + 9, 3, 2);
    ctx.globalAlpha = 0.24;
    ctx.fillStyle = '#ffd87d';
    ctx.fillRect(x + trainLen - 2, y + 7, 16, 6);
    ctx.globalAlpha = 1;
    ctx.restore();
  }

  // Traditional wooden wasen river boat with glowing paper bow lantern
  function kamoBoat(ctx, t) {
    const a = t * 0.065 + 0.9;
    const x = 356 + round(190 * Math.cos(a));
    const y = 450 + round(1.2 * Math.sin(t * 2.0));
    const dir = Math.sin(a) > 0 ? 1 : -1;

    // Gentle trailing ripple wake
    ctx.fillStyle = '#d6c8e0';
    for (let i = 0; i < 16; i++) {
      const dist = 26 + i * 3;
      ctx.globalAlpha = Math.abs(Math.sin(a)) * (0.50 - i * 0.028);
      ctx.fillRect(x + dir * dist, y + 3 + round(Math.sin(i * 1.9 + t * 5) * 1.5), 5, 1);
    }
    ctx.globalAlpha = 1;

    // Curved dark-cedar wooden hull
    ctx.fillStyle = '#1d1826';
    ctx.fillRect(x - 30, y - 4, 60, 8);
    ctx.fillStyle = '#6e4937';
    ctx.fillRect(x - 28, y - 3, 56, 5);
    ctx.fillStyle = '#a67554';
    ctx.fillRect(x - 26, y - 3, 52, 2);

    // Woven bamboo canopy roof (yakatabune style)
    ctx.fillStyle = '#1d1826';
    ctx.fillRect(x - 16, y - 12, 32, 9);
    ctx.fillStyle = '#8f6948';
    ctx.fillRect(x - 14, y - 11, 28, 3);
    ctx.fillStyle = '#ffd87d';
    ctx.fillRect(x - 12, y - 8, 24, 4);
    ctx.fillStyle = '#4a3531';
    ctx.fillRect(x - 4, y - 8, 2, 4);
    ctx.fillRect(x + 4, y - 8, 2, 4);

    // Glowing red paper lantern at the bow
    const bowX = x - dir * 24;
    ctx.fillStyle = '#c94432';
    ctx.fillRect(bowX - 2, y - 10, 5, 6);
    ctx.fillStyle = '#ffe9ad';
    ctx.fillRect(bowX - 1, y - 9, 3, 4);

    // Shimmering water reflection beneath boat
    for (let j = 0; j < 4; j++) {
      ctx.globalAlpha = 0.34 - j * 0.065;
      ctx.fillStyle = (j & 1) ? '#ffd87d' : '#524970';
      ctx.fillRect(x - 24 + round(Math.sin(j + t * 4.2) * 3), y + 5 + j * 2, 48 - j * 4, 1);
    }
    ctx.globalAlpha = 1;
  }

  // Softly glowing floating Toro-Nagashi paper lanterns drifting along the Kamo River
  function toroNagashiLanterns(ctx, t) {
    for (let i = 0; i < LANTERN_COUNT; i++) {
      const baseX = riverLanterns[i * 3];
      const baseY = riverLanterns[i * 3 + 1];
      const spd = riverLanterns[i * 3 + 2];
      const x = round((baseX + t * spd) % 1280);
      if (x > 576 && x < 684 && baseY > 446) continue;
      const y = baseY + round(Math.sin(t * 2.1 + i * 1.4) * 1.2);
      const pulse = 0.72 + 0.28 * Math.sin(t * 3.1 + i * 2.3);

      // Warm reflected glow on water below
      ctx.globalAlpha = 0.32 * pulse;
      ctx.fillStyle = '#ffd87d';
      ctx.fillRect(x - 3, y + 3, 9, 2);
      ctx.fillRect(x - 1, y + 5, 5, 2);

      // Wooden float & glowing paper cube
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#3d2824';
      ctx.fillRect(x - 1, y + 1, 5, 2);
      ctx.fillStyle = (i % 3 === 0) ? '#f2b8c6' : '#ffd87d';
      ctx.fillRect(x, y - 3, 3, 4);
      ctx.fillStyle = '#fff9e6';
      ctx.fillRect(x + 1, y - 2, 1, 2);
    }
    ctx.globalAlpha = 1;
  }

  // Subtle twilight sparkle on Kinkaku-ji & Yasaka Pagoda spire
  function templeSparkles(ctx, t) {
    const glint = 0.5 + 0.5 * Math.sin(t * 2.4);
    if (glint > 0.4) {
      ctx.globalAlpha = glint * 0.85;
      ctx.fillStyle = '#fff5d6';
      const arm = 3 + round(glint * 5);
      ctx.fillRect(168 - arm, 169, arm * 2 + 1, 1);
      ctx.fillRect(168, 169 - arm, 1, arm * 2 + 1);
      ctx.globalAlpha = 1;
    }
  }

  // Foreground drifting sakura petals sweeping gently across the promenade
  function foregroundPetals(ctx, t) {
    for (let i = 0; i < PETAL_COUNT; i++) {
      const baseX = petals[i * 3];
      const baseY = petals[i * 3 + 1];
      const spd = petals[i * 3 + 2];
      const x = round((baseX - t * spd + 12800) % 1280);
      const y = baseY + round(Math.sin(t * 2.0 + i * 1.35) * 6);
      ctx.fillStyle = (i % 3 === 0) ? '#ffe3ec' : '#f2b8c6';
      ctx.fillRect(x, y, 2, 2);
    }
  }

  world.renderBehindEntities = function (ctx, t) {
    kamoGlints(ctx, t);
    templeSparkles(ctx, t);
    keihanTrain(ctx, t);
    kamoBoat(ctx, t);
    toroNagashiLanterns(ctx, t);
  };

  world.renderAboveEntities = function (ctx, t, cfg, math, custom) {
    if (custom) return;
    foregroundPetals(ctx, t);
  };
})(window);
