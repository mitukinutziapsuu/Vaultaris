// Conditional field techniques resolve after movement and attack resolution.
globalThis.VaultarisSeaFields=(()=>{
  const fields={
    sea_seaweedmimic:{skill:'Kelp Unfurl',name:'Hidden Kelp Bed',when:'near',text:'If you finish within two tiles, its released kelp leaves one blocking tile for two turns.'},
    sea_spongegolem:{skill:'Porous Collapse',name:'Porous Rubble',when:'stone',text:'If two neighboring tiles are blocked, its release leaves one rubble tile for two turns.'},
    sea_saltcrystalgolem:{skill:'Crystal Fracture',name:'Salt Splinter',when:'aligned',text:'If you finish on its row or column, its release leaves one crystal tile for two turns.'},
    sea_wrecklantern:{skill:'Wreck Signal',name:'Wreck Flare',when:'edge',text:'If you finish at a board edge, its release leaves one wreck tile for two turns.'},
    sea_ghostoctopus:{skill:'Ghost Grasp',name:'Pale Snare',when:'far',text:'If you finish at least three tiles away, its release leaves one snare tile for two turns.'},
    sea_giantclam:{skill:'Clam Closure',name:'Pearl Barricade',when:'adjacent',text:'If you finish adjacent, its release leaves one pearl tile for two turns.'}
  };
  const dirs=[[0,-1],[-1,0],[0,1],[1,0]];
  function condition(kind,c){
    const {ex,ey,hx,hy,cols,rows,blocked}=c,d=Math.max(Math.abs(ex-hx),Math.abs(ey-hy));
    return ({near:d<=2,stone:dirs.filter(([x,y])=>blocked(ex+x,ey+y)).length>=2,
      aligned:ex===hx||ey===hy,edge:hx===0||hy===0||hx===cols-1||hy===rows-1,
      far:d>=3,adjacent:d===1})[kind]||false;
  }
  // Keep every remaining walkable tile connected, including the player's tile.
  function placement(c){
    const {ex,ey,hx,hy,cols,rows,blocked}=c;
    const legal=(x,y)=>x>=0&&y>=0&&x<cols&&y<rows&&!blocked(x,y);
    function reachable(bx,by){
      const queue=[[hx,hy]],seen=new Set([hx+','+hy]);
      for(let i=0;i<queue.length;i++)for(const [u,v] of dirs){
        const a=queue[i][0]+u,b=queue[i][1]+v,k=a+','+b;
        if(legal(a,b)&&!(a===bx&&b===by)&&!seen.has(k)){seen.add(k);queue.push([a,b]);}
      }
      return seen;
    }
    const original=reachable(-1,-1);
    for(const [dx,dy] of dirs){
      const x=ex+dx,y=ey+dy;
      if(!legal(x,y)||(x===hx&&y===hy)||!original.has(x+','+y))continue;
      const after=reachable(x,y);
      if(after.size===original.size-1)return {X:x,Y:y};
    }
    return null;
  }
  function queueDebuff(scene,kind,cells){scene.__seaDebuff={kind,cells:cells.map(c=>({...c}))};}
  function queueShield(scene,clear=false){scene.__seaShield=clear?'clear':'apply';}
  function beginMovement(scene){
    if(scene.getVariables().get('BattleState').getAsString()!=='PresMove'||scene.__seaShield!=='apply')return;
    const foe=scene.getObjects('EnemyToken')[0];if(foe)foe.getVariables().get('ShellHitsLeft').setNumber(1);
    scene.__seaShield=null;
  }
  function resolveEffects(scene){
    const s=scene.getVariables();if(s.get('BattleState').getAsString()!=='AttackResolution')return;
    const h=scene.getObjects('HeroToken')[0]?.getVariables(),pending=scene.__seaDebuff;
    scene.__seaDebuff=null;
    if(h&&pending&&pending.cells.some(c=>c.X===Math.round(h.get('GX').getAsNumber())&&c.Y===Math.round(h.get('GY').getAsNumber()))){
      const k=pending.kind;
      if(!VaultarisBuffs.returnDebuff(scene,k)){
        if(k==='conf')s.get('Confidence').setNumber(Math.max(0,s.get('Confidence').getAsNumber()-1));
        if(k==='spd'){s.get('PlayerSpdMod').setNumber(-1);s.get('PlayerSpdModTurns').setNumber(1);}
        if(k==='agi'){s.get('PlayerAgiMod').setNumber(-1);s.get('PlayerAgiModTurns').setNumber(2);}
        s.get('WdEffect').setString(k);
      }
    }
  }
  function endTurn(scene){
    const phase=scene.getVariables().get('BattleState').getAsString();
    if(scene.__seaShield==='clear'&&['TurnCleanup','OutcomeCheck','EncounterVictory','PlayerDefeated','PlayerPlanning'].includes(phase)){
      scene.getObjects('EnemyToken')[0]?.getVariables().get('ShellHitsLeft').setNumber(0);scene.__seaShield=null;
    }
  }
  function resolve(scene){
    const s=scene.getVariables(),foe=scene.getObjects('EnemyToken')[0],hero=scene.getObjects('HeroToken')[0];
    if(!foe||!hero||s.get('BattleState').getAsString()!=='AttackResolution'||
      s.get('WdLastKind').getAsString()!=='release'||s.get('ResolvedPlayerHitCount').getAsNumber()>0)return false;
    const f=foe.getVariables(),h=hero.getVariables(),id=f.get('CombatId').getAsString().replace(/^enemy_sea_/,'sea_');
    const field=fields[id];if(!field||field.skill!==s.get('EnemyAttackName').getAsString()||scene.__seaFieldUsed)return false;
    const num=(v,k)=>Math.round(v.get(k).getAsNumber()),cols=num(s,'BoardCols'),rows=num(s,'BoardRows');
    const tiles=new Map(scene.getObjects('Tile').map(t=>{const v=t.getVariables();
      return [num(v,'GX')+','+num(v,'GY'),v];}));
    const blocked=(x,y)=>!tiles.has(x+','+y)||tiles.get(x+','+y).get('Blocked').getAsBoolean();
    const c={ex:num(f,'GX'),ey:num(f,'GY'),hx:num(h,'GX'),hy:num(h,'GY'),cols,rows,blocked};
    if(!condition(field.when,c))return false;
    const p=placement(c);if(!p)return false;
    const props=s.get('WdProps').toJSObject()||[];
    const tv=tiles.get(p.X+','+p.Y);tv.get('Blocked').setBoolean(true);tv.get('AffectedMark').setBoolean(true);
    props.push({...p,Turns:2,Kind:id,Owner:'Enemy'});s.get('WdProps').fromJSObject(props);
    scene.__seaFieldUsed=true;scene.__seaFieldSeen='enemy_'+id;
    return true;
  }
  return {fields,condition,placement,queueDebuff,queueShield,beginMovement,resolveEffects,endTurn,resolve};
})();
