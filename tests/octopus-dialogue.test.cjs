const assert=require('assert');
require('../vaultaris-sea-arc.js');
const dialogue=require('../vaultaris-octopus-dialogue.js');
for(let floor=21;floor<=30;floor++){
  const p=VaultarisSeaArc.plan(floor);
  const layout=()=>VaultarisSeaArc.layout(p.w,p.h,p.seed,p.sx,p.sy,p.bx,p.by,floor);
  const {pops,grid}=layout();
  assert.deepEqual(pops,layout().pops,'Seed must be repeatable');
  if(floor>=22&&floor<=29)assert(pops.length>0&&pops.length<=30,'Count on '+floor);
  else assert.equal(pops.length,0,'Count on '+floor);
  for(const [x,y] of pops)assert.equal(grid[y][x],'B');
  for(let i=0;i<pops.length;i++)for(let j=0;j<i;j++)
    assert(Math.max(Math.abs(pops[i][0]-pops[j][0]),Math.abs(pops[i][1]-pops[j][1]))>=12);
  if(!pops.length)continue;
  assert(dialogue.story[floor]);
  const lines=Array.from({length:30},(_,i)=>dialogue.line(floor,i));
  assert.equal(new Set(lines).size,30);
  assert.notEqual(dialogue.line(floor,0,0),dialogue.line(floor,0,1));
}
console.log('Octopus placement and dialogue checks passed for Levels 21–30.');
