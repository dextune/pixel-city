/* Zero-GC Cairo live animations: Nile sunset water glints, twin gliding
   traditional Felucca sailboats, Qasr El Nil Bridge taxis & microbuses,
   Giza desert camel caravan silhouette, Cairo Tower & Citadel lantern glow,
   and foreground drifting golden desert dust motes. */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const world = PC.Worlds.cairo;
  const round = Math.round;

  // Pre-allocated typed arrays (Strict Zero-GC in animation loop)
  const GLINT_COUNT = 96;
  const glints = new Int16Array(GLINT_COUNT * 2);
  for (let i = 0; i < GLINT_COUNT; i++) {
    glints[i * 2] = 16 + round(PC.MathUtils.hash2D(i, 41) * 1248);
    glints[i * 2 + 1] = 364 + round(PC.MathUtils.hash2D(i, 73) * 118);
  }

  // 26 foreground warm desert dust motes & bazaar lantern embers
  const MOTE_COUNT = 26;
  const motes = new Int16Array(MOTE_COUNT * 3);
  for (let i = 0; i < MOTE_COUNT; i++) {
    motes[i * 3] = round(PC.MathUtils.hash2D(i, 19) * 1280);
    motes[i * 3 + 1] = 516 + round(PC.MathUtils.hash2D(i, 61) * 188);
    motes[i * 3 + 2] = 7 + round(PC.MathUtils.hash2D(i, 97) * 9);
  }

  // 6 Cairo taxis & turquoise microbuses cruising Qasr El Nil Bridge
  // Stride 4: [offsetX, speed, dir (1 or -1), kind (0=taxi, 1=microbus)]
  const TRAFFIC_COUNT = 6;
  const traffic = new Int16Array([
    30, 34, 1, 0,
    190, 28, 1, 1,
    360, 38, 1, 0,
    90, 32, -1, 0,
    270, 26, -1, 1,
    430, 36, -1, 0
  ]);

  // 1. Shimmering Nile sunset water glints
  function nileGlints(ctx, t) {
    for (let i = 0; i < GLINT_COUNT; i++) {
      const x = glints[i * 2];
      const y = glints[i * 2 + 1];
      if (x > 578 && x < 682 && y > 448) continue;
      const phase = Math.sin(t * 2.3 + i * 0.87);
      if (phase < 0.38) continue;
      ctx.globalAlpha = phase * 0.72;
      ctx.fillStyle = (i % 5 === 0) ? '#fff2ba' : ((i % 2 === 0) ? '#ffd275' : '#ff9e57');
      ctx.fillRect(x + round(phase * 3), y, 4 + round(phase * 7), 1);
    }
    ctx.globalAlpha = 1;
  }

  // Helper to draw a traditional wooden Nile Felucca with tall curved lateen sail
  function drawFelucca(ctx, x, y, dir, sway, t) {
    // Trailing white Nile wake ripples
    ctx.fillStyle = '#c9edf2';
    for (let i = 0; i < 14; i++) {
      const dist = 24 + i * 3;
      ctx.globalAlpha = 0.48 - i * 0.03;
      ctx.fillRect(x - dir * dist, y + 3 + round(Math.sin(i * 1.8 + t * 4.5) * 1.4), 5, 1);
    }
    ctx.globalAlpha = 1;

    // Curved wooden felucca hull
    ctx.fillStyle = '#1f1410';
    ctx.fillRect(x - 24, y - 3, 48, 7);
    ctx.fillStyle = '#7d4c2d';
    ctx.fillRect(x - 22, y - 2, 44, 4);
    ctx.fillStyle = '#c78c58';
    ctx.fillRect(x - 20, y - 2, 40, 2);
    // Pointed upswept bow & stern prows
    ctx.fillStyle = '#1f1410';
    ctx.fillRect(x + dir * 24, y - 5, 4, 5);
    ctx.fillRect(x - dir * 26, y - 4, 3, 4);

    // Tall slanted wooden mast & lateen yardarm
    ctx.fillStyle = '#3b2418';
    ctx.fillRect(x - dir * 2, y - 34, 2, 32);

    // Billowing warm-cream triangular lateen sail (stacked horizontal pixel strips, Zero-GC)
    const billow = round(sway * 2);
    for (let row = 0; row < 28; row++) {
      const sy = y - 34 + row;
      const frac = row / 28;
      const width = Math.max(2, round(frac * 26));
      const sx = dir > 0
        ? x - 4 - round(frac * 12) + billow
        : x + 4 + round(frac * 12) - width + billow;
      ctx.fillStyle = '#1f1410';
      ctx.fillRect(sx - 1, sy, width + 2, 1);
      ctx.fillStyle = (row < 16) ? '#fff5db' : '#f2dbb1';
      ctx.fillRect(sx, sy, width, 1);
      // Warm desert sunset rim light on the sunward (left) edge of the sail
      ctx.fillStyle = '#ffd275';
      ctx.fillRect(sx, sy, Math.min(3, width), 1);
    }

    // Small crimson Nile pennant fluttering at top of mast
    ctx.fillStyle = '#c93832';
    ctx.fillRect(x - dir * 2 + (dir > 0 ? -5 : 2), y - 36, 4, 2);

    // Shimmering white & gold water reflection beneath the felucca
    for (let j = 0; j < 5; j++) {
      ctx.globalAlpha = 0.36 - j * 0.06;
      ctx.fillStyle = (j & 1) ? '#ffe8b8' : '#73b3c4';
      const rw = 36 - j * 4;
      ctx.fillRect(x - (rw >> 1) + round(Math.sin(j + t * 4) * 3), y + 5 + j * 2, rw, 1);
    }
    ctx.globalAlpha = 1;
  }

  // 2. Two graceful traditional white-sailed Felucca sailboats gliding in opposite spans
  function feluccaSailboats(ctx, t) {
    // Western Nile Felucca gliding smoothly between x=120..520
    const a1 = t * 0.06 + 0.4;
    const x1 = 320 + round(190 * Math.cos(a1));
    const y1 = 434 + round(Math.sin(t * 2.0) * 1.2);
    const dir1 = Math.sin(a1) > 0 ? -1 : 1;
    drawFelucca(ctx, x1, y1, dir1, Math.sin(t * 1.8), t);

    // Eastern Nile Felucca gliding smoothly in opposite phase between x=740..1180
    const a2 = -t * 0.055 + 2.1;
    const x2 = 960 + round(210 * Math.cos(a2));
    const y2 = 456 + round(Math.sin(t * 2.2 + 1.5) * 1.2);
    const dir2 = Math.sin(a2) > 0 ? 1 : -1;
    drawFelucca(ctx, x2, y2, dir2, Math.sin(t * 1.6 + 1.0), t);
  }

  // 3. Cairo white-and-black cabs & turquoise microbuses cruising across Qasr El Nil Bridge
  function bridgeTraffic(ctx, t) {
    const left = 166;
    const span = 454;
    ctx.save();
    ctx.beginPath();
    ctx.rect(left, 368, span, 16);
    ctx.clip();

    for (let i = 0; i < TRAFFIC_COUNT; i++) {
      const off = traffic[i * 4];
      const spd = traffic[i * 4 + 1];
      const dir = traffic[i * 4 + 2];
      const kind = traffic[i * 4 + 3];
      const raw = (off + t * spd) % (span + 40);
      const x = dir > 0 ? (left - 20 + round(raw)) : (left + span + 20 - round(raw));
      const y = dir > 0 ? 375 : 372;
      const w = kind === 1 ? 16 : 12;

      // Vehicle dark outline
      ctx.fillStyle = '#1f1410';
      ctx.fillRect(x, y, w, 6);
      if (kind === 0) {
        // Classic Cairo white-and-black taxi cab
        ctx.fillStyle = '#f5f0e6';
        ctx.fillRect(x + 1, y + 1, w - 2, 2);
        ctx.fillStyle = '#242024';
        ctx.fillRect(x + 1, y + 3, w - 2, 2);
        ctx.fillStyle = '#ffd275';
        ctx.fillRect(x + 4, y, 3, 1); // taxi roof sign
      } else {
        // Cairo turquoise-and-cream microbus
        ctx.fillStyle = '#f2dbb1';
        ctx.fillRect(x + 1, y + 1, w - 2, 2);
        ctx.fillStyle = '#246b75';
        ctx.fillRect(x + 1, y + 3, w - 2, 2);
      }
      // Glowing amber headlight & crimson tail light
      const frontX = dir > 0 ? x + w - 1 : x;
      const rearX = dir > 0 ? x : x + w - 1;
      ctx.fillStyle = '#fff2ba';
      ctx.fillRect(frontX, y + 3, 1, 2);
      ctx.globalAlpha = 0.28;
      ctx.fillStyle = '#ffd275';
      ctx.fillRect(dir > 0 ? frontX + 1 : frontX - 6, y + 2, 6, 3);
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#e04238';
      ctx.fillRect(rearX, y + 3, 1, 2);
    }
    ctx.restore();
  }

  // 4. Slowly walking desert camel caravan silhouette along the Giza ridge below the pyramids
  function camelCaravan(ctx, t) {
    const minX = 14;
    const span = 420;
    const leadX = minX + round((t * 6.5) % span);
    const baseY = 334;

    ctx.save();
    ctx.beginPath();
    ctx.rect(10, 316, 444, 24);
    ctx.clip();

    // Robed Bedouin caravan guide walking in front
    const gx = leadX + 14;
    const gBob = round(Math.sin(t * 4.2) * 0.6);
    ctx.fillStyle = '#2e1a14';
    ctx.fillRect(gx, baseY - 7 + gBob, 3, 6);
    ctx.fillStyle = '#f2e8d5';
    ctx.fillRect(gx, baseY - 8 + gBob, 3, 2); // headwrap

    // 4 camels trekking slowly in single file
    for (let c = 0; c < 4; c++) {
      const cx = leadX - c * 18;
      const stride = Math.sin(t * 3.2 + c * 1.1);
      const legA = stride > 0 ? 1 : 0;
      const legB = stride > 0 ? 0 : 1;

      ctx.fillStyle = '#2e1a14';
      // Camel body & iconic hump
      ctx.fillRect(cx - 5, baseY - 7, 9, 4);
      ctx.fillRect(cx - 3, baseY - 9, 5, 2);
      // Curved neck & raised head facing right
      ctx.fillRect(cx + 3, baseY - 10, 2, 5);
      ctx.fillRect(cx + 4, baseY - 11, 3, 2);
      // Saddle blanket accent
      ctx.fillStyle = (c & 1) ? '#c93832' : '#d99e32';
      ctx.fillRect(cx - 2, baseY - 8, 3, 2);
      // Animated walking legs
      ctx.fillStyle = '#2e1a14';
      ctx.fillRect(cx - 4 + legA, baseY - 3, 1, 4);
      ctx.fillRect(cx - 2 + legB, baseY - 3, 1, 4);
      ctx.fillRect(cx + 1 + legB, baseY - 3, 1, 4);
      ctx.fillRect(cx + 3 + legA, baseY - 3, 1, 4);
    }
    ctx.restore();
  }

  // 5. Glowing golden lantern pulse on Cairo Tower lotus crown & Citadel minaret crescents
  function monumentGlow(ctx, t) {
    // Cairo Tower crown warm amber pulse
    const pulse1 = 0.55 + 0.45 * Math.sin(t * 2.1);
    ctx.globalAlpha = pulse1 * 0.24;
    ctx.fillStyle = '#ffd275';
    ctx.fillRect(558, 88, 52, 18);
    ctx.globalAlpha = pulse1 * 0.75;
    ctx.fillStyle = '#fff5cc';
    const arm1 = 3 + round(pulse1 * 4);
    ctx.fillRect(584 - arm1, 54, arm1 * 2 + 1, 1);
    ctx.fillRect(584, 54 - arm1, 1, arm1 * 2 + 1);

    // Citadel of Saladin twin minaret golden crescent glints
    const pulse2 = 0.5 + 0.5 * Math.sin(t * 1.8 + 1.2);
    if (pulse2 > 0.35) {
      ctx.globalAlpha = pulse2 * 0.80;
      ctx.fillStyle = '#fff2ba';
      const arm2 = 2 + round(pulse2 * 3);
      ctx.fillRect(974 - arm2, 85, arm2 * 2 + 1, 1);
      ctx.fillRect(974, 85 - arm2, 1, arm2 * 2 + 1);
      ctx.fillRect(1150 - arm2, 85, arm2 * 2 + 1, 1);
      ctx.fillRect(1150, 85 - arm2, 1, arm2 * 2 + 1);
    }
    ctx.globalAlpha = 1;
  }

  // 6. Warm drifting golden desert dust motes & bazaar lantern embers in foreground
  function desertMotes(ctx, t) {
    for (let i = 0; i < MOTE_COUNT; i++) {
      const baseX = motes[i * 3];
      const baseY = motes[i * 3 + 1];
      const spd = motes[i * 3 + 2];
      const x = round((baseX + t * spd) % 1280);
      const y = baseY + round(Math.sin(t * 1.7 + i * 1.45) * 5);
      const twinkle = 0.45 + 0.55 * Math.sin(t * 2.8 + i * 1.9);
      ctx.globalAlpha = twinkle * 0.78;
      ctx.fillStyle = (i % 3 === 0) ? '#fff2ba' : '#ffd275';
      ctx.fillRect(x, y, 2, 2);
    }
    ctx.globalAlpha = 1;
  }

  world.renderBehindEntities = function (ctx, t) {
    nileGlints(ctx, t);
    monumentGlow(ctx, t);
    camelCaravan(ctx, t);
    bridgeTraffic(ctx, t);
    feluccaSailboats(ctx, t);
  };

  world.renderAboveEntities = function (ctx, t, cfg, math, custom) {
    if (custom) return;
    desertMotes(ctx, t);
  };
})(window);
