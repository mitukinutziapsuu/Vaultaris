const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
require('../vaultaris-sea-animation-manifest.js');
const catalog=require('../vaultaris-sea-prop-catalog.js'),P=require('../vaultaris-sea-props.js');
assert.equal(Object.keys(catalog).length,40);
for(const [id,p] of Object.entries(catalog)){
  const actions=VaultarisSeaAnimationManifest[id]?.actions||{};
  assert(Object.keys(actions).includes(p.skill),id+' missing skill '+p.skill);
  assert(P.match(id,p.skill),id);
  assert(P.match(id,p.skill+' Reversal'),id+' reversal');
  assert.equal(P.match(id,'unrelated'),null,id);
  const png=fs.readFileSync(path.join(__dirname,'..','assets','SeaProps',id+'.png'));
  assert.equal(png.readUInt32BE(16),512,id);
  assert.equal(png.readUInt32BE(20),128,id);
  assert.equal(png[25],6,id);
}
assert(P.paths(['sea_abyssshark']).includes('assets/SeaProps/sea_tideturtle.png'));
console.log('40 transparent prop sheets and skill mappings verified.');
