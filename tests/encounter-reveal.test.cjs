const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const data=JSON.parse(fs.readFileSync(path.join(root,'data.js'),'utf8').split('\n')[0]
  .replace(/^gdjs\.projectData\s*=\s*/,'').replace(/;\s*$/,''));
require('../vaultaris-world-art.js');
require('../vaultaris-encounter-reveal.js');
VaultarisEncounterReveal.install(data);
const defs=data.variables.find(v=>v.name==='EnemyDefinitions').children;
for(const d of defs){
  const id=d.children.find(c=>c.name==='Id')?.value;
  const files=VaultarisEncounterReveal.paths(id);
  assert.ok(files.length,id+' has no reveal art');
  for(const file of files)assert.ok(fs.existsSync(path.join(root,file)),id+' missing '+file);
}
for(const id of ['enemy_saltfinskipper','boss_keelbreaker','enemy_barnaclepup']){
  const files=VaultarisEncounterReveal.paths(id);
  assert.ok(files.length>1,id+' should animate');
  const prefix=id.replace(/^(enemy_|boss_)/,'');
  const batch=data.layouts.find(l=>l.name==='Adventure').objects.find(o=>o.name==='EnemyBatch4');
  const attack=batch.animations.find(a=>a.name.toLowerCase()===prefix+'_attack');
  assert.ok(attack,id+' has no attack animation');
  const resources=new Map(data.resources.resources.map(r=>[r.name,r.file||r.name]));
  assert.deepEqual(files,attack.directions[0].sprites.map(s=>resources.get(s.image)||s.image));
}
console.log('Verified reveal assets for '+defs.length+' enemy definitions.');
