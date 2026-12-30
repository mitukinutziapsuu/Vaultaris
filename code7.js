gdjs.LevelsListCode = {};
gdjs.LevelsListCode.localVariables = [];
gdjs.LevelsListCode.idToCallbackMap = new Map();
gdjs.LevelsListCode.GDLevelsTitleTextObjects1= [];
gdjs.LevelsListCode.GDLevelsTitleTextObjects2= [];
gdjs.LevelsListCode.GDLevelsTitleTextObjects3= [];
gdjs.LevelsListCode.GDLevelsTitleTextObjects4= [];
gdjs.LevelsListCode.GDBtnBackLevelsObjects1= [];
gdjs.LevelsListCode.GDBtnBackLevelsObjects2= [];
gdjs.LevelsListCode.GDBtnBackLevelsObjects3= [];
gdjs.LevelsListCode.GDBtnBackLevelsObjects4= [];
gdjs.LevelsListCode.GDLevelSlot1Objects1= [];
gdjs.LevelsListCode.GDLevelSlot1Objects2= [];
gdjs.LevelsListCode.GDLevelSlot1Objects3= [];
gdjs.LevelsListCode.GDLevelSlot1Objects4= [];
gdjs.LevelsListCode.GDLevelSlot2Objects1= [];
gdjs.LevelsListCode.GDLevelSlot2Objects2= [];
gdjs.LevelsListCode.GDLevelSlot2Objects3= [];
gdjs.LevelsListCode.GDLevelSlot2Objects4= [];
gdjs.LevelsListCode.GDLevelSlot3Objects1= [];
gdjs.LevelsListCode.GDLevelSlot3Objects2= [];
gdjs.LevelsListCode.GDLevelSlot3Objects3= [];
gdjs.LevelsListCode.GDLevelSlot3Objects4= [];
gdjs.LevelsListCode.GDLevelSlot4Objects1= [];
gdjs.LevelsListCode.GDLevelSlot4Objects2= [];
gdjs.LevelsListCode.GDLevelSlot4Objects3= [];
gdjs.LevelsListCode.GDLevelSlot4Objects4= [];
gdjs.LevelsListCode.GDLevelSlot5Objects1= [];
gdjs.LevelsListCode.GDLevelSlot5Objects2= [];
gdjs.LevelsListCode.GDLevelSlot5Objects3= [];
gdjs.LevelsListCode.GDLevelSlot5Objects4= [];
gdjs.LevelsListCode.GDLevelSlot6Objects1= [];
gdjs.LevelsListCode.GDLevelSlot6Objects2= [];
gdjs.LevelsListCode.GDLevelSlot6Objects3= [];
gdjs.LevelsListCode.GDLevelSlot6Objects4= [];
gdjs.LevelsListCode.GDLevelSlot7Objects1= [];
gdjs.LevelsListCode.GDLevelSlot7Objects2= [];
gdjs.LevelsListCode.GDLevelSlot7Objects3= [];
gdjs.LevelsListCode.GDLevelSlot7Objects4= [];
gdjs.LevelsListCode.GDLevelSlot8Objects1= [];
gdjs.LevelsListCode.GDLevelSlot8Objects2= [];
gdjs.LevelsListCode.GDLevelSlot8Objects3= [];
gdjs.LevelsListCode.GDLevelSlot8Objects4= [];
gdjs.LevelsListCode.GDLevelSlot9Objects1= [];
gdjs.LevelsListCode.GDLevelSlot9Objects2= [];
gdjs.LevelsListCode.GDLevelSlot9Objects3= [];
gdjs.LevelsListCode.GDLevelSlot9Objects4= [];
gdjs.LevelsListCode.GDLevelSlot10Objects1= [];
gdjs.LevelsListCode.GDLevelSlot10Objects2= [];
gdjs.LevelsListCode.GDLevelSlot10Objects3= [];
gdjs.LevelsListCode.GDLevelSlot10Objects4= [];
gdjs.LevelsListCode.GDBtnStartAdventureObjects1= [];
gdjs.LevelsListCode.GDBtnStartAdventureObjects2= [];
gdjs.LevelsListCode.GDBtnStartAdventureObjects3= [];
gdjs.LevelsListCode.GDBtnStartAdventureObjects4= [];
gdjs.LevelsListCode.GDLevelPopupTextObjects1= [];
gdjs.LevelsListCode.GDLevelPopupTextObjects2= [];
gdjs.LevelsListCode.GDLevelPopupTextObjects3= [];
gdjs.LevelsListCode.GDLevelPopupTextObjects4= [];
gdjs.LevelsListCode.GDBtnPageNextObjects1= [];
gdjs.LevelsListCode.GDBtnPageNextObjects2= [];
gdjs.LevelsListCode.GDBtnPageNextObjects3= [];
gdjs.LevelsListCode.GDBtnPageNextObjects4= [];
gdjs.LevelsListCode.GDMenuBgObjects1= [];
gdjs.LevelsListCode.GDMenuBgObjects2= [];
gdjs.LevelsListCode.GDMenuBgObjects3= [];
gdjs.LevelsListCode.GDMenuBgObjects4= [];
gdjs.LevelsListCode.GDMenuDimObjects1= [];
gdjs.LevelsListCode.GDMenuDimObjects2= [];
gdjs.LevelsListCode.GDMenuDimObjects3= [];
gdjs.LevelsListCode.GDMenuDimObjects4= [];
gdjs.LevelsListCode.GDlong_9595buttonObjects1= [];
gdjs.LevelsListCode.GDlong_9595buttonObjects2= [];
gdjs.LevelsListCode.GDlong_9595buttonObjects3= [];
gdjs.LevelsListCode.GDlong_9595buttonObjects4= [];
gdjs.LevelsListCode.GDshort_9595buttonObjects1= [];
gdjs.LevelsListCode.GDshort_9595buttonObjects2= [];
gdjs.LevelsListCode.GDshort_9595buttonObjects3= [];
gdjs.LevelsListCode.GDshort_9595buttonObjects4= [];
gdjs.LevelsListCode.GDBtnTabPanelObjects1= [];
gdjs.LevelsListCode.GDBtnTabPanelObjects2= [];
gdjs.LevelsListCode.GDBtnTabPanelObjects3= [];
gdjs.LevelsListCode.GDBtnTabPanelObjects4= [];
gdjs.LevelsListCode.GDPanelStandardObjects1= [];
gdjs.LevelsListCode.GDPanelStandardObjects2= [];
gdjs.LevelsListCode.GDPanelStandardObjects3= [];
gdjs.LevelsListCode.GDPanelStandardObjects4= [];
gdjs.LevelsListCode.GDPanelWideObjects1= [];
gdjs.LevelsListCode.GDPanelWideObjects2= [];
gdjs.LevelsListCode.GDPanelWideObjects3= [];
gdjs.LevelsListCode.GDPanelWideObjects4= [];
gdjs.LevelsListCode.GDPanelStripObjects1= [];
gdjs.LevelsListCode.GDPanelStripObjects2= [];
gdjs.LevelsListCode.GDPanelStripObjects3= [];
gdjs.LevelsListCode.GDPanelStripObjects4= [];


gdjs.LevelsListCode.userFunc0x30954d8 = function GDJSInlineCode(runtimeScene) {
"use strict";
  // PRE-8I FIX 2B CORRECTIVE — touch/mouse arbitration, first in the sheet: a touch-derived mouse press
  // is released every frame while any finger is down, so a pinch can never select a level or navigate.
  // A genuine single-finger tap is replayed as one trusted press on release.
  const im = runtimeScene.getGame().getInputManager();
  const MOUSE_TOUCH = (gdjs.InputManager && gdjs.InputManager.MOUSE_TOUCH_ID !== undefined) ? gdjs.InputManager.MOUSE_TOUCH_ID : 1;
  const ids = (im.getAllTouchIdentifiers() || []).filter(function (tid) { return tid !== MOUSE_TOUCH; });
  const st = runtimeScene.__pre8i2cTouch || (runtimeScene.__pre8i2cTouch = { down: false, multi: false, x: 0, y: 0, synth: false });
  const LEFT = (gdjs.InputManager && gdjs.InputManager.MOUSE_LEFT_BUTTON !== undefined) ? gdjs.InputManager.MOUSE_LEFT_BUTTON : 0;
  if (ids.length > 0) {
    const a = ids[0];
    const baseLayer = runtimeScene.getLayer('');
    const borderX = baseLayer.getCameraX() - baseLayer.getCameraWidth() / 2;
    const borderY = baseLayer.getCameraY() - baseLayer.getCameraHeight() / 2;
    if (!st.down) { st.bx = borderX; st.by = borderY; }
    st.x = im.getTouchX(a) + st.bx;
    st.y = im.getTouchY(a) + st.by;
    if (ids.length >= 2) st.multi = true;
    st.down = true;
    st.synth = false;
    im.onMouseButtonReleased(LEFT);
  } else if (st.down) {
    st.down = false;
    const tap = !st.multi;
    st.multi = false;
    if (tap && st.x > 0) {
      im.onMouseMove(st.x, st.y);
      im.onMouseButtonPressed(LEFT);
      st.synth = 2;
    }
  } else if (st.synth > 0) {
    st.synth -= 1;
    if (st.synth === 0) im.onMouseButtonReleased(LEFT);
  }
  try { runtimeScene.getVariables().get('PinchActive').setBoolean(ids.length >= 2); } catch (ePinch) {}
};
gdjs.LevelsListCode.eventsList0 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(101).getChild(0).getChild("IsUnlocked").getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("LevelSlot1"), gdjs.LevelsListCode.GDLevelSlot1Objects2);
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot1Objects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot1Objects2[i].getBehavior("Text").setText(runtimeScene.getGame().getVariables().getFromIndex(101).getChild(0).getChild("DisplayName").getAsString());
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot1Objects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot1Objects2[i].getBehavior("Opacity").setOpacity(255);
}
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
gdjs.copyArray(runtimeScene.getObjects("LevelSlot1"), gdjs.LevelsListCode.GDLevelSlot1Objects2);
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot1Objects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot1Objects2[i].getBehavior("Text").setText(runtimeScene.getGame().getVariables().getFromIndex(101).getChild(0).getChild("DisplayName").getAsString() + " — Locked");
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot1Objects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot1Objects2[i].getBehavior("Opacity").setOpacity(128);
}
}
elseEventsChainSatisfied = true;
}
}

}


{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(101).getChild(1).getChild("IsUnlocked").getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("LevelSlot2"), gdjs.LevelsListCode.GDLevelSlot2Objects2);
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot2Objects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot2Objects2[i].getBehavior("Text").setText(runtimeScene.getGame().getVariables().getFromIndex(101).getChild(1).getChild("DisplayName").getAsString());
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot2Objects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot2Objects2[i].getBehavior("Opacity").setOpacity(255);
}
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
gdjs.copyArray(runtimeScene.getObjects("LevelSlot2"), gdjs.LevelsListCode.GDLevelSlot2Objects2);
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot2Objects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot2Objects2[i].getBehavior("Text").setText(runtimeScene.getGame().getVariables().getFromIndex(101).getChild(1).getChild("DisplayName").getAsString() + " — Locked");
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot2Objects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot2Objects2[i].getBehavior("Opacity").setOpacity(128);
}
}
elseEventsChainSatisfied = true;
}
}

}


{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(101).getChild(2).getChild("IsUnlocked").getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("LevelSlot3"), gdjs.LevelsListCode.GDLevelSlot3Objects2);
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot3Objects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot3Objects2[i].getBehavior("Text").setText(runtimeScene.getGame().getVariables().getFromIndex(101).getChild(2).getChild("DisplayName").getAsString());
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot3Objects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot3Objects2[i].getBehavior("Opacity").setOpacity(255);
}
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
gdjs.copyArray(runtimeScene.getObjects("LevelSlot3"), gdjs.LevelsListCode.GDLevelSlot3Objects2);
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot3Objects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot3Objects2[i].getBehavior("Text").setText(runtimeScene.getGame().getVariables().getFromIndex(101).getChild(2).getChild("DisplayName").getAsString() + " — Locked");
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot3Objects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot3Objects2[i].getBehavior("Opacity").setOpacity(128);
}
}
elseEventsChainSatisfied = true;
}
}

}


{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(101).getChild(3).getChild("IsUnlocked").getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("LevelSlot4"), gdjs.LevelsListCode.GDLevelSlot4Objects2);
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot4Objects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot4Objects2[i].getBehavior("Text").setText(runtimeScene.getGame().getVariables().getFromIndex(101).getChild(3).getChild("DisplayName").getAsString());
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot4Objects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot4Objects2[i].getBehavior("Opacity").setOpacity(255);
}
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
gdjs.copyArray(runtimeScene.getObjects("LevelSlot4"), gdjs.LevelsListCode.GDLevelSlot4Objects2);
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot4Objects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot4Objects2[i].getBehavior("Text").setText(runtimeScene.getGame().getVariables().getFromIndex(101).getChild(3).getChild("DisplayName").getAsString() + " — Locked");
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot4Objects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot4Objects2[i].getBehavior("Opacity").setOpacity(128);
}
}
elseEventsChainSatisfied = true;
}
}

}


