globalThis.VaultarisAdventureUi = (() => {
  let bound = false;
  function bind(scene) {
    if (bound || typeof window === 'undefined') return;
    const game = scene.getGame();
    window.addEventListener('pointerup', event => {
      if (event.button !== 0 || !(event.target instanceof HTMLCanvasElement)) return;
      const s = game.getSceneStack().getCurrentScene();
      if (!s || s.getName() !== 'Adventure' || !s.__npcUiRects) return;
      const b = event.target.getBoundingClientRect();
      if (!b.width || !b.height) return;
      const x = (event.clientX - b.left) * game.getGameResolutionWidth() / b.width;
      const y = (event.clientY - b.top) * game.getGameResolutionHeight() / b.height;
      const p = s.getLayer('UI').convertCoords(x,y);
      const rects = s.__npcUiRects;
      const hit = r => r && p[0] >= r.x && p[0] <= r.x+r.w && p[1] >= r.y && p[1] <= r.y+r.h;
      if (hit(rects.next)) s.__npcUiClick = 'next';
      else if (hit(rects.talk)) s.__npcUiClick = 'talk';
    }, true);
    bound = true;
  }
  function centerText(o, text, x, y, w, h, size) {
    if (!o) return;
    const b = o.getBehavior('Text');
    b.setText(text);
    o.setCharacterSize(size);
    try { o.setTextAlignment('left'); } catch (_) {}
    // Measure the rendered text itself. Setting width on a text object can
    // scale it and leave its origin at the panel's upper left.
    o.setPosition(x + (w-o.getWidth())/2, y + (h-o.getHeight())/2);
  }
  function respawnCell(sv, gv) {
    const id = sv.get('AdvLoadedMapId').getAsString();
    const valid = key => {
      const p = String(key).split('|');
      if (p.length !== 3 || p[0] !== id || !p[1].trim() || !p[2].trim()) return null;
      const x = Number(p[1]), y = Number(p[2]);
      return Number.isInteger(x) && Number.isInteger(y) && x >= 0 && y >= 0 ? [x,y] : null;
    };
    const current = valid(gv.get('CheckpointRespawn').getAsString());
    if (current) return current;
    const activated = gv.get('CheckpointActivated');
    for (let i = activated.getChildrenCount()-1; i >= 0; i--) {
      const cell = valid(activated.getChildAt(i).getAsString());
      if (cell) return cell;
    }
    const maps = gv.get('AdventureTestMaps');
    for (let i = 0; i < maps.getChildrenCount(); i++) {
      const m = maps.getChildAt(i);
      if (m.hasChild('MapId') && m.getChild('MapId').getAsString() === id)
        return [Math.round(m.getChild('StartX').getAsNumber()), Math.round(m.getChild('StartY').getAsNumber())];
    }
    return [0,0];
  }
  return {bind, centerText, respawnCell};
})();
