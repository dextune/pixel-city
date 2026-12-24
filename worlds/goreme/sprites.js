(function(PC){
'use strict';
const world=PC.Worlds.goreme;
PC.WorldLayout.defineProps(world,{
...PC.StreetKit.furniture(),
well:PC.StreetKit.prop(71,50,[54,22],({oval:o,rect:r,frame:f,shadow})=>{
 shadow(37,40,33,10);
 for(const [y,a,b,col] of [[36,31,12,'#492b37'],[34,30,11,'#96594d'],[30,30,11,'#ffdd9e'],[30,26,9,'#463743'],[31,23,7,'#37878d'],[31,19,5,'#6bc7bf']])o(35,y,a,b,col);
 for(let i=-2;i<=2;i++)r(35+i*10,40-i*i,1,5,'#633a3a');
 f(29,10,12,23,'#d88654');r(30,14,3,16,'#ffdd97');o(35,31,10,3,'#fee899');
 o(35,11,16,5,'#542f39');o(35,9,15,5,'#ffd78d');o(35,9,11,3,'#347479');
 o(35,6,4,4,'#632c39');o(34,5,3,3,'#ffb645');
}),
pots:PC.StreetKit.prop(56,41,[50,16],({frame:f,oval:o,rect:r})=>{
 for(const [x,y,k] of [[14,26,12],[36,27,9],[26,31,7],[47,32,6],[9,34,5]]){
 o(x,y,k,4,'#60323a');o(x,y-k+1,k-1,k,'#4d2333');o(x-1,y-k,k-3,k-1,'#c14a2f');
 r(x-4,y-2*k-3,8,7,'#743539');o(x,y-2*k-4,6,2,'#ffb868');o(x,y-2*k-4,4,1,'#4d2333');
 r(x-3,y-k-3,2,4,'#ffb571');r(x-k+1,y-k+2,k*2-3,2,'#ffbe65')
 }
}),
loom:PC.StreetKit.prop(67,52,[57,13],({frame:f,rect:r,line:l,poly:p,ink})=>{
 f(8,2,51,44,'#a83739');f(4,3,5,48,'#ba7753');f(58,3,5,48,'#925137');f(1,4,65,5,'#e9a561');
 for(let x=10;x<58;x+=2)r(x,9,1,12,'#ffdb91');
 for(let x=17;x<58;x+=16)for(let i=0;i<3;i++){
 const n=7-i*2;p([[x-n,31],[x,31-n],[x+n,31],[x,31+n]],['#ffb342','#22535a','#fce6a0'][i])}
 r(9,20,49,2,'#f1d583');r(9,40,49,2,'#e5ae63');f(2,44,63,4,'#8e463a')
}),
baskets:PC.StreetKit.prop(42,27,[35,15],({frame:f,rect:r,oval:o})=>{
 for(let i=0;i<3;i++){
 const x=[21,10,31][i],y=[9,20,19][i];
 f(x-9,y-4,18,11,'#ab653b');o(x,y-4,9,4,'#ffda7b');
 for(let k=0;k<13;k++)o(x+((k*17)%13)-6,y-3-((k*5)%7),2,2,k%2?'#f46a27':'#ffaf1a');
 r(x-8,y,16,2,'#ffc473')
 }
}),
nazar:{width:114,height:106,footprint:[14,7],draw(c){
 const r=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),w,h)};
 const line=(x,y,u,v,w)=>{
  const n=Math.max(Math.abs(u-x),Math.abs(v-y));
  for(let j=0;j<=n;j++){
   const a=x+(u-x)*j/n,b=y+(v-y)*j/n;
   r(a,b,w,w,'#432438');if(w>2)r(a,b,Math.floor(w*.4),w,'#985439')
  }
 };
 r(37,101,57,4,'#884831');r(28,102,52,2,'#a75736');
 line(51,94,56,73,10);line(57,74,52,50,8);line(53,52,65,27,6);
 line(66,28,59,8,4);line(63,34,82,22,4);line(83,22,91,6,2);
 line(54,59,28,42,6);line(30,42,15,14,4);line(25,34,37,12,3);
 line(33,41,8,34,3);line(8,34,4,23,2);line(56,71,76,49,6);
 line(76,50,101,39,4);line(101,39,109,20,2);line(83,47,79,33,3);
 line(53,99,37,103,3);line(55,98,77,102,4);
 for(const [x,y,h] of [[8,34,15],[20,39,19],[31,44,16],[42,51,18],[18,19,8],[33,20,14],[60,11,7],[70,31,9],[84,19,8],[84,47,18],[95,43,11],[103,36,25],[74,56,16],[49,55,24]]){
  r(x,y,1,h,'#59293a');
  for(const [d,col] of [[5,'#1d2053'],[4,'#2650ae'],[3,'#fcf1be'],[2,'#37bfd1'],[1,'#182447']]){
   r(x-d,y+h+2-d,2*d+1,2*d-3,col);
   r(x-d+2,y+h-d,Math.max(1,2*d-3),2*d+1,col)
  }
  r(x-2,y+h-3,2,1,'#fffbd1')
 }
}},
tea:{width:122,height:60,footprint:[106,26],draw(c){
 function r(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
 const wine='#862d40',cream='#ffdd86',ink='#492739',blue='#17425a';
 r(4,30,116,29,'#a14b34');
 for(let j=0;j<29;j++){
  const x=9-Math.floor(j*.25);
  r(x,28+j,122-2*x,1,j%26<3?ink:wine);
  if(j%22===3)r(x,28+j,122-2*x,1,cream);
  for(let k=0;k<5;k++){
   const w=9-Math.abs(14-j);
   if(w>0){r(21+k*20-w,28+j,w*2,1,cream);if(w>2)r(23+k*20-w,28+j,w*2-4,1,blue)}
  }
 }
 for(let x=4;x<120;x+=4)r(x,56,2,4,cream);
 for(const x of [12,84]){
  r(x,21,24,15,ink);r(x+1,20,21,13,'#b93832');r(x+3,20,18,3,'#f57e39');
  for(let i=0;i<4;i++)r(x+3+i*5,25,3,5,cream);
 }
 r(42,29,39,12,ink);r(38,23,46,10,ink);r(35,25,52,5,ink);
 r(37,24,48,5,'#be6132');r(41,22,40,5,'#fcbb60');
 for(const x of [44,72]){
  r(x-2,24,10,2,'#fff2b8');r(x,17,6,7,'#722137');r(x,16,6,2,'#ffe4a1');r(x+1,20,3,3,'#f26621')
 }
 r(54,10,13,15,ink);r(52,15,17,7,ink);r(56,9,9,14,'#bb5130');r(56,12,3,9,cream);
 r(53,10,15,2,'#f0a33e');r(58,6,5,4,ink);r(49,12,3,6,ink);r(47,11,5,2,ink);
 r(68,13,4,2,ink);r(70,14,2,7,ink)
}},
marker:{width:24,height:36,footprint:[6,4],draw(c){
function r(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
r(5,32,17,3,'#845448');r(9,0,5,34,'#543142');r(10,1,2,31,'#dd9861');r(0,4,23,11,'#492439');r(1,5,21,8,'#b3663c');r(4,8,14,2,'#ffebad');r(15,6,2,6,'#ffebad');r(18,8,2,2,'#ffebad');
}}});
const build=world.buildSprites;
const colors=[['#ffde77','#d74736','#802943'],['#ffedbf','#128c91','#274568'],['#ffbd49','#913854','#462647'],['#fff1cb','#4176a4','#c95546'],['#f6c051','#ee7138','#ac4438']];
world.flights=[[43,51,46,4],[210,24,38,3],[321,76,61,6],[545,47,70,5],[802,21,114,6],[916,99,35,3],[1030,43,76,6],[1190,81,38,4],[258,129,22,3],[702,78,19,4],[626,111,20,2],[1248,32,25,2],[444,0,93,0]];
world.buildSprites=function(atlas){
build(atlas);
for(let i=0;i<world.flights.length;i++){
const d=world.flights[i][2],h=Math.round(d*1.14),{canvas,ctx:c}=atlas.createOffscreen(d+4,h+Math.ceil(d*.3)+5);
const pal=colors[i%5];
for(let y=0;y<h;y++){
 const t=y/h,w=d*.5*(t<.43?Math.sqrt(1-((t-.43)/.43)**2):1-.84*Math.pow((t-.43)/.57,1.62));
 for(let x=-Math.floor(w);x<=w;x++){
 const u=x/(w||1),seg=Math.acos(u)/Math.PI*12,k=Math.floor(seg);
 let a=(k+i)%2;
 if(i%3===1&&Math.abs(t-.5)<.13)a=Math.abs(t-.5)*8+Math.abs(seg-k-.5)*2<1?0:2;
 if(i%3===2&&((t>.32&&t<.39)||(t>.62&&t<.68)))a=2;
 if(t<.065||t>.93)a=2;
 const xx=Math.ceil(d/2)+x+1,yy=y+2;
 c.fillStyle=pal[a];c.fillRect(xx,yy,1,1);
 c.fillStyle=Math.abs(x)>w-1?'#532b46aa':seg-k<.12?'#44244655':u>.66||t>.84?'#581b445e':u>.26||t>.72?'#51133533':u<-.5?'#fff3bb55':'#ffffff00';c.fillRect(xx,yy,1,1);
 }
}
const m=Math.ceil(d/2)+1,b=Math.ceil(.08*d),l=Math.ceil(d*.11);
c.fillStyle='#56303a';c.fillRect(m-b,h+2,1,l);c.fillRect(m+b,h+2,1,l);c.fillRect(m-b,h+2+l,2*b+1,l);
c.fillStyle='#e69949';c.fillRect(m-b+1,h+3+l,b,Math.ceil(l*.66));c.fillStyle='#3a2343';c.fillRect(m-b-1,h+l+2,b*2+3,1);
if(d>40){
 for(let j=-b+2;j<b;j+=4){
  c.fillStyle='#512d41';c.fillRect(m+j,h+l,3,2);c.fillStyle='#ffca7d';c.fillRect(m+j,h+l,1,1)
 }
 c.fillStyle='#ffc67a';c.fillRect(m-b+1,h+l+4,b*2-2,1);
}
atlas.worldSprites['silk'+i]=canvas;
}
};
})(window.PixelCity);
