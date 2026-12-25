/* Ho Chi Minh City live Zero-GC animation effects:
   - Saigon River shimmer & golden sunset glints
   - Illuminated Saigon River dinner cruise boat & yellow-white Waterbus with wakes
   - Crisp 16-bit Saigon motorbikes & riders with headlights/taillights along Ton Duc Thang Blvd
   - Swaying Bui Vien lanterns, Nguyen Hue Lotus Fountain spray & steaming Pho cart wisps */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const world = PC.Worlds['ho-chi-minh'];
  const round = Math.round;

  // Pre-allocated river shimmer glints (zero per-frame allocations)
  const GLINT_COUNT = 90;
  const glints = new Int16Array(GLINT_COUNT * 2);
  for (let i = 0; i < GLINT_COUNT; i++) {
    glints[i * 2] = 528 + round(PC.MathUtils.hash2D(i, 41) * 740);
    glints[i * 2 + 1] = 354 + round(PC.MathUtils.hash2D(i, 79) * 102);
  }

  // Pre-allocated motorbike fleet on Ton Duc Thang Riverside Boulevard (y: 464..496, x: 520..1280)
  const BIKE_COUNT = 14;
  const bikeOffset = new Int16Array(BIKE_COUNT);
  const bikeLane = new Int8Array(BIKE_COUNT);
  const bikeSpeed = new Int16Array(BIKE_COUNT);
  const bikeBodyColors = [
    '#ff5a5f', '#258a82', '#f0c975', '#4c7fb8', '#e88c5f', '#d94c6a', '#5ab885'
  ];
  const bikeJacketColors = [
    '#2d3a54', '#c4513d', '#246950', '#634978', '#3c668f', '#b8683c', '#3b374a'
  ];
  const bikeHelmetColors = [
    '#ffe066', '#fff6d6', '#ff5a5f', '#5ad6c4', '#ffd482'
  ];
  for (let i = 0; i < BIKE_COUNT; i++) {
    bikeOffset[i] = round((i >> 1)*800/7 + 14 + PC.MathUtils.hash2D(i, 17)*60);
    bikeLane[i] = i % 2; // 0 = westbound (top lane), 1 = eastbound (bottom lane)
    bikeSpeed[i] = bikeLane[i] ? 59 : 71;
  }

  function renderRiverGlints(ctx, t) {
    ctx.fillStyle = '#fff6d6';
    for (let i = 0; i < GLINT_COUNT; i++) {
      const x = glints[i * 2];
      const y = glints[i * 2 + 1];
      if(x<812 || y>407 || y<359)continue;
      const phase = Math.sin(t * 2.6 + i * 0.9);
      if (phase < 0.42) continue;
      ctx.globalAlpha = phase * 0.72;
      ctx.fillRect(x + round(phase * 3), y, 3 + round(phase * 5), 1);
      if (phase > 0.96) ctx.fillRect(x + 5, y - 1, 1, 3);
    }
    ctx.globalAlpha = 1;
  }

  // Sleek Saigon Waterbus catamaran cruising east-west along the river
  function renderWaterbus(ctx, t) {
    const span = 820;
    const raw = (t * 24 + 180) % span;
    const x = 500 + round(raw);
    const y = 363 + round(Math.sin(t * 2.5) * 1.1);

    ctx.save();
    ctx.beginPath();
    ctx.rect(792, 343, 488, 116);
    ctx.clip();

    ctx.fillStyle = '#d9fff5';
    for (let i = 0; i < 18; i++) {
      ctx.globalAlpha = 0.65 - i * 0.032;
      ctx.fillRect(x - 28 - i * 3, y + 4 + round(Math.sin(t * 6 + i) * 1.5), 4, 2);
    }
    ctx.globalAlpha = 1;

    ctx.fillStyle = '#1f1c2b';
    ctx.fillRect(x - 24, y - 2, 50, 7);
    ctx.fillStyle = '#fff6d6';
    ctx.fillRect(x - 22, y - 1, 46, 4);
    ctx.fillStyle = '#f5b83d';
    ctx.fillRect(x - 20, y - 8, 38, 7);
    ctx.fillStyle = '#23466b';
    for (let wx = -16; wx <= 12; wx += 7) {
      ctx.fillRect(x + wx, y - 6, 5, 3);
    }
    ctx.fillStyle = '#ffe066';
    ctx.fillRect(x + 22, y - 2, 3, 2);

    ctx.globalAlpha = 0.28;
    ctx.fillStyle = '#ffe066';
    ctx.fillRect(x - 18, y + 6, 36, 2);
    ctx.globalAlpha = 1;
    ctx.restore();
  }

  // Illuminated Saigon River Dinner Cruise Boat with warm golden lanterns
  function renderDinnerCruise(ctx, t) {
    const a = t * 0.085 + 0.6;
    const x = 1042 + round(151 * Math.cos(a));
    const y = 394 + round(Math.sin(t * 2.1) * 1.2);
    const dir = Math.sin(a) > 0 ? -1 : 1;

    ctx.save();
    ctx.beginPath();
    ctx.rect(792, 343, 488, 116);
    ctx.clip();

    ctx.fillStyle = '#c8f7ec';
    for (let i = 0; i < 22; i++) {
      ctx.globalAlpha = Math.abs(Math.sin(a)) * (0.58 - i * 0.024);
      ctx.fillRect(x - dir * (36 + i * 3), y + 4 + round(Math.sin(t * 5 + i) * 2), 5, 2);
    }
    ctx.globalAlpha = 1;

    ctx.fillStyle = '#1f1c2b';
    ctx.fillRect(x - 36, y - 4, 72, 9);
    ctx.fillRect(x - 28, y - 13, 56, 9);
    ctx.fillRect(x - 20, y - 21, 40, 8);
    ctx.fillStyle = '#8f4733';
    ctx.fillRect(x - 34, y - 3, 68, 6);
    ctx.fillStyle = '#c4513d';
    ctx.fillRect(x - 30, y - 2, 60, 2);
    ctx.fillStyle = '#ffe066';
    for (let wx = -24; wx <= 20; wx += 8) {
      ctx.fillRect(x + wx, y - 11, 5, 5);
    }
    ctx.fillStyle = '#ff9466';
    for (let wx = -16; wx <= 12; wx += 8) {
      ctx.fillRect(x + wx, y - 19, 5, 4);
    }
    ctx.fillStyle = '#ff5a5f';
    for (let lx = -26; lx <= 26; lx += 13) {
      ctx.fillRect(x + lx, y - 14, 3, 2);
    }
    for (let j = 0; j < 4; j++) {
      ctx.globalAlpha = 0.32 - j * 0.06;
      ctx.fillStyle = j % 2 === 0 ? '#ffe066' : '#ff9466';
      ctx.fillRect(x - 28 + round(Math.sin(t * 4 + j) * 4), y + 7 + j * 3, 56 - j * 6, 2);
    }
    ctx.globalAlpha = 1;
    ctx.restore();
  }

  // Crisp 16-bit Saigon scooter + rider silhouettes along Ton Duc Thang Riverside Boulevard
  function renderMotorbikes(ctx, t) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(520, 380, 760, 324);
    ctx.clip();

    const span = 800;
    for (let i = 0; i < BIKE_COUNT; i++) {
      const lane = bikeLane[i];
      const dir = lane === 1 ? 1 : -1;
      const dist = (t * bikeSpeed[i] + bikeOffset[i]) % span;
      const x = dir === 1 ? (500 + round(dist)) : (1300 - round(dist));
      const y = world.boulevard(x) + (lane === 1 ? 15 : -5);
      const bodyCol = bikeBodyColors[i % bikeBodyColors.length];
      const jacketCol = bikeJacketColors[i % bikeJacketColors.length];
      const helmetCol = bikeHelmetColors[i % bikeHelmetColors.length];

      // Ground shadow under tires
      ctx.globalAlpha = 0.34;
      ctx.fillStyle = '#1f1c2b';
      ctx.fillRect(x - 9, y + 3, 19, 3);

      // Two-step glowing amber headlight cone (strict Zero-GC solid hex + globalAlpha)
      ctx.globalAlpha = 0.22;
      ctx.fillStyle = '#ffe066';
      ctx.fillRect(dir === 1 ? x + 8 : x - 26, y - 3, 18, 6);
      ctx.globalAlpha = 0.38;
      ctx.fillStyle = '#fff6d6';
      ctx.fillRect(dir === 1 ? x + 8 : x - 17, y - 2, 9, 4);

      // Soft red taillight glow trailing behind
      ctx.globalAlpha = 0.35;
      ctx.fillStyle = '#ff4f5a';
      ctx.fillRect(dir === 1 ? x - 13 : x + 9, y - 2, 4, 4);
      ctx.globalAlpha = 1;

      // Front & rear tires (4x4px with silver axle hub)
      ctx.fillStyle = '#1f1c2b';
      ctx.fillRect(x - 8, y, 4, 4);
      ctx.fillRect(x + 4, y, 4, 4);
      ctx.fillStyle = '#b8c4d4';
      ctx.fillRect(x - 7, y + 1, 2, 2);
      ctx.fillRect(x + 5, y + 1, 2, 2);

      // Floorboard, engine & chrome exhaust
      ctx.fillStyle = '#2a2636';
      ctx.fillRect(x - 5, y + 1, 10, 2);
      ctx.fillStyle = '#9aa8b8';
      ctx.fillRect(dir === 1 ? x - 7 : x + 3, y, 4, 1);

      // Scooter rear cowl & step-through front leg shield
      ctx.fillStyle = '#1f1c2b';
      ctx.fillRect(dir === 1 ? x - 9 : x - 1, y - 4, 10, 5);
      ctx.fillRect(dir === 1 ? x + 3 : x - 7, y - 6, 5, 7);
      ctx.fillStyle = bodyCol;
      ctx.fillRect(dir === 1 ? x - 8 : x, y - 3, 8, 3);
      ctx.fillRect(dir === 1 ? x + 4 : x - 6, y - 5, 3, 5);

      // Dark leather seat
      ctx.fillStyle = '#2b2230';
      ctx.fillRect(dir === 1 ? x - 7 : x + 1, y - 5, 6, 2);

      // Handlebars & translucent windshield visor
      ctx.fillStyle = '#1f1c2b';
      ctx.fillRect(dir === 1 ? x + 3 : x - 6, y - 8, 4, 2);
      ctx.fillStyle = '#a6e8db';
      ctx.fillRect(dir === 1 ? x + 5 : x - 7, y - 10, 2, 3);

      // Rider legs, torso jacket, reaching arms & helmet with visor
      ctx.fillStyle = '#232a3d';
      ctx.fillRect(dir === 1 ? x - 2 : x - 1, y - 4, 3, 4);
      ctx.fillStyle = '#1f1c2b';
      ctx.fillRect(dir === 1 ? x - 5 : x - 1, y - 10, 6, 6);
      ctx.fillStyle = jacketCol;
      ctx.fillRect(dir === 1 ? x - 4 : x, y - 9, 4, 5);
      // Reaching arm to handlebars
      ctx.fillRect(dir === 1 ? x : x - 4, y - 8, 4, 2);
      // Helmet & dark front visor
      ctx.fillStyle = '#1f1c2b';
      ctx.fillRect(dir === 1 ? x - 4 : x - 1, y - 14, 5, 4);
      ctx.fillStyle = helmetCol;
      ctx.fillRect(dir === 1 ? x - 3 : x, y - 13, 4, 3);
      ctx.fillStyle = '#23466b';
      ctx.fillRect(dir === 1 ? x : x - 1, y - 12, 2, 2);

      // Crisp headlight bulb & crimson taillight
      ctx.fillStyle = '#fff6d6';
      ctx.fillRect(dir === 1 ? x + 7 : x - 8, y - 4, 2, 2);
      ctx.fillStyle = '#ff4f5a';
      ctx.fillRect(dir === 1 ? x - 9 : x + 8, y - 3, 2, 2);
    }

    ctx.globalAlpha = 1;
    ctx.restore();
  }

  // Animated Nguyen Hue Lotus Fountain water jets & Pho Cart rising steam
  function renderForegroundMotion(ctx, t) {
    ctx.fillStyle = '#d9fff5';
    for (let i = 0; i < 10; i++) {
      const p = (t * 1.8 + i * 0.1) % 1;
      const side = (i % 2 === 0) ? 1 : -1;
      const spread = (1 + (i % 3)) * 8;
      const fx = 652 + round(side * spread * p);
      const fy = 599 - round(Math.sin(p * Math.PI) * 14) + round(p * 18);
      ctx.globalAlpha = 0.85 - p * 0.6;
      ctx.fillRect(fx, fy, 2, 2);
    }

    ctx.fillStyle = '#fff6d6';
    for (let i = 0; i < 6; i++) {
      const p = (t * 0.75 + i * 0.166) % 1;
      const sx = 429 + round(Math.sin(t * 2.5 + i * 1.4) * 4);
      const sy = 490 - round(p * 20);
      ctx.globalAlpha = 0.55 * (1 - p);
      ctx.fillRect(sx, sy, 3 + round(p * 2), 2);
    }

    for (let i = 0; i < 8; i++) {
      const lx = 282 + i * 24;
      const sway = round(Math.sin(t * 2.2 + i * 0.8) * 1.5);
      const pulse = 0.25 + 0.15 * Math.sin(t * 3.4 + i);
      ctx.globalAlpha = pulse;
      ctx.fillStyle = (i % 2 === 0) ? '#ff5a5f' : '#ffe066';
      ctx.fillRect(lx - 4 + sway, 415, 9, 10);
    }

    ctx.globalAlpha = 1;
  }

  world.renderBehindEntities = function (ctx, t) {
    renderRiverGlints(ctx, t);
    renderWaterbus(ctx, t);
    renderDinnerCruise(ctx, t);
    renderMotorbikes(ctx, t);
  };

  world.renderAboveEntities = function (ctx, t, cfg, math, custom) {
    if (custom) return;
    renderForegroundMotion(ctx, t);
    const d=PC.DialogueSystem;
    if(d.active && d.landmark){
      const jet=d.landmark.id==='nguyen-hue';
      for(let i=0;i<12;i++){
        const wave=(t*36+i*3)%38;
        ctx.fillStyle=jet?'#e0ffee':i%2?'#ffde68':'#ff8d61';
        const x=jet?652+round(26*Math.cos(wave*.1+i)):26+i*37;
        ctx.fillRect(x,(jet?603:575)-round(wave),3,3);
      }
    }
  };
})(window);
