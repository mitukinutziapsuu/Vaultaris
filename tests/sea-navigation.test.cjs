const assert=require('node:assert/strict');
require('../vaultaris-sea-arc.js');require('../vaultaris-ocean-scene.js');
const A=VaultarisSeaArc,dirs=[[1,0],[-1,0],[0,1],[0,-1]];
for(let floor=21;floor<=30;floor++){
  const p=A.plan(floor),layout=A.layout(p.w,p.h,p.seed,p.sx,p.sy,p.bx,p.by,floor);
  const queue=[[p.sx,p.sy]],seen=new Set([p.sx+','+p.sy]);
  for(let i=0;i<queue.length;i++)for(const [dx,dy] of dirs){
    const x=queue[i][0]+dx,y=queue[i][1]+dy,k=x+','+y;
    if(['B','G'].includes(layout.grid[y]?.[x])&&!seen.has(k)){seen.add(k);queue.push([x,y]);}
  }
  assert(seen.has(p.bx+','+p.by),'Unreachable boss on '+floor);
  for(const [x,y] of layout.pops)assert(seen.has(x+','+y),'Unreachable dialogue on '+floor);
}
for(const mode of ['line','orbit','zig','drift','float','stalk','veer','surge','spring','weave','guard']){
  for(let step=0;step<12;step++){
    const [x,y]=VaultarisOceanScene.patrolStep(mode,{step,hx:2,hy:3},2,2,5,4);
    assert(Math.abs(x)+Math.abs(y)<=1,mode+' must step cardinally');
  }
}
console.log('Ten full-size maps have reachable bosses and dialogue sites; patrol steps are legal.');
