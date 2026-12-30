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

function taste(n, mobile) {
  const quality = ['Sweet','Salty','Sour','Bitter'][n];
  const colors = ['#fdad98',cyan,amber,'#d6b6ef'];
  const current = colors[n];
  const stimuli = ['M-7 0l4-5 6-1 4 5-5 5-5 1Z','M-5 -5H5V5H-5Z','M-6 0 0-6 6 0 0 6Z','M-6 2l2-7h7l4 7-5 4Z'];
  const token = shape(stimuli[n], '#465462', current, 1.7);
  const cells = ['M164 62Q103 120 143 157Q177 152 170 68Z',
    'M173 62Q138 125 165 167Q187 151 177 66Z',
    'M181 62Q217 124 192 168Q171 151 177 66Z',
    'M189 62Q251 113 223 155Q182 155 185 64Z'];
  const branches = ['M150 153q13 25 53 25H332','M173 160q16 18 30 18H332','M187 159q9 19 16 19H332','M220 148q-17 20-17 30H332'];
  const art = field() + middle(180,17,'TASTE BUD · MAGNIFIED CROSS-SECTION',11) +
    shape('M14 34q74 14 142 0 17-4 22-13 6 9 24 13 71 13 144 1v23H14Z','#31535c','#587782',1.2) +
    shape('M16 53h146l7 13-27 28-17 45-7 25H16Z','#684451','#b97587',1.5) +
    shape('M343 53H194l-8 14 35 24 22 47 6 26h94Z','#684451','#b97587',1.5) +
    line('M26 81l26 13 29-12m-35 32 23-10 29 12m196-22 20-11 21 10m-71 33 23-13 29 15','#a4697b',1.2) +
    label(24,48,'SALIVA',10,cyan) + middle(178,51,'PORE',9,ink) +
    place(141,32,token) + place(210,37,token) + moving(token,'M114 35q34-11 62 24',1.25,0) +
    branches.map((d,i)=>line(d,n===i?current:dim,n===i?3.2:1.7)).join('') +
    cells.map((d,i)=>shape(d,n===i?'#6b5b61':'#35515d',n===i?current:steel,1.8)).join('') +
    [147,172,188,211].map((x,i)=>ellipse(x,132,6,9,n===i?current:'#6b8a95')).join('') +
    [166,174,182,190].map((x,i)=>line(`M${x} 69l${(x-178)/4} -10`,i===n?current:steel,1.8)).join('') +
    moving(shape('M-8 -2h7l5 2-5 2h-7Z',current),branches[n],1.28,.28,'auto') +
    label(253,165,'SENSORY NERVE',10,current) + label(28,191,'Illustrative cell pathways',10,muted) +
    middle(180,213,['Sweet-responsive receptors start a signal.','A sodium-related input starts a signal.','A proton-sensitive pathway responds to acidity.','Bitter-responsive receptors start a signal.'][n],11,current);
  return frame(mobile,'Taste signaling',quality+' example',art,
    [['STIMULUS',['Sweet compound','Sodium example','Acidic solution','Bitter compound'][n],current],
     ['PATHWAY',['Receptor-mediated','Ion-related','Proton-sensitive','Receptor-mediated'][n],cyan],['OUTPUT','Sensory signal',green]],
    ['Different taste-cell pathways can share a taste bud.', 'The diagram shows examples without mapping the tongue.']);
}

const water = shape('M0-7q5 6 5 9a5 5 0 0 1-10 0q0-3 5-9Z','#396a83',cyan,1.3);

