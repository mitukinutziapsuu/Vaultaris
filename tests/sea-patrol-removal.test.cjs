const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..');
require('../vaultaris-ocean-scene.js');
const home=VaultarisOceanScene.home;
function vars(values){
  return {has:k=>Object.hasOwn(values,k),get:k=>({
    getAsNumber:()=>Number(values[k]||0),getAsString:()=>String(values[k]??''),
    getAsBoolean:()=>!!values[k],setNumber:n=>values[k]=n,setString:s=>values[k]=s,
    setBoolean:b=>values[k]=b
  })};
}
const objects=[
  {EnemyId:'enemy_sea_sawtoothreeffish',GX:15,GY:12,SeaHomeX:13,SeaHomeY:12},
  {EnemyId:'enemy_sea_sawtoothreeffish',GX:21,GY:12,SeaHomeX:20,SeaHomeY:12}
].map(data=>({getVariables:()=>vars(data),deleteFromScene(){this.deleted=true;}}));
assert.deepEqual(home(objects[0].getVariables()),[13,12]);
assert.deepEqual(home(vars({GX:7,GY:8})),[7,8]);
const global=vars({EncounterResult:'victory',SnapEnemyId:'enemy_sea_sawtoothreeffish',
  SnapEnemyGX:13,SnapEnemyGY:12,SnapDir:'Down',SnapZoom:1});
const sceneVars=vars({}),hero={setPosition(){}},layer={setCameraX(){},setCameraY(){},setCameraZoom(){}};
const scene={getGame:()=>({getVariables:()=>global}),getVariables:()=>sceneVars,
  getObjects:n=>n==='Adventurer'?[hero]:n==='EnemyBatch4'?objects:[],getLayer:()=>layer};
const context={gdjs:{AdventureCode:{}},VaultarisOceanScene:VaultarisOceanScene,
  VaultarisMapReturn:{ready:()=>true,position:()=>[1,1,96,96]},
  VaultarisEncounters:{candidates:()=>objects}};
const source=fs.readFileSync(path.join(root,'code8.js'),'utf8');
const start=source.indexOf('gdjs.AdventureCode.userFunc0x56c1af0 = function');
const end=source.indexOf('\n};',start)+3;
assert(start>=0&&end>start);
vm.runInNewContext(source.slice(start,end),context);
context.gdjs.AdventureCode.userFunc0x56c1af0(scene);
assert.equal(objects[0].deleted,true,'Moved defeated creature must be removed');
assert(!objects[1].deleted,'Same species at another home must remain');
console.log('Patrolling Sawtooth Reef Fish removed by home cell; other instances preserved.');
