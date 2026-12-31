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

const droplet=path('M0 -7q6 7 6 11a6 6 0 0 1-12 0q0-4 6-11Z','#40859d',cyan,1.2);

function groundwater(n,mobile){
  const pumping=n===3;
  const table=pumping?'M17 103C111 103 151 122 177 151C206 124 231 110 268 108':'M17 103Q125 105 268 113';
  const terrain='M17 57q49-8 83 4 23 8 49 2 56-15 119 6';
  const aquifer='M17 103Q125 105 268 113V174H17Z';
  const depressed='M17 103C111 103 151 122 177 151C206 124 231 110 268 108V174H17Z';
  const sediment=Array.from({length:30},(_,i)=>{
    const x=28+(i%10)*24,y=84+Math.floor(i/10)*30+(i%3)*4;
    return ell(x,y,4+i%3,2.6,i>=10?'#71948d':'#b59470',i>=10?'#8cb7a8':'#d7ac80',.6);
  }).join('');
  const well=box(172,54,10,118,'#274653',steel,3)+box(174,49,18,11,'#5c7377',cyan,2)+
    line('M177 161V54h20V42',cyan,3)+[155,161,167].map(y=>line(`M171 ${y}h12`,steel,1.5)).join('');
  const pores=box(276,69,69,111,'#203a46',steel,6)+center(310,84,'PORE VIEW',8,ink)+
    box(284,94,53,51,n===0?'#493e3e':'#386277',n===0?amber:cyan,4)+
    [[289,100],[311,109],[332,100],[291,133],[312,130],[331,137]].map(([x,y],i)=>circle(x,y,6+i%2,'#99795e','#d0b08a')).join('')+
    center(310,160,n===0?'Moist spaces':'Water-filled',8.5,n===0?amber:cyan);
  const art=field()+center(142,17,'SOIL AND ROCK · CROSS-SECTION',10.5,ink)+
    path(terrain+'V195H17Z','#66513f','#aa8c6b',1.5)+
    `<path d="${pumping?depressed:aquifer}" fill="#3d7182" stroke="#699aad" stroke-width="1.1">${pumping?anim('d','M17 103C111 103 151 109 177 110C206 111 231 112 268 108V174H17Z;'+depressed,1.02):''}</path>`+
    path('M17 175q73 6 141 1t110-1v20H17Z','#424456','#7e7e90',1.1)+sediment+line(terrain,green,2.3)+
    `<path d="${table}" fill="none" stroke="${cyan}" stroke-width="2">${pumping?anim('d','M17 103C111 103 151 109 177 110C206 111 231 112 268 108;'+table,1.02):''}</path>`+
    label(22,96,'WATER TABLE',9,ink)+label(22,187,'LOW-PERMEABILITY LAYER',8.5,muted)+
    (n===0?[38,77,115].map((x,i)=>at(x,47,droplet)+travel(droplet,`M${x} 42V${i===1?73:113}`,1.1,i*.21)).join(''):'')+
    (n===1?point('M220 139h48',267,139,0,cyan):'')+
    (n===2?point('M57 144q82-5 156 12',213,156,13,cyan)+travel(droplet,'M57 144q82-5 156 12',1.82,.09):'')+
    (pumping?well+travel(droplet,'M113 154h64V54h20V40',1.85,.05)+travel(droplet,'M233 150q-32 4-54 15',1.22,.32)+
      point('M92 135l68 23',160,158,19,cyan)+label(201,46,'PUMP',9,cyan):'')+
    pores+center(180,213,['Some infiltrating water reaches the aquifer.','Below the water table, pores are saturated.','Flow follows a difference in hydraulic head.','Pumping draws water toward lower head.'][n],11,ink);
  return frame(mobile,'Groundwater and aquifers',['Infiltration','Water table','Groundwater flow','Pumping well'][n],art,
    [['WATER',['Percolates','Fills pores','Flows through pores','Drains toward well'][n],cyan],
     ['HEAD',['Recharge input','Water table','High → low','Lower near well'][n],green],
     ['MATERIAL','Porous sediment',amber]],
    ['Groundwater occupies connected pores and fractures.', 'The pumping cone represents a local drop in head.']);
}

const crust='#a57c61', crustLine='#ddb097', mantle='#4f3d4b', basalt='#5d647a', magma='#cf7859';

