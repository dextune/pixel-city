/* Zero-GC London live animations: River Thames dusk glints, slowly rotating
   London Eye wheel with 16 glowing glass passenger capsules, crimson Red Double-Decker
   buses & black cab crossing Tower Bridge, Thames Clipper commuter catamaran,
   Big Ben & skyline light shimmer, and drifting twilight river mist specks. */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const world = PC.Worlds.london;
  const round = Math.round;

  // Pre-allocated typed arrays (Strict Zero-GC in animation loop)
  const GLINT_COUNT = 112;
  const glints = new Int16Array(GLINT_COUNT * 2);
  for (let i = 0; i < GLINT_COUNT; i++) {
    glints[i * 2] = 16 + round(PC.MathUtils.hash2D(i, 41) * 1248);
    glints[i * 2 + 1] = 364 + round(PC.MathUtils.hash2D(i, 83) * 116);
  }

  // Pre-allocated unit-circle ring points for continuous London Eye steel rim (180 steps)
  const RIM_STEPS = 180;
  const RIM_COS = new Float32Array(RIM_STEPS);
  const RIM_SIN = new Float32Array(RIM_STEPS);
  for (let i = 0; i < RIM_STEPS; i++) {
    const a = (Math.PI * 2 * i) / RIM_STEPS;
    RIM_COS[i] = Math.cos(a);
    RIM_SIN[i] = Math.sin(a);
  }

  // Pre-allocated drifting twilight mist / warm firefly-drizzle specks
  const SPECK_COUNT = 22;
  const specks = new Int16Array(SPECK_COUNT * 3);
  for (let i = 0; i < SPECK_COUNT; i++) {
    specks[i * 3] = round(PC.MathUtils.hash2D(i, 23) * 1280);
    specks[i * 3 + 1] = 514 + round(PC.MathUtils.hash2D(i, 67) * 184);
    specks[i * 3 + 2] = 8 + round(PC.MathUtils.hash2D(i, 91) * 12);
  }

  // 1. Shimmering River Thames blue-hour & golden clockface water glints
  function thamesGlints(ctx, t) {
    for (let i = 0; i < GLINT_COUNT; i++) {
      const x = glints[i * 2];
      const y = glints[i * 2 + 1];
      if (x > 578 && x < 682 && y > 448) continue;
      const phase = Math.sin(t * 2.4 + i * 0.88);
      if (phase < 0.36) continue;
      const warm = (x > 46 && x < 244) || (x > 534 && x < 666) || (x > 990 && x < 1230);
      ctx.fillStyle = warm ? '#ffdf8c' : '#8ec4e8';
      ctx.globalAlpha = phase * (warm ? 0.72 : 0.54);
      ctx.fillRect(x + round(phase * 3), y, 4 + round(phase * 6), 1);
    }
    ctx.globalAlpha = 1;
  }

  // 2. Live Rotating London Eye Ferris Wheel (16 spokes + double steel rim + 16 glass capsules)
  function drawPixelLine(ctx, x0, y0, x1, y1, color, size) {
    ctx.fillStyle = color;
    const dx = x1 - x0;
    const dy = y1 - y0;
    const steps = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dy))));
    for (let s = 0; s <= steps; s += 2) {
      ctx.fillRect(round(x0 + (dx * s) / steps), round(y0 + (dy * s) / steps), size, size);
    }
  }

  function londonEyeWheel(ctx, t) {
    const cx = 370;
    const cy = 254;
    const rOuter = 82;
    const rInner = 75;
    const rot = t * 0.14;

    // 16 rotating radial steel tension spokes
    for (let i = 0; i < 16; i++) {
      const a = rot + (i * Math.PI) / 8;
      const gx = cx + round(Math.cos(a) * rInner);
      const gy = cy + round(Math.sin(a) * rInner);
      ctx.globalAlpha = (i & 1) ? 0.62 : 0.44;
      drawPixelLine(ctx, cx, cy, gx, gy, (i & 1) ? '#d9e6f5' : '#8da5c4', 1);
    }
    ctx.globalAlpha = 1;

    // Crisp double pixel steel rim ring (Zero-GC using pre-allocated trig table)
    for (let i = 0; i < RIM_STEPS; i++) {
      const ca = RIM_COS[i];
      const sa = RIM_SIN[i];
      const ox = cx + round(ca * rOuter);
      const oy = cy + round(sa * rOuter);
      const ix = cx + round(ca * rInner);
      const iy = cy + round(sa * rInner);
      ctx.fillStyle = '#141926';
      ctx.fillRect(ox - 1, oy - 1, 3, 3);
      ctx.fillStyle = '#e8f1fc';
      ctx.fillRect(ox, oy, 2, 2);
      ctx.fillStyle = '#9bb3d1';
      ctx.fillRect(ix, iy, 1, 1);
    }

    // 16 upright oval glass passenger capsules illuminated warmly at blue hour
    for (let i = 0; i < 16; i++) {
      const a = rot + (i * Math.PI) / 8;
      const px = cx + round(Math.cos(a) * (rOuter + 2));
      const py = cy + round(Math.sin(a) * (rOuter + 2));
      ctx.fillStyle = '#141926';
      ctx.fillRect(px - 4, py - 3, 9, 6);
      ctx.fillStyle = '#b8d7f5';
      ctx.fillRect(px - 3, py - 2, 7, 4);
      ctx.fillStyle = (i & 1) ? '#ffe099' : '#ffd073';
      ctx.fillRect(px - 2, py - 1, 5, 2);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(px - 2, py - 2, 3, 1);
    }

    // Re-draw foreground A-frame hub cap so wheel sits inside its cantilevered mount
    ctx.fillStyle = '#141926';
    ctx.fillRect(cx - 5, cy - 5, 11, 11);
    ctx.fillStyle = '#e3ebf5';
    ctx.fillRect(cx - 4, cy - 4, 9, 9);
    ctx.fillStyle = '#ffd885';
    ctx.fillRect(cx - 2, cy - 2, 5, 5);
  }

  // 3. Iconic Red Double-Decker Buses & Black Cab crossing Tower Bridge
  function drawDoubleDeckerBus(ctx, x, y, dir) {
    // Dark outline & iconic London crimson lower + upper decks
    ctx.fillStyle = '#141926';
    ctx.fillRect(x, y - 13, 30, 15);
    ctx.fillStyle = '#c9342b';
    ctx.fillRect(x + 1, y - 12, 28, 12);
    // Bright top rim highlight & classic cream mid-deck stripe
    ctx.fillStyle = '#e8584d';
    ctx.fillRect(x + 2, y - 12, 26, 1);
    ctx.fillStyle = '#f2ead6';
    ctx.fillRect(x + 1, y - 6, 28, 1);
    // Warm glowing upper & lower deck windows
    ctx.fillStyle = '#ffe599';
    for (let w = 0; w < 5; w++) {
      ctx.fillRect(x + 3 + w * 5, y - 10, 3, 3);
      ctx.fillRect(x + 3 + w * 5, y - 4, 3, 3);
    }
    // Wheels
    ctx.fillStyle = '#141926';
    ctx.fillRect(x + 4, y + 1, 5, 2);
    ctx.fillRect(x + 21, y + 1, 5, 2);
    // Warm headlight cone & red tail light
    if (dir > 0) {
      ctx.fillStyle = '#fff6cc';
      ctx.fillRect(x + 29, y - 3, 3, 2);
      ctx.fillStyle = '#ff6b57';
      ctx.fillRect(x - 1, y - 3, 1, 2);
    } else {
      ctx.fillStyle = '#fff6cc';
      ctx.fillRect(x - 2, y - 3, 3, 2);
      ctx.fillStyle = '#ff6b57';
      ctx.fillRect(x + 30, y - 3, 1, 2);
    }
  }

  function towerBridgeTraffic(ctx, t) {
    const deckY = 294;
    ctx.save();
    ctx.beginPath();
    ctx.rect(944, 274, 334, 34);
    ctx.clip();

    // West-to-east iconic London Red Double-Decker bus
    const bus1X = 910 + round((t * 34) % 410);
    drawDoubleDeckerBus(ctx, bus1X, deckY, 1);

    // East-to-west second Red Double-Decker bus
    const bus2X = 1310 - round((t * 29 + 190) % 410);
    drawDoubleDeckerBus(ctx, bus2X, deckY + 2, -1);

    // Sleek black Hackney Cab gliding across the deck with glowing amber TAXI light
    const cabX = 920 + round((t * 42 + 210) % 390);
    ctx.fillStyle = '#141926';
    ctx.fillRect(cabX, deckY - 6, 15, 8);
    ctx.fillStyle = '#2b3445';
    ctx.fillRect(cabX + 2, deckY - 5, 11, 3);
    ctx.fillStyle = '#ffe099';
    ctx.fillRect(cabX + 3, deckY - 4, 4, 2);
    ctx.fillRect(cabX + 8, deckY - 4, 4, 2);
    ctx.fillStyle = '#ffd885';
    ctx.fillRect(cabX + 9, deckY - 7, 3, 1); // TAXI light
    ctx.fillStyle = '#fff6cc';
    ctx.fillRect(cabX + 15, deckY - 2, 2, 2);

    // Occlude traffic cleanly behind the twin Tower Bridge granite tower piers
    for (let i = 0; i < 2; i++) {
      const tx = i === 0 ? 1030 : 1152;
      // Left & right stone piers of each tower flanking the open archway (arch is tx+10..tx+32)
      ctx.fillStyle = '#141926';
      ctx.fillRect(tx, 274, 11, 34);
      ctx.fillRect(tx + 31, 274, 12, 34);
      ctx.fillStyle = '#d9ceb8';
      ctx.fillRect(tx + 1, 274, 9, 34);
      ctx.fillRect(tx + 32, 274, 9, 34);
      ctx.fillStyle = '#7d7567';
      ctx.fillRect(tx + 40, 274, 2, 34);
    }
    ctx.restore();
  }

  // 4. Thames Clipper Commuter Catamaran Ferry & River Sightseeing Boat
  function drawThamesClipper(ctx, x, y, dir, speedAmp, t) {
    // Crisp twilight white-and-cyan foam wake
    ctx.fillStyle = '#c8e4f7';
    for (let i = 0; i < 20; i++) {
      const dist = 36 + i * 3;
      ctx.globalAlpha = speedAmp * (0.62 - i * 0.028);
      ctx.fillRect(x - dir * dist, y + 4 + round(Math.sin(i * 1.9 + t * 5.8) * 1.5), 6, 1);
    }
    ctx.globalAlpha = 1;
    // Sleek catamaran hull outline & navy lower stripe
    ctx.fillStyle = '#141926';
    ctx.fillRect(x - 36, y - 5, 72, 10);
    ctx.fillStyle = '#1c448f';
    ctx.fillRect(x - 34, y + 1, 68, 3);
    // Crisp white commuter body & crimson London River Bus accent stripe
    ctx.fillStyle = '#f2f5fa';
    ctx.fillRect(x - 34, y - 4, 68, 5);
    ctx.fillStyle = '#c9342b';
    ctx.fillRect(x - 32, y, 64, 1);
    // Streamlined glass cabin roof & glowing warm passenger windows
    ctx.fillStyle = '#141926';
    ctx.fillRect(x - 24, y - 11, 48, 7);
    ctx.fillStyle = '#dce6f2';
    ctx.fillRect(x - 23, y - 10, 46, 2);
    ctx.fillStyle = '#1f324d';
    ctx.fillRect(x - 23, y - 8, 46, 4);
    ctx.fillStyle = '#ffe294';
    for (let wx = -20; wx <= 16; wx += 7) {
      ctx.fillRect(x + wx, y - 7, 5, 3);
    }
    // Navigation bow light
    ctx.fillStyle = '#fff8d6';
    ctx.fillRect(x + dir * 34, y - 2, 2, 2);
    // Shimmering water reflection below hull
    for (let j = 0; j < 5; j++) {
      ctx.globalAlpha = 0.34 - j * 0.055;
      ctx.fillStyle = j % 2 ? '#ffe099' : '#6ca3d9';
      ctx.fillRect(x - 30 + round(Math.sin(j + t * 4.0) * 4), y + 6 + j * 2, 60 - j * 5, 1);
    }
    ctx.globalAlpha = 1;
  }

  function thamesFerries(ctx, t) {
    // Primary Thames Clipper gliding east-west across central Thames
    const a1 = t * 0.075 + 0.4;
    const x1 = 620 + round(450 * Math.cos(a1));
    const y1 = 432 + round(1.1 * Math.sin(t * 2.2));
    const dir1 = Math.sin(a1) < 0 ? 1 : -1;
    drawThamesClipper(ctx, x1, y1, dir1, Math.abs(Math.sin(a1)), t);

    // Smaller Thames sightseeing cruiser in upper river lane
    const span = 1380;
    const x2 = 1320 - round((t * 26 + 380) % span);
    const y2 = 392 + round(Math.sin(t * 2.8) * 0.8);
    ctx.fillStyle = '#a8cde8';
    for (let i = 0; i < 12; i++) {
      ctx.globalAlpha = 0.44 - i * 0.032;
      ctx.fillRect(x2 + 20 + i * 3, y2 + 3 + (i & 1), 5, 1);
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#141926';
    ctx.fillRect(x2 - 18, y2 - 4, 36, 8);
    ctx.fillStyle = '#243854';
    ctx.fillRect(x2 - 17, y2, 34, 3);
    ctx.fillStyle = '#ece4d3';
    ctx.fillRect(x2 - 16, y2 - 3, 32, 3);
    ctx.fillStyle = '#ffd885';
    for (let wx = -12; wx <= 10; wx += 6) {
      ctx.fillRect(x2 + wx, y2 - 2, 4, 2);
    }
  }

  // 5. Big Ben Clockface Golden Shimmer, St. Paul's Cross & Tower Bridge / Shard Spire Pulse
  function londonSkylineGlow(ctx, t) {
    // Warm golden pulse over Big Ben's opal-glass clockface (82, 150)
    const clockPulse = 0.5 + 0.5 * Math.sin(t * 1.6);
    ctx.globalAlpha = 0.16 + clockPulse * 0.16;
    ctx.fillStyle = '#ffe599';
    ctx.fillRect(72, 140, 20, 20);
    ctx.globalAlpha = 0.24 + clockPulse * 0.22;
    ctx.fillRect(78, 146, 8, 8);

    // St. Paul's Cathedral Golden Cross twilight gleam (600, 132)
    const crossPulse = 0.5 + 0.5 * Math.sin(t * 2.1 + 1.0);
    if (crossPulse > 0.35) {
      ctx.globalAlpha = crossPulse * 0.72;
      ctx.fillStyle = '#fff5cc';
      ctx.fillRect(597, 132, 7, 1);
      ctx.fillRect(600, 129, 1, 7);
    }

    // The Shard crystalline glass summit shimmer (863, 72)
    const shardGlint = 0.5 + 0.5 * Math.sin(t * 2.4 + 0.5);
    if (shardGlint > 0.4) {
      ctx.globalAlpha = shardGlint * 0.78;
      ctx.fillStyle = '#d9f0ff';
      const arm = 4 + round(shardGlint * 6);
      ctx.fillRect(863 - arm, 72, arm * 2 + 1, 1);
      ctx.fillRect(863, 72 - arm, 1, arm * 2 + 1);
    }

    // Tower Bridge twin spire warm lantern pulse & walkway twinkle
    const bridgePulse = 0.5 + 0.5 * Math.sin(t * 1.9 + 2.0);
    ctx.globalAlpha = 0.22 + bridgePulse * 0.26;
    ctx.fillStyle = '#ffd885';
    ctx.fillRect(1047, 156, 8, 8);
    ctx.fillRect(1169, 156, 8, 8);
    ctx.fillRect(1078, 223, 68, 4);
    ctx.globalAlpha = 1;
  }

  // 6. Gentle twilight river mist wisps & drifting warm amber dusk specks in foreground
  function twilightMistAndSpecks(ctx, t) {
    // Subtle drifting cool-blue Thames twilight mist ribbons near embankment edge
    ctx.fillStyle = '#a8c6e8';
    for (let i = 0; i < 6; i++) {
      const mx = round((i * 230 + t * (7 + (i % 3) * 2)) % 1360) - 60;
      const my = 508 + (i % 3) * 9 + round(Math.sin(t * 0.9 + i) * 2);
      ctx.globalAlpha = 0.08 + 0.04 * Math.sin(t * 1.2 + i);
      ctx.fillRect(mx, my, 46 + (i % 3) * 18, 2);
    }
    // Warm firefly / dusk lamp-mote & fine drizzle specks across South Bank
    for (let i = 0; i < SPECK_COUNT; i++) {
      const baseX = specks[i * 3];
      const baseY = specks[i * 3 + 1];
      const spd = specks[i * 3 + 2];
      const x = round((baseX + t * spd) % 1280);
      const y = baseY + round(Math.sin(t * 1.7 + i * 1.3) * 5);
      const warm = (i % 3) !== 0;
      ctx.globalAlpha = warm ? (0.45 + 0.35 * Math.sin(t * 3.0 + i)) : 0.32;
      ctx.fillStyle = warm ? '#ffe294' : '#b8d4ed';
      ctx.fillRect(x, y, warm ? 2 : 1, warm ? 2 : 3);
    }
    ctx.globalAlpha = 1;
  }

  world.renderBehindEntities = function (ctx, t) {
    thamesGlints(ctx, t);
    londonEyeWheel(ctx, t);
    londonSkylineGlow(ctx, t);
    towerBridgeTraffic(ctx, t);
    thamesFerries(ctx, t);
  };

  world.renderAboveEntities = function (ctx, t, cfg, math, custom) {
    if (custom) return;
    twilightMistAndSpecks(ctx, t);
  };
})(window);
