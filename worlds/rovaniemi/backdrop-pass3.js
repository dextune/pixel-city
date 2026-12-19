/* ==========================================================================
   World Pack: Rovaniemi, Finland — backdrop-pass3.js
   - Registers SceneComposer.defineBackdrop('rovaniemi', ...) across 3 passes
   - Stage A (pre-Pass 2): Curved moonlit Arctic snow-bowl ground, swept
     stone-and-timber village paths, Santa Square radial cobblestone compass
     ring (rx=124, ry=46, ~2.7:1 foreshortening), East pond boardwalk loop,
     organic snowbanks & boot footprints
   - Stage B (Pass 3): Mirror-frozen Aurora Reflection Pond with snow berms,
     skate scratches, south timber entry dock & lumilyhty snow lanterns;
     diagonal glowing Arctic Circle 66°32'N line, 5 illuminated frosted-blue
     pillars with catenary fairy-light cables; warm amber & frost-cyan light
     pools; pine needles & frost sparkles
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const hash = PC.MathUtils.hash2D;
  const round = Math.round;
  const floor = Math.floor;
  const sqrt = Math.sqrt;
  const sin = Math.sin;
  const cos = Math.cos;

  const W = 1280;
  const H = 720;

  // Hoisted palette constants (Zero-GC, no rgba()/hsla() strings)
  const PAL = {
    snowHi: '#e6f1fc',
    snowCrest: '#cedff2',
    snowBase: '#abc2df',
    snowMid: '#94b0d2',
    snowDeep: '#7c99be',
    snowHollow: '#6c89b0',
    snowShade: '#5d7aa1',
    snowRimDark: '#476185',

    stoneInk: '#283344',
    stoneDark: '#435166',
    stoneMid: '#58677e',
    stoneLight: '#708096',
    stoneWarm: '#6d6c75',
    stoneFrost: '#9ab4cf',

    woodDark: '#402920',
    woodMid: '#5c3c2e',
    woodLight: '#78503d',
    woodHi: '#8f634c',
    woodFrost: '#c4d6e8',

    arcCurbDark: '#28364a',
    arcCurbMid: '#41536b',
    arcCurbHi: '#667e9c',
    arcHalo: '#2ba9d9',
    arcMid: '#5cd6ff',
    arcCore: '#8cf3ff',
    arcHot: '#ccf9ff',

    brassDark: '#8c6228',
    brassMid: '#c79544',
    brassHi: '#f0ca75',

    cableDark: '#1e2736',
    fairyWarm: '#ffe499',
    fairyGold: '#ffbe55',
    fairyCyan: '#8cf3ff',

    iceAbyss: '#0d263b',
    iceDeep: '#143652',
    iceMid: '#1f5475',
    iceLight: '#2f7894',
    iceSheen: '#499cb3',
    iceScratch: '#7cbcd4',
    iceRimShade: '#6a85a8',

    auroraGreen: '#2dd49a',
    auroraTeal: '#35c7d4',
    auroraViolet: '#8b6be0',

    warmAmber: '#ffae42',
    warmGold: '#ffd87a',
    warmSoft: '#ffebad',
    fireOrange: '#ff7828',

    pineDark: '#243d33',
    pineLight: '#335445',
    sparkle: '#f2f9ff'
  };

  // Fixed spatial coordinates
  const SQUARE_CX = 632;
  const SQUARE_CY = 588;
  const SQUARE_RX = 124;
  const SQUARE_RY = 46;

  const POND_CX = 1026;
  const POND_CY = 574;
  const POND_RX = 114;
  const POND_RY = 44;

  const ARC_X0 = 316;
  const ARC_Y0 = 444;
  const ARC_X1 = 884;
  const ARC_Y1 = 536;

  const PILLARS = [
    [340, 448],
    [472, 470],
    [604, 492],
    [736, 514],
    [868, 534]
  ];

  // Glowing ice-shell lumilyhty snow lanterns framing the frozen pond berm
  const POND_LANTERNS = [
    [912, 558],
    [940, 530],
    [1002, 524],
    [1078, 528],
    [1138, 556],
    [1134, 594],
    [1082, 616],
    [946, 612]
  ];

  // Custom degree glyph because engine PixelFont doesn't include '°'
  const DEGREE_GLYPHS = {
    '°': ['##', '##', '..', '..', '..']
  };

  // Helper: organic curved snow horizon top edge (no ruler-straight seam)
  function snowTopY(x) {
    return round(
      392 +
      sin(x * 0.0068 + 0.4) * 5 +
      cos(x * 0.017 - 0.8) * 3 +
      sin(x * 0.039) * 1.5
    );
  }

  // Helper: soft quadratic Bezier sampler
  function sampleQuad(p0x, p0y, cpx, cpy, p1x, p1y, steps, out) {
    out.length = 0;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const mt = 1 - t;
      out.push([
        round(mt * mt * p0x + 2 * mt * t * cpx + t * t * p1x),
        round(mt * mt * p0y + 2 * mt * t * cpy + t * t * p1y)
      ]);
    }
    return out;
  }

  // Helper: solid integer-pixel ellipse fill with optional alpha
  function fillEllipse(ctx, cx, cy, rx, ry, color, alpha) {
    if (alpha !== undefined) ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    const iry = round(ry);
    const rx2 = rx;
    for (let dy = -iry; dy <= iry; dy++) {
      const ratio = dy / ry;
      const inside = 1 - ratio * ratio;
      if (inside <= 0) continue;
      const span = floor(rx2 * sqrt(inside));
      if (span >= 0) {
        ctx.fillRect(round(cx - span), round(cy + dy), span * 2 + 1, 1);
      }
    }
    if (alpha !== undefined) ctx.globalAlpha = 1;
  }

  // Helper: paint one swept stone path along polyline points
  function drawSweptStonePath(ctx, g, pts, halfWidth) {
    const len = pts.length;
    // Outer soft snow-shaded berm edge
    for (let i = 0; i < len; i++) {
      const x = pts[i][0];
      const y = pts[i][1];
      const rx = halfWidth + 6;
      const ry = round((halfWidth + 6) * 0.42);
      fillEllipse(ctx, x, y + 2, rx, ry, PAL.snowHollow);
      fillEllipse(ctx, x, y - 1, rx, ry - 1, PAL.snowCrest);
    }
    // Dark recessed curb bed
    for (let i = 0; i < len; i++) {
      const x = pts[i][0];
      const y = pts[i][1];
      const rx = halfWidth + 1;
      const ry = round((halfWidth + 1) * 0.40);
      fillEllipse(ctx, x, y, rx, ry, PAL.stoneInk);
    }
    // Main warm-slate flagstone body
    for (let i = 0; i < len; i++) {
      const x = pts[i][0];
      const y = pts[i][1];
      const rx = halfWidth - 1;
      const ry = round((halfWidth - 1) * 0.38);
      fillEllipse(ctx, x, y, rx, ry, PAL.stoneMid);
    }
    // Individual flagstone pavers scattered deterministically along path
    for (let i = 0; i < len; i++) {
      const x = pts[i][0];
      const y = pts[i][1];
      const count = 3 + floor(halfWidth / 9);
      for (let k = 0; k < count; k++) {
        const h1 = hash(x * 0.7 + k * 13, y * 0.7 + i * 7);
        const h2 = hash(x * 1.1 + k * 5, y * 0.9 + i * 11);
        const ox = round((h1 - 0.5) * halfWidth * 1.55);
        const oy = round((h2 - 0.5) * halfWidth * 0.52);
        const pw = 6 + (floor(h1 * 5) | 0);
        const ph = 3 + (floor(h2 * 2) | 0);
        const col = h1 > 0.72
          ? PAL.stoneFrost
          : (h2 > 0.58 ? PAL.stoneLight : (h1 > 0.34 ? PAL.stoneWarm : PAL.stoneDark));
        g.rect(x + ox - (pw >> 1), y + oy - (ph >> 1), pw, ph, col);
        if (h2 > 0.5) {
          g.rect(x + ox - (pw >> 1), y + oy + (ph >> 1), pw, 1, PAL.stoneInk);
        }
      }
    }
    // Organic snowbank encroachments along path shoulders
    for (let i = 0; i < len; i += 2) {
      const x = pts[i][0];
      const y = pts[i][1];
      const prev = pts[i > 0 ? i - 1 : i];
      const next = pts[i < len - 1 ? i + 1 : i];
      const dx = next[0] - prev[0];
      const dy = next[1] - prev[1];
      const mag = sqrt(dx * dx + dy * dy) || 1;
      const nx = -dy / mag;
      const ny = dx / mag;
      const h = hash(x, y + 19);
      const off = halfWidth + 2 + floor(h * 3);
      const side = (i & 2) ? 1 : -1;
      const bx = round(x + nx * off * side);
      const by = round(y + ny * off * 0.52 * side);
      fillEllipse(ctx, bx, by + 2, 7 + floor(h * 4), 3, PAL.snowHollow);
      fillEllipse(ctx, bx, by, 7 + floor(h * 4), 3, PAL.snowCrest);
      g.rect(bx - 3, by - 2, 6, 1, PAL.snowHi);
    }
  }

  // Helper: fill a solid integer-pixel 8-sided foreshortened octagon polygon
  function makeOctagonPts(cx, cy, rx, ry, cutX, cutY) {
    const x0 = cx - rx;
    const x1 = cx + rx;
    const y0 = cy - ry;
    const y1 = cy + ry;
    return [
      [round(x0 + cutX), round(y0)],
      [round(x1 - cutX), round(y0)],
      [round(x1), round(y0 + cutY)],
      [round(x1), round(y1 - cutY)],
      [round(x1 - cutX), round(y1)],
      [round(x0 + cutX), round(y1)],
      [round(x0), round(y1 - cutY)],
      [round(x0), round(y0 + cutY)]
    ];
  }

  // Helper: solid continuous timber walkway bridge with crisp side rails & tight planks
  function drawSolidTimberWalkway(ctx, g, x0, y0, x1, y1, halfWidth) {
    const dx = x1 - x0;
    const dy = y1 - y0;
    const steps = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dy))));
    const mag = sqrt(dx * dx + dy * dy) || 1;
    const nx = -dy / mag;
    const ny = dx / mag;

    // Soft snow cradle beneath walkway
    for (let i = 0; i <= steps; i += 2) {
      const t = i / steps;
      const cx = x0 + dx * t;
      const cy = y0 + dy * t;
      fillEllipse(ctx, cx, cy + 2, halfWidth + 5, 5, PAL.snowHollow);
      fillEllipse(ctx, cx, cy, halfWidth + 3, 4, PAL.snowMid);
    }

    // Solid cedar base fill (zero gaps between planks!)
    const lx0 = round(x0 - nx * halfWidth);
    const ly0 = round(y0 - ny * halfWidth * 0.56);
    const rx0 = round(x0 + nx * halfWidth);
    const ry0 = round(y0 + ny * halfWidth * 0.56);
    const lx1 = round(x1 - nx * halfWidth);
    const ly1 = round(y1 - ny * halfWidth * 0.56);
    const rx1 = round(x1 + nx * halfWidth);
    const ry1 = round(y1 + ny * halfWidth * 0.56);

    // Front/bottom timber skirt for 3D deck thickness
    g.poly([
      [lx0, ly0 + 4], [rx0, ry0 + 4],
      [rx1, ry1 + 4], [lx1, ly1 + 4]
    ], PAL.woodDark);
    g.poly([
      [lx0, ly0], [rx0, ry0],
      [rx1, ry1], [lx1, ry1]
    ], PAL.woodMid);

    // Tight perpendicular plank seam lines every 4px
    const plankCount = Math.max(4, floor(mag / 4));
    for (let i = 0; i <= plankCount; i++) {
      const t = i / plankCount;
      const cx = x0 + dx * t;
      const cy = y0 + dy * t;
      const plx = round(cx - nx * (halfWidth - 1));
      const ply = round(cy - ny * (halfWidth - 1) * 0.56);
      const prx = round(cx + nx * (halfWidth - 1));
      const pry = round(cy + ny * (halfWidth - 1) * 0.56);
      const h = hash(cx, cy + 17);
      if (i % 2 === 0) {
        g.line(plx, ply, prx, pry, PAL.woodDark, 1);
      } else {
        g.line(plx, ply, prx, pry, h > 0.5 ? PAL.woodLight : PAL.woodHi, 1);
      }
      // Subtle snow dusting right along outer edges only
      if (h > 0.72) {
        g.rect(plx - 1, ply, 2, 1, PAL.woodFrost);
        g.rect(prx - 1, pry, 2, 1, PAL.woodFrost);
      }
    }

    // Crisp dark-timber side curb rails
    g.line(lx0, ly0, lx1, ly1, PAL.woodDark, 2);
    g.line(rx0, ry0, rx1, ry1, PAL.woodDark, 2);
    g.line(lx0, ly0 - 1, lx1, ly1 - 1, PAL.woodHi, 1);
    g.line(rx0, ry0 - 1, rx1, ry1 - 1, PAL.woodHi, 1);
  }

  // Helper: solid continuous 3/4 foreshortened wooden promenade deck around Frozen Pond
  function drawPondPromenadeDeck(ctx, g) {
    const cx = POND_CX;
    const cy = POND_CY;
    const outerRx = POND_RX + 36;
    const outerRy = POND_RY + 22;

    // Soft outer snow embankment cradling the raised promenade
    fillEllipse(ctx, cx, cy + 6, outerRx + 10, outerRy + 7, PAL.snowHollow);
    fillEllipse(ctx, cx, cy + 2, outerRx + 7, outerRy + 5, PAL.snowCrest);

    // Outer dark-timber vertical rim skirt (gives true 3D raised deck thickness)
    fillEllipse(ctx, cx, cy + 5, outerRx + 2, outerRy + 2, PAL.woodDark);
    fillEllipse(ctx, cx, cy + 2, outerRx + 2, outerRy + 2, PAL.stoneInk);

    // Solid warm cedar oval deck surface (ZERO wide gaps or spokes!)
    fillEllipse(ctx, cx, cy, outerRx, outerRy, PAL.woodMid);
    fillEllipse(ctx, cx, cy - 1, outerRx - 3, outerRy - 2, PAL.woodLight);

    // Tight horizontal cedar plank seam lines clipped strictly to the deck ellipse
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(cx, cy, outerRx - 2, outerRy - 2, 0, 0, Math.PI * 2);
    ctx.clip();

    for (let y = cy - outerRy; y <= cy + outerRy; y += 5) {
      const h = hash(cx, y * 1.3);
      ctx.fillStyle = PAL.woodDark;
      ctx.fillRect(cx - outerRx, y, outerRx * 2, 1);
      ctx.fillStyle = h > 0.55 ? PAL.woodHi : PAL.woodMid;
      ctx.fillRect(cx - outerRx, y + 1, outerRx * 2, 1);
      // Staggered butt-joint seams for realistic timber boardwalk look
      const offset = ((y / 5) & 1) ? 16 : 0;
      for (let x = cx - outerRx + offset; x < cx + outerRx; x += 34) {
        if (hash(x, y) > 0.25) {
          ctx.fillStyle = PAL.woodDark;
          ctx.fillRect(x, y + 1, 1, 4);
        }
      }
    }

    // Subtle frosted plank dusting hugging the very outer promenade rim
    ctx.globalAlpha = 0.35;
    for (let deg = 0; deg < 360; deg += 4) {
      const rad = deg * (Math.PI / 180);
      const px = round(cx + cos(rad) * (outerRx - 4));
      const py = round(cy + sin(rad) * (outerRy - 3));
      if (hash(px, py) > 0.38) {
        ctx.fillStyle = PAL.woodFrost;
        ctx.fillRect(px - 2, py - 1, 4, 2);
      }
    }
    ctx.restore();
    ctx.globalAlpha = 1;

    // Crisp outer rim highlight bevel on north edge & shadow on south edge
    for (let deg = 0; deg < 360; deg += 2) {
      const rad = deg * (Math.PI / 180);
      const px = round(cx + cos(rad) * (outerRx - 1));
      const py = round(cy + sin(rad) * (outerRy - 1));
      g.rect(px, py, 2, 1, deg > 180 ? PAL.woodHi : PAL.woodDark);
    }

    // Inner dark-stone curb collar framing the pond berm cavity
    fillEllipse(ctx, cx, cy + 1, POND_RX + 16, POND_RY + 11, PAL.stoneInk);
    fillEllipse(ctx, cx, cy, POND_RX + 14, POND_RY + 9, PAL.stoneMid);
    fillEllipse(ctx, cx, cy, POND_RX + 12, POND_RY + 8, PAL.snowBase);
  }

  // Helper: Festive snow-rimmed octagonal timber-and-slate Christmas Market Terrace
  function drawSantaSquareCompass(ctx, g) {
    const cx = SQUARE_CX;
    const cy = SQUARE_CY;
    const rx = SQUARE_RX + 8;
    const ry = SQUARE_RY + 2;
    const cutX = 38;
    const cutY = 14;

    // Soft outer snowbank cushion hugging all 8 sides
    g.poly(makeOctagonPts(cx, cy + 5, rx + 11, ry + 7, cutX + 4, cutY + 3), PAL.snowHollow);
    g.poly(makeOctagonPts(cx, cy + 1, rx + 9, ry + 5, cutX + 3, cutY + 2), PAL.snowCrest);

    // Raised terrace front/south stone & timber curb skirt (3D height)
    g.poly(makeOctagonPts(cx, cy + 5, rx + 2, ry + 2, cutX + 1, cutY + 1), PAL.stoneInk);
    g.poly(makeOctagonPts(cx, cy + 3, rx + 2, ry + 2, cutX + 1, cutY + 1), PAL.woodDark);

    // Outer beveled slate terrace perimeter
    const outerPts = makeOctagonPts(cx, cy, rx, ry, cutX, cutY);
    g.poly(outerPts, PAL.stoneInk);
    g.poly(makeOctagonPts(cx, cy, rx - 2, ry - 1, cutX - 1, cutY - 1), PAL.woodMid);
    g.poly(makeOctagonPts(cx, cy, rx - 7, ry - 4, cutX - 3, cutY - 2), PAL.stoneInk);

    // Interior warm-slate tiled courtyard clipped strictly inside octagon
    const innerPts = makeOctagonPts(cx, cy, rx - 8, ry - 5, cutX - 4, cutY - 2);
    g.poly(innerPts, PAL.stoneDark);

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(innerPts[0][0], innerPts[0][1]);
    for (let i = 1; i < innerPts.length; i++) ctx.lineTo(innerPts[i][0], innerPts[i][1]);
    ctx.closePath();
    ctx.clip();

    // Alternating ashlar slate paver grid (distinctly architectural, non-circular)
    for (let y = cy - ry; y <= cy + ry; y += 6) {
      const rowOff = ((y / 6) & 1) ? 8 : 0;
      for (let x = cx - rx + rowOff; x <= cx + rx; x += 16) {
        const h = hash(x * 0.7, y * 1.1);
        const col = h > 0.76
          ? PAL.stoneFrost
          : (h > 0.45 ? PAL.stoneWarm : (h > 0.2 ? PAL.stoneMid : PAL.stoneLight));
        g.rect(x, y, 15, 5, col);
        g.rect(x, y + 5, 16, 1, PAL.stoneInk);
        g.rect(x + 15, y, 1, 6, PAL.stoneInk);
        if (h > 0.62) g.rect(x + 1, y, 13, 1, PAL.stoneFrost);
      }
    }

    // Inlaid dark-cedar & frost-stone 8-point compass star rays to the 8 vertices
    for (let k = 0; k < 8; k++) {
      const vx = innerPts[k][0];
      const vy = innerPts[k][1];
      g.line(cx, cy, vx, vy, PAL.woodDark, 3);
      g.line(cx, cy, vx, vy, (k & 1) ? PAL.stoneFrost : PAL.woodHi, 1);
    }

    // Inner framed octagonal stone apron around the tree base
    g.poly(makeOctagonPts(cx, cy, 48, 19, 14, 6), PAL.stoneInk);
    g.poly(makeOctagonPts(cx, cy, 46, 17, 13, 5), PAL.woodMid);
    g.poly(makeOctagonPts(cx, cy, 41, 14, 12, 4), PAL.stoneWarm);

    ctx.restore();
    ctx.globalAlpha = 1;

    // Festive snow drifts, corner bollards, mini amber lanterns & evergreen swags
    for (let i = 0; i < outerPts.length; i++) {
      const px = outerPts[i][0];
      const py = outerPts[i][1];
      // Snow caps on upper/corner vertices
      fillEllipse(ctx, px, py + 1, 6, 3, PAL.snowHollow);
      fillEllipse(ctx, px, py - 1, 6, 3, PAL.snowCrest);
      // Low carved wooden corner bollard with frost cap
      g.frame(px - 2, py - 7, 5, 8, PAL.woodLight, PAL.woodDark);
      g.rect(px - 2, py - 9, 5, 2, PAL.snowHi);
      // Tiny glowing amber brass lantern perched beside bollard cap
      fillEllipse(ctx, px, py - 10, 6, 4, PAL.warmAmber, 0.14);
      g.rect(px - 1, py - 12, 3, 3, PAL.warmGold);
      g.rect(px, py - 11, 1, 1, PAL.warmSoft);
      // Evergreen pine swag tucked along bollard collar with tiny crimson bow
      g.rect(px - 4, py - 5, 9, 2, PAL.pineLight);
      g.rect(px - 3, py - 4, 7, 1, PAL.pineDark);
      g.rect(px - 1, py - 5, 2, 2, '#c42b2b');
    }

    // Central raised octagonal timber plinth collar under Giant Christmas Tree
    g.poly(makeOctagonPts(cx, cy + 1, 26, 10, 8, 3), PAL.stoneInk);
    g.poly(makeOctagonPts(cx, cy, 24, 9, 7, 3), PAL.woodMid);
    g.poly(makeOctagonPts(cx, cy - 1, 19, 7, 6, 2), PAL.snowCrest);
    g.poly(makeOctagonPts(cx, cy - 1, 12, 4, 4, 1), PAL.snowHi);
  }

  // Helper: subtle boot footprint trail winding along snow edges
  function drawFootprints(g, x0, y0, x1, y1, count) {
    const dx = x1 - x0;
    const dy = y1 - y0;
    const mag = sqrt(dx * dx + dy * dy) || 1;
    const nx = -dy / mag;
    const ny = dx / mag;
    for (let i = 0; i < count; i++) {
      const t = i / Math.max(1, count - 1);
      const side = (i & 1) ? 1 : -1;
      const px = round(x0 + dx * t + nx * side * 3);
      const py = round(y0 + dy * t + ny * side * 2);
      g.rect(px, py, 2, 2, PAL.snowShade);
      g.rect(px, py - 1, 2, 1, PAL.snowCrest);
    }
  }

  /* ========================================================================
     STAGE A — Curved Arctic Snow-Bowl Ground & Swept Paths (pre-Pass 2)
     ======================================================================== */
  function drawSnowBowlGround(ctx, g) {
    // 1. Undulating snow-bowl silhouette (zero horizontal cut behind Pass 2)
    ctx.fillStyle = PAL.snowBase;
    for (let x = 0; x < W; x += 2) {
      const top = snowTopY(x);
      ctx.fillRect(x, top, 2, H - top);
    }

    // Soft moonlit crest rim along top snow edge where forest meets village
    for (let x = 0; x < W; x += 2) {
      const top = snowTopY(x);
      g.rect(x, top, 2, 2, PAL.snowCrest);
      g.rect(x, top + 2, 2, 2, PAL.snowMid);
    }

    // 2. Smooth curving snowdrift contour washes (zero isolated flat grey ovals)
    for (let band = 0; band < 7; band++) {
      const baseY = 408 + band * 44;
      for (let x = 0; x < W; x += 4) {
        const wave = sin(x * 0.0062 + band * 1.15) * 14 + cos(x * 0.015 - band * 0.7) * 6;
        const wy = round(baseY + wave);
        if (wy > H - 4) continue;
        // Soft crest band blending down into mid snow tone
        const bandH = 12 + (band % 3) * 4;
        ctx.globalAlpha = 0.28;
        ctx.fillStyle = (band & 1) ? PAL.snowMid : PAL.snowCrest;
        ctx.fillRect(x, wy, 4, bandH);
        ctx.globalAlpha = 0.16;
        ctx.fillStyle = PAL.snowHi;
        ctx.fillRect(x, wy, 4, 2);
        if ((band & 1) === 1) {
          ctx.globalAlpha = 0.14;
          ctx.fillStyle = PAL.snowHollow;
          ctx.fillRect(x, wy + bandH - 2, 4, 3);
        }
      }
    }
    ctx.globalAlpha = 1;

    // Subtle moonlit foreground bowl corner deepening (continuous horizontal gradient steps)
    for (let y = 636; y < H; y += 6) {
      const frac = (y - 636) / (H - 636);
      ctx.globalAlpha = 0.08 + frac * 0.16;
      ctx.fillStyle = PAL.snowMid;
      ctx.fillRect(0, y, W, 6);
    }
    ctx.globalAlpha = 1;

    // Subtle ordered 2px snow-grain stippling (tactile pixel texture)
    for (let y = 404; y < H; y += 8) {
      for (let x = 4; x < W; x += 12) {
        const h = hash(x * 0.5, y * 0.5);
        if (h > 0.78) {
          g.rect(x, y, 2, 2, PAL.snowCrest);
        } else if (h < 0.16) {
          g.rect(x, y + 1, 2, 1, PAL.snowHollow);
        }
      }
    }

    // 3. Swept stone-and-timber village paths
    const buf = [];

    // North village connector behind Arctic Circle pillars
    sampleQuad(120, 444, 480, 466, 860, 498, 56, buf);
    drawSweptStonePath(ctx, g, buf, 18);

    // West Elf Market curving lane: SANTA POST -> Market -> South Square approach
    sampleQuad(110, 434, 96, 520, 210, 586, 40, buf);
    drawSweptStonePath(ctx, g, buf, 22);

    sampleQuad(210, 586, 360, 622, 514, 594, 40, buf);
    drawSweptStonePath(ctx, g, buf, 20);

    // Secondary branch into West Elf Market stalls & firepit court
    sampleQuad(220, 580, 278, 628, 304, 668, 22, buf);
    drawSweptStonePath(ctx, g, buf, 18);

    // Central Square to East Pond boardwalk link
    sampleQuad(750, 592, 824, 590, 892, 578, 24, buf);
    drawSweptStonePath(ctx, g, buf, 18);

    // North-east approach toward Husky Park & Sámi Kota
    sampleQuad(856, 496, 980, 474, 1146, 476, 38, buf);
    drawSweptStonePath(ctx, g, buf, 17);

    // Upper-west courtyard branch to IGLOO VILLAGE & ICE BAR
    sampleQuad(270, 452, 306, 434, 326, 418, 18, buf);
    drawSweptStonePath(ctx, g, buf, 16);
    sampleQuad(326, 424, 378, 422, 418, 412, 18, buf);
    drawSweptStonePath(ctx, g, buf, 15);

    // SANTA CLAUS Office east wing link -> ROOSEVELT -> SAMI KOTA
    sampleQuad(716, 444, 774, 434, 826, 422, 20, buf);
    drawSweptStonePath(ctx, g, buf, 15);
    sampleQuad(826, 426, 892, 434, 954, 432, 22, buf);
    drawSweptStonePath(ctx, g, buf, 14);

    // Dedicated groomed packed-snow Santa Sleigh-Bus Boulevard (y = 670..704)
    drawSleighBusBoulevard(ctx, g);

    // SANTA CLAUS Office welcome forecourt apron & crimson-gold carpet runner
    drawSantaOfficeForecourt(ctx, g);

    // SAMI KOTA cozy timber hearth apron
    drawKotaHearthApron(ctx, g);

    // 4. Solid continuous 3/4 wooden promenade deck around the Frozen Pond
    drawPondPromenadeDeck(ctx, g);

    // Solid timber approach walkways flush against the swept stone path
    drawSolidTimberWalkway(ctx, g, 1004, 476, 1018, 514, 15);
    drawSolidTimberWalkway(ctx, g, 1114, 516, 1134, 478, 12);

    // 5. Festive snow-rimmed octagonal timber-and-slate Christmas Market Terrace
    drawSantaSquareCompass(ctx, g);

    // 6. Boot footprint trails in fresh snow
    drawFootprints(g, 388, 498, 488, 548, 10);
    drawFootprints(g, 772, 542, 874, 548, 9);
    drawFootprints(g, 434, 636, 558, 638, 11);
    drawFootprints(g, 1184, 544, 1226, 594, 7);
    drawFootprints(g, 148, 622, 232, 658, 8);

    // 7. Cozy background Lapland fences, firewood, skis & parked dogsled
    drawVillageMicroProps(ctx, g);
  }

  // Helper: snow-capped rustic timber fence span strictly in non-walkable margins
  function drawSnowFence(g, x0, x1, y) {
    const step = 12;
    g.rect(x0, y - 8, x1 - x0, 2, PAL.woodMid);
    g.rect(x0, y - 4, x1 - x0, 2, PAL.woodDark);
    g.rect(x0, y - 9, x1 - x0, 1, PAL.snowCrest);
    for (let px = x0; px <= x1; px += step) {
      g.frame(px - 1, y - 12, 4, 13, PAL.woodLight, PAL.woodDark);
      g.rect(px - 1, y - 13, 4, 2, PAL.snowHi);
    }
  }

  function drawFirewoodAndSkis(g, x, y, withSkis) {
    // Stacked round birch firewood pile tucked cleanly against cabin wall
    g.rect(x - 1, y - 7, 16, 8, PAL.woodDark);
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 4; c++) {
        const lx = x + c * 4;
        const ly = y - 6 + r * 3;
        g.rect(lx, ly, 3, 3, '#c7b8a3');
        g.rect(lx + 1, ly + 1, 1, 1, '#5e4332');
      }
    }
    g.rect(x - 1, y - 8, 16, 2, PAL.snowHi);
    if (withSkis) {
      // Leaning pair of vintage wooden Nordic cross-country skis
      g.rect(x + 17, y - 18, 2, 18, '#8a4c2d');
      g.rect(x + 17, y - 20, 2, 2, '#c42b2b');
      g.rect(x + 21, y - 16, 2, 16, '#a6683a');
      g.rect(x + 21, y - 18, 2, 2, '#1f5e46');
    }
  }

  // Dedicated full-width groomed snow boulevard for the long Passenger Santa Sleigh-Bus
  function drawSleighBusBoulevard(ctx, g) {
    // Low sculpted north & south snow-bank berms
    g.rect(0, 667, W, 3, PAL.snowCrest);
    g.rect(0, 668, W, 2, PAL.snowHi);
    g.rect(0, 704, W, 4, PAL.snowDeep);
    g.rect(0, 705, W, 2, PAL.snowCrest);

    // Soft packed-snow road bed (moonlit contrast, zero harsh black asphalt)
    g.rect(0, 670, W, 34, PAL.snowBase);
    ctx.globalAlpha = 0.42;
    ctx.fillStyle = PAL.snowCrest;
    ctx.fillRect(0, 672, W, 30);
    ctx.globalAlpha = 0.22;
    ctx.fillStyle = PAL.snowMid;
    ctx.fillRect(0, 670, W, 6);
    ctx.fillRect(0, 698, W, 6);
    ctx.globalAlpha = 1;

    // Subtle groomed corduroy snow texture
    for (let x = 0; x < W; x += 6) {
      const h = hash(x * 0.4, 688);
      if (h > 0.62) g.rect(x, 676 + ((x >> 2) & 3) * 6, 4, 1, PAL.snowHi);
    }

    // Twin continuous steel-runner sleigh tracks
    const trackYs = [682, 694];
    for (let i = 0; i < trackYs.length; i++) {
      const ty = trackYs[i];
      ctx.globalAlpha = 0.48;
      ctx.fillStyle = PAL.snowShade;
      ctx.fillRect(0, ty, W, 2);
      ctx.globalAlpha = 0.62;
      ctx.fillStyle = PAL.snowHi;
      ctx.fillRect(0, ty - 1, W, 1);
    }
    ctx.globalAlpha = 1;

    // Low red-and-white Nordic wooden route markers lining the far south shoulder
    for (let mx = 74; mx < W; mx += 140) {
      g.frame(mx, 704, 4, 11, '#b82830', PAL.woodDark);
      g.rect(mx + 1, 707, 2, 3, '#f7fbff');
      g.rect(mx, 703, 4, 2, PAL.snowHi);
    }
  }

  // Swept stone forecourt & crimson-gold carpet runner for SANTA CLAUS Office
  function drawSantaOfficeForecourt(ctx, g) {
    g.frame(548, 420, 168, 42, PAL.stoneMid, PAL.stoneInk);
    for (let y = 424; y < 458; y += 6) {
      for (let x = 552; x < 712; x += 12) {
        const off = ((y >> 2) & 1) ? 5 : 0;
        g.rect(x + off, y, Math.min(10, 712 - (x + off)), 4, hash(x, y) > 0.45 ? PAL.stoneLight : PAL.stoneWarm);
      }
    }
    // Snow rim softening left/right apron edges
    g.rect(546, 420, 4, 42, PAL.snowCrest);
    g.rect(714, 420, 4, 42, PAL.snowCrest);

    // Crimson-and-gold festive welcome carpet runner extending from double doors
    g.frame(617, 420, 30, 36, '#9c1c26', PAL.woodDark);
    g.rect(620, 421, 24, 34, '#c42b2b');
    g.rect(621, 421, 2, 34, '#f2c14e');
    g.rect(641, 421, 2, 34, '#f2c14e');
    g.rect(617, 455, 30, 2, '#f2c14e');

    // 4 candy-cane bollards with red velvet swag ropes
    const bx = [612, 652];
    const by = [428, 452];
    for (let side = 0; side < 2; side++) {
      // Rope connecting north to south bollard
      g.rect(bx[side] + 1, by[0] - 4, 1, by[1] - by[0], '#b8242c');
      for (let j = 0; j < 2; j++) {
        const px = bx[side];
        const py = by[j];
        g.frame(px - 1, py - 9, 5, 10, '#f7fbff', PAL.woodDark);
        g.rect(px, py - 8, 3, 2, '#c42b2b');
        g.rect(px, py - 4, 3, 2, '#c42b2b');
        g.rect(px - 1, py - 11, 5, 2, '#f2c14e');
      }
    }
  }

  function drawKotaHearthApron(ctx, g) {
    g.frame(918, 424, 72, 20, PAL.woodMid, PAL.woodDark);
    for (let px = 922; px < 988; px += 8) {
      g.rect(px, 426, 6, 16, PAL.woodLight);
      g.rect(px, 426, 6, 1, PAL.woodHi);
    }
    g.rect(916, 423, 76, 2, PAL.snowCrest);
  }

  function drawVillageMicroProps(ctx, g) {
    // Snow-capped timber fences between village districts
    drawSnowFence(g, 224, 256, 422);
    drawSnowFence(g, 876, 904, 420);
    drawSnowFence(g, 1236, 1272, 548);

    // Stacked birch firewood & leaning skis beside ROOSEVELT & SAMI KOTA
    drawFirewoodAndSkis(g, 774, 412, true);
    drawFirewoodAndSkis(g, 998, 422, false);

    // Frosty snow-block Ice Bench nook tucked beside ICE BAR approach
    const ix = 354, iy = 424;
    fillEllipse(ctx, ix + 14, iy + 2, 16, 4, PAL.snowRimDark, 0.32);
    g.frame(ix, iy - 7, 28, 7, PAL.arcMid, PAL.arcCurbDark);
    g.rect(ix + 1, iy - 6, 26, 2, PAL.arcCore);
    g.rect(ix + 2, iy - 3, 24, 2, PAL.arcHalo);
    g.rect(ix + 1, iy - 8, 26, 1, PAL.snowHi);

    // Wooden salmon-smoking rack & barrel beside SALMON smokehouse
    const rx = 1044, ry = 426;
    g.frame(rx, ry - 15, 3, 15, PAL.woodLight, PAL.woodDark);
    g.frame(rx + 18, ry - 15, 3, 15, PAL.woodLight, PAL.woodDark);
    g.rect(rx - 1, ry - 14, 23, 2, PAL.woodMid);
    g.rect(rx - 1, ry - 15, 23, 1, PAL.snowHi);
    g.rect(rx + 5, ry - 11, 3, 7, '#d97648');
    g.rect(rx + 11, ry - 11, 3, 7, '#c76438');
    g.frame(rx + 23, ry - 10, 8, 10, '#6e4226', PAL.woodDark);
    g.rect(rx + 23, ry - 11, 8, 2, PAL.snowHi);

    // Parked rustic wooden Lapland dogsled beside Husky Park gate (strictly clear of paths/NPCs)
    const sx = 1068, sy = 456;
    fillEllipse(ctx, sx + 14, sy + 2, 17, 4, PAL.snowRimDark, 0.35);
    g.rect(sx, sy - 1, 28, 2, '#8c6228');
    g.rect(sx + 26, sy - 3, 3, 2, '#c79544');
    g.rect(sx + 6, sy - 5, 2, 5, PAL.woodDark);
    g.rect(sx + 20, sy - 5, 2, 5, PAL.woodDark);
    g.frame(sx + 2, sy - 10, 20, 6, '#784830', PAL.woodDark);
    g.rect(sx + 4, sy - 12, 10, 3, '#b8242c');
    g.rect(sx + 1, sy - 14, 2, 13, PAL.woodDark);
    g.rect(sx + 0, sy - 15, 5, 2, '#c79544');
    g.rect(sx + 5, sy - 10, 14, 1, PAL.snowHi);
  }

  /* ========================================================================
     STAGE B — Frozen Pond, Arctic Circle Line & Pillars, Light Pools (Pass 3)
     ======================================================================== */
  function drawLumilyhty(ctx, g, x, y) {
    // Grounded warm polar-night candle glow shimmering on twilight snow
    fillEllipse(ctx, x, y + 1, 16, 6, PAL.warmAmber, 0.14);
    fillEllipse(ctx, x, y, 8, 3, PAL.warmGold, 0.22);

    // Low stone plinth collar & crisp contact shadow anchoring lantern to berm
    fillEllipse(ctx, x, y + 3, 6, 2, PAL.snowRimDark, 0.48);
    g.rect(x - 5, y + 1, 10, 2, PAL.arcCurbDark);
    g.rect(x - 4, y + 1, 8, 1, PAL.arcCurbMid);

    // Stacked icy snowball lantern shell
    g.rect(x - 4, y - 3, 8, 4, PAL.snowMid);
    g.rect(x - 3, y - 5, 6, 5, PAL.snowCrest);
    g.rect(x - 2, y - 6, 4, 2, PAL.snowHi);
    g.rect(x - 5, y - 1, 10, 2, PAL.snowBase);

    // Glowing warm candle core visible through ice gap
    g.rect(x - 2, y - 2, 4, 3, PAL.warmAmber);
    g.rect(x - 1, y - 2, 2, 2, PAL.warmGold);
    g.rect(x, y - 1, 1, 1, PAL.warmSoft);
  }

  function drawFrozenPond(ctx, g) {
    const cx = POND_CX;
    const cy = POND_CY;
    const rx = POND_RX;
    const ry = POND_RY;

    // Thick pillowy sculpted snow berms surrounding the shore
    fillEllipse(ctx, cx, cy + 4, rx + 14, ry + 10, PAL.snowHollow);
    fillEllipse(ctx, cx, cy + 1, rx + 12, ry + 8, PAL.snowMid);
    fillEllipse(ctx, cx, cy - 1, rx + 9, ry + 6, PAL.snowCrest);
    fillEllipse(ctx, cx, cy - 2, rx + 6, ry + 4, PAL.snowHi);

    // Shaded inner berm wall dropping down to ice surface
    fillEllipse(ctx, cx, cy + 1, rx + 3, ry + 2, PAL.iceRimShade);

    // Deep glacial mirror ice layered cavity
    fillEllipse(ctx, cx, cy + 1, rx, ry, PAL.iceAbyss);
    fillEllipse(ctx, cx, cy + 1, rx - 3, ry - 2, PAL.iceDeep);
    fillEllipse(ctx, cx, cy + 2, rx - 10, ry - 5, PAL.iceMid);
    fillEllipse(ctx, cx + 6, cy + 3, rx - 24, ry - 11, PAL.iceLight);

    // Soft baked aurora reflection curtains clipped cleanly inside pond ellipse
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(cx, cy + 1, rx - 2, ry - 2, 0, 0, Math.PI * 2);
    ctx.clip();

    // Emerald & teal aurora ribbons reflected across the mirror ice
    for (let i = -3; i <= 3; i++) {
      const bandX = cx + i * 26;
      const sway = round(sin(i * 1.1) * 14);
      ctx.globalAlpha = 0.14;
      ctx.fillStyle = (i & 1) ? PAL.auroraTeal : PAL.auroraGreen;
      for (let dy = -ry; dy <= ry; dy += 2) {
        const wave = round(sin(dy * 0.11 + i * 0.9) * 9);
        const w = 14 - Math.abs(i);
        ctx.fillRect(bandX + sway + wave, cy + dy, w, 2);
      }
    }
    // Soft violet northern glow accent near the northern half
    fillEllipse(ctx, cx - 28, cy - 12, 46, 16, PAL.auroraViolet, 0.15);
    fillEllipse(ctx, cx + 34, cy - 8, 38, 14, PAL.auroraGreen, 0.14);

    // Diagonal glassy specular ice sheen bands
    ctx.globalAlpha = 0.16;
    ctx.fillStyle = PAL.iceSheen;
    for (let s = -2; s <= 2; s++) {
      const sx = cx - 44 + s * 38;
      for (let d = 0; d < 62; d += 2) {
        ctx.fillRect(sx + d, cy - 30 + round(d * 0.95), s === 0 ? 12 : 6, 2);
      }
    }

    // Crisp rim frost edge inside the north shore
    ctx.globalAlpha = 0.42;
    for (let deg = 200; deg <= 340; deg += 4) {
      const rad = deg * (Math.PI / 180);
      const px = round(cx + cos(rad) * (rx - 4));
      const py = round(cy + sin(rad) * (ry - 3));
      g.rect(px, py, 3, 2, PAL.arcHot);
    }

    // Delicate 1px spiderweb skate-scratch arcs etched into the ice
    ctx.globalAlpha = 0.46;
    const drawSkateArc = (acx, acy, arx, ary, a0, a1) => {
      const steps = 28;
      for (let i = 0; i < steps; i++) {
        const t = a0 + (a1 - a0) * (i / steps);
        const px = round(acx + cos(t) * arx);
        const py = round(acy + sin(t) * ary);
        ctx.fillStyle = PAL.iceScratch;
        ctx.fillRect(px, py, 1, 1);
      }
    };
    drawSkateArc(cx - 22, cy + 4, 48, 17, 0.2, 2.55);
    drawSkateArc(cx + 16, cy - 2, 54, 18, 3.3, 5.9);
    drawSkateArc(cx - 4, cy + 6, 36, 12, 0.7, 3.8);
    drawSkateArc(cx + 34, cy + 4, 28, 11, 2.1, 5.1);
    drawSkateArc(cx - 46, cy - 2, 24, 9, 4.1, 6.9);
    drawSkateArc(cx + 6, cy + 12, 62, 14, 3.6, 5.7);

    // Subtle crisp bright ice specular glints
    ctx.globalAlpha = 0.65;
    g.rect(cx - 32, cy - 10, 2, 1, PAL.sparkle);
    g.rect(cx + 22, cy + 6, 2, 1, PAL.sparkle);
    g.rect(cx - 8, cy + 14, 1, 1, PAL.arcHot);
    g.rect(cx + 52, cy - 6, 1, 1, PAL.sparkle);

    ctx.restore();
    ctx.globalAlpha = 1;

    // Small wooden entry dock step on the south edge (1026, 616)
    const dx = cx - 20;
    const dy = cy + ry - 2;
    g.rect(dx - 2, dy + 2, 44, 10, PAL.iceRimShade);
    g.frame(dx, dy - 1, 40, 11, PAL.woodMid, PAL.woodDark);
    for (let px = dx + 4; px < dx + 36; px += 6) {
      g.rect(px, dy, 1, 9, PAL.woodDark);
      g.rect(px + 1, dy, 4, 2, PAL.woodHi);
    }
    // Frost rim on leading edge stepping onto the ice
    g.rect(dx + 1, dy - 2, 38, 2, PAL.snowCrest);
    // Two low timber corner bollards with snow caps
    g.frame(dx - 2, dy - 8, 6, 12, PAL.woodLight, PAL.woodDark);
    g.rect(dx - 2, dy - 10, 6, 3, PAL.snowHi);
    g.frame(dx + 36, dy - 8, 6, 12, PAL.woodLight, PAL.woodDark);
    g.rect(dx + 36, dy - 10, 6, 3, PAL.snowHi);

    // Organic glowing ice-shell lumilyhty snow lanterns ringing the pond
    for (let i = 0; i < POND_LANTERNS.length; i++) {
      drawLumilyhty(ctx, g, POND_LANTERNS[i][0], POND_LANTERNS[i][1]);
    }
  }

  function drawArcticCircleLine(ctx, g) {
    const dx = ARC_X1 - ARC_X0;
    const dy = ARC_Y1 - ARC_Y0;
    const steps = Math.max(Math.abs(dx), Math.abs(dy));

    // Soft wide frost-cyan halo bleeding onto surrounding snow
    ctx.globalAlpha = 0.14;
    ctx.fillStyle = PAL.arcHalo;
    for (let i = 0; i <= steps; i += 2) {
      const px = round(ARC_X0 + (dx * i) / steps);
      const py = round(ARC_Y0 + (dy * i) / steps);
      ctx.fillRect(px - 2, py - 9, 4, 18);
    }
    ctx.globalAlpha = 1;

    // Dark slate flanking stone curbing with subtle joint seams
    for (let i = 0; i <= steps; i++) {
      const px = round(ARC_X0 + (dx * i) / steps);
      const py = round(ARC_Y0 + (dy * i) / steps);
      ctx.fillStyle = PAL.arcCurbDark;
      ctx.fillRect(px, py - 6, 1, 13);
      ctx.fillStyle = PAL.arcCurbMid;
      ctx.fillRect(px, py - 5, 1, 2);
      ctx.fillRect(px, py + 4, 1, 2);
      if (i % 18 === 0) {
        ctx.fillStyle = PAL.arcCurbHi;
        ctx.fillRect(px, py - 6, 1, 2);
        ctx.fillStyle = PAL.stoneInk;
        ctx.fillRect(px, py - 4, 1, 2);
        ctx.fillRect(px, py + 4, 1, 2);
      }
    }

    // 7px #2ba9d9 frost halo trough
    for (let i = 0; i <= steps; i++) {
      const px = round(ARC_X0 + (dx * i) / steps);
      const py = round(ARC_Y0 + (dy * i) / steps);
      ctx.fillStyle = PAL.arcHalo;
      ctx.fillRect(px, py - 3, 1, 7);
    }

    // 3px bright #8cf3ff fiber-optic core
    for (let i = 0; i <= steps; i++) {
      const px = round(ARC_X0 + (dx * i) / steps);
      const py = round(ARC_Y0 + (dy * i) / steps);
      ctx.fillStyle = PAL.arcCore;
      ctx.fillRect(px, py - 1, 1, 3);
      if ((i % 7) === 0 || (i % 13) === 0) {
        ctx.fillStyle = PAL.arcHot;
        ctx.fillRect(px, py, 2, 1);
      }
    }

    // Crisp inlaid ground stencil badge reading 66°32'N near (540, 480)
    const bx = 540;
    const by = 480;
    const label = "66°32'N";
    const textW = PC.PixelFont.measureWidth(label, 1, 1, DEGREE_GLYPHS);
    const padX = 5;
    const bw = textW + padX * 2;
    const bh = 11;
    const left = bx - (bw >> 1);
    const top = by - (bh >> 1);
    g.frame(left, top, bw, bh, PAL.arcCurbDark, PAL.arcCurbHi);
    g.rect(left + 1, top + 1, bw - 2, 1, PAL.arcHalo);
    g.rect(left + 1, top + bh - 2, bw - 2, 1, PAL.stoneInk);
    PC.PixelFont.drawText(ctx, label, bx, top + 3, {
      color: PAL.arcHot,
      outlineColor: PAL.arcCurbDark,
      scale: 1,
      align: 'center',
      customGlyphs: DEGREE_GLYPHS
    });
  }

  function drawArcticPillar(ctx, g, x, y, ink) {
    // Soft cyan-ice cast light ellipse on the snow
    fillEllipse(ctx, x, y + 3, 28, 10, PAL.arcHalo, 0.14);
    fillEllipse(ctx, x, y + 2, 16, 6, PAL.arcMid, 0.18);

    // Ground contact shadow
    fillEllipse(ctx, x + 2, y + 3, 12, 4, PAL.snowRimDark, 0.34);

    // Tiered stone pedestal base
    g.frame(x - 10, y - 3, 20, 7, PAL.arcCurbDark, ink);
    g.rect(x - 9, y - 2, 18, 2, PAL.arcCurbHi);
    g.frame(x - 8, y - 11, 16, 9, PAL.arcCurbMid, ink);
    g.rect(x - 7, y - 10, 14, 2, PAL.arcCurbHi);
    // Tiny snow lip hugging base
    g.rect(x - 10, y - 4, 4, 2, PAL.snowCrest);
    g.rect(x + 6, y - 4, 4, 2, PAL.snowCrest);

    // Tall translucent glowing frosted cyan-ice column
    const colTop = y - 56;
    const colH = 45;
    g.frame(x - 6, colTop, 12, colH, PAL.arcHalo, ink);
    g.rect(x - 4, colTop + 1, 8, colH - 2, PAL.arcMid);
    g.rect(x - 2, colTop + 2, 4, colH - 4, PAL.arcCore);
    g.rect(x - 1, colTop + 4, 2, colH - 8, PAL.arcHot);

    // Horizontal frost bands & subtle brass collar rings
    g.rect(x - 7, colTop + 14, 14, 2, PAL.brassDark);
    g.rect(x - 6, colTop + 14, 12, 1, PAL.brassMid);
    g.rect(x - 7, colTop + 30, 14, 2, PAL.brassDark);
    g.rect(x - 6, colTop + 30, 12, 1, PAL.brassMid);

    // Brass capital collar & peaked finial cap
    g.frame(x - 8, colTop - 4, 16, 5, PAL.brassMid, ink);
    g.rect(x - 7, colTop - 3, 14, 1, PAL.brassHi);
    g.frame(x - 6, colTop - 8, 12, 4, PAL.brassDark, ink);
    g.rect(x - 4, colTop - 7, 8, 1, PAL.brassHi);

    // Glowing lantern crown orb with soft halo
    fillEllipse(ctx, x, colTop - 11, 14, 10, PAL.arcMid, 0.14);
    g.rect(x - 3, colTop - 14, 6, 6, PAL.arcCore);
    g.rect(x - 2, colTop - 13, 4, 4, PAL.arcHot);
    // Tiny snow tuffet perched on tip
    g.rect(x - 2, colTop - 16, 4, 2, PAL.snowHi);
  }

  function drawCatenaryCables(ctx, g) {
    for (let p = 0; p < PILLARS.length - 1; p++) {
      const a = PILLARS[p];
      const b = PILLARS[p + 1];
      const ax = a[0];
      const ay = a[1] - 58;
      const bx = b[0];
      const by = b[1] - 58;
      const sag = 15 + ((p & 1) ? 3 : 0);
      const steps = 44;

      const wireY = (t) => round(ay + (by - ay) * t + 4 * sag * t * (1 - t));

      // Sagging dark wire cable
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const px = round(ax + (bx - ax) * t);
        g.rect(px, wireY(t), 2, 1, PAL.cableDark);
      }

      // Alternating warm gold & frost-cyan fairy bulbs attached directly to wireY(t) + 1
      const bulbs = 7;
      for (let k = 1; k < bulbs; k++) {
        const t = k / bulbs;
        const px = round(ax + (bx - ax) * t);
        const byBulb = wireY(t) + 1;
        const isCyan = ((p + k) % 3) === 0;
        const haloCol = isCyan ? PAL.arcMid : PAL.fairyGold;
        const coreCol = isCyan ? PAL.fairyCyan : PAL.fairyWarm;
        fillEllipse(ctx, px + 1, byBulb + 1, 5, 4, haloCol, 0.07);
        g.rect(px, byBulb, 2, 2, coreCol);
        g.rect(px, byBulb, 1, 1, PAL.sparkle);
      }
    }
  }

  function drawAtmosphericLightPools(ctx) {
    // 4-ring stepped atmospheric falloff (outer 0.04, mid 0.09, inner 0.15, core 0.20)
    // aligned to exact Pass 2 landmark & map-config prop coordinates!
    const warmPools = [
      [96, 430, 88, 24, 1.0],     // SANTA POST
      [196, 428, 46, 16, 0.9],    // Elf Toy Workshop
      [318, 410, 74, 20, 1.0],    // IGLOO VILLAGE domes
      [632, 422, 146, 30, 1.1],   // SANTA CLAUS Office
      [826, 414, 58, 18, 0.95],   // ROOSEVELT Cottage
      [954, 426, 62, 20, 1.0],    // SAMI KOTA
      [1036, 424, 42, 16, 0.9],   // SALMON Smokehouse
      [1170, 444, 86, 24, 0.9],   // HUSKY PARK
      [116, 560, 52, 18, 0.95],   // GLOGI Stall
      [238, 560, 52, 18, 0.95],   // TOYS Stall
      [352, 560, 52, 18, 0.95],   // POSTI Booth
      [782, 580, 52, 18, 0.95],   // KUKSA Craft Stall
      [632, 590, 122, 44, 1.05],  // Giant Christmas Tree outer warm wash
      [632, 588, 66, 24, 1.1],    // Giant Christmas Tree inner warm core
      [294, 654, 76, 26, 1.2],    // Hearth Firepit glow
      // 6 santaLamp ground pools (updated for boulevard curb positions)
      [268, 476, 36, 13, 0.9],
      [216, 652, 36, 13, 0.9],
      [560, 472, 36, 13, 0.9],
      [718, 472, 36, 13, 0.9],
      [1046, 474, 36, 13, 0.9],
      [1236, 646, 36, 13, 0.9],
      // 6 snowLantern ground pools
      [62, 608, 22, 9, 0.9],
      [866, 646, 22, 9, 0.9],
      [946, 512, 22, 9, 0.9],
      [1156, 510, 22, 9, 0.9],
      [956, 648, 22, 9, 0.9],
      [1096, 648, 22, 9, 0.9],
      // New skateHut, sleighBusStops & glogiTables warm ground glow
      [1216, 566, 48, 16, 1.0],
      [540, 656, 28, 10, 0.95],
      [1088, 656, 28, 10, 0.95],
      [194, 632, 24, 9, 0.95],
      [842, 624, 24, 9, 0.95]
    ];

    for (let i = 0; i < warmPools.length; i++) {
      const p = warmPools[i];
      const scale = p[4];
      const outerCol = (i === 14) ? PAL.fireOrange : PAL.warmAmber;
      fillEllipse(ctx, p[0], p[1], p[2], p[3], outerCol, 0.04 * scale);
      fillEllipse(ctx, p[0], p[1], round(p[2] * 0.75), round(p[3] * 0.75), outerCol, 0.09 * scale);
      fillEllipse(ctx, p[0], p[1], round(p[2] * 0.50), round(p[3] * 0.50), PAL.warmGold, 0.15 * scale);
      fillEllipse(ctx, p[0], p[1] - 1, round(p[2] * 0.28), round(p[3] * 0.28), PAL.warmSoft, 0.20 * scale);
    }

    // Cool cyan-blue ice glow beneath ICE BAR (exact x=418, y=412), Ice Reindeer, Arctic Circle & Pond
    const cyanPools = [
      [418, 412, 62, 18, 1.05],   // ICE BAR (exact aligned!)
      [514, 562, 42, 15, 1.1],    // Ice Reindeer sculpture
      [1026, 576, 136, 52, 0.85]  // Frozen Pond ambient aurora-frost aura
    ];
    for (let i = 0; i < cyanPools.length; i++) {
      const p = cyanPools[i];
      const scale = p[4];
      fillEllipse(ctx, p[0], p[1], p[2], p[3], PAL.arcHalo, 0.04 * scale);
      fillEllipse(ctx, p[0], p[1], round(p[2] * 0.72), round(p[3] * 0.72), PAL.arcMid, 0.09 * scale);
      fillEllipse(ctx, p[0], p[1], round(p[2] * 0.45), round(p[3] * 0.45), PAL.arcCore, 0.14 * scale);
    }
    // 5 soft cyan ground washes along the diagonal Arctic Circle 66°32'N line
    for (let i = 0; i < PILLARS.length; i++) {
      const px = PILLARS[i][0];
      const py = PILLARS[i][1] + 2;
      fillEllipse(ctx, px, py, 58, 16, PAL.arcHalo, 0.05);
      fillEllipse(ctx, px, py, 34, 10, PAL.arcMid, 0.10);
      fillEllipse(ctx, px, py, 16, 6, PAL.arcCore, 0.14);
    }
    ctx.globalAlpha = 1;
  }

  function drawForegroundMicroDetails(g) {
    // Crisp 2-3px fallen pine needles around tree, market, and snow edges
    const needleClusters = [
      [632, 594, 68, 24, 18],
      [164, 588, 96, 30, 14],
      [338, 636, 70, 20, 10],
      [918, 522, 60, 18, 10],
      [1156, 622, 74, 24, 12],
      [482, 650, 84, 20, 10]
    ];
    for (let c = 0; c < needleClusters.length; c++) {
      const cl = needleClusters[c];
      for (let i = 0; i < cl[4]; i++) {
        const h1 = hash(cl[0] + i * 17, cl[1] + c * 13);
        const h2 = hash(cl[0] + i * 29, cl[1] + c * 7);
        const px = round(cl[0] + (h1 - 0.5) * cl[2] * 2);
        const py = round(cl[1] + (h2 - 0.5) * cl[3] * 2);
        if (py < 420 || py >= H - 4 || px < 4 || px >= W - 4) continue;
        const col = h1 > 0.5 ? PAL.pineLight : PAL.pineDark;
        g.rect(px, py, 2 + (h2 > 0.65 ? 1 : 0), 1, col);
        if (h2 > 0.55) g.rect(px + 1, py + 1, 1, 1, PAL.pineDark);
      }
    }

    // Subtle 1-2px moonlit & aurora frost sparkles across foreground snow
    for (let i = 0; i < 64; i++) {
      const h1 = hash(i * 31.3, 19.7);
      const h2 = hash(i * 11.9, 53.1);
      const px = round(14 + h1 * (W - 28));
      const py = round(436 + h2 * (H - 448));
      // Skip directly inside frozen pond center (already has ice glints)
      const dx = (px - POND_CX) / POND_RX;
      const dy = (py - POND_CY) / POND_RY;
      if (dx * dx + dy * dy < 0.92) continue;
      const col = (i % 4 === 0) ? PAL.arcHot : PAL.sparkle;
      g.rect(px, py, (i % 5 === 0) ? 2 : 1, 1, col);
      if (i % 7 === 0) {
        g.rect(px, py - 1, 1, 1, PAL.snowHi);
      }
    }
  }

  /* ========================================================================
     Register Rovaniemi 3-Pass Backdrop Composition
     ======================================================================== */
  PC.SceneComposer.defineBackdrop('rovaniemi', function (composer, cfg) {
    const safePalette = (cfg && cfg.palette)
      ? cfg.palette
      : { outline: '#141e2e', light: PAL.snowHi };
    const ink = safePalette.outline || '#141e2e';

    composer.pass(1, 'arctic-sky-aurora-and-fell-horizon', function (ctx, mask, c, k) {
      if (PC.RovaniemiPasses && PC.RovaniemiPasses.pass1) {
        PC.RovaniemiPasses.pass1(ctx, mask, c, k);
      }
    });

    composer.pass(2, 'snow-bowl-ground-and-village-architecture', function (ctx, mask, c, k) {
      // Paint curved Arctic snow-bowl plaza & paths BEFORE Pass 2 buildings
      // so staggered 3/4 building bases sit cleanly on top with zero flat seam
      const g = PC.StreetKit.painter(ctx, safePalette);
      drawSnowBowlGround(ctx, g);
      ctx.globalAlpha = 1;

      if (PC.RovaniemiPasses && PC.RovaniemiPasses.pass2) {
        PC.RovaniemiPasses.pass2(ctx, mask, c, k);
      }
    });

    composer.pass(3, 'arctic-circle-line-pillars-pond-and-light-pools', function (ctx) {
      const g = PC.StreetKit.painter(ctx, safePalette);
      drawAtmosphericLightPools(ctx);
      drawFrozenPond(ctx, g);
      drawArcticCircleLine(ctx, g);
      drawCatenaryCables(ctx, g);
      for (let i = 0; i < PILLARS.length; i++) {
        drawArcticPillar(ctx, g, PILLARS[i][0], PILLARS[i][1], ink);
      }
      drawForegroundMicroDetails(g);
      ctx.globalAlpha = 1;
    });
  });
})(window);
