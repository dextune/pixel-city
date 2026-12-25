/* Zero-GC Istanbul live animations:
   - Nostalgic crimson Istiklal Caddesi Tram gliding smoothly back and forth
     along the cobblestone tracks with brass headlight & overhead pantograph spark
   - White-and-yellow Sehir Hatlari vapur ferries & golden sunset glints in the
     upper-right diagonal Golden Horn
   - Pulsing Ottoman mosaic glass lanterns (Grand Bazaar archway & Carpet Pavilion)
   - Hagia Sophia, Blue Mosque (with mahya strand) & Galata Tower sunset glints
   - Soaring Istanbul seagulls & warm floating spice/lantern motes */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const world = PC.Worlds.istanbul;
  const round = Math.round;

  // Match backdrop.js diagonal Golden Horn water boundaries (upper-right wedge ONLY)
  function waterTopY(x) {
    if (x <= 860) return round(326 - (x - 445) * 0.053);
    return round(304 - (x - 860) * 0.033);
  }

  function waterBotY(x) {
    if (x <= 560) return round(326 + (x - 445) * 0.47);
    if (x <= 760) return round(380 + (x - 560) * 0.16);
    if (x <= 1020) return round(412 + (x - 760) * 0.054);
    return round(426 + (x - 1020) * 0.031);
  }

  // Distance check to skip glints directly over the diagonal Galata Bridge (568,394)->(862,305)
  function nearGalataBridge(x, y) {
    if (x < 556 || x > 872) return false;
    const t = (x - 568) / 294;
    const by = 394 - t * 89;
    return y > by - 10 && y < by + 20;
  }

  // Pre-allocated typed arrays (Strict Zero-GC in animation loop)
  const GLINT_COUNT = 84;
  const glints = new Int16Array(GLINT_COUNT * 2);
  let gIdx = 0;
  for (let i = 0; i < 420 && gIdx < GLINT_COUNT; i++) {
    const gx = 496 + round(PC.MathUtils.hash2D(i, 43) * 768);
    const ty = waterTopY(gx) + 6;
    const by = waterBotY(gx) - 8;
    if (by <= ty + 8) continue;
    const gy = ty + round(PC.MathUtils.hash2D(i, 79) * (by - ty));
    if (nearGalataBridge(gx, gy)) continue;
    glints[gIdx * 2] = gx;
    glints[gIdx * 2 + 1] = gy;
    gIdx++;
  }
  const ACTIVE_GLINTS = gIdx;

  // Sunset glint coordinates for Galata Tower, Hagia Sophia (4 minarets + dome) & Blue Mosque (6 minarets + dome)
  const MINARET_GLINTS = new Int16Array([
    97, 42,     // Galata Tower golden spire finial
    548, 152,   // Hagia Sophia minarets & dome
    594, 148,
    675, 142,
    756, 148,
    802, 150,
    882, 138,   // Blue Mosque 6 minarets & central dome
    926, 125,
    974, 125,
    1048, 140,
    1122, 125,
    1170, 125,
    1214, 138
  ]);
  const MINARET_GLINT_COUNT = MINARET_GLINTS.length >> 1;

  // Pulsing Ottoman mosaic glass lanterns (Grand Bazaar archway + side niches)
  const LANTERN_COORDS = new Int16Array([
    1092, 522,
    1106, 514,
    1121, 508,
    1136, 504,
    1151, 508,
    1166, 514,
    1180, 522,
    1034, 540,
    1238, 540
  ]);
  const LANTERN_COLORS = [
    '#ffd77a', '#52c7bd', '#ff756b', '#ffe082',
    '#d58cf5', '#52c7bd', '#f5a94c', '#ffd77a', '#ffd77a'
  ];
  const LANTERN_COUNT = LANTERN_COLORS.length;

  // Soaring Bosphorus / Galata seagulls
  const GULL_COUNT = 7;
  const gulls = new Int16Array(GULL_COUNT * 3);
  for (let i = 0; i < GULL_COUNT; i++) {
    gulls[i * 3] = 110 + i * 178;
    gulls[i * 3 + 1] = 68 + (i % 3) * 28;
    gulls[i * 3 + 2] = 15 + (i % 3) * 5;
  }

  // Warm floating spice & lantern motes over the evening cobblestone plaza
  const MOTE_COUNT = 22;
  const motes = new Int16Array(MOTE_COUNT * 3);
  for (let i = 0; i < MOTE_COUNT; i++) {
    motes[i * 3] = round(PC.MathUtils.hash2D(i, 19) * 1280);
    motes[i * 3 + 1] = 524 + round(PC.MathUtils.hash2D(i, 61) * 172);
    motes[i * 3 + 2] = 8 + round(PC.MathUtils.hash2D(i, 97) * 11);
  }

  // 1. Shimmering apricot-gold sunset glints strictly inside the upper-right Golden Horn
  function goldenHornGlints(ctx, t) {
    ctx.fillStyle = '#ffe599';
    for (let i = 0; i < ACTIVE_GLINTS; i++) {
      const phase = Math.sin(t * 2.5 + i * 0.92);
      if (phase < 0.36) continue;
      const x = glints[i * 2];
      const y = glints[i * 2 + 1];
      ctx.globalAlpha = phase * 0.72;
      ctx.fillRect(x + round(phase * 3), y, 4 + round(phase * 6), 1);
    }
    ctx.globalAlpha = 1;
  }

  // 2. White-and-yellow Sehir Hatlari vapur ferries gliding across the upper-right Golden Horn
  function goldenHornVapur(ctx, t) {
    // Primary Sehir Hatlari vapur cruising in the open eastern Golden Horn (x=870..1210, y=362)
    const a = t * 0.11 + 0.6;
    const x = 1042 + round(152 * Math.cos(a));
    const y = 362 + round(1.2 * Math.sin(t * 2.2));
    const dir = Math.sin(a) > 0 ? 1 : -1;

    // Trailing white foam wake
    ctx.fillStyle = '#e8f5f5';
    for (let i = 0; i < 18; i++) {
      const dist = 30 + i * 3;
      ctx.globalAlpha = Math.abs(Math.sin(a)) * (0.58 - i * 0.028);
      ctx.fillRect(x + dir * dist, y + 4 + round(Math.sin(i * 1.9 + t * 5.6) * 1.5), 5, 1);
    }
    ctx.globalAlpha = 1;

    // Rising Zero-GC smoke puffs from iconic yellow funnel
    for (let p = 0; p < 4; p++) {
      const age = (t * 1.3 + p * 0.55) % 2.2;
      const sx = x + dir * round(age * 12) - 2;
      const sy = y - 20 - round(age * 9);
      const sz = 3 + round(age * 2);
      ctx.globalAlpha = Math.max(0, 0.34 - age * 0.14);
      ctx.fillStyle = '#f2e2c4';
      ctx.fillRect(sx, sy, sz, sz - 1);
    }
    ctx.globalAlpha = 1;

    // Dark blue lower hull, crimson waterline & white upper hull
    ctx.fillStyle = '#1e1924';
    ctx.fillRect(x - 36, y - 4, 72, 10);
    ctx.fillStyle = '#f5f0e4';
    ctx.fillRect(x - 34, y - 3, 68, 5);
    ctx.fillStyle = '#1d3c54';
    ctx.fillRect(x - 32, y + 2, 64, 3);
    ctx.fillStyle = '#c23b34';
    ctx.fillRect(x - 32, y + 4, 64, 1);

    // Double-deck white passenger cabin with warm glowing windows
    ctx.fillStyle = '#1e1924';
    ctx.fillRect(x - 26, y - 13, 52, 10);
    ctx.fillStyle = '#f5f0e4';
    ctx.fillRect(x - 25, y - 12, 50, 8);
    ctx.fillStyle = '#ffd77a';
    for (let wx = -22; wx <= 18; wx += 7) {
      ctx.fillRect(x + wx, y - 10, 4, 2);
      ctx.fillRect(x + wx, y - 6, 4, 2);
    }

    // Iconic Istanbul yellow Sehir Hatlari funnel with black top band
    ctx.fillStyle = '#1e1924';
    ctx.fillRect(x - 4, y - 20, 8, 8);
    ctx.fillStyle = '#f2b838';
    ctx.fillRect(x - 3, y - 19, 6, 6);
    ctx.fillStyle = '#1e1924';
    ctx.fillRect(x - 3, y - 19, 6, 2);

    // Shimmering water reflection beneath vapur
    for (let j = 0; j < 4; j++) {
      ctx.globalAlpha = 0.30 - j * 0.06;
      ctx.fillStyle = (j & 1) ? '#ffd77a' : '#f5f0e4';
      ctx.fillRect(x - 28 + round(Math.sin(j + t * 4.0) * 3), y + 6 + j * 2, 56 - j * 6, 1);
    }
    ctx.globalAlpha = 1;

    // Second smaller distant vapur gliding near the Sultanahmet shore (x=940..1230, y=322)
    const dx = 1085 + round(128 * Math.sin(t * 0.08 + 2.1));
    const dy = 322 + round(Math.sin(t * 2.5));
    ctx.fillStyle = '#1e1924';
    ctx.fillRect(dx - 20, dy - 3, 40, 6);
    ctx.fillStyle = '#f5f0e4';
    ctx.fillRect(dx - 19, dy - 2, 38, 3);
    ctx.fillStyle = '#1d3c54';
    ctx.fillRect(dx - 17, dy + 1, 34, 2);
    ctx.fillStyle = '#1e1924';
    ctx.fillRect(dx - 13, dy - 8, 26, 6);
    ctx.fillStyle = '#f5f0e4';
    ctx.fillRect(dx - 12, dy - 7, 24, 4);
    ctx.fillStyle = '#ffd77a';
    for (let wx = -10; wx <= 8; wx += 5) ctx.fillRect(dx + wx, dy - 6, 3, 2);
    ctx.fillStyle = '#f2b838';
    ctx.fillRect(dx - 2, dy - 12, 4, 4);
  }

  // 3. Hagia Sophia, Blue Mosque (with mahya lights) & Galata Tower sunset glints
  function minaretAndTowerGlints(ctx, t) {
    // Twinkling golden glints at spire finials
    for (let i = 0; i < MINARET_GLINT_COUNT; i++) {
      const pulse = 0.45 + 0.55 * Math.sin(t * 2.3 + i * 0.85);
      if (pulse < 0.5) continue;
      const gx = MINARET_GLINTS[i * 2];
      const gy = MINARET_GLINTS[i * 2 + 1];
      ctx.globalAlpha = pulse * 0.85;
      ctx.fillStyle = '#fff5cc';
      ctx.fillRect(gx - 1, gy, 3, 1);
      ctx.fillRect(gx, gy - 1, 1, 3);
      ctx.globalAlpha = pulse * 0.28;
      ctx.fillStyle = '#ffd77a';
      ctx.fillRect(gx - 3, gy - 3, 7, 7);
    }

    // Glowing mahya light strand draped between Blue Mosque's central minarets (x=978..1118)
    const mahyaGlow = 0.62 + 0.38 * Math.sin(t * 2.1);
    ctx.globalAlpha = mahyaGlow;
    ctx.fillStyle = '#ffe082';
    for (let i = 0; i < 16; i++) {
      const mx = 980 + i * 9;
      const sag = round(Math.sin((i / 15) * Math.PI) * 8);
      ctx.fillRect(mx, 154 + sag, 2, 2);
    }

    // Warm flickering evening glow inside Galata Tower's arched observation gallery
    const towerPulse = 0.20 + 0.14 * Math.sin(t * 2.7);
    ctx.globalAlpha = towerPulse;
    ctx.fillStyle = '#ffd77a';
    ctx.fillRect(52, 162, 90, 20);
    ctx.globalAlpha = 1;
  }

  // 4. Pulsing Ottoman mosaic glass lanterns in Grand Bazaar Archway & niches
  function bazaarMosaicLanterns(ctx, t) {
    for (let i = 0; i < LANTERN_COUNT; i++) {
      const pulse = 0.55 + 0.45 * Math.sin(t * 3.1 + i * 0.95);
      const lx = LANTERN_COORDS[i * 2];
      const ly = LANTERN_COORDS[i * 2 + 1];
      ctx.fillStyle = LANTERN_COLORS[i];
      ctx.globalAlpha = pulse * 0.26;
      ctx.fillRect(lx - 8, ly - 8, 17, 17);
      ctx.globalAlpha = pulse * 0.50;
      ctx.fillRect(lx - 4, ly - 4, 9, 9);
      ctx.fillStyle = '#fff8de';
      ctx.globalAlpha = pulse * 0.85;
      ctx.fillRect(lx - 1, ly - 1, 3, 3);
    }
    ctx.globalAlpha = 1;
  }

  // 5. Nostalgic Crimson Istiklal Caddesi Tram gliding smoothly back & forth along cobblestone tracks
  function istiklalTram(ctx, t) {
    const tramW = 112;
    const tramH = 34;
    // Decelerate, open both doors for three seconds, then rejoin the line.
    const phase = t % 36;
    const leg = phase<=18?phase:36-phase;
    const p = leg<9?leg/9:(leg-12)/6;
    const eased = (1-Math.cos(p*Math.PI))/2;
    const d=PC.DialogueSystem;
    const stopped=leg>=9&&leg<=12 || d.active&&d.landmark.id==='istiklal_tram';
    const x = stopped?561:leg<9?-119+round(680*eased):561+round(439*eased);
    const y = 474; // Wheels sit right on steel rails y=507..509, roof at y=474
    const movingRight = phase<=18;

    ctx.save();
    ctx.beginPath();
    ctx.rect(0,444,516,74);
    ctx.rect(556,444,436,74);
    ctx.clip();

    // Ground shadow cast across cobblestones & tracks
    ctx.globalAlpha = 0.34;
    ctx.fillStyle = '#140f17';
    ctx.fillRect(x + 4, y + 32, tramW - 8, 5);
    ctx.globalAlpha = 1;

    // Overhead diamond pantograph connecting roof (y=474) to catenary wire (y=456)
    const pcx = x + (tramW >> 1);
    ctx.fillStyle = '#241e29';
    ctx.fillRect(pcx - 10, 456, 20, 2); // Contact shoe sliding on overhead wire
    ctx.fillRect(pcx - 12, 464, 24, 1); // Mid cross brace
    ctx.fillRect(pcx - 6, 471, 12, 3);  // Roof insulator base
    // Pantograph diamond struts
    ctx.fillStyle = '#4e586e';
    for (let s = 0; s < 8; s++) {
      ctx.fillRect(pcx - 4 - s, 457 + s, 2, 1);
      ctx.fillRect(pcx + 3 + s, 457 + s, 2, 1);
      ctx.fillRect(pcx - 11 + s, 465 + s, 2, 1);
      ctx.fillRect(pcx + 10 - s, 465 + s, 2, 1);
    }

    // Occasional crisp blue-white / gold overhead pantograph contact spark when moving briskly
    const speedMag = stopped?0:Math.abs(Math.sin(Math.PI*p));
    const sparkWave = Math.sin(t * 23.0) * Math.sin(t * 7.3);
    if (speedMag > 0.35 && sparkWave > 0.72) {
      ctx.fillStyle = '#b8f2ff';
      ctx.fillRect(pcx - 4, 453, 8, 5);
      ctx.fillStyle = '#fff9d6';
      ctx.fillRect(pcx - 2, 454, 4, 3);
      ctx.fillRect(pcx - 7, 455, 14, 1);
    }

    // Curved clerestory wooden roof cap & brass destination board
    ctx.fillStyle = '#1e1924';
    ctx.fillRect(x + 6, y - 4, tramW - 12, 6);
    ctx.fillStyle = '#874c35';
    ctx.fillRect(x + 8, y - 3, tramW - 16, 4);
    ctx.fillStyle = '#f2dfc0';
    ctx.fillRect(x + 2, y, tramW - 4, 3);
    ctx.fillStyle = '#1e1924';
    ctx.fillRect(pcx - 20, y - 3, 40, 4);
    ctx.fillStyle = '#ffd77a';
    ctx.fillRect(pcx - 16, y - 2, 32, 2);

    // Classic Nostalgic Crimson Istiklal Tram Body with Cream Band & Maroon Lower Skirt
    ctx.fillStyle = '#1e1924';
    ctx.fillRect(x, y + 2, tramW, tramH - 4);
    ctx.fillStyle = '#c23b34';
    ctx.fillRect(x + 2, y + 3, tramW - 4, 24);
    ctx.fillStyle = '#e0574a';
    ctx.fillRect(x + 2, y + 3, tramW - 4, 2);
    ctx.fillStyle = '#f5e8cc';
    ctx.fillRect(x + 2, y + 18, tramW - 4, 4);
    ctx.fillStyle = '#802220';
    ctx.fillRect(x + 2, y + 24, tramW - 4, 5);

    // Six warm glowing golden passenger windows & tiny passenger silhouettes
    for (let w = 0; w < 6; w++) {
      const wx = x + 12 + w * 15;
      ctx.fillStyle = '#241e29';
      ctx.fillRect(wx, y + 6, 12, 11);
      ctx.fillStyle = '#ffe599';
      ctx.fillRect(wx + 1, y + 7, 10, 9);
      ctx.fillStyle = '#fff8dc';
      ctx.fillRect(wx + 2, y + 7, 4, 2);
      if ((w & 1) === 0) {
        ctx.fillStyle = '#5c342e';
        ctx.fillRect(wx + 4, y + 11, 4, 5);
      }
    }
    // End cab doors / windshields
    ctx.fillStyle = '#241e29';
    ctx.fillRect(x + 3, y + 6, 7, 16);
    ctx.fillRect(x + tramW - 10, y + 6, 7, 16);
    ctx.fillStyle = '#ffd77a';
    ctx.fillRect(x + 4, y + 7, 5, 9);
    ctx.fillRect(x + tramW - 9, y + 7, 5, 9);

    // Steel wheels & undercarriage bogies resting on the tracks
    ctx.fillStyle = '#1e1924';
    ctx.fillRect(x + 14, y + 29, 24, 5);
    ctx.fillRect(x + tramW - 38, y + 29, 24, 5);
    ctx.fillStyle = '#7c869c';
    ctx.fillRect(x + 17, y + 30, 6, 3);
    ctx.fillRect(x + 29, y + 30, 6, 3);
    ctx.fillRect(x + tramW - 35, y + 30, 6, 3);
    ctx.fillRect(x + tramW - 23, y + 30, 6, 3);

    // Glowing brass headlight & warm translucent beam facing travel direction (+ crimson tail lamp)
    if (movingRight) {
      ctx.fillStyle = '#fff9db';
      ctx.fillRect(x + tramW - 2, y + 21, 4, 4);
      ctx.globalAlpha = 0.24;
      ctx.fillStyle = '#ffe082';
      ctx.fillRect(x + tramW + 2, y + 18, 28, 10);
      ctx.globalAlpha = 0.12;
      ctx.fillRect(x + tramW + 28, y + 15, 24, 15);
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#ff4d42';
      ctx.fillRect(x - 1, y + 21, 2, 3);
    } else {
      ctx.fillStyle = '#fff9db';
      ctx.fillRect(x - 2, y + 21, 4, 4);
      ctx.globalAlpha = 0.24;
      ctx.fillStyle = '#ffe082';
      ctx.fillRect(x - 30, y + 18, 28, 10);
      ctx.globalAlpha = 0.12;
      ctx.fillRect(x - 54, y + 15, 24, 15);
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#ff4d42';
      ctx.fillRect(x + tramW - 1, y + 21, 2, 3);
    }
    ctx.globalAlpha = 1;
    ctx.restore();
    if(stopped) {
      for(let j=0;j<2;j++){
        const sx=x+6+j*92;
        ctx.fillStyle='#372432';ctx.fillRect(sx,y+4,9,25);
        ctx.fillStyle='#ffdb7f';ctx.fillRect(sx+2,y+5,5,19);
        const k=(t+j*.7)%2;
        const X=sx+round(8*k),Y=y+34+round(13*k);
        ctx.fillStyle='#352538';ctx.fillRect(X,Y-13,7,14);
        ctx.fillStyle='#deb387';ctx.fillRect(X+1,Y-11,5,4);
        ctx.fillStyle=j?'#469e9b':'#d48739';ctx.fillRect(X,Y-7,7,5);
      }
    }
  }

  // 6. Soaring Istanbul seagulls gliding high over Galata Tower & the Golden Horn
  function istanbulSeagulls(ctx, t) {
    for (let i = 0; i < GULL_COUNT; i++) {
      const baseX = gulls[i * 3];
      const baseY = gulls[i * 3 + 1];
      const spd = gulls[i * 3 + 2];
      const x = round((baseX + t * spd) % 1330) - 25;
      const flap = round(Math.sin(t * 6.0 + i * 1.3) * 2);
      const y = baseY + round(Math.sin(t * 1.5 + i) * 5);
      ctx.fillStyle = '#fff8e8';
      ctx.fillRect(x - 4, y + flap, 3, 1);
      ctx.fillRect(x - 1, y, 3, 2);
      ctx.fillRect(x + 2, y + flap, 3, 1);
    }
  }

  // 7. Warm floating spice & mosaic-lantern motes above the evening plaza
  function driftingMotes(ctx, t) {
    for (let i = 0; i < MOTE_COUNT; i++) {
      const baseX = motes[i * 3];
      const baseY = motes[i * 3 + 1];
      const spd = motes[i * 3 + 2];
      const x = round((baseX + t * spd) % 1280);
      const y = baseY + round(Math.sin(t * 1.8 + i * 1.2) * 7);
      const alpha = 0.45 + 0.40 * Math.sin(t * 2.4 + i * 1.5);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = (i % 3 === 0) ? '#ffe082' : ((i % 3 === 1) ? '#f59c56' : '#70e0d4');
      ctx.fillRect(x, y, 2, 2);
    }
    ctx.globalAlpha = 1;
  }


  world.renderBehindEntities = function (ctx, t) {
    goldenHornGlints(ctx, t);
    goldenHornVapur(ctx, t);
    minaretAndTowerGlints(ctx, t);
    bazaarMosaicLanterns(ctx, t);
    istiklalTram(ctx, t);
    istanbulSeagulls(ctx, t);
    const d=PC.DialogueSystem;
    if(d.active&&d.landmark.id==='fish')for(let i=0;i<7;i++){
      const x=664+i*24,y=401-i*6-round(Math.abs(Math.sin(i+t*3))*14);
      ctx.fillStyle='#c7f6e4';ctx.fillRect(x,y,6,2);ctx.fillRect(x+6,y-1,1,4);
    }
  };

  world.renderAboveEntities = function (ctx, t, cfg, math, custom) {
    if (custom) return;
    driftingMotes(ctx, t);
  };
})(window);
