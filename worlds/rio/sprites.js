/* Bespoke Rio de Janeiro foreground props built with StreetKit. */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const { prop, furniture } = PC.StreetKit;

  // Tropical Acai & Fresh Coconut Beach Kiosk along the curving Copacabana promenade.
  const acaiKiosk = prop(114, 84, [94, 20], g => {
    const { rect, frame, block, awning, oval, sign, shadow, p } = g;
    shadow(57, 79, 53, 4);
    block(7, 25, 90, 53, '#f7ebd4', '#8a7e72', p.light, 10);
    // Sunlit service window
    frame(14, 34, 76, 24, '#1e354f');
    rect(16, 36, 72, 20, '#ffe8a3');
    rect(16, 36, 72, 5, '#f29b5a');
    // Chilled purple acai bowls with granola & fruit toppings
    frame(20, 46, 24, 10, '#3e5473');
    oval(26, 48, 4, 3, '#5c1f6e');
    oval(26, 47, 2, 1, '#f4c842');
    oval(36, 48, 4, 3, '#5c1f6e');
    oval(36, 47, 2, 1, '#eb5367');
    // Fresh green coconuts with bright straws
    for (let i = 0; i < 3; i++) {
      const cx = 54 + i * 10;
      oval(cx, 51, 4, 4, '#247d42');
      oval(cx - 1, 50, 2, 2, '#5cc264');
      rect(cx + 1, 43, 1, 6, i % 2 ? '#eb5367' : '#ffe27a');
    }
    // Warm bamboo counter shelf
    frame(6, 57, 92, 6, '#bd8646');
    rect(7, 58, 90, 2, '#f0c784');
    // Tropical turquoise tile lower paneling
    rect(10, 64, 84, 12, '#1ca392');
    for (let x = 14; x < 90; x += 10) {
      rect(x, 65, 8, 10, (x % 20 === 4) ? '#31c4b1' : '#147d70');
    }
    awning(6, 19, 96, 13, '#6e2885');
    sign(53, 2, 'ACAI', '#5c1f6e', '#ffe27a', 2);
    sign(53, 64, 'COCO', '#1c944f', '#fff8e0', 1);
  });

  // Lively Carioca Samba & Caipirinha Beach Bar Stand.
  const sambaBar = prop(106, 82, [86, 20], g => {
    const { rect, frame, block, awning, oval, sign, shadow, p } = g;
    shadow(53, 77, 49, 4);
    block(7, 24, 82, 52, '#f7e5be', '#85735e', p.light, 9);
    // Bar interior with lime caipirinha pitchers & tropical bottle shelf
    frame(13, 33, 70, 25, '#192233');
    rect(15, 35, 66, 21, '#265066');
    rect(15, 35, 66, 6, '#1c3e52');
    for (let i = 0; i < 7; i++) {
      const bx = 19 + i * 9;
      rect(bx, 38, 4, 8, ['#f4c842', '#47cfb9', '#eb5367', '#5cc264', '#ffe38e', '#f58c42', '#64b85c'][i]);
      rect(bx + 1, 36, 2, 2, '#fff8e0');
    }
    // Lime caipirinha pitchers & fresh limes on bar top
    frame(20, 49, 10, 7, '#a8eb73');
    rect(22, 50, 6, 3, '#fff8e0');
    frame(36, 49, 10, 7, '#a8eb73');
    rect(38, 50, 6, 3, '#fff8e0');
    oval(55, 53, 3, 3, '#48ad39');
    oval(62, 53, 3, 3, '#68cf4a');
    oval(69, 53, 3, 3, '#f4c842');
    // Wood counter & Brazilian yellow-green lower slats
    frame(6, 56, 84, 6, '#a36438');
    rect(7, 57, 82, 2, '#dea266');
    rect(10, 63, 76, 12, '#1c944f');
    for (let x = 14; x < 84; x += 12) {
      rect(x, 64, 6, 10, '#f4c842');
    }
    awning(6, 18, 88, 12, '#1c944f', '#f4c842');
    sign(49, 2, 'SAMBA', '#1c944f', '#ffe27a', 2);
    sign(49, 63, 'BAR', '#225494', '#fff8e0', 1);
  });

  // Lapa Street Samba Drum Circle (surdo, repinique, tan-tan & colorful stools).
  const drumCircle = prop(76, 44, [62, 14], g => {
    const { rect, frame, oval, line, shadow, ink } = g;
    shadow(38, 39, 34, 5);
    // Left painted wooden stool + tan-tan hand drum
    frame(6, 26, 14, 12, '#225494');
    rect(7, 27, 12, 3, '#4982c7');
    frame(10, 14, 12, 14, '#e07043');
    rect(11, 15, 10, 3, '#fff8e0');
    rect(11, 20, 10, 2, '#f4c842');
    // Center large Brazilian surdo bass drum on timber stand
    frame(28, 12, 20, 24, '#f4c842');
    rect(29, 13, 18, 4, '#fff8e0');
    rect(29, 19, 18, 7, '#1c944f');
    rect(29, 28, 18, 4, '#225494');
    // Diagonal tension rods & mallet
    line(31, 15, 31, 34, '#dfd1b8');
    line(45, 15, 45, 34, '#dfd1b8');
    line(35, 8, 43, 15, '#8f5832', 2);
    oval(34, 8, 3, 2, '#fff8e0');
    // Right coral stool + metallic repinique & pandeiro
    frame(56, 26, 14, 12, '#eb5367');
    rect(57, 27, 12, 3, '#ff8f9d');
    frame(52, 16, 12, 12, '#d5dce3');
    rect(53, 17, 10, 3, '#fff8e0');
    rect(53, 22, 10, 2, '#1ca392');
    // Bright pandeiro tambourine leaning in front
    oval(49, 34, 6, 6, ink);
    oval(49, 34, 5, 5, '#f7ebd4');
    oval(49, 34, 3, 3, '#f4c842');
  });

  // Colorful Surfboard Rack & Beach Volleyball Gear.
  const surfRack = prop(54, 60, [42, 12], g => {
    const { rect, frame, oval, poly, shadow, ink } = g;
    shadow(27, 56, 22, 4);
    frame(6, 26, 4, 30, '#cc9952');
    frame(44, 26, 4, 30, '#cc9952');
    frame(5, 36, 44, 4, '#b3813e');
    frame(5, 51, 44, 4, '#b3813e');
    const boards = [
      [14, 10, '#eb5367', '#ffe27a'],
      [25, 6, '#1ca392', '#fff8e0'],
      [36, 12, '#f4c842', '#225494']
    ];
    for (let i = 0; i < boards.length; i++) {
      const [bx, top, body, stripe] = boards[i];
      poly([[bx, top], [bx + 5, top + 10], [bx + 4, 52], [bx - 4, 52], [bx - 5, top + 10]], body, ink);
      rect(bx - 1, top + 6, 2, 42, stripe);
      rect(bx - 3, top + 18, 6, 3, stripe);
    }
    oval(44, 52, 5, 5, ink);
    oval(44, 52, 4, 4, '#f4c842');
    rect(42, 49, 4, 2, '#225494');
    rect(41, 52, 6, 2, '#fff8e0');
  });

  // Tall swaying Rio coastal coconut palm tree.
  const palmTree = prop(92, 124, [16, 10], g => {
    const { rect, oval, poly, line, shadow, ink } = g;
    shadow(48, 119, 28, 5);
    for (let i = 0; i < 14; i++) {
      const ty = 114 - i * 6;
      const tx = 44 - Math.round(Math.sin(i * 0.17) * 6);
      const w = 9 - Math.floor(i * 0.25);
      rect(tx - 1, ty, w + 2, 7, ink);
      rect(tx, ty, w, 6, i % 2 ? '#966e4b' : '#7d593a');
      rect(tx + 1, ty, 2, 5, '#c4996c');
    }
    const cx = 41;
    const cy = 32;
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
      for(let j=0;j<22;j++){
        const u=j/21, v=1-u;
        const x=v*v*x0+2*u*v*x1+u*u*x2;
        const y=v*v*y0+2*u*v*y1+u*u*y2;
        const len=3+Math.sin(Math.PI*u)*9;
        line(x,y,x+(i<3?-3:3),y+len,'#174535',3);
        line(x,y,x+(i<3?-2:2),y+len-2,j%3?'#308052':'#5c9b4e',2);
        rect(x,y,2,2,'#a3c46a');
      }
    }
    oval(cx - 3, cy + 4, 3, 3, '#4f3322');
    oval(cx + 3, cy + 5, 3, 3, '#63422b');
    oval(cx, cy + 7, 3, 3, '#4f3322');
  });

  // Colorful Striped Beach Umbrella & Seaside Cafe Table.
  const umbrellaSet = prop(72, 64, [48, 14], g => {
    const { rect, frame, poly, oval, shadow, ink } = g;
    shadow(36, 59, 28, 5);
    frame(10, 42, 12, 16, '#1ca392');
    rect(11, 43, 10, 4, '#5ed6c5');
    frame(50, 42, 12, 16, '#eb5367');
    rect(51, 43, 10, 4, '#ff8f9d');
    rect(34, 18, 4, 41, ink);
    rect(35, 19, 2, 39, '#e6d8be');
    frame(22, 43, 28, 8, '#cc9052');
    rect(23, 44, 26, 2, '#f5ca90');
    rect(27, 38, 3, 5, '#eb5367');
    rect(42, 38, 3, 5, '#ffd44d');
    const colors = ['#eb5367', '#fff8e0', '#f4c842', '#1ca392', '#eb5367', '#fff8e0'];
    for (let i = 0; i < 6; i++) {
      const x1 = 6 + i * 10;
      const x2 = x1 + 10;
      poly([[36, 6], [x1, 22], [x2, 22]], colors[i], ink);
      rect(x1, 22, 10, 4, colors[i]);
      rect(x1, 26, 10, 1, ink);
    }
    oval(36, 5, 3, 2, '#f4c842');
  });

  // Classic Rio Art-Deco Promenade Twin-Globe Lamp.
  const rioLamp = prop(30, 64, [10, 6], g => {
    const { rect, frame, oval, line, shadow, p, ink } = g;
    shadow(15, 61, 11, 2);
    frame(9, 54, 12, 7, '#2a3c52');
    rect(10, 55, 10, 2, '#647d99');
    frame(11, 46, 8, 9, '#374d66');
    frame(13, 16, 4, 32, '#2a3c52');
    rect(14, 18, 1, 28, '#859db8');
    line(15, 22, 7, 16, ink, 2);
    line(15, 22, 23, 16, ink, 2);
    for (const gx of [7, 23]) {
      oval(gx, 11, 5, 6, ink);
      oval(gx, 11, 4, 5, p.lampGlow);
      oval(gx - 1, 9, 2, 2, p.light);
    }
    rect(14, 8, 2, 8, ink);
    oval(15, 7, 2, 2, '#f4c842');
  });

  // Festive Carnival Drum & Samba Stage Booth.
  const sambaBooth = prop(96, 74, [78, 18], g => {
    const { rect, frame, block, oval, poly, sign, shadow, ink } = g;
    shadow(48, 69, 44, 5);
    block(6, 52, 78, 16, '#a36438', '#61381f', '#dea266', 8);
    frame(10, 16, 5, 38, '#f4c842');
    frame(77, 16, 5, 38, '#f4c842');
    frame(8, 12, 76, 8, '#1c944f');
    const flags = ['#f4c842', '#eb5367', '#225494', '#ffe27a', '#1ca392', '#f58c42'];
    for (let i = 0; i < 6; i++) {
      const fx = 14 + i * 11;
      poly([[fx, 20], [fx + 10, 20], [fx + 5, 28]], flags[i], ink);
    }
    frame(22, 34, 18, 20, '#f4c842');
    rect(23, 36, 16, 4, '#fff8e0');
    rect(23, 42, 16, 6, '#1c944f');
    rect(23, 50, 16, 3, '#225494');
    oval(54, 42, 7, 7, ink);
    oval(54, 42, 6, 6, '#f7ebd4');
    oval(54, 42, 4, 4, '#eb5367');
    rect(66, 28, 2, 26, ink);
    oval(67, 27, 3, 2, '#e6d8be');
    sign(46, 0, 'RIO', '#225494', '#ffe27a', 2);
  });

  PC.WorldLayout.defineProps(PC.Worlds.rio, {
    ...furniture(),
    acaiKiosk,
    sambaBar,
    drumCircle,
    surfRack,
    palmTree,
    umbrellaSet,
    rioLamp,
    sambaBooth
  });
})(window);
