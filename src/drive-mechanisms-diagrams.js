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
    ['A larger driven pulley turns more slowly at the same belt speed.', 'Slip can convert some mechanical energy to heat.']);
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

const scenes=[steering,camValve,flywheel,beltDrive,wormGear];

export function driveScene(id,state,mobile){
  return scenes[id-101](state,mobile);
}
