(function(PC){
'use strict';
const prop=PC.StreetKit.prop;
function counter(g,color){
 const {frame,oval,rect,shadow,ink}=g;
 shadow(52,76,48,4);
 frame(12,57,80,18,color);
 for(let j=0;j<8;j++){
 const x=15+j*10;
 rect(x,60,6,9,'#652637');oval(x+2,64,2,3,'#f59c3d');rect(x+1,62,2,3,'#ffed9e');
 }
 frame(7,54,90,5,'#ffcb75');
 rect(13,72,78,2,'#ffae49');
}
function canopy(g,color,accent){
 const {rect,frame,poly,oval,ink}=g;
 for(const x of [11,89])frame(x,22,4,50,'#ce813a');
 for(let j=0;j<8;j++){
 const x=4+j*12,y=j%2?accent:color;
 poly([[36+j*4,9],[40+j*4,9],[x+12,25],[x,25]],y,ink);
 oval(x+6,25,6,5,ink);oval(x+6,25,5,4,y);
 rect(x+6,29,1,4,'#ffe884');rect(x+5,33,3,2,'#ff922c');
 }
 rect(4,24,97,2,'#ffc364');rect(36,7,32,2,ink);oval(52,5,3,4,'#ffb031');
}
PC.WorldLayout.defineProps(PC.Worlds.jaipur,{
 ...PC.StreetKit.furniture(),
 pottery:prop(104,80,[80,12],g=>{
 const {frame,oval,rect,shadow,sign}=g;
 counter(g,'#263d85');canopy(g,'#0c6887','#f9e9a6');
 sign(52,14,'BLUE POTTERY','#203954','#fff8cd');
 for(let i=0;i<5;i++){
 const x=23+i*14,ht=i%2?7:5;
 oval(x,54,7,2,g.ink);
 frame(x-3,42+(i%2)*-4,7,9,'#1b648c');
 oval(x,48,7,ht+1,g.ink);oval(x,48,6,ht,'#e5f8e5');
 oval(x+1,48,4,ht,'#267fb2');oval(x,48,3,3,'#173876');
 rect(x-1,47,3,3,'#ffdb64');rect(x-4,46,1,3,'#fffad5');
 frame(x-4,41-(i%2)*4,9,3,'#60ccd1');
 }
 }),
 kites:prop(104,80,[78,10],g=>{
 const {poly,line,frame,rect,sign,ink}=g;
 counter(g,'#953e55');
 for(let i=0;i<5;i++){
 const x=16+i*18,y=13+6*Math.abs(2-i);
 line(x,y+22,x,54,ink,2);
 poly([[x-14,y+14],[x,y],[x+14,y+14],[x,y+30]],['#cc2652','#ffd444','#187688','#d6294f','#ff7e17'][i],ink);
 poly([[x-10,y+14],[x,y+4],[x,y+25]],'#ffe6a0');
 line(x-13,y+14,x+13,y+14,ink);
 rect(x-2,y+29,5,4,ink);
 }
 for(let i=0;i<7;i++){frame(16+i*11,48,9,7,i%2?'#ed7d20':'#e7c29a');rect(18+i*11,48,5,7,i%2?'#23ac95':'#aa335a');}
 sign(52,61,'PATANG','#5f2139','#ffebaf');
 }),
 spices:prop(104,80,[78,11],g=>{
 const {poly,rect,oval,frame,line,ink}=g;
 counter(g,'#116255');
 for(let i=0;i<4;i++){
 const x=17+i*18;
 oval(x,51,10,4,ink);oval(x,50,9,3,'#ffce70');
 poly([[x-8,49],[x,35+i*2],[x+9,49]],['#ffad0e','#d13920','#9da936','#b35823'][i],ink);
 line(x-6,47,x,38+i*2,'#ffd378',2);
 }
 frame(83,31,4,24,'#ffe295');line(73,33,96,31,ink,2);
 for(const x of [74,95]){line(x,33,x,44,ink);oval(x,44,7,2,ink);oval(x,44,6,1,'#ffca51');}
 }),
 chai:prop(104,80,[77,12],g=>{
 const {oval,rect,line,ink,sign}=g;
 counter(g,'#a52841');canopy(g,'#da4e2d','#ffd442');
 sign(52,14,'MASALA CHAI','#811e30','#fff8c8');
 oval(30,46,11,9,ink);oval(30,46,9,7,'#ca914a');rect(25,41,3,8,'#ffdf86');oval(30,39,7,2,'#ffe49b');
 line(36,45,44,39,ink,3);oval(19,45,5,5,ink);oval(19,45,3,3,'#c78b41');
 for(let j=0;j<5;j++){rect(48+8*j,47,6,8,ink);rect(49+8*j,48,4,6,'#d87332');rect(47+8*j,46,8,2,'#ffd195');}
 }),
 fruit:prop(96,48,[74,12],g=>{
 for(const x of [18,78]){g.oval(x,38,9,9,g.ink);g.oval(x,38,6,6,'#bb6944');g.oval(x,38,2,2,g.ink);}
 g.shadow(48,45,45,3);g.block(5,19,81,12,'#aa492b','#7e302a','#ffcd60',6);
 for(let j=0;j<3;j++)for(let i=0;i<10;i++){
 const x=11+i*8+j%2*4,y=8+j*6+(i%2)*2;
 g.oval(x,y,5,5,g.ink);g.oval(x,y,4,4,i<4?'#a3bc28':i<7?'#ff9f17':'#ce3723');g.rect(x-2,y-2,3,2,'#ffe05a');
 }
 }),
 neem:prop(146,150,[18,9],g=>g.tree(73,146,28)),
 marigold:prop(97,48,[76,12],g=>{
 const {frame,rect,oval,shadow,cluster}=g;
 shadow(49,43,46,4);
 for(const x of [18,78]){
 oval(x,37,10,10,g.ink);oval(x,37,8,8,'#fdbc57');oval(x,37,6,6,'#6b303b');oval(x,37,2,2,'#e79e31');
 }
 frame(6,18,86,14,'#12635d');rect(9,21,79,2,'#fac45b');
 for(let i=0;i<8;i++)cluster(10+i*11,14-(i%3)*2,8,['#74323a','#bb472b','#ff8a17','#ffb11a','#ffdf46'],i);
 for(let i=0;i<70;i++)oval(11+i,20+Math.round(6*Math.abs(Math.sin(i*.135))),1,1,i%4?'#ffae19':'#ffe646');
 })
});
// A rigid footprint turns in the street plane. Windows, tyres and posts stay
// upright. Rasterize all headings only once and blit at native resolution.
const jaipur=PC.Worlds.jaipur;
const headings=27,cell=80;
function trafficModel(g,angle,kind){
 const {poly,oval,rect,line}=g;
 const co=Math.cos(angle),si=Math.sin(angle);
 const inbound=(kind&1)===1,van=kind===3;
 const ink='#271e32',honey='#ffb12e',lemon='#ffda63',cream='#fff1ba';
 const body=van?'#cd4132':kind===0?'#277da0':inbound?'#127664':'#197457';
 const dark=van?'#932c30':kind===0?'#194463':'#154643';
 const glass='#24445b',sky='#80c3c6';
 const p=(u,v,z)=>[Math.round(co*u-si*v),Math.round((si*u+co*v)*.63-z)];
 function roof(a,b,w,z,col,rim=ink){
  poly([p(a,-w,z),p(b,-w,z),p(b,w,z),p(a,w,z)],col,rim)
 }
 function side(a,b,w,z,h,col,rim){
  poly([p(a,w,z),p(b,w,z),p(b,w,h),p(a,w,h)],col,rim)
 }
 function end(u,a,b,z,h,col,rim){
  poly([p(u,a,z),p(u,b,z),p(u,b,h),p(u,a,h)],col,rim)
 }
 function band(a,b,w,z,col){
  line(...p(a,w,z),...p(b,w,z),col);line(...p(b,w,z),...p(b,-w,z),col)
 }
 function wheel(u,v){
  const [x,y]=p(u,v,4);
  const hw=Math.max(2,Math.round(4*co));
  oval(x,y,hw,4,ink);oval(x,y,Math.max(1,hw-2),2,'#d1b494');rect(x,y,1,1,ink)
 }
 const L=van?25:18,W=van?11:9,H=van?27:23;
 const a=-L,b=L;
 const cab=inbound?L:-L, nose=inbound?-L:L;
 roof(a-2,b+2,W+1,0,'#2f203783','#3d283b65');
 for(const u of [-L+6,L-6])wheel(u,-W+2);
 // Wheel arches sit under the painted sill.
 side(a,b,W,4,13,body,ink);end(b,-W,W,4,13,dark,ink);
 band(a+1,b-1,W,7,dark);band(a+1,b,W,11,van?lemon:cream);
 side(a+1,b-1,W,13,H-2,van?body:honey,ink);
 end(b,-W,W,13,H-2,van?dark:'#da7824',ink);
 const n=van?5:3,spacing=(2*L-4)/n;
 for(let j=0;j<n;j++){
  const u=a+2+j*spacing;
  side(u,u+spacing-2,W,13,H-4,glass,ink);
  side(u+1,u+spacing-3,W,16,H-5,sky);
  const [x,y]=p(u+spacing*.5,W,16);
  rect(x-2,y-1,4,4,'#5c3031');rect(x-1,y,3,2,'#ffbd75');
  if(j===1&&van)side(u,u+1,W,5,23,ink)
 }
 if(!inbound){
  // Windshield, sloping cowl, central mudguard and lamp.
  end(b,1-W,W-1,13,H-3,glass,ink);
  end(b,2-W,W-2,16,H-4,sky);
  line(...p(b,0,13),...p(b,0,H-3),ink);
  roof(b,b+4,W-2,12,body);end(b+4,2-W,W-2,5,12,dark,ink);
  side(b,b+4,W-2,5,12,body,ink);
  const [x,y]=p(b+4,0,9);oval(x,y,3,3,ink);oval(x,y,2,2,cream);
  wheel(b+2,0)
 }else{
  end(b,3-W,W-3,15,H-4,glass,ink);
  end(b,4-W,W-4,16,H-5,'#547685');
  end(b,-4,4,6,9,lemon,ink);
  for(const i of [-1,1]){
   const [x,y]=p(b,i*(W-2),9);
   rect(x-1,y-1,3,4,ink);rect(x,y,2,2,'#ff603f')
  }
 }
 const top=van?'#fc7545':lemon;
 side(a-1,b+1,W+1,H-3,H,honey,ink);
 end(b+1,-W-1,W+1,H-3,H,van?'#c0432e':'#ed8725',ink);
 roof(a-1,b+1,W+1,H,top);band(a,b,W,H,cream);
 if(van){
  roof(-16,15,8,H+1,'#703344');
  side(-6,11,6,H+2,H+7,'#a26138',ink);
  end(11,-5,6,H+2,H+7,'#64343b',ink);roof(-6,11,6,H+7,'#e7a356');
  for(const u of [-4,8])line(...p(u,-5,H+7),...p(u,6,H+7),cream)
 }else{
  line(...p(a+4,-6,H+1),...p(a+4,6,H+1),honey);
  line(...p(b-4,-6,H+1),...p(b-4,6,H+1),honey);
  const [x,y]=p(nose-3*Math.sign(nose),0,H+1);
  rect(x-3,y-3,7,4,ink);rect(x-2,y-2,5,2,cream)
 }
 wheel(cab-Math.sign(cab)*6,W);
 if(van)wheel(-L+6,W);
 else if(inbound)wheel(-L+2,0)
}
const buildStreet=jaipur.buildSprites;
jaipur.buildSprites=function(atlas){
 buildStreet(atlas);
 const {canvas,ctx}=atlas.createOffscreen(headings*cell,6*cell);
 const g=PC.StreetKit.painter(ctx,jaipur.config.palette);
 for(let k=0;k<6;k++)for(let j=0;j<headings;j++){
  ctx.save();ctx.translate(j*cell+40,k*cell+52);
  trafficModel(g,j*Math.PI/72,k);ctx.restore()
 }
 atlas.worldSprites.traffic=canvas
};
})(window.PixelCity);