function plates(n,mobile){
  const joint='M178 31l-16 63 26 14-18 74';
  const divergent=
    move(path('M17 92h86l40-10 25 21v28l-29 6H17Z',basalt,steel,1.8),'18 0;0 0',.94)+
    move(path('M343 92h-84l-41-10-25 21v28l29 6h121Z',basalt,steel,1.8),'-18 0;0 0',.94)+
    path('M158 172q12-22 17-60h11q5 43 21 60Z','#663f44',coral,1.6)+
    travel(path('M-6 3l6-8 6 8Z',magma),'M183 166V110',1.1,0)+
    point('M129 66H60',60,66,180,cyan)+point('M230 66h68',298,66,0,cyan)+
    label(24,52,'OCEANIC PLATE',10,ink)+label(336,52,'OCEANIC PLATE',10,ink,'end')+
    center(180,192,'UPWELLING AT THE RIDGE',9,coral);
  const subduction=
    move(path('M17 88h100l30 9 37 23 94 49-10 17-94-49-37-24-27-8H17Z',basalt,steel,1.8),'-18 -9;0 0',.94)+
    path('M165 97l37-6 30-8 18-39 19 39 27-4 47 12v37H221Z',crust,crustLine,1.8)+
    path('M235 114l16-57 9 51-15 11Z','#66404a',coral,1.4)+
    travel(path('M-5 2l5-6 5 6Z',magma),'M245 113l6-55',1.18,0)+
    point('M46 65h76',122,65,0,cyan)+point('M329 66h-41',288,66,180,cyan)+
    center(69,51,'OCEANIC PLATE',10,ink)+center(286,36,'VOLCANIC ARC',10,coral)+
    label(22,192,'SLAB DESCENDS',10,steel);
  const folded='M17 105h69l20-8 17-23 11 12 29-43 20 15 16-22 22 39 10-14 17 34 29 10h66v29h-88l-29 18-33 27-36-12-35-28H17Z';
  const collision=
    `<path d="${folded}" fill="${crust}" stroke="${crustLine}" stroke-width="2">${anim('d','M17 105h69l20-1 17-6 11 3 29-7 20 2 16-2 22 5 10-2 17 4 29 4h66v29h-88l-29 3-33 8-36-3-35-8H17Z;'+folded,1.03)}</path>`+
    move(line('M100 118q34-10 55-32t44-4 46 27M110 130q28-2 48-21t42-6 49 19','#f2c3a0',2),'0 22;0 0',1.03)+
    point('M48 67h73',121,67,0,cyan)+point('M311 67h-72',239,67,180,cyan)+
    label(24,50,'CONTINENT',10,ink)+label(336,50,'CONTINENT',10,ink,'end')+
    center(180,193,'CRUST SHORTENS AND THICKENS',10,amber);
  const transform=
    path('M17 33h164l-19 61 26 14-18 75H17Z','#52685e','#98afa0',1.5)+
    path('M181 33h162v150H170l18-75-26-14Z','#67594d','#be9f80',1.5)+
    move(line('M28 67q47 2 74 29 21 20 61 22','#62bbc8',10),'0 -19;0 0',1.05)+
    move(line('M188 81q48 2 71 29 21 20 79 25','#62bbc8',10),'0 19;0 0',1.05)+
    line(joint,coral,3)+point('M109 60v35',109,96,90,cyan)+point('M247 107V70',247,70,270,cyan)+
    center(180,193,'FAULT OFFSETS THE STREAM',10,coral);
  const art=field()+center(180,17,n===3?'TRANSFORM · MAP VIEW':'PLATE BOUNDARIES · CROSS-SECTION',11,ink)+
    (n===3?'':box(17,83,326,98,mantle,'#896776',7))+
    [divergent,subduction,collision,transform][n]+
    center(180,213,['New crust forms as oceanic plates spread.','A denser plate descends beneath another plate.','Continental crust folds and builds a thick root.','Plates slide sideways along a fault.'][n],11,ink);
  return frame(mobile,'How tectonic plates meet',['Divergent','Oceanic subduction','Continental collision','Transform'][n],art,
    [['MOTION',['Apart','Together','Together','Side by side'][n],cyan],
     ['BOUNDARY',['Spreading ridge','Descending slab','Mountain belt','Strike-slip fault'][n],coral],
     ['CRUST',['New oceanic crust','Slab descends','Thickens','Slides laterally'][n],amber]],
    ['Plate boundaries can take different forms.', 'Geometry and motion are exaggerated.']);
}

