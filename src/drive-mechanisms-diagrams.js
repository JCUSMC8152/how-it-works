import {frame, label, line, box, circle, arrow, ink, muted, cyan, amber, coral, green, dim, steel} from './electric-diagrams-61-65.js';

const center=(x,y,v,size=12,tone=muted)=>label(x,y,v,size,tone,'middle');
const field=()=>box(4,0,352,223,'#172f39','#385562',13);
const shape=(d,fill,stroke='none',width=1)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const at=(x,y,s)=>`<g transform="translate(${x} ${y})">${s}</g>`;
const rotate=(a,s)=>`<g transform="rotate(${a})">${s}</g>`;
const change=(key,values,dur=.9)=>`<animate attributeName="${key}" values="${values}" dur="${dur}s" fill="freeze"/>`;
const transform=(type,values,dur=.9,repeat=false)=>`<animateTransform attributeName="transform" type="${type}" values="${values}" dur="${dur}s" ${repeat?'repeatCount="indefinite"':'fill="freeze"'}/>`;
const pointer=(d,x,y,a,tone)=>line(d,tone,2)+arrow(x,y,a,tone);
const rotatePart=(art,angle,values,duration=.9,repeat=false)=>`<g transform="rotate(${angle})">${art}${transform('rotate',values,duration,repeat)}</g>`;
const translatePart=(art,x,y,values,duration=.9)=>`<g transform="translate(${x} ${y})">${art}${transform('translate',values,duration)}</g>`;
const travel=(art,route,dur,start=0)=>`<g opacity="0">${art}
  <animateMotion path="${route}" dur="${dur}s" begin="${start}s" repeatCount="indefinite" rotate="auto"/>
  <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.07;.92;1" dur="${dur}s" begin="${start}s" repeatCount="indefinite"/>
</g>`;
const gear=(teeth,r,tone)=>circle(0,0,r-3,'#3b5764',tone,2)+
  Array.from({length:teeth},(_,i)=>rotate(i*360/teeth,box(-r*Math.PI/teeth*.60,-r-3,2*r*Math.PI/teeth*.60,8,tone,'#233c47',1))).join('')+
  circle(0,0,r*.63,'#27434f',tone,1.5)+[0,90,180,270].map(a=>rotate(a,line(`M0 -${r*.21}v-${r*.35}`,tone,4))).join('')+
  circle(0,0,r*.19,tone,'#16313a',1.7);

function steering(n,mobile){
  const x=[0,-25,25,0][n],start=[0,0,0,25][n];
  const angle=t=>-t*180/(Math.PI*24);
  const steer=t=>t*.84;
  const rack=box(93,134,174,20,'#426270',steel,4)+
    Array.from({length:24},(_,i)=>box(96+i*7,128,5.5,8,'#7597a3','#203d48',1)).join('')+
    circle(100,145,5,cyan)+circle(260,145,5,cyan);
  const rod=(side,t)=>{
    const a=steer(t)*Math.PI/180;
    const px=(side<0?53:307)-34*Math.sin(a),py=107+34*Math.cos(a);
    const rx=(side<0?100:260)+t;
    return `M${rx} 145L${px.toFixed(2)} ${py.toFixed(2)}`;
  };
  const tires=([53,307]).map(cx=>{
    const tire=box(-15,-33,30,66,'#23333e','#8ba6af',7)+
      [-22,-12,-2,8,18].map(y=>line(`M-11 ${y}h7m8 0h7`,'#64848f',2)).join('')+
      box(-4,-23,8,46,'#435e69',steel,3)+line('M0 11v23',amber,5)+circle(0,34,4.5,amber,'#553f32');
    return at(cx,107,rotatePart(tire,steer(x),`${steer(start)};${steer(x)}`));
  }).join('');
  const rods=[-1,1].map(s=>line(rod(s,x),cyan,4.5,change('d',[start,(start+x)/2,x].map(t=>rod(s,t)).join(';')))).join('');
  const art=field()+center(180,17,'FRONT AXLE · VIEW FROM ABOVE',11,ink)+
    line('M180 35v74','#688794',10)+box(166,33,28,18,'#314a54',steel,5)+
    line('M33 109h294','#45606c',7)+translatePart(rack,x,0,`${start} 0;${x} 0`)+
    at(180,105,rotatePart(gear(22,24,amber),angle(x),`${angle(start)};${angle(x)}`))+
    rods+tires+label(205,74,'PINION',10,amber)+label(181,177,'RACK &amp; TIE RODS',10,cyan,'middle')+
    (n ? pointer(`M${n===2?142:217} 188h${n===2?72:-72}`,n===2?214:145,188,n===2?0:180,green) : line('M180 184v10',green,2))+
    center(180,215,['The rack is centered and the wheels point ahead.','Rack travel pulls the steering arms left.','Reversed pinion motion pushes the rack right.','The rack and steering arms return to neutral.'][n],11,green);
  return frame(mobile,'Rack-and-pinion steering',['Centered','Turn left','Turn right','Return to center'][n],art,
    [['PINION',['At reference','Clockwise','Counterclockwise','Returns'][n],amber],
     ['RACK',['Centered','Moves left','Moves right','Recenters'][n],cyan],
     ['WHEELS',['Straight','Point left','Point right','Straight'][n],green]],
    ['The pinion converts rotation into rack travel.', 'Tie rods transmit the motion to the wheel arms.']);
}

