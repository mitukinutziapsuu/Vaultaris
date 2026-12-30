gdjs.CharacterMenuCode = {};
gdjs.CharacterMenuCode.localVariables = [];
gdjs.CharacterMenuCode.idToCallbackMap = new Map();
gdjs.CharacterMenuCode.GDTitleTextObjects1= [];
gdjs.CharacterMenuCode.GDTitleTextObjects2= [];
gdjs.CharacterMenuCode.GDTitleTextObjects3= [];
gdjs.CharacterMenuCode.GDBtnBackObjects1= [];
gdjs.CharacterMenuCode.GDBtnBackObjects2= [];
gdjs.CharacterMenuCode.GDBtnBackObjects3= [];
gdjs.CharacterMenuCode.GDBtnExploreObjects1= [];
gdjs.CharacterMenuCode.GDBtnExploreObjects2= [];
gdjs.CharacterMenuCode.GDBtnExploreObjects3= [];
gdjs.CharacterMenuCode.GDBtnSkillsObjects1= [];
gdjs.CharacterMenuCode.GDBtnSkillsObjects2= [];
gdjs.CharacterMenuCode.GDBtnSkillsObjects3= [];
gdjs.CharacterMenuCode.GDBtnAFKObjects1= [];
gdjs.CharacterMenuCode.GDBtnAFKObjects2= [];
gdjs.CharacterMenuCode.GDBtnAFKObjects3= [];
gdjs.CharacterMenuCode.GDBtnInsightObjects1= [];
gdjs.CharacterMenuCode.GDBtnInsightObjects2= [];
gdjs.CharacterMenuCode.GDBtnInsightObjects3= [];
gdjs.CharacterMenuCode.GDBtnAlmanacObjects1= [];
gdjs.CharacterMenuCode.GDBtnAlmanacObjects2= [];
gdjs.CharacterMenuCode.GDBtnAlmanacObjects3= [];
gdjs.CharacterMenuCode.GDMenuBgObjects1= [];
gdjs.CharacterMenuCode.GDMenuBgObjects2= [];
gdjs.CharacterMenuCode.GDMenuBgObjects3= [];
gdjs.CharacterMenuCode.GDMenuDimObjects1= [];
gdjs.CharacterMenuCode.GDMenuDimObjects2= [];
gdjs.CharacterMenuCode.GDMenuDimObjects3= [];
gdjs.CharacterMenuCode.GDlong_9595buttonObjects1= [];
gdjs.CharacterMenuCode.GDlong_9595buttonObjects2= [];
gdjs.CharacterMenuCode.GDlong_9595buttonObjects3= [];
gdjs.CharacterMenuCode.GDshort_9595buttonObjects1= [];
gdjs.CharacterMenuCode.GDshort_9595buttonObjects2= [];
gdjs.CharacterMenuCode.GDshort_9595buttonObjects3= [];
gdjs.CharacterMenuCode.GDBtnTabPanelObjects1= [];
gdjs.CharacterMenuCode.GDBtnTabPanelObjects2= [];
gdjs.CharacterMenuCode.GDBtnTabPanelObjects3= [];
gdjs.CharacterMenuCode.GDPanelStandardObjects1= [];
gdjs.CharacterMenuCode.GDPanelStandardObjects2= [];
gdjs.CharacterMenuCode.GDPanelStandardObjects3= [];
gdjs.CharacterMenuCode.GDPanelWideObjects1= [];
gdjs.CharacterMenuCode.GDPanelWideObjects2= [];
gdjs.CharacterMenuCode.GDPanelWideObjects3= [];
gdjs.CharacterMenuCode.GDPanelStripObjects1= [];
gdjs.CharacterMenuCode.GDPanelStripObjects2= [];
gdjs.CharacterMenuCode.GDPanelStripObjects3= [];


