(function (global) {
  'use strict';
  const world = global.PixelCity.Worlds['mexico-city'];
  const paper = ['#de3e63', '#ffbb36', '#149386', '#e96f36', '#af54a7'];
  const flag = ['#137865', '#fff5d2', '#c83642'];
  const flagShade = ['#155551', '#efc291', '#972941'];
  const round = Math.round;

  function nationalFlag(ctx, t) {
    let centerY = 0;
    for (let i = 0; i < 99; i++) {
      const y = 292 + round(Math.sin(t * 3.8 - i * 0.105) * (i * 0.065) + Math.sin(i * 0.04) * 4);
      const col = Math.floor(i / 33);
      ctx.fillStyle = Math.sin(t * 3.8 - i * 0.105) < -0.57 ? flagShade[col] : flag[col];
      ctx.fillRect(886 + i, y, 1, 53);
      ctx.fillStyle = '#74383e';
      ctx.fillRect(886 + i, y + 53, 1, 1);
      if (i === 49) centerY = y + 26;
    }
    ctx.fillStyle = '#73402a';
    ctx.fillRect(930, centerY - 7, 10, 9);
    ctx.fillRect(928, centerY - 6, 4, 3);
    ctx.fillRect(937, centerY - 4, 6, 9);
    ctx.fillStyle = '#b56929';
    ctx.fillRect(932, centerY - 4, 4, 8);
    ctx.fillRect(939, centerY - 2, 6, 4);
    ctx.fillStyle = '#e89524';
    ctx.fillRect(926, centerY - 5, 3, 2);
    ctx.fillRect(931, centerY + 2, 4, 3);
    ctx.fillStyle = '#266747';
    ctx.fillRect(927, centerY + 4, 15, 4);
    ctx.fillRect(925, centerY, 3, 5);
    ctx.fillRect(943, centerY + 3, 3, 4);
  }

  function garland(ctx, t, left, right, top, dip) {
    const count = Math.floor((right - left) / 16);
    for (let i = left; i < right; i++) {
      const u = (i - left) / (right - left);
      ctx.fillStyle = '#512f44';
      ctx.fillRect(i, top + round(4 * dip * u * (1 - u)), 1, 1);
    }
    for (let i = 0; i < count; i++) {
      const u = (i + 0.5) / count;
      const x = round(left + (right - left) * u) - 6;
      const y = top + round(4 * dip * u * (1 - u));
      const h = 10 + round(2 * Math.sin(i - t * 3));
      ctx.fillStyle = paper[i % paper.length];
      ctx.fillRect(x, y, 12, h);
      ctx.fillRect(x + 2, y + h, 3, 2);
      ctx.fillRect(x + 7, y + h, 3, 2);
      ctx.fillStyle = '#ffda96';
      ctx.fillRect(x + 2, y + 3, 2, 2);
      ctx.fillRect(x + 8, y + 3, 2, 2);
      ctx.fillRect(x + 5, y + 5, 2, 3);
    }
  }

  world.renderBehindEntities = function (ctx, t) {
    const dialogue = global.PixelCity.DialogueSystem;
    const visit = dialogue.active && dialogue.landmark ? dialogue.landmark.id : '';
    nationalFlag(ctx, t);
    garland(ctx, t, 35, 262, 468, 19);
    garland(ctx, t, 962, 1240, 467, 20);
    for (let i = 0; i < 23; i++) {
      const age = (i * 0.137 + t * 0.071) % 1;
      ctx.globalAlpha = (1 - age) * 0.36;
      ctx.fillStyle = '#ffdfc1';
      ctx.fillRect(1114 + round(64 * age + 7 * Math.sin(i + t)), 64 - round(31 * age), 9 + (i % 6) * 2, 4 + i % 5);
    }
    ctx.globalAlpha = 1;

    garland(ctx,t,985,1127,570,11);
    const phase=((t+4.8)%8+8)%8;
    const walk=phase<4.8;
    for(let i=0;i<2;i++){
      const x=i===0?618:673,y=i===0?484:433;
      ctx.fillStyle=walk?'#60f8a2':'#ff6a56';
      ctx.fillRect(x-2,y-(walk?26:34),5,5);
    }
    if(walk)for(let i=0;i<4;i++){
      const u=(phase-.16*i)/4.2;
      if(u<0||u>1)continue;
      const x=631+9*i,y=round(425+70*(i%2?u:1-u));
      ctx.fillStyle='#402339';
      ctx.fillRect(x-3,y-12,7,12);
      ctx.fillStyle=paper[i];
      ctx.fillRect(x-2,y-7,5,5);
      ctx.fillStyle='#ffbf85';
      ctx.fillRect(x-2,y-11,5,3);
    }
    if(visit==='music'||visit==='plaza'){
      for(let i=0;i<31;i++){
        const x=round(976+i*5+5*Math.sin(5*t+i)),y=round(550+(i*37+t*49)%100);
        ctx.fillStyle=paper[i%5];
        ctx.fillRect(x,y,3,2);
      }
    }

  };

  world.renderAboveEntities = function (ctx, t, cfg, math, custom) {
    if (custom) return;
    for (let i = 0; i < 42; i++) {
      const age = (t * 0.15 + i * 0.237) % 1;
      const tree = i % 4;
      const x = tree === 0 ? 34 : tree === 1 ? 309 : tree === 2 ? 948 : 1240;
      const y = tree === 0 || tree === 3 ? 487 : 637;
      ctx.fillStyle = i % 2 ? '#ffbddd' : '#c565b6';
      ctx.fillRect(x + round(56 * Math.sin(i * 31) + age * 29 + Math.cos(t * 3 + i) * 9),
        y + round(age * 87), 3, 2);
    }
    for (let i = 0; i < 8; i++) {
      const u = (t * 0.63 + i * 0.17) % 1;
      ctx.fillStyle = '#fff1c3';
      ctx.globalAlpha = (1 - u) * 0.6;
      ctx.fillRect(1022 + i * 3 + round(Math.sin(i + 4 * t) * 3), 511 - round(u * 14), 3, 4);
    }
    ctx.globalAlpha = 1;
  };
})(window);
