// Writes index.html, work/*.html, 404.html and sitemap.xml from tools/content.mjs.
//   node tools/build.mjs
import fs from 'node:fs';
import * as c from './content.mjs';
import { N, shuffled, weave, path, stacked } from './loom.mjs';

const root = new URL('../', import.meta.url);
const LETTERS = JSON.parse(fs.readFileSync(new URL('./letters.json', import.meta.url), 'utf8'));
const f = v => +v.toFixed(1);
const plain = s => s.replace(/<[^>]+>/g, '');
const attr = s => plain(s).replace(/&(?!\w+;)/g, '&amp;').replace(/"/g, '&quot;');

/* ---- Words with threads woven through them ---- */

function polygons(d) { // an outline as points, close enough for finding where a thread crosses it
  const out = []; let now, p = [0, 0];
  for (const [, op, args] of d.matchAll(/([MLHVQCZ])([^MLHVQCZ]*)/g)) {
    const n = (args.match(/-?[\d.]+/g) ?? []).map(Number);
    if (op === 'M') { p = n; out.push(now = [p]); }
    else if (op === 'L') for (let i = 0; i < n.length; i += 2) now.push(p = [n[i], n[i + 1]]);
    else if (op === 'H') now.push(p = [n[0], p[1]]);
    else if (op === 'V') now.push(p = [p[0], n[0]]);
    else if (op === 'Q') for (let i = 0; i < n.length; i += 4) {
      const [ax, ay, bx, by] = n.slice(i, i + 4), q = p;
      for (let k = 1; k <= 8; k++) { const t = k / 8, u = 1 - t; now.push(p = [u * u * q[0] + 2 * u * t * ax + t * t * bx, u * u * q[1] + 2 * u * t * ay + t * t * by]); }
    }
  }
  return out;
}
const outlines = Object.fromEntries(Object.entries(LETTERS).map(([word, { paths }]) => [word, paths.flatMap(polygons)]));

function ink(word, x) { // the stretches [from, to] in which a vertical line at x runs over a letter
  const hits = [];
  for (const p of outlines[word]) for (let i = 0; i < p.length; i++) {
    const [ax, ay] = p[i], [bx, by] = p[(i + 1) % p.length];
    if ((ax <= x) !== (bx <= x)) hits.push([ay + (by - ay) * (x - ax) / (bx - ax), bx > ax ? 1 : -1]);
  }
  hits.sort((a, b) => a[0] - b[0]);
  const out = []; let depth = 0, from;
  for (const [y, d] of hits) { if (!depth) from = y; depth += d; if (!depth) out.push([from, y]); }
  return out;
}

// Places where a thread goes over a letter. It alternates over and under, and leaves stems, corners and ends alone.
function crossings(word, { x0, base, size }, columns, every = 2) {
  const s = size / 1000, out = [];
  columns.forEach(({ x, cls }, i) => {
    const u = (x - x0) / s, near = [-60, 60].map(side => ink(word, u + side)), far = [-105, 105].map(side => ink(word, u + side));
    let k = i * 7 % every;
    for (const [a, b] of ink(word, u)) {
      const long = b - a, meets = share => ([p, q]) => Math.min(b, q) - Math.max(a, p) > share * long;
      const runsOn = near.every(list => list.some(z => meets(0.55)(z) && z[1] - z[0] < 1.9 * long)) && far.every(list => list.some(meets(0.25)));
      if (long > 260 || !runsOn) continue;
      if (k++ % every === 0) out.push({ x, cls, from: base + a * s, to: base + b * s });
    }
  });
  return out;
}
const letters = (word, { x0, base, size }) => `<g class="l" transform="translate(${f(x0)} ${f(base)}) scale(${+(size / 1000).toFixed(4)})"><path d="${LETTERS[word].paths.join('')}"/></g>`;
const over = (list, pad) => list.map(({ x, cls, from, to }) => `<path class="u" d="M${f(x)} ${f(from - pad * 0.7)}V${f(to + pad * 0.7)}"/><path class="t${cls}" d="M${f(x)} ${f(from - pad)}V${f(to + pad)}"/>${/s[01]/.test(cls) ? `<path class="t deep${cls}" d="M${f(x)} ${f(from)}V${f(to)}"/>` : ''}`).join('');
const lines = (columns, top, bottom) => columns.map(({ x, cls }) => `<path class="t${cls}" d="M${f(x)} ${top}V${f(bottom)}"/>`).join('');

if (c.strands.reduce((v, s) => v + s.threads, 0) !== N) throw Error('the strands need ' + N + ' threads together');
const strandOf = k => { let i = 0; while (k >= c.strands[i].threads) k -= c.strands[i++].threads; return c.strands[i].tone; };
const order = shuffled(19), threads = weave(order);

function heroName() {
  const one = (w, h, rows, cls, every, pad) => {
    const columns = order.map((k, i) => ({ x: (i + 0.5) * w / N, cls: ` s${strandOf(k)}` }));
    return `<svg class="w ${cls}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><g class="down">${lines(columns, 0, h + w / 300)}</g>${rows.map(([word, at]) => letters(word, at)).join('')}<g class="cross">${rows.map(([word, at]) => over(crossings(word, at, columns, every), pad)).join('')}</g></svg>`;
  };
  const W = 1312, whole = 'Syed Faizyab Mujtaba', size = (W + 6) / LETTERS[whole].width * 1000;
  const T = 1000, big = (T + 6) / LETTERS.Mujtaba.width * 1000;
  return one(W, 196, [[whole, { x0: -3, base: 148, size }]], 'wide', 2, 7)
    + one(T, 836, ['Syed', 'Faizyab', 'Mujtaba'].map((word, i) => [word, { x0: word === 'Syed' ? -8 : -16, base: 250 + i * 240, size: big }]), 'tall', 3, 17);
}
function tangle() {
  const x = i => i + 0.5, g = v => +v.toFixed(2);
  return `<svg class="tangle w" viewBox="0 0 34 1000" preserveAspectRatio="none" aria-hidden="true">${stacked(threads).map(t => {
    const d = path(t, x, s => 24 + s * 936, -2, 1000, g);
    return `<g class="s${strandOf(t.k)}"><path class="u" d="${d}"/><path class="t" d="${d}"/></g>`;
  }).join('')}</svg>`;
}
function heading(word, id) { // a section title, with threads that come down from the edge above it
  const w = LETTERS[word].width, h = 1010, base = 760, n = Math.round(w / 330), step = w / n;
  const columns = Array.from({ length: n }, (_, i) => ({ x: (i + 0.5) * step, cls: word === 'About' ? ` s${c.strands[i % 5].tone}` : '' })), at = { x0: 0, base, size: 1000 };
  const ends = columns.map((q, i) => ({ ...q, end: h - 12 - (i * 5 % 3) * 26 }));
  return `<h2 id="${id}" style="--em:${+(w / 1000).toFixed(3)}"><span class="sr">${word}</span><svg class="w rain" viewBox="0 0 ${f(w)} ${h}" aria-hidden="true">${ends.map(q => `<path class="t${q.cls}" d="M${f(q.x)} -2600V${q.end}"/>`).join('')}</svg><svg class="w" viewBox="0 0 ${f(w)} ${h}" aria-hidden="true">${letters(word, at)}</svg><svg class="w cross" viewBox="0 0 ${f(w)} ${h}" aria-hidden="true">${over(crossings(word, at, columns, 2), 52)}</svg></h2>`;
}

/* ---- Parts of a page ---- */

const out = /^https?:/;
const link = ([text, url], cls = '') => `<a${cls ? ` class="${cls}"` : ''} href="${url}">${text}</a>`;
const buttons = list => `<p class="buttons">${list.map((l, i) => link(l, i ? 'button' : 'button first')).join(' ')}</p>`;
const picture = (p, up, { lazy = true, name } = {}) => {
  const src = p.art ?? p.file, dir = src.endsWith('.svg') ? 'art' : 'img';
  return `<img src="${up}${dir}/${src}" width="${p.w}" height="${p.h}" alt="${attr(p.alt)}"${p.small ? ` srcset="${up}${dir}/${src.replace('.', `-${p.small}.`)} ${p.small}w, ${up}${dir}/${src} ${p.w}w" sizes="(max-width: 760px) 92vw, 48vw"` : ''}${lazy ? ' loading="lazy"' : ' fetchpriority="high"'} decoding="async"${name ? ` style="view-transition-name:${name}"` : ''}>`;
};
const page = id => c.work.find(w => w.id === id);
const card = (id, cls = '') => {
  const p = page(id);
  return `<article class="card${cls}">
        <div class="pic">${picture(p.thumb ? { ...p.thumb, alt: p.alt } : p, '', { name: id })}</div>
        <h3><a href="work/${id}.html">${p.title}</a></h3>
        <p>${p.card}</p>
      </article>`;
};
const list = items => `<ul class="list">${items.map(([name, url, text]) => `
      <li><h3><a href="${url}">${name}</a></h3><p>${text}</p></li>`).join('')}
    </ul>`;

function head({ title, description, up, url, image = 'img/card.png', extra = '' }) {
  return `<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<title>${title}</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="${attr(description)}">
<meta name="author" content="${c.person.name}">
<meta name="theme-color" content="#1f2f96">
<link rel="canonical" href="${c.person.site}${url}">
<link rel="icon" href="${up}img/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${up}img/icon-180.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${c.person.name}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${attr(description)}">
<meta property="og:url" content="${c.person.site}${url}">
<meta property="og:image" content="${c.person.site}${image}">
<meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="${up}fonts/commissioner.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${up}css/site.css">${extra}
</head>`;
}
// The ends of the threads, in order at last. They hang over the edge of the last section.
const fringe = () => { const n = 68; return `<svg class="fringe w" viewBox="0 0 ${n} 100" preserveAspectRatio="none" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<path class="t s${strandOf(Math.floor(i * N / n))}" d="M${i + 0.5} 0V${[84, 97, 78, 91, 86, 99, 80][i * 3 % 7]}"/>`).join('')}</svg>`; };
const footer = (up, credits = [c.credits[0].slice(1)]) => `<footer class="contact field" id="contact">
  ${fringe()}
  <div class="wrap">
    <h2>${c.contact.title}</h2>
    <p>${c.contact.text}</p>
    <p class="mail"><a href="mailto:${c.person.email}">${c.person.email}</a></p>
    <ul class="also">${c.person.links.map(([t, u]) => `<li><a rel="me" href="${u}">${t}</a></li>`).join('')}</ul>
    <div class="credits">${credits.map(column => `<div>${column.map(t => `<p>${t.replace(/href="work\//g, `href="${up}work/`)}</p>`).join('')}</div>`).join('')}</div>
  </div>
</footer>`;

/* ---- The home page ---- */

const home = `${head({
  title: c.person.name, description: c.person.description, up: '', url: '',
  extra: `
<link rel="me" href="${c.person.links[0][1]}">
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Person', name: c.person.name, url: c.person.site, email: `mailto:${c.person.email}`, jobTitle: c.person.role, sameAs: c.person.links.map(l => l[1]) })}</script>`,
})}
<body class="home">
<a class="skip" href="#maths">Skip to the work</a>
<header class="hero field" id="top">
  <div class="top wrap"><p>${c.person.role}</p><nav aria-label="Main"><a href="#about">About</a> <a href="#contact">Contact</a></nav></div>
  <div class="cloth wrap">
    <h1><span class="sr">${c.person.name}</span>${heroName()}</h1>
    ${tangle()}
    <nav class="strands" aria-label="Kinds of work" style="--share:${c.strands.map(s => s.threads + 'fr').join(' ')}">${c.strands.map(s => `
      <a class="s${s.tone}" href="#${s.id}"><b>${s.name}</b> <span>${s.hint}</span></a>`).join('')}
    </nav>
  </div>
