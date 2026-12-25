/* Zero-GC Sydney live animations: 2 emerald-and-gold Sydney Manly Ferries gliding
   across the sweeping diagonal harbour with white foam wakes, Harbour Bridge double-decker
   commuter train, Luna Park rotating mini Ferris wheel, tacking sailboats, sparkling
   harbour sun glints, Sydney Tower Eye & Bridge arch beacons, and soaring seagulls. */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const world = PC.Worlds.sydney;
  const round = Math.round;

  function coastY(x) {
    const u = Math.max(0, Math.min(1, x / 1280));
    return round(414 + 152 * Math.pow(u, 1.28) + Math.sin(u * Math.PI * 3) * 2);
  }

  function isWaterGlintValid(x, y) {
    if (y < 224 || y > coastY(x) - 12) return false;
    // Exclude Luna Park & Milsons Point shoreline
    if (x < 122 && y < 276) return false;
    // Exclude Dawes Point headland
    if (x > 442 && x < 556 && y < 302) return false;
    // Exclude Bennelong Point Opera House peninsula
    if (x > 522 && x < 1020 && y < 428) return false;
    // Exclude right-side CBD & Circular Quay wharves
    if (x > 976) return false;
    return true;
  }

  // Pre-allocated typed arrays (Strict Zero-GC in animation loop)
  const GLINT_MAX = 150;
  const glints = new Int16Array(GLINT_MAX * 2);
  let glintCount = 0;
  for (let i = 0; i < 420 && glintCount < GLINT_MAX; i++) {
    const x = 18 + round(PC.MathUtils.hash2D(i, 43) * 1244);
    const y = 228 + round(PC.MathUtils.hash2D(i, 79) * 320);
    if (!isWaterGlintValid(x, y)) continue;
    glints[glintCount * 2] = x;
    glints[glintCount * 2 + 1] = y;
    glintCount++;
  }

  // Pre-allocated tacking sailboats: [baseX, baseY, ampX, ampY, speed, phase, scale10]
  const BOAT_COUNT = 5;
  const boats = new Float32Array([
    350, 316, 115, 18, 0.09, 0.4, 8,
    // Stay west of the southern ferry throughout the entire cycle.
    692, 450, 84, 10, 0.072, 2.4, 10,
    1200, 508, 52, 14, 0.075, 4.3, 10,
    206, 269, 53, 8, 0.065, 1.2, 6,
    240, 386, 120, 16, 0.085, 3.6, 9
  ]);

  // Pre-allocated soaring harbour seagulls: [baseX, baseY, speed, ampY, phase, wingSpeed]
  const GULL_COUNT = 7;
  const gulls = new Float32Array([
    140, 290, 26, 14, 0.0, 6.2,
    380, 215, 31, 11, 1.3, 5.8,
    620, 465, 24, 16, 2.6, 6.5,
    890, 355, 29, 12, 3.8, 5.6,
    1080, 490, 22, 13, 5.0, 6.1,
    270, 520, 27, 15, 0.9, 6.4,
    760, 160, 33, 10, 4.2, 5.9
  ]);

  // Pre-allocated drifting sunlit Botanic Garden petals: [baseX, baseY, speed]
  const PETAL_COUNT = 16;
  const petals = new Int16Array(PETAL_COUNT * 3);
  for (let i = 0; i < PETAL_COUNT; i++) {
    petals[i * 3] = round(PC.MathUtils.hash2D(i, 19) * 640);
    petals[i * 3 + 1] = 465 + round(PC.MathUtils.hash2D(i, 61) * 230);
    petals[i * 3 + 2] = 8 + round(PC.MathUtils.hash2D(i, 97) * 12);
  }

  // Sparkling afternoon sun-glints across open diagonal Sydney Harbour
  function harbourGlints(ctx, t) {
    ctx.fillStyle = '#fff5cc';
    for (let i = 0; i < glintCount; i++) {
      const x = glints[i * 2];
      const y = glints[i * 2 + 1];
      const phase = Math.sin(t * 2.5 + i * 0.87);
      if (phase < 0.38) continue;
      ctx.globalAlpha = phase * 0.78;
      ctx.fillRect(x + round(phase * 3), y, 4 + round(phase * 6), 1);
    }
    ctx.globalAlpha = 1;
  }

  // Luna Park rotating mini Ferris wheel gondolas & carnival twinkle bulbs
  function lunaParkWheel(ctx, t) {
    const wx = 84;
    const wy = 206;
    const wr = 24;
    const rot = t * 0.42;
    for (let i = 0; i < 8; i++) {
      const a = rot + (Math.PI * 2 * i) / 8;
      const gx = wx + round(Math.cos(a) * wr);
      const gy = wy + round(Math.sin(a) * wr);
      ctx.fillStyle = '#162333';
      ctx.fillRect(gx - 2, gy - 2, 5, 5);
      ctx.fillStyle = (i & 1) ? '#e05248' : '#f5c75d';
      ctx.fillRect(gx - 1, gy - 1, 3, 3);
    }
    const blink = (Math.floor(t * 3.5) & 1) === 0;
    ctx.fillStyle = blink ? '#ffe594' : '#ff8c7a';
    ctx.fillRect(10, 180, 2, 2);
    ctx.fillRect(76, 180, 2, 2);
    ctx.fillStyle = blink ? '#7be3d2' : '#ffe594';
    ctx.fillRect(wx - 1, wy - 1, 3, 3);
  }

  // Animated yellow-and-blue double-decker Sydney Trains crossing Harbour Bridge
  function bridgeCommuterTrain(ctx, t) {
    const deckY = 207;
    ctx.save();
    ctx.beginPath();
    ctx.rect(4, 195, 550, 26);
    ctx.clip();

    // Yellow-and-blue double-decker Sydney commuter train gliding west-to-east
    const trainLen = 136;
    const tx = -trainLen + round((t * 46) % (560 + trainLen + 50));
    for (let c = 0; c < 3; c++) {
      const cx = tx + c * 46;
      ctx.fillStyle = '#162333';
      ctx.fillRect(cx, deckY - 7, 44, 11);
      // Sunlit silver-blue upper double-deck body
      ctx.fillStyle = '#2d68a6';
      ctx.fillRect(cx + 1, deckY - 6, 42, 6);
      // Iconic NSW golden-yellow lower commuter stripe
      ctx.fillStyle = '#f5c75d';
      ctx.fillRect(cx + 1, deckY, 42, 3);
      // Double-deck passenger windows
      ctx.fillStyle = '#fff0b3';
      for (let w = 0; w < 5; w++) {
        ctx.fillRect(cx + 4 + w * 8, deckY - 5, 5, 2);
        ctx.fillRect(cx + 4 + w * 8, deckY - 2, 5, 2);
      }
    }

    // Opposite-lane harbour bridge cars along the Cahill Expressway
    for (let i = 0; i < 4; i++) {
      const carX = 556 - round((t * 34 + i * 140) % 568);
      ctx.fillStyle = (i & 1) ? '#d43f35' : '#fff7e0';
      ctx.fillRect(carX, deckY + 4, 8, 3);
      ctx.fillStyle = '#ffe594';
      ctx.fillRect(carX - 2, deckY + 5, 2, 1);
    }

    // Cleanly occlude bridge traffic behind the twin Moruya granite pylons
    for (let i = 0; i < 2; i++) {
      const px = (i === 0) ? 96 : 462;
      ctx.fillStyle = '#162333';
      ctx.fillRect(px, 195, 33, 26);
      ctx.fillStyle = '#c9b89d';
      ctx.fillRect(px + 1, 195, 31, 26);
      ctx.fillStyle = '#736759';
      ctx.fillRect(px + 30, 195, 2, 26);
    }
    ctx.restore();
  }

  // Iconic emerald-and-gold Sydney Manly Ferry with trailing diagonal white foam wake
  function drawSydneyFerry(ctx, x, y, dxSign, dySign, speedAmp, t) {
    // Trailing diagonal white harbour foam wake
    ctx.fillStyle = '#e8f9ff';
    for (let i = 0; i < 24; i++) {
      const dist = 34 + i * 3;
      const wx = x - dxSign * dist;
      const wy = y + 4 - round(dySign * i * 0.55) + round(Math.sin(i * 1.9 + t * 6.0) * 2);
      ctx.globalAlpha = speedAmp * (0.70 - i * 0.026);
      ctx.fillRect(wx, wy, 6, 1);
      if (i < 12) ctx.fillRect(wx - dxSign * 2, wy + 2, 4, 1);
    }
    ctx.globalAlpha = 1;

    // Dark outline & iconic emerald-green lower hull
    ctx.fillStyle = '#162333';
    ctx.fillRect(x - 36, y - 6, 72, 12);
    ctx.fillStyle = '#1e7a48';
    ctx.fillRect(x - 34, y, 68, 5);
    // Warm cream main passenger deck
    ctx.fillStyle = '#f6f0e4';
    ctx.fillRect(x - 33, y - 5, 66, 5);
    // Upper wheelhouse & golden-yellow Sydney Ferry roofline
    ctx.fillStyle = '#162333';
    ctx.fillRect(x - 23, y - 14, 46, 9);
    ctx.fillStyle = '#f5c75d';
    ctx.fillRect(x - 22, y - 13, 44, 3);
    ctx.fillStyle = '#247a4b';
    ctx.fillRect(x - 22, y - 10, 44, 4);
    // Sunlit passenger cabin windows
    ctx.fillStyle = '#ffe9a8';
    for (let wx = -19; wx <= 15; wx += 7) {
      ctx.fillRect(x + wx, y - 9, 4, 3);
      ctx.fillRect(x + wx - 4, y - 4, 5, 3);
    }
    // Classic green-and-gold Manly ferry funnel
    ctx.fillStyle = '#f5c75d';
    ctx.fillRect(x - 4, y - 18, 8, 5);
    ctx.fillStyle = '#1e7a48';
    ctx.fillRect(x - 4, y - 18, 8, 2);

    // Shimmering harbour reflection beneath hull
    for (let j = 0; j < 5; j++) {
      ctx.globalAlpha = 0.34 - j * 0.055;
      ctx.fillStyle = (j & 1) ? '#f5c75d' : '#1e7a48';
      ctx.fillRect(x - 30 + round(Math.sin(j + t * 4.2) * 4), y + 7 + j * 2, 60 - j * 5, 1);
    }
    ctx.globalAlpha = 1;
  }

  function sydneyManlyFerries(ctx, t) {
    // Ferry 1: Gliding diagonally across the upper-center open harbour past Harbour Bridge & Dawes Point
    const a1 = t * 0.085 + 0.4;
    const cos1 = Math.cos(a1);
    const sin1 = Math.sin(a1);
    const x1 = 352 + round(148 * cos1);
    const y1 = 342 + round(30 * cos1 + 1.2 * Math.sin(t * 2.1));
    const dir1 = sin1 < 0 ? 1 : -1;
    drawSydneyFerry(ctx, x1, y1, dir1, dir1 * 0.2, Math.abs(sin1), t);

    // Ferry 2: Gliding diagonally across the sweeping lower-right bay between Circular Quay & Bennelong Point
    const a2 = t * 0.072 + 2.4;
    const cos2 = Math.cos(a2);
    const sin2 = Math.sin(a2);
    const x2 = 762 + round(92 * cos2);
    const y2 = 440 + round(16 * cos2 + 1.1 * Math.sin(t * 2.3 + 1.4));
    const dir2 = sin2 < 0 ? 1 : -1;
    drawSydneyFerry(ctx, x2, y2, dir2, dir2 * 0.16, Math.abs(sin2), t);
  }

  // Tacking white Sydney Harbour sailboats & yachts
  function tackingSailboats(ctx, t) {
    for (let i = 0; i < BOAT_COUNT; i++) {
      const idx = i * 7;
      const bx = boats[idx];
      const by = boats[idx + 1];
      const ax = boats[idx + 2];
      const ay = boats[idx + 3];
      const spd = boats[idx + 4];
      const ph = boats[idx + 5];
      const sc = boats[idx + 6] * 0.1;

      const ang = t * spd + ph;
      const x = round(bx + Math.cos(ang) * ax);
      const y = round(by + Math.sin(ang * 2) * ay * 0.45 + Math.cos(ang) * ay * 0.35);
      const dir = Math.sin(ang) < 0 ? 1 : -1;

      // Tiny white wake behind yacht
      ctx.fillStyle = '#def7ff';
      ctx.globalAlpha = 0.55;
      ctx.fillRect(x - dir * round(10 * sc), y + 2, round(10 * sc), 1);
      ctx.globalAlpha = 1;

      // Crisp yacht hull
      const hw = Math.max(8, round(16 * sc));
      const hh = Math.max(2, round(3 * sc));
      ctx.fillStyle = '#162333';
      ctx.fillRect(x - (hw >> 1) - 1, y - 1, hw + 2, hh + 2);
      ctx.fillStyle = (i % 2 === 0) ? '#ffffff' : '#f4ecdc';
      ctx.fillRect(x - (hw >> 1), y, hw, hh);
      ctx.fillStyle = (i === 1) ? '#c4583c' : '#1f64a8';
      ctx.fillRect(x - (hw >> 1) + 1, y + hh - 1, hw - 2, 1);

      // Mast & billowing triangular mainsail + jib
      const mastH = Math.max(9, round(18 * sc));
      ctx.fillStyle = '#233b56';
      ctx.fillRect(x, y - mastH, 1, mastH);
      for (let row = 0; row < mastH - 2; row++) {
        const wMain = Math.max(1, round((row / (mastH - 2)) * 9 * sc));
        const wJib = Math.max(1, round((row / (mastH - 2)) * 4 * sc));
        const sy = y - mastH + 1 + row;
        ctx.fillStyle = '#fffcf5';
        if (dir > 0) {
          ctx.fillRect(x - wMain, sy, wMain, 1);
          ctx.fillStyle = '#e8f1f7';
          ctx.fillRect(x + 1, sy + 2, wJib, 1);
        } else {
          ctx.fillRect(x + 1, sy, wMain, 1);
          ctx.fillStyle = '#e8f1f7';
          ctx.fillRect(x - wJib, sy + 2, wJib, 1);
        }
      }
    }
  }

  // Sydney Tower Eye golden glint, Bridge arch beacon & Opera House sail shimmer
  function skylineBeaconsAndShimmer(ctx, t) {
    // Warm golden-afternoon shimmer gliding across Opera House sails
    const sailPulse = 0.5 + 0.5 * Math.sin(t * 1.45);
    ctx.globalAlpha = 0.14 + sailPulse * 0.16;
    ctx.fillStyle = '#ffe89c';
    ctx.fillRect(652, 258, 3, 2);
    ctx.fillRect(679, 227, 2, 3);
    ctx.fillRect(786, 273, 2, 2);
    ctx.globalAlpha = 1;

    // Rotating golden-white sun glint on Sydney Tower Eye turret (1086, 106)
    const glint = 0.5 + 0.5 * Math.sin(t * 2.6);
    if (glint > 0.35) {
      ctx.globalAlpha = glint * 0.88;
      ctx.fillStyle = '#fff9de';
      const arm = 5 + round(glint * 7);
      ctx.fillRect(1086 - arm, 106, arm * 2 + 1, 2);
      ctx.fillRect(1085, 106 - arm, 2, arm * 2 + 1);
      ctx.globalAlpha = 1;
    }

    // Subtle pulsing aviation beacons on Sydney Tower spire & Harbour Bridge arch crown
    const pulse = 0.5 + 0.5 * Math.sin(t * 3.1);
    if (pulse > 0.45) {
      ctx.globalAlpha = pulse * 0.78;
      ctx.fillStyle = '#ff6b57';
      ctx.fillRect(1084, 36, 4, 4);
      ctx.fillRect(289, 54, 4, 4);
      ctx.fillStyle = '#fff5d6';
      ctx.fillRect(1085, 37, 2, 2);
      ctx.fillRect(290, 55, 2, 2);
      ctx.globalAlpha = 1;
    }
  }

  // Soaring harbour seagulls gliding across the foreground headland & open bay
  function soaringSeagulls(ctx, t) {
    for (let i = 0; i < GULL_COUNT; i++) {
      const idx = i * 6;
      const bx = gulls[idx];
      const by = gulls[idx + 1];
      const spd = gulls[idx + 2];
      const ampY = gulls[idx + 3];
      const ph = gulls[idx + 4];
      const wSpd = gulls[idx + 5];

      const x = round((bx + t * spd) % 1340) - 30;
      const y = round(by + Math.sin(t * 0.9 + ph) * ampY);
      const flap = Math.sin(t * wSpd + ph);
      const wingUp = flap > 0.15 ? -2 : (flap < -0.25 ? 2 : 0);

      // Crisp pixel white gull with slate wingtips
      ctx.fillStyle = '#233b56';
      ctx.fillRect(x - 5, y + wingUp, 2, 1);
      ctx.fillRect(x + 4, y + wingUp, 2, 1);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(x - 3, y + (wingUp >> 1), 3, 2);
      ctx.fillRect(x + 1, y + (wingUp >> 1), 3, 2);
      ctx.fillRect(x - 1, y, 3, 2);
      ctx.fillStyle = '#f5c75d';
      ctx.fillRect(x + 2, y + 1, 1, 1);
    }
  }

  // Gentle sunlit Botanic Garden eucalyptus & waratah petals drifting on harbour breeze
  function driftingPetals(ctx, t) {
    for (let i = 0; i < PETAL_COUNT; i++) {
      const baseX = petals[i * 3];
      const baseY = petals[i * 3 + 1];
      const spd = petals[i * 3 + 2];
      const x = round((baseX + t * spd) % 720);
      const y = baseY + round(Math.sin(t * 1.8 + i * 1.2) * 5);
      ctx.fillStyle = (i % 3 === 0) ? '#f07c4a' : ((i & 1) ? '#ffe594' : '#a8d48c');
      ctx.fillRect(x, y, 2, 2);
    }
  }


  world.renderBehindEntities = function (ctx, t) {
    harbourGlints(ctx, t);
    lunaParkWheel(ctx, t);
    skylineBeaconsAndShimmer(ctx, t);
    bridgeCommuterTrain(ctx, t);
    tackingSailboats(ctx, t);
    sydneyManlyFerries(ctx, t);
    const d=PC.DialogueSystem;
    if(d.active && (d.landmark.id==='steps'||d.landmark.id==='opera_house')){
      for(let i=0;i<29;i++){
        const y=round(353-5*Math.sin(t*4-i*.35));
        ctx.fillStyle='#ffb64e';ctx.fillRect(572+10*i,y,4,5);
        ctx.fillStyle='#fff7d0';ctx.fillRect(573+10*i,y+1,2,3);
      }
    }
  };

  world.renderAboveEntities = function (ctx, t, cfg, math, custom) {
    if (custom) return;
    driftingPetals(ctx, t);
    soaringSeagulls(ctx, t);
  };
})(window);
