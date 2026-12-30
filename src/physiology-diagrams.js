import {frame, label, line, box, circle, arrow, ink, muted, cyan, amber, coral, green, dim, steel} from './electric-diagrams-61-65.js';

const field = () => box(4, 0, 352, 223, '#172f39', '#385562', 13);
const middle = (x, y, text, size = 12, color = muted) => label(x, y, text, size, color, 'middle');
const shape = (path, fill, stroke = 'none', width = 1) =>
  `<path d="${path}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const ellipse = (x, y, rx, ry, fill, stroke = 'none') =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}"/>`;
const place = (x, y, content) => `<g transform="translate(${x} ${y})">${content}</g>`;
const change = (attr, values, seconds, extra = 'fill="freeze"') =>
  `<animate attributeName="${attr}" values="${values}" dur="${seconds}s" ${extra}/>`;
const moving = (art, path, seconds = 1.3, delay = 0, angle = '0') =>
  `<g opacity="0">${art}
    <animateMotion path="${path}" dur="${seconds}s" begin="${delay}s" repeatCount="indefinite" rotate="${angle}"/>
    ${change('opacity', '0;1;1;0', seconds, `keyTimes="0;.08;.88;1" begin="${delay}s" repeatCount="indefinite"`)}
  </g>`;
const slide = (art, values, seconds = .8) =>
  `<g>${art}<animateTransform attributeName="transform" type="translate" values="${values}" dur="${seconds}s" fill="freeze"/></g>`;
const pointer = (d, x, y, angle, color = cyan) => line(d, color, 2.1) + arrow(x, y, angle, color);
const glucose = shape('M0 -5l4 -2 4 2v5l-4 2-4-2Z', '#64503a', amber, 1.5);
const insulin = shape('M-6 -3h3l2 3 3-3h4l-5 6v5h-4v-5Z', '#225666', cyan, 1.2);

function glucoseFeedback(n, mobile) {
  const meal = n === 1;
  const response = n === 2;
  const counts = [5, 12, 9, 6];
  const capillary = 'M23 98H337';
  const gut = shape('M29 28q0-10 11-10h40q15 0 15 12v28q0 9-9 9H39q-10 0-10-9z', '#553744', '#d68ca4', 2) +
    line('M42 28h31q9 0 9 5t-9 6H51q-9 0-9 6t9 6h18q9 0 9 6H44', '#efaab2', 4.5) +
    middle(62, 14, 'INTESTINE', 11);
  const pancreas = shape('M211 50q-11-10 4-16l21-4 25-14 27 4 33-7q17 5 7 16l-31 12-28 13-17 3-23 8q-17 0-18-15Z', '#79513f', amber, 2) +
    line('M224 52q27-13 54-18l32-12', '#ce865e', 2) +
    [[229,45],[246,40],[271,32],[289,30],[308,23]].map(([x,y])=>circle(x,y,response ? 3.2 : 2.5,response ? cyan : '#e4aa74')).join('') +
    middle(268, 71, 'PANCREAS · BETA CELLS', 10, response ? cyan : muted);
  const muscle = shape('M32 164q18-17 80-8l20 16-20 16q-65 8-80-9L20 173Z', '#72424f', '#e1a8b1', 1.7) +
    line('M35 171q35-13 77-6M43 180q38-1 73-7', '#d9919b', 1.4) +
    [137,149,153].map((x,i)=>circle(x,163+i*9,8,'#564b42',amber)).join('') +
    middle(90, 204, 'MUSCLE & FAT', 10, response ? green : muted);
  const liver = shape('M228 172q1-17 37-25 31-6 70 3 1 18-23 24l-38 9q-28 14-39 4z', '#693f46', '#d88b96', 2) +
    line('M267 151l-7 19 18 8m-18-8-20 1', '#bd7382', 1.6) + middle(284, 204, 'LIVER', 10, response ? green : muted);
  const particles = Array.from({length: counts[n]}, (_, i) =>
    place(29 + i * (286 / (counts[n] - 1)), i % 2 ? 105 : 91, glucose)).join('');
  const art = field() + gut + pancreas +
    box(14, 81, 332, 35, '#4f333e', '#bb7182', 7) + particles +
    moving(glucose, capillary, 2.3) + moving(glucose, capillary, 2.3, .8) +
    middle(180, 130, 'BLOODSTREAM', 10, muted) +
    (meal ? pointer('M64 67v13',64,80,90,amber) + moving(glucose, 'M64 59v42', 1, .05) +
      pointer('M278 80V75',278,75,270,amber) : '') +
    (response ? pointer('M246 71v9',246,80,90,cyan) + moving(insulin, 'M246 57v42h-95l-45 51', 1.3) +
      moving(insulin, 'M270 51V99h35v44', 1.05, .18) + moving(glucose, 'M140 103l-58 53', 1, .32) +
      pointer('M105 120l-14 27',91,147,117,cyan) + pointer('M284 120v22',284,142,90,cyan) : '') +
    (n === 3 ? pointer('M327 80q-8-8-19-9',308,71,190,green) : '') +
    muscle + liver + middle(180, 217, ['A regulated baseline before the meal.', 'Absorption adds glucose to blood.', 'Insulin signals uptake and reduces liver output.', 'Falling glucose reduces the release stimulus.'][n], 11, n >= 2 ? green : amber);
  return frame(mobile, 'Blood glucose feedback', ['Before a meal','Glucose rises after absorption','Beta cells release insulin','Glucose returns toward baseline'][n], art,
    [['BLOOD GLUCOSE', ['Baseline','Rising','Elevated','Falling'][n], amber], ['INSULIN SIGNAL', ['Basal','Increasing','Active','Easing'][n], cyan],
     ['RESPONSE', ['Baseline','Glucose sensed','Uptake rises','Feedback eases'][n], green]],
    ['Glucose enters muscle and fat more readily with insulin.', 'The liver stores more glucose and releases less.']);
}