function skin(n, mobile) {
  const broken = n === 2, renew = n === 3;
  const brick = (x,y,w,color) => shape(`M${x} ${y+3}l5-3h${w-9}l4 3v8l-5 3h-${w-9}l-4-3Z`,color,'#dca17e',1);
  const upper = Array.from({length:3},(_,row)=>Array.from({length:8},(_,j)=>{
    const x=18+j*31+(row%2)*5;
    return broken && (j===3 || j===4) ? '' : brick(x,42+row*13,28,row===0?'#a87563':'#926558');
  }).join('')).join('');
  const layers = shape('M17 78H267v59q-34-15-59 0-26 15-52 2-27-15-53 0-30 17-47 2-17-13-39-3Z','#6e4655','#b78292',1.5) +
    shape('M17 138q22-10 39 3 17 15 47-2 26-15 53 0 26 13 52-2 25-15 59 0v54H17Z','#563b52','#9b7187',1.4);
  const cells = Array.from({length:25},(_,i)=>{
    const x=29+(i%8)*29+(Math.floor(i/8)%2)*5;
    const y=91+Math.floor(i/8)*16;
    return broken && i%8>=3 && i%8<=4 && y<118 ? '' : ellipse(x,y,7,i<8?4.5:6.5,'#936879','#c395a5')+circle(x,y,1.8,'#dfadb6');
  }).join('');
  const gap = broken ? shape('M112 39h62l-10 16-6 14-14 10-1 28-15-13-5-20-10-13Z','#172f39','#e3a183',1.7) : '';
  const material = shape('M0-6l6 4-2 7-7 1-4-5Z','#6a6547',amber,1.5);
  const art = field() + middle(180,17,'SKIN · CUTAWAY THROUGH THE SURFACE',11) +
    layers + cells + upper + gap +
    line('M31 171q36-20 74 3t79 0 70-2','#db8298',4) + line('M31 178q36-20 74 3t79 0 70-2','#69a8bd',3) +
    label(277,54,'OUTER',10,amber) + label(277,68,'BARRIER',10,amber) +
    label(277,104,'LIVING',10,muted) + label(277,118,'EPIDERMIS',10,muted) +
    label(277,167,'DERMIS',10,coral) +
    (n===0 ? pointer('M147 22v15',147,37,90,green) + line('M138 38h18',green,2.8) : '') +
    (n===1 ? place(190,23,water)+pointer('M191 87V35',191,35,270,cyan)+moving(water,'M190 95V25',1.42,0)+moving(water,'M218 77V23',1.65,.38) : '') +
    (broken ? place(141,54,material)+pointer('M143 32v58',143,90,90,amber)+moving(material,'M138 27l5 65',1.4,0)+moving(material,'M155 31l-12 48',1.6,.42) : '') +
    (renew ? pointer('M76 131V49',76,49,270,green) +
      place(80,27,slide(ellipse(0,0,12,3.6,'#bd9279',amber),'0 25;0 0',.92)) +
      moving(ellipse(0,0,8,5,'#b4848e',green),'M79 128V83',1.45,0) : '') +
    middle(180,211,['Flat surface cells and lipids form a continuous layer.','Some water still diffuses through the intact layer.','The surface gap creates a route for irritants.','New cells move outward as surface cells shed.'][n],11,n===2?amber:green);
  return frame(mobile,'Skin barrier',['Intact surface','Some water diffuses out','Small surface break','Surface renewal'][n],art,
    [['OUTER LAYER',['Continuous','Continuous','Interrupted','Renewing'][n],amber],
     ['MOVEMENT',['Entry limited','Water outward','Entry possible','Cells outward'][n],cyan],
     ['OUTCOME',['Selective barrier','Loss is limited','Barrier weakened','Surface replaced'][n],green]],
    ['Flattened outer cells and lipids slow water loss.', 'Deeper epidermal cells replenish the surface.']);
}

const fat = (r,fill='#c7864c') => circle(0,0,r,fill,amber,1.6)+ellipse(-r*.25,-r*.28,r*.36,r*.17,'#f5bc7f');

