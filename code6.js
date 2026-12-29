gdjs.SettingsCode = {};
gdjs.SettingsCode.localVariables = [];
gdjs.SettingsCode.idToCallbackMap = new Map();
gdjs.SettingsCode.GDTitleTextObjects1= [];
gdjs.SettingsCode.GDTitleTextObjects2= [];
gdjs.SettingsCode.GDTitleTextObjects3= [];
gdjs.SettingsCode.GDTitleTextObjects4= [];
gdjs.SettingsCode.GDBtnBackObjects1= [];
gdjs.SettingsCode.GDBtnBackObjects2= [];
gdjs.SettingsCode.GDBtnBackObjects3= [];
gdjs.SettingsCode.GDBtnBackObjects4= [];
gdjs.SettingsCode.GDBtnResetTutorialObjects1= [];
gdjs.SettingsCode.GDBtnResetTutorialObjects2= [];
gdjs.SettingsCode.GDBtnResetTutorialObjects3= [];
gdjs.SettingsCode.GDBtnResetTutorialObjects4= [];
gdjs.SettingsCode.GDResetTutPromptTextObjects1= [];
gdjs.SettingsCode.GDResetTutPromptTextObjects2= [];
gdjs.SettingsCode.GDResetTutPromptTextObjects3= [];
gdjs.SettingsCode.GDResetTutPromptTextObjects4= [];
gdjs.SettingsCode.GDBtnResetTutConfirmObjects1= [];
gdjs.SettingsCode.GDBtnResetTutConfirmObjects2= [];
gdjs.SettingsCode.GDBtnResetTutConfirmObjects3= [];
gdjs.SettingsCode.GDBtnResetTutConfirmObjects4= [];
gdjs.SettingsCode.GDBtnResetTutCancelObjects1= [];
gdjs.SettingsCode.GDBtnResetTutCancelObjects2= [];
gdjs.SettingsCode.GDBtnResetTutCancelObjects3= [];
gdjs.SettingsCode.GDBtnResetTutCancelObjects4= [];
gdjs.SettingsCode.GDResetTutFeedbackTextObjects1= [];
gdjs.SettingsCode.GDResetTutFeedbackTextObjects2= [];
gdjs.SettingsCode.GDResetTutFeedbackTextObjects3= [];
gdjs.SettingsCode.GDResetTutFeedbackTextObjects4= [];
gdjs.SettingsCode.GDMenuBgObjects1= [];
gdjs.SettingsCode.GDMenuBgObjects2= [];
gdjs.SettingsCode.GDMenuBgObjects3= [];
gdjs.SettingsCode.GDMenuBgObjects4= [];
gdjs.SettingsCode.GDMenuDimObjects1= [];
gdjs.SettingsCode.GDMenuDimObjects2= [];
gdjs.SettingsCode.GDMenuDimObjects3= [];
gdjs.SettingsCode.GDMenuDimObjects4= [];
gdjs.SettingsCode.GDlong_9595buttonObjects1= [];
gdjs.SettingsCode.GDlong_9595buttonObjects2= [];
gdjs.SettingsCode.GDlong_9595buttonObjects3= [];
gdjs.SettingsCode.GDlong_9595buttonObjects4= [];
gdjs.SettingsCode.GDshort_9595buttonObjects1= [];
gdjs.SettingsCode.GDshort_9595buttonObjects2= [];
gdjs.SettingsCode.GDshort_9595buttonObjects3= [];
gdjs.SettingsCode.GDshort_9595buttonObjects4= [];
gdjs.SettingsCode.GDBtnTabPanelObjects1= [];
gdjs.SettingsCode.GDBtnTabPanelObjects2= [];
gdjs.SettingsCode.GDBtnTabPanelObjects3= [];
gdjs.SettingsCode.GDBtnTabPanelObjects4= [];
gdjs.SettingsCode.GDPanelStandardObjects1= [];
gdjs.SettingsCode.GDPanelStandardObjects2= [];
gdjs.SettingsCode.GDPanelStandardObjects3= [];
gdjs.SettingsCode.GDPanelStandardObjects4= [];
gdjs.SettingsCode.GDPanelWideObjects1= [];
gdjs.SettingsCode.GDPanelWideObjects2= [];
gdjs.SettingsCode.GDPanelWideObjects3= [];
gdjs.SettingsCode.GDPanelWideObjects4= [];
gdjs.SettingsCode.GDPanelStripObjects1= [];
gdjs.SettingsCode.GDPanelStripObjects2= [];
gdjs.SettingsCode.GDPanelStripObjects3= [];
gdjs.SettingsCode.GDPanelStripObjects4= [];


gdjs.SettingsCode.userFunc0x30954d8 = function GDJSInlineCode(runtimeScene) {
"use strict";
  // PRE-8I FIX 2B CORRECTIVE — touch/mouse arbitration, first in the sheet: a touch-derived mouse press
  // is released every frame while any finger is down, so a pinch can never navigate out of Settings.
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
gdjs.SettingsCode.mapOfGDgdjs_9546SettingsCode_9546GDBtnBackObjects1Objects = Hashtable.newFrom({"BtnBack": gdjs.SettingsCode.GDBtnBackObjects1});
gdjs.SettingsCode.userFunc0x328e308 = function GDJSInlineCode(runtimeScene) {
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
gdjs.SettingsCode.userFunc0x3913b48 = function GDJSInlineCode(runtimeScene) {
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
gdjs.SettingsCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(gdjs.randomFloatInRange(0, 1));
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(gdjs.randomFloatInRange(0, 1));
}
}

}


