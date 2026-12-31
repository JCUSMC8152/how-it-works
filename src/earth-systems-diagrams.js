import {frame, label, line, box, circle, arrow, ink, muted, cyan, amber, coral, green, dim, steel} from './electric-diagrams-61-65.js';

const center = (x, y, value, size = 12, color = muted) => label(x, y, value, size, color, 'middle');
const field = () => box(4, 0, 352, 223, '#172f39', '#385562', 13);
const path = (d, fill, stroke = 'none', width = 1) =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const ell = (x,y,rx,ry,fill,stroke='none',width=1) =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
const at = (x,y,art) => `<g transform="translate(${x} ${y})">${art}</g>`;
const rotate = (degrees,art) => `<g transform="rotate(${degrees})">${art}</g>`;
const anim = (attribute,values,duration,extra='fill="freeze"') =>
  `<animate attributeName="${attribute}" values="${values}" dur="${duration}s" ${extra}/>`;
const travel = (art,route,duration=1.3,begin=0,angle='0') =>
  `<g opacity="0">${art}<animateMotion path="${route}" begin="${begin}s" dur="${duration}s" rotate="${angle}" repeatCount="indefinite"/>
  ${anim('opacity','0;1;1;0',duration,`begin="${begin}s" keyTimes="0;.08;.9;1" repeatCount="indefinite"`)}</g>`;
const move = (art,values,duration=.85) =>
  `<g>${art}<animateTransform attributeName="transform" type="translate" values="${values}" dur="${duration}s" fill="freeze"/></g>`;
const point = (d,x,y,angle,color=cyan) => line(d,color,2) + arrow(x,y,angle,color);
const ray = color => path('M-9 -2.2h10l5 2.2-5 2.2h-10Z',color);
const earth = (r) => circle(0,0,r,'#386e81','#87c1d2',1.5) +
  `<g transform="scale(${r/24})">${path('M-17 -8l7-10 8 2 4 6-4 6-5 1-2 9-6-1-3-7Z','#8bac81')}${path('M4 -1q9-11 17-1l-3 10-7 4-2 5-7-7Z','#789d7d')}</g>`;
const moon = (r, angle=0) => rotate(angle,circle(0,0,r,'#293b4c','#b3c2cf',1.2) +
  path(`M0 -${r}a${r} ${r} 0 0 0 0 ${2*r}Z`,'#d7d4c4') +
  circle(-r*.38,-r*.24,r*.17,'#b2ac9e') + circle(-r*.3,r*.38,r*.11,'#a29e95'));
const sun = r => circle(0,0,r,'#b66e43',amber,2) + circle(0,0,r*.7,'#edac65','#ffe5a8',1) +
  Array.from({length:10},(_,i)=>rotate(i*36,line(`M0 -${r+3}v-5`,amber,1.8))).join('');

function seasons(n,mobile) {
  const points = [[36,111],[128,172],[218,111],[128,50]];
  const [x,y]=points[n];
  const dates=['JUN','SEP','DEC','MAR'];
  const focused=n===0?'North':n===2?'South':'Both';
  const orbiter=earth(14)+line('M-8 21l16-42',green,2)+label(8,-15,'N',9,ink);
  const approach=[
    'M47 82Q36 96 36 111','M93 168q15 4 35 4',
    'M207 140q11-14 11-29','M163 54q-15-4-35-4'
  ][n];
  const arriving=`<g opacity="0">${orbiter}
    <animateMotion path="${approach}" dur=".95s" fill="freeze"/>
    ${anim('opacity','1;1;0',1.07,'keyTimes="0;.87;1" fill="freeze"')}
  </g>`;
  const markers=points.map(([px,py],i)=>at(px,py,i===n
    ? circle(0,0,18,'none',amber,2)+`<g>${orbiter}${anim('opacity','0;0;1',1.07,'keyTimes="0;.87;1" fill="freeze"')}</g>`
    : circle(0,0,9,'#254956',steel)+line('M-4 12l8-24',green,1.4))).join('');
  const orbit=ell(127,111,91,61,'none','#69858d',1.6) + at(127,111,sun(19)) +
    point(`M${127+(x-127)*.30} ${111+(y-111)*.3}L${127+(x-127)*.74} ${111+(y-111)*.74}`,
      127+(x-127)*.74,111+(y-111)*.74,Math.atan2(y-111,x-127)*180/Math.PI,amber) +
    travel(ray(amber),`M${127+(x-127)*.29} ${111+(y-111)*.29}L${x} ${y}`,1.05,0,'auto') +
    markers + arriving + dates.map((v,i)=>center(points[i][0],points[i][1]+(i===3?-23:29),v,9,i===n?amber:muted)).join('');
  const lengths=[[75,41],[59,59],[41,75],[59,59]][n];
  const comparison=box(240,35,103,155,'#203b47','#54747e',8) + center(291,53,'DAYLIGHT',11,ink) +
    lengths.map((w,i)=>{
      const yy=81+i*49,tone=i===0?cyan:coral;
      return label(250,yy,i===0?'NORTH':'SOUTH',9,tone)+box(250,yy+6,79,13,'#152b36','#53717b',3) +
        `<rect x="251" y="${yy+7}" width="${w}" height="11" rx="2" fill="${tone}">${anim('width',`59;${w}`,.72)}</rect>`;
    }).join('') + center(291,171,n%2?'Roughly equal':focused+' gets more',10,green);
  const art=field()+center(128,17,'ORBIT · AXES STAY PARALLEL',11)+orbit+comparison+
    center(180,216,['Northern half tilts toward the Sun.','Neither half tilts toward the Sun.','Southern half tilts toward the Sun.','Neither half tilts toward the Sun.'][n],11,amber);
  return frame(mobile,'Earth’s tilt and seasons',['June solstice','September equinox','December solstice','March equinox'][n],art,
    [['TOWARD SUN',n%2?'Neither half':focused+'ern half',amber],
     ['NORTH DAYLIGHT',['Longer','About equal','Shorter','About equal'][n],cyan],
     ['SOUTH DAYLIGHT',['Shorter','About equal','Longer','About equal'][n],coral]],
    ['A tilt toward the Sun brings more direct light and longer days.', 'Orbit and daylight bars are schematic.']);
}

