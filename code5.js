gdjs.IdleResultsCode = {};
gdjs.IdleResultsCode.localVariables = [];
gdjs.IdleResultsCode.idToCallbackMap = new Map();
gdjs.IdleResultsCode.GDTitleTextObjects1= [];
gdjs.IdleResultsCode.GDTitleTextObjects2= [];
gdjs.IdleResultsCode.GDTitleTextObjects3= [];
gdjs.IdleResultsCode.GDBtnBackObjects1= [];
gdjs.IdleResultsCode.GDBtnBackObjects2= [];
gdjs.IdleResultsCode.GDBtnBackObjects3= [];
gdjs.IdleResultsCode.GDMenuBgObjects1= [];
gdjs.IdleResultsCode.GDMenuBgObjects2= [];
gdjs.IdleResultsCode.GDMenuBgObjects3= [];
gdjs.IdleResultsCode.GDMenuDimObjects1= [];
gdjs.IdleResultsCode.GDMenuDimObjects2= [];
gdjs.IdleResultsCode.GDMenuDimObjects3= [];
gdjs.IdleResultsCode.GDlong_9595buttonObjects1= [];
gdjs.IdleResultsCode.GDlong_9595buttonObjects2= [];
gdjs.IdleResultsCode.GDlong_9595buttonObjects3= [];
gdjs.IdleResultsCode.GDshort_9595buttonObjects1= [];
gdjs.IdleResultsCode.GDshort_9595buttonObjects2= [];
gdjs.IdleResultsCode.GDshort_9595buttonObjects3= [];
gdjs.IdleResultsCode.GDBtnTabPanelObjects1= [];
gdjs.IdleResultsCode.GDBtnTabPanelObjects2= [];
gdjs.IdleResultsCode.GDBtnTabPanelObjects3= [];
gdjs.IdleResultsCode.GDPanelStandardObjects1= [];
gdjs.IdleResultsCode.GDPanelStandardObjects2= [];
gdjs.IdleResultsCode.GDPanelStandardObjects3= [];
gdjs.IdleResultsCode.GDPanelWideObjects1= [];
gdjs.IdleResultsCode.GDPanelWideObjects2= [];
gdjs.IdleResultsCode.GDPanelWideObjects3= [];
gdjs.IdleResultsCode.GDPanelStripObjects1= [];
gdjs.IdleResultsCode.GDPanelStripObjects2= [];
gdjs.IdleResultsCode.GDPanelStripObjects3= [];