gdjs.CharacterMenuCode.mapOfGDgdjs_9546CharacterMenuCode_9546GDBtnBackObjects1Objects = Hashtable.newFrom({"BtnBack": gdjs.CharacterMenuCode.GDBtnBackObjects1});
gdjs.CharacterMenuCode.mapOfGDgdjs_9546CharacterMenuCode_9546GDBtnExploreObjects1Objects = Hashtable.newFrom({"BtnExplore": gdjs.CharacterMenuCode.GDBtnExploreObjects1});
gdjs.CharacterMenuCode.mapOfGDgdjs_9546CharacterMenuCode_9546GDBtnSkillsObjects1Objects = Hashtable.newFrom({"BtnSkills": gdjs.CharacterMenuCode.GDBtnSkillsObjects1});
gdjs.CharacterMenuCode.mapOfGDgdjs_9546CharacterMenuCode_9546GDBtnAFKObjects1Objects = Hashtable.newFrom({"BtnAFK": gdjs.CharacterMenuCode.GDBtnAFKObjects1});
gdjs.CharacterMenuCode.mapOfGDgdjs_9546CharacterMenuCode_9546GDBtnInsightObjects1Objects = Hashtable.newFrom({"BtnInsight": gdjs.CharacterMenuCode.GDBtnInsightObjects1});
gdjs.CharacterMenuCode.mapOfGDgdjs_9546CharacterMenuCode_9546GDBtnAlmanacObjects1Objects = Hashtable.newFrom({"BtnAlmanac": gdjs.CharacterMenuCode.GDBtnAlmanacObjects1});
gdjs.CharacterMenuCode.userFunc0x30954d8 = function GDJSInlineCode(runtimeScene) {
"use strict";
  runtimeScene.getGame().getVariables().get('AlmanacReturnStacked').setBoolean(false);
};
gdjs.CharacterMenuCode.eventsList0 = function(runtimeScene) {

{


gdjs.CharacterMenuCode.userFunc0x30954d8(runtimeScene);

}


{


let isConditionTrue_0 = false;
{
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Almanac", false);
}
}

}


};gdjs.CharacterMenuCode.userFunc0x5af7780 = function GDJSInlineCode(runtimeScene) {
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
gdjs.CharacterMenuCode.eventsList1 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.CharacterMenuCode.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.CharacterMenuCode.GDlong_9595buttonObjects2.length;i<l;++i) {
    if ( gdjs.CharacterMenuCode.GDlong_9595buttonObjects2[i].getVariableString(gdjs.CharacterMenuCode.GDlong_9595buttonObjects2[i].getVariables().getFromIndex(0)) == "BtnExplore" ) {
        isConditionTrue_0 = true;
        gdjs.CharacterMenuCode.GDlong_9595buttonObjects2[k] = gdjs.CharacterMenuCode.GDlong_9595buttonObjects2[i];
        ++k;
    }
}
gdjs.CharacterMenuCode.GDlong_9595buttonObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BtnExplore"), gdjs.CharacterMenuCode.GDBtnExploreObjects2);
/* Reuse gdjs.CharacterMenuCode.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.CharacterMenuCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.CharacterMenuCode.GDlong_9595buttonObjects2[i].setX((( gdjs.CharacterMenuCode.GDBtnExploreObjects2.length === 0 ) ? 0 :gdjs.CharacterMenuCode.GDBtnExploreObjects2[0].getX()) + (( gdjs.CharacterMenuCode.GDBtnExploreObjects2.length === 0 ) ? 0 :gdjs.CharacterMenuCode.GDBtnExploreObjects2[0].getWidth()) / 2 - (gdjs.CharacterMenuCode.GDlong_9595buttonObjects2[i].getWidth()) / 2);
}
}
{for(var i = 0, len = gdjs.CharacterMenuCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.CharacterMenuCode.GDlong_9595buttonObjects2[i].setY((( gdjs.CharacterMenuCode.GDBtnExploreObjects2.length === 0 ) ? 0 :gdjs.CharacterMenuCode.GDBtnExploreObjects2[0].getY()) - (gdjs.CharacterMenuCode.GDlong_9595buttonObjects2[i].getHeight()) / 2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.CharacterMenuCode.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.CharacterMenuCode.GDlong_9595buttonObjects2.length;i<l;++i) {
    if ( gdjs.CharacterMenuCode.GDlong_9595buttonObjects2[i].getVariableString(gdjs.CharacterMenuCode.GDlong_9595buttonObjects2[i].getVariables().getFromIndex(0)) == "BtnSkills" ) {
        isConditionTrue_0 = true;
        gdjs.CharacterMenuCode.GDlong_9595buttonObjects2[k] = gdjs.CharacterMenuCode.GDlong_9595buttonObjects2[i];
        ++k;
    }
}
gdjs.CharacterMenuCode.GDlong_9595buttonObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BtnSkills"), gdjs.CharacterMenuCode.GDBtnSkillsObjects2);
/* Reuse gdjs.CharacterMenuCode.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.CharacterMenuCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.CharacterMenuCode.GDlong_9595buttonObjects2[i].setX((( gdjs.CharacterMenuCode.GDBtnSkillsObjects2.length === 0 ) ? 0 :gdjs.CharacterMenuCode.GDBtnSkillsObjects2[0].getX()) + (( gdjs.CharacterMenuCode.GDBtnSkillsObjects2.length === 0 ) ? 0 :gdjs.CharacterMenuCode.GDBtnSkillsObjects2[0].getWidth()) / 2 - (gdjs.CharacterMenuCode.GDlong_9595buttonObjects2[i].getWidth()) / 2);
}
}
{for(var i = 0, len = gdjs.CharacterMenuCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.CharacterMenuCode.GDlong_9595buttonObjects2[i].setY((( gdjs.CharacterMenuCode.GDBtnSkillsObjects2.length === 0 ) ? 0 :gdjs.CharacterMenuCode.GDBtnSkillsObjects2[0].getY()) - (gdjs.CharacterMenuCode.GDlong_9595buttonObjects2[i].getHeight()) / 2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.CharacterMenuCode.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.CharacterMenuCode.GDlong_9595buttonObjects2.length;i<l;++i) {
    if ( gdjs.CharacterMenuCode.GDlong_9595buttonObjects2[i].getVariableString(gdjs.CharacterMenuCode.GDlong_9595buttonObjects2[i].getVariables().getFromIndex(0)) == "BtnAFK" ) {
        isConditionTrue_0 = true;
        gdjs.CharacterMenuCode.GDlong_9595buttonObjects2[k] = gdjs.CharacterMenuCode.GDlong_9595buttonObjects2[i];
        ++k;
    }
}
gdjs.CharacterMenuCode.GDlong_9595buttonObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BtnAFK"), gdjs.CharacterMenuCode.GDBtnAFKObjects2);
/* Reuse gdjs.CharacterMenuCode.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.CharacterMenuCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.CharacterMenuCode.GDlong_9595buttonObjects2[i].setX((( gdjs.CharacterMenuCode.GDBtnAFKObjects2.length === 0 ) ? 0 :gdjs.CharacterMenuCode.GDBtnAFKObjects2[0].getX()) + (( gdjs.CharacterMenuCode.GDBtnAFKObjects2.length === 0 ) ? 0 :gdjs.CharacterMenuCode.GDBtnAFKObjects2[0].getWidth()) / 2 - (gdjs.CharacterMenuCode.GDlong_9595buttonObjects2[i].getWidth()) / 2);
}
}
{for(var i = 0, len = gdjs.CharacterMenuCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.CharacterMenuCode.GDlong_9595buttonObjects2[i].setY((( gdjs.CharacterMenuCode.GDBtnAFKObjects2.length === 0 ) ? 0 :gdjs.CharacterMenuCode.GDBtnAFKObjects2[0].getY()) - (gdjs.CharacterMenuCode.GDlong_9595buttonObjects2[i].getHeight()) / 2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.CharacterMenuCode.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.CharacterMenuCode.GDlong_9595buttonObjects2.length;i<l;++i) {
    if ( gdjs.CharacterMenuCode.GDlong_9595buttonObjects2[i].getVariableString(gdjs.CharacterMenuCode.GDlong_9595buttonObjects2[i].getVariables().getFromIndex(0)) == "BtnInsight" ) {
        isConditionTrue_0 = true;
        gdjs.CharacterMenuCode.GDlong_9595buttonObjects2[k] = gdjs.CharacterMenuCode.GDlong_9595buttonObjects2[i];
        ++k;
    }
}
gdjs.CharacterMenuCode.GDlong_9595buttonObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BtnInsight"), gdjs.CharacterMenuCode.GDBtnInsightObjects2);
/* Reuse gdjs.CharacterMenuCode.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.CharacterMenuCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.CharacterMenuCode.GDlong_9595buttonObjects2[i].setX((( gdjs.CharacterMenuCode.GDBtnInsightObjects2.length === 0 ) ? 0 :gdjs.CharacterMenuCode.GDBtnInsightObjects2[0].getX()) + (( gdjs.CharacterMenuCode.GDBtnInsightObjects2.length === 0 ) ? 0 :gdjs.CharacterMenuCode.GDBtnInsightObjects2[0].getWidth()) / 2 - (gdjs.CharacterMenuCode.GDlong_9595buttonObjects2[i].getWidth()) / 2);
}
}
{for(var i = 0, len = gdjs.CharacterMenuCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.CharacterMenuCode.GDlong_9595buttonObjects2[i].setY((( gdjs.CharacterMenuCode.GDBtnInsightObjects2.length === 0 ) ? 0 :gdjs.CharacterMenuCode.GDBtnInsightObjects2[0].getY()) - (gdjs.CharacterMenuCode.GDlong_9595buttonObjects2[i].getHeight()) / 2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.CharacterMenuCode.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.CharacterMenuCode.GDlong_9595buttonObjects2.length;i<l;++i) {
    if ( gdjs.CharacterMenuCode.GDlong_9595buttonObjects2[i].getVariableString(gdjs.CharacterMenuCode.GDlong_9595buttonObjects2[i].getVariables().getFromIndex(0)) == "BtnAlmanac" ) {
        isConditionTrue_0 = true;
        gdjs.CharacterMenuCode.GDlong_9595buttonObjects2[k] = gdjs.CharacterMenuCode.GDlong_9595buttonObjects2[i];
        ++k;
    }
}
gdjs.CharacterMenuCode.GDlong_9595buttonObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BtnAlmanac"), gdjs.CharacterMenuCode.GDBtnAlmanacObjects2);
/* Reuse gdjs.CharacterMenuCode.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.CharacterMenuCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.CharacterMenuCode.GDlong_9595buttonObjects2[i].setX((( gdjs.CharacterMenuCode.GDBtnAlmanacObjects2.length === 0 ) ? 0 :gdjs.CharacterMenuCode.GDBtnAlmanacObjects2[0].getX()) + (( gdjs.CharacterMenuCode.GDBtnAlmanacObjects2.length === 0 ) ? 0 :gdjs.CharacterMenuCode.GDBtnAlmanacObjects2[0].getWidth()) / 2 - (gdjs.CharacterMenuCode.GDlong_9595buttonObjects2[i].getWidth()) / 2);
}
}
{for(var i = 0, len = gdjs.CharacterMenuCode.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.CharacterMenuCode.GDlong_9595buttonObjects2[i].setY((( gdjs.CharacterMenuCode.GDBtnAlmanacObjects2.length === 0 ) ? 0 :gdjs.CharacterMenuCode.GDBtnAlmanacObjects2[0].getY()) - (gdjs.CharacterMenuCode.GDlong_9595buttonObjects2[i].getHeight()) / 2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.CharacterMenuCode.GDlong_9595buttonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.CharacterMenuCode.GDlong_9595buttonObjects1.length;i<l;++i) {
    if ( gdjs.CharacterMenuCode.GDlong_9595buttonObjects1[i].getVariableString(gdjs.CharacterMenuCode.GDlong_9595buttonObjects1[i].getVariables().getFromIndex(0)) == "BtnBack" ) {
        isConditionTrue_0 = true;
        gdjs.CharacterMenuCode.GDlong_9595buttonObjects1[k] = gdjs.CharacterMenuCode.GDlong_9595buttonObjects1[i];
        ++k;
    }
}
gdjs.CharacterMenuCode.GDlong_9595buttonObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BtnBack"), gdjs.CharacterMenuCode.GDBtnBackObjects1);
/* Reuse gdjs.CharacterMenuCode.GDlong_9595buttonObjects1 */
{for(var i = 0, len = gdjs.CharacterMenuCode.GDlong_9595buttonObjects1.length ;i < len;++i) {
    gdjs.CharacterMenuCode.GDlong_9595buttonObjects1[i].setX((( gdjs.CharacterMenuCode.GDBtnBackObjects1.length === 0 ) ? 0 :gdjs.CharacterMenuCode.GDBtnBackObjects1[0].getX()) + (( gdjs.CharacterMenuCode.GDBtnBackObjects1.length === 0 ) ? 0 :gdjs.CharacterMenuCode.GDBtnBackObjects1[0].getWidth()) / 2 - (gdjs.CharacterMenuCode.GDlong_9595buttonObjects1[i].getWidth()) / 2);
}
}
{for(var i = 0, len = gdjs.CharacterMenuCode.GDlong_9595buttonObjects1.length ;i < len;++i) {
    gdjs.CharacterMenuCode.GDlong_9595buttonObjects1[i].setY((( gdjs.CharacterMenuCode.GDBtnBackObjects1.length === 0 ) ? 0 :gdjs.CharacterMenuCode.GDBtnBackObjects1[0].getY()) - (gdjs.CharacterMenuCode.GDlong_9595buttonObjects1[i].getHeight()) / 2);
}
}
}

}


};gdjs.CharacterMenuCode.userFunc0x3946360 = function GDJSInlineCode(runtimeScene) {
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
    u = Math.min(1, Math.max(0, u));
    v = Math.min(1, Math.max(0, v));
    let X = L - u * (Wbg - W); let Y = T - v * (Hbg - H);
    X = Math.min(L, Math.max(L + W - Wbg, X));
    Y = Math.min(T, Math.max(T + H - Hbg, Y));
    for (const b of runtimeScene.getObjects("MenuBg")) { try { b.setWidth(Wbg); b.setHeight(Hbg); b.setX(X); b.setY(Y); } catch (e) {} }
    for (const d of runtimeScene.getObjects("MenuDim")) { try { d.setWidth(W); d.setHeight(H); d.setX(L); d.setY(T); d.setOpacity(75); } catch (e) {} }
  } catch (e) {}
};
gdjs.CharacterMenuCode.eventsList2 = function(runtimeScene) {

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


gdjs.CharacterMenuCode.userFunc0x3946360(runtimeScene);

}


};gdjs.CharacterMenuCode.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BtnAFK"), gdjs.CharacterMenuCode.GDBtnAFKObjects1);
gdjs.copyArray(runtimeScene.getObjects("BtnAlmanac"), gdjs.CharacterMenuCode.GDBtnAlmanacObjects1);
gdjs.copyArray(runtimeScene.getObjects("BtnBack"), gdjs.CharacterMenuCode.GDBtnBackObjects1);
gdjs.copyArray(runtimeScene.getObjects("BtnExplore"), gdjs.CharacterMenuCode.GDBtnExploreObjects1);
gdjs.copyArray(runtimeScene.getObjects("BtnInsight"), gdjs.CharacterMenuCode.GDBtnInsightObjects1);
gdjs.copyArray(runtimeScene.getObjects("BtnSkills"), gdjs.CharacterMenuCode.GDBtnSkillsObjects1);
gdjs.copyArray(runtimeScene.getObjects("TitleText"), gdjs.CharacterMenuCode.GDTitleTextObjects1);
{for(var i = 0, len = gdjs.CharacterMenuCode.GDTitleTextObjects1.length ;i < len;++i) {
    gdjs.CharacterMenuCode.GDTitleTextObjects1[i].getBehavior("Text").setText("Character Menu");
}
}
{for(var i = 0, len = gdjs.CharacterMenuCode.GDBtnBackObjects1.length ;i < len;++i) {
    gdjs.CharacterMenuCode.GDBtnBackObjects1[i].getBehavior("Text").setText("< Back");
}
}
{for(var i = 0, len = gdjs.CharacterMenuCode.GDBtnExploreObjects1.length ;i < len;++i) {
    gdjs.CharacterMenuCode.GDBtnExploreObjects1[i].getBehavior("Text").setText("Explore");
}
}
{for(var i = 0, len = gdjs.CharacterMenuCode.GDBtnSkillsObjects1.length ;i < len;++i) {
    gdjs.CharacterMenuCode.GDBtnSkillsObjects1[i].getBehavior("Text").setText("Skill Manager");
}
}
{for(var i = 0, len = gdjs.CharacterMenuCode.GDBtnAFKObjects1.length ;i < len;++i) {
    gdjs.CharacterMenuCode.GDBtnAFKObjects1[i].getBehavior("Text").setText("AFK Farming");
}
}
{for(var i = 0, len = gdjs.CharacterMenuCode.GDBtnInsightObjects1.length ;i < len;++i) {
    gdjs.CharacterMenuCode.GDBtnInsightObjects1[i].getBehavior("Text").setText("Insight & Status");
}
}
{for(var i = 0, len = gdjs.CharacterMenuCode.GDBtnAlmanacObjects1.length ;i < len;++i) {
    gdjs.CharacterMenuCode.GDBtnAlmanacObjects1[i].getBehavior("Text").setText("Almanac");
}
}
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

