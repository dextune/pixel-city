/* Hanabi timing is shared by the skyline, the water and the spectators. */
(function(PC){
 'use strict';
 const W=PC.Worlds.tokyo,{round:R,cos,sin,floor:F}=Math;
 const gold='#ffb142',coral='#ff5266',aqua='#6af7ff',white='#fff6cf',pink='#ff76c9',lilac='#a986ff',ink='#1d142e';
 const shells=[
  [525,91,85,4.18,coral,gold],[670,66,48,4.41,aqua,white],[959,82,71,4.32,gold,pink],
  [224,72,39,2.5,pink,lilac],[959,68,46,2.8,aqua,lilac],[596,100,62,6.66,lilac,coral],
  [412,66,54,8,gold,white],[756,96,62,8.27,coral,pink],[1140,50,41,8.18,pink,aqua],
  [570,91,89,11.4,aqua,gold],[973,106,71,11.9,pink,white],[304,74,43,12.25,gold,coral],
  [463,74,62,14.82,pink,gold],[656,84,75,15.1,gold,aqua],[1177,64,61,15.5,lilac,aqua],
  [220,65,51,17.95,coral,white],[599,110,93,18.2,coral,gold],[966,88,80,18.48,white,lilac],
  [730,80,51,.23,aqua,pink],[376,71,59,.3,gold,pink],[1165,65,42,.44,coral,gold]
 ];
 const tau=Math.PI*2;
 const sparks=[];
 for(let i=0;i<186;i++){
  const angle=i*2.3999632,d=i<75?1:i<125?.81:i<155?.48:.97*PC.MathUtils.hash2D(i,22);
  sparks.push([cos(angle)*d,sin(angle)*d,PC.MathUtils.hash2D(i,4)]);
 }
 let intensity=0,reflection=gold;
 function sky(c,t,A){
  intensity=0;
  // Fan, chrysanthemum and trailing willow shells have different flight paths.
  for(let i=0;i<shells.length;i++){
   const sh=shells[i],x=sh[0],y=sh[1],rad=sh[2],a=(t-sh[3]+20)%20;
   if(a>18.9){
    const b=20-a;
    for(let j=0;j<23;j++){
     c.globalAlpha=1-j/23;c.fillStyle=j%2?gold:white;
     c.fillRect(x+R(sin(10*b+j)*j*.12),y+R((b*b)*163+j*(b+.3)*2),2,3);
    }
    c.globalAlpha=1;continue;
   }
   if(a>2.64)continue;
   const k=1-Math.exp(-2.6*a),fade=Math.min(1,(2.64-a)*.9);
   const flash=Math.max(0,1-1.55*a);
   if(flash>intensity){intensity=flash;reflection=sh[4]}
   c.globalAlpha=fade*.38;c.drawImage(A.halo,x-96,y-96);
   const thin=i%3===2;
   for(let n=0;n<186;n++){
    const s=sparks[n],jitter=s[2],life=fade*(.7+.3*jitter);
    if(a>1.06+jitter*1.55)continue;
    const length=n>=155?.56:1-.22*jitter;
    const vx=s[0]*rad*length,vy=s[1]*rad*length;
    const glow=n<116?sh[4]:sh[5];
    const tail=thin?18:12;
    for(let j=0;j<tail;j++){
     const f=j/tail, flight=a*(1-f*.48),q=k*(1-f*(.76-jitter*.31)*(1-Math.min(1,a*.48)));
     const gx=R(x+vx*q+a*a*2),gy=R(y+vy*q+flight*flight*(thin?16:11));
     c.globalAlpha=life*(1-f)*(j===0?1:.75);
     c.fillStyle=j===0&&sin(n+a*16)>.05?white:j<tail/2?glow:sh[5];
     c.fillRect(gx,gy,j<2?2:1,j<2?2:1);
     if(!j&&n%5===0){
      c.globalAlpha=life*.27;c.fillRect(gx-2,gy-2,6,6);
      c.globalAlpha=life;c.fillRect(gx-1,gy,4,1);c.fillRect(gx,gy-1,1,4);
     }
    }
   }
   c.globalAlpha=1;
  }
  // Only sky pixels receive the burst. The profile includes both deck rims.
  c.drawImage(A.silhouette,0,0,1280,254,0,0,1280,254);
  c.drawImage(A.temple,0,0,705,255,0,0,705,255);
 }
 const taxis=['cab0','cab1','cab2'];
 function river(c,t,A,C){
  for(let i=0;i<1240;i++){
   const x=791+i*193%490,y=387+i*53%176;
   if(y>=C.shore(x)-34)continue;
   c.globalAlpha=.19+.15*sin(t*4+i)+.45*intensity;
   c.fillStyle=intensity>.17&&i%2?reflection:i%5===0?white:i%4===1?gold:i%4===3?aqua:'#04072c';
   c.fillRect(x+R(sin(t*2+i)*6),y,3+i%13,1);
  }
  c.globalAlpha=1;
  // The dinner boat swings gently on its mooring below the last two spans.
  const boat=983+R(63*sin(t*tau/20)),y=366+R(2*sin(t*tau/4));
  for(let j=0;j<110;j++){
   const x=boat+9+(j*61)%136,b=y+47+j%34;
   if(b>C.shore(x)-14)continue;
   c.globalAlpha=.55*(1-(j%34)/34);
   c.fillStyle=j%3?gold:coral;
   c.fillRect(x+R(sin(j+t*4)*7),b,3+j%8,2);
  }
  c.globalAlpha=1;
  c.drawImage(A.boat,boat,y);
  const train=R(1280-(t+7)%10*158);
  if(train>405){
    const start=Math.max(0,700-train);
    if(start<299)c.drawImage(A.train,start,0,299-start,22,train+start,260,299-start,22);
  }
  c.drawImage(A.rail,700,255,580,32,700,255,580,32);
  for(let i=0;i<6;i++){
    const dx=(t*83+276*i+140)%1660;
    const x=R(i%2?1330-dx:560+dx);
    if(x>1280||x<545)continue;
    const y=C.road(x+11)-34+(i%2?28:60);
    c.drawImage(A[taxis[i%3]],x,y);
    if(i%2===0){c.fillStyle=white;c.fillRect(x+52,y+15,4,2);c.fillStyle=coral;c.fillRect(x+2,y+24,4,2)}
  }
 }
 function steam(c,x,y,t,n){
   for(let j=0;j<10;j++){
    const u=(t*.62+j*.1)%1;
    c.globalAlpha=.48*(1-u);c.fillStyle=white;
    c.fillRect(x+R(sin(u*6+t)*5*u),y-R(u*n),3+R(6*u),3);
   }
   c.globalAlpha=1;
 }
 function nearby(x,y){
   const p=PC.EntityPool.player;
   return Math.abs(p.x-x)<44&&Math.abs(p.y-y)<53;
 }
 W.business=function(c,kind,i,x,y,t,fade){
   if(kind==='yagura'){
    const tempo=nearby(1037,609)?15:8;
    for(let j=0;j<2;j++){
     const h=sin(t*tempo+j*Math.PI)*.5+.5,d=j?-1:1;
     const a=x+(j?80:33),b=y-44;
     c.fillStyle=gold;
     for(let n=0;n<14;n++)c.fillRect(a+d*R(n*h),b-R(n*(1-h)),2,2);
     c.fillStyle=white;c.fillRect(a-1,b,4,4);
    }
    return;
   }
   if(kind==='drinks'){
    if(nearby(1190,612)){c.fillStyle=aqua;c.fillRect(x+6,y-11,18,2)}
    return;
   }
   if(kind==='marunouchi'&&!fade&&nearby(771,579)){
    for(let j=0;j<3;j++){
     c.fillStyle=sin(t*5-j)>.2?white:gold;
     c.fillRect(x+146+14*j,y-23,6,10);
    }
   }
   if(kind==='hachiko'&&nearby(158,681)){
    const a=x+68,b=y-72-R(3*sin(4*t));
    c.fillStyle=gold;c.fillRect(a,b-3,1,7);c.fillRect(a-3,b,7,1);
    c.fillStyle=white;c.fillRect(a-1,b-1,3,3);
   }
   if(i>=W.stores.length)return;
   const entry=W.stores[i],id=entry[5],mx=x+F(entry[2]/2),v=mx+(i%2?11:-10);
   const focus=nearby(mx,y+17);
   const phase=sin(t*4+i);
   if(fade)return;
   if(id!==0&&id!==6){
     const a=v+(i%2?-8:6),b=y-24-R((phase+1)*(focus?6:3));
     c.fillStyle='#ffbb7c';c.fillRect(a,b,5,4);c.fillStyle=white;
     if(id===8||id===5){
       c.fillRect(a,b-1,10,1);c.fillRect(a+8,b+1,1,y-18-b);steam(c,mx-7,y-24,t+i,focus?48:29);
     }
   }
   if(focus){
    c.fillStyle=white;
    for(let j=0;j<4;j++)c.fillRect(mx-14+j*9,y-entry[3]+2+R(2*sin(j+t*4)),2,2);
   }
 };
 W.renderBehindEntities=function(c,t,C,mu,atlas){
  const A=atlas.worldSprites;
  sky(c,t,A);river(c,t,A,C);
  c.drawImage(A.canopy,1146,642);
  const cat=nearby(166,435)?173:148+R(3*sin(t*1.7));
  c.fillStyle=ink;c.fillRect(cat,422,13,8);c.fillRect(cat+7,416,8,9);
  c.fillRect(cat+7,414,2,3);c.fillRect(cat+13,414,2,3);c.fillStyle=gold;
  c.fillRect(cat+9,419,1,2);c.fillRect(cat+13,419,1,2);
  c.fillStyle=white;c.fillRect(cat+9,424,3,5);c.fillRect(cat-3,422+R(sin(t*4)*2),4,2);
  if(nearby(495,340)){
    for(let j=0;j<8;j++){
      c.fillStyle=j%3===0?gold:white;c.fillRect(465+j*6,304+R(3*sin(t*5+j)),3,9);
    }
  }
  steam(c,308,304,t,nearby(308,325)?48:30);
  steam(c,315,304,t+3,34);
  for(let i=0;i<28;i++){
    const x=770+i*17;
    const u=x+R(sin(i*8+t*.53)*9);
    c.fillStyle=ink;c.fillRect(u,310,4,8);c.fillStyle=gold;c.fillRect(u+1,311,2,2);
    c.fillStyle=i%4===0?white:i%3===0?coral:aqua;c.fillRect(u,314,3,3);
  }
 };
 W.renderAboveEntities=function(c,t){
   if(intensity>.01){
    c.globalAlpha=.087*intensity;c.fillStyle=reflection;c.fillRect(0,0,1280,720);c.globalAlpha=1;
   }
 };
 const silk=['#e25275','#365d98','#d44056','#2b949d','#b372c1','#e68b49','#4969ad'];
 W.visitor=function(c){
  const x=R(this.x),y=R(this.y),i=this.festival,t=PC.Game.elapsed;
  const face=this.dir;
  if(!this.speed&&intensity>.22)this.dir='up';
  PC.EntityFactory.renderCharacter(c,this);
  this.dir=face;
  if(i%3!==0){
   const top=y-(y<430?7:9);
   c.fillStyle=ink;c.fillRect(x-5,top,11,y-top-1);
   c.fillStyle=silk[i%7];c.fillRect(x-4,top,9,y-top-2);
   c.fillStyle=i%3===1?gold:white;c.fillRect(x-4,top+2,9,2);
   c.fillRect(x-2,top+5,1,1);c.fillRect(x+3,top+5,1,1);
   const head=y-(y<430?14:y<565?16:18);
   c.fillStyle=ink;c.fillRect(x-2,head-2,6,4);c.fillStyle=pink;c.fillRect(x+2,head,3,2);
   if(i%4===1){
    const b=top-2+R(sin(t*4+i)*2);
    c.fillStyle=ink;c.fillRect(x+5,b,2,7);c.fillStyle=white;c.fillRect(x+3,b-3,6,5);
    c.fillStyle=coral;c.fillRect(x+5,b-2,2,3);
   }
  }
  if(intensity>.08){
    c.globalAlpha=intensity*.65;c.fillStyle=white;c.fillRect(x-3,y-(y<430?14:y<555?16:18),6,2);
    if(i%7===0){c.fillRect(x+5,y-12,7,1);c.fillRect(x+8,y-15,1,7)}
    c.globalAlpha=1;
  }
 };
})(window.PixelCity);
