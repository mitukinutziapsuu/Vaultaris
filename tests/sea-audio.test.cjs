const assert=require('node:assert/strict');
let mode='',level='level_12',enemy='',phase='',playing=false;
const calls=[],m={getAsString:()=>mode,setString:v=>mode=v};
const game={
  getVariables:()=>({get:k=>({getAsString:()=>k==='CurrentLevelId'?level:enemy})}),
  getVariablesForExtension:()=>({getFromIndex:()=>m}),
  getSoundManager:()=>({playMusicOnChannel:(...args)=>{calls.push(args);playing=true;}})
};
const scene={getGame:()=>game,getVariables:()=>({get:()=>({getAsString:()=>phase})})};
globalThis.gdjs={
  projectData:{resources:{resources:[{name:'BGM_Adventure_11_20'},{name:'BGM_Adventure_21_30'}]}},
  evtTools:{sound:{
    isMusicOnChannelPlaying:()=>playing,getMusicOnChannelPlayingOffset:()=>42,
    setMusicOnChannelPlayingOffset:(s,ch,n)=>calls.push(['offset',n]),
    stopMusicOnChannel:(s,ch)=>{calls.push(['stop',ch]);if(ch===11)playing=false;}
  }},
  evtsExt__VaultarisMusic__EnsureAdventureMusic:{func:()=>calls.push(['default'])},
  evtsExt__VaultarisMusic__EnterCombatMusic:{func:()=>{calls.push(['combat']);mode='COMBAT';}}
};
const audio=require('../vaultaris-sea-audio.js');audio.install();
const ensure=gdjs.evtsExt__VaultarisMusic__EnsureAdventureMusic.func;
ensure(scene);assert(calls.some(c=>c[0]==='BGM_Adventure_11_20'));
const n=calls.length;ensure(scene);assert.equal(calls.length,n,'Do not restart the track');
enemy='boss_sea_octopus';audio.beginCombat(scene);
const after=calls.length;ensure(scene);assert.equal(calls.length,after,'Pre-fight must keep combat audio');
const battle={...scene};gdjs.evtsExt__VaultarisMusic__EnterCombatMusic.func(battle);
assert.equal(scene.__seaPreCombat,false);
phase='EncounterVictory';audio.silence(battle);
const silent=calls.length;gdjs.evtsExt__VaultarisMusic__EnterCombatMusic.func(battle);
assert.equal(calls.length,silent,'Octopus victory must stay silent');
level='level_24';ensure(scene);
assert(calls.some(c=>c[0]==='BGM_Adventure_21_30'));
level='level_5';ensure(scene);assert.equal(calls.at(-1)[0],'default');
console.log('Sea audio routing, continuity, silence and floor resources verified.');
