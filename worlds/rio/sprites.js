/* Bespoke Rio de Janeiro foreground props built with StreetKit. */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const { prop, furniture } = PC.StreetKit;

  // Tropical Acai & Fresh Coconut Beach Kiosk along Copacabana promenade.
  const acaiKiosk = prop(114, 84, [94, 20], g => {
    const { rect, frame, block, awning, oval, sign, shadow, p } = g;
    shadow(57, 79, 53, 4);
    block(7, 25, 90, 53, '#f5e8d0', '#7e756d', p.light, 10);
    // Warm lit service window
    frame(14, 34, 76, 24, '#24344d');
    rect(16, 36, 72, 20, '#ffdf8e');
    rect(16, 36, 72, 5, '#eb8c54');
    // Chilled purple acai bowls & toppings
    frame(20, 46, 24, 10, '#455373');
    oval(26, 48, 4, 3, '#5c216e');
    oval(26, 47, 2, 1, '#f2c84b');
    oval(36, 48, 4, 3, '#5c216e');
    oval(36, 47, 2, 1, '#eb5367');
    // Fresh green coconuts with straws
    for (let i = 0; i < 3; i++) {
      const cx = 54 + i * 10;
      oval(cx, 51, 4, 4, '#2d7a42');
      oval(cx - 1, 50, 2, 2, '#5cb362');
      rect(cx + 1, 43, 1, 6, i % 2 ? '#eb5367' : '#ffe07a');
    }
    // Bamboo counter shelf
    frame(6, 57, 92, 6, '#b88246');
    rect(7, 58, 90, 2, '#e8bc7a');
    // Tropical turquoise & coral tile lower paneling
    rect(10, 64, 84, 12, '#1e9c89');
    for (let x = 14; x < 90; x += 10) {
      rect(x, 65, 8, 10, (x % 20 === 4) ? '#2bb8a2' : '#167a6b');
    }
    awning(6, 19, 96, 13, '#6b2980');
    sign(53, 2, 'ACAI', '#5c216e', '#ffe07a', 2);
    sign(53, 64, 'COCO', '#1f8f4e', '#fff6dc', 1);
  });

  // Lively Carioca Samba & Caipirinha Beach Bar Stand.
  const sambaBar = prop(106, 82, [86, 20], g => {
    const { rect, frame, block, awning, oval, sign, shadow, p } = g;
    shadow(53, 77, 49, 4);
    block(7, 24, 82, 52, '#f5e2ba', '#7d6e5c', p.light, 9);
    // Warm sunlit bar interior with lime caipirinha pitchers & bottle shelf
    frame(13, 33, 70, 25, '#1a1d2b');
    rect(15, 35, 66, 21, '#2a4a5e');
    rect(15, 35, 66, 6, '#1f394a');
    // Colorful tropical bottles on back shelf
    for (let i = 0; i < 7; i++) {
      const bx = 19 + i * 9;
      rect(bx, 38, 4, 8, ['#f2c84b', '#4bc7b4', '#eb5367', '#5cb362', '#ffdf8e', '#f58c42', '#64ab5c'][i]);
      rect(bx + 1, 36, 2, 2, '#fff6dc');
    }
    // Lime caipirinha pitchers & fresh limes on bar top
    frame(20, 49, 10, 7, '#a8e876');
    rect(22, 50, 6, 3, '#fff6dc');
    frame(36, 49, 10, 7, '#a8e876');
    rect(38, 50, 6, 3, '#fff6dc');
    oval(55, 53, 3, 3, '#4da83b');
    oval(62, 53, 3, 3, '#67c74a');
    oval(69, 53, 3, 3, '#f2c84b');
    // Wood counter & Brazilian yellow-green lower slats
    frame(6, 56, 84, 6, '#9e6238');
    rect(7, 57, 82, 2, '#d99c62');
    rect(10, 63, 76, 12, '#1f8f4e');
    for (let x = 14; x < 84; x += 12) {
      rect(x, 64, 6, 10, '#f2c84b');
    }
    awning(6, 18, 88, 12, '#1f8f4e', '#f2c84b');
    sign(49, 2, 'SAMBA', '#1f8f4e', '#ffe07a', 2);
    sign(49, 63, 'BAR', '#25528a', '#fff6dc', 1);
  });

  // Colorful Surfboard Rack & Beach Volleyball Gear.
  const surfRack = prop(54, 60, [42, 12], g => {
    const { rect, frame, oval, poly, shadow, ink } = g;
    shadow(27, 56, 22, 4);
    // Bamboo frame posts
    frame(6, 26, 4, 30, '#c79652');
    frame(44, 26, 4, 30, '#c79652');
    frame(5, 36, 44, 4, '#b07f3e');
    frame(5, 51, 44, 4, '#b07f3e');
    // Three vibrant striped surfboards leaning upright
    const boards = [
      [14, 10, '#eb5367', '#ffe07a'],
      [25, 6, '#1e9c89', '#fff6dc'],
      [36, 12, '#f2c84b', '#25528a']
    ];
    for (let i = 0; i < boards.length; i++) {
      const [bx, top, body, stripe] = boards[i];
      poly([[bx, top], [bx + 5, top + 10], [bx + 4, 52], [bx - 4, 52], [bx - 5, top + 10]], body, ink);
      rect(bx - 1, top + 6, 2, 42, stripe);
      rect(bx - 3, top + 18, 6, 3, stripe);
    }
    // Yellow-and-blue footvolley ball resting at base
    oval(44, 52, 5, 5, ink);
    oval(44, 52, 4, 4, '#f2c84b');
    rect(42, 49, 4, 2, '#25528a');
    rect(41, 52, 6, 2, '#fff6dc');
  });

  // Tall swaying Rio coastal coconut palm tree.
  const palmTree = prop(92, 124, [16, 10], g => {
    const { rect, oval, poly, line, shadow, ink } = g;
    shadow(48, 119, 28, 5);
    // Gently curving ringed palm trunk
    for (let i = 0; i < 14; i++) {
      const ty = 114 - i * 6;
      const tx = 44 - Math.round(Math.sin(i * 0.16) * 5);
      const w = 9 - Math.floor(i * 0.25);
      rect(tx - 1, ty, w + 2, 7, ink);
      rect(tx, ty, w, 6, i % 2 ? '#8f6948' : '#785538');
      rect(tx + 1, ty, 2, 5, '#b88f65');
    }
    const cx = 42;
    const cy = 32;
    // Arching tropical palm fronds (deep emerald base, bright sunlit tips)
    const fronds = [
      [cx, cy, cx - 34, cy - 16, cx - 40, cy + 4],
      [cx, cy, cx - 28, cy + 8, cx - 36, cy + 22],
      [cx, cy, cx - 14, cy - 26, cx - 24, cy - 18],
      [cx, cy, cx + 16, cy - 26, cx + 28, cy - 16],
      [cx, cy, cx + 34, cy - 14, cx + 44, cy + 4],
      [cx, cy, cx + 28, cy + 8, cx + 38, cy + 22],
      [cx, cy, cx + 2, cy + 16, cx - 8, cy + 28]
    ];
    for (let i = 0; i < fronds.length; i++) {
      const [x0, y0, x1, y1, x2, y2] = fronds[i];
      poly([[x0, y0 - 3], [x1, y1 - 5], [x2, y2], [x1, y1 + 4], [x0, y0 + 3]], '#184231', ink);
      poly([[x0, y0 - 2], [x1, y1 - 3], [x2, y2], [x1, y1 + 1]], i % 2 ? '#378756' : '#226344');
      line(x0, y0 - 1, x1, y1 - 2, '#7ec462', 1);
    }
    // Cluster of coconuts tucked beneath crown
    oval(cx - 3, cy + 4, 3, 3, '#4f3322');
    oval(cx + 3, cy + 5, 3, 3, '#63422b');
    oval(cx, cy + 7, 3, 3, '#4f3322');
  });

  // Colorful Striped Beach Umbrella & Seaside Cafe Table.
  const umbrellaSet = prop(72, 64, [48, 14], g => {
    const { rect, frame, poly, oval, shadow, ink } = g;
    shadow(36, 59, 28, 5);
    // Side beach chairs
    frame(10, 42, 12, 16, '#1e9c89');
    rect(11, 43, 10, 4, '#5cd1be');
    frame(50, 42, 12, 16, '#eb5367');
    rect(51, 43, 10, 4, '#ff8a98');
    // Umbrella pole & wooden table
    rect(34, 18, 4, 41, ink);
    rect(35, 19, 2, 39, '#dfd1b8');
    frame(22, 43, 28, 8, '#c78c52');
    rect(23, 44, 26, 2, '#f0c48d');
    // Two tropical drinks on table
    rect(27, 38, 3, 5, '#eb5367');
    rect(42, 38, 3, 5, '#ffd24c');
    // Vibrant striped sun umbrella canopy
    const colors = ['#eb5367', '#fff6dc', '#f2c84b', '#1e9c89', '#eb5367', '#fff6dc'];
    for (let i = 0; i < 6; i++) {
      const x1 = 6 + i * 10;
      const x2 = x1 + 10;
      poly([[36, 6], [x1, 22], [x2, 22]], colors[i], ink);
      rect(x1, 22, 10, 4, colors[i]);
      rect(x1, 26, 10, 1, ink);
    }
    oval(36, 5, 3, 2, '#f2c84b');
  });

  // Classic Rio Art-Deco Promenade Twin-Globe Lamp.
  const rioLamp = prop(30, 64, [10, 6], g => {
    const { rect, frame, oval, line, shadow, p, ink } = g;
    shadow(15, 61, 11, 2);
    // Stepped Art-Deco cast-iron pedestal & fluted post
    frame(9, 54, 12, 7, '#2d3b4d');
    rect(10, 55, 10, 2, '#647994');
    frame(11, 46, 8, 9, '#394a61');
    frame(13, 16, 4, 32, '#2d3b4d');
    rect(14, 18, 1, 28, '#8196b0');
    // Curved Art-Deco arms
    line(15, 22, 7, 16, ink, 2);
    line(15, 22, 23, 16, ink, 2);
    // Warm glowing glass globes
    for (const gx of [7, 23]) {
      oval(gx, 11, 5, 6, ink);
      oval(gx, 11, 4, 5, p.lampGlow);
      oval(gx - 1, 9, 2, 2, p.light);
    }
    // Finial spear top
    rect(14, 8, 2, 8, ink);
    oval(15, 7, 2, 2, '#f2c84b');
  });

  // Festive Carnival Drum & Samba Stage Booth.
  const sambaBooth = prop(96, 74, [78, 18], g => {
    const { rect, frame, block, oval, poly, sign, shadow, ink } = g;
    shadow(48, 69, 44, 5);
    // Raised timber samba stage platform
    block(6, 52, 78, 16, '#9e6238', '#5e371f', '#d99c62', 8);
    // Decorative stage posts & overhead Carnival banner
    frame(10, 16, 5, 38, '#f2c84b');
    frame(77, 16, 5, 38, '#f2c84b');
    frame(8, 12, 76, 8, '#1f8f4e');
    // Triangular Carnival bunting flags
    const flags = ['#f2c84b', '#eb5367', '#25528a', '#ffe07a', '#1e9c89', '#f58c42'];
    for (let i = 0; i < 6; i++) {
      const fx = 14 + i * 11;
      poly([[fx, 20], [fx + 10, 20], [fx + 5, 28]], flags[i], ink);
    }
    // Surdo bass drum (center-left)
    frame(22, 34, 18, 20, '#f2c84b');
    rect(23, 36, 16, 4, '#fff6dc');
    rect(23, 42, 16, 6, '#1f8f4e');
    rect(23, 50, 16, 3, '#25528a');
    // Pandeiro tambourine & microphone stand (center-right)
    oval(54, 42, 7, 7, ink);
    oval(54, 42, 6, 6, '#f5e8d0');
    oval(54, 42, 4, 4, '#eb5367');
    rect(66, 28, 2, 26, ink);
    oval(67, 27, 3, 2, '#dfd1b8');
    sign(46, 0, 'RIO', '#25528a', '#ffe07a', 2);
  });

  PC.WorldLayout.defineProps(PC.Worlds.rio, {
    ...furniture(),
    acaiKiosk,
    sambaBar,
    surfRack,
    palmTree,
    umbrellaSet,
    rioLamp,
    sambaBooth
  });
})(window);
