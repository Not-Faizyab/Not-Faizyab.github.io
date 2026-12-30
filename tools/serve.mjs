// A small static server for looking at the site. usage: node tools/serve.mjs [port]
import http from 'http';
import fs from 'fs';
import path from 'path';
import zlib from 'zlib';
const types = { html: 'text/html; charset=utf-8', css: 'text/css', js: 'text/javascript', json: 'application/json', svg: 'image/svg+xml', txt: 'text/plain; charset=utf-8', woff2: 'font/woff2', png: 'image/png', webp: 'image/webp', xml: 'application/xml' };
const root = path.resolve(import.meta.dirname, '..'), port = +process.argv[2] || 8000;
http.createServer((q, r) => {
  let f = path.join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname));
  if (!f.startsWith(root)) { r.writeHead(403); return r.end(); }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { r.writeHead(404, { 'content-type': types.html }); return fs.createReadStream(path.join(root, '404.html')).on('error', () => r.end('not found')).pipe(r); }
  const type = types[f.split('.').pop()] ?? 'application/octet-stream', small = /text|json|svg|xml/.test(type); // GitHub Pages compresses these too
  r.writeHead(200, { 'content-type': type, 'cache-control': 'no-cache', ...(small && { 'content-encoding': 'gzip' }) });
  if (small) fs.createReadStream(f).pipe(zlib.createGzip()).pipe(r); else fs.createReadStream(f).pipe(r);
}).listen(port, () => console.log('http://localhost:' + port));
