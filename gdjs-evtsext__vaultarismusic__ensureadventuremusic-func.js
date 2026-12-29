
if (typeof gdjs.evtsExt__VaultarisMusic__EnsureAdventureMusic !== "undefined") {
  gdjs.evtsExt__VaultarisMusic__EnsureAdventureMusic.registeredGdjsCallbacks.forEach(callback =>
    gdjs._unregisterCallback(callback)
  );
}

gdjs.evtsExt__VaultarisMusic__EnsureAdventureMusic = {};
gdjs.evtsExt__VaultarisMusic__EnsureAdventureMusic.idToCallbackMap = new Map();


gdjs.evtsExt__VaultarisMusic__EnsureAdventureMusic.eventsList0 = function(runtimeScene, eventsFunctionContext) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (eventsFunctionContext.globalVariablesForExtension.getFromIndex(1).getAsString() == "COMBAT");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.sound.isMusicOnChannelPaused(runtimeScene, 11);
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.stopMusicOnChannel(runtimeScene, 12);
}
{gdjs.evtTools.sound.continueMusicOnChannel(runtimeScene, 11);
}
{gdjs.evtTools.sound.setMusicOnChannelVolume(runtimeScene, 11, 0);
}
{gdjs.evtTools.sound.fadeMusicVolume(runtimeScene, 11, 100, 0.5);
}
{eventsFunctionContext.globalVariablesForExtension.getFromIndex(1).setString("ADVENTURE");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (eventsFunctionContext.globalVariablesForExtension.getFromIndex(1).getAsString() == "COMBAT");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.sound.isMusicOnChannelPaused(runtimeScene, 11));
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.stopMusicOnChannel(runtimeScene, 12);
}
{gdjs.evtTools.sound.stopMusicOnChannel(runtimeScene, 11);
}
{gdjs.evtTools.sound.playMusicOnChannel(runtimeScene, "BGM_Adventure", 11, true, 0, 1);
}
{gdjs.evtTools.sound.setMusicOnChannelPlayingOffset(runtimeScene, 11, eventsFunctionContext.globalVariablesForExtension.getFromIndex(0).getAsNumber());
}
{gdjs.evtTools.sound.fadeMusicVolume(runtimeScene, 11, 100, 0.5);
}
{eventsFunctionContext.globalVariablesForExtension.getFromIndex(1).setString("ADVENTURE");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (eventsFunctionContext.globalVariablesForExtension.getFromIndex(1).getAsString() != "COMBAT");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (eventsFunctionContext.globalVariablesForExtension.getFromIndex(1).getAsString() != "ADVENTURE");
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.stopMusicOnChannel(runtimeScene, 10);
}
{gdjs.evtTools.sound.stopMusicOnChannel(runtimeScene, 12);
}
{gdjs.evtTools.sound.playMusicOnChannel(runtimeScene, "BGM_Adventure", 11, true, 100, 1);
}
{eventsFunctionContext.globalVariablesForExtension.getFromIndex(1).setString("ADVENTURE");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (eventsFunctionContext.globalVariablesForExtension.getFromIndex(1).getAsString() == "ADVENTURE");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.sound.isMusicOnChannelPlaying(runtimeScene, 11));
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.stopMusicOnChannel(runtimeScene, 10);
}
{gdjs.evtTools.sound.stopMusicOnChannel(runtimeScene, 12);
}
{gdjs.evtTools.sound.playMusicOnChannel(runtimeScene, "BGM_Adventure", 11, true, 100, 1);
}
{eventsFunctionContext.globalVariablesForExtension.getFromIndex(1).setString("ADVENTURE");
}
}

}


};

gdjs.evtsExt__VaultarisMusic__EnsureAdventureMusic.func = function(runtimeScene, parentEventsFunctionContext) {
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


gdjs.evtsExt__VaultarisMusic__EnsureAdventureMusic.eventsList0(runtimeScene, eventsFunctionContext);


return;
}

gdjs.evtsExt__VaultarisMusic__EnsureAdventureMusic.registeredGdjsCallbacks = [];