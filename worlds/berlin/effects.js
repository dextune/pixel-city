/* Zero-GC Berlin live animations: S-Bahn on Stadtbahn viaduct, yellow U-Bahn on
   Oberbaum Bridge, Spree excursion boat, Fernsehturm sphere sparkle, water glints
   and drifting twilight leaves. */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const world = PC.Worlds.berlin;
  const round = Math.round;

  // Pre-allocated typed arrays (Zero-GC in animation loop)
  const GLINT_COUNT = 96;
  const glints = new Int16Array(GLINT_COUNT * 2);
  for (let i = 0; i < GLINT_COUNT; i++) {
    glints[i * 2] = 20 + round(PC.MathUtils.hash2D(i, 43) * 1240);
    glints[i * 2 + 1] = 434 + round(PC.MathUtils.hash2D(i, 79) * 67);
  }

  const LEAF_COUNT = 18;
  const leaves = new Int16Array(LEAF_COUNT * 3);
  for (let i = 0; i < LEAF_COUNT; i++) {
    leaves[i * 3] = round(PC.MathUtils.hash2D(i, 19) * 1280);
    leaves[i * 3 + 1] = 510 + round(PC.MathUtils.hash2D(i, 61) * 185);
    leaves[i * 3 + 2] = 10 + round(PC.MathUtils.hash2D(i, 97) * 14);
  }

  // Shimmering Spree water glints
  function spreeGlints(ctx, t) {
    ctx.fillStyle = '#ffe9ad';
    for (let i = 0; i < GLINT_COUNT; i++) {
      const x = glints[i * 2];
      const y = glints[i * 2 + 1];
      if (x < 836 || y < 431 || y > 503) continue;
      const phase = Math.sin(t * 2.4 + i * 0.9);
      if (phase < 0.42) continue;
      ctx.globalAlpha = phase * 0.72;
      ctx.fillRect(x + round(phase * 3), y, 4 + round(phase * 6), 1);
    }
    ctx.globalAlpha = 1;
  }

  // Iconic cream-yellow & carmine-red Berlin S-Bahn gliding along Stadtbahn viaduct (x=0..768)
  function sbahnTrain(ctx, t) {
    const trainLen = 196;
    const x = -trainLen + round((t * 58) % (768 + trainLen + 40));
    const y = 310;
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 296, 768, 34);
    ctx.clip();
    for (let c = 0; c < 4; c++) {
      const cx = x + c * 49;
      ctx.fillStyle = '#1c202c';
      ctx.fillRect(cx, y, 47, 16);
      // Iconic Berlin S-Bahn ochre-yellow upper body & carmine-red lower band
      ctx.fillStyle = '#e8b948';
      ctx.fillRect(cx + 1, y + 1, 45, 9);
      ctx.fillStyle = '#b5342d';
      ctx.fillRect(cx + 1, y + 10, 45, 5);
      // Warm lit passenger windows
      ctx.fillStyle = '#ffe9a8';
      for (let w = 0; w < 5; w++) {
        ctx.fillRect(cx + 4 + w * 8, y + 3, 6, 5);
      }
      // Roof pantograph & coupler
      ctx.fillStyle = '#4f5d78';
      ctx.fillRect(cx + 18, y - 2, 10, 2);
      if (c < 3) {
        ctx.fillStyle = '#1c202c';
        ctx.fillRect(cx + 47, y + 4, 2, 10);
      }
    }
    // Bright headlight beam on front car
    ctx.fillStyle = '#fff5d6';
    ctx.fillRect(x + trainLen - 4, y + 11, 3, 2);
    ctx.globalAlpha = 0.25;
    ctx.fillStyle = '#ffe38f';
    ctx.fillRect(x + trainLen - 1, y + 9, 18, 6);
    ctx.globalAlpha = 1;
    ctx.restore();
  }

  // Bright yellow BVG Berlin U-Bahn gliding through Oberbaum Bridge's twin towers (x=768..1280)
  function ubahnTrain(ctx, t) {
    const trainLen = 152;
    const span = 512 + trainLen + 60;
    const x = 1280 - round((t * 52 + 210) % span);
    const y = 332;
    ctx.save();
    ctx.beginPath();
    ctx.rect(768, 320, 512, 30);
    ctx.clip();
    for (let c = 0; c < 3; c++) {
      const cx = x + c * 51;
      ctx.fillStyle = '#1c202c';
      ctx.fillRect(cx, y, 49, 15);
      ctx.fillStyle = '#f2c84b';
      ctx.fillRect(cx + 1, y + 1, 47, 13);
      ctx.fillStyle = '#d49e2a';
      ctx.fillRect(cx + 1, y + 11, 47, 3);
      // Lit cabin windows
      ctx.fillStyle = '#fff5d6';
      for (let w = 0; w < 5; w++) {
        ctx.fillRect(cx + 4 + w * 8, y + 3, 6, 6);
      }
    }
    // Front headlight facing west
    ctx.fillStyle = '#fff5d6';
    ctx.fillRect(x + 1, y + 10, 3, 2);
    ctx.globalAlpha = 0.25;
    ctx.fillStyle = '#ffe38f';
    ctx.fillRect(x - 16, y + 8, 16, 6);
    ctx.globalAlpha = 1;
    // Occlude train behind Oberbaum Bridge's twin Gothic brick towers so it passes cleanly through
    for (let i = 0; i < 2; i++) {
      const tx = i === 0 ? 912 : 1038;
      ctx.fillStyle = '#1c202c';
      ctx.fillRect(tx, 320, 37, 30);
      ctx.fillStyle = '#b55d47';
      ctx.fillRect(tx + 1, 320, 35, 30);
      ctx.fillStyle = '#7a3529';
      ctx.fillRect(tx + 34, 320, 2, 30);
      ctx.fillStyle = '#ece0cb';
      ctx.fillRect(tx + 12, 320, 12, 16);
      ctx.fillStyle = '#2b3344';
      ctx.fillRect(tx + 14, 320, 8, 14);
      ctx.fillStyle = '#ffe38f';
      ctx.fillRect(tx + 15, 320, 6, 12);
    }
    ctx.restore();
  }

  // Spree River glass-roofed excursion boat with animated wake and reflection
  function spreeBoat(ctx, t) {
    const a = t * 0.085 + 0.6;
    const x = 1088 + round(145 * Math.cos(a));
    const y = 476 + round(1.2 * Math.sin(t * 2.2));
    const dir = Math.sin(a) > 0 ? 1 : -1;
    // Trailing foam wake
    ctx.fillStyle = '#f5e2ba';
    for (let i = 0; i < 24; i++) {
      const dist = 34 + i * 3;
      ctx.globalAlpha = Math.abs(Math.sin(a)) * (0.65 - i * 0.025);
      ctx.fillRect(x + dir * dist, y + 4 + round(Math.sin(i * 2.1 + t * 6) * 2), 6, 1);
    }
    ctx.globalAlpha = 1;
    // Hull outline & deck
    ctx.fillStyle = '#1c202c';
    ctx.fillRect(x - 42, y - 6, 84, 11);
    ctx.fillStyle = '#ece0cb';
    ctx.fillRect(x - 40, y - 5, 80, 6);
    ctx.fillStyle = '#2d4a7a';
    ctx.fillRect(x - 38, y + 1, 76, 3);
    // Glass panoramic cabin
    ctx.fillStyle = '#1c202c';
    ctx.fillRect(x - 30, y - 14, 60, 9);
    ctx.fillStyle = '#ffe38f';
    for (let wx = -27; wx <= 21; wx += 8) {
      ctx.fillRect(x + wx, y - 12, 6, 5);
    }
    ctx.fillStyle = '#d6c3a5';
    ctx.fillRect(x - 32, y - 15, 64, 2);
    // Water reflection beneath hull
    for (let j = 0; j < 5; j++) {
      ctx.globalAlpha = 0.34 - j * 0.055;
      ctx.fillStyle = j % 2 ? '#ffe38f' : '#2d4a7a';
      ctx.fillRect(x - 34 + round(Math.sin(j + t * 4.5) * 4), y + 6 + j * 2, 68 - j * 5, 1);
    }
    ctx.globalAlpha = 1;
  }

  // Sparkling Fernsehturm steel sphere cross & Weltzeituhr pulse
  function skylineSparkles(ctx, t) {
    const glint = 0.5 + 0.5 * Math.sin(t * 2.8);
    if (glint > 0.35) {
      ctx.globalAlpha = glint * 0.9;
      ctx.fillStyle = '#fff9de';
      const arm = 6 + round(glint * 8);
      ctx.fillRect(1012 - arm, 141, arm * 2 + 1, 2);
      ctx.fillRect(1011, 141 - arm, 2, arm * 2 + 1);
      ctx.globalAlpha = 1;
    }
    // Subtle rotating timezone highlight on the Weltzeituhr drum
    const offset = round((t * 6) % 28);
    ctx.fillStyle = '#fff5d6';
    ctx.fillRect(1182 + offset, 306, 3, 4);
    ctx.fillStyle = '#7be3d2';
    ctx.fillRect(1182 + ((offset + 14) % 28), 312, 3, 4);
  }

  // Gentle golden autumn leaves drifting across the foreground promenade
  function driftingLeaves(ctx, t) {
    for (let i = 0; i < LEAF_COUNT; i++) {
      const baseX = leaves[i * 3];
      const baseY = leaves[i * 3 + 1];
      const spd = leaves[i * 3 + 2];
      const x = round((baseX + t * spd) % 1280);
      const y = baseY + round(Math.sin(t * 1.9 + i * 1.3) * 7);
      ctx.fillStyle = (i & 1) ? '#e8a85a' : '#d96255';
      ctx.fillRect(x, y, 2, 2);
    }
  }

  world.renderBehindEntities = function (ctx, t) {
    spreeGlints(ctx, t);
    skylineSparkles(ctx, t);
    sbahnTrain(ctx, t);
    ubahnTrain(ctx, t);
    spreeBoat(ctx, t);
  };

  world.renderAboveEntities = function (ctx, t, cfg, math, custom) {
    if (custom) return;
    driftingLeaves(ctx, t);
    const d=PC.DialogueSystem;
    if (d.active && d.landmark) {
      if(d.landmark.id==='imbiss' || d.landmark.id==='linden'){
        const x=d.landmark.id==='imbiss'?525:95;
        for(let i=0;i<8;i++){
          const a=(t*24+i*5)%35;
          ctx.fillStyle='#ffedce';
          ctx.fillRect(x+round(4*Math.sin(a*.24)+i*2),(x===525?577:552)-round(a),3,2);
        }
      }else{
        const x=d.landmark.id==='east_side'?1070:431;
        const y=x===431?428:548;
        for(let i=0;i<9;i++){
          ctx.fillStyle=i%2?'#fff7bf':'#ffa854';
          ctx.fillRect(x+round(25*Math.cos(t+i*2.1)),y+round(22*Math.sin(t+i*2.1)),3,3);
        }
      }
    }
  };
})(window);
