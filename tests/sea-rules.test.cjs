const assert=require('assert'),path=require('path'),fs=require('fs');
for(const n of ['vaultaris-sea-arc','vaultaris-sea-creatures','vaultaris-water-kits',
  'vaultaris-sea-boss-rules','vaultaris-bosses','vaultaris-sea-scenery'])require('../'+n+'.js');
VaultarisSeaArc.installKits();
require('../vaultaris-sea-animation-manifest.js');
const atlases=Object.values(VaultarisSeaAnimationManifest);
assert.equal(atlases.length,40);
assert.equal(new Set(atlases.map(a=>a.file)).size,40);
for(const a of atlases){
  const png=fs.readFileSync(path.join(__dirname,'..',a.file));
  assert.equal(png.readUInt32BE(16),1024,a.file);
  assert.equal(png.readUInt32BE(20),1024,a.file);
  assert.deepEqual([...new Set(Object.values(a.actions))].sort(),[3,4,5,6,7],a.file);
}
assert.equal(VaultarisSeaArc.creatures.length,30);
assert.equal(VaultarisSeaArc.majorSet.size,9);
assert.equal(VaultarisSeaArc.bosses.length,10);
assert(VaultarisSeaScenery.descriptions.every(a=>a.length===24&&new Set(a).size===24));
for(let i=0;i<30;i++){
  const id=VaultarisSeaArc.id(VaultarisSeaArc.creatures[i][0]),kit=VaultarisWaterKits[id];
  assert(kit&&VaultarisSeaCreatures.describe(kit.shape)&&VaultarisSeaCreatures.describe(kit.cshape));
  for(const [fx,fy] of [[1,0],[-1,0],[0,1],[0,-1]])for(const shape of [kit.shape,kit.cshape]){
    const cells=VaultarisSeaCreatures.shape(shape,{x:2,y:2,hx:1,hy:1,fx,fy,valid:(x,y)=>x>=0&&y>=0&&x<5&&y<5});
    assert(cells.every(c=>c.X>=0&&c.Y>=0&&c.X<5&&c.Y<5));
    assert.equal(new Set(cells.map(c=>c.X+','+c.Y)).size,cells.length);
  }
}
for(let floor=21;floor<=30;floor++){
  const grid=VaultarisSeaArc.build(42,42,900+floor*31,5,35,36,4,floor);
  assert(['G','B'].includes(grid[35][5]));assert(['G','B'].includes(grid[4][36]));
  const queue=[[5,35]],seen=new Set(['5,35']);
  for(let i=0;i<queue.length;i++)for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
    const x=queue[i][0]+dx,y=queue[i][1]+dy,key=x+','+y;
    if(!seen.has(key)&&['G','B'].includes(grid[y]?.[x])){seen.add(key);queue.push([x,y]);}
  }
  assert(seen.has('36,4'),'Unreachable boss on '+floor);
  assert(VaultarisSeaArc.pick(floor,0));
}
for(const name of ['farewell.wav','waves.wav','title-storm.webp',
  ...Array.from({length:9},(_,i)=>'farewell-'+String(i+1).padStart(2,'0')+'.webp'),
  ...Array.from({length:14},(_,i)=>'shore-'+String(i+1).padStart(2,'0')+'.webp')])
  assert(fs.existsSync(path.join(__dirname,'../assets/SeaStory',name)),name);
console.log('Sea rules, ten routes, 30 creature kits, prop descriptions and cinematic assets passed.');