function phases(n,mobile) {
  const positions=[[56,105],[132,174],[208,105],[132,36]];
  const [x,y]=positions[n];
  const names=['New Moon','First quarter','Full Moon','Third quarter'];
  const phaseDisk = (r) => {
    if(n===0)return circle(0,0,r,'#263849',steel,1.6);
    if(n===2)return circle(0,0,r,'#d7d4c4',steel,1.6)+circle(-11,-7,5,'#b7b3a3')+circle(9,10,5,'#b7b3a3');
    return moon(r,n===1?180:0);
  };
  const lineToEarth=point(`M${x} ${y}L132 105`,132+(x-132)*.26,105+(y-105)*.26,Math.atan2(105-y,132-x)*180/Math.PI,green);
  const phaseMotion = [
    'M77 61Q54 80 56 105','M80 155Q100 174 132 174','M190 153Q209 129 208 105','M186 57Q158 36 132 36'
  ][n];
  const motion= `<g opacity="0">${moon(12)}<animateMotion path="${phaseMotion}" dur=".95s" fill="freeze"/>${anim('opacity','1;1;0',1.08,'keyTimes="0;.85;1" fill="freeze"')}</g>`;
  const art=field()+center(138,17,'ORBIT VIEW · NORTH OF THE PLANE',10.5)+
    ell(132,105,76,69,'none','#557582',1.8)+
    [66,105,144].map(yy=>point(`M13 ${yy}h28`,41,yy,0,amber)).join('')+label(15,181,'SUNLIGHT',9,amber)+
    lineToEarth+at(132,105,earth(22))+center(132,115,'EARTH',9,ink)+
    positions.map(([xx,yy],i)=>at(xx,yy,i===n
      ? circle(0,0,16,'none',amber,1.8)+`<g>${moon(12)}${anim('opacity','0;0;1',1.08,'keyTimes="0;.85;1" fill="freeze"')}</g>`
      : moon(7))).join('')+motion+
    box(230,39,113,151,'#203b47','#55747f',8)+center(286,59,'FROM EARTH',11,ink)+
    at(286,109,phaseDisk(31))+center(286,163,['Dark disk','Right half lit','Full face lit','Left half lit'][n],11,cyan)+
    center(180,215,'Sunlight still illuminates about half the Moon.',11,amber);
  return frame(mobile,'The Moon’s phases',names[n],art,
    [['VISIBLE LIGHT',['Near 0%','About 50%','Near 100%','About 50%'][n],amber],
     ['MOON IN SKY',['Near the Sun','East of Sun','Opposite Sun','West of Sun'][n],cyan],
     ['VIEW','North-up example',green]],
    ['We see different portions of the same sunlit half.', 'Ordinary phases are due to viewing geometry.']);
}

