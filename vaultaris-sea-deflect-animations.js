// Guard recoil and impact glints play only after a resolved enemy deflection.
globalThis.VaultarisSeaDeflectAnimations=(()=>{
  const sheets=new Map(),strips=new Map(),frameMs=40;
  function strip(id){
    if(!globalThis.VaultarisSeaApprovedIds?.has(id))return null;
    if(!sheets.has(id)){
      const t=PIXI.Texture.from('assets/SeaDeflects/'+id+'.png');
      t.baseTexture.scaleMode=PIXI.SCALE_MODES.NEAREST;sheets.set(id,t);
    }
    const t=sheets.get(id);if(!t.valid)return null;
    if(!strips.has(id))strips.set(id,Array.from({length:8},(_,i)=>
      new PIXI.Texture(t.baseTexture,new PIXI.Rectangle(i*128,0,128,128))));
    return strips.get(id);
  }
  function frame(age){return Math.max(0,Math.min(7,Math.floor(age/frameMs)));}
  return {strip,frame,frameMs};
})();