{


gdjs.SettingsCode.userFunc0x3913b48(runtimeScene);

}


};gdjs.SettingsCode.mapOfGDgdjs_9546SettingsCode_9546GDBtnResetTutorialObjects2Objects = Hashtable.newFrom({"BtnResetTutorial": gdjs.SettingsCode.GDBtnResetTutorialObjects2});
gdjs.SettingsCode.mapOfGDgdjs_9546SettingsCode_9546GDBtnResetTutConfirmObjects2Objects = Hashtable.newFrom({"BtnResetTutConfirm": gdjs.SettingsCode.GDBtnResetTutConfirmObjects2});
gdjs.SettingsCode.userFunc0x3953010 = function GDJSInlineCode(runtimeScene) {
"use strict";
  const gv = runtimeScene.getGame().getVariables();
  gv.get('TutorialProgress').clearChildren();
  gv.get('TutorialProgress').getChild('placeholder').getChild('Done').setNumber(0);
  console.log('Tutorial reset: progress cleared, other saves preserved');
};
gdjs.SettingsCode.eventsList1 = function(runtimeScene) {

{


gdjs.SettingsCode.userFunc0x3953010(runtimeScene);

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("BtnResetTutCancel"), gdjs.SettingsCode.GDBtnResetTutCancelObjects2);
/* Reuse gdjs.SettingsCode.GDBtnResetTutConfirmObjects2 */
gdjs.copyArray(runtimeScene.getObjects("ResetTutFeedbackText"), gdjs.SettingsCode.GDResetTutFeedbackTextObjects2);
gdjs.copyArray(runtimeScene.getObjects("ResetTutPromptText"), gdjs.SettingsCode.GDResetTutPromptTextObjects2);
{for(var i = 0, len = gdjs.SettingsCode.GDResetTutPromptTextObjects2.length ;i < len;++i) {
    gdjs.SettingsCode.GDResetTutPromptTextObjects2[i].hide();
}
}
{for(var i = 0, len = gdjs.SettingsCode.GDBtnResetTutConfirmObjects2.length ;i < len;++i) {
    gdjs.SettingsCode.GDBtnResetTutConfirmObjects2[i].hide();
}
}
{for(var i = 0, len = gdjs.SettingsCode.GDBtnResetTutCancelObjects2.length ;i < len;++i) {
    gdjs.SettingsCode.GDBtnResetTutCancelObjects2[i].hide();
}
}
{for(var i = 0, len = gdjs.SettingsCode.GDResetTutFeedbackTextObjects2.length ;i < len;++i) {
    gdjs.SettingsCode.GDResetTutFeedbackTextObjects2[i].hide(false);
}
}
}

}


};gdjs.SettingsCode.mapOfGDgdjs_9546SettingsCode_9546GDBtnResetTutCancelObjects1Objects = Hashtable.newFrom({"BtnResetTutCancel": gdjs.SettingsCode.GDBtnResetTutCancelObjects1});
gdjs.SettingsCode.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BtnResetTutCancel"), gdjs.SettingsCode.GDBtnResetTutCancelObjects2);
gdjs.copyArray(runtimeScene.getObjects("BtnResetTutConfirm"), gdjs.SettingsCode.GDBtnResetTutConfirmObjects2);
gdjs.copyArray(runtimeScene.getObjects("ResetTutFeedbackText"), gdjs.SettingsCode.GDResetTutFeedbackTextObjects2);
gdjs.copyArray(runtimeScene.getObjects("ResetTutPromptText"), gdjs.SettingsCode.GDResetTutPromptTextObjects2);
{runtimeScene.getScene().getVariables().getFromIndex(0).setBoolean(false);
}
{for(var i = 0, len = gdjs.SettingsCode.GDResetTutPromptTextObjects2.length ;i < len;++i) {
    gdjs.SettingsCode.GDResetTutPromptTextObjects2[i].hide();
}
}
{for(var i = 0, len = gdjs.SettingsCode.GDBtnResetTutConfirmObjects2.length ;i < len;++i) {
    gdjs.SettingsCode.GDBtnResetTutConfirmObjects2[i].hide();
}
}
{for(var i = 0, len = gdjs.SettingsCode.GDBtnResetTutCancelObjects2.length ;i < len;++i) {
    gdjs.SettingsCode.GDBtnResetTutCancelObjects2[i].hide();
}
}
{for(var i = 0, len = gdjs.SettingsCode.GDResetTutFeedbackTextObjects2.length ;i < len;++i) {
    gdjs.SettingsCode.GDResetTutFeedbackTextObjects2[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BtnResetTutorial"), gdjs.SettingsCode.GDBtnResetTutorialObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.SettingsCode.mapOfGDgdjs_9546SettingsCode_9546GDBtnResetTutorialObjects2Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(3).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(0).getAsBoolean();
}
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BtnResetTutCancel"), gdjs.SettingsCode.GDBtnResetTutCancelObjects2);
gdjs.copyArray(runtimeScene.getObjects("BtnResetTutConfirm"), gdjs.SettingsCode.GDBtnResetTutConfirmObjects2);
gdjs.copyArray(runtimeScene.getObjects("ResetTutFeedbackText"), gdjs.SettingsCode.GDResetTutFeedbackTextObjects2);
gdjs.copyArray(runtimeScene.getObjects("ResetTutPromptText"), gdjs.SettingsCode.GDResetTutPromptTextObjects2);
{runtimeScene.getScene().getVariables().getFromIndex(0).setBoolean(true);
}
{runtimeScene.getScene().getVariables().getFromIndex(3).setBoolean(false);
}
{for(var i = 0, len = gdjs.SettingsCode.GDResetTutPromptTextObjects2.length ;i < len;++i) {
    gdjs.SettingsCode.GDResetTutPromptTextObjects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.SettingsCode.GDBtnResetTutConfirmObjects2.length ;i < len;++i) {
    gdjs.SettingsCode.GDBtnResetTutConfirmObjects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.SettingsCode.GDBtnResetTutCancelObjects2.length ;i < len;++i) {
    gdjs.SettingsCode.GDBtnResetTutCancelObjects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.SettingsCode.GDResetTutFeedbackTextObjects2.length ;i < len;++i) {
    gdjs.SettingsCode.GDResetTutFeedbackTextObjects2[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BtnResetTutConfirm"), gdjs.SettingsCode.GDBtnResetTutConfirmObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.SettingsCode.mapOfGDgdjs_9546SettingsCode_9546GDBtnResetTutConfirmObjects2Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(3).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(0).getAsBoolean();
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(0).setBoolean(false);
}
{runtimeScene.getScene().getVariables().getFromIndex(3).setBoolean(false);
}
{runtimeScene.getGame().getVariables().getFromIndex(35).setBoolean(true);
}
{runtimeScene.getGame().getVariables().getFromIndex(34).add(1);
}

{ //Subevents
gdjs.SettingsCode.eventsList1(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BtnResetTutCancel"), gdjs.SettingsCode.GDBtnResetTutCancelObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.SettingsCode.mapOfGDgdjs_9546SettingsCode_9546GDBtnResetTutCancelObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(3).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(0).getAsBoolean();
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.SettingsCode.GDBtnResetTutCancelObjects1 */
gdjs.copyArray(runtimeScene.getObjects("BtnResetTutConfirm"), gdjs.SettingsCode.GDBtnResetTutConfirmObjects1);
gdjs.copyArray(runtimeScene.getObjects("ResetTutPromptText"), gdjs.SettingsCode.GDResetTutPromptTextObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(0).setBoolean(false);
}
{runtimeScene.getScene().getVariables().getFromIndex(3).setBoolean(false);
}
{for(var i = 0, len = gdjs.SettingsCode.GDResetTutPromptTextObjects1.length ;i < len;++i) {
    gdjs.SettingsCode.GDResetTutPromptTextObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.SettingsCode.GDBtnResetTutConfirmObjects1.length ;i < len;++i) {
    gdjs.SettingsCode.GDBtnResetTutConfirmObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.SettingsCode.GDBtnResetTutCancelObjects1.length ;i < len;++i) {
    gdjs.SettingsCode.GDBtnResetTutCancelObjects1[i].hide();
}
}
}

}


};gdjs.SettingsCode.eventsList3 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.SettingsCode.GDlong_9595buttonObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.SettingsCode.GDlong_9595buttonObjects3.length;i<l;++i) {
    if ( gdjs.SettingsCode.GDlong_9595buttonObjects3[i].getVariableString(gdjs.SettingsCode.GDlong_9595buttonObjects3[i].getVariables().getFromIndex(0)) == "TutResetConfirm" ) {
        isConditionTrue_0 = true;
        gdjs.SettingsCode.GDlong_9595buttonObjects3[k] = gdjs.SettingsCode.GDlong_9595buttonObjects3[i];
        ++k;
    }
}
gdjs.SettingsCode.GDlong_9595buttonObjects3.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.SettingsCode.GDlong_9595buttonObjects3 */
{for(var i = 0, len = gdjs.SettingsCode.GDlong_9595buttonObjects3.length ;i < len;++i) {
    gdjs.SettingsCode.GDlong_9595buttonObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.SettingsCode.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.SettingsCode.GDlong_9595buttonObjects2.length;i<l;++i) {
    if ( gdjs.SettingsCode.GDlong_9595buttonObjects2[i].getVariableString(gdjs.SettingsCode.GDlong_9595buttonObjects2[i].getVariables().getFromIndex(0)) == "TutResetCancel" ) {
        isConditionTrue_0 = true;
        gdjs.SettingsCode.GDlong_9595buttonObjects2[k] = gdjs.SettingsCode.GDlong_9595buttonObjects2[i];
        ++k;
    }
}
gdjs.SettingsCode.GDlong_9595buttonObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.SettingsCode.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.SettingsCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.SettingsCode.GDlong_9595buttonObjects2[i].hide(false);
}
}
}

}


};gdjs.SettingsCode.mapOfGDgdjs_9546SettingsCode_9546GDlong_95959595buttonObjects2Objects = Hashtable.newFrom({"long_button": gdjs.SettingsCode.GDlong_9595buttonObjects2});
gdjs.SettingsCode.mapOfGDgdjs_9546SettingsCode_9546GDlong_95959595buttonObjects2Objects = Hashtable.newFrom({"long_button": gdjs.SettingsCode.GDlong_9595buttonObjects2});
gdjs.SettingsCode.userFunc0x3945bb8 = function GDJSInlineCode(runtimeScene) {
"use strict";
  const gv = runtimeScene.getGame().getVariables();
  gv.get('TutorialProgress').clearChildren();
  gv.get('TutorialProgress').getChild('placeholder').getChild('Done').setNumber(0);
  console.log('Tutorial reset: progress cleared, other saves preserved');
};
gdjs.SettingsCode.eventsList4 = function(runtimeScene) {

{


gdjs.SettingsCode.userFunc0x3945bb8(runtimeScene);

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("BtnResetTutCancel"), gdjs.SettingsCode.GDBtnResetTutCancelObjects3);
gdjs.copyArray(runtimeScene.getObjects("BtnResetTutConfirm"), gdjs.SettingsCode.GDBtnResetTutConfirmObjects3);
gdjs.copyArray(runtimeScene.getObjects("ResetTutFeedbackText"), gdjs.SettingsCode.GDResetTutFeedbackTextObjects3);
gdjs.copyArray(runtimeScene.getObjects("ResetTutPromptText"), gdjs.SettingsCode.GDResetTutPromptTextObjects3);
{for(var i = 0, len = gdjs.SettingsCode.GDResetTutPromptTextObjects3.length ;i < len;++i) {
    gdjs.SettingsCode.GDResetTutPromptTextObjects3[i].hide();
}
}
{for(var i = 0, len = gdjs.SettingsCode.GDBtnResetTutConfirmObjects3.length ;i < len;++i) {
    gdjs.SettingsCode.GDBtnResetTutConfirmObjects3[i].hide();
}
}
{for(var i = 0, len = gdjs.SettingsCode.GDBtnResetTutCancelObjects3.length ;i < len;++i) {
    gdjs.SettingsCode.GDBtnResetTutCancelObjects3[i].hide();
}
}
{for(var i = 0, len = gdjs.SettingsCode.GDResetTutFeedbackTextObjects3.length ;i < len;++i) {
    gdjs.SettingsCode.GDResetTutFeedbackTextObjects3[i].hide(false);
}
}
}

}


