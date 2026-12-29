gdjs.LevelsPage2Code = {};
gdjs.LevelsPage2Code.localVariables = [];
gdjs.LevelsPage2Code.idToCallbackMap = new Map();
gdjs.LevelsPage2Code.GDTitleTextObjects1= [];
gdjs.LevelsPage2Code.GDTitleTextObjects2= [];
gdjs.LevelsPage2Code.GDTitleTextObjects3= [];
gdjs.LevelsPage2Code.GDBtnBackObjects1= [];
gdjs.LevelsPage2Code.GDBtnBackObjects2= [];
gdjs.LevelsPage2Code.GDBtnBackObjects3= [];
gdjs.LevelsPage2Code.GDSlot11Objects1= [];
gdjs.LevelsPage2Code.GDSlot11Objects2= [];
gdjs.LevelsPage2Code.GDSlot11Objects3= [];
gdjs.LevelsPage2Code.GDSlot12Objects1= [];
gdjs.LevelsPage2Code.GDSlot12Objects2= [];
gdjs.LevelsPage2Code.GDSlot12Objects3= [];
gdjs.LevelsPage2Code.GDSlot13Objects1= [];
gdjs.LevelsPage2Code.GDSlot13Objects2= [];
gdjs.LevelsPage2Code.GDSlot13Objects3= [];
gdjs.LevelsPage2Code.GDSlot14Objects1= [];
gdjs.LevelsPage2Code.GDSlot14Objects2= [];
gdjs.LevelsPage2Code.GDSlot14Objects3= [];
gdjs.LevelsPage2Code.GDSlot15Objects1= [];
gdjs.LevelsPage2Code.GDSlot15Objects2= [];
gdjs.LevelsPage2Code.GDSlot15Objects3= [];
gdjs.LevelsPage2Code.GDSlot16Objects1= [];
gdjs.LevelsPage2Code.GDSlot16Objects2= [];
gdjs.LevelsPage2Code.GDSlot16Objects3= [];
gdjs.LevelsPage2Code.GDSlot17Objects1= [];
gdjs.LevelsPage2Code.GDSlot17Objects2= [];
gdjs.LevelsPage2Code.GDSlot17Objects3= [];
gdjs.LevelsPage2Code.GDSlot18Objects1= [];
gdjs.LevelsPage2Code.GDSlot18Objects2= [];
gdjs.LevelsPage2Code.GDSlot18Objects3= [];
gdjs.LevelsPage2Code.GDSlot19Objects1= [];
gdjs.LevelsPage2Code.GDSlot19Objects2= [];
gdjs.LevelsPage2Code.GDSlot19Objects3= [];
gdjs.LevelsPage2Code.GDSlot20Objects1= [];
gdjs.LevelsPage2Code.GDSlot20Objects2= [];
gdjs.LevelsPage2Code.GDSlot20Objects3= [];
gdjs.LevelsPage2Code.GDMenuBgObjects1= [];
gdjs.LevelsPage2Code.GDMenuBgObjects2= [];
gdjs.LevelsPage2Code.GDMenuBgObjects3= [];
gdjs.LevelsPage2Code.GDMenuDimObjects1= [];
gdjs.LevelsPage2Code.GDMenuDimObjects2= [];
gdjs.LevelsPage2Code.GDMenuDimObjects3= [];
gdjs.LevelsPage2Code.GDlong_9595buttonObjects1= [];
gdjs.LevelsPage2Code.GDlong_9595buttonObjects2= [];
gdjs.LevelsPage2Code.GDlong_9595buttonObjects3= [];
gdjs.LevelsPage2Code.GDshort_9595buttonObjects1= [];
gdjs.LevelsPage2Code.GDshort_9595buttonObjects2= [];
gdjs.LevelsPage2Code.GDshort_9595buttonObjects3= [];
gdjs.LevelsPage2Code.GDBtnTabPanelObjects1= [];
gdjs.LevelsPage2Code.GDBtnTabPanelObjects2= [];
gdjs.LevelsPage2Code.GDBtnTabPanelObjects3= [];
gdjs.LevelsPage2Code.GDPanelStandardObjects1= [];
gdjs.LevelsPage2Code.GDPanelStandardObjects2= [];
gdjs.LevelsPage2Code.GDPanelStandardObjects3= [];
gdjs.LevelsPage2Code.GDPanelWideObjects1= [];
gdjs.LevelsPage2Code.GDPanelWideObjects2= [];
gdjs.LevelsPage2Code.GDPanelWideObjects3= [];
gdjs.LevelsPage2Code.GDPanelStripObjects1= [];
gdjs.LevelsPage2Code.GDPanelStripObjects2= [];
gdjs.LevelsPage2Code.GDPanelStripObjects3= [];