</header>
<nav class="bar" aria-label="Sections"><div class="wrap"><a class="me" href="#top">${c.person.name}</a>${[...c.strands.map(s => [s.id, s.name]), ['about', 'About'], ['contact', 'Contact']].map(([id, name]) => ` <a class="to-${id}" href="#${id}">${name}</a>`).join('')}</div></nav>

<main>
<div class="lead field">
  <div class="wrap"><p class="say">${c.lead.big}</p><p>${c.lead.small}</p></div>
</div>

<section class="maths" aria-labelledby="maths">
  <div class="wrap">
    <header>${heading('Maths', 'maths')}<p>${c.maths.intro}</p></header>
    <div class="posters large">
      ${card('sorting')}
      ${card('four-colours')}
    </div>
    <div class="posters">
      ${['reset', 'two-colours', 'triangles', 'names'].map(id => card(id)).join('\n      ')}
    </div>
    <div class="papers">
      <h3>Papers</h3>
      <div>
        <ul>${c.maths.papers.map(([t, u, d]) => `
          <li><a href="${u}">${t}</a> <span>${d}</span></li>`).join('')}
        </ul>
        <p>${c.maths.papersNote}</p>
      </div>
    </div>
  </div>
</section>

<section class="software field" aria-labelledby="software">
  <div class="wrap">
    <header>${heading('Software', 'software')}<p>${c.software.intro}</p></header>
    <article class="feature card">
      <div class="pic">${picture(page('arbor'), '', { name: 'arbor' })}</div>
      <div><h3><a href="work/arbor.html">${page('arbor').title}</a></h3><div><p>${page('arbor').card}</p><p class="small">On the board: ${page('arbor').caption.charAt(0).toLowerCase()}${page('arbor').caption.slice(1)}</p></div></div>
    </article>
    <article class="feature flip card">
      <div class="pic">${picture(page('glassmax'), '', { name: 'glassmax' })}</div>
      <div><h3><a href="work/glassmax.html">${page('glassmax').title}</a></h3><div><p>${page('glassmax').card}</p><p class="small">${page('glassmax').caption}</p></div></div>
    </article>
    <div class="shots">
      ${['leanprior', 'basalt'].map(id => card(id)).join('\n      ')}
    </div>
    ${list(c.software.more)}
  </div>
