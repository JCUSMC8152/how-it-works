import {frame, label, line, box, circle, arrow, ink, muted, cyan, amber, coral, green, dim, steel, panel} from './electric-diagrams-61-65.js';

const center = (x, y, value, size = 12, color = ink) => label(x, y, value, size, color, 'middle');
const field = () => box(4, 0, 352, 223, '#172f39', '#385562', 13);
const shape = (d, fill, stroke = 'none', width = 1) =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const translate = (x, y, inner) => `<g transform="translate(${x} ${y})">${inner}</g>`;
const travel = (values, duration = 1.15, tail = 'fill="freeze"') =>
  `<animateTransform attributeName="transform" type="translate" values="${values}" dur="${duration}s" ${tail}/>`;
const fade = (values, duration, extra = '') =>
  `<animate attributeName="opacity" values="${values}" dur="${duration}s" ${extra}/>`;
const route = (d, x, y, angle, color = steel) => line(d, color, 2) + arrow(x, y, angle, color);

function binarySearch(n, mobile) {
  const values = [1, 3, 5, 7, 9, 11, 13, 15];
  const target = [3, 11, 15, 8][n];
  let low = 0, high = values.length - 1;
  const steps = [];
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    const value = values[mid];
    steps.push({low, high, mid, value});
    if (value === target) break;
    if (value < target) low = mid + 1;
    else high = mid - 1;
  }
  const found = low <= high;
  const slot = i => 19 + 41 * i;
  const last = steps.at(-1);
  const active = found ? green : amber;
  const slots = values.map((value, i) => {
    const tone = last.mid === i ? active : muted;
    const tile = box(slot(i), 83, 36, 38, last.mid === i ? '#3c5d48' : '#203b47', last.mid === i ? active : dim, 5) +
      center(slot(i) + 18, 107, String(value), 16, tone);
    const included = steps.map(step => i >= step.low && i <= step.high ? 1 : .62);
    return `<g opacity="${found && i === last.mid ? 1 : .62}">${tile}
      ${fade([...included, found && i === last.mid ? 1 : .62].join(';'), 1.32, 'fill="freeze"')}
    </g>` + center(slot(i) + 18, 136, String(i), 10, steel);
  }).join('');
  const windowEdge = (low, high) => `M${slot(low)} 78v-4H${slot(high) + 36}v4`;
  const ranges = steps.map(step => windowEdge(step.low, step.high));
  const interval = line(found ? ranges.at(-1) : windowEdge(last.mid, last.mid), cyan, 2.3,
    `<animate attributeName="d" values="${ranges.join(';')}" dur="1.1s" fill="freeze"/>` +
    (found ? '' : fade('1;1;0', 1.32, 'fill="freeze"')), found ? '' : 'opacity="0"');
  const cartBody = box(0, 0, 38, 24, '#594b32', amber, 5) +
    circle(8, 27, 3.5, steel) + circle(30, 27, 3.5, steel) +
    shape('M15 24h8l-4 8Z', amber) + center(19, 16, 'MID', 9, amber);
  const cart = translate(slot(last.mid) - 1, 42, `<g>${cartBody}${travel(steps.map(step => `${41 * (step.mid - last.mid)} 0`).join(';'), 1.1)}</g>`);
  const trace = steps.map((step, i) => {
    const x = 18 + 82 * i;
    const tone = i === steps.length - 1 ? active : cyan;
    return box(x, 153, 75, 43, '#233f4b', i === steps.length - 1 ? active : dim, 6) +
      center(x + 37, 171, `[${step.low}–${step.high}]`, 13, tone) +
      center(x + 37, 187, 'mid ' + step.value, 11, muted);
  }).join('');
  const art = field() + center(180, 20, 'SORTED ARRAY · LOWER MIDDLE', 12, muted) +
    line('M19 70H342', steel, 3) + slots + interval + cart + trace +
    center(180, 213, found ? `Equal at index ${last.mid}. Stop.` : 'The interval becomes empty. Stop.', 12, active);
  return frame(mobile, 'Binary search', `Find ${target} in eight sorted positions`, art,
    [['TARGET', String(target), amber], ['COMPARED VALUES', steps.map(x => x.value).join(' → '), cyan], ['OUTCOME', found ? 'Found at ' + last.mid : 'Absent', active]],
    ['Each comparison keeps only the possible half.', 'Bracketed numbers show the remaining indices.']);
}