{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(101).getChild(4).getChild("IsUnlocked").getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("LevelSlot5"), gdjs.LevelsListCode.GDLevelSlot5Objects2);
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot5Objects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot5Objects2[i].getBehavior("Text").setText(runtimeScene.getGame().getVariables().getFromIndex(101).getChild(4).getChild("DisplayName").getAsString());
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot5Objects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot5Objects2[i].getBehavior("Opacity").setOpacity(255);
}
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
gdjs.copyArray(runtimeScene.getObjects("LevelSlot5"), gdjs.LevelsListCode.GDLevelSlot5Objects1);
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot5Objects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot5Objects1[i].getBehavior("Text").setText(runtimeScene.getGame().getVariables().getFromIndex(101).getChild(4).getChild("DisplayName").getAsString() + " — Locked");
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot5Objects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot5Objects1[i].getBehavior("Opacity").setOpacity(128);
}
}
elseEventsChainSatisfied = true;
}
}

}

}

};gdjs.LevelsListCode.eventsList1 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(101).getChild(5).getChild("IsUnlocked").getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("LevelSlot6"), gdjs.LevelsListCode.GDLevelSlot6Objects2);
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot6Objects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot6Objects2[i].getBehavior("Text").setText(runtimeScene.getGame().getVariables().getFromIndex(101).getChild(5).getChild("DisplayName").getAsString());
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot6Objects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot6Objects2[i].getBehavior("Opacity").setOpacity(255);
}
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
gdjs.copyArray(runtimeScene.getObjects("LevelSlot6"), gdjs.LevelsListCode.GDLevelSlot6Objects2);
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot6Objects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot6Objects2[i].getBehavior("Text").setText(runtimeScene.getGame().getVariables().getFromIndex(101).getChild(5).getChild("DisplayName").getAsString() + " — Locked");
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot6Objects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot6Objects2[i].getBehavior("Opacity").setOpacity(128);
}
}
elseEventsChainSatisfied = true;
}
}

}


{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(101).getChild(6).getChild("IsUnlocked").getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("LevelSlot7"), gdjs.LevelsListCode.GDLevelSlot7Objects2);
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot7Objects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot7Objects2[i].getBehavior("Text").setText(runtimeScene.getGame().getVariables().getFromIndex(101).getChild(6).getChild("DisplayName").getAsString());
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot7Objects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot7Objects2[i].getBehavior("Opacity").setOpacity(255);
}
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
gdjs.copyArray(runtimeScene.getObjects("LevelSlot7"), gdjs.LevelsListCode.GDLevelSlot7Objects2);
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot7Objects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot7Objects2[i].getBehavior("Text").setText(runtimeScene.getGame().getVariables().getFromIndex(101).getChild(6).getChild("DisplayName").getAsString() + " — Locked");
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot7Objects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot7Objects2[i].getBehavior("Opacity").setOpacity(128);
}
}
elseEventsChainSatisfied = true;
}
}

}


{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(101).getChild(7).getChild("IsUnlocked").getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("LevelSlot8"), gdjs.LevelsListCode.GDLevelSlot8Objects2);
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot8Objects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot8Objects2[i].getBehavior("Text").setText(runtimeScene.getGame().getVariables().getFromIndex(101).getChild(7).getChild("DisplayName").getAsString());
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot8Objects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot8Objects2[i].getBehavior("Opacity").setOpacity(255);
}
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
gdjs.copyArray(runtimeScene.getObjects("LevelSlot8"), gdjs.LevelsListCode.GDLevelSlot8Objects2);
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot8Objects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot8Objects2[i].getBehavior("Text").setText(runtimeScene.getGame().getVariables().getFromIndex(101).getChild(7).getChild("DisplayName").getAsString() + " — Locked");
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot8Objects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot8Objects2[i].getBehavior("Opacity").setOpacity(128);
}
}
elseEventsChainSatisfied = true;
}
}

}


{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(101).getChild(8).getChild("IsUnlocked").getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("LevelSlot9"), gdjs.LevelsListCode.GDLevelSlot9Objects2);
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot9Objects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot9Objects2[i].getBehavior("Text").setText(runtimeScene.getGame().getVariables().getFromIndex(101).getChild(8).getChild("DisplayName").getAsString());
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot9Objects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot9Objects2[i].getBehavior("Opacity").setOpacity(255);
}
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
gdjs.copyArray(runtimeScene.getObjects("LevelSlot9"), gdjs.LevelsListCode.GDLevelSlot9Objects2);
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot9Objects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot9Objects2[i].getBehavior("Text").setText(runtimeScene.getGame().getVariables().getFromIndex(101).getChild(8).getChild("DisplayName").getAsString() + " — Locked");
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot9Objects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot9Objects2[i].getBehavior("Opacity").setOpacity(128);
}
}
elseEventsChainSatisfied = true;
}
}

}


{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(101).getChild(9).getChild("IsUnlocked").getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("LevelSlot10"), gdjs.LevelsListCode.GDLevelSlot10Objects2);
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot10Objects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot10Objects2[i].getBehavior("Text").setText(runtimeScene.getGame().getVariables().getFromIndex(101).getChild(9).getChild("DisplayName").getAsString());
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot10Objects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot10Objects2[i].getBehavior("Opacity").setOpacity(255);
}
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
gdjs.copyArray(runtimeScene.getObjects("LevelSlot10"), gdjs.LevelsListCode.GDLevelSlot10Objects1);
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot10Objects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot10Objects1[i].getBehavior("Text").setText(runtimeScene.getGame().getVariables().getFromIndex(101).getChild(9).getChild("DisplayName").getAsString() + " — Locked");
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot10Objects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot10Objects1[i].getBehavior("Opacity").setOpacity(128);
}
}
elseEventsChainSatisfied = true;
}
}

}

}

};gdjs.LevelsListCode.mapOfGDgdjs_9546LevelsListCode_9546GDLevelSlot1Objects1Objects = Hashtable.newFrom({"LevelSlot1": gdjs.LevelsListCode.GDLevelSlot1Objects1});
gdjs.LevelsListCode.eventsList2 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(101).getChild(0).getChild("HasBeenStarted").getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.LevelsListCode.GDBtnStartAdventureObjects2, gdjs.LevelsListCode.GDBtnStartAdventureObjects3);

{for(var i = 0, len = gdjs.LevelsListCode.GDBtnStartAdventureObjects3.length ;i < len;++i) {
    gdjs.LevelsListCode.GDBtnStartAdventureObjects3[i].getBehavior("Text").setText("Continue Adventure");
}
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
/* Reuse gdjs.LevelsListCode.GDBtnStartAdventureObjects2 */
{for(var i = 0, len = gdjs.LevelsListCode.GDBtnStartAdventureObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDBtnStartAdventureObjects2[i].getBehavior("Text").setText("Start Adventure");
}
}
elseEventsChainSatisfied = true;
}
}

}

}

};gdjs.LevelsListCode.eventsList3 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(101).getChild(0).getChild("IsUnlocked").getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BtnStartAdventure"), gdjs.LevelsListCode.GDBtnStartAdventureObjects2);
gdjs.copyArray(runtimeScene.getObjects("LevelPopupText"), gdjs.LevelsListCode.GDLevelPopupTextObjects2);
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelPopupTextObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelPopupTextObjects2[i].hide();
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDBtnStartAdventureObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDBtnStartAdventureObjects2[i].hide(false);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(3).setBoolean(true);
}

{ //Subevents
gdjs.LevelsListCode.eventsList2(runtimeScene);} //End of subevents
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
gdjs.copyArray(runtimeScene.getObjects("BtnStartAdventure"), gdjs.LevelsListCode.GDBtnStartAdventureObjects1);
gdjs.copyArray(runtimeScene.getObjects("LevelPopupText"), gdjs.LevelsListCode.GDLevelPopupTextObjects1);
/* Reuse gdjs.LevelsListCode.GDLevelSlot1Objects1 */
{runtimeScene.getScene().getVariables().getFromIndex(3).setBoolean(false);
}
{for(var i = 0, len = gdjs.LevelsListCode.GDBtnStartAdventureObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDBtnStartAdventureObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelPopupTextObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelPopupTextObjects1[i].setPosition(80,(( gdjs.LevelsListCode.GDLevelSlot1Objects1.length === 0 ) ? 0 :gdjs.LevelsListCode.GDLevelSlot1Objects1[0].getY()) + 70);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelPopupTextObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelPopupTextObjects1[i].getBehavior("Text").setText("Defeat the previous level's boss first.");
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelPopupTextObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelPopupTextObjects1[i].hide(false);
}
}
elseEventsChainSatisfied = true;
}
}

}

}

};gdjs.LevelsListCode.mapOfGDgdjs_9546LevelsListCode_9546GDLevelSlot2Objects1Objects = Hashtable.newFrom({"LevelSlot2": gdjs.LevelsListCode.GDLevelSlot2Objects1});
gdjs.LevelsListCode.eventsList4 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(101).getChild(1).getChild("HasBeenStarted").getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.LevelsListCode.GDBtnStartAdventureObjects2, gdjs.LevelsListCode.GDBtnStartAdventureObjects3);

{for(var i = 0, len = gdjs.LevelsListCode.GDBtnStartAdventureObjects3.length ;i < len;++i) {
    gdjs.LevelsListCode.GDBtnStartAdventureObjects3[i].getBehavior("Text").setText("Continue Adventure");
}
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
/* Reuse gdjs.LevelsListCode.GDBtnStartAdventureObjects2 */
{for(var i = 0, len = gdjs.LevelsListCode.GDBtnStartAdventureObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDBtnStartAdventureObjects2[i].getBehavior("Text").setText("Start Adventure");
}
}
elseEventsChainSatisfied = true;
}
}

}

}

};gdjs.LevelsListCode.eventsList5 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(101).getChild(1).getChild("IsUnlocked").getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BtnStartAdventure"), gdjs.LevelsListCode.GDBtnStartAdventureObjects2);
gdjs.copyArray(runtimeScene.getObjects("LevelPopupText"), gdjs.LevelsListCode.GDLevelPopupTextObjects2);
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelPopupTextObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelPopupTextObjects2[i].hide();
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDBtnStartAdventureObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDBtnStartAdventureObjects2[i].hide(false);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(3).setBoolean(true);
}

{ //Subevents
gdjs.LevelsListCode.eventsList4(runtimeScene);} //End of subevents
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
gdjs.copyArray(runtimeScene.getObjects("BtnStartAdventure"), gdjs.LevelsListCode.GDBtnStartAdventureObjects1);
gdjs.copyArray(runtimeScene.getObjects("LevelPopupText"), gdjs.LevelsListCode.GDLevelPopupTextObjects1);
/* Reuse gdjs.LevelsListCode.GDLevelSlot2Objects1 */
{runtimeScene.getScene().getVariables().getFromIndex(3).setBoolean(false);
}
{for(var i = 0, len = gdjs.LevelsListCode.GDBtnStartAdventureObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDBtnStartAdventureObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelPopupTextObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelPopupTextObjects1[i].setPosition(80,(( gdjs.LevelsListCode.GDLevelSlot2Objects1.length === 0 ) ? 0 :gdjs.LevelsListCode.GDLevelSlot2Objects1[0].getY()) + 70);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelPopupTextObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelPopupTextObjects1[i].getBehavior("Text").setText("Defeat the previous level's boss first.");
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelPopupTextObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelPopupTextObjects1[i].hide(false);
}
}
elseEventsChainSatisfied = true;
}
}

}

}

};gdjs.LevelsListCode.mapOfGDgdjs_9546LevelsListCode_9546GDLevelSlot3Objects1Objects = Hashtable.newFrom({"LevelSlot3": gdjs.LevelsListCode.GDLevelSlot3Objects1});
gdjs.LevelsListCode.eventsList6 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(101).getChild(2).getChild("HasBeenStarted").getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.LevelsListCode.GDBtnStartAdventureObjects2, gdjs.LevelsListCode.GDBtnStartAdventureObjects3);

{for(var i = 0, len = gdjs.LevelsListCode.GDBtnStartAdventureObjects3.length ;i < len;++i) {
    gdjs.LevelsListCode.GDBtnStartAdventureObjects3[i].getBehavior("Text").setText("Continue Adventure");
}
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
/* Reuse gdjs.LevelsListCode.GDBtnStartAdventureObjects2 */
{for(var i = 0, len = gdjs.LevelsListCode.GDBtnStartAdventureObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDBtnStartAdventureObjects2[i].getBehavior("Text").setText("Start Adventure");
}
}
elseEventsChainSatisfied = true;
}
}

}

}

};gdjs.LevelsListCode.eventsList7 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(101).getChild(2).getChild("IsUnlocked").getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BtnStartAdventure"), gdjs.LevelsListCode.GDBtnStartAdventureObjects2);
gdjs.copyArray(runtimeScene.getObjects("LevelPopupText"), gdjs.LevelsListCode.GDLevelPopupTextObjects2);
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelPopupTextObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelPopupTextObjects2[i].hide();
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDBtnStartAdventureObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDBtnStartAdventureObjects2[i].hide(false);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(3).setBoolean(true);
}

