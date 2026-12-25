/* Tokyo night panorama. Coordinate units are native canvas pixels. */
(function(PC){
 'use strict';
 const {zone,story,guests}=PC.WorldLayout;
 const shore=x=>Math.round(294+.38*(x-550));
 const road=x=>Math.round(708-.204*(x-770));
 const path=(id,name,polygon)=>({id,name,polygon});
 const walkableZones=[
  zone('hall','Senso-ji',12,320,552,42),
  zone('west','Denboin Lane',151,352,66,240),
  zone('east','Nakamise',529,352,65,229),
  zone('gate','Kaminarimon',155,550,473,58),
  zone('court','Thunder Gate Plaza',10,566,756,57),
  zone('festival','Station Square',24,614,739,41),
  zone('dog','Hachiko Square',24,638,200,76),
  zone('shibuya','Shibuya Crossing',215,638,443,81),
  path('landing','Lantern Landing',[[580,348],[1220,591],[1090,628],[738,692],[578,590]])
 ];
 const stops=[
 [83,335,'Five stories','Count the copper bells at the corners of the five roofs.','The narrow finial carries nine rings above the tiles.'],
 [301,334,'Senso-ji','The great roof shelters the hall dedicated to Kannon.','At the foot of the steps, visitors draw incense smoke towards them.'],
 [495,340,'Fortunes','Shake the metal box until a numbered stick falls out.','Look for the matching drawer. An unlucky fortune can be tied to the rack.'],
 [186,412,'Denboin Lane','A few stallholders are still at work.','Watch for the little cat between the two awnings.'],
 [181,527,'Ningyo-yaki','Tiny iron molds press cakes into the shapes of local landmarks.','A pagoda that fits in your hand is still warm from the griddle.'],
 [552,432,'Nakamise','Lanterns cast small red pools across the shopping lane.','The way opens onto the red brick arches of Marunouchi.'],
 [395,566,'Kaminarimon','The huge paper lantern reads Thunder Gate.','The wind and thunder guardians stand in the two outer bays.'],
 [48,588,'Festival masks','A white fox peers out from the rows of painted masks.','Behind its pointed ears, two thin red cords hold it in place.'],
 [178,673,'Hachiko','This bronze Akita waits by Shibuya Station.','Look for the folded ear and the curve of his tail beside his paw.'],
 [393,682,'Shibuya Crossing','The traffic lights turn red in every direction.','Two streams of people cross the intersection on the diagonal.'],
 [771,582,'Tokyo Station','The red brick facade faces the Marunouchi district.','Look above the central entrance and compare the two domed roofs.'],
 [1087,564,'Tokyo Tower','Look beyond the train for the orange and white lattice in Minato.','The broad Main Deck sits below the much smaller Top Deck.'],
 [648,392,'Tobu crossing','Look for the train in the open spaces of the steel truss.','The riverside footpath links Asakusa with the streets below Skytree.'],
 [762,449,'Azuma Bridge','The red arches cross the river beside Asakusa Station.','Count the reflections of the lamps between the piers.'],
 [882,487,'Tokyo Skytree','Two observation decks break the taper of the white lattice.','The pale blue lighting recalls the water of the Sumida.'],
 [994,533,'Yakatabune','A low roof and a string of lanterns mark a dinner boat.','Tonight the best seats are the ones that face the sky.'],
 [1144,584,'Sumida fireworks','One bright point climbs above the rooftops. Wait for its second bloom.','The trails fade, but their colors last a moment longer on the river.'],
 [815,649,'Taxi rank','The last train is still a few hours away.','Watch the roof lamps slide along the riverside bend.']
 ].map(([x,y,n,a,b],i)=>story('tokyo'+i,n,x,y,a,b,31));
 const groups={};
 function line(id,n,x,y,dx,dy,depth){
   const row=groups[id]=[];
   for(let i=0;i<n;i++){
     const u=(i+.36+(i%3)*.12)/n;
     const a=Math.round(x+dx*u+(dx===0?36*(PC.MathUtils.hash2D(i,x)-.5):0)),b=Math.round(y+dy*u+PC.MathUtils.hash2D(i,y)*depth);
     const walk=i%3===0;
     const k=(i%2?-1:1)*.44/n;
     row.push([a,b,i%11===2?'photographer':null,walk?[[Math.round(a+dx*k),Math.round(b+dy*k)]]:null,
       i%4===2?'up':i%4===1?'left':i%4?'down':'right']);
   }
 }
 line('prayer',18,37,332,491,0,24);
 line('west',8,179,370,0,159,5);
 line('east',8,555,371,0,156,6);
 line('gate',21,23,573,644,0,38);
 line('fair',19,47,620,681,0,28);
 line('quay',22,605,371,552,210,15);
 line('crowd',10,708,580,271,33,19);
 // Long return walks cross short local queues without straying onto the rail.
 groups.west[0][3]=[[186,345],[337,345],[185,347],[185,551],[269,581],[180,579]];
 groups.east[4][3]=[[563,575],[411,593],[560,579],[559,337],[413,343],[553,343]];
 groups.gate[6][3]=[[171,597],[174,338],[402,338],[176,338],[176,578]];
 groups.gate[10][3]=[[557,588],[754,610],[890,611],[564,594]];
 groups.gate[17][3]=[[174,594],[164,630],[715,630],[707,598]];
 groups.fair[7][3]=[[382,637],[454,620],[665,622],[342,622]];
 groups.fair[10][3]=[[456,609],[189,610],[81,608],[74,629]];
 groups.crowd[0][3]=[[954,584],[938,628],[714,642]];
 groups.prayer[5][3]=[[517,345],[483,333],[302,337]];
 groups.quay[0][3]=[[702,410],[822,454],[936,498],[827,456],[676,396]];
 // Two diagonals, plus shorter crossings at the outside edges.
 groups.crossing=[];
 for(let i=0;i<18;i++){
   const west=i%2, v=i%3*5, t=(i+.5)/18;
   const ax=(west?312:481)+v,bx=(west?484:298)+v;
   const x=Math.round(ax+(bx-ax)*t),y=Math.round(663+51*t);
   groups.crossing.push([x,y,null,i%4<2?[[ax,659],[bx,714]]:[[bx,714],[ax,659]]]);
 }
 for(const x of [275,540])groups.crossing.push([x,661,null,[[x+(x<400?-30:39),711]]]);
 const water=[[510,268],[1280,268],[1280,shore(1280)],[550,294]];
 PC.registerWorld('tokyo',{config:{
   width:1280,height:720,defaultZoneName:'Asakusa',zoomLevels:[1,1.5,2,3],defaultZoomIndex:0,
   palette:{outline:'#16152c',light:'#fff2d4',lampGlow:'#ffca7e',stucco:'#c99486',stone:'#82768a',shade:'#413653',leaves:['#101e35','#133449','#165053','#30725d','#7e995d']},
   spawn:{x:388,y:602,dir:'down'},perspective:{minY:315,maxY:680,minScale:.8,maxScale:1.1},
   shore,road,water,regionMaskMode:'compiled',walkableZones,
   regions:[{tag:'water',polygon:water},{tag:'road',polygon:[[711,720],[1280,road(1280)],[1280,720]]},...walkableZones.map(w=>({tag:'plaza',polygon:w.polygon}))],
   placements:[],colliders:[],foregroundProps:[],landmarks:stops,npcSpawns:guests(groups,[2,5,1,6,4,0,8,3,7]),
   effects:{beacons:[{x:1062,y:44,coreSize:2,glowSize:8,speed:4,phase:0},{x:866,y:11,coreSize:2,glowSize:7,speed:3,phase:1}]}
 }});
})(window.PixelCity);
