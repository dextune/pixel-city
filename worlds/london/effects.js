/* Zero-GC London live animations: upper-right diagonal River Thames dusk glints,
   slowly rotating 180-step London Eye (cx=780, cy=210, r=76) with 16 glowing glass capsules,
   live crimson Red Double-Decker Buses & glossy Black Hackney Cabs cruising BOTH lanes of
   the central sweeping London avenue AND Tower Bridge, Thames Clipper catamaran ferry,
   Trafalgar Square turquoise fountain water jets & ripples, Big Ben / Shard / West End marquee glow,
   and drifting twilight mist specks. */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const world = PC.Worlds.london;
  const round = Math.round;

  // Shared diagonal roadway & upper-right Thames channel formulas (matches backdrop.js)
  function roadTop(x) {
    return round(412 + (x / 1280) * 24);
  }
  function thamesFarY(x) {
    return round(268 + ((x - 674) / 606) * 28);
  }
  function thamesNearY(x) {
    return round(368 + ((x - 674) / 606) * 62);
  }

  // Pre-allocated typed arrays (Strict Zero-GC in animation loop)
  const GLINT_COUNT = 78;
  const glints = new Int16Array(GLINT_COUNT * 2);
  for (let i = 0; i < GLINT_COUNT; i++) {
    const gx = 684 + round(PC.MathUtils.hash2D(i, 41) * 586);
    const yMin = thamesFarY(gx) + 6;
    const yMax = thamesNearY(gx) - 6;
    glints[i * 2] = gx;
    glints[i * 2 + 1] = yMin + round(PC.MathUtils.hash2D(i, 83) * Math.max(8, yMax - yMin));
  }

  // Pre-allocated unit-circle trig table for continuous 180-step London Eye steel rim
  const RIM_STEPS = 180;
  const RIM_COS = new Float32Array(RIM_STEPS);
  const RIM_SIN = new Float32Array(RIM_STEPS);
  for (let i = 0; i < RIM_STEPS; i++) {
    const a = (Math.PI * 2 * i) / RIM_STEPS;
    RIM_COS[i] = Math.cos(a);
    RIM_SIN[i] = Math.sin(a);
  }

  // Pre-allocated drifting twilight mist / warm lamp-mote specks
  const SPECK_COUNT = 22;
  const specks = new Int16Array(SPECK_COUNT * 3);
  for (let i = 0; i < SPECK_COUNT; i++) {
    specks[i * 3] = round(PC.MathUtils.hash2D(i, 23) * 1280);
    specks[i * 3 + 1] = 498 + round(PC.MathUtils.hash2D(i, 67) * 200);
    specks[i * 3 + 2] = 8 + round(PC.MathUtils.hash2D(i, 91) * 12);
  }

  // 1. Shimmering Upper-Right Diagonal River Thames Water Glints
  function upperRightThamesGlints(ctx, t) {
    for (let i = 0; i < GLINT_COUNT; i++) {
      const x = glints[i * 2];
      const y = glints[i * 2 + 1];
      const phase = Math.sin(t * 2.4 + i * 0.92);
      if (phase < 0.34) continue;
      const warm = (x > 1030 && x < 1218) || (x > 895 && x < 955);
      ctx.fillStyle = warm ? '#ffdf8c' : '#8ec4e8';
      ctx.globalAlpha = phase * (warm ? 0.74 : 0.56);
      ctx.fillRect(x + round(phase * 3), y, 4 + round(phase * 6), 1);
    }
    ctx.globalAlpha = 1;
  }

  // 2. Live Rotating London Eye Ferris Wheel (cx=780, cy=210, r=76, 180-step steel rim + 16 capsules)
  function drawPixelLine(ctx, x0, y0, x1, y1, color, size) {
    ctx.fillStyle = color;
    const dx = x1 - x0;
    const dy = y1 - y0;
    const steps = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dy))));
    for (let s = 0; s <= steps; s += 2) {
      ctx.fillRect(round(x0 + (dx * s) / steps), round(y0 + (dy * s) / steps), size, size);
    }
  }

  function londonEyeWheel(ctx, t) {
    const cx = 780;
    const cy = 210;
    const rOuter = 76;
    const rInner = 69;
    const rot = t * 0.14;

    // 16 rotating radial steel tension spokes
    for (let i = 0; i < 16; i++) {
      const a = rot + (i * Math.PI) / 8;
      const gx = cx + round(Math.cos(a) * rInner);
      const gy = cy + round(Math.sin(a) * rInner);
      ctx.globalAlpha = (i & 1) ? 0.62 : 0.44;
      drawPixelLine(ctx, cx, cy, gx, gy, (i & 1) ? '#d9e6f5' : '#8da5c4', 1);
    }
    ctx.globalAlpha = 1;

    // Crisp continuous 180-step double steel rim ring (Zero-GC)
    for (let i = 0; i < RIM_STEPS; i++) {
      const ca = RIM_COS[i];
      const sa = RIM_SIN[i];
      const ox = cx + round(ca * rOuter);
      const oy = cy + round(sa * rOuter);
      const ix = cx + round(ca * rInner);
      const iy = cy + round(sa * rInner);
      ctx.fillStyle = '#141926';
      ctx.fillRect(ox - 1, oy - 1, 3, 3);
      ctx.fillStyle = '#e8f1fc';
      ctx.fillRect(ox, oy, 2, 2);
      ctx.fillStyle = '#9bb3d1';
      ctx.fillRect(ix, iy, 1, 1);
    }

    // 16 upright glowing glass passenger capsules
    for (let i = 0; i < 16; i++) {
      const a = rot + (i * Math.PI) / 8;
      const px = cx + round(Math.cos(a) * (rOuter + 2));
      const py = cy + round(Math.sin(a) * (rOuter + 2));
      ctx.fillStyle = '#141926';
      ctx.fillRect(px - 4, py - 3, 9, 6);
      ctx.fillStyle = '#b8d7f5';
      ctx.fillRect(px - 3, py - 2, 7, 4);
      ctx.fillStyle = (i & 1) ? '#ffe099' : '#ffd073';
      ctx.fillRect(px - 2, py - 1, 5, 2);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(px - 2, py - 2, 3, 1);
    }

    // Foreground cantilevered A-frame steel hub cap
    ctx.fillStyle = '#141926';
    ctx.fillRect(cx - 5, cy - 5, 11, 11);
    ctx.fillStyle = '#e3ebf5';
    ctx.fillRect(cx - 4, cy - 4, 9, 9);
    ctx.fillStyle = '#ffd885';
    ctx.fillRect(cx - 2, cy - 2, 5, 5);
  }

  // 3. Miniature Red Double-Decker Buses & Black Cab crossing Tower Bridge (x=950..1270, deckY=304)
  function drawMiniDoubleDecker(ctx, x, y, dir) {
    ctx.fillStyle = '#141926';
    ctx.fillRect(x, y - 12, 28, 14);
    ctx.fillStyle = '#c9342b';
    ctx.fillRect(x + 1, y - 11, 26, 11);
    ctx.fillStyle = '#e8584d';
    ctx.fillRect(x + 2, y - 11, 24, 1);
    ctx.fillStyle = '#f2ead6';
    ctx.fillRect(x + 1, y - 6, 26, 1);
    ctx.fillStyle = '#ffe599';
    for (let w = 0; w < 5; w++) {
      ctx.fillRect(x + 3 + w * 5, y - 9, 3, 2);
      ctx.fillRect(x + 3 + w * 5, y - 4, 3, 2);
    }
    ctx.fillStyle = '#141926';
    ctx.fillRect(x + 4, y + 1, 4, 2);
    ctx.fillRect(x + 20, y + 1, 4, 2);
    if (dir > 0) {
      ctx.fillStyle = '#fff6cc';
      ctx.fillRect(x + 27, y - 3, 3, 2);
    } else {
      ctx.fillStyle = '#fff6cc';
      ctx.fillRect(x - 2, y - 3, 3, 2);
    }
  }

  function towerBridgeTraffic(ctx, t) {
    const deckY = 304;
    ctx.save();
    ctx.beginPath();
    ctx.rect(950, 284, 320, 32);
    ctx.clip();

    const bus1X = 918 + round((t * 32) % 390);
    drawMiniDoubleDecker(ctx, bus1X, deckY, 1);

    const bus2X = 1296 - round((t * 28 + 180) % 390);
    drawMiniDoubleDecker(ctx, bus2X, deckY + 2, -1);

    // Miniature black Hackney cab crossing Tower Bridge
    const cabX = 930 + round((t * 40 + 210) % 370);
    ctx.fillStyle = '#141926';
    ctx.fillRect(cabX, deckY - 6, 14, 7);
    ctx.fillStyle = '#2b3445';
    ctx.fillRect(cabX + 2, deckY - 5, 10, 3);
    ctx.fillStyle = '#ffe099';
    ctx.fillRect(cabX + 3, deckY - 4, 3, 2);
    ctx.fillRect(cabX + 8, deckY - 4, 3, 2);
    ctx.fillStyle = '#ffd885';
    ctx.fillRect(cabX + 8, deckY - 7, 3, 1);

    // Occlude traffic cleanly behind twin Tower Bridge granite piers (t1=1044, t2=1164)
    for (let i = 0; i < 2; i++) {
      const tx = i === 0 ? 1044 : 1164;
      ctx.fillStyle = '#141926';
      ctx.fillRect(tx, 284, 10, 32);
      ctx.fillRect(tx + 28, 284, 10, 32);
      ctx.fillStyle = '#d9ceb8';
      ctx.fillRect(tx + 1, 284, 8, 32);
      ctx.fillRect(tx + 29, 284, 8, 32);
      ctx.fillStyle = '#7d7567';
      ctx.fillRect(tx + 36, 284, 2, 32);
    }
    ctx.restore();
  }

  // 4. Sleek Thames Clipper Catamaran Ferry gliding across the upper-right diagonal Thames bend
  function upperRightThamesClipper(ctx, t) {
    const a = t * 0.11 + 0.6;
    const x = 972 + round(192 * Math.cos(a));
    const dir = Math.sin(a) < 0 ? 1 : -1;
    const speedAmp = Math.abs(Math.sin(a));
    // Follow diagonal Thames channel cleanly inside the upper-right bend
    const y = round(344 + ((x - 760) / 420) * 42 + Math.sin(t * 2.4) * 1.1);

    // Crisp twilight white-and-cyan foam wake
    ctx.fillStyle = '#c8e4f7';
    for (let i = 0; i < 16; i++) {
      const dist = 30 + i * 3;
      ctx.globalAlpha = speedAmp * (0.58 - i * 0.032);
      ctx.fillRect(x - dir * dist, y + 3 + round(Math.sin(i * 1.8 + t * 5.6) * 1.2), 5, 1);
    }
    ctx.globalAlpha = 1;

    // Sleek catamaran hull outline, navy base & crimson London River Bus accent stripe
    ctx.fillStyle = '#141926';
    ctx.fillRect(x - 30, y - 4, 60, 9);
    ctx.fillStyle = '#1c448f';
    ctx.fillRect(x - 28, y + 1, 56, 3);
    ctx.fillStyle = '#f2f5fa';
    ctx.fillRect(x - 28, y - 3, 56, 4);
    ctx.fillStyle = '#c9342b';
    ctx.fillRect(x - 26, y, 52, 1);
    // Streamlined glass cabin & glowing warm passenger windows
    ctx.fillStyle = '#141926';
    ctx.fillRect(x - 20, y - 9, 40, 6);
    ctx.fillStyle = '#dce6f2';
    ctx.fillRect(x - 19, y - 8, 38, 2);
    ctx.fillStyle = '#1f324d';
    ctx.fillRect(x - 19, y - 6, 38, 3);
    ctx.fillStyle = '#ffe294';
    for (let wx = -16; wx <= 12; wx += 6) {
      ctx.fillRect(x + wx, y - 6, 4, 2);
    }
    ctx.fillStyle = '#fff8d6';
    ctx.fillRect(x + dir * 28, y - 2, 2, 2);
    // Shimmering water reflection below hull
    for (let j = 0; j < 4; j++) {
      ctx.globalAlpha = 0.30 - j * 0.06;
      ctx.fillStyle = j % 2 ? '#ffe099' : '#6ca3d9';
      ctx.fillRect(x - 24 + round(Math.sin(j + t * 4.0) * 3), y + 6 + j * 2, 48 - j * 5, 1);
    }
    ctx.globalAlpha = 1;
  }

  // 5. LIVE Hero London Red Double-Decker Buses (Routemaster) & Glossy Black Cabs on the Sweeping Avenue!
  function drawHeroDoubleDecker(ctx, x, y, dir, t) {
    // Ground contact shadow on damp asphalt
    ctx.globalAlpha = 0.34;
    ctx.fillStyle = '#0d111a';
    ctx.fillRect(x - 2, y + 1, 58, 4);
    ctx.globalAlpha = 1;

    // Warm headlight beam pool projected onto the wet tarmac
    ctx.globalAlpha = 0.20;
    ctx.fillStyle = '#ffe899';
    if (dir > 0) {
      ctx.fillRect(x + 54, y - 6, 18, 8);
      ctx.fillRect(x + 70, y - 4, 10, 5);
    } else {
      ctx.fillRect(x - 18, y - 6, 18, 8);
      ctx.fillRect(x - 28, y - 4, 10, 5);
    }
    ctx.globalAlpha = 1;

    // Outer dark pixel outline & iconic crimson Routemaster body (54x25)
    ctx.fillStyle = '#141926';
    ctx.fillRect(x, y - 24, 54, 25);
    ctx.fillStyle = '#c9342b';
    ctx.fillRect(x + 1, y - 23, 52, 22);
    // Roof rim highlight & deep crimson lower skirt
    ctx.fillStyle = '#e8584d';
    ctx.fillRect(x + 3, y - 23, 48, 2);
    ctx.fillStyle = '#8f1f19';
    ctx.fillRect(x + 1, y - 4, 52, 3);
    // Iconic cream horizontal mid-deck fascia stripe
    ctx.fillStyle = '#f5eedc';
    ctx.fillRect(x + 1, y - 13, 52, 2);

    // Upper & lower deck glowing warm passenger windows (6 bays)
    for (let w = 0; w < 6; w++) {
      const wx = x + 4 + w * 8;
      // Upper deck window
      ctx.fillStyle = '#1f2e45';
      ctx.fillRect(wx, y - 20, 6, 6);
      ctx.fillStyle = '#ffe599';
      ctx.fillRect(wx + 1, y - 19, 4, 4);
      ctx.fillStyle = '#fff9db';
      ctx.fillRect(wx + 1, y - 19, 2, 2);
      // Lower deck window
      ctx.fillStyle = '#1f2e45';
      ctx.fillRect(wx, y - 10, 6, 5);
      ctx.fillStyle = '#ffd478';
      ctx.fillRect(wx + 1, y - 9, 4, 3);
    }

    // Classic Routemaster front destination blind & open rear boarding alcove
    if (dir > 0) {
      ctx.fillStyle = '#141926';
      ctx.fillRect(x + 48, y - 20, 5, 4);
      ctx.fillStyle = '#ffd885';
      ctx.fillRect(x + 49, y - 19, 3, 2); // Route number blind
      // Rear open boarding bay
      ctx.fillStyle = '#241a1c';
      ctx.fillRect(x + 2, y - 10, 5, 8);
      ctx.fillStyle = '#d9e3f0';
      ctx.fillRect(x + 4, y - 10, 1, 8); // Chrome grab pole
      // Headlight & red taillight
      ctx.fillStyle = '#fff9db';
      ctx.fillRect(x + 52, y - 6, 3, 3);
      ctx.fillStyle = '#ff4f42';
      ctx.fillRect(x - 1, y - 6, 2, 3);
    } else {
      ctx.fillStyle = '#141926';
      ctx.fillRect(x + 1, y - 20, 5, 4);
      ctx.fillStyle = '#ffd885';
      ctx.fillRect(x + 2, y - 19, 3, 2);
      // Rear open boarding bay
      ctx.fillStyle = '#241a1c';
      ctx.fillRect(x + 47, y - 10, 5, 8);
      ctx.fillStyle = '#d9e3f0';
      ctx.fillRect(x + 49, y - 10, 1, 8);
      // Headlight & red taillight
      ctx.fillStyle = '#fff9db';
      ctx.fillRect(x - 1, y - 6, 3, 3);
      ctx.fillStyle = '#ff4f42';
      ctx.fillRect(x + 53, y - 6, 2, 3);
    }

    // Spinning dark rubber wheels & silver hubcaps
    const spin = (round(t * 14) & 1);
    for (let i = 0; i < 2; i++) {
      const wx = i === 0 ? x + 9 : x + 40;
      ctx.fillStyle = '#141926';
      ctx.fillRect(wx, y - 2, 7, 5);
      ctx.fillStyle = '#b8c4d6';
      ctx.fillRect(wx + 2 + spin, y - 1, 2, 2);
    }
  }

  function drawHeroBlackCab(ctx, x, y, dir) {
    // Ground contact shadow
    ctx.globalAlpha = 0.34;
    ctx.fillStyle = '#0d111a';
    ctx.fillRect(x - 1, y + 1, 30, 3);
    ctx.globalAlpha = 1;

    // Soft warm headlight pool
    ctx.globalAlpha = 0.18;
    ctx.fillStyle = '#ffe899';
    if (dir > 0) {
      ctx.fillRect(x + 28, y - 4, 12, 5);
    } else {
      ctx.fillRect(x - 12, y - 4, 12, 5);
    }
    ctx.globalAlpha = 1;

    // Glossy black Hackney carriage silhouette (28x13)
    ctx.fillStyle = '#141926';
    ctx.fillRect(x, y - 7, 28, 8);
    ctx.fillRect(x + 5, y - 13, 18, 7);
    // Glossy slate highlight along hood & roof
    ctx.fillStyle = '#4c5b75';
    ctx.fillRect(x + 1, y - 6, 26, 2);
    ctx.fillRect(x + 6, y - 12, 16, 1);
    // Warm lit cabin windows
    ctx.fillStyle = '#ffe099';
    ctx.fillRect(x + 7, y - 10, 6, 4);
    ctx.fillRect(x + 15, y - 10, 6, 4);
    // Iconic glowing amber TAXI roof light
    ctx.fillStyle = '#ffd885';
    ctx.fillRect(dir > 0 ? x + 17 : x + 7, y - 15, 4, 2);
    ctx.fillStyle = '#fff9db';
    ctx.fillRect(dir > 0 ? x + 18 : x + 8, y - 15, 2, 1);
    // Wheels & headlights/taillights
    ctx.fillStyle = '#141926';
    ctx.fillRect(x + 4, y - 1, 5, 3);
    ctx.fillRect(x + 19, y - 1, 5, 3);
    ctx.fillStyle = '#b8c4d6';
    ctx.fillRect(x + 6, y, 2, 1);
    ctx.fillRect(x + 21, y, 2, 1);
    if (dir > 0) {
      ctx.fillStyle = '#fff8d6';
      ctx.fillRect(x + 27, y - 5, 2, 2);
      ctx.fillStyle = '#ff4f42';
      ctx.fillRect(x - 1, y - 5, 2, 2);
    } else {
      ctx.fillStyle = '#fff8d6';
      ctx.fillRect(x - 1, y - 5, 2, 2);
      ctx.fillStyle = '#ff4f42';
      ctx.fillRect(x + 27, y - 5, 2, 2);
    }
  }

  function londonAvenueTraffic(ctx, t) {
    const span = 1480;

    // UPPER WESTBOUND LANE (right-to-left, drawn first for natural back-to-front depth)
    const wbBus1 = 1360 - round((t * 58 + 120) % span);
    drawHeroDoubleDecker(ctx, wbBus1, roadTop(wbBus1) + 21, -1, t);

    const wbCab1 = 1360 - round((t * 76 + 520) % span);
    drawHeroBlackCab(ctx, wbCab1, roadTop(wbCab1) + 22, -1);

    const wbBus2 = 1360 - round((t * 58 + 860) % span);
    drawHeroDoubleDecker(ctx, wbBus2, roadTop(wbBus2) + 21, -1, t);

    const wbCab2 = 1360 - round((t * 76 + 1180) % span);
    drawHeroBlackCab(ctx, wbCab2, roadTop(wbCab2) + 22, -1);

    // LOWER EASTBOUND LANE (left-to-right, drawn in front of westbound lane)
    const ebBus1 = -90 + round((t * 62 + 80) % span);
    drawHeroDoubleDecker(ctx, ebBus1, roadTop(ebBus1) + 45, 1, t);

    const ebCab1 = -90 + round((t * 82 + 440) % span);
    drawHeroBlackCab(ctx, ebCab1, roadTop(ebCab1) + 46, 1);

    const ebBus2 = -90 + round((t * 62 + 820) % span);
    drawHeroDoubleDecker(ctx, ebBus2, roadTop(ebBus2) + 45, 1, t);

    const ebCab2 = -90 + round((t * 82 + 1140) % span);
    drawHeroBlackCab(ctx, ebCab2, roadTop(ebCab2) + 46, 1);

    // Pulsing amber Belisha Beacons flanking the Zebra Crossing (x=550 & x=622)
    const blink = Math.sin(t * 4.4) > 0;
    if (blink) {
      ctx.globalAlpha = 0.42;
      ctx.fillStyle = '#ffbe42';
      for (let i = 0; i < 2; i++) {
        const bx = i === 0 ? 550 : 622;
        const by = roadTop(bx) + 31;
        ctx.fillRect(bx - 6, by - 6, 13, 13);
        ctx.fillStyle = '#fff7cc';
        ctx.fillRect(bx - 2, by - 2, 5, 5);
        ctx.fillStyle = '#ffbe42';
      }
      ctx.globalAlpha = 1;
    }
  }

  // 6. Animated Trafalgar Square Turquoise Fountain Water Jets & Shimmer Ripples (cx=310, cy=574)
  function trafalgarFountainWater(ctx, t) {
    const cx = 310;
    const cy = 574;

    // Animated turquoise shimmer glints across the illuminated fountain pool
    for (let i = 0; i < 18; i++) {
      const a = i * 0.35 + t * 0.4;
      const rad = 26 + (i % 4) * 15;
      const rx = cx + round(Math.cos(a) * rad);
      const ry = cy + round(Math.sin(a) * (rad * 0.34));
      const p = 0.5 + 0.5 * Math.sin(t * 3.8 + i * 1.4);
      if (p < 0.35) continue;
      ctx.globalAlpha = p * 0.72;
      ctx.fillStyle = (i & 1) ? '#bdf7ff' : '#ffffff';
      ctx.fillRect(rx - 3, ry, 5 + round(p * 4), 1);
    }

    // Sparkling central vertical water plume rising from top finial (310, 536)
    const plumeH = 14 + round(Math.sin(t * 7.2) * 3);
    ctx.globalAlpha = 0.85;
    ctx.fillStyle = '#a8f4fc';
    ctx.fillRect(cx - 2, cy - 38 - plumeH, 4, plumeH);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(cx - 1, cy - 40 - plumeH, 2, plumeH);
    // Mist crown droplets around peak of plume
    for (let d = -2; d <= 2; d++) {
      const dy = round(Math.sin(t * 8.5 + d * 1.7) * 3);
      ctx.fillRect(cx + d * 3, cy - 41 - plumeH + dy, 2, 2);
    }

    // 6 symmetrical parabolic cascading water arcs arching into the turquoise basin
    for (let arc = 0; arc < 6; arc++) {
      const side = (arc < 3) ? -1 : 1;
      const idx = arc % 3;
      const reach = 26 + idx * 17;
      const startY = idx === 0 ? cy - 32 : cy - 20;
      const endY = cy + (idx === 1 ? 6 : (idx === 2 ? -2 : 10));
      for (let s = 0; s < 7; s++) {
        const u = ((s / 7) + ((t * 1.35 + idx * 0.27) % 1)) % 1;
        const px = cx + side * round(u * reach);
        const py = round(startY + (endY - startY) * (u * u) - Math.sin(u * Math.PI) * (10 + idx * 3));
        ctx.globalAlpha = 0.86 - u * 0.3;
        ctx.fillStyle = u < 0.5 ? '#ffffff' : '#9cf2fc';
        ctx.fillRect(px, py, 2, 2);
      }
      // Animated white foam splash ring where arc hits the turquoise pool
      const sp = 0.4 + 0.6 * Math.sin(t * 6.0 + arc * 1.2);
      ctx.globalAlpha = sp * 0.78;
      ctx.fillStyle = '#ffffff';
      const sx = cx + side * reach;
      ctx.fillRect(sx - 3, endY, 6, 1);
      ctx.fillRect(sx - 1, endY - 1, 2, 2);
    }
    ctx.globalAlpha = 1;
  }

  // 7. Big Ben Clockface Shimmer, St. Paul's Cross, Shard Glint & West End Theatre Marquee Bulbs
  function skylineAndTheatreGlow(ctx, t) {
    // Colossal Big Ben opal-glass clockface golden pulse (166, 152)
    const clockPulse = 0.5 + 0.5 * Math.sin(t * 1.6);
    ctx.globalAlpha = 0.16 + clockPulse * 0.16;
    ctx.fillStyle = '#ffe599';
    ctx.fillRect(154, 140, 24, 24);
    ctx.globalAlpha = 0.24 + clockPulse * 0.22;
    ctx.fillRect(161, 147, 10, 10);

    // St. Paul's Cathedral Golden Cross twilight gleam (508, 128)
    const crossPulse = 0.5 + 0.5 * Math.sin(t * 2.1 + 1.0);
    if (crossPulse > 0.35) {
      ctx.globalAlpha = crossPulse * 0.74;
      ctx.fillStyle = '#fff5cc';
      ctx.fillRect(505, 128, 7, 1);
      ctx.fillRect(508, 125, 1, 7);
    }

    // The Shard crystalline glass summit cross-glint (928, 72)
    const shardGlint = 0.5 + 0.5 * Math.sin(t * 2.4 + 0.5);
    if (shardGlint > 0.38) {
      ctx.globalAlpha = shardGlint * 0.80;
      ctx.fillStyle = '#d9f0ff';
      const arm = 4 + round(shardGlint * 6);
      ctx.fillRect(928 - arm, 72, arm * 2 + 1, 1);
      ctx.fillRect(928, 72 - arm, 1, arm * 2 + 1);
    }

    // Tower Bridge twin spire lantern pulse & high-level walkway twinkle
    const bridgePulse = 0.5 + 0.5 * Math.sin(t * 1.9 + 2.0);
    ctx.globalAlpha = 0.22 + bridgePulse * 0.26;
    ctx.fillStyle = '#ffd885';
    ctx.fillRect(1059, 168, 8, 8);
    ctx.fillRect(1179, 168, 8, 8);
    ctx.fillRect(1086, 234, 74, 4);

    // Chasing warm gold theatre marquee bulbs along West End streetfront (x=548..672)
    const step = round(t * 6) % 3;
    ctx.globalAlpha = 0.92;
    ctx.fillStyle = '#fff9db';
    for (let bx = 548 + step * 6; bx <= 672; bx += 18) {
      ctx.fillRect(bx, 343, 2, 2);
      ctx.fillRect(bx, 363, 2, 2);
    }
    ctx.globalAlpha = 1;
  }

  // 8. Gentle twilight mist wisps & warm amber dusk lamp-motes in foreground
  function twilightMistAndSpecks(ctx, t) {
    ctx.fillStyle = '#a8c6e8';
    for (let i = 0; i < 5; i++) {
      const mx = round((i * 260 + t * (6 + (i % 3) * 2)) % 1360) - 60;
      const my = 496 + (i % 3) * 10 + round(Math.sin(t * 0.9 + i) * 2);
      ctx.globalAlpha = 0.07 + 0.03 * Math.sin(t * 1.2 + i);
      ctx.fillRect(mx, my, 44 + (i % 3) * 16, 2);
    }
    for (let i = 0; i < SPECK_COUNT; i++) {
      const baseX = specks[i * 3];
      const baseY = specks[i * 3 + 1];
      const spd = specks[i * 3 + 2];
      const x = round((baseX + t * spd) % 1280);
      const y = baseY + round(Math.sin(t * 1.7 + i * 1.3) * 5);
      const warm = (i % 3) !== 0;
      ctx.globalAlpha = warm ? (0.45 + 0.35 * Math.sin(t * 3.0 + i)) : 0.30;
      ctx.fillStyle = warm ? '#ffe294' : '#b8d4ed';
      ctx.fillRect(x, y, warm ? 2 : 1, warm ? 2 : 3);
    }
    ctx.globalAlpha = 1;
  }

  world.renderBehindEntities = function (ctx, t) {
    const dialogue = global.PixelCity.DialogueSystem;
    const visit = dialogue.active && dialogue.landmark ? dialogue.landmark.id : '';
    upperRightThamesGlints(ctx, t);
    londonEyeWheel(ctx, t);
    skylineAndTheatreGlow(ctx, t);
    towerBridgeTraffic(ctx, t);
    upperRightThamesClipper(ctx, t);
    ctx.save();
    ctx.beginPath();
    ctx.rect(0,0,829,720);
    ctx.rect(901,0,379,720);
    ctx.clip();
    londonAvenueTraffic(ctx, t);
    ctx.restore();
    trafalgarFountainWater(ctx, t);

    if(visit==='london_eye'||visit==='tower_bridge_shard'){
      for(let i=0;i<32;i++){
        const a=i*Math.PI/16+t*.8,x=round(780+76*Math.cos(a)),y=round(210+76*Math.sin(a));
        ctx.fillStyle=i%2?'#ffe9a1':'#ed6277';
        ctx.fillRect(x-2,y-1,5,3);
        ctx.fillRect(x,y-2,1,5);
      }
    }

  };

  world.renderAboveEntities = function (ctx, t, cfg, math, custom) {
    if (custom) return;
    twilightMistAndSpecks(ctx, t);
  };
})(window);
