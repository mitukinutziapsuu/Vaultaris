gdjs.CharacterSelectCode = {};
gdjs.CharacterSelectCode.localVariables = [];
gdjs.CharacterSelectCode.idToCallbackMap = new Map();
gdjs.CharacterSelectCode.GDTitleTextObjects1= [];
gdjs.CharacterSelectCode.GDTitleTextObjects2= [];
gdjs.CharacterSelectCode.GDTitleTextObjects3= [];
gdjs.CharacterSelectCode.GDBtnBackObjects1= [];
gdjs.CharacterSelectCode.GDBtnBackObjects2= [];
gdjs.CharacterSelectCode.GDBtnBackObjects3= [];
gdjs.CharacterSelectCode.GDBoxChar1Objects1= [];
gdjs.CharacterSelectCode.GDBoxChar1Objects2= [];
gdjs.CharacterSelectCode.GDBoxChar1Objects3= [];
gdjs.CharacterSelectCode.GDBoxChar2Objects1= [];
gdjs.CharacterSelectCode.GDBoxChar2Objects2= [];
gdjs.CharacterSelectCode.GDBoxChar2Objects3= [];
gdjs.CharacterSelectCode.GDBoxChar3Objects1= [];
gdjs.CharacterSelectCode.GDBoxChar3Objects2= [];
gdjs.CharacterSelectCode.GDBoxChar3Objects3= [];
gdjs.CharacterSelectCode.GDMenuBgObjects1= [];
gdjs.CharacterSelectCode.GDMenuBgObjects2= [];
gdjs.CharacterSelectCode.GDMenuBgObjects3= [];
gdjs.CharacterSelectCode.GDMenuDimObjects1= [];
gdjs.CharacterSelectCode.GDMenuDimObjects2= [];
gdjs.CharacterSelectCode.GDMenuDimObjects3= [];
gdjs.CharacterSelectCode.GDlong_9595buttonObjects1= [];
gdjs.CharacterSelectCode.GDlong_9595buttonObjects2= [];
gdjs.CharacterSelectCode.GDlong_9595buttonObjects3= [];
gdjs.CharacterSelectCode.GDshort_9595buttonObjects1= [];
gdjs.CharacterSelectCode.GDshort_9595buttonObjects2= [];
gdjs.CharacterSelectCode.GDshort_9595buttonObjects3= [];
gdjs.CharacterSelectCode.GDBtnTabPanelObjects1= [];
gdjs.CharacterSelectCode.GDBtnTabPanelObjects2= [];
gdjs.CharacterSelectCode.GDBtnTabPanelObjects3= [];
gdjs.CharacterSelectCode.GDPanelStandardObjects1= [];
gdjs.CharacterSelectCode.GDPanelStandardObjects2= [];
gdjs.CharacterSelectCode.GDPanelStandardObjects3= [];
gdjs.CharacterSelectCode.GDPanelWideObjects1= [];
gdjs.CharacterSelectCode.GDPanelWideObjects2= [];
gdjs.CharacterSelectCode.GDPanelWideObjects3= [];
gdjs.CharacterSelectCode.GDPanelStripObjects1= [];
gdjs.CharacterSelectCode.GDPanelStripObjects2= [];
gdjs.CharacterSelectCode.GDPanelStripObjects3= [];


