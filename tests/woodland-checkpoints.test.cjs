const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const data=JSON.parse(fs.readFileSync(path.join(root,'data.js'),'utf8').split('\n')[0]
  .replace(/^gdjs\.projectData\s*=\s*/,'').replace(/;\s*$/,''));
require('../vaultaris-decks.js');
const maps=data.variables.find(v=>v.name==='AdventureTestMaps').children;
for(let level=2;level<=10;level++){
  const id='map_8e_'+String(level).padStart(2,'0');
  const m=maps.find(m=>m.children.some(c=>c.name==='MapId'&&c.value===id));
  const get=k=>m.children.find(c=>c.name===k)?.value;
  const grid=m.children.find(c=>c.name==='Rows').children.map(c=>[...c.value]);
  const sx=get('StartX'),sy=get('StartY'),bx=get('BossX'),by=get('BossY');
  let seed=2166136261;for(const ch of id)seed=Math.imul(seed^ch.charCodeAt(0),16777619);
  const points=VaultarisDecks.woodlandCheckpoints(grid,sx,sy,bx,by,seed);
  const reach=VaultarisDecks.distances(grid,sx,sy);
  assert.equal(points.length,7,id);
  assert.equal(new Set(points.map(p=>p.join(','))).size,7,id);
  for(const [x,y] of points){
    assert.ok(Math.max(Math.abs(x-sx),Math.abs(y-sy))>=5,id+' near spawn');
    assert.ok(reach[y][x]>=0,id+' inaccessible');
    assert.ok(Math.max(Math.abs(x-bx),Math.abs(y-by))>2,id+' boss overlap');
  }
  let min=Infinity;
  for(let i=0;i<7;i++)for(let j=0;j<i;j++)
    min=Math.min(min,Math.hypot(points[i][0]-points[j][0],points[i][1]-points[j][1]));
  assert.ok(min>=5,id+' clustered');
  console.log(id,'7 checkpoints; minimum pair spacing',min.toFixed(1));
}
