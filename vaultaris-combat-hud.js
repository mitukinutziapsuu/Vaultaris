/* Combat meters and explicit choices at zero Confidence. */
globalThis.VaultarisCombatHud=(()=>{
  const bossDefeatTips=[
    'Watch for patterns in the boss’s opening turns. Some moves appear only when you give the boss a particular opening.',
    'Watch the marked tiles and move before the strike. A safe turn can teach you more than a hurried attack.',
    'Keep enough Confidence for the turn when the boss leaves an opening. Spend a few turns learning its rhythm.',
    'A passive buff that slows Confidence consumption or regenerates Confidence can keep you in the fight longer while you learn the boss’s behaviors.'
  ];
  const combatTips=[
    'Watch the marked tiles before committing. The safest attack is often the one you can make from a different square.',
    'Use Stay when your current tile is safe. Movement is useful, but it can carry you into the next strike.',
    'Check a skill’s range and shape separately. A target can be in range without covering every tile you expect.',
    'Save Confidence for turns when you need it. A cheap attack can leave room for a more expensive move later.',
    'A charged skill takes time. Watch its marked cells and use the preparation turn to find a safe position.',
    'Look at where an attack is aimed before moving. Some charged attacks keep their target locked to the original tiles.',
    'Check your available charges before relying on a skill. Keep a basic attack ready when a limited skill runs out.',
    'Try a buff before a dangerous exchange. A defensive turn can buy time to learn the enemy’s pattern.',
    'Compare the enemy’s behavior across turns. A move that appears only under certain conditions can be easy to miss.',
    'Your learned skills can be changed in Skill Manager. Try a different pair when your current set struggles.',
    'Check the Almanac after a fight. Discovered behaviors can help you plan for the next encounter.',
    'Think about your next tile as well as your target. An escape route can matter more than a single hit.'
  ];
  const meleeTips=[
    'Against a close-range enemy, use the edges of its attack pattern to strike without ending beside it.',
    'If a melee enemy follows you, leave a safe gap and make it spend a turn closing in.'
  ];
  const rangedTips=[
    'Against a ranged enemy, check its firing lanes before choosing a tile. A sideways move can take you out of the line.',
    'A ranged attack may cover more than its center tile. Check the whole marked area before committing.'
  ];
  const enemyTips={
    enemy_brambleback:['The Brambleback’s first defense can absorb a hit. Watch for its shield to break before spending a valuable attack.'],
    enemy_sporeling:['Watch the Sporeling’s spawned spores as well as the Sporeling itself. A quiet tile can become dangerous on a later turn.'],
    enemy_bird:['The Ambush Bird retreats when you get close. Watch its new firing line before chasing it.'],
    enemy_bear:['The Territorial Bear grows angrier as the encounter develops. Watch its alert signs and give it space.'],
    enemy_grudgedoor:['The Grudge Door responds to stillness over time. Moving safely can help you avoid feeding its escalation.'],
    boss_keelbreaker:['Keelbreaker punishes repeated guarding. Watch for Structural Emergency and leave its forward sweep clear.'],
    boss_belltitan:['The Belltitan’s powerful attack reaches successive rings. Track the next band and use its recovery turn.'],
    boss_ledgermatron:['The Ledgermatron notices prolonged stillness. Move before its delayed accounting strike lands.'],
    boss_reefwarden:['The Reefwarden can counter after guarding. Check its defense before stepping into an adjacent tile.']
  };
  function randomTip(game,pool){
    const available=pool.filter(t=>t!==game.__lastDefeatTip);
    const choices=available.length?available:pool;
    const tip=choices[Math.floor(Math.random()*choices.length)];
    game.__lastDefeatTip=tip;return tip;
  }
  function defeat(scene){
    const v=scene.getVariables(),state=v.get('BattleState').getAsString();
    let st=scene.__defeatTip;
    if(!['PlayerDefeated','MutualDraw'].includes(state)){
      if(st){st.root.visible=false;st.text=null;}
      return;
    }
    const game=scene.getGame(),gv=game.getVariables();
    if(!st){
      const root=new PIXI.Container();root.zIndex=20000;scene.getLayer('UI').getRendererObject().addChild(root);
      const bg=new PIXI.Graphics();root.addChild(bg);
      const title=new PIXI.Text('Field tip',{fontFamily:'VaultarisPixel, Georgia, serif',fill:0xf1d394});
      const body=new PIXI.Text('',{fontFamily:'VaultarisPixel, Georgia, serif',fill:0xf3e4bf,align:'center',wordWrap:true});
      title.anchor.set(.5);body.anchor.set(.5);root.addChild(title,body);
      st=scene.__defeatTip={root,bg,title,body,text:null};
    }
    if(st.text===null){
      const id=gv.get('SnapEnemyId').getAsString()||v.get('EnemyAttackId').getAsString();
      const stat=(n,mod=0)=>Math.max(.8,(n||0)+mod);
      const enemyPar=stat(v.get('EnemyParry').getAsNumber()||gv.get('EnemyParry').getAsNumber());
      const playerPar=stat(VaultarisHeroRules.parry(gv,scene));
      const enemyAgi=stat(v.get('EnemyAgility').getAsNumber()||gv.get('EnemyAgility').getAsNumber(),
        v.get('EnemyAgiMod').getAsNumber()-v.get('EnemyDebuffAgi').getAsNumber());
      const playerAgi=stat(gv.get('StatusAgility').getAsNumber(),v.get('PlayerAgiMod').getAsNumber());
      let range=Infinity;
      const defs=gv.get('EnemyDefinitions');
      for(let i=0;i<defs.getChildrenCount();i++){
        const d=defs.getChildAt(i);
        if(d.hasChild('Id')&&d.getChild('Id').getAsString()===id){
          if(d.hasChild('EnemyAttackRange'))range=d.getChild('EnemyAttackRange').getAsNumber();
          break;
        }
      }
      const tips=[];
      if(enemyPar>=2*playerPar)tips.push('Raise Speed to earn extra attacks and overwhelm the enemy’s parries, or match its Parry stat to make activating Parry harder for it.');
      if(enemyAgi>=2*playerAgi)tips.push((range<=1?'Keep away from this fast melee enemy and prioritize evading its attacks. ':'Prioritize evading its attacks. ')+
        'Building Parry can counter attacks that land first. Higher Agility also acts first when both attacks would be lethal.');
      if(!tips.length){
        const pool=[...combatTips,...(enemyTips[id]||[])];
        if(range===1)pool.push(...meleeTips);
        else if(Number.isFinite(range)&&range>1)pool.push(...rangedTips);
        if(VaultarisEncounters.isBoss(game,id))pool.push(...bossDefeatTips);
        tips.push(randomTip(game,pool));
      }
      st.text=tips.join('\n\n');
    }
    st.root.visible=!!st.text;
    if(!st.text)return;
    const ui=scene.getLayer('UI'),W=ui.getCameraWidth(),H=ui.getCameraHeight();
    const L=ui.getCameraX()-W/2,T=ui.getCameraY()-H/2;
    const w=Math.min(W-32,Math.max(520,W*.65),1050),h=H*.26,x=L+(W-w)/2,y=T+H*.045;
    const g=st.bg;g.clear();g.lineStyle(2,0x826c43,1);g.beginFill(0x14282e,.96);
    g.drawRoundedRect(x,y,w,h,6);g.endFill();
    const scale=Math.min(1.6,Math.max(.75,H/800));
    st.title.style.fontSize=26*scale;st.title.position.set(x+w/2,y+22*scale);
    st.body.text=st.text;st.body.style.wordWrapWidth=w-36*scale;
    let size=25*scale;st.body.style.fontSize=size;
    while(st.body.height>h-58*scale&&size>14){size-=1;st.body.style.fontSize=size;}
    st.body.position.set(x+w/2,y+42*scale+(h-48*scale)/2);
  }
  // Combat settings own their input while open. Generated events use several
  // release/arming flags, which can remain locked after a battle transition.
  function settings(scene){
    const v=scene.getVariables(),ui=scene.getLayer('UI'),layer=ui.getRendererObject();
    const im=scene.getGame().getInputManager();
    const down=im.isMouseButtonPressed(gdjs.InputManager.MOUSE_LEFT_BUTTON);
    const p=[im.getMouseX(),im.getMouseY()];ui.convertCoords(p[0],p[1],0,p);
    const st=scene.__combatSettingsUI ||= {down,pressed:null,confirm:false,root:null};
    const open=v.get('CombatSettingsOpen').getAsBoolean();
    const hit=(x,y,w,h)=>p[0]>=x&&p[0]<=x+w&&p[1]>=y&&p[1]<=y+h;
    const button=scene.getObjects('CbtSettingsBg')[0];
    const canOpen=v.get('BattleState').getAsString()==='PlayerPlanning'&&
      !v.get('TutModalOpen').getAsBoolean()&&!v.get('BossPopOpen').getAsBoolean()&&
      !v.get('ActionCommitted').getAsBoolean();
    const onButton=button&&!button.isHidden()&&hit(button.getX(),button.getY(),button.getWidth(),button.getHeight());
    const pressed=down&&!st.down,released=!down&&st.down;
    st.down=down;
    if(!open){
      if(st.root)st.root.visible=false;
      if(pressed)st.pressed=canOpen&&onButton?'open':null;
      if(released){
        const activate=st.pressed==='open'&&canOpen&&onButton;st.pressed=null;
        if(activate){v.get('CombatSettingsOpen').setBoolean(true);st.confirm=false;}
      }
      if(!v.get('CombatSettingsOpen').getAsBoolean())return false;
    }
    // Hide the generated modal and its matching button backgrounds.
    const names=['CombatSettingsBg','CombatSettingsTitle','BtnCombatSettingsHome',
      'BtnCombatSettingsMenu','BtnCombatResetTut','BtnCombatSettingsClose',
      'CombatResetPromptText','BtnCombatResetConfirm','BtnCombatResetCancel'];
    const targets=new Set(names);
    for(const name of names)for(const o of scene.getObjects(name))o.hide(true);
    for(const o of scene.getObjects('long_button'))
      if(targets.has(o.getVariables().get('Target').getAsString()))o.hide(true);
    if(!st.root){st.root=new PIXI.Container();st.root.zIndex=30000;layer.addChild(st.root);}
    const root=st.root;root.visible=true;
    // Reuse text and graphics across frames.
    if(!st.g){
      st.g=new PIXI.Graphics();root.addChild(st.g);
      st.title=new PIXI.Text('',{fontFamily:'VaultarisPixel, Georgia, serif',fontSize:30,fill:0xf1d394});
      st.title.anchor.set(.5);root.addChild(st.title);
      st.labels=Array.from({length:4},()=>{
        const t=new PIXI.Text('',{fontFamily:'VaultarisPixel, Georgia, serif',fontSize:27,fill:0xf3e4bf});
        t.anchor.set(.5);root.addChild(t);return t;
      });
    }
    const W=ui.getCameraWidth(),H=ui.getCameraHeight(),L=ui.getCameraX()-W/2,T=ui.getCameraY()-H/2;
    const scale=Math.min(1.6,Math.max(.75,H/800),(W-32)/600);
    const w=600*scale,bh=52*scale,gap=12*scale,h=4*bh+3*gap+90*scale;
    const x=L+(W-w)/2,y=T+(H-h)/2,g=st.g;g.clear();
    g.lineStyle(0);g.beginFill(0x071014,.5);g.drawRect(L,T,W,H);g.endFill();
    g.lineStyle(2,0x9e824d);g.beginFill(0x14282e,.99);g.drawRoundedRect(x,y,w,h,6);g.endFill();
    st.title.text=st.confirm?'Reset tutorial?':'Settings';st.title.style.fontSize=30*scale;
    st.title.position.set(x+w/2,y+30*scale);
    const buttons=st.confirm?[
      ['confirm','Yes, reset',true],['cancel','Cancel',false]
    ]:[
      ['character','Back to Character Menu',false],['menu','Back to Main Menu',false],
      ['reset','Reset Tutorial',false],['close','Close',false]
    ];
    let hovered=null;
    buttons.forEach(([id,label,danger],i)=>{
      const bx=x+20*scale,by=y+(62+i*64)*scale,bw=w-40*scale;
      const over=hit(bx,by,bw,bh);if(over)hovered=id;
      g.lineStyle(2,danger?0xd65c59:0x826c43);
      g.beginFill(over?0x23515a:danger?0x622c32:0x183b43);
      g.drawRoundedRect(bx,by,bw,bh,5);g.endFill();
      st.labels[i].visible=true;st.labels[i].text=label;st.labels[i].style.fontSize=27*scale;
      st.labels[i].position.set(bx+bw/2,by+bh/2);
    });
    for(let i=buttons.length;i<st.labels.length;i++)st.labels[i].visible=false;
    if(pressed)st.pressed=hovered;
    if(released){
      const action=st.pressed===hovered?hovered:null;st.pressed=null;
      const close=()=>{
        v.get('CombatSettingsOpen').setBoolean(false);v.get('CombatSettingsPending').setBoolean(false);
        v.get('CombatResetPromptOpen').setBoolean(false);v.get('Hz_InputLocked').setBoolean(false);
        v.get('UiInputArmed').setBoolean(false);st.confirm=false;root.visible=false;
      };
      if(action==='close')close();
      else if(action==='reset')st.confirm=true;
      else if(action==='cancel')st.confirm=false;
      else if(action==='confirm'){
        gdjs.BattleCode.userFunc0x3b9a080(scene);
        try{
          const storage=gdjs.evtTools.storage,h=new gdjs.Variable();
          storage.loadJSONFileFromStorage('DarkTacticalSave');
          if(storage.elementExistsInJSONFile('DarkTacticalSave','dark_tactical_save_1')){
            storage.readStringFromJSONFile('DarkTacticalSave','dark_tactical_save_1',scene,h);
            const data=JSON.parse(h.getAsString()),gv=scene.getGame().getVariables();
            data.TutorialProgress=gv.get('TutorialProgress').toJSObject();
            data.TutorialEnabled=true;data.TutorialResetCount=gv.get('TutorialResetCount').getAsNumber();
            storage.writeStringInJSONFile('DarkTacticalSave','dark_tactical_save_1',JSON.stringify(data));
          }
          storage.unloadJSONFile('DarkTacticalSave');
        }catch(e){console.warn('Could not save tutorial reset',e);}
        st.confirm=false;
      }else if(action==='character'||action==='menu'){
        close();
        const gv=scene.getGame().getVariables();
        gv.get('EncounterActive').setBoolean(false);gv.get('EncounterResult').setString('');
        scene.requestChange(gdjs.SceneChangeRequest.CLEAR_SCENES,action==='character'?'CharacterMenu':'MainMenu');
      }
    }
    return true;
  }
  const surrenderLines=[
    'Shall we let your opponent have the last word?',
    'Is this a tactical retreat with excellent publicity?',
    'Your confidence is empty. Shall your courage clock out too?',
    'Would you like to autograph the defeat ledger?',
    'The floor looks comfortable. Shall we call it a match?',
    'Surrender now and save the dramatic speech for later?',
    'Is your next move an elegant white flag?',
    'Shall your opponent win by unanimous exhaustion?',
    'Would you like to unsubscribe from this fight?',
    'The odds have filed a complaint. Surrender?',
    'Shall we promote survival to your primary strategy?',
    'Your backup plan appears to be surrender. Confirm?',
    'Would you like to leave before the victory pose?',
    'Is it time to give your heroic knees a break?',
    'Shall we concede before the floor gets a vote?',
    'Would you prefer a dignified exit from this mess?',
    'Is the towel ready to be thrown?',
    'Shall we call this a very aggressive lesson?',
    'Your enemy seems committed. Must you be as well?',
    'Would you like to reschedule this argument?',
    'Shall we accept that today is not your day?',
    'Is this the part where you wisely withdraw?',
    'Would you like to let your pride take a short nap?',
    'Shall we close the book before the final bruised page?'
  ];
  function update(scene){
    const v=scene.getVariables(),ui=scene.getLayer('UI'),layer=ui.getRendererObject();
    const W=ui.getCameraWidth(),H=ui.getCameraHeight();
    const left=ui.getCameraX()-W/2,top=ui.getCameraY()-H/2;
    let hud=scene.__vaCombatHud;
    if(!hud){
      const root=new PIXI.Container();root.zIndex=95;layer.addChild(root);
      const g=new PIXI.Graphics();root.addChild(g);
      const labels=Array.from({length:8},()=>{const t=new PIXI.Text('',{fontFamily:'VaultarisPixel, Georgia, serif',fontSize:22,fill:0xf3e4bf});t.anchor.set(.5);root.addChild(t);return t;});
      const prompt=new PIXI.Text('',{fontFamily:'VaultarisPixel, Georgia, serif',fontSize:28,fill:0xf3e4bf,align:'center',wordWrap:true,wordWrapWidth:500});
      prompt.anchor.set(.5);root.addChild(prompt);
      hud=scene.__vaCombatHud={root,g,labels,prompt,down:false,confirm:false,releaseBlock:false};
    }
    const {root,g,labels}=hud;root.visible=true;g.clear();
    function box(x,y,w,h,color,edge=0x826c43){
      g.lineStyle(2,edge,1);g.beginFill(color,.97);g.drawRoundedRect(x,y,w,h,5);g.endFill();
    }
    function label(i,s,x,y,color=0xf3e4bf){
      const t=labels[i];t.visible=true;t.text=s;t.style.fill=color;t.position.set(x,y);
    }
    const x=left+W-400,y=top+160,w=210;
    const hero=scene.getObjects('HeroToken')[0];
    if(!hero){root.visible=false;return false;}
    const gv=scene.getGame().getVariables();
    const par= Math.max(0,v.get('PlayerParCharge').getAsNumber());
    const parMax=Math.max(.01,v.get('EnemyParry').getAsNumber()||gv.get('EnemyParry').getAsNumber()||.8);
    const speed=Math.max(0,v.get('CompiledSPD').getAsNumber());
    const rawSpeed=(v.get('EnemySpeed').getAsNumber()||gv.get('EnemySpeed').getAsNumber())+v.get('EnemySpdMod').getAsNumber();
    const speedMax=rawSpeed>0?rawSpeed:.8;
    const extra=Math.max(0,Math.floor((speed+1e-9)/speedMax));
    const remainder=Math.max(0,speed-extra*speedMax);
    const parReady=par>=parMax-1e-9;
    box(x,y,w,160,0x14282e);
    function meter(yy,value,max,color,ready){
      const pulse=(Math.sin(performance.now()/180)+1)/2;
      if(ready){
        g.lineStyle(3,color,.35+.5*pulse);g.beginFill(color,.13+.17*pulse);
        g.drawRoundedRect(x+10,yy-2,w-20,16,5);g.endFill();
      }
      g.lineStyle(ready?1:2,ready?color:0x59666a,1);
      g.beginFill(ready?color:0x26343b,ready?.22:1);
      g.drawRoundedRect(x+12,yy,w-24,12,5);g.endFill();
      const fill=Math.min(1,Math.max(0,value/max))*(w-28);
      if(fill>0){g.lineStyle(0);g.beginFill(color);g.drawRoundedRect(x+14,yy+2,fill,8,3);g.endFill();}
    }
    label(0,'Parry '+Number(par.toFixed(2))+'/'+Number(parMax.toFixed(2)),x+w/2,y+17,0xffdc62);
    meter(y+32,par,parMax,0xf5c84b,parReady);
    label(1,'Speed '+Number(remainder.toFixed(2))+'/'+Number(speedMax.toFixed(2)),x+w/2,y+65,0xff7777);
    meter(y+80,remainder,speedMax,0xe65050,extra>0);
    label(2,'x'+extra,x+w/2,y+112);
    label(3,'Extra Charges',x+w/2,y+138);
    const state=v.get('BattleState').getAsString();
    const modal=v.get('CombatSettingsOpen').getAsBoolean()||v.get('BossPopOpen').getAsBoolean();
    const insanity=VaultarisBuffs.insanity(scene);
    const desperateActive=!!state&&!['BattleSetup','PlayerDefeated','EncounterVictory','MutualDraw','OutcomeCheck'].includes(state)&&(hero.getVariables().get('Energy').getAsNumber()<=0||insanity)&&!modal;
    const desperate=desperateActive&&state==='PlayerPlanning'&&!v.get('ActionCommitted').getAsBoolean();
    const forced=hero.getVariables().get('ChargeActive').getAsBoolean()&&hero.getVariables().get('ChargeClass').getAsString()==='Unstoppable';
    const by=y+172,bh=40;
    labels[4].visible=labels[5].visible=labels[6].visible=false;
    const details=VaultarisBuffs.details(scene);labels[7].visible=false;
    if(details.length&&!modal){
      const dy=y+(desperateActive?270:172),dh=32*details.length+16;
      box(x-85,dy,w+85,dh,0x14282e);
      label(7,details.join('\n'),x+(w-85)/2,dy+dh/2,0xffdc83);
      labels[7].style.fontSize=18;labels[7].style.align='center';
    }
    if(desperateActive){
      box(x,by,w,bh,0x622c32,0xd65c59);label(4,'Surrender',x+w/2,by+bh/2);
      if(desperate&&!forced){box(x,by+48,w,bh,0x183b43,0x70b9c2);label(5,insanity?'Insanity active':'Desperate action',x+w/2,by+48+bh/2);}
    }
    const im=scene.getGame().getInputManager();
    const down=im.isMouseButtonPressed(gdjs.InputManager.MOUSE_LEFT_BUTTON);
    const p=[im.getMouseX(),im.getMouseY()];ui.convertCoords(p[0],p[1],0,p);
    hud.prompt.visible=false;
    if(hud.confirm){
      // Keep battle input paused until the dialog click has been released.
      const mw=Math.min(600,W-32),mh=260,mx=left+(W-mw)/2,my=top+(H-mh)/2;
      g.lineStyle(0);g.beginFill(0x071014,.72);g.drawRect(left,top,W,H);g.endFill();
      box(mx,my,mw,mh,0x14282e,0xb99a59);
      label(4,'Surrender?',mx+mw/2,my+35,0xffdc83);
      labels[5].visible=false;labels[6].visible=false;
      hud.prompt.text=hud.line;hud.prompt.style.wordWrapWidth=mw-48;
      hud.prompt.position.set(mx+mw/2,my+105);hud.prompt.visible=true;
      const bw=(mw-64)/2,by2=my+194,bh2=44,bx1=mx+24,bx2=bx1+bw+16;
      box(bx1,by2,bw,bh2,0x622c32,0xd65c59);label(5,'Yes, surrender',bx1+bw/2,by2+bh2/2);
      box(bx2,by2,bw,bh2,0x183b43,0x70b9c2);label(6,'No, keep fighting',bx2+bw/2,by2+bh2/2);
      if(down&&!hud.down&&p[1]>=by2&&p[1]<=by2+bh2){
        const yes=p[0]>=bx1&&p[0]<=bx1+bw,no=p[0]>=bx2&&p[0]<=bx2+bw;
        if(yes||no){
          hud.confirm=false;hud.releaseBlock=true;
          if(yes){
            gv.get('EncounterResult').setString('defeat');
            v.get('BattleState').setString('PlayerDefeated');
            v.get('ActionCommitted').setBoolean(false);
          }
        }
      }
      hud.down=down;return true;
    }
    if(hud.releaseBlock){
      hud.down=down;
      if(!down)hud.releaseBlock=false;
      return true;
    }
    if(desperateActive&&down&&!hud.down){
      if(p[0]>=x&&p[0]<=x+w){
        if(p[1]>=by&&p[1]<=by+bh){
          hud.confirm=true;
          hud.line=surrenderLines[Math.floor(Math.random()*surrenderLines.length)];
        }else if(desperate&&!forced&&p[1]>=by+48&&p[1]<=by+48+bh)scene.__vaDesperateGo=true;
      }
    }
    if(!desperate)scene.__vaDesperateGo=false;
    hud.down=down;
    return hud.confirm;
  }
  return {update,settings,defeat};
})();
