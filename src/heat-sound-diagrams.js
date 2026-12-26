import {frame, label, line, box, circle, arrow, ink, muted, cyan, amber, coral, green, dim, steel, panel} from './electric-diagrams-61-65.js';

const chamber = () => box(4, 0, 352, 223, '#172f39', '#385562', 13);
const motion = (type, values, duration, end = 'repeatCount="indefinite"') =>
  `<animateTransform attributeName="transform" type="${type}" values="${values}" dur="${duration}s" ${end}/>`;
const vary = (name, values, duration) =>
  `<animate attributeName="${name}" values="${values}" dur="${duration}s" repeatCount="indefinite"/>`;
const gradient = (id, from, to) =>
  `<linearGradient id="${id}"><stop stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient>`;
const fillPath = (d, fill, stroke = 'none', width = 1) =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round"/>`;
const tag = (x, y, text, color = muted) => label(x, y, text, 12, color, 'middle');

function coilUnit(x, caption, color) {
  return box(x, 39, 73, 118, '#294757', steel, 7) +
    Array.from({length: 6}, (_, i) => line(`M${x + 10 + i * 10} 48v98`, '#557780', 1.5)).join('') +
    line(`M${x + 37} 42v13H${x + 13}q-8 0-8 7t8 7h45q8 0 8 7t-8 7H${x + 13}q-8 0-8 7t8 7h45q8 0 8 7t-8 7H${x + 13}q-8 0-8 7t8 7h45q8 0 8 7t-8 7H${x + 37}v13`, color, 4) +
    tag(x + 37, 175, caption, color);
}

function stream(x1, x2, y, width, color, duration, opacity = 1) {
  const travel = x2 - x1;
  return line(`M${x1} ${y}H${x2}`, color, width, '', 'opacity=".23"') +
    `<g transform="translate(${x1 + travel * .7} ${y})"><g>
      <path d="M-18 ${-width / 2}L0 ${-width / 2}L10 0L0 ${width / 2}H-18L-8 0Z" fill="${color}" opacity="${opacity}">
        ${vary('opacity', '0;.92;.92;0', duration)}
      </path>${motion('translate', `${-travel * .56} 0;${travel * .14} 0`, duration)}
    </g></g>`;
}

function heatPump(n, mobile) {
  const cop = n + 1, intake = n;
  const cold = intake ? cyan : steel;
  const pipes = [
    ['M83 39V29H151', cyan, '#326275', 1.7],
    ['M209 29H278V39', coral, '#755541', 1.7],
    ['M278 157V193H198', amber, '#755541', 2.1],
    ['M162 193H83V157', cyan, '#326275', 2.1]
  ];
  const packets = pipes.flatMap(([route, color, , duration]) => [0, 1].map(i =>
    `<path d="M-8 -4L2 0L-8 4L-4 0Z" fill="${color}" opacity="0">
      <animateMotion path="${route}" dur="${duration}s" begin="${i * duration / 2}s" repeatCount="indefinite" rotate="auto"/>
      <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.12;.88;1" begin="${i * duration / 2}s" dur="${duration}s" repeatCount="indefinite"/>
    </path>`)).join('');
  const art = chamber() + box(10, 8, 106, 175, '#193843') + box(244, 8, 106, 175, '#353d3e') +
    tag(83, 20, 'OUTDOORS', muted) + tag(278, 20, 'INDOORS', amber) +
    pipes.map(([route, , stroke]) => line(route, stroke, 9)).join('') +
    arrow(128, 29, 0, steel) + arrow(228, 29, 0, coral) + arrow(123, 193, 180, cyan) +
    packets +
    coilUnit(46, 'Evaporator', cold) + coilUnit(241, 'Condenser', coral) +
    (intake ? [67, 98, 129].map(y => stream(11, 40, y, 2 + intake * 2, cyan, 1.45)).join('') : '') +
    [67, 98, 129].map(y => stream(317, 344, y, 3 + cop * 2, coral, 1.25)).join('') +
    box(151, 11, 58, 85, '#31505d', steel, 13) + box(160, 29, 40, 48, '#142e3b', '#5d8392', 4) +
    '<g><path d="M162 52h36v12h-36z" fill="#ffd28b"/><path d="M180 63v18" stroke="#8baab6" stroke-width="5"/>' +
    motion('translate', '0 8;0 -12;0 8', 1.35) + '</g>' +
    tag(180, 111, 'Compressor', amber) + line('M180 117v28', '#627b68', 2) + arrow(180, 121, -90, green) +
    tag(180, 160, 'Electrical work', green) +
    fillPath('M163 185l17 8-17 8z M197 185l-17 8 17 8z', '#286e82', cyan) +
    tag(180, 216, 'Expansion valve', muted);
  return frame(mobile, 'Heat pump in heating mode', `Heating COP ${cop} · illustrative energy balance`, art,
    [['OUTDOOR HEAT', `${intake} kW absorbed`, cyan], ['ELECTRIC INPUT', '1 kW', green], ['INDOOR HEAT', `${cop} kW delivered`, coral]],
    [`Outdoor heat + electrical work: ${intake} + 1 = ${cop} kW.`, 'Cycle shown schematically at each energy balance.']);
}

