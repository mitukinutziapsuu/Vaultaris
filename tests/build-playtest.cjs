// Build a local-only playtest launcher. Use localhost rather than 127.0.0.1
// so the test session has its own browser storage.
const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
let html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
html = html.replace('<head>', '<head><base href="/">');
html = html.replace("if (new URLSearchParams(location.search).has('test')) window.__vaultarisGame = game;", `
  window.__vaultarisGame = game;
  const launch = setInterval(() => {
    const scene = game.getSceneStack().getCurrentScene();
    if (!scene || scene.getName() !== 'MainMenu') return;
    clearInterval(launch);
    const g = game.getVariables();
    g.get('TutorialEnabled').setBoolean(false);
    if (new URLSearchParams(location.search).get('mode') === 'forced') {
      g.get('EquippedSkill2Id').setString('skill_sucker_punch');
      g.get('SelectedHeroId').setString('hero_bully');
    }
    if (new URLSearchParams(location.search).get('mode') === 'deck') {
      g.get('AdvMapId').setString('level_11_tutorial');
      g.get('CurrentLevelId').setString('level_11');
      game.getSceneStack().replace('Adventure', true);
      return;
    }
    const enemy = new URLSearchParams(location.search).get('enemy') || 'enemy_bear';
    g.get('SnapEnemyId').setString(enemy);
    g.get('BattleBoardCols').setNumber(3);
    g.get('BattleBoardRows').setNumber(3);
    g.get('EncounterActive').setBoolean(true);
    g.get('EncounterResult').setString('');
    game.getSceneStack().replace('Battle', true);
  }, 100);
`);
html = html.replace('</body>', '<script src="tests/playtest-debug.js"></script></body>');
fs.writeFileSync(path.join(__dirname, 'playtest.html'), html);