{

gdjs.copyArray(gdjs.SettingsCode.GDlong_9595buttonObjects2, gdjs.SettingsCode.GDlong_9595buttonObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.SettingsCode.GDlong_9595buttonObjects3.length;i<l;++i) {
    if ( gdjs.SettingsCode.GDlong_9595buttonObjects3[i].getVariableString(gdjs.SettingsCode.GDlong_9595buttonObjects3[i].getVariables().getFromIndex(0)) == "TutResetConfirm" ) {
        isConditionTrue_0 = true;
        gdjs.SettingsCode.GDlong_9595buttonObjects3[k] = gdjs.SettingsCode.GDlong_9595buttonObjects3[i];
        ++k;
    }
}
gdjs.SettingsCode.GDlong_9595buttonObjects3.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.SettingsCode.GDlong_9595buttonObjects3 */
{for(var i = 0, len = gdjs.SettingsCode.GDlong_9595buttonObjects3.length ;i < len;++i) {
    gdjs.SettingsCode.GDlong_9595buttonObjects3[i].hide();
}
}
}

}


{

/* Reuse gdjs.SettingsCode.GDlong_9595buttonObjects2 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.SettingsCode.GDlong_9595buttonObjects2.length;i<l;++i) {
    if ( gdjs.SettingsCode.GDlong_9595buttonObjects2[i].getVariableString(gdjs.SettingsCode.GDlong_9595buttonObjects2[i].getVariables().getFromIndex(0)) == "TutResetCancel" ) {
        isConditionTrue_0 = true;
        gdjs.SettingsCode.GDlong_9595buttonObjects2[k] = gdjs.SettingsCode.GDlong_9595buttonObjects2[i];
        ++k;
    }
}
gdjs.SettingsCode.GDlong_9595buttonObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.SettingsCode.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.SettingsCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.SettingsCode.GDlong_9595buttonObjects2[i].hide();
}
}
}

}


};gdjs.SettingsCode.mapOfGDgdjs_9546SettingsCode_9546GDlong_95959595buttonObjects1Objects = Hashtable.newFrom({"long_button": gdjs.SettingsCode.GDlong_9595buttonObjects1});
gdjs.SettingsCode.eventsList5 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.SettingsCode.GDlong_9595buttonObjects1, gdjs.SettingsCode.GDlong_9595buttonObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.SettingsCode.GDlong_9595buttonObjects2.length;i<l;++i) {
    if ( gdjs.SettingsCode.GDlong_9595buttonObjects2[i].getVariableString(gdjs.SettingsCode.GDlong_9595buttonObjects2[i].getVariables().getFromIndex(0)) == "TutResetConfirm" ) {
        isConditionTrue_0 = true;
        gdjs.SettingsCode.GDlong_9595buttonObjects2[k] = gdjs.SettingsCode.GDlong_9595buttonObjects2[i];
        ++k;
    }
}
gdjs.SettingsCode.GDlong_9595buttonObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.SettingsCode.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.SettingsCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.SettingsCode.GDlong_9595buttonObjects2[i].hide();
}
}
}

}


{

/* Reuse gdjs.SettingsCode.GDlong_9595buttonObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.SettingsCode.GDlong_9595buttonObjects1.length;i<l;++i) {
    if ( gdjs.SettingsCode.GDlong_9595buttonObjects1[i].getVariableString(gdjs.SettingsCode.GDlong_9595buttonObjects1[i].getVariables().getFromIndex(0)) == "TutResetCancel" ) {
        isConditionTrue_0 = true;
        gdjs.SettingsCode.GDlong_9595buttonObjects1[k] = gdjs.SettingsCode.GDlong_9595buttonObjects1[i];
        ++k;
    }
}
gdjs.SettingsCode.GDlong_9595buttonObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.SettingsCode.GDlong_9595buttonObjects1 */
{for(var i = 0, len = gdjs.SettingsCode.GDlong_9595buttonObjects1.length ;i < len;++i) {
    gdjs.SettingsCode.GDlong_9595buttonObjects1[i].hide();
}
}
}

}


};gdjs.SettingsCode.eventsList6 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.SettingsCode.eventsList3(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.SettingsCode.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.SettingsCode.mapOfGDgdjs_9546SettingsCode_9546GDlong_95959595buttonObjects2Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.SettingsCode.GDlong_9595buttonObjects2.length;i<l;++i) {
    if ( gdjs.SettingsCode.GDlong_9595buttonObjects2[i].getVariableString(gdjs.SettingsCode.GDlong_9595buttonObjects2[i].getVariables().getFromIndex(0)) == "BtnResetTutorial" ) {
        isConditionTrue_0 = true;
        gdjs.SettingsCode.GDlong_9595buttonObjects2[k] = gdjs.SettingsCode.GDlong_9595buttonObjects2[i];
        ++k;
    }
}
gdjs.SettingsCode.GDlong_9595buttonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(3).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(0).getAsBoolean();
}
}
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BtnResetTutCancel"), gdjs.SettingsCode.GDBtnResetTutCancelObjects2);
gdjs.copyArray(runtimeScene.getObjects("BtnResetTutConfirm"), gdjs.SettingsCode.GDBtnResetTutConfirmObjects2);
gdjs.copyArray(runtimeScene.getObjects("ResetTutFeedbackText"), gdjs.SettingsCode.GDResetTutFeedbackTextObjects2);
gdjs.copyArray(runtimeScene.getObjects("ResetTutPromptText"), gdjs.SettingsCode.GDResetTutPromptTextObjects2);
{runtimeScene.getScene().getVariables().getFromIndex(0).setBoolean(true);
}
{runtimeScene.getScene().getVariables().getFromIndex(3).setBoolean(false);
}
{for(var i = 0, len = gdjs.SettingsCode.GDResetTutPromptTextObjects2.length ;i < len;++i) {
    gdjs.SettingsCode.GDResetTutPromptTextObjects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.SettingsCode.GDBtnResetTutConfirmObjects2.length ;i < len;++i) {
    gdjs.SettingsCode.GDBtnResetTutConfirmObjects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.SettingsCode.GDBtnResetTutCancelObjects2.length ;i < len;++i) {
    gdjs.SettingsCode.GDBtnResetTutCancelObjects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.SettingsCode.GDResetTutFeedbackTextObjects2.length ;i < len;++i) {
    gdjs.SettingsCode.GDResetTutFeedbackTextObjects2[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.SettingsCode.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.SettingsCode.mapOfGDgdjs_9546SettingsCode_9546GDlong_95959595buttonObjects2Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.SettingsCode.GDlong_9595buttonObjects2.length;i<l;++i) {
    if ( gdjs.SettingsCode.GDlong_9595buttonObjects2[i].getVariableString(gdjs.SettingsCode.GDlong_9595buttonObjects2[i].getVariables().getFromIndex(0)) == "TutResetConfirm" ) {
        isConditionTrue_0 = true;
        gdjs.SettingsCode.GDlong_9595buttonObjects2[k] = gdjs.SettingsCode.GDlong_9595buttonObjects2[i];
        ++k;
    }
}
gdjs.SettingsCode.GDlong_9595buttonObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(3).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(0).getAsBoolean();
}
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(0).setBoolean(false);
}
{runtimeScene.getScene().getVariables().getFromIndex(3).setBoolean(false);
}
{runtimeScene.getGame().getVariables().getFromIndex(35).setBoolean(true);
}
{runtimeScene.getGame().getVariables().getFromIndex(34).add(1);
}

