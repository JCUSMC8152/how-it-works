const ink = '#eef8fa';
const muted = '#a9c5ce';
const cyan = '#72e0f4';
const amber = '#ffcb84';
const coral = '#ff9a86';
const green = '#b9e59d';
const dim = '#557580';
const steel = '#8baab6';
const dark = '#122730';
const panel = '#1c3944';

const label = (x, y, value, size = 13, color = ink, anchor = 'start') =>
  `<text x="${x}" y="${y}" font-size="${size}" font-weight="650" fill="${color}" text-anchor="${anchor}">${value}</text>`;
const line = (d, color, width = 3, inside = '', extra = '') =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}>${inside}</path>`;
const box = (x, y, w, h, fill, stroke = 'none', radius = 8) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${radius}" fill="${fill}" stroke="${stroke}"/>`;
const circle = (x, y, r, color, stroke = 'none', width = 1) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" stroke="${stroke}" stroke-width="${width}"/>`;
const breathe = (values, duration = '2.4s') =>
  `<animate attributeName="opacity" values="${values}" dur="${duration}" repeatCount="indefinite"/>`;
const arrow = (x, y, direction, color) =>
  `<path d="M-5 -6L5 0L-5 6Z" transform="translate(${x} ${y}) rotate(${direction})" fill="${color}"/>`;

// Wrap the actual mechanism separately from the readouts so neither is cropped on phones.
function frame(mobile, title, state, art, readings, detail) {
  const width = mobile ? 400 : 600;
  const height = mobile ? 520 : 350;
  const cardY = mobile ? 315 : 81;
  const cardHeight = mobile ? 46 : 66;
  const cards = readings.map(([key, value, accent], index) => {
    const x = mobile ? 20 : 396;
    const y = cardY + (mobile ? 51 : 76) * index;
    return box(x, y, mobile ? 360 : 182, cardHeight, panel, '#476570') +
      label(x + 12, y + (mobile ? 28 : 23), key, 12, muted) +
      label(x + (mobile ? 348 : 12), y + (mobile ? 29 : 48), value, 16, accent, mobile ? 'end' : 'start');
  }).join('');
  return box(0, 0, width, height, dark, 'none', 17) +
    label(22, 34, title, 23) + label(22, 60, state, 15, amber) +
    `<g transform="translate(${mobile ? 20 : 22} 81)">${art}</g>` +
    cards + detail.map((text, index) => label(22, (mobile ? 484 : 327) + 16 * index, text, 12, muted)).join('');
}

function winding(x, y, height, turns, color) {
  const pitch = height / turns;
  const wire = Array.from({length: turns}, (_, i) => {
    const start = (y + i * pitch).toFixed(1);
    return `M${x - 25} ${start}c-20 0 -20 ${pitch * .8} 0 ${pitch * .8}h50c20 0 20 -${pitch * .75} 0 -${pitch * .75}h-43`;
  }).join(' ');
  return line(wire, '#613b30', Math.min(7, pitch * .62)) + line(wire, color, Math.min(3.5, pitch * .38));
}

