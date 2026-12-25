/* Zero-GC Rio de Janeiro live animations:
   - Dual Sugarloaf Bondinho cable cars gliding along the upper-right diagonal cable
   - Yellow Santa Teresa Bondinho tram clattering across the white Arcos da Lapa arches
   - Colorful hang-gliders soaring down from Corcovado Peak toward the curving bay
   - Diagonal rolling white Atlantic surf waves & sparkling bay sun glints along S-curve shore
   - Sailing catamarans skimming the curving turquoise bay
   - Drifting tropical Carnival confetti & golden sun motes (renderAboveEntities) */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const world = PC.Worlds.rio;
  const round = Math.round;

  // Shared curve helpers (exact match to backdrop.js)
  function calcShoreY(x) {
    const u = (x - 475) / 805;
    return round(395 + 110 * u + 8 * Math.sin(u * Math.PI) - 5 * Math.sin(u * Math.PI * 2));
  }

  function calcFarShoreY(x) {
    if (x < 875) {
      const u = (x - 450) / 425;
      return round(296 - 30 * Math.sin(u * Math.PI) + 6 * u);
    }
    const v = (x - 875) / 405;
    return round(302 + 20 * v - 6 * Math.sin(v * Math.PI));
  }

  function calcAqueductY(x) {
    const u = (x - 110) / 390;
    return round(318 + 24 * u - 6 * Math.sin(u * Math.PI));
  }

  // Pre-allocated shoreline lookup table for diagonal surf waves (x=456..1276, step 24px -> 35 segments)
  const SURF_COUNT = 35;
  const surfX = new Int16Array(SURF_COUNT);
  const surfY = new Int16Array(SURF_COUNT);
  for (let i = 0; i < SURF_COUNT; i++) {
    const x = 456 + i * 24;
    surfX[i] = x;
    surfY[i] = calcShoreY(x);
  }

  // Pre-allocated sparkling bay sun glints strictly inside the curving turquoise bay
  const GLINT_COUNT = 84;
  const glints = new Int16Array(GLINT_COUNT * 2);
  for (let i = 0; i < GLINT_COUNT; i++) {
    const x = 492 + round(PC.MathUtils.hash2D(i, 43) * 768);
    const top = calcFarShoreY(x) + 6;
    const bot = calcShoreY(x) - 18;
    const y = top + round(PC.MathUtils.hash2D(i, 79) * Math.max(4, bot - top));
    glints[i * 2] = x;
    glints[i * 2 + 1] = y;
  }

  // Pre-allocated sailing catamarans (minX, maxX, y, speed, dir, sailColorIdx)
  const CAT_COUNT = 3;
  const catMinX = new Int16Array([540, 680, 880]);
  const catMaxX = new Int16Array([820, 1020, 1220]);
  const catY = new Int16Array([326, 366, 396]);
  const catSpeed = new Float32Array([9.5, 11.0, 8.5]);
  const catPhase = new Float32Array([0.12, 0.58, 0.84]);
  const CAT_SAIL_A = ['#eb5367', '#1ca392', '#f4c842'];
  const CAT_SAIL_B = ['#fff8e0', '#ffe27a', '#225494'];

  // Pre-allocated hang-gliders soaring out from Corcovado peak across the tropical sky
  const GLIDER_COUNT = 3;
  const gliderSpeed = new Float32Array([0.055, 0.044, 0.062]);
  const gliderPhase = new Float32Array([0.05, 0.42, 0.76]);
  const gliderStartY = new Int16Array([74, 88, 66]);
  const gliderEndY = new Int16Array([146, 168, 128]);
  const GLIDER_WING_L = ['#eb5367', '#1ca392', '#f4c842'];
  const GLIDER_WING_R = ['#ffe27a', '#fff8e0', '#1c944f'];

  // Pre-allocated drifting tropical Carnival confetti & golden sun motes (renderAboveEntities)
  const MOTE_COUNT = 28;
  const motes = new Int16Array(MOTE_COUNT * 3);
  const MOTE_COLORS = ['#ffe484', '#eb5367', '#5ee8cf', '#f4c842', '#fff8e0'];
  for (let i = 0; i < MOTE_COUNT; i++) {
    motes[i * 3] = round(PC.MathUtils.hash2D(i, 19) * 1280);
    motes[i * 3 + 1] = 524 + round(PC.MathUtils.hash2D(i, 61) * 184);
    motes[i * 3 + 2] = 10 + round(PC.MathUtils.hash2D(i, 97) * 14);
  }

  // 1. Dual Sugarloaf Bondinho cable cars gliding along the upper-right diagonal steel cable
  //    Morro da Urca (955, 185) <-> Sugarloaf Summit (1156, 115)
  function bondinhoCableCars(ctx, t) {
    const p1 = 0.5 - 0.5 * Math.cos(t * 0.24);
    const p2 = 1.0 - p1;
    for (let k = 0; k < 2; k++) {
      const u = k === 0 ? p1 : p2;
      const x = round(955 + u * 201);
      const y = round(185 - u * 70) + (k === 0 ? 0 : 4);
      // Steel trolley wheel & hanger arm
      ctx.fillStyle = '#192233';
      ctx.fillRect(x - 2, y - 1, 5, 2);
      ctx.fillRect(x - 1, y + 1, 2, 6);
      // Iconic glass-walled rounded Bondinho cabin
      ctx.fillStyle = '#192233';
      ctx.fillRect(x - 10, y + 7, 20, 11);
      ctx.fillStyle = k === 0 ? '#f7f1e6' : '#f4c842';
      ctx.fillRect(x - 9, y + 8, 18, 9);
      ctx.fillStyle = k === 0 ? '#eb5367' : '#1ca392';
      ctx.fillRect(x - 9, y + 14, 18, 3);
      // Panoramic sunlit glass windows
      ctx.fillStyle = '#fff0b3';
      ctx.fillRect(x - 7, y + 9, 5, 4);
      ctx.fillRect(x - 1, y + 9, 5, 4);
      ctx.fillRect(x + 5, y + 9, 3, 4);
    }
  }

  // 2. Classic bright yellow Santa Teresa Bondinho tram crossing Arcos da Lapa (x=110..500)
  function santaTeresaTram(ctx, t) {
    const span = 390 + 92;
    const raw = (t * 38) % span;
    const x = 110 - 48 + round(raw);
    const cx = x + 22;
    const deckY = calcAqueductY(cx < 110 ? 110 : (cx > 500 ? 500 : cx));
    const y = deckY - 14;

    ctx.save();
    ctx.beginPath();
    ctx.rect(110, 286, 390, 66);
    ctx.clip();

    // Overhead trolley pole reaching the catenary wire at deckY - 18
    ctx.fillStyle = '#192233';
    ctx.fillRect(x + 21, deckY - 18, 2, 5);
    ctx.fillRect(x + 17, deckY - 18, 10, 2);

    // Bright yellow wooden open-sided Bondinho tram body
    ctx.fillStyle = '#192233';
    ctx.fillRect(x, y, 44, 14);
    ctx.fillStyle = '#f4c842';
    ctx.fillRect(x + 1, y + 1, 42, 12);
    ctx.fillStyle = '#c7921e';
    ctx.fillRect(x + 1, y + 10, 42, 3);
    // Cream sunlit roof overhang
    ctx.fillStyle = '#fff8e0';
    ctx.fillRect(x - 1, y - 1, 46, 2);
    // Warm open passenger bays with silhouettes
    ctx.fillStyle = '#fff4c2';
    for (let w = 0; w < 5; w++) {
      ctx.fillRect(x + 4 + w * 8, y + 3, 5, 6);
    }
    ctx.fillStyle = '#2a3c52';
    ctx.fillRect(x + 13, y + 5, 3, 4);
    ctx.fillRect(x + 29, y + 5, 3, 4);
    // Front lamp glow
    ctx.fillStyle = '#fffbe3';
    ctx.fillRect(x + 42, y + 9, 3, 2);
    ctx.globalAlpha = 0.28;
    ctx.fillStyle = '#ffe484';
    ctx.fillRect(x + 45, y + 7, 12, 6);
    ctx.globalAlpha = 1;

    ctx.restore();
  }

  // 3. Colorful hang-gliders soaring diagonally down from Corcovado Peak toward the bay
  function hangGliders(ctx, t) {
    for (let i = 0; i < GLIDER_COUNT; i++) {
      const p = (t * gliderSpeed[i] + gliderPhase[i]) % 1;
      const x = round(234 + p * 560);
      const sway = round(Math.sin(t * 1.4 + i * 2.1) * 7);
      const y = round(gliderStartY[i] + p * (gliderEndY[i] - gliderStartY[i])) + sway;
      // Fade gently at launch and far horizon exit
      const alpha = p < 0.08 ? p / 0.08 : (p > 0.90 ? (1 - p) / 0.10 : 1);
      ctx.globalAlpha = alpha;
      // Swept delta wing outline
      ctx.fillStyle = '#192233';
      ctx.fillRect(x - 8, y, 16, 3);
      ctx.fillRect(x - 5, y - 1, 10, 2);
      // Colorful left & right delta sail panels
      ctx.fillStyle = GLIDER_WING_L[i];
      ctx.fillRect(x - 7, y + 1, 7, 2);
      ctx.fillStyle = GLIDER_WING_R[i];
      ctx.fillRect(x, y + 1, 7, 2);
      // Suspended pilot harness
      ctx.fillStyle = '#192233';
      ctx.fillRect(x - 1, y + 3, 2, 3);
    }
    ctx.globalAlpha = 1;
  }

  // 4. Diagonal rolling white Atlantic surf waves & sparkling afternoon bay sun glints
  function diagonalSurfAndGlints(ctx, t) {
    // Sparkling sun glints across the curving turquoise bay
    ctx.fillStyle = '#fff2b3';
    for (let i = 0; i < GLINT_COUNT; i++) {
      const x = glints[i * 2];
      const y = glints[i * 2 + 1];
      const phase = Math.sin(t * 2.8 + i * 0.9);
      if (phase < 0.36) continue;
      ctx.globalAlpha = phase * 0.78;
      ctx.fillRect(x + round(phase * 3), y, 4 + round(phase * 6), 1);
    }

    // Two staggered diagonal rolling white-foam surf lines lapping onto the curved golden sand
    for (let band = 0; band < 2; band++) {
      const surge = (t * 0.44 + band * 0.5) % 1;
      const push = round(surge * 12) - 10;
      ctx.globalAlpha = Math.sin(surge * Math.PI) * 0.88;
      for (let i = 0; i < SURF_COUNT; i++) {
        const sx = surfX[i];
        const wave = round(Math.sin(sx * 0.032 + t * 2.4 + band * 1.6) * 2);
        const sy = surfY[i] + push + wave;
        // Angled white surf crest stepping diagonally with the shoreline slope
        ctx.fillStyle = '#f5fffe';
        ctx.fillRect(sx, sy, 10, 2);
        ctx.fillRect(sx + 8, sy + 1, 10, 2);
        ctx.fillStyle = '#c4f5ef';
        ctx.fillRect(sx + 3, sy + 2, 12, 1);
      }
    }
    ctx.globalAlpha = 1;
  }

  // 5. Sailing catamarans skimming across the curving Guanabara / Copacabana bay
  function sailingCatamarans(ctx, t) {
    for (let i = 0; i < CAT_COUNT; i++) {
      const span = catMaxX[i] - catMinX[i];
      const cycle = ((t * catSpeed[i] / span) + catPhase[i]) % 2;
      const goingRight = cycle < 1;
      const u = goingRight ? cycle : (2 - cycle);
      const x = round(catMinX[i] + u * span);
      const bob = round(Math.sin(t * 2.2 + i * 1.9));
      const y = catY[i] + bob;

      // Trailing white water wake behind catamaran
      ctx.globalAlpha = 0.55;
      ctx.fillStyle = '#dffcf8';
      const wakeX = goingRight ? x - 14 : x + 14;
      ctx.fillRect(wakeX, y + 2, 12, 1);
      ctx.fillRect(goingRight ? wakeX - 6 : wakeX + 10, y + 3, 7, 1);
      ctx.globalAlpha = 1;

      // Twin catamaran hulls
      ctx.fillStyle = '#192233';
      ctx.fillRect(x - 8, y, 16, 3);
      ctx.fillStyle = '#fff8e0';
      ctx.fillRect(x - 7, y + 1, 14, 1);
      ctx.fillStyle = '#192233';
      ctx.fillRect(x - 6, y + 3, 12, 1);

      // Mast & vibrant triangular striped catamaran sails
      ctx.fillStyle = '#192233';
      ctx.fillRect(x, y - 13, 1, 13);
      const dir = goingRight ? 1 : -1;
      ctx.fillStyle = CAT_SAIL_A[i];
      ctx.fillRect(x + (dir > 0 ? 1 : -6), y - 11, 5, 4);
      ctx.fillRect(x + (dir > 0 ? 1 : -8), y - 7, 7, 6);
      ctx.fillStyle = CAT_SAIL_B[i];
      ctx.fillRect(x + (dir > 0 ? -5 : 1), y - 9, 4, 8);
    }
  }

  // 6. Subtle Corcovado golden sun halo & twinkling Carnival bunting bulbs over Lapa
  function lapaAndCorcovadoGlow(ctx, t) {
    const halo = 0.16 + 0.08 * Math.sin(t * 1.7);
    ctx.globalAlpha = halo;
    ctx.fillStyle = '#fff2b3';
    ctx.fillRect(192, 56, 36, 44);
    ctx.globalAlpha = 1;

    for (let i = 0; i < 12; i++) {
      const tw = 0.5 + 0.5 * Math.sin(t * 4.0 + i * 1.15);
      if (tw < 0.45) continue;
      const bx = 148 + i * 22;
      const sag = round(Math.sin((i / 11) * Math.PI) * 5);
      const by = round(516 + (i / 11) * 4) + sag;
      ctx.globalAlpha = tw * 0.92;
      ctx.fillStyle = (i % 3 === 0) ? '#ffe484' : ((i % 3 === 1) ? '#5ee8cf' : '#ff8f9d');
      ctx.fillRect(bx, by, 3, 3);
    }
    ctx.globalAlpha = 1;
  }

  // 7. Drifting tropical Carnival confetti & golden afternoon sun motes (above entities)
  function driftingTropicalMotes(ctx, t) {
    for (let i = 0; i < MOTE_COUNT; i++) {
      const baseX = motes[i * 3];
      const baseY = motes[i * 3 + 1];
      const spd = motes[i * 3 + 2];
      const x = round((baseX + t * spd) % 1280);
      const y = baseY + round(Math.sin(t * 2.0 + i * 1.35) * 6);
      ctx.globalAlpha = (i % 2 === 0) ? 0.85 : 0.65;
      ctx.fillStyle = MOTE_COLORS[i % MOTE_COLORS.length];
      ctx.fillRect(x, y, 2, 2);
    }
    ctx.globalAlpha = 1;
  }

  function beachLife(ctx,t){
    const d=PC.DialogueSystem, id=d.active&&d.landmark.id;
    const p=t*(id==='beach_match'||id==='footvolley'?4:2);
    const x=round(1002+Math.cos(p)*28);
    const y=round(calcShoreY(x)+36-Math.abs(Math.sin(p))*36);
    ctx.fillStyle='#473a2f';ctx.fillRect(x-3,y-3,7,7);
    ctx.fillStyle='#ffdd34';ctx.fillRect(x-2,y-2,5,5);
    ctx.fillStyle='#3879ba';ctx.fillRect(x-2,y-1,4,2);
    if(id==='lapa_samba'||id==='ceramic'||id==='selaron_steps'){
      for(let i=0;i<50;i++) {
        const q=(i*17+t*40)%106;
        ctx.fillStyle=i%2?'#fad134':'#f16568';
        ctx.fillRect(round(80+i*5+Math.sin(t+i)*12),round(397+q),3,3);
      }
    }
  }
  world.renderBehindEntities = function (ctx, t) {
    hangGliders(ctx, t);
    bondinhoCableCars(ctx, t);
    santaTeresaTram(ctx, t);
    diagonalSurfAndGlints(ctx, t);
    sailingCatamarans(ctx, t);
    lapaAndCorcovadoGlow(ctx, t);
    beachLife(ctx,t);
  };

  world.renderAboveEntities = function (ctx, t, cfg, math, custom) {
    if (custom) return;
    driftingTropicalMotes(ctx, t);
  };
})(window);