const crystal=(x,y,fill=amber)=>at(x,y,path('M-7 4l2-8 7-4 5 6-3 9Z',fill,'#f2d3b1',1.1));
const shard=path('M-8 1l5-7 7-2 5 6-5 8-8 1Z','#88766d','#c3ad9c',1.1);

function cycle(n,mobile){
  const side=(caption,color)=>box(20,34,127,138,'#263c47',steel,8)+box(213,34,127,138,'#263c47',steel,8)+
    center(83,51,'STARTING MATERIAL',9,muted)+center(276,51,caption,10,color);
  const melt=path('M35 113q11-14 28-29 19 14 41 10l24 5v47H35Z','#b26952',coral,2)+
    line('M41 121q24 7 40-2t40-1M42 136q24 7 40-2t40-1','#ed9b67',2.3);
  const cooled=path('M225 124q9-32 40-49 10-8 30 1l28 28v32l-97 12Z','#66636f','#bdafb5',2)+
    [[244,115],[258,96],[271,129],[287,100],[305,120],[293,138]].map(([x,y],i)=>
      at(x,y,`<g>${crystal(0,0,i%2?'#b491a7':'#c09b73')}<animateTransform attributeName="transform" type="scale" values=".15;1" dur="${.65+i*.07}s" fill="freeze"/></g>`)).join('');
  const loose=Array.from({length:14},(_,i)=>at(39+(i%6)*16,137-Math.floor(i/6)*16+i%2*4,shard)).join('');
  const layerStack=[
    ['M224 95q36-8 104 0v15H224Z','#b08d70'],
    ['M224 110h104v13H224Z','#927261'],
    ['M224 123h104v14H224Z','#aa8873'],
    ['M224 137h104v13H224Z','#745d56']
  ].map(([d,c],i)=>move(path(d,c,'#d6ac91',1),`0 -${24-i*7};0 0`,1)).join('');
  const layersLine='M224 103q32-17 52 0t52-1M224 118q39-18 62 0t42 0M224 136q36-19 61-2t43 0';
  const banded=path('M224 98q20-23 52-14 31-9 52 17v42q-34 10-57-1-22 9-47-3Z','#75617c','#c7a8bc',1.7)+
    line(layersLine,'#e8b5a0',3)+[[252,110],[275,125],[299,114]].map(([x,y],i)=>at(x,y,
      `<g transform="rotate(-28)"><ellipse rx="8" ry="3" fill="#d5ad83" stroke="${amber}">
      ${anim('rx','5;8',.82)}${anim('ry','6;3',.82)}</ellipse>
      <animateTransform attributeName="transform" type="rotate" values="${40-i*30};-28" dur=".82s" fill="freeze"/></g>`
    )).join('');
  const pool=path('M225 115q27 8 48-3t53 1v38H225Z','#b3664b',coral,2)+
    line('M232 125q17 11 35 0t48 0m-79 18q18 4 30-2t50-2','#f4a873',2);
  const art=field()+center(180,17,'ROCK MATERIAL · ONE PATHWAY AT A TIME',10.5)+
    side(['IGNEOUS ROCK','SEDIMENTARY ROCK','METAMORPHIC ROCK','MOLTEN MAGMA'][n],amber)+
    [melt,loose,at(83,111,rotate(-13,path('M-41 18l16-46 36-11 33 34-11 27-62 9Z','#7a695e','#be9d86',1.7)))+
      [[61,106],[89,121],[108,101]].map(([x,y])=>crystal(x,y,'#baa284')).join(''),
      at(84,110,path('M-41 18l16-40 36-13 33 30-10 28-62 10Z','#706069','#c0a3ae',1.7))][n]+
    point('M149 105h61',209,105,0,cyan)+center(180,92,['COOL','COMPACT','CHANGE','HEAT'][n],9,cyan)+
    [cooled,layerStack,banded,pool][n]+
    (n===0?travel(path('M-9 -2q5 -6 9 0t9 0v3q-5 5-9 0t-9 0Z',coral),'M62 85L62 57',1.2,0):'')+
    (n===1?point('M276 58v20',276,78,90,amber):'')+
    (n===2?at(276,70,move(path('M-4 -10H4V-4H10L0 6-10-4h6Z',coral),'0 -13;0 0',.9))+
      travel(path('M-6 -2h9l4 2-4 2h-9Z',coral),'M229 118q44-25 90 1',1.52,.05,'auto'):'')+
    (n===3?travel(path('M0 -7q6 8 6 10a6 6 0 0 1-12 0q0-3 6-10Z',magma,amber,1.1),'M269 71v52',1.22,0):'')+
    center(180,198,['Crystals form as molten material cools.','Sediment grains pack and cement into layers.','Minerals and texture change while rock stays solid.','Enough heat produces melt.'][n],11,ink);
  return frame(mobile,'Rock cycle pathways',['Magma cools','Sediments become rock','Heat and pressure','Rock melts'][n],art,
    [['START',['Magma','Loose sediment','Existing rock','Existing rock'][n],coral],
     ['PROCESS',['Crystallize','Compact and cement','Recrystallize','Melt'][n],cyan],
     ['PRODUCT',['Igneous rock','Sedimentary rock','Metamorphic rock','Magma'][n],amber]],
    ['Rocks can take many routes through the cycle.', 'Each scene illustrates a single change.']);
}