{ //Subevents
gdjs.SettingsCode.eventsList4(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.SettingsCode.GDlong_9595buttonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.SettingsCode.mapOfGDgdjs_9546SettingsCode_9546GDlong_95959595buttonObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.SettingsCode.GDlong_9595buttonObjects1.length;i<l;++i) {
    if ( gdjs.SettingsCode.GDlong_9595buttonObjects1[i].getVariableString(gdjs.SettingsCode.GDlong_9595buttonObjects1[i].getVariables().getFromIndex(0)) == "TutResetCancel" ) {
        isConditionTrue_0 = true;
        gdjs.SettingsCode.GDlong_9595buttonObjects1[k] = gdjs.SettingsCode.GDlong_9595buttonObjects1[i];
        ++k;
    }
}
gdjs.SettingsCode.GDlong_9595buttonObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(3).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(0).getAsBoolean();
}
}
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BtnResetTutCancel"), gdjs.SettingsCode.GDBtnResetTutCancelObjects1);
gdjs.copyArray(runtimeScene.getObjects("BtnResetTutConfirm"), gdjs.SettingsCode.GDBtnResetTutConfirmObjects1);
gdjs.copyArray(runtimeScene.getObjects("ResetTutPromptText"), gdjs.SettingsCode.GDResetTutPromptTextObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(0).setBoolean(false);
}
{runtimeScene.getScene().getVariables().getFromIndex(3).setBoolean(false);
}
{for(var i = 0, len = gdjs.SettingsCode.GDResetTutPromptTextObjects1.length ;i < len;++i) {
    gdjs.SettingsCode.GDResetTutPromptTextObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.SettingsCode.GDBtnResetTutConfirmObjects1.length ;i < len;++i) {
    gdjs.SettingsCode.GDBtnResetTutConfirmObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.SettingsCode.GDBtnResetTutCancelObjects1.length ;i < len;++i) {
    gdjs.SettingsCode.GDBtnResetTutCancelObjects1[i].hide();
}
}

