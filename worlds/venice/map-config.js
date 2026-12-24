/* Venice • high view over Rialto, from the market district to the Riva del Ferro.
   The Grand Canal is measured in scanlines. Banks and boat routes share this survey. */
(function(PC){
'use strict';
const {zone,story,guests}=PC.WorldLayout;
const profiles=[
 [0,782,855],[146,782,855],[177,686,859],[206,584,812],[243,483,756],
 [294,420,727],[348,393,733],[396,391,755],[442,405,791],[488,447,850],
 [541,508,931],[590,550,974],[650,566,989],[720,509,957],[820,380,850]];
const left=new Int16Array(821),right=new Int16Array(821);
for(let i=1;i<profiles.length;i++){
 const a=profiles[i-1],b=profiles[i];
 for(let y=a[0];y<=b[0];y++){
  const f=(y-a[0])/(b[0]-a[0]);
  left[y]=Math.round(a[1]+f*(b[1]-a[1]));
  right[y]=Math.round(a[2]+f*(b[2]-a[2]));
 }
}
const rio=x=>Math.round(580-x*.288);
const deck=x=>Math.round(347+Math.abs(x-585)*.29-(x-585)*.031);
const way=(id,name,polygon)=>({id,name,polygon});
const zones=[
 zone('altana','Calle del Forno',15,353,313,81),
 zone('campo','Campo San Giacomo',39,386,278,59),
 way('loggia','Erberia',[[12,432],[325,419],[325,439],[12,524]]),
 zone('west','West Landing',283,361,48,83),
 way('rialto','Ponte di Rialto',[[322,414],[585,329],[842,396],[842,430],[585,362],[322,447]]),
 way('banco','Sottoportego del Banco',[[839,323],[861,323],[861,403],[842,422],[837,397]]),
 way('ferro','Riva del Ferro',[[839,388],[1257,394],[1266,496],[892,496],[840,449]]),
 zone('masks','Calle dei Maschereri',944,356,112,77),
 zone('chiostro','Corte del Pozzo',1096,323,46,89),
 way('cafe','Salizada',[[881,487],[1266,483],[1265,550],[964,550]]),
 zone('stop','Ferrovia • Linea 1',1002,534,98,169),
 zone('float','Rialto vaporetto pier',947,594,95,29),
 zone('yard','Squero',1031,645,224,64),
 zone('low','Rio delle Beccarie',121,471,34,158),
 zone('high','Ponte della Pescheria',312,421,39,149),
 way('quay','Pescheria',[[11,655],[412,541],[468,541],[523,595],[544,655],[493,708],[10,708]]),
 zone('pesc','Fish market',228,573,240,116)
];
const placements=[
 ['fish',254,612],['crate',344,595],['crate',385,600],['lamp',458,588],
 ['lamp',188,680],['planter',496,670],['bench',43,702],
 ['lamp',178,505],['planter',286,476],['produce',56,483],['crate',94,470],
 ['lamp',316,380],['lamp',812,394],['planter',1260,443],
 ['cafe',1202,449],['cafe',1156,528],['lamp',1035,451],
 ['well',984,485],['kiosk',228,427],['crate',349,695],['net',430,709],['lamp',219,705],['lamp',990,557],['bench',1188,686],['planter',1250,689],
 ['gelato',1220,524],['lamp',496,615],['planter',18,545],['lamp',86,393]
];
const info=[
 ['Bell tower',273,380,'A bronze bell swings over the tiled roofs.','Watch the pigeons rise from the campo as the bell swings.'],
 ['The vegetable quay',62,504,'The produce boats unload close to the edge.','The bright fruit comes ashore in shallow wooden boxes.'],
 ['Rio delle Beccarie',144,559,'A narrow side canal splits the market district.','Look down from the crossing for the little delivery boats.'],
 ['Fish market',270,635,'Silver fish rest on beds of ice.','The catch reaches these counters early in the morning.'],
 ['Mooring poles',500,640,'Look for striped posts in the water.','The colors on these paline once identified the household at the landing.'],
 ['Market crossing',334,497,'Smaller bridges link the stalls on opposite banks.','From here, porters can reach the covered market without taking a boat.'],
 ['Rialto shops',423,399,'The shops climb in steps toward the middle of the bridge.','An arcade gives the traders shade throughout the day.'],
 ['Ponte di Rialto',585,346,'One broad stone arch spans the Grand Canal.','Watch a gondola disappear below the bridge and come out on the other side.'],
 ['Canal Grande',733,384,'The canal bends around two districts.','The sun leaves a broken gold trail in the water.'],
 ['Riva del Ferro',850,391,'The name of this quay recalls the iron traders.','Walk along the edge to find the public boat landing.'],
 ['Mask workshop',924,413,'The maker changes the masks on display.','Craftspeople use layers of paper and glue to form a light shell.'],
 ['Church steps',1126,347,'The copper dome catches the evening light.','Colored glass fills the rose windows above the stone portal.'],
 ['Campo well',991,506,'A carved stone rim protects the well.','Rain once drained through sand into a cistern beneath the square.'],
 ['Caffè',1168,470,'Small cups of espresso arrive on the terrace.','The first tables to fill are the ones in the shade.'],
 ['Vaporetto',972,609,'You signal for the next boat at the floating stop.','The yellow band marks the landing. A boat slows here to take on passengers.'],
 ['Squero',1199,660,'A boatbuilder fits the metal prow of a gondola.','The comb-shaped metal ornament at the bow is called a ferro.'],
 ['Glasswork',82,670,'The glassworker turns a glowing bubble on the end of a blowpipe.','The long pipe keeps the hot glass away from the maker.'],
 ['Street painter',1037,423,'The painter is putting the finishing touches on the bell tower.','The colors on the board change with the evening light.']
];
const groups={};
function circuit(id,path,count){
 const routes=[];
 for(let i=0;i<count;i++){
  const k=i%path.length,a=path[k],b=path[(k+1)%path.length];
  const f=(i*7%13)/16;
  const x=Math.round(a[0]+f*(b[0]-a[0])),y=Math.round(a[1]+f*(b[1]-a[1]));
  routes.push([x,y,null,path.slice(k+1).concat(path.slice(0,k+1))]);
 }
 groups[id]=routes;
}
circuit('fish',[[128,637],[212,668],[396,660],[465,635],[328,637],[174,627]],8);
circuit('porter',[[143,626],[143,467],[228,437],[330,436],[330,547],[319,565],[316,631],[151,655]],5);
circuit('retail',[[48,414],[123,404],[242,389],[299,436],[200,465],[102,440]],7);
circuit('fruit',[[110,494],[156,429],[272,433],[192,474],[56,497]],5);
for(const s of [-1,1]){
 const path=[320,443,585,713,845].map(x=>[x,deck(x)+s*6+(x>700?6:0)]);
 if(s<0)path.reverse();
 circuit('cross'+s,path.concat(path.slice(1,-1).reverse()),7);
}
circuit('shop',[[835,413],[851,346],[857,413],[946,418],[970,380],[999,405],[929,449]],7);
circuit('canal',[[1021,660],[1021,555],[921,504],[889,459],[947,446],[944,502],[1058,535],[1060,665]],7);
circuit('well',[[1112,354],[1123,422],[1170,472],[1088,483],[1059,525],[1061,430],[1112,404]],7);
circuit('boat',[[973,610],[1046,611],[1064,674],[1145,691],[1097,657],[1022,621]],4);
groups.views=[[305,439,'photographer'],[608,357,'photographer'],[857,433,'photographer'],[106,684,'busker'],[449,659,'photographer'],[1094,480,'busker'],[1228,472],[1058,578],[404,628],[971,609]];
const config={
 width:1280,height:720,zoomLevels:[1,1.5,2,3],defaultZoomIndex:0,defaultZoneName:'Rialto',
 palette:{shade:'#574050',stone:'#e3bd94',outline:'#322539',light:'#fff4d2',stucco:'#f3d2a1',lampGlow:'#ffcf69',
  leaves:['#20373c','#255346','#5c8348','#adba56','#ffe684'],flowers:['#762a42','#a33641','#d84643','#f97961','#ffe993']},
 perspective:{minY:309,maxY:710,minScale:.78,maxScale:1.14},spawn:{x:263,y:422,dir:'right'},
 regions:zones.map(z=>({tag:'plaza',polygon:z.polygon})),walkableZones:zones,
 colliders:[],foregroundProps:[],placements,
 landmarks:info.map(([name,x,y,a,b],i)=>story('rialto'+i,name,x,y,a,b,33)),
 npcSpawns:guests(groups,[1,6,2,4,7,0,8,5,3]),
 effects:{outline:'#322539'}
};
PC.registerWorld('venice',{config});
PC.Worlds.venice.survey={left,right,rio,deck};
})(window.PixelCity);