function camValve(n,mobile){
  const a0=[0,0,90,180][n], a1=[0,90,180,270][n];
  const angles=Array.from({length:9},(_,i)=>a0+(a1-a0)*i/8);
  const above=a=>{
    const q=a*Math.PI/180;
    return 160+13*Math.cos(q)-Math.sqrt(39*39-(13*Math.sin(q))**2);
  };
  const end=above(a1), lift=134-end;
  const spring = position=>{
    const bottom=position-20, top=72, turns=8;
    let d='M225 72';
    for(let i=1;i<=turns;i++)d+=`L${225+(i%2?-10:10)} ${(top+(bottom-top)*i/(turns+1)).toFixed(2)}`;
    return d+`L225 ${bottom}`;
  };
  const lobe=circle(0,13,39,'#526775',steel,2.2)+circle(8,36,7,'#73654f',amber,1.8)+line('M0 0l9 31',amber,3);
  const follower=box(153,126,54,8,'#74939d',ink,3)+line('M180 55v72',steel,9)+
    shape('M153 53q27-13 54 0v7h-54Z','#5c8491',cyan,2)+line('M160 114h65',amber,5);
  const art=field()+center(180,16,'CAM, FOLLOWER AND SPRING · CUTAWAY',11,ink)+
    pathSeat() + at(180,160,rotatePart(lobe,a1,`${a0};${a1}`,1))+circle(180,160,11,'#293b43',amber,2)+
    line(spring(end),amber,2.1,change('d',angles.map(a=>spring(above(a))).join(';'),1))+
    line('M214 72h22',steel,4)+
    translatePart(follower,0,-lift,angles.map(a=>`0 ${above(a)-134}`).join(';'),1)+
    label(25,45,'VALVE SEAT',10,cyan)+line('M100 46l34 11',dim,1.4)+
    label(243,88,'SPRING',10,amber)+label(30,114,'FOLLOWER',10,muted)+line('M104 112l44 12',dim,1.4)+
    label(247,155,'CAM LOBE',10,amber)+line('M234 152l-16 4',dim,1.4)+
    center(180,215,['The base circle leaves the valve seated.','The rising flank lifts the follower.','The nose gives the greatest illustrated lift.','The falling flank lets the spring return the valve.'][n],11,green);
  return frame(mobile,'Cam-operated valve',['Base circle','Rising flank','Cam nose','Falling flank'][n],art,
    [['CAM CONTACT',['Base circle','Rising flank','Nose','Falling flank'][n],amber],
     ['VALVE LIFT',['Closed','Increasing','Peak','Decreasing'][n],cyan],
     ['SPRING',['Holds shut','Compresses','Most compressed','Returns follower'][n],green]],
    ['The spring keeps the follower against the cam.', 'The lobe profile sets the valve’s lift.']);
}

function pathSeat(){
  return line('M106 65h44l7-10M254 65h-44l-7-10','#728d99',5)+
    line('M116 62h29m70 0h29','#9aafb4',1.6);
}

