/* Singapore Marina Bay tropical neon twilight panorama: Raffles Place CBD,
   Esplanade ("Durian") Theaters, Marina Bay Sands & SkyPark, ArtScience Museum,
   Gardens by the Bay Supertree Grove, Helix Bridge, Singapore Flyer base,
   Marina Bay reflections, Peranakan shophouse terrace and Merlion Viewing Pier. */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const hash = PC.MathUtils.hash2D;
  const round = Math.round;

  function sky(g) {
    const { ctx, rect, cloud, oval, poly } = g;
    // 10-band electric tropical twilight sky (midnight-teal zenith -> plum-violet -> coral-magenta horizon)
    const bands = [
      '#0a1026', '#111838', '#1c224d', '#2c2766', '#472e7a',
      '#6b3785', '#944287', '#bf5280', '#e06c7a', '#f59278'
    ];
    for (let i = 0; i < bands.length; i++) {
      const h = (i === bands.length - 1) ? 185 : 20;
      rect(0, i * 19, 1280, h, bands[i]);
      if (i > 0) PC.DrawUtils.drawDitherSeam(ctx, 0, i * 19 - 4, 1280, 4, bands[i], 0.52);
    }
    // Crisp twilight stars across the upper midnight-indigo sky
    for (let i = 0; i < 95; i++) {
      const sx = round(hash(i, 11) * 1274) + 3;
      const sy = round(hash(i, 29) * 116) + 5;
      const bright = hash(i, 53);
      rect(sx, sy, 1, 1, bright > 0.72 ? '#ffffff' : (bright > 0.35 ? '#c7e8ff' : '#f5b8e0'));
      if (bright > 0.88) {
        ctx.globalAlpha = 0.45;
        rect(sx - 1, sy, 3, 1, '#9ce8ff');
        rect(sx, sy - 1, 1, 3, '#9ce8ff');
        ctx.globalAlpha = 1;
      }
    }
    // Luminous tropical crescent moon & twilight halo
    PC.SkyWaterKit.drawCelestialGlow(ctx, 186, 52, [
      { rx: 64, ry: 44, col: '#f59278', alpha: 0.14 },
      { rx: 36, ry: 28, col: '#ffd1eb', alpha: 0.18 },
      { rx: 20, ry: 18, col: '#fff5e0', alpha: 0.24 }
    ]);
    oval(186, 52, 11, 11, '#fff5d6');
    oval(191, 49, 9, 9, '#1c224d');

    // Glowing coral-violet twilight clouds drifting above Marina Bay
    const twilightCloud = ['#4d3169', '#a64d80', '#f59c87'];
    const placements = [
      [88, 64, 68], [276, 52, 74], [492, 46, 82], [728, 62, 86],
      [942, 48, 72], [1160, 56, 70]
    ];
    for (let i = 0; i < placements.length; i++) {
      cloud(placements[i][0], placements[i][1], placements[i][2], twilightCloud, placements[i][0]);
    }

    // Distant twilight urban horizon ridge & glowing city haze behind Marina Bay
    poly([
      [0, 252], [160, 240], [320, 250], [580, 256], [840, 248],
      [1080, 252], [1280, 244], [1280, 358], [0, 358]
    ], '#202647');
    for (let x = 0; x < 1280; x += 22) {
      const h = 14 + Math.floor(hash(x, 37) * 34);
      rect(x, 266 - h, 18, h + 92, x % 44 === 0 ? '#181e3b' : '#252a4f');
      if (hash(x, 61) > 0.55) {
        rect(x + 4, 270 - h, 2, 3, '#ffd285');
        rect(x + 10, 276 - h, 2, 3, '#3de0c8');
      }
    }
  }

  function marinaBay(g) {
    const { rect, ctx, line } = g;
    // Deep cyan-emerald-sapphire Marina Bay twilight water (y=356..490)
    const bands = [
      '#0d253d', '#10314c', '#143d59', '#174966',
      '#15425e', '#11354f', '#0e2940', '#0a1e30'
    ];
    for (let y = 356; y <= 490; y++) {
      const idx = Math.min(bands.length - 1, Math.floor((y - 356) / 17));
      rect(0, y, 1280, 1, bands[idx]);
      if (idx > 0 && (y - 356) % 17 < 5) {
        for (let x = 0; x < 1280; x += 22) {
          if (hash(x, y) < 0.46) rect(x, y, 13, 1, bands[idx - 1]);
        }
      }
    }
    // Fine twilight water ripple texture
    for (let i = 0; i < 1600; i++) {
      const x = round(hash(i, 71) * 1280);
      const y = 360 + round(hash(i, 23) * 124);
      ctx.globalAlpha = i % 3 ? 0.22 : 0.14;
      rect(x, y, 4 + (i % 16), 1, i % 2 ? '#29728f' : '#081524');
    }
    // Vibrant neon skyscraper & landmark reflections in Marina Bay
    for (let i = 0; i < 130; i++) {
      const y = 362 + round(hash(i, 31) * 116);
      // Raffles Place CBD gold & cyan shimmer
      ctx.globalAlpha = 0.34;
      rect(110 + round((hash(i, 5) - 0.5) * 190), y, 6 + (i % 12), 2, i % 3 ? '#ffcf73' : '#3de0c8');
      // Marina Bay Sands warm gold & cyan triple-tower reflections
      ctx.globalAlpha = 0.38;
      rect(390 + round((hash(i, 7) - 0.5) * 44), y, 8 + (i % 14), 2, i % 2 ? '#ffe08a' : '#45e6d0');
      rect(482 + round((hash(i, 13) - 0.5) * 44), y, 8 + (i % 14), 2, i % 2 ? '#ffe08a' : '#ff7ec4');
      rect(574 + round((hash(i, 17) - 0.5) * 44), y, 8 + (i % 14), 2, i % 2 ? '#ffe08a' : '#45e6d0');
      // ArtScience Museum crisp white lotus reflection
      ctx.globalAlpha = 0.32;
      rect(754 + round((hash(i, 19) - 0.5) * 120), y, 7 + (i % 12), 2, '#d9eef7');
      // Supertree Grove & Helix Bridge electric orchid-magenta & teal reflections
      ctx.globalAlpha = 0.42;
      rect(968 + round((hash(i, 29) - 0.5) * 186), y, 6 + (i % 14), 2, i % 2 ? '#e856a8' : '#3de0c8');
      // Singapore Flyer violet & gold wheel reflection
      ctx.globalAlpha = 0.30;
      rect(1150 + round((hash(i, 41) - 0.5) * 110), y, 5 + (i % 10), 2, i % 2 ? '#c47dff' : '#ffe08a');
    }
    // Deep seawall shadow & luminous cyan waterline sheen
    ctx.globalAlpha = 0.52;
    rect(0, 478, 1280, 10, '#07121f');
    ctx.globalAlpha = 0.36;
    for (let x = 0; x < 1280; x += 14) {
      rect(x, 476 + (x % 3), 8, 1, '#3de0c8');
    }
    ctx.globalAlpha = 1;
    line(0, 356, 1280, 356, '#f28c74');

    // Sleek waterfront granite boardwalk wall (y=486..514) with cyan LED strip
    rect(0, 486, 1280, 28, '#36465e');
    rect(0, 486, 1280, 2, '#101624');
    rect(0, 488, 1280, 2, '#3de0c8');
    for (let row = 0; row < 3; row++) {
      const ry = 491 + row * 7;
      const off = (row & 1) ? 16 : 0;
      for (let x = -off; x < 1280; x += 32) {
        rect(x, ry, 30, 6, (x + row * 7) % 64 === 0 ? '#5c708a' : '#4a5c75');
        rect(x, ry, 30, 1, '#8ea2ba');
        rect(x + 30, ry, 2, 6, '#232f42');
      }
    }
  }

  function orchidMosaic(g, cx, cy) {
    const { rect, oval, poly, line, ink } = g;
    // Modern Vanda Miss Joaquim orchid geometric mosaic medallion (cx=630, cy=648)
    oval(cx, cy, 94, 38, '#101624');
    oval(cx, cy, 90, 36, '#eef2f5');
    oval(cx, cy, 82, 32, '#2b3c57');
    oval(cx, cy, 78, 30, '#3d5270');
    // 10 geometric bioluminescent teal & white spokes
    for (let i = 0; i < 10; i++) {
      const a = (Math.PI * 2 * i) / 10;
      const x1 = cx + round(Math.cos(a) * 28);
      const y1 = cy + round(Math.sin(a) * 11);
      const x2 = cx + round(Math.cos(a) * 78);
      const y2 = cy + round(Math.sin(a) * 30);
      line(x1, y1, x2, y2, i % 2 ? '#3de0c8' : '#c9d3de', 2);
      rect(x2 - 2, y2 - 1, 4, 2, '#eef2f5');
    }
    // 5-petal stylized Vanda Miss Joaquim orchid star in neon orchid-magenta & lilac
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI * 0.5 + (Math.PI * 2 * i) / 5;
      const aL = a - 0.36;
      const aR = a + 0.36;
      const tx = cx + round(Math.cos(a) * 56);
      const ty = cy + round(Math.sin(a) * 22);
      const lx = cx + round(Math.cos(aL) * 28);
      const ly = cy + round(Math.sin(aL) * 11);
      const rx = cx + round(Math.cos(aR) * 28);
      const ry = cy + round(Math.sin(aR) * 11);
      poly([[cx, cy], [lx, ly], [tx, ty], [rx, ry]], i % 2 ? '#e856a8' : '#c93888', ink);
      const hx = cx + round(Math.cos(a) * 34);
      const hy = cy + round(Math.sin(a) * 13);
      rect(hx - 2, hy - 1, 4, 2, '#ffd1eb');
    }
    // Golden-amber orchid heart
    oval(cx, cy, 16, 7, ink);
    oval(cx, cy, 14, 6, '#f5c75d');
    oval(cx, cy, 8, 3, '#ffeaa6');
  }

  function boardwalkAndPier(g) {
    const { rect, frame, paving, shadow } = g;
    paving(512);
    // Sleek light-granite coping curb along Marina Bay seawall
    rect(0, 504, 1280, 10, '#4a5c75');
    rect(0, 504, 1280, 3, '#eef2f5');
    for (let x = 0; x < 1280; x += 28) rect(x, 508, 26, 5, '#8a9db3');

    // Warm teak timber Marina Bay waterfront deck band (y=514..544)
    for (let y = 515; y < 543; y += 7) {
      const off = ((y / 7) | 0) % 2 ? 12 : 0;
      for (let x = -off; x < 1280; x += 24) {
        const k = hash(x, y);
        rect(x, y, 23, 6, k > 0.55 ? '#9c7450' : (k > 0.25 ? '#8a6443' : '#785538'));
        rect(x, y, 22, 1, '#bf956b');
      }
    }
    rect(0, 543, 1280, 3, '#2b3c57');
    rect(0, 546, 1280, 2, '#3de0c8');

    // Sleek architectural slate-and-teal promenade runner (y=578..598)
    rect(0, 576, 1280, 2, '#1e2c42');
    rect(0, 578, 1280, 20, '#5a6d85');
    for (let row = 0; row < 4; row++) {
      const ry = 578 + row * 5;
      const off = (row & 1) ? 8 : 0;
      for (let x = -off; x < 1280; x += 16) {
        const k = hash(x, ry);
        rect(x, ry, 15, 4, k > 0.5 ? '#6d829c' : '#4f627a');
        rect(x, ry, 14, 1, '#98adc4');
      }
    }
    // Glowing cyan architectural strip accents along the promenade
    for (let x = 18; x < 1265; x += 48) {
      if (x > 322 && x < 376) continue;
      if (x > 515 && x < 745) continue;
      rect(x, 587, 18, 2, '#3de0c8');
    }
    rect(0, 598, 1280, 2, '#c9d3de');
    rect(0, 600, 1280, 2, '#23324a');

    // Lower slate flagstone boardwalk terrace (y=674..720)
    rect(0, 672, 1280, 3, '#26344a');
    rect(0, 675, 1280, 2, '#c9d3de');
    for (let y = 677; y < 720; y += 11) {
      const off = ((y / 11) | 0) % 2 ? 12 : 0;
      for (let x = -off; x < 1280; x += 24) {
        const k = hash(x, y + 5);
        rect(x, y, 23, 10, k > 0.5 ? '#75879c' : '#65778c');
        rect(x, y, 22, 1, '#a8b9cc');
      }
    }

    // Pedestrian crosswalk connecting Peranakan Shophouse Walk & Merlion Esplanade
    for (let y = 550; y <= 686; y += 14) {
      rect(332, y, 32, 7, '#eef2f5');
      rect(332, y + 6, 32, 1, '#3d4c63');
    }

    // Vanda Miss Joaquim Orchid Mosaic Medallion at plaza center (cx=630, cy=648)
    orchidMosaic(g, 630, 648);

    // Central Merlion Viewing Pier cantilevered over Marina Bay (x=582..678, y=452..526)
    shadow(632, 486, 56, 24);
    frame(582, 452, 96, 74, '#eef2f5');
    rect(584, 454, 92, 3, '#3de0c8');
    // Warm recessed teak timber deck inset inside the concrete pier rim
    for (let i = 0; i < 9; i++) {
      rect(588, 459 + i * 7, 84, 6, i % 2 ? '#9c7450' : '#ad845d');
      rect(588, 459 + i * 7, 84, 1, '#d1aa82');
    }
    // Sleek stainless-steel & cyan LED pier bollards
    for (const x of [582, 676]) {
      for (const y of [452, 484, 514]) {
        frame(x - 4, y - 4, 9, 14, '#c9d3de');
        rect(x - 3, y - 2, 7, 3, '#3de0c8');
      }
    }
  }

  function rafflesAndEsplanade(g) {
    const { rect, frame, block, poly, oval, sign, ink } = g;
    // Far-West Raffles Place CBD Skyscrapers (x=0..286, rising into twilight sky)
    const towers = [
      [4, 134, 42, 222, '#243757', '#131f33', '#ffcf73'],
      [48, 102, 48, 254, '#2d466b', '#17263d', '#3de0c8'],
      [98, 76, 42, 280, '#1f3352', '#111d30', '#ffe594'],
      [142, 128, 46, 228, '#32496e', '#1a2840', '#ff85c9'],
      [190, 154, 44, 202, '#263b5c', '#142238', '#3de0c8'],
      [236, 178, 46, 178, '#2b4266', '#16243b', '#ffcf73']
    ];
    for (let i = 0; i < towers.length; i++) {
      const [x, y, w, h, face, side, accent] = towers[i];
      block(x, y, w, h, face, side, '#6585ad', 8);
      // Glowing rooftop architectural neon crown
      rect(x + 2, y + 2, w - 4, 3, accent);
      // Illuminated office window grid
      for (let wy = y + 10; wy < 330; wy += 9) {
        for (let wx = x + 4; wx < x + w - 5; wx += 7) {
          const k = hash(wx, wy);
          if (k > 0.34) {
            rect(wx, wy, 4, 5, k > 0.72 ? accent : (k > 0.5 ? '#ffe8a8' : '#7ae8db'));
          } else {
            rect(wx, wy, 4, 5, '#132036');
          }
        }
      }
    }
    // One Raffles Place spire & UOB Plaza stepped crown
    rect(118, 58, 2, 20, '#eef2f5');
    poly([[54, 102], [72, 86], [90, 102]], '#3de0c8', ink);

    // Iconic Esplanade — Theatres on the Bay ("The Durian") twin spiky domes (x=136..286, y=286..356)
    g.ctx.save();
    g.ctx.beginPath();
    g.ctx.rect(128, 284, 164, 72);
    g.ctx.clip();
    frame(130, 336, 160, 20, '#2b3c57');
    rect(132, 338, 156, 4, '#c9d3de');
    for (let dx = 0; dx < 2; dx++) {
      const cx = dx === 0 ? 174 : 244;
      const cy = 336;
      const rx = 38;
      const ry = 44;
      // Warm glowing glass concert hall base inside the dome
      oval(cx, cy, rx + 1, ry + 1, ink);
      oval(cx, cy, rx, ry, '#283d59');
      // Over 7,000 triangular aluminum sunshades rendered as crisp spiky silver-gold facets!
      for (let row = 0; row < 7; row++) {
        const py = cy - ry + 6 + row * 6;
        const t = (cy - py) / ry;
        const halfW = Math.floor(rx * Math.sqrt(Math.max(0, 1 - t * t)));
        const step = 8;
        const off = (row & 1) ? 4 : 0;
        for (let px = cx - halfW + 2 + off; px < cx + halfW - 4; px += step) {
          poly([[px, py + 4], [px + 3, py - 2], [px + 6, py + 4]],
            (px + row) % 3 === 0 ? '#eef2f5' : '#cfd9e3', '#495e78');
          rect(px + 2, py, 2, 2, '#ffe594');
        }
      }
      // Trim bottom half below waterfront level cleanly
      rect(cx - rx - 2, 336, rx * 2 + 4, 20, '#23344d');
      // Glowing amber waterfront concert foyer glass along Esplanade base
      for (let wx = cx - 28; wx <= cx + 22; wx += 10) {
        rect(wx, 340, 7, 12, '#ffcf78');
        rect(wx + 1, 341, 3, 10, '#fff5d6');
      }
    }
    g.ctx.restore();
    sign(209, 340, 'ESPLANADE', '#101624', '#ffe594', 1);
  }

  function marinaBaySands(g) {
    const { rect, frame, poly, line, sign, ink } = g;
    // Iconic Marina Bay Sands: 3 curved angled glass towers (cx=392, 484, 576) + SkyPark boat crown!
    const towers = [392, 484, 576];
    for (let t = 0; t < towers.length; t++) {
      const cx = towers[t];
      // Sleek curved A-frame tower silhouette tapering gracefully toward SkyPark (y=138..356)
      poly([
        [cx - 34, 356], [cx - 24, 240], [cx - 19, 138],
        [cx + 19, 138], [cx + 24, 240], [cx + 34, 356]
      ], '#263b5c', ink);
      // Sunlit / twilight-lit left glass facade highlight
      poly([
        [cx - 32, 356], [cx - 22, 240], [cx - 17, 138],
        [cx - 3, 138], [cx - 4, 356]
      ], '#3c5882');
      // Dramatic central architectural canyon notch at the lower half of each tower
      poly([
        [cx - 8, 356], [cx - 4, 266], [cx + 4, 266], [cx + 8, 356]
      ], '#121c2e', ink);
      // Vertical structural glass fins
      line(cx - 18, 138, cx - 32, 356, '#9cb5d1', 1);
      line(cx + 18, 138, cx + 32, 356, '#152338', 1);
      line(cx, 138, cx, 264, '#3de0c8', 1);
      // Glowing warm amber hotel room ribbons & cyan atrium windows
      for (let wy = 148; wy <= 324; wy += 9) {
        const u = (wy - 138) / (356 - 138);
        const halfW = round(16 + u * 13);
        for (let wx = cx - halfW + 2; wx <= cx + halfW - 6; wx += 6) {
          if (wy > 264 && Math.abs(wx - cx) < 7) continue;
          const k = hash(wx + t * 19, wy);
          if (k > 0.24) {
            rect(wx, wy, 4, 5, k > 0.65 ? '#ffe38f' : (k > 0.4 ? '#ffbe66' : '#52ebdc'));
          } else {
            rect(wx, wy, 4, 5, '#16253d');
          }
        }
      }
    }

    // Legendary Sands SkyPark cantilevered boat-shaped deck crowning all 3 towers (x=312..656, y=106..140)
    // Dramatic cantilevered prow extending far west past Tower 1 (x=312..366)
    poly([
      [312, 114], [368, 110], [648, 110], [656, 120],
      [642, 138], [362, 138], [318, 126]
    ], '#eef2f5', ink);
    // Underside steel hull shadow
    poly([
      [318, 126], [362, 138], [642, 138], [652, 126], [358, 126]
    ], '#70849e');
    // Glowing turquoise Infinity Pool waterline stripe running along the upper deck!
    rect(348, 113, 294, 4, '#3de0c8');
    rect(354, 114, 282, 2, '#b0fff5');
    // Warm golden observation-deck lounge lights along the bow & parapet
    for (let x = 322; x <= 644; x += 10) {
      rect(x, 121, 5, 3, x < 370 ? '#ffe594' : '#ffcf78');
    }
    // Tiny silhouetted tropical rooftop palms & sky-bar cabanas atop SkyPark!
    for (let px = 382; px <= 616; px += 26) {
      rect(px, 102, 2, 9, '#101624');
      rect(px - 4, 99, 10, 3, '#1b4f3d');
      rect(px - 2, 97, 6, 2, '#44a377');
    }

    // Waterfront Event Plaza & glowing white glass Marina Bay Pavilions along base (y=328..356)
    frame(324, 334, 326, 22, '#2b3c57');
    rect(326, 336, 322, 3, '#eef2f5');
    rect(326, 340, 322, 2, '#3de0c8');
    // Faceted crystal Louis Vuitton / waterfront pavilion
    poly([[336, 354], [346, 326], [376, 326], [386, 354]], '#eef2f5', ink);
    rect(350, 334, 22, 16, '#ffe38f');
    sign(484, 330, 'MARINA BAY SANDS', '#101624', '#ffe594', 1);
  }

  function artScienceMuseum(g) {
    const { rect, poly, oval, sign, ink } = g;
    // Tranquil reflecting lily pond base (x=666..844, y=336..356)
    rect(666, 336, 178, 20, '#143d59');
    rect(666, 336, 178, 2, '#3de0c8');
    for (let x = 678; x <= 830; x += 18) {
      oval(x, 348 + (x % 3), 5, 2, '#297558');
      if (x % 36 === 6) rect(x - 1, 346, 2, 2, '#ff85c9');
    }

    // Iconic white 10-petal open lotus sculpture of the ArtScience Museum (cx=754)
    const cx = 754;
    const baseY = 338;
    // Recessed dark glass waist hovering above the lily pond
    poly([[cx - 32, baseY], [cx - 42, 320], [cx + 42, 320], [cx + 32, baseY]], '#1c2f47', ink);
    rect(cx - 24, 324, 48, 10, '#3de0c8');

    // Back row outer petals fanning dramatically outward
    const backPetals = [
      [[cx - 36, 324], [cx - 84, 274], [cx - 62, 266], [cx - 20, 318]],
      [[cx - 24, 322], [cx - 56, 248], [cx - 34, 244], [cx - 8, 316]],
      [[cx + 24, 322], [cx + 56, 250], [cx + 34, 246], [cx + 8, 316]],
      [[cx + 36, 324], [cx + 84, 276], [cx + 62, 268], [cx + 20, 318]]
    ];
    for (let i = 0; i < backPetals.length; i++) {
      poly(backPetals[i], '#c9d6e3', ink);
    }
    // Front hero sculpted white concrete lotus fingers catching twilight glow
    const frontPetals = [
      [[cx - 34, 326], [cx - 72, 286], [cx - 50, 278], [cx - 14, 324]],
      [[cx - 18, 326], [cx - 34, 254], [cx - 12, 250], [cx, 324]],
      [[cx - 4, 326], [cx - 8, 242], [cx + 14, 242], [cx + 14, 324]],
      [[cx + 10, 326], [cx + 22, 256], [cx + 44, 260], [cx + 24, 324]],
      [[cx + 22, 326], [cx + 54, 282], [cx + 74, 290], [cx + 34, 326]]
    ];
    for (let i = 0; i < frontPetals.length; i++) {
      const pts = frontPetals[i];
      poly(pts, '#eef2f5', ink);
      // Subtle cyan-violet skylight oculus glint at each lotus petal tip
      rect(pts[1][0] + 4, pts[1][1] + 2, 6, 2, i % 2 ? '#8ef7eb' : '#ffd1eb');
    }
    // Bright lotus dish rim at waist
    rect(cx - 40, 322, 80, 4, '#ffffff');
    sign(cx, 342, 'ARTSCIENCE', '#101624', '#eef2f5', 1);
  }

  function drawSupertree(g, cx, topY, baseY, canopyW, trunkW) {
    const { rect, poly, line, ink } = g;
    // Tall tapered vertical-garden trunk wrapped in dark tropical emerald foliage
    poly([
      [cx - trunkW, baseY], [cx - round(trunkW * 0.65), topY + 26],
      [cx + round(trunkW * 0.65), topY + 26], [cx + trunkW, baseY]
    ], '#1b4f3d', ink);
    // Glowing orchid-magenta & cyan bioluminescent trellis ribs climbing the trunk
    line(cx - round(trunkW * 0.4), topY + 28, cx - round(trunkW * 0.7), baseY, '#e856a8', 1);
    line(cx + round(trunkW * 0.4), topY + 28, cx + round(trunkW * 0.7), baseY, '#3de0c8', 1);
    for (let y = topY + 34; y < baseY - 12; y += 14) {
      rect(cx - 4, y, 8, 2, (y % 28 === 0) ? '#ff85c9' : '#3de0c8');
    }
    // Dramatic flared trumpet-shaped futuristic Supertree steel canopy
    poly([
      [cx - canopyW, topY], [cx + canopyW, topY],
      [cx + round(canopyW * 0.55), topY + 18],
      [cx + round(trunkW * 0.7), topY + 32],
      [cx - round(trunkW * 0.7), topY + 32],
      [cx - round(canopyW * 0.55), topY + 18]
    ], '#2c224a', ink);
    // Bioluminescent orchid-magenta & cyan canopy ribs radiating outward
    for (let i = -3; i <= 3; i++) {
      const tx = cx + round((canopyW - 3) * (i / 3));
      const bx = cx + round((trunkW * 0.5) * (i / 3));
      line(tx, topY + 1, bx, topY + 30, i % 2 === 0 ? '#e856a8' : '#3de0c8', 1);
    }
    // Luminous crown rim & glowing orchid under-canopy
    rect(cx - canopyW + 2, topY + 1, canopyW * 2 - 4, 3, '#ff85c9');
    rect(cx - round(canopyW * 0.7), topY + 6, round(canopyW * 1.4), 3, '#3de0c8');
  }

  function supertreesAndHelix(g) {
    const { rect, poly, line, oval, sign, ink } = g;
    // Flower Dome / Cloud Forest white glass conservatory shell peeking on the eastern edge (clipped at waterline)
    g.ctx.save();
    g.ctx.beginPath();
    g.ctx.rect(1020, 304, 84, 52);
    g.ctx.clip();
    oval(1062, 336, 36, 28, ink);
    oval(1062, 336, 35, 27, '#cfe3f0');
    oval(1058, 334, 24, 18, '#eef6fc');
    rect(1024, 338, 74, 18, '#182b42');
    g.ctx.restore();

    // 3 Towering Gardens by the Bay Supertrees
    drawSupertree(g, 906, 166, 336, 32, 10);
    drawSupertree(g, 1044, 170, 336, 30, 10);
    drawSupertree(g, 978, 120, 336, 42, 13);

    // Elevated OCBC Skyway glowing pedestrian bridge linking the 3 Supertrees
    poly([[906, 238], [978, 246], [1044, 238], [1044, 244], [978, 252], [906, 244]], '#263854', ink);
    line(908, 240, 978, 248, '#3de0c8', 2);
    line(978, 248, 1042, 240, '#3de0c8', 2);
    // Suspension cables from Supertree canopies down to the Skyway
    line(922, 194, 938, 242, '#8da8c4', 1);
    line(962, 152, 956, 245, '#8da8c4', 1);
    line(994, 152, 1002, 245, '#8da8c4', 1);
    line(1030, 198, 1018, 242, '#8da8c4', 1);

    // Iconic Double-Helix Bridge skimming across the waterfront (x=834..1068, y=320..356)
    rect(834, 344, 234, 12, '#1f2e45');
    rect(834, 344, 234, 2, '#eef2f5');
    // Intersecting DNA double-helix brushed-steel & glowing cyan/violet spirals
    let px = 836, py1 = 332, py2 = 332;
    for (let x = 842; x <= 1064; x += 6) {
      const a = (x - 836) * 0.085;
      const y1 = round(332 + Math.sin(a) * 11);
      const y2 = round(332 - Math.sin(a) * 11);
      line(px, py1, x, y1, '#3de0c8', 2);
      line(px, py2, x, y2, '#c47dff', 2);
      if ((x - 836) % 18 === 0) {
        line(x, y1, x, y2, '#eef2f5', 1);
      }
      px = x; py1 = y1; py2 = y2;
    }
    sign(952, 343, 'HELIX BRIDGE', '#101624', '#3de0c8', 1);
  }

  function singaporeFlyerBase(g) {
    const { rect, frame, line, sign, ink } = g;
    // Far-East Singapore Flyer terminal & A-frame steel support struts (wheel rotates LIVE in effects.js!)
    const cx = 1150, cy = 218;
    // Modern illuminated Flyer terminal building along the bay edge
    frame(1090, 304, 184, 52, '#243754');
    rect(1092, 306, 180, 4, '#eef2f5');
    rect(1092, 311, 180, 2, '#e856a8');
    for (let wx = 1102; wx <= 1258; wx += 16) {
      rect(wx, 318, 10, 26, '#182942');
      rect(wx + 1, 320, 8, 12, wx % 32 === 6 ? '#ffe38f' : '#52ebdc');
    }
    // Giant angled steel A-frame support legs rising cleanly to the wheel hub at (1150, 218)
    line(1112, 306, cx - 2, cy, ink, 6);
    line(1113, 306, cx - 1, cy, '#cfd9e3', 3);
    line(1188, 306, cx + 2, cy, ink, 6);
    line(1187, 306, cx + 1, cy, '#cfd9e3', 3);
    // Horizontal cross-strut stabilizing the Flyer A-frame
    line(1126, 276, 1174, 276, '#8da2ba', 2);
    sign(1150, 342, 'FLYER', '#101624', '#ff85c9', 1);
  }

  function peranakanTerrace(g) {
    const { rect, frame, block, arch, awning, sign, shadow } = g;
    // Heritage Peranakan Shophouse Terrace on far-left edge (x=-8..162, y=408..536)
    shadow(84, 534, 96, 14);
    block(-8, 410, 170, 124, '#56bfb5', '#2a6b65', '#eef2f5', 14);
    // Terracotta barrel-tile roof lip & ornate Straits Chinese pink-and-gold plaster cornice
    rect(0, 408, 164, 5, '#c94c4c');
    rect(0, 414, 162, 6, '#f4ecd8');
    for (let x = 8; x < 156; x += 16) {
      rect(x, 415, 10, 4, '#e856a8');
      rect(x + 3, 416, 4, 2, '#ffe594');
    }
    // Upper Peranakan louvered timber shutter windows with pastel cream surrounds
    for (const x of [20, 66, 112]) {
      frame(x - 2, 424, 28, 34, '#f4ecd8');
      frame(x + 2, 427, 20, 28, '#1b4f3d');
      rect(x + 4, 429, 16, 24, '#ffcf78');
      // Louvered shutter slats on either side
      rect(x - 1, 428, 5, 26, '#e05a72');
      rect(x + 20, 428, 5, 26, '#e05a72');
      for (let sy = 431; sy < 452; sy += 4) {
        rect(x, sy, 3, 1, '#f4ecd8');
        rect(x + 21, sy, 3, 1, '#f4ecd8');
      }
    }
    // Hand-painted Peranakan ceramic tile frieze & glowing five-foot-way arched colonnade
    rect(0, 462, 162, 6, '#f4ecd8');
    for (let x = 6; x < 156; x += 12) {
      rect(x, 463, 8, 4, (x % 24 === 6) ? '#2aa69c' : '#e856a8');
    }
    for (const x of [34, 86, 136]) {
      arch(x, 532, 36, 50, '#1e2c42', '#f4ecd8');
      rect(x - 11, 496, 22, 32, '#ffe094');
      rect(x - 1, 496, 2, 32, '#2b3c57');
    }
    awning(2, 470, 160, 13, '#2aa69c');
    sign(44, 456, 'RAFFLES', '#101624', '#ffe594', 1);
    sign(122, 456, 'KOPITIAM', '#c93888', '#eef2f5', 1);
  }

  function merlionStatue(g) {
    const { rect, frame, poly, oval, ink } = g;
    // Iconic gleaming white Merlion Statue perched on the Merlion Viewing Pier edge!
    // Mouth coordinates (634, 412) align exactly with the LIVE animated water arc in effects.js.
    const cx = 614;
    // Wave-carved white architectural concrete pedestal with glowing cyan uplights
    frame(cx - 18, 448, 38, 18, '#c9d3de');
    rect(cx - 16, 450, 34, 3, '#eef2f5');
    rect(cx - 16, 456, 34, 4, '#3de0c8');
    rect(cx - 14, 460, 30, 4, '#7e8fa3');
    // Curved scaly fish tail sweeping up into a proud lion torso
    poly([
      [cx - 12, 448], [cx - 16, 434], [cx - 10, 412], [cx + 8, 408],
      [cx + 16, 424], [cx + 12, 440], [cx + 18, 448]
    ], '#eef2f5', ink);
    // Cool slate shading & carved fish-scale bands on body
    poly([[cx - 10, 447], [cx - 13, 434], [cx - 8, 418], [cx - 1, 447]], '#b8c7d9');
    rect(cx - 6, 430, 14, 2, '#9fb0c4');
    rect(cx - 4, 436, 14, 2, '#9fb0c4');
    rect(cx - 6, 442, 16, 2, '#9fb0c4');
    // Proud sculpted Lion Head & radiating mane facing right over Marina Bay
    oval(cx + 2, 406, 13, 13, ink);
    oval(cx + 2, 406, 12, 12, '#eef2f5');
    // Sculpted mane tufts along the back of the head
    poly([[cx - 11, 398], [cx - 15, 406], [cx - 11, 414], [cx - 3, 410], [cx - 3, 400]], '#cfd9e3', ink);
    // Snout, eye & open fountain mouth at (634, 412)
    rect(cx + 8, 401, 3, 3, '#101624');
    poly([[cx + 10, 405], [cx + 21, 408], [cx + 20, 415], [cx + 9, 414]], '#eef2f5', ink);
    rect(cx + 17, 410, 4, 3, '#3de0c8');
  }

  function promenadeDetails(g) {
    const { rect, frame, sign, cluster, p, ink } = g;
    // Sleek stainless-steel & tinted glass bayfront railings along y=496..514 (open at Merlion Pier x=582..678)
    const spans = [[174, 578], [682, 1272]];
    for (let s = 0; s < spans.length; s++) {
      const [left, right] = spans[s];
      // Tinted architectural glass balustrade
      rect(left, 499, right - left, 12, '#223854');
      rect(left, 501, right - left, 2, '#4f7a9e');
      // Brushed stainless-steel top handrail
      rect(left, 496, right - left, 3, ink);
      rect(left, 496, right - left, 1, '#eef2f5');
      for (let x = left; x < right; x += 28) {
        frame(x, 494, 5, 20, '#c9d3de');
        rect(x + 1, 495, 3, 2, '#3de0c8');
      }
    }
    sign(630, 440, 'MERLION PARK', '#101624', '#3de0c8', 1);
    sign(1046, 488, 'MARINA BAY', '#101624', '#ff85c9', 1);

    // Tropical bougainvillea (orchid-magenta) & emerald fern beds lining the bottom edge
    for (const fx of [18, 296, 540, 728, 1020, 1262]) {
      for (let j = -2; j <= 2; j++) {
        cluster(fx + j * 10, 714 + (j & 1) * 2, 9, p.leaves, fx + j);
        cluster(fx + j * 8, 715, 5, p.flowers, fx + j + 5);
      }
    }
  }

  PC.SceneComposer.defineBackdrop('singapore', (composer, cfg) => {
    const draw = ctx => PC.StreetKit.painter(ctx, cfg.palette);
    composer.pass(1, 'tropical twilight sky, Marina Bay neon reflections, granite seawall, boardwalk and Merlion pier', ctx => {
      const g = draw(ctx);
      sky(g);
      marinaBay(g);
      boardwalkAndPier(g);
    });
    composer.pass(2, 'Raffles CBD, Esplanade Durian domes, Marina Bay Sands, ArtScience Lotus, Supertrees, Helix Bridge, Flyer base, Peranakan shophouse and Merlion statue', ctx => {
      const g = draw(ctx);
      rafflesAndEsplanade(g);
      marinaBaySands(g);
      artScienceMuseum(g);
      supertreesAndHelix(g);
      singaporeFlyerBase(g);
      peranakanTerrace(g);
      merlionStatue(g);
    });
    composer.pass(3, 'stainless-steel & glass bayfront railings, signage and tropical bougainvillea beds', ctx => {
      promenadeDetails(draw(ctx));
    });
  });
})(window);