{ //Subevents
gdjs.LevelsListCode.eventsList6(runtimeScene);} //End of subevents
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
gdjs.copyArray(runtimeScene.getObjects("BtnStartAdventure"), gdjs.LevelsListCode.GDBtnStartAdventureObjects1);
gdjs.copyArray(runtimeScene.getObjects("LevelPopupText"), gdjs.LevelsListCode.GDLevelPopupTextObjects1);
/* Reuse gdjs.LevelsListCode.GDLevelSlot3Objects1 */
{runtimeScene.getScene().getVariables().getFromIndex(3).setBoolean(false);
}
{for(var i = 0, len = gdjs.LevelsListCode.GDBtnStartAdventureObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDBtnStartAdventureObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelPopupTextObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelPopupTextObjects1[i].setPosition(80,(( gdjs.LevelsListCode.GDLevelSlot3Objects1.length === 0 ) ? 0 :gdjs.LevelsListCode.GDLevelSlot3Objects1[0].getY()) + 70);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelPopupTextObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelPopupTextObjects1[i].getBehavior("Text").setText("Defeat the previous level's boss first.");
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelPopupTextObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelPopupTextObjects1[i].hide(false);
}
}
elseEventsChainSatisfied = true;
}
}

}

}

};gdjs.LevelsListCode.mapOfGDgdjs_9546LevelsListCode_9546GDLevelSlot4Objects1Objects = Hashtable.newFrom({"LevelSlot4": gdjs.LevelsListCode.GDLevelSlot4Objects1});
gdjs.LevelsListCode.eventsList8 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(101).getChild(3).getChild("HasBeenStarted").getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.LevelsListCode.GDBtnStartAdventureObjects2, gdjs.LevelsListCode.GDBtnStartAdventureObjects3);

{for(var i = 0, len = gdjs.LevelsListCode.GDBtnStartAdventureObjects3.length ;i < len;++i) {
    gdjs.LevelsListCode.GDBtnStartAdventureObjects3[i].getBehavior("Text").setText("Continue Adventure");
}
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
/* Reuse gdjs.LevelsListCode.GDBtnStartAdventureObjects2 */
{for(var i = 0, len = gdjs.LevelsListCode.GDBtnStartAdventureObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDBtnStartAdventureObjects2[i].getBehavior("Text").setText("Start Adventure");
}
}
elseEventsChainSatisfied = true;
}
}

}

}

};gdjs.LevelsListCode.eventsList9 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(101).getChild(3).getChild("IsUnlocked").getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BtnStartAdventure"), gdjs.LevelsListCode.GDBtnStartAdventureObjects2);
gdjs.copyArray(runtimeScene.getObjects("LevelPopupText"), gdjs.LevelsListCode.GDLevelPopupTextObjects2);
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelPopupTextObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelPopupTextObjects2[i].hide();
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDBtnStartAdventureObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDBtnStartAdventureObjects2[i].hide(false);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(3).setBoolean(true);
}

{ //Subevents
gdjs.LevelsListCode.eventsList8(runtimeScene);} //End of subevents
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
gdjs.copyArray(runtimeScene.getObjects("BtnStartAdventure"), gdjs.LevelsListCode.GDBtnStartAdventureObjects1);
gdjs.copyArray(runtimeScene.getObjects("LevelPopupText"), gdjs.LevelsListCode.GDLevelPopupTextObjects1);
/* Reuse gdjs.LevelsListCode.GDLevelSlot4Objects1 */
{runtimeScene.getScene().getVariables().getFromIndex(3).setBoolean(false);
}
{for(var i = 0, len = gdjs.LevelsListCode.GDBtnStartAdventureObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDBtnStartAdventureObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelPopupTextObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelPopupTextObjects1[i].setPosition(80,(( gdjs.LevelsListCode.GDLevelSlot4Objects1.length === 0 ) ? 0 :gdjs.LevelsListCode.GDLevelSlot4Objects1[0].getY()) + 70);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelPopupTextObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelPopupTextObjects1[i].getBehavior("Text").setText("Defeat the previous level's boss first.");
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelPopupTextObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelPopupTextObjects1[i].hide(false);
}
}
elseEventsChainSatisfied = true;
}
}

}

}

};gdjs.LevelsListCode.mapOfGDgdjs_9546LevelsListCode_9546GDLevelSlot5Objects1Objects = Hashtable.newFrom({"LevelSlot5": gdjs.LevelsListCode.GDLevelSlot5Objects1});
gdjs.LevelsListCode.eventsList10 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(101).getChild(4).getChild("HasBeenStarted").getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.LevelsListCode.GDBtnStartAdventureObjects2, gdjs.LevelsListCode.GDBtnStartAdventureObjects3);

{for(var i = 0, len = gdjs.LevelsListCode.GDBtnStartAdventureObjects3.length ;i < len;++i) {
    gdjs.LevelsListCode.GDBtnStartAdventureObjects3[i].getBehavior("Text").setText("Continue Adventure");
}
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
/* Reuse gdjs.LevelsListCode.GDBtnStartAdventureObjects2 */
{for(var i = 0, len = gdjs.LevelsListCode.GDBtnStartAdventureObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDBtnStartAdventureObjects2[i].getBehavior("Text").setText("Start Adventure");
}
}
elseEventsChainSatisfied = true;
}
}

}

}

};gdjs.LevelsListCode.eventsList11 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(101).getChild(4).getChild("IsUnlocked").getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BtnStartAdventure"), gdjs.LevelsListCode.GDBtnStartAdventureObjects2);
gdjs.copyArray(runtimeScene.getObjects("LevelPopupText"), gdjs.LevelsListCode.GDLevelPopupTextObjects2);
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelPopupTextObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelPopupTextObjects2[i].hide();
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDBtnStartAdventureObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDBtnStartAdventureObjects2[i].hide(false);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(3).setBoolean(true);
}

{ //Subevents
gdjs.LevelsListCode.eventsList10(runtimeScene);} //End of subevents
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
gdjs.copyArray(runtimeScene.getObjects("BtnStartAdventure"), gdjs.LevelsListCode.GDBtnStartAdventureObjects1);
gdjs.copyArray(runtimeScene.getObjects("LevelPopupText"), gdjs.LevelsListCode.GDLevelPopupTextObjects1);
/* Reuse gdjs.LevelsListCode.GDLevelSlot5Objects1 */
{runtimeScene.getScene().getVariables().getFromIndex(3).setBoolean(false);
}
{for(var i = 0, len = gdjs.LevelsListCode.GDBtnStartAdventureObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDBtnStartAdventureObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelPopupTextObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelPopupTextObjects1[i].setPosition(80,(( gdjs.LevelsListCode.GDLevelSlot5Objects1.length === 0 ) ? 0 :gdjs.LevelsListCode.GDLevelSlot5Objects1[0].getY()) + 70);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelPopupTextObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelPopupTextObjects1[i].getBehavior("Text").setText("Defeat the previous level's boss first.");
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelPopupTextObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelPopupTextObjects1[i].hide(false);
}
}
elseEventsChainSatisfied = true;
}
}

}

}

};gdjs.LevelsListCode.mapOfGDgdjs_9546LevelsListCode_9546GDLevelSlot6Objects1Objects = Hashtable.newFrom({"LevelSlot6": gdjs.LevelsListCode.GDLevelSlot6Objects1});
gdjs.LevelsListCode.eventsList12 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(101).getChild(5).getChild("HasBeenStarted").getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.LevelsListCode.GDBtnStartAdventureObjects2, gdjs.LevelsListCode.GDBtnStartAdventureObjects3);

{for(var i = 0, len = gdjs.LevelsListCode.GDBtnStartAdventureObjects3.length ;i < len;++i) {
    gdjs.LevelsListCode.GDBtnStartAdventureObjects3[i].getBehavior("Text").setText("Continue Adventure");
}
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
/* Reuse gdjs.LevelsListCode.GDBtnStartAdventureObjects2 */
{for(var i = 0, len = gdjs.LevelsListCode.GDBtnStartAdventureObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDBtnStartAdventureObjects2[i].getBehavior("Text").setText("Start Adventure");
}
}
elseEventsChainSatisfied = true;
}
}

}

}

};gdjs.LevelsListCode.eventsList13 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(101).getChild(5).getChild("IsUnlocked").getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BtnStartAdventure"), gdjs.LevelsListCode.GDBtnStartAdventureObjects2);
gdjs.copyArray(runtimeScene.getObjects("LevelPopupText"), gdjs.LevelsListCode.GDLevelPopupTextObjects2);
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelPopupTextObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelPopupTextObjects2[i].hide();
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDBtnStartAdventureObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDBtnStartAdventureObjects2[i].hide(false);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(3).setBoolean(true);
}

{ //Subevents
gdjs.LevelsListCode.eventsList12(runtimeScene);} //End of subevents
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
gdjs.copyArray(runtimeScene.getObjects("BtnStartAdventure"), gdjs.LevelsListCode.GDBtnStartAdventureObjects1);
gdjs.copyArray(runtimeScene.getObjects("LevelPopupText"), gdjs.LevelsListCode.GDLevelPopupTextObjects1);
/* Reuse gdjs.LevelsListCode.GDLevelSlot6Objects1 */
{runtimeScene.getScene().getVariables().getFromIndex(3).setBoolean(false);
}
{for(var i = 0, len = gdjs.LevelsListCode.GDBtnStartAdventureObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDBtnStartAdventureObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelPopupTextObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelPopupTextObjects1[i].setPosition(80,(( gdjs.LevelsListCode.GDLevelSlot6Objects1.length === 0 ) ? 0 :gdjs.LevelsListCode.GDLevelSlot6Objects1[0].getY()) + 70);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelPopupTextObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelPopupTextObjects1[i].getBehavior("Text").setText("Defeat the previous level's boss first.");
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelPopupTextObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelPopupTextObjects1[i].hide(false);
}
}
elseEventsChainSatisfied = true;
}
}

}

}

};gdjs.LevelsListCode.mapOfGDgdjs_9546LevelsListCode_9546GDLevelSlot7Objects1Objects = Hashtable.newFrom({"LevelSlot7": gdjs.LevelsListCode.GDLevelSlot7Objects1});
gdjs.LevelsListCode.eventsList14 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(101).getChild(6).getChild("HasBeenStarted").getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.LevelsListCode.GDBtnStartAdventureObjects2, gdjs.LevelsListCode.GDBtnStartAdventureObjects3);

{for(var i = 0, len = gdjs.LevelsListCode.GDBtnStartAdventureObjects3.length ;i < len;++i) {
    gdjs.LevelsListCode.GDBtnStartAdventureObjects3[i].getBehavior("Text").setText("Continue Adventure");
}
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
/* Reuse gdjs.LevelsListCode.GDBtnStartAdventureObjects2 */
{for(var i = 0, len = gdjs.LevelsListCode.GDBtnStartAdventureObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDBtnStartAdventureObjects2[i].getBehavior("Text").setText("Start Adventure");
}
}
elseEventsChainSatisfied = true;
}
}

}

}

};gdjs.LevelsListCode.eventsList15 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(101).getChild(6).getChild("IsUnlocked").getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BtnStartAdventure"), gdjs.LevelsListCode.GDBtnStartAdventureObjects2);
gdjs.copyArray(runtimeScene.getObjects("LevelPopupText"), gdjs.LevelsListCode.GDLevelPopupTextObjects2);
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelPopupTextObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelPopupTextObjects2[i].hide();
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDBtnStartAdventureObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDBtnStartAdventureObjects2[i].hide(false);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(3).setBoolean(true);
}

{ //Subevents
gdjs.LevelsListCode.eventsList14(runtimeScene);} //End of subevents
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
gdjs.copyArray(runtimeScene.getObjects("BtnStartAdventure"), gdjs.LevelsListCode.GDBtnStartAdventureObjects1);
gdjs.copyArray(runtimeScene.getObjects("LevelPopupText"), gdjs.LevelsListCode.GDLevelPopupTextObjects1);
/* Reuse gdjs.LevelsListCode.GDLevelSlot7Objects1 */
{runtimeScene.getScene().getVariables().getFromIndex(3).setBoolean(false);
}
{for(var i = 0, len = gdjs.LevelsListCode.GDBtnStartAdventureObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDBtnStartAdventureObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelPopupTextObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelPopupTextObjects1[i].setPosition(80,(( gdjs.LevelsListCode.GDLevelSlot7Objects1.length === 0 ) ? 0 :gdjs.LevelsListCode.GDLevelSlot7Objects1[0].getY()) + 70);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelPopupTextObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelPopupTextObjects1[i].getBehavior("Text").setText("Defeat the previous level's boss first.");
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelPopupTextObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelPopupTextObjects1[i].hide(false);
}
}
elseEventsChainSatisfied = true;
}
}

}

}

};gdjs.LevelsListCode.mapOfGDgdjs_9546LevelsListCode_9546GDLevelSlot8Objects1Objects = Hashtable.newFrom({"LevelSlot8": gdjs.LevelsListCode.GDLevelSlot8Objects1});
gdjs.LevelsListCode.eventsList16 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(101).getChild(7).getChild("HasBeenStarted").getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.LevelsListCode.GDBtnStartAdventureObjects2, gdjs.LevelsListCode.GDBtnStartAdventureObjects3);

{for(var i = 0, len = gdjs.LevelsListCode.GDBtnStartAdventureObjects3.length ;i < len;++i) {
    gdjs.LevelsListCode.GDBtnStartAdventureObjects3[i].getBehavior("Text").setText("Continue Adventure");
}
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
/* Reuse gdjs.LevelsListCode.GDBtnStartAdventureObjects2 */
{for(var i = 0, len = gdjs.LevelsListCode.GDBtnStartAdventureObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDBtnStartAdventureObjects2[i].getBehavior("Text").setText("Start Adventure");
}
}
elseEventsChainSatisfied = true;
}
}

}

}

};gdjs.LevelsListCode.eventsList17 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(101).getChild(7).getChild("IsUnlocked").getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BtnStartAdventure"), gdjs.LevelsListCode.GDBtnStartAdventureObjects2);
gdjs.copyArray(runtimeScene.getObjects("LevelPopupText"), gdjs.LevelsListCode.GDLevelPopupTextObjects2);
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelPopupTextObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelPopupTextObjects2[i].hide();
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDBtnStartAdventureObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDBtnStartAdventureObjects2[i].hide(false);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(3).setBoolean(true);
}

