// Cosmetic skill sprites follow committed cells and existing shield state.
// They never create blockers, targets, or damage.
globalThis.VaultarisSeaProps=(()=>{
  const sheets=new Map(),frames=new Map();
  const norm=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]/g,'');
  function match(id,skill){
    const p=globalThis.VaultarisSeaPropCatalog?.[id];
    return p&&norm(skill).replace(/reversal$/,'')===norm(p.skill)?p:null;
  }
  function strip(id){
    if(!globalThis.VaultarisSeaPropCatalog?.[id])return null;
    if(!sheets.has(id)){
      const t=PIXI.Texture.from('assets/SeaProps/'+id+'.png');
      t.baseTexture.scaleMode=PIXI.SCALE_MODES.NEAREST;sheets.set(id,t);
    }
    const t=sheets.get(id);if(!t.valid)return null;
    if(!frames.has(id))frames.set(id,Array.from({length:4},(_,i)=>
      new PIXI.Texture(t.baseTexture,new PIXI.Rectangle(i*128,0,128,128))));
    return frames.get(id);
  }
  function paths(ids){
    const catalog=globalThis.VaultarisSeaPropCatalog||{};
    const paths=ids.filter(id=>catalog[id]).map(id=>'assets/SeaProps/'+id+'.png');
    if(ids.some(id=>id.startsWith('sea_')))paths.push('assets/SeaProps/sea_tideturtle.png');
    return [...new Set(paths)];
  }
  function update(scene,now=performance.now()){
    const sv=scene.getVariables(),foe=scene.getObjects('EnemyToken')[0];
    const id=foe?VaultarisWorldArt.idFor(foe.getVariables().get('CombatId').getAsString()):'';
    const st=scene.__seaProps||={sprites:[],key:'',start:0};
    for(const sp of st.sprites)sp.visible=false;
    if(!id?.startsWith('sea_')){st.key='';return;}
    const tile=sv.get('TileSize').getAsNumber()||120,ox=sv.get('OriginX').getAsNumber(),oy=sv.get('OriginY').getAsNumber();
    const fv=foe.getVariables(),gx=fv.get('GX').getAsNumber(),gy=fv.get('GY').getAsNumber();
    const layer=scene.getLayer('').getRendererObject();let used=0;
    function draw(propId,x,y,frame,scale=1,alpha=1,z=8999){
      const tx=strip(propId);if(!tx)return;
      let sp=st.sprites[used];
      if(!sp){sp=new PIXI.Sprite(tx[0]);layer.addChild(sp);st.sprites.push(sp);}
      used++;sp.texture=tx[Math.max(0,Math.min(3,frame|0))];sp.anchor.set(.5,.5);
      sp.position.set(ox+(x+.5)*tile,oy+(y+.5)*tile);
      sp.scale.set(tile*scale/128);sp.alpha=alpha;sp.zIndex=z;sp.visible=true;
    }
    // Persistent field obstacles share the same lifetime as their collision tiles.
    for(const p of sv.get('WdProps').toJSObject()||[]){
      if(VaultarisSeaFields.fields[p.Kind])
        draw(p.Kind,p.X,p.Y,Math.floor(now/180)%4,.9,.9,8998);
    }
    // A shield remains visible only while the combat rules report a live hit.
    if(fv.get('ShellHitsLeft').getAsNumber()>0){
      draw('sea_tideturtle',gx,gy,2,1.3,.7,8998);
    }
    const strike=sv.get('BattleState').getAsString()==='PresAttack'&&
      sv.get('PresPhase').getAsString()==='strike'&&sv.get('EnemyActionType').getAsString()==='Attack'&&
      !!sv.get('EnemyAttackId').getAsString();
    const release=sv.get('BattleState').getAsString()==='RevealIntents'&&
      sv.get('WdLastKind').getAsString()==='release'&&sv.get('EnemyActionType').getAsString()==='Stay';
    const active=strike||release;
    const skill=sv.get('EnemyAttackName').getAsString(),prop=match(id,skill);
    const key=active&&prop?id+'|'+skill:'';
    if(!key){st.key='';return;}
    if(key!==st.key){st.key=key;st.start=now;}
    const t=Math.max(0,Math.min(1,(now-st.start)/200));
    if(now-st.start>260)return;
    const frame=Math.min(3,Math.floor(t*4));
    const fade=Math.max(0,Math.min(1,(260-(now-st.start))/60));
    if(prop.mode==='source'){draw(id,gx,gy,frame,1.2,.9*fade);return;}
    const cells=sv.get('CommittedEnemyAffectedCells').toJSObject();
    if(!Array.isArray(cells))return;
    const cols=sv.get('BoardCols').getAsNumber(),rows=sv.get('BoardRows').getAsNumber();
    const valid=c=>Number.isInteger(c?.X)&&Number.isInteger(c?.Y)&&c.X>=0&&c.Y>=0&&c.X<cols&&c.Y<rows;
    const targets=cells.filter(valid);
    if(prop.mode==='bolt'&&targets.length){
      const c=targets[0],p=Math.min(1,t/.7);
      draw(id,gx+(c.X-gx)*p,gy+(c.Y-gy)*p,p<1?1:Math.min(3,2+Math.floor((t-.7)/.3)),1,fade,9002);
    }else{
      for(const c of targets.slice(0,32))draw(id,c.X,c.Y,frame,.95,fade);
    }
  }
  return {match,strip,paths,update};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=globalThis.VaultarisSeaProps;
