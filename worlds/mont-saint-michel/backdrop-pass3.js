/* ==========================================================================
   World Pack: Mont-Saint-Michel, France — backdrop-pass3.js
   Track B — Monumental Landmark Showcase (1280x720)
   - Registers SceneComposer.defineBackdrop('mont-saint-michel', ...)
   - Orchestrates Pass 1 (sky/bay/reflection), Pass 2 (abbey/bastion/ramparts),
     and Pass 3 (foreground causeway, forecourt, sandbar overlook & marshes):
     1. Sweeping Curved Stone Causeway (Pont-Passerelle): x=0..468
     2. Fortified Gatehouse Forecourt: x=425..585, y=492..546
     3. Tidal Causeway Viewing Ramp & Ribbed Sandbar Overlook: x=245..545, y=585..668
     4. Bottom-Right Pre-Sale Salt-Marsh Meadow & Boulders: x=760..1280, y=575..720
        (keeps x=855..1205, y=630..680 calm & open for grazing sheep actors)
     5. Bottom-Left Mainland Grass & Timber Causeway Approach: x=0..230, y=630..720
   - Strict Zero-GC, integer pixel coordinates, pure hex palette tokens.
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity = global.PixelCity || {};
  const SK = PC.ShaderKit;
  const hash2D = PC.MathUtils.hash2D;
  const fbm2 = SK.fbm2;
  const ridge2 = SK.ridge2;
  const BAYER4 = SK.BAYER4;
  const floor = Math.floor;
  const round = Math.round;
  const min = Math.min;
  const max = Math.max;
  const sin = Math.sin;
  const cos = Math.cos;

  const W = 1280;
  const H = 720;

  // Hoisted pure-hex palette tokens (Zero-GC, no alpha color strings)
  const PAL = {
    ink: '#1f1e26',
    stoneInk: '#292632',

    // Normandy granite causeway & battered quay walls
    stoneAbyss: '#2d2b38',
    stoneDeep: '#3d3a4b',
    stoneShadow: '#4d4a5c',
    stoneDark: '#595768',
    stoneMid: '#767282',
    stoneLight: '#968d94',
    stonePale: '#b5a6a4',
    stoneWarm: '#d4a97d',
    stoneSun: '#ecc28f',
    jointDark: '#3f3d4d',
    jointMid: '#504e5e',

    // Timber guardrails, bollards & fascia beams
    woodDark: '#2e211c',
    woodMid: '#4f382b',
    woodWarm: '#70503b',
    woodLit: '#9c7352',

    // Warm Normandy lantern & bastion archway amber glow
    lampCore: '#ffe6a3',
    lampGold: '#f7be63',
    lampAmber: '#d98a3f',
    lampGlow: '#a65c30',
    lampSubtle: '#734433',

    // Tidal bay water, wet sandbar ripples & sea foam
    waterAbyss: '#202b3d',
    waterDeep: '#2e3e54',
    waterMid: '#45546b',
    waterSlate: '#61677a',
    sandWetDark: '#4d5668',
    sandWetMid: '#6e6f7d',
    sandWetWarm: '#8c7d82',
    sandGold: '#b88f6c',
    sandAmber: '#c99c72',
    sandSunset: '#e2b682',
    foamSoft: '#bfb8ba',
    foamLight: '#ded5cf',
    foamBright: '#f5e8d5',

    // Wet algae / tide line
    algaeAbyss: '#1e2c26',
    algaeDark: '#2c4034',
    algaeMid: '#3f5940',

    // Pre-Sale salt-marsh meadow & dune grass
    marshAbyss: '#1d2d25',
    marshDeep: '#2a4032',
    marshMid: '#3e5c3e',
    marshLight: '#5c7a48',
    marshBright: '#849c54',
    marshCrest: '#b8a85e',
    marshSun: '#d4bf73',

    // Sea-lavender wildflowers
    lavenderDark: '#613c6b',
    lavenderMid: '#8c5e96',
    lavenderLit: '#b584bf',

    // Coastal mossy granite boulders
    rockAbyss: '#23262e',
    rockDeep: '#363942',
    rockDark: '#4c4e57',
    rockMid: '#6b6a70',
    rockLight: '#8c8587',
    rockWarm: '#b39a8c',
    rockRim: '#d4a97d',
    mossDark: '#364f33',
    mossMid: '#517041',
    mossLit: '#789650',

    // Atmospheric contact shadow tint
    shadowTint: '#1c2230',
    sunTint: '#ffd99e'
  };

  const ROCK_RAMP = [
    PAL.rockAbyss,
    PAL.rockDeep,
    PAL.rockDark,
    PAL.rockMid,
    PAL.rockLight,
    PAL.rockWarm
  ];

  const MARSH_RAMP = [
    PAL.marshDeep,
    PAL.marshMid,
    PAL.marshLight,
    PAL.marshBright,
    PAL.marshCrest
  ];

  // Lamp post spacing anchors along the sweeping causeway (matches props)
  const LAMP_XS = [62, 146, 232, 316, 400, 466];

  // --------------------------------------------------------------------------
  // Zero-GC Math & Pixel Primitives
  // --------------------------------------------------------------------------
  function clampVal(v, lo, hi) {
    return v < lo ? lo : (v > hi ? hi : v);
  }

  function bayerAt(x, y) {
    return BAYER4[((y & 3) << 2) | (x & 3)];
  }

  function fillPoly(ctx, pts, color, alpha) {
    if (alpha !== undefined) ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(pts[0][0] | 0, pts[0][1] | 0);
    for (let i = 1; i < pts.length; i++) {
      ctx.lineTo(pts[i][0] | 0, pts[i][1] | 0);
    }
    ctx.closePath();
    ctx.fill();
    if (alpha !== undefined) ctx.globalAlpha = 1;
  }

  function fillEllipse(ctx, cx, cy, rx, ry, color, alpha) {
    if (alpha !== undefined) ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    const x0 = floor(cx - rx);
    const x1 = floor(cx + rx);
    const y0 = floor(cy - ry);
    const y1 = floor(cy + ry);
    const invRx2 = 1 / max(1, rx * rx);
    const invRy2 = 1 / max(1, ry * ry);
    for (let y = y0; y <= y1; y++) {
      const dy = y - cy;
      const ny = dy * dy * invRy2;
      if (ny > 1) continue;
      const halfW = floor(rx * Math.sqrt(1 - ny));
      const left = floor(cx - halfW);
      const width = halfW * 2 + 1;
      if (width > 0) ctx.fillRect(left, y, width, 1);
    }
    if (alpha !== undefined) ctx.globalAlpha = 1;
  }

  function drawSpanLine(ctx, x0, y0, x1, y1, color, thickness) {
    ctx.fillStyle = color;
    const steps = max(1, max(Math.abs(x1 - x0), Math.abs(y1 - y0)));
    const sz = thickness || 1;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const px = round(x0 + (x1 - x0) * t);
      const py = round(y0 + (y1 - y0) * t);
      ctx.fillRect(px, py, sz, sz);
    }
  }

  // --------------------------------------------------------------------------
  // Single Source of Truth: Pont-Passerelle Causeway Curve (x=0..468)
  // --------------------------------------------------------------------------
  function causewayT(x) {
    return clampVal(x / 468, 0, 1);
  }

  function causewayTopY(x) {
    const t = causewayT(x);
    const ease = t * (0.28 + 1.16 * t - 0.44 * t * t);
    return round(646 - 148 * ease);
  }

  function causewayWidth(x) {
    const t = causewayT(x);
    return round(46 - 4 * t);
  }

  function causewayBotY(x) {
    return causewayTopY(x) + causewayWidth(x);
  }

  function causewayCenterY(x) {
    return round((causewayTopY(x) + causewayBotY(x)) * 0.5);
  }

  function smoothstep(edge0, edge1, x) {
    const t = clampVal((x - edge0) / max(1e-6, edge1 - edge0), 0, 1);
    return t * t * (3 - 2 * t);
  }

  // --------------------------------------------------------------------------
  // Sculpted Mossy Granite Boulder (fbm2 + ridge2 + BAYER4 pixel clusters)
  // --------------------------------------------------------------------------
  function drawSculptedBoulder(ctx, cx, cy, rx, ry, seed, mossy, inWater) {
    const x0 = max(0, floor(cx - rx - 3));
    const x1 = min(W - 1, floor(cx + rx + 3));
    const y0 = max(0, floor(cy - ry - 3));
    const y1 = min(H - 1, floor(cy + ry + 3));

    // Contact shadow or water ripple base
    if (inWater) {
      fillEllipse(ctx, cx + 1, cy + ry * 0.62, rx * 1.16, max(2, ry * 0.28), PAL.waterAbyss, 0.42);
      fillEllipse(ctx, cx, cy + ry * 0.56, rx * 1.24, max(2, ry * 0.2), PAL.foamSoft, 0.34);
    } else {
      fillEllipse(ctx, cx + 2, cy + ry * 0.66, rx * 1.08, max(2, ry * 0.26), PAL.shadowTint, 0.38);
    }

    for (let y = y0; y <= y1; y += 2) {
      for (let x = x0; x <= x1; x += 2) {
        const dx = (x - cx) / max(1, rx);
        const dy = (y - cy) / max(1, ry);
        const dist = Math.sqrt(dx * dx + dy * dy);
        const wobble = (fbm2(x * 0.08 + seed, y * 0.08 + seed * 0.7, 2) - 0.5) * 0.36;
        // Slightly flatten bottom edge to ground rock
        const flatBot = dy > 0.35 ? (dy - 0.35) * 0.55 : 0;
        const r = dist + wobble + flatBot;
        if (r > 0.96) continue;

        // Crisp dark outline border
        if (r > 0.86) {
          ctx.fillStyle = (dy > 0.15) ? PAL.ink : PAL.rockAbyss;
          ctx.fillRect(x, y, 2, 2);
          continue;
        }

        // Ridge crag detail + sunset upper-left directional lighting
        const crag = ridge2(x * 0.11 + seed * 1.3, y * 0.11 - seed * 0.5, 2);
        const light = clampVal(0.48 - dx * 0.44 - dy * 0.42 + (crag - 0.48) * 0.36 + bayerAt(x >> 1, y >> 1) * 0.16, 0, 0.99);

        // Wet dark tide line on lower edge in water
        if (inWater && dy > 0.24) {
          ctx.fillStyle = dy > 0.42 ? PAL.algaeAbyss : PAL.algaeDark;
          ctx.fillRect(x, y, 2, 2);
          continue;
        }

        // Mossy cap on upper sunlit crown
        if (mossy && dy < -0.18 && (fbm2(x * 0.14 + seed * 2.1, y * 0.14, 2) > 0.46)) {
          ctx.fillStyle = light > 0.68 ? PAL.mossLit : (light > 0.45 ? PAL.mossMid : PAL.mossDark);
          ctx.fillRect(x, y, 2, 2);
          continue;
        }

        // Sunset rim highlight on upper-left crest
        if (dy < -0.35 && dx < 0.15 && r > 0.68 && light > 0.58) {
          ctx.fillStyle = PAL.rockRim;
        } else {
          const idx = clampVal(floor(light * ROCK_RAMP.length), 0, ROCK_RAMP.length - 1);
          ctx.fillStyle = ROCK_RAMP[idx];
        }
        ctx.fillRect(x, y, 2, 2);
      }
    }

    // Subtle crisp bright water foam ring around submerged boulder
    if (inWater) {
      const ringY = floor(cy + ry * 0.52);
      const ringRx = floor(rx * 1.15);
      for (let x = floor(cx - ringRx); x <= floor(cx + ringRx); x += 2) {
        const nx = (x - cx) / max(1, ringRx);
        if (Math.abs(nx) < 0.96 && hash2D(x, ringY + seed) > 0.32) {
          const ryOff = floor(sin(nx * 1.57) * 1.2 + (1 - nx * nx) * 2.2);
          ctx.fillStyle = Math.abs(nx) < 0.55 ? PAL.foamBright : PAL.foamLight;
          ctx.fillRect(x, ringY + ryOff, 2, 1);
        }
      }
    }
  }

  // --------------------------------------------------------------------------
  // 1. Ribbed Wet Tidal Sandbar Overlook (x=335..545, y=618..668)
  // --------------------------------------------------------------------------
  function drawSandbarOverlook(ctx) {
    const cx = 440;
    const cy = 644;
    const rx = 108;
    const ry = 25;

    // Gentle glistening outer water foam halo
    fillEllipse(ctx, cx, cy + 1, rx + 10, ry + 5, PAL.waterMid, 0.35);
    fillEllipse(ctx, cx, cy, rx + 5, ry + 3, PAL.foamSoft, 0.48);

    for (let y = 614; y <= 674; y += 1) {
      for (let x = 328; x <= 554; x += 2) {
        const dx = (x - cx) / rx;
        const dy = (y - cy) / ry;
        const n = fbm2(x * 0.032 + 4.1, y * 0.065 + 1.7, 2);
        const edge = dx * dx + dy * dy + (n - 0.5) * 0.34;
        if (edge > 1.0) continue;

        // Outer wet foam rim
        if (edge > 0.87) {
          const foamChance = hash2D(x >> 1, y);
          if (foamChance > 0.25) {
            ctx.fillStyle = foamChance > 0.65 ? PAL.foamBright : PAL.foamLight;
            ctx.fillRect(x, y, 2, 1);
          } else {
            ctx.fillStyle = PAL.waterSlate;
            ctx.fillRect(x, y, 2, 1);
          }
          continue;
        }

        // Ribbed tidal sand ripples angled slightly with sunset mirror shimmer
        const ripple = sin(y * 0.82 + x * 0.06 + n * 4.2);
        const shimmer = (1 - edge) * 0.35 + (dx < 0.2 ? 0.14 : -0.04);
        const v = clampVal(0.45 + ripple * 0.24 + shimmer + bayerAt(x >> 1, y) * 0.18, 0, 1);

        if (edge > 0.72) {
          ctx.fillStyle = v > 0.58 ? PAL.sandWetWarm : PAL.sandWetDark;
        } else if (v > 0.78) {
          ctx.fillStyle = PAL.sandSunset;
        } else if (v > 0.60) {
          ctx.fillStyle = PAL.sandAmber;
        } else if (v > 0.44) {
          ctx.fillStyle = PAL.sandGold;
        } else if (v > 0.28) {
          ctx.fillStyle = PAL.sandWetWarm;
        } else {
          ctx.fillStyle = PAL.sandWetMid;
        }
        ctx.fillRect(x, y, 2, 1);
      }
    }

    // Subtle puddle glints reflecting Abbey golden sky
    fillEllipse(ctx, 412, 646, 16, 3, PAL.sandSunset, 0.42);
    fillEllipse(ctx, 468, 639, 14, 2, PAL.foamBright, 0.34);

    // Low mossy granite tidal boulders framing the sandbar overlook cleanly
    drawSculptedBoulder(ctx, 342, 646, 11, 7, 13.7, true, true);
    drawSculptedBoulder(ctx, 360, 658, 9, 6, 21.3, false, true);
    drawSculptedBoulder(ctx, 526, 652, 13, 8, 37.9, true, true);
    drawSculptedBoulder(ctx, 542, 638, 10, 6, 44.1, false, true);
    drawSculptedBoulder(ctx, 488, 663, 8, 5, 58.2, true, true);
    drawSculptedBoulder(ctx, 404, 665, 9, 5, 63.5, false, true);
    // Keep center overlook strip (x=378..508, y=624..654) clean and walkable!
  }

  // --------------------------------------------------------------------------
  // 2. Rhythmic Granite Bridge Piers & Tidal Water Reflections
  // --------------------------------------------------------------------------
  function drawCausewayPiersAndReflections(ctx) {
    // Pier anchor X positions along Pont-Passerelle
    const pierXs = [104, 162, 222, 282, 342, 400, 448];

    // Deep soft shadow band underneath causeway deck
    for (let x = 36; x <= 466; x += 2) {
      const bot = causewayBotY(x);
      const depth = x > 220 ? 16 : 12;
      ctx.globalAlpha = 0.28;
      ctx.fillStyle = PAL.waterAbyss;
      ctx.fillRect(x, bot + 1, 2, depth);
    }
    ctx.globalAlpha = 1;

    for (let i = 0; i < pierXs.length; i++) {
      const px = pierXs[i];
      const deckBot = causewayBotY(px);
      // Taller piers as the causeway arches toward the fortified island
      const pierH = round(16 + (i / (pierXs.length - 1)) * 18);
      const halfW = i > 3 ? 7 : 6;
      const baseY = deckBot + pierH;

      // Vertical wet reflection mirrored into tidal flats
      for (let ry = 0; ry < 22; ry += 2) {
        const wave = round(sin(ry * 0.55 + px * 0.13) * 1.3);
        const alpha = max(0.08, 0.34 - ry * 0.012);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = ry < 6 ? PAL.stoneAbyss : PAL.waterAbyss;
        ctx.fillRect(px - halfW + wave, baseY + ry, halfW * 2, 2);
        if (ry % 4 === 0) {
          ctx.fillStyle = PAL.sandGold;
          ctx.globalAlpha = alpha * 0.45;
          ctx.fillRect(px - halfW + wave + 1, baseY + ry, 3, 1);
        }
      }
      ctx.globalAlpha = 1;

      // Water contact dark ring & pale tidal foam
      fillEllipse(ctx, px, baseY + 1, halfW + 5, 3, PAL.waterAbyss, 0.55);
      fillEllipse(ctx, px, baseY, halfW + 6, 2, PAL.foamLight, 0.5);

      // Granite pier shaft with battered base
      fillPoly(ctx, [
        [px - halfW, deckBot + 4],
        [px + halfW, deckBot + 4],
        [px + halfW + 2, baseY],
        [px - halfW - 2, baseY]
      ], PAL.stoneShadow);

      // Shaded right face + sunlit upper-left rim
      ctx.fillStyle = PAL.stoneAbyss;
      ctx.fillRect(px + 2, deckBot + 4, halfW - 2, pierH - 3);
      ctx.fillStyle = PAL.stoneDark;
      ctx.fillRect(px - halfW, deckBot + 4, 4, pierH - 3);
      ctx.fillStyle = PAL.stoneLight;
      ctx.fillRect(px - halfW, deckBot + 4, 2, max(2, pierH - 10));
      ctx.fillStyle = PAL.stoneWarm;
      ctx.fillRect(px - halfW, deckBot + 5, 1, max(2, pierH - 13));

      // Wet algae tide band near base
      ctx.fillStyle = PAL.algaeDark;
      ctx.fillRect(px - halfW - 1, baseY - 5, halfW * 2 + 2, 5);
      ctx.fillStyle = PAL.algaeAbyss;
      ctx.fillRect(px - halfW - 2, baseY - 2, halfW * 2 + 4, 2);

      // Horizontal masonry courses
      ctx.fillStyle = PAL.stoneInk;
      for (let my = deckBot + 10; my < baseY - 5; my += 6) {
        ctx.fillRect(px - halfW, my, halfW * 2, 1);
      }

      // Pier top cap overhang under bridge fascia
      ctx.fillStyle = PAL.stoneDeep;
      ctx.fillRect(px - halfW - 1, deckBot + 2, halfW * 2 + 2, 3);
    }

    // Horizontal subtle tide ripples skimming across causeway bay foreground
    for (let i = 0; i < 18; i++) {
      const rx = 180 + floor(hash2D(i, 77) * 280);
      const ry = 552 + floor(hash2D(i, 91) * 58);
      if (ry < causewayBotY(rx) + 18) continue;
      const len = 10 + floor(hash2D(i, 105) * 18);
      ctx.globalAlpha = 0.25;
      ctx.fillStyle = i % 3 === 0 ? PAL.sandSunset : PAL.foamSoft;
      ctx.fillRect(rx, ry, len, 1);
    }
    ctx.globalAlpha = 1;
  }

  // --------------------------------------------------------------------------
  // 3. Diagonal Stone Viewing Ramp (x=245..365, y=585..645 -> sandbar)
  // --------------------------------------------------------------------------
  function drawViewingRamp(ctx) {
    // Ramp branches smoothly off the southern side of mid-causeway toward sandbar
    const rampTop = [
      [252, causewayBotY(252) - 4],
      [318, causewayBotY(318) - 4],
      [372, 626],
      [338, 638]
    ];
    const rampSide = [
      [252, causewayBotY(252) + 2],
      [338, 638],
      [338, 646],
      [252, causewayBotY(252) + 10]
    ];

    // Water shadow beneath stone ramp
    fillPoly(ctx, [
      [252, causewayBotY(252) + 8],
      [340, 644],
      [344, 650],
      [252, causewayBotY(252) + 15]
    ], PAL.waterAbyss, 0.36);

    // Side granite wall
    fillPoly(ctx, rampSide, PAL.stoneShadow);
    // Top warm flagstone ramp surface
    fillPoly(ctx, rampTop, PAL.stoneMid);

    // Subtle descending flagstone steps
    for (let s = 1; s < 10; s++) {
      const f = s / 10;
      const lx = round(252 + (338 - 252) * f);
      const ly = round((causewayBotY(252) - 4) + (638 - (causewayBotY(252) - 4)) * f);
      const rx = round(318 + (372 - 318) * f);
      const ry = round((causewayBotY(318) - 4) + (626 - (causewayBotY(318) - 4)) * f);
      drawSpanLine(ctx, lx, ly, rx, ry, s % 2 === 0 ? PAL.stoneLight : PAL.jointMid, 1);
      if (s % 3 === 0) {
        ctx.fillStyle = PAL.stoneWarm;
        ctx.fillRect(lx, ly - 1, 2, 1);
      }
    }

    // Low granite curb & wooden bollard posts along viewing ramp edge
    drawSpanLine(ctx, 252, causewayBotY(252) - 4, 338, 638, PAL.stoneWarm, 1);
    drawSpanLine(ctx, 318, causewayBotY(318) - 4, 372, 626, PAL.stonePale, 1);
    const postCount = 4;
    for (let p = 1; p <= postCount; p++) {
      const f = p / (postCount + 0.4);
      const px = round(254 + (338 - 254) * f);
      const py = round((causewayBotY(254) - 4) + (638 - (causewayBotY(254) - 4)) * f);
      ctx.fillStyle = PAL.woodDark;
      ctx.fillRect(px - 1, py - 8, 3, 9);
      ctx.fillStyle = PAL.woodWarm;
      ctx.fillRect(px - 1, py - 8, 2, 8);
      ctx.fillStyle = PAL.woodLit;
      ctx.fillRect(px - 1, py - 8, 2, 1);
    }
  }

  // --------------------------------------------------------------------------
  // 4. Fortified Gatehouse Forecourt (x=425..585, y=492..546)
  // --------------------------------------------------------------------------
  function drawGatehouseForecourt(ctx) {
    // Contact water shadow & tidal foam apron below battered quay walls
    fillEllipse(ctx, 512, 560, 86, 12, PAL.waterAbyss, 0.45);
    fillEllipse(ctx, 512, 558, 92, 8, PAL.foamSoft, 0.42);

    // Massive battered granite quay wall dipping cleanly into the tidal bay
    const quayPts = [
      [426, 520],
      [446, 540],
      [564, 544],
      [586, 520],
      [592, 552],
      [568, 562],
      [442, 560],
      [422, 548]
    ];
    fillPoly(ctx, quayPts, PAL.stoneShadow);

    // Shaded right flank + masonry courses + wet tide algae line
    fillPoly(ctx, [
      [540, 540], [586, 520], [592, 552], [568, 562], [540, 560]
    ], PAL.stoneDeep);
    for (let y = 526; y <= 558; y += 5) {
      for (let x = 426; x <= 586; x += 2) {
        if (y > 551) {
          ctx.fillStyle = (hash2D(x >> 1, y) > 0.35) ? PAL.algaeAbyss : PAL.algaeDark;
          ctx.fillRect(x, y, 2, 2);
        } else if (y > 546 && hash2D(x, y) > 0.5) {
          ctx.fillStyle = PAL.algaeMid;
          ctx.fillRect(x, y, 2, 1);
        } else {
          ctx.fillStyle = (y % 10 === 0) ? PAL.stoneInk : PAL.jointDark;
          if (hash2D(x >> 2, y) > 0.12) ctx.fillRect(x, y, 2, 1);
        }
      }
    }
    // Vertical ashlar joints on quay
    for (let x = 434; x < 582; x += 12) {
      ctx.fillStyle = PAL.stoneInk;
      ctx.fillRect(x, 536, 1, 18);
    }

    // Pale foam crests lapping against battered quay wall
    for (let x = 424; x <= 588; x += 3) {
      const wave = round(sin(x * 0.22) * 1.3);
      ctx.fillStyle = hash2D(x, 556) > 0.45 ? PAL.foamBright : PAL.foamLight;
      ctx.fillRect(x, 558 + wave, 3, 1);
    }

    // Curved cobblestone arrival terrace floor (x=425..585, y=492..546)
    const terracePts = [
      [428, 502],
      [458, 492],
      [554, 492],
      [584, 504],
      [586, 526],
      [564, 544],
      [446, 542],
      [426, 524]
    ];
    fillPoly(ctx, terracePts, PAL.stoneMid);

    // Cobblestone texels with Bayer dithering and gentle sunset warmth
    for (let y = 493; y <= 543; y += 2) {
      const rowShift = ((y >> 1) & 1) * 4;
      for (let x = 428; x <= 584; x += 2) {
        const nx = (x - 506) / 79;
        const ny = (y - 518) / 26;
        if (nx * nx + ny * ny > 1.06) continue;

        const isJoint = ((x + rowShift) % 8 === 0) || (y % 4 === 0);
        if (isJoint && hash2D(x >> 1, y >> 1) > 0.28) {
          ctx.fillStyle = PAL.jointMid;
        } else {
          const n = fbm2(x * 0.08 + 2.3, y * 0.08 + 5.1, 2);
          const lit = clampVal(0.45 + (n - 0.5) * 0.45 - ny * 0.2 + bayerAt(x >> 1, y >> 1) * 0.14, 0, 1);
          ctx.fillStyle = lit > 0.68 ? PAL.stonePale : (lit > 0.42 ? PAL.stoneLight : PAL.stoneMid);
        }
        ctx.fillRect(x, y, 2, 2);
      }
    }

    // Warm golden light spill from Pass 2 Bastion de l'Avancee archway (x=485..555, y=452..498)
    fillEllipse(ctx, 520, 504, 46, 14, PAL.lampGlow, 0.28);
    fillEllipse(ctx, 520, 500, 32, 9, PAL.lampAmber, 0.36);
    fillEllipse(ctx, 520, 497, 20, 5, PAL.lampGold, 0.38);

    // Low granite parapet edge along outer rim of forecourt
    drawSpanLine(ctx, 554, 492, 584, 504, PAL.stoneLight, 2);
    drawSpanLine(ctx, 584, 504, 586, 526, PAL.stoneMid, 2);
    drawSpanLine(ctx, 586, 526, 564, 544, PAL.stoneWarm, 2);
    drawSpanLine(ctx, 446, 542, 564, 544, PAL.stoneWarm, 2);

    // Subtle dark granite rim coping line on right bastion edge
    drawSpanLine(ctx, 584, 506, 586, 528, PAL.stoneInk, 1);
    drawSpanLine(ctx, 564, 545, 446, 543, PAL.stoneDeep, 1);

    // Iron/stone corner bollard accents on the forecourt apron
    const bollards = [[468, 538], [520, 540], [568, 536]];
    for (let i = 0; i < bollards.length; i++) {
      const bx = bollards[i][0];
      const by = bollards[i][1];
      ctx.fillStyle = PAL.stoneInk;
      ctx.fillRect(bx - 2, by - 6, 5, 7);
      ctx.fillStyle = PAL.stoneMid;
      ctx.fillRect(bx - 1, by - 5, 3, 5);
      ctx.fillStyle = PAL.stoneSun;
      ctx.fillRect(bx - 1, by - 6, 2, 1);
    }
  }

  // --------------------------------------------------------------------------
  // 5. Sweeping Curved Pont-Passerelle Deck & Parapet Walls (x=0..468)
  // --------------------------------------------------------------------------
  function drawPontPasserelleDeck(ctx) {
    // Draw column-by-column for razor-sharp pixel curves and zero seams
    for (let x = 0; x <= 468; x += 2) {
      const yTop = causewayTopY(x);
      const yBot = causewayBotY(x);
      const deckH = yBot - yTop;

      // Far (north) low granite parapet outer rim & sunset highlight
      ctx.fillStyle = PAL.stoneInk;
      ctx.fillRect(x, yTop - 7, 2, 1);
      ctx.fillStyle = PAL.stoneWarm;
      ctx.fillRect(x, yTop - 6, 2, 2);
      ctx.fillStyle = PAL.stoneMid;
      ctx.fillRect(x, yTop - 4, 2, 3);
      ctx.fillStyle = PAL.stoneDeep;
      ctx.fillRect(x, yTop - 1, 2, 2);

      // Flagstone bridge deck surface (warm-grey Normandy granite)
      const colBand = (x >> 1);
      for (let dy = 1; dy < deckH - 2; dy += 2) {
        const y = yTop + dy;
        const frac = dy / deckH;
        const rowShift = ((dy >> 1) & 1) * 5;
        const isCrossJoint = ((x + rowShift) % 10 === 0);
        const isLongJoint = (dy % 6 === 0);

        if ((isCrossJoint || isLongJoint) && hash2D(colBand, y >> 1) > 0.24) {
          ctx.fillStyle = PAL.jointMid;
        } else {
          const n = fbm2(x * 0.045, y * 0.08, 2);
          const edgeLit = (frac < 0.24) ? 0.16 : ((frac > 0.78) ? -0.08 : 0);
          const v = clampVal(0.42 + (n - 0.5) * 0.4 + edgeLit + bayerAt(colBand, y >> 1) * 0.15, 0, 1);
          if (v > 0.74) {
            ctx.fillStyle = PAL.stonePale;
          } else if (v > 0.52) {
            ctx.fillStyle = PAL.stoneLight;
          } else if (v > 0.28) {
            ctx.fillStyle = PAL.stoneMid;
          } else {
            ctx.fillStyle = PAL.stoneDark;
          }
        }
        ctx.fillRect(x, y, 2, 2);
      }

      // Upper-left sunset highlight rim along north curb
      ctx.fillStyle = PAL.stoneWarm;
      ctx.fillRect(x, yTop + 1, 2, 1);

      // Near (south) low granite parapet (with seamless gap at viewing ramp x=254..316)
      const isRampGap = (x >= 254 && x <= 316);
      if (!isRampGap) {
        ctx.fillStyle = PAL.stonePale;
        ctx.fillRect(x, yBot - 5, 2, 2);
        ctx.fillStyle = PAL.stoneWarm;
        ctx.fillRect(x, yBot - 5, 2, 1);
        ctx.fillStyle = PAL.stoneDark;
        ctx.fillRect(x, yBot - 3, 2, 3);
      } else {
        // Flush stone threshold where ramp joins deck
        ctx.fillStyle = PAL.stoneLight;
        ctx.fillRect(x, yBot - 3, 2, 2);
      }

      // Exposed timber fascia beam & granite soffit edge under bridge deck
      ctx.fillStyle = PAL.woodWarm;
      ctx.fillRect(x, yBot, 2, 2);
      ctx.fillStyle = PAL.woodDark;
      ctx.fillRect(x, yBot + 2, 2, 2);
      ctx.fillStyle = PAL.stoneInk;
      ctx.fillRect(x, yBot + 4, 2, 1);

      // Subtle parapet joint ticks every 16px
      if (x % 16 === 0 && !isRampGap) {
        ctx.fillStyle = PAL.stoneDeep;
        ctx.fillRect(x, yTop - 6, 1, 5);
        ctx.fillRect(x, yBot - 5, 1, 5);
      }
    }

    // Warm amber glowing reflection pools along the deck matching normandyLampPost spacing
    for (let i = 0; i < LAMP_XS.length; i++) {
      const lx = LAMP_XS[i];
      const lyTop = causewayTopY(lx);
      const lyBot = causewayBotY(lx);
      const lyMid = floor((lyTop + lyBot) * 0.5) - 4;
      fillEllipse(ctx, lx, lyMid, 24, 11, PAL.lampGlow, 0.22);
      fillEllipse(ctx, lx, lyMid - 2, 15, 7, PAL.lampAmber, 0.28);
      fillEllipse(ctx, lx, lyMid - 4, 7, 3, PAL.lampGold, 0.34);
    }

    // Subtle timber handrail posts along south parapet edge
    for (let x = 28; x <= 452; x += 28) {
      if (x >= 252 && x <= 320) continue;
      const yb = causewayBotY(x);
      ctx.fillStyle = PAL.woodDark;
      ctx.fillRect(x, yb - 9, 2, 5);
      ctx.fillStyle = PAL.woodLit;
      ctx.fillRect(x, yb - 9, 1, 1);
    }
  }

  // --------------------------------------------------------------------------
  // 6. Bottom-Left Mainland Grass & Timber Causeway Approach (x=0..230, y=630..720)
  // --------------------------------------------------------------------------
  function drawMainlandApproach(ctx) {
    // Organic coastal dune slope anchoring left screen edge smoothly into tidal bay
    for (let y = 656; y < H; y += 1) {
      const edgeX = 216 - round((720 - y) * 1.4) + round(sin(y * 0.14) * 14);
      const maxX = min(230, edgeX + 18);
      for (let x = 0; x <= maxX; x += 2) {
        const causeBot = causewayBotY(x);
        if (x < 185 && y < causeBot + 2) continue;

        const n = fbm2(x * 0.045 + 9.2, y * 0.055 + 3.1, 2);
        const distEdge = (maxX - x) / max(1, maxX);
        const v = clampVal(0.45 + (n - 0.5) * 0.5 + (y < 690 ? 0.14 : -0.06) + bayerAt(x >> 1, y) * 0.14, 0, 1);
        if (distEdge < 0.08) {
          ctx.fillStyle = PAL.foamLight;
        } else if (v > 0.78) {
          ctx.fillStyle = PAL.marshCrest;
        } else if (v > 0.56) {
          ctx.fillStyle = PAL.marshBright;
        } else if (v > 0.36) {
          ctx.fillStyle = PAL.marshLight;
        } else if (v > 0.18) {
          ctx.fillStyle = PAL.marshMid;
        } else {
          ctx.fillStyle = PAL.marshDeep;
        }
        ctx.fillRect(x, y, 2, 1);
      }
    }

    // Coastal dune grass blades along left mainland ridge
    for (let i = 0; i < 42; i++) {
      const gx = 4 + floor(hash2D(i, 31) * 168);
      const gy = 684 + floor(hash2D(i, 47) * 32);
      if (gx < 175 && gy < causewayBotY(gx) + 6) continue;
      const gh = 4 + floor(hash2D(i, 59) * 5);
      const tilt = hash2D(i, 71) > 0.45 ? 1 : -1;
      const col = i % 4 === 0 ? PAL.marshCrest : (i % 2 === 0 ? PAL.marshBright : PAL.marshLight);
      ctx.fillStyle = col;
      ctx.fillRect(gx, gy - gh, 1, gh);
      ctx.fillRect(gx + tilt, gy - gh - 1, 1, 2);
    }

    // Sculpted mossy granite rip-rap boulders grounding the causeway abutment
    drawSculptedBoulder(ctx, 26, 698, 18, 11, 7.1, true, false);
    drawSculptedBoulder(ctx, 56, 704, 15, 9, 14.3, true, false);
    drawSculptedBoulder(ctx, 88, 696, 13, 8, 22.9, false, false);
    drawSculptedBoulder(ctx, 118, 708, 14, 9, 31.4, true, true);
    drawSculptedBoulder(ctx, 148, 706, 11, 7, 45.8, false, true);
    drawSculptedBoulder(ctx, 178, 712, 10, 6, 51.2, true, true);
    drawSculptedBoulder(ctx, 206, 714, 8, 5, 66.7, false, true);

    // Rustic timber mooring bollards on the left mainland approach
    const leftPosts = [[18, 694], [64, 686], [108, 678]];
    for (let i = 0; i < leftPosts.length; i++) {
      const px = leftPosts[i][0];
      const py = leftPosts[i][1];
      ctx.fillStyle = PAL.woodDark;
      ctx.fillRect(px - 2, py - 9, 5, 11);
      ctx.fillStyle = PAL.woodWarm;
      ctx.fillRect(px - 1, py - 8, 3, 9);
      ctx.fillStyle = PAL.woodLit;
      ctx.fillRect(px - 1, py - 9, 2, 2);
    }
  }

  // --------------------------------------------------------------------------
  // 7. Bottom-Right Pre-Sale Salt-Marsh Meadow & Boulders (x=760..1280, y=575..720)
  //    Leaves x=855..1205, y=630..680 open & calm for two grazing sheep actors!
  // --------------------------------------------------------------------------
  function drawPreSaleSaltMarsh(ctx) {
    // Organic curved Normandy headland shoreline contour, tapered past y=720 on left (x=730..825)
    for (let x = 730; x < W; x += 2) {
      const nx = max(0, (x - 758) / (W - 758));
      const wave = sin(x * 0.022) * 14 + cos(x * 0.055) * 6 + (fbm2(x * 0.018, 3.3, 2) - 0.5) * 18;
      // Slopes organically down from right headland (y~580) toward bay center (y~690)
      const baseShoreY = 686 - 102 * Math.pow(nx, 0.72) + wave;
      const taper = smoothstep(730, 825, x);
      const shoreY = round(734 + (baseShoreY - 734) * taper);
      if (shoreY >= H + 4) continue;

      // Soft wet sand apron & gentle foam lapping along organic tapered edge
      if (shoreY > 565 && shoreY < H + 2) {
        if (x < 880) {
          for (let sy = max(575, shoreY - 7); sy < min(H, shoreY + 3); sy += 2) {
            const frac = (sy - (shoreY - 7)) / 10;
            const dither = frac + bayerAt(x >> 1, sy >> 1) * 0.28;
            if (dither < 0.28) continue;
            ctx.fillStyle = dither > 0.72 ? PAL.sandWetWarm : (dither > 0.5 ? PAL.sandWetMid : PAL.sandWetDark);
            ctx.fillRect(x, sy, 2, 2);
          }
        }
        if (shoreY < H - 1) {
          ctx.fillStyle = PAL.foamSoft;
          ctx.globalAlpha = 0.44 * taper;
          ctx.fillRect(x, shoreY - 2, 2, 2);
          ctx.fillStyle = PAL.foamBright;
          ctx.globalAlpha = 0.34 * taper;
          ctx.fillRect(x, shoreY - 3, 2, 1);
          ctx.globalAlpha = 1;
        }
      }

      for (let y = max(575, shoreY); y < H; y += 2) {
        const depth = y - shoreY;
        const n = fbm2(x * 0.032 + 12.4, y * 0.048 + 7.9, 2);
        const ridge = ridge2(x * 0.05, y * 0.07, 2);
        const sunsetBias = (depth < 18) ? 0.16 : ((y > 696) ? -0.14 : 0);
        const v = clampVal(0.42 + (n - 0.5) * 0.55 + (ridge - 0.5) * 0.2 + sunsetBias + bayerAt(x >> 1, y >> 1) * 0.16, 0, 1);

        if (depth < 4) {
          ctx.fillStyle = (x < 830 && bayerAt(x >> 1, y >> 1) < 0) ? PAL.sandWetDark : PAL.marshDeep;
        } else {
          const idx = clampVal(floor(v * MARSH_RAMP.length), 0, MARSH_RAMP.length - 1);
          ctx.fillStyle = MARSH_RAMP[idx];
        }
        ctx.fillRect(x, y, 2, 2);
      }
    }

    // Small reflective tidal puddles tucked OUTSIDE the sheep grazing corridor
    fillEllipse(ctx, 840, 694, 22, 5, PAL.waterMid, 0.72);
    fillEllipse(ctx, 838, 693, 15, 3, PAL.sandAmber, 0.52);
    fillEllipse(ctx, 1020, 704, 28, 6, PAL.waterDeep, 0.75);
    fillEllipse(ctx, 1018, 702, 18, 3, PAL.sandSunset, 0.54);
    fillEllipse(ctx, 1140, 608, 22, 4, PAL.waterMid, 0.65);
    fillEllipse(ctx, 1138, 607, 14, 2, PAL.sandGold, 0.45);

    // Subtle crisp pixel sea-grass blades (gentle density inside sheep corridor, lush outside)
    for (let i = 0; i < 160; i++) {
      const gx = 780 + floor(hash2D(i, 113) * 494);
      const gy = 594 + floor(hash2D(i, 127) * 120);
      const nx = max(0, (gx - 758) / (W - 758));
      const baseShoreY = 690 - 102 * Math.pow(nx, 0.72);
      const shoreY = 734 + (baseShoreY - 734) * smoothstep(730, 825, gx);
      if (gy < shoreY + 6) continue;

      // Keep grazing corridor (x=855..1205, y=630..680) calm and open for sheep
      const inCorridor = (gx >= 855 && gx <= 1205 && gy >= 630 && gy <= 680);
      if (inCorridor && (i % 4 !== 0)) continue;

      const gh = inCorridor ? (2 + (i & 1)) : (3 + floor(hash2D(i, 139) * 5));
      const tilt = hash2D(i, 151) > 0.5 ? 1 : -1;
      const col = (i % 5 === 0) ? PAL.marshCrest : (i % 2 === 0 ? PAL.marshBright : PAL.marshLight);
      ctx.fillStyle = col;
      ctx.fillRect(gx, gy - gh, 1, gh);
      ctx.fillRect(gx + tilt, gy - gh - 1, 1, 1);
    }

    // Tiny mauve sea-lavender wildflower tufts scattered naturally on the marsh edges
    const lavenderClusters = [
      [818, 684], [834, 672], [866, 696], [912, 698], [954, 706],
      [996, 692], [1068, 694], [1114, 692], [1188, 696], [1222, 684],
      [1046, 616], [1092, 612], [1174, 622], [1232, 618]
    ];
    for (let i = 0; i < lavenderClusters.length; i++) {
      const lx = lavenderClusters[i][0];
      const ly = lavenderClusters[i][1];
      for (let t = 0; t < 4; t++) {
        const ox = floor((hash2D(i, t * 7 + 3) - 0.5) * 14);
        const oy = floor((hash2D(i, t * 7 + 11) - 0.5) * 6);
        ctx.fillStyle = PAL.marshDeep;
        ctx.fillRect(lx + ox, ly + oy, 1, 3);
        ctx.fillStyle = (t % 3 === 0) ? PAL.lavenderLit : ((t % 2 === 0) ? PAL.lavenderMid : PAL.lavenderDark);
        ctx.fillRect(lx + ox - 1, ly + oy - 2, 2, 2);
      }
    }

    // Sculpted mossy granite boulders framing left headland edge (x=754..890)
    drawSculptedBoulder(ctx, 756, 714, 13, 8, 74.6, true, true);
    drawSculptedBoulder(ctx, 782, 702, 16, 10, 81.2, true, true);
    drawSculptedBoulder(ctx, 808, 686, 12, 8, 92.5, true, true);
    drawSculptedBoulder(ctx, 836, 708, 14, 8, 103.8, false, false);
    drawSculptedBoulder(ctx, 876, 712, 13, 7, 114.4, true, false);

    // Sculpted mossy granite boulders framing right coastline headland (x=1080..1280)
    drawSculptedBoulder(ctx, 1094, 606, 15, 9, 126.1, true, true);
    drawSculptedBoulder(ctx, 1152, 594, 18, 11, 137.3, true, true);
    drawSculptedBoulder(ctx, 1218, 592, 22, 14, 148.6, true, true);
    drawSculptedBoulder(ctx, 1256, 616, 26, 16, 159.9, true, false);
    drawSculptedBoulder(ctx, 1244, 688, 22, 14, 171.2, true, false);
    drawSculptedBoulder(ctx, 1212, 706, 18, 11, 182.5, false, false);
    drawSculptedBoulder(ctx, 1272, 668, 20, 15, 193.7, true, false);
  }

  // --------------------------------------------------------------------------
  // 8. Final Golden Sunset Atmosphere & Pass 3 Orchestrator
  // --------------------------------------------------------------------------
  function drawForegroundAtmosphere(ctx) {
    // Soft warm sunset sheen across the curved Pont-Passerelle & forecourt
    fillEllipse(ctx, 290, 560, 160, 32, PAL.sunTint, 0.06);
    fillEllipse(ctx, 505, 512, 90, 22, PAL.sunTint, 0.07);
    // Subtle dark anchor vignette on lower corners
    fillPoly(ctx, [[0, 702], [110, 720], [0, 720]], PAL.shadowTint, 0.16);
    fillPoly(ctx, [[1170, 720], [1280, 692], [1280, 720]], PAL.shadowTint, 0.18);
  }

  function drawForegroundCausewayAndMarsh(ctx) {
    drawSandbarOverlook(ctx);
    drawCausewayPiersAndReflections(ctx);
    drawViewingRamp(ctx);
    drawGatehouseForecourt(ctx);
    drawPontPasserelleDeck(ctx);
    drawMainlandApproach(ctx);
    drawPreSaleSaltMarsh(ctx);
    drawForegroundAtmosphere(ctx);
    ctx.globalAlpha = 1;
  }

  // --------------------------------------------------------------------------
  // Export Exact Causeway Curve Helpers for Props & Moving Carriage
  // --------------------------------------------------------------------------
  PC.MontSaintMichelPasses = PC.MontSaintMichelPasses || {};
  PC.MontSaintMichelPasses.causewayTopY = causewayTopY;
  PC.MontSaintMichelPasses.causewayBotY = causewayBotY;
  PC.MontSaintMichelPasses.causewayCenterY = causewayCenterY;

  // --------------------------------------------------------------------------
  // Register Mont-Saint-Michel 3-Pass Backdrop Composition
  // --------------------------------------------------------------------------
  PC.SceneComposer.defineBackdrop('mont-saint-michel', function (composer, cfg, kits) {
    composer.pass(1, 'normandy-twilight-sky-and-tidal-bay', function (ctx, mask, c, k) {
      const passes = PC.MontSaintMichelPasses || global.MontSaintMichelPasses;
      if (passes && passes.pass1) {
        passes.pass1(ctx, mask, c || cfg, k || kits);
      }
    });

    composer.pass(2, 'mont-saint-michel-abbey-and-ramparts', function (ctx, mask, c, k) {
      const passes = PC.MontSaintMichelPasses || global.MontSaintMichelPasses;
      if (passes && passes.pass2) {
        passes.pass2(ctx, mask, c || cfg, k || kits);
      }
    });

    composer.pass(3, 'causeway-forecourt-sandbar-and-salt-marsh', function (ctx) {
      drawForegroundCausewayAndMarsh(ctx);
      ctx.globalAlpha = 1;
    });
  });
})(window);

(function(PC){
  'use strict';
  const world=PC.Worlds['mont-saint-michel'], cfg=world.config;
  const {path,route,rect:r,oval:o,line:l,shade,lamp,tree,awning,rng}=PC.Craft;
  const base=world.renderBackdrop;
  world.renderBackdrop=function(c,config,math,utils,opts){
    base.call(world,c,config,math,utils,opts);
    if(opts && opts.maxPass<3)return;
    c.save();
    const rand=rng(1839), ink='#392935',R=Math.round;
    const sign=(x,y,s)=>PC.PixelFont.drawText(c,s,x,y,{align:'center',color:'#ffecb7',outlineColor:ink});

    // The rampart sits above the tide line. Break the crenellations at the gate.
    const way=cfg.rue;
    for(const trail of [way,cfg.rampart]){
      for(let j=1;j<trail.length;j++){
        const a=trail[j-1],b=trail[j];
        const n=R(Math.hypot(b[0]-a[0],b[1]-a[1])/6);
        for(let k=0;k<n;k++){
          const x=R(a[0]+(b[0]-a[0])*k/n),y=R(a[1]+(b[1]-a[1])*k/n);
          if(x<534)continue;
          r(c,x-3,y+8,7,17,ink);
          for(let h=0;h<4;h++)r(c,x-3+h%2,y+9+h*4,6,3,shade('#605369',rand()*27));
          if(k%2===0)r(c,x-3,y+10,6,5,'#b59a83');
        }
      }
      path(c,trail,23,'slate');
    }
    path(c,way.slice(0,2),24,'steps');
    for(const x of [503,533]){
      r(c,x,443,4,53,ink);r(c,x,443,1,52,'#e9a35b');
      for(let k=0;k<7;k++)r(c,x-1,445+k*8,6,3,'#97765f');
    }
    // The portcullis crowns the steps, leaving a clear 24-pixel passage.
    for(let dx=-22;dx<=22;dx++){
      const h=R(Math.sqrt(484-dx*dx)), inner=R(Math.sqrt(Math.max(0,225-dx*dx)));
      const y=473-h;
      r(c,519+dx,y,1,h-inner+3,ink);
      r(c,519+dx,y+1,1,h-inner,shade('#b59971',dx%4?rand()*19:-42));
      r(c,519+dx,475-inner,1,2,'#ffcd65');
    }
    for(const x of [497,535]){
      r(c,x,473,6,24,ink);r(c,x+1,474,4,22,'#b68655');
      lamp(c,x+2,496,22);
    }
    // Steep slate dormers, timber braces, mullioned windows and hanging trade signs.
    function gable(x,y,w,h,wood,flag){
      const a=w/2;
      r(c,x-a-1,y-h-1,w+3,h+2,ink);
      for(let j=-a;j<=a;j++){
        const top=R(h+(a-Math.abs(j))*1.04);
        r(c,x+j,y-top,1,top,shade(wood,rand()*17-j*.9));
        r(c,x+j,y-top-5,1,6,'#222138');r(c,x+j,y-top-6,1,2,j<0?'#adb0b6':'#786878');
      }
      for(const dx of [-a,0,a])r(c,x+dx-1,y-h,3,h,ink);
      for(let j=0;j<3;j++)r(c,x-a,y-1-j*16,w,3,ink);
      for(const k of [-1,1]){
        l(c,x,y-h,x+k*a,y-16,ink,2);
        const X=x+k*R(w*.24);
        r(c,X-5,y-29,11,12,ink);r(c,X-3,y-28,7,9,'#ffb657');
        r(c,X-3,y-27,7,4,'#ffe68f');r(c,X,y-28,1,9,ink);r(c,X-3,y-24,7,1,ink);
        r(c,X-4,y-13,9,13,ink);r(c,X-3,y-12,7,9,k>0?'#ffc36a':'#793e2c');
      }
      r(c,x-a-3,y-16,w+7,3,ink);
      r(c,x+2,y-15,8,9,flag);r(c,x+3,y-8,6,1,'#f6d079');
      r(c,x+5,y-13,2,5,'#ffc347');
      lamp(c,x-a,y+2,21);
    }
    gable(665,347,30,34,'#997059','#9c3b32');
    gable(702,343,36,39,'#ad9170','#8e282f');
    gable(556,426,34,41,'#976944','#882933');
    gable(595,418,38,48,'#b48964','#335783');
    gable(635,403,32,38,'#b58a63','#932f34');
    gable(823,413,32,44,'#8c695f','#2e4472');
    gable(859,413,34,36,'#a57956','#982833');
    for(const [x,y] of [[504,456],[535,456],[661,406],[745,400],[794,382],[890,427]])lamp(c,x,y,27);
    for(const [x,y] of [[1044,497],[175,466],[1110,472]]){
      r(c,x,y-25,1,25,ink);
      for(let j=0;j<20;j++)r(c,x-R(j*.55)-1,y-24+j,R(j*.55)+1,1,j>17?'#bd7143':'#ffe3a2');
      for(let j=0;j<4;j++)r(c,x-14+j,y+j,27-j*2,1,ink);
      for(let j=0;j<13;j++)r(c,x-rand()*15,y+6+j*2,rand()*15,1,'#ffb85168');
    }
    c.restore();
  };
})(window.PixelCity);
