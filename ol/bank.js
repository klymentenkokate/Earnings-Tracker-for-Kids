// Olimpiada Matemática - problem bank (21 Nov 2026). Every answer is brute-force checked by
// Documents/school/olimpiada/verify.py. Built on Mates 5.º Temas 1-5 (numbers to 7 digits, + − × ÷ with remainders,
// brackets and order of operations, powers, symbol puzzles, multi-step problems): no maths he has not seen,
// the difficulty is in the thinking. Film lines are recorded by Documents/school/olimpiada/build_voice.py.
// Problem fields: q statement (**bold**), pic (svg), ask/ph answer prompt, ans {num, also} or {text, forbid},
// traps [{v, m}] = nudges for common wrong answers (never the answer), why = optional "explain why" prompt,
// hints x4, answer, idea, steps, film [{say, show:[elements], clear}].
(function () {
const R = (a, b, s = 1) => { const r = []; for (let i = a; i <= b; i += s) r.push(i); return r; };
const EMO = ch => 'https://cdn.jsdelivr.net/gh/jdecked/twemoji@15.0.3/assets/svg/' + [...ch].map(c => c.codePointAt(0).toString(16)).filter(c => c !== 'fe0f').join('-') + '.svg';
const em = (ch, x, y, s, cls = '') => `<image class="${cls}" href="${EMO(ch)}" x="${x - s / 2}" y="${y - s / 2}" width="${s}" height="${s}"/>`;
const RS = '#ffc9c9|🧦', BS = '#a5d8ff|🧦';

// --- pictures ---
function well(h, out) {     // the snail's well, 0-10 m
  const y = v => 322 - v * 30;
  let s = `<rect x="95" y="20" width="130" height="304" fill="#d0ebff" stroke="#495057" stroke-width="5" rx="6"/><rect x="30" y="14" width="260" height="10" fill="#51cf66" rx="4"/>`;
  for (let v = 0; v <= 10; v++) s += `<line x1="76" x2="95" y1="${y(v)}" y2="${y(v)}" stroke="#868e96" stroke-width="2"/><text x="68" y="${y(v) + 6}" font-size="17" text-anchor="end" fill="#495057">${v} m</text>`;
  s += out ? em('🐌', 260, -10, 44, 'pop') + em('🎉', 210, -26, 34, 'pop') : em('🐌', 160, y(h) - 18, 40, 'pop');
  return s;
}
function bar(cuts) {        // the carpenter's bar with its cuts
  let s = `<rect x="10" y="40" width="580" height="50" rx="8" fill="#e8b778" stroke="#8a5a2b" stroke-width="4"/>`;
  for (let k = 1; k <= cuts; k++) { const x = 10 + 580 * k / 6; s += `<line class="draw" x1="${x}" x2="${x}" y1="20" y2="110" stroke="#e03131" stroke-width="6" style="animation-delay:${k * 250}ms"/><text x="${x}" y="14" font-size="20" text-anchor="middle" fill="#e03131">${k}</text>`; }
  for (let k = 0; k < 6 && cuts === 5; k++) s += `<text x="${10 + 580 * (k + .5) / 6}" y="72" font-size="22" text-anchor="middle" fill="#5c3a12">${k + 1}</text>`;
  return s;
}
function pond(frac, day) {  // lilies covering 1, 1/2, 1/4 of the pond
  const w = 520 * frac;
  return `<rect x="20" y="20" width="520" height="160" rx="30" fill="#74c0fc"/><rect class="pop" x="20" y="20" width="${w}" height="160" rx="30" fill="#51cf66"/>
    ${em('🪷', 20 + w / 2, 100, 46)}<text x="280" y="215" font-size="26" text-anchor="middle" fill="#1d1442">Día ${day}</text>`;
}
function hexHands(n) {      // 6 friends on a hexagon, the first n handshake lines drawn
  const P = R(0, 5).map(k => [200 + 150 * Math.cos(Math.PI / 2 + k * Math.PI / 3), 175 - 150 * Math.sin(Math.PI / 2 + k * Math.PI / 3)]);
  const L = []; for (let a = 0; a < 6; a++) for (let b = a + 1; b < 6; b++) L.push([a, b]);
  const col = ['#e03131', '#f08c00', '#2f9e44', '#1c7ed6', '#ae3ec9'];
  let s = '';
  L.slice(0, n).forEach(([a, b], k) => { s += `<line class="draw" x1="${P[a][0]}" y1="${P[a][1]}" x2="${P[b][0]}" y2="${P[b][1]}" stroke="${col[a]}" stroke-width="5" style="animation-delay:${k * 90}ms"/>`; });
  P.forEach(([x, y], k) => { s += `<circle cx="${x}" cy="${y}" r="24" fill="#fff" stroke="#1d1442" stroke-width="4"/><text x="${x}" y="${y + 8}" font-size="22" text-anchor="middle">${'ABCDEF'[k]}</text>`; });
  return s;
}
function grid3(hl) {        // the 3 × 3 grid, with one highlighted square [x, y, size]
  let s = '';
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) s += `<rect x="${10 + c * 80}" y="${10 + r * 80}" width="80" height="80" fill="#fff" stroke="#1d1442" stroke-width="4"/>`;
  (hl || []).forEach(([x, y, n, col], k) => { s += `<rect class="pop" x="${16 + x * 80}" y="${16 + y * 80}" width="${n * 80 - 12}" height="${n * 80 - 12}" fill="${col}" fill-opacity=".45" stroke="${col}" stroke-width="5" rx="6" style="animation-delay:${k * 200}ms"/>`; });
  return s;
}
function scale(left, right, tip, out) {   // two-pan balance; tip: -1 left heavier, 0 level, 1 right heavier
  const a = tip * 9, ly = 110 + tip * -22, ry = 110 + tip * 22;
  let s = `<polygon points="300,250 270,300 330,300" fill="#868e96"/><line x1="300" y1="250" x2="300" y2="110" stroke="#495057" stroke-width="8"/>
    <line x1="150" y1="${ly}" x2="450" y2="${ry}" stroke="#495057" stroke-width="8"/>
    <path d="M90 ${ly + 60} h120 l-20 26 h-80 z" fill="#ced4da" stroke="#495057" stroke-width="3"/><line x1="150" y1="${ly}" x2="110" y2="${ly + 60}" stroke="#868e96" stroke-width="2"/><line x1="150" y1="${ly}" x2="190" y2="${ly + 60}" stroke="#868e96" stroke-width="2"/>
    <path d="M390 ${ry + 60} h120 l-20 26 h-80 z" fill="#ced4da" stroke="#495057" stroke-width="3"/><line x1="450" y1="${ry}" x2="410" y2="${ry + 60}" stroke="#868e96" stroke-width="2"/><line x1="450" y1="${ry}" x2="490" y2="${ry + 60}" stroke="#868e96" stroke-width="2"/>`;
  const coins = (lst, cx, cy) => lst.map((t, k) => `<circle class="pop" cx="${cx - (lst.length - 1) * 19 + k * 38}" cy="${cy}" r="17" fill="${t === 'F' ? '#ffa94d' : '#ffd43b'}" stroke="#e67700" stroke-width="3"/><text x="${cx - (lst.length - 1) * 19 + k * 38}" y="${cy + 6}" font-size="16" text-anchor="middle" fill="#5c3a12">${t === 'F' ? '?' : t}</text>`).join('');
  s += coins(left, 150, ly + 42) + coins(right, 450, ry + 42) + coins(out || [], 300, 335);
  if (out && out.length) s += `<text x="300" y="372" font-size="16" text-anchor="middle" fill="#495057">fuera</text>`;
  return s;
}
function stairs(n, path) {  // staircase of n steps; path = list of step sizes drawn as hops
  const w = 60, h = 34, cx = k => k ? 20 + (k - 1) * w + 30 : 0, cy = k => 300 - k * h;
  let s = '';
  for (let k = 0; k < n; k++) s += `<rect x="${20 + k * w}" y="${300 - (k + 1) * h}" width="${(n - k) * w}" height="${h}" fill="${k % 2 ? '#ffe8cc' : '#ffd8a8'}" stroke="#e8590c" stroke-width="2"/><text x="${20 + k * w + 30}" y="${300 - k * h - 9}" font-size="18" text-anchor="middle" fill="#a14600">${k + 1}</text>`;
  if (path) { let at = 0; path.forEach((d, k) => { const x0 = cx(at), y0 = cy(at) - 4, x1 = cx(at + d), y1 = cy(at + d) - 4; s += `<path class="draw" d="M${x0} ${y0} Q ${(x0 + x1) / 2} ${Math.min(y0, y1) - 45} ${x1} ${y1}" fill="none" stroke="${d === 1 ? '#1c7ed6' : '#c2255c'}" stroke-width="5" stroke-linecap="round" style="animation-delay:${k * 300}ms"/>`; at += d; }); }
  return s;
}
function odd(n) {           // squares built from odd L-shapes
  const c = ['#ffd43b', '#74c0fc', '#8ce99a', '#ffa8a8', '#d0bfff'], u = 46;
  let s = '';
  for (let k = 0; k < n; k++) for (let i = 0; i <= k; i++) for (const [x, y] of (i === k ? [[k, k]] : [[i, k], [k, i]]))
    s += `<rect class="pop" x="${10 + x * u}" y="${10 + y * u}" width="${u - 4}" height="${u - 4}" rx="6" fill="${c[k]}" stroke="#1d1442" stroke-width="2" style="animation-delay:${(i) * 80}ms"/>`;
  return s;
}

function barco(rise) {      // the ship's rope ladder; rise = hours of tide (1 rung each)
  const wl = 250 - rise * 14, top = wl - 170;
  let s = `<rect x="10" y="30" width="44" height="270" fill="#ced4da" stroke="#495057" stroke-width="3"/>`;
  for (let k = 0; k <= 5; k++) s += `<line x1="36" x2="54" y1="${250 - k * 14}" y2="${250 - k * 14}" stroke="#212529" stroke-width="3"/><text x="30" y="${255 - k * 14}" font-size="12" text-anchor="end" fill="#212529">${k}</text>`;
  s += `<path d="M110 ${top} H410 L380 ${wl + 40} H140 Z" fill="#e8590c" stroke="#7a2a05" stroke-width="4"/>`;
  s += `<line x1="185" x2="185" y1="${top}" y2="${wl + 30}" stroke="#7a4b12" stroke-width="5"/><line x1="235" x2="235" y1="${top}" y2="${wl + 30}" stroke="#7a4b12" stroke-width="5"/>`;
  for (let k = -1; k <= 10; k++) if (k) s += `<line x1="185" x2="235" y1="${wl - 14 * k}" y2="${wl - 14 * k}" stroke="#f4d58d" stroke-width="5"/>`;
  s += `<text x="258" y="${wl - 140 + 6}" font-size="17" font-weight="900" fill="#fff">10</text><text x="258" y="${wl - 14 + 6}" font-size="17" font-weight="900" fill="#fff">1</text>`;
  s += `<rect x="0" y="${wl}" width="420" height="${300 - wl}" fill="#339af0" fill-opacity=".78"/><path d="M0 ${wl} q15 -8 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0" fill="none" stroke="#1971c2" stroke-width="3"/>`;
  return s;
}
function cubo(hl) {         // 3 × 3 × 3 painted cube; hl = paint counts to colour yellow (3 corner, 2 edge, 1 face)
  const u = 46, cx = 150, cy = 165;
  const P = (x, y, z) => `${(cx + (x - y) * u * 0.866).toFixed(1)},${(cy + (x + y) * u * 0.5 - z * u).toFixed(1)}`;
  const paint = c => c.filter(v => v !== 1).length;
  const face = (pts, cube, base) => `<polygon points="${pts.map(p => P(...p)).join(' ')}" fill="${(hl || []).includes(paint(cube)) ? '#ffd43b' : base}" stroke="#1d1442" stroke-width="2.5" stroke-linejoin="round"/>`;
  let s = '';
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) s += face([[i, j, 3], [i + 1, j, 3], [i + 1, j + 1, 3], [i, j + 1, 3]], [i, j, 2], '#ff8787');
  for (let j = 0; j < 3; j++) for (let k = 0; k < 3; k++) s += face([[3, j, k], [3, j + 1, k], [3, j + 1, k + 1], [3, j, k + 1]], [2, j, k], '#e03131');
  for (let i = 0; i < 3; i++) for (let k = 0; k < 3; k++) s += face([[i, 3, k], [i + 1, 3, k], [i + 1, 3, k + 1], [i, 3, k + 1]], [i, 2, k], '#c92a2a');
  return s;
}
function rejilla(rs) {      // the 2 × 3 grid with rectangles [row0, col0, row1, col1] drawn on it
  const W = 100, X = 20, Y = 20, col = ['#e03131', '#1c7ed6', '#2f9e44', '#f08c00', '#ae3ec9', '#0c8599'];
  let s = '';
  for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) s += `<rect x="${X + c * W}" y="${Y + r * W}" width="${W}" height="${W}" fill="#fff" stroke="#1d1442" stroke-width="4"/>`;
  (rs || []).forEach(([r0, c0, r1, c1], k) => { const i = 7 + (k % 3) * 6;
    s += `<rect class="pop" x="${X + c0 * W + i}" y="${Y + r0 * W + i}" width="${(c1 - c0 + 1) * W - 2 * i}" height="${(r1 - r0 + 1) * W - 2 * i}" rx="8" fill="${col[k % 6]}" fill-opacity=".2" stroke="${col[k % 6]}" stroke-width="5" style="animation-delay:${k * 160}ms"/>`; });
  return s;
}
function mesas(n) {         // n square tables pushed into one long table; one person on each free side
  const S = 60, x0 = 200 - n * S / 2, y0 = 70;
  let s = `<rect x="${x0}" y="${y0}" width="${n * S}" height="${S}" rx="4" fill="#d9a066" stroke="#7a4b12" stroke-width="4"/>`;
  for (let k = 1; k < n; k++) s += `<line x1="${x0 + k * S}" x2="${x0 + k * S}" y1="${y0}" y2="${y0 + S}" stroke="#7a4b12" stroke-width="2.5" stroke-dasharray="6 5"/>`;
  const seat = (x, y) => `<circle cx="${x}" cy="${y}" r="15" fill="#ffd43b" stroke="#1d1442" stroke-width="3"/><circle cx="${x - 5}" cy="${y - 3}" r="2.2" fill="#1d1442"/><circle cx="${x + 5}" cy="${y - 3}" r="2.2" fill="#1d1442"/><path d="M${x - 5} ${y + 5} q5 4 10 0" fill="none" stroke="#1d1442" stroke-width="2"/>`;
  for (let k = 0; k < n; k++) s += seat(x0 + k * S + S / 2, y0 - 26) + seat(x0 + k * S + S / 2, y0 + S + 26);
  return s + seat(x0 - 26, y0 + S / 2) + seat(x0 + n * S + 26, y0 + S / 2);
}
function cerillas(n, col) { // n matchstick squares in a row; col: first square blue, each new square's 3 sticks green
  const S = 50, x0 = (300 - n * S) / 2, y0 = 30;
  const stick = (x1, y1, x2, y2, c) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="7" stroke-linecap="round"/><circle cx="${x2}" cy="${y2}" r="5.5" fill="#e03131"/>`;
  let s = '';
  for (let k = 0; k < n; k++) {
    const c = !col ? '#e8b04a' : k ? '#51cf66' : '#4dabf7', x = x0 + k * S;
    if (k === 0) s += stick(x, y0 + S - 5, x, y0 + 5, c);
    s += stick(x + 5, y0, x + S - 5, y0, c) + stick(x + 5, y0 + S, x + S - 5, y0 + S, c) + stick(x + S, y0 + S - 5, x + S, y0 + 5, c);
  }
  return s;
}
function pizza(cuts, nums) { // round pizza; cuts = [[normal angle°, distance from the centre]]; nums: number the 7 pieces of the 3-cut picture
  const cx = 150, cy = 150, R = 120;
  let s = `<circle cx="${cx}" cy="${cy}" r="${R + 9}" fill="#e8a33d"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="#ffd8a8" stroke="#d9480f" stroke-width="3"/>`;
  [[105, 95], [200, 112], [168, 205], [92, 178], [212, 172], [140, 140], [150, 62], [62, 140], [238, 140]].forEach(([x, y]) => s += `<circle cx="${x}" cy="${y}" r="10" fill="#e03131" opacity=".8"/>`);
  (cuts || []).forEach(([a, d]) => { const r = a * Math.PI / 180, nx = Math.cos(r), ny = Math.sin(r), h = Math.sqrt(R * R - d * d);
    s += `<line x1="${(cx + d * nx - h * ny).toFixed(1)}" y1="${(cy + d * ny + h * nx).toFixed(1)}" x2="${(cx + d * nx + h * ny).toFixed(1)}" y2="${(cy + d * ny - h * nx).toFixed(1)}" stroke="#1d1442" stroke-width="5" stroke-linecap="round"/>`; });
  if (nums) [[0, 0], [90, 84], [210, 84], [330, 84], [270, 100], [30, 100], [150, 100]].forEach(([a, q], k) => { const r = a * Math.PI / 180, x = (cx + q * Math.cos(r)).toFixed(1), y = cy + q * Math.sin(r);
    s += `<circle cx="${x}" cy="${y.toFixed(1)}" r="15" fill="#fff" stroke="#1d1442" stroke-width="2.5"/><text x="${x}" y="${(y + 6).toFixed(1)}" font-size="17" font-weight="900" text-anchor="middle" fill="#1d1442">${k + 1}</text>`; });
  return s;
}
function vias(h) {          // 360 km of track at 1 px per km; the two trains after h hours (50 and 70 km/h)
  const a = 30 + 50 * h, b = 390 - 70 * h, meet = a >= b;
  let s = `<line x1="30" x2="390" y1="70" y2="70" stroke="#495057" stroke-width="4"/>`;
  for (let x = 30; x <= 390; x += 12) s += `<line x1="${x}" x2="${x}" y1="64" y2="76" stroke="#adb5bd" stroke-width="2"/>`;
  s += `<circle cx="30" cy="70" r="7" fill="#1d1442"/><circle cx="390" cy="70" r="7" fill="#1d1442"/>`;
  if (!h) s += `<line x1="30" x2="390" y1="96" y2="96" stroke="#495057" stroke-width="2"/><rect x="170" y="84" width="80" height="24" fill="#fff"/><text x="210" y="102" font-size="17" font-weight="900" text-anchor="middle" fill="#1d1442">360 km</text>`;
  else s += `<line x1="30" x2="${a}" y1="92" y2="92" stroke="#1c7ed6" stroke-width="6"/><line x1="${b}" x2="390" y1="100" y2="100" stroke="#e03131" stroke-width="6"/>`
    + `<text x="${(30 + a) / 2}" y="120" font-size="15" font-weight="900" text-anchor="middle" fill="#1c7ed6">${50 * h} km</text><text x="${(b + 390) / 2}" y="120" font-size="15" font-weight="900" text-anchor="middle" fill="#e03131">${70 * h} km</text>`;
  s += `<text x="${meet ? a - 16 : a}" y="58" font-size="28" text-anchor="middle">🚆</text><text x="${meet ? b + 16 : b}" y="58" font-size="28" text-anchor="middle">🚆</text>`;
  if (!h) s += `<text x="${a + 6}" y="20" font-size="14" font-weight="900" fill="#1c7ed6">50 km/h →</text><text x="${b - 6}" y="20" font-size="14" font-weight="900" text-anchor="end" fill="#e03131">← 70 km/h</text>`;
  return s;
}
function calles(nums, paths) { // 3 × 2 blocks of streets; corner (i, j): i to the right 0-3, j up 0-2; nums[j][i] at corners ('!' = gold); paths like 'RRUUR'
  const X = i => 50 + i * 80, Y = j => 210 - j * 80, col = ['#e03131', '#1c7ed6', '#2f9e44'];
  let s = '';
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) s += `<rect x="${X(i) + 10}" y="${Y(j + 1) + 10}" width="60" height="60" rx="6" fill="#ced4da"/>`;
  for (let i = 0; i <= 3; i++) s += `<line x1="${X(i)}" x2="${X(i)}" y1="${Y(0)}" y2="${Y(2)}" stroke="#868e96" stroke-width="3"/>`;
  for (let j = 0; j <= 2; j++) s += `<line x1="${X(0)}" x2="${X(3)}" y1="${Y(j)}" y2="${Y(j)}" stroke="#868e96" stroke-width="3"/>`;
  (paths || []).forEach((p, k) => { const o = (k - (paths.length - 1) / 2) * 6; let i = 0, j = 0, d = `M${X(0) + o} ${Y(0) - o}`;
    for (const c of p) { if (c === 'R') i++; else j++; d += ` L${X(i) + o} ${Y(j) - o}`; }
    s += `<path d="${d}" fill="none" stroke="${col[k % 3]}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>`; });
  (nums || []).forEach((row, j) => (row || []).forEach((v, i) => { if (v == null) return; v = String(v); const hl = v[0] === '!'; if (hl) v = v.slice(1);
    s += `<circle cx="${X(i)}" cy="${Y(j)}" r="16" fill="${hl ? '#ffd43b' : '#fff'}" stroke="#1d1442" stroke-width="2.5"/><text x="${X(i)}" y="${Y(j) + 6}" font-size="17" font-weight="900" text-anchor="middle" fill="#1d1442">${v}</text>`; }));
  return s + `<text x="4" y="252" font-size="30">🏠</text><text x="300" y="32" font-size="30">🏫</text>`;
}
function corro(out, hl) {   // 10 children in a ring, 1 at the top, numbered clockwise; out = crossed out, hl = gold
  const o = new Set(out || []), w = new Set(hl || []);
  let s = `<circle cx="150" cy="140" r="100" fill="none" stroke="#dee2e6" stroke-width="4" stroke-dasharray="6 8"/><text x="150" y="154" font-size="40" text-anchor="middle" fill="#adb5bd">↻</text>`;
  for (let k = 1; k <= 10; k++) { const r = ((k - 1) * 36 - 90) * Math.PI / 180, x = +(150 + 100 * Math.cos(r)).toFixed(1), y = +(140 + 100 * Math.sin(r)).toFixed(1), gone = o.has(k);
    s += `<circle cx="${x}" cy="${y}" r="24" fill="${gone ? '#f1f3f5' : w.has(k) ? '#ffd43b' : '#a5d8ff'}" stroke="${gone ? '#adb5bd' : '#1d1442'}" stroke-width="3"/><text x="${x}" y="${y + 7}" font-size="20" font-weight="900" text-anchor="middle" fill="${gone ? '#adb5bd' : '#1d1442'}">${k}</text>`;
    if (gone) s += `<path d="M${x - 14} ${y - 14} L${x + 14} ${y + 14} M${x + 14} ${y - 14} L${x - 14} ${y + 14}" stroke="#e03131" stroke-width="4" stroke-linecap="round"/>`; }
  return s;
}
function tomos(st) {        // three volumes seen from above, spines towards you (bottom); 2 px per mm. st 1: page 1 of vol 1; 2: + last page of vol 3; 3: + the moth's path
  const col = ['#1864ab', '#c92a2a', '#2b8a3e'];
  let s = '';
  for (let k = 0; k < 3; k++) { const x = 20 + k * 100;
    s += `<rect x="${x + 10}" y="50" width="80" height="120" fill="#fff9db"/>`;
    for (let p = x + 16; p < x + 90; p += 6) s += `<line x1="${p}" x2="${p}" y1="52" y2="168" stroke="#e9dfb3" stroke-width="1.5"/>`;
    s += `<rect x="${x}" y="46" width="10" height="138" fill="${col[k]}"/><rect x="${x + 90}" y="46" width="10" height="138" fill="${col[k]}"/><rect x="${x}" y="170" width="100" height="14" fill="${col[k]}"/>`
      + `<text x="${x + 50}" y="181.5" font-size="11" font-weight="900" text-anchor="middle" fill="#fff">TOMO ${k + 1}</text>`; }
  if (st >= 1) s += `<line x1="109" x2="109" y1="50" y2="170" stroke="#f08c00" stroke-width="5"/><text x="109" y="38" font-size="13" font-weight="900" text-anchor="middle" fill="#d9480f">1.ª página ↓</text>`;
  if (st >= 2) s += `<line x1="231" x2="231" y1="50" y2="170" stroke="#f08c00" stroke-width="5"/><text x="231" y="38" font-size="13" font-weight="900" text-anchor="middle" fill="#d9480f">↓ última página</text>`;
  if (st >= 3) s += `<line x1="109" x2="231" y1="110" y2="110" stroke="#e03131" stroke-width="5" stroke-dasharray="9 6"/><text x="104" y="106" font-size="22" text-anchor="end">🐛</text>`;
  return s + `<text x="170" y="210" font-size="14" font-weight="700" text-anchor="middle" fill="#495057">👀 Tú, mirando los lomos</text>`;
}
function edificio(lit, at) { // 9-floor building; stair flights from floor 1 up to floor `lit` drawn red and numbered; Lola on floor `at`
  const y = f => 392 - (f - 1) * 40;
  let s = `<polygon points="70,${y(9) - 40} 145,${y(9) - 70} 220,${y(9) - 40}" fill="#e8590c"/><rect x="80" y="${y(9) - 40}" width="130" height="${y(1) - y(9) + 40}" fill="#fff4e6" stroke="#7a4b12" stroke-width="4"/><rect x="10" y="392" width="285" height="8" rx="3" fill="#51cf66"/>`;
  for (let f = 1; f <= 9; f++) s += `<line x1="80" x2="210" y1="${y(f)}" y2="${y(f)}" stroke="#7a4b12" stroke-width="2"/><rect x="96" y="${y(f) - 30}" width="22" height="18" fill="#a5d8ff"/><rect x="172" y="${y(f) - 30}" width="22" height="18" fill="#a5d8ff"/><text x="66" y="${y(f) - 12}" font-size="17" font-weight="800" text-anchor="end" fill="#495057">${f}</text>`;
  for (let f = 1; f < 9; f++) {
    const on = f < lit, x1 = f % 2 ? 228 : 272, x2 = f % 2 ? 272 : 228;
    s += `<line x1="${x1}" y1="${y(f)}" x2="${x2}" y2="${y(f + 1)}" stroke="${on ? '#e03131' : '#ced4da'}" stroke-width="${on ? 6 : 4}" stroke-linecap="round"/>`;
    if (on) s += `<circle cx="250" cy="${y(f) - 20}" r="11" fill="#fff" stroke="#e03131" stroke-width="2.5"/><text x="250" y="${y(f) - 15}" font-size="13" font-weight="900" text-anchor="middle" fill="#e03131">${f}</text>`;
  }
  return s + (at ? em('👧', 145, y(at) - 17, 30, 'pop') : '');
}
function ronda(n, a, b, half) { // n children in a ring, numbered clockwise from the top; a, b gold and joined; half: colour the children between a and b
  const R0 = 115, r = n > 10 ? 14 : 22, fs = n > 10 ? 12 : 20;
  const P = k => { const t = ((k - 1) * 360 / n - 90) * Math.PI / 180; return [+(150 + R0 * Math.cos(t)).toFixed(1), +(150 + R0 * Math.sin(t)).toFixed(1)]; };
  let s = `<circle cx="150" cy="150" r="${R0}" fill="none" stroke="#dee2e6" stroke-width="4" stroke-dasharray="6 8"/>`;
  if (a && b) s += `<line x1="${P(a)[0]}" y1="${P(a)[1]}" x2="${P(b)[0]}" y2="${P(b)[1]}" stroke="#e03131" stroke-width="4" stroke-dasharray="8 6"/>`;
  for (let k = 1; k <= n; k++) {
    const [x, y] = P(k), gold = k === a || k === b, side = half && k > a && k < b;
    s += `<circle cx="${x}" cy="${y}" r="${r}" fill="${gold ? '#ffd43b' : side ? '#a5d8ff' : '#f1f3f5'}" stroke="#1d1442" stroke-width="2.5"/><text x="${x}" y="${y + fs * .36}" font-size="${fs}" font-weight="900" text-anchor="middle" fill="#1d1442">${k}</text>`;
  }
  return s;
}
function meses(per, extra) { // the 12 months as boxes with `per` people each; box `extra` (0-11) gets one more, in red
  const M = ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'];
  let s = '';
  M.forEach((m, k) => {
    const x = 10 + (k % 4) * 97, y = 10 + Math.floor(k / 4) * 92, more = extra === k;
    s += `<rect x="${x}" y="${y}" width="88" height="82" rx="10" fill="${more ? '#ffe3e3' : '#f8f9fa'}" stroke="${more ? '#e03131' : '#adb5bd'}" stroke-width="3"/><text x="${x + 44}" y="${y + 22}" font-size="16" font-weight="800" text-anchor="middle" fill="#495057">${m}</text>`;
    for (let i = 0; i < per + (more ? 1 : 0); i++) s += em(i < per ? '🙂' : '😮', x + 22 + i * 22, y + 55, 22, i >= per ? 'pop' : '');
  });
  return s;
}
function piramide(rows) {   // number pyramid; rows from the bottom ([4], [3], [2], [1]); '' empty, '?' hidden, '!x' gold
  let s = '';
  rows.forEach((row, r) => row.forEach((v, k) => {
    const x = 200 - (4 - r) * 45 + k * 90, y = 200 - r * 55; v = String(v);
    const g = v[0] === '!' && v.length > 1, t = g ? v.slice(1) : v, q = t === '?';
    s += `<rect x="${x + 2}" y="${y}" width="86" height="50" rx="6" fill="${g ? '#ffd43b' : q ? '#e5dbff' : '#ffc9a8'}" stroke="#a0522d" stroke-width="3"/><text x="${x + 45}" y="${y + 34}" font-size="26" font-weight="900" text-anchor="middle" fill="${q ? '#7048e8' : '#1d1442'}">${t}</text>`;
  }));
  return s;
}
function cuadrado(k) {      // 1+2+…+k (blue) and 1+2+…+(k−1) (orange) fitting together into a k × k square of dots
  const c = 260 / k;
  let s = '';
  for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) s += `<circle class="pop" cx="${(20 + c * (j + .5)).toFixed(1)}" cy="${(20 + c * (i + .5)).toFixed(1)}" r="${(c * .38).toFixed(1)}" fill="${j <= i ? '#4dabf7' : '#ffa94d'}" style="animation-delay:${(i * k + j) * 25}ms"/>`;
  return s;
}
const chkP = v => ({ v, m: `Comprueba: pon el ${v} en el ladrillo **?** y calcula la pirámide hasta arriba. ¿Sale 36?` });
const chkC = v => ({ v, m: `Comprueba con la casa ${v}: ¿cuánto suman las casas de **antes**? ¿Podrían sumar lo mismo las de **después**, con menos de 50 casas en la calle?` });
const selT = v => { for (let b = 0; 5 * b <= v; b++) if ((v - 5 * b) % 3 === 0) return { v, m: `Comprueba: ${v} = ${[...Array((v - 5 * b) / 3).fill(3), ...Array(b).fill(5)].join(' + ')}. ¡Ese **sí** se puede pagar justo!` }; };
const dadT = v => ({ v, m: `La suma ${v} sale de ${6 - Math.abs(v - 7)} ${6 - Math.abs(v - 7) === 1 ? 'manera' : 'maneras'}. ¿Hay alguna suma que salga de **más**?` });
const puT = v => ({ v, m: [19, 20, 21, 23, 24, 25].includes(v) ? '¡Eso funciona! Pero se puede **más rápido**. Prueba otras parejas y apunta cada viaje.' : 'Comprueba viaje a viaje: ¿quién vuelve con la linterna cada vez? Escribe todos los viajes y súmalos.' });
const dTab = hl => [['+', 1, 2, 3, 4, 5, 6], ...R(1, 6).map(b => [b, ...R(1, 6).map(a => (hl.includes(a + b) ? '!' : '') + (a + b))])];
function jardin(hl) {        // square garden, 5 trees per side (16 in all); hl: corner trees on gold discs
  const P = [40, 95, 150, 205, 260];
  let s = `<rect x="40" y="40" width="220" height="220" fill="#d3f9d8" stroke="#2b8a3e" stroke-width="3" stroke-dasharray="8 6"/>`;
  P.forEach(x => P.forEach(y => {
    if (!(x === 40 || x === 260 || y === 40 || y === 260)) return;
    const c = (x === 40 || x === 260) && (y === 40 || y === 260);
    if (hl && c) s += `<circle cx="${x}" cy="${y}" r="25" fill="#ffd43b" stroke="#e03131" stroke-width="3"/>`;
    s += em('🌳', x, y, 34);
  }));
  return s;
}
function tunel(x) {          // 400 m tunnel; 200 m train whose front is at metre x (0 = tunnel mouth); last wagon red, engine yellow
  const P = m => 40 + (m + 200) * .65;
  let s = `<rect x="0" y="150" width="600" height="6" fill="#868e96"/><path d="M140,150 L170,80 Q300,10 430,80 L460,150 Z" fill="#c08552"/><rect x="170" y="92" width="260" height="58" fill="#343a40"/><text x="300" y="62" font-size="20" font-weight="900" text-anchor="middle" fill="#fff">túnel 400 m</text>`;
  for (let k = 0; k < 4; k++) {
    const a = P(x - 200 + k * 50) + 2, w = 50 * .65 - 4;
    s += `<rect x="${a}" y="104" width="${w}" height="38" rx="6" fill="${k === 3 ? '#fab005' : k === 0 ? '#e03131' : '#4dabf7'}" stroke="#1d1442" stroke-width="2"/><circle cx="${a + 8}" cy="146" r="5" fill="#1d1442"/><circle cx="${a + w - 8}" cy="146" r="5" fill="#1d1442"/>`;
  }
  return s + `<text x="${(P(x - 200) + P(x)) / 2}" y="182" font-size="17" font-weight="800" text-anchor="middle" fill="#495057">tren 200 m</text>`;
}
function cuerda(st) {        // 0 straight rope · 1 folded in half + cut line · 2 folded and cut (3 colours) · 3 unfolded: 3 pieces
  const L = (x1, y1, x2, y2, c) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="10" stroke-linecap="round"/>`;
  const cut = `<line x1="210" y1="40" x2="210" y2="165" stroke="#e03131" stroke-width="3" stroke-dasharray="8 6"/>` + em('✂️', 210, 26, 30);
  if (st === 0) return L(30, 100, 370, 100, '#a0522d');
  if (st === 1) return `<path d="M330,70 H90 A30,30 0 0 0 90,130 H330" fill="none" stroke="#a0522d" stroke-width="10" stroke-linecap="round"/>` + cut;
  if (st === 2) return `<path d="M200,70 H90 A30,30 0 0 0 90,130 H200" fill="none" stroke="#40c057" stroke-width="10" stroke-linecap="round"/>` + L(222, 70, 330, 70, '#fd7e14') + L(222, 130, 330, 130, '#4dabf7') + cut;
  const T = (x, t) => `<text x="${x}" y="70" font-size="22" font-weight="900" text-anchor="middle" fill="#1d1442">${t}</text>`;
  return L(30, 100, 105, 100, '#fd7e14') + L(130, 100, 270, 100, '#40c057') + L(295, 100, 370, 100, '#4dabf7') + T(67, 1) + T(200, 2) + T(332, 3);
}
function tableta(r, c, sep, done) { // r × c chocolate; sep: rows pulled apart; done: how many rows are split into single squares
  let s = '';
  for (let i = 0; i < r; i++) for (let j = 0; j < c; j++) {
    const x = 20 + j * 52 + (i < done ? j * 10 : 0), y = 20 + i * 52 + (sep ? i * 12 : 0);
    s += `<rect x="${x}" y="${y}" width="50" height="50" rx="5" fill="#8b5a2b" stroke="#5c3a1a" stroke-width="3"/><rect x="${x + 8}" y="${y + 8}" width="34" height="34" rx="4" fill="#a0693a"/>`;
  }
  return s;
}
function ruedas(spin) {      // 12-tooth gear meshed with a 36-tooth gear; one red tooth each; spin: both turn (big at 1/3 speed)
  const gear = (cx, cy, r, n, fill, to, lab) => {
    let g = '';
    for (let k = 0; k < n; k++) g += `<rect x="${cx - 5}" y="${cy - r - 11}" width="10" height="15" rx="2" fill="${k ? '#868e96' : '#e03131'}" transform="rotate(${(k * 360 / n).toFixed(2)} ${cx} ${cy})"/>`;
    g += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="#495057" stroke-width="3"/><circle cx="${cx}" cy="${cy - r + 12}" r="6" fill="#e03131"/>`;
    const anim = spin ? `<animateTransform attributeName="transform" type="rotate" from="0 ${cx} ${cy}" to="${to} ${cx} ${cy}" dur="4s" repeatCount="indefinite"/>` : '';
    return `<g>${g}${anim}</g><text x="${cx}" y="${cy + 9}" font-size="${r > 60 ? 26 : 20}" font-weight="900" text-anchor="middle" fill="#1d1442">${lab}</text>`;
  };
  return gear(80, 150, 45, 12, '#ffe8cc', 360, '12') + gear(268, 150, 135, 36, '#d0ebff', -120, '36 dientes');
}
function barras(m) {         // bar model: Bea 1 bar, Ana 2 bars; m 1: Ana's extra bar halved, half goes to Bea (6); m 2: bars = 12
  const B = (x, y, w, f, t, dash) => `<rect x="${x}" y="${y}" width="${w}" height="50" rx="6" fill="${f}" stroke="#1d1442" stroke-width="2.5"${dash ? ' stroke-dasharray="7 5"' : ''}/>` + (t ? `<text x="${x + w / 2}" y="${y + 33}" font-size="22" font-weight="900" text-anchor="middle" fill="#1d1442">${t}</text>` : '');
  let s = `<text x="70" y="63" font-size="20" font-weight="800" text-anchor="end" fill="#1d1442">Bea</text><text x="70" y="143" font-size="20" font-weight="800" text-anchor="end" fill="#1d1442">Ana</text>`;
  s += B(80, 30, 130, '#a5d8ff', m >= 2 ? '12' : '') + B(80, 110, 130, '#ffc9c9', m >= 2 ? '12' : '');
  return s + (m === 0 ? B(210, 110, 130, '#ffc9c9', '') : B(210, 110, 65, '#ffc9c9', '6') + B(275, 110, 65, '#ffd43b', '6') + B(210, 30, 65, '#fff3bf', '+6', true));
}
function reloj(h, m) {       // analogue clock at h:m (m may have decimals); hour hand dark, minute hand red
  const hand = (deg, L, w, c) => { const a = deg * Math.PI / 180; return `<line x1="150" y1="150" x2="${(150 + L * Math.sin(a)).toFixed(1)}" y2="${(150 - L * Math.cos(a)).toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`; };
  let s = `<circle cx="150" cy="150" r="135" fill="#fff" stroke="#1d1442" stroke-width="6"/>`;
  for (let k = 1; k <= 12; k++) { const a = k * 30 * Math.PI / 180; s += `<text x="${(150 + 108 * Math.sin(a)).toFixed(1)}" y="${(158 - 108 * Math.cos(a)).toFixed(1)}" font-size="24" font-weight="900" text-anchor="middle" fill="#495057">${k}</text>`; }
  return s + hand(((h % 12) + m / 60) * 30, 68, 11, '#1d1442') + hand(m * 6, 108, 6, '#e03131') + `<circle cx="150" cy="150" r="9" fill="#1d1442"/>`;
}
function jarras(b, sm) {     // 5-litre and 3-litre jugs holding b and sm litres
  const J = (x, w, cap, v, lab) => `<rect x="${x}" y="${230 - v * 36}" width="${w}" height="${v * 36}" fill="#74c0fc"/><path d="M${x},${230 - cap * 36 - 8} V230 H${x + w} V${230 - cap * 36 - 8}" fill="none" stroke="#1d1442" stroke-width="5" stroke-linejoin="round"/><text x="${x + w / 2}" y="${230 - cap * 36 - 18}" font-size="24" font-weight="900" text-anchor="middle" fill="#1971c2">${v} L</text><text x="${x + w / 2}" y="255" font-size="16" font-weight="800" text-anchor="middle" fill="#495057">${lab}</text>`;
  return J(50, 110, 5, b, 'jarra de 5 L') + J(210, 90, 3, sm, 'jarra de 3 L');
}
function piedras(row) {      // stones in a row: 'G' green frog, 'B' brown frog, '_' empty  (width 70 + 58 per extra stone)
  let s = '';
  [...row].forEach((ch, i) => {
    const x = 35 + i * 58;
    s += `<ellipse cx="${x}" cy="78" rx="26" ry="13" fill="#adb5bd" stroke="#495057" stroke-width="2"/>`;
    if (ch !== '_') s += `<circle cx="${x}" cy="48" r="23" fill="${ch === 'G' ? '#8ce99a' : '#d9a066'}" stroke="#1d1442" stroke-width="2.5"/>` + em('🐸', x, 48, 32);
  });
  return s;
}
const jaT = v => ({ v, m: v > 7 ? '¡Eso funciona! Pero se puede con **menos** movimientos. ¿Sobra algún movimiento? ¿Y si empiezas por la **otra** jarra?' : 'Comprueba movimiento a movimiento en una tabla: ¿cuántos litros hay en cada jarra después de cada uno?' });
const raT = v => ({ v, m: 'Prueba primero con **pocas** ranas: 1 verde y 1 marrón, luego 2 y 2. Cuenta los movimientos y busca cómo crecen.' });

// --- batch 7 helpers (28 Nov 2026) ---
function filacole(st) {     // 12 children, front (left) to back (right); Ana = 5th (gold). st 1: front count 1-5 · 2: + back count 1-8 · 3: brackets 4 | Ana | 7
  const X = i => 30 + i * 49;
  let s = `<text x="8" y="22" font-size="15" font-weight="800" fill="#495057">⬅ delante</text><text x="592" y="22" font-size="15" font-weight="800" text-anchor="end" fill="#495057">detrás ➡</text>`;
  for (let i = 0; i < 12; i++) {
    const ana = i === 4;
    s += `<circle cx="${X(i)}" cy="85" r="21" fill="${ana ? '#ffd43b' : '#e9ecef'}" stroke="${ana && st === 2 ? '#e03131' : '#868e96'}" stroke-width="${ana && st === 2 ? 4 : 2}"/>` + em(ana ? '👧' : '🧒', X(i), 85, 30);
    if (st >= 1 && st < 3 && i <= 4) s += `<text x="${X(i)}" y="55" font-size="19" font-weight="900" text-anchor="middle" fill="#1971c2">${i + 1}</text>`;
    if (st === 2 && i >= 4) s += `<text x="${X(i)}" y="133" font-size="19" font-weight="900" text-anchor="middle" fill="#e8590c">${12 - i}</text>`;
  }
  if (st < 2) s += `<text x="${X(4)}" y="133" font-size="17" font-weight="900" text-anchor="middle" fill="#1d1442">Ana</text>`;
  if (st === 3) {
    const br = (a, b, t, c) => `<path d="M${X(a) - 18},120 v10 H${X(b) + 18} v-10" fill="none" stroke="${c}" stroke-width="3"/><text x="${(X(a) + X(b)) / 2}" y="155" font-size="18" font-weight="900" text-anchor="middle" fill="${c}">${t}</text>`;
    s += br(0, 3, '4 delante', '#1971c2') + `<text x="${X(4)}" y="133" font-size="17" font-weight="900" text-anchor="middle" fill="#1d1442">Ana</text>` + br(5, 11, '7 detrás', '#e8590c');
  }
  return s;
}
function recta(st) {         // number line 40-60. st 1: 45-54 green (round to 50) · 2: + 44 and 55 red with where they go · 3: + brace "10 números"
  const X = n => 20 + (n - 40) * 28;
  let s = `<line x1="10" y1="90" x2="590" y2="90" stroke="#495057" stroke-width="3"/>`;
  for (let n = 40; n <= 60; n++) {
    const g = st >= 1 && n >= 45 && n <= 54, r = st >= 2 && (n === 44 || n === 55), big = n % 10 === 0;
    if (g || r) s += `<circle cx="${X(n)}" cy="90" r="12" fill="${g ? '#8ce99a' : '#ffc9c9'}" stroke="${g ? '#2b8a3e' : '#e03131'}" stroke-width="2.5"/>`;
    s += `<line x1="${X(n)}" y1="${big ? 76 : 83}" x2="${X(n)}" y2="${big ? 104 : 97}" stroke="#495057" stroke-width="${big ? 4 : 2}"/>`;
    s += `<text x="${X(n)}" y="${big ? 132 : 125}" font-size="${big ? 20 : 14}" font-weight="${big ? 900 : 700}" text-anchor="middle" fill="${big ? '#1d1442' : '#495057'}">${n}</text>`;
  }
  if (st >= 2) s += `<text x="${X(44)}" y="66" font-size="15" font-weight="800" text-anchor="middle" fill="#e03131">→ 40</text><text x="${X(55)}" y="66" font-size="15" font-weight="800" text-anchor="middle" fill="#e03131">→ 60</text>`;
  if (st >= 3) s += `<path d="M${X(45) - 10},50 v-10 H${X(54) + 10} v10" fill="none" stroke="#2b8a3e" stroke-width="3"/><text x="${X(49.5)}" y="28" font-size="19" font-weight="900" text-anchor="middle" fill="#2b8a3e">10 números</text>`;
  return s;
}
function movil(st) {         // hanging mobile ■ ● ● ■ ; st 1: the two ■● pairs boxed · 2: each box labelled 320 g
  const sq = x => `<rect x="${x - 24}" y="150" width="48" height="48" rx="4" fill="#4dabf7" stroke="#1d1442" stroke-width="3"/>`;
  const ci = x => `<circle cx="${x}" cy="174" r="25" fill="#ff8787" stroke="#1d1442" stroke-width="3"/>`;
  const th = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#495057" stroke-width="2.5"/>`;
  let s = th(300, 0, 300, 40) + `<rect x="140" y="38" width="320" height="8" rx="4" fill="#868e96"/>` + th(150, 46, 150, 92) + th(450, 46, 450, 92);
  s += `<rect x="80" y="90" width="140" height="7" rx="3" fill="#868e96"/><rect x="380" y="90" width="140" height="7" rx="3" fill="#868e96"/>`;
  s += th(90, 97, 90, 150) + th(210, 97, 210, 149) + th(390, 97, 390, 149) + th(510, 97, 510, 150);
  s += sq(90) + ci(210) + ci(390) + sq(510);
  if (st >= 1) s += `<rect x="55" y="80" width="190" height="135" rx="16" fill="none" stroke="#f08c00" stroke-width="4" stroke-dasharray="10 7"/><rect x="355" y="80" width="190" height="135" rx="16" fill="none" stroke="#f08c00" stroke-width="4" stroke-dasharray="10 7"/>`;
  if (st >= 2) s += `<text x="150" y="250" font-size="27" font-weight="900" text-anchor="middle" fill="#e8590c">320 g</text><text x="450" y="250" font-size="27" font-weight="900" text-anchor="middle" fill="#e8590c">320 g</text>`;
  return s;
}
function areas(st) {         // 37 × 25 (blue) and 63 × 25 (orange) as rectangles; st 1: pushed together into 100 × 25
  const k = 4.6, gap = st ? 0 : 24, y = 50, h = 100, x0 = 50, w1 = 37 * k, w2 = 63 * k;
  let s = `<text x="${x0 - 10}" y="${y + h / 2 + 8}" font-size="22" font-weight="900" text-anchor="end" fill="#1d1442">25</text>`;
  s += `<rect x="${x0}" y="${y}" width="${w1}" height="${h}" fill="#a5d8ff" stroke="#1d1442" stroke-width="3"/><text x="${x0 + w1 / 2}" y="${y + h / 2 + 8}" font-size="20" font-weight="900" text-anchor="middle" fill="#1d1442">37 × 25</text>`;
  s += `<rect x="${x0 + w1 + gap}" y="${y}" width="${w2}" height="${h}" fill="#ffd8a8" stroke="#1d1442" stroke-width="3"/><text x="${x0 + w1 + gap + w2 / 2}" y="${y + h / 2 + 8}" font-size="20" font-weight="900" text-anchor="middle" fill="#1d1442">63 × 25</text>`;
  if (!st) s += `<text x="${x0 + w1 / 2}" y="${y - 14}" font-size="18" font-weight="800" text-anchor="middle" fill="#1971c2">37</text><text x="${x0 + w1 + gap + w2 / 2}" y="${y - 14}" font-size="18" font-weight="800" text-anchor="middle" fill="#e8590c">63</text>`;
  else s += `<path d="M${x0},${y - 10} v-10 H${x0 + w1 + w2} v10" fill="none" stroke="#2b8a3e" stroke-width="3"/><text x="${x0 + (w1 + w2) / 2}" y="${y - 28}" font-size="20" font-weight="900" text-anchor="middle" fill="#2b8a3e">37 + 63 = 100</text>`;
  return s;
}
function arbol(n) {          // the secret spreading: Nora on top, then n levels of 3, 9, 27 people
  const L = [[300], [100, 300, 500]];
  L.push(R(0, 8).map(i => 40 + i * 65)); L.push(R(0, 26).map(i => 14 + i * 21.7));
  const Y = [28, 95, 165, 228], rr = [20, 17, 13, 7];
  let s = '';
  for (let l = 1; l <= n; l++) L[l].forEach((x, i) => { s += `<line x1="${L[l - 1][Math.floor(i / 3)]}" y1="${Y[l - 1]}" x2="${x}" y2="${Y[l]}" stroke="#adb5bd" stroke-width="2"/>`; });
  for (let l = 0; l <= n; l++) L[l].forEach(x => { s += `<circle cx="${x}" cy="${Y[l]}" r="${rr[l]}" fill="${['#ffd43b', '#a5d8ff', '#b2f2bb', '#ffc9c9'][l]}" stroke="#1d1442" stroke-width="2"/>`; });
  s += em('👧', 300, 28, 26);
  return s;
}
function platos(per, extra, miss) { // 3 plates with `per` cookies each; `extra` loose cookies on the right; miss: last cookie of the last plate is missing (dashed)
  let s = '';
  for (let p = 0; p < 3; p++) {
    const cx = (extra ? 80 : 145) + p * 155;
    s += `<ellipse cx="${cx}" cy="110" rx="70" ry="22" fill="#f1f3f5" stroke="#868e96" stroke-width="3"/>`;
    for (let c = 0; c < per; c++) {
      const x = cx - (per - 1) * 15 + c * 30;
      if (miss && p === 2 && c === per - 1) s += `<circle cx="${x}" cy="92" r="14" fill="none" stroke="#e03131" stroke-width="3" stroke-dasharray="5 4"/><text x="${x}" y="68" font-size="18" font-weight="900" text-anchor="middle" fill="#e03131">?</text>`;
      else s += em('🍪', x, 92, 30);
    }
    s += em('🧒', cx, 150, 30);
  }
  if (extra) { s += `<text x="555" y="58" font-size="15" font-weight="800" text-anchor="middle" fill="#2b8a3e">sobran</text>`; for (let e = 0; e < extra; e++) s += em('🍪', 540 + e * 30 - (extra - 1) * 0, 92, 30); }
  return s;
}
const huT = v => ({ v, m: `Comprueba: empieza con ${v} €, gasta **la mitad** y luego **4 €**. ¿Te quedan justo 6 €?` });
const gaT = v => ({ v, m: `Comprueba con ${v} galletas: al dar 3 a cada nieto, ¿sobran justo 2? Y al dar 4, ¿falta justo 1?` });
// --- batch 8 helpers (29 Nov 2026) ---
function estrella(top, l, r, bot) {   // the Mates p. 13 star: sum on top, the two numbers in the middle, product at the bottom (viewBox 0 0 600 270)
  const pts = R(0, 9).map(i => { const a = -Math.PI / 2 + i * Math.PI / 5, d = i % 2 ? 52 : 118; return `${(300 + d * Math.cos(a)).toFixed(1)},${(140 + d * Math.sin(a)).toFixed(1)}`; }).join(' ');
  const box = (x, y, v, c, lab) => `<circle cx="${x}" cy="${y}" r="31" fill="#fff" stroke="${c}" stroke-width="4"/><text x="${x}" y="${y + 9}" font-size="${String(v).length > 2 ? 22 : 27}" font-weight="900" text-anchor="middle" fill="#1d1442">${v}</text>` +
    (lab ? `<text x="${x + 42}" y="${y + 7}" font-size="17" font-weight="800" fill="${c}">${lab}</text>` : '');
  return `<polygon points="${pts}" fill="#ffe066" stroke="#f08c00" stroke-width="4"/>` +
    box(300, 36, top, '#2b8a3e', 'suma') + box(232, 150, l, '#1971c2') + box(368, 150, r, '#1971c2') + box(300, 236, bot, '#e8590c', 'producto');
}
const reT = v => { const c = Math.floor(v / 9), s = v % 9; return { v, m: `${v} : 9 da cociente **${c}** y resto **${s}**. ` + (c === s ? '¡Son iguales! Pero ¿hay alguno **mayor**?' : '¿Son iguales?') }; };
const tsT = s => { const m = s / 3; return { v: s, m: `Si suman ${s}, los números serían ${m - 1}, ${m} y ${m + 1}. ¿Su producto da 2730?` }; };
// --- batch 9 helpers (19 Dec 2026) ---
function triang(w) {   // batch 9 'triangulos': apex + base split in 4 by 3 lines from the apex; w = highlight one triangle of width w (1-4) at the left (viewBox 0 0 600 260)
  const A = [300, 22], B = [60, 180, 300, 420, 540], y = 238;
  const fill = w ? `<polygon points="${A[0]},${A[1]} ${B[0]},${y} ${B[w]},${y}" fill="#ffd43b" fill-opacity="0.75" stroke="#f08c00" stroke-width="6"/>` : '';
  return fill + `<polygon points="${A[0]},${A[1]} ${B[0]},${y} ${B[4]},${y}" fill="none" stroke="#1d1442" stroke-width="5" stroke-linejoin="round"/>` +
    [1, 2, 3].map(i => `<line x1="${A[0]}" y1="${A[1]}" x2="${B[i]}" y2="${y}" stroke="#1d1442" stroke-width="4"/>`).join('') +
    B.map((x, i) => `<circle cx="${x}" cy="${y}" r="6" fill="#1d1442"/>`).join('') +
    (w ? `<text x="${(B[0] + B[w]) / 2}" y="${y + 20}" font-size="17" font-weight="800" text-anchor="middle" fill="#e8590c">${w} trozo${w > 1 ? 's' : ''}</text>` : '');
}
function peri(stage) {   // batch 9 'perimetro': 3 equal squares in a row; 1 = number the 8 border sides, 2 = 6 cm on each, 3 = 6 x 6 grid hint (viewBox 0 0 600 250)
  const x0 = 120, y0 = 60, s = 120;
  let o = [0, 1, 2].map(i => `<rect x="${x0 + i * s}" y="${y0}" width="${s}" height="${s}" fill="#d3f9d8" stroke="#2b8a3e" stroke-width="4"/>`).join('') +
    `<rect x="${x0}" y="${y0}" width="${3 * s}" height="${s}" fill="none" stroke="#1d1442" stroke-width="7"/>`;
  const sides = [[0, -1], [1, -1], [2, -1], [3, 0], [2, 1], [1, 1], [0, 1], [-1, 0]].map(([i, v], k) => k === 3 ? [x0 + 3 * s + 34, y0 + s / 2 + 7] : k === 7 ? [x0 - 34, y0 + s / 2 + 7] : [x0 + i * s + s / 2, v < 0 ? y0 - 14 : y0 + s + 32]);
  if (stage === 1) o += sides.map(([x, y], k) => `<circle cx="${x}" cy="${y - 7}" r="17" fill="#e8590c"/><text x="${x}" y="${y}" font-size="19" font-weight="900" text-anchor="middle" fill="#fff">${k + 1}</text>`).join('');
  if (stage >= 2) o += sides.map(([x, y]) => `<text x="${x}" y="${y}" font-size="19" font-weight="900" text-anchor="middle" fill="#e8590c">6 cm</text>`).join('');
  if (stage === 3) o += [0, 1, 2].map(i => `<text x="${x0 + i * s + s / 2}" y="${y0 + s / 2 + 10}" font-size="26" font-weight="900" text-anchor="middle" fill="#2b8a3e">36</text>`).join('');
  return o;
}
// --- loop helpers: candado ---
// loop #1 (20 Dec 2026) · Nivel 1 · Mates T1 L4 "Comparo números" (ordenar cifras / el número más pequeño) + twist: tiene que ser PAR, y el 0 no puede ir delante
// --- loop helpers: escondida ---
// loop #2 (20 Dec 2026) · Nivel 2 · Mates T4 L1-L2 "División con divisor de dos cifras" (dividendo = divisor × cociente) + twist: solo sabes la suma de dividendo y divisor
// --- loop helpers: cuadcubo ---
// loop #3 (20 Dec 2026) · Nivel 3 · Mates T3 L7 "Potencias" (cuadrados y cubos: 6³, 8³, 10³, bases de 49, 64, 121…) + twist: a la vez cuadrado y cubo
// --- loop helpers: resto4 ---
// loop #4 (20 Dec 2026) · Nivel 4 · Mates T4 L2 "División con divisor de dos cifras (II)" (tabla D/d/c/r; D = d × c + r; el resto es menor que el divisor) + twist: contar todos los divisores posibles
// --- loop helpers: abaco3 ---
// loop #5 (20 Dec 2026) · Nivel 1 · Mates T1 L2 "Los números de hasta siete cifras (I)" (ábacos, valor de posición) + twist: contar todos los números con 3 cuentas, sin dejarse ninguno
// --- loop helpers: restocrece ---
// loop #6 (20 Dec 2026) · Nivel 2 · Mates T4 L3 "Propiedad fundamental de la división" (24:6 = 12:3 = 72:18; 441:7 → 882:14) + twist: el cociente no cambia… pero el resto sí
// --- loop helpers: signos ---
// loop #7 (20 Dec 2026) · Nivel 3 · Mates T4 L5 "Operaciones combinadas" (primero × y :, luego + y −: 53 + 12 : 2 = 59; 33 − 15 : 5 + 10 × 2 = 50) + twist: elegir los signos para el mayor resultado; multiplicar por 1 no sirve
// --- loop helpers: redondeos ---
// loop #8 (20 Dec 2026) · Nivel 4 · Mates T1 L5 "Aproximo números" (rectas numéricas, redondeo a D, C, UM…) + twist: tres redondeos a la vez y cada uno recorta; el 2500 sube a 3000
// (after review: 2350/2300/2000 -> 2500/2500/2000 so the UM clue matters too)
// --- loop helpers: excursion ---
// loop #9 (20 Dec 2026) · Nivel 1 · Mates T4 L1-L2 división con resto + T5 p31 (Asier: 1270 : 18 = 70 r10, «faltan 8») + twist: el resto también necesita autobús, y los profes también viajan
// --- loop helpers: menu ---
// loop #10 (20 Dec 2026) · Nivel 2 · Mates T5 p27-28 (lápices 9 × 9 × 9 = 729, parchís 4 × 4 × 4 = 64: contar combinaciones multiplicando) + twist: una pareja prohibida que hay que restar
// --- loop helpers: balanza ---
// loop #11 (20 Dec 2026) · Nivel 3 · Mates T2 L1 "La suma y la resta (I)" (móviles en equilibrio: figuras iguales pesan igual, total 640) + twist: cambios en cadena y un platillo que ya tiene algo
// --- loop helpers: triangulo ---
// loop #12 (20 Dec 2026) · Nivel 4 · Mates T2 L1-L3 (propiedades de la suma: agrupar y reordenar sumandos; crucigrama de sumas) + twist: las esquinas cuentan dos veces
function triMag(n, hl) {   // loop 'triangulo': numbers n = [a, b, c, x, y, z] (corners a top, b bottom-left, c bottom-right; x on a-b, y on b-c, z on c-a); hl = highlight corners (viewBox 0 0 600 300)
  const P = [[300, 40], [110, 260], [490, 260], [205, 150], [300, 260], [395, 150]];
  return `<polygon points="300,40 110,260 490,260" fill="none" stroke="#1d1442" stroke-width="5" stroke-linejoin="round"/>` +
    P.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="30" fill="${hl && i < 3 ? '#ffd43b' : '#fff'}" stroke="${i < 3 ? '#e8590c' : '#1d1442'}" stroke-width="5"/>` +
      `<text x="${x}" y="${y + 11}" font-size="30" font-weight="900" text-anchor="middle" fill="#1d1442">${n[i] ?? ''}</text>`).join('');
}
// --- loop helpers: baldosas ---
// loop #13 (20 Dec 2026) · Nivel 1 · Mates T3 L2 propiedades de la multiplicación + T5 p27 teteras (6 × 4 = 4 × 6, conmutativa) + twist: un rectángulo girado es el mismo; no olvidar 1 × 24
// --- loop helpers: treses ---
// loop #14 (20 Dec 2026) · Nivel 2 · Mates T1 L3 "Los números de hasta siete cifras (II)" (valor de la cifra 6 / 3, mensaje oculto) + twist: comparar los valores de dos cifras iguales (cuántas veces)
// --- loop helpers: equivocado ---
// loop #15 (20 Dec 2026) · Nivel 3 · Mates T4 L1 prueba de la división (multiplicar y dividir se deshacen) + T2 suma/resta inversas + twist: deshacer un error marcha atrás y luego hacer la cuenta buena
// --- loop helpers: producto12 ---
// loop #16 (20 Dec 2026) · Nivel 4 · Mates T3 L2 propiedades de la multiplicación (conmutativa y asociativa: 2 × 6 = 6 × 2; 12 = 2 × 2 × 3) + twist: contar ordenaciones, con cuidado con las cifras repetidas
// --- loop helpers: resta ---
// loop #17 (20 Dec 2026) · Nivel 1 · Mates T2 L3 ej. 3 (854226 − 485148: sumar 743 a los dos términos y comparar → la diferencia no cambia) + twist: uno sube y el otro baja
// --- loop helpers: estrella2 ---
// loop #18 (20 Dec 2026) · Nivel 2 · Mates T3 L1 "estrellas" (la estrella del cuaderno: arriba la suma, abajo el producto de los dos del medio; puzzles [11 arriba, 24 abajo], [18, 81]) + twist: números grandes → listar las parejas del producto, no adivinar
// --- loop helpers: cercano ---
// loop #19 (20 Dec 2026) · Nivel 3 · Mates T1 L4 "Comparo números" + T1 L5 "Aproximo" (números de hasta siete cifras) + twist: el más cercano puede estar por encima; comparar las dos distancias
// --- loop helpers: calculadora ---
// loop #20 (20 Dec 2026) · Nivel 4 · Mates T2 L5 "Uso de la calculadora" + twist: calculadora rota con solo dos teclas; el camino más corto se encuentra marcha atrás desde 100 (par → mitad, impar → restar 1)
// --- loop helpers: quiensoy ---
// loop #21 (20 Dec 2026) · Nivel 1 · Mates T1 L3 "Los números de hasta siete cifras (II)" (valor de cada cifra: C, D, U) + twist: tres pistas a la vez; probar con la cifra que más limita (las unidades)
// --- loop helpers: cociente ---
// loop #22 (20 Dec 2026) · Nivel 2 · Mates T4 L3 propiedad fundamental de la división + T5 p28 (balones 36 : 12 = 18 : 6, dorsales 180 : 6 = 90 : 3) + twist: el dividendo se duplica Y el divisor se reduce a la mitad → el cociente se multiplica por 4
// --- loop helpers: estimacion ---
// loop #23 (20 Dec 2026) · Nivel 3 · Mates T1 L5 "Aproximo" (redondear a las centenas) + T5 p25 (fresas 1.079.710 kg ≈ 1.100.000) + twist: ¿hasta dónde puede llegar la suma real si solo conoces los redondeos? (449 sí, 450 no)
// --- loop helpers: alreves ---
// loop #24 (20 Dec 2026) · Nivel 4 · Mates T2 L3 restas (y prueba) + T1 L3 valor de posición (D y U) + twist: AB − BA = 9 × (A − B), así que solo importa la diferencia entre las cifras
// --- loop helpers: hueveras ---
// loop #25 (20 Dec 2026) · Nivel 1 · Mates T4 división con resto + T5 p31 (Asier 1.270 : 18 = 70 r 10 → faltan 8) + twist: lo que falta no es el resto, es divisor − resto
// --- loop helpers: manchas ---
// loop #26 (20 Dec 2026) · Nivel 2 · Mates T3 L4 multiplicación por una cifra (llevadas) + T3 L2 "factor que falta" + twist: dos cifras tapadas; acotar entre qué números cae el producto
// --- loop helpers: examen ---
// loop #27 (20 Dec 2026) · Nivel 3 · Mates T5 p30 (Pau 13 + 12 = 25, Marc 17 + 17 = 34: comparar puntuaciones) + T3 L6 operaciones combinadas + twist: cambiar un fallo por un acierto suma 7, no 5
// --- loop helpers: cifras2 ---
// loop #28 (20 Dec 2026) · Nivel 4 · Mates T3 L7 Potencias (2⁵, 10³, bases y exponentes) + T3 L3 multiplicar por 1000 + twist: 2¹⁰ = 1024 ≈ 1000, así que 2³⁰ ≈ 1000 × 1000 × 1000 (un poco más)
// --- loop helpers: millon ---
// loop #29 (20 Dec 2026) · Nivel 1 · Mates T1 L1 números de hasta siete cifras (el millón) + T3 L3 multiplicación por decenas, centenas y millares + twist: dos pasos; contar los ceros sin perderse
// --- loop helpers: serie ---
// loop #30 (20 Dec 2026) · Nivel 2 · Mates T4 división exacta (96 : 4) + T2 suma (contar de 4 en 4) + twist: el «más uno» de la valla (contar saltos ≠ contar números)
// --- loop helpers: merienda ---
// loop #31 (20 Dec 2026) · Nivel 3 · Mates T5 Problemas (dos datos, una pregunta) + T4 L5 operaciones combinadas + twist: no hace falta saber cada precio; sumar las dos compras da 5 de cada
// --- loop helpers: persistencia ---
// loop #32 (20 Dec 2026) · Nivel 4 · Mates T3 multiplicación (tablas, cálculo mental) + twist: la «persistencia» de un número; buscar con orden en vez de probar los 90
// --- loop helpers: ochos ---
// loop #33 (20 Dec 2026) · Nivel 1 · Mates T2 L1-3 La suma (sumas en columna, llevar) + twist: juntar ochos para formar 888 y 88; la cifra de las unidades manda
// --- loop helpers: lunes ---
// loop #34 (20 Dec 2026) · Nivel 2 · Mates T4 L1 división con divisor de dos cifras / resto (365 : 7 = 52 r 1) + twist: el resto también cuenta; 52 semanas + 1 día que vuelve a ser lunes
// --- loop helpers: ahorro ---
// loop #35 (20 Dec 2026) · Nivel 3 · Mates T5 Problemas (varios pasos) + T4 división exacta + twist: la diferencia se acorta 4 + 6 = 10 € cada semana (una sube y la otra baja)
// --- loop helpers: sieteunos ---
// loop #36 (20 Dec 2026) · Nivel 4 · Mates T4 L1-2 división larga (bajar cifras, restos) + T3 multiplicación + twist: dividir 111…1 entre 7 bajando unos hasta que el resto sea 0
// --- loop helpers: segundos ---
// loop #37 (20 Dec 2026) · Nivel 1 · Mates T1 el millón + T3 L1-3 multiplicación (60 × 60 × 24) + twist: un millón «suena» a muchísimo, pero en segundos son menos de 12 días
// --- loop helpers: sesentaycuatro ---
// loop #38 (20 Dec 2026) · Nivel 2 · Mates T3 L7 Potencias (base, exponente, 2⁵ = 2 × 2 × 2 × 2 × 2) + twist: un mismo número con muchas caras; agrupar los factores (2⁶ = (2 × 2)³ = (2 × 2 × 2)²)
// --- loop helpers: peldanos ---
// loop #39 (20 Dec 2026) · Nivel 3 · Mates T2 L1-3 la suma (sumas largas, propiedad asociativa: emparejar) + twist: suma 1 + 2 + … + n al revés; parar justo antes de pasarse
// --- loop helpers: sumaproducto ---
// loop #40 (20 Dec 2026) · Nivel 4 · Mates T1 valor posicional (ab = 10 × a + b) + T3 propiedad distributiva + twist: 10a + b = a + b + a × b se simplifica a 9 × a = a × b → la segunda cifra tiene que ser 9
// --- batch 10 helpers (23 Dec 2026) ---
function mordisco(m) {   // batch 10: 10 x 6 rectangle with a 2 x 2 bite in the top right corner (45 px = 1 cm); m = 1 shows the two moved sides
  const x = 75, y = 25, u = 45, X = x + 10 * u, Y = y + 6 * u, c = X - 2 * u, d = y + 2 * u, T = (a, b, s, f) => `<text x="${a}" y="${b}" font-size="26" font-weight="900" text-anchor="middle" fill="${f || '#1d1442'}">${s}</text>`;
  return `<path d="M${x} ${y}H${c}V${d}H${X}V${Y}H${x}Z" fill="#b2f2bb" stroke="#1d1442" stroke-width="5" stroke-linejoin="round"/>` +
    `<path d="M${c} ${y}H${X}V${d}" fill="none" stroke="${m ? '#e8590c' : '#adb5bd'}" stroke-width="${m ? 7 : 4}" stroke-dasharray="10 8"/>` +
    (m ? `<path d="M${c} ${y}V${d}H${X}" fill="none" stroke="#e8590c" stroke-width="7"/>` : '') +
    T((x + X) / 2, Y + 32, '10 cm') + T(x - 38, (y + Y) / 2 + 9, '6 cm') + T(c + u, d + 32, '2 cm') + T(c - 38, y + u + 9, '2 cm');
}
function piscina(m) {   // batch 10: 8 x 5 pool with a 2 m path (26 px = 1 m); m = 1 shows the corners
  const u = 26, x = 144, y = 12, W = 12 * u, H = 9 * u, R = (a, b, w, h, f) => `<rect x="${a}" y="${b}" width="${w}" height="${h}" fill="${f}" stroke="#1d1442" stroke-width="3"/>`;
  let g = ''; for (let i = 1; i < 12; i++) g += `<path d="M${x + i * u} ${y}V${y + H}" stroke="#d9a066" stroke-width="1.5"/>`; for (let j = 1; j < 9; j++) g += `<path d="M${x} ${y + j * u}H${x + W}" stroke="#d9a066" stroke-width="1.5"/>`;
  const k = m ? [[0, 0], [10, 0], [0, 7], [10, 7]].map(([a, b]) => R(x + a * u, y + b * u, 2 * u, 2 * u, '#ff922b')).join('') : '';
  return R(x, y, W, H, '#ffe8cc') + g + k + R(x + 2 * u, y + 2 * u, 8 * u, 5 * u, '#74c0fc') +
    `<text x="${x + 6 * u}" y="${y + 4.5 * u + 9}" font-size="26" font-weight="900" text-anchor="middle" fill="#1d1442">8 m × 5 m</text>` +
    `<text x="${x + W + 12}" y="${y + u + 9}" font-size="24" font-weight="900" fill="#1d1442">2 m</text><path d="M${x + W + 6} ${y}V${y + 2 * u}" stroke="#e8590c" stroke-width="5"/>`;
}
window.OL_BANK = [
// ===================== NIVEL 1 · Pensador principiante =====================
{ id: 'calcetines', level: 1, emoji: '🧦', title: 'Calcetines a oscuras', cat: 'Pensar en el peor caso',
  q: 'En tu cajón hay **10 calcetines rojos** y **10 calcetines azules**, todos mezclados. Se ha ido la luz y no ves nada. 🌑\n\n¿Cuántos calcetines tienes que sacar, **como mínimo**, para estar **completamente seguro** de tener dos del mismo color?',
  ask: '¿Cuántos calcetines?', ph: 'Un número', ans: { num: 3 },
  traps: [{ v: 2, m: '¿Y si te sale uno rojo y uno azul? Con esa cantidad no estás <b>seguro</b>.' }, { v: 11, m: 'Con esos seguro que tienes pareja… pero buscamos el <b>mínimo</b>. ¿Te hacen falta tantos?' }, { v: 20, m: 'Seguro que sí… pero buscamos el <b>mínimo</b>.' }, { v: 21, m: 'Solo hay 20 calcetines. ¡Y buscamos el mínimo!' }, { v: 12, m: 'No hace falta que sean rojos (ni azules): basta con <b>dos del mismo color</b>, el que sea.' }],
  why: '¿Por qué no te hacen falta más?',
  hints: ['No pienses en la suerte: piensa en la **peor suerte** posible. ¿Qué es lo peor que te puede pasar al ir sacando calcetines?',
    'Solo hay **dos colores**. ¿Cuántos calcetines puedes sacar, como mucho, **sin** tener todavía ninguna pareja?',
    'Imagina lo peor: el primero es rojo y el segundo es azul. Todavía no tienes pareja. ¿De qué colores puede ser el siguiente?',
    'Con 2 calcetines puedes tener uno de cada color. El siguiente **tiene** que ser rojo o azul… y ya tienes uno de ese color fuera. ¿Cuántos has sacado en total?'],
  answer: '3 calcetines', idea: 'Piensa en el **peor caso**: con 2 colores, al sacar 3 calcetines dos tienen que repetir color. ¡Da igual que haya 10 o 1000 de cada!',
  steps: ['El número de calcetines de cada color (10) es una **trampa**: no importa.', 'Peor caso: 1.º rojo, 2.º azul → todavía no hay pareja.', 'El 3.º es rojo o azul → seguro que hace pareja con uno de los dos.', 'Respuesta: **3**. Es el **principio del palomar**: si hay más calcetines que colores, algún color se repite.'],
  film: [
    { clear: true, say: 'Tenemos un cajón con diez calcetines rojos y diez azules, todos mezclados. Y está todo a oscuras.', show: [{ t: 'h', x: '🧦 Calcetines a oscuras' }, { t: 'row', items: [RS, BS, RS, RS, BS, RS, BS, BS, RS, BS], gap: 70 }] },
    { say: 'La pregunta es: ¿cuántos tengo que sacar, como mínimo, para estar completamente seguro de tener dos del mismo color?', show: [{ t: 'p', x: '¿Cuántos sacar para estar **SEGURO** de tener una pareja?' }] },
    { clear: true, say: 'El truco de los detectives es pensar en la peor suerte posible. No en lo que suele pasar: en lo peor.', show: [{ t: 'h', x: 'Pensemos en la PEOR suerte 😈' }] },
    { say: 'Saco el primero: es rojo. Claro, con uno solo todavía no tengo pareja.', show: [{ t: 'row', k: 'm', label: 'Saco:', items: [RS] }] },
    { say: 'Saco el segundo y, con mala suerte, es azul. Uno de cada color. ¡Todavía nada!', show: [{ t: 'row', k: 'm', label: 'Saco:', items: [RS, BS] }] },
    { say: 'Ahora saco el tercero. ¿De qué color puede ser? Solo hay dos colores…', show: [{ t: 'row', k: 'm', label: 'Saco:', items: [RS, BS, '!❓'] }] },
    { say: 'Si es rojo, hace pareja con el rojo. Si es azul, hace pareja con el azul. ¡Pase lo que pase, ya tengo pareja!', show: [{ t: 'cols', items: [{ t: 'row', items: ['!' + RS, BS, '!' + RS] }, { t: 'row', items: [RS, '!' + BS, '!' + BS] }] }] },
    { say: 'Así que con tres calcetines estoy seguro. Y fíjate: daba igual que hubiera diez o mil de cada color.', show: [{ t: 'ans', x: '3 calcetines' }] },
    { say: 'Esta idea se llama el principio del palomar: si hay más palomas que agujeros, en algún agujero tiene que haber dos palomas.', show: [{ t: 'idea', x: '**Principio del palomar**: más calcetines que colores → algún color se repite.' }] },
  ] },

{ id: 'nueves', level: 1, emoji: '9️⃣', title: 'La cifra traviesa', cat: 'Contar con orden',
  q: 'Escribes en una hoja **todos los números del 1 al 100**: 1, 2, 3, 4… hasta el 100.\n\n¿Cuántas veces escribes la **cifra 9**?',
  ask: '¿Cuántas veces?', ph: 'Un número', ans: { num: 20 },
  traps: [{ v: 10, m: 'Has encontrado un grupo de nueves… ¡pero hay nueves escondidos en otro sitio!' }, { v: 11, m: 'Casi. ¿Has mirado bien todos los números de los noventa?' }, { v: 19, m: '¡Muy cerca! ¿Hay algún número que tenga <b>dos</b> nueves?' }, { v: 18, m: 'Cerca. Revisa los noventa, uno por uno.' }],
  hints: ['No cuentes número a número: separa los nueves en **grupos**.',
    'Un 9 puede estar en el lugar de las **unidades** o en el lugar de las **decenas**.',
    'Cuenta primero los números que **terminan** en 9 (9, 19, 29…). Luego los que **empiezan** por 9 (90, 91…).',
    'Terminan en 9: 9, 19, 29, 39, 49, 59, 69, 79, 89, 99 → 10 nueves. Empiezan por 9: del 90 al 99 → otros 10. El 99 está en las dos listas: ¿cuántos nueves escribes al escribir el 99?'],
  answer: '20 veces', idea: 'Cuenta **por posiciones**: los nueves de las unidades y los de las decenas, por separado. El 99 tiene dos nueves y cuenta dos veces.',
  steps: ['Nueves en las **unidades**: 9, 19, 29, …, 99 → **10**.', 'Nueves en las **decenas**: 90, 91, …, 99 → **10**.', 'El 99 sale en las dos listas, y está bien: ¡tiene dos nueves!', 'Total: 10 + 10 = **20**.'],
  film: [
    { clear: true, say: 'Escribimos todos los números del uno al cien. ¿Cuántas veces aparece la cifra nueve?', show: [{ t: 'grid', k: 'g', n: 100, cols: 10, stagger: 6 }] },
    { say: 'Primero, los nueves que están en el lugar de las unidades: el nueve, el diecinueve, el veintinueve… hasta el noventa y nueve. Una columna entera: diez nueves.', show: [{ t: 'grid', k: 'g', n: 100, cols: 10, hl: R(9, 99, 10) }, { t: 'p', k: 'a', x: '🟨 Unidades: **10** nueves' }] },
    { say: 'Ahora, los nueves que están en el lugar de las decenas: del noventa al noventa y nueve. Una fila entera: otros diez.', show: [{ t: 'grid', k: 'g', n: 100, cols: 10, hl: R(9, 99, 10), hl2: R(90, 99) }, { t: 'p', k: 'a', x: '🟨 Unidades: **10** · 🟦 Decenas: **10**' }] },
    { say: '¿Y el noventa y nueve? Está en las dos listas. Pero eso está bien, porque se escribe con dos nueves.', show: [{ t: 'eq', x: '9**9** → ¡dos nueves!' }] },
    { clear: true, say: 'Así que en total escribimos diez más diez: veinte nueves. La trampa era decir diez u once.', show: [{ t: 'ans', x: '10 + 10 = 20' }] },
    { say: 'La idea clave: contar por posiciones. Primero las unidades, luego las decenas. Con orden, no se escapa ninguno.', show: [{ t: 'idea', x: 'Cuenta **por posiciones**: unidades y decenas por separado.' }] },
  ] },

{ id: 'caracol', level: 1, emoji: '🐌', title: 'El caracol en el pozo', cat: 'Cuidado con el último paso',
  q: 'Un caracol está en el **fondo de un pozo de 10 metros**. Cada **día** sube **3 metros**, pero cada **noche**, mientras duerme, resbala **2 metros** hacia abajo.\n\nEmpieza a subir el día 1 por la mañana. ¿Qué **día** consigue salir del pozo?',
  ask: '¿Qué día sale?', ph: 'Por ejemplo: día 12', ans: { num: 8 },
  traps: [{ v: 10, m: 'Gana 1 metro cada día completo, sí… pero ¿qué pasa el último día, cuando llega arriba? ¿Resbala?' }, { v: 9, m: 'Cerca. Haz una tabla día a día y mira cuándo toca los 10 metros.' }, { v: 7, m: '¿Dónde está el caracol al final del día 7? ¿Ya ha llegado a 10?' }],
  why: '¿Por qué no son 10 días?',
  hints: ['Ve **día a día**. Apunta dónde está el caracol al final de cada día y al final de cada noche.',
    'Cada día con su noche avanza 3 − 2 = 1 metro. Pero… ¿pasa lo mismo el **último** día?',
    'Cuando el caracol llega arriba **durante el día**, ya ha salido: esa noche no resbala. ¿A qué altura tiene que estar por la mañana para salir ese mismo día?',
    'Para salir subiendo 3 m, por la mañana tiene que estar a 7 m. Cada día completo gana 1 m: ¿qué mañana empieza a 7 m?'],
  answer: 'El día 8', idea: 'El **último día es diferente**: cuando llega arriba ya no resbala. No todo funciona igual hasta el final.',
  steps: ['Cada día completo (sube 3, baja 2) gana **1 metro**.', 'Pero el último día no resbala: en cuanto toca los 10 m, sale.', 'Para salir, por la mañana tiene que estar a **7 m** (7 + 3 = 10).', 'Tras 7 días completos está a 7 m. El **día 8** sube 3 → ¡10 m, fuera! La trampa era decir 10.'],
  film: [
    { clear: true, say: 'Nuestro caracol está en el fondo de un pozo de diez metros.', show: [{ t: 'svg', k: 'w', vb: '0 -40 320 370', h: '78%', x: well(0) }] },
    { say: 'El día uno sube tres metros. Pero por la noche resbala dos. Así que a la mañana siguiente, la del día dos, empieza solo a un metro.', show: [{ t: 'svg', k: 'w', vb: '0 -40 320 370', h: '78%', x: well(1) }] },
    { clear: true, say: 'Cada día completo gana un metro. Parece fácil: diez metros, diez días. Pero… ¡cuidado!', show: [{ t: 'eq', x: '+3 − 2 = **+1** metro al día' }, { t: 'p', x: '¿10 metros → 10 días? 🤔' }] },
    { clear: true, say: 'Hagamos la tabla. Por la tarde, después de subir, y por la noche, después de resbalar.', show: [{ t: 'tbl', k: 't', head: true, rows: [['Día', 'Tarde (sube)', 'Noche (resbala)'], [1, '3 m', '1 m'], [2, '4 m', '2 m'], [3, '5 m', '3 m']] }] },
    { say: 'Seguimos igual… y el día siete, por la noche, está a siete metros.', show: [{ t: 'tbl', k: 't', head: true, rows: [['Día', 'Tarde (sube)', 'Noche (resbala)'], [1, '3 m', '1 m'], [2, '4 m', '2 m'], ['…', '…', '…'], [7, '9 m', '!7 m']] }] },
    { say: 'El día ocho sube tres metros: siete más tres, ¡diez! Llega arriba y sale. Esa noche ya no resbala, porque ya no está en el pozo.', show: [{ t: 'tbl', k: 't', head: true, rows: [['Día', 'Tarde (sube)', 'Noche (resbala)'], [1, '3 m', '1 m'], [2, '4 m', '2 m'], ['…', '…', '…'], [7, '9 m', '7 m'], ['!8', '!10 m 🎉', '¡fuera!']] }] },
    { clear: true, say: '¡Fuera! El caracol sale el día ocho, no el diez.', show: [{ t: 'svg', vb: '0 -40 320 370', h: '62%', x: well(10, true) }, { t: 'ans', x: '¡El día 8!' }] },
    { clear: true, say: 'La idea clave: el último día es diferente. Cuando algo se repite, revisa siempre si el final también se repite.', show: [{ t: 'ans', x: '¡El día 8!' }, { t: 'idea', x: 'El **último paso** es diferente: al llegar arriba ya no resbala.' }] },
  ] },

{ id: 'cortes', level: 1, emoji: '🪚', title: 'La barra del carpintero', cat: 'Contar los huecos',
  q: 'Un carpintero tiene una barra de madera larga. Cada **corte** le lleva **3 minutos**. Hace los cortes de uno en uno (no junta trozos para cortarlos a la vez).\n\n¿Cuántos **minutos** tarda en cortar la barra en **6 trozos**?',
  ask: '¿Cuántos minutos?', ph: 'Un número', ans: { num: 15 },
  traps: [{ v: 18, m: '¿Cuántos <b>cortes</b> hacen falta de verdad para tener 6 trozos? Haz un dibujo.' }, { v: 6, m: 'Esos son los trozos. ¿Y el tiempo?' }, { v: 2, m: '¿Cuántos cortes haces?' }],
  hints: ['Haz un **dibujo** de la barra. ¿Qué cuenta el reloj: los trozos o los cortes?',
    'Prueba con números pequeños: para tener **2 trozos**, ¿cuántos cortes haces?',
    'Con 1 corte → 2 trozos. Con 2 cortes → 3 trozos. ¿Ves la relación entre cortes y trozos?',
    'Siempre hay **un trozo más** que cortes. Para 6 trozos hacen falta 5 cortes. ¿Cuántos minutos son?'],
  answer: '15 minutos', idea: 'Los cortes son los **huecos entre trozos**: siempre hay **uno menos** que trozos.',
  steps: ['Lo que cuesta tiempo son los **cortes**, no los trozos.', 'Con 1 corte salen 2 trozos; con 2 cortes, 3 trozos: siempre **un trozo más** que cortes.', 'Para 6 trozos → **5 cortes**.', '5 × 3 = **15 minutos** (no 6 × 3 = 18).'],
  film: [
    { clear: true, say: 'Esta es la barra del carpintero. Cada corte le lleva tres minutos.', show: [{ t: 'h', x: '🪚 La barra del carpintero' }, { t: 'svg', k: 'b', vb: '0 0 600 120', h: '22%', x: bar(0) }] },
    { say: 'Lo fácil es pensar: seis trozos, seis por tres, dieciocho minutos. Pero el reloj no cuenta trozos. ¡Cuenta cortes!', show: [{ t: 'eq', k: 'e', x: '6 × 3 = 18? 🤔' }] },
    { say: 'Con un corte, la barra queda en dos trozos.', show: [{ t: 'svg', k: 'b', vb: '0 0 600 120', h: '22%', x: bar(1) }, { t: 'eq', k: 'e', x: '1 corte → 2 trozos' }] },
    { say: 'Con dos cortes, tres trozos. Siempre hay un trozo más que cortes.', show: [{ t: 'svg', k: 'b', vb: '0 0 600 120', h: '22%', x: bar(2) }, { t: 'eq', k: 'e', x: '2 cortes → 3 trozos' }] },
    { say: 'Así que para tener seis trozos solo hacen falta cinco cortes. ¡Cuéntalos!', show: [{ t: 'svg', k: 'b', vb: '0 0 600 120', h: '22%', x: bar(5) }, { t: 'eq', k: 'e', x: '**5 cortes** → 6 trozos' }] },
    { say: 'Cinco cortes por tres minutos: quince minutos.', show: [{ t: 'ans', x: '5 × 3 = 15 minutos' }] },
    { say: 'La idea clave: los cortes son los huecos entre los trozos, y siempre hay un hueco menos que trozos. Pasa lo mismo con los árboles de una calle o los postes de una valla.', show: [{ t: 'idea', x: 'Huecos entre trozos = trozos **− 1**.' }] },
  ] },

{ id: 'estanque', level: 1, emoji: '🪷', title: 'Los nenúfares', cat: 'Pensar hacia atrás',
  q: 'En un estanque crecen nenúfares. **Cada día ocupan el doble** de sitio que el día anterior. El **día 20** cubren el estanque **entero**.\n\n¿Qué día cubrían **la mitad** del estanque?',
  ask: '¿Qué día?', ph: 'Por ejemplo: día 3', ans: { num: 19 },
  traps: [{ v: 10, m: '¡Esa es la respuesta que parece obvia! Si cada día se doblan, ¿qué pasa entre el día de la mitad y el día siguiente?' }, { v: 18, m: 'El día 18 cubrían menos de la mitad. Mira el día de después.' }],
  hints: ['No empieces por el día 1. Empieza por el **final**: el día 20.',
    'Si cada día ocupan el doble, ¿qué parte ocupaban el **día antes** de cubrirlo todo?',
    'El doble de la mitad es… el estanque entero.',
    'El día 20 está lleno. Un día antes ocupaban justo la mitad, porque la mitad × 2 = todo. ¿Qué día es «un día antes» del 20?'],
  answer: 'El día 19', idea: '**Piensa hacia atrás**: desde el final, cada día hacia atrás es la mitad.',
  steps: ['Empezamos por el final: el **día 20** está lleno.', 'Cada día se doblan, así que el día anterior ocupaban la **mitad**.', 'Día 19 → **la mitad**. (Día 18 → un cuarto…)', 'La trampa era decir 10: crecer «el doble» no es crecer «lo mismo cada día».'],
  film: [
    { clear: true, say: 'El día veinte, los nenúfares cubren el estanque entero.', show: [{ t: 'svg', k: 'p', vb: '0 0 560 230', h: '55%', x: pond(1, 20) }] },
    { say: 'Muchos piensan: la mitad de veinte es diez, así que el día diez. ¡Pero cuidado!', show: [{ t: 'eq', k: 'e', x: '20 : 2 = 10? 🤔' }] },
    { say: 'Vamos hacia atrás. Cada día ocupan el doble que el día anterior. Así que el día anterior ocupaban… la mitad.', show: [{ t: 'svg', k: 'p', vb: '0 0 560 230', h: '55%', x: pond(.5, 19) }, { t: 'eq', k: 'e', x: 'Día 19 → **la mitad**' }] },
    { say: 'Y un día antes, el dieciocho, la mitad de la mitad: un cuarto.', show: [{ t: 'svg', k: 'p', vb: '0 0 560 230', h: '55%', x: pond(.25, 18) }, { t: 'eq', k: 'e', x: 'Día 18 → **un cuarto**' }] },
    { clear: true, say: 'Así que la mitad del estanque la cubrían el día diecinueve. ¡Solo un día antes del final!', show: [{ t: 'ans', x: 'El día 19' }] },
    { say: 'La idea clave: a veces es más fácil pensar hacia atrás, empezando por el final.', show: [{ t: 'idea', x: '**Piensa hacia atrás**: un día antes, la mitad.' }] },
  ] },

{ id: 'gatos', level: 1, emoji: '🐈', title: 'Gatos cazadores', cat: 'Reducir a uno',
  q: '**5 gatos** cazan **5 ratones** en **5 minutos**. Todos los gatos cazan igual de rápido.\n\n¿Cuántos gatos hacen falta para cazar **100 ratones** en **100 minutos**?',
  ask: '¿Cuántos gatos?', ph: 'Un número', ans: { num: 5 },
  traps: [{ v: 100, m: '¡Ese es el número que «suena bien»! Piensa: ¿cuánto tarda <b>un</b> gato en cazar <b>un</b> ratón?' }, { v: 20, m: 'Mira bien: en 100 minutos, ¿cuántos ratones caza un solo gato?' }, { v: 1, m: '¿Un solo gato puede cazar 100 ratones en 100 minutos? Calcula cuántos caza.' }],
  why: '¿Por qué no hacen falta 100 gatos?',
  hints: ['Tres cincos y tres cienes… ¡no te dejes llevar por la música de los números!',
    'Piensa en **un solo gato**. Si los 5 cazan a la vez, ¿cuánto tarda cada gato en cazar su ratón?',
    'Cada gato caza 1 ratón cada 5 minutos. ¿Cuántos ratones caza un gato en 100 minutos?',
    'Un gato caza 100 : 5 = 20 ratones en 100 minutos. ¿Cuántos gatos necesitas para llegar a 100 ratones?'],
  answer: '5 gatos', idea: '**Reduce a uno**: un gato caza un ratón cada 5 minutos.',
  steps: ['5 gatos, 5 ratones, 5 minutos → cada gato caza **1 ratón en 5 minutos**.', 'En 100 minutos, un gato caza 100 : 5 = **20 ratones**.', 'Para 100 ratones: 100 : 20 = **5 gatos**.', 'La trampa era decir 100: los números «riman», pero la cuenta no.'],
  film: [
    { clear: true, say: 'Cinco gatos cazan cinco ratones en cinco minutos.', show: [{ t: 'row', items: ['🐈', '🐈', '🐈', '🐈', '🐈'] }, { t: 'row', items: ['🐭', '🐭', '🐭', '🐭', '🐭'] }, { t: 'p', x: '⏱️ 5 minutos' }] },
    { say: 'Si cazan todos a la vez, cada gato caza su ratón. Un gato, un ratón, cinco minutos.', show: [{ t: 'eq', x: '1 🐈 → 1 🐭 cada **5 minutos**' }] },
    { clear: true, say: 'En cien minutos hay veinte veces cinco minutos. Así que un solo gato caza veinte ratones.', show: [{ t: 'eq', x: '100 : 5 = **20** ratones por gato' }, { t: 'row', sm: true, label: '1 🐈:', items: Array(20).fill('🐭'), gap: 40 }] },
    { say: 'Queremos cien ratones. Cada gato caza veinte. Veinte, cuarenta, sesenta, ochenta, cien: ¡cinco gatos!', show: [{ t: 'eq', x: '100 : 20 = **5** gatos' }] },
    { say: 'Los mismos cinco gatos de antes. La trampa era decir cien.', show: [{ t: 'ans', x: '5 gatos' }] },
    { say: 'La idea clave: reduce a uno. Primero averigua lo que hace un solo gato, y luego multiplica.', show: [{ t: 'idea', x: '**Reduce a uno**: ¿qué hace UN gato en UN minuto?' }] },
  ] },

// ===================== NIVEL 2 · Detective matemático =====================
{ id: 'gauss', qSay: 'Cuentan que a un niño llamado Carl Gauss su maestro le mandó sumar todos los números del uno al cien para tenerlo ocupado, y lo hizo en un minuto. Ahora te toca a ti. ¿Cuánto es uno más dos más tres más cuatro, y así hasta cuarenta y nueve más cincuenta?', level: 2, emoji: '➕', title: 'El truco del pequeño Gauss', cat: 'Emparejar',
  q: 'Cuentan que a un niño llamado **Carl Gauss** su maestro le mandó sumar todos los números del 1 al 100 para tenerlo ocupado… ¡y lo hizo en un minuto!\n\nAhora te toca a ti. ¿Cuánto es\n**1 + 2 + 3 + 4 + … + 49 + 50**?',
  ask: '¿Cuánto da la suma?', ph: 'Un número', ans: { num: 1275 },
  traps: [{ v: 2550, m: '¡Casi! ¿Cuántas parejas salen de verdad con 50 números?' }, { v: 1250, m: 'Revisa cuánto suma cada pareja.' }, { v: 1300, m: 'Revisa cuánto suma cada pareja.' }, { v: 5050, m: 'Esa es la suma hasta el 100, la de Gauss. Aquí solo llegamos hasta el 50.' }],
  why: '¿Cómo lo has hecho tan rápido?',
  hints: ['Sumar uno a uno es muy largo. ¿Puedes juntar los números en **parejas** que sumen lo mismo?',
    'Junta el primero con el último: 1 + 50. Y el segundo con el penúltimo: 2 + 49…',
    'Todas las parejas suman **51**. ¿Cuántas parejas hay con 50 números?',
    'Hay 25 parejas y cada una suma 51. Solo falta multiplicar 25 × 51.'],
  answer: '1275', idea: '**Emparejar** el primero con el último: todas las parejas suman lo mismo.',
  steps: ['1 + 50 = 51, 2 + 49 = 51, 3 + 48 = 51… **todas las parejas suman 51**.', 'Con 50 números salen 50 : 2 = **25 parejas**.', '25 × 51 = 25 × 50 + 25 = 1250 + 25 = **1275**.'],
  film: [
    { clear: true, say: 'Queremos sumar todos los números del uno al cincuenta. Uno a uno tardaríamos muchísimo.', show: [{ t: 'h', x: '1 + 2 + 3 + … + 49 + 50' }, { t: 'row', sm: true, items: [...R(1, 8), '…', ...R(43, 50)], gap: 50 }] },
    { say: 'El truco de Gauss: juntar el primero con el último. Uno más cincuenta: cincuenta y uno.', show: [{ t: 'row', k: 'r', sm: true, items: ['!1', ...R(2, 8), '…', ...R(43, 49), '!50'], gap: 0 }, { t: 'eq', k: 'e1', x: '1 + 50 = **51**' }] },
    { say: 'El segundo con el penúltimo: dos más cuarenta y nueve… ¡otra vez cincuenta y uno!', show: [{ t: 'row', k: 'r', sm: true, items: ['~1', '!2', ...R(3, 8), '…', ...R(43, 48), '!49', '~50'], gap: 0 }, { t: 'eq', k: 'e2', x: '2 + 49 = **51**' }] },
    { say: 'Tres más cuarenta y ocho, también. Si el número de la izquierda sube uno y el de la derecha baja uno, la suma no cambia.', show: [{ t: 'eq', k: 'e3', x: '3 + 48 = **51**   …   25 + 26 = **51**' }] },
    { clear: true, say: '¿Cuántas parejas hay? Cincuenta números, de dos en dos: veinticinco parejas.', show: [{ t: 'eq', x: '50 : 2 = **25** parejas' }] },
    { say: 'Veinticinco parejas de cincuenta y uno. Veinticinco por cincuenta son mil doscientos cincuenta, y veinticinco más: mil doscientos setenta y cinco.', show: [{ t: 'eq', x: '25 × 51 = 1250 + 25' }, { t: 'ans', x: '1275' }] },
    { say: 'La idea clave: emparejar. Cuando los números suben de uno en uno, el primero y el último siempre suman lo mismo que el segundo y el penúltimo.', show: [{ t: 'idea', x: '**Empareja** el primero con el último: todas las parejas suman igual.' }] },
  ] },

{ id: 'misterioso', level: 2, emoji: '🕵️', title: 'El número misterioso', cat: 'Lista y descarta',
  q: 'Soy un **número de dos cifras**.\n• Mis dos cifras suman **9**.\n• Si le das la vuelta a mis cifras, el número nuevo es **27 más** que yo.\n\n¿Quién soy?',
  ask: '¿Qué número soy?', ph: 'Un número de dos cifras', ans: { num: 36 },
  traps: [{ v: 63, m: '¡Al revés! Si le das la vuelta a ese número, ¿se hace más grande o más pequeño?' }, { v: 27, m: 'Dale la vuelta al 27 y resta: ¿sale 27?' }, { v: 45, m: 'Comprueba: 54 − 45 = ?' }, { v: 18, m: 'Comprueba: 81 − 18 = ?' }],
  hints: ['Haz una **lista** de todos los números de dos cifras cuyas cifras suman 9. ¡No son tantos!',
    'La lista es: 18, 27, 36, 45, 54, 63, 72, 81, 90. Ahora usa la segunda pista con cada uno.',
    'Para que al darle la vuelta sea **más grande**, la cifra de las unidades tiene que ser mayor que la de las decenas. Eso deja solo 18, 27, 36 y 45.',
    'Prueba: 81 − 18 = 63, 72 − 27 = 45… Sigue con 36 y con 45.'],
  answer: '36', idea: '**Haz una lista ordenada** de candidatos y ve tachando con cada pista. Detective puro.',
  steps: ['Cifras que suman 9: 18, 27, 36, 45, 54, 63, 72, 81, 90.', 'Al darle la vuelta tiene que crecer → solo 18, 27, 36, 45.', '81 − 18 = 63 ✗ · 72 − 27 = 45 ✗ · **63 − 36 = 27 ✓** · 54 − 45 = 9 ✗.', 'El número misterioso es **36**.'],
  film: [
    { clear: true, say: 'Un detective no adivina: hace una lista de sospechosos. ¿Qué números de dos cifras tienen cifras que suman nueve?', show: [{ t: 'h', x: '🕵️ Los sospechosos' }, { t: 'row', k: 'r', items: [18, 27, 36, 45, 54, 63, 72, 81, 90], gap: 120 }] },
    { say: 'Segunda pista: al darle la vuelta, el número crece. Así que la cifra de las unidades tiene que ser mayor. Tachamos los demás.', show: [{ t: 'row', k: 'r', items: [18, 27, 36, 45, '~54', '~63', '~72', '~81', '~90'] }] },
    { clear: true, say: 'Quedan cuatro sospechosos. Los interrogamos uno a uno. Ochenta y uno menos dieciocho: sesenta y tres. No es veintisiete.', show: [{ t: 'tbl', k: 't', head: true, rows: [['Número', 'Al revés', 'Diferencia'], [18, 81, '63 ✗']] }] },
    { say: 'Setenta y dos menos veintisiete: cuarenta y cinco. Tampoco.', show: [{ t: 'tbl', k: 't', head: true, rows: [['Número', 'Al revés', 'Diferencia'], [18, 81, '63 ✗'], [27, 72, '45 ✗']] }] },
    { say: 'Sesenta y tres menos treinta y seis: ¡veintisiete! Y cincuenta y cuatro menos cuarenta y cinco da nueve: descartado.', show: [{ t: 'tbl', k: 't', head: true, rows: [['Número', 'Al revés', 'Diferencia'], [18, 81, '63 ✗'], [27, 72, '45 ✗'], ['!36', '!63', '!27 ✓'], [45, 54, '9 ✗']] }] },
    { clear: true, say: 'Comprobamos: tres más seis, nueve. Sesenta y tres menos treinta y seis, veintisiete. ¡Caso resuelto!', show: [{ t: 'ans', x: '36' }, { t: 'idea', x: '**Lista ordenada** de candidatos + tachar con cada pista.' }] },
  ] },

{ id: 'apretones', level: 2, emoji: '🤝', title: 'Apretones de manos', cat: 'Contar sin repetir',
  q: 'En una fiesta hay **6 amigos**. **Cada dos amigos** se dan la mano **una sola vez**.\n\n¿Cuántos apretones de manos hay en total?',
  ask: '¿Cuántos apretones?', ph: 'Un número', ans: { num: 15 },
  traps: [{ v: 30, m: 'Cuando Ana da la mano a Bruno, Bruno también da la mano a Ana: ¿has contado ese apretón dos veces?' }, { v: 36, m: '¿Se da alguien la mano a sí mismo?' }, { v: 6, m: 'Cada amigo da la mano a varios. Haz un dibujo con 6 puntos.' }, { v: 21, m: 'Cuenta otra vez: con 6 personas, el primero saluda a 5.' }],
  why: '¿Cómo has contado sin repetir?',
  hints: ['**Dibuja** 6 puntos (los amigos) y une con una línea cada apretón.',
    'Ve por orden: el primero da la mano a 5. El segundo ya saludó al primero… ¿a cuántos **nuevos** saluda?',
    'Los apretones nuevos van bajando: 5, 4, 3, …',
    '5 + 4 + 3 + 2 + 1 = ? (o también: 6 × 5 = 30, pero así cada apretón se cuenta **dos veces**).'],
  answer: '15 apretones', idea: 'Cuenta **solo los nuevos** en cada paso, o cuenta todo y **divide entre 2**, porque cada apretón tiene dos manos.',
  steps: ['Ana (A) saluda a 5 · Bruno (B) a 4 nuevos · Carla (C) a 3 · Dani (D) a 2 · Elena (E) a 1 · Fran (F) ya saludó a todos.', '5 + 4 + 3 + 2 + 1 = **15**.', 'Otra forma: cada uno da 5 apretones → 6 × 5 = 30, pero cada apretón tiene **dos** personas → 30 : 2 = **15**.'],
  film: [
    { clear: true, say: 'Seis amigos: Ana, Bruno, Carla, Dani, Elena y Fran. Cada línea será un apretón de manos.', show: [{ t: 'svg', k: 's', vb: '0 0 400 350', h: '72%', x: hexHands(0) }] },
    { say: 'Ana saluda a los otros cinco. Cinco apretones.', show: [{ t: 'svg', k: 's', vb: '0 0 400 350', h: '72%', x: hexHands(5) }, { t: 'eq', k: 'e', x: '5' }] },
    { say: 'Bruno ya ha saludado a Ana. Solo le quedan cuatro nuevos.', show: [{ t: 'svg', k: 's', vb: '0 0 400 350', h: '72%', x: hexHands(9) }, { t: 'eq', k: 'e', x: '5 + 4' }] },
    { say: 'Carla, tres nuevos. Dani, dos. Elena, uno. Y Fran… ya ha saludado a todos.', show: [{ t: 'svg', k: 's', vb: '0 0 400 350', h: '72%', x: hexHands(15) }, { t: 'eq', k: 'e', x: '5 + 4 + 3 + 2 + 1 = **15**' }] },
    { clear: true, say: 'Otra forma de pensarlo: cada amigo da cinco apretones, seis por cinco, treinta. Pero así cada apretón lo contamos dos veces, una por cada mano. Treinta entre dos: quince.', show: [{ t: 'eq', x: '6 × 5 = 30 → 30 : 2 = **15**' }] },
    { say: 'Quince apretones de manos.', show: [{ t: 'ans', x: '15 apretones' }] },
    { say: 'La idea clave: no contar dos veces lo mismo. Cuenta solo los nuevos, o cuenta todo y divide entre dos.', show: [{ t: 'idea', x: 'Cada apretón tiene **dos** manos: no lo cuentes dos veces.' }] },
  ] },

{ id: 'frutas', qSay: 'Cada fruta vale siempre el mismo número. Manzana más plátano es catorce. Plátano más coco es nueve. Manzana más coco es once. ¿Cuánto vale manzana más plátano más coco?', level: 2, emoji: '🍎', title: 'El jeroglífico de las frutas', cat: 'Sumar todas las pistas',
  q: 'Cada fruta vale siempre el mismo número:\n🍎 + 🍌 = **14**\n🍌 + 🥥 = **9**\n🍎 + 🥥 = **11**\n\n¿Cuánto vale **🍎 + 🍌 + 🥥**?',
  ask: '¿Cuánto vale?', ph: 'Un número', ans: { num: 17 },
  traps: [{ v: 34, m: '¡Muy buena idea sumar las tres líneas! Pero mira: ¿cuántas veces aparece cada fruta en esa suma?' }, { v: 25, m: '¿Has sumado solo dos líneas? Prueba con las tres.' }, { v: 23, m: '¿Has sumado solo dos líneas? Prueba con las tres.' }, { v: 20, m: '¿Has sumado solo dos líneas? Prueba con las tres.' }],
  why: '¿Cómo lo has calculado?',
  hints: ['No hace falta saber cuánto vale cada fruta… aunque puedes averiguarlo.',
    'Prueba a **sumar las tres líneas** a la vez.',
    'Si sumas las tres líneas sale 14 + 9 + 11 = 34. ¿Cuántas manzanas, plátanos y cocos hay en esa suma?',
    'En la suma de las tres líneas cada fruta aparece **dos veces**: 34 son dos manzanas, dos plátanos y dos cocos. Tú quieres solo una de cada.'],
  answer: '17', idea: 'Sumar todas las pistas a la vez: cada fruta aparece **dos veces**, así que la mitad es la respuesta.',
  steps: ['Sumamos las tres líneas: 14 + 9 + 11 = **34**.', 'En esa suma cada fruta aparece **dos veces**: 🍎🍎 + 🍌🍌 + 🥥🥥 = 34.', 'Una de cada es la mitad: 34 : 2 = **17**.', 'Comprobación: 🥥 = 17 − 14 = 3, 🍌 = 9 − 3 = 6, 🍎 = 11 − 3 = 8 → 8 + 6 + 3 = 17 ✓. ¡Como los móviles de tu cuaderno: cada pieza cuenta dos veces!'],
  film: [
    { clear: true, say: 'Tres pistas y tres frutas. Podríamos averiguar cuánto vale cada fruta… pero hay un camino más corto.', show: [{ t: 'eq', x: '🍎 + 🍌 = 14' }, { t: 'eq', x: '🍌 + 🥥 = 9' }, { t: 'eq', x: '🍎 + 🥥 = 11' }] },
    { say: 'Sumamos las tres pistas a la vez. Catorce más nueve más once: treinta y cuatro.', show: [{ t: 'eq', x: '14 + 9 + 11 = **34**' }] },
    { clear: true, say: 'Pero mira qué hemos sumado: dos manzanas, dos plátanos y dos cocos. ¡Cada fruta aparece dos veces!', show: [{ t: 'row', items: ['!🍎', '!🍎', '🍌', '🍌', '🥥', '🥥'], gap: 200 }, { t: 'eq', x: '🍎🍎 + 🍌🍌 + 🥥🥥 = 34' }] },
    { say: 'Nosotros queremos solo una de cada. Así que es la mitad: treinta y cuatro entre dos, diecisiete.', show: [{ t: 'eq', x: '🍎 + 🍌 + 🥥 = 34 : 2 = **17**' }] },
    { clear: true, say: 'Comprobamos. Si las tres juntas valen diecisiete, y manzana más plátano es catorce, el coco vale tres. Entonces el plátano vale seis, y la manzana ocho. ¡Encaja!', show: [{ t: 'eq', x: '🥥 = 17 − 14 = **3**' }, { t: 'eq', x: '🍌 = 9 − 3 = **6**' }, { t: 'eq', x: '🍎 = 11 − 3 = **8**' }] },
    { say: 'Diecisiete.', show: [{ t: 'ans', x: '17' }] },
    { clear: true, say: 'La idea clave: a veces sumar todas las pistas a la vez es el atajo. Y cuidado: cada fruta salía dos veces, como las piezas de los móviles de tu cuaderno.', show: [{ t: 'ans', x: '17' }, { t: 'idea', x: '**Suma todas las pistas**: cada fruta sale **dos veces** → la mitad.' }] },
  ] },

{ id: 'calendario', level: 2, emoji: '📅', title: 'Dentro de 100 días', cat: 'El resto de la división',
  q: 'Hoy es **miércoles**. (Mañana es «dentro de 1 día».)\n\n¿Qué **día de la semana** será dentro de **100 días**?',
  ask: '¿Qué día será?', ph: 'Escribe solo el día', ans: { text: ['viernes'], last: ['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado', 'domingo'] },
  traps: [{ v: 'jueves', m: 'Revisa la cuenta: ¿cuántos días sobran después de las semanas completas?' }, { v: 'miercoles', m: 'Eso sería si 100 días fueran un número exacto de semanas. ¿Lo son?' }, { v: 'sabado', m: 'Revisa cuántos días sobran: divide 100 entre 7.' }],
  why: '¿Cómo lo has calculado?',
  hints: ['La semana se repite cada **7 días**. ¿Qué día será dentro de 7 días? ¿Y dentro de 14?',
    'Las semanas completas no cambian el día. Solo importan los días que **sobran**.',
    'Divide 100 entre 7: ¿cuál es el **resto**?',
    '100 = 7 × 14 + 2. Las 14 semanas te dejan otra vez en miércoles. Ahora avanza 2 días más.'],
  answer: 'Viernes', idea: 'Los días de la semana dan vueltas cada 7: solo importa el **resto** de dividir entre 7.',
  steps: ['Cada 7 días vuelve a ser miércoles.', '100 : 7 = **14** semanas y **resto 2**.', 'Tras 14 semanas: miércoles. 2 días más: jueves, **viernes**.'],
  film: [
    { clear: true, say: 'Hoy es miércoles. ¿Qué día será dentro de cien días? No hace falta contar cien días en el calendario.', show: [{ t: 'row', k: 'w', items: ['L', 'M', '!X', 'J', 'V', 'S', 'D'] }] },
    { say: 'Dentro de siete días, otra vez miércoles. Dentro de catorce, también. Las semanas completas son vueltas enteras.', show: [{ t: 'p', x: '+7 días → miércoles · +14 días → miércoles 🔁' }] },
    { clear: true, say: '¿Cuántas semanas caben en cien días? Dividimos cien entre siete: catorce semanas, y sobran dos días.', show: [{ t: 'eq', x: '100 = 7 × 14 + **2**' }, { t: 'p', x: 'cociente **14** (vueltas) · resto **2** (días que sobran)' }] },
    { say: 'Las catorce vueltas nos dejan otra vez en miércoles. Y luego avanzamos los dos días que sobran: jueves… viernes.', show: [{ t: 'row', k: 'w', items: ['L', 'M', 'X', '+J', '!V', 'S', 'D'], gap: 250 }] },
    { say: '¡Viernes!', show: [{ t: 'ans', x: 'Viernes' }] },
    { say: 'La idea clave: lo que se repite en vueltas, como los días de la semana, solo depende del resto de la división.', show: [{ t: 'idea', x: 'Vueltas de 7: solo importa el **resto**.' }] },
  ] },

{ id: 'cuadrados', qSay: 'Mira esta cuadrícula de tres por tres casillas. ¿Cuántos cuadrados hay en total? Cuenta todos los cuadrados que se pueden ver, de cualquier tamaño.', level: 2, emoji: '🟩', title: '¿Cuántos cuadrados ves?', cat: 'Contar por tamaños',
  q: 'Mira esta cuadrícula de **3 × 3** casillas.\n\n¿Cuántos **cuadrados** hay en total? Cuenta todos los cuadrados que se pueden ver, **de cualquier tamaño**.',
  pic: `<svg viewBox="0 0 260 260">${grid3()}</svg>`,
  ask: '¿Cuántos cuadrados?', ph: 'Un número', ans: { num: 14 },
  traps: [{ v: 9, m: 'Esos son los pequeños. ¿Hay cuadrados más grandes, formados por varias casillas?' }, { v: 10, m: '¿Solo hay un cuadrado más grande? Busca los de 2 × 2.' }, { v: 11, m: 'Busca bien los de 2 × 2: pueden solaparse.' }, { v: 13, m: '¡Casi! ¿Has contado el cuadrado más grande de todos?' }, { v: 12, m: 'Revisa los de 2 × 2: ¿cuántos hay?' }],
  hints: ['Hay cuadrados de **distintos tamaños**. Cuéntalos por separado.',
    'Tamaños posibles: 1 × 1, 2 × 2 y 3 × 3.',
    'Los de 1 × 1 son 9. El de 3 × 3 es 1. ¿Cuántos de 2 × 2? ¡Se pueden **solapar**!',
    'Un cuadrado de 2 × 2 puede estar arriba a la izquierda, arriba a la derecha, abajo a la izquierda o abajo a la derecha.'],
  answer: '14 cuadrados', idea: 'Cuenta **por tamaños**, y deja que los cuadrados se **solapen**: 9 + 4 + 1 = 14.',
  steps: ['1 × 1: **9**.', '2 × 2: **4** (en las cuatro esquinas, solapándose).', '3 × 3: **1** (el grande).', '9 + 4 + 1 = **14**. Y fíjate: 9 = 3², 4 = 2², 1 = 1².'],
  film: [
    { clear: true, say: 'Una cuadrícula de tres por tres. A primera vista hay nueve cuadrados. Pero un detective mira mejor.', show: [{ t: 'svg', k: 'g', vb: '0 0 260 260', h: '70%', x: grid3() }] },
    { say: 'Contamos por tamaños. Los pequeños, de uno por uno: nueve.', show: [{ t: 'svg', k: 'g', vb: '0 0 260 260', h: '70%', x: grid3([[0, 0, 1, '#f08c00'], [1, 0, 1, '#f08c00'], [2, 0, 1, '#f08c00'], [0, 1, 1, '#f08c00'], [1, 1, 1, '#f08c00'], [2, 1, 1, '#f08c00'], [0, 2, 1, '#f08c00'], [1, 2, 1, '#f08c00'], [2, 2, 1, '#f08c00']]) }, { t: 'eq', k: 'e', x: '1 × 1 → **9**' }] },
    { say: 'Ahora los de dos por dos. Arriba a la izquierda…', show: [{ t: 'svg', k: 'g', vb: '0 0 260 260', h: '70%', x: grid3([[0, 0, 2, '#1c7ed6']]) }, { t: 'eq', k: 'e', x: '2 × 2 → 1…' }] },
    { say: '…arriba a la derecha, abajo a la izquierda, y abajo a la derecha. Se solapan, ¡pero son cuatro cuadrados distintos!', show: [{ t: 'svg', k: 'g', vb: '0 0 260 260', h: '70%', x: grid3([[0, 0, 2, '#1c7ed6'], [1, 0, 2, '#2f9e44'], [0, 1, 2, '#c2255c'], [1, 1, 2, '#ae3ec9']]) }, { t: 'eq', k: 'e', x: '2 × 2 → **4**' }] },
    { say: 'Y el más grande, que se ve tan poco porque es el borde: el de tres por tres. Uno.', show: [{ t: 'svg', k: 'g', vb: '0 0 260 260', h: '70%', x: grid3([[0, 0, 3, '#e03131']]) }, { t: 'eq', k: 'e', x: '3 × 3 → **1**' }] },
    { clear: true, say: 'Nueve más cuatro más uno: catorce. ¿Y te has fijado? Nueve, cuatro y uno son los cuadrados de tres, dos y uno.', show: [{ t: 'eq', x: '9 + 4 + 1 = 3² + 2² + 1²' }, { t: 'ans', x: '14 cuadrados' }] },
    { say: 'La idea clave: contar por tamaños, con orden, y aceptar que las figuras se pueden solapar.', show: [{ t: 'idea', x: 'Cuenta **por tamaños**. ¡Los cuadrados se pueden solapar!' }] },
  ] },

// ===================== NIVEL 3 · Estratega =====================
{ id: 'potencia', qSay: 'Dos elevado a cincuenta es multiplicar cincuenta doses: dos por dos por dos, y así hasta cincuenta doses. Es un número enorme, de dieciséis cifras. ¿En qué cifra termina?', level: 3, emoji: '2️⃣', title: 'La última cifra de un gigante', cat: 'Buscar el patrón',
  q: '**2⁵⁰** es multiplicar **50 doses**: 2 × 2 × 2 × … × 2 (el 2 aparece 50 veces). ¡Es un número enorme, de 16 cifras!\n\n¿En qué **cifra termina**?',
  ask: '¿Cuál es la última cifra?', ph: 'Una cifra', ans: { num: 4 },
  traps: [{ v: 2, m: 'Mira cómo terminan 2¹, 2², 2³, 2⁴, 2⁵… ¿se repite algo? ¿Dónde cae el 50?' }, { v: 6, m: 'Revisa en qué lugar del ciclo cae el 50.' }, { v: 8, m: 'Revisa en qué lugar del ciclo cae el 50.' }, { v: 0, m: 'Multiplicando doses nunca sale un 0 al final: haría falta un 5.' }],
  why: '¿Cómo lo has sabido sin calcularlo entero?',
  hints: ['No intentes calcularlo entero. Calcula las primeras potencias de 2 y mira **solo la última cifra**.',
    '2, 4, 8, 16, 32, 64, 128, 256… Últimas cifras: 2, 4, 8, 6, 2, 4, 8, 6…',
    'Las últimas cifras se repiten **cada 4** potencias: 2, 4, 8, 6. Para saber dónde cae 2⁵⁰, divide 50 entre 4.',
    '50 = 4 × 12 + 2. Después de 12 vueltas completas del ciclo 2, 4, 8, 6, avanzas 2 lugares más. ¿Qué cifra ocupa ese lugar?'],
  answer: 'Termina en 4', idea: 'Para la última cifra **solo importa la última cifra**: busca el **ciclo** y usa el resto.',
  steps: ['2¹ = 2, 2² = 4, 2³ = 8, 2⁴ = 16, 2⁵ = 32, 2⁶ = 64…', 'Últimas cifras: **2, 4, 8, 6** y vuelta a empezar (ciclo de 4).', '50 : 4 = 12, **resto 2** → el 2.º del ciclo.', 'Termina en **4**. (2⁵⁰ = 1 125 899 906 842 62**4**.)'],
  film: [
    { clear: true, say: 'Dos elevado a cincuenta es gigantesco. Pero no nos preguntan el número entero, solo su última cifra.', show: [{ t: 'h', x: '2⁵⁰ = 2 × 2 × 2 × … × 2' }, { t: 'p', x: '¿En qué cifra termina?' }] },
    { say: 'Al multiplicar por dos, la última cifra solo depende de la última cifra de antes. Así que miramos solo esa.', show: [{ t: 'tbl', k: 't', head: true, rows: [['Potencia', '2¹', '2²', '2³', '2⁴'], ['Valor', 2, 4, 8, 16], ['Última cifra', '!2', '!4', '!8', '!6']] }] },
    { say: 'Seguimos: treinta y dos, sesenta y cuatro, ciento veintiocho, doscientos cincuenta y seis… ¡Las últimas cifras se repiten! Dos, cuatro, ocho, seis.', show: [{ t: 'tbl', k: 't', head: true, rows: [['Potencia', '2¹', '2²', '2³', '2⁴', '2⁵', '2⁶', '2⁷', '2⁸'], ['Valor', 2, 4, 8, 16, 32, 64, 128, 256], ['Última cifra', '!2', '!4', '!8', '!6', '!2', '!4', '!8', '!6']] }] },
    { clear: true, say: 'Es un ciclo de cuatro. Como los días de la semana, pero con cuatro casillas.', show: [{ t: 'row', items: ['!2', '!4', '!8', '!6', '🔁'], gap: 250 }] },
    { say: 'Cincuenta entre cuatro: doce vueltas completas, y sobran dos. Así que caemos en la segunda casilla del ciclo.', show: [{ t: 'eq', x: '50 = 4 × 12 + **2**' }, { t: 'row', items: ['2', '!4', '8', '6'] }] },
    { say: 'La segunda casilla es el cuatro. Dos elevado a cincuenta termina en cuatro. ¡Y es verdad: es más de mil billones, y acaba en seiscientos veinticuatro!', show: [{ t: 'ans', x: 'Termina en 4' }, { t: 'p', x: '2⁵⁰ = 1 125 899 906 842 62**4**' }] },
    { say: 'La idea clave: cuando algo se repite en ciclo, busca el ciclo y usa el resto de la división.', show: [{ t: 'idea', x: 'Busca el **ciclo** (2, 4, 8, 6) y usa el **resto**.' }] },
  ] },

{ id: 'libro', level: 3, emoji: '📖', title: 'Las cifras del libro', cat: 'Contar por grupos',
  q: 'Para numerar todas las páginas de un libro, empezando por la página 1, una imprenta ha usado **270 cifras** en total.\n(Por ejemplo, la página 25 usa 2 cifras: el 2 y el 5.)\n\n¿Cuántas **páginas** tiene el libro?',
  ask: '¿Cuántas páginas?', ph: 'Un número', ans: { num: 126 },
  traps: [{ v: 90, m: 'No todas las páginas usan 3 cifras: las primeras usan menos.' }, { v: 135, m: '¿Todas las páginas usan 2 cifras?' }, { v: 127, m: '¡Casi! Cuenta bien: si empiezas en la 100, ¿en qué página acaban 27 páginas?' }, { v: 27, m: 'Esas son las páginas de 3 cifras. ¿Cuántas hay en total?' }],
  hints: ['Agrupa las páginas según **cuántas cifras** usa cada número.',
    'Páginas 1 a 9: 1 cifra cada una. Páginas 10 a 99: 2 cifras cada una. Desde la 100: 3 cifras.',
    'Páginas 1–9 → 9 cifras. Páginas 10–99 → 90 páginas × 2 = 180 cifras. Ya llevas 189. ¿Cuántas cifras quedan?',
    'Quedan 270 − 189 = 81 cifras, y cada página desde la 100 usa 3: 81 : 3 = 27 páginas. Empiezan en la 100: ¡cuidado al contar la última!'],
  answer: '126 páginas', idea: 'Agrupa por número de cifras; al final, cuenta bien: 27 páginas desde la 100 llegan a la **126**, no a la 127.',
  steps: ['1–9: 9 páginas × 1 = **9** cifras.', '10–99: 90 páginas × 2 = **180** cifras. Total hasta la 99: **189**.', 'Quedan 270 − 189 = **81** cifras → 81 : 3 = **27** páginas de 3 cifras.', 'De la 100 a la **126** hay 27 páginas (126 − 100 + 1 = 27).'],
  film: [
    { clear: true, say: 'La imprenta ha gastado doscientas setenta cifras. No todas las páginas gastan lo mismo, así que hacemos grupos.', show: [{ t: 'h', x: '📖 270 cifras' }] },
    { say: 'Primer grupo: de la página uno a la nueve. Nueve páginas, una cifra cada una: nueve cifras.', show: [{ t: 'tbl', k: 't', head: true, rows: [['Páginas', 'Cuántas', 'Cifras cada una', 'Cifras'], ['1 – 9', 9, 1, '!9']] }] },
    { say: 'Segundo grupo: de la diez a la noventa y nueve. ¿Cuántas son? Noventa y nueve menos diez, más uno: noventa. Con dos cifras cada una: ciento ochenta.', show: [{ t: 'tbl', k: 't', head: true, rows: [['Páginas', 'Cuántas', 'Cifras cada una', 'Cifras'], ['1 – 9', 9, 1, 9], ['10 – 99', 90, 2, '!180']] }] },
    { say: 'Hasta la noventa y nueve llevamos ciento ochenta y nueve cifras. Nos quedan ochenta y una.', show: [{ t: 'eq', x: '270 − 189 = **81**' }] },
    { clear: true, say: 'Desde la página cien, cada página gasta tres cifras. Ochenta y una entre tres: veintisiete páginas.', show: [{ t: 'eq', x: '81 : 3 = **27** páginas' }] },
    { say: '¡Ahora la trampa! Veintisiete páginas desde la cien no acaban en la ciento veintisiete. La cien es la primera, la ciento uno la segunda… y la ciento veintiséis es la veintisiete.', show: [{ t: 'row', sm: true, items: ['!100', '101', '102', '…', '125', '!126'] }, { t: 'p', x: '100 es la 1.ª · 126 es la 27.ª' }] },
    { say: 'El libro tiene ciento veintiséis páginas.', show: [{ t: 'ans', x: '126 páginas' }] },
    { say: 'La idea clave: agrupar por número de cifras, y contar con cuidado dónde empieza y dónde acaba cada grupo.', show: [{ t: 'idea', x: '**Agrupa** por cifras y cuida el **principio y el final** de cada grupo.' }] },
  ] },

{ id: 'granja', level: 3, emoji: '🐔', title: 'Gallinas y conejos', cat: 'Suponer y corregir',
  q: 'En una granja hay **gallinas** 🐔 y **conejos** 🐰. En total cuentas **20 cabezas** y **56 patas**.\n\n¿Cuántos **conejos** hay?',
  ask: '¿Cuántos conejos?', ph: 'Un número', ans: { num: 8, also: [12, 20, 56] },
  traps: [{ v: 12, m: 'Ese número es de otro animal. ¿Y los conejos?' }, { v: 14, m: 'Comprueba las patas con tu respuesta.' }, { v: 16, m: '16 son las patas que faltan. ¿Cuántos conejos son?' }],
  why: '¿Cómo lo has averiguado?',
  hints: ['Cada animal tiene 1 cabeza. Las gallinas tienen **2 patas** y los conejos **4**.',
    'Imagina que **todos** fueran gallinas. ¿Cuántas patas habría?',
    '20 gallinas tendrían 40 patas. Pero hay 56: faltan 16. ¿Qué pasa con las patas si cambias una gallina por un conejo?',
    'Cada vez que cambias una gallina por un conejo, sumas **2 patas**. Para conseguir 16 patas más, ¿cuántos cambios haces?'],
  answer: '8 conejos (y 12 gallinas)', idea: '**Supón** algo fácil (todos son gallinas), mira cuánto **falta** y corrige.',
  steps: ['Supongamos que los 20 son gallinas → 20 × 2 = **40** patas.', 'Hay 56 → faltan 56 − 40 = **16** patas.', 'Cambiar una gallina por un conejo suma **2** patas → 16 : 2 = **8** conejos.', 'Comprobación: 12 gallinas × 2 + 8 conejos × 4 = 24 + 32 = 56 ✓.'],
  film: [
    { clear: true, say: 'Veinte cabezas y cincuenta y seis patas. ¿Cuántos conejos hay? Vamos a suponer algo fácil.', show: [{ t: 'p', x: '20 cabezas · 56 patas' }] },
    { say: 'Supongamos que los veinte animales son gallinas. Veinte por dos patas: cuarenta patas.', show: [{ t: 'row', k: 'r', sm: true, items: Array(20).fill('🐔'), gap: 50 }, { t: 'eq', k: 'e', x: '20 × 2 = **40** patas' }] },
    { say: 'Pero tenemos cincuenta y seis. Nos faltan dieciséis patas.', show: [{ t: 'eq', k: 'f', x: '56 − 40 = **16** patas que faltan' }] },
    { say: 'Si cambio una gallina por un conejo, las cabezas siguen siendo veinte, pero gano dos patas.', show: [{ t: 'row', k: 'r', sm: true, items: ['!🐰', ...Array(19).fill('🐔')] }, { t: 'eq', k: 'e', x: '🐔 → 🐰 = **+2** patas' }] },
    { say: 'Para ganar dieciséis patas, de dos en dos, hacen falta ocho cambios. Ocho conejos.', show: [{ t: 'row', k: 'r', sm: true, items: [...Array(8).fill('!🐰'), ...Array(12).fill('🐔')], gap: 60 }, { t: 'eq', k: 'f', x: '16 : 2 = **8** conejos' }] },
    { clear: true, say: 'Comprobamos: doce gallinas por dos, veinticuatro. Ocho conejos por cuatro, treinta y dos. Veinticuatro más treinta y dos: ¡cincuenta y seis!', show: [{ t: 'eq', x: '12 × 2 + 8 × 4 = 24 + 32 = 56 ✓' }, { t: 'ans', x: '8 conejos' }] },
    { say: 'La idea clave: supón algo fácil aunque sea falso, mira cuánto te equivocas y corrige poco a poco.', show: [{ t: 'idea', x: '**Supón** que todos son gallinas y **corrige** la diferencia.' }] },
  ] },

{ id: 'mentiras', level: 3, emoji: '🎭', title: '¿Quién dice la verdad?', cat: 'Lógica',
  q: 'Ana, Bea y Carlos dicen lo siguiente. Cada uno **o siempre dice la verdad, o siempre miente**.\n🗨️ **Ana**: «Bea miente».\n🗨️ **Bea**: «Carlos miente».\n🗨️ **Carlos**: «Ana y Bea mienten las dos».\n\n¿Quién o quiénes dicen la **verdad**?',
  ask: '¿Quién dice la verdad?', ph: 'Escribe solo el nombre o los nombres de quien dice la verdad', ans: { liars: true, text: ['bea', 'solo bea'], forbid: ['ana', 'carlos', 'nadie', 'ninguno', 'todos'] },
  traps: [{ v: 'carlos', m: 'Comprueba: si Carlos dice la verdad, Ana miente… entonces, ¿qué pasa con Bea? ¿Encaja?' }, { v: 'ana', m: 'Comprueba: si Ana dice la verdad, Bea miente… ¿y entonces Carlos? ¿Encaja con lo que dice Carlos?' }, { v: 'nadie', m: 'Si todos mintieran, lo que dice Carlos sería verdad. ¡Contradicción!' }],
  why: '¿Cómo has descubierto a los mentirosos?',
  hints: ['Haz una **suposición**: imagina que alguien dice la verdad y mira si todo encaja.',
    'Empieza por Carlos. Si Carlos dijera la verdad, Ana y Bea mentirían. ¿Encaja con lo que dice **Ana**?',
    'Si Ana mintiera, «Bea miente» sería falso: Bea diría la verdad. ¡Pero Carlos decía que Bea miente! Así que Carlos **no puede** decir la verdad.',
    'Carlos miente. Bea dice «Carlos miente»: eso es verdad. ¿Y Ana, que dice «Bea miente»?'],
  answer: 'Solo Bea', idea: '**Supón** y busca una **contradicción**: si una suposición choca consigo misma, es falsa.',
  steps: ['Supongamos que Carlos dice la verdad → Ana y Bea mienten.', 'Si Ana miente, «Bea miente» es falso → Bea dice la verdad. ¡Choca! → **Carlos miente**.', '¡Ojo! Si Carlos miente, eso **no** quiere decir que Ana y Bea digan las dos la verdad: basta con que **una** de las dos no mienta.', 'Carlos miente → lo que dice Bea («Carlos miente») es verdad → **Bea dice la verdad**.', 'Bea dice la verdad → «Bea miente» es falso → **Ana miente**. Comprobamos Carlos: «Ana y Bea mienten» es falso ✓.'],
  film: [
    { clear: true, say: 'Tres personas, tres frases. Cada una o siempre dice la verdad, o siempre miente.', show: [{ t: 'tbl', head: true, rows: [['', 'Dice…'], ['Ana', '«Bea miente»'], ['Bea', '«Carlos miente»'], ['Carlos', '«Ana y Bea mienten»']] }] },
    { clear: true, say: 'Hacemos una suposición: Carlos dice la verdad. Entonces Ana y Bea mienten.', show: [{ t: 'row', k: 'r', items: ['-Ana 🤥', '-Bea 🤥', '+Carlos 😇'] }, { t: 'p', k: 'p', x: 'Suposición: **Carlos dice la verdad**' }] },
    { say: 'Pero si Ana miente, su frase «Bea miente» es falsa. Así que Bea diría la verdad. ¡Y habíamos dicho que Bea miente! Contradicción.', show: [{ t: 'eq', x: 'Ana miente → «Bea miente» es falso → Bea 😇 ⚡ ¡choque!' }] },
    { clear: true, say: 'Cuando una suposición choca consigo misma, es falsa. Así que Carlos miente.', show: [{ t: 'row', k: 'r', items: ['Ana ❓', 'Bea ❓', '-Carlos 🤥'] }] },
    { say: 'Ojo con una trampa: si Carlos miente, no quiere decir que las dos digan la verdad. Basta con que una de ellas no mienta.', show: [{ t: 'p', x: 'Carlos miente ≠ «Ana y Bea dicen las dos la verdad»' }] },
    { say: 'Si Carlos miente, la frase de Bea, «Carlos miente», es verdad. ¡Bea dice la verdad!', show: [{ t: 'row', k: 'r', items: ['Ana ❓', '+Bea 😇', '-Carlos 🤥'] }] },
    { say: 'Y Ana dice «Bea miente», que es falso. Ana miente.', show: [{ t: 'row', k: 'r', items: ['-Ana 🤥', '+Bea 😇', '-Carlos 🤥'] }] },
    { say: 'Comprobamos a Carlos: dice que Ana y Bea mienten las dos. Es falso, porque Bea dice la verdad. ¡Encaja! Carlos miente, como habíamos visto.', show: [{ t: 'p', x: 'Carlos: «Ana y Bea mienten» → falso ✓' }, { t: 'ans', x: 'Solo Bea' }] },
    { say: 'La idea clave: supón algo, sigue las consecuencias, y si llegas a una contradicción, tu suposición era falsa.', show: [{ t: 'idea', x: '**Supón** y busca una **contradicción**.' }] },
  ] },

{ id: 'monedas', level: 3, emoji: '⚖️', title: 'La moneda falsa', cat: 'Estrategia',
  q: 'Tienes **9 monedas** que parecen iguales, pero **una es falsa y pesa un poco más**. Tienes una **balanza de dos platos** sin pesas: solo te dice qué lado pesa más, o si están iguales.\n\n¿Cuál es el **número mínimo de pesadas** que te asegura encontrar **siempre** la moneda falsa?',
  ask: '¿Cuántas pesadas?', ph: 'Un número', ans: { num: 2 },
  traps: [{ v: 3, m: 'Con 3 lo consigues… ¿y con menos? Prueba a hacer grupos de 3.' }, { v: 4, m: 'Se puede con menos: no peses las monedas de dos en dos.' }, { v: 1, m: 'Una pesada solo tiene 3 resultados: izquierda, derecha o iguales. ¿Bastan para 9 monedas?' }, { v: 8, m: 'Se puede con muchas menos. ¿Y si pones varias monedas en cada plato?' }, { v: 5, m: 'Se puede con menos. Prueba a poner varias monedas en cada plato.' }],
  why: '¿Cómo lo harías?',
  hints: ['Una balanza tiene **tres** resultados posibles, no dos: baja la izquierda, baja la derecha, o están iguales.',
    'No pongas las monedas de dos en dos. Prueba a hacer **3 grupos**.',
    'Haz 3 grupos de 3 monedas. Pon un grupo en cada plato y deja un grupo **fuera**. ¿Qué te dice la balanza?',
    'La primera pesada te dice en qué grupo de 3 está la falsa. Con esas 3 monedas: pon 1 en cada plato y deja 1 fuera…'],
  answer: '2 pesadas', idea: 'Aprovecha los **tres resultados** de la balanza: divide siempre en **3 grupos**.',
  steps: ['Grupos A, B, C de 3 monedas. Pesada 1: A contra B.', 'Si baja A → está en A. Si baja B → en B. Si están iguales → en **C**, la que estaba fuera.', 'Pesada 2: de las 3 sospechosas, una en cada plato y una fuera. Mismo razonamiento → ¡encontrada!', 'Con 1 pesada no basta: solo hay 3 resultados posibles y 9 monedas sospechosas. Mínimo: **2**.'],
  film: [
    { clear: true, say: 'Nueve monedas, una falsa que pesa más. Lo normal sería pesar de dos en dos… pero eso puede llevar cuatro pesadas.', show: [{ t: 'row', items: ['1', '2', '3', '4', '5', '6', '7', '8', '9'].map(n => '#ffd43b|' + n), gap: 80 }] },
    { say: 'El secreto: una balanza tiene tres respuestas, no dos. Baja la izquierda, baja la derecha… o se queda igual. ¡Usemos las tres!', show: [{ t: 'p', x: '⬅️ baja la izquierda · ➡️ baja la derecha · ⚖️ iguales' }] },
    { clear: true, say: 'Hacemos tres grupos de tres. Uno en cada plato, y el tercero fuera.', show: [{ t: 'svg', k: 's', vb: '0 0 600 380', h: '80%', x: scale(['1', '2', '3'], ['4', '5', '6'], 0, ['7', '8', '9']) }] },
    { say: 'Si baja la izquierda, la falsa está en la izquierda. Si baja la derecha, en la derecha. Y si se queda igual, ¡está en el grupo de fuera!', show: [{ t: 'svg', k: 's', vb: '0 0 600 380', h: '80%', x: scale(['1', '2', '3'], ['4', '5', '6'], -1, ['7', '8', '9']) }] },
    { clear: true, say: 'Con una pesada ya sabemos en qué grupo de tres está. Ahora, con esas tres, hacemos lo mismo: una en cada plato y una fuera.', show: [{ t: 'svg', k: 's', vb: '0 0 600 380', h: '80%', x: scale(['1'], ['2'], 0, ['3']) }] },
    { say: 'Si baja un lado, esa es la falsa. Si se quedan iguales, es la de fuera. ¡Encontrada en dos pesadas!', show: [{ t: 'svg', k: 's', vb: '0 0 600 380', h: '66%', x: scale(['1'], ['2'], 1, ['3']) }, { t: 'ans', x: '2 pesadas' }] },
    { clear: true, say: '¿Y con una sola pesada? Imposible: una pesada solo tiene tres respuestas posibles, y hay nueve monedas sospechosas. Dos pesadas dan tres por tres, nueve respuestas. ¡Justo!', show: [{ t: 'eq', x: '1 pesada → 3 respuestas · 2 pesadas → 3 × 3 = **9**' }] },
    { say: 'La idea clave: aprovecha las tres respuestas de la balanza y divide siempre en tres grupos.', show: [{ t: 'idea', x: 'La balanza tiene **3 respuestas** → divide en **3 grupos**.' }] },
  ] },

{ id: 'capicuas', level: 3, emoji: '🔁', title: 'Números capicúa', cat: 'Contar posibilidades',
  q: 'Un número es **capicúa** si se lee igual de izquierda a derecha que de derecha a izquierda, como **434** o **707**.\n\n¿Cuántos números **capicúa de tres cifras** hay?',
  ask: '¿Cuántos hay?', ph: 'Un número', ans: { num: 90 },
  traps: [{ v: 100, m: '¿Puede un número de tres cifras empezar por 0?' }, { v: 81, m: '¿La cifra del medio puede ser 0? Piensa en el 404.' }, { v: 9, m: 'Para cada primera cifra hay muchos capicúas: 101, 111, 121…' }, { v: 10, m: 'Solo empezando por 1 ya hay 10: 101, 111, … 191. ¿Y empezando por 2?' }, { v: 900, m: 'Esos son todos los números de tres cifras. ¿Cuántos son capicúa?' }],
  hints: ['Un capicúa de tres cifras tiene la forma **A B A**. ¿Qué cifras puedes **elegir** libremente?',
    'La última cifra **no** la eliges: tiene que ser igual a la primera. Solo eliges la primera y la del medio.',
    'La primera cifra puede ser del 1 al 9 (no puede ser 0). La del medio, del 0 al 9.',
    'Para cada primera cifra (9 opciones) hay 10 cifras del medio posibles. Multiplica.'],
  answer: '90', idea: 'Cuenta **las decisiones**: 9 opciones para la primera × 10 para la del medio; la última viene **gratis**.',
  steps: ['Forma **A B A**: solo se eligen A y B.', 'A: del 1 al 9 → **9** opciones (un número no empieza por 0).', 'B: del 0 al 9 → **10** opciones.', '9 × 10 = **90** capicúas (101, 111, …, 989, 999).'],
  film: [
    { clear: true, say: 'Un capicúa de tres cifras se lee igual al derecho y al revés. Como cuatrocientos treinta y cuatro.', show: [{ t: 'row', items: ['!4', '3', '!4'] }, { t: 'p', x: '¡La primera y la última son iguales!' }] },
    { say: 'Así que tiene la forma letra A, letra B, letra A. Para fabricar uno, solo tomamos dos decisiones: la primera cifra, y la del medio. La última viene gratis.', show: [{ t: 'row', items: ['!A', '!B', '+A'] }, { t: 'p', x: 'Eliges **A** y **B** · la última **A** viene gratis 🎁' }] },
    { clear: true, say: 'La primera cifra: del uno al nueve. No puede ser cero, porque entonces no sería de tres cifras. Nueve opciones.', show: [{ t: 'row', label: 'A:', sm: true, items: R(1, 9), gap: 60 }, { t: 'eq', k: 'a', x: 'A → **9** opciones' }] },
    { say: 'La del medio sí puede ser cero, como en cuatrocientos cuatro. Diez opciones, del cero al nueve.', show: [{ t: 'row', label: 'B:', sm: true, items: R(0, 9), gap: 60 }, { t: 'eq', k: 'b', x: 'B → **10** opciones' }] },
    { clear: true, say: 'Con el uno delante hay diez: ciento uno, ciento once, ciento veintiuno… hasta ciento noventa y uno. Con el dos, otros diez. Y así nueve veces.', show: [{ t: 'row', sm: true, items: [101, 111, 121, 131, 141, 151, 161, 171, 181, 191], gap: 60 }, { t: 'eq', x: '9 × 10 = 90' }] },
    { say: 'Noventa capicúas de tres cifras.', show: [{ t: 'ans', x: '90' }] },
    { say: 'La idea clave: para contar, cuenta las decisiones que tomas, y multiplica las opciones de cada una.', show: [{ t: 'idea', x: 'Cuenta las **decisiones** y **multiplica** las opciones.' }] },
  ] },

// ===================== NIVEL 4 · Maestro de Olimpiadas =====================
{ id: 'taquillas', level: 4, emoji: '🚪', title: 'Las 100 taquillas', cat: 'Divisores y cuadrados',
  q: 'En un colegio hay **100 taquillas cerradas**, numeradas del 1 al 100, y **100 alumnos**.\n• El alumno 1 **abre** todas.\n• El alumno 2 cambia las taquillas de la tabla del 2 (la 2, la 4, la 6…): si está abierta la cierra, si está cerrada la abre.\n• El alumno 3 cambia las de la tabla del 3 (la 3, la 6, la 9…), y así sucesivamente, hasta el alumno 100.\n\nAl final, ¿cuántas taquillas quedan **abiertas**?',
  ask: '¿Cuántas quedan abiertas?', ph: 'Un número', ans: { num: 10, also: [1, 4, 9, 16, 25, 36, 49, 64, 81, 100] },
  traps: [{ v: 50, m: 'No es la mitad: cada taquilla se toca un número diferente de veces. Prueba solo con las 10 primeras.' }, { v: 0, m: 'Prueba con las 10 primeras: ¿la taquilla 1 se cierra alguna vez?' }, { v: 1, m: 'Te preguntamos <b>cuántas</b> quedan abiertas: escribe un solo número. (Y si te sale 1, prueba con las 10 primeras: ¿solo queda abierta una?)' }, { v: 25, m: 'Prueba con las 10 primeras: ¿cuáles quedan abiertas? ¿Ves algo especial en esos números?' }],
  why: '¿Por qué esas y no otras?',
  hints: ['Haz la prueba solo con las taquillas **1 a 10** y apunta cuáles quedan abiertas.',
    'A cada taquilla la tocan los alumnos cuyo número la **divide exactamente** (sus **divisores**). La 6 la tocan los alumnos 1, 2, 3 y 6, porque 6 : 1, 6 : 2, 6 : 3 y 6 : 6 son divisiones exactas.',
    'Si se toca un número **par** de veces, acaba cerrada; si es **impar**, abierta. ¿Qué números tienen un número impar de divisores?',
    'Los divisores van en **parejas** (1 × 6, 2 × 3)… salvo cuando la pareja es el mismo número, como 3 × 3 = 9. Las abiertas son 1, 4, 9, 16… ¿cuántas hay hasta 100?'],
  answer: '10 taquillas: 1, 4, 9, 16, 25, 36, 49, 64, 81 y 100', idea: 'Los divisores van **en parejas**; solo los **cuadrados** (como 3 × 3 = 9) tienen uno suelto → número impar de cambios → abierta.',
  steps: ['A cada taquilla la toca cada alumno cuyo número la divide exactamente (sus **divisores**).', 'Los divisores van en parejas: 12 → (1, 12), (2, 6), (3, 4) → 6 divisores, **par** → cerrada.', 'En los **cuadrados** una pareja es doble: 16 → (1, 16), (2, 8), **(4, 4)** → 5 divisores, **impar** → abierta.', 'Cuadrados hasta 100: 1², 2², …, 10² → **10** taquillas.'],
  film: [
    { clear: true, say: 'Cien taquillas y cien alumnos. Es mucho para hacerlo a mano. Probemos primero con las diez primeras.', show: [{ t: 'h', x: '🚪 Las taquillas 1 a 10' }, { t: 'grid', k: 'g', n: 10, cols: 10 }] },
    { say: 'La taquilla seis la tocan los alumnos uno, dos, tres y seis: los divisores de seis. Abre, cierra, abre, cierra. Cuatro veces: acaba cerrada.', show: [{ t: 'eq', k: 'e', x: '6 → alumnos 1, 2, 3, 6 → **4** veces → cerrada 🔒' }] },
    { say: 'La taquilla nueve la tocan el uno, el tres y el nueve. Tres veces: abre, cierra, abre. ¡Abierta!', show: [{ t: 'eq', k: 'e', x: '9 → alumnos 1, 3, 9 → **3** veces → abierta 🔓' }] },
    { say: 'Si lo hacemos con las diez, quedan abiertas la uno, la cuatro y la nueve. ¿Te suenan? ¡Uno por uno, dos por dos, tres por tres!', show: [{ t: 'grid', k: 'g', n: 10, cols: 10, hl: [1, 4, 9] }, { t: 'eq', k: 'e', x: '1 = 1 × 1 · 4 = 2 × 2 · 9 = 3 × 3' }] },
    { clear: true, say: '¿Por qué? Los divisores van en parejas. Doce: uno por doce, dos por seis, tres por cuatro. Seis divisores, un número par. Cerrada.', show: [{ t: 'eq', x: '12 = 1 × 12 = 2 × 6 = 3 × 4 → **6** divisores 🔒' }] },
    { say: 'Pero dieciséis: uno por dieciséis, dos por ocho… y cuatro por cuatro. ¡El cuatro está solo! Cinco divisores, número impar. Abierta.', show: [{ t: 'eq', x: '16 = 1 × 16 = 2 × 8 = **4 × 4** → **5** divisores 🔓' }] },
    { clear: true, say: 'Así que solo quedan abiertas las taquillas que son cuadrados: uno, cuatro, nueve, dieciséis… hasta cien, que es diez por diez.', show: [{ t: 'grid', n: 100, cols: 10, hl: [1, 4, 9, 16, 25, 36, 49, 64, 81, 100], stagger: 4 }] },
    { say: 'Diez taquillas abiertas.', show: [{ t: 'ans', x: '10 taquillas' }] },
    { clear: true, say: 'La idea clave: los divisores van en parejas, menos en los cuadrados. Y el truco de detective: probar primero con un caso pequeño y buscar el patrón.', show: [{ t: 'ans', x: '10 taquillas' }, { t: 'idea', x: 'Divisores **en parejas** → solo los **cuadrados** tienen uno suelto.' }] },
  ] },

{ id: 'ceros', qSay: 'Multiplicas todos los números del uno al treinta: uno por dos por tres por cuatro, y así hasta veintinueve por treinta. El resultado es un número gigante. ¿En cuántos ceros termina?', level: 4, emoji: '0️⃣', title: '¿Cuántos ceros al final?', cat: 'Descomponer en factores',
  q: 'Multiplicas todos los números del 1 al 30:\n**1 × 2 × 3 × 4 × … × 29 × 30**\n\nEl resultado es un número gigante. ¿En **cuántos ceros** termina?',
  ask: '¿Cuántos ceros?', ph: 'Un número', ans: { num: 7 },
  traps: [{ v: 3, m: 'No cuentes solo el 10, el 20 y el 30. ¿Qué otra multiplicación da un 0 al final? Piensa en 4 × 5.' }, { v: 6, m: '¡Casi! Hay un número que esconde <b>dos</b> cincos.' }, { v: 4, m: 'Busca todos los números que llevan un 5 dentro (multiplicando).' }, { v: 15, m: 'Los doses sobran: lo que limita son los cincos.' }],
  why: '¿Cómo los has contado?',
  hints: ['Un cero al final aparece al multiplicar por **10**. ¿Y 10 es…? **2 × 5**.',
    'Doses hay muchísimos (todos los pares). Lo difícil es encontrar **cincos**. Cada pareja 2 × 5 da un cero.',
    'Busca en la tabla del 5 hasta el 30: 5, 10, 15, 20, 25, 30. Cada uno aporta un 5… ¿todos aportan solo uno?',
    '25 = 5 × 5: ¡aporta **dos** cincos! Cuenta: 5, 10, 15, 20 y 30 dan uno cada uno, y 25 da dos.'],
  answer: '7 ceros', idea: 'Cada cero es una pareja **2 × 5**. Como sobran doses, cuenta los **cincos**… ¡y el 25 tiene dos!',
  steps: ['Cada cero final sale de un **10 = 2 × 5**.', 'Hay doses de sobra (2, 4, 6, 8…), así que cuentan los **cincos**.', '5, 10, 15, 20, 30 → un 5 cada uno = **5**. 25 = 5 × 5 → **2**.', 'Total: 5 + 2 = **7** ceros. (El resultado es 265 252 859 812 191 058 636 308 48**0 000 000**.)'],
  film: [
    { clear: true, say: 'Multiplicamos del uno al treinta. ¿En cuántos ceros termina? Muchos dirían tres, por el diez, el veinte y el treinta. ¡Pero hay ceros escondidos!', show: [{ t: 'h', x: '1 × 2 × 3 × … × 30' }, { t: 'p', x: '¿Solo el 10, el 20 y el 30? 🤔' }] },
    { say: 'Por ejemplo, cuatro por cinco son veinte. ¡Un cero! Y no hay ningún diez a la vista.', show: [{ t: 'eq', x: '4 × 5 = 2**0**' }] },
    { say: 'Cada cero al final sale de multiplicar por diez. Y diez es dos por cinco. Así que contamos parejas de dos y cinco.', show: [{ t: 'eq', x: '10 = **2 × 5**' }] },
    { clear: true, say: 'Doses hay muchísimos: cada número par tiene al menos uno. Los que escasean son los cincos. Busquémoslos.', show: [{ t: 'grid', k: 'g', n: 30, cols: 10, hl2: R(2, 30, 2) }, { t: 'p', k: 'p', x: '🟦 con un 2 dentro: ¡muchísimos!' }] },
    { say: 'Los números de la tabla del cinco: cinco, diez, quince, veinte, veinticinco y treinta.', show: [{ t: 'grid', k: 'g', n: 30, cols: 10, hl: R(5, 30, 5) }, { t: 'p', k: 'p', x: '🟨 con un 5 dentro: 5, 10, 15, 20, 25, 30' }] },
    { say: '¡Pero cuidado! Veinticinco es cinco por cinco. Esconde dos cincos.', show: [{ t: 'eq', x: '25 = **5 × 5**' }] },
    { clear: true, say: 'Cinco cincos de los demás, más dos del veinticinco: siete cincos. Cada uno se empareja con un dos, y hace un cero.', show: [{ t: 'row', items: ['5 → 5', '10 → 5', '15 → 5', '20 → 5', '!25 → 5 × 5', '30 → 5'], gap: 150 }, { t: 'eq', x: '5 + 2 = **7**' }] },
    { say: 'Siete ceros.', show: [{ t: 'ans', x: '7 ceros' }] },
    { say: 'La idea clave: descomponer. Un cero es un dos por un cinco, y hay que contar lo que más escasea, los cincos.', show: [{ t: 'idea', x: 'Cero = **2 × 5**. Cuenta lo que escasea: los **cincos**.' }] },
  ] },

{ id: 'pirata', level: 4, emoji: '🏴‍☠️', title: 'El tesoro del pirata', cat: 'Restos',
  q: 'Un pirata cuenta sus monedas de oro.\n• Si las reparte en grupos de **3**, le **sobran 2**.\n• En grupos de **4**, le **sobran 3**.\n• En grupos de **5**, le **sobran 4**.\n\n¿Cuál es el **menor número** de monedas que puede tener?',
  ask: '¿Cuántas monedas?', ph: 'Un número', ans: { num: 59 },
  traps: [{ v: 60, m: 'Con 60 no sobra nada en ningún grupo. ¡Pero estás muy cerca!' }, { v: 119, m: 'Funciona… pero ¿es el <b>menor</b>?' }, { v: 61, m: 'Con 61 sobra 1 en cada grupo. ¡Muy cerca!' }, { v: 11, m: 'Comprueba con grupos de 4: 11 = 4 × 2 + 3 ✓… ¿y con grupos de 5?' }],
  why: '¿Cuál ha sido el truco?',
  hints: ['Fíjate en los restos: siempre sobra **uno menos** que el tamaño del grupo.',
    'Si al pirata le dieras **1 moneda más**, ¿qué pasaría con los restos?',
    'Con 1 moneda más, los repartos en grupos de 3, de 4 y de 5 saldrían **exactos**. Busca un número que se pueda dividir exactamente entre 3, entre 4 y entre 5.',
    'Los que se dividen exactamente entre 4 y entre 5 son 20, 40, 60, 80… ¿Cuál es el primero que también se divide entre 3? Recuerda: ese número es **con** la moneda extra.'],
  answer: '59 monedas', idea: 'Mira lo que **falta** en vez de lo que **sobra**: con una moneda más, todo sale exacto.',
  steps: ['Siempre sobra uno menos que el grupo → con **1 moneda más** no sobraría nada.', 'Monedas + 1 se divide exactamente entre 3, 4 y 5. Probando 20, 40, 60… el primero que vale es **60**.', 'Monedas = 60 − 1 = **59**.', 'Comprobación: 59 = 3 × 19 + 2 = 4 × 14 + 3 = 5 × 11 + 4 ✓.'],
  film: [
    { clear: true, say: 'El pirata reparte sus monedas en grupos de tres, de cuatro y de cinco, y siempre le sobran algunas.', show: [{ t: 'tbl', head: true, rows: [['Grupos de', 'Sobran'], [3, 2], [4, 3], [5, 4]] }] },
    { say: 'Fíjate en algo curioso: siempre sobra justo una menos que el tamaño del grupo. A cada reparto le falta solo una moneda para salir exacto.', show: [{ t: 'p', x: 'Sobran 2 de 3 · 3 de 4 · 4 de 5 → ¡siempre **falta 1**!' }] },
    { clear: true, say: 'Así que, si le regalamos una moneda más al pirata, todos los repartos salen exactos.', show: [{ t: 'eq', x: 'monedas **+ 1** → exacto en grupos de 3, 4 y 5' }] },
    { say: 'Buscamos el menor número que se pueda dividir exactamente entre tres, entre cuatro y entre cinco. Los que salen exactos con cuatro y con cinco son veinte, cuarenta, sesenta… El veinte y el cuarenta no se dividen entre tres. ¡El sesenta sí!', show: [{ t: 'p', x: 'Exactos entre 4 y entre 5: 20 · 40 · 60 · 80…' }, { t: 'eq', x: '20 ✗ · 40 ✗ · **60** ✓ (60 : 3 = 20)' }] },
    { say: 'Sesenta es con la moneda regalada. Se la quitamos: cincuenta y nueve.', show: [{ t: 'eq', x: '60 − 1 = **59**' }] },
    { clear: true, say: 'Comprobamos. Cincuenta y nueve entre tres: diecinueve, y sobran dos. Entre cuatro: catorce, y sobran tres. Entre cinco: once, y sobran cuatro. ¡Perfecto!', show: [{ t: 'eq', x: '59 = 3 × 19 + **2**' }, { t: 'eq', x: '59 = 4 × 14 + **3**' }, { t: 'eq', x: '59 = 5 × 11 + **4**' }] },
    { say: 'Cincuenta y nueve monedas.', show: [{ t: 'ans', x: '59 monedas' }] },
    { say: 'La idea clave: a veces es más fácil mirar lo que falta que lo que sobra.', show: [{ t: 'idea', x: 'Mira lo que **falta** (1 moneda), no lo que sobra.' }] },
  ] },

{ id: 'escalera', qSay: 'Lucas sube una escalera de ocho escalones. En cada paso puede subir un escalón, o dos escalones de golpe. ¿De cuántas formas distintas puede subir la escalera? Por ejemplo, uno, dos, uno, dos, dos es una forma, y dos, dos, dos, dos es otra. Ojo: el orden importa. Empezar con uno y luego dos es distinto de empezar con dos y luego uno.', level: 4, emoji: '🪜', title: 'Subiendo la escalera', cat: 'Construir paso a paso',
  q: 'Lucas sube una escalera de **8 escalones**. En cada paso puede subir **1 escalón** o **2 escalones** de golpe.\n\n¿De cuántas **formas distintas** puede subir la escalera?\n(Por ejemplo, 1 + 2 + 1 + 2 + 2 es una forma, y 2 + 2 + 2 + 2 es otra. ¡El **orden** importa: 1 + 2 + … y 2 + 1 + … son formas **distintas**!)',
  ask: '¿Cuántas formas?', ph: 'Un número', ans: { num: 34 },
  traps: [{ v: 21, m: 'Revisa tu tabla: ¿has llegado hasta el escalón 8, ni uno más ni uno menos?' }, { v: 55, m: 'Revisa tu tabla: ¿has llegado hasta el escalón 8, ni uno más ni uno menos?' }, { v: 5, m: '¿Has contado 1 + 2 y 2 + 1 como la misma forma? Aquí el orden importa: son formas distintas.' }, { v: 16, m: 'Prueba con escaleras pequeñas (1, 2, 3, 4 escalones) y busca el patrón.' }, { v: 8, m: 'Prueba con escaleras pequeñas (1, 2, 3, 4 escalones) y busca el patrón.' }],
  why: '¿Qué patrón has encontrado?',
  hints: ['8 escalones son muchos. Empieza con escaleras **pequeñas**: ¿cuántas formas hay con 1 escalón? ¿Y con 2? ¿Y con 3?',
    '1 escalón: 1 forma. 2 escalones: 2 formas (1+1, 2). 3 escalones: 3 formas (1+1+1, 1+2, 2+1). 4 escalones: 5 formas.',
    'Para llegar al escalón 4, tu **último paso** fue desde el 3 (paso de 1) o desde el 2 (paso de 2). Así que las formas de llegar al 4 = las formas de llegar al 3 + las formas de llegar al 2.',
    'Cada número es la **suma de los dos anteriores**: 1, 2, 3, 5, 8, … Sigue hasta el escalón 8.'],
  answer: '34 formas', idea: 'Para llegar a un escalón vienes del **anterior** o del de **dos antes**: suma sus formas. ¡Son los números de **Fibonacci**!',
  steps: ['Escalones 1, 2, 3, 4 → 1, 2, 3, 5 formas.', 'A un escalón llegas o desde el escalón de justo debajo (paso de 1) o desde dos más abajo (paso de 2).', 'Así que las formas de un escalón = las formas del de debajo + las formas del de dos más abajo.', '1, 2, 3, 5, 8, 13, 21, **34** → 8 escalones: **34** formas.'],
  film: [
    { clear: true, say: 'Ocho escalones, pasos de uno o de dos. Contarlas todas a mano es un lío. El estratega empieza por escaleras pequeñas.', show: [{ t: 'svg', vb: '-10 -30 530 340', h: '58%', x: stairs(8, [1, 2, 1, 2, 2]) }, { t: 'p', x: '1 + 2 + 1 + 2 + 2' }] },
    { clear: true, say: 'Un escalón: una forma. Dos escalones: dos formas, uno más uno, o dos. Tres escalones: tres formas.', show: [{ t: 'tbl', k: 't', head: true, rows: [['Escalones', 1, 2, 3], ['Formas', 1, 2, 3], ['¿Cuáles?', '1', '1+1 · 2', '1+1+1 · 1+2 · 2+1']] }] },
    { say: 'Cuatro escalones: cinco formas. Uno, dos, tres, cinco… ¿Ves el patrón?', show: [{ t: 'tbl', k: 't', head: true, rows: [['Escalones', 1, 2, 3, 4], ['Formas', 1, 2, 3, '!5']] }] },
    { clear: true, say: 'Piensa en el último paso. Para llegar al escalón cuatro, o vienes del tres con un paso corto, o vienes del dos con un paso largo.', show: [{ t: 'svg', vb: '0 140 280 170', h: '40%', x: stairs(4, [1, 1, 2]) }, { t: 'eq', x: 'formas(4) = formas(3) + formas(2) = 3 + 2 = **5**' }] },
    { clear: true, say: 'Así que cada número es la suma de los dos anteriores. Tres más cinco, ocho. Cinco más ocho, trece. Ocho más trece, veintiuno. Trece más veintiuno… ¡treinta y cuatro!', show: [{ t: 'row', items: [1, 2, 3, 5, 8, 13, 21, '!34'], gap: 300 }] },
    { say: 'Treinta y cuatro formas de subir ocho escalones.', show: [{ t: 'ans', x: '34 formas' }] },
    { say: 'Estos números se llaman números de Fibonacci, y aparecen en las piñas, en los girasoles… y en las escaleras. La idea clave: construir la respuesta grande a partir de las pequeñas.', show: [{ t: 'idea', x: 'Construye **paso a paso**: cada número es la **suma de los dos anteriores**.' }] },
  ] },

{ id: 'abcd', qSay: 'Cada letra es una cifra. A B C D, multiplicado por cuatro, es igual a D C B A. Es decir: un número de cuatro cifras, multiplicado por cuatro, da el mismo número al revés. ¿Qué número es A B C D?', level: 4, emoji: '🔤', title: 'El número que se da la vuelta', cat: 'Cifras escondidas',
  q: 'Cada letra es una cifra:\n\n**A B C D × 4 = D C B A**\n\nEs decir: un número de 4 cifras, multiplicado por 4, da **el mismo número al revés**. ¿Qué número es **ABCD**?',
  ask: '¿Qué número es ABCD?', ph: 'Un número de 4 cifras', ans: { num: 2178 },
  traps: [{ v: 8712, m: 'Ese es <b>DCBA</b>, el resultado. ¿Cuál es ABCD?' }, { v: 2128, m: 'Comprueba: 2128 × 4 = ?' }],
  why: '¿Por dónde has empezado?',
  hints: ['Empieza por la primera cifra, **A**. Si ABCD × 4 sigue teniendo solo 4 cifras, A no puede ser muy grande.',
    'A solo puede ser 1 o 2 (con 3, ya 3000 × 4 = 12 000 tiene 5 cifras). Además, A es la **última cifra** de D × 4… así que A es **par**.',
    'A = 2. Entonces D × 4 termina en 2 → D es 3 u 8. Pero DCBA es por lo menos 2000 × 4 = 8000 → **D = 8**.',
    '2BC8 × 4 = 8CB2. Para no pasar de 8999, B tiene que ser 0, 1 o 2. Y 8 × 4 = 32 lleva 3: C × 4 + 3 termina en B, que es **impar** → B = 1. Busca C.'],
  answer: '2178', idea: 'Empieza por las **puntas** (A y D) y usa las **llevadas**: cada cifra te da una pista para la siguiente.',
  steps: ['ABCD × 4 tiene 4 cifras → A es 1 o 2. A es la última cifra de D × 4 → par → **A = 2**.', 'D × 4 termina en 2 → D = 3 u 8; DCBA ≥ 8000 → **D = 8**.', '8 × 4 = 32: se escribe 2 y **se lleva 3**. C × 4 + 3 es impar → B impar; y B × 4 no puede llevar nada → **B = 1**.', 'C × 4 + 3 termina en 1 → C × 4 termina en 8 → C = 2 o 7. Probando: 2128 × 4 = 8512 ✗, **2178 × 4 = 8712 ✓**.'],
  film: [
    { clear: true, say: 'Un número de cuatro cifras que, multiplicado por cuatro, se da la vuelta. Parece magia. Vamos cifra a cifra, empezando por las puntas.', show: [{ t: 'row', k: 'top', items: ['A', 'B', 'C', 'D'] }, { t: 'p', x: '× 4 =' }, { t: 'row', k: 'bot', items: ['D', 'C', 'B', 'A'] }] },
    { say: 'Primero, la cifra A. Si la A fuera tres o más, al multiplicar por cuatro tendríamos cinco cifras. Así que la A es uno o dos.', show: [{ t: 'eq', k: 'e', x: '3000 × 4 = 12 000 → ¡5 cifras! → A = 1 o 2' }] },
    { say: 'Pero la A también es la última cifra del resultado: la última cifra de D por cuatro. Y cualquier número por cuatro es par. ¡La A es dos!', show: [{ t: 'row', k: 'top', items: ['!2', 'B', 'C', 'D'] }, { t: 'row', k: 'bot', items: ['D', 'C', 'B', '!2'] }, { t: 'eq', k: 'e', x: 'A = **2**' }] },
    { say: 'Ahora la D. D por cuatro termina en dos: la D es tres u ocho. Pero el resultado es al menos dos mil por cuatro, ocho mil. Así que la D es ocho.', show: [{ t: 'row', k: 'top', items: ['2', 'B', 'C', '!8'] }, { t: 'row', k: 'bot', items: ['!8', 'C', 'B', '2'] }, { t: 'eq', k: 'e', x: 'D = **8**' }] },
    { say: 'Ocho por cuatro, treinta y dos: escribimos dos y nos llevamos tres. Además, el resultado empieza por ocho y no puede pasar de ocho mil novecientos noventa y nueve, así que B por cuatro no puede llevarse nada: B es cero, uno o dos.', show: [{ t: 'eq', k: 'e', x: '8 × 4 = 3**2** → me llevo **3** · B ≤ 2' }] },
    { say: 'Y C por cuatro más tres siempre es impar, y termina en B. Así que B es impar: ¡B es uno!', show: [{ t: 'row', k: 'top', items: ['2', '!1', 'C', '8'] }, { t: 'row', k: 'bot', items: ['8', 'C', '!1', '2'] }, { t: 'eq', k: 'e', x: 'B = **1**' }] },
    { say: 'Por último, C por cuatro más tres termina en uno. Entonces C por cuatro termina en ocho: C es dos o siete. Probamos: dos mil ciento veintiocho por cuatro no funciona. ¡Dos mil ciento setenta y ocho por cuatro es ocho mil setecientos doce!', show: [{ t: 'row', k: 'top', items: ['2', '1', '!7', '8'] }, { t: 'row', k: 'bot', items: ['8', '!7', '1', '2'] }, { t: 'eq', k: 'e', x: '2178 × 4 = 8712 ✓' }] },
    { clear: true, say: 'El número es dos mil ciento setenta y ocho.', show: [{ t: 'ans', x: '2178' }] },
    { say: 'La idea clave: empieza por donde hay menos posibilidades, las puntas, y usa las llevadas como pistas.', show: [{ t: 'idea', x: 'Empieza por las **puntas** y usa las **llevadas** como pistas.' }] },
  ] },

{ id: 'impares', qSay: 'Mira estas sumas de números impares. Uno es uno. Uno más tres es cuatro. Uno más tres más cinco es nueve. Uno más tres más cinco más siete es dieciséis. ¿Cuánto es uno más tres más cinco más siete, y así hasta noventa y siete más noventa y nueve?', level: 4, emoji: '🔲', title: 'La suma de los impares', cat: 'Ver con dibujos',
  q: 'Mira estas sumas de números impares:\n1 = 1\n1 + 3 = 4\n1 + 3 + 5 = 9\n1 + 3 + 5 + 7 = 16\n\n¿Cuánto es **1 + 3 + 5 + 7 + … + 97 + 99**?',
  ask: '¿Cuánto da la suma?', ph: 'Un número', ans: { num: 2500 },
  traps: [{ v: 5000, m: 'Revisa: ¿cuántos números impares hay entre 1 y 99?' }, { v: 9801, m: 'Ese es 99 × 99. ¿Cuántos números estás sumando de verdad?' }, { v: 2401, m: 'Ese es 49 × 49. ¿Cuántos impares hay del 1 al 99?' }, { v: 2550, m: 'Revisa: ¿cuántos números impares hay entre 1 y 99?' }, { v: 2450, m: 'Revisa: ¿cuántos números impares hay entre 1 y 99?' }],
  why: '¿Por qué funciona el patrón?',
  hints: ['Mira los resultados: 1, 4, 9, 16… ¿te suenan? Piensa en las **potencias**.',
    '1 = 1², 4 = 2², 9 = 3², 16 = 4². ¿Qué relación hay con **cuántos** números sumas?',
    'Sumando los primeros 4 impares sale 4 × 4. Sumando los primeros 5 impares sale 5 × 5. ¿**Cuántos** impares hay del 1 al 99?',
    'Del 1 al 99 hay **50** impares (la mitad de 100). Calcula 50².'],
  answer: '2500', idea: 'Cada impar añade una **«L»** alrededor del cuadrado: 4 impares forman un cuadrado de 4 × 4, 50 impares uno de **50 × 50**.',
  steps: ['1 = 1 × 1, 1 + 3 = 2 × 2, 1 + 3 + 5 = 3 × 3… → sumando los primeros impares sale **tantas veces tantas** como impares sumas.', '¿Por qué? Cada impar es una «L» que agranda el cuadrado en una fila y una columna.', 'Del 1 al 99 hay **50** impares.', '50 × 50 = **2500**.', 'Otra forma, como Gauss: 1 + 99 = 100, 3 + 97 = 100… 25 parejas de 100 = **2500**.'],
  film: [
    { clear: true, say: 'Uno. Uno más tres, cuatro. Uno más tres más cinco, nueve. Uno, cuatro, nueve, dieciséis… ¡son cuadrados! Pero ¿por qué?', show: [{ t: 'eq', x: '1 = 1² · 1 + 3 = 2² · 1 + 3 + 5 = 3² · 1 + 3 + 5 + 7 = 4²' }] },
    { clear: true, say: 'Dibujémoslo. El uno es un cuadradito.', show: [{ t: 'svg', k: 's', vb: '0 0 240 240', h: '62%', x: odd(1) }, { t: 'eq', k: 'e', x: '1 = **1 × 1**' }] },
    { say: 'El tres es una L de tres cuadraditos que rodea al primero. ¡Forman un cuadrado de dos por dos!', show: [{ t: 'svg', k: 's', vb: '0 0 240 240', h: '62%', x: odd(2) }, { t: 'eq', k: 'e', x: '1 + 3 = **2 × 2**' }] },
    { say: 'El cinco es una L un poco más grande: cuadrado de tres por tres.', show: [{ t: 'svg', k: 's', vb: '0 0 240 240', h: '62%', x: odd(3) }, { t: 'eq', k: 'e', x: '1 + 3 + 5 = **3 × 3**' }] },
    { say: 'Y el siete, otra L: cuatro por cuatro. Cada impar agranda el cuadrado una fila y una columna. Por eso, si sumas los primeros impares, sale un cuadrado.', show: [{ t: 'svg', k: 's', vb: '0 0 240 240', h: '62%', x: odd(4) }, { t: 'eq', k: 'e', x: '4 impares → **4 × 4**' }] },
    { clear: true, say: '¿Cuántos impares hay del uno al noventa y nueve? La mitad de los números del uno al cien: cincuenta.', show: [{ t: 'eq', x: '1, 3, 5, …, 99 → **50** impares' }] },
    { say: 'Así que forman un cuadrado de cincuenta por cincuenta: dos mil quinientos.', show: [{ t: 'eq', x: '50 × 50 = 2500' }, { t: 'ans', x: '2500' }] },
    { say: 'La idea clave: un dibujo puede explicar un patrón. Cada número impar es una L que hace crecer el cuadrado.', show: [{ t: 'idea', x: 'Cada impar es una **«L»**: 50 impares forman un **cuadrado de 50 × 50**.' }] },
  ] },

// ===================== Batch 2 (21 Nov 2026): 3 more per level. Answers: verify2.py =====================
// --- Nivel 1 ---
{ id: 'hermanos', level: 1, emoji: '👨‍👩‍👧‍👦', title: 'La familia de Ana', cat: 'Leer con cuidado',
  q: 'Ana tiene **3 hermanos** (chicos). Cada uno de sus hermanos tiene **una sola hermana**.\n\n¿Cuántos **hijos e hijas** hay en total en la familia?',
  ask: '¿Cuántos hijos e hijas?', ph: 'Un número', ans: { num: 4, also: [1, 3] },
  traps: [{ v: 7, m: '¿Quién es la hermana de esos chicos? ¡Puede que ya la hayas contado!' }, { v: 6, m: 'Solo cuentan los <b>hijos e hijas</b>, no los padres. Y, ¿cuántas chicas hay de verdad?' }, { v: 3, m: '¿Has contado a Ana?' }, { v: 5, m: 'Dibuja la familia: Ana y sus hermanos. ¿Hay alguien más?' }],
  hints: ['Haz un **dibujo** de la familia.',
    'Los hermanos de Ana tienen **una sola** hermana. ¿Quién puede ser esa hermana?',
    'Si hubiera otra chica en la familia, cada chico tendría **dos** hermanas: Ana y ella. ¿Puede haberla?',
    'La única hermana de los chicos es Ana: no hay más chicas. Cuenta a Ana y a sus hermanos.'],
  answer: '4 (Ana y sus 3 hermanos)', idea: 'Lee con cuidado: la «una sola hermana» de los chicos es **Ana**, que ya estaba contada.',
  steps: ['Ana tiene 3 hermanos chicos.', 'Cada chico tiene una sola hermana: esa hermana es **Ana**.', 'No hay más chicas: Ana + 3 chicos = **4** hijos.'],
  film: [
    { clear: true, say: 'Ana tiene tres hermanos chicos. Y cada uno de ellos tiene una sola hermana.', show: [{ t: 'h', x: '👨‍👩‍👧‍👦 La familia de Ana' }, { t: 'row', k: 'r', items: ['👧 Ana', '👦', '👦', '👦'] }] },
    { say: 'Mucha gente piensa: tres chicos, cada uno con su hermana, tres hermanas más… ¡siete! Pero, ¿quién es la hermana de cada chico?', show: [{ t: 'p', k: 'p', x: 'Ana + 3 chicos + 3 hermanas = 7? 🤔' }] },
    { say: 'Pregúntale al primer hermano: ¿quién es tu hermana? ¡Ana! ¿Y al segundo? ¡Ana! Y al tercero, también Ana.', show: [{ t: 'row', k: 'r', items: ['!👧 Ana', '👦', '👦', '👦'] }, { t: 'p', k: 'p', x: 'La hermana de los tres es **la misma**: Ana' }] },
    { say: 'Así que en la familia están Ana y sus tres hermanos. Cuatro hijos.', show: [{ t: 'ans', x: '4 hijos' }] },
    { say: 'La idea clave: lee con mucho cuidado, y no cuentes dos veces a la misma persona.', show: [{ t: 'idea', x: 'La única hermana de los chicos es **Ana**: no la cuentes dos veces.' }] },
  ] },

{ id: 'velas', level: 1, emoji: '🕯️', title: 'Restos de vela', cat: 'No pararse antes de tiempo',
  q: 'Cuando una vela se gasta, queda un **resto** de cera. Con **3 restos** se puede fabricar **1 vela nueva**.\n\nTienes **9 velas**. ¿Cuántas velas puedes encender **en total**, como máximo?',
  ask: '¿Cuántas velas en total?', ph: 'Un número', ans: { num: 13, also: [9, 3, 1] },
  traps: [{ v: 12, m: '¡Muy bien, ya has hecho velas nuevas! Pero esas velas nuevas, al gastarse, ¿no dejan restos?' }, { v: 9, m: 'Las velas gastadas dejan restos… ¿y qué haces con los restos?' }, { v: 3, m: 'Esas son solo las primeras velas nuevas. ¿Y las 9 del principio?' }, { v: 4, m: 'Esas son las velas nuevas. ¿Y las 9 del principio?' }, { v: 14, m: 'Revisa: al final, ¿cuántos restos te quedan? ¿Llegan para otra vela?' }],
  hints: ['Ve **paso a paso**: enciende las velas que tienes y mira qué te queda.',
    'Las 9 velas dejan 9 restos. ¿Cuántas velas nuevas salen?',
    '9 restos → 3 velas nuevas. Cuando se gastan esas 3, dejan 3 restos… ¿y entonces?',
    '3 restos → 1 vela más. Suma todas las velas que has encendido: 9 + 3 + 1.'],
  answer: '13 velas', idea: 'Las velas nuevas **también dejan restos**: sigue hasta que de verdad no puedas hacer más.',
  steps: ['Enciendes las **9** velas → 9 restos.', '9 restos → **3** velas nuevas → al gastarse, 3 restos.', '3 restos → **1** vela más → 1 resto (no llega para otra).', 'Total: 9 + 3 + 1 = **13** velas.'],
  film: [
    { clear: true, say: 'Tienes nueve velas. Cuando se gastan, cada una deja un resto de cera. Y con tres restos haces una vela nueva.', show: [{ t: 'row', items: Array(9).fill('🕯️'), gap: 80 }, { t: 'p', x: '3 restos → 1 vela nueva' }] },
    { say: 'Enciendes las nueve velas. Quedan nueve restos.', show: [{ t: 'eq', k: 'e', x: 'Encendidas: **9** · restos: 9' }] },
    { say: 'Con nueve restos fabricas tres velas nuevas. Las enciendes, y dejan tres restos.', show: [{ t: 'row', k: 'n', label: 'Nuevas:', items: ['!🕯️', '!🕯️', '!🕯️'] }, { t: 'eq', k: 'e', x: 'Encendidas: 9 + **3** · restos: 3' }] },
    { say: 'Mucha gente se para aquí: doce. ¡Pero con esos tres restos haces otra vela más!', show: [{ t: 'row', k: 'n', label: 'Nuevas:', items: ['🕯️', '🕯️', '🕯️', '!🕯️'] }, { t: 'eq', k: 'e', x: 'Encendidas: 9 + 3 + **1** · resto: 1' }] },
    { clear: true, say: 'Al final queda un solo resto, y con uno no se puede hacer otra vela. Total: nueve más tres más uno, trece.', show: [{ t: 'eq', x: '9 + 3 + 1 = 13' }, { t: 'ans', x: '13 velas' }] },
    { say: 'La idea clave: lo nuevo también deja restos. No te pares hasta que de verdad no puedas seguir.', show: [{ t: 'idea', x: 'Las velas nuevas **también** dejan restos: ¡sigue hasta el final!' }] },
  ] },

{ id: 'fila', level: 1, emoji: '🎬', title: 'La cola del cine', cat: 'Ordenar con pistas',
  q: 'Cinco amigos hacen cola para entrar al cine: **Eva, Luis, Marta, Pablo y Sara**.\n• Pablo es el **primero**.\n• Marta es la **última**.\n• Sara está **justo detrás** de Eva (Eva entra antes que Sara).\n• Luis **no** está al lado de Pablo.\n\n¿Quién está **en medio** de la cola?',
  ask: '¿Quién está en medio?', ph: 'Escribe solo un nombre', ans: { text: ['sara'], mid: ['eva', 'luis', 'marta', 'pablo', 'sara'] },
  traps: [{ v: 'luis', m: 'Comprueba: si Luis estuviera en el medio, ¿pueden Eva y Sara estar juntas?' }, { v: 'eva', m: 'Si Eva está en el medio, Sara va justo detrás… ¿y dónde queda Luis? Mira la última pista.' }, { v: 'pablo', m: 'Pablo es el primero, no el del medio.' }, { v: 'marta', m: 'Marta es la última, no la del medio.' }],
  hints: ['Dibuja **5 huecos** en fila y pon primero a quien sabes seguro dónde va.',
    'Pablo va en el hueco 1 y Marta en el 5. Quedan los huecos 2, 3 y 4 para Eva, Sara y Luis.',
    'Luis no puede ir en el 2 (estaría al lado de Pablo). Y Eva y Sara tienen que ir **juntas**, con Sara justo detrás.',
    'Si Luis va en el 3, Eva y Sara no caben juntas. Así que Luis va en el 4… ¿y Eva y Sara?'],
  answer: 'Sara (Pablo, Eva, Sara, Luis, Marta)', idea: 'Empieza por las pistas **seguras** (el primero y el último) y prueba las demás en los huecos que quedan.',
  steps: ['Huecos: **Pablo** _ _ _ **Marta**.', 'Luis no puede ir en el 2 (al lado de Pablo).', 'Si Luis va en el 3, Eva y Sara quedan separadas → Luis va en el **4**.', 'Eva en el 2, Sara en el 3: Pablo, Eva, **Sara**, Luis, Marta. Sara está en medio.'],
  film: [
    { clear: true, say: 'Cinco amigos en la cola. Dibujamos cinco huecos.', show: [{ t: 'row', k: 'f', items: ['1', '2', '3', '4', '5'] }] },
    { say: 'Primero, las pistas seguras: Pablo es el primero y Marta la última.', show: [{ t: 'row', k: 'f', items: ['!Pablo', '2', '3', '4', '!Marta'] }] },
    { say: 'Quedan tres huecos para Eva, Sara y Luis. Luis no puede estar al lado de Pablo, así que no va en el dos.', show: [{ t: 'row', k: 'f', items: ['Pablo', '2', '3', '4', 'Marta'] }, { t: 'p', k: 'p', x: 'Luis **no** va en el 2' }] },
    { say: 'Si Luis estuviera en el tres, Eva y Sara tendrían que ir separadas, en el dos y en el cuatro. ¡Pero tienen que ir juntas!', show: [{ t: 'row', k: 'f', items: ['Pablo', 'Eva?', '-Luis', 'Sara?', 'Marta'] }, { t: 'p', k: 'p', x: 'Luis en el 3 → Eva y Sara separadas ❌' }] },
    { clear: true, say: 'Así que Luis va en el cuatro, y Eva y Sara en el dos y el tres, con Sara justo detrás de Eva.', show: [{ t: 'row', k: 'f', items: ['Pablo', '+Eva', '+Sara', '+Luis', 'Marta'] }] },
    { say: 'En medio de la cola está Sara.', show: [{ t: 'row', k: 'f', items: ['Pablo', 'Eva', '!Sara', 'Luis', 'Marta'] }, { t: 'ans', x: 'Sara' }] },
    { say: 'La idea clave: empieza por lo seguro, y prueba lo demás en los huecos que quedan.', show: [{ t: 'idea', x: 'Primero lo **seguro**; después, prueba en los **huecos** que quedan.' }] },
  ] },

// --- Nivel 2 ---
{ id: 'edad', level: 2, emoji: '🎂', title: 'El doble de años', cat: 'Lo que no cambia',
  q: 'Lucía tiene **8 años** y su madre **32**.\n\n¿Cuántos años tendrá **Lucía** cuando su madre tenga **el doble** de años que ella?',
  ask: '¿Cuántos años tendrá Lucía?', ph: 'Un número', ans: { num: 24, also: [48, 8, 16] },
  traps: [{ v: 16, m: 'Comprueba: cuando Lucía tenga 16 años, ¿cuántos tendrá su madre? ¿Es el doble?' }, { v: 48, m: 'Esa será la edad de la madre. ¿Y la de Lucía?' }, { v: 4, m: 'Hoy la madre tiene 4 veces la edad de Lucía. ¿Cuándo tendrá el doble?' }, { v: 12, m: 'Comprueba: si Lucía tiene 12, la madre tiene 36. ¿Es el doble?' }],
  why: '¿Cómo lo has pensado?',
  hints: ['Haz una **tabla**: cada año, Lucía cumple uno… y su madre también.',
    'Fíjate en la **diferencia** de edad: hoy es 32 − 8 = 24. ¿Cambia con los años?',
    'Piensa en un ejemplo cualquiera de «el doble»: un niño de 10 y su madre de 20. ¿Cuánto se llevan? ¿Y si son 7 y 14? ¿Qué notas?',
    'Cuando la madre tiene el doble, lo que se llevan es **igual a la edad del hijo**. Y Lucía y su madre siempre se llevan 24…'],
  answer: 'Lucía tendrá 24 años (y su madre 48)', idea: 'La **diferencia de edad no cambia nunca**. Cuando la madre tenga el doble, esa diferencia es igual a la edad de Lucía.',
  steps: ['La diferencia de edad es 32 − 8 = **24** años, y **no cambia nunca**.', 'El doble es «Lucía + Lucía». Entonces madre − Lucía = Lucía.', 'Así que Lucía tendrá **24** años, y su madre 48 = 2 × 24 ✓.', 'Pasarán 24 − 8 = 16 años.'],
  film: [
    { clear: true, say: 'Lucía tiene ocho años y su madre treinta y dos. Hoy la madre tiene cuatro veces la edad de Lucía.', show: [{ t: 'tbl', k: 't', head: true, rows: [['', 'Lucía', 'Madre'], ['Hoy', 8, 32]] }] },
    { say: 'Cada año que pasa, las dos cumplen uno. Así que la diferencia entre sus edades no cambia: siempre veinticuatro años.', show: [{ t: 'tbl', k: 't', head: true, rows: [['', 'Lucía', 'Madre'], ['Hoy', 8, 32], ['+1 año', 9, 33], ['+2 años', 10, 34]] }, { t: 'eq', x: 'Diferencia: 32 − 8 = **24**, siempre' }] },
    { clear: true, say: 'Ahora, el doble. Si la madre tiene el doble de años que Lucía, es como tener la edad de Lucía dos veces.', show: [{ t: 'eq', x: 'Madre = Lucía + Lucía' }] },
    { say: 'Entonces la diferencia, madre menos Lucía, es justo la edad de Lucía. ¡Y la diferencia siempre es veinticuatro!', show: [{ t: 'eq', x: 'Madre − Lucía = **Lucía** = 24' }] },
    { clear: true, say: 'Lucía tendrá veinticuatro años, y su madre cuarenta y ocho, que es el doble. Faltan dieciséis años.', show: [{ t: 'tbl', head: true, rows: [['', 'Lucía', 'Madre'], ['Hoy', 8, 32], ['Dentro de 16 años', '!24', '!48']] }, { t: 'ans', x: 'Lucía: 24 años' }] },
    { say: 'La idea clave: busca lo que no cambia. La diferencia de edad siempre es la misma.', show: [{ t: 'idea', x: 'Busca **lo que no cambia**: la diferencia de edad siempre es 24.' }] },
  ] },

{ id: 'truco', level: 2, emoji: '🎩', title: 'El truco del mago', cat: 'Seguir las operaciones',
  qSay: 'Un mago te dice: piensa un número. Súmale cinco. Multiplícalo por dos. Réstale cuatro. Divídelo entre dos. Y ahora, réstale el número que pensaste. ¡El mago adivina el resultado sin saber tu número! ¿Qué número te sale siempre?',
  q: 'Un mago te dice:\n«Piensa un número. **Súmale 5**. **Multiplícalo por 2**. **Réstale 4**. **Divídelo entre 2**. Y ahora **réstale el número que pensaste**».\n\n¡El mago adivina el resultado sin saber tu número! ¿**Qué número** te sale siempre?',
  ask: '¿Qué número sale siempre?', ph: 'Un número', ans: { num: 3 },
  traps: [{ v: 5, m: 'Pruébalo con un número de verdad, por ejemplo el 10, paso a paso.' }, { v: 6, m: 'Revisa el paso de dividir entre 2.' }, { v: 13, m: '¡Casi! ¿Has hecho el último paso, quitar tu número?' }, { v: 10, m: 'Pruébalo con un número de verdad, por ejemplo el 10, y haz todos los pasos.' }],
  why: '¿Por qué sale siempre lo mismo?',
  hints: ['Pruébalo con un número cualquiera, por ejemplo el **10**, y haz las cuentas.',
    'Prueba con otro número, por ejemplo el 7. ¿Sale lo mismo? Ahora piensa **por qué**.',
    'Imagina tu número como una caja 📦. Súmale 5: 📦 + 5. Por 2: 📦📦 + 10. Sigue tú con las cajas.',
    '📦📦 + 10 − 4 = 📦📦 + 6. Entre 2: 📦 + 3. Ahora quita tu número (la caja)…'],
  answer: '3', idea: 'Llama a tu número **📦**: por el camino la caja desaparece y solo queda el **3**. Por eso da igual qué número pienses.',
  steps: ['Tu número = 📦.', '+ 5 → 📦 + 5 · × 2 → 📦📦 + 10 · − 4 → 📦📦 + 6.', ': 2 → 📦 + 3 · − 📦 → **3**.', 'La caja desaparece: sale **3** con cualquier número.'],
  film: [
    { clear: true, say: 'Probemos el truco con el diez. Diez más cinco, quince. Por dos, treinta. Menos cuatro, veintiséis. Entre dos, trece. Y menos diez… ¡tres!', show: [{ t: 'row', items: ['10', '→ 15', '→ 30', '→ 26', '→ 13', '!→ 3'], gap: 450 }] },
    { say: 'Con el siete: doce, veinticuatro, veinte, diez, y menos siete… ¡tres otra vez! ¿Por qué?', show: [{ t: 'row', items: ['7', '→ 12', '→ 24', '→ 20', '→ 10', '!→ 3'], gap: 300 }] },
    { clear: true, say: 'Vamos a llamar «caja» a tu número, porque no sabemos qué hay dentro.', show: [{ t: 'eq', x: 'Tu número = 📦' }] },
    { say: 'Le sumas cinco: caja más cinco. Lo multiplicas por dos: dos cajas y diez.', show: [{ t: 'eq', x: '📦 + 5  →  📦📦 + 10' }] },
    { say: 'Le restas cuatro: dos cajas y seis. Lo divides entre dos: una caja y tres.', show: [{ t: 'eq', x: '📦📦 + 6  →  📦 + 3' }] },
    { say: 'Y al final le quitas tu número, la caja. ¡Solo queda el tres!', show: [{ t: 'eq', x: '📦 + 3 − 📦 = **3**' }] },
    { clear: true, say: 'Por eso el mago siempre acierta: tu número desaparece por el camino. La idea clave: cuando no sabes un número, llámalo caja y sigue las operaciones.', show: [{ t: 'ans', x: '3' }, { t: 'idea', x: 'Llama **📦** a tu número: al final la caja se va y queda el **3**.' }] },
  ] },

{ id: 'magico', level: 2, emoji: '✨', title: 'El cuadrado mágico', cat: 'Sumar todo de golpe',
  qSay: 'Colocas los números del uno al nueve en un cuadrado de tres por tres, uno en cada casilla, de forma que las tres filas sumen lo mismo, y las columnas y las diagonales también. ¿Cuánto suma cada fila?',
  q: 'Colocas los números del **1 al 9** en un cuadrado de 3 × 3, uno en cada casilla, de forma que **las tres filas** sumen lo mismo (y las columnas y las diagonales también).\n\n¿Cuánto **suma cada fila**?',
  pic: `<svg viewBox="0 0 260 260">${grid3()}</svg>`,
  ask: '¿Cuánto suma cada fila?', ph: 'Un número', ans: { num: 15, also: [45, 3] },
  traps: [{ v: 45, m: 'Esa es la suma de todos los números. Pero están repartidos en 3 filas…' }, { v: 9, m: 'Prueba a sumar primero todos los números del 1 al 9.' }, { v: 18, m: 'Prueba a sumar primero todos los números del 1 al 9.' }, { v: 12, m: 'Prueba a sumar primero todos los números del 1 al 9.' }, { v: 5, m: 'El 5 va en el centro, sí. Pero te preguntamos cuánto suma una <b>fila entera</b>.' }],
  hints: ['No hace falta construir el cuadrado. Piensa en **todos los números juntos**.',
    '¿Cuánto suman todos los números del 1 al 9? Truco: empareja el primero con el último (1 + 9, 2 + 8…).',
    'Del 1 al 9 suman 45. Esos 45 están repartidos en **3 filas** que suman lo mismo.',
    '45 repartido en 3 filas iguales: 45 : 3 = ?'],
  answer: '15', idea: 'No construyas el cuadrado: **suma todo** (45) y **repártelo** entre las 3 filas.',
  steps: ['Todos los números: 1 + 2 + … + 9 = **45** (cuatro parejas que suman 10, y el 5).', 'Cada número está en **una** fila → las 3 filas juntas suman 45.', 'Las 3 filas suman lo mismo → 45 : 3 = **15**.', 'Un cuadrado así: 2 7 6 / 9 5 1 / 4 3 8 (¡compruébalo!).'],
  film: [
    { clear: true, say: 'Hay que poner del uno al nueve en el cuadrado, y que todas las filas sumen lo mismo. ¿Cuánto? No hace falta construirlo.', show: [{ t: 'svg', vb: '0 0 260 260', h: '64%', x: grid3() }] },
    { clear: true, say: 'Primero sumamos todos los números, emparejando el primero con el último. Uno más nueve, diez. Dos más ocho, diez. Tres más siete, y cuatro más seis. Cuatro dieces y el cinco: cuarenta y cinco.', show: [{ t: 'eq', x: '1 + 2 + 3 + … + 9 = **45**' }, { t: 'p', x: '(1 + 9) + (2 + 8) + (3 + 7) + (4 + 6) + 5' }] },
    { say: 'Cada número está en una sola fila. Así que, si sumas las tres filas, también te sale cuarenta y cinco.', show: [{ t: 'eq', x: 'fila 1 + fila 2 + fila 3 = 45' }] },
    { say: 'Y las tres filas suman igual. Cuarenta y cinco entre tres: quince.', show: [{ t: 'eq', x: '45 : 3 = **15**' }] },
    { clear: true, say: 'Aquí tienes uno. Dos más siete más seis, quince. Nueve más cinco más uno, quince. Cuatro más tres más ocho, quince. ¡Y las columnas y las diagonales también!', show: [{ t: 'tbl', rows: [['2', '7', '6'], ['9', '!5', '1'], ['4', '3', '8']] }, { t: 'ans', x: '15' }] },
    { say: 'La idea clave: a veces no hace falta construir nada. Suma todo, y reparte.', show: [{ t: 'idea', x: 'Suma **todo** (45) y **reparte** entre las 3 filas.' }] },
  ] },

// --- Nivel 3 ---
{ id: 'nim', level: 3, emoji: '🍬', title: 'El último caramelo', cat: 'Estrategia de juego',
  q: 'Hay **15 caramelos** en la mesa. Juegas contra tu hermano: por turnos, cada uno coge **1, 2 o 3** caramelos. **Gana quien coge el último.**\n\nEmpiezas tú. ¿Cuántos caramelos tienes que coger **en tu primer turno** para estar **seguro de ganar**, juegue como juegue tu hermano?',
  ask: '¿Cuántos coges al principio?', ph: '1, 2 o 3', ans: { num: 3, also: [12, 15] },
  traps: [{ v: 1, m: 'Pruébalo: si coges 1 y quedan 14, ¿puede tu hermano dejarte en un mal sitio?' }, { v: 2, m: 'Pruébalo: si coges 2 y quedan 13, ¿puede tu hermano dejarte en un mal sitio?' }, { v: 15, m: 'Solo puedes coger 1, 2 o 3 cada vez.' }, { v: 4, m: 'Solo puedes coger 1, 2 o 3 cada vez.' }],
  why: '¿Cómo seguirías jugando después para ganar?',
  hints: ['Piensa **hacia atrás**, desde el final. ¿Con cuántos caramelos en la mesa **pierdes** si te toca a ti?',
    'Si te toca y quedan **4**, coges 1, 2 o 3… y tu hermano coge los que quedan. ¡4 es un número **malo** para quien le toca!',
    'Así que quieres dejarle 4 a tu hermano. Si le dejas **8**, coja lo que coja (1, 2 o 3), ¿puedes dejarle 4 en tu turno? ¿Qué otros números son malos para él?',
    'Los números malos para quien juega son 4, 8, 12… (la tabla del 4). Empiezas con 15: ¿cuántos coges para dejarle uno de ellos?'],
  answer: 'Coger 3 (y dejarle 12)', idea: 'Deja siempre a tu rival un número de la **tabla del 4**. Si él coge 1, tú 3; si coge 2, tú 2; si coge 3, tú 1: entre los dos, siempre **4**.',
  steps: ['Si te toca con **4** caramelos, pierdes: cojas lo que cojas, el otro coge el resto.', 'Hacia atrás: con 8 y con 12 también pierde quien juega, porque el otro siempre le puede dejar en el siguiente número malo (de 12 a 8, de 8 a 4).', 'Empiezas con 15 → coges **3** y le dejas 12.', 'Después coges siempre lo que falte para que entre los dos sumen 4: le dejas 8, luego 4, luego 0. ¡Ganas!'],
  film: [
    { clear: true, say: 'Quince caramelos. Cada uno coge uno, dos o tres. Gana quien coge el último. Pensemos desde el final.', show: [{ t: 'row', items: Array(15).fill('🍬'), gap: 60 }] },
    { clear: true, say: 'Imagina que te toca y quedan cuatro. Si coges uno, quedan tres, y tu hermano se los lleva todos. Si coges dos o tres, igual. ¡Con cuatro, pierdes!', show: [{ t: 'row', items: ['🍬', '🍬', '🍬', '🍬'] }, { t: 'p', x: 'Te toca con **4** → pierdes 😱' }] },
    { say: 'Así que lo bueno es dejarle cuatro a tu hermano. ¿Y cómo? Si a él le toca con ocho, coja lo que coja, tú coges lo que falta para cuatro… y le dejas cuatro. ¡Con ocho también pierde!', show: [{ t: 'tbl', head: true, rows: [['Él coge', 1, 2, 3], ['Tú coges', 3, 2, 1], ['Juntos', '!4', '!4', '!4']] }] },
    { clear: true, say: 'Entonces, los números malos para quien le toca son doce, ocho, cuatro y cero: la tabla del cuatro.', show: [{ t: 'row', items: ['!12', '!8', '!4', '!0'] }, { t: 'p', x: 'Déjale siempre uno de estos' }] },
    { say: 'Empiezas con quince. Para dejarle doce, coges tres.', show: [{ t: 'eq', x: '15 − **3** = 12' }, { t: 'ans', x: 'Coge 3' }] },
    { clear: true, say: 'Y luego, cada vez que tu hermano coja, tú coges lo que falte hasta cuatro. Doce, ocho, cuatro, cero. ¡El último es tuyo!', show: [{ t: 'row', items: ['15', '→ 12', '→ 8', '→ 4', '!→ 0 🏆'], gap: 300 }] },
    { say: 'La idea clave: en los juegos, piensa hacia atrás desde el final, y busca los números que hacen perder al otro.', show: [{ t: 'idea', x: 'Piensa **hacia atrás**: deja siempre al otro en la **tabla del 4**.' }] },
  ] },

{ id: 'pagar', level: 3, emoji: '💶', title: 'Pagar 30 euros', cat: 'No olvidar ningún caso',
  q: 'Tienes muchas **monedas de 2 €** y muchos **billetes de 5 €**. Quieres pagar **exactamente 30 €**.\n\n¿De **cuántas formas distintas** puedes hacerlo? (Puedes usar solo monedas, solo billetes, o mezclar.)',
  ask: '¿Cuántas formas?', ph: 'Escribe solo el número de formas', ans: { num: 4, also: [0, 2, 6, 15, 10, 5] },
  traps: [{ v: 2, m: 'Has encontrado las fáciles (solo monedas, solo billetes). ¿Se pueden mezclar?' }, { v: 3, m: '¡Casi! Prueba con todos los números de billetes posibles: 0, 1, 2, 3…' }, { v: 7, m: 'Cuidado: con 1 billete de 5 €, ¿puedes completar 30 € con monedas de 2 €?' }, { v: 6, m: 'Comprueba cada caso: ¿siempre se puede completar con monedas de 2 €?' }, { v: 5, m: 'Comprueba cada caso: ¿siempre se puede completar con monedas de 2 €?' }],
  hints: ['Ve con **orden**: prueba con 0 billetes, luego con 1 billete, con 2 billetes…',
    'Con cada número de billetes, lo que falta hasta 30 € hay que pagarlo con monedas de 2 €. ¿Siempre se puede?',
    'Con 1 billete faltan 25 €, que es **impar**: con monedas de 2 € no se puede. ¡Solo valen los números **pares** de billetes!',
    'Prueba 0, 2, 4 y 6 billetes (con 8 billetes te pasas: 40 €). Cuenta cuántos funcionan.'],
  answer: '4 formas', idea: 'Haz una **tabla ordenada**. Con monedas de 2 € solo se pagan cantidades **pares**, así que los billetes tienen que dejar una cantidad par.',
  steps: ['0 billetes → 30 € = 15 monedas ✓', '1, 3 o 5 billetes → faltan 25 €, 15 € o 5 € (impares) ✗', '2 billetes → 10 monedas ✓ · 4 billetes → 5 monedas ✓ · 6 billetes → 0 monedas ✓', 'Total: **4** formas.'],
  film: [
    { clear: true, say: 'Monedas de dos euros y billetes de cinco. Hay que pagar treinta euros justos. Hacemos una tabla, probando con cero billetes, con uno, con dos…', show: [{ t: 'tbl', k: 't', head: true, rows: [['Billetes de 5 €', 'Faltan', 'Monedas de 2 €']] }] },
    { say: 'Con cero billetes faltan treinta euros: quince monedas. ¡Vale!', show: [{ t: 'tbl', k: 't', head: true, rows: [['Billetes de 5 €', 'Faltan', 'Monedas de 2 €'], [0, '30 €', '!15 ✓']] }] },
    { say: 'Con un billete faltan veinticinco. Pero con monedas de dos euros solo salen números pares. ¡No se puede!', show: [{ t: 'tbl', k: 't', head: true, rows: [['Billetes de 5 €', 'Faltan', 'Monedas de 2 €'], [0, '30 €', '!15 ✓'], [1, '25 €', '✗ impar']] }] },
    { say: 'Con dos billetes faltan veinte: diez monedas. Con tres faltan quince: impar, no. Con cuatro faltan diez: cinco monedas.', show: [{ t: 'tbl', k: 't', head: true, rows: [['Billetes de 5 €', 'Faltan', 'Monedas de 2 €'], [0, '30 €', '!15 ✓'], [1, '25 €', '✗ impar'], [2, '20 €', '!10 ✓'], [3, '15 €', '✗ impar'], [4, '10 €', '!5 ✓']] }] },
    { say: 'Con cinco faltan cinco: no. Con seis, treinta justos, y cero monedas. ¡Vale! Con más billetes nos pasamos.', show: [{ t: 'tbl', k: 't', head: true, rows: [['Billetes de 5 €', 'Faltan', 'Monedas de 2 €'], [0, '30 €', '!15 ✓'], [1, '25 €', '✗ impar'], [2, '20 €', '!10 ✓'], [3, '15 €', '✗ impar'], [4, '10 €', '!5 ✓'], [5, '5 €', '✗ impar'], [6, '0 €', '!0 ✓']] }] },
    { clear: true, say: 'Las que valen: cero, dos, cuatro y seis billetes. Cuatro formas.', show: [{ t: 'row', label: 'Billetes:', items: ['!0', '!2', '!4', '!6'] }, { t: 'ans', x: '4 formas' }] },
    { say: 'La idea clave: haz una tabla con orden para no olvidar ningún caso. Y fíjate: con monedas de dos euros solo se pagan cantidades pares.', show: [{ t: 'idea', x: 'Tabla **ordenada**: con monedas de 2 € solo se pagan cantidades **pares**.' }] },
  ] },

{ id: 'consecutivos', level: 3, emoji: '🔢', title: 'Cinco números seguidos', cat: 'El número del medio',
  q: 'Cinco números **seguidos** (como 7, 8, 9, 10, 11) suman **100**.\n\n¿Cuál es el **mayor** de los cinco?',
  ask: '¿Cuál es el mayor?', ph: 'Un número', ans: { num: 22, also: [18, 19, 20, 21, 100] },
  traps: [{ v: 20, m: 'Ese es el del medio. ¿Y el mayor?' }, { v: 18, m: 'Ese es el menor. ¿Y el mayor?' }, { v: 24, m: 'Comprueba: ¿suman 100 los cinco números que acaban en 24?' }, { v: 21, m: 'Comprueba: ¿suman 100 los cinco números que acaban en 21?' }],
  hints: ['Prueba con el ejemplo: ¿cuánto suman 7, 8, 9, 10 y 11? ¿Qué relación tiene con el 9?',
    '7 + 8 + 9 + 10 + 11 = 45 = 5 × 9. ¡Es 5 veces el número del **medio**!',
    'Al de antes del medio le falta 1 y al de después le sobra 1: se compensan. Así que la suma es 5 × (el del medio).',
    'Si 5 × (el del medio) = 100, el del medio es 20. ¿Cuáles son los cinco números? ¿Y el mayor?'],
  answer: '22 (los números son 18, 19, 20, 21 y 22)', idea: 'En números seguidos, lo que le falta a uno le sobra a otro: con 5 números, la suma es **5 × el del medio**.',
  steps: ['Los de los lados se compensan: el de −1 con el de +1, el de −2 con el de +2.', 'Suma = 5 × (el del medio) → el del medio = 100 : 5 = **20**.', 'Los números: 18, 19, **20**, 21, 22 → el mayor es **22**.', 'Comprobación: 18 + 19 + 20 + 21 + 22 = 100 ✓.'],
  film: [
    { clear: true, say: 'Cinco números seguidos que suman cien. Miremos primero el ejemplo: siete, ocho, nueve, diez y once.', show: [{ t: 'row', items: ['7', '8', '!9', '10', '11'] }, { t: 'eq', x: '7 + 8 + 9 + 10 + 11 = 45' }] },
    { say: 'Al siete le faltan dos para el nueve, y al once le sobran dos. Al ocho le falta uno, y al diez le sobra uno. ¡Se compensan! Es como tener cinco nueves.', show: [{ t: 'eq', x: '45 = 5 × **9**' }] },
    { clear: true, say: 'Con nuestros números pasa lo mismo: la suma es cinco veces el número del medio. Cien entre cinco: veinte.', show: [{ t: 'eq', x: '100 : 5 = **20**' }, { t: 'row', k: 'r', items: ['?', '?', '!20', '?', '?'] }] },
    { say: 'Y alrededor del veinte: dieciocho, diecinueve, veinte, veintiuno y veintidós.', show: [{ t: 'row', k: 'r', items: ['18', '19', '!20', '21', '+22'] }] },
    { say: 'Comprobamos que suman cien. El mayor es el veintidós.', show: [{ t: 'eq', x: '18 + 19 + 20 + 21 + 22 = 100 ✓' }, { t: 'ans', x: '22' }] },
    { clear: true, say: 'La idea clave: en números seguidos, lo que le falta a uno le sobra a otro. La suma es el número del medio, por cuántos números hay.', show: [{ t: 'ans', x: '22' }, { t: 'idea', x: '5 números seguidos: la suma es **5 × el del medio**.' }] },
  ] },

// --- Nivel 4 ---
{ id: 'minimo30', level: 4, emoji: '🔎', title: 'El número más pequeño', cat: 'Construir el mejor número',
  qSay: '¿Cuál es el número más pequeño cuyas cifras suman treinta? Un número sin coma. Por ejemplo, las cifras de ochocientos setenta y cinco suman ocho más siete más cinco, veinte.',
  q: '¿Cuál es el **número más pequeño** cuyas cifras suman **30**? (Un número sin coma, como 875.)\n(Por ejemplo, las cifras de 875 suman 8 + 7 + 5 = 20.)',
  ask: '¿Qué número es?', ph: 'Un número', ans: { num: 3999, also: [3, 9, 27, 30] },
  traps: [{ v: 9993, m: 'Tiene las cifras buenas… ¡pero en mal orden! ¿Dónde tiene que ir la cifra pequeña?' }, { v: 9399, m: 'Tiene las cifras buenas… ¡pero en mal orden! ¿Dónde tiene que ir la cifra pequeña?' }, { v: 9939, m: 'Tiene las cifras buenas… ¡pero en mal orden! ¿Dónde tiene que ir la cifra pequeña?' }, { v: 6888, m: 'Sus cifras suman 30, sí. Pero hay otro de 4 cifras más pequeño.' }, { v: 39999, m: 'Revisa: ¿cuánto suman sus cifras?' }, { v: 999, m: '¿Cuánto suman las cifras de 999?' }, { v: 2999, m: 'Revisa: ¿cuánto suman sus cifras?' }],
  why: '¿Cómo sabes que no hay uno más pequeño?',
  hints: ['Un número con **menos cifras** siempre es más pequeño. ¿Cuántas cifras necesitas, como mínimo, para sumar 30?',
    'La cifra más grande es el 9. Con 3 cifras, como mucho sumas 9 + 9 + 9 = 27. ¡No llega! Necesitas **4 cifras**.',
    'Con 4 cifras, quieres que la **primera** sea lo más pequeña posible. Así que las otras tres tienen que ser lo más grandes posible.',
    'Las tres últimas cifras: 9, 9, 9 (suman 27). ¿Qué cifra falta delante para llegar a 30?'],
  answer: '3999', idea: '**Pocas cifras** primero; después, la cifra **pequeña delante** y las grandes (los 9) detrás.',
  steps: ['Con 3 cifras, el máximo es 9 + 9 + 9 = 27, menos de 30 → hacen falta **4 cifras**.', 'Para que sea pequeño, la primera cifra debe ser la menor posible → las demás, lo más grandes: **999**.', '30 − 27 = **3** → el número es **3999**.', 'Empezar por 1 o por 2 es imposible: las otras tres cifras tendrían que sumar 29 o 28, y como mucho suman 27.'],
  film: [
    { clear: true, say: 'Buscamos el número más pequeño cuyas cifras sumen treinta. Primera pregunta: ¿cuántas cifras necesita?', show: [{ t: 'h', x: 'Cifras que suman 30' }] },
    { say: 'La cifra más grande es el nueve. Con tres cifras, como mucho, nueve más nueve más nueve: veintisiete. ¡No llega a treinta!', show: [{ t: 'row', items: ['9', '9', '9'] }, { t: 'eq', x: '9 + 9 + 9 = 27 ❌ no llega a 30' }] },
    { clear: true, say: 'Así que necesitamos cuatro cifras. Y entre los números de cuatro cifras, es más pequeño el que tiene la primera cifra más pequeña.', show: [{ t: 'row', k: 'r', items: ['!?', '?', '?', '?'] }, { t: 'p', x: 'La **primera** cifra, lo más pequeña posible' }] },
    { say: 'Para que la primera sea pequeña, las otras tres tienen que ser lo más grandes posible: nueve, nueve, nueve.', show: [{ t: 'row', k: 'r', items: ['?', '+9', '+9', '+9'] }] },
    { say: 'Ya suman veintisiete. Faltan tres. ¡La primera cifra es un tres!', show: [{ t: 'row', k: 'r', items: ['!3', '9', '9', '9'] }, { t: 'eq', x: '30 − 27 = **3**' }] },
    { clear: true, say: 'Tres mil novecientos noventa y nueve. La idea clave: para hacer un número pequeño, usa pocas cifras, y pon la pequeña delante y las grandes detrás.', show: [{ t: 'ans', x: '3999' }, { t: 'idea', x: '**Pocas cifras**, la pequeña **delante** y los 9 **detrás**.' }] },
  ] },

{ id: 'etiquetas', level: 4, emoji: '📦', title: 'Las cajas mal etiquetadas', cat: 'Lógica',
  q: 'Hay tres cajas cerradas. Una tiene solo **manzanas** 🍎, otra solo **naranjas** 🍊 y otra una **mezcla** de las dos. Cada caja lleva una etiqueta: «Manzanas», «Naranjas» o «Mezcla»… pero **todas las etiquetas están mal puestas**.\n\nPuedes sacar **una sola fruta** de **una sola caja**, sin mirar dentro. ¿De qué caja debes sacarla para saber qué hay en **las tres**?',
  qSay: 'Hay tres cajas cerradas. Una tiene solo manzanas, otra solo naranjas, y otra una mezcla de las dos. Cada caja lleva una etiqueta: manzanas, naranjas o mezcla. Pero todas las etiquetas están mal puestas. Puedes sacar una sola fruta de una sola caja, sin mirar dentro. ¿De qué caja debes sacarla para saber qué hay en las tres?',
  ask: '¿De qué caja sacas la fruta?', ph: 'Escribe la etiqueta de esa caja', ans: { text: ['mezcla', 'mezclada', 'mixta'], first: ['mezcla', 'mezclada', 'mixta', 'manzanas', 'manzana', 'naranjas', 'naranja'] },
  traps: [{ v: 'manzanas', m: 'Si sacas de «Manzanas» y sale una naranja, ¿esa caja es de naranjas o de mezcla? No podrías saberlo.' }, { v: 'naranjas', m: 'Si sacas de «Naranjas» y sale una manzana, ¿esa caja es de manzanas o de mezcla? No podrías saberlo.' }],
  why: '¿Cómo descubres después las otras dos cajas?',
  hints: ['Usa bien la pista: **todas** las etiquetas están mal. Para cada caja, piensa: ¿qué puede haber dentro de verdad?',
    'Prueba con la caja «Manzanas»: no tiene manzanas, así que tiene naranjas o la mezcla. Si sacas una naranja, ¿sabes cuál de las dos es?',
    'Busca una caja en la que **cualquier** fruta que saques te diga seguro lo que tiene. ¿En qué caja **no** puede haber mezcla?',
    'La caja «Mezcla» no tiene mezcla: tiene solo manzanas o solo naranjas. Una fruta te dice cuál… y después las otras dos cajas salen solas.'],
  answer: 'De la caja que pone «Mezcla»', idea: 'Saca de la caja de la que **más sabes**: la que pone «Mezcla» seguro que **no** es mezcla, así que una sola fruta lo dice todo.',
  steps: ['La caja «Mezcla» no es mezcla → tiene solo manzanas o solo naranjas.', 'Sacas una fruta: si es una manzana, esa caja es la de **manzanas**.', 'La caja «Naranjas» no tiene naranjas, y las manzanas ya tienen caja → tiene la **mezcla**.', 'La caja «Manzanas» tiene las **naranjas**. (Si sale una naranja, igual pero al revés.)', 'Si sacaras de «Manzanas» y saliera una naranja, no sabrías si es la caja de naranjas o la de mezcla.'],
  film: [
    { clear: true, say: 'Tres cajas, con etiquetas que están todas mal. Solo puedes sacar una fruta de una caja.', show: [{ t: 'tbl', k: 't', head: true, rows: [['Etiqueta', '«Manzanas»', '«Naranjas»', '«Mezcla»'], ['Dentro', '❓', '❓', '❓']] }] },
    { say: 'La pista clave: la caja que pone mezcla no tiene mezcla, porque su etiqueta está mal. Tiene solo manzanas, o solo naranjas.', show: [{ t: 'tbl', k: 't', head: true, rows: [['Etiqueta', '«Manzanas»', '«Naranjas»', '«Mezcla»'], ['Dentro', '❓', '❓', '!🍎 o 🍊']] }] },
    { say: 'Sacamos una fruta de esa caja. Imagina que sale una manzana. Entonces es la caja de las manzanas.', show: [{ t: 'tbl', k: 't', head: true, rows: [['Etiqueta', '«Manzanas»', '«Naranjas»', '«Mezcla»'], ['Dentro', '❓', '❓', '!🍎🍎']] }] },
    { say: 'La caja que pone naranjas no puede tener naranjas, porque está mal. Y las manzanas ya tienen su caja. Así que tiene la mezcla.', show: [{ t: 'tbl', k: 't', head: true, rows: [['Etiqueta', '«Manzanas»', '«Naranjas»', '«Mezcla»'], ['Dentro', '❓', '!🍎🍊', '🍎🍎']] }] },
    { say: 'Y la que pone manzanas se queda con las naranjas. ¡Las tres descubiertas con una sola fruta!', show: [{ t: 'tbl', k: 't', head: true, rows: [['Etiqueta', '«Manzanas»', '«Naranjas»', '«Mezcla»'], ['Dentro', '!🍊🍊', '🍎🍊', '🍎🍎']] }] },
    { clear: true, say: 'Si hubieras sacado de la caja que pone manzanas, y saliera una naranja, no sabrías si es la caja de las naranjas o la de la mezcla. Por eso hay que sacar de la caja que pone mezcla.', show: [{ t: 'p', x: 'De «Manzanas» sale 🍊 → ¿naranjas o mezcla? 🤷' }, { t: 'ans', x: 'De la caja «Mezcla»' }] },
    { say: 'La idea clave: empieza por donde más sabes. La etiqueta equivocada de la mezcla te da la mejor pista.', show: [{ t: 'idea', x: 'Empieza por donde **más sabes**: «Mezcla» seguro que **no** es mezcla.' }] },
  ] },

{ id: 'sumacifras', level: 4, emoji: '🧮', title: 'Todas las cifras', cat: 'Emparejar',
  q: 'Escribes todos los números del **1 al 100** y sumas **todas sus cifras**. Por ejemplo, el 47 aporta 4 + 7 = 11, y el 100 aporta 1 + 0 + 0 = 1.\n\n¿Cuánto da la suma de **todas las cifras**?',
  qSay: 'Escribes todos los números del uno al cien y sumas todas sus cifras. Por ejemplo, el cuarenta y siete aporta cuatro más siete, once. Y el cien aporta uno más cero más cero, uno. ¿Cuánto da la suma de todas las cifras?',
  ask: '¿Cuánto da?', ph: 'Un número', ans: { num: 901, also: [50, 18, 900, 1] },
  traps: [{ v: 5050, m: 'Esa es la suma de los números, no la de sus cifras.' }, { v: 900, m: '¡Casi! ¿Has contado el 100?' }, { v: 450, m: 'Revisa: las cifras de las decenas también cuentan.' }, { v: 451, m: 'Revisa: las cifras de las decenas también cuentan.' }],
  why: '¿Qué truco has usado?',
  hints: ['Sumar uno a uno es larguísimo. **Empareja** números, como cuando sumas 1 + 9, 2 + 8… (el truco de Gauss).',
    'Añade el 0 (no cambia nada) y empareja del 0 al 99: el 0 con el 99, el 1 con el 98, el 2 con el 97… ¿Cuánto suman las cifras de cada pareja?',
    '0 y 99 → 0 + 9 + 9 = 18. 1 y 98 → 1 + 9 + 8 = 18. 23 y 76 → 2 + 3 + 7 + 6 = 18. ¡Siempre 18! ¿Cuántas parejas hay?',
    'Del 0 al 99 hay 100 números → 50 parejas de 18. Y no te olvides del 100.'],
  answer: '901', idea: '**Empareja** cada número con el que le falta para llegar a 99: sus cifras siempre suman **18**.',
  steps: ['Del 0 al 99 emparejamos: 0 y 99, 1 y 98, … 49 y 50.', 'En cada pareja, las decenas suman 9 y las unidades suman 9 → **18**.', '50 parejas × 18 = **900**.', 'Más el 100 (1 + 0 + 0 = 1): **901**.'],
  film: [
    { clear: true, say: 'Sumamos todas las cifras del uno al cien. Una a una sería larguísimo. Usamos el truco de Gauss: emparejar.', show: [{ t: 'h', x: 'Todas las cifras del 1 al 100' }] },
    { say: 'Añadimos el cero, que no suma nada, y lo emparejamos con el noventa y nueve. Sus cifras: cero, nueve y nueve. Dieciocho.', show: [{ t: 'eq', x: '0 y 99 → 0 + 9 + 9 = **18**' }] },
    { say: 'El uno con el noventa y ocho: uno, nueve y ocho. ¡Dieciocho otra vez!', show: [{ t: 'eq', x: '1 y 98 → 1 + 9 + 8 = **18**' }] },
    { say: 'Veintitrés con setenta y seis: dos, tres, siete y seis. ¡Dieciocho! Las decenas se completan hasta nueve, y las unidades también.', show: [{ t: 'eq', x: '23 y 76 → 2 + 3 + 7 + 6 = **18**' }] },
    { clear: true, say: 'Del cero al noventa y nueve hay cien números: cincuenta parejas. Cincuenta por dieciocho: novecientos.', show: [{ t: 'eq', x: '50 parejas × 18 = **900**' }] },
    { say: 'Y no olvidemos el cien, que aporta un uno. Novecientos uno.', show: [{ t: 'eq', x: '900 + 1 = 901' }, { t: 'ans', x: '901' }] },
    { say: 'La idea clave: empareja cada número con el que le falta para noventa y nueve. Sus cifras siempre suman dieciocho.', show: [{ t: 'idea', x: '**Empareja** con lo que falta para 99: siempre **18**.' }] },
  ] },
// ===================== Batch 3 (21 Nov 2026): 3 more per level. Answers: verify3.py =====================
// --- Nivel 1 ---
{ id: 'ladrillo', level: 1, emoji: '🧱', title: 'El ladrillo misterioso', cat: 'Dibujar el problema',
  q: 'Un ladrillo pesa **1 kg más medio ladrillo**.\n\n¿Cuántos kilos pesa un ladrillo **entero**?',
  qSay: 'Un ladrillo pesa un kilo más medio ladrillo. ¿Cuántos kilos pesa un ladrillo entero?',
  ask: '¿Cuántos kg pesa?', ph: 'Un número', ans: { num: 2, also: [1] },
  traps: [{ v: 1.5, m: 'Cuidado: «medio ladrillo» no es medio kilo. ¿Cuánto pesa de verdad medio ladrillo?' }, { v: 1, m: 'Cuidado: «medio ladrillo» no es medio kilo (¡ni cero!). ¿Cuánto pesa de verdad medio ladrillo? Dibújalo.' }, { v: 5, m: 'Cuidado: «medio ladrillo» no es medio kilo. ¿Cuánto pesa de verdad medio ladrillo? Dibújalo partido en dos mitades.' }, { v: 3, m: 'Comprueba: si pesara 3 kg, medio ladrillo pesaría 1 kg y medio. ¿1 kg + 1 kg y medio da 3?' }, { v: 0.5, m: '¿Medio ladrillo pesa medio kilo? Dibuja el ladrillo partido en dos mitades.' }],
  hints: ['**Dibuja** el ladrillo partido en **dos mitades** iguales.',
    'El ladrillo entero = medio ladrillo + medio ladrillo. Y también = 1 kg + medio ladrillo. Compara las dos cosas.',
    'Una mitad del dibujo es el «medio ladrillo». Entonces la **otra mitad** tiene que pesar…',
    'Medio ladrillo pesa 1 kg. Las dos mitades pesan lo mismo. ¿Cuánto pesa el ladrillo entero?'],
  answer: '2 kg', idea: 'Dibuja el ladrillo en **dos mitades**: una mitad es el «medio ladrillo», así que la otra mitad pesa **1 kg**.',
  steps: ['Un ladrillo = medio ladrillo + medio ladrillo.', 'Un ladrillo = **1 kg** + medio ladrillo.', 'Comparando: la otra mitad pesa **1 kg**, así que medio ladrillo = 1 kg.', 'El ladrillo entero = 1 + 1 = **2 kg**. Comprueba: 1 kg + medio ladrillo (1 kg) = 2 kg ✓.'],
  film: [
    { clear: true, say: 'Un ladrillo pesa un kilo más medio ladrillo. Mucha gente dice enseguida: un kilo y medio. ¡Vamos a comprobarlo con un dibujo!', show: [{ t: 'h', x: '🧱 El ladrillo misterioso' }, { t: 'eq', k: 'e', x: '🧱 = 1 kg + medio 🧱' }] },
    { say: 'Dibujamos el ladrillo partido en dos mitades iguales.', show: [{ t: 'row', k: 'r', items: ['#ffa94d|½', '#ffa94d|½'], gap: 300 }] },
    { say: 'Una de las mitades es el medio ladrillo del problema. Así que la otra mitad tiene que ser el kilo.', show: [{ t: 'row', k: 'r', items: ['#ffa94d|½', '!1 kg'] }] },
    { say: 'Pero las dos mitades pesan lo mismo. Así que la primera mitad también pesa un kilo.', show: [{ t: 'row', k: 'r', items: ['!1 kg', '!1 kg'] }, { t: 'eq', k: 'e', x: 'medio 🧱 = **1 kg**' }] },
    { clear: true, say: 'Un kilo más un kilo: el ladrillo pesa dos kilos. Comprobamos: un kilo, más medio ladrillo, que es otro kilo, dos. ¡Cuadra!', show: [{ t: 'eq', x: '🧱 = 1 kg + 1 kg = **2 kg** ✓' }, { t: 'ans', x: '2 kg' }] },
    { say: 'La idea clave: dibuja el problema. Con el dibujo se ve que medio ladrillo pesa un kilo.', show: [{ t: 'idea', x: 'Dibuja **dos mitades**: si una es «medio ladrillo», la otra pesa **1 kg**.' }] },
  ] },

{ id: 'campanas', level: 1, emoji: '🔔', title: 'Las campanadas', cat: 'Contar los espacios',
  q: 'El reloj de la plaza da las **6** con **6 campanadas**. Desde la primera campanada hasta la última pasan **5 segundos**.\n\nCuando da las **12**, con **12 campanadas**, ¿cuántos segundos pasan desde la primera hasta la última?',
  qSay: 'El reloj de la plaza da las seis con seis campanadas. Desde la primera campanada hasta la última pasan cinco segundos. Cuando da las doce, con doce campanadas, ¿cuántos segundos pasan desde la primera hasta la última?',
  ask: '¿Cuántos segundos?', ph: 'Un número', ans: { num: 11, also: [12, 1, 5, 6] },
  traps: [{ v: 10, m: 'Parece el doble… pero ¿cuántos **espacios** hay entre 6 campanadas? Dibújalas.' }, { v: 12, m: '¿Cuánto tiempo pasa entre una campanada y la siguiente? Cuenta los **espacios**, no las campanadas.' }, { v: 1, m: 'Ese es el tiempo entre dos campanadas seguidas. ¿Y desde la primera hasta la última?' }, { v: 13, m: 'Dibuja 12 campanadas en fila: ¿cuántos espacios hay entre ellas?' }],
  hints: ['**Dibuja** las 6 campanadas como puntos en una línea.',
    'Entre 6 campanadas, ¿cuántos **espacios** hay? En esos espacios pasan los 5 segundos.',
    '6 campanadas → 5 espacios → cada espacio dura 1 segundo. ¿Cuántos espacios hay entre 12 campanadas?',
    'Entre 12 campanadas hay un espacio menos que campanadas. Cada espacio, 1 segundo.'],
  answer: '11 segundos', idea: 'El tiempo pasa en los **espacios** entre campanadas, y siempre hay **un espacio menos** que campanadas.',
  steps: ['6 campanadas tienen **5** espacios → 5 segundos : 5 = **1 segundo** por espacio.', '12 campanadas tienen **11** espacios.', '11 × 1 segundo = **11 segundos** (¡no 10!).'],
  film: [
    { clear: true, say: 'A las seis, seis campanadas, y de la primera a la última pasan cinco segundos. Mucha gente piensa: doce es el doble de seis, así que diez segundos. Vamos a verlo.', show: [{ t: 'row', k: 'r', items: Array(6).fill('🔔'), gap: 200 }] },
    { say: 'Fíjate en los espacios entre campanadas. Entre seis campanadas solo hay cinco espacios.', show: [{ t: 'row', k: 'r', sm: true, items: ['🔔', '!1', '🔔', '!2', '🔔', '!3', '🔔', '!4', '🔔', '!5', '🔔'], gap: 90 }] },
    { say: 'Los cinco segundos se reparten en cinco espacios: un segundo cada uno.', show: [{ t: 'eq', x: '5 segundos : 5 espacios = **1 segundo**' }] },
    { clear: true, say: 'A las doce hay doce campanadas. Y entre ellas, once espacios. Siempre un espacio menos que campanadas.', show: [{ t: 'row', sm: true, items: Array(12).fill('🔔'), gap: 80 }, { t: 'eq', x: '12 campanadas → **11** espacios' }] },
    { say: 'Once espacios de un segundo: once segundos.', show: [{ t: 'eq', x: '11 × 1 = **11** segundos' }, { t: 'ans', x: '11 segundos' }] },
    { clear: true, say: 'La idea clave: cuenta los espacios, no las campanadas. Siempre hay uno menos.', show: [{ t: 'ans', x: '11 segundos' }, { t: 'idea', x: 'Cuenta los **espacios**: siempre hay **uno menos** que campanadas.' }] },
  ] },

{ id: 'barco', level: 1, emoji: '🚢', title: 'La escalera del barco', cat: 'Imaginar la situación',
  q: 'Un barco está en el puerto. Por un costado cuelga una **escalera de cuerda**, y **10 peldaños** quedan por encima del agua.\n\nSube la marea: el agua sube **lo que mide 1 peldaño cada hora**.\n\nDespués de **3 horas**, ¿cuántos peldaños quedan por encima del agua?',
  qSay: 'Un barco está en el puerto. Por un costado cuelga una escalera de cuerda, y diez peldaños quedan por encima del agua. Sube la marea: el agua sube lo que mide un peldaño cada hora. Después de tres horas, ¿cuántos peldaños quedan por encima del agua?',
  pic: `<svg viewBox="0 0 420 300">${barco(0)}</svg>`,
  ask: '¿Cuántos peldaños fuera del agua?', ph: 'Un número', ans: { num: 10, also: [1, 3] },
  traps: [{ v: 7, m: 'Has hecho la cuenta… pero ¿has imaginado la escena de verdad? Mira bien el dibujo.' }, { v: 13, m: 'El agua sube, no baja. Y el barco… ¿qué hace?' }, { v: 0, m: 'Has hecho la cuenta… pero ¿has imaginado la escena de verdad? Mira bien el dibujo.' }],
  why: '¿Por qué?',
  hints: ['Antes de hacer cuentas, **imagina la escena** de verdad: un barco en el puerto, y el agua subiendo.',
    'Mira el dibujo: el **muro** del puerto está fijo en el suelo. ¿Y el barco? ¿Está fijo?',
    'Un barco **flota**. ¿Qué le pasa a algo que flota cuando sube el agua?',
    'El barco sube con el agua, y la escalera está atada al barco. ¿Cambia el número de peldaños que quedan fuera?'],
  answer: '10 peldaños (el barco flota y sube con el agua)', idea: 'Antes de hacer cuentas, **imagina la situación**: el barco flota, sube con la marea, y la escalera sube con él.',
  steps: ['El barco **flota**: cuando el agua sube, el barco sube lo mismo.', 'La escalera está atada al barco: también sube lo mismo.', 'Siguen quedando **10** peldaños fuera. (10 − 3 = 7 solo sería verdad si la escalera estuviera clavada al muelle.)'],
  film: [
    { clear: true, say: 'Un barco en el puerto, con una escalera de cuerda colgando. Diez peldaños fuera del agua. A la izquierda, el muro del puerto, con marcas para medir la marea.', show: [{ t: 'svg', vb: '0 0 420 300', h: '66%', x: barco(0) }] },
    { say: 'Sube la marea: un peldaño cada hora. Mucha gente calcula: diez menos tres, siete. Pero, ¿qué hace un barco cuando sube el agua?', show: [{ t: 'p', x: '10 − 3 = 7? 🤔' }] },
    { clear: true, say: '¡Flota! El barco sube con el agua. Y la escalera, que está atada al barco, sube también.', show: [{ t: 'svg', vb: '0 0 420 300', h: '66%', x: barco(3) }] },
    { say: 'En el muro del puerto, el agua ha subido tres marcas. Pero en la escalera siguen quedando diez peldaños fuera.', show: [{ t: 'ans', x: '10 peldaños' }] },
    { clear: true, say: 'La idea clave: antes de hacer cuentas, imagina lo que pasa de verdad.', show: [{ t: 'ans', x: '10 peldaños' }, { t: 'idea', x: 'Antes de calcular, **imagina la escena**: el barco **flota** y sube con el agua.' }] },
  ] },

// --- Nivel 2 ---
{ id: 'canicas', level: 2, emoji: '🔵', title: 'Las canicas', cat: 'Lo que no cambia',
  q: 'Ana tiene **25 canicas** y Bea tiene **5**. Ana le da algunas canicas a Bea, y ahora **Bea tiene el doble que Ana**.\n\n¿Cuántas canicas le ha dado Ana a Bea?',
  qSay: 'Ana tiene veinticinco canicas y Bea tiene cinco. Ana le da algunas canicas a Bea, y ahora Bea tiene el doble que Ana. ¿Cuántas canicas le ha dado Ana a Bea?',
  ask: '¿Cuántas le ha dado?', ph: 'Un número', ans: { num: 15, also: [10, 20, 30, 3] },
  traps: [{ v: 10, m: 'Esas son las que le **quedan** a Ana. ¿Cuántas le ha **dado**?' }, { v: 20, m: 'Esas son las que tiene Bea al final. ¿Cuántas le ha dado Ana?' }, { v: 5, m: 'Comprueba: si Ana le da 5, Ana tiene 20 y Bea 10. ¿Bea tiene el doble?' }, { v: 30, m: 'Ese es el total de canicas. Ahora piensa cómo se reparte al final.' }],
  why: '¿Cómo lo has pensado?',
  hints: ['Hay algo que **no cambia** cuando Ana le da canicas a Bea. ¿Qué es?',
    'El **total** de canicas no cambia: 25 + 5 = 30.',
    'Al final Bea tiene el doble que Ana: si Ana tiene **una parte**, Bea tiene **dos partes** iguales. 30 canicas en 3 partes…',
    'Al final Ana tiene 10 y Bea 20. Ana empezó con 25: ¿cuántas ha dado?'],
  answer: '15 canicas (al final Ana tiene 10 y Bea 20)', idea: 'Cuando las cosas pasan de uno a otro, **el total no cambia**. Empieza por el total y repártelo.',
  steps: ['Total: 25 + 5 = **30** canicas, y no cambia.', 'Al final, Ana = 1 parte y Bea = 2 partes → 3 partes = 30 → 1 parte = **10**.', 'Ana acaba con 10 y Bea con 20 (el doble ✓).', 'Ana tenía 25 y acaba con 10 → ha dado 25 − 10 = **15**.'],
  film: [
    { clear: true, say: 'Ana tiene veinticinco canicas y Bea cinco. Ana le da algunas a Bea, y al final Bea tiene el doble que Ana.', show: [{ t: 'tbl', k: 't', head: true, rows: [['', 'Ana', 'Bea'], ['Al principio', 25, 5], ['Al final', '?', '?']] }] },
    { say: 'Las canicas pasan de una a otra, pero no desaparecen. El total no cambia: treinta.', show: [{ t: 'eq', k: 'e', x: 'Total: 25 + 5 = **30**, siempre' }] },
    { clear: true, say: 'Al final, Bea tiene el doble. Si Ana tiene una parte, Bea tiene dos partes iguales. Tres partes en total.', show: [{ t: 'row', k: 'r', items: ['#ffc9c9|A', '#a5d8ff|B', '#a5d8ff|B'], gap: 250 }, { t: 'eq', k: 'e', x: '3 partes = 30 canicas' }] },
    { say: 'Treinta entre tres: diez cada parte. Ana tiene diez y Bea veinte.', show: [{ t: 'row', k: 'r', items: ['#ffc9c9|10', '#a5d8ff|10', '#a5d8ff|10'] }, { t: 'eq', k: 'e', x: '30 : 3 = **10** → Ana 10, Bea 20' }] },
    { clear: true, say: 'Ana empezó con veinticinco y acaba con diez. Le ha dado quince.', show: [{ t: 'tbl', head: true, rows: [['', 'Ana', 'Bea'], ['Al principio', 25, 5], ['Al final', '!10', '!20']] }, { t: 'eq', x: '25 − 10 = **15**' }, { t: 'ans', x: '15 canicas' }] },
    { clear: true, say: 'La idea clave: cuando las cosas pasan de uno a otro, el total no cambia. Empieza por el total.', show: [{ t: 'ans', x: '15 canicas' }, { t: 'idea', x: 'Pasan de uno a otro → **el total no cambia**. Empieza por ahí.' }] },
  ] },

{ id: 'torneo', level: 2, emoji: '🎾', title: 'El torneo de tenis', cat: 'Contar de otra forma',
  q: 'En un torneo de tenis hay **32 jugadores**. En cada partido juegan dos, y **el que pierde queda eliminado**. Se juega hasta que solo queda **el campeón**.\n\n¿Cuántos **partidos** se juegan en total?',
  qSay: 'En un torneo de tenis hay treinta y dos jugadores. En cada partido juegan dos, y el que pierde queda eliminado. Se juega hasta que solo queda el campeón. ¿Cuántos partidos se juegan en total?',
  ask: '¿Cuántos partidos?', ph: 'Un número', ans: { num: 31, also: [16, 8, 4, 2, 1, 32] },
  traps: [{ v: 16, m: 'Esos son los partidos de la **primera ronda**. ¿Y después?' }, { v: 32, m: 'Casi. ¿El campeón pierde algún partido?' }, { v: 30, m: 'Revisa las rondas: 16, 8, 4, 2… ¿y la final?' }, { v: 64, m: 'En cada partido juegan dos, pero solo **uno** queda eliminado.' }, { v: 15, m: '¿Has contado los 16 partidos de la primera ronda?' }, { v: 63, m: 'Has sumado **jugadores**. En cada partido juegan dos: ¿cuántos **partidos** hay en cada ronda?' }, { v: 62, m: 'Has sumado **jugadores**. En cada partido juegan dos: ¿cuántos **partidos** hay en cada ronda?' }],
  why: '¿Cómo lo has contado?',
  hints: ['Prueba primero con un torneo pequeño, de **4 jugadores**. ¿Cuántos partidos hay?',
    'Con 32 jugadores, en la primera ronda hay 16 partidos y quedan 16 jugadores. Sigue ronda a ronda.',
    'Hay un truco más rápido: en cada partido queda eliminado **un** jugador. ¿Cuántos jugadores tienen que quedar eliminados?',
    'Quedan eliminados todos menos el campeón: 32 − 1. Y cada partido elimina a uno.'],
  answer: '31 partidos', idea: 'Cada partido elimina **a un jugador**. Para que quede solo el campeón hay que eliminar a 31 → **31 partidos**.',
  steps: ['Ronda a ronda: 16 + 8 + 4 + 2 + 1 = **31** partidos.', 'Más rápido: cada partido elimina a **un** jugador.', 'Hay que eliminar a todos menos al campeón: 32 − 1 = **31** → 31 partidos.', '¡Con 1000 jugadores serían 999 partidos, sin contar rondas!'],
  film: [
    { clear: true, say: 'Treinta y dos jugadores. En cada partido, el que pierde se va a casa. Hasta que solo queda el campeón.', show: [{ t: 'h', x: '🎾 Torneo de 32 jugadores' }, { t: 'eq', x: '32 jugadores → 🏆 1 campeón' }] },
    { say: 'Podemos contar ronda a ronda. Primera ronda, dieciséis partidos. Quedan dieciséis jugadores: ocho partidos. Luego cuatro, dos, y la final.', show: [{ t: 'tbl', head: true, rows: [['Ronda', '1.ª', '2.ª', 'Cuartos', 'Semifinal', 'Final'], ['Partidos', 16, 8, 4, 2, 1]] }] },
    { say: 'Dieciséis más ocho más cuatro más dos más uno: treinta y uno.', show: [{ t: 'eq', x: '16 + 8 + 4 + 2 + 1 = **31**' }] },
    { clear: true, say: 'Pero hay un truco más rápido. En cada partido pierde uno, y se va a casa. Un partido, un eliminado.', show: [{ t: 'eq', x: '1 partido = **1** eliminado' }] },
    { say: 'Al final se han ido todos menos el campeón: treinta y uno. Así que hubo treinta y un partidos.', show: [{ t: 'eq', x: '32 − 1 = **31** eliminados → **31** partidos' }, { t: 'ans', x: '31 partidos' }] },
    { clear: true, say: 'La idea clave: cuenta de otra forma. En vez de contar partidos, cuenta a los que pierden.', show: [{ t: 'ans', x: '31 partidos' }, { t: 'idea', x: 'Cuenta a los que **pierden**: cada partido elimina a **uno**.' }] },
  ] },

{ id: 'botella', level: 2, emoji: '🫙', title: 'El bote de agua', cat: 'Comparar',
  q: 'Un bote **lleno** de agua pesa **1000 gramos**. El mismo bote **lleno hasta la mitad** pesa **600 gramos**.\n\n¿Cuánto pesa el bote **vacío**?',
  qSay: 'Un bote lleno de agua pesa mil gramos. El mismo bote, lleno hasta la mitad, pesa seiscientos gramos. ¿Cuánto pesa el bote vacío?',
  ask: '¿Cuántos gramos?', ph: 'Un número', ans: { num: 200, also: [400, 800, 1000, 600, 2] },
  traps: [{ v: 400, m: 'Eso pesa **la mitad del agua**. ¿Y el bote solo?' }, { v: 500, m: 'La mitad de 1000 es 500… pero ¡el bote también pesa algo!' }, { v: 800, m: 'Eso pesa toda el agua. ¿Y el bote solo?' }, { v: 100, m: 'Comprueba: si el bote pesara 100 g, toda el agua pesaría 900 g. Entonces, lleno hasta la mitad, ¿pesaría 600 g?' }],
  hints: ['Compara los dos botes: ¿qué tiene uno que no tenga el otro?',
    'La diferencia, 1000 − 600 = 400 gramos, es lo que pesa **la mitad del agua**.',
    'Si la mitad del agua pesa 400 g, ¿cuánto pesa **toda** el agua?',
    'Toda el agua pesa 800 g, y el bote lleno pesa 1000 g. ¿Qué queda si quitas el agua?'],
  answer: '200 gramos', idea: '**Compara** los dos botes: la diferencia es la mitad del agua (400 g). Con eso sabes lo que pesa el agua, y lo que sobra es el bote.',
  steps: ['Lleno − a la mitad = 1000 − 600 = **400 g** = la mitad del agua.', 'Toda el agua: 2 × 400 = **800 g**.', 'Bote vacío: 1000 − 800 = **200 g**.', 'Comprueba: 200 + 400 = 600 ✓.'],
  film: [
    { clear: true, say: 'Lleno, mil gramos. A la mitad, seiscientos. Mucha gente dice: la mitad de mil, quinientos. ¡Pero el bote también pesa!', show: [{ t: 'tbl', head: true, rows: [['', 'Pesa'], ['🫙 + 💧💧 lleno', '1000 g'], ['🫙 + 💧 a la mitad', '600 g']] }] },
    { say: 'Comparamos. El bote lleno tiene la mitad del agua de más. Esa mitad del agua pesa mil menos seiscientos: cuatrocientos gramos.', show: [{ t: 'eq', x: '💧 = 1000 − 600 = **400 g**' }] },
    { say: 'Así que toda el agua, las dos mitades, pesa ochocientos gramos.', show: [{ t: 'eq', x: '💧💧 = 2 × 400 = **800 g**' }] },
    { clear: true, say: 'El bote lleno pesa mil. Si quitamos los ochocientos del agua, queda el bote: doscientos gramos.', show: [{ t: 'eq', x: '🫙 = 1000 − 800 = **200 g**' }, { t: 'ans', x: '200 g' }] },
    { say: 'Comprobamos: doscientos del bote, más cuatrocientos de la mitad del agua, seiscientos. ¡Cuadra!', show: [{ t: 'eq', x: '200 + 400 = 600 ✓' }] },
    { clear: true, say: 'La idea clave: compara las dos situaciones. La diferencia te dice cuánto pesa lo que ha cambiado.', show: [{ t: 'ans', x: '200 g' }, { t: 'idea', x: '**Compara**: la diferencia es lo que pesa el agua que falta.' }] },
  ] },

// --- Nivel 3 ---
{ id: 'gallinas', level: 3, emoji: '🐔', title: 'Las gallinas ponedoras', cat: 'Ir a uno',
  q: '**3 gallinas** ponen **3 huevos** en **3 días**.\n\nA ese mismo ritmo, ¿cuántos huevos ponen **6 gallinas** en **6 días**?',
  qSay: 'Tres gallinas ponen tres huevos en tres días. A ese mismo ritmo, ¿cuántos huevos ponen seis gallinas en seis días?',
  ask: '¿Cuántos huevos?', ph: 'Un número', ans: { num: 12, also: [1, 2, 3, 6] },
  traps: [{ v: 6, m: '¡Es lo que parece! Comprueba con **una sola** gallina: ¿cuántos huevos pone en 3 días?' }, { v: 36, m: 'Ve primero a **una** gallina: ¿cuántos huevos pone en 3 días?' }, { v: 24, m: 'Revisa: ¿cuántos huevos pone **una** gallina en 6 días?' }, { v: 18, m: 'Paso a paso: primero, ¿cuántos huevos pone **una** gallina en 3 días?' }],
  hints: ['Empieza por **una sola gallina**. Si 3 gallinas ponen 3 huevos en 3 días, ¿cuántos pone **una** gallina en esos 3 días?',
    'Una gallina pone **1 huevo cada 3 días**. ¿Cuántas veces caben 3 días en 6 días?',
    '¿Cuántos huevos pone **una** gallina en 6 días? Cuando lo sepas, piensa en las 6 gallinas.',
    'Una gallina pone 2 huevos en 6 días. Tienes 6 gallinas: multiplica.'],
  answer: '12 huevos', idea: 'Ve primero **a uno**: ¿cuánto hace **una** gallina? Después, multiplica por los días y por las gallinas.',
  steps: ['3 gallinas, 3 huevos → cada gallina pone **1 huevo cada 3 días**.', 'En 6 días, cada gallina pone **2** huevos.', '6 gallinas × 2 huevos = **12** huevos.', '(Doble de gallinas → doble de huevos; doble de días → doble otra vez: 3 × 2 × 2 = 12.)'],
  film: [
    { clear: true, say: 'Tres gallinas, tres huevos, tres días. Mucha gente contesta: seis gallinas, seis días, seis huevos. ¡Pero no!', show: [{ t: 'row', items: ['🐔', '🐔', '🐔'] }, { t: 'eq', x: '3 gallinas · 3 días → 🥚🥚🥚' }] },
    { say: 'Vamos primero a una sola gallina. Si tres gallinas ponen tres huevos, cada una pone uno. Una gallina pone un huevo cada tres días.', show: [{ t: 'eq', k: 'e', x: '🐔 · 3 días → 🥚' }] },
    { say: 'En seis días, el doble de tiempo, una gallina pone dos huevos.', show: [{ t: 'eq', k: 'e', x: '🐔 · 6 días → 🥚🥚' }] },
    { clear: true, say: 'Y tenemos seis gallinas, cada una con dos huevos. Seis por dos, doce.', show: [{ t: 'row', items: Array(6).fill('🐔'), gap: 100 }, { t: 'row', sm: true, items: Array(12).fill('🥚'), gap: 70 }, { t: 'eq', x: '6 × 2 = **12** huevos' }] },
    { clear: true, say: 'Fíjate: doble de gallinas, doble de huevos. Doble de días, doble otra vez. Tres, por dos, por dos: doce.', show: [{ t: 'eq', x: '3 × 2 × 2 = **12**' }, { t: 'ans', x: '12 huevos' }] },
    { clear: true, say: 'La idea clave: ve primero a uno. ¿Cuánto hace una sola gallina? Luego, multiplica.', show: [{ t: 'ans', x: '12 huevos' }, { t: 'idea', x: 'Ve primero **a uno**: ¿cuánto pone **una** gallina? Luego multiplica.' }] },
  ] },

{ id: 'nidosnitres', level: 3, emoji: '🎯', title: 'Ni entre 2 ni entre 3', cat: 'Buscar el patrón',
  q: '¿Cuántos números del **1 al 100** **no** se pueden dividir exactamente **ni entre 2 ni entre 3**?\n(Por ejemplo, el 7 cuenta: 7 : 2 y 7 : 3 tienen resto. El 9 no cuenta: 9 : 3 = 3, exacto.)',
  qSay: '¿Cuántos números del uno al cien no se pueden dividir exactamente, ni entre dos, ni entre tres? Por ejemplo, el siete cuenta: siete entre dos y siete entre tres tienen resto. El nueve no cuenta: nueve entre tres es tres, exacto.',
  ask: '¿Cuántos números?', ph: 'Un número', ans: { num: 33, also: [1, 2, 3, 5, 6, 16, 32, 96, 97, 100] },
  traps: [{ v: 17, m: 'Has quitado los de la tabla del 2 y los de la del 3… pero algunos, como el 6 o el 12, ¡los has quitado **dos veces**!' }, { v: 50, m: 'Esos son los que no se dividen entre 2. Pero algunos se dividen entre 3, como el 9 o el 15.' }, { v: 67, m: 'Esos son los que **sí** se dividen entre 2 o entre 3. Te preguntamos por los otros.' }, { v: 32, m: 'Casi. Revisa el final: ¿qué pasa con 97, 98, 99 y 100?' }, { v: 34, m: 'Casi. Revisa el final: ¿qué pasa con 97, 98, 99 y 100?' }, { v: 16, m: 'Esos son los **grupos** de 6. ¿Cuántos números valen en cada grupo?' }],
  why: '¿Cómo los has contado?',
  hints: ['Mira los números **de 6 en 6**: del 1 al 6, ¿cuáles valen?',
    'Del 1 al 6 solo valen el **1** y el **5**. Del 7 al 12, el 7 y el 11. ¡Siempre **2 de cada 6**!',
    'Del 1 al 96 hay 96 : 6 = 16 grupos de 6. ¿Cuántos números valen ahí? Luego mira los que faltan: 97, 98, 99 y 100.',
    'En los 16 grupos valen 16 × 2 = 32. Ahora revisa 97, 98, 99 y 100 uno a uno.'],
  answer: '33 números', idea: 'Busca el **patrón que se repite**: en cada grupo de 6 números seguidos, solo 2 no se dividen ni entre 2 ni entre 3.',
  steps: ['Del 1 al 6 valen solo **1 y 5**. Y el patrón se repite cada 6: 7 y 11, 13 y 17…', 'Del 1 al 96 hay 96 : 6 = **16** grupos → 16 × 2 = **32** números.', 'Quedan 97, 98, 99, 100: 98 y 100 se dividen entre 2 y 99 entre 3 → solo vale el **97**.', 'Total: 32 + 1 = **33**.'],
  film: [
    { clear: true, say: 'Escribimos los números de seis en seis. Del uno al seis, ¿cuáles no se dividen ni entre dos ni entre tres?', show: [{ t: 'grid', k: 'g', n: 18, cols: 6 }] },
    { say: 'El dos, el cuatro y el seis se dividen entre dos. El tres, entre tres. Solo quedan el uno y el cinco.', show: [{ t: 'grid', k: 'g', n: 18, cols: 6, hl: [1, 5], off: [2, 3, 4, 6] }] },
    { say: 'Y en cada fila pasa lo mismo: siempre quedan dos, en las mismas columnas. Siete y once. Trece y diecisiete.', show: [{ t: 'grid', k: 'g', n: 18, cols: 6, hl: [1, 5, 7, 11, 13, 17], off: [2, 3, 4, 6, 8, 9, 10, 12, 14, 15, 16, 18] }] },
    { clear: true, say: 'Del uno al noventa y seis hay dieciséis filas de seis. Dieciséis por dos: treinta y dos.', show: [{ t: 'eq', x: '96 : 6 = **16** filas' }, { t: 'eq', x: '16 × 2 = **32**' }] },
    { say: 'Quedan noventa y siete, noventa y ocho, noventa y nueve y cien. El noventa y ocho y el cien son pares. El noventa y nueve se divide entre tres. Solo vale el noventa y siete.', show: [{ t: 'row', items: ['+97', '~98', '~99', '~100'] }] },
    { clear: true, say: 'Treinta y dos más uno: treinta y tres números.', show: [{ t: 'eq', x: '32 + 1 = **33**' }, { t: 'ans', x: '33 números' }] },
    { say: 'La idea clave: busca el patrón que se repite, cuenta un grupo y multiplica. Y revisa lo que sobra al final.', show: [{ t: 'idea', x: 'Busca el **patrón**: 2 de cada 6. Y revisa **el final**.' }] },
  ] },

{ id: 'producto', level: 3, emoji: '✖️', title: 'El mayor producto', cat: 'Construir el mejor número',
  q: 'Con las cifras **1, 2, 3 y 4** (usando cada cifra **una sola vez**) formas **dos números de dos cifras** y los **multiplicas**.\n\n¿Cuál es el **mayor resultado** posible?',
  qSay: 'Con las cifras uno, dos, tres y cuatro, usando cada cifra una sola vez, formas dos números de dos cifras, y los multiplicas. ¿Cuál es el mayor resultado posible?',
  ask: '¿Cuál es el mayor resultado?', ph: 'Un número', ans: { num: 1312, also: [41, 32, 42, 31, 1302, 43, 21, 903] },
  traps: [{ v: 1302, m: '¡Muy cerca! Prueba a cambiar de sitio las cifras de las **unidades**.' }, { v: 903, m: 'Pon las cifras grandes en las **decenas**.' }, { v: 4321, m: 'Tienen que ser **dos** números de dos cifras, y multiplicarlos.' }, { v: 1271, m: 'Revisa: ¿has usado cada cifra una sola vez?' }],
  why: '¿Cómo sabes que es el mayor?',
  hints: ['Para que el producto sea grande, ¿dónde tienen que ir las cifras grandes: en las **decenas** o en las unidades?',
    'El 4 y el 3 van en las decenas: 4_ × 3_. Quedan el 1 y el 2, y hay **dos formas** de ponerlos. ¡Prueba las dos!',
    'Las dos formas son 42 × 31 y 41 × 32. Calcula las dos.',
    '42 × 31 = 1302. Ahora calcula 41 × 32 y compara.'],
  answer: '1312 (41 × 32)', idea: 'Cifras grandes en las **decenas**. Y si dos números suman lo mismo, cuanto **más parecidos** sean, mayor es su producto.',
  steps: ['Las decenas valen más → el 4 y el 3 van delante: 4_ × 3_.', 'Dos formas para el 1 y el 2: 42 × 31 = 1302 y 41 × 32 = **1312**.', 'Gana **41 × 32**: los dos suman 73, pero 41 y 32 están más igualados que 42 y 31.', 'Las demás opciones son menores: por ejemplo, 43 × 21 = 903.'],
  film: [
    { clear: true, say: 'Cifras uno, dos, tres y cuatro. Dos números de dos cifras, y los multiplicamos. ¿Cuál es el mayor resultado?', show: [{ t: 'row', items: ['1', '2', '3', '4'] }] },
    { say: 'Las decenas valen diez veces más. Así que el cuatro y el tres van delante.', show: [{ t: 'eq', k: 'e', x: '**4**_ × **3**_' }] },
    { say: 'Quedan el uno y el dos. Primera forma: cuarenta y dos por treinta y uno. Sale mil trescientos dos.', show: [{ t: 'eq', k: 'e', x: '42 × 31 = 1302' }] },
    { say: 'Segunda forma: cuarenta y uno por treinta y dos. Sale mil trescientos doce. ¡Un poco más!', show: [{ t: 'eq', k: 'e2', x: '41 × 32 = **1312**' }, { t: 'ans', x: '1312' }] },
    { clear: true, say: '¿Por qué gana? Las dos parejas suman setenta y tres. Pero cuarenta y uno y treinta y dos están más igualados. Pasa siempre: cinco por cinco, veinticinco, es más que nueve por uno, nueve.', show: [{ t: 'eq', x: '42 + 31 = 73 · 41 + 32 = 73' }, { t: 'p', x: 'Misma suma: gana la pareja **más igualada** (5 × 5 = 25 > 9 × 1 = 9)' }] },
    { clear: true, say: 'La idea clave: las cifras grandes, delante. Y si suman lo mismo, cuanto más parecidos son los números, mayor es el producto.', show: [{ t: 'ans', x: '1312' }, { t: 'idea', x: 'Grandes **delante**; y, con la misma suma, gana la pareja **más igualada**.' }] },
  ] },

// --- Nivel 4 ---
{ id: 'cubo', level: 4, emoji: '🧊', title: 'El cubo pintado', cat: 'Ver en 3D',
  q: 'Un **cubo grande** está hecho con **27 cubitos** (3 × 3 × 3). Pintamos de rojo **todas sus caras por fuera**, y después lo separamos en los 27 cubitos.\n\n¿Cuántos cubitos tienen **exactamente 2 caras** pintadas?',
  qSay: 'Un cubo grande está hecho con veintisiete cubitos, tres por tres por tres. Pintamos de rojo todas sus caras por fuera, y después lo separamos en los veintisiete cubitos. ¿Cuántos cubitos tienen exactamente dos caras pintadas?',
  pic: `<svg viewBox="0 0 300 320">${cubo([])}</svg>`,
  ask: '¿Cuántos cubitos?', ph: 'Un número', ans: { num: 12, also: [8, 6, 1, 27, 2, 3, 4] },
  traps: [{ v: 8, m: 'Esos son los de las **esquinas**: tienen 3 caras pintadas.' }, { v: 6, m: 'Esos son los del **centro de cada cara**: tienen 1 sola cara pintada.' }, { v: 24, m: 'Cuidado: cada borde lo comparten **dos** caras. ¿Has contado algún cubito dos veces?' }, { v: 1, m: 'Ese es el del centro, escondido: no tiene ninguna cara pintada.' }, { v: 9, m: 'Esos son los que se ven en el dibujo. ¡Algunos están escondidos detrás!' }, { v: 26, m: 'Esos son todos los que tienen **alguna** cara pintada. ¿Cuántos tienen **exactamente 2**?' }, { v: 4, m: 'Esos son los bordes de **una** cara. ¡El cubo tiene más caras y más bordes!' }],
  hints: ['Piensa **dónde** está cada cubito: en una esquina, en el medio de un **borde** (arista), en el centro de una cara, o escondido dentro.',
    'Los de las **esquinas** tienen 3 caras pintadas. Los del **centro de una cara**, 1. ¿Y los del medio de un borde?',
    'En el medio de cada borde (arista) del cubo hay un cubito con 2 caras pintadas. ¿Cuántas aristas tiene un cubo?',
    'Cuenta las aristas: 4 arriba, 4 abajo y 4 de pie.'],
  answer: '12 cubitos', idea: 'Clasifica cada cubito por **dónde está**: esquina (3 caras), arista (2), centro de cara (1), dentro (0). Los de 2 caras están en las **12 aristas**.',
  steps: ['Esquinas: **8** cubitos con 3 caras pintadas.', 'Medio de cada arista: **12** aristas → **12** cubitos con 2 caras.', 'Centro de cada cara: **6** cubitos con 1 cara.', 'Dentro: **1** sin pintar. Comprueba: 8 + 12 + 6 + 1 = 27 ✓.'],
  film: [
    { clear: true, say: 'Un cubo de tres por tres por tres, veintisiete cubitos, pintado por fuera. ¿Cuántos cubitos tienen exactamente dos caras pintadas?', show: [{ t: 'svg', k: 'c', vb: '0 0 300 320', h: '62%', x: cubo([]) }] },
    { say: 'Miremos dónde está cada cubito. En las esquinas hay ocho cubitos, cada uno con tres caras pintadas. Aquí ves siete; el octavo está detrás, abajo.', show: [{ t: 'svg', k: 'c', vb: '0 0 300 320', h: '62%', x: cubo([3]) }, { t: 'p', k: 'p', x: 'Esquinas: **8** cubitos con 3 caras' }] },
    { say: 'En el centro de cada cara hay un cubito con una sola cara pintada. Aquí ves tres; los otros tres están en las caras de detrás. Seis caras, seis cubitos.', show: [{ t: 'svg', k: 'c', vb: '0 0 300 320', h: '62%', x: cubo([1]) }, { t: 'p', k: 'p', x: 'Centro de cada cara: **6** con 1 cara' }] },
    { say: 'Y en el medio de cada arista, es decir, de cada borde, hay un cubito con dos caras pintadas. Aquí ves nueve; otros tres están escondidos detrás.', show: [{ t: 'svg', k: 'c', vb: '0 0 300 320', h: '62%', x: cubo([2]) }, { t: 'p', k: 'p', x: 'Medio de cada arista: **2** caras' }] },
    { clear: true, say: 'Un cubo tiene cuatro aristas arriba, cuatro abajo, y cuatro de pie. Doce aristas, doce cubitos.', show: [{ t: 'eq', x: '4 + 4 + 4 = **12** aristas' }, { t: 'ans', x: '12 cubitos' }] },
    { clear: true, say: 'Comprobamos: ocho esquinas, doce aristas, seis caras, y uno escondido dentro. Ocho más doce más seis más uno: veintisiete. ¡Están todos!', show: [{ t: 'tbl', head: true, rows: [['Dónde', 'Esquina', 'Arista', 'Cara', 'Dentro'], ['Caras pintadas', 3, '!2', 1, 0], ['Cubitos', 8, '!12', 6, 1]] }, { t: 'eq', x: '8 + 12 + 6 + 1 = 27 ✓' }] },
    { clear: true, say: 'La idea clave: clasifica cada pieza por dónde está, y comprueba que no te falta ninguna.', show: [{ t: 'ans', x: '12 cubitos' }, { t: 'idea', x: 'Clasifica por **dónde está** cada cubito, y comprueba que suman **27**.' }] },
  ] },

{ id: 'carrera', level: 4, emoji: '🏃', title: 'La carrera de 100 metros', cat: 'Pensar en un momento',
  q: 'En una carrera de **100 metros**, cuando **Ana** llega a la meta, **Bea** va por el metro **90**. En otra carrera de 100 metros, cuando **Bea** llega a la meta, **Carla** va por el metro **90**.\n\nAhora corren **las tres juntas**, cada una a la misma velocidad de siempre. Cuando Ana llega a la meta, ¿**cuántos metros le faltan a Carla**?',
  qSay: 'En una carrera de cien metros, cuando Ana llega a la meta, Bea va por el metro noventa. En otra carrera de cien metros, cuando Bea llega a la meta, Carla va por el metro noventa. Ahora corren las tres juntas, cada una a la misma velocidad de siempre. Cuando Ana llega a la meta, ¿cuántos metros le faltan a Carla?',
  ask: '¿Cuántos metros le faltan a Carla?', ph: 'Un número', ans: { num: 19, also: [81, 90, 100, 9, 10] },
  traps: [{ v: 20, m: '¡Es lo que parece! Pero Carla va 10 m detrás de Bea solo cuando **Bea llega a la meta**. Cuando Ana llega, Bea solo lleva 90 m…' }, { v: 81, m: 'Ahí va Carla cuando Ana llega a la meta. ¿Cuántos metros le **faltan**?' }, { v: 10, m: 'Eso le falta a **Bea**. ¿Y a Carla?' }, { v: 18, m: 'Revisa: por cada 10 metros que corre Bea, Carla corre 9. ¿Cuánto corre Carla mientras Bea corre 90?' }, { v: 80, m: 'Revisa: por cada 10 metros que corre Bea, Carla corre 9. ¿Cuánto corre Carla mientras Bea corre 90?' }],
  why: '¿Cómo lo has pensado?',
  hints: ['Piensa en el momento en que **Ana llega a la meta**: ¿dónde está Bea? ¿Y Carla?',
    'Cuando Ana llega, Bea lleva **90 m**. Y cuando Bea corre 100 m, Carla corre 90 m: por cada **10 m** de Bea, Carla corre **9 m**.',
    'Mientras Bea corre 90 m (9 veces 10 m), ¿cuántos metros corre Carla?',
    'Carla corre 9 veces 9 metros. ¿Cuánto le falta para llegar a 100?'],
  answer: '19 metros (Carla va por el metro 81)', idea: 'Carla **no** va siempre 10 m detrás de Bea: va 1 m detrás por cada 10 m que corre Bea. Cuando Ana llega, Bea lleva 90 m y Carla **81 m**.',
  steps: ['Cuando Ana llega a la meta (100 m), Bea lleva **90 m**.', 'Carla corre **9 m** por cada **10 m** de Bea (90 de cada 100).', 'Mientras Bea corre 90 m = 9 × 10 m, Carla corre 9 × 9 = **81 m**.', 'A Carla le faltan 100 − 81 = **19 m**, no 20.'],
  film: [
    { clear: true, say: 'Ana le saca diez metros a Bea, y Bea le saca diez metros a Carla. Mucha gente piensa: a Carla le faltan veinte. ¡Vamos a ver!', show: [{ t: 'tbl', k: 't', head: true, rows: [['', 'Ana', 'Bea', 'Carla'], ['Cuando Ana llega', '100 m', '90 m', '?']] }] },
    { say: 'Cuando Bea corre cien metros, Carla corre noventa. Es decir, por cada diez metros de Bea, Carla corre nueve.', show: [{ t: 'eq', k: 'e', x: 'Bea 10 m → Carla **9 m**' }] },
    { say: 'Cuando Ana llega a la meta, Bea ha corrido noventa metros: nueve veces diez. Así que Carla ha corrido nueve veces nueve: ochenta y uno.', show: [{ t: 'eq', k: 'e', x: 'Bea 90 m = 9 × 10 → Carla 9 × 9 = **81 m**' }] },
    { say: 'Carla va por el metro ochenta y uno. Le faltan diecinueve metros.', show: [{ t: 'tbl', k: 't', head: true, rows: [['', 'Ana', 'Bea', 'Carla'], ['Cuando Ana llega', '100 m', '90 m', '!81 m']] }, { t: 'eq', k: 'e', x: '100 − 81 = **19 m**' }, { t: 'ans', x: '19 metros' }] },
    { clear: true, say: '¿Por qué no veinte? Porque Carla va diez metros detrás de Bea solo cuando Bea llega a la meta. Cuando Bea lleva noventa, Carla va solo nueve metros detrás. Bea, diez detrás de Ana; Carla, nueve detrás de Bea: diez más nueve, diecinueve.', show: [{ t: 'eq', x: 'Bea 90 m · Carla 81 m → **9 m** detrás' }, { t: 'eq', x: '10 + 9 = **19**' }] },
    { clear: true, say: 'La idea clave: cuidado con sumar ventajas. Piensa en un momento concreto, y en dónde está cada una.', show: [{ t: 'ans', x: '19 metros' }, { t: 'idea', x: 'No sumes ventajas sin pensar: mira **un momento** y dónde está **cada una**.' }] },
  ] },

{ id: 'rectangulos', level: 4, emoji: '🟦', title: 'Rectángulos escondidos', cat: 'Contar con orden',
  q: 'En esta cuadrícula de **2 filas y 3 columnas** hay muchos **rectángulos** escondidos, de distintos tamaños.\n\n¿Cuántos hay en total? (Los cuadrados también cuentan como rectángulos, y la cuadrícula entera también.)',
  qSay: 'En esta cuadrícula de dos filas y tres columnas hay muchos rectángulos escondidos, de distintos tamaños. ¿Cuántos hay en total? Los cuadrados también cuentan como rectángulos, y la cuadrícula entera también.',
  pic: `<svg viewBox="0 0 340 240">${rejilla([])}</svg>`,
  ask: '¿Cuántos rectángulos?', ph: 'Un número', ans: { num: 18, also: [1, 2, 3, 4, 6, 12] },
  traps: [{ v: 6, m: 'Esos son los pequeños. ¿Y los que se forman juntando casillas?' }, { v: 17, m: '¿Has contado la cuadrícula entera?' }, { v: 12, m: '¿Y los rectángulos que ocupan **las dos filas**?' }, { v: 15, m: '¿Has contado los de 2 × 2 casillas y la cuadrícula entera?' }, { v: 9, m: 'Ve por tamaños: ¿cuántos hay de 2 casillas tumbados? ¿Y de pie?' }],
  hints: ['Cuenta **por tamaños**, con orden: primero los de 1 casilla, luego los de 2 casillas…',
    'De una fila de alto: de 1 casilla hay 6, de 2 casillas hay 4 (2 en cada fila) y de 3 casillas hay 2.',
    'Ahora los que ocupan **las dos filas**: de 1 columna de ancho, de 2 columnas y de 3 columnas.',
    'De dos filas: 3 de una columna, 2 de dos columnas y 1 de tres (la cuadrícula entera). Suma todo.'],
  answer: '18 rectángulos', idea: 'Cuenta **por tamaños** y con orden, para no repetir ni olvidar ninguno.',
  steps: ['De 1 fila de alto: 1 casilla → **6**, 2 casillas → **4**, 3 casillas → **2**. Son 12.', 'De 2 filas de alto: 1 columna → **3**, 2 columnas → **2**, 3 columnas → **1**. Son 6.', 'Total: 12 + 6 = **18**.', 'Truco extra: el ancho se puede elegir de 3 + 2 + 1 = 6 formas, y el alto de 3 (fila de arriba, de abajo o las dos): 6 × 3 = 18.'],
  film: [
    { clear: true, say: 'Una cuadrícula de dos filas y tres columnas. ¿Cuántos rectángulos hay? Contamos por tamaños, con orden.', show: [{ t: 'svg', k: 'g', vb: '0 0 340 240', h: '52%', x: rejilla([]) }] },
    { say: 'Los de una casilla: seis.', show: [{ t: 'svg', k: 'g', vb: '0 0 340 240', h: '52%', x: rejilla([[0, 0, 0, 0], [0, 1, 0, 1], [0, 2, 0, 2], [1, 0, 1, 0], [1, 1, 1, 1], [1, 2, 1, 2]]) }, { t: 'p', k: 'p', x: '1 casilla: **6**' }] },
    { say: 'Los de dos casillas, tumbados: dos en cada fila. Cuatro.', show: [{ t: 'svg', k: 'g', vb: '0 0 340 240', h: '52%', x: rejilla([[0, 0, 0, 1], [0, 1, 0, 2], [1, 0, 1, 1], [1, 1, 1, 2]]) }, { t: 'p', k: 'p', x: '2 casillas tumbados: **4**' }] },
    { say: 'Los de tres casillas, una fila entera: dos.', show: [{ t: 'svg', k: 'g', vb: '0 0 340 240', h: '52%', x: rejilla([[0, 0, 0, 2], [1, 0, 1, 2]]) }, { t: 'p', k: 'p', x: '3 casillas tumbados: **2**' }] },
    { say: 'Ahora los que ocupan las dos filas. De una columna de ancho: tres.', show: [{ t: 'svg', k: 'g', vb: '0 0 340 240', h: '52%', x: rejilla([[0, 0, 1, 0], [0, 1, 1, 1], [0, 2, 1, 2]]) }, { t: 'p', k: 'p', x: 'De pie, 1 columna: **3**' }] },
    { say: 'De dos columnas: dos. Y la cuadrícula entera: uno.', show: [{ t: 'svg', k: 'g', vb: '0 0 340 240', h: '52%', x: rejilla([[0, 0, 1, 1], [0, 1, 1, 2], [0, 0, 1, 2]]) }, { t: 'p', k: 'p', x: '2 columnas: **2** · entera: **1**' }] },
    { clear: true, say: 'Sumamos todo. Seis, cuatro y dos: doce. Tres, dos y uno: seis. Doce más seis: dieciocho.', show: [{ t: 'tbl', head: true, rows: [['', '1 columna', '2 columnas', '3 columnas'], ['1 fila', 6, 4, 2], ['2 filas', 3, 2, 1]] }, { t: 'eq', x: '12 + 6 = **18**' }, { t: 'ans', x: '18 rectángulos' }] },
    { clear: true, say: 'La idea clave: cuenta por tamaños y con orden. Así no se te escapa ninguno, ni cuentas uno dos veces.', show: [{ t: 'ans', x: '18 rectángulos' }, { t: 'idea', x: 'Cuenta **por tamaños** y con **orden**: ni repites ni olvidas.' }] },
  ] },
// ===================== Batch 4 (21 Nov 2026): 3 more per level. Answers: verify4.py =====================
// --- Nivel 1 ---
{ id: 'mesas', level: 1, emoji: '🍽️', title: 'La mesa larga', cat: 'Dibujar el problema',
  q: 'En una **mesa cuadrada** se sientan **4 personas**, una en cada lado.\n\nPara una fiesta juntamos **5 mesas** iguales en fila, formando una mesa larga. ¿Cuántas personas se pueden sentar, una en cada lado libre?',
  qSay: 'En una mesa cuadrada se sientan cuatro personas, una en cada lado. Para una fiesta juntamos cinco mesas iguales en fila, formando una mesa larga. ¿Cuántas personas se pueden sentar, una en cada lado libre?',
  pic: `<svg viewBox="0 0 400 200">${mesas(1)}</svg>`,
  ask: '¿Cuántas personas?', ph: 'Un número', ans: { num: 12, also: [5, 2, 10, 6, 4, 1, 3, 8, 20] },
  traps: [{ v: 20, m: 'Has hecho la cuenta… pero ¿has **dibujado** las 5 mesas juntas, como en la fiesta? Cuenta las personas una a una.' }, { v: 10, m: '¿Y en las dos **puntas** de la mesa larga?' }, { v: 11, m: 'Revisa las dos **puntas** de la mesa larga.' }, { v: 16, m: 'Dibuja las 5 mesas juntas y cuenta los lados **libres**, uno a uno.' }, { v: 14, m: 'Dibuja las 5 mesas juntas y cuenta los lados **libres**, uno a uno.' }],
  hints: ['**Dibuja** las mesas juntas y pon una persona en cada lado libre.',
    'Prueba primero con **2 mesas** juntas: ¿cuántas personas caben?',
    'En la mesa larga, cada mesa tiene una persona **arriba** y una **abajo**. ¿Y en las puntas?',
    'Arriba 5, abajo 5, y una en cada punta.'],
  answer: '12 personas', idea: 'Dibuja el problema: al juntar las mesas, los lados que se tocan **desaparecen**.',
  steps: ['Arriba: una persona por mesa → **5**.', 'Abajo: otras **5**.', 'En las dos puntas: **2**.', '5 + 5 + 2 = **12** (no 20: los lados pegados no cuentan).'],
  film: [
    { clear: true, say: 'Una mesa cuadrada: cuatro personas, una en cada lado. ¿Y si juntamos cinco mesas? Mucha gente dice: cinco por cuatro, veinte. ¡Vamos a dibujarlo!', show: [{ t: 'svg', k: 'm', vb: '0 0 400 200', h: '50%', x: mesas(1) }] },
    { say: 'Juntamos dos mesas. Los lados que se tocan quedan pegados: ahí no se sienta nadie. Caben seis.', show: [{ t: 'svg', k: 'm', vb: '0 0 400 200', h: '50%', x: mesas(2) }, { t: 'eq', k: 'e', x: '2 mesas → **6** personas' }] },
    { say: 'Ahora, cinco mesas en fila. Arriba, una persona por mesa: cinco. Abajo, otras cinco.', show: [{ t: 'svg', k: 'm', vb: '0 0 400 200', h: '50%', x: mesas(5) }, { t: 'eq', k: 'e', x: '5 arriba + 5 abajo' }] },
    { say: 'Y en las dos puntas, una persona en cada una. Cinco más cinco más dos: doce.', show: [{ t: 'eq', k: 'e', x: '5 + 5 + 2 = **12**' }, { t: 'ans', x: '12 personas' }] },
    { clear: true, say: 'La idea clave: dibuja el problema. Al juntar las mesas, los lados que se tocan desaparecen.', show: [{ t: 'ans', x: '12 personas' }, { t: 'idea', x: 'Dibújalo: al juntar las mesas, los lados que se tocan **desaparecen**.' }] },
  ] },

{ id: 'lapiz', level: 1, emoji: '✏️', title: 'El cuaderno y el lápiz', cat: 'Comprobar la primera idea',
  q: 'Un **cuaderno** y un **lápiz** cuestan juntos **110 céntimos**.\nEl cuaderno cuesta **100 céntimos más** que el lápiz.\n\n¿Cuántos céntimos cuesta el **lápiz**?',
  qSay: 'Un cuaderno y un lápiz cuestan juntos ciento diez céntimos. El cuaderno cuesta cien céntimos más que el lápiz. ¿Cuántos céntimos cuesta el lápiz?',
  ask: '¿Cuántos céntimos?', ph: 'Un número', ans: { num: 5, also: [105, 110, 100, 10, 2] },
  traps: [{ v: 10, m: 'Comprueba: si el lápiz costara 10, el cuaderno costaría 100 más. ¿Cuánto costarían **juntos**?' }, { v: 105, m: 'Ese es el precio del **cuaderno**. ¿Y el del lápiz?' }, { v: 100, m: 'Comprueba: si el cuaderno costara 100 y el lápiz 10, ¿costaría el cuaderno 100 céntimos **más** que el lápiz?' }, { v: 55, m: 'Comprueba: si el lápiz costara 55, ¿costaría el cuaderno 100 más?' }, { v: 0, m: 'Comprueba: si el lápiz no costara nada, ¿cuánto costarían juntos?' }],
  hints: ['¿Has **comprobado** la primera respuesta que se te ha ocurrido? Súmala con el precio del cuaderno.',
    '**Dibuja** dos barras: el lápiz, y el cuaderno, que es como el lápiz **más 100**.',
    'Las dos barras juntas valen 110. Si quitas los 100 de más, ¿cuánto queda?',
    'Quedan 10 céntimos, y eso es lo que cuestan **dos** lápices.'],
  answer: '5 céntimos (y el cuaderno, 105)', idea: '**Comprueba** siempre la primera idea: con el lápiz a 10, juntos costarían 120, no 110.',
  steps: ['El cuaderno = lápiz + 100.', 'Juntos: lápiz + lápiz + 100 = 110.', 'Dos lápices = 110 − 100 = 10 → un lápiz = **5** céntimos.', 'Comprueba: cuaderno 105, lápiz 5 → 105 − 5 = 100 ✓ y 105 + 5 = 110 ✓.'],
  film: [
    { clear: true, say: 'Un cuaderno y un lápiz cuestan ciento diez céntimos. El cuaderno cuesta cien más. Casi todo el mundo dice: el lápiz, diez céntimos. ¡Comprobemos!', show: [{ t: 'eq', x: '📓 + ✏️ = 110' }, { t: 'eq', x: '📓 = ✏️ + 100' }] },
    { say: 'Si el lápiz costara diez, el cuaderno costaría cien más: ciento diez. Y juntos, ciento veinte. ¡No cuadra!', show: [{ t: 'eq', k: 'c', x: '✏️ 10 → 📓 110 → juntos **120** ✗' }] },
    { clear: true, say: 'Dibujemos. El lápiz es una barra pequeña. El cuaderno es una barra igual, más cien.', show: [{ t: 'row', label: '✏️', items: ['#a5d8ff|✏️'] }, { t: 'row', label: '📓', items: ['#a5d8ff|✏️', '#ffd43b|100'] }] },
    { say: 'Todo junto vale ciento diez. Si quitamos los cien, quedan diez céntimos para dos lápices.', show: [{ t: 'eq', x: '✏️ + ✏️ = 110 − 100 = **10**' }] },
    { say: 'Así que el lápiz cuesta cinco céntimos, y el cuaderno, ciento cinco. Juntos, ciento diez. ¡Ahora sí cuadra!', show: [{ t: 'eq', x: '✏️ = **5** · 📓 = 105 · 5 + 105 = 110 ✓' }, { t: 'ans', x: '5 céntimos' }] },
    { clear: true, say: 'La idea clave: comprueba siempre la primera respuesta que se te ocurre. Si no cuadra, dibuja.', show: [{ t: 'ans', x: '5 céntimos' }, { t: 'idea', x: '**Comprueba** la primera idea. Si no cuadra, dibuja las dos barras.' }] },
  ] },

{ id: 'sumaedades', level: 1, emoji: '👩‍👧', title: 'La suma de edades', cat: 'Pasa para todos',
  q: 'Hoy, **Marta** y **su madre** tienen entre las dos **40 años** (si sumas sus edades, da 40).\n\n¿Cuánto sumarán sus edades **dentro de 5 años**?',
  qSay: 'Hoy, Marta y su madre tienen entre las dos cuarenta años: si sumas sus edades, da cuarenta. ¿Cuánto sumarán sus edades dentro de cinco años?',
  ask: '¿Cuántos años sumarán?', ph: 'Un número', ans: { num: 50, also: [40, 5, 10, 2, 15, 30, 35] },
  traps: [{ v: 45, m: 'Compruébalo con **edades inventadas**: Marta 10 y su madre 30. ¿Cuántos años tendrá cada una dentro de 5 años?' }, { v: 40, m: 'Al pasar 5 años, ¿siguen teniendo la misma edad?' }, { v: 35, m: 'Dentro de 5 años serán **mayores**, no más jóvenes.' }, { v: 80, m: 'Prueba con edades inventadas: Marta 10 y su madre 30. ¿Cuántos años tendrá cada una dentro de 5 años?' }],
  hints: ['Prueba con **edades inventadas** que sumen 40: por ejemplo, Marta 10 y su madre 30.',
    'Dentro de 5 años, ¿cuántos años tendrá Marta? ¿Y su madre?',
    'Las **dos** cumplen años. ¿Cuántos años de más suman entre las dos?',
    'Marta suma 5 años y su madre otros 5: 40 + 10.'],
  answer: '50 años', idea: 'El tiempo pasa **para todos**: 2 personas × 5 años = **10** años más en la suma.',
  steps: ['Ejemplo: Marta 10 y su madre 30 → suman 40.', 'Dentro de 5 años: Marta 15 y su madre 35 → suman **50**.', 'Siempre es así: cada una suma 5 años → 40 + 5 + 5 = **50**.'],
  film: [
    { clear: true, say: 'Marta y su madre suman cuarenta años. ¿Y dentro de cinco años? Mucha gente dice: cuarenta y cinco.', show: [{ t: 'eq', x: '👧 + 👩 = 40 años' }] },
    { say: 'Probemos con un ejemplo. Marta tiene diez años y su madre treinta. Suman cuarenta.', show: [{ t: 'tbl', k: 't', head: true, rows: [['', '👧 Marta', '👩 Madre', 'Suma'], ['Hoy', 10, 30, 40]] }] },
    { say: 'Dentro de cinco años, Marta tendrá quince, y su madre treinta y cinco. ¡Las dos cumplen años!', show: [{ t: 'tbl', k: 't', head: true, rows: [['', '👧 Marta', '👩 Madre', 'Suma'], ['Hoy', 10, 30, 40], ['Dentro de 5 años', '!15', '!35', '?']] }] },
    { say: 'Quince más treinta y cinco: cincuenta. Cinco años más cada una: diez años más en total.', show: [{ t: 'tbl', k: 't', head: true, rows: [['', '👧 Marta', '👩 Madre', 'Suma'], ['Hoy', 10, 30, 40], ['Dentro de 5 años', 15, 35, '!50']] }, { t: 'eq', x: '40 + 5 + 5 = **50**' }, { t: 'ans', x: '50 años' }] },
    { clear: true, say: 'La idea clave: cuando pasa el tiempo, todos cumplen años. Cuenta cuántas personas hay.', show: [{ t: 'ans', x: '50 años' }, { t: 'idea', x: 'El tiempo pasa **para todos**: 2 personas × 5 años = **10** años más.' }] },
  ] },

// --- Nivel 2 ---
{ id: 'cerillas', level: 2, emoji: '🔥', title: 'Cuadrados de cerillas', cat: 'Buscar el patrón',
  q: 'Con cerillas formamos **cuadrados en fila**, pegados unos a otros.\n**1 cuadrado** → **4** cerillas · **2 cuadrados** → **7** cerillas · **3 cuadrados** → **10** cerillas\n\n¿Cuántas cerillas hacen falta para **10 cuadrados** en fila?',
  qSay: 'Con cerillas formamos cuadrados en fila, pegados unos a otros. Un cuadrado, cuatro cerillas. Dos cuadrados, siete cerillas. Tres cuadrados, diez cerillas. ¿Cuántas cerillas hacen falta para diez cuadrados en fila?',
  pic: `<svg viewBox="0 0 300 110">${cerillas(3)}</svg>`,
  ask: '¿Cuántas cerillas?', ph: 'Un número', ans: { num: 31, also: [1, 3, 4, 9, 10, 27, 30, 7, 13, 16, 19, 22, 25, 28, 40] },
  traps: [{ v: 40, m: 'Comprueba con los datos: si fuera 4 por cuadrado, 2 cuadrados serían 8 cerillas. ¿Cuántas dice el enunciado?' }, { v: 30, m: 'Casi. Revisa el primer cuadrado: ¿cuántas cerillas tiene?' }, { v: 34, m: 'Revisa: ¿cuántas cerillas se añaden cada vez que pones un cuadrado más?' }, { v: 28, m: 'Revisa: después del primer cuadrado, ¿cuántos cuadrados **más** pones?' }, { v: 13, m: 'Esas son para 4 cuadrados. ¡Sigue hasta 10!' }],
  hints: ['Mira los números: 4, 7, 10… ¿cuánto aumentan cada vez?',
    'Cada cuadrado nuevo añade **3** cerillas: arriba, abajo y a la derecha. El lado izquierdo ya estaba.',
    'El primer cuadrado necesita 4 cerillas. Después de él, ¿cuántos cuadrados más hay que poner hasta llegar a 10?',
    'El primero, 4 cerillas; los otros 9, 3 cerillas cada uno.'],
  answer: '31 cerillas', idea: 'Busca el **patrón**: cada cuadrado nuevo añade **3** cerillas, porque comparte un lado con el anterior.',
  steps: ['4, 7, 10… → cada cuadrado nuevo añade **3** cerillas.', 'El primero: 4. Los otros 9: 9 × 3 = 27.', '4 + 27 = **31** cerillas.', 'Otra forma: 1 cerilla al principio + 3 por cada cuadrado → 1 + 3 × 10 = 31.'],
  film: [
    { clear: true, say: 'Cuadrados de cerillas en fila. Uno, cuatro cerillas. Dos, siete. Tres, diez. ¿Y diez cuadrados? Mucha gente dice: diez por cuatro, cuarenta.', show: [{ t: 'svg', k: 'c', vb: '0 0 300 110', h: '40%', x: cerillas(3) }] },
    { say: 'Pero los cuadrados están pegados: comparten un lado. El primero usa cuatro cerillas, en azul. Cada cuadrado nuevo solo necesita tres más, en verde.', show: [{ t: 'svg', k: 'c', vb: '0 0 300 110', h: '40%', x: cerillas(3, 1) }, { t: 'eq', k: 'e', x: '4, 7, 10… → **+3** cada vez' }] },
    { say: 'Para diez cuadrados: el primero, cuatro cerillas. Y los otros nueve, tres cada uno: veintisiete.', show: [{ t: 'eq', k: 'e', x: '4 + 9 × 3 = 4 + 27' }] },
    { say: 'Cuatro más veintisiete: treinta y una cerillas.', show: [{ t: 'eq', k: 'e', x: '4 + 27 = **31**' }, { t: 'ans', x: '31 cerillas' }] },
    { clear: true, say: 'Otra forma de verlo: una cerilla al principio, la de la izquierda, y tres por cada cuadrado. Uno más treinta: treinta y uno.', show: [{ t: 'svg', vb: '0 0 300 110', h: '40%', x: cerillas(5, 1) }, { t: 'eq', x: '1 + 3 × 10 = **31**' }] },
    { clear: true, say: 'La idea clave: busca el patrón. ¿Cuánto se añade cada vez, y por qué?', show: [{ t: 'ans', x: '31 cerillas' }, { t: 'idea', x: 'Busca el **patrón**: cada cuadrado nuevo añade **3** cerillas.' }] },
  ] },

{ id: 'papel', level: 2, emoji: '📄', title: 'Doblar y agujerear', cat: 'Duplicar',
  q: 'Doblas una hoja de papel **por la mitad**. Luego la vuelves a doblar por la mitad, y otra vez más: **3 dobleces**.\n\nCon la hoja doblada, haces **un agujero** en el centro con un punzón, que atraviesa todo el papel.\n\nAl desdoblar la hoja, ¿cuántos agujeros hay?',
  qSay: 'Doblas una hoja de papel por la mitad. Luego la vuelves a doblar por la mitad, y otra vez más: tres dobleces. Con la hoja doblada, haces un agujero en el centro con un punzón, que atraviesa todo el papel. Al desdoblar la hoja, ¿cuántos agujeros hay?',
  ask: '¿Cuántos agujeros?', ph: 'Un número', ans: { num: 8, also: [1, 2, 4, 3] },
  traps: [{ v: 3, m: 'Esos son los **dobleces**. Cuando doblas, ¿qué le pasa al número de **capas** de papel?' }, { v: 6, m: 'Coge una hoja de verdad, dóblala 3 veces y cuenta las **capas** con cuidado.' }, { v: 4, m: 'Revisa: con 2 dobleces ya hay 4 capas. ¿Y con el tercero?' }, { v: 1, m: 'El agujero atraviesa **todas** las capas del papel doblado.' }, { v: 16, m: 'Revisa: ¿cuántas capas hay después de 3 dobleces? Cuenta doblez a doblez.' }],
  hints: ['El agujero atraviesa todas las **capas** de papel. Cuenta las capas.',
    'Sin doblar: 1 capa. Con 1 doblez: 2 capas. ¿Y con 2 dobleces?',
    'Cada doblez **duplica** las capas: 1, 2, 4…',
    'Con 3 dobleces hay 8 capas, y cada capa tiene su agujero.'],
  answer: '8 agujeros', idea: 'Cada doblez **duplica** las capas: 1, 2, 4, 8. El agujero atraviesa todas.',
  steps: ['Sin doblar: **1** capa.', '1 doblez: **2** capas · 2 dobleces: **4** · 3 dobleces: **8**.', 'El agujero atraviesa las 8 capas → **8** agujeros al desdoblar.'],
  film: [
    { clear: true, say: 'Una hoja, tres dobleces y un agujero. ¿Cuántos agujeros al desdoblar? Mucha gente dice tres, o seis. Contemos las capas de papel.', show: [{ t: 'h', x: '📄 Doblar y agujerear' }, { t: 'row', k: 'r', label: 'Sin doblar', items: ['#a5d8ff|1'] }] },
    { say: 'Doblamos por la mitad: ahora hay dos capas de papel, una encima de otra.', show: [{ t: 'row', k: 'r', label: '1 doblez', items: ['#a5d8ff|1', '#a5d8ff|2'] }] },
    { say: 'Doblamos otra vez: cada una de las dos capas se dobla. Cuatro capas.', show: [{ t: 'row', k: 'r', label: '2 dobleces', items: ['#a5d8ff|1', '#a5d8ff|2', '#a5d8ff|3', '#a5d8ff|4'] }] },
    { say: 'Y el tercer doblez: ocho capas. ¡Cada doblez duplica las capas!', show: [{ t: 'row', k: 'r', sm: true, label: '3 dobleces', items: [1, 2, 3, 4, 5, 6, 7, 8].map(n => '#a5d8ff|' + n) }] },
    { clear: true, say: 'El agujero atraviesa las ocho capas: un agujero en cada una. Al desdoblar, ocho agujeros.', show: [{ t: 'tbl', head: true, rows: [['Dobleces', 0, 1, 2, 3], ['Capas', 1, 2, 4, '!8']] }, { t: 'eq', x: '1 → 2 → 4 → **8**' }, { t: 'ans', x: '8 agujeros' }] },
    { clear: true, say: 'La idea clave: cada doblez duplica. Con un doblez más, serían dieciséis.', show: [{ t: 'ans', x: '8 agujeros' }, { t: 'idea', x: 'Cada doblez **duplica** las capas: 1, 2, 4, **8**, 16…' }] },
  ] },

{ id: 'pizza', level: 2, emoji: '🍕', title: 'Tres cortes a la pizza', cat: 'Probar y mejorar',
  q: 'Tienes una **pizza redonda** y haces **3 cortes rectos** con un cuchillo largo, de arriba abajo y de lado a lado de la pizza, **sin mover los trozos**.\n\n¿Cuál es el **mayor número de trozos** que puedes conseguir? (Los trozos no tienen que ser iguales.)',
  qSay: 'Tienes una pizza redonda y haces tres cortes rectos con un cuchillo largo, de arriba abajo y de lado a lado de la pizza, sin mover los trozos. ¿Cuál es el mayor número de trozos que puedes conseguir? Los trozos no tienen que ser iguales.',
  pic: `<svg viewBox="0 0 300 300">${pizza([])}</svg>`,
  ask: '¿Cuántos trozos como máximo?', ph: 'Un número', ans: { num: 7, also: [1, 2, 3, 4] },
  traps: [{ v: 6, m: 'Con 6 trozos vas bien… pero ¿se puede conseguir **más**? Dibuja los cortes de otra forma.' }, { v: 8, m: '¿Has partido la pizza en dos capas? No vale: cada corte va de arriba abajo, como se corta siempre una pizza. Dibuja tus cortes vistos desde arriba y cuenta los trozos.' }, { v: 5, m: 'Dibuja y prueba otras formas de cortar: ¿se puede conseguir más?' }, { v: 4, m: 'Con 2 cortes ya salen 4. ¿Y con el tercero?' }, { v: 3, m: 'Prueba a que los cortes se **crucen**.' }],
  why: '¿Cómo has cortado?',
  hints: ['**Dibuja** pizzas y prueba. Con 1 corte, 2 trozos. Con 2 cortes que se cruzan, 4.',
    'El tercer corte: cada trozo que **atraviesa** lo parte en dos. ¿Cuántos trozos puede atravesar como mucho?',
    'Si el tercer corte pasa por el mismo punto que los otros dos, atraviesa solo 2 trozos. ¿Y si cruza a cada uno **en un sitio distinto**?',
    'Cruzando a los otros dos cortes en sitios distintos, el tercer corte atraviesa 3 trozos: 4 + 3.'],
  answer: '7 trozos', idea: 'Cada corte nuevo tiene que **cruzar a todos** los anteriores, en sitios **distintos**: así atraviesa más trozos.',
  steps: ['1 corte: **2** trozos.', '2 cortes que se cruzan: **4** trozos.', 'Si el 3.º corte pasa por el centro, atraviesa 2 trozos → 6.', 'Si cruza a los otros dos en sitios distintos, atraviesa **3** trozos → 4 + 3 = **7**.'],
  film: [
    { clear: true, say: 'Una pizza y tres cortes rectos. ¿Cuántos trozos como máximo? Lo normal es cortar por el centro: seis trozos. ¿Se puede conseguir más?', show: [{ t: 'svg', k: 'z', vb: '0 0 300 300', h: '58%', x: pizza([[90, 0], [30, 0], [150, 0]]) }, { t: 'p', k: 'p', x: 'Por el centro: **6** trozos' }] },
    { say: 'Vamos paso a paso. Un corte: dos trozos.', show: [{ t: 'svg', k: 'z', vb: '0 0 300 300', h: '58%', x: pizza([[90, 30]]) }, { t: 'p', k: 'p', x: '1 corte → **2**' }] },
    { say: 'Dos cortes que se cruzan: cuatro trozos.', show: [{ t: 'svg', k: 'z', vb: '0 0 300 300', h: '58%', x: pizza([[90, 30], [210, 30]]) }, { t: 'p', k: 'p', x: '2 cortes → **4**' }] },
    { say: 'Ahora el tercer corte. Si cruza a los otros dos en sitios distintos, atraviesa tres trozos, y parte cada uno en dos. ¡Tres trozos más!', show: [{ t: 'svg', k: 'z', vb: '0 0 300 300', h: '58%', x: pizza([[90, 30], [210, 30], [330, 30]]) }, { t: 'p', k: 'p', x: '3 cortes → 4 + 3 = **7**' }] },
    { say: 'Cuéntalos: un triangulito en el centro, y seis trozos alrededor. ¡Siete trozos!', show: [{ t: 'svg', k: 'z', vb: '0 0 300 300', h: '58%', x: pizza([[90, 30], [210, 30], [330, 30]], 1) }, { t: 'p', k: 'p', x: '**7** trozos' }, { t: 'ans', x: '7 trozos' }] },
    { clear: true, say: 'La idea clave: cada corte nuevo tiene que cruzar a todos los anteriores, en sitios distintos. Así parte más trozos.', show: [{ t: 'ans', x: '7 trozos' }, { t: 'idea', x: 'Que cada corte nuevo **cruce a todos** los anteriores, en puntos **distintos**.' }] },
  ] },

// --- Nivel 3 ---
{ id: 'trenes', level: 3, emoji: '🚆', title: 'Los dos trenes', cat: 'Juntar velocidades',
  q: 'Dos ciudades están a **360 km**. A la misma hora sale un tren de cada ciudad, uno **hacia el otro**, por vías paralelas.\nUno va a **50 km por hora** y el otro a **70 km por hora**.\n\n¿Cuántas **horas** tardan en cruzarse?',
  qSay: 'Dos ciudades están a trescientos sesenta kilómetros. A la misma hora sale un tren de cada ciudad, uno hacia el otro, por vías paralelas. Uno va a cincuenta kilómetros por hora y el otro a setenta kilómetros por hora. ¿Cuántas horas tardan en cruzarse?',
  pic: `<svg viewBox="0 0 420 130">${vias(0)}</svg>`,
  ask: '¿Cuántas horas?', ph: 'Un número', ans: { num: 3, also: [50, 70, 120, 360, 1, 150, 210] },
  traps: [{ v: 6, m: 'Comprueba: en 6 horas, ¿cuántos km habría hecho cada tren? ¿Se habrían cruzado ya?' }, { v: 7, m: 'Comprueba: en ese tiempo, ¿cuántos km habría hecho cada tren? ¿Se habrían cruzado ya?' }, { v: 5, m: 'Comprueba: en 5 horas, ¿cuántos km habría hecho cada tren? ¿Se habrían cruzado ya?' }, { v: 18, m: 'Comprueba: en 18 horas, ¿cuántos km habría hecho cada tren? ¿Se habrían cruzado ya?' }, { v: 120, m: 'Eso es lo que se acercan en **una hora**. ¿Cuántas horas para 360 km?' }, { v: 180, m: 'Ese es el punto medio, pero los trenes no van igual de rápido. ¿Cuántas **horas** tardan?' }],
  hints: ['Piensa en lo que pasa en **una hora**: ¿cuántos km recorre cada tren?',
    'En una hora, uno recorre 50 km y el otro 70 km. ¿Cuántos km se ha acortado la distancia entre ellos?',
    'Cada hora se acercan **120 km**. ¿Cuántas horas hacen falta para 360 km?',
    '360 : 120.'],
  answer: '3 horas', idea: 'Si van **uno hacia el otro**, suma lo que avanzan: se acercan 50 + 70 = **120 km** cada hora.',
  steps: ['En 1 hora: 50 km + 70 km = **120 km** más cerca.', '360 : 120 = **3** horas.', 'Comprueba: en 3 horas, uno hace 150 km y el otro 210 km → 150 + 210 = 360 ✓.'],
  film: [
    { clear: true, say: 'Dos trenes, a trescientos sesenta kilómetros, van uno hacia el otro. Uno a cincuenta kilómetros por hora, el otro a setenta.', show: [{ t: 'svg', k: 'v', vb: '0 0 420 130', h: '42%', x: vias(0) }] },
    { say: 'Miremos una hora. El primero avanza cincuenta, el segundo setenta. Entre los dos, se han acercado ciento veinte kilómetros.', show: [{ t: 'svg', k: 'v', vb: '0 0 420 130', h: '42%', x: vias(1) }, { t: 'eq', k: 'e', x: '50 + 70 = **120 km** cada hora' }] },
    { say: 'Cada hora, ciento veinte kilómetros menos. Después de dos horas, doscientos cuarenta. ¿Cuántas veces cabe ciento veinte en trescientos sesenta? Tres.', show: [{ t: 'svg', k: 'v', vb: '0 0 420 130', h: '42%', x: vias(2) }, { t: 'eq', k: 'e', x: '360 : 120 = **3**' }] },
    { say: 'A las tres horas se cruzan. Comprobamos: el primero ha hecho ciento cincuenta, el segundo doscientos diez. Suman trescientos sesenta. ¡Cuadra!', show: [{ t: 'svg', k: 'v', vb: '0 0 420 130', h: '42%', x: vias(3) }, { t: 'eq', k: 'e', x: '150 + 210 = 360 ✓' }, { t: 'ans', x: '3 horas' }] },
    { clear: true, say: 'La idea clave: cuando dos van uno hacia el otro, suma lo que avanzan. Juntos se acercan ciento veinte kilómetros cada hora.', show: [{ t: 'ans', x: '3 horas' }, { t: 'idea', x: 'Si van **uno hacia el otro**, suma lo que avanzan: se acercan **120 km** cada hora.' }] },
  ] },

{ id: 'caminos', level: 3, emoji: '🗺️', title: 'Camino al cole', cat: 'Contar con orden',
  q: 'Para ir de **casa** 🏠 al **cole** 🏫, Nora va por las calles de este barrio, siempre hacia la **derecha** → o hacia **arriba** ↑ (nunca hacia atrás).\n\n¿Cuántos **caminos distintos** puede seguir?',
  qSay: 'Para ir de casa al cole, Nora va por las calles de este barrio, siempre hacia la derecha o hacia arriba, nunca hacia atrás. ¿Cuántos caminos distintos puede seguir?',
  pic: `<svg viewBox="0 0 340 260">${calles()}</svg>`,
  ask: '¿Cuántos caminos?', ph: 'Un número', ans: { num: 10, also: [1, 2, 3, 4, 5, 6] },
  traps: [{ v: 5, m: 'Todos los caminos tienen 5 tramos, sí. Pero ¿cuántos caminos **distintos** hay?' }, { v: 6, m: 'Casi: es fácil olvidar alguno. Busca una forma de contar **con orden**.' }, { v: 7, m: 'Casi: es fácil olvidar alguno. Busca una forma de contar **con orden**.' }, { v: 8, m: 'Casi: es fácil olvidar alguno. Busca una forma de contar **con orden**.' }, { v: 9, m: 'Casi: es fácil olvidar alguno. Busca una forma de contar **con orden**.' }, { v: 12, m: '¿Has contado algún camino dos veces?' }, { v: 2, m: 'Esos son los caminos «por fuera». ¡Hay muchos más por dentro!' }],
  hints: ['Dibuja algunos caminos. Todos tienen **3** tramos hacia la derecha y **2** hacia arriba, en distinto orden.',
    'Escribe en cada **esquina** cuántos caminos llegan hasta ella. A las esquinas de abajo y de la izquierda solo llega **1** (todo recto).',
    'A cada esquina se llega desde la esquina de su **izquierda** o desde la de **abajo**. Suma los dos números.',
    'Fila del medio: 1, 2, 3, 4. Sigue sumando hasta el cole.'],
  answer: '10 caminos', idea: 'No cuentes a ciegas: escribe en cada esquina cuántos caminos llegan, **sumando** los de la izquierda y los de abajo.',
  steps: ['Fila de abajo y columna de la izquierda: **1** camino a cada esquina.', 'Cada esquina = la de su izquierda + la de abajo.', 'Fila del medio: 1, 2, 3, 4. Fila de arriba: 1, 3, 6, **10**.', 'Otra forma: los 5 tramos son 3 → y 2 ↑; basta elegir **cuáles 2** son ↑ → 10 formas.'],
  film: [
    { clear: true, say: 'De casa al cole, siempre hacia la derecha o hacia arriba. ¿Cuántos caminos hay? Dibujemos algunos.', show: [{ t: 'svg', k: 'c', vb: '0 0 340 260', h: '60%', x: calles(null, ['RRRUU', 'UURRR', 'RURUR']) }] },
    { say: 'Hay muchos, y es fácil perderse contando. Mejor, contamos con orden: escribimos en cada esquina cuántos caminos llegan hasta ella.', show: [{ t: 'svg', k: 'c', vb: '0 0 340 260', h: '60%', x: calles() }] },
    { say: 'A las esquinas de abajo y de la izquierda solo se llega de una forma: todo recto. Uno.', show: [{ t: 'svg', k: 'c', vb: '0 0 340 260', h: '60%', x: calles([[1, 1, 1, 1], [1], [1]]) }, { t: 'p', k: 'p', x: 'Todo recto: **1** camino' }] },
    { say: 'A las demás se llega desde la izquierda o desde abajo: sumamos. Uno más uno, dos. Dos más uno, tres. Tres más uno, cuatro.', show: [{ t: 'svg', k: 'c', vb: '0 0 340 260', h: '60%', x: calles([[1, 1, 1, 1], [1, 2, 3, 4], [1]]) }, { t: 'p', k: 'p', x: 'izquierda + abajo' }] },
    { say: 'Fila de arriba. Uno más dos, tres. Tres más tres, seis. Y seis más cuatro: diez. ¡Diez caminos hasta el cole!', show: [{ t: 'svg', k: 'c', vb: '0 0 340 260', h: '60%', x: calles([[1, 1, 1, 1], [1, 2, 3, 4], [1, 3, 6, '!10']]) }, { t: 'p', k: 'p', x: '6 + 4 = **10**' }, { t: 'ans', x: '10 caminos' }] },
    { clear: true, say: 'La idea clave: no cuentes a ciegas. Escribe en cada esquina cuántos caminos llegan, y suma.', show: [{ t: 'ans', x: '10 caminos' }, { t: 'idea', x: 'En cada esquina, **suma** los caminos que llegan por la izquierda y por abajo.' }] },
  ] },

{ id: 'vuelta', level: 3, emoji: '🔄', title: 'Darle la vuelta', cat: 'Buscar el patrón',
  q: 'Al número **12** le damos la vuelta y sale **21**, que es **9 más** que 12.\n\n¿Cuántos números de **dos cifras** aumentan **exactamente 9** al darles la vuelta? (El 12 cuenta.)',
  qSay: 'Al número doce le damos la vuelta y sale veintiuno, que es nueve más que doce. ¿Cuántos números de dos cifras aumentan exactamente nueve al darles la vuelta? El doce cuenta.',
  ask: '¿Cuántos números?', ph: 'Escribe cuántos hay', ans: { num: 8, also: [12, 21, 23, 32, 34, 43, 45, 54, 56, 65, 67, 76, 78, 87, 89, 98, 9, 1] },
  traps: [{ v: 9, m: 'Revisa tu lista: ¿todos son de **dos cifras**? ¿Todos aumentan **exactamente** 9?' }, { v: 7, m: 'Casi. Revisa el principio y el final de tu lista.' }, { v: 1, m: 'El 12 es uno. Prueba con otros: ¿qué pasa con el 23?' }, { v: 2, m: 'Hay más. Prueba con muchos números y apunta los que funcionan.' }, { v: 10, m: 'Revisa tu lista: ¿todos aumentan **exactamente** 9?' }],
  why: '¿Cuáles son?',
  hints: ['Prueba con más números: ¿qué le pasa al 13? ¿Y al 23?',
    'El 12 y el 23 funcionan. Mira sus cifras: ¿qué tienen en común?',
    'Funciona cuando la cifra de las unidades es **una más** que la de las decenas.',
    'Escríbelos con orden: 12, 23, 34… ¿Hasta dónde puedes llegar?'],
  answer: '8 números: 12, 23, 34, 45, 56, 67, 78 y 89', idea: 'Prueba unos cuantos, busca el **patrón** (unidades = decenas + 1) y luego cuenta **con orden**.',
  steps: ['Probando: 12 → 21 (+9), 23 → 32 (+9), 13 → 31 (+18), 15 → 51 (+36).', 'Aumenta 9 cuando las cifras se llevan **1**, con la mayor en las unidades.', 'Con orden: 12, 23, 34, 45, 56, 67, 78, 89 → **8** números.', '(01 no es de dos cifras, y después del 9 no hay cifra «10».)'],
  film: [
    { clear: true, say: 'Doce, al darle la vuelta, es veintiuno: nueve más. ¿Qué otros números hacen lo mismo? Probemos algunos.', show: [{ t: 'tbl', head: true, rows: [['Número', 'Al revés', 'Aumenta'], [12, 21, '!+9'], [13, 31, '+18'], [23, 32, '!+9'], [15, 51, '+36']] }] },
    { say: 'Funcionan el doce y el veintitrés. Fíjate en sus cifras: la de las unidades es una más que la de las decenas.', show: [{ t: 'eq', k: 'e', x: 'unidades = decenas **+ 1**' }] },
    { say: 'Y cuando las cifras están más lejos, aumenta más. En el trece se llevan dos: aumenta dieciocho, dos veces nueve.', show: [{ t: 'eq', k: 'e', x: '13 → 31: se llevan 2 → 2 × 9 = 18' }] },
    { clear: true, say: 'Así que buscamos números con la cifra de las unidades una más que la de las decenas. Con orden: doce, veintitrés, treinta y cuatro… hasta ochenta y nueve.', show: [{ t: 'row', items: ['12', '23', '34', '45', '56', '67', '78', '89'], gap: 150 }] },
    { say: '¿Y después? Haría falta una cifra diez: no existe. ¿Y cero uno? No es un número de dos cifras. Son ocho.', show: [{ t: 'eq', x: '**8** números' }, { t: 'ans', x: '8 números' }] },
    { clear: true, say: 'La idea clave: prueba unos cuantos, busca el patrón, y luego cuenta con orden.', show: [{ t: 'ans', x: '8 números' }, { t: 'idea', x: 'Prueba, busca el **patrón** (unidades = decenas + 1) y cuenta **con orden**.' }] },
  ] },

// --- Nivel 4 ---
{ id: 'abuela', level: 4, emoji: '🥚', title: 'Los huevos de la abuela', cat: 'Quitar lo que sobra',
  q: 'La abuela tiene una cesta de huevos.\nSi los cuenta **de 2 en 2**, le sobra **1**. Si los cuenta **de 3 en 3**, **de 4 en 4**, **de 5 en 5** o **de 6 en 6**, también le sobra **1**.\nPero si los cuenta **de 7 en 7**, no le sobra **ninguno**.\n\nEn la cesta hay **menos de 400** huevos. ¿Cuántos hay?',
  qSay: 'La abuela tiene una cesta de huevos. Si los cuenta de dos en dos, le sobra uno. Si los cuenta de tres en tres, de cuatro en cuatro, de cinco en cinco o de seis en seis, también le sobra uno. Pero si los cuenta de siete en siete, no le sobra ninguno. En la cesta hay menos de cuatrocientos huevos. ¿Cuántos hay?',
  ask: '¿Cuántos huevos?', ph: 'Un número', ans: { num: 301, also: [60, 1, 61, 121, 181, 241, 7, 43, 2, 3, 4, 5, 6, 300, 361, 120, 180, 240, 360] },
  traps: [{ v: 61, m: 'Muy bien con 2, 3, 4, 5 y 6. Pero ¿se pueden contar 61 huevos de 7 en 7 sin que sobre ninguno?' }, { v: 121, m: 'Muy bien con 2, 3, 4, 5 y 6. Pero ¿y de 7 en 7?' }, { v: 181, m: 'Muy bien con 2, 3, 4, 5 y 6. Pero ¿y de 7 en 7?' }, { v: 241, m: 'Muy bien con 2, 3, 4, 5 y 6. Pero ¿y de 7 en 7?' }, { v: 361, m: 'Muy bien con 2, 3, 4, 5 y 6. Pero ¿y de 7 en 7?' }, { v: 49, m: 'De 7 en 7 sí… pero de 2 en 2 ¿sobra 1? ¿Y de 3 en 3?' }, { v: 7, m: 'De 7 en 7 sí… pero ¿y de 3 en 3?' }, { v: 721, m: 'Funciona… ¡pero hay menos de 400 huevos!' }, { v: 60, m: 'Con 60, de 2 en 2 no sobra **nada**. Y la abuela tiene 1 de más…' }],
  why: '¿Cómo lo has encontrado?',
  hints: ['Aparta el huevo que sobra. ¿Qué pasa entonces al contar el resto de 2 en 2, de 3 en 3… hasta de 6 en 6?',
    'Sin ese huevo, el número es **múltiplo** de 2, 3, 4, 5 y 6 a la vez. ¿Cuál es el más pequeño?',
    'El más pequeño es **60**. Así que los huevos pueden ser 60 + 1, 120 + 1, 180 + 1… Ahora, de 7 en 7.',
    'Prueba 61, 121, 181, 241, 301 y 361: ¿cuál se puede contar de 7 en 7 sin que sobre ninguno?'],
  answer: '301 huevos', idea: '¿Siempre sobra **1**? Quítalo: lo que queda es múltiplo de todos (de 60). Luego busca el que va de 7 en 7.',
  steps: ['Quitando el huevo que sobra, el resto es múltiplo de 2, 3, 4, 5 y 6 → múltiplo de **60**.', 'Posibles: 61, 121, 181, 241, 301, 361 (menos de 400).', 'De 7 en 7: solo **301** = 7 × 43.', 'Comprueba: 301 = 300 + 1, y 300 es múltiplo de 2, 3, 4, 5 y 6 ✓.'],
  film: [
    { clear: true, say: 'La abuela cuenta sus huevos. De dos en dos, sobra uno. Y de tres en tres, de cuatro en cuatro, de cinco en cinco y de seis en seis, también. De siete en siete, ninguno.', show: [{ t: 'tbl', head: true, rows: [['De … en …', 2, 3, 4, 5, 6, 7], ['Sobran', 1, 1, 1, 1, 1, '!0']] }] },
    { say: 'Truco: apartamos el huevo que sobra. Lo que queda se puede contar de dos en dos, de tres en tres… hasta de seis en seis, sin que sobre nada.', show: [{ t: 'eq', x: '🥚 − 1 → múltiplo de 2, 3, 4, 5 y 6' }] },
    { clear: true, say: 'Tiene que ser múltiplo de cuatro, de cinco y de tres. El más pequeño: cuatro por cinco por tres, sesenta. Y sesenta también es múltiplo de dos y de seis.', show: [{ t: 'eq', x: '4 × 5 × 3 = **60**' }] },
    { say: 'Así que los huevos son sesenta más uno, o ciento veinte más uno… Menos de cuatrocientos: estos seis.', show: [{ t: 'row', k: 'r', items: ['61', '121', '181', '241', '301', '361'], gap: 200 }] },
    { say: 'Ahora, de siete en siete. Sesenta y uno, no. Ciento veintiuno, no. Ciento ochenta y uno, no. Doscientos cuarenta y uno, no. ¡Trescientos uno, sí! Siete por cuarenta y tres.', show: [{ t: 'row', k: 'r', items: ['~61', '~121', '~181', '~241', '!301', '361'], gap: 0 }, { t: 'eq', k: 'e', x: '301 = 7 × 43 ✓' }] },
    { say: '¿Y trescientos sesenta y uno? Tampoco va de siete en siete. Solo vale trescientos uno.', show: [{ t: 'row', k: 'r', items: ['~61', '~121', '~181', '~241', '!301', '~361'], gap: 0 }, { t: 'ans', x: '301 huevos' }] },
    { clear: true, say: 'La idea clave: si siempre sobra uno, quita ese uno. Lo que queda es múltiplo de todos.', show: [{ t: 'ans', x: '301 huevos' }, { t: 'idea', x: '¿Siempre sobra **1**? Quítalo: lo que queda es **múltiplo** de todos.' }] },
  ] },

{ id: 'corro', level: 4, emoji: '🧒', title: 'El último del corro', cat: 'Probar con pocos',
  q: '**10 niños** forman un corro, numerados del **1 al 10**. Van contando por orden: el **1 se queda**, el **2 sale**, el 3 se queda, el 4 sale… y así, **uno sí y uno no**, dando vueltas al corro sin parar, hasta que solo queda uno.\n\n¿Qué número tiene el **último** que queda?',
  qSay: 'Diez niños forman un corro, numerados del uno al diez. Van contando por orden: el uno se queda, el dos sale, el tres se queda, el cuatro sale, y así, uno sí y uno no, dando vueltas al corro sin parar, hasta que solo queda uno. ¿Qué número tiene el último que queda?',
  pic: `<svg viewBox="0 0 300 280">${corro()}</svg>`,
  ask: '¿Qué número?', ph: 'Solo el número del que queda', ans: { num: 5, also: [2, 4, 6, 8, 10] },
  traps: [{ v: 1, m: 'Revisa la segunda vuelta con cuidado. Ve tachando en un dibujo del corro.' }, { v: 7, m: 'Revisa la segunda vuelta con cuidado. Ve tachando en un dibujo del corro.' }, { v: 9, m: 'Revisa el final paso a paso: cuando quedan tres niños, ¿a quién le toca salir?' }, { v: 3, m: 'Revisa la segunda vuelta con cuidado. Ve tachando en un dibujo del corro.' }, { v: 2, m: 'Ese sale en la primera vuelta: ¡salen todos los pares!' }, { v: 4, m: 'Ese sale en la primera vuelta: ¡salen todos los pares!' }, { v: 6, m: 'Ese sale en la primera vuelta: ¡salen todos los pares!' }, { v: 8, m: 'Ese sale en la primera vuelta: ¡salen todos los pares!' }, { v: 10, m: 'Ese sale en la primera vuelta: ¡salen todos los pares!' }],
  hints: ['**Dibuja** el corro con los 10 números y ve tachando, sin prisa.',
    'En la primera vuelta salen todos los **pares**. Después del 10, ¿le toca al 1 quedarse o salir?',
    'El 10 acaba de salir, así que al 1 le toca **quedarse**. Sale el 3, se queda el 5, sale el 7…',
    'Quedan el 1, el 5 y el 9. El 9 se acaba de quedar: ahora sale el 1. ¿Y luego?'],
  answer: 'El 5', idea: 'Juega despacio, tachando. Truco: con 2, 4, 8, 16… niños gana el que empieza; con 10, cuando salen 2 quedan 8 y empieza el 5.',
  steps: ['1.ª vuelta: salen **2, 4, 6, 8, 10**.', 'Como el 10 acaba de salir, el 1 se queda: salen **3** y **7**.', 'Quedan 1, 5 y 9: sale el **1**, se queda el 5, sale el **9**.', 'Queda el **5**.'],
  film: [
    { clear: true, say: 'Diez niños en corro. Uno sí, uno no, dando vueltas, hasta que solo queda uno. Vamos a jugar despacio.', show: [{ t: 'svg', k: 'c', vb: '0 0 300 280', h: '60%', x: corro() }] },
    { say: 'Primera vuelta: el uno se queda, el dos sale, el tres se queda, el cuatro sale… Salen todos los pares.', show: [{ t: 'svg', k: 'c', vb: '0 0 300 280', h: '60%', x: corro([2, 4, 6, 8, 10]) }, { t: 'p', k: 'p', x: 'Salen: 2, 4, 6, 8, 10' }] },
    { say: 'Segunda vuelta. El diez acaba de salir, así que al uno le toca quedarse. Sale el tres. El cinco se queda, sale el siete, el nueve se queda.', show: [{ t: 'svg', k: 'c', vb: '0 0 300 280', h: '60%', x: corro([2, 4, 6, 8, 10, 3, 7]) }, { t: 'p', k: 'p', x: 'Salen: 3, 7' }] },
    { say: 'Quedan el uno, el cinco y el nueve. El nueve se acaba de quedar, así que ahora sale el uno. El cinco se queda… y sale el nueve. ¡Gana el cinco!', show: [{ t: 'svg', k: 'c', vb: '0 0 300 280', h: '60%', x: corro([2, 4, 6, 8, 10, 3, 7, 1, 9], [5]) }, { t: 'p', k: 'p', x: 'Salen: 1, 9 → queda el **5**' }, { t: 'ans', x: 'El 5' }] },
    { clear: true, say: 'Hay un truco. Si probamos con pocos niños, vemos que con dos, cuatro, ocho o dieciséis niños, siempre gana el primero que cuenta.', show: [{ t: 'tbl', head: true, rows: [['Niños', 2, 4, 8, 16], ['Gana', '!1', '!1', '!1', '!1']] }] },
    { say: 'Con diez niños: en cuanto salen dos, el dos y el cuatro, quedan ocho, y el siguiente en contar es el cinco. ¡Con ocho gana el que empieza: el cinco!', show: [{ t: 'svg', vb: '0 0 300 280', h: '52%', x: corro([2, 4], [5]) }, { t: 'eq', x: '10 − 2 = 8 → empieza el **5** → gana el **5**' }] },
    { clear: true, say: 'La idea clave: prueba con pocos niños y busca el patrón.', show: [{ t: 'ans', x: 'El 5' }, { t: 'idea', x: 'Prueba con **pocos** y busca el **patrón**: con 2, 4, 8, 16… gana el que empieza.' }] },
  ] },

{ id: 'polilla', level: 4, emoji: '📚', title: 'La polilla de la biblioteca', cat: 'Imaginar la situación',
  q: 'En una estantería hay **3 tomos** de una enciclopedia, en orden: **tomo 1, tomo 2, tomo 3**, de izquierda a derecha, colocados como siempre: de pie, con el **lomo hacia ti**.\nCada tomo tiene **40 mm** de páginas y **dos tapas** de **5 mm** cada una.\n\nUna polilla empieza en la **primera página del tomo 1** y avanza en línea recta, comiendo, hasta la **última página del tomo 3**. ¿Cuántos **milímetros** recorre?\n(El dibujo es la estantería **vista desde arriba**.)',
  qSay: 'En una estantería hay tres tomos de una enciclopedia, en orden: tomo uno, tomo dos, tomo tres, de izquierda a derecha, colocados como siempre: de pie, con el lomo hacia ti. Cada tomo tiene cuarenta milímetros de páginas y dos tapas de cinco milímetros cada una. Una polilla empieza en la primera página del tomo uno y avanza en línea recta, comiendo, hasta la última página del tomo tres. ¿Cuántos milímetros recorre? El dibujo es la estantería vista desde arriba.',
  pic: `<svg viewBox="0 0 340 220">${tomos(0)}</svg>`,
  ask: '¿Cuántos milímetros?', ph: 'Un número', ans: { num: 60, also: [5, 40, 50, 1, 2, 3, 6, 10] },
  traps: [{ v: 150, m: 'Esa es la estantería entera. ¿Dónde está **de verdad** la primera página del tomo 1? Coge un libro, ponlo de pie con el lomo hacia ti y mira.' }, { v: 140, m: '¿Dónde está **de verdad** la primera página del tomo 1? Coge un libro, ponlo de pie con el lomo hacia ti y mira.' }, { v: 130, m: '¿Dónde está **de verdad** la primera página del tomo 1? Coge un libro, ponlo de pie con el lomo hacia ti y mira.' }, { v: 120, m: '¿Dónde está **de verdad** la primera página del tomo 1? Coge un libro, ponlo de pie con el lomo hacia ti y mira.' }, { v: 50, m: 'Eso es el tomo 2 entero. ¿La polilla no atraviesa nada más?' }, { v: 40, m: 'Esas son las páginas del tomo 2. ¿Y las tapas?' }, { v: 6, m: 'Escribe la respuesta en **milímetros**.' }, { v: 70, m: 'Revisa: ¿cuántas tapas atraviesa la polilla? Mira el dibujo.' }],
  why: '¿Por qué?',
  hints: ['Coge un libro de casa y ponlo de pie en una estantería, con el lomo hacia ti. ¿En qué lado queda la **primera página**: a la izquierda o a la derecha?',
    'La tapa de delante queda a la **derecha**. Así que la primera página del tomo 1 está en su lado derecho, pegada al **tomo 2**.',
    'Y la última página del tomo 3 queda en su lado **izquierdo**, también pegada al tomo 2.',
    'La polilla atraviesa: una tapa del tomo 1, el tomo 2 entero y una tapa del tomo 3.'],
  answer: '60 mm', idea: 'Antes de calcular, **mira la escena de verdad**: la primera página del tomo 1 está a su **derecha**, pegada al tomo 2.',
  steps: ['Con el lomo hacia ti, la tapa de delante de un libro queda a la **derecha**.', 'La primera página del tomo 1 está a su derecha; la última del tomo 3, a su izquierda: las dos, junto al tomo 2.', 'La polilla atraviesa: tapa del tomo 1 (5) + tomo 2 entero (5 + 40 + 5) + tapa del tomo 3 (5).', '5 + 50 + 5 = **60 mm** (¡no 130 ni 150!).'],
  film: [
    { clear: true, say: 'Tres tomos en la estantería, vistos desde arriba, con el lomo hacia nosotros. Una polilla va de la primera página del tomo uno a la última del tomo tres. Parece que atraviesa casi todo… ¿O no?', show: [{ t: 'svg', k: 's', vb: '0 0 340 220', h: '58%', x: tomos(0) }] },
    { say: 'Coge un libro y míralo. Con el lomo hacia ti, la tapa de delante queda a la derecha. Así que la primera página del tomo uno está a su derecha, ¡pegada al tomo dos!', show: [{ t: 'svg', k: 's', vb: '0 0 340 220', h: '58%', x: tomos(1) }] },
    { say: 'Y la última página del tomo tres está a su izquierda, también pegada al tomo dos.', show: [{ t: 'svg', k: 's', vb: '0 0 340 220', h: '58%', x: tomos(2) }] },
    { say: 'La polilla solo atraviesa la tapa del tomo uno, el tomo dos entero, y la tapa del tomo tres. Cinco, más cincuenta, más cinco: sesenta milímetros.', show: [{ t: 'svg', k: 's', vb: '0 0 340 220', h: '58%', x: tomos(3) }, { t: 'eq', x: '5 + (5 + 40 + 5) + 5 = **60 mm**' }, { t: 'ans', x: '60 mm' }] },
    { clear: true, say: 'La idea clave: antes de calcular, mira la escena de verdad. Mejor aún: coge un libro y compruébalo.', show: [{ t: 'ans', x: '60 mm' }, { t: 'idea', x: 'Antes de calcular, **mira la escena de verdad**: ¿dónde está la primera página?' }] },
  ] },

// ===================== Batch 5 (22 Nov 2026): 3 more per level. Answers: verify5.py =====================
// --- Nivel 1 ---
{ id: 'pisos', level: 1, emoji: '🏢', title: 'Subiendo pisos', cat: 'Contar los tramos',
  q: 'Lola sube andando las escaleras de su edificio. Del **piso 1** al **piso 3** tarda **2 minutos**.\n\nSi sube siempre al mismo ritmo, ¿cuántos minutos tarda del **piso 1** al **piso 9**?',
  qSay: 'Lola sube andando las escaleras de su edificio. Del piso uno al piso tres tarda dos minutos. Si sube siempre al mismo ritmo, ¿cuántos minutos tarda del piso uno al piso nueve?',
  pic: `<svg viewBox="0 0 300 405">${edificio(0, 1)}</svg>`,
  ask: '¿Cuántos minutos?', ph: 'Un número', ans: { num: 8, also: [1, 2, 3, 9, 6] },
  traps: [{ v: 6, m: '¿Seguro? Dibuja el edificio, pon a Lola en el piso 1 y mira bien lo que sube hasta el piso 3.' }, { v: 9, m: '¿Seguro? Dibuja el edificio, pon a Lola en el piso 1 y mira bien lo que sube hasta el piso 3.' }, { v: 18, m: '¡Eso es muchísimo! Comprueba: si tardara 18 minutos en total, ¿tardaría 2 minutos del piso 1 al 3?' }, { v: 4, m: 'Del piso 1 al 9 se sube mucho más que del 1 al 3. ¿De verdad tarda solo el doble?' }, { v: 16, m: 'Comprueba con los datos: a ese ritmo, ¿cuánto tardaría del piso 1 al piso 3?' }],
  why: '¿Por qué no son 6 minutos?',
  hints: ['**Dibuja** el edificio: piso 1, piso 2, piso 3… y pon a Lola en el piso 1.',
    'Del piso 1 al piso 3, ¿cuántos **tramos** de escalera sube? (Un tramo = de un piso al siguiente.)',
    'Sube 2 tramos en 2 minutos: **1 minuto** por tramo. ¿Cuántos tramos hay del piso 1 al 9?',
    'Del piso 1 al 9 hay 8 tramos.'],
  answer: '8 minutos', idea: 'Cuenta los **tramos**, no los pisos: del piso 1 al 3 solo hay **2** tramos.',
  steps: ['Del piso 1 al 3 sube **2 tramos** (del 1 al 2 y del 2 al 3).', '2 tramos en 2 minutos → **1 minuto** por tramo.', 'Del piso 1 al 9 hay **8 tramos**.', '8 tramos × 1 minuto = **8 minutos** (no 6).'],
  film: [
    { clear: true, say: 'Lola sube del piso uno al tres en dos minutos. ¿Y del uno al nueve? Mucha gente piensa: el nueve es tres veces el tres, así que seis minutos. ¡Vamos a dibujarlo!', show: [{ t: 'svg', k: 's', vb: '0 0 300 405', h: '58%', x: edificio(0, 1) }] },
    { say: 'Del piso uno al tres, Lola sube un tramo hasta el dos, y otro tramo hasta el tres. Solo dos tramos, en dos minutos: un minuto cada uno.', show: [{ t: 'svg', k: 's', vb: '0 0 300 405', h: '58%', x: edificio(3, 3) }, { t: 'eq', k: 'e', x: '2 tramos → 2 min → **1 min** por tramo' }] },
    { say: 'Del piso uno al nueve: uno, dos, tres, cuatro, cinco, seis, siete, ¡ocho tramos! Ocho minutos.', show: [{ t: 'svg', k: 's', vb: '0 0 300 405', h: '58%', x: edificio(9, 9) }, { t: 'eq', k: 'e', x: '8 tramos × 1 min = **8 minutos**' }, { t: 'ans', x: '8 minutos' }] },
    { clear: true, say: 'La idea clave: cuenta los tramos, no los pisos. Entre el piso uno y el tres solo hay dos tramos.', show: [{ t: 'ans', x: '8 minutos' }, { t: 'idea', x: 'Cuenta los **tramos**, no los pisos: del 1 al 3 solo hay **2**.' }] },
  ] },

{ id: 'adelantar', level: 1, emoji: '🏃', title: 'Adelantar al segundo', cat: 'Imaginar la situación',
  q: 'Estás corriendo una carrera y **adelantas al corredor que va segundo**.\n\n¿En qué **puesto** vas ahora?',
  qSay: 'Estás corriendo una carrera y adelantas al corredor que va segundo. ¿En qué puesto vas ahora?',
  ask: '¿En qué puesto vas?', ph: 'Solo el número de tu puesto', ans: { num: 2, also: [1, 3] },
  traps: [{ v: 1, m: '¡Hazlo de verdad! Poneos tres en fila, como en una carrera, y prueba a adelantar al segundo. ¿Dónde acabas?' }, { v: 3, m: 'Después de adelantar a alguien, ¿vas **mejor** o peor que antes?' }],
  why: '¿Y si adelantaras al **último**? ¿En qué puesto irías?',
  hints: ['**Imagínalo** con 3 corredores: Ana va 1.ª, Bea va 2.ª… ¿y tú?',
    'Justo antes de adelantar a Bea, ¿en qué puesto ibas tú?',
    'Pasas a Bea: ahora ella va detrás de ti. ¿Has pasado también a Ana?',
    'Ana sigue delante de ti.'],
  answer: '2.º puesto (segundo)', idea: '**Imagina la escena**: si adelantas al segundo, te quedas con **su** puesto. El primero sigue delante.',
  steps: ['Para adelantar al 2.º, tú ibas justo detrás de él: **3.º**.', 'Al adelantarlo, te pones en **su** sitio.', 'El 1.º sigue delante → vas **2.º** (¡no primero!).', '¿Y adelantar al último? ¡Imposible! Para adelantarlo tendrías que ir **detrás** de él.'],
  film: [
    { clear: true, say: 'Vas corriendo y adelantas al que va segundo. ¿En qué puesto vas? Casi todo el mundo dice: ¡primero! Vamos a verlo con tres corredores.', show: [{ t: 'tbl', k: 't', head: true, rows: [['Puesto', '1.º', '2.º', '3.º'], ['Antes', '🏃 Ana', '🏃 Bea', '!🏃 Tú']] }] },
    { say: 'Para adelantar a Bea, tenías que ir justo detrás de ella. Eras el tercero.', show: [{ t: 'eq', k: 'e', x: 'Antes: **3.º** puesto' }] },
    { say: 'Pasas a Bea. Ahora ella va detrás de ti… pero Ana sigue delante. ¡Vas segundo!', show: [{ t: 'tbl', k: 't', head: true, rows: [['Puesto', '1.º', '2.º', '3.º'], ['Antes', '🏃 Ana', '🏃 Bea', '🏃 Tú'], ['Después', '🏃 Ana', '!🏃 Tú', '🏃 Bea']] }, { t: 'eq', k: 'e', x: 'Ocupas **su** puesto: **2.º**' }, { t: 'ans', x: '2.º puesto' }] },
    { say: '¿Y si adelantas al último? ¡Imposible! Para adelantarlo, tendrías que ir detrás de él.', show: [{ t: 'p', x: '¿Adelantar al último? 🤔 ¡Nadie va detrás de él!' }] },
    { clear: true, say: 'La idea clave: imagina la escena. Si adelantas al segundo, te quedas con su puesto. El primero sigue delante.', show: [{ t: 'ans', x: '2.º puesto' }, { t: 'idea', x: '**Imagina la escena**: adelantas al 2.º → te quedas con **su** puesto.' }] },
  ] },

{ id: 'tortitas', level: 1, emoji: '🥞', title: 'Las tortitas', cat: 'No dejar huecos',
  q: 'En la sartén caben **2 tortitas** a la vez. Cada tortita se hace por **los dos lados**, y cada lado tarda **1 minuto**.\n\n¿Cuántos **minutos como mínimo** tardas en hacer **3 tortitas**?',
  qSay: 'En la sartén caben dos tortitas a la vez. Cada tortita se hace por los dos lados, y cada lado tarda un minuto. ¿Cuántos minutos como mínimo tardas en hacer tres tortitas?',
  ask: '¿Cuántos minutos?', ph: 'Solo el número de minutos', ans: { num: 3, also: [1, 2] },
  traps: [{ v: 4, m: '¡Funciona, pero se puede **más rápido**! Apunta minuto a minuto qué hay en la sartén.' }, { v: 6, m: 'Cuidado: en la sartén caben **2** tortitas a la vez. Apunta minuto a minuto qué hay en la sartén.' }, { v: 2, m: 'Apunta minuto a minuto: después de 2 minutos, ¿están las 3 tortitas hechas por los **dos** lados?' }, { v: 5, m: '¡Se puede más rápido! Apunta minuto a minuto qué hay en la sartén.' }],
  why: '¿Por qué no hacen falta 4 minutos?',
  hints: ['Llama a las tortitas **A**, **B** y **C**, y apunta **minuto a minuto** qué hay en la sartén.',
    'Lo normal: A y B por un lado, A y B por el otro, y luego C sola… ¿Hay algún minuto con un **sitio libre** en la sartén?',
    '¿Y si en el minuto 2 sacas una tortita **a medias** y metes la C?',
    'Minuto 1: A y B. Minuto 2: A (por el otro lado) y C.'],
  answer: '3 minutos', idea: '**No dejes huecos**: hay 6 lados que hacer y en cada minuto se hacen 2 → 3 minutos.',
  steps: ['Hay que hacer **6 lados** (3 tortitas × 2 lados).', 'Cada minuto, la sartén hace **2 lados**.', 'Minuto 1: A y B · Minuto 2: A (vuelta) y C · Minuto 3: B (vuelta) y C (vuelta).', '6 lados ÷ 2 por minuto = **3 minutos**, sin ningún sitio libre.'],
  film: [
    { clear: true, say: 'En la sartén caben dos tortitas, y cada lado tarda un minuto. ¿Cuánto tardas en hacer tres? Casi todo el mundo dice: cuatro minutos.', show: [{ t: 'row', items: ['🥞 A', '🥞 B', '🥞 C'] }] },
    { say: 'Así se hace normalmente: A y B por un lado, luego por el otro. Y después, C sola, por un lado y por el otro. Cuatro minutos… ¡pero con un sitio vacío dos veces!', show: [{ t: 'tbl', k: 't', head: true, rows: [['', 'Sitio 1', 'Sitio 2'], ['Min 1', 'A lado 1', 'B lado 1'], ['Min 2', 'A lado 2', 'B lado 2'], ['Min 3', 'C lado 1', '!vacío'], ['Min 4', 'C lado 2', '!vacío']] }] },
    { clear: true, say: 'Mejor así. Minuto uno: A y B. Minuto dos: le damos la vuelta a A, y sacamos B a medio hacer para meter la C.', show: [{ t: 'tbl', k: 't', head: true, rows: [['', 'Sitio 1', 'Sitio 2'], ['Min 1', 'A lado 1', 'B lado 1'], ['Min 2', 'A lado 2', '!C lado 1']] }] },
    { say: 'Minuto tres: B vuelve a la sartén por su otro lado, y C también se da la vuelta. ¡Tres tortitas en tres minutos!', show: [{ t: 'tbl', k: 't', head: true, rows: [['', 'Sitio 1', 'Sitio 2'], ['Min 1', 'A lado 1', 'B lado 1'], ['Min 2', 'A lado 2', 'C lado 1'], ['Min 3', '!B lado 2', '!C lado 2']] }, { t: 'eq', x: '6 lados ÷ 2 a la vez = **3 minutos**' }, { t: 'ans', x: '3 minutos' }] },
    { clear: true, say: 'La idea clave: no dejes huecos. Hay seis lados que hacer, y en cada minuto se hacen dos.', show: [{ t: 'ans', x: '3 minutos' }, { t: 'idea', x: '**No dejes huecos**: 6 lados, 2 por minuto → **3 minutos**.' }] },
  ] },

// --- Nivel 2 ---
{ id: 'enfrente', level: 2, emoji: '⭕', title: 'Sentados en círculo', cat: 'Probar con pocos',
  q: 'Unos niños se sientan **en círculo**, a la misma distancia unos de otros, y se numeran **1, 2, 3…** en orden, uno detrás de otro alrededor del círculo.\n\nEl niño número **6** está **justo enfrente** del número **17**. ¿Cuántos niños hay en el círculo?',
  qSay: 'Unos niños se sientan en círculo, a la misma distancia unos de otros, y se numeran uno, dos, tres, en orden, uno detrás de otro alrededor del círculo. El niño número seis está justo enfrente del número diecisiete. ¿Cuántos niños hay en el círculo?',
  ask: '¿Cuántos niños?', ph: 'Un número', ans: { num: 22, also: [11, 2, 6, 17, 10, 5, 1] },
  traps: [{ v: 11, m: 'Comprueba: si en el círculo hubiera 11 niños, ¿existiría el niño número 17?' }, { v: 23, m: 'Comprueba: dibuja un círculo con 23 niños. ¿Quedan el 6 y el 17 **justo** enfrente?' }, { v: 21, m: 'Comprueba: dibuja un círculo con 21 niños. ¿Quedan el 6 y el 17 **justo** enfrente?' }, { v: 24, m: 'Comprueba: dibuja un círculo con 24 niños. ¿Quedan el 6 y el 17 **justo** enfrente?' }, { v: 34, m: 'Comprueba: dibuja un círculo con 34 niños. ¿Quedan el 6 y el 17 **justo** enfrente?' }, { v: 12, m: 'Comprueba: si hubiera 12 niños, ¿existiría el niño número 17?' }, { v: 20, m: 'Comprueba: dibuja un círculo con 20 niños. ¿Quedan el 6 y el 17 **justo** enfrente?' }],
  hints: ['Prueba con un círculo **pequeño**: dibuja 6 niños en círculo. ¿Quién está enfrente del 1?',
    'Con 6 niños, el 1 está enfrente del 4. ¿Cuántos pasos hay del 1 al 4? ¿Y cuántos tiene la vuelta entera?',
    'Ir hasta el que tienes enfrente es dar **media vuelta**. Del 6 al 17, ¿cuántos pasos hay?',
    'Del 6 al 17 hay 11 pasos: media vuelta.'],
  answer: '22 niños', idea: '**Enfrente = media vuelta.** Del 6 al 17 hay 11 pasos, así que la vuelta entera tiene 22.',
  steps: ['Del 6 al 17 hay 17 − 6 = **11** pasos.', 'Ir de un niño al que tiene enfrente es dar **media vuelta**.', 'Media vuelta = 11 → vuelta entera = **22** niños.', 'Comprueba por el otro lado: del 17 al 22 hay 5 pasos, del 22 al 1 uno, y del 1 al 6 otros 5 → **11** ✓.'],
  film: [
    { clear: true, say: 'Niños en círculo, numerados en orden. El seis está justo enfrente del diecisiete. ¿Cuántos hay? Probemos primero con un círculo pequeño, de seis niños.', show: [{ t: 'svg', k: 's', vb: '0 0 300 300', h: '62%', x: ronda(6) }] },
    { say: 'Con seis niños, el uno está justo enfrente del cuatro. Del uno al cuatro hay tres pasos: media vuelta. Y la vuelta entera, seis.', show: [{ t: 'svg', k: 's', vb: '0 0 300 300', h: '62%', x: ronda(6, 1, 4, true) }, { t: 'eq', k: 'e', x: '1 → 4: **3** pasos = media vuelta → vuelta entera **6**' }] },
    { clear: true, say: 'Ahora el nuestro. Del seis al diecisiete hay once pasos. Y eso es media vuelta.', show: [{ t: 'eq', k: 'e', x: '17 − 6 = **11** pasos = media vuelta' }] },
    { say: 'La vuelta entera es el doble: veintidós niños. Y por el otro lado, del diecisiete al seis, ¡también once pasos!', show: [{ t: 'svg', k: 's', vb: '0 0 300 300', h: '62%', x: ronda(22, 6, 17, true) }, { t: 'eq', k: 'e', x: '11 × 2 = **22**' }, { t: 'ans', x: '22 niños' }] },
    { clear: true, say: 'La idea clave: prueba primero con pocos. Enfrente quiere decir media vuelta.', show: [{ t: 'ans', x: '22 niños' }, { t: 'idea', x: '**Enfrente = media vuelta**: 11 pasos → la vuelta entera, **22**.' }] },
  ] },

{ id: 'sellos', level: 2, emoji: '✉️', title: 'Sellos de 3 y de 5', cat: 'Hacer una lista',
  q: 'En correos solo quedan sellos de **3 céntimos** y de **5 céntimos** (muchos de cada).\n\nAlgunos precios se pueden pagar **justos**, como 8 (3 + 5) o 9 (3 + 3 + 3). Otros, no.\n¿Cuál es el **precio más alto** que **no** se puede pagar justo?',
  qSay: 'En correos solo quedan sellos de tres céntimos y de cinco céntimos, muchos de cada. Algunos precios se pueden pagar justos, como ocho, que es tres más cinco, o nueve, tres más tres más tres. Otros, no. ¿Cuál es el precio más alto que no se puede pagar justo?',
  ask: '¿Qué precio?', ph: 'Un número (céntimos)', ans: { num: 7, also: [1, 2, 4, 3, 5, 6, 8, 9, 10] },
  traps: [{ v: 4, m: 'Es verdad que 4 no se puede… pero sigue probando precios más altos, uno a uno.' }, { v: 2, m: 'Es verdad que 2 no se puede… pero sigue probando precios más altos, uno a uno.' }, { v: 1, m: 'Es verdad que 1 no se puede… pero sigue probando precios más altos, uno a uno.' },
    ...[3, 5, 6, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 26, 29].map(selT)],
  why: '¿Cómo sabes que a partir de 8 se pueden pagar **todos**?',
  hints: ['Haz una **lista**: 1, 2, 3, 4… y al lado de cada precio apunta si se puede pagar justo o no.',
    '¿Cuándo dejan de salir los "no"? Fíjate en cuántos "sí" seguidos consigues.',
    'Cuando tienes **3 precios seguidos** que sí, ya salen todos los siguientes: basta con añadir un sello de 3.',
    '8, 9 y 10 se pueden pagar. El último "no" está antes.'],
  answer: '7 céntimos', idea: 'Haz la lista hasta encontrar **3 seguidos** que sí: a partir de ahí, añadiendo sellos de 3, salen **todos**.',
  steps: ['Lista: 1 ✗, 2 ✗, 3 ✓, 4 ✗, 5 ✓, 6 ✓, **7 ✗**, 8 ✓, 9 ✓, 10 ✓.', '8, 9 y 10 se pueden: **3 seguidos**.', 'Añadiendo un sello de 3: 11, 12, 13; otro más: 14, 15, 16… ¡todos!', 'El precio más alto que no se puede pagar: **7**.'],
  film: [
    { clear: true, say: 'Sellos de tres y de cinco céntimos. ¿Qué precios se pueden pagar justos? Hagamos la lista.', show: [{ t: 'grid', k: 'g', n: 20, cols: 10, stagger: 30 }] },
    { say: 'El uno y el dos, no. El tres, sí. El cuatro, no. El cinco y el seis, sí. Y el siete… no hay manera.', show: [{ t: 'grid', k: 'g', n: 20, cols: 10, hl: [3, 5, 6], off: [1, 2, 4, 7] }] },
    { say: 'Ocho: tres más cinco. Nueve: tres más tres más tres. Diez: cinco más cinco. ¡Tres seguidos!', show: [{ t: 'grid', k: 'g', n: 20, cols: 10, hl: [3, 5, 6, 8, 9, 10], off: [1, 2, 4, 7] }, { t: 'eq', k: 'e', x: '8 = 3 + 5 · 9 = 3 + 3 + 3 · 10 = 5 + 5' }] },
    { say: 'Y ahora, el truco: añadiendo un sello de tres, salen el once, el doce y el trece. Otro más, y el catorce, el quince y el dieciséis. ¡Ya salen todos!', show: [{ t: 'grid', k: 'g', n: 20, cols: 10, hl: [3, 5, 6, ...R(8, 20)], off: [1, 2, 4, 7] }, { t: 'eq', k: 'e', x: '+3 → 11, 12, 13 · +3 → 14, 15, 16 · …' }] },
    { say: 'Así que el precio más alto que no se puede pagar es siete céntimos.', show: [{ t: 'ans', x: '7 céntimos' }] },
    { clear: true, say: 'La idea clave: haz la lista hasta encontrar tres seguidos. A partir de ahí, sumando sellos de tres, salen todos.', show: [{ t: 'ans', x: '7 céntimos' }, { t: 'idea', x: 'Busca **3 seguidos** que sí: sumando sellos de 3 salen **todos** los demás.' }] },
  ] },

{ id: 'dados', level: 2, emoji: '🎲', title: 'La suma de dos dados', cat: 'Hacer una tabla',
  q: 'Lanzas **dos dados**, uno **rojo** y uno **azul**, y **sumas** los puntos.\n\n¿Qué **suma** puede salir de **más maneras distintas**?',
  qSay: 'Lanzas dos dados, uno rojo y uno azul, y sumas los puntos. ¿Qué suma puede salir de más maneras distintas?',
  ask: '¿Qué suma?', ph: 'Un número', ans: { num: 7, also: [1, 2, 3, 4, 5, 6, 36, 12] },
  traps: [{ v: 36, m: 'Esas son **todas** las tiradas posibles. ¿Qué suma sale en más de ellas?' }, ...[2, 3, 4, 5, 6, 8, 9, 10, 11, 12].map(dadT)],
  why: '¿Por qué rojo 3 + azul 4 y rojo 4 + azul 3 cuentan como **dos** maneras?',
  hints: ['Haz una **tabla**: el dado rojo arriba (del 1 al 6), el azul a la izquierda (del 1 al 6), y en cada casilla, la suma.',
    'Rojo 3 + azul 4 y rojo 4 + azul 3 son tiradas **distintas** (por eso los dados tienen colores).',
    'En la tabla, las sumas iguales forman **diagonales**. ¿Cuál es la diagonal más larga?',
    'La diagonal más larga va de la esquina de arriba a la derecha a la de abajo a la izquierda: 6 casillas.'],
  answer: '7 (sale de 6 maneras)', idea: 'Haz la **tabla de todas las tiradas**: 36 casillas. El 7 está en la diagonal más larga: **6 veces**.',
  steps: ['Hay 6 × 6 = **36** tiradas distintas.', 'Suma 2: solo 1 + 1. Suma 12: solo 6 + 6.', 'Suma 7: 1+6, 2+5, 3+4, 4+3, 5+2, 6+1 → **6 maneras**.', 'Ninguna otra sale tanto: el 6 y el 8 salen de 5 maneras; el 2 y el 12, de una.'],
  film: [
    { clear: true, say: 'Dos dados, uno rojo y uno azul. ¿Qué suma sale de más maneras? Hagamos la tabla de todas las tiradas: el rojo arriba, el azul a la izquierda.', show: [{ t: 'tbl', k: 't', head: true, rows: dTab([]) }] },
    { say: 'Treinta y seis casillas. El dos solo sale una vez: uno y uno. El doce, también una: seis y seis.', show: [{ t: 'tbl', k: 't', head: true, rows: dTab([2, 12]) }] },
    { say: 'Y mira la diagonal del siete: uno y seis, dos y cinco, tres y cuatro, cuatro y tres, cinco y dos, seis y uno. ¡Seis casillas! Es la diagonal más larga.', show: [{ t: 'tbl', k: 't', head: true, rows: dTab([7]) }] },
    { say: 'El seis y el ocho salen cinco veces cada uno. El siete, seis. ¡Gana el siete!', show: [{ t: 'eq', x: '6 → 5 · **7 → 6 maneras** · 8 → 5' }, { t: 'ans', x: '7' }] },
    { clear: true, say: 'La idea clave: haz la tabla de todas las tiradas, y cuenta.', show: [{ t: 'ans', x: '7 (6 maneras)' }, { t: 'idea', x: 'Haz la **tabla de todas las tiradas**: el 7 sale **6 veces** de 36.' }] },
  ] },

// --- Nivel 3 ---
{ id: 'relojdigital', level: 3, emoji: '⏰', title: 'El reloj digital', cat: 'Construir el mejor número',
  q: 'Un reloj digital marca las horas de **00:00** a **23:59**.\nA las 10:25, por ejemplo, la **suma de sus cifras** es 1 + 0 + 2 + 5 = 8.\n\n¿Cuál es la **suma más grande** que puede salir en el reloj en todo el día?',
  qSay: 'Un reloj digital marca las horas desde las cero horas hasta las veintitrés cincuenta y nueve. A las diez y veinticinco, por ejemplo, la suma de sus cifras es uno más cero más dos más cinco: ocho. ¿Cuál es la suma más grande que puede salir en el reloj en todo el día?',
  ask: '¿Qué suma?', ph: 'Un número', ans: { num: 24, also: [19, 59, 1, 9, 5, 10, 14] },
  traps: [{ v: 19, m: 'Prueba la suma con muchas otras horas del día. ¿Alguna pasa de 19?' }, { v: 59, m: '¡Buena elección de minutos! Ahora completa la hora y **suma** todas sus cifras.' }, { v: 36, m: 'El reloj no puede marcar 99:99. ¿Qué cifras puede tener **cada** posición?' },
    { v: 23, m: 'Casi. Revisa cada cifra, una a una: ¿alguna podría ser más grande?' }, { v: 22, m: 'Casi. Revisa cada cifra, una a una: ¿alguna podría ser más grande?' }, { v: 20, m: 'Revisa cada cifra, una a una: ¿alguna podría ser más grande?' },
    { v: 27, m: 'Comprueba que tu hora existe: las horas van de 00 a 23 y los minutos de 00 a 59.' }, { v: 25, m: 'Comprueba que tu hora existe: las horas van de 00 a 23 y los minutos de 00 a 59.' }, { v: 28, m: 'Comprueba que tu hora existe: las horas van de 00 a 23 y los minutos de 00 a 59.' }],
  why: '¿Por qué las 23:59 no es la hora que más suma?',
  hints: ['Mira **cada posición** del reloj por separado: ¿qué cifras puede tener cada una?',
    'Los minutos: la primera cifra llega como mucho a **5**, y la segunda a **9**.',
    'Las horas: ¿suma más 23, o una hora que empiece por 1 y tenga un **9** detrás?',
    'La mejor hora es 19, y los mejores minutos, 59.'],
  answer: '24 (a las 19:59)', idea: 'Piensa **cada cifra por separado** y no te fíes de la hora "más alta": las 23:59 solo suman 19.',
  steps: ['Minutos: lo mejor es **59** (5 + 9 = 14).', 'Horas: 23 suma 5, 09 suma 9… y **19** suma **10**, ¡lo máximo!', '19:59 → 1 + 9 + 5 + 9 = **24**.', 'No se puede más: ninguna hora suma más de 10, ni ningunos minutos más de 14.'],
  film: [
    { clear: true, say: '¿A qué hora suman más las cifras del reloj? Mucha gente dice: la última del día, las veintitrés cincuenta y nueve. Suma diecinueve.', show: [{ t: 'eq', k: 'c', x: '⏰ **23:59**' }, { t: 'eq', k: 'e', x: '2 + 3 + 5 + 9 = 19' }] },
    { say: 'Miremos cada parte por separado. En los minutos, lo mejor es cincuenta y nueve: cinco más nueve, catorce.', show: [{ t: 'tbl', k: 'm', head: true, rows: [['Minutos', 'Suma'], ['30', 3], ['45', 9], ['!59', '!14']] }] },
    { say: 'En las horas, las veintitrés suman solo cinco. Las nueve suman nueve. ¡Y las diecinueve suman diez!', show: [{ t: 'cols', k: 'm', items: [{ t: 'tbl', head: true, rows: [['Minutos', 'Suma'], ['59', 14]] }, { t: 'tbl', head: true, rows: [['Horas', 'Suma'], ['23', 5], ['09', 9], ['!19', '!10']] }] }] },
    { say: 'Así que la mejor hora es las diecinueve cincuenta y nueve. Uno, más nueve, más cinco, más nueve: veinticuatro.', show: [{ t: 'eq', k: 'c', x: '⏰ **19:59**' }, { t: 'eq', k: 'e', x: '1 + 9 + 5 + 9 = **24**' }, { t: 'ans', x: '24' }] },
    { clear: true, say: 'La idea clave: para construir el mejor número, piensa cada cifra por separado. La hora más alta no es la que más suma.', show: [{ t: 'ans', x: '24 (a las 19:59)' }, { t: 'idea', x: 'Piensa **cada cifra por separado**: las 23:59 solo suman 19.' }] },
  ] },

{ id: 'meses', level: 3, emoji: '🎂', title: 'Cumpleaños en el mismo mes', cat: 'Pensar en el peor caso',
  q: '¿Cuántas personas tiene que haber **como mínimo** en un grupo para estar **completamente seguros** de que **al menos 3** cumplen años **el mismo mes**?',
  qSay: '¿Cuántas personas tiene que haber como mínimo en un grupo para estar completamente seguros de que al menos tres cumplen años el mismo mes?',
  ask: '¿Cuántas personas?', ph: 'Un número', ans: { num: 25, also: [12, 2, 24, 1, 3] },
  traps: [{ v: 24, m: 'Comprueba: ¿puedes repartir los cumpleaños de 24 personas de forma que **ningún** mes tenga 3?' }, { v: 36, m: 'Con 36 seguro que sí… pero ¿hacen falta **tantas**? Busca el número más pequeño.' }, { v: 37, m: 'Con 37 seguro que sí… pero ¿hacen falta **tantas**? Busca el número más pequeño.' }, { v: 13, m: 'Comprueba: ¿puedes repartir los cumpleaños de 13 personas de forma que **ningún** mes tenga 3?' }, { v: 3, m: 'Con 3 personas, ¿no podrían cumplir en enero, febrero y marzo?' }, { v: 4, m: 'Con 4 personas, ¿no podrían cumplir cada una en un mes distinto?' }, { v: 26, m: 'Comprueba con una persona menos: ¿podrían repartirse sin que ningún mes tenga 3?' }, { v: 12, m: 'Con 12 personas, ¿no podría cumplir cada una en un mes distinto?' }],
  hints: ['Piensa en el **peor caso**: los cumpleaños repartidos de la forma más "mala" posible.',
    'Imagina 12 cajas, una por mes. Mete a las personas una a una intentando que **ninguna** caja llegue a 3.',
    '¿Cuántas personas caben como mucho sin que ningún mes tenga 3? Con 2 en cada mes…',
    '2 en cada mes son 24 personas, y ningún mes tiene 3.'],
  answer: '25 personas', idea: '**Peor caso**: 2 personas en cada uno de los 12 meses son 24, y ningún mes tiene 3. La persona número **25** lo consigue seguro.',
  steps: ['Hay **12 meses**.', 'Peor caso: **2 personas en cada mes** → 12 × 2 = 24, y ningún mes tiene 3.', 'La persona 25 tiene que caer en algún mes… que ya tiene 2 → ¡**3**!', 'Con 24 no es seguro; con **25**, sí.'],
  film: [
    { clear: true, say: 'Doce meses. ¿Cuántas personas hacen falta para estar seguros de que tres cumplen años el mismo mes? Pensemos en el peor caso: los cumpleaños lo más repartidos posible.', show: [{ t: 'svg', k: 's', vb: '0 0 400 290', h: '58%', x: meses(0) }] },
    { say: 'Una persona en cada mes: doce personas, y nadie coincide.', show: [{ t: 'svg', k: 's', vb: '0 0 400 290', h: '58%', x: meses(1) }, { t: 'eq', k: 'e', x: '12 × 1 = 12' }] },
    { say: 'Dos en cada mes: veinticuatro personas, y todavía ningún mes tiene tres.', show: [{ t: 'svg', k: 's', vb: '0 0 400 290', h: '58%', x: meses(2) }, { t: 'eq', k: 'e', x: '12 × 2 = **24** → ningún mes con 3' }] },
    { say: 'Llega la persona veinticinco. Caiga en el mes que caiga, ya hay dos. ¡Tres, seguro!', show: [{ t: 'svg', k: 's', vb: '0 0 400 290', h: '58%', x: meses(2, 3) }, { t: 'eq', k: 'e', x: '24 + 1 = **25**' }, { t: 'ans', x: '25 personas' }] },
    { clear: true, say: 'La idea clave: piensa en el peor caso. Con veinticuatro, todavía puede fallar. Con veinticinco, es imposible.', show: [{ t: 'ans', x: '25 personas' }, { t: 'idea', x: '**Peor caso**: 2 por mes = 24 sin ningún 3. La **25** lo asegura.' }] },
  ] },

{ id: 'piramide', level: 3, emoji: '🧱', title: 'La pirámide de números', cat: 'Probar y mejorar',
  q: 'En esta pirámide, cada ladrillo vale la **suma de los dos** que tiene **justo debajo**.\nEn la fila de abajo están el **2**, un número escondido **?**, el **4** y el **1**. Arriba del todo sale **36**.\n\n¿Qué número es **?**',
  qSay: 'En esta pirámide, cada ladrillo vale la suma de los dos que tiene justo debajo. En la fila de abajo están el dos, un número escondido, el cuatro y el uno. Arriba del todo sale treinta y seis. ¿Qué número está escondido?',
  pic: `<svg viewBox="0 0 400 255">${piramide([[2, '?', 4, 1], ['', '', ''], ['', ''], [36]])}</svg>`,
  ask: '¿Qué número es?', ph: 'Un número', ans: { num: 7, also: [2, 4, 1, 3, 6, 9, 11, 5, 20, 16, 36, 15, 18, 33, 21] },
  traps: [{ v: 36, m: 'El 36 es el de **arriba**. ¿Qué número va en el ladrillo **?**?' }, ...[29, 1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 18, 21].map(chkP)],
  why: '¿Por qué el número de arriba sube de 3 en 3?',
  hints: ['**Prueba** un número en el **?**, por ejemplo el 1, y calcula la pirámide hasta arriba.',
    'Prueba ahora con el 2. ¿Cuánto **ha subido** el número de arriba?',
    'Cada vez que el **?** sube 1, el de arriba sube **3**. ¿Cuánto le falta para llegar a 36?',
    'Con el 1, arriba sale 18. Faltan 18, y cada 1 de más suma 3.'],
  answer: '7', idea: 'Prueba y **fíjate en cuánto cambia**: cada 1 que añades abajo suma 3 arriba, porque el **?** llega arriba por **3 caminos**.',
  steps: ['Con el 1, arriba sale **18**. Con el 2, **21**. ¡Sube de 3 en 3!', 'Para llegar a 36 faltan 36 − 18 = **18**, y 18 ÷ 3 = **6** pasos más.', '1 + 6 = **7**.', 'Comprueba: 2, 7, 4, 1 → 9, 11, 5 → 20, 16 → **36** ✓.'],
  film: [
    { clear: true, say: 'Cada ladrillo es la suma de los dos de abajo. Abajo: dos, uno escondido, cuatro y uno. Arriba, treinta y seis. ¿Qué número se esconde?', show: [{ t: 'svg', k: 's', vb: '0 0 400 255', h: '56%', x: piramide([[2, '?', 4, 1], ['', '', ''], ['', ''], [36]]) }] },
    { say: 'Probemos con un uno. Dos más uno, tres. Uno más cuatro, cinco. Cuatro más uno, cinco. Luego, ocho y diez. Y arriba, dieciocho. ¡Muy poco!', show: [{ t: 'svg', k: 's', vb: '0 0 400 255', h: '56%', x: piramide([[2, '!1', 4, 1], [3, 5, 5], [8, 10], [18]]) }, { t: 'eq', k: 'e', x: 'con 1 → arriba **18**' }] },
    { say: 'Probemos con un dos. Arriba sale veintiuno. ¡Ha subido tres!', show: [{ t: 'svg', k: 's', vb: '0 0 400 255', h: '56%', x: piramide([[2, '!2', 4, 1], [4, 6, 5], [10, 11], [21]]) }, { t: 'eq', k: 'e', x: 'con 2 → arriba **21** (+3)' }] },
    { say: '¿Por qué tres? Porque el número escondido llega hasta arriba por tres caminos distintos. Cada uno que sumas abajo son tres más arriba.', show: [{ t: 'eq', k: 'e', x: '+1 abajo → **+3** arriba' }] },
    { say: 'De dieciocho a treinta y seis faltan dieciocho. Dieciocho entre tres: seis pasos más. Uno más seis: ¡siete!', show: [{ t: 'svg', k: 's', vb: '0 0 400 255', h: '56%', x: piramide([[2, '!7', 4, 1], [9, 11, 5], [20, 16], ['!36']]) }, { t: 'eq', k: 'e', x: '36 − 18 = 18 · 18 ÷ 3 = 6 · 1 + 6 = **7**' }, { t: 'ans', x: '7' }] },
    { clear: true, say: 'La idea clave: prueba, y fíjate en cuánto cambia el resultado. Así sabes cuánto te falta.', show: [{ t: 'ans', x: '7' }, { t: 'idea', x: 'Prueba y **fíjate en cuánto cambia**: +1 abajo es **+3** arriba.' }] },
  ] },

// --- Nivel 4 ---
{ id: 'puente', level: 4, emoji: '🔦', title: 'El puente y la linterna', cat: 'Estrategia',
  q: 'Es de noche. **Cuatro amigos** tienen que cruzar un puente viejo con **una sola linterna**.\n• En el puente caben **como mucho 2** a la vez, y siempre hay que llevar la linterna.\n• La linterna no se puede lanzar: alguien tiene que **volver** con ella.\n• Ana tarda **1 minuto**, Bea **2**, Carlos **5** y Dani **10**. Si van dos juntos, van al paso del **más lento**.\n\n¿Cuántos **minutos como mínimo** tardan en cruzar los cuatro?',
  qSay: 'Es de noche. Cuatro amigos tienen que cruzar un puente viejo con una sola linterna. En el puente caben como mucho dos a la vez, y siempre hay que llevar la linterna. La linterna no se puede lanzar: alguien tiene que volver con ella. Ana tarda un minuto, Bea dos, Carlos cinco y Dani diez. Si van dos juntos, van al paso del más lento. ¿Cuántos minutos como mínimo tardan en cruzar los cuatro?',
  ask: '¿Cuántos minutos?', ph: 'Un número', ans: { num: 17, also: [1, 2, 5, 10, 19] },
  traps: [...[19, 18, 20, 21, 22, 23, 24, 25, 16, 15, 14, 13, 12].map(puT)],
  why: '¿Por qué conviene que Carlos y Dani crucen **juntos**?',
  hints: ['Apunta **cada viaje** en una tabla: quién va, quién vuelve con la linterna, y cuántos minutos.',
    'Lo primero que se le ocurre a todo el mundo: Ana, la más rápida, acompaña a cada uno y vuelve. ¿Cuánto sale? ¿Dónde se pierde más tiempo?',
    '¿Y si Carlos y Dani, los dos lentos, cruzan **juntos**? Así sus minutos lentos se gastan **una sola vez**.',
    'Primero cruzan Ana y Bea, y vuelve Ana. Luego cruzan Carlos y Dani… ¿quién vuelve ahora con la linterna?'],
  answer: '17 minutos', idea: 'Que **los dos lentos crucen juntos**: los 10 minutos de Dani ya tapan los 5 de Carlos.',
  steps: ['Ana y Bea cruzan → **2** min. Vuelve Ana → **1** min.', 'Carlos y Dani cruzan juntos → **10** min. Vuelve Bea → **2** min.', 'Ana y Bea cruzan → **2** min.', '2 + 1 + 10 + 2 + 2 = **17** minutos (si Ana acompaña a todos, salen 19).'],
  film: [
    { clear: true, say: 'Cuatro amigos, un puente y una linterna. Ana tarda uno, Bea dos, Carlos cinco y Dani diez. Lo primero que se nos ocurre: que Ana, la más rápida, acompañe a todos.', show: [{ t: 'row', items: ['#d3f9d8|Ana 1', '#d0ebff|Bea 2', '#fff3bf|Carlos 5', '#ffe3e3|Dani 10'] }] },
    { say: 'Ana y Bea cruzan: dos minutos. Ana vuelve: uno. Ana y Carlos: cinco. Ana vuelve: uno. Ana y Dani: diez. Total, diecinueve.', show: [{ t: 'tbl', k: 't', head: true, rows: [['Viaje', 'Min'], ['➡️ Ana + Bea', 2], ['⬅️ Ana', 1], ['➡️ Ana + Carlos', 5], ['⬅️ Ana', 1], ['➡️ Ana + Dani', 10], ['Total', '!19']] }] },
    { clear: true, say: 'El problema: los minutos de Carlos y los de Dani se gastan por separado. ¿Y si los dos lentos cruzan juntos? Solo gastan diez.', show: [{ t: 'eq', x: 'Por separado: 5 + 10 = 15 · Juntos: solo **10**' }] },
    { clear: true, say: 'Primero cruzan Ana y Bea: dos minutos. Vuelve Ana: uno. Ahora, Carlos y Dani juntos: diez.', show: [{ t: 'tbl', k: 't', head: true, rows: [['Viaje', 'Min'], ['➡️ Ana + Bea', 2], ['⬅️ Ana', 1], ['➡️ Carlos + Dani', '!10']] }] },
    { say: 'Bea, que estaba al otro lado, vuelve con la linterna: dos. Y Ana y Bea cruzan juntas: dos. ¡Diecisiete minutos!', show: [{ t: 'tbl', k: 't', head: true, rows: [['Viaje', 'Min'], ['➡️ Ana + Bea', 2], ['⬅️ Ana', 1], ['➡️ Carlos + Dani', 10], ['⬅️ Bea', 2], ['➡️ Ana + Bea', 2], ['Total', '!17']] }, { t: 'ans', x: '17 minutos' }] },
    { clear: true, say: 'La idea clave: que los dos lentos crucen juntos. Los diez minutos de Dani ya tapan los cinco de Carlos.', show: [{ t: 'ans', x: '17 minutos' }, { t: 'idea', x: 'Que **los dos lentos crucen juntos**: los 10 min de Dani tapan los 5 de Carlos.' }] },
  ] },

{ id: 'pesas', level: 4, emoji: '⚖️', title: 'Tres pesas mágicas', cat: 'Restar también',
  q: 'Tienes una balanza de dos platillos y solo **tres pesas**: de **1 g**, de **3 g** y de **9 g**.\nPuedes poner las pesas en **cualquiera de los dos platillos**, también **al lado** de lo que quieres pesar.\n\n¿Cuántos pesos distintos (1 g, 2 g, 3 g…) puedes medir?',
  qSay: 'Tienes una balanza de dos platillos y solo tres pesas: de un gramo, de tres gramos y de nueve gramos. Puedes poner las pesas en cualquiera de los dos platillos, también al lado de lo que quieres pesar. ¿Cuántos pesos distintos, un gramo, dos gramos, tres gramos, puedes medir?',
  pic: `<svg viewBox="0 0 600 380">${scale(['F'], [], 0, ['1', '3', '9'])}</svg>`,
  ask: '¿Cuántos pesos distintos?', ph: 'Solo cuántos pesos (un número)', ans: { num: 13, also: [1, 3, 9, 2, 4, 5, 6, 8] },
  traps: [{ v: 7, m: 'Revisa el enunciado: las pesas pueden ir en **los dos** platillos. ¿Salen más pesos así?' }, { v: 12, m: 'Casi. Revisa tu lista, uno a uno, desde 1 g hasta el más pesado que puedes medir.' }, { v: 11, m: 'Revisa tu lista, uno a uno, desde 1 g hasta el más pesado que puedes medir.' }, { v: 10, m: 'Revisa tu lista, uno a uno, desde 1 g hasta el más pesado que puedes medir.' }, { v: 26, m: 'Cuidado: cuenta solo pesos de verdad, 1 g, 2 g, 3 g… ¿Cuál es el más pesado que puedes medir?' }, { v: 14, m: 'Revisa tu lista: ¿cuál es el peso más grande que puedes medir con las tres pesas?' }, { v: 27, m: 'Revisa tu lista: ¿cuál es el peso más grande que puedes medir con las tres pesas?' }, { v: 3, m: 'Con 3 pesas salen muchos más pesos. Empieza: ¿cuáles salen con las pesas en un solo platillo?' }],
  why: '¿Cómo mides **2 gramos** con pesas de 1, 3 y 9?',
  hints: ['Primero, con las pesas **en un solo platillo**: ¿qué pesos salen? (1, 3, 4…)',
    '¿Cómo medirías **2 g**? Pon la pesa de 3 en un platillo, y el objeto con la pesa de 1 en el otro.',
    'Una pesa **al lado del objeto** es como **restarla**: 2 = 3 − 1. Haz la lista del 1 al 13.',
    'Por ejemplo, 5 = 9 − 3 − 1 y 11 = 9 + 3 − 1. El más pesado es 1 + 3 + 9.'],
  answer: '13 pesos (todos, del 1 g al 13 g)', idea: 'Una pesa **al lado del objeto** cuenta como una **resta**: 2 = 3 − 1. ¡Así se llenan todos los huecos hasta 13!',
  steps: ['En un solo platillo salen 1, 3, 4, 9, 10, 12 y 13: solo **7** pesos.', 'Con una pesa al lado del objeto, se **resta**: 2 = 3 − 1, 5 = 9 − 3 − 1, 6 = 9 − 3, 7 = 9 − 3 + 1, 8 = 9 − 1, 11 = 9 + 3 − 1.', 'Así salen **todos**, del 1 g al 13 g.', 'El más pesado es 1 + 3 + 9 = 13 → **13** pesos distintos.'],
  film: [
    { clear: true, say: 'Pesas de uno, tres y nueve gramos. Si las pesas van siempre en el otro platillo, nunca al lado del objeto, salen siete pesos: uno, tres, cuatro, nueve, diez, doce y trece. Faltan huecos.', show: [{ t: 'grid', k: 'g', n: 13, cols: 7, hl: [1, 3, 4, 9, 10, 12, 13] }] },
    { say: '¿Y el dos? Ponemos la pesa de tres en un platillo, y el objeto con la pesa de uno en el otro. ¡Equilibrio! El objeto pesa tres menos uno: dos.', show: [{ t: 'svg', k: 's', vb: '0 0 600 380', h: '52%', x: scale(['F', '1'], ['3'], 0) }, { t: 'eq', k: 'e', x: '? + 1 = 3 → ? = 3 − 1 = **2**' }] },
    { say: 'Una pesa al lado del objeto cuenta como una resta. El cinco: nueve menos tres, menos uno.', show: [{ t: 'svg', k: 's', vb: '0 0 600 380', h: '52%', x: scale(['F', '3', '1'], ['9'], 0) }, { t: 'eq', k: 'e', x: '? + 3 + 1 = 9 → ? = **5**' }] },
    { clear: true, say: '¡Así se llenan todos los huecos! Seis es nueve menos tres. Siete, nueve menos tres más uno. Ocho, nueve menos uno. Y once, nueve más tres menos uno.', show: [{ t: 'grid', k: 'g', n: 13, cols: 7, hl: [1, 3, 4, 9, 10, 12, 13], hl2: [2, 5, 6, 7, 8, 11] }, { t: 'eq', x: '6 = 9 − 3 · 7 = 9 − 3 + 1 · 8 = 9 − 1 · 11 = 9 + 3 − 1' }] },
    { say: 'Y el más pesado, las tres juntas: trece. Del uno al trece, todos. Trece pesos distintos.', show: [{ t: 'ans', x: '13 pesos' }] },
    { clear: true, say: 'La idea clave: una pesa al lado del objeto cuenta como una resta. Sumando y restando, salen todos.', show: [{ t: 'ans', x: '13 pesos' }, { t: 'idea', x: 'Una pesa **al lado del objeto** cuenta como una **resta**: 2 = 3 − 1.' }] },
  ] },

{ id: 'calle', level: 4, emoji: '🏘️', title: 'La casa de Leo', cat: 'Empezar por lo pequeño',
  q: 'En una calle, las casas están numeradas **1, 2, 3, 4…** seguidas, todas en la misma acera. Hay **más de 10** casas y **menos de 50**.\n\nLeo vive en una casa muy especial: si **sumas** los números de todas las casas que hay **antes** de la suya, da **lo mismo** que si sumas los de todas las casas que hay **después**.\n\n¿Qué **número** tiene la casa de Leo?',
  qSay: 'En una calle, las casas están numeradas uno, dos, tres, cuatro, seguidas, todas en la misma acera. Hay más de diez casas y menos de cincuenta. Leo vive en una casa muy especial: si sumas los números de todas las casas que hay antes de la suya, da lo mismo que si sumas los de todas las casas que hay después. ¿Qué número tiene la casa de Leo?',
  ask: '¿Qué número tiene su casa?', ph: 'Un número', ans: { num: 35, also: [49, 595, 1225, 34, 36, 8, 6, 15, 1, 2] },
  traps: [{ v: 49, m: 'Ese sería el número de **casas** de la calle. ¿Y el de la casa de Leo?' }, { v: 6, m: 'Eso funciona en una calle de **8** casas. Pero esta calle tiene **más de 10**.' }, { v: 595, m: 'Esa es la suma de un lado. ¿Qué número tiene la **casa** de Leo?' }, { v: 1225, m: 'Esa es la suma de **todas** las casas. ¿Qué número tiene la casa de Leo?' },
    ...[24, 25, 30, 33, 34, 36, 40, 20, 12, 14].map(chkC)],
  why: '¿Por qué la suma de **todas** las casas es el número de Leo multiplicado por sí mismo?',
  hints: ['Empieza con **calles pequeñas**. En una calle de 8 casas, ¿hay alguna casa especial?',
    'Con 8 casas, la casa 6 funciona: 1 + 2 + 3 + 4 + 5 = 15 y 7 + 8 = 15. Ahora **suma todas** las casas de esa calle. ¿Qué tiene de especial ese número?',
    'La suma de **todas** las casas es 36 = **6 × 6**: el número de la casa por sí mismo. Busca una calle más larga cuya suma total sea un número **× sí mismo**.',
    'Suma las casas de 11, 12, 13… (o usa el truco de Gauss) y compara con 11 × 11, 12 × 12, 13 × 13… Con 49 casas, la suma es 1225.'],
  answer: 'La casa 35 (la calle tiene 49 casas)', idea: '**Empieza por lo pequeño**: con 8 casas la especial es la 6, y la suma total es 36 = 6 × 6. Busca otra calle cuya suma sea un número × sí mismo: 1225 = 35 × 35.',
  steps: ['Calle de 8 casas: la casa **6** → 1+2+3+4+5 = 15 = 7+8 ✓. Suma total: 36 = **6 × 6**.', 'Siempre pasa: la suma de **todas** las casas = número de Leo × número de Leo.', 'Sumas totales: 11 casas → 66, 12 → 78, 13 → 91… ninguna es un número × sí mismo hasta **49 casas → 1225 = 35 × 35**.', 'Comprueba: 1 + 2 + … + 34 = **595** y 36 + 37 + … + 49 = **595** ✓.'],
  film: [
    { clear: true, say: 'Leo vive en una casa donde las casas de antes suman lo mismo que las de después. Empecemos por lo pequeño: una calle de ocho casas.', show: [{ t: 'row', k: 'r', label: '🏘️', items: R(1, 8).map(String) }] },
    { say: 'En esta calle, la casa seis funciona. Antes: uno, dos, tres, cuatro y cinco suman quince. Después: siete y ocho, quince también.', show: [{ t: 'row', k: 'r', label: '🏘️', items: ['1', '2', '3', '4', '5', '!6', '7', '8'] }, { t: 'eq', k: 'e', x: '1 + 2 + 3 + 4 + 5 = **15** · 7 + 8 = **15**' }] },
    { say: 'Ahora sumemos todas las casas de la calle: treinta y seis. ¡Seis por seis! El número de la casa, por sí mismo.', show: [{ t: 'eq', k: 'e', x: '1 + 2 + … + 8 = **36** = 6 × 6' }] },
    { clear: true, say: '¿Por qué? Las casas de después suman lo mismo que las de antes. Así que el total es: de la uno a la seis, en azul, y otra vez de la uno a la cinco, en naranja. ¡Juntas forman un cuadrado de seis por seis!', show: [{ t: 'svg', k: 's', vb: '0 0 300 300', h: '56%', x: cuadrado(6) }, { t: 'eq', x: '(1 + … + 6) + (1 + … + 5) = 6 × 6' }] },
    { clear: true, say: 'Así que buscamos una calle de más de diez casas cuya suma total sea un número por sí mismo. Sumamos casa a casa… y con cuarenta y nueve casas: mil doscientos veinticinco. ¡Treinta y cinco por treinta y cinco!', show: [{ t: 'tbl', k: 't', head: true, rows: [['Casas', 'Suma total', '¿n × n?'], [11, 66, '✗'], [12, 78, '✗'], [13, 91, '✗'], ['…', '…', ''], [49, '!1225', '!35 × 35 ✓']] }] },
    { say: 'Comprobemos. Antes de la treinta y cinco, las casas suman quinientos noventa y cinco. Después, también quinientos noventa y cinco. ¡Leo vive en la casa treinta y cinco!', show: [{ t: 'eq', k: 'e', x: '1 + … + 34 = **595** · 36 + … + 49 = **595**' }, { t: 'ans', x: 'Casa 35' }] },
    { clear: true, say: 'La idea clave: empieza por lo pequeño y busca lo que siempre pasa. Un problema parecido se lo leyeron al gran matemático indio Ramanujan mientras removía la verdura en una sartén, ¡y dictó la solución sin dejar de cocinar!', show: [{ t: 'ans', x: 'Casa 35' }, { t: 'idea', x: '**Empieza por lo pequeño**: con 8 casas, 36 = 6 × 6. Con 49 casas, 1225 = **35 × 35**.' }] },
  ] },

// ===================== Batch 6 (24 Nov 2026): 3 more per level. Answers: verify6.py =====================
// --- Nivel 1 ---
{ id: 'arboles', level: 1, emoji: '🌳', title: 'Árboles en el jardín', cat: 'No contar dos veces',
  q: 'Un jardín tiene forma de **cuadrado**. El jardinero planta árboles en el borde, de forma que en **cada lado** hay **5 árboles**, contando los de las **esquinas**.\n\n¿Cuántos árboles planta **en total**?',
  qSay: 'Un jardín tiene forma de cuadrado. El jardinero planta árboles en el borde, de forma que en cada lado hay cinco árboles, contando los de las esquinas. ¿Cuántos árboles planta en total?',
  ask: '¿Cuántos árboles?', ph: 'Un número', ans: { num: 16, also: [4, 5, 20, 3, 12] },
  traps: [{ v: 20, m: '¡Dibújalo! Pon 5 árboles en cada lado. El árbol de una esquina, ¿en cuántos lados está?' }, { v: 24, m: 'Dibuja el jardín con 5 árboles en cada lado y cuenta los árboles uno a uno.' }, { v: 12, m: 'Dibuja el jardín con 5 árboles en cada lado y cuenta los árboles uno a uno. ¿Has contado las esquinas?' }, { v: 15, m: 'Casi. Dibuja el jardín y cuenta los árboles uno a uno.' }, { v: 18, m: 'Dibuja el jardín con 5 árboles en cada lado y cuenta los árboles uno a uno.' }],
  why: '¿Por qué no son 4 × 5 = 20?',
  hints: ['**Dibuja** el cuadrado y pon 5 árboles en el lado de arriba.',
    'Ahora el lado de la derecha: el árbol de la esquina **ya está puesto**. ¿Cuántos árboles nuevos añades?',
    'Cada árbol de una esquina está en **dos lados** a la vez. Si haces 4 × 5, ¿cuántas veces cuentas cada esquina?',
    '4 × 5 = 20, pero los 4 árboles de las esquinas se han contado dos veces.'],
  answer: '16 árboles', idea: '**No cuentes dos veces**: cada árbol de una esquina está en **dos lados** a la vez.',
  steps: ['4 lados × 5 árboles = 20… ¡pero cuidado!', 'Cada árbol de una esquina está en **dos lados**: lo has contado **dos veces**.', 'Hay 4 esquinas → sobran 4: 20 − 4 = **16**.', 'Otra forma: 3 árboles en el medio de cada lado (3 × 4 = 12) más las 4 esquinas = **16**.'],
  film: [
    { clear: true, say: 'Un jardín cuadrado, con cinco árboles en cada lado, contando las esquinas. ¿Cuántos árboles hay? Mucha gente hace cuatro por cinco: veinte. ¡Vamos a contarlos!', show: [{ t: 'svg', k: 's', vb: '0 0 300 300', h: '60%', x: jardin(false) }] },
    { say: 'Mira el árbol de esta esquina: está en el lado de arriba, y también en el de la izquierda. Si cuentas lado por lado, ¡lo cuentas dos veces! Y lo mismo pasa en las cuatro esquinas.', show: [{ t: 'svg', k: 's', vb: '0 0 300 300', h: '60%', x: jardin(true) }, { t: 'eq', k: 'e', x: '4 × 5 = 20 → las **4 esquinas**, contadas **dos veces**' }] },
    { say: 'Así que quitamos las cuatro esquinas repetidas. Veinte menos cuatro: dieciséis árboles.', show: [{ t: 'eq', k: 'e', x: '20 − 4 = **16**' }, { t: 'ans', x: '16 árboles' }] },
    { say: 'Otra forma: en el medio de cada lado hay tres árboles. Tres por cuatro, doce. Más las cuatro esquinas: dieciséis.', show: [{ t: 'eq', k: 'e', x: '3 × 4 + 4 = **16**' }] },
    { clear: true, say: 'La idea clave: no cuentes dos veces. Los árboles de las esquinas están en dos lados a la vez.', show: [{ t: 'ans', x: '16 árboles' }, { t: 'idea', x: '**No cuentes dos veces**: cada esquina está en **dos lados**.' }] },
  ] },

{ id: 'tunel', level: 1, emoji: '🚆', title: 'El tren y el túnel', cat: 'Seguir el último vagón',
  q: 'Un tren de **200 metros** de largo va a **200 metros por minuto**. Tiene que atravesar un túnel de **400 metros**.\n\n¿Cuántos **minutos** pasan desde que la **locomotora entra** en el túnel hasta que el **último vagón sale**?',
  qSay: 'Un tren de doscientos metros de largo va a doscientos metros por minuto. Tiene que atravesar un túnel de cuatrocientos metros. ¿Cuántos minutos pasan desde que la locomotora entra en el túnel hasta que el último vagón sale?',
  pic: `<svg viewBox="0 0 600 190">${tunel(0)}</svg>`,
  ask: '¿Cuántos minutos?', ph: 'Solo el número de minutos', ans: { num: 3, also: [200, 400, 600, 2, 1] },
  traps: [{ v: 2, m: 'A los 2 minutos sale la **locomotora**. ¿Dónde está en ese momento el **último vagón**?' }, { v: 600, m: 'Eso son **metros**. ¿Cuántos **minutos** tarda en recorrerlos?' }, { v: 1, m: 'En 1 minuto el tren avanza 200 metros. ¿Le da tiempo a cruzar un túnel de 400?' }, { v: 4, m: 'Dibuja el túnel y el tren. Fíjate en el **último vagón**: ¿cuántos metros recorre hasta salir?' }, { v: 6, m: 'Dibuja el túnel y el tren. Fíjate en el **último vagón**: ¿cuántos metros recorre hasta salir?' }],
  why: '¿Por qué no bastan 2 minutos?',
  hints: ['**Dibuja** el túnel y el tren. Fíjate solo en el **último vagón**: ¿dónde está cuando la locomotora entra?',
    'Cuando la locomotora entra, el último vagón está **200 metros por detrás**, todavía fuera.',
    'Para salir, el último vagón tiene que recorrer esos 200 metros **y además** los 400 del túnel.',
    'El último vagón recorre 600 metros, a 200 metros por minuto.'],
  answer: '3 minutos', idea: '**Sigue al último vagón**: el tren no ha salido hasta que sale **entero**.',
  steps: ['Cuando la locomotora entra, el último vagón va **200 m** por detrás.', 'Para salir, el último vagón recorre 200 + 400 = **600 m**.', 'A 200 m por minuto: 600 ÷ 200 = **3 minutos**.', 'Ojo: a los 2 minutos sale la locomotora, pero el tren aún no ha salido entero.'],
  film: [
    { clear: true, say: 'Un tren de doscientos metros atraviesa un túnel de cuatrocientos, a doscientos metros por minuto. Mucha gente piensa: el túnel mide cuatrocientos, así que dos minutos.', show: [{ t: 'svg', k: 's', vb: '0 0 600 190', h: '48%', x: tunel(0) }] },
    { say: 'A los dos minutos, la locomotora amarilla sale del túnel. Pero mira el último vagón, el rojo: ¡todavía está dentro!', show: [{ t: 'svg', k: 's', vb: '0 0 600 190', h: '48%', x: tunel(400) }, { t: 'eq', k: 'e', x: '2 min → sale la locomotora… ¡el último vagón sigue **dentro**!' }] },
    { say: 'El último vagón empezó doscientos metros por detrás. Tiene que recorrer esos doscientos, más los cuatrocientos del túnel: seiscientos metros.', show: [{ t: 'svg', k: 's', vb: '0 0 600 190', h: '48%', x: tunel(600) }, { t: 'eq', k: 'e', x: '200 + 400 = **600 m**' }] },
    { say: 'Seiscientos metros, a doscientos por minuto: tres minutos.', show: [{ t: 'eq', k: 'e', x: '600 ÷ 200 = **3 minutos**' }, { t: 'ans', x: '3 minutos' }] },
    { clear: true, say: 'La idea clave: sigue al último vagón. El tren no ha salido del túnel hasta que sale entero.', show: [{ t: 'ans', x: '3 minutos' }, { t: 'idea', x: '**Sigue al último vagón**: el tren no ha salido hasta que sale **entero**.' }] },
  ] },

{ id: 'cuerda', level: 1, emoji: '✂️', title: 'La cuerda doblada', cat: 'Hacerlo de verdad',
  q: 'Coges una cuerda, la **doblas por la mitad** y, con las dos partes bien juntas, das **un solo corte** con las tijeras justo **por el medio** de la cuerda doblada, a mitad de camino entre el doblez y las puntas.\n\n¿En cuántos **trozos** queda la cuerda?',
  qSay: 'Coges una cuerda, la doblas por la mitad y, con las dos partes bien juntas, das un solo corte con las tijeras justo por el medio de la cuerda doblada, a mitad de camino entre el doblez y las puntas. ¿En cuántos trozos queda la cuerda?',
  ask: '¿Cuántos trozos?', ph: 'Un número', ans: { num: 3, also: [1, 2] },
  traps: [{ v: 2, m: '¡Pruébalo con un cordón o un hilo de verdad! Dobla, corta y **cuenta** los trozos.' }, { v: 4, m: '¡Pruébalo con un hilo de verdad! Después de cortar, ¿están **todos** los trozos sueltos?' }, { v: 1, m: '¡Pruébalo con un hilo de verdad! Dobla, corta y **cuenta** los trozos.' }],
  why: '¿Por qué no salen 4 trozos?',
  hints: ['**Hazlo de verdad** con un cordón o un trozo de lana (¡pide permiso para usar las tijeras!).',
    'Si no tienes cuerda, **dibújala**: una línea doblada por la mitad, como una U tumbada. Marca dónde corta la tijera.',
    'Con la cuerda doblada, la tijera corta la cuerda en **2 sitios** a la vez.',
    'Al cortar por 2 sitios salen los dos extremos… y el trozo del medio, el del doblez.'],
  answer: '3 trozos', idea: '**Hazlo de verdad** (o dibújalo): el corte pasa por 2 sitios de la cuerda, y el trozo del **doblez** queda de una pieza.',
  steps: ['Al doblarla, la tijera corta la cuerda en **2 sitios** a la vez.', 'Una cuerda cortada en 2 sitios queda en **3 trozos**.', 'Los dos extremos sueltos y el trozo del **medio**, el que tiene el doblez.', 'No salen 4: el doblez mantiene unido el trozo del medio.'],
  film: [
    { clear: true, say: 'Doblas una cuerda por la mitad y das un corte justo por el medio. ¿Cuántos trozos salen? Mucha gente dice dos, o cuatro. ¡Vamos a verlo!', show: [{ t: 'svg', k: 's', vb: '0 0 400 190', h: '46%', x: cuerda(0) }] },
    { say: 'La doblamos. Ahora la cuerda pasa dos veces por debajo de la tijera. El corte la corta por dos sitios a la vez.', show: [{ t: 'svg', k: 's', vb: '0 0 400 190', h: '46%', x: cuerda(1) }, { t: 'eq', k: 'e', x: '1 corte → la cuerda, cortada en **2 sitios**' }] },
    { say: 'Cortamos. Salen dos extremos sueltos, el naranja y el azul… y el trozo verde del doblez, que sigue de una pieza.', show: [{ t: 'svg', k: 's', vb: '0 0 400 190', h: '46%', x: cuerda(2) }] },
    { say: 'Si la estiramos, se ve claro: tres trozos.', show: [{ t: 'svg', k: 's', vb: '0 0 400 190', h: '46%', x: cuerda(3) }, { t: 'eq', k: 'e', x: 'Cortada en 2 sitios → **3 trozos**' }, { t: 'ans', x: '3 trozos' }] },
    { clear: true, say: 'La idea clave: si puedes, hazlo de verdad. Y si no, dibújalo. El doblez mantiene unido el trozo del medio.', show: [{ t: 'ans', x: '3 trozos' }, { t: 'idea', x: '**Hazlo de verdad** (o dibújalo): el trozo del **doblez** queda de una pieza.' }] },
  ] },

// --- Nivel 2 ---
{ id: 'chocolate', level: 2, emoji: '🍫', title: 'La tableta de chocolate', cat: 'Cada corte, un trozo más',
  q: 'Una tableta de chocolate tiene **4 filas** de **6 onzas**: 24 onzas en total. Quieres separarla en **onzas sueltas**.\nCada vez, coges **un solo trozo** y lo partes **en dos** por una de sus rayas (sin poner trozos uno encima de otro).\n\n¿Cuántas veces tienes que partir, **como mínimo**?',
  qSay: 'Una tableta de chocolate tiene cuatro filas de seis onzas: veinticuatro onzas en total. Quieres separarla en onzas sueltas. Cada vez, coges un solo trozo y lo partes en dos por una de sus rayas, sin poner trozos uno encima de otro. ¿Cuántas veces tienes que partir, como mínimo?',
  pic: `<svg viewBox="0 0 370 250">${tableta(4, 6, false, 0)}</svg>`,
  ask: '¿Cuántas veces?', ph: 'Un número', ans: { num: 23, also: [4, 6, 24, 1, 3, 5, 20] },
  traps: [{ v: 8, m: 'Cuidado: cada vez partes **un solo trozo**. Prueba con una tableta pequeña, de 2 × 2, y cuenta.' }, { v: 24, m: 'Comprueba con una tableta muy pequeña: una de **2** onzas, ¿cuántas veces hay que partirla?' }, { v: 20, m: 'Casi. ¿Has contado también las veces que separas las **filas**?' }, { v: 18, m: 'Prueba con una tableta pequeña, de 2 × 2, y cuenta las veces que partes.' }, { v: 22, m: 'Casi. Prueba con una tableta pequeña, de 2 × 2, y cuenta las veces que partes.' }, { v: 12, m: 'Prueba con una tableta pequeña, de 2 × 2, y cuenta las veces que partes.' }, { v: 10, m: 'Cuidado: cada vez partes **un solo trozo**. Prueba con una tableta pequeña, de 2 × 2, y cuenta.' }],
  why: '¿Por qué da igual **cómo** la partas?',
  hints: ['Prueba con una tableta **pequeña**, de 2 × 2 onzas. ¿Cuántas veces la partes?',
    'Fíjate en **cuántos trozos** tienes antes y después de cada partida.',
    'Cada vez que partes, tienes **un trozo más**. Empiezas con 1 trozo y quieres llegar a 24.',
    'De 1 trozo a 24 trozos hacen falta 23 "trozos más".'],
  answer: '23 veces', idea: '**Cada partida, un trozo más**: de 1 trozo a 24 hacen falta **23** partidas, ¡la partas como la partas!',
  steps: ['Al principio tienes **1 trozo**: la tableta entera.', 'Cada vez que partes un trozo en dos, tienes **un trozo más**.', 'Para llegar a **24** trozos hacen falta 24 − 1 = **23** partidas.', 'Por ejemplo: 3 partidas para separar las 4 filas, y 5 en cada fila: 3 + 4 × 5 = **23**.'],
  film: [
    { clear: true, say: 'Una tableta de veinticuatro onzas. ¿Cuántas veces hay que partirla para tener todas las onzas sueltas? Probemos primero con una pequeña, de dos por dos.', show: [{ t: 'svg', k: 's', vb: '0 0 160 160', h: '34%', x: tableta(2, 2, false, 0) }] },
    { say: 'Una partida: dos trozos. Otra: tres. Otra: cuatro. Tres partidas para cuatro onzas. ¡Cada partida da un trozo más!', show: [{ t: 'svg', k: 's', vb: '0 0 160 160', h: '34%', x: tableta(2, 2, true, 2) }, { t: 'tbl', k: 't', head: true, rows: [['Partidas', 0, 1, 2, 3], ['Trozos', 1, 2, 3, '!4']] }] },
    { clear: true, say: 'Con la grande: empiezas con un trozo y quieres veinticuatro. Cada partida, un trozo más. Así que veintitrés partidas.', show: [{ t: 'svg', k: 's', vb: '0 0 370 250', h: '46%', x: tableta(4, 6, false, 0) }, { t: 'eq', k: 'e', x: '1 trozo → 24 trozos: 24 − 1 = **23** partidas' }] },
    { say: 'Comprobemos: tres partidas para separar las cuatro filas, y cinco en cada fila. Tres más veinte: veintitrés.', show: [{ t: 'svg', k: 's', vb: '0 0 420 290', h: '46%', x: tableta(4, 6, true, 4) }, { t: 'eq', k: 'e', x: '3 + 4 × 5 = **23**' }, { t: 'ans', x: '23 veces' }] },
    { clear: true, say: 'La idea clave: cada partida da un trozo más. Da igual cómo la partas: siempre veintitrés.', show: [{ t: 'ans', x: '23 veces' }, { t: 'idea', x: '**Cada partida, un trozo más**: de 1 a 24 trozos, **23** partidas.' }] },
  ] },

{ id: 'engranajes', level: 2, emoji: '⚙️', title: 'Las ruedas dentadas', cat: 'Contar dientes',
  q: 'Dos ruedas dentadas están **engranadas**: cuando una gira, empuja a la otra. La pequeña tiene **12 dientes** y la grande **36**.\n\nSi la rueda **pequeña** da **6 vueltas**, ¿cuántas vueltas da la **grande**?',
  qSay: 'Dos ruedas dentadas están engranadas: cuando una gira, empuja a la otra. La pequeña tiene doce dientes y la grande treinta y seis. Si la rueda pequeña da seis vueltas, ¿cuántas vueltas da la grande?',
  pic: `<svg viewBox="0 0 420 300">${ruedas(false)}</svg>`,
  ask: '¿Cuántas vueltas?', ph: 'Un número', ans: { num: 2, also: [12, 36, 6, 72, 3] },
  traps: [{ v: 18, m: 'La rueda grande, ¿gira **más** deprisa o más despacio que la pequeña?' }, { v: 6, m: '¿Dan las dos ruedas las mismas vueltas? Cuenta los **dientes** que pasan.' }, { v: 72, m: '72 son **dientes**. ¿Cuántas **vueltas** de la grande son?' }, { v: 3, m: 'Cuenta los dientes: en 6 vueltas de la pequeña, ¿cuántos dientes pasan?' }, { v: 4, m: 'Cuenta los dientes: en 6 vueltas de la pequeña, ¿cuántos dientes pasan?' }, { v: 1, m: 'Cuenta los dientes: en 6 vueltas de la pequeña, ¿cuántos dientes pasan?' }, { v: 24, m: 'La rueda grande, ¿gira **más** deprisa o más despacio que la pequeña?' }],
  why: '¿Y si la pequeña diera **9** vueltas? ¿Cuántas daría la grande?',
  hints: ['Mira el sitio donde se tocan las ruedas: cada vez que pasa **un diente** de la pequeña, pasa **un diente** de la grande.',
    'En 6 vueltas de la pequeña, ¿cuántos dientes pasan? (12 en cada vuelta.)',
    'Pasan 72 dientes de la pequeña… y también **72** de la grande.',
    'Una vuelta de la grande son 36 dientes. ¿Cuántas vueltas son 72 dientes?'],
  answer: '2 vueltas', idea: '**Cuenta los dientes que pasan**: por las dos ruedas pasan **los mismos**.',
  steps: ['En cada vuelta de la pequeña pasan **12** dientes.', '6 vueltas → 6 × 12 = **72** dientes.', 'Por la grande pasan los mismos **72** dientes.', '72 ÷ 36 = **2 vueltas**.'],
  film: [
    { clear: true, say: 'Dos ruedas dentadas: la pequeña tiene doce dientes, la grande treinta y seis. Si la pequeña da seis vueltas, ¿cuántas da la grande?', show: [{ t: 'svg', k: 's', vb: '0 0 420 300', h: '56%', x: ruedas(false) }] },
    { say: 'Fíjate donde se tocan: cada vez que pasa un diente de la pequeña, pasa también un diente de la grande. Uno y uno. Por eso la grande gira más despacio.', show: [{ t: 'svg', k: 's', vb: '0 0 420 300', h: '56%', x: ruedas(true) }] },
    { say: 'En seis vueltas de la pequeña pasan seis por doce: setenta y dos dientes.', show: [{ t: 'eq', k: 'e', x: '6 vueltas × 12 dientes = **72** dientes' }] },
    { say: 'Por la grande pasan los mismos setenta y dos dientes. Y cada vuelta suya son treinta y seis. Setenta y dos entre treinta y seis: ¡dos vueltas!', show: [{ t: 'eq', k: 'e', x: '72 ÷ 36 = **2 vueltas**' }, { t: 'ans', x: '2 vueltas' }] },
    { clear: true, say: 'La idea clave: cuenta los dientes que pasan. Por las dos ruedas pasan los mismos.', show: [{ t: 'ans', x: '2 vueltas' }, { t: 'idea', x: '**Cuenta los dientes**: por las dos ruedas pasan **los mismos**.' }] },
  ] },

{ id: 'cromos', level: 2, emoji: '🃏', title: 'Los cromos de Ana y Bea', cat: 'Dibujar barras',
  q: 'Ana tiene **el doble** de cromos que Bea. Si Ana le da **6 cromos** a Bea, las dos tienen **los mismos**.\n\n¿Cuántos cromos tienen **entre las dos**?',
  qSay: 'Ana tiene el doble de cromos que Bea. Si Ana le da seis cromos a Bea, las dos tienen los mismos. ¿Cuántos cromos tienen entre las dos?',
  ask: '¿Cuántos cromos entre las dos?', ph: 'Un número', ans: { num: 36, also: [6, 12, 24, 18, 2] },
  traps: [{ v: 12, m: '¿12 cromos **entre las dos**? Comprueba con el enunciado: ¿cuántos tendría cada una?' }, { v: 24, m: '¿24 cromos **entre las dos**? Comprueba con el enunciado: ¿cuántos tendría cada una?' }, { v: 18, m: 'Comprueba: si Bea tuviera 6 y Ana 12, después de darle 6 cromos, ¿tendrían las mismas?' }, { v: 6, m: 'Comprueba: si tuvieran 6 entre las dos, ¿podría Ana darle 6 cromos a Bea?' }, { v: 30, m: 'Comprueba: ¿tiene Ana el doble que Bea? ¿Y después de darle 6, tienen las mismas?' }, { v: 48, m: 'Comprueba: ¿tiene Ana el doble que Bea? ¿Y después de darle 6, tienen las mismas?' }, { v: 9, m: 'Comprueba: ¿tiene Ana el doble que Bea? ¿Y después de darle 6, tienen las mismas?' }],
  why: '¿Cómo compruebas que tu respuesta cumple **las dos** cosas que dice el enunciado?',
  hints: ['**Dibuja** una barra para los cromos de Bea, y para Ana, **dos barras** iguales.',
    'Ana tiene **una barra de más** que Bea. Para quedar iguales, ¿le da la barra entera?',
    'Si Ana le diera la barra entera, ¡Bea tendría más! Le da **la mitad** de esa barra. Esa mitad son 6 cromos.',
    'Media barra = 6 cromos, así que una barra entera = 12.'],
  answer: '36 cromos (Ana 24, Bea 12)', idea: '**Dibuja barras**: para igualar, el que tiene más da **la mitad** de lo que le sobra.',
  steps: ['Bea: **1 barra**. Ana: **2 barras**. Ana tiene 1 barra de más.', 'Para igualar, Ana da **media barra** (y se queda la otra media): media barra = 6.', 'Una barra = **12** cromos: Bea 12, Ana 24.', 'Entre las dos: 12 + 24 = **36**. Comprueba: Ana 24 − 6 = 18 y Bea 12 + 6 = 18 ✓.'],
  film: [
    { clear: true, say: 'Ana tiene el doble de cromos que Bea. Dibujemos barras: una para Bea, y dos iguales para Ana.', show: [{ t: 'svg', k: 's', vb: '0 0 360 180', h: '42%', x: barras(0) }] },
    { say: 'Ana tiene una barra de más. Si le da a Bea la mitad de esa barra, ¡quedan iguales! Así que media barra son los seis cromos.', show: [{ t: 'svg', k: 's', vb: '0 0 360 180', h: '42%', x: barras(1) }, { t: 'eq', k: 'e', x: 'media barra = **6** cromos' }] },
    { say: 'Una barra entera: doce. Bea tiene doce, y Ana, veinticuatro. Entre las dos, treinta y seis.', show: [{ t: 'svg', k: 's', vb: '0 0 360 180', h: '42%', x: barras(2) }, { t: 'eq', k: 'e', x: '12 + 24 = **36**' }, { t: 'ans', x: '36 cromos' }] },
    { say: 'Comprobemos: Ana da seis y se queda con dieciocho. Bea recibe seis y tiene dieciocho. ¡Iguales!', show: [{ t: 'eq', k: 'e', x: 'Ana: 24 − 6 = **18** · Bea: 12 + 6 = **18** ✓' }] },
    { clear: true, say: 'La idea clave: dibuja barras. Para igualar, el que tiene más da la mitad de lo que le sobra.', show: [{ t: 'ans', x: '36 cromos' }, { t: 'idea', x: '**Dibuja barras**: para igualar, se da **la mitad** de lo que sobra.' }] },
  ] },

// --- Nivel 3 ---
{ id: 'grifos', level: 3, emoji: '🛁', title: 'Los dos grifos', cat: 'Mirar el mismo tiempo',
  q: 'El grifo **grande** llena la bañera en **3 minutos**. El grifo **pequeño** la llena en **6 minutos**.\n\nSi abres **los dos a la vez**, ¿cuántos **minutos** tarda en llenarse la bañera?',
  qSay: 'El grifo grande llena la bañera en tres minutos. El grifo pequeño la llena en seis minutos. Si abres los dos a la vez, ¿cuántos minutos tarda en llenarse la bañera?',
  ask: '¿Cuántos minutos?', ph: 'Solo el número de minutos', ans: { num: 2, also: [3, 6] },
  traps: [{ v: 9, m: 'Con los dos grifos abiertos, ¿tardará **más** o menos que con el grande solo?' }, { v: 3, m: 'Eso es lo que tarda el grande **solo**. Con el pequeño ayudando, ¿no irá más rápido?' }, { v: 4, m: 'Con los dos abiertos, ¿tardará más o menos que con el grande **solo** (3 minutos)?' }, { v: 5, m: 'Con los dos abiertos, ¿tardará más o menos que con el grande **solo** (3 minutos)?' }, { v: 1, m: 'Comprueba: en 1 minuto, ¿qué parte de la bañera llena cada grifo? ¿Se llena entera?' }, { v: 18, m: 'Con los dos grifos abiertos, ¿tardará **más** o menos que con el grande solo?' }],
  why: '¿Por qué tiene que salir **menos** de 3 minutos?',
  hints: ['Piensa en un tiempo en el que **los dos** grifos llenen bañeras **enteras**. Por ejemplo, **6 minutos** (con bañeras de sobra).',
    'En 6 minutos, el grande llena **2** bañeras y el pequeño **1**.',
    'Juntos, en 6 minutos llenan **3 bañeras**.',
    '3 bañeras en 6 minutos. ¿Cuánto tardan en llenar una?'],
  answer: '2 minutos', idea: '**Mira lo que hacen en el mismo tiempo**: en 6 minutos, los dos juntos llenan 3 bañeras → una cada 2 minutos.',
  steps: ['Imagina **6 minutos** con los dos grifos abiertos (y bañeras de sobra).', 'El grande llena 6 ÷ 3 = **2** bañeras; el pequeño, 6 ÷ 6 = **1**.', 'Juntos: **3 bañeras en 6 minutos**.', 'Una bañera: 6 ÷ 3 = **2 minutos**.'],
  film: [
    { clear: true, say: 'El grifo grande llena la bañera en tres minutos; el pequeño, en seis. ¿Y los dos juntos? Mucha gente suma: nueve. ¡Pero con dos grifos tiene que ir más rápido!', show: [{ t: 'eq', k: 'e', x: 'Grande: **3 min** · Pequeño: **6 min** · ¿Juntos?' }] },
    { say: 'El truco: imagina seis minutos, con bañeras de sobra. El grande llena dos bañeras. El pequeño, una.', show: [{ t: 'tbl', k: 't', head: true, rows: [['En 6 minutos', 'Bañeras'], ['Grifo grande', '🛁 🛁'], ['Grifo pequeño', '🛁']] }] },
    { say: 'Juntos, tres bañeras en seis minutos. Así que una bañera, en dos minutos.', show: [{ t: 'tbl', k: 't', head: true, rows: [['En 6 minutos', 'Bañeras'], ['Grifo grande', '🛁 🛁'], ['Grifo pequeño', '🛁'], ['Los dos', '!🛁 🛁 🛁']] }, { t: 'eq', k: 'e', x: '3 bañeras en 6 min → 1 bañera en **2 min**' }, { t: 'ans', x: '2 minutos' }] },
    { clear: true, say: 'La idea clave: mira lo que hacen en el mismo tiempo. En seis minutos, los dos grifos llenan tres bañeras.', show: [{ t: 'ans', x: '2 minutos' }, { t: 'idea', x: '**El mismo tiempo**: en 6 min llenan 3 bañeras → una cada **2 min**.' }] },
  ] },

{ id: 'fotos', level: 3, emoji: '📸', title: 'La foto de los cuatro', cat: 'Elegir al primero',
  q: '**Cuatro amigos**, Ana, Bea, Carlos y Dani, se ponen **en fila** para hacerse una foto.\n\n¿Cuántas fotos **distintas** pueden hacerse, cambiando el **orden** de la fila?',
  qSay: 'Cuatro amigos, Ana, Bea, Carlos y Dani, se ponen en fila para hacerse una foto. ¿Cuántas fotos distintas pueden hacerse, cambiando el orden de la fila?',
  ask: '¿Cuántas fotos?', ph: 'Un número', ans: { num: 24, also: [4, 3, 2, 1, 6] },
  traps: [{ v: 16, m: 'Comprueba con solo **3** amigos: haz la lista de todas las filas posibles. ¿Cuántas salen?' }, { v: 12, m: 'Hay más. ¿Quién puede ir **primero**? Para cada uno, ¿cuántas filas salen?' }, { v: 6, m: 'Hay más. Haz la lista de las filas que empiezan por **Ana**. ¿Y las que empiezan por los demás?' }, { v: 4, m: 'Hay muchas más. ¿Quién puede ir **primero**? Para cada uno, ¿cuántas filas salen?' }, { v: 8, m: 'Hay más. ¿Quién puede ir **primero**? Para cada uno, ¿cuántas filas salen?' }, { v: 10, m: 'Comprueba con solo **3** amigos: haz la lista de todas las filas posibles.' }, { v: 256, m: '¿Puede salir la misma persona **dos veces** en la foto?' }, { v: 64, m: '¿Puede salir la misma persona **dos veces** en la foto?' }, { v: 120, m: '¡Esas son las fotos de **5** amigos! Aquí son 4.' }],
  why: '¿Y si fueran **5** amigos?',
  hints: ['Empieza con **3** amigos: haz la lista de todas las filas. ¿Cuántas salen?',
    'Con 4: ¿cuántos pueden ir **primero**? Si Ana va primera, quedan 3 para ordenar detrás.',
    'Elijas a quien elijas como primero, los otros 3 se pueden ordenar de **6** maneras.',
    '4 posibles primeros, y para cada uno, 6 filas.'],
  answer: '24 fotos', idea: '**Elige al primero** y cuenta lo que queda: 4 primeros × 6 filas detrás = 24.',
  steps: ['Con 3 amigos salen **6** filas: ABC, ACB, BAC, BCA, CAB, CBA.', 'Con 4, el primero puede ser cualquiera de los **4**.', 'Detrás, los otros 3 se ordenan de **6** maneras.', '4 × 6 = **24** fotos. (Es 4 × 3 × 2 × 1; con 5 amigos, 5 × 24 = 120.)'],
  film: [
    { clear: true, say: 'Cuatro amigos en fila para una foto. ¿Cuántas fotos distintas? Empecemos con solo tres: Ana, Bea y Carlos.', show: [{ t: 'row', k: 'r', items: ['#d3f9d8|Ana', '#d0ebff|Bea', '#fff3bf|Carlos'] }] },
    { say: 'Si Ana va primera: Ana, Bea, Carlos; o Ana, Carlos, Bea. Dos filas. Y lo mismo si empieza Bea, o Carlos. Tres por dos: seis.', show: [{ t: 'tbl', k: 't', head: true, rows: [['Primero', 'Filas'], ['Ana', 'A B C · A C B'], ['Bea', 'B A C · B C A'], ['Carlos', 'C A B · C B A']] }, { t: 'eq', k: 'e', x: '3 × 2 = **6** filas' }] },
    { clear: true, say: 'Ahora llega Dani. Hay cuatro que pueden ir primeros. Y detrás de cada uno, los otros tres se ordenan de seis maneras.', show: [{ t: 'row', k: 'r', items: ['#d3f9d8|Ana', '#d0ebff|Bea', '#fff3bf|Carlos', '#ffe3e3|Dani'] }, { t: 'tbl', k: 't', head: true, rows: [['Primero', 'Detrás', 'Filas'], ['Ana', 'B, C, D', 6], ['Bea', 'A, C, D', 6], ['Carlos', 'A, B, D', 6], ['Dani', 'A, B, C', 6]] }] },
    { say: 'Cuatro por seis: veinticuatro fotos. Es cuatro, por tres, por dos, por uno.', show: [{ t: 'eq', k: 'e', x: '4 × 6 = 4 × 3 × 2 × 1 = **24**' }, { t: 'ans', x: '24 fotos' }] },
    { clear: true, say: 'La idea clave: elige primero quién va delante, y luego cuenta lo que queda. Con cinco amigos serían cinco por veinticuatro: ¡ciento veinte fotos!', show: [{ t: 'ans', x: '24 fotos' }, { t: 'idea', x: '**Elige al primero** y cuenta lo que queda: 4 × 6 = **24**.' }] },
  ] },

{ id: 'revista', level: 3, emoji: '📰', title: 'La hoja de la revista', cat: 'Hacerlo de verdad',
  q: 'Una revista de **20 páginas** está hecha con hojas de papel **dobladas por la mitad**, metidas **una dentro de otra** y grapadas en el doblez. Cada hoja lleva **4 páginas** de la revista.\n\nUna de las hojas lleva la **página 3**. ¿Cuánto **suman** los números de las **4 páginas** de esa hoja?',
  qSay: 'Una revista de veinte páginas está hecha con hojas de papel dobladas por la mitad, metidas una dentro de otra y grapadas en el doblez. Cada hoja lleva cuatro páginas de la revista. Una de las hojas lleva la página tres. ¿Cuánto suman los números de las cuatro páginas de esa hoja?',
  ask: '¿Cuánto suman?', ph: 'Un número', ans: { num: 42, also: [20, 4, 3, 17, 18, 21, 2, 5] },
  traps: [{ v: 18, m: '¡Dobla unas hojas de papel y numera las páginas! ¿Están de verdad las páginas 3, 4, 5 y 6 en la misma hoja?' }, { v: 10, m: '¡Dobla unas hojas de papel y numera las páginas! ¿Están de verdad las páginas 1, 2, 3 y 4 en la misma hoja?' }, { v: 7, m: 'Has sumado solo **2** páginas. La hoja lleva **4**: ¿cuáles son las otras dos?' }, { v: 21, m: 'Has sumado solo **2** páginas. La hoja lleva **4**: ¿cuáles son las otras dos?' }, { v: 35, m: 'Has sumado solo **2** páginas. La hoja lleva **4**: ¿cuáles son las otras dos?' }, { v: 40, m: 'Casi. Dobla 5 hojas, mételas una dentro de otra y numera las páginas: ¿cuáles van con la 3?' }, { v: 44, m: 'Casi. Dobla 5 hojas, mételas una dentro de otra y numera las páginas: ¿cuáles van con la 3?' }, { v: 38, m: 'Dobla 5 hojas, mételas una dentro de otra y numera las páginas: ¿cuáles van con la 3?' }, { v: 46, m: 'Dobla 5 hojas, mételas una dentro de otra y numera las páginas: ¿cuáles van con la 3?' }],
  why: '¿Qué páginas lleva la hoja **del centro**, la de las grapas?',
  hints: ['**Hazlo de verdad**: dobla 5 hojas de papel, mételas una dentro de otra y numera las páginas del 1 al 20.',
    'La hoja de **fuera** lleva las páginas 1 y 2… y también **las dos últimas**: 19 y 20.',
    'La siguiente hoja, la que lleva la página 3, lleva también la 4… y **dos páginas del final** de la revista.',
    'En cada hoja, una página del principio y una del final suman siempre **21** (1 + 20, 2 + 19…).'],
  answer: '42 (páginas 3, 4, 17 y 18)', idea: '**Hazlo de verdad, y empareja**: en cada hoja, una página del principio va con una del final, y suman 21.',
  steps: ['20 páginas ÷ 4 = **5 hojas**.', 'Hoja de fuera: **1, 2, 19, 20**. La siguiente: **3, 4, 17, 18**.', '3 + 4 + 17 + 18 = **42**.', 'Truco: 3 + 18 = 21 y 4 + 17 = 21 → 2 × 21 = 42. ¡Todas las hojas suman 42!'],
  film: [
    { clear: true, say: 'Una revista de veinte páginas, hecha con hojas dobladas, una dentro de otra. Cada hoja lleva cuatro páginas, así que hay cinco hojas. ¿Qué páginas van con la tres? ¡Coge papel y hazlo!', show: [{ t: 'row', label: '5 hojas:', items: ['📄', '📄', '📄', '📄', '📄'] }, { t: 'eq', x: '20 páginas ÷ 4 = **5 hojas**' }] },
    { clear: true, say: 'La hoja de fuera es la portada y la contraportada. Lleva la página uno y la dos, al principio… y las dos últimas: la diecinueve y la veinte.', show: [{ t: 'tbl', k: 't', head: true, rows: [['Hoja', 'Páginas'], ['1.ª (fuera)', '1 · 2 · 19 · 20']] }] },
    { say: 'La siguiente hoja, justo dentro, lleva la tres y la cuatro, y por el final, la diecisiete y la dieciocho.', show: [{ t: 'tbl', k: 't', head: true, rows: [['Hoja', 'Páginas'], ['1.ª (fuera)', '1 · 2 · 19 · 20'], ['2.ª', '!3 · 4 · 17 · 18']] }] },
    { say: 'Sumamos: tres, más cuatro, más diecisiete, más dieciocho: cuarenta y dos.', show: [{ t: 'eq', k: 'e', x: '3 + 4 + 17 + 18 = **42**' }, { t: 'ans', x: '42' }] },
    { clear: true, say: 'Y fíjate: tres más dieciocho, veintiuno. Cuatro más diecisiete, veintiuno. ¡Todas las hojas suman cuarenta y dos!', show: [{ t: 'tbl', head: true, rows: [['Hoja', 'Páginas', 'Suma'], ['1.ª', '1 · 2 · 19 · 20', 42], ['2.ª', '3 · 4 · 17 · 18', '!42'], ['3.ª', '5 · 6 · 15 · 16', 42], ['4.ª', '7 · 8 · 13 · 14', 42], ['5.ª', '9 · 10 · 11 · 12', 42]] }] },
    { clear: true, say: 'La idea clave: hazlo de verdad, y empareja. En cada hoja, una página del principio va con una del final, y suman veintiuno.', show: [{ t: 'ans', x: '42' }, { t: 'idea', x: '**Empareja**: principio + final = **21** en cada hoja → 2 × 21 = 42.' }] },
  ] },

// --- Nivel 4 ---
{ id: 'agujas', level: 4, emoji: '🕰️', title: 'Las agujas del reloj', cat: 'Contar adelantamientos',
  q: 'A las **12 en punto del mediodía**, las dos agujas de un reloj están **una encima de la otra**.\n\nDespués de ese momento, ¿cuántas veces vuelven a ponerse **una encima de la otra** hasta las **12 de la noche**, contando también la de las 12 de la noche?',
  qSay: 'A las doce en punto del mediodía, las dos agujas de un reloj están una encima de la otra. Después de ese momento, ¿cuántas veces vuelven a ponerse una encima de la otra hasta las doce de la noche, contando también la de las doce de la noche?',
  pic: `<svg viewBox="0 0 300 300">${reloj(12, 0)}</svg>`,
  ask: '¿Cuántas veces?', ph: 'Solo el número de veces', ans: { num: 11, also: [1] },
  traps: [{ v: 12, m: '¿Se juntan entre las 11 y las 12? Mira dónde está la aguja de las horas a las 11:55… ¿y el minutero?' }, { v: 13, m: '¿Se juntan entre las 11 y las 12? Mira dónde está la aguja de las horas a las 11:55… ¿y el minutero?' }, { v: 22, m: 'Eso sería en **24** horas. Aquí, del mediodía a la medianoche, son 12.' }, { v: 24, m: 'Eso sería contando 24 horas. Aquí, del mediodía a la medianoche, son 12. ¿Y se juntan en **todas** las horas?' }, { v: 10, m: 'Revisa hora a hora: hacia la 1:05, hacia las 2:11… ¿Cuántas te salen hasta las 12 de la noche, incluida?' }, { v: 720, m: 'Eso son los **minutos** que hay en 12 horas. ¿Cuántas veces se juntan las agujas?' }],
  why: '¿A qué hora, más o menos, se juntan entre las **5** y las **6**?',
  hints: ['Mira un reloj de verdad (o dibújalo): después de la 1 en punto, ¿hacia qué hora se juntan las agujas?',
    'Se juntan hacia la 1:05, hacia las 2:11, hacia las 3:16… cada vez un poco más tarde. ¿Pasa en **todas** las horas?',
    'Piensa en una **carrera**: en 12 horas, el minutero da **12 vueltas** y la aguja de las horas solo **1**.',
    'Cada vez que el minutero le saca **una vuelta** de ventaja a la aguja de las horas, la alcanza.'],
  answer: '11 veces', idea: '**Es una carrera**: en 12 horas el minutero da 12 vueltas y la aguja de las horas 1. Le saca 11 vueltas → la alcanza **11 veces**.',
  steps: ['En 12 horas, el minutero da **12 vueltas**, y la aguja de las horas, **1**.', 'Cada vez que el minutero le saca **una vuelta** de ventaja, la alcanza: se ponen una encima de la otra.', '12 − 1 = **11** vueltas de ventaja → **11 veces**.', 'Por eso no hay ninguna entre las 11 y las 12: la siguiente ya es a las 12.'],
  film: [
    { clear: true, say: 'A las doce, las agujas están una encima de la otra. ¿Cuántas veces vuelven a juntarse hasta las doce de la noche? Mucha gente dice: doce, una cada hora.', show: [{ t: 'svg', k: 's', vb: '0 0 300 300', h: '56%', x: reloj(12, 0) }] },
    { say: 'A la una en punto no están juntas: el minutero tiene que ir a buscar a la aguja de las horas, que se ha movido un poco. La alcanza hacia la una y cinco.', show: [{ t: 'svg', k: 's', vb: '0 0 300 300', h: '56%', x: reloj(1, 60 / 11) }, { t: 'eq', k: 'e', x: 'hacia la 1:05 → **1.ª** vez' }] },
    { say: 'Hacia las tres y dieciséis, otra vez. Cada vez, un poco más tarde: una y cinco, dos y once, tres y dieciséis…', show: [{ t: 'svg', k: 's', vb: '0 0 300 300', h: '56%', x: reloj(3, 180 / 11) }, { t: 'eq', k: 'e', x: '1:05 · 2:11 · **3:16** · 4:22 · …' }] },
    { say: 'Pero entre las once y las doce, el minutero no llega a alcanzarla antes de las doce. A las once y cincuenta y cinco, la aguja de las horas ya está casi en el doce… y el minutero, todavía en el once.', show: [{ t: 'svg', k: 's', vb: '0 0 300 300', h: '56%', x: reloj(11, 55) }, { t: 'eq', k: 'e', x: '11:55 → ¡todavía no se han juntado!' }] },
    { clear: true, say: 'Míralo como una carrera. En doce horas, el minutero da doce vueltas, y la aguja de las horas, una. El minutero le saca once vueltas de ventaja: la alcanza once veces.', show: [{ t: 'eq', x: 'Minutero: **12** vueltas · Horas: **1** vuelta' }, { t: 'eq', x: '12 − 1 = **11** veces' }, { t: 'ans', x: '11 veces' }] },
    { clear: true, say: 'La idea clave: es una carrera. Cada vuelta de ventaja es un adelantamiento. Doce menos una: once.', show: [{ t: 'ans', x: '11 veces' }, { t: 'idea', x: '**Es una carrera**: 12 vueltas contra 1 → **11** adelantamientos.' }] },
  ] },

{ id: 'jarras', level: 4, emoji: '🫗', title: 'Las dos jarras', cat: 'Apuntar cada movimiento',
  q: 'Tienes una jarra de **5 litros**, otra de **3 litros** (las dos **sin marcas**) y un grifo. Quieres tener **exactamente 4 litros** en la jarra de 5.\n\nCada **movimiento** es una de estas tres cosas:\n• **llenar** una jarra entera en el grifo,\n• **vaciar** una jarra entera en el fregadero,\n• **echar** agua de una jarra en la otra, hasta que la primera se vacía o la otra se llena.\n\n¿Cuántos movimientos necesitas **como mínimo**?',
  qSay: 'Tienes una jarra de cinco litros, otra de tres litros, las dos sin marcas, y un grifo. Quieres tener exactamente cuatro litros en la jarra de cinco. Cada movimiento es una de estas tres cosas: llenar una jarra entera en el grifo, vaciar una jarra entera en el fregadero, o echar agua de una jarra en la otra, hasta que la primera se vacía o la otra se llena. ¿Cuántos movimientos necesitas como mínimo?',
  pic: `<svg viewBox="0 0 340 265">${jarras(0, 0)}</svg>`,
  ask: '¿Cuántos movimientos?', ph: 'Un número', ans: { num: 6, also: [5, 3, 4, 8, 1, 2] },
  traps: [{ v: 4, m: 'Comprueba movimiento a movimiento en una tabla: ¿cuántos litros hay en cada jarra después de cada uno? Recuerda: las jarras **no tienen marcas**.' }, ...[2, 3, 5, 7, 8, 9, 10, 12].map(jaT)],
  why: '¿Cómo sabes que **no** se puede con menos movimientos?',
  hints: ['Haz una **tabla**: en cada fila, cuántos litros hay en la jarra de 5 y en la de 3.',
    'Echar de una jarra a otra sirve para **medir**: si llenas la de 5 y la echas en la de 3, ¿cuánto queda en la de 5?',
    'Con 2 litros en la jarra **pequeña**, solo le cabe 1 litro más. ¿Cómo podrías usar eso?',
    'Empieza así: llenar la de 5, echarla en la de 3, vaciar la de 3, echar los 2 litros en la de 3…'],
  answer: '6 movimientos', idea: '**Apunta cada movimiento** en una tabla: echar agua de una jarra a otra sirve para **medir** lo que sobra.',
  steps: ['Llenar la de 5 → (5, 0). Echar en la de 3 → (**2**, 3).', 'Vaciar la de 3 → (2, 0). Echar los 2 litros en la de 3 → (0, 2).', 'Llenar la de 5 → (5, 2). Echar en la de 3 hasta llenarla: solo cabe **1 litro** → (**4**, 3).', '**6 movimientos**. (Empezando por la de 3 se puede, pero salen 8.)'],
  film: [
    { clear: true, say: 'Una jarra de cinco litros, otra de tres, y un grifo. ¿Cómo conseguimos cuatro litros justos? Hagamos una tabla, movimiento a movimiento.', show: [{ t: 'svg', k: 's', vb: '0 0 340 265', h: '46%', x: jarras(0, 0) }] },
    { say: 'Uno: llenamos la de cinco. Dos: la echamos en la de tres. Caben tres, y en la grande quedan dos.', show: [{ t: 'tbl', k: 't', head: true, rows: [['', '5 L', '3 L'], ['1. Llenar la de 5', 5, 0], ['2. Echar en la de 3', '!2', 3]] }] },
    { say: 'Tres: vaciamos la pequeña. Cuatro: echamos en ella los dos litros de la grande.', show: [{ t: 'tbl', k: 't', head: true, rows: [['', '5 L', '3 L'], ['1. Llenar la de 5', 5, 0], ['2. Echar en la de 3', 2, 3], ['3. Vaciar la de 3', 2, 0], ['4. Echar en la de 3', 0, '!2']] }] },
    { say: 'Cinco: llenamos otra vez la grande. Seis: rellenamos la pequeña con ella. A la pequeña solo le cabe un litro… ¡y en la grande quedan cuatro!', show: [{ t: 'tbl', k: 't', head: true, rows: [['', '5 L', '3 L'], ['1 a 4. Lo de antes', 0, 2], ['5. Llenar la de 5', 5, 2], ['6. Echar en la de 3', '!4', 3]] }] },
    { clear: true, say: 'Si empezamos llenando la pequeña, también se puede, pero hacen falta ocho movimientos. Seis es el mínimo.', show: [{ t: 'svg', vb: '0 0 340 265', h: '40%', x: jarras(4, 3) }, { t: 'eq', x: 'Empezando por la de 3: **8** · Empezando por la de 5: **6**' }] },
    { clear: true, say: 'La idea clave: apunta cada movimiento en una tabla. Echar agua de una jarra a otra sirve para medir lo que sobra.', show: [{ t: 'ans', x: '6 movimientos' }, { t: 'idea', x: '**Apunta cada movimiento**: echar de una jarra a otra **mide** lo que sobra.' }] },
  ] },

{ id: 'ranas', level: 4, emoji: '🐸', title: 'Las ranas saltarinas', cat: 'Probar con pocos',
  q: 'En una fila de **7 piedras** hay **3 ranas verdes** a la izquierda, una piedra **vacía** en el medio y **3 ranas marrones** a la derecha.\nLas verdes solo van hacia la **derecha**, y las marrones solo hacia la **izquierda**. En cada movimiento, **una** rana:\n• **pasa** a la piedra vacía de al lado, o\n• **salta** por encima de **una** rana hasta la piedra vacía.\n\n¿Cuántos movimientos hacen falta, **como mínimo**, para que las verdes y las marrones **cambien de lado**?',
  qSay: 'En una fila de siete piedras hay tres ranas verdes a la izquierda, una piedra vacía en el medio y tres ranas marrones a la derecha. Las verdes solo van hacia la derecha, y las marrones solo hacia la izquierda. En cada movimiento, una rana pasa a la piedra vacía de al lado, o salta por encima de una rana hasta la piedra vacía. ¿Cuántos movimientos hacen falta, como mínimo, para que las verdes y las marrones cambien de lado?',
  pic: `<svg viewBox="0 0 420 100">${piedras('GGG_BBB')}</svg>`,
  ask: '¿Cuántos movimientos?', ph: 'Un número', ans: { num: 15, also: [7, 3, 1, 8, 9, 6, 2] },
  traps: [...[6, 9, 12, 14, 16, 18, 21, 24, 10, 13].map(raT)],
  why: '¿Y con **4** ranas de cada color, en 9 piedras?',
  hints: ['Prueba con **pocas** ranas: 1 verde y 1 marrón, en 3 piedras. ¿Cuántos movimientos?',
    'Con 1 y 1 salen **3** movimientos. Con 2 y 2 (en 5 piedras) salen **8**. Ahora cuenta **saltos** y **pasos** por separado.',
    'Cada verde tiene que cruzarse con **cada** marrón, y para cruzarse una salta por encima de la otra: 3 × 3 = **9 saltos**.',
    'Cada rana avanza **4 piedras**: 6 × 4 = 24 piedras en total. Cada salto avanza 2; cada paso, 1.'],
  answer: '15 movimientos (9 saltos y 6 pasos)', idea: '**Prueba con pocas** y cuenta **saltos** y **pasos** por separado: 9 saltos (cada verde con cada marrón) + 6 pasos = 15.',
  steps: ['Cada verde tiene que cruzarse con cada marrón: 3 × 3 = **9 saltos**.', 'Cada rana avanza **4 piedras**: 6 × 4 = **24** piedras en total.', 'Los 9 saltos avanzan 9 × 2 = 18; faltan 24 − 18 = **6 pasos**.', '9 saltos + 6 pasos = **15** movimientos. (Con 1 y 1 salen 3; con 2 y 2, 8.)'],
  film: [
    { clear: true, say: 'Tres ranas verdes, tres marrones, y una piedra vacía en el medio. ¿Cuántos movimientos para que cambien de lado? Probemos primero con una de cada.', show: [{ t: 'svg', k: 's', vb: '0 0 420 100', h: '22%', x: piedras('GGG_BBB') }] },
    { clear: true, say: 'Con una de cada: la verde pasa. La marrón salta por encima. Y la verde pasa otra vez. Tres movimientos.', show: [{ t: 'tbl', k: 't', head: true, rows: [['Movimiento', 'Piedras'], ['Inicio', '🟢 ⬜ 🟤'], ['1. pasa la verde', '⬜ 🟢 🟤'], ['2. salta la marrón', '🟤 🟢 ⬜'], ['3. pasa la verde', '!🟤 ⬜ 🟢']] }] },
    { clear: true, say: 'Con dos de cada, hacen falta ocho. ¿Y con tres? Contemos de otra forma: saltos y pasos por separado.', show: [{ t: 'tbl', k: 't', head: true, rows: [['Ranas de cada color', 'Movimientos'], [1, 3], [2, 8], [3, '?']] }] },
    { say: 'Cada verde tiene que cruzarse con cada marrón, y para cruzarse, una salta por encima de la otra. Tres por tres: nueve saltos.', show: [{ t: 'eq', k: 'e', x: '3 verdes × 3 marrones = **9 saltos**' }] },
    { say: 'Cada rana avanza cuatro piedras: seis ranas, veinticuatro piedras. Los nueve saltos avanzan dieciocho. Faltan seis: seis pasos.', show: [{ t: 'eq', k: 'f', x: '6 × 4 = 24 · 9 × 2 = 18 · 24 − 18 = **6 pasos**' }] },
    { say: 'Nueve saltos y seis pasos: quince movimientos.', show: [{ t: 'eq', k: 'f', x: '9 saltos + 6 pasos = **15**' }, { t: 'ans', x: '15 movimientos' }] },
    { clear: true, say: 'La idea clave: prueba con pocas y cuenta saltos y pasos por separado. Una de cada: tres. Dos: ocho. Tres: quince.', show: [{ t: 'svg', vb: '0 0 420 100', h: '16%', x: piedras('BBB_GGG') }, { t: 'ans', x: '15 movimientos' }, { t: 'idea', x: '**Prueba con pocas**: 9 saltos + 6 pasos = **15**.' }] },
  ] },


{ id: 'filacole', level: 1, emoji: '🏫', title: 'La fila del cole', cat: 'Dibujar la fila',
  q: 'Los niños de la clase hacen **una fila** para salir al patio. **Ana** es la **5.ª** empezando por **delante**, y la **8.ª** empezando por **detrás**.\n\n¿Cuántos niños hay en la fila?',
  qSay: 'Los niños de la clase hacen una fila para salir al patio. Ana es la quinta empezando por delante, y la octava empezando por detrás. ¿Cuántos niños hay en la fila?',
  ask: '¿Cuántos niños?', ph: 'Un número', ans: { num: 12, also: [5, 8, 4, 7, 1] },
  traps: [{ v: 13, m: '¡Dibuja la fila! Cuenta 5 desde delante y 8 desde detrás. ¿Hay alguien a quien hayas contado **dos veces**?' }, { v: 14, m: 'Dibuja la fila: los niños de delante de Ana, Ana, y los de detrás. Cuéntalos uno a uno.' }, { v: 11, m: 'Casi. ¿Has contado a **Ana**?' }, { v: 3, m: 'Esa es la diferencia entre 8 y 5. Dibuja la fila y cuenta **todos** los niños.' }, { v: 15, m: 'Dibuja la fila: los niños de delante de Ana, Ana, y los de detrás. Cuéntalos uno a uno.' }],
  why: '¿Por qué no son 5 + 8 = 13?',
  hints: ['**Dibuja** la fila: un palito por niño. Empieza por Ana.',
    'Si Ana es la 5.ª por delante, ¿cuántos niños tiene **delante** de ella?',
    'Si es la 8.ª por detrás, ¿cuántos niños tiene **detrás**?',
    'Delante de Ana hay 4 niños y detrás hay 7… ¡y no te olvides de Ana!'],
  answer: '12 niños', idea: '**Dibuja la fila**: si sumas 5 + 8, a Ana la cuentas **dos veces**.',
  steps: ['Ana es la 5.ª por delante → tiene **4** niños delante.', 'Es la 8.ª por detrás → tiene **7** niños detrás.', '4 + 1 (Ana) + 7 = **12**.', 'Otra forma: 5 + 8 = 13, pero Ana está contada dos veces: 13 − 1 = **12**.'],
  film: [
    { clear: true, say: 'Ana es la quinta por delante y la octava por detrás. ¿Cuántos niños hay en la fila? Mucha gente suma cinco más ocho: trece. ¡Vamos a dibujar la fila!', show: [{ t: 'svg', k: 's', vb: '0 0 600 170', h: '40%', x: filacole(0) }] },
    { say: 'Contamos desde delante: uno, dos, tres, cuatro… y cinco: ¡Ana! Delante de ella hay cuatro niños.', show: [{ t: 'svg', k: 's', vb: '0 0 600 170', h: '40%', x: filacole(1) }, { t: 'eq', k: 'e', x: 'Delante de Ana: **4** niños' }] },
    { say: 'Ahora desde detrás: uno, dos, tres… hasta ocho, que vuelve a ser Ana. ¡Ana tiene dos números! Si sumamos cinco más ocho, la contamos dos veces.', show: [{ t: 'svg', k: 's', vb: '0 0 600 170', h: '40%', x: filacole(2) }, { t: 'eq', k: 'e', x: '5 + 8 = 13 → ¡Ana, contada **dos veces**!' }] },
    { say: 'Cuatro delante, Ana, y siete detrás. Cuatro más uno más siete: doce niños.', show: [{ t: 'svg', k: 's', vb: '0 0 600 170', h: '40%', x: filacole(3) }, { t: 'eq', k: 'e', x: '4 + 1 + 7 = **12**' }, { t: 'ans', x: '12 niños' }] },
    { clear: true, say: 'La idea clave: dibuja la fila. Si sumas las dos posiciones, la persona del medio se cuenta dos veces.', show: [{ t: 'ans', x: '12 niños' }, { t: 'idea', x: '**Dibuja la fila**: si sumas 5 + 8, a Ana la cuentas **dos veces**.' }] },
  ] },

{ id: 'redondeo', level: 1, emoji: '🎯', title: 'Redondear a 50', cat: 'Mirar los bordes',
  q: 'Lucas piensa un número **entero**. Si lo **redondeas a las decenas**, sale **50**.\n(Recuerda: si la cifra de las unidades es **5 o más**, se redondea **hacia arriba**.)\n\n¿Cuántos números **distintos** puede haber pensado Lucas?',
  qSay: 'Lucas piensa un número entero. Si lo redondeas a las decenas, sale cincuenta. Recuerda: si la cifra de las unidades es cinco o más, se redondea hacia arriba. ¿Cuántos números distintos puede haber pensado Lucas?',
  ask: '¿Cuántos números?', ph: 'Un número', ans: { num: 10, also: [45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 1] },
  traps: [{ v: 9, m: 'Escríbelos **todos** en una lista, del más pequeño al más grande, y cuéntalos uno a uno. ¿Has contado el **primero** y el **último**?' }, { v: 11, m: 'Comprueba el **55**: redondeado a las decenas, ¿da 50 o da 60?' }, { v: 5, m: 'Hay números **más pequeños** que 50 que también se redondean a 50. ¿Cuáles?' }, { v: 4, m: 'Hay números **más pequeños** que 50 que también se redondean a 50. ¿Cuáles?' }, { v: 6, m: 'Hay más: piensa en los números de **debajo** y de **encima** de 50.' }, { v: 20, m: 'Comprueba alguno: el 42, redondeado a las decenas, ¿da 50?' }],
  why: '¿Y si al redondear a las **centenas** saliera **500**? ¿Cuántos números podrían ser?',
  hints: ['Prueba con algunos: ¿el **52** se redondea a 50? ¿Y el **48**?',
    'Busca el **más pequeño** que se redondea a 50. ¿El 44? ¿El 45?',
    'Ahora el **más grande**: ¿el 54? ¿El 55?',
    'Van del 45 al 54. Escríbelos todos y cuéntalos.'],
  answer: '10 números', idea: '**Mira los bordes**: busca el primero y el último… y cuenta **los dos**.',
  steps: ['El más pequeño es el **45** (el 44 se redondea a 40).', 'El más grande es el **54** (el 55 se redondea a 60).', 'Del 45 al 54: 45, 46, 47, 48, 49, 50, 51, 52, 53, 54 → **10** números.', 'Ojo: 54 − 45 = 9 cuenta los **saltos** entre ellos, no los números.'],
  film: [
    { clear: true, say: 'Lucas piensa un número, y redondeado a las decenas da cincuenta. ¿Qué números pueden ser? Miremos la recta numérica.', show: [{ t: 'svg', k: 's', vb: '0 0 600 150', h: '38%', x: recta(0) }] },
    { say: 'Del cincuenta al cincuenta y cuatro se redondean hacia abajo, a cincuenta. Y del cuarenta y cinco al cuarenta y nueve, hacia arriba: ¡también a cincuenta!', show: [{ t: 'svg', k: 's', vb: '0 0 600 150', h: '38%', x: recta(1) }] },
    { say: 'Ahora los bordes. El cuarenta y cuatro se va al cuarenta. Y el cincuenta y cinco se va al sesenta. Así que van del cuarenta y cinco al cincuenta y cuatro.', show: [{ t: 'svg', k: 's', vb: '0 0 600 150', h: '38%', x: recta(2) }, { t: 'eq', k: 'e', x: 'Del **45** al **54**' }] },
    { say: 'Los contamos uno a uno: diez números. Cuidado: cincuenta y cuatro menos cuarenta y cinco da nueve, pero eso cuenta los saltos, no los números.', show: [{ t: 'svg', k: 's', vb: '0 0 600 150', h: '38%', x: recta(3) }, { t: 'eq', k: 'e', x: '54 − 45 = 9 saltos → 9 + 1 = **10** números' }, { t: 'ans', x: '10 números' }] },
    { clear: true, say: 'La idea clave: mira los bordes. Busca el primero y el último, y no te olvides de contar los dos.', show: [{ t: 'ans', x: '10 números' }, { t: 'idea', x: '**Mira los bordes**: busca el primero y el último… y cuenta **los dos**.' }] },
  ] },

{ id: 'movil', level: 1, emoji: '🎐', title: 'El móvil de figuras', cat: 'Cada pieza cuenta',
  q: 'Mira este móvil: tiene **cuadrados** y **círculos** colgados. Todos los cuadrados pesan lo mismo, y todos los círculos pesan lo mismo. El móvil entero pesa **640 gramos** (los hilos y las barras no pesan nada).\n\n¿Cuántos gramos pesan **un cuadrado y un círculo juntos**?',
  qSay: 'Mira este móvil: tiene cuadrados y círculos colgados. Todos los cuadrados pesan lo mismo, y todos los círculos pesan lo mismo. El móvil entero pesa seiscientos cuarenta gramos, y los hilos y las barras no pesan nada. ¿Cuántos gramos pesan un cuadrado y un círculo juntos?',
  pic: `<svg viewBox="0 0 600 230">${movil(0)}</svg>`,
  ask: '¿Cuántos gramos?', ph: 'Solo el número de gramos', ans: { num: 320, also: [640, 2, 4, 1] },
  traps: [{ v: 640, m: 'Eso pesa el móvil **entero**. Cuenta las figuras: ¿cuántos cuadrados y cuántos círculos hay?' }, { v: 160, m: 'Eso pesaría **una** figura si todas pesaran lo mismo. Pero te preguntan por un cuadrado **y** un círculo juntos.' }, { v: 1280, m: 'Al revés: el móvil entero pesa **más** que un cuadrado y un círculo, no menos.' }, { v: 213, m: 'Fíjate bien en el dibujo: ¿cuántas figuras hay de cada tipo?' }],
  why: '¿Se puede saber cuánto pesa **solo** un cuadrado?',
  hints: ['Cuenta las figuras: ¿cuántos cuadrados hay? ¿Y cuántos círculos?',
    'Junta las figuras en **parejas**: un cuadrado con un círculo. ¿Cuántas parejas salen?',
    'Las parejas son iguales, y entre todas pesan 640 g.',
    'Hay 2 parejas iguales que pesan 640 g entre las dos.'],
  answer: '320 gramos', idea: '**Cada pieza cuenta**: mira cuántas veces aparece cada figura antes de repartir.',
  steps: ['En el móvil hay **2** cuadrados y **2** círculos.', 'Se juntan en **2 parejas** iguales: cuadrado + círculo, y cuadrado + círculo.', '2 parejas pesan 640 g → 1 pareja pesa 640 ÷ 2 = **320 g**.', 'Con estos datos **no** se sabe cuánto pesa cada figura sola (200 + 120, 250 + 70…), ¡solo la pareja!'],
  film: [
    { clear: true, say: 'Un móvil con dos cuadrados y dos círculos pesa seiscientos cuarenta gramos. ¿Cuánto pesan un cuadrado y un círculo juntos? Mucha gente contesta seiscientos cuarenta. ¡Pero mira bien el móvil!', show: [{ t: 'svg', k: 's', vb: '0 0 600 260', h: '50%', x: movil(0) }] },
    { say: 'Cada lado del móvil tiene un cuadrado y un círculo. ¡Son dos parejas iguales!', show: [{ t: 'svg', k: 's', vb: '0 0 600 260', h: '50%', x: movil(1) }, { t: 'eq', k: 'e', x: '640 g = pareja + pareja' }] },
    { say: 'Dos parejas pesan seiscientos cuarenta. Una pareja pesa la mitad: trescientos veinte gramos.', show: [{ t: 'svg', k: 's', vb: '0 0 600 260', h: '50%', x: movil(2) }, { t: 'eq', k: 'e', x: '640 ÷ 2 = **320 g**' }, { t: 'ans', x: '320 gramos' }] },
    { say: '¿Y cuánto pesa solo el cuadrado? ¡No se puede saber! Podría ser doscientos y ciento veinte, o doscientos cincuenta y setenta. Solo sabemos la pareja.', show: [{ t: 'eq', k: 'e', x: '200 + 120 = 320 · 250 + 70 = 320 · … ¡solo sabemos la **pareja**!' }] },
    { clear: true, say: 'La idea clave: cada pieza cuenta. Antes de repartir, mira cuántas veces aparece cada figura.', show: [{ t: 'ans', x: '320 gramos' }, { t: 'idea', x: '**Cada pieza cuenta**: mira cuántas veces aparece cada figura antes de repartir.' }] },
  ] },

{ id: 'hucha', level: 1, emoji: '🐷', title: 'La hucha de Lía', cat: 'Pensar hacia atrás',
  q: 'Lía abre su hucha. Primero gasta **la mitad** de su dinero en un libro. Después gasta **4 €** en un helado. Al final le quedan **6 €**.\n\n¿Cuántos euros tenía en la hucha **al principio**?',
  qSay: 'Lía abre su hucha. Primero gasta la mitad de su dinero en un libro. Después gasta cuatro euros en un helado. Al final le quedan seis euros. ¿Cuántos euros tenía en la hucha al principio?',
  ask: '¿Cuántos euros?', ph: 'Solo el número de euros', ans: { num: 20, also: [6, 4, 10, 2] },
  traps: [{ v: 10, m: 'Eso es lo que tenía **después de comprar el libro**. ¿Y antes del libro?' }, huT(16), huT(8), huT(14), huT(12), huT(24), huT(22), huT(18), huT(26), huT(5)],
  why: '¿Cómo puedes **comprobar** tu respuesta?',
  hints: ['Empieza por el **final**: le quedan 6 €. ¿Cuánto tenía **justo antes** del helado?',
    'Antes del helado tenía 6 + 4 = 10 €.',
    'Esos 10 € son **la mitad** que le quedó después del libro. Si 10 es la mitad, ¿cuánto es todo?',
    'Si la mitad es 10, el total es el doble de 10.'],
  answer: '20 €', idea: '**Piensa hacia atrás**: empieza por el final y haz **lo contrario** de cada paso (restar → sumar, mitad → doble).',
  steps: ['Empezamos por el final: **6 €**.', 'Deshacemos el helado: 6 + 4 = **10 €**.', 'Deshacemos el libro: 10 € era la mitad → 10 × 2 = **20 €**.', 'Comprobación: 20 → la mitad, 10 → menos 4 → **6** ✓.'],
  film: [
    { clear: true, say: 'Lía gasta la mitad de su dinero, luego cuatro euros, y le quedan seis. ¿Cuánto tenía? No sabemos el principio… ¡pero sí sabemos el final!', show: [{ t: 'row', k: 'r', items: ['?', '½ ➜', '…', '− 4 € ➜', '!6 €'] }] },
    { say: 'Vamos hacia atrás. Antes del helado tenía cuatro euros más: seis más cuatro, diez euros.', show: [{ t: 'row', k: 'r', items: ['?', '½ ➜', '!10 €', '− 4 € ➜', '6 €'] }, { t: 'eq', k: 'e', x: '6 + 4 = **10 €**' }] },
    { say: 'Esos diez euros eran la mitad de lo que tenía. Si la mitad es diez, el total es el doble: veinte euros.', show: [{ t: 'row', k: 'r', items: ['!20 €', '½ ➜', '10 €', '− 4 € ➜', '6 €'] }, { t: 'eq', k: 'e', x: '10 × 2 = **20 €**' }, { t: 'ans', x: '20 €' }] },
    { say: 'Comprobamos hacia delante: veinte, la mitad son diez, menos cuatro, seis. ¡Correcto!', show: [{ t: 'eq', k: 'e', x: '20 ➜ 10 ➜ **6** ✓' }] },
    { clear: true, say: 'La idea clave: piensa hacia atrás. Empieza por el final y haz lo contrario de cada paso: si restaba, sumas; si era la mitad, haces el doble.', show: [{ t: 'ans', x: '20 €' }, { t: 'idea', x: '**Piensa hacia atrás**: haz **lo contrario** de cada paso (restar → sumar, mitad → doble).' }] },
  ] },

{ id: 'rapido', level: 2, emoji: '⚡', title: 'Cálculo relámpago', cat: 'Agrupar antes de calcular',
  q: 'Calcula **sin calculadora**, y con el **menor esfuerzo** posible:\n\n**37 × 25 + 63 × 25**',
  qSay: 'Calcula sin calculadora, y con el menor esfuerzo posible: treinta y siete por veinticinco, más sesenta y tres por veinticinco.',
  ask: '¿Cuánto da?', ph: 'El resultado', ans: { num: 2500, also: [37, 25, 63, 100, 925, 1575] },
  traps: [{ v: 925, m: 'Eso es solo **37 × 25**. Te falta la otra parte.' }, { v: 1575, m: 'Eso es solo **63 × 25**. Te falta la otra parte.' }, { v: 100, m: '37 + 63 = 100, ¡bien visto! Pero cada uno iba **multiplicado por 25**.' }, { v: 125, m: 'Cuidado: no se suman los 25. ¿Cuántas veces 25 hay en total?' }, { v: 2400, m: 'Revisa la cuenta. ¿Hay algún número que se repita en las dos multiplicaciones?' }, { v: 2600, m: 'Revisa la cuenta. ¿Hay algún número que se repita en las dos multiplicaciones?' }, { v: 2525, m: 'Revisa la cuenta. ¿Hay algún número que se repita en las dos multiplicaciones?' }],
  why: '¿Cómo podrías **comprobar** el resultado de otra manera?',
  hints: ['Mira bien: ¿qué número aparece en **las dos** multiplicaciones?',
    '37 × 25 son 37 veces 25. Y luego sumas 63 veces 25 más. ¿Cuántas veces 25 hay **en total**?',
    '37 + 63 = 100. Así que es lo mismo que **100 × 25**.',
    '37 × 25 + 63 × 25 = (37 + 63) × 25 = 100 × 25.'],
  answer: '2500', idea: '**Agrupa antes de calcular**: si un número se repite, júntalo. 37 × 25 + 63 × 25 = (37 + 63) × 25 (propiedad **distributiva**).',
  steps: ['El **25** está en las dos multiplicaciones.', '37 veces 25 más 63 veces 25 son **100 veces 25**: es la propiedad distributiva.', '(37 + 63) × 25 = 100 × 25 = **2500**.', 'Haciendo las dos multiplicaciones también sale (925 + 1575 = 2500), pero se tarda mucho más.'],
  film: [
    { clear: true, say: 'Treinta y siete por veinticinco, más sesenta y tres por veinticinco. Se pueden hacer las dos multiplicaciones… pero hay un camino mucho más corto.', show: [{ t: 'eq', k: 'q', x: '37 × 25 + 63 × 25' }] },
    { say: 'Imagínalas como dos rectángulos, los dos de veinticinco de alto. Uno de treinta y siete de ancho, y otro de sesenta y tres.', show: [{ t: 'eq', k: 'q', x: '37 × 25 + 63 × 25' }, { t: 'svg', k: 's', vb: '0 0 600 170', h: '40%', x: areas(0) }] },
    { say: 'Los juntamos: un solo rectángulo de veinticinco de alto y, de ancho, treinta y siete más sesenta y tres: ¡cien!', show: [{ t: 'svg', k: 's', vb: '0 0 600 170', h: '40%', x: areas(1) }, { t: 'eq', k: 'q', x: '(37 + 63) × 25 = **100 × 25**' }] },
    { say: 'Y cien por veinticinco es facilísimo: dos mil quinientos.', show: [{ t: 'eq', k: 'e', x: '100 × 25 = **2500**' }, { t: 'ans', x: '2500' }] },
    { clear: true, say: 'La idea clave: agrupa antes de calcular. Si un número se repite, júntalo. Es la propiedad distributiva.', show: [{ t: 'ans', x: '2500' }, { t: 'idea', x: '**Agrupa antes de calcular**: 37 × 25 + 63 × 25 = (37 + 63) × 25.' }] },
  ] },

{ id: 'parentesis', level: 2, emoji: '🧮', title: 'El paréntesis poderoso', cat: 'Probar todas las opciones',
  q: 'Mira esta operación:\n\n**8 + 2 × 5 − 3**\n\nPuedes poner **un solo paréntesis** (un « ( » y un « ) ») rodeando dos o más números seguidos.\n\n¿Cuál es el **mayor resultado** que puedes conseguir?',
  qSay: 'Mira esta operación: ocho más dos por cinco menos tres. Puedes poner un solo paréntesis, rodeando dos o más números seguidos. ¿Cuál es el mayor resultado que puedes conseguir?',
  ask: '¿El mayor resultado?', ph: 'Un número', ans: { num: 47, also: [8, 2, 5, 3, 10, 50, 15, 12] },
  traps: [{ v: 15, m: 'Ese es el resultado **sin** paréntesis (primero se multiplica). ¿Dónde podrías poner el paréntesis para que **cambie**?' }, { v: 12, m: 'Ese paréntesis hace el resultado **más pequeño**. Prueba en otros sitios.' }, { v: 20, m: 'Si has puesto (8 + 2) × (5 − 3), eso son **dos** paréntesis, y solo puedes poner **uno**. Si has puesto 8 + 2 × (5 − 3), recuerda: la multiplicación va **antes** que la suma.' }, { v: 50, m: '¡Casi! Pero no te olvides del **− 3** del final.' }, { v: 32, m: 'Repasa la cuenta paso a paso: primero lo de dentro del paréntesis, luego la multiplicación.' }, { v: 35, m: 'Repasa la cuenta paso a paso: primero lo de dentro del paréntesis, luego la multiplicación.' }],
  why: '¿Dónde pondrías el paréntesis para conseguir el resultado **más pequeño**?',
  hints: ['Primero calcula **sin** paréntesis. Recuerda: la multiplicación va **antes** que la suma y la resta.',
    'Escribe **todos** los sitios donde puede ir el paréntesis. No son muchos.',
    'Para que salga grande, conviene que el **× 5** multiplique a algo **grande**.',
    'Prueba con (8 + 2) × 5 − 3.'],
  answer: '47', idea: '**Prueba todas las opciones** con orden: así sabes **seguro** cuál es la mayor.',
  steps: ['Sin paréntesis: 8 + 2 × 5 − 3 = 8 + 10 − 3 = **15**.', 'Probamos todos los sitios: (8 + 2) × 5 − 3 = **47** · 8 + 2 × (5 − 3) = **12** · los demás dan **15**.', 'El mayor es **47**: el paréntesis hace que el × 5 multiplique al 10.', 'Truco: para un resultado grande, haz que la multiplicación actúe sobre el número más grande posible.'],
  film: [
    { clear: true, say: 'Ocho más dos por cinco menos tres. Sin paréntesis, primero se multiplica: dos por cinco, diez. Ocho más diez menos tres: quince.', show: [{ t: 'eq', k: 'q', x: '8 + 2 × 5 − 3 = 8 + 10 − 3 = **15**' }] },
    { say: 'Ahora probamos el paréntesis en todos los sitios posibles, con orden, empezando por la izquierda.', show: [{ t: 'tbl', k: 't', head: true, rows: [['Paréntesis', 'Resultado'], ['(8 + 2) × 5 − 3', '?'], ['(8 + 2 × 5) − 3', '?'], ['(8 + 2 × 5 − 3)', '?'], ['8 + (2 × 5) − 3', '?'], ['8 + (2 × 5 − 3)', '?'], ['8 + 2 × (5 − 3)', '?']] }] },
    { say: 'Ocho más dos, diez, por cinco, cincuenta, menos tres: cuarenta y siete. Y con el paréntesis en cinco menos tres: cinco menos tres, dos; dos por dos, cuatro; y ocho más cuatro, doce. Y los demás no cambian nada: quince.', show: [{ t: 'tbl', k: 't', head: true, rows: [['Paréntesis', 'Resultado'], ['(8 + 2) × 5 − 3', '!47'], ['(8 + 2 × 5) − 3', 15], ['(8 + 2 × 5 − 3)', 15], ['8 + (2 × 5) − 3', 15], ['8 + (2 × 5 − 3)', 15], ['8 + 2 × (5 − 3)', 12]] }] },
    { say: 'El mayor es cuarenta y siete: el paréntesis consigue que el por cinco multiplique a diez, en lugar de a dos.', show: [{ t: 'eq', k: 'q', x: '(8 + 2) × 5 − 3 = 10 × 5 − 3 = **47**' }] },
    { clear: true, say: 'La idea clave: prueba todas las opciones con orden. Así sabes seguro cuál es la mayor, y no te dejas ninguna.', show: [{ t: 'ans', x: '47' }, { t: 'idea', x: '**Prueba todas las opciones** con orden: así sabes **seguro** cuál es la mayor.' }] },
  ] },

{ id: 'mensajes', level: 2, emoji: '🤫', title: 'El secreto que vuela', cat: 'Multiplicar una y otra vez',
  q: 'El **lunes**, Nora cuenta un secreto a **3 amigos**. El **martes**, **cada uno** de esos amigos se lo cuenta a **3 amigos nuevos**. El **miércoles**, cada uno de los que se enteraron el martes se lo cuenta a **3 amigos nuevos**, y así cada día.\n\n¿Cuántas personas **nuevas** se enteran del secreto **el jueves**?',
  qSay: 'El lunes, Nora cuenta un secreto a tres amigos. El martes, cada uno de esos amigos se lo cuenta a tres amigos nuevos. El miércoles, cada uno de los que se enteraron el martes se lo cuenta a tres amigos nuevos, y así cada día. ¿Cuántas personas nuevas se enteran del secreto el jueves?',
  ask: '¿Cuántas personas?', ph: 'Un número', ans: { num: 81, also: [3, 4, 9, 27] },
  traps: [{ v: 120, m: 'Eso son **todas** las personas que se enteran de lunes a jueves. ¿Cuántas se enteran **solo el jueves**?' }, { v: 121, m: 'Eso son todas, contando a Nora. ¿Cuántas se enteran **solo el jueves**?' }, { v: 12, m: 'Cuidado: no se enteran 3 más cada día. **Cada** persona nueva se lo cuenta a 3. Dibuja el lunes y el martes.' }, { v: 27, m: 'Ese es el **miércoles**. Te falta un día.' }, { v: 9, m: 'Ese es el **martes**. Sigue hasta el jueves.' }, { v: 243, m: 'Te has pasado un día. Haz una tabla: lunes, martes, miércoles, jueves.' }, { v: 36, m: 'Cuidado: cada día se **multiplica** por 3. Haz una tabla: lunes, martes, miércoles, jueves.' }, { v: 64, m: 'Cada persona se lo cuenta a **3**, no a 4. Haz una tabla: lunes, martes, miércoles, jueves.' }],
  why: '¿Cómo se escribe ese número como una **potencia**?',
  hints: ['Haz una tabla con los días: lunes, martes, miércoles, jueves.',
    'El lunes se enteran 3. El martes, **cada uno** de esos 3 se lo cuenta a 3 personas. ¿Cuántas son?',
    'Cada día se entera el **triple** de gente que el día anterior: 3, 9, …',
    '3 × 3 × 3 × 3.'],
  answer: '81 personas', idea: '**Multiplica una y otra vez**: cada día es el triple, 3 × 3 × 3 × 3 = 3⁴ = 81.',
  steps: ['Lunes: **3** personas.', 'Martes: 3 × 3 = **9**. Miércoles: 9 × 3 = **27**.', 'Jueves: 27 × 3 = **81**.', 'Es una **potencia**: 3 × 3 × 3 × 3 = 3⁴ = 81.'],
  film: [
    { clear: true, say: 'Nora cuenta un secreto a tres amigos el lunes. Y cada día, cada persona nueva se lo cuenta a tres más. Vamos a dibujarlo.', show: [{ t: 'svg', k: 's', vb: '0 0 600 245', h: '50%', x: arbol(1) }, { t: 'tbl', k: 't', head: true, rows: [['Lunes', 'Martes', 'Miércoles', 'Jueves'], ['!3', '', '', '']] }] },
    { say: 'El martes, cada uno de esos tres se lo cuenta a tres: tres por tres, nueve.', show: [{ t: 'svg', k: 's', vb: '0 0 600 245', h: '50%', x: arbol(2) }, { t: 'tbl', k: 't', head: true, rows: [['Lunes', 'Martes', 'Miércoles', 'Jueves'], [3, '!9', '', '']] }] },
    { say: 'El miércoles, cada uno de los nueve se lo cuenta a tres: veintisiete. ¡Ya casi no caben!', show: [{ t: 'svg', k: 's', vb: '0 0 600 245', h: '50%', x: arbol(3) }, { t: 'tbl', k: 't', head: true, rows: [['Lunes', 'Martes', 'Miércoles', 'Jueves'], [3, 9, '!27', '']] }] },
    { say: 'Y el jueves, veintisiete por tres: ochenta y una personas. Es tres por tres por tres por tres: ¡tres elevado a cuatro!', show: [{ t: 'tbl', k: 't', head: true, rows: [['Lunes', 'Martes', 'Miércoles', 'Jueves'], [3, 9, 27, '!81']] }, { t: 'eq', k: 'e', x: '3 × 3 × 3 × 3 = 3⁴ = **81**' }] },
    { clear: true, say: 'La idea clave: cuando cada día se multiplica por tres, el número crece muy deprisa. Eso es una potencia.', show: [{ t: 'ans', x: '81 personas' }, { t: 'idea', x: '**Multiplica una y otra vez**: 3 × 3 × 3 × 3 = 3⁴ = 81.' }] },
  ] },

{ id: 'galletas', level: 2, emoji: '🍪', title: 'Las galletas de la abuela', cat: 'Comparar los dos repartos',
  q: 'La abuela reparte galletas entre sus nietos. Si da **3 galletas** a cada nieto, le **sobran 2**. Pero si quiere dar **4 galletas** a cada nieto, le **falta 1**.\n\n¿Cuántas **galletas** tiene la abuela?',
  qSay: 'La abuela reparte galletas entre sus nietos. Si da tres galletas a cada nieto, le sobran dos. Pero si quiere dar cuatro galletas a cada nieto, le falta una. ¿Cuántas galletas tiene la abuela?',
  ask: '¿Cuántas galletas?', ph: 'Un número', ans: { num: 11, also: [3, 4, 2, 1, 9] },
  traps: [{ v: 3, m: '¿3 **galletas**? Comprueba: ¿podría dar 3 a cada nieto y que aún le sobraran 2? ¿Qué has encontrado con ese 3?' }, gaT(8), gaT(10), gaT(12), gaT(13), gaT(14), gaT(9), gaT(5), gaT(7), gaT(15), gaT(17)],
  why: '¿Cuántos **nietos** tiene la abuela? ¿Cómo lo sabes?',
  hints: ['Prueba con pocos nietos: si tuviera **2** nietos, ¿cuántas galletas tendría? ¿Funciona el segundo reparto?',
    'Del primer reparto al segundo, cada nieto recibe **1 galleta más**.',
    'Para darle esa galleta de más a cada nieto, usa las 2 que sobraban… y aún le falta 1. ¿Cuántas galletas de más hacen falta?',
    'Hacen falta 3 galletas más, una por nieto: hay 3 nietos.'],
  answer: '11 galletas', idea: '**Compara los dos repartos**: la diferencia (2 que sobran + 1 que falta) te dice cuántos nietos hay.',
  steps: ['Pasar de 3 a 4 galletas por nieto = **1 galleta más** para cada uno.', 'Para eso usa las **2** que sobran y le falta **1**: hacen falta 2 + 1 = **3** galletas → hay **3 nietos**.', 'Galletas: 3 nietos × 3 + 2 = **11** (11 : 3 = 3 y sobran 2).', 'Comprobación: 3 × 4 = 12, y 12 − 11 = **1** que falta ✓.'],
  film: [
    { clear: true, say: 'Con tres galletas a cada nieto sobran dos; con cuatro, falta una. Vamos a comparar los dos repartos.', show: [{ t: 'svg', k: 's', vb: '0 0 600 175', h: '40%', x: platos(3, 2, false) }, { t: 'eq', k: 'e', x: '3 a cada uno → **sobran 2**' }] },
    { say: 'Para dar cuatro, cada nieto necesita una galleta más. Usamos las dos que sobraban… y aún falta una para el último.', show: [{ t: 'svg', k: 's', vb: '0 0 600 175', h: '40%', x: platos(4, 0, true) }, { t: 'eq', k: 'e', x: '4 a cada uno → **falta 1**' }] },
    { say: 'Así que dar una galleta más a cada nieto necesita tres galletas: las dos que sobraban y la que falta. Una por nieto: ¡hay tres nietos!', show: [{ t: 'eq', k: 'e', x: '2 que sobran + 1 que falta = **3** → **3 nietos**' }] },
    { say: 'Tres nietos con tres galletas, nueve, más las dos que sobran: once galletas. Comprobamos: para dar cuatro a cada uno harían falta doce, y falta una. ¡Correcto!', show: [{ t: 'eq', k: 'e', x: '3 × 3 + 2 = **11** · 3 × 4 = 12 → falta 1 ✓' }, { t: 'ans', x: '11 galletas' }] },
    { clear: true, say: 'La idea clave: compara los dos repartos. Lo que sobra más lo que falta te dice cuántos nietos hay.', show: [{ t: 'ans', x: '11 galletas' }, { t: 'idea', x: '**Compara los dos repartos**: 2 que sobran + 1 que falta = **3 nietos**.' }] },
  ] },

{ id: 'kaprekar', level: 3, emoji: '🌀', title: 'La máquina de 4 cifras', cat: 'Repetir hasta que se pare',
  q: 'En el cuaderno, María hizo su máquina con números de 3 cifras. Ahora hazla con **4 cifras**, empezando por **1268**:\n• Ordena sus cifras de **mayor a menor** (8621) y de **menor a mayor** (1268).\n• **Resta** el grande menos el pequeño.\n• Con el resultado, **repite** lo mismo.\n\nLlega un momento en que el número **ya no cambia**. ¿Qué número es?',
  qSay: 'En el cuaderno, María hizo su máquina con números de tres cifras. Ahora hazla con cuatro cifras, empezando por mil doscientos sesenta y ocho. Ordena sus cifras de mayor a menor, ocho mil seiscientos veintiuno, y de menor a mayor, mil doscientos sesenta y ocho. Resta el grande menos el pequeño. Con el resultado, repite lo mismo. Llega un momento en que el número ya no cambia. ¿Qué número es?',
  ask: '¿Qué número?', ph: 'Un número', ans: { num: 6174, also: [1268, 8621, 7353, 7533, 3357, 4176, 7641, 1467] },
  traps: [{ v: 7353, m: 'Ese es solo el **primer** paso. ¡Mete el 7353 en la máquina!' }, { v: 4176, m: '¡Vas bien! Haz **un paso más** con 4176.' }, { v: 495, m: 'Eso pasa con números de **3** cifras, como en el cuaderno. Aquí la máquina usa **4** cifras: empieza por 1268.' }, { v: 3816, m: 'Ojo: no basta con darle la vuelta al número. **Ordena** sus cifras: de mayor a menor y de menor a mayor.' }, { v: 7533, m: 'Ese es el número ordenado de mayor a menor. ¿Cuánto da la **resta**?' }, { v: 7641, m: 'Ese es el número ordenado de mayor a menor. ¿Cuánto da la **resta**?' }],
  why: '¿Qué pasa si empiezas con **3524**?',
  hints: ['Haz el primer paso: 8621 − 1268.',
    'Con 7353: de mayor a menor es 7533, de menor a mayor 3357. Réstalos.',
    'Apunta cada resultado en una lista y no te saltes ningún paso.',
    'Los resultados van 7353, 4176… Haz un paso más y comprueba que ya no cambia.'],
  answer: '6174', idea: '**Repite la máquina** con calma y apunta cada paso: hay números que siempre acaban en el mismo sitio.',
  steps: ['8621 − 1268 = **7353**.', '7533 − 3357 = **4176**.', '7641 − 1467 = **6174**.', 'Con 6174 otra vez: 7641 − 1467 = 6174. ¡Ya no cambia! (Es la **constante de Kaprekar**, como el 495 con 3 cifras.)'],
  film: [
    { clear: true, say: 'La máquina de María, ahora con cuatro cifras. Empezamos con mil doscientos sesenta y ocho: ocho mil seiscientos veintiuno menos mil doscientos sesenta y ocho, siete mil trescientos cincuenta y tres.', show: [{ t: 'tbl', k: 't', head: true, rows: [['Número', 'Mayor', 'Menor', 'Resta'], ['1268', '8621', '1268', '!7353']] }] },
    { say: 'Repetimos con siete mil trescientos cincuenta y tres: siete mil quinientos treinta y tres menos tres mil trescientos cincuenta y siete, cuatro mil ciento setenta y seis.', show: [{ t: 'tbl', k: 't', head: true, rows: [['Número', 'Mayor', 'Menor', 'Resta'], ['1268', '8621', '1268', '7353'], ['7353', '7533', '3357', '!4176']] }] },
    { say: 'Con cuatro mil ciento setenta y seis: siete mil seiscientos cuarenta y uno menos mil cuatrocientos sesenta y siete, ¡seis mil ciento setenta y cuatro!', show: [{ t: 'tbl', k: 't', head: true, rows: [['Número', 'Mayor', 'Menor', 'Resta'], ['1268', '8621', '1268', '7353'], ['7353', '7533', '3357', '4176'], ['4176', '7641', '1467', '!6174']] }] },
    { say: 'Y si metemos el seis mil ciento setenta y cuatro en la máquina: siete mil seiscientos cuarenta y uno menos mil cuatrocientos sesenta y siete… ¡otra vez seis mil ciento setenta y cuatro! Ya no cambia nunca.', show: [{ t: 'tbl', k: 't', head: true, rows: [['Número', 'Mayor', 'Menor', 'Resta'], ['4176', '7641', '1467', '6174'], ['!6174', '7641', '1467', '!6174']] }, { t: 'ans', x: '6174' }] },
    { clear: true, say: 'La idea clave: repite la máquina con calma y apunta cada paso. Con cualquier número de cuatro cifras que no sean todas iguales, si escribes siempre cuatro cifras, acabas en seis mil ciento setenta y cuatro. Se llama la constante de Kaprekar, como el cuatrocientos noventa y cinco del cuaderno.', show: [{ t: 'ans', x: '6174' }, { t: 'idea', x: '**Repite la máquina** con calma y apunta cada paso: hay números que siempre acaban en el mismo sitio.' }] },
  ] },

{ id: 'estrella', level: 3, emoji: '⭐', title: 'La estrella del producto', cat: 'Probar con orden',
  q: 'En la **estrella** del cuaderno, en medio van **dos números**; **arriba** va su **suma** y **abajo** su **producto**.\n\nArriba pone **25**. Los dos números son **enteros** (sin coma). ¿Cuál es el **mayor número** que puede salir **abajo**?',
  qSay: 'En la estrella del cuaderno, en medio van dos números; arriba va su suma y abajo su producto. Arriba pone veinticinco. Los dos números son enteros, sin coma. ¿Cuál es el mayor número que puede salir abajo?',
  pic: `<svg viewBox="0 0 600 270">${estrella('25', '?', '?', '?')}</svg>`,
  ask: '¿El mayor producto?', ph: 'Un número', ans: { num: 156, also: [12, 13, 25, 1, 24, 5, 20, 10, 15, 150, 11, 14, 154] },
  traps: [{ v: 144, m: 'Ojo: 12 + 12 = 24, no 25.' }, { v: 169, m: 'Ojo: 13 + 13 = 26, no 25.' }, { v: 24, m: '1 × 24 da un producto muy **pequeño**. Busca el más **grande**.' }, { v: 150, m: '10 × 15 = 150, ¡bien! ¿Y si los dos números están **más cerca** el uno del otro?' }, { v: 154, m: '11 × 14 = 154, ¡muy cerca! ¿Se pueden acercar todavía más?' }, { v: 625, m: '25 × 25: así arriba saldría 50. Los dos números tienen que **sumar** 25.' }, { v: 13, m: '12 y 13 son los números de **en medio**, ¡bien! ¿Qué número sale **abajo**?' }, { v: 12, m: '¿Qué dos números van en medio? ¿Y qué número sale **abajo**?' }],
  why: '¿Y si arriba pusiera **26**? ¿Cuál sería el mayor número de abajo?',
  hints: ['Prueba algunos pares que sumen 25: 1 y 24, 5 y 20, 10 y 15… ¿Cuánto da cada producto?',
    'Hazlo con orden y mira si el producto **sube** o **baja**.',
    'El producto crece mientras los dos números se **acercan**.',
    'Los dos números enteros más cercanos que suman 25 son 12 y 13.'],
  answer: '156', idea: '**Prueba con orden** y mira cómo cambia: el producto es mayor cuanto más **parecidos** son los dos números.',
  steps: ['1 × 24 = 24 · 5 × 20 = 100 · 10 × 15 = 150.', 'Cuanto más cerca están los dos números, mayor es el producto.', 'Los más cercanos que suman 25: **12 y 13**.', '12 × 13 = **156**.'],
  film: [
    { clear: true, say: 'En la estrella, arriba va la suma y abajo el producto. Arriba pone veinticinco. ¿Qué dos números ponemos en medio para que abajo salga lo más grande posible?', show: [{ t: 'svg', k: 's', vb: '0 0 600 270', h: '46%', x: estrella('25', '?', '?', '?') }] },
    { say: 'Probamos con orden. Uno y veinticuatro: veinticuatro. Cinco y veinte: cien. Diez y quince: ciento cincuenta. ¡Va subiendo!', show: [{ t: 'svg', k: 's', vb: '0 0 600 270', h: '46%', x: estrella('25', '10', '15', '150') }, { t: 'tbl', k: 't', head: true, rows: [['1 y 24', '5 y 20', '10 y 15'], ['24', '100', '150']] }] },
    { say: 'Cuanto más cerca están los dos números, más grande es el producto. Once y catorce, ciento cincuenta y cuatro. Y los más cercanos de todos son doce y trece.', show: [{ t: 'svg', k: 's', vb: '0 0 600 270', h: '46%', x: estrella('25', '12', '13', '156') }, { t: 'tbl', k: 't', head: true, rows: [['1 y 24', '5 y 20', '10 y 15', '11 y 14', '12 y 13'], ['24', '100', '150', '154', '!156']] }] },
    { clear: true, say: 'Doce por trece: ciento cincuenta y seis. No pueden ser doce y medio y doce y medio, porque tienen que ser números enteros.', show: [{ t: 'svg', k: 's', vb: '0 0 600 270', h: '46%', x: estrella('25', '12', '13', '156') }, { t: 'eq', k: 'e', x: '12 × 13 = **156**' }, { t: 'ans', x: '156' }] },
    { clear: true, say: 'La idea clave: prueba con orden y mira cómo cambia el resultado. El producto es mayor cuanto más parecidos son los dos números.', show: [{ t: 'ans', x: '156' }, { t: 'idea', x: '**Prueba con orden**: el producto es mayor cuanto más **parecidos** son los dos números.' }] },
  ] },

{ id: 'abcabc', level: 3, emoji: '🔁', title: 'El número repetido', cat: 'Deshacer las divisiones',
  q: 'Lola escribe un número de **3 cifras** dos veces seguidas y forma uno de **6 cifras** (por ejemplo, con 254 formaría **254254**).\nDespués lo divide **entre 7**, el resultado **entre 11**, y ese resultado **entre 13**. ¡Todas las divisiones son exactas! Al final le sale **382**.\n\n¿Qué número de 6 cifras escribió Lola?',
  qSay: 'Lola escribe un número de tres cifras dos veces seguidas y forma uno de seis cifras. Por ejemplo, con doscientos cincuenta y cuatro formaría doscientos cincuenta y cuatro mil doscientos cincuenta y cuatro. Después lo divide entre siete, el resultado entre once, y ese resultado entre trece. Todas las divisiones son exactas. Al final le sale trescientos ochenta y dos. ¿Qué número de seis cifras escribió Lola?',
  ask: '¿Qué número?', ph: 'Un número de 6 cifras', ans: { num: 382382, also: [7, 11, 13, 1001, 382, 4966, 54626, 77, 1000] },
  traps: [{ v: 382000, m: 'Comprueba: ¿382 000 : 7 es exacta? ¿Entre qué número ha dividido Lola **en total**?' }, { v: 382, m: 'Ese es el resultado **final**. ¿Qué número había **antes** de dividir?' }, { v: 4966, m: '382 × 13 = 4966, ¡vas bien! Sigue deshaciendo las otras divisiones.' }, { v: 54626, m: '¡Casi! Te falta deshacer **una** división más.' }, { v: 254254, m: 'Ese es el **ejemplo**. Busca el número de Lola: al final le sale 382.' }, { v: 1001, m: '¡Has descubierto el truco: 7 × 11 × 13 = 1001! Ahora, ¿qué número entre 1001 da 382?' }],
  why: '¿Cómo puedes **comprobar** tu respuesta?',
  hints: ['Piensa hacia atrás: si al dividir entre 13 sale 382, ¿qué número había antes?',
    'Deshacer una división es **multiplicar**: 382 × 13, luego × 11, luego × 7.',
    'O todo de golpe: calcula primero 7 × 11 × 13.',
    '7 × 11 × 13 = 1001, y 382 × 1001 = 382 × 1000 + 382.'],
  answer: '382382', idea: '**Deshaz las divisiones** multiplicando… y descubre el truco: 7 × 11 × 13 = 1001, y multiplicar por 1001 **repite** el número.',
  steps: ['Hacia atrás: 382 × 13 = **4966** · 4966 × 11 = **54 626** · 54 626 × 7 = **382 382**.', 'El truco: 7 × 11 × 13 = **1001**, así que Lola ha dividido entre 1001.', '382 × 1001 = 382 000 + 382 = **382 382**.', 'Por eso funciona con cualquier número: abc × 1001 = abcabc.'],
  film: [
    { clear: true, say: 'Lola divide entre siete, luego entre once y luego entre trece, y le sale trescientos ochenta y dos. Vamos hacia atrás: cada división se deshace multiplicando.', show: [{ t: 'tbl', k: 'r', head: true, rows: [['Paso', 'Número'], ['Lola escribe', '?'], [': 7', '?'], [': 11', '?'], [': 13', '!382']] }] },
    { say: 'Trescientos ochenta y dos por trece: cuatro mil novecientos sesenta y seis. Por once: cincuenta y cuatro mil seiscientos veintiséis. Y por siete: trescientos ochenta y dos mil trescientos ochenta y dos.', show: [{ t: 'tbl', k: 'r', head: true, rows: [['Paso', 'Número'], ['Lola escribe', '!382 382'], [': 7', '!54 626'], [': 11', '!4966'], [': 13', '382']] }] },
    { say: '¡Es el trescientos ochenta y dos escrito dos veces! ¿Por qué? Porque dividir entre siete, entre once y entre trece es lo mismo que dividir entre siete por once por trece, que da mil uno.', show: [{ t: 'eq', k: 'e', x: '7 × 11 × 13 = **1001**' }] },
    { say: 'Y multiplicar por mil uno es multiplicar por mil y sumar el número otra vez: trescientos ochenta y dos mil, más trescientos ochenta y dos. ¡El número se repite!', show: [{ t: 'eq', k: 'e', x: '382 × 1001 = 382 000 + 382 = **382 382**' }, { t: 'ans', x: '382 382' }] },
    { clear: true, say: 'La idea clave: deshaz las divisiones multiplicando, y busca el truco. Siete por once por trece es mil uno, y multiplicar por mil uno repite cualquier número de tres cifras.', show: [{ t: 'ans', x: '382 382' }, { t: 'idea', x: '**Deshaz las divisiones** y busca el truco: 7 × 11 × 13 = 1001, y × 1001 **repite** el número.' }] },
  ] },

{ id: 'resto', level: 3, emoji: '➗', title: 'Cociente y resto gemelos', cat: 'Mirar el resto más grande',
  q: 'Divides un número **entre 9** y te fijas en el **cociente** y en el **resto**: ¡son **iguales**! (Por ejemplo, 30 : 9 da cociente **3** y resto **3**.)\n\n¿Cuál es el **mayor** número con el que puede pasar esto?',
  qSay: 'Divides un número entre nueve y te fijas en el cociente y en el resto: ¡son iguales! Por ejemplo, treinta entre nueve da cociente tres y resto tres. ¿Cuál es el mayor número con el que puede pasar esto?',
  ask: '¿El mayor número?', ph: 'Un número', ans: { num: 80, also: [9, 8, 72, 10, 3, 30] },
  traps: [reT(90), reT(89), reT(99), reT(81), reT(72), reT(70), reT(60), reT(88), reT(98), reT(100), reT(79), reT(71), reT(63), reT(8), reT(9), reT(50), reT(40)],
  why: '¿Y si divides **entre 5**? ¿Cuál sería el mayor?',
  hints: ['Prueba otros: 20 : 9, 40 : 9… ¿Cociente y resto iguales?',
    'Mira los que funcionan: 10, 20, 30, 40… ¿Por qué todos son de la tabla del 10?',
    'El **resto** siempre es **menor** que el divisor. ¿Cuál es el resto más grande al dividir entre 9?',
    'El resto más grande es 8. Si el cociente también es 8: 9 × 8 + 8.'],
  answer: '80', idea: '**Mira el resto más grande**: al dividir entre 9, el resto nunca pasa de 8.',
  steps: ['La **prueba de la división**: dividendo = divisor × cociente + resto.', 'Si cociente = resto: número = 9 × c + c = **10 × c** → 10, 20, 30…', 'El resto tiene que ser **menor que 9**, así que c es como mucho **8**.', '9 × 8 + 8 = **80**. Comprobación: 80 : 9 = 8, resto 8 ✓.'],
  film: [
    { clear: true, say: 'Dividimos entre nueve y queremos que el cociente y el resto sean iguales. Recuerda la prueba de la división: el dividendo es el divisor por el cociente, más el resto.', show: [{ t: 'eq', k: 'e', x: 'Dividendo = 9 × cociente + resto' }] },
    { say: 'Si el cociente y el resto son el mismo número, tenemos nueve veces ese número, y una vez más: ¡diez veces! Por eso salen diez, veinte, treinta…', show: [{ t: 'eq', k: 'e', x: '9 × c + c = **10 × c**' }, { t: 'tbl', k: 't', head: true, rows: [['Cociente = resto', '1', '2', '3', '…'], ['Número', '10', '20', '30', '…']] }] },
    { say: 'Pero ojo: el resto siempre es más pequeño que el divisor. Al dividir entre nueve, el resto es como mucho ocho. Un resto de nueve ¡sería otro nueve más en el cociente!', show: [{ t: 'eq', k: 'e', x: '9 × c + c = **10 × c**' }, { t: 'tbl', k: 't', head: true, rows: [['Cociente = resto', '…', '7', '8', '9'], ['Número', '…', '70', '!80', '✗']] }] },
    { say: 'Así que el mayor es ochenta. Comprobamos: ochenta entre nueve da ocho, y sobran ocho. ¡Iguales!', show: [{ t: 'eq', k: 'e', x: '80 : 9 = 8, resto **8** ✓' }, { t: 'ans', x: '80' }] },
    { clear: true, say: 'La idea clave: el resto nunca puede ser tan grande como el divisor. Al dividir entre nueve, el resto más grande es ocho.', show: [{ t: 'ans', x: '80' }, { t: 'idea', x: '**Mira el resto más grande**: al dividir entre 9, el resto nunca pasa de 8.' }] },
  ] },

{ id: 'unos', level: 4, emoji: '🪜', title: 'La escalera de unos', cat: 'Buscar el patrón',
  q: 'En el cuaderno viste que **11² = 121**, **111² = 12 321** y **1111² = 1 234 321**.\n\nAhora piensa en **111 111 111²** (el 1 escrito **nueve** veces). ¿Cuánto suman **todas las cifras** del resultado?',
  qSay: 'En el cuaderno viste que once al cuadrado es ciento veintiuno, ciento once al cuadrado es doce mil trescientos veintiuno, y mil ciento once al cuadrado es un millón doscientos treinta y cuatro mil trescientos veintiuno. Ahora piensa en el número uno escrito nueve veces, al cuadrado. ¿Cuánto suman todas las cifras del resultado?',
  ask: '¿Cuánto suman?', ph: 'Un número', ans: { num: 81, also: [9, 2, 36, 45, 72] },
  traps: [{ v: 45, m: 'Esa es la suma de 1 a 9: ¡solo la **subida**! ¿Y la bajada?' }, { v: 90, m: '¿Has contado el 9 del medio **dos veces**? Solo hay **un** 9.' }, { v: 72, m: '¿Te has olvidado del **9** del medio?' }, { v: 18, m: 'Escribe el resultado entero: sube de 1 a 9 y vuelve a bajar.' }, { v: 12345678987654321, m: '¡Ese es el cuadrado, bien! Ahora **suma** sus cifras.' }, { v: 9, m: 'Eso es cuántos unos hay. Te preguntan por las cifras del **cuadrado**.' }, { v: 100, m: 'Escribe el resultado entero: sube de 1 a 9 y vuelve a bajar. ¿Hay algún 10?' }],
  why: '¿Funcionaría igual el patrón con **diez** unos?',
  hints: ['Mira el patrón: 121, 12 321, 1 234 321. ¿Cómo sería con **cuatro** unos? ¿Y con **cinco**?',
    'Las cifras **suben** desde 1 hasta el número de unos, y luego **bajan**.',
    'Con nueve unos: 12 345 678 987 654 321.',
    'Suma: (1 + 2 + … + 8) dos veces, más el 9 del medio.'],
  answer: '81', idea: '**Busca el patrón** en los casos pequeños y síguelo hasta el grande.',
  steps: ['11² = 121 · 111² = 12 321 · 1111² = 1 234 321: las cifras suben y bajan.', 'Con nueve unos: **12 345 678 987 654 321**.', '1 + 2 + … + 8 = 36, dos veces = 72, más el 9 del medio = **81**.', 'Fíjate: 121 → 4 = 2² · 12 321 → 9 = 3² · nueve unos → 9² = **81**.'],
  film: [
    { clear: true, say: 'Once al cuadrado, ciento veintiuno. Ciento once al cuadrado, doce mil trescientos veintiuno. ¡Las cifras suben y bajan, como una escalera!', show: [{ t: 'tbl', k: 't', head: true, rows: [['Número', 'Al cuadrado'], ['11', '121'], ['111', '12 321'], ['1111', '1 234 321']] }] },
    { say: 'Con cinco unos, la escalera sube hasta el cinco. Y con nueve unos, ¡sube hasta el nueve y vuelve a bajar!', show: [{ t: 'tbl', k: 't', head: true, rows: [['Número', 'Al cuadrado'], ['11', '121'], ['111', '12 321'], ['1111', '1 234 321'], ['11 111', '123 454 321'], ['111 111 111', '!12 345 678 987 654 321']] }] },
    { say: 'Sumamos las cifras. De uno a ocho son treinta y seis, en la subida y otra vez en la bajada: setenta y dos. Más el nueve del medio: ochenta y uno.', show: [{ t: 'eq', k: 'e', x: '12 345 678 **9** 87 654 321' }, { t: 'eq', k: 'f', x: '36 + **9** + 36 = **81**' }] },
    { say: 'Y mira qué bonito: las cifras de ciento veintiuno suman cuatro, que es dos al cuadrado. Las de doce mil trescientos veintiuno suman nueve, tres al cuadrado. Y con nueve unos: nueve al cuadrado, ochenta y uno.', show: [{ t: 'tbl', k: 't', head: true, rows: [['Unos', '2', '3', '4', '9'], ['Suma de cifras', '4 = 2²', '9 = 3²', '16 = 4²', '!81 = 9²']] }, { t: 'ans', x: '81' }] },
    { clear: true, say: 'La idea clave: busca el patrón en los casos pequeños, y síguelo hasta el caso grande.', show: [{ t: 'ans', x: '81' }, { t: 'idea', x: '**Busca el patrón** en los casos pequeños y síguelo hasta el grande.' }] },
  ] },

{ id: 'tresseguidos', level: 4, emoji: '🔗', title: 'Tres números seguidos', cat: 'Estimar primero',
  q: 'Multiplicas **tres números seguidos** (como 4 × 5 × 6) y te sale **2730**.\n\n¿Cuánto **suman** esos tres números?',
  qSay: 'Multiplicas tres números seguidos, como cuatro por cinco por seis, y te sale dos mil setecientos treinta. ¿Cuánto suman esos tres números?',
  ask: '¿Cuánto suman?', ph: 'Un número', ans: { num: 42, also: [13, 14, 15, 2730, 182, 210, 195, 10, 20, 1000, 8000, 4, 5, 6, 120] },
  traps: [{ v: 2730, m: '2730 es el **producto**. Te preguntan cuánto **suman** los tres números.' }, { v: 14, m: 'Ese es el número del **medio**. Te preguntan la **suma** de los tres.' }, { v: 15, m: 'Ese es uno de los números. Te preguntan la **suma** de los tres.' }, { v: 13, m: 'Ese es uno de los números. Te preguntan la **suma** de los tres.' }, tsT(36), tsT(39), tsT(45), tsT(48), tsT(33), tsT(30), tsT(51), tsT(27)],
  why: '¿Cómo sabes que **no** hay otros tres números seguidos que den 2730?',
  hints: ['Estima: 10 × 10 × 10 = 1000 y 20 × 20 × 20 = 8000. ¿Entre cuáles está 2730?',
    'Los tres números son un poco más grandes que 10.',
    '2730 termina en **0**: uno de los tres números tiene que ser de la tabla del **5**.',
    'Prueba 13 × 14 × 15.'],
  answer: '42', idea: '**Estima primero** (10 × 10 × 10 = 1000) para saber dónde buscar, y luego comprueba.',
  steps: ['10 × 10 × 10 = 1000 y 20 × 20 × 20 = 8000: los números están **entre 10 y 20**, más cerca de 10.', '2730 termina en 0: uno de ellos es de la tabla del 5 → probamos con el **15**.', '13 × 14 × 15 = 182 × 15 = **2730** ✓.', '13 + 14 + 15 = **42**.'],
  film: [
    { clear: true, say: 'Tres números seguidos multiplicados dan dos mil setecientos treinta. Primero estimamos: diez por diez por diez es mil, y veinte por veinte por veinte, ocho mil.', show: [{ t: 'tbl', k: 't', head: true, rows: [['10 × 10 × 10', '¿?', '20 × 20 × 20'], ['1000', '!2730', '8000']] }] },
    { say: 'Dos mil setecientos treinta está entre los dos, más cerca de mil: los números son un poco más grandes que diez. Y como termina en cero, uno de ellos tiene que ser de la tabla del cinco. ¡Probamos con el quince!', show: [{ t: 'tbl', k: 't', head: true, rows: [['10 × 10 × 10', '¿?', '20 × 20 × 20'], ['1000', '!2730', '8000']] }, { t: 'eq', k: 'e', x: 'Entre 10 y 20 · termina en 0 → ¿el **15**?' }] },
    { say: 'Trece por catorce, ciento ochenta y dos. Por quince: dos mil setecientos treinta. ¡Justo!', show: [{ t: 'eq', k: 'e', x: '13 × 14 × 15 = 182 × 15 = **2730** ✓' }] },
    { say: 'Y la suma es trece más catorce más quince: cuarenta y dos.', show: [{ t: 'eq', k: 'e', x: '13 × 14 × 15 = 182 × 15 = **2730** ✓' }, { t: 'eq', k: 'f', x: '13 + 14 + 15 = **42**' }, { t: 'ans', x: '42' }] },
    { clear: true, say: 'La idea clave: estima primero, para saber dónde buscar. Y después, comprueba.', show: [{ t: 'ans', x: '42' }, { t: 'idea', x: '**Estima primero** (10 × 10 × 10 = 1000) para saber dónde buscar, y luego comprueba.' }] },
  ] },

{ id: 'sietes', level: 4, emoji: '🎰', title: 'Buscando el siete', cat: 'Contar lo contrario',
  q: 'Los números de **3 cifras** van del **100** al **999**.\n\n¿En **cuántos** de ellos aparece la cifra **7** al menos una vez? (Por ejemplo, 172, 707 y 777 cuentan; 345 no.)',
  qSay: 'Los números de tres cifras van del cien al novecientos noventa y nueve. ¿En cuántos de ellos aparece la cifra siete al menos una vez? Por ejemplo, ciento setenta y dos, setecientos siete y setecientos setenta y siete cuentan; trescientos cuarenta y cinco no.',
  ask: '¿Cuántos números?', ph: 'Un número', ans: { num: 252, also: [900, 648, 8, 9, 100, 999, 72, 81, 3] },
  traps: [{ v: 648, m: 'Esos son los que **no** tienen ningún 7. ¿Y los que **sí**?' }, { v: 300, m: 'Si cuentas 100 con el 7 en cada sitio, números como el 177 o el 777 salen **repetidos**. Prueba al revés: ¿cuántos **no** tienen ningún 7?' }, { v: 280, m: 'Has contado algunos **dos veces** (como el 770 o el 177). Prueba al revés: ¿cuántos **no** tienen ningún 7?' }, { v: 271, m: '¿Has contado números como el 7 o el 70? No tienen **3 cifras**: empieza en el 100.' }, { v: 180, m: '¿Has contado los que tienen el 7 en las **centenas** (del 700 al 799)?' }, { v: 190, m: 'Te faltan algunos. ¿Has mirado las **tres** posiciones? Prueba al revés: ¿cuántos **no** tienen ningún 7?' }, { v: 171, m: 'Repasa las **centenas**: no pueden ser 0, y del 700 al 799 **todos** cuentan.' }, { v: 729, m: '9 × 9 × 9 cuenta también números que empiezan por 0. Las **centenas** no pueden ser 0 (ni 7).' }],
  why: '¿En cuántos aparece el 7 **exactamente una** vez?',
  hints: ['Hay 900 números de 3 cifras. Contar los que tienen un 7 es lioso… ¿y los que **no** tienen ninguno?',
    'Sin 7, la cifra de las **centenas** puede ser 1, 2, 3, 4, 5, 6, 8 o 9. ¿Cuántas opciones?',
    'Para las decenas y las unidades (sin 7) hay 9 opciones cada una (el 0 sí vale). Como con los lápices del cuaderno: multiplica.',
    '8 × 9 × 9 = 648 números no tienen ningún 7. ¿Cuántos quedan de los 900?'],
  answer: '252 números', idea: '**Cuenta lo contrario**: a veces es más fácil contar los que **no** cumplen, y restarlos del total.',
  steps: ['Del 100 al 999 hay **900** números.', 'Sin ningún 7: centenas 8 opciones, decenas 9, unidades 9 → 8 × 9 × 9 = **648**.', 'Con algún 7: 900 − 648 = **252**.', 'Si cuentas por posiciones (7 en las centenas, en las decenas, en las unidades), números como el 177 o el 777 salen **repetidos**.'],
  film: [
    { clear: true, say: 'Del cien al novecientos noventa y nueve hay novecientos números. Contar los que tienen algún siete es lioso: el setecientos setenta y siete tiene tres. ¡Mejor contamos al revés: los que no tienen ninguno!', show: [{ t: 'eq', k: 'e', x: '100 → 999: **900** números' }] },
    { say: 'Sin ningún siete, para las centenas hay ocho opciones: del uno al nueve, sin el siete. Para las decenas, nueve: del cero al nueve, sin el siete. Y para las unidades, otras nueve.', show: [{ t: 'eq', k: 'e', x: '100 → 999: **900** números' }, { t: 'tbl', k: 't', head: true, rows: [['Centenas', 'Decenas', 'Unidades'], ['1 2 3 4 5 6 8 9', '0 1 2 3 4 5 6 8 9', '0 1 2 3 4 5 6 8 9'], ['!8', '!9', '!9']] }] },
    { say: 'Ocho por nueve por nueve: seiscientos cuarenta y ocho números sin ningún siete.', show: [{ t: 'eq', k: 'e', x: '100 → 999: **900** números' }, { t: 'eq', k: 'f', x: 'Sin ningún 7: 8 × 9 × 9 = **648**' }] },
    { say: 'Todos los demás tienen al menos un siete: novecientos menos seiscientos cuarenta y ocho, doscientos cincuenta y dos.', show: [{ t: 'eq', k: 'e', x: '100 → 999: **900** números' }, { t: 'eq', k: 'f', x: 'Sin ningún 7: 8 × 9 × 9 = **648**' }, { t: 'eq', k: 'g', x: 'Con algún 7: 900 − 648 = **252**' }, { t: 'ans', x: '252 números' }] },
    { clear: true, say: 'La idea clave: cuenta lo contrario. A veces es más fácil contar los que no cumplen, y restarlos del total.', show: [{ t: 'ans', x: '252 números' }, { t: 'idea', x: '**Cuenta lo contrario**: cuenta los que **no** cumplen y réstalos del total.' }] },
  ] },

{ id: 'cifras7', level: 4, emoji: '🧩', title: 'Siete cifras que suman 3', cat: 'Contar por casos',
  q: '¿Cuántos números de **7 cifras** (del 1 000 000 al 9 999 999) tienen cifras que **suman 3**?\n\n(Por ejemplo, el **1 020 000** cuenta: 1 + 0 + 2 + 0 + 0 + 0 + 0 = 3.)',
  qSay: '¿Cuántos números de siete cifras, del millón al nueve millones novecientos noventa y nueve mil novecientos noventa y nueve, tienen cifras que suman tres? Por ejemplo, el número un millón veinte mil cuenta: uno más cero más dos más ceros da tres.',
  ask: '¿Cuántos números?', ph: 'Un número', ans: { num: 28, also: [1, 2, 3, 6, 15, 21, 5, 30] },
  traps: [{ v: 21, m: '¡Bien los que empiezan por **1**! ¿Y los que empiezan por **2** o por **3**?' }, { v: 27, m: '¿Has contado el **3 000 000**?' }, { v: 22, m: 'Te faltan **6**. Repasa cada caso: ¿empieza por 3, por 2, por 1 con un 2, por 1 con dos 1?' }, { v: 7, m: 'Cuenta también números como el **1 100 001**: las cifras pueden ser 1 + 1 + 1.' }, { v: 13, m: 'Cuenta también números como el **1 100 001**: las cifras pueden ser 1 + 1 + 1.' }, { v: 84, m: 'Cuidado: la **primera** cifra no puede ser 0, o no sería de 7 cifras.' }, { v: 56, m: 'Cuidado: la **primera** cifra no puede ser 0, o no sería de 7 cifras.' }, { v: 43, m: 'Al poner dos 1 en 6 sitios, ¿has contado cada pareja **dos veces**? El 1 100 000 es el mismo lo cuentes como lo cuentes.' }, { v: 31, m: 'Repasa los casos: empieza por 3, por 2 y por 1. ¿Has contado alguno dos veces?' }],
  why: '¿Y cuántos números de 7 cifras tienen cifras que suman **2**?',
  hints: ['La **primera** cifra no puede ser 0. ¿Qué puede ser? Haz un caso para cada una.',
    'Si empieza por **3**, ¿cuántos hay? ¿Y si empieza por **2**?',
    'Si empieza por **1**, las otras 6 cifras suman 2: o hay **un 2**, o hay **dos 1**.',
    'Dos 1 en 6 sitios: es como elegir parejas, igual que los apretones de manos (6 × 5 : 2).'],
  answer: '28 números', idea: '**Cuenta por casos**: separa según la primera cifra y cuenta cada caso con orden.',
  steps: ['Empieza por 3: solo el **3 000 000** → 1.', 'Empieza por 2: el otro 1 va en uno de 6 sitios → **6**.', 'Empieza por 1: un 2 en 6 sitios → **6**; o dos 1 en 6 sitios → 6 × 5 : 2 = **15**.', '1 + 6 + 6 + 15 = **28**.'],
  film: [
    { clear: true, say: 'Números de siete cifras cuyas cifras suman tres. La primera cifra no puede ser cero, así que separamos por casos según la primera cifra: tres, dos o uno.', show: [{ t: 'tbl', k: 't', head: true, rows: [['Empieza por', 'Ejemplo', '¿Cuántos?'], ['3', '3 000 000', '?'], ['2', '2 000 100', '?'], ['1', '1 020 000 · 1 100 001', '?']] }] },
    { say: 'Si empieza por tres, todas las demás son cero: solo el tres millones. Si empieza por dos, falta un uno, que puede ir en cualquiera de los seis sitios: seis números.', show: [{ t: 'tbl', k: 't', head: true, rows: [['Empieza por', 'Ejemplo', '¿Cuántos?'], ['3', '3 000 000', '!1'], ['2', '2 000 100', '!6'], ['1', '1 020 000 · 1 100 001', '?']] }] },
    { say: 'Si empieza por uno, faltan dos. O ponemos un dos en uno de los seis sitios: seis números. O ponemos dos unos en dos sitios distintos: como los apretones de manos, seis por cinco entre dos, quince.', show: [{ t: 'tbl', k: 't', head: true, rows: [['Empieza por', 'Ejemplo', '¿Cuántos?'], ['3', '3 000 000', '1'], ['2', '2 000 100', '6'], ['1', '1 020 000 · 1 100 001', '!6 + 15']] }, { t: 'eq', k: 'e', x: 'Dos 1 en 6 sitios: 6 × 5 : 2 = **15**' }] },
    { say: 'En total: uno, más seis, más seis, más quince: veintiocho números.', show: [{ t: 'eq', k: 'e', x: '1 + 6 + 6 + 15 = **28**' }, { t: 'ans', x: '28 números' }] },
    { clear: true, say: 'La idea clave: cuenta por casos. Separa según la primera cifra y cuenta cada caso con orden, sin repetir.', show: [{ t: 'ans', x: '28 números' }, { t: 'idea', x: '**Cuenta por casos**: separa según la primera cifra y cuenta cada caso con orden.' }] },
  ] },

{ id: 'cajas', level: 2, emoji: '📦', title: 'Cajas dentro de cajas', cat: 'Contar por pisos',
  q: 'En un almacén hay **3 cajas grandes**. Dentro de **cada** caja grande hay **2 cajas medianas**. Y dentro de **cada** caja mediana hay **4 cajas pequeñas**.\n\n¿Cuántas cajas hay **en total**?',
  qSay: 'En un almacén hay tres cajas grandes. Dentro de cada caja grande hay dos cajas medianas. Y dentro de cada caja mediana hay cuatro cajas pequeñas. ¿Cuántas cajas hay en total?',
  ask: '¿Cuántas cajas?', ph: 'Un número', ans: { num: 33, also: [3, 2, 4, 6, 24, 9] },
  traps: [{ v: 24, m: 'Esas son solo las **pequeñas**. ¡Las medianas y las grandes también son cajas!' },
    { v: 9, m: 'Ojo: hay 2 medianas en **cada** caja grande, y 4 pequeñas en **cada** mediana. Dibuja una caja grande con todo lo que lleva dentro.' },
    { v: 13, m: 'Hay 4 pequeñas en **cada** mediana, no 4 en total. ¿Cuántas medianas hay?' },
    { v: 27, m: 'Has contado las grandes y las pequeñas. ¿Y las **medianas**?' },
    { v: 30, m: 'Has contado las medianas y las pequeñas. ¿Y las 3 **grandes**?' },
    { v: 21, m: 'Las 4 pequeñas van dentro de **cada** mediana, no de cada grande. ¿Cuántas medianas hay?' },
    { v: 15, m: 'Hay 2 medianas en **cada** grande… y 4 pequeñas en **cada** mediana. Cuenta piso a piso.' }],
  why: '¿Y si dentro de cada caja pequeña hubiera **5 cajitas** más?',
  hints: ['Cuenta **por pisos**: primero las grandes, luego las medianas, luego las pequeñas.',
    'Medianas: hay 2 dentro de **cada una** de las 3 grandes.',
    'Pequeñas: hay 4 dentro de **cada una** de las 6 medianas.',
    'Suma los tres pisos: 3 grandes + 6 medianas + 24 pequeñas.'],
  answer: '33 cajas', idea: '**Cuenta por pisos**: cada piso se multiplica… y al final se suman **todos** los pisos.',
  steps: ['Grandes: **3**.', 'Medianas: 3 × 2 = **6**.', 'Pequeñas: 6 × 4 = **24**.', 'Total: 3 + 6 + 24 = **33** cajas.'],
  film: [
    { clear: true, say: 'Tres cajas grandes, dos medianas dentro de cada una, y cuatro pequeñas dentro de cada mediana. ¿Cuántas cajas hay? Vamos piso a piso.', show: [{ t: 'row', k: 'r', items: ['📦', '📦', '📦'] }, { t: 'eq', k: 'e', x: 'Grandes: **3**' }] },
    { say: 'Cada caja grande lleva dos medianas. Tres grandes por dos: seis medianas.', show: [{ t: 'row', k: 'r', sm: true, items: ['🗃️🗃️', '🗃️🗃️', '🗃️🗃️'] }, { t: 'eq', k: 'e', x: 'Medianas: 3 × 2 = **6**' }] },
    { say: 'Cada mediana lleva cuatro pequeñas. Seis medianas por cuatro: veinticuatro pequeñas.', show: [{ t: 'grid', k: 'g', n: 24, cols: 8, stagger: 40, labels: Array(24).fill('▪️') }, { t: 'eq', k: 'e', x: 'Pequeñas: 6 × 4 = **24**' }] },
    { say: 'Mucha gente contesta veinticuatro, pero las grandes y las medianas también son cajas. Tres, más seis, más veinticuatro: treinta y tres.', show: [{ t: 'tbl', k: 't', head: true, rows: [['Grandes', 'Medianas', 'Pequeñas', 'Total'], [3, 6, 24, '!33']] }, { t: 'ans', x: '33 cajas' }] },
    { clear: true, say: 'La idea clave: cuenta por pisos. Cada piso se multiplica, y al final se suman todos.', show: [{ t: 'ans', x: '33 cajas' }, { t: 'idea', x: '**Cuenta por pisos**: cada piso se multiplica… y al final se suman **todos** los pisos.' }] },
  ] },

{ id: 'pares', level: 2, emoji: '🔢', title: 'Cifras pares', cat: 'Elegir cifra a cifra',
  q: '¿Cuántos números de **dos cifras** tienen **las dos cifras pares**?\n\nPor ejemplo, el **48** y el **60** valen; el **45** no. (Las cifras pares son 0, 2, 4, 6 y 8.)',
  qSay: '¿Cuántos números de dos cifras tienen las dos cifras pares? Por ejemplo, el cuarenta y ocho y el sesenta valen; el cuarenta y cinco no. Las cifras pares son cero, dos, cuatro, seis y ocho.',
  ask: '¿Cuántos números?', ph: 'Un número', ans: { num: 20, also: [4, 5, 48, 60, 45] },
  traps: [{ v: 25, m: 'Mira la cifra de las **decenas**: ¿puede ser 0? ¿El «06» es un número de dos cifras?' },
    { v: 16, m: '¿Has contado los que terminan en **0**, como el 60?' },
    { v: 45, m: 'Esos son todos los pares de dos cifras… pero aquí tienen que ser pares **las dos cifras**. ¿El 32 vale?' },
    { v: 10, m: 'Hay más. Escribe los que empiezan por 2, luego los que empiezan por 4…' },
    { v: 9, m: 'Hay más. Escribe los que empiezan por 2: 20, 22… ¿cuántos son?' },
    { v: 24, m: 'Mira la cifra de las **decenas**: ¿el 02, el 04, el 06 o el 08 son números de dos cifras?' }],
  why: '¿Y cuántos números de dos cifras tienen sus dos cifras **impares**?',
  hints: ['Escribe los que empiezan por **2**: 20, 22, … ¿Cuántos son?',
    'La cifra de las **decenas** puede ser 2, 4, 6 u 8 (con 0 sería un número de una sola cifra).',
    'La cifra de las **unidades** puede ser 0, 2, 4, 6 u 8: cinco posibilidades.',
    'Hay 4 filas (20…, 40…, 60…, 80…) y en cada fila 5 números.'],
  answer: '20 números', idea: '**Elige cifra a cifra**: cuántas opciones tiene cada cifra… y **multiplica**.',
  steps: ['Decenas: 2, 4, 6 u 8 → **4** opciones (el 0 no puede ir delante).', 'Unidades: 0, 2, 4, 6 u 8 → **5** opciones.', 'Cada decena va con cada unidad: 4 × 5 = **20**.', 'Son: 20, 22, 24, 26, 28, 40, …, 88.'],
  film: [
    { clear: true, say: '¿Cuántos números de dos cifras tienen las dos cifras pares? Empecemos por los que empiezan por dos.', show: [{ t: 'row', k: 'r', items: ['20', '22', '24', '26', '28'] }, { t: 'eq', k: 'e', x: 'Empiezan por 2: **5** números' }] },
    { say: 'Lo mismo con el cuatro, el seis y el ocho. ¿Y con el cero? No: cero seis no es un número de dos cifras, es el seis.', show: [{ t: 'tbl', k: 't', rows: [['20', '22', '24', '26', '28'], ['40', '42', '44', '46', '48'], ['60', '62', '64', '66', '68'], ['80', '82', '84', '86', '88']] }, { t: 'eq', k: 'e', x: 'El 0 no puede ir delante: «06» = 6, ¡una sola cifra!' }] },
    { say: 'Cuatro filas, una por cada decena posible, y cinco números en cada fila. Cuatro por cinco: veinte.', show: [{ t: 'eq', k: 'e', x: '4 decenas × 5 unidades = **20**' }, { t: 'ans', x: '20 números' }] },
    { clear: true, say: 'La idea clave: elige cifra a cifra. Cuenta las opciones de cada cifra, y multiplica.', show: [{ t: 'ans', x: '20 números' }, { t: 'idea', x: '**Elige cifra a cifra**: cuántas opciones tiene cada cifra… y **multiplica**.' }] },
  ] },

{ id: 'tarjetas', level: 2, emoji: '🃏', title: 'Las cuatro tarjetas', cat: 'Grande menos pequeño',
  q: 'Tienes cuatro tarjetas con las cifras **2**, **5**, **7** y **9**. Con ellas formas **dos números de dos cifras** (cada tarjeta se usa una sola vez) y **restas** el pequeño al grande.\n\n¿Cuál es la **diferencia más grande** que puedes conseguir?',
  qSay: 'Tienes cuatro tarjetas con las cifras dos, cinco, siete y nueve. Con ellas formas dos números de dos cifras, usando cada tarjeta una sola vez, y restas el pequeño al grande. ¿Cuál es la diferencia más grande que puedes conseguir?',
  ask: '¿Qué diferencia?', ph: 'Un número', ans: { num: 72, also: [2, 5, 7, 9, 97, 25] },
  traps: [{ v: 70, m: '97 − 27 no vale: el 7 se usaría **dos veces**. Cada tarjeta, una sola vez.' },
    { v: 68, m: '¿Qué números has restado? El grande debe ser lo **más grande** posible y el pequeño, lo **más pequeño** posible.' },
    { v: 74, m: '¿Con qué dos números sale 74? Comprueba que usas cada tarjeta **una sola vez**.' },
    { v: 45, m: '¿Qué números has restado? Prueba a hacer el grande lo más **grande** posible.' },
    { v: 38, m: '¿Qué números has restado? Prueba a hacer el grande lo más **grande** posible.' },
    { v: 122, m: 'Esa es la **suma** de 97 y 25. Te piden la **resta**.' },
    { v: 7425, m: 'Tienen que ser **dos** números de **dos** cifras, y luego restarlos.' }],
  why: '¿Y cuál es la diferencia **más pequeña** posible?',
  hints: ['Prueba unas cuantas: 97 − 52, 95 − 27, 79 − 25… ¿cuál da más?',
    'Para que la resta sea grande, el primer número tiene que ser **muy grande** y el segundo **muy pequeño**.',
    '¿Cuál es el número **más grande** que puedes formar? ¿Y el más pequeño con las tarjetas que te quedan?',
    'El grande: 97. Con el 2 y el 5, el más pequeño es…'],
  answer: '72', idea: '**Grande menos pequeño**: para restar mucho, haz el primero lo más grande posible y el segundo lo más pequeño.',
  steps: ['Para que la diferencia sea grande: el primer número, **muy grande**; el segundo, **muy pequeño**.', 'El más grande posible: **97** (las dos cifras mayores, la mayor delante).', 'Con el 2 y el 5, el más pequeño: **25**.', '97 − 25 = **72**. (Por ejemplo, 95 − 27 = 68 y 79 − 25 = 54 dan menos.)'],
  film: [
    { clear: true, say: 'Con las tarjetas dos, cinco, siete y nueve formamos dos números y los restamos. ¿Qué diferencia es la más grande? Probemos algunas.', show: [{ t: 'row', k: 'r', items: ['2', '5', '7', '9'] }, { t: 'tbl', k: 't', head: true, rows: [['Resta', 'Diferencia'], ['79 − 25', 54], ['95 − 27', 68], ['97 − 25', '!72']] }] },
    { say: 'Para restar mucho, el primer número tiene que ser lo más grande posible: noventa y siete, con el nueve delante. Y el segundo, lo más pequeño posible con lo que queda: veinticinco.', show: [{ t: 'eq', k: 'e', x: 'grande: **97** · pequeño: **25**' }] },
    { say: 'Noventa y siete menos veinticinco: setenta y dos.', show: [{ t: 'eq', k: 'e', x: '97 − 25 = **72**' }, { t: 'ans', x: '72' }] },
    { clear: true, say: 'La idea clave: grande menos pequeño. Para restar mucho, el primero lo más grande posible y el segundo lo más pequeño.', show: [{ t: 'ans', x: '72' }, { t: 'idea', x: '**Grande menos pequeño**: para restar mucho, haz el primero lo más grande posible y el segundo lo más pequeño.' }] },
  ] },

{ id: 'triangulos', level: 2, emoji: '🔺', title: '¿Cuántos triángulos?', cat: 'Contar por tamaños',
  q: 'Desde la punta de arriba de este triángulo salen **3 líneas** hasta la base.\n\n¿Cuántos **triángulos** hay en total en el dibujo? (Cuenta también los grandes, formados por varios trozos.)',
  qSay: 'Desde la punta de arriba de este triángulo salen tres líneas hasta la base. ¿Cuántos triángulos hay en total en el dibujo? Cuenta también los grandes, formados por varios trozos.',
  pic: `<svg viewBox="0 0 600 260">${triang(0)}</svg>`,
  ask: '¿Cuántos triángulos?', ph: 'Un número', ans: { num: 10, also: [3, 4, 2, 1] },
  traps: [{ v: 4, m: 'Esos son los pequeños. ¿Y los que se forman juntando **2 trozos** seguidos?' },
    { v: 5, m: 'Hay más: los de 2 trozos, los de 3 trozos…' }, { v: 7, m: 'Vas bien. ¿Has contado los de **3 trozos** y el grande?' },
    { v: 8, m: '¿Has contado los de 3 trozos? ¿Y el triángulo **grande** entero?' }, { v: 9, m: '¡Casi! ¿Has contado el triángulo **grande** entero?' },
    { v: 6, m: 'Cuenta por tamaños: de 1 trozo, de 2, de 3 y de 4.' }, { v: 15, m: 'Cuenta los trozos de la base: ¿son 4 o 5?' }, { v: 11, m: 'Cuenta por tamaños, con cuidado de no repetir ninguno.' }, { v: 12, m: 'Cuenta por tamaños, con cuidado de no repetir ninguno.' }],
  why: '¿Y si salieran **4 líneas** desde la punta en vez de 3?',
  hints: ['Todos los triángulos tienen la **punta de arriba**. Lo único que cambia es su base.',
    'La base está partida en 4 trozos. ¿Cuántos triángulos de **1 trozo** hay?',
    'De 1 trozo: 4. De 2 trozos seguidos: 3. Sigue con los de 3 y de 4.',
    '4 + 3 + 2 + 1.'],
  answer: '10 triángulos', idea: '**Cuenta por tamaños**: primero los de 1 trozo, luego los de 2… así no te dejas ninguno ni repites.',
  steps: ['Todos comparten la punta de arriba; cada triángulo es un trozo de la base.', 'De 1 trozo: **4** · de 2 trozos: **3** · de 3 trozos: **2** · de 4 trozos: **1**.', '4 + 3 + 2 + 1 = **10**.', 'Con 4 líneas la base tendría 5 trozos: 5 + 4 + 3 + 2 + 1 = 15.'],
  film: [
    { clear: true, say: '¿Cuántos triángulos hay en este dibujo? A simple vista se ven cuatro. ¡Pero hay muchos más escondidos! Vamos a contar por tamaños.', show: [{ t: 'svg', k: 's', vb: '0 0 600 260', h: '45%', x: triang(0) }] },
    { say: 'Todos los triángulos tienen la punta de arriba; lo que cambia es la base. De un solo trozo hay cuatro.', show: [{ t: 'svg', k: 's', vb: '0 0 600 260', h: '45%', x: triang(1) }, { t: 'eq', k: 'e', x: '1 trozo: **4**' }] },
    { say: 'Juntando dos trozos seguidos salen tres triángulos. Con tres trozos, dos.', show: [{ t: 'svg', k: 's', vb: '0 0 600 260', h: '45%', x: triang(2) }, { t: 'eq', k: 'e', x: '2 trozos: **3** · 3 trozos: **2**' }] },
    { say: 'Y con los cuatro trozos, el triángulo grande: uno. Cuatro más tres más dos más uno: diez triángulos.', show: [{ t: 'svg', k: 's', vb: '0 0 600 260', h: '45%', x: triang(4) }, { t: 'eq', k: 'e', x: '4 + 3 + 2 + 1 = **10**' }, { t: 'ans', x: '10 triángulos' }] },
    { clear: true, say: 'La idea clave: cuenta por tamaños. Primero los pequeños, luego los de dos trozos, y así no te dejas ninguno.', show: [{ t: 'ans', x: '10 triángulos' }, { t: 'idea', x: '**Cuenta por tamaños**: primero los de 1 trozo, luego los de 2… así no te dejas ninguno ni repites.' }] },
  ] },

{ id: 'divisores', level: 3, emoji: '🧮', title: 'Seis divisores', cat: 'Divisores en parejas',
  q: 'El **6** tiene **4 divisores**: 1, 2, 3 y 6.\n\n¿Cuál es el número **más pequeño** que tiene **exactamente 6 divisores**?',
  qSay: 'El seis tiene cuatro divisores: uno, dos, tres y seis. ¿Cuál es el número más pequeño que tiene exactamente seis divisores?',
  ask: '¿Qué número?', ph: 'Un número', ans: { num: 12, also: [1, 2, 3, 4, 6] },
  traps: [{ v: 18, m: '¡El 18 tiene 6 divisores! Pero ¿hay alguno **más pequeño**?' }, { v: 20, m: '¡El 20 tiene 6 divisores! Pero ¿hay alguno **más pequeño**?' },
    { v: 28, m: '¡El 28 tiene 6 divisores! Pero ¿hay alguno **más pequeño**?' }, { v: 32, m: '¡El 32 tiene 6 divisores! Pero ¿hay alguno **más pequeño**?' },
    { v: 24, m: 'Escribe todos los divisores de 24: 1, 2, 3, 4, 6, 8, 12 y 24. ¿Cuántos son?' }, { v: 30, m: 'Escribe todos los divisores de 30. ¿Cuántos son?' },
    { v: 36, m: 'Escribe todos los divisores de 36. ¿Cuántos son?' }, { v: 16, m: 'Divisores de 16: 1, 2, 4, 8 y 16. Son 5: ¡casi!' }, { v: 10, m: 'Divisores de 10: 1, 2, 5 y 10. Son 4.' }, { v: 8, m: 'El 8 tiene solo 4 divisores (1, 2, 4 y 8). Y si tu número tiene 8 divisores, se ha pasado: buscamos **exactamente 6**.' },
    { v: 6, m: 'El 6 tiene solo 4 divisores. Si ya has encontrado un número con 6 divisores, ¿hay alguno **más pequeño**? Escribe solo ese número.' }],
  why: '¿Por qué el **9** tiene un número **impar** de divisores (1, 3 y 9)?',
  hints: ['Ve probando en orden: 7, 8, 9, 10… y apunta los divisores de cada uno.',
    'Truco: los divisores vienen en **parejas** que se multiplican y dan el número: 1 × 10, 2 × 5…',
    '8 → 1, 2, 4, 8 (4 divisores). 10 → 1, 2, 5, 10 (4). 11 → solo 2. Sigue…',
    'Prueba el 12: busca sus parejas.'],
  answer: '12', idea: '**Divisores en parejas**: busca las multiplicaciones que dan el número; cada una da dos divisores.',
  steps: ['Del 1 al 11 ninguno llega a 6 divisores (los que más tienen son el 6, el 8 y el 10, con 4).', '12 = 1 × 12 = 2 × 6 = 3 × 4 → tres parejas.', 'Divisores del 12: 1, 2, 3, 4, 6, 12 → **6**. ✓', 'El 18, el 20, el 28 y el 32 también tienen 6, pero son más grandes.'],
  film: [
    { clear: true, say: '¿Cuál es el número más pequeño con exactamente seis divisores? Vamos a probar en orden, contando sus divisores.', show: [{ t: 'tbl', k: 't', head: true, rows: [['Número', 'Divisores', '¿Cuántos?'], [6, '1, 2, 3, 6', 4], [7, '1, 7', 2], [8, '1, 2, 4, 8', 4], [9, '1, 3, 9', 3]] }] },
    { say: 'Un truco: los divisores van en parejas que se multiplican. Diez es uno por diez y dos por cinco: dos parejas, cuatro divisores.', show: [{ t: 'tbl', k: 't', head: true, rows: [['Número', 'Parejas', '¿Cuántos?'], [10, '1 × 10 · 2 × 5', 4], [11, '1 × 11', 2]] }] },
    { say: 'Y doce: uno por doce, dos por seis, tres por cuatro. ¡Tres parejas, seis divisores! Es el primero que lo consigue.', show: [{ t: 'eq', k: 'e', x: '12 = 1 × 12 = 2 × 6 = 3 × 4' }, { t: 'row', k: 'r', items: ['1', '2', '3', '4', '6', '12'] }, { t: 'ans', x: '12' }] },
    { say: '¿Y el nueve, que tenía tres? Su pareja tres por tres se repite: el tres solo se cuenta una vez. Por eso le salen impares.', show: [{ t: 'eq', k: 'e', x: '9 = 1 × 9 = **3 × 3** → 1, 3, 9' }] },
    { clear: true, say: 'La idea clave: los divisores van en parejas. Busca las multiplicaciones que dan el número, y cada una te da dos divisores.', show: [{ t: 'ans', x: '12' }, { t: 'idea', x: '**Divisores en parejas**: busca las multiplicaciones que dan el número; cada una da dos divisores.' }] },
  ] },

{ id: 'perimetro', level: 3, emoji: '🟩', title: 'Tres cuadrados en fila', cat: 'Contar los lados del borde',
  q: 'Pegando **3 cuadrados iguales** en fila se forma este rectángulo. Su **perímetro** (la vuelta entera por el borde) mide **48 cm**.\n\n¿Cuál es el **área** del rectángulo, en centímetros cuadrados?',
  qSay: 'Pegando tres cuadrados iguales en fila se forma este rectángulo. Su perímetro, la vuelta entera por el borde, mide cuarenta y ocho centímetros. ¿Cuál es el área del rectángulo, en centímetros cuadrados?',
  pic: `<svg viewBox="0 0 600 250">${peri(0)}</svg>`,
  ask: '¿Cuántos cm²?', ph: 'Solo el número', ans: { num: 108, also: [3, 48, 6, 8, 18, 36, 2] },
  traps: [{ v: 36, m: 'Eso es el área de **un** cuadrado. El rectángulo tiene 3.' }, { v: 6, m: '6 cm es lo que mide el **lado** de cada cuadrado. Te piden el **área** del rectángulo.' },
    { v: 48, m: '48 cm es el **perímetro**, no el área. Y si te ha salido 48 como área, repasa: ¿cuántos lados de cuadrado forman de verdad el **borde**?' },
    { v: 48 * 4, m: 'Recorre el borde con el dedo: ¿cuántos lados de cuadrado pisas?' },
    { v: 432, m: 'Si cada lado midiera 12 cm, la vuelta por el borde mediría mucho más de 48. Cuenta los lados de cuadrado que forman el **borde**.' },
    { v: 144, m: 'Cuenta los lados de cuadrado que forman el **borde**: ¿cuántos son?' },
    { v: 16, m: 'Cuenta los lados de cuadrado que forman el **borde**: los de dentro, donde se pegan los cuadrados, no cuentan.' }, { v: 64, m: 'Recorre el borde con el dedo: ¿has contado los lados de los **extremos**, a la izquierda y a la derecha?' }, { v: 72, m: 'El rectángulo tiene **3** cuadrados, no 2.' }],
  why: '¿Y si pegaras los 3 cuadrados en forma de **L**? ¿Cambiaría el perímetro?',
  hints: ['Recorre el borde con el dedo: ¿cuántos **lados de cuadrado** pisas?',
    'Arriba hay 3, abajo 3, y uno a cada lado: 8 lados.',
    '8 lados iguales miden 48 cm. ¿Cuánto mide uno?',
    'Cada lado mide 6 cm, así que cada cuadrado tiene 6 × 6 cm².'],
  answer: '108 cm²', idea: '**Cuenta los lados del borde**: los lados de dentro, donde se pegan los cuadrados, no son perímetro.',
  steps: ['El borde está formado por **8** lados de cuadrado (3 arriba, 3 abajo, 1 a cada lado).', 'Cada lado: 48 ÷ 8 = **6 cm**.', 'Un cuadrado: 6 × 6 = **36 cm²**.', 'El rectángulo: 3 × 36 = **108 cm²** (o 18 × 6 = 108).'],
  film: [
    { clear: true, say: 'Tres cuadrados en fila forman un rectángulo con un perímetro de cuarenta y ocho centímetros. ¿Cuál es su área? Primero, ¿cuánto mide cada lado?', show: [{ t: 'svg', k: 's', vb: '0 0 600 250', h: '42%', x: peri(0) }] },
    { say: 'Recorremos el borde: tres lados arriba, uno a la derecha, tres abajo y uno a la izquierda. Ocho lados. Los de dentro, donde se pegan los cuadrados, no cuentan.', show: [{ t: 'svg', k: 's', vb: '0 0 600 250', h: '42%', x: peri(1) }, { t: 'eq', k: 'e', x: 'Borde = **8** lados de cuadrado' }] },
    { say: 'Ocho lados miden cuarenta y ocho. Cada uno, cuarenta y ocho entre ocho: seis centímetros.', show: [{ t: 'svg', k: 's', vb: '0 0 600 250', h: '42%', x: peri(2) }, { t: 'eq', k: 'e', x: '48 ÷ 8 = **6 cm**' }] },
    { say: 'Cada cuadrado mide seis por seis, treinta y seis centímetros cuadrados. Y tres cuadrados: ciento ocho.', show: [{ t: 'svg', k: 's', vb: '0 0 600 250', h: '42%', x: peri(3) }, { t: 'eq', k: 'e', x: '3 × 36 = **108 cm²**' }, { t: 'ans', x: '108 cm²' }] },
    { clear: true, say: 'La idea clave: cuenta los lados del borde. Los lados de dentro no son perímetro.', show: [{ t: 'ans', x: '108 cm²' }, { t: 'idea', x: '**Cuenta los lados del borde**: los lados de dentro, donde se pegan los cuadrados, no son perímetro.' }] },
  ] },

{ id: 'media', level: 3, emoji: '⚽', title: 'Los goles de Hugo', cat: 'Pensar en el total',
  q: 'Hugo ha jugado **4 partidos** y ha marcado una **media de 3 goles** por partido. Le queda **un partido** más.\n\n¿Cuántos goles tiene que marcar en ese último partido para que su **media** en los **5 partidos** sea **4**?',
  qSay: 'Hugo ha jugado cuatro partidos y ha marcado una media de tres goles por partido. Le queda un partido más. ¿Cuántos goles tiene que marcar en ese último partido para que su media en los cinco partidos sea cuatro?',
  ask: '¿Cuántos goles?', ph: 'Un número', ans: { num: 8, also: [4, 3, 5, 12, 20] },
  traps: [{ v: 4, m: 'Pruébalo: 4 partidos de media 3 son 12 goles; con 4 más serían 16 goles en 5 partidos. ¿16 ÷ 5 da 4?' },
    { v: 5, m: 'Pruébalo: con 5 goles más tendría 12 + 5 = 17 goles en 5 partidos. ¿17 ÷ 5 da 4?' },
    { v: 7, m: 'Pruébalo: con 7 goles más tendría 12 + 7 = 19 goles en 5 partidos. ¿19 ÷ 5 da 4?' },
    { v: 1, m: 'Subir la media de 3 a 4 en 5 partidos necesita más de 1 gol. Calcula el **total** de goles que necesita.' },
    { v: 20, m: '20 goles es lo que necesita **en total** en los 5 partidos. ¿Cuántos tiene ya?' },
    { v: 12, m: 'Esos son los goles que **ya tiene**. ¿Cuántos le faltan para el total que necesita?' },
    { v: 16, m: 'Necesita una media de 4 en **5** partidos, no en 4.' }],
  why: '¿Y si quisiera una media de **5** en los 5 partidos?',
  hints: ['Si su media es 3 en 4 partidos, ¿cuántos goles ha marcado **en total**?',
    'Ha marcado 4 × 3 = 12 goles.',
    'Para tener media 4 en 5 partidos, ¿cuántos goles necesita **en total**?',
    'Necesita 5 × 4 = 20 goles, y ya tiene 12.'],
  answer: '8 goles', idea: '**Piensa en el total**: media × partidos = goles totales. Con totales es fácil.',
  steps: ['Media 3 en 4 partidos → **12** goles en total.', 'Media 4 en 5 partidos → necesita **20** goles en total.', 'Le faltan 20 − 12 = **8** goles.', 'Comprobación: 12 + 8 = 20, y 20 ÷ 5 = 4 ✓.'],
  film: [
    { clear: true, say: 'Hugo lleva cuatro partidos con una media de tres goles. ¿Cuántos tiene que marcar en el quinto para que su media sea cuatro? Pensemos en goles totales.', show: [{ t: 'row', k: 'r', items: ['⚽ 1', '⚽ 2', '⚽ 3', '⚽ 4', '!⚽ 5 ?'] }] },
    { say: 'Una media de tres en cuatro partidos es lo mismo que doce goles en total.', show: [{ t: 'eq', k: 'e', x: 'media 3 × 4 partidos = **12** goles' }] },
    { say: 'Y para que la media de cinco partidos sea cuatro, necesita cinco por cuatro: veinte goles en total.', show: [{ t: 'eq', k: 'e', x: 'media 4 × 5 partidos = **20** goles' }] },
    { say: 'Tiene doce y necesita veinte. Le faltan ocho goles, ¡todo un partidazo! Con solo cuatro, la media se quedaría en tres coma dos.', show: [{ t: 'eq', k: 'e', x: '20 − 12 = **8**' }, { t: 'tbl', k: 't', head: true, rows: [['Último partido', 'Total', 'Media'], [4, 16, '3,2 ✗'], ['!8', 20, '4 ✓']] }, { t: 'ans', x: '8 goles' }] },
    { clear: true, say: 'La idea clave: piensa en el total. Media por partidos da los goles totales, y con totales todo es más fácil.', show: [{ t: 'ans', x: '8 goles' }, { t: 'idea', x: '**Piensa en el total**: media × partidos = goles totales. Con totales es fácil.' }] },
  ] },

{ id: 'faros', level: 3, emoji: '🗼', title: 'Los dos faros', cat: 'Buscar el primer encuentro',
  q: 'Dos faros parpadean en la noche. El **rojo** se enciende cada **6 segundos** y el **verde** cada **8 segundos**. Justo **ahora** se acaban de encender **los dos a la vez**.\n\n¿Cuántas veces **más** se encenderán los dos **a la vez** en los próximos **100 segundos**?',
  qSay: 'Dos faros parpadean en la noche. El rojo se enciende cada seis segundos y el verde cada ocho segundos. Justo ahora se acaban de encender los dos a la vez. ¿Cuántas veces más se encenderán los dos a la vez en los próximos cien segundos?',
  ask: '¿Cuántas veces?', ph: 'Un número', ans: { num: 4, also: [6, 8, 24, 48, 72, 96, 100] },
  traps: [{ v: 24, m: '¡Bien! A los 24 segundos coinciden por primera vez. Pero te preguntan **cuántas veces** coinciden en 100 segundos.' },
    { v: 2, m: '¿Has supuesto que coinciden cada 6 × 8 = 48 segundos? Escribe las dos listas: ¿coinciden **antes** de los 48?' },
    { v: 48, m: '6 × 8 = 48, pero ¿coinciden antes? Escribe las dos listas: 6, 12, 18… y 8, 16…' },
    { v: 5, m: '¿Has contado el encendido de **ahora**? Te preguntan cuántas veces **más**.' },
    { v: 3, m: 'Escribe todos los momentos en que coinciden antes de llegar a 100: 24, …' },
    { v: 16, m: 'Esas son las veces que se enciende el **rojo** solo. Buscamos cuándo se encienden **los dos a la vez**.' },
    { v: 12, m: 'Esas son las veces que se enciende el **verde** solo. Buscamos cuándo se encienden **los dos a la vez**.' }],
  why: '¿Y si el verde se encendiera cada **9** segundos?',
  hints: ['Escribe cuándo se enciende el rojo: 6, 12, 18, 24…',
    'Y el verde: 8, 16, 24…',
    'El primer número que está en **las dos** listas marca cuándo vuelven a coincidir. Desde ahí, se repite con el mismo ritmo.',
    'Coinciden cada 24 segundos: 24, 48, 72, 96… ¿cuántos caben antes de 100?'],
  answer: '4 veces', idea: '**Busca el primer encuentro**: el primer número que está en las dos listas (el mínimo común múltiplo) marca el ritmo.',
  steps: ['Rojo: 6, 12, 18, **24**, 30, 36, 42, **48**…', 'Verde: 8, 16, **24**, 32, 40, **48**…', 'Coinciden por primera vez a los **24** s (no a los 48: 6 × 8 no es siempre el primero), y luego cada 24 s.', '24, 48, 72, 96 → **4** veces antes de 100 (el siguiente sería 120).'],
  film: [
    { clear: true, say: 'El faro rojo se enciende cada seis segundos y el verde cada ocho. Ahora se encienden juntos. ¿Cuándo vuelven a coincidir? Escribamos las dos listas.', show: [{ t: 'grid', k: 'g', n: 50, cols: 10, hl: R(6, 50, 6) }, { t: 'eq', k: 'e', x: '🔴 rojo: 6, 12, 18, 24…' }] },
    { say: 'Ahora el verde: ocho, dieciséis, veinticuatro… Los números que están en las dos listas se ven de dos colores. El primero es el veinticuatro, no el cuarenta y ocho.', show: [{ t: 'grid', k: 'g', n: 50, cols: 10, hl: R(6, 50, 6), hl2: R(8, 50, 8) }, { t: 'eq', k: 'e', x: 'Primer encuentro: **24 s** (¡no 6 × 8 = 48!)' }] },
    { say: 'Desde ahí, coinciden cada veinticuatro segundos: veinticuatro, cuarenta y ocho, setenta y dos, noventa y seis. El siguiente sería ciento veinte, que ya se pasa de cien.', show: [{ t: 'row', k: 'r', items: ['!24', '!48', '!72', '!96', '120 ✗'] }, { t: 'eq', k: 'e', x: 'Antes de 100: **4** veces' }, { t: 'ans', x: '4 veces' }] },
    { clear: true, say: 'La idea clave: busca el primer encuentro. El primer número que está en las dos listas marca el ritmo de todo lo demás.', show: [{ t: 'ans', x: '4 veces' }, { t: 'idea', x: '**Busca el primer encuentro**: el primer número que está en las dos listas (el mínimo común múltiplo) marca el ritmo.' }] },
  ] },

{ id: 'candado', level: 1, emoji: '🔐', title: 'El candado de Nora', cat: 'Ordenar con condiciones',
  q: 'El candado de la bici de Nora se abre con un número de **cinco cifras** hecho con las cifras **3**, **0**, **7**, **5** y **1** (cada una, **una sola vez**).\n\nNora recuerda que es el número **par más pequeño** que se puede formar. ¿Cuál es la clave?',
  qSay: 'El candado de la bici de Nora se abre con un número de cinco cifras hecho con las cifras tres, cero, siete, cinco y uno, cada una una sola vez. Nora recuerda que es el número par más pequeño que se puede formar. ¿Cuál es la clave?',
  ask: '¿Cuál es la clave?', ph: 'Un número de cinco cifras', ans: { num: 13570, also: [3, 0, 7, 5, 1] },
  traps: [{ v: 1357, m: '¡Ojo! «01357» empieza por 0, así que en realidad es el 1357: tiene solo **cuatro** cifras.' },
    { v: 10357, m: 'Es el más pequeño de cinco cifras… pero termina en 7: ¿es **par**?' },
    { v: 13750, m: 'Es par, ¡bien! Pero ¿puedes ordenar las otras cifras para que salga **más pequeño**?' },
    { v: 75310, m: 'Ese es el **más grande** que es par. Nora busca el **más pequeño**.' },
    { v: 75301, m: 'Ese es de los **más grandes** y además es impar. Nora busca el **más pequeño**, y **par**.' },
    { v: 13507, m: 'Para que sea par, ¿en qué lugar tiene que estar el 0?' },
    { v: 13057, m: 'Para que sea par, ¿en qué lugar tiene que estar el 0?' },
    { v: 17530, m: 'Es par, pero ¿puedes hacerlo más pequeño?' },
    { v: 15370, m: 'Es par, pero ¿puedes hacerlo más pequeño?' },
    { v: 31570, m: 'Es par, pero ¿qué cifra conviene poner **delante** para que sea lo más pequeño posible?' },
    { v: 10375, m: 'Termina en 5: ¿es **par**? Mira qué cifras pares tienes.' }],
  why: '¿Y si Nora recordara que es el más pequeño posible **acabado en 5**?',
  hints: ['Un número es **par** si termina en 0, 2, 4, 6 u 8. ¿Cuál de tus cifras es par?',
    'La única cifra par es el **0**, así que el 0 tiene que ir **al final**.',
    'Ahora ordena las otras cuatro cifras (3, 7, 5, 1) para que el número sea lo más pequeño posible.',
    'Para que sea pequeño, la cifra más pequeña va **delante**: 1, luego 3, luego 5, luego 7…'],
  answer: '13 570', idea: '**Primero la condición, luego ordena**: coloca primero la cifra que está obligada (aquí, el 0 al final) y ordena las demás de menor a mayor.',
  steps: ['Cifras: 0, 1, 3, 5, 7. La única **par** es el **0**.', 'Para que el número sea par, tiene que **terminar en 0**.', 'Las demás, de menor a mayor, delante: 1, 3, 5, 7.', 'Clave: **13 570**. (El 10 357 es más pequeño, pero es impar; y «01357» solo tiene cuatro cifras.)'],
  film: [
    { clear: true, say: 'Las cifras del candado son tres, cero, siete, cinco y uno. Si solo buscáramos el número más pequeño, pondríamos el uno delante y luego el cero: diez mil trescientos cincuenta y siete. Pero, cuidado: ¿es par?', show: [{ t: 'row', k: 'r', items: ['3', '0', '7', '5', '1'] }, { t: 'eq', k: 'e', x: 'Más pequeño: 10 357… ¿termina en cifra **par**? ✗' }] },
    { say: 'Un número es par si termina en cero, dos, cuatro, seis u ocho. De nuestras cifras, la única par es el cero. Así que el cero tiene que ir al final.', show: [{ t: 'row', k: 'r', items: ['_', '_', '_', '_', '!0'] }, { t: 'eq', k: 'e', x: 'Par → termina en **0**' }] },
    { say: 'Ahora colocamos las otras cuatro de menor a mayor, la más pequeña delante: uno, tres, cinco, siete. La clave es trece mil quinientos setenta.', show: [{ t: 'row', k: 'r', items: ['1', '3', '5', '7', '!0'] }, { t: 'eq', k: 'e', x: '¡Y nada de «01357»: eso es el 1357, de cuatro cifras!' }, { t: 'ans', x: '13 570' }] },
    { clear: true, say: 'La idea clave: primero coloca la cifra que está obligada, y después ordena las demás.', show: [{ t: 'ans', x: '13 570' }, { t: 'idea', x: '**Primero la condición, luego ordena**: coloca primero la cifra que está obligada (aquí, el 0 al final) y ordena las demás de menor a mayor.' }] },
  ] },

{ id: 'escondida', level: 2, emoji: '➗', title: 'La división escondida', cat: 'Dibujar con barras',
  q: 'Lucas hizo una **división exacta** (resto 0) y le salió **5 de cociente**. Pero se le ha borrado el dividendo y el divisor.\n\nSolo recuerda que el **dividendo** y el **divisor** **suman 60**. ¿Cuál era el **dividendo**?',
  qSay: 'Lucas hizo una división exacta, con resto cero, y le salió cinco de cociente. Pero se le ha borrado el dividendo y el divisor. Solo recuerda que el dividendo y el divisor suman sesenta. ¿Cuál era el dividendo?',
  ask: '¿Cuál era el dividendo?', ph: 'Un número', ans: { num: 50, also: [10, 5, 60, 0] },
  traps: [{ v: 12, m: '60 : 5 = 12… pero 60 es la **suma** del dividendo y el divisor, no el dividendo. Comprueba: ¿12 : 5 da 5?' },
    { v: 48, m: 'Prueba: si el dividendo fuera 48, el divisor sería 12. ¿48 : 12 da 5?' },
    { v: 10, m: '¡Ese es el **divisor**! Te preguntan el **dividendo**.' },
    { v: 300, m: '60 × 5 = 300, pero entonces la suma ya no sería 60. Comprueba siempre con el enunciado.' },
    { v: 55, m: 'Si el dividendo fuera 55, el divisor sería 5. ¿55 : 5 da 5?' },
    { v: 30, m: '30 + 30 = 60, pero 30 : 30 da 1, no 5. El dividendo es mucho más grande que el divisor.' },
    { v: 25, m: 'Si el dividendo fuera 25, el divisor sería 35. ¿25 : 35 da 5?' },
    { v: 6, m: '6 es el número de **barras**, no el dividendo. ¿Cuánto vale cada barra?' },
    { v: 65, m: '60 + 5 = 65, pero el dividendo y el divisor **ya suman 60** entre los dos.' },
    { v: 40, m: 'Si el dividendo fuera 40, el divisor sería 20. ¿40 : 20 da 5?' },
    { v: 45, m: 'Si el dividendo fuera 45, el divisor sería 15. ¿45 : 15 da 5?' },
    { v: 20, m: 'Si el dividendo fuera 20, el divisor sería 40. Con cociente 5, ¿puede el dividendo ser más pequeño que el divisor?' }],
  why: '¿Y si el cociente fuera **3** y la suma siguiera siendo 60?',
  hints: ['Si el cociente es 5 y el resto 0, el dividendo es **5 veces** el divisor.',
    'Dibuja el divisor como **una barra**. El dividendo son **5 barras** iguales.',
    'Juntos suman 60: eso son **6 barras** iguales. ¿Cuánto vale cada barra?',
    'Cada barra vale 60 : 6 = 10. El divisor es 10… y el dividendo son 5 barras.'],
  answer: '50', idea: '**Dibuja con barras**: si uno es «5 veces» el otro, el pequeño es 1 barra, el grande 5… y juntos son 6 barras iguales.',
  steps: ['Cociente 5 y resto 0 → dividendo = divisor × 5.', 'Divisor = **1 barra**; dividendo = **5 barras**. Juntos: **6 barras** = 60.', 'Una barra = 60 : 6 = **10** → divisor 10.', 'Dividendo = 5 × 10 = **50**. Comprobación: 50 : 10 = 5 y 50 + 10 = 60 ✓'],
  film: [
    { clear: true, say: 'En una división exacta con cociente cinco, el dividendo es cinco veces el divisor. Dibujemos el divisor como una barra.', show: [{ t: 'row', k: 'd', label: 'divisor', items: ['▬'] }, { t: 'eq', k: 'e', x: 'dividendo = divisor × **5**' }] },
    { say: 'Entonces el dividendo son cinco barras iguales. Y entre los dos suman sesenta: eso son seis barras.', show: [{ t: 'row', k: 'd', label: 'divisor', items: ['▬'] }, { t: 'row', k: 'D', label: 'dividendo', items: ['▬', '▬', '▬', '▬', '▬'] }, { t: 'eq', k: 'e', x: '1 + 5 = **6 barras** = 60' }] },
    { say: 'Cada barra vale sesenta entre seis: diez. El divisor es diez, y el dividendo, cinco barras: cincuenta.', show: [{ t: 'row', k: 'd', label: 'divisor', items: ['!10'] }, { t: 'row', k: 'D', label: 'dividendo', items: ['10', '10', '10', '10', '10'] }, { t: 'eq', k: 'e', x: '60 : 6 = 10 → 5 × 10 = **50**' }, { t: 'ans', x: '50' }] },
    { say: 'Comprobamos: cincuenta entre diez da cinco, y cincuenta más diez da sesenta. ¡Perfecto!', show: [{ t: 'eq', k: 'e', x: '50 : 10 = **5** ✓ · 50 + 10 = **60** ✓' }] },
    { clear: true, say: 'La idea clave: dibuja con barras. Si uno es cinco veces el otro, el pequeño es una barra, el grande cinco, y juntos son seis barras iguales.', show: [{ t: 'ans', x: '50' }, { t: 'idea', x: '**Dibuja con barras**: si uno es «5 veces» el otro, el pequeño es 1 barra, el grande 5… y juntos son 6 barras iguales.' }] },
  ] },

{ id: 'cuadcubo', level: 3, emoji: '🧊', title: 'Cuadrado y cubo a la vez', cat: 'Hacer la lista corta',
  q: 'Algunos números son **cuadrados**, como **49 = 7²**. Otros son **cubos**, como **27 = 3³**.\n\n¿Cuántos números del **1 al 1000** (los dos incluidos) son **a la vez** un cuadrado **y** un cubo?',
  qSay: 'Algunos números son cuadrados, como cuarenta y nueve, que es siete al cuadrado. Otros son cubos, como veintisiete, que es tres al cubo. ¿Cuántos números del uno al mil, los dos incluidos, son a la vez un cuadrado y un cubo?',
  ask: '¿Cuántos números?', ph: 'Un número', ans: { num: 3, also: [1, 64, 729] },
  traps: [{ v: 2, m: '¡Casi! Te falta uno. Revisa todos los cubos, incluido el **1** (1 = 1 × 1 = 1 × 1 × 1), hasta el último.' },
    { v: 31, m: 'Esos son todos los **cuadrados** hasta 1000. Pero tienen que ser **también** cubos.' },
    { v: 10, m: 'Esos son todos los **cubos** hasta 1000. ¿Cuáles de ellos son **también** cuadrados?' },
    { v: 41, m: 'Has sumado los cuadrados y los cubos. Buscamos los que son las dos cosas **a la vez**.' },
    { v: 38, m: 'Esos son los que son cuadrado **o** cubo. Buscamos los que son las dos cosas **a la vez**.' },
    { v: 4, m: '¿Has contado el 1000? 1000 = 10³ es un cubo, pero ¿es un cuadrado? ¿Qué número por sí mismo da 1000?' },
    { v: 0, m: 'Sí que hay. Empieza por los más pequeños: ¿el 1? ¿el 64 = 4³?' }],
  why: '¿Cuál es el **siguiente** número, después del 729, que es a la vez cuadrado y cubo?',
  hints: ['Hay **muchos** más cuadrados que cubos. Escribe la lista **corta**: todos los cubos hasta 1000.',
    'Los cubos: 1, 8, 27, 64, 125, 216, 343, 512, 729, 1000.',
    'Ahora mira cuáles de esos son también cuadrados: ¿8 = algo × lo mismo? ¿64? ¿Y el 729? Prueba 23 × 23 y 27 × 27.',
    '1 = 1 × 1, 64 = 8 × 8 y 729 = 27 × 27. ¿Y el 1000? 31 × 31 = 961 y 32 × 32 = 1024.'],
  answer: '3 números (1, 64 y 729)', idea: '**Haz la lista corta**: cuando un número tiene que cumplir dos cosas, escribe la lista **más corta** y comprueba la otra condición en ella.',
  steps: ['Cuadrados hasta 1000: ¡31! Cubos hasta 1000: solo **10**. Mejor la lista corta.', 'Cubos: 1, 8, 27, **64**, 125, 216, 343, 512, **729**, 1000.', '¿Cuáles son cuadrados? **1** = 1², **64** = 8², **729** = 27². El 1000 no (31² = 961, 32² = 1024).', 'Son **3**: 1, 64 y 729.'],
  film: [
    { clear: true, say: 'Del uno al mil hay treinta y un cuadrados, pero solo diez cubos. Así que escribimos la lista corta: los cubos.', show: [{ t: 'eq', k: 'e', x: 'cuadrados: **31** · cubos: **10** → ¡la lista corta!' }, { t: 'row', k: 'r', sm: true, items: ['1', '8', '27', '64', '125', '216', '343', '512', '729', '1000'] }] },
    { say: 'Ahora preguntamos a cada cubo: ¿eres también un cuadrado? El uno sí: uno por uno. El sesenta y cuatro también: ocho por ocho.', show: [{ t: 'row', k: 'r', sm: true, items: ['!1', '8', '27', '!64', '125', '216', '343', '512', '729', '1000'] }, { t: 'eq', k: 'e', x: '1 = 1 × 1 · 64 = 8 × 8' }] },
    { say: 'Y el setecientos veintinueve, que es nueve al cubo, también es veintisiete por veintisiete. ¿Y el mil? Treinta y uno por treinta y uno da novecientos sesenta y uno, y treinta y dos por treinta y dos ya se pasa. El mil no es cuadrado.', show: [{ t: 'row', k: 'r', sm: true, items: ['!1', '8', '27', '!64', '125', '216', '343', '512', '!729', '1000 ✗'] }, { t: 'eq', k: 'e', x: '729 = 27 × 27 · 31 × 31 = 961, 32 × 32 = 1024' }, { t: 'ans', x: '3 números' }] },
    { clear: true, say: 'La idea clave: cuando un número tiene que cumplir dos cosas, escribe la lista más corta y comprueba la otra condición.', show: [{ t: 'ans', x: '3 números (1, 64 y 729)' }, { t: 'idea', x: '**Haz la lista corta**: cuando un número tiene que cumplir dos cosas, escribe la lista **más corta** y comprueba la otra condición en ella.' }] },
  ] },

{ id: 'resto4', level: 4, emoji: '🍬', title: 'Siempre sobran 4', cat: 'Quitar lo que sobra',
  q: 'Marta reparte **100 caramelos** a partes iguales entre unos cuantos amigos, dando a cada uno **todos los que puede**, y le **sobran 4**.\n\n¿Cuántas **cantidades distintas de amigos** puede haber? (Por ejemplo, ¿podrían ser 16 amigos?)',
  qSay: 'Marta reparte cien caramelos a partes iguales entre unos cuantos amigos, dando a cada uno todos los que puede, y le sobran cuatro. ¿Cuántas cantidades distintas de amigos puede haber? Por ejemplo, ¿podrían ser dieciséis amigos?',
  ask: '¿Cuántas posibilidades?', ph: 'Un número', ans: { num: 8, also: [6, 12, 16, 24, 32, 48, 96, 100] },
  traps: [{ v: 12, m: 'El 96 tiene 12 divisores, ¡bien! Pero ¿valen todos? Prueba con 2 amigos.' },
    { v: 9, m: 'Mira el **4**: si son 4 amigos y sobran 4 caramelos, ¿no podría darle **uno más** a cada uno? ¿O has contado los divisores de 100?' },
    { v: 11, m: 'Con 2 o 3 amigos, si sobraran 4 caramelos, aún podría dar más a cada uno. El resto tiene que ser **más pequeño** que el número de amigos.' },
    { v: 10, m: 'Revisa los pequeños: con 3 amigos, ¿pueden sobrar 4? ¿Y con 4 amigos?' },
    { v: 96, m: '96 = 100 − 4 es la clave… pero te preguntan **cuántos** números de amigos son posibles.' },
    { v: 1, m: 'Hay más de una posibilidad. Comprueba: 100 : 16 = 6 y sobran 4. ¿Y con 6 amigos?' },
    { v: 7, m: '¡Casi! ¿Has contado el reparto entre **96 amigos** (1 caramelo cada uno y sobran 4)?' },
    { v: 5, m: 'Hay más. Si sobran 4, a los amigos les tocan 96 caramelos. ¿Entre cuántos se puede repartir 96 exactamente?' }],
  why: '¿Y si le sobraran **10** caramelos en lugar de 4?',
  hints: ['Si sobran 4, los amigos se han llevado 100 − 4 = **96** caramelos, repartidos **exactamente**.',
    'Así que el número de amigos tiene que dividir a 96 sin resto. Escribe todos los divisores de 96.',
    'Divisores de 96: 1, 2, 3, 4, 6, 8, 12, 16, 24, 32, 48, 96. Pero ¡ojo! El resto siempre es **menor** que el divisor.',
    'Si sobran 4, tiene que haber **más de 4** amigos (si no, podría dar uno más a cada uno). Tacha 1, 2, 3 y 4.'],
  answer: '8 posibilidades', idea: '**Quita lo que sobra**: D − r se reparte exacto, así que el divisor divide a D − r… y además tiene que ser **mayor que el resto**.',
  steps: ['Sobran 4 → se repartieron exactamente **96** caramelos.', 'El número de amigos divide a 96: 1, 2, 3, 4, 6, 8, 12, 16, 24, 32, 48, 96.', 'El resto (4) tiene que ser **menor** que el divisor: fuera 1, 2, 3 y 4.', 'Quedan 6, 8, 12, 16, 24, 32, 48 y 96 → **8** posibilidades. (Ej.: 100 = 16 × 6 + 4.)'],
  film: [
    { clear: true, say: 'Marta reparte cien caramelos y le sobran cuatro. Entonces a los amigos les tocaron noventa y seis, repartidos exactamente.', show: [{ t: 'eq', k: 'e', x: '100 − 4 = **96** → reparto exacto' }] },
    { say: 'El número de amigos tiene que dividir a noventa y seis. Busquemos todos sus divisores, por parejas: uno por noventa y seis, dos por cuarenta y ocho, tres por treinta y dos, cuatro por veinticuatro, seis por dieciséis, ocho por doce.', show: [{ t: 'tbl', k: 't', rows: [['1 × 96', '2 × 48', '3 × 32'], ['4 × 24', '6 × 16', '8 × 12']] }, { t: 'eq', k: 'e', x: '96 tiene **12** divisores' }] },
    { say: 'Pero cuidado: en una división, el resto siempre es más pequeño que el divisor. Con cuatro amigos o menos, si sobran cuatro caramelos, Marta podría dar uno más a cada uno. Así que tachamos uno, dos, tres y cuatro.', show: [{ t: 'row', k: 'r', sm: true, items: ['1 ✗', '2 ✗', '3 ✗', '4 ✗', '!6', '!8', '!12', '!16', '!24', '!32', '!48', '!96'] }, { t: 'eq', k: 'e', x: 'resto < divisor → más de **4** amigos' }] },
    { say: 'Quedan ocho posibilidades. Por ejemplo, con dieciséis amigos: dieciséis por seis, noventa y seis, más cuatro, cien.', show: [{ t: 'eq', k: 'e', x: '100 = 16 × 6 + **4** ✓' }, { t: 'ans', x: '8 posibilidades' }] },
    { clear: true, say: 'La idea clave: quita lo que sobra. Lo que queda se reparte exacto, y el divisor tiene que ser mayor que el resto.', show: [{ t: 'ans', x: '8 posibilidades' }, { t: 'idea', x: '**Quita lo que sobra**: D − r se reparte exacto, así que el divisor divide a D − r… y además tiene que ser **mayor que el resto**.' }] },
  ] },

{ id: 'abaco3', level: 1, emoji: '🧮', title: 'Tres cuentas en el ábaco', cat: 'Contar con orden',
  q: 'Tienes un ábaco con **tres varillas**: centenas (**C**), decenas (**D**) y unidades (**U**). Y solo tienes **3 cuentas**.\n\nPor ejemplo, con 2 cuentas en la C y 1 en la U (la D queda vacía) formas el **201**. Una varilla vacía vale **0**: con 1 cuenta en la D y 2 en la U formas el **12**. Si usas **siempre las 3 cuentas**, ¿cuántos números **distintos** puedes formar?',
  qSay: 'Tienes un ábaco con tres varillas: centenas, decenas y unidades. Y solo tienes tres cuentas. Por ejemplo, con dos cuentas en las centenas y una en las unidades, con las decenas vacías, formas el doscientos uno. Una varilla vacía vale cero: con una cuenta en las decenas y dos en las unidades formas el doce. Si usas siempre las tres cuentas, ¿cuántos números distintos puedes formar?',
  ask: '¿Cuántos números?', ph: 'Un número', ans: { num: 10, also: [3, 201, 12] },
  traps: [{ v: 9, m: '¡Casi! Ordénalos por las cuentas que hay en la C: 3, 2, 1 y 0. ¿Te falta alguno?' },
    { v: 3, m: 'Hay más que poner las 3 cuentas en una sola varilla. ¿Y repartirlas, como en el 201?' },
    { v: 6, m: 'Te faltan los números en los que la **C queda vacía**, como el 12. También cuentan.' },
    { v: 4, m: 'Eso son los casos de la C (3, 2, 1 o 0 cuentas). En cada caso hay que **repartir** las demás cuentas.' },
    { v: 7, m: 'Te faltan algunos. ¿Has contado los que tienen las 3 cuentas **juntas** en una varilla: 300, 30 y 3?' },
    { v: 27, m: 'No hace falta que cada varilla tenga de 0 a 3 cuentas a la vez: entre todas tienen que sumar **3** exactas.' },
    { v: 8, m: 'Te faltan algunos. ¿Has contado el 3 (las 3 cuentas en la U) y el 30?' },
    { v: 1, m: 'Puedes mover las cuentas de muchas formas: 300, 210, 201… ¿cuántas hay?' }],
  why: '¿Y con **4 cuentas**? ¿Ves algún patrón?',
  hints: ['Cada cuenta en la C vale 100, en la D vale 10 y en la U vale 1. Lo que importa es **dónde** pones cada una de las 3 cuentas.',
    'Ordénalo: primero **3 cuentas en la C** (300). Luego **2 en la C** y la otra en la D o en la U.',
    'Con **1 en la C**, las otras 2 se reparten entre D y U: 120, 111, 102. Con **0 en la C**…',
    'Con 0 en la C: 30, 21, 12 y 3. Ahora suma todos los casos: 1 + 2 + 3 + 4.'],
  answer: '10 números', idea: '**Cuenta con orden**: fija primero una varilla (3, 2, 1, 0 cuentas) y reparte el resto. Así no te dejas ninguno ni repites.',
  steps: ['3 cuentas en la C: **300** → 1 número.', '2 en la C: **210**, **201** → 2 números.', '1 en la C: **120**, **111**, **102** → 3 números.', '0 en la C: **30**, **21**, **12**, **3** → 4 números. Total: 1 + 2 + 3 + 4 = **10**.'],
  film: [
    { clear: true, say: 'Tres cuentas, tres varillas. Para no dejarnos ninguno, vamos a contar con orden, empezando por la varilla de las centenas. Si las tres cuentas están en la C, sale el trescientos.', show: [{ t: 'tbl', k: 't', head: true, rows: [['C', 'D', 'U', 'número'], ['●●●', '·', '·', '!300']] }] },
    { say: 'Con dos cuentas en la C, la otra puede ir a la D o a la U: doscientos diez y doscientos uno.', show: [{ t: 'tbl', k: 't', head: true, rows: [['C', 'D', 'U', 'número'], ['●●●', '·', '·', '300'], ['●●', '●', '·', '!210'], ['●●', '·', '●', '!201']] }] },
    { clear: true, say: 'Con una cuenta en la C, las otras dos se reparten: ciento veinte, ciento once, ciento dos. Y sin ninguna en la C: treinta, veintiuno, doce y tres.', show: [{ t: 'tbl', k: 't', head: true, rows: [['en la C', 'números', '¿cuántos?'], ['3 cuentas', '300', '1'], ['2 cuentas', '210 · 201', '2'], ['1 cuenta', '!120 · 111 · 102', '!3'], ['0 cuentas', '!30 · 21 · 12 · 3', '!4']] }] },
    { say: 'Uno, más dos, más tres, más cuatro: diez números distintos.', show: [{ t: 'tbl', k: 't', head: true, rows: [['en la C', 'números', '¿cuántos?'], ['3 cuentas', '300', '1'], ['2 cuentas', '210 · 201', '2'], ['1 cuenta', '120 · 111 · 102', '3'], ['0 cuentas', '30 · 21 · 12 · 3', '4']] }, { t: 'eq', k: 'e', x: '1 + 2 + 3 + 4 = **10**' }, { t: 'ans', x: '10 números' }] },
    { clear: true, say: 'La idea clave: cuenta con orden. Fija primero una varilla y reparte el resto. Así no te dejas ninguno ni repites.', show: [{ t: 'ans', x: '10 números' }, { t: 'idea', x: '**Cuenta con orden**: fija primero una varilla (3, 2, 1, 0 cuentas) y reparte el resto. Así no te dejas ninguno ni repites.' }] },
  ] },

{ id: 'restocrece', level: 2, emoji: '🔍', title: 'El resto que crece', cat: 'Comprobar con la prueba',
  q: 'Bruno sabe que **47 : 5** da **9** de cociente y **2** de resto.\n\nEn clase ha visto con divisiones exactas (**24 : 6 = 12 : 3**) que si multiplicas el dividendo y el divisor **por el mismo número**, el cociente **no cambia**. Así que dice: «**470 : 50** también da 9, y el resto será 2».\n\n¿Cuál es el **resto** de verdad de **470 : 50**?',
  qSay: 'Bruno sabe que cuarenta y siete entre cinco da nueve de cociente y dos de resto. En clase ha visto con divisiones exactas, como veinticuatro entre seis igual a doce entre tres, que si multiplicas el dividendo y el divisor por el mismo número, el cociente no cambia. Así que dice: cuatrocientos setenta entre cincuenta también da nueve, y el resto será dos. ¿Cuál es el resto de verdad de cuatrocientos setenta entre cincuenta?',
  ask: '¿Cuál es el resto?', ph: 'Un número', ans: { num: 20, also: [470, 50, 9, 450, 452, 2, 10, 5, 47] },
  traps: [{ v: 2, m: 'Haz la **prueba de la división**: 50 × 9 + 2 = ¿470?' },
    { v: 9, m: 'Ese es el **cociente** (y es verdad que no cambia). Te preguntan el **resto**.' },
    { v: 0, m: '¿Es exacta? Prueba: 50 × 9 = 450. ¿Llega a 470?' },
    { v: 70, m: 'El resto tiene que ser **menor que el divisor** (50). ¿Cabe otro 50 más?' },
    { v: 10, m: 'Comprueba: 50 × 9 = 450. ¿Cuánto falta hasta 470?' },
    { v: 45, m: 'Comprueba: 50 × 9 = 450, y 470 − 450 = …' },
    { v: 18, m: 'Ese 18 sale de 470 − 452, pero el 2 era el resto de 47 : 5. ¿Qué resto necesita **esta** división para que la prueba dé 470?' },
    { v: 450, m: '450 es 50 × 9, lo que ya cabe. Te piden lo que **sobra** hasta 470.' },
    { v: 200, m: 'El resto tiene que ser **menor que el divisor** (50).' },
    { v: 5, m: 'El 5 era el divisor de 47 : 5. Mira ahora 470 : 50.' }],
  why: '¿Y cuál será el resto de **4700 : 500**? ¿Ves la regla?',
  hints: ['Usa la **prueba de la división**: dividendo = divisor × cociente + resto.',
    'El cociente sí es 9. ¿Cuánto es 50 × 9?',
    '¿Cuánto falta de 450 a 470?',
    'Fíjate: el dividendo y el divisor se multiplicaron por 10… ¿y el resto?'],
  answer: '20', idea: '**Comprueba con la prueba**: dividendo = divisor × cociente + resto. Al multiplicar dividendo y divisor por 10, el cociente queda igual… ¡pero el resto también se multiplica por 10!',
  steps: ['47 = 5 × 9 + **2**.', 'Multiplicamos todo por 10: 470 = 50 × 9 + **20**.', 'Prueba: 50 × 9 = 450, y 470 − 450 = **20**. Y 20 es menor que 50 ✓', 'El cociente no cambia (9), pero el resto sí: 2 × 10 = **20**.'],
  film: [
    { clear: true, say: 'Cuarenta y siete entre cinco: nueve de cociente y dos de resto. Lo comprobamos con la prueba: cinco por nueve, cuarenta y cinco, más dos, cuarenta y siete.', show: [{ t: 'eq', k: 'a', x: '47 = 5 × 9 + **2**' }] },
    { say: 'Ahora cuatrocientos setenta entre cincuenta. Es verdad que el cociente sigue siendo nueve. Pero hagamos la prueba con resto dos: cincuenta por nueve, cuatrocientos cincuenta, más dos… cuatrocientos cincuenta y dos. ¡No llega a cuatrocientos setenta!', show: [{ t: 'eq', k: 'a', x: '47 = 5 × 9 + **2**' }, { t: 'eq', k: 'b', x: '50 × 9 + 2 = 452 ≠ 470 ✗' }] },
    { say: 'Faltan veinte. El resto de verdad es veinte, que además es menor que cincuenta.', show: [{ t: 'eq', k: 'a', x: '47 = 5 × 9 + **2**' }, { t: 'eq', k: 'b', x: '470 = 50 × 9 + **20** ✓' }, { t: 'ans', x: '20' }] },
    { say: '¿Por qué? Si multiplicamos todo por diez, cada parte de la prueba se multiplica por diez: también el resto. Dos por diez, veinte.', show: [{ t: 'tbl', k: 't', head: true, rows: [['', 'dividendo', 'divisor', 'cociente', 'resto'], ['antes', '47', '5', '9', '2'], ['× 10', '470', '50', '!9', '!20']] }] },
    { clear: true, say: 'La idea clave: comprueba con la prueba de la división. El cociente se queda igual, pero el resto también se multiplica.', show: [{ t: 'ans', x: '20' }, { t: 'idea', x: '**Comprueba con la prueba**: dividendo = divisor × cociente + resto. Al multiplicar dividendo y divisor por 10, el cociente queda igual… ¡pero el resto también se multiplica por 10!' }] },
  ] },

{ id: 'signos', level: 3, emoji: '✖️', title: 'Signos entre 1 2 3 4 5', cat: 'Operaciones combinadas',
  q: 'Escribe un signo **+**, **−** o **×** en cada hueco (sin paréntesis; puedes repetir signos):\n\n**1 □ 2 □ 3 □ 4 □ 5**\n\nRecuerda: **primero se hacen las multiplicaciones**, y luego las sumas y restas. ¿Cuál es el **mayor resultado** que puedes conseguir?',
  qSay: 'Escribe un signo más, menos o por en cada hueco, sin paréntesis, entre los números uno, dos, tres, cuatro y cinco. Recuerda: primero se hacen las multiplicaciones, y luego las sumas y restas. ¿Cuál es el mayor resultado que puedes conseguir?',
  ask: '¿Cuál es el mayor resultado?', ph: 'Un número', ans: { num: 121, also: [1, 2, 3, 4, 5, 120] },
  traps: [{ v: 120, m: '¡Muy cerca! Ese 120 sale de multiplicarlo todo. ¿Seguro que no se puede superar? Fíjate en el primer número.' },
    { v: 15, m: 'Sumar todo da 15. Multiplicar números grandes da **mucho más**.' },
    { v: 63, m: '1 + 2 + 3 × 4 × 5 está bien… pero ¿y si el 2 también entra en la multiplicación?' },
    { v: 62, m: 'Prueba a meter el 2 también en la multiplicación.' },
    { v: 180, m: '¿Has hecho 1 + 2 primero, como si hubiera paréntesis? Sin paréntesis, **primero van las multiplicaciones**.' },
    { v: 5, m: 'Eso parece la cuenta. Escribe el **número** que da como resultado.' },
    { v: 60, m: '3 × 4 × 5 = 60, ¡bien! ¿Y si el 2 también entra en la multiplicación?' },
    { v: 29, m: '1 × 2 × 3 × 4 + 5: has dejado el 5 fuera de la multiplicación. ¿Y si lo metes?' },
    { v: 27, m: 'Prueba a juntar más números en **una sola** multiplicación larga.' },
    { v: 30, m: 'Has dejado el 5 fuera de la multiplicación. ¿Y si lo metes?' }],
  why: '¿Y si los números fueran **1 1 2 3 4**? ¿Dónde pondrías los + ahora?',
  hints: ['Multiplicar números grandes hace crecer el resultado muchísimo: 3 × 4 × 5 = 60.',
    'Prueba 1 × 2 × 3 × 4 × 5. ¿Cuánto da?',
    'Mira el **1**: multiplicar por 1 deja el número **igual**. ¿Y si en vez de multiplicarlo lo **sumas**?',
    '1 + 2 × 3 × 4 × 5: primero la multiplicación, 2 × 3 × 4 × 5 = 120… y luego +1.'],
  answer: '121 (1 + 2 × 3 × 4 × 5)', idea: '**Cuidado con el 1**: multiplicar por 1 no cambia nada, pero sumar 1 sí suma. Y recuerda: primero las multiplicaciones.',
  steps: ['Multiplicar números grandes crece mucho más que sumarlos: todo sumado da solo 15.', '1 × 2 × 3 × 4 × 5 = **120**.', 'Pero × 1 no cambia nada. Mejor **+ 1**: 1 + 2 × 3 × 4 × 5.', 'Primero la multiplicación: 2 × 3 × 4 × 5 = 120, y luego 1 + 120 = **121**.'],
  film: [
    { clear: true, say: 'Si ponemos todo sumas, sale solo quince. Las multiplicaciones hacen crecer mucho más: probemos a multiplicarlo todo.', show: [{ t: 'tbl', k: 't', head: true, rows: [['signos', 'resultado'], ['1 + 2 + 3 + 4 + 5', '15'], ['1 × 2 × 3 × 4 × 5', '120']] }] },
    { say: 'Ciento veinte. Pero fíjate en el uno: multiplicar por uno deja el número igual. Ese primer por no aporta nada.', show: [{ t: 'tbl', k: 't', head: true, rows: [['signos', 'resultado'], ['1 + 2 + 3 + 4 + 5', '15'], ['1 × 2 × 3 × 4 × 5', '120']] }, { t: 'eq', k: 'e', x: '1 × 120 = 120 → ¡el × 1 no hace nada!' }] },
    { say: 'Si en vez de multiplicar el uno lo sumamos, primero se hace la multiplicación, dos por tres por cuatro por cinco, ciento veinte, y luego más uno: ciento veintiuno.', show: [{ t: 'tbl', k: 't', head: true, rows: [['signos', 'resultado'], ['1 + 2 + 3 + 4 + 5', '15'], ['1 × 2 × 3 × 4 × 5', '120'], ['1 + 2 × 3 × 4 × 5', '!121']] }, { t: 'eq', k: 'e', x: '1 + 2 × 3 × 4 × 5 = 1 + 120 = **121**' }, { t: 'ans', x: '121' }] },
    { clear: true, say: 'La idea clave: cuidado con el uno. Multiplicar por uno no cambia nada, pero sumar uno sí suma.', show: [{ t: 'ans', x: '121 (1 + 2 × 3 × 4 × 5)' }, { t: 'idea', x: '**Cuidado con el 1**: multiplicar por 1 no cambia nada, pero sumar 1 sí suma. Y recuerda: primero las multiplicaciones.' }] },
  ] },

{ id: 'redondeos', level: 4, emoji: '🎯', title: 'Tres redondeos a la vez', cat: 'Dibujar las ventanas',
  q: 'Pienso un número entero. Si lo redondeo:\n\n• a la **decena**, sale **2500**;\n• a la **centena**, sale **2500**;\n• a la **unidad de millar**, sale **2000**.\n\n¿Cuántos números distintos puedo haber pensado?',
  qSay: 'Pienso un número entero. Si lo redondeo a la decena, sale dos mil quinientos. A la centena, también sale dos mil quinientos. Y a la unidad de millar, sale dos mil. ¿Cuántos números distintos puedo haber pensado?',
  ask: '¿Cuántos números?', ph: 'Un número', ans: { num: 5, also: [2495, 2496, 2497, 2498, 2499] },
  traps: [{ v: 10, m: 'Del 2495 al 2504 todos redondean a 2500 en la decena y en la centena. Pero ¿todos dan **2000** al redondear a la unidad de millar?' },
    { v: 0, m: '¿Seguro que no hay ninguno? Prueba con un número un poco **menor** que 2500 y comprueba las tres ventanas.' },
    { v: 6, m: '¿Has contado el **2500**? Redondeado a la unidad de millar, ¿da 2000 o 3000?' },
    { v: 4, m: 'Te falta uno. Los extremos cuentan: ¿en qué número **empieza** la ventana de la decena?' },
    { v: 3, m: 'Te faltan algunos. Los extremos cuentan: ¿en qué número empieza la ventana de la decena?' },
    { v: 9, m: 'Revisa los extremos: ¿el 2495 vale? ¿Y el 2500?' },
    { v: 100, m: 'Esos son los que dan 2500 en la centena. Pero además tienen que dar **2500** en la decena y **2000** en el millar.' },
    { v: 50, m: 'Esos son los que dan 2500 en la centena **y** 2000 en el millar. ¿Y la decena?' },
    { v: 7, m: 'Te pasas: algunos de esos ya redondean a **3000** en la unidad de millar.' },
    { v: 8, m: 'Te pasas: algunos de esos ya redondean a **3000** en la unidad de millar.' },
    { v: 2499, m: 'Te piden **cuántos** números, no cuáles.' },
    { v: 2495, m: 'Te piden **cuántos** números, no cuáles.' },
    { v: 1, m: 'Hay más de uno. Busca **todos** los que están en las tres ventanas.' }],
  why: '¿Y si a la unidad de millar saliera **3000** (y el resto igual)?',
  hints: ['Escribe, para cada redondeo, **qué números** lo cumplen (una «ventana»).',
    'A la decena da 2500: del **2495** al **2504** (el 5 de las unidades sube).',
    'A la centena da 2500: del 2450 al 2549. A la unidad de millar da 2000: del 1500 al **2499**. ¡Ojo con el 2500: sube a 3000!',
    'Mira dónde **empieza** la ventana de la decena y dónde **acaba** la del millar, y cuenta los números entre esos dos extremos (incluidos).'],
  answer: '5 números (2495 a 2499)', idea: '**Dibuja las ventanas**: escribe los números que cumplen cada redondeo y quédate solo con los que están en **todas** a la vez. ¡Mira bien los extremos!',
  steps: ['Decena → 2500: del **2495** al **2504**.', 'Centena → 2500: del 2450 al 2549: no quita ninguno de esos.', 'UM → 2000: del 1500 al **2499**. ¡El 2500 ya sube a 3000! Quita del 2500 al 2504.', 'En las tres ventanas: 2495, 2496, 2497, 2498, 2499 → **5** números.'],
  film: [
    { clear: true, say: 'Escribamos qué números cumplen cada redondeo. A la decena, dos mil quinientos: desde el dos mil cuatrocientos noventa y cinco, porque el cinco sube, hasta el dos mil quinientos cuatro.', show: [{ t: 'row', k: 'r', sm: true, items: ['2495', '2496', '2497', '2498', '2499', '2500', '2501', '2502', '2503', '2504'] }, { t: 'eq', k: 'e', x: 'decena → 2500: del **2495** al **2504**' }] },
    { say: 'A la centena, dos mil quinientos: del dos mil cuatrocientos cincuenta al dos mil quinientos cuarenta y nueve. Esa ventana los contiene a todos: no quita ninguno.', show: [{ t: 'row', k: 'r', sm: true, items: ['2495', '2496', '2497', '2498', '2499', '2500', '2501', '2502', '2503', '2504'] }, { t: 'eq', k: 'e', x: 'centena → 2500: del 2450 al 2549 ✓' }] },
    { say: 'Y a la unidad de millar tiene que dar dos mil: del mil quinientos al dos mil cuatrocientos noventa y nueve. ¡El dos mil quinientos ya sube a tres mil! Así que quitamos del dos mil quinientos en adelante. Quedan cinco números.', show: [{ t: 'row', k: 'r', sm: true, items: ['!2495', '!2496', '!2497', '!2498', '!2499', '2500 ✗', '2501 ✗', '2502 ✗', '2503 ✗', '2504 ✗'] }, { t: 'eq', k: 'e', x: 'UM → 2000: del 1500 al **2499**' }, { t: 'ans', x: '5 números' }] },
    { clear: true, say: 'La idea clave: dibuja las ventanas de cada redondeo y quédate con los números que están en todas. Y mira bien los extremos.', show: [{ t: 'ans', x: '5 números (2495 a 2499)' }, { t: 'idea', x: '**Dibuja las ventanas**: escribe los números que cumplen cada redondeo y quédate solo con los que están en **todas** a la vez. ¡Mira bien los extremos!' }] },
  ] },

{ id: 'excursion', level: 1, emoji: '🚌', title: 'Autobuses para la excursión', cat: 'El resto también cuenta',
  q: 'El colegio va de excursión: van **112 alumnos** y **9 profesores**. Cada autobús tiene **30 plazas para viajeros** (los conductores no cuentan), y **nadie** puede ir de pie.\n\n¿Cuántos autobuses hacen falta **como mínimo**?',
  qSay: 'El colegio va de excursión: van ciento doce alumnos y nueve profesores. Cada autobús tiene treinta plazas para viajeros; los conductores no cuentan, y nadie puede ir de pie. ¿Cuántos autobuses hacen falta como mínimo?',
  ask: '¿Cuántos autobuses?', ph: 'Un número', ans: { num: 5, also: [112, 9, 121, 30, 4, 1, 120, 150] },
  traps: [{ v: 4, m: '4 × 30 = 120 plazas. ¿Cuántas personas viajan? ¿Caben todos sentados?' },
    { v: 3, m: 'Con 3 autobuses hay 3 × 30 = 90 plazas. ¿Caben 112 alumnos?' },
    { v: 121, m: 'Esas son las **personas** que viajan. Te preguntan cuántos **autobuses** hacen falta.' },
    { v: 6, m: '¿Hacen falta tantos? Cuenta cuántas plazas hay con **un autobús menos**.' },
    { v: 1, m: 'Ese 1 es lo que sobra. ¿Qué hacen con esa persona?' },
    { v: 112, m: 'Esos son solo los alumnos. ¿Quién más viaja?' },
    { v: 150, m: 'Esas son las **plazas**. Te preguntan cuántos **autobuses**.' },
    { v: 120, m: 'Esas son las plazas de 4 autobuses. ¿Cuántos autobuses hacen falta?' },
    { v: 29, m: 'Esas son las plazas que quedarán **libres**. Te preguntan cuántos **autobuses**.' }],
  why: '¿Cuántas plazas quedarán **libres**? ¿Y si se apuntan **30 alumnos más**?',
  hints: ['¿Cuántas **personas** viajan en total? ¡Los profesores también van en autobús!',
    '112 + 9 = 121 personas. Ahora divide entre las 30 plazas de cada autobús.',
    '121 : 30 = 4 y sobra 1. ¿Qué pasa con esa persona que sobra?',
    'Con 4 autobuses queda **1 persona** sin sitio… y nadie puede ir de pie.'],
  answer: '5 autobuses', idea: '**El resto también cuenta**: si sobra alguien, aunque sea uno solo, hace falta un autobús más. ¡Y cuenta a todos los que viajan!',
  steps: ['Personas: 112 alumnos + 9 profesores = **121**.', '121 : 30 = **4** y resto **1**.', 'Con 4 autobuses (120 plazas) se queda 1 persona fuera.', 'Hace falta uno más: **5** autobuses (150 plazas, 29 libres).'],
  film: [
    { clear: true, say: 'Primero contamos a todos los que viajan, también a los profesores: ciento doce más nueve, ciento veintiuna personas.', show: [{ t: 'eq', k: 'e', x: '112 + 9 = **121** personas' }] },
    { say: 'Cada autobús lleva treinta. Ciento veintiuno entre treinta da cuatro, y sobra uno.', show: [{ t: 'eq', k: 'e', x: '121 : 30 = **4**, resto **1**' }, { t: 'row', k: 'r', items: ['🚌 30', '🚌 30', '🚌 30', '🚌 30', '🧍 1'] }] },
    { say: 'Esa persona que sobra no puede ir de pie, así que necesita otro autobús. En total, cinco autobuses.', show: [{ t: 'eq', k: 'e', x: '4 + 1 = **5** autobuses' }, { t: 'row', k: 'r', items: ['🚌 30', '🚌 30', '🚌 30', '🚌 30', '!🚌 1'] }, { t: 'ans', x: '5 autobuses' }] },
    { clear: true, say: 'La idea clave: el resto también cuenta. Si sobra alguien, aunque sea uno solo, hace falta un autobús más.', show: [{ t: 'ans', x: '5 autobuses' }, { t: 'idea', x: '**El resto también cuenta**: si sobra alguien, aunque sea uno solo, hace falta un autobús más. ¡Y cuenta a todos los que viajan!' }] },
  ] },

{ id: 'menu', level: 2, emoji: '🍽️', title: 'El menú del día', cat: 'Contar todo y quitar',
  q: 'En el comedor puedes elegir **un primero**, **un segundo** y **un postre**:\n\n• Primeros: sopa, ensalada o macarrones (**3**).\n• Segundos: pollo, pescado, tortilla o hamburguesa (**4**).\n• Postres: fruta o helado (**2**).\n\nPero la cocinera dice: «**pescado con helado, no**». ¿Cuántos menús distintos puedes elegir?',
  qSay: 'En el comedor puedes elegir un primero, un segundo y un postre. Hay tres primeros: sopa, ensalada o macarrones. Cuatro segundos: pollo, pescado, tortilla o hamburguesa. Y dos postres: fruta o helado. Pero la cocinera dice: pescado con helado, no. ¿Cuántos menús distintos puedes elegir?',
  ask: '¿Cuántos menús?', ph: 'Un número', ans: { num: 21, also: [3, 4, 2, 24] },
  traps: [{ v: 24, m: '3 × 4 × 2 = 24 cuenta **todos** los menús. ¿Valen todos?' },
    { v: 9, m: 'Sumar 3 + 4 + 2 cuenta los platos, no los **menús**. Cada primero puede ir con cada segundo…' },
    { v: 23, m: 'Has quitado **un** menú prohibido. Pero el pescado con helado puede ir con la sopa, con la ensalada **o** con los macarrones.' },
    { v: 18, m: 'Has quitado demasiados. Solo está prohibido el pescado **junto con** el helado; el pescado con fruta sí vale.' },
    { v: 22, m: 'Has quitado solo 2. El pescado con helado puede ir con **cada** primero: ¿con cuántos?' },
    { v: 12, m: 'Eso es primero × segundo. ¿Y el postre? Cada uno puede ir con fruta **o** con helado.' },
    { v: 20, m: 'Has quitado 4. Piensa: ¿con cuántos primeros puede ir el pescado con helado?' },
    { v: 3, m: 'Ese número son los menús que **no** valen. ¿Cuántos sí?' },
    { v: 8, m: 'Falta el primero: sopa, ensalada o macarrones.' },
    { v: 27, m: 'Los prohibidos se **quitan**, no se suman.' },
    { v: 6, m: '¿Y el segundo? Cada primero puede ir con cuatro segundos distintos…' }],
  why: '¿Y si además la cocinera prohibiera **sopa con helado**?',
  hints: ['Primero cuenta **todos** los menús, sin la prohibición: cada primero va con cada segundo y cada postre.',
    'Todos: 3 × 4 × 2 = 24 menús.',
    'Ahora cuenta los **prohibidos**: los que llevan pescado **y** helado. Lo único que cambia es el primero.',
    'Prohibidos: sopa-pescado-helado, ensalada-pescado-helado, macarrones-pescado-helado. Quítalos de los 24.'],
  answer: '21 menús', idea: '**Cuenta todo y quita**: a veces es más fácil contar todas las posibilidades y después restar las que no valen.',
  steps: ['Todos los menús: 3 × 4 × 2 = **24**.', 'Prohibidos: pescado y helado juntos, con cualquiera de los 3 primeros → **3** menús.', 'Menús que valen: 24 − 3 = **21**.'],
  film: [
    { clear: true, say: 'Primero contamos todos los menús, sin prohibiciones. Cada primero puede ir con cada segundo: tres por cuatro, doce parejas. Y cada pareja con fruta o con helado: por dos, veinticuatro.', show: [{ t: 'row', k: 'a', label: 'primeros', items: ['🥣', '🥗', '🍝'] }, { t: 'row', k: 'b', label: 'segundos', items: ['🍗', '🐟', '🍳', '🍔'] }, { t: 'row', k: 'c', label: 'postres', items: ['🍎', '🍦'] }, { t: 'eq', k: 'e', x: '3 × 4 × 2 = **24** menús' }] },
    { clear: true, say: 'Ahora buscamos los prohibidos: los que llevan pescado y helado. El primero puede ser cualquiera: sopa, ensalada o macarrones. Son tres menús prohibidos.', show: [{ t: 'tbl', k: 't', rows: [['🥣', '!🐟', '!🍦'], ['🥗', '!🐟', '!🍦'], ['🍝', '!🐟', '!🍦']] }, { t: 'eq', k: 'e', x: 'prohibidos: **3**' }] },
    { say: 'Veinticuatro menos tres: veintiún menús que sí puedes elegir.', show: [{ t: 'eq', k: 'e', x: '24 − 3 = **21**' }, { t: 'ans', x: '21 menús' }] },
    { clear: true, say: 'La idea clave: cuenta todo y quita. A veces es más fácil contar todas las posibilidades y restar las que no valen.', show: [{ t: 'ans', x: '21 menús' }, { t: 'idea', x: '**Cuenta todo y quita**: a veces es más fácil contar todas las posibilidades y después restar las que no valen.' }] },
  ] },

{ id: 'balanza', level: 3, emoji: '⚖️', title: 'La balanza de la frutería', cat: 'Cambiar a una sola fruta',
  q: 'En la balanza de la frutería, todas las manzanas pesan lo mismo, todas las peras pesan lo mismo y todas las fresas pesan lo mismo. Se sabe que:\n\n• **2 manzanas** pesan lo mismo que **3 peras**.\n• **1 pera** pesa lo mismo que **4 fresas**.\n\nPones **6 manzanas** en un platillo. En el otro ya hay **2 peras**. ¿Cuántas **fresas** tienes que añadir al platillo de las peras para que la balanza quede **en equilibrio**?',
  qSay: 'En la balanza de la frutería, todas las manzanas pesan lo mismo, todas las peras pesan lo mismo y todas las fresas pesan lo mismo. Se sabe que dos manzanas pesan lo mismo que tres peras, y que una pera pesa lo mismo que cuatro fresas. Pones seis manzanas en un platillo. En el otro ya hay dos peras. ¿Cuántas fresas tienes que añadir al platillo de las peras para que la balanza quede en equilibrio?',
  ask: '¿Cuántas fresas?', ph: 'Un número', ans: { num: 28, also: [6, 2, 9, 7, 4, 36, 8] },
  traps: [{ v: 36, m: '¡Bien, 6 manzanas pesan como 36 fresas! Pero en ese platillo **ya hay 2 peras**. ¿Cuánto falta?' },
    { v: 24, m: '6 × 4 = 24 sería si 1 manzana pesara como 1 pera. Pero **2 manzanas = 3 peras**: ¿a cuántas peras equivalen 6 manzanas?' },
    { v: 9, m: '6 manzanas pesan como 9 peras, ¡bien! Pero te piden **fresas**, y ya hay 2 peras puestas.' },
    { v: 7, m: '¡Bien, ya tienes las peras que faltan! Pero hay que poner **fresas**…' },
    { v: 8, m: 'Ojo: 2 manzanas = **3** peras, así que las manzanas pesan **más** que las peras. ¿A cuántas peras equivalen 6 manzanas?' },
    { v: 18, m: '¿Has multiplicado por 2? Cada pera pesa como **4** fresas.' },
    { v: 12, m: 'Pásalo todo a una sola fruta, paso a paso: primero manzanas a peras.' },
    { v: 16, m: '¿Has contado 6 manzanas como 6 peras? Recuerda: 2 manzanas = **3** peras.' },
    { v: 34, m: 'Ojo: las 2 que ya hay son **peras**, no fresas. ¿Cuántas fresas pesan como 2 peras?' },
    { v: 44, m: 'Las 2 peras ya puestas **ayudan** a equilibrar: hay que **quitar** su peso, no sumarlo.' },
    { v: 32, m: '¿Cuántas fresas pesan las 2 peras que ya están puestas? Cada pera pesa como **4** fresas.' }],
  why: '¿Y si en el otro platillo, en vez de 2 peras, hubiera **2 manzanas**?',
  hints: ['Pásalo todo a **una sola fruta**. Empieza cambiando las manzanas por peras.',
    '2 manzanas = 3 peras. 6 manzanas son **3 veces** 2 manzanas… ¿cuántas peras?',
    '6 manzanas = 9 peras. En el otro platillo ya hay 2 peras: ¿cuántas peras faltan?',
    'Faltan 7 peras, y cada pera pesa como 4 fresas.'],
  answer: '28 fresas', idea: '**Cambia a una sola fruta**: pásalo todo a la misma unidad, paso a paso, y entonces ya puedes comparar y restar.',
  steps: ['2 manzanas = 3 peras → 6 manzanas = **9 peras**.', 'En el otro platillo ya hay 2 peras: faltan 9 − 2 = **7 peras**.', '1 pera = 4 fresas → 7 peras = 7 × 4 = **28 fresas**.', 'Comprobación: 6 manzanas = 9 peras = 36 fresas, y 2 peras + 28 fresas = 8 + 28 = 36 fresas ✓'],
  film: [
    { clear: true, say: 'Para comparar, lo pasamos todo a una sola fruta. Primero las manzanas: dos manzanas pesan como tres peras. Seis manzanas son tres veces dos manzanas, así que pesan como nueve peras.', show: [{ t: 'row', k: 'a', items: ['🍎', '🍎', '=', '🍐', '🍐', '🍐'] }, { t: 'eq', k: 'e', x: '6 🍎 = 3 × 3 🍐 = **9 🍐**' }] },
    { say: 'En el otro platillo ya hay dos peras. Para llegar a nueve, faltan siete peras.', show: [{ t: 'row', k: 'a', items: ['🍐', '🍐', '+', '?'] }, { t: 'eq', k: 'e', x: '9 − 2 = **7 🍐** que faltan' }] },
    { say: 'Pero tenemos que poner fresas. Cada pera pesa como cuatro fresas: siete por cuatro, veintiocho fresas.', show: [{ t: 'row', k: 'a', items: ['🍐', '=', '🍓', '🍓', '🍓', '🍓'] }, { t: 'eq', k: 'e', x: '7 × 4 = **28 🍓**' }, { t: 'ans', x: '28 fresas' }] },
    { say: 'Comprobamos con fresas: seis manzanas son nueve peras, treinta y seis fresas. Y dos peras más veintiocho fresas: ocho más veintiocho, treinta y seis. ¡Equilibrio!', show: [{ t: 'eq', k: 'e', x: '6 🍎 = 36 🍓 · 2 🍐 + 28 🍓 = 8 + 28 = **36 🍓** ✓' }] },
    { clear: true, say: 'La idea clave: cambia a una sola fruta. Pásalo todo a la misma unidad, paso a paso, y ya puedes comparar.', show: [{ t: 'ans', x: '28 fresas' }, { t: 'idea', x: '**Cambia a una sola fruta**: pásalo todo a la misma unidad, paso a paso, y entonces ya puedes comparar y restar.' }] },
  ] },

{ id: 'triangulo', level: 4, emoji: '🔺', title: 'El triángulo mágico', cat: 'Las esquinas cuentan dos veces',
  q: 'Coloca los números del **1 al 6** en los seis círculos de un triángulo: uno en cada **esquina** y uno en medio de cada **lado** (cada número, una sola vez).\n\nTiene que ser **mágico**: los **tres** números de cada lado suman **lo mismo**.\n\nHay varias formas de hacerlo. ¿Cuántos **valores distintos** puede tener esa suma de cada lado?',
  qSay: 'Coloca los números del uno al seis en los seis círculos de un triángulo: uno en cada esquina y uno en medio de cada lado, cada número una sola vez. Tiene que ser mágico: los tres números de cada lado suman lo mismo. Hay varias formas de hacerlo. ¿Cuántos valores distintos puede tener esa suma de cada lado?',
  pic: `<svg viewBox="0 0 600 300">${triMag(['', '', '', '', '', ''], true)}</svg>`,
  ask: '¿Cuántos valores distintos?', ph: 'Un número', ans: { num: 4, also: [9, 10, 11, 12] },
  traps: [{ v: 1, m: 'Hay más de una suma posible. Prueba a poner en las esquinas los números **pequeños**… y luego los **grandes**.' },
    { v: 2, m: 'Hay más. Cambia qué números van en las **esquinas**: ¿qué sumas salen?' },
    { v: 3, m: '¡Casi! ¿Has probado **todas** las sumas entre la más pequeña y la más grande?' },
    { v: 12, m: '¡Esa suma sí es posible! Si has escrito varias sumas (9, 10, 11, 12), las tienes todas: ahora **cuéntalas**. Te preguntan **cuántas** hay.' },
    { v: 10, m: '¡Esa suma sí es posible! Si has escrito varias sumas (9, 10, 11, 12), las tienes todas: ahora **cuéntalas**. Te preguntan **cuántas** hay.' },
    { v: 11, m: '¡Esa suma sí es posible! Si has escrito varias sumas (9, 10, 11, 12), las tienes todas: ahora **cuéntalas**. Te preguntan **cuántas** hay.' },
    { v: 15, m: '15 es lo que suman las esquinas más grandes. Pero te preguntan cuántas **sumas de lado** distintas hay.' },
    { v: 8, m: 'Prueba a conseguir esa suma de lado: ¿de verdad se puede?' },
    { v: 13, m: 'Prueba a conseguir esa suma de lado: ¿de verdad se puede?' },
    { v: 14, m: 'Prueba a conseguir esa suma de lado: ¿de verdad se puede?' },
    { v: 9, m: '9 es la suma **más pequeña** posible, ¡bien! Pero te preguntan **cuántas** sumas distintas hay.' },
    { v: 21, m: '1 + 2 + … + 6 = 21 es la clave… pero ¡ojo! Al sumar los tres lados, las **esquinas** se cuentan **dos veces**.' },
    { v: 7, m: 'Ese 7 sale de 21 : 3, pero las esquinas están en **dos** lados a la vez. ¿Cuánto suman entonces los tres lados juntos?' },
    { v: 5, m: 'Hay menos. Comprueba cada suma: ¿de verdad se puede conseguir?' },
    { v: 6, m: '6 es lo que suman las esquinas más pequeñas (1 + 2 + 3). Pero te preguntan cuántas **sumas de lado** distintas hay.' }],
  why: '¿Y si usaras los números del **2 al 7**? ¿Qué sumas saldrían?',
  hints: ['Si sumas los **tres lados**, ¿cuántas veces cuenta cada esquina? ¿Y cada número del medio?',
    'Tres lados = (1 + 2 + … + 6) + esquinas = **21 + esquinas**. Y eso tiene que ser **3 veces** la suma de un lado.',
    'Así que 21 + esquinas tiene que dividirse entre 3. Las esquinas suman como poco 1 + 2 + 3 = 6 y como mucho 4 + 5 + 6 = 15.',
    'Esquinas posibles: 6, 9, 12 o 15 → sumas de lado 9, 10, 11 o 12. Comprueba que cada una se puede hacer.'],
  answer: '4 (las sumas 9, 10, 11 y 12)', idea: '**Las esquinas cuentan dos veces**: al sumar los tres lados, cada esquina aparece en dos lados. Esa cuenta doble dice qué sumas son posibles.',
  steps: ['Sumando los tres lados: los números del medio cuentan 1 vez y las **esquinas 2 veces** → 21 + esquinas = 3 × (suma de un lado).', 'Esquinas: entre 1 + 2 + 3 = **6** y 4 + 5 + 6 = **15**, y 21 + esquinas debe ser múltiplo de 3 → esquinas 6, 9, 12 o 15.', 'Suma de lado: (21 + 6) : 3 = **9**, (21 + 9) : 3 = **10**, (21 + 12) : 3 = **11**, (21 + 15) : 3 = **12**.', 'Las cuatro se pueden construir: esquinas 1-2-3 → 9; 1-3-5 → 10; 2-4-6 → 11; 4-5-6 → 12 → **4** valores.'],
  film: [
    { clear: true, say: 'Fíjate en las esquinas: cada una está en dos lados a la vez. Si sumamos los tres lados, los números del medio cuentan una vez, pero las esquinas cuentan dos veces.', show: [{ t: 'svg', k: 's', vb: '0 0 600 300', h: '42%', x: triMag(['', '', '', '', '', ''], true) }, { t: 'eq', k: 'e', x: 'tres lados = 21 + **esquinas** (¡cuentan dos veces!)' }] },
    { say: 'Y los tres lados juntos son tres veces la suma de un lado. Así que veintiuno más las esquinas tiene que poder dividirse entre tres.', show: [{ t: 'svg', k: 's', vb: '0 0 600 300', h: '42%', x: triMag(['', '', '', '', '', ''], true) }, { t: 'eq', k: 'e', x: '21 + esquinas = 3 × **lado**' }] },
    { say: 'Las esquinas suman como poco seis, uno más dos más tres, y como mucho quince, cuatro más cinco más seis. Las que hacen el total divisible entre tres son seis, nueve, doce y quince: dan lados de nueve, diez, once y doce.', show: [{ t: 'tbl', k: 't', head: true, rows: [['esquinas', '6', '9', '12', '15'], ['21 + esquinas', '27', '30', '33', '36'], ['lado', '!9', '!10', '!11', '!12']] }] },
    { clear: true, say: 'Y todas se pueden construir. Por ejemplo, con las esquinas uno, dos y tres, cada lado suma nueve.', show: [{ t: 'svg', k: 's', vb: '0 0 600 300', h: '42%', x: triMag([1, 2, 3, 6, 4, 5], true) }, { t: 'eq', k: 'e', x: '1 + 6 + 2 = 2 + 4 + 3 = 3 + 5 + 1 = **9**' }] },
    { clear: true, say: 'Con las esquinas uno, tres y cinco, cada lado suma diez. Y con dos, cuatro y seis, once.', show: [{ t: 'svg', k: 's', vb: '0 0 600 300', h: '42%', x: triMag([1, 3, 5, 6, 2, 4], true) }, { t: 'eq', k: 'e', x: '1 + 6 + 3 = 3 + 2 + 5 = 5 + 4 + 1 = **10**' }, { t: 'eq', k: 'f', x: 'esquinas 2, 4, 6: 2 + 5 + 4 = 4 + 1 + 6 = 6 + 3 + 2 = **11**' }] },
    { clear: true, say: 'Y con las esquinas cuatro, cinco y seis, cada lado suma doce. En total, cuatro sumas posibles.', show: [{ t: 'svg', k: 's', vb: '0 0 600 300', h: '42%', x: triMag([4, 5, 6, 3, 1, 2], true) }, { t: 'eq', k: 'e', x: '4 + 3 + 5 = 5 + 1 + 6 = 6 + 2 + 4 = **12**' }, { t: 'ans', x: '4 sumas' }] },
    { clear: true, say: 'La idea clave: las esquinas cuentan dos veces. Esa cuenta doble nos dice qué sumas son posibles.', show: [{ t: 'ans', x: '4 (9, 10, 11 y 12)' }, { t: 'idea', x: '**Las esquinas cuentan dos veces**: al sumar los tres lados, cada esquina aparece en dos lados. Esa cuenta doble dice qué sumas son posibles.' }] },
  ] },

{ id: 'baldosas', level: 1, emoji: '🟫', title: 'Las 24 baldosas', cat: 'Buscar las parejas',
  q: 'Tienes **24 baldosas cuadradas** iguales y quieres colocarlas **todas** formando un **rectángulo** lleno (sin huecos), con filas de la misma longitud.\n\nUn rectángulo de 4 filas de 6 es **el mismo** que uno de 6 filas de 4 (solo está girado). ¿Cuántos rectángulos **distintos** puedes formar?',
  qSay: 'Tienes veinticuatro baldosas cuadradas iguales y quieres colocarlas todas formando un rectángulo lleno, sin huecos, con filas de la misma longitud. Un rectángulo de cuatro filas de seis es el mismo que uno de seis filas de cuatro, solo está girado. ¿Cuántos rectángulos distintos puedes formar?',
  pic: `<svg viewBox="0 0 600 220">${[...Array(24)].map((_, i) => `<rect x="${150 + (i % 6) * 50}" y="${10 + Math.floor(i / 6) * 50}" width="46" height="46" rx="6" fill="#e9c46a" stroke="#8d5524" stroke-width="3"/>`).join('')}</svg>`,
  ask: '¿Cuántos rectángulos?', ph: 'Un número', ans: { num: 4, also: [24, 1, 2, 12, 3] },
  traps: [{ v: 8, m: '¡Ojo! 4 × 6 y 6 × 4 son **el mismo** rectángulo girado. ¿Has contado alguno dos veces?' },
    { v: 3, m: '¿Te has dejado alguno? Prueba con una sola fila de 24, y cuenta también el de la imagen (4 × 6).' },
    { v: 2, m: 'Hay más. Prueba con 1 fila, 2 filas, 3 filas, 4 filas… ¿en cuáles caben las 24 justas?' },
    { v: 5, m: 'Comprueba cada uno: ¿se pueden repartir 24 baldosas en 5 filas iguales?' },
    { v: 24, m: 'Esas son las **baldosas**. Te preguntan cuántos **rectángulos** distintos.' },
    { v: 1, m: 'Hay más de uno. Además de 4 filas de 6, ¿qué otros se pueden hacer?' },
    { v: 6, m: 'Cuidado con repetidos: ¿has contado 4 × 6 y 6 × 4 como dos? Revisa tu lista y quita los que son el mismo girado. (Y te piden **cuántos** rectángulos.)' },
    { v: 7, m: 'Parece que has contado todas las filas posibles. Pero 4 × 6 y 6 × 4 son el mismo rectángulo, así que algunas se repiten.' },
    { v: 12, m: '12 es una de las filas posibles. Te preguntan cuántos rectángulos distintos hay en total.' }],
  why: '¿Y con **36 baldosas**? ¡Cuidado con el cuadrado!',
  hints: ['Prueba con **1 fila**, con **2 filas**, con **3 filas**… ¿en cuáles caben las 24 baldosas justas?',
    'Busca parejas de números que multiplicados den 24: 1 × 24, 2 × …',
    '1 × 24, 2 × 12, 3 × 8, 4 × 6… ¿y 5? ¿y 6 × 4?',
    '6 × 4 es el mismo que 4 × 6 girado. A partir de ahí las parejas se repiten.'],
  answer: '4 rectángulos', idea: '**Busca las parejas**: los rectángulos son parejas de números que multiplicados dan 24. Cuando las parejas empiezan a repetirse al revés, ya las tienes todas.',
  steps: ['Rectángulos = parejas que multiplicadas dan 24 (filas × baldosas por fila).', '1 × 24, 2 × 12, 3 × 8, 4 × 6. Con 5 filas no sale (24 : 5 no es exacta).', '6 × 4, 8 × 3… son los mismos de antes, girados (6 × 4 = 4 × 6).', 'Son **4** rectángulos distintos.'],
  film: [
    { clear: true, say: 'Cada rectángulo es una pareja de números que multiplicados dan veinticuatro: filas por baldosas en cada fila. Empecemos por una sola fila.', show: [{ t: 'tbl', k: 't', head: true, rows: [['filas', 'por fila', '¿vale?'], ['1', '24', '!✓']] }] },
    { say: 'Dos filas de doce, tres filas de ocho, cuatro filas de seis. ¿Y cinco filas? Veinticuatro entre cinco no es exacta: no vale.', show: [{ t: 'tbl', k: 't', head: true, rows: [['filas', 'por fila', '¿vale?'], ['1', '24', '!✓'], ['2', '12', '!✓'], ['3', '8', '!✓'], ['4', '6', '!✓'], ['5', '—', '✗']] }] },
    { clear: true, say: 'Y seis filas de cuatro… ¡es el mismo rectángulo que cuatro filas de seis, girado! A partir de aquí todo se repite al revés. Son cuatro rectángulos distintos.', show: [{ t: 'row', k: 'r', items: ['!1 × 24', '!2 × 12', '!3 × 8', '!4 × 6'] }, { t: 'eq', k: 'e', x: '6 × 4 = 4 × 6 → ¡el mismo, girado!' }, { t: 'ans', x: '4 rectángulos' }] },
    { clear: true, say: 'La idea clave: busca las parejas. Cuando empiezan a repetirse al revés, ya las tienes todas.', show: [{ t: 'ans', x: '4 rectángulos' }, { t: 'idea', x: '**Busca las parejas**: los rectángulos son parejas de números que multiplicados dan 24. Cuando las parejas empiezan a repetirse al revés, ya las tienes todas.' }] },
  ] },

{ id: 'treses', level: 2, emoji: '3️⃣', title: 'Siete treses', cat: 'Valor de posición',
  q: 'Mira este número: **3 333 333**. Todas sus cifras son un 3, pero **no valen lo mismo**.\n\n¿Cuántas **veces** más grande es el valor del **primer** 3 (el de la izquierda) que el del **último** (el de la derecha)?',
  qSay: 'Mira este número: tres millones trescientos treinta y tres mil trescientos treinta y tres. Todas sus cifras son un tres, pero no valen lo mismo. ¿Cuántas veces más grande es el valor del primer tres, el de la izquierda, que el del último, el de la derecha?',
  ask: '¿Cuántas veces?', ph: 'Un número, con cifras', ans: { num: 1000000, also: [3000000, 3, 10, 6] },
  traps: [{ v: 7, m: 'El número tiene 7 cifras, pero no es eso. ¿Cuánto **vale** el primer 3? ¿Y el último?' },
    { v: 6, m: 'Sí, hay 6 saltos, pero eso no es cuántas veces. Cada salto **multiplica por 10**: ¿en qué número terminas?' },
    { v: 3000000, m: 'Ese es el **valor** del primer 3. Ahora compáralo con el del último: ¿cuántas veces cabe 3 en 3 000 000?' },
    { v: 2999997, m: 'Esa es la **diferencia** (cuánto más vale). Te preguntan cuántas **veces** más vale.' },
    { v: 100000, m: 'Cuenta los saltos: de U a D, de D a C… ¿cuántos hay hasta la UMM? En cada salto, × 10.' },
    { v: 10000000, m: 'Cuenta los saltos con cuidado: entre el primer y el último 3 hay un salto menos que cifras.' },
    { v: 60, m: 'En cada salto el valor se **multiplica** por 10, no se suma 10.' },
    { v: 3, m: '3 es lo que vale el **último** 3. ¿Y el primero? Compara los dos.' },
    { v: 10, m: 'Eso es **un** salto (× 10). Del último 3 al primero hay más saltos.' },
    { v: 1000, m: 'Te faltan saltos: cuenta todos los lugares desde las unidades hasta las unidades de millón.' },
    { v: 999999, m: 'Casi: no hay que restar nada. ¿Cuánto es 3 000 000 : 3?' },
    { v: 3333333, m: 'Ese es el número entero. Te preguntan cuántas veces más vale el primer 3 que el último.' },
    { v: 1, m: 'Son la misma cifra, pero en **distinto lugar**. ¿Cuánto vale cada uno?' }],
  why: '¿Y cuántas veces más vale el **segundo** 3 que el **quinto**, contando desde la izquierda?',
  hints: ['Escribe el **valor** de cada 3 según su lugar: el último vale 3 unidades.',
    'El primero está en las **unidades de millón** (UMM): vale 3 000 000.',
    'Es una **división**: compara los dos valores, 3 000 000 : 3.',
    'Cada vez que una cifra se mueve un lugar a la izquierda, vale **10 veces** más. Del último al primero hay 6 lugares.'],
  answer: '1 000 000 de veces (un millón)', idea: '**Cada paso, × 10**: al moverse un lugar a la izquierda, una cifra vale 10 veces más. 6 pasos = 10 × 10 × 10 × 10 × 10 × 10 = 1 000 000.',
  steps: ['El último 3 está en las unidades: vale **3**.', 'El primer 3 está en las unidades de millón: vale **3 000 000**.', '3 000 000 : 3 = **1 000 000**.', 'Otra forma: 6 lugares a la izquierda → 10 × 10 × 10 × 10 × 10 × 10 = **1 000 000** de veces.'],
  film: [
    { clear: true, say: 'Todas las cifras son un tres, pero cada una vale distinto según su lugar. Pongámoslas en la tabla de valores.', show: [{ t: 'tbl', k: 't', head: true, rows: [['UMM', 'CM', 'DM', 'UM', 'C', 'D', 'U'], ['!3', '3', '3', '3', '3', '3', '!3']] }] },
    { say: 'El último tres está en las unidades: vale tres. El primero está en las unidades de millón: vale tres millones.', show: [{ t: 'tbl', k: 't', head: true, rows: [['UMM', 'CM', 'DM', 'UM', 'C', 'D', 'U'], ['!3', '3', '3', '3', '3', '3', '!3']] }, { t: 'eq', k: 'e', x: 'primero: **3 000 000** · último: **3**' }] },
    { say: 'Cada vez que un tres se mueve un lugar a la izquierda, vale diez veces más. Del último al primero hay seis saltos: diez por diez por diez por diez por diez por diez, un millón.', show: [{ t: 'row', k: 'r', sm: true, items: ['3', '30', '300', '3000', '30 000', '300 000', '!3 000 000'] }, { t: 'eq', k: 'e', x: '6 saltos de × 10 → **1 000 000** de veces' }, { t: 'ans', x: '1 000 000' }] },
    { clear: true, say: 'La idea clave: cada paso a la izquierda, por diez. Seis pasos, un millón de veces.', show: [{ t: 'ans', x: '1 000 000 de veces' }, { t: 'idea', x: '**Cada paso, × 10**: al moverse un lugar a la izquierda, una cifra vale 10 veces más. 6 pasos = 10 × 10 × 10 × 10 × 10 × 10 = 1 000 000.' }] },
  ] },

{ id: 'equivocado', level: 3, emoji: '🙃', title: 'Las cuentas al revés', cat: 'Marcha atrás',
  q: 'Lucía tenía que coger un número, **dividirlo entre 6** y luego **sumarle 12**.\n\nPero se equivocó y lo hizo todo al revés: lo **multiplicó por 6** y luego le **restó 12**. Le salió **420**.\n\n¿Qué resultado tendría que haberle salido si lo hubiera hecho bien?',
  qSay: 'Lucía tenía que coger un número, dividirlo entre seis y luego sumarle doce. Pero se equivocó y lo hizo todo al revés: lo multiplicó por seis y luego le restó doce. Le salió cuatrocientos veinte. ¿Qué resultado tendría que haberle salido si lo hubiera hecho bien?',
  ask: '¿Qué resultado?', ph: 'Un número', ans: { num: 24, also: [72, 432, 12] },
  traps: [{ v: 72, m: '¡Ese es el **número** que cogió Lucía, bien! Ahora haz con él la cuenta **buena**: entre 6 y más 12.' },
    { v: 432, m: 'Bien, has deshecho el «menos 12». Sigue marcha atrás: deshaz también el «por 6».' },
    { v: 82, m: 'Has hecho la cuenta buena con el 420, pero 420 no es el número de Lucía: primero hay que **deshacer** su error.' },
    { v: 68, m: 'Para deshacer «− 12» hay que **sumar** 12, no restar. Y se deshace primero lo último que hizo Lucía.' },
    { v: 12, m: '72 : 6 = 12, ¡bien! Pero aún falta el último paso de la cuenta buena: **sumarle 12**.' },
    { v: 58, m: 'Has dividido 420 entre 6 y luego has **restado** 12. Pero 420 no es el número de Lucía, y para deshacer una resta hay que **sumar**. Empieza por el final de su cuenta.' },
    { v: 70, m: 'Has dividido 420 entre 6, pero 420 no es el número de Lucía. Primero hay que **deshacer** su error.' },
    { v: 84, m: 'Casi: te falta dividir entre 6 antes de sumar 12.' }],
  why: 'Con el número de Lucía (72): ¿qué saldría si en la cuenta buena primero **sumara 12** y después **dividiera entre 6**?',
  hints: ['Ve **marcha atrás**: ¿qué número tenía Lucía justo antes de restar 12?',
    'Antes de restar 12 tenía 420 + 12 = 432. ¿Y antes de multiplicar por 6?',
    '432 : 6 = 72. Ese es el número del principio. Ahora haz la cuenta **buena** con él.',
    '72 : 6 = 12, y 12 + 12 = …'],
  answer: '24', idea: '**Marcha atrás**: para deshacer unas cuentas, se deshace primero la **última**, con la operación contraria (− se deshace con +, × con :).',
  steps: ['Deshacer «− 12»: 420 + 12 = **432**.', 'Deshacer «× 6»: 432 : 6 = **72** (el número de Lucía). Prueba: 72 × 6 − 12 = 420 ✓.', 'Cuenta buena: 72 : 6 = **12**.', '12 + 12 = **24**.'],
  film: [
    { clear: true, say: 'Primero averiguamos el número de Lucía yendo marcha atrás. Lo último que hizo fue restar doce: lo deshacemos sumando doce. Cuatrocientos treinta y dos.', show: [{ t: 'row', k: 'a', label: 'lo que hizo', items: ['?', '× 6', '− 12', '420'] }, { t: 'row', k: 'b', label: 'marcha atrás', items: ['420', '+ 12', '!432'] }] },
    { say: 'Antes había multiplicado por seis: lo deshacemos dividiendo entre seis. Cuatrocientos treinta y dos entre seis, setenta y dos. Ese es su número.', show: [{ t: 'row', k: 'b', label: 'marcha atrás', items: ['420', '+ 12', '432', ': 6', '!72'] }, { t: 'eq', k: 'e', x: 'prueba: 72 × 6 − 12 = 432 − 12 = **420** ✓' }] },
    { clear: true, say: 'Ahora hacemos la cuenta buena con el setenta y dos: entre seis, doce; y más doce, veinticuatro.', show: [{ t: 'row', k: 'c', label: 'la cuenta buena', items: ['72', ': 6', '12', '+ 12', '!24'] }, { t: 'ans', x: '24' }] },
    { clear: true, say: 'La idea clave: para ir marcha atrás, deshaz primero lo último, con la operación contraria.', show: [{ t: 'ans', x: '24' }, { t: 'idea', x: '**Marcha atrás**: para deshacer unas cuentas, se deshace primero la **última**, con la operación contraria (− se deshace con +, × con :).' }] },
  ] },

{ id: 'producto12', level: 4, emoji: '✖️', title: 'Cifras que multiplican 12', cat: 'Cifras y productos',
  q: 'En el número **261**, si multiplicas sus cifras sale 2 × 6 × 1 = **12**.\n\n¿**Cuántos** números de **3 cifras** hay cuyas cifras, multiplicadas, den **12**? (Cuenta también el 261.)',
  qSay: 'En el número doscientos sesenta y uno, si multiplicas sus cifras sale dos por seis por uno, doce. ¿Cuántos números de tres cifras hay cuyas cifras, multiplicadas, den doce? Cuenta también el doscientos sesenta y uno.',
  ask: '¿Cuántos números?', ph: 'Un número', ans: { num: 15, also: [3, 6, 12] },
  traps: [{ v: 3, m: 'Has encontrado los **tríos** de cifras (1-2-6, 1-3-4, 2-2-3), ¡bien! Pero cada trío se puede **ordenar** de varias formas: 126, 162, 216…' },
    { v: 18, m: '¡Ojo con el 2-2-3! Tiene **dos cifras iguales**: ¿seguro que se puede ordenar de 6 formas distintas? Escríbelas.' },
    { v: 12, m: 'Te has dejado algún trío. Busca todas las formas de escribir 12 como producto de **tres** cifras: ¿has pensado en un trío con una cifra **repetida**?' },
    { v: 6, m: 'Esos son los órdenes de **un solo** trío. ¿Hay más tríos de cifras que multiplicados den 12?' },
    { v: 9, m: 'Con 1-2-6 salen 6 números y con 2-2-3 salen 3. ¿Seguro que no se te ha escapado algún otro trío?' },
    { v: 14, m: 'Revisa el 2-2-3: ¿has escrito **todos** sus órdenes? Fíjate en dónde puede ir el 3.' },
    { v: 2, m: 'Hay más tríos de cifras: piensa también en uno con una cifra **repetida**.' }],
  why: '¿Y cuántos números de 3 cifras tienen cifras que multiplicadas dan **8**?',
  hints: ['Primero busca los **tríos** de cifras (sin fijarte en el orden) que multiplicados dan 12. Ninguna cifra puede ser 0.',
    'Hay **tres** tríos. Uno empieza por 1 y 2, otro por 1 y 3, y el tercero repite una cifra. (Recuerda: el 1 también cuenta, y el 12 no es una cifra.)',
    'Los tríos son 1-2-6, 1-3-4 y 2-2-3. Un trío con tres cifras **distintas** se ordena de 6 formas: 126, 162, 216, 261, 612, 621.',
    'El 2-2-3 tiene dos cifras iguales: solo 223, 232 y 322. Suma los tres tríos.'],
  answer: '15 números', idea: '**Primero los tríos, luego el orden**: busca qué cifras multiplicadas dan 12 sin fijarte en el orden, y después cuenta de cuántas formas se ordena cada trío, ¡con cuidado si hay cifras repetidas!',
  steps: ['Tríos de cifras que multiplicados dan 12: **1-2-6**, **1-3-4** y **2-2-3**.', '1-2-6 → 6 órdenes (126, 162, 216, 261, 612, 621). 1-3-4 → 6 órdenes.', '2-2-3 tiene dos cifras iguales → solo 3 órdenes (223, 232, 322).', '6 + 6 + 3 = **15** números.'],
  film: [
    { clear: true, say: 'Primero buscamos los tríos de cifras, sin fijarnos en el orden, que multiplicados dan doce. Uno, dos y seis. Uno, tres y cuatro. Y dos, dos y tres. El doce no es una cifra, y con un cero el producto sería cero.', show: [{ t: 'row', k: 'r', items: ['!1 · 2 · 6', '!1 · 3 · 4', '!2 · 2 · 3'] }, { t: 'eq', k: 'e', x: 'tres tríos que dan **12**' }] },
    { say: 'Ahora el orden. Uno, dos, seis se puede ordenar de seis formas. Uno, tres, cuatro, también de seis.', show: [{ t: 'row', k: 'a', label: '1 · 2 · 6', sm: true, items: ['126', '162', '216', '261', '612', '621'] }, { t: 'row', k: 'b', label: '1 · 3 · 4', sm: true, items: ['134', '143', '314', '341', '413', '431'] }] },
    { say: 'Pero dos, dos, tres tiene dos cifras iguales: solo salen tres números distintos. En total, seis más seis más tres, quince.', show: [{ t: 'row', k: 'c', label: '2 · 2 · 3', sm: true, items: ['223', '232', '322'] }, { t: 'eq', k: 'f', x: '6 + 6 + 3 = **15**' }, { t: 'ans', x: '15 números' }] },
    { clear: true, say: 'La idea clave: primero los tríos, luego el orden. Y cuidado con las cifras repetidas.', show: [{ t: 'ans', x: '15 números' }, { t: 'idea', x: '**Primero los tríos, luego el orden**: busca qué cifras multiplicadas dan 12 sin fijarte en el orden, y después cuenta de cuántas formas se ordena cada trío, ¡con cuidado si hay cifras repetidas!' }] },
  ] },

{ id: 'resta', level: 1, emoji: '➖', title: 'La resta que cambia', cat: 'Minuendo y sustraendo',
  q: 'En una resta, la **diferencia** es **300**.\n\nAhora **sumamos 25** al **minuendo** (el número de arriba) y **le quitamos 25** al **sustraendo** (el número que se resta).\n\n¿Cuánto da ahora la diferencia?',
  qSay: 'En una resta, la diferencia es trescientos. Ahora sumamos veinticinco al minuendo, el número de arriba, y le quitamos veinticinco al sustraendo, el número que se resta. ¿Cuánto da ahora la diferencia?',
  ask: '¿Cuánto da ahora?', ph: 'Un número', ans: { num: 350, also: [300, 25, 50] },
  traps: [{ v: 300, m: 'Eso pasaría si sumaras 25 a **los dos**. Aquí uno **sube** y el otro **baja**. Prueba con una resta inventada.' },
    { v: 425, m: 'Ese es el nuevo número de arriba; te pido la **diferencia**.' },
    { v: 75, m: 'Ese es el nuevo número que se resta; te pido la **diferencia**.' },
    { v: 600, m: 'La diferencia no se duplica: crece una cantidad fija. ¿Cuánto?' },
    { v: 325, m: 'Has contado solo uno de los dos cambios. Piensa también qué pasa con el sustraendo.' },
    { v: 275, m: 'Al quitar **menos**, queda **más**. ¿La diferencia crece o se hace más pequeña?' },
    { v: 250, m: 'Al revés: el número de arriba es **más grande** y se quita **menos**, así que la diferencia **crece**.' },
    { v: 50, m: 'Eso es lo que **crece** la diferencia, ¡bien! Pero te preguntan cuánto **da** ahora.' }],
  why: '¿Y si **sumamos 25 a los dos** (minuendo y sustraendo)?',
  hints: ['Prueba con una resta inventada que dé 300, por ejemplo **400 − 100**.',
    'Ahora suma 25 al 400 y resta 25 al 100: ¿qué resta te queda?',
    'Piensa: ¿el de arriba es más grande o más pequeño? ¿Y lo que se resta? Cada cambio mueve la diferencia 25.',
    '425 − 75 = …'],
  answer: '350', idea: '**Minuendo y sustraendo**: si el de arriba sube, la diferencia sube; si se quita menos, la diferencia también sube. (Solo si los dos cambian **igual**, la diferencia no cambia.)',
  steps: ['Probamos con una resta que dé 300: 400 − 100 = 300.', 'Minuendo + 25 → 425. Sustraendo − 25 → 75.', '425 − 75 = **350**.', 'La diferencia crece 25 por el minuendo y 25 por el sustraendo: 300 + 50 = **350**.'],
  film: [
    { clear: true, say: 'Probemos con una resta que dé trescientos: cuatrocientos menos cien.', show: [{ t: 'eq', k: 'a', x: '400 − 100 = **300**' }] },
    { say: 'Sumamos veinticinco al de arriba: cuatrocientos veinticinco. Y le quitamos veinticinco al que se resta: setenta y cinco. Cuatrocientos veinticinco menos setenta y cinco, trescientos cincuenta.', show: [{ t: 'eq', k: 'a', x: '400 − 100 = **300**' }, { t: 'eq', k: 'b', x: '(400 **+ 25**) − (100 **− 25**) = 425 − 75 = **350**' }] },
    { say: 'La diferencia crece dos veces: veinticinco porque el de arriba es más grande, y otros veinticinco porque se resta menos. Y pasa con cualquier resta que dé trescientos.', show: [{ t: 'row', k: 'r', items: ['300', '+ 25', '+ 25', '!350'] }, { t: 'eq', k: 'c', x: 'con **cualquier** resta que dé 300, sale lo mismo' }, { t: 'ans', x: '350' }] },
    { clear: true, say: 'La idea clave: si los dos términos cambian igual, la diferencia no cambia. Pero si uno sube y el otro baja, ¡la diferencia cambia cincuenta!', show: [{ t: 'ans', x: '350' }, { t: 'idea', x: '**Minuendo y sustraendo**: si el de arriba sube, la diferencia sube; si se quita menos, la diferencia también sube. (Solo si los dos cambian **igual**, la diferencia no cambia.)' }] },
  ] },

{ id: 'estrella2', level: 2, emoji: '✴️', title: 'La estrella de suma y producto', cat: 'Parejas del producto',
  q: 'En esta estrella, **arriba** va la **suma** de los dos números del medio, y **abajo** su **producto** (multiplicados).\n\nArriba hay un **19** y abajo un **84**.\n\n¿Qué dos números van en el medio? Escribe el **mayor** de los dos.',
  qSay: 'En esta estrella, arriba va la suma de los dos números del medio, y abajo su producto, multiplicados. Arriba hay un diecinueve y abajo un ochenta y cuatro. ¿Qué dos números van en el medio? Escribe el mayor de los dos.',
  pic: `<svg viewBox="0 0 600 300"><polygon points="300,20 420,150 300,280 180,150" fill="#fff8e1" stroke="#e8590c" stroke-width="5" stroke-linejoin="round"/><line x1="180" y1="150" x2="420" y2="150" stroke="#e8590c" stroke-width="3" stroke-dasharray="8 6"/>${[[300, 75, '19'], [235, 150, '?'], [365, 150, '?'], [300, 228, '84']].map(([x, y, t]) => `<circle cx="${x}" cy="${y}" r="34" fill="#fff" stroke="#1d1442" stroke-width="4"/><text x="${x}" y="${y + 11}" font-size="${t.length > 2 ? 26 : 32}" font-weight="900" text-anchor="middle" fill="#1d1442">${t}</text>`).join('')}<text x="470" y="82" font-size="22" font-weight="800" fill="#e8590c">suma</text><text x="455" y="238" font-size="22" font-weight="800" fill="#e8590c">producto</text></svg>`,
  ask: '¿El mayor de los dos?', ph: 'Un número', ans: { num: 12, also: [7] },
  traps: [{ v: 7, m: '¡7 es uno de los dos! Pero te piden el **mayor**.' },
    { v: 19, m: '19 es la **suma**, la de arriba. Busca los dos números del **medio**.' },
    { v: 84, m: '84 es el **producto**, el de abajo. Busca los dos números del **medio**.' },
    { v: 21, m: '4 × 21 = 84, ¡bien! Pero 4 + 21 = 25, no 19. Prueba otra pareja.' },
    { v: 14, m: '6 × 14 = 84, pero 6 + 14 = 20, no 19. ¡Muy cerca! Prueba otra pareja.' },
    { v: 28, m: '3 × 28 = 84, pero 3 + 28 = 31, no 19. Prueba otra pareja.' },
    { v: 42, m: '2 × 42 = 84, pero 2 + 42 = 44, no 19. Prueba otra pareja.' },
    { v: 10, m: '10 + 9 = 19, ¡bien! Pero 10 × 9 = 90, no 84. Prueba otra pareja.' },
    { v: 9, m: '9 + 10 = 19, pero 9 × 10 = 90, no 84. Prueba otra pareja.' },
    { v: 11, m: '11 + 8 = 19, pero 11 × 8 = 88, no 84. Prueba otra pareja.' },
    { v: 13, m: '6 + 13 = 19, pero 6 × 13 = 78, no 84. Prueba otra pareja.' },
    { v: 8, m: '8 + 11 = 19, pero 8 × 11 = 88, no 84. Prueba otra pareja.' },
    { v: 103, m: 'Has **sumado** 19 + 84. Busca dos números que **sumen** 19 y **multiplicados** den 84.' },
    { v: 65, m: 'Has **restado** 84 − 19. Hay que buscar dos números que **sumen** 19 y **multiplicados** den 84.' }],
  why: '¿Y si arriba hubiera **19** y abajo **60**?',
  hints: ['Adivinar es difícil: mejor busca todas las **parejas** de números que multiplicados dan **84**.',
    '1 × 84, 2 × 42, 3 × 28, 4 × 21, 6 × 14, … (el 5 no sirve: 84 no acaba en 0 ni en 5). ¿Cuál más?',
    'Ahora suma cada pareja: 1 + 84 = 85, 2 + 42 = 44, 3 + 28 = 31, 4 + 21 = 25, 6 + 14 = 20… Sigue.',
    'Te falta la pareja **7 × 12**. ¿Cuánto suma?'],
  answer: '12 (los números son 7 y 12)', idea: '**Parejas del producto**: en vez de adivinar, haz la lista de parejas que multiplicadas dan el número de abajo, y busca la que **suma** el de arriba.',
  steps: ['Parejas que multiplicadas dan 84: 1 × 84, 2 × 42, 3 × 28, 4 × 21, 6 × 14, 7 × 12.', 'Sus sumas: 85, 44, 31, 25, 20, **19**.', 'La pareja que suma 19 es **7 y 12**: 7 + 12 = 19 y 7 × 12 = 84.', 'El mayor es **12**.'],
  film: [
    { clear: true, say: 'Adivinar dos números a la vez es difícil. Mejor hacemos la lista de parejas que, multiplicadas, dan ochenta y cuatro.', show: [{ t: 'tbl', k: 't', head: true, rows: [['pareja', '1 × 84', '2 × 42', '3 × 28', '4 × 21', '6 × 14', '7 × 12']] }] },
    { say: 'Ahora sumamos cada pareja: ochenta y cinco, cuarenta y cuatro, treinta y uno, veinticinco, veinte… y siete más doce, ¡diecinueve!', show: [{ t: 'tbl', k: 't', head: true, rows: [['pareja', '1 × 84', '2 × 42', '3 × 28', '4 × 21', '6 × 14', '7 × 12'], ['suma', '85', '44', '31', '25', '20', '!19']] }] },
    { say: 'Los números del medio son siete y doce. El mayor es doce.', show: [{ t: 'eq', k: 'e', x: '7 + 12 = **19** · 7 × 12 = **84**' }, { t: 'ans', x: '12' }] },
    { clear: true, say: 'La idea clave: haz la lista de parejas del producto y busca la que da la suma.', show: [{ t: 'ans', x: '12 (7 y 12)' }, { t: 'idea', x: '**Parejas del producto**: en vez de adivinar, haz la lista de parejas que multiplicadas dan el número de abajo, y busca la que **suma** el de arriba.' }] },
  ] },

{ id: 'cercano', level: 3, emoji: '🎯', title: 'Lo más cerca de 4 millones', cat: 'Por arriba y por abajo',
  q: 'Con las siete cifras **1, 2, 3, 4, 5, 6 y 7** (cada una **solo una vez**) formas un número de **7 cifras**.\n\n¿Cuál es el número que queda **más cerca** de **4 000 000**?',
  qSay: 'Con las siete cifras uno, dos, tres, cuatro, cinco, seis y siete, cada una solo una vez, formas un número de siete cifras. ¿Cuál es el número que queda más cerca de cuatro millones?',
  ask: '¿Qué número?', ph: 'Un número de 7 cifras', ans: { num: 4123567, also: [] },
  traps: [{ v: 3765421, m: 'Es el más cercano **por debajo**, ¡bien! Pero ¿has mirado **por encima** de 4 000 000? Compara las dos distancias.' },
    { v: 4000000, m: 'No puedes usar el 0: solo las cifras del 1 al 7, cada una una vez.' },
    { v: 4123576, m: 'Muy cerca, pero puedes hacerlo un poco más pequeño. Mira las últimas cifras.' },
    { v: 4765321, m: 'Si empiezas por 4, el resto de cifras tiene que ser lo más **pequeño** posible para no alejarte.' },
    { v: 3124567, m: 'Si empiezas por 3, el resto tiene que ser lo más **grande** posible para acercarte a 4 000 000.' },
    { v: 4132567, m: 'Empieza bien por 4, pero el resto se puede ordenar para que sea **más pequeño**.' },
    { v: 4213567, m: 'Empieza bien por 4, pero el resto se puede ordenar para que sea **más pequeño**.' },
    { v: 3765412, m: 'Por debajo, el resto tiene que ser lo más **grande** posible: ¿puedes ordenar mejor las últimas cifras? Y mira también **por encima**.' },
    { v: 1234567, m: 'Ese es el **más pequeño** de todos. Te piden el más **cercano** a 4 000 000.' },
    { v: 7654321, m: 'Ese es el **más grande** de todos. Te piden el más **cercano** a 4 000 000.' }],
  why: '¿Y el más cercano a **5 000 000**?',
  hints: ['Para estar cerca de 4 000 000, la primera cifra tiene que ser un **3** o un **4**.',
    'Busca el mejor número **por debajo** de 4 000 000 y el mejor **por encima**. ¿Con qué cifra empieza cada uno? ¿Cómo ordenas el resto?',
    'Los dos candidatos son **3 765 421** y **4 123 567**. ¿A cuánto está cada uno de 4 000 000?',
    '4 000 000 − 3 765 421 = 234 579 y 4 123 567 − 4 000 000 = 123 567. ¿Cuál está más cerca?'],
  answer: '4 123 567', idea: '**Por arriba y por abajo**: el número más cercano puede estar por encima o por debajo. Busca el mejor de cada lado y compara las dos distancias.',
  steps: ['La primera cifra tiene que ser 3 o 4 (si empieza por 2 o por 5, ya se aleja más de un millón).', 'Por debajo, el mayor que empieza por 3: **3 765 421** (a 234 579).', 'Por encima, el menor que empieza por 4: **4 123 567** (a 123 567).', '123 567 < 234 579 → el más cercano es **4 123 567**.'],
  film: [
    { clear: true, say: 'Para estar cerca de cuatro millones, el número tiene que empezar por tres o por cuatro: con un dos o un cinco ya se alejaría más de un millón. Busquemos el mejor de cada lado.', show: [{ t: 'eq', k: 'e', x: '**3** _ _ _ _ _ _ · **4 000 000** · **4** _ _ _ _ _ _' }] },
    { say: 'Por debajo: empieza por tres y el resto lo más grande posible. Tres millones setecientos sesenta y cinco mil cuatrocientos veintiuno. Está a doscientos treinta y cuatro mil quinientos setenta y nueve.', show: [{ t: 'row', k: 'a', label: 'por debajo', items: ['!3 765 421', '→ faltan 234 579'] }] },
    { say: 'Por encima: empieza por cuatro y el resto lo más pequeño posible. Cuatro millones ciento veintitrés mil quinientos sesenta y siete. Se pasa solo en ciento veintitrés mil quinientos sesenta y siete.', show: [{ t: 'row', k: 'a', label: 'por debajo', items: ['3 765 421', '→ faltan 234 579'] }, { t: 'row', k: 'b', label: 'por encima', items: ['!4 123 567', '→ sobran 123 567'] }] },
    { say: 'Ciento veintitrés mil es menos que doscientos treinta y cuatro mil. El más cercano es el de arriba.', show: [{ t: 'eq', k: 'c', x: '123 567 **<** 234 579' }, { t: 'ans', x: '4 123 567' }] },
    { clear: true, say: 'La idea clave: mira por arriba y por abajo, y compara las dos distancias.', show: [{ t: 'ans', x: '4 123 567' }, { t: 'idea', x: '**Por arriba y por abajo**: el número más cercano puede estar por encima o por debajo. Busca el mejor de cada lado y compara las dos distancias.' }] },
  ] },

{ id: 'calculadora', level: 4, emoji: '🧮', title: 'La calculadora rota', cat: 'Empieza por el final',
  q: 'A tu calculadora solo le funcionan **dos teclas**:\n\n• **+1** (suma 1 a lo que hay en la pantalla)\n• **×2** (multiplica por 2 lo que hay en la pantalla)\n\nEn la pantalla hay un **1**. ¿Cuántas teclas tienes que pulsar **como mínimo** para que aparezca el **100**? (El 1 que ya está en la pantalla no cuenta como tecla.)',
  qSay: 'A tu calculadora solo le funcionan dos teclas: más uno, que suma uno a lo que hay en la pantalla, y por dos, que multiplica por dos lo que hay en la pantalla. En la pantalla hay un uno. ¿Cuántas teclas tienes que pulsar como mínimo para que aparezca el cien? El uno que ya está en la pantalla no cuenta como tecla.',
  ask: '¿Cuántas teclas como mínimo?', ph: 'Un número', ans: { num: 8, also: [100, 1] },
  traps: [{ v: 99, m: 'Así llegas, pero pulsando +1 una y otra vez. ¡La tecla ×2 va mucho más rápido!' },
    { v: 42, m: 'Duplicar hasta 64 y luego sumar 1 muchas veces funciona, pero se puede **mucho** mejor. Prueba a ir **marcha atrás** desde el 100.' },
    { v: 9, m: '¡Casi! ¿Has contado el 1 de la pantalla como tecla? Si no, aún se puede ahorrar una: ve marcha atrás desde el 100.' },
    { v: 10, m: 'Se puede con menos. Ve marcha atrás desde el 100: si es par, ¿de dónde viene?' },
    { v: 7, m: 'Cuenta otra vez tecla a tecla. Ve marcha atrás desde el 100 y cuenta cuántos pasos das hasta llegar al 1.' },
    { v: 6, m: 'Con 6 teclas lo más alto que llegas es 64 (duplicando siempre). No es suficiente.' },
    { v: 50, m: 'Ese es el número de **antes** del último ×2. Te preguntan cuántas **teclas** pulsas.' }],
  why: '¿Y para llegar al **200**?',
  hints: ['Ir hacia delante es difícil. **Empieza por el final**: ¿de qué número puede venir el 100?',
    'El 100 es par: viene de **50** con ×2 (mejor que de 99 con +1). Y el 50 viene de 25.',
    'El 25 es impar: solo puede venir de **24** con +1. Sigue: 24 → 12 → …',
    'Camino: 1 → 2 → 3 → 6 → 12 → 24 → 25 → 50 → 100. Cuenta las flechas.'],
  answer: '8 teclas', idea: '**Empieza por el final**: desde el 100 hacia atrás, si el número es par lo partes por la mitad (deshaces un ×2) y si es impar le restas 1 (deshaces un +1).',
  steps: ['Marcha atrás desde 100: par → mitad, impar → restar 1.', '100 → 50 → 25 → 24 → 12 → 6 → 3 → 2 → 1.', 'Hacia delante: ×2, +1, ×2, ×2, ×2, +1, ×2, ×2.', 'Son **8** teclas.'],
  film: [
    { clear: true, say: 'Hacia delante hay demasiados caminos. Empezamos por el final: el cien es par, así que lo mejor es que venga de cincuenta con por dos.', show: [{ t: 'row', k: 'a', label: 'marcha atrás', items: ['!100', ': 2', '50'] }] },
    { say: 'Cincuenta es par: viene de veinticinco. Veinticinco es impar: solo puede venir de veinticuatro con más uno. Y veinticuatro, doce, seis.', show: [{ t: 'row', k: 'a', label: 'marcha atrás', sm: true, items: ['100', '50', '25', '24', '12', '6'] }] },
    { say: 'Seis viene de tres, tres es impar y viene de dos, y dos viene de uno. ¡Ya estamos en el principio!', show: [{ t: 'row', k: 'a', label: 'marcha atrás', sm: true, items: ['100', '50', '25', '24', '12', '6'] }, { t: 'row', k: 'b', sm: true, items: ['6', '3', '2', '!1'] }] },
    { clear: true, say: 'Ahora lo leemos hacia delante y contamos las teclas: ocho.', show: [{ t: 'row', k: 'c', sm: true, items: ['1', '×2', '2', '+1', '3', '×2', '6', '×2', '12'] }, { t: 'row', k: 'd', sm: true, items: ['12', '×2', '24', '+1', '25', '×2', '50', '×2', '!100'] }, { t: 'ans', x: '8 teclas' }] },
    { clear: true, say: 'La idea clave: empieza por el final. Si es par, mitad. Si es impar, resta uno.', show: [{ t: 'ans', x: '8 teclas' }, { t: 'idea', x: '**Empieza por el final**: desde el 100 hacia atrás, si el número es par lo partes por la mitad (deshaces un ×2) y si es impar le restas 1 (deshaces un +1).' }] },
  ] },

{ id: 'quiensoy', level: 1, emoji: '🕵️', title: '¿Quién soy?', cat: 'Tres pistas a la vez',
  q: 'Soy un número de **3 cifras**:\n\n• Mis tres cifras **suman 6**.\n• Mi cifra de las **centenas** es **el doble de** mi cifra de las **unidades**.\n• Soy un número **par**.\n\n¿Quién soy?',
  qSay: 'Soy un número de tres cifras. Mis tres cifras suman seis. Mi cifra de las centenas es el doble de mi cifra de las unidades. Soy un número par. ¿Quién soy?',
  ask: '¿Qué número soy?', ph: 'Un número de 3 cifras', ans: { num: 402, also: [] },
  traps: [{ v: 231, m: 'Cumple las dos primeras pistas, ¡bien! Pero ¿es **par**?' },
    { v: 204, m: 'Ahí las **unidades** (4) son el doble de las centenas (2). Tiene que ser al revés: las **centenas**, el doble de las unidades.' },
    { v: 420, m: 'Aquí las unidades son 0, y el doble de 0 es 0, no 4.' },
    { v: 240, m: 'Suman 6 y es par, pero 2 no es el doble de 0.' },
    { v: 114, m: 'Suman 6 y es par, pero 1 no es el doble de 4.' },
    { v: 411, m: 'Suman 6, pero 4 no es el doble de 1. ¿Y es par?' },
    { v: 123, m: 'Suman 6, pero las centenas (1) no son el doble de las unidades (3). Y no es par.' },
    { v: 222, m: 'Suman 6 y es par, pero 2 no es el doble de 2.' },
    { v: 132, m: 'Suman 6 y es par, pero las centenas (1) no son el doble de las unidades (2). ¡Es al revés!' },
    { v: 600, m: 'Suman 6 y es par, pero 6 no es el doble de 0.' },
    { v: 312, m: 'Suman 6 y es par, pero 3 no es el doble de 2.' }],
  why: '¿Y si las cifras sumaran **9** (con las otras dos pistas iguales)?',
  hints: ['Empieza por la pista que **más limita**: si sabes las unidades, ya sabes las centenas.',
    'Las unidades no pueden ser 0 (las centenas serían 0). Prueba con unidades **1**, **2**, **3**…',
    'Con unidades 1: centenas 2, decenas 6 − 3 = 3 → 231. ¿Y con unidades 2? ¿Y con 3?',
    'Con unidades 3, las centenas serían 6 y ya se pasa de 6. Solo quedan 231 y 402. ¿Cuál es par?'],
  answer: '402', idea: '**Empieza por la pista que más limita**: elegir las unidades decide también las centenas. Después solo quedan pocas opciones para comprobar.',
  steps: ['Las unidades deciden las centenas (el doble). Las unidades no pueden ser 0.', 'Unidades 1 → centenas 2 → decenas 3 → **231**. Unidades 2 → centenas 4 → decenas 0 → **402**.', 'Con unidades 3 o más, las centenas (6 o más) ya se pasan de 6.', 'Solo 402 es par → **402**.'],
  film: [
    { clear: true, say: 'Empezamos por la pista que más limita: si elegimos las unidades, las centenas son el doble. Las unidades no pueden ser cero, porque entonces el número empezaría por cero.', show: [{ t: 'tbl', k: 't', head: true, rows: [['U', 'C = 2 × U', 'D = 6 − C − U', 'número']] }] },
    { say: 'Unidades uno: centenas dos, y las decenas tres para sumar seis. Doscientos treinta y uno. Unidades dos: centenas cuatro, decenas cero. Cuatrocientos dos. Unidades tres: centenas seis, ¡ya nos pasamos de seis! Y con más, todavía peor.', show: [{ t: 'tbl', k: 't', head: true, rows: [['U', 'C = 2 × U', 'D = 6 − C − U', 'número'], ['1', '2', '3', '231'], ['2', '4', '0', '402'], ['3', '6', '✗', '—']] }] },
    { say: 'Quedan dos candidatos. Doscientos treinta y uno es impar. Cuatrocientos dos es par. ¡Ese soy yo!', show: [{ t: 'row', k: 'r', items: ['~231', '!402'] }, { t: 'eq', k: 'e', x: '4 + 0 + 2 = 6 · 4 = 2 × 2 · par ✓' }, { t: 'ans', x: '402' }] },
    { clear: true, say: 'La idea clave: empieza por la pista que más limita, y luego comprueba las pocas opciones que quedan.', show: [{ t: 'ans', x: '402' }, { t: 'idea', x: '**Empieza por la pista que más limita**: elegir las unidades decide también las centenas. Después solo quedan pocas opciones para comprobar.' }] },
  ] },

{ id: 'cociente', level: 2, emoji: '➗', title: 'La división sin hacerla', cat: 'Dividendo y divisor',
  q: 'Sabes que **1260 : 36 = 35** (división exacta).\n\nUsa ese resultado, sin hacer la división, para decir cuánto da **2520 : 18**.',
  qSay: 'Sabes que mil doscientos sesenta entre treinta y seis da treinta y cinco, y es una división exacta. Usa ese resultado, sin hacer la división, para decir cuánto da dos mil quinientos veinte entre dieciocho.',
  ask: '¿Cuánto da?', ph: 'Un número', ans: { num: 140, also: [35, 70, 2, 4] },
  traps: [{ v: 35, m: 'Si multiplicas los dos por 2, el cociente no cambia. Aquí no: 1260 → 2520 (el **doble**) y 36 → 18 (la **mitad**).' },
    { v: 70, m: 'Has contado solo **uno** de los cambios. Mira qué pasa con el dividendo (1260 → 2520) **y** con el divisor (36 → 18).' },
    { v: 17, m: 'Al dividir entre un número **más pequeño**, el resultado sale **más grande**, no más pequeño.' },
    { v: 9, m: 'Al dividir entre un número **más pequeño** (entre menos), a cada uno le toca **más**, no menos.' },
    { v: 280, m: 'Te has pasado: el dividendo se duplica (× 2) y el divisor se hace la mitad (otro × 2). ¿Cuántas veces mayor sale?' },
    { v: 2520, m: 'Ese es el dividendo. Buscamos el resultado de 2520 : 18.' }],
  why: '¿Y cuánto da **630 : 9**? (Sin dividir de nuevo.)',
  hints: ['Compara las dos divisiones: ¿qué le pasa al **dividendo** (1260 → 2520)? ¿Y al **divisor** (36 → 18)?',
    'El dividendo se **duplica**: si repartes el doble entre los mismos, cada uno recibe el doble.',
    'El divisor se hace la **mitad**: si repartes lo mismo entre la mitad de personas, cada una recibe el doble.',
    'Las dos cosas a la vez: el doble del doble. 35 × 2 × 2 = …'],
  answer: '140', idea: '**Dividendo y divisor**: si el dividendo se duplica, el cociente se duplica; si el divisor se hace la mitad, el cociente también se duplica. Las dos cosas a la vez: × 4.',
  steps: ['1260 → 2520: el dividendo se **duplica** → el cociente se duplica: 70.', '36 → 18: el divisor se hace la **mitad** → el cociente se duplica otra vez: 140.', 'Prueba: 18 × 140 = 2520 ✓.', 'Resultado: **140**.'],
  film: [
    { clear: true, say: 'Comparamos las dos divisiones. El dividendo pasa de mil doscientos sesenta a dos mil quinientos veinte: se duplica. Si repartes el doble, cada parte es el doble.', show: [{ t: 'eq', k: 'a', x: '1260 : 36 = **35**' }, { t: 'eq', k: 'b', x: '**2520** : 36 = 70 (× 2)' }] },
    { say: 'Y el divisor pasa de treinta y seis a dieciocho: se hace la mitad. Si repartes entre la mitad, cada parte vuelve a ser el doble.', show: [{ t: 'eq', k: 'a', x: '1260 : 36 = **35**' }, { t: 'eq', k: 'b', x: '**2520** : 36 = 70 (× 2)' }, { t: 'eq', k: 'c', x: '2520 : **18** = 140 (× 2 otra vez)' }] },
    { say: 'El doble del doble: treinta y cinco por cuatro, ciento cuarenta. Comprobamos: dieciocho por ciento cuarenta, dos mil quinientos veinte.', show: [{ t: 'row', k: 'r', items: ['35', '× 2', '70', '× 2', '!140'] }, { t: 'eq', k: 'd', x: 'prueba: 18 × 140 = **2520** ✓' }, { t: 'ans', x: '140' }] },
    { clear: true, say: 'La idea clave: más dividendo, más cociente; menos divisor, más cociente. Si pasan las dos cosas, se multiplican.', show: [{ t: 'ans', x: '140' }, { t: 'idea', x: '**Dividendo y divisor**: si el dividendo se duplica, el cociente se duplica; si el divisor se hace la mitad, el cociente también se duplica. Las dos cosas a la vez: × 4.' }] },
  ] },

{ id: 'estimacion', level: 3, emoji: '🧾', title: 'La suma redondeada', cat: 'El borde del redondeo',
  q: 'Leo compró tres cosas. Redondeando cada precio a las **centenas**, le salían **400 €**, **500 €** y **600 €**: en total, unos **1500 €**.\n\nLos precios reales eran números **enteros** de euros (sin céntimos). ¿Cuál es la **mayor** cantidad que pudo pagar de verdad?',
  qSay: 'Leo compró tres cosas. Redondeando cada precio a las centenas, le salían cuatrocientos, quinientos y seiscientos euros: en total, unos mil quinientos euros. Los precios reales eran números enteros de euros, sin céntimos. ¿Cuál es la mayor cantidad que pudo pagar de verdad?',
  ask: '¿Cuántos euros como máximo?', ph: 'Un número', ans: { num: 1647, also: [449, 549, 649, 1500] },
  traps: [{ v: 1500, m: 'Eso es la **estimación**. Los precios reales pueden ser un poco más altos: ¿cuál es el precio más alto que se redondea a 400?' },
    { v: 1650, m: '¡Ojo! 450 se redondea a **500**, no a 400. ¿Cuál es el mayor número que se redondea a 400?' },
    { v: 1797, m: '499 se redondea a **500**, no a 400. Recuerda: si la **cifra de las decenas** es 5 o más, se redondea hacia arriba.' },
    { v: 1350, m: 'Esa es la suma **más pequeña** posible. Te piden la **mayor**.' },
    { v: 1800, m: 'Eso sería redondear **hacia arriba** cada precio. Busca el mayor número que **todavía** se redondea a 400, a 500 y a 600.' },
    { v: 147, m: 'Eso es lo que se pasa de la estimación. Te piden la **cantidad total** que pudo pagar.' },
    { v: 1649, m: 'Revisa cada precio: ¿cuál es el mayor que se redondea a 400? ¿Y a 500? ¿Y a 600?' }],
  why: '¿Y cuál es la **menor** cantidad que pudo pagar?',
  hints: ['Piensa en un solo precio: ¿qué números se redondean a **400**?',
    'Se redondean a 400 los números del **350** al **449**. (El 450 ya se redondea a 500.)',
    'El mayor que se redondea a 400 es 449; a 500, **549**; a 600, **649**.',
    'Suma los tres más grandes: 449 + 549 + 649 = …'],
  answer: '1647 €', idea: '**El borde del redondeo**: a las centenas, un número se queda abajo si su cifra de las decenas es 0, 1, 2, 3 o 4. El mayor que se redondea a 400 es 449, ¡no 450!',
  steps: ['A las centenas: se redondean a 400 los números del 350 al 449 (450 ya va a 500).', 'Los mayores posibles: **449**, **549** y **649**.', '449 + 549 + 649 = **1647**.', 'La suma real puede pasarse de la estimación hasta 147 €.'],
  film: [
    { clear: true, say: '¿Qué precios se redondean a cuatrocientos? Desde trescientos cincuenta hasta cuatrocientos cuarenta y nueve. Cuatrocientos cincuenta ya se redondea a quinientos.', show: [{ t: 'row', k: 'a', items: ['349 → 300', '!350 … 449 → 400', '450 → 500'] }] },
    { say: 'Para pagar lo máximo, cogemos el mayor de cada grupo: cuatrocientos cuarenta y nueve, quinientos cuarenta y nueve y seiscientos cuarenta y nueve.', show: [{ t: 'tbl', k: 't', head: true, rows: [['redondeo', '400', '500', '600'], ['precio real máximo', '!449', '!549', '!649']] }] },
    { say: 'Sumamos: mil seiscientos cuarenta y siete euros. Ciento cuarenta y siete más que la estimación.', show: [{ t: 'tbl', k: 't', head: true, rows: [['redondeo', '400', '500', '600'], ['precio real máximo', '449', '549', '649']] }, { t: 'eq', k: 'e', x: '449 + 549 + 649 = **1647**' }, { t: 'ans', x: '1647 €' }] },
    { clear: true, say: 'La idea clave: el borde del redondeo. El mayor número que se redondea a cuatrocientos es cuatrocientos cuarenta y nueve, no cuatrocientos cincuenta.', show: [{ t: 'ans', x: '1647 €' }, { t: 'idea', x: '**El borde del redondeo**: a las centenas, un número se queda abajo si su cifra de las decenas es 0, 1, 2, 3 o 4. El mayor que se redondea a 400 es 449, ¡no 450!' }] },
  ] },

{ id: 'alreves', level: 4, emoji: '🔁', title: 'El número al revés', cat: 'Decenas y unidades',
  q: 'Coges un número de **dos cifras** y le **restas** el mismo número escrito **al revés**. Por ejemplo: 82 − 28 = 54.\n\n¿**Cuántos** números de dos cifras dan exactamente **36** al hacer esto? (Ninguna de las dos cifras puede ser 0.)',
  qSay: 'Coges un número de dos cifras y le restas el mismo número escrito al revés. Por ejemplo: ochenta y dos menos veintiocho, cincuenta y cuatro. ¿Cuántos números de dos cifras dan exactamente treinta y seis al hacer esto? Ninguna de las dos cifras puede ser cero.',
  ask: '¿Cuántos números?', ph: 'Un número', ans: { num: 5, also: [51, 62, 73, 84, 95, 4, 9] },
  traps: [{ v: 1, m: 'Hay más de uno. Prueba 51 − 15 y 62 − 26: ¿qué pasa?' },
    { v: 6, m: 'Mira bien: ¿alguno tiene un **0**? Las cifras no pueden ser 0.' },
    { v: 4, m: '¡Bien visto que las cifras se diferencian en **4**! Pero te preguntan **cuántos** números lo cumplen.' },
    { v: 9, m: 'El 9 es la clave (cada vez sale un múltiplo de 9), pero te preguntan **cuántos** números dan 36.' },
    { v: 3, m: 'Te faltan algunos. Si las cifras se diferencian en 4, ¿con qué cifras de las unidades puede funcionar? Prueba desde el 1.' },
    { v: 10, m: 'Fíjate: el número tiene que ser **mayor** que su revés para que la resta dé 36. ¿Has contado también los de al revés (15, 26…)?' },
    { v: 51, m: '51 − 15 = 36: ese funciona. Te preguntan **cuántos** números hay: cuéntalos.' },
    { v: 95, m: '95 − 59 = 36: ese funciona. Te preguntan **cuántos** números hay: cuéntalos.' },
    { v: 36, m: '36 es lo que tiene que dar la resta. Te preguntan **cuántos** números lo consiguen.' },
    { v: 54, m: '54 es el resultado del ejemplo. Te preguntan por 36 y por **cuántos** números.' }],
  why: '¿Y cuántos dan **54**?',
  hints: ['Prueba con el ejemplo y con alguno más: 82 − 28 = 54, 51 − 15 = 36, 73 − 37 = … ¿Ves algo?',
    'Fíjate en la **diferencia entre las dos cifras**: en 82 es 8 − 2 = 6, y la resta da 54 = 9 × 6.',
    'Siempre sale **9 × (cifra de las decenas − cifra de las unidades)**. Para que dé 36, las cifras se tienen que diferenciar en 36 : 9 = 4.',
    'Las decenas son 4 más que las unidades, y ninguna es 0: 51, 62, … ¿hasta dónde?'],
  answer: '5 números (51, 62, 73, 84, 95)', idea: '**Decenas y unidades**: al restar un número de dos cifras y su revés, las decenas valen 10 y las unidades 1, así que siempre sale **9 × la diferencia de las cifras**.',
  steps: ['AB − BA: la cifra A vale 10 en un número y 1 en el otro → 9 × A; la B, al revés → − 9 × B.', 'AB − BA = 9 × (A − B). Para 36: A − B = 4.', 'A − B = 4 sin ceros: 51, 62, 73, 84, 95.', 'Son **5** números.'],
  film: [
    { clear: true, say: 'Probemos unos cuantos: ochenta y dos menos veintiocho, cincuenta y cuatro. Setenta y tres menos treinta y siete, treinta y seis. ¿Qué tienen en común?', show: [{ t: 'tbl', k: 't', head: true, rows: [['número', '82', '73', '51'], ['resta', '82 − 28 = 54', '73 − 37 = 36', '51 − 15 = 36'], ['cifras', '8 − 2 = 6', '7 − 3 = 4', '5 − 1 = 4']] }] },
    { say: 'La resta es siempre nueve por la diferencia de las cifras. Cincuenta y cuatro es nueve por seis. Treinta y seis es nueve por cuatro.', show: [{ t: 'eq', k: 'e', x: 'número − revés = **9 ×** (decenas − unidades)' }, { t: 'eq', k: 'f', x: '36 = 9 × **4** → las cifras se diferencian en 4' }] },
    { say: '¿Por qué? Ochenta y dos menos veintiocho: ochenta menos veinte son sesenta, y dos menos ocho son menos seis. Sesenta menos seis, cincuenta y cuatro: nueve veces seis. Así que buscamos números con las decenas cuatro más grandes que las unidades, para que el número sea el mayor, y sin ceros.', show: [{ t: 'eq', k: 'f', x: '36 = 9 × **4** → las cifras se diferencian en 4' }, { t: 'row', k: 'r', items: ['!51', '!62', '!73', '!84', '!95'] }, { t: 'ans', x: '5 números' }] },
    { clear: true, say: 'La idea clave: decenas y unidades. Un número menos su revés es siempre nueve por la diferencia de sus cifras.', show: [{ t: 'ans', x: '5 números' }, { t: 'idea', x: '**Decenas y unidades**: al restar un número de dos cifras y su revés, las decenas valen 10 y las unidades 1, así que siempre sale **9 × la diferencia de las cifras**.' }] },
  ] },

{ id: 'hueveras', level: 1, emoji: '🥚', title: 'Las hueveras llenas', cat: 'Lo que falta',
  q: 'La granjera tiene **50 huevos** y los guarda en **hueveras de 12**.\n\nQuiere guardar **todos** los huevos y que **todas** las hueveras que use queden **llenas**, sin ningún huevo suelto.\n\n¿Cuántos huevos **más** necesita, como **mínimo**?',
  qSay: 'La granjera tiene cincuenta huevos y los guarda en hueveras de doce. Quiere guardar todos los huevos y que todas las hueveras que use queden llenas, sin ningún huevo suelto. ¿Cuántos huevos más necesita, como mínimo?',
  ask: '¿Cuántos huevos más?', ph: 'Un número', ans: { num: 10, also: [4, 2, 5, 60, 12] },
  traps: [{ v: 2, m: '2 son los huevos que **sobran**. Pero te preguntan cuántos huevos **más** necesita para que no sobre ninguno.' },
    { v: 4, m: '4 son las hueveras que se llenan. Te preguntan cuántos huevos **más** necesita.' },
    { v: 5, m: '5 hueveras harían falta, ¡bien! Pero te preguntan cuántos **huevos** más.' },
    { v: 60, m: '60 huevos llenan 5 hueveras, ¡bien! Pero ya tiene 50: ¿cuántos le **faltan**?' },
    { v: 12, m: 'Una huevera entera no hace falta: la quinta ya tiene algunos huevos. ¿Cuántos?' },
    { v: 48, m: '48 son los huevos de las 4 hueveras llenas. ¿Cuántos **más** hacen falta?' },
    { v: 8, m: 'Revisa qué número **sobra** al dividir 50 : 12.' },
    { v: 38, m: 'Has restado 50 − 12. Mejor: ¿cuántas hueveras llenas salen y cuántos huevos sobran?' },
    { v: 14, m: 'Revisa: 4 hueveras llenas son 48 huevos. Sobran 2. ¿Cuántos faltan para llegar a 12?' },
    { v: 22, m: 'Se puede con menos: no hace falta llenar 6 hueveras, basta con completar la quinta.' }],
  why: '¿Y si tuviera **75 huevos**?',
  hints: ['¿Cuántas hueveras llenas puede hacer con 50 huevos? ¿Le sobra alguno?',
    '50 : 12 = 4 y sobran **2** (4 × 12 = 48).',
    'Esos 2 huevos sueltos van a una quinta huevera. ¿Cuántos le faltan para tener 12?',
    'Faltan 12 − 2 = …'],
  answer: '10 huevos', idea: '**Lo que falta** para llenar otra huevera no es el resto: es lo que le falta al resto para llegar al divisor (12 − 2).',
  steps: ['50 : 12 = 4 hueveras llenas y sobran **2** huevos.', 'Los 2 sueltos van a una quinta huevera.', 'Le faltan 12 − 2 = **10** huevos.', 'Prueba: 50 + 10 = 60 = 5 × 12 ✓.'],
  film: [
    { clear: true, say: 'Repartimos cincuenta huevos en hueveras de doce: caben cuatro hueveras llenas, cuarenta y ocho huevos, y sobran dos.', show: [{ t: 'eq', k: 'e', x: '50 : 12 = **4** y sobran **2**' }, { t: 'row', k: 'r', items: ['12', '12', '12', '12', '!2'] }] },
    { say: 'Esos dos huevos van a una quinta huevera. Para llenarla le faltan diez: doce menos dos.', show: [{ t: 'row', k: 'r', items: ['12', '12', '12', '12', '!2 + 10'] }, { t: 'eq', k: 'f', x: '12 − 2 = **10**' }] },
    { say: 'Comprobamos: cincuenta más diez, sesenta, que son cinco hueveras justas.', show: [{ t: 'eq', k: 'g', x: '50 + 10 = 60 = 5 × 12 ✓' }, { t: 'ans', x: '10 huevos' }] },
    { clear: true, say: 'La idea clave: lo que falta no es el resto, es lo que le falta al resto para llegar a doce.', show: [{ t: 'ans', x: '10 huevos' }, { t: 'idea', x: '**Lo que falta** para llenar otra huevera no es el resto: es lo que le falta al resto para llegar al divisor (12 − 2).' }] },
  ] },

{ id: 'manchas', level: 2, emoji: '🫗', title: 'Las manchas de tinta', cat: 'Acotar',
  q: 'Se ha caído tinta sobre la libreta y han quedado **dos cifras tapadas** (■) en esta multiplicación:\n\n**■4 × 9 = 6■6**\n\n¿Cuál es el número **■4** (el primer factor)?',
  qSay: 'Se ha caído tinta sobre la libreta y han quedado dos cifras tapadas en esta multiplicación: un número de dos cifras que acaba en cuatro, por nueve, da un número de tres cifras que empieza por seis y acaba en seis. ¿Cuál es el primer factor?',
  ask: '¿Cuál es el primer factor?', ph: 'Un número de 2 cifras', ans: { num: 74, also: [9, 666, 6] },
  traps: [{ v: 64, m: 'Prueba: 64 × 9 = 576. No empieza por 6.' },
    { v: 84, m: 'Prueba: 84 × 9 = 756. Se pasa: tiene que empezar por 6.' },
    { v: 666, m: '666 es el **resultado**, ¡bien! Pero te preguntan el **primer factor**: ■4.' },
    { v: 7, m: '¡El 7 es la cifra tapada! Escribe el número entero: ■4 con el 7 en su sitio.' },
    { v: 4, m: 'El 4 ya se ve. Te preguntan el número entero de dos cifras.' },
    { v: 54, m: 'Prueba: 54 × 9 = 486. Se queda corto: tiene que llegar a seiscientos y pico.' },
    { v: 94, m: 'Prueba: 94 × 9 = 846. Se pasa mucho.' },
    { v: 67, m: 'Está en la zona buena, pero tiene que acabar en **4**.' },
    { v: 77, m: 'Está en la zona buena, pero tiene que acabar en **4**.' },
    { v: 6, m: 'El 6 es la cifra tapada del **resultado**. Te piden el primer factor.' },
    { v: 70, m: 'Casi: 70 × 9 = 630 está en la zona buena, pero el número tiene que acabar en **4**.' }],
  why: '¿Y si fuera **■3 × 8 = 5■4**? ¡Cuidado: puede haber más de una respuesta!',
  hints: ['El resultado está entre **600** y **699**. ¿Entre qué números tiene que estar ■4?',
    'Prueba con decenas: 60 × 9 = 540, 70 × 9 = 630, 80 × 9 = 720. ¿Cuál cae entre 600 y 699? Entonces ■4 está en los setenta.',
    'El único número de los setenta que acaba en 4 es…',
    'Comprueba: 74 × 9 = …'],
  answer: '74 (74 × 9 = 666)', idea: '**Acotar**: si sabes entre qué números está el resultado, sabes entre qué números está el factor. Luego solo quedan uno o dos candidatos.',
  steps: ['El resultado 6■6 está entre 600 y 699.', 'Probando: 66 × 9 = 594 se queda corto y 78 × 9 = 702 se pasa. Así que ■4 está entre 67 y 77.', 'El único que acaba en 4 es **74**.', 'Prueba: 74 × 9 = **666** ✓ (la cifra tapada del resultado es 6).'],
  film: [
    { clear: true, say: 'El resultado empieza por seis: está entre seiscientos y seiscientos noventa y nueve. ¿Qué números, multiplicados por nueve, caen ahí?', show: [{ t: 'eq', k: 'e', x: '■4 × 9 = **6**■6 → entre 600 y 699' }] },
    { say: 'Sesenta y siete por nueve, seiscientos tres. Setenta y siete por nueve, seiscientos noventa y tres. Sesenta y seis por nueve se queda corto y setenta y ocho se pasa. Así que el número está entre sesenta y siete y setenta y siete.', show: [{ t: 'eq', k: 'e', x: '■4 × 9 = **6**■6 → entre 600 y 699' }, { t: 'eq', k: 'f', x: '66 × 9 = 594 ✗ · 67 × 9 = 603 · 77 × 9 = 693 · 78 × 9 = 702 ✗' }] },
    { say: 'Y tiene que acabar en cuatro. Entre sesenta y siete y setenta y siete solo está el setenta y cuatro. Setenta y cuatro por nueve, seiscientos sesenta y seis.', show: [{ t: 'row', k: 'r', items: ['~64', '!74', '~84'] }, { t: 'eq', k: 'g', x: '**74** × 9 = **666** ✓' }, { t: 'ans', x: '74' }] },
    { clear: true, say: 'La idea clave: acotar. Si sabes dónde cae el resultado, sabes dónde está el factor.', show: [{ t: 'ans', x: '74' }, { t: 'idea', x: '**Acotar**: si sabes entre qué números está el resultado, sabes entre qué números está el factor. Luego solo quedan uno o dos candidatos.' }] },
  ] },

{ id: 'examen', level: 3, emoji: '📝', title: 'El concurso con puntos negativos', cat: 'Cambiar uno por otro',
  q: 'En un concurso de **20 preguntas**, cada **acierto** suma **5 puntos** y cada **fallo** resta **2 puntos**.\n\nLucía contestó **las 20** preguntas y sacó **51 puntos**.\n\n¿Cuántas preguntas **acertó**?',
  qSay: 'En un concurso de veinte preguntas, cada acierto suma cinco puntos y cada fallo resta dos puntos. Lucía contestó las veinte preguntas y sacó cincuenta y un puntos. ¿Cuántas preguntas acertó?',
  ask: '¿Cuántas acertó?', ph: 'Un número', ans: { num: 13, also: [7, 20, 65, 14, 51, 100, 49, 5] },
  traps: [{ v: 10, m: 'Ojo: 51 : 5 no sirve, porque los fallos **restan**. Prueba con 10 aciertos y mira cuántos puntos salen.' },
    { v: 11, m: 'Comprueba: 11 aciertos y 9 fallos dan 55 − 18 = 37 puntos. Le faltan.' },
    { v: 7, m: 'Has encontrado los **fallos**, ¡bien! Te preguntan los **aciertos**.' },
    { v: 15, m: 'Comprueba: 15 aciertos y 5 fallos dan 75 − 10 = 65 puntos. Se pasa.' },
    { v: 12, m: 'Comprueba: 12 aciertos y 8 fallos dan 60 − 16 = 44 puntos. Todavía le faltan puntos.' },
    { v: 14, m: 'Comprueba: 14 aciertos y 6 fallos dan 70 − 12 = 58 puntos. Se pasa.' },
    { v: 49, m: '49 son los puntos que le **faltan** para los 100, no las preguntas acertadas. ¿Cuánto pierde cada vez que un acierto pasa a fallo?' },
    { v: 17, m: 'Acierto y fallo no se compensan 5 − 2. Un fallo no solo resta 2: también te quita los 5 que sumaba el acierto.' },
    { v: 100, m: '100 serían los puntos si acertara todas. ¿Cuántas acertó de verdad?' },
    { v: 51, m: '51 son los puntos, no las preguntas acertadas.' }],
  why: '¿Y si hubiera sacado **23 puntos**?',
  hints: ['Imagina que las acierta **todas**: ¿cuántos puntos tendría?',
    'Con 20 aciertos tendría 100 puntos. Pero tiene 51: le faltan **49**.',
    'Cada vez que un acierto se convierte en fallo, pierde los 5 que sumaba **y además** le restan 2: pierde **7** puntos.',
    '49 : 7 = 7 fallos. Entonces, aciertos = 20 − 7 = …'],
  answer: '13 aciertos', idea: '**Cambiar uno por otro**: empieza suponiendo que todo es acierto y mira cuánto pierdes cada vez que cambias un acierto por un fallo (5 + 2 = 7).',
  steps: ['Si acertara las 20: 20 × 5 = **100** puntos.', 'Tiene 51 → le faltan 100 − 51 = **49**.', 'Cada fallo en vez de acierto quita 5 + 2 = **7** → 49 : 7 = **7** fallos.', 'Aciertos = 20 − 7 = **13**. Prueba: 13 × 5 − 7 × 2 = 65 − 14 = 51 ✓.'],
  film: [
    { clear: true, say: 'Imaginemos que Lucía las acierta todas: veinte por cinco, cien puntos. Pero tiene cincuenta y uno. Le faltan cuarenta y nueve.', show: [{ t: 'eq', k: 'a', x: '20 aciertos → 20 × 5 = **100**' }, { t: 'eq', k: 'b', x: '100 − 51 = **49** de menos' }] },
    { say: 'Cada vez que cambiamos un acierto por un fallo, pierde los cinco que ganaba y además le restan dos. Pierde siete. Cuarenta y nueve entre siete, siete fallos.', show: [{ t: 'eq', k: 'b', x: '100 − 51 = **49** de menos' }, { t: 'row', k: 'r', items: ['acierto → fallo', '− 5', '− 2', '!= − 7'] }, { t: 'eq', k: 'c', x: '49 : 7 = **7** fallos' }] },
    { say: 'Veinte menos siete, trece aciertos. Comprobamos: trece por cinco, sesenta y cinco; menos siete por dos, catorce. Cincuenta y uno.', show: [{ t: 'eq', k: 'c', x: '49 : 7 = **7** fallos → 20 − 7 = **13** aciertos' }, { t: 'eq', k: 'd', x: '13 × 5 − 7 × 2 = 65 − 14 = **51** ✓' }, { t: 'ans', x: '13 aciertos' }] },
    { clear: true, say: 'La idea clave: supón que todo es acierto y cuenta cuánto pierdes con cada cambio. ¡Siete, no cinco!', show: [{ t: 'ans', x: '13 aciertos' }, { t: 'idea', x: '**Cambiar uno por otro**: empieza suponiendo que todo es acierto y mira cuánto pierdes cada vez que cambias un acierto por un fallo (5 + 2 = 7).' }] },
  ] },

{ id: 'cifras2', level: 4, emoji: '🔢', title: 'Las cifras de 2³⁰', cat: 'Agrupar de diez en diez',
  q: 'Ya sabes que **2¹⁰ = 1024** (multiplicar diez doses).\n\n¿Cuántas **cifras** tiene **2³⁰** (multiplicar **treinta** doses)? No hace falta calcularlo entero.',
  qSay: 'Ya sabes que dos elevado a diez es mil veinticuatro: multiplicar diez doses. ¿Cuántas cifras tiene dos elevado a treinta, es decir, multiplicar treinta doses? No hace falta calcularlo entero.',
  ask: '¿Cuántas cifras?', ph: 'Un número', ans: { num: 10, also: [1024, 1000, 3, 2, 30, 9, 1073741824, 1000000000] },
  traps: [{ v: 9, m: '1000 × 1000 × 1000 tiene **9 ceros**… pero ¿cuántas **cifras** en total? ¡No te olvides del 1 de delante!' },
    { v: 12, m: '1024 tiene 4 cifras, pero al multiplicar no se suman las cifras así. Piensa en 1024 como **un poco más de 1000**.' },
    { v: 30, m: 'Hay 30 doses multiplicados, pero el resultado no tiene 30 cifras. Agrupa los doses de diez en diez.' },
    { v: 3072, m: 'Has multiplicado 1024 × 3. Pero 2³⁰ es 1024 × 1024 × 1024: se **multiplica** tres veces, no se suma.' },
    { v: 60, m: '2 × 30 = 60, pero 2³⁰ no es 2 × 30: es multiplicar 30 doses entre sí.' },
    { v: 11, m: 'Un poco más que mil millones no es **diez veces** más. ¿Llega 1024 × 1024 × 1024 a 10 000 000 000?' },
    { v: 4, m: 'Esas son las cifras de 1024; falta multiplicar.' },
    { v: 8, m: 'Cuenta bien: 1 000 000 000 tiene un 1 y 9 ceros.' },
    { v: 1000000000, m: 'Ese es (casi) el número; te pregunto cuántas **cifras** tiene.' },
    { v: 7, m: 'Ese sería 2²⁰ (dos grupos de diez doses). Aquí hay **tres** grupos.' }],
  why: '¿Y cuántas cifras tiene **2⁴⁰**?',
  hints: ['Agrupa los 30 doses en **tres grupos de diez**: 2³⁰ = 2¹⁰ × 2¹⁰ × 2¹⁰ = 1024 × 1024 × 1024.',
    '1024 es **casi 1000**. ¿Cuánto es 1000 × 1000 × 1000?',
    '1000 × 1000 × 1000 = 1 000 000 000: **mil millones**. ¿Cuántas cifras tiene?',
    '2³⁰ es un poco más que mil millones. Y 1024 es menos que 2000, así que 2³⁰ es menos que 2000 × 2000 × 2000 = 8 000 000 000: sigue teniendo las mismas cifras. Cuenta las de 1 000 000 000.'],
  answer: '10 cifras (2³⁰ = 1 073 741 824)', idea: '**Agrupar de diez en diez**: 2¹⁰ = 1024 es casi 1000. Así que cada grupo de diez doses añade unos **tres ceros**.',
  steps: ['2³⁰ = 2¹⁰ × 2¹⁰ × 2¹⁰ = 1024 × 1024 × 1024.', '1024 es un poco más que 1000 → 2³⁰ es un poco más que 1000 × 1000 × 1000 = 1 000 000 000.', 'Es más que 1 000 000 000, pero menos que 2000 × 2000 × 2000 = 8 000 000 000 → no llega a 10 000 000 000. Tiene **10** cifras.', '(De verdad: 2³⁰ = 1 073 741 824.)'],
  film: [
    { clear: true, say: 'Agrupamos los treinta doses en tres grupos de diez. Cada grupo es mil veinticuatro.', show: [{ t: 'eq', k: 'a', x: '2³⁰ = 2¹⁰ × 2¹⁰ × 2¹⁰ = **1024 × 1024 × 1024**' }] },
    { say: 'Mil veinticuatro es casi mil. Y mil por mil por mil es mil millones: un uno y nueve ceros. Diez cifras.', show: [{ t: 'eq', k: 'a', x: '2³⁰ = 2¹⁰ × 2¹⁰ × 2¹⁰ = **1024 × 1024 × 1024**' }, { t: 'eq', k: 'b', x: '1000 × 1000 × 1000 = **1 000 000 000** (10 cifras)' }] },
    { say: 'Como mil veinticuatro es un poquito más que mil, el resultado es un poco más que mil millones, pero es menos que dos mil por dos mil por dos mil, que son ocho mil millones. Sigue teniendo diez cifras. De verdad es mil setenta y tres millones setecientos cuarenta y un mil ochocientos veinticuatro. Diez cifras.', show: [{ t: 'eq', k: 'c', x: '2³⁰ = **1 073 741 824**' }, { t: 'ans', x: '10 cifras' }] },
    { clear: true, say: 'La idea clave: agrupa de diez en diez. Dos elevado a diez es casi mil, así que cada grupo añade unos tres ceros.', show: [{ t: 'ans', x: '10 cifras' }, { t: 'idea', x: '**Agrupar de diez en diez**: 2¹⁰ = 1024 es casi 1000. Así que cada grupo de diez doses añade unos **tres ceros**.' }] },
  ] },

{ id: 'millon', level: 1, emoji: '💶', title: 'El millón en fajos', cat: 'Cuenta los ceros',
  q: 'Un banco guarda **1 000 000 €** (un millón) en **billetes de 50 €**.\n\nLos billetes están atados en **fajos** (montones atados) de **100 billetes** cada uno.\n\n¿Cuántos **fajos** hay?',
  qSay: 'Un banco guarda un millón de euros en billetes de cincuenta euros. Los billetes están atados en fajos de cien billetes cada uno. ¿Cuántos fajos hay?',
  ask: '¿Cuántos fajos?', ph: 'Un número', ans: { num: 200, also: [20000, 5000, 50, 100, 1000000, 2, 10000] },
  traps: [{ v: 20000, m: '20 000 son los **billetes**, ¡bien! Ahora átalos en fajos de 100.' },
    { v: 2000, m: 'Cuenta bien los ceros: 5000 × 2000 ya pasa de un millón. Comprueba.' },
    { v: 20, m: 'Te faltan ceros. ¿Cuánto dinero hay en **un** fajo? 100 billetes de 50 €…' },
    { v: 5000, m: '5000 € hay en **un** fajo, ¡bien! ¿Cuántos fajos de 5000 € hacen un millón?' },
    { v: 10000, m: 'Eso saldría si cada fajo valiera solo 100 €. Pero cada fajo tiene 100 billetes de **50 €**.' },
    { v: 2, m: 'Te faltan muchos ceros. 2 fajos serían muy poco dinero: ¿cuánto vale un fajo?' }
    ,{ v: 2000000, m: 'Agrupar hace **menos** fajos que billetes, no más. ¿Multiplicas o divides?' }],
  why: '¿Y si los billetes fueran de **10 €**?',
  hints: ['Primero: ¿cuánto dinero hay en **un** fajo?',
    'Un fajo = 100 billetes de 50 € = **5000 €**.',
    '¿Cuántas veces cabe 5000 en 1 000 000? Piensa: 5000 × 2 = 10 000, y 10 000 × 100 = 1 000 000.',
    '5000 × 200 = 1 000 000.'],
  answer: '200 fajos', idea: '**Cuenta los ceros**: con números grandes, agrupa primero (un fajo = 5000 €) y luego mira cuántas veces cabe, contando los ceros con cuidado.',
  steps: ['Un fajo = 100 × 50 € = **5000 €**.', '1 000 000 : 5000 = **200** fajos.', 'Otra forma: 1 000 000 : 50 = 20 000 billetes, y 20 000 : 100 = **200** fajos.', 'Prueba: 200 × 5000 = 1 000 000 ✓.'],
  film: [
    { clear: true, say: 'Primero vemos cuánto dinero hay en un fajo: cien billetes de cincuenta euros, cinco mil euros.', show: [{ t: 'eq', k: 'a', x: '1 fajo = 100 × 50 € = **5000 €**' }] },
    { say: '¿Cuántos fajos de cinco mil hacen un millón? Cinco mil por dos, diez mil. Y diez mil por cien, un millón. Dos por cien, doscientos fajos.', show: [{ t: 'eq', k: 'a', x: '1 fajo = 100 × 50 € = **5000 €**' }, { t: 'row', k: 'r', items: ['5000', '× 2', '10 000', '× 100', '!1 000 000'] }, { t: 'eq', k: 'b', x: '2 × 100 = **200** fajos' }] },
    { say: 'Otra forma: un millón entre cincuenta son veinte mil billetes. Y veinte mil entre cien, doscientos fajos. Sale lo mismo.', show: [{ t: 'eq', k: 'c', x: '1 000 000 : 50 = 20 000 billetes → 20 000 : 100 = **200**' }, { t: 'ans', x: '200 fajos' }] },
    { clear: true, say: 'La idea clave: con números grandes, agrupa primero y cuenta los ceros con cuidado.', show: [{ t: 'ans', x: '200 fajos' }, { t: 'idea', x: '**Cuenta los ceros**: con números grandes, agrupa primero (un fajo = 5000 €) y luego mira cuántas veces cabe, contando los ceros con cuidado.' }] },
  ] },

{ id: 'serie', level: 2, emoji: '🪜', title: 'De cuatro en cuatro', cat: 'Saltos y números',
  q: 'Lola escribe una lista de números que empieza en **3** y va **de 4 en 4**:\n\n**3, 7, 11, 15, 19, …**\n\nSigue hasta llegar al **99**. ¿En qué **lugar** de la lista está el 99? (El 3 está en el lugar 1, el 7 en el lugar 2…)',
  qSay: 'Lola escribe una lista de números que empieza en tres y va de cuatro en cuatro: tres, siete, once, quince, diecinueve… Sigue hasta llegar al noventa y nueve. ¿En qué lugar de la lista está el noventa y nueve? El tres está en el lugar uno, el siete en el lugar dos…',
  ask: '¿En qué lugar?', ph: 'Un número', ans: { num: 25, also: [96, 24, 4, 3, 99] },
  traps: [{ v: 24, m: '¡Muy cerca! 24 cuenta algo, pero no es el lugar. Mira el principio de la lista: ¿el 7 está en el lugar 1 o en el 2?' },
    { v: 96, m: '96 es la distancia del 3 al 99. ¿Cuántos saltos de 4 son?' },
    { v: 33, m: 'La lista va de **4** en 4, no de 3 en 3.' },
    { v: 26, m: 'Te pasas un poco. Comprueba con el principio de la lista: 3, 7, 11… ¿en qué lugar está cada uno?' },
    { v: 23, m: 'Te faltan lugares. Cuenta los saltos (96 : 4) y piensa en dónde está el primer número.' },
    { v: 97, m: '97 sería si cada salto fuera de 1. Pero la lista va de 4 en 4: ¿cuántos saltos son?' },
    { v: 32, m: 'Divides entre 3. La lista va de **4** en 4.' },
    { v: 100, m: '100 es el siguiente número, no un lugar. ¿Cuántos saltos de 4 hay hasta el 99?' },
    { v: 99, m: '99 es el **número**. Te preguntan en qué **lugar** de la lista está.' }],
  why: '¿Qué número está en el lugar **50**?',
  hints: ['Comprueba con números pequeños: el 7 está a **1 salto** del 3 y ocupa el lugar **2**. El 11, a 2 saltos, en el lugar 3.',
    'El lugar es siempre **saltos + 1**. ¿Cuántos saltos de 4 hay del 3 al 99?',
    'Del 3 al 99 hay 99 − 3 = 96. Y 96 : 4 = **24** saltos.',
    '24 saltos → lugar 24 + 1 = …'],
  answer: 'El lugar 25', idea: '**Saltos y números**: en una lista que va de 4 en 4, el lugar de un número es **saltos + 1**, porque el primero ya ocupa un lugar sin saltar.',
  steps: ['Del 3 al 99 hay 99 − 3 = 96.', '96 : 4 = **24** saltos de 4.', 'El 3 está en el lugar 1 (0 saltos), así que tras 24 saltos estamos en el lugar 24 + 1 = **25**.', 'Comprobación: 3 + 24 × 4 = 99 ✓.'],
  film: [
    { clear: true, say: 'Fíjate en los primeros: el tres está en el lugar uno, sin saltar. El siete, un salto, en el lugar dos. El once, dos saltos, en el lugar tres. El lugar es siempre saltos más uno.', show: [{ t: 'tbl', k: 't', head: true, rows: [['número', '3', '7', '11', '15'], ['saltos de 4', '0', '1', '2', '3'], ['lugar', '1', '2', '3', '4']] }] },
    { say: '¿Cuántos saltos hay del tres al noventa y nueve? Noventa y nueve menos tres, noventa y seis. Y noventa y seis entre cuatro, veinticuatro saltos.', show: [{ t: 'eq', k: 'e', x: '99 − 3 = 96 → 96 : 4 = **24** saltos' }] },
    { say: 'Veinticuatro saltos, más uno: el lugar veinticinco. Comprobamos: tres más veinticuatro por cuatro, noventa y nueve.', show: [{ t: 'eq', k: 'e', x: '99 − 3 = 96 → 96 : 4 = **24** saltos' }, { t: 'eq', k: 'f', x: 'lugar = 24 + 1 = **25** · 3 + 24 × 4 = 99 ✓' }, { t: 'ans', x: 'Lugar 25' }] },
    { clear: true, say: 'La idea clave: saltos y números no son lo mismo. El lugar es saltos más uno.', show: [{ t: 'ans', x: 'Lugar 25' }, { t: 'idea', x: '**Saltos y números**: en una lista que va de 4 en 4, el lugar de un número es **saltos + 1**, porque el primero ya ocupa un lugar sin saltar.' }] },
  ] },

{ id: 'merienda', level: 3, emoji: '🥪', title: 'La merienda de Ana y Bea', cat: 'Dos compras, una pregunta',
  q: 'En la cafetería del cole:\n\n• **Ana** compra **3 bocadillos** y **2 zumos**, y paga **13 €**.\n• **Bea** compra **2 bocadillos** y **3 zumos**, y paga **12 €**.\n\nTodos los bocadillos cuestan lo mismo, y todos los zumos también. ¿Cuántos euros cuestan **1 bocadillo y 1 zumo** juntos?',
  qSay: 'En la cafetería del cole, Ana compra tres bocadillos y dos zumos, y paga trece euros. Bea compra dos bocadillos y tres zumos, y paga doce euros. Todos los bocadillos cuestan lo mismo, y todos los zumos también. ¿Cuántos euros cuestan un bocadillo y un zumo juntos?',
  ask: '¿Cuántos euros?', ph: 'Un número', ans: { num: 5, also: [13, 12, 25, 3, 2, 1, 10] },
  traps: [{ v: 25, m: '25 € es lo que pagan **las dos juntas**. ¿Cuántos bocadillos y cuántos zumos hay en total en esas dos compras?' },
    { v: 6, m: 'Comprueba tu respuesta con las **dos** compras a la vez.' },
    { v: 4, m: 'Comprueba tu respuesta con las **dos** compras a la vez.' },
    { v: 3, m: 'Ese número aparece en el enunciado. Te preguntan por un bocadillo **y** un zumo, juntos.' },
    { v: 2, m: 'Ese número aparece en el enunciado. Te preguntan por un bocadillo **y** un zumo, juntos.' },
    { v: 1, m: '13 − 12 = 1 compara lo que pagan Ana y Bea, no lo que cuestan un bocadillo y un zumo. ¿Qué te piden?' },
    { v: 10, m: '10 son los artículos en total. Piensa en parejas de bocadillo y zumo.' }],
  why: '¿Y si Ana hubiera pagado **14 €** y Bea **11 €**? ¿Cambia la respuesta?',
  hints: ['No hace falta saber primero cuánto cuesta cada cosa. Prueba a **juntar** las dos compras.',
    'Juntas, Ana y Bea han comprado 3 + 2 = **5 bocadillos** y 2 + 3 = **5 zumos**.',
    'Y han pagado 13 + 12 = **25 €** por 5 bocadillos y 5 zumos.',
    '5 bocadillos y 5 zumos son **5 veces** «1 bocadillo y 1 zumo». 25 : 5 = …'],
  answer: '5 €', idea: '**Junta las dos compras**: 3 + 2 bocadillos y 2 + 3 zumos dan 5 de cada. 25 € : 5 = 5 € por cada pareja, sin calcular cada precio.',
  steps: ['Juntamos las dos compras: 3 + 2 = **5 bocadillos** y 2 + 3 = **5 zumos**.', 'Juntas pagan 13 + 12 = **25 €**.', '5 bocadillos y 5 zumos = 5 parejas de «bocadillo + zumo». 25 : 5 = **5 €**.', '(Si quieres los precios: Ana compra un bocadillo más que Bea y un zumo menos, y paga 1 € más, así que el bocadillo cuesta 1 € más que el zumo. Juntos suman 5, así que bocadillo 3 € y zumo 2 €. Comprueba: 3 × 3 + 2 × 2 = 13 ✓, 2 × 3 + 3 × 2 = 12 ✓.)'],
  film: [
    { clear: true, say: 'No hace falta averiguar cada precio. Juntamos las dos compras: tres más dos, cinco bocadillos. Dos más tres, cinco zumos.', show: [{ t: 'tbl', k: 't', head: true, rows: [['', '🥪', '🧃', '€'], ['Ana', '3', '2', '13'], ['Bea', '2', '3', '12'], ['juntas', '!5', '!5', '!25']] }] },
    { say: 'Cinco bocadillos y cinco zumos son cinco parejas de bocadillo y zumo. Veinticinco entre cinco, cinco euros cada pareja.', show: [{ t: 'eq', k: 'e', x: '5 × (🥪 + 🧃) = 25 € → 🥪 + 🧃 = 25 : 5 = **5 €**' }, { t: 'ans', x: '5 €' }] },
    { say: 'Y si quieres los precios: Ana se lleva un bocadillo más y un zumo menos que Bea, y paga un euro más. Así que el bocadillo cuesta un euro más que el zumo. Juntos suman cinco: tres euros el bocadillo y dos el zumo.', show: [{ t: 'eq', k: 'f', x: '🥪 = 3 €, 🧃 = 2 € · 3 × 3 + 2 × 2 = 13 ✓ · 2 × 3 + 3 × 2 = 12 ✓' }] },
    { clear: true, say: 'La idea clave: a veces no hace falta saberlo todo. Junta las dos compras y la pregunta se responde sola.', show: [{ t: 'ans', x: '5 €' }, { t: 'idea', x: '**Junta las dos compras**: 3 + 2 bocadillos y 2 + 3 zumos dan 5 de cada. 25 € : 5 = 5 € por cada pareja, sin calcular cada precio.' }] },
  ] },

{ id: 'persistencia', level: 4, emoji: '🔁', title: 'La máquina de multiplicar cifras', cat: 'Buscar con orden',
  q: 'La máquina coge un número y **multiplica sus cifras**. Con el resultado vuelve a hacer lo mismo, y así hasta que queda **una sola cifra**.\n\nPor ejemplo: **39 → 27 → 14 → 4** (3 × 9 = 27, 2 × 7 = 14, 1 × 4 = 4). El 39 necesita **3 pasos**.\n\n¿Qué número de **dos cifras** necesita **más pasos** que todos los demás?',
  qSay: 'La máquina coge un número y multiplica sus cifras. Con el resultado vuelve a hacer lo mismo, y así hasta que queda una sola cifra. Por ejemplo: treinta y nueve, veintisiete, catorce, cuatro. El treinta y nueve necesita tres pasos. ¿Qué número de dos cifras necesita más pasos que todos los demás?',
  ask: '¿Qué número?', ph: 'Un número de dos cifras', ans: { num: 77, also: [49, 36, 18, 8, 4] },
  traps: [{ v: 99, m: '99 → 81 → 8: solo **2 pasos**. Las cifras grandes no siempre dan más pasos. Prueba otros.' },
    { v: 39, m: 'El 39 da 3 pasos. Hay **un** número que da más.' },
    { v: 4, m: 'Ese es el número de **pasos** que da el ganador. Pero te preguntan **qué número** es.' },
    { v: 98, m: '98 → 72 → 14 → 4: 3 pasos. Hay uno que da más.' },
    { v: 88, m: '88 → 64 → 24 → 8: 3 pasos. Hay uno que da más.' },
    { v: 97, m: '97 → 63 → 18 → 8: 3 pasos. Hay uno que da más.' },
    { v: 49, m: '49 → 36 → 18 → 8: 3 pasos. ¡Muy cerca! Hay uno que da **un paso más**. Piensa hacia atrás.' },
    { v: 69, m: '69 → 54 → 20 → 0: 3 pasos. Hay uno que da más.' },
    { v: 79, m: '79 → 63 → 18 → 8: 3 pasos. Hay uno que da más.' },
    { v: 89, m: '89 → 72 → 14 → 4: 3 pasos. Hay uno que da más.' },
    { v: 78, m: '78 → 56 → 30 → 0: 3 pasos. Hay uno que da más.' },
    { v: 3, m: 'Te preguntan **qué número**, no cuántos pasos.' }],
  why: '¿Cuántos pasos necesita **679**?',
  hints: ['No pruebes los 90 números a lo loco. Mira **hacia atrás**: el último paso siempre llega a una cifra.',
    'Para dar muchos pasos, el resultado del primer paso también tiene que dar muchos pasos. ¿Qué números de dos cifras dan **3 pasos**? Por ejemplo 39, 49, 69, 88, 98…',
    'Busca un número cuyas cifras multiplicadas den uno de esos números de 3 pasos. Por ejemplo, ¿qué cifras multiplicadas dan **49**?',
    '7 × 7 = 49, y 49 → 36 → 18 → 8. Así que 77 → 49 → 36 → 18 → 8 son **4 pasos**.'],
  answer: '77 (4 pasos: 77 → 49 → 36 → 18 → 8)', idea: '**Buscar con orden**: en vez de probar 90 números, piensa hacia atrás: ¿qué número da, en un paso, otro que ya necesita muchos pasos?',
  steps: ['Muchos números de dos cifras dan 3 pasos (39, 49, 69, 88, 98…).', 'Para tener 4 pasos, el primer producto debe ser uno de esos números de 3 pasos… y tiene que salir de multiplicar **dos cifras** (como mucho 9 × 9 = 81).', 'El 49 da 3 pasos (49 → 36 → 18 → 8), y 49 = **7 × 7**.', 'Así que **77 → 49 → 36 → 18 → 8**: 4 pasos. De los números de 3 pasos, solo el 49 es producto de dos cifras, así que 77 es el **único** con 4.'],
  film: [
    { clear: true, say: 'Probemos algunos. Noventa y nueve: ochenta y uno, ocho. Solo dos pasos. Los números grandes no siempre dan más pasos.', show: [{ t: 'row', k: 'r1', items: ['99', '→ 81', '→ 8', '2 pasos'] }, { t: 'row', k: 'r2', items: ['39', '→ 27', '→ 14', '→ 4', '3 pasos'] }] },
    { say: 'El cuarenta y nueve también da tres pasos: treinta y seis, dieciocho, ocho. Y el cuarenta y nueve sale de multiplicar siete por siete.', show: [{ t: 'row', k: 'r3', items: ['49', '→ 36', '→ 18', '→ 8', '3 pasos'] }, { t: 'eq', k: 'e', x: '49 = **7 × 7**' }] },
    { say: 'Así que setenta y siete da un paso más: cuarenta y nueve, treinta y seis, dieciocho, ocho. Cuatro pasos. Ningún otro número de dos cifras llega a cuatro, porque los otros números de tres pasos no salen de multiplicar dos cifras.', show: [{ t: 'row', k: 'r4', items: ['!77', '→ 49', '→ 36', '→ 18', '→ 8', '4 pasos'] }, { t: 'ans', x: '77' }] },
    { clear: true, say: 'La idea clave: en vez de probarlos todos, busca con orden y piensa hacia atrás.', show: [{ t: 'ans', x: '77' }, { t: 'idea', x: '**Buscar con orden**: en vez de probar 90 números, piensa hacia atrás: ¿qué número da, en un paso, otro que ya necesita muchos pasos?' }] },
  ] },

{ id: 'ochos', level: 1, emoji: '8️⃣', title: 'Ocho ochos que suman mil', cat: 'Mira las unidades',
  q: 'Escribe la cifra **8** exactamente **ocho veces** y pon signos **+** entre algunas de ellas para que la suma dé **1000**.\n\nPuedes juntar ochos para formar números más grandes, como **88** o **888**.\n\n¿Cuántos signos **+** necesitas? Responde solo con el número.',
  qSay: 'Escribe la cifra ocho exactamente ocho veces y pon signos más entre algunas de ellas para que la suma dé mil. Puedes juntar ochos para formar números más grandes, como ochenta y ocho u ochocientos ochenta y ocho. ¿Cuántos signos más necesitas? Responde solo con el número.',
  ask: '¿Cuántos signos +?', ph: 'Solo el número', ans: { num: 4, also: [888, 88, 8, 1000, 5] },
  traps: [{ v: 7, m: 'Con 7 signos sumarías ocho ochos sueltos: 8 × 8 = 64. ¡Muy lejos de 1000! Junta algunos ochos.' },
    { v: 8, m: 'Si has escrito la suma, ¡bien! Pero aquí te pido solo cuántos signos +. Y con 8 cifras solo caben 7 huecos.' },
    { v: 3, m: 'Con 3 signos serían 4 números que acaban en 8: 4 × 8 = 32 acaba en 2, no en 0.' },
    { v: 5, m: 'Con 5 signos serían 6 números que acaban en 8: 6 × 8 = 48 acaba en 8, no en 0.' },
    { v: 2, m: 'Con 2 signos serían 3 números que acaban en 8: 3 × 8 = 24 acaba en 4, no en 0.' },
    { v: 64, m: '64 es lo que suman ocho ochos sueltos. Te preguntan cuántos **signos +** pones.' }],
  why: '¿Hay **otra forma** de hacerlo con ocho ochos?',
  hints: ['Mira las **unidades**: cada número acaba en 8. ¿Cuántos 8 hay que sumar para que acabe en 0, como 1000?',
    'Prueba con el más grande, **888**: falta 1000 − 888 = **112**, y te quedan **5 ochos**.',
    '112 con 5 ochos: prueba con un **88**. ¿Cuánto falta y cuántos ochos te quedan?',
    'Faltan 112 − 88 = 24 con 3 ochos: 8 + 8 + 8. Ahora cuenta los signos de 888 + 88 + 8 + 8 + 8.'],
  answer: '4 signos: 888 + 88 + 8 + 8 + 8 = 1000', idea: '**Mira las unidades**: 1, 2, 3, 4, 5… números que acaban en 8 dan unidades de 8, 16, 24, 32, 40: solo con 5 acaba en 0. Con ocho ochos hay como mucho 8 números, así que tienen que ser exactamente **cinco**, y cinco números llevan **4** signos.',
  steps: ['Empezamos por el más grande: 888. Faltan 1000 − 888 = 112, con 5 ochos.', 'Un 88: faltan 112 − 88 = 24, con 3 ochos.', '24 = 8 + 8 + 8. Total: **888 + 88 + 8 + 8 + 8 = 1000**.', 'Son 5 números, así que hay **4** signos +. (Comprobación: los cinco números acaban en 8, y 5 × 8 = 40 acaba en 0, como 1000.)'],
  film: [
    { clear: true, say: 'Empezamos por el más grande: ochocientos ochenta y ocho. Para llegar a mil faltan ciento doce, y nos quedan cinco ochos.', show: [{ t: 'row', k: 'r', items: ['!888', '+ ?', '= 1000'] }, { t: 'eq', k: 'a', x: '1000 − 888 = **112** · quedan 5 ochos' }] },
    { say: 'Ponemos un ochenta y ocho: faltan veinticuatro, con tres ochos. Ocho más ocho más ocho, veinticuatro.', show: [{ t: 'eq', k: 'b', x: '112 − 88 = 24 = 8 + 8 + 8' }] },
    { say: 'Ochocientos ochenta y ocho, más ochenta y ocho, más ocho, más ocho, más ocho: mil. Cinco números, cuatro signos más.', show: [{ t: 'row', k: 'r', items: ['888', '!+', '88', '!+', '8', '!+', '8', '!+', '8', '= 1000'] }, { t: 'ans', x: '4 signos +' }] },
    { clear: true, say: 'La idea clave: mira las unidades. Cinco números que acaban en ocho suman algo que acaba en cero.', show: [{ t: 'ans', x: '4 signos +' }, { t: 'idea', x: '**Mira las unidades**: 1, 2, 3, 4, 5… números que acaban en 8 dan unidades de 8, 16, 24, 32, 40: solo con 5 acaba en 0. Con ocho ochos hay como mucho 8 números, así que tienen que ser exactamente **cinco**, y cinco números llevan **4** signos.' }] },
  ] },

{ id: 'lunes', level: 2, emoji: '📅', title: 'Un año de lunes', cat: 'El resto también cuenta',
  q: 'Un año normal tiene **365 días**. Imagina un año que **empieza en lunes** (el 1 de enero es lunes).\n\n¿Cuántos **lunes** tiene ese año?',
  qSay: 'Un año normal tiene trescientos sesenta y cinco días. Imagina un año que empieza en lunes: el uno de enero es lunes. ¿Cuántos lunes tiene ese año?',
  ask: '¿Cuántos lunes?', ph: 'Un número', ans: { num: 53, also: [365, 7, 52, 1, 364] },
  traps: [{ v: 52, m: 'Eso son las 52 semanas completas. Pero 52 × 7 = 364, y el año tiene 365 días. ¿Qué pasa con el día que sobra?' },
    { v: 51, m: 'Te faltan lunes. Cada semana completa trae uno, y hay más de 50 semanas.' },
    { v: 54, m: 'Te pasas. El lunes número 54 caería en el día 372, y el año solo tiene 365 días.' },
    { v: 48, m: '12 meses × 4 lunes = 48, pero los meses no tienen 4 semanas justas: muchos tienen 5 lunes. Cuenta las semanas del año.' },
    { v: 365, m: '365 son los días. ¿Cuántos de ellos son lunes?' },
    { v: 1, m: 'El 1 es lo que sobra al dividir. ¿Cuántos lunes tiene el año?' },
    { v: 7, m: 'Una semana tiene 7 días. ¿Cuántas semanas hay en 365 días?' }],
  why: '¿Y si fuera un año **bisiesto** (366 días) que empieza en lunes? ¿Qué días de la semana salen 53 veces? (Pista: 366 = 52 × 7 + 2.)',
  hints: ['Cada **7 días** hay un lunes. ¿Cuántas semanas completas caben en 365 días?',
    '365 : 7 = **52** y sobra **1** día.',
    'Las 52 semanas completas, empezando en lunes, traen 52 lunes. ¿Y el día que sobra, el día 365?',
    'El día 365 viene justo después de 52 semanas exactas desde el 1 de enero (el día 364 es domingo), así que es lunes. ¿Cuánto es 52 + 1?'],
  answer: '53 lunes', idea: '**El resto también cuenta**: 365 = 52 × 7 + 1. Las 52 semanas traen 52 lunes, y el día que sobra vuelve a ser **lunes**: 53.',
  steps: ['365 : 7 = **52**, resto **1**: 52 semanas completas y 1 día más.', 'La semana 1 va del lunes 1 al domingo 7; las 52 semanas acaban en domingo, el día 364. Eso son **52 lunes**.', 'El día que sobra, el 365, es el siguiente a un domingo: **¡lunes!**', '52 + 1 = **53** lunes.'],
  film: [
    { clear: true, say: 'Trescientos sesenta y cinco entre siete: cincuenta y dos semanas, y sobra un día.', show: [{ t: 'eq', k: 'a', x: '365 : 7 = **52**, resto **1**' }] },
    { say: 'Cada semana empieza en lunes y acaba en domingo. Las cincuenta y dos semanas traen cincuenta y dos lunes, y acaban el día trescientos sesenta y cuatro, en domingo.', show: [{ t: 'tbl', k: 't', head: true, rows: [['semana', 'L', '…', 'D'], ['1', '1', '…', '7'], ['2', '8', '…', '14'], ['…', '…', '…', '…'], ['52', '358', '…', '364']] }] },
    { say: 'El día que sobra, el trescientos sesenta y cinco, va después de un domingo: es lunes. Cincuenta y dos más uno, cincuenta y tres lunes.', show: [{ t: 'eq', k: 'b', x: 'día 365 = **lunes** → 52 + 1 = **53**' }, { t: 'ans', x: '53 lunes' }] },
    { clear: true, say: 'La idea clave: el resto también cuenta. El día que sobra vuelve a ser lunes.', show: [{ t: 'ans', x: '53 lunes' }, { t: 'idea', x: '**El resto también cuenta**: 365 = 52 × 7 + 1. Las 52 semanas traen 52 lunes, y el día que sobra vuelve a ser **lunes**: 53.' }] },
  ] },

{ id: 'ahorro', level: 3, emoji: '🐷', title: 'Una ahorra, la otra gasta', cat: 'Mira la diferencia',
  q: '**Ana** tiene **35 €** y cada semana **ahorra 4 €**.\n**Bea** tiene **95 €** y cada semana **gasta 6 €**.\n\n¿Dentro de **cuántas semanas** tendrán las dos **el mismo dinero**?',
  qSay: 'Ana tiene treinta y cinco euros y cada semana ahorra cuatro euros. Bea tiene noventa y cinco euros y cada semana gasta seis euros. ¿Dentro de cuántas semanas tendrán las dos el mismo dinero?',
  ask: '¿Cuántas semanas?', ph: 'Un número', ans: { num: 6, also: [60, 10, 59, 35, 95, 4, 24, 36, 20] },
  traps: [{ v: 30, m: 'Has restado 6 − 4 = 2 (60 : 2). Pero una sube y la otra baja: ¿se acercan restando o sumando?' },
    { v: 15, m: 'Has contado solo lo que ahorra Ana (60 : 4). Pero Bea también se acerca, porque gasta 6 € cada semana.' },
    { v: 10, m: 'Has contado solo lo que gasta Bea (60 : 6). Pero Ana también se acerca, porque ahorra 4 € cada semana.' },
    { v: 59, m: '59 € es lo que tendrá cada una ese día, ¡bien! Pero te preguntan **cuántas semanas** pasan.' },
    { v: 60, m: '60 € es la diferencia de hoy. ¿Cuántas semanas tarda en desaparecer?' },
    { v: 24, m: 'Eso es dinero, no semanas.' },
    { v: 36, m: 'Eso es dinero, no semanas.' },
    { v: 5, m: 'Comprueba: en 5 semanas Ana tiene 35 + 20 = 55 € y Bea 95 − 30 = 65 €. Todavía no.' },
    { v: 7, m: 'Comprueba: en 7 semanas Ana tiene 35 + 28 = 63 € y Bea 95 − 42 = 53 €. Ya se han cruzado.' }],
  why: '¿Y si Bea, en vez de gastar 6 €, **ahorrara 1 €** cada semana?',
  hints: ['Hoy, ¿cuánto dinero **más** tiene Bea que Ana?',
    'Bea tiene 95 − 35 = **60 €** más.',
    'Cada semana Ana sube 4 € y Bea baja 6 €. ¿En cuánto se acorta la diferencia cada semana?',
    'Se acorta 4 + 6 = **10 €** cada semana. 60 : 10 = …'],
  answer: '6 semanas (las dos tendrán 59 €)', idea: '**Mira la diferencia**: en vez de seguir a cada una, sigue la **distancia** entre las dos. Si una sube y la otra baja, se acercan tanto como la **suma** de lo que cambia cada una.',
  steps: ['Hoy la diferencia es 95 − 35 = **60 €**.', 'Cada semana Ana sube 4 y Bea baja 6: se acercan 4 + 6 = **10 €**.', '60 : 10 = **6** semanas.', 'Comprobación: Ana 35 + 6 × 4 = 59 €, Bea 95 − 6 × 6 = 59 € ✓.'],
  film: [
    { clear: true, say: 'Hoy Bea tiene sesenta euros más que Ana.', show: [{ t: 'eq', k: 'a', x: '95 − 35 = **60 €** de diferencia' }] },
    { say: 'Cada semana Ana sube cuatro y Bea baja seis. Se acercan diez euros por semana.', show: [{ t: 'tbl', k: 't', head: true, rows: [['semana', '0', '1', '2', '3', '…', '6'], ['Ana', '35', '39', '43', '47', '…', '!59'], ['Bea', '95', '89', '83', '77', '…', '!59'], ['diferencia', '60', '50', '40', '30', '…', '!0']] }] },
    { say: 'Sesenta entre diez, seis semanas. Y ese día las dos tienen cincuenta y nueve euros.', show: [{ t: 'eq', k: 'b', x: '60 : (4 + 6) = 60 : 10 = **6** semanas' }, { t: 'ans', x: '6 semanas' }] },
    { clear: true, say: 'La idea clave: mira la diferencia. Si una sube y la otra baja, se acercan la suma de lo que cambian.', show: [{ t: 'ans', x: '6 semanas' }, { t: 'idea', x: '**Mira la diferencia**: en vez de seguir a cada una, sigue la **distancia** entre las dos. Si una sube y la otra baja, se acercan tanto como la **suma** de lo que cambia cada una.' }] },
  ] },

{ id: 'sieteunos', level: 4, emoji: '1️⃣', title: 'El 7 que da solo unos', cat: 'Sigue los restos',
  q: 'Busca el número **más pequeño** que, multiplicado por **7**, da un resultado escrito **solo con unos** (como 11, 111, 1111…).\n\n¿Qué número es?',
  qSay: 'Busca el número más pequeño que, multiplicado por siete, da un resultado escrito solo con unos, como once, ciento once, mil ciento once… ¿Qué número es?',
  ask: '¿Qué número?', ph: 'Un número', ans: { num: 15873, also: [111111, 7, 1, 11, 111, 1111, 11111, 6] },
  traps: [{ v: 111111, m: '¡111 111 es el resultado de unos! Pero te preguntan **qué número** multiplicas por 7 para llegar ahí.' },
    { v: 1587, m: 'Comprueba: 1587 × 7 = 11 109. Casi… pero no son todo unos. Te falta una cifra.' },
    { v: 158730, m: 'Comprueba: 158 730 × 7 = 1 111 110. Acaba en 0, no en 1.' },
    { v: 1, m: '1 × 7 = 7, no es un 1.' },
    { v: 6, m: '6 son los unos que tiene el resultado. Pero te preguntan el número que multiplicas por 7.' },
    { v: 15874, m: 'Comprueba: 15 874 × 7 = 111 118. Te pasas un poco.' },
    { v: 142857, m: 'Comprueba: 142 857 × 7 = 999 999. ¡Todo nueves, no unos!' },
    { v: 7, m: '7 × 7 = 49, no es todo unos.' },
    { v: 1111, m: '1111 no se puede dividir exactamente entre 7: 1111 : 7 = 158 y sobra 5.' }],
  why: '¿Y cuál es el más pequeño que, multiplicado por **3**, da solo unos?',
  hints: ['Al revés: buscas un número hecho solo de unos que se pueda **dividir exactamente entre 7**.',
    'Prueba a dividir 11, 111, 1111… entre 7. ¿Sobra algo?',
    'Haz la división larga de 111 111… entre 7 bajando un 1 cada vez, y para cuando el resto sea **0**. Los restos van: 4, 6, 5, 2…',
    'Con **seis** unos el resto es 0: 111 111 : 7 = …'],
  answer: '15 873 (15 873 × 7 = 111 111)', idea: '**Sigue los restos**: al dividir entre 7 bajando unos, el resto solo puede ser 0, 1, 2, 3, 4, 5 o 6, así que los restos acaban repitiéndose. Con el 7, antes de repetirse, aparece el 0.',
  steps: ['Buscamos un número de solo unos que se divida exactamente entre 7.', '11 : 7 sobra 4 · 111 : 7 sobra 6 · 1111 : 7 sobra 5 · 11 111 : 7 sobra 2.', '111 111 : 7 = **15 873**, resto **0**. ¡Por fin!', 'Comprobación: 15 873 × 7 = 111 111 ✓. Es el más pequeño, porque con menos unos siempre sobra algo.'],
  film: [
    { clear: true, say: 'Le damos la vuelta: buscamos un número de solo unos que se divida exactamente entre siete. Probamos.', show: [{ t: 'tbl', k: 't', head: true, rows: [['número', '11', '111', '1111', '11 111', '111 111'], ['resto : 7', '4', '6', '5', '2', '?']] }] },
    { say: 'Con seis unos, por fin, el resto es cero. Ciento once mil ciento once entre siete, quince mil ochocientos setenta y tres.', show: [{ t: 'tbl', k: 't', head: true, rows: [['número', '11', '111', '1111', '11 111', '111 111'], ['resto : 7', '4', '6', '5', '2', '!0']] }, { t: 'eq', k: 'e', x: '111 111 : 7 = **15 873**' }] },
    { say: 'Comprobamos: quince mil ochocientos setenta y tres por siete, ciento once mil ciento once.', show: [{ t: 'eq', k: 'f', x: '15 873 × 7 = 111 111 ✓' }, { t: 'ans', x: '15 873' }] },
    { clear: true, say: 'La idea clave: sigue los restos. Solo hay siete restos posibles, así que se acaban repitiendo; y con el siete, antes de repetirse, aparece el cero.', show: [{ t: 'ans', x: '15 873' }, { t: 'idea', x: '**Sigue los restos**: al dividir entre 7 bajando unos, el resto solo puede ser 0, 1, 2, 3, 4, 5 o 6, así que los restos acaban repitiéndose. Con el 7, antes de repetirse, aparece el 0.' }] },
  ] },

{ id: 'segundos', level: 1, emoji: '⏱️', title: 'Un millón de segundos', cat: 'Cambia de unidad',
  q: 'Un minuto tiene **60 segundos**, una hora tiene **60 minutos** y un día tiene **24 horas**.\n\nSi empiezas a contar segundos ahora mismo, sin parar, ¿cuántos **días completos** pasan antes de llegar a **1 000 000 de segundos**?',
  qSay: 'Un minuto tiene sesenta segundos, una hora tiene sesenta minutos y un día tiene veinticuatro horas. Si empiezas a contar segundos ahora mismo, sin parar, ¿cuántos días completos pasan antes de llegar a un millón de segundos?',
  ask: '¿Cuántos días completos?', ph: 'Un número', ans: { num: 11, also: [60, 3600, 24, 86400, 864000, 950400, 1036800, 1000000, 12, 13, 14, 5, 57, 574, 49600] },
  traps: [{ v: 12, m: 'Comprueba: ¿cuántos segundos son 12 días? ¿Llega a completarse el día 12 antes del millón?' },
    { v: 86400, m: '86 400 son los segundos de **un** día, ¡bien! ¿Cuántos días caben en un millón?' },
    { v: 3600, m: '3600 son los segundos de **una hora**. Ahora pasa a días.' },
    { v: 1000, m: 'Has dividido un millón entre 1000. Pero un día no tiene 1000 segundos: tiene 60 × 60 × 24.' },
    { v: 16666, m: 'Eso son los **minutos** que hay en un millón de segundos. Sigue: pasa a horas y luego a días.' },
    { v: 277, m: 'Eso son (más o menos) las **horas** de un millón de segundos. Ahora pasa a días: entre 24.' },
    { v: 278, m: 'Eso son (más o menos) las **horas** de un millón de segundos. Ahora pasa a días: entre 24.' },
    { v: 6944, m: 'Los segundos de un día se **multiplican**, no se suman: 60 × 60 × 24.' }],
  why: '¿Y cuántos **años** (más o menos) son **mil millones** de segundos?',
  hints: ['Primero calcula cuántos segundos tiene **una hora**: 60 × 60.',
    'Una hora = **3600** segundos. ¿Y un día? Multiplica por 24.',
    'Un día = 3600 × 24 = **86 400** segundos. ¿Cuántas veces cabe en 1 000 000?',
    '86 400 × 10 es fácil: 864 000. Súmale otro día: 864 000 + 86 400 = 950 400. ¿Y un día más?'],
  answer: '11 días completos (y unas 13 horas y media más)', idea: '**Cambia de unidad**: un millón parece muchísimo, pero los segundos son muy pequeños. Agrupa: 60 segundos → 1 minuto, 60 minutos → 1 hora, 24 horas → 1 día.',
  steps: ['1 hora = 60 × 60 = **3600** segundos.', '1 día = 3600 × 24 = **86 400** segundos.', '86 400 × 11 = 950 400 (todavía no llega) · 86 400 × 12 = 1 036 800 (se pasa).', 'Así que un millón de segundos son **11 días completos**. Sobran 1 000 000 − 950 400 = 49 600 segundos, unas 13 horas y media.'],
  film: [
    { clear: true, say: 'Una hora son sesenta por sesenta, tres mil seiscientos segundos. Y un día, por veinticuatro: ochenta y seis mil cuatrocientos segundos.', show: [{ t: 'eq', k: 'a', x: '1 hora = 60 × 60 = **3600** s' }, { t: 'eq', k: 'b', x: '1 día = 3600 × 24 = **86 400** s' }] },
    { say: 'Ahora vamos sumando días. Once días son novecientos cincuenta mil cuatrocientos segundos: todavía no llega al millón. Doce días ya se pasan.', show: [{ t: 'tbl', k: 't', head: true, rows: [['días', 'segundos'], ['10', '864 000'], ['11', '!950 400'], ['12', '~1 036 800']] }] },
    { say: 'Así que antes de llegar al millón pasan once días completos. Sobran cuarenta y nueve mil seiscientos segundos: unas trece horas y media.', show: [{ t: 'ans', x: '11 días completos' }] },
    { clear: true, say: 'La idea clave: cambia de unidad. Un millón de segundos son menos de doce días.', show: [{ t: 'ans', x: '11 días completos' }, { t: 'idea', x: '**Cambia de unidad**: un millón parece muchísimo, pero los segundos son muy pequeños. Agrupa: 60 segundos → 1 minuto, 60 minutos → 1 hora, 24 horas → 1 día.' }] },
  ] },

{ id: 'sesentaycuatro', level: 2, emoji: '🎭', title: 'El número de muchas caras', cat: 'Agrupa los factores',
  q: '**2⁶** es multiplicar seis doses: 2 × 2 × 2 × 2 × 2 × 2.\n\nMira estas potencias:\n\n**4³,  8²,  3⁴,  6²,  2⁸,  64¹,  16²**\n\n¿**Cuántas** de ellas valen **exactamente lo mismo** que 2⁶? Responde con un número.',
  qSay: 'Dos elevado a seis es multiplicar seis doses. Mira estas potencias: cuatro al cubo, ocho al cuadrado, tres a la cuarta, seis al cuadrado, dos a la octava, sesenta y cuatro elevado a uno y dieciséis al cuadrado. ¿Cuántas de ellas valen exactamente lo mismo que dos elevado a seis?',
  ask: '¿Cuántas?', ph: 'Un número', ans: { num: 3, also: [64, 2, 6, 4, 8, 81, 36, 256, 16] },
  traps: [{ v: 2, m: '¡Casi! Mira la de exponente 1.' },
    { v: 64, m: '64 es lo que vale 2⁶, ¡bien! Ahora cuenta **cuántas** de la lista valen 64.' },
    { v: 4, m: 'Te sobra una. Calcula cada potencia, sin adivinar.' },
    { v: 5, m: 'Te sobran. Calcula con cuidado: 6² = 6 × 6, no 6 × 2.' },
    { v: 1, m: 'Te faltan. Calcula todas, también la que tiene exponente 1.' },
    { v: 0, m: '2⁶ = 64. ¿Ninguna vale 64? Prueba 4³ = 4 × 4 × 4.' },
    { v: 6, m: '6 es el exponente de 2⁶. Cuenta cuántas potencias de la lista valen 64.' },
    { v: 7, m: 'No todas valen lo mismo: 6² = 36, por ejemplo.' }],
  why: '¿Cuántas formas hay de escribir **729** como potencia (base y exponente mayores que 1)?',
  hints: ['Primero calcula 2⁶: 2 × 2 × 2 × 2 × 2 × 2 = **64**.',
    'Ahora calcula cada potencia de la lista. Por ejemplo, 4³ = 4 × 4 × 4. Recuerda: un número elevado a 1 es él mismo.',
    'Truco: **agrupa** los seis doses. De dos en dos: (2 × 2) × (2 × 2) × (2 × 2) = 4 × 4 × 4 = 4³. De tres en tres: (2 × 2 × 2) × (2 × 2 × 2) = 8 × 8 = 8².',
    '4³ = 64 ✓, 8² = 64 ✓, 64¹ = 64 ✓. Las demás: 3⁴ = 81, 6² = 36, 2⁸ = 256, 16² = 256.'],
  answer: '3 (4³, 8² y 64¹)', idea: '**Agrupa los factores**: seis doses se pueden juntar de dos en dos (4 × 4 × 4 = 4³) o de tres en tres (8 × 8 = 8²). ¡El 64 es a la vez un cuadrado y un cubo!',
  steps: ['2⁶ = 2 × 2 × 2 × 2 × 2 × 2 = **64**.', 'De dos en dos: (2·2)(2·2)(2·2) = 4 × 4 × 4 = **4³** = 64 ✓. De tres en tres: (2·2·2)(2·2·2) = 8 × 8 = **8²** = 64 ✓. Y **64¹** = 64 ✓.', 'Las demás no: 3⁴ = 81, 6² = 36, 2⁸ = 256, 16² = 256.', 'Valen lo mismo que 2⁶: **3** potencias.'],
  film: [
    { clear: true, say: 'Dos elevado a seis son seis doses multiplicados: sesenta y cuatro.', show: [{ t: 'eq', k: 'a', x: '2⁶ = 2 × 2 × 2 × 2 × 2 × 2 = **64**' }] },
    { say: 'Si juntamos los doses de dos en dos, salen tres cuatros: cuatro al cubo. Si los juntamos de tres en tres, salen dos ochos: ocho al cuadrado. Y un número elevado a uno es él mismo: sesenta y cuatro elevado a uno es sesenta y cuatro.', show: [{ t: 'eq', k: 'b', x: '(2·2)(2·2)(2·2) = 4 × 4 × 4 = **4³**' }, { t: 'eq', k: 'c', x: '(2·2·2)(2·2·2) = 8 × 8 = **8²**' }] },
    { say: 'Las demás no valen sesenta y cuatro. Así que son tres.', show: [{ t: 'tbl', k: 't', head: true, rows: [['potencia', '4³', '8²', '64¹', '3⁴', '6²', '2⁸', '16²'], ['vale', '+64', '+64', '+64', '81', '36', '256', '256']] }, { t: 'ans', x: '3 potencias' }] },
    { clear: true, say: 'La idea clave: agrupa los factores. El sesenta y cuatro es a la vez un cuadrado y un cubo.', show: [{ t: 'ans', x: '3 potencias' }, { t: 'idea', x: '**Agrupa los factores**: seis doses se pueden juntar de dos en dos (4 × 4 × 4 = 4³) o de tres en tres (8 × 8 = 8²). ¡El 64 es a la vez un cuadrado y un cubo!' }] },
  ] },

{ id: 'peldanos', level: 3, emoji: '🧱', title: 'La escalera de cubos', cat: 'Empareja y estima',
  q: 'Lía construye escaleras con cubos. Una escalera de **3 peldaños** se hace con **1 + 2 + 3 = 6** cubos (el primer peldaño tiene 1 cubo, el segundo 2, el tercero 3; cada peldaño es una columna de cubos).\n\nTiene **100 cubos**. ¿Cuántos peldaños tiene la escalera **más alta** que puede construir? (Le pueden sobrar cubos.)',
  qSay: 'Lía construye escaleras con cubos. Una escalera de tres peldaños se hace con uno más dos más tres, seis cubos: el primer peldaño tiene un cubo, el segundo dos y el tercero tres; cada peldaño es una columna de cubos. Tiene cien cubos. ¿Cuántos peldaños tiene la escalera más alta que puede construir? Le pueden sobrar cubos.',
  ask: '¿Cuántos peldaños?', ph: 'Un número', ans: { num: 13, also: [91, 105, 9, 100, 14, 1, 2, 3, 6] },
  traps: [{ v: 14, m: 'Comprueba cuántos cubos necesita la escalera de 14 peldaños. ¿Le llegan los 100?' },
    { v: 12, m: 'Con 12 peldaños todavía le sobran cubos. ¿Le llega para un peldaño más?' },
    { v: 50, m: 'Eso sería si cada peldaño tuviera 2 cubos. Pero cada peldaño tiene **uno más** que el anterior.' },
    { v: 33, m: 'Eso sería si cada peldaño tuviera 3 cubos. Pero cada peldaño tiene **uno más** que el anterior.' },
    { v: 10, m: 'Con 10 peldaños usa solo 55 cubos. ¡Le sobran muchos!' },
    { v: 91, m: '91 son los cubos que usa la escalera más alta, ¡bien! Pero te preguntan **cuántos peldaños** tiene.' },
    { v: 105, m: '105 son los cubos que necesitaría para 14 peldaños. ¿Cuántos peldaños tiene la más alta que le llega?' },
    { v: 9, m: '9 son los cubos que sobran. Te preguntan **cuántos peldaños** tiene la escalera.' }],
  why: '¿Cuántos cubos **más** necesitaría Lía para hacer la escalera de 14 peldaños?',
  hints: ['Ve sumando: 1, 1 + 2 = 3, 3 + 3 = 6, 6 + 4 = 10… ¿cuándo pasas de 100?',
    'Truco de Gauss para ir rápido: 1 + 2 + … + 10 = (1 + 10) × 10 : 2 = **55**. (O sigue sumando de uno en uno.)',
    'Sigue desde 55: + 11 = 66, + 12 = 78, + 13 = …',
    '78 + 13 = **91** (cabe), 91 + 14 = 105 (se pasa).'],
  answer: '13 peldaños (usa 91 cubos y le sobran 9)', idea: '**Empareja y estima**: 1 + 2 + … + n se calcula emparejando el primero con el último: (1 + n) × n : 2. Estima un n cercano y ajusta hasta quedarte justo debajo de 100.',
  steps: ['La escalera de n peldaños usa 1 + 2 + … + n cubos.', '1 + … + 10 = 55. Seguimos: 66 (11), 78 (12), **91 (13)**, 105 (14).', 'Con 13 peldaños usa 91 cubos (le sobran 9). Con 14 necesitaría 105: no le llega.', 'La más alta tiene **13** peldaños.'],
  film: [
    { clear: true, say: 'Cada peldaño tiene un cubo más que el anterior. Vamos sumando hasta que se acaben los cien cubos.', show: [{ t: 'tbl', k: 't', head: true, rows: [['peldaños', '10', '11', '12', '13', '14'], ['cubos', '55', '66', '78', '?', '?']] }] },
    { say: 'Con trece peldaños: noventa y uno. Cabe. Con catorce: ciento cinco. Se pasa de cien.', show: [{ t: 'tbl', k: 't', head: true, rows: [['peldaños', '10', '11', '12', '13', '14'], ['cubos', '55', '66', '78', '!91', '~105']] }] },
    { say: 'Comprobamos con el truco de emparejar: uno más trece, catorce, por trece, entre dos: noventa y uno. Le sobran nueve cubos. La escalera más alta tiene trece peldaños.', show: [{ t: 'eq', k: 'e', x: '1 + 2 + … + 13 = (1 + 13) × 13 : 2 = **91** ≤ 100' }, { t: 'ans', x: '13 peldaños' }] },
    { clear: true, say: 'La idea clave: empareja para sumar rápido, estima y ajusta hasta quedarte justo debajo de cien.', show: [{ t: 'ans', x: '13 peldaños' }, { t: 'idea', x: '**Empareja y estima**: 1 + 2 + … + n se calcula emparejando el primero con el último: (1 + n) × n : 2. Estima un n cercano y ajusta hasta quedarte justo debajo de 100.' }] },
  ] },

{ id: 'sumaproducto', level: 4, emoji: '🧮', title: 'Suma más producto', cat: 'Valor de posición',
  q: 'Fíjate en el **39**: la **suma** de sus cifras es 3 + 9 = 12, el **producto** es 3 × 9 = 27, y 12 + 27 = **39**. ¡Sale el mismo número!\n\n¿**Cuántos** números de **dos cifras** cumplen esto (suma de cifras + producto de cifras = el número)?',
  qSay: 'Fíjate en el treinta y nueve: la suma de sus cifras es tres más nueve, doce; el producto es tres por nueve, veintisiete; y doce más veintisiete es treinta y nueve. ¡Sale el mismo número! ¿Cuántos números de dos cifras cumplen esto?',
  ask: '¿Cuántos números?', ph: 'Un número', ans: { num: 9, also: [19, 29, 39, 49, 59, 69, 79, 89, 99, 12, 27] },
  traps: [{ v: 1, m: 'El 39 no es el único. Prueba con 29: 2 + 9 + 2 × 9 = …' },
    { v: 8, m: 'Te falta uno. ¿Has probado el **19** y el **99**?' },
    { v: 10, m: 'Te sobra uno. Ojo: el **9** no cuenta, ¡solo tiene una cifra!' },
    { v: 90, m: 'Hay 90 números de dos cifras, pero no todos cumplen la regla. Prueba el 25: 7 + 10 = 17, no 25.' },
    { v: 2, m: 'Hay más. Prueba números que acaben en la misma cifra que el 39.' },
    { v: 99, m: 'El 99 cumple, ¡bien! Pero te preguntan **cuántos** números cumplen.' }],
  why: '¿Funciona el mismo truco con números de **tres** cifras? Prueba con el 199.',
  hints: ['Prueba el 29 y el 25: ¿funcionan los dos?',
    'Escribe el número como **decenas y unidades**: si las cifras son a y b, el número vale 10 × a + b.',
    'En 10 × a + b la decena cuenta 10 × a, pero en la suma de cifras solo cuenta a: faltan **9 × a**. Ese hueco lo tiene que rellenar el producto a × b.',
    'a × b = 9 × a solo si **b = 9**. Así que valen 19, 29, 39, … 99. ¿Cuántos son?'],
  answer: '9 números: 19, 29, 39, 49, 59, 69, 79, 89 y 99', idea: '**Valor de posición**: un número de dos cifras con decenas a y unidades b vale 10 × a + b. Comparando, la decena «sobra» 9 × a, y eso solo lo compensa el producto si **b = 9**.',
  steps: ['Si las cifras son a (decenas) y b (unidades), el número vale **10 × a + b**.', 'Queremos 10 × a + b = a + b + a × b. Quitamos a + b de los dos lados: **9 × a = a × b**.', 'Eso solo pasa si **b = 9**: la segunda cifra tiene que ser 9, y la primera puede ser cualquiera de 1 a 9.', 'Valen 19, 29, 39, 49, 59, 69, 79, 89, 99: **9** números.'],
  film: [
    { clear: true, say: 'Un número de dos cifras, con la cifra de las decenas y la de las unidades, vale diez veces la decena más la unidad.', show: [{ t: 'eq', k: 'a', x: 'decenas a, unidades b → el número vale **10 × a + b**' }] },
    { say: 'Queremos que sea igual a la suma más el producto. Quitamos la suma de las dos cifras de los dos lados, y queda: nueve veces la decena es igual a la decena por la unidad.', show: [{ t: 'eq', k: 'a', x: 'decenas a, unidades b → el número vale **10 × a + b**' }, { t: 'eq', k: 'b', x: '10 × a + b = a + b + a × b' }, { t: 'eq', k: 'c', x: '9 × a = a × b → **b = 9**' }] },
    { say: 'Así que la segunda cifra tiene que ser nueve, y la primera cualquiera del uno al nueve. Son nueve números.', show: [{ t: 'row', k: 'r', items: ['19', '29', '39', '49', '59', '69', '79', '89', '99'] }, { t: 'ans', x: '9 números' }] },
    { clear: true, say: 'La idea clave: el valor de posición. La decena vale diez, y eso solo se compensa si la unidad es un nueve.', show: [{ t: 'ans', x: '9 números' }, { t: 'idea', x: '**Valor de posición**: un número de dos cifras con decenas a y unidades b vale 10 × a + b. Comparando, la decena «sobra» 9 × a, y eso solo lo compensa el producto si **b = 9**.' }] },
  ] },

{ id: 'collar', level: 1, emoji: '📿', title: 'El collar de Nora', cat: 'Grupos que se repiten',
  q: 'Nora mete cuentas en un hilo, siempre en el mismo orden: **roja, roja, azul**, roja, roja, azul, roja, roja, azul…\n\nCuando para, ha metido **50 cuentas**. ¿Cuántas son **azules**?',
  qSay: 'Nora mete cuentas en un hilo, siempre en el mismo orden: roja, roja, azul, roja, roja, azul, roja, roja, azul. Cuando para, ha metido cincuenta cuentas. ¿Cuántas son azules?',
  ask: '¿Cuántas azules?', ph: 'Un número', ans: { num: 16, also: [50, 3, 48, 2, 34] },
  traps: [{ v: 17, m: 'Con 17 azules harían falta 17 grupos completos. ¿Cuántas cuentas serían?' },
    { v: 34, m: 'Esas son las **rojas**. Te preguntan por las azules.' },
    { v: 25, m: 'No van una y una: por cada azul hay **dos** rojas.' },
    { v: 48, m: '48 son las cuentas de los grupos completos. ¿Cuántas de ellas son azules?' },
    { v: 32, m: 'Esas son las rojas de los grupos completos. ¿Y las azules?' },
    { v: 15, m: 'Comprueba: ¿cuántas cuentas usan 15 grupos? ¿Y cuántas quedan hasta 50?' }],
  why: '¿De qué color sería la cuenta número **100**?',
  hints: ['Busca el trocito que se repite. ¿Cuántas cuentas tiene?',
    'Cada grupo es roja, roja, azul: **3 cuentas** y una sola azul.',
    '¿Cuántos grupos de 3 caben en 50? Haz la división y fíjate en el resto.',
    'Los grupos completos llegan justo hasta la cuenta **48**. ¿De qué color son la 49 y la 50?'],
  answer: '16 azules', idea: '**Grupos que se repiten**: busca el trozo que se repite, cuenta cuántos caben con una división y mira qué pasa con el resto.',
  steps: ['Se repite el grupo roja, roja, azul: **3 cuentas**, 1 azul.', '50 : 3 = **16** grupos y sobran **2** cuentas.', 'Las 2 que sobran son las primeras del grupo siguiente: roja y roja. Ninguna azul.', 'Hay **16** azules.'],
  film: [
    { clear: true, say: 'Miramos el collar. Hay un trocito que se repite todo el rato: roja, roja, azul. Son tres cuentas, y solo una es azul.', show: [{ t: 'row', k: 'r', sm: true, items: ['#fa5252|1', '#fa5252|2', '#4dabf7|3', '#fa5252|4', '#fa5252|5', '#4dabf7|6'] }, { t: 'eq', k: 'e', x: '1 grupo = 3 cuentas = **1 azul**' }] },
    { say: '¿Cuántos grupos de tres caben en cincuenta? Dieciséis, que usan cuarenta y ocho cuentas. Y sobran dos.', show: [{ t: 'eq', k: 'e', x: '50 : 3 = **16** grupos, sobran **2**' }] },
    { clear: true, say: 'Las dos que sobran empiezan un grupo nuevo: roja y roja. No llega a salir otra azul. Así que hay dieciséis azules.', show: [{ t: 'row', k: 'r', sm: true, items: ['#fa5252|46', '#fa5252|47', '#4dabf7|48', '#fa5252|49', '#fa5252|50'] }, { t: 'ans', x: '16 azules' }] },
    { clear: true, say: 'La idea clave: busca el trozo que se repite, divide para saber cuántos caben, y mira qué pasa con el resto.', show: [{ t: 'ans', x: '16 azules' }, { t: 'idea', x: '**Grupos que se repiten**: divide para saber cuántos caben y mira qué pasa con el resto.' }] },
  ] },

{ id: 'pesca', level: 1, emoji: '🎣', title: 'Padres e hijos de pesca', cat: 'Leer con cuidado',
  q: 'En una barca van **2 padres** y **2 hijos**. Cada padre va **con su propio hijo**, y no hay nadie más.\n\n¿Cuántas **personas** hay en la barca, **como mínimo**?',
  qSay: 'En una barca van dos padres y dos hijos. Cada padre va con su propio hijo, y no hay nadie más. ¿Cuántas personas hay en la barca, como mínimo?',
  ask: '¿Cuántas personas?', ph: 'Un número', ans: { num: 3, also: [1, 2] },
  traps: [{ v: 4, m: 'Con 4 se puede, pero ¿y con **menos**? ¿Puede alguien ser dos cosas a la vez?' },
    { v: 2, m: 'Con 2 personas, solo una puede ser el padre de la otra. ¡Falta un padre con su hijo!' },
    { v: 1, m: 'Una persona no puede ser su propio padre.' }],
  why: '¿Cuántas personas habría, como mínimo, con **3 padres y 3 hijos**, cada padre con su hijo?',
  hints: ['Haz un dibujo con flechas: de cada padre a su hijo.',
    '¿Puede una misma persona ser **padre** de alguien y también **hijo** de alguien?',
    'Un padre también es hijo de alguien. ¿Y si ese alguien va en la barca?',
    'Un abuelo, su hijo y… ¿quién más?'],
  answer: '3 personas (abuelo, padre y nieto)', idea: '**Una persona, dos papeles**: el del medio es hijo del abuelo y padre del niño. Se cuenta como padre y como hijo, pero es una sola persona.',
  steps: ['Con 2 personas solo hay un padre con su hijo: no basta.', 'Con 3 sí se puede: un **abuelo**, su **hijo** y su **nieto**.', 'Padres: el abuelo y el del medio. Hijos: el del medio y el nieto.', 'Como mínimo hay **3** personas.'],
  film: [
    { clear: true, say: 'Dos padres y dos hijos. Parece que son cuatro personas. Pero, ¿y si alguien hace dos papeles?', show: [{ t: 'eq', k: 'e', x: '2 padres + 2 hijos = ¿4 personas?' }] },
    { clear: true, say: 'Imagina un abuelo, su hijo y su nieto. El abuelo es padre. El del medio es hijo del abuelo, y también padre del nieto.', show: [{ t: 'row', k: 'r', items: ['👴', '→', '👨', '→', '👦'] }, { t: 'tbl', k: 't', head: true, rows: [['', 'abuelo', 'el del medio', 'nieto'], ['¿padre?', '!sí', '!sí', 'no'], ['¿hijo de alguien de la barca?', 'no', '!sí', '!sí']] }] },
    { clear: true, say: 'Contamos: dos padres, dos hijos, y solo tres personas. Con dos personas no se puede, porque solo habría un padre con su hijo.', show: [{ t: 'row', k: 'r', items: ['👴', '→', '👨', '→', '👦'] }, { t: 'ans', x: '3 personas' }] },
    { clear: true, say: 'La idea clave: una misma persona puede tener dos papeles, y no hay que contarla dos veces.', show: [{ t: 'ans', x: '3 personas' }, { t: 'idea', x: '**Una persona, dos papeles**: el del medio es padre e hijo a la vez, pero es una sola persona.' }] },
  ] },

{ id: 'juguetes', level: 1, emoji: '🧸', title: 'Las tres cajas de juguetes', cat: 'Partes iguales',
  q: 'Hugo guarda **60 juguetes** en tres cajas:\n\n• La **mediana** tiene **el doble** que la pequeña.\n• La **grande** tiene **el triple** que la pequeña.\n\n¿Cuántos juguetes hay en la caja **grande**?',
  qSay: 'Hugo guarda sesenta juguetes en tres cajas. La mediana tiene el doble que la pequeña. La grande tiene el triple que la pequeña. ¿Cuántos juguetes hay en la caja grande?',
  ask: '¿Cuántos en la grande?', ph: 'Un número', ans: { num: 30, also: [10, 20, 60, 6, 3] },
  traps: [{ v: 20, m: 'Si has hecho 60 : 3, las cajas serían iguales, y no lo son. Y si 20 es la **mediana**, ¡te falta poco!' },
    { v: 10, m: 'Esa es la caja **pequeña**, ¡muy bien! Te preguntan por la grande.' },
    { v: 180, m: '¡Hay más juguetes en esa caja que en total!' },
    { v: 12, m: 'Suma otra vez las partes: 1 de la pequeña, 2 de la mediana y… ¿cuántas de la grande?' },
    { v: 36, m: 'Comprueba: si la grande tiene 36, la pequeña tiene 12 y la mediana 24. ¿Suman 60?' },
    { v: 40, m: 'Comprueba: ¿cuántos quedarían para las otras dos cajas? ¿Se cumplen el doble y el triple?' }],
  why: '¿Cuántos habría en cada caja si Hugo tuviera **90** juguetes?',
  hints: ['Dibuja la caja pequeña como **un cuadradito**. ¿Cuántos cuadraditos son las otras?',
    'Pequeña: 1 parte. Mediana: 2 partes. Grande: 3 partes.',
    'En total hay 1 + 2 + 3 = 6 partes iguales, y son 60 juguetes.',
    'Cada parte son 60 : 6 = 10 juguetes. ¿Cuántas partes tiene la grande?'],
  answer: '30 juguetes', idea: '**Partes iguales**: dibuja lo más pequeño como una parte, cuenta todas las partes y divide el total entre ellas.',
  steps: ['La pequeña es 1 parte, la mediana 2 y la grande 3.', 'En total: 1 + 2 + 3 = **6 partes**.', 'Cada parte: 60 : 6 = **10**.', 'La grande: 3 × 10 = **30**. Comprobamos: 10 + 20 + 30 = 60.'],
  film: [
    { clear: true, say: 'Dibujamos la caja pequeña como una parte. La mediana son dos partes iguales, y la grande, tres.', show: [{ t: 'tbl', k: 't', rows: [['pequeña', '🟨'], ['mediana', '🟨🟨'], ['grande', '🟨🟨🟨']] }] },
    { say: 'En total hay seis partes iguales, y son sesenta juguetes. Cada parte tiene diez.', show: [{ t: 'eq', k: 'e', x: '60 : 6 partes = **10**' }] },
    { say: 'La caja grande tiene tres partes: treinta juguetes. Comprobamos: diez, más veinte, más treinta, son sesenta.', show: [{ t: 'eq', k: 'e', x: '10 + 20 + **30** = 60' }, { t: 'ans', x: '30 juguetes' }] },
    { clear: true, say: 'La idea clave: dibuja lo más pequeño como una parte, cuenta todas las partes y reparte el total.', show: [{ t: 'ans', x: '30 juguetes' }, { t: 'idea', x: '**Partes iguales**: dibuja lo más pequeño como una parte, cuenta todas las partes y divide el total entre ellas.' }] },
  ] },

{ id: 'mordisco', level: 2, emoji: '✂️', title: 'El mordisco en la esquina', cat: 'Recorrer el borde',
  q: 'Un rectángulo de papel mide **10 cm** de largo y **6 cm** de alto. En una **esquina** recortamos un cuadradito de **2 cm** de lado.\n\n¿Cuántos centímetros mide ahora el **perímetro** (la vuelta entera por el borde) de la figura?',
  qSay: 'Un rectángulo de papel mide diez centímetros de largo y seis de alto. En una esquina recortamos un cuadradito de dos centímetros de lado. ¿Cuántos centímetros mide ahora el perímetro, la vuelta entera por el borde, de la figura?',
  pic: `<svg viewBox="0 0 600 340">${mordisco(0)}</svg>`,
  ask: '¿Cuántos cm?', ph: 'Solo el número', ans: { num: 32, also: [10, 6, 2, 8, 4, 16, 20, 12] },
  traps: [{ v: 28, m: 'Has quitado los dos trocitos de la esquina, pero al recortar **aparecen** bordes nuevos.' },
    { v: 24, m: 'El cuadradito tiene 4 lados, pero no todos estaban en el borde. Recorre la figura con el dedo.' },
    { v: 36, m: 'Aparecen dos lados nuevos, sí. Pero ¿no **desaparecen** también otros dos?' },
    { v: 40, m: 'No sumes toda la vuelta del cuadradito. Recorre el borde de la figura con el dedo.' },
    { v: 60, m: 'Eso es el **área** del rectángulo entero. Te piden la vuelta por el **borde**.' },
    { v: 56, m: 'Eso es el **área** que queda. Te piden la vuelta por el **borde**.' },
    { v: 16, m: 'Eso es solo un largo y un alto. ¡Da la vuelta entera!' }],
  why: '¿Y si recortaras el cuadradito en **medio** de un lado, en vez de en una esquina?',
  hints: ['Recorre el borde con el dedo. ¿Cuántos lados tiene ahora la figura?',
    'Tiene 6 lados. El de arriba y el de la derecha ahora son más cortos que antes: réstales 2.',
    'Los lados son 8, 2, 2, 4, 10 y 6. O busca un atajo: ¿qué lados desaparecen y cuáles aparecen?',
    'Desaparecen 2 + 2 y aparecen 2 + 2. ¿Cuánto medía el borde al principio?'],
  answer: '32 cm (¡lo mismo que antes!)', idea: '**Mover los lados**: los dos lados nuevos del mordisco miden lo mismo que los dos que has quitado. El área baja, pero el perímetro no cambia.',
  steps: ['Antes de cortar: 10 + 6 + 10 + 6 = **32 cm**.', 'Al recortar la esquina desaparecen dos trozos de borde: 2 + 2 cm.', 'Pero aparecen dos lados nuevos: 2 + 2 cm.', 'El perímetro sigue siendo **32 cm** (8 + 2 + 2 + 4 + 10 + 6 = 32).'],
  film: [
    { clear: true, say: 'Antes de cortar, la vuelta entera mide diez más seis, más diez, más seis: treinta y dos centímetros. ¿Qué pasa al recortar la esquina?', show: [{ t: 'svg', k: 's', vb: '0 0 600 340', h: '50%', x: mordisco(0) }, { t: 'eq', k: 'e', x: '10 + 6 + 10 + 6 = **32 cm**' }] },
    { say: 'Desaparecen dos trozos de borde de dos centímetros. Pero aparecen dos lados nuevos, que también miden dos centímetros.', show: [{ t: 'svg', k: 's', vb: '0 0 600 340', h: '50%', x: mordisco(1) }, { t: 'eq', k: 'e', x: '32 − 2 − 2 + 2 + 2 = **32**' }] },
    { clear: true, say: 'Lo comprobamos sumando los seis lados: ocho, dos, dos, cuatro, diez y seis. Treinta y dos. ¡No ha cambiado!', show: [{ t: 'eq', k: 'e', x: '8 + 2 + 2 + 4 + 10 + 6 = **32**' }, { t: 'ans', x: '32 cm' }] },
    { clear: true, say: 'La idea clave: los lados nuevos son los de antes, movidos de sitio. Hay menos papel, pero el borde mide lo mismo.', show: [{ t: 'ans', x: '32 cm' }, { t: 'idea', x: '**Mover los lados**: los lados nuevos miden lo mismo que los que quitas. El área baja, pero el perímetro no cambia.' }] },
  ] },

{ id: 'domino', level: 2, emoji: '🎲', title: 'Las fichas del dominó', cat: 'Contar con orden',
  q: 'Una ficha de dominó tiene **dos mitades**, y en cada una hay de **0 a 6 puntos**.\n\nEl juego tiene **todas** las fichas posibles, **una de cada**: también las dobles, como el 3-3. (La 2-5 y la 5-2 son **la misma** ficha, girada.)\n\n¿Cuántas fichas tiene el juego?',
  qSay: 'Una ficha de dominó tiene dos mitades, y en cada una hay de cero a seis puntos. El juego tiene todas las fichas posibles, una de cada: también las dobles, como el tres tres. La dos cinco y la cinco dos son la misma ficha, girada. ¿Cuántas fichas tiene el juego?',
  ask: '¿Cuántas fichas?', ph: 'Un número', ans: { num: 28, also: [7, 6, 5, 4, 3, 2, 1, 21, 0, 42, 49, 56] },
  traps: [{ v: 49, m: 'Con 7 × 7 cuentas la 2-5 **y** la 5-2, pero son la misma ficha.' },
    { v: 21, m: '¿Has contado las **dobles**, como la 3-3? ¿Y todas las que tienen un **0**?' },
    { v: 42, m: 'Te faltan las **dobles**, y además cuentas la 2-5 y la 5-2 como si fueran distintas.' },
    { v: 36, m: 'Del 0 al 6 hay **7** números, no 6. ¡El 0 también cuenta! Y la 2-5 y la 5-2 son la misma.' },
    { v: 15, m: '¿Has contado el **0** y las **dobles**?' },
    { v: 27, m: 'Repasa tu lista con orden. ¿Tienes la 0-0 y la 6-6?' },
    { v: 7, m: 'Esas son solo las **dobles**, o las que tienen un 0. Hay más.' }],
  why: '¿Cuántas fichas tendría un dominó que llegara hasta el **9**?',
  hints: ['Haz una lista **con orden**: primero todas las que tienen un 0.',
    'Con el 0 hay 7 fichas: 0-0, 0-1, 0-2, 0-3, 0-4, 0-5 y 0-6.',
    'Ahora las del 1, pero sin repetir la 0-1: 1-1, 1-2… hasta 1-6. Son 6.',
    'Cada vez hay una ficha menos: 7 + 6 + 5 + …'],
  answer: '28 fichas', idea: '**Contar con orden**: haz una lista ordenada y no mires hacia atrás. Así no repites ninguna ficha ni te dejas ninguna.',
  steps: ['Con el 0: 0-0, 0-1, … 0-6 → **7** fichas.', 'Con el 1, sin repetir la 0-1: 1-1, … 1-6 → **6** fichas.', 'Con el 2 hay 5, con el 3 hay 4, con el 4 hay 3, con el 5 hay 2 y con el 6 solo la 6-6.', '7 + 6 + 5 + 4 + 3 + 2 + 1 = **28** fichas.'],
  film: [
    { clear: true, say: 'Contamos con orden. Primero, todas las fichas que tienen un cero: son siete.', show: [{ t: 'row', k: 'a', sm: true, items: ['0-0', '0-1', '0-2', '0-3', '0-4', '0-5', '0-6'] }, { t: 'eq', k: 'e', x: '**7** fichas' }] },
    { say: 'Ahora las del uno. La cero uno ya la tenemos, así que empezamos por la uno uno: son seis.', show: [{ t: 'row', k: 'b', sm: true, items: ['1-1', '1-2', '1-3', '1-4', '1-5', '1-6'] }, { t: 'eq', k: 'e', x: '7 + **6**' }] },
    { clear: true, say: 'Y así, cada vez hay una menos, hasta llegar a la seis seis. Sumamos todo: veintiocho fichas.', show: [{ t: 'tbl', k: 't', rows: [['empieza por', '0', '1', '2', '3', '4', '5', '6'], ['fichas', '!7', '!6', '!5', '!4', '!3', '!2', '!1']] }, { t: 'ans', x: '28 fichas' }] },
    { clear: true, say: 'La idea clave: haz una lista con orden, sin mirar hacia atrás. Así no repites ninguna ni te dejas ninguna.', show: [{ t: 'ans', x: '28 fichas' }, { t: 'idea', x: '**Contar con orden**: una lista ordenada, sin mirar hacia atrás, no repite ni se deja ninguna.' }] },
  ] },

{ id: 'masmenos', level: 2, emoji: '🎢', title: 'Menos, más, menos, más', cat: 'Buscar un atajo',
  q: 'Esta cuenta baja del 100 al 1, cambiando de signo cada vez:\n\n**100 − 99 + 98 − 97 + 96 − 95 + … + 4 − 3 + 2 − 1**\n\n¿Cuánto da?',
  qSay: 'Esta cuenta baja del cien al uno, cambiando de signo cada vez: cien menos noventa y nueve, más noventa y ocho, menos noventa y siete, más noventa y seis, menos noventa y cinco, y así hasta más cuatro, menos tres, más dos, menos uno. ¿Cuánto da?',
  ask: '¿Cuánto da?', ph: 'Un número', ans: { num: 50, also: [1, 2, 100, 99, 98, 97] },
  traps: [{ v: 100, m: 'Hay 100 **números**. Pero ¿cuántas **parejas** forman?' },
    { v: 1, m: 'La primera pareja da 1, ¡bien! ¿Y las demás?' },
    { v: 0, m: 'Los números no se anulan del todo: ¿cuánto da 100 − 99?' },
    { v: 49, m: '¡Casi! Cuenta otra vez las parejas: la última es 2 − 1.' },
    { v: 51, m: '¡Casi! Cuenta otra vez las parejas: 100 números, de dos en dos.' },
    { v: 99, m: 'No hay 99 restas: los signos se van **turnando**.' },
    { v: 5050, m: 'Eso saldría si **todo** fueran sumas. Mira los signos.' }],
  why: '¿Cuánto daría **101 − 100 + 99 − 98 + … + 3 − 2 + 1**?',
  hints: ['No lo hagas de un tirón. Prueba con una cuenta corta: 6 − 5 + 4 − 3 + 2 − 1.',
    'Junta los números **de dos en dos**: (100 − 99), (98 − 97), …',
    'Cada pareja da 1.',
    'Hay 100 números. ¿Cuántas parejas salen?'],
  answer: '50', idea: '**Hacer parejas**: si agrupas los números de dos en dos, una cuenta larguísima se convierte en sumar unos.',
  steps: ['Agrupamos: (100 − 99) + (98 − 97) + … + (2 − 1).', 'Cada pareja da **1**.', '100 números forman 100 : 2 = **50** parejas.', '50 × 1 = **50**.'],
  film: [
    { clear: true, say: 'Parece una cuenta larguísima. Pero vamos a juntar los números de dos en dos.', show: [{ t: 'eq', k: 'e', x: '(100 − 99) + (98 − 97) + … + (2 − 1)' }] },
    { say: 'Cien menos noventa y nueve es uno. Noventa y ocho menos noventa y siete, también uno. ¡Todas las parejas dan uno!', show: [{ t: 'eq', k: 'f', x: '**1** + **1** + … + **1**' }] },
    { say: '¿Cuántas parejas hay? Cien números, de dos en dos: cincuenta parejas. La cuenta entera da cincuenta.', show: [{ t: 'eq', k: 'g', x: '100 : 2 = **50** parejas' }, { t: 'ans', x: '50' }] },
    { clear: true, say: 'La idea clave: haz parejas, y una cuenta larguísima se convierte en sumar unos.', show: [{ t: 'ans', x: '50' }, { t: 'idea', x: '**Hacer parejas**: agrupando de dos en dos, una cuenta larguísima se convierte en sumar unos.' }] },
  ] },

{ id: 'relojloco', level: 3, emoji: '⏰', title: 'El reloj que corre demasiado', cat: 'Tiempo del reloj, tiempo de verdad',
  q: 'El reloj de la abuela corre demasiado: por cada **hora de verdad**, avanza **1 hora y 10 minutos**.\n\nA las **12 del mediodía** la abuela lo pone en hora. Esa misma tarde, el reloj marca las **7**.\n\n¿Cuántas **horas de verdad** han pasado?',
  qSay: 'El reloj de la abuela corre demasiado: por cada hora de verdad, avanza una hora y diez minutos. A las doce del mediodía la abuela lo pone en hora. Esa misma tarde, el reloj marca las siete. ¿Cuántas horas de verdad han pasado?',
  ask: '¿Cuántas horas de verdad?', ph: 'Un número', ans: { num: 6, also: [420, 70, 60, 7, 0, 10] },
  traps: [{ v: 7, m: 'Eso es lo que ha avanzado **el reloj**. Pero el reloj corre más que el tiempo de verdad.' },
    { v: 8, m: 'El reloj va **adelantado**: ¿ha pasado más tiempo del que marca, o menos?' },
    { v: 5, m: 'En 5 horas de verdad, el reloj avanza 5 horas y 50 minutos. ¿Llega a las 7?' },
    { v: 50, m: 'El reloj gana 10 minutos por cada hora **de verdad**, no por cada hora que marca él. Con 5 horas y 50 minutos aún no llega a las 7.' },
    { v: 18, m: '¡Esa es la hora de verdad! Pero te preguntan cuántas horas **han pasado** desde las 12.' },
    { v: 420, m: 'Esos son los minutos que ha avanzado el reloj. ¿Cuánto avanza en cada hora de verdad?' },
    { v: 70, m: 'Eso es lo que avanza el reloj, en minutos, en **una** hora de verdad.' },
    { v: 360, m: 'Eso son minutos. ¿Cuántas **horas** son?' }],
  why: '¿Cuántas horas de verdad tienen que pasar para que el reloj vaya adelantado **12 horas** justas y parezca que va bien?',
  hints: ['¿Qué marca el reloj cuando ha pasado **1 hora** de verdad? ¿Y 2 horas?',
    'Pásalo a minutos: en cada hora de verdad, el reloj avanza **70 minutos**.',
    'De las 12 a las 7, el reloj ha avanzado 7 horas: 7 × 60 = 420 minutos.',
    '¿Cuántas veces cabe 70 en 420?'],
  answer: '6 horas (en realidad son las 6 de la tarde)', idea: '**Dos tiempos distintos**: separa lo que marca el reloj de lo que pasa de verdad, y busca cuánto avanza uno por cada hora del otro.',
  steps: ['Por cada hora de verdad, el reloj avanza 60 + 10 = **70 minutos**.', 'De las 12 a las 7 ha avanzado 7 × 60 = **420 minutos**.', '420 : 70 = **6** horas de verdad.', 'Comprobamos: en 6 horas se adelanta 6 × 10 = 60 minutos, justo 1 hora. Son las 6 y marca las 7.'],
  film: [
    { clear: true, say: 'Hay dos tiempos: el de verdad y el que marca el reloj. Cuando pasa una hora de verdad, el reloj avanza setenta minutos.', show: [{ t: 'tbl', k: 't', head: true, rows: [['de verdad', '12:00', '1:00', '2:00', '3:00'], ['el reloj', '12:00', '1:10', '2:20', '3:30']] }] },
    { say: 'De las doce a las siete, el reloj ha avanzado siete horas, que son cuatrocientos veinte minutos.', show: [{ t: 'eq', k: 'e', x: '7 × 60 = **420** minutos del reloj' }] },
    { say: 'Cada hora de verdad son setenta minutos del reloj. Cuatrocientos veinte entre setenta: seis horas de verdad.', show: [{ t: 'eq', k: 'e', x: '420 : 70 = **6**' }, { t: 'ans', x: '6 horas' }] },
    { clear: true, say: 'La idea clave: separa los dos tiempos, y busca cuánto avanza uno por cada hora del otro.', show: [{ t: 'ans', x: '6 horas' }, { t: 'idea', x: '**Dos tiempos distintos**: separa lo que marca el reloj de lo que pasa de verdad.' }] },
  ] },

{ id: 'liguilla', level: 3, emoji: '🏆', title: 'Los empates de la liguilla', cat: 'Mirar el total',
  q: 'En una liguilla hay **4 equipos**. Cada equipo juega **una vez** contra cada uno de los otros.\n\n• El que **gana** se lleva **3 puntos**, y el que pierde, 0.\n• Si **empatan**, cada equipo se lleva **1 punto**.\n\nAl final, sumando los puntos de los 4 equipos, salen **16**. ¿Cuántos partidos acabaron en **empate**?',
  qSay: 'En una liguilla hay cuatro equipos. Cada equipo juega una vez contra cada uno de los otros. El que gana se lleva tres puntos, y el que pierde, cero. Si empatan, cada equipo se lleva un punto. Al final, sumando los puntos de los cuatro equipos, salen dieciséis. ¿Cuántos partidos acabaron en empate?',
  ask: '¿Cuántos empates?', ph: 'Un número', ans: { num: 2, also: [6, 18, 16, 3, 4, 12] },
  traps: [{ v: 6, m: '6 son **todos** los partidos. ¿Cuántos puntos habría si ninguno fuera empate?' },
    { v: 1, m: 'Con 1 empate y 5 victorias, ¿cuántos puntos se reparten?' },
    { v: 3, m: 'Con 3 empates y 3 victorias, ¿cuántos puntos se reparten?' },
    { v: 4, m: 'Quizá has contado los partidos **ganados**. Comprueba: ¿cuántos puntos dan 4 empates y 2 victorias?' },
    { v: 0, m: 'Sin empates, cada partido repartiría 3 puntos. ¿Saldrían 16?' },
    { v: 20, m: '¿Has contado cada partido **dos veces**? El A contra B y el B contra A son el mismo.' },
    { v: 8, m: '¡Hay menos de 8 partidos en toda la liguilla! Cuéntalos primero.' }],
  why: '¿Cuál es el total de puntos **más pequeño** que podría salir en esta liguilla?',
  hints: ['Primero, ¿cuántos **partidos** se juegan en total?',
    'Se juegan 6 partidos. ¿Cuántos puntos se reparten en un partido con ganador? ¿Y en un empate?',
    'Con ganador se reparten 3 puntos; en un empate, 1 + 1 = 2. Si no hubiera empates, el total sería 6 × 3.',
    'Sin empates habría 18 puntos, y cada empate quita 1.'],
  answer: '2 empates', idea: '**Mirar el total**: imagina que ningún partido acaba en empate, y mira cuántos puntos faltan. Cada empate quita justo uno.',
  steps: ['Partidos: 3 + 2 + 1 = **6**.', 'Si nadie empatara se repartirían 6 × 3 = **18 puntos**.', 'En un empate se reparten 2 puntos en vez de 3: cada empate **quita 1**.', '18 − 16 = **2** empates. Comprobamos: 4 × 3 + 2 × 2 = 16.'],
  film: [
    { clear: true, say: 'Primero contamos los partidos. El primer equipo juega tres, al segundo le quedan dos nuevos, y al tercero, uno. En total, seis.', show: [{ t: 'eq', k: 'e', x: '3 + 2 + 1 = **6** partidos' }] },
    { say: 'Si alguien gana, el partido reparte tres puntos. Si empatan, solo dos: uno para cada equipo.', show: [{ t: 'tbl', k: 't', head: true, rows: [['partido', 'puntos que reparte'], ['con ganador', '3'], ['empate', '!2']] }] },
    { say: 'Sin empates habría seis por tres, dieciocho puntos. Pero hay dieciséis. Faltan dos, y cada empate quita uno: hubo dos empates.', show: [{ t: 'eq', k: 'e', x: '6 × 3 = 18 → 18 − 16 = **2**' }, { t: 'ans', x: '2 empates' }] },
    { clear: true, say: 'La idea clave: imagina que no hay ningún empate, y mira cuántos puntos faltan.', show: [{ t: 'ans', x: '2 empates' }, { t: 'idea', x: '**Mirar el total**: imagina que no hay empates y mira cuántos puntos faltan. Cada empate quita justo uno.' }] },
  ] },

{ id: 'piscina', level: 3, emoji: '🏊', title: 'El camino de la piscina', cat: 'Las esquinas también cuentan',
  q: 'Una piscina rectangular mide **8 metros** de largo y **5 metros** de ancho. Alrededor, por los cuatro lados y también en las **esquinas**, hay un camino de **2 metros** de ancho.\n\nEl camino se cubre con baldosas cuadradas de **1 metro** de lado. ¿Cuántas baldosas hacen falta?',
  qSay: 'Una piscina rectangular mide ocho metros de largo y cinco metros de ancho. Alrededor, por los cuatro lados y también en las esquinas, hay un camino de dos metros de ancho. El camino se cubre con baldosas cuadradas de un metro de lado. ¿Cuántas baldosas hacen falta?',
  pic: `<svg viewBox="0 0 600 260">${piscina(0)}</svg>`,
  ask: '¿Cuántas baldosas?', ph: 'Un número', ans: { num: 68, also: [108, 40, 12, 9, 8, 5, 2, 4, 52, 16, 32, 20, 1] },
  traps: [{ v: 30, m: 'El camino está en **los dos lados** de la piscina: ¿cuánto se suma al largo en total? ¿Y al ancho?' },
    { v: 52, m: 'Has puesto los cuatro lados, pero te faltan las **esquinas**.' },
    { v: 108, m: 'Eso es el rectángulo grande **entero**, con la piscina dentro. ¡En el agua no se ponen baldosas!' },
    { v: 40, m: 'Eso es lo que ocupa la **piscina**. Te preguntan por el camino.' },
    { v: 26, m: 'Eso es la vuelta de la piscina, en metros. El camino tiene 2 metros de ancho.' },
    { v: 56, m: 'Mira bien las **esquinas**: ¿cuántas baldosas caben en cada una?' },
    { v: 84, m: '¿Has contado las **esquinas** dos veces?' },
    { v: 70, m: 'Eso es 10 × 7: has sumado los 2 metros por **un solo lado**. Y luego hay que quitar la piscina.' }],
  why: 'Si el camino midiera solo **1 metro** de ancho, ¿harían falta justo la mitad de baldosas?',
  hints: ['Piensa en dos rectángulos: la piscina, y la piscina **con** el camino.',
    'El camino añade 2 metros por **cada** lado: el rectángulo grande mide 8 + 2 + 2 de largo.',
    'El grande mide 12 × 9 metros. ¿Cuántas baldosas serían si no hubiera piscina?',
    '12 × 9 = 108. Ahora quita la piscina: 8 × 5.'],
  answer: '68 baldosas', idea: '**El grande menos el pequeño**: en vez de contar el camino a trozos, calcula el rectángulo entero y quítale el agujero.',
  steps: ['El rectángulo grande mide 8 + 2 + 2 = **12 m** de largo y 5 + 2 + 2 = **9 m** de ancho.', 'Caben 12 × 9 = **108** baldosas.', 'La piscina ocupa 8 × 5 = **40**.', 'El camino: 108 − 40 = **68** baldosas.'],
  film: [
    { clear: true, say: 'El camino rodea la piscina. Contarlo a trozos es un lío, porque es fácil olvidar las esquinas.', show: [{ t: 'svg', k: 's', vb: '0 0 600 260', h: '48%', x: piscina(1) }] },
    { say: 'Mejor miramos el rectángulo grande. De largo, ocho más dos más dos: doce. De ancho, cinco más dos más dos: nueve. En total, ciento ocho baldosas.', show: [{ t: 'svg', k: 's', vb: '0 0 600 260', h: '48%', x: piscina(0) }, { t: 'eq', k: 'e', x: '12 × 9 = **108**' }] },
    { say: 'Ahora quitamos la piscina: ocho por cinco, cuarenta. Quedan sesenta y ocho baldosas.', show: [{ t: 'eq', k: 'e', x: '108 − 40 = **68**' }, { t: 'ans', x: '68 baldosas' }] },
    { clear: true, say: 'La idea clave: calcula el rectángulo entero y quítale el agujero.', show: [{ t: 'ans', x: '68 baldosas' }, { t: 'idea', x: '**El grande menos el pequeño**: calcula el rectángulo entero y quítale el agujero.' }] },
  ] },

{ id: 'sobres', level: 4, emoji: '✉️', title: 'Todas las cartas mal', cat: 'Fijar una y seguir',
  q: 'Leo ha escrito **4 cartas**, para Ana, Bea, Carlos y Dani, y tiene **4 sobres**, uno para cada amigo. Mete **una carta en cada sobre**, pero está tan dormido que **ninguna** carta acaba en su sobre.\n\n¿De cuántas **maneras distintas** puede haber pasado eso?',
  qSay: 'Leo ha escrito cuatro cartas, para Ana, Bea, Carlos y Dani, y tiene cuatro sobres, uno para cada amigo. Mete una carta en cada sobre, pero está tan dormido que ninguna carta acaba en su sobre. ¿De cuántas maneras distintas puede haber pasado eso?',
  ask: '¿Cuántas maneras?', ph: 'Un número', ans: { num: 9, also: [3, 4, 1, 24] },
  traps: [{ v: 24, m: 'Esas son **todas** las maneras de meter las cartas. En muchas, alguna acierta.' },
    { v: 23, m: 'No basta con que no estén todas bien: **ninguna** puede estar en su sobre.' },
    { v: 3, m: 'La carta de Ana puede ir a 3 sobres, ¡bien! ¿De cuántas maneras se completa **cada** caso?' },
    { v: 6, m: 'Hay más. ¿Has probado cambios de dos en dos **y** también en cadena entre los cuatro?' },
    { v: 18, m: 'Son demasiadas: en algunas, una carta acaba en su sobre. Fija la de Ana y haz la lista.' },
    { v: 8, m: '¡Casi! Te falta alguna. Fija la carta de Ana y haz la lista con orden.' },
    { v: 12, m: 'Son demasiadas. Comprueba que **ninguna** carta esté en su sobre.' },
    { v: 81, m: 'Cada carta puede ir a 3 sobres, pero en cada sobre solo cabe **una** carta.' }],
  why: '¿Puede pasar que **exactamente 3** cartas estén bien y solo 1 esté mal?',
  hints: ['Empieza por la carta de Ana. ¿En qué sobres puede estar?',
    'Puede estar en el de Bea, el de Carlos o el de Dani: **3 casos** que funcionan igual.',
    'Imagina que está en el sobre de Bea. Ahora coloca la carta de **Bea** en cada sobre que queda, y mira qué pasa con las otras dos.',
    'Si la de Ana está en el sobre de Bea, la de Bea puede ir a 3 sobres, y cada vez las otras dos solo tienen una manera.'],
  answer: '9 maneras', idea: '**Fijar una y seguir**: coloca una carta, cuenta cómo se completa ese caso, y multiplica por los casos que funcionan igual.',
  steps: ['La carta de Ana puede ir al sobre de Bea, de Carlos o de Dani: **3 casos** iguales.', 'Caso «Ana en el sobre de Bea»: la carta de Bea puede ir al sobre de Ana, de Carlos o de Dani.', 'En cada una de esas 3 opciones, las cartas de Carlos y Dani solo tienen **una** manera de estar las dos mal.', '3 × 3 = **9** maneras.'],
  film: [
    { clear: true, say: 'Empezamos por la carta de Ana. En su sobre no puede estar, así que va al de Bea, al de Carlos o al de Dani. Tres casos, y los tres funcionan igual.', show: [{ t: 'eq', k: 'e', x: 'carta de Ana → sobre de B, C o D: **3 casos**' }] },
    { clear: true, say: 'Miramos uno: la carta de Ana está en el sobre de Bea. Ahora colocamos la de Bea. Puede ir al sobre de Ana, al de Carlos o al de Dani. Y cada vez, las otras dos cartas solo tienen una manera de estar mal.', show: [{ t: 'tbl', k: 't', head: true, rows: [['sobre A', 'sobre B', 'sobre C', 'sobre D'], ['!Bea', 'Ana', 'Dani', 'Carlos'], ['Dani', 'Ana', '!Bea', 'Carlos'], ['Carlos', 'Ana', 'Dani', '!Bea']] }] },
    { say: 'Son tres maneras en este caso. Y como hay tres casos iguales, tres por tres: nueve maneras.', show: [{ t: 'eq', k: 'e', x: '3 casos × 3 maneras = **9**' }, { t: 'ans', x: '9 maneras' }] },
    { clear: true, say: 'La idea clave: fija una carta, cuenta cómo se completa ese caso, y multiplica por los casos iguales.', show: [{ t: 'ans', x: '9 maneras' }, { t: 'idea', x: '**Fijar una y seguir**: coloca una, cuenta ese caso y multiplica por los casos que funcionan igual.' }] },
  ] },

{ id: 'sumaseguidos', level: 4, emoji: '🪜', title: 'Los disfraces del 45', cat: 'El número del medio',
  q: 'El **9** se puede escribir como suma de **números seguidos** de 2 maneras: **4 + 5** y **2 + 3 + 4**.\n\n¿De cuántas maneras se puede escribir el **45** como suma de **dos o más números seguidos**? (Los números empiezan en el 1: el 0 no vale. Cambiar el orden no cuenta como otra manera.)',
  qSay: 'El nueve se puede escribir como suma de números seguidos de dos maneras: cuatro más cinco, y dos más tres más cuatro. ¿De cuántas maneras se puede escribir el cuarenta y cinco como suma de dos o más números seguidos? Los números empiezan en el uno: el cero no vale. Cambiar el orden no cuenta como otra manera.',
  ask: '¿Cuántas maneras?', ph: 'Un número', ans: { num: 5, also: [2, 3, 6, 9, 45] },
  traps: [{ v: 1, m: 'Hay más. Prueba con 2 números, con 3, con 4…' },
    { v: 2, m: 'Esas son las del 9, o te faltan algunas. ¿Has probado con 5 números? ¿Y con más?' },
    { v: 3, m: 'Vas bien, pero hay más. ¿Hasta **cuántos** números seguidos puedes sumar sin pasarte de 45?' },
    { v: 4, m: 'Vas bien, pero hay más. Prueba también con **muchos** números pequeños.' },
    { v: 6, m: 'Repasa tu lista: ¿todas las sumas tienen **dos o más** números? ¿Has usado el **0**, que no vale?' }],
  why: '¿Se puede escribir el **16** como suma de números seguidos?',
  hints: ['Ve con orden: ¿se puede con **2** números seguidos? ¿Y con 3? ¿Y con 4?',
    'Con 3 números, el del **medio** es 45 : 3 = 15, así que son 14 + 15 + 16. Haz lo mismo con 5.',
    'Con una cantidad par, el centro cae entre dos números: 45 : 2 = 22 y medio, así que 22 + 23. Prueba con 4, 6 y 8.',
    '¿Hasta dónde hay que probar? 1 + 2 + … + 9 = 45, y con 10 números ya te pasas.'],
  answer: '5 maneras', idea: '**El número del medio**: divide el total entre cuántos números quieres. Si son impares, tiene que salir exacto; si son pares, tiene que salir «y medio».',
  steps: ['Con 2: **22 + 23**. Con 3 (el medio es 15): **14 + 15 + 16**.', 'Con 5 (el medio es 9): **7 + 8 + 9 + 10 + 11**. Con 6 (el centro es 7 y medio): **5 + 6 + 7 + 8 + 9 + 10**.', 'Con 9 (el medio es 5): **1 + 2 + … + 9**.', 'Con 4, 7 y 8 no sale, y con 10 o más te pasas (1 + … + 10 = 55). Son **5** maneras.'],
  film: [
    { clear: true, say: 'Vamos con orden. Con tres números seguidos, el del medio es cuarenta y cinco entre tres: quince. Así que son catorce, quince y dieciséis.', show: [{ t: 'eq', k: 'e', x: '45 : 3 = 15 → 14 + **15** + 16' }] },
    { say: 'Con dos números, el centro es veintidós y medio, justo entre veintidós y veintitrés. ¡También vale!', show: [{ t: 'eq', k: 'f', x: '45 : 2 = 22 y medio → **22 + 23**' }] },
    { clear: true, say: 'Seguimos probando. Con cinco, con seis y con nueve también sale. Con cuatro, con siete y con ocho, no. Y con diez ya nos pasamos.', show: [{ t: 'tbl', k: 't', rows: [['2 números', '!22 + 23'], ['3 números', '!14 + 15 + 16'], ['5 números', '!7 + 8 + 9 + 10 + 11'], ['6 números', '!5 + 6 + 7 + 8 + 9 + 10'], ['9 números', '!1 + 2 + … + 9']] }, { t: 'ans', x: '5 maneras' }] },
    { clear: true, say: 'La idea clave: divide el total entre cuántos números quieres, y encontrarás el del medio.', show: [{ t: 'ans', x: '5 maneras' }, { t: 'idea', x: '**El número del medio**: divide el total entre cuántos números quieres. Si son impares, exacto; si son pares, «y medio».' }] },
  ] },

{ id: 'edades36', level: 4, emoji: '🎹', title: 'La hija que toca el piano', cat: 'La pista escondida',
  q: 'Un cartero pregunta a una madre qué edades tienen sus **tres hijas**. Ella le contesta:\n\n• «Si **multiplicas** sus tres edades, sale **36**.»\n• «Si las **sumas**, sale el **número de mi casa**.»\n\nEl cartero mira el número de la casa, piensa y dice: «**Todavía no** puedo saberlo». La madre añade:\n\n• «**La mayor** toca el piano.»\n\n«¡Ahora sí!», dice el cartero. ¿Cuántos **años** tiene la mayor? (Las edades son años enteros.)',
  qSay: 'Un cartero pregunta a una madre qué edades tienen sus tres hijas. Ella le contesta: si multiplicas sus tres edades, sale treinta y seis. Si las sumas, sale el número de mi casa. El cartero mira el número de la casa, piensa y dice: todavía no puedo saberlo. La madre añade: la mayor toca el piano. ¡Ahora sí!, dice el cartero. ¿Cuántos años tiene la mayor? Las edades son años enteros.',
  ask: '¿Cuántos años tiene?', ph: 'Un número', ans: { num: 9, also: [2, 13, 36] },
  traps: [{ v: 6, m: 'Mira bien quién es **la mayor** en ese grupo. ¿Y se habría quedado el cartero con la duda?' },
    { v: 4, m: 'Con 3, 3 y 4, la suma es 10, y ningún otro grupo suma 10: el cartero lo habría sabido **a la primera**.' },
    { v: 12, m: 'Con 1, 3 y 12, la suma es 16, y ningún otro grupo suma 16: el cartero lo habría sabido **a la primera**.' },
    { v: 18, m: 'Con 1, 2 y 18, la suma es 21, y ningún otro grupo suma 21: el cartero lo habría sabido **a la primera**.' },
    { v: 36, m: 'Con 1, 1 y 36, la suma es 38, y ningún otro grupo suma 38: el cartero lo habría sabido **a la primera**.' },
    { v: 13, m: '¡Ese es el número de la casa! Te preguntan la edad de la **mayor**.' },
    { v: 2, m: 'Te preguntan por la **mayor**, no por las pequeñas.' }],
  why: '¿Qué edades tendrían las tres si la madre hubiera dicho «La pequeña toca el piano»?',
  hints: ['Haz una lista de **todos** los grupos de tres números que multiplicados dan 36. Hay 8.',
    'Al lado de cada grupo, escribe su **suma**.',
    'El cartero **ve** el número de la casa y aun así duda. ¿Qué tiene que pasar con esa suma?',
    'Hay dos grupos que suman 13. ¿En cuál de los dos hay **una sola** mayor?'],
  answer: '9 años (las edades son 9, 2 y 2)', idea: '**La pista escondida**: que el cartero no pueda saberlo también es una pista. Significa que hay dos grupos con la misma suma.',
  steps: ['Grupos que multiplicados dan 36: 1-1-36, 1-2-18, 1-3-12, 1-4-9, 1-6-6, 2-2-9, 2-3-6 y 3-3-4.', 'Sus sumas: 38, 21, 16, 14, **13**, **13**, 11 y 10.', 'El cartero duda, así que la suma se repite: es **13**. Puede ser 1-6-6 o 2-2-9.', 'En 1-6-6 hay dos mayores iguales. Si hay **una** mayor, son 2, 2 y **9** años.'],
  film: [
    { clear: true, say: 'Hacemos la lista de todos los grupos de tres edades que multiplicadas dan treinta y seis, y al lado, su suma.', show: [{ t: 'tbl', k: 't', head: true, rows: [['edades', 'suma', 'edades', 'suma'], ['1, 1, 36', '38', '1, 6, 6', '13'], ['1, 2, 18', '21', '2, 2, 9', '13'], ['1, 3, 12', '16', '2, 3, 6', '11'], ['1, 4, 9', '14', '3, 3, 4', '10']] }] },
    { say: 'El cartero ve el número de la casa y, aun así, duda. Eso es una pista: la suma tiene que estar repetida. Solo se repite el trece.', show: [{ t: 'tbl', k: 't', head: true, rows: [['edades', 'suma', 'edades', 'suma'], ['1, 1, 36', '38', '1, 6, 6', '!13'], ['1, 2, 18', '21', '2, 2, 9', '!13'], ['1, 3, 12', '16', '2, 3, 6', '11'], ['1, 4, 9', '14', '3, 3, 4', '10']] }] },
    { clear: true, say: 'Quedan dos grupos. En uno, las dos mayores tienen seis años: no hay una sola mayor. En el otro sí: la mayor tiene nueve años.', show: [{ t: 'row', k: 'a', items: ['1', '~6', '~6'] }, { t: 'row', k: 'b', items: ['2', '2', '!9'] }, { t: 'ans', x: '9 años' }] },
    { clear: true, say: 'La idea clave: cuando alguien dice que no puede saberlo, también te está dando una pista.', show: [{ t: 'ans', x: '9 años' }, { t: 'idea', x: '**La pista escondida**: si el cartero no puede saberlo, es que hay dos grupos con la misma suma.' }] },
  ] },
];
})();
