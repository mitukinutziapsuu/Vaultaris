const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const source=fs.readFileSync(path.join(root,'data.js'),'utf8').split('\n')[0];
const data=JSON.parse(source.replace(/^gdjs\.projectData\s*=\s*/,'').replace(/;\s*$/,''));
require('../vaultaris-crowd.js');
require('../vaultaris-story.js');
VaultarisCrowd.install(data);
assert.equal(data.layouts.find(l=>l.name==='Adventure').instances.some(i=>i.name==='NpcPortrait'),false,
  'Legacy placeholder portrait must not be instantiated');
const objects=data.layouts.find(l=>l.name==='Adventure').objects;
const token=objects.find(o=>o.name==='NpcToken');
const portrait=objects.find(o=>o.name==='NpcPortrait');
const names=['Deckhand','HarborKeeper','DeckTrainer','StoneMerchant','WanderingArtificer',
  ...Array.from({length:15},(_,i)=>'Resident'+String(i+1).padStart(2,'0'))];
for(const name of names){
  const idle=name+'_Idle',index=VaultarisCrowd.portraitIndex(idle);
  assert.notEqual(index,undefined,name);
  const a=portrait.animations[index];
  const first=token.animations.find(x=>x.name===idle).directions[0].sprites[0].image;
  assert.equal(a.directions[0].sprites.length,1,name);
  assert.equal(a.directions[0].sprites[0].image,first,name);
  assert.ok(fs.existsSync(path.join(root,first)),first);
}
const levelOne=VaultarisCrowd.forMap('map_8e_01');
for(const npc of levelOne){
  const first=token.animations.find(a=>a.name===npc.animation)?.directions[0].sprites[0].image;
  const portraitAnimation=portrait.animations[VaultarisCrowd.portraitIndex(npc.animation)];
  assert.ok(first,npc.name);
  assert.equal(portraitAnimation.directions[0].sprites[0].image,first,npc.name);
}
const patient=levelOne.find(n=>n.name==='Patient Fighter');
assert.ok(patient,'Level 1 Patient Fighter');
assert.equal(patient.animation,'Resident07_Idle');
assert.equal(token.animations.find(a=>a.name===patient.animation).directions[0].sprites[0].image,
  'assets/ResidentIdle/Resident07_Idle_01.png');
console.log('Verified '+names.length+' NPC dialogue portraits match their first idle frame.');
