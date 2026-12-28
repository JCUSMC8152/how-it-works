import {frame, label, line, box, circle, arrow, ink, muted, cyan, amber, coral, green, dim, steel, panel} from './electric-diagrams-61-65.js';

const field = () => box(4, 0, 352, 223, '#172f39', '#385562', 13);
const center = (x, y, text, size = 12, color = muted) => label(x, y, text, size, color, 'middle');
const shape = (d, fill, stroke = 'none', width = 1) =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const animateTranslation = (values, duration, extra = '') =>
  `<animateTransform attributeName="transform" type="translate" values="${values}" dur="${duration}s" ${extra}/>`;
const pulse = (route, color, delay = 0, duration = 1.4) =>
  `<path d="M-13 -3.5H0L6 0L0 3.5H-13Z" fill="${color}" opacity="0">
    <animateMotion path="${route}" begin="${delay}s" dur="${duration}s" repeatCount="indefinite" rotate="auto"/>
    <animate attributeName="opacity" values="0;.94;.94;0" keyTimes="0;.08;.90;1" begin="${delay}s" dur="${duration}s" repeatCount="indefinite"/>
  </path>`;

function binary(n, mobile) {
  const bits = ['0000', '0011', '1010', '1111'][n];
  const selected = [8, 4, 2, 1].filter((weight, i) => bits[i] === '1');
  const total = selected.reduce((sum, number) => sum + number, 0);
  const tiles = [8, 4, 2, 1].map((weight, index) => {
    const x = 16 + index * 83;
    const on = bits[index] === '1';
    const accent = on ? green : steel;
    return box(x, 28, 78, 128, '#233f4b', '#52717b', 7) +
      center(x + 39, 48, 'WEIGHT ' + weight, 12, amber) +
      `<g data-switch-track>${box(x + 17, 62, 44, 72, '#132c37', '#6c8e97', 14)}</g>` +
      `<g transform="translate(${x + 23} ${on ? 67 : 100})">
        <g data-bit-switch>${box(0, 0, 32, 29, on ? '#466847' : '#334e5b', accent, 6)}
        ${center(16, 21, bits[index], 17, on ? green : ink)}
        ${on ? animateTranslation('0 32;0 0', .55, 'fill="freeze"') : ''}</g>
      </g>` +
      line(`M${x + 39} 140v31`, accent, 2.5) +
      (on ? `<g transform="translate(${x + 39} 180)"><g>
        ${box(-16, -10, 32, 20, '#4b633f', green, 5)}${center(0, 4, '+' + weight, 12, green)}
        ${animateTranslation('0 -30;0 0', .65, `begin="${.15 + index * .04}s" fill="freeze"`)}
      </g></g>` : center(x + 39, 183, 'excluded', 11));
  }).join('');
  const art = field() + center(180, 19, 'FOUR-BIT REGISTER', 12, muted) + tiles +
    box(15, 196, 330, 22, '#354b45', '#657e6c', 6) +
    center(180, 212, selected.length ? selected.join(' + ') + ' = ' + total : 'No weights included → 0', 14, green);
  return frame(mobile, 'Binary place value', `Read ${bits} from the 8s place to the 1s place`, art,
    [['BIT PATTERN', bits, cyan], ['INCLUDED WEIGHTS', selected.length ? selected.join(' + ') : 'None', amber], ['DECIMAL VALUE', String(total), green]],
    ['Each switch includes its weight when set to 1.', 'Four unsigned bits cover 0 through 15.']);
}

function logicGate(kind, x, y, enabled) {
  const outline = kind === 'AND' ? 'M0 -20H27A20 20 0 0 1 27 20H0Z' : 'M0 -20Q26 -22 48 0Q26 22 0 20Q13 0 0 -20Z';
  return `<g transform="translate(${x} ${y})">
    ${shape(outline, enabled ? '#35564a' : '#233e49', enabled ? green : steel, 2.5)}
    ${kind === 'XOR' ? line('M-8 -20Q5 0 -8 20', enabled ? green : steel, 2.5) : ''}
    ${center(23, 4, kind, 10, ink)}
  </g>`;
}

