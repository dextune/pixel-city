(function(PC){
'use strict';
function kite(c,t,x0,y0,dx,base,body,accent,r){
 const x=x0+Math.round(12*Math.sin(t*.77+x0)),y=y0+Math.round(7*Math.sin(t*1.16+y0));
 c.fillStyle='#fff3bc99';
 for(let i=0;i<base-y;i++)c.fillRect(x+Math.round((dx-x)*i/(base-y)+5*Math.sin(i/(base-y)*3.14)),y+i,1,1);
 for(let i=-r;i<=r;i++){
 const w=r-Math.abs(i);
 c.fillStyle='#713242';c.fillRect(x-w-1,y+i,2*w+3,1);
 c.fillStyle=i>0?body:accent;c.fillRect(x-w,y+i,w,1);
 c.fillStyle=i>0?accent:body;c.fillRect(x+1,y+i,w,1);
 }
 for(let i=0;i<r*2;i++){
 const k=x+Math.round(i*.61+Math.sin(t*4+i*.32)*i*.21);
 c.fillStyle=i%7===0?accent:body;c.fillRect(k,y+r+i,i%7===0?5:2,2);
 }
}
// The metro is masked by the eastern palace return.
function metro(c,t){
 const lead=1310-Math.round(t*61)%666;
 c.save();c.beginPath();c.rect(999,290,281,36);c.clip();
 for(let j=0;j<4;j++){
  const x=lead+j*68;
  c.fillStyle='#352436';c.fillRect(x,301,69,21);c.fillRect(x+4,321,59,3);
  c.fillStyle='#eedaae';c.fillRect(x+1,301,65,18);c.fillRect(x+4,299,59,2);
  c.fillStyle='#c04250';c.fillRect(x+1,313,65,4);c.fillRect(x+5,303,57,1);
  c.fillStyle='#25354a';
  for(let k=0;k<6;k++)c.fillRect(x+4+k*10,305,8,7);
  c.fillStyle='#8bc2c5';
  for(let k=0;k<6;k++)c.fillRect(x+5+k*10,306,6,3);
  c.fillStyle='#654757';c.fillRect(x+14,303,6,15);c.fillRect(x+46,303,6,15);
  c.fillStyle='#fff9aa';c.fillRect(x+1,310,2,3)
 }
 c.restore()
}
function flier(c,x,y,t){
 const dy=Math.round(2*Math.sin(t*3));
 c.fillStyle='#351e30';c.fillRect(x-4,y-10,3,11);c.fillRect(x+1,y-10,3,11);
 c.fillStyle='#ffbe30';c.fillRect(x-5,y-18,10,11);
 c.fillStyle='#632c31';c.fillRect(x-4,y-25,9,8);c.fillStyle='#ffb865';c.fillRect(x-4,y-21,7,5);
 c.fillStyle='#d02f3d';c.fillRect(x-5,y-26,11,5);c.fillRect(x-3,y-28,7,3);
 c.fillStyle='#56313d';c.fillRect(x-8,y-18+dy,4,6);c.fillRect(x+4,y-17,4,3);
 c.fillStyle='#f79c61';c.fillRect(x-10,y-19+dy,4,4);c.fillStyle='#56313d';c.fillRect(x-14,y-22+dy,3,7);
 c.fillStyle='#3c97a7';c.fillRect(x-15,y-20+dy,5,3)
}
// Index by distance along the bend to preserve travel speed near the bazaar.
const route=new Int16Array(2*1024),row=new Int16Array(2*1024),heading=new Uint8Array(2*1024);
const length=new Uint16Array(2);
for(let lane=0;lane<2;lane++){
 const dir=lane?1:-1;
 let d=0;
 for(let x=-52;x<=435;x++){
  const dy=.00462*x+dir*.052;
  const end=d+Math.hypot(1,dy);
  for(let j=Math.round(d);j<Math.round(end);j++){
   const i=1024*lane+j;
   route[i]=x;row[i]=Math.round(429+.00231*x*x+dir*(16+x*.052));
   heading[i]=Math.max(0,Math.min(26,Math.round(Math.atan(dy/.63)*72/Math.PI)))
  }
  d=end
 }
 length[lane]=Math.round(d)
}
function vehicles(c,t){
 const atlas=PC.SpriteAtlas.worldSprites.traffic;
 for(let lane=0;lane<2;lane++){
  const n=length[lane];
  for(let k=0;k<3;k++){
   const j=Math.round((t*(lane?64:72)+k*n/3+(lane?64:30)))%n;
   const i=lane*1024+(lane?n-1-j:j);
   if(row[i]>772)continue;
   c.drawImage(atlas,heading[i]*80,(k*2+lane)*80,80,80,route[i]-40,row[i]-52,80,80)
  }
 }
}
function puppets(c,t){
 for(let i=0;i<2;i++){
  const x=41+i*27+Math.round(4*Math.sin(2*t+i*2)),y=560+Math.round(5*Math.sin(4*t+i*3));
  c.fillStyle='#f8c788';c.fillRect(x,536,1,y-535);c.fillRect(x-9,537,1,y-527);c.fillRect(x+9,537,1,y-527);
  c.fillStyle=i?'#ff612b':'#ffb215';c.fillRect(x-5,y-5,11,5);c.fillRect(x-3,y-8,7,3);
  c.fillStyle='#ffcc86';c.fillRect(x-4,y,9,7);c.fillRect(x-8,y+7,17,3);
  c.fillStyle='#402135';c.fillRect(x-2,y+1,2,2);c.fillRect(x+2,y+1,2,2);c.fillRect(x-2,y+5,5,1);
  for(let j=0;j<12;j++){
   const n=3+(j>>1);
   c.fillStyle=j%5===1?'#ffcb5f':i?'#2dabb1':'#e93c50';
   c.fillRect(x-n,y+7+j,2*n+1,1)
  }
 }
}
function drummers(c,t,show){
 // Small folk troupe alongside the processional stair on the upper landing.
 for(let i=0;i<3;i++){
  const x=406+i*15,y=399+i;
  const beat=Math.round(3*Math.sin(t*(show?12:6)+i));
  c.fillStyle='#4e2232';c.fillRect(x-4,y-6,3,7);c.fillRect(x+1,y-6,3,7);
  c.fillStyle=i===1?'#e55f2d':'#175567';c.fillRect(x-5,y-14,10,11);
  c.fillStyle='#f7924d';c.fillRect(x-3,y-19,7,6);
  c.fillStyle='#7f2640';c.fillRect(x-4,y-22,9,6);
  c.fillStyle='#ffb929';c.fillRect(x-4,y-22,8,3);
  c.fillStyle='#532133';c.fillRect(x-6,y-9,13,7);
  c.fillStyle='#ee7e31';c.fillRect(x-5,y-8,11,5);
  c.fillStyle='#fff7b1';c.fillRect(x-5,y-8,3,5);c.fillRect(x+3,y-8,3,5);
  c.fillStyle='#472036';c.fillRect(x+4,y-14+beat,2,5);c.fillRect(x-5,y-14-beat,2,5)
 }
}
function fountain(c,t,show){
 for(let i=-3;i<=3;i++){
  const spread=14*i,y0=452,peak=show?42+30*Math.cos(t*2+i*.8):18+6*Math.sin(t*2+i);
  for(let j=0;j<20;j++){
   const u=((Math.floor(t*31)+j)%20)/20;
   const x=588+Math.round(u*spread),y=y0+Math.round(u*23-u*(1-u)*peak*4);
   c.fillStyle=j%3?'#b3fcff':'#fff5cd';c.fillRect(x,y,2,3)
  }
  c.fillStyle='#fbffd5';c.fillRect(585+spread,475+Math.round(Math.sin(i+t*3)*2),8,1);
  c.fillStyle='#7ce7e4';c.fillRect(582+spread,478,11,1)
 }
}
function ribbons(c,t,show){
 const tiers=PC.Worlds.jaipur.config.palaceBays;
 for(let j=0;j<tiers.length;j++){
  const row=tiers[j],n=row[4];
  for(let k=0;k<n;k++){
   const x=Math.round(row[0]+(k+.5)*(row[1]-row[0])/n);
   const y=356+Math.round((x-280)*.089)-Math.round((row[2]+row[3])/2)+(j===4?5:2);
   if(j===0&&(k===1||k===11||k===6))continue;
   if(show){
    const bright=Math.sin(3*t-k*.6+j*.4)>.1;
    c.fillStyle=bright?'#ffdd71':'#ffa346';
    c.fillRect(x-2,y-6,5,13);c.fillRect(x-10,y-4,4,10);c.fillRect(x+7,y-4,4,10)
   }else if(Math.sin(t*1.2+j*17+k*31)>.95){
    c.fillStyle='#ffc453';c.fillRect(x-1,y,3,4)
   }
  }
 }
}
// Ghoomar on the palace steps. The folds revolve while the dancers trade places.
function circleDance(c,t,show){
 const turn=t*1.03;
 for(let pass=0;pass<2;pass++)for(let j=0;j<4;j++){
  const a=turn+j*Math.PI/2,b=Math.sin(a);
  if((b>=0)!==(pass===1))continue;
  const x=495+Math.round(34*Math.cos(a)),y=400+Math.round(8*b+.09*(x-495));
  const v=t*(show?8:4.4)+j*2.55,dx=Math.round(3*Math.sin(v));
  const cloth=j===0?'#ca1936':j===1?'#047875':j===2?'#e35219':'#933977';
  const glint=j===0?'#ff5e3e':j===1?'#2fb5a3':j===2?'#ff9220':'#f86879';
  c.fillStyle='#7832357f';c.fillRect(x-8,y-1,18,3);
  c.fillStyle='#3b1c31';c.fillRect(x-4,y-4,3,5);c.fillRect(x+1,y-4,3,5);
  c.fillRect(x-4,y-21,9,13);
  c.fillStyle=cloth;c.fillRect(x-3,y-20,7,10);c.fillRect(x-5,y-21,10,6);
  c.fillStyle='#ffd059';c.fillRect(x-5,y-21,10,1);c.fillRect(x-4,y-11,9,2);
  if(Math.cos(v)>.0){
   c.fillStyle='#efaa61';c.fillRect(x-2+dx,y-19,5,5);c.fillStyle='#50213b';c.fillRect(x-1+dx,y-17,3,1)
  }
  for(let k=-1;k<2;k+=2){
   const lift=Math.round(3*Math.sin(v+k));
   c.fillStyle='#632537';c.fillRect(x+k*6-2,y-14+lift,5,3);
   c.fillStyle='#ffba69';c.fillRect(x+k*7-1,y-17+lift,2,4);
   c.fillStyle='#ffe879';c.fillRect(x+k*7-2,y-16+lift,4,1)
  }
  for(let h=0;h<8;h++){
   const w=3+Math.round(h*(show?1.5:1.1)+1.6*Math.sin(v)*h/7);
   c.fillStyle='#571b36';c.fillRect(x-w-1,y-10+h,w*2+3,1);
   c.fillStyle=h===6?'#fff291':h===7?'#ed7524':cloth;c.fillRect(x-w,y-10+h,w*2+1,1);
   if(h<6)for(let k=-2;k<3;k++)if(Math.cos(v+k*1.256)>0){
    c.fillStyle=h===4?'#ffeab3':glint;c.fillRect(x+Math.round(w*Math.sin(v+k*1.256)),y-10+h,2,1)
   }
  }
 }
}
PC.Worlds.jaipur.renderBehindEntities=function(c,t){
 const d=PC.DialogueSystem,spot=d.active&&d.landmark?d.landmark.id:'';
 metro(c,t);vehicles(c,t);circleDance(c,t,spot==='palace');drummers(c,t,spot==='palace');puppets(c,t);fountain(c,t,spot==='fountain');ribbons(c,t,spot==='palace');
 flier(c,80,205,t);kite(c,t,43,78,70,187,'#f83659','#ffe08a',11);
 flier(c,252,250,t+2);kite(c,t,287,45,242,231,'#185688','#ffca30',12);
 kite(c,t,1144,89,1148,236,'#ed334a','#ffd730',13);
 if(spot==='kites')kite(c,t,753+Math.round(42*Math.sin(t)),344,716,623,'#159797','#ffe08a',15);
 // A distant flier on the lake pavilion roof.
 c.fillStyle='#622741';c.fillRect(1150,231,4,10);c.fillStyle='#ffad23';c.fillRect(1149,233,6,5);
 c.fillStyle='#56273c';c.fillRect(1150,228,4,4);c.fillRect(1147,234,4,2);
 c.fillStyle='#3c3449';
 for(let i=0;i<16;i++){
  const x=Math.round((i*131+32*t)%1300),y=Math.round(36+20*Math.sin(i*9+t*.6)),dy=Math.round(Math.cos(i+t*6)*2);
  if(x>437&&x<770)continue;
  c.fillRect(x,y,3,2);c.fillRect(x-3,y+dy,3,1);c.fillRect(x+3,y+dy,3,1)
 }
 for(let i=0;i<30;i++){
  if(Math.sin(4*t+i*2)<.4)continue;
  c.fillStyle='#fff4af';c.fillRect(1010+(i*83)%260,270+(i*21)%25,3+i%9,1);
 }
 for(let i=0;i<3;i++){
  // The roofline flag turns in the breeze.
  const x=98+i*62,y=i===0?97:i===1?79:95;
  for(let j=0;j<19;j++){
   c.fillStyle=j<7?'#fa6e1a':'#b62e28';
   c.fillRect(x+j,y+Math.round(Math.sin(t*4-j/3)*2),1,10-(j>>1))
  }
 }
};
PC.Worlds.jaipur.renderAboveEntities=function(c,t){
 const d=PC.DialogueSystem,boil=d.active&&d.landmark&&d.landmark.id==='chai';
 for(let j=0;j<(boil?16:5);j++){
  const h=(Math.floor(t*18)+j*4)%37;
  c.globalAlpha=.8-h*.02;
  c.fillStyle='#fffcea';c.fillRect(1163+Math.round(4*Math.sin(t*4+h*.34)),658-h,boil?6:3,4);
 }
 c.globalAlpha=1;
};
})(window.PixelCity);
