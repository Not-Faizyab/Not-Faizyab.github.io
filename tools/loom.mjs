// The threads: 34 of them go through the sorting network and come out in order. Only geometry, no drawing.
import fs from 'node:fs';
const here = new URL('./data/', import.meta.url);
export const N = 34;
export const layers = fs.readFileSync(new URL('network.txt', here), 'utf8').trim().split('\n').map(l => [...l.matchAll(/\((\d+),(\d+)\)/g)].map(m => [+m[1], +m[2]]));

// Always the same numbers for the same seed.
export const seeded = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export function shuffled(seed, n = N) {
  const next = seeded(seed), p = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(next() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; }
  return p;
}

// `order[i]` is the thread that starts on wire i. A swap takes longer the further it reaches, and a wire does one
// thing at a time. Each swap then sits between the earliest and the latest moment at which it could happen.
export function weave(order, { reach = d => 6 + 20 * d ** 0.5, rest = 5, mix = 0.35 } = {}) {
  const wire = [...order], free = Array(N).fill(0), swaps = [];
  for (const layer of layers) for (const [a, b] of layer) if (wire[a] > wire[b]) {
    const early = Math.max(free[a], free[b]), h = reach(b - a);
    swaps.push({ a, b, early, h });
    free[a] = free[b] = early + h + rest;
    [wire[a], wire[b]] = [wire[b], wire[a]];
  }
  if (wire.some((k, i) => k !== i)) throw Error('the network did not sort');
  const total = Math.max(...free), last = Array(N).fill(total);
  for (const s of swaps.toReversed()) { s.late = Math.min(last[s.a], last[s.b]) - s.h; last[s.a] = last[s.b] = s.late - rest; }
  const now = Array(N).fill(0), threads = order.map((k, i) => ({ k, from: i, moves: [] })), on = [...threads];
  for (const { a, b, early, late, h } of swaps) {
    const y = Math.max(now[a], now[b], early + (late - early) * mix);
    now[a] = now[b] = y + h;
    on[a].moves.push([a, b, y, h]), on[b].moves.push([b, a, y, h]);
    [on[a], on[b]] = [on[b], on[a]];
  }
  const end = Math.max(...now);
  for (const t of threads) t.moves = t.moves.map(([a, b, y, h]) => [a, b, y / end, h / end]);
  return threads;
}
// A thread as an SVG path. `x` places a wire, `y` places a moment between 0 and 1.
export function path(t, x, y, top, bottom, f = v => +v.toFixed(1)) {
  let d = `M${f(x(t.from))} ${f(top)}`;
  for (const [a, b, s, h] of t.moves) {
    const y0 = y(s), y1 = y(s + h), m = (y0 + y1) / 2;
    d += `V${f(y0)}C${f(x(a))} ${f(m)} ${f(x(b))} ${f(m)} ${f(x(b))} ${f(y1)}`;
  }
  return d + `V${f(bottom)}`;
}
// Which thread lies over which: well mixed, always the same.
export const stacked = threads => threads.toSorted((p, q) => p.k * 13 % N - q.k * 13 % N);
