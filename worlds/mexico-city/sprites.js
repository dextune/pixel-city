(function (global) {
  'use strict';
  const PC = global.PixelCity;
  const { prop, furniture } = PC.StreetKit;

  function stall(label, color, goods, flowers) {
    return prop(82, 63, [66, 18], g => {
      const { rect, frame, shadow, block, sign, awning, cluster, p, ink } = g;
      shadow(42, 58, 39, 4);
      block(8, 17, 62, 41, '#844840', '#5d3344', p.stucco, 7);
      frame(12, 23, 55, 21, '#472b41');
      rect(15, 30, 49, 2, p.stone);
      for (let i = 0; i < 8; i++) {
        rect(15 + i * 6, 25, 4, 4, goods[i % 3]);
        rect(16 + i * 6, 24, 2, 2, p.light);
      }
      block(5, 43, 62, 16, color, p.shade, p.stucco, 9);
      for (let j = 0; j < 3; j++) {
        const x = 10 + j * 18;
        if (flowers) {
          rect(x + 3, 35, 9, 9, '#619578');
          cluster(x + 7, 33, 7, j % 2 ? p.leaves : p.flowers, j);
        } else {
          frame(x, 38, 17, 6, p.stone);
          for (let i = 0; i < 4; i++) rect(x + 2 + i * 4, 35 + (i & 1), 3, 5, goods[j]);
        }
        frame(x, 48, 13, 7, p.stucco);
        rect(x + 3, 50, 7, 2, color);
      }
      rect(6, 20, 3, 39, ink);
      rect(66, 20, 3, 39, ink);
      awning(7, 10, 68, 10, color);
      sign(40, 1, label, color);
    });
  }

  const metro = prop(108, 70, [91, 20], g => {
    const { rect, frame, line, sign, shadow, block, ink, p } = g;
    shadow(54, 65, 52, 4);
    block(8, 46, 89, 20, '#ed8238', '#743949', p.stucco, 7);
    frame(26, 47, 61, 20, '#342737');
    for (let j = 0; j < 5; j++) rect(31 - j, 54 + j * 3, 48 + j * 2, 1, p.stone);
    for (const x of [11, 93]) {
      rect(x, 26, 4, 35, ink);
      rect(x + 1, 26, 1, 35, p.light);
    }
    frame(5, 1, 29, 30, '#f3772c');
    for (let i = 0; i < 3; i++) rect(10 + i * 7, 8, 5, 18, p.light);
    line(10, 8, 26, 8, p.light, 3);
    sign(64, 26, 'METRO', '#d45531', '#fff5c7', 2);
    for (const x of [23, 88]) line(x, 49, x - 5, 64, '#eeac69', 3);
  });

  const flag = prop(70, 274, [50, 17], g => {
    const { rect, frame, shadow, oval, p, ink } = g;
    shadow(35, 269, 34, 4);
    for (let i = 0; i < 4; i++) {
      frame(5 + i * 6, 264 - i * 5, 60 - i * 12, 7, p.shade);
      rect(6 + i * 6, 265 - i * 5, 56 - i * 12, 2, p.light);
    }
    frame(32, 5, 7, 245, '#896568');
    rect(33, 6, 2, 243, '#ffefb9');
    oval(35, 5, 4, 4, ink);
    oval(34, 4, 2, 2, '#ffd251');
  });

  const jacaranda = prop(150, 152, [24, 12], g => {
    const { line, rect, shadow, cluster, p, ink } = g;
    shadow(75, 145, 53, 6);
    for (const [x, y] of [[19, 66], [48, 28], [87, 50], [123, 40], [110, 76]]) {
      line(72, 108, x, y, ink, 8);
      line(73, 109, x, y, '#864043', 4);
    }
    line(68, 87, 69, 134, ink, 13);
    line(70, 88, 71, 137, '#743846', 7);
    rect(71, 98, 3, 47, '#b25b49');
    for (let i = 0; i < 38; i++) {
      const rad = Math.sqrt((38 - i) / 38);
      const x = 75 + Math.round(Math.cos(i * 2.4) * 52 * rad);
      const y = 55 + Math.round(Math.sin(i * 2.4) * 41 * rad);
      cluster(x, y, 14 + i % 5, i % 7 === 0 ? p.leaves : p.flowers, i * 9);
    }
    for (let i = 0; i < 24; i++) rect(12 + (i * 37) % 125, 138 + i % 12, 3, 1, '#ba569f');
  });

  PC.WorldLayout.defineProps(PC.Worlds['mexico-city'], {
    ...furniture(), metro, flag, jacaranda,
    flowers: stall('FLORES', '#ac3462', ['#ee80a4', '#f6be50', '#f2decc'], true),
    // Second station entrance with a stair opening and ceramic route panel.
    alamedaEntrance: prop(98, 66, [66, 18], g => {
      const { rect, frame, line, block, sign, shadow, ink, p } = g;
      shadow(49,62,45,4);
      block(9,25,77,36,'#a9533a','#793344','#eb9a58',6);
      frame(14,26,67,35,'#382337');
      for(let i=0;i<8;i++){
        const x=25-i,y=31+4*i;
        rect(x,y,44+i*2,3,i<4?'#834353':'#c57e5f');
        rect(x,y,44+i*2,1,i<4?'#c58963':'#ffda8c');
      }
      for(const x of [12,80]){
        frame(x,8,5,49,'#ce5a26');
        rect(x+1,10,1,47,p.light);
        for(let i=0;i<4;i++)rect(x+1,15+i*8,3,3,'#208587');
      }
      block(7,6,81,9,'#ed6825','#933536','#ff9a47',7);
      sign(48,6,'ALAMEDA','#ae3728',p.light);
      line(21,30,14,60,'#e29551',2);
      line(73,30,81,60,'#e29551',2);
      rect(45,29,3,32,'#be6e41');
      rect(45,29,1,32,p.light);
    }),
    tacos: stall('TACOS', '#b83834', ['#eb9f3e', '#f3c44f', '#7ea544']),
    sweets: stall('CHURROS', '#3c6c81', ['#e9a359', '#ffca7c', '#de985a'])
  });
})(window);
