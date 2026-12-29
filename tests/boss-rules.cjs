const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm');
const ctx={globalThis:null};ctx.globalThis=ctx;
for(const f of ['vaultaris-control.js','vaultaris-bosses.js'])vm.runInNewContext(fs.readFileSync(f,'utf8'),ctx);
class V{
  constructor(value=0){this.v=value;this.children=new Map();}
  get(k){if(!this.children.has(k))this.children.set(k,new V());return this.children.get(k);}
  getAsNumber(){return Number(this.v)||0;} getAsBoolean(){return !!this.v.vv||this.v===true||this.v===1;}
  getAsString(){return String(this.v);}
  setNumber(v){this.v=v;}setBoolean(v){this.v=v;}setString(v){this.v=v;}
  fromJSObject(v){this.v=structuredClone(v);}
  toJSObject(){return structuredClone(this.v);}
  getChildrenCount(){return Array.isArray(this.v)?this.v.length:0;}
}
const obj=(v)=>({getVariables:()=>v});
const tiles=[];
for(let y=0;y<9;y++)for(let x=0;x<9;x++){
  const v=new V();v.get('GX').setNumber(x);v.get('GY').setNumber(y);tiles.push(obj(v));
}
for(const [x,y,dx,dy] of [[0,0,-1,0],[8,0,1,0],[0,0,0,-1],[0,8,0,1],[0,0,-1,-1]])
  assert.equal(ctx.VaultarisControl.destination(x,y,dx,dy,1,9,9,()=>false),null);
assert.equal(ctx.VaultarisControl.destination(7,4,1,0,2,9,9,()=>false),null);
assert.equal(ctx.VaultarisControl.destination(3,4,1,0,1,9,9,()=>true),null);
for(const id of Object.keys(ctx.VaultarisBosses.kits)){
  const s=new V(),f=new V(),h=new V();
  s.get('BoardCols').setNumber(9);s.get('BoardRows').setNumber(9);
  f.get('GX').setNumber(4);f.get('GY').setNumber(4);
  h.get('GX').setNumber(5);h.get('GY').setNumber(5);
  const scene={getVariables:()=>s,getObjects:n=>n==='Tile'?tiles:[]};
  const boss=obj(f),hero=obj(h),bid='boss_'+id,k=ctx.VaultarisBosses.get(bid);
  assert.equal(k.names.length,6);
  assert.equal(ctx.VaultarisBosses.view(bid,[]).behaviors[0],'Hidden behavior yet to be discovered.');
  const seen=new Set();
  for(let turn=0;turn<24;turn++){
    assert(ctx.VaultarisBosses.plan(scene,boss,hero,bid,id));
    const stage=s.get('Boss6Last').getAsString();seen.add(stage);
    const cells=s.get('CommittedEnemyAffectedCells').toJSObject();
    for(const c of cells)assert(c.X>=0&&c.X<9&&c.Y>=0&&c.Y<9,id+' invalid cell');
    const nx=s.get('EnemyCommitX').getAsNumber(),ny=s.get('EnemyCommitY').getAsNumber();
    assert(nx>=0&&nx<9&&ny>=0&&ny<9,id+' invalid move');
    if(stage==='tell')assert(s.get('Boss6Pending').getAsBoolean());
    f.get('GX').setNumber(nx);f.get('GY').setNumber(ny);
  }
  assert(seen.has('tell')&&seen.has('release')&&seen.has('routine1')&&seen.has('routine2')&&seen.has('routine3'),id+' missing stage');
  const view=ctx.VaultarisBosses.view(bid,[ctx.VaultarisBosses.key(bid,4)]);
  assert(view.behaviors[0].includes(k.names[4]));assert.equal(view.mechanics.length,1);
}
console.log('All 10 boss kits, discovery views and grid boundaries passed.');