function insulation(n, mobile) {
  const resistance = [1, 2, 4, 8][n];
  const end = [153, 178, 212, 247][n];
  const wool = Array.from({length: 7}, (_, row) => {
    const y = 49 + row * 18;
    const d = Array.from({length: Math.ceil((end - 110) / 20)}, (_, col) =>
      `M${110 + col * 20} ${y}q5 -7 9 0t9 0`).join('');
    return line(d, '#c29a75', 1.5);
  }).join('');
  const tracks = [80, 106, 132].map(y => stream(31, 321, y, [18, 11, 7, 4][n], amber, [1.35, 2, 3, 4][n])).join('');
  const art = chamber() + `<defs>${gradient('hiw-wall-gradient', '#9a5943', '#315f83')}</defs>` +
    box(12, 31, 336, 145, 'url(#hiw-wall-gradient)', dim, 4) +
    box(90, 29, 16, 150, '#6d7773', steel, 2) +
    box(107, 30, end - 101, 147, '#6e5645', '#dfa97a', 2) + wool +
    box(end + 6, 29, 14, 150, '#6d7773', steel, 2) +
    line('M94 68h8m-8 34h8m-8 34h8', '#d3dddc', 2) +
    tag(57, 21, 'WARM SIDE', amber) + tag(297, 21, 'COOL SIDE', cyan) +
    tracks + tag((end + 110) / 2, 196, 'Insulation layer', amber) +
    tag(180, 216, 'Heat travels from warm to cool', muted);
  return frame(mobile, 'Heat through insulation', `Thermal resistance · ${resistance} K/W`, art,
    [['TEMPERATURE GAP', '20 K fixed', cyan], ['RESISTANCE', `${resistance} K/W`, amber], ['HEAT FLOW', `${20 / resistance} W`, coral]],
    ['The bands represent heat flow, with no moving air.', 'Layer thickness illustrates whole-path resistance.']);
}

function vacuumFlask(n, mobile) {
  const gap = n > 0, vacuum = n >= 2, reflective = n === 3;
  const vessel = gap
    ? 'M124 53v21q0 8-15 17l-14 10v72q0 25 25 25h92q25 0 25-25v-72l-26-10q-18-9-18-17V53Z'
    : 'M124 53v21q0 8-15 17l-14 10v72q0 25 25 25h78q25 0 25-25v-72l-16-10q-14-9-14-17V53Z';
  const liner = 'M138 58v21q0 11-12 19l-17 10v61q0 16 17 16h67q16 0 16-16v-61l-17-10q-12-8-12-19V58Z';
  const heatBridge = 'M170 98V54Q172 40 189 38H220';
  const airLoop = 'M217 113Q228 107 230 124V157Q225 176 215 167V127Z';
  const sideTransfer = !vacuum ? stream(192, 277, 136, n === 0 ? 13 : 9, amber, 1.6) : '';
  const radiation = gap ? line('M209 151q3-6 6 0t6 0t6 0t6 0', amber, reflective ? 1.4 : 2.5,
    vary('stroke-width', reflective ? '1;2;1' : '1.5;4;1.5', 1.7), reflective ? 'opacity=".48"' : 'opacity=".9"') : '';
  const art = chamber() + fillPath(vessel, n ? '#283e49' : '#9eacb4', steel, 4) +
    fillPath(liner, '#333f44', reflective ? '#f2e5c3' : '#8aa9b6', 4) +
    fillPath('M112 117q22-8 47 0t47 0v52q0 13-14 13h-66q-14 0-14-13Z', '#a55743') +
    fillPath('M112 117q22-8 47 0t47 0v5q-23 8-47 0t-47 0Z', coral) +
    box(117, 29, 85, 33, '#334650', steel, 8) + box(133, 51, 51, 22, '#8b6f53', amber, 4) +
    tag(159, 51, 'STOPPER', ink) +
    tag(157, 155, 'HOT LIQUID', ink) + sideTransfer + radiation +
    line(heatBridge, '#854f42', 4) +
    `<path d="M-6 -4L2 0L-6 4Z" fill="${amber}" opacity="0">
      <animateMotion path="${heatBridge}" dur="2s" repeatCount="indefinite" rotate="auto"/>
      ${vary('opacity', '0;1;1;0', 2)}
    </path>` + arrow(216, 38, 0, amber) +
    (n === 1 ? line(airLoop, cyan, 2, vary('opacity', '.25;.9;.25', 2.1)) +
      `<path d="M-6 -4L2 0L-6 4Z" fill="${cyan}" opacity="0">
        <animateMotion path="${airLoop}" dur="2.1s" repeatCount="indefinite" rotate="auto"/>${vary('opacity', '0;1;1;0', 2.1)}
       </path>` : '') +
    line('M87 159H47V178M216 95h39v14', steel, 1.5) +
    label(15, 194, 'Outer wall', 12, muted) +
    label(247, 123, ['Single wall', 'Air in gap', 'Vacuum gap', 'Vacuum gap'][n], 12, cyan) +
    label(231, 30, 'Heat via neck', 12, amber) +
    (reflective ? label(245, 179, 'Reflective lining', 11, amber) : '') +
    tag(179, 217, 'Cutaway through the flask', muted);
  return frame(mobile, 'Vacuum flask cutaway', ['Single wall','Double wall · air gap','Double wall · vacuum','Vacuum + reflective lining'][n], art,
    [['GAP', ['None','Air','Vacuum','Vacuum'][n], cyan],
     ['SIDEWALL TRANSFER', ['Wall conduction','Gas + radiation','Mostly radiation','Radiation reduced'][n], amber],
     ['NECK + STOPPER', 'Heat still escapes', coral]],
    ['Each layer interrupts a different path for heat.', 'Qualitative comparison with equal geometry.']);
}

