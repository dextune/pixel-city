/* ==========================================================================
   World Pack: Machu Picchu, Peru — backdrop-pass3.js (Postcard v2)
   - Registers SceneComposer.defineBackdrop('machu-picchu', ...) across 3 passes
   - Calls Pass 1 (Andean sky & Huayna Picchu), Pass 2 (terraces & backdrop
     citadel), and Pass 3 (Foreground Citadel, Sacred Plaza & Hero Boulders):
     1. Central Ruined Sacred Plaza & Temples (x=440..985, y=335..535)
        - Sunlit sandy-ochre Sacred Courtyard floor (x=475..935, y=408..518)
        - Rear monumental ruined dry-stone granite walls (x=462..835, y=338..442)
          with Temple of the Three Windows & Principal Temple niches
        - West Terrace walkable ledge (x=335..505, y=380..462) & steps
        - East Citadel Terrace walk (x=885..1265, y=428..536)
        - Overlook Stone Steps (x=905..1035, y=508..558)
        - Panoramic Overlook Trail (x=520..1240, y=542..594, y<=592 kept clear)
     2. Massive Foreground Mossy Granite Boulders & Andean Grass Ridge
        (y=568..720) sculpted with ShaderKit fbm2/ridge2 2x2 pixel clusters:
        - Left rugged boulder cluster & mossy crags (x=0..495, y=555..720)
        - Hero center jagged triangular granite crag (x=495..780, y=592..720)
        - Right boulders & golden-green Andean grass slope (x=785..1280, y=592..720)
          with crisp pixel grass blades and wild Andean orchids/bromeliads
   - Strict Zero-GC, integer pixel coordinates, pure hex palette tokens.
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity = global.PixelCity || {};
  const SK = PC.ShaderKit;
  const hash2D = PC.MathUtils.hash2D;
  const bayerAt = SK.bayerAt;
  const fbm2 = SK.fbm2;
  const ridge2 = SK.ridge2;
  const clamp = SK.clamp;
  const floor = Math.floor;
  const round = Math.round;
  const min = Math.min;
  const max = Math.max;
  const sin = Math.sin;
  const cos = Math.cos;

  const W = 1280;
  const H = 720;

  // Hoisted hex palette constants (Zero-GC, no alpha strings)
  const PAL = {
    ink: '#1f1d20',

    // Sacred Courtyard sunlit sandy-ochre earth & worn flags
    sandShadow: '#9e845c',
    sandShade: '#b89b6e',
    sandWarm: '#d4b886',
    sandMid: '#e6cfa2',
    sandBright: '#f2e2c0',
    sandSun: '#f7ecd4',
    sandJoint: '#c4a878',
    contactDark: '#4f4436',
    contactMid: '#6e5e49',

    // Ruined Inca dry-stone polygonal granite walls
    wallAbyss: '#2d2a28',
    wallDeep: '#45423e',
    wallShadow: '#5c5852',
    wallMid: '#787268',
    wallWarm: '#948d80',
    wallLight: '#b3ab9c',
    wallEdge: '#cfc8b8',
    wallSun: '#e3dbc8',
    wallHighlight: '#f0ead9',
    lichenPale: '#a8b082',

    // Foreground granite boulder 5-step ramp + textured olive-slate edge ink
    rockInk: '#262b22',
    rockCrack: '#232422',
    rockAbyss: '#2d302c',
    rockDark: '#4a4746',
    rockMid: '#7a756d',
    rockLight: '#ada89c',
    rockBright: '#dad5c8',
    rockCrest: '#eae5da',

    // Rough olive moss & emerald terrace turf
    mossAbyss: '#263b16',
    mossDeep: '#3a5720',
    mossDark: '#4d6e2a',
    mossMid: '#658a34',
    mossLight: '#7ca33e',

    // Right foreground luminous golden-green Andean hillside grass
    grassAbyss: '#2f4d18',
    grassDeep: '#4c7522',
    grassMid: '#6e9e2a',
    grassBright: '#8ec434',
    grassLime: '#b0d943',
    grassGold: '#c6e652',
    grassSun: '#e6f28a',

    // Wild Andean orchids & bromeliads
    orchidMag: '#d93d7e',
    orchidMagHi: '#ff8ec2',
    orchidAmb: '#e89524',
    orchidAmbHi: '#ffdc6b',
    orchidScar: '#cf342d',
    orchidScarHi: '#ff7d6e',
    bromeliadRed: '#a8342a',
    bromeliadTip: '#e05b3a',

    // Atmospheric contact / warm sunlight tint
    shadowTint: '#2b2824',
    sunTint: '#fff2cc'
  };

  const ROCK_RAMP = [
    PAL.rockAbyss,
    PAL.rockDark,
    PAL.rockMid,
    PAL.rockLight,
    PAL.rockBright
  ];

  // Zero-GC helper: integer pixel filled polygon (used for silhouettes & shadows)
  function fillPoly(ctx, pts, color, alpha) {
    if (alpha !== undefined) ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(round(pts[0][0]), round(pts[0][1]));
    for (let i = 1; i < pts.length; i++) {
      ctx.lineTo(round(pts[i][0]), round(pts[i][1]));
    }
    ctx.closePath();
    ctx.fill();
    if (alpha !== undefined) ctx.globalAlpha = 1;
  }

  // Zero-GC helper: integer rectangle fill
  function rect(ctx, x, y, w, h, color) {
    if (w <= 0 || h <= 0) return;
    ctx.fillStyle = color;
    ctx.fillRect(round(x), round(y), round(w), round(h));
  }

  // Zero-GC helper: integer ellipse fill
  function fillEllipse(ctx, cx, cy, rx, ry, color, alpha) {
    if (rx <= 0 || ry <= 0) return;
    if (alpha !== undefined) ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    const iry = round(ry);
    const icx = round(cx);
    const icy = round(cy);
    for (let dy = -iry; dy <= iry; dy++) {
      const t = dy / ry;
      const ins = 1 - t * t;
      if (ins <= 0) continue;
      const span = floor(rx * Math.sqrt(ins));
      ctx.fillRect(icx - span, icy + dy, span * 2 + 1, 1);
    }
    if (alpha !== undefined) ctx.globalAlpha = 1;
  }

  // Zero-GC helper: evaluate piecewise-linear polygon profile at X
  function evalProfile(pts, x) {
    const n = pts.length;
    if (x <= pts[0][0]) return pts[0][1];
    if (x >= pts[n - 1][0]) return pts[n - 1][1];
    for (let i = 0; i < n - 1; i++) {
      const x0 = pts[i][0];
      const x1 = pts[i + 1][0];
      if (x >= x0 && x <= x1) {
        const span = x1 - x0 || 1;
        const t = (x - x0) / span;
        return pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t;
      }
    }
    return pts[n - 1][1];
  }

  // Draw crisp irregular Inca polygonal ashlar masonry block
  function drawAshlarBlock(ctx, x, y, w, h, face, topCol, shadeCol, seed) {
    const ix = round(x);
    const iy = round(y);
    const iw = round(w);
    const ih = round(h);
    if (iw <= 1 || ih <= 1) return;
    // Mortarless recessed shadow border
    ctx.fillStyle = PAL.wallAbyss;
    ctx.fillRect(ix, iy, iw, ih);
    // Main granite face
    ctx.fillStyle = face;
    ctx.fillRect(ix + 1, iy + 1, iw - 1, ih - 1);
    // Sunlit upper bevel catching Andean sky light
    if (iw > 3 && topCol) {
      ctx.fillStyle = topCol;
      ctx.fillRect(ix + 1, iy + 1, iw - 2, 1);
    }
    // Lower/right recessed bevel shadow
    if (ih > 3 && shadeCol) {
      ctx.fillStyle = shadeCol;
      ctx.fillRect(ix + 1, iy + ih - 1, iw - 1, 1);
    }
    // Occasional pale highland lichen speck or subtle chisel grain
    const h1 = hash2D(ix * 0.43 + seed, iy * 0.61);
    if (h1 > 0.87 && iw > 5 && ih > 4) {
      ctx.fillStyle = PAL.lichenPale;
      ctx.fillRect(ix + 2, iy + 2, 2, 1);
    } else if (h1 < 0.14 && iw > 5 && ih > 4) {
      ctx.fillStyle = PAL.wallShadow;
      ctx.fillRect(ix + iw - 3, iy + 2, 2, 1);
    }
  }

  // Draw dry-stone polygonal Inca wall courses inside a stepped jagged top profile
  function drawRuinedWallSection(ctx, x0, x1, baseY, topPts, rowH, seed, sunBias) {
    const startX = round(x0);
    const endX = round(x1);
    const botY = round(baseY);

    // 1. Solid recessed granite core filling jagged top profile down to base
    for (let x = startX; x < endX; x += 2) {
      const ty = round(evalProfile(topPts, x));
      if (ty < botY) {
        rect(ctx, x, ty, 2, botY - ty, PAL.wallShadow);
      }
    }

    // 2. Interlocking battered ashlar courses (larger stones near base, smaller up top)
    let y = botY;
    let row = 0;
    while (y > 300) {
      const ch = row < 2 ? rowH + 2 : (row < 4 ? rowH + 1 : rowH);
      const ry = y - ch;
      let anyVisible = false;
      const offset = (row & 1) ? 7 : 0;
      let x = startX - offset;

      while (x < endX) {
        const h1 = hash2D(x * 0.37 + row * 11.3 + seed, ry * 0.51);
        const h2 = hash2D(x * 0.71 + seed * 1.9, row * 7.7 + ry * 0.29);
        const bw = 9 + floor(h1 * 10);
        const cx = clamp(x + (bw >> 1), startX, endX - 1);
        const topLimit = round(evalProfile(topPts, cx));

        if (ry + ch > topLimit) {
          anyVisible = true;
          const drawX = max(x, startX);
          const drawRight = min(x + bw, endX);
          const drawW = drawRight - drawX;
          const drawY = max(ry, topLimit);
          const drawH = (ry + ch) - drawY;

          if (drawW > 1 && drawH > 1) {
            const isTopStone = drawY <= topLimit + 2;
            const tone = h2 + sunBias + (isTopStone ? 0.22 : 0) - (row === 0 ? 0.14 : 0);
            let face = PAL.wallMid;
            if (tone > 0.88) face = PAL.wallSun;
            else if (tone > 0.68) face = PAL.wallEdge;
            else if (tone > 0.46) face = PAL.wallLight;
            else if (tone > 0.26) face = PAL.wallWarm;
            else if (tone < 0.08) face = PAL.wallDeep;

            const topCol = isTopStone ? PAL.wallHighlight : (tone > 0.45 ? PAL.wallSun : PAL.wallLight);
            drawAshlarBlock(ctx, drawX, drawY, drawW, drawH, face, topCol, PAL.wallDeep, seed + row * 3);
          }
        }
        x += bw;
      }

      if (!anyVisible) break;
      y = ry;
      row++;
    }

    // 3. Crisp sunlit upper broken crest rim & occasional dry-stone moss tuft
    for (let x = startX; x < endX; x += 2) {
      const ty = round(evalProfile(topPts, x));
      const nextTy = round(evalProfile(topPts, x + 2));
      const h = hash2D(x * 0.47 + seed, ty * 0.31);
      rect(ctx, x, ty - 1, 2, 2, h > 0.35 ? PAL.wallSun : PAL.wallEdge);
      if (nextTy > ty) {
        // Right-facing broken step shadow
        rect(ctx, x + 1, ty, 1, min(4, nextTy - ty + 1), PAL.wallDeep);
      } else if (nextTy < ty) {
        // Left-facing sunlit rim
        rect(ctx, x, nextTy, 1, min(3, ty - nextTy + 1), PAL.wallHighlight);
      }
      if (h > 0.82) {
        rect(ctx, x, ty - 2, 3, 2, h > 0.91 ? PAL.mossLight : PAL.mossDark);
      }
    }
  }

  // Draw crisp trapezoidal Inca window opening showing warm shadowed interior depth
  function drawTrapezoidalWindow(ctx, cx, topY, botY, topHalfW, botHalfW) {
    const icx = round(cx);
    const itop = round(topY);
    const ibot = round(botY);
    const h = ibot - itop;

    // Monolithic granite lintel above window
    rect(ctx, icx - topHalfW - 4, itop - 6, (topHalfW + 4) * 2, 6, PAL.wallAbyss);
    rect(ctx, icx - topHalfW - 3, itop - 5, (topHalfW + 3) * 2, 4, PAL.wallLight);
    rect(ctx, icx - topHalfW - 3, itop - 5, (topHalfW + 3) * 2, 1, PAL.wallHighlight);

    // Outer recessed trapezoidal stone surround
    fillPoly(ctx, [
      [icx - topHalfW - 1, itop],
      [icx + topHalfW + 1, itop],
      [icx + botHalfW + 1, ibot + 1],
      [icx - botHalfW - 1, ibot + 1]
    ], PAL.wallAbyss);

    // Cool-warm shadowed interior recess
    fillPoly(ctx, [
      [icx - topHalfW, itop + 1],
      [icx + topHalfW, itop + 1],
      [icx + botHalfW, ibot],
      [icx - botHalfW, ibot]
    ], PAL.wallAbyss);

    // Deep interior wall glimpse (upper-right shadowed mountain sky tone -> warm stone jamb)
    for (let y = itop + 2; y < ibot; y++) {
      const t = (y - itop) / (h || 1);
      const hw = round(topHalfW + (botHalfW - topHalfW) * t);
      // Shaded right jamb catching soft ambient light
      rect(ctx, icx + hw - 3, y, 3, 1, PAL.wallShadow);
      rect(ctx, icx + hw - 1, y, 1, 1, PAL.wallWarm);
      // Deep shadowed left recess
      rect(ctx, icx - hw + 1, y, max(1, hw - 2), 1, y < itop + (h >> 1) ? '#2f3d42' : '#3a342e');
    }

    // Sunlit inner bottom granite sill
    rect(ctx, icx - botHalfW, ibot - 2, botHalfW * 2, 2, PAL.wallEdge);
    rect(ctx, icx - botHalfW, ibot, botHalfW * 2, 2, PAL.wallDeep);
    rect(ctx, icx - botHalfW - 2, ibot + 1, (botHalfW + 2) * 2, 1, PAL.wallSun);
  }

  // Draw smaller recessed trapezoidal wall niche (Principal Temple signature motif)
  function drawTrapezoidalNiche(ctx, cx, topY, botY, topHalfW, botHalfW) {
    const icx = round(cx);
    const itop = round(topY);
    const ibot = round(botY);

    fillPoly(ctx, [
      [icx - topHalfW - 1, itop - 1],
      [icx + topHalfW + 1, itop - 1],
      [icx + botHalfW + 1, ibot + 1],
      [icx - botHalfW - 1, ibot + 1]
    ], PAL.wallAbyss);

    fillPoly(ctx, [
      [icx - topHalfW, itop],
      [icx + topHalfW, itop],
      [icx + botHalfW, ibot],
      [icx - botHalfW, ibot]
    ], PAL.wallDeep);

    // Shaded upper lintel overhang & sunlit right interior edge
    rect(ctx, icx - topHalfW, itop, topHalfW * 2, 2, PAL.wallAbyss);
    rect(ctx, icx + topHalfW - 1, itop + 2, 2, ibot - itop - 2, PAL.wallMid);
    // Warm stone sill catching light
    rect(ctx, icx - botHalfW, ibot - 1, botHalfW * 2, 1, PAL.wallLight);
  }

  /* ========================================================================
     1. Central Ruined Sacred Plaza, Temples, Terraces & Overlook Trail
     ======================================================================== */

  // Sunlit sandy-ochre Sacred Courtyard floor (x=475..935, y=408..518)
  function drawSacredCourtyardFloor(ctx) {
    const floorPoly = [
      [476, 412], [630, 408], [802, 409], [898, 424],
      [936, 456], [932, 504], [892, 518], [728, 516],
      [530, 514], [475, 496], [472, 444]
    ];

    // Grounded earthen outer rim blending naturally into surrounding terraces
    fillPoly(ctx, [
      [471, 415], [630, 406], [804, 407], [902, 422],
      [942, 456], [938, 508], [894, 522], [728, 520],
      [528, 518], [470, 500], [467, 444]
    ], PAL.mossDark);

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(floorPoly[0][0], floorPoly[0][1]);
    for (let i = 1; i < floorPoly.length; i++) {
      ctx.lineTo(floorPoly[i][0], floorPoly[i][1]);
    }
    ctx.closePath();
    ctx.clip();

    // Base warm sunlit sand-ochre pixel field with fbm2 + Bayer4 2x2 texture
    for (let y = 408; y < 520; y += 2) {
      for (let x = 470; x < 940; x += 2) {
        const n = fbm2(x * 0.024 + 5.1, y * 0.042 + 2.7);
        const sunGrad = (x - 475) / 460;
        const v = n * 0.55 + sunGrad * 0.25 + (y - 408) / 110 * 0.12 + bayerAt(x >> 1, y >> 1) * 0.12;
        let col = PAL.sandWarm;
        if (v > 0.72) col = PAL.sandSun;
        else if (v > 0.48) col = PAL.sandBright;
        else if (v > 0.28) col = PAL.sandMid;
        else col = PAL.sandWarm;
        ctx.fillStyle = col;
        ctx.fillRect(x, y, 2, 2);
      }
    }

    // Subtle coursed worn Inca stone flags embedded softly in sandy courtyard
    for (let y = 414; y < 514; y += 10) {
      const rowOff = ((y / 10) | 0) % 2 ? 12 : 0;
      for (let x = 476 - rowOff; x < 932; x += 24) {
        const h = hash2D(x * 0.31, y * 0.53);
        if (h < 0.48) continue; // Keep most of center smoothly sandy-ochre
        const sw = 14 + floor(h * 8);
        const sh = 6 + floor(hash2D(x, y + 7) * 3);
        ctx.globalAlpha = 0.34;
        ctx.fillStyle = PAL.sandJoint;
        ctx.fillRect(x, y + sh, sw, 1);
        ctx.fillRect(x + sw, y, 1, sh);
        ctx.fillStyle = h > 0.78 ? PAL.sandSun : PAL.sandBright;
        ctx.fillRect(x + 1, y, sw - 2, sh - 1);
        ctx.globalAlpha = 1;
      }
    }

    // Soft diagonal cast wall shadows (light from upper-right -> cast lower-left)
    fillPoly(ctx, [
      [475, 422], [622, 422], [588, 446], [472, 446]
    ], PAL.sandShade, 0.42);
    fillPoly(ctx, [
      [620, 420], [826, 420], [798, 442], [596, 444]
    ], PAL.sandShade, 0.36);
    fillPoly(ctx, [
      [472, 412], [506, 412], [492, 502], [472, 500]
    ], PAL.sandShadow, 0.38);
    // Crisp dark contact shadow line hugging every rear wall footing
    fillPoly(ctx, [
      [472, 418], [835, 418], [835, 426], [472, 426]
    ], PAL.contactMid, 0.48);

    // Scattered tiny granite pebbles & sunlit sandy ripples
    for (let i = 0; i < 64; i++) {
      const px = 486 + floor(hash2D(i * 17.3, 4.1) * 432);
      const py = 428 + floor(hash2D(i * 9.7, 23.3) * 84);
      const h = hash2D(px, py);
      rect(ctx, px, py, h > 0.6 ? 3 : 2, 1, h > 0.5 ? PAL.wallEdge : PAL.sandShadow);
    }

    // 2 weathered fallen Inca granite blocks resting naturally inside courtyard (photo detail)
    drawAshlarBlock(ctx, 578, 466, 16, 8, PAL.wallLight, PAL.wallSun, PAL.wallShadow, 91);
    rect(ctx, 576, 474, 16, 2, PAL.contactMid);
    drawAshlarBlock(ctx, 712, 452, 14, 9, PAL.wallWarm, PAL.wallEdge, PAL.wallDeep, 99);
    rect(ctx, 710, 461, 14, 2, PAL.contactMid);
    // Small upright carved stone altar/marker near east-center courtyard
    drawAshlarBlock(ctx, 738, 434, 8, 22, PAL.wallLight, PAL.wallHighlight, PAL.wallShadow, 105);
    rect(ctx, 734, 455, 10, 3, PAL.contactMid);

    ctx.restore();
  }

  // Rear Monumental Ruined Temple Walls (x=462..835, y=338..442)
  function drawRuinedTempleWalls(ctx) {
    // 1. Temple of the Three Windows (left-rear: x=462..618, baseY=426)
    const threeWinTop = [
      [462, 378], [472, 366], [488, 366], [496, 352],
      [514, 348], [532, 344], [556, 344], [574, 348],
      [592, 356], [608, 358], [618, 370]
    ];
    // Cast dark footing shadow behind-below wall edge
    fillPoly(ctx, [
      [460, 424], [618, 424], [612, 430], [456, 430]
    ], PAL.contactDark, 0.45);
    drawRuinedWallSection(ctx, 462, 618, 426, threeWinTop, 8, 17, 0.08);

    // 3 signature trapezoidal windows
    drawTrapezoidalWindow(ctx, 514, 372, 404, 7, 10);
    drawTrapezoidalWindow(ctx, 550, 370, 404, 7, 10);
    drawTrapezoidalWindow(ctx, 586, 372, 404, 7, 10);

    // West curved return wing wall framing left edge of Sacred Courtyard
    const leftWingTop = [
      [458, 384], [468, 378], [480, 388], [486, 412], [488, 444]
    ];
    drawRuinedWallSection(ctx, 458, 488, 446, leftWingTop, 7, 43, -0.14);

    // 2. Principal Temple (center-rear to east-rear: x=618..835, baseY=424)
    const principalTop = [
      [618, 372], [630, 356], [646, 344], [668, 340],
      [692, 338], [716, 342], [738, 348], [754, 342],
      [772, 346], [790, 358], [808, 366], [824, 378], [835, 388]
    ];
    fillPoly(ctx, [
      [616, 422], [835, 422], [828, 428], [612, 428]
    ], PAL.contactDark, 0.44);
    drawRuinedWallSection(ctx, 618, 835, 424, principalTop, 8, 61, 0.14);

    // Authentic recessed trapezoidal niches along Principal Temple interior face
    drawTrapezoidalNiche(ctx, 650, 372, 396, 5, 7);
    drawTrapezoidalNiche(ctx, 678, 368, 396, 5, 7);
    drawTrapezoidalNiche(ctx, 706, 368, 396, 5, 7);
    drawTrapezoidalNiche(ctx, 734, 372, 396, 5, 7);
    drawTrapezoidalNiche(ctx, 762, 376, 398, 5, 7);
    drawTrapezoidalNiche(ctx, 790, 382, 402, 4, 6);

    // Broken east corner doorway pier & low ruined wall wing (x=822..904, y=400..446)
    const eastWingTop = [
      [822, 388], [836, 394], [852, 406], [868, 408],
      [886, 418], [904, 424]
    ];
    drawRuinedWallSection(ctx, 822, 904, 446, eastWingTop, 7, 79, 0.18);

    // Low ruined front-south courtyard enclosure wall (x=640..816, y=492..518)
    // Leaves wide open sunlit gap east of x=816 for unobstructed flow!
    const southLowTop = [
      [640, 498], [658, 492], [682, 494], [708, 490],
      [738, 494], [766, 491], [792, 495], [816, 499]
    ];
    fillPoly(ctx, [
      [636, 514], [816, 514], [810, 521], [632, 520]
    ], PAL.contactDark, 0.44);
    drawRuinedWallSection(ctx, 640, 816, 516, southLowTop, 6, 113, 0.12);

    // Low ruined corner pier on left-front courtyard edge (x=470..526, y=476..504)
    const westLowTop = [
      [470, 474], [486, 476], [504, 482], [526, 492]
    ];
    drawRuinedWallSection(ctx, 470, 526, 506, westLowTop, 6, 127, -0.06);
  }

  // West Terrace Walkable Ledge (x=335..505, y=380..462) with stone steps into courtyard
  function drawWestTerraceLedge(ctx) {
    // Stepped emerald grass terrace bench tucked along western flank
    const ledgePoly = [
      [334, 412], [386, 396], [448, 396], [472, 412],
      [476, 456], [428, 464], [358, 462], [332, 444]
    ];
    fillPoly(ctx, ledgePoly, PAL.mossDark);

    // Warm sunlit emerald-turf top surface with crisp 2x2 texture
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(336, 414);
    ctx.lineTo(388, 398);
    ctx.lineTo(448, 398);
    ctx.lineTo(468, 414);
    ctx.lineTo(472, 446);
    ctx.lineTo(426, 452);
    ctx.lineTo(356, 450);
    ctx.lineTo(334, 434);
    ctx.closePath();
    ctx.clip();

    for (let y = 396; y < 454; y += 2) {
      for (let x = 334; x < 474; x += 2) {
        const n = fbm2(x * 0.045 + 1.3, y * 0.065 + 4.1);
        const v = n + bayerAt(x >> 1, y >> 1) * 0.14;
        ctx.fillStyle = v > 0.66 ? PAL.grassBright : (v > 0.40 ? PAL.mossLight : PAL.mossDark);
        ctx.fillRect(x, y, 2, 2);
      }
    }
    ctx.restore();

    // Worn stone terrace retaining wall framing south face of west ledge
    const wallTop = [
      [332, 440], [362, 448], [418, 450], [468, 444]
    ];
    drawRuinedWallSection(ctx, 332, 468, 466, wallTop, 6, 151, -0.04);

    // Stone steps linking West Terrace cleanly into the Sacred Plaza (x=444..486, y=420..452)
    for (let s = 0; s < 5; s++) {
      const sx = 446 + s * 7;
      const sy = 424 + s * 5;
      rect(ctx, sx, sy, 12, 5, PAL.wallAbyss);
      rect(ctx, sx + 1, sy, 10, 2, PAL.sandBright);
      rect(ctx, sx + 1, sy + 2, 10, 2, PAL.wallLight);
      rect(ctx, sx + 1, sy + 4, 10, 1, PAL.wallDeep);
    }
  }

  // East Citadel Terrace Walk (x=885..1280, y=428..536)
  function drawEastCitadelTerraceWalk(ctx) {
    const walkPoly = [
      [884, 448], [948, 434], [1062, 430], [1188, 436],
      [1282, 448], [1282, 526], [1180, 534], [1038, 536],
      [918, 526], [886, 502]
    ];

    // Mossy stone border grounding terrace onto eastern Andean slope
    fillPoly(ctx, [
      [880, 450], [948, 430], [1062, 426], [1190, 432],
      [1282, 444], [1282, 534], [1180, 540], [1038, 542],
      [914, 532], [882, 504]
    ], PAL.mossDeep);

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(walkPoly[0][0], walkPoly[0][1]);
    for (let i = 1; i < walkPoly.length; i++) {
      ctx.lineTo(walkPoly[i][0], walkPoly[i][1]);
    }
    ctx.closePath();
    ctx.clip();

    // Sunlit sandy-ochre earth blending eastward into soft golden-green turf
    for (let y = 428; y < 538; y += 2) {
      for (let x = 882; x < 1282; x += 2) {
        const n = fbm2(x * 0.025 + 9.2, y * 0.04 + 3.5);
        const eastT = clamp((x - 1010) / 260, 0, 1);
        const v = n * 0.65 + bayerAt(x >> 1, y >> 1) * 0.14;
        let col;
        if (eastT * 0.6 + (y > 498 ? 0.35 : 0) + (n - 0.5) * 0.4 > 0.68) {
          col = v > 0.58 ? PAL.grassBright : (v > 0.34 ? PAL.mossLight : PAL.mossMid);
        } else {
          col = v > 0.68 ? PAL.sandSun : (v > 0.44 ? PAL.sandBright : PAL.sandMid);
        }
        ctx.fillStyle = col;
        ctx.fillRect(x, y, 2, 2);
      }
    }

    // Scattered worn Inca flagstones along the east promenade
    for (let x = 902; x < 1272; x += 20) {
      const cy = round(468 + sin(x * 0.012) * 10);
      for (let row = -1; row <= 1; row++) {
        const h = hash2D(x * 0.37, (cy + row * 12) * 0.49);
        if (h < 0.38) continue;
        const pw = 12 + floor(h * 8);
        const py = cy + row * 11 + floor((h - 0.5) * 4);
        rect(ctx, x, py + 5, pw, 1, PAL.sandJoint);
        rect(ctx, x, py, pw, 5, h > 0.7 ? PAL.sandSun : PAL.wallEdge);
        rect(ctx, x, py, pw, 1, PAL.wallHighlight);
      }
    }
    ctx.restore();

    // Low dry-stone retaining edge along north edge of East Terrace Walk
    const northWallTop = [
      [940, 428], [1004, 424], [1082, 424], [1166, 428], [1282, 438]
    ];
    drawRuinedWallSection(ctx, 940, 1282, 440, northWallTop, 5, 173, 0.20);
  }

  // Overlook Stone Steps (x=905..1035, y=508..558) descending cleanly to Overlook Trail
  function drawOverlookStoneSteps(ctx) {
    const numSteps = 7;
    const baseTopY = 508;
    const totalH = 48;

    // Grounded shadow flanking stairway edges
    fillPoly(ctx, [
      [902, 514], [1038, 514], [1030, 560], [896, 560]
    ], PAL.contactDark, 0.38);

    // 7 crisp foreshortened sunlit granite stair treads descending downward
    for (let s = 0; s < numSteps; s++) {
      const sy = baseTopY + round((s * totalH) / numSteps);
      const nextY = baseTopY + round(((s + 1) * totalH) / numSteps);
      const sh = max(4, nextY - sy);
      // Slight gentle westward perspective swing + subtle flare toward bottom
      const sx = 924 - s * 2;
      const sw = 84 + s * 4;

      rect(ctx, sx - 2, sy, sw + 4, sh + 1, PAL.wallAbyss);
      rect(ctx, sx, sy, sw, 2, s & 1 ? PAL.sandSun : PAL.wallSun);
      rect(ctx, sx, sy + 2, sw, max(1, sh - 3), s & 1 ? PAL.sandBright : PAL.wallEdge);
      rect(ctx, sx, sy + sh - 1, sw, 1, PAL.wallShadow);

      // Irregular vertical stone joint seams inside tread
      const seam1 = sx + round(sw * (0.31 + (s & 1) * 0.08));
      const seam2 = sx + round(sw * (0.68 - (s & 1) * 0.07));
      rect(ctx, seam1, sy, 1, sh, PAL.wallDeep);
      rect(ctx, seam2, sy, 1, sh, PAL.wallDeep);
    }

    // Flanking low mossy granite cheek walls (alfardas)
    for (let side = 0; side < 2; side++) {
      const isLeft = side === 0;
      const ax = isLeft ? 906 : 1012;
      const topPts = [
        [ax, 506], [ax + 10, 508], [ax + 20, 516]
      ];
      drawRuinedWallSection(ctx, ax, ax + 18, 558, topPts, 6, 191 + side * 17, isLeft ? -0.05 : 0.16);
      // Small olive moss tufts hugging parapet outer face
      const mx = isLeft ? ax - 4 : ax + 16;
      rect(ctx, mx, 524, 5, 4, PAL.mossLight);
      rect(ctx, mx + 1, 523, 3, 2, PAL.grassBright);
      rect(ctx, mx, 542, 6, 5, PAL.mossDark);
    }
  }

  // Panoramic Overlook Trail (x=470..1280, y=542..596 — tapered organically, y<=592 clear!)
  function drawPanoramicOverlookTrail(ctx) {
    // Organic curving trail tapering gracefully into left terrace steps and exiting right edge
    const topEdge = [
      [468, 580], [504, 566], [564, 554], [648, 546],
      [760, 544], [890, 545], [1020, 546], [1150, 546], [1282, 552]
    ];
    const botEdge = [
      [1282, 602], [1160, 598], [1020, 596], [880, 595],
      [740, 595], [608, 594], [520, 592], [468, 588]
    ];

    // Soft mossy turf shoulder cushion blending trail naturally into slope
    ctx.beginPath();
    ctx.moveTo(topEdge[0][0], topEdge[0][1] - 3);
    for (let i = 1; i < topEdge.length; i++) ctx.lineTo(topEdge[i][0], topEdge[i][1] - 3);
    for (let i = 0; i < botEdge.length; i++) ctx.lineTo(botEdge[i][0], botEdge[i][1] + 5);
    ctx.closePath();
    ctx.fillStyle = PAL.mossDark;
    ctx.fill();

    // Clip and render sunlit packed earth + worn Inca flagstones
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(topEdge[0][0], topEdge[0][1]);
    for (let i = 1; i < topEdge.length; i++) ctx.lineTo(topEdge[i][0], topEdge[i][1]);
    for (let i = 0; i < botEdge.length; i++) ctx.lineTo(botEdge[i][0], botEdge[i][1]);
    ctx.closePath();
    ctx.clip();

    for (let y = 542; y < 604; y += 2) {
      for (let x = 468; x < 1282; x += 2) {
        const n = fbm2(x * 0.030 + 12.1, y * 0.055 + 6.3);
        const leftFade = clamp((528 - x) / 60, 0, 1);
        const v = n + bayerAt(x >> 1, y >> 1) * 0.14 - leftFade * 0.16;
        let col = PAL.sandMid;
        if (leftFade > 0.72 && n < 0.56) col = PAL.mossMid;
        else if (v > 0.72) col = PAL.sandSun;
        else if (v > 0.48) col = PAL.sandBright;
        else if (v < 0.24) col = PAL.sandWarm;
        ctx.fillStyle = col;
        ctx.fillRect(x, y, 2, 2);
      }
    }

    // Worn natural flat granite stepping pavers along the panoramic trail
    for (let x = 496; x < 1268; x += 22) {
      const h1 = hash2D(x * 0.41, 566.3);
      const h2 = hash2D(x * 0.67, 578.1);
      const pw = 12 + floor(h1 * 9);
      const py = 556 + floor(h2 * 18);
      rect(ctx, x, py + 6, pw, 1, PAL.sandShade);
      rect(ctx, x, py, pw, 6, h1 > 0.55 ? PAL.wallEdge : PAL.sandBright);
      rect(ctx, x, py, pw, 1, PAL.wallHighlight);
    }

    // Soft trail border pebbles & encroaching grass tufts on north/south lips
    for (let x = 478; x < 1272; x += 12) {
      const ty = round(evalProfile(topEdge, x));
      const h = hash2D(x * 0.5, ty);
      if (h > 0.36) {
        rect(ctx, x, ty - 1, 3, 2, PAL.mossLight);
        if (h > 0.68) rect(ctx, x + 1, ty - 2, 2, 2, PAL.grassBright);
      }
    }
    ctx.restore();

    // 3 small weathered transition stepping stones merging left trail seam into terrace
    for (let i = 0; i < 3; i++) {
      const sx = 456 + i * 11;
      const sy = 579 + i * 2;
      rect(ctx, sx, sy, 10, 5, PAL.wallEdge);
      rect(ctx, sx, sy, 10, 1, PAL.wallHighlight);
      rect(ctx, sx, sy + 4, 10, 1, PAL.sandShade);
    }
  }

  /* ========================================================================
     2. Massive Foreground Mossy Granite Boulders & Andean Grass Ridge
        Sculpted with ShaderKit fbm2 / ridge2 in crisp 2x2 pixel clusters
     ======================================================================== */

  // Core sculpted boulder renderer: organic 2x2 pixel clusters, diagonal facet split,
  // upper-left sunlight, subtle textured olive-slate edge (zero harsh thick sticker halo!)
  function drawSculptedBoulder(ctx, topPts, botPts, ridgeX, ridgeSlope, seed, mossAmt) {
    const startX = round(topPts[0][0]);
    const endX = round(topPts[topPts.length - 1][0]);

    // 2x2 pixel-cluster fbm2/ridge2 granite sculpting
    for (let x = startX; x <= endX; x += 2) {
      const ty = round(evalProfile(topPts, x));
      const by = round(evalProfile(botPts, x));
      if (by <= ty) continue;
      const colH = by - ty;

      // Subtle 1px dark olive-slate edge cushion only on lower/shadow lip
      ctx.fillStyle = PAL.rockInk;
      ctx.fillRect(x, ty - 1, 2, 1);

      for (let y = ty; y <= by; y += 2) {
        const yFrac = (y - ty) / (colH || 1);
        // Diagonal geological facet ridge shifting naturally with depth
        const diagRidge = ridgeX + (y - ty) * ridgeSlope;
        const n1 = fbm2(x * 0.032 + seed, y * 0.036 + seed * 0.7);
        const n2 = fbm2(x * 0.082 - seed * 0.5, y * 0.078 + seed * 1.1);
        const r1 = ridge2(x * 0.042 + seed * 1.3, y * 0.038 + seed * 0.3);
        const r2 = ridge2(x * 0.092 - seed * 0.9, y * 0.084 + seed * 1.4);

        const distRidge = x - diagRidge + (n1 - 0.5) * 18;
        // Strict upper-left sunlight: left-facing and upper-facing planes lit!
        const isLitFacet = distRidge <= 0;

        // Irregular geological fracture cracks following diagonal ridge & noise valleys
        const isCrack = (r1 < 0.145) || (r2 < 0.115 && n1 < 0.54) ||
          (Math.abs(distRidge) < 1.3 && n2 > 0.36 && yFrac > 0.10 && yFrac < 0.88);

        if (isCrack) {
          ctx.fillStyle = PAL.rockCrack;
          ctx.fillRect(x, y, 2, 2);
          continue;
        }

        // Rough olive moss clinging to upper-left shoulders & shallow ledges
        const mossNoise = fbm2(x * 0.056 + seed * 2.1, y * 0.072 - seed);
        const mossBand = mossAmt > 0 && yFrac < 0.28 && mossNoise > (0.64 - mossAmt * 0.26);
        if (mossBand) {
          const isLitMoss = (isLitFacet && yFrac < 0.14) || mossNoise > 0.74;
          ctx.fillStyle = isLitMoss ? PAL.mossLight : (n2 > 0.42 ? PAL.mossDark : PAL.mossDeep);
          ctx.fillRect(x, y, 2, 2);
          continue;
        }

        // Compute faceted granite tone under upper-left Andean sun + Bayer4 dithering
        const facetBoost = isLitFacet ? 0.30 : -0.24;
        const rimBoost = (y - ty < 6) ? (isLitFacet ? 0.26 : 0.06) : 0;
        const baseShade = (1 - yFrac) * 0.20;
        const val = facetBoost + rimBoost + baseShade +
          n1 * 0.44 + (r1 - 0.5) * 0.26 + (n2 - 0.5) * 0.16 +
          bayerAt(x >> 1, y >> 1) * 0.14;

        let idx = floor(clamp(val + 0.32, 0, 0.999) * 5);
        if (by - y < 5 && idx > 0) idx--;

        ctx.fillStyle = ROCK_RAMP[idx];
        ctx.fillRect(x, y, 2, 2);
      }

      // Crisp upper-left sunlit bevel highlight pixel along boulder ridge crest
      if (x <= ridgeX + 6) {
        ctx.fillStyle = PAL.rockCrest;
        ctx.fillRect(x, ty, 2, 2);
      }
    }
  }

  // Continuous sunlit sloped Andean emerald/golden-green hillside grass & mossy scree
  // Eliminates ALL dark void gaps behind the foreground boulders (x=0..1280, y=580..720)!
  function drawAndeanGrassSlope(ctx) {
    const slopeTop = [
      [0, 588], [140, 584], [290, 594], [430, 588], [520, 586],
      [640, 590], [760, 590], [880, 588], [1010, 588], [1150, 588], [1282, 592]
    ];

    // Full-width sunlit textured hillside fill in 2x2 pixel clusters
    for (let x = 0; x < W; x += 2) {
      const ty = round(evalProfile(slopeTop, x));
      for (let y = ty; y < H; y += 2) {
        const yFrac = (y - ty) / max(1, H - ty);
        const n1 = fbm2(x * 0.026 + 3.7, y * 0.044 + 8.1);
        const n2 = fbm2(x * 0.075 - 2.3, y * 0.095 + 1.9);
        const eastGold = clamp((x - 680) / 560, 0, 1) * 0.24;
        const v = n1 * 0.45 + n2 * 0.22 + eastGold + (1 - yFrac) * 0.24 + bayerAt(x >> 1, y >> 1) * 0.14;

        let col = PAL.grassMid;
        if (v > 0.78) col = PAL.grassSun;
        else if (v > 0.62) col = PAL.grassGold;
        else if (v > 0.46) col = PAL.grassBright;
        else if (v > 0.30) col = PAL.mossLight;
        else if (v > 0.18) col = PAL.mossDark;
        else col = PAL.grassDeep;

        ctx.fillStyle = col;
        ctx.fillRect(x, y, 2, 2);
      }
    }

    // Subtle mossy scree pebbles scattered seamlessly behind rock seams (x=180..1180)
    for (let i = 0; i < 62; i++) {
      const px = 40 + floor(hash2D(i * 17.3, 5.1) * 1200);
      const minY = round(evalProfile(slopeTop, px));
      const py = minY + 4 + floor(hash2D(i * 9.7, 21.3) * 44);
      const pw = 4 + floor(hash2D(px, py) * 7);
      const ph = 3 + floor(hash2D(py, px) * 3);
      rect(ctx, px, py + ph - 1, pw, 1, PAL.rockInk);
      rect(ctx, px, py, pw, ph - 1, (i & 1) ? PAL.rockMid : PAL.rockLight);
      rect(ctx, px, py, max(2, pw - 2), 1, PAL.rockBright);
    }

    // Crisp individual sweeping pixel grass blades across the sunlit slope
    for (let i = 0; i < 210; i++) {
      const gx = 14 + floor(hash2D(i * 19.3, 3.7) * 1252);
      const minY = round(evalProfile(slopeTop, gx));
      const gy = minY + floor(hash2D(i * 11.1, 17.9) * max(4, H - minY - 6));
      const h = hash2D(gx * 0.5, gy * 0.5);
      const bladeH = 4 + floor(h * 7);
      const lean = h > 0.5 ? 1 : -1;
      const bladeCol = h > 0.72 ? PAL.grassSun : (h > 0.38 ? PAL.grassGold : PAL.grassBright);

      for (let b = 0; b < bladeH; b++) {
        const bx = gx + (b > 3 ? lean : 0);
        const by = gy - b;
        if (by >= 582 && by < H) {
          ctx.fillStyle = b > bladeH - 3 ? bladeCol : PAL.grassMid;
          ctx.fillRect(bx, by, 1, 1);
        }
      }
    }
  }

  // Tiny vivid Andean orchids & bromeliads tucked around foreground mossy crevices
  function drawAndeanOrchidsAndFlora(ctx) {
    const spots = [
      [126, 616, 0], [218, 634, 1], [312, 608, 2], [412, 632, 0],
      [486, 654, 1], [548, 666, 2], [752, 676, 0], [832, 656, 1],
      [918, 646, 2], [992, 632, 0], [1068, 624, 1], [1142, 618, 2],
      [1218, 626, 0], [1188, 676, 1], [1048, 682, 2], [892, 694, 0]
    ];

    for (let i = 0; i < spots.length; i++) {
      const fx = spots[i][0];
      const fy = spots[i][1];
      const kind = spots[i][2];

      // Tiny dark olive rosette base
      rect(ctx, fx - 3, fy + 1, 7, 2, PAL.mossAbyss);
      rect(ctx, fx - 2, fy, 5, 2, PAL.mossDark);

      if (kind === 0) {
        // Magenta Andean orchid (Waqtay / Wakanki)
        rect(ctx, fx - 1, fy - 2, 3, 2, PAL.orchidMag);
        rect(ctx, fx, fy - 3, 1, 1, PAL.orchidMagHi);
        rect(ctx, fx + 2, fy - 1, 2, 2, PAL.orchidMagHi);
      } else if (kind === 1) {
        // Amber-gold cloud-forest orchid
        rect(ctx, fx - 2, fy - 2, 3, 2, PAL.orchidAmb);
        rect(ctx, fx - 1, fy - 3, 2, 1, PAL.orchidAmbHi);
        rect(ctx, fx + 2, fy - 1, 1, 2, PAL.orchidAmbHi);
      } else {
        // Scarlet Andean bromeliad spike
        rect(ctx, fx - 1, fy - 3, 2, 3, PAL.bromeliadRed);
        rect(ctx, fx, fy - 4, 1, 2, PAL.bromeliadTip);
        rect(ctx, fx - 3, fy - 1, 2, 2, PAL.orchidScar);
        rect(ctx, fx + 1, fy - 1, 2, 2, PAL.orchidScarHi);
      }
    }
  }

  // Assemble asymmetrical overlapping granite outcrops (zero picket-fence repetition!)
  function drawForegroundBouldersAndGrass(ctx) {
    // 1. Full-width sunlit Andean emerald/golden-green hillside grass & mossy scree
    //    (Zero dark void gaps behind any foreground boulder!)
    drawAndeanGrassSlope(ctx);

    // 2. Outcrop 1 — Far-left broad mossy granite shoulder (slanted skirt past y=720)
    drawSculptedBoulder(
      ctx,
      [[0, 608], [62, 598], [134, 606], [198, 632], [254, 676], [292, 722]],
      [[0, 722], [140, 722], [292, 722]],
      138, 0.42, 17.3, 0.88
    );

    // 3. Outcrop 2 — Low broad mid-left tumbled slab with slanted skirts past y=720
    drawSculptedBoulder(
      ctx,
      [[204, 722], [242, 674], [286, 646], [358, 634], [434, 642], [508, 666], [568, 722]],
      [[204, 722], [380, 722], [568, 722]],
      368, -0.35, 39.1, 0.92
    );

    // Small mossy scree wedge tucked naturally between Outcrops 2 & 3
    drawSculptedBoulder(
      ctx,
      [[448, 722], [478, 682], [506, 662], [540, 676], [582, 722]],
      [[448, 722], [516, 722], [582, 722]],
      504, 0.28, 53.7, 0.72
    );

    // 4. Outcrop 3 — HERO center-right tall slanted granite monolith (peak y=594)
    //    Overlook trail at y=545..588 stays 100% unobstructed; skirts flare past y=720!
    drawSculptedBoulder(
      ctx,
      [[494, 722], [552, 654], [608, 616], [656, 594], [696, 608], [748, 646], [802, 684], [858, 722]],
      [[494, 722], [670, 722], [858, 722]],
      658, 0.56, 88.5, 0.38
    );

    // Low jagged scree shoulder overlapping hero right base with NO vertical seam at x=758
    drawSculptedBoulder(
      ctx,
      [[724, 722], [766, 684], [798, 662], [848, 668], [916, 722]],
      [[724, 722], [824, 722], [916, 722]],
      812, -0.44, 107.3, 0.78
    );

    // 5. Outcrop 4 — Mid-right broader mossy granite ledge flaring cleanly past y=720
    drawSculptedBoulder(
      ctx,
      [[842, 722], [890, 674], [928, 642], [998, 636], [1054, 656], [1132, 722]],
      [[842, 722], [990, 722], [1132, 722]],
      978, 0.48, 131.7, 0.80
    );

    // 6. Outcrop 5 — Low sunlit far-right corner outcrop overlapping cleanly past y=720
    drawSculptedBoulder(
      ctx,
      [[1088, 722], [1142, 676], [1186, 650], [1246, 646], [1282, 656]],
      [[1088, 722], [1210, 722], [1282, 722]],
      1212, -0.32, 163.9, 0.62
    );

    // Sunlit golden Andean ichu grass tufts tucked naturally along boulder seams & bases
    const tuftSpots = [
      [182, 642], [238, 674], [322, 648], [454, 676], [526, 684],
      [602, 696], [768, 692], [866, 684], [946, 688], [1062, 672],
      [1132, 684], [1214, 692]
    ];
    for (let i = 0; i < tuftSpots.length; i++) {
      const tx = tuftSpots[i][0];
      const ty = tuftSpots[i][1];
      for (let b = -3; b <= 3; b++) {
        const bh = 6 + ((Math.abs(b) * 3 + i) % 5);
        const lean = b < 0 ? -1 : (b > 0 ? 1 : 0);
        for (let s = 0; s < bh; s++) {
          ctx.fillStyle = s > bh - 3 ? PAL.grassSun : (s > 2 ? PAL.grassGold : PAL.grassBright);
          ctx.fillRect(tx + b * 2 + (s > 3 ? lean : 0), ty - s, 1, 1);
        }
      }
    }

    // Scattered foreground grass blades rooting outcrops seamlessly into soil
    for (let i = 0; i < 64; i++) {
      const gx = 24 + floor(hash2D(i * 23.7, 9.1) * 1236);
      const gy = 668 + floor(hash2D(i * 13.3, 27.5) * 48);
      const h = hash2D(gx, gy);
      rect(ctx, gx, gy, 2, 4, h > 0.5 ? PAL.grassGold : PAL.grassBright);
      rect(ctx, gx + 2, gy + 1, 1, 3, PAL.grassMid);
      if (h > 0.68) rect(ctx, gx - 1, gy - 1, 1, 3, PAL.grassSun);
    }

    // Wild Andean orchids & bromeliads tucked in mossy rock pockets
    drawAndeanOrchidsAndFlora(ctx);
  }

  /* ========================================================================
     Warm Andean Sunlight Glaze & Pass 3 Entry Point
     ======================================================================== */
  function drawSunlightAtmosphere(ctx) {
    // Subtle sunlit upper-right golden-warm glaze across Sacred Plaza floor & walls
    fillEllipse(ctx, 730, 444, 240, 62, PAL.sunTint, 0.08);
    fillEllipse(ctx, 1060, 488, 190, 56, PAL.sunTint, 0.07);
    // Gentle cool shadow anchor along far lower-left cliff corner
    fillPoly(ctx, [
      [0, 650], [220, 720], [0, 720]
    ], PAL.shadowTint, 0.14);
  }

  function drawForegroundCitadel(ctx) {
    // 1. Central Ruined Sacred Plaza, Temples, Terraces & Overlook Trail
    drawWestTerraceLedge(ctx);
    drawEastCitadelTerraceWalk(ctx);
    drawSacredCourtyardFloor(ctx);
    drawRuinedTempleWalls(ctx);
    drawOverlookStoneSteps(ctx);
    drawPanoramicOverlookTrail(ctx);

    // 2. Massive Foreground Mossy Granite Boulders & Andean Grass Ridge
    drawForegroundBouldersAndGrass(ctx);

    // 3. Soft directional sunlight finish
    drawSunlightAtmosphere(ctx);
    ctx.globalAlpha = 1;
  }

  /* ========================================================================
     Register Machu Picchu 3-Pass Backdrop Composition
     ======================================================================== */
  PC.SceneComposer.defineBackdrop('machu-picchu', function (composer) {
    composer.pass(1, 'andean-sky-and-huayna-picchu', function (ctx, mask, c, k) {
      if (PC.MachuPicchuPasses && PC.MachuPicchuPasses.pass1) {
        PC.MachuPicchuPasses.pass1(ctx, mask, c, k);
      }
    });

    composer.pass(2, 'andean-terraces-and-distant-citadel', function (ctx, mask, c, k) {
      if (PC.MachuPicchuPasses && PC.MachuPicchuPasses.pass2) {
        PC.MachuPicchuPasses.pass2(ctx, mask, c, k);
      }
    });

    composer.pass(3, 'sacred-plaza-temples-and-foreground-boulders', function (ctx) {
      drawForegroundCitadel(ctx);
      ctx.globalAlpha = 1;
    });
  });
})(window);

