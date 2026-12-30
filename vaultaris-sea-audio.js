// Register these optional GDevelop audio resources to enable the floor tracks.
globalThis.VaultarisSeaAudio=(()=>{
  const adventureResources=[
    [11,20,'BGM_Adventure_11_20'],
    [21,30,'BGM_Adventure_21_30']
  ];
  const octopusBosses=new Set(['boss_sea_octopus','boss_sea_octopusfinal']);
  const offsets=new Map();
  let playingTrack=null,installed=false,preScene=null;
  const mode=scene=>scene.getGame().getVariablesForExtension('VaultarisMusic').getFromIndex(1);
  const enabled=()=>!globalThis.VaultarisAudio||VaultarisAudio.enabled();
  const boss=scene=>scene&&octopusBosses.has(scene.getGame().getVariables().get('SnapEnemyId').getAsString());
  function track(scene){
    const id=scene.getGame().getVariables().get('CurrentLevelId').getAsString();
    const floor=Number((/^level_(\d+)$/.exec(id)||[])[1]);
    const name=adventureResources.find(([a,b])=>floor>=a&&floor<=b)?.[2];
    return name&&gdjs.projectData.resources.resources.some(r=>r.name===name)?name:null;
  }
  function remember(scene){
    if(playingTrack&&mode(scene).getAsString()==='ADVENTURE'&&
      gdjs.evtTools.sound.isMusicOnChannelPlaying(scene,11)){
      offsets.set(playingTrack,gdjs.evtTools.sound.getMusicOnChannelPlayingOffset(scene,11));
    }
  }
  function beginCombat(scene){
    if(!scene)return;
    scene.__seaPreCombat=true;
    preScene=scene;
    remember(scene);
    gdjs.evtsExt__VaultarisMusic__EnterCombatMusic.func(scene,null);
  }
  function silence(scene){
    if(!scene)return;
    for(const ch of [10,11,12])gdjs.evtTools.sound.stopMusicOnChannel(scene,ch);
    mode(scene).setString('SEA_SILENT');
  }
  function install(){
    if(installed)return;
    installed=true;
    const adventure=gdjs.evtsExt__VaultarisMusic__EnsureAdventureMusic;
    const enter=gdjs.evtsExt__VaultarisMusic__EnterCombatMusic;
    const ensure=adventure.func,combat=enter.func;
    enter.func=function(scene,context){
      if(preScene&&scene!==preScene){preScene.__seaPreCombat=false;preScene=null;}
      // The two Octopus victory cinematics have their own silent audio state.
      if(boss(scene)&&scene.getVariables().get('BattleState').getAsString()==='EncounterVictory')return;
      remember(scene);
      return combat(scene,context);
    };
    adventure.func=function(scene,context){
      if(scene.__seaPreCombat||!enabled())return;
      const selected=track(scene),m=mode(scene);
      if(!selected){
        if(playingTrack&&playingTrack!=='BGM_Adventure'){
          remember(scene);gdjs.evtTools.sound.stopMusicOnChannel(scene,11);m.setString('');
        }
        playingTrack='BGM_Adventure';
        return ensure(scene,context);
      }
      const sound=gdjs.evtTools.sound;
      if(playingTrack===selected&&m.getAsString()==='ADVENTURE'&&sound.isMusicOnChannelPlaying(scene,11))return;
      if(playingTrack!==selected)remember(scene);
      sound.stopMusicOnChannel(scene,10);sound.stopMusicOnChannel(scene,12);
      sound.stopMusicOnChannel(scene,11);
      scene.getGame().getSoundManager().playMusicOnChannel(selected,11,true,100,1);
      const offset=offsets.get(selected)||0;
      if(offset>0)sound.setMusicOnChannelPlayingOffset(scene,11,offset);
      playingTrack=selected;m.setString('ADVENTURE');
    };
  }
  return {install,beginCombat,silence,adventureResources};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=globalThis.VaultarisSeaAudio;
