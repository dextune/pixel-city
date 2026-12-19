/* Zero-GC Singapore live animations: neon Marina Bay reflections & glints,
   Spectra laser & light show beams + pulsing Supertree Grove canopies,
   rotating Singapore Flyer with 16 illuminated capsules, spouting Merlion
   fountain arc with splash ripples, lantern-lit Singapore River bumboat,
   and drifting tropical fireflies. */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const world = PC.Worlds.singapore;
  const round = Math.round;
  const sin = Math.sin;
  const cos = Math.cos;

  // Pre-allocated typed arrays (Zero-GC in animation loop)
  const GLINT_COUNT = 120;
  const glints = new Int16Array(GLINT_COUNT * 3);
  for (let i = 0; i < GLINT_COUNT; i++) {
    glints[i * 3] = 16 + round(PC.MathUtils.hash2D(i, 41) * 1248);
    glints[i * 3 + 1] = 362 + round(PC.MathUtils.hash2D(i, 73) * 118);
    glints[i * 3 + 2] = i % 3;
  }

  const FIREFLY_COUNT = 22;
  const fireflies = new Int16Array(FIREFLY_COUNT * 3);
  for (let i = 0; i < FIREFLY_COUNT; i++) {
    fireflies[i * 3] = round(PC.MathUtils.hash2D(i, 17) * 1280);
    fireflies[i * 3 + 1] = 516 + round(PC.MathUtils.hash2D(i, 59) * 184);
    fireflies[i * 3 + 2] = 7 + round(PC.MathUtils.hash2D(i, 91) * 11);
  }

  // 1. Neon magenta, cyan & gold Marina Bay water glints and reflections
  function bayGlints(ctx, t) {
    for (let i = 0; i < GLINT_COUNT; i++) {
      const x = glints[i * 3];
      const y = glints[i * 3 + 1];
      if (x > 576 && x < 684 && y > 446) continue;
      const phase = sin(t * 2.5 + i * 0.82);
      if (phase < 0.36) continue;
      const kind = glints[i * 3 + 2];
      ctx.fillStyle = kind === 0 ? '#4af0dc' : (kind === 1 ? '#ff70bf' : '#ffe38f');
      ctx.globalAlpha = phase * 0.78;
      ctx.fillRect(x + round(phase * 3), y, 4 + round(phase * 7), 1);
    }
    ctx.globalAlpha = 1;
  }

  // 2. Spectra Marina Bay Sands Laser & Light Show + Pulsing Supertree & Helix Lights
  function spectraLightShow(ctx, t) {
    const lut = PC.ColorUtils.HUE_LUT_BRIGHT_64;
    // 3 sweeping Spectra laser beams radiating into the twilight sky from Marina Bay Sands SkyPark
    for (let b = 0; b < 3; b++) {
      const originX = b === 0 ? 404 : (b === 1 ? 484 : 566);
      const originY = 112;
      const sweep = sin(t * (0.45 + b * 0.12) + b * 1.9) * 0.48 + (b - 1) * 0.22;
      const lutIdx = ((round(t * 6 + b * 19) % 64) + 64) & 63;
      ctx.fillStyle = lut[lutIdx];
      // Crisp pixel-stepped light cone rising upward toward y=0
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

    // Pulsing bioluminescent orchid-magenta & cyan-teal light waves on the 3 Supertrees
    const pulse = 0.5 + 0.5 * sin(t * 2.2);
    ctx.globalAlpha = 0.24 + pulse * 0.38;
    ctx.fillStyle = '#ff70bf';
    ctx.fillRect(876, 167, 60, 4);
    ctx.fillRect(938, 121, 80, 5);
    ctx.fillRect(1016, 171, 56, 4);

    ctx.globalAlpha = 0.24 + (1 - pulse) * 0.42;
    ctx.fillStyle = '#3de0c8';
    ctx.fillRect(884, 172, 44, 3);
    ctx.fillRect(948, 127, 60, 4);
    ctx.fillRect(1024, 176, 40, 3);

    // Travelling neon light bead racing along the OCBC Skyway & Helix Bridge
    ctx.globalAlpha = 0.85;
    const skywayX = 910 + round(((t * 32) % 130));
    ctx.fillStyle = '#aefcf2';
    ctx.fillRect(skywayX, 240, 6, 3);
    const helixX = 838 + round(((t * 48) % 224));
    ctx.fillStyle = '#ff85c9';
    ctx.fillRect(helixX, 330 + round(sin((helixX - 836) * 0.085) * 10), 6, 3);
    ctx.globalAlpha = 1;
  }

  // 3. Giant Rotating Singapore Flyer (cx=1150, cy=218, r=76) with 16 illuminated capsules
  function singaporeFlyer(ctx, t) {
    const cx = 1150;
    const cy = 218;
    const r = 74;
    const innerR = 66;
    const rot = t * 0.14;
    const TWO_PI = Math.PI * 2;

    // Outer & inner luminous steel wheel rims (160 crisp continuous pixel steps, Zero-GC)
    ctx.fillStyle = '#101624';
    for (let i = 0; i < 160; i++) {
      const a = (TWO_PI * i) / 160;
      const rx = cx + round(cos(a) * r);
      const ry = cy + round(sin(a) * r);
      ctx.fillRect(rx - 1, ry - 1, 3, 3);
    }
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

    // 16 radial tension spoke cables + 16 hanging illuminated glass capsules
    for (let i = 0; i < 16; i++) {
      const a = rot + (TWO_PI * i) / 16;
      const ca = cos(a);
      const sa = sin(a);
      // Pixel-stepped radial spoke from hub to rim
      ctx.fillStyle = '#7e93ad';
      ctx.globalAlpha = 0.55;
      for (let s = 1; s < 12; s++) {
        const d = s * 6;
        ctx.fillRect(cx + round(ca * d), cy + round(sa * d), 1, 1);
      }
      ctx.globalAlpha = 1;
      // Illuminated glass capsule perched on outer rim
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

  // 4. Spouting Merlion Fountain arcing sparkling water droplets into Marina Bay
  function merlionFountain(ctx, t) {
    // Origin: Merlion's open mouth at (634, 412), landing on Marina Bay at (694, 466)
    const ox = 634;
    const oy = 412;
    for (let i = 0; i < 24; i++) {
      const u = (i / 24 + t * 0.95) % 1;
      const px = round(ox + u * 62);
      const py = round(oy - sin(u * Math.PI) * 14 + u * u * 54);
      const w = u < 0.25 ? 3 : (u < 0.75 ? 4 : 3);
      ctx.fillStyle = (i & 1) ? '#ffffff' : '#9cfcf0';
      ctx.globalAlpha = 0.92 - u * 0.25;
      ctx.fillRect(px, py, w, 2);
      // Secondary spray mist trailing slightly beneath main arc
      ctx.fillStyle = '#3de0c8';
      ctx.globalAlpha = 0.55 * (1 - u * 0.5);
      ctx.fillRect(px - 1, py + 2 + (i & 1), 2, 2);
    }

    // Expanding concentric splash ripples & white spray plume at impact point (696, 466)
    const sx = 696;
    const sy = 466;
    for (let r = 0; r < 3; r++) {
      const phase = (t * 1.4 + r * 0.33) % 1;
      const rad = round(4 + phase * 18);
      ctx.globalAlpha = (1 - phase) * 0.78;
      ctx.fillStyle = r === 0 ? '#ffffff' : '#6ef5e3';
      ctx.fillRect(sx - rad, sy, rad * 2, 1);
      ctx.fillRect(sx - round(rad * 0.7), sy - 2, round(rad * 1.4), 1);
      ctx.fillRect(sx - round(rad * 0.7), sy + 2, round(rad * 1.4), 1);
    }
    // Dancing splash crest droplets
    ctx.globalAlpha = 0.9;
    ctx.fillStyle = '#ffffff';
    for (let d = 0; d < 5; d++) {
      const hop = sin(t * 7.5 + d * 1.4);
      if (hop > 0) {
        ctx.fillRect(sx - 6 + d * 3, sy - 2 - round(hop * 5), 2, 2);
      }
    }
    ctx.globalAlpha = 1;
  }

  // 5. Traditional Singapore River Bumboat with glowing red-and-gold lanterns
  function drawBumboat(ctx, x, y, dir, speedAmp, t) {
    // Trailing cyan-white wake on Marina Bay
    ctx.fillStyle = '#9cfcf0';
    for (let i = 0; i < 20; i++) {
      const dist = 34 + i * 3;
      ctx.globalAlpha = speedAmp * (0.64 - i * 0.028);
      ctx.fillRect(x - dir * dist, y + 4 + round(sin(i * 1.9 + t * 5.8) * 2), 6, 1);
    }
    ctx.globalAlpha = 1;
    // Dark outline & warm teak wooden bumboat hull
    ctx.fillStyle = '#101624';
    ctx.fillRect(x - 32, y - 5, 64, 11);
    ctx.fillStyle = '#6e4326';
    ctx.fillRect(x - 30, y - 1, 60, 6);
    ctx.fillStyle = '#9e6238';
    ctx.fillRect(x - 29, y - 4, 58, 3);
    // Traditional painted bumboat eye on the prow
    const prowX = dir > 0 ? x + 22 : x - 26;
    ctx.fillStyle = '#eef2f5';
    ctx.fillRect(prowX, y - 2, 4, 3);
    ctx.fillStyle = '#101624';
    ctx.fillRect(prowX + 1, y - 1, 2, 2);
    // Arched traditional wooden passenger canopy
    ctx.fillStyle = '#101624';
    ctx.fillRect(x - 20, y - 13, 40, 9);
    ctx.fillStyle = '#854c29';
    ctx.fillRect(x - 19, y - 12, 38, 3);
    ctx.fillStyle = '#ffcf78';
    for (let wx = -15; wx <= 11; wx += 8) {
      ctx.fillRect(x + wx, y - 9, 5, 4);
    }
    // Glowing red-and-gold hanging river lanterns along the eaves!
    for (let lx = -16; lx <= 16; lx += 8) {
      ctx.fillStyle = '#e8384a';
      ctx.fillRect(x + lx - 1, y - 10, 3, 4);
      ctx.fillStyle = '#ffe594';
      ctx.fillRect(x + lx, y - 9, 1, 2);
    }
    // Shimmering red & gold lantern reflections in Marina Bay below hull
    for (let j = 0; j < 5; j++) {
      ctx.globalAlpha = 0.36 - j * 0.055;
      ctx.fillStyle = j % 2 ? '#ffe38f' : '#e8384a';
      ctx.fillRect(x - 26 + round(sin(j + t * 4.5) * 4), y + 7 + j * 2, 52 - j * 4, 1);
    }
    ctx.globalAlpha = 1;
  }

  function riverBumboats(ctx, t) {
    // Traditional wooden Bumboat cruising west of the Merlion Viewing Pier
    const a1 = t * 0.08 + 0.6;
    const x1 = 310 + round(210 * cos(a1));
    const y1 = 436 + round(1.1 * sin(t * 2.2));
    const dir1 = sin(a1) < 0 ? 1 : -1;
    drawBumboat(ctx, x1, y1, dir1, Math.abs(sin(a1)), t);

    // Second traditional Bumboat cruising east past ArtScience Museum & Helix Bridge
    const a2 = t * 0.075 + 2.4;
    const x2 = 970 + round(205 * cos(a2));
    const y2 = 430 + round(1.1 * sin(t * 2.4 + 1.2));
    const dir2 = sin(a2) < 0 ? 1 : -1;
    drawBumboat(ctx, x2, y2, dir2, Math.abs(sin(a2)), t);

    // Sleek neon-lit Marina Bay electric water taxi gliding across upper bay
    const span = 1380;
    const tx = -60 + round((t * 32 + 340) % span);
    const ty = 388 + round(sin(t * 2.9) * 0.8);
    ctx.fillStyle = '#6ef5e3';
    for (let i = 0; i < 12; i++) {
      ctx.globalAlpha = 0.48 - i * 0.036;
      ctx.fillRect(tx - 22 - i * 3, ty + 3 + (i & 1), 5, 1);
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#101624';
    ctx.fillRect(tx - 18, ty - 4, 36, 7);
    ctx.fillStyle = '#eef2f5';
    ctx.fillRect(tx - 17, ty - 3, 34, 3);
    ctx.fillStyle = '#3de0c8';
    ctx.fillRect(tx - 16, ty, 32, 2);
    ctx.fillStyle = '#ffe38f';
    ctx.fillRect(tx - 8, ty - 5, 16, 2);
  }

  // 6. Gentle glowing tropical fireflies & lantern sparkles drifting over boardwalk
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
    bayGlints(ctx, t);
    spectraLightShow(ctx, t);
    singaporeFlyer(ctx, t);
    riverBumboats(ctx, t);
    merlionFountain(ctx, t);
  };

  world.renderAboveEntities = function (ctx, t, cfg, math, custom) {
    if (custom) return;
    tropicalFireflies(ctx, t);
  };
})(window);
