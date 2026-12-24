/* Osaka, blue hour. North bank silhouettes are redrawn over the train.
   The pedestrian span occludes cruise launches, and street buildings are
   separate depth-sorted sprites so walkers disappear into the side lanes. */
(function(PC){
 'use strict';
 const world=PC.Worlds.osaka,H=PC.MathUtils.hash2D;
 const ink='#141127',navy='#28213f',red='#ed3546',gold='#ffb43c',snow='#fff1cc',
   pink='#ff5baa',cyan='#5ce8f5',warm='#ff8458',teal='#27637b',plum='#654064',violet='#a58dff';
 const sky=['#171337','#231f50','#3a2c65','#523275','#784080','#a54f85','#d76380','#ff856e','#ffac77','#ffd493'];
 const lights=[cyan,pink,gold,warm,'#c3bcff',snow];
 function skyline(g){
  const {rect:r,frame:f,line:l,oval:o,poly:p,block:b,sign:s}=g;
  for(let i=0;i<sky.length;i++){
   const y=i*16;
   r(0,y,1280,55,sky[i]);
   for(let j=0;j<640;j++)r(j*2,y-5*H(i,j),2,6,sky[i]);
  }
  for(let j=0;j<200;j++)r(H(j,1)*1280,H(j,17)*85,j%9===0?2:1,1,'#ffd6eb');
  for(let i=58;i>25;i--)o(818,54,i,i,'#ff917807');
  o(818,54,27,27,'#ffcd8a');o(818,53,26,26,'#fff1be');
  for(let i=0;i<45;i++){
   const x=H(i,21)*1280,y=H(i,3)*70+28;
   for(let j=0;j<9;j++)r(x+H(j,i)*87,y+H(i,j)*6,4+H(j+1,i)*49,1+i%2,'#ffd8ca3b')
  }
  for(let i=0;i<3;i++)for(let x=0;x<1280;x++){
   const y=91+i*19+Math.sin(x*.009+i*6)*12+Math.cos(x*.043+i)*4-H(x,4)*3;
   r(x,y,1,80,['#985381','#794677','#563469'][i]);
  }
  for(let i=0;i<105;i++){
    const x=H(i,23)*1280,y=(x>735&&x<855?84:58)+H(i,12)*103,w=14+H(i,9)*49,d=i%3;
    const shade=['#654576','#513768','#3f325e'][d];
    b(x,y,w,200-y,shade,'#312451','#945583',8);
    f(x+w*.6,y-8,7,7,plum);
    if(i%4===1){r(x+3,y-19,1,21,ink);r(x+2,y-19,3,2,red)}
    for(let j=x+3;j<x+w-3;j+=5)for(let k=y+4;k<162;k+=6){
     if(H(j,k)>.38)r(j,k,i%4===2?5:3,3,H(k,j)>.68?'#ffb784':'#9664a1')
    }
  }
  // Umeda twin towers: glazed curtain walls, diagonal escalators and floating garden.
  for(const x of [319,421]){
   b(x,43,38,122,'#486195','#29294c','#b2b7ca',13);
   for(let i=0;i<4;i++){
    const a=x+3+i*9;
    r(a,46,6,117,'#262c59');r(a+7,46,1,106,'#c799b9');
    for(let j=0;j<15;j++)r(a,48+j*7,5,4,H(i+x,j)>.57?'#ffcb94':'#4da0c2');
   }
   r(x+15,32,1,9,ink);r(x+14,30,3,3,red);
  }
  for(const [x,t] of [[350,414],[429,362]]){
   l(x,111,t,44,ink,7);l(x,111,t,44,'#b0e7fe',4);l(x,111,t,44,teal,2);
  }
  b(316,38,144,13,teal,'#333858','#f0b3ae',16);
  o(394,31,67,13,ink);o(394,30,65,12,'#db9d93');o(394,31,61,9,'#5e5391');o(394,31,30,6,'#271b38');
  for(let i=0;i<31;i++)r(327+i*4,42,2,4,i%2?cyan:snow);
  // Osaka Castle: moonlit white plaster courses, verdigris roofs, golden shachi.
  for(let i=0;i<5;i++){
   const w=86-i*12,y=147-i*24;
   b(132-w+17,y-23,w*2-32,26,'#ffdcb6','#8b5870','#fff5b0',8);
   for(let j=132-w+21;j<132+w-18;j+=7)f(j,y-17,4,10,navy);
   const a=132-w,z=132+w;
   p([[a,y-12],[a+14,y-6],[130,y-20],[z-15,y-6],[z+4,y-11],[z-6,y+1],[a+10,y+2]],'#183c4f',ink);
   for(let j=0;j<4;j++){
    const k=y-8+j*2;
    for(let d of [-1,1])l(132,k-12,132+(w-12)*d,k,j===0?'#99d1ad':j===1?'#43848a':'#215367',2)
   }
   p([[108,y-7],[132,y-29],[156,y-7]],snow,ink);
   p([[113,y-8],[132,y-25],[151,y-8]],'#3a7572',gold);
   for(let j=-3;j<=3;j++)r(132+j*4,y-16+Math.abs(j)*2,2,8-Math.abs(j)*2,ink);
   for(const d of [-1,1]){
    const x=132+d*(w-2);r(x,y-13,4,6,gold);r(x+d*2,y-16,2,5,snow)
   }
  }
  // Tsutenkaku observation deck and open truss.
  r(926,10,3,90,snow);r(921,25,12,25,'#965386');
  for(let i=0;i<9;i++){
   const a=11+i*i*.57,b=11+(i+1)*(i+1)*.57,y=63+i*14;
   for(const d of [-1,1]){
    l(926+d*a,y,926+d*b,y+14,ink,6);l(926+d*a,y,926+d*b,y+14,gold,3);
    l(926+d*a,y,926-d*b,y+14,pink,2)
   }
   r(926-a,y,a*2,2,snow)
  }
  for(let i=0;i<4;i++){
   const w=18+5*i;
   b(926-w,30+i*9,2*w,9,'#563761',navy,'#ce63ab',5);
   for(let x=930-w;x<924+w;x+=5)r(x,33+i*9,3,5,i%2?snow:cyan)
  }
  s(926,90,'OSAKA',ink,gold,2);
  // Elevated commuter viaduct and nose-lit platform.
  r(0,162,1280,49,navy);
  for(let x=0;x<1280;x+=45){
   f(x,169,7,43,'#513959');r(x+1,171,1,23,'#af7790');
   r(x+9,174,31,1,plum);r(x+10,179,24,3,gold);
   if(x%90===0){r(x,128,2,37,ink);r(x,129,9,1,ink);l(x,137,x+9,129,ink)}
  }
  for(const y of [128,132,161,165])r(0,y,1280,1,ink);
  r(0,166,1280,2,'#d78579');r(0,169,1280,3,'#4a5368');
  for(let i=0;i<9;i++)b(200+i*112,188,80,101,'#5a4468',navy,'#99719d',18);
 }
 // An offset portal and recessed lanterns lead under each viaduct opening.
 function tunnel(g,x,y,w,name){
  const {rect:r,frame:f,block:b,poly:p,line:l,sign:s,oval:o}=g;
  // The covered passages narrow in depth. Silver tracks on the escalator
  // align to the striped steps, with a glass clerestory on the market side.
  f(x+2,y+18,w-4,49,'#201a39');
  const a=x+w*.5;
  p([[x+6,y+67],[a-11,y+30],[a+11,y+30],[x+w-6,y+67]],'#897081',ink);
  for(let j=0;j<9;j++){
    const u=12+j*3;
    r(a-u,y+31+j*4,u*2,3,'#3f395c');r(a-u,y+31+j*4,u*2,1,j%3===0?gold:'#baa8ae')
  }
  for(const sign of [-1,1]){
    l(a+10*sign,y+25,a+(w*.5-9)*sign,y+59,ink,4);
    l(a+10*sign,y+25,a+(w*.5-9)*sign,y+59,cyan,2);
    for(let j=0;j<4;j++)r(a+(16+j*6)*sign-1,y+27+j*5,3,9,j%2?red:gold)
  }
  if(w>90){
    for(let j=0;j<5;j++){
      const b=a+15-j*4,c=y-42+j*7,d=31+j*4;
      o(b,c+26,d,27,ink);o(b,c+26,d-2,25,'#71b9c6');o(b,c+28,d-3,23,'#356687');
      r(b-4,c+2,10,5,snow);
    }
    l(a+16,y-40,a,y-12,snow,2);
  }
  b(x,y,w,23,'#ac394d','#632544','#ffb678',9);
  p([[x,y],[x+w*.5,y-12],[x+w,y]],'#a45148',ink);
  l(x,y,x+w*.5,y-12,gold,2);l(x+w*.5,y-12,x+w,y,gold,2);
  s(x+w*.5,y+5,name,navy,snow);
  for(let i=0;i<2;i++){
    const u=x+i*(w-9);f(u,y+22,9,24,red);r(u+3,y+22,2,22,gold);
    o(x+13+i*(w-26),y+29,5,7,ink);o(x+13+i*(w-26),y+28,4,6,warm)
  }
 }
 function north(g){
  const {rect:r,frame:f,block:b,oval:o,line:l,poly:p,sign:s,awning}=g;
  // Roof access, satellite dishes, plant rooms, steel fire escapes.
  function rooftop(x,y,w,d,num){
   for(let j=0;j<3;j++){
    const u=x+5+j*13,v=y-11;
    f(u,v,12,10,'#886484');r(u+2,v+2,8,6,ink);
    for(let a=0;a<3;a++)r(u+2,v+2+a*2,7,1,'#cab1cb')
   }
   l(x+2,y-6,x+w-6,y-6,'#cec3d4');r(x+w-8,y-29,2,31,ink);
   if(num%2){o(x+w-7,y-24,9,6,ink);o(x+w-8,y-26,8,5,'#bab3c9');r(x+w-5,y-34,1,11,ink)}
   else {r(x+w-12,y-27,13,2,snow);r(x+w-12,y-21,13,2,red)}
   if(w>90){
    b(x+w-54,y-26,36,22,plum,navy,'#b86c88',9);
    for(let j=0;j<4;j++)r(x+w-49,y-22+j*4,25,2,ink)
   }
  }
  // Round kegs and projecting signs break the rectilinear frontages.
  const glyphs={
   大:[8,8,127,8,20,34,65],阪:[79,73,95,85,69,74,81],中:[8,127,73,73,127,8,8],
   口:[0,127,65,65,65,127,0],串:[8,62,42,127,73,127,8],
   酒:[95,10,95,27,95,49,95],寿:[8,62,8,127,20,127,36],司:[127,1,125,1,125,69,125],
   町:[119,81,113,81,113,1,3],天:[62,8,127,8,20,34,65],王:[127,8,8,62,8,8,127],
   月:[62,34,62,34,62,34,70],日:[62,34,34,62,34,34,62],本:[8,127,28,42,73,28,8],
   米:[42,8,127,28,42,73,8],田:[127,73,73,127,73,73,127],玉:[127,8,8,62,8,10,127],
   三:[127,0,0,62,0,0,127],千:[6,56,8,127,8,8,8],萬:[127,20,62,42,62,73,95]
  };
  function blade(x,y,text,col,trim=snow){
   const h=6+text.length*18;
   r(x-5,y+7,33,3,ink);r(x-5,y+h-9,33,3,ink);f(x+2,y-2,23,h,navy);f(x,y,23,h,trim);
   f(x+2,y+2,19,h-4,col);
   for(let j=0;j<text.length;j++){
    const rows=glyphs[text[j]];
    rows.forEach((bits,k)=>{for(let u=0;u<7;u++)if(bits&(64>>u))r(x+5+u*2,y+5+j*18+k*2,2,2,trim)});
   }
  }
  function sakeDrums(x,y){
   for(let i=-1;i<2;i++){
    const a=x+18*i,b=y+Math.abs(i)*12;
    o(a,b,11,13,ink);o(a,b,10,12,snow);r(a-9,b-9,18,3,'#91514a');r(a-9,b+7,18,3,'#91514a');
    o(a,b,6,6,red);r(a-4,b-2,8,1,snow);r(a-2,b-4,1,8,snow);r(a+2,b-4,1,8,snow)
   }
  }
  function shop(x,base,w,h,d,code,name,col){
   const y=base-h;
   p([[x-9,base+8],[x+w-4,base+8],[x+w+d,base-d*.52],[x,base-d*.52]],'#10092398');
   for(let i=0;i<130;i++){
     const u=x+H(i,x)*w,v=base+H(x,i+2)*21;
     r(u-4,v,3+H(i,y)*7,1,col+'4e')
   }
   b(x,base-h,w,h,['#41476b','#934355','#41697c','#67294b','#713035','#523867','#5c3852','#884563','#59406a'][code],'#241b3a','#986b93',d);
   rooftop(x,y,w,d,code);
   const floors=Math.max(0,Math.floor((h-53)/28));
   for(let i=0;i<floors;i++){
    const yy=y+5+i*28;
    f(x+3,yy,w-6,22,ink);
    for(let j=5;j<w-13;j+=13){
     r(x+j,yy+2,11,16,H(i+code,j)>.44?'#ffb361':'#384f81');
     r(x+j,yy+4,10,2,code%2?pink:cyan);r(x+j+5,yy+4,1,15,ink);
     if(H(i,j)>.67){o(x+j+6,yy+13,2,2,ink);r(x+j+3,yy+15,6,4,ink)}
    }
    r(x,yy+19,w,4,ink);r(x+2,yy+19,w-3,1,col);
    if(code%2){l(x+w+2,yy,x+w+d-2,yy+11,'#a696ac',2);l(x+w+d-2,yy+11,x+w+2,yy+23,'#a696ac',2)}
    else for(let j=0;j<2;j++)r(x+w+5+j*5,yy-2-j*3,3,10,'#e99664');
   }
   // Ground-level counters and signs are at different elevations along the bend.
   f(x+3,base-36,w-6,37,ink);
   for(let j=7;j<w-12;j+=11){
    f(x+j,base-33,11,29,code%2?'#f39554':'#ffdf93');
    r(x+j+2,base-29,7,9,'#ffc165');r(x+j+4,base-31,2,25,'#8d4048');
    if(code%3===2){r(x+j,base-15,11,10,'#ab4e44');o(x+j+3,base-19,3,3,ink);r(x+j,base-17,7,6,navy)}
   }
   if(code%3===0)awning(x,base-40,w,6,col);
   else for(let j=5;j<w-4;j+=14){
    f(x+j,base-38,13,13,code%3===1?'#bf2847':'#17576a');o(x+j+6,base-32,3,3,snow);o(x+j+6,base-32,1,1,col)
   }
   r(x-2,base-52,w+5,15,ink);r(x-1,base-52,w+2,2,col);s(x+w/2,base-50,name,ink,col,w>80&&name.length<=6?2:1);
   r(x,base,w,2,'#df8493');r(x,base+2,w+2,3,'#1f122b99');
   if(h>120&&code===5){
    const side=code%2?x-5:x+w-21;
    const n=name.split(' ')[0].slice(0,Math.floor((h-64)/14));
    f(side,y+4,24,n.length*14+6,col);f(side+2,y+6,20,n.length*14+2,ink);
    for(let j=0;j<n.length;j++)s(side+12,y+6+j*14,n[j],ink,snow,2)
   }
  }
  shop(-24,248,84,131,13,3,'INN',pink);
  shop(53,263,78,80,21,0,'KAI',cyan);
  shop(133,278,66,85,12,2,'SUSHI',gold);
  shop(201,296,60,150,18,5,'GIN',pink);
  tunnel(g,267,167,86,'STATION');
  shop(346,286,80,87,23,1,'SAKE',warm);
  shop(421,273,114,184,23,6,'DOTONBORI',gold);
  tunnel(g,547,155,101,'SHINSAIBASHI');
  shop(650,239,89,154,18,4,'TAKO',cyan);
  shop(742,220,79,109,17,2,'YAKI',red);
  shop(823,203,62,93,16,7,'UDON',gold);
  shop(888,184,76,70,16,3,'TORA',pink);
  shop(961,177,82,99,20,1,'JAZZ',cyan);
  shop(1047,166,58,88,9,2,'BAR',pink);
  shop(1110,169,124,87,18,8,'EBISU',gold);
  shop(1230,188,53,119,21,5,'INN',cyan);
  // Hand-painted hanging signs and noren. Each shop advertises a speciality.
  blade(25,123,'三日月','#8a1e45');
  blade(60,184,'大口','#144b7c',cyan);
  blade(180,202,'寿司','#a41842');
  blade(240,168,'酒','#9a2143',gold);
  blade(343,201,'日本酒','#325268');
  blade(529,102,'大阪','#ab153c');
  blade(635,162,'本町','#266576');
  blade(804,126,'串','#ae2733',gold);
  blade(953,126,'天王','#702247');
  blade(1090,88,'三千','#116079');
  blade(1237,76,'大阪','#ab1a37');
  sakeDrums(391,205);
  // Salmon nigiri with a nori cuff above the sushi shop.
  o(151,194,23,12,ink);o(151,194,21,10,snow);o(154,188,25,10,ink);o(154,188,24,8,'#ff634c');
  for(let k=0;k<6;k++)l(136+6*k,184,141+k*6,193,'#ffb36f',2);
  r(149,180,10,22,ink);r(151,180,2,18,teal);
  // Three parallel kushi skewers in a fan.
  for(let k=-1;k<2;k++){
    const x=772+k*9;
    l(x,169,x+k*17,119,ink,5);l(x,169,x+k*17,119,gold,2);
    for(let u=0;u<3;u++){
     const a=x+k*(5+u*4),y=151-u*12;
     o(a,y,7,7,ink);o(a,y,6,6,u===1?'#83ac59':'#dd7028');r(a-3,y-4,5,2,'#ffdf8d');
    }
  }
  // Noodle bowl, chopsticks and curling lines of steam.
  o(854,140,22,12,ink);o(854,140,21,11,red);o(854,137,22,7,snow);o(854,137,20,5,gold);
  for(let i=0;i<4;i++){
   l(844+i*4,135,850+i*3,122,snow,2);
   l(849+i*3,122,847+i*3,117,snow,2)
  }
  l(857,138,879,109,ink,2);l(862,139,886,110,ink,2);
  // An offset vertical marquee for the jazz cellar.
  f(970,77,66,48,ink);f(972,79,62,44,'#2b2b5e');
  for(let i=0;i<9;i++)r(976,83+i*4,54,1,plum);
  for(let j=0;j<2;j++){
    const x=989+j*22,y=111-j*6;
    o(x,y,8,6,pink);r(x+5,y-20,4,21,pink);r(x+5,y-18,1,15,snow)
  }
  l(994,90,1017,84,pink,4);
  // Wires sag between offset poles to reinforce the two receding lanes.
  function wire(x,y,a,b,n,bulbs){
   for(let j=0;j<n;j++)for(let k=x;k<a;k++){
    const t=(k-x)/(a-x),h=y+(b-y)*t+j*3+Math.sin(t*Math.PI)*(9+j*5);
    r(k,h,2,1,'#1411278f');
    if(bulbs&&j===0&&(k-x)%18===4){r(k,h,1,4,ink);o(k,h+6,3,4,ink);o(k,h+6,2,3,k%4?gold:pink)}
   }
  }
  for(let x of [-7,279,337,557,803,892,1071,1283]){
   const y=x<352?244:x<803?211:x<1080?157:154;
   r(x,y-43,3,86,ink);r(x-7,y-39,17,3,ink);f(x-5,y-34,6,13,'#94869e');r(x+1,y-25,1,59,'#736283')
  }
  wire(-7,205,279,205,2,false);wire(279,205,337,205,1,true);
  wire(337,205,557,172,1,false);wire(557,172,645,167,1,true);
  wire(803,118,892,118,2,false);wire(892,118,1071,118,1,false);
  wire(1071,118,1283,115,2,false);
  s(18,198,'INN',ink,pink);s(1072,116,'BAR',ink,pink);s(99,213,'KAI',ink,cyan);
  // Giant welcoming octopus, dotted suction cups and hachimaki.
  for(let j=0;j<7;j++){
   const x=654+j*14;
   o(x,176,10,11,ink);o(x,176,9,10,red);o(x,178,5,4,'#ffbb80');o(x,177,2,2,'#ae174b')
  }
  o(698,143,45,39,ink);o(698,143,43,37,'#ac1837');o(694,140,37,33,'#ff4536');o(675,129,6,4,'#ffb697');
  for(let i of [-1,1]){
   const x=698+i*17;o(x,139,8,10,ink);o(x,138,6,8,snow);o(x,139,4,5,ink);r(x-3,136,3,3,snow)
  }
  o(698,159,12,10,'#ffb183');o(698,159,7,6,ink);
  p([[654,114],[702,121],[740,109],[741,115],[704,127],[655,120]],snow,ink);o(702,122,4,4,red);
  // Central stepped theatre marquee and the wave billboard.
  b(429,94,98,117,'#34234d',ink,'#f39995',8);
  f(432,96,92,109,gold);f(434,99,88,103,ink);
  for(let j=0;j<16;j++){
   l(478,140,435+Math.floor(H(j,4)*85),199,'#49264c',4);
  }
  o(478,139,35,35,'#aa243f');o(478,139,31,31,'#fc5439');
  for(let j=0;j<6;j++){
   const x=451+j*12,y=163-j*4;
   o(x,y,13,10,snow);o(x+1,y+2,12,9,teal);o(x+1,y+6,12,7,navy)
  }
  s(478,114,'OSAKA',ink,snow,3);s(478,179,'MINAMI',navy,cyan,2);
  r(1147,118,53,10,ink);
  // The tall elliptical Ebisu wheel on the river facade.
  for(let d of [-1,1]){
   l(1169,93,1169+d*38,163,ink,6);l(1169,93,1169+d*38,163,gold,3)
  }
  for(let j=0;j<2;j++)for(let z=0;z<2;z++)for(let i=0;i<500;i++){
   const a=i*Math.PI/250,x=1169+Math.sin(a)*(40-j*7),y=88+Math.cos(a)*(73-j*11);
   if(!z)r(x-2,y-2,5,5,ink);else r(x-1,y-1,3,3,j?warm:gold)
  }
  o(1169,90,27,30,ink);o(1169,90,25,27,gold);o(1169,87,22,22,'#ffcf92');
  o(1169,74,23,11,red);r(1144,78,51,4,ink);
  for(let x of [1159,1178]){o(x,90,4,4,ink);r(x-2,88,2,2,snow)}
  o(1169,100,9,5,'#872e42');r(1162,97,14,3,snow);
 }
 function bands(g,x,y,w,rows,col,step){
   for(let j=0;j<rows;j++)g.rect(x,y+j*step,w,1,j%2===0?ink:col)
 }
 function lamp(g,x,y,d){
  const {oval:o,rect:r}=g;
  o(x,y,d+1,d+4,ink);o(x,y,d,d+3,'#aa2141');o(x-1,y,d-1,d+2,'#ff472c');
  for(let j=y-d;j<=y+d;j+=3)r(x-d,j,d*2,1,'#b62537');
  r(x-2,y-d+1,2,2*d-1,'#ffbe59');r(x-2,y-d,2,3,snow)
 }
 function eaves(g,x,y,w,h,faces,trim){
  const {poly:p,line:l,rect:r}=g;
  const cap=[[x,y+h-5],[x+11,y+h-2],[x+w*.22,y+6],[x+w*.44,y],[x+w*.56,y],[x+w*.78,y+6],[x+w-11,y+h-2],[x+w,y+h-6],[x+w-5,y+h+4],[x+6,y+h+4]];
  p(cap,faces[0],ink);
  for(let i=0;i<6;i++){
   const t=1-i/6;
   l(x+10,y+h-i,x+w*.22,y+6+t*8,faces[1],1);
   l(x+w-10,y+h-i,x+w*.78,y+6+t*8,faces[1],1)
  }
  for(let j=1;j<20;j++){
    const a=j/20,b=x+12+a*(w-24),u=x+w*.22+a*w*.56;
    l(u,y+5,b,y+h+1,j%2?faces[1]:faces[2],1);
    r(b,y+h,3,2,trim)
  }
  r(x+6,y+h+2,w-10,2,ink);r(x+9,y+h+4,w-17,2,trim);
  r(x+w*.32,y,w*.36,2,ink);r(x+w*.33,y+2,w*.34,1,trim)
 }
 function festival(g,x,y,w,txt,col){
  const {frame:f,sign:s,rect:r}=g;
  f(x,y,w,18,ink);r(x+2,y+1,w-4,2,col);r(x+2,y+15,w-4,2,col);
  s(x+w/2,y+3,txt,ink,snow,1);
 }
 // The south-side facades are y-sorted as complete buildings. A pedestrian
 // can walk behind the temple then come into view on its front steps.
 world.front=function(g,id){
  const {rect:r,frame:f,poly:p,line:l,block:b,sign:s,oval:o,tree,cluster,shadow,awning,arch}=g;
  const sea=['#25314b','#356072','#498889'];
  if(id==='temple'){
    shadow(84,137,80,10);
    tree(18,117,25);tree(127,95,19);tree(156,102,15);
    b(19,87,107,48,'#983b38','#452537','#ed835a',16);
    r(19,80,108,10,'#28212c');r(20,92,105,35,'#4a2433');
    for(let x=23;x<124;x+=19){
     f(x,89,16,39,'#ffae54');
     for(let j=0;j<4;j++)r(x+3*j+2,92,1,36,'#7e3940');
     f(x,90,4,44,red);r(x+2,90,1,42,'#ffbf68')
    }
    b(28,62,89,17,'#63293b','#452537',red,22);eaves(g,6,56,143,30,sea,gold);
    b(41,38,66,24,'#7f2837',navy,'#ac4742',16);
    for(let x=42;x<108;x+=8)f(x,40,6,19,'#e58c48');
    eaves(g,17,15,119,29,sea,'#cf834a');
    r(74,1,3,14,ink);for(let i=0;i<4;i++)r(74-i,2+i*3,4+i*2,1,gold);
    for(let i=0;i<3;i++)r(20-i*3,133+i*3,103+i*6,2,i===0?'#e0a28a':'#9e7486');
    for(let x of [29,108])lamp(g,x,108,7);
    s(69,88,'HOZENJI',ink,gold);
    // Moss-covered Fudo beside incense bowl and wooden ladle.
    f(121,134,51,11,'#5b4d62');f(128,128,37,8,'#8d8672');
    for(let j=0;j<4;j++)o(145,102+j*8,9+j*2,9,'#273644');
    for(let j=0;j<29;j++){
     const x=145+H(j,3)*18-9,y=97+H(j,11)*28;
     cluster(x,y,4,g.p.leaves,j)
    }
    o(146,94,7,9,'#353f3f');o(144,93,5,7,'#678952');r(142,92,5,2,ink);
    f(145,134,12,6,'#ca8e49');r(154,128,1,10,ink);r(150,128,1,10,ink);
    f(123,124,8,18,red);r(126,121,2,7,snow)
  }
  if(id==='playhouse'){
    shadow(93,175,96,10);
    b(10,64,151,105,'#8d3b49','#432741','#f79e6e',26);
    for(let i=0;i<7;i++){
     l(166,71+i*13,186,59+i*13,i%2?gold:ink,2)
    }
    // A tiled gable and curved karahafu over a row of actor portraits.
    b(25,39,120,31,'#f0c999',navy,'#b98183',20);
    eaves(g,7,28,153,32,sea,warm);
    p([[28,59],[85,17],[141,59]],snow,ink);
    p([[35,58],[85,25],[134,58]],'#7d303f',ink);
    for(let j=0;j<6;j++)r(52+j*5,55-j*4,65-j*10,2,'#bf5147');
    o(85,45,11,11,gold);o(85,45,8,8,navy);o(85,45,5,5,gold);
    for(let i=0;i<6;i++){
     const x=16+i*24,y=66;
     f(x,y,23,39,['#27355c','#963750','#206272'][i%3]);
     o(x+11,y+15,8,9,ink);o(x+12,y+18,5,7,snow);r(x+10,y+16,6,2,ink);r(x+11,y+21,3,1,red);
     if(i%2){o(x+10,y+9,4,4,ink);r(x+5,y+10,14,2,i%3?gold:red);r(x+7,y+17,2,6,red)}
     if(i%3===0){l(x+8,y+16,x+13,y+20,red,2);l(x+17,y+14,x+13,y+20,red,2)}
     if(i===4){o(x+11,y+15,10,12,red);o(x+12,y+19,6,8,snow);r(x+9,y+16,7,2,ink)}
     p([[x+1,y+38],[x+9,y+23],[x+18,y+25],[x+21,y+38]],i%2?red:gold,ink);
     l(x+7,y+25,x+16,y+35,navy,2);r(x+3,y+4,16,2,gold);
     r(x+1,y+1,1,38,snow)
    }
    f(11,111,147,61,'#571d36');
    for(let j=0;j<10;j++){
     const x=16+j*14;f(x,132,13,33,'#ffa052');
     r(x+7,134,1,30,ink);r(x,154,12,12,'#7f2835');r(x,138,12,3,gold)
    }
    b(1,106,164,23,'#cc3841',navy,'#ff9b58',19);
    s(81,110,'DOTONBORI',ink,gold,2);
    for(let i=0;i<3;i++){r(9+i,170+i*3,146-i*2,2,'#d79674');r(9+i,172+i*3,146-i*2,1,ink)}
    for(const x of [15,34,128,147])lamp(g,x,140,7);
    for(let j=0;j<2;j++){
     const x=23+j*142;
     r(x,43,3,126,ink);f(x,45,17,53,j?pink:cyan);
     for(let i=0;i<4;i++)s(x+8,47+i*12,'SHOW'[i],navy,snow)
    }
  }
  if(id==='crab'){
    shadow(131,168,120,10);
    b(9,68,218,97,'#893247','#35203c','#ca6c65',27);
    for(let j=0;j<8;j++){
     const x=14+j*26;
     f(x,71,25,28,'#ffb05b');r(x+1,74,23,7,snow);r(x+11,71,2,27,ink);
     r(x+5,91,6,8,'#6b3746');r(x+17,86,5,13,ink)
    }
    for(let j=0;j<3;j++)l(229,91+24*j,253,77+24*j,warm,2);
    f(12,121,212,41,ink);
    for(let i=0;i<14;i++){
     const x=15+15*i;f(x,124,15,37,'#ffbc6b');
     for(let j=0;j<3;j++)r(x+3+4*j,126,2,33,'#923238');
     r(x+1,126,13,12,i%2?'#a71539':'#cc2446');o(x+7,132,3,3,snow)
    }
    b(5,102,225,19,'#241b3a',ink,'#fe7648',18);r(8,102,218,2,red);
    s(118,104,'KANI  HOUSE',ink,snow,2);
    for(let x=19;x<218;x+=19)if(x<70||x>162)lamp(g,x,119,6);
    for(let j=0;j<3;j++)r(9-j,164+3*j,217+j*2,2,'#cc8574');
    // Giant mechanical crab on a steel sign gantry.
    r(77,26,8,54,ink);r(167,25,9,58,ink);
    function rod(x,y,a,u,w){
     for(const [d,color] of [[0,ink],[1,'#af1833'],[2,'#fc462c'],[3,'#ffb041']])l(x-w/2+d,y-w/2+d,a-w/2+d,u-w/2+d,color,d===3?2:w-2*d)
    }
    for(const side of [-1,1]){
     for(let i=0;i<4;i++){
      const x=121+side*(80-i*8),y=40+11*i;
      rod(121+side*26,51+5*i,x,y,10);rod(x,y,x+side*10,y+21,8)
     }
     rod(121+side*33,51,121+side*57,34,11);rod(121+side*57,34,121+side*62,20,11);
     const a=121+side*63;o(a,21,15,12,ink);o(a,21,13,10,red);o(a-4,18,7,6,warm);
     p([[a-11,17],[a-12,3],[a,13],[a+12,2],[a+11,18]],'#ff642e',ink);
     r(a-8,13,3,7,snow)
    }
    o(121,59,48,33,ink);o(121,59,46,31,'#c01d33');o(121,55,44,26,'#ff492b');
    o(119,50,39,16,'#ff7632');o(107,40,8,2,'#ffd29a');
    for(let j=0;j<9;j++)o(87+j*8,69+Math.round(Math.sin(j*.4)*6),4,4,'#ffb656');
    for(let x of [101,141]){o(x,36,8,11,ink);o(x,35,6,8,snow);o(x,36,4,5,ink);r(x-1,33,2,2,snow)}
  }
  if(id==='fugu'){
    shadow(73,111,79,8);
    b(5,29,128,81,'#555984',navy,'#9385a1',22);
    for(let j=0;j<3;j++)l(136,51+25*j,153,41+25*j,cyan,2);
    f(11,70,115,37,'#ec894e');
    for(let i=0;i<9;i++){const x=12+i*13;r(x,73,2,35,ink);o(x+6,93,4,4,navy);r(x+2,96,9,10,navy)}
    awning(9,71,123,7,'#217190');s(68,56,'FUGU',ink,cyan,2);
    p([[90,26],[123,6],[125,46]],gold,ink);o(62,31,43,27,ink);o(62,30,41,25,'#409bc2');o(61,38,37,18,'#ffe699');
    for(let i=0;i<9;i++){o(41+6*i,15+i%2*5,2,2,navy);r(33+7*i,41,1,6,'#e69e4a')}
    o(41,30,7,7,ink);o(40,29,3,3,snow);o(22,38,5,4,red);o(75,33,10,5,gold)
  }
  if(id==='sake'){
    for(const [x,w,name,col,d] of [[3,93,'RAMEN',red,13],[113,67,'SAKE',teal,8],[189,96,'KUSHI',plum,18]]){
     b(x,30,w,70,col,ink,'#855479',d);eaves(g,x-3,3,w+6,23,sea,'#be8b7e');s(x+w/2,29,name,ink,gold);
     for(let j=x+8;j<x+w-3;j+=12){r(j,42,7,12,'#fed682');r(j,54,7,12,ink)}
    }
  }
  if(id==='taxiway'){
    for(let i=0;i<13;i++)tree(19+i*33,43+Math.floor(H(i,6)*11),10+i%3*3);
  }
 };
 function banks(g,cfg){
  const {rect:r,poly:p,line:l,frame:f,oval:o,sign:s}=g;
  const bank=cfg.bank;
  // Ground plane: granite paving, timber cruise quay and red oxide stair treads.
  for(let row=0;row<58;row++){
   const y=176+row*10;
   for(let x=-26+13*(row%2);x<1280;x+=26){
    const k=H(x,y),colour=k>.7?'#635777':k>.26?'#57526e':'#4d4a6c';
    r(x,y,26,10,'#413755');r(x+1,y+1,25,9,colour);r(x+1,y+1,24,1,'#867497');
    if(k>.64)r(x+5,y+6,6,1,'#716388')
   }
  }
  for(let i=0;i<9800;i++){
   const x=H(i,45)*1280,y=180+H(i,76)*540;
   r(x,y,2+H(i,1)*9,1,lights[Math.floor(x/79)%6]+'40')
  }
  for(let x=0;x<1280;x++){
    const y=bank(x);
    // Two quays tied together by the Ebisu span.
    r(x,y-14,1,17,ink);r(x,y-9,1,11,'#392845');r(x,y-15,1,3,'#bd90a1');
    r(x,y-60,1,2,'#918195');
    r(x,y-39,1,2,'#c88a51');if(x%7<3)r(x,y-42,1,3,'#cc9463');
    r(x,y,1,122,'#161d41');r(x,y+1,1,9,'#16162c');r(x,y+117,1,3,ink);
    r(x,y+120,1,8,'#484864');r(x,y+120,1,2,'#bec2d1');
    r(x,y+154,1,2,'#df9b59');if(x%7<3)r(x,y+152,1,2,'#b08460');
    if(x%28===0){r(x,y-9,1,9,'#9a6585');r(x,y+122,1,3,ink)}
  }
  // Reflections follow their respective marquees along the curved channel.
  const pools=[[68,47,pink],[157,27,gold],[248,20,red],[376,48,warm],[487,67,gold],[665,65,pink],
    [707,26,red],[762,24,warm],[869,15,gold],[926,33,cyan],[993,51,'#9076ff'],[1161,39,gold],[1245,25,cyan]];
  for(const [px,spread,color] of pools){
   for(let i=0;i<485;i++){
    const a=H(i,px),x=Math.round(px+(H(px,i+6)-.5)*spread*(1+a));
    r(x,bank(x)+9+a*101,2+H(i,px+7)*15,1+i%2,color+(H(i,4)>.74?'8f':'50'))
   }
  }
  for(let i=0;i<4900;i++){
   const x=Math.round(H(i,13)*1280);
   r(x,bank(x)+5+H(i,81)*103,1+H(34,i)*16,1,H(i,57)>.49?'#4aa7c565':'#080e2861')
  }
  for(let x=0;x<1280;x++){
   const y=bank(x);
   if(x<525||x>694){
    r(x,y-29,1,3,ink);r(x,y-28,1,1,'#df9a96');
    r(x,y-23,1,1,ink);
    if(x%11===0)r(x,y-28,2,13,ink);
    if(x%54===0){f(x-3,y-32,7,18,'#624161');r(x-2,y-32,5,2,snow)}
   }
   if((x<662||x>819)&&(x<384||x>545)){
    r(x,y+110,1,4,ink);r(x,y+111,1,1,'#f2c5bc');
    if(x%12===0)r(x,y+110,2,13,ink)
   }
  }
  // Timber landing with cleats, a ring buoy and ticket canopy.
  for(let x=387;x<546;x++){
   const y=bank(x);
   r(x,y+98,1,21,x%7===0?'#33203b':'#ac6157');
   r(x,y+99,1,2,gold);r(x,y+96,1,2,ink);r(x,y+118,1,2,ink);
   if(x%36===0){o(x,y+99,4,3,ink);r(x-2,y+94,4,6,navy);r(x-3,y+93,6,2,snow)}
  }
  for(let i=0;i<2;i++){o(404,474,7-i*4,7-i*4,i?navy:red)}
  // The orange taxi slip road turns around the blocks of Namba.
  for(const [th,col] of [[36,ink],[33,'#beb1ad'],[30,'#222036'],[26,'#3a344b']]){
   for(let i=1;i<cfg.road.length;i++){
    const a=cfg.road[i-1],b=cfg.road[i];
    for(let j=a[0];j<=b[0];j++){
     const y=a[1]+(j-a[0])*(b[1]-a[1])/(b[0]-a[0]);
     r(j,cfg.lane[j]-th,1,th*2,col)
    }
   }
  }
  for(let x=584;x<1280;x++){
   const y=cfg.lane[x];
   if(x%35<20)r(x,y,1,2,'#ebc57c');
   r(x,y-24,1,1,'#e1bed1');r(x,y+23,1,1,'#c4c7d5');
   if(x>1105&&x<1164&&x%8<5)r(x,y-20,1,41,'#e5d7c9');
  }
  // Court stones and drainage by Hozenji.
  for(let x=0;x<166;x+=15)for(let y=608;y<721;y+=8){
    const k=H(x,y);f(x+y%16,y,17,9,k>.5?'#695565':'#756679','#403948');
    r(x+2+y%16,y,13,1,'#ab9087')
  }
  for(let x of [167,202,367,412,1083,1122]){
   const y=(x<230?510:x<720?541:443);
   for(let j=0;j<9;j++){
    if(x===167||x===367||x===1083){
     const w=x<230?39:x<720?48:43;
     r(x,y+j*5,w,4,'#82748c');r(x,y+j*5,w,1,'#d4b49f');r(x,y+j*5+4,w,1,'#342f4c');
    }
    r(x,y+j*5,4,6,ink);r(x+1,y+j*5,2,5,'#db9958')
   }
  }
  // Plane of a wet street. Reflections are broken up by the paving joints.
  function gleam(x,y,len,width,col){
   for(let j=0;j<135;j++){
    const t=H(j,x),u=x+(H(x,j+1)-.5)*(width*(1-t*.67))-6;
    r(u,y+t*len,3+H(j,77)*10,1,col+(j%4?'38':'5a'))
   }
  }
  for(const [type,x,y] of cfg.placements){
   if(type==='lamp'||type==='lantern'||type==='machine'){
    gleam(x,y,22,19,type==='machine'?cyan:gold);
    for(let j=0;j<4;j++)o(x,y,41-7*j,14-2*j,type==='machine'?'#88eaff1a':'#ff78571b')
   }
  }
  for(const [x,y,w] of [[13,586,130],[423,597,171],[817,534,246],[1131,521,139],[206,602,113]]){
    p([[x-19,y+27],[x+w-5,y+27],[x+w+17,y+5],[x+13,y]],'#120d2c9a');
    for(let i=0;i<5;i++)gleam(x+9+w*.21*i,y+16,28+i%2*13,w*.13,i%2?warm:gold)
  }
  for(let j=0;j<10;j++){
   const x=642+j*14,y=525+H(j,7)*83;
   r(x,y,11,4,'#615273');r(x,y,11,1,'#94809c');r(x,y+4,11,1,'#332944')
  }
  // Double line of warm bulbs over the vertical alley at the rear of Kani.
  for(let j=0;j<4;j++){
   const y=404+j*34;
   for(let i=0;i<2;i++){
    const x=1084+i*37;
    f(x-2,y-7,4,13,'#554463');r(x-1,y-6,1,11,gold);
    lamp(g,x,y-11,4);o(x,y+4,12,4,'#ff984c2b')
   }
  }
  for(let i=0;i<3;i++)gleam(707+i*35,543,58,27,i%2?red:gold);
  // Stepped kerb with tie stones along the exposed court edge.
  for(let i=0;i<115;i++){
   const x=176+Math.floor(i/12);
   r(x,606+i,6,1,i%10===9?ink:'#836475');r(x+1,606+i,1,1,'#b99b89')
  }
  // Four spaced paving inlays lead under the arcade.
  for(let i=0;i<5;i++){
   const y=219+i*14;
   f(572,y,47,6,'#b17d81','#393752');r(576,y+1,37,1,'#ebca9a');
  }
 }
 function span(g,cfg){
  const {rect:r,line:l,poly:p,frame:f,oval:o,sign:s}=g;
  const deck=cfg.bridge;

  p([[516,316],[597,409],[654,481],[677,439],[624,375]],'#191334ac');
  p([[514,303],[502,317],[593,407],[672,492],[677,455],[617,372]],'#312a45',ink);
  for(let j=0;j<4;j++){
   l(505+j*3,317-j*3,595+j*3,406-j*4,j%2?teal:'#545373',2);
   l(595+j*3,406-j*4,671,492-j*3,j%2?teal:'#545373',2)
  }
  for(let j=0;j<11;j++){
    const x=504+8*j,y=317+8*j;
    l(x,y,x+9,y-10,'#17132c',2)
  }
  p(deck,'#897475',ink);
  // Offset brick tiling clipped to the six-sided deck.
  const left=y=>y<390?514+(y-303)*88/87:602+(y-390)*70/102;
  const right=y=>y<366?660+(y-269)*58/97:718+(y-366)*108/75;
  for(let y=270;y<492;y++){
   const a=Math.round(y<303?514+(303-y)*146/34:left(y));
   const b=Math.round(y>441?826-(y-441)*154/51:right(y));
   for(let x=a;x<b;){
    const u=Math.floor((x+y*.52)/16),v=Math.floor((y-x*.2)/9);
    const m=Math.min(b-x,1+Math.floor(16-((x+y*.52)%16))),k=H(u,v);
    r(x,y,m,1,k>.67?'#a58b84':k>.33?'#aa9389':'#b99a8d');
    if((y-x*.2)%9<1)r(x,y,m,1,'#7f616b');
    r(x,y,1,1,'#906f72');
    x+=m
   }
   if(y>=303&&y<=441){
    const mid=(a+b)/2;
    r(mid-2,y,4,1,'#edc88d');r(mid-1,y,1,1,'#a4765a')
   }
  }
  // The entry sett pattern fades into flush fan-shaped landing stones.
  for(let i=0;i<154;i++){
   const x=672+i,y=492-i*51/154;
   r(x,y,1,11,'#877379');r(x,y+1,1,2,'#dbbfa3');r(x,y+5,1,2,'#bf9b91');
   if(i%14===0)r(x,y+1,1,10,'#5a4963')
  }
  for(let i=0;i<950;i++){
    const y=303+H(i,5)*134,a=left(y),b=right(y),x=a+H(i,1)*(b-a);
    r(x,y,1+H(i,12)*4,1,i%3?'#82647859':'#ffe3b266')
  }
  for(const side of [1,-1]){
   for(let i=0;i<2;i++){
    const a=side===1?deck[1+i]:deck[[0,5][i]],b=side===1?deck[2+i]:deck[[5,4][i]];
    const n=Math.round((b[1]-a[1])/10);
    for(let j=0;j<=n;j++){
      const x=a[0]+(b[0]-a[0])*j/n,y=a[1]+(b[1]-a[1])*j/n;
      f(x-2,y-15,5,17,'#425775');if(j%4===0){r(x-3,y-16,7,4,gold);r(x-3,y-17,7,1,snow)}
    }
    for(const [dy,c,w] of [[-1,ink,3],[-8,teal,2],[-15,ink,4],[-15,snow,1]])l(a[0],a[1]+dy,b[0],b[1]+dy,c,w);
   }
  }
  // Stone seat wings and a brass dedication plate.
  for(const [x,y] of [[514,303],[660,269],[672,492],[826,441]]){
    f(x-7,y-22,14,23,'#56516b');r(x-6,y-22,11,4,'#ded4bf');r(x-6,y-15,10,6,gold)
  }
 }
 const lane=world.config.lane=new Int16Array(1281);
 const road=world.config.road;
 for(let i=1;i<road.length;i++){
   const a=road[i-1],b=road[i];
   for(let x=a[0];x<=b[0];x++)lane[x]=Math.round(a[1]+(x-a[0])*(b[1]-a[1])/(b[0]-a[0])+Math.min(36,26+Math.max(0,x-760)*.1));
 }
 PC.SceneComposer.defineBackdrop('osaka',(scene,cfg)=>{
  const paint=ctx=>PC.StreetKit.painter(ctx,cfg.palette);
  function cache(key,fn,ctx){
   const atlas=PC.SpriteAtlas;
   const old=atlas.worldSprites[key];
   if(old){old.width=0;old.height=0}
   const layer=atlas.createOffscreen(1280,720);
   fn(paint(layer.ctx),cfg);atlas.worldSprites[key]=layer.canvas;
   ctx.drawImage(layer.canvas,0,0)
  }
  scene.pass(1,'Castle, Umeda, viaduct and canal embankments',ctx=>{
    skyline(paint(ctx));banks(paint(ctx),cfg)
  });
  scene.pass(2,'North arcades and illuminated towers',ctx=>cache('facades',north,ctx));
  scene.pass(3,'Oblique Ebisu crossing and floodlights',ctx=>{
   cache('span',span,ctx);
   const g=paint(ctx);
   for(const [type,x,y] of cfg.placements){
    if(type==='lamp'||type==='lantern'||type==='machine'){
     for(let k=0;k<4;k++)g.oval(x,y-3,28-k*5,10-k*2,type==='machine'?'#5ae9ff13':'#ff914813');
    }
   }
  });
 });
})(window.PixelCity);
