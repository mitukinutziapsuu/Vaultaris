const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
function variable(value){
  return {value,getAsString(){return String(this.value??'');},getAsNumber(){return Number(this.value)||0;},
    getAsBoolean(){return !!this.value;},setString(v){this.value=v;},setNumber(v){this.value=v;},
    fromJSObject(v){this.value=v;}};
}
function vars(initial={}){
  const m=new Map(Object.entries(initial).map(([k,v])=>[k,variable(v)]));
  return {get(k){if(!m.has(k))m.set(k,variable(''));return m.get(k);}};
}
const global=vars({CheckpointRespawn:'',CheckpointActivated:[]});
const local=vars({AdvMapLoaded:true,AdvLoadedMapId:'waterdeck_12',AdvTile:96,AdvGX:1,AdvGY:1});
const flags=[[3,3],[10,10]].map(([x,y])=>({getX:()=>x*96,getY:()=>y*96,
  setOpacity(v){this.opacity=v;}}));
const scene={getGame:()=>({getVariables:()=>global}),getVariables:()=>local,
  getObjects:n=>n==='Checkpoint'?flags:[]};
const code=fs.readFileSync(require.resolve('../code8.js'),'utf8');
const start=code.indexOf('gdjs.AdventureCode.userFunc0x41d0f10 =');
const end=code.indexOf('\ngdjs.AdventureCode.eventsList17',start);
const ctx={gdjs:{AdventureCode:{}}};vm.createContext(ctx);
vm.runInContext(code.slice(start,end),ctx);
const tick=()=>ctx.gdjs.AdventureCode.userFunc0x41d0f10(scene);
tick();
local.get('AdvGX').setNumber(3);local.get('AdvGY').setNumber(3);tick();
assert.equal(global.get('CheckpointRespawn').value,'waterdeck_12|3|3');
local.get('AdvGX').setNumber(10);local.get('AdvGY').setNumber(10);tick();
assert.equal(global.get('CheckpointRespawn').value,'waterdeck_12|10|10');
assert.deepEqual(Array.from(global.get('CheckpointActivated').value),['waterdeck_12|10|10']);
assert.deepEqual(flags.map(f=>f.opacity),[150,255]);
require('../vaultaris-adventure-ui.js');
assert.deepEqual(VaultarisAdventureUi.respawnCell(local,global),[10,10]);
console.log('Verified checkpoint switching, inactive flags and latest-checkpoint respawn.');
