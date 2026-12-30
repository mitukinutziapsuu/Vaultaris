const assert=require('node:assert/strict'),fs=require('node:fs');
require('../vaultaris-buffs.js');
const data=JSON.parse(fs.readFileSync('data.js','utf8').split('gdjs.projectData = ')[1].split('\n')[0].trim().replace(/;$/,''));
VaultarisBuffs.install(data);VaultarisBuffs.install(data);
const defs=data.variables.find(v=>v.name==='SkillDefinitions').children;
const field=(d,k)=>d.children.find(c=>c.name===k)?.value;
for(const name of ['cross_arms','riposte','flow_state','insanity','crouch_start','learn_enemy','overstimulation'])
  assert.equal(defs.filter(d=>field(d,'SkillId')==='skill_'+name).length,1);
assert.equal(field(defs.find(d=>field(d,'SkillId')==='skill_riposte'),'MaxUses'),1);
class V{
  constructor(n=0){this.n=n;this.c=new Map();}
  get(k){if(!this.c.has(k))this.c.set(k,new V());return this.c.get(k);}
  hasChild(k){return this.c.has(k);}
  getChild(k){return this.get(k);}
  setString(n){this.n=n;}
  getAsNumber(){return Number(this.n);}
  getAsString(){return String(this.n);}
  setNumber(n){this.n=n;}
  setBoolean(n){this.n=n;}
}
const g=new V(),s=new V(),h=new V();
const scene={getGame:()=>({getVariables:()=>g}),getVariables:()=>s,getObjects:n=>n==='HeroToken'?[{getVariables:()=>h}]:[]};
g.get('SelectedHeroId').n='hero_bully';
const equip=k=>{VaultarisBuffs.setBuff(g,'hero_bully','skill_'+k);};
equip('flow_state');assert.equal(VaultarisBuffs.cost(scene,3),1.5);
equip('learn_enemy');for(let i=0;i<3;i++){
  VaultarisBuffs.witness(scene,true);VaultarisBuffs.witness(scene,true);
  VaultarisBuffs.cleanup(scene,false);
}
assert.equal(VaultarisBuffs.parryMultiplier(scene,g),1.3);
VaultarisBuffs.reset(scene);
equip('overstimulation');for(let i=0;i<3;i++){assert.equal(VaultarisBuffs.speedMultiplier(scene,g),1.3);VaultarisBuffs.cleanup(scene,false);}
assert.equal(VaultarisBuffs.speedMultiplier(scene,g),1);
equip('crouch_start');assert.equal(VaultarisBuffs.crouched(scene),true);
VaultarisBuffs.cleanup(scene,true);assert.equal(VaultarisBuffs.crouched(scene),false);
VaultarisBuffs.apply(scene,['skill_riposte']);assert.equal(VaultarisBuffs.reflect(scene,2,2,true),false);
assert.equal(VaultarisBuffs.reflect(scene,3,2,true),true);
VaultarisBuffs.cleanup(scene,false);assert.equal(VaultarisBuffs.reflect(scene,3,2,true),false);
equip('insanity');s.get('BattleState').n='PlayerPlanning';h.get('Energy').n=0;
assert.equal(VaultarisBuffs.insanity(scene),true);
for(let i=0;i<5;i++)VaultarisBuffs.cleanup(scene,false);
assert.equal(VaultarisBuffs.state(scene).cycle,0);
console.log('Buff registration, costs, timing, reflection and cycle passed.');
