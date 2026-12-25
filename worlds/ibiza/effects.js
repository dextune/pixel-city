(function (global) {
  'use strict';
  const PC = global.PixelCity;
  const world = PC.Worlds.ibiza;
  const round = Math.round;
  const glints = new Int16Array(100 * 2);
  for (let i = 0; i < glints.length; i += 2) {
    glints[i] = 747 + round(PC.MathUtils.hash2D(i, 93) * 538);
    glints[i + 1] = 232 + round(PC.MathUtils.hash2D(i, 39) * 237);
  }

  function mill(ctx, t) {
    for (let i = 0; i < 6; i++) {
      const angle = t * 0.59 + Math.PI * i / 3;
      const dx = Math.cos(angle), dy = Math.sin(angle);
      for (let r = 0; r < 44; r++) {
        const x = 94 + r * dx, y = 140 + r * dy;
        ctx.fillStyle = '#5a3540';
        ctx.fillRect(round(x), round(y), 2, 2);
        if (r < 17 || r > 41) continue;
        ctx.fillStyle = '#fff4cf';
        for (let j = 1; j < r * 0.19; j++) ctx.fillRect(round(x - j * dy), round(y + j * dx), 2, 2);
      }
    }
    ctx.fillStyle = '#803f31';
    ctx.fillRect(92, 138, 6, 6);
  }

  function surf(ctx, t) {
    ctx.fillStyle = '#f2fff3';
    for (let x = 900; x < 1280; x += 2) {
      const phase = t * 1.5 + x * 0.041;
      const y = world.shoreline(x) - 6 + round(5 * Math.cos(phase));
      ctx.fillRect(x, y, 2, 2);
      if (Math.sin(phase) > 0) ctx.fillRect(x, y - 4, 2, 1);
      if ((x & 7) === 0) ctx.fillRect(x, y - 9, 3, 1);
    }
    for (let i = 0; i < glints.length; i += 2) {
      const x = glints[i], y = glints[i + 1];
      if (x > 1070 && y > 251 && y < 320) continue;
      const phase = Math.sin(t * 2.8 + i);
      if (phase < 0.45) continue;
      ctx.globalAlpha = phase * 0.85;
      ctx.fillRect(x + round(phase * 4), y, 3 + round(5 * phase), 1);
      if (phase > 0.99) ctx.fillRect(x + 7, y - 2, 1, 5);
    }
    ctx.globalAlpha = 1;
  }

  // Lateen sail and hull, clipped by the frame at the end of a crossing.
  function sail(ctx, t) {
    const x = 209 + round((t * 16 + 636) % 1192);
    const y = 415 + round(1.6 * Math.sin(2.4 * t));
    ctx.save();
    ctx.beginPath();
    ctx.rect(555, 0, 725, 433);
    ctx.clip();
    ctx.fillStyle = '#e8fff0';
    for (let j = 0; j < 40; j++) ctx.fillRect(x - 27 - j, y + 5 + round(Math.sin(t * 5 + j) * 2), 3, 1);
    ctx.fillStyle = '#194064';
    ctx.fillRect(x - 1, y - 74, 2, 74);
    ctx.fillRect(x - 26, y - 5, 60, 8);
    for (let j = 0; j < 5; j++) ctx.fillRect(x - 24 + j, y + 2 + j, 54 - 3 * j, 1);
    ctx.fillStyle = '#fff7d7';
    ctx.fillRect(x - 24, y - 4, 56, 5);
    for (let i = 0; i < 56; i++) {
      ctx.fillStyle = i > 38 && i < 47 ? '#eb574a' : '#fffce7';
      const w = 1 + Math.floor(i * 0.45);
      ctx.fillRect(x - w - 2, y - 68 + i, w, 1);
      if (i > 9) {
        ctx.fillStyle = '#f7d599';
        ctx.fillRect(x + 2, y - 68 + i, Math.ceil((i - 8) * 0.63), 1);
      }
    }
    ctx.fillStyle = '#e5434b';
    ctx.fillRect(x - 12, y - 73, 11, 5);
    for (let j = 0; j < 5; j++) {
      ctx.globalAlpha = 0.29 - j * 0.05;
      ctx.fillStyle = '#fafffa';
      ctx.fillRect(x - 20 + round(5 * Math.cos(t * 5 + j)), y + 9 + j * 3, 46 - j * 4, 2);
    }
    ctx.restore();
  }

  // The double-ended ferry slows near each end of the channel.
  function ferry(ctx, t) {
    const a = t * 0.097 + 1.09;
    const x = 1012 + round(210 * Math.cos(a));
    const y = 336 + round(1.2 * Math.sin(2.3 * t));
    const dir = Math.sin(a) > 0 ? 1 : -1;
    ctx.fillStyle = '#e8fff0';
    for (let i = 0; i < 28; i++) {
      const length = 22 + i * 3;
      ctx.globalAlpha = Math.abs(Math.sin(a)) * (1 - i / 28);
      ctx.fillRect(x + dir * length, y + 3 + round(Math.sin(i * 3 + t * 7) * 3), 6, 2);
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#163f5d';
    ctx.fillRect(x - 41, y - 8, 83, 7);
    for (let j = 0; j < 6; j++) ctx.fillRect(x - 39 + j, y - 1 + j, 79 - j * 2, 1);
    ctx.fillRect(x - 33, y - 16, 67, 9);
    ctx.fillRect(x - 22, y - 24, 45, 9);
    ctx.fillRect(x + 2, y - 36, 2, 15);
    ctx.fillRect(x - 2, y - 32, 10, 1);
    ctx.fillStyle = '#fff7da';
    ctx.fillRect(x - 39, y - 7, 79, 6);
    ctx.fillRect(x - 32, y - 15, 65, 8);
    ctx.fillRect(x - 21, y - 23, 43, 8);
    ctx.fillStyle = '#be4943';
    ctx.fillRect(x + 4, y - 36, 10, 5);
    ctx.fillRect(x - 37, y - 2, 75, 3);
    ctx.fillRect(x - 11, y - 29, 8, 5);
    ctx.fillStyle = '#305375';
    for (let j = -29; j < 30; j += 6) ctx.fillRect(x + j, y - 13, 4, 4);
    for (let j = -18; j < 19; j += 6) ctx.fillRect(x + j, y - 21, 4, 4);
    for (let j = 0; j < 6; j++) {
      ctx.globalAlpha = 0.4 - j * 0.05;
      ctx.fillStyle = j % 3 ? '#e6fff1' : '#1c6891';
      ctx.fillRect(x - 33 + round(Math.sin(j + t * 5) * 6), y + 6 + j * 2, 68 - j * 4, 2);
    }
    ctx.globalAlpha = 1;
  }

  world.renderBehindEntities = function (ctx, t) {
    mill(ctx, t);
    surf(ctx, t);
    ferry(ctx, t);
    sail(ctx, t);
  };

  world.renderAboveEntities = function (ctx, t, cfg, math, custom) {
    if (custom) return;
    const d = PC.DialogueSystem;
    if (d.active && d.landmark) {
      const gate = d.landmark.id === 'gate';
      for (let i=0;i<7;i++) {
        const h=round((t*16+i*7)%43);
        ctx.fillStyle=i%2?'#ffd669':'#fffdea';
        ctx.fillRect((gate?320:822)+round(19*Math.sin(h*.11+i)),(gate?319:456)-h,3,3);
      }
    }
    for (let i = 0; i < 14; i++) {
      const h = 1 + round((0.5 + 0.5 * Math.sin(t * 7 + i * 1.4)) * 6);
      ctx.fillStyle = i % 3 === 0 ? '#ffbf45' : '#53ffdc';
      ctx.fillRect(1044 + i * 4, 597 - h, 3, h);
    }
  };
})(window);
