const assert=require('node:assert/strict');
require('../vaultaris-sea-arc.js');require('../vaultaris-progression.js');require('../vaultaris-afk.js');require('../vaultaris-achievements.js');
class V{
  constructor(x){this.x=x;}
  get(k){if(!this.x||typeof this.x!=='object')this.x={};if(!(k in this.x))this.x[k]=0;return new V(this.x[k]);}
  getChild(k){return this.get(k);}
  getChildAt(i){return this.get(Object.keys(this.x)[i]);}
  hasChild(k){return !!this.x&&typeof this.x==='object'&&k in this.x;}
  getChildrenCount(){return this.x&&typeof this.x==='object'?Object.keys(this.x).length:0;}
  getAsNumber(){return Number(this.x)||0;}
  getAsBoolean(){return this.x===true;}
  getAsString(){return String(this.x??'');}
  setNumber(n){this.x=n;}
  setBoolean(b){this.x=b;}
  setString(s){this.x=s;}
}
// Mutable game-variable stand-in.
const raw={LevelProgression:Array.from({length:30},(_,i)=>({LevelId:'level_'+(i+1),BossDefeated:false})),
  StatusXP:0,AfkActive:false,AfkFloor:0,AfkStartTime:0,AfkCarry:0,AfkEarned:0,
  EnemyVictoryCounts:{},AlmanacUnlocked:[],DiscoveredBehaviors:[],HeroLevel:1,InsightLevel:0};
// Keep primitive writes attached to their parent, as GDevelop variables do.
class Ref extends V{
  constructor(parent,key){super(parent[key]);this.parent=parent;this.key=key;}
  setNumber(n){this.parent[this.key]=n;}setBoolean(b){this.parent[this.key]=b;}setString(s){this.parent[this.key]=s;}
}
V.prototype.get=function(k){if(!this.x||typeof this.x!=='object')throw Error('not object');
  if(!(k in this.x))this.x[k]=0;return new Ref(this.x,k);};
Ref.prototype.get=function(k){this.x=this.parent[this.key];return V.prototype.get.call(this,k);};
Ref.prototype.getChild=Ref.prototype.get;
Ref.prototype.getChildAt=function(i){this.x=this.parent[this.key];return V.prototype.getChildAt.call(this,i);};
Ref.prototype.hasChild=function(k){this.x=this.parent[this.key];return V.prototype.hasChild.call(this,k);};
Ref.prototype.getChildrenCount=function(){this.x=this.parent[this.key];return V.prototype.getChildrenCount.call(this);};
const v=new V(raw);
assert.equal(VaultarisAfk.unlocked(v),false);
raw.LevelProgression[19].BossDefeated=true;
assert.equal(VaultarisAfk.unlocked(v),false,'Level 10 itself must be conquered');
raw.LevelProgression[9].BossDefeated=true;
assert.equal(VaultarisAfk.highest(v),20);assert.equal(VaultarisAfk.unlocked(v),true);
assert(VaultarisAfk.start(v,1000));assert.equal(raw.AfkFloor,20);
assert.equal(VaultarisAfk.settle(v,61000),3);assert.equal(raw.StatusXP,3);
assert(Math.abs(raw.AfkCarry-1/3)<1e-8);
VaultarisAfk.stop(v,181000);assert.equal(raw.StatusXP,10);assert.equal(raw.AfkActive,false);
assert(raw.HeroLevel>1&&raw.StatusPoints>0,'AFK EXP levels the hero and awards status points');
assert.equal(VaultarisAfk.settle(v,9999999),0);
assert(VaultarisAfk.start(v,10000000));VaultarisAfk.stop(v,10003000);
assert(Math.abs(raw.AfkCarry-1/6)<1e-8,'fraction survives stop and restart');
for(let f=1;f<=30;f++)assert(VaultarisAfk.pool(v,f).length>0||f>20);
assert.equal(VaultarisAchievements.rows.length,30);
assert.equal(VaultarisAchievements.rows.filter(r=>r[4]).length,10);
assert.equal(new Set(VaultarisAchievements.rows.map(r=>r[0])).size,30);
const fs=require('node:fs'),path=require('node:path');
require('../vaultaris-world-art.js');require('../vaultaris-sea-animation-manifest.js');
globalThis.gdjs={projectData:JSON.parse(fs.readFileSync(path.join(__dirname,'../data.js'),'utf8')
  .split('\n')[0].replace(/^gdjs\.projectData\s*=\s*/,'').replace(/;\s*$/,''))};
for(let floor=1;floor<=30;floor++)for(const id of VaultarisAfk.pool(v,floor)){
  const img=VaultarisAfk.firstEnemyImage(id);
  assert(img&&fs.existsSync(path.join(__dirname,'..',img)),floor+' '+id+' missing '+img);
}
assert.match(VaultarisAfk.firstEnemyImage('enemy_barnaclepup'),/-BarnaclePup_Enemies_/,
  'AFK uses the transparent original instead of the opaque level copy');
raw.EnemyVictoryCounts={a:3,b:5};raw.AlmanacUnlocked=['a','b'];raw.DiscoveredBehaviors=['a1','a2','b1'];
const m=VaultarisAchievements.metrics(v);
assert.equal(m.boss,2);assert.equal(m.wins,8);assert.equal(m.registered,2);assert.equal(m.behaviors,3);
console.log('AFK gate, floor, time rewards, fractional carry and 30 achievements passed.');
