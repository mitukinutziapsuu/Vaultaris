gdjs.MainMenuCode = {};
gdjs.MainMenuCode.localVariables = [];
gdjs.MainMenuCode.idToCallbackMap = new Map();
gdjs.MainMenuCode.GDTitleTextObjects1= [];
gdjs.MainMenuCode.GDTitleTextObjects2= [];
gdjs.MainMenuCode.GDTitleTextObjects3= [];
gdjs.MainMenuCode.GDTitleTextObjects4= [];
gdjs.MainMenuCode.GDBtnPlayObjects1= [];
gdjs.MainMenuCode.GDBtnPlayObjects2= [];
gdjs.MainMenuCode.GDBtnPlayObjects3= [];
gdjs.MainMenuCode.GDBtnPlayObjects4= [];
gdjs.MainMenuCode.GDBtnSettingsObjects1= [];
gdjs.MainMenuCode.GDBtnSettingsObjects2= [];
gdjs.MainMenuCode.GDBtnSettingsObjects3= [];
gdjs.MainMenuCode.GDBtnSettingsObjects4= [];
gdjs.MainMenuCode.GDBtnExitObjects1= [];
gdjs.MainMenuCode.GDBtnExitObjects2= [];
gdjs.MainMenuCode.GDBtnExitObjects3= [];
gdjs.MainMenuCode.GDBtnExitObjects4= [];
gdjs.MainMenuCode.GDBtnContinueObjects1= [];
gdjs.MainMenuCode.GDBtnContinueObjects2= [];
gdjs.MainMenuCode.GDBtnContinueObjects3= [];
gdjs.MainMenuCode.GDBtnContinueObjects4= [];
gdjs.MainMenuCode.GDSaveNoticeTextObjects1= [];
gdjs.MainMenuCode.GDSaveNoticeTextObjects2= [];
gdjs.MainMenuCode.GDSaveNoticeTextObjects3= [];
gdjs.MainMenuCode.GDSaveNoticeTextObjects4= [];
gdjs.MainMenuCode.GDOverwritePromptTextObjects1= [];
gdjs.MainMenuCode.GDOverwritePromptTextObjects2= [];
gdjs.MainMenuCode.GDOverwritePromptTextObjects3= [];
gdjs.MainMenuCode.GDOverwritePromptTextObjects4= [];
gdjs.MainMenuCode.GDBtnOverwriteConfirmObjects1= [];
gdjs.MainMenuCode.GDBtnOverwriteConfirmObjects2= [];
gdjs.MainMenuCode.GDBtnOverwriteConfirmObjects3= [];
gdjs.MainMenuCode.GDBtnOverwriteConfirmObjects4= [];
gdjs.MainMenuCode.GDBtnOverwriteCancelObjects1= [];
gdjs.MainMenuCode.GDBtnOverwriteCancelObjects2= [];
gdjs.MainMenuCode.GDBtnOverwriteCancelObjects3= [];
gdjs.MainMenuCode.GDBtnOverwriteCancelObjects4= [];
gdjs.MainMenuCode.GDPlayObjects1= [];
gdjs.MainMenuCode.GDPlayObjects2= [];
gdjs.MainMenuCode.GDPlayObjects3= [];
gdjs.MainMenuCode.GDPlayObjects4= [];
gdjs.MainMenuCode.GDMenuBgObjects1= [];
gdjs.MainMenuCode.GDMenuBgObjects2= [];
gdjs.MainMenuCode.GDMenuBgObjects3= [];
gdjs.MainMenuCode.GDMenuBgObjects4= [];
gdjs.MainMenuCode.GDMenuDimObjects1= [];
gdjs.MainMenuCode.GDMenuDimObjects2= [];
gdjs.MainMenuCode.GDMenuDimObjects3= [];
gdjs.MainMenuCode.GDMenuDimObjects4= [];
gdjs.MainMenuCode.GDlong_9595buttonObjects1= [];
gdjs.MainMenuCode.GDlong_9595buttonObjects2= [];
gdjs.MainMenuCode.GDlong_9595buttonObjects3= [];
gdjs.MainMenuCode.GDlong_9595buttonObjects4= [];
gdjs.MainMenuCode.GDshort_9595buttonObjects1= [];
gdjs.MainMenuCode.GDshort_9595buttonObjects2= [];
gdjs.MainMenuCode.GDshort_9595buttonObjects3= [];
gdjs.MainMenuCode.GDshort_9595buttonObjects4= [];
gdjs.MainMenuCode.GDBtnTabPanelObjects1= [];
gdjs.MainMenuCode.GDBtnTabPanelObjects2= [];
gdjs.MainMenuCode.GDBtnTabPanelObjects3= [];
gdjs.MainMenuCode.GDBtnTabPanelObjects4= [];
gdjs.MainMenuCode.GDPanelStandardObjects1= [];
gdjs.MainMenuCode.GDPanelStandardObjects2= [];
gdjs.MainMenuCode.GDPanelStandardObjects3= [];
gdjs.MainMenuCode.GDPanelStandardObjects4= [];
gdjs.MainMenuCode.GDPanelWideObjects1= [];
gdjs.MainMenuCode.GDPanelWideObjects2= [];
gdjs.MainMenuCode.GDPanelWideObjects3= [];
gdjs.MainMenuCode.GDPanelWideObjects4= [];
gdjs.MainMenuCode.GDPanelStripObjects1= [];
gdjs.MainMenuCode.GDPanelStripObjects2= [];
gdjs.MainMenuCode.GDPanelStripObjects3= [];
gdjs.MainMenuCode.GDPanelStripObjects4= [];