gdjs.LevelsPage2Code.userFunc0x30954d8 = function GDJSInlineCode(runtimeScene) {
"use strict";
  const gv = runtimeScene.getGame().getVariables();
  const sv = runtimeScene.getVariables();
  const setT = (n, t) => { const o = runtimeScene.getObjects(n)[0]; if (o) { try { o.getBehavior('Text').setText(t); } catch (e) {} } };
  const setO = (n, v) => { const o = runtimeScene.getObjects(n)[0]; if (o) { try { o.setOpacity(v); } catch (e) {} } };
  setT('TitleText', 'Levels 11-20');
  setT('BtnBack', '< Back');
  const lp = gv.get('LevelProgression');
  for (let n = 11; n <= 20; n++) {
    const idx = n - 1;
    let name = 'Level ' + n;
    let unlocked = false;
    try {
      const e = lp.getChild(String(idx));
      if (e.hasChild('DisplayName')) name = e.getChild('DisplayName').getAsString();
      if (e.hasChild('IsUnlocked')) unlocked = e.getChild('IsUnlocked').getAsBoolean();
    } catch (err) {}
    setT('Slot' + n, unlocked ? name : name + ' — Locked');
    setO('Slot' + n, unlocked ? 255 : 128);
  }
  sv.get('UiInputArmed').setBoolean(false);
};
gdjs.LevelsPage2Code.eventsList0 = function(runtimeScene) {

{


gdjs.LevelsPage2Code.userFunc0x30954d8(runtimeScene);

}


};gdjs.LevelsPage2Code.mapOfGDgdjs_9546LevelsPage2Code_9546GDBtnBackObjects1Objects = Hashtable.newFrom({"BtnBack": gdjs.LevelsPage2Code.GDBtnBackObjects1});
gdjs.LevelsPage2Code.userFunc0x5af7780 = function GDJSInlineCode(runtimeScene) {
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
gdjs.LevelsPage2Code.eventsList1 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.LevelsPage2Code.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.LevelsPage2Code.GDlong_9595buttonObjects2.length;i<l;++i) {
    if ( gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].getVariableString(gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].getVariables().getFromIndex(0)) == "Slot11" ) {
        isConditionTrue_0 = true;
        gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[k] = gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i];
        ++k;
    }
}
gdjs.LevelsPage2Code.GDlong_9595buttonObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Slot11"), gdjs.LevelsPage2Code.GDSlot11Objects2);
/* Reuse gdjs.LevelsPage2Code.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.LevelsPage2Code.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].setX((( gdjs.LevelsPage2Code.GDSlot11Objects2.length === 0 ) ? 0 :gdjs.LevelsPage2Code.GDSlot11Objects2[0].getX()) + (( gdjs.LevelsPage2Code.GDSlot11Objects2.length === 0 ) ? 0 :gdjs.LevelsPage2Code.GDSlot11Objects2[0].getWidth()) / 2 - (gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].getWidth()) / 2);
}
}
{for(var i = 0, len = gdjs.LevelsPage2Code.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].setY((( gdjs.LevelsPage2Code.GDSlot11Objects2.length === 0 ) ? 0 :gdjs.LevelsPage2Code.GDSlot11Objects2[0].getY()) + (( gdjs.LevelsPage2Code.GDSlot11Objects2.length === 0 ) ? 0 :gdjs.LevelsPage2Code.GDSlot11Objects2[0].getHeight()) / 2 - (gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].getHeight()) / 2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.LevelsPage2Code.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.LevelsPage2Code.GDlong_9595buttonObjects2.length;i<l;++i) {
    if ( gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].getVariableString(gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].getVariables().getFromIndex(0)) == "Slot12" ) {
        isConditionTrue_0 = true;
        gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[k] = gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i];
        ++k;
    }
}
gdjs.LevelsPage2Code.GDlong_9595buttonObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Slot12"), gdjs.LevelsPage2Code.GDSlot12Objects2);
/* Reuse gdjs.LevelsPage2Code.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.LevelsPage2Code.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].setX((( gdjs.LevelsPage2Code.GDSlot12Objects2.length === 0 ) ? 0 :gdjs.LevelsPage2Code.GDSlot12Objects2[0].getX()) + (( gdjs.LevelsPage2Code.GDSlot12Objects2.length === 0 ) ? 0 :gdjs.LevelsPage2Code.GDSlot12Objects2[0].getWidth()) / 2 - (gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].getWidth()) / 2);
}
}
{for(var i = 0, len = gdjs.LevelsPage2Code.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].setY((( gdjs.LevelsPage2Code.GDSlot12Objects2.length === 0 ) ? 0 :gdjs.LevelsPage2Code.GDSlot12Objects2[0].getY()) + (( gdjs.LevelsPage2Code.GDSlot12Objects2.length === 0 ) ? 0 :gdjs.LevelsPage2Code.GDSlot12Objects2[0].getHeight()) / 2 - (gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].getHeight()) / 2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.LevelsPage2Code.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.LevelsPage2Code.GDlong_9595buttonObjects2.length;i<l;++i) {
    if ( gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].getVariableString(gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].getVariables().getFromIndex(0)) == "Slot13" ) {
        isConditionTrue_0 = true;
        gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[k] = gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i];
        ++k;
    }
}
gdjs.LevelsPage2Code.GDlong_9595buttonObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Slot13"), gdjs.LevelsPage2Code.GDSlot13Objects2);
/* Reuse gdjs.LevelsPage2Code.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.LevelsPage2Code.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].setX((( gdjs.LevelsPage2Code.GDSlot13Objects2.length === 0 ) ? 0 :gdjs.LevelsPage2Code.GDSlot13Objects2[0].getX()) + (( gdjs.LevelsPage2Code.GDSlot13Objects2.length === 0 ) ? 0 :gdjs.LevelsPage2Code.GDSlot13Objects2[0].getWidth()) / 2 - (gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].getWidth()) / 2);
}
}
{for(var i = 0, len = gdjs.LevelsPage2Code.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].setY((( gdjs.LevelsPage2Code.GDSlot13Objects2.length === 0 ) ? 0 :gdjs.LevelsPage2Code.GDSlot13Objects2[0].getY()) + (( gdjs.LevelsPage2Code.GDSlot13Objects2.length === 0 ) ? 0 :gdjs.LevelsPage2Code.GDSlot13Objects2[0].getHeight()) / 2 - (gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].getHeight()) / 2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.LevelsPage2Code.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.LevelsPage2Code.GDlong_9595buttonObjects2.length;i<l;++i) {
    if ( gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].getVariableString(gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].getVariables().getFromIndex(0)) == "Slot14" ) {
        isConditionTrue_0 = true;
        gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[k] = gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i];
        ++k;
    }
}
gdjs.LevelsPage2Code.GDlong_9595buttonObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Slot14"), gdjs.LevelsPage2Code.GDSlot14Objects2);
/* Reuse gdjs.LevelsPage2Code.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.LevelsPage2Code.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].setX((( gdjs.LevelsPage2Code.GDSlot14Objects2.length === 0 ) ? 0 :gdjs.LevelsPage2Code.GDSlot14Objects2[0].getX()) + (( gdjs.LevelsPage2Code.GDSlot14Objects2.length === 0 ) ? 0 :gdjs.LevelsPage2Code.GDSlot14Objects2[0].getWidth()) / 2 - (gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].getWidth()) / 2);
}
}
{for(var i = 0, len = gdjs.LevelsPage2Code.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].setY((( gdjs.LevelsPage2Code.GDSlot14Objects2.length === 0 ) ? 0 :gdjs.LevelsPage2Code.GDSlot14Objects2[0].getY()) + (( gdjs.LevelsPage2Code.GDSlot14Objects2.length === 0 ) ? 0 :gdjs.LevelsPage2Code.GDSlot14Objects2[0].getHeight()) / 2 - (gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].getHeight()) / 2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.LevelsPage2Code.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.LevelsPage2Code.GDlong_9595buttonObjects2.length;i<l;++i) {
    if ( gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].getVariableString(gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].getVariables().getFromIndex(0)) == "Slot15" ) {
        isConditionTrue_0 = true;
        gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[k] = gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i];
        ++k;
    }
}
gdjs.LevelsPage2Code.GDlong_9595buttonObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Slot15"), gdjs.LevelsPage2Code.GDSlot15Objects2);
/* Reuse gdjs.LevelsPage2Code.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.LevelsPage2Code.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].setX((( gdjs.LevelsPage2Code.GDSlot15Objects2.length === 0 ) ? 0 :gdjs.LevelsPage2Code.GDSlot15Objects2[0].getX()) + (( gdjs.LevelsPage2Code.GDSlot15Objects2.length === 0 ) ? 0 :gdjs.LevelsPage2Code.GDSlot15Objects2[0].getWidth()) / 2 - (gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].getWidth()) / 2);
}
}
{for(var i = 0, len = gdjs.LevelsPage2Code.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].setY((( gdjs.LevelsPage2Code.GDSlot15Objects2.length === 0 ) ? 0 :gdjs.LevelsPage2Code.GDSlot15Objects2[0].getY()) + (( gdjs.LevelsPage2Code.GDSlot15Objects2.length === 0 ) ? 0 :gdjs.LevelsPage2Code.GDSlot15Objects2[0].getHeight()) / 2 - (gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].getHeight()) / 2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.LevelsPage2Code.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.LevelsPage2Code.GDlong_9595buttonObjects2.length;i<l;++i) {
    if ( gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].getVariableString(gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].getVariables().getFromIndex(0)) == "Slot16" ) {
        isConditionTrue_0 = true;
        gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[k] = gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i];
        ++k;
    }
}
gdjs.LevelsPage2Code.GDlong_9595buttonObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Slot16"), gdjs.LevelsPage2Code.GDSlot16Objects2);
/* Reuse gdjs.LevelsPage2Code.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.LevelsPage2Code.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].setX((( gdjs.LevelsPage2Code.GDSlot16Objects2.length === 0 ) ? 0 :gdjs.LevelsPage2Code.GDSlot16Objects2[0].getX()) + (( gdjs.LevelsPage2Code.GDSlot16Objects2.length === 0 ) ? 0 :gdjs.LevelsPage2Code.GDSlot16Objects2[0].getWidth()) / 2 - (gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].getWidth()) / 2);
}
}
{for(var i = 0, len = gdjs.LevelsPage2Code.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].setY((( gdjs.LevelsPage2Code.GDSlot16Objects2.length === 0 ) ? 0 :gdjs.LevelsPage2Code.GDSlot16Objects2[0].getY()) + (( gdjs.LevelsPage2Code.GDSlot16Objects2.length === 0 ) ? 0 :gdjs.LevelsPage2Code.GDSlot16Objects2[0].getHeight()) / 2 - (gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].getHeight()) / 2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.LevelsPage2Code.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.LevelsPage2Code.GDlong_9595buttonObjects2.length;i<l;++i) {
    if ( gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].getVariableString(gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].getVariables().getFromIndex(0)) == "Slot17" ) {
        isConditionTrue_0 = true;
        gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[k] = gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i];
        ++k;
    }
}
gdjs.LevelsPage2Code.GDlong_9595buttonObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Slot17"), gdjs.LevelsPage2Code.GDSlot17Objects2);
/* Reuse gdjs.LevelsPage2Code.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.LevelsPage2Code.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].setX((( gdjs.LevelsPage2Code.GDSlot17Objects2.length === 0 ) ? 0 :gdjs.LevelsPage2Code.GDSlot17Objects2[0].getX()) + (( gdjs.LevelsPage2Code.GDSlot17Objects2.length === 0 ) ? 0 :gdjs.LevelsPage2Code.GDSlot17Objects2[0].getWidth()) / 2 - (gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].getWidth()) / 2);
}
}
{for(var i = 0, len = gdjs.LevelsPage2Code.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].setY((( gdjs.LevelsPage2Code.GDSlot17Objects2.length === 0 ) ? 0 :gdjs.LevelsPage2Code.GDSlot17Objects2[0].getY()) + (( gdjs.LevelsPage2Code.GDSlot17Objects2.length === 0 ) ? 0 :gdjs.LevelsPage2Code.GDSlot17Objects2[0].getHeight()) / 2 - (gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].getHeight()) / 2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.LevelsPage2Code.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.LevelsPage2Code.GDlong_9595buttonObjects2.length;i<l;++i) {
    if ( gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].getVariableString(gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].getVariables().getFromIndex(0)) == "Slot18" ) {
        isConditionTrue_0 = true;
        gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[k] = gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i];
        ++k;
    }
}
gdjs.LevelsPage2Code.GDlong_9595buttonObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Slot18"), gdjs.LevelsPage2Code.GDSlot18Objects2);
/* Reuse gdjs.LevelsPage2Code.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.LevelsPage2Code.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].setX((( gdjs.LevelsPage2Code.GDSlot18Objects2.length === 0 ) ? 0 :gdjs.LevelsPage2Code.GDSlot18Objects2[0].getX()) + (( gdjs.LevelsPage2Code.GDSlot18Objects2.length === 0 ) ? 0 :gdjs.LevelsPage2Code.GDSlot18Objects2[0].getWidth()) / 2 - (gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].getWidth()) / 2);
}
}
{for(var i = 0, len = gdjs.LevelsPage2Code.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].setY((( gdjs.LevelsPage2Code.GDSlot18Objects2.length === 0 ) ? 0 :gdjs.LevelsPage2Code.GDSlot18Objects2[0].getY()) + (( gdjs.LevelsPage2Code.GDSlot18Objects2.length === 0 ) ? 0 :gdjs.LevelsPage2Code.GDSlot18Objects2[0].getHeight()) / 2 - (gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].getHeight()) / 2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.LevelsPage2Code.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.LevelsPage2Code.GDlong_9595buttonObjects2.length;i<l;++i) {
    if ( gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].getVariableString(gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].getVariables().getFromIndex(0)) == "Slot19" ) {
        isConditionTrue_0 = true;
        gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[k] = gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i];
        ++k;
    }
}
gdjs.LevelsPage2Code.GDlong_9595buttonObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Slot19"), gdjs.LevelsPage2Code.GDSlot19Objects2);
/* Reuse gdjs.LevelsPage2Code.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.LevelsPage2Code.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].setX((( gdjs.LevelsPage2Code.GDSlot19Objects2.length === 0 ) ? 0 :gdjs.LevelsPage2Code.GDSlot19Objects2[0].getX()) + (( gdjs.LevelsPage2Code.GDSlot19Objects2.length === 0 ) ? 0 :gdjs.LevelsPage2Code.GDSlot19Objects2[0].getWidth()) / 2 - (gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].getWidth()) / 2);
}
}
{for(var i = 0, len = gdjs.LevelsPage2Code.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].setY((( gdjs.LevelsPage2Code.GDSlot19Objects2.length === 0 ) ? 0 :gdjs.LevelsPage2Code.GDSlot19Objects2[0].getY()) + (( gdjs.LevelsPage2Code.GDSlot19Objects2.length === 0 ) ? 0 :gdjs.LevelsPage2Code.GDSlot19Objects2[0].getHeight()) / 2 - (gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].getHeight()) / 2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.LevelsPage2Code.GDlong_9595buttonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.LevelsPage2Code.GDlong_9595buttonObjects2.length;i<l;++i) {
    if ( gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].getVariableString(gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].getVariables().getFromIndex(0)) == "Slot20" ) {
        isConditionTrue_0 = true;
        gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[k] = gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i];
        ++k;
    }
}
gdjs.LevelsPage2Code.GDlong_9595buttonObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Slot20"), gdjs.LevelsPage2Code.GDSlot20Objects2);
/* Reuse gdjs.LevelsPage2Code.GDlong_9595buttonObjects2 */
{for(var i = 0, len = gdjs.LevelsPage2Code.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].setX((( gdjs.LevelsPage2Code.GDSlot20Objects2.length === 0 ) ? 0 :gdjs.LevelsPage2Code.GDSlot20Objects2[0].getX()) + (( gdjs.LevelsPage2Code.GDSlot20Objects2.length === 0 ) ? 0 :gdjs.LevelsPage2Code.GDSlot20Objects2[0].getWidth()) / 2 - (gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].getWidth()) / 2);
}
}
{for(var i = 0, len = gdjs.LevelsPage2Code.GDlong_9595buttonObjects2.length ;i < len;++i) {
    gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].setY((( gdjs.LevelsPage2Code.GDSlot20Objects2.length === 0 ) ? 0 :gdjs.LevelsPage2Code.GDSlot20Objects2[0].getY()) + (( gdjs.LevelsPage2Code.GDSlot20Objects2.length === 0 ) ? 0 :gdjs.LevelsPage2Code.GDSlot20Objects2[0].getHeight()) / 2 - (gdjs.LevelsPage2Code.GDlong_9595buttonObjects2[i].getHeight()) / 2);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("long_button"), gdjs.LevelsPage2Code.GDlong_9595buttonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.LevelsPage2Code.GDlong_9595buttonObjects1.length;i<l;++i) {
    if ( gdjs.LevelsPage2Code.GDlong_9595buttonObjects1[i].getVariableString(gdjs.LevelsPage2Code.GDlong_9595buttonObjects1[i].getVariables().getFromIndex(0)) == "BtnBack" ) {
        isConditionTrue_0 = true;
        gdjs.LevelsPage2Code.GDlong_9595buttonObjects1[k] = gdjs.LevelsPage2Code.GDlong_9595buttonObjects1[i];
        ++k;
    }
}
gdjs.LevelsPage2Code.GDlong_9595buttonObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BtnBack"), gdjs.LevelsPage2Code.GDBtnBackObjects1);
/* Reuse gdjs.LevelsPage2Code.GDlong_9595buttonObjects1 */
{for(var i = 0, len = gdjs.LevelsPage2Code.GDlong_9595buttonObjects1.length ;i < len;++i) {
    gdjs.LevelsPage2Code.GDlong_9595buttonObjects1[i].setX((( gdjs.LevelsPage2Code.GDBtnBackObjects1.length === 0 ) ? 0 :gdjs.LevelsPage2Code.GDBtnBackObjects1[0].getX()) + (( gdjs.LevelsPage2Code.GDBtnBackObjects1.length === 0 ) ? 0 :gdjs.LevelsPage2Code.GDBtnBackObjects1[0].getWidth()) / 2 - (gdjs.LevelsPage2Code.GDlong_9595buttonObjects1[i].getWidth()) / 2);
}
}
{for(var i = 0, len = gdjs.LevelsPage2Code.GDlong_9595buttonObjects1.length ;i < len;++i) {
    gdjs.LevelsPage2Code.GDlong_9595buttonObjects1[i].setY((( gdjs.LevelsPage2Code.GDBtnBackObjects1.length === 0 ) ? 0 :gdjs.LevelsPage2Code.GDBtnBackObjects1[0].getY()) - (gdjs.LevelsPage2Code.GDlong_9595buttonObjects1[i].getHeight()) / 2);
}
}
}

}


};gdjs.LevelsPage2Code.userFunc0x3946360 = function GDJSInlineCode(runtimeScene) {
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
gdjs.LevelsPage2Code.eventsList2 = function(runtimeScene) {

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


gdjs.LevelsPage2Code.userFunc0x3946360(runtimeScene);

}


};gdjs.LevelsPage2Code.mapOfGDgdjs_9546LevelsPage2Code_9546GDSlot11Objects1Objects = Hashtable.newFrom({"Slot11": gdjs.LevelsPage2Code.GDSlot11Objects1});
gdjs.LevelsPage2Code.mapOfGDgdjs_9546LevelsPage2Code_9546GDSlot12Objects1Objects = Hashtable.newFrom({"Slot12": gdjs.LevelsPage2Code.GDSlot12Objects1});
gdjs.LevelsPage2Code.mapOfGDgdjs_9546LevelsPage2Code_9546GDSlot13Objects1Objects = Hashtable.newFrom({"Slot13": gdjs.LevelsPage2Code.GDSlot13Objects1});
gdjs.LevelsPage2Code.mapOfGDgdjs_9546LevelsPage2Code_9546GDSlot14Objects1Objects = Hashtable.newFrom({"Slot14": gdjs.LevelsPage2Code.GDSlot14Objects1});
gdjs.LevelsPage2Code.mapOfGDgdjs_9546LevelsPage2Code_9546GDSlot15Objects1Objects = Hashtable.newFrom({"Slot15": gdjs.LevelsPage2Code.GDSlot15Objects1});
gdjs.LevelsPage2Code.mapOfGDgdjs_9546LevelsPage2Code_9546GDSlot16Objects1Objects = Hashtable.newFrom({"Slot16": gdjs.LevelsPage2Code.GDSlot16Objects1});
gdjs.LevelsPage2Code.mapOfGDgdjs_9546LevelsPage2Code_9546GDSlot17Objects1Objects = Hashtable.newFrom({"Slot17": gdjs.LevelsPage2Code.GDSlot17Objects1});
gdjs.LevelsPage2Code.mapOfGDgdjs_9546LevelsPage2Code_9546GDSlot18Objects1Objects = Hashtable.newFrom({"Slot18": gdjs.LevelsPage2Code.GDSlot18Objects1});
gdjs.LevelsPage2Code.mapOfGDgdjs_9546LevelsPage2Code_9546GDSlot19Objects1Objects = Hashtable.newFrom({"Slot19": gdjs.LevelsPage2Code.GDSlot19Objects1});
gdjs.LevelsPage2Code.mapOfGDgdjs_9546LevelsPage2Code_9546GDSlot20Objects1Objects = Hashtable.newFrom({"Slot20": gdjs.LevelsPage2Code.GDSlot20Objects1});
gdjs.LevelsPage2Code.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {

{ //Subevents
gdjs.LevelsPage2Code.eventsList0(runtimeScene);} //End of subevents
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

gdjs.copyArray(runtimeScene.getObjects("BtnBack"), gdjs.LevelsPage2Code.GDBtnBackObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.LevelsPage2Code.mapOfGDgdjs_9546LevelsPage2Code_9546GDBtnBackObjects1Objects, runtimeScene, true, false, true);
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


gdjs.LevelsPage2Code.userFunc0x5af7780(runtimeScene);

}


