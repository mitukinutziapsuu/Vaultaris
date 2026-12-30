// Reviewed sea-arc artwork. Load sheets on demand and retain the existing
// procedural art as a fallback while the sheet is loading or unavailable.
globalThis.VaultarisSeaApprovedArt=(()=>{
  const sheets=new Map(), strips=new Map(), scenery=new Map();
  const nearest=t=>{t.baseTexture.scaleMode=PIXI.SCALE_MODES.NEAREST;return t;};
  function sheet(name){
    if(!sheets.has(name))sheets.set(name,nearest(PIXI.Texture.from('assets/SeaApproved/'+name+'.png')));
    const t=sheets.get(name);return t.valid?t:null;
  }
  function strip(id,row){
    if(!globalThis.VaultarisSeaApprovedIds?.has(id))return null;
    const t=sheet(id);if(!t)return null;
    const line=Math.max(0,Math.min(7,row|0)),key=id+'/'+line;
    if(!strips.has(key))strips.set(key,Array.from({length:8},(_,i)=>
      new PIXI.Texture(t.baseTexture,new PIXI.Rectangle(i*128,line*128,128,128))));
    return strips.get(key);
  }
  // Return standalone textures because map caching and AFK drawing also use
  // the texture's underlying canvas as a source.
  function tile(key){
    const rect=globalThis.VaultarisSeaApprovedFrames?.[key];if(!rect)return null;
    const t=sheet('scenery');if(!t)return null;
    if(!scenery.has(key)){
      const [x,y,w,h]=rect,c=document.createElement('canvas');c.width=w;c.height=h;
      const g=c.getContext('2d');g.imageSmoothingEnabled=false;
      g.drawImage(t.baseTexture.resource.source,x,y,w,h,0,0,w,h);
      scenery.set(key,nearest(PIXI.Texture.from(c)));
    }
    return scenery.get(key);
  }
  const propNames=['prop0','', 'prop2','prop3','prop4','prop5','prop6','prop7','prop8','prop9','prop10','prop11'];
  function water(v){const n=Math.abs(v|0)%8;return tile((n<4?'Seawater_':'Deep_Seawater_')+String(n%4+1).padStart(2,'0'));}
  function landmark(type,v){return tile(type+(Math.abs(v|0)%4));}
  function decoration(k,v){return propNames[k]?tile(propNames[k]+'_'+(Math.abs(v|0)%4)):null;}
  function splash(v){return tile('splash'+(Math.abs(v|0)%4));}
  function ship(direction){return tile('ship'+direction);}
  function ready(){return !!sheet('scenery');}
  return {strip,water,landmark,decoration,splash,ship,ready};
})();