function flywheel(n,mobile){
  const joules=[0,100,400,900][n],bar=joules/900*150;
  const rotor=circle(0,0,66,'#395862',steel,3)+circle(0,0,52,'#2a424d','#8fa9af',2)+
    [0,60,120,180,240,300].map(a=>rotate(a,shape('M-6 -15l-11-33 11-8 10 27 4 13Z','#75939c','#243e49',1.6)+
      circle(0,-59,3.2,'#213740',steel))).join('')+
    line('M0-50v-13',amber,6)+circle(0,0,19,'#607e87',steel,2)+
    shape('M-6-5l5-4 7 4v10l-6 4-6-4Z',amber,'#6c563a');
  const wheel=n?rotatePart(rotor,0,'0;360',5.4/n,true):rotor;
  const barArt=box(185,77,157,38,'#203844','#5e7e87',6)+box(189,81,149,30,'#152b34','none',3)+
    `<rect x="189" y="81" width="${bar*.99}" height="30" rx="3" fill="#4c8b85" stroke="${cyan}">${n?change('width',`0;${bar*.99}`,.85):''}</rect>`;
  const art=field()+center(180,17,'SAME FLYWHEEL · SAME MOMENT OF INERTIA',10.5,ink)+
    box(21,90,142,24,'#395560',steel,5)+box(17,186,148,10,'#465b65',steel,3)+
    line('M39 184v-27m106 27v-27','#567582',6)+at(92,108,wheel)+
    label(185,64,'STORED ENERGY',11,cyan)+barArt+center(263,101,joules+' J',14,ink)+
    box(185,126,157,60,'#253f49','#54747d',6)+center(264,148,'E = ½ I ω²',17,amber)+
    center(264,171,'I = 2 kg m²',11,muted)+
    center(180,214,['A stationary flywheel has no rotational energy.','At 10 rad/s the model stores 100 J.','Doubling speed quadruples stored energy.','At 30 rad/s the same wheel stores 900 J.'][n],11,green);
  return frame(mobile,'Flywheel energy',[0,10,20,30][n]+' rad/s',art,
    [['ANGULAR SPEED',n*10+' rad/s',cyan],['MOMENT OF INERTIA','2 kg m²',amber],['STORED ENERGY',joules+' J',green]],
    ['The rim spins with the shaft and stores kinetic energy.', 'Motion is slowed for illustration.']);
}

function pulley(radius){
  return circle(0,0,radius,'#334d57',steel,2.5)+circle(0,0,radius*.83,'#668791','#263f4a',1.6)+
    [0,90,180,270].map(a=>rotate(a,shape(`M-4 -8l-5 -${radius*.60}h17L5 -8Z`,'#385560','#8dabb0',1.05))).join('')+
    circle(0,0,radius*.23,'#cda469','#4b493e',2)+line(`M-3 -${radius*.60}v-${radius*.2}`,amber,3.5);
}

function beltDrive(n,mobile){
  const r1=35,r2=[35,70,17.5,35][n],x1=70,x2=269,y=113;
  const offset=-(r2-r1)/(x2-x1),normal=Math.sqrt(1-offset*offset);
  const topLeft=[x1+offset*r1,y-normal*r1],topRight=[x2+offset*r2,y-normal*r2];
  const lowLeft=[x1+offset*r1,y+normal*r1],lowRight=[x2+offset*r2,y+normal*r2];
  const loop=`M${topLeft.join(' ')}L${topRight.join(' ')}A${r2} ${r2} 0 ${r2>r1?1:0} 1 ${lowRight.join(' ')}L${lowLeft.join(' ')}A${r1} ${r1} 0 ${r1>r2?1:0} 1 ${topLeft.join(' ')}Z`;
  const radii=[4.1,8.2,2.05,6.7];
  const belt=shape(loop,'none','#0d242d',12)+shape(loop,'none',n===3?'#c58d66':'#5b9faf',7)+
    [0,.65,1.30,1.95].map(t=>travel(shape('M-9 -2.2h15l4 2.2-4 2.2H-9Z',n===3?amber:cyan),loop,3.4,t)).join('');
  const art=field()+center(180,17,'OPEN BELT · COMMON DIRECTION',11,ink)+
    at(x1,y,rotatePart(pulley(r1),0,'0;360',4.1,true))+
    at(x2,y,rotatePart(pulley(r2),0,'0;360',radii[n],true))+belt+
    label(27,181,'INPUT',10,cyan)+label(27,196,'Ø 100 mm',11,amber)+
    label(328,196,'Ø '+[100,200,50,100][n]+' mm',11,amber,'end')+
    (n===3?line('M302 93q10 20 0 43',coral,4,`<animate attributeName="opacity" values=".4;1;.4" dur="1.2s" repeatCount="indefinite"/>`)+
      label(337,70,'SLIP HEAT',9,coral,'end'):'')+
    center(180,215,n===3?'The belt moves faster than the slipping pulley.':'The belt’s linear speed links the two rim speeds.',11,n===3?coral:green);
  return frame(mobile,'Open belt drive',['Equal pulleys','Double output diameter','Half output diameter','Belt slips'][n],art,
    [['INPUT SPEED','100 rpm',cyan],['OUTPUT SPEED',['100 rpm','50 rpm','200 rpm','Ratio changes'][n],amber],
     ['BELT CONTACT',n===3?'Slipping':'No slip assumed',n===3?coral:green]],
    ['At the same belt speed, a larger pulley turns more slowly.', 'Slip can convert some mechanical energy to heat.']);
}

