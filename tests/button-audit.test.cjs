const assert=require('node:assert/strict');
require('../vaultaris-button-audit.js');
const audit=globalThis.VaultarisButtonAudit;
let point=[0,0],hidden=false;
const panel={getX:()=>10,getY:()=>20,getWidth:()=>100,getHeight:()=>40,
  getLayer:()=> 'UI',isHidden:()=>hidden};
const scene={getGame:()=>({getInputManager:()=>({getCursorX:()=>point[0],getCursorY:()=>point[1]})}),
  getLayer:()=>({convertCoords:(x,y)=>[x/2,y/2]})};
for(const p of [[20,40],[220,120],[120,80]]){
  point=p;assert.equal(audit.rectHit(panel,scene),true);
}
for(const p of [[19,80],[221,80],[120,39],[120,121]]){
  point=p;assert.equal(audit.rectHit(panel,scene),false);
}
hidden=true;point=[120,80];assert.equal(audit.rectHit(panel,scene),false);
let size=12,position,alignment,vertical,wrap;
const label={getBehavior:()=>({getText:()=> 'Test'}),setWrappingWidth:w=>{wrap=w;},
  setWrapping:()=>{},setTextAlignment:a=>{alignment=a;},setVerticalTextAlignment:a=>{vertical=a;},
  setCharacterSize:s=>{size=s;},getWidth:()=>wrap,getHeight:()=>size*1.2,
  setPosition:(x,y)=>{position=[x,y];}};
const result=audit.fit(label,panel);
assert.equal(alignment,'center');assert.equal(vertical,'top');
assert.ok(result.size>12&&size*1.2<=40*.86);
assert.ok(position[0]>=10&&position[1]>=20);
assert.equal(audit.fit(label,panel).size,result.size);
console.log('Button hit bounds and text fitting passed.');