function logic(n, mobile) {
  const a = n >> 1, b = n & 1, answers = [a & b, a | b, a ^ b];
  const art = field() + label(21, 21, `A = ${a}`, 14, cyan) + label(80, 21, `B = ${b}`, 14, amber) +
    center(307, 21, 'OUTPUT', 12) +
    ['AND', 'OR', 'XOR'].map((kind, index) => {
      const y = 58 + index * 62, on = answers[index];
      const ca = a ? cyan : dim, cb = b ? amber : dim;
      const socket = on ? green : steel;
      const out = `M206 ${y}H278`;
      return box(13, y - 25, 334, 52, '#203b46', '#42606b', 6) +
        line(`M36 ${y - 10}H151M69 ${y + 10}H151`, dim, 2) +
        line(`M36 ${y - 10}H151`, ca, a ? 3 : 2) +
        line(`M69 ${y + 10}H151`, cb, b ? 3 : 2) +
        circle(36, y - 10, 7, a ? '#26697a' : panel, ca, 2) + center(36, y - 6, 'A', 9, ink) +
        circle(69, y + 10, 7, b ? '#704d31' : panel, cb, 2) + center(69, y + 14, 'B', 9, ink) +
        (a ? pulse(`M49 ${y - 10}H144`, cyan, .04, 1.05) : '') +
        (b ? pulse(`M82 ${y + 10}H144`, amber, .12, 1.05) : '') +
        logicGate(kind, 153, y, Boolean(on)) +
        line(out, socket, on ? 4 : 2) + (on ? pulse(out, green, .28, 1.05) : '') +
        box(278, y - 18, 52, 35, '#132d37', socket, 6) +
        `<g transform="translate(284 ${on ? y - 13 : y - 3})">
          ${box(0, 0, 39, 17, on ? '#456241' : '#354a53', socket, 4)}
          ${center(20, 13, String(on), 14, on ? green : ink)}
          ${on ? animateTranslation('0 10;0 0', .52, 'fill="freeze" additive="sum"') : ''}
        </g>`;
    }).join('') + center(180, 215, 'Each gate receives the same A and B', 12);
  return frame(mobile, 'Three Boolean gates', `Input A is ${a} · input B is ${b}`, art,
    [['AND · BOTH', String(answers[0]), cyan], ['OR · AT LEAST ONE', String(answers[1]), amber], ['XOR · EXACTLY ONE', String(answers[2]), green]],
    ['Read the outputs side by side for the same inputs.', 'Ideal logic values. Electrical timing is omitted.']);
}

function mosfet(n, mobile) {
  const on = n % 2 === 1;
  const circuit = 'M54 75V39H187H299V132H263H142H104V195H54V126';
  const layer = on ? '#42674c' : '#a78671';
  const art = field() +
    label(20, 19, 'LOAD CIRCUIT + CHANNEL CUTAWAY', 12, muted) +
    line(circuit, on ? '#729b70' : dim, 3) +
    circle(54, 99, 23, '#263e43', amber, 2) +
    center(54, 94, '+', 14, amber) + center(54, 112, '−', 14, amber) +
    label(17, 147, 'Load', 11, amber) + label(17, 162, 'supply', 11, amber) +
    box(166, 26, 72, 28, on ? '#6f4f34' : '#283e46', on ? amber : steel, 6) +
    line('M173 39h9l5-7 8 14 8-14 8 14 6-7h13', on ? amber : steel, 2) +
    center(202, 70, 'Load', 12, muted) +
    box(115, 140, 176, 46, '#725d5c', '#b7978c', 6) +
    box(126, 126, 41, 37, '#286979', cyan, 4) + box(242, 126, 42, 37, '#286979', cyan, 4) +
    box(166, 139, 77, 11, layer, on ? green : steel, 2) +
    (on ? `<g>
       ${box(166, 133, 77, 12, '#659663', green, 3)}
       <animateTransform attributeName="transform" type="translate" values="0 8;0 0" dur=".6s" fill="freeze"/>
     </g>` : line('M174 145h13m28 0h18', steel, 2)) +
    box(169, 120, 69, 9, '#d8daca', '#d8daca', 2) +
    box(172, 100, 63, 15, on ? '#926942' : '#3f5662', on ? amber : steel, 3) +
    line('M203 91v9', amber, 3) +
    center(204, 87, on ? 'GATE HIGH' : 'GATE LOW', 12, amber) +
    center(146, 118, 'SOURCE', 11, cyan) + center(265, 118, 'DRAIN', 11, cyan) +
    center(205, 176, on ? 'Channel formed' : 'Channel absent', 12, ink) +
    (on ? pulse(circuit, green, 0, 2.4) + pulse(circuit, green, .85, 2.4) + arrow(210, 132, 180, green)
      : shape('M194 136l15 15m0-15l-15 15', 'none', coral, 2.8)) +
    center(182, 215, 'Gate electrode and channel are separated by oxide', 11, muted);
  return frame(mobile, 'An n-channel MOSFET', ['Gate low · load off','Gate high · load on','Gate low again · load off','Gate high again · load on'][n], art,
    [['GATE SIGNAL', on ? 'High' : 'Low', amber], ['CHANNEL', on ? 'Conducting' : 'Off', cyan], ['LOAD CURRENT', on ? 'Supply drives it' : 'Zero', green]],
    ['Conventional load current goes drain to source.', 'This cutaway shows an ideal low-side switch.']);
}

