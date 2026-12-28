// Read-only diagnostics for the isolated playtest page.
const hud = document.createElement('pre');
Object.assign(hud.style, {position:'fixed',top:'0',left:'0',zIndex:'99999',
  pointerEvents:'none',background:'#111d',color:'#aff',font:'14px monospace',margin:'0',padding:'8px'});
document.body.appendChild(hud);
let last = '';
document.addEventListener('pointerdown', e => { last = `DOM ${e.clientX},${e.clientY}`; });
setInterval(() => {
  const game=window.__vaultarisGame, s=game?.getSceneStack().getCurrentScene();
  if (!s) return;
  const v=s.getVariables(), im=game.getInputManager(), x=im.getMouseX(), y=im.getMouseY();
  const l=s.getLayer('UI'), pt=l?.convertCoords(x,y);
  hud.textContent=JSON.stringify({scene:s.getName(),mouse:[Math.round(x),Math.round(y)],last,
    state:v.get('BattleState').getAsString(),selected:v.get('AttackSelected').getAsString(),
    valid:[v.get('Skill1Valid').getAsBoolean(),v.get('Skill2Valid').getAsBoolean()],
    gates:['ActionCommitted','InputConsumed','PressLatched','Hz_InputLocked','CombatSettingsOpen','BossPopOpen','TutModalOpen'].filter(k=>v.get(k).getAsBoolean()),
    lastAction:s.__vaLastAction, buttons:['BtnMeleeBg','BtnRangedBg','BtnSkillBg','BtnBuffBg'].filter(n=>
      VaultarisExportUi.overButton(s.getObjects(n)[0],s,x,y))},null,1);
},200);
