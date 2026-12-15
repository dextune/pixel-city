/* Zero-GC Rio de Janeiro live animations: dual Sugarloaf Bondinho cable cars,
   yellow Santa Teresa Bondinho tram on Arcos da Lapa, rolling Atlantic surf &
   bay shimmer, tropical sunset fireworks over Guanabara Bay, soaring hang glider,
   twinkling Carnival lights, and drifting tropical bougainvillea petals. */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const world = PC.Worlds.rio;
  const round = Math.round;

  // Pre-allocated typed arrays (Strict Zero-GC in animation loop)
  const GLINT_COUNT = 88;
  const glints = new Int16Array(GLINT_COUNT * 2);
  for (let i = 0; i < GLINT_COUNT; i++) {
    glints[i * 2] = 16 + round(PC.MathUtils.hash2D(i, 43) * 1248);
    glints[i * 2 + 1] = 360 + round(PC.MathUtils.hash2D(i, 79) * 56);
  }

  const PETAL_COUNT = 22;
  const petals = new Int16Array(PETAL_COUNT * 3);
  for (let i = 0; i < PETAL_COUNT; i++) {
    petals[i * 3] = round(PC.MathUtils.hash2D(i, 19) * 1280);
    petals[i * 3 + 1] = 516 + round(PC.MathUtils.hash2D(i, 61) * 184);
    petals[i * 3 + 2] = 12 + round(PC.MathUtils.hash2D(i, 97) * 15);
  }

  // Pre-computed 12-ray firework unit direction table
  const FW_RAYS = 12;
  const fwCos = new Float32Array(FW_RAYS);
  const fwSin = new Float32Array(FW_RAYS);
  for (let i = 0; i < FW_RAYS; i++) {
    const a = (Math.PI * 2 * i) / FW_RAYS;
    fwCos[i] = Math.cos(a);
    fwSin[i] = Math.sin(a);
  }

  const FW_CX = new Int16Array([612, 748, 862]);
  const FW_CY = new Int16Array([74, 58, 92]);
  const FW_COL = ['#ffe07a', '#5ce8c6', '#ff8298'];
  const FW_CORE = ['#fff9de', '#d6fff4', '#ffd6de'];

  // Shimmering Guanabara Bay glints & rolling white-foam Atlantic surf
  function atlanticSurf(ctx, t) {
    // Golden sunset ocean shimmer
    ctx.fillStyle = '#ffeba8';
    for (let i = 0; i < GLINT_COUNT; i++) {
      const x = glints[i * 2];
      const y = glints[i * 2 + 1];
      const phase = Math.sin(t * 2.6 + i * 0.85);
      if (phase < 0.40) continue;
      ctx.globalAlpha = phase * 0.72;
      ctx.fillRect(x + round(phase * 3), y, 4 + round(phase * 6), 1);
    }
    // Animated rolling white-foam surf lines along Copacabana shore (y=414..432)
    ctx.fillStyle = '#f2fffd';
    for (let band = 0; band < 2; band++) {
      const surge = (t * 0.42 + band * 0.5) % 1;
      const baseY = 415 + round(surge * 14);
      ctx.globalAlpha = Math.sin(surge * Math.PI) * 0.85;
      for (let x = 0; x < 1280; x += 28) {
        const waveY = baseY + round(Math.sin(x * 0.03 + t * 2.2 + band) * 2);
        ctx.fillRect(x, waveY, 20, 2);
        ctx.fillRect(x + 4, waveY + 2, 12, 1);
      }
    }
    ctx.globalAlpha = 1;
  }

  // Dual Sugarloaf Bondinho cable cars gliding between Morro da Urca (966,152) & Sugarloaf (1156,86)
  function bondinhoCableCars(ctx, t) {
    const p1 = 0.5 - 0.5 * Math.cos(t * 0.24);
    const p2 = 1.0 - p1;
    for (let k = 0; k < 2; k++) {
      const u = k === 0 ? p1 : p2;
      const x = round(966 + u * 190);
      const y = round(152 - u * 66) + (k === 0 ? 0 : 4);
      // Overhead steel hanger arm
      ctx.fillStyle = '#1a1d2b';
      ctx.fillRect(x - 1, y, 2, 6);
      // Rounded glass-walled Bondinho cabin
      ctx.fillStyle = '#1a1d2b';
      ctx.fillRect(x - 9, y + 6, 18, 11);
      ctx.fillStyle = k === 0 ? '#f5efe4' : '#f2c84b';
      ctx.fillRect(x - 8, y + 7, 16, 9);
      ctx.fillStyle = k === 0 ? '#eb5367' : '#1e9c89';
      ctx.fillRect(x - 8, y + 13, 16, 3);
      // Warm glowing panoramic cabin windows
      ctx.fillStyle = '#ffe99e';
      ctx.fillRect(x - 6, y + 8, 5, 4);
      ctx.fillRect(x + 1, y + 8, 5, 4);
    }
  }

  // Classic yellow Santa Teresa Bondinho tram crossing Arcos da Lapa Aqueduct (x=246..548)
  function santaTeresaTram(ctx, t) {
    const span = 302 + 76;
    const x = 246 - 48 + round((t * 36) % span);
    const y = 232;
    ctx.save();
    ctx.beginPath();
    ctx.rect(246, 220, 302, 28);
    ctx.clip();
    // Overhead trolley pole connecting to wire at y=226
    ctx.fillStyle = '#1a1d2b';
    ctx.fillRect(x + 20, 226, 2, 7);
    ctx.fillRect(x + 16, 226, 10, 2);
    // Open-sided yellow wooden Bondinho tram body
    ctx.fillStyle = '#1a1d2b';
    ctx.fillRect(x, y, 44, 14);
    ctx.fillStyle = '#f2c84b';
    ctx.fillRect(x + 1, y + 1, 42, 12);
    ctx.fillStyle = '#c48f21';
    ctx.fillRect(x + 1, y + 10, 42, 3);
    // Roof trim
    ctx.fillStyle = '#fff6dc';
    ctx.fillRect(x - 1, y - 1, 46, 2);
    // Warm lit passenger bays
    ctx.fillStyle = '#fff2b8';
    for (let w = 0; w < 5; w++) {
      ctx.fillRect(x + 4 + w * 8, y + 3, 5, 6);
    }
    // Glowing front headlight beam
    ctx.fillStyle = '#fff9de';
    ctx.fillRect(x + 42, y + 9, 3, 2);
    ctx.globalAlpha = 0.28;
    ctx.fillStyle = '#ffe07a';
    ctx.fillRect(x + 45, y + 7, 14, 6);
    ctx.globalAlpha = 1;
    ctx.restore();
  }

  // Festive tropical sunset fireworks blooming gently over Guanabara Bay
  function bayFireworks(ctx, t) {
    for (let f = 0; f < 3; f++) {
      const cycle = (t * 0.28 + f * 0.34) % 1;
      if (cycle > 0.62) continue;
      const p = cycle / 0.62;
      const cx = FW_CX[f];
      const cy = FW_CY[f];
      const radius = 6 + p * 26;
      const fade = (1 - p) * (p < 0.15 ? p / 0.15 : 1);
      ctx.globalAlpha = fade * 0.92;
      ctx.fillStyle = FW_COL[f];
      for (let i = 0; i < FW_RAYS; i++) {
        const rx = cx + round(fwCos[i] * radius);
        const ry = cy + round(fwSin[i] * radius + p * p * 8);
        ctx.fillRect(rx, ry, 2, 2);
        const ix = cx + round(fwCos[i] * radius * 0.55);
        const iy = cy + round(fwSin[i] * radius * 0.55 + p * p * 4);
        ctx.fillRect(ix, iy, 1, 1);
      }
      if (p < 0.35) {
        ctx.fillStyle = FW_CORE[f];
        ctx.fillRect(cx - 2, cy - 2, 4, 4);
      }
    }
    ctx.globalAlpha = 1;
  }

  // Colorful Carioca hang glider soaring near Sugarloaf Mountain
  function hangGlider(ctx, t) {
    const x = 1045 + round(Math.sin(t * 0.35) * 72);
    const y = 124 + round(Math.sin(t * 0.70) * 14);
    ctx.fillStyle = '#1a1d2b';
    ctx.fillRect(x - 7, y, 14, 3);
    ctx.fillStyle = '#eb5367';
    ctx.fillRect(x - 6, y + 1, 6, 2);
    ctx.fillStyle = '#f2c84b';
    ctx.fillRect(x, y + 1, 6, 2);
    ctx.fillStyle = '#1a1d2b';
    ctx.fillRect(x - 1, y + 3, 2, 3);
  }

  // Twinkling Carnival string lights above Lapa Samba Plaza & Christ pedestal glow
  function carnivalLights(ctx, t) {
    // Subtle warm golden uplight halo behind Christ the Redeemer
    const halo = 0.22 + 0.12 * Math.sin(t * 1.8);
    ctx.globalAlpha = halo;
    ctx.fillStyle = '#ffe99e';
    ctx.fillRect(262, 36, 36, 42);
    ctx.globalAlpha = 1;

    // Twinkling Carnival bulbs along Lapa bunting (x=26..250, y=522)
    for (let i = 0; i < 12; i++) {
      const tw = 0.5 + 0.5 * Math.sin(t * 4.2 + i * 1.1);
      if (tw < 0.45) continue;
      const bx = 26 + i * 20;
      const sag = round(Math.sin((i / 11) * Math.PI) * 5);
      ctx.globalAlpha = tw * 0.9;
      ctx.fillStyle = (i % 3 === 0) ? '#ffe07a' : ((i % 3 === 1) ? '#5ce8c6' : '#ff8a98');
      ctx.fillRect(bx, 521 + sag, 3, 3);
    }
    ctx.globalAlpha = 1;
  }

  // Gentle bougainvillea & hibiscus petals drifting over the Copacabana promenade
  function driftingPetals(ctx, t) {
    for (let i = 0; i < PETAL_COUNT; i++) {
      const baseX = petals[i * 3];
      const baseY = petals[i * 3 + 1];
      const spd = petals[i * 3 + 2];
      const x = round((baseX + t * spd) % 1280);
      const y = baseY + round(Math.sin(t * 2.1 + i * 1.4) * 6);
      ctx.fillStyle = (i % 3 === 0) ? '#eb5367' : ((i % 3 === 1) ? '#ffd24c' : '#ff8a98');
      ctx.fillRect(x, y, 2, 2);
    }
  }

  world.renderBehindEntities = function (ctx, t) {
    bayFireworks(ctx, t);
    hangGlider(ctx, t);
    bondinhoCableCars(ctx, t);
    santaTeresaTram(ctx, t);
    atlanticSurf(ctx, t);
    carnivalLights(ctx, t);
  };

  world.renderAboveEntities = function (ctx, t, cfg, math, custom) {
    if (custom) return;
    driftingPetals(ctx, t);
  };
})(window);