</section>

<section class="teaching field" aria-labelledby="teaching">
  <div class="wrap">
    <header>${heading('Teaching', 'teaching')}<div><p>${c.teaching.text}</p>${buttons(c.teaching.links)}</div></header>
    <h3>${c.teaching.title}</h3>
    <p class="motto">${c.teaching.motto}</p>
    <ol class="steps">${c.teaching.steps.map(t => `<li>${t}</li>`).join('')}</ol>
  </div>
</section>

<section class="manuscripts" aria-labelledby="manuscripts">
  <figure class="painting">
    <img src="img/${c.manuscripts.painting.file}-1400.webp" srcset="img/${c.manuscripts.painting.file}-1400.webp 1400w, img/${c.manuscripts.painting.file}.webp ${c.manuscripts.painting.w}w" sizes="100vw" width="${c.manuscripts.painting.w}" height="${c.manuscripts.painting.h}" alt="${attr(c.manuscripts.painting.alt)}" loading="lazy" decoding="async">
    <figcaption class="field">${c.manuscripts.painting.caption} ${link(c.manuscripts.painting.link)}</figcaption>
  </figure>
  <div class="field">
    <div class="wrap">
      <header>${heading('Manuscripts', 'manuscripts')}<div><p>${c.manuscripts.intro}</p>${buttons([['About the project', 'work/scriptorium.html'], ['Open the archive', 'https://project-scriptorium.netlify.app/']])}</div></header>
      <ul class="shelf">${c.manuscripts.shelf.map(b => `
        <li><a href="${b.url}"><span class="book"><img src="img/book-${b.file}.webp" width="${b.w}" height="${b.h}" style="--size:${b.size}" alt="${attr(b.alt)}" loading="lazy" decoding="async"></span><b>${b.name}</b></a><p>${b.title}</p><p>${b.text}</p><p>${b.where}</p></li>`).join('')}
      </ul>
      <p class="under">${c.manuscripts.shelfNote}</p>
    </div>
  </div>