gdjs.copyArray(runtimeScene.getObjects("BtnBack"), gdjs.CharacterMenuCode.GDBtnBackObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.CharacterMenuCode.mapOfGDgdjs_9546CharacterMenuCode_9546GDBtnBackObjects1Objects, runtimeScene, true, false, true);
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
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "CharacterSelect", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BtnExplore"), gdjs.CharacterMenuCode.GDBtnExploreObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.CharacterMenuCode.mapOfGDgdjs_9546CharacterMenuCode_9546GDBtnExploreObjects1Objects, runtimeScene, true, false, true);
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
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "LevelsList", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BtnSkills"), gdjs.CharacterMenuCode.GDBtnSkillsObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.CharacterMenuCode.mapOfGDgdjs_9546CharacterMenuCode_9546GDBtnSkillsObjects1Objects, runtimeScene, true, false, true);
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
{if(VaultarisLearning.skillsUnlocked(runtimeScene.getGame().getVariables()))gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "SkillManager", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BtnAFK"), gdjs.CharacterMenuCode.GDBtnAFKObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.CharacterMenuCode.mapOfGDgdjs_9546CharacterMenuCode_9546GDBtnAFKObjects1Objects, runtimeScene, true, false, true);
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
{if(VaultarisAfk.unlocked(runtimeScene.getGame().getVariables()))gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "AFKFarming", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BtnInsight"), gdjs.CharacterMenuCode.GDBtnInsightObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.CharacterMenuCode.mapOfGDgdjs_9546CharacterMenuCode_9546GDBtnInsightObjects1Objects, runtimeScene, true, false, true);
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
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "InsightStatus", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BtnAlmanac"), gdjs.CharacterMenuCode.GDBtnAlmanacObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.CharacterMenuCode.mapOfGDgdjs_9546CharacterMenuCode_9546GDBtnAlmanacObjects1Objects, runtimeScene, true, false, true);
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
gdjs.CharacterMenuCode.eventsList0(runtimeScene);} //End of subevents
}

}


