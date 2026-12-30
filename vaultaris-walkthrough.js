/* Optional, action-by-action menu lessons. No points or skills are spent by the guide. */
globalThis.VaultarisWalkthrough=(()=>{
  const status=[
    ['CharacterMenu','BtnInsight','Click Insight & Status to open it.','openStatus'],
    ['InsightStatus','TitleText','Insight records discoveries in the Almanac. Status is where you spend points earned by leveling up.'],
    ['InsightStatus','NameText','This profile shows your hero and current level.'],
    ['InsightStatus','ExpText','Insight EXP fills the meter. A full meter awards Insight Points for Skillstones.'],
    ['InsightStatus','BtnHoneAgility','Agility helps determine who acts first. Use + Agility to stage a point.'],
    ['InsightStatus','BtnHoneSpeed','Speed builds the extra attack gauge when your Speed exceeds the enemy’s.'],
    ['InsightStatus','BtnHoneParry','Parry builds the deflection gauge when your Parry exceeds the enemy’s.'],
    ['InsightStatus','BtnHoneConfirm','Confirm saves staged status changes. Revert discards them. You do not need to spend a point now.'],
    ['InsightStatus','BtnBack','Click Back to return to Character Menu.','finish']
  ];
  const skills=[
    ['CharacterMenu','BtnSkills','Click Skill Manager to open it.','openSkills'],
    ['SkillManager','TitleText','Skill Manager lets you inspect and equip learned skills. You can explore freely after this guide.'],
    ['SkillManager','SlotSkill1','Skill 1 and Skill 2 hold your equipped skills. Select a learned skill, choose Equip, then choose a slot.'],
    ['SkillManager','SlotBuff','Buffs have their own slot. Equip a learned buff here when you want its effect.'],
    ['SkillManager','DrawerHandle','Learned Skills lists the skills available to equip. Equipped entries are dimmed.'],
    ['SkillManager','BtnInventory','Click Inventory to see unused skills.','inventory'],
    ['SkillManager','SmPanel','Select an unused skill in Inventory to see its details. Learn Skill consumes it and adds it to your learned list. Duplicates may be used for a Limit Break.'],
    ['SkillManager','BtnMarket','Click Skillstones to visit the market.','market'],
    ['SkillManager','SmPanel','Choose a category and buy a Skillstone with Insight Points. It breaks immediately and puts its skill in Inventory. No purchase is required for this lesson.'],
    ['SkillManager','BtnBack','Click Back to return to the skill list.','browser'],
    ['SkillManager','SlotSkill2','Select a slot to inspect or replace its skill. Choose Equip on an unequipped learned skill, then confirm the slot. Buffs use the Buff slot.'],
    ['SkillManager','BtnBack','Click Back to return to Character Menu.','finish']
  ];
  const sessions=new WeakMap();
  function start(game){
    const v=game.getVariables();
    if(!v.get('TutorialEnabled').getAsBoolean())return null;
    if(VaultarisLearning.seen(v,'route2')&&!VaultarisLearning.seen(v,'menu2'))
      return {key:'menu2',steps:status,i:0,held:true,dirty:true};
    if(VaultarisLearning.seen(v,'route12')&&!VaultarisLearning.seen(v,'menu12'))
      return {key:'menu12',steps:skills,i:0,held:true,dirty:true};
    return null;
  }
  function bounds(scene,name,ui){
    const objects=scene.getObjects(name);
    let o=objects.find(x=>!x.isHidden());
    for(const n of ['long_button','short_button']){
      const bg=scene.getObjects(n).find(x=>!x.isHidden()&&x.getVariables().get('Target').getAsString()===name);
      if(bg){o=bg;break;}
    }
    if(!o)return null;
    const x=o.getX(),y=o.getY(),w=o.getWidth(),h=o.getHeight();
    return w>0&&h>0?{x,y,w,h}:null;
  }
  function navigate(scene,s,action){
    const stack=scene.getGame().getSceneStack(),v=scene.getVariables();
    if(action==='openStatus'){stack.replace('InsightStatus',false);return;}
    if(action==='openSkills'){stack.replace('SkillManager',false);return;}
    if(action==='inventory'||action==='market'||action==='browser'){
      v.get('SmPanelMode').setString(action==='inventory'?'inventory':action==='market'?'stones':'browser');
      v.get('SmDrawerOpen').setBoolean(true);s.dirty=true;return;
    }
    if(action==='finish'){
      VaultarisLearning.mark(scene,s.key);sessions.delete(scene.getGame());
      stack.replace('CharacterMenu',false);
    }
  }
  function run(scene,step){
    const game=scene.getGame(),name=scene.getName();
    let s=sessions.get(game);
    if(!s&&name==='CharacterMenu'){s=start(game);if(s)sessions.set(game,s);}
    if(!s){step();return;}
    const current=s.steps[s.i];
    if(!current||current[0]!==name){step();return;}
    if(s.dirty){step();s.dirty=false;}
    const ui=scene.getLayer('UI'),W=ui.getCameraWidth(),H=ui.getCameraHeight(),
      L=ui.getCameraX()-W/2,T=ui.getCameraY()-H/2,layer=ui.getRendererObject();
    let art=scene.__walkthroughArt;
    if(!art){
      const root=new PIXI.Container();root.zIndex=100001;layer.addChild(root);
      const g=new PIXI.Graphics();root.addChild(g);
      const text=(size,color)=>{const t=new PIXI.Text('',{fontFamily:'VaultarisPixel, Georgia, serif',fontSize:size,fill:color});root.addChild(t);return t;};
      art=scene.__walkthroughArt={root,g,title:text(22,0xe9c479),body:text(20,0xf5e5bf),
        next:text(20,0xf5e5bf),skip:text(18,0xe9c479)};
    }
    const [,,body,action]=current;
    const r=bounds(scene,current[1],ui);
    const pad=12,focus=r?{x:Math.max(L,r.x-5),y:Math.max(T,r.y-5),
      w:Math.min(L+W,r.x+r.w+5)-Math.max(L,r.x-5),
      h:Math.min(T+H,r.y+r.h+5)-Math.max(T,r.y-5)}:null;
    const g=art.g;g.clear();g.beginFill(0x081217,.68);
    if(focus&&focus.w>0&&focus.h>0){
      const {x,y,w,h}=focus;
      g.drawRect(L,T,W,Math.max(0,y-T));g.drawRect(L,y,Math.max(0,x-L),h);
      g.drawRect(x+w,y,Math.max(0,L+W-x-w),h);g.drawRect(L,y+h,W,Math.max(0,T+H-y-h));
      g.endFill();g.lineStyle(3,0xf3ca69,1);g.drawRoundedRect(x,y,w,h,5);
    }else{g.drawRect(L,T,W,H);g.endFill();}
    const pw=Math.min(700,W-24),ph=Math.min(170,H*.32),x=L+(W-pw)/2;
    const y=focus&&focus.y+focus.h>T+H-ph-20?T+12:T+H-ph-12;
    g.lineStyle(2,0xc5a565,1);g.beginFill(0x173039,1);g.drawRoundedRect(x,y,pw,ph,8);g.endFill();
    const font=Math.max(14,Math.min(22,ph*.15));
    art.title.text=(s.key==='menu2'?'Veteran Guide':'Deckhand')+'  '+(s.i+1)+' / '+s.steps.length;
    art.title.style.fontSize=font;art.title.position.set(x+pad,y+8);
    art.body.text=body;art.body.style.fontSize=font;art.body.style.wordWrap=true;
    art.body.style.wordWrapWidth=pw-2*pad;art.body.position.set(x+pad,y+font+14);
    const bw=Math.min(115,pw*.26),bh=Math.min(34,ph*.24),by=y+ph-bh-6,bx=x+pw-bw-pad;
    const sx=x+pad;
    for(const b of (action?[sx]:[bx,sx])){g.lineStyle(1,0xc5a565,1);g.beginFill(0x28515a,1);g.drawRoundedRect(b,by,bw,bh,4);g.endFill();}
    art.next.text=action?'Click target':'Next >';art.next.visible=!action;
    art.next.style.fontSize=font*.85;art.next.position.set(bx+5,by+3);
    art.skip.text='Skip guide';art.skip.style.fontSize=font*.8;art.skip.position.set(sx+5,by+3);
    const im=game.getInputManager(),touch=(im.getAllTouchIdentifiers()||[]).find(t=>t!==1);
    const down=touch!==undefined||im.isMouseButtonPressed(0);
    const p=touch!==undefined?[im.getTouchX(touch),im.getTouchY(touch)]:[im.getMouseX(),im.getMouseY()];
    ui.convertCoords(p[0],p[1],0,p);
    const inBox=(a,b,w,h)=>p[0]>=a&&p[0]<=a+w&&p[1]>=b&&p[1]<=b+h;
    const hit=()=>inBox(sx,by,bw,bh)?'skip':
      (action?focus&&inBox(focus.x,focus.y,focus.w,focus.h):inBox(bx,by,bw,bh))?'advance':null;
    if(down&&!s.held){s.held=true;s.press=hit();}
    if(!down&&s.held){
      const released=s.press&&s.press===hit()?s.press:null;
      s.held=false;s.press=null;
      if(released==='skip'){
        VaultarisLearning.mark(scene,s.key);sessions.delete(game);
        art.root.destroy({children:true});scene.__walkthroughArt=null;return;
      }
      if(released==='advance'){
        if(action)navigate(scene,s,action);
        if(action!=='finish'){s.i++;s.dirty=true;}
        else {art.root.destroy({children:true});scene.__walkthroughArt=null;}
      }
    }
  }
  return {run};
})();
