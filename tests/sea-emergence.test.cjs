const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {readPng}=require('../build-sea-hit-reactions.cjs');
globalThis.PIXI={
  Texture:class {static from(){return {valid:true,baseTexture:{}}} constructor(base,rect){this.frame=rect}},
  Rectangle:class {constructor(x,y,w,h){Object.assign(this,{x,y,w,h})}},
  SCALE_MODES:{NEAREST:0}
};
require('../vaultaris-sea-emergence.js');
const E=VaultarisSeaEmergence;
assert.equal(E.ids.size,11);
for(const id of E.ids){
  const p=readPng(fs.readFileSync(path.join(__dirname,'..','assets','SeaEmergence',id+'.png')));
  assert.equal(p.w,1024,id);assert.equal(p.h,128,id);
  const frames=Array.from({length:8},(_,i)=>{
    const b=Buffer.alloc(128*128*4);
    for(let y=0;y<128;y++)p.data.copy(b,y*128*4,(y*1024+i*128)*4,(y*1024+(i+1)*128)*4);
    return b;
  });
  assert(new Set(frames.map(b=>b.toString('base64'))).size>=5,id);
  assert(frames[7].some((v,i)=>i%4===3&&v>0),id);
  assert(frames[7].some((v,i)=>i%4===3&&v===0),id);
  assert.equal(E.strip(id).length,8,id);
}
let combat=false;
const scene={getVariables:()=>({get:()=>({getAsBoolean:()=>combat})})},obj={};
assert.equal(E.pose(scene,obj,'unknown',10,0),null);
assert.equal(E.pose(scene,obj,'sea_sandray',12,0).index,0);
for(let t=50;t<=500;t+=50)E.pose(scene,obj,'sea_sandray',9,t);
assert.equal(E.pose(scene,obj,'sea_sandray',9,550),null);
for(let t=600;t<=1300;t+=50)E.pose(scene,obj,'sea_sandray',15,t);
assert.equal(E.pose(scene,obj,'sea_sandray',15,1350).index,0);
assert.equal(E.pose(scene,obj,'sea_sandray',4,1400),null);
combat=true;
assert.equal(E.pose(scene,{},'sea_sandray',20,1450),null);
console.log('11 transparent emergence sequences and approach/retreat timing verified.');
