/* Sydney — Sweeping Diagonal Mrs Macquarie's Point & Botanic Peninsula Panorama:
   Open diagonal Sydney Harbour bay, Sydney Harbour Bridge & Luna Park on upper-left,
   Sydney Opera House projecting on Bennelong Point surrounded on 3 sides by water,
   CBD glass skyline & golden Sydney Tower Eye curving down to Circular Quay wharves,
   and a curved diagonal sandstone seawall framing the Botanic Garden lawn & coastal walk. */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const hash = PC.MathUtils.hash2D;
  const round = Math.round;

  // Sweeping diagonal coastal seawall curve: (0,414) -> (520,461) -> (960,520) -> (1280,566).
  // Stays 10-34px cleanly above all stepped walkable zones so every walker stays on land.
  function coastY(x) {
    const u = Math.max(0, Math.min(1, x / 1280));
    return round(414 + 152 * Math.pow(u, 1.28) + Math.sin(u * Math.PI * 3) * 2);
  }

  // Far northern shoreline curve (North Sydney / Kirribilli / Cremorne / Mosman)
  function northShoreY(x) {
    if (x < 460) {
      return round(226 - Math.sin((x / 460) * Math.PI) * 14);
    }
    const u = (x - 460) / 820;
    return round(212 - Math.sin(u * Math.PI) * 18 + u * 8);
  }

  // =========================================================================
  // PASS 1 — GOLDEN-AFTERNOON PACIFIC SKY, NORTH SHORE & OPEN DIAGONAL HARBOUR
  // =========================================================================

  function skyAndNorthShore(g) {
    const { ctx, rect, cloud, oval, poly, cluster, p } = g;

    // Bright sunlit golden-afternoon Pacific azure sky (y=0..215)
    const bands = [
      '#1a5ca3', '#246fb8', '#3383cb', '#4998db', '#67b0e6',
      '#8dc7ee', '#b5dcf2', '#dce9f0', '#f4e0c2', '#fce2b3'
    ];
    for (let i = 0; i < bands.length; i++) {
      const h = (i === bands.length - 1) ? 45 : 19;
      rect(0, i * 18, 1280, h, bands[i]);
      if (i > 0) PC.DrawUtils.drawDitherSeam(ctx, 0, i * 18 - 4, 1280, 4, bands[i], 0.54);
    }

    // Glowing afternoon sun on the upper-left overlooking the Harbour Bridge
    PC.SkyWaterKit.drawCelestialGlow(ctx, 196, 82, [
      { rx: 146, ry: 92, col: '#fce2b3', alpha: 0.16 },
      { rx: 94, ry: 62, col: '#ffebc2', alpha: 0.24 },
      { rx: 48, ry: 38, col: '#fff7d6', alpha: 0.36 }
    ]);
    oval(196, 82, 21, 21, '#fffdf0');

    // Fluffy sunlit Pacific cumulus clouds drifting across upper sky
    const dayCloud = ['#9ec2de', '#ebf2f7', '#fffcf5'];
    const clouds = [
      [82, 42, 68], [334, 48, 86], [568, 56, 94],
      [784, 44, 78], [978, 52, 74], [1206, 46, 66]
    ];
    for (let i = 0; i < clouds.length; i++) {
      cloud(clouds[i][0], clouds[i][1], clouds[i][2], dayCloud, clouds[i][0] + 13);
    }

    // Distant hazy Mosman / Bradleys Head / North Shore wooded headlands
    poly([
      [0, 174], [96, 162], [218, 158], [346, 166], [474, 178],
      [612, 174], [752, 168], [896, 174], [1040, 182], [1280, 186],
      [1280, 236], [0, 236]
    ], '#5e84a1');

    // Closer North Sydney / Kirribilli wooded ridge on upper-left (x=0..520)
    poly([
      [0, 196], [64, 184], [164, 180], [272, 188], [386, 194],
      [486, 206], [520, 216], [520, 240], [0, 240]
    ], '#486e82');

    // North Sydney & Kirribilli distant towers & sunlit harbourside cottages
    for (let x = 8; x < 430; x += 22) {
      const h = 8 + Math.floor(hash(x, 31) * 26);
      const topY = 194 - h;
      rect(x, topY, 16, h + 34, (x % 44 === 0) ? '#557691' : '#65859e');
      rect(x + 13, topY, 3, h + 34, '#365069');
      if (hash(x, 67) > 0.44) {
        rect(x + 3, topY + 4, 3, 4, '#ffe8b5');
        rect(x + 8, topY + 9, 3, 4, '#b8ddf2');
      }
    }

    // Distant Taronga / Cremorne eucalyptus hillside across center-right horizon
    poly([
      [518, 206], [612, 188], [724, 182], [834, 188], [932, 198],
      [964, 212], [518, 214]
    ], '#4c756d');

    // Eucalyptus canopy tufts lining North Shore & Kirribilli foreshore
    for (let i = 0; i < 36; i++) {
      const fx = 6 + i * 25;
      if (fx > 920) break;
      const fy = northShoreY(fx) - 6 + round(hash(i, 41) * 8);
      cluster(fx, fy, 8 + (i % 5), ['#284a3d', '#3a664d', '#54855c', '#7ea368', '#b5c474'], i + 23);
    }
  }

  function openDiagonalHarbour(g) {
    const { ctx, rect, poly } = g;

    // Fill the entire sweeping diagonal Sydney Harbour bay from northern horizon to coastY(x)
    const waterBands = [
      '#164c82', '#195994', '#1d68a6', '#2278b5',
      '#2888c2', '#2f96c9', '#257fb0', '#1c6394'
    ];
    for (let x = 0; x < 1280; x += 2) {
      const yTop = northShoreY(x) - 2;
      const yBot = coastY(x) + 4;
      const span = Math.max(1, yBot - yTop);
      for (let y = yTop; y < yBot; y += 2) {
        const t = (y - yTop) / span;
        const idx = Math.min(waterBands.length - 1, Math.floor(t * waterBands.length));
        rect(x, y, 2, 2, waterBands[idx]);
      }
    }

    // Soft feathered turquoise shallows sweeping around the open center-right bay & Bennelong Point
    ctx.globalAlpha = 0.24;
    poly([
      [485, 290], [680, 265], [918, 292], [966, 396],
      [888, 476], [610, 456], [462, 386]
    ], '#46b8c4');
    poly([
      [780, 420], [1080, 450], [1260, 520], [1260, 560], [920, 514], [730, 480]
    ], '#3ca9ba');
    ctx.globalAlpha = 1;

    // Crisp pixel wave ripples scattered organically inside the open diagonal bay
    for (let i = 0; i < 2400; i++) {
      const x = round(hash(i, 71) * 1276);
      const yMin = northShoreY(x) + 4;
      const yMax = coastY(x) - 10;
      if (yMax <= yMin) continue;
      const y = yMin + round(hash(i, 29) * (yMax - yMin));
      const depth = (y - yMin) / Math.max(1, yMax - yMin);
      ctx.globalAlpha = (i % 3) ? 0.24 : 0.14;
      const w = round((4 + (i % 16)) * (0.55 + depth * 0.75));
      rect(x, y, w, 1, (i % 2) ? '#9be0f2' : '#0f365e');
    }

    // Diagonal golden-afternoon sun-path shimmering from upper-left sun (x=196) across bay
    for (let i = 0; i < 280; i++) {
      const u = hash(i, 83);
      const y = 216 + round(u * 238);
      const cx = 196 + round(u * 240);
      const x = cx + round((hash(i, 17) - 0.5) * (44 + u * 210));
      if (x < 6 || x > 1270 || y >= coastY(x) - 8) continue;
      ctx.globalAlpha = 0.50 - u * 0.30;
      rect(x, y, 4 + (i % 18), 1, '#ffefb8');
    }

    // Soft shimmering harbour reflections of Harbour Bridge, Opera House sails & CBD towers
    for (let i = 0; i < 140; i++) {
      const u = hash(i, 37);
      ctx.globalAlpha = 0.28;
      // Opera House white ceramic sail reflection below Bennelong Point (y=366..444)
      const ox = 560 + round(hash(i, 5) * 305);
      const oy = 368 + round(u * 78);
      if (oy < coastY(ox) - 8) {
        rect(ox, oy, 7 + (i % 14), 2, '#f7f1e3');
      }
      // Harbour Bridge steel & granite pylon reflection (y=245..368)
      const bx = 95 + round(hash(i, 11) * 410);
      const by = 248 + round(u * 124);
      if (by < coastY(bx) - 10) {
        rect(bx, by, 5 + (i % 11), 2, (i % 3 === 0) ? '#d4c3a7' : '#8ea4ba');
      }
      // Golden Sydney Tower Eye & CBD glass reflection in lower-right cove (y=460..545)
      const tx = 1020 + round(hash(i, 19) * 230);
      const ty = 466 + round(u * 76);
      if (ty < coastY(tx) - 8) {
        rect(tx, ty, 5 + (i % 12), 2, (i % 2) ? '#f5c75d' : '#a8d5f0');
      }
    }
    ctx.globalAlpha = 1;

    // Distant North Shore shoreline foam glint
    for (let x = 2; x < 950; x += 18) {
      const sy = northShoreY(x);
      rect(x, sy, 8 + (x % 7), 1, '#c8ecf7');
    }
  }

  // =========================================================================
  // PASS 2 — LUNA PARK, HARBOUR BRIDGE, OPERA HOUSE ON BENNELONG POINT & CBD
  // =========================================================================

  function lunaPark(g) {
    const { rect, frame, oval, poly, line, sign, ink } = g;

    // Milsons Point sandstone waterfront strip beneath far-left Bridge span (x=0..112)
    poly([[0, 246], [108, 250], [118, 266], [0, 266]], '#b39a78', ink);
    rect(0, 265, 118, 2, '#d9f4fc');

    // Luna Park mini Ferris Wheel support frame & hub at (84, 206) — gondolas animate in effects.js
    const wx = 84, wy = 206, wr = 24;
    line(wx, wy, wx - 11, 252, '#34495e', 2);
    line(wx, wy, wx + 11, 252, '#34495e', 2);
    for (let a = 0; a < 12; a++) {
      const ang = (Math.PI * 2 * a) / 12;
      line(wx, wy, wx + round(Math.cos(ang) * wr), wy + round(Math.sin(ang) * wr), '#d4e2f0', 1);
    }
    oval(wx, wy, 4, 4, '#ffe594');

    // Twin Art Deco carnival towers flanking the smiling face
    for (const tx of [4, 70]) {
      frame(tx, 202, 14, 52, '#f4ecdc');
      rect(tx + 2, 204, 10, 6, '#d43f35');
      rect(tx + 2, 212, 10, 4, '#f5c75d');
      poly([[tx - 1, 202], [tx + 7, 186], [tx + 15, 202]], '#d43f35', ink);
      rect(tx + 6, 179, 2, 8, '#f5c75d');
      rect(tx + 4, 222, 6, 8, '#ffe594');
    }

    // Iconic giant smiling Luna Park Face archway (x=18..70, y=208..258)
    oval(44, 232, 26, 24, ink);
    oval(44, 232, 24, 22, '#f7dfb8');
    oval(44, 226, 22, 15, '#ffedd1');
    oval(27, 234, 4, 3, '#e87a72');
    oval(61, 234, 4, 3, '#e87a72');
    oval(35, 225, 4, 3, '#ffffff');
    oval(53, 225, 4, 3, '#ffffff');
    oval(35, 225, 2, 2, '#1f64a8');
    oval(53, 225, 2, 2, '#1f64a8');
    oval(44, 232, 3, 4, '#d43f35');
    rect(27, 239, 34, 18, '#162333');
    rect(29, 240, 30, 4, '#fffaf0');
    for (let x = 33; x < 58; x += 5) rect(x, 240, 1, 4, '#162333');
    rect(32, 246, 24, 11, '#f5a951');
    rect(36, 249, 16, 8, '#ffe594');
    sign(44, 196, 'LUNA', '#d43f35', '#ffe594', 1);
  }

  function harbourBridge(g) {
    const { rect, frame, block, line, arch, poly, sign, cluster, p, ink } = g;
    const xL = 118, xR = 474;
    const deckY = 206;
    const archSpan = xR - xL;
    const midX = (xL + xR) / 2;

    // Dawes Point rocky sandstone headland grounding the South-East pylon (x=454..552)
    poly([
      [446, 286], [472, 272], [536, 270], [556, 284], [546, 296], [452, 296]
    ], '#9c8669', ink);
    rect(450, 295, 98, 2, '#d9f4fc');
    for (let x = 498; x <= 546; x += 14) {
      cluster(x, 270 + ((x / 14) & 1) * 3, 9, p.leaves, x + 7);
    }

    // Steel approach viaducts extending cleanly off-left & onto Dawes Point
    rect(0, deckY, 100, 14, '#54657a');
    rect(494, deckY, 64, 14, '#54657a');
    for (let x = 14; x < 92; x += 26) arch(x, 252, 16, 36, '#1f446b', '#8ea1b5');
    for (let x = 510; x < 550; x += 22) arch(x, 274, 14, 54, '#1f446b', '#8ea1b5');

    // Grand single-span parabolic steel arch chords ("The Coathanger") reaching y=58
    const steps = 40;
    let prevUx = xL, prevUy = deckY - 38;
    let prevLx = xL, prevLy = deckY - 10;
    for (let i = 1; i <= steps; i++) {
      const u = i / steps;
      const x = round(xL + u * archSpan);
      const norm = (x - midX) / (archSpan / 2);
      const lift = 1 - norm * norm;
      const uy = round(deckY - 38 - lift * 110);
      const ly = round(deckY - 10 - lift * 94);
      // Crisp diagonal steel X-bracing truss web
      line(prevUx, prevUy, x, ly, '#415266', 1);
      line(prevLx, prevLy, x, uy, '#7489a1', 1);
      // Vertical steel hanger cables dropping to the bridge deck
      if (i % 2 === 0 && ly < deckY - 4) {
        line(x, ly, x, deckY, '#5b6d82', 1);
      }
      // Heavy riveted upper & lower chords with sunlit silver-blue highlight rim
      line(prevUx, prevUy, x, uy, ink, 3);
      line(prevUx, prevUy - 1, x, uy - 1, '#a9bcd1', 1);
      line(prevLx, prevLy, x, ly, ink, 3);
      line(prevLx, prevLy - 1, x, ly - 1, '#879bb0', 1);
      prevUx = x; prevUy = uy;
      prevLx = x; prevLy = ly;
    }

    // Main steel deck girder carrying double-decker Sydney Trains & Cahill Expressway
    frame(0, deckY, 558, 17, '#516378');
    rect(0, deckY + 1, 556, 3, '#b0c2d6');
    rect(0, deckY + 13, 556, 3, '#2b394a');
    for (let x = 8; x < 552; x += 12) {
      rect(x, deckY + 4, 2, 9, '#344457');
    }

    // Twin monumental Moruya granite pylons (North at x=96, South-East at x=462)
    const pylons = [
      { px: 96, topY: 132, botY: 274 },
      { px: 462, topY: 142, botY: 292 }
    ];
    for (let i = 0; i < pylons.length; i++) {
      const { px, topY, botY } = pylons[i];
      // Lower sandstone abutment base plunging into harbour
      block(px - 5, deckY + 14, 42, botY - (deckY + 14), '#b3a086', '#6b5e4e', '#e3d3b8', 9);
      // Tall carved granite pylon shaft rising above the bridge deck
      block(px, topY, 32, botY - topY, '#c9b89d', '#736759', '#f0e4cc', 9);
      rect(px + 2, topY + 18, 28, 3, '#7a6e5f');
      rect(px + 2, deckY + 14, 28, 3, '#7a6e5f');
      // Arched lookout windows
      arch(px + 16, deckY - 6, 12, 32, '#233b56', '#f0e4cc');
      rect(px + 14, deckY - 22, 4, 12, '#ffe594');
      arch(px + 16, botY - 22, 14, 34, '#233b56', '#e3d3b8');
      // Crown parapet cap
      rect(px - 2, topY - 4, 36, 5, '#d9cab0');
      rect(px - 2, topY - 4, 36, 2, '#fff7e0');
    }

    // Australian flag fluttering atop the steel arch apex (x=296, y=58)
    rect(290, 44, 2, 16, ink);
    rect(292, 45, 11, 6, '#1f4d99');
    rect(292, 45, 5, 3, '#d43f35');
    rect(298, 48, 2, 2, '#ffffff');
    sign(296, 226, 'HARBOUR BRIDGE', '#233b56', '#ffe594', 1);
  }

  // Three-quarter view from the harbour. Trace the tile ribs from a
  // common spring point to the curved ridge, then turn into the glass face.
  function operaVault(g, foot, peak, end, top, base) {
    const { rect, line, poly, ink } = g;
    const h = base - top;
    const shoulder = round(peak - h * 0.23);
    const white = '#fffae8';
    const curve = (a, control, b, t) =>
      round((1-t)*(1-t)*a + 2*t*(1-t)*control + t*t*b);
    // Spherical shell, with a recessed blue-grey return on the far lip.
    for (let i=0; i<=h; i++) {
      const t = i / h;
      const left = curve(foot, foot + 0.02*(peak-foot), peak, t);
      const right = curve(shoulder, peak + h * 0.03, peak, t);
      const y = base-i;
      rect(left-1,y,right-left+3,1,ink);
      const tint = t < 0.13 ? '#b9b9bf' : t < 0.33 ? '#e5dccd' : white;
      rect(left,y,right-left+1,1,tint);
      for (let j=1; j<=10; j++) {
        const x = round(left+(right-left)*(j/11));
        if (right-left>21) rect(x,y,1,1,j>8?'#c4bec0':'#eadfcd');
        if (right-left>48 && i%6===0) rect(x+2,y,1,1,'#e9dfcf');
      }
    }
    // Suspended bronze curtain wall between the two parabolic edges.
    for (let i=0; i<=h; i++) {
      const t = i / h;
      const y = top+i;
      const l = curve(peak,peak+h*0.04,shoulder,t);
      const r = curve(peak,end-h*0.03,end,t);
      const band = round(h*(0.03 + (1-t)*0.075));
      const center = round((l+r)/2);
      rect(l,y,r-l+2,1,ink);
      rect(l+1,y,r-l,1,'#b0a6a3');
      rect(l+1,y,Math.min(band,r-l),1,white);
      rect(Math.max(l,r-band+1),y,Math.min(band,r-l+1),1,'#efe4d1');
      if (r-l < 2*band+3) continue;
      const inner = l+band+1, width = r-l-2*band-1;
      rect(inner,y,width,1,t<0.55?'#302e41':'#56404a');
      rect(inner,y,center-inner,1,t<0.64?'#494253':'#86564a');
      for (let j=1; j<9; j++) {
        const x = inner + round(j*width/9);
        rect(x,y,1,1,j%2?'#b88557':'#e2b979');
      }
      if (i%11===0) rect(inner,y,width,1,'#211f30');
    }
    line(foot,base,shoulder,base,'#756765',2);
    poly([[shoulder,base],[end,base],[end-6,base-6],[shoulder+6,base-6]],'#392e3a',ink);
    for (let x=shoulder+9; x<end-6; x+=6) rect(x,base-5,3,4,'#eba45f');
  }

  function sydneyOperaHouse(g) {
    const { rect, poly, arch, line, sign, ink } = g;

    // Projecting Bennelong Point pink-granite peninsula surrounded on 3 sides by open water!
    // Outer water-side seawall drop & crisp white surf foam wrapping around the point
    poly([
      [530, 354], [552, 330], [876, 330], [898, 354],
      [884, 372], [544, 372]
    ], '#856754', ink);
    // Crisp white harbour foam wrapping the western, front & eastern water edges of Bennelong Point
    line(529, 355, 543, 373, '#def7ff', 2);
    line(543, 373, 885, 373, '#def7ff', 2);
    line(885, 373, 899, 355, '#def7ff', 2);

    // Broad sunlit pink-granite concourse deck
    poly([
      [534, 348], [556, 326], [872, 326], [894, 348],
      [880, 362], [548, 362]
    ], '#cfa98c', ink);
    poly([
      [540, 344], [558, 328], [870, 328], [888, 344],
      [876, 352], [552, 352]
    ], '#edd2ba');

    // Warm lit waterside podium arches facing the open harbour
    for (let x = 562; x <= 866; x += 22) {
      arch(x, 368, 14, 16, '#233b56', '#e8ccb5');
      rect(x - 3, 358, 6, 8, '#f5c75d');
    }

    rect(554,338,321,11,'#ba866d');
    rect(554,338,321,2,'#f8d7b1');
    for(let x=558;x<875;x+=8)rect(x,341,4,7,'#714b4a');
    // The two halls rise behind the smaller restaurant. Stagger the
    // podiums so the front roofs cut into the shadows of the rear ones.
    rect(560,309,307,21,'#71483f');
    operaVault(g, 568, 618, 655, 242, 312);
    operaVault(g, 588, 660, 704, 207, 315);
    operaVault(g, 678, 752, 820, 218, 312);
    operaVault(g, 702, 792, 849, 240, 322);
    operaVault(g, 606, 704, 774, 182, 322);
    operaVault(g, 795, 844, 878, 275, 326);
    for (const [x,y,w] of [[557,313,48],[600,322,176],[773,322,29],[800,326,78]]) {
      rect(x,y,w,330-y,'#996853');
      rect(x,y,w,2,'#ffe0b2');
      for (let k=x+4; k<x+w-2; k+=6) rect(k,y+3,3,330-y-3,'#392835');
    }
    line(558,314,646,314,'#ffe2bb',2);
    line(646,314,683,330,'#f3cda7',3);
    // Crisp horizontal podium terrace step in front of the sails
    rect(554, 330, 320, 5, '#ebd0b7');
    rect(554, 330, 320, 2, '#fff8e8');
    sign(714, 340, 'OPERA HOUSE', '#233b56', '#ffe594', 1);
  }

  function cbdAndCircularQuay(g) {
    const { rect, frame, block, poly, arch, line, sign, cluster, p, ink } = g;

    // Far-right coastal headland & CBD waterfront base curving from x=914 down to Circular Quay
    poly([
      [914, 378], [976, 376], [1048, 392], [1166, 408], [1280, 422],
      [1280, 476], [1110, 466], [1006, 444], [918, 398]
    ], '#9e8b72', ink);

    // Glass skyscrapers of Sydney CBD & Circular Quay rising cleanly along far-right edge (x=916..1280)
    const towers = [
      [918, 212, 42, 174, '#6a8ba8', '#344c63'],
      [964, 168, 48, 220, '#507291', '#273e54'],
      [1016, 146, 50, 246, '#7696b3', '#3b546b'],
      [1120, 126, 54, 274, '#5a7d9c', '#2c445c'],
      [1178, 158, 48, 250, '#7292ad', '#385066'],
      [1230, 138, 50, 276, '#5c7c99', '#2b4257']
    ];
    for (let i = 0; i < towers.length; i++) {
      const [x, y, w, h, face, side] = towers[i];
      block(x, y, w, h, face, side, '#bdd7eb', 9);
      if(i%2) {
        block(x+6,y-14,w-13,12,face,side,'#d8ebff',6);
        rect(x+11,y-30,2,15,'#475270');
      }
      for (let wy = y + 8; wy < y + h - 22; wy += 10) {
        for (let wx = x + 5; wx < x + w - 6; wx += 8) {
          const lit = hash(wx, wy) > 0.34;
          rect(wx, wy, 5, 6, lit ? (hash(wy, wx) > 0.52 ? '#ffe9b3' : '#a8d6f2') : '#22364c');
        }
      }
    }

    for(const [x,y,w,h,face,side] of towers) {
      if(x%3===0) {
        for(let j=3;j<w;j+=8) rect(x+j,y+1,2,h-7,'#a6c5d2');
      } else {
        for(let j=14;j<h-5;j+=30) {
          rect(x-1,y+j,w+2,4,side);
          rect(x-1,y+j,w+2,1,'#d8f3f5');
        }
      }
    }
    // Iconic Golden Sydney Tower Eye at x=1086 (spire reaches y=38!)
    const tx = 1086;
    poly([[tx - 7, 130], [tx + 7, 130], [tx + 12, 392], [tx - 12, 392]], '#9fb0c4', ink);
    rect(tx - 6, 130, 5, 262, '#e8f0f7');
    rect(tx + 3, 130, 5, 262, '#576b80');
    // Tall aviation spire
    rect(tx - 1, 38, 2, 56, '#f4ecdc');
    rect(tx - 2, 66, 4, 26, '#d9a43b');
    // Faceted sunlit golden observation turret (y=92..130)
    poly([
      [tx - 14, 92], [tx + 14, 92], [tx + 24, 110],
      [tx + 16, 130], [tx - 16, 130], [tx - 24, 110]
    ], '#d99e32', ink);
    poly([
      [tx - 14, 92], [tx, 92], [tx - 4, 130], [tx - 16, 130], [tx - 23, 110]
    ], '#ffe280');
    rect(tx - 21, 106, 42, 8, '#162333');
    for (let wx = tx - 19; wx <= tx + 17; wx += 4) {
      rect(wx, 107, 2, 6, '#fff3bf');
    }
    rect(tx - 18, 118, 36, 4, '#233b56');

    // Heritage 1845 Sandstone Customs House tucked at the base of the CBD (x=974..1074, y=322..394)
    block(974, 326, 98, 68, '#d9be98', '#877156', '#f7ead5', 9);
    rect(975, 356, 96, 3, '#8f795e');
    poly([[998, 326], [1023, 311], [1048, 326]], '#e8d4b5', ink);
    frame(1018, 317, 10, 7, '#fff7e0');
    rect(1022, 319, 2, 3, ink);
    for (let x = 986; x <= 1062; x += 15) {
      arch(x, 354, 10, 18, '#233b56', '#fff7e0');
      rect(x - 2, 341, 4, 10, '#ffe594');
      arch(x, 390, 11, 24, '#1f3247', '#f0dfc2');
      rect(x - 3, 376, 6, 12, '#f5c75d');
    }

    // Curved sandstone Circular Quay promenade & green-and-gold ferry wharves on far right (x=1010..1280, y=396..478)
    poly([
      [1008, 412], [1132, 424], [1280, 444], [1280, 476],
      [1126, 458], [1004, 438]
    ], '#d9be98', ink);
    poly([
      [1004, 438], [1126, 458], [1280, 476], [1280, 486],
      [1124, 468], [1002, 448]
    ], '#7a664f', ink);
    line(1002, 449, 1124, 469, '#daf5ff', 2);
    line(1124, 469, 1280, 487, '#daf5ff', 2);

    // Green-and-gold NSW Circular Quay Ferry Wharf pavilions along the curved right cove
    const wharves = [
      [1028, 418, 66, 22],
      [1112, 430, 68, 24],
      [1198, 444, 72, 24]
    ];
    for (let i = 0; i < wharves.length; i++) {
      const [wx, wy, ww, wh] = wharves[i];
      frame(wx, wy, ww, wh, '#f4ecdc');
      rect(wx + 2, wy + 2, ww - 4, 6, '#1f7a4a');
      rect(wx + 2, wy + 8, ww - 4, 3, '#f5c75d');
      rect(wx + 6, wy + 13, ww - 12, wh - 16, '#233b56');
      for (let gx = wx + 10; gx < wx + ww - 10; gx += 10) {
        rect(gx, wy + 14, 6, wh - 18, '#ffe594');
      }
      // Wharf timber pilings dropping into right harbour cove
      for (let px = wx + 4; px < wx + ww; px += 18) {
        rect(px, wy + wh, 4, 14, '#5c4430');
        rect(px + 1, wy + wh, 1, 13, '#8c6b4e');
      }
    }
    // Harbour foliage framing transition behind Circular Quay
    for (let x = 922; x < 982; x += 18) {
      cluster(x, 386 + ((x / 18) & 1) * 4, 10, p.leaves, x + 5);
    }
    sign(1148, 404, 'CIRCULAR QUAY', '#1f7a4a', '#ffe594', 1);
  }

  // =========================================================================
  // PASS 3 — SWEEPING DIAGONAL MRS MACQUARIE'S POINT FOREGROUND PENINSULA
  // =========================================================================

  function diagonalSeawallAndPeninsula(g) {
    const { ctx, rect, poly, line, oval, frame, cluster, p, ink } = g;

    // 1. Dark wet harbour shadow & bright white surf foam along the entire diagonal seawall
    for (let x = 0; x < 1280; x += 2) {
      const cy = coastY(x);
      ctx.globalAlpha = 0.42;
      rect(x, cy - 10, 2, 10, '#0d2945');
      ctx.globalAlpha = 0.85;
      if ((x % 14) < 9) rect(x, cy - 3 + ((x >> 3) & 1), 2, 2, '#def7ff');
    }
    ctx.globalAlpha = 1;

    // 2. Fill entire sweeping diagonal foreground land base below coastY(x)
    // Left & Center-Left (x=0..625): Lush Emerald Royal Botanic Garden Coastal Lawn
    // Right Side (x=590..1280): Sunlit Hawkesbury Sandstone Harbourside Promenade
    const splitXAtY = y => round(582 + (y - 470) * 0.16 + Math.sin((y - 470) * 0.025) * 14);

    for (let x = 0; x < 1280; x += 2) {
      const topY = coastY(x) + 4;
      for (let y = topY; y < 720; y += 4) {
        const sx = splitXAtY(y);
        if (x < sx) {
          // Sunlit rolling Botanic Garden lawn with soft contour shading
          const hill = Math.sin(x * 0.011 + y * 0.015) + Math.cos(x * 0.007 - y * 0.012);
          const n = hash(x, y);
          let col = '#4a854b';
          if (hill > 0.65) col = n > 0.5 ? '#6ba656' : '#5c9651';
          else if (hill < -0.55) col = n > 0.4 ? '#386b42' : '#407546';
          else if (n > 0.72) col = '#5a9450';
          rect(x, y, 2, 4, col);
        } else {
          // Sunlit Hawkesbury sandstone promenade paving on the right side
          const diag = Math.floor((y - coastY(x)) / 14);
          const colIdx = Math.floor((x + diag * 11) / 28);
          const k = hash(colIdx * 17, diag * 13);
          const tileCol = k > 0.65 ? '#e4d6bd' : (k > 0.28 ? '#d5c4a7' : '#c7b495');
          rect(x, y, 2, 4, tileCol);
        }
      }
    }

    // 3. Pixel grass blade tufts & sunlit clover speckles across the Botanic lawn
    for (let i = 0; i < 620; i++) {
      const gx = round(hash(i, 13) * 604);
      const gyMin = coastY(gx) + 12;
      const gy = gyMin + round(hash(i, 47) * (712 - gyMin));
      if (gx >= splitXAtY(gy) - 8) continue;
      rect(gx, gy, 3, 1, (i % 3 === 0) ? '#88bd66' : '#2e5938');
      if (i % 5 === 0) rect(gx + 1, gy - 1, 1, 2, '#9ed175');
    }

    // 4. Curved Ochre-Sandstone Coastal Footpath winding across the Botanic lawn into the Promenade
    for (let x = 0; x <= 622; x += 2) {
      const u = x / 622;
      const pathCenterY = round(556 + u * 54 + Math.sin(u * Math.PI * 1.4) * 16);
      const halfW = round(24 + u * 12);
      // Warm sandstone curb edging
      rect(x, pathCenterY - halfW - 2, 2, 3, '#8f795e');
      rect(x, pathCenterY + halfW, 2, 3, '#8f795e');
      // Sunlit ochre gravel & flagstone footpath fill
      for (let py = pathCenterY - halfW; py < pathCenterY + halfW; py += 4) {
        const k = hash(x >> 2, py >> 2);
        rect(x, py, 2, 4, k > 0.62 ? '#e8d9be' : (k > 0.26 ? '#d9c5a3' : '#cab28d'));
      }
      // Subtle sunlit upper rim
      rect(x, pathCenterY - halfW, 2, 1, '#fff5de');
    }

    // 5. Right-side Diagonal Coastal Timber Boardwalk Strip & Flagstone Seams aligned WITH coastY(x)!
    for (let x = 594; x < 1280; x += 2) {
      const cy = coastY(x);
      // Warm honey-timber harbourside boardwalk ribbon hugging the diagonal seawall (10..34px inland)
      const bwTop = cy + 10;
      const bwBot = cy + 36;
      rect(x, bwTop - 1, 2, 2, '#69513b');
      for (let py = bwTop + 1; py < bwBot; py += 6) {
        const k = hash((x >> 3) * 3, py);
        rect(x, py, 2, 5, k > 0.55 ? '#bf9368' : (k > 0.25 ? '#ab8158' : '#966e49'));
        rect(x, py, 2, 1, '#dfb98e');
      }
      rect(x, bwBot, 2, 2, '#69513b');
      rect(x, bwBot + 2, 2, 1, '#f7ecd8');

      // Diagonal sandstone flagstone grout lines below the boardwalk (aligned to coastal slope)
      for (let off = 50; off < 220; off += 18) {
        const fy = cy + off;
        if (fy >= 719) break;
        if (x > splitXAtY(fy) + 4) {
          rect(x, fy, 2, 1, '#a6967d');
          rect(x, fy + 1, 2, 1, '#f0e5d0');
        }
      }
    }
    // Cross-joints on the right-side sandstone terrace
    for (let col = 610; col < 1276; col += 32) {
      const baseY = coastY(col) + 38;
      for (let off = 0; off < 200; off += 18) {
        const jy = baseY + off;
        if (jy >= 716) break;
        const jx = col + (((off / 18) & 1) ? 16 : 0);
        if (jx < 1278 && jx > splitXAtY(jy) + 6) {
          rect(jx, jy, 1, 17, '#a6967d');
        }
      }
    }

    // Smooth carved sandstone transition curb between Botanic Lawn & Harbourside Promenade
    for (let y = 472; y < 720; y += 3) {
      const sx = splitXAtY(y);
      rect(sx - 4, y, 7, 3, '#c7b293');
      rect(sx - 4, y, 2, 3, '#7d6b56');
      rect(sx + 1, y, 2, 3, '#f7ecd8');
    }

    // 6. Colorful Picnic Blankets resting on the sunlit Royal Botanic Garden lawn
    // Coral-and-cream gingham picnic blanket at (104, 622)
    poly([[74, 616], [126, 610], [138, 636], [84, 642]], '#e86858', ink);
    for (let bx = 82; bx <= 126; bx += 8) {
      line(bx, 615, bx + 8, 637, '#fff7e0', 2);
    }
    for (let by = 617; by <= 634; by += 6) {
      line(78, by, 132, by - 4, '#fff7e0', 1);
    }
    // Tiny wicker picnic basket & sunhat on blanket
    frame(92, 618, 12, 8, '#b88652');
    rect(94, 620, 8, 2, '#f4ecdc');
    oval(116, 628, 6, 3, '#f5d27a');
    oval(116, 627, 3, 2, '#2a7b8c');

    // Turquoise-and-gold striped picnic blanket at (244, 522)
    poly([[218, 516], [266, 512], [274, 534], [224, 538]], '#2a8c99', ink);
    for (let by = 518; by <= 532; by += 5) {
      line(222, by, 268, by - 3, '#ffe594', 2);
    }
    oval(252, 524, 5, 3, '#fff7e0');

    // 7. Carved Mrs Macquarie's Chair Sandstone Rock Outcrop on upper-left headland (x=42..106, y=428..452)
    poly([[38, 444], [52, 428], [98, 430], [108, 446], [96, 452], [44, 450]], '#c9ae85', ink);
    poly([[46, 440], [56, 431], [94, 432], [100, 442]], '#e8d4b2');
    // Carved sandstone seat recess
    frame(56, 436, 34, 9, '#b0946c');
    rect(58, 438, 30, 3, '#f4e6cc');

    // 8. Sweeping Diagonal Hawkesbury Sandstone Seawall & Heritage Coastal Balustrade (x=0..1280)
    for (let x = 0; x < 1280; x += 2) {
      const cy = coastY(x);
      // Water-facing stone drop (cy-4 .. cy+4)
      rect(x, cy - 4, 2, 10, '#857057');
      // Sunlit sandstone top coping curb (cy .. cy+8)
      rect(x, cy, 2, 8, ((x >> 4) & 1) ? '#d9be98' : '#cbb08a');
      rect(x, cy, 2, 2, '#f7ebd4');
      rect(x, cy + 7, 2, 2, '#695844');
      // Stone block joints every 22px
      if (x % 22 === 0) {
        rect(x, cy - 3, 1, 11, '#5e4e3d');
      }
    }

    // Coastal sandstone boulders along the left Botanic headland seawall edge
    const rocks = [
      [18, 412, 12, 5], [148, 422, 14, 5], [294, 436, 13, 5],
      [414, 448, 12, 5], [534, 462, 11, 4]
    ];
    for (let i = 0; i < rocks.length; i++) {
      const [rx, ry, rw, rh] = rocks[i];
      oval(rx, ry, rw + 1, rh + 1, ink);
      oval(rx, ry, rw, rh, '#9e886c');
      oval(rx - 2, ry - 1, round(rw * 0.65), Math.max(2, rh - 2), '#d4bc96');
    }

    // Low heritage coastal sandstone bollards & nautical safety cable along right promenade (x=460..1274)
    for (let x = 468; x < 1268; x += 36) {
      const y1 = coastY(x);
      const nx = Math.min(1278, x + 36);
      const y2 = coastY(nx);
      // Twin taut steel harbour safety cables following the diagonal curve
      line(x + 2, y1 - 8, nx + 2, y2 - 8, '#233b56', 1);
      line(x + 2, y1 - 4, nx + 2, y2 - 4, '#5a748f', 1);
      // Carved sandstone/teal coastal post
      frame(x, y1 - 11, 6, 16, '#2a7b8c');
      rect(x + 1, y1 - 10, 4, 2, '#ffe594');
    }

    // 9. Blooming Native Crimson Waratah & Eucalyptus Borders along the Botanic headland & bottom frame
    const headlandFlora = [26, 166, 260, 344, 442];
    for (let i = 0; i < headlandFlora.length; i++) {
      const fx = headlandFlora[i];
      const fy = coastY(fx) + 9;
      cluster(fx, fy, 11, p.leaves, fx + 19);
      cluster(fx + 2, fy - 2, 5, p.flowers, fx + 31);
    }
    for (const fx of [24, 232, 412, 628, 922, 1258]) {
      for (let j = -2; j <= 2; j++) {
        cluster(fx + j * 10, 714 + (j & 1) * 2, 9, p.leaves, fx + j + 7);
        cluster(fx + j * 8, 715, 5, p.flowers, fx + j + 11);
      }
    }
  }

  function pointAndPier(g){
    const {ctx,poly,rect,line,block,arch,oval,frame,ink}=g,c=PC.Worlds.sydney.config;
    // Push the ribbon of pink granite quay inland, fusing point and wharf.
    poly([[539,363],[890,347],[965,369],[1028,384],[1116,411],[1121,465],[1003,446],[863,410],[571,403]],'#634948',ink);
    poly([[539,363],[884,354],[951,373],[1088,404],[1104,452],[1004,435],[866,399],[568,389]],'#c48e72',ink);
    for(let k=0;k<48;k++){
      const x=577+k*6;
      const y=390+round(k*.2);
      rect(x,y,4,13,'#97705c');
      rect(x,y,4,2,'#ffe9cc');
      if(k%5===0)rect(x,y+3,3,11,'#332d39');
    }
    line(572,404,862,412,'#c0e8e9',2);
    line(863,412,999,448,'#95cbe0',2);
    PC.Craft.path(ctx,c.foreshore.slice(3),40,'stone');
    for(let k=0;k<8;k++){
      rect(641-k*3,351+k*4,155+k*6,3,'#946755');
      rect(641-k*3,351+k*4,155+k*6,1,'#ffe2bb');
    }
    rect(653,336,119,16,'#233b56');
    g.sign(714,339,'OPERA HOUSE','#233b56','#ffe594',1);
    for(const x of [561,609,825,860,888,914,938,964,998]){
      const y=(x<700?385:398)+round(Math.max(0,x-853)*.24);
      if(x===860||x===938||x===609) PC.Craft.lamp(ctx,x,y,31);
      else {
        block(x-12,y-8,24,9,'#b88969','#785047','#ffddb4',5);
        PC.Craft.tree(ctx,x,y-5,x===825?28:31+x%19,x%3?'green':'pine');
      }
    }
    // Floating pontoon crossing with mooring posts, lower braces and handrails.
    const deck=c.foreshore.slice(0,4);
    PC.Craft.path(ctx,deck,52,'wood');
    for(const side of [-1,1]){
      for(let k=0;k<deck.length-1;k++){
        const [x,y]=deck[k],[X,Y]=deck[k+1],off=side*25;
        line(x+off,y-10,X+off,Y-10,'#433842',3);
        line(x+off,y-11,X+off,Y-11,'#ffc47f');
        const n=Math.ceil(Math.hypot(x-X,y-Y)/18);
        for(let j=0;j<n;j++) {
          const xx=round(x+off+(X-x)*j/n),yy=round(y+(Y-y)*j/n);
          frame(xx-2,yy-14,5,21,'#64463b');
          rect(xx-2,yy-14,5,4,'#ffe6b5');
        }
      }
    }
    for(const x of [1016,1066,1057,1107])PC.Craft.lamp(ctx,x,x<1050||x===1066?562:440,35);
    for(let i=0;i<10;i++){
      const x=1092+i*20,y=410+round(i*1.2);
      g.cluster(x,y-7,13,g.p.leaves,i+12);
      if(i%2===0)g.cluster(x+6,y-9,7,g.p.flowers,42+i);
    }
  }

  function nativeGarden(g){
    const {ctx,p,rect,cluster,oval}=g;
    PC.Craft.path(ctx,PC.Worlds.sydney.config.botanic,36,'stone');
    for(const [x,y,w,r] of [[102,477,37,9],[342,506,45,12],[519,562,52,14],[640,659,42,11],[219,699,34,9]]){
      oval(x,y,w,r,'#423739');oval(x,y-3,w,r,'#fad49e');
      oval(x,y-5,w-3,r-2,'#423b3a');
      for(let j=-w+11;j<w-2;j+=10){
        cluster(x+j,y-6,10,p.leaves,x+j);
        cluster(x+j,y-10,6,p.flowers,x+j);
      }
    }
    for (const [x,y,h] of [[1,491,77],[112,469,62],[323,473,59],[373,498,91],[477,501,58],[573,541,86],[608,563,55],[540,710,64],[9,697,81]]){
      PC.Craft.tree(ctx,x,y,h,x%2?'green':'pine');
    }
    for(const x of [526,554,580,608]){
      g.shadow(x,582,10,4);
      g.frame(x-3,571,7,10,'#825036');
      g.rect(x-4,571,9,4,'#fddca4');
    }
  }

  PC.SceneComposer.defineBackdrop('sydney', (composer, cfg) => {
    const draw = ctx => PC.StreetKit.painter(ctx, cfg.palette);
    composer.pass(1, 'golden-afternoon Pacific sky, North Shore headlands and sweeping open diagonal Sydney Harbour', ctx => {
      const g = draw(ctx);
      skyAndNorthShore(g);
      openDiagonalHarbour(g);
    });
    composer.pass(2, 'Luna Park, Sydney Harbour Bridge, Sydney Opera House on Bennelong Point, CBD skyline and Circular Quay', ctx => {
      const g = draw(ctx);
      lunaPark(g);
      harbourBridge(g);
      sydneyOperaHouse(g);
      cbdAndCircularQuay(g);
    });
    composer.pass(3, "sweeping diagonal Mrs Macquarie's Point seawall, Royal Botanic Garden lawn, coastal footpath and harbour promenade", ctx => {
      diagonalSeawallAndPeninsula(draw(ctx));
      pointAndPier(draw(ctx));
      nativeGarden(draw(ctx));
    });
  });
})(window);