gdjs.MainMenuCode.userFunc0x30954d8 = function GDJSInlineCode(runtimeScene) {
"use strict";
  // PRE-8I FIX 2B CORRECTIVE — deliberate touch/mouse arbitration, declared first in the sheet so no
  // later event can act on a touch-derived mouse press (menus are pinch no-ops: no navigation, no
  // selection, no confirm/cancel). One-finger taps are replayed as a trusted press on release.
  const im = runtimeScene.getGame().getInputManager();
  const MOUSE_TOUCH = (gdjs.InputManager && gdjs.InputManager.MOUSE_TOUCH_ID !== undefined) ? gdjs.InputManager.MOUSE_TOUCH_ID : 1;
  const ids = (im.getAllTouchIdentifiers() || []).filter(function (tid) { return tid !== MOUSE_TOUCH; });
  const st = runtimeScene.__pre8i2cTouch || (runtimeScene.__pre8i2cTouch = { down: false, multi: false, x: 0, y: 0, synth: false });
  const LEFT = (gdjs.InputManager && gdjs.InputManager.MOUSE_LEFT_BUTTON !== undefined) ? gdjs.InputManager.MOUSE_LEFT_BUTTON : 0;
  if (ids.length > 0) {
    const a = ids[0];
    st.x = im.getTouchX(a);
    st.y = im.getTouchY(a);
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
  if (ids.length > 0) { try { runtimeScene.getVariables().get('UiInputArmed').setBoolean(false); } catch (eArm) {} }
};
gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDBtnPlayObjects2Objects = Hashtable.newFrom({"BtnPlay": gdjs.MainMenuCode.GDBtnPlayObjects2});
gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDBtnContinueObjects2Objects = Hashtable.newFrom({"BtnContinue": gdjs.MainMenuCode.GDBtnContinueObjects2});
gdjs.MainMenuCode.eventsList0 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(113).getAsBoolean();
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "LevelsList", false);
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
gdjs.copyArray(runtimeScene.getObjects("SaveNoticeText"), gdjs.MainMenuCode.GDSaveNoticeTextObjects2);
{for(var i = 0, len = gdjs.MainMenuCode.GDSaveNoticeTextObjects2.length ;i < len;++i) {
    gdjs.MainMenuCode.GDSaveNoticeTextObjects2[i].getBehavior("Text").setText("No saved progress — press Play");
}
}
elseEventsChainSatisfied = true;
}
}

}

}

};gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDBtnSettingsObjects2Objects = Hashtable.newFrom({"BtnSettings": gdjs.MainMenuCode.GDBtnSettingsObjects2});
gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDBtnExitObjects1Objects = Hashtable.newFrom({"BtnExit": gdjs.MainMenuCode.GDBtnExitObjects1});
gdjs.MainMenuCode.eventsList1 = function(runtimeScene) {

};gdjs.MainMenuCode.eventsList2 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("BtnPlay"), gdjs.MainMenuCode.GDBtnPlayObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDBtnPlayObjects2Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(3).getAsBoolean();
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "CharacterSelect", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BtnContinue"), gdjs.MainMenuCode.GDBtnContinueObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDBtnContinueObjects2Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(3).getAsBoolean();
}
}
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.MainMenuCode.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BtnSettings"), gdjs.MainMenuCode.GDBtnSettingsObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDBtnSettingsObjects2Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(3).getAsBoolean();
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Settings", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BtnExit"), gdjs.MainMenuCode.GDBtnExitObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDBtnExitObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(3).getAsBoolean();
}
}
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.MainMenuCode.eventsList1(runtimeScene);} //End of subevents
}

}


};gdjs.MainMenuCode.eventsList3 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getGame().getVariables().getFromIndex(113).getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.MainMenuCode.GDBtnContinueObjects1, gdjs.MainMenuCode.GDBtnContinueObjects2);

