/* Ho Chi Minh City bespoke 16-bit street props (Saigon street food, palms, scooters, lanterns, lotus fountain). */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const { prop, furniture } = PC.StreetKit;

  // Steaming Saigon Pho & Banh Mi street-food cart with striped canopy & glowing glass cabinet.
  const phoCart = prop(94, 78, [78, 22], g => {
    const { rect, frame, oval, block, awning, sign, shadow, ink, p } = g;
    shadow(47, 73, 44, 5);
    // Wheels
    for (const wx of [18, 70]) {
      oval(wx, 71, 6, 6, ink);
      oval(wx, 71, 4, 4, '#5b566e');
      oval(wx, 71, 2, 2, '#d8d2c5');
    }
    // Stainless steel lower body with red Saigon trim
    block(10, 44, 68, 26, '#d9e0e3', '#7f8f99', '#f7fafc', 7);
    rect(11, 53, 66, 5, '#c4513d');
    rect(11, 58, 66, 2, '#ffe066');
    // Glass noodle & banh mi display box (left)
    frame(13, 25, 36, 20, '#8cc8d4');
    rect(15, 27, 32, 16, '#bfe8ed');
    rect(16, 35, 30, 7, '#f0c975'); // banh mi loaves & herbs
    rect(18, 36, 9, 4, '#c77c3c');
    rect(29, 36, 9, 4, '#c77c3c');
    rect(17, 31, 12, 3, '#4ca356'); // fresh herbs
    rect(32, 30, 12, 4, '#fff6d6'); // rice noodles
    // Simmering silver pho broth pot (right)
    frame(53, 30, 21, 15, '#b8c4cc');
    rect(55, 31, 6, 13, '#eef4f7');
    oval(63, 30, 10, 3, '#82939e');
    oval(63, 30, 8, 2, '#e8a85a'); // golden broth surface
    // Canopy support poles
    rect(10, 14, 3, 32, ink);
    rect(75, 14, 3, 32, ink);
    rect(11, 15, 1, 30, '#e6eef2');
    rect(76, 15, 1, 30, '#e6eef2');
    // Red & cream striped awning + PHO sign
    awning(8, 12, 74, 9, '#c4513d', '#fff6d6');
    sign(46, 0, 'PHO', '#c4513d', '#ffe066', 2);
    // Warm hanging bulb
    rect(44, 21, 2, 4, ink);
    rect(43, 25, 4, 4, p.lampGlow);
  });

  // Classic Saigon low plastic stools & folding table with iced coffee (ca phe sua da).
  const coffeeStools = prop(60, 34, [48, 16], g => {
    const { rect, frame, oval, shadow, ink } = g;
    shadow(30, 29, 27, 5);
    // Left blue plastic stool
    frame(4, 19, 13, 5, '#2b7bb9');
    rect(6, 20, 9, 2, '#5caee6');
    rect(5, 24, 3, 7, '#1d5685');
    rect(13, 24, 3, 7, '#1d5685');
    // Right red plastic stool
    frame(43, 19, 13, 5, '#d94545');
    rect(45, 20, 9, 2, '#ff7a7a');
    rect(44, 24, 3, 7, '#992a2a');
    rect(52, 24, 3, 7, '#992a2a');
    // Central low stainless folding table
    rect(21, 18, 2, 13, ink);
    rect(37, 18, 2, 13, ink);
    rect(23, 24, 14, 2, '#7f8c99');
    frame(18, 12, 24, 7, '#ced9e0');
    rect(19, 13, 22, 3, '#f2f7fa');
    // Two iced Vietnamese coffee glasses + teapot
    frame(22, 6, 5, 7, '#4f2c1d');
    rect(23, 7, 3, 2, '#fff6d6'); // ice & condensed milk
    frame(33, 6, 5, 7, '#4f2c1d');
    rect(34, 7, 3, 2, '#fff6d6');
    oval(30, 11, 3, 2, '#256d75');
  });

  // Lush Saigon royal palm with gracefully curved ringed trunk and layered emerald fronds.
  function makePalm(bend, height) {
    return prop(144, height, [18, 10], g => {
      const { rect, line, oval, shadow, ink, p } = g;
      shadow(74, height - 5, 34, 5);
      const crown = 72 + bend;
      const trunkH = height - 46;
      for (let i = 0; i < trunkH; i++) {
        const x = 72 + Math.round(bend * Math.sin(1.5 * i / trunkH));
        const w = 12 - Math.floor(i * 5 / trunkH);
        const y = height - i - 4;
        rect(x - (w >> 1), y, w, 1, ink);
        rect(x - (w >> 1) + 1, y, w - 2, 1, i % 5 === 0 ? '#5c423a' : '#8f6953');
        rect(x - (w >> 1) + 2, y, 2, 1, i % 5 < 2 ? '#785644' : '#d6a674');
      }
      // Green crownshaft
      rect(crown - 4, 40, 8, 12, p.leaves[1]);
      rect(crown - 3, 41, 3, 10, p.leaves[3]);
      for (const d of [-1, 1]) {
        for (let k = 0; k < 5; k++) {
          const span = [18, 38, 56, 46, 28][k];
          const lift = [28, 18, 4, -8, -20][k];
          for (let j = 1; j <= span; j++) {
            const t = j / span;
            const x = crown + d * j;
            const y = 42 - Math.round(lift * t + Math.sin(t * Math.PI) * (10 + k * 2));
            const h = Math.ceil((1 - t) * (10 + k * 3));
            if (j % 3 !== 1) {
              line(x, y, x + 5 * d, y + h, p.leaves[0], 2);
              line(x, y, x + 4 * d, y + h - 1, p.leaves[1 + (k % 2)], 2);
              if (j % 5 === 0) line(x, y, x + 3 * d, y + h - 3, p.leaves[3]);
            }
            rect(x, y, 2, 3, p.leaves[0]);
            rect(x, y, 2, 1, p.leaves[3 + (k % 2)]);
          }
        }
      }
      for (const cx of [crown - 4, crown + 1, crown + 5]) {
        oval(cx, 44 + (cx & 3), 3, 3, '#7a4b2a');
      }
    });
  }

  // Festive Saigon lantern pole with glowing crimson and gold silk lanterns.
  const lanternArch = prop(38, 72, [12, 8], g => {
    const { rect, frame, oval, line, shadow, ink } = g;
    shadow(19, 68, 14, 3);
    // Ornate dark-iron pole & stone plinth
    frame(13, 62, 12, 7, '#756678');
    rect(15, 63, 8, 2, '#c7b8c9');
    frame(17, 14, 5, 50, '#3e394f');
    rect(18, 16, 1, 46, '#7a7391');
    // Curved crossbar arms
    line(6, 20, 32, 20, ink, 3);
    line(6, 20, 32, 20, '#c79b6b', 1);
    rect(16, 8, 7, 7, '#c4513d');
    rect(18, 6, 3, 3, '#ffe066');
    // Hanging crimson & gold silk lanterns
    for (const [lx, col, hi] of [[7, '#ff5a5f', '#ffd0a6'], [31, '#f59e42', '#ffe066']]) {
      rect(lx, 21, 1, 5, ink);
      oval(lx, 31, 6, 7, ink);
      oval(lx, 31, 5, 6, col);
      oval(lx, 31, 2, 5, hi);
      rect(lx - 3, 24, 7, 2, '#ffe066');
      rect(lx - 3, 37, 7, 2, '#ffe066');
      rect(lx, 39, 1, 5, '#ff5a5f'); // tassel
    }
  });

  // Classic parked Saigon motorbike / scooter.
  const scooter = prop(44, 30, [34, 12], g => {
    const { rect, frame, oval, poly, shadow, ink } = g;
    shadow(22, 26, 20, 4);
    // Front & rear tires
    for (const wx of [10, 34]) {
      oval(wx, 23, 5, 5, ink);
      oval(wx, 23, 3, 3, '#4c495e');
      oval(wx, 23, 1, 1, '#dce3e8');
    }
    // Exhaust & footboard
    rect(13, 22, 18, 3, '#3b374a');
    rect(16, 20, 14, 2, '#8b97a3');
    // Rear body cowl (emerald teal)
    poly([[21, 14], [36, 14], [39, 21], [23, 21]], '#258a82', ink);
    rect(24, 15, 11, 2, '#5ec4b8');
    // Dark leather seat
    frame(20, 10, 15, 5, '#3b2d38');
    rect(22, 11, 10, 2, '#695264');
    // Front leg shield & handlebar stem
    poly([[10, 10], [16, 10], [19, 22], [13, 22]], '#258a82', ink);
    rect(11, 12, 3, 8, '#5ec4b8');
    // Handlebars, mirrors & warm headlight
    rect(10, 6, 7, 4, '#258a82');
    frame(6, 7, 5, 4, '#ffe066');
    rect(12, 3, 2, 4, ink);
    rect(11, 2, 4, 2, '#dce3e8');
    // Tail light
    rect(37, 15, 3, 3, '#ff5a5f');
  });

  // Tiered granite Nguyen Hue Lotus Fountain.
  const lotusFountain = prop(104, 52, [84, 28], g => {
    const { rect, oval, poly, shadow, ink, p } = g;
    shadow(52, 44, 50, 10);
    // Outer stone basin rim
    oval(52, 36, 48, 14, ink);
    oval(52, 35, 46, 13, '#d9c5a3');
    oval(52, 33, 44, 11, p.light);
    // Shimmering jade-teal fountain water
    oval(52, 34, 40, 9, '#256d75');
    oval(52, 34, 36, 7, '#38948e');
    oval(52, 33, 28, 5, '#68c4b8');
    // Water ripple highlights
    rect(26, 33, 12, 1, '#c9fff2');
    rect(62, 35, 14, 1, '#c9fff2');
    rect(42, 38, 18, 1, '#9be8dc');
    // Central tiered lotus pedestal
    oval(52, 31, 14, 5, '#8c7a6b');
    rect(46, 18, 12, 14, '#c7b299');
    rect(48, 18, 4, 13, p.light);
    oval(52, 19, 16, 5, ink);
    oval(52, 18, 15, 4, '#e6d5b8');
    oval(52, 18, 12, 3, '#4ca89b');
    // Pink & gold lotus petals at crown
    poly([[46, 17], [52, 7], [58, 17]], '#ff7a85', ink);
    poly([[42, 18], [47, 11], [52, 18]], '#ff5a5f', ink);
    poly([[52, 18], [57, 11], [62, 18]], '#ff5a5f', ink);
    rect(51, 9, 2, 6, '#ffe066');
  });

  PC.WorldLayout.defineProps(PC.Worlds['ho-chi-minh'], {
    ...furniture(),
    phoCart,
    coffeeStools,
    tropicalPalm: makePalm(14, 148),
    westPalm: makePalm(-14, 142),
    lanternArch,
    scooter,
    lotusFountain
  });
})(window);
