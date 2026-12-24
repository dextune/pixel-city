/* Cruise wake direction, moving train and flywheel cabins. All expensive
   geometry and vehicle sprites are cached on world activation. */
(function(PC){
 'use strict';
 const world=PC.Worlds.osaka,round=Math.round,sin=Math.sin,cos=Math.cos;
 const colors=['#ff978c','#ffbb48','#f06aa0','#a5f2fc','#fffed5','#b0aeff'];
 const vehicles=['taxi0','taxi1','taxi2'];
 const bank=world.config.bank,lane=world.config.lane;
 const xSparks=new Uint16Array(410),ySparks=new Uint16Array(410);
 for(let i=0;i<410;i++){
   const x=i*257%1280;
   xSparks[i]=x;ySparks[i]=bank(x)+11+i*29%80;
 }
 function lights(ctx,t,show){
  for(let i=0;i<410;i++){
    const x=xSparks[i],y=ySparks[i],b=sin(t*2.2+i*2.57);
    if(b<.04)continue;
    ctx.fillStyle=colors[show?(i+Math.floor(t*8))%6:Math.floor(x/76)%6];
    ctx.globalAlpha=b*(show?.94:.49);
    ctx.fillRect(x+round(6*sin(t*2+i)),y,3+i%9,1+i%2)
  }
  ctx.globalAlpha=1;
 }
 function launch(ctx,t,atlas){
   const u=round(1355-(t*61)%1430),v=bank(u)+34+round(sin(t*2));
   ctx.fillStyle='#81c7de9c';
   for(let i=0;i<22;i++){
     const d=(i*7+t*50)%40;
     ctx.fillRect(u+32+round(d),v+round((i%2?-1:1)*d*.21),4+i%5,1)
   }
   ctx.drawImage(atlas.skiff,u-34,v-28);
   const x=round((t*50)%1570)-120,y=bank(x)+73+round(sin(t*2.4)*2);
   for(let j=0;j<56;j++){
     const k=(j*97+t*52)%96,a=round(x-55-k),b=bank(a)+73+round((j%2?-1:1)*(.13*k+j%7));
     ctx.fillStyle=j%4?'#6cbbd97a':'#fffcdbae';ctx.fillRect(a,b,5+j%8,1)
   }
   for(let j=0;j<43;j++){
     const a=x-61+round((j*67+sin(t*3+j)*7)%119);
     ctx.fillStyle=j%3?'#ffbe5059':'#ff78415e';
     ctx.fillRect(a,y+5+j%21,3+j%13,1);
   }
   // Stern to port. The live launch is covered by the complete bridge deck.
   ctx.save();ctx.translate(x+68,y-32);ctx.scale(-.7,.7);ctx.drawImage(atlas.launch,0,0);ctx.restore()
 }
 function wheel(ctx,t,show){
   for(let i=0;i<14;i++){
     const a=t*.29+i*Math.PI/7,x=1169+round(40*sin(a)),y=88+round(73*cos(a));
     ctx.fillStyle='#201331';ctx.fillRect(x-6,y-6,13,12);ctx.fillRect(x-1,y-10,3,5);
     ctx.fillStyle=show?colors[(Math.floor(t*6)+i)%6]:'#fc9f2f';
     ctx.fillRect(x-5,y-5,11,10);
     ctx.fillStyle='#562e5e';ctx.fillRect(x-4,y-4,9,6);
     ctx.fillStyle='#faffec';ctx.fillRect(x-3,y-3,2,4);ctx.fillRect(x+1,y-3,3,4);
     ctx.fillStyle='#fc6756';ctx.fillRect(x-5,y+3,11,2);
   }
   for(let j=0;j<30;j++){
     const a=j*Math.PI/15;
     ctx.fillStyle=show?colors[(j+Math.floor(t*7))%6]:(j+Math.floor(t*4))%3?'#ffad31':'#ffffcd';
     ctx.fillRect(1168+round(33*sin(a)),87+round(62*cos(a)),3,3)
   }
 }
 function cab(ctx,x,dir,model){
   if(x<584)return;
   const lo=Math.max(584,Math.min(1240,x-20)),hi=Math.min(1280,Math.max(624,x+20));
   const y=lane[Math.min(1280,x)]+(dir>0?12:-11);
   // Rotate the entire sprite, including its headlight. No scale along the bend.
   ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(lane[hi]-lane[lo],hi-lo));ctx.scale(dir,1);
   ctx.fillStyle=dir>0?'#ffebac29':'#fff3c531';ctx.fillRect(18,-7,27,5);
   ctx.drawImage(PC.SpriteAtlas.worldSprites[vehicles[model]],-25,-22);ctx.restore()
 }
 function parade(ctx,t){
   for(let i=0;i<3;i++)cab(ctx,round(1314-(t*79+i*239)%717),-1,i);
   for(let i=0;i<4;i++)cab(ctx,round(557+(t*61+i*192)%768),1,i%3)
 }
 function dialogue(key){
   const ui=PC.DialogueSystem;
   return ui.active&&ui.landmark&&ui.landmark.id===key;
 }
 world.renderBehindEntities=function(c,t,cfg,mu,cache){
   const atlas=cache.worldSprites;
   const concert=dialogue('osaka7');
   const train=round((181*t+1250)%1730)-280;
   c.drawImage(atlas.loopLine,train,138);
   // Restore the opaque buildings in front of the train.
   c.drawImage(atlas.facades,0,136,1280,30,0,136,1280,30);
   wheel(c,t,dialogue('osaka6'));
   lights(c,t,concert);
   launch(c,t,atlas);
   c.drawImage(atlas.span,480,245,390,278,480,245,390,278);
   parade(c,t);
   for(let j=0;j<27;j++){
     c.fillStyle=(Math.floor(t*8)+j)%4?'#ff6951':'#fff6be';
     c.fillRect(432+j*3,96,2,2);c.fillRect(432+j*3,202,2,2)
   }
   if(concert){
    // A wave of bulbs travels down both sides when the player uses the bridge.
    for(let i=0;i<41;i++){
     const y=305+i*4;
     const x=y<390?514+(y-303)*88/87:602+(y-390)*70/102;
     c.fillStyle=colors[(i+Math.floor(t*8))%6];c.fillRect(round(x)-1,y-16,5,4);
     if(y<=440)c.fillRect(round(y<366?660+(y-269)*58/97:718+(y-366)*108/75)-1,y-16,5,4)
    }
   }
 };
 world.drawAction=function(c,type,left,top,t){
  if(type==='taiko'){
   const show=dialogue('osaka12');
   for(let i=0;i<2;i++){
    const x=left+(i===0?36:70),y=top+44,d=i===0?1:-1;
    const tilt=(.5+.5*sin(t*(show?15:8)+i*3.1));
    c.fillStyle='#ffb068';c.fillRect(x-2,y-3,6,5);
    c.fillStyle='#fff4cc';
    for(let j=0;j<12;j++)c.fillRect(x+round(j*(1-tilt*.65))*d,y-round(j*tilt*1.6),2,2)
   }
   for(let j=0;j<8;j++){
     const x=left+15+12*j,y=top+12+round(7*sin((j*12+4)*Math.PI/92));
     c.fillStyle=show?colors[(j+Math.floor(t*9))%6]:'#fff1a8';
     if(show||sin(t*6+j)>.62)c.fillRect(x-2,y-3,5,7)
   }
   return
  }
  if(type==='noodles'){
   const dy=round((sin(t*2.8)+1)*6);
   c.fillStyle='#ffb976';c.fillRect(left+49,top+39-dy,8,4);
   c.fillStyle='#fff2ad';c.fillRect(left+34,top+40-dy,18,2);
   for(let j=0;j<3;j++)c.fillRect(left+35+j*3,top+41-dy,1,dy+5);
   return
  }
  if(type==='crab'){
  // Hinged claw tips, then a pulse of light from the restaurant marquee.
  const show=dialogue('osaka13');
  for(let d=-1;d<=1;d+=2){
    const x=942+d*63,y=393,n=4+round((show?7:4)*sin(t*3+d*2));
    for(let j=0;j<13;j++){
      const w=2+round(j*.36);
      c.fillStyle='#fb4226';c.fillRect(x-13+round(n*(13-j)/15),y-18+j,w,3);
      c.fillStyle='#ff8c35';c.fillRect(x+13-round(n*(13-j)/15)-w,y-18+j,w,3);
    }
  }
  if(show){
    for(let i=0;i<19;i++){
      c.fillStyle=colors[(Math.floor(t*8)+i)%6];
      c.fillRect(836+i*11,475,5,2)
    }
  }
  return
  }
  const alpha=c.globalAlpha;
  // Steam dissipates above the grill. A fresh batch is served on interaction.
  for(let j=0;j<(dialogue('osaka9')?25:9);j++){
    const v=(t*15+j*6.3)%38;
    c.globalAlpha=(38-v)*.012*alpha;c.fillStyle='#fff6dd';
    c.fillRect(275+j%4*7+round(sin(j+t*2.5)*5),583-round(v),3+j%3,2+j%4)
  }
  c.globalAlpha=alpha;
 };
})(window.PixelCity);
