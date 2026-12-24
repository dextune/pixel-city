/* Walled Jaipur from a south-facing rooftop. Each building has a roof plane,
   a sun-facing pink wall and a cooler eastern return. The ceremonial stair
   descends to the garden, then splits into two stairs to the market. */
(function(PC){
'use strict';
const hash=PC.MathUtils.hash2D, m=Math.round;
const ivory='#ffeac2',sun='#ffbc80',pink='#e27858',brick='#c2584a',red='#ad3b43',wine='#813147',plum='#54263d',ink='#312034',turq='#155a63',gold='#ffbc2e';
const grove=['#243a37','#416045','#58834b','#a1a84b','#d8cb5a'];
const arid=['#5b5951','#736e45','#928342','#c79d54','#f9c865'];
function blend(a,b,f){
 const v=(k)=>m(((a>>k)&255)*(1-f)+((b>>k)&255)*f);
 return '#'+((1<<24)+(v(16)<<16)+(v(8)<<8)+v(0)).toString(16).slice(1);
}
function panorama(g){
 const {rect:r,oval:o,line:l,frame:f,poly:p,cluster:q}=g;
 for(let y=0;y<235;y+=4)r(0,y,1280,4,blend(0x2683a8,0xffdc9b,Math.pow(y/235,.88)));
 for(let k=82;k>=35;k--)o(1007,84,k,k,'#ffeba704');
 o(1007,84,36,36,'#ffd576');o(1007,84,35,35,'#fff9da');
 for(let i=0;i<17;i++)r(885+hash(i,78)*180,42+hash(i,67)*78,15+hash(i,88)*43,1,'#fff0c655');
 for(let [x,y,n] of [[89,55,74],[301,92,101],[495,30,59],[821,101,88],[1130,51,71],[1211,113,135]]){
  for(let j=0;j<2;j++)for(let i=0;i<11;i++){
   const a=x+(i-5)*n*.2,h=m((.3+hash(x+i,1))*(7-Math.abs(i-5))*2);
   o(a,y-h/3-j*3,m(n*(.13+.1*hash(y,i))),h,'#ffdaa3');
   o(a-1,y-h/3-4-j*3,m(n*(.13+.1*hash(y,i))),h-1,'#fff1c4')
  }
  for(let j=0;j<5;j++)r(x-n+hash(x,j)*n,y+7+3*j,14+hash(j,3)*n,2,'#ffdaa3')
 }
 // Folded hills behind Jaipur. Terraced walls follow the crest.
 for(let k=0;k<3;k++){
  const ridge=x=>m(157+k*27+34*Math.sin(.011*x+k*3.1)+15*Math.sin(x*.028+0.7*k)+5*Math.sin(x*.07+k)+2*Math.sin(x*.24)+hash(x,k)*3);
  for(let x=0;x<1280;x+=2){
   const y=ridge(x);
   r(x,y,2,337-y,['#a78d83','#976b61','#74634a'][k]);
   for(let j=0;j<10;j++){
    const a=hash(x,j),b=hash(j,x);
    r(x,y+a*91,b*9+1,2,k===2?'#b59b604e':'#e5b19244');
    if(k===2&&j%3===0)r(x,y+Math.cos(x*.05)*7+b*69+8,4,4,'#4c5b4244')
   }
   if(k===1||x>450)continue;
   r(x,y-5,2,9,'#b26142');r(x,y-7,2,3,'#ffd28a');
   if(x%6===0)r(x,y-9,3,3,'#ffd28a')
  }
  if(k!==1)for(let x=28;x<450;x+=52){
   const y=ridge(x);
   f(x-7,y-15,18,20,'#b46b43','#80473b');r(x-6,y-13,10,14,'#d88a51');
   r(x-9,y-17,22,4,'#ffbe66');
   for(let a=-8;a<=10;a+=5)r(x+a,y-20,3,5,'#ffda85');
   for(let a=-5;a<=10;a+=5)r(x+a,y-10,2,6,'#764337')
  }
 }
 // Wrinkled escarpment, climbing approach and lower fortified terrace.
 for(let x=65;x<=260;x+=2){
  const y=156+Math.max(0,Math.abs(x-160)-60)*1.09+hash(x,71)*6;
  r(x,y,2,235-y,'#84564c');
  r(x,y+2,2,17+hash(x,7)*15,'#9f6954');
  for(let j=0;j<4;j++)r(x,y+hash(x,j)*34,2+hash(j+20,x)*5,1,'#ce895b')
 }
 for(let x=88;x<227;x+=4){
  const y=182+m(7*Math.sin(x*.08));
  r(x,y,4,6,'#663840');r(x,y-1,4,5,'#e79e56');r(x,y-3,2,3,'#feca7a')
 }
 for(let i=0;i<12;i++){r(178-i*4,181+i*3,17,3,'#553845');r(177-i*4,181+i*3,17,2,'#c7875b')}
 for(let i=0;i<23;i++)q(71+hash(i,10)*197,196+hash(i,1)*20,m(hash(i,3)*5)+3,arid,i);
 // Ridge fort, upper royal apartments and banners.
 for(const [x,b,w,h] of [[105,174,126,53],[129,130,64,21],[88,175,21,62],[205,179,26,63],[153,122,22,26]]){
  f(x,b-h,w,h,'#d49353','#824433');r(x+1,b-h,w*.7,h-1,'#eda95a');
  for(let j=0;j<w;j+=7){r(x+j,b-h+5,3,7,'#98452e');r(x+j,b-h-5,4,4,'#ffcf80')}
  r(x-2,b-h-2,w+4,4,'#ffe097');
  r(x+1,b-4,w-1,4,'#975135');r(x+1,b-5,w-1,2,'#ffbd66');
  for(let j=0;j<h-16;j+=5){
   r(x+1,b-10-j,w*.7,1,'#e59247');
   for(let a=0;a<w-7;a+=8)r(x+2+a+hash(a,j)*4,b-8-j,3,1,'#ffc570')
  }
  if(w>80){
   for(let a=115;a<=195;a+=8)g.arch(a,154,6,14,'#834639','#ffc876','#9e6544');
   g.arch(165,175,26,39,'#542439','#ffe097','#8d523b');
   r(157,154,16,19,'#603b39');r(164,151,2,23,'#a36746');r(152,138,26,4,'#ae5639')
  }
  if(w<30){o(x+w/2,b-h-4,10,8,'#c9653a');r(x+w/2,b-h-21,2,12,'#8e402d')}
 }
 // Indigo water, tree-fringed banks and Jal Mahal.
 for(let y=216;y<=324;y++){
  r(949,y,331,1,blend(0x3e848a,0x70b8b0,(y-216)/109));
  for(let j=0;j<11;j++)r(949+hash(y,j)*330,y,3+hash(j,y)*14,1,j%3?'#def7c76e':'#1b7379')
 }
 for(let x=947;x<1300;x+=8)q(x,212,7+m(hash(x,26)*5),arid,x);
 for(let j=0;j<7;j++){
  const x=1038+j*24;
  r(x,245,24,22,'#f5b45d');r(x,242,24,3,'#883c35');r(x,265,24,3,'#9a543d');
  for(let i=0;i<3;i++){r(x+2+7*i,249,4,11,'#6f3a3c');r(x+3+7*i,247,2,2,'#6f3a3c')}
  if(!(j%3)){
    r(x,227,24,20,'#d26a43');r(x-3,226,30,4,'#ffc16b');o(x+12,225,11,7,'#ac4e40');
    r(x+12,211,1,8,wine);o(x+12,213,2,2,gold);r(x-3,224,30,3,'#ffe59d');r(x+1,226,23,3,'#a54535');
    for(let i=0;i<3;i++)r(x+3+7*i,232,4,9,'#683b3c')
  }
  r(x,242,24,2,'#fff0af');r(x,244,24,3,'#ac5640');
  for(let i=0;i<4;i++){
   r(x+i*6,239,3,4,'#ffd690');r(x+i*6,262,4,2,'#aa5740')
  }
  for(let i=0;i<3;i++){g.arch(x+4+8*i,262,8,14,'#62313c','#ffe992','#a74b35');r(x+3+i*8,258,3,4,'#db9b5e')}
  r(x,265,24,1,'#ffedac');
  for(let i=0;i<7;i++)r(x+hash(i,x)*7,270+3*i,7+hash(x,i)*11,2,'#ffd26e78')
 }
 // Dense old-city roofscape, water tanks, temple spires, and narrow lanes.
 for(let k=0;k<4;k++)for(let x=-20;x<952;x+=22){
  let w=18+hash(x,k)*21,y=245+k*28+hash(k,x)*16,h=18+hash(x,78+k)*36;
  if(k==0)q(x,y,17,grove,x);
  g.block(x,y-h,w,h,['#db8560','#f3b677','#ffda9c','#ec9256'][m(hash(k,x)*3)],'#993f44','#ffe3a2',6);
  for(let j=4;j<w-4;j+=7)for(let a=y-h+5;a<y-6;a+=11)r(x+j,a,4,7,'#76404a');
  if(hash(x,k)>.72)f(x+3,y-h-10,9,9,'#50364a')
 }
 for(let j=0;j<8;j++){
  const x=1047+j*21;
  if(j===5)continue;
  r(x,238,14,2,ivory);r(x+2,233,9,5,pink);
  o(x+6,232,5,3,brick);r(x+6,226,1,6,wine)
 }
 for(let i=0;i<35;i++){
  const x=1014+hash(i,12)*192,y=273+hash(i,9)*11;
  r(x,y,6+hash(i,8)*23,2,'#b0743a66')
 }
 for(let x=981;x<1299;x+=13)q(x,300+hash(x,0)*23,15+m(hash(x,12)*9),grove,x);
 // Jaipur Metro guideway interrupting the nearer bank.

 r(918,323,380,12,'#785256');r(918,324,380,4,'#efb87e');r(918,332,380,1,ink);
 for(let x=930;x<1280;x+=20)r(x,332,1,3,'#ffcf82')
}

function chhatri(g,x,b,n,white=false){
 const {rect:r,oval:o,frame:f,arch,line:l}=g;
 const wall=white?'#fff3ba':sun;
 f(x-n,b-n*.82,2*n+1,n*.82,brick,plum);
 for(let i=-1;i<2;i++)arch(x+i*.59*n,b,.48*n,n*.72,i===1?plum:wine,wall);
 const y=b-m(n*.86);
 r(x-1,y-n-10,3,12,plum);o(x,y-n-7,2,3,gold);
 for(let i=-n;i<=n;i++){
  const a=Math.abs(i)/n,d=m(n*(.63*Math.sqrt(1-a*a)+.55*(1-Math.pow(a,.43))));
  r(x+i,y-d,1,d+3,plum);r(x+i,y-d+1,1,d+1,i>n*.57?wine:i>0?brick:i>-n*.78?pink:'#ffa477');
  if(i%5===0)r(x+i,y-d+1,1,d,i>0?pink:ivory);
 }
 f(x-n-4,y,n*2+9,5,brick,plum);r(x-n-3,y+1,n*2+7,2,wall);
 r(x-n-2,b,n*2+4,4,plum);r(x-n-2,b,n*2+4,2,wall)
}

function panel(g,x,b,w,h,tier,k){
 const {rect:r,poly:p,line:l,frame:f,arch,oval:o}=g;
 const y=b-h,base=b-8,d=m(w*.16),bay=Math.abs(k)%3===0,center=k===0;
 const face=bay?'#f09069':'#e67559',shadow='#77273e';
 // Stone brackets under the bay, cornice cast shadows, chamfered edges.
 p([[x-w/2+3,y+12],[x+w/2,y+4],[x+w/2+4,base-4],[x+w/2-1,b+2],[x-w/2+3,b-2]],shadow);
 for(let i=-1;i<=1;i++){
  const a=x+i*(w*.26);
  p([[a-3,base-1],[a+3,base-1],[a+1,b+1],[a-2,b-1]],sun,plum);
 }
 const a=x-w/2+2,z=x+w/2-2,top=y+(tier===0?11:9);
 p([[a,top],[a+d,top+2],[a+d,base],[a,base-4]],sun,plum);
 p([[z-d,top+2],[z+2,top-1],[z+2,base-4],[z-d,base]],red,plum);
 f(a+d,top+1,w-2*d-3,base-top,face,plum);
 for(let i=0;i<2;i++){
  r(a+i*2,top+4,1,base-top-8,i?ivory:brick);r(z-d+2+i*2,top+4,1,base-top-8,i?red:plum)
 }
 const sill=base-9,fill=center?'#13535a':hash(k,tier)<.15?'#3b5157':'#63203a';
 for(let i=-1;i<=1;i++){
  const u=x+i*m((w-3*d)/3),ht=sill-top-3-Math.abs(i)*4,ww=Math.floor((w-3*d)/3);
  arch(u,sill,ww,ht,fill,ivory);
  for(let dx=2;dx<ww-1;dx+=3)for(let j=4;j<ht-6;j+=4)r(u-ww/2+dx,sill-j+dx%2*2,1,2,i===0?sun:pink);
  r(u-ww/2,sill,ww,1,ivory);
  o(u,sill+5,3,3,brick);o(u,sill+5,1,2,ivory)
 }
 l(a-1,base-4,a+d,base,plum,3);l(a+d,base,z-d,base,plum,3);l(z-d,base,z+2,base-4,plum,3);
 l(a-1,base-5,a+d,base-1,ivory,2);l(a+d,base-1,z-d,base-1,ivory,2);l(z-d,base-1,z+2,base-5,sun,2);
 if(tier===0||tier===1){
  for(let i=-2;i<=2;i++){
   const u=x+i*4;
   r(u,sill+1,1,7,wine);
   r(u+1,sill+2,2,2,ivory);
   r(u+1,sill+5,2,2,ivory)
  }
  r(x-10,sill+8,22,1,wine);
  if((k+tier)%3===1||k===-3||k===-2){
   for(let i=-10;i<=10;i++){
    const y=sill-7+m(4*Math.cos(i*.14));
    r(x+i,y,1,3,i%2?'#ffb024':'#e54925')
   }
  }
 }
 if(bay||tier>2){
  const n=m(w*.43);
  for(let i=-n;i<=n;i++){
   const v=m((1-Math.abs(i)/n)*9);
   r(x+i,top-v,1,v+3,plum);r(x+i,top-v,1,1+v,i%4===0?ivory:i>0?brick:sun);
  }
  o(x,top-10,2,2,gold);
 }else{
  p([[a-2,top+1],[x,y],[z+2,top+1]],sun,plum);
  p([[a+3,top],[x,y+2],[z-2,top]],brick);
  o(x,y+6,2,2,ivory)
 }
 f(a-2,top,w+1,4,ivory,plum);
}
function palace(g){
 const {rect:r,line:l,poly:p,arch,frame:f,oval:o}=g;
 const base=x=>m(356+(x-280)*.089);
 // Elevated stone dais under the southwest chhatris.
 // Elevation is swept along a receding street alignment. Recessed terraces,
 // shortened top storeys and polygonal jharokhas break the regular facade.
 const tiers=[[280,920,0,85,13],[280,920,85,158,15],[343,850,158,220,13],[424,777,220,275,9],[508,695,275,316,5]];
 p([[278,351],[930,411],[995,365],[1068,382],[958,433],[300,384]],'#54234570');
 for(let j=0;j<5;j++){
  const [x0,x1,down,up,n]=tiers[j];
  const h=up-down,y0=base(x0)-up,y1=base(x1)-up,dx=78-j*4,dy=m(dx*.56);
  // Return, including fully recessed arches and deep projecting slabs.
  p([[x1,y1],[x1+dx,y1-dy],[x1+dx,y1-dy+h],[x1,y1+h]],wine,ink);
  for(let x=0;x<dx;x++){
   const y=y1-m(x*.56);
   r(x1+x,y+2,1,h-4,x%16<4?'#813142':'#a74645');r(x1+x,y,1,3,sun);r(x1+x,y+4,1,4,plum);
   r(x1+x,y+h-2,1,2,plum);
   for(let k=9;k<h-4;k+=7)if((x+k)%11===0)r(x1+x,y+k,4,1,'#db7558');
  }
  for(let x=8;x<dx;x+=16){
   const y=y1-m(x*.56)+h;
   arch(x1+x,y-10,10,h-24,plum,pink,ink);r(x1+x,y-h+20,1,h-30,red);
   l(x1+x-7,y-5,x1+x+6,y-12,plum,3);l(x1+x-7,y-6,x1+x+6,y-13,sun)
  }
  p([[x0,y0],[x0+dx,y0-dy],[x1+dx,y1-dy],[x1,y1]],'#ef9466',ink);
  for(let a=0;a<dy;a+=5){
   l(x0+a*1.8,y0-a,x1+a*1.8,y1-a,'#c86a4e');
   for(let xx=x0+6;xx<x1-12;xx+=21){
    const u=xx+a*1.8+((a%2)*9),v=y0-a+(xx-x0)*.089;
    l(u,v,u+7,v-4,'#dd754c');r(u+4,v-3,9,1,'#ffbc79')
   }
  }
  for(let xx=x0+dx+4;xx<x1+dx-7;xx+=8){
   const v=y0-dy+(xx-x0-dx)*.089;
   r(xx,v-8,4,6,wine);r(xx,v-8,3,4,sun)
  }
  for(let a=0;a<dx;a+=6)l(x0+a,y0-a*.56,x0+a,y0-a*.56-7,brick,4);
  l(x0+dx,y0-dy-6,x1+dx,y1-dy-6,plum,7);l(x0+dx,y0-dy-6,x1+dx,y1-dy-6,sun,3);
  p([[x0,y0],[x1,y1],[x1,y1+h],[x0,y0+h]],brick,ink);
  for(let a=0;a<11;a+=3)l(x0,y0+a,x1,y1+a,a===0?ivory:a===3?red:plum,3);
  const width=(x1-x0)/n;
  for(let i=0;i<n;i++){
   const x=m(x0+(i+.5)*width),k=i-(n-1)/2,b=base(x)-down;
   if(j===0&&(k===0||Math.abs(k)===5)){
    const w=k===0?42:35;
    f(x-23,b-79,46,82,sun,wine);
    arch(x,b+2,w,73,'#342035',ivory,red);
    for(let u=-12;u<=12;u+=4)r(x+u,b-47,2,47,'#5b3340');
    if(k===0){r(x-8,b-48,16,48,'#28192c');r(x-22,b-70,45,5,red)}
    for(let a=-18;a<=18;a++){
     const y=b-62+m(8*Math.cos(a*.09));
     r(x+a,y,2,3,a%4?'#ff961a':gold);if(a%6===0)r(x+a,y+3,2,4,'#d83228')
    }
   } else panel(g,x,b,Math.floor(width)-1,h-4,j,k);
  }
  // Turned stone brackets carry a darker eave beneath each projecting arcade.
  for(let a=x0+2;a<x1-2;a+=6){
   const y=base(a)-up;
   r(a,y+1,3,4,wine);r(a+1,y+1,2,2,sun)
  }
  if(j===0)continue;
  for(let i=0;i<n;i++){
   const x=m(x0+(i+.5)*width),next=tiers[j+1];
   if(next&&x>next[0]-5&&x<next[1]+5)continue;
   chhatri(g,x,base(x)-up-2,(j===4&&i===2)?25:14+(i%2)*3);
  }
  if(j>1)chhatri(g,x1+dx-15,y1-dy+7,12);
  if(j===1||j===2){
   const u=x1+dx-31,v=y1-dy+14;
   r(u-7,v-11,14,14,plum);r(u-5,v-14,12,4,sun);
   for(let i=-6;i<=6;i+=4)r(u+i,v-11,2,12,brick);
   o(u,v-16,7,4,wine);o(u-1,v-17,6,3,sun);
   for(let j=0;j<3;j++)g.cluster(u-29+8*j,v+5,5,grove,j)
  }
 }
 // Footing and the flight of steps, in raking sunlight.
 for(let i=0;i<7;i++){
  l(280-i*3,356+i*3,920-i*3,413+i*3,plum,4);
  l(280-i*3,356+i*3,920-i*3,413+i*3,i%2?sun:ivory,2);
  l(920-i*3,413+i*3,997-i*2,370+i*3,red,4)
 }
 for(let k=-4;k<=4;k++){
  if(k===0||k===3||k===-3)continue;
  const x=600+k*49,y=base(x)-42;
  r(x-10,y+9,23,3,wine);
  for(let i=-11;i<12;i+=3){r(x+i,y+2,1,9,plum);r(x+i,y+3,1,2,gold)}
  r(x-12,y+1,25,2,plum);r(x-12,y,25,1,ivory)
 }
 g.sign(600,303,'HAWA MAHAL',wine,ivory,2);
}
function roadHeight(x){return 429+.00231*x*x}
function cobbles(g){
 const {rect:r,poly:p,line:l,oval:o}=g;
 // Warm stone ground plane. Courses widen on the foreground side.
 for(let y=335,j=0;y<720;j++){
  const a=8+m((y-340)/61);
  for(let x=-a*2+(j%2)*a;x<1280;x+=2*a){
   const color=['#d0956b','#d9a475','#e5b37c','#dca377','#e3b588'][m(hash(x,y)*4)];
   r(x,y,2*a,a,'#bf795d');r(x+1,y+1,2*a-1,a-1,color);
   r(x+1,y+1,2*a-1,1,'#f2c895');r(x+3,y+4,3+hash(y,x)*4,1,'#bc825f');
  }
  y+=a;
 }
 // A carriageway sweeps around the bazaars at the west foot of the hill.
 for(let x=0;x<=455;x++){
  const y=m(roadHeight(x)),w=m(31+x*.102);
  r(x,y-w-4,1,2*w+8,'#573343');
  r(x,y-w,1,2*w,'#62505b');
  for(let i=-1;i<=1;i+=2){
   r(x,y+i*w-3,1,6,x%34<17?'#de8167':'#ffddab');
   r(x,y+i*(w-6),1,2,'#b8997a');
   for(let j=0;j<15;j++)r(x,y+i*hash(x,j)*(w-8),1+hash(j,x)*4,1,j%3?'#584654':'#745b60')
  }
  if(x%36<20)r(x,y,1,2,'#eac499');
 }
 for(let i=0;i<5;i++){
  const x=36+i*10,y=m(roadHeight(x));
  l(x+3,y-23,x-5,y+23,'#ebcab1',4);
 }
 // Stone retaining wall beneath the upper garden. Two offset stairs join the cloth market.
 const head=[[231,372],[988,353],[1104,381],[1285,385],[1285,586],[1035,595],[878,568],[342,568],[267,494]];
 p(head,'#994548',ink);
 for(let j=0;j<4;j++)for(let x=309;x<920;x+=30){
  r(x+((j%2)*15),532+j*9,29,8,j%2?'#b55e48':'#ac513e');
  r(x+((j%2)*15),532+j*9,29,1,'#e48657')
 }
 p([[230,360],[985,339],[1282,348],[1282,551],[1035,560],[878,534],[342,534],[267,490]],'#edbf89',wine);
 for(let j=0;j<3500;j++){
  const x=258+hash(j,9)*1024,y=371+hash(j,22)*165;
  if(y>470&&x<355)continue;
  r(x,y,1+m(hash(j,5)*6),1,j%3?'#d89b65':'#fbd195')
 }
 for(let y=410;y<525;y+=12){
  l(320,y,928,y+8,'#dda264');
  for(let x=325;x<919;x+=24)l(x+(y%24?10:0),y+(x-320)/75,x+(y%24?4:-6),y+(x-320)/75+12,'#dda264')
 }
 for(const [a,b,x,y] of [[337,534,880,534],[880,534,1036,560],[1036,560,1280,551],[267,490,338,534],[231,364,267,490]]){
  l(a,b,x,y,plum,4);l(a,b-4,x,y-4,pink,5);l(a,b-5,x,y-5,ivory,2);
  for(let i=0;i<11;i++){const u=(x-a)*i/11+a,v=(y-b)*i/11+b;
   r(u,v,2,2,wine)
  }
 }
 for(let i=0;i<32;i++)g.cluster(896+i*13,572+Math.min(20,i*2),9+m(hash(i,6)*5),grove,i);
 for(const x of [453,793]){
  for(let i=0;i<12;i++){
   const a=x-43-i*2,b=528+i*6;
   r(a,b,86+i*2,6,wine);r(a,b,86+i*2,3,i%2?'#f5bc78':sun);
   r(a,b,86+i*2,1,ivory);
   for(const sx of [a-5,a+84+i*2]){
    r(sx,b-5,11,10,brick);r(sx,b-7,11,4,sun);r(sx,b-7,11,1,ivory)
   }
  }
  for(const a of [x-69,x+39]){
   g.block(a,578,13,24,red,wine,sun,6);o(a+8,574,8,8,brick);o(a+7,573,6,6,gold);o(a+6,570,3,3,ivory)
  }
 }
}
function garden(g){
 const {rect:r,poly:p,line:l,oval:o,frame:f,cluster:q}=g;
 for(const [x,y,w,h] of [[377,445,125,57],[691,453,126,54]]){
  // Quartered parterres in perspective with narrow rills and clipped hedges.
  p([[x,y],[x+w,y],[x+w-14,y+h],[x-14,y+h]],wine,ink);
  for(let i=0;i<h-3;i++){
   const a=x-i/4;r(a,y+i,w,1,'#487341');r(a+3,y+i,w-6,1,'#90a641');
   for(let j=0;j<5;j++)r(a+hash(i,j)*w,y+i,3,1,'#b9bd51')
  }
  for(let i=0;i<25;i++)for(const d of [0,h-4]){
   q(x+i*5-d/4,y+d,4,grove,i+d);
   if(i%2)r(x+i*5-d/4,y+d-3,3,2,i%3?gold:'#ef4342')
  }
  for(let i=0;i<8;i++)for(const d of [0,1])q(x+d*w-i*1.75,y+i*7,4,grove,i+d);
  for(let i=-1;i<2;i+=2)for(let j=-1;j<2;j+=2){
   const a=x+w/2-7+i*30,b=y+h/2+j*11;
   o(a,b,21,7,'#325543');o(a,b-2,18,6,'#c34c3c');o(a,b-3,13,5,gold);o(a,b-5,7,3,'#638d43');
   for(let k=-2;k<3;k++)r(a+k*6,b-3+(k%2)*3,3,2,ivory)
  }
  l(x+w/2,y,x+w/2-14,y+h,ivory,5);l(x-7,y+h/2,x+w-7,y+h/2,ivory,5);
  l(x+w/2+1,y,x+w/2-13,y+h,'#368c94',3);l(x-7,y+h/2+1,x+w-7,y+h/2+1,'#368c94',3)
 }
 // Hand-laid floral borders and a kite-shaped threshold mosaic.
 for(const [x0,y0,w] of [[321,398,157],[512,412,120],[764,430,128],[423,516,114],[688,523,180],[937,449,63]]){
  for(let i=0;i<w;i++){
   const x=x0+i,y=y0+m(i*(y0<490?.089:0));
   r(x,y,1,1,'#b7654c');r(x,y+6,1,1,'#b7654c');
   const a=3-Math.abs(i%8-4);
   if(a>=0)r(x,y+3-Math.floor(a/2),1,a+1,i%8<4?'#c77846':'#ffedb8')
  }
 }
 for(let i=0;i<3;i++){
  const x=928+i*16,y=480-i*6;
  o(x,y,12,6,wine);o(x,y-4,12,6,ivory);o(x,y-6,10,5,red);
  for(let j=0;j<4;j++)q(x-6+j*4,y-7,5,g.p.flowers,i+j)
 }
 // Eight-sided marble basin and brass lotus head.
 for(const [w,h,dy,c] of [[65,23,4,wine],[65,23,0,ivory],[59,20,0,'#124662'],[57,19,1,'#2b9096']]){
  const x=588,y=475+dy;
  p([[x-w,y-7],[x-w*.6,y-h],[x+w*.6,y-h],[x+w,y-7],[x+w,y+7],[x+w*.6,y+h],[x-w*.6,y+h],[x-w,y+7]],c)
 }
 for(let j=0;j<140;j++)r(540+hash(j,65)*90,461+hash(66,j)*29,2+hash(j,9)*5,1,j%2?'#82cec1':'#45adae');
 for(let i=0;i<9;i++)o(588,477-i*2,14-Math.min(7,i),4,[wine,sun,gold][i%3]);
 o(588,457,19,5,wine);o(588,455,19,5,sun);o(588,454,15,3,'#38afae');o(588,452,4,4,gold);
 for(let x of [351,511,676,838]){
  const y=x<600?457:466;g.shadow(x,y,11,5);f(x-6,y-10,12,10,brick);f(x-8,y-12,16,4,sun);
  for(let i=0;i<7;i++)q(x+hash(x,i)*6-3,y-14-5*i,10-m(i*.9),grove,i)
 }
}
function observatory(g){
 const {oval:o,poly:p,line:l,frame:f,rect:r}=g;
 // Jaipur observatory. Gnomon, tiered quadrant and stairs to a lookout.
 o(1138,482,138,53,'#ac6343');o(1138,474,138,54,ivory);o(1138,474,133,50,'#c1764e');
 for(let i=0;i<3;i++){o(1138,470-i*5,127-i*4,49-i*3,'#994a43');o(1138,467-i*5,127-i*4,49-i*3,sun)}
 o(1138,457,114,38,'#724b46');o(1138,455,107,36,'#eeaa5d');
 for(let i=0;i<120;i++){
  const a=i*Math.PI/60,w=i%5?106:101;
  l(1138+w*Math.cos(a),455+w*.32*Math.sin(a),1138+115*Math.cos(a),455+37*Math.sin(a),ink);
 }
 // Sky blue quadrant rises from the lower east garden.
 for(let i=-1;i<2;i+=2)for(let j=0;j<84;j++){
   const x=1138+i*j,y=430+Math.sqrt(84*84-j*j)*.53;
   r(x,y,1,15,wine);r(x,y-3,1,7,ivory);r(x,y-12,1,8,'#476383');r(x,y-14,1,2,sun);
   if(j%4===0)r(x,y-11,1,6,'#c8e0ca')
 }
 p([[1061,473],[1158,367],[1158,456]],'#ffc568',plum);
 p([[1158,367],[1181,354],[1181,439],[1158,456]],brick,plum);
 p([[1061,473],[1158,367],[1181,354],[1084,460]],'#cf7940',plum);
 for(let i=0;i<20;i++)l(1061+i*4.85,473-i*5.3,1084+i*4.85,460-i*5.3,ivory,2);
 l(1061,473,1158,367,wine,3);l(1061,472,1158,366,ivory,2);
 for(let i=0;i<11;i++){r(1159,384+i*6,20,1,'#af4a37');r(1159,383+i*6,20,1,'#eb8760')}
 for(let j=0;j<4;j++)l(1159+j*6,381,1159+j*6,444-j*4,'#ac503b');
 g.arch(1131,458,25,42,'#723342',ivory);
 r(1128,423,5,31,wine);r(1126,446,9,7,'#56353a');
 for(let j=0;j<7;j++)r(1068+j*12,485+3*Math.sin(j),5,2,ivory);
 chhatri(g,1168,367,13,true);
 for(const x of [1021,1248])g.tree(x,515,17);
 for(let j=0;j<10;j++)g.cluster(1122+j*12,528+4*Math.sin(j),7,grove,j);
 g.sign(1110,506,'JANTAR MANTAR',wine,ivory,1);
 for(let k=0;k<7;k++){
  const x=1014+k*16,y=426-m(5*Math.sin(k*.5));
  o(x,y,5,3,wine);o(x,y-2,5,3,sun);r(x-1,y-10,2,8,plum);
  r(x,y-9,1,6,ivory)
 }
 // Cool blue ceramic dial inset into the eastern landing.
 o(1235,394,20,8,plum);o(1235,392,20,8,ivory);o(1235,391,17,6,turq);
 for(let i=0;i<18;i++)o(1235+m(13*Math.cos(.349*i)),391+m(5*Math.sin(.349*i)),1,1,sun);
 r(1234,378,2,13,plum);r(1235,378,1,13,gold);o(1235,377,2,2,red)

}
function mansion(g,x,y,w,h,c,kind,label){
 const {rect:r,poly:p,frame:f,line:l,arch,block,awning,sign}=g;
 const t=y-h;
 block(x,y-h,w,h,c,wine,sun,23);
 for(let i=0;i<4;i++){
  const a=x+w+4+i*5;
  r(a,t+18-i*3,3,h-28,plum);r(a,t+24-i*3,3,5,brick)
 }
 p([[x+w+3,y-22],[x+w+23,y-15],[x+w+35,y-8],[x+w+17,y-1],[x+w,y]],'#61233865');
 for(let j=0;j<3;j++){r(x-4,t+j*3,w+8,2,j?red:ivory);l(x+w+2,t+j*3,x+w+24,t+j*3-13,j?plum:ivory,2)}
 for(let j=10;j<w-4;j+=12)r(x+j,t-6,5,6,brick);
  if(kind===1){
  for(let i=0;i<5;i++)chhatri(g,x+12+i*(w-24)/4,t,11)
 }else if(kind===2){
  for(let i=0;i<4;i++)f(x+10+i*20,t-26,4,23,wine);
  p([[x+3,t-23],[x+22,t-36],[x+w+9,t-36],[x+w-5,t-23]],turq,ink);
  r(x+3,t-23,w-7,4,'#faa84d');
  for(let a=9;a<w-8;a+=8)l(x+a,t-24,x+a+14,t-35,'#307773');
  for(let a=7;a<w-3;a+=11){r(x+a,t-19,6,4,gold);r(x+a+2,t-15,2,2,wine)}
  l(x,t-2,x+w,t-2,sun,3);
 }else{
  for(let i=0;i<3;i++){
   const a=x+8+i*12+1;
   l(a,t-22,a,t-2,plum);r(a+1,t-20,11,15,['#d43d49','#13a098',gold][i])
  }
  if(kind===3)chhatri(g,x+w-21,t,18);
  if(kind===0){
   for(let k=0;k<4;k++){
    const a=x+w-30+k*6;
    r(a,t-13,5,13,'#753042');r(a+1,t-12,3,9,ivory);r(a+1,t-10,2,5,brick)
   }
  }
 }
 // Recessed arcades. Shaded fabrics hang below the upper viewing gallery.
 const count=Math.floor(w/23);
 for(let j=0;j<count;j++){
  const a=x+(j+.5)*w/count;
  arch(a,y-45,18,h-58,plum,ivory,red);
  for(let i=0;i<4;i++)r(a+i*4-7,y-54,2,9,sun);
  if(h>78){
   r(a-6,t+21,12,h-72,kind===2?'#285a54':'#9f4b40');
   for(let i=0;i<3;i++)r(a-5+i*4,t+21,2,h-73,plum);
   for(let i=0;i<h-76;i+=7)r(a-6,t+24+i,12,1,'#ebb566')
  }
 }
 r(x-4,y-46,w+8,5,plum);r(x-4,y-47,w+8,2,sun);
 f(x+4,y-40,w-8,39,ink);
 for(let i=0;i<(w-12)/6;i++){
  const a=x+6+i*6;
  r(a,y-27,5,17+hash(x,i)*8,[pink,'#e33144','#37b3a6','#f99c33','#f0bc71'][i%5]);
  r(a,y-20,5,2,ivory)
 }
 const tone=kind===2?turq:kind===3?'#953248':kind===1?'#dd8c24':'#604389';
 if(kind===3||kind===2)awning(x+1,y-42,w,10,tone);
 else{
  p([[x,y-42],[x+w,y-42],[x+w-3,y-32],[x-4,y-32]],tone,ink);
  for(let j=0;j<w-8;j+=7){g.oval(x+j+1,y-31,4,3,tone);r(x+j,y-33,2,3,gold)}
 }
 if(label==='GHEWAR'||label==='LAC BANGLES'||label==='SILVER'){
  f(x+7,y-27,w-14,25,'#482436');
  r(x+7,y-15,w-14,2,sun);
  for(let k=0;k<2;k++)for(let j=0;j<w-24;j+=9){
   const a=x+10+j,b=y-21+k*11;
   if(label==='GHEWAR'){
    g.oval(a+2,b+3,4,2,'#ac5733');g.oval(a+2,b,4,2,'#ffb325');g.oval(a+1,b-2,3,2,ivory)
   }else if(label==='SILVER'){
    r(a,b-2,4,6,'#b7d1d8');g.oval(a+1,b+1,3,2,'#8ca7bf');r(a,b,2,2,ivory)
   }else{
    g.oval(a+2,b,3,4,[gold,pink,'#35b598'][m(hash(j,k)*2)]);g.oval(a+2,b,1,2,plum)
   }
  }
 }
 sign(x+w/2,y-55,label,tone,ivory);
}
function west(g){
 const {rect:r,line:l,frame:f,arch,tree,cluster:q,oval:o,poly:p}=g;
 // A cascade of terrace dwellings below the fort.
 mansion(g,-18,368,114,122,'#db6851',2,'JOHARI');
 mansion(g,98,382,101,87,'#ed8a56',3,'BANDHANI');
 mansion(g,209,363,68,108,'#f4a35c',0,'LASSI');
 for(const [x,y] of [[23,386],[204,402],[239,418]])tree(x,y,15);
 // Dyed silk hung across the shadow gap between the two western mansions.
 for(let i=0;i<77;i++){
  const y=255+m(9*Math.sin(i*Math.PI/77));
  r(117+i,y,1,1,plum);
  if(i%12===4){
   f(114+i,y+1,8,13,i%24>10?'#c13c53':'#217d7c');
   r(115+i,y+9,6,2,sun)
  }
 }

 // Golcha string puppet theatre on the outer side of the road.
 p([[0,478],[129,505],[192,569],[279,718],[0,720]],'#ba704a',wine);
 for(let j=0;j<6;j++)l(0,492+j*7,120+j*4,519+j*7,sun);
 for(let i=0;i<127;i++){
  const x=20+hash(i,14)*123,y=589+hash(i,15)*109;
  r(x,y,3+hash(i,11)*4,2,i%2?'#d58856':'#9e4d46')
 }
 mansion(g,-10,593,115,76,'#ffae64',1,'KATHPUTLI');
 f(8,528,92,61,'#2b2b43');f(11,586,89,6,sun);
 for(let j=0;j<7;j++){
  o(16+j*13,530,9,8,wine);o(16+j*13,529,8,6,'#b72840');r(16+j*13,534,2,5,gold)
 }
 for(let s of [12,87]){
  for(let j=0;j<60;j++)r(s,531+j,6+Math.abs(36-j)*.24,1,j%4===0?'#c63943':red)
 }
 for(let j=0;j<10;j++){
  const y=618+j*6;
  l(4+j*2,y,119+j*3,y+10,'#5b3150',4);l(5+j*2,y,120+j*3,y+10,j%2?turq:'#ea6151',2)
 }
 for(let i=0;i<26;i++){
  const x=16+(i*41)%109,y=613+i*2.4;
  o(x,y,6,2,plum);r(x-4,y-9,8,9,[red,sun,turq,ivory][i%4]);r(x-3,y-14,6,6,'#583743');r(x-4,y-16,8,4,i%2?gold:brick)
 }
 for(let i=0;i<12;i++){const x=7+16*i;f(x,687,13,20,i%2?turq:red);r(x+2,692,9,3,gold);r(x+2,698,9,3,sun)}
 for(let a=0;a<2;a++){
  f(147+a*65,666,33,31,'#9e4a40');f(142+a*65,661,44,9,'#ec8645');
  for(let i=0;i<6;i++)r(148+i*5+a*65,673,2,21,ivory);
 }
 tree(145,592,15);tree(170,637,21);tree(215,692,24);
 for(let i=0;i<65;i++){
  const x=102+hash(i,4)*145,y=535+x*.68+hash(i,7)*61;
  if(y>691&&x<140)continue;
  r(x,y,5,1,'#f9ae65')
 }

 // Shade and bougainvillea break the street edge.
 for(let i=0;i<11;i++)q(2+i*17,718-8*Math.sin(i),11,i%2?grove:g.p.flowers,i);
 g.sign(56,501,'PUPPETS',wine,ivory)
}

function railTerrace(g){
 const {rect:r,frame:f,line:l,cluster:q}=g;
 for(let x=940;x<1280;x++){
  r(x,336,1,39,'#b05848');
  for(let j=0;j<8;j++)r(x,337+j*5,1,1,'#d77a50')
 }
 for(let x=990;x<1290;x+=44){
  g.arch(x,371,36,34,'#56253a',sun);
  for(let k=-2;k<=2;k++)r(x+k*5,353,2,18,'#87404a');
  r(x-20,343,4,30,ivory);r(x-21,345,6,5,brick);
  for(let j=0;j<6;j++)q(x-19+6*j,372,5,grove,x+j)
 }
 for(let i=0;i<16;i++)r(1007+i*18,380,15,3,'#db9a6d');
 r(1017,337,84,3,sun);g.sign(1060,348,'BADI CHAUPAR',turq,ivory);
}
function market(g){
 const {rect:r,line:l,cluster:q,poly:p,tree}=g;
 // The streets meet the palace steps at two levels.
 p([[406,600],[482,600],[583,698],[510,721]],'#e7b985','#c67a59');
 p([[745,600],[846,600],[933,721],[815,721]],'#efbd89','#bc7a50');
 for(let x of [426,792]){
  for(let i=0;i<28;i++)l(x+i*3,600+i*4,x+i*3+27,600+i*4,'#c99068')
 }
 mansion(g,535,604,88,80,'#ff9364',0,'SILVER');
 mansion(g,624,604,83,76,'#d7624e',2,'BLOCK PRINT');
 mansion(g,941,625,117,74,'#dc7952',0,'LAC BANGLES');
 mansion(g,1146,637,119,83,'#f78e66',0,'GHEWAR');
 for(let i=0;i<11;i++)q(1265+i%2*9,588+i*12,9,grove,i);
 // Teal and vermilion dye strips drying on the street.
 for(let j=0;j<6;j++){
  const x=590+j*20;
  p([[x,691],[x+12,691],[x+30,719],[x+18,719]],[turq,red,'#ee9648'][j%3],ink);
  for(let i=0;i<3;i++)l(x+3+i*5,696+i*9,x+13+i*5,696+i*9,ivory)
 }
 // Sidestreet between the sweet shop and the bangle makers. A third
 // stair makes a traversable loop around the observatory instead of a cul-de-sac.
 p([[1093,542],[1143,542],[1134,609],[1084,609]],plum);
 for(let i=0;i<13;i++){
  const x=1093-m(i*.75),y=542+i*5;
  r(x,y,49,5,'#99414a');r(x,y,49,3,i%2?'#ec835c':'#cf6851');r(x,y,49,1,ivory);
  for(const a of [x-2,x+46]){
   r(a,y-6,6,11,plum);r(a+1,y-6,5,9,brick);r(a,y-7,6,3,sun)
  }
  r(x+17,y,15,4,i%2?'#25646b':'#23616a');r(x+18,y,1,4,gold);r(x+30,y,1,4,gold);
  if(i%3===0)r(x+22,y,5,2,ivory)
 }
 for(const x of [1085,1131]){
  g.block(x,591,7,18,red,wine,sun,5);
  g.oval(x+5,586,6,6,wine);g.oval(x+5,584,5,5,sun);g.oval(x+4,582,3,3,ivory)
 }
 // Slung strings of festival pennants and marigolds on the two market approaches.
 for(const [x,b,w] of [[467,667,65],[1061,640,85]]){
  for(let a=0;a<2;a++){r(x+a*w,b-58,3,61,plum);r(x+a*w+1,b-58,1,58,sun);g.oval(x+a*w+1,b-58,3,3,gold)}
  for(let i=0;i<=w;i++){
   const y=b-56+m(7*Math.sin(i*Math.PI/w));
   r(x+i,y,1,2,wine);
   r(x+i,y,1,1,ivory);
   if(i%10===4)p([[x+i-4,y+1],[x+i+4,y+1],[x+i,y+11]],i%4?red:turq,plum);
  }
 }
 for(let i=0;i<14;i++){
  const x=744+i*3;
  l(x,684+i%2,x+13,713,i%4===0?ivory:i%3===0?brick:turq,3);
 }
 // A monumental gate flanks the spice lane, topped by domed pavilions.
 g.block(298,465,75,88,brick,wine,sun,22);
 g.arch(335,551,49,76,plum,ivory,red);
 for(let i=0;i<4;i++)r(316+i*11,509,3,41,'#69333d');
 chhatri(g,308,465,12);chhatri(g,358,465,12);chhatri(g,333,465,18);
 g.sign(335,493,'TRIPOLIA',wine,ivory);
 for(let i=0;i<2;i++){
  const x=301+i*65;r(x,476,4,75,sun);r(x,476,1,75,ivory);
  for(let j=0;j<7;j++){r(x-2,481+j*10,8,4,wine);r(x-2,482+j*10,8,2,ivory)}
 }
 for(let j=0;j<4;j++)l(310-j*2,544+j*4,359+j*2,544+j*4,ivory,2);

 q(278,482,9,grove,29); q(291,480,6,g.p.flowers,7);
 for(let i=0;i<25;i++)q(415+i*36,719+8*Math.sin(i),10,i%3?grove:g.p.flowers,i)
}
PC.SceneComposer.defineBackdrop('jaipur',(c,cfg)=>{
 const p=ctx=>PC.StreetKit.painter(ctx,cfg.palette);
 c.pass(1,'Aravalli fort wall, Man Sagar shore and viaduct',ctx=>{const g=p(ctx);panorama(g);cobbles(g);railTerrace(g);west(g)});
 c.pass(2,'Hawa Mahal with projecting bays and palace steps',ctx=>palace(p(ctx)));
 c.pass(3,'Court parterres, waterwork, sundial, street theatre and bazaars',ctx=>{const g=p(ctx);garden(g);observatory(g);market(g)});
});
})(window.PixelCity);