function key(x, y, color) {
  return translate(x, y, circle(0, 0, 7, '#253943', color, 2.5) +
    line('M7 0H25v5m-6-5v4', color, 2.5));
}

function envelope(sealed, color = cyan) {
  return box(-19, -12, 38, 24, sealed ? '#275061' : '#4e563e', color, 3) +
    line('M-17 -9L0 2 17-9', color, 1.3) +
    (sealed ? box(-5, -2, 10, 9, '#172f39', color, 2) + line('M-3 -2v-2a3 3 0 0 1 6 0v2', color, 1.1) : '');
}

function terminal(x, name, color) {
  return box(x, 37, 85, 93, '#294754', steel, 7) +
    box(x + 7, 44, 71, 63, '#102a34', color, 5) +
    line(`M${x + 29} 130v8h27v-8m-37 10h47`, steel, 2) +
    center(x + 42.5, 123, name, 11, ink);
}

function publicKey(n, mobile) {
  const titles = ['Publish the public key', 'Encrypt for the recipient', 'Observe ciphertext in transit', 'Decrypt inside the recipient'];
  const art = field() + center(180, 20, 'SENDER · NETWORK · RECIPIENT', 12, muted) +
    terminal(17, 'SENDER', n === 1 ? amber : steel) +
    terminal(258, 'RECIPIENT', n === 3 ? green : steel) +
    box(259, 155, 83, 45, '#263e46', n === 3 ? green : steel, 5) +
    key(290, 172, green) + center(300, 193, 'PRIVATE KEY', 9, green) +
    (n === 0 ? route('M254 85H104', 104, 85, 180, amber) +
      translate(113, 85, `<g>${key(0, 0, amber)}${travel('110 0;0 0')}</g>`) +
      center(180, 108, 'PUBLIC KEY', 11, amber) + key(47, 74, amber)
    : n === 1 ? route('M104 85H254', 254, 85, 0, cyan) +
      key(49, 58, amber) + translate(59, 85, envelope(false, amber)) +
      translate(233, 85, `<g>${envelope(true)}${travel('-112 0;0 0')}</g>`) +
      center(180, 108, 'CIPHERTEXT', 11, cyan)
    : n === 2 ? route('M104 85H254', 254, 85, 0, cyan) +
      line('M180 88v47', cyan, 2) +
      box(120, 137, 120, 63, '#24414d', cyan, 6) + center(180, 188, 'OBSERVER COPY', 11, cyan) +
      translate(180, 157, `<g>${envelope(true)}${travel('0 -72;0 0')}</g>`) +
      translate(180, 85, envelope(true))
    : route('M104 85H254', 254, 85, 0, dim) +
      translate(222, 85, envelope(true)) + route('M300 153v-43', 300, 110, 270, green) +
      translate(300, 75, `<g>${envelope(false, green)}${travel('-19 0;0 0', .68)}</g>`) +
      center(180, 108, 'CIPHERTEXT', 11, muted)) +
    center(180, 214, ['The private key stays with the recipient.', 'The sender seals the message.', 'The observed copy stays sealed.', 'The private key opens the message.'][n], 12, n === 3 ? green : amber);
  return frame(mobile, 'Public-key encryption', titles[n], art,
    [['PUBLIC KEY', ['Shared', 'Used to seal', 'Remains public', 'Remains public'][n], amber],
     ['MESSAGE', ['Unsent', 'Sealed', 'Copy is sealed', 'Recovered'][n], cyan],
     ['PRIVATE KEY', ['Kept secret', 'Kept secret', 'Kept secret', 'Used locally'][n], green]],
    ['The sender uses the recipient’s authenticated key.', 'Symbolic message and keys. No cryptography runs.']);
}

