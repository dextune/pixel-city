(function(PC){
'use strict';
const ink='#241a29',round=Math.round,world=PC.Worlds.venice;
const {left,right,rio}=world.survey;
// Build the hull along its waterline. The crew use vertical coordinates at
// the seats, with the same scale in both axes as the hull. No skewed sprites.
function gondola(c,x,y,s,dir,t,sign){
 const ux=.89442719,uy=sign*.4472136;
 c.save();c.translate(x,y);c.scale(dir*s,s);
 // Seat and rail positions share the same longitudinal distance.
 for(let j=-74;j<=74;j++){
  const a=round(j*ux),b=round(j*uy);
  const curl=round((j/74)**4*17);
  c.fillStyle='#164454';c.fillRect(a,b,2,5-Math.abs(j/24));
  c.fillStyle='#85c6c3';c.fillRect(a,b+5,2,1);
  c.fillStyle=ink;c.fillRect(a,b-13-curl,2,11);
  c.fillStyle='#ad5539';c.fillRect(a,b-11-curl,2,5)
 }
 for(let i=-1;i<=1;i+=2){
  const a=i*14,b=round(i*16*uy);
  c.fillStyle=ink;c.fillRect(a-7,b-19,15,13);c.fillRect(a-5,b-29,11,11);
  c.fillStyle='#f3a167';c.fillRect(a-3,b-26,7,7);
  c.fillStyle=i>0?'#f47847':'#60a6b1';c.fillRect(a-5,b-18,11,10);
  c.fillStyle='#ffce8a';c.fillRect(a-1,b-17,3,3);
 }
 const gy=round(-44*uy)-7,lean=round(3*Math.sin(t*3));
 c.fillStyle=ink;c.fillRect(-45,gy-22,5,22);c.fillRect(-37,gy-22,5,22);
 c.fillRect(-47+lean,gy-40,16,21);c.fillRect(-44+lean,gy-52,12,13);
 c.fillStyle='#ffcca0';c.fillRect(-40+lean,gy-51,8,10);c.fillRect(-32+lean,gy-37,8,5);
 c.fillStyle='#fff6df';
 for(let i=0;i<5;i++)c.fillRect(-46+lean,gy-39+i*4,14,2);
 c.fillStyle='#f6a441';c.fillRect(-49+lean,gy-53,21,3);c.fillRect(-45+lean,gy-58,13,5);
 for(let j=-74;j<=74;j++){
  const a=round(j*ux),b=round(j*uy)-round((j/74)**4*17);
  c.fillStyle=ink;c.fillRect(a,b-8,2,10);
  c.fillStyle='#efb557';c.fillRect(a,b-7,2,2)
 }
 const bow=round(74*uy);
 c.fillStyle='#fff6cd';c.fillRect(65,bow-36,3,16);
 for(let i=0;i<5;i++)c.fillRect(68,bow-34+i*3,4,1);
 const sweep=round(28*Math.sin(t*3)),end=round(-30*uy)+16;
 for(let j=0;j<=64;j++){
  const a=-25+lean+round((sweep-lean)*j/64),b=gy-36+round((end-gy+36)*j/64);
  c.fillStyle='#633637';c.fillRect(a,b,j>55?5:3,2);
  c.fillStyle='#ffac64';c.fillRect(a,b,1,1)
 }
 c.fillStyle='#fffac5';c.fillRect(-31+sweep,end+1,16,2);
 c.restore()
}
function crossing(c,t,atlas){
 // A fixed spatial lead keeps two gondolas apart even when both pass under Rialto.
 for(let i=0;i<3;i++){
  const north=i===2, phase=(t*(north?19.125:26)+i*306+62)%612;
  const y=round(north?790-phase:178+phase);
  const f=north?.61:.31;
  const x=round(left[y]+f*(right[y]-left[y]));
  const s=Math.min(.78,.27+.00111*(y-178));
  if(y<203)c.globalAlpha=Math.max(0,(y-178)/25);
  const dir=(north?-1:1)*(y<357?-1:1);
  for(let j=0;j<17;j++){
   const d=(j*27+round(t*30))%58;
   c.fillStyle=j%2?'#a5d8be':'#fff5be';
   c.fillRect(x-round(dir*s*(36+d*.78))+j%9,y+(north?1:-1)*round((d+7)*.38)+j%5,2+j%6,1)
  }
  gondola(c,x,y+round(1.4*Math.sin(t*2+i)),s,dir,t+i,north?-1:1);c.globalAlpha=1
 }
 c.drawImage(atlas.worldSprites.rialto,310,184);
}
function bus(c,t,atlas){
 // Slow arrival from the near bank, timed stop, then departure past the bottom edge.
 const u=t%32;
 let d=1;
 if(u<14)d=.5+.5*Math.cos(u*Math.PI/14);
 else if(u<22)d=0;
 else d=.5-.5*Math.cos((u-22)*Math.PI/10);
 const x=round(849-54*d),y=round(653+163*d+Math.sin(t*1.8));
 const berth=u>14&&u<22;
 for(let i=0;i<68;i++){
  const a=(i*27+round(t*30))%60;
  c.fillStyle=i%3===0?'#fff0b5a8':'#b3dac28f';
  c.fillRect(x-72+i*2+round(Math.sin(t*2+i)*4),y+7+i%17,1+i%8,1);
  if(!berth)c.fillRect(x-72-a,y-4+i%8,3+i%11,1);
 }
 c.drawImage(atlas.worldSprites.vaporetto,x-75,y-56);
 if(berth){
  c.fillStyle='#282b34';c.fillRect(x+51,y-26,12,18);
  c.fillStyle='#ffe485';c.fillRect(x+52,y-27,10,2);
  for(let j=0;j<32;j++){
   c.fillStyle=j%5?'#dc9653':'#77493c';c.fillRect(x+51+j,y-10-round(j*.48),1,9)
  }
  for(let i=0;i<3;i++){
   const dx=((i*17+round(t*11))%46)-4,px=x+51+dx,py=y-11-round(dx*.48);
   c.fillStyle=ink;c.fillRect(px-2,py-10,6,12);c.fillRect(px-3,py-16,8,7);
   c.fillStyle='#f2bc77';c.fillRect(px-2,py-14,6,4);
   c.fillStyle=i%2?'#eb6045':'#e4dbac';c.fillRect(px-2,py-9,6,6);
  }
 }
}
function produceBoat(c,t,atlas){
 const phase=(t*23+19)%890,dir=phase<445?1:-1;
 const x=round((dir===1?phase:890-phase)-56),y=rio(x)+1;
 c.save();c.translate(x,y);c.scale(dir,1);
 // Timbers follow the canal, the cargo and the pilot stay upright.
 for(let j=-44;j<=44;j++){
  const h=round(-.288*dir*j),rise=Math.max(0,Math.abs(j)-36);
  c.fillStyle='#143f4d';c.fillRect(j,h,1,4);
  c.fillStyle=ink;c.fillRect(j,h-14-rise,1,15);
  c.fillStyle='#8a4a37';c.fillRect(j,h-13-rise,1,13);
 }
 for(let j=0;j<4;j++){
  const a=-21+j*15,b=round(-.288*dir*(a+7));
  c.fillStyle='#512935';c.fillRect(a,b-21,14,14);
  c.fillStyle=j%2?'#b7c24c':'#ffa04a';c.fillRect(a+1,b-20,12,10);
  c.fillStyle='#ffdf72';c.fillRect(a+2,b-18,10,1)
 }
 const foot=round(8.64*dir);
 c.fillStyle=ink;c.fillRect(-36,foot-32,10,24);
 c.fillStyle='#fcbe80';c.fillRect(-33,foot-30,7,7);c.fillStyle='#d04d3b';c.fillRect(-36,foot-21,10,10);
 c.fillStyle='#fffacf';c.fillRect(-41,foot-33,19,3);
 for(let j=-44;j<=44;j++){
  const h=round(-.288*dir*j)-Math.max(0,Math.abs(j)-36);
  c.fillStyle='#68373a';c.fillRect(j,h-9,1,10);
  c.fillStyle='#f8da84';c.fillRect(j,h-9,1,2)
 }
 for(let j=0;j<16;j++){
  const u=-44-(j*7+round(t*29))%42;
  c.fillStyle='#fffacf';c.fillRect(u,round(-.288*dir*u)-1+j%5,j%6+1,1)
 }
 c.restore();
 c.drawImage(atlas.worldSprites.smallBridges,82,407)
}
let chimes=-20,ferryTime=0,mask=-10,prev=null,previousTime=0,requested=false;
world.renderBehindEntities=function(c,t,cfg,mu,atlas){
 const name=PC.DialogueSystem.active&&PC.DialogueSystem.landmark?PC.DialogueSystem.landmark.id:null;
 if(previousTime>t){chimes=-20;ferryTime=0;mask=-10;prev=null;requested=false;previousTime=0}
 const phase=ferryTime%32,dt=t-previousTime;
 if(requested&&phase>=14&&phase<=22)requested=false;
 ferryTime+=dt*(requested?2.3:1);
 previousTime=t;
 if(name!==prev){
  if(name==='rialto0')chimes=t;
  if(name==='rialto10')mask=t;
  if(name==='rialto14')requested=true;
  prev=name
 }
 const since=t-chimes;
 for(let i=0;i<7;i++){
  const x=round((t*17+i*97)%1330)-12,y=42+round(14*Math.sin(i*33+t*.82))+i%3*14;
  const flap=Math.sin(t*4+i)*3;
  for(let j=-6;j<=6;j++){
   const v=Math.abs(j);
   c.fillStyle=v>4?'#3c4555':'#fffade';
   c.fillRect(x+j,y+round(v*flap/6-Math.sin(v*.55)*2),1,2);
  }
 }
 for(let i=0;i<18;i++){
  const x=105+i*7+round(Math.cos(i)*13),y=375+i*17%49;
  const flight=since<9?Math.min(1,Math.sin(since*.349)*1.7):0;
  const px=x+round(flight*(80+i*25)),py=y-round(flight*(211+(i*27)%133));
  const flap=round(flight*4*Math.sin(t*12+i));
  c.fillStyle='#583b50';c.fillRect(px,py,6,3);c.fillRect(px+4,py-2,3,3);
  c.fillStyle='#fff8d5';c.fillRect(px-2,py+flap,4,2);c.fillRect(px+3,py-flap,3,2)
 }
 const bell=round(4*Math.sin(t*(since<9?10:1.6)));
 c.fillStyle='#f7b04a';c.fillRect(270+bell,83,12,9);c.fillRect(267+bell,91,18,3);
 if(t-mask<9){
  for(let j=0;j<3;j++){
   const a=878+j*16;c.fillStyle=Math.sin(j+t*5)>0?'#eb4530':'#ffc443';
   c.fillRect(a-5,348,11,10);c.fillStyle=ink;c.fillRect(a-4,351,3,3);c.fillRect(a+2,351,3,3);
  }
 }
 for(let i=0;i<520;i++){
  const y=196+i*73%521;
  const x=left[y]+16+(i*271%(right[y]-left[y]-42));
  if(x>910&&y>531&&y<644)continue;
  if(Math.sin(i*3+t*3)>.65){
   c.fillStyle=i%3?'#fff4bd':'#93cfad';
   c.fillRect(x+round(4*Math.sin(i+t)),y,3+i%9,1)
  }
 }
 produceBoat(c,t,atlas);
 crossing(c,t,atlas);
 bus(c,ferryTime,atlas);
 const sheet=atlas.worldSprites.arts;
 c.drawImage(sheet,0,(Math.floor(t*7)%8)*80,104,80,4,589,104,80);
 c.drawImage(sheet,104,(Math.floor(t*(t-mask<9?9:4))%8)*80,80,80,870,341,80,80);
 c.drawImage(sheet,184,(Math.floor(t*8)%8)*80,68,80,1181,582,68,80);
 c.drawImage(sheet,252,(Math.floor(t*5)%8)*80,68,80,988,340,68,80);
};
})(window.PixelCity);