function digestion(n, mobile) {
  const active = n>=1;
  const bileTone = active ? green : '#829279';
  const duct = 'M117 65v40h33v15';
  const liver = shape('M24 39q28-23 91-19 36 0 65 14-10 23-36 26l-62 17Q25 84 21 58z','#71454d','#d695a0',2) +
    line('M95 28l-5 32-32 9m32-9 27 5','#bb7d8b',1.6) + label(36,53,'LIVER',12,ink);
  const gall = shape('M114 61q-14 9-12 24 2 12 9 13 10-1 12-13 2-13-9-24Z','#516745',bileTone,1.7) +
    pointer('M126 83h44',170,83,0,bileTone) + label(176,87,'GALLBLADDER',10,bileTone);
  const lining = shape('M14 181q6-14 12 0t12 0 12 0 12 0 12 0 12 0 12 0 12 0 12 0 12 0 12 0 12 0 12 0 12 0 12 0 12 0 12 0 12 0 12 0 12 0 12 0 12 0 12 0 12 0 12 0 12 0 12 0v17H14Z','#865b69','#d290a2',1.75);
  const sites = [[134,142],[169,151],[203,138],[235,149]];
  const product = shape('M0-3l4 2-1 5H-3l-1-5Z','#b97b4e',amber,1.3);
  const micelle = product + circle(0,0,8,'none',green,1.5) +
    [0,60,120,180,240,300].map(a=>`<g transform="rotate(${a})">${circle(0,-9,1.5,green)}</g>`).join('');
  const droplets = n===0 ? place(185,148,fat(25)) : n===1 ? sites.map(([x,y],i)=>
    place(x,y,slide(fat([10,8,9,7][i]),`${185-x} ${148-y};0 0`,.72+i*.07))).join('') : '';
  const products = n===2 ? [[126,145],[148,156],[182,139],[207,153],[243,139]].map(([x,y],i)=>
    place(x,y,slide(product,`${174-x} ${146-y};0 0`,.65+i*.08))).join('') : '';
  const art = field() + liver + gall +
    box(14,112,332,85,'#473e4a','#a77889',9) + lining + line(duct,bileTone,4) +
    (active ? moving(shape('M-5 -2h5l4 2-4 2h-5Z',green),duct,1.1,.03,'auto') : '') +
    label(22,130,'INTESTINE',10,muted) + label(22,145,'LUMEN',10,muted) +
    droplets + products +
    (n===2 ? shape('M167 122q20-11 31 1l-3 9-13-3-4 10-12-3Z','#607187',cyan,1.6) + label(211,126,'LIPASE',10,cyan) : '') +
    (n===3 ? place(135,145,micelle)+place(199,150,micelle)+place(249,146,micelle) +
      moving(micelle,'M276 139q-22 0-26 27',1.48,0)+moving(product,'M250 164v21',1.48,.43) +
      pointer('M276 148v28',276,176,90,green)+label(283,155,'PRODUCTS',9,green) : '') +
    middle(180,215,['A large droplet exposes limited surface area.','More small droplets expose more fat surface.','Lipase separates triglycerides into products.','Micelles deliver products near the lining.'][n],11,active?green:ink);
  return frame(mobile,'Bile and fat digestion',['Large fat droplet','Bile disperses fat','Lipase acts','Products reach the lining'][n],art,
   [['FAT FORM',['Large droplet','Small droplets','Digestion products','Products in micelles'][n],amber],
    ['BILE ROLE',['Stored for release','Helps disperse fat','Keeps fat dispersed','Helps deliver'][n],green],
    ['SITE','Small intestine',cyan]],
   ['Bile helps disperse fat. Lipase breaks triglycerides down.', 'Micelles release products near the lining.']);
}

const oxygen = circle(-3,0,3.5,'#366579',cyan)+circle(3,0,3.5,'#366579',cyan);

