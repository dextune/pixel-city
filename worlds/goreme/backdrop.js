/* Göreme from the north ridge. All terrain facets are rasterized into the static map. */
(function(PC){
'use strict';
const world=PC.Worlds.goreme;
const {sin,cos,abs,round,floor,sqrt,PI}=Math;
world.roadY=x=>round(679-13*cos((x-110)/158)-10*sin(x/83)+21*Math.exp(-((x-1145)**2)/16000)+7*Math.exp(-((x-508)**2)/6600));
PC.SceneComposer.defineBackdrop('goreme',(composer,cfg)=>{
 let r,f,l,o,p,arch,cluster,tree,block,sign,g,seed;
 const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 const ri=n=>floor(random()*n);
 const ink='#3e2637',ivory='#ffebba',honey='#efac66',tile='#9d4534',sand='#d18152',wine='#673646',jade='#265354';
 const olive=cfg.palette.leaves;
 const autumn=['#503238','#713e26','#bc5d28','#e99933','#ffcd5c'];
 function stage(index,name,fn){
  composer.pass(index,name,ctx=>{
   g=PC.StreetKit.painter(ctx,cfg.palette);
   ({rect:r,frame:f,line:l,oval:o,poly:p,arch,cluster,tree,block,sign}=g);
   seed=1091+index*49807;fn()
  })
 }
 function gradient(y,beg,end,stops){
  for(let j=0;j<stops;j++){
   const col='rgb('+beg.map((n,k)=>round(n+(end[k]-n)*j/stops)).join(',')+')';
   r(0,y+j*4,1280,4,col);
   for(let i=j%2;i<640;i+=4)r(i*2,y+j*4-1,2,1,col)
  }
 }
 function hills(){
  gradient(0,[71,84,158],[228,148,172],23);
  gradient(92,[228,148,172],[255,204,127],20);
  gradient(172,[255,204,127],[255,231,172],27);
  for(let i=0;i<24;i++){
   const x=ri(1280),y=16+ri(120);
   for(let j=0;j<16;j++)r(x+ri(110),y-ri(10),9+ri(66),1+ri(3),'#ffd59b38')
  }
  for(let i=103;i>29;i-=3)o(668,158,i,i,'#ffde690d');
  o(668,158,29,29,'#fffbd7');
  // Erciyes in the distance, with broken snow fields.
  for(let x=741;x<1210;x++){
   const u=x-922;
   const y=round(124+abs(u)*.46+4*sin(x*.058)+3*sin(x*.126)+ri(2));
   r(x,y,1,104,u<0?'#dc8c92':'#ab7490');
   const snow=32-abs(u)*.38+sin(u*.29)*4+sin(u*.1)*7+ri(5);
   if(snow>0)r(x,y,1,snow,u<0?'#ffdcc0':sin(u*.35)>.11?'#ffc3b2':'#ebaca9')
  }
  for(let j=0;j<5;j++)for(let x=0;x<1280;x++){
   const y=round(183+29*j+13*sin(x*.017+j*.75)+6*sin(x*.048+3*j)+3*sin(.141*x)+ri(3)-abs(x-690)*.044);
   r(x,y,1,120,['#f1a782','#dc8581','#b66471','#8d485b','#733c4d'][j]);
   if(j>0){
    const w=sin(x*.173+j)+sin(x*.024)*.3;
    r(x,y,1,6+ri(6)+Math.abs(w)*15,w>.42?'#ffc47770':'#fcc58d37');
    if(w<-.8)r(x,y+12,1,17+ri(15),'#60264a28');
   }
  }
  // Far contours of the apricot orchards.
  for(let y=302;y<726;y+=3)for(let x=-10;x<1290;x+=4){
   const m=sin(x*.020+y*.05)+.4*cos(x*.041-y*.026)+sin(x*.006-y*.031)+random()*.32;
   r(x,y,4,3,m>1?'#746437':m>.44?'#99803b':m>-.1?'#c28b46':m>-.7?'#c47443':'#a55843')
  }
 }
 // Asymmetric tuff profiles. Eroded ribs fan out toward the foot, with seams following the fault lines.
 function tuff(x,b,w,h,profile,lean,cap=0,tone=0){
  const ramp=[['#ffe4a9','#fac184','#e9975d','#c36c45','#984443','#743945','#572d3e','#40253a'],
              ['#ffce91','#e29a6c','#d37f62','#af5856','#994755','#804059','#663752','#502f4c'],
              ['#ffffc8','#ffd893','#efad70','#c68659','#ad5c43','#854045','#5f3140','#492940']][tone];
  const phase=x*.57,rock=['#fcc27f','#dd935e','#c36d4f','#a34c41','#883a3c','#6d3844','#45243a'];
  for(let y=0;y<h;y+=2){
   const t=y/h,i=floor(t*(profile.length-1)),q=t*(profile.length-1)-i;
   const width=(profile[i]+(profile[i+1]-profile[i])*q)*w;
   const shift=(1-t)*lean+sin(t*8+phase)*w*.06;
   const a=round(x+shift-width*(1+.065*sin(t*16))+2*sin(y*.23)+ri(3));
   const d=round(x+shift+width*(.9+.11*sin(t*13+phase))+ri(3));
   for(let u=a;u<=d;u+=2){
    const norm=(u-a)/(d-a||1);
    const k=(norm-.5)*2;
    const bend=y*.028+phase+7*norm;
    let v=(x<640?-k:k)*2.05+2.72+sin(27*norm+sin(bend))*1.04+.63*sin(norm*56+t*6)+.39*sin(146*norm+phase);
    if(cap&&t<.075)v+=1.75;
    if(cos(bend*1.7)>.95)v+=.62;
    if(sin(.058*y+norm*4)>.87)v-=.7;
    r(u,b-h+y,2,2,ramp[Math.max(0,Math.min(7,floor(v+random()*.7)))])
   }
  }
  if(cap){
   const cx=round(x+lean+sin(phase)*w*.06),top=b-h+6;
   for(let j=0;j<cap;j++){
    const v=j/cap,edge=w*profile[0]+9;
    const rw=round((.26+.74*Math.pow(v,.68))*edge+sin(j*.57+phase)*1.7);
    const mid=cx+round((1-v)*sin(phase)*9+sin(j*.48));
    for(let k=-rw;k<=rw;k+=2){
     const n=k/rw;
     const z=(x<640?-n:n)*1.75+2.75+.6*sin(k*.61+v*3)+.6*cos(n*14+v*2)+.65*sin(j*.66)+.9*v;
     const shade=v>.87?6:Math.max(0,Math.min(6,floor(z)));
     r(mid+k,top-cap+j+round(n*sin(phase)*4),2,1,rock[shade])
    }
   }
  }
 }
 function windowHole(x,y,w,h){
  r(x-2,y-2,w+4,h+4,'#cc7e56');r(x,y,w,h,'#482638');r(x,y+h,w+1,2,'#ffbf73');
  if(w>5){r(x+2,y+2,w-3,h-3,'#281f2b');if(ri(3)===1)r(x+1,y+h*.6,w-2,h*.4,'#ffad40')}
 }
 function poplar(x,y,h){
  r(x-2,y-13,4,13,ink);
  for(let j=0;j<h;j+=2){
   const w=1+floor(h*.104*sin(PI*Math.pow(j/h,1.5))+random()*2.3);
   r(x-w,y-h+j-6,2*w,2,olive[0]);r(x-w+1,y-h+j-6,w+1,2,olive[1]);
   r(x-w,y-h+j-6,1+random()*w*.7,2,j<h*.32?olive[3]:olive[2])
  }
 }
 function citadel(){
  const ledge=[.12,.27,.26,.55,.6,.85,1];
  tuff(129,342,164,194,ledge,12,0,1);
  tuff(215,343,116,177,[.22,.27,.45,.42,.81,1],-38,0,0);
  tuff(65,348,84,145,[.09,.34,.5,.52,.87,1],29,0,2);
  tuff(132,346,109,213,[.17,.23,.26,.49,.51,.55,.9,1],9,0,0);
  for(const [x,y,n] of [[128,149,3],[126,174,4],[102,208,6],[78,237,7],[174,193,3],[164,227,5],[58,264,5],[184,267,2],[228,281,4],[43,293,3]]){
   for(let i=0;i<n;i++)windowHole(x+i*12,y+ri(6),3+ri(4),4+ri(7));
  }
  for(let i=0;i<27;i++){
   const x=68+i*6,y=299-i*2-21*sin(i*.25);
   r(x,y,7,6,'#66343e');r(x,y,6,2,'#fabc74')
  }
  for(let i=0;i<6;i++){const x=99+i*14;r(x,313,11,3,ivory);arch(x+5,312,11,19,'#613442',honey)}
  f(124,128,32,6,'#a76343');r(141,96,2,32,ink);r(141,94,2,3,'#fff0b6');
 }
 function house(x,y,w,h,type){
  const d=round(w*.24),a=y-h;
  const front=['#ffe0a2','#eab181','#ffe7bc','#ffc48f','#dd8e55'][type%5];
  block(x,y-h,w,h,front,'#965047','#ffcc87',d);
  r(x,a,w,3,'#9f4f3d');r(x,a,w,1,ivory);
  for(let k=0;k<h/4;k++){r(x+ri(w-6)+2,a+ri(h-7)+4,3,1,'#bf6b4544');r(x+w+2+ri(d-4),a+ri(h-8),2,1,'#ffcf7644')}
  if(type%3===0){
   p([[x-3,a],[x+d,a-.67*d],[x+w+d+2,a-.67*d],[x+w+2,a]],tile,ink);
   for(let j=0;j<w;j+=4)l(x+j,a-1,x+j+d,a-.63*d,'#ee9055')
  }else if(type%3===1){
   for(let i=0;i<w;i+=7)r(x+i,a-8,2,8,ink);
   r(x,a-8,w,2,ink);r(x+1,a-9,w,1,honey);
   if(w>29)for(let i=0;i<3;i++)cluster(x+i*9+4,a-7,4,olive,i+43)
  }else block(x+2,a-10,6,9,'#ffe0ad','#984843','#fff3c3',3);
  for(let j=5;j<h-7;j+=14)for(let i=4;i<w-6;i+=10){
   const xx=x+i,yy=a+j;
   r(xx-1,yy,7,9,'#ab6247');r(xx,yy,5,8,ink);
   r(xx+1,yy+1,2,6,ri(5)?'#86413c':'#ffc04a');r(xx-2,yy+8,9,1,ivory);
   if(type%4===1){r(xx-2,yy,2,8,jade);r(xx+5,yy,2,8,jade)}
   if(type===3&&j===5){r(xx-1,yy+5,7,10,'#973144');r(xx+1,yy+8,3,3,honey)}
  }
  if(d>7)r(x+w+3,a+5,4,h*.45,'#4a2739');
  // Different building types above the lower caves. The timber return is
  // cantilevered out over the wall, the roof garden and the loggia are inset.
  const style=(x*3+y*7+w)%7;
  if(style===1||style===4){
   const slope=round(w*.24);
   p([[x-4,a],[x+slope,a-slope],[x+w-slope,a-slope],[x+w+4,a]],tile,ink);
   p([[x+w-slope,a-slope],[x+w+d-slope,a-slope-4],[x+w+d+3,a-d*.5],[x+w+4,a]],wine,ink);
   for(let j=1;j<slope;j+=3)r(x+j-1,a-j,w-2*j+3,1,'#e78248');
   f(x+w-10,a-slope-6,5,slope,'#e69e60');r(x+w-11,a-slope-6,7,2,ink)
  }
  if(style===2&&w>=26){
   f(x-2,a-13,w+4,15,'#773442');
   for(let i=1;i<w-4;i+=8){arch(x+i+3,a,6,10,ink,honey);r(x+i,a-5,6,1,ivory)}
   f(x-4,a-15,w+8,4,tile);r(x-3,a-15,w+5,1,'#ffca84')
  }
  if((style===3||style===1)&&h>=29){
   block(x-4,a+3,w,17,'#713344','#492635','#fbaa67',5);
   for(let j=0;j<w-7;j+=8){f(x-2+j,a+5,7,12,j%3?'#32615f':'#e9954a');r(x+1+j,a+5,1,10,ivory)}
   r(x-6,a+20,w+5,2,ink);r(x-5,a+19,w+3,1,honey);
   for(let j=0;j<w;j+=9)l(x+j,a+21,x+j+3,a+26,wine,2)
  }
  if(w>38&&h>34&&style%3===0){
   for(let i=9;i<w-7;i+=14){
    arch(x+i,y-3,14,27,'#703441',ivory);
    arch(x+i,y-5,9,20,ink,honey);r(x+i-3,y-16,6,11,'#c65d39')
   }
   for(let i=0;i<w;i+=4)r(x+i,a+7,1,13,ink);
   r(x,a+8,w,2,'#9c523c');r(x-1,a+18,w+2,3,ivory)
  }
 }
 function village(){
  for(let j=0;j<3;j++)for(let x=-25;x<1280;x+=14+ri(24)){
   const y=295+j*31+15*sin(.012*x+j*2)+ri(17);
   if(x>334&&x<585||x>960&&x<1170)continue;
   house(x,y,21+ri(18),20+ri(18),ri(6));
   if(ri(3)===1)poplar(x,y,30+ri(27))
  }
  const teeth=[.13,.14,.15,.3,.61,1];
  for(const [x,b,w,h,u] of [[321,329,52,133,4],[269,357,47,106,24],[535,349,63,142,18],[627,371,76,121,-15],[1024,370,76,125,22],[1246,430,80,186,0]])tuff(x,b,w,h,teeth,u,18,1);
  for(let x=0;x<1280;x+=10)cluster(x,352+20*sin(x*.044),4+ri(11),ri(3)?olive:autumn,x);
  for(let j=0;j<3;j++)for(let x=274;x<603;x+=10+ri(10)){
   const y=305+j*18+sin(x*.041)*10;cluster(x,y,9+ri(6),ri(4)?olive:autumn,j+x)
  }
  citadel();
  for(const [x,b,w,h,u,cap,tone] of [[1180,456,114,240,-32,37,2],[1095,452,101,166,-30,22,1],[1247,466,89,186,9,18,0],[1010,448,72,123,-7,0,2]]){
   tuff(x,b,w,h,[.17,.16,.25,.31,.59,.82,1],u,cap,tone);
  }
  for(const [x,y,n] of [[1136,287,3],[1115,318,5],[1162,359,4],[1058,347,3],[1234,355,3]])for(let i=0;i<n;i++)windowHole(x+11*i,y+ri(4),5,7);
  for(let x=0;x<1090;x+=24+ri(27)){
   const y=383+ri(27);
   if(x>300&&x<582)continue;
   house(x,y,34+ri(27),38+ri(29),ri(6));if(ri(3)===0)tree(x,y,10+ri(8))
  }
 }
 function mosque(){
  const x=801,y=434;
  block(x-58,y-64,110,63,'#ffe8bd','#915046','#efb976',20);
  for(let i=0;i<5;i++){
   const a=x-46+i*21;
   arch(a,y,18,32,'#955044',honey);arch(a,y,12,24,i===2?ink:'#ffc261',ivory);
   f(a-4,y-53,9,12,jade);r(a-1,y-52,1,10,'#98b4a0')
  }
  for(let i=0;i<2;i++)arch(x+57+i*8,y-7,6,24,'#533649',sand);
  f(x-64,y-39,120,6,jade);r(x-63,y-38,117,1,'#8bb4a3');
  o(x,y-66,53,41,ink);o(x,y-66,51,40,jade);o(x-6,y-67,43,39,'#387579');o(x-14,y-68,31,36,'#6b9c94');
  for(let i=-6;i<=6;i++)for(let j=0;j<41;j++)r(x+i*8.3*sqrt(1-(j/41)**2),y-66-j,1,1,i<0?'#ffe5a8':'#163547');
  r(x-56,y-67,113,31,'#ffe2ae');f(x-58,y-67,116,6,'#8c4b3b');
  for(let i=-5;i<6;i++)arch(x+i*10,y-43,7,15,jade,honey);
  for(let j=-2;j<=2;j++){const u=x-6+j*21;f(u-5,y-22,11,22,'#54303a');r(u-3,y-20,2,17,'#f2a74e');r(u+2,y-20,2,17,'#f2a74e');r(u-4,y-10,9,2,ink)}
  r(x-1,y-119,3,13,tile);o(x,y-111,3,3,'#ffcb58');
  const m=728;
  block(m-8,y-149,16,149,'#ffdda0','#a25c46',4);
  for(let i=0;i<16;i++)r(m-7,y-9*i-8,13,1,'#d79659');
  for(let j=0;j<34;j++){const a=round(j*.28);r(m-a,y-182+j,2*a+1,1,ink);r(m-a+1,y-182+j,a,1,'#517d78')}
  f(m-13,y-121,27,12,'#843536');r(m-14,y-120,28,2,ivory);
  for(let i=-11;i<12;i+=4)r(m+i,y-117,2,7,honey);
  arch(m,y-124,7,18,ink,sand);r(m,y-190,1,9,tile);o(m,y-186,2,2,'#ffce69');
 }
 function hotel(){
  tuff(102,476,171,181,[.2,.26,.29,.54,.71,.83,1],-39,0,2);
  tuff(243,478,100,146,[.06,.13,.29,.45,.85,1],-28,12,0);
  for(const [x,y,n] of [[45,319,3],[10,351,4],[97,384,2],[204,381,2],[226,400,3]])for(let i=0;i<n;i++)windowHole(x+i*14,y,6,9);
  for(let i=0;i<4;i++)arch(64+18*i,393,14,23,'#6c3b3a',ivory);
  f(52,393,79,6,'#e69a56');
  for(let k=0;k<11;k++)r(55+7*k,384,2,10,ink);
  r(53,383,76,2,ink);
  block(20,417,99,62,'#ffc98c','#ab5d46','#ffe9b0',24);
  block(132,416,78,49,'#fae1aa','#a4583d','#ffc879',15);
  for(let j=0;j<4;j++){
   arch(34+j*23,473,20,41,j===2?ink:'#955440',ivory);
   if(j!==2)f(29+j*23,451,11,21,'#f6993d')
  }
  for(let j=0;j<3;j++){
   arch(146+25*j,464,22,36,'#ffc157',honey);r(145+25*j,436,2,27,ink)
  }
  for(let j=0;j<5;j++)f(23+j*22,406,4,12,ink);
  r(19,404,110,3,ink);r(20,404,109,1,ivory);
  sign(71,418,'CAVE INN',wine,ivory);
  // Woven bedspreads drying from a wooden pergola.
  for(let j=0;j<2;j++){
   const x=145+31*j;r(x,406,25,22,j?jade:wine);
   for(let k=0;k<3;k++)p([[x+5+k*7,412],[x+8+k*7,417],[x+5+k*7,422],[x+2+k*7,417]],honey);
   for(let k=0;k<8;k++)r(x+3*k,428,1,3,ivory);
  }
  for(let i=0;i<11;i++)cluster(222+i*7,466+ri(7),8,olive,i);
  arch(258,468,32,53,'#492237','#e3a76f');f(247,434,23,35,'#8f432a');
  for(let i=0;i<4;i++)r(250+i*5,435,1,32,ink);
  for(let i=0;i<7;i++)r(239-i,469+i*3,39+2*i,2,i%2?honey:ivory);
 }
 function clay(){
  for(let i=0;i<5;i++)poplar(865+i*12,441,68+ri(38));
  block(933,385,92,60,'#f9b672','#995449','#ffe699',21);
  for(let i=0;i<11;i++)r(935+i*8,387,2,58,'#d89357');
  for(let i=0;i<3;i++){arch(951+i*28,443,24,43,ink,ivory);f(944+i*28,417,14,24,i===1?'#854533':'#ffad47')}
  f(928,384,104,4,'#653134');sign(977,388,'AVANOS',jade,ivory);
  for(let i=0;i<10;i++)r(938+9*i,373,2,11,ink);
  r(935,372,92,2,ink);
  o(1066,427,26,27,ink);o(1066,427,25,26,'#b15434');o(1058,425,14,22,sand);
  r(1040,426,53,23,'#b25a37');f(1056,387,15,18,tile);f(1053,387,21,4,ink);
  for(let i=0;i<5;i++)r(1040,425+4*i,54,1,tile);
  arch(1066,448,19,21,ink,honey);
  for(let i=0;i<5;i++){const x=1093+10*i;o(x,444,6,8,tile);f(x-3,434,7,6,honey)}
 }
 function terrace(z){
  const a=z.polygon;
  if(z.kind==='steps'){
   const [[x,y],[b],[d,v],[u]]=a;
   const edge=u>x?x:b, end=u>x?u:d;
   p([[edge,y],[end,v],[edge,v]],'#8c4b39',ink);
   for(let yy=y+4;yy<v;yy+=5)l(edge,yy,edge+(end-edge)*(yy-y)/(v-y),yy,'#6c4036');
   p([[x,y],[u,v+2],[d,v+2],[b,y]],wine,ink);
   const n=round((v-y)/4);
   for(let i=0;i<n;i++){
    const xx=x+(u-x)*i/n,yy=y+(v-y)*i/n;
    r(xx,yy,b-x+1,5,'#a86947');r(xx,yy,b-x+1,2,ivory);r(xx,yy+2,b-x,1,honey);
    if(i%4===0)for(const q of [xx,xx+b-x-2]){f(q-2,yy-10,5,14,'#8c5642');r(q-2,yy-11,5,2,ivory)}
   }
   for(const dx of [0,b-x-2]){l(x+dx,y-9,u+dx,v-9,ink,3);l(x+dx,y-9,u+dx,v-9,honey)}
   return
  }
  const grass=z.kind==='grass'||z.kind==='garden';
  const wall=z.kind==='lane'?10:18;
  for(let i=0;i<a.length;i++){
   const [x,y]=a[i],[u,v]=a[(i+1)%a.length];
   if(u>=x)continue;
   p([[x,y],[u,v],[u,v+wall],[x,y+wall]],x>u&&v<y?'#a35f46':'#814045',ink);
   for(let k=5;k<wall;k+=6)l(x,y+k,u,v+k,'#623039');
   for(let k=0;k<x-u-4;k+=10){
    const yy=y+(v-y)*k/(x-u);
    for(let j=0;j<wall-3;j+=6)r(x-k-(j%12?4:0),yy+j,1,5,'#593437')
   }
  }
  p(a,grass?'#cc974d':z.kind==='lane'?'#de9a5f':'#e7b681',ink);
  const xs=a.map(q=>q[0]),ys=a.map(q=>q[1]);
  const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
  for(let y=y0+1;y<y1;y+=grass?2:5)for(let x=x0+((y%10)<5?4:0);x<x1;x+=grass?3:9){
   if(!PC.MathUtils.pointInPolygon(x,y,a)||!PC.MathUtils.pointInPolygon(x+8,y+4,a))continue;
   if(grass){r(x,y,1+ri(5),1,ri(2)?'#e8be64':'#aa7c36');continue}
   r(x,y,8,4,['#eebd85','#e3b181','#dd9e6f','#f3c898'][ri(4)]);
   r(x,y,8,1,'#f6d3a1');r(x,y+4,9,1,'#b47c5e')
  }
  for(let i=0;i<a.length;i++){
   const [x,y]=a[i],[u,v]=a[(i+1)%a.length];l(x,y,u,v,'#ffdc9d',2)
  }
 }
  function vineyards(){
  // Short fan-trained vines and fruit drying racks on stepped agricultural plots.
  for(const [x,y,w,angle,n] of [[705,578,319,.16,7],[0,680,318,.021,6],[927,704,361,-.055,4],[276,542,181,-.05,4]]){
   for(let i=0;i<n;i++){
    const b=y+i*14,dx=7*i;
    const a=x-dx;const v=b+w*angle;
    p([[a,b],[a+w,v],[a+w-7,v+14],[a-7,b+14]],i%2?'#905234':'#b37443');
    l(a,b+4,a+w,v+4,'#d29a5b',2);l(a,b,a+w,v,ink);
    for(let j=1;j<w;j+=11){
     const yy=b+j*angle;
     r(a+j,yy-8,2,10,'#743d31');
     cluster(a+j,yy-7,5+ri(3),olive,ri(300));
     if(ri(3))r(a+j,yy-5,3,3,'#643149')
    }
   }
  }
 }
 function vineyardDetails(){
  for(let i=0;i<11;i++)cluster(724+i*10,626+i,7,olive,i);
  for(let i=0;i<4;i++){
   const x=824+26*i,y=642+4*i;
   block(x,y,22,9,tile,ink,'#f0b457',5);
   for(let j=0;j<10;j++)o(x+2+ri(20),y-1-ri(4),2,2,j%2?'#fea934':'#d26824')
  }
 }
 function fillGaps(){
  // Broken stone and light on the slopes under each retaining wall.
  for(let x=0;x<1280;x+=5)for(let y=313;y<720;y+=5){
   if(y<380&&(x<318||x>550))continue;
   r(x,y,1+ri(5),1+ri(2),ri(3)?'#ffe88133':'#40253736')
  }
  for(let i=0;i<36;i++){
   const x=338+ri(200),y=316+ri(67);
   if(i%4===0)poplar(x,y,30+ri(25));
   else cluster(x,y,8+ri(9),olive,i)
  }
  for(let i=0;i<6;i++)house(325+31*i,336+ri(21),33,19+ri(9),i);
  // Three faces of the launch escarpment; no houses directly below the stair deck.
  tuff(446,478,162,117,[.61,.84,.88,.95,1],1,0,0);
  for(let i=0;i<6;i++){
   const x=365+28*i;
   arch(x,479,21,31,i%2?ink:'#904635','#ecb275');
   if(i%2===0)f(x-5,459,11,20,'#623532');
   if(i===3||i===1)for(let j=-2;j<=2;j++)r(x+j*3,457,1,22,ink)
  }
  for(let i=0;i<12;i++)cluster(293+i*22,482+ri(6),8,olive,i);
 }
 function trim(){
  // Carpet mill terrace with apricots drying on the neighboring plot.
  for(const [x,y,k] of [[44,502,0],[230,536,1],[459,639,0],[485,645,1],[1130,581,1]]){
   p([[x,y],[x+18,y-7],[x+39,y+2],[x+19,y+10]],k?wine:jade,ink);
   for(const i of [0,1,2])p([[x+7+6*i,y-2+2*i],[x+16+6*i,y-5+2*i],[x+21+6*i,y-2+2*i],[x+12+6*i,y+1+2*i]],i===1?'#d66536':ivory)
  }
  // Silver poplars, trimming and lavender grow along the outside of paved areas.
  for(const [x,y,h] of [[13,568,67],[28,581,83],[321,572,60],[340,564,48],[739,523,43],[766,528,48],[1249,543,71],[1275,564,90],[920,552,49]])poplar(x,y,h);
  for(const [x,y,n,dy] of [[64,569,11,2],[218,590,8,4],[387,540,9,3],[734,500,9,3],[925,530,9,1],[1042,625,8,2],[1086,540,12,0],[559,650,4,1]]){
   for(let j=0;j<n;j++){cluster(x+j*9,y+j*dy,6+ri(3),olive,j);if(j%2===0)cluster(x+j*9,y+j*dy-5,4,cfg.palette.flowers,j)}
  }
  for(let j=0;j<4;j++){
   const x=603+j*13,y=596-j*6;
   block(x,y,12,5,'#8d5737','#58342f','#fca329',6);
   for(let i=0;i<6;i++)r(x+3+ri(10),y-3,2,2,ri(2)?'#ffdc70':'#c06724')
  }
  for(let i=0;i<3;i++){const x=620+20*i;tree(x,627-i*7,9,autumn)}
  // Town square inlay, marble path to the minaret and pottery stalls.
  g.medallion(594,527,48,[ink,'#bf7256','#ffdd98','#795650'],12);
  for(let j=0;j<6;j++){
   const x=741+19*j;p([[x,447],[x+9,442],[x+17,447],[x+8,451]],'#a9664e',honey);
  }
  for(const [x,y] of [[693,466],[750,425],[856,431],[915,441],[1071,484],[1261,608]]){
   for(let k=0;k<5;k++)o(x+k*6,y+ri(4),3,6,k%2?'#863c32':'#c55233')
  }
  // Chase vehicle, equipment and wicker basket at the field.
  block(343,369,43,13,'#fde7b5','#aa5f44','#fff0c7',6);
  for(let i=0;i<4;i++)f(347+i*9,371,9,6,jade);
  r(344,379,41,2,tile);for(const x of [350,377]){o(x,383,4,4,ink);o(x,383,2,2,honey)}
  for(let i=0;i<3;i++)block(468+i*10,365,9,11,tile,wine,honey,4);
  for(let j=0;j<2;j++){f(506+j*7,370,7,15,'#a4a3a1');r(507+j*7,371,3,12,'#e3d9cb');r(508+j*7,368,3,3,ink)}
  r(529,335,2,51,ink);r(528,337,4,3,ivory);
 }

 function finalTouch(){
  // Low rock beds and retaining stones on the steep side of each stair.
  for(const z of cfg.walkableZones)if(z.kind==='steps'){
   const [[x,y],[b],[d,v],[u]]=z.polygon;
   const right=u>x, from=right?x:b,to=right?u:d;
   const len=Math.abs(to-from);
   for(let j=0;j<len-7;j+=4){
    const xx=from+(right?1:-1)*j;
    const h=(1-j/len)*(v-y);
    for(let i=5;i<h-8;i+=4){
     r(xx,v-i,3,2,ri(2)?'#c2895a':'#5d3440')
    }
   }
   for(let j=0;j<len-18;j+=9){
    const xx=from+(right?1:-1)*j;
    const size=round(5+(1-j/len)*10);
    cluster(xx,v-1-ri(6),size,ri(4)?olive:autumn,j);
    if(j%3===0)cluster(xx,v-5-size,4,cfg.palette.flowers,j)
   }
   for(let i=0;i<3;i++)poplar(from+(right?7:-7)*i,v-8,round((v-y)*(.8-i*.18)));
  }
  // Inn gallery, roof beams, patterned carpet panels and brass hanging lamps.
  for(const x of [34,57,80,103,146,171,196]){
   const y=x<110?472:464;
   if(x!==80){
    f(x-6,y-19,13,18,'#874635');r(x-4,y-17,3,10,'#ffcc65');r(x+2,y-17,2,10,'#ffc462');
    r(x-6,y-6,12,2,ink);r(x+3,y-4,1,2,ivory)
   }else {r(x-7,y-1,13,2,'#ffca76');r(x-9,y+1,17,2,'#985443')}
   r(x,y-35,1,7,ink);o(x,y-28,3,3,ink);o(x,y-28,2,2,'#ffc553')
  }
  for(let i=0;i<5;i++)cluster(24+8*i,482-i,6,olive,i);
  for(let i=0;i<8;i++)cluster(103+6*i,473-ri(4),4,cfg.palette.flowers,i);
  for(let j=0;j<4;j++){
   const x=215+j*8;f(x,421,7,2,wine);r(x+1,423,5,3,honey)
  }
  // Recessed alley windows and tiny pigeon holes above the arcade.
  for(let i=0;i<6;i++){
   const x=365+28*i;
   for(let j=0;j<3;j++){r(x+j*5-6,441,3,4,ink);r(x+j*5-6,445,4,1,ivory)}
   if(i%2===0){r(x-5,455,10,4,ink);r(x-4,455,8,3,'#fcab44');r(x,455,1,4,ink)}
  }
  // Morning shade below stone aprons. Paths stay unobstructed at each junction.
  for(const [x,y,w] of [[731,438,131],[943,446,91],[1147,548,84],[38,488,63],[342,486,125]]){
   p([[x,y],[x+w,y],[x+w+15,y+8],[x+12,y+8]],'#6e253837')
  }
  for(let k=0;k<6;k++){
   const x=811+k*21,y=479+6*sin(k*1.3);
   p([[x,y],[x+6,y-3],[x+12,y],[x+6,y+3]],'#a56852',ivory)
  }
  for(let k=0;k<4;k++){
   const x=890+k*8;f(x,439+ri(3),8,8,'#fb8b40');r(x+2,436,4,4,olive[1])
  }
  // Ridge lookout, telescope, brass pivot, and a flat stone seat.
  for(let j=0;j<4;j++){
   const x=1167+j*24;f(x,547,4,9,ink);r(x+1,547,1,8,honey);
   if(j<3)l(x,549,x+23,549,'#704243',2)
  }
  o(1150,581,12,3,'#a86140');l(1149,563,1142,581,ink,2);l(1149,563,1157,581,ink,2);r(1149,564,2,18,ink);
  l(1141,555,1158,563,ink,5);l(1142,555,1159,563,'#e59e4d',2);o(1141,557,3,4,ink);o(1140,556,2,2,'#98cfc9');
  // Palm-sized kilims on a low drying rail.
  for(let i=0;i<5;i++){
   const x=410+i*15;
   r(x,579,2,23,ink);r(x,579,16,2,ink);
   f(x+2,581,13,17,i%2?jade:tile);
   p([[x+4,588],[x+8,583],[x+12,588],[x+8,594]],ivory);r(x+7,587,3,4,wine)
  }
  // Shade at the pottery workbench.
  f(1003,455,31,9,'#73383a');r(1001,455,35,3,honey);r(1005,464,3,4,ink);r(1029,464,3,4,ink);
  for(let i=0;i<3;i++){o(1009+i*9,450,4,5,i===1?jade:tile);r(1007+i*9,445,5,3,wine);r(1007+i*9,450,5,1,ivory)}
 }

 function carvedQuarter(){
  // An old stone caravan court and a timber upper storey between the two stairs.
  tuff(630,472,68,124,[.23,.29,.5,.48,.86,1],4,0,2);
  for(const [x,y,w,h] of [[627,366,4,5],[635,360,6,7],[643,364,3,6],[617,387,8,11],[631,383,8,10],[645,379,8,13]])windowHole(x,y,w,h);
  block(574,421,85,44,'#d39461','#7a3840','#ffcd8b',18);
  for(let i=0;i<5;i++){
   const x=583+i*16;arch(x,465,15,37,wine,ivory);arch(x,464,11,29,ink,honey);
   r(x-3,444,6,18,i===1?jade:'#96453c');r(x-4,444,8,2,'#ffcd71')
  }
  r(572,417,89,6,wine);r(573,418,86,1,honey);
  for(let x=577;x<660;x+=5)r(x,408,2,9,wine);
  r(577,409,82,2,ink);r(577,409,82,1,ivory);
  for(let x=600;x<659;x+=12)cluster(x,414,5,x%8?olive:cfg.palette.flowers,x);
  poplar(673,454,92);
  // Barn cut into the east ridge, saddles and bales along the boundary.
  block(1180,371,80,48,'#edb473','#813f39','#ffde95',13);
  p([[1175,374],[1199,350],[1246,350],[1265,374]],'#ad4d32',ink);
  for(let j=1;j<22;j+=4)r(1177+j,373-j,87-2*j,2,'#f79351');
  f(1175,373,91,4,'#802e34');
  for(let x=1185;x<1260;x+=7)r(x,378,1,40,'#bb6840');
  arch(1221,419,35,41,wine,ivory);arch(1221,419,26,36,ink,honey);
  for(const x of [1192,1248]){
   f(x-8,384,17,31,'#83373d');r(x-5,386,11,20,ink);
   l(x-7,406,x+6,416,honey,2);l(x-7,416,x+6,406,honey,2);
   r(x-9,406,18,2,honey)
  }
  poplar(1174,420,60);
 }
 function paddock(){
  for(let k=0;k<6;k++){
   const x=1144+k*22,y=469-round(Math.abs(3-k)*3);
   f(x-2,y-14,5,17,wine);r(x-1,y-13,2,12,ivory);
   if(k<5){l(x,y-11,x+22,y-11+(k<3?3:-3),ink,3);l(x,y-12,x+22,y-12+(k<3?3:-3),honey)}
  }
  for(let i=0;i<2;i++){
   block(1231+i*12,426+i*4,13,11,'#cf803a','#814039','#ffdd68',4);
   r(1236+i*12,425+i*4,2,11,wine)
  }
  for(let i=0;i<9;i++)cluster(1103+i*6,483+ri(4),6,olive,i);
 }
 function workshops(){
  // Sandstone parapet, wooden canopy, wheel and water pails at the kiln.
  for(let j=0;j<2;j++)for(let k=0;k<9;k++){
   const x=928+k*12+5*j,y=377+j*4;
   r(x,y,11,3,j?'#b46243':'#e2a167');r(x,y,11,1,ivory)
  }
  for(const x of [951,980,1007]){
   r(x-1,404,2,10,ink);o(x,414,4,5,'#693838');o(x,413,3,4,'#ffb73e');r(x,412,1,3,ivory);
   r(x-7,424,15,2,tile);r(x-7,433,15,2,wine);
   for(let i=0;i<3;i++){o(x-5+i*5,421,2,3,i%2?jade:wine);r(x-6+i*5,419,2,1,ivory)}
  }
  for(let j=0;j<7;j++){
   let y=408+5*j;
   for(let i=-2;i<3;i++){
    const x=1063+i*9+(j%2)*4;
    if((Math.abs(i)<2&&j>3)||((i===2||i===-2)&&j<2))continue;
    r(x,y,7,1,'#ea9651');r(x-1,y,1,4,'#864338')
   }
  }
  // Winery. A hand-operated screw press beside crates of harvested grapes.
  o(793,633,29,6,'#492d36');
  o(792,626,22,8,ink);r(771,607,42,20,wine);
  for(let i=0;i<10;i++){r(772+4*i,609,3,18,i<6?'#bf6633':'#85432c')}
  for(const y of [612,622]){r(771,y,42,3,ink);r(772,y,36,1,'#bb8b64')}
  o(792,607,22,7,ink);o(792,606,19,5,'#9c4161');
  for(let i=0;i<31;i++)o(777+ri(31),605+ri(4),2,2,i%2?'#cf6c77':'#542849');
  for(const x of [770,810])f(x,581,5,48,'#995739');
  f(766,580,53,6,'#a46034');r(768,581,49,2,honey);
  f(789,573,6,32,'#614341');for(let j=0;j<6;j++)r(790,587+3*j,4,1,honey);
  o(792,603,12,3,'#e6a356');r(790,570,4,6,ink);
  for(const x of [735,751]){
   f(x,617,15,10,'#c06c33');r(x,619,14,2,honey);
   for(let i=0;i<12;i++)o(x+ri(13),616-ri(4),2,2,i%2?'#5a2741':'#9d4a60')
  }
  // Woven cushions around the breakfast service and low brass tables.
  for(const [x,y] of [[83,527],[134,553],[191,552],[260,512]]){
   o(x,y,10,4,wine);o(x,y-2,10,4,'#b53430');o(x,y-3,7,3,'#e87839');r(x-3,y-4,7,2,ivory)
  }
  for(const [x,y] of [[72,540],[160,561]]){
   o(x,y,8,3,'#743245');r(x-2,y-8,5,8,ink);o(x,y-9,10,4,'#8b4135');o(x,y-10,9,3,honey);
   r(x-5,y-15,4,5,wine);r(x+2,y-15,4,5,wine);r(x-5,y-15,4,1,ivory);r(x+2,y-15,4,1,ivory)
  }
  // Terrace edges catch the first light. Rope between timber posts.
  for(const [x,y,n,dy] of [[66,555,5,5],[1160,631,2,0],[713,441,5,-1],[952,518,3,1],[376,652,1,1],[35,500,2,-6]]){
   for(let i=0;i<=n;i++){
    const a=x+21*i,b=y+i*dy;
    if(i<n){l(a,b-10,a+11,b-7+dy*.5,wine,1);l(a+11,b-7+dy*.5,a+21,b-10+dy,wine,1)}
    f(a-1,b-14,4,14,wine);r(a,b-14,1,12,honey);r(a-2,b-14,6,2,ivory)
   }
  }
 }
 function road(){
  for(let x=0;x<1280;x++){
   const y=world.roadY(x);r(x,y-17,1,38,ink);r(x,y-16,1,33,'#5f4644');
   for(const d of [-15,14])r(x,y+d,1,2,x%16>7?'#c58656':'#ffdda4');
   if(x%28<13)r(x,y,1,1,ivory)
  }
 }
 stage(1,'Rose Valley, Erciyes and Uçhisar',()=>{hills();village()});
 stage(2,'Rock-cut inn, potters, mosque and terraced town',()=>{
  for(let y=411;y<746;y+=18)for(let x=0;x<1280;x+=12+ri(17)){
   if(ri(3)===0)tree(x,y,7+ri(9),ri(3)?olive:autumn);
   else cluster(x,y,10+ri(7),olive,x+y)
  }
  for(const [x,y,w,h,t] of [[343,475,42,37,0],[390,479,64,39,3],[566,454,42,69,2],[617,457,53,55,4],[647,431,45,47,2],[681,436,30,62,0],[1094,531,68,51,4],[1161,538,85,64,1],[1235,521,43,59,2],[11,614,93,44,3],[128,612,61,34,0]])house(x,y,w,h,t);
  fillGaps();carvedQuarter();vineyards();vineyardDetails();hotel();mosque();clay();
  for(const [x,y,h] of [[12,482,99],[312,456,81],[457,473,51],[537,462,56],[685,454,103],[712,446,51],[1134,539,49],[1233,542,108]])poplar(x,y,h);
  road();
  for(let i=0;i<130;i++){
   const x=ri(1280),y=world.roadY(x)+29+ri(20);if(y<736)cluster(x,y,7+ri(8),ri(4)?olive:autumn,i)
  }
 });
 stage(3,'Walk network and enclosed terraces',()=>{
  for(const z of cfg.walkableZones)if(z.kind!=='steps')terrace(z);
  trim();
  for(const z of cfg.walkableZones)if(z.kind==='steps')terrace(z);finalTouch();workshops();paddock()
 });
});
})(window.PixelCity);
