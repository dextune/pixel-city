/* Berlin golden-hour Baltic twilight panorama: Siegessaule, Reichstag,
   Brandenburg Gate, Berliner Dom, Museum Island, Oberbaum Bridge,
   Fernsehturm, Alexanderplatz World Clock, Stadtbahn Viaduct & the Spree. */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const hash = PC.MathUtils.hash2D;
  const round = Math.round;

  function sky(g) {
    const { ctx, rect, cloud, oval, poly } = g;
    const bands = [
      '#2d4a7a', '#385789', '#486899', '#5c7da8', '#7985a8',
      '#9e8999', '#bf8b81', '#d98d6c', '#e8a87a', '#f5c68c'
    ];
    for (let i = 0; i < bands.length; i++) {
      rect(0, i * 21, 1280, 22, bands[i]);
      if (i > 0) PC.DrawUtils.drawDitherSeam(ctx, 0, i * 21 - 4, 1280, 4, bands[i], 0.55);
    }
    // Warm low golden-hour sun behind the western-central skyline
    PC.SkyWaterKit.drawCelestialGlow(ctx, 360, 174, [
      { rx: 145, ry: 98, col: '#f5c68c', alpha: 0.14 },
      { rx: 94, ry: 68, col: '#ffe0a3', alpha: 0.20 },
      { rx: 52, ry: 44, col: '#fff2c4', alpha: 0.30 }
    ]);
    oval(360, 174, 24, 24, '#fff7d6');
    // Twilight clouds lit from beneath in warm apricot and slate lavender
    const duskCloud = ['#6a6f91', '#c78a7b', '#f7cf9c'];
    const placements = [
      [88, 62, 76], [244, 48, 64], [492, 76, 92], [696, 54, 72],
      [884, 82, 86], [1134, 58, 78], [1248, 96, 62]
    ];
    for (let i = 0; i < placements.length; i++) {
      cloud(placements[i][0], placements[i][1], placements[i][2], duskCloud, placements[i][0]);
    }
    // Distant Tiergarten ridge & hazy layered Berlin skyline silhouettes
    poly([
      [0, 224], [48, 208], [134, 204], [192, 218], [268, 212],
      [410, 226], [568, 222], [748, 216], [912, 226], [1080, 210],
      [1280, 218], [1280, 362], [0, 362]
    ], '#4d5d7a');
    for (let x = 0; x < 1280; x += 18) {
      const h = 14 + Math.floor(hash(x, 19) * 34);
      rect(x, 226 - h, 16, h + 130, x % 36 === 0 ? '#3f4e6b' : '#4a5a78');
      rect(x + 13, 226 - h, 3, h + 130, '#313d54');
      if (hash(x, 41) > 0.45) {
        rect(x + 3, 228 - h + 4, 3, 4, '#f2c179');
        rect(x + 9, 228 - h + 10, 3, 4, '#e8a86b');
      }
    }
  }

  function spreeRiver(g) {
    const { rect, ctx, line } = g;
    // Deep Prussian twilight-blue Spree River all the way to the dark granite quay wall
    const bands = [
      '#1f3354', '#263e63', '#2e4a73', '#385782',
      '#44648f', '#527096', '#3d587d', '#2b4161'
    ];
    for (let y = 358; y <= 488; y++) {
      const idx = Math.min(bands.length - 1, Math.floor((y - 358) / 17));
      rect(0, y, 1280, 1, bands[idx]);
      if (idx > 0 && (y - 358) % 17 < 5) {
        for (let x = 0; x < 1280; x += 22) {
          if (hash(x, y) < 0.46) rect(x, y, 13, 1, bands[idx - 1]);
        }
      }
    }
    // Horizontal current texture
    for (let i = 0; i < 1800; i++) {
      const x = round(hash(i, 71) * 1280);
      const y = 362 + round(hash(i, 23) * 120);
      ctx.globalAlpha = i % 3 ? 0.24 : 0.14;
      rect(x, y, 4 + (i % 18), 1, i % 2 ? '#9cb6d4' : '#16243d');
    }
    // Warm golden sunset path on open western Spree water
    for (let i = 0; i < 210; i++) {
      const u = hash(i, 83);
      const x = 355 + (hash(i, 17) - 0.5) * (44 + u * 160);
      ctx.globalAlpha = 0.50 - u * 0.34;
      rect(x, 365 + u * 108, 3 + (i % 15), 1, '#ffe5a3');
    }
    // Vertical color reflections of Brandenburg Gate, Berliner Dom & Fernsehturm
    for (let i = 0; i < 95; i++) {
      const y = 366 + round(hash(i, 31) * 105);
      ctx.globalAlpha = 0.28;
      rect(685 + round((hash(i, 5) - 0.5) * 68), y, 6 + (i % 12), 2, '#3e8e82');
      rect(1010 + round((hash(i, 9) - 0.5) * 28), y, 4 + (i % 9), 2, '#f5c68c');
      rect(518 + round((hash(i, 11) - 0.5) * 86), y, 5 + (i % 10), 2, '#d6c3a5');
    }
    // Dark quay reflection & shadow band directly beneath the Spree granite wall
    ctx.globalAlpha = 0.48;
    rect(0, 478, 1280, 10, '#141e30');
    ctx.globalAlpha = 0.28;
    for (let x = 0; x < 1280; x += 14) {
      rect(x, 476 + (x % 3), 8, 1, '#7ea0c2');
    }
    ctx.globalAlpha = 1;
    line(0, 358, 1280, 358, '#e8bc8a');

    // Crisp dark-granite Spree embankment quay wall (y=486..514)
    rect(0, 486, 1280, 26, '#39414f');
    rect(0, 486, 1280, 2, '#1c202c');
    for (let row = 0; row < 3; row++) {
      const ry = 489 + row * 6;
      const off = (row & 1) ? 14 : 0;
      for (let x = -off; x < 1280; x += 28) {
        rect(x, ry, 26, 5, (x + row * 7) % 56 === 0 ? '#4a5363' : '#3f4857');
        rect(x, ry, 26, 1, '#5e687a');
        rect(x + 26, ry, 2, 5, '#252b36');
      }
    }
    // Waterline foam glint at base of granite quay wall
    for (let x = 4; x < 1280; x += 26) {
      rect(x, 485, 10 + (x % 9), 1, '#b8d0e6');
    }
  }

  function berlinPlazaMosaic(g, cx, cy) {
    const { rect, oval, poly, line, ink } = g;
    // Concentric radial granite & basalt cobblestone sunburst
    oval(cx, cy, 98, 41, '#2b3344');
    oval(cx, cy, 94, 39, '#d6c3a5');
    oval(cx, cy, 86, 35, '#9c9080');
    oval(cx, cy, 82, 33, '#c8bca8');
    // 16 radial cobblestone spokes
    for (let i = 0; i < 16; i++) {
      const a = (Math.PI * 2 * i) / 16;
      const x1 = cx + round(Math.cos(a) * 34);
      const y1 = cy + round(Math.sin(a) * 14);
      const x2 = cx + round(Math.cos(a) * 82);
      const y2 = cy + round(Math.sin(a) * 33);
      line(x1, y1, x2, y2, i % 2 ? '#596378' : '#b55d47', 2);
      // Decorative outer granite keystones
      rect(x2 - 2, y2 - 1, 4, 2, '#ece0cb');
    }
    // Inner Berlin coat-of-arms medallion (red-bordered shield ring + dark slate center)
    oval(cx, cy, 40, 18, ink);
    oval(cx, cy, 38, 17, '#b55d47');
    oval(cx, cy, 33, 14, '#ece0cb');
    oval(cx, cy, 29, 12, '#2b3344');
    // Stylized 16-bit Berlin Bear silhouette + golden crown in center
    // Crown
    rect(cx - 5, cy - 10, 10, 2, '#e8b948');
    rect(cx - 5, cy - 12, 2, 2, '#ffe38f');
    rect(cx - 1, cy - 12, 2, 2, '#ffe38f');
    rect(cx + 3, cy - 12, 2, 2, '#ffe38f');
    // Bear head, ears, torso & paws in warm sandstone highlight on slate
    rect(cx - 6, cy - 7, 12, 5, '#ece0cb');
    rect(cx - 8, cy - 8, 3, 3, '#ece0cb');
    rect(cx + 5, cy - 8, 3, 3, '#ece0cb');
    rect(cx - 8, cy - 2, 16, 8, '#d6c3a5');
    rect(cx - 13, cy - 3, 5, 3, '#ece0cb');
    rect(cx + 8, cy - 3, 5, 3, '#ece0cb');
    rect(cx - 9, cy + 6, 5, 3, '#ece0cb');
    rect(cx + 4, cy + 6, 5, 3, '#ece0cb');
    // Eyes & snout accent
    rect(cx - 3, cy - 6, 2, 1, ink);
    rect(cx + 1, cy - 6, 2, 1, ink);
    rect(cx - 2, cy - 4, 4, 2, '#b55d47');
  }

  function promenadeAndPier(g) {
    const { rect, frame, paving, shadow, p } = g;
    paving(512);
    // Upper granite coping curb along the Spree embankment
    rect(0, 504, 1280, 10, '#6e737d');
    rect(0, 504, 1280, 3, '#ece0cb');
    for (let x = 0; x < 1280; x += 24) rect(x, 508, 22, 5, '#9ea3ad');

    // Waterfront dark-basalt cobblestone strip (y=514..544)
    for (let y = 515; y < 543; y += 7) {
      const off = ((y / 7) | 0) % 2 ? 7 : 0;
      for (let x = -off; x < 1280; x += 14) {
        const k = hash(x, y);
        rect(x, y, 13, 6, k > 0.6 ? '#8f8a82' : (k > 0.25 ? '#7c7873' : '#6b6968'));
        rect(x, y, 12, 1, '#aba59c');
      }
    }
    rect(0, 543, 1280, 3, '#525866');
    rect(0, 546, 1280, 2, '#ece0cb');

    // Authentic Berlin red-brick bicycle lane (Radweg) along y=578..598
    rect(0, 576, 1280, 2, '#525866');
    rect(0, 578, 1280, 20, '#9e4c3d');
    for (let row = 0; row < 4; row++) {
      const ry = 578 + row * 5;
      const off = (row & 1) ? 7 : 0;
      for (let x = -off; x < 1280; x += 14) {
        const k = hash(x, ry);
        rect(x, ry, 13, 4, k > 0.55 ? '#b55d47' : '#8f4134');
        rect(x, ry, 12, 1, '#c9745d');
      }
    }
    // Crisp white painted Radweg dashes along center of bike lane
    for (let x = 18; x < 1265; x += 44) {
      if (x > 330 && x < 382) continue;
      if (x > 520 && x < 740) continue;
      rect(x, 587, 16, 2, '#ece0cb');
    }
    rect(0, 598, 1280, 2, '#ece0cb');
    rect(0, 600, 1280, 2, '#525866');

    // Lower granite flagstone & basalt curb band (y=674..720)
    rect(0, 672, 1280, 3, '#525866');
    rect(0, 675, 1280, 2, '#ece0cb');
    for (let y = 677; y < 720; y += 11) {
      const off = ((y / 11) | 0) % 2 ? 12 : 0;
      for (let x = -off; x < 1280; x += 24) {
        const k = hash(x, y + 3);
        rect(x, y, 23, 10, k > 0.5 ? '#b3a898' : '#a19788');
        rect(x, y, 22, 1, '#d6cbb9');
      }
    }

    // Ampelmann pedestrian zebra crosswalk at x=340..374
    for (let y = 550; y <= 686; y += 14) {
      rect(340, y, 34, 7, '#f0e6d5');
      rect(340, y + 6, 34, 1, '#6e737d');
    }

    // Berlin Bear Heraldic Star & Radial Cobblestone Sunburst Plaza Mosaic
    berlinPlazaMosaic(g, 632, 622);

    // Museum Island Pier jutting into the Spree (x=582..678, y=452..524)
    shadow(634, 484, 54, 24);
    frame(582, 452, 96, 70, '#594238');
    for (let i = 0; i < 10; i++) {
      rect(584, 454 + i * 7, 92, 6, i % 2 ? '#b8855c' : '#cca072');
      rect(584, 454 + i * 7, 92, 1, '#f0d2a8');
      rect(588, 457 + i * 7, 2, 2, '#3d2e28');
      rect(670, 457 + i * 7, 2, 2, '#3d2e28');
    }
    for (const x of [582, 676]) {
      for (const y of [450, 482, 512]) {
        frame(x - 4, y - 4, 10, 16, '#4f5d78');
        rect(x - 3, y - 3, 8, 3, '#ffe38f');
      }
    }
  }

  function siegessaule(g) {
    const { rect, frame, block, poly, oval, cluster, sign, p, ink } = g;
    // Tiergarten woodland backdrop on far west
    for (let i = 0; i < 38; i++) {
      const x = 6 + (i * 5) % 196;
      const y = 248 + round(hash(i, 17) * 58);
      cluster(x, y, 12 + (i % 10), p.leaves, i + 7);
    }
    // Volumetric red-granite tiered base & circular colonnade
    block(84, 224, 44, 34, '#8f473e', '#592924', '#c77a63', 7);
    block(90, 198, 32, 27, '#d6c3a5', '#877665', '#fff5d6', 5);
    for (let x = 94; x <= 116; x += 5) rect(x, 202, 2, 19, '#6e5c4d');
    // Fluted sandstone column with cylindrical shading & golden cannon rings
    frame(98, 118, 16, 81, '#d6c3a5');
    rect(100, 119, 4, 79, '#fff5d6');
    rect(108, 119, 3, 79, '#a8937b');
    rect(111, 119, 2, 79, '#7a6957');
    for (const y of [136, 156, 176]) rect(97, y, 18, 3, '#e8b948');
    // Viewing gallery balcony
    block(94, 110, 24, 9, '#b8a082', '#756452', '#fff5d6', 4);
    // Golden Victoria ("Goldelse") statue with outstretched wings
    rect(104, 84, 4, 26, '#e8b948');
    rect(105, 84, 2, 24, '#fff2a6');
    poly([[104, 94], [91, 83], [95, 96], [104, 99]], '#f2c85b', ink);
    poly([[108, 94], [121, 83], [117, 96], [108, 99]], '#f2c85b', ink);
    oval(106, 83, 3, 3, '#ffe38f');
    sign(106, 294, 'TIERGARTEN', '#233e34', '#ffe38f', 1);
  }

  function reichstag(g) {
    const { rect, frame, block, poly, arch, line, sign, ink } = g;
    // Volumetric Neo-Renaissance limestone body with deep right-hand shadow flank
    block(202, 212, 208, 106, '#d6c3a5', '#786b5e', '#f0e3cc', 14);
    // Rusticated ground-floor plinth & cornice belt courses
    rect(203, 276, 206, 41, '#bfa98d');
    rect(203, 274, 206, 3, '#786b5e');
    rect(203, 232, 206, 3, '#a8957c');
    rect(203, 235, 206, 2, '#f5ead6');
    // Two volumetric corner towers with deep right flanks & cornice ledges
    for (const x of [194, 384]) {
      block(x, 188, 30, 130, '#dfd0b8', '#73665a', '#fff5d6', 11);
      rect(x + 1, 214, 28, 3, '#8f7f6f');
      rect(x + 1, 274, 28, 3, '#8f7f6f');
      arch(x + 15, 254, 10, 20, '#2b3344', '#f5ead6');
      rect(x + 13, 240, 4, 12, '#ffe38f');
      poly([[x - 1, 188], [x + 15, 172], [x + 31, 188]], '#3e8e82', ink);
      poly([[x + 15, 172], [x + 31, 188], [x + 41, 183], [x + 22, 172]], '#265c54', ink);
      // German tricolor flag on each corner tower
      rect(x + 14, 152, 2, 22, ink);
      rect(x + 16, 153, 14, 3, '#1c202c');
      rect(x + 16, 156, 14, 3, '#c43b34');
      rect(x + 16, 159, 14, 3, '#f2c85b');
    }
    // Luminous faceted glass dome (Norman Foster)
    for (let dy = -48; dy <= 0; dy++) {
      const span = round(42 * Math.sqrt(Math.max(0, 1 - (dy * dy) / (48 * 48))));
      rect(306 - span, 212 + dy, span * 2, 1, dy % 6 === 0 ? '#4d6c96' : '#b8d7e8');
      if (span > 10) rect(306 - round(span * 0.65), 212 + dy, round(span * 1.2), 1, '#ffe7a8');
      if (span > 14) rect(306 + round(span * 0.45), 212 + dy, round(span * 0.5), 1, '#6f8eb5');
    }
    // Dome glass ribs & internal spiral ramp
    for (const dx of [-28, -14, 0, 14, 28]) {
      line(306 + dx, 212, 306 + round(dx * 0.25), 165, '#334866');
    }
    line(274, 202, 338, 194, '#e09a48', 2);
    line(282, 188, 330, 182, '#e09a48', 2);
    // Classical central portico with deep recessed shadow behind columns
    rect(268, 228, 76, 54, '#594f47');
    poly([[262, 224], [306, 200], [350, 224]], '#ece0cb', ink);
    poly([[274, 221], [306, 206], [338, 221]], '#c9b69b');
    rect(264, 224, 84, 6, '#9c8a73');
    rect(264, 224, 84, 2, '#fff5d6');
    for (let i = 0; i < 6; i++) {
      const cx = 272 + i * 13;
      rect(cx, 230, 5, 52, '#f5ead6');
      rect(cx + 4, 230, 3, 52, '#7d6e5e');
    }
    // Recessed classical windows with sills and warm twilight glow
    for (let x = 232; x <= 376; x += 16) {
      if (x > 264 && x < 344) continue;
      arch(x, 266, 9, 20, '#2b3344', '#f5ead6');
      rect(x - 2, 253, 4, 11, '#ffe38f');
      rect(x - 5, 266, 11, 2, '#786b5e');
      arch(x, 300, 9, 18, '#232a38', '#dfd0b8');
    }
    sign(306, 294, 'REICHSTAG', '#2b3344', '#ffe38f', 1);
  }

  function brandenburgGate(g) {
    const { rect, frame, block, line, sign, ink } = g;
    // Two flanking classical gatehouses with extruded shadowed right walls
    block(430, 272, 30, 68, '#d6c3a5', '#786857', '#f2e4cc', 10);
    block(592, 272, 30, 68, '#d6c3a5', '#786857', '#f2e4cc', 10);
    // Main entablature & stepped attic with 3D right flanks & dentil cornice
    block(452, 218, 150, 22, '#dfd0b8', '#786857', '#fff5d6', 12);
    rect(453, 223, 148, 3, '#8f7d68');
    for (let x = 456; x < 598; x += 6) rect(x, 226, 3, 2, '#5e5044');
    rect(453, 233, 148, 2, '#fff5d6');
    block(484, 198, 86, 21, '#d6c3a5', '#786857', '#fff5d6', 10);
    // Deep recessed shadows inside the five passageways + golden twilight backlight
    for (let i = 0; i < 5; i++) {
      const px = 472 + i * 26;
      rect(px, 240, 14, 98, '#384359');
      rect(px + 2, 244, 12, 92, '#5c6b87');
      rect(px + 3, 258, 9, 70, '#d99a6c');
      rect(px + 5, 274, 6, 48, '#f5c68c');
      rect(px, 240, 3, 98, '#252c3b');
    }
    // Six volumetric fluted Doric columns (lit left, mid sandstone, deep shadow right)
    for (let i = 0; i < 6; i++) {
      const cx = 460 + i * 26;
      frame(cx, 240, 12, 98, '#d6c3a5');
      rect(cx + 1, 242, 3, 94, '#fff5d6');
      rect(cx + 7, 242, 2, 94, '#9c8770');
      rect(cx + 9, 242, 2, 94, '#6e5e4e');
      rect(cx - 2, 240, 16, 4, '#ece0cb');
      rect(cx - 2, 244, 16, 2, '#786857');
      rect(cx - 2, 334, 16, 5, '#b8a388');
    }
    // Iconic verdigris-copper Quadriga chariot & 4 horses atop the attic
    rect(504, 192, 46, 7, '#22544d');
    rect(506, 193, 42, 2, '#4ba395');
    for (let i = 0; i < 4; i++) {
      const hx = 504 + i * 12;
      rect(hx, 180, 8, 12, '#3e8e82');
      rect(hx + 5, 180, 3, 12, '#22544d');
      rect(hx + 2, 174, 5, 7, '#3e8e82');
      rect(hx + 1, 173, 3, 2, '#7bc4b8');
      line(hx + 1, 190, hx - 1, 197, ink);
      line(hx + 6, 190, hx + 8, 197, ink);
    }
    // Goddess Victoria with staff & eagle wreath
    rect(524, 164, 6, 28, '#22544d');
    rect(525, 164, 3, 18, '#66b5a8');
    line(529, 172, 539, 157, '#22544d', 2);
    rect(537, 154, 5, 5, '#e8b948');
    sign(527, 202, 'BERLIN', '#2b3344', '#ffe38f', 1);
  }

  function berlinerDom(g) {
    const { rect, frame, block, poly, arch, sign, ink } = g;
    // Volumetric Baroque sandstone base & nave with deep shadowed right flank
    block(644, 224, 152, 120, '#d6c3a5', '#73665a', '#f2e5ce', 14);
    rect(645, 294, 150, 48, '#bfa98d');
    rect(645, 292, 150, 3, '#73665a');
    // Flanking corner towers with extruded flanks & shaded verdigris cupolas
    for (const tx of [648, 766]) {
      block(tx, 192, 28, 148, '#dfd0b8', '#73665a', '#fff5d6', 10);
      rect(tx + 1, 228, 26, 3, '#8f7d6b');
      poly([[tx - 1, 192], [tx + 14, 164], [tx + 29, 192]], '#3e8e82', ink);
      poly([[tx + 2, 192], [tx + 14, 169], [tx + 16, 192]], '#6ec2b4');
      poly([[tx + 18, 192], [tx + 14, 169], [tx + 28, 192]], '#235952');
      rect(tx + 13, 150, 2, 16, '#e8b948');
      arch(tx + 14, 222, 10, 18, '#2b3344', '#f2e5ce');
      rect(tx + 12, 210, 4, 10, '#ffe38f');
    }
    // Grand central drum & volumetric ribbed verdigris-copper dome
    block(688, 184, 66, 42, '#dfd0b8', '#786b5e', '#fff5d6', 8);
    for (let x = 694; x <= 746; x += 10) {
      arch(x, 222, 7, 22, '#2b3344', '#fff5d6');
      rect(x - 1, 208, 3, 10, '#ffe38f');
    }
    for (let dy = -48; dy <= 0; dy++) {
      const span = round(38 * Math.sqrt(Math.max(0, 1 - (dy * dy) / (48 * 48))));
      rect(721 - span, 184 + dy, span * 2, 1, '#3e8e82');
      if (span > 8) rect(721 - span + 3, 184 + dy, round(span * 0.65), 1, '#66baac');
      if (span > 12) rect(721 + round(span * 0.25), 184 + dy, round(span * 0.68), 1, '#235952');
      if (span > 22) rect(721 - round(span * 0.35), 184 + dy, 2, 1, '#1e4a44');
      if (span > 22) rect(721 + round(span * 0.12), 184 + dy, 2, 1, '#1e4a44');
    }
    // Golden lantern cupola & cross
    frame(713, 122, 16, 16, '#e8b948');
    rect(716, 125, 10, 10, '#ffe38f');
    poly([[711, 122], [721, 111], [731, 122]], '#3e8e82', ink);
    rect(720, 98, 2, 14, '#e8b948');
    rect(716, 103, 10, 2, '#e8b948');
    // Central triangular portico with deep shadow recess behind columns
    rect(688, 244, 66, 52, '#594f47');
    poly([[684, 244], [721, 222], [758, 244]], '#ece0cb', ink);
    poly([[694, 241], [721, 228], [748, 241]], '#c7b499');
    for (let i = 0; i < 6; i++) {
      rect(691 + i * 11, 244, 4, 52, '#fff5d6');
      rect(695 + i * 11, 244, 3, 52, '#786b5e');
    }
    for (const ax of [702, 721, 740]) {
      arch(ax, 328, 14, 26, '#2b3344', '#ece0cb');
      rect(ax - 3, 312, 6, 14, '#e0a255');
    }
    sign(721, 294, 'DOM', '#2b3344', '#ffe38f', 1);
  }

  function museumIsland(g) {
    const { rect, block, arch, sign } = g;
    // Bode-Museum curved neoclassical pavilion with deep 3D shadow flank
    block(808, 264, 118, 92, '#dfd0b8', '#786b5e', '#fff5d6', 12);
    rect(809, 308, 116, 3, '#8c7e6e');
    // Corner rotunda drum & ribbed verdigris dome
    block(836, 242, 46, 24, '#e8dcc7', '#827465', '#fff5d6', 6);
    for (let dy = -22; dy <= 0; dy++) {
      const span = round(23 * Math.sqrt(Math.max(0, 1 - (dy * dy) / (22 * 22))));
      rect(859 - span, 242 + dy, span * 2, 1, '#3e8e82');
      if (span > 6) rect(859 - span + 2, 242 + dy, round(span * 0.6), 1, '#6ec2b4');
      if (span > 10) rect(859 + round(span * 0.3), 242 + dy, round(span * 0.6), 1, '#235952');
    }
    rect(858, 211, 2, 10, '#e8b948');
    // Rusticated limestone arches & warm gallery windows
    for (let x = 818; x <= 916; x += 16) {
      arch(x, 304, 10, 22, '#2b3344', '#fff5d6');
      rect(x - 2, 290, 4, 12, '#ffe38f');
      arch(x, 344, 10, 20, '#3a465e', '#d6c3a5');
    }
    rect(804, 348, 128, 12, '#7d7369');
    rect(804, 348, 128, 2, '#ece0cb');
    sign(866, 268, 'MUSEUM', '#2b3344', '#ffe38f', 1);
  }

  function fernsehturmAndAlex(g) {
    const { rect, frame, block, poly, oval, sign, ink } = g;
    // Alexanderplatz modernist skyline towers behind the TV tower
    const towers = [
      [1078, 214, 48, 144, '#5e6b82', '#313b4d'],
      [1132, 190, 56, 168, '#4a576e', '#262f40'],
      [1194, 226, 46, 132, '#69748a', '#353f52'],
      [1242, 204, 38, 154, '#525f78', '#2a3345']
    ];
    for (let i = 0; i < towers.length; i++) {
      const [x, y, w, h, face, side] = towers[i];
      block(x, y, w, h, face, side, '#9ca8bd', 9);
      for (let wy = y + 8; wy < y + h - 14; wy += 10) {
        for (let wx = x + 5; wx < x + w - 6; wx += 8) {
          const lit = hash(wx, wy) > 0.36;
          rect(wx, wy, 5, 6, lit ? (hash(wy, wx) > 0.5 ? '#ffe38f' : '#f2b166') : '#252d3d');
        }
      }
    }
    // Fernsehturm (Berlin TV Tower) at x=1018 with cylindrical metallic shading bands
    poly([[1011, 164], [1025, 164], [1034, 356], [1002, 356]], '#b0b5bf', ink);
    poly([[1011, 164], [1015, 164], [1012, 356], [1003, 356]], '#f5efe6');
    poly([[1015, 164], [1019, 164], [1019, 356], [1012, 356]], '#d9d2c7');
    poly([[1019, 164], [1022, 164], [1027, 356], [1019, 356]], '#8790a1');
    poly([[1022, 164], [1025, 164], [1033, 356], [1027, 356]], '#4a5366');
    // Subtle collar ring beneath sphere
    rect(1009, 170, 18, 4, '#4a5366');
    rect(1010, 171, 10, 2, '#d9d2c7');
    // Red-and-white striped antenna spire
    for (let y = 18; y < 126; y += 12) {
      const w = y < 60 ? 2 : 4;
      rect(1018 - (w >> 1), y, w, 12, ((y / 12) | 0) % 2 ? '#c43b34' : '#f2ece1');
    }
    // Iconic faceted steel sphere (radius 22) with metallic shading & geodesic facets
    oval(1018, 148, 23, 23, ink);
    oval(1018, 148, 22, 22, '#6d798f');
    oval(1015, 146, 19, 19, '#9ba6ba');
    oval(1013, 143, 14, 14, '#cfd7e6');
    oval(1011, 140, 8, 8, '#f5f7fc');
    // Geodesic metallic facet rings across upper & lower sphere
    for (let x = 1002; x <= 1034; x += 6) {
      rect(x, 134, 3, 2, '#828fa6');
      rect(x + 2, 144, 3, 2, '#828fa6');
      rect(x, 161, 3, 2, '#4a556b');
    }
    // Observation deck band of warm glowing windows
    rect(997, 151, 42, 7, '#1c202c');
    for (let wx = 1000; wx < 1037; wx += 4) rect(wx, 152, 2, 5, '#ffe38f');
    // Famous golden sunset cross glint on the sphere
    rect(1011, 134, 2, 18, '#fff7d6');
    rect(1004, 141, 16, 2, '#fff7d6');
    // Weltzeituhr (Alexanderplatz World Clock) on the far right square
    const wx = 1196;
    frame(wx - 7, 322, 15, 34, '#8c8984');
    frame(wx - 17, 294, 35, 30, '#3e8e82');
    rect(wx - 15, 296, 31, 6, '#e8b948');
    rect(wx - 15, 304, 31, 14, '#2b3344');
    for (let x = wx - 13; x <= wx + 13; x += 5) {
      rect(x, 306, 3, 4, '#ffe38f');
      rect(x, 312, 3, 4, '#f2a463');
    }
    oval(wx, 280, 12, 5, '#d6c3a5');
    oval(wx, 280, 9, 3, '#2d4a7a');
    oval(wx, 276, 5, 11, '#e8b948');
    oval(wx, 276, 3, 8, '#385789');
    rect(wx - 1, 260, 2, 34, '#fff5d6');
    sign(1160, 336, 'ALEX', '#2b3344', '#ffe38f', 1);
  }

  function stadtbahnViaduct(g) {
    const { rect, frame, arch, line, sign, ink } = g;
    // Elevated red-brick Berlin S-Bahn Stadtbahn viaduct along x=0..768
    rect(0, 326, 768, 44, '#b55d47');
    rect(0, 326, 768, 4, '#d6c3a5');
    rect(0, 330, 768, 2, '#7d3a2c');
    // Brick masonry texture
    for (let y = 334; y < 368; y += 6) {
      for (let x = (y % 12 === 0 ? 0 : 8); x < 768; x += 16) {
        rect(x, y, 14, 4, (x + y) % 32 === 0 ? '#9c4a38' : '#c26952');
      }
    }
    // Rhythmic stone-trimmed arches
    for (let x = 22; x < 756; x += 48) {
      arch(x, 370, 34, 30, '#222b3d', '#d6c3a5');
      rect(x - 2, 338, 5, 3, '#ece0cb');
    }
    // Overhead iron railing & catenary poles
    rect(0, 320, 768, 2, ink);
    for (let x = 12; x < 768; x += 48) {
      rect(x, 304, 2, 22, '#2b3344');
      rect(x - 4, 304, 10, 2, '#2b3344');
    }
    line(0, 306, 768, 306, '#2b3344');
    // Dedicated brick parapet plaque cleanly framing S-BAHN above the arches
    frame(356, 316, 54, 17, '#8f3f30');
    rect(357, 317, 52, 2, '#d6c3a5');
    sign(383, 319, 'S-BAHN', '#2d7a4d', '#fff5d6', 1);
  }

  function oberbaumBridge(g) {
    const { rect, block, poly, arch, sign, ink } = g;
    // Iconic red-brick double-deck Gothic bridge crossing the eastern Spree (x=768..1280)
    rect(768, 384, 512, 38, '#a64d3b');
    rect(768, 382, 512, 3, '#d6c3a5');
    for (let x = 796; x < 1265; x += 56) {
      arch(x, 424, 40, 34, '#243a5e', '#d6c3a5');
    }
    rect(768, 348, 512, 34, '#b55d47');
    rect(768, 346, 512, 3, '#ece0cb');
    for (let x = 790; x < 1265; x += 28) {
      arch(x, 382, 16, 22, '#2b3344', '#d6c3a5');
    }
    // Twin Gothic brick towers with stepped gables & pointed verdigris spires
    for (const tx of [912, 1038]) {
      block(tx, 294, 36, 130, '#b55d47', '#733126', '#d6826b', 8);
      for (let i = 0; i < 3; i++) {
        rect(tx + 4 + i * 4, 286 - i * 4, 28 - i * 8, 8, '#b55d47');
      }
      poly([[tx + 6, 278], [tx + 18, 240], [tx + 30, 278]], '#3e8e82', ink);
      poly([[tx + 9, 278], [tx + 18, 244], [tx + 21, 278]], '#6ec2b4');
      rect(tx + 17, 230, 2, 12, '#e8b948');
      arch(tx + 18, 336, 12, 26, '#2b3344', '#ece0cb');
      rect(tx + 15, 320, 6, 12, '#ffe38f');
      arch(tx + 18, 408, 16, 30, '#1c202c', '#d6c3a5');
    }
    sign(992, 352, 'U-BAHN', '#25528a', '#ffe38f', 1);
  }

  function lindenCafeCorner(g) {
    const { rect, frame, block, arch, awning, sign, shadow } = g;
    // Historic Unter den Linden corner cafe building on the far-left edge
    shadow(88, 536, 102, 14);
    block(-10, 412, 182, 122, '#dfd0b8', '#73685f', '#f2e6cf', 16);
    rect(0, 410, 174, 5, '#3e8e82');
    for (const x of [24, 72, 120]) {
      frame(x, 424, 26, 30, '#2b3344');
      rect(x + 2, 426, 22, 26, '#f2b866');
      rect(x + 12, 426, 2, 26, '#2b3344');
      rect(x + 2, 438, 22, 2, '#2b3344');
    }
    for (const x of [36, 92, 146]) {
      arch(x, 532, 38, 52, '#2b3344', '#f2e6cf');
      rect(x - 12, 496, 24, 32, '#ffd885');
      rect(x - 1, 496, 2, 32, '#2b3344');
    }
    awning(2, 468, 172, 14, '#b55d47');
    sign(44, 454, 'CAFE', '#2b3344', '#ffe38f', 1);
    sign(120, 454, 'LINDEN', '#3e8e82', '#fff5d6', 1);
  }

  function eastSideGalleryWall(g) {
    const { rect, frame, poly, oval, line, sign, ink } = g;
    // East Side Gallery concrete Berlin Wall along x=872..1274, y=458..514
    frame(872, 458, 402, 54, '#e6dfd3');
    frame(870, 454, 406, 6, '#b5afa6');
    rect(872, 455, 402, 2, '#f2ede4');

    // 6 vivid 16-bit Berlin street-art mural panels (64px each)
    const p0 = 876;
    // Panel 1: Iconic Trabi car breaking through the Berlin Wall ("Test the Best")
    rect(p0, 462, 64, 46, '#d9d3c7');
    line(p0 + 4, 468, p0 + 18, 480, '#5c6069', 2);
    line(p0 + 58, 466, p0 + 46, 480, '#5c6069', 2);
    line(p0 + 6, 502, p0 + 18, 492, '#5c6069', 2);
    line(p0 + 56, 502, p0 + 46, 492, '#5c6069', 2);
    frame(p0 + 16, 474, 32, 24, '#6eb5c9');
    rect(p0 + 20, 476, 24, 8, '#2b3344');
    rect(p0 + 22, 477, 10, 6, '#9ed9e8');
    oval(p0 + 21, 490, 3, 3, '#ffe38f');
    oval(p0 + 43, 490, 3, 3, '#ffe38f');
    rect(p0 + 27, 488, 10, 4, '#2b3344');
    rect(p0 + 16, 498, 7, 5, ink);
    rect(p0 + 41, 498, 7, 5, ink);

    // Panel 2: Neon Pop-Art Dual Profiles (magenta, cyan & gold)
    const p1 = p0 + 66;
    rect(p1, 462, 64, 46, '#232c45');
    rect(p1 - 2, 460, 2, 50, '#8c867d');
    oval(p1 + 20, 482, 12, 14, '#e04f7b');
    rect(p1 + 10, 492, 18, 14, '#e04f7b');
    rect(p1 + 24, 479, 4, 3, '#ffe38f');
    oval(p1 + 44, 482, 12, 14, '#45b8a8');
    rect(p1 + 36, 492, 18, 14, '#45b8a8');
    rect(p1 + 36, 479, 4, 3, '#ffe38f');
    rect(p1 + 29, 470, 6, 6, '#ffe38f');

    // Panel 3: Peace Dove & Rainbow Freedom Wave
    const p2 = p0 + 132;
    rect(p2, 462, 64, 46, '#284573');
    rect(p2 - 2, 460, 2, 50, '#8c867d');
    const rCols = ['#c43b34', '#e88a3c', '#f2c85b', '#4ba366', '#4a90c2'];
    for (let c = 0; c < 5; c++) {
      rect(p2 + 2, 488 + c * 4, 60, 4, rCols[c]);
    }
    // White pixel dove in flight
    poly([[p2 + 16, 474], [p2 + 34, 478], [p2 + 24, 485]], '#fff5d6');
    poly([[p2 + 34, 478], [p2 + 50, 468], [p2 + 44, 482]], '#fff5d6');
    rect(p2 + 28, 476, 12, 6, '#ffffff');
    rect(p2 + 40, 475, 4, 2, '#f2c85b');

    // Panel 4: Bauhaus Modernist Composition
    const p3 = p0 + 198;
    rect(p3, 462, 64, 46, '#f2eadc');
    rect(p3 - 2, 460, 2, 50, '#8c867d');
    rect(p3 + 4, 465, 22, 20, '#c43b34');
    rect(p3 + 30, 465, 30, 12, '#e8b948');
    rect(p3 + 30, 481, 14, 23, '#2d4a7a');
    rect(p3 + 48, 481, 12, 23, '#1c202c');
    oval(p3 + 15, 495, 9, 9, '#3e8e82');
    rect(p3 + 26, 462, 3, 46, ink);
    rect(p3, 478, 64, 3, ink);

    // Panel 5: Berlin Bear Street Graffiti over Sunburst
    const p4 = p0 + 264;
    rect(p4, 462, 64, 46, '#d96248');
    rect(p4 - 2, 460, 2, 50, '#8c867d');
    oval(p4 + 32, 486, 20, 18, '#f2c85b');
    oval(p4 + 32, 486, 13, 12, '#ffe9a8');
    // Bear silhouette
    rect(p4 + 26, 474, 12, 10, '#1c202c');
    rect(p4 + 24, 472, 4, 4, '#1c202c');
    rect(p4 + 36, 472, 4, 4, '#1c202c');
    rect(p4 + 23, 484, 18, 18, '#1c202c');
    rect(p4 + 28, 477, 2, 2, '#ffe38f');
    rect(p4 + 34, 477, 2, 2, '#ffe38f');
    rect(p4 + 27, 469, 10, 3, '#c43b34');

    // Panel 6: Brandenburg Gate Neon Pop Sunset
    const p5 = p0 + 330;
    rect(p5, 462, 66, 46, '#35426b');
    rect(p5 - 2, 460, 2, 50, '#8c867d');
    rect(p5 + 2, 465, 62, 10, '#c44b6c');
    rect(p5 + 2, 475, 62, 10, '#e88a48');
    rect(p5 + 2, 485, 62, 10, '#f2c85b');
    // Mini Gate silhouette
    rect(p5 + 14, 480, 38, 6, '#1c202c');
    rect(p5 + 22, 474, 22, 6, '#1c202c');
    for (let i = 0; i < 5; i++) rect(p5 + 16 + i * 8, 486, 4, 20, '#1c202c');
    rect(p5 + 28, 468, 10, 6, '#3e8e82');

    sign(1072, 444, 'EAST SIDE GALLERY', '#1c202c', '#ffe38f', 1);
  }

  function promenadeDetails(g) {
    const { rect, frame, sign, cluster, p, ink } = g;
    // Spree waterfront iron balustrade along y=496..514 (with opening for Pier x=582..678)
    const spans = [[182, 578], [682, 868]];
    for (let s = 0; s < spans.length; s++) {
      const [left, right] = spans[s];
      rect(left, 496, right - left, 3, ink);
      rect(left, 496, right - left, 1, '#d6c3a5');
      for (let x = left; x < right; x += 24) {
        frame(x, 494, 6, 20, '#4f5d78');
        rect(x + 1, 495, 4, 2, '#ffe38f');
        for (let b = x + 8; b < Math.min(right, x + 24); b += 5) {
          rect(b, 499, 1, 13, '#2b3344');
        }
      }
    }
    sign(630, 444, 'SPREE', '#2b3344', '#ffe38f', 1);
    eastSideGalleryWall(g);
    // Foreground flowerbeds framing the bottom promenade edge
    for (const fx of [16, 304, 542, 728, 1068, 1264]) {
      for (let j = -2; j <= 2; j++) {
        cluster(fx + j * 10, 714 + (j & 1) * 2, 9, p.leaves, fx + j);
        cluster(fx + j * 8, 715, 5, p.flowers, fx + j + 3);
      }
    }
  }

  PC.SceneComposer.defineBackdrop('berlin', (composer, cfg) => {
    const draw = ctx => PC.StreetKit.painter(ctx, cfg.palette);
    composer.pass(1, 'twilight sky, Spree river, granite quay, promenade and pier', ctx => {
      const g = draw(ctx);
      sky(g);
      spreeRiver(g);
      promenadeAndPier(g);
    });
    composer.pass(2, 'volumetric Berlin monuments, Stadtbahn viaduct and Oberbaum Bridge', ctx => {
      const g = draw(ctx);
      siegessaule(g);
      reichstag(g);
      brandenburgGate(g);
      berlinerDom(g);
      museumIsland(g);
      fernsehturmAndAlex(g);
      stadtbahnViaduct(g);
      oberbaumBridge(g);
      lindenCafeCorner(g);
    });
    composer.pass(3, 'Spree balustrade, East Side Gallery murals and foreground foliage', ctx => {
      promenadeDetails(draw(ctx));
    });
  });
})(window);