function eclipse(n,mobile) {
  const misses=n===0, partial=n===1, ring=n===3;
  const my=misses?49:109;
  const rad=ring?12:20;
  const ex=225, ey=109, er=25;
  const shadow=ring?'M124 96l49 13 79-19v38l-79-19-49 13Z':misses?'M124 29l146 27v-12L124 69Z':'M124 89l142 16v8L124 129Z';
  const outer=misses?'M123 29L262 12v64L123 69Z':'M124 89L270 65v88L124 129Z';
  const shadowShape=path(outer,'#605879','#8980a0',1.1)+path(shadow,'#30344f','#a8a0be',1.1);
  const beamY=misses?49:109;
  const targetY=partial?129:109;
  const solarDisk=circle(0,0,25,'#efad5e','#ffe1a0',1.6);
  const observer= n===0 ? solarDisk : n===1 ? solarDisk+
      '<defs><clipPath id="solar-disk-crop"><circle r="24.7"/></clipPath></defs>'+
      `<g clip-path="url(#solar-disk-crop)">${circle(14,-8,24,'#273746','#97aab6',1)}</g>`
    : n===2 ? circle(0,0,29,'#9b7354',amber,1)+circle(0,0,25,'#202c43',steel,1.4)
    : solarDisk+circle(0,0,18,'#202c43',steel,1.2);
  const lunarSilhouette=at(117,my,circle(0,0,rad,'#49576a','#afbccc',1.8)+circle(-4,-4,4,'#677384')+circle(6,5,3,'#647284'));
  const shadowMotion=move(shadowShape+lunarSilhouette,`0 ${misses?18:-24};0 0`,1.06);
  const art=field()+center(130,17,'ALIGNMENT · SIDE VIEW',11,ink)+
    shadowMotion + at(42,109,sun(20))+
    line(`M66 88l37 ${beamY-88-rad}m-37 42l37 ${beamY-130+rad}`,amber,1.5) +
    travel(ray(amber),`M68 95L101 ${my-rad*.4}`,1.3,0,'auto')+
    at(ex,ey,earth(er))+circle(ex-(partial?15:25),targetY,4,partial?amber:green,ink,1.3)+
    center(42,158,'SUN',10,amber)+center(117,misses?82:158,'MOON',10,muted)+center(ex,158,'EARTH',10,cyan)+
    box(263,40,80,135,'#203b47','#54747e',7)+center(303,59,'OBSERVER',10,ink)+at(303,104,observer)+
    center(303,154,['Uncovered','Crescent','Covered','Ring'][n],11,amber)+
    label(19,181,['SHADOW ABOVE EARTH','PENUMBRA','UMBRA','ANTUMBRA'][n],10,green)+
    center(180,212,['The shadow misses Earth in this example.','Only part of the Sun is blocked.','The Moon’s full shadow reaches the observer.','The apparent Moon leaves a bright ring.'][n],11,ink);
  return frame(mobile,'Solar eclipse geometry',['New Moon misses Earth','Partial eclipse','Total eclipse','Annular eclipse'][n],art,
    [['ALIGNMENT',misses?'Off plane':'Near a node',cyan],['SHADOW',['Misses Earth','Penumbra','Umbra','Antumbra'][n],green],
     ['SOLAR DISK',['Uncovered','Partly covered','Fully covered','Ring visible'][n],amber]],
    ['The paths are schematic and the bodies are enlarged.', 'The inset shows coverage at the selected location.']);
}

function tides(n,mobile) {
  const aligned=n===1, square=n===2, coast=n===3;
  const mode=['Moon-only equilibrium','Sun and Moon aligned','Sun at a right angle','Response at a real coast'][n];
  const rx=[70,88,56][n], ry=[39,37,43][n];
  const bulge=coast?'':`<ellipse cx="159" cy="105" rx="${rx}" ry="${ry}" fill="#3a849a" stroke="${cyan}" stroke-width="2">
   ${anim('rx',`43;${rx}`,.95)}${anim('ry',`47;${ry}`,.95)}</ellipse>`;
  const axis=point('M158 105H81',81,105,180,cyan)+point('M161 105H237',237,105,0,cyan);
  const balance = center(159,17,'EQUILIBRIUM OCEAN · EXAGGERATED',11,ink)+bulge+axis+
    at(159,105,earth(42))+
    (aligned? at(38,105,sun(18))+point('M61 105h14',75,105,0,amber)+center(38,153,'SUN',10,amber) : '') +
    (square?at(159,45,sun(15))+point('M159 68v14',159,82,90,amber)+label(185,47,'SUN',10,amber) : '')+
    at(285,105,moon(15))+center(285,140,'MOON',10,muted)+line('M245 105H264',dim,1.8)+
    center(159,172,'High-water regions lie on opposite sides.',11,cyan)+
    center(180,210,['The Moon stretches the equilibrium shape.','Aligned forcing adds and increases the range.','Right-angle forcing partly offsets the range.'][n],11,amber);
  const waveA='M27 145q29 0 40-29t42 0 38 29 38-29 45 0 35 29 39-29';
  const waveB='M27 153q40 0 59-15t44-4 38 19 45-15 48-4 39 15 37-13';
  const harbor=label(19,21,'COASTAL BASINS',11,ink)+
    path('M15 39q37-12 73 10l26 21-15 19H18Z','#6b7d66','#a2b992',1.4)+
    path('M345 39h-99l-26 11-13 27 22 12h116Z','#6b7d66','#a2b992',1.4)+
    line('M102 69q40 14 103 0',cyan,4)+
    travel(ray(cyan),'M107 68q32 14 97 0',1.1,.1,'auto')+
    center(49,65,'OPEN BAY',9,ink)+center(283,62,'NARROW INLET',9,ink)+
    box(17,98,326,73,'#203b47','#5b7880',6)+line(waveA,cyan,2.4)+line(waveB,amber,2.4)+
    travel(path('M-6 -2h12v4h-12Z',cyan),waveA,2.05,.03,'auto')+
    travel(path('M-6 -2h12v4h-12Z',amber),waveB,2.05,.03,'auto')+
    label(25,188,'OPEN BAY',10,cyan)+label(142,188,'INLET',10,amber)+label(334,188,'TIME →',10,muted,'end')+
    center(180,212,'Different basins can peak at different times.',11,green);
  return frame(mobile,'Moon, Sun and tides',mode,field()+(coast?harbor:balance),
    [['FORCING',['Lunar','Reinforced','Partly offset','Local response'][n],cyan],
     ['RANGE',['Baseline','Larger · spring','Smaller · neap','Varies by basin'][n],amber],
     ['PATTERN',['Two bulges','Aligned axes','Crossed axes','Delayed peaks'][n],green]],
    ['Basin shape and depth change tidal range and timing.', 'The equilibrium sketch omits continents and rotation.']);
}