function documentTile(x, y, version, color, width = 37) {
  return `<g transform="translate(${x} ${y})">
    ${shape(`M0 0H${width - 10}L${width} 10V35H0Z`, '#335362', color, 2)}
    ${line(`M${width - 10} 0v10H${width}`, color, 1)}
    ${center(width / 2, 25, version, 12, color)}
  </g>`;
}

function movingDocument(route, version, color, begin = 0) {
  return `<g opacity="0">
    <animateMotion path="${route}" begin="${begin}s" dur="1s" repeatCount="indefinite" rotate="0"/>
    <animate attributeName="opacity" values="0;.95;.95;0" keyTimes="0;.08;.90;1" begin="${begin}s" dur="1s" repeatCount="indefinite"/>
    ${documentTile(-16, -25, version, color, 32)}
  </g>`;
}

function cache(n, mobile) {
  const miss = n === 0 || n === 3, source = n >= 2 ? 'v2' : 'v1', body = n === 3 ? 'v2' : 'v1';
  const cacheState = ['Fill empty slot','Reuse valid copy','v1 still fresh','Replace old copy'][n];
  const request = miss ? 'M61 68H174H298' : 'M61 68H174';
  const cacheToClient = 'M177 170H63';
  const sourceToCache = 'M299 170H177';
  const art = field() +
    center(180, 20, 'REQUEST →', 12, cyan) +
    line('M61 68H298', dim, 2) + line(request, cyan, 3) + pulse(request, cyan, .05, 1.5) +
    box(15, 82, 95, 65, '#284957', steel, 7) + box(24, 96, 76, 41, '#132c36', dim, 3) +
    Array.from({length: 3}, (_, i) => circle(24 + i*7, 90, 2, cyan)).join('') +
    documentTile(45, 100, body, green, 31) + center(62, 160, 'Browser', 12, muted) +
    box(128, 78, 103, 68, '#344c50', '#84a494', 8) + box(137, 91, 84, 44, '#172e36', '#587b71', 4) +
    line('M138 87h81', '#84a494', 2) +
    documentTile(158, 95, body, green, 37) +
    (n===0 ? label(136, 62, 'MISS', 11, amber) : n===3 ? label(132, 62, 'RELOAD', 11, amber) : label(139, 62, 'HIT', 11, green)) +
    center(178, 160, 'Cache slot', 12, muted) +
    box(254, 78, 89, 69, '#2d4655', steel, 6) +
    line('M254 100h89m-89 22h89', '#6a8a95', 2) +
    [91, 111, 132].map(y=>circle(264,y,2.5,miss?amber:dim)).join('') +
    documentTile(286, 97, source, amber, 38) + center(299, 160, 'Source', 12, muted) +
    line(cacheToClient, green, 3) + arrow(100, 170, 180, green) + movingDocument(cacheToClient, body, green, .42) +
    (miss ? line(sourceToCache, amber, 3) + arrow(260, 170, 180, amber) + movingDocument(sourceToCache, body, amber)
      : line(sourceToCache, dim, 2)) +
    center(180, 207, miss ? '← Response is copied into cache' : '← Response comes from cache', 12, green);
  return frame(mobile, 'A resource cache', ['First request · miss','Repeat request · hit','Source changes · hit','Invalidate and reload'][n], art,
    [['CACHE', cacheState, green], ['SOURCE VERSION', source, amber], ['BROWSER GETS', body, cyan]],
    [miss ? 'The browser receives a copy of the fetched body.' : 'No source body is retrieved in this snapshot.',
     'These are separate snapshots under a sample policy.']);
}