function hemoglobin(n, mobile) {
  const loadOxygen = n===1, release = n===3;
  const sourceOrgan = n<=1;
  const organ = sourceOrgan ? shape('M69 48q-23-22-42-5-16 16-16 38q0 23 25 23l18-9 11-18 8 17 22 10q24 0 24-21 0-25-16-40-17-14-34 5Z','#674956','#c6879c',1.7) +
    line('M67 38v37m0-16-22 15m22-15 19 15','#eca9b9',3) + [35,45,54,83,93,103].map((x,i)=>circle(x,85+i%2*4,6,'#865767','#d99ba9')).join('')
    : Array.from({length:7},(_,i)=>{
      const x=24+(i%3)*35+(Math.floor(i/3)%2)*7,y=51+Math.floor(i/3)*20;
      return ellipse(x,y,16,8,'#65475e','#be8fa8')+ellipse(x,y,5,3,'#966b88');
    }).join('');
  const cSites=[[222,99],[269,99],[222,133],[269,133]];
  const filled = [2,4,4,2][n];
  const sample = cSites.map(([x,y],i)=>ellipse(x,y,18,13,'#695267','#e3a2aa') +
    (i<filled?place(x,y,oxygen):circle(x,y,4.5,'#3f3446','#ba8992'))).join('');
  const flowingCell = ellipse(0,0,19,10,'#a95268','#ed91a2')+ellipse(0,0,8,4,'#69384d','#d88092')+
    (n>=1&&n<=2?oxygen:'');
  const art = field() + middle(180,18,'GAS EXCHANGE · RED CELL CUTAWAY',11) +
    organ + middle(66,117,sourceOrgan?'LUNG ALVEOLI':'BODY TISSUE',10,sourceOrgan?cyan:coral) +
    box(16,136,159,45,'#563948','#c67f95',7) + place(48,159,flowingCell)+place(98,162,flowingCell) +
    moving(flowingCell,'M38 156H151',1.7,0) + label(21,198,'CAPILLARY BLOOD',10,coral) +
    (loadOxygen ? pointer('M72 120v15',72,135,90,cyan)+moving(oxygen,'M76 83v56h30',1.1,.03) : '') +
    (release ? pointer('M98 135V114',98,114,270,cyan)+moving(oxygen,'M106 151L73 83',1.32,0) : '') +
    pointer('M170 159l36-18',206,141,335,steel) +
    ellipse(251,115,83,59,'#713c52','#e5a1ae') + ellipse(251,115,65,44,'#553543','#c07d92') +
    sample + middle(251,64,'HEMOGLOBIN',10,ink) +
    middle(251,169,'O₂ binding sites',10,cyan) +
    middle(180,215,['Some oxygen remains in returning blood.','Oxygen diffuses in and loads onto hemoglobin.','Blood transports oxygen bound to hemoglobin.','Oxygen unloads toward consuming cells.'][n],11,cyan);
  return frame(mobile,'Hemoglobin carries oxygen',['Before the lungs','Loading in a lung capillary','Transport in systemic arteries','Unloading at active tissue'][n],art,
    [['LOCATION',['Returning blood','Lung capillary','Systemic artery','Active tissue'][n],coral],
     ['OXYGEN',['Some bound','Loads','Mostly bound','Unloads'][n],cyan],
     ['MECHANISM',['Circulation','Diffusion inward','Blood flow','Diffusion outward'][n],green]],
    ['Each hemoglobin molecule can bind up to four O₂.', 'The four sites show a sample, without measuring saturation.']);
}