function river(n,mobile) {
  const oldChannel='M21 58C63 52 101 55 133 82C154 104 108 120 123 150C142 185 209 186 232 151C249 123 205 104 225 82C251 53 289 57 340 74';
  const cut='M21 58C63 52 101 55 133 82C156 100 199 103 225 82C251 53 289 57 340 74';
  const loop='M135 127C122 142 136 161 154 165C178 173 215 161 224 147C229 141 228 133 221 126';
  const flow=n===3?cut:oldChannel;
  const land=box(12,30,336,164,'#384b42','#6a8270',8)+
    ['M28 81q40 12 57 62','M48 101q30 16 44 57','M249 43q30 10 69 37','M260 61q35 10 63 40','M35 181q42-8 62-24']
      .map(d=>line(d,'#577362',1.35)).join('');
  const bars=n===2?path('M141 140q16 21 44 17 17-2 35-17-15 8-34 4-21-5-32-18Z','#b59862','#f6c77e',2):'';
  const cutBank=n===1?line('M120 161q40 39 101 12','#f19379',5.5)+
    point('M104 177l22-11',126,166,335,coral)+label(22,187,'ERODING BANK',9,coral):'';
  const sand=path('M-5 2l2-5 5 1 2 4-4 2Z','#be986a',amber,1.2);
  const art=field()+center(180,17,'RIVER BEND · PLAN VIEW',10.5)+land+
    (n===3?line(loop,'#74694b',27)+line(loop,'#4a8797',16)+label(251,136,'OLD BEND',10,amber):'')+
    line(flow,'#273e42',32)+line(flow,'#467f91',25)+line(flow,'#5b9baa',16)+
    (n===3?line('M142 89q37 18 75-2',cyan,3)+label(144,74,'CUTOFF',10,cyan):'')+
    cutBank+bars+
    [0,.43,.86].map(delay=>travel(path('M-13-2h15l7 2-7 2h-15Z','#9ce3e5'),flow,2.45,delay,'auto')).join('')+
    (n===1?travel(sand,'M131 167q37 27 85 8',1.03,0,'auto'):'')+
    (n===2?travel(sand,'M129 117q13 25 39 34',1.08,.08,'auto')+label(250,152,'POINT BAR',10,amber):'')+
    label(21,46,'IN',9,ink)+label(334,59,'OUT',9,ink,'end')+
    center(180,212,['Flow follows the bend and redistributes sediment.','Flow removes sediment from the outside bank.','Sediment settles on the inside point bar.','The short channel bypasses the old loop.'][n],11,n===1?coral:n===2?amber:cyan);
  return frame(mobile,'River meanders move',['Curved channel','Outer-bank erosion','Inner-bank deposition','Neck cutoff'][n],art,
    [['FLOW',['Around bend','Around outside','Around inside','Shorter route'][n],cyan],
     ['SEDIMENT',['Moving','Bank removed','Point bar grows','Ends can fill'][n],amber],
     ['SHAPE',['Curved','Bend migrates','Bar builds','Old loop isolated'][n],green]],
    ['Erosion and deposition can occur together as a bend migrates.', 'A cutoff can leave a curved oxbow lake.']);
}

const scenes=[seasons,phases,eclipse,tides,river];
export function earthSystemsScene(id,state,mobile){
  return scenes[id-91](state,mobile);
}
