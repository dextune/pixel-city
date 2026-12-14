/* Bespoke 16-bit foreground props for New York City. */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const { prop, furniture } = PC.StreetKit;

  // Classic NYC hot dog & pretzel cart with blue/yellow striped umbrella
  const hotdogCart = prop(78, 72, [52, 16], g => {
    const { rect, frame, oval, poly, shadow, sign, p, ink } = g;
    shadow(40, 67, 31, 5);
    // Spoked cart wheels
    for (const wx of [22, 54]) {
      oval(wx, 63, 7, 7, ink);
      oval(wx, 63, 5, 5, '#7e8fa3');
      oval(wx, 63, 2, 2, p.light);
    }
    // Stainless steel cart body + warm counter
    frame(14, 38, 48, 24, '#c7d3de');
    rect(16, 40, 44, 4, '#eef5fa');
    rect(16, 46, 44, 10, '#264c82');
    rect(16, 56, 44, 4, '#f5c42e');
    // Condiment bottles & pretzel warmer
    frame(18, 30, 12, 9, '#a5d4f0');
    rect(20, 32, 8, 5, '#e89d48');
    rect(34, 33, 3, 6, '#e04238');
    rect(39, 33, 3, 6, '#f5c42e');
    rect(46, 34, 12, 5, '#8fa0b3');
    // Push handle
    rect(62, 42, 6, 3, ink);
    rect(66, 36, 3, 9, ink);
    // Umbrella pole
    frame(37, 16, 4, 24, '#6b7c91');
    // Blue & yellow striped NYC umbrella canopy
    for (let i = 0; i < 6; i++) {
      const x = 6 + i * 11;
      const top = 16 + Math.min(i, 5 - i) * 2;
      const col = i % 2 === 0 ? '#264c82' : '#f5c42e';
      poly([[39, 2], [x, top], [x, top + 6], [x + 5, top + 8], [x + 11, top + 6], [x + 11, top]], col, ink);
      rect(x + 1, top + 3, 9, 1, i % 2 === 0 ? '#4474ad' : '#ffe382');
    }
    rect(38, 0, 3, 4, ink);
    sign(38, 45, 'DOGS', '#c94a38', p.light, 1);
  });

  // Classic NYC cast-iron green subway entrance with twin glowing green globe lamps
  const subwayEntrance = prop(92, 64, [76, 18], g => {
    const { rect, frame, oval, line, sign, shadow, p, ink } = g;
    shadow(46, 59, 42, 5);
    // Concrete curb and descending steps
    frame(8, 36, 76, 24, '#6b7380');
    for (let s = 0; s < 5; s++) {
      rect(14 + s * 2, 39 + s * 4, 64 - s * 4, 3, s % 2 ? '#4d5563' : '#3a414d');
      rect(14 + s * 2, 39 + s * 4, 64 - s * 4, 1, '#9aa3b0');
    }
    // Classic NYC MTA green cast-iron railings (left, right, back)
    frame(6, 26, 6, 34, '#246648');
    frame(80, 26, 6, 34, '#246648');
    rect(6, 25, 80, 4, '#246648');
    rect(7, 26, 78, 1, '#4ca378');
    for (let x = 14; x < 78; x += 6) {
      rect(x, 29, 2, 26, '#1a4733');
      rect(x + 1, 29, 1, 26, '#35855e');
    }
    // Overhead green iron portal posts & sign beam
    frame(10, 8, 5, 22, '#246648');
    frame(77, 8, 5, 22, '#246648');
    rect(10, 8, 72, 4, '#1a4733');
    line(10, 10, 82, 10, '#4ca378');
    // Glowing green subway globe lamps
    for (const gx of [12, 79]) {
      oval(gx, 6, 6, 6, ink);
      oval(gx, 6, 5, 5, '#46cc7d');
      oval(gx - 1, 5, 2, 2, '#c8ffdc');
    }
    sign(46, 3, 'SUBWAY', '#1b2130', '#fff6de', 1);
    // Colored subway line bullets (A, C, F)
    oval(22, 18, 4, 4, '#2864b8');
    oval(32, 18, 4, 4, '#e67225');
    oval(42, 18, 4, 4, '#2e9e52');
  });

  // Manhattan corner newsstand & coffee kiosk
  const newsstand = prop(84, 68, [68, 18], g => {
    const { rect, frame, block, awning, sign, shadow, p, ink } = g;
    shadow(42, 63, 38, 5);
    block(6, 22, 66, 40, '#2a5747', '#1a382e', '#4d826e', 7);
    // Counter & open window interior
    frame(11, 30, 56, 17, '#1b2130');
    rect(13, 32, 52, 13, '#ffe29c');
    rect(13, 32, 52, 4, '#d6a465');
    // Vendor silhouette inside
    rect(34, 34, 8, 7, '#3b2824');
    rect(31, 41, 14, 5, '#264c82');
    // Magazine racks along lower front
    const covers = ['#e04238', '#f5c42e', '#3c85c4', '#e87d35', '#52ab67', '#d95b8c'];
    for (let i = 0; i < 6; i++) {
      frame(11 + i * 9, 49, 8, 10, covers[i]);
      rect(12 + i * 9, 51, 6, 2, p.light);
    }
    awning(4, 17, 74, 11, '#c94a38');
    sign(40, 4, 'NEWS', '#1b2130', '#f5c42e', 1);
  });

  // Fiery Central Park autumn maple tree
  const autumnTree = prop(92, 104, [24, 12], g => {
    const { rect, line, cluster, shadow, ink } = g;
    const autumnCols = ['#6e1f1b', '#a83328', '#d95b2b', '#f09d30', '#ffe073'];
    shadow(46, 98, 32, 6);
    // Sturdy dark maple trunk & roots
    rect(41, 52, 10, 46, ink);
    rect(43, 52, 5, 45, '#593d33');
    rect(44, 54, 2, 42, '#825d4e');
    line(46, 62, 26, 44, ink, 3);
    line(46, 60, 66, 42, ink, 3);
    line(46, 54, 46, 34, ink, 3);
    // Layered fiery autumn maple canopy
    cluster(25, 44, 20, autumnCols, 11);
    cluster(66, 42, 21, autumnCols, 29);
    cluster(46, 28, 25, autumnCols, 47);
    cluster(34, 32, 16, autumnCols, 63);
    cluster(58, 34, 16, autumnCols, 81);
    // Fallen autumn leaves at base
    for (let i = 0; i < 12; i++) {
      const lx = 18 + (i * 19) % 56;
      const ly = 94 + (i * 7) % 8;
      rect(lx, ly, 3, 2, i % 2 ? '#e68a2e' : '#c94a38');
    }
  });

  // Classic NYC red fire hydrant
  const fireHydrant = prop(22, 32, [14, 8], g => {
    const { rect, frame, oval, shadow, ink } = g;
    shadow(11, 28, 8, 3);
    frame(5, 24, 12, 5, '#9e2a24');
    frame(6, 11, 10, 14, '#d9382e');
    rect(8, 12, 3, 12, '#ff786b');
    // Side nozzles
    frame(2, 14, 5, 5, '#b8c4d0');
    frame(15, 14, 5, 5, '#b8c4d0');
    // Dome cap & top nut
    oval(11, 10, 6, 4, ink);
    oval(11, 10, 5, 3, '#d9382e');
    rect(9, 4, 4, 4, '#cfd9e3');
    rect(10, 5, 2, 2, '#ffffff');
  });

  // Classic NYC Taxi Stand & green street-sign pole
  const taxiStop = prop(36, 66, [12, 8], g => {
    const { rect, frame, sign, shadow, ink } = g;
    shadow(18, 62, 11, 3);
    frame(16, 18, 4, 44, '#596678');
    rect(17, 19, 1, 42, '#9aa8ba');
    frame(13, 57, 10, 5, '#3b4554');
    // Green NYC avenue street blades
    frame(4, 6, 28, 7, '#226946');
    rect(6, 8, 24, 2, '#fff6de');
    // Yellow TAXI sign below
    sign(18, 16, 'TAXI', '#f5c42e', ink, 1);
  });

  // Classic NYC Coffee, Bagel & Pretzel Kiosk Cart (distinct from west hotdogCart)
  const coffeeCart = prop(78, 72, [52, 16], g => {
    const { rect, frame, oval, poly, shadow, sign, p, ink } = g;
    shadow(40, 67, 31, 5);
    for (const wx of [22, 54]) {
      oval(wx, 63, 7, 7, ink);
      oval(wx, 63, 5, 5, '#6e5c52');
      oval(wx, 63, 2, 2, '#f5c42e');
    }
    // Deep forest-green & brass NYC coffee cart body
    frame(14, 38, 48, 24, '#245943');
    rect(16, 40, 44, 4, '#4b9473');
    rect(16, 46, 44, 10, '#9e4b3c');
    rect(16, 56, 44, 4, '#dfd4c3');
    // Brass espresso urn, pastry case & stacked coffee cups
    frame(18, 28, 12, 11, '#d9a441');
    rect(20, 30, 4, 7, '#ffe699');
    frame(32, 30, 16, 9, '#a5d4f0');
    rect(34, 33, 5, 4, '#d98a43');
    rect(41, 33, 5, 4, '#e6b16a');
    frame(50, 31, 8, 8, '#fff6de');
    rect(51, 34, 6, 2, '#245943');
    // Canopy side posts
    frame(16, 17, 3, 22, '#3d4859');
    frame(57, 17, 3, 22, '#3d4859');
    // Terracotta & cream striped pitched awning roof
    for (let i = 0; i < 7; i++) {
      const x = 9 + i * 9;
      const col = i % 2 === 0 ? '#9e4b3c' : '#fff6de';
      poly([[x + 2, 10], [x + 11, 10], [x + 9, 20], [x, 20]], col, ink);
      rect(x + 1, 19, 8, 2, i % 2 === 0 ? '#733126' : '#cfc2ae');
    }
    rect(11, 8, 56, 3, ink);
    sign(38, 45, 'CAFE', '#1b2130', '#ffe382', 1);
  });

  PC.WorldLayout.defineProps(PC.Worlds['new-york'], {
    ...furniture(),
    hotdogCart,
    subwayEntrance,
    newsstand,
    autumnTree,
    fireHydrant,
    taxiStop,
    coffeeCart
  });
})(window);