function transformer(n, mobile) {
  const secondaryTurns = [2, 4, 8, 16][n];
  const ratio = secondaryTurns / 4;
  const flux = 'M114 52H247V153H114Z';
  const art = box(6, 4, 348, 190, '#172f39', '#385562', 13) +
    '<path d="M83 28h194v150H83Z M131 73v60h98V73Z" fill="#466571" fill-rule="evenodd" stroke="#87a3ad" stroke-width="2"/>' +
    line('M89 38H270M89 168H270M94 43V162M266 43V162', '#6f8c98', 1.5) +
    line(flux, cyan, 3, `<animate attributeName="stroke-width" values="3;6;3;6;3" dur="2.8s" repeatCount="indefinite"/>`, 'opacity=".55"') +
    `<g opacity="1">${arrow(180, 52, 0, cyan)}${arrow(180, 153, 180, cyan)}<animate attributeName="opacity" values="1;0;0;0;1" dur="2.8s" repeatCount="indefinite"/></g>` +
    `<g opacity="0">${arrow(180, 52, 180, cyan)}${arrow(180, 153, 0, cyan)}<animate attributeName="opacity" values="0;0;1;0;0" dur="2.8s" repeatCount="indefinite"/></g>` +
    winding(109, 66, 78, 4, amber) + winding(251, 66, 78, secondaryTurns, coral) +
    line('M70 66H29V87M70 140H29V119M290 66H330V87M290 140H330V119', steel, 2) +
    circle(29, 103, 16, panel, amber, 2) + circle(330, 103, 16, panel, coral, 2) +
    label(29, 108, '∿', 17, amber, 'middle') + label(330, 108, '∿', 17, coral, 'middle') +
    label(180, 100, 'SHARED', 12, cyan, 'middle') + label(180, 116, 'IRON CORE', 12, cyan, 'middle') +
    label(22, 215, 'Primary winding', 14, amber) + label(338, 215, 'Secondary winding', 14, coral, 'end');
  return frame(mobile, 'AC transformer', ['Step down · 1:2', 'Equal turns · 1:1', 'Step up · 2:1', 'Step up · 4:1'][n], art,
    [['PRIMARY', '120 V / 1 A', amber], ['SECONDARY', `${120 * ratio} V / ${1 / ratio} A`, coral], ['TURNS SHOWN', `4 → ${secondaryTurns}`, cyan]],
    ['Changing core flux induces secondary voltage.', 'Ideal RMS values at 120 W, with losses omitted.']);
}

function diode(x, y, angle, active) {
  const color = active ? amber : steel;
  return `<g transform="translate(${x} ${y}) rotate(${angle})">
    ${box(-19, -10, 38, 20, active ? '#6e5135' : panel, color, 5)}
    <path d="M-9 -6L4 0L-9 6Z M6 -7V7" fill="${color}" stroke="${color}" stroke-width="1.5"/>
  </g>`;
}

function rectifier(n, mobile) {
  const route = ['M24 98H71L135 35H316V167H135L200 98H226', 'M226 98H200L135 35H316V167H135L71 98H24', '', 'M262 91V35H316V167H262V111'][n];
  const active = Boolean(route);
  const currentColor = n === 3 ? cyan : amber;
  const current = active ? [0, 1, 2].map(i =>
    `<path d="M-8 -5L2 0L-8 5L-4 0Z" fill="${ink}" opacity="0">
      <animateMotion path="${route}" dur="3s" begin="${i}s" rotate="auto" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.12;.88;1" dur="3s" begin="${i}s" repeatCount="indefinite"/>
    </path>`).join('') : '';
  const art = box(4, 0, 352, 223, '#172f39', '#385562', 13) +
    line('M24 98H71L135 35L200 98H226M71 98L135 167L200 98M135 35H316V167H135', dim, 4) +
    (n === 3 ? line('M262 35V94M262 108V167M249 94h26M249 108h26', cyan, 3) : '') +
    (active ? line(route, currentColor, 4) : '') +
    current +
    diode(103, 66, -44, n === 0) + diode(168, 66, -136, n === 1) +
    diode(103, 132, -133, n === 1) + diode(168, 132, -47, n === 0) +
    box(301, 74, 30, 56, active ? '#6d5135' : panel, active ? amber : steel, 6) +
    line('M316 81l-7 7 14 8-14 8 14 8-7 10', active ? amber : steel, 2) +
    (active ? arrow(316, 148, 90, n === 3 ? cyan : amber) : '') +
    (n < 2 ? arrow(n === 0 ? 43 : 216, 98, n === 0 ? 0 : 180, amber) : '') +
    label(21, 83, ['A +','A −','A 0','A'][n], 13, amber) +
    label(223, 83, ['B −','B +','B 0','B'][n], 13, amber, 'end') +
    label(316, 22, 'LOAD +', 12, muted, 'middle') + label(316, 188, '−', 16, muted, 'middle') +
    label(20, 208, n === 3 ? 'Capacitor supplies the load' : 'Bridge redirects both input polarities', 12, muted);
  return frame(mobile, 'Bridge rectifier', ['Positive input half-cycle', 'Negative input half-cycle', 'Ideal zero crossing', 'Between peaks with smoothing'][n], art,
    [['CONDUCTING', ['Pair A','Pair B','No diodes','Capacitor'][n], amber],
      ['LOAD CURRENT', active ? 'Downward ↓' : 'Zero', cyan],
      ['OUTPUT', ['Pulsating DC','Pulsating DC','Zero here','Reduced ripple'][n], green]],
    ['The load keeps the same polarity on both half-cycles.', 'Smoothing reduces ripple without regulating voltage.']);
}