{ //Subevents
gdjs.SettingsCode.eventsList5(runtimeScene);} //End of subevents
}

}


};gdjs.SettingsCode.userFunc0x5d21fa0 = function GDJSInlineCode(runtimeScene) {
"use strict";
  const gv = runtimeScene.getGame().getVariables();
  let snap = '';
  try { snap = JSON.stringify(gv.get('TutorialProgress').toJSObject()) + '|' + gv.get('TutorialEnabled').getAsBoolean() + '|' + (Math.round(gv.get('TutorialResetCount').getAsNumber()) || 0); } catch (eS) { snap = ''; }
  if (!snap || snap === runtimeScene.__tutSnap) return;
  runtimeScene.__tutSnap = snap;
  try {
    gdjs.evtTools.storage.loadJSONFileFromStorage('DarkTacticalSave');
    let rawT = '';
    if (gdjs.evtTools.storage.elementExistsInJSONFile('DarkTacticalSave', 'dark_tactical_save_1')) {
      const holderT = new gdjs.Variable();
      gdjs.evtTools.storage.readStringFromJSONFile('DarkTacticalSave', 'dark_tactical_save_1', runtimeScene, holderT);
      rawT = holderT.getAsString();
    }
    gdjs.evtTools.storage.unloadJSONFile('DarkTacticalSave');
    const dataT = rawT ? JSON.parse(rawT) : null;
    if (dataT && dataT.Version === 1) {
      dataT.TutorialProgress = gv.get('TutorialProgress').toJSObject();
      dataT.TutorialEnabled = gv.get('TutorialEnabled').getAsBoolean();
      dataT.TutorialResetCount = Math.round(gv.get('TutorialResetCount').getAsNumber()) || 0;
      gdjs.evtTools.storage.loadJSONFileFromStorage('DarkTacticalSave');
      gdjs.evtTools.storage.writeStringInJSONFile('DarkTacticalSave', 'dark_tactical_save_1', JSON.stringify(dataT));
      gdjs.evtTools.storage.unloadJSONFile('DarkTacticalSave');
      gv.get('SaveAvailable').setBoolean(true);
    }
  } catch (eTP) {}
};
gdjs.SettingsCode.eventsList7 = function(runtimeScene) {

{


gdjs.SettingsCode.userFunc0x30954d8(runtimeScene);

}


{

gdjs.copyArray(runtimeScene.getObjects("BtnBack"), gdjs.SettingsCode.GDBtnBackObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.SettingsCode.mapOfGDgdjs_9546SettingsCode_9546GDBtnBackObjects1Objects, runtimeScene, true, false, true);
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
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "MainMenu", false);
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


gdjs.SettingsCode.userFunc0x328e308(runtimeScene);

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


gdjs.SettingsCode.eventsList0(runtimeScene);
}