{


gdjs.LevelsPage2Code.eventsList1(runtimeScene);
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


gdjs.LevelsPage2Code.eventsList2(runtimeScene);
}


{

gdjs.copyArray(runtimeScene.getObjects("Slot11"), gdjs.LevelsPage2Code.GDSlot11Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.LevelsPage2Code.mapOfGDgdjs_9546LevelsPage2Code_9546GDSlot11Objects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(101).getChild(10).getChild("IsUnlocked").getAsBoolean();
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(101).getChild(10).getChild("HasBeenStarted").setBoolean(true);
}
{runtimeScene.getGame().getVariables().getFromIndex(100).setString("level_11");
}
{runtimeScene.getGame().getVariables().getFromIndex(99).setString(runtimeScene.getGame().getVariables().getFromIndex(97).getChild(10).getAsString());
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Adventure", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Slot12"), gdjs.LevelsPage2Code.GDSlot12Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.LevelsPage2Code.mapOfGDgdjs_9546LevelsPage2Code_9546GDSlot12Objects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(101).getChild(11).getChild("IsUnlocked").getAsBoolean();
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(101).getChild(11).getChild("HasBeenStarted").setBoolean(true);
}
{runtimeScene.getGame().getVariables().getFromIndex(100).setString("level_12");
}
{runtimeScene.getGame().getVariables().getFromIndex(99).setString(runtimeScene.getGame().getVariables().getFromIndex(97).getChild(11).getAsString());
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Adventure", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Slot13"), gdjs.LevelsPage2Code.GDSlot13Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.LevelsPage2Code.mapOfGDgdjs_9546LevelsPage2Code_9546GDSlot13Objects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(101).getChild(12).getChild("IsUnlocked").getAsBoolean();
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(101).getChild(12).getChild("HasBeenStarted").setBoolean(true);
}
{runtimeScene.getGame().getVariables().getFromIndex(100).setString("level_13");
}
{runtimeScene.getGame().getVariables().getFromIndex(99).setString(runtimeScene.getGame().getVariables().getFromIndex(97).getChild(12).getAsString());
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Adventure", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Slot14"), gdjs.LevelsPage2Code.GDSlot14Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.LevelsPage2Code.mapOfGDgdjs_9546LevelsPage2Code_9546GDSlot14Objects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(101).getChild(13).getChild("IsUnlocked").getAsBoolean();
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(101).getChild(13).getChild("HasBeenStarted").setBoolean(true);
}
{runtimeScene.getGame().getVariables().getFromIndex(100).setString("level_14");
}
{runtimeScene.getGame().getVariables().getFromIndex(99).setString(runtimeScene.getGame().getVariables().getFromIndex(97).getChild(13).getAsString());
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Adventure", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Slot15"), gdjs.LevelsPage2Code.GDSlot15Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.LevelsPage2Code.mapOfGDgdjs_9546LevelsPage2Code_9546GDSlot15Objects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(101).getChild(14).getChild("IsUnlocked").getAsBoolean();
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(101).getChild(14).getChild("HasBeenStarted").setBoolean(true);
}
{runtimeScene.getGame().getVariables().getFromIndex(100).setString("level_15");
}
{runtimeScene.getGame().getVariables().getFromIndex(99).setString(runtimeScene.getGame().getVariables().getFromIndex(97).getChild(14).getAsString());
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Adventure", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Slot16"), gdjs.LevelsPage2Code.GDSlot16Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.LevelsPage2Code.mapOfGDgdjs_9546LevelsPage2Code_9546GDSlot16Objects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(101).getChild(15).getChild("IsUnlocked").getAsBoolean();
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(101).getChild(15).getChild("HasBeenStarted").setBoolean(true);
}
{runtimeScene.getGame().getVariables().getFromIndex(100).setString("level_16");
}
{runtimeScene.getGame().getVariables().getFromIndex(99).setString(runtimeScene.getGame().getVariables().getFromIndex(97).getChild(15).getAsString());
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Adventure", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Slot17"), gdjs.LevelsPage2Code.GDSlot17Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.LevelsPage2Code.mapOfGDgdjs_9546LevelsPage2Code_9546GDSlot17Objects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(101).getChild(16).getChild("IsUnlocked").getAsBoolean();
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(101).getChild(16).getChild("HasBeenStarted").setBoolean(true);
}
{runtimeScene.getGame().getVariables().getFromIndex(100).setString("level_17");
}
{runtimeScene.getGame().getVariables().getFromIndex(99).setString(runtimeScene.getGame().getVariables().getFromIndex(97).getChild(16).getAsString());
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Adventure", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Slot18"), gdjs.LevelsPage2Code.GDSlot18Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.LevelsPage2Code.mapOfGDgdjs_9546LevelsPage2Code_9546GDSlot18Objects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(101).getChild(17).getChild("IsUnlocked").getAsBoolean();
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(101).getChild(17).getChild("HasBeenStarted").setBoolean(true);
}
{runtimeScene.getGame().getVariables().getFromIndex(100).setString("level_18");
}
{runtimeScene.getGame().getVariables().getFromIndex(99).setString(runtimeScene.getGame().getVariables().getFromIndex(97).getChild(17).getAsString());
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Adventure", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Slot19"), gdjs.LevelsPage2Code.GDSlot19Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.LevelsPage2Code.mapOfGDgdjs_9546LevelsPage2Code_9546GDSlot19Objects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(101).getChild(18).getChild("IsUnlocked").getAsBoolean();
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(101).getChild(18).getChild("HasBeenStarted").setBoolean(true);
}
{runtimeScene.getGame().getVariables().getFromIndex(100).setString("level_19");
}
{runtimeScene.getGame().getVariables().getFromIndex(99).setString(runtimeScene.getGame().getVariables().getFromIndex(97).getChild(18).getAsString());
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Adventure", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Slot20"), gdjs.LevelsPage2Code.GDSlot20Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.LevelsPage2Code.mapOfGDgdjs_9546LevelsPage2Code_9546GDSlot20Objects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(101).getChild(19).getChild("IsUnlocked").getAsBoolean();
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(101).getChild(19).getChild("HasBeenStarted").setBoolean(true);
}
{runtimeScene.getGame().getVariables().getFromIndex(100).setString("level_20");
}
{runtimeScene.getGame().getVariables().getFromIndex(99).setString(runtimeScene.getGame().getVariables().getFromIndex(97).getChild(19).getAsString());
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Adventure", false);
}
}

}


};

