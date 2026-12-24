(function(PC){
'use strict';
const {prop,furniture}=PC.StreetKit;
const warm='#efc195',ink='#352739',gold='#ffcf75',white='#fff4cf',red='#b53c32',teal='#19635d';
const fish=prop(130,88,[110,26],g=>{
 const {shadow,frame:f,rect:r,block,oval:o,awning,sign,line}=g;
 shadow(65,79,63,8);
 for(const x of [10,113])block(x,14,4,67,'#975231',ink,gold,2);
 block(12,58,102,22,'#aa5838','#582c30','#ffc17b',9);
 for(let i=0;i<11;i++)r(14+i*9,65,2,14,'#80402b');
 for(const x of [28,87]){
  r(x,39,18,19,teal);r(x-3,44,24,6,teal);
  f(x+2,27,14,14,'#ec995b');r(x,26,18,4,ink);r(x+3,23,12,4,white);
  r(x+5,33,2,2,ink);r(x+11,33,2,2,ink);r(x+6,37,6,1,ink);
  r(x+4,42,10,14,white);r(x+3,49,12,2,'#bca59a');
 }
 for(let i=0;i<4;i++){
  let x=12+i*26;
  f(x,50,26,14,'#ffd288');r(x+2,51,22,10,'#92acb1');
  for(let j=0;j<3;j++){
   const y=52+j*4; o(x+11,y+1,7,2,ink);o(x+11,y+1,6,1,i===1?'#ff8b4d':'#c9ebea');
   r(x+7,y+1,2,1,ink);r(x+17,y,3,3,teal);r(x+20,y-1,2,5,ink);
  }
 }
 for(const x of [19,85]){f(x,61,15,8,ink);r(x+3,63,9,1,white);r(x+5,65,5,1,white)}
 awning(7,4,121,14,red);
 sign(65,14,'PESCHERIA',teal,white,1);
 for(const x of [30,100]){line(x,23,x,29,ink);o(x,30,4,3,gold);r(x-2,31,5,1,white)}
});
const cafe=prop(90,79,[68,25],g=>{
 const {rect:r,frame:f,oval:o,shadow,poly}=g;
 shadow(45,68,44,9);
 for(const x of [13,63]){
  f(x,48,14,17,'#aa4f2d');r(x+2,50,10,6,'#ecad53');r(x+1,65,2,9,ink);r(x+11,65,2,9,ink);
 }
 r(42,17,5,55,ink);r(43,17,2,55,gold);o(44,72,10,3,ink);
 o(44,59,24,9,ink);o(44,55,24,9,'#d5a480');o(44,53,24,8,white);
 o(34,53,7,3,'#cb8c61');o(34,52,6,2,'#ffe3a1');r(30,49,9,2,red);
 for(const x of [46,54]){r(x,48,1,6,ink);r(x-2,53,5,1,ink);o(x,46,3,4,red);o(x,45,3,2,'#ff9132');r(x,43,2,1,white)}
 for(let i=0;i<8;i++){
  const x=5+i*10,y=22+Math.round(7*Math.sin(Math.PI*i/8)),b=22+Math.round(7*Math.sin(Math.PI*(i+1)/8));
  const color=i%2?white:teal;
  poly([[45,4],[x,y],[x+10,b]],color,ink);
  r(x,y,10,5,ink);r(x,y,9,4,i%2?'#d99e71':'#13444a');
 }
 o(45,4,3,3,gold);
});
const crate=prop(42,28,[36,18],g=>{
 const {block,oval,shadow,rect}=g; shadow(21,24,20,4);block(2,12,31,12,'#bd6b42','#823d37',gold,6);
 for(let x=6;x<32;x+=8){
  rect(x,14,2,9,ink);
  for(let y=6;y<14;y+=5){oval(x+(y===6?4:0),y,4,3,'#bd5129');oval(x+(y===6?4:0),y-1,3,2,'#ffb927');}
 }
});
const gelato=prop(75,55,[60,16],({rect:r,frame:f,oval:o,awning,sign,shadow})=>{
 shadow(39,50,35,5);f(6,28,64,20,teal);f(9,31,59,9,white);
 for(let a of [14,61]){r(a,12,3,18,ink);o(a,46,6,6,ink);o(a,46,4,4,gold)}
 for(let i=0;i<5;i++){o(17+i*10,26,6,5,ink);o(17+i*10,26,5,4,[gold,'#f7949f','#995443',white,'#91b962'][i])}
 awning(4,0,70,10,red);sign(39,10,'GELATO',red);
});
const well=prop(58,43,[44,18],({rect:r,oval:o,frame:f,shadow})=>{
 shadow(29,36,28,7);
 o(29,32,25,8,ink);o(29,30,24,7,'#c9865e');o(29,27,22,7,'#ffd4a0');
 f(12,10,34,19,'#c88456');for(let j=0;j<5;j++)r(14+6*j,12,3,15,'#ffd49e');
 o(29,11,21,9,ink);o(29,10,21,8,white);o(29,10,14,5,ink);o(29,12,12,3,teal)
});
const produce=prop(81,64,[69,17],({rect:r,oval:o,frame:f,shadow,poly})=>{
 shadow(40,59,40,5);
 r(39,6,4,50,ink);
 for(let i=0;i<8;i++){
  const a=3+i*9,b=20+Math.round(5*Math.sin(i*.39));
  poly([[40,2],[a,b],[a+10,b+2]],i%2?gold:white,ink);
  r(a,b,10,5,red);r(a,b+1,9,3,i%2?gold:white)
 }
 for(let i=0;i<3;i++){
  const a=7+i*22;
  f(a,39,22,20,'#ac5533');r(a+2,48,18,3,'#ffc46d');
  for(let j=0;j<6;j++){
   const b=39-Math.floor(j/3)*5;
   o(a+4+j%3*6,b,4,4,ink);o(a+4+j%3*6,b-1,3,3,[red,'#96a842',gold][i]);r(a+3+j%3*6,b-3,2,2,white)
  }
 }
});
const kiosk=prop(67,57,[52,15],({rect:r,frame:f,oval:o,line:l,shadow,awning,sign})=>{
 shadow(34,53,33,4);f(6,16,54,36,'#904536');f(9,21,47,22,teal);
 for(let i=0;i<4;i++){
  const a=12+i*11;
  f(a,26,8,12,white);r(a+1,29,6,4,'#328495');o(a+2,27,1,1,gold);r(a+2,34,5,2,red)
 }
 r(5,43,57,4,gold);
 awning(3,3,64,13,teal);sign(33,12,'CARTOLINE',ink)
});
const net=prop(72,44,[66,12],({rect:r,line:l,oval:o,frame:f,shadow})=>{
 shadow(36,40,36,4);
 for(let a of [4,54]){f(a,3,5,38,'#884034');r(a+1,4,3,4,gold)}
 for(let i=0;i<48;i++){
  const y=5+Math.round(11*Math.sin(i/47*Math.PI));
  for(let j=0;j<21;j++)if(!((i+j)%6)||!((i-j)%6))r(i+8,y+j,1,2,teal);
  r(i+8,y,1,2,ink);if(i%7===0)o(i+8,y,2,2,red)
 }
 o(61,36,10,4,ink);f(52,18,19,18,'#ac693b');o(61,19,9,4,ink);o(61,19,7,3,warm);r(53,30,17,2,ink)
});

// The craft loops are baked once into a small sheet. Keep all props and walkers
// in the normal y-sort above the workers embedded in their shop fronts.
function ateliers(atlas){
 const sheet=atlas.createOffscreen(320,8*80);
 const {rect:r,frame:f,line:l,oval:o,arch,sign,poly,shadow}=PC.StreetKit.painter(sheet.ctx,world.config.palette);
 const skin='#ffbd7e',wood='#984c36',plum='#592e3d',aqua='#69cfc3';
 function worker(x,y,jacket,hat,lean){
  f(x-6,y-12,5,12,ink);f(x+2,y-12,5,12,ink);
  f(x-8,y-22,16,15,jacket);r(x-4,y-21,8,13,white);
  f(x-6+lean,y-35,14,14,skin);r(x-6+lean,y-33,4,7,plum);
  r(x+4+lean,y-30,2,2,ink);r(x+2+lean,y-25,4,1,wood);
  f(x-7+lean,y-38,14,6,hat);f(x-7+lean,y-34,20,3,hat)
 }
 for(let i=0;i<8;i++){
  const a=Math.sin(i*.7854),b=Math.cos(i*.7854),s=Math.round(3*a);
  sheet.ctx.save();sheet.ctx.translate(0,i*80);
  // A glassworker turns a gather in front of the glowing furnace.
  shadow(51,71,51,7);
  f(4,34,34,35,wood);r(4,50,34,1,warm);r(4,56,34,1,warm);r(4,62,34,1,warm);
  f(14,4,12,29,wood);f(11,4,18,5,plum);r(16,10,3,15,warm);
  arch(21,56,33,39,red,plum);arch(21,56,27,33,plum,warm);
  o(21,43,11,10,'#ed492a');o(21,44,9,8+s,'#ff8e29');o(21,45,6,6,white);
  for(let k=0;k<4;k++)r(14+k*4,36+(i+k*3)%8,3,7,k%2?gold:white);
  f(4,54,32,9,ink);r(5,54,30,2,warm);
  worker(51,68,teal,ink,Math.round(a));
  l(51,51,63,47,ink,5);l(51,51,63,47,skin,3);
  l(54,40,81,44+s,ink,2);
  o(81,44+s,5+Math.round(b),5+Math.round(b),red);
  o(81,44+s,4,4,gold);o(80,43+s,2,2,white);
  f(63,59,35,12,wood);r(65,60,31,2,warm);r(66,68,29,1,plum);
  for(let j=0;j<3;j++){
   const x=70+10*j;
   f(x-2,49,5,9,ink);o(x,55,5,5,ink);o(x,55,4,4,j===1?'#ff7148':aqua);
   r(x-2,53,2,2,white);r(x-1,48,3,5,j===1?red:teal);
  }
  // A mask maker gilds the blank on the bench, beside a finished feathered mask.
  sheet.ctx.translate(104,0);
  shadow(36,71,36,6);worker(13,69,'#c5523e',plum,Math.round(a*2));
  f(21,58,49,13,wood);r(22,58,47,3,gold);r(29,62,2,8,plum);r(61,62,2,8,plum);
  for(let j=0;j<2;j++){
   const x=33+22*j;
   if(j){
    for(let k=-1;k<2;k++){
     l(x,41,x+k*9,27+4*Math.abs(k),ink,3);
     o(x+k*8,29+3*Math.abs(k),3,6,k?teal:red);r(x+k*8,27+3*Math.abs(k),1,4,gold);
    }
   }
   o(x,46,10,12,ink);o(x,46,9,11,j?gold:white);
   for(let k of [-1,1]){
    o(x+k*4,45,4,4,plum);o(x+k*4,45,2,2,ink);
    r(x+k*5,39,2,3,j?red:teal);r(x+k*6,49,2,2,j?white:gold)
   }
   r(x-3,52,7,2,red)
  }
  l(11,54,21,52+s,ink,5);l(11,54,21,52+s,skin,3);
  l(20,53+s,29,44+s,ink,2);r(28,42+s,3,3,gold);
  f(10,62,8,8,teal);r(11,62,6,2,gold);
  // Boatbuilder fitting the ferro at the end of the slip.
  sheet.ctx.translate(80,0);
  shadow(30,72,28,5);worker(25,71,'#568189',gold,Math.round(b));
  const k=4-Math.round(4*b);
  l(25,56,38,48-k,ink,5);l(25,56,38,48-k,skin,3);
  l(35,52-k,43-k,42-k*2,wood,3);
  f(39-k,40-k*2,12,6,ink);r(40-k,40-k*2,9,2,'#c6d8b7');
  f(40,61,22,11,wood);r(41,63,20,2,warm);
  for(let z=0;z<3;z++)r(45+4*z,58-z*2,2,6,ink);
  if(k<2)for(let z=-1;z<=1;z++)r(47+5*z,36+z*3,2,3,gold);
  // Painter adds the campanile to a study of the canal.
  sheet.ctx.translate(68,0);
  shadow(31,71,30,6);l(21,20,3,70,ink,3);l(21,20,38,70,ink,3);
  f(3,26,36,32,wood);f(4,27,34,30,white);r(6,29,30,25,'#75baca');
  o(16,35,4,4,gold);r(6,44,30,10,teal);r(11,47,18,1,warm);
  poly([[6,46],[6,40],[14,37],[19,40],[19,46]],warm,red);
  r(22,35,5,12,'#ba5437');r(22,36,5,3,white);poly([[21,35],[24,30],[28,35]],teal);
  worker(49,70,teal,red,Math.round(a));
  l(44,54,38,48+s,ink,5);l(44,54,38,48+s,skin,3);
  l(40,49+s,27,37+s,plum,2);r(26,36+s,3,3,red);
  o(44,57,9,4,wood);o(44,56,9,3,warm);for(let j=0;j<3;j++)o(39+5*j,56,2,2,j===1?teal:red);
  sheet.ctx.restore()
 }
 atlas.worldSprites.arts=sheet.canvas
}
PC.WorldLayout.defineProps(PC.Worlds.venice,{...furniture(),fish,cafe,crate,well,gelato,produce,kiosk,net});
const world=PC.Worlds.venice,build=world.buildSprites;
world.buildSprites=function(atlas,cfg){
 build(atlas,cfg);ateliers(atlas);
 const {canvas,ctx}=atlas.createOffscreen(150,61);
 const {rect:r,frame:f,poly,oval:o,sign}=PC.StreetKit.painter(ctx,world.config.palette);
 poly([[1,39],[146,39],[139,53],[124,57],[19,57],[7,52]],'#373143',ink);
 r(6,42,138,5,'#f6af3a');r(10,48,127,3,white);
 f(16,16,122,25,white);r(16,36,121,4,'#edaf37');
 for(let j=0;j<13;j++){
  const a=18+j*9;
  f(a,18,8,13,'#357688');
  r(a+1,19,4,5,'#7cb9b4');
  if(j%3){r(a+2,23,4,5,'#f7b069');r(a+2,22,5,2,ink);r(a+1,28,6,3,j%2?red:gold)}
 }
 f(26,7,32,10,white);r(32,4,24,4,ink);f(73,9,27,9,white);
 f(11,13,130,5,ink);r(12,14,128,2,white);f(104,7,27,11,teal);
 sign(117,6,'1',ink,white);
 f(3,34,13,9,white);f(138,33,10,10,white);
 for(let j=0;j<6;j++){o(22+j*21,45,5,5,ink);o(22+j*21,45,2,2,teal)}
 atlas.worldSprites.vaporetto=canvas;
};
})(window.PixelCity);