{ //Subevents
gdjs.LevelsListCode.eventsList16(runtimeScene);} //End of subevents
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
gdjs.copyArray(runtimeScene.getObjects("BtnStartAdventure"), gdjs.LevelsListCode.GDBtnStartAdventureObjects1);
gdjs.copyArray(runtimeScene.getObjects("LevelPopupText"), gdjs.LevelsListCode.GDLevelPopupTextObjects1);
/* Reuse gdjs.LevelsListCode.GDLevelSlot8Objects1 */
{runtimeScene.getScene().getVariables().getFromIndex(3).setBoolean(false);
}
{for(var i = 0, len = gdjs.LevelsListCode.GDBtnStartAdventureObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDBtnStartAdventureObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelPopupTextObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelPopupTextObjects1[i].setPosition(80,(( gdjs.LevelsListCode.GDLevelSlot8Objects1.length === 0 ) ? 0 :gdjs.LevelsListCode.GDLevelSlot8Objects1[0].getY()) + 70);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelPopupTextObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelPopupTextObjects1[i].getBehavior("Text").setText("Defeat the previous level's boss first.");
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelPopupTextObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelPopupTextObjects1[i].hide(false);
}
}
elseEventsChainSatisfied = true;
}
}

}

}

};gdjs.LevelsListCode.mapOfGDgdjs_9546LevelsListCode_9546GDLevelSlot9Objects1Objects = Hashtable.newFrom({"LevelSlot9": gdjs.LevelsListCode.GDLevelSlot9Objects1});
gdjs.LevelsListCode.eventsList18 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(101).getChild(8).getChild("HasBeenStarted").getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.LevelsListCode.GDBtnStartAdventureObjects2, gdjs.LevelsListCode.GDBtnStartAdventureObjects3);

{for(var i = 0, len = gdjs.LevelsListCode.GDBtnStartAdventureObjects3.length ;i < len;++i) {
    gdjs.LevelsListCode.GDBtnStartAdventureObjects3[i].getBehavior("Text").setText("Continue Adventure");
}
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
/* Reuse gdjs.LevelsListCode.GDBtnStartAdventureObjects2 */
{for(var i = 0, len = gdjs.LevelsListCode.GDBtnStartAdventureObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDBtnStartAdventureObjects2[i].getBehavior("Text").setText("Start Adventure");
}
}
elseEventsChainSatisfied = true;
}
}

}

}

};gdjs.LevelsListCode.eventsList19 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(101).getChild(8).getChild("IsUnlocked").getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BtnStartAdventure"), gdjs.LevelsListCode.GDBtnStartAdventureObjects2);
gdjs.copyArray(runtimeScene.getObjects("LevelPopupText"), gdjs.LevelsListCode.GDLevelPopupTextObjects2);
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelPopupTextObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelPopupTextObjects2[i].hide();
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDBtnStartAdventureObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDBtnStartAdventureObjects2[i].hide(false);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(3).setBoolean(true);
}

{ //Subevents
gdjs.LevelsListCode.eventsList18(runtimeScene);} //End of subevents
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
gdjs.copyArray(runtimeScene.getObjects("BtnStartAdventure"), gdjs.LevelsListCode.GDBtnStartAdventureObjects1);
gdjs.copyArray(runtimeScene.getObjects("LevelPopupText"), gdjs.LevelsListCode.GDLevelPopupTextObjects1);
/* Reuse gdjs.LevelsListCode.GDLevelSlot9Objects1 */
{runtimeScene.getScene().getVariables().getFromIndex(3).setBoolean(false);
}
{for(var i = 0, len = gdjs.LevelsListCode.GDBtnStartAdventureObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDBtnStartAdventureObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelPopupTextObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelPopupTextObjects1[i].setPosition(80,(( gdjs.LevelsListCode.GDLevelSlot9Objects1.length === 0 ) ? 0 :gdjs.LevelsListCode.GDLevelSlot9Objects1[0].getY()) + 70);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelPopupTextObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelPopupTextObjects1[i].getBehavior("Text").setText("Defeat the previous level's boss first.");
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelPopupTextObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelPopupTextObjects1[i].hide(false);
}
}
elseEventsChainSatisfied = true;
}
}

}

}

};gdjs.LevelsListCode.mapOfGDgdjs_9546LevelsListCode_9546GDLevelSlot10Objects1Objects = Hashtable.newFrom({"LevelSlot10": gdjs.LevelsListCode.GDLevelSlot10Objects1});
gdjs.LevelsListCode.eventsList20 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(101).getChild(9).getChild("HasBeenStarted").getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.LevelsListCode.GDBtnStartAdventureObjects2, gdjs.LevelsListCode.GDBtnStartAdventureObjects3);

{for(var i = 0, len = gdjs.LevelsListCode.GDBtnStartAdventureObjects3.length ;i < len;++i) {
    gdjs.LevelsListCode.GDBtnStartAdventureObjects3[i].getBehavior("Text").setText("Continue Adventure");
}
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
/* Reuse gdjs.LevelsListCode.GDBtnStartAdventureObjects2 */
{for(var i = 0, len = gdjs.LevelsListCode.GDBtnStartAdventureObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDBtnStartAdventureObjects2[i].getBehavior("Text").setText("Start Adventure");
}
}
elseEventsChainSatisfied = true;
}
}

}

}

};gdjs.LevelsListCode.eventsList21 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(101).getChild(9).getChild("IsUnlocked").getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BtnStartAdventure"), gdjs.LevelsListCode.GDBtnStartAdventureObjects2);
gdjs.copyArray(runtimeScene.getObjects("LevelPopupText"), gdjs.LevelsListCode.GDLevelPopupTextObjects2);
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelPopupTextObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelPopupTextObjects2[i].hide();
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDBtnStartAdventureObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDBtnStartAdventureObjects2[i].hide(false);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(3).setBoolean(true);
}