function wormGear(n,mobile){
  const teeth=[10,20,40,80][n],period=teeth*.95,rad=44+n*2,cy=92+rad;
  const wx=52,wy=61,ww=264,wh=32;
  const wormRidge=i=>`M${wx+i*20} ${wy+2}l14 28`;
  const threads=Array.from({length:16},(_,i)=>line(wormRidge(i-1),'#e1a96d',4)+line(wormRidge(i-1)+ 'l2 -1','#8d6556',1)).join('');
  const worm=box(wx,wy,ww,wh,'#6c6062',steel,16)+
    '<defs><clipPath id="worm-profile"><rect x="52" y="61" width="264" height="32" rx="16"/></clipPath></defs>'+
    `<g clip-path="url(#worm-profile)"><g>${threads}${transform('translate','-20 0;0 0',.95,true)}</g></g>`+
    line('M38 77H25M318 77h15',steel,8)+line('M74 71h220','#b19a8e',1.6);
  const teethWheel=gear(teeth,rad,steel);
  const art=field()+center(180,17,'CROSSED SHAFTS · SIDE CUTAWAY',11,ink)+
    center(180,45,'SINGLE-START WORM',10,amber)+
    at(183,cy,rotatePart(teethWheel,0,'0;360',period,true))+worm+
    pointer('M142 106h32',174,106,0,amber)+
    label(19,141,'OUTPUT',10,cyan)+label(19,158,'WHEEL',10,cyan)+line('M80 149h43',dim,1.4)+
    label(335,156,teeth+' TEETH',11,amber,'end')+
    center(180,215,'One worm turn advances the wheel by one tooth.',11,green);
  return frame(mobile,'Worm gear reduction',teeth+' wheel teeth',art,
    [['INPUT SPEED','800 rpm',cyan],['WHEEL SPEED',800/teeth+' rpm',amber],['REDUCTION',teeth+' to 1',green]],
    ['The worm thread and wheel turn on crossed axes.', 'The pitch and motion are schematic.']);
}

const fluid=shape('M-8 -2.5h12l5 2.5-5 2.5H-8Z',cyan);
const returning=shape('M-8 -2.5h12l5 2.5-5 2.5H-8Z',amber);

function cylinderBody(piston,start,left,right) {
  const leftWidth=piston-54, rightEdge=piston+14;
  const rod=box(0,75,155,12,'#77959f','#a6b9be',3)+circle(153,81,8,'#4d6e7a',steel,2)+circle(153,81,3,'#162f3a')+
    box(-7,57,15,48,'#93adb7','#294c58',3)+line('M-4 59v44m8-44v44','#bed2d6',1.1);
  return box(43,49,218,64,'#526c75',steel,6)+box(51,55,199,52,'#253d48','#91aab0',4)+
    `<rect x="54" y="58" width="${leftWidth}" height="46" fill="${left}">${start!==piston?change('width',`${start-54};${leftWidth}`,.92):''}</rect>
      <rect x="${rightEdge}" y="58" width="${246-rightEdge}" height="46" fill="${right}">${start!==piston
      ?change('x',`${start+14};${rightEdge}`,.92)+change('width',`${232-start};${246-rightEdge}`,.92):''}</rect>`+
    box(241,55,12,52,'#607f88','#9fb0b6',3)+
    translatePart(rod,piston,0,`${start} 0;${piston} 0`,.92)+
    line('M49 112v7m185-7v7','#9eb5b9',3);
}

