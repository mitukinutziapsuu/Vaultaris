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
    for(let n=0;n<60&&!await evaluate("!!document.querySelector('#va-player-name')");n++)await sleep(500);
    const progressed=process.env.VA_OPENING_EXISTING==='1';
    const slotTest=process.env.VA_OPENING_SLOT==='1';
    if(slotTest)await evaluate(`(()=>{
      const s=__vaultarisGame.getSceneStack().getCurrentScene(),st=gdjs.evtTools.storage;
      s.getVariables().get('SelectedLevelId').setString('level_1');
      gdjs.LevelsListCode.userFunc0x328e308(s);
      st.loadJSONFileFromStorage('DarkTacticalSave');const h=new gdjs.Variable();
      st.readStringFromJSONFile('DarkTacticalSave','dark_tactical_save_1',s,h);
      const data=JSON.parse(h.getAsString());Object.assign(data,{PlayerName:'Earlier Player',OpeningStorySeen:true,CharacterSlotId:'earlier-slot'});
      st.writeStringInJSONFile('DarkTacticalSave','dark_tactical_save_1',JSON.stringify(data));
      st.unloadJSONFile('DarkTacticalSave');return true;
    })()`);
    if(progressed)await evaluate(`(()=>{const a=__vaultarisGame.getVariables().get('LevelProgression');
      for(let i=0;i<a.getChildrenCount();i++){const r=a.getChildAt(i);
        if(r.getChild('LevelId').getAsString()==='level_2')r.getChild('IsUnlocked').setBoolean(true);}
      const s=__vaultarisGame.getSceneStack().getCurrentScene();
      s.getVariables().get('SelectedLevelId').setString('level_1');
      gdjs.LevelsListCode.userFunc0x328e308(s);
      return true;})()`);
    if(process.env.VA_OPENING_VISUAL==='1'&&!progressed){
      await evaluate(`(()=>{const input=document.querySelector('#va-player-name');input.value='Test Wanderer';
        document.querySelector('#va-opening button').click();
        for(let i=0;i<5;i++)document.querySelector('#va-opening button').click();
        document.querySelectorAll('#va-opening .va-hero')[1].click();return true;})()`);
      await evaluate("Promise.all([...document.querySelectorAll('#va-opening .va-hero img')].map(i=>i.decode())).then(()=>true)");
      await sleep(350);
      const shot=await send('Page.captureScreenshot',{format:'png'});
      fs.writeFileSync(path.join(root,'..','character-select-check.png'),Buffer.from(shot.data,'base64'));
    }
    const opening=await evaluate(`(()=>{
      const input=document.querySelector('#va-player-name');
      if(!input&&!document.querySelector('#va-opening .va-hero'))return false;
      if(input){input.value='Test Wanderer';document.querySelector('#va-opening button').click();}
      const art=document.querySelector('#va-opening img');
      const ok=!!art&&__vaultarisGame.getVariables().get('PlayerName').getAsString()==='Test Wanderer'&&
        (!input||document.querySelector('#va-opening p')?.textContent.startsWith('Test Wanderer has'));
      const click=label=>[...document.querySelectorAll('#va-opening button')].find(b=>b.textContent===label)?.click();
      if(input){click('Next >');click('Back');
        for(let i=0;i<4;i++)click('Next >');
        click('Next >');}
      if(!${progressed}){
        const panels=[...document.querySelectorAll('#va-opening .va-hero')];
        if(panels.length!==3)return false;
        const traits=['Good at parrying and deflecting attacks.','Has good eye and precision.','Insightful.'];
        for(let i=0;i<3;i++){panels[i].click();
          if(!document.querySelector('#va-opening .va-description').textContent.includes(traits[i]))return false;}
        panels[1].click();
        click('Confirm. Warning: This takes a character slot. Choose wisely');
      }
      const st=gdjs.evtTools.storage,h=new gdjs.Variable(),s=__vaultarisGame.getSceneStack().getCurrentScene();
      st.loadJSONFileFromStorage('DarkTacticalSave');
      st.readStringFromJSONFile('DarkTacticalSave','dark_tactical_save_1',s,h);
      const saved=JSON.parse(h.getAsString());st.unloadJSONFile('DarkTacticalSave');
      return ok&&!document.querySelector('#va-opening')&&saved.OpeningStorySeen&&saved.PlayerName==='Test Wanderer';
    })()`);
    if(!opening)throw Error('Opening name or story flow failed');
    const expected=progressed?'MainMenu':'Adventure';
    let destination='';
    for(let n=0;n<120;n++){
      destination=await evaluate("__vaultarisGame.getSceneStack().getCurrentScene()?.getName()||''");
      if(destination===expected)break;
      await sleep(500);
    }
    if(destination!==expected)throw Error('Opening went to '+destination+' instead of '+expected);
    if(!progressed){
      const entry=await evaluate(`(()=>{const g=__vaultarisGame.getVariables(),s=__vaultarisGame.getSceneStack().getCurrentScene();
        return {level:g.get('CurrentLevelId').getAsString(),map:g.get('AdvMapId').getAsString(),
          tutorials:g.get('TutorialEnabled').getAsBoolean(),scene:s.getName()};})()`);
      if(entry.level!=='level_1'||!entry.map||!entry.tutorials)throw Error('Level 1 initialization failed '+JSON.stringify(entry));
      let tutorial=false;
      for(let n=0;n<40&&!tutorial;n++){
        tutorial=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene();
          return s?.getName()==='Adventure'&&s.getVariables().get('TutModalOpen').getAsBoolean();})()`);
        if(!tutorial)await sleep(500);
      }
      if(!tutorial)throw Error('Normal Adventure tutorial did not open');
    }
    if(process.env.VA_OPENING_ONLY==='1'){
      if(!slotTest)await send('Page.reload');
      let resumed=slotTest;
      for(let n=0;n<120&&!resumed;n++){
        await sleep(500);
        try{resumed=await evaluate(`(()=>{const s=window.__vaultarisGame?.getSceneStack().getCurrentScene();
          return s?.getName()==='MainMenu'&&window.VaultarisOpening?.name()==='Test Wanderer'&&!document.querySelector('#va-opening');})()`);}catch{}
      }
      if(!resumed)throw Error('Opening repeated or player name was not restored after reload');
      if(slotTest){
        await evaluate("__vaultarisGame.getSceneStack().replace('CharacterSelect',true);true");
        let selector=false;
        for(let n=0;n<60&&!selector;n++){
          await sleep(500);selector=await evaluate("!!document.querySelector('#va-opening button')");
        }
        if(!selector)throw Error('Saved character slots were not shown');
        await evaluate(`[...document.querySelectorAll('#va-opening button')].find(b=>b.textContent.startsWith('Earlier Player')).click();true`);
        let restored=false;
        for(let n=0;n<30&&!restored;n++){
          await sleep(500);
          restored=await evaluate("VaultarisOpening.name()==='Earlier Player'&&__vaultarisGame.getSceneStack().getCurrentScene()?.getName()==='CharacterMenu'");
        }
        if(!restored)throw Error('Earlier character slot did not restore '+JSON.stringify({
          state:await evaluate("({name:VaultarisOpening.name(),scene:__vaultarisGame.getSceneStack().getCurrentScene()?.getName(),overlay:document.querySelector('#va-opening')?.textContent,error:window.__vaSlotError})"),
          errors:errors.slice(0,6)
        }));
      }
      console.log('Opening flow and saved-player reload passed',expected);return;
    }
    if(process.env.VA_AFK_TEST==='1'){
      await evaluate(`(()=>{const g=__vaultarisGame;g.getVariables().get('TutorialEnabled').setBoolean(false);
        g.getSceneStack().replace('CharacterMenu',true);return true;})()`);
      for(let n=0;n<60&&!await evaluate("!!document.querySelector('.va-ach-launch')");n++)await sleep(500);
      const locked=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),v=__vaultarisGame.getVariables();
        return {scene:s.getName(),enabled:VaultarisAfk.unlocked(v),opacity:s.getObjects('BtnAFK')[0]?.getOpacity()};})()`);
      if(locked.scene!=='CharacterMenu'||locked.enabled||locked.opacity!==51)throw Error('AFK lock '+JSON.stringify(locked));
      await evaluate("document.querySelector('.va-ach-launch').click();true");
      const cards=await evaluate("({cards:document.querySelectorAll('.va-ach-card').length,hard:document.querySelectorAll('.va-ach-card.hard').length})");
      if(cards.cards!==30||cards.hard!==10)throw Error('Achievements '+JSON.stringify(cards));
      if(process.env.VA_AFK_SCREENSHOT==='1'){
        const shot=await send('Page.captureScreenshot',{format:'png'});
        fs.writeFileSync(path.join(root,'..','achievements-check.png'),Buffer.from(shot.data,'base64'));
      }
      await evaluate("document.querySelector('.va-ach-modal [data-close]').click();true");
      await evaluate(`(()=>{const v=__vaultarisGame.getVariables(),p=v.get('LevelProgression');
        for(let i=0;i<p.getChildrenCount();i++){const r=p.getChildAt(i);
          if(['level_10','level_20'].includes(r.getChild('LevelId').getAsString()))r.getChild('BossDefeated').setBoolean(true);}
        return true;})()`);
      await sleep(500);
      const unlocked=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene();
        return {enabled:VaultarisAfk.unlocked(__vaultarisGame.getVariables()),opacity:s.getObjects('BtnAFK')[0]?.getOpacity()};})()`);
      if(!unlocked.enabled||unlocked.opacity!==255)throw Error('AFK unlock '+JSON.stringify(unlocked));
      await evaluate("__vaultarisGame.getSceneStack().replace('AFKFarming',true);true");
      for(let n=0;n<60&&!await evaluate("!!document.querySelector('.va-afk')");n++)await sleep(500);
      await evaluate("document.querySelector('.va-afk [data-start]').click();true");
      await sleep(3000);
      const active=await evaluate(`(()=>{const v=__vaultarisGame.getVariables();
        const s=__vaultarisGame.getSceneStack().getCurrentScene();
        return {active:v.get('AfkActive').getAsBoolean(),floor:v.get('AfkFloor').getAsNumber(),
          enemies:s.__afkArena?.enemies.length,disabled:document.querySelector('.va-afk [data-start]').disabled};})()`);
      if(!active.active||active.floor!==20||!active.disabled)throw Error('AFK start '+JSON.stringify(active));
      if(process.env.VA_AFK_SCREENSHOT==='1'){
        const shot=await send('Page.captureScreenshot',{format:'png'});
        fs.writeFileSync(path.join(root,'..','afk-check.png'),Buffer.from(shot.data,'base64'));
      }
      const result=await evaluate(`(()=>{const v=__vaultarisGame.getVariables(),before=v.get('StatusXP').getAsNumber();
        v.get('AfkStartTime').setNumber(Date.now()-60000);
        VaultarisAfk.settle(v);
        document.querySelector('.va-afk [data-stop]').click();
        const st=gdjs.evtTools.storage,h=new gdjs.Variable();st.loadJSONFileFromStorage('DarkTacticalSave');
        st.readStringFromJSONFile('DarkTacticalSave','dark_tactical_save_1',null,h);
        const saved=JSON.parse(h.getAsString());st.unloadJSONFile('DarkTacticalSave');
        return {gain:v.get('StatusXP').getAsNumber()-before,active:v.get('AfkActive').getAsBoolean(),
          savedActive:saved.AfkActive,savedXP:saved.StatusXP,carry:saved.AfkCarry};})()`);
      if(result.gain!==3||result.active||result.savedActive||typeof result.carry!=='number')
        throw Error('AFK reward/save '+JSON.stringify(result));
      await evaluate("document.querySelector('.va-afk [data-back]').click();true");
      await sleep(500);
      if(await evaluate("!!document.querySelector('.va-afk')"))throw Error('AFK overlay did not close');
      if(errors.length)throw Error('Runtime exceptions '+errors.slice(0,5).join(' | '));
      console.log('AFK browser checks passed', {locked,unlocked,active,result,cards});return;
    }
    console.log('Initial scene',await evaluate('window.__vaultarisGame.getSceneStack().getCurrentScene().getName()'));
    await evaluate("window.__vaultarisGame.getSceneStack().replace('Battle', true); true");
    let battle;
    for(let n=0;n<120;n++){
      await sleep(1000);
      battle=await evaluate("(()=>{let s=__vaultarisGame.getSceneStack().getCurrentScene();return s ? {name:s.getName(),panels:s.getObjects('VAActionPanel').length,ui:s.getLayer('UI').getCameraWidth(),buttons:s.getObjects('BtnMeleeBg').map(o=>[o.getX(),o.getY()])} : {name:'loading',panels:0}})()");
      if(battle.name==='Battle' && battle.panels>=6)break;
      if(errors.length)break;
    }
    console.log('Battle',battle);
    if(battle?.name!=='Battle' || battle.panels<6)process.exitCode=1;
    // Exercise the real browser pointer path, including the board/UI boundary.
    // The legacy generated hitboxes do not match the resized visual panels.
    await evaluate(`(()=>{const v=__vaultarisGame.getSceneStack().getCurrentScene().getVariables();
      v.get('BattleState').setString('PlayerPlanning'); v.get('AttackSelected').setString('');
      for(const k of ['ActionCommitted','CombatSettingsOpen','BossPopOpen','TutModalOpen','BasicCooldown'])
        v.get(k).setBoolean(false); return true;})()`);
    const clickAction = async index => {
      const pt=await evaluate(`(()=>{
        const s=__vaultarisGame.getSceneStack().getCurrentScene(), r=s.__vaActionRects[${index}];
        const p=s.getLayer('UI').convertInverseCoords(r.x+r.w/2,r.y+r.h/2);
        const b=document.querySelector('canvas').getBoundingClientRect();
        return {x:b.left+p[0]*b.width/__vaultarisGame.getGameResolutionWidth(),
          y:b.top+p[1]*b.height/__vaultarisGame.getGameResolutionHeight()};
      })()`);
      await send('Input.dispatchMouseEvent',{type:'mouseMoved',...pt});
      await send('Input.dispatchMouseEvent',{type:'mousePressed',button:'left',clickCount:1,...pt});
      await sleep(100);
      await send('Input.dispatchMouseEvent',{type:'mouseReleased',button:'left',clickCount:1,...pt});
      await sleep(200);
      return evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene();return {
        selected:s.getVariables().get('AttackSelected').getAsString(),
        action:s.__vaLastAction?.name, feedback:s.__vaFeedback?.message || '',
        over:VaultarisExportUi.overAction(s,['BtnMeleeBg','BtnRangedBg','BtnSkillBg','BtnBuffBg'][${index}],
          __vaultarisGame.getInputManager().getMouseX(),__vaultarisGame.getInputManager().getMouseY())};})()`);
    };
    const jabPointer=await clickAction(0);
    if(jabPointer.selected!=='weapon' || jabPointer.action!=='BtnMeleeBg' || !jabPointer.over ||
      jabPointer.feedback.includes('Out Of Bounds')) throw Error('Jab pointer failed '+JSON.stringify(jabPointer));
    for(const i of [1,2,3]) {
      const result=await clickAction(i);
      if(!result.over || result.feedback.includes('Out Of Bounds')) throw Error('Action pointer failed '+JSON.stringify(result));
    }
    await clickAction(0);
    console.log('Real action-button pointer checks passed');
    if(process.env.VA_CAPTURE) {
      const shot=await send('Page.captureScreenshot',{format:'png'});
      fs.writeFileSync(process.env.VA_CAPTURE,Buffer.from(shot.data,'base64'));
    }
    // Flailing Punch must charge, lock every other action, and accept a new
    // tile for its release. Use actual pointer events for the UI and board.
    const clickAt=async expression=>{
      const pt=await evaluate(expression);
      await send('Input.dispatchMouseEvent',{type:'mouseMoved',...pt});
      await send('Input.dispatchMouseEvent',{type:'mousePressed',button:'left',clickCount:1,...pt});
      await sleep(100);
      await send('Input.dispatchMouseEvent',{type:'mouseReleased',button:'left',clickCount:1,...pt});
      await sleep(250);
    };
    const screenPoint=(space,x,y)=>`(()=>{
      const s=__vaultarisGame.getSceneStack().getCurrentScene();
      const p=s.getLayer('${space}').convertInverseCoords(${x},${y});
      const b=document.querySelector('canvas').getBoundingClientRect();
      return {x:b.left+p[0]*b.width/__vaultarisGame.getGameResolutionWidth(),
        y:b.top+p[1]*b.height/__vaultarisGame.getGameResolutionHeight()};})()`;
    const confirmPoint=`(()=>{
      const s=__vaultarisGame.getSceneStack().getCurrentScene();
      const o=s.getObjects('BtnConfirmMove')[0], l=s.getLayer('UI');
      const p=l.convertInverseCoords(o.getX()+o.getWidth()/2,o.getY()+o.getHeight()/2);
      const b=document.querySelector('canvas').getBoundingClientRect();
      return {x:b.left+p[0]*b.width/__vaultarisGame.getGameResolutionWidth(),
        y:b.top+p[1]*b.height/__vaultarisGame.getGameResolutionHeight()};})()`;
    await evaluate(`(()=>{
      const s=__vaultarisGame.getSceneStack().getCurrentScene(), v=s.getVariables(), g=__vaultarisGame.getVariables();
      g.get('EquippedSkill2Id').setString('skill_sucker_punch');
      const h=s.getObjects('HeroToken')[0] || s.createObject('HeroToken');
      const e=s.getObjects('EnemyToken')[0] || s.createObject('EnemyToken');
      h.getVariables().get('GX').setNumber(0); h.getVariables().get('GY').setNumber(0);
      h.getVariables().get('Energy').setNumber(10);
      h.getVariables().get('SkillUses').getChild('skill_sucker_punch').setNumber(1);
      e.getVariables().get('GX').setNumber(v.get('BoardCols').getAsNumber()-1);
      e.getVariables().get('GY').setNumber(v.get('BoardRows').getAsNumber()-1);
      v.get('AttackSelected').setString(''); v.get('ChargeChain').setString('');
      v.get('BattleState').setString('PlayerPlanning'); v.get('ActionCommitted').setBoolean(false);
      s.__vc.resetPlan(); return true;})()`);
    await sleep(300);
    const startPunch=await clickAction(2);
    if(startPunch.selected!=='skill_sucker_punch') throw Error('Cannot select Flailing Punch '+JSON.stringify(startPunch));
    await clickAt(confirmPoint);
    let charge=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene();
      return JSON.parse(s.getVariables().get('ChargeChain').getAsString()||'null');})()`);
    if(charge?.rid!=='skill_sucker_punch') {
      const debug=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),v=s.getVariables();
        return {state:v.get('BattleState').getAsString(),selected:v.get('AttackSelected').getAsString(),
          complete:v.get('PlanComplete').getAsBoolean(),plan:s.__vc.plan && {
            id:s.__vc.plan.skillId,required:s.__vc.plan.required,picks:s.__vc.plan.picks,turnIdx:s.__vc.plan.turnIdx},
          info:s.getObjects('BattleInfoText')[0]?.getBehavior('Text').getText(),
          installed:s.__vc.__forcedLockInstalled,flags:['ActionCommitted','InputConsumed','PressLatched',
            'Hz_InputLocked','TouchConfirmSuppressed'].map(k=>[k,v.get(k).getAsBoolean()])};})()`);
      throw Error('CP1 did not create forced charge '+JSON.stringify({charge,debug}));
    }
    // Let the wind-up run through the real movement and attack phases.
    // Previously this test skipped those phases and missed the -1,-1 teleport.
    let returnedToPlanning = false;
    for (let i=0;i<120;i++) {
      const t=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),
        v=s.getVariables(),h=s.getObjects('HeroToken')[0].getVariables();
        return {state:v.get('BattleState').getAsString(),x:h.get('GX').getAsNumber(),y:h.get('GY').getAsNumber()};})()`);
      if(t.x!==0 || t.y!==0) throw Error('Flailing wind-up moved hero '+JSON.stringify(t));
      if(t.state==='PlayerPlanning') { returnedToPlanning=true; break; }
      await sleep(250);
    }
    if(!returnedToPlanning) throw Error('Wind-up did not return to planning');
    await sleep(300);
    const blocked=await clickAction(0);
    if(blocked.selected!=='skill_sucker_punch') throw Error('Forced charge unlocked other action '+JSON.stringify(blocked));
    const same=await clickAction(2);
    if(same.selected!=='skill_sucker_punch') throw Error('Forced charge was deselected');
    const tilePoint=await evaluate(`(()=>{
      const s=__vaultarisGame.getSceneStack().getCurrentScene(),v=s.getVariables();
      const ts=v.get('TileSize').getAsNumber(),l=s.getLayer('');
      const p=l.convertInverseCoords(v.get('OriginX').getAsNumber()+1.5*ts,v.get('OriginY').getAsNumber()+.5*ts);
      const b=document.querySelector('canvas').getBoundingClientRect();
      return {x:b.left+p[0]*b.width/__vaultarisGame.getGameResolutionWidth(),
        y:b.top+p[1]*b.height/__vaultarisGame.getGameResolutionHeight()};})()`);
    await send('Input.dispatchMouseEvent',{type:'mouseMoved',...tilePoint});
    await send('Input.dispatchMouseEvent',{type:'mousePressed',button:'left',clickCount:1,...tilePoint});
    await sleep(100);
    await send('Input.dispatchMouseEvent',{type:'mouseReleased',button:'left',clickCount:1,...tilePoint});
    await sleep(250);
    const picked=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene();
      return {picks:s.__vc.plan?.picks,required:s.__vc.plan?.required.length};})()`);
    if(!picked?.picks?.length || picked.picks.length!==picked.required) {
      const debug=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),v=s.getVariables(),
        i=__vaultarisGame.getInputManager(),x=i.getMouseX(),y=i.getMouseY(),p=s.getLayer('').convertCoords(x,y);
        return {state:v.get('BattleState').getAsString(),selected:v.get('AttackSelected').getAsString(),
          chain:v.get('ChargeChain').getAsString(),mouse:[x,y],world:p,origin:['OriginX','OriginY','TileSize'].map(k=>v.get(k).getAsNumber()),
          overUI:VaultarisExportUi.isOverCombatUI(s,x,y),lock:VaultarisForcedCharge.lockId(s),
          info:s.getObjects('BattleInfoText')[0]?.getBehavior('Text').getText(),
          flags:['ActionCommitted','CombatSettingsOpen','BossPopOpen','TutModalOpen','Hz_InputLocked'].map(k=>[k,v.get(k).getAsBoolean()])};})()`);
      throw Error('CP2 target not locked '+JSON.stringify({picked,debug,tilePoint}));
    }
    const cp2Confirm=await evaluate(confirmPoint);
    await send('Input.dispatchMouseEvent',{type:'mouseMoved',...cp2Confirm});
    await sleep(250);
    if(!await evaluate("(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene();return !!s.__vaHoverPreview && !s.__vaHoverPreview.isHidden();})()"))
      throw Error('Selected attack preview disappeared over Commit');
    if(process.env.VA_TILE_CAPTURE) {
      const shot=await send('Page.captureScreenshot',{format:'png'});
      fs.writeFileSync(process.env.VA_TILE_CAPTURE,Buffer.from(shot.data,'base64'));
    }
    await clickAt(confirmPoint);
    const released=await evaluate(`(()=>{const v=__vaultarisGame.getSceneStack().getCurrentScene().getVariables();
      return {state:v.get('BattleState').getAsString(),attack:v.get('CommittedAttackId').getAsString(),
        x:v.get('CommittedX').getAsNumber(),y:v.get('CommittedY').getAsNumber(),
        chain:v.get('ChargeChain').getAsString()};})()`);
    if(!['PlayerCommitted','RevealIntents','Movement','Attack','MovementPhase','AttackPhase'].includes(released.state) ||
       released.attack!=='skill_sucker_punch' || released.chain || released.x!==0 || released.y!==0)
      throw Error('CP2 did not release '+JSON.stringify(released));
    const fan=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),v=s.getVariables();
      const actual=v.get('CommittedAffectedCells').toJSObject().filter(p=>p.Valid).map(p=>p.X+','+p.Y).sort();
      const expected=VaultarisForcedCharge.attackCells(s,'skill_sucker_punch',{x:1,y:0},{x:0,y:0},'Up')
        .filter(p=>p.x>=0&&p.y>=0&&p.x<v.get('BoardCols').getAsNumber()&&p.y<v.get('BoardRows').getAsNumber())
        .map(p=>p.x+','+p.y).sort();
      return {actual,expected};})()`);
    if(!fan.expected.length || JSON.stringify(fan.actual)!==JSON.stringify(fan.expected))
      throw Error('Committed fan differs from preview '+JSON.stringify(fan));
    for(let i=0;i<120;i++) {
      const t=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),
        v=s.getVariables(),h=s.getObjects('HeroToken')[0].getVariables();
        return {state:v.get('BattleState').getAsString(),x:h.get('GX').getAsNumber(),y:h.get('GY').getAsNumber()};})()`);
      if(t.x!==0 || t.y!==0) throw Error('Flailing release moved hero '+JSON.stringify(t));
      if(t.state==='PlayerPlanning' || t.state==='EncounterVictory' || t.state==='PlayerDefeated') break;
      if(i===119) throw Error('Flailing release did not finish');
      await sleep(250);
    }
    console.log('Forced Flailing Punch pointer sequence passed');
    const projected = await evaluate(`(()=>{const vc=__vaultarisGame.getSceneStack().getCurrentScene().__vc;
      const c={...vc.ctx(),cols:5,rows:5,hx:0,hy:0,blocked:{}};
      const a={tag:'Attack',compId:'skill_sucker_punch'};
      const cells=vc.legalCells('skill_sucker_punch',a,c,{originX:1,originY:0});
      return {forward:cells.some(p=>p.x===2&&p.y===0),outside:cells.some(p=>p.x<0||p.y<0||p.x>=5||p.y>=5),
        oldOrigin:cells.some(p=>p.x===1&&p.y===0)};})()`);
    if(!projected.forward || projected.outside || projected.oldOrigin)
      throw Error('Attack targeting did not use the locked movement destination '+JSON.stringify(projected));
    const skillPreviews=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),
      v=s.getVariables(),vc=s.__vc,defs=__vaultarisGame.getVariables().get('SkillDefinitions'),results=[];
      const tiles=s.getObjects('Tile').map(o=>o.getVariables().get('Blocked'));
      const blocked=tiles.map(t=>t.getAsBoolean());tiles.forEach(t=>t.setBoolean(false));
      const enemy=s.getObjects('EnemyToken')[0]?.getVariables();
      const enemyPos=enemy?[enemy.get('GX').getAsNumber(),enemy.get('GY').getAsNumber()]:null;
      v.get('BattleState').setString('PlayerPlanning');v.get('ActionCommitted').setBoolean(false);
      for(let i=0;i<defs.getChildrenCount();i++){
        const d=defs.getChildAt(i),id=d.getChild(d.hasChild('SkillId')?'SkillId':'Id').getAsString();
        // Passives activate through their rules and cannot be targeted or cast.
        if(VaultarisBuffs.passive(id)){results.push({id,passive:true});continue;}
        if(enemy){enemy.get('GX').setNumber(id==='skill_shove'?1:v.get('BoardCols').getAsNumber()-1);
          enemy.get('GY').setNumber(id==='skill_shove'?0:v.get('BoardRows').getAsNumber()-1);}
        v.get('AttackSelected').setString(id);vc.startPlan(id);
        let guard=0;
        while(vc.plan.picks.length<vc.plan.required.length && guard++<12){
          const p=vc.plan,c=vc.ctx(),a=p.required[p.picks.length],cells=vc.legalCells(id,a,c,p);
          let ok=false;
          for(const cell of cells) if(vc.onTileClick(cell.x,cell.y)===true){ok=true;break;}
          if(!ok) break;
        }
        VaultarisTilePreview.update(s,{x:-10000,y:-10000});
        results.push({id,
          complete:vc.plan.picks.length===vc.plan.required.length,
          visible:!!s.__vaHoverPreview && !s.__vaHoverPreview.isHidden()});
      }
      tiles.forEach((t,i)=>t.setBoolean(blocked[i]));
      if(enemy){enemy.get('GX').setNumber(enemyPos[0]);enemy.get('GY').setNumber(enemyPos[1]);}
      vc.resetPlan();v.get('AttackSelected').setString('');return results;})()`);
    if(skillPreviews.length<16 || skillPreviews.some(s=>!s.passive&&(!s.complete || !s.visible)))
      throw Error('Skill tile previews incomplete '+JSON.stringify(skillPreviews));
    console.log('All castable skill tile previews passed; passives excluded',skillPreviews.filter(s=>s.passive).length);
    for(const [width,height] of [[360,640],[720,1280],[1280,720]]){
      await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:false});
      await sleep(1200);
      console.log('Viewport',width,height,await evaluate("(()=>{let s=__vaultarisGame.getSceneStack().getCurrentScene(),l=s.getLayer('UI');return {width:l.getCameraWidth(),height:l.getCameraHeight(),buttons:['BtnMeleeBg','BtnRangedBg','BtnSkillBg','BtnBuffBg'].map(n=>{let o=s.getObjects(n)[0];return o&&[o.getX(),o.getY()]})}})()"));
      const frame=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),v=s.getVariables();
        const ui=s.getLayer('UI'), world=s.getLayer(''),ts=v.get('TileSize').getAsNumber();
        const p=world.convertInverseCoords(v.get('OriginX').getAsNumber()+v.get('BoardCols').getAsNumber()*ts/2,
          v.get('OriginY').getAsNumber()+v.get('BoardRows').getAsNumber()*ts/2);
        const u=ui.convertCoords(p[0],p[1]);
        return {centerError:u[0]-ui.getCameraX(),fit:s.__vaFitActive};})()`);
      if(frame.fit && Math.abs(frame.centerError)>2) throw Error('Board not centered '+JSON.stringify(frame));
    }
    function combatChecks() {
      const game=window.__vaultarisGame, scene=game.getSceneStack().getCurrentScene();
      const sv=scene.getVariables(), gv=game.getVariables(), checks=[];
      const assert=(ok,label)=>{if(!ok)throw Error(label);checks.push(label);};
      for(const name of ['HeroToken','EnemyToken']){
        if(!scene.getObjects(name).length)scene.createObject(name);
        scene.getObjects(name).forEach((o,i)=>{o.getVariables().get('GX').setNumber(i ? -100 : name==='HeroToken' ? 0 : 1);o.getVariables().get('GY').setNumber(0);o.getVariables().get('Defended').setBoolean(false);});
      }
      const num=(v,n,x)=>v.get(n).setNumber(x), str=(v,n,x)=>v.get(n).setString(x);
      num(sv,'BoardCols',3);num(sv,'BoardRows',3);
      sv.get('CommittedAffectedCells').fromJSObject([]);
      sv.get('CommittedEnemyAffectedCells').fromJSObject([]);
      sv.get('SporeAttacking').setBoolean(false);
      str(sv,'CommittedAttackId','test');num(sv,'CommittedAttackTX',1);num(sv,'CommittedAttackTY',0);
      str(sv,'EnemyAttackId','test');str(sv,'ForceEnemyAttackId','');str(sv,'EnemyActionType','Attack');
      num(sv,'EnemyAttackTX',0);num(sv,'EnemyAttackTY',0);
      num(gv,'StatusParry',2);num(sv,'EnemyParry',2);
      num(sv,'PlayerAgiMod',0);num(sv,'EnemyAgiMod',0);num(sv,'EnemyDebuffAgi',0);
      const resolve=()=>gdjs.BattleCode.userFunc0x5c03c48(scene);
      for(const [p,e,priority,ph,eh] of [[3,2,'player',1,0],[2,3,'enemy',0,1],[2,2,'tie',1,1]]){
        num(gv,'StatusAgility',p);num(sv,'EnemyAgility',e);
        num(sv,'PlayerParCharge',0);num(sv,'EnemyParCharge',0);resolve();
        assert(sv.get('AgilityPriority').getAsString()===priority,'AGI '+p+'/'+e);
        assert(sv.get('ResolvedPlayerHitCount').getAsNumber()===ph && sv.get('ResolvedEnemyHitCount').getAsNumber()===eh,'Hits '+priority);
      }
      num(sv,'PlayerParCharge',2);num(sv,'EnemyParCharge',VaultarisHeroRules.parry(gv));resolve();
      assert(sv.get('ParryDeflectedEnemy').getAsBoolean() && sv.get('ParryDeflectedPlayer').getAsBoolean(),'Both PAR deflect');
      assert(sv.get('PlayerParCharge').getAsNumber()===0 && sv.get('EnemyParCharge').getAsNumber()===0,'PAR consumed');
      const cleanup=gdjs.BattleCode.userFunc0x3844408;
      sv.get('BasicCommittedThisTurn').setBoolean(true);cleanup(scene);
      assert(sv.get('BasicCooldown').getAsBoolean(),'Basic cooldown next turn');
      cleanup(scene);assert(!sv.get('BasicCooldown').getAsBoolean(),'Basic cooldown clears');
      num(gv,'StatusSpeed',5);num(sv,'EnemySpeed',2);
      num(sv,'PlayerSpdMod',0);num(sv,'EnemySpdMod',0);num(sv,'CompiledSPD',1);
      cleanup(scene);assert(sv.get('CompiledSPD').getAsNumber()===4 && sv.get('ExtraAttacks').getAsNumber()===2,'SPD bank and remainder');
      num(gv,'StatusSpeed',1);cleanup(scene);
      assert(sv.get('CompiledSPD').getAsNumber()===4,'No SPD gain when slower');
      num(gv,'StatusParry',7);num(sv,'EnemyParry',2);num(sv,'PlayerParCharge',0);
      cleanup(scene);cleanup(scene);
      assert(sv.get('PlayerParCharge').getAsNumber()===2,'PAR accumulation capped');
      num(sv,'BoardCols',9);num(sv,'BoardRows',9);num(sv,'TileSize',120);
      VaultarisExportUi.battle(scene);
      assert(scene.getLayer('').getCameraZoom()<=1 && scene.__vaFitKey.includes('9:9:'),'Large board fit');
      return checks;
    }
    console.log('Combat checks',await evaluate('('+combatChecks.toString()+')()'));
    async function buttonChecks() {
      const s=__vaultarisGame.getSceneStack().getCurrentScene();
      const panel=s.createObject('VAActionPanel');
      const states=['Normal','Hover','Pressed','Disabled','Selected'];
      for(const shape of ['Long','Square']) for(const state of states) {
        const name='assets/Buttons_batch2/Button_'+shape+'_'+state+'.png';
        for(let n=0;n<150 && panel.__vaTexture!==name;n++) {
          VaultarisExportUi.buttonTexture(panel,name,s);
          if(panel.__vaTexture!==name) await new Promise(r=>setTimeout(r,100));
        }
        if(panel.__vaTexture!==name || !s.getGame().getImageManager().getPIXITexture(name).valid)
          throw Error('Button texture failed: '+state);
      }
      panel.setLayer('UI'); panel.setPosition(100,100); panel.setSize(100,48);
      const point=s.getLayer('UI').convertInverseCoords(150,124);
      if(!VaultarisExportUi.overButton(panel,s,point[0],point[1])) throw Error('Button hit conversion');
      panel.deleteFromScene();
      return states;
    }
    console.log('Loaded button states',await evaluate('('+buttonChecks.toString()+')()'));
    function skillCommitCheck() {
      const s=__vaultarisGame.getSceneStack().getCurrentScene(), v=s.getVariables();
      const g=__vaultarisGame.getVariables(), input=gdjs.evtTools.input;
      const old=[input.isMouseButtonReleased,input.isMouseButtonPressed,input.hasAnyTouchOrMouseStarted,input.cursorOnObject];
      const oldActionHit=VaultarisExportUi.actionHit;
      let target='skill', released=true, down=false, hits=0;
      const maps=gdjs.BattleCode;
      try {
        g.get('EquippedSkill1Id').setString('skill_shin_kick');
        if (!g.get('SkillDefinitions').getChildrenCount())
          g.get('SkillDefinitions').fromJSObject([{SkillId:'skill_dash',Name:'Dash',MaxUses:5,Tags:['Movement']}]);
        s.getObjects('HeroToken')[0].getVariables().getFromIndex(18).setBoolean(false);
        for(const n of ['ActionCommitted','InputConsumed','PrevInput','PressLatched','BuffSelected','HasAttackProposal','Hz_InputLocked',
          'CombatSettingsOpen','BossPopOpen','TutModalOpen']) v.get(n).setBoolean(false);
        v.get('BattleState').setString('PlayerPlanning');
        v.get('AttackSelected').setString('');
        input.isMouseButtonReleased=()=>released;
        input.isMouseButtonPressed=()=>down;
        input.hasAnyTouchOrMouseStarted=()=>false;
        input.cursorOnObject=m=> {const hit=m === (target==='skill'
          ? maps.mapOfGDgdjs_9546BattleCode_9546GDBtnRangedBgObjects2Objects
          : target==='basic' ? maps.mapOfGDgdjs_9546BattleCode_9546GDBtnMeleeBgObjects2Objects
          : maps.mapOfGDgdjs_9546BattleCode_9546GDBtnConfirmMoveObjects2Objects);
          if(hit) hits++; return hit; };
        VaultarisExportUi.actionHit=(_scene,name)=>{
          const hit=name===(target==='skill'?'BtnRangedBg':target==='basic'?'BtnMeleeBg':'BtnConfirmMove');
          if(hit) hits++;
          return hit;
        };
        target='basic';
        v.get('BasicCooldown').setBoolean(true); v.get('ExtraAttacks').setNumber(0);
        maps.eventsList80(s);
        if(v.get('AttackSelected').getAsString()!=='' ||
          s.getObjects('BattleInfoText')[0].getBehavior('Text').getText()!=='Attack is on cooldown (1 turn)')
          throw Error('Basic cooldown gate or message failed');
        v.get('BasicCooldown').setBoolean(false); target='skill';
        maps.eventsList80(s);
        if(v.get('AttackSelected').getAsString()!=='skill_shin_kick') throw Error('Skill did not select: '+JSON.stringify({
          selected:v.get('AttackSelected').getAsString(),valid:v.get('Skill1Valid').getAsBoolean(),
          equipped:g.get('EquippedSkill1Id').getAsString(),defs:g.get('SkillDefinitions').getChildrenCount(),
          info:s.getObjects('BattleInfoText')[0]?.getBehavior('Text').getText(),hits,
          state:v.getFromIndex(373).getAsString(),selectedIndex:v.getFromIndex(361).getAsString(),
          hero:s.getObjects('HeroToken').map(o=>[o.getVariables().getFromIndex(18).getAsBoolean(),o.getVariableBoolean(o.getVariables().getFromIndex(18),false,false)]),
          globalIndex:g.getFromIndex(119).getAsString(),skillValid:v.getFromIndex(311).getAsBoolean(),
          flags:[19,179,334,380].map(i=>v.getFromIndex(i).getAsBoolean())
        }));
        released=false;
        for(let i=0;i<5;i++) maps.eventsList80(s);
        if(v.get('AttackSelected').getAsString()!=='skill_shin_kick') throw Error('Skill selection did not persist');
        // Exercise the same targeting planner used by the board before committing.
        const vc=s.__vc;
        s.getObjects('HeroToken')[0].getVariables().get('Energy').setNumber(99);
        const plan=vc.startPlan('skill_shin_kick');
        for(let n=0;n<plan.required.length;n++){
          const cells=vc.legalCells(plan.skillId,plan.required[n],vc.ctx(),plan);
          if(n===0 && cells.length){
            const ts=v.get('TileSize').getAsNumber(), ox=v.get('OriginX').getAsNumber(), oy=v.get('OriginY').getAsNumber();
            const pt=s.getLayer('').convertInverseCoords(ox+(cells[0].x+.5)*ts,oy+(cells[0].y+.5)*ts);
            VaultarisExportUi.attackPreview(s,{x:pt[0],y:pt[1],down:false});
            if(!s.__vaHoverPreview || s.__vaHoverPreview.isHidden()) throw Error('Attack hover preview missing '+JSON.stringify({
              aspect:plan.required[n],cell:cells[0],pt,selected:v.get('AttackSelected').getAsString(),
              state:v.get('BattleState').getAsString(),
              blockers:['BtnMeleeBg','BtnRangedBg','BtnSkillBg','BtnBuffBg','BtnConfirmMove','BtnSettingsCombat',
                'BtnAlmanacCombat','short_button','long_button','BtnZoomIn','BtnZoomOut','BtnCenter'].filter(n=>
                s.getObjects(n).some(o=>!o.isHidden() && VaultarisExportUi.overButton(o,s,pt[0],pt[1])))
            }));
          }
          if(!cells.length || !vc.onTileClick(cells[0].x,cells[0].y)) throw Error('No legal skill target');
        }
        v.get('PressLatched').setBoolean(true);
        v.get('TouchConfirmSuppressed').setBoolean(false);
        v.get('SelectedChargeTurns').setNumber(0); v.get('SelectedUsesLeft').setNumber(5);
        target='confirm'; down=true;
        maps.eventsList80(s);
        if(v.get('BattleState').getAsString()!=='PlayerCommitted') throw Error('Skill did not commit: '+JSON.stringify({
          selected:v.getFromIndex(361).getAsString(),state:v.getFromIndex(373).getAsString(),
          flags:[179,281,335,336,356,380].map(i=>v.getFromIndex(i).getAsBoolean()),
          nums:[276,306].map(i=>v.getFromIndex(i).getAsNumber()),hits
        }));
        return 'Skill selected, retained, and committed';
      } finally {
        VaultarisExportUi.actionHit=oldActionHit;
        [input.isMouseButtonReleased,input.isMouseButtonPressed,input.hasAnyTouchOrMouseStarted,input.cursorOnObject]=old;
      }
    }
    console.log('Skill handler check',await evaluate('('+skillCommitCheck.toString()+')()'));
    const utilityCheck = `(()=>{
      const s=__vaultarisGame.getSceneStack().getCurrentScene(), l=s.getLayer('UI');
      const names=s.getName()==='Battle' ? ['BtnSettingsCombat','BtnAlmanacCombat'] : ['BtnSettingsAdventure','BtnAlmanacAdventure'];
      const labels=names.map(n=>{const o=s.getObjects(n)[0];return o && {text:o.getBehavior('Text').getText(),x:o.getX(),y:o.getY()};});
      if(!labels.every(Boolean) || labels[0].text!=='Settings' || labels[1].text!=='Almanac' ||
        labels[0].x!==labels[1].x || labels[1].y<=labels[0].y) throw Error('Utility labels misaligned');
      return labels;
    })()`;
    console.log('Battle utility labels',await evaluate(utilityCheck));
    await evaluate("__vaultarisGame.getVariables().get('AdvMapId').setString('level_11_tutorial'); __vaultarisGame.getVariables().get('CurrentLevelId').setString('level_11'); __vaultarisGame.getSceneStack().replace('Adventure', true); true");
    let adventure=false;
    for(let n=0;n<90;n++){
      await sleep(1000);
      adventure=await evaluate("(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene();return !!s && s.getName()==='Adventure'})()");
      if(adventure || errors.length)break;
    }
    if(!adventure)throw Error('Adventure did not load');
    await sleep(1000);
    console.log('Adventure utility labels',await evaluate(utilityCheck));
    for(let i=0;i<10;i++){
      if(await evaluate("!!__vaultarisGame.getSceneStack().getCurrentScene().getObjects('NpcToken').find(o=>o.__npcId==='deckhand'&&!o.isHidden())"))break;
      await sleep(500);
    }
    const npcCheck=await evaluate(`(()=>{
      const s=__vaultarisGame.getSceneStack().getCurrentScene();
      const id=s.getVariables().get('AdvLoadedMapId').getAsString();
      const npcs=s.getObjects('NpcToken').map(o=>({id:o.__npcId,hidden:o.isHidden(),width:o.getWidth(),height:o.getHeight()}));
      if(id!=='level_11_tutorial' || !npcs.some(n=>n.id==='deckhand' && !n.hidden && n.width>0 && n.height>0))
        throw Error('Level 11 NPC missing: '+JSON.stringify({id,npcs}));
      return {id,npcs};
    })()`);
    console.log('Level 11 NPC',npcCheck);
    const residentRender=await evaluate(`(()=>{
      const s=__vaultarisGame.getSceneStack().getCurrentScene(),im=s.getGame().getImageManager();
      const tokens=s.getObjects('NpcToken').filter(o=>o.__npcId);
      return tokens.map(o=>{const entry=s.__residentSprites?.get(o.getUniqueId());
        return {id:o.__npcId,visible:!!entry?.sprite.visible,
          valid:!!entry?.sprite.texture?.valid&&entry.sprite.texture!==im.getInvalidPIXITexture(),
          nativeOpacity:o.getOpacity()};});
    })()`);
    if(!residentRender.length||residentRender.some(r=>!r.visible||!r.valid||r.nativeOpacity!==0))
      throw Error('Resident placeholder rendering: '+JSON.stringify(residentRender));
    console.log('Live resident textures verified',residentRender.length);
    // Place the NPC next to the hero in the test scene, then use the rendered
    // Talk button through the same pointer path as a player.
    await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene();
      const v=s.getVariables(),g=__vaultarisGame.getVariables();
      g.get('EncounterActive').setBoolean(false);g.get('TutorialEnabled').setBoolean(false);
      v.get('AdvCombatActive').setBoolean(false);v.get('TutModalOpen').setBoolean(false);
      v.get('TutActive').setBoolean(false);
      const h=s.getObjects('Adventurer')[0], n=s.getObjects('NpcToken').find(o=>o.__npcId==='deckhand');
      n.setPosition(h.getX()+h.getWidth()/2-n.getWidth()/2,h.getY()+h.getHeight()/2-n.getHeight()/2);return true;})()`);
    await sleep(500);
    const talkPoint=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),o=s.__npcTalkPanel;
      if(!o || o.isHidden()) {
        const v=s.getVariables(), h=s.getObjects('Adventurer')[0], n=s.getObjects('NpcToken').find(x=>x.__npcId==='deckhand');
        throw Error('Talk popup missing '+JSON.stringify({panel:!!o,hidden:o?.isHidden(),
          flags:['AdvMapLoaded','AdvCombatActive','TutModalOpen','NpcDialogueOpen'].map(k=>[k,v.get(k).getAsBoolean()]),
          hero:h&&[h.getX(),h.getY(),h.getWidth(),h.getHeight()],npc:n&&[n.getX(),n.getY(),n.getWidth(),n.getHeight()]}));
      }
      const p=s.getLayer('UI').convertInverseCoords(o.getX()+o.getWidth()/2,o.getY()+o.getHeight()/2);
      const b=document.querySelector('canvas').getBoundingClientRect();
      return {x:b.left+p[0]*b.width/__vaultarisGame.getGameResolutionWidth(),
        y:b.top+p[1]*b.height/__vaultarisGame.getGameResolutionHeight()};})()`);
    await send('Input.dispatchMouseEvent',{type:'mouseMoved',...talkPoint});
    await send('Input.dispatchMouseEvent',{type:'mousePressed',button:'left',clickCount:1,...talkPoint});
    await sleep(100);
    await send('Input.dispatchMouseEvent',{type:'mouseReleased',button:'left',clickCount:1,...talkPoint});
    await sleep(300);
    if(!await evaluate("__vaultarisGame.getSceneStack().getCurrentScene().getVariables().get('NpcDialogueOpen').getAsBoolean()"))
      throw Error('Talk popup did not open dialogue');
    console.log('Level 11 Talk popup pointer check passed');
    if (process.env.VA_NPC_SCREENSHOT) {
      const shot = await send('Page.captureScreenshot',{format:'png'});
      fs.writeFileSync(process.env.VA_NPC_SCREENSHOT, Buffer.from(shot.data,'base64'));
    }
    // Click the visible Next/Close panel, including the last line.
    let dialogueClicks = 0;
    for (; dialogueClicks < 12; dialogueClicks++) {
      const next = await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene();
        if (!s.getVariables().get('NpcDialogueOpen').getAsBoolean()) return null;
        const r=s.__npcUiRects.next;
        if(!r) throw Error('No dialogue button rectangle');
        const p=s.getLayer('UI').convertInverseCoords(r.x+r.w/2,r.y+r.h/2);
        const b=document.querySelector('canvas').getBoundingClientRect();
        return {x:b.left+p[0]*b.width/__vaultarisGame.getGameResolutionWidth(),
          y:b.top+p[1]*b.height/__vaultarisGame.getGameResolutionHeight()};})()`);
      if (!next) break;
      await send('Input.dispatchMouseEvent',{type:'mouseMoved',...next});
      await send('Input.dispatchMouseEvent',{type:'mousePressed',button:'left',clickCount:1,...next});
      await sleep(100);
      await send('Input.dispatchMouseEvent',{type:'mouseReleased',button:'left',clickCount:1,...next});
      await sleep(300);
    }
    if (dialogueClicks < 1 || dialogueClicks >= 12) throw Error('Next/Close did not finish dialogue');
    console.log('NPC Next/Close pointer checks passed', dialogueClicks);
    const inspectPoint = await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),
      h=s.getObjects('Adventurer')[0],o=s.createObject('EnemyBatch4'),v=o.getVariables();
      v.get('EnemyId').setString('enemy_saltfinskipper');v.get('GX').setNumber(8);v.get('GY').setNumber(8);
      v.get('EncounterFired').setBoolean(true);
      o.setPosition(h.getX()+h.getWidth()/2-24,h.getY()+h.getHeight()/2-24);o.setWidth(48);o.setHeight(48);
      s.__inspectProbe=o;
      const p=s.getLayer('').convertInverseCoords(o.getX()+24,o.getY()+24);
      const b=document.querySelector('canvas').getBoundingClientRect();
      return {x:b.left+p[0]*b.width/__vaultarisGame.getGameResolutionWidth(),
        y:b.top+p[1]*b.height/__vaultarisGame.getGameResolutionHeight()};})()`);
    await send('Input.dispatchMouseEvent',{type:'mouseMoved',...inspectPoint});
    await send('Input.dispatchMouseEvent',{type:'mousePressed',button:'left',clickCount:1,...inspectPoint});
    await sleep(100);
    await send('Input.dispatchMouseEvent',{type:'mouseReleased',button:'left',clickCount:1,...inspectPoint});
    await sleep(300);
    const inspected=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),v=s.getVariables();
      const r=[v.get('InspKind').getAsString(),v.get('InspDesc').getAsString()];
      s.__inspectProbe.deleteFromScene(s);return [...r,VaultarisInspectText.enemy('enemy_saltfinskipper').includes(r[1])];})()`);
    if(inspected[0]!=='enemy' || !inspected[2])
      throw Error('Water Deck enemy inspection failed '+JSON.stringify(inspected));
    console.log('Water Deck enemy inspection pointer check passed');
    await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),v=s.getVariables(),g=__vaultarisGame.getVariables();
      v.get('NpcDialogueOpen').setBoolean(false);
      const make=(x,y)=>{const o=s.createObject('EnemyBatch4'),q=o.getVariables();
        q.get('EnemyId').setString('enemy_saltfinskipper');q.get('GX').setNumber(x);q.get('GY').setNumber(y);return o;};
      make(8,8);make(9,8);
      const map=v.get('AdvLoadedMapId').getAsString();
      g.get('AdvMapId').setString(map);g.get('SnapMapId').setString(map);g.get('EncounterActive').setBoolean(true);
      g.get('SnapEnemyId').setString('enemy_saltfinskipper');g.get('SnapEnemyGX').setNumber(8);
      g.get('SnapEnemyGY').setNumber(8);g.get('EncounterResult').setString('victory');
      v.get('AdvCombatActive').setBoolean(true);
      gdjs.AdventureCode.userFunc0x280d168(s);return true;})()`);
    await sleep(500);
    const removal=await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene();
      return s.getObjects('EnemyBatch4').filter(o=>o.getVariables().get('EnemyId').getAsString()==='enemy_saltfinskipper')
        .map(o=>[o.getVariables().get('GX').getAsNumber(),o.getVariables().get('GY').getAsNumber()]);})()`);
    if(removal.some(p=>p[0]===8 && p[1]===8) || !removal.some(p=>p[0]===9 && p[1]===8))
      throw Error('Victory removed the wrong Water Deck instance '+JSON.stringify(removal));
    console.log('Water Deck victory instance removal passed');
    const respawn = await evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene(),
      v=s.getVariables(),g=__vaultarisGame.getVariables(),id=v.get('AdvLoadedMapId').getAsString();
      const o=s.createObject('EnemyBatch4'),e=o.getVariables();
      e.get('EnemyId').setString('enemy_saltfinskipper');e.get('GX').setNumber(8);e.get('GY').setNumber(8);
      e.get('EncounterFired').setBoolean(true);e.get('Detected').setBoolean(true);
      g.get('CheckpointRespawn').setString(id+'|3|4');
      g.get('AdvMapId').setString(id);g.get('SnapMapId').setString(id);g.get('EncounterActive').setBoolean(true);
      g.get('SnapEnemyId').setString('enemy_saltfinskipper');g.get('SnapEnemyGX').setNumber(8);g.get('SnapEnemyGY').setNumber(8);
      g.get('EncounterResult').setString('defeat');v.get('AdvGX').setNumber(9);v.get('AdvGY').setNumber(9);
      gdjs.AdventureCode.userFunc0x280d168(s);
      const result=[v.get('AdvGX').getAsNumber(),v.get('AdvGY').getAsNumber(),e.get('EncounterFired').getAsBoolean(),
        e.get('Detected').getAsBoolean(),e.get('State').getAsString()];
      o.deleteFromScene(s);return result;})()`);
    if (JSON.stringify(respawn)!==JSON.stringify([3,4,false,false,'Neutral']))
      throw Error('Checkpoint defeat return failed '+JSON.stringify(respawn));
    console.log('Checkpoint defeat and enemy reset passed');
    await evaluate(`(()=>{const g=__vaultarisGame.getVariables();
      g.get('AlmanacUnlocked').fromJSObject(['enemy_saltfinskipper']);
      g.get('DiscoveredBehaviors').fromJSObject(['wd4|enemy_saltfinskipper|spot']);
      __vaultarisGame.getSceneStack().replace('Almanac',true);return true;})()`);
    await sleep(1200);
    const almanacText=()=>evaluate(`(()=>{const s=__vaultarisGame.getSceneStack().getCurrentScene();
      const read=n=>s.getObjects(n)[0]?.getBehavior('Text').getText()||'';
      return {scene:s.getName(),beh:read('DetailText'),mech:read('MechanicsText')};})()`);
    const spot=await almanacText();
    if(spot.scene!=='Almanac' || !spot.beh.includes('Lane Watch') || spot.mech.includes('Return Leap'))
      throw Error('Almanac leaked undiscovered mechanics '+JSON.stringify(spot));
    await evaluate(`__vaultarisGame.getVariables().get('DiscoveredBehaviors').pushValue('wd4|enemy_saltfinskipper|tell');true`);
    await sleep(500);
    const tell=await almanacText();
    if(!tell.beh.includes('Return Leap') || !tell.mech.includes('Return Leap') || tell.mech.includes('Retreats along'))
      throw Error('Almanac tell gating failed '+JSON.stringify(tell));
    console.log('Almanac independent discovery display passed');
    console.log('Exceptions',JSON.stringify(errors.slice(0,8)));
    if(errors.length)process.exitCode=1;
  } finally {socket?.close();browser.kill();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;server.close();});
