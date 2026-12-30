
if (typeof gdjs.evtsExt__VaultarisMusic__RequestMenuMusic !== "undefined") {
  gdjs.evtsExt__VaultarisMusic__RequestMenuMusic.registeredGdjsCallbacks.forEach(callback =>
    gdjs._unregisterCallback(callback)
  );
}

gdjs.evtsExt__VaultarisMusic__RequestMenuMusic = {};
gdjs.evtsExt__VaultarisMusic__RequestMenuMusic.idToCallbackMap = new Map();


gdjs.evtsExt__VaultarisMusic__RequestMenuMusic.eventsList0 = function(runtimeScene, eventsFunctionContext) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (eventsFunctionContext.globalVariablesForExtension.getFromIndex(1).getAsString() != "MENU") || !gdjs.evtTools.sound.isMusicOnChannelPlaying(runtimeScene, 10);
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.stopMusicOnChannel(runtimeScene, 11);
}
{gdjs.evtTools.sound.stopMusicOnChannel(runtimeScene, 12);
}
{gdjs.evtTools.sound.playMusicOnChannel(runtimeScene, "BGM_Menu", 10, true, 100, 1);
}
{eventsFunctionContext.globalVariablesForExtension.getFromIndex(1).setString("MENU");
}
}

}


};

gdjs.evtsExt__VaultarisMusic__RequestMenuMusic.func = function(runtimeScene, parentEventsFunctionContext) {
  if (globalThis.VaultarisAudio && !VaultarisAudio.enabled()) return;
  if (globalThis.VaultarisAudio) VaultarisAudio.noteMenu(runtimeScene);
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


gdjs.evtsExt__VaultarisMusic__RequestMenuMusic.eventsList0(runtimeScene, eventsFunctionContext);
if (globalThis.VaultarisAudio) VaultarisAudio.menuStarted(runtimeScene);


return;
}

gdjs.evtsExt__VaultarisMusic__RequestMenuMusic.registeredGdjsCallbacks = [];
