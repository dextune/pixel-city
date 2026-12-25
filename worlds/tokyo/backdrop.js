(function(PC){
 'use strict';
 const W=PC.Worlds.tokyo,H=PC.MathUtils.hash2D,R=Math.round;
 const ink='#15142e',navy='#272144',wine='#62253e',red='#c33339',verm='#ff6041',gold='#ffb957',light='#ffebad',ice='#a8f1fb';
 function blend(a,b,t){
   return '#'+[1,3,5].map(i=>R(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
 }
 function field(g,y,h,ramp){
   for(let i=0;i<h;i+=3){
    const u=i/h*(ramp.length-1),j=Math.floor(u);
    const c=blend(ramp[j],ramp[j+1],u-j);
    g.rect(0,y+i,1280,3,c);
    for(let x=0;x<1280;x+=4)g.rect(x+i%4,y+i-1,2,1,c);
   }
 }
 function sky(g){
   const {rect:r,oval:o,line:l}=g;
   field(g,0,285,['#0b1032','#1c2052','#493373','#915184','#ed817c','#ffbc86']);
   for(let i=0;i<530;i++){
     const x=1280*H(i,12),y=151*H(i,17),c=i%6?'#cca3e078':'#fff5ce';
     r(x,y,1,1,c);
     if(i%21===0){r(x-2,y,5,1,'#ffffce88');r(x,y-2,1,5,'#ffffce88')}
   }
   for(let k=0;k<49;k++){
     const x=H(1,k)*1510-150,y=H(k,4)*142+82;
     for(let j=0;j<17;j++){
      const a=x+j*8,b=y+H(j,k)*11-.038*j*j;
      r(a,b,H(j,k)*107+3,1+H(k,j)*3,y>177?'#ffbea12b':'#ec80b41b');
     }
   }
   }
 function skyline(g){
   const {rect:r,oval:o}=g;
   for(let pass=0;pass<3;pass++){
    for(let x=-5;x<1290;){
     const w=R(8+H(x,9)*(pass+1)*12),y=R(193+pass*22+H(x,4)*37-42*Math.pow(H(x,3),5));
     const a=['#91537a','#603967','#34254f'][pass],b=['#b66783','#814471','#523366'][pass];
     r(x,y,w,275-y,a);r(x,y,w*.26,270-y,b);r(x+2,y-4,w/2,4,b);
     if(x%3===1)r(x+w/3,y-10,1,8,a);
     for(let i=x+2;i<x+w-2;i+=4)for(let j=y+3;j<264;j+=5)
       if(H(i,j)>.58)r(i,j,2,2,H(j,i)>.66?'#ffb26e':'#bf829f');
     x+=w+R(H(x,1)*3);
    }
   }
   // Higashi-Komagata and Oshiage, with a lit crown and the amber brewery.
   for(const [x,y,w,c] of [[420,145,36,'#41315d'],[480,168,31,'#603756'],[692,136,46,'#2f2a56'],[743,175,39,'#53375a'],[980,157,42,'#33335f'],[1127,129,60,'#a15144'],[1225,155,43,'#353559']]){
    g.block(x,y,w,267-y,c,navy,'#cc94a2',9);
    g.frame(x+5,y-7,w-10,8,navy);
    r(x+8,y-5,w-16,2,x===1127?light:'#f291a1');
    for(let v=y+3;v<256;v+=6){
     r(x+1,v,w-2,3,x===1127?'#ffa449':'#222546');
     for(let u=x+2;u<x+w-3;u+=5)if(H(v,u)>.43)r(u,v,4,2,x===1127?light:H(u,v)>.6?'#fcac91':'#87a8dc');
    }
    for(let u=x+2;u<x+w-2;u+=10)r(u,y,1,256-y,x===1127?'#ffd877':'#a57cb1');
    if(x===1127)for(let i=0;i<8;i++)o(x+4+i*7,y-5,6,8+R(2*H(i,2)),light);
   }
   r(0,260,1280,16,ink);
   for(let i=0;i<340;i++)r(H(i,18)*1280,262+H(7,i)*6,2+H(i,8)*6,2,i%3?gold:ice);
 }
 function terrain(g,C){
   const {rect:r,poly:p,line:l}=g;
   field(g,272,448,['#593769','#2d3262','#102552','#152752']);
   const colors=['#7360aa','#2184af','#9edffa','#ff8058','#f14c73','#ffcf75','#cb79cb'];
   for(let i=0;i<42;i++){
    const x=570+i*18+15*H(i,8),h=(C.shore(x)-269)*(.24+.75*H(i,8)),c=colors[i%7];
    for(let j=0;j<h*1.7;j++){
      const a=H(j,i);
      r(x+(H(i,j)-.5)*(9+26*a),271+h*a,1+H(j,i+1)*11,1,c+(a>.6?'55':'a5'));
    }
   }
   for(let j=0;j<3500;j++)r(530+H(j,11)*750,272+H(j,9)*304,2+H(j,6)*18,1,j%3?'#070e355f':'#ee99cc39');
   // Granite terrace with a raised irregular stone edge and oblique kerb.
   for(let x=0;x<1280;x++){
    const y=Math.max(273,C.shore(x));
    r(x,y,1,720-y,'#312643');r(x,y,1,3,'#c08177');r(x,y+6,1,4,'#71506a');
   }
   for(let y=284;y<720;y+=9)for(let x=-(y%2)*11;x<1280;x+=22){
    if(y<C.shore(x+22)+12)continue;
    const c=['#664b65','#634862','#61465e','#684e66','#59415c'][Math.floor(H(x,y)*5)];
    r(x,y,21,8,c);r(x,y,20,1,'#a4717555');r(x+1,y+4,11,1,'#ffb9700c');
   }
   for(const [x,w] of [[153,61],[525,67],[333,109]]){
    r(x,320,w,248,'#97666c');
    for(let y=320;y<566;y+=10){
     r(x,y,w,1,'#5c3a54');r(x,y+1,w,1,'#bf8073');r(x+(y%20?15:35),y,1,10,'#653d50');
    }
    for(const a of [x,x+w]){r(a,320,3,248,navy);r(a,320,1,248,gold)}
   }
   for(let x=700;x<1280;x++){
    const y=C.road(x);r(x,y-4,1,9,ink);r(x,y-4,1,2,'#ffb575');r(x,y+3,1,75,'#262639');
    r(x,y+7,1,1,'#b68682');if(x%50<25)r(x,y+36,1,2,'#ffc57d');
    r(x,y+69,1,2,'#d5b6ab');r(x,y+73,1,49,'#764d62');
    if(x>994&&x<1056&&x%9<6){r(x,y+10,1,56,'#dbb3a3');r(x,y+75,1,8,'#ac786e')}
   }
 }
 function tower({rect:r,line:l,oval:o,frame:f}){
   const x=866;
   r(x-2,9,4,84,ink);r(x-1,10,2,60,light);
   for(let y=18;y<62;y+=5)r(x-2,y,4,2,'#ef8e94');
   f(x-4,39,9,39,ice);
   for(let y=39;y<75;y+=4)r(x-3,y,7,2,'#4760a5');
   const width=y=>R(4+16*((y-61)/192)**2);
   for(let y=61;y<258;y++){
     const a=width(y);
     r(x-a-1,y,a*2+3,1,ink);r(x-a,y,a*2,1,'#283775');r(x-a+1,y,a-2,1,'#416cb2');
     r(x-1,y,3,1,ice);r(x-a,y,1,1,'#d7e2fc');r(x+a,y,1,1,'#93a5eb');
   }
   for(let y=62;y<249;y+=8){
    const a=width(y),b=width(y+8);
    for(const d of [-1,1]){
     l(x+d*a,y,x+d*2,y+8,'#8fd9fa');l(x+d*2,y,x+d*b,y+8,d<0?ice:'#8596ce');
     l(x+d*R(a*.57),y,x+d*R(b*.57),y+8,'#b4dbfb');
    }
    r(x-a,y,a*2,1,'#8ebdec');
   }
   for(const [y,w,h] of [[78,10,12],[115,16,18]]){
    o(x,y,w+1,3,ink);o(x,y,w,2,ice);
    for(let j=0;j<h;j++){
     const a=w-Math.floor(j*j*.028);
     r(x-a-1,y+j,a*2+3,1,ink);
     r(x-a,y+j,a*2+1,1,j<2?light:j<5?'#282859':j<7?'#95f9fd':'#6da8e0');
     r(x-a,y+j,4,1,'#fff2d9');
    }
    for(let j=-w+1;j<w;j+=3)r(x+j,y+2,1,3,gold);
    l(x-w+1,y+7,x+w-1,y+3,ice);r(x-w+2,y+8,2*w-4,1,navy);
   }
   for(let i=0;i<7;i++)gBase(i);
   function gBase(i){const a=x-53+i*14;f(a,239+3*(i%3),17,23,navy);for(let j=0;j<4;j++)r(a+2,245+j*4,12,1,j===0?ice:gold)}
 }
 // Each roof has a saddle, tile ribs, ridge caps and an exposed bracket course.
 function roof(g,x,y,w,h,span,teal=false){
   const {rect:r,line:l,oval:o}=g;
   const a=w/2,b=span/2;
   for(let d=-a;d<=a;d++){
     const t=Math.abs(d)/a,v=Math.max(0,(Math.abs(d)-b)/(a-b));
     const top=y+R(h*.76*(1-(1-v)**1.8)),end=y+h-R(.24*h*t**4);
     r(x+d,top,1,end-top+6,ink);
     r(x+d,top+1,1,end-top,teal?'#18506a':'#303058');
     r(x+d,top+1,1,Math.max(1,R((end-top)*.47)),teal?'#337888':'#51487a');
     r(x+d,end+1,1,2,t>.94?gold:'#b693a3');
     r(x+d,end+4,1,2,red);
     if(d%4===0){r(x+d,end+1,2,2,ice);r(x+d,end+5,2,3,gold)}
   }
   for(let d=-a+5;d<=a-5;d+=5){
    const t=d/a,top=y+1,end=y+h-R(.24*h*t**4)-2;
    const start=x+t*b;
    l(start,top,x+d,end,navy);l(start+1,top,x+d+1,end,teal?'#60a2a7':'#786a94');
   }
   for(const d of [-1,1]){
    let last=y;
    for(let i=b;i<=a;i++){
      const v=(i-b)/(a-b),u=y+R(h*.76*(1-(1-v)**1.8));
      l(x+(i-1)*d,last,x+i*d,u,ink,4);l(x+(i-1)*d,last,x+i*d,u,'#b69aa6',2);last=u;
    }
    r(x+a*d-1,last-4,4,6,ink);r(x+a*d,last-4,2,4,gold);
    o(x+b*d,y-2,4,5,ink);o(x+b*d,y-3,2,3,gold);
    r(x+a*d,last+9,1,8,ink);r(x+a*d-2,last+14,5,3,gold);
   }
   g.frame(x-b-1,y-4,span+3,6,'#605a7f');r(x-b,y-3,span,1,light);
 }
 function col(g,x,y,h,w=9){
  const {rect:r,frame:f}=g;
  f(x-w/2,y,w,h,wine);r(x-w/2+1,y+1,w*.57,h-2,red);r(x-w/2+2,y+2,1,h-4,'#ff8852');
  f(x-w/2-2,y+h-6,w+4,7,navy);r(x-w/2,y+h-5,w,2,gold);
  for(let j=0;j<3;j++){const a=w/2+3*j;f(x-a,y-j*4,2*a,5,verm);r(x-a+2,y+1-j*4,3,2,light)}
 }
 function temple(g){
  const {rect:r,frame:f,oval:o,line:l}=g;
  // Five roofs and the golden sorin.
  const x=100;
  f(x-2,17,5,72,gold);o(x,16,2,4,light);o(x,23,4,4,gold);
  for(let i=0;i<9;i++){o(x,31+i*4,4+R(i*.42),2,wine);o(x,30+i*4,4+R(i*.42),1,light)}
  for(let j=0;j<=4;j++){
    const y=68+j*43,w=118+j*16,b=29+j*6;
    g.poly([[x+b-4,y+21],[x+b+12,y+14],[x+b+12,y+54],[x+b-4,y+65]],wine,ink);
    for(let n=0;n<3;n++)r(x+b+n*4,y+29,2,30-n*2,red);
    f(x-b,y+16,2*b,58,wine);
    for(let i=-b+3;i<b-4;i+=8){r(x+i,y+22,5,31,light);r(x+i+2,y+22,1,31,'#dc7652')}
    for(const k of [-1,-.5,0,.5,1])col(g,x+k*b,y+37,29,6);
    for(let i=-b-10;i<b+12;i+=7)r(x+i,y+48,3,10,verm);
    for(const dy of [49,55]){f(x-b-12,y+dy,2*b+24,5,red);r(x-b-11,y+dy,2*b+22,1,gold)}
    roof(g,x,y,w,31,16+j*4,true);
  }
  // Main worship hall, clerestory above the outer aisle.
  g.poly([[414,199],[450,186],[450,286],[415,304]],wine,ink);
  for(let j=0;j<6;j++){const a=424+j*4;r(a,229-j*2,3,64,red);r(a,230-j*2,1,61,ink)}
  f(208,205,216,98,wine);
  for(let i=0;i<7;i++){
    const a=211+i*30;
    f(a,240,29,57,'#521734');r(a+4,252,20,40,'#fb8a41');
    for(let j=0;j<5;j++)r(a+4+j*4,252,2,40,wine);
    for(let j=0;j<6;j++)r(a,255+j*7,27,1,wine);
    col(g,a,245,55);
  }
  col(g,420,245,55);
  f(182,285,263,23,red);
  for(let a=184;a<444;a+=8){r(a,286,3,22,wine);r(a,286,2,18,verm);r(a,285,3,2,gold)}
  for(const y of [287,298,304])r(182,y,263,2,gold);
  for(let i=0;i<7;i++){r(190-3*i,306+3*i,248+6*i,3,'#56405b');r(190-3*i,306+3*i,248+6*i,1,'#d59e8d')}
  roof(g,315,196,304,49,194);roof(g,315,131,282,77,148);
  f(278,252,74,44,ink);
  for(let k=0;k<8;k++)r(280+9*k,254,6,16,k%2?red:'#99233d');
  for(const a of [277,351])col(g,a,242,60,13);
  for(let j=0;j<7;j++){r(261-j*2,296+j*4,106+4*j,4,'#73546c');r(261-j*2,296+j*4,106+4*j,1,'#eab78f')}
  roof(g,315,216,142,34,43,true);
  for(let i=0;i<3;i++){const a=295+i*20;o(a,275,8,13,ink);o(a,274,7,11,red);r(a-3,266,3,15,gold);r(a+1,268,2,11,ink)}
  for(const a of [52,116,464,510,553]){f(a,300,6,18,red);f(a-5,287,16,16,light);roof(g,a+3,278,28,9,6)}
 }
 function bridge(g){
  const {rect:r,line:l,frame:f}=g;
  for(let j=0;j<4;j++){
   const x=762+152*j;
   for(let i=0;i<=152;i++){
    const h=R(29*((i-76)/76)**2);
    r(x+i,333,1,13+h,ink);r(x+i,335,1,9+h,wine);r(x+i,337+h,1,4,verm);
    if(i%10<2)r(x+i,334,1,h+3,red);
   }
   f(x-10,346,20,39,'#4a3653');r(x-8,352,7,30,'#a15c68');f(x-15,379,30,9,navy);
   f(x-12,345,24,8,'#985560');
   for(let i=0;i<11;i++)r(x-9,388+i*3,18-i,1,i%2?wine:'#b55260');
  }
  f(752,324,538,11,red);r(754,325,529,2,'#ffa154');
  for(let x=754;x<1280;x+=6)r(x,314,2,13,red);
  r(752,314,529,2,verm);r(752,320,529,1,red);
  for(let x=762;x<1280;x+=76){
   f(x-2,296,5,30,navy);f(x-4,295,9,9,light);r(x-3,294,7,1,gold);
   g.oval(x,299,10,10,'#ffe68130');
  }
 }
 function truss(g){
  const {rect:r,frame:f,line:l}=g;
  for(let x=600;x<1280;x+=136){
   f(x,284,15,25,'#573957');f(x-3,302,22,7,navy);
   for(let j=0;j<4;j++){
    const a=x+j*34;
    l(a,282,a+17,259,ink,3);l(a+17,259,a+34,282,ink,3);
    l(a,282,a+17,259,'#82759b');l(a+17,259,a+34,282,'#82759b');
   }
  }
  f(598,282,692,6,navy);r(599,283,690,1,ice);r(600,259,680,2,ink);
 }
 function trees(g,x,y,s){
   const {rect:r,oval:o,line:l}=g;
   g.frame(x-4,y-s,9,s,wine);l(x-2,y-6,x-2,y-s,verm);
   const leaf=['#101c37','#112844','#164354','#236158','#477656','#98a853'];
   for(let i=0;i<30;i++){
    const a=R(x+(H(i,x)-.5)*s*1.3),b=R(y-s*.5-H(x,i)*s*.55+Math.abs(x-a)*.35),w=R(s*(.1+.16*H(i,a)));
    o(a,b,w,w-1,leaf[0]);o(a-1,b-3,w-1,w-2,leaf[1]);
    for(let k=0;k<45;k++){
     const u=H(a,k)*2-1,v=H(b,k)*2-1;if(u*u+v*v>1)continue;
     r(a+u*w,b-4+v*w,2+H(k,x)*4,2+H(k,a)*3,leaf[Math.min(5,Math.floor(2.3-v*1.9-u*.6+H(k,i)))]);
    }
   }
 }
 function eastBank(g){
   const {rect:r,line:l,frame:f,oval:o,poly:p}=g;
   // The alternating bands resolve into four splayed legs below the main deck.
   const x=1062,cream='#fff4ce',hot='#ff6530',rim='#ffab4d',shadow='#ac2a32';
   for(let i=0;i<6;i++)o(x,142,19+i*5,42+i*8,'#ff5c3607');
   r(x-1,44,3,53,ink);
   for(let j=0;j<8;j++)r(x-1,44+6*j,3,6,j%2?cream:hot);
   for(let i=0;i<4;i++)f(x-3,74+i*5,7,4,i%2?cream:hot);
   const levels=[[90,3],[99,4],[108,4],[116,5],[126,6],[137,7],[149,9],[160,11],[174,13],[187,16],[200,20],[212,25],[223,31],[233,38],[247,49]];
   for(let i=1;i<levels.length;i++){
    const [y,w]=levels[i-1],[v,b]=levels[i],c=i===1||i===4||i===5||i===8?cream:hot;
    const u=Math.max(-w,w-14),z=Math.max(-b,b-15);
    for(const d of [-1,1]){
     const a=x+w*d,h=x+b*d,j=x+u*d,k=x+z*d;
     p([[a,y],[h,v],[k,v],[j,y]],'#8b243d95');
     l(a,y,h,v,ink,4);l(a,y,h,v,c,3);l(a,y,h,v,c===cream?cream:rim);
     l(a,y,k,v,c);l(j,y,h,v,c);l(j,y,k,v,c,2);l(j,y,a,y,c);
     r(a-1,y,3,2,cream);
    }
   }
   for(let i=-29;i<=29;i++){
     const y=211+Math.round(i*i*.033);
     r(x+i,y,1,3,hot);r(x+i,y+3,1,1,rim);
     if(i%4===0)r(x+i,y,1,1,cream);
   }
   for(const [y,w,h] of [[97,8,8],[164,21,15]]){
    f(x-w,y,2*w+1,h,shadow);r(x-w+1,y+1,2*w-1,2,rim);
    for(let j=-w+2;j<w-1;j+=3)r(x+j,y+3,2,h-5,cream);
    r(x-w,y+h-2,w*2,2,hot);
    if(w>10){r(x-w,y+7,w*2,2,shadow);f(x-16,y+h,33,4,hot);r(x-14,y+h+1,29,1,cream)}
   }
   f(x-30,233,60,24,'#66324a');r(x-29,234,58,2,rim);
   for(let i=0;i<8;i++)r(x-26+7*i,239,5,7,light);
   // A dark foreground line of trees allows both illuminated towers to stand clear.
   for(let a=705;a<1300;a+=13)trees(g,a,260,14+R(14*H(a,4)));
   f(706,253,580,9,navy);r(708,255,573,1,'#b989ad');
   for(let a=720;a<1290;a+=32){
    r(a,242,2,12,ink);o(a,243,7,7,'#ffa43742');r(a-1,241,4,4,light);r(a+5,258,21,1,gold);
   }
 }
 function structures(g,C){
   tower(g);eastBank(g);
   truss(g);bridge(g);station(g);precinct(g);
 }
 function precinct(g){
   for(let x=4;x<548;x+=34)trees(g,x,301,46+R(48*H(1,x)));
   temple(g);
   for(const [x,y,s] of [[11,325,75],[153,320,61],[196,323,38],[423,315,44],[473,309,71],[529,299,37]])trees(g,x,y,s);
 }
 function station(g){
   const {rect:r,frame:f,line:l,poly:p,oval:o}=g;
   // Project the pier into the Sumida, under the red bridge.
   p([[537,287],[690,287],[780,341],[780,384],[530,307]],'#423452',ink);
   for(let x=545;x<779;x++){
    const y=R(298+.345*(x-545));r(x,y-14,1,21,'#684861');r(x,y-9,1,3,'#b77f7b');r(x,y+3,1,5,ink);
    if(x%17===0)r(x,y-8,1,13,'#352d4b');
   }
   g.block(551,228,129,86,'#cd8f83','#664360','#ffd0ab',19);
   for(let j=0;j<5;j++){
    const y=231+14*j;
    f(552,y,129,11,navy);
    for(let i=555;i<677;i+=6)r(i,y+2,4,6,H(i,y)>.36?gold:'#81617a');
    r(552,y+11,126,2,light);
   }
   for(let x=555;x<=670;x+=24){r(x,228,5,80,'#9d6665');r(x,228,3,81,'#ffd2a5')}
   f(547,293,139,23,navy);
   for(let x=552;x<680;x+=7)r(x,297,5,17,'#ca5a42');
   g.sign(613,287,'ASAKUSA','#224267',light,1);
   g.block(584,211,40,68,'#c58774','#764863',light,10);
   f(581,208,48,8,navy);o(604,231,14,14,ink);o(604,231,12,12,light);l(604,231,604,223,navy,2);l(604,231,611,235,navy,2);
   for(let i=590;i<621;i+=6)f(i,250,5,23,wine);
   for(let j=0;j<6;j++)r(592-j*2,204-j*3,24+j*4,3,j%2?navy:'#805565');
   f(601,178,5,16,red);
   for(let i=0;i<5;i++){r(689+i*12,310+i*3,13,24,navy);r(689+i*12,311+i*3,13,3,gold)}
   for(const [x,y,h] of [[553,318,37],[695,340,32],[731,351,21]])trees(g,x,y,h);
 }
 function lantern(g,x,y,w,fire=true){
  const {rect:r,oval:o}=g,h=R(w*1.4);
  o(x,y,w+1,h+1,ink);o(x,y,w,h,fire?red:'#ef9847');o(x-1,y,w-2,h-1,fire?verm:light);
  for(let i=3-h;i<h;i+=3)r(x-w+1,y+i,2*w-1,1,fire?'#991f42a0':'#bd502e69');
  r(x-w+2,y-h/2,2,h,light);r(x-1,y-2,3,5,wine);
  for(const d of [-h,h]){r(x-w/2,y+d-1,w+1,3,ink);r(x-w/2,y+d,w,1,gold)}
 }
 function pool(g,x,y,w,h){
   for(let k=1;k<=6;k++)g.oval(x,y,R(w*k/6),R(h*k/6),'#ff843213');
 }
 function gate(g){
   const {rect:r,oval:o,line:l,frame:f}=g;
   const x=382;
   pool(g,x,550,157,46);o(x,544,142,12,'#150b2c88');
   g.poly([[496,420],[523,405],[523,530],[497,546]],wine,ink);
   for(let a=501;a<523;a+=4)r(a,421,2,122-(a-501)*.7,a%3?red:ink);
   f(258,418,249,121,ink);
   for(let a=261;a<506;a+=5)r(a,421,2,115,'#4c2038');
   for(let i=0;i<5;i++){r(332-i*3,529+i*4,102+i*6,5,navy);r(332-i*3,529+i*4,102+i*6,2,'#ba796b')}
   for(const d of [-1,1]){
     const b=x+d*88;
     f(b-30,431,61,111,wine);f(b-24,440,49,84,ink);
     // Wind and thunder guardians, one carrying a bag, one a ring of drums.
     const shell=d<0?'#408e82':'#cf543e';
     for(let i=0;i<9;i++){
       const u=b+R(16*Math.cos(i*.62+.75)),v=469+R(19*Math.sin(i*.62+.75));
       o(u,v,6,7,gold);o(u,v,5,6,d>0?red:'#a37e63');o(u,v,2,2,wine);
     }
     o(b,473,10,15,shell);o(b,459,9,10,wine);o(b,459,7,8,shell);r(b-6,456,12,2,ink);r(b-4,459,2,2,light);r(b+3,459,2,2,light);
     r(b-3,463,7,2,ink);
     for(const side of [-1,1]){
      l(b+side*7,469,b+side*13,474,shell,5);l(b+side*13,474,b+side*16,462,shell,4);
      l(b+side*5,483,b+side*10,502,shell,6);l(b+side*10,502,b+side*16,502,gold,3);
     }
     f(b-11,481,24,8,red);r(b-9,484,20,2,gold);
     for(let i=-20;i<=21;i+=5){r(b+i,441,1,71,'#cc966253');r(b-22,465+i,46,1,'#e6975d33')}
     for(let i=0;i<3;i++)f(b-30,507+i*10,60,10,i===0?verm:red);
     for(let j=-23;j<26;j+=7)r(b+j,511,3,26,wine);
     for(const a of [b-32,b+32])col(g,a,429,118,16);
     for(const a of [b-31,b+32]){f(a-12,537,24,10,'#84717a');r(a-10,538,20,2,light)}
   }
   for(let i=0;i<4;i++){
    f(247,405+i*8,271,9,i%2?red:wine);
    for(let a=251;a<511;a+=13){r(a,407+i*8,7,5,i%2?verm:'#db543a');r(a+2,407+i*8,2,3,gold)}
   }
   roof(g,x,352,316,65,188,true);
   f(358,409,49,22,wine);f(361,411,43,18,ink,gold);
   // Faceted silk ribs, warm center, bronze caps. Thunder Gate in hand-set kanji.
   o(x,480,40,48,ink);o(x,480,38,47,wine);
   for(let j=-43;j<=43;j++){
    const a=R(37*(1-(j/48)**4*.53));
    const v=(j+45)%4;
    r(x-a,480+j,2*a,1,v===0?'#a62035':'#e93a2f');
    r(x-a+4,480+j,a*.7,1,v===0?'#c63135':'#fa5731');r(x-a+6,480+j,4,1,v===0?verm:'#ff9847');
   }
   for(const y of [433,519]){f(x-21,y,43,10,ink);r(x-18,y+2,36,2,gold);r(x-15,y+6,30,1,light)}
   function kanji(rows,y){
     for(const a of [2,0])rows.forEach((row,j)=>{for(let i=0;i<11;i++)if(row[i]==='1')r(x-16+3*i+a,y+j*3,3,3,a?'#ffc773':ink)});
   }
   kanji(['01111111110','00000100000','11111111111','10000100001','10110101101','00000100000','01111111110','01000100010','01111111110','01000100010','01111111110'],445);
   kanji(['11111011111','10001010001','11111011111','10001010001','11111011111','10000000001','10000000001','10000000001','10000000001','10000000111'],484);
   o(x,527,10,5,wine);o(x,526,8,4,gold);r(x-4,525,9,2,wine);
   // Kinryuzan is read from right to left across the lintel.
   const script=[
    ['00000100000','00000100000','10000100001','10000100001','10000100001','10000100001','10000100001','10000100001','11111111111','10000000001'],
    ['00100010000','11111011111','01010010000','11111011110','00000000010','11111011110','10001010000','11111011110','10001010000','10011011111'],
    ['00000100000','00011011000','01100000110','10000000001','00111111100','00000100000','01111111110','01000100010','00100100100','11111111111']
   ];
   script.forEach((glyph,i)=>glyph.forEach((row,j)=>{
    for(let k=0;k<11;k++)if(row[k]==='1')r(364+13*i+k,415+j,1,1,gold);
   }));

 }
 function cable(g,x,y,end,v,n,drop,size){
  const yAt=t=>R(y+t*(v-y)+4*drop*t*(1-t));
  for(let i=x;i<=end;i++)g.rect(i,yAt((i-x)/(end-x)),1,2,ink);
  for(let j=0;j<n;j++){
   const t=(j+.5)/n,a=R(x+t*(end-x)),b=yAt(t);
   g.rect(a,b,1,6,ink);g.oval(a,b+10,15,16,'#ffae511b');
   lantern(g,a,b+4+size,size,j%3!==1);
  }
 }
 function streetLife(g,C){
  const {rect:r,frame:f,line:l,oval:o}=g;
  // Paper flags, overhead service wires and insulators.
  for(const [x,y] of [[11,571],[146,552]]){
   r(x-3,y-128,6,130,ink);r(x-2,y-126,2,126,'#795273');
   r(x-13,y-119,27,3,ink);
   for(let k=-1;k<=1;k++){f(x+9*k-2,y-125,5,7,navy);r(x+9*k-1,y-125,3,2,light)}
   f(x-6,y-81,13,18,'#254061');r(x-4,y-79,9,2,ice);
   for(let k=0;k<6;k++)r(x-2,y-15+k*2,5,1,k%2?gold:ink);
  }
  cable(g,9,446,146,430,8,18,4);
  for(const [x,y] of [[145,602],[221,568],[542,578],[967,588],[1158,618],[827,675]]){
   o(x,y,16,4,'#100c26bb');f(x-13,y-12,27,12,'#8d4241');r(x-12,y-10,25,2,'#ff956c');
   for(let i=0;i<28;i++){
    const a=x+R(H(x,i)*26)-13,b=y-10-R(H(i,y)*9);
    o(a,b,3,4,i%2?'#1b4956':'#336550');
    if(i%3===2){o(a,b-3,3,3,i%2?'#8a74dd':'#cb75c2');r(a,b-4,2,2,light)}
   }
  }
  // Stone lanterns, small red bibs and candle dishes outside the gate.
  for(const x of [211,552]){
   f(x-8,547,17,14,'#74617b');r(x-7,548,14,2,'#fcb98d');o(x,540,7,8,'#9a7782');
   o(x,534,6,6,'#d8a493');r(x-4,533,2,1,ink);r(x+2,533,2,1,ink);r(x-5,539,10,5,red);r(x-3,544,6,2,verm);
  }
  for(const [x,y] of [[38,569],[107,561],[228,640],[591,640],[391,581],[717,569],[907,580],[111,659]]){
    pool(g,x,y,63,26);
  }
  pool(g,127,659,54,32);
  for(let x=600;x<1040;x+=39){
    const y=619+R(12*Math.sin(x));o(x,y,7,3,'#ffc36918');r(x-2,y,3,1,'#f9a16055');
  }
 }
 function shibuya(g){
   const {poly:p,rect:r,line:l,oval:o,frame:f}=g;
   // All-way green phase. The road curves towards the taxi lane on the right.
   const curb=[[0,718],[178,718],[209,707],[223,687],[190,649],[234,649],[266,657],[542,657],[584,648],[631,648],[608,671],[612,683],[651,700],[748,719]];
   p([[0,720],...curb,[748,720]],'#29253b');
   for(let i=1;i<curb.length;i++){
     const [a,b]=curb[i-1],[x,y]=curb[i];
     l(a,b-2,x,y-2,'#29213a',6);l(a,b-5,x,y-5,'#dfa376',2);l(a,b,x,y,'#895a61',2);
   }
   // Slightly foreshorten the distant ends of the stripes.
   function zebra(x,y,u,v,w,h,n){
    for(let j=0;j<n;j++){
     const a=j/n,b=(j+.62)/n;
     const ax=x+(u-x)*a,ay=y+(v-y)*a,bx=x+(u-x)*b,by=y+(v-y)*b;
     const col=H(j,x)>.55?'#dccaca':'#cdbcbc';
     p([[ax,ay],[ax+w,ay+h],[bx+w,by+h],[bx,by]],col);
    }
   }
   zebra(261,668,226,724,49,0,9);
   zebra(517,668,561,724,49,0,9);
   zebra(294,675,475,728,32,-12,16);
   zebra(461,663,290,716,32,12,15);
   for(let i=0;i<105;i++)r(251+H(i,29)*330,670+H(i,30)*51,2+H(i,22)*6,1,'#21203941');
   for(const x of [232,591]){
    o(x,648,12,3,ink);f(x-3,597,7,51,navy);r(x-1,600,1,46,'#aa828b');f(x-5,639,11,8,ink);
    const d=x===232?1:-1,a=x+d*26;
    l(x,597,a,597,ink,4);l(x,596,a,596,'#a38d9a');
    f(a-14,594,29,12,navy);
    for(let j=0;j<3;j++)o(a-8+8*j,599,3,3,j===0?'#ff343b':ink);
    o(a-8,599,5,5,'#ff3a3852');r(a-9,598,2,2,light);
    f(x-7,605,15,25,ink);r(x-5,607,11,9,'#502138');r(x-5,618,11,10,'#155044');
    o(x,620,1,1,ice);l(x-2,624,x,622,ice);l(x,622,x+3,624,ice);l(x,623,x+2,626,ice);l(x,623,x-2,626,ice);
    for(let i=0;i<3;i++)r(x-2,634+2*i,5,1,gold);
   }
   // Tactile paving fans out to the crossing entrances.
   for(const x of [274,322,479,544]){
     for(let i=-3;i<=3;i++){
       r(x+i*5,647,4,5,'#db9959');r(x+1+i*5,647,2,2,light);
     }
   }
   // Stone apron, clipped trees and lamps just outside Marunouchi.
   for(let i=0;i<4;i++)r(616-i*6,556+i*4,308+i*12,4,i%2?'#815666':'#bd7f72');
   for(const x of [610,932]){
     for(const a of [x,x+(x<750?61:-61)]){
      pool(g,a,571,33,16);
     }
   }
 }
 function details(g,C){
  shibuya(g);
  streetLife(g,C);
  const {rect:r,line:l,frame:f,oval:o}=g;
  for(let x=749;x<1277;x+=2){
    const y=C.shore(x);r(x,y-7,2,2,navy);r(x,y-16,2,2,gold);r(x,y-14,2,2,ink);
    if(x%10===5)r(x,y-14,2,15,ink);
  }
  for(let x=753;x<1280;x+=80){
    const y=C.shore(x);
    pool(g,x,y+10,29,13);f(x-3,y-47,7,48,navy);f(x-5,y-6,11,9,ink);
    f(x-7,y-53,15,19,wine);f(x-5,y-51,11,15,light);
    o(x,y-44,14,15,'#ffab5428');o(x,y-44,10,12,'#ffb72d27');
    r(x,y-52,1,16,red);f(x-9,y-55,19,4,ink);f(x-2,y-59,5,5,gold);
    if(x+80<=1280)cable(g,x,y-39,x+80,y-9,4,7,4);
  }
  for(const [x,y,s] of [[29,371,48],[233,411,50],[519,400,34],[238,527,37],[513,518,36]])trees(g,x,y,s);
  for(const x of [154,213,526,588]){
    for(let y=381;y<=567;y+=83){
     pool(g,x,y,23,15);f(x-2,y-38,5,38,wine);lantern(g,x,y-33,6);
    }
  }
  for(const y of [363,459,532]){
    cable(g,145,y-33,226,y-29,4,8,5);
    cable(g,516,y-34,595,y-22,4,7,5);
  }
  gate(g);
  for(const x of [237,526]){
    f(x-5,491,11,65,navy);f(x-10,543,21,13,'#ac6e67');f(x-13,478,27,27,wine);
    f(x-9,480,19,21,light);r(x-1,480,3,20,red);
    roof(g,x,465,38,13,9,true);pool(g,x,555,32,15);
  }
  // Incense bowl, omikuji rack and stone water basin.
  for(let j=0;j<4;j++){f(290-j,312+j*3,43+j*2,4,'#347877')}
  o(311,312,24,6,ink);o(311,311,22,5,'#4a8987');o(311,310,18,3,navy);
  for(let k=0;k<13;k++){const x=296+k*2;r(x,302+k%4,1,8,'#d2825e');r(x,302+k%4,1,1,light)}
  for(const x of [460,515])f(x,301,5,24,wine);
  for(let k=0;k<3;k++){r(461,302+6*k,55,1,gold);for(let j=0;j<9;j++)r(463+6*j,303+6*k,3,2+H(k,j)*4,light)}
  for(let x=11;x<1050;x+=54){
    const y=603+R(Math.sin(x*.012)*9);
    for(let i=0;i<6;i++)r(x+i*2,y+H(x,i)*13,2,1,'#fca58070');
  }
  for(const [x,y] of [[149,602],[395,573],[721,615],[855,647],[1084,611]]){o(x,y,8,4,ink);o(x,y,6,3,'#807689');o(x,y,4,2,navy);r(x-2,y,5,1,'#ce8078')}
  for(let x=763;x<1260;x+=48){
   const y=C.road(x);
   f(x,y-13,4,10,navy);r(x,y-12,4,2,gold);
   if(x>1080)f(x+2,y+71,4,10,navy);
  }
 }
 W.trees=trees;
 W.lantern=lantern;
 W.canopy=g=>{trees(g,90,64,49);trees(g,37,78,32)};
 W.nearCity=g=>{station(g);precinct(g)};W.stage=truss;W.farCity=g=>{skyline(g);tower(g);eastBank(g)};
 PC.SceneComposer.defineBackdrop('tokyo',(scene,C)=>{
   const pen=ctx=>PC.StreetKit.painter(ctx,C.palette);
   scene.pass(1,'Summer sky, east bank and river terraces',ctx=>{sky(pen(ctx));skyline(pen(ctx));terrain(pen(ctx),C)});
   scene.pass(2,'Temple precinct, lattice tower and two crossings',ctx=>structures(pen(ctx),C));
   scene.pass(3,'Shibuya, parapets and lantern pools',ctx=>details(pen(ctx),C));
 });
})(window.PixelCity);
