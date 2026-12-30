const assert=require('node:assert/strict');
let now=100;
Object.defineProperty(globalThis,'performance',{value:{now:()=>now},configurable:true});
globalThis.PIXI={Texture:{from:path=>({path,valid:true})}};
require('../vaultaris-animated-art.js');
let weapon='unarmed';
const scene={getGame:()=>({getVariables:()=>({get:()=>({getAsString:()=>weapon})})})};
VaultarisAnimatedArt.queueAdventureAttack(scene,-1,0);
for(let i=0;i<8;i++){
  now=100+i*75;
  const frame=VaultarisAnimatedArt.adventureSwing(scene,'bully');
  assert.ok(frame.texture.path.endsWith('frame-'+String(8+i).padStart(2,'0')+'.png'));
  assert.equal(frame.flip,true);
}
now=700;
assert.equal(VaultarisAnimatedArt.adventureSwing(scene,'bully'),null);
weapon='stone';VaultarisAnimatedArt.queueAdventureAttack(scene,1,0);
const first=VaultarisAnimatedArt.adventureSwing(scene,'bully');
VaultarisAnimatedArt.queueAdventureAttack(scene,-1,0);
now=800;
assert.equal(VaultarisAnimatedArt.adventureSwing(scene,'bully').flip,false);
now=1300;
assert.equal(VaultarisAnimatedArt.adventureSwing(scene,'bully').flip,true);
assert.ok(first.texture.path.endsWith('frame-16.png'));
console.log('Adventure attacks play a complete weapon-specific loop before returning to motion.');
