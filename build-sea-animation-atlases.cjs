// Bake transparent, action-specific eight-frame sea animation strips.
// Requires Chrome. Run with node build-sea-animation-atlases.cjs.
const fs=require('fs'),path=require('path'),os=require('os'),http=require('http'),{spawn}=require('child_process');
const root=__dirname,delay=ms=>new Promise(r=>setTimeout(r,ms));
for(const n of ['vaultaris-sea-arc','vaultaris-sea-creatures','vaultaris-water-kits',
  'vaultaris-sea-boss-rules','vaultaris-bosses'])require('./'+n+'.js');
VaultarisSeaArc.installKits();
const jobs=VaultarisSeaArc.creatures.map(([name],i)=>{
  const r=VaultarisSeaCreatures.rows[i];
  return {id:VaultarisSeaArc.artId(name),power:r[0],a:r[1],b:r[1]+' Reversal',move:name+' Step',special:r[0]+' Response'};
});
for(const [,style] of VaultarisSeaArc.bosses){
  const k=VaultarisBosses.get('boss_sea_'+style);
  jobs.push({id:'sea_'+style,power:k.names[0],a:k.names[1],b:k.names[2],move:k.names[3],special:k.names[4]});
}
const out=path.join(root,'assets','SeaArc','atlases');fs.mkdirSync(out,{recursive:true});
const server=http.createServer((req,res)=>{
  const u=new URL(req.url,'http://localhost').pathname;
  if(u==='/'){res.writeHead(200,{'Content-Type':'text/html'}).end('<!doctype html><title>Atlas builder</title>');return;}
  if(!/^\/assets\/EnemyBehaviorArt\/sea_[a-z0-9]+\.png$/.test(u)){res.writeHead(404).end();return;}
  const p=path.join(root,u);if(!fs.existsSync(p)){res.writeHead(404).end();return;}
  res.writeHead(200,{'Content-Type':'image/png'});fs.createReadStream(p).pipe(res);
});
(async()=>{
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  const port=server.address().port,debug=22000+Math.floor(Math.random()*1000);
  const profile=fs.mkdtempSync(path.join(os.tmpdir(),'va-atlas-'));
  const chrome=spawn(process.env.VA_CHROME||'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    ['--headless=new','--no-sandbox','--disable-gpu','--no-first-run','--remote-debugging-port='+debug,'--user-data-dir='+profile,'about:blank'],
    {windowsHide:true,stdio:'ignore'});
  let ws;
  try{
    let tabs;for(let i=0;i<100&&!tabs;i++){try{tabs=await(await fetch('http://127.0.0.1:'+debug+'/json/list')).json();}catch{await delay(300);}}
    ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);
    await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j;});
    let seq=0;const pending=new Map();
    ws.onmessage=e=>{const m=JSON.parse(e.data),p=pending.get(m.id);if(p){pending.delete(m.id);m.error?p.reject(Error(JSON.stringify(m.error))):p.resolve(m.result);}};
    const send=(method,params={})=>new Promise((resolve,reject)=>{const id=++seq;pending.set(id,{resolve,reject});ws.send(JSON.stringify({id,method,params}));});
    const ev=async expression=>{const r=await send('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value;};
    await send('Page.enable');await send('Page.navigate',{url:'http://127.0.0.1:'+port+'/'});
    for(let i=0;i<50;i++){if(await ev('location.port==='+JSON.stringify(String(port))+' && document.readyState==="complete"'))break;await delay(100);}
    const motion=fs.readFileSync(path.join(root,'vaultaris-sea-motion.js'),'utf8');
    await ev(`window.images={};window.PIXI={Texture:{from:x=>typeof x==='string'?
      {valid:!!images[x],baseTexture:{resource:{source:images[x]}}}:{canvas:x}}};`);
    await ev(motion);
    const manifest={};
    for(const job of jobs){
      const data=await ev(`(async()=>{
        const j=${JSON.stringify(job)},url='assets/EnemyBehaviorArt/'+j.id+'.png';
        const img=new Image();img.src=url;await img.decode();images[url]=img;
        const out=document.createElement('canvas');out.width=out.height=1024;
        const c=out.getContext('2d');c.imageSmoothingEnabled=false;
        const modes=[[0,''],[1,''],[3,j.power],[2,j.power],[2,j.a],[2,j.b],[1,j.move],[2,j.special]];
        for(let row=0;row<modes.length;row++){
          const frames=VaultarisSeaMotion.strip(j.id,modes[row][0],modes[row][1]);
          if(!frames)throw Error('No frames '+j.id);
          frames.forEach((t,i)=>c.drawImage(t.canvas,i*128,row*128));
        }
        VaultarisSeaMotion.clear();delete images[url];
        return out.toDataURL('image/png').split(',')[1];
      })()`);
      const file='assets/SeaArc/atlases/'+job.id+'.png';
      fs.writeFileSync(path.join(root,file),Buffer.from(data,'base64'));
      manifest[job.id]={file,actions:{[job.power]:3,[job.a]:4,[job.b]:5,[job.move]:6,[job.special]:7}};
      process.stdout.write('.');
    }
    fs.writeFileSync(path.join(root,'vaultaris-sea-animation-manifest.js'),
      'globalThis.VaultarisSeaAnimationManifest='+JSON.stringify(manifest)+';\n');
    console.log('\nBaked '+jobs.length+' action atlases.');
  }finally{ws?.close();chrome.kill();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
