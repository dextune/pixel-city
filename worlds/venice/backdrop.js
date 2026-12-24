/* From the lagoon to the squero. Warm southwest light, shaded right-hand returns. */
(function(PC){
'use strict';
const world=PC.Worlds.venice,{left,right,rio,deck}=world.survey;
const h=PC.MathUtils.hash2D,R=Math.round;
const ink='#322539',white='#fff2cc',warm='#efc195',teal='#236063',gold='#fbb345',
 brick='#ad4533',rust='#793441',plum='#643344',slate='#435266',copper='#438788';
const paint=ctx=>PC.StreetKit.painter(ctx,world.config.palette);
const tiles=['#d65d3e','#b64a36','#cc5233','#ea7850','#f39355'];
function lagoon(g){
 const {rect:r,oval:o,cloud,frame:f,poly,line:l}=g;
 const sky=['#5596b9','#67a7c4','#80b9c8','#94c4c8','#abd0ce','#bdd5cb','#e4d9ba','#ffe0af','#ffcf88','#ffb377'];
 for(let j=0;j<sky.length;j++){
  r(0,j*17,1280,17,sky[j]);
  for(let x=0;x<1280;x+=2)r(x,j*17-R(h(x,j)*4),2,5,sky[j])
 }
 for(const [x,y,s] of [[66,25,58],[310,67,91],[397,35,42],[687,62,62],[887,20,56],[1068,55,85],[1227,33,69]])cloud(x,y,s,['#df9a7c','#f9c98d','#fff1c9'],x);
 for(let i=0;i<60;i++)o(541,72,35+i,35+i,'#ffde7b03');
 for(let i=0;i<800;i++){
   const x=450+h(i,1)*182,y=R(72+(h(i,2)-.5)*110);
   if(Math.abs(x-541)+Math.abs(y-72)<91)r(x,y,3+h(i,5)*4,1,'#ffe2a329')
 }
 o(541,72,34,34,'#ffde87');o(541,72,30,30,'#ffffcf');
 for(let j=0;j<2;j++){
  for(let x=0;x<1280;x+=2){
   const y=116+j*17+11*Math.sin(x*.017+j)+6*Math.sin(x*.037)+R(h(x,j)*3);
   r(x,y,2,51,j?'#a08287':'#c59489')
  }
 }
 for(let x=0;x<1280;x+=11){
  const y=132+R(h(x,31)*16);
  r(x,y,13,160-y,'#996971');r(x,y,11,160-y,'#d18c69');r(x-1,y-2,14,3,'#855663');
  if(h(x,43)>.9){r(x,y-21,6,26,'#9e6265');poly([[x-2,y-19],[x+3,y-31],[x+8,y-19]],'#645269')}
 }
 r(0,155,1280,56,'#69a8a4');
 for(let i=0;i<700;i++)r(h(i,1)*1280,156+h(i,0)*47,h(i,77)*16,1,i%3?'#b2d0ac':'#458188');
 for(let i=0;i<3;i++){
  const x=[500,714,823][i],y=[174,164,179][i],s=[13,7,19][i];
  r(x-s,y,s*2,2,plum);r(x,y-s*1.4,1,s*1.4,ink);
  poly([[x-1,y-s*1.4],[x-1,y-2],[x-s,y-2]],white);
  poly([[x+2,y-s],[x+2,y-2],[x+s*.65,y-2]],i?gold:brick)
 }
 for(let side=0;side<2;side++)for(let row=0;row<4;row++){
  const y=186+row*23;
  for(let x=side?right[y]:-12;x<(side?1280:left[y]-22);x+=21){
   const a=y-30-h(x,y)*40;
   r(x,a,29,y-a,'#845460');
   r(x,a,22,y-a,['#e78d59','#f5b573','#d97652','#ffd688'][R(h(x,row)*3)]);
   for(let i=0;i<3;i++)for(let j=a+5;j<y;j+=11){
    r(x+3+i*6,j,4,6,'#794659');r(x+3+i*6,j+6,4,1,warm)
   }
   poly([[x-3,a],[x+3,a-8],[x+20,a-8],[x+28,a]],rust);
   l(x,a-2,x+25,a-2,brick,2);r(x+3,a-11,4,8,plum);
  }
 }
}
function water(g){
 const {rect:r}=g;
 for(let y=180;y<720;y++){
  const a=left[y],b=right[y],dist=b-a;
  let col=['#70aba3','#60a9a4','#51a4a1','#38989d','#23878c','#24737f','#215e72'][Math.floor((y-180)/80)];
  r(a,y,dist,1,col);
  const wave=8*h(y,2);
  for(let x=0;x<3;x++){
   r(a,y,10+wave+12*(2-x),1,['#15294a33','#18284144','#13204055'][x]);
   r(b-wave-9-(2-x)*18,y,wave+10+(2-x)*18,1,'#19375944');
  }
  for(let j=0;j<42;j++){
   const x=a+h(j*17,y)*dist,w=h(y,j*2)*9;
   let pale=j%3===0?'#2861728c':'#9bd7bb96';
   if(Math.abs(x-540)<(25+.29*(y-180))*h(y,j+23))pale=j%2?'#ffc067cc':'#fff6b9df';
   if((x<a+62||x>b-50)&&j%3===1)pale='#f295616b';
   r(x,y,w,1,pale)
  }
 }
}
function stones(g){
 const {rect:r,line:l}=g;
 r(0,254,1280,466,'#d7a079');
 for(let y=254;y<720;y+=9){
  for(let x=y%2?-8:-20;x<1280;x+=23){
   r(x,y,22,8,['#d9a97b','#efc095','#f1c497','#e4b48a','#e8bb91'][R(h(x,y)*4)]);
   r(x+1,y,20,1,'#f5cda0');r(x+3,y+3,4+h(x,y)*8,1,'#b6775e3d')
  }
 }
 // Marble bands follow the lower calli rather than the screen axes.
 for(let x=-260;x<1300;x+=78){
  l(x,345,x+200,720,'#ba8568',3);l(x+2,345,x+202,720,'#ffe1ad',2)
 }
 for(let j=0;j<5;j++)l(0,397+j*55,480,382+j*55,'#fbe2b0',2);
 water(g);
 for(let y=194;y<720;y++){
  for(let s=0;s<2;s++){
   const a=s?right[y]:left[y],d=s?1:-1;
   r(a-3,y,8,1,ink);r(a-3+d*6,y,9,1,plum);
   r(a-4+d*12,y,10,1,'#ab684a');
   r(a-4+d*17,y,10,1,y%19?white:plum);
   r(a-5+d*23,y,11,1,y%19?warm:rust)
  }
 }
 // Local Rio, interrupted only by the two high pedestrian crossings.
 for(let x=0;x<468;x++){
  const a=rio(x);
  for(let k=-1;k<=1;k+=2){
   if(k===-1&&x>395||k===1&&x>456)continue;
   r(x,a+38*k-7,1,16,ink);r(x,a+41*k-6,1,13,'#834234');r(x,a+46*k-5,1,10,x%17?white:plum)
  }
  if(x<404)r(x,a-34,1,68,'#265a67');
  else if(x<458)r(x,a-21,1,56,'#2e7b82');
  r(x,a-19+h(x,0)*8,1,47,'#3d9393');
  for(let i=0;i<5;i++)r(x,a+h(x,i)*42-18,2+h(i,x)*7,1,i%2?'#76b9a4':'#33787c')
 }
 const sheet=PC.SpriteAtlas.createOffscreen(317,226);
 sheet.ctx.translate(-82,-407);
 smallBridges(paint(sheet.ctx));
 PC.SpriteAtlas.worldSprites.smallBridges=sheet.canvas;
 g.ctx.drawImage(sheet.canvas,82,407)
}
function smallBridges(g){
 const {rect:r,frame:f,line:l}=g;
 for(let j=0;j<2;j++){
  const m=j?336:142,a=rio(m);
  for(let s of [-1,1]){
   f(m-32,a+s*50,63,7,rust);
   for(let k=0;k<3;k++){
    const x=m+19*s-6+k*3;
    r(x,a+s*50,2,4,white)
   }
  }
  for(let s of [-1,1]){
   g.block(m-31,a+51*s,57,9,'#b87854',plum,warm,10);
  }
  for(let k=-64;k<=64;k++){
   const b=a+k,z=R(10*(1-Math.pow(k/68,2)));
   r(m-34-z,b,72,1,ink);r(m-33-z,b,70,1,k%7?rust:brick);
   r(m-33-z,b,64,1,k%7?warm:plum);
   r(m-30-z,b,60,1,k%7?'#ffd9a2':'#a65841');
   if(k%7===1)r(m-30-z,b,60,1,white);
   for(let side of [-1,1]){
    r(m+side*29-z,b,4,1,plum);
    r(m+side*29-z,b,3,1,k%6?white:rust)
   }
  }
  for(let s of [-1,1]){
   for(let k=-60;k<=60;k+=10){
    const x=m+30*s-R(10*(1-Math.pow(k/68,2)));
    f(x-2,a+k-14,5,15,warm);r(x-1,a+k-12,2,11,white);f(x-3,a+k-14,7,4,white)
   }
   for(let k=-60;k<=60;k++){
    const x=m+30*s-R(10*(1-Math.pow(k/68,2)));
    r(x-3,a+k-15,7,1,plum);r(x-2,a+k-15,4,1,white)
   }
  }
 }
}
function roof(g,x,y,w,d){
 const {poly,line:l,rect:r}=g;
 const m=R(d*.58),p=R(d*.78),j=Math.min(20,w*.22);
 poly([[x-5,y],[x+j,y-p],[x+w+j/2,y-p],[x+w+d+4,y-m],[x+w+4,y+1]],rust,ink);
 poly([[x-4,y-1],[x+j,y-p],[x+w-j/2,y-p],[x+w+3,y-1]],brick,ink);
 for(let k=0;k<p-2;k+=3){
  let a=x-2+(j+3)*k/p,b=x+w-(j*.5)*k/p;
  for(let z=a;z<b;z+=6){
   r(z,y-2-k,5,2,tiles[Math.floor(h(z,k)*5)]);r(z,y-3-k,2,1,'#ffad65')
  }
 }
 l(x+j,y-p,x+w+j/2,y-p,'#fc9b54',2);
 r(x-4,y+1,w+8,5,ink);r(x-4,y+2,w+8,2,warm);
 l(x+w+4,y+2,x+w+d+2,y-m,plum,3)
}
function palace(g,x,y,w,height,d,color,style,shop){
 const {rect:r,frame:f,poly,line:l,arch,awning,sign,cluster}=g;
 const t=y-height,dy=R(.58*d);
 poly([[x,y],[x+d,y-dy],[x+w+d+15,y-dy+10],[x+w+9,y+10],[x+8,y+8]],'#49283f55');
 g.block(x,t,w,height,color,'#9c5343',warm,d);
 for(let k=4;k<d-4;k+=10)for(let b=y-15;b>t+21;b-=27){
  const a=R(b-.58*k);
  r(x+w+k,a-11,5,12,ink);r(x+w+k,a-10,2,10,'#365361');r(x+w+k,a+2,6,2,'#ce8258')
 }
 for(let j=0;j<height/9;j++){
  r(x+1,t+9*j+1,6,8,warm);r(x+w-8,t+9*j+1,6,8,'#bd7655');
 }
 for(let j=0;j<height*.8;j++)r(x+8+h(x,j)*(w-17),t+h(j,x)*height,5,1,j%2?'#fff5ca55':'#77354133');
 const n=Math.max(2,Math.floor(w/23)),step=(w-15)/n;
 for(let row=0,b=y-4;b>t+20;row++,b-=row===1?38:37){
  const count=(style===2&&row>0)?n+1:n;
  const gap=(w-15)/count;
  if(row>0){
   r(x,b+1,w,3,plum);r(x-1,b,w+2,2,white);
   l(x+w,b,x+w+d,b-dy,'#834136',2);
  }
  for(let j=0;j<count;j++){
   const a=R(x+7+gap*(j+.5)),v=row===0?30:24;
   if(style===1&&row>0){
    f(a-6,b-24,13,24,teal,white);r(a-7,b-25,15,2,warm);
    for(let side of [-1,1]){r(a+side*8-1,b-22,4,20,'#18363f');
     for(let k=0;k<6;k++)r(a+side*8-1,b-21+k*3,3,2,'#4f7d68')}
   }else{
    arch(a,b,row?13:step-3,v,row?teal:plum,white);
    if(style===2&&row){
     poly([[a-8,b-20],[a,b-31],[a+8,b-20]],white);
     poly([[a-5,b-18],[a,b-27],[a+5,b-18]],teal)
    }
   }
   r(a,b-v+5,1,v-5,warm);r(a-5,b-12,10,1,warm);
   r(a-4,b-v+6,3,v-14,h(a,b)>.71?gold:'#57838a');
   if(!row){r(a-7,b-13,15,14,rust);r(a-6,b-12,5,11,'#c47149');r(a+1,b-12,5,11,'#ae573c')}
   if(style===3&&row===1)awning(a-8,b-28,21,7,teal);
   if(row&&(style===2||row===1)){
    r(a-gap/2,b+1,gap+1,4,plum);r(a-gap/2,b,gap+1,2,white);
    for(let k=-8;k<=8;k+=4)r(a+k,b-8,2,8,ink);
    r(a-gap/2,b-9,gap+1,2,ink);
    if(h(a,row)>.43)for(let z=-1;z<=1;z++){
     cluster(a+z*4,b-6,4,g.p.leaves,j*4+z);cluster(a+z*4,b-8,3,g.p.flowers,z)
    }
   }
  }
 }
 if(shop){
  awning(x+8,y-31,w-10,11,[brick,teal,'#bc6832',plum][style]);
  sign(x+w/2,y-42,shop,style%2?teal:plum,white)
 }
 roof(g,x,t,w,d);
 if(style===3){
  const top=t-R(d*.78);
  for(let z=0;z<4;z++)r(x+20+z*20,top-17,3,25,ink);
  r(x+15,top-18,72,5,plum);r(x+15,top-29,73,2,plum);
  for(let i=0;i<16;i++)r(x+15+i*5,top-29,2,13,ink);
  for(let j=0;j<9;j++){cluster(x+21+8*j,top-23,6,g.p.leaves,j);cluster(x+21+8*j,top-28,4,g.p.flowers,j)}
 }else{
  const cx=x+w*.74;
  f(cx,t-d-15,10,28,'#ab4e3b');r(cx+1,t-d-15,4,26,'#ffbf78');
  f(cx-2,t-d-15,14,5,warm)
 }
}
function campanile(g,x,y){
 const {rect:r,frame:f,line:l,oval:o,poly,arch}=g;
 g.block(x-28,118,56,y-118,'#c05c43',rust,white,21);
 for(let k=-21;k<23;k+=11){
  r(x+k,123,8,y-124,'#934338');r(x+k+1,124,7,y-126,'#af4637');r(x+k+8,124,3,y-125,'#f2975c')
 }
 for(let i=0;i<37;i++)r(x-26+h(i,37)*46,130+h(31,i)*(y-133),6,1,'#ffba6777');
 for(let k=0;k<6;k++)r(x+31,125+k*16,5,11,ink);
 g.block(x-32,57,64,68,'#ffdd9b','#a65c47',white,22);
 for(let j=-2;j<=2;j++){
   arch(x+12*j,98,11,34,'#473043',white);
   r(x+j*12-4,84,8,8,'#b57243');r(x+j*12-5,91,10,2,gold);r(x+j*12-1,93,3,3,white)
 }
 for(let a=0;a<3;a++)r(x+35+a*6,65-a*4,4,29,ink);
 for(let b of [58,99,124]){
  f(x-36,b,73,6,white);l(x+35,b+2,x+55,b-10,'#bb7354',5)
 }
 f(x-21,106,42,15,rust);
 for(let j=0;j<11;j++)r(x-14+j*3,114-Math.abs(j-5),4,3,gold);
 poly([[x-39,57],[x+9,8],[x+36,57]],copper,ink);poly([[x+9,8],[x+36,57],[x+57,45]],'#225068',ink);
 for(let j=-24;j<34;j+=12)l(x+9,10,x+j,55,'#6cb39c');
 r(x+9,2,2,13,ink);o(x+9,6,3,3,gold);
}
function basilica(g,x,y){
 const {rect:r,frame:f,oval:o,line:l,poly,arch}=g;
 function dome(a,base,radius,slope){
  const b=base;
  f(a-radius,b,radius*2,55,warm);
  o(a,b,radius,slope,ink);o(a,b,radius-2,slope-1,teal);
  for(let j=0;j<slope;j++){
   const dx=R((radius-1)*Math.sqrt(1-Math.pow(j/slope,2)));
   r(a-dx,b-j,dx,1,copper);r(a-dx+5,b-j,dx*.45,1,'#619895');
   for(let k=-4;k<5;k++)r(a-1+dx*k/5,b-j,2,1,k<2?'#ffe0af':'#aeaa8a');
  }
  f(a-radius-3,b,radius*2+6,6,white);
  for(let k=-radius+8;k<radius;k+=12)arch(a+k,b+31,10,23,slate,white);
  r(a-9,b-slope-12,18,14,ink);r(a-6,b-slope-13,12,16,warm);
  for(let k=-4;k<=4;k+=4)r(a+k-1,b-slope-10,2,10,ink);
  f(a-10,b-slope-14,21,4,white);o(a,b-slope-15,8,5,teal);
  r(a-1,b-slope-31,2,14,rust);r(a-5,b-slope-27,10,2,rust);
 }
 dome(x-82,y-73,39,39);dome(x+75,y-96,35,32);dome(x,y-123,73,63);
 g.block(x-107,y-94,213,94,'#d89d76',rust,white,23);
 for(let j=-2;j<=2;j++){
  const a=x+j*42,b=y-69+Math.abs(j)*7;
  o(a,b,23,26,ink);o(a,b,22,25,warm);o(a,b,19,21,white);o(a,b,16,18,'#af5543');
  o(a,b,12,15,teal);
  for(let k=0;k<6;k++)l(a,b,a+R(11*Math.cos(k*1.04)),b+R(14*Math.sin(k*1.04)),gold,2);
  o(a,b,4,5,white);arch(a,y,36,51,plum,white);
  arch(a,y,24,42,'#44283b',gold);
  r(a-8,y-32,7,32,'#965034');r(a+2,y-32,7,32,brick);
  for(let k=-1;k<2;k+=2){
   f(a+k*19-3,y-54,6,54,white);
   r(a+k*19,y-57,2,52,warm)
  }
 }
 for(let i=0;i<4;i++)r(x-115-i*3,y-3+i*3,230+6*i,3,i%2?plum:white);
 for(let k=-2;k<=2;k++){
  const a=x+k*42,b=y-96+Math.abs(k)*7;
  r(a,b-16,2,16,plum);o(a,b-10,4,4,gold)
 }
}
function houses(g){
 const {rect:r,frame:f,oval:o,poly,tree,arch,line:l,sign}=g;
 // Far-bank palazzi, reading smaller than the busy quays at the front.
 palace(g,373,225,86,74,19,'#e18c5a',1);
 palace(g,449,228,60,64,16,'#facf89',0);
 palace(g,511,206,55,45,16,'#e78e59',2);
 palace(g,579,190,76,47,14,'#feb979',1);
 palace(g,813,242,70,75,17,'#ef9051',1);
 palace(g,880,212,88,92,19,'#aa4a40',0);
 palace(g,1030,236,129,86,24,'#e38056',2);
 palace(g,1154,244,113,124,34,'#f9c880',3);
 palace(g,130,210,102,104,24,'#db7452',3);
 palace(g,26,229,113,141,28,'#ffcf86',1);
 palace(g,-33,274,82,125,28,'#c85243',2);
 palace(g,330,279,77,96,25,'#e9ad6d',0);
 // The belfry and the long market loggia form a stepped edge.
 campanile(g,276,256);
 palace(g,113,289,103,117,26,'#e7895d',0);
 palace(g,239,311,100,85,22,'#f7bd7f',2);
 palace(g,-5,353,89,166,28,'#db6a4a',3,'VINO');
 palace(g,87,346,80,95,20,'#ffd495',1,'FORNO');
 for(let j=0;j<4;j++)tree(405+j*10,273-j*4,14);
 // Gothic open loggia with marble tracery.
 g.block(194,256,171,94,'#9d5143',rust,warm,28);
 for(let j=0;j<7;j++){
  const a=206+j*24;
  arch(a,350,23,54,'#44293b',warm);arch(a,294,19,31,teal,white);
  for(let k=-1;k<2;k++)r(a+5*k,272,2,20,warm);
  r(a-11,304,3,45,white);r(a-11,299,23,3,plum);
  f(a-9,333,18,16,brick);r(a-8,334,16,4,gold);r(a-5,341,10,2,warm);
 }
 roof(g,194,256,171,31);
 for(let j=0;j<4;j++){
  const a=208+j*45;
  poly([[a-20,254],[a,231],[a+20,254]],'#ffd191',ink);arch(a,252,15,15,teal,warm)
 }
 sign(281,295,'LOGGIA',plum,white);
 // Small elevated shutters and linen over the street between roof decks.
 for(let i=0;i<=97;i++){
  const a=82+i,b=182+R(16*Math.sin(i/97*Math.PI));
  r(a,b,2,1,ink);
  if(i%15<10&&i>6&&i<86)r(a,b+1,1,i%15>3?14:11,[white,'#ef9c5a','#55a999','#d66055'][Math.floor(i/15)%4])
 }
 basilica(g,959,337);
 // Side lane, worn stairs and edge stones.
 for(let j=0;j<5;j++){
  r(807,317+j*7,49,6,'#eac495');r(807,321+j*7,49,2,'#994b3c');r(807,317+j*7,49,1,white);
 }
 // A shaded arcade under the pink palazzo on the right.
 palace(g,1161,332,132,164,34,'#cf664e',0);
 palace(g,1111,305,62,96,18,'#ffc379',1);
 palace(g,751,305,99,117,27,'#ffd183',2,'ORO');
 palace(g,797,291,58,60,14,'#cf6a53',1);
 for(let j=0;j<7;j++){
  const a=1154+j*21;
  arch(a,389,21,46,'#6a3640',white);r(a-9,340,20,5,plum);
  g.awning(a-10,345,22,9,j%2?brick:teal);
  r(a-7,361,14,16,gold);r(a-1,361,2,16,plum);r(a-10,377,20,10,rust)
 }
 roof(g,1144,337,147,24);sign(1201,348,'BAR',teal,white);
 // Carved Carnevale workshop by the west stairs.
 g.block(864,322,60,61,brick,plum,white,14);roof(g,864,322,60,19);
 f(869,342,51,36,slate);
 for(let j=0;j<3;j++){
  const a=878+j*16;
  o(a,353,6,8,j%2?gold:white);
  for(let i of [-1,1])r(a+3*i-1,351,3,3,ink);
  r(a-4,366,9,8,j===2?'#ffa477':'#ce4851')
 }
 sign(894,327,'MASCHERE',teal,white);
 for(let j=0;j<6;j++){
  r(1093,316+j*10,51,8,warm);r(1093,323+j*10,51,3,plum);r(1093,316+j*10,51,2,white);
 }
 for(let j=0;j<3;j++){tree(1077+j*3,391-j*26,13)}
 // Clock on the palace facade.
 o(1212,224,19,19,ink);o(1212,224,17,17,gold);o(1212,224,15,15,white);
 for(let j=0;j<12;j++)o(1212+R(Math.cos(j*.5236)*13),224+R(Math.sin(j*.5236)*13),1,1,plum);
 l(1212,224,1207,214,ink,2);l(1212,224,1222,218,ink,2);
}
function bridge(g){
 const {rect:r,frame:f,arch,oval:o,poly,line:l}=g;
 // Lower rim of the sixteen-foot-deep stone vault.
 for(let x=316;x<=853;x++){
  const a=x-585,t=deck(x),b=R(477-86*Math.sqrt(Math.max(0,1-(a/180)**2)));
  const y=b-(x<406?R((406-x)*.29):x>765?R((x-765)*.51):0);
  r(x,t+6,1,Math.max(1,y-t-5),'#d2956e');
  r(x,t+31,1,Math.max(1,y-t-32),'#b87557');
  if(Math.abs(a)<180){
   const thickness=Math.min(22,480-b);
   r(x,b,1,thickness,ink);r(x,b,1,thickness-3,'#583746');
   r(x,b-14,1,15,x%13?warm:plum);
   r(x,b-14,1,3,white);r(x,b-3,1,4,white)
  }
  r(x,t-24,1,45,x%8?'#dfa775':'#a9644a');
  if(x%8===1)r(x,t-22,1,43,white);
  r(x,t+18,1,9,plum);
  r(x,t+18,1,6,white);
  r(x,t+6,1,11,x%7<3?warm:'#a26049');
  r(x,t+4,1,4,white);r(x,t+8,1,1,plum)
 }
 // Retaining walls to the waterline, carried into the two landings.
 for(let s of [-1,1]){
  for(let i=0;i<=75;i++){
   const x=s===-1?405-i:765+i,y=deck(x)+27,b=479-R((s<0?.33:.52)*i);
   r(x,y,1,b-y,'#bb704f');r(x,b-3,1,5,plum);
   for(let j=0;j<6;j++)if(y+j*7<b-5){
    r(x,y+j*7,1,1,'#efbe83');
    if((i+9*(j%2))%16===0)r(x,y+1+j*7,1,4,'#854738')
   }
  }
 }
 // Arcade of tiny merchant shops up the ramp.
 for(let side of [-1,1]){
  for(let j=0;j<6;j++){
   const a=585+side*(68+j*33),b=deck(a)-20;
   f(a-17,b-57,35,57,warm);arch(a,b,29,51,slate,white);
   arch(a,b,24,45,ink,'#965740');
   for(let i=-1;i<=1;i++){
    const z=a+i*7;
    r(z-3,b-28,6,18,j%2?'#c95d45':'#2d7b76');r(z-2,b-26,4,9,i===0?'#ffe388':'#ef963d')
   }
   f(a-13,b-10,27,10,'#944130');r(a-13,b-8,27,2,warm);r(a-17,b-39,3,42,white);
   for(let i=-16;i<=16;i++){
    const bottom=deck(a+i)-16;
    r(a+i,b-7,1,15,warm);r(a+i,bottom,1,3,plum);
    const roofY=deck(a+i)-80;
    r(a+i,roofY,1,11,i%5?brick:rust);
    r(a+i,roofY+9,1,6,white);r(a+i,roofY+15,1,2,plum);
   }
  }
 }
 // Central pediment and molded marble arch.
 g.block(535,237,100,88,white,'#a56c54',warm,18);
 arch(585,325,76,80,slate,warm);
 arch(585,325,62,72,'#b3c9a6',white);
 for(let i=-2;i<=2;i++){
  const a=585+i*11,b=300+R(5*Math.cos(i*6));
  f(a-5,b-8,11,23,brick);r(a-4,b-6,7,12,'#843e33');r(a-4,b-5,5,9,gold)
 }
 f(551,318,69,7,warm);
 for(let a of [537,545,620,628]){
  f(a,244,6,80,warm);r(a+1,245,2,78,white);f(a-1,240,8,6,white);f(a-1,317,8,9,white);
 }
 poly([[526,238],[585,201],[642,238]],white,ink);
 poly([[537,234],[585,206],[632,234]],warm,rust);
 poly([[585,201],[603,191],[660,228],[642,238]],brick,plum);
 o(585,224,8,8,plum);o(585,224,6,6,white);
 // Carved through-view of the upper canal, shaded vault and rear rail.
 for(let dx=-25;dx<=25;dx++){
  const top=R(285-Math.sqrt(625-dx*dx));
  g.ctx.clearRect(585+dx,top,1,318-top);
  r(585+dx,top,1,6,dx>0?'#824f43':plum);
  r(585+dx,top+6,1,2,'#bb7755');
  r(585+dx,307,1,3,warm);r(585+dx,310,1,9,dx%6?plum:white);
 }
 for(let i=-50;i<=50;i++){
  r(585+i,322,1,8+Math.ceil(Math.abs(i)*.32),warm);r(585+i,328,1,1+Math.ceil(Math.abs(i)*.315),i%7?white:plum)
 }r(536,323,100,6,plum);r(536,324,100,2,warm);
 for(let s of [-1,1]){
  for(let j=0;j<6;j++){
   const a=585+s*(68+j*33),b=deck(a)-20;
   for(let i=-1;i<=1;i++){
    const k=a+7*i;
    f(k-2,b-22,6,10,((i+j)%2)?gold:'#e56e48');
    o(k,b-24,3,3,white);r(k-2,b-25,4,1,ink);
   }
   f(a-9,b-40,20,7,j%2?teal:brick);r(a-5,b-37,10,1,gold)
  }
 }
 for(let s of [-1,1])l(585,328,585+255*s,deck(585+255*s)-19,white,3)
}
function districts(g){
 const {rect:r,frame:f,block,oval:o,sign,line:l,poly,cluster}=g;
 const dusk='#48284255';
 // Herringbone inlays and the shadow of the loggia across the square.
 poly([[0,351],[312,349],[341,375],[185,375],[185,383],[90,378],[77,372],[0,372]],dusk);
 for(let i=0;i<8;i++)poly([[193+i*18,351],[202+i*18,351],[226+i*18,379],[217+i*18,379]],'#44264444');
 for(let i=0;i<8;i++){
  const x=198+i*15;
  l(x,383,x+43,406,'#b17b5e',2);l(x,383,x-43,406,'#ffe0a5',2)
 }
 for(let i=0;i<4;i++)l(13,459-i*5,277,442-i*5,i%2?'#fff0c1':'#a76a50',2);
 poly([[912,342],[1103,342],[1131,375],[963,367],[937,390],[866,388],[880,375]],dusk);
 poly([[1144,386],[1279,386],[1279,409],[1164,405]],dusk);
 for(let j=0;j<4;j++)l(904+4*j,401,1152+4*j,538,j%2?'#ffcf86':'#9f5d42',2);
 for(let j=0;j<2;j++)l(1165,378+j*5,948,514+j*5,j?'#ffcf86':'#a46f53',3);
 // Zoom-readable stepped doors opening in the market loggia.
 for(let j=0;j<7;j++){
  const a=206+j*24;
  r(a-8,319,17,12,'#562e39');r(a-9,331,19,4,white);
  for(let k=0;k<4;k++)o(a-6+k*4,329-h(j,k)*3,2,2,[gold,'#cc5033','#82a84a',white][(k+j)%4]);
  if(j%2===0){
   f(a-5,311,10,10,'#e8ab61');r(a-5,310,10,3,ink);r(a-3,315,1,1,ink);r(a+2,315,1,1,ink);
   r(a-5,321,11,5,'#399389')
  }
 }
 r(193,351,135,3,white);r(193,354,134,2,'#96533a');
 for(let j=0;j<4;j++){
  const x=18+j*20;
  r(x,315,1,24,ink);o(x,328,5,4,gold);o(x,327,3,3,white)
 }
 // Bronze lion in a shallow relief on the clock tower.
 for(let s of [-1,1])for(let j=0;j<4;j++){
  const a=276+s*(8+j*2);
  l(a,114,a+s*(7-j),108+j,gold,2)
 }
 o(276,112,6,5,brick);f(273,109,7,7,gold);r(273,111,7,1,plum);r(275,113,3,2,plum);
 // Two ornate cistern drains in the eastern court.
 for(const [x,y] of [[938,527],[1094,409],[210,451],[172,677]]){
  o(x,y,14,6,'#8a4b42');o(x,y-1,12,5,white);o(x,y-1,9,4,slate);
  for(let dx=-6;dx<=6;dx+=3)r(x+dx,y-3,1,5,warm)
 }
 // Frames for the five carved portals, each with a different mosaic.
 for(let j=-2;j<=2;j++){
  const x=959+j*42;
  if(j<0)continue;
  if(j===0){
   g.arch(x,337,32,67,plum,white);
   g.arch(x,337,25,59,teal,gold);
   for(let i=0;i<6;i++)r(x-11+i*4,294,2,43,'#90523c');
   r(x-1,295,2,42,ink);r(x-11,311,23,3,gold);r(x-11,323,23,3,gold);
   poly([[x-21,291],[x,261],[x+21,291]],warm,plum);poly([[x-15,288],[x,266],[x+15,288]],white,plum);
   o(x,281,5,5,teal);
  }else{
   const a=Math.abs(j)===1?'#cf593e':'#195d69';
   for(let i=0;i<7;i++)r(x-14+i*4,293+Math.pow(i-3,2),4,3,i%2?a:gold);
   f(x-7,315,14,20,a);r(x-1,316,2,20,white);r(x-6,324,12,2,white);
  }
 }
 // Rough stone faces around the central span.
 for(let i=-4;i<=4;i++){
  const a=585+i*9;
  const z=R(389+6*Math.abs(i)/4);
  l(a,z-8,a+R(i*.4),z,warm);
 }
 // Canary-yellow pier bollard and induction ropes along the landing.
 for(let j=0;j<3;j++){
  const a=1013+j*27;
  f(a,564,5,13,'#b35835');r(a+1,564,3,3,warm);
  if(j!==2)for(let k=0;k<27;k++)r(a+3+k,566+3*Math.sin(k/27*Math.PI),1,2,plum)
 }
 // Anchored barca and oars along the lower quay.
 for(let i=-54;i<=54;i++){
  const a=R(698-Math.pow(i/54,2)*7),x=338+i;
  r(x,a,1,12,ink);r(x,a+1,1,4,'#b23e34');r(x,a+6,1,3,warm)
 }
 for(let j=-2;j<=2;j++)r(335+j*17,694,5,9,'#864730');
 l(303,699,381,687,ink,3);l(304,698,377,687,'#eebb72',2)
}

function details(g){
 const {rect:r,frame:f,oval:o,poly,line:l,sign,tree,cluster}=g;
 // Striped piles, each at its own waterline.
 for(let [x,y,a,b] of [[475,294,435,280],[704,252,747,257],[474,500,418,505],[553,575,516,604],[594,642,505,681],[881,533,843,485],[935,700,992,690],[560,697,505,681]]){
  if(x<left[y]||x>right[y])continue;
  for(let j=0;j<17;j++){
   const k=x+R(h(j,x)*7)-3;
   r(k-4,y+j*2,8,2,j%4===0?'#ffe09e80':'#1927429e')
  }
  o(x,y,14,5,ink);o(x,y,12,4,'#79b3ad');o(x,y,10,3,teal);
  f(x-5,y-51,11,52,white);
  for(let j=0;j<4;j++)l(x-4,y-6-j*11,x+4,y-11-j*11,x<600?brick:teal,3);
  r(x+2,y-49,3,48,'#39203c77');f(x-6,y-53,13,6,plum);o(x,y-54,5,4,gold);
  r(x-5,y-9,11,10,plum);r(x-3,y-9,4,9,'#99653d');r(x-5,y-1,11,2,ink);
  for(let j=0;j<=96;j++){
   const d=j/96,y0=y-(y<320?30:28);
   const px=R(x+(a-x)*d),py=R(y0+(b-y0-7)*d+13*Math.sin(d*Math.PI));
   r(px,py,1,3,plum);r(px,py,1,1,warm)
  }
  for(let j=0;j<3;j++)r(x-6,y-32+j*3,12,3,j%2?gold:plum)
 }
 // Floating ACTV stop with sheltered waiting area and gangway.
 poly([[928,586],[1001,574],[1025,589],[1025,621],[939,646],[925,635]],ink,ink);
 for(let j=0;j<16;j++)r(928,585+3*j,83,2,j%2?'#9a6b53':'#c48961');
 g.block(917,556,91,40,'#e3dfcb','#895541',white,11);
 for(let j=0;j<6;j++){f(920+14*j,569,13,20,slate);r(921+14*j,570,4,16,'#70a29e')}
 f(913,555,99,14,gold);sign(965,557,'RIALTO',gold,ink);
 for(let x of [920,1003]){f(x,541,5,61,slate);r(x,544,5,3,white)}
 g.block(937,618,78,17,'#70443b',ink,warm,8);r(938,621,76,4,gold);
 for(let j=0;j<6;j++){o(944+j*13,631,5,6,ink);o(944+j*13,631,2,3,'#9f7752')}
 // Lower east boat repair yard.
 g.block(1108,554,172,95,'#ac6042',plum,white,23);
 for(let i=0;i<36;i++)r(1110+i*5,560,1,83,'#59343a');
 roof(g,1108,554,172,29);
 for(let i=0;i<3;i++){
  const a=1118+i*53;
  f(a,573,46,59,plum);f(a+4,576,38,54,ink);
  for(let j=0;j<4;j++)r(a+6+j*9,580,6,12,j%2?teal:gold);
  for(let z=0;z<3;z++)r(a+4,601+z*9,36,4,'#815340')
 }
 sign(1196,557,'SQUERO',teal,white);
 for(let x of [1145,1230]){l(x,618,x+9,649,ink,4);l(x+10,618,x-2,647,warm,3)}
 for(let k=-73;k<=73;k++){
  let y=622-R(16*Math.pow(k/73,4));
  r(1186+k,y,1,13,ink);r(1186+k,y+2,1,2,gold);r(1186+k,y+7,1,2,brick)
 }
 f(1255,594,5,24,warm);
 for(let j=0;j<4;j++)tree(1275-j*16,729-j*2,8);
 // Broad cast shadow from the squero and arcades, wine-dark in the golden light.
 poly([[1107,650],[1280,650],[1280,671],[1140,668]],'#56304947');
 poly([[0,637],[98,647],[116,667],[17,666]],'#56304935');
 for(let j=0;j<5;j++){
  l(4+j*75,667,7+j*75,673,'#fcdda6',2);
  l(12+j*75,665,15+j*75,671,'#fcdda6',2)
 }
 // A low strip of greenery by the glassworker's bench.
 for(let j=0;j<8;j++)cluster(16+j*14,678,9,g.p.leaves,j+100);
 // Mooring bollards follow both quays.
 for(const [a,b] of [[418,505],[516,604],[505,681],[924,577],[992,690],[843,485],[375,377],[772,391]]){
  o(a,b,5,3,ink);r(a-3,b-10,7,10,'#644053');o(a,b-9,5,2,plum);o(a,b-11,4,2,warm)
 }
}
PC.SceneComposer.defineBackdrop('venice',scene=>{
 scene.pass(1,'Venetian lagoon, winding Canal Grande and side canal',ctx=>{
  const g=paint(ctx);lagoon(g);stones(g)
 });
 scene.pass(2,'Palazzi, church, loggia and Rialto',ctx=>{
  houses(paint(ctx));
  const sprite=PC.SpriteAtlas.createOffscreen(550,307);
  sprite.ctx.translate(-310,-184);bridge(paint(sprite.ctx));
  PC.SpriteAtlas.worldSprites.rialto=sprite.canvas;
  ctx.drawImage(sprite.canvas,310,184)
 });
 scene.pass(3,'Floating jetty and boat repair yard',ctx=>{details(paint(ctx));districts(paint(ctx))});
});
})(window.PixelCity);
