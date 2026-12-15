/* Zero-GC Istanbul live animations: white-and-yellow Bosphorus Vapur ferries
   with smoking funnels, red nostalgic tram on Galata Bridge, twinkling
   Bosphorus Bridge LEDs, glowing Blue Mosque mahya lights, soaring seagulls,
   shimmering sunset water reflections, and warm dusk lantern motes. */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const world = PC.Worlds.istanbul;
  const round = Math.round;

  // Pre-allocated typed arrays (Strict Zero-GC in animation loop)
  const GLINT_COUNT = 104;
  const glints = new Int16Array(GLINT_COUNT * 2);
  for (let i = 0; i < GLINT_COUNT; i++) {
    glints[i * 2] = 18 + round(PC.MathUtils.hash2D(i, 43) * 1244);
    glints[i * 2 + 1] = 362 + round(PC.MathUtils.hash2D(i, 79) * 120);
  }

  const BRIDGE_LED_COUNT = 24;
  const bridgeLeds = new Int16Array(BRIDGE_LED_COUNT * 2);
  for (let i = 0; i < BRIDGE_LED_COUNT; i++) {
    const bx = 764 + i * 10;
    let by = 258;
    if (bx < 816) {
      const u = (816 - bx) / 58;
      by = 156 + round(u * u * 100);
    } else if (bx <= 936) {
      const u = (bx - 876) / 60;
      by = 156 + round((1 - u * u) * 78);
    } else {
      const u = (bx - 936) / 58;
      by = 156 + round(u * u * 100);
    }
    bridgeLeds[i * 2] = bx;
    bridgeLeds[i * 2 + 1] = by;
  }

  const GULL_COUNT = 6;
  const gulls = new Int16Array(GULL_COUNT * 3);
  for (let i = 0; i < GULL_COUNT; i++) {
    gulls[i * 3] = 80 + i * 205;
    gulls[i * 3 + 1] = 112 + (i % 3) * 28;
    gulls[i * 3 + 2] = 16 + (i % 3) * 5;
  }

  const MOTE_COUNT = 18;
  const motes = new Int16Array(MOTE_COUNT * 3);
  for (let i = 0; i < MOTE_COUNT; i++) {
    motes[i * 3] = round(PC.MathUtils.hash2D(i, 19) * 1280);
    motes[i * 3 + 1] = 514 + round(PC.MathUtils.hash2D(i, 61) * 182);
    motes[i * 3 + 2] = 9 + round(PC.MathUtils.hash2D(i, 97) * 12);
  }

  // Shimmering saffron-gold sunset reflections on the Aegean-teal Bosphorus
  function bosphorusGlints(ctx, t) {
    ctx.fillStyle = '#ffe299';
    for (let i = 0; i < GLINT_COUNT; i++) {
      const x = glints[i * 2];
      const y = glints[i * 2 + 1];
      if (x > 572 && x < 678 && y > 448) continue;
      if (x > 764 && x < 844 && y > 380 && y < 444) continue;
      const phase = Math.sin(t * 2.5 + i * 0.85);
      if (phase < 0.4) continue;
      ctx.globalAlpha = phase * 0.74;
      ctx.fillRect(x + round(phase * 3), y, 4 + round(phase * 6), 1);
    }
    ctx.globalAlpha = 1;
  }

  // Twinkling LED lights along the distant Bosphorus Suspension Bridge
  function bosphorusBridgeLights(ctx, t) {
    for (let i = 0; i < BRIDGE_LED_COUNT; i++) {
      const pulse = 0.5 + 0.5 * Math.sin(t * 2.6 + i * 0.65);
      if (pulse < 0.3) continue;
      ctx.globalAlpha = pulse * 0.9;
      ctx.fillStyle = (i % 3 === 0) ? '#ffd77a' : ((i % 3 === 1) ? '#ff6b5e' : '#70e0d4');
      ctx.fillRect(bridgeLeds[i * 2], bridgeLeds[i * 2 + 1], 2, 2);
    }
    ctx.globalAlpha = 1;
  }

  // Warm glowing mahya light strand between Blue Mosque minarets & Maiden's Tower lantern
  function minaretMahya(ctx, t) {
    const glow = 0.65 + 0.35 * Math.sin(t * 2.2);
    ctx.globalAlpha = glow;
    ctx.fillStyle = '#ffe082';
    // Glowing mahya lights strung between Blue Mosque's central minarets (x=128..220)
    for (let i = 0; i < 12; i++) {
      const mx = 130 + i * 8;
      const sag = round(Math.sin((i / 11) * Math.PI) * 7);
      ctx.fillRect(mx, 140 + sag, 2, 2);
    }
    // Warm flickering lantern glow on Maiden's Tower cupola
    ctx.fillStyle = '#fff3d1';
    ctx.fillRect(798, 376, 12, 3);
    ctx.globalAlpha = glow * 0.35;
    ctx.fillStyle = '#ffd77a';
    ctx.fillRect(790, 372, 28, 10);
    ctx.globalAlpha = 1;
  }

  // Iconic Turkish crimson nostalgic tram gliding across Galata Bridge (x=856..1280)
  function nostalgicTram(ctx, t) {
    const tramW = 66;
    const span = 424 + tramW + 80;
    const x = 1280 - round((t * 46 + 140) % span);
    const y = 348;
    ctx.save();
    ctx.beginPath();
    ctx.rect(856, 336, 424, 30);
    ctx.clip();
    // Roof pantograph
    ctx.fillStyle = '#283044';
    ctx.fillRect(x + 26, y - 5, 14, 2);
    ctx.fillRect(x + 32, y - 3, 2, 4);
    // Tram body outline & classic Turkish crimson livery with cream band
    ctx.fillStyle = '#1e1924';
    ctx.fillRect(x, y, tramW, 18);
    ctx.fillStyle = '#c23b34';
    ctx.fillRect(x + 1, y + 1, tramW - 2, 16);
    ctx.fillStyle = '#f2e2c4';
    ctx.fillRect(x + 1, y + 11, tramW - 2, 3);
    ctx.fillStyle = '#872522';
    ctx.fillRect(x + 1, y + 14, tramW - 2, 3);
    // Warm lit passenger windows
    ctx.fillStyle = '#ffe599';
    for (let w = 0; w < 6; w++) {
      ctx.fillRect(x + 5 + w * 10, y + 3, 7, 7);
    }
    // Brass headlight beam facing west
    ctx.fillStyle = '#fff7db';
    ctx.fillRect(x + 1, y + 12, 3, 2);
    ctx.globalAlpha = 0.28;
    ctx.fillStyle = '#ffd77a';
    ctx.fillRect(x - 16, y + 10, 16, 6);
    ctx.globalAlpha = 1;
    ctx.restore();
  }

  // Iconic white-and-yellow Istanbul Vapur passenger ferry with smoking funnel
  function vapurFerry(ctx, t) {
    const a = t * 0.08 + 0.5;
    const x = 342 + round(226 * Math.cos(a));
    const y = 442 + round(1.2 * Math.sin(t * 2.1));
    const dir = Math.sin(a) > 0 ? 1 : -1;

    // Trailing foam wake
    ctx.fillStyle = '#e8f5f5';
    for (let i = 0; i < 24; i++) {
      const dist = 38 + i * 3;
      ctx.globalAlpha = Math.abs(Math.sin(a)) * (0.62 - i * 0.024);
      ctx.fillRect(x + dir * dist, y + 5 + round(Math.sin(i * 2.0 + t * 5.8) * 2), 6, 1);
    }
    ctx.globalAlpha = 1;

    // Smoking yellow funnel (Zero-GC rising puffs)
    for (let p = 0; p < 5; p++) {
      const age = (t * 1.4 + p * 0.45) % 2.2;
      const sx = x + dir * round(age * 14) - 2;
      const sy = y - 24 - round(age * 10);
      const sz = 4 + round(age * 2);
      ctx.globalAlpha = Math.max(0, 0.36 - age * 0.15);
      ctx.fillStyle = '#f2e2c4';
      ctx.fillRect(sx, sy, sz, sz - 1);
    }
    ctx.globalAlpha = 1;

    // Dark blue lower hull & white upper hull
    ctx.fillStyle = '#1e1924';
    ctx.fillRect(x - 46, y - 5, 92, 12);
    ctx.fillStyle = '#f5f0e4';
    ctx.fillRect(x - 44, y - 4, 88, 6);
    ctx.fillStyle = '#1d3c54';
    ctx.fillRect(x - 42, y + 2, 84, 4);
    ctx.fillStyle = '#c23b34';
    ctx.fillRect(x - 42, y + 5, 84, 1);

    // Double-deck white passenger superstructure with warm lit windows
    ctx.fillStyle = '#1e1924';
    ctx.fillRect(x - 34, y - 16, 68, 12);
    ctx.fillStyle = '#f5f0e4';
    ctx.fillRect(x - 33, y - 15, 66, 10);
    ctx.fillStyle = '#ffd77a';
    for (let wx = -30; wx <= 24; wx += 8) {
      ctx.fillRect(x + wx, y - 13, 5, 3);
      ctx.fillRect(x + wx, y - 8, 5, 3);
    }

    // Iconic Istanbul yellow Vapur funnel with black band
    ctx.fillStyle = '#1e1924';
    ctx.fillRect(x - 5, y - 25, 10, 10);
    ctx.fillStyle = '#f2b838';
    ctx.fillRect(x - 4, y - 24, 8, 8);
    ctx.fillStyle = '#1e1924';
    ctx.fillRect(x - 4, y - 24, 8, 2);

    // Shimmering water reflection beneath Vapur hull
    for (let j = 0; j < 5; j++) {
      ctx.globalAlpha = 0.32 - j * 0.05;
      ctx.fillStyle = j % 2 ? '#ffd77a' : '#f5f0e4';
      ctx.fillRect(x - 36 + round(Math.sin(j + t * 4.2) * 4), y + 7 + j * 2, 72 - j * 6, 1);
    }
    ctx.globalAlpha = 1;
  }

  // Second distant Vapur ferry cruising east of the pier
  function distantVapur(ctx, t) {
    const x = 900 + round(155 * Math.sin(t * 0.09 + 1.8));
    const y = 454 + round(Math.sin(t * 2.4));
    ctx.fillStyle = '#1e1924';
    ctx.fillRect(x - 28, y - 4, 56, 8);
    ctx.fillStyle = '#f5f0e4';
    ctx.fillRect(x - 26, y - 3, 52, 4);
    ctx.fillStyle = '#1d3c54';
    ctx.fillRect(x - 24, y + 1, 48, 2);
    ctx.fillStyle = '#1e1924';
    ctx.fillRect(x - 18, y - 10, 36, 7);
    ctx.fillStyle = '#f5f0e4';
    ctx.fillRect(x - 17, y - 9, 34, 5);
    ctx.fillStyle = '#ffd77a';
    for (let wx = -14; wx <= 10; wx += 6) ctx.fillRect(x + wx, y - 8, 4, 3);
    ctx.fillStyle = '#f2b838';
    ctx.fillRect(x - 2, y - 15, 5, 5);
  }

  // Soaring Bosphorus seagulls gliding above the strait & minarets
  function bosphorusSeagulls(ctx, t) {
    for (let i = 0; i < GULL_COUNT; i++) {
      const baseX = gulls[i * 3];
      const baseY = gulls[i * 3 + 1];
      const spd = gulls[i * 3 + 2];
      const x = round((baseX + t * spd) % 1320) - 20;
      const flap = round(Math.sin(t * 6.2 + i * 1.4) * 2);
      const y = baseY + round(Math.sin(t * 1.4 + i) * 5);
      ctx.fillStyle = '#fff8e8';
      ctx.fillRect(x - 4, y + flap, 3, 1);
      ctx.fillRect(x - 1, y, 3, 2);
      ctx.fillRect(x + 2, y + flap, 3, 1);
    }
  }

  // Gentle warm sunset lantern motes drifting over the evening promenade
  function driftingMotes(ctx, t) {
    for (let i = 0; i < MOTE_COUNT; i++) {
      const baseX = motes[i * 3];
      const baseY = motes[i * 3 + 1];
      const spd = motes[i * 3 + 2];
      const x = round((baseX + t * spd) % 1280);
      const y = baseY + round(Math.sin(t * 1.8 + i * 1.2) * 7);
      ctx.fillStyle = (i & 1) ? '#ffd77a' : '#f2935c';
      ctx.fillRect(x, y, 2, 2);
    }
  }

  world.renderBehindEntities = function (ctx, t) {
    bosphorusGlints(ctx, t);
    bosphorusBridgeLights(ctx, t);
    minaretMahya(ctx, t);
    nostalgicTram(ctx, t);
    vapurFerry(ctx, t);
    distantVapur(ctx, t);
    bosphorusSeagulls(ctx, t);
  };

  world.renderAboveEntities = function (ctx, t, cfg, math, custom) {
    if (custom) return;
    driftingMotes(ctx, t);
  };
})(window);
