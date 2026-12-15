/* Zero-GC Sydney live animations: green-and-gold Sydney Ferries, Harbour Bridge
   Waratah train & road traffic, harbour cruise catamaran, sparkling water sun-glints,
   Opera House golden sail shimmer, Sydney Tower Eye glint and drifting eucalyptus petals. */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const world = PC.Worlds.sydney;
  const round = Math.round;

  // Pre-allocated typed arrays (Zero-GC in animation loop)
  const GLINT_COUNT = 104;
  const glints = new Int16Array(GLINT_COUNT * 2);
  for (let i = 0; i < GLINT_COUNT; i++) {
    glints[i * 2] = 18 + round(PC.MathUtils.hash2D(i, 43) * 1244);
    glints[i * 2 + 1] = 364 + round(PC.MathUtils.hash2D(i, 79) * 116);
  }

  const PETAL_COUNT = 18;
  const petals = new Int16Array(PETAL_COUNT * 3);
  for (let i = 0; i < PETAL_COUNT; i++) {
    petals[i * 3] = round(PC.MathUtils.hash2D(i, 19) * 1280);
    petals[i * 3 + 1] = 516 + round(PC.MathUtils.hash2D(i, 61) * 182);
    petals[i * 3 + 2] = 9 + round(PC.MathUtils.hash2D(i, 97) * 13);
  }

  // Sparkling afternoon sun-glints across Sydney Harbour
  function harbourGlints(ctx, t) {
    ctx.fillStyle = '#fff5cc';
    for (let i = 0; i < GLINT_COUNT; i++) {
      const x = glints[i * 2];
      const y = glints[i * 2 + 1];
      if (x > 578 && x < 682 && y > 448) continue;
      const phase = Math.sin(t * 2.6 + i * 0.85);
      if (phase < 0.40) continue;
      ctx.globalAlpha = phase * 0.78;
      ctx.fillRect(x + round(phase * 3), y, 4 + round(phase * 6), 1);
    }
    ctx.globalAlpha = 1;
  }

  // Iconic emerald-green & gold Sydney Ferry (First Fleet / Freshwater class)
  function drawSydneyFerry(ctx, x, y, dir, speedAmp, t) {
    // Trailing white harbour foam wake
    ctx.fillStyle = '#e8f9ff';
    for (let i = 0; i < 22; i++) {
      const dist = 36 + i * 3;
      ctx.globalAlpha = speedAmp * (0.68 - i * 0.028);
      ctx.fillRect(x - dir * dist, y + 4 + round(Math.sin(i * 2.0 + t * 6) * 2), 6, 1);
    }
    ctx.globalAlpha = 1;
    // Dark outline & iconic emerald-green lower hull
    ctx.fillStyle = '#162333';
    ctx.fillRect(x - 38, y - 6, 76, 12);
    ctx.fillStyle = '#1e7a48';
    ctx.fillRect(x - 36, y, 72, 5);
    // Warm cream main passenger deck
    ctx.fillStyle = '#f6f0e4';
    ctx.fillRect(x - 35, y - 5, 70, 5);
    // Upper wheelhouse & golden-yellow Sydney Ferry roofline stripe
    ctx.fillStyle = '#162333';
    ctx.fillRect(x - 24, y - 14, 48, 9);
    ctx.fillStyle = '#f5c75d';
    ctx.fillRect(x - 23, y - 13, 46, 3);
    ctx.fillStyle = '#247a4b';
    ctx.fillRect(x - 23, y - 10, 46, 4);
    // Sunlit cabin windows
    ctx.fillStyle = '#ffe9a8';
    for (let wx = -20; wx <= 16; wx += 7) {
      ctx.fillRect(x + wx, y - 9, 4, 3);
      ctx.fillRect(x + wx - 4, y - 4, 5, 3);
    }
    // Iconic green-and-gold ferry funnel
    ctx.fillStyle = '#f5c75d';
    ctx.fillRect(x - 4, y - 18, 8, 5);
    ctx.fillStyle = '#1e7a48';
    ctx.fillRect(x - 4, y - 18, 8, 2);
    // Shimmering harbour reflection beneath hull
    for (let j = 0; j < 5; j++) {
      ctx.globalAlpha = 0.34 - j * 0.055;
      ctx.fillStyle = j % 2 ? '#f5c75d' : '#1e7a48';
      ctx.fillRect(x - 32 + round(Math.sin(j + t * 4.2) * 4), y + 7 + j * 2, 64 - j * 5, 1);
    }
    ctx.globalAlpha = 1;
  }

  function sydneyFerries(ctx, t) {
    // West-to-Central ferry approaching Circular Quay Wharf 3
    const a1 = t * 0.08 + 0.5;
    const x1 = 338 + round(210 * Math.cos(a1));
    const y1 = 442 + round(1.1 * Math.sin(t * 2.1));
    const dir1 = Math.sin(a1) < 0 ? 1 : -1;
    drawSydneyFerry(ctx, x1, y1, dir1, Math.abs(Math.sin(a1)), t);

    // East-side Manly ferry departing past Bennelong Point
    const a2 = t * 0.07 + 2.3;
    const x2 = 964 + round(215 * Math.cos(a2));
    const y2 = 434 + round(1.1 * Math.sin(t * 2.3 + 1.4));
    const dir2 = Math.sin(a2) < 0 ? 1 : -1;
    drawSydneyFerry(ctx, x2, y2, dir2, Math.abs(Math.sin(a2)), t);
  }

  // Sleek white-and-blue harbour cruise catamaran zipping across mid-harbour
  function harbourCatamaran(ctx, t) {
    const span = 1380;
    const x = -60 + round((t * 34 + 420) % span);
    const y = 390 + round(Math.sin(t * 3.1) * 0.8);
    // Crisp trailing wake
    ctx.fillStyle = '#d9f5ff';
    for (let i = 0; i < 14; i++) {
      ctx.globalAlpha = 0.52 - i * 0.034;
      ctx.fillRect(x - 24 - i * 3, y + 3 + (i & 1), 5, 1);
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#162333';
    ctx.fillRect(x - 20, y - 4, 40, 8);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x - 19, y - 3, 38, 4);
    ctx.fillStyle = '#1f64a8';
    ctx.fillRect(x - 18, y + 1, 36, 2);
    ctx.fillStyle = '#233b56';
    ctx.fillRect(x - 10, y - 7, 22, 4);
    ctx.fillStyle = '#8ed4e8';
    ctx.fillRect(x - 8, y - 6, 18, 2);
  }

  // Animated Sydney Trains Waratah double-decker & car headlights crossing Harbour Bridge
  function bridgeTraffic(ctx, t) {
    const deckY = 225;
    ctx.save();
    ctx.beginPath();
    ctx.rect(112, 214, 498, 26);
    ctx.clip();

    // Silver-and-yellow Sydney Trains Waratah train crossing west-to-east
    const trainLen = 142;
    const tx = 110 - trainLen + round((t * 48) % (504 + trainLen + 60));
    for (let c = 0; c < 3; c++) {
      const cx = tx + c * 48;
      ctx.fillStyle = '#162333';
      ctx.fillRect(cx, deckY - 6, 46, 10);
      ctx.fillStyle = '#d9e1eb';
      ctx.fillRect(cx + 1, deckY - 5, 44, 6);
      ctx.fillStyle = '#f5c75d';
      ctx.fillRect(cx + 1, deckY + 1, 44, 2);
      ctx.fillStyle = '#ffe9a8';
      for (let w = 0; w < 5; w++) {
        ctx.fillRect(cx + 4 + w * 8, deckY - 4, 5, 3);
      }
    }
    // Tiny sunlit cars gliding in the opposite lane along the Cahill Expressway
    for (let i = 0; i < 4; i++) {
      const carX = 610 - round((t * 36 + i * 135) % 520);
      ctx.fillStyle = (i & 1) ? '#d43f35' : '#fff7e0';
      ctx.fillRect(carX, deckY + 4, 9, 4);
      ctx.fillStyle = '#ffe594';
      ctx.fillRect(carX - 2, deckY + 5, 2, 2);
    }

    // Occlude traffic cleanly behind the twin Moruya granite bridge pylons
    for (let i = 0; i < 2; i++) {
      const px = i === 0 ? 144 : 536;
      ctx.fillStyle = '#162333';
      ctx.fillRect(px, 214, 33, 26);
      ctx.fillStyle = '#c7b69c';
      ctx.fillRect(px + 1, 214, 31, 26);
      ctx.fillStyle = '#736759';
      ctx.fillRect(px + 30, 214, 2, 26);
    }
    ctx.restore();
  }

  // Opera House golden-afternoon sail shimmer, Sydney Tower Eye glint & Luna Park twinkle
  function skylineHighlights(ctx, t) {
    // Gentle warm golden sun-catch pulse on the Opera House Concert Hall & Theatre peaks
    const sailPulse = 0.5 + 0.5 * Math.sin(t * 1.4);
    ctx.globalAlpha = 0.14 + sailPulse * 0.16;
    ctx.fillStyle = '#ffe594';
    ctx.fillRect(720, 186, 12, 18);
    ctx.fillRect(758, 212, 10, 14);
    ctx.fillRect(850, 204, 10, 16);
    ctx.globalAlpha = 1;

    // Rotating golden-white sun glint on Sydney Tower Eye turret
    const glint = 0.5 + 0.5 * Math.sin(t * 2.6);
    if (glint > 0.35) {
      ctx.globalAlpha = glint * 0.88;
      ctx.fillStyle = '#fff9de';
      const arm = 5 + round(glint * 7);
      ctx.fillRect(1084 - arm, 96, arm * 2 + 1, 2);
      ctx.fillRect(1083, 96 - arm, 2, arm * 2 + 1);
      ctx.globalAlpha = 1;
    }

    // Warm carnival twinkle bulbs along Luna Park towers
    const blink = (Math.floor(t * 3.5) & 1) === 0;
    ctx.fillStyle = blink ? '#ffe594' : '#ff8c7a';
    ctx.fillRect(21, 244, 2, 2);
    ctx.fillRect(123, 244, 2, 2);
    ctx.fillStyle = blink ? '#7be3d2' : '#ffe594';
    ctx.fillRect(43, 235, 3, 3);
  }

  // Gentle sunlit eucalyptus blossoms drifting across the promenade & Botanic Garden
  function driftingPetals(ctx, t) {
    for (let i = 0; i < PETAL_COUNT; i++) {
      const baseX = petals[i * 3];
      const baseY = petals[i * 3 + 1];
      const spd = petals[i * 3 + 2];
      const x = round((baseX + t * spd) % 1280);
      const y = baseY + round(Math.sin(t * 1.8 + i * 1.2) * 6);
      ctx.fillStyle = (i & 1) ? '#ffe594' : '#a8d48c';
      ctx.fillRect(x, y, 2, 2);
    }
  }

  world.renderBehindEntities = function (ctx, t) {
    harbourGlints(ctx, t);
    skylineHighlights(ctx, t);
    bridgeTraffic(ctx, t);
    harbourCatamaran(ctx, t);
    sydneyFerries(ctx, t);
  };

  world.renderAboveEntities = function (ctx, t, cfg, math, custom) {
    if (custom) return;
    driftingPetals(ctx, t);
  };
})(window);