gdjs.CharacterSelectCode.userFunc0x30954d8 = function GDJSInlineCode(runtimeScene) {
"use strict";
  const gv = runtimeScene.getGame().getVariables();
  let label = 'Box 1: New Hero';
  try {
    if (gv.get('SaveAvailable').getAsBoolean()) {
      const hid = gv.get('SelectedHeroId').getAsString();
      const defs = gv.get('HeroDefinitions');
      let name = hid;
      for (let i = 0; i < defs.getChildrenCount(); i++) {
        const d = defs.getChildAt(i);
        if (d.hasChild('HeroId') && d.getChild('HeroId').getAsString() === hid) {
          name = d.hasChild('Name') ? d.getChild('Name').getAsString() : hid;
          break;
        }
      }
      label = 'Box 1: ' + name + ' (Lv ' + Math.round(gv.get('HeroLevel').getAsNumber()) + ')';
    }
  } catch (e) {}
  try { runtimeScene.getObjects('BoxChar1')[0].getBehavior('Text').setText(label); } catch (e2) {}
};
gdjs.CharacterSelectCode.eventsList0 = function(runtimeScene) {

{


gdjs.CharacterSelectCode.userFunc0x30954d8(runtimeScene);

}


};gdjs.CharacterSelectCode.mapOfGDgdjs_9546CharacterSelectCode_9546GDBtnBackObjects1Objects = Hashtable.newFrom({"BtnBack": gdjs.CharacterSelectCode.GDBtnBackObjects1});
gdjs.CharacterSelectCode.mapOfGDgdjs_9546CharacterSelectCode_9546GDBoxChar1Objects1Objects = Hashtable.newFrom({"BoxChar1": gdjs.CharacterSelectCode.GDBoxChar1Objects1});
gdjs.CharacterSelectCode.eventsList1 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(113).getAsBoolean();
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "CharacterMenu", false);
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "HeroSelect", false);
}
elseEventsChainSatisfied = true;
}
}

}

}

};gdjs.CharacterSelectCode.userFunc0x5af7780 = function GDJSInlineCode(runtimeScene) {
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
gdjs.CharacterSelectCode.eventsList2 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.CharacterSelectCode.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.CharacterSelectCode.GDlong_9595buttonObjects2.length;i<l;++i) {
    if ( gdjs.CharacterSelectCode.GDlong_9595buttonObjects2[i].getVariableString(gdjs.CharacterSelectCode.GDlong_9595buttonObjects2[i].getVariables().getFromIndex(0)) == "BoxChar1" ) {
        isConditionTrue_0 = true;
        gdjs.CharacterSelectCode.GDlong_9595buttonObjects2[k] = gdjs.CharacterSelectCode.GDlong_9595buttonObjects2[i];
        ++k;
    }
}
gdjs.CharacterSelectCode.GDlong_9595buttonObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BoxChar1"), gdjs.CharacterSelectCode.GDBoxChar1Objects2);
/* Reuse gdjs.CharacterSelectCode.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.CharacterSelectCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.CharacterSelectCode.GDlong_9595buttonObjects2[i].setX((( gdjs.CharacterSelectCode.GDBoxChar1Objects2.length === 0 ) ? 0 :gdjs.CharacterSelectCode.GDBoxChar1Objects2[0].getX()) + (( gdjs.CharacterSelectCode.GDBoxChar1Objects2.length === 0 ) ? 0 :gdjs.CharacterSelectCode.GDBoxChar1Objects2[0].getWidth()) / 2 - (gdjs.CharacterSelectCode.GDlong_9595buttonObjects2[i].getWidth()) / 2);
}
}
{for(var i = 0, len = gdjs.CharacterSelectCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.CharacterSelectCode.GDlong_9595buttonObjects2[i].setY((( gdjs.CharacterSelectCode.GDBoxChar1Objects2.length === 0 ) ? 0 :gdjs.CharacterSelectCode.GDBoxChar1Objects2[0].getY()) - (gdjs.CharacterSelectCode.GDlong_9595buttonObjects2[i].getHeight()) / 2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.CharacterSelectCode.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.CharacterSelectCode.GDlong_9595buttonObjects2.length;i<l;++i) {
    if ( gdjs.CharacterSelectCode.GDlong_9595buttonObjects2[i].getVariableString(gdjs.CharacterSelectCode.GDlong_9595buttonObjects2[i].getVariables().getFromIndex(0)) == "BoxChar2" ) {
        isConditionTrue_0 = true;
        gdjs.CharacterSelectCode.GDlong_9595buttonObjects2[k] = gdjs.CharacterSelectCode.GDlong_9595buttonObjects2[i];
        ++k;
    }
}
gdjs.CharacterSelectCode.GDlong_9595buttonObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BoxChar2"), gdjs.CharacterSelectCode.GDBoxChar2Objects2);
/* Reuse gdjs.CharacterSelectCode.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.CharacterSelectCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.CharacterSelectCode.GDlong_9595buttonObjects2[i].setX((( gdjs.CharacterSelectCode.GDBoxChar2Objects2.length === 0 ) ? 0 :gdjs.CharacterSelectCode.GDBoxChar2Objects2[0].getX()) + (( gdjs.CharacterSelectCode.GDBoxChar2Objects2.length === 0 ) ? 0 :gdjs.CharacterSelectCode.GDBoxChar2Objects2[0].getWidth()) / 2 - (gdjs.CharacterSelectCode.GDlong_9595buttonObjects2[i].getWidth()) / 2);
}
}
{for(var i = 0, len = gdjs.CharacterSelectCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.CharacterSelectCode.GDlong_9595buttonObjects2[i].setY((( gdjs.CharacterSelectCode.GDBoxChar2Objects2.length === 0 ) ? 0 :gdjs.CharacterSelectCode.GDBoxChar2Objects2[0].getY()) - (gdjs.CharacterSelectCode.GDlong_9595buttonObjects2[i].getHeight()) / 2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.CharacterSelectCode.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.CharacterSelectCode.GDlong_9595buttonObjects2.length;i<l;++i) {
    if ( gdjs.CharacterSelectCode.GDlong_9595buttonObjects2[i].getVariableString(gdjs.CharacterSelectCode.GDlong_9595buttonObjects2[i].getVariables().getFromIndex(0)) == "BoxChar3" ) {
        isConditionTrue_0 = true;
        gdjs.CharacterSelectCode.GDlong_9595buttonObjects2[k] = gdjs.CharacterSelectCode.GDlong_9595buttonObjects2[i];
        ++k;
    }
}
gdjs.CharacterSelectCode.GDlong_9595buttonObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BoxChar3"), gdjs.CharacterSelectCode.GDBoxChar3Objects2);
/* Reuse gdjs.CharacterSelectCode.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.CharacterSelectCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.CharacterSelectCode.GDlong_9595buttonObjects2[i].setX((( gdjs.CharacterSelectCode.GDBoxChar3Objects2.length === 0 ) ? 0 :gdjs.CharacterSelectCode.GDBoxChar3Objects2[0].getX()) + (( gdjs.CharacterSelectCode.GDBoxChar3Objects2.length === 0 ) ? 0 :gdjs.CharacterSelectCode.GDBoxChar3Objects2[0].getWidth()) / 2 - (gdjs.CharacterSelectCode.GDlong_9595buttonObjects2[i].getWidth()) / 2);
}
}
{for(var i = 0, len = gdjs.CharacterSelectCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.CharacterSelectCode.GDlong_9595buttonObjects2[i].setY((( gdjs.CharacterSelectCode.GDBoxChar3Objects2.length === 0 ) ? 0 :gdjs.CharacterSelectCode.GDBoxChar3Objects2[0].getY()) - (gdjs.CharacterSelectCode.GDlong_9595buttonObjects2[i].getHeight()) / 2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.CharacterSelectCode.GDlong_9595buttonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.CharacterSelectCode.GDlong_9595buttonObjects1.length;i<l;++i) {
    if ( gdjs.CharacterSelectCode.GDlong_9595buttonObjects1[i].getVariableString(gdjs.CharacterSelectCode.GDlong_9595buttonObjects1[i].getVariables().getFromIndex(0)) == "BtnBack" ) {
        isConditionTrue_0 = true;
        gdjs.CharacterSelectCode.GDlong_9595buttonObjects1[k] = gdjs.CharacterSelectCode.GDlong_9595buttonObjects1[i];
        ++k;
    }
}
gdjs.CharacterSelectCode.GDlong_9595buttonObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BtnBack"), gdjs.CharacterSelectCode.GDBtnBackObjects1);
/* Reuse gdjs.CharacterSelectCode.GDlong_9595buttonObjects1 */
{for(var i = 0, len = gdjs.CharacterSelectCode.GDlong_9595buttonObjects1.length ;i < len;++i) {
    gdjs.CharacterSelectCode.GDlong_9595buttonObjects1[i].setX((( gdjs.CharacterSelectCode.GDBtnBackObjects1.length === 0 ) ? 0 :gdjs.CharacterSelectCode.GDBtnBackObjects1[0].getX()) + (( gdjs.CharacterSelectCode.GDBtnBackObjects1.length === 0 ) ? 0 :gdjs.CharacterSelectCode.GDBtnBackObjects1[0].getWidth()) / 2 - (gdjs.CharacterSelectCode.GDlong_9595buttonObjects1[i].getWidth()) / 2);
}
}
{for(var i = 0, len = gdjs.CharacterSelectCode.GDlong_9595buttonObjects1.length ;i < len;++i) {
    gdjs.CharacterSelectCode.GDlong_9595buttonObjects1[i].setY((( gdjs.CharacterSelectCode.GDBtnBackObjects1.length === 0 ) ? 0 :gdjs.CharacterSelectCode.GDBtnBackObjects1[0].getY()) - (gdjs.CharacterSelectCode.GDlong_9595buttonObjects1[i].getHeight()) / 2);
}
}
}

}


};gdjs.CharacterSelectCode.userFunc0x3946360 = function GDJSInlineCode(runtimeScene) {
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
gdjs.CharacterSelectCode.eventsList3 = function(runtimeScene) {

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


gdjs.CharacterSelectCode.userFunc0x3946360(runtimeScene);

}


};gdjs.CharacterSelectCode.eventsList4 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BoxChar1"), gdjs.CharacterSelectCode.GDBoxChar1Objects1);
gdjs.copyArray(runtimeScene.getObjects("BoxChar2"), gdjs.CharacterSelectCode.GDBoxChar2Objects1);
gdjs.copyArray(runtimeScene.getObjects("BoxChar3"), gdjs.CharacterSelectCode.GDBoxChar3Objects1);
gdjs.copyArray(runtimeScene.getObjects("BtnBack"), gdjs.CharacterSelectCode.GDBtnBackObjects1);
gdjs.copyArray(runtimeScene.getObjects("TitleText"), gdjs.CharacterSelectCode.GDTitleTextObjects1);
{for(var i = 0, len = gdjs.CharacterSelectCode.GDTitleTextObjects1.length ;i < len;++i) {
    gdjs.CharacterSelectCode.GDTitleTextObjects1[i].getBehavior("Text").setText("Character Select");
}
}
{for(var i = 0, len = gdjs.CharacterSelectCode.GDBtnBackObjects1.length ;i < len;++i) {
    gdjs.CharacterSelectCode.GDBtnBackObjects1[i].getBehavior("Text").setText("< Back");
}
}
{for(var i = 0, len = gdjs.CharacterSelectCode.GDBoxChar2Objects1.length ;i < len;++i) {
    gdjs.CharacterSelectCode.GDBoxChar2Objects1[i].getBehavior("Text").setText("Slot 2 — Locked");
}
}
{for(var i = 0, len = gdjs.CharacterSelectCode.GDBoxChar3Objects1.length ;i < len;++i) {
    gdjs.CharacterSelectCode.GDBoxChar3Objects1[i].getBehavior("Text").setText("Slot 3 — Locked");
}
}
{for(var i = 0, len = gdjs.CharacterSelectCode.GDBoxChar2Objects1.length ;i < len;++i) {
    gdjs.CharacterSelectCode.GDBoxChar2Objects1[i].getBehavior("Opacity").setOpacity(128);
}
}
{for(var i = 0, len = gdjs.CharacterSelectCode.GDBoxChar3Objects1.length ;i < len;++i) {
    gdjs.CharacterSelectCode.GDBoxChar3Objects1[i].getBehavior("Opacity").setOpacity(128);
}
}
{for(var i = 0, len = gdjs.CharacterSelectCode.GDBoxChar1Objects1.length ;i < len;++i) {
    gdjs.CharacterSelectCode.GDBoxChar1Objects1[i].getBehavior("Opacity").setOpacity(255);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setBoolean(false);
}

{ //Subevents
gdjs.CharacterSelectCode.eventsList0(runtimeScene);} //End of subevents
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

gdjs.copyArray(runtimeScene.getObjects("BtnBack"), gdjs.CharacterSelectCode.GDBtnBackObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.CharacterSelectCode.mapOfGDgdjs_9546CharacterSelectCode_9546GDBtnBackObjects1Objects, runtimeScene, true, false, true);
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

gdjs.copyArray(runtimeScene.getObjects("BoxChar1"), gdjs.CharacterSelectCode.GDBoxChar1Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.CharacterSelectCode.mapOfGDgdjs_9546CharacterSelectCode_9546GDBoxChar1Objects1Objects, runtimeScene, true, false, true);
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

{ //Subevents
gdjs.CharacterSelectCode.eventsList1(runtimeScene);} //End of subevents
}

}


