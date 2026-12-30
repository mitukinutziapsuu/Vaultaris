const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const events=[];
const scalar=v=>({getAsString:()=>v});
const rows=a=>({getChildrenCount:()=>a.length,getChildAt:i=>a[i]});
const row=o=>({getChild:k=>scalar(o[k]||''),hasChild:k=>k in o});
const vars={
  AdvMapId:scalar('m2'),
  LevelMapOrder:rows(['m1','m2','m3','m4'].map(scalar)),
  EnemyPlacements:rows([1,2,3,4].map(i=>row({MapId:'m'+i,EnemyId:'e'+i}))),
  AdventureTestMaps:rows([])
};
const game={
  getVariables:()=>({get:k=>vars[k]}),
  prioritizeLoadingOfScene:s=>events.push('scene:'+s)
};
const context={
  VaultarisWorldArt:{idFor:id=>id},
  VaultarisEncounterReveal:{paths:()=>[]},
  PIXI:{Texture:{from:p=>{events.push(p);return {valid:true};}}},
  requestIdleCallback:fn=>fn(),setTimeout:fn=>fn(),Promise,Map,Set,WeakMap
};
vm.createContext(context);
vm.runInContext(fs.readFileSync(require.resolve('../vaultaris-streaming.js'),'utf8'),context);
context.VaultarisStreaming.background(game);
setImmediate(()=>{
  assert.deepEqual(events,[
    'scene:Battle',
    ...['e2','e3','e1','e4'].map(id=>'assets/EnemyBehaviorArt/'+id+'.png')
  ]);
  console.log('Verified current combat art and nearest-level prefetch order.');
});
