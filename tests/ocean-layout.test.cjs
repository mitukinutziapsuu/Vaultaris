const assert=require('node:assert/strict');
require('../vaultaris-sea-arc.js');
require('../vaultaris-decks.js');
const arc=VaultarisSeaArc;
for(let floor=21;floor<=30;floor++){
  const p=arc.plan(floor),args=[p.w,p.h,p.seed,p.sx,p.sy,p.bx,p.by,floor];
  const l=arc.layout(...args),{grid,landmarks,decorations,pops}=l;
  assert.deepEqual(grid,arc.build(...args),'stable layout');
  const dist=VaultarisDecks.distances(grid,p.sx,p.sy);
  assert(dist[p.by][p.bx]>=0,'boss reachable '+floor);
  assert.equal(dist.flat().filter(x=>x>=0).length,grid.flat().filter(x=>x==='B').length,'all water connected '+floor);
  for(const type of ['arcH','arcV','spike','island'])assert(landmarks.some(q=>q.type===type),type+' '+floor);
  for(const q of decorations)assert.equal(grid[q.y][q.x],'B');
  const cp=arc.checkpoints(grid,p.sx,p.sy,p.bx,p.by,p.seed);
  assert.equal(cp.length,7);
  for(const [x,y] of cp){assert(dist[y][x]>=5);assert(Math.max(Math.abs(x-p.sx),Math.abs(y-p.sy))>=5);}
  if(floor>=22&&floor<=29)assert(pops.length>=3&&pops.length<=5);
  else assert.equal(pops.length,0);
  for(const [x,y] of pops)assert.equal(grid[y][x],'B');
  const variants=new Set();
  for(let y=0;y<p.h;y++)for(let x=0;x<p.w;x++)variants.add(arc.waterVariant(floor,x,y,p.seed));
  assert.equal(variants.size,8);
  console.log(floor,p.name,landmarks.length,decorations.length,'checkpoints',cp.length,'pops',pops.length);
}
