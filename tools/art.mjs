// Draws the pictures in art/. Each one is made from the numbers of the result that it stands for.
import fs from 'node:fs';
import { N, shuffled, weave, path, stacked } from './loom.mjs';
const data = f => fs.readFileSync(new URL('./data/' + f, import.meta.url), 'utf8');
const out = new URL('../art/', import.meta.url);
const f = v => +v.toFixed(1);
export const INK = '#14172e', LAPIS = '#1f2f96', NIGHT = '#131734', VERDIGRIS = '#0d7565', VERMILION = '#cc3d25', ORPIMENT = '#f4b731', ROSE = '#f7d5c8';
const save = (name, w, h, ground, body) => { const s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" fill="none"><path fill="${ground}" d="M0 0h${w}v${h}H0z"/>${body}</svg>\n`; fs.writeFileSync(new URL(name + '.svg', out), s); return [name, s.length]; };
const arc = (cx, cy, r0, r1, a0, a1) => { const p = (r, a) => `${f(cx + r * Math.sin(a))} ${f(cy - r * Math.cos(a))}`, big = a1 - a0 > Math.PI ? 1 : 0; return `M${p(r1, a0)}A${f(r1)} ${f(r1)} 0 ${big} 1 ${p(r1, a1)}L${p(r0, a1)}A${f(r0)} ${f(r0)} 0 ${big} 0 ${p(r0, a0)}Z`; };

// 34 beads of different sizes go in at the top in any order and come out from small to large.
function sorting(w = 1400, h = 1000) {
  const order = shuffled(19), t = weave(order, { mix: 0.45 }), m = 70, col = (w - 2 * m) / N, x = i => m + (i + 0.5) * col;
  const size = k => 5 + k * 0.42, top = 118, bottom = h - 118, y = s => top + 46 + s * (bottom - top - 92);
  const paint = k => [VERMILION, '#fff', LAPIS, VERDIGRIS][k * 7 % 4];
  const lines = stacked(t).map(q => { const d = path(q, x, y, top, bottom); return `<path d="${d}" stroke="${ORPIMENT}" stroke-width="10"/><path d="${d}" stroke="${INK}" stroke-width="3.4"/>`; }).join('');
  const beads = order.map((k, i) => `<circle cx="${f(x(i))}" cy="${top}" r="${f(size(k))}" fill="${paint(k)}"/><circle cx="${f(x(k))}" cy="${bottom}" r="${f(size(k))}" fill="${paint(k)}"/>`).join('');
  return save('sorting', w, h, ORPIMENT, lines + `<g stroke="${INK}" stroke-width="3.4">${beads}</g>`);
}

// The numbers 1 to 368 around a circle, starting at the top, in the four colours of the proof.
function four(s = 1000) {
  const text = data('colouring.txt').trim(), n = text.length, paint = { A: '#ff6846', B: ORPIMENT, C: '#3fb79c', D: '#5b6ff0' }, step = 2 * Math.PI / n, R = 430, r = 190;
  let body = '';
  for (const c of 'ABCD') body += `<path fill="${paint[c]}" d="${[...text].map((x, i) => x === c ? arc(s / 2, s / 2, r, R, i * step + step * 0.13, (i + 1) * step - step * 0.13) : '').join('')}"/>`;
  return save('four', s, s, NIGHT, body);
}

// A machine with 9 states. Every state is a thread; under the shortest reset word they wind inwards and join.
function reset(s = 1000, n = 9) {
  const c = y => y < 2 ? 0 : n + 1 - y, d = y => y === n - 1 ? 1 : n - 1 - y, m = (n - 1) / 2, cd = i => 'cd'.repeat(i);
  const pairs = (('dd' + cd(m)).repeat(m - 1) + 'dd' + cd(m - 1)).match(/../g), T = pairs.length, turns = pairs.filter(p => p === 'cd').length * 2 / n;
  // `off` is how far a thread has slipped against the steady turning of the whole
  let live = Array.from({ length: n }, (_, y) => ({ y, base: y, off: [0], many: [1], into: null }));
  const all = [...live];
  let turned = 0;
  for (const p of pairs) {
    turned += p === 'cd' ? 2 : 0;
    const met = new Map();
    for (const q of live) {
      q.y = [...p].reduce((v, x) => x === 'c' ? c(v) : d(v), q.y);
      const was = q.off.at(-1); let slip = ((q.y - (q.base + was - turned)) % n + n) % n; if (slip > n / 2) slip -= n;
      q.off.push(was + slip);
      const o = met.get(q.y);
      if (o) { q.into = o; q.end = q.off.length - 1; o.many.push(o.many.at(-1) + q.many.at(-1)); q.many.push(q.many.at(-1)); } else { met.set(q.y, q); q.many.push(q.many.at(-1)); }
      while (q.many.length > q.off.length) q.many.splice(-2, 1);
    }
    live = [...met.values()];
  }
  if (live.length !== 1) throw Error('not a reset word');
  const R = 440, soft = (list, t) => { let a = 0, w = 0; for (let i = 0; i < list.length; i++) { const k = Math.exp(-(((t - i) / 0.62) ** 2)); a += list[i] * k, w += k; } return a / w; };
  const spot = (q, t) => { const a = (q.base + soft(q.off, t) - turns * n * t / T) / n * 2 * Math.PI, r = R * (1 - t / T) ** 0.8; return [s / 2 + r * Math.sin(a), s / 2 - r * Math.cos(a)]; };
  const width = k => 6 + 6.5 * (k - 1) ** 0.62, step = 1 / 9;
  let body = '';
  for (const q of all) {
    const end = q.into ? q.end : T;
    for (let t = 0; t < end - 1e-9; t += 0.5) { const pts = []; for (let u = t; u <= Math.min(end, t + 0.5) + 1e-9; u += step / 2) pts.push(spot(q, u).map(f).join(' ')); body += `<path stroke-width="${f(width(q.many[Math.min(q.many.length - 1, Math.round(t))]))}" d="M${pts.join('L')}"/>`; }
  }
  const starts = all.map(q => { const [x, y] = spot(q, 0); return `<circle cx="${f(x)}" cy="${f(y)}" r="17"/>`; }).join('');
  return save('reset', s, s, VERMILION, `<g stroke="#fff" stroke-linecap="round" stroke-linejoin="round">${body}</g><g fill="#fff">${starts}</g><circle cx="${s / 2}" cy="${s / 2}" r="38" fill="${ORPIMENT}"/>`);
}

// The best colourings for sums of 5, 6, 7, ... numbers, one ring for each, from the middle outwards.
function two(s = 1000) {
  const W = k => { let most = k - 1; for (let i = 0; i < k; i++) most = Math.max(most, i * (k - 2 - 2 * i) / 2); return k * (k * k + 2 * k - 1) / 2 + (k - 1) * most; };
  const best = k => { const T = k * (k + 1) / 2, last = W(k) - 1; if (k <= 18) return [[1, 1, 0], [2, T + k - 1, 1], [T + k, last - T + 1, 0], [last - T + 2, last, 1]]; const q = Math.floor(k / 4); return [[1, q, 0], [q + 1, T + k * q - 1, 1], [T + k * q, last, 0]]; };
  const from = 5, to = 30, R = 440, r = 92, h = (R - r) / (to - from + 1), paint = ['#fff', ORPIMENT];
  let body = '';
  for (let k = from; k <= to; k++) { const n = W(k) - 1, r0 = r + (k - from) * h; for (const [a, b, c] of best(k)) body += `<path fill="${paint[c]}" d="${arc(s / 2, s / 2, r0 + h * 0.17, r0 + h * 0.83, (a - 1) / n * 2 * Math.PI, b / n * 2 * Math.PI - 0.0001)}"/>`; }
  return save('two', s, s, VERDIGRIS, body);
}

// 27 points in a square and the 48 smallest triangles between them, all of the same size.
function points(s = 1000) {
  const set = JSON.parse(data('points.json')).find(x => x.region === 'square' && x.n === 27), m = 60, P = set.points, at = P.map(([x, y]) => [m + x * (s - 2 * m), s - m - y * (s - 2 * m)]);
  const area = (a, b, c) => Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])) / 2, all = [];
  for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) for (let k = j + 1; k < P.length; k++) all.push([area(P[i], P[j], P[k]), i, j, k]);
  const least = all.reduce((v, a) => Math.min(v, a[0]), 1), tied = all.filter(a => a[0] < least * (1 + 1e-9));
  if (tied.length !== set.ties) throw Error('ties ' + tied.length);
  const kinds = new Map(), paint = [ORPIMENT, '#ff6846', '#7fd8c0', '#fff'];
  const tri = tied.map(([, ...t]) => { const key = [[0, 1], [1, 2], [0, 2]].map(([a, b]) => Math.hypot(P[t[a]][0] - P[t[b]][0], P[t[a]][1] - P[t[b]][1]).toFixed(4)).sort().join(); if (!kinds.has(key)) kinds.set(key, kinds.size); return `<path fill="${paint[kinds.get(key) % 4]}" d="M${t.map(i => at[i].map(f).join(' ')).join('L')}Z"/>`; }).join('');
  return save('points', s, s, LAPIS, `<g stroke="${LAPIS}" stroke-width="2.4" stroke-linejoin="round">${tri}</g><g fill="#fff" stroke="${LAPIS}" stroke-width="4">${at.map(([x, y]) => `<circle cx="${f(x)}" cy="${f(y)}" r="12"/>`).join('')}</g>`);
}

