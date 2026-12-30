// Draw tile-aligned outlines from the same committed footprints used by combat.
globalThis.VaultarisFootprintIndicators=(()=>{
  const read=(v)=>{const a=v.toJSObject();return Array.isArray(a)?a:[];};
  function update(scene){
    const s=scene.getVariables(),state=s.get('BattleState').getAsString();
    let g=scene.__footprintFrames;
    if(!g){
      g=new PIXI.Graphics();g.zIndex=8996;
      scene.getLayer('').getRendererObject().addChild(g);scene.__footprintFrames=g;
    }
    g.clear();
    const active=['RevealIntents','PresMove','PresAttack','AttackResolution','TrapperWarn','SovWarn'].includes(state);
    const tiles=scene.getObjects('Tile'),map=new Map();
    for(const t of tiles){
      const v=t.getVariables();map.set(v.get('GX').getAsNumber()+','+v.get('GY').getAsNumber(),t);
    }
    function mark(x,y,kind){
      const tile=map.get(Math.round(x)+','+Math.round(y));if(!tile)return;
      const a=tile.getX(),b=tile.getY(),w=tile.getWidth(),h=tile.getHeight();
      const color={player:0x81eaff,enemy:0xff705c,move:0x67dfba,prop:0xf3c66b,playerProp:0x81eaff}[kind];
      const inset={player:3,enemy:6,move:10,prop:14,playerProp:14}[kind];
      g.lineStyle(3,color,.95);g.beginFill(color,.075);
      g.drawRect(a+inset,b+inset,w-2*inset,h-2*inset);g.endFill();
      if(kind==='prop'||kind==='playerProp'){
        const x2=a+w/2,y2=b+h/2,r=Math.min(w,h)*.12;
        g.moveTo(x2,y2-r);g.lineTo(x2+r,y2);g.lineTo(x2,y2+r);g.lineTo(x2-r,y2);g.lineTo(x2,y2-r);
      }
    }
    const draw=(cells,kind)=>{const seen=new Set();for(const c of cells){const k=c.X+','+c.Y;if(seen.has(k))continue;seen.add(k);mark(c.X,c.Y,kind);}};
    // Existing Water Deck props remain visible at their recorded tile positions.
    for(const p of read(s.get('WdProps')))mark(p.X,p.Y,p.Owner==='Player'?'playerProp':'prop');
    // Keep locked warnings visible while the player chooses the next turn.
    if(state==='PlayerPlanning'){
      const foe=scene.getObjects('EnemyToken')[0];
      const eid=foe?.getVariables().get('CombatId').getAsString();
      const kit=globalThis.VaultarisWaterKits?.[eid];
      if(s.get('WdChargePending').getAsBoolean())
        draw(read(s.get('WdChargeCells')),kit?.prop&&!kit.debuff?'prop':'enemy');
      if(s.get('EelPhase').getAsString()==='telegraphed')draw(read(s.get('EelCrossCells')),'enemy');
      if(s.get('SovDecreePending').getAsBoolean())draw(read(s.get('SovMarkedCells')),'enemy');
      if(s.get('TrapperXPhase').getAsString()==='warn')draw(read(s.get('TrapperXCells')),'enemy');
      if(s.get('Boss6Pending').getAsBoolean()){
        const seq=read(s.get('Boss6Sequence'));
        draw(Array.isArray(seq[0])?seq[0]:read(s.get('Boss6Locked')),'enemy');
      }
    }
    if(!active)return;
    const player=read(s.get('CommittedAffectedCells'));
    if(s.get('CommittedAttackId').getAsString()){
      if(!player.length)player.push({X:s.get('CommittedAttackTX').getAsNumber(),Y:s.get('CommittedAttackTY').getAsNumber()});
      draw(player,'player');
    }
    const aspects=read(s.get('CommittedAspects'));
    const props=aspects.filter(a=>a.Tag==='Prop');
    draw(props.length?props:read(s.get('PropFootprint')),'prop');
    const enemy=read(s.get('CommittedEnemyAffectedCells'));
    if(!enemy.length&&s.get('EnemyActionType').getAsString()==='Attack'&&s.get('EnemyAttackId').getAsString())
      enemy.push({X:s.get('EnemyAttackTX').getAsNumber(),Y:s.get('EnemyAttackTY').getAsNumber()});
    const foe=scene.getObjects('EnemyToken')[0];
    const eid=foe?.getVariables().get('CombatId').getAsString();
    const kit=globalThis.VaultarisWaterKits?.[eid];
    if(s.get('EnemyActionType').getAsString()==='Attack' ||
       s.get('WdChargePending').getAsBoolean() ||
       state==='TrapperWarn'||state==='SovWarn' ||
       s.get('EelPhase').getAsString()==='telegraphed'){
      draw(enemy, s.get('WdChargePending').getAsBoolean() && kit?.prop && !kit.debuff ? 'prop':'enemy');
    }
    if(s.get('SporeAttacking').getAsBoolean())
      mark(s.get('SporeAttackTX').getAsNumber(),s.get('SporeAttackTY').getAsNumber(),'enemy');
    if(s.get('SovActive').getAsBoolean())draw(read(s.get('SovMarkedCells')),'enemy');
    function path(x,y,tx,ty){
      if(![x,y,tx,ty].every(Number.isFinite))return;
      const limit=map.size+1;let n=0;
      while(x!==tx&&n++<limit){x+=Math.sign(tx-x);mark(x,y,'move');}
      while(y!==ty&&n++<limit){y+=Math.sign(ty-y);mark(x,y,'move');}
    }
    if(s.get('PlayerActionType').getAsString()==='Move'||aspects.some(a=>a.Tag==='Movement')){
      const h=scene.getObjects('HeroToken')[0]?.getVariables();
      if(h)path(h.get('GX').getAsNumber(),h.get('GY').getAsNumber(),s.get('CommittedX').getAsNumber(),s.get('CommittedY').getAsNumber());
    }
    if(foe&&['Move','Attack'].includes(s.get('EnemyActionType').getAsString())){
      const f=foe.getVariables();path(f.get('GX').getAsNumber(),f.get('GY').getAsNumber(),
        s.get('EnemyCommitX').getAsNumber(),s.get('EnemyCommitY').getAsNumber());
    }
  }
  return {update};
})();
