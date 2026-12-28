// Local preview for the HTML5 export. Requires Node.js 18 or newer.
const http = require('http'), fs = require('fs'), path = require('path');
const {gzip} = require('zlib'), {promisify} = require('util');
const compress = promisify(gzip), root = __dirname, zipped = new Map();
const types = {
  '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8',
  '.json':'application/json', '.png':'image/png', '.webp':'image/webp',
  '.jpg':'image/jpeg', '.ogg':'audio/ogg', '.mp3':'audio/mpeg',
  '.wav':'audio/wav', '.ttf':'font/ttf', '.woff2':'font/woff2', '.wasm':'application/wasm'
};
http.createServer(async (req,res) => {
  try {
    if (!['GET','HEAD'].includes(req.method)) { res.writeHead(405).end(); return; }
    const name = decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    const file = path.resolve(root, '.' + (name === '/' ? '/index.html' : name));
    const relative = path.relative(root,file);
    if (!relative || relative.startsWith('..') || path.isAbsolute(relative) ||
        relative.split(path.sep).some(p=>p.startsWith('.'))) { res.writeHead(403).end(); return; }
    const stat = await fs.promises.stat(file);
    if (!stat.isFile()) { res.writeHead(404).end(); return; }
    const type = types[path.extname(file).toLowerCase()] || 'application/octet-stream';
    const etag = '"' + stat.size.toString(16) + '-' + Math.round(stat.mtimeMs).toString(16) + '"';
    const hashed = /^[a-f\d]{64}-/i.test(path.basename(file));
    const headers = {'Content-Type':type, ETag:etag,
      'Cache-Control':hashed ? 'public, max-age=31536000, immutable' : 'no-cache',
      'Accept-Ranges':'bytes'};
    if (req.headers['if-none-match'] === etag) { res.writeHead(304,headers).end(); return; }
    if (!req.headers.range && /^(text\/|application\/json)/.test(type) &&
        /\bgzip\b/.test(req.headers['accept-encoding'] || '')) {
      const key = file + etag;
      if (!zipped.has(key)) zipped.set(key,fs.promises.readFile(file).then(compress));
      const body = await zipped.get(key);
      res.writeHead(200,{...headers,'Content-Encoding':'gzip',Vary:'Accept-Encoding','Content-Length':body.length});
      res.end(req.method === 'HEAD' ? undefined : body); return;
    }
    let start=0, end=stat.size-1, status=200;
    if (req.headers.range) {
      const m = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range);
      if (!m || +m[1]>=stat.size || (m[2] && +m[2]<+m[1])) {
        res.writeHead(416,{'Content-Range':'bytes */'+stat.size}).end(); return;
      }
      start=+m[1]; if (m[2]) end=Math.min(+m[2],end);
      status=206; headers['Content-Range']='bytes '+start+'-'+end+'/'+stat.size;
    }
    headers['Content-Length']=Math.max(0,end-start+1);
    res.writeHead(status,headers);
    if (req.method === 'HEAD' || !stat.size) { res.end(); return; }
    const stream=fs.createReadStream(file,{start,end});
    stream.on('error',()=>res.destroy()); res.on('close',()=>stream.destroy()); stream.pipe(res);
  } catch (err) {
    if (!res.headersSent) res.writeHead(err.code==='ENOENT' ? 404 : 400).end();
    else res.destroy();
  }
}).listen(Number(process.env.PORT) || 8080, '127.0.0.1', function() {
  console.log('Vaultaris preview at http://127.0.0.1:' + this.address().port);
});