{ //Subevents
gdjs.LevelsListCode.eventsList20(runtimeScene);} //End of subevents
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
gdjs.copyArray(runtimeScene.getObjects("BtnStartAdventure"), gdjs.LevelsListCode.GDBtnStartAdventureObjects1);
gdjs.copyArray(runtimeScene.getObjects("LevelPopupText"), gdjs.LevelsListCode.GDLevelPopupTextObjects1);
/* Reuse gdjs.LevelsListCode.GDLevelSlot10Objects1 */
{runtimeScene.getScene().getVariables().getFromIndex(3).setBoolean(false);
}
{for(var i = 0, len = gdjs.LevelsListCode.GDBtnStartAdventureObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDBtnStartAdventureObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelPopupTextObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelPopupTextObjects1[i].setPosition(80,(( gdjs.LevelsListCode.GDLevelSlot10Objects1.length === 0 ) ? 0 :gdjs.LevelsListCode.GDLevelSlot10Objects1[0].getY()) + 70);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelPopupTextObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelPopupTextObjects1[i].getBehavior("Text").setText("Defeat the previous level's boss first.");
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelPopupTextObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelPopupTextObjects1[i].hide(false);
}
}
elseEventsChainSatisfied = true;
}
}

}

}

};gdjs.LevelsListCode.mapOfGDgdjs_9546LevelsListCode_9546GDBtnStartAdventureObjects1Objects = Hashtable.newFrom({"BtnStartAdventure": gdjs.LevelsListCode.GDBtnStartAdventureObjects1});
gdjs.LevelsListCode.userFunc0x5af7780 = function GDJSInlineCode(runtimeScene) {
"use strict";
  const gv = runtimeScene.getGame().getVariables();
  const sv = runtimeScene.getVariables();
  const sel = sv.get('SelectedLevelId').getAsString();
  const prog = gv.get('LevelProgression');
  for (let i = 0; i < prog.getChildrenCount(); i++) {
    const c = prog.getChildAt(i);
    if (c.getChild('LevelId').getAsString() === sel) {
      c.getChild('HasBeenStarted').setBoolean(true);
      break;
    }
  }
  gv.get('CurrentLevelId').setString(sel);
  const mapIdx = Math.max(0, parseInt(sel.replace('level_', ''), 10) - 1);
  gv.get('AdvMapId').setString(gv.get('LevelMapOrder').getChild(String(mapIdx)).getAsString());
    const advMap = gv.get('AdvMapId').getAsString();
    try {
      const dl = gv.get('DefeatedEnemies');
      const keep = [];
      for (let i = 0; i < dl.getChildrenCount(); i++) {
        const k = dl.getChildAt(i).getAsString();
        if (k.indexOf(advMap + '|') !== 0) keep.push(k);
      }
      dl.fromJSObject(keep);
    } catch (eReplay) {}
    const nowEntry = Date.now();
    if (gv.get('AfkActive').getAsBoolean()) {
      const flE = Math.round(gv.get('AfkFloor').getAsNumber()) || 0;
      let stE = gv.get('AfkStartTime').getAsNumber();
      if (!(stE > 0)) stE = nowEntry;
      let elHE = (nowEntry - stE) / 3600000;
      if (!(elHE > 0)) elHE = 0;
      if (elHE > 0 && flE >= 1) {
        const rateE = (gv.get('AfkBaseRate').getAsNumber() || 10) * (1 + (flE - 1) * (gv.get('AfkFloorStep').getAsNumber() || 0)) * 1;
        const winsE = Math.floor(elHE * rateE);
        if (winsE > 0) gv.get('StatusXP').setNumber(Math.floor(gv.get('StatusXP').getAsNumber() || 0) + winsE * (gv.get('AfkXpPerVictory').getAsNumber() || 2));
      }
      gv.get('AfkActive').setBoolean(false);
      gv.get('AfkStartTime').setNumber(0);
    }
  const save = {
    Version: Math.round(gv.get('SaveFormatVersion').getAsNumber()) || 1,
    EquippedWeaponId: gv.get('EquippedWeaponId').getAsString(),
    EquippedSkill1Id: gv.get('EquippedSkill1Id').getAsString(),
    EquippedSkill2Id: gv.get('EquippedSkill2Id').getAsString(),
    OwnedSkills: gv.get('OwnedSkills').toJSObject(),
    SelectedHeroId: gv.get('SelectedHeroId').getAsString(),
    EquippedArmorId: gv.get('EquippedArmorId').getAsString(),
    EquippedAccessoryId: gv.get('EquippedAccessoryId').getAsString(),
    HeroLevel: Math.round(gv.get('HeroLevel').getAsNumber()),
    HeroXP: Math.round(gv.get('HeroXP').getAsNumber()),
    LastPlayedTimestamp: Date.now(),
    PendingOfflineRewards: Math.round(gv.get('PendingOfflineRewards').getAsNumber()) || 0,
    CurrentLevelId: sel,
    LevelProgression: gv.get('LevelProgression').toJSObject(),
    LevelSeeds: gv.get('LevelSeeds').toJSObject(),
    Checkpoints: gv.get('CheckpointActivated').toJSObject(),
    CheckpointRespawn: gv.get('CheckpointRespawn').getAsString(),
      StatusXP: Math.floor(gv.get('StatusXP').getAsNumber()) || 0,
      AfkActive: gv.get('AfkActive').getAsBoolean(),
      AfkStartTime: Math.floor(gv.get('AfkStartTime').getAsNumber()) || 0,
      AfkFloor: Math.round(gv.get('AfkFloor').getAsNumber()) || 0,
      AfkReport: gv.get('AfkReport').getAsString(),
      StatusAgility: Math.round(gv.get('StatusAgility').getAsNumber()) || 5,
      StatusSpeed: Math.round(gv.get('StatusSpeed').getAsNumber()) || 5,
      StatusParry: Math.round(gv.get('StatusParry').getAsNumber()) || 5,
      StatusPoints: Math.floor(gv.get('StatusPoints').getAsNumber()) || 0,
      StatusLevelRecorded: Math.round(gv.get('StatusLevelRecorded').getAsNumber()) || 1,
      InsightEXP: Math.floor(gv.get('InsightEXP').getAsNumber()) || 0,
      InsightLevel: Math.floor(gv.get('InsightLevel').getAsNumber()) || 0,
      InsightPoints: Math.floor(gv.get('InsightPoints').getAsNumber()) || 0,
      InsightSkillPoints: Math.floor(gv.get('InsightSkillPoints').getAsNumber()) || 0,
      InsightAllocA: Math.floor(gv.get('InsightAllocA').getAsNumber()) || 0,
      InsightAllocS: Math.floor(gv.get('InsightAllocS').getAsNumber()) || 0,
      InsightAllocP: Math.floor(gv.get('InsightAllocP').getAsNumber()) || 0,
      DiscoveredBehaviors: gv.get('DiscoveredBehaviors').toJSObject(),
      AlmanacUnlocked: gv.get('AlmanacUnlocked').toJSObject(),
    EnemyVictoryCounts: gv.get('EnemyVictoryCounts').toJSObject(),
    DefeatedEnemies: gv.get('DefeatedEnemies').toJSObject()
  };
  gdjs.evtTools.storage.loadJSONFileFromStorage('DarkTacticalSave');
  gdjs.evtTools.storage.writeStringInJSONFile('DarkTacticalSave', 'dark_tactical_save_1', JSON.stringify(save));
  gdjs.evtTools.storage.unloadJSONFile('DarkTacticalSave');
  gv.get('SaveAvailable').setBoolean(true);
};
gdjs.LevelsListCode.eventsList22 = function(runtimeScene) {

{


gdjs.LevelsListCode.userFunc0x5af7780(runtimeScene);

}


{


let isConditionTrue_0 = false;
{
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Adventure", false);
}
}

}


};gdjs.LevelsListCode.mapOfGDgdjs_9546LevelsListCode_9546GDBtnBackLevelsObjects1Objects = Hashtable.newFrom({"BtnBackLevels": gdjs.LevelsListCode.GDBtnBackLevelsObjects1});
gdjs.LevelsListCode.userFunc0x328e308 = function GDJSInlineCode(runtimeScene) {
"use strict";
  const gv = runtimeScene.getGame().getVariables();
  const save = {
    Version: Math.round(gv.get('SaveFormatVersion').getAsNumber()) || 1,
    EquippedWeaponId: gv.get('EquippedWeaponId').getAsString(),
    EquippedSkill1Id: gv.get('EquippedSkill1Id').getAsString(),
    EquippedSkill2Id: gv.get('EquippedSkill2Id').getAsString(),
    OwnedSkills: gv.get('OwnedSkills').toJSObject(),
    SelectedHeroId: gv.get('SelectedHeroId').getAsString(),
    EquippedArmorId: gv.get('EquippedArmorId').getAsString(),
    EquippedAccessoryId: gv.get('EquippedAccessoryId').getAsString(),
    HeroLevel: Math.round(gv.get('HeroLevel').getAsNumber()),
    HeroXP: Math.round(gv.get('HeroXP').getAsNumber()),
    LastPlayedTimestamp: Date.now(),
    PendingOfflineRewards: Math.round(gv.get('PendingOfflineRewards').getAsNumber()) || 0,
    CurrentLevelId: gv.get('CurrentLevelId').getAsString() || 'level_1',
    LevelProgression: gv.get('LevelProgression').toJSObject(),
    LevelSeeds: gv.get('LevelSeeds').toJSObject(),
    Checkpoints: gv.get('CheckpointActivated').toJSObject(),
    CheckpointRespawn: gv.get('CheckpointRespawn').getAsString(),
      StatusXP: Math.floor(gv.get('StatusXP').getAsNumber()) || 0,
      AfkActive: gv.get('AfkActive').getAsBoolean(),
      AfkStartTime: Math.floor(gv.get('AfkStartTime').getAsNumber()) || 0,
      AfkFloor: Math.round(gv.get('AfkFloor').getAsNumber()) || 0,
      AfkReport: gv.get('AfkReport').getAsString(),
      StatusAgility: Math.round(gv.get('StatusAgility').getAsNumber()) || 5,
      StatusSpeed: Math.round(gv.get('StatusSpeed').getAsNumber()) || 5,
      StatusParry: Math.round(gv.get('StatusParry').getAsNumber()) || 5,
      StatusPoints: Math.floor(gv.get('StatusPoints').getAsNumber()) || 0,
      StatusLevelRecorded: Math.round(gv.get('StatusLevelRecorded').getAsNumber()) || 1,
      InsightEXP: Math.floor(gv.get('InsightEXP').getAsNumber()) || 0,
      InsightLevel: Math.floor(gv.get('InsightLevel').getAsNumber()) || 0,
      InsightPoints: Math.floor(gv.get('InsightPoints').getAsNumber()) || 0,
      InsightSkillPoints: Math.floor(gv.get('InsightSkillPoints').getAsNumber()) || 0,
      InsightAllocA: Math.floor(gv.get('InsightAllocA').getAsNumber()) || 0,
      InsightAllocS: Math.floor(gv.get('InsightAllocS').getAsNumber()) || 0,
      InsightAllocP: Math.floor(gv.get('InsightAllocP').getAsNumber()) || 0,
      DiscoveredBehaviors: gv.get('DiscoveredBehaviors').toJSObject(),
      AlmanacUnlocked: gv.get('AlmanacUnlocked').toJSObject(),
    EnemyVictoryCounts: gv.get('EnemyVictoryCounts').toJSObject(),
    DefeatedEnemies: gv.get('DefeatedEnemies').toJSObject()
  };
  gdjs.evtTools.storage.loadJSONFileFromStorage('DarkTacticalSave');
  gdjs.evtTools.storage.writeStringInJSONFile('DarkTacticalSave', 'dark_tactical_save_1', JSON.stringify(save));
  gdjs.evtTools.storage.unloadJSONFile('DarkTacticalSave');
  gv.get('SaveAvailable').setBoolean(true);
};
gdjs.LevelsListCode.eventsList23 = function(runtimeScene) {

{


gdjs.LevelsListCode.userFunc0x328e308(runtimeScene);

}


};gdjs.LevelsListCode.mapOfGDgdjs_9546LevelsListCode_9546GDBtnPageNextObjects1Objects = Hashtable.newFrom({"BtnPageNext": gdjs.LevelsListCode.GDBtnPageNextObjects1});
gdjs.LevelsListCode.userFunc0x3913b48 = function GDJSInlineCode(runtimeScene) {
"use strict";
  const im = runtimeScene.getGame().getInputManager();
  const LEFT = (gdjs.InputManager && gdjs.InputManager.MOUSE_LEFT_BUTTON !== undefined) ? gdjs.InputManager.MOUSE_LEFT_BUTTON : 0;
  let px = null, py = null, down = false;
  try { px = im.getMouseX(); py = im.getMouseY(); down = im.isMouseButtonPressed(LEFT); } catch (e) {}
  const tids = (im.getAllTouchIdentifiers() || []).filter((t) => t !== 1);
  if (tids.length > 0) { try { px = im.getTouchX(tids[0]); py = im.getTouchY(tids[0]); down = true; } catch (e) {} }
  const swap = (name, base) => {
    for (const o of runtimeScene.getObjects(name)) {
      let st = 'Normal';
      if (px !== null && globalThis.VaultarisExportUi.overButton(o, runtimeScene, px, py)) st = down ? 'Pressed' : 'Hover';
      globalThis.VaultarisExportUi.buttonTexture(o, base + st + '.png', runtimeScene);
    }
  };
  swap('long_button', 'assets/Buttons_batch2/Button_Long_');
  swap('short_button', 'assets/Buttons_batch2/Button_Square_');
};
gdjs.LevelsListCode.eventsList24 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.LevelsListCode.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.LevelsListCode.GDlong_9595buttonObjects2.length;i<l;++i) {
    if ( gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].getVariableString(gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].getVariables().getFromIndex(0)) == "LevelSlot1" ) {
        isConditionTrue_0 = true;
        gdjs.LevelsListCode.GDlong_9595buttonObjects2[k] = gdjs.LevelsListCode.GDlong_9595buttonObjects2[i];
        ++k;
    }
}
gdjs.LevelsListCode.GDlong_9595buttonObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("LevelSlot1"), gdjs.LevelsListCode.GDLevelSlot1Objects2);
/* Reuse gdjs.LevelsListCode.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.LevelsListCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].setX((( gdjs.LevelsListCode.GDLevelSlot1Objects2.length === 0 ) ? 0 :gdjs.LevelsListCode.GDLevelSlot1Objects2[0].getX()) + (( gdjs.LevelsListCode.GDLevelSlot1Objects2.length === 0 ) ? 0 :gdjs.LevelsListCode.GDLevelSlot1Objects2[0].getWidth()) / 2 - (gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].getWidth()) / 2);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].setY((( gdjs.LevelsListCode.GDLevelSlot1Objects2.length === 0 ) ? 0 :gdjs.LevelsListCode.GDLevelSlot1Objects2[0].getY()) + (( gdjs.LevelsListCode.GDLevelSlot1Objects2.length === 0 ) ? 0 :gdjs.LevelsListCode.GDLevelSlot1Objects2[0].getHeight()) / 2 - (gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].getHeight()) / 2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.LevelsListCode.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.LevelsListCode.GDlong_9595buttonObjects2.length;i<l;++i) {
    if ( gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].getVariableString(gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].getVariables().getFromIndex(0)) == "LevelSlot2" ) {
        isConditionTrue_0 = true;
        gdjs.LevelsListCode.GDlong_9595buttonObjects2[k] = gdjs.LevelsListCode.GDlong_9595buttonObjects2[i];
        ++k;
    }
}
gdjs.LevelsListCode.GDlong_9595buttonObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("LevelSlot2"), gdjs.LevelsListCode.GDLevelSlot2Objects2);
/* Reuse gdjs.LevelsListCode.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.LevelsListCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].setX((( gdjs.LevelsListCode.GDLevelSlot2Objects2.length === 0 ) ? 0 :gdjs.LevelsListCode.GDLevelSlot2Objects2[0].getX()) + (( gdjs.LevelsListCode.GDLevelSlot2Objects2.length === 0 ) ? 0 :gdjs.LevelsListCode.GDLevelSlot2Objects2[0].getWidth()) / 2 - (gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].getWidth()) / 2);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].setY((( gdjs.LevelsListCode.GDLevelSlot2Objects2.length === 0 ) ? 0 :gdjs.LevelsListCode.GDLevelSlot2Objects2[0].getY()) + (( gdjs.LevelsListCode.GDLevelSlot2Objects2.length === 0 ) ? 0 :gdjs.LevelsListCode.GDLevelSlot2Objects2[0].getHeight()) / 2 - (gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].getHeight()) / 2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.LevelsListCode.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.LevelsListCode.GDlong_9595buttonObjects2.length;i<l;++i) {
    if ( gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].getVariableString(gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].getVariables().getFromIndex(0)) == "LevelSlot3" ) {
        isConditionTrue_0 = true;
        gdjs.LevelsListCode.GDlong_9595buttonObjects2[k] = gdjs.LevelsListCode.GDlong_9595buttonObjects2[i];
        ++k;
    }
}
gdjs.LevelsListCode.GDlong_9595buttonObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("LevelSlot3"), gdjs.LevelsListCode.GDLevelSlot3Objects2);
/* Reuse gdjs.LevelsListCode.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.LevelsListCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].setX((( gdjs.LevelsListCode.GDLevelSlot3Objects2.length === 0 ) ? 0 :gdjs.LevelsListCode.GDLevelSlot3Objects2[0].getX()) + (( gdjs.LevelsListCode.GDLevelSlot3Objects2.length === 0 ) ? 0 :gdjs.LevelsListCode.GDLevelSlot3Objects2[0].getWidth()) / 2 - (gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].getWidth()) / 2);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].setY((( gdjs.LevelsListCode.GDLevelSlot3Objects2.length === 0 ) ? 0 :gdjs.LevelsListCode.GDLevelSlot3Objects2[0].getY()) + (( gdjs.LevelsListCode.GDLevelSlot3Objects2.length === 0 ) ? 0 :gdjs.LevelsListCode.GDLevelSlot3Objects2[0].getHeight()) / 2 - (gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].getHeight()) / 2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.LevelsListCode.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.LevelsListCode.GDlong_9595buttonObjects2.length;i<l;++i) {
    if ( gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].getVariableString(gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].getVariables().getFromIndex(0)) == "LevelSlot4" ) {
        isConditionTrue_0 = true;
        gdjs.LevelsListCode.GDlong_9595buttonObjects2[k] = gdjs.LevelsListCode.GDlong_9595buttonObjects2[i];
        ++k;
    }
}
gdjs.LevelsListCode.GDlong_9595buttonObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("LevelSlot4"), gdjs.LevelsListCode.GDLevelSlot4Objects2);
/* Reuse gdjs.LevelsListCode.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.LevelsListCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].setX((( gdjs.LevelsListCode.GDLevelSlot4Objects2.length === 0 ) ? 0 :gdjs.LevelsListCode.GDLevelSlot4Objects2[0].getX()) + (( gdjs.LevelsListCode.GDLevelSlot4Objects2.length === 0 ) ? 0 :gdjs.LevelsListCode.GDLevelSlot4Objects2[0].getWidth()) / 2 - (gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].getWidth()) / 2);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].setY((( gdjs.LevelsListCode.GDLevelSlot4Objects2.length === 0 ) ? 0 :gdjs.LevelsListCode.GDLevelSlot4Objects2[0].getY()) + (( gdjs.LevelsListCode.GDLevelSlot4Objects2.length === 0 ) ? 0 :gdjs.LevelsListCode.GDLevelSlot4Objects2[0].getHeight()) / 2 - (gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].getHeight()) / 2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.LevelsListCode.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.LevelsListCode.GDlong_9595buttonObjects2.length;i<l;++i) {
    if ( gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].getVariableString(gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].getVariables().getFromIndex(0)) == "LevelSlot5" ) {
        isConditionTrue_0 = true;
        gdjs.LevelsListCode.GDlong_9595buttonObjects2[k] = gdjs.LevelsListCode.GDlong_9595buttonObjects2[i];
        ++k;
    }
}
gdjs.LevelsListCode.GDlong_9595buttonObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("LevelSlot5"), gdjs.LevelsListCode.GDLevelSlot5Objects2);
/* Reuse gdjs.LevelsListCode.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.LevelsListCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].setX((( gdjs.LevelsListCode.GDLevelSlot5Objects2.length === 0 ) ? 0 :gdjs.LevelsListCode.GDLevelSlot5Objects2[0].getX()) + (( gdjs.LevelsListCode.GDLevelSlot5Objects2.length === 0 ) ? 0 :gdjs.LevelsListCode.GDLevelSlot5Objects2[0].getWidth()) / 2 - (gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].getWidth()) / 2);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].setY((( gdjs.LevelsListCode.GDLevelSlot5Objects2.length === 0 ) ? 0 :gdjs.LevelsListCode.GDLevelSlot5Objects2[0].getY()) + (( gdjs.LevelsListCode.GDLevelSlot5Objects2.length === 0 ) ? 0 :gdjs.LevelsListCode.GDLevelSlot5Objects2[0].getHeight()) / 2 - (gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].getHeight()) / 2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.LevelsListCode.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.LevelsListCode.GDlong_9595buttonObjects2.length;i<l;++i) {
    if ( gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].getVariableString(gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].getVariables().getFromIndex(0)) == "LevelSlot6" ) {
        isConditionTrue_0 = true;
        gdjs.LevelsListCode.GDlong_9595buttonObjects2[k] = gdjs.LevelsListCode.GDlong_9595buttonObjects2[i];
        ++k;
    }
}
gdjs.LevelsListCode.GDlong_9595buttonObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("LevelSlot6"), gdjs.LevelsListCode.GDLevelSlot6Objects2);
/* Reuse gdjs.LevelsListCode.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.LevelsListCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].setX((( gdjs.LevelsListCode.GDLevelSlot6Objects2.length === 0 ) ? 0 :gdjs.LevelsListCode.GDLevelSlot6Objects2[0].getX()) + (( gdjs.LevelsListCode.GDLevelSlot6Objects2.length === 0 ) ? 0 :gdjs.LevelsListCode.GDLevelSlot6Objects2[0].getWidth()) / 2 - (gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].getWidth()) / 2);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].setY((( gdjs.LevelsListCode.GDLevelSlot6Objects2.length === 0 ) ? 0 :gdjs.LevelsListCode.GDLevelSlot6Objects2[0].getY()) + (( gdjs.LevelsListCode.GDLevelSlot6Objects2.length === 0 ) ? 0 :gdjs.LevelsListCode.GDLevelSlot6Objects2[0].getHeight()) / 2 - (gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].getHeight()) / 2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.LevelsListCode.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.LevelsListCode.GDlong_9595buttonObjects2.length;i<l;++i) {
    if ( gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].getVariableString(gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].getVariables().getFromIndex(0)) == "LevelSlot7" ) {
        isConditionTrue_0 = true;
        gdjs.LevelsListCode.GDlong_9595buttonObjects2[k] = gdjs.LevelsListCode.GDlong_9595buttonObjects2[i];
        ++k;
    }
}
gdjs.LevelsListCode.GDlong_9595buttonObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("LevelSlot7"), gdjs.LevelsListCode.GDLevelSlot7Objects2);
/* Reuse gdjs.LevelsListCode.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.LevelsListCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].setX((( gdjs.LevelsListCode.GDLevelSlot7Objects2.length === 0 ) ? 0 :gdjs.LevelsListCode.GDLevelSlot7Objects2[0].getX()) + (( gdjs.LevelsListCode.GDLevelSlot7Objects2.length === 0 ) ? 0 :gdjs.LevelsListCode.GDLevelSlot7Objects2[0].getWidth()) / 2 - (gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].getWidth()) / 2);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].setY((( gdjs.LevelsListCode.GDLevelSlot7Objects2.length === 0 ) ? 0 :gdjs.LevelsListCode.GDLevelSlot7Objects2[0].getY()) + (( gdjs.LevelsListCode.GDLevelSlot7Objects2.length === 0 ) ? 0 :gdjs.LevelsListCode.GDLevelSlot7Objects2[0].getHeight()) / 2 - (gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].getHeight()) / 2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.LevelsListCode.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.LevelsListCode.GDlong_9595buttonObjects2.length;i<l;++i) {
    if ( gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].getVariableString(gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].getVariables().getFromIndex(0)) == "LevelSlot8" ) {
        isConditionTrue_0 = true;
        gdjs.LevelsListCode.GDlong_9595buttonObjects2[k] = gdjs.LevelsListCode.GDlong_9595buttonObjects2[i];
        ++k;
    }
}
gdjs.LevelsListCode.GDlong_9595buttonObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("LevelSlot8"), gdjs.LevelsListCode.GDLevelSlot8Objects2);
/* Reuse gdjs.LevelsListCode.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.LevelsListCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].setX((( gdjs.LevelsListCode.GDLevelSlot8Objects2.length === 0 ) ? 0 :gdjs.LevelsListCode.GDLevelSlot8Objects2[0].getX()) + (( gdjs.LevelsListCode.GDLevelSlot8Objects2.length === 0 ) ? 0 :gdjs.LevelsListCode.GDLevelSlot8Objects2[0].getWidth()) / 2 - (gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].getWidth()) / 2);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].setY((( gdjs.LevelsListCode.GDLevelSlot8Objects2.length === 0 ) ? 0 :gdjs.LevelsListCode.GDLevelSlot8Objects2[0].getY()) + (( gdjs.LevelsListCode.GDLevelSlot8Objects2.length === 0 ) ? 0 :gdjs.LevelsListCode.GDLevelSlot8Objects2[0].getHeight()) / 2 - (gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].getHeight()) / 2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.LevelsListCode.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.LevelsListCode.GDlong_9595buttonObjects2.length;i<l;++i) {
    if ( gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].getVariableString(gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].getVariables().getFromIndex(0)) == "LevelSlot9" ) {
        isConditionTrue_0 = true;
        gdjs.LevelsListCode.GDlong_9595buttonObjects2[k] = gdjs.LevelsListCode.GDlong_9595buttonObjects2[i];
        ++k;
    }
}
gdjs.LevelsListCode.GDlong_9595buttonObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("LevelSlot9"), gdjs.LevelsListCode.GDLevelSlot9Objects2);
/* Reuse gdjs.LevelsListCode.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.LevelsListCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].setX((( gdjs.LevelsListCode.GDLevelSlot9Objects2.length === 0 ) ? 0 :gdjs.LevelsListCode.GDLevelSlot9Objects2[0].getX()) + (( gdjs.LevelsListCode.GDLevelSlot9Objects2.length === 0 ) ? 0 :gdjs.LevelsListCode.GDLevelSlot9Objects2[0].getWidth()) / 2 - (gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].getWidth()) / 2);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].setY((( gdjs.LevelsListCode.GDLevelSlot9Objects2.length === 0 ) ? 0 :gdjs.LevelsListCode.GDLevelSlot9Objects2[0].getY()) + (( gdjs.LevelsListCode.GDLevelSlot9Objects2.length === 0 ) ? 0 :gdjs.LevelsListCode.GDLevelSlot9Objects2[0].getHeight()) / 2 - (gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].getHeight()) / 2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.LevelsListCode.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.LevelsListCode.GDlong_9595buttonObjects2.length;i<l;++i) {
    if ( gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].getVariableString(gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].getVariables().getFromIndex(0)) == "LevelSlot10" ) {
        isConditionTrue_0 = true;
        gdjs.LevelsListCode.GDlong_9595buttonObjects2[k] = gdjs.LevelsListCode.GDlong_9595buttonObjects2[i];
        ++k;
    }
}
gdjs.LevelsListCode.GDlong_9595buttonObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("LevelSlot10"), gdjs.LevelsListCode.GDLevelSlot10Objects2);
/* Reuse gdjs.LevelsListCode.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.LevelsListCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].setX((( gdjs.LevelsListCode.GDLevelSlot10Objects2.length === 0 ) ? 0 :gdjs.LevelsListCode.GDLevelSlot10Objects2[0].getX()) + (( gdjs.LevelsListCode.GDLevelSlot10Objects2.length === 0 ) ? 0 :gdjs.LevelsListCode.GDLevelSlot10Objects2[0].getWidth()) / 2 - (gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].getWidth()) / 2);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].setY((( gdjs.LevelsListCode.GDLevelSlot10Objects2.length === 0 ) ? 0 :gdjs.LevelsListCode.GDLevelSlot10Objects2[0].getY()) + (( gdjs.LevelsListCode.GDLevelSlot10Objects2.length === 0 ) ? 0 :gdjs.LevelsListCode.GDLevelSlot10Objects2[0].getHeight()) / 2 - (gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].getHeight()) / 2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.LevelsListCode.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.LevelsListCode.GDlong_9595buttonObjects2.length;i<l;++i) {
    if ( gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].getVariableString(gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].getVariables().getFromIndex(0)) == "BtnStartAdventure" ) {
        isConditionTrue_0 = true;
        gdjs.LevelsListCode.GDlong_9595buttonObjects2[k] = gdjs.LevelsListCode.GDlong_9595buttonObjects2[i];
        ++k;
    }
}
gdjs.LevelsListCode.GDlong_9595buttonObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BtnStartAdventure"), gdjs.LevelsListCode.GDBtnStartAdventureObjects2);
/* Reuse gdjs.LevelsListCode.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.LevelsListCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].setX((( gdjs.LevelsListCode.GDBtnStartAdventureObjects2.length === 0 ) ? 0 :gdjs.LevelsListCode.GDBtnStartAdventureObjects2[0].getX()) + (( gdjs.LevelsListCode.GDBtnStartAdventureObjects2.length === 0 ) ? 0 :gdjs.LevelsListCode.GDBtnStartAdventureObjects2[0].getWidth()) / 2 - (gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].getWidth()) / 2);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].setY((( gdjs.LevelsListCode.GDBtnStartAdventureObjects2.length === 0 ) ? 0 :gdjs.LevelsListCode.GDBtnStartAdventureObjects2[0].getY()) + (( gdjs.LevelsListCode.GDBtnStartAdventureObjects2.length === 0 ) ? 0 :gdjs.LevelsListCode.GDBtnStartAdventureObjects2[0].getHeight()) / 2 - (gdjs.LevelsListCode.GDlong_9595buttonObjects2[i].getHeight()) / 2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.LevelsListCode.GDlong_9595buttonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.LevelsListCode.GDlong_9595buttonObjects1.length;i<l;++i) {
    if ( gdjs.LevelsListCode.GDlong_9595buttonObjects1[i].getVariableString(gdjs.LevelsListCode.GDlong_9595buttonObjects1[i].getVariables().getFromIndex(0)) == "BtnBackLevels" ) {
        isConditionTrue_0 = true;
        gdjs.LevelsListCode.GDlong_9595buttonObjects1[k] = gdjs.LevelsListCode.GDlong_9595buttonObjects1[i];
        ++k;
    }
}
gdjs.LevelsListCode.GDlong_9595buttonObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BtnBackLevels"), gdjs.LevelsListCode.GDBtnBackLevelsObjects1);
/* Reuse gdjs.LevelsListCode.GDlong_9595buttonObjects1 */
{for(var i = 0, len = gdjs.LevelsListCode.GDlong_9595buttonObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDlong_9595buttonObjects1[i].setX((( gdjs.LevelsListCode.GDBtnBackLevelsObjects1.length === 0 ) ? 0 :gdjs.LevelsListCode.GDBtnBackLevelsObjects1[0].getX()) + (( gdjs.LevelsListCode.GDBtnBackLevelsObjects1.length === 0 ) ? 0 :gdjs.LevelsListCode.GDBtnBackLevelsObjects1[0].getWidth()) / 2 - (gdjs.LevelsListCode.GDlong_9595buttonObjects1[i].getWidth()) / 2);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDlong_9595buttonObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDlong_9595buttonObjects1[i].setY((( gdjs.LevelsListCode.GDBtnBackLevelsObjects1.length === 0 ) ? 0 :gdjs.LevelsListCode.GDBtnBackLevelsObjects1[0].getY()) + (( gdjs.LevelsListCode.GDBtnBackLevelsObjects1.length === 0 ) ? 0 :gdjs.LevelsListCode.GDBtnBackLevelsObjects1[0].getHeight()) / 2 - (gdjs.LevelsListCode.GDlong_9595buttonObjects1[i].getHeight()) / 2);
}
}
}

}


};gdjs.LevelsListCode.userFunc0x3945bb8 = function GDJSInlineCode(runtimeScene) {
"use strict";
  try {
    const layer = runtimeScene.getLayer("");
    const W = layer.getCameraWidth(); const H = layer.getCameraHeight();
    const L = layer.getCameraX() - W / 2; const T = layer.getCameraY() - H / 2;
    const IW = 1672; const IH = 941;
    const Scale = 1.08 * Math.max(W / IW, H / IH);
    const Wbg = IW * Scale; const Hbg = IH * Scale;
    const sv = runtimeScene.getVariables();
    let u = 0.5; let v = 0.5;
    try { u = sv.get("MenuU").getAsNumber(); v = sv.get("MenuV").getAsNumber(); } catch (e) {}
    u = Math.min(1, Math.max(0, u)); v = Math.min(1, Math.max(0, v));
    let X = L - u * (Wbg - W); let Y = T - v * (Hbg - H);
    X = Math.min(L, Math.max(L + W - Wbg, X));
    Y = Math.min(T, Math.max(T + H - Hbg, Y));
    for (const b of runtimeScene.getObjects("MenuBg")) { try { b.setWidth(Wbg); b.setHeight(Hbg); b.setX(X); b.setY(Y); } catch (e) {} }
    for (const d of runtimeScene.getObjects("MenuDim")) { try { d.setWidth(W); d.setHeight(H); d.setX(L); d.setY(T); d.setOpacity(75); } catch (e) {} }
  } catch (e) {}
};
gdjs.LevelsListCode.eventsList25 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(gdjs.randomFloatInRange(0, 1));
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(gdjs.randomFloatInRange(0, 1));
}
}

}