{


gdjs.CharacterMenuCode.userFunc0x5af7780(runtimeScene);

}


{


gdjs.CharacterMenuCode.eventsList1(runtimeScene);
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


gdjs.CharacterMenuCode.eventsList2(runtimeScene);
}


};

gdjs.CharacterMenuCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.CharacterMenuCode.GDTitleTextObjects1.length = 0;
gdjs.CharacterMenuCode.GDTitleTextObjects2.length = 0;
gdjs.CharacterMenuCode.GDTitleTextObjects3.length = 0;
gdjs.CharacterMenuCode.GDBtnBackObjects1.length = 0;
gdjs.CharacterMenuCode.GDBtnBackObjects2.length = 0;
gdjs.CharacterMenuCode.GDBtnBackObjects3.length = 0;
gdjs.CharacterMenuCode.GDBtnExploreObjects1.length = 0;
gdjs.CharacterMenuCode.GDBtnExploreObjects2.length = 0;
gdjs.CharacterMenuCode.GDBtnExploreObjects3.length = 0;
gdjs.CharacterMenuCode.GDBtnSkillsObjects1.length = 0;
gdjs.CharacterMenuCode.GDBtnSkillsObjects2.length = 0;
gdjs.CharacterMenuCode.GDBtnSkillsObjects3.length = 0;
gdjs.CharacterMenuCode.GDBtnAFKObjects1.length = 0;
gdjs.CharacterMenuCode.GDBtnAFKObjects2.length = 0;
gdjs.CharacterMenuCode.GDBtnAFKObjects3.length = 0;
gdjs.CharacterMenuCode.GDBtnInsightObjects1.length = 0;
gdjs.CharacterMenuCode.GDBtnInsightObjects2.length = 0;
gdjs.CharacterMenuCode.GDBtnInsightObjects3.length = 0;
gdjs.CharacterMenuCode.GDBtnAlmanacObjects1.length = 0;
gdjs.CharacterMenuCode.GDBtnAlmanacObjects2.length = 0;
gdjs.CharacterMenuCode.GDBtnAlmanacObjects3.length = 0;
gdjs.CharacterMenuCode.GDMenuBgObjects1.length = 0;
gdjs.CharacterMenuCode.GDMenuBgObjects2.length = 0;
gdjs.CharacterMenuCode.GDMenuBgObjects3.length = 0;
gdjs.CharacterMenuCode.GDMenuDimObjects1.length = 0;
gdjs.CharacterMenuCode.GDMenuDimObjects2.length = 0;
gdjs.CharacterMenuCode.GDMenuDimObjects3.length = 0;
gdjs.CharacterMenuCode.GDlong_9595buttonObjects1.length = 0;
gdjs.CharacterMenuCode.GDlong_9595buttonObjects2.length = 0;
gdjs.CharacterMenuCode.GDlong_9595buttonObjects3.length = 0;
gdjs.CharacterMenuCode.GDshort_9595buttonObjects1.length = 0;
gdjs.CharacterMenuCode.GDshort_9595buttonObjects2.length = 0;
gdjs.CharacterMenuCode.GDshort_9595buttonObjects3.length = 0;
gdjs.CharacterMenuCode.GDBtnTabPanelObjects1.length = 0;
gdjs.CharacterMenuCode.GDBtnTabPanelObjects2.length = 0;
gdjs.CharacterMenuCode.GDBtnTabPanelObjects3.length = 0;
gdjs.CharacterMenuCode.GDPanelStandardObjects1.length = 0;
gdjs.CharacterMenuCode.GDPanelStandardObjects2.length = 0;
gdjs.CharacterMenuCode.GDPanelStandardObjects3.length = 0;
gdjs.CharacterMenuCode.GDPanelWideObjects1.length = 0;
gdjs.CharacterMenuCode.GDPanelWideObjects2.length = 0;
gdjs.CharacterMenuCode.GDPanelWideObjects3.length = 0;
gdjs.CharacterMenuCode.GDPanelStripObjects1.length = 0;
gdjs.CharacterMenuCode.GDPanelStripObjects2.length = 0;
gdjs.CharacterMenuCode.GDPanelStripObjects3.length = 0;