{


gdjs.CharacterSelectCode.userFunc0x5af7780(runtimeScene);

}


{


gdjs.CharacterSelectCode.eventsList2(runtimeScene);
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


gdjs.CharacterSelectCode.eventsList3(runtimeScene);
}


};

gdjs.CharacterSelectCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.CharacterSelectCode.GDTitleTextObjects1.length = 0;
gdjs.CharacterSelectCode.GDTitleTextObjects2.length = 0;
gdjs.CharacterSelectCode.GDTitleTextObjects3.length = 0;
gdjs.CharacterSelectCode.GDBtnBackObjects1.length = 0;
gdjs.CharacterSelectCode.GDBtnBackObjects2.length = 0;
gdjs.CharacterSelectCode.GDBtnBackObjects3.length = 0;
gdjs.CharacterSelectCode.GDBoxChar1Objects1.length = 0;
gdjs.CharacterSelectCode.GDBoxChar1Objects2.length = 0;
gdjs.CharacterSelectCode.GDBoxChar1Objects3.length = 0;
gdjs.CharacterSelectCode.GDBoxChar2Objects1.length = 0;
gdjs.CharacterSelectCode.GDBoxChar2Objects2.length = 0;
gdjs.CharacterSelectCode.GDBoxChar2Objects3.length = 0;
gdjs.CharacterSelectCode.GDBoxChar3Objects1.length = 0;
gdjs.CharacterSelectCode.GDBoxChar3Objects2.length = 0;
gdjs.CharacterSelectCode.GDBoxChar3Objects3.length = 0;
gdjs.CharacterSelectCode.GDMenuBgObjects1.length = 0;
gdjs.CharacterSelectCode.GDMenuBgObjects2.length = 0;
gdjs.CharacterSelectCode.GDMenuBgObjects3.length = 0;
gdjs.CharacterSelectCode.GDMenuDimObjects1.length = 0;
gdjs.CharacterSelectCode.GDMenuDimObjects2.length = 0;
gdjs.CharacterSelectCode.GDMenuDimObjects3.length = 0;
gdjs.CharacterSelectCode.GDlong_9595buttonObjects1.length = 0;
gdjs.CharacterSelectCode.GDlong_9595buttonObjects2.length = 0;
gdjs.CharacterSelectCode.GDlong_9595buttonObjects3.length = 0;
gdjs.CharacterSelectCode.GDshort_9595buttonObjects1.length = 0;
gdjs.CharacterSelectCode.GDshort_9595buttonObjects2.length = 0;
gdjs.CharacterSelectCode.GDshort_9595buttonObjects3.length = 0;
gdjs.CharacterSelectCode.GDBtnTabPanelObjects1.length = 0;
gdjs.CharacterSelectCode.GDBtnTabPanelObjects2.length = 0;
gdjs.CharacterSelectCode.GDBtnTabPanelObjects3.length = 0;
gdjs.CharacterSelectCode.GDPanelStandardObjects1.length = 0;
gdjs.CharacterSelectCode.GDPanelStandardObjects2.length = 0;
gdjs.CharacterSelectCode.GDPanelStandardObjects3.length = 0;
gdjs.CharacterSelectCode.GDPanelWideObjects1.length = 0;
gdjs.CharacterSelectCode.GDPanelWideObjects2.length = 0;
gdjs.CharacterSelectCode.GDPanelWideObjects3.length = 0;
gdjs.CharacterSelectCode.GDPanelStripObjects1.length = 0;
gdjs.CharacterSelectCode.GDPanelStripObjects2.length = 0;
gdjs.CharacterSelectCode.GDPanelStripObjects3.length = 0;