{


gdjs.LevelsListCode.userFunc0x3945bb8(runtimeScene);

}


};gdjs.LevelsListCode.userFunc0x5d21fa0 = function GDJSInlineCode(runtimeScene) {
"use strict";
  runtimeScene.getGame().prioritizeLoadingOfScene('Adventure');
};
gdjs.LevelsListCode.eventsList26 = function(runtimeScene) {

{


gdjs.LevelsListCode.userFunc0x5d21fa0(runtimeScene);

}


};gdjs.LevelsListCode.eventsList27 = function(runtimeScene) {

{


gdjs.LevelsListCode.userFunc0x30954d8(runtimeScene);

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BtnStartAdventure"), gdjs.LevelsListCode.GDBtnStartAdventureObjects1);
gdjs.copyArray(runtimeScene.getObjects("LevelPopupText"), gdjs.LevelsListCode.GDLevelPopupTextObjects1);
{for(var i = 0, len = gdjs.LevelsListCode.GDBtnStartAdventureObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDBtnStartAdventureObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelPopupTextObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelPopupTextObjects1[i].hide();
}
}
{runtimeScene.getScene().getVariables().getFromIndex(3).setBoolean(false);
}
{runtimeScene.getScene().getVariables().getFromIndex(4).setString("");
}

{ //Subevents
gdjs.LevelsListCode.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {

{ //Subevents
gdjs.LevelsListCode.eventsList1(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("LevelSlot1"), gdjs.LevelsListCode.GDLevelSlot1Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.LevelsListCode.mapOfGDgdjs_9546LevelsListCode_9546GDLevelSlot1Objects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(4).setString("level_1");
}

{ //Subevents
gdjs.LevelsListCode.eventsList3(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("LevelSlot2"), gdjs.LevelsListCode.GDLevelSlot2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.LevelsListCode.mapOfGDgdjs_9546LevelsListCode_9546GDLevelSlot2Objects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(4).setString("level_2");
}

{ //Subevents
gdjs.LevelsListCode.eventsList5(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("LevelSlot3"), gdjs.LevelsListCode.GDLevelSlot3Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.LevelsListCode.mapOfGDgdjs_9546LevelsListCode_9546GDLevelSlot3Objects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(4).setString("level_3");
}

{ //Subevents
gdjs.LevelsListCode.eventsList7(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("LevelSlot4"), gdjs.LevelsListCode.GDLevelSlot4Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.LevelsListCode.mapOfGDgdjs_9546LevelsListCode_9546GDLevelSlot4Objects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(4).setString("level_4");
}

{ //Subevents
gdjs.LevelsListCode.eventsList9(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("LevelSlot5"), gdjs.LevelsListCode.GDLevelSlot5Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.LevelsListCode.mapOfGDgdjs_9546LevelsListCode_9546GDLevelSlot5Objects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(4).setString("level_5");
}

{ //Subevents
gdjs.LevelsListCode.eventsList11(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("LevelSlot6"), gdjs.LevelsListCode.GDLevelSlot6Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.LevelsListCode.mapOfGDgdjs_9546LevelsListCode_9546GDLevelSlot6Objects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(4).setString("level_6");
}

{ //Subevents
gdjs.LevelsListCode.eventsList13(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("LevelSlot7"), gdjs.LevelsListCode.GDLevelSlot7Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.LevelsListCode.mapOfGDgdjs_9546LevelsListCode_9546GDLevelSlot7Objects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(4).setString("level_7");
}

{ //Subevents
gdjs.LevelsListCode.eventsList15(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("LevelSlot8"), gdjs.LevelsListCode.GDLevelSlot8Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.LevelsListCode.mapOfGDgdjs_9546LevelsListCode_9546GDLevelSlot8Objects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(4).setString("level_8");
}

{ //Subevents
gdjs.LevelsListCode.eventsList17(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("LevelSlot9"), gdjs.LevelsListCode.GDLevelSlot9Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.LevelsListCode.mapOfGDgdjs_9546LevelsListCode_9546GDLevelSlot9Objects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(4).setString("level_9");
}

{ //Subevents
gdjs.LevelsListCode.eventsList19(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("LevelSlot10"), gdjs.LevelsListCode.GDLevelSlot10Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.LevelsListCode.mapOfGDgdjs_9546LevelsListCode_9546GDLevelSlot10Objects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(4).setString("level_10");
}

{ //Subevents
gdjs.LevelsListCode.eventsList21(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BtnStartAdventure"), gdjs.LevelsListCode.GDBtnStartAdventureObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.LevelsListCode.mapOfGDgdjs_9546LevelsListCode_9546GDBtnStartAdventureObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(3).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !(runtimeScene.getScene().getVariables().getFromIndex(4).getAsString() == "");
}
}
}
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.LevelsListCode.eventsList22(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BtnBackLevels"), gdjs.LevelsListCode.GDBtnBackLevelsObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.LevelsListCode.mapOfGDgdjs_9546LevelsListCode_9546GDBtnBackLevelsObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "CharacterMenu", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {

{ //Subevents
gdjs.LevelsListCode.eventsList23(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("BtnBackLevels"), gdjs.LevelsListCode.GDBtnBackLevelsObjects1);
gdjs.copyArray(runtimeScene.getObjects("BtnStartAdventure"), gdjs.LevelsListCode.GDBtnStartAdventureObjects1);
gdjs.copyArray(runtimeScene.getObjects("LevelPopupText"), gdjs.LevelsListCode.GDLevelPopupTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("LevelSlot1"), gdjs.LevelsListCode.GDLevelSlot1Objects1);
gdjs.copyArray(runtimeScene.getObjects("LevelSlot10"), gdjs.LevelsListCode.GDLevelSlot10Objects1);
gdjs.copyArray(runtimeScene.getObjects("LevelSlot2"), gdjs.LevelsListCode.GDLevelSlot2Objects1);
gdjs.copyArray(runtimeScene.getObjects("LevelSlot3"), gdjs.LevelsListCode.GDLevelSlot3Objects1);
gdjs.copyArray(runtimeScene.getObjects("LevelSlot4"), gdjs.LevelsListCode.GDLevelSlot4Objects1);
gdjs.copyArray(runtimeScene.getObjects("LevelSlot5"), gdjs.LevelsListCode.GDLevelSlot5Objects1);
gdjs.copyArray(runtimeScene.getObjects("LevelSlot6"), gdjs.LevelsListCode.GDLevelSlot6Objects1);
gdjs.copyArray(runtimeScene.getObjects("LevelSlot7"), gdjs.LevelsListCode.GDLevelSlot7Objects1);
gdjs.copyArray(runtimeScene.getObjects("LevelSlot8"), gdjs.LevelsListCode.GDLevelSlot8Objects1);
gdjs.copyArray(runtimeScene.getObjects("LevelSlot9"), gdjs.LevelsListCode.GDLevelSlot9Objects1);
gdjs.copyArray(runtimeScene.getObjects("LevelsTitleText"), gdjs.LevelsListCode.GDLevelsTitleTextObjects1);
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelsTitleTextObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelsTitleTextObjects1[i].setX((gdjs.evtTools.camera.getCameraWidth(runtimeScene, "UI", 0) - 560) / 2);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelsTitleTextObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelsTitleTextObjects1[i].setY(24);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelsTitleTextObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelsTitleTextObjects1[i].setWrapping(true);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelsTitleTextObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelsTitleTextObjects1[i].setWrappingWidth(560);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDBtnBackLevelsObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDBtnBackLevelsObjects1[i].setX((gdjs.evtTools.camera.getCameraWidth(runtimeScene, "UI", 0) - 560) / 2);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDBtnBackLevelsObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDBtnBackLevelsObjects1[i].setY(110);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot1Objects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot1Objects1[i].setX((gdjs.evtTools.camera.getCameraWidth(runtimeScene, "UI", 0) - 560) / 2);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot1Objects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot1Objects1[i].setY(190);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot2Objects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot2Objects1[i].setX((gdjs.evtTools.camera.getCameraWidth(runtimeScene, "UI", 0) - 560) / 2);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot2Objects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot2Objects1[i].setY(262);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot3Objects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot3Objects1[i].setX((gdjs.evtTools.camera.getCameraWidth(runtimeScene, "UI", 0) - 560) / 2);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot3Objects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot3Objects1[i].setY(334);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot4Objects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot4Objects1[i].setX((gdjs.evtTools.camera.getCameraWidth(runtimeScene, "UI", 0) - 560) / 2);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot4Objects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot4Objects1[i].setY(406);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot5Objects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot5Objects1[i].setX((gdjs.evtTools.camera.getCameraWidth(runtimeScene, "UI", 0) - 560) / 2);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot5Objects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot5Objects1[i].setY(478);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot6Objects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot6Objects1[i].setX((gdjs.evtTools.camera.getCameraWidth(runtimeScene, "UI", 0) - 560) / 2);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot6Objects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot6Objects1[i].setY(550);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot7Objects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot7Objects1[i].setX((gdjs.evtTools.camera.getCameraWidth(runtimeScene, "UI", 0) - 560) / 2);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot7Objects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot7Objects1[i].setY(622);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot8Objects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot8Objects1[i].setX((gdjs.evtTools.camera.getCameraWidth(runtimeScene, "UI", 0) - 560) / 2);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot8Objects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot8Objects1[i].setY(694);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot9Objects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot9Objects1[i].setX((gdjs.evtTools.camera.getCameraWidth(runtimeScene, "UI", 0) - 560) / 2);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot9Objects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot9Objects1[i].setY(766);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot10Objects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot10Objects1[i].setX((gdjs.evtTools.camera.getCameraWidth(runtimeScene, "UI", 0) - 560) / 2);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelSlot10Objects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelSlot10Objects1[i].setY(838);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDBtnStartAdventureObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDBtnStartAdventureObjects1[i].setX((gdjs.evtTools.camera.getCameraWidth(runtimeScene, "UI", 0) - 560) / 2);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDBtnStartAdventureObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDBtnStartAdventureObjects1[i].setY(920);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelPopupTextObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelPopupTextObjects1[i].setX((gdjs.evtTools.camera.getCameraWidth(runtimeScene, "UI", 0) - 560) / 2);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelPopupTextObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelPopupTextObjects1[i].setY(1000);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelPopupTextObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelPopupTextObjects1[i].setWrapping(true);
}
}
{for(var i = 0, len = gdjs.LevelsListCode.GDLevelPopupTextObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDLevelPopupTextObjects1[i].setWrappingWidth(560);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(2).setBoolean(false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left"));
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.input.hasAnyTouchOrMouseStarted(runtimeScene));
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(2).setBoolean(true);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BtnPageNext"), gdjs.LevelsListCode.GDBtnPageNextObjects1);
{for(var i = 0, len = gdjs.LevelsListCode.GDBtnPageNextObjects1.length ;i < len;++i) {
    gdjs.LevelsListCode.GDBtnPageNextObjects1[i].getBehavior("Text").setText("11-20 >");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BtnPageNext"), gdjs.LevelsListCode.GDBtnPageNextObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.LevelsListCode.mapOfGDgdjs_9546LevelsListCode_9546GDBtnPageNextObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "LevelsPage2", false);
}
}

}


{


gdjs.LevelsListCode.userFunc0x3913b48(runtimeScene);

}


{


gdjs.LevelsListCode.eventsList24(runtimeScene);
}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtsExt__VaultarisMusic__RequestMenuMusic.func(runtimeScene, null);
}
}

}


{


gdjs.LevelsListCode.eventsList25(runtimeScene);
}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {

{ //Subevents
gdjs.LevelsListCode.eventsList26(runtimeScene);} //End of subevents
}

}


};

gdjs.LevelsListCode.func = function(runtimeScene) {
  VaultarisLevels.update(runtimeScene,1);
  return;
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.LevelsListCode.GDLevelsTitleTextObjects1.length = 0;
gdjs.LevelsListCode.GDLevelsTitleTextObjects2.length = 0;
gdjs.LevelsListCode.GDLevelsTitleTextObjects3.length = 0;
gdjs.LevelsListCode.GDLevelsTitleTextObjects4.length = 0;
gdjs.LevelsListCode.GDBtnBackLevelsObjects1.length = 0;
gdjs.LevelsListCode.GDBtnBackLevelsObjects2.length = 0;
gdjs.LevelsListCode.GDBtnBackLevelsObjects3.length = 0;
gdjs.LevelsListCode.GDBtnBackLevelsObjects4.length = 0;
gdjs.LevelsListCode.GDLevelSlot1Objects1.length = 0;
gdjs.LevelsListCode.GDLevelSlot1Objects2.length = 0;
gdjs.LevelsListCode.GDLevelSlot1Objects3.length = 0;
gdjs.LevelsListCode.GDLevelSlot1Objects4.length = 0;
gdjs.LevelsListCode.GDLevelSlot2Objects1.length = 0;
gdjs.LevelsListCode.GDLevelSlot2Objects2.length = 0;
gdjs.LevelsListCode.GDLevelSlot2Objects3.length = 0;
gdjs.LevelsListCode.GDLevelSlot2Objects4.length = 0;
gdjs.LevelsListCode.GDLevelSlot3Objects1.length = 0;
gdjs.LevelsListCode.GDLevelSlot3Objects2.length = 0;
gdjs.LevelsListCode.GDLevelSlot3Objects3.length = 0;
gdjs.LevelsListCode.GDLevelSlot3Objects4.length = 0;
gdjs.LevelsListCode.GDLevelSlot4Objects1.length = 0;
gdjs.LevelsListCode.GDLevelSlot4Objects2.length = 0;
gdjs.LevelsListCode.GDLevelSlot4Objects3.length = 0;
gdjs.LevelsListCode.GDLevelSlot4Objects4.length = 0;
gdjs.LevelsListCode.GDLevelSlot5Objects1.length = 0;
gdjs.LevelsListCode.GDLevelSlot5Objects2.length = 0;
gdjs.LevelsListCode.GDLevelSlot5Objects3.length = 0;
gdjs.LevelsListCode.GDLevelSlot5Objects4.length = 0;
gdjs.LevelsListCode.GDLevelSlot6Objects1.length = 0;
gdjs.LevelsListCode.GDLevelSlot6Objects2.length = 0;
gdjs.LevelsListCode.GDLevelSlot6Objects3.length = 0;
gdjs.LevelsListCode.GDLevelSlot6Objects4.length = 0;
gdjs.LevelsListCode.GDLevelSlot7Objects1.length = 0;
gdjs.LevelsListCode.GDLevelSlot7Objects2.length = 0;
gdjs.LevelsListCode.GDLevelSlot7Objects3.length = 0;
gdjs.LevelsListCode.GDLevelSlot7Objects4.length = 0;
gdjs.LevelsListCode.GDLevelSlot8Objects1.length = 0;
gdjs.LevelsListCode.GDLevelSlot8Objects2.length = 0;
gdjs.LevelsListCode.GDLevelSlot8Objects3.length = 0;
gdjs.LevelsListCode.GDLevelSlot8Objects4.length = 0;
gdjs.LevelsListCode.GDLevelSlot9Objects1.length = 0;
gdjs.LevelsListCode.GDLevelSlot9Objects2.length = 0;
gdjs.LevelsListCode.GDLevelSlot9Objects3.length = 0;
gdjs.LevelsListCode.GDLevelSlot9Objects4.length = 0;
gdjs.LevelsListCode.GDLevelSlot10Objects1.length = 0;
gdjs.LevelsListCode.GDLevelSlot10Objects2.length = 0;
gdjs.LevelsListCode.GDLevelSlot10Objects3.length = 0;
gdjs.LevelsListCode.GDLevelSlot10Objects4.length = 0;
gdjs.LevelsListCode.GDBtnStartAdventureObjects1.length = 0;
gdjs.LevelsListCode.GDBtnStartAdventureObjects2.length = 0;
gdjs.LevelsListCode.GDBtnStartAdventureObjects3.length = 0;
gdjs.LevelsListCode.GDBtnStartAdventureObjects4.length = 0;
gdjs.LevelsListCode.GDLevelPopupTextObjects1.length = 0;
gdjs.LevelsListCode.GDLevelPopupTextObjects2.length = 0;
gdjs.LevelsListCode.GDLevelPopupTextObjects3.length = 0;
gdjs.LevelsListCode.GDLevelPopupTextObjects4.length = 0;
gdjs.LevelsListCode.GDBtnPageNextObjects1.length = 0;
gdjs.LevelsListCode.GDBtnPageNextObjects2.length = 0;
gdjs.LevelsListCode.GDBtnPageNextObjects3.length = 0;
gdjs.LevelsListCode.GDBtnPageNextObjects4.length = 0;
gdjs.LevelsListCode.GDMenuBgObjects1.length = 0;
gdjs.LevelsListCode.GDMenuBgObjects2.length = 0;
gdjs.LevelsListCode.GDMenuBgObjects3.length = 0;
gdjs.LevelsListCode.GDMenuBgObjects4.length = 0;
gdjs.LevelsListCode.GDMenuDimObjects1.length = 0;
gdjs.LevelsListCode.GDMenuDimObjects2.length = 0;
gdjs.LevelsListCode.GDMenuDimObjects3.length = 0;
gdjs.LevelsListCode.GDMenuDimObjects4.length = 0;
gdjs.LevelsListCode.GDlong_9595buttonObjects1.length = 0;
gdjs.LevelsListCode.GDlong_9595buttonObjects2.length = 0;
gdjs.LevelsListCode.GDlong_9595buttonObjects3.length = 0;
gdjs.LevelsListCode.GDlong_9595buttonObjects4.length = 0;
gdjs.LevelsListCode.GDshort_9595buttonObjects1.length = 0;
gdjs.LevelsListCode.GDshort_9595buttonObjects2.length = 0;
gdjs.LevelsListCode.GDshort_9595buttonObjects3.length = 0;
gdjs.LevelsListCode.GDshort_9595buttonObjects4.length = 0;
gdjs.LevelsListCode.GDBtnTabPanelObjects1.length = 0;
gdjs.LevelsListCode.GDBtnTabPanelObjects2.length = 0;
gdjs.LevelsListCode.GDBtnTabPanelObjects3.length = 0;
gdjs.LevelsListCode.GDBtnTabPanelObjects4.length = 0;
gdjs.LevelsListCode.GDPanelStandardObjects1.length = 0;
gdjs.LevelsListCode.GDPanelStandardObjects2.length = 0;
gdjs.LevelsListCode.GDPanelStandardObjects3.length = 0;
gdjs.LevelsListCode.GDPanelStandardObjects4.length = 0;
gdjs.LevelsListCode.GDPanelWideObjects1.length = 0;
gdjs.LevelsListCode.GDPanelWideObjects2.length = 0;
gdjs.LevelsListCode.GDPanelWideObjects3.length = 0;
gdjs.LevelsListCode.GDPanelWideObjects4.length = 0;
gdjs.LevelsListCode.GDPanelStripObjects1.length = 0;
gdjs.LevelsListCode.GDPanelStripObjects2.length = 0;
gdjs.LevelsListCode.GDPanelStripObjects3.length = 0;
gdjs.LevelsListCode.GDPanelStripObjects4.length = 0;

gdjs.LevelsListCode.eventsList27(runtimeScene);
gdjs.LevelsListCode.GDLevelsTitleTextObjects1.length = 0;
gdjs.LevelsListCode.GDLevelsTitleTextObjects2.length = 0;
gdjs.LevelsListCode.GDLevelsTitleTextObjects3.length = 0;
gdjs.LevelsListCode.GDLevelsTitleTextObjects4.length = 0;
gdjs.LevelsListCode.GDBtnBackLevelsObjects1.length = 0;
gdjs.LevelsListCode.GDBtnBackLevelsObjects2.length = 0;
gdjs.LevelsListCode.GDBtnBackLevelsObjects3.length = 0;
gdjs.LevelsListCode.GDBtnBackLevelsObjects4.length = 0;
gdjs.LevelsListCode.GDLevelSlot1Objects1.length = 0;
gdjs.LevelsListCode.GDLevelSlot1Objects2.length = 0;
gdjs.LevelsListCode.GDLevelSlot1Objects3.length = 0;
gdjs.LevelsListCode.GDLevelSlot1Objects4.length = 0;
gdjs.LevelsListCode.GDLevelSlot2Objects1.length = 0;
gdjs.LevelsListCode.GDLevelSlot2Objects2.length = 0;
gdjs.LevelsListCode.GDLevelSlot2Objects3.length = 0;
gdjs.LevelsListCode.GDLevelSlot2Objects4.length = 0;
gdjs.LevelsListCode.GDLevelSlot3Objects1.length = 0;
gdjs.LevelsListCode.GDLevelSlot3Objects2.length = 0;
gdjs.LevelsListCode.GDLevelSlot3Objects3.length = 0;
gdjs.LevelsListCode.GDLevelSlot3Objects4.length = 0;
gdjs.LevelsListCode.GDLevelSlot4Objects1.length = 0;
gdjs.LevelsListCode.GDLevelSlot4Objects2.length = 0;
gdjs.LevelsListCode.GDLevelSlot4Objects3.length = 0;
gdjs.LevelsListCode.GDLevelSlot4Objects4.length = 0;
gdjs.LevelsListCode.GDLevelSlot5Objects1.length = 0;
gdjs.LevelsListCode.GDLevelSlot5Objects2.length = 0;
gdjs.LevelsListCode.GDLevelSlot5Objects3.length = 0;
gdjs.LevelsListCode.GDLevelSlot5Objects4.length = 0;
gdjs.LevelsListCode.GDLevelSlot6Objects1.length = 0;
gdjs.LevelsListCode.GDLevelSlot6Objects2.length = 0;
gdjs.LevelsListCode.GDLevelSlot6Objects3.length = 0;
gdjs.LevelsListCode.GDLevelSlot6Objects4.length = 0;
gdjs.LevelsListCode.GDLevelSlot7Objects1.length = 0;
gdjs.LevelsListCode.GDLevelSlot7Objects2.length = 0;
gdjs.LevelsListCode.GDLevelSlot7Objects3.length = 0;
gdjs.LevelsListCode.GDLevelSlot7Objects4.length = 0;
gdjs.LevelsListCode.GDLevelSlot8Objects1.length = 0;
gdjs.LevelsListCode.GDLevelSlot8Objects2.length = 0;
gdjs.LevelsListCode.GDLevelSlot8Objects3.length = 0;
gdjs.LevelsListCode.GDLevelSlot8Objects4.length = 0;
gdjs.LevelsListCode.GDLevelSlot9Objects1.length = 0;
gdjs.LevelsListCode.GDLevelSlot9Objects2.length = 0;
gdjs.LevelsListCode.GDLevelSlot9Objects3.length = 0;
gdjs.LevelsListCode.GDLevelSlot9Objects4.length = 0;
gdjs.LevelsListCode.GDLevelSlot10Objects1.length = 0;
gdjs.LevelsListCode.GDLevelSlot10Objects2.length = 0;
gdjs.LevelsListCode.GDLevelSlot10Objects3.length = 0;
gdjs.LevelsListCode.GDLevelSlot10Objects4.length = 0;
gdjs.LevelsListCode.GDBtnStartAdventureObjects1.length = 0;
gdjs.LevelsListCode.GDBtnStartAdventureObjects2.length = 0;
gdjs.LevelsListCode.GDBtnStartAdventureObjects3.length = 0;
gdjs.LevelsListCode.GDBtnStartAdventureObjects4.length = 0;
gdjs.LevelsListCode.GDLevelPopupTextObjects1.length = 0;
gdjs.LevelsListCode.GDLevelPopupTextObjects2.length = 0;
gdjs.LevelsListCode.GDLevelPopupTextObjects3.length = 0;
gdjs.LevelsListCode.GDLevelPopupTextObjects4.length = 0;
gdjs.LevelsListCode.GDBtnPageNextObjects1.length = 0;
gdjs.LevelsListCode.GDBtnPageNextObjects2.length = 0;
gdjs.LevelsListCode.GDBtnPageNextObjects3.length = 0;
gdjs.LevelsListCode.GDBtnPageNextObjects4.length = 0;
gdjs.LevelsListCode.GDMenuBgObjects1.length = 0;
gdjs.LevelsListCode.GDMenuBgObjects2.length = 0;
gdjs.LevelsListCode.GDMenuBgObjects3.length = 0;
gdjs.LevelsListCode.GDMenuBgObjects4.length = 0;
gdjs.LevelsListCode.GDMenuDimObjects1.length = 0;
gdjs.LevelsListCode.GDMenuDimObjects2.length = 0;
gdjs.LevelsListCode.GDMenuDimObjects3.length = 0;
gdjs.LevelsListCode.GDMenuDimObjects4.length = 0;
gdjs.LevelsListCode.GDlong_9595buttonObjects1.length = 0;
gdjs.LevelsListCode.GDlong_9595buttonObjects2.length = 0;
gdjs.LevelsListCode.GDlong_9595buttonObjects3.length = 0;
gdjs.LevelsListCode.GDlong_9595buttonObjects4.length = 0;
gdjs.LevelsListCode.GDshort_9595buttonObjects1.length = 0;
gdjs.LevelsListCode.GDshort_9595buttonObjects2.length = 0;
gdjs.LevelsListCode.GDshort_9595buttonObjects3.length = 0;
gdjs.LevelsListCode.GDshort_9595buttonObjects4.length = 0;
gdjs.LevelsListCode.GDBtnTabPanelObjects1.length = 0;
gdjs.LevelsListCode.GDBtnTabPanelObjects2.length = 0;
gdjs.LevelsListCode.GDBtnTabPanelObjects3.length = 0;
gdjs.LevelsListCode.GDBtnTabPanelObjects4.length = 0;
gdjs.LevelsListCode.GDPanelStandardObjects1.length = 0;
gdjs.LevelsListCode.GDPanelStandardObjects2.length = 0;
gdjs.LevelsListCode.GDPanelStandardObjects3.length = 0;
gdjs.LevelsListCode.GDPanelStandardObjects4.length = 0;
gdjs.LevelsListCode.GDPanelWideObjects1.length = 0;
gdjs.LevelsListCode.GDPanelWideObjects2.length = 0;
gdjs.LevelsListCode.GDPanelWideObjects3.length = 0;
gdjs.LevelsListCode.GDPanelWideObjects4.length = 0;
gdjs.LevelsListCode.GDPanelStripObjects1.length = 0;
gdjs.LevelsListCode.GDPanelStripObjects2.length = 0;
gdjs.LevelsListCode.GDPanelStripObjects3.length = 0;
gdjs.LevelsListCode.GDPanelStripObjects4.length = 0;


return;

}

gdjs['LevelsListCode'] = gdjs.LevelsListCode;