(function(PC){
  'use strict';
  const world=PC.Worlds['machu-picchu'], cfg=world.config;
  const {path,route,rect:r,oval:o,line:l,shade,lamp,tree,awning,rng}=PC.Craft;
  const base=world.renderBackdrop;
  world.renderBackdrop=function(c,config,math,utils,opts){
    base.call(world,c,config,math,utils,opts);
    if(opts && opts.maxPass<3)return;
    c.save();
    const rand=rng(1839), ink='#392935',R=Math.round;
    const sign=(x,y,s)=>PC.PixelFont.drawText(c,s,x,y,{align:'center',color:'#ffecb7',outlineColor:ink});

    // Small warm and cool clumps break the flat bands beneath the grazing llamas.
    for(let i=0;i<1750;i++){
      const x=R(739+rand()*448),y=R(315+rand()*102);
      if(x<865-(410-y)*1.21||y<330&&x>946||x>1100+(y-325)*.73||x>952&&x<1089&&y<354)continue;
      r(c,x,y,1+rand()*4,1,rand()<.5?'#54732e54':'#fff4a974');
      if(i%6===0){
        l(c,x,y,x-2,y-3,'#87a43c');r(c,x+1,y-4,1,4,'#71992d');
        if(i%18===0)r(c,x,y-5,2,2,'#fff7c4');
      }
    }
    // Zig-zag through the contour walls, alternating long landings with short risers.
    function ashlar(x,y,w,h){
      r(c,x,y,w,h,'#323437');
      for(let j=0;j<h-1;j+=6){
        let dx=1;
        while(dx<w-2){
          const b=Math.min(w-dx-1,6+R(rand()*9));
          r(c,x+dx,y+j,b,5,shade('#988d76',rand()*45-24-j*.48));
          r(c,x+dx+1,y+j,b-1,1,'#d8c8a4');
          r(c,x+dx+b-2,y+j+2,2,3,'#685f53');
          dx+=b+1;
        }
      }
    }
    for(const way of [cfg.highTrail,cfg.lowTrail]){
      path(c,way,20,'stone');
      for(let j=1;j<way.length;j++){
        const [x,y]=way[j-1],[X,Y]=way[j];
        if(Math.abs(Y-y)>18){
          path(c,[way[j-1],way[j]],21,'steps');
          for(let k=0;k<5;k++)ashlar(R(x+(X-x)*k/5)-17,R(y+(Y-y)*k/5)-5,8,6);
        }else{
          for(let k=0;k<7;k++)ashlar(R(x+(X-x)*k/7)-4,R(y+(Y-y)*k/7)+10,11,6);
        }
      }
    }
    function hut(x,y,w,h){
      ashlar(x-w/2,y-h,w,h);
      for(let i=0;i<22;i++)r(c,x-6-i*.12,y-22+i,13+i*.24,1,'#302b2a');
      for(const s of [-1,1]){
        r(c,x+s*w*.32-4,y-h+8,10,11,ink);
        r(c,x+s*w*.32-4,y-h+8,2,11,'#6e6550');
      }
      const top=y-h-w*.36;
      for(let j=0;j<w;j++)l(c,x-w/2+j,top+Math.abs(w/2-j)*.58,x-w*.66+j*1.33,y-h+2+rand()*3,shade('#b57232',rand()*66-27));
      l(c,x-w*.65,y-h+3,x,top,'#53361f',2);l(c,x+w*.65,y-h+3,x,top,'#53361f',2);
      l(c,x-w*.65,y-h+1,x,top-2,'#edbb67',2);
    }
    hut(436,219,72,32);
    // A channeled spill down the west edge. Low alpaca grass and irregular rock teeth.
    for(let i=0;i<16;i++){
      const x=215+i*5,y=425+i*4;
      ashlar(x,y,17,8);r(c,x+2,y,10,4,'#538589');r(c,x+4,y,9,1,'#c6ecdd');
    }
    for(let x=0;x<1280;x++){
      const y=R(635+Math.sin(x*.015)*12+Math.sin(x*.059)*5+rand()*4);
      const h=R(15+9*Math.cos(.044*x)+rand()*5);
      r(c,x,y,1,720-y,shade('#3a4141',Math.sin(x*.065)*10+rand()*13));
      r(c,x,y,1,h,shade('#819332',rand()*38));
      for(let j=1;j<7;j++){
        const d=R((720-y-h)*rand());
        r(c,x,y+h+d,1,rand()*12,shade('#626556',rand()*44-d*.6));
      }
    }
    for(let i=0;i<220;i++){
      const x=R(rand()*1280),y=R(661+rand()*80-19*Math.cos(x*.017)),a=R(8+rand()*32);
      const stone=rand()<.46?'#717165':'#555b58';
      for(let j=0;j<a;j++){
        const b=R(Math.sqrt(a*a-(a-j)**2)*.92+Math.sin(j*.45)*2);
        r(c,x-b,y+j,b*2,1,shade(stone,rand()*19-j*1.1));
        r(c,x-b,y+j,b*.78,1,shade(stone,27+rand()*18-j*.88));
        if(j<a*.23)r(c,x-b,y+j,b*1.7,1,shade('#91a83d',rand()*60-j*6));
      }
      for(let j=0;j<16;j++)l(c,x,y+3,x+(rand()-.5)*34,y-rand()*14,rand()<.5?'#516422':'#abbe49');
    }
    for(const [x,y,h] of [[93,591,80],[181,627,106],[335,666,91],[1111,651,88],[1080,633,54],[932,679,77],[613,651,49]])tree(c,x,y,h);
    for(let j=0;j<46;j++){
      const x=R(rand()*1279),y=R(600+rand()*103);
      for(let k=0;k<7;k++){
        const X=x+rand()*13;
        l(c,X,y,X+2,y-9,'#576529');r(c,X+1,y-11,3,3,k%3?'#e99e3e':'#d74a38');
      }
    }
    c.restore();
  };
})(window.PixelCity);