gdjs.CharacterSelectCode.eventsList4(runtimeScene);
gdjs.CharacterSelectCode.GDTitleTextObjects1.length = 0;
gdjs.CharacterSelectCode.GDTitleTextObjects2.length = 0;
gdjs.CharacterSelectCode.GDTitleTextObjects3.length = 0;
gdjs.CharacterSelectCode.GDBtnBackObjects1.length = 0;
gdjs.CharacterSelectCode.GDBtnBackObjects2.length = 0;
gdjs.CharacterSelectCode.GDBtnBackObjects3.length = 0;
gdjs.CharacterSelectCode.GDBoxChar1Objects1.length = 0;
gdjs.CharacterSelectCode.GDBoxChar1Objects2.length = 0;
gdjs.CharacterSelectCode.GDBoxChar1Objects3.length = 0;
gdjs.CharacterSelectCode.GDBoxChar2Objects1.length = 0;
gdjs.CharacterSelectCode.GDBoxChar2Objects2.length = 0;
gdjs.CharacterSelectCode.GDBoxChar2Objects3.length = 0;
gdjs.CharacterSelectCode.GDBoxChar3Objects1.length = 0;
gdjs.CharacterSelectCode.GDBoxChar3Objects2.length = 0;
gdjs.CharacterSelectCode.GDBoxChar3Objects3.length = 0;
gdjs.CharacterSelectCode.GDMenuBgObjects1.length = 0;
gdjs.CharacterSelectCode.GDMenuBgObjects2.length = 0;
gdjs.CharacterSelectCode.GDMenuBgObjects3.length = 0;
gdjs.CharacterSelectCode.GDMenuDimObjects1.length = 0;
gdjs.CharacterSelectCode.GDMenuDimObjects2.length = 0;
gdjs.CharacterSelectCode.GDMenuDimObjects3.length = 0;
gdjs.CharacterSelectCode.GDlong_9595buttonObjects1.length = 0;
gdjs.CharacterSelectCode.GDlong_9595buttonObjects2.length = 0;
gdjs.CharacterSelectCode.GDlong_9595buttonObjects3.length = 0;
gdjs.CharacterSelectCode.GDshort_9595buttonObjects1.length = 0;
gdjs.CharacterSelectCode.GDshort_9595buttonObjects2.length = 0;
gdjs.CharacterSelectCode.GDshort_9595buttonObjects3.length = 0;
gdjs.CharacterSelectCode.GDBtnTabPanelObjects1.length = 0;
gdjs.CharacterSelectCode.GDBtnTabPanelObjects2.length = 0;
gdjs.CharacterSelectCode.GDBtnTabPanelObjects3.length = 0;
gdjs.CharacterSelectCode.GDPanelStandardObjects1.length = 0;
gdjs.CharacterSelectCode.GDPanelStandardObjects2.length = 0;
gdjs.CharacterSelectCode.GDPanelStandardObjects3.length = 0;
gdjs.CharacterSelectCode.GDPanelWideObjects1.length = 0;
gdjs.CharacterSelectCode.GDPanelWideObjects2.length = 0;
gdjs.CharacterSelectCode.GDPanelWideObjects3.length = 0;
gdjs.CharacterSelectCode.GDPanelStripObjects1.length = 0;
gdjs.CharacterSelectCode.GDPanelStripObjects2.length = 0;
gdjs.CharacterSelectCode.GDPanelStripObjects3.length = 0;


return;

}

gdjs['CharacterSelectCode'] = gdjs.CharacterSelectCode;
