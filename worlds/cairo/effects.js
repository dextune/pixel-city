/* Zero-GC Cairo live animations: animated desert camel caravan trekking across
   the Giza dune ridge, gliding white-sailed Felucca & turquoise glints on the
   upper-right Nile valley oasis bend, swaying glowing hanging bazaar fanous
   lanterns, shimmering Giza sunset rays & Cairo Tower/Citadel golden sparkles,
   octagonal courtyard fountain water shimmer, and drifting golden desert motes. */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const world = PC.Worlds.cairo;
  const round = Math.round;

  // Pre-allocated typed arrays (Strict Zero-GC in animation loop)
  // 1. 42 turquoise & sunset glints tucked strictly inside the diagonal upper-right Nile bend
  const GLINT_COUNT = 42;
  const nileGlintsData = new Int16Array(GLINT_COUNT * 2);
  for (let i = 0; i < GLINT_COUNT; i++) {
    const u = PC.MathUtils.hash2D(i, 41);
    const gx = round(734 + u * 268);
    const midY = 366 + u * 44;
    const gy = round(midY + (PC.MathUtils.hash2D(i, 73) - 0.5) * 9);
    nileGlintsData[i * 2] = gx;
    nileGlintsData[i * 2 + 1] = gy;
  }

  // 2. 10 swaying hanging brass fanous lanterns across Khan el-Khalili & El Fishawi arches
  // Stride 4: [anchorX, anchorY, chainLen, colorKind (0=gold, 1=amber, 2=ruby, 3=turquoise)]
  const LANTERN_COUNT = 10;
  const lanternsData = new Int16Array([
    1018, 514, 14, 0,
    1038, 510, 20, 2,
    1054, 508, 16, 0,
    1070, 510, 22, 3,
    1088, 514, 14, 1,
    1168, 514, 16, 0,
    1188, 510, 20, 1,
    1204, 508, 15, 0,
    1222, 510, 21, 3,
    1240, 514, 15, 2
  ]);

  // 3. 18 subtle Giza desert sunset heat-shimmer bands across the plateau basin
  const HEAT_COUNT = 18;
  const heatData = new Int16Array(HEAT_COUNT * 3);
  for (let i = 0; i < HEAT_COUNT; i++) {
    heatData[i * 3] = 24 + round(PC.MathUtils.hash2D(i, 17) * 650);
    heatData[i * 3 + 1] = 368 + round(PC.MathUtils.hash2D(i, 53) * 44);
    heatData[i * 3 + 2] = 14 + round(PC.MathUtils.hash2D(i, 89) * 20);
  }

  // 4. 28 foreground warm golden desert dust motes & bazaar lantern embers
  const MOTE_COUNT = 28;
  const motesData = new Int16Array(MOTE_COUNT * 3);
  for (let i = 0; i < MOTE_COUNT; i++) {
    motesData[i * 3] = round(PC.MathUtils.hash2D(i, 19) * 1280);
    motesData[i * 3 + 1] = 496 + round(PC.MathUtils.hash2D(i, 61) * 206);
    motesData[i * 3 + 2] = 7 + round(PC.MathUtils.hash2D(i, 97) * 10);
  }

  // Helper: Dune crest Y along the midground Sahara camel caravan trail
  function duneY(x) {
    return round(441 + Math.sin(x * 0.011) * 6);
  }

  // 1. Shimmering Giza sunset heat/sun-rays & Cairo Tower / Saladin Citadel golden sparkles
  function sunsetAndMonuments(ctx, t) {
    // Soft pulsing golden sunset halo & sun-rays behind the Great Pyramids (cx=352, cy=196)
    const sunPulse = 0.5 + 0.5 * Math.sin(t * 1.4);
    ctx.globalAlpha = 0.08 + sunPulse * 0.06;
    ctx.fillStyle = '#ffe394';
    const rayW = 14 + round(sunPulse * 6);
    ctx.fillRect(352 - (rayW >> 1), 62, rayW, 96);
    ctx.fillRect(284, 96, 10, 74);
    ctx.fillRect(410, 92, 10, 78);

    // Subtle horizontal desert heat-shimmer wisps drifting across the Giza sand basin
    ctx.fillStyle = '#ffe8b8';
    for (let i = 0; i < HEAT_COUNT; i++) {
      const bx = heatData[i * 3];
      const by = heatData[i * 3 + 1];
      const bw = heatData[i * 3 + 2];
      const wave = Math.sin(t * 2.2 + i * 1.3);
      if (wave < 0.15) continue;
      ctx.globalAlpha = wave * 0.22;
      ctx.fillRect(bx + round(wave * 5), by, bw, 1);
    }

    // Cairo Tower (cx=802) glowing revolving restaurant & spire beacon star-glint
    const p1 = 0.55 + 0.45 * Math.sin(t * 2.1);
    ctx.globalAlpha = p1 * 0.24;
    ctx.fillStyle = '#ffd275';
    ctx.fillRect(778, 104, 48, 17);
    ctx.globalAlpha = p1 * 0.78;
    ctx.fillStyle = '#fff5cc';
    const arm1 = 3 + round(p1 * 4);
    ctx.fillRect(802 - arm1, 72, arm1 * 2 + 1, 1);
    ctx.fillRect(802, 72 - arm1, 1, arm1 * 2 + 1);

    // Saladin Citadel & Mosque of Muhammad Ali dome + twin Ottoman minaret golden sparkles
    const p2 = 0.5 + 0.5 * Math.sin(t * 1.7 + 1.1);
    if (p2 > 0.3) {
      ctx.globalAlpha = p2 * 0.82;
      ctx.fillStyle = '#fff2ba';
      const arm2 = 2 + round(p2 * 3);
      // Left minaret (1030, 134)
      ctx.fillRect(1030 - arm2, 134, arm2 * 2 + 1, 1);
      ctx.fillRect(1030, 134 - arm2, 1, arm2 * 2 + 1);
      // Right minaret (1202, 134)
      ctx.fillRect(1202 - arm2, 134, arm2 * 2 + 1, 1);
      ctx.fillRect(1202, 134 - arm2, 1, arm2 * 2 + 1);
      // Central alabaster dome crescent (1116, 141)
      ctx.fillRect(1116 - arm2, 141, arm2 * 2 + 1, 1);
      ctx.fillRect(1116, 141 - arm2, 1, arm2 * 2 + 1);
    }
    ctx.globalAlpha = 1;
  }

  // 2. Turquoise water glints & tiny white-sailed Felucca gliding along the upper-right Nile bend
  function nileOasisBendAnim(ctx, t) {
    // Shimmering turquoise & golden sunset glints inside the diagonal Nile valley bend
    for (let i = 0; i < GLINT_COUNT; i++) {
      const x = nileGlintsData[i * 2];
      const y = nileGlintsData[i * 2 + 1];
      const phase = Math.sin(t * 2.4 + i * 0.91);
      if (phase < 0.32) continue;
      ctx.globalAlpha = phase * 0.72;
      ctx.fillStyle = (i % 4 === 0) ? '#fff2ba' : ((i % 2 === 0) ? '#9ae8f0' : '#ffd275');
      ctx.fillRect(x + round(phase * 2), y, 3 + round(phase * 5), 1);
    }
    ctx.globalAlpha = 1;

    // Tiny white-sailed Felucca gliding gently back and forth along the diagonal oasis valley bend
    const u = 0.5 + 0.42 * Math.sin(t * 0.14 + 0.6);
    const dir = Math.cos(t * 0.14 + 0.6) >= 0 ? 1 : -1;
    const fx = round(762 + u * 204);
    const fy = round(374 + u * 34 + Math.sin(t * 2.4) * 1);

    // Trailing pale turquoise wake ripples
    ctx.fillStyle = '#c4f0f5';
    for (let w = 0; w < 6; w++) {
      ctx.globalAlpha = 0.48 - w * 0.07;
      ctx.fillRect(fx - dir * (11 + w * 3), fy + 2 - round(dir * w * 0.35), 3, 1);
    }
    ctx.globalAlpha = 1;

    // Slender wooden felucca hull
    ctx.fillStyle = '#1f1410';
    ctx.fillRect(fx - 10, fy - 1, 20, 4);
    ctx.fillStyle = '#8c5330';
    ctx.fillRect(fx - 9, fy, 18, 2);
    ctx.fillStyle = '#d49a62';
    ctx.fillRect(fx - 7, fy, 14, 1);

    // Tall curved cream-white lateen sail (stacked Zero-GC pixel rows)
    const billow = round(Math.sin(t * 1.9));
    ctx.fillStyle = '#3b2418';
    ctx.fillRect(fx - dir, fy - 17, 1, 16);
    for (let row = 0; row < 15; row++) {
      const sy = fy - 17 + row;
      const frac = row / 15;
      const sw = Math.max(1, round(frac * 13));
      const sx = dir > 0
        ? fx - 2 - round(frac * 6) + billow
        : fx + 2 + round(frac * 6) - sw + billow;
      ctx.fillStyle = '#1f1410';
      ctx.fillRect(sx - 1, sy, sw + 2, 1);
      ctx.fillStyle = (row < 9) ? '#fff7e0' : '#f2dbb1';
      ctx.fillRect(sx, sy, sw, 1);
    }
    // Tiny crimson mast pennant
    ctx.fillStyle = '#c93832';
    ctx.fillRect(fx - dir + (dir > 0 ? -3 : 1), fy - 18, 3, 1);
  }

  // 3. LIVE Animated Desert Camel Caravan trekking slowly across the Giza Sahara dune ridge
  function camelCaravan(ctx, t) {
    const minX = -30;
    const span = 912;  // Let the fifth camel and its dust clear the east edge.
    const leadX = minX + round((t * 8.5) % span);

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 408, 756, 56);
    ctx.clip();

    // Robed Bedouin caravan guide walking ahead with wooden staff
    const gx = leadX + 20;
    const gy = duneY(gx);
    const gBob = round(Math.sin(t * 4.4) * 0.7);
    // Warm sand shadow beneath guide
    ctx.globalAlpha = 0.28;
    ctx.fillStyle = '#4f2c1a';
    ctx.fillRect(gx - 3, gy + 1, 8, 2);
    ctx.globalAlpha = 1;
    // Flowing dark indigo robe & sunlit cream keffiyeh headwrap
    ctx.fillStyle = '#241815';
    ctx.fillRect(gx - 1, gy - 11 + gBob, 4, 11);
    ctx.fillStyle = '#2e4a73';
    ctx.fillRect(gx, gy - 9 + gBob, 3, 7);
    ctx.fillStyle = '#faecc8';
    ctx.fillRect(gx - 1, gy - 12 + gBob, 4, 3);
    ctx.fillStyle = '#c93832';
    ctx.fillRect(gx, gy - 12 + gBob, 3, 1);
    // Walking staff
    ctx.fillStyle = '#5c3824';
    ctx.fillRect(gx + 4, gy - 10 + gBob, 1, 11);

    // 5 camels trekking in single file across the curved golden sand dune crest
    for (let c = 0; c < 5; c++) {
      const cx = leadX - c * 24;
      const cy = duneY(cx);
      const stride = Math.sin(t * 3.4 + c * 1.25);
      const legA = stride > 0 ? 1 : -1;
      const legB = -legA;

      // Subtle trailing dune-sand dust puff kicked up by hooves
      if (stride > 0.35) {
        ctx.globalAlpha = 0.35;
        ctx.fillStyle = '#ffe39c';
        ctx.fillRect(cx - 8, cy - 1, 3, 2);
      }

      // Soft contact shadow on the sunlit sand
      ctx.globalAlpha = 0.3;
      ctx.fillStyle = '#59321c';
      ctx.fillRect(cx - 7, cy + 1, 15, 2);
      ctx.globalAlpha = 1;

      // Camel silhouette outline & warm desert-tan body with sunset rim highlight
      ctx.fillStyle = '#2b1812';
      ctx.fillRect(cx - 7, cy - 10, 12, 5);
      ctx.fillRect(cx - 4, cy - 13, 6, 3); // hump
      // Graceful curved neck & raised head facing east
      ctx.fillRect(cx + 4, cy - 14, 3, 7);
      ctx.fillRect(cx + 5, cy - 15, 4, 3);
      // Warm sunlit camel coat & sunset rim
      ctx.fillStyle = '#a86b3a';
      ctx.fillRect(cx - 6, cy - 9, 10, 3);
      ctx.fillRect(cx - 3, cy - 12, 4, 2);
      ctx.fillStyle = '#f2c172';
      ctx.fillRect(cx - 6, cy - 10, 3, 1);
      ctx.fillRect(cx - 3, cy - 13, 3, 1);
      ctx.fillRect(cx + 5, cy - 15, 2, 1);

      // Colorful woven Egyptian saddle blanket (crimson, saffron, turquoise)
      ctx.fillStyle = (c % 3 === 0) ? '#c93832' : ((c % 3 === 1) ? '#f0b24a' : '#246b75');
      ctx.fillRect(cx - 4, cy - 11, 5, 3);
      ctx.fillStyle = '#ffe394';
      ctx.fillRect(cx - 3, cy - 10, 3, 1);

      // Animated four walking legs
      ctx.fillStyle = '#2b1812';
      ctx.fillRect(cx - 6 + legA, cy - 5, 1, 6);
      ctx.fillRect(cx - 3 + legB, cy - 5, 1, 6);
      ctx.fillRect(cx + 1 + legB, cy - 5, 1, 6);
      ctx.fillRect(cx + 4 + legA, cy - 5, 1, 6);

      // Lead rope linking camel to the one ahead
      ctx.fillStyle = '#5c3824';
      ctx.fillRect(cx + 8, cy - 11, 7, 1);
    }
    ctx.restore();
  }

  // 4. Swaying glowing hanging bazaar fanous lanterns in Khan el-Khalili & El Fishawi arches
  function hangingLanterns(ctx, t) {
    for (let i = 0; i < LANTERN_COUNT; i++) {
      const ax = lanternsData[i * 4];
      const ay = lanternsData[i * 4 + 1];
      const len = lanternsData[i * 4 + 2];
      const kind = lanternsData[i * 4 + 3];
      const sway = round(Math.sin(t * 1.85 + i * 1.15) * 1.6);
      const lx = ax + sway;
      const ly = ay + len;
      const pulse = 0.65 + 0.35 * Math.sin(t * 3.1 + i * 1.7);

      // Warm ambient pulsing glow halo (solid hex + globalAlpha, strict Zero-GC)
      ctx.globalAlpha = pulse * 0.26;
      ctx.fillStyle = (kind === 2) ? '#ff785a' : ((kind === 3) ? '#6be0e8' : '#ffd275');
      ctx.fillRect(lx - 7, ly - 3, 15, 17);
      ctx.globalAlpha = 1;

      // Dark hanging iron chain from arch soffit
      ctx.fillStyle = '#1f1410';
      ctx.fillRect(ax, ay, 1, len >> 1);
      ctx.fillRect(lx, ay + (len >> 1), 1, len - (len >> 1));

      // Pierced brass lantern body & conical cap
      ctx.fillStyle = '#1f1410';
      ctx.fillRect(lx - 3, ly, 7, 10);
      ctx.fillStyle = '#c7882c';
      ctx.fillRect(lx - 2, ly - 2, 5, 2);
      ctx.fillRect(lx - 1, ly + 10, 3, 2);

      // Glowing stained-glass core
      ctx.fillStyle = (kind === 0) ? '#ffd275'
        : ((kind === 1) ? '#ffae4d'
        : ((kind === 2) ? '#e84848' : '#42b8c2'));
      ctx.fillRect(lx - 2, ly + 1, 5, 8);
      ctx.fillStyle = (kind === 2) ? '#ffbd9e' : ((kind === 3) ? '#c4fafc' : '#fff7d1');
      ctx.fillRect(lx - 1, ly + 2, 3, 5);
    }
  }

  // 5. Octagonal souk courtyard desert fountain water shimmer & sparkling lotus spout droplets
  function fountainShimmer(ctx, t) {
    // Fountain prop anchored at (710, 592), basin surface y=558..570, lotus spout top y=540
    const cx = 710;
    // Animated arcing water droplets cascading from the hammered brass lotus chalice
    for (let i = 0; i < 6; i++) {
      const phase = (t * 2.6 + i * 0.34) % 1;
      const side = (i & 1) ? 1 : -1;
      const dx = round(side * (3 + phase * 10));
      const dy = round(-4 + phase * phase * 22);
      ctx.globalAlpha = 0.85 - phase * 0.45;
      ctx.fillStyle = (i % 3 === 0) ? '#ffffff' : '#b8f5fa';
      ctx.fillRect(cx + dx, 546 + dy, 2, 2);
    }
    // Rippling sunlit water glints inside the turquoise octagonal basin
    for (let i = 0; i < 6; i++) {
      const p = Math.sin(t * 3.0 + i * 1.25);
      if (p < 0.1) continue;
      const rx = cx - 22 + i * 9 + round(p * 2);
      const ry = 562 + (i % 3) * 3;
      ctx.globalAlpha = p * 0.78;
      ctx.fillStyle = (i % 2 === 0) ? '#ffffff' : '#ffe8b8';
      ctx.fillRect(rx, ry, 4 + round(p * 3), 1);
    }
    ctx.globalAlpha = 1;
  }

  // 6. Warm drifting golden desert dust motes & bazaar lantern embers in foreground
  function desertMotes(ctx, t) {
    for (let i = 0; i < MOTE_COUNT; i++) {
      const baseX = motesData[i * 3];
      const baseY = motesData[i * 3 + 1];
      const spd = motesData[i * 3 + 2];
      const x = round((baseX + t * spd) % 1280);
      const y = baseY + round(Math.sin(t * 1.7 + i * 1.45) * 5);
      const twinkle = 0.42 + 0.58 * Math.sin(t * 2.8 + i * 1.9);
      ctx.globalAlpha = twinkle * 0.76;
      ctx.fillStyle = (i % 3 === 0) ? '#fff2ba' : '#ffd275';
      ctx.fillRect(x, y, 2, 2);
    }
    ctx.globalAlpha = 1;
  }


  world.renderBehindEntities = function (ctx, t) {
    sunsetAndMonuments(ctx, t);
    nileOasisBendAnim(ctx, t);
    camelCaravan(ctx, t);
    hangingLanterns(ctx, t);
    const d=PC.DialogueSystem,id=d.active&&d.landmark.id;
    if(id==='citadel'||id==='plateau') {
      for(let i=0;i<12;i++){
        const x=id==='citadel'?1047+i*7:152+i*12;
        const y=id==='citadel'?297:364;
        if(Math.sin(t*4-i*.7)<0) continue;
        ctx.fillStyle='#ffbb53'; ctx.fillRect(x-2,y-4,5,7);
        ctx.fillStyle='#fff8b9'; ctx.fillRect(x-1,y-3,3,5);
      }
    }
  };

  world.renderAboveEntities = function (ctx, t, cfg, math, custom) {
    if (custom) return;
    fountainShimmer(ctx, t);
    desertMotes(ctx, t);
  };
})(window);
