const fs=require('fs'),vm=require('vm');
const d=JSON.parse(fs.readFileSync('data.js','utf8').split('gdjs.projectData = ')[1].split('\n')[0].trim().replace(/;$/,''));
for(const name of ['LevelMapOrder','LevelProgression','TutorialRegistry','MenuVisited']){
 const v=d.variables.find(v=>v.name===name);
 console.log(name,JSON.stringify(v?.children?.slice(0,24).map(c=>name==='TutorialRegistry'?c.children?.map(x=>[x.name,x.value]):name==='LevelProgression'?c.children?.filter(x=>['LevelId','BossDefeated'].includes(x.name)).map(x=>x.value):[c.name,c.value])).slice(0,5000));
}
console.log('mentor',JSON.stringify(d.resources.resources.filter(r=>/01_Mentor_Introduction|Mentor_Introduction\.png/.test(r.name)).slice(0,3).map(r=>[r.name,r.file])));
console.log('boss maps',JSON.stringify(d.variables.find(v=>v.name==='AdventureTestMaps').children.filter(m=>
  ['map_8e_02','map_8e_03','waterdeck_12'].includes(m.children.find(c=>c.name==='MapId')?.value))
  .map(m=>m.children.filter(c=>['MapId','BossId'].includes(c.name)).map(c=>[c.name,c.value]))));
console.log('curl',JSON.stringify(d.variables.find(v=>v.name==='SkillDefinitions').children.find(r=>
  r.children.some(c=>c.name==='SkillId'&&c.value==='skill_curl_up'))).slice(0,3500));
