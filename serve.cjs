// Local preview for this HTML5 export. Run with Node.js 18 or newer.
const http = require('http');
const fs = require('fs');
const path = require('path');
const root = __dirname;
const types = {
  '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8',
  '.json':'application/json', '.png':'image/png', '.webp':'image/webp',
  '.jpg':'image/jpeg', '.ogg':'audio/ogg', '.mp3':'audio/mpeg',
  '.wav':'audio/wav', '.ttf':'font/ttf', '.woff2':'font/woff2', '.wasm':'application/wasm'
};
http.createServer((req,res) => {
  let name;
  try { name = decodeURIComponent(new URL(req.url,'http://localhost').pathname); }
  catch { res.writeHead(400).end(); return; }
  const file = path.resolve(root, '.' + (name === '/' ? '/index.html' : name));
  if (!file.startsWith(root + path.sep)) { res.writeHead(403).end(); return; }
  fs.stat(file,(err,stat) => {
    if (err || !stat.isFile()) { res.writeHead(404).end(); return; }
    res.writeHead(200, {'Content-Type':types[path.extname(file).toLowerCase()] || 'application/octet-stream'});
    fs.createReadStream(file).pipe(res);
  });
}).listen(Number(process.env.PORT) || 8080, '127.0.0.1', function() {
  console.log('Vaultaris preview at http://127.0.0.1:' + this.address().port);
});
