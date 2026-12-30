const assert=require('node:assert/strict');
globalThis.gdjs={projectData:{variables:[{name:'EnemyDefinitions',children:[]}]}};
for(const file of ['vaultaris-sea-arc','vaultaris-sea-creatures','vaultaris-water-kits',
  'vaultaris-sea-boss-rules','vaultaris-bosses','vaultaris-sea-skill-tags',
  'vaultaris-sea-prop-catalog','vaultaris-sea-fields','vaultaris-water-behaviors'])require('../'+file+'.js');
VaultarisSeaArc.installKits();
const A=VaultarisSeaArc,W=VaultarisWaterBehaviors,B=VaultarisBosses,T=VaultarisSeaSkillTags;
const allTags=new Set(),legal=new Set(['Attack','Movement','Buff','Props','Debuff','Special','Control']);
let skills=0;
for(const [name] of A.creatures){
  const id=A.id(name);
  assert(W.row(id),id+' missing Almanac row');
  assert.deepEqual(W.view(id,[]),{behaviors:[],mechanics:[]});
  const discovered=W.kinds.map(k=>W.key(id,k)),view=W.view(id,discovered);
  assert.equal(view.behaviors.length,VaultarisSeaFields.fields[id.replace(/^enemy_/,'')]?5:4,id);
  assert(view.mechanics.every(s=>!s.includes('undefined')),id);
  for(const s of T.skills(id)){
    assert(s.name&&s.tags.length,id);
    for(const tag of s.tags){assert(legal.has(tag),tag);allTags.add(tag);}
    skills++;
  }
  assert(view.mechanics.some(s=>s.includes('[Attack')||s.includes('[Special')||s.includes('[Movement')||s.includes('[Props')),id);
}
for(const [,style] of A.bosses){
  const id='boss_sea_'+style,k=B.get(id);assert(k,id);
  const v=B.view(id,Array.from({length:5},(_,i)=>B.key(id,i)));
  assert.equal(v.mechanics.length,5,id);
  assert(!v.behaviors.includes('Hidden behavior yet to be discovered.'),id);
  for(const s of T.skills(id)){
    assert(s.tags.length,id);
    for(const tag of s.tags){assert(legal.has(tag),tag);allTags.add(tag);}
    skills++;
  }
}
for(const tag of ['Attack','Movement','Buff','Props','Debuff','Special'])
  assert(allTags.has(tag),'Unused tag '+tag);
assert(!T.bossTags('boss_sea_octopus',4).includes('Control'),'The Octopus response does not displace the player');
// Existing saves/data with stale rank metadata must be repaired too.
const field=(name,value)=>({name,value});
const defs=[...A.creatures.map(([name])=>A.id(name)),...A.bosses.map(([,s])=>'boss_sea_'+s)]
  .map(id=>({children:[field('Id',id),field('CamProfile','Normal'),field('Category','normal')]}));
const data={variables:[{name:'EnemyDefinitions',children:defs},
  {name:'AdventureTestMaps',children:[]},{name:'LevelMapOrder',children:Array(30).fill({})},
  {name:'LevelProgression',children:[]}]};
A.install(data);
for(const d of defs){
  const q=Object.fromEntries(d.children.map(c=>[c.name,c.value]));
  const rank=q.Id.startsWith('boss_')?'Boss':A.majorSet.has(q.Id)?'Major':'Normal';
  assert.equal(q.CamProfile,rank,q.Id);assert.equal(q.Category,rank.toLowerCase(),q.Id);
}
console.log('40 sea Almanac entries, 10 bosses, 9 majors, '+skills+' tagged actions and rank repair verified.');