function hydraulic(n,mobile){
  const moving=n===1||n===2;
  const p=[150,191,110,150][n],start=moving?(n===1?110:191):p;
  const capPipe='M100 169H54V130H78V112',rodPipe='M217 169h18v-39h-11v-18';
  const valve=box(97,149,123,34,'#2b4653','#8ca6ae',6)+
    (n===0?line('M111 158v15m96-15v15',steel,3) : n===3?line('M113 157l14 16m0-16-14 16',coral,2.8)
      :pointer(n===1?'M137 168h43':'M180 168h-43',n===1?180:137,168,n===1?0:180,cyan));
  const feed=n===1?capPipe:'M217 169h18v-39h-11v-18';
  const drain=n===1?'M224 112v18h11v39h-18':'M78 112v18H54v39h46';
  const art=field()+center(180,17,'DOUBLE-ACTING CYLINDER · HYDRAULIC CUTAWAY',10.5,ink)+
    label(68,40,'CAP END',10,cyan)+label(231,40,'ROD END',10,amber,'end')+
    cylinderBody(p,start,n===1?'#43788b':'#3b5964',n===2?'#43788b':'#4d5552')+
    line(capPipe,n===1?cyan:steel,3)+line(rodPipe,n===2?cyan:n===3?coral:steel,3)+
    label(158,196,'DIRECTIONAL VALVE',9,muted,'middle')+valve+
    (moving?travel(fluid,feed,1.45,.05)+travel(returning,drain,1.55,.17)+
      arrow(n===1?78:224,117,270,cyan)+arrow(n===1?235:54,151,90,amber)+
      label(25,157,n===1?'FEED':'RETURN',9,n===1?cyan:amber)+label(331,157,n===2?'FEED':'RETURN',9,n===2?cyan:amber,'end')+
      pointer(n===1?'M270 46h49':'M257 46h-41',n===1?319:216,46,n===1?0:180,green):'')+
    (n===3?line('M227 135l16 12m0-12-16 12',coral,3)+label(268,145,'BLOCKED',9,coral):'')+
    center(180,215,['The closed valve holds both chamber ports.','Cap-end pressure extends the rod.','Rod-end pressure retracts the rod.','Blocked return prevents sustained movement.'][n],11,green);
  return frame(mobile,'Hydraulic cylinder',['Neutral','Extend','Retract','Blocked return'][n],art,
    [['PUMP FEED',['Isolated','Cap end','Rod end','Path blocked'][n],cyan],
     ['RETURN',['Isolated','Rod end','Cap end','Unavailable'][n],amber],
     ['PISTON',['Held','Extends','Retracts','Stops moving'][n],green]],
    ['Liquid enters one chamber as the other drains.', 'Blocked return can raise pressure in a real system.']);
}

function pneumatic(n,mobile){
  const piston=[130,148,169,191][n],start=130;
  const width=n*38,air=shape('M-11 -3q6-4 11 0t11 0v3q-5 4-11 0t-11 0Z',cyan);
  const art=field()+center(180,17,'COMPRESSED AIR · PISTON CUTAWAY',11,ink)+
    label(42,40,n?'PRESSURIZED SIDE':'BOTH SIDES VENTED',10,cyan)+label(325,42,'EXHAUST',10,amber,'end')+
    cylinderBody(piston,start,n?'#446c82':'#3b535f','#3f5261')+
    line('M74 113v20H35v18M223 113v20h74v18',steel,3)+
    line('M29 151h13m-10 5h7m251-5h13m-10 5h7',steel,1.7)+
    (n?travel(air,'M30 156V133h44v-20',1.14,.06)+travel(air,'M223 113v20h74v25',1.45,.22)+arrow(74,117,270,cyan)+arrow(297,148,90,amber)+
      pointer('M263 104h58',321,104,0,green):'')+
    box(73,159,177,31,'#223c48','#597b84',5)+box(79,179,164,6,'#14303d','none',2)+
    (n?`<rect x="79" y="179" width="${width}" height="6" rx="2" fill="${green}">${change('width',`0;${width}`,.92)}</rect>`:'')+
    center(162,172,'IDEAL FORCE · '+n*100+' N',10,green)+
    center(180,214,'Force increases with pressure difference at fixed area.',11,ink);
  return frame(mobile,'Pneumatic cylinder',['Vented','100 kPa difference','200 kPa difference','300 kPa difference'][n],art,
    [['PRESSURE DIFFERENCE',n*100+' kPa',cyan],['EFFECTIVE AREA','0.001 m²',amber],['IDEAL FORCE',n*100+' N',green]],
    ['Force equals pressure difference times effective area.', 'Actual travel depends on load and airflow.']);
}