function passwordHash(n, mobile) {
  const salt = n === 3 ? 'S2' : 'S1';
  const verifier = ['A', 'A', 'B', 'C'][n];
  const store = n === 0 || n === 3;
  const resultColor = n === 2 ? coral : green;
  const chip = box(115, 48, 120, 78, '#294853', steel, 8) +
    line('M122 38v10m23-10v10m23-10v10m23-10v10m23-10v10 M122 126v9m23-9v9m23-9v9m23-9v9m23-9v9', steel, 2) +
    box(125, 58, 100, 58, '#18333f', cyan, 4) +
    center(175, 82, 'PASSWORD', 11, cyan) + center(175, 100, 'HASH', 13, cyan);
  const output = box(-15, -11, 30, 22, '#40554a', resultColor, 4) + center(0, 5, verifier, 15, resultColor);
  const art = field() + center(180, 20, 'DERIVE A VERIFIER · TOY LABELS', 12, muted) +
    box(14, 45, 87, 28, '#2f4851', steel, 5) +
    center(57, 63, n === 2 ? 'OTHER' : 'ORBIT', 12, amber) +
    box(14, 79, 87, 28, '#2f4851', steel, 5) + center(57, 97, 'SALT ' + salt, 12, amber) +
    box(14, 113, 87, 24, '#243f4a', dim, 5) + center(57, 129, 'PARAMETERS', 9, muted) +
    route('M101 59h12', 112, 59, 0, amber) + route('M101 93h12', 112, 93, 0, amber) +
    route('M101 125h12', 112, 125, 0, amber) +
    chip + route('M235 85h38', 270, 85, 0, cyan) +
    box(272, 49, 73, 77, '#243e48', steel, 6) + center(309, 67, 'DERIVED', 9, muted) +
    translate(309, 90, `<g opacity="1">${output}${travel('-67 0;0 0', .72)}${fade('0;1;1', .72, 'fill="freeze"')}</g>`) +
    route('M310 127v25', 310, 151, 90, resultColor) +
    box(14, 153, 331, 44, '#213b44', resultColor, 6) +
    label(24, 171, store ? 'STORED RECORD' : 'COMPARE WITH STORED RECORD', 10, muted) +
    label(24, 189, store ? `${salt} + parameters + verifier ${verifier}` : `Stored A ${n === 2 ? '≠' : '='} derived ${verifier}`, 13, resultColor) +
    label(333, 188, ['SAVED', 'MATCH', 'NO MATCH', 'NEW RECORD'][n], 10, resultColor, 'end') +
    center(180, 214, ['Only salt, parameters and verifier are saved.', 'Same inputs reproduce the verifier.', 'A different verifier rejects the attempt.', 'Changing the salt changes the verifier.'][n], 11.5, resultColor);
  return frame(mobile, 'Password verification', ['Create the stored record', 'Check a correct attempt', 'Check an incorrect attempt', 'Choose a new salt'][n], art,
    [['SALT', salt, amber], ['DERIVED VERIFIER', verifier, cyan],
     ['OUTCOME', ['Store A', 'Match', 'Reject', 'Store C'][n], resultColor]],
    ['Login checks reuse the stored salt and parameters.', 'A, B and C are examples, with no password entry.']);
}