// Both transducers share the profile of a moving coil in a fixed magnet gap.
function magnet(x, y, angle = 0) {
  return `<g transform="translate(${x} ${y}) rotate(${angle})">
    ${box(-35, -40, 75, 80, '#324952', steel, 7)}
    ${box(-32, -37, 69, 22, '#784d47', coral, 4)}
    ${box(-32, 15, 69, 22, '#2c6274', cyan, 4)}
    ${tag(23, -21, 'N', ink)}${tag(23, 31, 'S', ink)}
    ${box(-33, -12, 68, 24, '#182d39', dim, 2)}
  </g>`;
}

function voiceCoil(x, y) {
  return box(x - 13, y - 10, 26, 20, '#553f32', amber, 3) +
    [-8, -3, 2, 7].map(dx => line(`M${x+dx} ${y-7}v14`, coral, 2.5)).join('');
}

function speaker(n, mobile) {
  const displacement = [0, 13, 0, -13][n];
  const center = 180 + displacement, powered = n === 1 || n === 3;
  const cone = point => `M267 41Q238 48 ${point} 98L${point} 124Q238 167 267 175Z`;
  const movable = n !== 0;
  const positions = n === 2 ? [191, 180, 170, 180] : [180, center];
  const snap = n === 2 ? '.95' : '1.05';
  const animShape = movable ? `<animate attributeName="d" values="${positions.map(cone).join(';')}" dur="${snap}s" fill="freeze"/>` : '';
  const coil = `<g>${voiceCoil(143 + displacement, 111)}${line(`M${156+displacement} 111h23`, amber, 6)}
    ${movable ? motion('translate', positions.map(p => `${p - center} 0`).join(';'), snap, 'fill="freeze"') : ''}</g>`;
  const pressure = n === 0 ? '' : [0, 1, 2].map(i => {
    const x = 282 + 17 * i;
    return `<g transform="translate(${x} 0)"><g opacity="${n === 3 ? '.45' : '.8'}">
      ${line('M0 68q17 43 0 86', cyan, n === 3 ? 2 : 3)}
      ${motion('translate', '0 0;14 0', 1.55 + i * .08, 'fill="freeze"')}
      <animate attributeName="opacity" values=".1;.8;.2" dur="1.6s" fill="freeze"/>
    </g></g>`;
  }).join('');
  const art = chamber() + line('M267 41L149 71M267 175L149 151', steel, 6) +
    box(260, 34, 13, 148, '#3b5d6a', steel) + magnet(132, 111) +
    coil + `<path d="${cone(center)}" fill="#2a5f70" stroke="${cyan}" stroke-width="3">${animShape}</path>` +
    `<g>${line(`M${center} 100q20 11 0 22`, '#a7dbe2', 3)}
      ${movable ? motion('translate', positions.map(p => `${p - center} 0`).join(';'), snap, 'fill="freeze"') : ''}
    </g>` + pressure +
    (powered ? line(`M${center + 5} 111h${n === 1 ? 41 : -26}`, amber, 4) + arrow(center + (n === 1 ? 46 : -21), 111, n === 1 ? 0 : 180, amber) : '') +
    label(27, 44, 'Magnet', 13, muted) + line('M68 45l35 26', steel, 1.5) +
    label(126, 193, 'Voice coil', 12, amber, 'middle') + line('M128 181l12-52', dim, 1.5) +
    label(216, 25, 'Cone', 13, cyan) + tag(314, 194, 'Air pressure', cyan) +
    tag(181, 216, 'The coil and cone move together', muted);
  return frame(mobile, 'Moving-coil loudspeaker', ['Rest · zero current','Positive current','Passing through zero','Negative current'][n], art,
    [['COIL CURRENT', ['0','Positive','0','Negative'][n], amber], ['MAGNETIC FORCE', ['None','Outward →','Zero here','← Inward'][n], coral],
     ['CONE', ['At rest','Pushed outward','May still move','Pulled inward'][n], cyan]],
    ['Current changes force on the coil in the magnet gap.', 'At zero crossing, inertia can keep the cone moving.']);
}

