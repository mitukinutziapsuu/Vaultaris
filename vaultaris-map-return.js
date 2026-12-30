/* Only restore a battle position into the map that created the snapshot. */
globalThis.VaultarisMapReturn=(()=>{
  function fresh(game){
    const v=game.getVariables();
    for(const k of ['EncounterActive','AdvResumePending','AdvNextLevelPending','AdvExitToMenu'])
      v.get(k).setBoolean(false);
    for(const k of ['EncounterResult','SnapMapId','SnapEnemyId','SnapGroupInfo'])
      v.get(k).setString('');
  }
  function ready(scene){
    const s=scene.getVariables(),v=scene.getGame().getVariables();
    if(!s.get('AdvMapLoaded').getAsBoolean())return false;
    const map=s.get('AdvLoadedMapId').getAsString(),snap=v.get('SnapMapId').getAsString();
    const result=v.get('EncounterResult').getAsString();
    if(!map||snap!==map||v.get('AdvMapId').getAsString()!==map){
      if(v.get('EncounterActive').getAsBoolean()||result){
        v.get('EncounterActive').setBoolean(false);
        v.get('EncounterResult').setString('');
        v.get('SnapGroupInfo').setString('');
        s.get('AdvCombatActive').setBoolean(false);
        s.get('AdvEncounterPending').setBoolean(false);
        s.get('RevealActive').setBoolean(false);
      }
      return false;
    }
    return !!result;
  }
  function position(scene){
    const s=scene.getVariables(),v=scene.getGame().getVariables();
    const ts=s.get('AdvTile').getAsNumber()||96;
    const x=Math.round(v.get('SnapGX').getAsNumber()),y=Math.round(v.get('SnapGY').getAsNumber());
    let grid;try{grid=JSON.parse(s.get('AdvWalkJSON').getAsString());}catch{}
    const valid=(a,b)=>Number.isInteger(a)&&Number.isInteger(b)&&grid?.[b]?.[a]===1;
    if(valid(x,y))return [x,y,x*ts,y*ts];
    const [a,b]=VaultarisAdventureUi.respawnCell(s,v);
    if(valid(a,b))return [a,b,a*ts,b*ts];
    if(grid)for(let j=0;j<grid.length;j++)for(let i=0;i<grid[j].length;i++)
      if(valid(i,j))return [i,j,i*ts,j*ts];
    return [0,0,0,0];
  }
  return {ready,position,fresh};
})();