{


let isConditionTrue_0 = false;
{
}

}


{


gdjs.SettingsCode.eventsList2(runtimeScene);
}


{


gdjs.SettingsCode.eventsList6(runtimeScene);
}


{


gdjs.SettingsCode.userFunc0x5d21fa0(runtimeScene);

}


};

gdjs.SettingsCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.SettingsCode.GDTitleTextObjects1.length = 0;
gdjs.SettingsCode.GDTitleTextObjects2.length = 0;
gdjs.SettingsCode.GDTitleTextObjects3.length = 0;
gdjs.SettingsCode.GDTitleTextObjects4.length = 0;
gdjs.SettingsCode.GDBtnBackObjects1.length = 0;
gdjs.SettingsCode.GDBtnBackObjects2.length = 0;
gdjs.SettingsCode.GDBtnBackObjects3.length = 0;
gdjs.SettingsCode.GDBtnBackObjects4.length = 0;
gdjs.SettingsCode.GDBtnResetTutorialObjects1.length = 0;
gdjs.SettingsCode.GDBtnResetTutorialObjects2.length = 0;
gdjs.SettingsCode.GDBtnResetTutorialObjects3.length = 0;
gdjs.SettingsCode.GDBtnResetTutorialObjects4.length = 0;
gdjs.SettingsCode.GDResetTutPromptTextObjects1.length = 0;
gdjs.SettingsCode.GDResetTutPromptTextObjects2.length = 0;
gdjs.SettingsCode.GDResetTutPromptTextObjects3.length = 0;
gdjs.SettingsCode.GDResetTutPromptTextObjects4.length = 0;
gdjs.SettingsCode.GDBtnResetTutConfirmObjects1.length = 0;
gdjs.SettingsCode.GDBtnResetTutConfirmObjects2.length = 0;
gdjs.SettingsCode.GDBtnResetTutConfirmObjects3.length = 0;
gdjs.SettingsCode.GDBtnResetTutConfirmObjects4.length = 0;
gdjs.SettingsCode.GDBtnResetTutCancelObjects1.length = 0;
gdjs.SettingsCode.GDBtnResetTutCancelObjects2.length = 0;
gdjs.SettingsCode.GDBtnResetTutCancelObjects3.length = 0;
gdjs.SettingsCode.GDBtnResetTutCancelObjects4.length = 0;
gdjs.SettingsCode.GDResetTutFeedbackTextObjects1.length = 0;
gdjs.SettingsCode.GDResetTutFeedbackTextObjects2.length = 0;
gdjs.SettingsCode.GDResetTutFeedbackTextObjects3.length = 0;
gdjs.SettingsCode.GDResetTutFeedbackTextObjects4.length = 0;
gdjs.SettingsCode.GDMenuBgObjects1.length = 0;
gdjs.SettingsCode.GDMenuBgObjects2.length = 0;
gdjs.SettingsCode.GDMenuBgObjects3.length = 0;
gdjs.SettingsCode.GDMenuBgObjects4.length = 0;
gdjs.SettingsCode.GDMenuDimObjects1.length = 0;
gdjs.SettingsCode.GDMenuDimObjects2.length = 0;
gdjs.SettingsCode.GDMenuDimObjects3.length = 0;
gdjs.SettingsCode.GDMenuDimObjects4.length = 0;
gdjs.SettingsCode.GDlong_9595buttonObjects1.length = 0;
gdjs.SettingsCode.GDlong_9595buttonObjects2.length = 0;
gdjs.SettingsCode.GDlong_9595buttonObjects3.length = 0;
gdjs.SettingsCode.GDlong_9595buttonObjects4.length = 0;
gdjs.SettingsCode.GDshort_9595buttonObjects1.length = 0;
gdjs.SettingsCode.GDshort_9595buttonObjects2.length = 0;
gdjs.SettingsCode.GDshort_9595buttonObjects3.length = 0;
gdjs.SettingsCode.GDshort_9595buttonObjects4.length = 0;
gdjs.SettingsCode.GDBtnTabPanelObjects1.length = 0;
gdjs.SettingsCode.GDBtnTabPanelObjects2.length = 0;
gdjs.SettingsCode.GDBtnTabPanelObjects3.length = 0;
gdjs.SettingsCode.GDBtnTabPanelObjects4.length = 0;
gdjs.SettingsCode.GDPanelStandardObjects1.length = 0;
gdjs.SettingsCode.GDPanelStandardObjects2.length = 0;
gdjs.SettingsCode.GDPanelStandardObjects3.length = 0;
gdjs.SettingsCode.GDPanelStandardObjects4.length = 0;
gdjs.SettingsCode.GDPanelWideObjects1.length = 0;
gdjs.SettingsCode.GDPanelWideObjects2.length = 0;
gdjs.SettingsCode.GDPanelWideObjects3.length = 0;
gdjs.SettingsCode.GDPanelWideObjects4.length = 0;
gdjs.SettingsCode.GDPanelStripObjects1.length = 0;
gdjs.SettingsCode.GDPanelStripObjects2.length = 0;
gdjs.SettingsCode.GDPanelStripObjects3.length = 0;
gdjs.SettingsCode.GDPanelStripObjects4.length = 0;

