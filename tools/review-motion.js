// Playwright only. Observe the live buffer without changing production rendering.
() => {
  const {Renderer, EntityPool, CollisionSystem} = PixelCity;
  const ctx = Renderer.bufferCtx;
  const errors = new Set();
  const native = {};
  let frame = 0;
  const issue = message => errors.add(message);
  function inspect() {
    const {a,b,c,d} = ctx.getTransform();
    const x = Math.hypot(a,b), y = Math.hypot(c,d);
    if (!x || !y || !Number.isFinite(x+y) || Math.abs(x-y) > 0.0001 || Math.abs(a*c+b*d) > 0.0001*x*y)
      issue('Non-uniform scale or shear in the live buffer');
  }
  for (const method of ['transform','setTransform','scale','drawImage']) {
    native[method] = ctx[method];
    ctx[method] = function (...args) {
      if (method === 'drawImage' && args.length !== 3) {
        const source = args.length === 9 ? args.slice(3,5) : [args[0].width,args[0].height];
        const [w,h] = args.slice(-2).map(Math.abs);
        const [sw,sh] = source.map(Math.abs);
        // Allow at most half a pixel of independent rounding per dimension.
        if (Math.abs(w*sh-h*sw) > (sw+sh)/2)
          issue('Stretched sprite ' + sw + 'x' + sh + ' to ' + w + 'x' + h);
      }
      const result = native[method].apply(this,args);
      if (method !== 'drawImage') inspect();
      return result;
    };
  }
  const last = EntityPool.npcs.map(p => ({x:p.x,y:p.y,idle:0}));
  window.reviewUntil = seconds => {
    while (frame < seconds*30) {
      frame++;
      if (frame <= 750) window.__stepFrame(1/30);
      else EntityPool.updateAll(1/30, PixelCity.Game.elapsed + (frame-750)/30);
      EntityPool.npcs.forEach((p,i) => {
        if (!CollisionSystem.isPointWalkable(p.x,p.y)) issue('NPC ' + i + ' left the walkable area');
        const prev = last[i];
        if (!p.speed || !p.waypoints || p.waypoints.length < 2) return;
        if (Math.hypot(p.x-prev.x,p.y-prev.y) >= 1) {
          prev.x=p.x; prev.y=p.y; prev.idle=0;
        } else if (p.waitTimer <= 0 && ++prev.idle > 240) issue('NPC ' + i + ' stalled for over 8 seconds');
      });
      if (errors.size) break;
    }
    if (errors.size || seconds >= 120) Object.assign(ctx,native);
    return Array.from(errors, message => message + ' at frame ' + frame);
  };
}