const platelet = shape('M-7 -2l3-4 5 1 5-2 2 5-2 6-6 1-6-2Z','#aa7548',amber,1.2) + circle(-1,0,1.3,amber);
const redCell = ellipse(0, 0, 12, 6, '#ab4e64', '#f593a1') + ellipse(0, 0, 6.5, 2.4, '#74364c', '#d47b8f');

function clot(n, mobile) {
  const injured = n === 1 || n === 2;
  const fibrin = n === 2;
  const repair = n === 3;
  const upper = injured
    ? 'M16 64H112l16 10 12-13 15 8 14-21 16 13 18-3 10 16 17-10h114'
    : 'M16 64H344';
  const inner = injured
    ? 'M16 76H112l16 10 12-13 15 8 14-21 16 13 18-3 10 16 17-10h114'
    : 'M16 76H344';
  const site = [[132,81],[147,83],[164,73],[180,79],[198,79],[210,84],[150,94],[171,91],[191,93],[178,101]];
  const mesh = [
    'M129 81l48 28 40-26', 'M141 76l17 27 31-28 15 28', 'M150 75l41 33 18-23',
    'M136 94l41-26 43 25', 'M128 88l88 7', 'M156 101l14-30 26 29'
  ].map(d => line(d, cyan, 1.6, change('opacity','0;1;1',.85))).join('');
  const fragments = [[141,75],[171,76],[191,73]].map(([x,y],i)=>
    place(x,y, `<g>${shape('M-5 1l4-4 4 3-1 3Z','#6d624c',amber)}${change('opacity','1;.32;.2',.8+i*.2)}</g>`)).join('');
  const art = field() + middle(180, 19, 'BLOOD VESSEL · LONGITUDINAL CUTAWAY', 11) +
    box(15, 64, 330, 96, '#422b3b', '#a4657c', 7) +
    line(upper, '#cb8495', 9) + line(inner, '#e2a1af', 2.3) +
    line('M16 151H344', '#cb8495', 9) + line('M16 144H344', '#e2a1af', 2.3) +
    (injured ? pointer('M168 27v18',168,46,90,coral) + label(176,40,'WALL INJURY',10,coral)
      : label(27,49,repair ? 'REPAIRED LINING' : 'CONTINUOUS LINING',10,repair ? green : muted)) +
    [[56,99],[88,130],[244,103],[297,125]].map(([x,y],i)=>place(x,y,`<g transform="rotate(${i % 2 ? -13 : 10})">${redCell}</g>`)).join('') +
    moving(redCell,'M24 119q144 25 310 0', 2.5, 0, 'auto') +
    moving(redCell,'M24 112q160 31 310 0', 2.5, .65,'auto') +
    (injured ? site.slice(0, fibrin ? 10 : 8).map(([x,y],i)=>
      place(x,y,n === 1 && i >= 3 ? slide(platelet,`-${50+i*6} ${28+i*3};0 0`,.65+i*.07) : platelet)).join('') : '') +
    (fibrin ? mesh : '') + (repair ? line('M126 75H218',green,3) + fragments : '') +
    (!injured && !repair ? place(107,99,platelet)+place(275,92,platelet) : '') +
    label(22,177,'Red cell',11,coral) + place(77,173,redCell) +
    label(101,177,'Platelet',11,amber) + place(155,173,platelet) +
    label(178,177,'Fibrin strands',11,fibrin ? cyan : muted) + line('M269 170l13 7 12-7',fibrin ? cyan : dim,1.8) +
    middle(180,208,['Blood cells pass the intact wall.','Platelets stick and recruit more platelets.','Fibrin reinforces the platelet plug.','The clot breaks down as the lining heals.'][n],12,n===3 ? green : ink);
  return frame(mobile,'Blood clot formation',['Intact vessel','Platelet plug forms','Fibrin stabilizes the plug','Repair and regulated clot removal'][n],art,
    [['VESSEL WALL', ['Intact','Damaged','Plugged','Repaired'][n], coral], ['PLATELETS', ['Circulating','Gathering','Held in mesh','Plug resolving'][n], amber],
     ['FIBRIN', ['Absent','Not shown yet','Reinforcing','Breaking down'][n], cyan]],
    ['Platelets and fibrin help seal the local injury.', 'Simplified stages overlap during healing.']);
}