gdjs.CharacterMenuCode.eventsList3(runtimeScene);
gdjs.CharacterMenuCode.GDTitleTextObjects1.length = 0;
gdjs.CharacterMenuCode.GDTitleTextObjects2.length = 0;
gdjs.CharacterMenuCode.GDTitleTextObjects3.length = 0;
gdjs.CharacterMenuCode.GDBtnBackObjects1.length = 0;
gdjs.CharacterMenuCode.GDBtnBackObjects2.length = 0;
gdjs.CharacterMenuCode.GDBtnBackObjects3.length = 0;
gdjs.CharacterMenuCode.GDBtnExploreObjects1.length = 0;
gdjs.CharacterMenuCode.GDBtnExploreObjects2.length = 0;
gdjs.CharacterMenuCode.GDBtnExploreObjects3.length = 0;
gdjs.CharacterMenuCode.GDBtnSkillsObjects1.length = 0;
gdjs.CharacterMenuCode.GDBtnSkillsObjects2.length = 0;
gdjs.CharacterMenuCode.GDBtnSkillsObjects3.length = 0;
gdjs.CharacterMenuCode.GDBtnAFKObjects1.length = 0;
gdjs.CharacterMenuCode.GDBtnAFKObjects2.length = 0;
gdjs.CharacterMenuCode.GDBtnAFKObjects3.length = 0;
gdjs.CharacterMenuCode.GDBtnInsightObjects1.length = 0;
gdjs.CharacterMenuCode.GDBtnInsightObjects2.length = 0;
gdjs.CharacterMenuCode.GDBtnInsightObjects3.length = 0;
gdjs.CharacterMenuCode.GDBtnAlmanacObjects1.length = 0;
gdjs.CharacterMenuCode.GDBtnAlmanacObjects2.length = 0;
gdjs.CharacterMenuCode.GDBtnAlmanacObjects3.length = 0;
gdjs.CharacterMenuCode.GDMenuBgObjects1.length = 0;
gdjs.CharacterMenuCode.GDMenuBgObjects2.length = 0;
gdjs.CharacterMenuCode.GDMenuBgObjects3.length = 0;
gdjs.CharacterMenuCode.GDMenuDimObjects1.length = 0;
gdjs.CharacterMenuCode.GDMenuDimObjects2.length = 0;
gdjs.CharacterMenuCode.GDMenuDimObjects3.length = 0;
gdjs.CharacterMenuCode.GDlong_9595buttonObjects1.length = 0;
gdjs.CharacterMenuCode.GDlong_9595buttonObjects2.length = 0;
gdjs.CharacterMenuCode.GDlong_9595buttonObjects3.length = 0;
gdjs.CharacterMenuCode.GDshort_9595buttonObjects1.length = 0;
gdjs.CharacterMenuCode.GDshort_9595buttonObjects2.length = 0;
gdjs.CharacterMenuCode.GDshort_9595buttonObjects3.length = 0;
gdjs.CharacterMenuCode.GDBtnTabPanelObjects1.length = 0;
gdjs.CharacterMenuCode.GDBtnTabPanelObjects2.length = 0;
gdjs.CharacterMenuCode.GDBtnTabPanelObjects3.length = 0;
gdjs.CharacterMenuCode.GDPanelStandardObjects1.length = 0;
gdjs.CharacterMenuCode.GDPanelStandardObjects2.length = 0;
gdjs.CharacterMenuCode.GDPanelStandardObjects3.length = 0;
gdjs.CharacterMenuCode.GDPanelWideObjects1.length = 0;
gdjs.CharacterMenuCode.GDPanelWideObjects2.length = 0;
gdjs.CharacterMenuCode.GDPanelWideObjects3.length = 0;
gdjs.CharacterMenuCode.GDPanelStripObjects1.length = 0;
gdjs.CharacterMenuCode.GDPanelStripObjects2.length = 0;
gdjs.CharacterMenuCode.GDPanelStripObjects3.length = 0;


return;

}

gdjs['CharacterMenuCode'] = gdjs.CharacterMenuCode;
