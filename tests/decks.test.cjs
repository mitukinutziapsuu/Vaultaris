const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const data=JSON.parse(fs.readFileSync(path.join(root,'data.js'),'utf8').split('\n')[0]
  .replace(/^gdjs\.projectData\s*=\s*/,'').replace(/;\s*$/,''));
require('../vaultaris-decks.js');
const maps=data.variables.find(v=>v.name==='AdventureTestMaps').children;
for(let level=11;level<=20;level++){
  const id=level===11?'level_11_tutorial':'waterdeck_'+level;
  const m=maps.find(m=>m.children.some(c=>c.name==='MapId'&&c.value===id));
  const get=k=>m.children.find(c=>c.name===k)?.value;
  const sx=get('StartX'),sy=get('StartY'),bx=get('BossX'),by=get('BossY');
  const grid=level===11?m.children.find(c=>c.name==='Rows').children.map(c=>[...c.value]):
    VaultarisDecks.build(get('W'),get('H'),get('RiverSeed'),sx,sy,bx,by);
  const d=VaultarisDecks.distances(grid,sx,sy);
  assert.ok(d[by][bx]>=0,id+' boss unreachable');
  const points=VaultarisDecks.checkpoints(grid,sx,sy,bx,by,get('RiverSeed')||1101,
    [[sx,sy,2],[bx,by,2],...(level===11?[[2,4,2],[10,6,2]]:[])]);
  assert.equal(points.length,7,id+' checkpoint count');
  assert.equal(new Set(points.map(p=>p.join(','))).size,7,id+' duplicate');
  for(const [x,y] of points)assert.ok(d[y][x]>=0,id+' unreachable checkpoint');
  console.log(id,grid[0].length+'×'+grid.length,points.map(p=>p.join(',')).join(' | '));
}
for(let i=1;i<=8;i++)assert.ok(fs.existsSync(path.join(root,'assets/CheckpointFlags/flag-'+i+'-v2.png')));
