// Drawn attack poses. Combat resolution and hit timing remain in Battle.
globalThis.VaultarisSeaAttacks=(()=>{
  const sheets=new Map(),strips=new Map();
  const frameMs=22;
  const norm=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]/g,'');
  function row(id,skill){
    const actions=globalThis.VaultarisSeaAnimationManifest?.[id]?.actions||{};
    const key=Object.keys(actions).find(k=>norm(k)===norm(skill));
    return key===undefined?-1:({3:0,4:1,5:2}[actions[key]]??-1);
  }
  function strip(id,skill){
    const line=row(id,skill);
    if(line<0||!globalThis.VaultarisSeaApprovedIds?.has(id))return null;
    if(!sheets.has(id)){
      const t=PIXI.Texture.from('assets/SeaAttacks/'+id+'.png');
      t.baseTexture.scaleMode=PIXI.SCALE_MODES.NEAREST;sheets.set(id,t);
    }
    const t=sheets.get(id);if(!t.valid)return null;
    const key=id+'/'+line;
    if(!strips.has(key))strips.set(key,Array.from({length:8},(_,i)=>
      new PIXI.Texture(t.baseTexture,new PIXI.Rectangle(i*128,line*128,128,128))));
    return strips.get(key);
  }
  function frame(age){return Math.max(0,Math.min(7,Math.floor(age/frameMs)));}
  return {row,strip,frame,frameMs};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=globalThis.VaultarisSeaAttacks;
