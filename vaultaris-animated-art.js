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
    sp.anchor.set(0,0);sp.scale.set((flip?-1:1)*w/sp.texture.width,h/sp.texture.height);
    sp.position.set(flip?x+w:x,y);
  }
  function direction(dx,dy){
    if(Math.abs(dx)+Math.abs(dy)<0.01)return {row:0,flip:false};
    if(Math.abs(dx)>=Math.abs(dy))return {row:3,flip:dx<0};
    return {row:dy>0?1:2,flip:false};
  }
  function motion(scene,o,id,dx,dy,allowMove=true){
    scene.__motionPositions ||= new Map();
    const key=o.getUniqueId(),now=performance.now(),x=o.getX(),y=o.getY();
    let p=scene.__motionPositions.get(key);
    if(!p){p={x,y,last:0,dir:direction(0,0)};scene.__motionPositions.set(key,p);}
    const mx=dx??(x-p.x),my=dy??(y-p.y);
    if(Math.abs(mx)+Math.abs(my)>0.01){p.dir=direction(mx,my);p.last=now;}
    p.x=x;p.y=y;
    const dir=allowMove&&now-p.last<120?p.dir:direction(0,0);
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
    const moving=!battle||VaultarisActionArt.move(scene,'hero');
    const swing=!battle?adventureSwing(scene,id):null;
    const m=swing||motion(scene,o,id,battle&&!moving?0:dx,battle&&!moving?0:dy,moving);
    if(!m){if(sp)sp.visible=false;if(scene.__heroMotionHidden===o){o.setOpacity(255);scene.__heroMotionHidden=null;}return;}
    if(scene.__heroMotionHidden&&scene.__heroMotionHidden!==o)scene.__heroMotionHidden.setOpacity(255);
    if(!sp){sp=new PIXI.Sprite(m.texture);sp.zIndex=9001;scene.getLayer('').getRendererObject().addChild(sp);scene.__heroMotionArt=sp;}
    sp.zIndex=battle?9001:o.getZOrder()+.1;
    sp.texture=m.texture;sp.visible=true;place(sp,o,m.flip);
    if(!battle){
      const footing=VaultarisSeaFooting.pose(scene);
      if(footing){
        // Compensate for transparent pixels below the drawn feet.
        const padding=VaultarisSeaFooting.footPadding(m.texture,id);
        sp.y+=o.getHeight()*padding-footing.tile*(footing.lift-.02);
      }
    }
    scene.__heroMotionHidden=o;o.setOpacity(0);
  }
  // One complete swing takes precedence over locomotion. At most one extra
  // swing is queued when several auto-battles resolve in quick succession.
  function queueAdventureAttack(scene,dx,dy){
    const gv=scene.getGame().getVariables(),weapon=gv.get('EquippedWeaponId').getAsString();
    const row=weapon==='grimoire'?3:['stone','hunting_bow','sling'].includes(weapon)?2:weapon==='unarmed'?1:0;
    const next={row,flip:dx<0||(dx===0&&dy<0)};
    const state=scene.__adventureSwing ||= {current:null,next:null};
    if(state.current)state.next=next;
    else state.current={...next,start:null};
  }
  // Each defeated enemy owns its impact. Several kills in one frame must not
  // share the hero's single swing queue or depend on the deleted enemy object.
  function queueImpact(scene,x,y,tile,dx,dy,width=tile*.86){
    const impacts=scene.__adventureImpacts ||= [];
    impacts.push({x,y,width:Number.isFinite(width)&&width>0?width:tile*.86,
      flip:dx<0||(dx===0&&dy<0),start:null,graphic:null});
  }
  function updateImpacts(scene){
    const impacts=scene.__adventureImpacts;
    if(!impacts?.length)return;
    const layer=scene.getLayer('').getRendererObject(),now=performance.now();
    for(let i=impacts.length-1;i>=0;i--){
      const hit=impacts[i];
      if(hit.start===null)hit.start=now;
      const t=Math.max(0,(now-hit.start)/460);
      if(t>=1){
        hit.graphic?.destroy();impacts.splice(i,1);continue;
      }
      if(!hit.graphic){
        hit.graphic=new PIXI.Graphics();hit.graphic.zIndex=9500;layer.addChild(hit.graphic);
      }
      const g=hit.graphic,r=hit.width/2;
      g.clear();g.position.set(hit.x,hit.y);g.scale.x=hit.flip?-1:1;
      // A bright leading edge sweeps across the target, then fades out.
      const angle=-1.05+2.1*Math.min(1,t/.68);
      const fade=t<.68?1:Math.max(0,(1-t)/.32);
      for(const [color,width,alpha] of [[0x352446,12,.65],[0x69e8ff,7,.9],[0xfff5d5,3,1]]){
        g.lineStyle(width*hit.width/96,color,alpha*fade);
        g.moveTo(Math.cos(angle-1.8)*r,Math.sin(angle-1.8)*r);
        g.quadraticCurveTo(Math.cos(angle-.8)*r*1.45,Math.sin(angle-.8)*r*1.45,
          Math.cos(angle)*r,Math.sin(angle)*r);
      }
    }
  }
  function adventureSwing(scene,id){
    const state=scene.__adventureSwing;
    if(!state?.current)return null;
    const now=performance.now();
    let current=state.current;
    const tx=strip('HeroAttacks',id,current.row);
    if(!tx)return null; // Start the clock only once all frames are ready.
    if(current.start===null)current.start=now;
    const frame=Math.floor((now-current.start)/75);
    if(frame>=8){
      state.current=state.next?{...state.next,start:null}:null;
      state.next=null;
      return state.current?adventureSwing(scene,id):null;
    }
    return {texture:tx[Math.max(0,frame)],flip:current.flip};
  }
  function hero(scene){
    const sv=scene.getVariables(),gv=scene.getGame().getVariables(),o=scene.getObjects('HeroToken')[0];
    const state=sv.get('BattleState').getAsString(),phase=sv.get('PresPhase').getAsString();
    const id=heroIds[gv.get('SelectedHeroId').getAsString()];
    const active=o&&id&&VaultarisActionArt.attack(scene,'hero');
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
    if(!VaultarisActionArt.attack(scene,'enemy'))return null;
    let row=Math.round(sv.get('Boss6Index').getAsNumber());
    if(state==='PresMove'&&sv.get('EnemyActionType').getAsString()==='Move')row=3;
    if(row<0||row>4)return null;
    const tx=strip('BossAttacks',id.slice(5),row);if(!tx)return null;
    const stage=state==='PresMove'?'move':state==='RevealIntents'?'tell':state==='AttackResolution'?'recover':phase;
    return tx[frame(scene,'boss-'+id+'-'+row,stage)];
  }
  return {strip,place,hero,boss,direction,motion,heroMotion,queueAdventureAttack,adventureSwing,queueImpact,updateImpacts};
})();
