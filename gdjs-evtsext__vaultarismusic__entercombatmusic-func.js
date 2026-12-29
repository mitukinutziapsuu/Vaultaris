
if (typeof gdjs.evtsExt__VaultarisMusic__EnterCombatMusic !== "undefined") {
  gdjs.evtsExt__VaultarisMusic__EnterCombatMusic.registeredGdjsCallbacks.forEach(callback =>
    gdjs._unregisterCallback(callback)
  );
}

gdjs.evtsExt__VaultarisMusic__EnterCombatMusic = {};
gdjs.evtsExt__VaultarisMusic__EnterCombatMusic.idToCallbackMap = new Map();


gdjs.evtsExt__VaultarisMusic__EnterCombatMusic.userFunc0x6cd95a8 = function GDJSInlineCode(runtimeScene, eventsFunctionContext) {
"use strict";
  const gv = runtimeScene.getGame().getVariables();
  let track = 'BGM_Combat';
  try {
    const eid = gv.get('SnapEnemyId').getAsString();
    const reg = gv.get('BattleMusicOverrides');
    if (eid !== '' && reg.hasChild(eid)) { const t = reg.getChild(eid).getAsString(); if (t !== '') track = t; }
  } catch (e) {}
  runtimeScene.getGame().getSoundManager().playMusicOnChannel(track, 12, true, 100, 1);
};
gdjs.evtsExt__VaultarisMusic__EnterCombatMusic.eventsList0 = function(runtimeScene, eventsFunctionContext) {

{


gdjs.evtsExt__VaultarisMusic__EnterCombatMusic.userFunc0x6cd95a8(runtimeScene, eventsFunctionContext);

}


{


let isConditionTrue_0 = false;
{
{eventsFunctionContext.globalVariablesForExtension.getFromIndex(1).setString("COMBAT");
}
}

}


};gdjs.evtsExt__VaultarisMusic__EnterCombatMusic.eventsList1 = function(runtimeScene, eventsFunctionContext) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (eventsFunctionContext.globalVariablesForExtension.getFromIndex(1).getAsString() != "COMBAT");
}
if (isConditionTrue_0) {
{eventsFunctionContext.globalVariablesForExtension.getFromIndex(0).setNumber(gdjs.evtTools.sound.getMusicOnChannelPlayingOffset(runtimeScene, 11));
}
{gdjs.evtTools.sound.pauseMusicOnChannel(runtimeScene, 11);
}
{gdjs.evtTools.sound.stopMusicOnChannel(runtimeScene, 10);
}
{gdjs.evtTools.sound.stopMusicOnChannel(runtimeScene, 12);
}

{ //Subevents
gdjs.evtsExt__VaultarisMusic__EnterCombatMusic.eventsList0(runtimeScene, eventsFunctionContext);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (eventsFunctionContext.globalVariablesForExtension.getFromIndex(1).getAsString() == "COMBAT");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.sound.isMusicOnChannelPlaying(runtimeScene, 11);
}
if (isConditionTrue_0) {
{eventsFunctionContext.globalVariablesForExtension.getFromIndex(0).setNumber(gdjs.evtTools.sound.getMusicOnChannelPlayingOffset(runtimeScene, 11));
}
{gdjs.evtTools.sound.pauseMusicOnChannel(runtimeScene, 11);
}
}

}


};

gdjs.evtsExt__VaultarisMusic__EnterCombatMusic.func = function(runtimeScene, parentEventsFunctionContext) {
  if (globalThis.VaultarisAudio && !VaultarisAudio.enabled()) return;
let scopeInstanceContainer = null;
var eventsFunctionContext = {
  _objectsMap: {
},
  _objectArraysMap: {
},
  _behaviorNamesMap: {
},
  globalVariablesForExtension: runtimeScene.getGame().getVariablesForExtension("VaultarisMusic"),
  sceneVariablesForExtension: runtimeScene.getScene().getVariablesForExtension("VaultarisMusic"),
  localVariables: [],
  getObjects: function(objectName) {
    return eventsFunctionContext._objectArraysMap[objectName] || [];
  },
  getObjectsLists: function(objectName) {
    return eventsFunctionContext._objectsMap[objectName] || null;
  },
  getBehaviorName: function(behaviorName) {
    return eventsFunctionContext._behaviorNamesMap[behaviorName] || behaviorName;
  },
  createObject: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    if (objectsList) {
      const object = parentEventsFunctionContext && !(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName)) ?
        parentEventsFunctionContext.createObject(objectsList.firstKey()) :
        runtimeScene.createObject(objectsList.firstKey());
      if (object) {
        objectsList.get(objectsList.firstKey()).push(object);
        if (!(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName))) {
          eventsFunctionContext._objectArraysMap[objectName].push(object);
        }
      }
      return object;
    }
    return null;
  },
  getInstancesCountOnScene: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    let count = 0;
    if (objectsList) {
      for(const objectName in objectsList.items)
        count += parentEventsFunctionContext && !(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName)) ?
parentEventsFunctionContext.getInstancesCountOnScene(objectName) :
        runtimeScene.getInstancesCountOnScene(objectName);
    }
    return count;
  },
  getLayer: function(layerName) {
    return runtimeScene.getLayer(layerName);
  },
  getArgument: function(argName) {
    return "";
  },
  getOnceTriggers: function() { return runtimeScene.getOnceTriggers(); }
};


gdjs.evtsExt__VaultarisMusic__EnterCombatMusic.eventsList1(runtimeScene, eventsFunctionContext);


return;
}

gdjs.evtsExt__VaultarisMusic__EnterCombatMusic.registeredGdjsCallbacks = [];