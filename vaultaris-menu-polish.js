// Shared music preference and responsive Settings presentation.
(function () {
  const key = 'vaultaris.music.enabled';
  let enabled = true;
  try { enabled = localStorage.getItem(key) !== 'off'; } catch (_) {}
  let menuScene = null;
  function retryMenuOnGesture() {
    if (!enabled || !menuScene) return;
    const game = menuScene.getGame();
    if (game.getSceneStack().getCurrentScene() !== menuScene) return;
    const mode = game.getVariablesForExtension('VaultarisMusic').getFromIndex(1).getAsString();
    if (mode !== 'MENU') return;
    const sound = game.getSoundManager().getMusicOnChannel(10);
    if (sound && (!sound.isLoaded() || sound.playing())) return;
    game.getSoundManager().playMusicOnChannel('BGM_Menu',10,true,100,1);
    VaultarisAudio.menuStarted(menuScene);
  }
  for (const event of ['pointerdown', 'pointerup', 'keydown', 'touchend'])
    window.addEventListener(event, retryMenuOnGesture, {passive:true});
  globalThis.VaultarisAudio = {
    noteMenu(scene) { menuScene = scene; },
    menuStarted(scene) {
      const manager=scene.getGame().getSoundManager(), sound=manager.getMusicOnChannel(10);
      if(!sound)return;
      const restoreVolume=()=>{
        if(enabled && manager.getMusicOnChannel(10)===sound){
          sound._howl.volume(1);
          sound.setVolume(1);
        }
      };
      restoreVolume();
      // HTML5 music can finish loading after the initial volume is set.
      sound._howl.once('play',()=>setTimeout(restoreVolume,0));
    },
    enabled: () => enabled,
    setEnabled(scene, value) {
      enabled = !!value;
      try { localStorage.setItem(key, enabled ? 'on' : 'off'); } catch (_) {}
      for (const channel of [10, 11, 12]) {
        gdjs.evtTools.sound.stopMusicOnChannel(scene, channel);
      }
      scene.getGame().getVariablesForExtension('VaultarisMusic').getFromIndex(1).setString('');
      if (enabled) gdjs.evtsExt__VaultarisMusic__RequestMenuMusic.func(scene, null);
    }
  };
  globalThis.VaultarisSettings = {
    update(scene) {
      const ui = scene.getLayer('UI'), W = ui.getCameraWidth(), H = ui.getCameraHeight();
      const L = ui.getCameraX() - W / 2, T = ui.getCameraY() - H / 2;
      const O = n => scene.getObjects(n)[0];
      const state = scene.__vaSettings || (scene.__vaSettings = { down: false });
      const create = (name, z) => {
        const o = scene.createObject(name);
        o.setLayer('UI'); o.setZOrder(z); return o;
      };
      if (!state.panel) {
        state.panel = create('PanelWide', 1);
        state.music = create('long_button', 5);
        state.musicLabel = create('TitleText', 10);
        state.help = create('TitleText', 10);
        state.backPanel = create('PanelStandard', 5);
      }
      const panelW = Math.min(1100, W - 32), x = L + (W - panelW) / 2;
      const panelY = T + Math.max(76, Math.round(H * .16));
      const panelH = Math.min(360, T + H - panelY - 16);
      const pad = Math.min(28, Math.floor(panelW * .05));
      const bx = x + pad, bw = panelW - pad * 2, bh = 54;
      const musicY = panelY + 68, ry = musicY + bh + 54;
      const panel = (o, xx, yy, w, h) => {
        if (!o) return;
        o.setPosition(xx, yy); o.setSize(w, h);
      };
      const label = (o, text, xx, yy, w, size, color, align = 'center') => {
        if (!o) return;
        o.setLayer('UI'); o.setZOrder(10); o.setScale(1);
        o.setWrapping(true); o.setWrappingWidth(w); o.setTextAlignment(align);
        o.setVerticalTextAlignment('top'); o.setCharacterSize(size); o.setColor(color);
        o.getBehavior('Text').setText(text); o.setPosition(xx, yy); o.hide(false);
      };
      panel(state.panel, x, panelY, panelW, panelH);
      panel(state.music, bx, musicY, bw, bh);
      state.music.setColor(VaultarisAudio.enabled() ? '255;255;255' : '170;180;190');
      label(state.musicLabel, 'Music  •  ' + (VaultarisAudio.enabled() ? 'On' : 'Off'), bx, musicY + 12, bw, 26, '235;220;174');
      globalThis.VaultarisButtonAudit?.fit(state.musicLabel,state.music);
      label(state.help, 'Music controls background tracks. Sound effects remain enabled.', bx, musicY + bh + 5, bw, 18, '190;209;214', 'left');
      const title = O('TitleText');
      label(title, 'Settings', x, panelY + 18, panelW, 32, '235;205;130');
      const back = O('BtnBack');
      label(back, '< Back', L + 12, T + 20, 140, 24, '243;243;243');
      const reset = O('BtnResetTutorial');
      label(reset, 'Reset Tutorial', bx, ry + 12, bw, 26, '235;220;174');
      const target = t => [...scene.getObjects('long_button'), ...scene.getObjects('short_button')]
        .find(o => o !== state.music && o.getVariables().get('Target').getAsString() === t);
      const backPanel = target('Back'), resetPanel = target('BtnResetTutorial');
      panel(state.backPanel, L + 12, T + 12, 140, 44);
      for (const o of [...scene.getObjects('long_button'), ...scene.getObjects('short_button')]) {
        if (o === state.music) continue;
        const t = o.getVariables().get('Target').getAsString();
        if (t === 'BtnResetTutorial') o.hide(false);
        else if (t !== 'TutResetConfirm' && t !== 'TutResetCancel') o.hide(true);
      }
      if (resetPanel) { panel(resetPanel, bx, ry, bw, bh); resetPanel.setZOrder(5); }
      const prompt = O('ResetTutPromptText'), confirm = O('BtnResetTutConfirm'), cancel = O('BtnResetTutCancel');
      // Keep the existing reset confirmation and its event targets.
      if (prompt && !prompt.isHidden()) {
        const cy = Math.min(ry + bh + 8, T + H - 88), half = (bw - 8) / 2;
        label(prompt, 'Reset tutorial progress?', bx, cy, bw, 20, '235;205;130');
        label(confirm, 'Confirm', bx, cy + 33, half, 20, '243;243;243');
        label(cancel, 'Cancel', bx + half + 8, cy + 33, half, 20, '243;243;243');
        const a = target('TutResetConfirm'), b = target('TutResetCancel');
        if (a) { panel(a, bx, cy + 24, half, 42); a.setZOrder(5); }
        if (b) { panel(b, bx + half + 8, cy + 24, half, 42); b.setZOrder(5); }
      }
      const im = scene.getGame().getInputManager();
      let mx = im.getMouseX(), my = im.getMouseY(), down = im.isMouseButtonPressed(0);
      const touches = (im.getAllTouchIdentifiers() || []).filter(id => id !== 1);
      if (touches.length) { mx = im.getTouchX(touches[0]); my = im.getTouchY(touches[0]); down = true; }
      const p = [mx, my]; ui.convertCoords(mx, my, 0, p);
      const inside = p[0] >= bx && p[0] <= bx + bw && p[1] >= musicY && p[1] <= musicY + bh;
      if (down && !state.down) state.armed = inside;
      if (!down && state.down && state.armed && inside) VaultarisAudio.setEnabled(scene, !VaultarisAudio.enabled());
      state.down = down;
    }
  };
})();
