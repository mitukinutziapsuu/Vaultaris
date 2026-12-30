const assert=require('node:assert/strict');
let now=100,graphics=[];
Object.defineProperty(globalThis,'performance',{value:{now:()=>now},configurable:true});
globalThis.PIXI={Graphics:class {
  constructor(){this.position={set:(x,y)=>{this.xy=[x,y];}};this.scale={x:1};this.curves=0;}
  clear(){this.curves=0;} lineStyle(){} moveTo(){} quadraticCurveTo(){this.curves++;}
  destroy(){this.destroyed=true;}
}};
require('../vaultaris-animated-art.js');
const scene={getLayer:()=>({getRendererObject:()=>({addChild:g=>graphics.push(g)})})};
VaultarisAnimatedArt.queueImpact(scene,48,48,96,1,0);
VaultarisAnimatedArt.queueImpact(scene,144,48,96,-1,0,240);
assert.equal(scene.__adventureImpacts[1].width,240);
now=5000; // A slow frame before rendering must not consume the effect.
VaultarisAnimatedArt.updateImpacts(scene);
assert.equal(graphics.length,2);
assert.deepEqual(graphics.map(g=>g.xy),[[144,48],[48,48]]);
assert.ok(graphics.every(g=>g.curves===3));
now=5300;VaultarisAnimatedArt.updateImpacts(scene);
assert.equal(scene.__adventureImpacts.length,2);
now=5500;VaultarisAnimatedArt.updateImpacts(scene);
assert.equal(scene.__adventureImpacts.length,0);
assert.ok(graphics.every(g=>g.destroyed));
console.log('Independent simultaneous slash impacts passed.');
