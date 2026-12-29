/* Transparent, eight-frame combat animation strips. Textures are loaded only when used. */
globalThis.VaultarisAnimatedArt=(()=>{
  const cache=new Map();
  const heroIds={hero_bully:'bully',hero_hobbyist:'hobbyist',hero_grimoire_reader:'grimoirereader'};
  function strip(group,id,row){
    const key=group+'/'+id+'/'+row;
    if(!cache.has(key)){
      const tx=[];
      for(let i=0;i<8;i++){
        const n=String(row*8+i).padStart(2,'0');
        tx.push(PIXI.Texture.from('assets/'+group+'/'+id+'/frame-'+n+'.png'));
      }
      cache.set(key,tx);
    }
    const tx=cache.get(key);
    return tx.every(t=>t&&t.valid)?tx:null;
  }
  function frame(scene,key,phase){
    const now=performance.now();
    scene.__artClocks ||= new Map();
    let clock=scene.__artClocks.get(key);
    if(!clock||clock.phase!==phase){clock={phase,start:now};scene.__artClocks.set(key,clock);}
    const dt=Math.max(0,now-clock.start);
    if(phase==='windup'||phase==='tell')return Math.min(2,Math.floor(dt/105));
    if(phase==='strike')return Math.min(6,3+Math.floor(dt/100));
    if(phase==='move')return Math.min(7,Math.floor(dt/75));
    return 7;
  }
  function place(sp,o,flip=false){
    const x=o.getX(),y=o.getY(),w=o.getWidth(),h=o.getHeight();
    sp.anchor.set(flip?1:0,0);sp.scale.set((flip?-1:1)*w/sp.texture.width,h/sp.texture.height);
    sp.position.set(flip?x+w:x,y);
  }
  function direction(dx,dy){
    if(Math.abs(dx)+Math.abs(dy)<0.01)return {row:0,flip:false};
    if(Math.abs(dx)>=Math.abs(dy))return {row:3,flip:dx<0};
    return {row:dy>0?1:2,flip:false};
  }
  function motion(scene,o,id,dx,dy){
    scene.__motionPositions ||= new Map();
    const key=o.getUniqueId(),now=performance.now(),x=o.getX(),y=o.getY();
    let p=scene.__motionPositions.get(key);
    if(!p){p={x,y,last:0,dir:direction(0,0)};scene.__motionPositions.set(key,p);}
    const mx=dx??(x-p.x),my=dy??(y-p.y);
    if(Math.abs(mx)+Math.abs(my)>0.01){p.dir=direction(mx,my);p.last=now;}
    p.x=x;p.y=y;
    const dir=now-p.last<120?p.dir:direction(0,0);
    const tx=strip('Locomotion',id,dir.row);
    if(!tx)return null;
    return {texture:tx[Math.floor(now/(dir.row?85:150))%8],flip:dir.flip};
  }
  function heroMotion(scene,battle){
    const o=scene.getObjects(battle?'HeroToken':'Adventurer')[0];
    const gv=scene.getGame().getVariables(),id=heroIds[gv.get('SelectedHeroId').getAsString()];
    let sp=scene.__heroMotionArt;
    if(!o||!id||(battle&&scene.__heroHidden===o)){
      if(sp)sp.visible=false;
      if(scene.__heroMotionHidden&&scene.__heroMotionHidden!==scene.__heroHidden)scene.__heroMotionHidden.setOpacity(255);
      scene.__heroMotionHidden=null;return;
    }
    let dx,dy;
    if(!battle){
      const v=scene.getVariables();
      if(v.get('AdvMoving').getAsBoolean()){
        dx=v.get('AdvToX').getAsNumber()-o.getX();dy=v.get('AdvToY').getAsNumber()-o.getY();
      }
    }
    const m=motion(scene,o,id,dx,dy);
    if(!m){if(sp)sp.visible=false;if(scene.__heroMotionHidden===o){o.setOpacity(255);scene.__heroMotionHidden=null;}return;}
    if(scene.__heroMotionHidden&&scene.__heroMotionHidden!==o)scene.__heroMotionHidden.setOpacity(255);
    if(!sp){sp=new PIXI.Sprite(m.texture);sp.zIndex=9001;scene.getLayer('').getRendererObject().addChild(sp);scene.__heroMotionArt=sp;}
    sp.texture=m.texture;sp.visible=true;place(sp,o,m.flip);scene.__heroMotionHidden=o;o.setOpacity(0);
  }
  function hero(scene){
    const sv=scene.getVariables(),gv=scene.getGame().getVariables(),o=scene.getObjects('HeroToken')[0];
    const state=sv.get('BattleState').getAsString(),phase=sv.get('PresPhase').getAsString();
    const id=heroIds[gv.get('SelectedHeroId').getAsString()];
    const active=o&&id&&((state==='PresAttack'&&sv.get('CommittedAttackId').getAsString()!=='')||state==='AttackResolution');
    let sp=scene.__heroAttackArt;
    if(!active){
      if(sp)sp.visible=false;
      if(scene.__heroHidden){scene.__heroHidden.setOpacity(255);scene.__heroHidden=null;}
      return;
    }
    const attack=sv.get('CommittedAttackId').getAsString(),weapon=sv.get('ResolvedWeaponId').getAsString()||gv.get('EquippedWeaponId').getAsString();
    const spell=/spell|summon|grimoire|cornerstone|magic|cast|rune|book/i.test(attack)||weapon==='grimoire'&&[weapon,'melee_strike','ranged_shot'].includes(attack);
    const ranged=/shot|throw|stone|bow|sling/i.test(attack)||(['stone','hunting_bow'].includes(weapon)&&attack===weapon);
    const row=spell?3:ranged?2:weapon==='unarmed'||attack==='skill_shin_kick'||attack==='skill_sucker_punch'?1:0;
    const tx=strip('HeroAttacks',id,row);
    if(!tx)return;
    if(!sp){sp=new PIXI.Sprite(tx[0]);sp.zIndex=9001;scene.getLayer('').getRendererObject().addChild(sp);scene.__heroAttackArt=sp;}
    const index=frame(scene,'hero-'+id+'-'+row,state==='AttackResolution'?'recover':phase);
    sp.texture=tx[index];sp.visible=true;
    const dir=sv.get('CommittedAttackDir').getAsString();place(sp,o,dir==='Left');
    if(scene.__heroHidden&&scene.__heroHidden!==o)scene.__heroHidden.setOpacity(255);
    scene.__heroHidden=o;o.setOpacity(0);
  }
  function boss(scene,o,id){
    const sv=scene.getVariables(),state=sv.get('BattleState').getAsString(),phase=sv.get('PresPhase').getAsString();
    if(!['RevealIntents','PresAttack','AttackResolution'].includes(state))return null;
    if(state==='RevealIntents'&&sv.get('EnemyActionType').getAsString()==='Move')return null;
    let row=Math.round(sv.get('Boss6Index').getAsNumber());
    if(state==='PresMove'&&sv.get('EnemyActionType').getAsString()==='Move')row=3;
    if(row<0||row>4)return null;
    const tx=strip('BossAttacks',id.slice(5),row);if(!tx)return null;
    const stage=state==='PresMove'?'move':state==='RevealIntents'?'tell':state==='AttackResolution'?'recover':phase;
    return tx[frame(scene,'boss-'+id+'-'+row,stage)];
  }
  return {strip,place,hero,boss,direction,motion,heroMotion};
})();
