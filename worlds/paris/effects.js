/* Zero-GC Paris live animations: shimmering Seine sunset glints, Eiffel Tower
   sparkling twinkle lights & rotating summit searchlight, glass-roofed
   Bateau-Mouche cruise boat, vintage red Parisian bus crossing Pont Alexandre III,
   drifting Montgolfiere hot-air balloon and foreground golden autumn leaves. */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const world = PC.Worlds.paris;
  const round = Math.round;

  // Pre-allocated typed arrays (Strict Zero-GC inside animation loop)
  // 1. 96 shimmering Seine golden sunset glints
  const GLINT_COUNT = 96;
  const glints = new Int16Array(GLINT_COUNT * 2);
  for (let i = 0; i < GLINT_COUNT; i++) {
    glints[i * 2] = 16 + round(PC.MathUtils.hash2D(i, 41) * 1248);
    glints[i * 2 + 1] = 366 + round(PC.MathUtils.hash2D(i, 79) * 116);
  }

  // 2. 42 Eiffel Tower signature golden sparkling twinkle lights along the iron lattice
  const SPARKLE_COUNT = 42;
  const eiffelSparkles = new Int16Array(SPARKLE_COUNT * 3);
  for (let i = 0; i < SPARKLE_COUNT; i++) {
    const u = PC.MathUtils.hash2D(i, 17);
    const sy = 78 + round(u * 256);
    let halfW;
    if (sy < 204) {
      halfW = 7 + round((sy - 76) * 0.10);
    } else if (sy < 266) {
      halfW = 20 + round((sy - 204) * 0.30);
    } else {
      halfW = 38 + round((sy - 266) * 0.34);
    }
    const sx = 294 + round((PC.MathUtils.hash2D(i, 53) * 2 - 1) * halfW);
    eiffelSparkles[i * 3] = sx;
    eiffelSparkles[i * 3 + 1] = sy;
    eiffelSparkles[i * 3 + 2] = round(PC.MathUtils.hash2D(i, 89) * 60);
  }

  // 3. 22 foreground golden autumn plane-tree leaves drifting across the promenade
  const LEAF_COUNT = 22;
  const leaves = new Int16Array(LEAF_COUNT * 3);
  for (let i = 0; i < LEAF_COUNT; i++) {
    leaves[i * 3] = round(PC.MathUtils.hash2D(i, 23) * 1280);
    leaves[i * 3 + 1] = 516 + round(PC.MathUtils.hash2D(i, 67) * 188);
    leaves[i * 3 + 2] = 9 + round(PC.MathUtils.hash2D(i, 97) * 11);
  }

  // 1. Shimmering Seine golden-hour sunset glints
  function seineGlints(ctx, t) {
    for (let i = 0; i < GLINT_COUNT; i++) {
      const x = glints[i * 2];
      const y = glints[i * 2 + 1];
      if (x > 578 && x < 682 && y > 450) continue;
      const phase = Math.sin(t * 2.3 + i * 0.87);
      if (phase < 0.38) continue;
      ctx.globalAlpha = phase * 0.68;
      ctx.fillStyle = (i % 4 === 0) ? '#ffe8b0' : '#ffd670';
      ctx.fillRect(x + round(phase * 3), y, 4 + round(phase * 6), 1);
    }
    ctx.globalAlpha = 1;
  }

  // 2. Eiffel Tower sparkling golden twinkle lights & sweeping summit searchlight beam
  function eiffelSparkleAndBeacon(ctx, t) {
    // Rotating summit searchlight twin beams sweeping gently from (294, 48)
    const sweep = Math.sin(t * 0.72);
    const beamLen = 116;
    const beamDy = -10 + round(Math.cos(t * 0.72) * 14);
    const dir = sweep >= 0 ? 1 : -1;
    const mag = 0.25 + 0.75 * Math.abs(sweep);
    ctx.fillStyle = '#fff5cf';
    for (let s = 1; s <= 12; s++) {
      const f = s / 12;
      const bx = 294 + round(dir * f * beamLen * mag);
      const by = 48 + round(f * beamDy);
      const bh = 2 + round(f * 8);
      ctx.globalAlpha = (1 - f * 0.82) * 0.24;
      ctx.fillRect(bx, by - (bh >> 1), 11, bh);
    }
    // Warm summit lantern core
    ctx.globalAlpha = 0.85;
    ctx.fillStyle = '#fff9de';
    ctx.fillRect(292, 46, 4, 4);

    // Signature golden sparkling twinkle lights along the wrought-iron lattice
    for (let i = 0; i < SPARKLE_COUNT; i++) {
      const sx = eiffelSparkles[i * 3];
      const sy = eiffelSparkles[i * 3 + 1];
      const off = eiffelSparkles[i * 3 + 2];
      const pulse = Math.sin(t * 5.4 + off * 0.37);
      if (pulse < 0.66) continue;
      const intensity = (pulse - 0.66) / 0.34;
      ctx.globalAlpha = 0.55 + intensity * 0.45;
      ctx.fillStyle = (i % 3 === 0) ? '#ffffff' : '#ffe599';
      ctx.fillRect(sx, sy, 2, 2);
      if (intensity > 0.65) {
        ctx.globalAlpha = 0.45;
        ctx.fillRect(sx - 2, sy, 6, 1);
        ctx.fillRect(sx, sy - 2, 1, 6);
      }
    }
    ctx.globalAlpha = 1;
  }

  // 3. Classic glass-roofed Bateau-Mouche cruise boat gliding along the Seine
  function bateauMouche(ctx, t) {
    const a = t * 0.055 + 0.6;
    const x = 342 + round(200 * Math.cos(a));
    const y = 450 + round(1.2 * Math.sin(t * 1.9));
    const dir = Math.sin(a) > 0 ? 1 : -1;

    // Trailing foamy ripple wake behind stern
    ctx.fillStyle = '#c8d9eb';
    for (let i = 0; i < 18; i++) {
      const dist = 42 + i * 3;
      ctx.globalAlpha = Math.abs(Math.sin(a)) * (0.52 - i * 0.025);
      ctx.fillRect(x + dir * dist, y + 3 + round(Math.sin(i * 1.8 + t * 4.8) * 1.6), 6, 1);
    }
    ctx.globalAlpha = 1;

    // Sleek cream & navy Bateau-Mouche river cruiser hull
    ctx.fillStyle = '#1c1724';
    ctx.fillRect(x - 42, y - 5, 84, 9);
    ctx.fillStyle = '#f5ebd6';
    ctx.fillRect(x - 40, y - 4, 80, 4);
    ctx.fillStyle = '#233659';
    ctx.fillRect(x - 40, y, 80, 3);
    ctx.fillStyle = '#a82834';
    ctx.fillRect(x - 38, y - 1, 76, 1);

    // Panoramic glowing glass salon & open upper observation deck
    ctx.fillStyle = '#1c1724';
    ctx.fillRect(x - 32, y - 13, 64, 9);
    ctx.fillStyle = '#ffd670';
    ctx.fillRect(x - 30, y - 11, 60, 6);
    ctx.fillStyle = '#fff5d6';
    ctx.fillRect(x - 28, y - 10, 56, 2);
    // Steel glass-roof mullions
    ctx.fillStyle = '#364661';
    for (let m = -24; m <= 24; m += 8) {
      ctx.fillRect(x + m, y - 12, 2, 7);
    }
    // Roof trim & upper railing
    ctx.fillStyle = '#f5ebd6';
    ctx.fillRect(x - 28, y - 14, 56, 2);

    // Warm bow floodlight beam illuminating the Seine ahead
    const bowX = x - dir * 38;
    ctx.fillStyle = '#fff9de';
    ctx.fillRect(bowX - 1, y - 6, 3, 3);
    ctx.globalAlpha = 0.22;
    ctx.fillStyle = '#ffd670';
    ctx.fillRect(dir > 0 ? bowX - 18 : bowX + 2, y - 7, 16, 6);

    // Shimmering golden window reflection on the dark indigo Seine below
    for (let j = 0; j < 4; j++) {
      ctx.globalAlpha = 0.34 - j * 0.065;
      ctx.fillStyle = (j & 1) ? '#ffd670' : '#4a6285';
      ctx.fillRect(x - 32 + round(Math.sin(j + t * 4.1) * 3), y + 5 + j * 2, 64 - j * 6, 1);
    }
    ctx.globalAlpha = 1;
  }

  // 4. Vintage red Parisian open-top tourist bus crossing Pont Alexandre III
  function vintageParisBus(ctx, t) {
    const span = 520;
    const x = 152 + round((t * 34) % span);
    const y = 366;
    ctx.save();
    ctx.beginPath();
    ctx.rect(182, 354, 444, 28);
    ctx.clip();

    // Bus silhouette & crimson Belle Epoque double-deck body
    ctx.fillStyle = '#1c1724';
    ctx.fillRect(x, y, 34, 14);
    ctx.fillStyle = '#b82a36';
    ctx.fillRect(x + 1, y + 1, 32, 11);
    ctx.fillStyle = '#f5ebd6';
    ctx.fillRect(x + 1, y + 6, 32, 2);
    // Warm lit lower windows & open upper sightseeing railing
    ctx.fillStyle = '#ffe599';
    for (let w = 0; w < 4; w++) {
      ctx.fillRect(x + 4 + w * 7, y + 8, 5, 3);
    }
    ctx.fillStyle = '#e8dcc6';
    ctx.fillRect(x + 2, y - 3, 30, 3);
    ctx.fillStyle = '#781d27';
    ctx.fillRect(x + 4, y - 2, 26, 2);
    // Wheels & warm headlight
    ctx.fillStyle = '#1c1724';
    ctx.fillRect(x + 5, y + 12, 4, 3);
    ctx.fillRect(x + 25, y + 12, 4, 3);
    ctx.fillStyle = '#fff8de';
    ctx.fillRect(x + 32, y + 9, 2, 2);
    ctx.globalAlpha = 0.25;
    ctx.fillStyle = '#ffd670';
    ctx.fillRect(x + 34, y + 7, 10, 5);
    ctx.globalAlpha = 1;
    ctx.restore();
  }

  // 5. Drifting Montgolfiere hot-air balloon floating across the golden-hour sky
  function montgolfiereBalloon(ctx, t) {
    const bx = 660 + round(156 * Math.sin(t * 0.042 + 0.4));
    const by = 56 + round(7 * Math.sin(t * 0.35));

    // Suspension ropes & tiny wicker gondola basket
    ctx.fillStyle = '#2d2433';
    ctx.fillRect(bx - 3, by + 13, 1, 6);
    ctx.fillRect(bx + 2, by + 13, 1, 6);
    ctx.fillStyle = '#8c5d37';
    ctx.fillRect(bx - 4, by + 19, 8, 5);
    ctx.fillStyle = '#c9935b';
    ctx.fillRect(bx - 3, by + 20, 6, 2);

    // Subtle burner flicker inside balloon throat
    const burn = Math.sin(t * 2.8);
    if (burn > 0.3) {
      ctx.fillStyle = '#ffd670';
      ctx.fillRect(bx - 1, by + 14, 2, 3);
    }

    // Striped crimson, gold & cream Parisian Montgolfiere envelope
    ctx.fillStyle = '#1c1724';
    ctx.fillRect(bx - 11, by - 5, 22, 12);
    ctx.fillRect(bx - 8, by - 11, 16, 21);
    ctx.fillRect(bx - 5, by - 13, 10, 26);

    ctx.fillStyle = '#a82834';
    ctx.fillRect(bx - 10, by - 4, 20, 10);
    ctx.fillRect(bx - 7, by - 10, 14, 19);
    ctx.fillRect(bx - 4, by - 12, 8, 24);

    // Vertical cream & golden-apricot gores
    ctx.fillStyle = '#ffd670';
    ctx.fillRect(bx - 6, by - 9, 3, 18);
    ctx.fillRect(bx + 3, by - 9, 3, 18);
    ctx.fillStyle = '#fff3d6';
    ctx.fillRect(bx - 2, by - 11, 4, 22);
    // Ornamental gold equatorial band
    ctx.fillStyle = '#ffd670';
    ctx.fillRect(bx - 10, by, 20, 2);
  }

  // 6. Gentle drifting golden autumn plane-tree leaves in foreground
  function foregroundLeaves(ctx, t) {
    for (let i = 0; i < LEAF_COUNT; i++) {
      const baseX = leaves[i * 3];
      const baseY = leaves[i * 3 + 1];
      const spd = leaves[i * 3 + 2];
      const x = round((baseX - t * spd + 12800) % 1280);
      const y = baseY + round(Math.sin(t * 1.9 + i * 1.45) * 6);
      ctx.fillStyle = (i % 3 === 0) ? '#ffe08a' : (i % 2 === 0 ? '#e6b85c' : '#c97a42');
      ctx.fillRect(x, y, 3, 2);
      ctx.fillRect(x + 1, y - 1, 1, 1);
    }
  }

  world.renderBehindEntities = function (ctx, t) {
    montgolfiereBalloon(ctx, t);
    eiffelSparkleAndBeacon(ctx, t);
    seineGlints(ctx, t);
    vintageParisBus(ctx, t);
    bateauMouche(ctx, t);
  };

  world.renderAboveEntities = function (ctx, t, cfg, math, custom) {
    if (custom) return;
    foregroundLeaves(ctx, t);
  };
})(window);
