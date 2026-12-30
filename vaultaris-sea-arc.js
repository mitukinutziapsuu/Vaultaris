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
  // Coordinates are fractions of the playable map. Routes guide scenery and
  // story placement without limiting where the player may sail.
  const plans=[
    [21047,'Fleet Passage',[[.10,.91],[.22,.72],[.50,.62],[.73,.36],[.90,.09]],'wreck'],
    [22419,'Coral Cathedral',[[.10,.91],[.34,.77],[.28,.48],[.65,.38],[.90,.09]],'cathedral'],
    [23861,'Banner Graveyard',[[.10,.91],[.42,.80],[.72,.62],[.56,.34],[.90,.09]],'wreck'],
    [24173,'Bell Reaches',[[.10,.91],[.19,.56],[.49,.46],[.77,.52],[.90,.09]],'lagoon'],
    [25609,'Pressure Trench',[[.10,.91],[.36,.70],[.30,.38],[.67,.29],[.90,.09]],'trench'],
    [26731,'Voltage Reef',[[.10,.91],[.45,.76],[.65,.51],[.34,.29],[.90,.09]],'coral'],
    [27853,'Stone Shelves',[[.10,.91],[.19,.64],[.55,.57],[.72,.29],[.90,.09]],'stone'],
    [28927,'Lure Channels',[[.10,.91],[.46,.80],[.73,.55],[.36,.37],[.90,.09]],'trench'],
    [29641,'Whale Expanse',[[.10,.91],[.29,.69],[.56,.47],[.75,.31],[.90,.09]],'open'],
    [30713,'Quiet Shore',[[.10,.91],[.33,.74],[.55,.52],[.74,.29],[.90,.09]],'quiet']
  ];
  const endpoints=[
    [7,65,72,6],[8,63,49,6],[6,59,72,24],[10,64,9,9],[8,65,70,12],
    [6,64,68,8],[8,61,70,43],[7,65,48,7],[9,64,72,8],[7,63,67,10]
  ];
  function plan(floor){
    const [seed,name,route,motif]=plans[floor-21]||plans[0];
    const [sx,sy,bx,by]=endpoints[floor-21]||endpoints[0];
    return {floor,seed,name,route,motif,w:80,h:72,sx,sy,bx,by};
  }
  function install(d){
    const variable=n=>d.variables.find(v=>v.name===n), copy=x=>JSON.parse(JSON.stringify(x));
    const set=(o,k,v)=>{let c=o.children.find(c=>c.name===k);if(!c){c={name:k};o.children.push(c);}c.type=typeof v==='number'?'number':typeof v==='boolean'?'boolean':'string';c.value=v;};
    const maps=variable('AdventureTestMaps').children, order=variable('LevelMapOrder').children, prog=variable('LevelProgression').children, defs=variable('EnemyDefinitions').children;
    const configure=m=>{
      const mapId=m.children.find(c=>c.name==='MapId')?.value;
      const n=Number((String(mapId).match(/^waterdeck_(\d+)$/)||[])[1]);
      if(n<21||n>30||!Number.isFinite(n))return;
      const p=plan(n);
      for(const [k,v] of Object.entries({W:p.w,H:p.h,RiverSeed:p.seed,StartX:p.sx,StartY:p.sy,BossX:p.bx,BossY:p.by}))set(m,k,v);
    };
    const nameLevels=()=>{
      for(const p of prog){
        const n=Number((String(p.children?.find(c=>c.name==='LevelId')?.value).match(/^level_(\d+)$/)||[])[1]);
        if(n>=21&&n<=30)set(p,'DisplayName','Level '+n+' - '+plan(n).name);
      }
    };
    // Repair rank metadata on existing installations as well as new data.
    for(const d of defs){
      const eid=d.children?.find(c=>c.name==='Id')?.value;
      if(!eid)continue;
      if(eid.startsWith('boss_sea_')){set(d,'CamProfile','Boss');set(d,'Category','boss');}
      else if(eid.startsWith('enemy_sea_')){
        const major=majorSet.has(eid);
        set(d,'CamProfile',major?'Major':'Normal');set(d,'Category',major?'major':'normal');
      }
    }
    if(order.length>=30){maps.forEach(configure);nameLevels();return;}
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
      for(const [k,v] of Object.entries({Id:'boss_sea_'+style,Name:name,CamProfile:'Boss',Category:'boss',Description:quip,Scale:2,DetectRange:5,KitTrigger:'Notices the player within 5 tiles',Sprite:'EnemyBatch4'}))set(q,k,v);
      defs.push(q);
    }
    for(let n=21;n<=30;n++){
      const m=copy(mapBase),b=bosses.find(x=>x[2]===n),mapId='waterdeck_'+n;
      for(const [k,v] of Object.entries({MapId:mapId,BossId:'boss_sea_'+b[1],RiverMode:'manual',LakeMode:'manual'}))set(m,k,v);
      configure(m);
      maps.push(m);order.push({type:'string',value:mapId});
      prog.push({type:'structure',children:[]});
      const p=prog[prog.length-1];
      for(const [k,v] of Object.entries({LevelId:'level_'+n,DisplayName:'Level '+n+' — Outer Sea',IsUnlocked:false,IsCompleted:false,HasBeenStarted:false,BossDefeated:false}))set(p,k,v);
    }
    nameLevels();
  }
  function layout(w,h,seed,sx,sy,bx,by,floor){
    const p=plan(floor||21);
    let a=seed>>>0;const rng=()=>{a=(Math.imul(a,1664525)+1013904223)>>>0;return a/4294967296;};
    const grid=Array.from({length:h},()=>Array(w).fill('B')),landmarks=[],decorations=[];
    const route=p.route.map(([x,y])=>[Math.round(x*w),Math.round(y*h)]);
    route[0]=[sx,sy];route[route.length-1]=[bx,by];
    function routeDistance(x,y){
      let d=Infinity;
      for(let i=1;i<route.length;i++){
        const [ax,ay]=route[i-1],[cx,cy]=route[i],dx=cx-ax,dy=cy-ay;
        const t=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy)));
        d=Math.min(d,Math.hypot(x-ax-t*dx,y-ay-t*dy));
      }return d;
    }
    const cellsFor=t=>t==='arcH'?[[0,0],[2,0]]:t==='arcV'?[[0,0],[0,2]]:
      t==='island'?[[0,0],[1,0],[0,1],[1,1]]:[[0,0]];
    const occupied=new Set(),key=(x,y)=>x+','+y;
    const endpoint=(x,y)=>Math.hypot(x-sx,y-sy)<5||Math.hypot(x-bx,y-by)<6;
    function place(x,y,type,gate=false){
      const cells=cellsFor(type);
      if(cells.some(([dx,dy])=>x+dx<2||y+dy<2||x+dx>=w-2||y+dy>=h-2||
        endpoint(x+dx,y+dy)||(!gate&&routeDistance(x+dx,y+dy)<3)||
        Array.from({length:9},(_,i)=>[i%3-1,Math.floor(i/3)-1]).some(([ox,oy])=>occupied.has(key(x+dx+ox,y+dy+oy)))))return false;
      for(const [dx,dy] of cells){grid[y+dy][x+dx]='V';occupied.add(key(x+dx,y+dy));}
      landmarks.push({x,y,type,variant:Math.floor(rng()*4)});return true;
    }
    // Reef groups have a shared center and leave broad channels between them.
    const formations={
      wreck:['island','mast','arcH'],cathedral:['arcH','arcV','spike'],
      lagoon:['island','arcV','spike'],trench:['spike','arcV','island'],
      coral:['arcH','spike','island'],stone:['arcV','basalt','island'],
      open:['island','spike','arcH'],quiet:['island','arcV','spike']
    }[p.motif];
    const centers=[];
    const patterns={
      wreck:[[.16,.22],[.29,.27],[.42,.22],[.59,.21],[.76,.23],[.88,.36],[.14,.48],[.27,.51],[.43,.48],[.59,.54],[.75,.62],[.87,.76],[.18,.78],[.35,.83],[.53,.84],[.69,.87]],
      cathedral:[[.18,.19],[.18,.37],[.18,.55],[.18,.73],[.38,.18],[.38,.36],[.38,.54],[.38,.72],[.61,.18],[.61,.36],[.61,.54],[.61,.72],[.82,.20],[.82,.40],[.82,.60],[.82,.79]],
      lagoon:[[.18,.24],[.34,.18],[.53,.18],[.73,.20],[.87,.34],[.89,.55],[.84,.74],[.68,.85],[.47,.87],[.27,.86],[.13,.72],[.10,.52],[.37,.40],[.62,.40],[.38,.62],[.63,.64]],
      trench:[[.10,.20],[.15,.37],[.20,.54],[.25,.71],[.38,.14],[.43,.31],[.49,.48],[.54,.65],[.60,.82],[.65,.16],[.70,.33],[.75,.50],[.80,.67],[.87,.83]],
      coral:[[.17,.22],[.25,.29],[.31,.36],[.15,.47],[.22,.57],[.30,.66],[.44,.79],[.53,.72],[.62,.65],[.72,.56],[.79,.46],[.85,.35],[.65,.19],[.54,.23],[.45,.31]],
      stone:[[.12,.18],[.26,.18],[.40,.18],[.54,.18],[.68,.18],[.82,.18],[.18,.42],[.32,.42],[.46,.42],[.60,.42],[.74,.42],[.87,.42],[.12,.68],[.26,.68],[.40,.68],[.54,.68],[.68,.68],[.82,.68]],
      open:[[.13,.17],[.30,.14],[.50,.12],[.70,.15],[.88,.23],[.91,.45],[.88,.68],[.78,.85],[.58,.90],[.38,.88],[.17,.82],[.10,.61]],
      quiet:[[.15,.18],[.32,.16],[.50,.15],[.68,.17],[.86,.22],[.13,.39],[.88,.44],[.12,.61],[.87,.66],[.17,.83],[.34,.87],[.53,.86],[.72,.85]]
    };
    // Frame the arrival and boss approach. These are placed first so that
    // every floor has recognizable scenery near its entry.
    place(sx+7,sy-5,'island');
    place(sx-4,sy-9,p.motif==='wreck'?'mast':'spike');
    place(bx-8,by+4,'island');
    if(!landmarks.some(q=>Math.hypot(q.x-sx,q.y-sy)<13)){
      for(const [dx,dy] of [[8,-3],[6,-7],[-4,-8],[10,0],[3,-10]]){
        if(place(sx+dx,sy+dy,p.motif==='wreck'?'mast':'island'))break;
      }
    }
    if(['cathedral','stone','trench','coral'].includes(p.motif)){
      for(const i of [1,2,3]){
        const [x,y]=route[i],horizontal=(i+floor)%2===0;
        place(x-(horizontal?1:0),y-(horizontal?0:1),horizontal?'arcH':'arcV',true);
      }
    }
    for(const [u,v] of patterns[p.motif]){
      const x=Math.round((u+(rng()-.5)*.025)*w),y=Math.round((v+(rng()-.5)*.025)*h);
      centers.push([x,y]);
      const amount=p.motif==='stone'?6:p.motif==='open'||p.motif==='quiet'?3:4;
      for(let j=0;j<amount;j++){
        const angle=rng()*Math.PI*2,r=j===0?0:2+rng()*5;
        place(Math.round(x+Math.cos(angle)*r),Math.round(y+Math.sin(angle)*r),formations[j%formations.length]);
      }
    }
    // Keep each kind of formation represented even when a seeded cluster
    // falls inside an endpoint or a sailing channel.
    for(const type of ['arcH','arcV','spike','island']){
      if(landmarks.some(q=>q.type===type))continue;
      for(let tries=0;tries<500;tries++){
        const x=2+Math.floor(rng()*(w-6)),y=2+Math.floor(rng()*(h-6));
        if(place(x,y,type))break;
      }
    }
    // Submerged gardens and wreckage cluster beside the formations.
    const kinds={
      wreck:[7,10,11,0],cathedral:[0,5,4,8],lagoon:[3,9,11,8],
      trench:[4,11,3,8],coral:[0,5,8,4],stone:[11,7,3,4],
      open:[3,11,7,9],quiet:[9,11,3,4]
    }[p.motif];
    for(const [cx,cy] of centers)for(let j=0;j<5;j++){
      const x=Math.round(cx+(rng()-.5)*15),y=Math.round(cy+(rng()-.5)*15);
      if(x<2||y<2||x>=w-2||y>=h-2||endpoint(x,y)||grid[y][x]!=='B'||
        routeDistance(x,y)<2||occupied.has(key(x,y)))continue;
      occupied.add(key(x,y));decorations.push({x,y,kind:kinds[Math.floor(rng()*kinds.length)],variant:Math.floor(rng()*4)});
    }
    for(const [dx,dy] of [[5,-2],[-3,-5],[6,-8],[-4,-10],[9,-4],[3,-9]]){
      const x=sx+dx,y=sy+dy;
      if(x<1||y<1||x>=w-1||y>=h-1||grid[y][x]!=='B'||occupied.has(key(x,y)))continue;
      occupied.add(key(x,y));decorations.push({x,y,kind:kinds[0],variant:Math.floor(rng()*4)});
      if(decorations.filter(q=>Math.hypot(q.x-sx,q.y-sy)<12).length>=3)break;
    }
    const pops=[];
    if(floor>=22&&floor<=29){
      const candidates=[];
      for(let y=3;y<h-3;y++)for(let x=3;x<w-3;x++){
        if(grid[y][x]!=='B'||occupied.has(key(x,y))||endpoint(x,y))continue;
        candidates.push({x,y,r:rng(),route:routeDistance(x,y)});
      }
      candidates.sort((a,b)=>a.r-b.r);
      const spacing=12;
      const add=c=>{if(!c||pops.some(([x,y])=>Math.max(Math.abs(x-c.x),Math.abs(y-c.y))<spacing))return false;
        pops.push([c.x,c.y]);return true;};
      // Put a visible encounter near the sailing route shortly after arrival.
      const first=candidates.find(c=>c.route<2.5&&Math.hypot(c.x-sx,c.y-sy)<18&&Math.hypot(c.x-sx,c.y-sy)>6);
      add(first);
      // Sample each region before filling gaps. The seed keeps positions stable
      // across reloads and the minimum spacing keeps the sprites separated.
      for(let row=0;row<5;row++)for(let col=0;col<6;col++){
        const c=candidates.find(c=>Math.min(4,Math.floor(c.y*5/h))===row&&
          Math.min(5,Math.floor(c.x*6/w))===col&&
          pops.every(([x,y])=>Math.max(Math.abs(x-c.x),Math.abs(y-c.y))>=spacing));
        if(pops.length<30)add(c);
      }
      for(const c of candidates){if(pops.length===30)break;add(c);}
    }
    return {grid,landmarks,decorations,pops,route};
  }
  function waterVariant(floor,x,y,seed){
    const hash=(a,b)=>{let n=Math.imul(a+seed,374761393)^Math.imul(b,668265263);n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))>>>0)/4294967296;};
    const smooth=(a,b)=>{
      const ix=Math.floor(a),iy=Math.floor(b),fx=a-ix,fy=b-iy;
      const u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy);
      return (hash(ix,iy)*(1-u)+hash(ix+1,iy)*u)*(1-v)+(hash(ix,iy+1)*(1-u)+hash(ix+1,iy+1)*u)*v;
    };
    const depth=smooth(x/13,y/13)*.7+smooth(x/6,y/6)*.3;
    return (depth<(floor===25||floor===28?.58:.45)?4:0)+Math.floor(hash(x,y)*4);
  }
  function build(w,h,seed,sx,sy,bx,by,floor){
    floor=floor||21+plans.findIndex(p=>p[0]===seed);
    return layout(w,h,seed,sx,sy,bx,by,floor).grid;
  }
  function checkpoints(grid,sx,sy,bx,by,seed){
    const walk=grid.map(row=>row.map(c=>c==='B'?'G':c));
    return VaultarisDecks.checkpoints(walk,sx,sy,bx,by,seed,[[sx,sy,4],[bx,by,3]]);
  }
  // Species favor different features while retaining open-water encounters.
  function placeHabitats(shuffled,floor,layout,count){
    const preference=[
      ['island','arcH','arcV','0'],['arcH','arcV','7'],['0','5','8'],['island','spike'],
      ['0','5','island'],['spike','basalt'],['island','6'],['3','9','11'],
      ['0','5','island'],['spike','basalt'],['arcH','arcV'],['island','basalt'],
      ['8','0','spike'],['island','7'],['basalt','spike'],['island','6'],
      ['arcH','arcV'],['3','11','island'],['7','arcV'],['mast','7'],
      ['arcH','arcV'],['0','5'],['basalt','spike'],['arcH','arcV'],
      ['island','3'],['basalt','6'],['8','spike'],['arcH','arcV'],['9','3'],['island','11']
    ];
    const near=new Map(),blocked=new Set(),key=(x,y)=>x+','+y;
    const features=[...layout.landmarks.map(p=>({...p,tag:p.type})),
      ...layout.decorations.map(p=>({...p,tag:String(p.kind)}))];
    for(const p of features){
      blocked.add(key(p.x,p.y));
      for(let dy=-5;dy<=5;dy++)for(let dx=-5;dx<=5;dx++){
        const d=dx*dx+dy*dy;if(d<4||d>25)continue;
        const k=key(p.x+dx,p.y+dy);
        if(!near.has(k))near.set(k,new Set());
        near.get(k).add(p.tag);
      }
    }
    const chosen=[];
    for(let i=0;i<count;i++){
      const eid=pick(floor,i),ci=creatures.findIndex(c=>id(c[0])===eid),tags=preference[ci]||[];
      const available=c=>{
        const [x,y]=c;
        return !blocked.has(key(x,y))&&chosen.every(q=>Math.max(Math.abs(x-q[0]),Math.abs(y-q[1]))>=5);
      };
      let found;
      if(i%4!==3)found=shuffled.find(c=>available(c)&&tags.some(t=>near.get(key(...c))?.has(t)));
      found=found||shuffled.find(available);
      if(found)chosen.push(found);
    }
    return chosen;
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
  return {creatures,bosses,majorSet,groups,props,lines,id,artId,slug,install,installKits,build,layout,plan,waterVariant,checkpoints,placeHabitats,pick,majors};
})();
