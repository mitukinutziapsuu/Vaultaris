const http = require('http'), fs = require('fs'), path = require('path'), os = require('os');
const {spawn} = require('child_process');
const root = path.resolve(__dirname,'..');
const mime = {'.html':'text/html','.js':'text/javascript','.json':'application/json','.png':'image/png','.ogg':'audio/ogg','.mp3':'audio/mpeg','.ttf':'font/ttf','.webp':'image/webp','.wasm':'application/wasm'};
const server = http.createServer((req,res) => {
  let pathname;
  try { pathname = decodeURIComponent(new URL(req.url,'http://localhost').pathname); } catch { res.writeHead(400).end(); return; }
  const file = path.resolve(root, '.' + (pathname === '/' ? '/index.html' : pathname));
  if (!file.startsWith(root + path.sep)) {res.writeHead(403).end(); return;}
  fs.stat(file,(err,stat) => {
    if (err || !stat.isFile()) {res.writeHead(404).end(); return;}
    res.writeHead(200,{'Content-Type':mime[path.extname(file)] || 'application/octet-stream','Cache-Control':'public,max-age=3600'});
    fs.createReadStream(file).pipe(res);
  });
});
const sleep = ms => new Promise(r=>setTimeout(r,ms));
(async()=>{
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  const port = server.address().port, debug = 19300 + Math.floor(Math.random()*1000);
  const profile = fs.mkdtempSync(path.join(os.tmpdir(),'vaultaris-chrome-'));
  const exe = process.env.VA_CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const sandbox = process.env.VA_CHROME_NO_SANDBOX === '1' ? ['--no-sandbox'] : [];
  const browser = spawn(exe,['--headless=new',...sandbox,'--disable-gpu','--no-first-run','--no-default-browser-check','--enable-unsafe-swiftshader','--use-angle=swiftshader','--remote-debugging-port='+debug,'--user-data-dir='+profile,'about:blank'],{windowsHide:true,stdio:'ignore'});
  let socket;
  try {
    let tabs;
    for(let n=0;n<100;n++){try{tabs=await (await fetch('http://127.0.0.1:'+debug+'/json/list')).json();break;}catch{await sleep(300);}}
    if(!tabs?.length) throw Error('Chrome debugger unavailable');
    socket = new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);
    await new Promise((r,j)=>{socket.onopen=r;socket.onerror=j;});
    let id=0;const pending=new Map(), errors=[];
    socket.onmessage = e=>{
      const m=JSON.parse(e.data);
      if(m.id){const p=pending.get(m.id);if(p){pending.delete(m.id);m.error?p.reject(Error(JSON.stringify(m.error))):p.resolve(m.result);}}
      if(m.method==='Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
    };
    const send=(method,params={})=>new Promise((resolve,reject)=>{let n=++id;pending.set(n,{resolve,reject});socket.send(JSON.stringify({id:n,method,params}));});
    const evaluate=async expression=>{const r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value;};
    await send('Runtime.enable');await send('Page.enable');
    if(process.env.VA_MENU_PORTRAIT) await send('Emulation.setDeviceMetricsOverride',{width:847,height:827,deviceScaleFactor:1,mobile:false});
    await send('Page.navigate',{url:'http://127.0.0.1:'+port+'/?test=1'});
    let ready=false;
    for(let n=0;n<240;n++){
      try{ready=await evaluate('!!(window.__vaultarisGame && window.__vaultarisGame.getSceneStack().getCurrentScene())');}catch{}
      if(ready)break;
      await sleep(1000);
    }
    if(!ready)throw Error('Game did not start; exceptions '+errors.slice(0,4).join('\n'));
    console.log('Initial scene',await evaluate('window.__vaultarisGame.getSceneStack().getCurrentScene().getName()'));
    const go=async name=>{await evaluate("__vaultarisGame.getSceneStack().replace('"+name+"',true);true");for(let i=0;i<90;i++){await sleep(1000);try{if(await evaluate("__vaultarisGame.getSceneStack().getCurrentScene()?.getName()===\x27"+name+"\x27"))break;}catch{}}await sleep(700);};
    const shot=async name=>{if(!process.env.VA_MENU_CAPTURE)return;const p=await send('Page.captureScreenshot',{format:'png'});fs.writeFileSync(path.join(process.env.VA_MENU_CAPTURE,name+'.png'),Buffer.from(p.data,'base64'));};
    await go('CharacterSelect');
    const states=await evaluate(`(async()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),m=__vaultarisGame.getImageManager();
      const names=['Long','Square','Tab'].flatMap(sh=>['Normal','Hover','Pressed','Disabled','Selected'].map(st=>'assets/Buttons_batch2/Button_'+sh+'_'+st+'.png'));
      await Promise.all(names.map(n=>m.loadResource(n)));return names.map(n=>[n,m.getPIXITexture(n).valid && m.getPIXITexture(n)!==m.getInvalidPIXITexture()]);})()`);
    if(states.length!==15||states.some(x=>!x[1]))throw Error('Invalid button state '+JSON.stringify(states));
    await shot('vaultaris-characters');
    await go('SkillManager');
    await shot('vaultaris-skills');
    await shot('skill-upward-preview');
    const click=async (x,y)=>{const p=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),p=s.getLayer('UI').convertInverseCoords(${x},${y}),b=document.querySelector('canvas').getBoundingClientRect();return {x:b.left+p[0]*b.width/__vaultarisGame.getGameResolutionWidth(),y:b.top+p[1]*b.height/__vaultarisGame.getGameResolutionHeight()};})()`);
      await send('Input.dispatchMouseEvent',{type:'mouseMoved',...p});await send('Input.dispatchMouseEvent',{type:'mousePressed',button:'left',clickCount:1,...p});await sleep(220);if(global.debugClick)console.log('press',await evaluate("__vaultarisGame.getSceneStack().getCurrentScene().__sm"));await send('Input.dispatchMouseEvent',{type:'mouseReleased',button:'left',clickCount:1,...p});await sleep(400);};
    async function dragSkill(a,b,shotName) {
  const point=async (x,y)=>evaluate('(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),p=s.getLayer("UI").convertInverseCoords('+x+','+y+'),r=document.querySelector("canvas").getBoundingClientRect();return {x:r.left+p[0]*r.width/__vaultarisGame.getGameResolutionWidth(),y:r.top+p[1]*r.height/__vaultarisGame.getGameResolutionHeight()};})()');
  const p=await point(...a), q=await point(...b);
  await send('Input.dispatchMouseEvent',{type:'mouseMoved',...p});
  await send('Input.dispatchMouseEvent',{type:'mousePressed',button:'left',clickCount:1,...p});
  for(let i=1;i<=8;i++){await send('Input.dispatchMouseEvent',{type:'mouseMoved',button:'left',buttons:1,x:p.x+(q.x-p.x)*i/8,y:p.y+(q.y-p.y)*i/8});await sleep(60);}
  if(shotName) await shot(shotName);
  await send('Input.dispatchMouseEvent',{type:'mouseReleased',button:'left',clickCount:1,...q});await sleep(350);
}
    const bounds=await evaluate(`(()=>{const u=__vaultarisGame.getSceneStack().getCurrentScene().getLayer('UI');return {w:u.getCameraWidth(),h:u.getCameraHeight(),l:u.getCameraX()-u.getCameraWidth()/2,t:u.getCameraY()-u.getCameraHeight()/2};})()`);
    const M=Math.max(12,Math.floor((bounds.w-Math.min(bounds.w,1800))/2));
    const hdr=bounds.h<800?48:56;
    const clickTarget=async target=>{
      const p=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),
        o=[...s.getObjects('long_button'),...s.getObjects('short_button')].find(o=>!o.isHidden()&&o.getVariables().get('Target').getAsString()===${JSON.stringify(target)});
        return o && [o.getX()+o.getWidth()/2,o.getY()+o.getHeight()/2];})()`);
      if(!p) throw Error('Missing visible target '+target);
      await click(...p);
    };
    const move=async (x,y)=>{
      const p=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),p=s.getLayer('UI').convertInverseCoords(${x},${y}),b=document.querySelector('canvas').getBoundingClientRect();return {x:b.left+p[0]*b.width/__vaultarisGame.getGameResolutionWidth(),y:b.top+p[1]*b.height/__vaultarisGame.getGameResolutionHeight()};})()`);
      await send('Input.dispatchMouseEvent',{type:'mouseMoved',...p});await sleep(350);
    };

    await go('LevelsList');
    const navClick=async i=>{const p=await evaluate(`(()=>{const b=__vaultarisGame.getSceneStack().getCurrentScene().__levelNav.buttons[${i}].button;return [b.getX()+b.getWidth()/2,b.getY()+b.getHeight()/2];})()`);await click(...p);};
    await shot('levels-page-one');
    await navClick(12);
    if(await evaluate("__vaultarisGame.getSceneStack().getCurrentScene().__levelNav.page")!==2)throw Error('Next page failed');
    await shot('levels-page-two');
    await navClick(12);
    if(await evaluate("__vaultarisGame.getSceneStack().getCurrentScene().__levelNav.page")!==3)throw Error('Third page failed');
    await navClick(11); await navClick(11);
    if(await evaluate("__vaultarisGame.getSceneStack().getCurrentScene().__levelNav.page")!==1)throw Error('Previous page failed');
    await navClick(10);
    await sleep(800);
    if(await evaluate("__vaultarisGame.getSceneStack().getCurrentScene().getName()")!=='CharacterMenu')throw Error('Levels Back failed');
    await evaluate(`(()=>{const g=__vaultarisGame.getVariables();window.__oldAlm=['AlmanacUnlocked','DiscoveredBehaviors'].map(k=>g.get(k).toJSObject());
      g.get('AlmanacUnlocked').fromJSObject(['enemy_saltfinskipper']);g.get('DiscoveredBehaviors').fromJSObject(['wd4|enemy_saltfinskipper|spot','wd4|enemy_saltfinskipper|routine']);return true;})()`);
    await go('Almanac');
    for(let i=0;i<30;i++){if(await evaluate("!!__vaultarisGame.getSceneStack().getCurrentScene().__vaAlmanacPortrait?.visible"))break;await sleep(500);}
    const almanac=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene();return [s.__vaAlmanacPortrait?.visible && VaultarisAlmanacArt.framesById.enemy_saltfinskipper.length,s.getObjects('DetailText')[0]?.getBehavior('Text').getText(),s.getObjects('MechanicsText')[0]?.getBehavior('Text').getText()];})()`);
    if(almanac[0]!==12||!almanac[1]?.includes('Lane Watch')||!almanac[2]?.includes('Wilds:'))throw Error('Almanac failed '+JSON.stringify(almanac));
    console.log('Portrait diagnostic',await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),p=s.__vaAlmanacPortrait,b=p?.getBounds(),u=s.getLayer('UI').getRendererObject(),o=s.getObjects('ImgGoblin')[0],r=o?.getRendererObject()?.getBounds();return {b:b&&[b.x,b.y,b.width,b.height],pos:p&&[p.x,p.y,p.visible,p.renderable,p.texture.width,p.texture.height],parent:p?.parent===u,children:u.children.length,gob:o?.isHidden(),r:r&&[r.x,r.y,r.width,r.height]};})()`));
    await shot('almanac-saltfin-idle');
    await evaluate(`(()=>{const g=__vaultarisGame.getVariables();['AlmanacUnlocked','DiscoveredBehaviors'].forEach((k,i)=>g.get(k).fromJSObject(window.__oldAlm[i]));return true;})()`);
    await go('LevelsPage2');
    const pageState=()=>evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),b=s.__levelNav.buttons[13];return [s.__levelNav.page,b.label.getBehavior('Text').getText(),b.button.getOpacity()];})()`);
    let cs=await pageState();
    if(cs[0]!==2||cs[1]!=='Continue Adventure'||cs[2]!==51)throw Error('Continue initial state '+JSON.stringify(cs));
    await navClick(13);
    if(await evaluate(`__vaultarisGame.getSceneStack().getCurrentScene()?.getName()`)!=='LevelsPage2')throw Error('Disabled Continue was clickable');
    await evaluate(`(()=>{const p=__vaultarisGame.getVariables().get('LevelProgression');p.getChildAt(10).getChild('IsUnlocked').setBoolean(true);return true;})()`);
    await navClick(0); cs=await pageState();
    if(cs[2]!==255)throw Error('Continue not enabled after selecting level 11');
    await shot('levels-eleven-continue');
    await navClick(13);await sleep(1000);
    let entered;for(let i=0;i<90;i++){entered=await evaluate(`[__vaultarisGame.getSceneStack().getCurrentScene()?.getName()||'',__vaultarisGame.getVariables().get('CurrentLevelId').getAsString()]`);if(entered[0]==='Adventure')break;await sleep(1000);}
    if(entered[0]!=='Adventure'||entered[1]!=='level_11')throw Error('Continue failed '+JSON.stringify(entered));
    console.log('Navigation, Continue Adventure and Almanac visual checks passed',errors);
  } finally {socket?.close();browser.kill();server.close();}
})();
