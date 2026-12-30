// Milestone guidance and unlocks share the saved tutorial progress.
globalThis.VaultarisLearning=(()=>{
  function completed(v,n){
    const a=v.get('LevelProgression');
    for(let i=0;i<a.getChildrenCount();i++){
      const r=a.getChildAt(i);
      if(r.hasChild('LevelId')&&r.getChild('LevelId').getAsString()==='level_'+n)
        return r.hasChild('BossDefeated')&&r.getChild('BossDefeated').getAsBoolean();
    }
    return false;
  }
  const skillsUnlocked=v=>completed(v,12);
  const flags=v=>v.get('TutorialProgress');
  const seen=(v,k)=>flags(v).hasChild('shared_va_'+k)&&
    flags(v).getChild('shared_va_'+k).getChild('Done').getAsNumber()>0;
  function mark(scene,k){
    const v=scene.getGame().getVariables(),p=flags(v);
    p.getChild('shared_va_'+k).getChild('Done').setNumber(1);
    p.getChild('shared_va_'+k).getChild('Seen').setNumber(1);
    try{
      const storage=gdjs.evtTools.storage;
      storage.loadJSONFileFromStorage('DarkTacticalSave');
      const h=new gdjs.Variable();
      if(storage.elementExistsInJSONFile('DarkTacticalSave','dark_tactical_save_1')){
        storage.readStringFromJSONFile('DarkTacticalSave','dark_tactical_save_1',scene,h);
        const data=JSON.parse(h.getAsString());
        if(data&&data.Version===1){
          data.TutorialProgress=p.toJSObject();
          storage.writeStringInJSONFile('DarkTacticalSave','dark_tactical_save_1',JSON.stringify(data));
        }
      }
      storage.unloadJSONFileFromStorage('DarkTacticalSave');
    }catch(e){}
  }
  const pages={
    auto3:[
      ['Veteran Guide','Auto-Battle is the toggle at the top left. Once you have defeated an enemy type three times, turning it on lets you automatically defeat that type when it triggers. You can switch it off whenever you like.'],
      ['Veteran Guide','Some enemy skills need unusual conditions. Try different distances, positions and actions before finishing a fight. A hidden behavior may only appear when the situation is just right.'],
      ['Veteran Guide','Each newly discovered behavior adds 1 Insight EXP. Every 15 EXP earns an Insight Point. Check the Almanac for discoveries, and experiment to uncover the rest.']
    ],
    checkpoint:[
      ['Veteran Guide','That flag is a checkpoint. Step onto its tile to make it your active return point. You can have only one active checkpoint at a time.'],
      ['Veteran Guide','A new checkpoint puts the old one out. If you fall, choose Respawn from latest checkpoint to return to the one you last activated, even if another flag is closer. Before your first flag, you return to the map entrance.']
    ],
    route2:[['Veteran Guide','Level 2 is yours. Return to the Character Menu with me. There is more to your progress than a longer list of bruises.']],
    menu2:[
      ['Veteran Guide','In the Character Menu, open Insight & Status. Status Points come from leveling up. Spend them on Agility, Speed or Parry, then return whenever you earn more.'],
      ['Veteran Guide','Insight records what you learn about enemies in the Almanac. Insight EXP fills the meter. Each full meter grants Insight Points, which can buy Skillstones later.'],
      ['Veteran Guide','Use Back to return to the Character Menu. Explore opens the level list. In Adventure, Settings also takes you back here. One step at a time.']
    ],
    battle3:[
      ['Veteran Guide','Watch the gauges beside the battlefield. Parry and Speed compare your stats with the enemy’s. The difference can build a charge over successive turns.'],
      ['Veteran Guide','When your Parry is higher, its advantage fills the yellow gauge. A full gauge can deflect an incoming hit. It empties when the parry is used. The Bully gets 1.3 times their Parry.'],
      ['Veteran Guide','When your Speed is higher, the difference fills the red gauge. Each full gauge banks an Extra Attack. Leftover Speed carries into the next charge. The x number shows your banked attacks.']
    ],
    route12:[['Deckhand','You beat the boss on the decks. Head back to the Character Menu. Skill Manager is open now, and I can show you where everything lives.']],
    menu12:[
      ['Deckhand','Open Skill Manager from the Character Menu. Skill 1 and Skill 2 hold your learned skills. Select an unequipped learned skill, choose Equip, then pick a slot and confirm.'],
      ['Deckhand','Visit Skillstones in Skill Manager. Choose a category and buy a stone with Insight Points. It breaks on purchase and puts one unused skill in Inventory. No hammer required.'],
      ['Deckhand','Open Inventory and select an unused skill. Choose Learn Skill if you have not learned it for this hero. Confirm to consume it and add it to your learned skills. A duplicate can be used for a Limit Break when ready.'],
      ['Deckhand','Unused skills can also be combined through Combine Skills. Follow the requirements shown there. It gets complicated, I know. Start with learning and equipping. Go slowly.']
    ]
  };
  function show(scene,key){
    if(scene.__learning)return true;
    const v=scene.getGame().getVariables();
    if(!v.get('TutorialEnabled').getAsBoolean()||seen(v,key))return false;
    scene.__learning={key,index:0,held:true,root:null};return true;
  }
  function beforeBattle(scene){
    if(scene.__learning)return render(scene);
    const v=scene.getGame().getVariables(),s=scene.getVariables();
    if(s.get('TutModalOpen').getAsBoolean())return false;
    if(v.get('SnapMapId').getAsString()==='map_8e_03'&&s.get('BattleState').getAsString()==='PlayerPlanning'
      &&show(scene,'battle3'))return render(scene);
    return false;
  }
  function checkpoint(scene){
    const v=scene.getGame().getVariables(),s=scene.getVariables();
    if(scene.__learning)return render(scene);
    const map=s.get('AdvLoadedMapId').getAsString();
    const woodland=/^map_8e_(\d\d)$/.exec(map);
    if(woodland ? Number(woodland[1])<2 : !/^(level_11_tutorial|waterdeck_\d+)$/.test(map))return false;
    if(!s.get('AdvMapLoaded').getAsBoolean()||!v.get('TutorialEnabled').getAsBoolean()||
       v.get('EncounterActive').getAsBoolean())return false;
    for(const k of ['AdvCombatActive','AdvEncounterPending','AdvSignalFresh','RevealActive',
      'AdvSettingsOpen','NpcDialogueOpen','TutModalOpen','TutActive'])
      if(s.get(k).getAsBoolean())return false;
    if(s.get('FightTargetKey').getAsString())return false;
    // Let any newly alerted enemy take priority, including an automatic encounter.
    const enemies=['EnemyGoblin','EnemyBird','EnemyBear','EnemyBrambleback','EnemySporeling',
      'EnemyTrapper','EnemySovereign','EnemyMireledger','EnemyHushmoth','EnemyGallowskite',
      'EnemyGrudgedoor','EnemyBristlebox','EnemySoggyoracle','EnemyChandelier',
      'EnemyVerdict','EnemyUsher','EnemyHusk','EnemyBatch4'];
    const alert=new Set(['Alerted','Awakened','AmbushReady','EncounterReady','Guarded','Combat']);
    for(const name of enemies)for(const o of scene.getObjects(name))
      if(alert.has(o.getVariables().get('State').getAsString()))return false;
    if(map==='map_8e_03'&&!seen(v,'auto3'))return show(scene,'auto3')&&render(scene);
    if(seen(v,'checkpoint'))return false;
    const x=s.get('AdvGX').getAsNumber(),y=s.get('AdvGY').getAsNumber();
    for(const cp of scene.getObjects('Checkpoint')){
      const tile=s.get('AdvTile').getAsNumber()||96;
      const cx=Math.round(cp.getX()/tile),cy=Math.round(cp.getY()/tile);
      if(Math.abs(cx-x)+Math.abs(cy-y)<=5&&show(scene,'checkpoint'))return render(scene);
    }
    return false;
  }
  function afterBattle(scene){
    const v=scene.getGame().getVariables(),s=scene.getVariables();
    if(s.get('BattleState').getAsString()!=='EncounterVictory'||!v.get('SnapEnemyId').getAsString().startsWith('boss_'))return;
    const map=v.get('SnapMapId').getAsString();
    if(map==='map_8e_02')show(scene,'route2');
    if(map==='waterdeck_12')show(scene,'route12');
  }
  function menu(scene){
    if(!scene.__learning){
      const v=scene.getGame().getVariables();
      if(seen(v,'route2')&&!seen(v,'menu2'))show(scene,'menu2');
      else if(seen(v,'route12')&&!seen(v,'menu12'))show(scene,'menu12');
    }
    return scene.__learning?render(scene):false;
  }
  function menuLock(scene){
    const locked=!skillsUnlocked(scene.getGame().getVariables());
    const label=scene.getObjects('BtnSkills')[0];
    if(label){
      label.setOpacity(locked?100:255);
      label.getBehavior('Text').setText(locked?'Skill Manager (Locked)':'Skill Manager');
    }
    for(const o of [...scene.getObjects('long_button'),...scene.getObjects('short_button')])
      if(o.getVariables().get('Target').getAsString()==='BtnSkills')o.setOpacity(locked?100:255);
  }
  function render(scene){
    const st=scene.__learning;if(!st)return false;
    if((st.key.startsWith('route')||st.key==='battle3')&&scene.getName()==='Battle'){
      // Tutorial text must remain above all native combat controls.
      st.hidden ||= new Map();
      for(const n of ['BtnMelee','BtnRanged','BtnSkill','BtnBuff','BtnConfirmMove',
        'BtnMeleeBg','BtnRangedBg','BtnSkillBg','BtnBuffBg','BtnCancelCharge',
        'long_button','short_button'])
        for(const o of scene.getObjects(n)){
          if(!st.hidden.has(o))st.hidden.set(o,o.isHidden());
          o.hide(true);
        }
      if(st.key.startsWith('route')&&scene.__vaCombatHud)scene.__vaCombatHud.root.visible=false;
    }
    const ui=scene.getLayer('UI'),W=ui.getCameraWidth(),H=ui.getCameraHeight();
    const L=ui.getCameraX()-W/2,T=ui.getCameraY()-H/2;
    const layer=ui.getRendererObject();
    if(!st.root){
      st.root=new PIXI.Container();st.root.zIndex=100000;layer.addChild(st.root);
      st.shapes=new PIXI.Graphics();st.root.addChild(st.shapes);
      st.portrait=new PIXI.Sprite();st.root.addChild(st.portrait);
      const make=()=>{const t=new PIXI.Text('',{fontFamily:'VaultarisPixel, Georgia, serif',fill:0xf5e5bf});st.root.addChild(t);return t;};
      st.title=make();st.body=make();st.button=make();st.button.anchor.set(.5);
    }
    const [speaker,body]=pages[st.key][st.index];
    const pw=Math.min(W-24,1000),ph=Math.min(H-24,310),x=L+(W-pw)/2,y=T+H-ph-12;
    const pad=Math.min(24,pw*.035),portraitW=pw>550?Math.min(145,ph*.55):0;
    const tx=x+pad+(portraitW?portraitW+pad:0),tw=x+pw-pad-tx;
    const g=st.shapes;g.clear();
    const target=st.key==='auto3'&&st.index===0?scene.getObjects('AutoBattleBg')[0]:null;
    g.beginFill(0x081217,.65);
    if(target){
      const x=target.getX()-4,y=target.getY()-4,w=target.getWidth()+8,h=target.getHeight()+8;
      g.drawRect(L,T,W,Math.max(0,y-T));g.drawRect(L,y,Math.max(0,x-L),h);
      g.drawRect(x+w,y,Math.max(0,L+W-x-w),h);g.drawRect(L,y+h,W,Math.max(0,T+H-y-h));
      g.endFill();g.lineStyle(3,0xf3ca69,1);g.drawRoundedRect(x,y,w,h,5);
    }else {g.drawRect(L,T,W,H);g.endFill();}
    g.lineStyle(3,0xc5a565,1);g.beginFill(0x173039,.99);g.drawRoundedRect(x,y,pw,ph,8);g.endFill();
    const bw=Math.min(180,pw*.42),bh=Math.min(44,ph*.19),bx=x+pw-pad-bw,by=y+ph-pad-bh;
    g.lineStyle(2,0xc5a565,1);g.beginFill(0x28515a,1);g.drawRoundedRect(bx,by,bw,bh,5);g.endFill();
    const font=Math.max(16,Math.min(28,ph*.092));
    st.title.text=speaker;st.title.style.fontSize=font;st.title.style.fill=0xe9c479;st.title.position.set(tx,y+pad*.65);
    st.body.text=body;st.body.style.fontSize=font;st.body.style.wordWrap=true;st.body.style.wordWrapWidth=tw;
    st.body.style.fill=0xf5e5bf;st.body.position.set(tx,y+pad*.65+font*1.45);
    st.button.text=st.index<pages[st.key].length-1?'Next >':(st.key.startsWith('route')?'Character Menu':'Done');
    st.button.style.fontSize=Math.min(font,bw/8);st.button.position.set(bx+bw/2,by+bh/2);
    const deck=speaker==='Deckhand';
    const resource=deck?'assets/vaultaris-npc/Deckhand_Idle_01.png':
      'assets/TutorialPortraits/veteran.png';
    st.portrait.visible=!!portraitW&&!!resource;
    if(resource&&st.art!==resource){
      st.art=resource;st.portrait.texture=PIXI.Texture.from(resource);
    }
    if(st.portrait.visible){
      const tex=st.portrait.texture;
      if(tex.width&&tex.height){const scale=Math.min(portraitW/tex.width,(ph-bh-pad*3)/tex.height);
        st.portrait.scale.set(scale);st.portrait.position.set(x+pad,y+pad);}
    }
    const im=scene.getGame().getInputManager(),down=im.isMouseButtonPressed(0)||
      (im.getAllTouchIdentifiers()||[]).some(id=>id!==1);
    const p=[im.getMouseX(),im.getMouseY()];ui.convertCoords(p[0],p[1],0,p);
    const hit=p[0]>=bx&&p[0]<=bx+bw&&p[1]>=by&&p[1]<=by+bh;
    const key=im.isKeyPressed(13)||im.isKeyPressed(32);
    if(!down&&!key)st.held=false;
    if(!st.held&&(key||(down&&hit))){
      st.held=true;st.index++;
      if(st.index>=pages[st.key].length){
        const route=st.key.startsWith('route');mark(scene,st.key);
        if(!route&&st.hidden)for(const [o,hidden] of st.hidden)o.hide(hidden);
        layer.removeChild(st.root);st.root.destroy({children:true,texture:false,baseTexture:false});
        scene.__learning=null;
        if(route){
          VaultarisMapReturn.fresh(scene.getGame());
          scene.getGame().getSceneStack().replace('CharacterMenu',false);
        }
        return true;
      }
    }
    return true;
  }
  return {completed,skillsUnlocked,beforeBattle,afterBattle,checkpoint,menu,menuLock,render,seen,mark};
})();
