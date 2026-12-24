(function(PC){
  'use strict';
  const lantern=PC.StreetKit.prop(42,92,[12,5],g=>{
    const {frame,rect,oval,shadow}=g;
    shadow(21,88,20,3);
    frame(18,3,6,86,'#643552');
    frame(14,79,14,10,'#392747');
    frame(14,6,14,36,'#261638');
    oval(21,23,11,15,'#ee3a41');
    oval(19,21,8,13,'#ff9049');
    for(let i=13;i<=32;i+=4)rect(13,i,17,1,'#cd4037');
    rect(15,16,3,12,'#ffe79b');rect(17,49,8,2,'#ffc065');
  });
  const prop=PC.StreetKit.prop;
  const cream='#ffe8b1',navy='#222043',gold='#ffb335',pink='#ff6156';
  const yatai=prop(104,71,[90,14],({rect,frame,oval,shadow,sign,awning,line,ink})=>{
    shadow(52,66,52,5);
    for(const x of [11,88]){frame(x,15,5,52,'#953747');oval(x+2,63,6,6,ink);oval(x+2,63,3,3,'#764562');}
    frame(14,18,75,28,'#7d394b');
    for(let x=18;x<88;x+=6)rect(x,20,2,22,'#5a2645');
    awning(6,5,96,10,'#c62a43',cream);
    sign(51,3,'TAKOYAKI','#8e132e',cream,2);
    for(const x of [9,94]){
      oval(x,26,6,9,ink);oval(x,26,5,8,pink);oval(x-1,25,3,6,'#ffc03f');rect(x-2,21,2,7,cream);
    }
    // Vendor in a tied hachimaki, leaning over the iron plate.
    frame(38,30,16,16,navy);rect(40,31,5,8,cream);frame(40,21,12,12,'#ffb879');
    rect(40,20,12,5,ink);rect(38,23,14,2,cream);rect(43,27,2,2,ink);rect(49,27,2,2,ink);
    rect(53,34,7,4,'#ffc179');line(59,32,65,40,gold);
    frame(5,43,92,18,'#9c253c');rect(6,44,90,3,'#ffb241');
    for(let i=11;i<95;i+=7)rect(i,49,2,10,'#db5c3b');
    frame(46,39,40,6,navy);
    for(let i=49;i<86;i+=6){oval(i,41,2,2,'#ed8025');rect(i-1,39,2,1,cream);}
    for(let i=0;i<3;i++){frame(18+i*6,34,5,9,i===0?pink:gold);rect(19+i*6,32,2,3,cream);}
    for(let i=11;i<92;i+=10)rect(i,47,2,2,cream);
  });
  const machine=prop(36,53,[30,10],({frame,rect,block,shadow,ink})=>{
    shadow(18,50,18,3);block(2,5,27,44,'#d82d43','#70234a','#ff8791',5);
    frame(4,7,24,23,'#fffbc8');
    for(let j=0;j<3;j++)for(let i=0;i<5;i++){
      const x=6+i*4,y=9+7*j;
      rect(x,y,3,4,['#13659d','#ff5e30','#42886b','#e39537'][(i+j)%4]);rect(x,y+4,3,1,ink);
    }
    frame(19,31,8,7,'#262343');rect(20,32,4,2,'#c8faff');frame(6,40,20,7,'#701c36');rect(8,41,15,1,cream);
  });
  const planter=prop(52,28,[44,7],({rect,frame,oval,shadow})=>{
    shadow(26,24,26,3);frame(3,15,46,10,'#7b3850');rect(4,16,44,2,'#d29172');
    for(let i=0;i<17;i++){
      const x=4+i*2.6,y=8+Math.round(4*Math.sin(i*2));
      oval(x,14,4,3,'#104155');rect(x,y,2,7,'#259472');
      if(i%2){oval(x,y,4,3,'#392651');oval(x,y-1,3,2,i%3?'#ab87ee':'#eb6dad');rect(x-1,y-2,2,1,cream);}
    }
  });
  // Festival cart. The cook pulls noodles from the kettle to warm a fresh bowl.
  const noodles=prop(110,77,[86,15],({rect:r,frame:f,oval:o,shadow,ink,line:l,block:b,sign:s,poly:p})=>{
   shadow(55,71,54,6);
   b(19,22,79,39,'#462547',ink,'#905347',7);
   for(let j=0;j<10;j++)r(22+j*7,24,4,27,'#66324a');
   b(8,13,89,10,'#256675','#193d59','#52b5bd',12);
   s(51,7,'RAMEN',navy,cream,2);
   for(let i=0;i<8;i++){f(9+11*i,22,12,9,'#274e7b');r(11+i*11,24,7,2,cream)}
   for(let x of [14,90]){
    f(x,25,4,47,'#ac553d');o(x+2,67,5,6,ink);o(x+2,67,3,4,'#8f6250');
    o(x,35,7,10,ink);o(x,35,6,9,pink);r(x-4,29,3,11,cream);
    for(let i=0;i<5;i++)r(x-5,29+i*3,11,1,'#bd2640');
   }
   // Paper-capped cook and apron.
   f(56,40,14,15,cream);f(56,30,13,13,'#f8ad69');
   r(56,30,13,4,ink);f(55,26,16,6,cream);r(58,28,8,1,'#8599b5');
   r(58,36,2,2,ink);r(64,36,2,2,ink);r(60,40,3,1,ink);
   r(56,46,15,10,'#235477');l(57,41,64,49,navy,2);
   b(9,54,87,11,'#9c443f','#502c45',gold,7);
   for(let j=0;j<10;j++)r(12+8*j,57,6,6,j%2?'#cd653d':'#d77c46');
   f(25,46,23,8,'#b6b8c3');o(36,46,11,3,ink);o(36,46,9,2,'#ae7551');
   for(let j=0;j<3;j++){o(57+10*j,50,5,3,cream);o(57+10*j,49,4,2,'#cb7729')}
   for(let x of [62,82]){o(x,73,9,2,ink);f(x-3,65,6,9,'#895144');o(x,65,8,3,ink);o(x,64,7,2,pink)}
  });
  const crates=prop(44,33,[40,10],({frame:f,rect:r,oval:o,shadow})=>{
   shadow(22,30,22,3);
   for(let i=0;i<2;i++){
    const x=4+i*18,y=8-i*5;
    for(let j=0;j<4;j++){f(x+j*4,y,4,15,j%2?navy:'#217556');r(x+j*4+1,y,2,3,gold)}
    f(x-2,y+8,20,12,'#cc5548');r(x,y+10,15,2,cream);
    for(let j=0;j<4;j++)r(x+j*4,y+13,2,5,navy)
   }
  });
  // Series of lamps over a temporary performance stage by Ebisu Bridge.
  const taiko=prop(117,72,[103,13],({rect:r,line:l,frame:f,poly:p,oval:o,block:b,ink,shadow})=>{
   shadow(59,62,57,9);
   b(6,57,96,8,'#903d4c','#58284b','#ebba7b',12);
   for(let j=0;j<8;j++){r(7+j*12,58,6,7,cream);r(7+j*12,58,6,2,gold)}
   for(const x of [9,101]){
    f(x,3,4,56,'#c46638');f(x-5,46,14,15,navy);o(x+2,54,5,5,ink);o(x+2,54,3,3,'#60456a');o(x+2,54,1,1,cream)
   }
   for(let i=0;i<93;i++){
    const y=6+Math.sin(i*Math.PI/92)*7;
    r(11+i,y,2,1,ink);
    if(i%12===4){const x=11+i;r(x,y,1,5,ink);o(x,y+6,5,6,ink);o(x,y+6,4,5,i%24===4?pink:gold);r(x-2,y+4,2,5,cream)}
   }
   // Twisted headbands and happi coats.
   for(let x of [30,76]){
    f(x-5,40,13,13,'#335f91');r(x,41,3,9,cream);f(x-5,31,13,12,'#f4b276');
    r(x-6,30,14,5,ink);r(x-7,34,16,2,cream);r(x+1,34,3,2,pink);r(x-2,37,2,2,ink);r(x+3,37,2,2,ink);
    for(let i=0;i<2;i++)r(x-3+i*7,51,4,6,ink)
   }
   for(let j=0;j<2;j++){
    const x=53+9*j;
    l(x,48,x+(j?4:-4),58,ink,3)
   }
   o(60,42,13,13,ink);o(60,42,12,12,'#bf382e');
   o(56,43,12,13,ink);o(56,43,11,12,gold);o(56,43,10,10,'#f6d690');
   for(let j=0;j<12;j++)r(55+9*Math.cos(j*.52),42+9*Math.sin(j*.52),2,2,navy)
  });
  const bicycle=prop(48,32,[40,6],({rect:r,frame:f,oval:o,line:l,shadow,ink})=>{
    shadow(24,28,24,4);
    for(const x of [10,37]){
      for(let i=-1;i<2;i++)l(x-6,20+6*i,x+6,20-6*i,'#a997ac');
      for(let i=0;i<52;i++)r(x+8*Math.sin(i*.12),20+8*Math.cos(i*.12),2,2,ink)
    }
    l(10,20,17,9,pink,2);l(17,9,31,10,pink,2);l(31,10,22,20,pink,2);l(10,20,22,20,pink,2);
    l(16,6,22,20,ink,2);l(30,4,37,20,cream,2);r(10,5,10,3,ink);r(26,2,8,2,ink);
    f(35,5,11,7,'#aa715c');r(36,6,9,2,gold)
  });
  const world=PC.Worlds.osaka;
  PC.WorldLayout.defineProps(world,{...PC.StreetKit.furniture(),lantern,machine,yatai,planter,noodles,crates,taiko,bicycle,trees:prop(66,70,[10,7],g=>g.tree(33,68,19)),board:prop(31,36,[25,6],g=>{g.shadow(15,32,15,3);g.frame(1,1,29,32,'#a45747');g.frame(3,3,25,26,'#242741');g.sign(15,4,'MENU',navy,gold);for(let i=0;i<4;i++)g.rect(6,17+i*3,18-i%2*6,1,cream)}),...Object.fromEntries(world.config.fronts.map(([id,x,y,w,h])=>[id,prop(w,h,null,g=>world.front(g,id))]))});
  // Fade a near facade only while the player is actually in the lane behind it.
  // Actor and signage details belong in prop-local space to respect depth sort.
  function drawProp(ctx){
   const p=PC.EntityPool.player;
   const hidden=p.x>=this.x-4&&p.x<this.x+this.sprite.width+4&&p.y<this.yBase&&p.y>this.y;
   if(hidden)ctx.globalAlpha=.34;
   ctx.drawImage(this.sprite,this.x,this.y);
   if(this.performance)world.drawAction(ctx,this.performance,this.x,this.y,PC.Game.elapsed);
   if(hidden)ctx.globalAlpha=1
  }
  world.createEntities=function(factory,cfg){
   for(let i=0;i<PC.EntityPool.props.length;i++){
    const prop=PC.EntityPool.props[i],type=cfg.foregroundProps[i].type;
    if(type==='taiko'||type==='noodles'||type==='crab'||type==='yatai')prop.performance=type;
    if(prop.performance||type==='playhouse'||type==='temple'||type==='fugu')prop.render=drawProp
   }
   return [];
  };
  const build=world.buildSprites;
  world.buildSprites=function(atlas){
    build(atlas);
    const {canvas,ctx}=atlas.createOffscreen(194,52);
    const {rect,frame,oval,poly,line,sign,ink}=PC.StreetKit.painter(ctx,world.config.palette);
    // Low open passenger launch with a wheelhouse aft.
    oval(102,44,88,6,'#090b27aa');
    for(let i=0;i<12;i++){
      const x=39+i*9,y=i%3===0?15:18;
      frame(x,y+7,9,9,['#ff7141','#fb9e39','#fbd061'][i%3]);
      frame(x+1,y,7,8,'#f79a62');rect(x+1,y,7,3,ink);rect(x+5,y+2,3,5,ink);
    }
    frame(145,8,29,23,gold);frame(146,11,24,12,'#398399');rect(152,11,2,12,cream);
    rect(158,11,2,12,cream);frame(142,6,35,4,cream);
    frame(149,1,4,6,pink);rect(150,1,2,3,cream);
    for(let x=29;x<145;x+=15)rect(x,22,2,10,cream);
    rect(28,21,119,2,cream);
    poly([[5,26],[30,29],[182,29],[185,39],[170,45],[25,45]],gold,ink);
    line(20,38,181,38,'#dd5530',3);line(28,30,181,30,cream,2);
    for(let i=0;i<4;i++){
      const x=41+i*39;oval(x,36,6,7,ink);oval(x,36,4,5,cream);oval(x,36,2,3,'#8f3045');
    }
    for(let i=0;i<3;i++){frame(84+i*9,32,8,9,navy);rect(86+i*9,34,4,4,cream)}
    atlas.worldSprites.launch=canvas;
    // Cached cars preserve the proportions of the viaduct as the consist passes.
    function stock(id,width,height,paint){
      const part=atlas.createOffscreen(width,height);
      paint(PC.StreetKit.painter(part.ctx,world.config.palette));
      atlas.worldSprites[id]=part.canvas;
    }
    stock('skiff',76,32,({rect:r,frame:f,oval:o,poly:p,line:l})=>{
      o(38,28,36,3,'#090c27a4');
      p([[1,18],[75,18],[71,27],[14,27]],'#e46637',ink);r(8,20,66,2,cream);
      f(20,5,38,14,'#38768c');r(24,6,27,8,'#fff0ac');
      for(let i=0;i<4;i++){r(25+i*7,6,1,8,ink);o(28+7*i,11,2,3,navy)}
      f(18,3,42,4,'#3e9ba6');
      r(47,0,2,4,gold);r(60,12,7,6,cream);r(59,10,9,2,pink);
      for(let i=0;i<5;i++)o(20+i*10,23,2,2,ink)
    });
    stock('loopLine',272,26,g=>{
      const {rect:r,frame:f,line:l}=g;
      for(let i=0;i<4;i++){
        const x=68*i;
        f(x,5,68,19,'#a7a6b0');r(x+3,4,61,3,'#e8e4ce');
        f(x+8,1,13,5,'#6a7188');f(x+40,1,18,5,'#6a7188');
        for(let j=0;j<8;j++){
          const u=x+2+j*8;
          if(j%3===1)f(u,7,8,15,'#817e8e');
          f(u,8,8,8,j%3?'#ffda8a':'#f79541');
          r(u+2,12,3,2,'#563a54')
        }
        r(x+1,17,66,4,'#f65726');r(x+2,17,64,1,'#ffad3d');
        for(let j=0;j<2;j++)f(x+7+j*42,23,12,3,ink)
      }
      f(259,6,13,13,'#2b2842');r(262,7,7,2,'#fd6d44');r(266,15,5,3,'#fff8b2')
    });
    for(let k=0;k<3;k++){
      stock('taxi'+k,51,29,({rect:r,frame:f,oval:o,poly:p})=>{
        const col=['#e66841','#182842','#40aa88'][k];
        o(25,24,24,4,'#1c152a');
        p([[2,15],[9,12],[16,5],[35,5],[42,12],[49,15],[48,22],[2,22]],col,ink);
        p([[13,12],[18,7],[32,7],[39,13]],'#a1d6eb',ink);
        r(14,5,20,2,'#efdabc');r(26,7,2,6,ink);
        r(5,17,42,2,'#f8ebc2');r(2,14,4,2,'#ff463a');r(44,14,5,3,'#ffffa7');
        r(20,2,9,4,ink);r(21,2,7,3,'#ffdf5f');
        for(let x of [11,39]){o(x,22,5,5,ink);o(x,22,2,2,'#9e9eb0')}
      })
    }
  };
})(window.PixelCity);
