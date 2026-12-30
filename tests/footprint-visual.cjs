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
    await send('Page.navigate',{url:'http://127.0.0.1:'+port+'/?test=1'});
    let ready=false;
    for(let n=0;n<240;n++){
      try{ready=await evaluate('!!(window.__vaultarisGame && window.__vaultarisGame.getSceneStack().getCurrentScene())');}catch{}
      if(ready)break;
      await sleep(1000);
    }
    if(!ready)throw Error('Game did not start; exceptions '+errors.slice(0,4).join('\n'));
    await evaluate("(()=>{const g=__vaultarisGame;g.getVariables().get('TutorialEnabled').setBoolean(false);g.getVariables().get('SnapEnemyId').setString('enemy_saltfinskipper');g.getVariables().get('EncounterActive').setBoolean(true);g.getVariables().get('BattleBoardCols').setNumber(5);g.getVariables().get('BattleBoardRows').setNumber(5);g.getSceneStack().replace('Battle',true);return true})()");
    let ok=false;for(let i=0;i<120;i++){await sleep(500);try{ok=await evaluate("(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene();return s.getName()==='Battle'&&!!s.__vc&&s.getObjects('EnemyToken').length>0})()");}catch{}if(ok)break;}
    if(!ok)throw Error('Battle unavailable');
    const result=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),v=s.getVariables(),
      h=s.getObjects('HeroToken')[0].getVariables(),f=s.getObjects('EnemyToken')[0].getVariables();
      const shapes=[];
      for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]])
        for(const r of [1,2]){
          const cells=VaultarisForcedCharge.attackCells(s,'skill_sucker_punch',{x:2+dx*r,y:2+dy*r},{x:2,y:2},'Up');
          shapes.push({dx,dy,r,cells});
        }
      h.get('GX').setNumber(1);h.get('GY').setNumber(2);f.get('GX').setNumber(3);f.get('GY').setNumber(2);
      f.get('CombatId').setString('enemy_saltfinskipper');
      v.get('EnemyActionCommitted').setBoolean(false);v.get('WdChargePending').setBoolean(false);
      f.get('AttackCooldown').setNumber(0);
      gdjs.BattleCode.userFunc0x31d02b8(s);
      const tell=v.get('CommittedEnemyAffectedCells').toJSObject(),pending=v.get('WdChargePending').getAsBoolean();
      h.get('GX').setNumber(3);h.get('GY').setNumber(1);v.get('EnemyActionCommitted').setBoolean(false);
      gdjs.BattleCode.userFunc0x31d02b8(s);
      const release=v.get('CommittedEnemyAffectedCells').toJSObject(),action=v.get('EnemyActionType').getAsString();
      v.get('BattleState').setString('RevealIntents');VaultarisFootprintIndicators.update(s);
      return {shapes,tell,pending,release,action,graphics:!!s.__footprintFrames};
    })()`);
    console.log('Flail shapes',result.shapes.length,'Saltfin',JSON.stringify({tell:result.tell,pending:result.pending,release:result.release,action:result.action,graphics:result.graphics}));
    for(const {dx,dy,r,cells} of result.shapes){
      if(cells.length!==3||!cells.some(c=>c.x===2+dx*r&&c.y===2+dy*r))throw Error('Bad flail footprint '+JSON.stringify({dx,dy,r,cells}));
    }
    if(!result.pending||result.action!=='Attack'||JSON.stringify(result.tell)!==JSON.stringify(result.release)||!result.graphics)throw Error('Saltfin footprint mismatch');
    const audit=await evaluate(`(()=>{
      const s=__vaultarisGame.getSceneStack().getCurrentScene(),v=s.getVariables(),
        h=s.getObjects('HeroToken')[0].getVariables(),f=s.getObjects('EnemyToken')[0].getVariables();
      const checked=[],fail=[];
      for(const id of Object.keys(VaultarisWaterKits)){
        f.get('CombatId').setString(id);f.get('GX').setNumber(2);f.get('GY').setNumber(2);
        h.get('GX').setNumber(0);h.get('GY').setNumber(2);
        for(const k of ['EnemyActionCommitted','WdChargePending'])v.get(k).setBoolean(false);
        v.get('WdProps').fromJSObject([]);f.get('AttackCooldown').setNumber(0);
        gdjs.BattleCode.userFunc0x31d02b8(s);
        const tell=v.get('CommittedEnemyAffectedCells').toJSObject();
        if(!v.get('WdChargePending').getAsBoolean())continue;
        h.get('GX').setNumber(2);h.get('GY').setNumber(0);
        v.get('EnemyActionCommitted').setBoolean(false);gdjs.BattleCode.userFunc0x31d02b8(s);
        const release=v.get('CommittedEnemyAffectedCells').toJSObject();
        if(v.get('EnemyActionType').getAsString()==='Attack'&&JSON.stringify(tell)!==JSON.stringify(release))fail.push(id);
        checked.push(id);
      }
      return {checked:checked.length,fail};
    })()`);
    console.log('Water charge audit',audit);
    if(audit.checked<10||audit.fail.length)throw Error('Charge audit failed');
    const skills=await evaluate(`(()=>{
      const s=__vaultarisGame.getSceneStack().getCurrentScene(),vc=s.__vc,
        h=s.getObjects('HeroToken')[0].getVariables(),defs=__vaultarisGame.getVariables().get('SkillDefinitions');
      h.get('GX').setNumber(2);h.get('GY').setNumber(2);
      const counts={Attack:0,Movement:0,Prop:0},fail=[];
      for(let i=0;i<defs.getChildrenCount();i++){
        const d=defs.getChildAt(i);if(!d.hasChild('SkillId'))continue;
        const id=d.getChild('SkillId').getAsString(),plan=vc.startPlan(id);
        for(const aspect of plan.required){
          const c=vc.ctx(),cells=vc.legalCells(id,aspect,c,plan);
          if(!cells.length)continue;
          const p=cells[0];
          if(aspect.tag in counts)counts[aspect.tag]++;
          if(aspect.tag==='Attack'){
            const move=plan.picks.find(q=>q.tag==='Movement'),origin=move||{x:c.hx,y:c.hy};
            const footprint=VaultarisForcedCharge.attackCells(s,aspect.compId||id,p,origin,'Up');
            if(!footprint.length||footprint.some(q=>!Number.isFinite(q.x)||!Number.isFinite(q.y)))fail.push(id);
          }
          if(!vc.onTileClick(p.x,p.y)){fail.push(id+': rejected '+aspect.tag);break;}
        }
      }
      return {counts,fail};
    })()`);
    console.log('Player skill footprint audit',skills);
    if(skills.fail.length||!skills.counts.Attack||!skills.counts.Movement||!skills.counts.Prop)throw Error('Skill audit failed');
    const enemies=await evaluate(`(()=>{
      const s=__vaultarisGame.getSceneStack().getCurrentScene(),v=s.getVariables(),
        h=s.getObjects('HeroToken')[0].getVariables(),f=s.getObjects('EnemyToken')[0].getVariables(),
        defs=__vaultarisGame.getVariables().get('EnemyDefinitions');
      let checked=0;const fail=[];
      for(let i=0;i<defs.getChildrenCount();i++){
        const d=defs.getChildAt(i);if(!d.hasChild('Id'))continue;
        const id=d.getChild('Id').getAsString();if(id.startsWith('boss_'))continue;
        f.get('CombatId').setString(id);f.get('GX').setNumber(2);f.get('GY').setNumber(2);
        h.get('GX').setNumber(1);h.get('GY').setNumber(2);
        for(const k of ['EnemyActionCommitted','WdChargePending','SporeAttacking','SovActive'])v.get(k).setBoolean(false);
        v.get('WdProps').fromJSObject([]);f.get('AttackCooldown').setNumber(0);
        gdjs.BattleCode.userFunc0x31d02b8(s);
        let cells=v.get('CommittedEnemyAffectedCells').toJSObject();
        if(!Array.isArray(cells))cells=[];
        if(!cells.length&&v.get('EnemyActionType').getAsString()==='Attack'&&v.get('EnemyAttackId').getAsString())
          cells=[{X:v.get('EnemyAttackTX').getAsNumber(),Y:v.get('EnemyAttackTY').getAsNumber()}];
        if(!cells.length)continue;
        v.get('BattleState').setString('RevealIntents');VaultarisFootprintIndicators.update(s);
        const g=s.__footprintFrames,rects=[],orig=g.drawRect;
        g.drawRect=function(x,y,w,h){rects.push([x,y,w,h]);return orig.call(this,x,y,w,h);};
        try{VaultarisFootprintIndicators.update(s);}finally{g.drawRect=orig;}
        if(v.get('EnemyActionType').getAsString()==='Attack'||v.get('WdChargePending').getAsBoolean()){
          checked++;
          for(const c of cells){
            const t=s.getObjects('Tile').find(t=>t.getVariables().get('GX').getAsNumber()===c.X&&t.getVariables().get('GY').getAsNumber()===c.Y);
            if(t&&!rects.some(r=>r[0]>=t.getX()&&r[0]+r[2]<=t.getX()+t.getWidth()&&r[1]>=t.getY()&&r[1]+r[3]<=t.getY()+t.getHeight()))fail.push(id+':'+c.X+','+c.Y);
          }
        }
      }
      return {checked,fail};
    })()`);
    console.log('Enemy indicator audit',enemies);
    if(enemies.checked<10||enemies.fail.length)throw Error('Enemy indicator audit failed');
    const bosses=await evaluate(`(()=>{
      const s=__vaultarisGame.getSceneStack().getCurrentScene(),v=s.getVariables(),
        hero=s.getObjects('HeroToken')[0],foe=s.getObjects('EnemyToken')[0],
        h=hero.getVariables(),f=foe.getVariables();
      let checked=0;const fail=[];
      for(const id of Object.keys(VaultarisBosses.kits)){
        f.get('CombatId').setString('boss_'+id);f.get('GX').setNumber(2);f.get('GY').setNumber(2);
        h.get('GX').setNumber(2);h.get('GY').setNumber(3);
        for(const k of ['Boss6Turn','Boss6Stage','Boss6Index'])v.get(k).setNumber(0);
        for(const k of ['Boss6Pending','Boss6Counter','Boss6ForcePower','Boss6ForceVolley'])v.get(k).setBoolean(false);
        v.get('Boss6Locked').fromJSObject([]);v.get('Boss6Sequence').fromJSObject([]);
        v.get('EnemyActionCommitted').setBoolean(false);
        VaultarisBosses.plan(s,foe,hero,'boss_'+id,id);
        let cells=v.get('CommittedEnemyAffectedCells').toJSObject();
        if(v.get('Boss6Pending').getAsBoolean()||v.get('EnemyActionType').getAsString()==='Attack'){
          if(!Array.isArray(cells)||!cells.length){fail.push(id+': empty');continue;}
          v.get('BattleState').setString('RevealIntents');VaultarisFootprintIndicators.update(s);
          const g=s.__footprintFrames,rects=[],orig=g.drawRect;
          g.drawRect=function(x,y,w,h){rects.push([x,y,w,h]);return orig.call(this,x,y,w,h);};
          try{VaultarisFootprintIndicators.update(s);}finally{g.drawRect=orig;}
          for(const c of cells){
            const t=s.getObjects('Tile').find(t=>t.getVariables().get('GX').getAsNumber()===c.X&&t.getVariables().get('GY').getAsNumber()===c.Y);
            if(t&&!rects.some(r=>r[0]>=t.getX()&&r[0]+r[2]<=t.getX()+t.getWidth()&&r[1]>=t.getY()&&r[1]+r[3]<=t.getY()+t.getHeight()))fail.push(id+': '+c.X+','+c.Y);
          }
          checked++;
        }
      }
      return {checked,fail};
    })()`);
    console.log('Boss indicator audit',bosses);
    if(!bosses.checked||bosses.fail.length)throw Error('Boss indicator audit failed');
    if(process.env.VA_CAPTURE){
      await evaluate(`(()=>{const g=__vaultarisGame,s=g.getSceneStack().getCurrentScene(),v=s.getVariables();
        g.pause(true);v.get('BattleState').setString('RevealIntents');
        v.get('CommittedAttackId').setString('skill_sucker_punch');
        v.get('CommittedAffectedCells').fromJSObject([{X:2,Y:1},{X:3,Y:1},{X:1,Y:1}]);
        v.get('EnemyActionType').setString('Attack');
        v.get('CommittedEnemyAffectedCells').fromJSObject([{X:3,Y:2},{X:3,Y:3}]);
        v.get('CommittedAspects').fromJSObject([{Tag:'Prop',X:1,Y:3}]);
        VaultarisFootprintIndicators.update(s);s.render();return true;})()`);
      const shot=await send('Page.captureScreenshot',{format:'png'});
      fs.writeFileSync(process.env.VA_CAPTURE,Buffer.from(shot.data,'base64'));
    }
    if(errors.length)throw Error(errors.join('\n'));
  }catch(e){console.error(e.message);process.exitCode=1;}finally{if(socket)socket.close();browser.kill();server.close();}
})();