function capacitor(n, mobile) {
  const voltage = 2 * n;
  const fieldRows = [[], [101, 130], [84, 105, 126, 147], [72, 90, 108, 126, 144, 162]][n];
  const field = fieldRows.map(y => line(`M125 ${y}H231`, cyan, 1.5 + n / 2) + arrow(230, y, 0, cyan)).join('');
  const charges = fieldRows.map(y => label(102, y + 5, '+', 17, amber, 'middle') + label(257, y + 5, '−', 17, cyan, 'middle')).join('');
  const art = box(5, 0, 350, 222, '#172f39', '#385562', 13) +
    box(114, 56, 130, 122, '#234b56', '#416875', 3) +
    box(87, 49, 28, 136, '#5b4838', amber, 4) + box(244, 49, 28, 136, '#284f62', cyan, 4) +
    line('M28 116H87M272 116H332', steel, 8) +
    label(101, 35, 'PLATE', 12, amber, 'middle') + label(258, 35, 'PLATE', 12, cyan, 'middle') +
    `<g transform="translate(125 0)"><g>${n ? '<animateTransform attributeName="transform" type="scale" from=".08 1" to="1 1" dur="1s" fill="freeze"/>' : ''}
      <g transform="translate(-125 0)">${field}</g>
    </g></g>` +
    charges + (n ? '' : label(179, 121, 'No electric field', 13, muted, 'middle')) +
    label(180, 207, 'Insulating dielectric', 14, muted, 'middle');
  return frame(mobile, 'Parallel-plate capacitor', `${voltage} V across 100 µF`, art,
    [['PLATE CHARGE', `${n ? '±' : ''}${voltage * 100} µC`, amber], ['STORED ENERGY', `${(0.05 * voltage ** 2).toFixed(1)} mJ`, cyan],
      ['FIELD', ['None','Lower','Stronger','Strongest'][n], green]],
    ['Energy is stored in the field between the plates.', 'The dielectric separates opposite charges.']);
}

function induction(n, mobile) {
  const hot = n === 1;
  const driven = n === 1 || n === 2;
  const field = hot ? 'M82 157C70 119 112 74 159 87C207 99 243 148 233 163M121 158C110 123 148 91 176 90C206 91 228 121 207 161'
    : 'M81 166Q103 131 132 156M190 158Q221 130 244 164';
  const art = box(4, 0, 352, 223, '#172f39', '#385562', 13) +
    box(22, 138, 316, 53, '#213c49', '#567481', 9) +
    (driven ? line(field, cyan, 3, breathe('.35;1;.35', '1.8s') +
      '<animate attributeName="stroke-width" values="2;4.5;2" dur="1.8s" repeatCount="indefinite"/>') : '') +
    box(22, 128, 316, 13, '#53798a', '#8db0bf', 4) +
    (n !== 3 ? `<path d="M48 56H253L236 108Q232 121 219 122H88Q74 120 69 108Z" fill="${n === 2 ? '#506477' : '#334b54'}" stroke="${steel}" stroke-width="4"/>
      ${line('M246 73L317 55', steel, 11)}${line('M48 56H253', ink, 3)}
      ${line('M84 94Q103 78 120 94T156 94T192 94T225 94', hot ? amber : muted, 3)}
      ${box(80, 106, 150, 13, hot ? '#f5a478' : '#607984')}
      ${hot ? `<g opacity="1">${arrow(110, 80, -90, coral)}${arrow(155, 80, -90, coral)}${arrow(200, 80, -90, coral)}
       <animateTransform attributeName="transform" type="translate" values="0 3;0 -9;0 3" dur="2s" repeatCount="indefinite"/>${breathe('.55;1;.55','2s')}</g>` : ''}
      ${label(48, 36, n === 2 ? 'Poorly coupled pan' : 'Compatible pan', 14, ink)}`
      : label(180, 93, 'Pan removed', 15, muted, 'middle')) +
    [91, 106, 123, 142, 162, 184, 209, 235].map((x, i) =>
      `<ellipse cx="${i % 2 ? x - 2 : x}" cy="166" rx="10" ry="8" fill="#223641" stroke="${driven ? amber : steel}" stroke-width="3"/>`).join('') +
    label(26, 213, 'Induction coil', 13, driven ? amber : muted) +
    label(333, 213, 'Glass cooktop', 13, muted, 'end');
  return frame(mobile, 'Induction cooktop', ['Drive switched off','Compatible pan heats','Unsuitable cookware','Pan detection stops drive'][n], art,
    [['COIL', driven ? 'AC drive' : 'Off', amber], ['COUPLING', ['Inactive','Strong','Weak','No pan'][n], cyan],
      ['PAN HEATING', hot ? 'In the pan base' : 'None added', green]],
    ['Changing fields induce currents in compatible metal.', 'The hot pan can also warm the glass surface.']);
}