// One formula, solved 101 times: as it is, and with two names swapped in 100 ways. A line is as long as the search.
function names(s = 1000) {
  const g = JSON.parse(data('renaming.json')).find(x => x.name === 'bmc-ibm-13'), runs = [[g.original, 1], ...g.runs.map(r => [r[2], 0])].sort((a, b) => a[0] - b[0]), most = runs.at(-1)[0];
  const A = Math.PI * 1.62, r0 = 74, R = 520, n = runs.length;
  const line = ([v, own], i) => { const a = -A / 2 + A * i / (n - 1), r = r0 + (R - r0) * v / most, cx = s * 0.455, cy = s * 0.535; return `<path stroke="${own ? VERMILION : INK}" stroke-width="${own ? 15 : 6.4}" d="M${f(cx + r0 * Math.sin(a))} ${f(cy - r0 * Math.cos(a))}L${f(cx + r * Math.sin(a))} ${f(cy - r * Math.cos(a))}"/>`; };
  return save('names', s, s, ROSE, `<g stroke-linecap="round">${runs.map(line).join('')}</g>`);
}
// Roger Penrose's position. White is far behind and cannot lose.
function chess(cell = 125) {
  const INKY = '#10131f', foot = (x, w) => `<rect x="${x}" y="35.6" width="${w}" height="4.9" rx="1.7"/>`, cut = d => `<path class="c" d="${d}"/>`;
  const shape = {
    p: `<path d="M17.2 36C18.2 30.5 20 27 20.3 21.5H24.7C25 27 26.8 30.5 27.8 36Z"/><rect x="16.8" y="19" width="11.4" height="3" rx="1.5"/><circle cx="22.5" cy="13.6" r="5.3"/>${foot(13.5, 18)}`,
    r: `<path d="M12.6 9.5H17.3V13H20.2V9.5H24.8V13H27.7V9.5H32.4V17.6L28.9 21C28.9 27 29.7 31.5 31 36H14C15.3 31.5 16.1 27 16.1 21L12.6 17.6Z"/>${cut('M16.2 21H28.8')}${foot(11, 23)}`,
    b: `<path d="M22.5 9.3C27.6 13.2 30.3 17.7 30.3 21.7C30.3 24.9 28.5 27.2 26 28.4C26.3 31.2 26.9 33.7 27.9 36H17.1C18.1 33.7 18.7 31.2 19 28.4C16.5 27.2 14.7 24.9 14.7 21.7C14.7 17.7 17.4 13.2 22.5 9.3Z"/><circle cx="22.5" cy="7.4" r="2.2"/>${cut('M25.3 14.3L21.2 21')}${cut('M18.9 28.6H26.1')}${foot(12, 21)}`,
    q: `<path d="M9.3 14.5L15.3 25L16.7 11.2L22.5 22.6L28.3 11.2L29.7 25L35.7 14.5L31.9 29.5C31.3 31.8 30.9 33.9 30.7 36H14.3C14.1 33.9 13.7 31.8 13.1 29.5Z"/><circle cx="9" cy="12.9" r="2.1"/><circle cx="16.5" cy="9.3" r="2.1"/><circle cx="28.5" cy="9.3" r="2.1"/><circle cx="36" cy="12.9" r="2.1"/>${cut('M13.5 30.6H31.5')}${foot(11.5, 22)}`,
    k: `<path d="M22.5 13.7C24.5 13.7 25.8 15 25.7 16.9C30.3 14.3 36.2 16.5 36.2 21.9C36.2 26.2 32.7 28.8 31.3 32C30.8 33.3 30.6 34.6 30.5 36H14.5C14.4 34.6 14.2 33.3 13.7 32C12.3 28.8 8.8 26.2 8.8 21.9C8.8 16.5 14.7 14.3 19.3 16.9C19.2 15 20.5 13.7 22.5 13.7Z"/><path class="x" d="M22.5 13.5V5M18.7 8.4H26.3"/>${cut('M22.5 19.5V31M14 31.6H31')}${foot(11.5, 22)}`,
  };
  const rows = '8/p7/kpP5/qrp1b3/rpP2b2/pP4b1/P3K3/8'.split('/').map(r => [...r].flatMap(x => x > '0' && x < '9' ? Array(+x).fill('') : [x])), k = cell / 45;
  let squares = '', pieces = '';
  rows.forEach((row, y) => row.forEach((p, x) => { if ((x + y) % 2) squares += `M${x * cell} ${y * cell}h${cell}v${cell}h-${cell}z`; if (p) pieces += `<g class="${p < 'a' ? 'w' : 'b'}" transform="translate(${x * cell} ${y * cell}) scale(${+k.toFixed(4)})">${shape[p.toLowerCase()]}</g>`; }));
  const style = `<style>.w{fill:#fff;stroke:${INKY};stroke-width:1.5;stroke-linejoin:round}.b{fill:${INKY};stroke:${INKY};stroke-width:1.5;stroke-linejoin:round}.c{fill:none;stroke-width:1.5;stroke-linecap:round}.b .c{stroke:#d9ece4}.x{fill:none;stroke-width:3;stroke-linecap:round}</style>`;
  return save('chess', 8 * cell, 8 * cell, '#d5ebe1', `${style}<path fill="#5fae99" d="${squares}"/>${pieces}`);
}
// A window of glass that GlassMax coloured. A white dot marks a pane that did not get the colour it wished for.
function glass() {
  const g = JSON.parse(data('glass.json')), paint = [['#ffd35c', '#f8be37', '#ffe7a0', '#f59a2c'], ['#ff6846', '#e2472d', '#ff9a5e', '#f7b0a0'], ['#1f2f96', '#4a5fe0', '#8ea0fb', '#31459f'], ['#0d7565', '#3fb79c', '#7fd8c0', '#0a5347']];
  const area = p => Math.abs(p.reduce((v, [x, y], i) => v + x * p[(i + 1) % p.length][1] - p[(i + 1) % p.length][0] * y, 0)) / 2;
  const by = new Map(), dots = [];
  for (const [r, c, ok, p] of g.panes) {
    const k = paint[r][c]; by.set(k, (by.get(k) ?? '') + `M${p.map(q => q.map(f).join(' ')).join('L')}Z`);
    if (!ok) dots.push([p.reduce((v, q) => v + q[0], 0) / p.length, p.reduce((v, q) => v + q[1], 0) / p.length]);
  }
  return save('glass', g.w, g.h, NIGHT, `<g stroke="${NIGHT}" stroke-width="7" stroke-linejoin="round">${[...by].map(([k, d]) => `<path fill="${k}" d="${d}"/>`).join('')}</g><g fill="#fff" stroke="${NIGHT}" stroke-width="2">${dots.map(([x, y]) => `<circle cx="${f(x)}" cy="${f(y)}" r="6.5"/>`).join('')}</g>`);
}
console.log([glass(), chess(), sorting(), four(), reset(), two(), points(), names()].map(([n, b]) => `${n} ${(b / 1024).toFixed(1)} KB`).join('\n'));
