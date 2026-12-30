// Defeat sheets retain the combat sprite's anchor and scale.
globalThis.VaultarisSeaDeathAnimations=(()=>{
  const sheets=new Map(),strips=new Map(),frames=12;
  function strip(id){
    if(!globalThis.VaultarisSeaApprovedIds?.has(id))return null;
    if(!sheets.has(id)){
      const t=PIXI.Texture.from('assets/SeaDeaths/'+id+'.png');
      t.baseTexture.scaleMode=PIXI.SCALE_MODES.NEAREST;sheets.set(id,t);
    }
    const t=sheets.get(id);if(!t.valid)return null;
    if(!strips.has(id))strips.set(id,Array.from({length:frames},(_,i)=>
      new PIXI.Texture(t.baseTexture,new PIXI.Rectangle(i*128,0,128,128))));
    return strips.get(id);
  }
  function frame(progress){return Math.max(0,Math.min(frames-1,Math.floor(progress*frames)));}
  return {strip,frame,frames};
})();
