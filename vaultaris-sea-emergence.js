// Concealed sea creatures rise visually as the player approaches.
globalThis.VaultarisSeaEmergence=(()=>{
  const ids=new Set(['sea_anchorsnail','sea_lanternangler','sea_seaweedmimic','sea_spikedurchin',
    'sea_sandray','sea_ventcrab','sea_pearloysterbeast','sea_ghostoctopus','sea_wrecklantern',
    'sea_giantclam','sea_goldangler']);
  const sheets=new Map(),strips=new Map();
  function strip(id){
    if(!ids.has(id))return null;
    if(!sheets.has(id)){
      const t=PIXI.Texture.from('assets/SeaEmergence/'+id+'.png');
      t.baseTexture.scaleMode=PIXI.SCALE_MODES.NEAREST;sheets.set(id,t);
    }
    const t=sheets.get(id);if(!t.valid)return null;
    if(!strips.has(id))strips.set(id,Array.from({length:8},(_,i)=>
      new PIXI.Texture(t.baseTexture,new PIXI.Rectangle(i*128,0,128,128))));
    return strips.get(id);
  }
  function pose(scene,object,id,distance,now){
    if(!ids.has(id))return null;
    scene.__seaEmergence ||= new WeakMap();
    let s=scene.__seaEmergence.get(object);
    if(!s){s={amount:distance<=5?1:0,last:now};scene.__seaEmergence.set(object,s);}
    const dt=Math.min(50,Math.max(0,now-s.last));s.last=now;
    const combat=scene.getVariables().get('AdvCombatActive').getAsBoolean();
    if(combat||distance<=5)s.amount=1;
    else if(distance<=10)s.amount=Math.min(1,s.amount+dt/480);
    else if(distance>=14)s.amount=Math.max(0,s.amount-dt/650);
    if(s.amount>=1)return null;
    const frames=strip(id);
    return frames?{frames,index:Math.max(0,Math.min(7,Math.floor(s.amount*8)))}:null;
  }
  function paths(art){return ids.has(art)?['assets/SeaEmergence/'+art+'.png']:[];}
  return {ids,strip,pose,paths};
})();