</section>

<section class="security field" aria-labelledby="security">
  <div class="wrap">
    <header>${heading('Security', 'security')}<div><p>${c.security.text}</p>${buttons([c.security.letter])}</div></header>
    <div class="proof">
      <blockquote><p>“${c.security.quote}”</p><footer>${c.security.by}</footer></blockquote>
      <a href="${c.security.letter[1]}">${picture(c.security.picture, '')}</a>
    </div>
    ${list(c.security.more)}
  </div>
</section>

<section class="about" aria-labelledby="about">
  <div class="wrap">
    <header>${heading('About', 'about')}<div>${c.about.text.map(t => `<p>${t}</p>`).join('')}</div></header>
    <dl>${c.about.facts.map(([k, v]) => `
      <div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}
    </dl>
  </div>
</section>
</main>

${footer('', c.credits)}
</body>
</html>
`;

/* ---- The project pages ---- */

const figure = (p, up) => `<figure>${p.url ? `<a href="${p.url}">${picture(p, up)}</a>` : picture(p, up)}<figcaption>${p.caption}</figcaption></figure>`;
function project(p, i) {
  const strand = c.strands.find(s => s.id === p.kind), next = c.work[(i + 1) % c.work.length], shape = p.w / p.h > 1.3 ? ' landscape' : '';
  return `${head({ title: `${plain(p.title)} | ${c.person.name}`, description: plain(p.lead), up: '../', url: `work/${p.id}.html`, extra: `\n<style>::view-transition-group(${p.id}) { z-index: 1; }</style>` })}
<body class="project ${p.kind}">
<a class="skip" href="#text">Skip to the text</a>
<header class="field opening${shape}">
  <div class="top wrap"><p><a href="../index.html">${c.person.name}</a></p><nav aria-label="Main">${c.strands.map(s => `<a href="../index.html#${s.id}"${s.id === p.kind ? ' aria-current="true"' : ''}>${s.name}</a>`).join(' ')} <a href="../index.html#about">About</a> <a href="#contact">Contact</a></nav></div>
  <div class="wrap">
    <div><h1>${p.title}</h1><p class="say">${p.lead}</p>${buttons(p.links)}</div>
    <figure><div class="pic">${picture(p, '../', { lazy: false, name: p.id })}</div><figcaption>${p.caption}</figcaption></figure>
  </div>
</header>
<main id="text" class="wrap story">
  <dl>${p.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
  <div>
    ${p.verse ? `<blockquote class="verse"><p lang="fa" dir="rtl">${p.verse.fa.map(v => `<span>${v}</span>`).join(' ')}</p><p>${p.verse.en}</p><footer>${p.verse.by}</footer></blockquote>` : ''}
    ${p.story.map(([h, ps]) => `<h2>${h}</h2>${ps.map(t => `<p>${t}</p>`).join('')}`).join('\n    ')}
    ${p.more ? figure(p.more, '../') : ''}
  </div>
  ${p.gallery ? `<div class="gallery">${p.gallery.map(g => figure(g, '../')).join('')}</div>` : ''}
</main>
<nav class="next" aria-label="Next project"><a class="wrap" href="${next.id}.html"><span>Next</span> <b>${next.title}</b></a></nav>
${p.gallery ? footer('../', [c.credits[1], c.credits[0].slice(1)]) : footer('../')}
</body>
</html>
`;
}

const lost = `${head({ title: `Page not found | ${c.person.name}`, description: 'This page does not exist.', up: '/', url: '404.html' })}
<body class="project maths lost">
<header class="field opening">
  <div class="top wrap"><p><a href="/">${c.person.name}</a></p></div>
</header>
<main class="field opening">
  <svg class="w" viewBox="0 0 520 640" aria-hidden="true">${[[40, 250, 0], [88, 190, 1], [136, 310, 2], [472, 220, 0], [424, 280, 2], [376, 170, 1]].map(([x, y, i]) => `<path class="t s${i}" d="M${x} 0V${y}"/>`).join('')}<path class="t s3" d="M256 0V250C256 330 150 330 150 400C150 470 290 470 300 390C310 310 190 300 190 380C190 470 360 500 372 400C382 316 262 330 250 420C238 520 330 560 392 528C430 508 452 540 436 572"/></svg>
  <div class="wrap"><div><h1>This thread leads nowhere</h1><p class="say">The page that you are looking for does not exist, or it has moved.</p>${buttons([['Go to the home page', '/']])}</div></div>
</main>
</body>
</html>
`;

const write = (name, text) => { fs.writeFileSync(new URL(name, root), text.replace(/[ \t]+$/gm, '').replace(/\n{3,}/g, '\n\n')); return `${name} ${(text.length / 1024).toFixed(0)} KB`; };
fs.mkdirSync(new URL('work/', root), { recursive: true });
const done = [write('index.html', home), write('404.html', lost), ...c.work.map((p, i) => write(`work/${p.id}.html`, project(p, i)))];
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['', ...c.work.map(p => `work/${p.id}.html`)].map(u => `<url><loc>${c.person.site}${u}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log(done.join('\n'));
