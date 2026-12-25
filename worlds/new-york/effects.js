/* Zero-GC live animations for New York City: yellow cabs, Staten Island Ferry,
   Times Square neon billboards, Liberty torch flicker, harbor glints & autumn leaves. */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const world = PC.Worlds['new-york'];
  const round = Math.round;

  // Hoisted static palettes (Zero-GC: no dynamic rgba/hsla strings per frame)
  const NEON_PAL = ['#ff4f8b', '#4de8ff', '#ffe359', '#b86bff', '#ff8243', '#52ff9b'];
  const LEAF_PAL = ['#c94a38', '#e68a2e', '#f2c94c', '#a83328'];

  // Pre-allocated harbor water glint coordinates (x, y)
  const GLINT_COUNT = 110;
  const glints = new Int16Array(GLINT_COUNT * 2);
  for (let i = 0; i < GLINT_COUNT; i++) {
    glints[i * 2] = 24 + round(PC.MathUtils.hash2D(i, 71) * 1232);
    glints[i * 2 + 1] = 330 + round(PC.MathUtils.hash2D(i, 43) * 160);
  }

  // Pre-allocated drifting autumn leaves (baseX, baseY, speedX, speedY, phase, colorIdx)
  const LEAF_COUNT = 26;
  const leaves = new Int16Array(LEAF_COUNT * 6);
  for (let i = 0; i < LEAF_COUNT; i++) {
    const o = i * 6;
    leaves[o] = 860 + round(PC.MathUtils.hash2D(i, 17) * 410);
    leaves[o + 1] = 480 + round(PC.MathUtils.hash2D(i, 23) * 210);
    leaves[o + 2] = 10 + (i % 9);
    leaves[o + 3] = 7 + (i % 6);
    leaves[o + 4] = i * 13;
    leaves[o + 5] = i % 4;
  }

  function harborGlints(ctx, t) {
    ctx.fillStyle = '#ffe9a8';
    for (let i = 0; i < GLINT_COUNT; i++) {
      const x = glints[i * 2];
      const y = glints[i * 2 + 1];
      if (y > 386 && y < 440 && x > 204 && x < 1280) continue;
      if (x < 426 || y > 475 || (x>866 && y>435)) continue;
      const phase = Math.sin(t * 2.6 + i * 1.13);
      if (phase < 0.42) continue;
      ctx.globalAlpha = phase * 0.78;
      ctx.fillRect(x + round(phase * 3), y, 3 + round(phase * 5), 1);
    }
    ctx.globalAlpha = 1;
  }

  // Iconic bright-orange Staten Island Ferry crossing New York Harbor with foam wake
  function statenIslandFerry(ctx, t) {
    const a = t * 0.11 + 0.65;
    const x = 662 + round(129 * Math.cos(a));
    const y = 456 + round(1.2 * Math.sin(t * 2.4));
    const dir = Math.sin(a) > 0 ? 1 : -1;

    // Trailing white foam wake
    ctx.fillStyle = '#e6f5ff';
    const wakeStrength = Math.abs(Math.sin(a));
    for (let i = 0; i < 24; i++) {
      const dist = 34 + i * 3;
      ctx.globalAlpha = wakeStrength * (1 - i / 24) * 0.85;
      ctx.fillRect(x + dir * dist, y + 4 + round(Math.sin(i * 2.5 + t * 6.5) * 2), 5, 2);
    }
    ctx.globalAlpha = 1;

    // Dark steel hull outline & lower waterline
    ctx.fillStyle = '#1b2130';
    ctx.fillRect(x - 38, y - 5, 76, 9);
    ctx.fillRect(x - 34, y + 4, 68, 2);

    // Iconic bright-orange Staten Island Ferry lower & upper passenger decks
    ctx.fillStyle = '#e86522';
    ctx.fillRect(x - 36, y - 4, 72, 7);
    ctx.fillRect(x - 31, y - 12, 62, 8);
    ctx.fillStyle = '#ff8c42';
    ctx.fillRect(x - 35, y - 4, 70, 2);
    ctx.fillRect(x - 30, y - 12, 60, 2);

    // White upper promenade deck & twin wheelhouses
    ctx.fillStyle = '#fff6de';
    ctx.fillRect(x - 24, y - 18, 48, 6);
    ctx.fillRect(x - 18, y - 23, 12, 5);
    ctx.fillRect(x + 6, y - 23, 12, 5);

    // Black/orange smokestack amidships
    ctx.fillStyle = '#1b2130';
    ctx.fillRect(x - 3, y - 28, 7, 10);
    ctx.fillStyle = '#e86522';
    ctx.fillRect(x - 2, y - 25, 5, 3);

    // Warm lit cabin windows along both decks
    ctx.fillStyle = '#ffe89c';
    for (let wx = -28; wx <= 24; wx += 6) {
      ctx.fillRect(x + wx, y - 9, 4, 3);
    }
    for (let wx = -20; wx <= 18; wx += 6) {
      ctx.fillRect(x + wx, y - 16, 4, 3);
    }

    // Subtle orange reflection shimmering in the East River
    for (let j = 0; j < 5; j++) {
      ctx.globalAlpha = 0.34 - j * 0.05;
      ctx.fillStyle = j % 2 === 0 ? '#e86522' : '#d4ebfc';
      ctx.fillRect(x - 30 + round(Math.sin(t * 4.5 + j) * 4), y + 7 + j * 2, 60 - j * 5, 2);
    }
    ctx.globalAlpha = 1;
  }

  // Iconic bright-yellow NYC Taxi Cabs cruising continuously across Brooklyn Bridge & DUMBO viaduct
  function yellowCabs(ctx, t) {
    // Mask the park canopy and granite piers even when a cab straddles
    // the edge. Keep the wrap beyond both ends of the visible roadway.
    ctx.save();
    ctx.beginPath();
    ctx.rect(247, 397, 27, 15);
    ctx.rect(328, 397, 86, 15);
    ctx.rect(448, 397, 284, 15);
    ctx.rect(766, 397, 181, 15);
    ctx.clip();
    const span = 1068;
    for (let i = 0; i < 8; i++) {
      const dir = i % 2 === 0 ? 1 : -1;
      const speed = dir === 1 ? 45 : 54;
      const raw = (t * speed + i * 134) % span;
      const x = dir === 1 ? 228 + round(raw) : 1296 - round(raw);
      const y = dir === 1 ? 401 : 405;

      // Dark outline & wheels
      ctx.fillStyle = '#1b2130';
      ctx.fillRect(x - 1, y - 1, 16, 6);
      // Bright yellow NYC cab body
      ctx.fillStyle = '#f5c42e';
      ctx.fillRect(x, y, 14, 4);
      ctx.fillStyle = '#fff0a6';
      ctx.fillRect(x + 3, y - 2, 8, 3);
      // Windshield & classic black-and-white checker stripe
      ctx.fillStyle = '#28557d';
      ctx.fillRect(x + 4, y - 1, 6, 2);
      ctx.fillStyle = '#1b2130';
      ctx.fillRect(x + 2, y + 2, 2, 1);
      ctx.fillRect(x + 6, y + 2, 2, 1);
      ctx.fillRect(x + 10, y + 2, 2, 1);
      // Glowing roof medallion light
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(x + 6, y - 3, 2, 1);
      // Headlight & red taillight
      if (dir === 1) {
        ctx.fillStyle = '#fff6de';
        ctx.fillRect(x + 14, y + 1, 2, 2);
        ctx.fillStyle = '#e04238';
        ctx.fillRect(x - 1, y + 1, 1, 2);
      } else {
        ctx.fillStyle = '#fff6de';
        ctx.fillRect(x - 2, y + 1, 2, 2);
        ctx.fillStyle = '#e04238';
        ctx.fillRect(x + 14, y + 1, 1, 2);
      }
    }
    ctx.restore();
  }

  // Pulsing Times Square LED billboards using hoisted hex LUTs (Zero-GC)
  function timesSquareNeon(ctx, t) {
    const hueLut = PC.ColorUtils.HUE_LUT_64;
    const hIdx1 = (round(t * 14) & 63);
    const hIdx2 = ((round(t * 14) + 22) & 63);
    const hIdx3 = ((round(t * 14) + 44) & 63);

    // Animated billboard pulse overlays
    ctx.globalAlpha = 0.55 + 0.25 * Math.sin(t * 3.8);
    ctx.fillStyle = hueLut[hIdx1];
    ctx.fillRect(786, 198, 32, 12);

    ctx.globalAlpha = 0.52 + 0.28 * Math.sin(t * 4.4 + 1.3);
    ctx.fillStyle = hueLut[hIdx2];
    ctx.fillRect(878, 204, 34, 14);

    ctx.globalAlpha = 0.50 + 0.25 * Math.sin(t * 3.2 + 2.5);
    ctx.fillStyle = hueLut[hIdx3];
    ctx.fillRect(922, 224, 36, 12);

    // Vertical Broadway blade sign chaser dots
    ctx.globalAlpha = 1;
    const step = round(t * 8) % 6;
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = NEON_PAL[(i + step) % 6];
      ctx.fillRect(872, 190 + i * 7, 4, 4);
    }

    // Marquee chaser bulbs along Times Square street canopy
    for (let i = 0; i < 22; i++) {
      ctx.fillStyle = ((i + step) & 1) === 0 ? '#fff6de' : NEON_PAL[(i + step) % 6];
      ctx.fillRect(784 + i * 8, 297, 4, 6);
    }
    ctx.globalAlpha = 1;
  }

  // Statue of Liberty flickering golden torch flame
  function libertyTorch(ctx, t) {
    const flicker = 0.65 + 0.35 * Math.sin(t * 9.5);
    ctx.globalAlpha = 0.22 * flicker;
    ctx.fillStyle = '#ffe382';
    ctx.fillRect(269, 135, 14, 14);
    ctx.globalAlpha = 0.85;
    ctx.fillStyle = '#f5c42e';
    ctx.fillRect(274, 143 - round(flicker), 3, 4);
    ctx.fillStyle = '#fffdf0';
    ctx.fillRect(275, 141 - round(flicker), 1, 2);
    ctx.globalAlpha = 1;
  }

  // Drifting autumn leaves across Central Park Terrace & Promenade
  function autumnLeaves(ctx, t) {
    for (let i = 0; i < LEAF_COUNT; i++) {
      const o = i * 6;
      const bx = leaves[o];
      const by = leaves[o + 1];
      const sx = leaves[o + 2];
      const sy = leaves[o + 3];
      const phase = leaves[o + 4];
      const col = LEAF_PAL[leaves[o + 5]];

      const driftY = (t * sy + phase * 5) % 210;
      const x = bx - round((t * sx + phase * 3) % 360) + round(Math.sin(t * 2.4 + phase) * 8);
      const y = 490 + round(driftY);
      if (x < 760 || x > 1276 || y > 714) continue;

      ctx.fillStyle = col;
      ctx.fillRect(x, y, 3, 2);
      if ((i & 1) === 0) {
        ctx.fillStyle = '#fff099';
        ctx.fillRect(x + 1, y, 1, 1);
      }
    }
  }

  // Subtle green globe shimmer on the foreground NYC Subway entrance
  function subwayGlobeGlow(ctx, t) {
    const pulse = 0.16 + 0.10 * Math.sin(t * 3.4);
    ctx.globalAlpha = pulse;
    ctx.fillStyle = '#69f0a4';
    ctx.fillRect(453, 502, 12, 12);
    ctx.fillRect(520, 502, 12, 12);
    ctx.globalAlpha = 1;
  }

  // Two traffic lanes follow the curb. Vehicles use rigid pixel sprites.
  function avenue(ctx,t) {
    for(let i=0;i<6;i++){
      const dir=i%2?1:-1;
      const x=dir===1?-92+round((t*56+i*139)%842):755-round((t*57+i*139)%842);
      const y=(dir===1?704:671)+round(Math.max(0,x-402)**2*.00063);
      const taxi=i%3!==1;
      ctx.fillStyle='#242433';ctx.fillRect(x-33,y-14,66,15);
      ctx.fillRect(x-20,y-24,38,12);
      ctx.fillStyle=taxi?'#f8b32e':'#49879f';ctx.fillRect(x-32,y-13,64,10);
      ctx.fillRect(x-19,y-23,36,13);
      ctx.fillStyle='#243a52';ctx.fillRect(x-16,y-21,30,8);
      ctx.fillStyle='#a2d9ea';ctx.fillRect(x-15,y-20,26,4);
      ctx.fillStyle='#f6e9bb';ctx.fillRect(x-2,y-22,2,10);ctx.fillRect(x+28*dir-2,y-11,5,4);
      if(taxi)ctx.fillRect(x-5,y-27,11,4);
      ctx.fillStyle='#281e31';ctx.fillRect(x-25,y-7,10,10);ctx.fillRect(x+16,y-7,10,10);
      if(taxi)for(let j=0;j<8;j++)ctx.fillRect(x-14+j*4,y-10+(j%2)*2,3,2);
      ctx.fillStyle='#bdc9c6';ctx.fillRect(x-22,y-4,4,4);ctx.fillRect(x+19,y-4,4,4);
      ctx.fillStyle='#ff6642';ctx.fillRect(x-29*dir-2,y-12,5,4);
    }
  }

  world.renderBehindEntities = function (ctx, t) {
    harborGlints(ctx, t);
    timesSquareNeon(ctx, t);
    libertyTorch(ctx, t);
    yellowCabs(ctx, t);
    avenue(ctx,t);
    statenIslandFerry(ctx, t);
  };

  world.renderAboveEntities = function (ctx, t, cfg, math, custom) {
    if (custom) return;
    autumnLeaves(ctx, t);
    subwayGlobeGlow(ctx, t);
    const d=PC.DialogueSystem;
    if(d.active && d.landmark){
      const sign=d.landmark.id==='bodega';
      ctx.fillStyle='#ffeb85';
      for(let j=0;j<9;j++){
        const y=round(27*Math.sin(t*3+j));
        if(sign)ctx.fillRect(114+j*7,456+round(y*.09),3,2);
        else ctx.fillRect(464+j*8,503+round(y*.06),3,2);
      }
    }
  };
})(window);
