const assert=require('node:assert/strict');
require('../vaultaris-sea-animation-manifest.js');
const S=require('../vaultaris-sea-states.js');
const base={battle:true,presentation:'PlayerPlanning',phase:'',action:'Stay',attackId:'',moving:false};
assert.equal(S.state(base),'idle');
assert.equal(S.state({...base,presentation:'PresAttack',phase:'strike'}),'idle');
assert.equal(S.state({...base,presentation:'PresMove',moving:false}),'idle');
assert.equal(S.state({...base,presentation:'PresMove',moving:true}),'movement');
const attack={...base,action:'Attack',attackId:'test'};
assert.equal(S.state({...attack,presentation:'RevealIntents'}),'windup');
assert.equal(S.state({...attack,presentation:'PresAttack',phase:'windup'}),'windup');
assert.equal(S.state({...attack,presentation:'PresAttack',phase:'strike'}),'attack');
assert.equal(S.state({...base,recovering:true}),'recovery');
for(const kind of ['hit','deflect','defeat'])assert.equal(S.state({...base,feedback:kind}),kind);
assert.deepEqual([S.direction(-1,0),S.direction(1,0),S.direction(0,-1),S.direction(0,1)],
  ['left','right','back','front']);
const entries=Object.entries(globalThis.VaultarisSeaAnimationManifest);
assert.equal(entries.length,40);
for(const [id,entry] of entries){
  for(const [skill,row] of Object.entries(entry.actions)){
    assert.equal(S.skillRow(id,skill),row,id+' / '+skill);
    const p=S.plan(id,'attack',skill,200,1000,550);
    assert(p.line>=0&&p.line<8&&p.frame>=0&&p.frame<8);
  }
  for(const mode of ['idle','movement','windup','attack','recovery','hit','deflect','defeat']){
    const p=S.plan(id,mode,'',100,1000,550);
    assert(p.line>=0&&p.line<8&&p.frame>=0&&p.frame<8,id+' '+mode);
    assert(p.alpha>=0&&p.alpha<=1);
  }
}
console.log('Sea animation states and skill mappings passed for '+entries.length+' enemies.');