gdjs.IdleResultsCode.userFunc0x30954d8 = function GDJSInlineCode(runtimeScene) {
"use strict";
  // PRE-8I FIX 2B CORRECTIVE — touch/mouse arbitration, first in the sheet: a touch-derived mouse press
  // is released every frame while any finger is down, so a pinch can never navigate.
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
gdjs.IdleResultsCode.mapOfGDgdjs_9546IdleResultsCode_9546GDBtnBackObjects1Objects = Hashtable.newFrom({"BtnBack": gdjs.IdleResultsCode.GDBtnBackObjects1});
gdjs.IdleResultsCode.userFunc0x328e308 = function GDJSInlineCode(runtimeScene) {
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
gdjs.IdleResultsCode.userFunc0x3913b48 = function GDJSInlineCode(runtimeScene) {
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
gdjs.IdleResultsCode.eventsList0 = function(runtimeScene) {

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


gdjs.IdleResultsCode.userFunc0x3913b48(runtimeScene);

}


};gdjs.IdleResultsCode.eventsList1 = function(runtimeScene) {

{


gdjs.IdleResultsCode.userFunc0x30954d8(runtimeScene);

}


{

gdjs.copyArray(runtimeScene.getObjects("BtnBack"), gdjs.IdleResultsCode.GDBtnBackObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.IdleResultsCode.mapOfGDgdjs_9546IdleResultsCode_9546GDBtnBackObjects1Objects, runtimeScene, true, false, true);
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
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "MainMenu", false);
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


gdjs.IdleResultsCode.userFunc0x328e308(runtimeScene);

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


gdjs.IdleResultsCode.eventsList0(runtimeScene);
}


};

gdjs.IdleResultsCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.IdleResultsCode.GDTitleTextObjects1.length = 0;
gdjs.IdleResultsCode.GDTitleTextObjects2.length = 0;
gdjs.IdleResultsCode.GDTitleTextObjects3.length = 0;
gdjs.IdleResultsCode.GDBtnBackObjects1.length = 0;
gdjs.IdleResultsCode.GDBtnBackObjects2.length = 0;
gdjs.IdleResultsCode.GDBtnBackObjects3.length = 0;
gdjs.IdleResultsCode.GDMenuBgObjects1.length = 0;
gdjs.IdleResultsCode.GDMenuBgObjects2.length = 0;
gdjs.IdleResultsCode.GDMenuBgObjects3.length = 0;
gdjs.IdleResultsCode.GDMenuDimObjects1.length = 0;
gdjs.IdleResultsCode.GDMenuDimObjects2.length = 0;
gdjs.IdleResultsCode.GDMenuDimObjects3.length = 0;
gdjs.IdleResultsCode.GDlong_9595buttonObjects1.length = 0;
gdjs.IdleResultsCode.GDlong_9595buttonObjects2.length = 0;
gdjs.IdleResultsCode.GDlong_9595buttonObjects3.length = 0;
gdjs.IdleResultsCode.GDshort_9595buttonObjects1.length = 0;
gdjs.IdleResultsCode.GDshort_9595buttonObjects2.length = 0;
gdjs.IdleResultsCode.GDshort_9595buttonObjects3.length = 0;
gdjs.IdleResultsCode.GDBtnTabPanelObjects1.length = 0;
gdjs.IdleResultsCode.GDBtnTabPanelObjects2.length = 0;
gdjs.IdleResultsCode.GDBtnTabPanelObjects3.length = 0;
gdjs.IdleResultsCode.GDPanelStandardObjects1.length = 0;
gdjs.IdleResultsCode.GDPanelStandardObjects2.length = 0;
gdjs.IdleResultsCode.GDPanelStandardObjects3.length = 0;
gdjs.IdleResultsCode.GDPanelWideObjects1.length = 0;
gdjs.IdleResultsCode.GDPanelWideObjects2.length = 0;
gdjs.IdleResultsCode.GDPanelWideObjects3.length = 0;
gdjs.IdleResultsCode.GDPanelStripObjects1.length = 0;
gdjs.IdleResultsCode.GDPanelStripObjects2.length = 0;
gdjs.IdleResultsCode.GDPanelStripObjects3.length = 0;

gdjs.IdleResultsCode.eventsList1(runtimeScene);
gdjs.IdleResultsCode.GDTitleTextObjects1.length = 0;
gdjs.IdleResultsCode.GDTitleTextObjects2.length = 0;
gdjs.IdleResultsCode.GDTitleTextObjects3.length = 0;
gdjs.IdleResultsCode.GDBtnBackObjects1.length = 0;
gdjs.IdleResultsCode.GDBtnBackObjects2.length = 0;
gdjs.IdleResultsCode.GDBtnBackObjects3.length = 0;
gdjs.IdleResultsCode.GDMenuBgObjects1.length = 0;
gdjs.IdleResultsCode.GDMenuBgObjects2.length = 0;
gdjs.IdleResultsCode.GDMenuBgObjects3.length = 0;
gdjs.IdleResultsCode.GDMenuDimObjects1.length = 0;
gdjs.IdleResultsCode.GDMenuDimObjects2.length = 0;
gdjs.IdleResultsCode.GDMenuDimObjects3.length = 0;
gdjs.IdleResultsCode.GDlong_9595buttonObjects1.length = 0;
gdjs.IdleResultsCode.GDlong_9595buttonObjects2.length = 0;
gdjs.IdleResultsCode.GDlong_9595buttonObjects3.length = 0;
gdjs.IdleResultsCode.GDshort_9595buttonObjects1.length = 0;
gdjs.IdleResultsCode.GDshort_9595buttonObjects2.length = 0;
gdjs.IdleResultsCode.GDshort_9595buttonObjects3.length = 0;
gdjs.IdleResultsCode.GDBtnTabPanelObjects1.length = 0;
gdjs.IdleResultsCode.GDBtnTabPanelObjects2.length = 0;
gdjs.IdleResultsCode.GDBtnTabPanelObjects3.length = 0;
gdjs.IdleResultsCode.GDPanelStandardObjects1.length = 0;
gdjs.IdleResultsCode.GDPanelStandardObjects2.length = 0;
gdjs.IdleResultsCode.GDPanelStandardObjects3.length = 0;
gdjs.IdleResultsCode.GDPanelWideObjects1.length = 0;
gdjs.IdleResultsCode.GDPanelWideObjects2.length = 0;
gdjs.IdleResultsCode.GDPanelWideObjects3.length = 0;
gdjs.IdleResultsCode.GDPanelStripObjects1.length = 0;
gdjs.IdleResultsCode.GDPanelStripObjects2.length = 0;
gdjs.IdleResultsCode.GDPanelStripObjects3.length = 0;


return;

}

gdjs['IdleResultsCode'] = gdjs.IdleResultsCode;
