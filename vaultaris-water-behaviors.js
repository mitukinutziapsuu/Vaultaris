// Almanac text for the Water Deck. Mechanics are derived from the shared battle rules.

globalThis.VaultarisWaterBehaviors = (() => {
  const titles = {
  "barnaclepup": [
    "Dockside Sniff",
    "Pup Shuffle"
  ],
  "driftcrab": [
    "Sideways Look",
    "Crab Walk"
  ],
  "netsnatcher": [
    "Net Watch",
    "Net Drop"
  ],
  "buoymimic": [
    "Suspicious Buoy",
    "Buoy Jab"
  ],
  "saltfinskipper": [
    "Lane Watch",
    "Fin Feint"
  ],
  "lanternleech": [
    "Lantern Watch",
    "Wick Drain"
  ],
  "mooringwraith": [
    "Mooring Watch",
    "Dockside Pull"
  ],
  "kelpstrangler": [
    "Kelp Watch",
    "Kelp Growth"
  ],
  "foamprowler": [
    "Foam Watch",
    "Flank Foam"
  ],
  "powdergull": [
    "Powder Watch",
    "Powder Retreat"
  ],
  "ropedancer": [
    "Rope Watch",
    "Rope Step"
  ],
  "splinterback": [
    "Plank Watch",
    "Splinter Step"
  ],
  "cargomaw": [
    "Cargo Watch",
    "Cargo Bite"
  ],
  "drownedherald": [
    "Conch Watch",
    "Tide Retreat"
  ],
  "pearlsentinel": [
    "Shrine Watch",
    "Pearl Guard"
  ],
  "reefexecutioner": [
    "Reef Watch",
    "Reef Circle"
  ],
  "wakestalker": [
    "Wake Watch",
    "Wake Shadow"
  ],
  "anchorgolem": [
    "Anchor Watch",
    "Anchor Draw"
  ],
  "tempestray": [
    "Storm Watch",
    "Ray Strafe"
  ],
  "grudgesailor": [
    "Compass Watch",
    "Heavy Step"
  ],
  "dreadhelmsman": [
    "Wheel Watch",
    "Helm Step"
  ],
  "blacktideoracle": [
    "Blacktide Watch",
    "Still Tide"
  ],
  "abysscourier": [
    "Courier Watch",
    "Delivery Step"
  ],
  "fleetdevourer": [
    "Pallet Watch",
    "Pallet Bite"
  ],
  "rusthookhermit": [
    "Hook Watch",
    "Rust Retreat"
  ],
  "tideledger": [
    "Ledger Watch",
    "Margin Step"
  ],
  "shellbastion": [
    "Bastion Watch",
    "Shell Cross"
  ],
  "bellkeepereel": [
    "Bell Watch",
    "Bell Strafe"
  ],
  "brinealchemist": [
    "Brine Watch",
    "Brine Mark"
  ],
  "admiraldrowned": [
    "Command Watch",
    "Command Fan"
  ]
};
const quips = {
  "barnaclepup": "It sniffs the dock as though you left your address on it.",
  "driftcrab": "Its travel plans are suspiciously perpendicular.",
  "netsnatcher": "It considers your escape route a suitable place for fishing gear.",
  "buoymimic": "That friendly floating marker has a remarkably unfriendly jab.",
  "saltfinskipper": "Skipping stones would be easier if the stone skipped back.",
  "lanternleech": "Your Confidence is its preferred lamp oil.",
  "mooringwraith": "Personal space is not covered by its mooring permit.",
  "kelpstrangler": "It is an enthusiastic gardener with terrible boundaries.",
  "foamprowler": "It prefers to make an entrance from the side.",
  "powdergull": "Never accept a snack from this particular bird.",
  "ropedancer": "Its footwork is excellent. Its choice of dance partner is hostile.",
  "splinterback": "Its plank rush is less carpentry than a strongly worded delivery.",
  "cargomaw": "The manifest lists teeth as fragile cargo.",
  "drownedherald": "It has an announcement. The floor may wish to object.",
  "pearlsentinel": "Pearl security takes its duties very personally.",
  "reefexecutioner": "It will happily circle back to the point.",
  "wakestalker": "It keeps a diary of where you used to be.",
  "anchorgolem": "Its idea of a warm welcome is a sudden change of address.",
  "tempestray": "A forecast of sideways movement with a chance of lightning.",
  "grudgesailor": "Heavy feelings are apparently a navigational hazard.",
  "dreadhelmsman": "It would like you to take another turn around the wheel.",
  "blacktideoracle": "Its predictions alternate between two very bad options.",
  "abysscourier": "Neither rain nor sleet nor dodging stops the delivery.",
  "fleetdevourer": "The cargo inspection includes the inspector.",
  "rusthookhermit": "It believes a retreat is merely a longer entrance.",
  "tideledger": "The ledger keeps receipts, including your footprints.",
  "shellbastion": "Its shell has strong opinions about personal space.",
  "bellkeepereel": "The bell is a warning, and somehow also the punchline.",
  "brinealchemist": "Every solution contains more salt than you expected.",
  "admiraldrowned": "Command has issued an order. The floor is taking minutes."
};

  const routineQuips = {
  "barnaclepup": "Its version of fetch involves fetching you.",
  "driftcrab": "Walking sideways is apparently a professional requirement.",
  "netsnatcher": "It is furnishing the battlefield with nets. No refunds.",
  "buoymimic": "The buoy would like to correct your assumption that it was scenery.",
  "saltfinskipper": "Its retreat has an unusually sharp punchline.",
  "lanternleech": "Please do not feed the lamp. It is already feeding on you.",
  "mooringwraith": "It has a very physical interpretation of dropping anchor.",
  "kelpstrangler": "The garden is growing. Your options are shrinking.",
  "foamprowler": "It has never heard of a straightforward entrance.",
  "powdergull": "This bird delivers the contents of the powder store personally.",
  "ropedancer": "Every step is part of a dance you did not rehearse.",
  "splinterback": "It has a point to make, and several spare splinters.",
  "cargomaw": "The cargo hold has developed an appetite.",
  "drownedherald": "The sermon is short. The tide is less considerate.",
  "pearlsentinel": "The pearl is protected by an exceptionally strict doorman.",
  "reefexecutioner": "It likes to flank its arguments with an actual blade.",
  "wakestalker": "Yesterday called. It left a mark on the floor.",
  "anchorgolem": "Its pull request is distressingly literal.",
  "tempestray": "The forecast calls for a narrow band of trouble.",
  "grudgesailor": "Its heavy remarks are aimed straight at your footing.",
  "dreadhelmsman": "The wheel turns and your luck takes a step sideways.",
  "blacktideoracle": "It has foreseen the cross. Or perhaps the diagonals.",
  "abysscourier": "Your delivery is arriving with remarkable urgency.",
  "fleetdevourer": "The cargo sweep includes anything still standing.",
  "rusthookhermit": "A retreating hermit is simply winding up.",
  "tideledger": "It records your old positions in impeccable handwriting.",
  "shellbastion": "The shell has an excellent defense and a poor sense of boundaries.",
  "bellkeepereel": "Ring the bell and the current answers in a straight line.",
  "brinealchemist": "The brine solution is bad for your eyesight and your plans.",
  "admiraldrowned": "The admiral rotates the command and expects the floor to obey."
};
  const keyOf=id=>id.replace(/^enemy_(?:sea_)?/,'');
  const seaQuips=[
    'Its borrowed shell comes with an unusually sharp deposit.',
    'The current has acquired a ribbon with opinions.',
    'It rings once. The glass has other plans.',
    'Its teeth have filed an objection in both directions.',
    'A coral garden that insists on pruning visitors.',
    'The little claw is very proud of its spring.',
    'Its anchor is a permanent solution to a temporary visitor.',
    'The lantern is bright enough to hide the hook.',
    'That patch of kelp has learned to hold a grudge.',
    'Every spine is pointing at the new arrival.',
    'It has mistaken the air above the waves for a racetrack.',
    'A sponge with a very solid argument.',
    'The blue rings are an excellent reason to keep your distance.',
    'The sand moves first. The wings follow.',
    'The vent is hot and the crab is hotter.',
    'Its shell turns a bad first impression into a second.',
    'A formal salute precedes the pointy part.',
    'The pearl comes with a closing argument.',
    'The pale arms are quite real, unfortunately.',
    'Someone should tell the lantern the wreck is over.',
    'The wake arrives a moment before the manta.',
    'The reef has grown antlers and taken offense.',
    'It rolls out the welcome with considerable momentum.',
    'A long answer to a very short question.',
    'The turtle carries its own fortress.',
    'The crystal is beautiful from a safe distance.',
    'A magnificent fan. Terrible place to stand.',
    'The water goes quiet before the bite.',
    'Its flashing comb is a warning, not a greeting.',
    'The shell has reached a very firm conclusion.'
  ];
  for(const [name,,move] of VaultarisSeaArc.creatures){
    const key=VaultarisSeaArc.slug(name);
    const i=VaultarisSeaArc.creatures.findIndex(c=>c[0]===name);
    titles[key]=[name+' Watch',VaultarisSeaCreatures.rows[i][1]];
    quips[key]=seaQuips[i];
    routineQuips[key]=seaQuips[i];
  }
  const defs = new Map((gdjs.projectData.variables.find(v=>v.name==='EnemyDefinitions')?.children||[]).map(d=>{const q=Object.fromEntries(d.children.map(c=>[c.name,c.value]));return [q.Id||q.EnemyId,q];}));
  const row = id => typeof id === 'string' && id.startsWith('enemy_') && titles[keyOf(id)] ? VaultarisWaterKits[id] : null;
  const key = (id, kind) => 'wd4|' + id + '|' + kind;
  const moves = {
    none:'remains in place', toward:'steps toward the player', away:'steps away from the player',
    awayOrToward:'steps away when adjacent, otherwise toward the player',
    lateral:'steps perpendicular to the player’s direction', strafe:'strafes perpendicular to the player’s direction',
    diagCW:'steps clockwise around the player', shadow:'moves toward a cardinal neighbor of the player’s last completed position',
    leap2:'steps away from the player'
  };
  const shapes = {
    single:'one cell directly forward', fan:'three cells forward, including the two flanking cells',
    fwdDiag:'the two forward diagonal cells', crossSelf:'the four cardinal neighbors of the enemy',
    diagSelf:'the four diagonal neighbors of the enemy', line2:'a forward line up to two clear cells',
    line3:'a forward line up to three clear cells', crossHero:'the four cardinal neighbors of the player’s position at the tell',
    plusHero:'the player’s position and its four cardinal neighbors at the tell',
    markedHero:'the player’s position at the tell', markedEmpty:'one free cell near the enemy',
    markedEmptyOrHero:'the player’s cell if directly in front, otherwise the planned destination',
    markedPair:'the player’s cell and the cell ahead of it', line3Hero:'a line up to three cells toward the player',
    hist1:'the player’s last completed position', hist2:'up to two distinct previous completed positions',
    altTide:'alternating cardinal and diagonal neighbors of the player’s position'
  };
  const shapeText=k=>VaultarisSeaCreatures.describe(k)||shapes[k]||'no cells';
  const movement = (m,n=1) => {
    if(m==='leap2') return 'steps away up to '+n+' clear cell'+(n===1?'':'s');
    const text=moves[m]||'remains in place';
    return text+(n>1 && m!=='none' && m!=='shadow'?' up to '+n+' cells':'');
  };
  const effects = k => {
    const a=[];
    if(k.prop) a.push('creates '+k.prop+' blockers for '+k.propTurns+' turn'+(k.propTurns===1?'':'s')+' on eligible empty cells');
    if(k.debuff==='conf') a.push('removes 1 Confidence from a marked occupant, to a minimum of 0');
    if(k.debuff==='spd') a.push('reduces SPD by 1 for '+(k.charge==='Heavy Footing'?2:1)+' turns');
    if(k.debuff==='agi') a.push('reduces AGI by 1 for 2 turns');
    if(k.control) a.push('can pull the marked player one cell if the destination is clear');
    if(k.shield) a.push('raises a finite 1-hit Shield, which expires after the charged action');
    return a.length?'. '+a.join('; ')+'.':'.';
  };
  function entry(id,kind,range) {
    const k=row(id); if(!k)return null;
    const t=titles[keyOf(id)], name=k.charge;
    if(kind==='secret'){
      const field=globalThis.VaultarisSeaFields?.fields[id.replace(/^enemy_/,'')];
      return field?[field.name,field.text]:null;
    }
    if(kind==='spot') return [t[0], 'Wilds: '+(defs.get(id)?.KitTrigger||'World detection activates the encounter')+'.'];
    if(kind==='routine') return [t[1], 'On a normal turn it '+movement(k.move,k.msteps||1)+'. The attack covers '+shapeText(k.shape)+
      (k.alt?'. Every third routine action uses '+shapeText(k.alt):'')+effects({...k,prop:['enemy_netsnatcher','enemy_kelpstrangler'].includes(id)?k.prop:null})];
    if(kind==='tell') return [name+' Tell','At distance '+k.trig+' or less'+(k.aligned?', on the same row or column':'')+', if the charge is available, it marks '+shapeText(k.cshape)+'. The marked cells are stored for the next turn.'];
    if(kind==='release') {
      const move=k.cmove?' Planned movement '+movement(k.cmove,k.csteps||1)+', stopping at obstacles or occupied cells.':'';
      return [name,'On release, '+(k.prop||k.debuff||k.control&&!k.attackAfter?'the marked effect resolves':'it strikes '+shapeText(k.cshape))+'.'+move+effects(k)];
    }
    if(kind==='cancel'&&k.cancel)return [name+' Cancelled','If the stored route is blocked or no valid cells remain, the charge is cancelled. The action is spent and the charge enters a 1-turn cooldown.'];
    return null;
  }
  const kinds=['spot','routine','tell','release','cancel','secret'];
  function view(id,discovered,range){
    const behaviors=[],mechanics=[];
    for(const kind of kinds){
      if(!discovered.includes(key(id,kind)))continue;
      const e=entry(id,kind,range);if(!e)continue;
      const q=quips[keyOf(id)];
      const line=kind==='spot'?q:kind==='routine'?routineQuips[keyOf(id)]:kind==='tell'?'It is making a very public appointment with '+row(id).charge+'.':kind==='release'?'The appointment for '+row(id).charge+' has regrettably begun.':kind==='secret'?'The terrain has changed its mind.':'Even '+row(id).charge+' has to check the road first.';
      behaviors.push('- '+e[0]+': '+line);
      mechanics.push(e[0]+VaultarisSeaSkillTags.label(kind==='secret'?['Special','Props']:VaultarisSeaSkillTags.creatureTags(id,kind))+': '+e[1]);
      if(kind==='routine'&&id.startsWith('enemy_sea_')){
        const skills=VaultarisSeaSkillTags.skills(id);
        for(const skill of skills.filter(s=>s.tags.length===1&&s.tags[0]==='Movement'||s.name.endsWith(' Reversal')))
          mechanics.push(skill.name+VaultarisSeaSkillTags.label(skill.tags));
      }
    }
    return {behaviors,mechanics};
  }
  return {row,key,entry,view,kinds};
})();
