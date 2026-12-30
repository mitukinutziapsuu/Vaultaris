// Signature attacks use committed skill names and the existing strike phase.
globalThis.VaultarisSeaSpecials=(()=>{
  const sheets=new Map(),strips=new Map(),norm=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]/g,'');
  function row(id,skill){
    const actions=globalThis.VaultarisSeaAnimationManifest?.[id]?.actions||{};
    const key=Object.keys(actions).find(k=>norm(k)===norm(skill)),role=key===undefined?-1:actions[key];
    return role===3?0:role===7?1:-1;
  }
  function strip(id,skill){
    const line=row(id,skill);
    if(line<0||!globalThis.VaultarisSeaApprovedIds?.has(id))return null;
    if(!sheets.has(id)){
      const t=PIXI.Texture.from('assets/SeaSpecials/'+id+'.png');
      t.baseTexture.scaleMode=PIXI.SCALE_MODES.NEAREST;sheets.set(id,t);
    }
    const t=sheets.get(id);if(!t.valid)return null;
    const key=id+'/'+line;
    if(!strips.has(key))strips.set(key,Array.from({length:12},(_,i)=>
      new PIXI.Texture(t.baseTexture,new PIXI.Rectangle(i*128,line*128,128,128))));
    return strips.get(key);
  }
  function frame(age){return Math.max(0,Math.min(11,Math.floor(age/18)));}
  return {row,strip,frame};
})();
