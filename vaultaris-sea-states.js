/* Sea-arc presentation states. Combat resolution remains authoritative.
 * The reviewed sheets have limited poses. Missing poses use a short,
 * anchored presentation transform until dedicated art is supplied.
 */
globalThis.VaultarisSeaStates=(()=>{
  const durations={hit:240,deflect:320,defeat:650,recovery:220};
  const norm=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]/g,'');
  function skillRow(id,skill){
    const actions=globalThis.VaultarisSeaAnimationManifest?.[id]?.actions||{};
    const key=Object.keys(actions).find(k=>norm(k)===norm(skill));
    return key?actions[key]:4;
  }
  // Resolve only from committed actions. Planning and staying never strike.
  function state({battle,phase,presentation,action,attackId,moving,alerted,feedback,recovering}){
    if(feedback)return feedback;
    if(!battle)return moving?'movement':alerted?'windup':'idle';
    if(presentation==='PresMove'&&moving)return 'movement';
    if(action==='Attack'&&attackId){
      if(presentation==='PresAttack'&&phase==='strike')return 'attack';
      if(presentation==='PresAttack'&&phase==='windup'||presentation==='RevealIntents')return 'windup';
    }
    if(recovering)return 'recovery';
    return 'idle';
  }
  function direction(dx,dy){
    return Math.abs(dx)>Math.abs(dy)?(dx<0?'left':'right'):
      dy<0?'back':dy>0?'front':dx<0?'left':'right';
  }
  function plan(id,mode,skill,age,clock,duration,facing='right'){
    const role=skillRow(id,skill),special=role===3||role===7,alternate=role===5;
    const accent=[...norm(skill)].reduce((n,c)=>((n*31+c.charCodeAt(0))>>>0),0);
    const line=mode==='idle'?0:mode==='movement'?1:
      mode==='attack'?(special?4:alternate?5:2):mode==='windup'?2:
      mode==='recovery'?2:mode==='hit'||mode==='deflect'||mode==='defeat'?2:0;
    const progress=Math.max(0,Math.min(1,age/Math.max(1,duration||550)));
    let frame=0,scaleX=1,scaleY=1,tilt=0,dx=0,dy=0,alpha=1,tint=0xffffff;
    if(mode==='idle')frame=Math.floor(clock/140)%8;
    if(mode==='movement'){
      frame=Math.floor(clock/85)%8;
      if(facing==='front'||facing==='back'){
        scaleY=1+Math.sin(clock/85*Math.PI/4)*.025;
        tilt=facing==='back'?-.015:.015;
      }
    }
    if(mode==='windup'){
      frame=Math.min(2,Math.floor(progress*3));scaleX=1-.035*progress;scaleY=1+.025*progress;
    }
    if(mode==='attack'){
      frame=Math.min(7,Math.floor(progress*8));
      if(alternate)frame=7-frame;
      const pulse=Math.sin(progress*Math.PI);
      scaleX=1+(.04+(accent%4)*.015)*pulse;
      scaleY=1-.04*pulse;tilt=(accent%2?-1:1)*.045*pulse;
    }
    if(mode==='recovery'){
      frame=Math.max(0,7-Math.floor(progress*8));scaleY=1-.025*(1-progress);
    }
    if(mode==='hit'){
      frame=3;const p=Math.sin(progress*Math.PI);
      scaleX=1+.10*p;scaleY=1-.10*p;tilt=-.09*p;tint=progress<.4?0xffdddd:0xffffff;
    }
    if(mode==='deflect'){
      frame=2;const p=Math.sin(progress*Math.PI);
      scaleX=1-.06*p;scaleY=1+.03*p;tilt=.07*p;tint=progress<.35?0xd8f6ff:0xffffff;
    }
    if(mode==='defeat'){
      frame=7;scaleY=1-.45*progress;tilt=.12*progress;alpha=1-progress;
    }
    return {line,frame,scaleX,scaleY,tilt,dx,dy,alpha,tint};
  }
  function result(scene,kind){
    const token=scene.getObjects('EnemyToken')[0];if(!token||!kind)return;
    const id=token.getVariables().get('CombatId').getAsString();
    if(!id.startsWith('enemy_sea_')&&!id.startsWith('boss_sea_'))return;
    scene.__seaFeedback={id,kind,start:performance.now()};
    if(kind==='defeat'){
      scene.__seaDefeatedId=id;
      const art=scene.__worldArt?.sprites.get(token.getUniqueId());
      if(!art?.texture?.valid)return;
      if(scene.__seaDefeat?.sprite)scene.__seaDefeat.sprite.destroy();
      const artId=VaultarisWorldArt.idFor(id),strip=VaultarisSeaDeathAnimations.strip(artId);
      const sprite=new PIXI.Sprite(strip?strip[0]:art.texture);
      sprite.anchor.copyFrom(art.anchor);sprite.position.copyFrom(art.position);
      sprite.scale.copyFrom(art.scale);sprite.rotation=strip?0:art.rotation;sprite.zIndex=9001;
      scene.getLayer('').getRendererObject().addChild(sprite);
      scene.__seaDefeat={sprite,artId,strip,start:performance.now(),sx:sprite.scale.x,sy:sprite.scale.y,rotation:sprite.rotation};
    }
  }
  function updateDefeat(scene,now){
    const d=scene.__seaDefeat;if(!d)return;
    const t=Math.max(0,Math.min(1,(now-d.start)/durations.defeat));
    if(t>=1){d.sprite.destroy();scene.__seaDefeat=null;return;}
    d.strip=d.strip||VaultarisSeaDeathAnimations.strip(d.artId);
    if(d.strip){
      d.sprite.texture=d.strip[VaultarisSeaDeathAnimations.frame(t)];
      d.sprite.scale.set(d.sx,d.sy);d.sprite.rotation=0;d.sprite.alpha=1;
    }else{
      d.sprite.scale.set(d.sx,d.sy*(1-.45*t));d.sprite.rotation=d.rotation+.12*t;
      d.sprite.alpha=1-t;
    }
  }
  function feedback(scene,eid,now){
    const f=scene.__seaFeedback;if(!f||f.id!==eid)return null;
    const age=now-f.start;if(age>=durations[f.kind]){scene.__seaFeedback=null;return null;}
    return {mode:f.kind,age,duration:durations[f.kind]};
  }
  return {state,plan,direction,result,feedback,updateDefeat,skillRow,durations};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=globalThis.VaultarisSeaStates;
