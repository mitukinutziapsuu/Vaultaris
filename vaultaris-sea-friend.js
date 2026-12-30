// Drawn poses share a fixed waterline. Only the frame changes during a pop.
globalThis.VaultarisSeaFriend=(()=>{
  let frames=null;
  function strip(){
    if(!frames){
      const t=PIXI.Texture.from('assets/SeaFriend/friend.png');
      t.baseTexture.scaleMode=PIXI.SCALE_MODES.NEAREST;
      if(!t.valid)return null;
      frames=Array.from({length:8},(_,i)=>new PIXI.Texture(t.baseTexture,new PIXI.Rectangle(i*128,0,128,128)));
    }
    return frames;
  }
  function frame(progress,approaching,clock){
    if(!approaching){
      return progress<.22?7:progress<.55?6:progress<.85?5:4;
    }
    if(progress<1)return [7,0,1,2,3,4,5][Math.min(6,Math.floor(progress*7))];
    return [4,4,5,3,4,3,4,5][Math.floor(clock*6)%8];
  }
  return {strip,frame};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=globalThis.VaultarisSeaFriend;