function database(n, mobile) {
  const keys = [10, 50, 20, 30, 42, ...(n === 3 ? [35] : [])];
  const rowX = i => 14 + 55 * i;
  const focusX = rowX(n === 3 ? 5 : 4);
  const table = keys.map((key, i) => {
    const selected = n === 2 && i === 4 || n === 3 && i === 5;
    return box(rowX(i), 157, 49, 36, selected ? '#426249' : '#233f49', selected ? green : steel, 5) +
      center(rowX(i)+24, 173, String.fromCharCode(65+i), 11, muted) + center(rowX(i)+24, 188, String(key), 13, selected ? green : ink);
  }).join('');
  const north = 'M180 53V64H265V79';
  const fetch = `M${n === 3 ? 228 : 245} 115V137H${focusX+24}V154`;
  const index = n === 0
    ? box(15, 24, 330, 96, '#203944', '#466772', 10) +
      center(180, 61, 'Scan table rows in order', 16, ink) +
      center(180, 84, 'The fifth comparison finds key 42', 12, muted)
    : box(134, 21, 92, 32, '#4c513b', amber, 5) + center(180, 41, 'Split at 30', 13, amber) +
      line('M180 53V64H94V79', dim, 2) + line(north, n === 1 ? amber : dim, n === 1 ? 4 : 2) +
      box(18, 79, 126, 36, '#243f48', steel, 5) + center(49, 102, '10 → A', 11, ink) +
      line('M81 87v20', dim, 1.5) + center(112, 102, '20 → C', 11, ink) +
      box(157, 79, 190, 36, '#263d43', n === 1 ? amber : steel, 5) +
      [[30,'D'],...(n===3?[[35,'F']]:[]),[42,'E'],[50,'B']].map(([key,row],i)=>{
        const x = n === 3 ? 160 + i*46 : 167+i*56;
        const target = n === 3 ? key===35 : key===42;
        return (target ? box(x, 85, 45, 23, '#48563f', n === 1 ? amber : green, 4) : '') +
          center(x+22, 101, key+' → '+row, 10, target ? green : ink);
      }).join('') +
      (n === 1 ? pulse(north, amber, 0, .9) : line(fetch, green, 3) + arrow(focusX+24,154,90,green) + pulse(fetch, green, 0, 1));
  const scan = n===0 ?
    `<g transform="translate(14 156)" opacity="0">${box(0,0,49,39,'#715234','#fbc982',6)}
      ${center(24,24,'CHECK',11,amber)}
      ${animateTranslation('0 0;55 0;110 0;165 0;220 0',1.45,'fill="freeze" additive="sum"')}
      <animate attributeName="opacity" values="1;1;0" keyTimes="0;.86;1" dur="1.45s" fill="freeze"/>
    </g>` + box(232, 156, 50, 39, 'none', green, 5) : '';
  const art = field() + center(180, 14, n === 0 ? 'NO INDEX USED' : 'ORDERED INDEX · KEY → ROW', 12) +
    index + label(16, 147, 'TABLE ROWS · PHYSICAL ORDER', 11, muted) + table + scan +
    center(180, 215, ['42 is found after five comparisons','42 follows the branch for keys ≥ 30','The entry for 42 refers to row E','Key 35 adds row F and an index entry'][n], 12, green);
  return frame(mobile, 'A database index', ['Scan the table','Use the ordered index','Fetch the matching record','Insert a new record'][n], art,
    [['TARGET KEY', n===3?'35':'42', amber], ['ROUTE', ['Five rows','Right branch','Table row E','Table row F'][n], cyan],
     ['RESULT', ['Found at E','Entry 42 → E','Record returned','Index also updated'][n], green]],
    ['The index orders keys. The table keeps its row order.', 'Small teaching example. Page splits are omitted.']);
}

const scenes = [binary, logic, mosfet, cache, database];

export function digitalScene(id, state, mobile) {
  return scenes[id - 71](state, mobile);
}
