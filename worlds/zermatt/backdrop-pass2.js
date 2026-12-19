/* ==========================================================================
   World Pack: Zermatt, Switzerland — backdrop-pass2.js
   - 640x360 ShaderKit terrain pass (snow valley slope, Gorner Gorge ravine,
     vertical Vispa glacial stream, right monumental granite crag & chasm)
   - 1280x720 crisp pixel architecture: snow-laden spruce forests,
     diagonal 5-arch Landwasser-style stone viaduct, tunnel portals,
     catenary masts, and high alpine cable-car station/pylons/cable
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  PC.ZermattPasses = PC.ZermattPasses || {};

  const SK = PC.ShaderKit;
  const { BAYER4, clamp, smoothstep, fbm2, fbm3, ridge3, evalProfile, quantize } = SK;
  const hash = PC.MathUtils.hash2D;
  const round = Math.round;

  const W = 640;
  const H = 360;

  // Exported exact viaduct & cable-car geometry shared with sprites.js and effects.js
  const VIADUCT = {
    x0: 274, y0: 432,
    x1: 912, y1: 326
  };
  const CABLE = {
    ax: 146, ay: 288,
    bx: 616, by: 196
  };
  const CHAIRLIFT = {
    ax: 940, ay: 326,
    bx: 1272, by: 266
  };
  PC.ZermattPasses.VIADUCT = VIADUCT;
  PC.ZermattPasses.CABLE = CABLE;
  PC.ZermattPasses.CHAIRLIFT = CHAIRLIFT;

  // Snow valley slope palette (left hillside descending toward gorge)
  const SNOW_SLOPE_PAL = [
    [ 52,  66,  98],
    [ 86, 108, 144],
    [136, 160, 192],
    [194, 212, 232],
    [232, 240, 248]
  ];

  // Shadowed deep Gorner Gorge rock palette
  const GORGE_PAL = [
    [ 18,  23,  38],
    [ 30,  38,  58],
    [ 46,  56,  80],
    [ 68,  80, 106],
    [ 98, 112, 138]
  ];

  // Right monumental granite crag palette (warm dusk-touched limestone/granite)
  const CRAG_PAL = [
    [ 22,  25,  40],
    [ 42,  46,  66],
    [ 70,  72,  92],
    [108, 104, 122],
    [152, 142, 152],
    [196, 184, 186]
  ];

  const SNOW_CAP_PAL = [
    [136, 158, 190],
    [186, 206, 228],
    [226, 236, 246],
    [252, 250, 246]
  ];

  // Left valley slope top edge (x_640=0..250)
  const LEFT_SLOPE_TOP = [
    [  0, 184], [ 52, 194], [108, 202], [156, 208], [210, 218], [254, 248]
  ];
  // Right viaduct cliff shoulder (x_640=438..640)
  const RIGHT_CLIFF_TOP = [
    [438, 188], [468, 174], [516, 176], [568, 168], [612, 162], [640, 168]
  ];
  // Foreground Ibex crag: Left Launch Ledge (x_640=432..498, y_640~269 -> 1280 y=538)
  const IBEX_LEFT_TOP = [
    [430, 312], [442, 286], [456, 272], [486, 268], [500, 274], [504, 304]
  ];
  // Foreground Ibex crag: Right High Pinnacle (x_640=538..640, y_640~246 -> 1280 y=492)
  const IBEX_RIGHT_TOP = [
    [536, 304], [546, 268], [562, 246], [596, 244], [624, 236], [640, 232]
  ];

  function renderTerrainShader(ctx) {
    const off = document.createElement('canvas');
    off.width = W;
    off.height = H;
    const octx = off.getContext('2d');
    const img = octx.createImageData(W, H);
    const data = img.data;

    for (let y = 160; y < H; y++) {
      const by4 = (y & 3) << 2;
      for (let x = 0; x < W; x++) {
        const bayer = BAYER4[by4 | (x & 3)];
        const pIdx = (y * W + x) << 2;
        let drawn = false;
        let col = null;

        // 1. Left snow-blanketed Valais alpine slope supporting the chalet village
        if (x < 258 && y >= 180) {
          const topY = evalProfile(LEFT_SLOPE_TOP, x) + (fbm2(x * 0.05, 1.8) - 0.5) * 6.0;
          if (y >= topY) {
            const n = fbm3(x * 0.045 + 2.1, y * 0.055 + 3.4);
            const r = ridge3(x * 0.052, y * 0.068);
            const edgeLit = clamp(0.76 - (y - topY) / 110 + (n - 0.5) * 0.36, 0, 1);
            col = r < 0.36 && y > topY + 18 && x > 140
              ? quantize(GORGE_PAL, edgeLit * 0.9, bayer, 0.25)
              : quantize(SNOW_SLOPE_PAL, edgeLit, bayer, 0.28);
            drawn = true;
          }
        }

        // 2. Deep shadowed Gorner Gorge chasm walls (x_640=180..480, y_640=214..360)
        if (x >= 170 && x <= 480 && y >= 214) {
          const gorgeRimL = 220 + (y - 214) * 0.45 + (fbm2(4.2, y * 0.06) - 0.5) * 14;
          const gorgeRimR = 456 - (y - 214) * 0.28 + (fbm2(9.1, y * 0.05) - 0.5) * 12;
          if (x > gorgeRimL - 36 && x < gorgeRimR + 40 && y >= 216) {
            const r = ridge3(x * 0.062, y * 0.044);
            const n = fbm3(x * 0.09, y * 0.07);
            const midDist = Math.abs(x - 332) / 96;
            const lit = clamp(r * 0.42 + n * 0.32 + midDist * 0.26 - 0.14, 0, 1);
            // Vertical icy Vispa glacial stream gleaming softly out of the shadowed gorge mist
            const streamCx = 326 + Math.sin(y * 0.085) * 10 + (fbm2(y * 0.06, 2.2) - 0.5) * 6;
            const streamW = 4 + (y - 220) * 0.10;
            if (y > 246 && Math.abs(x - streamCx) < streamW) {
              const mistFade = smoothstep(246, 272, y);
              const sT = clamp(0.42 + (1 - Math.abs(x - streamCx) / streamW) * 0.52 + (n - 0.5) * 0.22, 0, 1);
              const sCol = sT > 0.72 ? [178, 218, 238] : (sT > 0.45 ? [72, 134, 172] : [34, 74, 110]);
              const gCol = quantize(GORGE_PAL, lit, bayer, 0.24);
              col = [
                Math.round(gCol[0] + (sCol[0] - gCol[0]) * mistFade),
                Math.round(gCol[1] + (sCol[1] - gCol[1]) * mistFade),
                Math.round(gCol[2] + (sCol[2] - gCol[2]) * mistFade)
              ];
            } else {
              col = quantize(GORGE_PAL, lit, bayer, 0.24);
            }
            drawn = true;
          }
        }

        // 3. Right background sheer granite cliff holding the viaduct east tunnel portal
        if (x >= 434 && y >= 158) {
          const topY = evalProfile(RIGHT_CLIFF_TOP, x) + (ridge3(x * 0.058, 7.1) - 0.5) * 5.0;
          if (y >= topY) {
            const h0 = ridge3(x * 0.064, y * 0.036) * 0.62 + fbm3(x * 0.085, y * 0.062) * 0.38;
            const hx = ridge3(x * 0.064 + 0.12, y * 0.036) * 0.62 + fbm3(x * 0.085 + 0.12, y * 0.062) * 0.38;
            const lit = clamp(0.32 + (hx - h0) * 3.0 + (1 - (y - topY) / 140) * 0.28, 0, 1);
            const snowLip = y - topY < 6 + (fbm2(x * 0.09, 2.4) * 5);
            if (snowLip) {
              col = quantize(SNOW_CAP_PAL, clamp(0.62 + (hx - h0) * 1.6, 0, 1), bayer, 0.22);
            } else {
              // Organic recessed canyon shadow behind the Ibex chasm (ragged top, no hard seam)
              const gapJitterL = (fbm2(y * 0.075, 2.7) - 0.5) * 14;
              const gapJitterR = (fbm2(y * 0.075, 6.1) - 0.5) * 14;
              const gapTop = 214 + (fbm2(x * 0.16, 4.3) - 0.5) * 28;
              const gapLeft = 496 + (y - 270) * 0.08 + gapJitterL;
              const gapRight = 544 - (y - 266) * 0.12 + gapJitterR;
              const gapMask =
                smoothstep(gapLeft - 14, gapLeft + 6, x) *
                smoothstep(gapRight + 14, gapRight - 6, x) *
                smoothstep(gapTop, gapTop + 34, y);
              const recessedLit = clamp(lit * (1 - gapMask * 0.72) - gapMask * 0.12, 0, 1);
              col = quantize(CRAG_PAL, recessedLit, bayer, 0.25);
            }
            drawn = true;
          }
        }

        // 4. Right Foreground Monumental IBEX Granite Crags & Open Chasm (x_640=428..640)
        //    Left Launch Ledge (x~478, y~269 -> 1280 (956, 538))
        //    Open chasm between x_640=500..538 (1280 x=1000..1076)
        //    Right High Pinnacle (x~564, y~246 -> 1280 (1128, 492))
        if (x >= 428 && y >= 224) {
          const inLeftLedge = x <= 504;
          const inRightPin = x >= 536;
          let topY = 999;
          let leftEdge = 999;
          let rightEdge = -1;

          if (inLeftLedge) {
            topY = evalProfile(IBEX_LEFT_TOP, x) + (fbm2(x * 0.11, 5.2) - 0.5) * 2.2;
            leftEdge = 442 - (y - 280) * 0.22;
            rightEdge = 499 + (y - 274) * 0.09;
          } else if (inRightPin) {
            topY = evalProfile(IBEX_RIGHT_TOP, x) + (fbm2(x * 0.09, 8.7) - 0.5) * 2.2;
            leftEdge = 544 - (y - 268) * 0.14;
            rightEdge = 640;
          }

          if (y >= topY && x >= leftEdge && x <= rightEdge) {
            const px = x * 0.068 + 3.2;
            const py = y * 0.056 + 1.4;
            const h0 = ridge3(px, py) * 0.68 + fbm3(px * 1.4, py * 1.4) * 0.32;
            const hx = ridge3(px + 0.12, py) * 0.68 + fbm3((px + 0.12) * 1.4, py * 1.4) * 0.32;
            const hy = ridge3(px, py + 0.12) * 0.68 + fbm3(px * 1.4, (py + 0.12) * 1.4) * 0.32;
            let lit = 0.36 + (hx - h0) * 3.4 - (hy - h0) * 2.2;
            // Warm sunset bounce light on upper granite faces
            lit += smoothstep(40, 0, y - topY) * 0.22;
            // Deep dramatic vertical crevice along cliff side
            if (Math.abs(x - rightEdge) < 5 && inLeftLedge) lit -= 0.18;
            if (Math.abs(x - leftEdge) < 5 && inRightPin) lit += 0.12;

            // Thick wind-packed snowdrifts capping both leaping ledges
            const capThickness = 5.5 + fbm2(x * 0.14, 3.1) * 4.5;
            if (y - topY < capThickness) {
              col = quantize(SNOW_CAP_PAL, clamp(0.70 + (hx - h0) * 1.5 - (y - topY) * 0.05, 0, 1), bayer, 0.20);
            } else {
              col = quantize(CRAG_PAL, clamp(lit, 0, 1), bayer, 0.24);
            }
            // Crisp 1px rock silhouette rim
            if (y - topY < 1.1) {
              col = [252, 244, 238];
            } else if (Math.abs(x - rightEdge) < 1.0 && inLeftLedge) {
              col = [22, 25, 40];
            } else if (Math.abs(x - leftEdge) < 1.0 && inRightPin) {
              col = [22, 25, 40];
            }
            drawn = true;
          }
        }

        if (drawn && col) {
          data[pIdx] = col[0];
          data[pIdx + 1] = col[1];
          data[pIdx + 2] = col[2];
          data[pIdx + 3] = 255;
        } else {
          data[pIdx + 3] = 0;
        }
      }
    }

    octx.putImageData(img, 0, 0);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(off, 0, 0, W * 2, H * 2);
    off.width = 0;
    off.height = 0;
  }

  function drawSnowSpruce(ctx, cx, baseY, h, seed) {
    const trunkH = Math.max(4, round(h * 0.20));
    ctx.fillStyle = '#1d1c29';
    ctx.fillRect(cx - 2, baseY - trunkH, 4, trunkH);
    const layers = Math.max(3, Math.round(h / 11));
    for (let i = 0; i < layers; i++) {
      const t = i / layers;
      const ly = round(baseY - trunkH - (layers - i) * ((h - trunkH) / layers));
      const halfW = round(3 + t * h * 0.28 + (hash(seed, i) - 0.5) * 2);
      // Dark alpine pine bough shadow
      ctx.fillStyle = '#162629';
      ctx.fillRect(cx - halfW, ly, halfW * 2, 7);
      // Emerald spruce needles
      ctx.fillStyle = i % 2 ? '#23423b' : '#2e5449';
      ctx.fillRect(cx - halfW + 1, ly + 1, Math.max(2, halfW * 2 - 2), 4);
      // Snow cap clinging to upper branches
      ctx.fillStyle = '#dce8f5';
      ctx.fillRect(cx - halfW + 1, ly, Math.max(2, halfW * 2 - 3), 2);
      if (halfW > 4) {
        ctx.fillStyle = '#f5f8fc';
        ctx.fillRect(cx + 1, ly, Math.max(2, halfW - 3), 1);
      }
    }
  }

  function drawCableCarSystem(g) {
    const { rect, frame, line, poly, ink } = g;
    const { ax, ay, bx, by } = CABLE;

    // Upper glacier ridge intermediate station mast (right end on Matterhorn flank)
    frame(bx - 12, by - 22, 24, 24, '#3d475e', ink);
    rect(bx - 10, by - 20, 20, 4, '#c9342b');
    rect(bx - 6, by - 14, 12, 8, '#ffd87a');
    poly([[bx - 15, by - 22], [bx, by - 32], [bx + 15, by - 22]], '#dce8f5', ink);
    rect(bx - 2, by + 2, 4, 48, '#2b3347');

    // Steel truss tower pylon near upper-left chalet ridge (legs grounded deep behind valley!)
    frame(ax - 8, ay - 22, 16, 20, '#363f57', ink);
    rect(ax - 6, ay - 20, 12, 3, '#c9342b');
    rect(ax - 2, ay - 2, 4, 118, '#242c3e');
    line(ax - 18, ay + 116, ax, ay - 2, '#1f2636', 2);
    line(ax + 18, ay + 116, ax, ay - 2, '#1f2636', 2);

    // Taut steel aerial haul & track cables
    line(ax, ay - 14, bx, by - 14, '#1b2236', 2);
    line(ax, ay - 11, bx, by - 11, '#8ea1bd', 1);
  }

  function drawWinterLarch(ctx, cx, baseY, h, seed) {
    const trunkH = Math.max(4, round(h * 0.22));
    ctx.fillStyle = '#2d1f18';
    ctx.fillRect(cx - 2, baseY - trunkH, 4, trunkH);
    const layers = Math.max(3, Math.round(h / 10));
    for (let i = 0; i < layers; i++) {
      const t = i / layers;
      const ly = round(baseY - trunkH - (layers - i) * ((h - trunkH) / layers));
      const halfW = round(3 + t * h * 0.27 + (hash(seed, i) - 0.5) * 2);
      ctx.fillStyle = '#6e451e';
      ctx.fillRect(cx - halfW, ly, halfW * 2, 7);
      ctx.fillStyle = i % 2 ? '#c98f3a' : '#e0a94c';
      ctx.fillRect(cx - halfW + 1, ly + 1, Math.max(2, halfW * 2 - 2), 4);
      // Warm sunlit snow dust along upper golden boughs
      ctx.fillStyle = '#f2e8dc';
      ctx.fillRect(cx - halfW + 2, ly, Math.max(2, halfW * 2 - 4), 1);
      if (halfW > 4) {
        ctx.fillStyle = '#fff5e0';
        ctx.fillRect(cx, ly + 1, Math.max(2, halfW - 2), 1);
      }
    }
  }

  function drawSnowBoulder(ctx, cx, cy, rx, ry) {
    ctx.fillStyle = '#1d2236';
    ctx.fillRect(cx - rx, cy - ry + 2, rx * 2, ry * 2 - 2);
    ctx.fillStyle = '#5a6278';
    ctx.fillRect(cx - rx + 1, cy - ry + 3, rx * 2 - 2, ry * 2 - 4);
    ctx.fillStyle = '#dce8f5';
    ctx.fillRect(cx - rx + 1, cy - ry + 2, rx * 2 - 3, Math.max(2, ry - 1));
    ctx.fillStyle = '#f5f9fd';
    ctx.fillRect(cx - rx + 2, cy - ry + 2, Math.max(2, rx - 1), 1);
  }

  function drawUnderViaductValley(g) {
    const { ctx, rect, frame, poly, line, sign, ink } = g;

    // 1. Alpine Ski Piste ("PISTE 1") sweeping diagonally down-right behind Arches 1-2
    poly([
      [272, 422], [430, 412], [626, 486], [626, 560], [272, 560]
    ], '#b8cfe6', ink);
    // Crisp corduroy snow slope bands angling downhill
    for (let i = 0; i < 12; i++) {
      const sy = 426 + i * 11;
      const sx = 276 + i * 18;
      rect(sx, sy, 236, 4, i % 2 === 0 ? '#dce8f5' : '#cddff2');
      rect(sx + 10, sy + 5, 220, 2, '#eef5fc');
    }
    // Orange alpine safety mesh net along the right edge of the ski run
    for (let i = 0; i < 7; i++) {
      const fx = 424 + i * 28;
      const fy = 426 + i * 15;
      rect(fx, fy - 10, 2, 12, '#3b2820');
      rect(fx + 2, fy - 8, 24, 2, '#e86f38');
      rect(fx + 2, fy - 4, 24, 2, '#c95326');
    }
    // Alternating red & blue slalom gate poles strictly visible inside Arches 2-3 (clear of station roof!)
    const gates = [
      [458, 466, true], [488, 480, false], [516, 496, true],
      [540, 512, false], [568, 528, true], [472, 518, false],
      [506, 538, true]
    ];
    for (let i = 0; i < gates.length; i++) {
      const [gx, gy, isRed] = gates[i];
      rect(gx, gy - 16, 2, 16, isRed ? '#c9342b' : '#2c72bd');
      rect(gx + 2, gy - 15, 7, 5, isRed ? '#e85a4f' : '#4a96e0');
    }
    // Tiny snow-roofed ski timing cabin framed inside Arch 2
    frame(454, 446, 40, 26, '#6e4938', ink);
    rect(458, 452, 12, 10, '#ffd87a');
    rect(474, 452, 14, 10, '#ffae54');
    poly([[450, 448], [474, 434], [498, 448]], '#eaf2fa', ink);
    sign(474, 436, 'PISTE', '#2c72bd', '#ffffff', 1);

    // 2. Frozen Alpine Ice Rink nestled cleanly beneath Arches 3-4 (x=564..796, y=476..556)
    // Snow terrace apron supporting the rink
    poly([
      [554, 476], [806, 476], [818, 560], [542, 560]
    ], '#c8dcf0', '#7e93b0');
    // Timber dasher boards framing the skating oval
    frame(566, 486, 228, 66, '#5c3c2e', ink);
    rect(568, 488, 224, 5, '#dce8f5');
    // Gleaming cyan-ice skating surface with diagonal skate scratches
    frame(572, 494, 216, 52, '#b6e2f5', '#5280a6');
    rect(576, 498, 208, 44, '#d0effc');
    poly([[584, 502], [656, 502], [612, 540], [584, 540]], '#e8f7ff');
    poly([[704, 500], [768, 500], [728, 540], [678, 540]], '#e4f5ff');
    line(596, 514, 650, 528, '#9fd4ed', 1);
    line(666, 510, 722, 530, '#9fd4ed', 1);
    // Warm perimeter fairy-light posts around the rink
    const rPosts = [574, 628, 682, 736, 788];
    for (let i = 0; i < rPosts.length; i++) {
      const px = rPosts[i];
      rect(px, 472, 2, 16, '#2b3347');
      rect(px - 1, 470, 4, 4, '#ffd87a');
    }
    line(575, 473, 789, 473, '#4a3f4a', 1);
    // Distant misty alpine treeline & snowbank filling the shadowed gorge behind the ice rink
    for (let tx = 532; tx <= 804; tx += 14) {
      const th = 22 + ((tx * 7) % 14);
      const tb = 482;
      poly([[tx - 10, tb], [tx, tb - th], [tx + 10, tb]], (tx % 28 === 0) ? '#23334c' : '#2a3d5a');
      rect(tx - 4, tb - Math.round(th * 0.65), 8, 2, '#6d84a6');
    }
    rect(530, 474, 276, 12, '#9eb4d1');

    // Cozy timber skate-rental hut tucked left of the rink (visible inside Arch 3)
    frame(586, 456, 46, 30, '#6b4534', ink);
    rect(592, 464, 12, 12, '#ffd87a');
    rect(608, 464, 16, 12, '#ffae54');
    poly([[582, 458], [609, 442], [636, 458]], '#eaf2fa', ink);
    sign(609, 445, 'ICE RINK', '#1e5b82', '#fff5e0', 1);

    // 3. Vispa Glacial Waterfall & Arched Stone Footbridge (Arch 5, x=800..872) — organic rock ledges!
    poly([
      [792, 560], [792, 472], [802, 454], [808, 434], [818, 426],
      [848, 426], [858, 436], [866, 456], [876, 476], [876, 560]
    ], '#29334a', ink);
    // Stepped wet alpine gorge granite flanking the turquoise cascade
    poly([
      [800, 554], [802, 462], [812, 436], [854, 436], [864, 464], [866, 554]
    ], '#1f283d');
    rect(812, 436, 42, 118, '#387ea6');
    rect(818, 436, 30, 116, '#5cc4e6');
    rect(824, 440, 18, 110, '#a6e8fa');
    // Frothy snow-draped upper lip & plunge foam
    rect(808, 434, 50, 6, '#dce8f5');
    rect(812, 436, 42, 4, '#ffffff');
    rect(808, 534, 50, 12, '#c8f0ff');
    rect(816, 538, 34, 8, '#ffffff');
    // Small arched alpine stone footbridge crossing the waterfall
    poly([
      [796, 508], [828, 498], [860, 508], [860, 518], [848, 518],
      [838, 508], [818, 508], [808, 518], [796, 518]
    ], '#7c8499', ink);
    rect(800, 500, 56, 3, '#e6eff8');
    for (let bx = 804; bx <= 852; bx += 12) {
      rect(bx, 494, 2, 7, '#454c5e');
    }
    line(802, 495, 854, 495, '#c9d4e6', 1);

    // Scenic conifers & boulders softening the piste / rink boundary
    drawSnowSpruce(ctx, 548, 488, 34, 301);
    drawWinterLarch(ctx, 566, 486, 30, 307);
    drawSnowSpruce(ctx, 780, 482, 32, 311);
    drawSnowBoulder(ctx, 536, 540, 10, 6);
    drawSnowBoulder(ctx, 796, 542, 9, 5);
  }

  function drawMountainRefugeAndChairlift(g) {
    const { ctx, rect, frame, poly, line, sign, ink } = g;
    const { ax, ay, bx, by } = CHAIRLIFT;

    // 1. Cozy Mountain Refuge Cabin perched atop right ridge shoulder (x=942..1002)
    const rx = 944;
    const ry = 310;
    frame(rx - 4, ry + 32, 62, 10, '#5a6175', ink);
    frame(rx, ry, 54, 34, '#704b38', ink);
    rect(rx + 46, ry + 1, 7, 32, '#472d22');
    // Glowing amber chalet windows
    rect(rx + 6, ry + 10, 11, 10, '#ffd87a');
    rect(rx + 22, ry + 10, 11, 10, '#ffd87a');
    rect(rx + 38, ry + 12, 9, 12, '#ffae54');
    // Snow-laden pitched gable roof & stone chimney
    frame(rx + 8, ry - 20, 8, 12, '#5d6375', ink);
    rect(rx + 7, ry - 22, 10, 3, '#f0f5fa');
    poly([[rx - 6, ry + 2], [rx + 27, ry - 18], [rx + 60, ry + 2]], '#473026', ink);
    poly([[rx - 7, ry], [rx + 27, ry - 21], [rx + 61, ry], [rx + 58, ry + 4], [rx + 27, ry - 15], [rx - 4, ry + 4]], '#eaf2fa', '#8ca2bf');
    // Swiss flag on refuge gable
    rect(rx + 44, ry + 2, 8, 8, '#c9342b');
    rect(rx + 47, ry + 4, 2, 4, '#ffffff');
    rect(rx + 46, ry + 5, 4, 2, '#ffffff');
    sign(rx + 27, ry - 26, 'REFUGE', '#8f2226', '#fff5e0', 1);

    // 2. Rothorn / Sunnegga Chairlift along upper-right ridge (live chairs animated in effects.js!)
    const pylons = [0.0, 0.45, 0.92];
    for (let i = 0; i < pylons.length; i++) {
      const u = pylons[i];
      const px = round(ax + (bx - ax) * u);
      const py = round(ay + (by - ay) * u);
      // Tapered steel lift mast & T-bar crossarm
      rect(px - 2, py - 12, 4, 52, '#2d364d');
      rect(px - 10, py - 12, 20, 3, '#4f5b78');
      line(px - 9, py + 38, px, py + 6, '#1f2636', 2);
      line(px + 9, py + 38, px, py + 6, '#1f2636', 2);
      rect(px - 9, py - 14, 4, 4, '#c9342b');
      rect(px + 5, py - 14, 4, 4, '#c9342b');
    }
    // Upper ridge motor shed near right edge
    frame(bx - 16, by - 14, 28, 22, '#3d475e', ink);
    rect(bx - 14, by - 12, 24, 4, '#c9342b');
    rect(bx - 10, by - 6, 12, 8, '#ffd87a');
    poly([[bx - 19, by - 14], [bx - 2, by - 24], [bx + 15, by - 14]], '#eaf2fa', ink);
    sign(bx - 24, by - 31, 'ROTHORN', '#2b3347', '#ffd87a', 1);
    // Taut dual haul cables
    line(ax, ay - 12, bx, by - 12, '#1b2236', 2);
    line(ax, ay - 9, bx, by - 9, '#8ea1bd', 1);

    // 3. Weathered alpine wooden summit cross & yellow trail post on far-right pinnacle
    const cx = 1238;
    const cy = 468;
    rect(cx - 2, cy - 36, 4, 38, '#593b2d');
    rect(cx - 10, cy - 28, 20, 4, '#593b2d');
    rect(cx - 1, cy - 35, 2, 34, '#8a6242');
    rect(cx - 9, cy - 27, 18, 2, '#f0f5fa');
    // Yellow Swiss Wanderweg marker near cross
    rect(cx - 18, cy - 18, 3, 20, '#3b2820');
    rect(cx - 26, cy - 16, 12, 5, '#f0b83a');

    // 4. Wind-sculpted cliffside dwarf pines clinging to rocky crags
    drawSnowSpruce(ctx, 888, 520, 26, 401);
    drawSnowSpruce(ctx, 1246, 560, 28, 409);
  }

  function drawLandwasserViaduct(g) {
    const { ctx, rect, frame, poly, line, ink } = g;
    const { x0, y0, x1, y1 } = VIADUCT;
    const dx = x1 - x0;
    const dy = y1 - y0;
    const deckH = 18;
    const arches = 5;

    // 1. Stone bridge piers plunging straight down into the snowy Gorner Gorge
    for (let i = 0; i <= arches; i++) {
      const t = i / arches;
      const px = round(x0 + dx * t);
      const py = round(y0 + dy * t);
      const pierBot = 720;
      // Clear valley floor behind the viaduct before deep shadows
      const wTop = 18;
      const wBot = 34;
      // Tapered battered Valais granite pier
      poly([
        [px - (wTop >> 1), py + deckH - 2],
        [px + (wTop >> 1), py + deckH - 2],
        [px + (wBot >> 1), pierBot],
        [px - (wBot >> 1), pierBot]
      ], '#697082', ink);
      // Warm dusk highlight edge on right side of pier
      poly([
        [px + 2, py + deckH - 2],
        [px + (wTop >> 1) - 1, py + deckH - 2],
        [px + (wBot >> 1) - 2, pierBot],
        [px + 5, pierBot]
      ], '#9aa0b0');
      // Crisp horizontal ashlar stone bands
      for (let sy = py + 28; sy < pierBot; sy += 22) {
        const u = (sy - (py + deckH)) / (pierBot - (py + deckH));
        const hw = round((wTop + (wBot - wTop) * u) * 0.5);
        rect(px - hw + 1, sy, hw * 2 - 2, 2, '#454b5c');
      }
    }

    // 2. Sweeping semicircular stone viaduct arches between piers
    for (let i = 0; i < arches; i++) {
      const tA = i / arches;
      const tB = (i + 1) / arches;
      const ax = round(x0 + dx * tA) + 9;
      const bx = round(x0 + dx * tB) - 9;
      const ay = round(y0 + dy * tA) + deckH - 2;
      const by = round(y0 + dy * tB) + deckH - 2;
      const span = bx - ax;
      const midX = (ax + bx) * 0.5;
      const archR = span * 0.5;

      for (let sx = ax; sx <= bx; sx++) {
        const u = (sx - ax) / Math.max(1, span);
        const topY = round(ay + (by - ay) * u);
        const nx = (sx - midX) / Math.max(1, archR);
        const drop = Math.round(Math.sqrt(Math.max(0, 1 - nx * nx)) * (archR * 0.68));
        const archLipY = topY + Math.round(archR * 0.72) - drop;
        const fillH = Math.max(4, archLipY - topY);
        rect(sx, topY, 1, fillH, '#767d90');
        // Shaded inner voussoir soffit rim
        rect(sx, archLipY - 3, 1, 3, '#3b4254');
        rect(sx, archLipY, 1, 2, ink);
      }
    }

    // 3. Diagonal railway roadbed deck, stone parapet & snow trim
    for (let sx = x0 - 12; sx <= x1 + 12; sx++) {
      const u = clamp((sx - x0) / dx, 0, 1);
      const sy = round(y0 + dy * u);
      rect(sx, sy, 1, deckH, '#5b6378');
      rect(sx, sy, 1, 4, '#cfd9e6');      // snow-dusted parapet cap
      rect(sx, sy + 4, 1, 2, '#9aa4b8');
      rect(sx, sy + deckH - 3, 1, 3, ink);
    }

    // Steel overhead Swiss catenary masts & electric wire
    for (let i = 0; i <= arches; i++) {
      const t = i / arches;
      const mx = round(x0 + dx * t);
      const my = round(y0 + dy * t);
      rect(mx - 1, my - 34, 3, 34, '#242c3e');
      rect(mx - 6, my - 33, 13, 2, '#242c3e');
    }
    line(x0 - 8, y0 - 30, x1 + 8, y1 - 30, '#2a3347', 1);

    // 4. Left & Right Carved Stone Tunnel Portals framing the diagonal viaduct
    const drawPortal = (cx, cy, faceRight) => {
      const dir = faceRight ? 1 : -1;
      frame(cx - 18, cy - 38, 36, 56, '#62697a', ink);
      rect(cx - 16, cy - 36, 32, 5, '#e8f0f8'); // snow cornice
      rect(cx - 14, cy - 26, 28, 3, '#3c4354');
      // Dark arched rock tunnel bore
      const bx = cx + dir * 2;
      rect(bx - 10, cy - 22, 20, 26, '#0d101c');
      rect(bx - 8, cy - 26, 16, 6, '#0d101c');
      rect(bx - 12, cy - 24, 2, 28, '#9aa4b8');
      rect(bx + 10, cy - 24, 2, 28, '#9aa4b8');
    };
    drawPortal(x0 - 10, y0, true);
    drawPortal(x1 + 10, y1, false);

    // Crisp Swiss railway sign on center arch pier
    const midX = round((x0 + x1) * 0.5);
    const midY = round((y0 + y1) * 0.5) + 46;
    ctx.globalAlpha = 0.92;
    g.sign(midX, midY, 'GORNERGRAT', '#8f2226', '#fff5e0', 1);
    ctx.globalAlpha = 1;

    // Twin railway tunnel signal masts (live green/red aspect lamps painted in effects.js)
    rect(x0 + 11, y0 - 28, 3, 28, '#1f2636');
    frame(x0 + 8, y0 - 40, 9, 14, '#2d364d', ink);
    rect(x1 - 14, y1 - 28, 3, 28, '#1f2636');
    frame(x1 - 17, y1 - 40, 9, 14, '#2d364d', ink);
  }

  function renderPass2(ctx, _mask, cfg) {
    renderTerrainShader(ctx);

    const g = PC.StreetKit.painter(ctx, cfg.palette);

    // Rich under-viaduct alpine valley floor (ski piste, frozen ice rink, Vispa waterfall)
    drawUnderViaductValley(g);

    // Layered multi-species snow-laden spruce & golden winter larch forests
    const leftTrees = [
      [14, 392, 34, 0], [46, 398, 42, 0], [86, 404, 38, 1], [134, 412, 46, 0], [182, 422, 40, 1],
      [228, 434, 44, 0], [272, 456, 36, 1], [322, 474, 38, 0], [386, 488, 34, 0], [434, 502, 32, 1],
      [482, 514, 30, 0], [18, 448, 38, 0], [116, 454, 40, 1], [202, 472, 36, 0],
      [924, 358, 36, 0], [1014, 350, 44, 1], [1052, 344, 38, 0], [1096, 336, 46, 0],
      [1136, 332, 34, 1], [1174, 330, 42, 0], [1218, 326, 44, 1], [1262, 332, 36, 0]
    ];
    for (let i = 0; i < leftTrees.length; i++) {
      const t = leftTrees[i];
      if (t[3] === 1) {
        drawWinterLarch(ctx, t[0], t[1], t[2], i * 19 + 7);
      } else {
        drawSnowSpruce(ctx, t[0], t[1], t[2], i * 17 + 5);
      }
    }
    drawSnowBoulder(ctx, 1028, 348, 10, 5);
    drawSnowBoulder(ctx, 1196, 334, 8, 4);

    drawCableCarSystem(g);
    drawMountainRefugeAndChairlift(g);
    drawLandwasserViaduct(g);
  }

  PC.ZermattPasses.pass2 = renderPass2;
})(window);