{for(var i = 0, len = gdjs.MainMenuCode.GDBtnContinueObjects2.length ;i < len;++i) {
    gdjs.MainMenuCode.GDBtnContinueObjects2[i].getBehavior("Opacity").setOpacity(128);
}
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
/* Reuse gdjs.MainMenuCode.GDBtnContinueObjects1 */
{for(var i = 0, len = gdjs.MainMenuCode.GDBtnContinueObjects1.length ;i < len;++i) {
    gdjs.MainMenuCode.GDBtnContinueObjects1[i].getBehavior("Opacity").setOpacity(255);
}
}
elseEventsChainSatisfied = true;
}
}

}

}

};gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDBtnOverwriteConfirmObjects1Objects = Hashtable.newFrom({"BtnOverwriteConfirm": gdjs.MainMenuCode.GDBtnOverwriteConfirmObjects1});
gdjs.MainMenuCode.userFunc0x328e308 = function GDJSInlineCode(runtimeScene) {
"use strict";
  // PRE-8I FIX 2B CORRECTIVE — a CONFIRMED new-game reset clears the defeated-enemy tracking, so
  // every map later rebuilds from the original 8F placements. This never runs for Continue.
  try { runtimeScene.getGame().getVariables().get('DefeatedEnemies').clearChildren(); } catch (eReset) {}
};
gdjs.MainMenuCode.eventsList4 = function(runtimeScene) {

{


gdjs.MainMenuCode.userFunc0x328e308(runtimeScene);

}


{


let isConditionTrue_0 = false;
{
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "CharacterSelect", false);
}
}

}


};gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDBtnOverwriteCancelObjects1Objects = Hashtable.newFrom({"BtnOverwriteCancel": gdjs.MainMenuCode.GDBtnOverwriteCancelObjects1});
gdjs.MainMenuCode.userFunc0x3913b48 = function GDJSInlineCode(runtimeScene) {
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
      if (px !== null && px >= o.getAABBLeft() && px <= o.getAABBRight() && py >= o.getAABBTop() && py <= o.getAABBBottom()) st = down ? 'Pressed' : 'Hover';
      try { o.setTexture(base + st + '.png', runtimeScene); } catch (e) {}
    }
  };
  swap('long_button', 'assets/Buttons_batch2/Button_Long_');
  swap('short_button', 'assets/Buttons_batch2/Button_Square_');
};
gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDlong_95959595buttonObjects2Objects = Hashtable.newFrom({"long_button": gdjs.MainMenuCode.GDlong_9595buttonObjects2});
gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDBtnPlayObjects2Objects = Hashtable.newFrom({"BtnPlay": gdjs.MainMenuCode.GDBtnPlayObjects2});
gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDlong_95959595buttonObjects2Objects = Hashtable.newFrom({"long_button": gdjs.MainMenuCode.GDlong_9595buttonObjects2});
gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDBtnPlayObjects2Objects = Hashtable.newFrom({"BtnPlay": gdjs.MainMenuCode.GDBtnPlayObjects2});
gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDlong_95959595buttonObjects2Objects = Hashtable.newFrom({"long_button": gdjs.MainMenuCode.GDlong_9595buttonObjects2});
gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDBtnContinueObjects2Objects = Hashtable.newFrom({"BtnContinue": gdjs.MainMenuCode.GDBtnContinueObjects2});
gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDlong_95959595buttonObjects2Objects = Hashtable.newFrom({"long_button": gdjs.MainMenuCode.GDlong_9595buttonObjects2});
gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDBtnContinueObjects2Objects = Hashtable.newFrom({"BtnContinue": gdjs.MainMenuCode.GDBtnContinueObjects2});
gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDlong_95959595buttonObjects2Objects = Hashtable.newFrom({"long_button": gdjs.MainMenuCode.GDlong_9595buttonObjects2});
gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDBtnSettingsObjects2Objects = Hashtable.newFrom({"BtnSettings": gdjs.MainMenuCode.GDBtnSettingsObjects2});
gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDlong_95959595buttonObjects2Objects = Hashtable.newFrom({"long_button": gdjs.MainMenuCode.GDlong_9595buttonObjects2});
gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDBtnSettingsObjects2Objects = Hashtable.newFrom({"BtnSettings": gdjs.MainMenuCode.GDBtnSettingsObjects2});
gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDlong_95959595buttonObjects2Objects = Hashtable.newFrom({"long_button": gdjs.MainMenuCode.GDlong_9595buttonObjects2});
gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDBtnExitObjects2Objects = Hashtable.newFrom({"BtnExit": gdjs.MainMenuCode.GDBtnExitObjects2});
gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDlong_95959595buttonObjects2Objects = Hashtable.newFrom({"long_button": gdjs.MainMenuCode.GDlong_9595buttonObjects2});
gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDBtnExitObjects2Objects = Hashtable.newFrom({"BtnExit": gdjs.MainMenuCode.GDBtnExitObjects2});
gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDlong_95959595buttonObjects2Objects = Hashtable.newFrom({"long_button": gdjs.MainMenuCode.GDlong_9595buttonObjects2});
gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDBtnOverwriteConfirmObjects2Objects = Hashtable.newFrom({"BtnOverwriteConfirm": gdjs.MainMenuCode.GDBtnOverwriteConfirmObjects2});
gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDlong_95959595buttonObjects2Objects = Hashtable.newFrom({"long_button": gdjs.MainMenuCode.GDlong_9595buttonObjects2});
gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDBtnOverwriteConfirmObjects2Objects = Hashtable.newFrom({"BtnOverwriteConfirm": gdjs.MainMenuCode.GDBtnOverwriteConfirmObjects2});
gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDlong_95959595buttonObjects2Objects = Hashtable.newFrom({"long_button": gdjs.MainMenuCode.GDlong_9595buttonObjects2});
gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDBtnOverwriteCancelObjects2Objects = Hashtable.newFrom({"BtnOverwriteCancel": gdjs.MainMenuCode.GDBtnOverwriteCancelObjects2});
gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDlong_95959595buttonObjects1Objects = Hashtable.newFrom({"long_button": gdjs.MainMenuCode.GDlong_9595buttonObjects1});
gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDBtnOverwriteCancelObjects1Objects = Hashtable.newFrom({"BtnOverwriteCancel": gdjs.MainMenuCode.GDBtnOverwriteCancelObjects1});
gdjs.MainMenuCode.eventsList5 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("BtnPlay"), gdjs.MainMenuCode.GDBtnPlayObjects2);
gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.MainMenuCode.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.MainMenuCode.GDBtnPlayObjects2.length;i<l;++i) {
    if ( gdjs.MainMenuCode.GDBtnPlayObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.MainMenuCode.GDBtnPlayObjects2[k] = gdjs.MainMenuCode.GDBtnPlayObjects2[i];
        ++k;
    }
}
gdjs.MainMenuCode.GDBtnPlayObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDlong_95959595buttonObjects2Objects, gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDBtnPlayObjects2Objects, false, runtimeScene, false);
}
if (isConditionTrue_0) {
/* Reuse gdjs.MainMenuCode.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.MainMenuCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.MainMenuCode.GDlong_9595buttonObjects2[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BtnPlay"), gdjs.MainMenuCode.GDBtnPlayObjects2);
gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.MainMenuCode.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.MainMenuCode.GDBtnPlayObjects2.length;i<l;++i) {
    if ( !(gdjs.MainMenuCode.GDBtnPlayObjects2[i].isVisible()) ) {
        isConditionTrue_0 = true;
        gdjs.MainMenuCode.GDBtnPlayObjects2[k] = gdjs.MainMenuCode.GDBtnPlayObjects2[i];
        ++k;
    }
}
gdjs.MainMenuCode.GDBtnPlayObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDlong_95959595buttonObjects2Objects, gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDBtnPlayObjects2Objects, false, runtimeScene, false);
}
if (isConditionTrue_0) {
/* Reuse gdjs.MainMenuCode.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.MainMenuCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.MainMenuCode.GDlong_9595buttonObjects2[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BtnContinue"), gdjs.MainMenuCode.GDBtnContinueObjects2);
gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.MainMenuCode.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.MainMenuCode.GDBtnContinueObjects2.length;i<l;++i) {
    if ( gdjs.MainMenuCode.GDBtnContinueObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.MainMenuCode.GDBtnContinueObjects2[k] = gdjs.MainMenuCode.GDBtnContinueObjects2[i];
        ++k;
    }
}
gdjs.MainMenuCode.GDBtnContinueObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDlong_95959595buttonObjects2Objects, gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDBtnContinueObjects2Objects, false, runtimeScene, false);
}
if (isConditionTrue_0) {
/* Reuse gdjs.MainMenuCode.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.MainMenuCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.MainMenuCode.GDlong_9595buttonObjects2[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BtnContinue"), gdjs.MainMenuCode.GDBtnContinueObjects2);
gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.MainMenuCode.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.MainMenuCode.GDBtnContinueObjects2.length;i<l;++i) {
    if ( !(gdjs.MainMenuCode.GDBtnContinueObjects2[i].isVisible()) ) {
        isConditionTrue_0 = true;
        gdjs.MainMenuCode.GDBtnContinueObjects2[k] = gdjs.MainMenuCode.GDBtnContinueObjects2[i];
        ++k;
    }
}
gdjs.MainMenuCode.GDBtnContinueObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDlong_95959595buttonObjects2Objects, gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDBtnContinueObjects2Objects, false, runtimeScene, false);
}
if (isConditionTrue_0) {
/* Reuse gdjs.MainMenuCode.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.MainMenuCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.MainMenuCode.GDlong_9595buttonObjects2[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BtnSettings"), gdjs.MainMenuCode.GDBtnSettingsObjects2);
gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.MainMenuCode.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.MainMenuCode.GDBtnSettingsObjects2.length;i<l;++i) {
    if ( gdjs.MainMenuCode.GDBtnSettingsObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.MainMenuCode.GDBtnSettingsObjects2[k] = gdjs.MainMenuCode.GDBtnSettingsObjects2[i];
        ++k;
    }
}
gdjs.MainMenuCode.GDBtnSettingsObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDlong_95959595buttonObjects2Objects, gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDBtnSettingsObjects2Objects, false, runtimeScene, false);
}
if (isConditionTrue_0) {
/* Reuse gdjs.MainMenuCode.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.MainMenuCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.MainMenuCode.GDlong_9595buttonObjects2[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BtnSettings"), gdjs.MainMenuCode.GDBtnSettingsObjects2);
gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.MainMenuCode.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.MainMenuCode.GDBtnSettingsObjects2.length;i<l;++i) {
    if ( !(gdjs.MainMenuCode.GDBtnSettingsObjects2[i].isVisible()) ) {
        isConditionTrue_0 = true;
        gdjs.MainMenuCode.GDBtnSettingsObjects2[k] = gdjs.MainMenuCode.GDBtnSettingsObjects2[i];
        ++k;
    }
}
gdjs.MainMenuCode.GDBtnSettingsObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDlong_95959595buttonObjects2Objects, gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDBtnSettingsObjects2Objects, false, runtimeScene, false);
}
if (isConditionTrue_0) {
/* Reuse gdjs.MainMenuCode.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.MainMenuCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.MainMenuCode.GDlong_9595buttonObjects2[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BtnExit"), gdjs.MainMenuCode.GDBtnExitObjects2);
gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.MainMenuCode.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.MainMenuCode.GDBtnExitObjects2.length;i<l;++i) {
    if ( gdjs.MainMenuCode.GDBtnExitObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.MainMenuCode.GDBtnExitObjects2[k] = gdjs.MainMenuCode.GDBtnExitObjects2[i];
        ++k;
    }
}
gdjs.MainMenuCode.GDBtnExitObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDlong_95959595buttonObjects2Objects, gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDBtnExitObjects2Objects, false, runtimeScene, false);
}
if (isConditionTrue_0) {
/* Reuse gdjs.MainMenuCode.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.MainMenuCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.MainMenuCode.GDlong_9595buttonObjects2[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BtnExit"), gdjs.MainMenuCode.GDBtnExitObjects2);
gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.MainMenuCode.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.MainMenuCode.GDBtnExitObjects2.length;i<l;++i) {
    if ( !(gdjs.MainMenuCode.GDBtnExitObjects2[i].isVisible()) ) {
        isConditionTrue_0 = true;
        gdjs.MainMenuCode.GDBtnExitObjects2[k] = gdjs.MainMenuCode.GDBtnExitObjects2[i];
        ++k;
    }
}
gdjs.MainMenuCode.GDBtnExitObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDlong_95959595buttonObjects2Objects, gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDBtnExitObjects2Objects, false, runtimeScene, false);
}
if (isConditionTrue_0) {
/* Reuse gdjs.MainMenuCode.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.MainMenuCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.MainMenuCode.GDlong_9595buttonObjects2[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BtnOverwriteConfirm"), gdjs.MainMenuCode.GDBtnOverwriteConfirmObjects2);
gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.MainMenuCode.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.MainMenuCode.GDBtnOverwriteConfirmObjects2.length;i<l;++i) {
    if ( gdjs.MainMenuCode.GDBtnOverwriteConfirmObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.MainMenuCode.GDBtnOverwriteConfirmObjects2[k] = gdjs.MainMenuCode.GDBtnOverwriteConfirmObjects2[i];
        ++k;
    }
}
gdjs.MainMenuCode.GDBtnOverwriteConfirmObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDlong_95959595buttonObjects2Objects, gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDBtnOverwriteConfirmObjects2Objects, false, runtimeScene, false);
}
if (isConditionTrue_0) {
/* Reuse gdjs.MainMenuCode.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.MainMenuCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.MainMenuCode.GDlong_9595buttonObjects2[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BtnOverwriteConfirm"), gdjs.MainMenuCode.GDBtnOverwriteConfirmObjects2);
gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.MainMenuCode.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.MainMenuCode.GDBtnOverwriteConfirmObjects2.length;i<l;++i) {
    if ( !(gdjs.MainMenuCode.GDBtnOverwriteConfirmObjects2[i].isVisible()) ) {
        isConditionTrue_0 = true;
        gdjs.MainMenuCode.GDBtnOverwriteConfirmObjects2[k] = gdjs.MainMenuCode.GDBtnOverwriteConfirmObjects2[i];
        ++k;
    }
}
gdjs.MainMenuCode.GDBtnOverwriteConfirmObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDlong_95959595buttonObjects2Objects, gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDBtnOverwriteConfirmObjects2Objects, false, runtimeScene, false);
}
if (isConditionTrue_0) {
/* Reuse gdjs.MainMenuCode.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.MainMenuCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.MainMenuCode.GDlong_9595buttonObjects2[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BtnOverwriteCancel"), gdjs.MainMenuCode.GDBtnOverwriteCancelObjects2);
gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.MainMenuCode.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.MainMenuCode.GDBtnOverwriteCancelObjects2.length;i<l;++i) {
    if ( gdjs.MainMenuCode.GDBtnOverwriteCancelObjects2[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.MainMenuCode.GDBtnOverwriteCancelObjects2[k] = gdjs.MainMenuCode.GDBtnOverwriteCancelObjects2[i];
        ++k;
    }
}
gdjs.MainMenuCode.GDBtnOverwriteCancelObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDlong_95959595buttonObjects2Objects, gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDBtnOverwriteCancelObjects2Objects, false, runtimeScene, false);
}
if (isConditionTrue_0) {
/* Reuse gdjs.MainMenuCode.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.MainMenuCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.MainMenuCode.GDlong_9595buttonObjects2[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BtnOverwriteCancel"), gdjs.MainMenuCode.GDBtnOverwriteCancelObjects1);
gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.MainMenuCode.GDlong_9595buttonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.MainMenuCode.GDBtnOverwriteCancelObjects1.length;i<l;++i) {
    if ( !(gdjs.MainMenuCode.GDBtnOverwriteCancelObjects1[i].isVisible()) ) {
        isConditionTrue_0 = true;
        gdjs.MainMenuCode.GDBtnOverwriteCancelObjects1[k] = gdjs.MainMenuCode.GDBtnOverwriteCancelObjects1[i];
        ++k;
    }
}
gdjs.MainMenuCode.GDBtnOverwriteCancelObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDlong_95959595buttonObjects1Objects, gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDBtnOverwriteCancelObjects1Objects, false, runtimeScene, false);
}
if (isConditionTrue_0) {
/* Reuse gdjs.MainMenuCode.GDlong_9595buttonObjects1 */
{for(var i = 0, len = gdjs.MainMenuCode.GDlong_9595buttonObjects1.length ;i < len;++i) {
    gdjs.MainMenuCode.GDlong_9595buttonObjects1[i].hide();
}
}
}

}


};gdjs.MainMenuCode.eventsList6 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.MainMenuCode.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.MainMenuCode.GDlong_9595buttonObjects2.length;i<l;++i) {
    if ( gdjs.MainMenuCode.GDlong_9595buttonObjects2[i].getVariableString(gdjs.MainMenuCode.GDlong_9595buttonObjects2[i].getVariables().getFromIndex(0)) == "BtnPlay" ) {
        isConditionTrue_0 = true;
        gdjs.MainMenuCode.GDlong_9595buttonObjects2[k] = gdjs.MainMenuCode.GDlong_9595buttonObjects2[i];
        ++k;
    }
}
gdjs.MainMenuCode.GDlong_9595buttonObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BtnPlay"), gdjs.MainMenuCode.GDBtnPlayObjects2);
/* Reuse gdjs.MainMenuCode.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.MainMenuCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.MainMenuCode.GDlong_9595buttonObjects2[i].setX((( gdjs.MainMenuCode.GDBtnPlayObjects2.length === 0 ) ? 0 :gdjs.MainMenuCode.GDBtnPlayObjects2[0].getX()) + (( gdjs.MainMenuCode.GDBtnPlayObjects2.length === 0 ) ? 0 :gdjs.MainMenuCode.GDBtnPlayObjects2[0].getWidth()) / 2 - (gdjs.MainMenuCode.GDlong_9595buttonObjects2[i].getWidth()) / 2);
}
}
{for(var i = 0, len = gdjs.MainMenuCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.MainMenuCode.GDlong_9595buttonObjects2[i].setY((( gdjs.MainMenuCode.GDBtnPlayObjects2.length === 0 ) ? 0 :gdjs.MainMenuCode.GDBtnPlayObjects2[0].getY()) + (( gdjs.MainMenuCode.GDBtnPlayObjects2.length === 0 ) ? 0 :gdjs.MainMenuCode.GDBtnPlayObjects2[0].getHeight()) / 2 - (gdjs.MainMenuCode.GDlong_9595buttonObjects2[i].getHeight()) / 2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.MainMenuCode.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.MainMenuCode.GDlong_9595buttonObjects2.length;i<l;++i) {
    if ( gdjs.MainMenuCode.GDlong_9595buttonObjects2[i].getVariableString(gdjs.MainMenuCode.GDlong_9595buttonObjects2[i].getVariables().getFromIndex(0)) == "BtnContinue" ) {
        isConditionTrue_0 = true;
        gdjs.MainMenuCode.GDlong_9595buttonObjects2[k] = gdjs.MainMenuCode.GDlong_9595buttonObjects2[i];
        ++k;
    }
}
gdjs.MainMenuCode.GDlong_9595buttonObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BtnContinue"), gdjs.MainMenuCode.GDBtnContinueObjects2);
/* Reuse gdjs.MainMenuCode.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.MainMenuCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.MainMenuCode.GDlong_9595buttonObjects2[i].setX((( gdjs.MainMenuCode.GDBtnContinueObjects2.length === 0 ) ? 0 :gdjs.MainMenuCode.GDBtnContinueObjects2[0].getX()) + (( gdjs.MainMenuCode.GDBtnContinueObjects2.length === 0 ) ? 0 :gdjs.MainMenuCode.GDBtnContinueObjects2[0].getWidth()) / 2 - (gdjs.MainMenuCode.GDlong_9595buttonObjects2[i].getWidth()) / 2);
}
}
{for(var i = 0, len = gdjs.MainMenuCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.MainMenuCode.GDlong_9595buttonObjects2[i].setY((( gdjs.MainMenuCode.GDBtnContinueObjects2.length === 0 ) ? 0 :gdjs.MainMenuCode.GDBtnContinueObjects2[0].getY()) + (( gdjs.MainMenuCode.GDBtnContinueObjects2.length === 0 ) ? 0 :gdjs.MainMenuCode.GDBtnContinueObjects2[0].getHeight()) / 2 - (gdjs.MainMenuCode.GDlong_9595buttonObjects2[i].getHeight()) / 2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.MainMenuCode.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.MainMenuCode.GDlong_9595buttonObjects2.length;i<l;++i) {
    if ( gdjs.MainMenuCode.GDlong_9595buttonObjects2[i].getVariableString(gdjs.MainMenuCode.GDlong_9595buttonObjects2[i].getVariables().getFromIndex(0)) == "BtnSettings" ) {
        isConditionTrue_0 = true;
        gdjs.MainMenuCode.GDlong_9595buttonObjects2[k] = gdjs.MainMenuCode.GDlong_9595buttonObjects2[i];
        ++k;
    }
}
gdjs.MainMenuCode.GDlong_9595buttonObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BtnSettings"), gdjs.MainMenuCode.GDBtnSettingsObjects2);
/* Reuse gdjs.MainMenuCode.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.MainMenuCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.MainMenuCode.GDlong_9595buttonObjects2[i].setX((( gdjs.MainMenuCode.GDBtnSettingsObjects2.length === 0 ) ? 0 :gdjs.MainMenuCode.GDBtnSettingsObjects2[0].getX()) + (( gdjs.MainMenuCode.GDBtnSettingsObjects2.length === 0 ) ? 0 :gdjs.MainMenuCode.GDBtnSettingsObjects2[0].getWidth()) / 2 - (gdjs.MainMenuCode.GDlong_9595buttonObjects2[i].getWidth()) / 2);
}
}
{for(var i = 0, len = gdjs.MainMenuCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.MainMenuCode.GDlong_9595buttonObjects2[i].setY((( gdjs.MainMenuCode.GDBtnSettingsObjects2.length === 0 ) ? 0 :gdjs.MainMenuCode.GDBtnSettingsObjects2[0].getY()) + (( gdjs.MainMenuCode.GDBtnSettingsObjects2.length === 0 ) ? 0 :gdjs.MainMenuCode.GDBtnSettingsObjects2[0].getHeight()) / 2 - (gdjs.MainMenuCode.GDlong_9595buttonObjects2[i].getHeight()) / 2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.MainMenuCode.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.MainMenuCode.GDlong_9595buttonObjects2.length;i<l;++i) {
    if ( gdjs.MainMenuCode.GDlong_9595buttonObjects2[i].getVariableString(gdjs.MainMenuCode.GDlong_9595buttonObjects2[i].getVariables().getFromIndex(0)) == "BtnExit" ) {
        isConditionTrue_0 = true;
        gdjs.MainMenuCode.GDlong_9595buttonObjects2[k] = gdjs.MainMenuCode.GDlong_9595buttonObjects2[i];
        ++k;
    }
}
gdjs.MainMenuCode.GDlong_9595buttonObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BtnExit"), gdjs.MainMenuCode.GDBtnExitObjects2);
/* Reuse gdjs.MainMenuCode.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.MainMenuCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.MainMenuCode.GDlong_9595buttonObjects2[i].setX((( gdjs.MainMenuCode.GDBtnExitObjects2.length === 0 ) ? 0 :gdjs.MainMenuCode.GDBtnExitObjects2[0].getX()) + (( gdjs.MainMenuCode.GDBtnExitObjects2.length === 0 ) ? 0 :gdjs.MainMenuCode.GDBtnExitObjects2[0].getWidth()) / 2 - (gdjs.MainMenuCode.GDlong_9595buttonObjects2[i].getWidth()) / 2);
}
}
{for(var i = 0, len = gdjs.MainMenuCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.MainMenuCode.GDlong_9595buttonObjects2[i].setY((( gdjs.MainMenuCode.GDBtnExitObjects2.length === 0 ) ? 0 :gdjs.MainMenuCode.GDBtnExitObjects2[0].getY()) + (( gdjs.MainMenuCode.GDBtnExitObjects2.length === 0 ) ? 0 :gdjs.MainMenuCode.GDBtnExitObjects2[0].getHeight()) / 2 - (gdjs.MainMenuCode.GDlong_9595buttonObjects2[i].getHeight()) / 2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.MainMenuCode.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.MainMenuCode.GDlong_9595buttonObjects2.length;i<l;++i) {
    if ( gdjs.MainMenuCode.GDlong_9595buttonObjects2[i].getVariableString(gdjs.MainMenuCode.GDlong_9595buttonObjects2[i].getVariables().getFromIndex(0)) == "BtnOverwriteConfirm" ) {
        isConditionTrue_0 = true;
        gdjs.MainMenuCode.GDlong_9595buttonObjects2[k] = gdjs.MainMenuCode.GDlong_9595buttonObjects2[i];
        ++k;
    }
}
gdjs.MainMenuCode.GDlong_9595buttonObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BtnOverwriteConfirm"), gdjs.MainMenuCode.GDBtnOverwriteConfirmObjects2);
/* Reuse gdjs.MainMenuCode.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.MainMenuCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.MainMenuCode.GDlong_9595buttonObjects2[i].setX((( gdjs.MainMenuCode.GDBtnOverwriteConfirmObjects2.length === 0 ) ? 0 :gdjs.MainMenuCode.GDBtnOverwriteConfirmObjects2[0].getX()) + (( gdjs.MainMenuCode.GDBtnOverwriteConfirmObjects2.length === 0 ) ? 0 :gdjs.MainMenuCode.GDBtnOverwriteConfirmObjects2[0].getWidth()) / 2 - (gdjs.MainMenuCode.GDlong_9595buttonObjects2[i].getWidth()) / 2);
}
}
{for(var i = 0, len = gdjs.MainMenuCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.MainMenuCode.GDlong_9595buttonObjects2[i].setY((( gdjs.MainMenuCode.GDBtnOverwriteConfirmObjects2.length === 0 ) ? 0 :gdjs.MainMenuCode.GDBtnOverwriteConfirmObjects2[0].getY()) + (( gdjs.MainMenuCode.GDBtnOverwriteConfirmObjects2.length === 0 ) ? 0 :gdjs.MainMenuCode.GDBtnOverwriteConfirmObjects2[0].getHeight()) / 2 - (gdjs.MainMenuCode.GDlong_9595buttonObjects2[i].getHeight()) / 2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.MainMenuCode.GDlong_9595buttonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.MainMenuCode.GDlong_9595buttonObjects1.length;i<l;++i) {
    if ( gdjs.MainMenuCode.GDlong_9595buttonObjects1[i].getVariableString(gdjs.MainMenuCode.GDlong_9595buttonObjects1[i].getVariables().getFromIndex(0)) == "BtnOverwriteCancel" ) {
        isConditionTrue_0 = true;
        gdjs.MainMenuCode.GDlong_9595buttonObjects1[k] = gdjs.MainMenuCode.GDlong_9595buttonObjects1[i];
        ++k;
    }
}
gdjs.MainMenuCode.GDlong_9595buttonObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BtnOverwriteCancel"), gdjs.MainMenuCode.GDBtnOverwriteCancelObjects1);
/* Reuse gdjs.MainMenuCode.GDlong_9595buttonObjects1 */
{for(var i = 0, len = gdjs.MainMenuCode.GDlong_9595buttonObjects1.length ;i < len;++i) {
    gdjs.MainMenuCode.GDlong_9595buttonObjects1[i].setX((( gdjs.MainMenuCode.GDBtnOverwriteCancelObjects1.length === 0 ) ? 0 :gdjs.MainMenuCode.GDBtnOverwriteCancelObjects1[0].getX()) + (( gdjs.MainMenuCode.GDBtnOverwriteCancelObjects1.length === 0 ) ? 0 :gdjs.MainMenuCode.GDBtnOverwriteCancelObjects1[0].getWidth()) / 2 - (gdjs.MainMenuCode.GDlong_9595buttonObjects1[i].getWidth()) / 2);
}
}
{for(var i = 0, len = gdjs.MainMenuCode.GDlong_9595buttonObjects1.length ;i < len;++i) {
    gdjs.MainMenuCode.GDlong_9595buttonObjects1[i].setY((( gdjs.MainMenuCode.GDBtnOverwriteCancelObjects1.length === 0 ) ? 0 :gdjs.MainMenuCode.GDBtnOverwriteCancelObjects1[0].getY()) + (( gdjs.MainMenuCode.GDBtnOverwriteCancelObjects1.length === 0 ) ? 0 :gdjs.MainMenuCode.GDBtnOverwriteCancelObjects1[0].getHeight()) / 2 - (gdjs.MainMenuCode.GDlong_9595buttonObjects1[i].getHeight()) / 2);
}
}
}

}


};gdjs.MainMenuCode.userFunc0x3945bb8 = function GDJSInlineCode(runtimeScene) {
"use strict";
  try {
    const layer = runtimeScene.getLayer("");
    const W = layer.getCameraWidth(); const H = layer.getCameraHeight();
    const L = layer.getCameraX() - W / 2; const T = layer.getCameraY() - H / 2;
    const IW = 2720; const IH = 1536;
    const Scale = 1.4 * Math.max(W / IW, H / IH);
    const Wbg = IW * Scale; const Hbg = IH * Scale;
    const sv = runtimeScene.getVariables();
    let u = 0.5; let v = 0.5;
    try { u = sv.get("MenuU").getAsNumber(); v = sv.get("MenuV").getAsNumber(); } catch (e) {}
    u = Math.min(1, Math.max(0, u)); v = Math.min(1, Math.max(0, v));
    let X = L - u * (Wbg - W); let Y = T - v * (Hbg - H);
    X = Math.min(L, Math.max(L + W - Wbg, X));
    Y = Math.min(T, Math.max(T + H - Hbg, Y));
    for (const b of runtimeScene.getObjects("MenuBg")) { try { b.setWidth(Wbg); b.setHeight(Hbg); b.setX(X); b.setY(Y); } catch (e) {} }
    for (const d of runtimeScene.getObjects("MenuDim")) { try { d.setWidth(W); d.setHeight(H); d.setX(L); d.setY(T); d.setOpacity(179); } catch (e) {} }
  } catch (e) {}
};
gdjs.MainMenuCode.eventsList7 = function(runtimeScene) {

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


gdjs.MainMenuCode.userFunc0x3945bb8(runtimeScene);

}


};gdjs.MainMenuCode.eventsList8 = function(runtimeScene) {

{


gdjs.MainMenuCode.userFunc0x30954d8(runtimeScene);

}


{


gdjs.MainMenuCode.eventsList2(runtimeScene);
}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BtnContinue"), gdjs.MainMenuCode.GDBtnContinueObjects1);
gdjs.copyArray(runtimeScene.getObjects("BtnExit"), gdjs.MainMenuCode.GDBtnExitObjects1);
gdjs.copyArray(runtimeScene.getObjects("BtnOverwriteCancel"), gdjs.MainMenuCode.GDBtnOverwriteCancelObjects1);
gdjs.copyArray(runtimeScene.getObjects("BtnOverwriteConfirm"), gdjs.MainMenuCode.GDBtnOverwriteConfirmObjects1);
gdjs.copyArray(runtimeScene.getObjects("OverwritePromptText"), gdjs.MainMenuCode.GDOverwritePromptTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("SaveNoticeText"), gdjs.MainMenuCode.GDSaveNoticeTextObjects1);
{for(var i = 0, len = gdjs.MainMenuCode.GDSaveNoticeTextObjects1.length ;i < len;++i) {
    gdjs.MainMenuCode.GDSaveNoticeTextObjects1[i].getBehavior("Text").setText("");
}
}
{for(var i = 0, len = gdjs.MainMenuCode.GDOverwritePromptTextObjects1.length ;i < len;++i) {
    gdjs.MainMenuCode.GDOverwritePromptTextObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.MainMenuCode.GDBtnOverwriteConfirmObjects1.length ;i < len;++i) {
    gdjs.MainMenuCode.GDBtnOverwriteConfirmObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.MainMenuCode.GDBtnOverwriteCancelObjects1.length ;i < len;++i) {
    gdjs.MainMenuCode.GDBtnOverwriteCancelObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.MainMenuCode.GDBtnContinueObjects1.length ;i < len;++i) {
    gdjs.MainMenuCode.GDBtnContinueObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.MainMenuCode.GDBtnExitObjects1.length ;i < len;++i) {
    gdjs.MainMenuCode.GDBtnExitObjects1[i].hide();
}
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setBoolean(false);
}

{ //Subevents
gdjs.MainMenuCode.eventsList3(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BtnOverwriteConfirm"), gdjs.MainMenuCode.GDBtnOverwriteConfirmObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDBtnOverwriteConfirmObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(3).getAsBoolean();
}
}
}
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.MainMenuCode.eventsList4(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BtnOverwriteCancel"), gdjs.MainMenuCode.GDBtnOverwriteCancelObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDBtnOverwriteCancelObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(3).getAsBoolean();
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.MainMenuCode.GDBtnOverwriteCancelObjects1 */
gdjs.copyArray(runtimeScene.getObjects("BtnOverwriteConfirm"), gdjs.MainMenuCode.GDBtnOverwriteConfirmObjects1);
gdjs.copyArray(runtimeScene.getObjects("OverwritePromptText"), gdjs.MainMenuCode.GDOverwritePromptTextObjects1);
{for(var i = 0, len = gdjs.MainMenuCode.GDOverwritePromptTextObjects1.length ;i < len;++i) {
    gdjs.MainMenuCode.GDOverwritePromptTextObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.MainMenuCode.GDBtnOverwriteConfirmObjects1.length ;i < len;++i) {
    gdjs.MainMenuCode.GDBtnOverwriteConfirmObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.MainMenuCode.GDBtnOverwriteCancelObjects1.length ;i < len;++i) {
    gdjs.MainMenuCode.GDBtnOverwriteCancelObjects1[i].hide();
}
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setBoolean(false);
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("BtnOverwriteCancel"), gdjs.MainMenuCode.GDBtnOverwriteCancelObjects1);
gdjs.copyArray(runtimeScene.getObjects("BtnOverwriteConfirm"), gdjs.MainMenuCode.GDBtnOverwriteConfirmObjects1);
gdjs.copyArray(runtimeScene.getObjects("OverwritePromptText"), gdjs.MainMenuCode.GDOverwritePromptTextObjects1);
{for(var i = 0, len = gdjs.MainMenuCode.GDOverwritePromptTextObjects1.length ;i < len;++i) {
    gdjs.MainMenuCode.GDOverwritePromptTextObjects1[i].setX((gdjs.evtTools.camera.getCameraWidth(runtimeScene, "UI", 0) - 560) / 2);
}
}
{for(var i = 0, len = gdjs.MainMenuCode.GDOverwritePromptTextObjects1.length ;i < len;++i) {
    gdjs.MainMenuCode.GDOverwritePromptTextObjects1[i].setY(gdjs.evtTools.camera.getCameraHeight(runtimeScene, "UI", 0) - 330);
}
}
{for(var i = 0, len = gdjs.MainMenuCode.GDOverwritePromptTextObjects1.length ;i < len;++i) {
    gdjs.MainMenuCode.GDOverwritePromptTextObjects1[i].setWrapping(true);
}
}
{for(var i = 0, len = gdjs.MainMenuCode.GDOverwritePromptTextObjects1.length ;i < len;++i) {
    gdjs.MainMenuCode.GDOverwritePromptTextObjects1[i].setWrappingWidth(560);
}
}
{for(var i = 0, len = gdjs.MainMenuCode.GDBtnOverwriteConfirmObjects1.length ;i < len;++i) {
    gdjs.MainMenuCode.GDBtnOverwriteConfirmObjects1[i].setX((gdjs.evtTools.camera.getCameraWidth(runtimeScene, "UI", 0) / 2) - 280);
}
}
{for(var i = 0, len = gdjs.MainMenuCode.GDBtnOverwriteConfirmObjects1.length ;i < len;++i) {
    gdjs.MainMenuCode.GDBtnOverwriteConfirmObjects1[i].setY(gdjs.evtTools.camera.getCameraHeight(runtimeScene, "UI", 0) - 190);
}
}
{for(var i = 0, len = gdjs.MainMenuCode.GDBtnOverwriteCancelObjects1.length ;i < len;++i) {
    gdjs.MainMenuCode.GDBtnOverwriteCancelObjects1[i].setX((gdjs.evtTools.camera.getCameraWidth(runtimeScene, "UI", 0) / 2) + 10);
}
}
{for(var i = 0, len = gdjs.MainMenuCode.GDBtnOverwriteCancelObjects1.length ;i < len;++i) {
    gdjs.MainMenuCode.GDBtnOverwriteCancelObjects1[i].setY(gdjs.evtTools.camera.getCameraHeight(runtimeScene, "UI", 0) - 190);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(3).setBoolean(false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(3).getAsBoolean();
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
{runtimeScene.getScene().getVariables().getFromIndex(3).setBoolean(true);
}
}

}


{


gdjs.MainMenuCode.userFunc0x3913b48(runtimeScene);

}


{


gdjs.MainMenuCode.eventsList5(runtimeScene);
}


{


gdjs.MainMenuCode.eventsList6(runtimeScene);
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


gdjs.MainMenuCode.eventsList7(runtimeScene);
}


};

gdjs.MainMenuCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.MainMenuCode.GDTitleTextObjects1.length = 0;
gdjs.MainMenuCode.GDTitleTextObjects2.length = 0;
gdjs.MainMenuCode.GDTitleTextObjects3.length = 0;
gdjs.MainMenuCode.GDTitleTextObjects4.length = 0;
gdjs.MainMenuCode.GDBtnPlayObjects1.length = 0;
gdjs.MainMenuCode.GDBtnPlayObjects2.length = 0;
gdjs.MainMenuCode.GDBtnPlayObjects3.length = 0;
gdjs.MainMenuCode.GDBtnPlayObjects4.length = 0;
gdjs.MainMenuCode.GDBtnSettingsObjects1.length = 0;
gdjs.MainMenuCode.GDBtnSettingsObjects2.length = 0;
gdjs.MainMenuCode.GDBtnSettingsObjects3.length = 0;
gdjs.MainMenuCode.GDBtnSettingsObjects4.length = 0;
gdjs.MainMenuCode.GDBtnExitObjects1.length = 0;
gdjs.MainMenuCode.GDBtnExitObjects2.length = 0;
gdjs.MainMenuCode.GDBtnExitObjects3.length = 0;
gdjs.MainMenuCode.GDBtnExitObjects4.length = 0;
gdjs.MainMenuCode.GDBtnContinueObjects1.length = 0;
gdjs.MainMenuCode.GDBtnContinueObjects2.length = 0;
gdjs.MainMenuCode.GDBtnContinueObjects3.length = 0;
gdjs.MainMenuCode.GDBtnContinueObjects4.length = 0;
gdjs.MainMenuCode.GDSaveNoticeTextObjects1.length = 0;
gdjs.MainMenuCode.GDSaveNoticeTextObjects2.length = 0;
gdjs.MainMenuCode.GDSaveNoticeTextObjects3.length = 0;
gdjs.MainMenuCode.GDSaveNoticeTextObjects4.length = 0;
gdjs.MainMenuCode.GDOverwritePromptTextObjects1.length = 0;
gdjs.MainMenuCode.GDOverwritePromptTextObjects2.length = 0;
gdjs.MainMenuCode.GDOverwritePromptTextObjects3.length = 0;
gdjs.MainMenuCode.GDOverwritePromptTextObjects4.length = 0;
gdjs.MainMenuCode.GDBtnOverwriteConfirmObjects1.length = 0;
gdjs.MainMenuCode.GDBtnOverwriteConfirmObjects2.length = 0;
gdjs.MainMenuCode.GDBtnOverwriteConfirmObjects3.length = 0;
gdjs.MainMenuCode.GDBtnOverwriteConfirmObjects4.length = 0;
gdjs.MainMenuCode.GDBtnOverwriteCancelObjects1.length = 0;
gdjs.MainMenuCode.GDBtnOverwriteCancelObjects2.length = 0;
gdjs.MainMenuCode.GDBtnOverwriteCancelObjects3.length = 0;
gdjs.MainMenuCode.GDBtnOverwriteCancelObjects4.length = 0;
gdjs.MainMenuCode.GDPlayObjects1.length = 0;
gdjs.MainMenuCode.GDPlayObjects2.length = 0;
gdjs.MainMenuCode.GDPlayObjects3.length = 0;
gdjs.MainMenuCode.GDPlayObjects4.length = 0;
gdjs.MainMenuCode.GDMenuBgObjects1.length = 0;
gdjs.MainMenuCode.GDMenuBgObjects2.length = 0;
gdjs.MainMenuCode.GDMenuBgObjects3.length = 0;
gdjs.MainMenuCode.GDMenuBgObjects4.length = 0;
gdjs.MainMenuCode.GDMenuDimObjects1.length = 0;
gdjs.MainMenuCode.GDMenuDimObjects2.length = 0;
gdjs.MainMenuCode.GDMenuDimObjects3.length = 0;
gdjs.MainMenuCode.GDMenuDimObjects4.length = 0;
gdjs.MainMenuCode.GDlong_9595buttonObjects1.length = 0;
gdjs.MainMenuCode.GDlong_9595buttonObjects2.length = 0;
gdjs.MainMenuCode.GDlong_9595buttonObjects3.length = 0;
gdjs.MainMenuCode.GDlong_9595buttonObjects4.length = 0;
gdjs.MainMenuCode.GDshort_9595buttonObjects1.length = 0;
gdjs.MainMenuCode.GDshort_9595buttonObjects2.length = 0;
gdjs.MainMenuCode.GDshort_9595buttonObjects3.length = 0;
gdjs.MainMenuCode.GDshort_9595buttonObjects4.length = 0;
gdjs.MainMenuCode.GDBtnTabPanelObjects1.length = 0;
gdjs.MainMenuCode.GDBtnTabPanelObjects2.length = 0;
gdjs.MainMenuCode.GDBtnTabPanelObjects3.length = 0;
gdjs.MainMenuCode.GDBtnTabPanelObjects4.length = 0;
gdjs.MainMenuCode.GDPanelStandardObjects1.length = 0;
gdjs.MainMenuCode.GDPanelStandardObjects2.length = 0;
gdjs.MainMenuCode.GDPanelStandardObjects3.length = 0;
gdjs.MainMenuCode.GDPanelStandardObjects4.length = 0;
gdjs.MainMenuCode.GDPanelWideObjects1.length = 0;
gdjs.MainMenuCode.GDPanelWideObjects2.length = 0;
gdjs.MainMenuCode.GDPanelWideObjects3.length = 0;
gdjs.MainMenuCode.GDPanelWideObjects4.length = 0;
gdjs.MainMenuCode.GDPanelStripObjects1.length = 0;
gdjs.MainMenuCode.GDPanelStripObjects2.length = 0;
gdjs.MainMenuCode.GDPanelStripObjects3.length = 0;
gdjs.MainMenuCode.GDPanelStripObjects4.length = 0;

gdjs.MainMenuCode.eventsList8(runtimeScene);
gdjs.MainMenuCode.GDTitleTextObjects1.length = 0;
gdjs.MainMenuCode.GDTitleTextObjects2.length = 0;
gdjs.MainMenuCode.GDTitleTextObjects3.length = 0;
gdjs.MainMenuCode.GDTitleTextObjects4.length = 0;
gdjs.MainMenuCode.GDBtnPlayObjects1.length = 0;
gdjs.MainMenuCode.GDBtnPlayObjects2.length = 0;
gdjs.MainMenuCode.GDBtnPlayObjects3.length = 0;
gdjs.MainMenuCode.GDBtnPlayObjects4.length = 0;
gdjs.MainMenuCode.GDBtnSettingsObjects1.length = 0;
gdjs.MainMenuCode.GDBtnSettingsObjects2.length = 0;
gdjs.MainMenuCode.GDBtnSettingsObjects3.length = 0;
gdjs.MainMenuCode.GDBtnSettingsObjects4.length = 0;
gdjs.MainMenuCode.GDBtnExitObjects1.length = 0;
gdjs.MainMenuCode.GDBtnExitObjects2.length = 0;
gdjs.MainMenuCode.GDBtnExitObjects3.length = 0;
gdjs.MainMenuCode.GDBtnExitObjects4.length = 0;
gdjs.MainMenuCode.GDBtnContinueObjects1.length = 0;
gdjs.MainMenuCode.GDBtnContinueObjects2.length = 0;
gdjs.MainMenuCode.GDBtnContinueObjects3.length = 0;
gdjs.MainMenuCode.GDBtnContinueObjects4.length = 0;
gdjs.MainMenuCode.GDSaveNoticeTextObjects1.length = 0;
gdjs.MainMenuCode.GDSaveNoticeTextObjects2.length = 0;
gdjs.MainMenuCode.GDSaveNoticeTextObjects3.length = 0;
gdjs.MainMenuCode.GDSaveNoticeTextObjects4.length = 0;
gdjs.MainMenuCode.GDOverwritePromptTextObjects1.length = 0;
gdjs.MainMenuCode.GDOverwritePromptTextObjects2.length = 0;
gdjs.MainMenuCode.GDOverwritePromptTextObjects3.length = 0;
gdjs.MainMenuCode.GDOverwritePromptTextObjects4.length = 0;
gdjs.MainMenuCode.GDBtnOverwriteConfirmObjects1.length = 0;
gdjs.MainMenuCode.GDBtnOverwriteConfirmObjects2.length = 0;
gdjs.MainMenuCode.GDBtnOverwriteConfirmObjects3.length = 0;
gdjs.MainMenuCode.GDBtnOverwriteConfirmObjects4.length = 0;
gdjs.MainMenuCode.GDBtnOverwriteCancelObjects1.length = 0;
gdjs.MainMenuCode.GDBtnOverwriteCancelObjects2.length = 0;
gdjs.MainMenuCode.GDBtnOverwriteCancelObjects3.length = 0;
gdjs.MainMenuCode.GDBtnOverwriteCancelObjects4.length = 0;
gdjs.MainMenuCode.GDPlayObjects1.length = 0;
gdjs.MainMenuCode.GDPlayObjects2.length = 0;
gdjs.MainMenuCode.GDPlayObjects3.length = 0;
gdjs.MainMenuCode.GDPlayObjects4.length = 0;
gdjs.MainMenuCode.GDMenuBgObjects1.length = 0;
gdjs.MainMenuCode.GDMenuBgObjects2.length = 0;
gdjs.MainMenuCode.GDMenuBgObjects3.length = 0;
gdjs.MainMenuCode.GDMenuBgObjects4.length = 0;
gdjs.MainMenuCode.GDMenuDimObjects1.length = 0;
gdjs.MainMenuCode.GDMenuDimObjects2.length = 0;
gdjs.MainMenuCode.GDMenuDimObjects3.length = 0;
gdjs.MainMenuCode.GDMenuDimObjects4.length = 0;
gdjs.MainMenuCode.GDlong_9595buttonObjects1.length = 0;
gdjs.MainMenuCode.GDlong_9595buttonObjects2.length = 0;
gdjs.MainMenuCode.GDlong_9595buttonObjects3.length = 0;
gdjs.MainMenuCode.GDlong_9595buttonObjects4.length = 0;
gdjs.MainMenuCode.GDshort_9595buttonObjects1.length = 0;
gdjs.MainMenuCode.GDshort_9595buttonObjects2.length = 0;
gdjs.MainMenuCode.GDshort_9595buttonObjects3.length = 0;
gdjs.MainMenuCode.GDshort_9595buttonObjects4.length = 0;
gdjs.MainMenuCode.GDBtnTabPanelObjects1.length = 0;
gdjs.MainMenuCode.GDBtnTabPanelObjects2.length = 0;
gdjs.MainMenuCode.GDBtnTabPanelObjects3.length = 0;
gdjs.MainMenuCode.GDBtnTabPanelObjects4.length = 0;
gdjs.MainMenuCode.GDPanelStandardObjects1.length = 0;
gdjs.MainMenuCode.GDPanelStandardObjects2.length = 0;
gdjs.MainMenuCode.GDPanelStandardObjects3.length = 0;
gdjs.MainMenuCode.GDPanelStandardObjects4.length = 0;
gdjs.MainMenuCode.GDPanelWideObjects1.length = 0;
gdjs.MainMenuCode.GDPanelWideObjects2.length = 0;
gdjs.MainMenuCode.GDPanelWideObjects3.length = 0;
gdjs.MainMenuCode.GDPanelWideObjects4.length = 0;
gdjs.MainMenuCode.GDPanelStripObjects1.length = 0;
gdjs.MainMenuCode.GDPanelStripObjects2.length = 0;
gdjs.MainMenuCode.GDPanelStripObjects3.length = 0;
gdjs.MainMenuCode.GDPanelStripObjects4.length = 0;


return;

}

gdjs['MainMenuCode'] = gdjs.MainMenuCode;