function bone(n, mobile) {
  const ends = ['M20 74q21-12 37-7l76 7 21 13-12 17 12 14-20 17-79 4q-18 4-35-8z',
    'M342 75q-19-11-40-8l-77 7-20 13 12 17-13 15 20 16 80 4q21 2 38-8z'];
  const marrow = ['M27 96q21-7 57-6l42 4 10 12-13 11-72 4-24-4z',
    'M333 96q-21-7-57-6l-42 4-10 12 13 11 72 4 24-4z'];
  const callusShapes = [
    'M135 87q12-20 40-19 29-2 45 17l-12 18 15 22q-11 19-44 19-35 0-49-19l17-20Z',
    'M124 85q9-33 53-33 46-2 62 31l-11 21 12 24q-18 27-61 27-48 1-62-29l18-21Z',
    'M117 82q12-29 59-34 48-2 65 34l-10 23 14 24q-18 28-67 30-51 0-65-31l15-22Z',
    'M124 74q43-8 108 0l11 22-8 32-13 10q-47 7-98-2l-13-19 4-26Z'
  ];
  const material = ['#733c51','#427675','#9c7955','#ad8d66'][n];
  const accent = [coral,cyan,amber,green][n];
  const struts = n === 2 ? line('M130 97l24-32 34 71 33-62M128 122l45-58 26 72 24-17M135 85l80 30m-75 9 79-37', '#ffcc90',2.2)
    : n === 3 ? shape('M112 95q69-11 132 0v22q-70 7-132 0Z','#724d45','#dfb98b',1.5)
      : n === 1 ? line('M137 91q40-30 82 0m-84 21q43-28 86 0m-79 19q31-19 66-2', '#80b4ae',2.2)
        : [[164,92],[188,93],[174,119],[198,121],[152,114]].map(([x,y])=>place(x,y,redCell)).join('');
  const callus = `<g opacity="1">${shape(callusShapes[n],material,accent,2)}${struts}
    ${change('opacity', '.38;1', .72)}
    <animateTransform attributeName="transform" type="translate" values="28 18;0 0" dur=".8s" fill="freeze" additive="sum"/>
    <animateTransform attributeName="transform" type="scale" values=".84;1" dur=".8s" fill="freeze" additive="sum"/>
    </g>`;
  const art = field() + middle(180,20,'LONG BONE · FRACTURE CROSSING THE SHAFT',11) +
    ends.map(d=>shape(d,'#b89770','#f5c78e',2)).join('') +
    marrow.map(d=>shape(d,'#68474a','#db9c85',1.7)).join('') +
    line('M31 80l86 8m-84 42l87-3m122-39 85-7m-84 46 85 4','#edbf94',1.2) +
    callus +
    (n === 3 ? line('M123 76q60-5 108 0m-108 58q59 8 108 0',green,2) : '') +
    pointer('M179 175v-15',179,158,270,accent) +
    middle(180,190,['BLOOD COLLECTS IN THE GAP','FIBROCARTILAGE BRIDGES THE GAP','NEW WOVEN BONE LINKS THE ENDS','INNER CANAL AND SHAFT RESHAPE'][n],11,accent) +
    middle(180,211,['Inflammation starts the repair process.','A soft bridge stabilizes the break.','Mineralized tissue makes the bridge stiffer.','Bone is reorganized over time.'][n],12);
  return frame(mobile,'Bone repair',['Hematoma','Soft callus','Hard callus','Remodeling'][n],art,
    [['FRACTURE SITE',['Blood collects','Soft callus','Bony callus','Reshaped shaft'][n],accent],['BRIDGE MATERIAL',['Hematoma','Fibrocartilage','Woven bone','Maturing bone'][n],amber],
     ['STRUCTURE',['Gap','Soft bridge','Stiff bridge','Reshaped'][n],green]],
    ['The sequence shows changes at the fracture site.', 'Stages overlap and follow no fixed time scale.']);
}

