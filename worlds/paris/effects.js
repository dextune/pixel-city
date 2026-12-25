/* Zero-GC Paris live animations:
   - Colossal Eiffel Tower sparkling twinkle lights & twin rotating summit searchlights
   - Champs-Elysees vintage red Parisian sightseeing buses, classic French taxis & Citroens
   - Animated Champ de Mars reflecting fountain water jets & golden basin glints
   - Drifting Montgolfiere hot-air balloon across the golden-hour sky
   - Foreground drifting autumn plane-tree leaves (renderAboveEntities, skipped if custom) */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const world = PC.Worlds.paris;
  const hash = PC.MathUtils.hash2D;
  const round = Math.round;

  // Match Eiffel Tower geometry from backdrop.js so sparkles sit strictly on the ironwork
  function outerHalfW(y) {
    if (y >= 316) return 90 + 56 * Math.pow((y - 316) / 112, 1.38);
    if (y >= 224) return 48 + 40 * Math.pow((y - 224) / 92, 1.25);
    return 12 + 34 * Math.pow(Math.max(0, (y - 66) / 158), 1.55);
  }

  function innerHalfW(y) {
    if (y >= 316) return 48 + 38 * Math.pow((y - 316) / 112, 1.28);
    if (y >= 224) return 14 + 28 * Math.pow((y - 224) / 92, 1.2);
    return 0;
  }

  // 1. Pre-allocated 64 Eiffel Tower sparkling twinkle lights (Zero-GC)
  const SPARKLE_COUNT = 64;
  const eiffelSparkles = new Int16Array(SPARKLE_COUNT * 3);
  for (let i = 0; i < SPARKLE_COUNT; i++) {
    const sy = 68 + round(hash(i, 17) * 350);
    const oW = outerHalfW(sy);
    const iW = innerHalfW(sy);
    const side = (i & 1) ? 1 : -1;
    let dx;
    if (iW > 4) {
      dx = side * round(iW + hash(i, 53) * Math.max(4, oW - iW - 2));
    } else {
      dx = round((hash(i, 53) * 2 - 1) * Math.max(4, oW - 2));
    }
    eiffelSparkles[i * 3] = 640 + dx;
    eiffelSparkles[i * 3 + 1] = sy;
    eiffelSparkles[i * 3 + 2] = round(hash(i, 89) * 60);
  }

  // 2. Pre-allocated 32 golden water reflection glints inside Champ de Mars fountain basin
  const BASIN_GLINT_COUNT = 32;
  const basinGlints = new Int16Array(BASIN_GLINT_COUNT * 2);
  for (let i = 0; i < BASIN_GLINT_COUNT; i++) {
    basinGlints[i * 2] = 562 + round(hash(i, 41) * 148);
    basinGlints[i * 2 + 1] = 526 + round(hash(i, 79) * 32);
  }

  // 3. Pre-allocated Champs-Elysees vehicle fleet (type: 0=red bus, 1=taxi, 2=citroen)
  // Stride 5: [type, laneY, speed, phaseOffset, colorIdx]  (speed < 0 => westbound, > 0 => eastbound)
  const CAR_COLORS = ['#2b4778', '#528f7e', '#8f2938', '#e6d7b8', '#4a586e'];
  const CAR_HI = ['#4f70a8', '#7cc2ae', '#c24858', '#fff5de', '#7284a3'];
  const VEHICLE_DATA = new Int16Array([
    // Westbound upper lane (y=439..445, driving right -> left)
    0, 439, -36, 180, 0,   // Red Parisian sightseeing bus
    1, 444, -54, 520, 3,   // Classic French taxi
    2, 441, -46, 860, 1,   // Pastel mint Citroen
    2, 445, -50, 1180, 0,  // French navy Citroen
    1, 440, -58, 1340, 3,  // Classic French taxi
    // Eastbound lower lane (y=466..474, driving left -> right)
    0, 466, 38, 120, 0,    // Red Parisian sightseeing bus
    2, 472, 48, 430, 2,    // Burgundy Citroen
    1, 468, 56, 740, 3,    // Classic French taxi
    2, 473, 44, 1020, 4,   // Slate-blue Citroen
    0, 467, 34, 1300, 0    // Second red sightseeing bus staggered
  ]);
  const VEHICLE_COUNT = VEHICLE_DATA.length / 5;
  const ROAD_SPAN = 1440; // Wraps smoothly off-screen (-80 .. +1360)

  // 4. Pre-allocated 24 foreground drifting autumn plane-tree leaves
  const LEAF_COUNT = 24;
  const leaves = new Int16Array(LEAF_COUNT * 3);
  for (let i = 0; i < LEAF_COUNT; i++) {
    leaves[i * 3] = round(hash(i, 23) * 1280);
    leaves[i * 3 + 1] = 504 + round(hash(i, 67) * 204);
    leaves[i * 3 + 2] = 9 + round(hash(i, 97) * 12);
  }

  // A. Drifting Montgolfiere hot-air balloon in golden-hour sky (right of Eiffel Tower)
  function montgolfiereBalloon(ctx, t) {
    const bx = 856 + round(96 * Math.sin(t * 0.045 + 0.5));
    const by = 56 + round(6 * Math.sin(t * 0.36));

    // Suspension cables & wicker gondola basket
    ctx.fillStyle = '#2d2433';
    ctx.fillRect(bx - 3, by + 13, 1, 6);
    ctx.fillRect(bx + 2, by + 13, 1, 6);
    ctx.fillStyle = '#8c5d37';
    ctx.fillRect(bx - 4, by + 19, 8, 5);
    ctx.fillStyle = '#c9935b';
    ctx.fillRect(bx - 3, by + 20, 6, 2);

    // Subtle burner glow in balloon throat
    if (Math.sin(t * 2.9) > 0.25) {
      ctx.fillStyle = '#ffd670';
      ctx.fillRect(bx - 1, by + 14, 2, 3);
    }

    // Striped crimson, gold & cream envelope
    ctx.fillStyle = '#1c1724';
    ctx.fillRect(bx - 11, by - 5, 22, 12);
    ctx.fillRect(bx - 8, by - 11, 16, 21);
    ctx.fillRect(bx - 5, by - 13, 10, 26);

    ctx.fillStyle = '#a82834';
    ctx.fillRect(bx - 10, by - 4, 20, 10);
    ctx.fillRect(bx - 7, by - 10, 14, 19);
    ctx.fillRect(bx - 4, by - 12, 8, 24);

    ctx.fillStyle = '#ffd670';
    ctx.fillRect(bx - 6, by - 9, 3, 18);
    ctx.fillRect(bx + 3, by - 9, 3, 18);
    ctx.fillStyle = '#fff3d6';
    ctx.fillRect(bx - 2, by - 11, 4, 22);
    ctx.fillStyle = '#ffd670';
    ctx.fillRect(bx - 10, by, 20, 2);
  }

  // B. Colossal Eiffel Tower rotating summit searchlight & sparkling golden twinkle lights
  function eiffelSparkleAndSearchlight(ctx, t) {
    // Twin opposing rotating summit searchlight beams sweeping smoothly from (640, 52)
    const sweep = Math.sin(t * 0.68);
    const beamDy = -12 + round(Math.cos(t * 0.68) * 16);
    const mag = 0.22 + 0.78 * Math.abs(sweep);
    const dirA = sweep >= 0 ? 1 : -1;
    const beamLen = 172;

    ctx.fillStyle = '#fff5cf';
    for (let b = 0; b < 2; b++) {
      const dir = b === 0 ? dirA : -dirA;
      const dySign = b === 0 ? 1 : -0.6;
      for (let s = 1; s <= 14; s++) {
        const f = s / 14;
        const bx = 640 + round(dir * f * beamLen * mag);
        const by = 52 + round(f * beamDy * dySign);
        const bh = 2 + round(f * 10);
        ctx.globalAlpha = (1 - f * 0.84) * 0.23;
        ctx.fillRect(bx - 6, by - (bh >> 1), 13, bh);
      }
    }
    // Bright golden summit lantern core
    ctx.globalAlpha = 0.88;
    ctx.fillStyle = '#fff9de';
    ctx.fillRect(638, 50, 4, 4);

    // Signature Eiffel Tower golden sparkling twinkle lights along the wrought-iron lattice
    for (let i = 0; i < SPARKLE_COUNT; i++) {
      const sx = eiffelSparkles[i * 3];
      const sy = eiffelSparkles[i * 3 + 1];
      const off = eiffelSparkles[i * 3 + 2];
      const pulse = Math.sin(t * 5.6 + off * 0.41);
      if (pulse < 0.62) continue;
      const intensity = (pulse - 0.62) / 0.38;
      ctx.globalAlpha = 0.55 + intensity * 0.45;
      ctx.fillStyle = (i % 3 === 0) ? '#ffffff' : '#ffe599';
      ctx.fillRect(sx, sy, 2, 2);
      if (intensity > 0.62) {
        ctx.globalAlpha = 0.48;
        ctx.fillRect(sx - 2, sy, 6, 1);
        ctx.fillRect(sx, sy - 2, 1, 6);
      }
    }
    ctx.globalAlpha = 1;
  }

  // C. Live Champs-Elysees traffic: red sightseeing buses, classic French taxis & Citroens
  function drawSightseeingBus(ctx, x, y, dir) {
    // Ground drop shadow
    ctx.globalAlpha = 0.32;
    ctx.fillStyle = '#1c1724';
    ctx.fillRect(x + 2, y + 13, 38, 3);
    ctx.globalAlpha = 1;

    // Crimson double-deck Belle Epoque open-top bus body
    ctx.fillStyle = '#1c1724';
    ctx.fillRect(x, y, 42, 14);
    ctx.fillStyle = '#b82a36';
    ctx.fillRect(x + 1, y + 1, 40, 11);
    // Cream Paris belt stripe
    ctx.fillStyle = '#f5ebd6';
    ctx.fillRect(x + 1, y + 6, 40, 2);
    // Warm glowing lower deck windows
    ctx.fillStyle = '#ffe599';
    for (let w = 0; w < 5; w++) {
      ctx.fillRect(x + 4 + w * 7, y + 8, 5, 3);
    }
    // Open upper sightseeing deck railing & tiny passenger silhouettes
    ctx.fillStyle = '#e8dcc6';
    ctx.fillRect(x + 2, y - 4, 38, 4);
    ctx.fillStyle = '#8f1f2b';
    ctx.fillRect(x + 4, y - 3, 34, 3);
    ctx.fillStyle = '#ffd670';
    ctx.fillRect(x + 8, y - 5, 3, 2);
    ctx.fillRect(x + 18, y - 5, 3, 2);
    ctx.fillRect(x + 28, y - 5, 3, 2);
    // Wheels
    ctx.fillStyle = '#1c1724';
    ctx.fillRect(x + 6, y + 12, 5, 3);
    ctx.fillRect(x + 31, y + 12, 5, 3);
    ctx.fillStyle = '#8f8782';
    ctx.fillRect(x + 8, y + 13, 2, 1);
    ctx.fillRect(x + 33, y + 13, 2, 1);
    // Headlight beam & red taillight
    if (dir > 0) {
      ctx.fillStyle = '#fff9de';
      ctx.fillRect(x + 40, y + 9, 2, 2);
      ctx.fillStyle = '#e63946';
      ctx.fillRect(x, y + 9, 2, 2);
      ctx.globalAlpha = 0.24;
      ctx.fillStyle = '#ffd670';
      ctx.fillRect(x + 42, y + 7, 13, 5);
    } else {
      ctx.fillStyle = '#fff9de';
      ctx.fillRect(x, y + 9, 2, 2);
      ctx.fillStyle = '#e63946';
      ctx.fillRect(x + 40, y + 9, 2, 2);
      ctx.globalAlpha = 0.24;
      ctx.fillStyle = '#ffd670';
      ctx.fillRect(x - 13, y + 7, 13, 5);
    }
    ctx.globalAlpha = 1;
  }

  function drawParisCar(ctx, x, y, dir, isTaxi, colIdx) {
    // Ground drop shadow
    ctx.globalAlpha = 0.30;
    ctx.fillStyle = '#1c1724';
    ctx.fillRect(x + 1, y + 9, 22, 2);
    ctx.globalAlpha = 1;

    const bodyCol = isTaxi ? '#252638' : CAR_COLORS[colIdx];
    const topCol = isTaxi ? '#f5ebd6' : CAR_HI[colIdx];

    // Classic curved Parisian 2CV / DS / G7 Taxi silhouette
    ctx.fillStyle = '#1c1724';
    ctx.fillRect(x, y + 3, 24, 7);
    ctx.fillRect(x + 4, y, 16, 4);

    ctx.fillStyle = bodyCol;
    ctx.fillRect(x + 1, y + 4, 22, 5);
    ctx.fillStyle = topCol;
    ctx.fillRect(x + 5, y + 1, 14, 3);
    // Warm glowing side windows
    ctx.fillStyle = '#ffe599';
    ctx.fillRect(x + 6, y + 2, 5, 2);
    ctx.fillRect(x + 13, y + 2, 5, 2);
    // Illuminated roof TAXI beacon
    if (isTaxi) {
      ctx.fillStyle = '#ffd670';
      ctx.fillRect(x + 10, y - 2, 4, 2);
    }
    // Wheels
    ctx.fillStyle = '#1c1724';
    ctx.fillRect(x + 4, y + 8, 4, 3);
    ctx.fillRect(x + 16, y + 8, 4, 3);
    ctx.fillStyle = '#cfc3ae';
    ctx.fillRect(x + 5, y + 9, 2, 1);
    ctx.fillRect(x + 17, y + 9, 2, 1);
    // Headlights & taillights
    if (dir > 0) {
      ctx.fillStyle = '#fff9de';
      ctx.fillRect(x + 22, y + 5, 2, 2);
      ctx.fillStyle = '#e63946';
      ctx.fillRect(x, y + 5, 2, 2);
      ctx.globalAlpha = 0.22;
      ctx.fillStyle = '#ffd670';
      ctx.fillRect(x + 24, y + 4, 9, 4);
    } else {
      ctx.fillStyle = '#fff9de';
      ctx.fillRect(x, y + 5, 2, 2);
      ctx.fillStyle = '#e63946';
      ctx.fillRect(x + 22, y + 5, 2, 2);
      ctx.globalAlpha = 0.22;
      ctx.fillStyle = '#ffd670';
      ctx.fillRect(x - 9, y + 4, 9, 4);
    }
    ctx.globalAlpha = 1;
  }

  function champsElyseesTraffic(ctx, t) {
    for (let i = 0; i < VEHICLE_COUNT; i++) {
      const base = i * 5;
      const type = VEHICLE_DATA[base];
      const y = VEHICLE_DATA[base + 1];
      const speed = VEHICLE_DATA[base + 2];
      const phase = VEHICLE_DATA[base + 3];
      const colIdx = VEHICLE_DATA[base + 4];
      const dir = speed >= 0 ? 1 : -1;

      let pos = (phase + t * speed) % ROAD_SPAN;
      if (pos < 0) pos += ROAD_SPAN;
      const x = round(pos) - 80;
      if (x < -60 || x > 1300) continue;

      if (type === 0) {
        drawSightseeingBus(ctx, x, y, dir);
      } else {
        drawParisCar(ctx, x, y, dir, type === 1, colIdx);
      }
    }
  }

  // D. Champ de Mars Reflecting Fountain sparkling water jets & basin reflections
  function champDeMarsFountain(ctx, t) {
    // 1. Rippling golden Eiffel Tower reflections across basin surface (x=562..718, y=526..560)
    for (let i = 0; i < BASIN_GLINT_COUNT; i++) {
      const gx = basinGlints[i * 2];
      const gy = basinGlints[i * 2 + 1];
      const wave = Math.sin(t * 2.8 + i * 0.93);
      if (wave < 0.25) continue;
      ctx.globalAlpha = wave * 0.58;
      ctx.fillStyle = (i % 3 === 0) ? '#fff5cf' : '#ffd670';
      ctx.fillRect(gx + round(wave * 2), gy, 4 + round(wave * 5), 1);
    }

    // 2. Three animated sparkling water jet plumes from nozzles at x=594, 640, 686 (y=540)
    for (let n = 0; n < 3; n++) {
      const nx = n === 0 ? 594 : (n === 1 ? 640 : 686);
      const maxH = n === 1 ? 24 : 17;
      const pulse = round(Math.sin(t * 5.2 + n * 1.4) * 2);
      const jetH = maxH + pulse;

      // Central vertical shimmering water column
      ctx.globalAlpha = 0.72;
      ctx.fillStyle = '#b8e0f5';
      ctx.fillRect(nx - 1, 540 - jetH, 3, jetH);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(nx, 540 - jetH + 1, 1, jetH - 2);

      // Spraying parabolic water droplets arcing symmetrically left & right
      for (let d = 0; d < 6; d++) {
        const u = (t * 1.65 + d * 0.166 + n * 0.27) % 1;
        const spread = (n === 1 ? 14 : 10) * u;
        const arcY = 540 - round((1 - (2 * u - 1) * (2 * u - 1)) * (jetH + 2));
        ctx.globalAlpha = (1 - u * 0.55) * 0.85;
        ctx.fillStyle = (d & 1) ? '#ffffff' : '#cdebfa';
        ctx.fillRect(nx - round(spread), arcY, 2, 2);
        ctx.fillRect(nx + round(spread) - 1, arcY, 2, 2);
      }

      // Animated foamy splash ring on basin water around each nozzle
      const ringPhase = (t * 1.4 + n * 0.35) % 1;
      const rx = 5 + round(ringPhase * (n === 1 ? 13 : 9));
      ctx.globalAlpha = (1 - ringPhase) * 0.55;
      ctx.fillStyle = '#e6f7ff';
      ctx.fillRect(nx - rx, 543, rx * 2, 1);
      ctx.fillRect(nx - rx + 2, 545, Math.max(2, rx * 2 - 4), 1);
    }
    ctx.globalAlpha = 1;
  }

  // E. Gentle drifting golden autumn plane-tree leaves in foreground
  function foregroundLeaves(ctx, t) {
    for (let i = 0; i < LEAF_COUNT; i++) {
      const baseX = leaves[i * 3];
      const baseY = leaves[i * 3 + 1];
      const spd = leaves[i * 3 + 2];
      const x = round((baseX - t * spd + 12800) % 1280);
      const y = baseY + round(Math.sin(t * 1.85 + i * 1.45) * 6);
      ctx.fillStyle = (i % 3 === 0) ? '#ffe08a' : (i % 2 === 0 ? '#e6b85c' : '#c97a42');
      ctx.fillRect(x, y, 3, 2);
      ctx.fillRect(x + 1, y - 1, 1, 1);
    }
  }

  world.renderBehindEntities = function (ctx, t) {
    const dialogue = global.PixelCity.DialogueSystem;
    const visit = dialogue.active && dialogue.landmark ? dialogue.landmark.id : '';
    montgolfiereBalloon(ctx, t);
    eiffelSparkleAndSearchlight(ctx, t);
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0,412); ctx.lineTo(540,412); ctx.lineTo(428,500);ctx.lineTo(0,500);
    ctx.moveTo(1280,412); ctx.lineTo(736,412);ctx.lineTo(850,500);ctx.lineTo(1280,500);
    ctx.clip(); champsElyseesTraffic(ctx, t); ctx.restore();
    champDeMarsFountain(ctx, t);

    if (visit === 'eiffel_tower' || visit === 'champs_boulevard') {
      for (let i = 0; i < 34; i++) {
        const h = 85 + (i * 47 + Math.floor(t*54)) % 325;
        const x = 640 + (i%2 ? 1 : -1) * round(outerHalfW(h) * 0.88);
        ctx.fillStyle = i%3 ? '#ffeb8c' : '#fff9ee';
        ctx.fillRect(x-3,h,7,1); ctx.fillRect(x,h-3,1,7);
      }
    }
    for (let i = 0; i < 12; i++) {
      const a = t*0.8+i;
      const x = round(164 + 106*Math.cos(a*0.43) + i*6);
      const y = round(470 + 42*Math.sin(a*0.74) - (visit==='cafe_de_flore'?116:65));
      const h=round(Math.sin(t*10+i)*3);
      ctx.fillStyle='#483444';ctx.fillRect(x-3,y,7,2);
      ctx.fillRect(x-5,y+h,3,1);ctx.fillRect(x+3,y+h,3,1);
    }

  };

  world.renderAboveEntities = function (ctx, t, cfg, math, custom) {
    if (custom) return;
    foregroundLeaves(ctx, t);
  };
})(window);