const leaf=path('M-10 5q1-17 21-14 3 12-11 17Z','#577a59','#a9ba73',1.5)+line('M-8 8L8-5','#c0c795',1.3);

function compost(n,mobile){
  const shapePile='M23 166q9-26 47-35 16-23 45-26 28-26 57-22 27-4 43 24 43 7 54 28 43 5 61 31Z';
  const base='#68584a',tone=[green,amber,cyan,steel][n];
  const chunks=Array.from({length:34},(_,i)=>{
    const y=103+Math.floor(i/9)*19+i%2*5,w=(y-84)*1.52,x=178-w+i%9*(2*w/9);
    return at(x,y,n===3?ell(0,0,5+i%2,2.7,'#9a8769','#b4a080',.9)
      :i%4===0?rotate((i*29)%360,leaf):rotate(i*17,shard));
  }).join('');
  const pores=[[137,115],[178,106],[214,123],[101,147],[197,143],[254,149]];
  const fillPores=pores.map(([x,y],i)=>ell(x,y,10,i%2+4,n===2?'#447c91':'#192c35',n===2?cyan:'#a99b75',1.25)).join('');
  const waterRising=(x,y)=>at(x,y,`<g>${droplet}<animateTransform attributeName="transform" type="translate" values="0 13;0 0" dur="1.1s" fill="freeze"/></g>`);
  const warmth=path('M-5 4Q3-1-3-6l4-6Q12-1 0 7Z','#d89c69',amber,1.1);
  const leafFragment=at(182,135,`<g transform="scale(.4)"><g opacity=".18">${leaf}
    <animateTransform attributeName="transform" type="scale" values="3.5;1" dur="1.15s" fill="freeze"/>
    ${anim('opacity','1;.18',1.15)}
  </g></g>`);
  const art=field()+center(180,17,'COMPOST PILE · OPEN-PORE CUTAWAY',11,ink)+
    path(shapePile,base,'#c3a68c',1.7)+chunks+fillPores+
    line('M24 167h307','#c29574',1.9)+
    (n===0?point('M64 118l42 18',106,136,23,cyan)+travel(ray(cyan),'M49 114q25 7 58 23',1.18,0,'auto')+
      travel(warmth,'M160 91q9-20 0-44',1.5,.04)+travel(warmth,'M189 93q8-18 3-38',1.65,.27)+
      label(127,60,'HEAT',10,amber)+at(179,119,droplet)+at(242,146,droplet)+leafFragment:'')+
    (n===1?path('M138 90l-4 17 14 8 -5 12m55-35 8 17-16 11', 'none',amber,2)+
      label(145,63,'DRY PORES',10,amber)+travel(path('M-7-1h14v2h-14Z',steel),'M53 115l41 14',1.6,.07,'auto'):'')+
    (n===2?waterRising(136,119)+waterRising(178,109)+waterRising(214,126)+
      point('M219 77l-22 28',197,105,128,cyan)+label(103,64,'WATER FILLS AIR SPACES',10,cyan):'')+
    (n===3?move(at(155,106,shard),'0 -17;0 0',.75)+center(180,65,'FINER, DARKER MATERIAL',10,green):'')+
    center(180,204,['Air and moisture support active breakdown.','Dry material limits decomposer activity.','Water-filled pores restrict oxygen supply.','As food is used up, activity and heat decline.'][n],11,tone);
  return frame(mobile,'How compost breaks down',['Balanced and aerated','Too dry','Waterlogged','Mature compost'][n],art,
    [['MOISTURE',['Suitable','Too low','High','Varies'][n],cyan],
     ['PORES',['Air and water','Mostly air','Mostly water','Open texture'][n],amber],
     ['ACTIVITY',['Active','Slows','Oxygen limited','Lower activity'][n],green]],
    ['Moisture and oxygen both influence decomposition.', 'Heat output usually declines as compost matures.']);
}

