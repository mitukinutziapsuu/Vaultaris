const assert=require('node:assert/strict');
require('../vaultaris-bramble-shell.js');
let now=0;
Object.defineProperty(globalThis,'performance',{value:{now:()=>now},configurable:true});
class Graphics {
  constructor(){this.polygons=0;}
  clear(){this.polygons=0;}
  lineStyle(){} beginFill(){} endFill(){} moveTo(){} lineTo(){}
  drawPolygon(){this.polygons++;}
}
globalThis.PIXI={Graphics};
const values=new Map([['CombatId','enemy_brambleback'],['ShellHitsLeft',1]]);
const vars={get:k=>({getAsString:()=>String(values.get(k)),getAsNumber:()=>Number(values.get(k)),setNumber:n=>values.set(k,n)})};
const foe={getUniqueId:()=>7,getVariables:()=>vars,getX:()=>10,getY:()=>20,getWidth:()=>100,getHeight:()=>100,setOpacity(n){this.opacity=n;}};
const layer={addChild(o){this.child=o;}};
const art={visible:true,alpha:1,x:10,y:20,scale:{x:1,y:1},texture:{width:100,height:100}};
const scene={getObjects:n=>n==='EnemyToken'?[foe]:[],getLayer:()=>({getRendererObject:()=>layer}),__worldArt:{sprites:new Map([[7,art]])}};
VaultarisBrambleShell.update(scene);
assert.equal(layer.child.visible,true);
assert.equal(art.alpha,1);
assert.equal(VaultarisBrambleShell.absorb(scene,foe),true);
assert.equal(values.get('ShellHitsLeft'),0);
now=200;VaultarisBrambleShell.update(scene);
assert.equal(layer.child.visible,true);
assert.ok(layer.child.polygons>=10);
assert.ok(Math.abs(art.alpha-180/255)<1e-9);
assert.equal(VaultarisBrambleShell.absorb(scene,foe),false);
now=1300;VaultarisBrambleShell.update(scene);
assert.equal(layer.child.visible,false);
assert.ok(Math.abs(art.alpha-180/255)<1e-9);
delete scene.__worldArt;VaultarisBrambleShell.update(scene);
assert.equal(foe.opacity,180);
console.log('Brambleback first-hit break, fade and persistent opacity passed.');
