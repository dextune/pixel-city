(function (global) {
  'use strict';
  const PC = global.PixelCity;
  const { prop, furniture } = PC.StreetKit;

  function parasol(main, shade) {
    return prop(86, 63, [32, 13], g => {
      const { rect, frame, oval, poly, shadow, p, ink } = g;
      shadow(49, 54, 35, 7);
      for (const x of [15, 60]) {
        frame(x, 44, 13, 13, '#b46340');
        rect(x + 2, 45, 9, 7, '#ffcf75');
        rect(x, 55, 2, 6, ink);
        rect(x + 11, 55, 2, 6, ink);
      }
      oval(43, 58, 7, 3, shade);
      frame(41, 19, 5, 39, '#bf764e');
      oval(43, 47, 16, 6, ink);
      oval(43, 46, 15, 5, '#fff6d1');
      rect(47, 41, 5, 7, main);
      rect(48, 39, 2, 4, '#9a7164');
      rect(42, 21, 3, 24, '#754e4a');
      for (let i = 0; i < 7; i++) {
        const x = 3 + i * 11, top = 17 + Math.min(i, 6 - i) * 2;
        const col = i % 2 ? p.light : i > 3 ? shade : main;
        poly([[42, 3], [x, top], [x, top + 6], [x + 5, top + 9], [x + 11, top + 6],
          [x + 11, top]], col, ink);
        rect(x + 1, top + 3, 10, 1, i % 2 ? '#d8c5aa' : shade);
      }
      rect(41, 0, 3, 5, ink);
    });
  }

  // A wind-bent trunk and long fronds with individually stepped leaflets.
  function palm(bend, height) {
    return prop(182, height, [17, 10], g => {
      const { rect, line, oval, shadow, ink, p } = g;
      shadow(100, height - 6, 42, 5);
      const crown = 90 + bend;
      for (let i = 0; i < height - 54; i++) {
        const x = 90 + Math.round(bend * Math.sin(1.55 * i / (height - 54)));
        const w = 13 - Math.floor(i * 6 / (height - 54));
        const y = height - i - 5;
        rect(x - w / 2, y, w, 1, ink);
        rect(x - w / 2 + 1, y, w - 2, 1, i % 6 === 0 ? '#643e38' : '#9b5f42');
        rect(x - w / 2 + 2, y, 3, 1, i % 6 < 2 ? '#87503b' : '#edaf62');
      }
      for (const d of [-1, 1]) {
        for (let k = 0; k < 5; k++) {
          const span = [19, 44, 66, 54, 32][k] - (bend < 0 ? 5 : 0);
          const lift = [32, 20, 5, -8, -22][k];
          for (let j = 1; j <= span; j++) {
            const t = j / span;
            const x = crown + d * j;
            const y = 50 - Math.round(lift * t + Math.sin(t * Math.PI) * (12 + k * 2));
            const h = Math.ceil((1 - t) * (12 + k * 3));
            if (j % 3 !== 1) {
              line(x, y, x + 6 * d, y + h, p.leaves[0], 2);
              line(x, y, x + 5 * d, y + h - 1, p.leaves[1 + k % 2], 2);
              if (j % 5 === 0) line(x, y, x + 4 * d, y + h - 4, p.leaves[3]);
            }
            rect(x, y, 2, 3, p.leaves[0]);
            rect(x, y, 2, 1, p.leaves[3 + (k % 2)]);
          }
        }
      }
      for (const x of [crown - 4, crown + 2, crown + 6]) oval(x, 50 + x % 4, 3, 4, '#915432');
    });
  }

  const tickets = prop(112, 82, [93, 24], g => {
    const { rect, frame, p, block, awning, sign, shadow, ink } = g;
    shadow(55, 77, 54, 4);
    block(7, 23, 88, 53, '#f8e7be', '#809ea5', p.light, 11);
    for (let i = 0; i < 3; i++) {
      const x = 13 + i * 26;
      frame(x, 32, 23, 25, '#467697');
      rect(x + 3, 38, 13, 9, i === 1 ? '#ffb762' : p.light);
      rect(x + 3, 40, 11, 2, p.shade);
      rect(x + 1, 49, 20, 5, '#315579');
      rect(x + 1, 61, 19, 9, '#258686');
    }
    frame(6, 55, 90, 5, '#b17745');
    rect(7, 72, 87, 5, ink);
    awning(6, 18, 96, 13, '#258da4');
    sign(53, 1, 'FERRY', '#15678d', p.light, 2);
    sign(52, 60, 'TICKETS', '#1b6d89');
  });

  const music = prop(137, 85, [120, 26], g => {
    const { rect, oval, block, frame, line, sign, shadow, ink, p } = g;
    shadow(70, 79, 65, 5);
    block(4, 73, 123, 8, '#c18b53', '#8d5644', '#ffda86', 8);
    for (const x of [8, 105]) {
      block(x, 33, 24, 39, '#333047', '#1f273e', '#655576', 4);
      for (const y of [42, 60]) {
        oval(x + 12, y, 8, 8, '#141f35');
        oval(x + 12, y, 6, 6, '#565368');
        oval(x + 12, y, 3, 3, '#292039');
      }
      frame(x + 1, 10, 6, 24, '#785049');
    }
    line(5, 10, 126, 10, ink, 3);
    for (let i = 0; i < 12; i++) rect(11 + i * 10, 13, 4, 5, i % 2 ? '#ff7065' : '#ffe067');
    sign(69, 1, 'IBIZA', '#ab3367', '#fff3b6', 2);
    // DJ and headphones over the decks.
    frame(60, 23, 16, 15, '#bd7651');
    rect(60, 23, 16, 4, ink);
    rect(62, 29, 12, 3, ink);
    rect(57, 27, 4, 7, p.light);
    rect(75, 27, 4, 7, p.light);
    frame(55, 37, 26, 15, '#22a492');
    rect(50, 42, 36, 4, '#df9556');
    block(34, 50, 64, 22, '#403050', ink, p.light, 5);
    sign(66, 60, 'BEACH CLUB', '#a32f56');
  });

  PC.WorldLayout.defineProps(PC.Worlds.ibiza, {
    ...furniture(), tickets, music, palm: palm(16, 168), westPalm: palm(-18, 151),
    blue: parasol('#3a92c1', '#206697'), coral: parasol('#f46548', '#bc3e46'), sun: parasol('#ffc03e', '#ed8336')
  });
})(window);
