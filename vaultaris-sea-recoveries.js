// Follow-through is visual only and yields immediately to a new action or impact.
globalThis.VaultarisSeaRecoveries=(()=>{
  const sheets=new Map(),strips=new Map(),norm=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]/g,'');
  function row(id,skill){
    const actions=globalThis.VaultarisSeaAnimationManifest?.[id]?.actions||{};
    const key=Object.keys(actions).find(k=>norm(k)===norm(skill)),role=key===undefined?4:actions[key];
    return role===3||role===7?0:role===5?2:1;
  }
  function strip(id,skill){
    if(!globalThis.VaultarisSeaApprovedIds?.has(id))return null;
    if(!sheets.has(id)){
      const t=PIXI.Texture.from('assets/SeaRecoveries/'+id+'.png');
      t.baseTexture.scaleMode=PIXI.SCALE_MODES.NEAREST;sheets.set(id,t);
    }
    const t=sheets.get(id);if(!t.valid)return null;
    const line=row(id,skill),key=id+'/'+line;
    if(!strips.has(key))strips.set(key,Array.from({length:8},(_,i)=>
      new PIXI.Texture(t.baseTexture,new PIXI.Rectangle(i*128,line*128,128,128))));
    return strips.get(key);
  }
  function frame(age,duration=220){return Math.max(0,Math.min(7,Math.floor(age/Math.max(1,duration)*8)));}
  return {row,strip,frame};
})();
