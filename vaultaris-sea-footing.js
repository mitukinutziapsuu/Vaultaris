// Visual-only footing. The waterline stays on the tile baseline.
globalThis.VaultarisSeaFooting=(()=>{
  const rows={down:0,up:1,left:2,right:3};
  let sheet=null;const frames=new Map();
  function pose(scene,now=performance.now()/1000){
    const map=scene.getGame().getVariables().get('AdvMapId').getAsString();
    const floor=Number((map.match(/^waterdeck_(\d+)$/)||[])[1]);
    const v=scene.getVariables();
    if(floor<22||floor>30||!Number.isFinite(floor)||!v.get('AdvMapLoaded').getAsBoolean()||
       v.get('AdvLoadedMapId').getAsString()!==map)return null;
    const dir=({Up:'up',Down:'down',Left:'left',Right:'right'})[v.get('AdvDir').getAsString()]||'down';
    const frame=Math.floor(Math.max(0,now)*5)%4,row=rows[dir];
    return {dir,row,frame,lift:VaultarisSeaFootingLifts[row][frame],tile:v.get('AdvTile').getAsNumber()||96};
  }
  function texture(row,frame){
    if(!sheet){
      sheet=PIXI.Texture.from('assets/SeaFooting/tentacle.png');
      sheet.baseTexture.scaleMode=PIXI.SCALE_MODES.NEAREST;
    }
    if(!sheet.valid)return null;
    const key=row+'/'+frame;
    if(!frames.has(key))frames.set(key,new PIXI.Texture(sheet.baseTexture,new PIXI.Rectangle(frame*128,row*128,128,128)));
    return frames.get(key);
  }
  function footPadding(texture,hero){
    const data=VaultarisHeroFootPadding[hero];if(!data)return 0;
    const resource=texture?.baseTexture?.resource;
    const url=resource?.source?.src||resource?.url||'';
    const m=/\/Locomotion\/[^/]+\/frame-(\d+)\.png(?:\?|$)/i.exec(url);
    return m?(data.frames[Number(m[1])]??data.fallback):data.fallback;
  }
  return {pose,texture,footPadding};
})();
