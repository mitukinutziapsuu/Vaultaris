const assert=require('node:assert/strict');
const fs=require('node:fs');
require('../vaultaris-shields.js');
require('../vaultaris-learning.js');
const data=JSON.parse(fs.readFileSync('data.js','utf8').split('gdjs.projectData = ')[1].split('\n')[0].trim().replace(/;$/,''));
VaultarisShields.install(data);
VaultarisShields.install(data);
const defs=data.variables.find(v=>v.name==='SkillDefinitions').children;
const field=(r,k)=>r.children.find(c=>c.name===k)?.value;
for(const id of ['skill_iron_mantle','skill_reclamation_ward']){
  const matches=defs.filter(r=>field(r,'SkillId')===id);
  assert.equal(matches.length,1);
  assert.equal(matches[0].children.find(c=>c.name==='Tags').children[0].value,'Buff');
}
class V {
  constructor(value=0){this.value=value;this.children=new Map();}
  get(k){if(!this.children.has(k))this.children.set(k,new V());return this.children.get(k);}
  getChild(k){return this.get(k);}
  hasChild(k){return this.children.has(k);}
  setNumber(n){this.value=n;}
  setBoolean(n){this.value=n;}
  getAsNumber(){return Number(this.value);}
  getAsBoolean(){return !!this.value;}
  getAsString(){return String(this.value);}
}
const gv=new V(),hv=new V();
gv.get('SelectedHeroId').value='bully';
hv.get('MaxEnergy').value=10;hv.get('Energy').value=3;
const hero={getVariables:()=>hv};
const scene={getObjects:()=>[hero],getGame:()=>({getVariables:()=>gv})};
VaultarisShields.apply(scene,['skill_iron_mantle']);
assert.equal(hv.get('ShieldTurns').value,2);
VaultarisShields.cleanup(hero);assert.equal(hv.get('Defended').value,true);
VaultarisShields.cleanup(hero);assert.equal(hv.get('Defended').value,false);
gv.get('HeroSkillMastery').get('bully').get('skill_reclamation_ward').get('Level').value=3;
VaultarisShields.apply(scene,['skill_reclamation_ward']);
assert.equal(hv.get('Energy').value,7);
assert.equal(hv.get('ShieldTurns').value,1);
console.log('Shield registration, duration and recovery passed.');