function vestibular(n, mobile) {
  const tilt = n === 3;
  const bend = [20,0,-20,0][n];
  const canals = [
    'M88 147C46 132 27 98 39 56S95 28 96 57C99 82 88 107 96 136',
    'M96 145C117 100 111 55 140 53S176 85 155 111C143 126 128 141 99 150',
    'M81 146C50 158 20 146 19 126 19 108 51 104 75 115 92 122 98 139 96 149'
  ];
  const canalArt = canals.map((d,i)=>line(d,'#54717c',14) + line(d,i===0&&!tilt ? '#76c3d0' : '#386878',8)).join('');
  const relative = bend ? pointer(bend>0 ? 'M199 87h38' : 'M325 87h-38',bend>0 ? 236 : 287,87,bend>0 ? 0 : 180,cyan) : '';
  const cupula = k => `M258 125C${258+k} 107 ${256+k} 75 255 65L268 65C${268+k} 86 ${268+k} 112 272 125Z`;
  const cupMotion = n === 1 ? cupula(20) + ';' + cupula(0) : bend ? cupula(0) + ';' + cupula(bend) : '';
  const cup = `<path d="${cupula(bend)}" fill="#3f8a8d" stroke="${bend ? amber : steel}" stroke-width="2">${cupMotion ? change('d',cupMotion,.68) : ''}</path>`;
  const hair = (x,y,k) => line(`M${x} ${y}l${k} -13m${-k+3} 13l${k} -15m${-k+3} 15l${k} -11`,'#ecc485',1.5);
  const weighted = box(226,78,74,10,'#848052',amber,3) +
    [233,247,261,276,291].map((x,i)=>shape(`M${x-3} ${78-i%2}l3-6 4 2 0 4Z`,'#e7c881',amber,.8)).join('');
  const ampulla = box(180,34,162,126,'#21404c',bend ? cyan : steel,8) +
    middle(261,54,'AMPULLA CUTAWAY',11) +
    shape('M188 92q37-9 65-28h15q32 19 66 28v24q-37 0-58 14h-24q-29-14-64-13Z','#315b68','#79aaba',1.4) +
    relative + cup + [249,258,267,276].map(x=>hair(x,130,Math.round(bend/4))).join('') +
    line('M242 132q20-5 44 0',coral,3) + middle(260,151,bend ? 'CUPULA DEFLECTS' : 'CUPULA CENTERED',10,bend?amber:muted);
  const otolith = box(180,34,162,126,'#21404c',green,8) +
    middle(261,54,'UTRICLE CUTAWAY',11) +
    shape('M195 106q75 23 128 0v17q-71 29-128 0Z','#405765','#83aeb2') +
    [224,242,260,278,296].map(x=>hair(x,112,7)).join('') +
    place(6,10,slide(weighted,'-13 -11;0 0',.75)) +
    pointer('M318 66v34',318,100,90,cyan) +
    middle(261,149,'WEIGHTED LAYER SHIFTS',10,green);
  const art = field() + middle(180,19,'VESTIBULAR SYSTEM · ONE EAR',11) + canalArt +
    ellipse(96,144,23,19,'#487582',steel) + ellipse(95,157,15,10,tilt ? '#668467' : '#45616c',tilt ? green : steel) +
    ellipse(82,141,10,8,'#6ba1ac',cyan) +
    label(24,183,'Three canals',11,cyan) + label(91,172,'Otolith organs',10,tilt?green:muted) +
    pointer(tilt ? 'M108 158l69-42' : 'M91 141l86-38',177,tilt ? 116 : 103,335,tilt ? green : cyan) +
    (tilt ? otolith : ampulla) +
    (n === 1 ? shape('M21 42q8-15 25-18l-4-4 15 1-7 14-2-5q-13 5-17 16Z','#628c9a',cyan,1) +
      moving(shape('M-8 -2H2l4 2-4 2H-8Z',cyan),'M30 42q6-14 20-17',1.2,0,'auto') : '') +
    middle(180,211,['Fluid inertia bends the cupula as rotation starts.','Fluid catches up and the cupula recenters.','Fluid keeps moving briefly and bends the cupula back.','Gravity shears the weighted layer over hair cells.'][n],11,tilt?green:ink);
  return frame(mobile,'Inner-ear motion sensing',['Rotation starts','Sustained rotation','Rotation stops','Head tilts'][n],art,
    [['SENSING ORGAN',tilt ? 'Utricle / saccule' : 'Semicircular canal',cyan],
    ['STRUCTURE',tilt ? 'Weighted layer' : 'Cupula',amber],
    ['RESPONSE',['Bends one way','Recenters','Bends opposite','Bundles bend'][n],green]],
    ['Canals sense changing rotation in three planes.', 'Otolith organs sense tilt and linear acceleration.']);
}

