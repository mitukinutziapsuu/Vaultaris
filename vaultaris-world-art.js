/* Render-only character art. Grid coordinates and collision objects remain authoritative. */
globalThis.VaultarisWorldArt=(()=>{
  const legacy={enemy_bird:'ambushbird',enemy_bear:'bear',enemy_goblin:'goblin',
    enemy_brambleback:'brambleback',warden:'warden',major_warden:'majorwarden',
    enemy_sporeling:'sporeling',spore:'spore',trapper:'trapper',sovereign:'sovereign',
    enemy_chandelier:'chandeliereel',enemy_usher:'hollowusher',enemy_husk:'husk',
    enemy_soggyoracle:'soggyoracle',enemy_verdict:'wanderingverdict',
    enemy_mireledger:'mireledger',enemy_hushmoth:'hushmoth',enemy_gallowskite:'gallowskite',
    enemy_grudgedoor:'grudgedoor',enemy_bristlebox:'bristlebox'};
  const objectNames=['EnemyGoblin','EnemyBird','EnemyBear','EnemyBrambleback','EnemySporeling',
    'EnemyTrapper','EnemySovereign','EnemyMireledger','EnemyHushmoth','EnemyGallowskite',
    'EnemyGrudgedoor','EnemyBristlebox','EnemySoggyoracle','EnemyChandelier','EnemyVerdict',
    'EnemyUsher','EnemyHusk','Spore','SporeToken'];
  const sizes={bear:2,warden:1.55,majorwarden:1.85,brambleback:1.45,sovereign:1.9,
    ambushbird:.95,goblin:1,sporeling:1.15,spore:.45,trapper:1.1,
    chandeliereel:1.25,hollowusher:1.2,husk:1.05,soggyoracle:1.15,
    wanderingverdict:1.1,mireledger:1.1,hushmoth:.9,gallowskite:1.15,grudgedoor:1.4,bristlebox:1.1};
  const cache=new Map();
  function impactBounds(scene,object){
    const sprite=scene.__worldArt?.sprites.get(object.getUniqueId());
    if(sprite?.visible&&sprite.texture?.valid){
      const width=Math.abs(sprite.scale.x)*sprite.texture.width;
      const height=Math.abs(sprite.scale.y)*sprite.texture.height;
      return {x:sprite.x+(sprite.scale.x<0?-width:width)/2,y:sprite.y+height/2,width};
    }
    return {x:object.getX()+object.getWidth()/2,y:object.getY()+object.getHeight()/2,
      width:object.getWidth()};
  }
  function idFor(id){
    if(/^enemy_sea_/.test(id||''))return 'sea_'+id.slice(10);
    if(/^boss_sea_/.test(id||''))return id.slice(5);
    if(/^boss_map_8e_0[1-7]$/.test(id))return 'warden';
    if(/^boss_map_8e_0[89]$/.test(id))return 'trapper';
    if(id==='boss_map_8e_10')return 'sovereign';
    return legacy[id];
  }
  function strip(id,row,dx=0,dy=0,skill=''){
    if(id.startsWith('sea_'))return VaultarisSeaMotion.strip(id,row,skill);
    if(id==='warden'){
      const mode=row===0?'Idle':row===2?'Attack':row===3?'Combat_Ready':
        Math.abs(dx)>=Math.abs(dy)?'Run_Side':dy>0?'Run_Front':'Run_Back';
      const k='original-warden/'+mode;
      if(!cache.has(k)){
        const count={Idle:8,Attack:12,Combat_Ready:11,Run_Side:12,Run_Front:12,Run_Back:12}[mode];
        cache.set(k,Array.from({length:8},(_,i)=>PIXI.Texture.from(
          'assets/WardenOriginal/'+mode+'_'+String(Math.floor(i*count/8)).padStart(2,'0')+'.png')));
      }
      const tx=cache.get(k);return tx.every(t=>t.valid)?tx:null;
    }
    const k=id+'/'+row;
    if(!cache.has(k)){
      const atlas=PIXI.Texture.from('assets/EnemyBehaviorArt/'+id+'.png');
      if(!atlas.valid)return null;
      cache.set(k,Array.from({length:8},(_,i)=>new PIXI.Texture(atlas.baseTexture,
        new PIXI.Rectangle(i*128,row*128,128,128))));
    }
    const tx=cache.get(k);return tx.every(t=>t.valid)?tx:null;
  }
  function update(scene,battle){
    if(!battle)VaultarisAnimatedArt.updateImpacts(scene);
    const layer=scene.getLayer('').getRendererObject(),sv=scene.getVariables(),now=performance.now();
    scene.__worldArt ||= {sprites:new Map(),poses:new Map()};
    const st=scene.__worldArt;
    if(!st.shadow){st.shadow=new PIXI.Graphics();st.shadow.zIndex=battle?8995:3;layer.addChild(st.shadow);}
    const sh=st.shadow;sh.clear();
    const objects=battle?scene.getObjects('EnemyToken'):objectNames.flatMap(n=>scene.getObjects(n));
    if(!battle)objects.push(...scene.getObjects('EnemyBatch4'));
    const alive=new Set(),ts=(battle?sv.get('TileSize'):sv.get('AdvTile')).getAsNumber()||(battle?120:96);
    const ox=battle?sv.get('OriginX').getAsNumber():0,oy=battle?sv.get('OriginY').getAsNumber():0;
    function shadow(cx,bottom,w){
      const rx=w*.38,ry=Math.max(3,w*.085),cy=bottom-ry;
      sh.beginFill(0x13131c,.5);
      for(let y=-ry;y<=ry;y+=4)for(let x=-rx;x<=rx;x+=4){
        if(x*x/(rx*rx)+y*y/(ry*ry)<=1)sh.drawRect(cx+x,cy+y,2.2,2.2);
      }
      sh.endFill();
    }
    function skull(sx,sy,r){
      sh.beginFill(0x201724,.95);sh.drawCircle(sx,sy,r*1.3);sh.endFill();
      sh.beginFill(0xffe8b2,1);sh.drawCircle(sx,sy-r*.15,r*.85);
      sh.drawRect(sx-r*.5,sy+r*.3,r,r*.65);sh.endFill();
      sh.beginFill(0x31243a,1);sh.drawCircle(sx-r*.35,sy-r*.15,r*.22);
      sh.drawCircle(sx+r*.35,sy-r*.15,r*.22);sh.endFill();
    }
    for(const o of objects){
      if(o.isHidden?.())continue;
      const v=o.getVariables(),eid=v.get(battle?'CombatId':'EnemyId').getAsString();
      const id=idFor(eid||(o.getName?.()==='Spore'?'spore':''));
      if(!id){
        // Some newer enemies still use their native GDevelop sprite.
        const defs=scene.getGame().getVariables().get('EnemyDefinitions');
        let elite=!!VaultarisBosses.get(eid)||/^boss_|^major_/i.test(eid);
        if(!elite)for(let i=0;i<defs.getChildrenCount();i++){
          const d=defs.getChildAt(i);
          if(d.hasChild('Id')&&d.getChild('Id').getAsString()===eid){
            const tier=d.hasChild('CamProfile')?d.getChild('CamProfile').getAsString():'';
            elite=tier==='Major'||tier==='Boss';break;
          }
        }
        if(!elite){
          let q=o.__vaNativeSize;
          let x=o.getX(),y=o.getY(),w=o.getWidth(),h=o.getHeight();
          const reset=!q||Math.abs(w-q.w)>.1||Math.abs(h-q.h)>.1;
          if(reset){
            q={w:w*.8,h:h*.8,dx:w*.1,dy:h*.2};
            o.__vaNativeSize=q;
            x+=q.dx;y+=q.dy;o.setWidth(q.w);o.setHeight(q.h);o.setPosition(x,y);
          }else if(Math.abs(x-q.x)>.1||Math.abs(y-q.y)>.1){
            x+=q.dx;y+=q.dy;o.setPosition(x,y);
          }
          q.x=x;q.y=y;
        }
        const w=o.getWidth(),h=o.getHeight(),x=o.getX(),y=o.getY();
        if(battle&&eid){
          const bottom=oy+(v.get('GY').getAsNumber()+1)*ts;
          if(elite)o.setY(bottom-h/2);else if(y+h>bottom)o.setY(bottom-h);
        }
        shadow(x+w/2,y+h,w*.8);
        if(/^boss_|^major_/i.test(eid))skull(x+w*.84,y+h*.12,ts*.10);
        continue;
      }
      const uid=o.getUniqueId();alive.add(uid);
      let p=st.poses.get(uid);
      const x=o.getX(),y=o.getY(),w=o.getWidth(),h=o.getHeight();
      const gx=v.get('GX').getAsNumber(),gy=v.get('GY').getAsNumber();
      if(!p){
        p={x,y,last:0,dx:0,dy:0,offX:x+w/2-(ox+(gx+.5)*ts),
          offY:y+h-(oy+(gy+1)*ts),phase:'',start:now};
        st.poses.set(uid,p);
      }
      const dx=x-p.x,dy=y-p.y;
      if(Math.abs(dx)+Math.abs(dy)>.1){p.dx=dx;p.dy=dy;p.last=now;}
      p.x=x;p.y=y;
      const phase=sv.get('PresPhase').getAsString(),bs=sv.get('BattleState').getAsString();
      const state=v.get('State').getAsString(),attack=battle&&VaultarisActionArt.attack(scene,'enemy');
      const special=battle?bs==='RevealIntents'&&(sv.get('EnemyActionType').getAsString()==='Attack'||
        sv.get('Boss6Pending').getAsBoolean()||sv.get('WdChargePending').getAsBoolean()):
        ['Alerted','AmbushReady','Awakened','Angry','Irritated','Agitated','Combat','Combat_Ready'].includes(state);
      const moving=battle?VaultarisActionArt.move(scene,'enemy')&&now-p.last<120:
        id.startsWith('sea_')?v.get('SeaMoving').getAsBoolean():now-p.last<120,row=attack?2:special?3:moving?1:0;
      let key=String(row),skill=battle&&row!==0?sv.get('EnemyAttackName').getAsString():'';
      let seaPlan=null,seaMode='';
      if(id.startsWith('sea_')){
        const feedback=battle?VaultarisSeaStates.feedback(scene,eid,now):null;
        if(p.seaMode==='attack'&&(bs!=='PresAttack'||phase!=='strike'))
          p.recoverUntil=now+VaultarisSeaStates.durations.recovery;
        seaMode=VaultarisSeaStates.state({
          battle,phase,presentation:bs,action:sv.get('EnemyActionType').getAsString(),
          attackId:sv.get('EnemyAttackId').getAsString(),
          moving:battle?VaultarisActionArt.move(scene,'enemy'):v.get('SeaMoving').getAsBoolean(),
          alerted:special,feedback:feedback?.mode,recovering:now<(p.recoverUntil||0)
        });
        if(seaMode==='attack'||seaMode==='windup')p.recoverUntil=0;
        skill=battle?sv.get('EnemyAttackName').getAsString():'';
        if(seaMode==='attack'&&skill)p.lastSeaAttackSkill=skill;
        if(seaMode==='recovery')skill=p.lastSeaAttackSkill||skill;
        key=seaMode+'/'+skill+(seaMode==='windup'?'/'+bs+'/'+phase:'');
        if(p.phase!==key){p.phase=key;p.start=now;}
        const age=feedback?feedback.age:now-p.start;
        const duration=feedback?.duration||(seaMode==='windup'?
          Math.max(50,sv.get('PresWindupDur').getAsNumber()*1000):seaMode==='recovery'?220:550);
        if(seaMode==='movement'){
          const mx=battle?sv.get('EnemyCommitX').getAsNumber()-sv.get('PresEX0').getAsNumber():
            v.has('SeaFaceX')?v.get('SeaFaceX').getAsNumber():p.dx;
          const my=battle?sv.get('EnemyCommitY').getAsNumber()-sv.get('PresEY0').getAsNumber():
            v.has('SeaFaceY')?v.get('SeaFaceY').getAsNumber():p.dy;
          p.seaFacing=VaultarisSeaStates.direction(mx,my);
        }
        seaPlan=VaultarisSeaStates.plan(id,seaMode,skill,age,now,duration,p.seaFacing);
        p.seaMode=seaMode;
      }else if(p.phase!==key){p.phase=key;p.start=now;}
        const directional=seaMode==='movement'?
          VaultarisSeaDirections.strip(id,p.seaFacing):null;
        const strike=seaMode==='attack'?VaultarisSeaAttacks.strip(id,skill):null;
        const specialStrike=seaMode==='attack'?VaultarisSeaSpecials.strip(id,skill):null;
        const hit=seaMode==='hit'?VaultarisSeaHitReactions.strip(id):null;
        const deflect=seaMode==='deflect'?VaultarisSeaDeflectAnimations.strip(id):null;
        const windup=battle&&seaMode==='windup'?VaultarisSeaWindups.strip(id,skill):null;
        const recovery=battle&&seaMode==='recovery'?VaultarisSeaRecoveries.strip(id,skill):null;
        const emergence=!battle&&id.startsWith('sea_')?VaultarisSeaEmergence.pose(scene,o,id,
          Math.max(Math.abs(gx-scene.getVariables().get('AdvGX').getAsNumber()),
            Math.abs(gy-scene.getVariables().get('AdvGY').getAsNumber())),now):null;
        const tx=emergence?.frames||recovery||windup||deflect||hit||specialStrike||strike||directional||strip(id,seaPlan?seaPlan.line:row,p.dx,p.dy,skill);
      let sp=st.sprites.get(uid);
      if(!tx){if(sp){sp.visible=false;VaultarisSeaWaterline.remove(sp);}continue;}
      if(!sp){sp=new PIXI.Sprite(tx[0]);sp.zIndex=9000;layer.addChild(sp);st.sprites.set(uid,sp);}
        const index=emergence?emergence.index:recovery?VaultarisSeaRecoveries.frame(now-p.start,VaultarisSeaStates.durations.recovery):
          windup?VaultarisSeaWindups.frame(now-p.start,Math.max(50,sv.get('PresWindupDur').getAsNumber()*1000),bs==='RevealIntents'):
          deflect?VaultarisSeaDeflectAnimations.frame(VaultarisSeaStates.feedback(scene,eid,now)?.age||0):
          hit?VaultarisSeaHitReactions.frame(VaultarisSeaStates.feedback(scene,eid,now)?.age||0):
          specialStrike?VaultarisSeaSpecials.frame(now-p.start):strike?VaultarisSeaAttacks.frame(now-p.start):directional?VaultarisSeaDirections.frame(now):seaPlan?seaPlan.frame:attack?Math.min(7,Math.floor((now-p.start)/75)):Math.floor(now/(moving?85:140))%8;
      sp.texture=tx[index];sp.visible=true;
      const elite=['warden','majorwarden','sovereign','trapper'].includes(id)||!!VaultarisBosses.get(eid);
      const size=ts*(eid.startsWith("boss_sea_")?2.4:(sizes[id]||1))*1.35*(elite?1:.8);
      // Logical cells are authoritative. A teleport can change GX/GY before
      // GDevelop updates the token's position, so a cached pixel offset from
      // that token must never be applied to the new cell.
      const rx=!battle&&id.startsWith('sea_')&&v.has('SeaRenderX')?v.get('SeaRenderX').getAsNumber():gx;
      const ry=!battle&&id.startsWith('sea_')&&v.has('SeaRenderY')?v.get('SeaRenderY').getAsNumber():gy;
      const cellX=ox+(rx+.5)*ts,cellBottom=oy+(ry+1)*ts;
      let cx=cellX,bottom=cellBottom;
      if(moving&&battle&&!sv.get('TrapperActive').getAsBoolean()){
        // Only accept interpolation along this action's actual segment.
        // A stale token position at battle entry must not shift the sprite.
        const ax=ox+(sv.get('PresEX0').getAsNumber()+.5)*ts;
        const ay=oy+(sv.get('PresEY0').getAsNumber()+.5)*ts;
        const bx=ox+(sv.get('EnemyCommitX').getAsNumber()+.5)*ts;
        const by=oy+(sv.get('EnemyCommitY').getAsNumber()+.5)*ts;
        const vx=bx-ax,vy=by-ay,len=vx*vx+vy*vy;
        const tx=x+w/2,ty=y+h/2;
        if(len>0&&Math.abs(cellX-bx)<.1&&Math.abs(cellBottom-ts/2-by)<.1){
          const t=Math.max(0,Math.min(1,((tx-ax)*vx+(ty-ay)*vy)/len));
          const ix=ax+t*vx,iy=ay+t*vy;
          if(Math.hypot(tx-ix,ty-iy)<ts*.15){cx=ix;bottom=iy+ts/2;}
        }
      }
      const flip=moving&&Math.abs(p.dx)>=Math.abs(p.dy)&&p.dx<0;
      sp.zIndex=battle?9000:Math.round(cellBottom/10)+.1;
      if(seaPlan){
          const facing=directional?false:battle&&['windup','attack','recovery','hit','deflect'].includes(seaMode)?
          sv.get('PresPX0').getAsNumber()<sv.get('PresEX0').getAsNumber():p.seaFacing==='left'||(!p.seaFacing&&flip);
        sp.anchor.set(.5,1);sp.position.set(cx,bottom);
          sp.scale.set((facing?-1:1)*size/sp.texture.width*(directional||strike||specialStrike||hit||deflect||windup||recovery||emergence?1:seaPlan.scaleX),size/sp.texture.height*(directional||strike||specialStrike||hit||deflect||windup||recovery||emergence?1:seaPlan.scaleY));
          // Locomotion sheets have a different amount of transparent padding
          // from the idle sheets. Match their drawn bounds at the feet.
          const align=directional&&globalThis.VaultarisSeaDirectionAlignment?.[id]?.[
            VaultarisSeaDirections.rows[p.seaFacing]];
          if(align){
            sp.scale.set((facing?-1:1)*size/sp.texture.width*align.scale,
              size/sp.texture.height*align.scale);
            sp.position.set(cx+size/128*align.dx*(facing?-1:1),bottom+size/128*align.dy);
          }
          sp.rotation=directional||strike||specialStrike||hit||deflect||windup||recovery||emergence?0:seaPlan.tilt*(facing?-1:1);sp.alpha=seaPlan.alpha;sp.tint=hit||deflect||windup||recovery||specialStrike||emergence?0xffffff:seaPlan.tint;
        VaultarisSeaWaterline.anchor(sp,id,size,ts);
        if(battle&&scene.__seaDefeatedId===eid)sp.visible=false;
      }else{
        sp.anchor.set(0,0);sp.scale.set((flip?-1:1)*size/sp.texture.width,size/sp.texture.height);
        sp.position.set(flip?cx+size/2:cx-size/2,bottom-size);
      }
      const rank=VaultarisEncounters.rank(scene.getGame(),eid);
      if(rank>0)VaultarisSeaWaterline.alignMidline(sp,bottom);
      if(seaPlan)VaultarisSeaWaterline.update(sp,layer,now);
      if(battle&&VaultarisOctopusTrial.applies(scene)&&eid==='boss_sea_octopus'){
        const trial=VaultarisOctopusTrial.state(scene);
        if(!st.trialShield){st.trialShield=new PIXI.Graphics();st.trialShield.zIndex=9100;layer.addChild(st.trialShield);}
        const g=st.trialShield,b=VaultarisSeaWaterline.bounds(sp.texture);
        const x=sp.x+((b.left+b.right)/2-sp.anchor.x*sp.texture.width)*sp.scale.x;
        const y=sp.y+(b.top-sp.anchor.y*sp.texture.height)*sp.scale.y-ts*.08;
        const r=ts*.075;g.clear();g.visible=sp.visible;
        for(let i=0;i<4;i++){
          const px=x+(i-1.5)*r*2.7;
          g.lineStyle(Math.max(1,r*.17),0x20323b).beginFill(i<trial.shields?(trial.awakened?0xf0b957:0x69d1d0):0x34444d);
          g.drawPolygon([px-r,y-r*.75,px+r,y-r*.75,px+r*.8,y+r*.2,px,y+r,px-r*.8,y+r*.2]);g.endFill();
        }
      }
      o.setOpacity(0);shadow(cx,bottom,ts*(sizes[id]||1));
      if(['warden','majorwarden','sovereign'].includes(id)||eid.startsWith('boss_sea_')){
        const sx=cx+size*.34,sy=bottom-size*.88,r=ts*.10;
        skull(sx,sy,r);
      }
    }
    if(battle){
      VaultarisSeaStates.updateDefeat(scene,now);
      VaultarisSeaProps.update(scene,now);
    }
    for(const [uid,sp] of st.sprites)if(!alive.has(uid)){VaultarisSeaWaterline.remove(sp);sp.destroy();st.sprites.delete(uid);st.poses.delete(uid);}
    for(const n of battle?['HeroToken']:['Adventurer','NpcToken']){
      if(n==='Adventurer'&&VaultarisSeaFooting.pose(scene))continue;
      for(const o of scene.getObjects(n))if(!o.isHidden?.())
        shadow(o.getX()+o.getWidth()/2,o.getY()+o.getHeight(),o.getWidth()*.8);
    }
    if(!battle)for(const o of [...scene.getObjects('TreeTile'),...scene.getObjects('TreeGreenCrop')]){
      if(!o.__vaTreeSize){
        const x=o.getX(),y=o.getY(),w=o.getWidth(),h=o.getHeight();
        o.__vaTreeSize=true;o.setWidth(w*1.3);o.setHeight(h*1.3);o.setPosition(x-w*.15,y-h*.3);
      }
    }
  }
  return {update,idFor,strip,sizes,impactBounds};
})();
