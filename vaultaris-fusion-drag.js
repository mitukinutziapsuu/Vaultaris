// Layout and drop targeting for the Combine Skills timeline.
(function () {
  function schedule(vi, hero, ids) {
    if (!ids.length) return [];
    if (ids.length === 1) {
      return vi.chargeTypeOf(ids[0]) !== 'None'
        ? [{turn: 1, slots: [{id: ids[0], role: 'start'}]}, {turn: 2, slots: [{id: ids[0], role: 'release'}]}]
        : [{turn: 1, slots: [{id: ids[0], role: 'act'}]}];
    }
    const result = vi.scheduleFor(hero, ids);
    return result.ok ? result.turns : null;
  }
  function layout(vi, hero, ids, area, minTurns = 2) {
    const turns = schedule(vi, hero, ids) || [];
    const count = Math.max(minTurns, turns.length);
    const gap = 6, heading = 22;
    const row = Math.max(42, Math.min(94, Math.floor((area.h - gap) / 2)));
    const width = Math.floor((area.w - gap) / 2);
    const slots = [];
    for (let t = 0; t < count; t++) {
      const turn = turns.find(x => x.turn === t + 1);
      const actions = (turn?.slots || []).filter(s => s.role !== 'start');
      for (let col = 0; col < 2; col++) {
        const action = actions[col];
        slots.push({turn: t + 1, col, id: action?.id || '', role: action?.role || '',
          x: area.x + col * (width + gap), y: area.y + t * (row + gap) + heading - (area.scroll || 0),
          w: width, h: Math.max(18, row - heading), headingY: area.y + t * (row + gap) - (area.scroll || 0)});
      }
    }
    return slots;
  }
  function bestDrop(vi, hero, ids, id, area, x, y) {
    let best = null;
    for (let index = 0; index <= ids.length; index++) {
      const trial = ids.slice(); trial.splice(index, 0, id);
      if (!schedule(vi, hero, trial)) continue;
      const slots = layout(vi, hero, trial, area);
      // Locate the inserted occurrence in the execution order, including duplicates.
      const occurrences = trial.slice(0, index + 1).filter(v => v === id).length;
      const slot = slots.filter(s => s.id === id)[occurrences - 1];
      if (!slot) continue;
      if (slot.y < area.y || slot.y + slot.h > area.y + area.h) continue;
      const distance = Math.hypot(x - (slot.x + slot.w / 2), y - (slot.y + slot.h / 2));
      if (!best || distance < best.distance) best = {ids: trial, slot, distance};
    }
    return best;
  }
  function sprite(scene, name, id, x, y, w, h, opacity) {
    const all = scene.__vaFusionGhosts || (scene.__vaFusionGhosts = {});
    if (!all[name]) {
      const p = scene.createObject('PanelStandard');
      p.setLayer('UI'); p.setZOrder(14);
      const t = scene.createObject('TitleText');
      t.setLayer('UI'); t.setZOrder(15);
      all[name] = {p, t};
    }
    const {p,t} = all[name];
    p.hide(false); p.setPosition(x,y); p.setSize(w,h); p.setOpacity(opacity);
    t.hide(false); t.setScale(1); t.setWrapping(true); t.setWrappingWidth(w - 8);
    t.setTextAlignment('center'); t.setVerticalTextAlignment('top'); t.setCharacterSize(20);
    t.getBehavior('Text').setText(scene.getGame().__vi.defById(id)?.name || id);
    t.setPosition(x + 4, y + Math.max(0,(h - t.getHeight()) / 2)); t.setOpacity(opacity);
  }
  function hide(scene) {
    for (const g of Object.values(scene.__vaFusionGhosts || {})) { g.p.hide(true); g.t.hide(true); }
  }
  function skillCells(skill, level = 1) {
    const cells = [], add = (x,y,kind) => cells.push({x,y,kind});
    let ox = 0, oy = 0;
    const tags = skill.tags || [];
    if (tags.includes('Prop')) add(0,-1,'Prop');
    if (tags.includes('Buff') || tags.includes('Special')) add(0,0,'Buff');
    if (tags.includes('Movement')) {
      const length = skill.id === 'skill_dash' ? (level >= 2 ? 3 : 2) : 1;
      for (let n = 1; n <= length; n++) add(0,-n,'Movement');
      ox = 0; oy = -length;
    }
    if (tags.includes('Attack') || tags.includes('Control') || tags.includes('Debuff')) {
      const range = Math.max(1, skill.range || 1), tx = ox, ty = oy - range;
      const kind = tags.includes('Attack') ? 'Attack' : tags.includes('Control') ? 'Control' : 'Debuff';
      if (skill.id === 'skill_sucker_punch') {
        add(tx,ty,kind); add(tx-1,ty,kind); add(tx+1,ty,kind);
        if (level >= 3) { add(tx-1,ty-1,kind); add(tx+1,ty-1,kind); }
      } else {
        const offsets = skill.offsets?.length ? skill.offsets : [{dx:0,dy:0}];
        for (const p of offsets) add(tx + p.dx,ty + p.dy,kind);
      }
    }
    return cells;
  }
  globalThis.VaultarisFusionDrag = {schedule, layout, bestDrop, sprite, hide, skillCells};
})();
