// Six short frames per direction, built from two drawn locomotion poses.
globalThis.VaultarisSeaDirections=(()=>{
  const rows={front:0,back:1,left:2,right:3};
  const sheets=new Map(),strips=new Map();
  const frameMs=55,frames=6;
  function strip(id,direction){
    if(!globalThis.VaultarisSeaApprovedIds?.has(id)||!(direction in rows))return null;
    if(!sheets.has(id)){
      const t=PIXI.Texture.from('assets/SeaDirections/'+id+'.png');
      t.baseTexture.scaleMode=PIXI.SCALE_MODES.NEAREST;
      sheets.set(id,t);
    }
    const t=sheets.get(id);if(!t.valid)return null;
    const key=id+'/'+direction;
    if(!strips.has(key))strips.set(key,Array.from({length:frames},(_,i)=>
      new PIXI.Texture(t.baseTexture,new PIXI.Rectangle(i*128,rows[direction]*128,128,128))));
    return strips.get(key);
  }
  function frame(clock){return Math.floor(Math.max(0,clock)/frameMs)%frames;}
  return {strip,frame,frameMs,frames,rows};
})();
