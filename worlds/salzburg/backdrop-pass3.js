/* ==========================================================================
   World Pack: Salzburg, Austria — backdrop-pass3.js (v2_r3 Full Structural Fix)
   - West-Bank paving drawn FIRST, then 7 Old Town buildings drawn ON TOP with
     a 40px staggered Y-baseline (y=474..514) and true 12-16px angled 3/4
     receding side walls + diagonal ground shadows (destroys y=495 straight line!)
   - Walkable foreground Art Nouveau Mozartsteg bridge spanning the full-height
     Salzach River into the raised Schwarzstrasse crosswalk & open Mirabell Gate
   - 3/4 perspective trapezoid Mirabell broderie parterres (emerald turf + warm
     ochre scrollwork, zero white-tablecloth rectangles)
   - Self-contained 3/4 wrought-iron & white-marble arched Rose Laubengang
     colonnade (x=1218..1272, 8px inside border, zero stacked oval stamps)
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const hash = PC.MathUtils.hash2D;
  const round = Math.round;

  function drawSideReturn34(g, x, y, h, depthX, liftY, col, winCol, topFlush) {
    const { poly, rect, ink } = g;
    const topY = topFlush ? y + 2 : y - liftY;
    poly([
      [x, y],
      [x + depthX, topY],
      [x + depthX, y + h - liftY],
      [x, y + h]
    ], col, ink);
    if (winCol) {
      const wx = x + Math.max(3, (depthX >> 1) - 2);
      for (let wy = y + 16; wy < y + h - 26; wy += 28) {
        rect(wx, wy - (liftY >> 1), 4, 12, '#242c3d');
        rect(wx + 1, wy - (liftY >> 1) + 1, 2, 10, winCol);
      }
    }
  }

  function drawGuildSign(g, x, y, kind) {
    const { rect, frame, line } = g;
    line(x, y, x + 17, y, '#171c2b', 2);
    line(x + 2, y - 4, x + 10, y, '#171c2b', 1);
    rect(x + 15, y - 2, 2, 3, '#e8c45f');
    frame(x + 3, y + 2, 14, 12, '#1f2638', '#e8c45f');
    if (kind === 'stein') {
      rect(x + 7, y + 6, 5, 6, '#e8b948');
      rect(x + 12, y + 7, 2, 4, '#e8b948');
      rect(x + 6, y + 4, 6, 2, '#ffffff');
    } else if (kind === 'lyre') {
      rect(x + 7, y + 5, 2, 6, '#ffd86b');
      rect(x + 11, y + 5, 2, 6, '#ffd86b');
      rect(x + 7, y + 10, 6, 2, '#e8b948');
      rect(x + 9, y + 6, 2, 4, '#fff5cc');
    } else if (kind === 'pretzel') {
      rect(x + 6, y + 8, 8, 3, '#f2c94c');
      rect(x + 6, y + 5, 2, 3, '#ffd86b');
      rect(x + 9, y + 4, 2, 4, '#fff2b2');
      rect(x + 12, y + 5, 2, 3, '#ffd86b');
    } else {
      rect(x + 9, y + 4, 2, 3, '#ffd86b');
      rect(x + 7, y + 7, 6, 5, '#e08b46');
      rect(x + 8, y + 8, 4, 3, '#ffd86b');
    }
  }

  function drawGeraniumWindow(g, x, y, w, h, shutterCol) {
    const { rect, frame, ink } = g;
    frame(x, y, w, h, ink);
    rect(x + 2, y + 2, w - 4, h - 4, hash(x, y) > 0.16 ? '#ffd87a' : '#2e384d');
    rect(x + (w >> 1) - 1, y + 2, 2, h - 4, '#594236');
    rect(x + 2, y + (h >> 1), w - 4, 1, '#594236');
    if (shutterCol) {
      rect(x - 3, y + 1, 3, h - 2, shutterCol);
      rect(x + w, y + 1, 3, h - 2, shutterCol);
    }
    rect(x - 2, y + h - 1, w + 4, 3, '#4a3228');
    rect(x - 1, y + h - 3, w + 2, 2, '#3c6e44');
    rect(x + 1, y + h - 4, 3, 2, '#e8463a');
    rect(x + w - 4, y + h - 4, 3, 2, '#ff735c');
  }

  function drawStoneStairs(g, x, yTop, w, steps, colA, colB) {
    const { rect, frame, ink } = g;
    for (let i = 0; i < steps; i++) {
      const sy = yTop + i * 6;
      frame(x, sy, w, 6, i % 2 === 0 ? colA : colB, ink);
      rect(x + 2, sy + 1, w - 4, 2, '#faf7f0');
    }
    frame(x - 6, yTop - 2, 6, steps * 6 + 4, '#cfc7b4', ink);
    frame(x + w, yTop - 2, 6, steps * 6 + 4, '#cfc7b4', ink);
  }

  function drawForeshortenedChessboard(g, x, y) {
    const { rect, poly, line, ink } = g;
    const tileW = 9;
    const tileH = 3;
    const totalW = tileW * 8;
    const totalH = tileH * 8;
    poly([
      [x - 5, y - 3],
      [x + totalW + 5, y - 3],
      [x + totalW + 13, y + totalH + 4],
      [x + 3, y + totalH + 4]
    ], '#8c8575', ink);
    line(x - 3, y - 2, x + totalW + 3, y - 2, '#efe9dc', 1);

    for (let r = 0; r < 8; r++) {
      const skew = r;
      const ry = y + r * tileH;
      for (let c = 0; c < 8; c++) {
        const rx = x + skew + c * tileW;
        const light = ((r + c) & 1) === 0;
        rect(rx, ry, tileW, tileH, light ? '#f5efe4' : '#323847');
      }
    }

    const pieces = [
      [1, 2, true, 11, 'king'],
      [2, 6, false, 10, 'queen'],
      [4, 1, true, 8, 'rook'],
      [4, 4, false, 12, 'king'],
      [6, 3, true, 9, 'knight'],
      [7, 6, false, 8, 'rook']
    ];
    for (let i = 0; i < pieces.length; i++) {
      const [r, c, isWhite, ph, role] = pieces[i];
      const px = x + r + c * tileW + 2;
      const py = y + r * tileH + 2;
      const body = isWhite ? '#f5f0e4' : '#262c3b';
      const hi = isWhite ? '#ffffff' : '#525e78';
      rect(px + 3, py - 1, 6, 2, '#787163');
      rect(px - 1, py - 3, 6, 3, ink);
      rect(px, py - ph, 4, ph, ink);
      rect(px + 1, py - ph + 1, 2, ph - 2, body);
      rect(px + 1, py - ph + 1, 1, ph - 2, hi);
      if (role === 'king') {
        rect(px + 1, py - ph - 3, 2, 3, '#d9a429');
        rect(px, py - ph - 2, 4, 1, '#d9a429');
      } else if (role === 'knight') {
        rect(px - 1, py - ph + 1, 3, 3, body);
      } else {
        rect(px, py - ph - 1, 1, 2, body);
        rect(px + 3, py - ph - 1, 1, 2, body);
      }
    }
  }

  // 1. Draw West-Bank Paving FIRST (y=466..720, x=0..riverLeftX(y)-12) so staggered buildings
  // sit NATURALLY on top of the cobblestones & marble squares (ZERO straight y=495 line!)
  function drawWestBankPlazasAndMozartsteg(g) {
    const { rect, frame, poly, oval, line, sign, ink } = g;
    const P = PC.SalzburgPasses;

    // West Bank unified limestone & granite paving up to the river quay coping
    const westFloor = [[0, 466], [round(P.riverLeftX(466)) - 12, 466]];
    for (let y = 480; y <= 720; y += 24) {
      westFloor.push([round(P.riverLeftX(y)) - 12, y]);
    }
    westFloor.push([0, 720]);
    poly(westFloor, '#ded7c7');

    // Getreidegasse warm granite cobblestone apron (x=0..388, natural diagonal fan transition!)
    poly([[0, 480], [362, 480], [404, 720], [0, 720]], '#b3a593');
    for (let y = 486; y < 720; y += 11) {
      const seamX = round(362 + ((y - 480) / 240) * 42) + (((y / 11) | 0) % 2 === 0 ? 9 : -7);
      const off = ((y / 11) | 0) % 2 ? 11 : 0;
      for (let x = -off; x < seamX; x += 22) {
        const sx = Math.max(0, x);
        const sw = Math.min(seamX - sx, 20);
        if (sw <= 1) continue;
        const k = hash(x, y);
        rect(sx, y, sw, 9, k > 0.65 ? '#c9bca8' : (k > 0.25 ? '#baac98' : '#a39582'));
        rect(sx, y, sw, 2, '#dfd5c6');
      }
    }

    // Kapitelplatz, Residenzplatz & Mozartplatz luminous Untersberg marble flagstones (x=362..riverLeftX-14)
    for (let y = 472; y < 720; y += 14) {
      const leftX = y < 486 ? 520 : round(362 + ((y - 480) / 240) * 42) + (((y / 14) | 0) % 2 === 0 ? 8 : -8);
      const rightX = round(P.riverLeftX(y)) - 14;
      const off = ((y / 14) | 0) % 2 ? 14 : 0;
      for (let x = leftX - off; x < rightX; x += 28) {
        const sx = Math.max(leftX, x);
        const sw = Math.min(rightX - sx, 26);
        if (sw <= 1) continue;
        const k = hash(x, y + 9);
        rect(sx, y, sw, 12, k > 0.6 ? '#eee8dc' : (k > 0.25 ? '#e2dbcb' : '#d1c9b7'));
        rect(sx, y, sw, 2, '#f7f3eb');
      }
    }

    // Rudolfskai promenade transition steps placed north at y=448..466 (28px ABOVE Mozart statue's head!)
    drawStoneStairs(g, 640, 448, 24, 3, '#f0eadc', '#d6cebc');

    // Foreshortened 3/4 Giant Chessboard at (468, 526) on Kapitelplatz
    drawForeshortenedChessboard(g, 468, 526);

    // WALKABLE FOREGROUND ART NOUVEAU BRIDGE ("MOZARTSTEG", x=704..898, y=586..640)!
    // Connects West-Bank Mozartplatz directly across the Salzach River into Mirabell Gardens!
    const mb = P.MOZARTSTEG;
    const bw = mb.x1 - mb.x0;
    // Under-bridge green-patinated Art Nouveau steel arch ribs & twin stone river cutwater piers!
    const mPiers = [mb.x0 + 52, mb.x1 - 52];
    for (let i = 0; i < 2; i++) {
      const px = mPiers[i];
      poly([[px - 9, mb.y + mb.h], [px + 9, mb.y + mb.h], [px + 12, mb.y + mb.h + 30], [px - 12, mb.y + mb.h + 30]], '#c9c1ad', ink);
      rect(px + 2, mb.y + mb.h + 2, 5, 26, '#968e7b');
      rect(px - 14, mb.y + mb.h + 28, 28, 2, '#d4f6f9');
    }
    // Cast bridge shadow on river surface + arched verdigris iron girder underneath deck
    rect(mb.x0 + 14, mb.y + mb.h + 8, bw - 28, 7, '#1d4952');
    frame(mb.x0 - 4, mb.y + mb.h - 2, bw + 8, 10, '#36665b', ink);
    rect(mb.x0, mb.y + mb.h, bw, 3, '#5ca190');

    // Wide walkable Mozartsteg timber-and-stone bridge deck (y=588..636)
    frame(mb.x0 - 8, mb.y, bw + 16, mb.h, '#dfd8c7', ink);
    for (let bx = mb.x0 - 4; bx < mb.x1 + 4; bx += 12) {
      rect(bx, mb.y + 3, 10, mb.h - 6, ((bx / 12) | 0) % 2 === 0 ? '#ebe4d5' : '#dcd4c3');
    }
    // North (rear) Art Nouveau wrought-iron scroll parapet + twin stone bridgehead pylons
    frame(mb.x0 - 10, mb.y - 8, 14, 14, '#f0eadc', ink);
    frame(mb.x1 - 4, mb.y - 8, 14, 14, '#f0eadc', ink);
    line(mb.x0 + 4, mb.y - 6, mb.x1 - 4, mb.y - 6, '#1f3833', 2);
    for (let rx = mb.x0 + 8; rx < mb.x1 - 6; rx += 10) {
      rect(rx, mb.y - 5, 2, 7, '#2c4f47');
      rect(rx + 3, mb.y - 4, 4, 3, '#4e8578');
    }
    // South (front) low wrought-iron bridge curb & scroll railing
    line(mb.x0 + 4, mb.y + mb.h - 5, mb.x1 - 4, mb.y + mb.h - 5, '#1f3833', 2);
    for (let rx = mb.x0 + 8; rx < mb.x1 - 6; rx += 10) {
      rect(rx, mb.y + mb.h - 4, 2, 5, '#2c4f47');
    }
    frame(mb.x0 - 10, mb.y + mb.h - 6, 14, 12, '#ebe4d5', ink);
    frame(mb.x1 - 4, mb.y + mb.h - 6, 14, 12, '#ebe4d5', ink);
    sign(mb.x0 + (bw >> 1), mb.y + mb.h + 5, 'MOZARTSTEG', '#29594f', '#fff5e0', 1);
  }

  // 2. Draw Staggered 3/4 Old Town Buildings ON TOP OF Paving (baselines stagger 40px: y=474..514!)
  function drawStaggered34OldTownStreetscape(g) {
    const { rect, frame, poly, oval, line, sign, ink } = g;

    // 7. ALTE RESIDENZ BAROQUE PALACE WING (drawn first as deepest recessed square backdrop: base y=476!)
    const resBase = 476;
    poly([[526, resBase], [622, resBase], [636, resBase - 7], [636, resBase + 4], [526, resBase + 4]], '#b8b09e');
    frame(526, 374, 96, resBase - 374, '#ebe4d3', ink);
    drawSideReturn34(g, 621, 374, resBase - 374, 14, 7, '#afa795', '#d9b86c', true);
    poly([[623, 364], [635, 359], [635, 370], [623, 375]], '#cfc7b4', ink);
    frame(524, 364, 100, 11, '#f2ece0', ink);
    for (let bx = 530; bx < 618; bx += 8) {
      rect(bx, 367, 4, 6, '#7a8294');
    }
    for (let c = 0; c < 3; c++) {
      const wx = 538 + c * 27;
      poly([[wx - 2, 388], [wx + 7, 382], [wx + 16, 388]], '#cfc7b6', ink);
      frame(wx, 388, 14, 20, '#2d3547');
      rect(wx + 2, 390, 10, 16, '#ffd87a');
      line(wx + 7, 390, wx + 7, 406, '#594236', 1);
    }
    frame(561, 407, 26, 5, '#232a3b', ink);
    for (let ry = 422; ry < resBase - 4; ry += 8) {
      rect(528, ry, 92, 1, '#cfc7b6');
    }
    oval(574, 438, 13, 8, ink);
    oval(574, 438, 11, 6, '#8c8575');
    frame(561, 438, 26, resBase - 438, '#8c8575', ink);
    rect(565, 440, 18, resBase - 440, '#232b3d');
    rect(569, 450, 10, resBase - 450, '#d9c298');
    const rWins = [536, 596];
    for (let i = 0; i < 2; i++) {
      frame(rWins[i], 442, 15, 22, '#2d3547', ink);
      rect(rWins[i] + 2, 444, 11, 18, '#ffd87a');
      line(rWins[i] + 7, 444, rWins[i] + 7, 462, '#4a3a2e', 1);
    }
    sign(574, 420, 'RESIDENZ', '#3b4354', '#fff5e0', 1);

    // 3. CAFE TOMASELLI & DURCHHAUS (recessed courtyard bay: base y=488!)
    const cafeBase = 488;
    frame(188, 356, 86, cafeBase - 356, '#cfe0cc', ink);
    drawSideReturn34(g, 273, 356, cafeBase - 356, 12, 6, '#9cb09a', null, true);
    poly([[186, 358], [200, 340], [262, 340], [276, 358]], '#8f3e30', ink);
    drawGeraniumWindow(g, 200, 368, 14, 18, '#2d5945');
    drawGeraniumWindow(g, 242, 368, 14, 18, '#2d5945');
    frame(191, 395, 80, 10, '#2b6349', ink);
    for (let ax = 193; ax < 268; ax += 8) {
      rect(ax, 396, 4, 8, '#2b6349');
      rect(ax + 4, 396, 4, 8, '#f5f1e8');
    }
    rect(192, 405, 78, 15, '#ffd87a');
    rect(206, 409, 6, 7, '#8f2226');
    rect(228, 409, 6, 7, '#284a70');
    rect(250, 409, 6, 7, '#5c3c2e');
    frame(189, 417, 84, 6, '#232a3b', ink);
    oval(212, 450, 16, 9, ink);
    oval(212, 450, 14, 7, '#bfb7a4');
    frame(196, 450, 32, cafeBase - 450, '#bfb7a4', ink);
    rect(210, 441, 4, 5, '#ece6d8');
    rect(200, 452, 24, cafeBase - 452, '#1f2636');
    poly([[200, cafeBase], [205, 472], [219, 472], [224, cafeBase]], '#b8ab96');
    rect(205, 458, 14, 16, '#ebd4a6');
    rect(210, 463, 5, 11, '#3c7a6b');
    frame(234, 448, 32, 30, '#364038', ink);
    rect(237, 451, 26, 24, '#ffe08c');
    line(250, 451, 250, 475, '#594236', 1);
    sign(232, 432, 'CAFE', '#2b6349', '#fff5e0', 1);

    // 5. GEIGENBAU VIOLIN LUTHIER (mid-stepped baseline: base y=494!)
    const vioBase = 494;
    frame(358, 374, 68, vioBase - 374, '#ede2c8', ink);
    drawSideReturn34(g, 425, 374, vioBase - 374, 12, 6, '#b8ae96', null);
    frame(354, 368, 74, 54, '#f5ecd6', ink);
    drawSideReturn34(g, 427, 368, 54, 12, 6, '#bfb59e', null);
    rect(358, 422, 68, 4, '#9c8f78');
    poly([[352, 370], [391, 342], [430, 370]], '#a84838', ink);
    poly([[391, 342], [430, 370], [439, 364], [400, 338]], '#782e22', ink);
    drawGeraniumWindow(g, 364, 382, 14, 18, '#4a6b5e');
    drawGeraniumWindow(g, 400, 382, 14, 18, '#4a6b5e');
    frame(366, 446, 52, vioBase - 446, '#5c3c2e', ink);
    frame(370, 451, 28, 28, '#382218');
    rect(372, 453, 24, 24, '#ffd87a');
    rect(378, 456, 2, 5, '#3b2417');
    oval(379, 464, 4, 5, '#b85d28');
    rect(388, 456, 2, 5, '#3b2417');
    oval(389, 464, 4, 5, '#9e481e');
    frame(402, 451, 12, vioBase - 453, '#40261b', ink);
    sign(392, 434, 'VIOLIN', '#3b4a5e', '#fff5e0', 1);

    // 1. STIEGL BRAUHAUS (base y=500 + 12px 3/4 return!)
    const brauBase = 500;
    frame(0, 362, 76, brauBase - 362, '#e6c3a1', ink);
    drawSideReturn34(g, 75, 362, brauBase - 362, 12, 6, '#b08f6f', null, true);
    frame(6, 350, 64, 14, '#ebd0b5', ink);
    frame(18, 340, 40, 12, '#ebd0b5', ink);
    frame(28, 332, 20, 10, '#f2dcc4', ink);
    drawGeraniumWindow(g, 12, 374, 14, 18, '#6e3422');
    drawGeraniumWindow(g, 46, 374, 14, 18, '#6e3422');
    drawGeraniumWindow(g, 12, 404, 14, 18, '#6e3422');
    drawGeraniumWindow(g, 46, 404, 14, 18, '#6e3422');
    oval(37, 456, 19, 9, ink);
    oval(37, 456, 17, 7, '#593b2a');
    frame(18, 456, 38, brauBase - 456, '#593b2a', ink);
    rect(21, 458, 15, brauBase - 460, '#7a5239');
    rect(38, 458, 15, brauBase - 460, '#69442e');
    rect(25, 463, 7, 7, '#ffd87a');
    rect(42, 463, 7, 7, '#ffd87a');
    frame(59, 483, 12, 15, '#7d4f30', ink);
    sign(37, 437, 'BRAUHAUS', '#6e2c22', '#fff5e0', 1);

    // 4. FURST CONFISERIE (projects forward to base y=506 with 14px angled 3/4 side wall & ground shadow!)
    const furstBase = 506;
    poly([[274, furstBase], [350, furstBase], [364, furstBase - 8], [364, furstBase + 4], [278, furstBase + 4]], '#8c8070');
    frame(274, 364, 76, furstBase - 364, '#f0d6cf', ink);
    drawSideReturn34(g, 349, 364, furstBase - 364, 14, 8, '#b89b94', '#e0be6c');
    poly([[274, 364], [292, 344], [332, 344], [350, 364]], '#f0d6cf', ink);
    poly([[332, 344], [350, 364], [363, 356], [344, 339]], '#b89b94', ink);
    oval(312, 354, 6, 6, ink);
    oval(312, 354, 4, 4, '#ffd87a');
    // 3D projecting wooden Erker bay window
    poly([[292, 420], [324, 420], [320, 429], [296, 429]], '#78563c', ink);
    poly([[324, 420], [333, 416], [328, 425], [320, 429]], '#523927', ink);
    frame(290, 382, 35, 39, '#efe8d8', ink);
    drawSideReturn34(g, 324, 382, 39, 9, 4, '#b8b0a0', null);
    poly([[288, 383], [308, 372], [327, 383]], '#4a8c7d', ink);
    poly([[308, 372], [327, 383], [334, 379], [315, 369]], '#2d6356', ink);
    frame(294, 388, 12, 18, ink);
    rect(296, 390, 8, 14, '#ffd87a');
    frame(309, 388, 12, 18, ink);
    rect(311, 390, 8, 14, '#fff0b8');
    frame(281, 450, 62, furstBase - 450, '#234266', ink);
    frame(285, 456, 36, 28, '#e8c45f');
    rect(287, 458, 32, 24, '#ffe8a8');
    oval(295, 474, 4, 3, '#2c6eb5');
    oval(305, 474, 4, 3, '#d9a429');
    oval(313, 474, 4, 3, '#2c6eb5');
    frame(325, 456, 14, furstBase - 458, '#172c47', ink);
    sign(312, 438, 'FURST', '#1f3f66', '#ffd87a', 1);

    // 6. GRAND HOTEL SACHER (projects forward to base y=510 with 15px angled 3/4 side wall & low turret below DOM!)
    const sachBase = 510;
    poly([[432, sachBase], [520, sachBase], [535, sachBase - 9], [535, sachBase + 4], [436, sachBase + 4]], '#aba393');
    frame(432, 368, 88, sachBase - 368, '#f5eee0', ink);
    drawSideReturn34(g, 519, 368, sachBase - 368, 15, 9, '#b5ad9c', '#e0be6c');
    poly([[430, 370], [442, 354], [508, 354], [521, 370]], '#414a5e', ink);
    poly([[508, 354], [521, 370], [535, 361], [522, 347]], '#2c3445', ink);
    // Corner turret kept at y=340..360 so DOM sign (y=313) & 3 portals remain 100% unobstructed!
    frame(498, 358, 22, sachBase - 358, '#eae2d0', ink);
    poly([[495, 360], [509, 340], [523, 360]], '#323b4f', ink);
    for (let ry = 448; ry < sachBase - 4; ry += 7) {
      rect(434, ry, 84, 1, '#cfc7b6');
    }
    for (let r = 0; r < 2; r++) {
      const wy = 376 + r * 29;
      for (let c = 0; c < 3; c++) {
        const wx = 439 + c * 25;
        drawGeraniumWindow(g, wx, wy, 13, 17, null);
        rect(wx - 2, wy + 14, 17, 4, '#232a3b');
      }
    }
    const winXs = [437, 493];
    for (let i = 0; i < 2; i++) {
      const wx = winXs[i];
      frame(wx, 460, 21, 34, '#472922', ink);
      rect(wx + 2, 462, 17, 30, '#ffe094');
      line(wx + 10, 462, wx + 10, 492, '#5c382e', 1);
      poly([[wx - 2, 461], [wx + 3, 453], [wx + 18, 453], [wx + 23, 461]], '#8f2226', ink);
    }
    poly([[462, 459], [468, 450], [484, 450], [490, 459]], '#8f2226', ink);
    rect(464, 458, 24, 3, '#e8c45f');
    frame(466, 461, 20, sachBase - 461, '#3b221c', ink);
    rect(469, 464, 14, sachBase - 466, '#ffd87a');
    rect(475, 464, 2, sachBase - 466, '#3b221c');
    rect(468, sachBase, 16, 5, '#a82428');
    sign(476, 440, 'SACHER', '#8f2226', '#ffd87a', 1);

    // 2. MOZARTS GEBURTSHAUS (hero projecting townhouse: base y=514 + 16px angled 3/4 return!)
    const mozBase = 514;
    poly([[80, mozBase], [176, mozBase], [192, mozBase - 10], [192, mozBase + 4], [84, mozBase + 4]], '#8c7f6e');
    frame(80, 334, 96, mozBase - 334, '#f2c94c', ink);
    drawSideReturn34(g, 175, 334, mozBase - 334, 16, 10, '#b88f1e', '#ffe08c');
    poly([[78, 336], [90, 318], [166, 318], [178, 336]], '#9c4132', ink);
    poly([[166, 318], [178, 336], [192, 326], [180, 311]], '#732b20', ink);
    rect(81, 336, 94, 4, '#fff5d6');
    frame(158, 354, 12, 46, '#c9342b', ink);
    rect(162, 355, 4, 44, '#ffffff');
    for (let r = 0; r < 3; r++) {
      const wy = 346 + r * 28;
      for (let c = 0; c < 3; c++) {
        if (c === 2 && r < 2) continue;
        const wx = 90 + c * 24;
        frame(wx - 2, wy - 2, 16, 20, '#fff5e0');
        drawGeraniumWindow(g, wx, wy, 12, 16, null);
      }
    }
    oval(128, 462, 14, 9, ink);
    oval(128, 462, 12, 7, '#dfd8c7');
    frame(114, 462, 28, mozBase - 462, '#dfd8c7', ink);
    rect(118, 466, 20, mozBase - 468, '#5e3c28');
    rect(127, 466, 2, mozBase - 468, '#3b2417');
    frame(87, 466, 21, 32, '#363f52', ink);
    rect(90, 469, 15, 26, '#ffe399');
    rect(96, 475, 4, 10, '#8f4726');
    frame(148, 466, 21, 32, '#363f52', ink);
    rect(151, 469, 15, 26, '#ffe399');
    rect(154, 481, 10, 6, '#5c3c2e');
    sign(128, 442, 'MOZART', '#8f2226', '#fff5e0', 1);

    // Draw ALL 4 projecting wrought-iron Guild Signs LAST so zero sign is clipped!
    drawGuildSign(g, 64, 416, 'stein');
    drawGuildSign(g, 182, 408, 'lyre');
    drawGuildSign(g, 354, 408, 'pretzel');
    drawGuildSign(g, 422, 412, 'violin');
  }

  // 3. 3/4 Perspective Trapezoid Mirabell Broderie Parterre (Green Turf + Sand Scroll, ZERO white tablecloth!)
  function drawTrapezoidBroderieParterre(g, xTop, xBot, y, wTop, wBot, h, roseCol, goldCol) {
    const { rect, poly, oval, line, ink } = g;
    // Ground drop shadow + 5px vertical dark front boxwood hedge face
    poly([
      [xBot + 2, y + h], [xBot + wBot + 2, y + h],
      [xBot + wBot, y + h + 4], [xBot, y + h + 4]
    ], '#b5a07a');
    poly([
      [xTop, y], [xTop + wTop, y],
      [xBot + wBot, y + h - 4], [xBot, y + h - 4]
    ], '#559657', ink);
    poly([
      [xBot, y + h - 5], [xBot + wBot, y + h - 5],
      [xBot + wBot, y + h], [xBot, y + h]
    ], '#1c4025', ink);

    // Lush 2-tone manicured emerald palace lawn interior (NOT stark #f5f5f0 white!)
    const ixT = xTop + 6;
    const ixB = xBot + 6;
    const iwT = wTop - 12;
    const iwB = wBot - 12;
    const iy = y + 4;
    const ih = h - 10;
    poly([
      [ixT, iy], [ixT + iwT, iy],
      [ixB + iwB, iy + ih], [ixB, iy + ih]
    ], '#3f7841', '#264f2b');
    // Subtle warm crushed-ochre Baroque scroll ribbon bed & crimson/gold floral arabesques
    const cy = iy + (ih >> 1);
    const cx = ((ixT + ixB) >> 1) + ((iwT + iwB) >> 2);
    line(ixB + 6, cy + 2, cx - 10, cy - 3, '#dfc89b', 3);
    line(cx - 10, cy - 3, cx + 10, cy + 3, '#dfc89b', 3);
    line(cx + 10, cy + 3, ixT + iwT - 6, cy - 2, '#dfc89b', 3);
    oval(cx - 17, cy, 8, 4, roseCol);
    oval(cx - 17, cy, 4, 2, '#589652');
    oval(cx + 17, cy, 8, 4, roseCol);
    oval(cx + 17, cy, 4, 2, '#589652');
    oval(cx, cy, 9, 4, goldCol);
    oval(cx, cy, 4, 2, '#3f7841');
  }

  // 4. Self-contained 3/4 Arched Wrought-Iron & Marble Rose Colonnade (x=1224..1272, zero top spikes or parterre tangents!)
  function draw34ArchedRoseColonnade(g) {
    const { rect, frame, poly, line, ink } = g;
    const lx = 1224;
    const lw = 48; // x=1224..1272 -> 10px clear of parterres (1214) & 8px clear of right canvas border!

    // Raised 3/4 limestone colonnade plinth & shaded walkway floor
    poly([
      [lx, 522], [lx + lw, 518],
      [lx + lw, 704], [lx, 708]
    ], '#cfc7b4', ink);
    poly([
      [lx + 6, 526], [lx + lw - 6, 522],
      [lx + lw - 6, 700], [lx + 6, 704]
    ], '#a39a88');

    // Longitudinal wrought-iron cornice rails clamped strictly to y=520..682 (ZERO spikes above balustrade!)
    line(lx + 5, 522, lx + 5, 682, '#222a3b', 3);
    line(lx + 38, 518, lx + 38, 678, '#1a202e', 3);

    for (let b = 0; b < 4; b++) {
      const by = 528 + b * 48;
      rect(lx - 6, by + 26, 8, 3, '#b5a07a'); // compact column shadow clear of parterres!
      frame(lx + 35, by - 4, 7, 26, '#d9d1c0', ink);
      line(lx + 6, by - 2, lx + 21, by - 10, '#232b3d', 2);
      line(lx + 21, by - 10, lx + 38, by - 6, '#232b3d', 2);
      line(lx + 8, by - 6, lx + 36, by - 8, '#3a455c', 1);
      frame(lx + 3, by, 8, 26, '#f7f3eb', ink);
      rect(lx + 9, by + 1, 1, 24, '#bfb7a4');
      frame(lx + 1, by + 24, 12, 4, '#dfd8c7', ink);

      rect(lx + 11, by - 13, 18, 6, ink);
      rect(lx + 4, by - 8, 11, 6, ink);
      rect(lx + 12, by - 12, 16, 4, '#244d2e');
      rect(lx + 5, by - 7, 9, 5, '#2f6138');
      rect(lx + 14, by - 13, 10, 3, '#539154');
      rect(lx + 7, by - 7, 5, 3, '#6dad68');
      rect(lx + 5, by + 1, 4, 5, '#3b7343');
      rect(lx + 8, by - 6, 3, 2, '#d9382e');
      rect(lx + 16, by - 12, 3, 2, '#e84868');
      rect(lx + 23, by - 11, 3, 2, '#d9382e');
      rect(lx + 19, by - 9, 2, 2, '#ffd9e0');
    }
  }

  // 5. East-Bank Mirabell Formal Gardens: Diagonal Stone/Iron Wall along Schwarzstrasse + 24px Retaining Wall!
  function drawMirabellEastBankGardens(g) {
    const { ctx, rect, frame, poly, oval, line, ink } = g;
    const P = PC.SalzburgPasses;

    // Garden gravel terrace strictly EAST of Schwarzstrasse east sidewalk (y=512..720)
    const gLeftTop = round(P.riverRightX(512) + 82);
    const gLeftBot = round(P.riverRightX(720) + 82);
    poly([
      [gLeftTop, 512], [1280, 512], [1280, 720], [gLeftBot, 720]
    ], '#e8d7b4');
    for (let y = 518; y < 718; y += 12) {
      const lx = round(P.riverRightX(y) + 86);
      const off = ((y / 12) | 0) % 2 ? 12 : 0;
      for (let x = lx - off; x < 1218; x += 24) {
        const sx = Math.max(lx, x);
        const sw = Math.min(1218 - sx, 22);
        if (sw <= 1) continue;
        const k = hash(x + 3, y);
        rect(sx, y, sw, 10, k > 0.62 ? '#f0e2c2' : (k > 0.25 ? '#e4d2ad' : '#d6c39c'));
        rect(sx, y, sw, 1, '#f7edd6');
      }
    }

    // Diagonal 3D Baroque Stone Plinth & Wrought-Iron Fence separating Schwarzstrasse from Mirabell Gardens!
    // Opens wide at y=584..640 so walkers cross directly from Mozartsteg + Crosswalk into the Gardens!
    const wallSegs = [[512, 580], [642, 718]];
    for (let s = 0; s < 2; s++) {
      const yA = wallSegs[s][0];
      const yB = wallSegs[s][1];
      const xA = round(P.riverRightX(yA) + 80);
      const xB = round(P.riverRightX(yB) + 80);
      poly([[xA, yA], [xA + 10, yA], [xB + 10, yB], [xB, yB]], '#cfc7b4', ink);
      for (let wy = yA + 6; wy < yB - 4; wy += 9) {
        const wx = round(P.riverRightX(wy) + 84);
        rect(wx, wy - 7, 2, 9, '#232b3d');
      }
    }
    // Monumental Rusticated Marble Gate Pillars framing the Mozartsteg -> Mirabell Garden Entrance!
    const gateYs = [512, 576, 640];
    for (let i = 0; i < gateYs.length; i++) {
      const gy = gateYs[i];
      const gx = round(P.riverRightX(gy) + 78);
      frame(gx, gy - 8, 14, 22, '#f2ece0', ink);
      rect(gx + 10, gy - 6, 3, 18, '#bfb7a4');
      oval(gx + 7, gy - 11, 5, 4, '#e8b948');
    }

    // MONUMENTAL 24px-Tall 3D Shaded Mirabell Upper-to-Lower Terrace Retaining Wall & Balustrade (y=488..512)!
    rect(gLeftTop + 6, 512, 1274 - gLeftTop, 5, '#b5a07a');
    const wallSpans = [[gLeftTop, 1066], [1142, 1278]];
    for (let s = 0; s < 2; s++) {
      const wx0 = wallSpans[s][0];
      const ww = wallSpans[s][1] - wx0;
      frame(wx0, 488, ww, 24, '#9e9684', ink);
      rect(wx0 + 2, 489, ww - 4, 4, '#f2ece0');
      rect(wx0 + 2, 507, ww - 4, 4, '#cfc7b4');
      for (let bx = wx0 + 8; bx < wx0 + ww - 8; bx += 10) {
        rect(bx, 495, 5, 10, '#ded7c7');
        rect(bx + 5, 495, 3, 10, '#595449');
      }
    }

    // Centered Do-Re-Mi White Marble Staircase (x=1072..1136, exact center cx=1104!)
    drawStoneStairs(g, 1072, 488, 64, 4, '#f7f3eb', '#dfd8c7');
    // Twin Carved Marble & Gilded Baroque Urn Pedestals flanking Do-Re-Mi stairs (zero diagonal horn spikes!)
    const plinthXs = [1056, 1140];
    for (let i = 0; i < 2; i++) {
      const ux = plinthXs[i];
      frame(ux, 484, 14, 28, '#f0eadc', ink);
      rect(ux + 10, 486, 3, 24, '#bfb7a4');
      frame(ux + 3, 476, 8, 9, '#e8c45f', ink);
      oval(ux + 7, 474, 5, 3, ink);
      oval(ux + 7, 474, 4, 2, '#ffd966');
      rect(ux + 6, 470, 2, 3, '#e8b948');
    }

    // 4 Perspective-Foreshortened 3/4 Trapezoid Broderie Parterres around cx=1104!
    drawTrapezoidBroderieParterre(g, 994, 988, 534, 72, 76, 34, '#d9382e', '#f2c94c');
    drawTrapezoidBroderieParterre(g, 1142, 1144, 534, 68, 72, 34, '#d9382e', '#f5a638');
    drawTrapezoidBroderieParterre(g, 1002, 1000, 660, 66, 70, 34, '#e04870', '#f2c94c');
    drawTrapezoidBroderieParterre(g, 1140, 1142, 660, 68, 72, 34, '#d9382e', '#f2c94c');

    // Self-contained 3/4 Arched Rose Colonnade ("Laubengang") at x=1220..1272!
    draw34ArchedRoseColonnade(g);

    // Subtle warm afternoon sun/lantern pools
    const pools = [
      [106, 616, 42], [222, 614, 40], [338, 614, 40],
      [434, 626, 32], [558, 616, 42], [1104, 622, 42]
    ];
    for (let i = 0; i < pools.length; i++) {
      const [px, py, r] = pools[i];
      ctx.globalAlpha = 0.10;
      oval(px, py, r, 10, '#ffd880');
      ctx.globalAlpha = 0.15;
      oval(px, py, r >> 1, 5, '#fff0b8');
    }
    ctx.globalAlpha = 1;
  }

  function localDetails(g) {
    const { ctx, rect, line, frame, block, oval, poly, arch, shadow, sign, awning, cluster, ink, p } = g;
    const { path, lamp, tree } = PC.Craft;

    const cream='#ffedcc', sand='#c9a681', shade='#765457', copper='#3e766b';
    function cornice(x,y,w){
      rect(x,y,w,5,'#745452');
      rect(x,y,w,2,cream);
      for(let j=3;j<w-3;j+=6)rect(x+j,y+2,2,2,'#e9c698');
    }
    // Hohensalzburg's curtain wall and projecting corner turret.
    for(let i=0;i<7;i++){
      const x=48+i*32;
      poly([[x,166],[x+23,166],[x+26,196],[x-4,196]],'#bdaa98','#675053');
      for(let j=0;j<5;j++)rect(x-1,168+j*6,25,1,'#827266');
      rect(x,170,5,23,'#f4debe');
    }
    for(const [x,y,w] of [[12,98,42],[112,60,90],[232,82,40],[47,123,220],[49,161,211]])cornice(x,y,w);
    for(let i=0;i<15;i++){
      const x=49+i*14;
      block(x,116,8,8,'#efd9bc','#937e75',cream,3);
    }
    arch(144,181,35,38,'#3f2d36',sand);
    for(let i=0;i<5;i++)rect(135+5*i,148,2,13,'#a67542');
    rect(130,155,29,2,'#462f29');
    for(const [x,y] of [[23,103],[240,90],[61,139],[204,139],[83,138]]){
      arch(x+6,y+19,13,19,'#443a42',sand);
      rect(x+5,y+8,2,9,'#fac468');
    }
    for(let j=0;j<2;j++) for(let i=0;i<26;i++){
      const x=10+i*10,y=216+j*70-i*5%11;
      tree(ctx,x,y,24+i*13%25,i%5===3?'gold':'green');
    }
    // Carve a continuous stair through the left street wall, then two switchbacks.
    poly([[0,300],[75,298],[74,512],[0,515]],'#735449');
    for(let i=0;i<33;i++)tree(ctx,10+i%3*23,318+i*5,39+i*7%28,'green');
    const stairs=[[144,184],[198,201],[208,238],[102,278],[32,324],[51,395],[29,470],[51,538]];
    path(ctx,stairs,34,'stone');
    for(let i=1;i<stairs.length;i++){
      const [x0,y0]=stairs[i-1],[x1,y1]=stairs[i],n=Math.ceil((y1-y0)/4);
      for(let j=0;j<=n;j++){
        const x=Math.round(x0+(x1-x0)*j/n),y=Math.round(y0+(y1-y0)*j/n);
        rect(x-18,y,40,10,shade);
        rect(x-17,y,35,3,j%2?sand:'#dfc09d');
        rect(x-17,y,35,1,cream);
        for(const s of [-1,1]){
          rect(x+17*s-1,y-4,5,9,'#754a3a');
          rect(x+17*s-1,y-4,5,1,cream);
          if(j===0){
            lamp(ctx,x+18*s,y,24);
            cluster(x+26*s,y,8,p.leaves,34+i);
            cluster(x+24*s,y,5,p.flowers,21+i);
          }
        }
      }
    }
    // Dom and Mirabell. Fluted pilasters, capitals, small niches, and gilt finials.
    for(const x of [439,463,472,491,520,536,545,564,596,618]){
      const y=x<590?350:361;
      for(let j=0;j<4;j++){
        const v=y-34*j;
        rect(x,v-29,6,31,'#966e57');
        rect(x,v-29,4,31,cream);
        rect(x+1,v-27,1,25,'#d7b08c');
        cornice(x-2,v-32,10);
      }
    }
    sign(609,240,'GLOCKEN','#832333',cream);
    for(const x of [454,555]){
      for(let j=0;j<3;j++){
        arch(x,232+36*j,14,22,'#423646','#d79f69');
        rect(x-2,217+36*j,4,13,'#f5c366');
        rect(x-5,222+36*j,11,2,'#fad37b');
      }
      cornice(x-18,201,36);
      cornice(x-18,309,36);
    }
    for(const [x,y,w] of [[470,245,70],[469,308,67],[529,375,92],[953,308,282],[975,384,239],[83,336,91],[177,357,98],[274,363,88],[365,371,64]])cornice(x,y,w);
    for(let i=0;i<7;i++){
      const x=471+i*12,y=210-Math.sin(i*Math.PI/6)*32;
      line(x,y,x+4,210,copper,2);
    }
    for(const x of [963,1008,1044,1079,1126,1160,1196,1223]){
      block(x,315,5,113,'#ffedcc','#ac887b',cream,2);
      for(let j=0;j<4;j++)cornice(x-2,319+j*35,11);
    }
    for(let j=0;j<11;j++){
      const x=964+j*25;
      if(Math.abs(x-1103)>26)arch(x,429,16,34,'#4b4852','#c79866');
    }
    for(const side of [-1,1]){
      const x=1104+side*83;
      for(let i=0;i<7;i++){
        const u=x-40+i*14;
        cluster(u,475,12,p.leaves,12+i);
        cluster(u,471,7,p.flowers,29+i);
      }
      for(const d of [-1,1])tree(ctx,x+d*40,477,53,'pink');
    }
    path(ctx,[[1104,432],[1104,480]],26,'sand');
    for(let i=0;i<6;i++){
      const x=916+i*6,y=326+23*i;
      tree(ctx,x,y,34+i*3,'pine');
    }
    for(const [x,y,w] of [[86,472,28],[144,472,27],[190,444,71],[286,450,55],[366,444,50],[440,454,73]]){
      awning(x,y,w,6,x%3?'#942d39':copper,cream);
      for(let j=4;j<w-2;j+=8)rect(x+j,y+9,2,4,'#f6c76d');
    }
    for(let i=0;i<12;i++){
      const x=685+i*18;
      line(x,594,x,606,'#3c594f',2);
      if(i%3===0)lamp(ctx,x,604,32);
      else cluster(x,597,5,p.flowers,44+i);
    }
    for(let i=0;i<13;i++)tree(ctx,847+i*8,299+i%3*4,27+i*11%31,i%3?'green':'gold');
    for(let i=0;i<70;i++){
      const x=i*8-14;
      rect(x,631,7,3,i%2?'#a06553':'#dfbc86');
      rect(x+1,635,6,2,'#f6e8c1');
    }
    for(const [x,y] of [[414,694],[643,691],[1258,636],[63,703],[273,697],[508,701]]){
      cluster(x,y,14,p.leaves,x);
      cluster(x-4,y-8,9,p.flowers,y);
    }

  }

  PC.SceneComposer.defineBackdrop('salzburg', function (composer, cfg) {
    composer.pass(1, 'shader-alps-cliff-full-river-and-schwarzstrasse', function (ctx, mask, c, k) {
      if (PC.SalzburgPasses && PC.SalzburgPasses.pass1) {
        PC.SalzburgPasses.pass1(ctx, mask, c, k);
      }
    });

    composer.pass(2, '34-fortress-dom-makartsteg-and-mirabell-palace', function (ctx, mask, c, k) {
      if (PC.SalzburgPasses && PC.SalzburgPasses.pass2) {
        PC.SalzburgPasses.pass2(ctx, mask, c, k);
      }
    });

    composer.pass(3, 'plazas-mozartsteg-staggered-getreidegasse-and-mirabell', function (ctx) {
      const g = PC.StreetKit.painter(ctx, cfg.palette);
      drawWestBankPlazasAndMozartsteg(g);
      drawStaggered34OldTownStreetscape(g);
      drawMirabellEastBankGardens(g);
      localDetails(PC.StreetKit.painter(ctx, cfg.palette));
      PC.Craft.masonry(ctx, 436, 204, 136, 151);
      PC.Craft.masonry(ctx, 595, 200, 30, 162);
      PC.Craft.masonry(ctx, 956, 306, 278, 126);
      PC.Craft.masonry(ctx, 49, 126, 212, 40);
      PC.Craft.masonry(ctx, 113, 60, 84, 59);
    });
  });
})(window);