function microwave(n, mobile) {
  const powered = n === 1 || n === 2;
  const hotspots = n === 1 ? [[149, 156, 28, 14], [208, 163, 23, 16]] :
    n === 2 ? [[140, 157, 25, 18], [219, 148, 19, 11]] : n === 3 ? [[177, 156, 60, 18]] : [];
  const waves = [82, 101, 120].map((y, i) => {
    const wave = phase => Array.from({length: 37}, (_, point) => {
      const x = 73 + point * 5;
      const displacement = 6 * Math.sin(point * Math.PI / 6 - phase - i * .45);
      return `${point ? 'L' : 'M'}${x} ${(y + displacement).toFixed(1)}`;
    }).join('');
    const phases = Array.from({length: 9}, (_, phase) => wave(phase * Math.PI / 4));
    return line(phases[0], cyan, 3, `<animate attributeName="d" values="${phases.join(';')}" dur="1.5s" repeatCount="indefinite"/>`);
  }).join('');
  const art = box(5, 14, 350, 181, '#3a5664', '#94afbb', 16) +
    box(45, 24, 248, 157, '#172e39', '#92aab5', 9) +
    line('M63 43H275V163H63Z', '#42616f', 1.5) +
    box(16, 57, 56, 50, powered ? '#204653' : panel, steel, 7) +
    line('M26 82q6-14 12 0t12 0t12 0', powered ? cyan : muted, 2) +
    (powered ? waves : '') +
    '<path d="M97 150q18-26 79-28 64 0 73 28l-14 24H114Z" fill="#674838" stroke="#e6b384" stroke-width="3"/>' +
    hotspots.map(([x, y, rx, ry]) =>
      `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${n === 2 ? coral : amber}" opacity=".75">${n === 3 ? '<animate attributeName="rx" values="38;60;67" dur="2.8s" fill="freeze"/><animate attributeName="opacity" values=".85;.50;.45" dur="2.8s" fill="freeze"/>' : breathe('.62;.88;.62')}</ellipse>`).join('') +
    line('M86 173q90 24 174 0', '#a0ccd0', 4) +
    (n === 3 ? arrow(126, 154, 180, amber) + arrow(229, 154, 0, amber) : '') +
    box(309, 39, 29, 29, '#16343c', '#a0b6bf', 4) +
    label(324, 59, powered ? 'ON' : 'OFF', 9, powered ? green : muted, 'middle') +
    circle(324, 124, 10, panel, steel, 2) +
    label(20, 214, 'Microwave source', 12, cyan) + label(338, 214, 'Food cross-section', 12, amber, 'end');
  return frame(mobile, 'Microwave oven', ['Field off','Moist food absorbs energy','Unequal heating','Standing time'][n], art,
    [['SOURCE', powered ? 'Powered' : 'Off', cyan], ['IN THE FOOD', ['No new input','Energy absorbed','Hot and cool zones','Heat spreads'][n], amber],
      ['PROCESS', ['Source off','Dielectric loss','Uneven heating','Conduction'][n], green]],
    ['Color shows qualitative energy or heat distribution.', 'Standing can reduce differences. Temperatures vary.']);
}

const scenes = [transformer, rectifier, capacitor, induction, microwave];

export function electricScene(id, state, mobile) {
  return scenes[id - 61](state, mobile);
}

export {frame, label, line, box, circle, breathe, arrow, ink, muted, cyan, amber, coral, green, dim, steel, panel};