function brake(n,mobile){
  const gripping=n===1||n===2, hot=n>=2;
  const rotor=circle(0,0,64,hot?'#714c4b':'#557683',hot?coral:steel,2.6)+circle(0,0,46,'#38515c','#78929b',2)+
    Array.from({length:12},(_,i)=>rotate(i*30,circle(0,-55,3,'#1d3540','#8baab3',1))).join('')+
    [0,72,144,216,288].map(a=>rotate(a,line('M0 -16v-24','#73939b',3))).join('')+circle(0,0,12,'#6b8791',steel,2);
  const dur=[2.9,3.2,5.4,5.3][n];
  const pad=box(-7,0,14,50,hot?'#ae6655':'#627e84',hot?coral:steel,3);
  const heat=shape('M-8 4q7-7 1-13l5-6q7 7 2 17Z','#df9872',coral,.9);
  const art=field()+center(180,17,'DISC BRAKE · FACE AND EDGE VIEWS',11,ink)+
    at(90,107,rotatePart(rotor,0,'0;360',dur,true))+
    shape('M117 48q43 12 44 42l-15 22-19-4 5-35-18-7Z','#735d64','#d09c99',2)+
    label(42,183,'VENTED ROTOR',10,muted)+
    box(187,33,154,149,'#203944','#52727e',8)+
    center(263,52,'PAD-TO-ROTOR CONTACT',9,ink)+line('M209 69h107v20m-107-20v20','#937d86',8)+
    box(255,76,17,82,hot?'#a26c59':'#678892',hot?coral:steel,4)+
    translatePart(pad,gripping?248:230,94,gripping?'230 94;248 94':'248 94;230 94',.75)+
    translatePart(pad,gripping?279:297,94,gripping?'297 94;279 94':'279 94;297 94',.75)+
    (gripping?pointer('M207 121h26',233,121,0,amber)+pointer('M321 121h-28',293,121,180,amber):'')+
    (n===2?line('M253 112v29m20-29v29',coral,2.6)+center(263,169,'SLIDING HEATS THE PARTS',8.5,coral):'')+
    (n===3?line('M53 63q-6-8 0-16m37 12q-6-8 0-16m37 20q-6-8 0-16',coral,2)+
      [0,.22,.44].map((t,i)=>travel(heat,`M${45+i*38} 66q-9-20 5-33`,1.18,t)).join('')+
      center(263,169,'HEAT LEAVES THE ROTOR',8.5,coral):'')+
    center(180,215,['Pads clear the spinning disc.','The caliper squeezes both rotor faces.','Friction opposes rotation and heats the parts.','Released pads clear the cooling disc.'][n],11,green);
  return frame(mobile,'Disc brake and heat',['Released','Pads contact','Sliding friction','Cooling'][n],art,
    [['PAD POSITION',['Clear','Contact','Contact','Clear'][n],amber],['ROTOR',['Turning','Squeezed','Braking','Releasing heat'][n],cyan],
     ['ENERGY',['Little braking','Contact force','Frictional heat','Heat to air'][n],hot?coral:green]],
    ['A caliper pushes both pads toward the rotor.', 'Braking heats the rotor and pads. They cool over time.']);
}