gdjs.SettingsCode.eventsList7(runtimeScene);
globalThis.VaultarisSettings.update(runtimeScene);
gdjs.SettingsCode.GDTitleTextObjects1.length = 0;
gdjs.SettingsCode.GDTitleTextObjects2.length = 0;
gdjs.SettingsCode.GDTitleTextObjects3.length = 0;
gdjs.SettingsCode.GDTitleTextObjects4.length = 0;
gdjs.SettingsCode.GDBtnBackObjects1.length = 0;
gdjs.SettingsCode.GDBtnBackObjects2.length = 0;
gdjs.SettingsCode.GDBtnBackObjects3.length = 0;
gdjs.SettingsCode.GDBtnBackObjects4.length = 0;
gdjs.SettingsCode.GDBtnResetTutorialObjects1.length = 0;
gdjs.SettingsCode.GDBtnResetTutorialObjects2.length = 0;
gdjs.SettingsCode.GDBtnResetTutorialObjects3.length = 0;
gdjs.SettingsCode.GDBtnResetTutorialObjects4.length = 0;
gdjs.SettingsCode.GDResetTutPromptTextObjects1.length = 0;
gdjs.SettingsCode.GDResetTutPromptTextObjects2.length = 0;
gdjs.SettingsCode.GDResetTutPromptTextObjects3.length = 0;
gdjs.SettingsCode.GDResetTutPromptTextObjects4.length = 0;
gdjs.SettingsCode.GDBtnResetTutConfirmObjects1.length = 0;
gdjs.SettingsCode.GDBtnResetTutConfirmObjects2.length = 0;
gdjs.SettingsCode.GDBtnResetTutConfirmObjects3.length = 0;
gdjs.SettingsCode.GDBtnResetTutConfirmObjects4.length = 0;
gdjs.SettingsCode.GDBtnResetTutCancelObjects1.length = 0;
gdjs.SettingsCode.GDBtnResetTutCancelObjects2.length = 0;
gdjs.SettingsCode.GDBtnResetTutCancelObjects3.length = 0;
gdjs.SettingsCode.GDBtnResetTutCancelObjects4.length = 0;
gdjs.SettingsCode.GDResetTutFeedbackTextObjects1.length = 0;
gdjs.SettingsCode.GDResetTutFeedbackTextObjects2.length = 0;
gdjs.SettingsCode.GDResetTutFeedbackTextObjects3.length = 0;
gdjs.SettingsCode.GDResetTutFeedbackTextObjects4.length = 0;
gdjs.SettingsCode.GDMenuBgObjects1.length = 0;
gdjs.SettingsCode.GDMenuBgObjects2.length = 0;
gdjs.SettingsCode.GDMenuBgObjects3.length = 0;
gdjs.SettingsCode.GDMenuBgObjects4.length = 0;
gdjs.SettingsCode.GDMenuDimObjects1.length = 0;
gdjs.SettingsCode.GDMenuDimObjects2.length = 0;
gdjs.SettingsCode.GDMenuDimObjects3.length = 0;
gdjs.SettingsCode.GDMenuDimObjects4.length = 0;
gdjs.SettingsCode.GDlong_9595buttonObjects1.length = 0;
gdjs.SettingsCode.GDlong_9595buttonObjects2.length = 0;
gdjs.SettingsCode.GDlong_9595buttonObjects3.length = 0;
gdjs.SettingsCode.GDlong_9595buttonObjects4.length = 0;
gdjs.SettingsCode.GDshort_9595buttonObjects1.length = 0;
gdjs.SettingsCode.GDshort_9595buttonObjects2.length = 0;
gdjs.SettingsCode.GDshort_9595buttonObjects3.length = 0;
gdjs.SettingsCode.GDshort_9595buttonObjects4.length = 0;
gdjs.SettingsCode.GDBtnTabPanelObjects1.length = 0;
gdjs.SettingsCode.GDBtnTabPanelObjects2.length = 0;
gdjs.SettingsCode.GDBtnTabPanelObjects3.length = 0;
gdjs.SettingsCode.GDBtnTabPanelObjects4.length = 0;
gdjs.SettingsCode.GDPanelStandardObjects1.length = 0;
gdjs.SettingsCode.GDPanelStandardObjects2.length = 0;
gdjs.SettingsCode.GDPanelStandardObjects3.length = 0;
gdjs.SettingsCode.GDPanelStandardObjects4.length = 0;
gdjs.SettingsCode.GDPanelWideObjects1.length = 0;
gdjs.SettingsCode.GDPanelWideObjects2.length = 0;
gdjs.SettingsCode.GDPanelWideObjects3.length = 0;
gdjs.SettingsCode.GDPanelWideObjects4.length = 0;
gdjs.SettingsCode.GDPanelStripObjects1.length = 0;
gdjs.SettingsCode.GDPanelStripObjects2.length = 0;
gdjs.SettingsCode.GDPanelStripObjects3.length = 0;
gdjs.SettingsCode.GDPanelStripObjects4.length = 0;


return;

}

gdjs['SettingsCode'] = gdjs.SettingsCode;