gdjs.LevelsPage2Code.func = function(runtimeScene) {
  VaultarisLevels.update(runtimeScene,2);
  return;
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.LevelsPage2Code.GDTitleTextObjects1.length = 0;
gdjs.LevelsPage2Code.GDTitleTextObjects2.length = 0;
gdjs.LevelsPage2Code.GDTitleTextObjects3.length = 0;
gdjs.LevelsPage2Code.GDBtnBackObjects1.length = 0;
gdjs.LevelsPage2Code.GDBtnBackObjects2.length = 0;
gdjs.LevelsPage2Code.GDBtnBackObjects3.length = 0;
gdjs.LevelsPage2Code.GDSlot11Objects1.length = 0;
gdjs.LevelsPage2Code.GDSlot11Objects2.length = 0;
gdjs.LevelsPage2Code.GDSlot11Objects3.length = 0;
gdjs.LevelsPage2Code.GDSlot12Objects1.length = 0;
gdjs.LevelsPage2Code.GDSlot12Objects2.length = 0;
gdjs.LevelsPage2Code.GDSlot12Objects3.length = 0;
gdjs.LevelsPage2Code.GDSlot13Objects1.length = 0;
gdjs.LevelsPage2Code.GDSlot13Objects2.length = 0;
gdjs.LevelsPage2Code.GDSlot13Objects3.length = 0;
gdjs.LevelsPage2Code.GDSlot14Objects1.length = 0;
gdjs.LevelsPage2Code.GDSlot14Objects2.length = 0;
gdjs.LevelsPage2Code.GDSlot14Objects3.length = 0;
gdjs.LevelsPage2Code.GDSlot15Objects1.length = 0;
gdjs.LevelsPage2Code.GDSlot15Objects2.length = 0;
gdjs.LevelsPage2Code.GDSlot15Objects3.length = 0;
gdjs.LevelsPage2Code.GDSlot16Objects1.length = 0;
gdjs.LevelsPage2Code.GDSlot16Objects2.length = 0;
gdjs.LevelsPage2Code.GDSlot16Objects3.length = 0;
gdjs.LevelsPage2Code.GDSlot17Objects1.length = 0;
gdjs.LevelsPage2Code.GDSlot17Objects2.length = 0;
gdjs.LevelsPage2Code.GDSlot17Objects3.length = 0;
gdjs.LevelsPage2Code.GDSlot18Objects1.length = 0;
gdjs.LevelsPage2Code.GDSlot18Objects2.length = 0;
gdjs.LevelsPage2Code.GDSlot18Objects3.length = 0;
gdjs.LevelsPage2Code.GDSlot19Objects1.length = 0;
gdjs.LevelsPage2Code.GDSlot19Objects2.length = 0;
gdjs.LevelsPage2Code.GDSlot19Objects3.length = 0;
gdjs.LevelsPage2Code.GDSlot20Objects1.length = 0;
gdjs.LevelsPage2Code.GDSlot20Objects2.length = 0;
gdjs.LevelsPage2Code.GDSlot20Objects3.length = 0;
gdjs.LevelsPage2Code.GDMenuBgObjects1.length = 0;
gdjs.LevelsPage2Code.GDMenuBgObjects2.length = 0;
gdjs.LevelsPage2Code.GDMenuBgObjects3.length = 0;
gdjs.LevelsPage2Code.GDMenuDimObjects1.length = 0;
gdjs.LevelsPage2Code.GDMenuDimObjects2.length = 0;
gdjs.LevelsPage2Code.GDMenuDimObjects3.length = 0;
gdjs.LevelsPage2Code.GDlong_9595buttonObjects1.length = 0;
gdjs.LevelsPage2Code.GDlong_9595buttonObjects2.length = 0;
gdjs.LevelsPage2Code.GDlong_9595buttonObjects3.length = 0;
gdjs.LevelsPage2Code.GDshort_9595buttonObjects1.length = 0;
gdjs.LevelsPage2Code.GDshort_9595buttonObjects2.length = 0;
gdjs.LevelsPage2Code.GDshort_9595buttonObjects3.length = 0;
gdjs.LevelsPage2Code.GDBtnTabPanelObjects1.length = 0;
gdjs.LevelsPage2Code.GDBtnTabPanelObjects2.length = 0;
gdjs.LevelsPage2Code.GDBtnTabPanelObjects3.length = 0;
gdjs.LevelsPage2Code.GDPanelStandardObjects1.length = 0;
gdjs.LevelsPage2Code.GDPanelStandardObjects2.length = 0;
gdjs.LevelsPage2Code.GDPanelStandardObjects3.length = 0;
gdjs.LevelsPage2Code.GDPanelWideObjects1.length = 0;
gdjs.LevelsPage2Code.GDPanelWideObjects2.length = 0;
gdjs.LevelsPage2Code.GDPanelWideObjects3.length = 0;
gdjs.LevelsPage2Code.GDPanelStripObjects1.length = 0;
gdjs.LevelsPage2Code.GDPanelStripObjects2.length = 0;
gdjs.LevelsPage2Code.GDPanelStripObjects3.length = 0;

gdjs.LevelsPage2Code.eventsList3(runtimeScene);
gdjs.LevelsPage2Code.GDTitleTextObjects1.length = 0;
gdjs.LevelsPage2Code.GDTitleTextObjects2.length = 0;
gdjs.LevelsPage2Code.GDTitleTextObjects3.length = 0;
gdjs.LevelsPage2Code.GDBtnBackObjects1.length = 0;
gdjs.LevelsPage2Code.GDBtnBackObjects2.length = 0;
gdjs.LevelsPage2Code.GDBtnBackObjects3.length = 0;
gdjs.LevelsPage2Code.GDSlot11Objects1.length = 0;
gdjs.LevelsPage2Code.GDSlot11Objects2.length = 0;
gdjs.LevelsPage2Code.GDSlot11Objects3.length = 0;
gdjs.LevelsPage2Code.GDSlot12Objects1.length = 0;
gdjs.LevelsPage2Code.GDSlot12Objects2.length = 0;
gdjs.LevelsPage2Code.GDSlot12Objects3.length = 0;
gdjs.LevelsPage2Code.GDSlot13Objects1.length = 0;
gdjs.LevelsPage2Code.GDSlot13Objects2.length = 0;
gdjs.LevelsPage2Code.GDSlot13Objects3.length = 0;
gdjs.LevelsPage2Code.GDSlot14Objects1.length = 0;
gdjs.LevelsPage2Code.GDSlot14Objects2.length = 0;
gdjs.LevelsPage2Code.GDSlot14Objects3.length = 0;
gdjs.LevelsPage2Code.GDSlot15Objects1.length = 0;
gdjs.LevelsPage2Code.GDSlot15Objects2.length = 0;
gdjs.LevelsPage2Code.GDSlot15Objects3.length = 0;
gdjs.LevelsPage2Code.GDSlot16Objects1.length = 0;
gdjs.LevelsPage2Code.GDSlot16Objects2.length = 0;
gdjs.LevelsPage2Code.GDSlot16Objects3.length = 0;
gdjs.LevelsPage2Code.GDSlot17Objects1.length = 0;
gdjs.LevelsPage2Code.GDSlot17Objects2.length = 0;
gdjs.LevelsPage2Code.GDSlot17Objects3.length = 0;
gdjs.LevelsPage2Code.GDSlot18Objects1.length = 0;
gdjs.LevelsPage2Code.GDSlot18Objects2.length = 0;
gdjs.LevelsPage2Code.GDSlot18Objects3.length = 0;
gdjs.LevelsPage2Code.GDSlot19Objects1.length = 0;
gdjs.LevelsPage2Code.GDSlot19Objects2.length = 0;
gdjs.LevelsPage2Code.GDSlot19Objects3.length = 0;
gdjs.LevelsPage2Code.GDSlot20Objects1.length = 0;
gdjs.LevelsPage2Code.GDSlot20Objects2.length = 0;
gdjs.LevelsPage2Code.GDSlot20Objects3.length = 0;
gdjs.LevelsPage2Code.GDMenuBgObjects1.length = 0;
gdjs.LevelsPage2Code.GDMenuBgObjects2.length = 0;
gdjs.LevelsPage2Code.GDMenuBgObjects3.length = 0;
gdjs.LevelsPage2Code.GDMenuDimObjects1.length = 0;
gdjs.LevelsPage2Code.GDMenuDimObjects2.length = 0;
gdjs.LevelsPage2Code.GDMenuDimObjects3.length = 0;
gdjs.LevelsPage2Code.GDlong_9595buttonObjects1.length = 0;
gdjs.LevelsPage2Code.GDlong_9595buttonObjects2.length = 0;
gdjs.LevelsPage2Code.GDlong_9595buttonObjects3.length = 0;
gdjs.LevelsPage2Code.GDshort_9595buttonObjects1.length = 0;
gdjs.LevelsPage2Code.GDshort_9595buttonObjects2.length = 0;
gdjs.LevelsPage2Code.GDshort_9595buttonObjects3.length = 0;
gdjs.LevelsPage2Code.GDBtnTabPanelObjects1.length = 0;
gdjs.LevelsPage2Code.GDBtnTabPanelObjects2.length = 0;
gdjs.LevelsPage2Code.GDBtnTabPanelObjects3.length = 0;
gdjs.LevelsPage2Code.GDPanelStandardObjects1.length = 0;
gdjs.LevelsPage2Code.GDPanelStandardObjects2.length = 0;
gdjs.LevelsPage2Code.GDPanelStandardObjects3.length = 0;
gdjs.LevelsPage2Code.GDPanelWideObjects1.length = 0;
gdjs.LevelsPage2Code.GDPanelWideObjects2.length = 0;
gdjs.LevelsPage2Code.GDPanelWideObjects3.length = 0;
gdjs.LevelsPage2Code.GDPanelStripObjects1.length = 0;
gdjs.LevelsPage2Code.GDPanelStripObjects2.length = 0;
gdjs.LevelsPage2Code.GDPanelStripObjects3.length = 0;


return;

}

gdjs['LevelsPage2Code'] = gdjs.LevelsPage2Code;
