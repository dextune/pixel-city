(function(PC){
'use strict';
const world=PC.Worlds.goreme,keys=world.flights.map((_,i)=>'silk'+i);
const {sin,cos,abs,round,floor,min,max,PI}=Math;
const ink='#38293a';
// Wheels, windows and passengers share one immutable pixel grid.
const build=world.buildSprites;
world.buildSprites=function(atlas){
 build(atlas);
 const {canvas,ctx:c}=atlas.createOffscreen(60*5,36);
 const colors=['#f8e4ba','#e1973c','#f7e7b9','#bd4933','#288990'];
 for(let k=0;k<5;k++){
  const body=colors[k];
  c.save();c.translate(30+60*k,27);
  if(k===3){
   c.fillStyle=ink;c.fillRect(-16,-10,34,12);c.fillRect(-10,-17,18,9);
   c.fillStyle='#bd4933';c.fillRect(-15,-9,31,9);c.fillRect(-9,-16,16,8);
   c.fillStyle='#fed877';c.fillRect(-14,-10,10,4);c.fillRect(13,-8,3,3);
   c.fillStyle='#265354';c.fillRect(-8,-15,6,6);c.fillRect(0,-15,6,6);
   for(let k=-1;k<=1;k+=2){c.fillStyle=ink;c.fillRect(-4+k*10,-4,8,8);c.fillStyle='#edcc98';c.fillRect(-2+k*10,-2,4,4)}
  }else{
   c.fillStyle='#322835';c.fillRect(-22,-4,46,9);
   c.fillRect(-22,-21,40,22);c.fillRect(17,-15,5,16);c.fillRect(21,-10,5,10);
   c.fillStyle=body;c.fillRect(-21,-20,38,19);c.fillRect(17,-10,7,8);
   c.fillStyle='#fff1cc';c.fillRect(-20,-20,36,4);c.fillRect(19,-6,5,2);
   c.fillStyle='#285168';c.fillRect(-20,-16,29,8);c.fillRect(12,-16,5,8);c.fillRect(17,-14,3,5);
   c.fillStyle='#efb560';c.fillRect(-21,-7,37,2);
   for(let i=0;i<3;i++){
    c.fillStyle=ink;c.fillRect(-16+i*9,-13,4,5);c.fillStyle=body;c.fillRect(-12+i*9,-16,2,8)
   }
   for(let i=-1;i<=1;i+=2){
    const a=14*i;c.fillStyle=ink;c.fillRect(a-4,-5,9,9);
    c.fillStyle='#c69375';c.fillRect(a-2,-3,5,5);c.fillStyle=ink;c.fillRect(a-1,-2,2,2)
   }
  }
  c.restore()
 }
 atlas.worldSprites.transfers=canvas
};
function transfer(c,x,dir,index){
 const y=world.roadY(x)+dir*7;
 const angle=Math.atan2(world.roadY(x+16)-world.roadY(x-16),32);
 c.save();c.translate(x,y);c.rotate(angle);c.scale(dir,1);
 c.drawImage(PC.SpriteAtlas.worldSprites.transfers,60*index,0,60,36,-30,-27,60,36);
 c.restore()
}
function burner(c,x,y,strong){
 c.fillStyle='#e94a12';c.fillRect(x-3,y,7,9);
 c.fillStyle='#fff49a';c.fillRect(x-1,y-2,3,10);
 if(strong){
  for(let h=0;h<15;h++){
   c.fillStyle='#ffb53246';c.fillRect(x-7-h,y-h,15+2*h,1)
  }
 }
}
function birds(c,t,x,y,n){
 for(let i=0;i<n;i++){
  const u=x+round(13*i+6*sin(i*4+t*2)),v=y+round(14*sin(t+i*4)+3*abs(i-n/2));
  const a=round(3*sin(t*6+2*i));
  c.fillStyle='#3c2c43';c.fillRect(u,v,4,2);c.fillRect(u-2,v+a,3,1);c.fillRect(u+3,v+a,3,1);
  c.fillStyle='#fff2c6';c.fillRect(u+1,v,2,1)
 }
}
function pony(c,t,x,y,dir,coat,mane,feed){
 const nod=round(2*sin(t*2)+feed*(6+6*sin(t*2.4)));
 const light=dir>0?'#ffac60':'#fff5d7',shade=dir>0?'#803733':'#cd8b5a';
 c.save();c.translate(x,y);c.scale(dir,1);
 c.fillStyle='#63383b78';c.fillRect(-18,-1,35,3);
 for(let i=-1;i<2;i+=2){
  for(let j=0;j<2;j++){
   const u=i*10-3+6*j,d=round(i*(j===0?1:-2));
   c.fillStyle=ink;c.fillRect(u,-12,3,7);c.fillRect(u+d,-7,3,7);
   c.fillStyle=j?shade:coat;c.fillRect(u+1,-11,2,6);c.fillRect(u+d,-6,2,4);
   c.fillStyle=light;c.fillRect(u+d,-4,2,2);
   c.fillStyle=ink;c.fillRect(u+d,-2,4,2)
  }
 }
 for(let i=-17;i<=16;i++){
  const h=round(7*Math.sqrt(1-(i/17)**4)),b=round(-17+1.4*cos(i*.23));
  c.fillStyle=ink;c.fillRect(i,b-h-1,1,2*h+2);
  c.fillStyle=shade;c.fillRect(i,b-h,1,2*h);
  c.fillStyle=coat;c.fillRect(i,b-h,1,round(h*1.6));
  if(i<-8)c.fillStyle=light;
  c.fillRect(i,b-h,1,1)
 }
 c.fillStyle=mane;
 for(let j=0;j<16;j++)c.fillRect(-18-round(j*.25+sin(t*3-j*.1)*j*.27),-21+j,4,1);
 for(let i=0;i<15;i++){
  const px=8+round(i*(.58+.028*nod)),py=-18-i+round(nod*i/15),w=round(6-i*.19);
  c.fillStyle=mane;c.fillRect(px-w-2,py,2*w+3,2);
  c.fillStyle=coat;c.fillRect(px-w+1,py,w*2-1,2);
  c.fillStyle=light;c.fillRect(px+w-1,py,1,2);
 }
 c.translate(round(nod*.36),nod);
 c.fillStyle=ink;c.fillRect(13,-38,2,7);c.fillRect(17,-38,2,7);c.fillRect(13,-34,10,8);c.fillRect(18,-31,7,8);c.fillRect(21,-28,7,6);
 c.fillStyle=coat;c.fillRect(14,-33,8,7);c.fillRect(18,-30,6,6);c.fillRect(21,-27,6,4);
 c.fillStyle=light;c.fillRect(18,-33,3,2);c.fillRect(21,-31,2,5);c.fillRect(24,-26,3,3);
 c.fillStyle=ink;c.fillRect(18,-31,2,2);c.fillRect(26,-25,1,1);
 c.fillStyle='#b32727';c.fillRect(22,-28,1,6);c.fillRect(14,-29,2,5);
 c.translate(-round(nod*.36),-nod);
 c.fillStyle='#702538';c.fillRect(-9,-24,17,10);
 c.fillStyle='#eaa33f';c.fillRect(-9,-17,17,2);c.fillRect(-2,-22,4,4);
 c.fillStyle=ink;c.fillRect(-7,-25,13,3);c.fillRect(-8,-27,3,3);c.fillRect(4,-27,3,3);
 c.restore()
}
function smoke(c,x,y,t,n){
 for(let j=0;j<n;j++){
  const h=(t*12+j*3)%(n*3);
  c.globalAlpha=(1-h/(n*3))*.7;c.fillStyle='#fff7d8';
  c.fillRect(x+round(sin(h*.27+t*3)*(2+h*.12)),y-round(h),2+(j%3),3)
 }
 c.globalAlpha=1
}
let lastTime=0,previous='',trigger=-100,flight=-2;
world.renderBehindEntities=function(c,t,cfg,mu,atlas){
 const id=PC.DialogueSystem.active?PC.DialogueSystem.landmark.id:'';
 if(t<lastTime){flight=-2;trigger=-100;previous=''}
 if(id!==previous){previous=id;trigger=t;if(id==='burn')flight=t-3}
 lastTime=t;
 // Pennant at the fortress and a striped windsock by the inflation fan.
 for(let j=0;j<26;j++){
  const a=round(2*sin(5*t-j*.25));
  c.fillStyle='#cf2937';c.fillRect(143+j,96+a,1,15);
  c.fillStyle='#fff5cf';
  if(j>=5&&j<=12)c.fillRect(143+j,103+a-round(Math.sqrt(max(0,16-(j-9)**2))),1,round(2*Math.sqrt(max(0,16-(j-9)**2)))+1);
  if(j>=8&&j<=13){c.fillStyle='#cf2937';c.fillRect(143+j,101+a,1,5)}
  if(j===15){c.fillStyle='#fff5cf';c.fillRect(158,102+a,2,2)}
  c.fillStyle=floor(j/5)%2?'#fff3bd':'#e54623';
  c.fillRect(530+j,334+a+round(j*(.14+.12*sin(t))),1,10-floor(j/4))
 }
 birds(c,t,round((t*37)%1550)-176,196,11);
 for(let i=0;i<keys.length-1;i++){
  const b=world.flights[i],x=round(b[0]+b[3]*3*sin(t*.15+i*.6)),y=round(b[1]+b[3]*cos(i+t*.44)+4*sin(t*.25+i));
  c.drawImage(atlas.worldSprites[keys[i]],x-Math.ceil(b[2]/2)-1,y);
  if(b[2]>45&&sin(t*1.6+i*3)>.75)burner(c,x,y+round(b[2]*1.14),false)
 }
 const a=(t-flight)%39;
 const rise=min(1,max(0,(a-5)/26)),lift=rise*rise*(3-2*rise);
 const x=444+round(lift*19+sin(t)*lift*4),y=242-round(lift*392);
 c.globalAlpha=a<2?a*.5:1;
 if(lift<.75){
  c.globalAlpha=.33*(1-lift);c.fillStyle=ink;
  for(let j=-8;j<=8;j++){const w=round(32*Math.sqrt(1-j*j/64));c.fillRect(x-w,367+j,2*w,1)}
  c.globalAlpha=a<2?a*.5:1
 }
 c.drawImage(atlas.worldSprites.silk12,x-48,y);
 if((a>2&&a<6)||sin(t*2.4)>.62)burner(c,x,y+106,true);
 c.globalAlpha=1;
 for(let i=0;i<2;i++)transfer(c,1340-round((t*72+i*710)%1420),-1,i);
 for(let i=0;i<3;i++)transfer(c,round((t*56+i*468)%1404)-60,1,2+i);
 pony(c,t,1141,443,1,'#bc6538','#592c34',id==='horses'?1:0);
 pony(c,t+1,1216,439,-1,'#ffe4b2','#aa704e',id==='horses'?1:0);
 smoke(c,1063,385,t,13);
 c.fillStyle=sin(t*8)>.15?'#ff7c24':'#ffd350';c.fillRect(1060,441,11,7);
 c.fillStyle='#fff1a6';c.fillRect(1063,439+round(2*sin(t*14)),4,8);
 // The press lever rotates in perspective as juice drains from the spout.
 const arm=round(19*cos(t*1.55+(id==='press'?5*(t-trigger):0)));
 c.fillStyle=ink;c.fillRect(792-abs(arm),573,2*abs(arm)+2,3);
 c.fillStyle='#f6ae52';c.fillRect(792-abs(arm),573,2*abs(arm)+2,1);
 c.fillStyle=ink;c.fillRect(790+arm,570,5,7);
 c.fillStyle='#da8555';c.fillRect(791+arm,570,2,6);
 c.fillStyle=ink;c.fillRect(810,624,12,3);c.fillRect(815,635,12,7);
 c.fillStyle='#efae6a';c.fillRect(816,636,10,4);
 c.fillStyle='#912842';c.fillRect(820,626,2,id==='press'?10:3);c.fillRect(820,627+floor(t*12)%8,2,2);
 // A clay flask turns on the potter's wheel.
 const height=id==='clay'?12+round(5*sin((t-trigger)*2)):9;
 c.fillStyle=ink;c.fillRect(980,468,5,9);c.fillRect(975,466,15,3);
 for(let j=0;j<height;j++){
  const w=round(3+3*sin(j/height*PI*1.23));
  c.fillStyle='#823635';c.fillRect(982-w,465-j,2*w+1,1);
  c.fillStyle='#f28339';c.fillRect(983-w,465-j,w,1)
 }
 c.fillStyle='#ffdb96';c.fillRect(981+round(2*sin(t*6)),460,2,4);
 if(id==='doves')birds(c,t,522+round(91*sin(t-trigger)),485-round(87*min(1,t-trigger)),14);
};
world.renderAboveEntities=function(c,t){
 const id=previous;
 smoke(c,153,473,t,id==='tea'?13:6);
 if(id==='tea'){
  c.fillStyle='#ffb13b';c.fillRect(138,484,3,7);c.fillStyle='#83352a';c.fillRect(136,490,6,2);
  smoke(c,139,483,t+2,5)
 }
 for(let j=0;j<13;j++){
  const u=(j/13+t*1.35)%1,x=595+round(19*(j%2?1:-1)*u),y=498+round(21*u-(id==='spring'?98:31)*u*(1-u));
  c.fillStyle=j%2?'#fff8db':'#72e2db';c.fillRect(x,y,2,2)
 }
 if(id==='spring'){
  for(let i=0;i<4;i++){
   const w=14+round(13*((t+i*.25)%1));c.fillStyle='#affff5';c.fillRect(595-w,517+i,5,1);c.fillRect(590+w,517+i,5,1)
  }
 }
 if(id==='glass'){
  for(let i=0;i<7;i++){
   const x=1164+(i*47)%91,y=506+(i*21)%40;
   if(sin(4*t+i)>0){c.fillStyle='#ffffd9';c.fillRect(x-3,y,7,1);c.fillRect(x,y-3,1,7)}
  }
 }
 if(id==='rug'){
  c.fillStyle='#ffb535';c.fillRect(400+round(19*sin(5*t)),592,10,4)
 }
};
})(window.PixelCity);
