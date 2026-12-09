// Servidor local de ALALAY (sin instalar nada extra). Sirve esta carpeta en http://localhost:5500
const http = require('http'), fs = require('fs'), path = require('path');
const PORT = process.env.PORT || 5500, ROOT = __dirname;
const T = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.svg': 'image/svg+xml', '.ico': 'image/x-icon' };
http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]);
  if (p.endsWith('/')) p += 'index.html';
  const f = path.normalize(path.join(ROOT, p));
  if (!f.startsWith(ROOT)) { r.writeHead(403); return r.end(); }
  fs.readFile(f, (e, d) => {
    if (e) { r.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); return r.end('No encontrado'); }
    r.writeHead(200, { 'Content-Type': T[path.extname(f).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
    r.end(d);
  });
}).listen(PORT, '127.0.0.1', () => {
  console.log('\n  ALALAY local listo:');
  console.log('  Panel:    http://localhost:' + PORT + '/admin.html');
  console.log('  Sitio:    http://localhost:' + PORT + '/index.html');
  console.log('  Catalogo: http://localhost:' + PORT + '/catalogo.html');
  console.log('\n  Deja esta ventana abierta mientras trabajas. Cierra para detener.\n');
});