function clock(n, mobile) {
  const dimLight = n===2;
  const late = n===3;
  const lightColor = dimLight ? '#8ba0be' : amber;
  const source = n===3 ? box(23,47,24,37,'#374e60',cyan,4)+box(27,51,16,23,'#558fad',cyan,2)+circle(35,79,1.4,ink)
    : dimLight ? shape('M46 47q-13 15 8 28-20 10-29-4-9-16 9-24z','#8da4bf','#c0c9da',1.6)
      : n===0 ? shape('M22 67a16 16 0 0 1 32 0Z','#9f7241',amber,2) + line('M15 69h47m-24-26v-5m-17 13-4-4m35 4 4-4',amber,1.6)
      : circle(38,63,14,'#9f7241',amber,2)+line('M38 41v-5m0 54v-5M17 63h-5m52 0h-5m-36-15-4-4m34 34 4 4m-1-37 4-4M23 79l-4 4',amber,1.6);
  const eye = shape('M89 64q13-15 38-15 24 0 41 15-17 18-40 18-22 0-39-18Z','#496175','#9fc3c8',1.8) +
    ellipse(124,65,11,13,'#5391a4',cyan)+ellipse(124,65,4,8,'#193742') +
    line('M155 56q8 10 0 20','#e7a6a4',2.6);
  const brain = shape('M159 118q-7-15 8-24 6-14 25-13 18-12 38-2 17-6 32 9 17 3 19 17 18 11 12 29 5 16-13 26-6 14-25 9l-10 12-18-7 1-14q-25 6-38-8-22 1-28-18z','#5e495f','#ab8ca7',1.7) +
    line('M176 105q20-12 33 1 10-13 25-12m-46 34q12-10 27-2 18-14 34-5m-13-17q23-4 37 13m-49 36q15-16 38-9m-9 17q13-2 22-12','#a382a0',1.6);
  const cue = 'M157 67q24 8 38 52';
  const hormone = dimLight ? green : late ? coral : steel;
  const rhythmOutput = 'M207 120q54-27 79-65';
  const rhythms = box(274,25,72,33,'#263e4a',cyan,5) +
    middle(310,37,'DAILY RHYTHMS',8.5,cyan) +
    line('M286 48h7l5-6 5 11 5-7h21',cyan,1.4);
  const art = field() + middle(180,18,'LIGHT · RETINA · BRAIN CLOCK',11) +
    source + pointer('M58 65h28',85,65,0,lightColor) +
    (!dimLight ? moving(shape('M-5 -2h5l4 2-4 2h-5Z',lightColor),'M59 65h27',.65,0,'auto') : '') +
    eye + label(108,42,'RETINA',10,cyan) + brain +
    pointer(cue,195,119,75,dimLight ? dim : cyan) +
    (!dimLight ? moving(shape('M-5 -2h5l4 2-4 2h-5Z',cyan),cue,1.04,.13,'auto') : '') +
    circle(196,123,8,'#365c5c',cyan,2) + pointer('M184 123h-27',157,123,180,cyan) +
    label(101,126,'SCN CLOCK',10,cyan) + circle(257,134,6,'#5d5145',hormone,2) +
    pointer('M262 135l48 12',309,147,14,hormone) + label(270,122,'PINEAL',10,hormone) +
    label(320,163,dimLight?'HIGHER':late?'LOWER':'LOW',9,hormone,'middle') +
    (dimLight ? moving(shape('M-5 -2h5l4 2-4 2h-5Z',green),'M262 135l48 12',1.15,.12,'auto') : '') +
    (n===1 ? pointer(rhythmOutput,286,55,306,cyan) + rhythms +
      moving(shape('M-5 -2h5l4 2-4 2h-5Z',cyan),rhythmOutput,1.07,.3,'auto') : '') +
    middle(180,210,['Light provides a cue for clock timing.','The clock coordinates daily rhythms.','Dim conditions permit the nighttime signal.','Late light can suppress the night signal.'][n],11,dimLight?green:lightColor);
  return frame(mobile,'Light and the body clock',['Morning light','Daytime light','Evening dimness','Light late at night'][n],art,
    [['RETINAL CUE',['Morning light','Daylight','Dim','Light at night'][n],lightColor],
     ['SCN CLOCK',['Timing cue','Coordinates rhythms','Night phase','Timing can shift'][n],cyan],
     ['MELATONIN',['Daytime low','Low','Rises at night','Can be suppressed'][n],hormone]],
    ['The effect of light depends on biological timing.', 'Sleep pressure and behavior also affect sleep.']);
}

const scenes = [glucoseFeedback, clot, bone, vestibular, smell, taste, skin, digestion, hemoglobin, clock];

export function physiologyScene(id, state, mobile) {
  return scenes[id - 81](state, mobile);
}