const pollen=path('M-6 -2l3-4 5 0 5 4-1 5-4 3-6-1-2-4Z','#b48153',amber,1.3)+circle(1,0,1.4,amber);

function pollination(n,mobile){
  const petals=[
    'M155 133Q83 133 63 94 49 65 71 55 100 53 115 89Z',
    'M168 135Q134 103 146 60 156 33 176 44 187 68 177 108Z',
    'M185 137Q223 133 257 94 276 70 258 60 226 61 207 96Z'
  ].map(d=>path(d,'#744f67','#bc7995',1.55)).join('');
  const style=path('M156 63q9-11 27-1l-7 16v55q16 14 15 34-7 22-24 22-23-3-24-27 1-14 14-29V77Z','#526e59','#a7c482',2);
  const anther=ell(97,73,17,9,'#936546',amber,1.5)+ell(231,79,17,9,'#936546',amber,1.5)+
    line('M94 82q9 39 46 66M231 87q-17 41-49 58','#c1a277',3.2);
  const tube='M168 65q-3 32-2 62 0 19 13 34l-6 11';
  const ovule=ell(168,165,13,14,'#42564a',n===3?green:steel,1.4)+
    (n===3?circle(164,169,3.5,amber)+circle(172,160,3.5,cyan):circle(171,166,3,'#a4bc85'));
  const inset=box(258,112,85,66,'#203c48',steel,6)+
    center(301,127,n===3?'TWO OUTCOMES':'OVULE',9,ink)+
    (n===3?circle(268,142,3.6,amber)+label(278,145,'Embryo',9,amber)+circle(268,159,3.6,cyan)+label(278,162,'Endosperm',9,cyan)
    :center(301,150,['Before transfer','Before fusion','Tube arrives'][n],8.7,muted));
  const art=field()+center(180,17,'FLOWER · REPRODUCTIVE CUTAWAY',11,ink)+petals+anther+style+ovule+
    label(23,67,'ANTHER',10,amber)+label(195,54,'STIGMA',10,green)+label(184,110,'STYLE',10,green)+
    line('M84 69H67M182 61l16-9M189 161h68',steel,1.4)+inset+
    (n===0?placePollenOnAnther():at(168,61,pollen))+
    (n===1?travel(pollen,'M94 67q25-38 74-6',1.02,.04)+point('M113 57q20-15 44-3',155,54,12,amber):'')+
    (n>=2?line(tube,amber,3,n===2?anim('stroke-dashoffset','146;0',1.0):'',n===2?'stroke-dasharray="146"':''):'')+
    (n===3?travel(circle(0,0,3.2,amber),tube,1.23,0)+travel(circle(0,0,3.2,cyan),'M168 68q-1 32-2 59 1 22 6 33',1.23,.24):'')+
    center(180,211,['Pollen is held on the anther.','Compatible pollen lands on the stigma.','A pollen tube grows through the style.','Two fusions begin embryo and endosperm.'][n],11,amber);
  return frame(mobile,'Pollination and seeds',['Pollen on the anther','Transfer to the stigma','Pollen tube grows','Double fertilization'][n],art,
    [['POLLEN',['On anther','On stigma','Germinates','Tube delivered'][n],amber],
     ['OVULE',['Unreached','Unfertilized','Tube approaches','Fertilized'][n],cyan],
     ['OUTCOME',['Before pollination','Pollination','Sperm travel','Seed can form'][n],green]],
    ['Fertilization follows compatible pollination.', 'The fertilized ovule can develop into a seed.']);
}
function placePollenOnAnther(){
  return at(86,66,pollen)+at(99,65,pollen)+at(110,70,pollen)+
    at(101,63,move(rotate(35,pollen),'6 3;0 0',.8));
}

const scenes=[seasons,phases,eclipse,tides,river,groundwater,plates,cycle,compost,pollination];
export function earthSystemsScene(id,state,mobile){
  return scenes[id-91](state,mobile);
}
