/* Sea arc data. Coordinates are generated in the same tile space as the adventure. */
globalThis.VaultarisSeaArc=(()=>{
  const creatures=[
    ['Coral Hermit','fan','away','fwdDiag'],['Ribbon Eel','line2','lateral','line3'],
    ['Glass Jelly','crossSelf','none','plusHero'],['Sawtooth Reef Fish','single','toward','line3'],
    ['Fan Coral Walker','fan','toward','crossSelf'],['Armored Shrimp','single','leap2','fwdDiag'],
    ['Anchor Snail','single','none','crossHero'],['Lantern Angler','line2','away','markedHero'],
    ['Seaweed Mimic','fan','none','fan'],['Spiked Urchin','crossSelf','none','diagSelf'],
    ['Flying Fish','line2','lateral','line3'],['Sponge Golem','fan','toward','plusHero'],
    ['Blue Ring Squid','single','shadow','crossHero'],['Sand Ray','fan','diagCW','fwdDiag'],
    ['Vent Crab','crossSelf','lateral','plusHero'],['Shell Beetle','single','awayOrToward','fan'],
    ['Seahorse Duelist','line2','diagCW','line3Hero'],['Pearl Oyster Beast','fan','none','crossHero'],
    ['Ghost Octopus','diagSelf','shadow','hist2'],['Wreck Lantern','line2','lateral','markedHero'],
    ['Reef Manta','fan','lateral','line3'],['Coral Stag','single','toward','fwdDiag'],
    ['Barnacle Ball','crossSelf','awayOrToward','fan'],['Sea Snake','line2','shadow','line3Hero'],
    ['Tide Turtle','fan','toward','crossHero'],['Salt Crystal Golem','crossSelf','none','plusHero'],
    ['Lionfish','fwdDiag','lateral','fan'],['Abyss Shark','single','toward','line3'],
    ['Comb Jelly','diagSelf','away','altTide'],['Giant Clam','fan','none','markedEmpty']
  ];
  const bosses=[
    ['Great Octopus','octopus',21,'The God of Seas would like to discuss the whole sacrifice arrangement.'],
    ['Coral Cathedral','cathedral',22,'The congregation has exceptionally sharp architecture.'],
    ['Banner Admiral','admiral',23,'Its orders have survived the fleet.'],
    ['Bell Hermit','bellhermit',24,'Someone is still ringing for service.'],
    ['Pressure Diver','diver',25,'The pressure has done nothing for its temper.'],
    ['Volt Queen','voltqueen',26,'Even the water is afraid to touch the crown.'],
    ['Stone Leviathan','leviathan',27,'The island has decided to move.'],
    ['Golden Angler','goldangler',28,'The light at the end has teeth.'],
    ['Abyss Whale','abysswhale',29,'The horizon just took a breath.'],
    ['Octopus of the Farewell','octopusfinal',30,'Your friend still wants to live.']
  ];
  const slug=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
  const id=s=>'enemy_sea_'+slug(s);
  const artId=s=>'sea_'+slug(s);
  const groups=Array.from({length:10},()=>[]);
  creatures.forEach((c,i)=>groups[Math.min(8,Math.floor(i*9/30))].push(id(c[0])));
  const majorSet=new Set(creatures.filter((_,i)=>i%3===2&&i<27).map(c=>id(c[0])));
  function pick(floor,i){
    const pool=groups.slice(Math.max(0,floor-23),Math.min(9,floor-20)).flat().filter(x=>!majorSet.has(x));
    return pool[Math.abs(i)%pool.length]||id(creatures[0][0]);
  }
  function majors(floor){return [...majorSet].filter(x=>groups.slice(0,Math.min(9,floor-20)).flat().includes(x)).slice(-3);}
  const props=['Coral Garden','Rock Arch','Sandbar','Tide Pool','Pearl Reef','Sea Fan','Basalt Pillar','Driftwood','Anemone','Shallow Lagoon','Broken Mast','Shell Bed'];
  const lines=[
    'Tiny fish disappear between the branches.','The stone has been worn smooth by the current.',
    'A narrow strip of sand rises above the tide.','Small ripples disturb the clear pool.',
    'Pale pearls catch the light below the surface.','Soft coral bends with each wave.',
    'Dark rock stands against the surf.','The wood is bleached almost white.',
    'Bright tentacles close when the water shifts.','The lagoon shelters a patch of calm water.',
    'A broken mast still carries a length of rope.','Empty shells click together in the current.'
  ];
  function install(d){
    const variable=n=>d.variables.find(v=>v.name===n), copy=x=>JSON.parse(JSON.stringify(x));
    const set=(o,k,v)=>{let c=o.children.find(c=>c.name===k);if(!c){c={name:k};o.children.push(c);}c.type=typeof v==='number'?'number':typeof v==='boolean'?'boolean':'string';c.value=v;};
    const maps=variable('AdventureTestMaps').children, order=variable('LevelMapOrder').children, prog=variable('LevelProgression').children, defs=variable('EnemyDefinitions').children;
    if(order.length>=30)return;
    const mapBase=maps.find(m=>m.children.some(c=>c.name==='MapId'&&c.value==='waterdeck_20'));
    const bossBase=defs.find(m=>m.children.some(c=>c.name==='Id'&&c.value==='boss_departuretidemill'));
    const normalBase=defs.find(m=>m.children.some(c=>c.name==='Id'&&c.value==='enemy_driftcrab'));
    for(const [name,shape,move,cshape] of creatures){
      const q=copy(normalBase),eid=id(name);
      for(const [k,v] of Object.entries({Id:eid,Name:name,CamProfile:majorSet.has(eid)?'Major':'Normal',Category:majorSet.has(eid)?'major':'normal',Description:name+' inhabits the outer sea.',DetectType:'radius4',DetectRange:3,Scale:majorSet.has(eid)?1.35:1,Sprite:'EnemyBatch4',KitChargeName:name+' Surge'}))set(q,k,v);
      defs.push(q);
    }
    for(const [name,style,floor,quip] of bosses){
      const q=copy(bossBase);
      for(const [k,v] of Object.entries({Id:'boss_sea_'+style,Name:name,Description:quip,Scale:2,DetectRange:5,KitTrigger:'Notices the player within 5 tiles',Sprite:'EnemyBatch4'}))set(q,k,v);
      defs.push(q);
    }
    for(let n=21;n<=30;n++){
      const m=copy(mapBase),b=bosses.find(x=>x[2]===n),mapId='waterdeck_'+n;
      for(const [k,v] of Object.entries({MapId:mapId,BossId:'boss_sea_'+b[1],RiverMode:'manual',LakeMode:'manual',RiverSeed:900+n*31,StartX:5,StartY:35,BossX:36,BossY:4}))set(m,k,v);
      maps.push(m);order.push({type:'string',value:mapId});
      prog.push({type:'structure',children:[]});
      const p=prog[prog.length-1];
      for(const [k,v] of Object.entries({LevelId:'level_'+n,DisplayName:'Level '+n+' — Outer Sea',IsUnlocked:false,IsCompleted:false,HasBeenStarted:false,BossDefeated:false}))set(p,k,v);
    }
  }
  function build(w,h,seed,sx,sy,bx,by){
    let a=seed>>>0;const rng=()=>{a=(Math.imul(a,1664525)+1013904223)>>>0;return a/4294967296;};
    const g=Array.from({length:h},()=>Array(w).fill('V'));
    // Connected shoals and narrow navigable water routes.
    for(let cy=5;cy<h-2;cy+=6)for(let cx=5;cx<w-2;cx+=8){
      const x0=cx+Math.floor(rng()*3)-1,y0=cy+Math.floor(rng()*3)-1;
      for(let y=y0-2;y<=y0+2;y++)for(let x=x0-3;x<=x0+3;x++)
        if(x>0&&y>0&&x<w-1&&y<h-1&&((x-x0)**2/10+(y-y0)**2/5)<1+rng()*.35)g[y][x]='G';
    }
    let x=sx,y=sy;g[y][x]='G';
    while(x!==bx||y!==by){
      if(x!==bx&&(y===by||rng()<.48))x+=Math.sign(bx-x);else y+=Math.sign(by-y);
      g[y][x]='B';
      if(x>0&&rng()<.55&&g[y][x-1]==='V')g[y][x-1]='B';
    }
    g[by][bx]='G';return g;
  }
  function installKits(){
    creatures.forEach(([name,shape,move,cshape],i)=>{
      const row=VaultarisSeaCreatures.rows[i];
      VaultarisWaterKits[id(name)]={charge:row[0],move,shape:'seaR'+i,trig:3+(i%2),cshape:'seaP'+i,
        ...(majorSet.has(id(name))?{alt:'seaA'+i}:{}),
        ...(i%7===0?{shield:true}:{}),...(i%7===2?{debuff:'spd'}:{})};
    });
    const specs=[
      ['Current Spiral','Tentacle Tap','Cross Current','Sailing Coil','A Friend in Danger','The Water Stirs','rotation','octospiral','single','fan','side','Brings a spiral of marked water around its position over the next turn.'],
      ['Cathedral Rise','Coral Lance','Rose Window','Reef Crawl','Sacred Ground','A Reef Awakes','still','window','line','cross2','toward','Marks four corners and the center of the player’s position for the next turn.'],
      ['Banner Break','Admiral’s Cut','Rally Sweep','Flag Flank','No Retreat','Orders Received','edge','sail','single','fan','side','Marks a forward wedge widening to three cells on the third row.'],
      ['Bell Avalanche','Clapper Strike','Shell Toll','Shell Shuffle','Last Toll','Bell Heard','guard','bellwave','single','adj','toward','Marks two concentric bands at distances one and two.'],
      ['Pressure Drop','Valve Jab','Pressure Fan','Silt Glide','Emergency Valve','Pressure Warning','evade','pressure','single','fan','away','Marks the player’s row and column, limited to two cells from the target.'],
      ['Voltage Crown','Spark Needle','Tendril Arc','Pulse Drift','Overcharge','Static Buildup','breaks','voltage','line','fwdDiag','side','Marks the target and its diagonal neighbors for a delayed discharge.'],
      ['Mountain Fall','Stone Fang','Fault Line','Tectonic Step','Broken Stratum','Stone Moves','guardAdjacent','fault','single','line','toward','Marks two parallel forward lines of up to three cells.'],
      ['Lure Eclipse','Lure Bite','Light Net','Dark Drift','False Beacon','Light Below','retreat','lure','single','crossHero','away','Marks a hollow square of radius two around the player.'],
      ['Abyssal Breath','Whale Fluke','Coral Wake','Deep Turn','Last Dive','The Horizon Breathes','hp','breath','single','fan','side','Marks three forward rows, each wider than the last.'],
      ['Parting Tide','Gentle Tap','Last Current','Quiet Swim','Stay With Me','A Familiar Presence','still','parting','single','crossHero','side','Marks the player’s position and the four diagonal neighbors for the next turn.']
    ];
    bosses.forEach(([name,style],i)=>{
      const [power,a,b,m,secret,trigger,condition,sh,sa,sb,mode,mechanic]=specs[i];
      VaultarisBosses.kits['sea_'+style]={
        names:[power,a,b,m,secret,trigger],
        quips:[bosses[i][3],'A small disagreement with a large consequence.','The water has chosen a side.','It makes the current look easy.',i===9?'It would rather stay with you.':'Its patience has reached its limit.','Something in the water has noticed you.'],
        mechanics:VaultarisSeaBossRules.mechanics(style,5),
        trigger:'Detects the player within five tiles.',secret:condition,range:5,style:'sea_'+style,
        config:[sh,sa,sb,mode]
      };
    });
  }
  return {creatures,bosses,majorSet,groups,props,lines,id,artId,slug,install,installKits,build,pick,majors};
})();
