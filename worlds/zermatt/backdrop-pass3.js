/* ==========================================================================
   World Pack: Zermatt, Switzerland — backdrop-pass3.js
   - Registers SceneComposer.defineBackdrop('zermatt', ...) across 3 passes
   - Grand Hotel Mont Cervin, St. Mauritius Church w/ rose window,
     Hinterdorf heritage chalets & boutique shopfronts (CHOCOLAT/WATCHES/SKI RENT)
   - Gornergrat Bahnhof w/ SBB Mondaine railway clock & iron canopy
   - 3 distinct walkable district pavings + stone terrace steps +
     dedicated foreground e-BUS cobble street with zebra crosswalks
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const hash = PC.MathUtils.hash2D;
  const round = Math.round;

  function drawChalet(g, x, y, w, h, woodCol, woodDark, snowH, litRows, flagRight) {
    const { rect, frame, poly, ink } = g;
    const baseH = Math.max(10, round(h * 0.24));
    frame(x, y + h - baseH, w, baseH, '#6b7285', ink);
    for (let sx = x + 4; sx < x + w - 4; sx += 10) {
      rect(sx, y + h - baseH + 2, 8, 3, '#8890a6');
    }

    frame(x, y, w, h - baseH + 1, woodCol, ink);
    rect(x + w - 6, y + 1, 5, h - baseH - 1, woodDark);
    for (let ly = y + 5; ly < y + h - baseH; ly += 5) {
      rect(x + 2, ly, w - 4, 1, woodDark);
    }

    const cols = Math.max(2, Math.floor((w - 14) / 20));
    const stepX = Math.floor((w - 12) / cols);
    for (let r = 0; r < litRows; r++) {
      const wy = y + 7 + r * 19;
      if (wy + 12 >= y + h - baseH) break;
      for (let c = 0; c < cols; c++) {
        const wx = x + 8 + c * stepX;
        const lit = hash(x + c * 11, y + r * 7) > 0.14;
        frame(wx, wy, 11, 11, ink);
        rect(wx + 1, wy + 1, 9, 9, lit ? '#ffd87a' : '#26304a');
        if (lit) {
          rect(wx + 2, wy + 2, 7, 3, '#fff2c2');
          rect(wx + 5, wy + 1, 1, 9, woodDark);
          rect(wx + 1, wy + 5, 9, 1, woodDark);
        }
        rect(wx - 2, wy + 1, 2, 9, (c + r) % 2 ? '#8f2626' : '#2b5442');
        rect(wx + 11, wy + 1, 2, 9, (c + r) % 2 ? '#8f2626' : '#2b5442');
      }
      rect(x + 4, wy + 11, w - 8, 3, '#3d281f');
      rect(x + 4, wy + 10, w - 8, 2, '#dce8f5');
      for (let bx = x + 6; bx < x + w - 6; bx += 6) {
        rect(bx, wy + 8, 2, 4, '#593b2d');
      }
    }

    const roofPeak = y - Math.max(15, round(w * 0.24));
    const over = 8;
    poly([
      [x - over, y + 3],
      [x + (w >> 1), roofPeak],
      [x + w + over, y + 3]
    ], '#4a3228', ink);
    poly([
      [x - over - 1, y + 1],
      [x + (w >> 1), roofPeak - snowH],
      [x + w + over + 1, y + 1],
      [x + w + over - 2, y + 5],
      [x + (w >> 1), roofPeak + 4],
      [x - over + 2, y + 5]
    ], '#e6eff8', '#8aa0bd');
    g.line(x + (w >> 1), roofPeak - snowH, x + w + over, y + 1, '#fff5eb', 2);

    for (let ix = x - 4; ix < x + w + 4; ix += 9) {
      if (hash(ix, y) > 0.45) {
        rect(ix, y + 5, 2, 3 + (ix % 3), '#cbe6f7');
      }
    }

    const chX = x + (w > 60 ? 12 : 6);
    frame(chX, roofPeak - 8, 9, 13, '#5d6375', ink);
    rect(chX - 1, roofPeak - 10, 11, 3, '#f0f5fa');

    if (flagRight) {
      const fx = x + w - 12;
      const fy = y + 4;
      rect(fx, fy, 10, 10, '#c9342b');
      rect(fx + 4, fy + 2, 2, 6, '#ffffff');
      rect(fx + 2, fy + 4, 6, 2, '#ffffff');
    }
  }

  function drawGrandHotelMontCervin(g) {
    const { rect, frame, poly, oval, sign, ink } = g;
    const x = 2;
    const y = 362;
    const w = 132;
    const h = 88;

    // Warm cream Grand Hotel stucco facade with stone quoins
    frame(x, y, w, h, '#e8dcc8', ink);
    rect(x + w - 8, y + 1, 7, h - 2, '#c7b8a0');
    for (let qy = y + 4; qy < y + h - 4; qy += 10) {
      rect(x + 1, qy, 4, 6, '#cfc3ae');
      rect(x + w - 6, qy, 5, 6, '#b5a68e');
    }
    // Horizontal belt courses
    rect(x, y + 26, w, 3, '#b8a890');
    rect(x, y + 54, w, 3, '#b8a890');
    // Ground floor arched red entry canopy
    rect(x + 48, y + 62, 36, 26, '#4a3026');
    rect(x + 54, y + 68, 24, 20, '#ffd87a');
    frame(x + 44, y + 60, 44, 7, '#8f2226', ink);
    rect(x + 46, y + 58, 40, 3, '#eef5fc');

    // Two rows of arched glowing golden hotel windows + wrought-iron balconies
    const rows = [y + 6, y + 34];
    for (let r = 0; r < rows.length; r++) {
      const wy = rows[r];
      for (let c = 0; c < 6; c++) {
        const wx = x + 10 + c * 19;
        const lit = hash(wx, wy) > 0.12;
        frame(wx, wy, 12, 16, ink);
        rect(wx + 1, wy + 1, 10, 14, lit ? '#ffd87a' : '#26304a');
        if (lit) {
          rect(wx + 2, wy + 2, 8, 5, '#fff5d6');
          rect(wx + 5, wy + 1, 2, 14, '#594236');
        }
        // Dark wrought-iron balcony railing & snow dust
        rect(wx - 2, wy + 14, 16, 4, '#242c3e');
        rect(wx - 1, wy + 13, 14, 1, '#dce8f5');
      }
    }

    // Steep dark slate mansard roof laden with snow & 4 glowing dormer windows
    poly([[x - 4, y + 2], [x + 12, y - 24], [x + w - 12, y - 24], [x + w + 4, y + 2]], '#353e59', ink);
    poly([[x - 5, y], [x + 11, y - 26], [x + w - 11, y - 26], [x + w + 5, y], [x + w + 2, y + 3], [x - 2, y + 3]], '#e6eff8', '#8ca2bf');
    poly([[x + 10, y - 22], [x + 18, y - 4], [x + w - 18, y - 4], [x + w - 10, y - 22]], '#3c4766');
    for (let d = 0; d < 4; d++) {
      const dx = x + 18 + d * 27;
      frame(dx, y - 19, 13, 14, '#d9cdb8', ink);
      rect(dx + 2, y - 16, 9, 9, '#ffd87a');
      poly([[dx - 2, y - 19], [dx + 6, y - 25], [dx + 15, y - 19]], '#eef5fc', ink);
    }
    // Central gilded gable clock & rooftop Swiss/Valais flags
    frame(x + 54, y - 34, 24, 16, '#ede3d2', ink);
    oval(x + 66, y - 26, 6, 6, ink);
    oval(x + 66, y - 26, 5, 5, '#fff5d6');
    rect(x + 65, y - 30, 2, 4, ink);
    rect(x + 66, y - 27, 4, 2, ink);

    // Chimneys for live smoke
    frame(x + 20, y - 36, 9, 14, '#5d6375', ink);
    rect(x + 19, y - 38, 11, 3, '#f0f5fa');
    frame(x + w - 28, y - 36, 9, 14, '#5d6375', ink);
    rect(x + w - 29, y - 38, 11, 3, '#f0f5fa');

    // Twin flags flanking the roof crest
    rect(x + 10, y - 38, 2, 14, ink);
    rect(x + 12, y - 37, 9, 7, '#c9342b');
    rect(x + 15, y - 36, 2, 5, '#ffffff');
    rect(x + 14, y - 34, 4, 1, '#ffffff');

    rect(x + w - 12, y - 38, 2, 14, ink);
    rect(x + w - 21, y - 37, 9, 7, '#c9342b');
    rect(x + w - 21, y - 37, 4, 7, '#ffffff');

    sign(x + 66, y + 54, 'GRAND HOTEL', '#8f2226', '#fff5e0', 1);
  }

  function drawStMauritiusChurch(g) {
    const { rect, frame, poly, oval, ink } = g;
    const cx = 198;
    frame(cx - 18, 392, 36, 114, '#d9dce3', ink);
    rect(cx + 8, 394, 9, 110, '#9ea6b8');
    // Glowing arched belfry louvers
    frame(cx - 9, 404, 18, 22, '#232b42');
    rect(cx - 7, 406, 14, 18, '#ffd87a');
    for (let ly = 410; ly < 422; ly += 4) rect(cx - 7, ly, 14, 1, '#4a3832');
    // Alpine clockface
    oval(cx, 444, 8, 8, ink);
    oval(cx, 444, 7, 7, '#fff2c2');
    rect(cx - 1, 439, 2, 6, ink);
    rect(cx, 443, 5, 2, ink);
    // Warm stained-glass rose window below clockface
    oval(cx, 466, 7, 7, ink);
    oval(cx, 466, 6, 6, '#3a6296');
    oval(cx, 466, 4, 4, '#f09e54');
    oval(cx, 466, 2, 2, '#fff5d6');
    // Steep snow-dusted Gothic slate spire & gilded cross
    poly([[cx - 21, 394], [cx, 310], [cx + 21, 394]], '#343e59', ink);
    poly([[cx + 1, 392], [cx, 314], [cx + 18, 392]], '#4d5b7d');
    g.line(cx, 312, cx + 19, 392, '#e6eff8', 2);
    rect(cx - 1, 298, 2, 13, '#ffd87a');
    rect(cx - 4, 302, 8, 2, '#ffd87a');
  }

  function drawBoutiqueShopRow(g) {
    const { rect, frame, poly, sign, ink } = g;
    const shops = [
      { x: 0, w: 72, wall: '#784e3c', awnA: '#8f2226', awnB: '#f2eadc', label: 'CHOCOLAT', lcol: '#6e3422' },
      { x: 72, w: 72, wall: '#e2d7c5', awnA: '#243a63', awnB: '#f2eadc', label: 'WATCHES', lcol: '#243a63' },
      { x: 144, w: 74, wall: '#664638', awnA: '#2b5442', awnB: '#f2eadc', label: 'SKI RENT', lcol: '#2b5442' }
    ];
    for (let i = 0; i < shops.length; i++) {
      const s = shops[i];
      const y = 452;
      const h = 84;
      // Timber/stucco shop body grounded cleanly to chalet_lane edge
      frame(s.x, y, s.w, h, s.wall, ink);
      // Glowing upper residential chalet window
      frame(s.x + 12, y + 8, 18, 14, ink);
      rect(s.x + 14, y + 10, 14, 10, '#ffd87a');
      frame(s.x + 42, y + 8, 18, 14, ink);
      rect(s.x + 44, y + 10, 14, 10, '#ffcf70');
      // Snow-dusted shop cornice
      rect(s.x - 1, y - 3, s.w + 2, 6, '#e6eff8');
      rect(s.x, y + 2, s.w, 2, '#9eb4d1');
      // Glowing street-level boutique display window
      frame(s.x + 7, y + 44, s.w - 14, 28, ink);
      rect(s.x + 9, y + 46, s.w - 18, 24, '#ffd87a');
      rect(s.x + 9, y + 46, s.w - 18, 6, '#fff5d6');
      rect(s.x + (s.w >> 1) - 1, y + 46, 2, 24, '#4a3026');
      // Striped alpine awning
      for (let ax = s.x + 3; ax < s.x + s.w - 5; ax += 8) {
        rect(ax, y + 36, 4, 10, s.awnA);
        rect(ax + 4, y + 36, 4, 10, s.awnB);
      }
      rect(s.x + 2, y + 34, s.w - 4, 3, '#eef5fc');
      // Crisp shop sign board
      sign(s.x + (s.w >> 1), y + 28, s.label, s.lcol, '#fff5e0', 1);
    }
    // Small gabled snow awning accent over right ski shop corner
    poly([[144, 452], [181, 440], [218, 452]], '#eaf2fa', ink);
  }

  function drawVillageAndStation(g) {
    const { rect, frame, poly, oval, line, sign, ink } = g;

    // 1. Grand Hotel Mont Cervin dominating the upper-left alpine skyline
    drawGrandHotelMontCervin(g);

    // 2. Heritage Valais chalets tucked around St. Mauritius Church
    drawChalet(g, 134, 404, 46, 60, '#7d5542', '#4f3327', 5, 2, false);
    drawStMauritiusChurch(g);
    drawChalet(g, 224, 396, 84, 72, '#694534', '#40281f', 6, 2, true);
    drawChalet(g, 310, 412, 62, 56, '#7a523c', '#4a3024', 5, 1, false);

    // 3. Foreground boutique shopfront row along Hinterdorf (CHOCOLAT / WATCHES / SKI RENT)
    drawBoutiqueShopRow(g);

    // 4. Upgraded Gornergrat Bahnhof Timber Railway Station (x=220..448, y=446..508)
    frame(224, 460, 214, 48, '#6b4534', ink);
    rect(226, 486, 210, 20, '#5a6275');
    // Broad glowing Swiss railway waiting-room arched windows
    for (let wx = 236; wx <= 406; wx += 32) {
      frame(wx, 468, 22, 22, ink);
      rect(wx + 2, 470, 18, 18, '#ffd87a');
      rect(wx + 2, 470, 18, 5, '#fff5d6');
      rect(wx + 10, 470, 2, 18, '#4a3026');
    }
    // Vaulted iron-and-glass station canopy overhang
    rect(222, 486, 218, 4, '#242c3e');
    rect(224, 484, 214, 2, '#9eb4d1');
    // Deep snow-laden Swiss station roof
    poly([[212, 464], [238, 444], [428, 444], [452, 464]], '#3f2a22', ink);
    poly([[210, 462], [236, 438], [430, 438], [454, 462], [450, 466], [214, 466]], '#eaf2fa', '#8ca2bf');
    // Iconic circular Swiss Railway Clock (SBB Mondaine style!)
    oval(332, 456, 8, 8, ink);
    oval(332, 456, 7, 7, '#ffffff');
    rect(331, 451, 2, 6, ink);
    rect(332, 455, 5, 2, ink);
    rect(335, 452, 2, 2, '#c9342b'); // iconic red Mondaine lollipop second hand!
    sign(332, 440, 'GORNERGRAT', '#8f2226', '#fff5e0', 1);
    sign(392, 478, 'BAHNHOF', '#1f4978', '#ffffff', 1);

    // Subtle overhead warm festive wire cables between hotel, church & station
    line(134, 444, 180, 454, '#362d38', 1);
    line(216, 454, 232, 458, '#362d38', 1);
    line(438, 466, 470, 540, '#362d38', 1);
  }

  function drawStoneSteps(g, x, yTop, w, steps) {
    const { rect, frame, ink } = g;
    for (let i = 0; i < steps; i++) {
      const sy = yTop + i * 6;
      frame(x, sy, w, 6, i % 2 === 0 ? '#8c94aa' : '#7b8399', ink);
      rect(x + 2, sy + 1, w - 4, 2, '#dce8f5'); // crisp snow-dusted tread
    }
    // Low stone cheek walls flanking the steps
    rect(x - 3, yTop, 3, steps * 6, '#4c5366');
    rect(x + w, yTop, 3, steps * 6, '#4c5366');
  }

  function drawWalkableVillage(g) {
    const { ctx, rect, frame, poly, line, oval, ink } = g;

    // 1. Stone retaining wall supporting upper gorge-side village plateau (x=0..876)
    poly([
      [0, 502], [462, 502], [462, 550], [708, 550], [708, 560], [876, 560],
      [876, 720], [0, 720]
    ], '#565d73', ink);

    // 2. District A: station_terrace & chalet_lane warm alpine granite cobbles
    const cobbleAreas = [
      [216, 504, 246, 54],
      [0, 536, 376, 138],
      [368, 550, 336, 124]
    ];
    for (let f = 0; f < cobbleAreas.length; f++) {
      const [rx, ry, rw, rh] = cobbleAreas[f];
      const warmPlaza = f === 1;
      rect(rx, ry, rw, rh, warmPlaza ? '#757482' : '#6a7288');
      for (let y = ry; y < ry + rh; y += 11) {
        const off = ((y / 11) | 0) % 2 ? 12 : 0;
        for (let x = rx - off; x < rx + rw; x += 24) {
          const sx = Math.max(rx, x);
          const sw = Math.min(rx + rw - sx, 22);
          if (sw <= 1) continue;
          const k = hash(x, y);
          if (warmPlaza) {
            rect(sx, y, sw, 9, k > 0.65 ? '#91878e' : (k > 0.25 ? '#7e7680' : '#6b6570'));
            rect(sx, y, sw, 2, k > 0.62 ? '#dce8f5' : '#a89fa4');
          } else {
            rect(sx, y, sw, 9, k > 0.65 ? '#858fa6' : (k > 0.25 ? '#727b91' : '#5e667d'));
            rect(sx, y, sw, 2, k > 0.54 ? '#dce8f5' : '#9aa5bc');
          }
        }
      }
    }

    // Decorative radial alpine compass/star brick inlay beneath the plaza Christmas Tree (278, 594)
    oval(278, 602, 54, 22, '#4a3d42');
    oval(278, 602, 50, 19, '#9e928e');
    oval(278, 602, 34, 13, '#6b5e63');
    oval(278, 602, 22, 8, '#c9b49a');

    // Warm Apres-Ski flagstone promenade band through village_square (y=612..648)
    poly([[368, 612], [698, 612], [698, 648], [368, 648]], '#857d84');
    for (let x = 374; x < 694; x += 26) {
      rect(x, 615, 24, 30, ((x / 26) | 0) % 2 === 0 ? '#968b8f' : '#8a8086');
      rect(x, 615, 24, 2, '#bdb0b2');
    }

    // Cozy weathered timber patio deck framing the fire pit & apres-ski tables (x=378..500, y=566..646)
    frame(378, 574, 118, 72, '#694736', '#3d281f');
    for (let py = 577; py < 644; py += 7) {
      rect(380, py, 114, 5, ((py / 7) | 0) % 2 === 0 ? '#7d5642' : '#704c39');
      rect(380, py, 114, 1, '#9c725a');
    }

    // District B: viaduct_overlook weathered larch timber boardwalk deck (x=698..870, y=560..672)
    frame(698, 560, 174, 112, '#634334', ink);
    for (let py = 562; py < 670; py += 8) {
      rect(700, py, 170, 6, ((py / 8) | 0) % 2 === 0 ? '#7d5742' : '#6e4b38');
      rect(700, py, 170, 1, '#a3785f');
      // Subtle iron plank nails
      rect(712, py + 2, 2, 2, '#3d281f');
      rect(794, py + 2, 2, 2, '#3d281f');
      rect(856, py + 2, 2, 2, '#3d281f');
    }

    // Stone staircases linking upper Gornergrat station_terrace down into the village
    drawStoneSteps(g, 244, 536, 26, 4);
    drawStoneSteps(g, 392, 534, 26, 4);

    // 3. Dedicated Foreground e-BUS Cobble Street (x=0..872, y=674..716)
    // Raised snow-trimmed granite sidewalk curb along y=670..676
    rect(0, 670, 872, 6, '#969fb5');
    rect(0, 670, 872, 2, '#e6eff8');
    rect(0, 675, 872, 2, '#2d354a');
    // Cleared darker alpine slate roadway for Zermatt e-BUS & horse-drawn sleigh!
    rect(0, 677, 872, 35, '#3e465c');
    for (let sx = 0; sx < 872; sx += 32) {
      rect(sx, 677, 30, 35, ((sx / 32) | 0) % 2 === 0 ? '#434b63' : '#3a4257');
    }
    // Dashed warm-yellow center lane markings
    for (let sx = 12; sx < 864; sx += 44) {
      rect(sx, 694, 22, 3, '#e8c45f');
    }
    // Twin crisp white zebra crosswalks connecting village plaza & curb
    const walks = [196, 572];
    for (let w = 0; w < walks.length; w++) {
      const wx = walks[w];
      for (let sy = 679; sy <= 708; sy += 6) {
        rect(wx, sy, 28, 3, '#dce4f0');
      }
    }
    // Snowy banked bottom curb framing the street
    for (let x = 0; x < 876; x += 8) {
      const bump = round(hash(x, 712) * 3);
      rect(x, 712 - bump, 10, 8 + bump, '#d8e6f4');
      rect(x, 712 - bump, 10, 2, '#f5f9fd');
    }

    // Banked winter snowdrifts along upper village curbs
    const drifts = [
      [0, 534, 220, 9], [462, 548, 246, 8], [708, 558, 168, 8]
    ];
    for (let i = 0; i < drifts.length; i++) {
      const [dx, dy, dw, dh] = drifts[i];
      for (let x = dx; x < dx + dw; x += 8) {
        const bump = round(hash(x, dy) * 4);
        rect(x, dy - bump, 10, dh + bump, '#d8e6f4');
        rect(x, dy - bump, 10, 2, '#f5f9fd');
      }
    }

    // 4. Warm golden stepped-oval lantern & holiday light pools on plaza & boardwalk
    const pools = [
      [112, 616, 48], [278, 604, 58], [406, 624, 44],
      [548, 608, 48], [648, 600, 42], [186, 660, 32],
      [476, 660, 34], [708, 598, 34], [842, 656, 32]
    ];
    ctx.fillStyle = '#ffcf70';
    for (let i = 0; i < pools.length; i++) {
      const [px, py, r] = pools[i];
      ctx.globalAlpha = 0.11;
      g.oval(px, py, r, 13, '#ffcf70');
      ctx.globalAlpha = 0.17;
      g.oval(px, py, r >> 1, 7, '#ffe399');
    }
    ctx.globalAlpha = 1;

    // 5. Timber Swiss mountain balustrade guarding the sheer Gorner Gorge edge
    const drawRail = (x1, y1, x2, y2) => {
      line(x1, y1, x2, y2, ink, 4);
      line(x1, y1 - 1, x2, y2 - 1, '#7a523c', 2);
      line(x1, y1 - 2, x2, y2 - 2, '#eef5fc', 1);
      line(x1, y1 + 8, x2, y2 + 8, '#4a3026', 2);
      const steps = Math.max(2, Math.floor(Math.hypot(x2 - x1, y2 - y1) / 26));
      for (let i = 0; i <= steps; i++) {
        const px = round(x1 + ((x2 - x1) * i) / steps);
        const py = round(y1 + ((y2 - y1) * i) / steps);
        frame(px - 3, py - 3, 6, 18, '#593b2d', ink);
        rect(px - 2, py - 5, 4, 3, '#f0f5fa');
      }
    };
    drawRail(462, 546, 704, 546);
    drawRail(706, 556, 870, 556);
    drawRail(870, 556, 870, 672);

    // Clear gorge overlook wooden plaque positioned between corner lamp and snow pine
    g.sign(766, 536, 'IBEX CRAG', '#2a3347', '#ffd87a', 1);
  }

  function localDetails(g) {
    const { ctx, rect, line, frame, block, oval, poly, arch, shadow, sign, awning, cluster, ink, p } = g;
    const { path, lamp, tree } = PC.Craft;

    // Masonry voussoirs and a snow cornice bind the tunnel to its cliff.
    const snow='#ebf5ff', granite='#626982';
    poly([[902,345],[902,300],[907,289],[922,276],[930,280],[943,320],[951,367],[921,392]],granite,ink);
    for(let j=0;j<7;j++) for(let i=0;i<2;i++){
      const x=908+i*12+j%2*4, y=303+j*8;
      frame(x,y,13,9,(i+j)%3?'#797e93':'#939baa','#404460');
      rect(x+1,y+1,11,1,'#bac7d9');
    }
    arch(916,343,23,43,'#161b2e','#b7bfcc');
    poly([[899,305],[907,286],[922,276],[932,280],[939,305],[927,290],[915,289]],snow,granite);
    for(let i=0;i<10;i++)tree(ctx,962+i*19,405-12*Math.cos(i),36+i%3*9,'pine');
    for(let i=0;i<16;i++){
      const x=940+i*13,y=405-Math.round(12*Math.cos((i-2)*.66));
      poly([[x,y],[x+17,y-6],[x+10,y+21],[x+4,y+12]],'#424760','#343348');
      line(x,y,x+17,y-6,'#a8b8d4',4);
      line(x,y,x+16,y-6,snow,2);
      if(i%3)rect(x+3,y+2,2,5+i%6,'#aacde8');
    }
    // Stone access between the station's warm windows and the market square.
    path(ctx,[[365,610],[356,567],[334,534],[344,515]],32,'slate');
    for(let i=0;i<18;i++){
      const x=334+Math.round(28*Math.sin(i*.078)), y=534+i*4;
      rect(x-14,y,28,4,'#4b475f');
      rect(x-14,y,28,2,'#a4adc1');
      rect(x-14,y,28,1,snow);
      if(i%4===0){
        for(const s of [-1,1]){
          frame(x+15*s-2,y-10,5,14,'#975142');
          rect(x+15*s-3,y-11,7,2,snow);
        }
      }
    }
    // Cold reflected light deep in the cleft.
    for(let j=0;j<100;j++){
      const y=479+j*3, w=8+j*.24, x=1041+Math.sin(j*.085)*11;
      rect(x-w,y,2*w,3,j%3?'#335882':'#34648c');
      rect(x-w+j*37%(w*2-8),y,8,1,j%2?'#93e3f5':'#6791bc');
    }
    tree(ctx,1108,673,80,'pine');
    poly([[1080,594],[1128,553],[1227,527],[1280,511],[1280,658],[1193,629],[1103,655]],'#49516c',ink);
    poly([[1080,595],[1128,553],[1227,526],[1280,511],[1280,620],[1206,607],[1102,634]],'#bed3ea','#7792b7');
    for(let i=0;i<22;i++){
      const x=1108+i*9,y=638-i*1.1;
      for(let j=0;j<5;j++){
        const h=18+((i*13+j*17)%18);
        rect(x+j*2,y,2,h,(i+j)%3?'#42435c':'#676883');
        rect(x+j*2,y,2,h%9+6,j%2?'#afc7e5':snow);
      }
    }
    for(let i=0;i<11;i++)tree(ctx,1127+i*17,744-i%2*14,62+i*17%55,'pine');
    path(ctx,[[1116,614],[1160,602],[1220,578],[1254,538],[1227,503]],34,'snow');
    // Timber refuge including pierced balcony rails and red shutters.
    const x=1082,y=534;
    block(x,y,106,62,'#743d32','#492936','#ad6751',10);
    for(let i=0;i<10;i++)line(x,y+i*6,x+106,y+i*6,'#4a2930');
    frame(x+79,y-32,10,36,granite);
    rect(x+77,y-33,14,4,snow);
    poly([[x-9,y],[x+51,y-37],[x+118,y],[x+118,y+6],[x-9,y+6]],'#552c2a',ink);
    for(const d of [-1,1]){
      line(x+51,y-37,x+52+d*66,y,'#231c2d',8);
      line(x+51,y-38,x+52+d*66,y,snow,5);
    }
    sign(x+53,y-11,'HUTTE','#af2630',snow);
    for(let i=0;i<4;i++)for(let j=0;j<2;j++){
      const u=x+8+i*25,v=y+10+j*28;
      frame(u-4,v,22,16,'#ae2425');
      frame(u,v,14,16,'#ffc259');
      rect(u+2,v+1,9,6,'#ffefae');
      rect(u+6,v,2,16,'#603327');
      rect(u,v+7,14,2,'#603327');
    }
    frame(x-4,y+20,115,13,'#4c2930');
    for(let i=0;i<23;i++){
      rect(x-3+i*5,y+20,3,12,'#a96642');
      rect(x-3+i*5,y+24,3,2,'#e3a166');
    }
    rect(x-4,y+20,115,2,snow);
    frame(x+42,y+35,20,27,'#472439');
    rect(x+45,y+38,14,12,'#ffbc51');
    tree(ctx,1083,595,85,'pine');
    tree(ctx,1197,579,54,'pine');
    tree(ctx,1265,635,102,'pine');
    // Suspended planks and catenaries in front of the viaduct.
    for(let i=0;i<51;i++){
      const u=i/50,x=862+i*5,y=Math.round(626-9*u+17*Math.sin(u*Math.PI));
      frame(x,y-12,6,29,i%3?'#9d6344':'#b37654');
      rect(x+1,y-11,1,23,'#e0a87c');
      if(i%5===0)for(const s of [-1,1]){
        const v=y+s*13;
        frame(x-2,v-20,6,24,'#744637');
        rect(x-3,v-20,8,2,snow);
      }
    }
    for(const s of [-1,1])for(let i=0;i<250;i++){
      const y=626-9*i/250+17*Math.sin(i*Math.PI/250)+s*13;
      rect(862+i,y-17,1,3,ink);
      rect(862+i,y-17,1,1,'#e9ceb5');
    }
    for(const [x,y] of [[874,613],[1113,605],[1224,559],[976,630]])lamp(ctx,x,y,36);
    for(const [x,y,w] of [[1,456,131],[220,467,209],[67,561,90],[503,552,91],[600,548,94]]){
      rect(x,y,w,4,'#382336');
      rect(x,y,w,1,'#e9edf7');
      for(let i=6;i<w-4;i+=10){
        rect(x+i,y+3,3,5,'#593138');
        rect(x+i+1,y+4,1,3,'#f5ae64');
      }
    }

  }

  PC.SceneComposer.defineBackdrop('zermatt', function (composer, cfg) {
    composer.pass(1, 'matterhorn-shader-and-cloud-sea', function (ctx, mask, c, k) {
      if (PC.ZermattPasses && PC.ZermattPasses.pass1) {
        PC.ZermattPasses.pass1(ctx, mask, c, k);
      }
    });

    composer.pass(2, 'gorge-crag-shader-viaduct-and-cablecar', function (ctx, mask, c, k) {
      if (PC.ZermattPasses && PC.ZermattPasses.pass2) {
        PC.ZermattPasses.pass2(ctx, mask, c, k);
      }
    });

    composer.pass(3, 'valais-chalets-station-and-snow-village', function (ctx) {
      const g = PC.StreetKit.painter(ctx, cfg.palette);
      drawVillageAndStation(g);
      drawWalkableVillage(g);
      localDetails(PC.StreetKit.painter(ctx, cfg.palette));
    });
  });
})(window);