function parity(n, mobile) {
  const bits = ['10111', '10011', '00011', '10110'][n];
  const count = [...bits].filter(bit => bit === '1').length;
  const passes = count % 2 === 0;
  const resultColor = passes ? green : coral;
  const slot = i => 23 + 64 * i + (i === 4 ? 18 : 0);
  const cells = [...bits].map((bit, i) => {
    const x = slot(i), flipped = bit !== '10111'[i];
    const accent = flipped ? coral : bit === '1' ? cyan : steel;
    const rank = [...bits.slice(0, i)].filter(value => value === '1').length;
    return box(x, 56, 50, 52, '#213f4b', accent, 7) + center(x + 25, 81, bit, 22, accent) +
      center(x + 25, 100, flipped ? 'FLIPPED' : i === 4 ? 'CHECK' : 'DATA', 8.5, accent) +
      (bit === '1' ? line(`M${x + 25} 108v23H${112 + rank * 43}v22`, cyan, 1.5) : '') +
      (bit === '1' ? translate(112 + rank * 43, 163, `<g>${box(-12, -11, 24, 22, '#2d5562', cyan, 5)}
        ${center(0, 5, '1', 14, cyan)}
        ${travel(`${x + 25 - (112 + rank * 43)} -45;0 0`, .65, `begin="${rank * .14}s" fill="freeze"`)}
      </g>`) : '');
  }).join('');
  const art = field() + center(143, 27, 'FOUR RECEIVED DATA BITS', 12, muted) +
    center(322, 27, 'PARITY', 11, amber) + line('M276 40v75', dim, 1.5) +
    box(16, 141, 328, 45, '#223943', resultColor, 7) +
    label(27, 167, 'ONES', 11, muted) + cells +
    label(334, 168, passes ? 'EVEN' : 'ODD', 12, resultColor, 'end') +
    center(180, 212, ['Intact example passes.', 'One flipped bit changes the count to odd.', 'Two flips still leave an even count.', 'A flipped check bit also causes failure.'][n], 11.5, resultColor);
  return frame(mobile, 'Even parity', `Read ${bits.slice(0, 4)} plus check bit ${bits[4]}`, art,
    [['RECEIVED ONES', String(count), cyan], ['PARITY CHECK', passes ? 'Even → pass' : 'Odd → fail', resultColor],
     ['FLIPS SHOWN', ['None', 'One detected', 'Two undetected', 'One detected'][n], amber]],
    ['Only ones feed the receiver’s count.', 'An even number of flips can go undetected.']);
}

function rgb(n, mobile) {
  const colors = ['#ff686e', '#72ec8d', '#749fff'];
  const mix = n === 3 ? '#f9fcff' : colors[n];
  const channels = colors.map((color, i) => {
    const active = i === n || n === 3;
    const y = 48 + 53 * i;
    const accent = active ? color : dim;
    const face = `M121 ${y - 12}H151L270 118v20L151 ${y + 12}H121Z`;
    return (active ? shape(face, color, color, 1.2).replace('/>', ' opacity=".24"/>') : '') +
      (active ? line(`M145 ${y}L266 127`, color, 2.2) : '') +
      box(19, y - 18, 127, 36, '#24404b', accent, 5) +
      box(95, y - 13, 45, 26, active ? color : '#253843', accent, 4) +
      center(34, y + 5, 'RGB'[i], 14, active ? color : muted) +
      center(69, y + 4, active ? '255' : '0', 12, active ? ink : muted) +
      (active ? translate(154, y, `<g>
        ${shape('M0 -8Q6 0 0 8 M7 -8Q13 0 7 8', 'none', color, 2.7)}
        ${travel(`0 0;100 ${127 - y}`, .91, `begin="${i * .075}s" repeatCount="indefinite"`)}
      </g>`) : '');
  }).join('');
  const neighboringPixels = Array.from({length: 12}, (_, i) => {
    const shade = ['#355f70', '#496c8c', '#264754', '#526c4d', '#4b4e71'][i % 5];
    const active = i === 4;
    return box(263 + 20 * (i % 4), 97 + 20 * Math.floor(i / 4), 18, 18, active ? mix : shade, active ? '#edf7f7' : dim, 2);
  }).join('');
  const art = field() + center(82, 18, 'SUBPIXEL OUTPUTS', 11, muted) +
    center(301, 72, 'IMAGE GRID', 11, muted) + box(255, 89, 90, 78, '#0d2430', steel, 7) +
    channels + neighboringPixels +
    route('M302 174v16', 302, 191, 90, mix) + center(302, 209, 'COMBINED LIGHT', 10, mix) +
    label(18, 209, 'Emitted light · simplified', 11, muted);
  return frame(mobile, 'RGB subpixels', ['Red emitter on', 'Green emitter on', 'Blue emitter on', 'All three emitters on'][n], art,
    [['ACTIVE CHANNELS', ['Red', 'Green', 'Blue', 'Red + green + blue'][n], mix],
     ['DRIVE LEVEL', n === 3 ? '255 each' : '255 / selected', cyan], ['COMBINED COLOR', ['Red', 'Green', 'Blue', 'White'][n], mix]],
    ['Nearby subpixels are seen as one color at a distance.', 'White assumes the display’s calibrated RGB balance.']);
}

const scenes = [binarySearch, publicKey, passwordHash, parity, rgb];

export function computingScene(id, state, mobile) {
  return scenes[id - 76](state, mobile);
}
