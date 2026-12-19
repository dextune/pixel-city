/* Zero-GC Singapore Gardens by the Bay live animations:
   1. Spectra Marina Bay Sands laser beams + pulsing bioluminescent Supertree
      canopies & animated light waves running up the 3 giant Supertree trunks
   2. Tiny animated crowd figures strolling high along the curved OCBC Skyway
   3. Continuous 160-step rotating Singapore Flyer (cx=1140, cy=215, r=76) + 16 capsules
   4. Right-midground Marina Bay crescent cove glints & lantern-lit bumboat
   5. Spouting white Merlion fountain arc into the crescent cove + splash ripples
   6. Swimming golden-orange koi & pulsing cyan ripples in both foreground lotus ponds
   7. Glowing tropical fireflies drifting across the botanical park (above entities) */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const world = PC.Worlds.singapore;
  const round = Math.round;
  const sin = Math.sin;
  const cos = Math.cos;
  const TWO_PI = Math.PI * 2;

  // Pre-allocated typed arrays (Strict Zero-GC in animation loop)
  // Right crescent cove water glints strictly inside x=855..1270, y=384..504
  const COVE_GLINT_COUNT = 64;
  const coveGlints = new Int16Array(COVE_GLINT_COUNT * 3);
  for (let i = 0; i < COVE_GLINT_COUNT; i++) {
    const gy = 385 + round(PC.MathUtils.hash2D(i, 73) * 114);
    // Keep strictly east of the diagonal crescent shoreline
    const minX = gy < 416 ? 856 : (gy < 448 ? 892 : (gy < 478 ? 954 : 1044));
    const gx = minX + round(PC.MathUtils.hash2D(i, 41) * (1268 - minX));
    coveGlints[i * 3] = gx;
    coveGlints[i * 3 + 1] = gy;
    coveGlints[i * 3 + 2] = i % 3;
  }

  // Tiny animated OCBC Skyway walkers (14 people strolling high between the 3 giant Supertrees!)
  const SKYWAY_COUNT = 14;
  const skywayWalkers = new Int16Array(SKYWAY_COUNT * 4);
  for (let i = 0; i < SKYWAY_COUNT; i++) {
    skywayWalkers[i * 4] = round(PC.MathUtils.hash2D(i, 13) * 470);   // start offset 0..470
    skywayWalkers[i * 4 + 1] = (i & 1) ? 1 : -1;                      // direction
    skywayWalkers[i * 4 + 2] = 8 + (i % 5) * 2;                       // speed px/s
    skywayWalkers[i * 4 + 3] = i % 4;                                 // jacket color index
  }

  // Swimming Koi in the two foreground tropical Lotus & Koi Ponds (6 koi per pond = 12)
  const KOI_COUNT = 12;
  const koiData = new Int16Array(KOI_COUNT * 5);
  for (let i = 0; i < KOI_COUNT; i++) {
    const leftPond = i < 6;
    const cx = leftPond ? 285 : 740;
    const cy = leftPond ? 571 : 568;
    const ox = round((PC.MathUtils.hash2D(i, 19) - 0.5) * 90);
    const oy = round((PC.MathUtils.hash2D(i, 37) - 0.5) * 22);
    koiData[i * 5] = cx + ox;
    koiData[i * 5 + 1] = cy + oy;
    koiData[i * 5 + 2] = 16 + (i % 4) * 6; // orbit rx
    koiData[i * 5 + 3] = 5 + (i % 3) * 2;  // orbit ry
    koiData[i * 5 + 4] = i % 3;            // koi color (gold/vermilion/pearl)
  }

  // Glowing tropical fireflies drifting over the botanical park (renderAboveEntities)
  const FIREFLY_COUNT = 26;
  const fireflies = new Int16Array(FIREFLY_COUNT * 3);
  for (let i = 0; i < FIREFLY_COUNT; i++) {
    fireflies[i * 3] = round(PC.MathUtils.hash2D(i, 17) * 1280);
    fireflies[i * 3 + 1] = 456 + round(PC.MathUtils.hash2D(i, 59) * 238);
    fireflies[i * 3 + 2] = 7 + round(PC.MathUtils.hash2D(i, 91) * 11);
  }

  // Static Supertree specs [cx, topY, baseY, canopyW, trunkW]
  const SUPERTREE_SPECS = [
    190, 200, 495, 68, 19,
    415, 156, 495, 86, 24,
    680, 188, 495, 74, 21
  ];

  // Identical catenary height formula as backdrop.js for exact OCBC Skyway alignment
  function skywayY(x) {
    if (x <= 415) {
      const u = (x - 190) / 225;
      return 298 + (286 - 298) * u + sin(u * Math.PI) * 20;
    }
    const u = (x - 415) / 265;
    return 286 + (294 - 286) * u + sin(u * Math.PI) * 20;
  }

  // 1. Spectra Marina Bay Sands Lasers + Pulsing Bioluminescent Supertree Canopies & Trunk Light Waves
  function spectraAndSupertrees(ctx, t) {
    const lut = PC.ColorUtils.HUE_LUT_BRIGHT_64;

    // 3 sweeping Spectra laser beams radiating into the twilight sky from Marina Bay Sands SkyPark (y=108 -> y=0)
    for (let b = 0; b < 3; b++) {
      const originX = b === 0 ? 558 : (b === 1 ? 652 : 746);
      const originY = 108;
      const sweep = sin(t * (0.44 + b * 0.11) + b * 1.9) * 0.46 + (b - 1) * 0.22;
      const lutIdx = ((round(t * 6 + b * 19) % 64) + 64) & 63;
      ctx.fillStyle = lut[lutIdx];
      for (let step = 0; step < 26; step++) {
        const dist = 4 + step * 4;
        const bx = round(originX + sin(sweep) * dist);
        const by = round(originY - cos(sweep) * dist);
        if (by < 0) break;
        const w = 2 + (step >> 2);
        ctx.globalAlpha = 0.28 * (1 - step / 28);
        ctx.fillRect(bx - (w >> 1), by, w, 4);
      }
    }

    // Pulsing bioluminescent Supertree canopies & animated light waves running UP the 3 giant trunks!
    for (let s = 0; s < 3; s++) {
      const idx = s * 5;
      const cx = SUPERTREE_SPECS[idx];
      const topY = SUPERTREE_SPECS[idx + 1];
      const baseY = SUPERTREE_SPECS[idx + 2];
      const canopyW = SUPERTREE_SPECS[idx + 3];
      const trunkW = SUPERTREE_SPECS[idx + 4];
      const phase = s * 1.45;
      const pulse = 0.5 + 0.5 * sin(t * 2.1 + phase);

      // Pulsing orchid-magenta upper canopy glow
      ctx.globalAlpha = 0.22 + pulse * 0.42;
      ctx.fillStyle = '#ff70bf';
      ctx.fillRect(cx - canopyW + 6, topY + 2, canopyW * 2 - 12, 4);
      ctx.fillRect(cx - round(canopyW * 0.56), topY + 18, round(canopyW * 1.12), 3);

      // Alternating electric-cyan inner throat & rib pulse
      ctx.globalAlpha = 0.22 + (1 - pulse) * 0.44;
      ctx.fillStyle = '#3de0c8';
      ctx.fillRect(cx - round(canopyW * 0.8), topY + 9, round(canopyW * 1.6), 3);
      ctx.fillRect(cx - round(canopyW * 0.36), topY + 28, round(canopyW * 0.72), 3);

      // 3 rising bioluminescent light-wave rings climbing smoothly UP the giant Supertree trunk!
      const trunkTop = topY + 52;
      const trunkSpan = baseY - 14 - trunkTop;
      for (let wv = 0; wv < 3; wv++) {
        const u = (t * 0.42 + wv * 0.333 + s * 0.21) % 1;
        const wy = round(baseY - 14 - u * trunkSpan);
        const halfW = round(trunkW * (0.58 + (1 - u) * 0.42));
        const glow = sin(u * Math.PI);
        ctx.globalAlpha = 0.25 + glow * 0.58;
        ctx.fillStyle = ((wv + s) & 1) ? '#52f5e0' : '#ff85c9';
        ctx.fillRect(cx - halfW + 1, wy, halfW * 2 - 2, 3);
        ctx.globalAlpha = 0.16 + glow * 0.34;
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(cx - (halfW >> 1), wy + 1, halfW, 1);
      }

      // Sparkling bioluminescent vine firefly twinkles along canopy fringe
      ctx.globalAlpha = 0.75;
      for (let v = -2; v <= 2; v++) {
        const tw = sin(t * 3.8 + s * 2.1 + v * 1.7);
        if (tw > 0.35) {
          ctx.fillStyle = (v & 1) ? '#aefcf2' : '#ffd1eb';
          ctx.fillRect(cx + v * round(canopyW * 0.32), topY + 20 + round(tw * 10), 2, 2);
        }
      }
    }

    // Travelling neon energy pulse gliding along the OCBC Skyway handrail
    const beamX = 196 + round(((t * 58) % 476));
    const beamY = round(skywayY(beamX));
    ctx.globalAlpha = 0.85;
    ctx.fillStyle = '#aefcf2';
    ctx.fillRect(beamX, beamY - 6, 8, 2);
    ctx.fillStyle = '#ff85c9';
    ctx.fillRect(beamX - 4, beamY + 4, 6, 2);
    ctx.globalAlpha = 1;
  }

  // 2. Tiny Animated Crowd Figures Walking High in the Air Along the Curved OCBC Skyway
  function skywayCrowd(ctx, t) {
    const span = 472; // x=196..668
    for (let i = 0; i < SKYWAY_COUNT; i++) {
      const idx = i * 4;
      const startOff = skywayWalkers[idx];
      const dir = skywayWalkers[idx + 1];
      const spd = skywayWalkers[idx + 2];
      const colKind = skywayWalkers[idx + 3];
      let rel = (startOff + dir * t * spd) % span;
      if (rel < 0) rel += span;
      const wx = 196 + round(rel);
      const wy = round(skywayY(wx));
      const bob = (round(t * 6 + i) & 1);

      // Tiny crisp 16-bit silhouette figure (head + lit shirt + tiny legs) on the Skyway deck
      ctx.fillStyle = '#101624';
      ctx.fillRect(wx - 1, wy - 7 - bob, 3, 7);
      ctx.fillStyle = '#f2caa2';
      ctx.fillRect(wx, wy - 7 - bob, 2, 2);
      ctx.fillStyle = colKind === 0 ? '#ff7abf' : (colKind === 1 ? '#52ebdc' : (colKind === 2 ? '#ffe38f' : '#eef2f5'));
      ctx.fillRect(wx, wy - 5 - bob, 2, 3);
    }
  }

  // 3. Giant Continuous 160-Step Rotating Singapore Flyer (cx=1140, cy=215, r=76) + 16 Capsules
  function singaporeFlyer(ctx, t) {
    const cx = 1140;
    const cy = 215;
    const r = 76;
    const innerR = 68;
    const rot = t * 0.14;

    // Outer dark ink silhouette ring (160 continuous pixel steps)
    ctx.fillStyle = '#101624';
    for (let i = 0; i < 160; i++) {
      const a = (TWO_PI * i) / 160;
      const rx = cx + round(cos(a) * r);
      const ry = cy + round(sin(a) * r);
      ctx.fillRect(rx - 1, ry - 1, 3, 3);
    }
    // Luminous steel outer rim & alternating orchid/cyan inner neon ring
    for (let i = 0; i < 160; i++) {
      const a = (TWO_PI * i) / 160;
      const rx = cx + round(cos(a) * r);
      const ry = cy + round(sin(a) * r);
      ctx.fillStyle = '#dce6f2';
      ctx.fillRect(rx, ry, 2, 2);
      const ix = cx + round(cos(a) * innerR);
      const iy = cy + round(sin(a) * innerR);
      ctx.fillStyle = ((i >> 2) & 1) ? '#3de0c8' : '#e856a8';
      ctx.fillRect(ix, iy, 1, 1);
    }

    // 16 radial tension spoke cables + 16 illuminated glass capsules
    for (let i = 0; i < 16; i++) {
      const a = rot + (TWO_PI * i) / 16;
      const ca = cos(a);
      const sa = sin(a);
      ctx.fillStyle = '#7e93ad';
      ctx.globalAlpha = 0.55;
      for (let s = 1; s < 12; s++) {
        const d = s * 6;
        ctx.fillRect(cx + round(ca * d), cy + round(sa * d), 1, 1);
      }
      ctx.globalAlpha = 1;
      const gx = cx + round(ca * (r + 3));
      const gy = cy + round(sa * (r + 3));
      ctx.fillStyle = '#101624';
      ctx.fillRect(gx - 4, gy - 3, 8, 6);
      ctx.fillStyle = '#eef2f5';
      ctx.fillRect(gx - 3, gy - 2, 6, 4);
      ctx.fillStyle = (i % 3 === 0) ? '#ffe38f' : ((i % 3 === 1) ? '#52ebdc' : '#ff94cf');
      ctx.fillRect(gx - 2, gy - 1, 4, 2);
    }

    // Glowing central Flyer axle hub
    ctx.fillStyle = '#101624';
    ctx.fillRect(cx - 5, cy - 5, 10, 10);
    ctx.fillStyle = '#e856a8';
    ctx.fillRect(cx - 4, cy - 4, 8, 8);
    ctx.fillStyle = '#ffe594';
    ctx.fillRect(cx - 2, cy - 2, 4, 4);
  }

  // 4. Right Marina Bay Crescent Cove Water Glints & Lantern-Lit Bumboat
  function rightCoveAndBumboat(ctx, t) {
    // Shimmering neon reflections strictly inside the right crescent cove
    for (let i = 0; i < COVE_GLINT_COUNT; i++) {
      const gx = coveGlints[i * 3];
      const gy = coveGlints[i * 3 + 1];
      // Skip directly over the Merlion promontory stone footprint
      if (gx > 946 && gx < 1014 && gy > 452 && gy < 486) continue;
      const phase = sin(t * 2.6 + i * 0.85);
      if (phase < 0.34) continue;
      const kind = coveGlints[i * 3 + 2];
      ctx.fillStyle = kind === 0 ? '#4af0dc' : (kind === 1 ? '#ff70bf' : '#ffe38f');
      ctx.globalAlpha = phase * 0.78;
      ctx.fillRect(gx + round(phase * 3), gy, 4 + round(phase * 6), 1);
    }
    ctx.globalAlpha = 1;

    // Traditional wooden Singapore River Bumboat with glowing red-and-gold lanterns gliding across right cove!
    const angle = t * 0.11 + 0.8;
    const x = 1152 + round(74 * cos(angle));
    const y = 446 + round(1.2 * sin(t * 2.3));
    const dir = sin(angle) < 0 ? 1 : -1;
    const speedAmp = Math.abs(sin(angle));

    // Trailing cyan-white wake
    ctx.fillStyle = '#9cfcf0';
    for (let i = 0; i < 16; i++) {
      const dist = 28 + i * 3;
      ctx.globalAlpha = speedAmp * (0.62 - i * 0.034);
      ctx.fillRect(x - dir * dist, y + 4 + round(sin(i * 1.9 + t * 5.8) * 2), 5, 1);
    }
    ctx.globalAlpha = 1;
    // Teak wooden bumboat hull & painted traditional eye
    ctx.fillStyle = '#101624';
    ctx.fillRect(x - 28, y - 4, 56, 10);
    ctx.fillStyle = '#6e4326';
    ctx.fillRect(x - 26, y, 52, 5);
    ctx.fillStyle = '#9e6238';
    ctx.fillRect(x - 25, y - 3, 50, 3);
    const prowX = dir > 0 ? x + 18 : x - 22;
    ctx.fillStyle = '#eef2f5';
    ctx.fillRect(prowX, y - 1, 4, 3);
    ctx.fillStyle = '#101624';
    ctx.fillRect(prowX + 1, y, 2, 2);
    // Arched passenger canopy & glowing red-and-gold hanging river lanterns
    ctx.fillStyle = '#101624';
    ctx.fillRect(x - 18, y - 12, 36, 9);
    ctx.fillStyle = '#854c29';
    ctx.fillRect(x - 17, y - 11, 34, 3);
    ctx.fillStyle = '#ffcf78';
    for (let wx = -13; wx <= 9; wx += 7) {
      ctx.fillRect(x + wx, y - 8, 4, 4);
    }
    for (let lx = -14; lx <= 14; lx += 7) {
      ctx.fillStyle = '#e8384a';
      ctx.fillRect(x + lx - 1, y - 9, 3, 4);
      ctx.fillStyle = '#ffe594';
      ctx.fillRect(x + lx, y - 8, 1, 2);
    }
    // Shimmering red & gold lantern reflections beneath hull
    for (let j = 0; j < 4; j++) {
      ctx.globalAlpha = 0.38 - j * 0.07;
      ctx.fillStyle = j % 2 ? '#ffe38f' : '#e8384a';
      ctx.fillRect(x - 22 + round(sin(j + t * 4.5) * 3), y + 7 + j * 2, 44 - j * 4, 1);
    }
    ctx.globalAlpha = 1;
  }

  // 5. Spouting Merlion Fountain Arc into Right Marina Bay Cove + Splash Ripples
  function merlionFountain(ctx, t) {
    // Origin: Merlion open mouth at (998, 422), landing in crescent cove at (1062, 472)
    const ox = 998;
    const oy = 422;
    for (let i = 0; i < 24; i++) {
      const u = (i / 24 + t * 0.96) % 1;
      const px = round(ox + u * 64);
      const py = round(oy - sin(u * Math.PI) * 14 + u * u * 50);
      const w = u < 0.25 ? 3 : (u < 0.75 ? 4 : 3);
      ctx.fillStyle = (i & 1) ? '#ffffff' : '#9cfcf0';
      ctx.globalAlpha = 0.92 - u * 0.24;
      ctx.fillRect(px, py, w, 2);
      ctx.fillStyle = '#3de0c8';
      ctx.globalAlpha = 0.56 * (1 - u * 0.5);
      ctx.fillRect(px - 1, py + 2 + (i & 1), 2, 2);
    }
    // Concentric expanding splash ripples & spray droplets at (1062, 472)
    const sx = 1062;
    const sy = 472;
    for (let r = 0; r < 3; r++) {
      const phase = (t * 1.45 + r * 0.33) % 1;
      const rad = round(4 + phase * 16);
      ctx.globalAlpha = (1 - phase) * 0.78;
      ctx.fillStyle = r === 0 ? '#ffffff' : '#6ef5e3';
      ctx.fillRect(sx - rad, sy, rad * 2, 1);
      ctx.fillRect(sx - round(rad * 0.7), sy - 2, round(rad * 1.4), 1);
      ctx.fillRect(sx - round(rad * 0.7), sy + 2, round(rad * 1.4), 1);
    }
    ctx.globalAlpha = 0.9;
    ctx.fillStyle = '#ffffff';
    for (let d = 0; d < 5; d++) {
      const hop = sin(t * 7.6 + d * 1.4);
      if (hop > 0) {
        ctx.fillRect(sx - 6 + d * 3, sy - 2 - round(hop * 5), 2, 2);
      }
    }
    ctx.globalAlpha = 1;
  }

  // 6. Glowing Koi & Expanding Lotus Pond Ripples in Both Foreground Garden Ponds
  function lotusKoiPondsLive(ctx, t) {
    // Swimming golden, vermilion & pearl koi weaving gently beneath the water surface
    for (let i = 0; i < KOI_COUNT; i++) {
      const idx = i * 5;
      const ox = koiData[idx];
      const oy = koiData[idx + 1];
      const rx = koiData[idx + 2];
      const ry = koiData[idx + 3];
      const kind = koiData[idx + 4];
      const ang = t * (0.42 + (i % 3) * 0.12) * ((i & 1) ? 1 : -1) + i * 1.3;
      const kx = ox + round(cos(ang) * rx);
      const ky = oy + round(sin(ang) * ry);
      const dx = -sin(ang) * ((i & 1) ? 1 : -1);
      const tailOff = dx >= 0 ? -3 : 3;

      ctx.globalAlpha = 0.88;
      ctx.fillStyle = kind === 0 ? '#ff9d3b' : (kind === 1 ? '#ff5940' : '#fff5e0');
      ctx.fillRect(kx - 2, ky - 1, 5, 2);
      ctx.fillStyle = '#ffe594';
      ctx.fillRect(kx + tailOff, ky + round(sin(t * 7 + i)), 2, 1);
    }

    // Gentle expanding cyan & orchid bioluminescent water ripples across both ponds
    for (let r = 0; r < 6; r++) {
      const isLeft = r < 3;
      const rx = isLeft ? (234 + r * 50) : (692 + (r - 3) * 48);
      const ry = isLeft ? (564 + (r & 1) * 14) : (562 + (r & 1) * 14);
      const phase = (t * 0.65 + r * 0.31) % 1;
      const rad = round(3 + phase * 14);
      ctx.globalAlpha = (1 - phase) * 0.56;
      ctx.fillStyle = (r & 1) ? '#ff94cf' : '#52f5e0';
      ctx.fillRect(rx - rad, ry, rad * 2, 1);
      ctx.fillRect(rx - (rad >> 1), ry - 2, rad, 1);
      ctx.fillRect(rx - (rad >> 1), ry + 2, rad, 1);
    }
    ctx.globalAlpha = 1;
  }

  // 7. Glowing Tropical Fireflies Drifting Over Foreground Botanical Park
  function tropicalFireflies(ctx, t) {
    for (let i = 0; i < FIREFLY_COUNT; i++) {
      const baseX = fireflies[i * 3];
      const baseY = fireflies[i * 3 + 1];
      const spd = fireflies[i * 3 + 2];
      const x = round((baseX + t * spd) % 1280);
      const y = baseY + round(sin(t * 1.9 + i * 1.3) * 6);
      const glow = 0.35 + 0.65 * (0.5 + 0.5 * sin(t * 3.4 + i * 1.7));
      ctx.globalAlpha = glow;
      ctx.fillStyle = (i % 3 === 0) ? '#ffe88a' : ((i % 3 === 1) ? '#5ef5de' : '#ff94cf');
      ctx.fillRect(x, y, 2, 2);
    }
    ctx.globalAlpha = 1;
  }

  world.renderBehindEntities = function (ctx, t) {
    rightCoveAndBumboat(ctx, t);
    spectraAndSupertrees(ctx, t);
    skywayCrowd(ctx, t);
    singaporeFlyer(ctx, t);
    merlionFountain(ctx, t);
    lotusKoiPondsLive(ctx, t);
  };

  world.renderAboveEntities = function (ctx, t, cfg, math, custom) {
    if (custom) return;
    tropicalFireflies(ctx, t);
  };
})(window);
