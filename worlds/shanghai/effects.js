/* Zero-GC live twilight animations for Shanghai:
   - Shimmering multi-color neon reflections on the Huangpu River
   - Two illuminated LED Huangpu River excursion cruise boats with colorful wakes
   - Pulsing Oriental Pearl Tower twin spheres & SWFC sky-bridge aperture glow
   - Cycling Pudong skyline media-facade light bars & Nanjing Road neon chase
   - Vintage crimson-and-gold Shanghai Sightseeing Tram gliding along the lower Bund track
   - Gentle red lantern sway & foreground tram-stop LED indicator */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const world = PC.Worlds.shanghai;
  const round = Math.round;

  // Hoisted static hex palettes (zero per-frame string allocations)
  const REFLECT_COLS = ['#ff4d94', '#42e8f5', '#f2c14e', '#a875ff', '#ffe08a', '#6bf0ff'];
  const BOAT_LED_COLS = ['#ff4d94', '#f2c14e', '#42e8f5', '#ff77aa'];

  // Pre-allocated water shimmer coordinates [x, y, colIdx, width]
  const SHIMMER_COUNT = 120;
  const shimmers = new Int16Array(SHIMMER_COUNT * 4);
  for (let i = 0; i < SHIMMER_COUNT; i++) {
    const base = i * 4;
    const x = 232 + round(PC.MathUtils.hash2D(i, 41) * 1036);
    const y = 320 + round(PC.MathUtils.hash2D(i, 79) * 164);
    let colIdx = i % REFLECT_COLS.length;
    if (x > 610 && x < 720) colIdx = 0;
    else if (x >= 720 && x < 880) colIdx = 2;
    else if (x >= 880 && x < 990) colIdx = 1;
    else if (x >= 990 && x < 1120) colIdx = 3;
    else if (x < 420) colIdx = 4;
    shimmers[base] = x;
    shimmers[base + 1] = y;
    shimmers[base + 2] = colIdx;
    shimmers[base + 3] = 5 + (i % 12);
  }

  // Pre-allocated foreground lantern glow coordinates [x, y]
  const LANTERNS = new Int16Array([
    28, 461, 76, 461, 122, 461, 166, 461, 208, 461,
    24, 551, 236, 494, 839, 565, 1055, 580, 1196, 587
  ]);

  function riverShimmer(ctx, t) {
    for (let i = 0; i < SHIMMER_COUNT; i++) {
      const base = i * 4;
      const x = shimmers[base];
      const y = shimmers[base + 1];
      if (x < 517 || y > 397 + (x-500)*0.19 || (x>1060 && x<1170 && y>438)) continue;
      const wave = Math.sin(t * 2.9 + i * 0.73);
      if (wave < 0.15) continue;
      ctx.globalAlpha = wave * 0.58;
      ctx.fillStyle = REFLECT_COLS[shimmers[base + 2]];
      const dx = round(Math.sin(t * 2.1 + y * 0.14) * 3);
      ctx.fillRect(x + dx, y, shimmers[base + 3] + round(wave * 4), 1);
    }
    ctx.globalAlpha = 1;
  }

  function drawCruiseBoat(ctx, t, x, y, dir, accentCol, trimCol) {
    for (let i = 0; i < 24; i++) {
      const dist = 34 + i * 3;
      ctx.globalAlpha = 0.55 * (1 - i / 24);
      ctx.fillStyle = (i & 1) === 0 ? accentCol : trimCol;
      const wy = y + 4 + round(Math.sin(t * 6.0 + i * 0.8) * 2);
      ctx.fillRect(x - dir * dist, wy, 5, 2);
    }
    ctx.globalAlpha = 1;

    ctx.fillStyle = '#13182b';
    ctx.fillRect(x - 34, y - 6, 68, 9);
    ctx.fillRect(x - 28, y - 14, 56, 9);
    ctx.fillRect(x - 18, y - 21, 36, 8);
    ctx.fillStyle = '#253554';
    ctx.fillRect(x - 32, y - 5, 64, 6);
    ctx.fillStyle = accentCol;
    ctx.fillRect(x - 33, y - 1, 66, 2);
    ctx.fillStyle = trimCol;
    ctx.fillRect(x - 27, y - 14, 54, 2);
    ctx.fillRect(x - 17, y - 21, 34, 2);

    const prowX = dir > 0 ? x + 28 : x - 35;
    ctx.fillStyle = '#f2c14e';
    ctx.fillRect(prowX, y - 11, 7, 5);
    ctx.fillStyle = '#ff4d94';
    ctx.fillRect(prowX + (dir > 0 ? 4 : 0), y - 13, 3, 3);

    ctx.fillStyle = '#ffe08a';
    for (let wx = -24; wx <= 20; wx += 7) ctx.fillRect(x + wx, y - 11, 4, 4);
    for (let wx = -14; wx <= 10; wx += 7) ctx.fillRect(x + wx, y - 18, 4, 3);

    for (let j = 0; j < 5; j++) {
      ctx.globalAlpha = 0.36 - j * 0.06;
      ctx.fillStyle = (j & 1) === 0 ? accentCol : '#ffe08a';
      const shift = round(Math.sin(t * 4.5 + j * 1.3) * 4);
      ctx.fillRect(x - 26 + shift + j * 2, y + 5 + j * 2, 52 - j * 5, 1);
    }
    ctx.globalAlpha = 1;
  }

  function riverCruises(ctx, t) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(570, 312, 710, 186);
    ctx.clip();

    const x1 = 540 + round((t * 22 + 90) % 865);
    const y1 = 352 + round(Math.sin(t * 2.2) * 1.5);
    const c1 = BOAT_LED_COLS[Math.floor(t * 0.8) & 3];
    drawCruiseBoat(ctx, t, x1, y1, 1, c1, '#42e8f5');

    const x2 = 1310 - round((t * 18 + 126) % 770);
    const y2 = 397 + round(Math.sin(t * 2.5 + 1.4) * 1.5);
    drawCruiseBoat(ctx, t, x2, y2, -1, '#ff4d94', '#f2c14e');

    ctx.restore();
  }

  function pudongLights(ctx, t) {
    const lut = PC.ColorUtils.HUE_LUT_64;
    const hueIdx = Math.floor(t * 6.0) & 63;
    const altIdx = (hueIdx + 20) & 63;

    const pulse = 0.45 + 0.45 * Math.sin(t * 3.2);
    ctx.globalAlpha = pulse;
    ctx.fillStyle = '#ff6ead';
    ctx.fillRect(650, 229, 44, 3);
    ctx.fillStyle = lut[hueIdx];
    ctx.fillRect(656, 126, 32, 2);
    ctx.fillStyle = '#42e8f5';
    ctx.fillRect(666, 73, 12, 2);

    const bandY = 212 + (Math.floor(t * 18) % 36);
    ctx.globalAlpha = 0.55;
    ctx.fillStyle = '#ffe0f0';
    ctx.fillRect(654, bandY, 36, 2);

    ctx.globalAlpha = 0.35 + 0.35 * Math.sin(t * 2.4 + 0.8);
    ctx.fillStyle = '#42e8f5';
    ctx.fillRect(922, 56, 22, 2);
    ctx.fillRect(919, 82, 28, 2);

    ctx.globalAlpha = 0.4 + 0.4 * Math.sin(t * 3.6 + 1.2);
    ctx.fillStyle = '#ffe8a8';
    ctx.fillRect(825, 93, 20, 2);
    ctx.fillRect(829, 80, 12, 2);

    ctx.globalAlpha = 0.65;
    ctx.fillStyle = lut[altIdx];
    const barY = 192 + (Math.floor(t * 24) % 86);
    ctx.fillRect(742, barY, 36, 3);

    const activeSlot = Math.floor(t * 5.0) % 5;
    for (let s = 0; s < 5; s++) {
      ctx.globalAlpha = s === activeSlot ? 0.95 : 0.35;
      ctx.fillStyle = (s & 1) === 0 ? '#ff4d94' : '#42e8f5';
      ctx.fillRect(13, 248 + s * 10, 8, 6);
    }
    ctx.globalAlpha = 1;
  }

  function lanternGlows(ctx, t) {
    for (let i = 0; i < LANTERNS.length; i += 2) {
      const lx = LANTERNS[i] + round(Math.sin(t * 2.1 + i) * 1);
      const ly = LANTERNS[i + 1];
      const glow = 0.22 + 0.14 * Math.sin(t * 3.4 + i * 0.9);
      ctx.globalAlpha = glow;
      ctx.fillStyle = '#ff5252';
      ctx.fillRect(lx - 6, ly - 6, 12, 12);
      ctx.globalAlpha = glow + 0.25;
      ctx.fillStyle = '#ffe08a';
      ctx.fillRect(lx - 2, ly - 2, 4, 4);
    }
    ctx.globalAlpha = 1;
  }

  // Vintage crimson-and-gold Shanghai Sightseeing Tram gliding cleanly on the lower Bund track
  function sightseeingTram(ctx, t) {
    // Loops smoothly west-to-east across the full 1280px Bund avenue; starts visible at x ~ 880
    const x = -110 + round((t * 48 + 990) % 1500);
    const y = 714; // Bottom wheel contact on lower steel rail

    // Soft ground shadow beneath undercarriage
    ctx.globalAlpha = 0.35;
    ctx.fillStyle = '#13182b';
    ctx.fillRect(x - 44, y - 1, 90, 4);

    // Warm glowing amber headlight beam projected ahead on the rails
    ctx.globalAlpha = 0.26;
    ctx.fillStyle = '#ffe08a';
    ctx.fillRect(x + 48, y - 12, 34, 10);
    ctx.globalAlpha = 0.14;
    ctx.fillRect(x + 82, y - 14, 24, 14);
    ctx.globalAlpha = 1;

    // Undercarriage & steel bogie wheels
    ctx.fillStyle = '#13182b';
    ctx.fillRect(x - 42, y - 5, 84, 5);
    ctx.fillStyle = '#4c5778';
    ctx.fillRect(x - 34, y - 4, 12, 4);
    ctx.fillRect(x + 22, y - 4, 12, 4);
    ctx.fillStyle = '#c9ad85';
    ctx.fillRect(x - 32, y - 3, 3, 2);
    ctx.fillRect(x - 26, y - 3, 3, 2);
    ctx.fillRect(x + 24, y - 3, 3, 2);
    ctx.fillRect(x + 30, y - 3, 3, 2);

    // Main vintage crimson hull & cream upper window belt
    ctx.fillStyle = '#13182b';
    ctx.fillRect(x - 48, y - 24, 96, 20);
    ctx.fillStyle = '#b8302c';
    ctx.fillRect(x - 46, y - 13, 92, 8);
    ctx.fillStyle = '#8c2624';
    ctx.fillRect(x - 46, y - 8, 92, 3);
    ctx.fillStyle = '#e3c89d';
    ctx.fillRect(x - 46, y - 22, 92, 9);

    // Art Deco gold pinstripe & brass bumper
    ctx.fillStyle = '#f2c14e';
    ctx.fillRect(x - 46, y - 13, 92, 2);
    ctx.fillRect(x - 47, y - 23, 94, 2);
    ctx.fillRect(x + 45, y - 9, 4, 4);
    ctx.fillRect(x - 49, y - 9, 4, 4);

    // Illuminated passenger windows with subtle silhouette riders
    for (let i = 0; i < 6; i++) {
      const wx = x - 38 + i * 13;
      ctx.fillStyle = '#13182b';
      ctx.fillRect(wx, y - 21, 10, 7);
      ctx.fillStyle = '#ffe08a';
      ctx.fillRect(wx + 1, y - 20, 8, 5);
      if ((i & 1) === 0) {
        ctx.fillStyle = '#3a2a38';
        ctx.fillRect(wx + 3, y - 18, 4, 3);
      }
    }

    // Clerestory roof & brass pantograph frame
    ctx.fillStyle = '#13182b';
    ctx.fillRect(x - 38, y - 28, 76, 5);
    ctx.fillStyle = '#288f7a';
    ctx.fillRect(x - 36, y - 27, 72, 3);
    ctx.fillStyle = '#f2c14e';
    ctx.fillRect(x - 10, y - 31, 20, 1);
    ctx.fillRect(x - 6, y - 30, 2, 3);
    ctx.fillRect(x + 4, y - 30, 2, 3);

    // Bright front headlamp & crimson tail lamp
    ctx.fillStyle = '#fff4d2';
    ctx.fillRect(x + 46, y - 12, 3, 4);
    ctx.fillStyle = '#ff4d94';
    ctx.fillRect(x - 49, y - 12, 2, 3);
  }

  world.renderBehindEntities = function(ctx,t){
    riverShimmer(ctx,t);riverCruises(ctx,t);pudongLights(ctx,t);
    const d=PC.DialogueSystem,spot=d.active&&d.landmark?d.landmark.id:'';
    // A boarding signal and koi feeding at the moon gate.
    ctx.fillStyle=spot==='pier'?'#68ffc0':'#ffb55a';
    for(let j=0;j<6;j++)ctx.fillRect(1086+12*j,447+round(2*Math.sin(t*4+j)),3,3);
    for(let i=0;i<6;i++){
      const x=round(63+Math.sin(t*.67+i*2)*(spot==='yugarden'?24:48));
      const y=round(653+Math.cos(t*.9+i*4)*(spot==='yugarden'?5:12));
      ctx.fillStyle=i%3?'#fb7d52':'#ffe594';ctx.fillRect(x-4,y,8,3);
      ctx.fillRect(x+round(5*Math.cos(t*.67+i*2)),y-1,2,5);
      ctx.fillStyle='#fff0c5';ctx.fillRect(x,y,2,2);
    }
    if(spot==='pearl'||spot==='tower'){
      for(let i=0;i<28;i++){
        ctx.globalAlpha=.4+.35*Math.sin(i+t*4);
        ctx.fillStyle=i%2?'#41eded':'#ff698c';
        ctx.fillRect(1029+round(3*Math.sin(i*.3)),71+i*7,32,2);
      }
      ctx.globalAlpha=1;
    }
  };
  world.renderAboveEntities=function(ctx,t){
    lanternGlows(ctx,t);sightseeingTram(ctx,t);
  };
})(window);
