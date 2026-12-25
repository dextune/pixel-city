/* Zero-GC Kyoto live animations: flickering paper chochin lantern halos along
   the Ninenzaka stairs & Fushimi Inari torii path, swimming orange/white koi &
   water glints in the left Zen garden pond, Kinkaku-ji & Yasaka Pagoda spire
   twilight sparkles, misty mountain fireflies, rising steam wisps above the
   ramen yatai & matcha stall, and cascading diagonal sakura petals. */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const world = PC.Worlds.kyoto;
  const hash = PC.MathUtils.hash2D;
  const round = Math.round;

  // 1) Pre-allocated paper chochin & shrine lantern glow coordinates [x, y, radius, kind]
  // kind: 0 = Ninenzaka chochin, 1 = Fushimi Inari shrine/torii lamp, 2 = machiya eaves lantern
  const LANTERN_DATA = new Int16Array([
    // 10 Ninenzaka stair lanterns lining both sides of the pagoda climb
    549, 372, 11, 0,  715, 372, 11, 0,
    543, 397, 12, 0,  721, 397, 12, 0,
    537, 422, 13, 0,  727, 422, 13, 0,
    530, 446, 14, 0,  734, 446, 14, 0,
    524, 471, 15, 0,  740, 471, 15, 0,
    // 8 Fushimi Inari shrine lamps & Senbon Torii warm path lanterns
    1040, 297, 10, 1, 1206, 371, 12, 1,
    1072, 415, 13, 1,  916, 447, 14, 1,
    1138, 240, 9,  1, 1078, 268, 10, 1,
    1146, 334, 11, 1,  998, 428, 12, 1,
    // 8 Gion & Higashiyama machiya eaves lanterns
    21, 502, 13, 2,   123, 503, 13, 2,
    343, 458, 11, 2,  461, 412, 11, 2,
    806, 422, 11, 2,  979, 490, 13, 2,
    1157, 482, 13, 2, 1204, 496, 13, 2
  ]);
  const LANTERN_COUNT = LANTERN_DATA.length / 4;

  // 2) Pre-allocated Zen garden koi fish orbits [cx, cy, rx, ry, speed, phase, colorType]
  // colorType: 0 = vermilion-orange, 1 = calico white/red, 2 = golden yamabuki
  const KOI_COUNT = 5;
  const koiCx = new Float32Array([184, 248, 214, 174, 256]);
  const koiCy = new Float32Array([540, 542, 550, 549, 536]);
  const koiRx = new Float32Array([22, 21, 32, 16, 18]);
  const koiRy = new Float32Array([9, 8, 6, 7, 7]);
  const koiSpd = new Float32Array([0.52, -0.46, 0.38, -0.58, 0.44]);
  const koiPhase = new Float32Array([0.4, 2.1, 3.8, 1.2, 5.0]);
  const koiType = new Uint8Array([0, 1, 2, 1, 0]);

  // Pre-allocated Zen pond water glints [x, y]
  const POND_GLINT_COUNT = 18;
  const pondGlints = new Int16Array(POND_GLINT_COUNT * 2);
  for (let i = 0; i < POND_GLINT_COUNT; i++) {
    pondGlints[i * 2] = 158 + round(hash(i, 43) * 114);
    pondGlints[i * 2 + 1] = 526 + round(hash(i, 79) * 32);
  }

  // 3) Pre-allocated misty mountain fireflies [baseX, baseY, ampX, ampY, speed, phase]
  const FIREFLY_COUNT = 22;
  const fireflyX = new Float32Array(FIREFLY_COUNT);
  const fireflyY = new Float32Array(FIREFLY_COUNT);
  const fireflySpd = new Float32Array(FIREFLY_COUNT);
  const fireflyPhase = new Float32Array(FIREFLY_COUNT);
  for (let i = 0; i < FIREFLY_COUNT; i++) {
    const zone = i % 4;
    if (zone === 0) {
      // Arashiyama emerald bamboo grove
      fireflyX[i] = 14 + hash(i, 11) * 98;
      fireflyY[i] = 228 + hash(i, 23) * 235;
    } else if (zone === 1) {
      // Kiyomizu-dera crimson maple cliff
      fireflyX[i] = 132 + hash(i, 13) * 228;
      fireflyY[i] = 258 + hash(i, 29) * 116;
    } else if (zone === 2) {
      // Lower-left Zen koi bamboo garden
      fireflyX[i] = 152 + hash(i, 17) * 158;
      fireflyY[i] = 492 + hash(i, 31) * 58;
    } else {
      // Mount Inari forested cedar slope
      fireflyX[i] = 812 + hash(i, 19) * 448;
      fireflyY[i] = 196 + hash(i, 37) * 242;
    }
    fireflySpd[i] = 0.75 + hash(i, 53) * 0.95;
    fireflyPhase[i] = hash(i, 71) * 6.283;
  }

  // 4) Pre-allocated rising steam wisps above ramen yatai (x=1040, y=616) & matcha stall (x=180, y=622)
  const STEAM_COUNT = 14;
  const steamBaseX = new Int16Array([
    1014, 1024, 1038, 1048, 1020, 1042, 1032, 1054,
    148, 156, 166, 152, 162, 174
  ]);
  const steamBaseY = new Int16Array([
    576, 578, 576, 578, 572, 572, 568, 574,
    582, 584, 582, 578, 580, 582
  ]);
  const steamPhase = new Float32Array(STEAM_COUNT);
  for (let i = 0; i < STEAM_COUNT; i++) {
    steamPhase[i] = hash(i, 83) * 10;
  }

  // 5) Pre-allocated cascading sakura petals sweeping diagonally across the entire lane
  const PETAL_COUNT = 42;
  const petalX = new Float32Array(PETAL_COUNT);
  const petalY = new Float32Array(PETAL_COUNT);
  const petalSpdX = new Float32Array(PETAL_COUNT);
  const petalSpdY = new Float32Array(PETAL_COUNT);
  const petalPhase = new Float32Array(PETAL_COUNT);
  for (let i = 0; i < PETAL_COUNT; i++) {
    petalX[i] = hash(i, 19) * 1280;
    petalY[i] = hash(i, 61) * 720;
    petalSpdX[i] = 18 + hash(i, 97) * 18;
    petalSpdY[i] = 12 + hash(i, 41) * 12;
    petalPhase[i] = hash(i, 89) * 6.283;
  }

  // Warm flickering paper chochin & shrine lantern glow halos
  function lanternGlows(ctx, t) {
    for (let i = 0; i < LANTERN_COUNT; i++) {
      const idx = i * 4;
      const x = LANTERN_DATA[idx];
      const y = LANTERN_DATA[idx + 1];
      const r = LANTERN_DATA[idx + 2];
      const kind = LANTERN_DATA[idx + 3];
      const flicker = 0.76 + 0.24 * Math.sin(t * (2.6 + (i % 5) * 0.35) + i * 1.37);
      const outer = round(r * (0.9 + 0.14 * flicker));
      const inner = round(r * 0.48);

      // Soft warm outer paper-lantern aura (no gradients, no shadowBlur)
      ctx.globalAlpha = 0.14 * flicker;
      ctx.fillStyle = (kind === 1) ? '#ff8f5c' : '#ffb866';
      ctx.fillRect(x - outer, y - outer, outer * 2, outer * 2);

      // Mid golden halo
      ctx.globalAlpha = 0.24 * flicker;
      ctx.fillStyle = '#ffd87d';
      ctx.fillRect(x - inner, y - inner, inner * 2, inner * 2);

      // Crisp warm center highlight
      ctx.globalAlpha = 0.55 * flicker;
      ctx.fillStyle = '#fff9e6';
      ctx.fillRect(x - 1, y - 1, 3, 3);
    }
    ctx.globalAlpha = 1;
  }

  // Swimming orange/white koi & gentle water glints in the lower-left Zen garden pond
  function zenKoiPond(ctx, t) {
    // Gentle pond water shimmer glints & mountain spring splash sparkles
    for (let i = 0; i < POND_GLINT_COUNT; i++) {
      const gx = pondGlints[i * 2];
      const gy = pondGlints[i * 2 + 1];
      // Skip pixels hidden underneath the arched vermilion drum bridge
      if (gx > 188 && gx < 252 && gy > 524 && gy < 546) continue;
      const phase = Math.sin(t * 2.4 + i * 1.15);
      if (phase < 0.35) continue;
      ctx.globalAlpha = phase * 0.58;
      ctx.fillStyle = (i % 3 === 0) ? '#ffd87d' : '#b8e0f0';
      ctx.fillRect(gx, gy, 3 + round(phase * 3), 1);
    }
    // Spring rill cascade sparkle at mossy boulders (x=292..300, y=502..507)
    const splash = 0.5 + 0.5 * Math.sin(t * 6.2);
    ctx.globalAlpha = 0.45 + splash * 0.45;
    ctx.fillStyle = '#e6f7ff';
    ctx.fillRect(293 + round(splash * 3), 503, 3, 1);
    ctx.fillRect(274 - round(splash * 2), 512, 3, 1);
    ctx.globalAlpha = 1;

    // 5 swimming orange, calico & gold koi gliding inside the crescent Zen pond
    for (let i = 0; i < KOI_COUNT; i++) {
      const a = t * koiSpd[i] + koiPhase[i];
      const x = round(koiCx[i] + Math.cos(a) * koiRx[i]);
      const y = round(koiCy[i] + Math.sin(a) * koiRy[i]);
      // Naturally tuck koi underneath the arched drum bridge when passing beneath it
      if (x > 190 && x < 250 && y > 524 && y < 546) continue;

      const vx = -Math.sin(a) * koiSpd[i];
      const dir = vx >= 0 ? 1 : -1;
      const wag = Math.sin(t * 8.5 + i * 2.1) > 0 ? 1 : -1;
      const type = koiType[i];

      // Subtle dark underwater shadow beneath each koi
      ctx.globalAlpha = 0.35;
      ctx.fillStyle = '#101d2e';
      ctx.fillRect(x - 2, y + 2, 6, 2);
      ctx.globalAlpha = 1;

      // Koi body & tail fin
      if (type === 0) {
        ctx.fillStyle = '#e85a35';
        ctx.fillRect(x - 2, y, 5, 2);
        ctx.fillStyle = '#ff9d6e';
        ctx.fillRect(x + (dir > 0 ? 1 : -2), y, 2, 1);
        ctx.fillStyle = '#ffd87d';
        ctx.fillRect(x - dir * 3, y + (wag > 0 ? 0 : 1), 2, 1);
      } else if (type === 1) {
        ctx.fillStyle = '#fff5e6';
        ctx.fillRect(x - 2, y, 5, 2);
        ctx.fillStyle = '#d94538';
        ctx.fillRect(x, y, 2, 2);
        ctx.fillStyle = '#f2d9c2';
        ctx.fillRect(x - dir * 3, y + (wag > 0 ? 0 : 1), 2, 1);
      } else {
        ctx.fillStyle = '#ffd87d';
        ctx.fillRect(x - 2, y, 5, 2);
        ctx.fillStyle = '#fff9e6';
        ctx.fillRect(x + (dir > 0 ? 1 : -2), y, 2, 1);
        ctx.fillStyle = '#e8a848';
        ctx.fillRect(x - dir * 3, y + (wag > 0 ? 0 : 1), 2, 1);
      }
    }
  }

  // Twilight star sparkles on Kinkaku-ji golden phoenix & Yasaka Pagoda bronze spire
  function templeSparkles(ctx, t) {
    // Kinkaku-ji phoenix finial at (204, 142)
    const g1 = 0.5 + 0.5 * Math.sin(t * 2.3 + 0.4);
    if (g1 > 0.35) {
      ctx.globalAlpha = g1 * 0.88;
      ctx.fillStyle = '#fff5d6';
      const arm1 = 2 + round(g1 * 5);
      ctx.fillRect(204 - arm1, 142, arm1 * 2 + 1, 1);
      ctx.fillRect(204, 142 - arm1, 1, arm1 * 2 + 1);
      ctx.fillStyle = '#ffd87d';
      ctx.fillRect(203, 141, 3, 3);
    }

    // Yasaka Pagoda soaring sorin finial tip at (632, 52)
    const g2 = 0.5 + 0.5 * Math.sin(t * 1.9 + 2.1);
    if (g2 > 0.35) {
      ctx.globalAlpha = g2 * 0.90;
      ctx.fillStyle = '#fff9e6';
      const arm2 = 3 + round(g2 * 6);
      ctx.fillRect(632 - arm2, 52, arm2 * 2 + 1, 1);
      ctx.fillRect(632, 52 - arm2, 1, arm2 * 2 + 1);
      ctx.fillStyle = '#ffd87d';
      ctx.fillRect(631, 51, 3, 3);
    }
    ctx.globalAlpha = 1;
  }

  // Drifting misty mountain fireflies across bamboo grove, maple cliff & Mt. Inari
  function mountainFireflies(ctx, t) {
    for (let i = 0; i < FIREFLY_COUNT; i++) {
      const spd = fireflySpd[i];
      const ph = fireflyPhase[i];
      const pulse = 0.5 + 0.5 * Math.sin(t * (2.2 + spd) + ph * 1.7);
      if (pulse < 0.25) continue;

      const x = round(fireflyX[i] + Math.sin(t * spd + ph) * 14);
      const y = round(fireflyY[i] + Math.cos(t * spd * 0.8 + ph) * 8);

      // Soft warm outer glow
      ctx.globalAlpha = pulse * 0.28;
      ctx.fillStyle = '#d4f584';
      ctx.fillRect(x - 2, y - 2, 5, 5);
      // Bright luminous firefly core
      ctx.globalAlpha = pulse * 0.92;
      ctx.fillStyle = (i % 3 === 0) ? '#ffd87d' : '#f2ffba';
      ctx.fillRect(x, y, 2, 2);
    }
    ctx.globalAlpha = 1;
  }

  // Rising warm steam wisps drifting above the ramen yatai & matcha stall
  function stallSteamWisps(ctx, t) {
    for (let i = 0; i < STEAM_COUNT; i++) {
      const cycle = ((t * 0.42 + steamPhase[i]) % 1);
      const rise = round(cycle * 34);
      const sway = round(Math.sin(t * 2.4 + steamPhase[i] * 2.1 + cycle * 4.5) * 4);
      const x = steamBaseX[i] + sway;
      const y = steamBaseY[i] - rise;
      const fade = cycle < 0.25 ? (cycle * 4) : (1 - (cycle - 0.25) / 0.75);
      const alpha = fade * 0.46;
      if (alpha <= 0.03) continue;

      ctx.globalAlpha = alpha;
      ctx.fillStyle = '#fff5e6';
      const w = cycle > 0.5 ? 4 : 3;
      ctx.fillRect(x, y, w, 2);
      ctx.fillRect(x + 1, y - 2, 2, 2);
    }
    ctx.globalAlpha = 1;
  }

  // Cascading sakura petals sweeping diagonally down-left across the entire lane
  function cascadingSakuraPetals(ctx, t) {
    for (let i = 0; i < PETAL_COUNT; i++) {
      const ph = petalPhase[i];
      let x = (petalX[i] - t * petalSpdX[i]) % 1280;
      if (x < 0) x += 1280;
      let y = (petalY[i] + t * petalSpdY[i] + Math.sin(t * 2.2 + ph) * 8) % 720;
      if (y < 0) y += 720;

      const rx = round(x);
      const ry = round(y);
      const flip = Math.sin(t * 4.4 + ph) > 0;
      ctx.fillStyle = (i % 4 === 0) ? '#ffe3ec' : ((i % 4 === 1) ? '#f2b8c6' : '#f7cbd6');
      ctx.fillRect(rx, ry, flip ? 3 : 2, flip ? 2 : 3);
      if (i % 3 === 0) {
        ctx.fillStyle = '#fff5f8';
        ctx.fillRect(rx, ry, 1, 1);
      }
    }
  }

  function shrineRitual(ctx,t) {
    const d=PC.DialogueSystem, id=d.active&&d.landmark.id;
    if(id==='bell'||id==='yasaka_pagoda') {
      const dx=round(Math.sin(t*5)*4);
      ctx.fillStyle='#35252e';ctx.fillRect(697+dx,357,15,5);
      ctx.fillStyle='#c27e5b';ctx.fillRect(698+dx,358,13,2);
      for(let i=0;i<11;i++){
        const x=round(626+i*12+Math.sin(t+i)*12), y=round(246-(i*13+t*26)%129);
        ctx.fillStyle='#2c1832';
        ctx.fillRect(x,y,5,2);
        ctx.fillRect(x-2,y+round(Math.sin(t*10+i)*2),3,1);
        ctx.fillRect(x+4,y+round(Math.sin(t*10+i)*2),3,1);
      }
    }
    if(id==='votive'||id==='senbon_torii'){
      for(let i=0;i<16;i++){
        const y=round(474-(i*17+t*22)%240);
        const x=round(902+(474-y)*1.19+8*Math.sin(i+t));
        ctx.fillStyle='#f78543';
        ctx.fillRect(x,y,6,8); ctx.fillStyle='#ffec96';
        ctx.fillRect(x+1,y+2,4,4);
      }
    }
  }
  world.renderBehindEntities = function (ctx, t) {
    lanternGlows(ctx, t);
    zenKoiPond(ctx, t);
    templeSparkles(ctx, t);
    mountainFireflies(ctx, t);
    shrineRitual(ctx,t);
  };

  world.renderAboveEntities = function (ctx, t, cfg, math, custom) {
    if (custom) return;
    stallSteamWisps(ctx, t);
    cascadingSakuraPetals(ctx, t);
  };
})(window);