function springEnergy(n,mobile){
  const x=168+n*38;
  const coil=end=>{
    const turns=11, span=(end-60)/turns;
    let d='M39 105H60';
    for(let i=0;i<turns;i++)d+=`q${(span*.25).toFixed(2)} -21 ${(span*.5).toFixed(2)} 0t${(span*.5).toFixed(2)} 0`;
    return d+`H${end+8}`;
  };
  const hook=shape('M-3 97q-13-10-6 12 2 7 11 4l6-8','#263b48',cyan,3);
  const loadBlock=box(4,79,54,51,'#546a70',steel,7)+box(18,88,27,31,'#455f68','#87a1a6',4);
  const stored=['0','0.125','0.5','1.125'][n];
  const art=field()+center(180,17,'TENSION SPRING · FIXED ANCHOR',11,ink)+
    box(18,58,21,89,'#526d77',steel,4)+line('M20 67l16 13m-16-1 16 13m-16-1 16 13m-16-1 16 13m-16-1 16 13','#87a1a8',1.5)+
    line(coil(x),cyan,3,change('d',coil(168)+';'+coil(x),.94))+
    translatePart(hook+loadBlock,x,0,`168 0;${x} 0`,.94)+
    line('M56 144H325',steel,1.4)+[168,206,244,282].map((px,i)=>line(`M${px} 138v11`,i===n?amber:steel,2)+center(px,165,(i*5)+' cm',10,i===n?amber:muted)).join('')+
    (n?pointer(`M169 184h${x-170}`,x-1,184,0,amber):'')+
    center(180,214,'Force grows with extension. Stored energy grows faster.',11,green);
  return frame(mobile,'Elastic spring energy',n*5+' cm extension',art,
    [['EXTENSION',n*5+' cm',cyan],['SPRING FORCE',n*5+' N',amber],['STORED ENERGY',stored+' J',green]],
    ['Ideal spring constant k = 100 N/m.', 'Travel is exaggerated. Real springs have elastic limits.']);
}

function siphon(n,mobile){
  const sourceLevel=n===2?121:n===3?143:103, receiveLevel=n===2?121:163;
  const tube='M92 135V73Q92 55 110 55H249Q269 55 269 74V178';
  const shown=n===3?'M92 129V86Q92 55 110 55H249Q269 55 269 74V178':tube;
  const tank=(x,y)=>line(`M${x} ${y}v87h122v-87`,steel,5);
  const water=(x,y,h)=>box(x,y,117,h,'#416d82','#74adc0',1)+line(`M${x} ${y}h117`,cyan,1.9);
  const airGap=n===0?line('M137 55h74','#a6a89c',9):n===3?line('M92 110v23','#b5ad98',8):'';
  const art=field()+center(180,17,'TWO VESSELS · SIPHON CUTAWAY',11,ink)+
    water(22,sourceLevel,178-sourceLevel)+water(223,receiveLevel,199-receiveLevel)+tank(19,93)+tank(220,114)+
    line(tube,'#698991',15)+line(shown,n===0?'#5e6670':'#46a5bb',8)+(n===0?line('M92 135v-28m177 71v-12','#46a5bb',7):'')+airGap+
    label(21,68,'UPPER VESSEL',10,muted)+label(239,208,'RECEIVER',10,muted)+
    (n===1?[0,.50,1].map(t=>travel(fluid,tube,2.1,t)).join('')+
      label(183,77,'CONTINUOUS COLUMN',9,cyan,'middle'):n===2?line('M147 121h74',amber,2)+center(185,142,'EQUAL LEVELS',9,amber):
      label(176,77,n===0?'HIGH SECTION CONTAINS AIR':'AIR BREAKS THE COLUMN',9,amber,'middle'))+
    (n===3?circle(92,122,2.5,ink)+circle(92,128,2.0,ink):'')+
    center(180,216,['Air separates the liquid in the two legs.','The lower receiving level drives the flow.','Equal levels remove the driving head.','An air break can stop the flow.'][n],11,green);
  return frame(mobile,'Siphon flow',['Unprimed','Primed, outlet lower','Levels equal','Air enters'][n],art,
    [['LIQUID COLUMN',['Broken','Continuous','Continuous','Interrupted'][n],cyan],['LEVELS',n===2?'Equal':'Receiver lower',amber],
     ['FLOW',['Stopped','Toward receiver','No sustained flow','Can stop'][n],green]],
    ['A siphon needs a continuous liquid column.', 'A height difference can drive flow after priming.']);
}

const scenes=[steering,camValve,flywheel,beltDrive,wormGear,hydraulic,pneumatic,brake,springEnergy,siphon];

export function driveScene(id,state,mobile){
  return scenes[id-101](state,mobile);
}