const odor = shape('M-5 -1L0 -5 5 -1 2 4-3 3Z','#73543a',amber,1.3);

function smell(n, mobile) {
  const signals = [[],[],[0,2],[0,2]][n];
  const pattern = [amber,'#c4b4ee',cyan];
  const airway = 'M25 147C46 119 83 101 116 106 147 110 153 148 144 181';
  const cross = shape('M144 52C112 44 82 56 70 82L32 115l-17 27 28 4 7 16 27 3 7 20 42 10 28-10q12-30 8-64 18-52-18-69Z','#674450','#bc8190',1.8) +
    line(airway,'#1b2d3a',22) + line('M33 143q35-29 77-23m-60 35q39-23 78-15','#a97385',2.2) +
    line('M76 104q18-10 49-1','#dbad88',5.6) +
    pointer('M130 104l44-43',174,61,315,amber) + label(15,178,'NOSTRIL',10,muted);
  const receptorCells = [211,260,309].map((x,i)=>{
    const active = signals.includes(i);
    const contact = n === 1 && (i === 0 || i === 2);
    const color = active ? pattern[i] : contact ? amber : steel;
    const branch = `M${x} 128v13q0 10 ${261-x} 20v8`;
    return line(`M${x-12} 87q12-10 24 0m-22-1-3-11m20 11 3-11`,color,1.6) +
      shape(`M${x} 87q-10 13-5 28l5 13 5-13q5-15-5-28Z`,active?'#496264':'#385563',color,1.5) +
      line(branch,color,active ? 2.5 : 1.2) +
      (active ? moving(shape('M-5 -3h5l4 3-4 3h-5Z',color),branch,n===3?2.5:1.35,i*.18,'auto') : '') +
      middle(x,113,'ABC'[i],10,active?ink:muted);
  }).join('');
  const inset = box(177,31,168,162,'#203944',steel,8) +
    middle(261,48,'OLFACTORY EPITHELIUM',10) +
    box(186,59,150,22,'#47575d','#ad926b',5) + label(193,74,'MUCUS',9,ink) +
    (n ? place(211,74,odor)+place(280,68,odor)+place(309,74,odor) + moving(odor,n===1?'M232 62q-11 0-21 14':'M230 64q24 5 46 15',1.4,.15) : '') +
    receptorCells +
    ellipse(261,169,29,13,n<2?'#3d5260':'#6d604d',n<2?steel:amber) +
    middle(261,173,'BULB',10,ink) +
    label(196,187,n===3 ? 'SAME PATTERN · LOWER RESPONSE' : n===0 ? 'NO ODORANT-DRIVEN PATTERN' : n===1 ? 'ODORANT CONTACTS CILIA' : 'A + C ACTIVE IN THIS EXAMPLE',8.5,n===0?muted:green);
  const art = field() + middle(180,19,'NASAL AIRWAY · MAGNIFIED SENSORY PATCH',11) +
    cross + (n ? [0,.38,.76].map(delay=>moving(odor,'M25 147C52 122 80 105 115 104',1.45,delay)).join('') +
      place(68,121,odor)+place(108,103,odor) : '') +
    (n===0 ? moving(shape('M-6 -2h6l5 2-5 2h-6Z',cyan),'M25 147C52 122 80 105 115 104',1.7,0,'auto') : '') +
    inset + middle(180,212,['Air moves without the example odorant.','The odorant enters mucus at the sensory patch.','A combination of receptors signals to the bulb.','Odor can persist while the response adapts.'][n],11,n ? amber : muted);
  return frame(mobile,'How smell starts',['No odor input','Odor reaches receptor cilia','Receptor combination signals','Sustained odor exposure'][n],art,
    [['ODORANT',['Absent','In mucus','Present','Still present'][n],amber],
    ['RECEPTORS',['Baseline','Bind odorant','A + C example','Same types'][n],cyan],
    ['RESPONSE',['Baseline','Begins','Pattern sent','Adapts'][n],green]],
    ['Different odorants can activate different combinations.', 'Adaptation can reduce the signal during continued exposure.']);
}

const scenes = [glucoseFeedback, clot, bone, vestibular, smell];

export function physiologyScene(id, state, mobile) {
  return scenes[id - 81](state, mobile);
}
