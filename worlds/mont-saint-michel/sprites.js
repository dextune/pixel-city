/* ==========================================================================
   World Pack: Mont-Saint-Michel, France — sprites.js
   - 7 bespoke Normandy causeway, gatehouse & coastal tidal props (ZERO stalls)
   - world.createEntities powered by PixelCity.ActorKit (Strict Zero-GC + dispose):
     1) maringote_carriage: Historic horse-drawn Normandy Maringote (96x40 outline)
     2) presale_sheep_1 & presale_sheep_2: Grazing black-faced Pré-Salé sheep
     3) atlantic_gull_1 & atlantic_gull_2: Soaring twilight Atlantic gulls
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const world = PC.Worlds['mont-saint-michel'];
  const { prop } = PC.StreetKit;
  const { createArticulatedEntity } = PC.ActorKit;

  // --- 1. Bespoke Normandy Coastal & Causeway Props ---

  // Wrought-iron Normandy causeway lantern (globe center aligned at base - 44)
  const normandyLampPost = prop(26, 54, [8, 6], g => {
    const { rect, frame, poly, shadow, ink } = g;
    shadow(13, 51, 8, 2);
    // Flared cast-iron plinth & slender fluted column
    frame(8, 44, 10, 8, '#36394c', ink);
    rect(10, 45, 3, 5, '#595d75');
    frame(11, 16, 4, 29, '#232638', ink);
    rect(12, 17, 1, 27, '#4e526b');
    // Ornate scroll brackets beneath hexagonal lantern
    rect(7, 16, 12, 2, ink);
    rect(8, 17, 2, 3, '#2d3045');
    rect(16, 17, 2, 3, '#2d3045');
    // Glowing warm amber lantern globe (center ~ (13, 10) -> base - 44)
    frame(7, 5, 12, 11, '#ffcf6e', ink);
    rect(9, 7, 8, 7, '#fff2c2');
    rect(12, 6, 2, 9, '#4c3e32');
    // Pointed iron cap & brass finial
    poly([[4, 5], [13, 0], [22, 5]], '#2d3045', ink);
    rect(12, 0, 2, 2, '#d9a441');
  });

  // Weathered granite quay mooring bollard
  const stoneMooringBollard = prop(20, 24, [12, 7], g => {
    const { rect, frame, oval, shadow, ink } = g;
    shadow(10, 21, 8, 3);
    frame(4, 14, 12, 7, '#676475', ink);
    rect(5, 15, 4, 5, '#9b96a6');
    frame(5, 5, 10, 11, '#7e7a8c', ink);
    rect(6, 6, 3, 9, '#b5afbd');
    rect(12, 6, 2, 9, '#4d495c');
    oval(10, 5, 6, 2, '#bab3b8');
    // Subtle coiled hemp rope collar
    rect(5, 12, 10, 2, '#8c6d4a');
    rect(6, 12, 5, 1, '#b89468');
  });

  // Crimson & gold Normandy heraldic banner standard flanking Porte de l'Avancée
  const medievalBannerStandard = prop(28, 66, [8, 6], g => {
    const { rect, frame, poly, shadow, ink } = g;
    shadow(14, 62, 7, 2);
    // Iron-banded stone socket & tall timber lance pole
    frame(10, 56, 8, 6, '#5c5869', ink);
    frame(12, 4, 4, 53, '#4f372a', ink);
    rect(13, 5, 1, 51, '#7d5a42');
    // Gilded cross-bar & spearhead finial
    rect(4, 10, 20, 3, ink);
    rect(5, 11, 18, 1, '#d9a441');
    rect(12, 0, 4, 5, '#f2c968');
    // Swallowtail crimson banner with Normandy gold lions stripe
    poly([
      [5, 13], [23, 13], [23, 44], [14, 37], [5, 44]
    ], '#9e262f', ink);
    rect(6, 14, 16, 3, '#c43b43');
    rect(8, 20, 12, 2, '#e6b853');
    rect(8, 26, 12, 2, '#e6b853');
    rect(11, 18, 6, 13, '#d9a441');
    rect(12, 19, 4, 11, '#b52f38');
    rect(13, 22, 2, 5, '#f2d37a');
  });

  // Authentic rustic wooden Normandy tidal-bore warning board
  const tideWarningSign = prop(32, 42, [10, 6], g => {
    const { rect, frame, poly, shadow, ink } = g;
    shadow(16, 39, 10, 3);
    // Twin weathered oak posts
    frame(8, 22, 4, 18, '#543c2e', ink);
    frame(20, 22, 4, 18, '#543c2e', ink);
    // Slanted notice board frame with coastal blue-white tide emblem
    frame(2, 6, 28, 19, '#6e4f3a', ink);
    rect(4, 8, 24, 15, '#e8dfd1');
    rect(4, 8, 24, 4, '#2d4666');
    rect(6, 9, 20, 2, '#d9a441');
    // Crisp tidal wave icon & caution chevron
    rect(6, 16, 20, 5, '#3b648a');
    rect(8, 15, 5, 2, '#7da7c7');
    rect(16, 15, 6, 2, '#7da7c7');
    rect(10, 19, 12, 1, '#c8e0f0');
    poly([[21, 10], [25, 16], [17, 16]], '#d98a2b', ink);
    rect(21, 12, 1, 2, '#fff5d6');
  });

  // Painter's wooden easel with miniature golden-twilight Mont-Saint-Michel canvas
  const artistEasel = prop(32, 44, [18, 8], g => {
    const { rect, frame, line, poly, shadow, ink } = g;
    shadow(16, 40, 12, 3);
    // Three splayed walnut tripod legs
    line(16, 6, 4, 40, ink, 3);
    line(16, 6, 28, 40, ink, 3);
    line(16, 12, 16, 38, ink, 2);
    line(16, 7, 5, 39, '#7a543b', 1);
    line(16, 7, 27, 39, '#63422e', 1);
    // Lower paint tray ledge & tiny pigment dabs
    frame(4, 27, 24, 4, '#6e4934', ink);
    rect(7, 25, 3, 2, '#d99a45');
    rect(12, 25, 3, 2, '#9e262f');
    rect(18, 25, 3, 2, '#4a6b8c');
    // Stretched linen canvas showing twilight abbey silhouette & gold sky
    frame(5, 8, 22, 19, '#ede3d2', ink);
    rect(7, 10, 18, 8, '#e89d68');
    rect(7, 10, 18, 4, '#7d5c78');
    rect(7, 18, 18, 7, '#4f5a75');
    rect(10, 20, 12, 2, '#f2c474');
    // Tiny abbey pyramid & golden spire dot on canvas
    poly([[10, 18], [16, 11], [22, 18]], '#2f293b');
    rect(15, 9, 2, 3, '#ffd875');
  });

  // Mossy weathered granite tidal rock A (larger)
  const graniteTidalRockA = prop(36, 22, [28, 10], g => {
    const { poly, rect, shadow, ink } = g;
    shadow(18, 18, 16, 4);
    poly([[3, 18], [5, 10], [13, 4], [24, 5], [31, 11], [33, 18]], '#525061', ink);
    poly([[6, 12], [13, 5], [22, 6], [26, 11], [14, 13]], '#8a8696');
    poly([[13, 5], [21, 6], [19, 9], [11, 9]], '#b5aeb8');
    // Olive tidal sea-moss patches
    rect(8, 12, 7, 3, '#46593e');
    rect(19, 13, 6, 3, '#3b4d35');
    rect(11, 16, 14, 2, '#3a384a');
  });

  // Mossy weathered granite tidal rock B (compact)
  const graniteTidalRockB = prop(26, 16, [20, 8], g => {
    const { poly, rect, shadow, ink } = g;
    shadow(13, 13, 11, 3);
    poly([[2, 13], [5, 6], [13, 3], [21, 6], [24, 13]], '#4f4d5e', ink);
    poly([[5, 7], [13, 4], [19, 7], [14, 9]], '#878394');
    rect(10, 4, 6, 2, '#b0a9b5');
    rect(6, 9, 6, 2, '#43543d');
  });

  PC.WorldLayout.defineProps(world, {
    normandyLampPost,
    stoneMooringBollard,
    medievalBannerStandard,
    tideWarningSign,
    artistEasel,
    graniteTidalRockA,
    graniteTidalRockB
  });

  // --- 2. Articulated Zero-GC ActorKit Entities ---

  const OUTLINE_RGB = [22, 20, 36];

  world.createEntities = function () {
    // Single source of truth fallback matching backdrop-pass3.js cubic causeway curve
    function getCausewayTopY(x) {
      const p = PC.MontSaintMichelPasses;
      if (p && p.causewayTopY) return p.causewayTopY(x);
      let t = x / 468;
      if (t < 0) t = 0;
      else if (t > 1) t = 1;
      const ease = t * (0.28 + 1.16 * t - 0.44 * t * t);
      return Math.round(646 - 148 * ease);
    }

    function getCausewayBotY(x) {
      const p = PC.MontSaintMichelPasses;
      if (p && p.causewayBotY) return p.causewayBotY(x);
      let t = x / 468;
      if (t < 0) t = 0;
      else if (t > 1) t = 1;
      return getCausewayTopY(x) + Math.round(46 - 4 * t);
    }

    // Shared animation clock state (Zero-GC: mutated in place)
    const anim = {
      time: 0,
      carriageU: 0.22,
      carriageDir: 1,
      sheep1X: 938,
      sheep1Dir: 1,
      sheep1Pause: 0,
      sheep2X: 1118,
      sheep2Dir: -1,
      sheep2Pause: 1.8
    };

    // 1. Historic horse-drawn Normandy Maringote carriage locked to upper causeway lane
    const initCarriageX = 198 + (446 - 198) * anim.carriageU;
    const initCarriageTop = getCausewayTopY(initCarriageX);
    const initCarriageBot = getCausewayBotY(initCarriageX);
    const initCarriageY = Math.round(initCarriageTop + (initCarriageBot - initCarriageTop) * 0.36);

    const carriage = createArticulatedEntity({
      id: 'maringote_carriage',
      x: initCarriageX,
      y: initCarriageY,
      yBase: initCarriageY,
      state: anim,
      surfaceWidth: 96,
      surfaceHeight: 40,
      offsetX: -48,
      offsetY: -36,
      outlineRgb: OUTLINE_RGB,
      update(ent, dt) {
        anim.time += dt;
        // Glide smoothly between lower-west (x=198) and upper-east (x=446) along true cubic curve
        const speed = 0.048;
        anim.carriageU += anim.carriageDir * speed * dt;
        if (anim.carriageU >= 0.96) {
          anim.carriageU = 0.96;
          anim.carriageDir = -1;
        } else if (anim.carriageU <= 0.04) {
          anim.carriageU = 0.04;
          anim.carriageDir = 1;
        }
        const u = anim.carriageU;
        const cx = 198 + (446 - 198) * u;
        const topY = getCausewayTopY(cx);
        const botY = getCausewayBotY(cx);
        ent.x = cx;
        // Lock cleanly to the upper lane (~36% from parapet edge) leaving lower lane for pedestrians
        ent.y = Math.round(topY + (botY - topY) * 0.36);
        ent.yBase = ent.y;
      },
      renderShadow(ctx, ent, R) {
        ctx.globalAlpha = 0.34;
        R.fillEllipse(ctx, ent.x - 4, ent.y + 1, 34, 4, '#161424');
        ctx.globalAlpha = 1;
      },
      renderOnSurface(sctx, _ent, R) {
        const dir = anim.carriageDir;
        const trot = anim.time * 9.5;
        const bob = Math.round(Math.sin(trot * 2) * 0.8);
        const wheelAngle = anim.time * 5.2 * dir;

        if (dir < 0) {
          sctx.save();
          sctx.translate(96, 0);
          sctx.scale(-1, 1);
        }

        // --- Coach body (left half: x=10..48) ---
        // Wooden undercarriage & shafts extending right toward bay horse
        sctx.fillStyle = '#3b2920';
        sctx.fillRect(14, 24 + bob, 32, 3);
        R.drawLine1px(sctx, 44, 22 + bob, 66, 20 + bob, '#4f372a');
        // Deep navy/burgundy Normandy carriage cabin & cream roof trim
        sctx.fillStyle = '#2d3247';
        sctx.fillRect(10, 12 + bob, 36, 13);
        sctx.fillStyle = '#6e232c';
        sctx.fillRect(11, 19 + bob, 34, 5);
        sctx.fillStyle = '#3f2e26';
        sctx.fillRect(9, 10 + bob, 38, 3);
        sctx.fillStyle = '#d9a441';
        sctx.fillRect(11, 18 + bob, 34, 1);
        // Glowing warm amber cabin windows
        sctx.fillStyle = '#ffd06e';
        sctx.fillRect(15, 13 + bob, 7, 5);
        sctx.fillRect(25, 13 + bob, 7, 5);
        sctx.fillStyle = '#fff5cf';
        sctx.fillRect(16, 14 + bob, 3, 3);
        sctx.fillRect(26, 14 + bob, 3, 3);
        // Driver bench silhouette & front brass lantern
        sctx.fillStyle = '#23202e';
        sctx.fillRect(41, 9 + bob, 6, 6);
        sctx.fillStyle = '#ffd875';
        sctx.fillRect(47, 15 + bob, 3, 4);
        sctx.fillStyle = '#fff8dc';
        sctx.fillRect(48, 16 + bob, 1, 2);

        // --- Rotating spoked wheels (rear x=19, front x=39) ---
        drawSpokedWheel(sctx, R, 19, 29, 7, wheelAngle);
        drawSpokedWheel(sctx, R, 39, 30, 6, wheelAngle);

        // --- Articulated trotting bay horse (right half: x=54..88) ---
        const swingA = Math.sin(trot) * 4.5;
        const swingB = Math.sin(trot + Math.PI) * 4.5;
        // Far legs (darker bay)
        R.drawLine1px(sctx, 63, 23 + bob, 63 + swingB, 34, '#47281b');
        R.drawLine1px(sctx, 76, 23 + bob, 76 + swingA, 34, '#47281b');
        // Torso & muscular chest
        R.drawTaperedCapsule(sctx, 61, 20 + bob, 77, 19 + bob, 4.4, 4.8, '#75412a');
        R.drawTaperedCapsule(sctx, 63, 18 + bob, 75, 17 + bob, 2.2, 2.4, '#995b3c');
        // Near legs (articulated stride)
        R.drawLine1px(sctx, 61, 23 + bob, 61 + swingA, 35, '#663621');
        R.drawLine1px(sctx, 78, 23 + bob, 78 + swingB, 35, '#663621');
        // Flowing dark tail & arched neck
        R.drawLine1px(sctx, 57, 19 + bob, 52, 25 + bob, '#241815');
        R.drawTaperedCapsule(sctx, 77, 19 + bob, 83, 12 + bob, 3.2, 2.1, '#75412a');
        // Head, snout, mane & leather bridle
        R.drawTaperedCapsule(sctx, 83, 11 + bob, 88, 15 + bob, 2.2, 1.4, '#75412a');
        sctx.fillStyle = '#241815';
        sctx.fillRect(80, 10 + bob, 2, 5);
        sctx.fillStyle = '#d9a441';
        sctx.fillRect(84, 13 + bob, 1, 2);

        if (dir < 0) {
          sctx.restore();
        }
      }
    });

    // 2A. Pré-Salé sheep #1 (cream wool, black face — inland meadow x=880..1005, y≈675)
    const sheep1 = createArticulatedEntity({
      id: 'presale_sheep_1',
      x: 938,
      y: 675,
      yBase: 675,
      state: anim,
      surfaceWidth: 32,
      surfaceHeight: 24,
      offsetX: -16,
      offsetY: -20,
      outlineRgb: OUTLINE_RGB,
      update(ent, dt) {
        if (anim.sheep1Pause > 0) {
          anim.sheep1Pause -= dt;
        } else {
          anim.sheep1X += anim.sheep1Dir * 9 * dt;
          if (anim.sheep1X >= 1005) {
            anim.sheep1X = 1005;
            anim.sheep1Dir = -1;
            anim.sheep1Pause = 2.4;
          } else if (anim.sheep1X <= 880) {
            anim.sheep1X = 880;
            anim.sheep1Dir = 1;
            anim.sheep1Pause = 2.0;
          }
        }
        ent.x = anim.sheep1X;
        ent.y = 675 + Math.sin(anim.time * 0.7) * 1.2;
        ent.yBase = ent.y;
      },
      renderShadow(ctx, ent, R) {
        ctx.globalAlpha = 0.28;
        R.fillEllipse(ctx, ent.x, ent.y + 1, 9, 2, '#161424');
        ctx.globalAlpha = 1;
      },
      renderOnSurface(sctx, _ent, R) {
        drawPreSaleSheep(
          sctx, R,
          '#d9d1c5', '#ede6db',
          anim.sheep1Dir,
          anim.sheep1Pause > 0,
          anim.time * 4.2
        );
      }
    });

    // 2B. Pré-Salé sheep #2 (warm ivory wool, black face — inland meadow x=1055..1185, y≈668)
    const sheep2 = createArticulatedEntity({
      id: 'presale_sheep_2',
      x: 1118,
      y: 668,
      yBase: 668,
      state: anim,
      surfaceWidth: 32,
      surfaceHeight: 24,
      offsetX: -16,
      offsetY: -20,
      outlineRgb: OUTLINE_RGB,
      update(ent, dt) {
        if (anim.sheep2Pause > 0) {
          anim.sheep2Pause -= dt;
        } else {
          anim.sheep2X += anim.sheep2Dir * 8.2 * dt;
          if (anim.sheep2X >= 1185) {
            anim.sheep2X = 1185;
            anim.sheep2Dir = -1;
            anim.sheep2Pause = 2.2;
          } else if (anim.sheep2X <= 1055) {
            anim.sheep2X = 1055;
            anim.sheep2Dir = 1;
            anim.sheep2Pause = 2.6;
          }
        }
        ent.x = anim.sheep2X;
        ent.y = 668 + Math.cos(anim.time * 0.65) * 1.2;
        ent.yBase = ent.y;
      },
      renderShadow(ctx, ent, R) {
        ctx.globalAlpha = 0.28;
        R.fillEllipse(ctx, ent.x, ent.y + 1, 9, 2, '#161424');
        ctx.globalAlpha = 1;
      },
      renderOnSurface(sctx, _ent, R) {
        drawPreSaleSheep(
          sctx, R,
          '#e3d3bc', '#f2e6d3',
          anim.sheep2Dir,
          anim.sheep2Pause > 0,
          anim.time * 3.8 + 1.5
        );
      }
    });

    // 3A. Atlantic gull #1 (48x30, soaring high left-to-right arc x=140..1080, y=52..165)
    const gull1 = createArticulatedEntity({
      id: 'atlantic_gull_1',
      x: 240,
      y: 110,
      yBase: 720,
      manualYBase: true,
      state: anim,
      surfaceWidth: 48,
      surfaceHeight: 30,
      offsetX: -24,
      offsetY: -15,
      outlineRgb: OUTLINE_RGB,
      update(ent) {
        const u = (anim.time * 0.042 + 0.12) % 1;
        ent.x = 140 + (1080 - 140) * u;
        ent.y = 142 - Math.sin(u * Math.PI) * 86 + Math.sin(anim.time * 1.8) * 5;
      },
      renderOnSurface(sctx, _ent, R) {
        const flap = Math.sin(anim.time * 4.4) * 5.2;
        drawAtlanticGull(sctx, R, 24, 16, 17, flap, '#e6e8f0', '#b8bed1');
      }
    });

    // 3B. Atlantic gull #2 (40x26, elliptical loop around golden Archangel spire x=520..920, y=32..120)
    const gull2 = createArticulatedEntity({
      id: 'atlantic_gull_2',
      x: 720,
      y: 74,
      yBase: 720,
      manualYBase: true,
      state: anim,
      surfaceWidth: 40,
      surfaceHeight: 26,
      offsetX: -20,
      offsetY: -13,
      outlineRgb: OUTLINE_RGB,
      update(ent) {
        const theta = anim.time * 0.36;
        ent.x = 720 + Math.cos(theta) * 195;
        ent.y = 76 + Math.sin(theta) * 40;
      },
      renderOnSurface(sctx, _ent, R) {
        const flap = Math.sin(anim.time * 5.1 + 1.3) * 4.5;
        drawAtlanticGull(sctx, R, 20, 14, 13, flap, '#edf0f5', '#aeb6cc');
      }
    });

    return [carriage, sheep1, sheep2, gull1, gull2];
  };

  function drawSpokedWheel(sctx, R, cx, cy, radius, angle) {
    const rimSteps = 12;
    for (let i = 0; i < rimSteps; i++) {
      const a0 = (i / rimSteps) * Math.PI * 2;
      const a1 = ((i + 1) / rimSteps) * Math.PI * 2;
      R.drawLine1px(
        sctx,
        cx + Math.cos(a0) * radius,
        cy + Math.sin(a0) * radius,
        cx + Math.cos(a1) * radius,
        cy + Math.sin(a1) * radius,
        '#4f372a'
      );
    }
    // 4 rotating wooden spokes
    for (let s = 0; s < 4; s++) {
      const a = angle + s * (Math.PI * 0.5);
      R.drawLine1px(
        sctx,
        cx, cy,
        cx + Math.cos(a) * (radius - 1),
        cy + Math.sin(a) * (radius - 1),
        '#8a654b'
      );
    }
    sctx.fillStyle = '#d9a441';
    sctx.fillRect(cx - 1, cy - 1, 2, 2);
  }

  function drawPreSaleSheep(sctx, R, woolMid, woolHi, dir, grazing, phase) {
    if (dir < 0) {
      sctx.save();
      sctx.translate(32, 0);
      sctx.scale(-1, 1);
    }
    const stride = grazing ? 0 : Math.sin(phase) * 2;
    // Black-faced Normandy sheep slender dark legs
    R.drawLine1px(sctx, 11, 14, 11 - stride, 20, '#292630');
    R.drawLine1px(sctx, 14, 14, 14 + stride, 20, '#1e1c24');
    R.drawLine1px(sctx, 19, 14, 19 + stride, 20, '#292630');
    R.drawLine1px(sctx, 22, 14, 22 - stride, 20, '#1e1c24');
    // Fluffy scalloped fleece body
    R.fillEllipse(sctx, 16, 12, 7, 4, woolMid);
    R.fillEllipse(sctx, 14, 10, 4, 2, woolHi);
    R.fillEllipse(sctx, 19, 10, 4, 2, woolHi);
    // Black face & tiny ear (bows smoothly when grazing)
    const headY = grazing ? 15 : 10;
    const headX = grazing ? 25 : 23;
    R.fillEllipse(sctx, headX, headY, 3, 2, '#24212b');
    sctx.fillStyle = '#17151c';
    sctx.fillRect(headX - 2, headY - 3, 2, 2);
    if (dir < 0) {
      sctx.restore();
    }
  }

  function drawAtlanticGull(sctx, R, cx, cy, span, flap, wingHi, wingShade) {
    const tipY = cy - flap;
    const midY = cy - flap * 0.45 - 2;
    // Graceful curved gull wings with twilight underside shading & dark wingtips
    R.drawTaperedCapsule(sctx, cx, cy, cx - span * 0.52, midY, 1.8, 1.2, wingHi);
    R.drawTaperedCapsule(sctx, cx - span * 0.52, midY, cx - span, tipY, 1.2, 0.5, wingShade);
    R.drawTaperedCapsule(sctx, cx, cy, cx + span * 0.52, midY, 1.8, 1.2, wingHi);
    R.drawTaperedCapsule(sctx, cx + span * 0.52, midY, cx + span, tipY, 1.2, 0.5, wingShade);
    // Compact gull body & crisp slate wingtips
    R.fillEllipse(sctx, cx, cy + 1, 3, 1.5, wingHi);
    sctx.fillStyle = '#363b52';
    sctx.fillRect(Math.round(cx - span), Math.round(tipY), 2, 1);
    sctx.fillRect(Math.round(cx + span) - 1, Math.round(tipY), 2, 1);
  }
})(window);