function microphone(n, mobile) {
  const inward = n === 1 || n === 3;
  const distance = n === 0 ? 0 : inward ? 12 : -12;
  const duration = n === 3 ? .52 : 1.3;
  const shift = motion('translate', `${-distance} 0;0 0`, duration, 'fill="freeze"');
  const diaphragm = x => `M108 45Q${x} 104 108 163`;
  const x = 108 + 2 * distance;
  const range = [0, 17, -17, 31][n];
  const trace = amplitude => `M267 108h10l6 ${-amplitude / 3} 7 ${-amplitude * 2 / 3} 10 ${amplitude}h29`;
  const signal = n ? `<animate attributeName="d" values="${trace(0)};${trace(range)}" dur="${duration}s" fill="freeze"/>` : '';
  const art = chamber() + box(84, 34, 147, 140, '#213e49', '#66848f', 16) +
    Array.from({length: 7}, (_, i) => circle(95, 57 + 15 * i, 2.7, steel)).join('') +
    magnet(173, 104) + line('M108 44h33M108 163h33', steel, 4) +
    line(diaphragm(x), cyan, 5, n ? `<animate attributeName="d" values="${diaphragm(108)};${diaphragm(x)}" dur="${duration}s" fill="freeze"/>` : '') +
    `<g>${line(`M${108+distance} 104h${35}`, '#a6d4d9', 5)}${voiceCoil(153 + distance, 104)}${n ? shift : ''}</g>` +
    (n ? line(`M38 106h${inward ? 35 : -17}`, amber, 3) + arrow(inward ? 72 : 21, 106, inward ? 0 : 180, amber) : '') +
    [35, 53, 72].map((waveX, i) => line(`M${waveX} 68q18 36 0 72`, cyan, 2,
      n ? vary('opacity', '.2;.78;.2', duration + i * .14) : '', 'opacity=".42"')).join('') +
    line('M170 122v39h80v-41h11M170 86V55h80v42h11', steel, 2) +
    box(258, 68, 83, 79, '#1a333e', steel, 6) + line('M266 108h65', dim, 1.5) +
    line(trace(range), green, 2.5, signal) +
    tag(300, 88, 'OUTPUT', green) +
    label(16, 192, 'Diaphragm', 12, cyan) + line('M88 185l20-28', dim, 1.5) +
    tag(170, 194, 'Moving coil', amber) + tag(300, 164, 'Voltage trace', green) +
    tag(181, 217, 'Motion in a magnetic field induces voltage', muted);
  return frame(mobile, 'Dynamic microphone', ['No diaphragm motion','Diaphragm moving inward','Diaphragm moving outward','Faster inward motion'][n], art,
    [['MOTION', ['Stationary','Inward →','← Outward','Faster inward →'][n], cyan], ['OUTPUT SIGN', ['Zero','Positive','Negative','Positive'][n], amber],
     ['RELATIVE VOLTAGE', ['0','+1','−1','+2'][n], green]],
    ['The sign follows direction in this convention.', 'Relative voltage illustrates speed, not sensitivity.']);
}

const scenes = [heatPump, insulation, vacuumFlask, speaker, microphone];

export function heatSoundScene(id, state, mobile) {
  return scenes[id - 66](state, mobile);
}
