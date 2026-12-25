(function(PC){
 'use strict';
 const W=PC.Worlds.tokyo,C=W.config,prop=PC.StreetKit.prop;
 const ink='#17122c',aub='#49203b',dark='#78273e',red='#db3438',gold='#ffb341',peach='#ff8058',light='#fff0b2',mint='#7cd8b7',blue='#1a4862';
 const cloth=['#a31936','#2b4171','#007475','#bc472b','#893559','#20405a','#cd333e','#573475'];
 const types={};
 function item(g,x,y,k){
  const {rect:r,oval:o,frame:f,line:l}=g;
  switch(k){
   case 0: // Fox mask
    for(const d of [-1,1]){r(x+d*3-1,y-9,3,5,light);r(x+d*3,y-8,1,4,red)}
    o(x,y-4,4,4,light);r(x-3,y-5,2,1,ink);r(x+2,y-5,2,1,ink);r(x,y-2,1,2,red);break;
   case 4:
    f(x-3,y-9,7,10,'#29716a');r(x-1,y-12,3,5,light);r(x-3,y-7,5,4,light);r(x-1,y-7,2,3,red);break;
   case 5:
    for(let i=0;i<3;i++){o(x,y-2-3*i,5,2,'#c05a28');r(x-3,y-3-3*i,7,2,gold)}break;
   case 6:
    o(x,y-8,5,4,peach);for(let i=-4;i<=4;i+=2)l(x,y,x+i,y-9,light);r(x-1,y-3,2,4,gold);break;
   default:
    o(x,y-2,5,2,red);r(x-5,y-5,11,3,light);o(x,y-5,4,2,gold);r(x-2,y-7,3,2,mint);
  }
 }
 function clerk(g,x,y,i){
  const {frame:f,rect:r}=g;
  f(x-7,y-14,15,16,cloth[i%8]);r(x-4,y-11,9,11,light);
  f(x-7,y-25,15,14,'#ffbd7c');r(x-7,y-25,15,5,ink);r(x-8,y-23,17,2,i%3?light:red);
  r(x-4,y-18,2,2,ink);r(x+2,y-18,2,2,ink);r(x-2,y-14,4,1,dark);
  if(i%3===0){r(x-7,y-28,14,5,light);r(x-7,y-25,14,1,'#d69786')}
  if(i%4===1)g.oval(x-5,y-26,4,4,ink);
 }
 function pRoof(g,x,top,w,c){
   g.poly([[0,top+15],[x,top-7],[w-1,top+15]],ink);
   g.poly([[6,top+13],[x,top-4],[w-7,top+13]],c);
   for(let u=10;u<w-6;u+=5)g.line(u,top+13,u,top+Math.round(16*Math.abs(u-x)/x),gold);
 }
 function shop(g,w,h,i,name,k){
   const {rect:r,frame:f,oval:o,line:l,block:b,sign:s}=g;
   const c=cloth[i%8],x=w/2,y=h-18;
   const stall=h<90;
   const top=stall?7:h-75;
   if(!stall){
    b(3,15,w-12,h-20,i%3?'#864343':'#d89869',aub,peach,8);
    for(let a=8;a<w-12;a+=12){
     f(a,20,11,top-22,ink);r(a+2,22,7,top-27,i%2?gold:'#ef7144');r(a+5,21,1,top-25,aub);
     r(a,31,11,2,aub);r(a,top-6,10,2,red);
    }
    f(1,8,w-5,11,'#262144');for(let a=3;a<w-6;a+=4)r(a,9,2,9,'#67698b');
    if(i%3===1){f(6,1,w-28,9,'#877693');for(let a=9;a<w-30;a+=3)r(a,3,1,4,'#262144')}
   }
   f(3,top+10,w-7,h-top-11,aub);
   for(let a=5;a<w-6;a+=4)r(a,top+17,2,h-top-20,'#8d3743');
   f(8,top+20,w-16,h-top-33,ink);
   r(9,top+22,w-18,h-top-44,i%2?'#c0683f':'#b94b33');
   if(i%3===0)for(let a=13;a<w-11;a+=10){r(a,top+22,6,h-top-41,gold);r(a+2,top+22,1,22,dark)}
   for(const a of [5,w-11]){f(a,top+12,6,h-top-12,dark);r(a+1,top+13,1,h-top-16,peach)}
   const vendor=x+(i%2?11:-10);
   if(k===0||k===6){
    for(let a=17;a<w-15;a+=12)item(g,a,y-17,k);
   }else{
    clerk(g,vendor,y,i);
    r(vendor-9,y-6,6,5,light);r(vendor+4,y-5,6,4,'#fca473');
   }
   if(i%4===1||i===2){
    g.awning(5,top+5,w-7,12,c,light);
   }else{
    g.poly([[1,top+15],[7,top+4],[w-5,top+4],[w-1,top+16]],i%4?c:blue,ink);
    for(let a=6;a<w-5;a+=6)l(a+2,top+6,a,top+15,i%4?peach:'#51858c');
    r(2,top+15,w-4,3,ink);r(2,top+16,w-5,1,gold);
   }
   if(i%3!==0)for(let a=8;a<w-14;a+=10){f(a,top+17,11,9+(a%3),c);r(a+4,top+19,3,3,light)}
   // Long indigo noren at the soba house. The rice cracker shop has a fan gable.
   if(i===2){
    for(let a=14;a<w-20;a+=12){
     f(a,top+18,12,16,blue);r(a+2,top+20,7,1,light);o(a+5,top+26,3,3,light);o(a+5,top+26,2,2,blue);
    }
   }
   if(i===3){
    pRoof(g,x,top,w,c);
   }
   s(x,top-3,name,i%2?c:aub,light,name.length*12<w-8&&w>78?2:1);
   for(const a of [9,w-9])W.lantern(g,a,top+27,5,i%3!==0);
   b(2,y,w-10,15,c,aub,gold,6);
   for(let a=5;a<w-9;a+=7){r(a,y+3,3,11,dark);r(a+1,y+3,1,9,peach)}
   for(let a=13;a<w-10;a+=12)item(g,a,y-2,k);
 }
 // Foot positions and depth order stay paired with local counter animation.
 const stores=[
  [32,414,67,92,'TEA',4],[106,410,76,79,'FANS',6],
  [30,486,62,84,'SOBA',8],[101,478,80,81,'SENBEI',5],
  [40,559,84,91,'MASKS',0],[118,552,60,76,'CAKES',5]
 ];
 stores.forEach(([x,y,w,h,n,k],i)=>{
   const key='counter'+i;
   C.placements.push([key,x,y]);types[key]=prop(w,h,null,g=>shop(g,w,h,i,n,k));
 });
 // Drum tower, red and white parade curtains and the audience side.
 C.placements.push(['yagura',1037,599]);
 types.yagura=prop(115,104,[100,18],g=>{
   const {rect:r,frame:f,oval:o,line:l,poly:p}=g;
   o(56,98,54,6,'#16142d91');
   for(const x of [13,94]){f(x,7,7,86,dark);r(x+1,10,2,81,peach)}
   p([[1,23],[29,4],[87,4],[114,23]],red,ink);
   for(let i=0;i<6;i++)p([[4+i*18,22],[28+i*10,5],[34+i*10,5],[13+i*18,22]],light);
   f(1,22,113,5,dark);
   for(let a=9;a<113;a+=16)W.lantern(g,a,31,5,a%3!==0);
   f(4,79,106,21,red);for(let i=7;i<105;i+=13)r(i,81,6,18,light);
   f(2,75,110,6,ink);r(4,76,106,2,gold);
   for(const x of [28,86]){
    clerk(g,x,72,6);f(x-6,68,13,7,blue);
    r(x-5,52,11,2,light);
   }
   l(45,74,67,52,dark,4);l(67,74,45,52,dark,4);
   o(62,56,17,17,ink);o(62,56,16,16,red);o(54,56,17,17,ink);o(54,56,15,15,gold);o(54,56,13,13,light);
   for(let j=0;j<14;j++)r(53+14*Math.cos(j*.45),55+14*Math.sin(j*.45),2,2,aub);
   o(54,56,8,8,dark);
   for(const d of [0,2,4])o(54+Math.round(4*Math.cos(d)),56+Math.round(4*Math.sin(d)),3,3,light);
 });
 C.placements.push(['drinks',1190,617]);
 types.drinks=prop(39,58,[35,8],g=>{
   const {rect:r,frame:f,block:b}=g;
   b(1,6,30,50,red,dark,peach,7);f(4,9,25,26,light);
   for(let j=0;j<3;j++)for(let i=0;i<5;i++){
     const x=6+4*i,y=11+j*8;r(x,y,3,5,cloth[(j*3+i)%8]);r(x,y+2,3,1,light);r(x,y+6,3,1,blue);
   }
   f(17,36,11,9,ink);r(20,38,6,2,mint);f(5,46,20,6,dark);r(7,47,16,2,ink);
 });
 // Marunouchi. Both domes have an octagonal drum below a ribbed slate cap.
 C.placements.push(['marunouchi',771,562]);
 types.marunouchi=prop(328,128,[319,29],g=>{
   const {rect:r,poly:p,frame:f,line:l,oval:o}=g;
   const stone='#f7cb98',brick='#a4473b',shade='#672c36',slate='#233350',copper='#407085',rim='#f99669';
   function windowBay(x,y,w,h,lit){
     const u=Math.floor(w/2);
     o(x,y,u+2,u+1,stone);o(x,y,u+1,u,shade);o(x,y,u,u-1,lit);
     r(x-u-1,y,w+2,h,ink);r(x-u,y,w,h-1,lit);r(x-u,y,w,2,lit===gold?peach:'#c46a56');
     r(x,y-u+1,1,h+u-1,shade);r(x-u,y+3,w,1,shade);
     r(x-u-2,y+h,w+4,2,stone);
   }
   function wall(x,w,y,c){
     r(x,y,w,120-y,c);
     for(let j=y+2;j<118;j+=3){
       for(let a=x+j%5;a<x+w-5;a+=7)r(a,j,5,1,PC.MathUtils.hash2D(a,j)>.5?'#f9976338':'#440e2d33');
     }
     for(const b of [y,77,96,116]){
      r(x,b,w,2,stone);r(x,b+2,w,2,shade);
     }
     for(const j of [x,x+w-4])for(let a=y+3;a<116;a+=5)r(j,a,4,3,stone);
   }
   o(164,120,162,8,'#1b132a95');
   f(5,115,317,9,'#c38e79');r(5,121,316,2,'#75475a');
   g.block(6,57,309,62,brick,shade,slate,10);
   p([[5,58],[25,42],[301,42],[318,58]],slate,ink);
   for(let a=28;a<306;a+=5)l(a,44,a-2,56,'#5b617b');
   r(24,42,279,2,'#c29495');
   wall(7,308,57,brick);
   for(const x of [72,194]){
    for(let j=0;j<6;j++){
     const a=x+j*12;
     if(j%2===1){f(a-3,47,7,10,slate);r(a-1,49,3,5,light);l(a-5,47,a,43,stone);l(a,43,a+4,47,stone)}
     windowBay(a,66,5,8,j%3?gold:'#90454a');
     windowBay(a,86,5,7,j%2?peach:light);
     windowBay(a,106,7,9,j%3?light:gold);
     if(j%3===0)r(a+5,60,2,55,stone);
    }
   }
   for(const x of [38,286]){
    // Finial, cupola and curved roof with seams converging at the crown.
    r(x-1,1,3,15,ink);r(x,2,1,10,stone);o(x,5,2,2,gold);
    o(x,16,7,6,copper);f(x-8,16,17,10,slate);
    for(let b=-5;b<7;b+=4)r(x+b,18,2,6,light);
    f(x-10,23,21,4,copper);
    for(let j=0;j<27;j++){
      const w=Math.round(8+22*Math.sqrt(1-(1-j/26)**2));
      r(x-w-1,26+j,2*w+3,1,ink);r(x-w,26+j,2*w,1,slate);r(x-w+2,26+j,w-3,1,'#334b64');
      for(const k of [-.89,-.63,-.29,.29,.63,.89])r(x+w*k,26+j,2,1,k<0?'#8ba8ac':copper);
    }
    f(x-33,52,67,6,slate);r(x-32,53,65,1,stone);
    wall(x-30,61,57,shade);wall(x-19,39,53,brick);
    for(let i=-2;i<=2;i++){
      const a=x+i*12;
      p([[a-5,54],[a,44],[a+5,54]],slate,stone);
      f(a-3,49,7,6,shade);r(a-1,50,3,4,light);
      windowBay(a,65,5,8,i%2?light:gold);
      windowBay(a,85,5,8,i%2?gold:light);
      if(i!==0)windowBay(a,106,5,9,gold);
    }
    for(const u of [x-16,x+14])r(u,55,3,61,stone);
    windowBay(x,105,11,11,light);
    f(x-23,96,47,5,slate);r(x-22,97,45,1,stone);
    for(let j=0;j<3;j++)r(x-20-j*2,118+2*j,41+4*j,2,j===1?'#b47a67':stone);
   }
   wall(140,48,51,brick);
   p([[133,57],[163,28],[194,57]],slate,ink);
   p([[137,57],[163,32],[190,57]],brick,stone);
   l(138,58,163,35,stone,2);l(163,35,189,58,stone,2);
   o(163,49,6,6,ink);o(163,49,5,5,light);r(163,45,1,5,ink);r(163,49,4,1,ink);
   for(const a of [149,163,177]){
     windowBay(a,66,7,8,light);windowBay(a,100,9,16,gold);
     r(a-6,94,2,22,stone);r(a+5,94,2,22,stone);
   }
   g.sign(164,78,'TOKYO',slate,light,1);
   f(135,88,57,6,slate);r(136,89,55,2,copper);r(137,93,53,1,light);
   for(let i=0;i<4;i++)r(136-i*2,117+i*2,56+i*4,2,i%2?stone:'#bb796c');
 });
 C.placements.push(['hachiko',127,707]);
 types.hachiko=prop(81,85,[61,20],g=>{
   const {rect:r,frame:f,poly:p,oval:o,line:l}=g;
   const patina='#478b80',bronze='#246064',rim='#c1cd96',deep='#132a43';
   o(40,78,39,6,'#170f27af');
   g.block(5,74,63,7,'#a58177','#604760','#dbb599',8);
   g.block(10,54,53,21,'#a68a83','#644b60','#f0c49e',8);
   f(6,50,62,5,'#e8b791');r(8,53,58,1,'#705869');
   for(let i=0;i<18;i++)r(12+PC.MathUtils.hash2D(i,4)*46,56+PC.MathUtils.hash2D(i,5)*17,3,1,'#604a5859');
   g.sign(36,59,'HACHIKO',deep,light,1);
   // Seated Akita in three-quarter profile, with tail curled around its haunch.
   p([[21,45],[22,35],[31,20],[31,10],[26,5],[36,8],[46,7],[53,1],[54,14],[62,17],[63,21],[51,26],[50,35],[46,42],[50,49],[18,49]],bronze,ink);
   o(28,39,11,10,deep);o(28,38,10,9,bronze);o(27,36,8,7,patina);
   p([[32,20],[37,24],[48,25],[47,32],[43,39],[37,35]],patina);
   p([[47,24],[53,24],[49,34],[44,37]],rim);
   for(const x of [35,44]){
    r(x,34,5,14,deep);r(x+2,36,3,12,patina);r(x+4,34,1,13,rim);
    f(x,46,9,5,bronze);r(x+2,46,5,1,rim);
   }
   for(const [x,y] of [[22,37],[17,32],[12,36],[13,42],[20,46],[26,46]]){
    o(x,y,5,4,deep);o(x,y-1,4,3,patina);r(x-2,y-4,4,1,rim);
   }
   p([[30,10],[26,5],[37,9],[34,14]],patina,deep);p([[46,8],[52,2],[52,12]],patina,deep);
   l(27,6,34,8,rim);l(47,8,52,3,rim);
   l(34,10,45,8,rim);l(40,8,44,8,rim);l(28,29,32,21,rim);
   l(32,21,31,13,rim);l(54,14,61,17,rim);r(51,6,1,5,rim);
   r(36,9,11,2,patina);r(47,10,5,2,rim);r(46,13,4,3,ink);r(47,13,1,1,light);
   r(52,17,9,4,rim);r(59,16,5,4,ink);r(49,21,11,1,deep);r(49,22,7,2,patina);
   l(32,20,44,26,deep,2);r(43,26,3,3,gold);
 });
 for(const x of [610,671,871,932])C.placements.push(['lamp',x,571]);
 types.lamp=prop(19,42,null,({rect:r,frame:f,oval:o})=>{
   f(7,11,5,30,ink);f(5,35,9,7,blue);f(4,3,11,12,ink);
   r(8,16,1,19,'#b48770');r(6,5,7,8,light);r(8,1,3,3,ink);o(9,9,9,9,'#ffb44f31');
 });
 // Sort canopies with the pedestrians. Only trunks and planter rims block travel.
 for(const [x,y,s] of [[610,549,48],[932,549,48],[974,554,32],[1126,620,28]]){
   const key='tree'+s;
   C.placements.push([key,x,y]);
   types[key]=prop(2*s,s*2,[9,7],g=>W.trees(g,s,2*s-1,s));
 }
 for(const [x,w] of [[42,84],[684,110]]){
   const key='planter'+w;
   C.placements.push([key,x,719]);
   types[key]=prop(w+20,104,[w,22],g=>{
     const a=w/2+10;
     g.block(10,86,w-7,17,'#63405b',ink,'#d29682',7);
     W.trees(g,a,86,52);W.trees(g,a-33,91,29);W.trees(g,a+25,93,23);
   });
 }
 function propDraw(c){
    const p=PC.EntityPool.player;
    const fade=p.x>this.x-5&&p.x<this.x+this.sprite.width+5&&p.y<this.yBase+2&&p.y>this.y;
    if(fade)c.globalAlpha=.27;
    c.drawImage(this.sprite,this.x,this.y);
    W.business(c,this.kind,this.shopIndex,this.x,this.yBase,PC.Game.elapsed,fade);
    c.globalAlpha=1;
 }
 PC.WorldLayout.defineProps(W,types);
 W.createEntities=function(){
   PC.EntityPool.npcs.forEach((p,i)=>{p.festival=i;p.render=W.visitor});
   for(let i=0;i<PC.EntityPool.props.length;i++){
    const obj=PC.EntityPool.props[i];
    obj.shopIndex=i;obj.kind=C.foregroundProps[i].type;obj.render=propDraw;
   }
   return [];
 };
 W.stores=stores;
 const build=W.buildSprites;
 W.buildSprites=function(atlas){
  build(atlas);
  function cache(key,w,h,fn){
   const {ctx,canvas}=atlas.createOffscreen(w,h);
   fn(PC.StreetKit.painter(ctx,C.palette));atlas.worldSprites[key]=canvas;
  }
  cache('silhouette',1280,265,W.farCity);
  cache('temple',705,255,W.nearCity);
  cache('canopy',134,79,W.canopy);
  cache('rail',1280,311,W.stage);
  cache('train',299,22,({rect:r,frame:f,oval:o})=>{
   for(let i=0;i<5;i++){
    const x=1+i*60;
    f(x,3,58,17,'#eee0d7');r(x+2,2,53,2,'#89889c');r(x+15,0,24,3,ink);
    r(x+1,14,56,3,red);r(x,17,57,2,'#ab7581');r(x,19,59,2,ink);
    for(let j=0;j<7;j++){const u=x+2+8*j;f(u,6,7,7,light);r(u+3,8+i*j%3,2,4,'#714555')}
    for(const u of [x+9,x+41]){f(u,5,8,14,'#b3b3c2');f(u+1,6,6,7,gold);o(u,20,2,1,ink)}
   }
   r(1,5,8,7,ink);r(1,12,3,3,light);
  });
  cache('boat',156,52,g=>{
   const {rect:r,frame:f,oval:o,line:l,poly:p}=g;
   o(78,46,74,4,'#110c3088');
   p([[1,32],[24,35],[152,32],[139,46],[19,46]],aub,ink);
   for(let i=0;i<5;i++)l(9+i*2,35+i*2,148-2*i,34+i*2,i===0?light:i===3?red:ink);
   f(23,11,110,23,'#7d2c41');f(132,18,14,15,blue);r(134,20,10,7,'#7ed9eb');
   for(let i=24;i<131;i+=9){f(i,17,9,15,light);r(i+3,18,1,12,peach);o(i+4,26,2,2,aub);r(i+1,28,6,3,aub)}
   p([[12,13],[28,5],[127,5],[140,13]],blue,ink);
   for(let i=21;i<=135;i+=6)l(i,12,i+3,7,'#688294');
   r(13,13,126,2,gold);
   for(let i=21;i<139;i+=12)W.lantern(g,i,15,4,i%24===9);
   f(14,18,3,17,ink);W.lantern(g,15,19,5);r(18,34,124,1,gold);
  });
  for(let j=0;j<3;j++)cache('cab'+j,58,35,({rect:r,frame:f,oval:o,poly:p,line:l})=>{
   const color=[gold,'#514467','#ef5e50'][j];
   // Wheel anchors are 34 px apart along a ten-in-forty-nine grade.
   p([[1,31],[1,22],[10,19],[17,10],[37,6],[46,12],[55,13],[56,20]],color,ink);
   p([[11,19],[18,11],[36,7],[44,13]],ink);
   for(let a=0;a<3;a++){
    const x=17+a*8,y=13-a*2;
    r(x,y,6,4,'#6096aa');r(x+2,y+1,2,4,'#abc6af');
   }
   l(2,26,55,15,ink,2);l(4,23,53,13,light);
   f(22,5,10,4,light);r(2,24,4,3,light);r(52,16,4,3,red);
   for(const x of [11,45]){const y=x===11?29:22;o(x,y,5,5,ink);o(x,y,2,2,'#aca0b4');r(x,y,2,1,light)}
  });
  cache('halo',193,193,({oval:o})=>{for(let i=96;i>3;i-=4)o(96,96,i,i,'#ffbb8f0b')});
 };
})(window.PixelCity);
