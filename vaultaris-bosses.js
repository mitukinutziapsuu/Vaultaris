/* Water Deck bosses. All coordinates are locked in planning and resolved by the normal battle phases. */
globalThis.VaultarisBosses = (() => {
  const make=(names,quirks,mechanics,trigger,secret,range,style)=>({
    names:names.split('|'), quips:quirks.split('|'), mechanics:mechanics.split('|'), trigger,secret,range,style
  });
  const kits={
    bellbackwarden:make('Funeral Chime|Bell Rattle|Toll Guard|Processional Step|The Last Toll|Intruder’s Toll',
      'The ground has a complaint in B flat.|A percussion lesson delivered to your face.|The bell is closed for maintenance.|It carries its dignity one tile at a time.|Even its last breath demands a bell.|You have arrived at the appointed funeral.',
      'Charges an inner ring, then the next outer ring on successive turns.|Strikes three cells in a frontal fan.|Guards one incoming hit.|Steps one clear cardinal cell toward the player.|Once at or below 25% health, guards and prioritizes Funeral Chime.|Notices the player within 3 tiles.',
      'The bell rings without a hand to ring it. Something beneath it has noticed you.',
      'hp',3,'bell'),
    keelbreaker:make('Keel Splitter|Hull Knuckle|Splinter Sweep|Ram Rush|Break the Bulwark|Structural Emergency',
      'The hull would like a second opinion.|A direct argument through reinforced knuckles.|Three tiles wide and unsympathetic to furniture.|Two brisk steps. Braking is someone else’s problem.|It has had enough of your excellent defense.|You have become a structural concern.',
      'Charges a three-cell forward sweep for the next attack.|Strikes one adjacent forward cell.|Strikes the forward cell and its two side cells.|Rushes up to two clear cardinal cells toward the player.|After two consecutive defended enemy attacks, telegraphs a guard-breaking strike.|Notices the player in its forward lane within 4 tiles.',
      'A heavy impact travels through the deck. The creature ahead appears disappointed that you are still standing.',
      'guard',4,'ram'),
    ledgermatron:make('Final Accounting|Red Ink|Debt Collector|Ledger Shuffle|Overdue Account|Outstanding Balance',
      'Your position has accrued interest.|A correction in an aggressive shade of red.|Payment is due in one tile of distance.|A sidestep improves the paperwork.|Standing still incurs a surcharge.|Your account is now open.',
      'Marks the player cell and four cardinal neighbors, then strikes the locked cells next turn.|Marks a target and its horizontal neighbors for a normal ranged strike.|Strikes adjacent forward; on a hit pushes one legal cell.|Steps sideways to the player’s approach.|After three turns on the same cell, marks it and strikes next turn once.|Detects the player in a forward lane up to 4 tiles away.',
      'The Matron turns a page. Somehow, your name is already written there.',
      'still',4,'ink'),
    reefwarden:make('Coral Bastion|Reef Spines|Shell Rebuff|Reef Crawl|Protected Waters|Territorial Survey',
      'The reef draws a cross through your plans.|Bare feet were a poor choice.|The shell has a reply ready.|It keeps its shell facing the argument.|Trespassing on a guarded doorstep has consequences.|The reef has filed a complaint.',
      'Charges a cross extending two cells in each cardinal direction.|Strikes up to three clear cells forward.|Guards one hit, then strikes adjacent on the next action.|Steps one clear cell to keep a useful facing.|If the player enters adjacency after its guard, counters on the next attack.|Detects a player in its forward lane within 3 tiles.',
      'The coral shifts around the Warden. Its shell turns slowly toward the trespasser.',
      'guardAdjacent',3,'coral'),
    belltitan:make('Thousandfold Toll|Titan Knell|Bronze Quake|Heavy March|Ceremonial Pause|The First Tremor',
      'Counting the bells will not help.|A tower has decided to lean forward.|Personal space has been abolished.|Each step deserves its own ceremony.|The Titan takes a moment to retune.|The floor announces its arrival.',
      'Charges and strikes successive rings at distances 1, 2 and 3 on successive turns.|Sweeps a three-cell frontal fan.|Strikes all eight adjacent cells.|Steps one clear cell toward the player.|If the player evades two powerful bands, takes a recovery turn before restarting.|Detects the player within 4 tiles.',
      'The floor trembles before the Titan moves. Its bell is already ringing.',
      'evade',4,'titan'),
    brinemaster:make('Brine Vortex|Salt Lash|Undertow Grip|Foam Slip|Against the Current|Brine Disturbance',
      'The current has a very firm opinion.|Salt meets injury.|Swimming lessons are extra.|It leaves very little to grab.|Running away only lengthens the next lash.|The water has tattled.',
      'Charges a radius-two area around the boss; on release pulls a marked player one legal cell toward the boss before the strike.|Strikes a forward line up to three cells.|Pulls an adjacent player one legal cell toward the boss.|Steps one clear cell sideways or away.|If the player retreats from a marked vortex twice, prioritizes a longer Salt Lash.|Detects movement in its visible forward water lane within 4 tiles.',
      'The water curls around the Brine Master’s hand. Even the current seems to be taking orders.',
      'retreat',4,'brine'),
    pearlsovereign:make('Crown of Pearls|Pearl Lance|Ivory Veil|Royal Glide|Royal Displeasure|Audience Granted',
      'Royal jewelry has an unfortunate radius.|Royal patience has limits.|An excessively expensive defense.|It glides without dignifying the floor with a sound.|Breaking royal jewelry twice ends the audience.|Bowing is apparently optional.',
      'Charges a radius-two diamond centered on the player’s position at the tell, then strikes the locked cells.|Strikes a narrow forward line up to three cells.|Raises a one-hit guard.|Steps sideways or backward to preserve distance.|After its guard breaks twice, prioritizes Crown of Pearls without retreating.|Detects the player in its forward sightline within 4 tiles.',
      'A pearl glints beneath the Sovereign’s crown. Its gaze settles on you with unmistakable displeasure.',
      'breaks',4,'pearl'),
    stormkeel:make('Tempest Broadside|Lightning Wake|Squall Sweep|Storm Surge|Eye of the Storm|Static Warning',
      'Two lanes of very bad weather.|Blink responsibly.|Umbrellas are not recommended.|It outruns its own thunder.|The storm stops to consider your footwork.|Your hair may notice first.',
      'Charges two parallel forward lanes up to three cells, then releases both.|Strikes a forward line up to three cells.|Sweeps a frontal fan.|Dashes up to two clear cells toward the player.|After two consecutive evaded attacks, holds position and charges a radial discharge.|Detects the player in a visible forward lane within 4 tiles.',
      'Static crawls over the deck. The Storm Keel changes direction before the wind does.',
      'evade',4,'storm'),
    blacktidecaptain:make('Blacktide Boarding|Cutlass Order|Raking Volley|Deck Flank|Cut Off Retreat|Man the Deck',
      'The boarding party has one very bad invitation.|A command with a sharp punctuation mark.|The Captain calls it efficient.|The deck has other plans for you.|The Captain has read the edge of the map.|An intruder has been spotted.',
      'Marks a forward sweep, then advances along a clear path before striking; cancels movement if blocked.|Strikes one forward adjacent cell.|Marks a three-cell line at range.|Steps to a legal side flank.|When the player reaches an edge, prioritizes a legal flank and telegraphs a volley.|Detects the player in its forward lane within 4 tiles.',
      'The Captain raises a hand. The deck falls into an uneasy silence as the boarding order begins.',
      'edge',4,'captain'),
    departuretidemill:make('Final Rotation|Tidal Gear|Mill Blade|Ratchet Advance|Broken Rhythm|Departure Signal',
      'The mill never forgets its rhythm.|Diagonals have earned a brief holiday.|Very efficient at ending conversations.|Click. Step. Click.|Even the mill can play backwards.|Tickets are one-way.',
      'Charges three directional sectors and strikes one locked sector per turn.|Strikes the four cardinal neighbors.|Sweeps three cells across its facing direction.|Advances one legal cell on alternating turns.|If the player avoids every rotation sector, reverses the next rotation once.|Detects the player within 4 tiles.',
      'The mill clicks awake. Somewhere beyond the machinery, a final departure is being prepared.',
      'rotation',4,'mill')
  };
  const dirs=[[0,-1],[1,0],[0,1],[-1,0]];
  const get=id=>typeof id==='string'&&id.startsWith('boss_')?kits[id.slice(5)]:null;
  const key=(id,i)=>'boss6|'+id+'|'+i;
  function view(id,disc){
    const k=get(id);if(!k)return null;
    const behaviors=[],mechanics=[];
    for(const i of [0,1,2,3,5,4]) if(disc.includes(key(id,i))){
      behaviors.push('- '+k.names[i]+': '+k.quips[i]);
      mechanics.push(k.names[i]+(id.startsWith('boss_sea_')?VaultarisSeaSkillTags.label(VaultarisSeaSkillTags.bossTags(id,i)):'')+': '+k.mechanics[i]);
    }
    if(!disc.includes(key(id,4)))behaviors.push('Hidden behavior yet to be discovered.');
    return {behaviors,mechanics};
  }
  function detects(id,ex,ey,hx,hy,fx=0,fy=1,visible=true){
    const k=get(id);if(!k||!visible)return false;
    const dx=hx-ex,dy=hy-ey,dist=Math.max(Math.abs(dx),Math.abs(dy));
    if(dist>k.range||dist===0)return false;
    if(['ram','ink','coral','brine','pearl','storm','captain'].includes(k.style)){
      const forward=dx*fx+dy*fy,side=Math.abs(dx*fy-dy*fx);
      return forward>0&&side<=(k.style==='ink'?1:0);
    }
    return true;
  }
  function plan(scene,foe,hero,id,nm){
    const k=get(id);if(!k)return false;
    const s=scene.getVariables(), f=foe.getVariables(), h=hero.getVariables();
    const n=(v,key)=>Math.round(v.get(key).getAsNumber());
    const ex=n(f,'GX'),ey=n(f,'GY'),hx=n(h,'GX'),hy=n(h,'GY'),cols=n(s,'BoardCols'),rows=n(s,'BoardRows');
    const tiles=new Map(scene.getObjects('Tile').map(t=>{const v=t.getVariables();return [n(v,'GX')+','+n(v,'GY'),v.get('Blocked').getAsBoolean()];}));
    const inside=(x,y)=>x>=0&&y>=0&&x<cols&&y<rows;
    const blocked=(x,y)=>!inside(x,y)||tiles.get(x+','+y)!==false;
    const face=(x,y)=>Math.abs(hx-x)>Math.abs(hy-y)?[Math.sign(hx-x)||1,0]:[0,Math.sign(hy-y)||1];
    const [fx,fy]=face(ex,ey);
    const pos=()=>[ex,ey];
    const seaStyle=k.style.startsWith('sea_')?k.style.slice(4):'';
    const seaSpec=VaultarisSeaBossRules.specs[seaStyle];
    const move=(mode)=>{
      if(seaSpec&&mode===seaSpec[3])
        return VaultarisSeaBossRules.movement(mode,{ex,ey,hx,hy,fx,fy,blocked,turn:n(s,'Boss6Turn')});
      let options=mode==='side'?[[-fy,fx],[fy,-fx]]:mode==='away'?[[-fx,-fy],[-fy,fx],[fy,-fx]]:[[fx,fy],[fy,-fx],[-fy,fx]];
      for(const [dx,dy] of options){
        let x=ex,y=ey;
        for(let j=0;j<(mode==='rush'?2:1);j++){
          const nx=x+dx,ny=y+dy;
          if(blocked(nx,ny)||(nx===hx&&ny===hy))break;
          x=nx;y=ny;
        }
        if(x!==ex||y!==ey)return [x,y];
      }
      return pos();
    };
    const cells=(shape,x,y)=>{
      const [a,b]=face(x,y), arr=[], seen=new Set();
      if(seaSpec){
        const custom=VaultarisSeaBossRules.cells(shape,x,y,{hx,hy,fx:a,fy:b,blocked});
        if(custom)return custom;
      }
      const add=(u,v)=>{const z=u+','+v;if(inside(u,v)&&!blocked(u,v)&&!seen.has(z)){seen.add(z);arr.push({X:u,Y:v});}};
      if(shape==='fan'){for(let j=-1;j<=1;j++)add(x+a-j*b,y+b+j*a);}
      if(shape==='line'||shape==='double'){for(let lane=0;lane<(shape==='double'?2:1);lane++)for(let j=1;j<=3;j++){const u=x+a*j-lane*b,v=y+b*j+lane*a;if(blocked(u,v))break;add(u,v);}}
      if(shape==='single')add(x+a,y+b);
      if(shape==='cross')for(const [u,v] of dirs)add(x+u,y+v);
      if(shape==='adj'||shape==='ring1'||shape==='ring2'||shape==='ring3'){
        const r=shape==='ring2'?2:shape==='ring3'?3:1;
        for(let u=-r;u<=r;u++)for(let v=-r;v<=r;v++)if(Math.max(Math.abs(u),Math.abs(v))===r)add(x+u,y+v);
      }
      if(shape==='cross2')for(const [u,v] of dirs)for(let j=1;j<=2;j++)add(x+u*j,y+v*j);
      if(['targetCross','targetX','diamond','ink'].includes(shape)){
        add(hx,hy);
        if(shape==='targetX'){for(const u of [-1,1])for(const v of [-1,1])add(hx+u,hy+v);}
        else if(shape==='diamond'){for(let u=-2;u<=2;u++)for(let v=-2;v<=2;v++)if(Math.abs(u)+Math.abs(v)<=2)add(hx+u,hy+v);}
        else if(shape==='ink'){add(hx-1,hy);add(hx+1,hy);}
        else for(const [u,v] of dirs)add(hx+u,hy+v);
      }
      if(shape==='crossHero'){for(const [u,v] of dirs)add(hx+u,hy+v);}
      if(shape==='octospiral'){
        for(let i=0;i<4;i++){const [u,v]=dirs[i];for(let j=1;j<=3;j++)
          add(x+u*j-v*Math.floor(j/2),y+v*j+u*Math.floor(j/2));}
      }
      if(shape==='window'){add(hx,hy);for(const u of [-1,1])for(const v of [-1,1])add(hx+u,hy+v);}
      if(shape==='sail')for(let j=1;j<=3;j++)for(let side=-Math.floor(j/2);side<=Math.floor(j/2);side++)add(x+a*j-b*side,y+b*j+a*side);
      if(shape==='bellwave')for(let u=-2;u<=2;u++)for(let v=-2;v<=2;v++)if(Math.max(Math.abs(u),Math.abs(v))>=1)add(x+u,y+v);
      if(shape==='pressure')for(let j=-2;j<=2;j++){add(hx+j,hy);add(hx,hy+j);}
      if(shape==='voltage'){add(hx,hy);for(const u of [-1,1])for(const v of [-1,1])add(hx+u,hy+v);}
      if(shape==='fault')for(let lane=0;lane<2;lane++)for(let j=1;j<=3;j++)add(x+a*j-b*lane,y+b*j+a*lane);
      if(shape==='lure')for(let u=-2;u<=2;u++)for(let v=-2;v<=2;v++)if(Math.max(Math.abs(u),Math.abs(v))===2)add(hx+u,hy+v);
      if(shape==='breath')for(let j=1;j<=3;j++)for(let side=-j;side<=j;side++)add(x+a*j-b*side,y+b*j+a*side);
      if(shape==='parting'){add(hx,hy);for(const u of [-1,1])for(const v of [-1,1])add(hx+u,hy+v);}
      return arr;
    };
    const config=seaSpec||k.config||{
      bell:['ring1','fan','guard','toward'],ram:['fan','single','fan','rush'],
      ink:['targetCross','ink','push','side'],coral:['cross2','line','guardStrike','toward'],
      titan:['rings','fan','adj','toward'],brine:['vortex','line','pull','away'],
      pearl:['diamond','line','guard','away'],storm:['double','line','fan','rush'],
      captain:['boarding','single','ink','side'],mill:['rotation','cross','fan','toward']
    }[k.style];
    if(!s.get('Boss6HPInit').getAsBoolean()){s.get('Boss6HPInit').setBoolean(true);s.get('Boss6HP').setNumber(4);}
    let turn=n(s,'Boss6Turn'), stage=n(s,'Boss6Stage'), pending=s.get('Boss6Pending').getAsBoolean();
    const prior=s.get('Boss6PriorHero').toJSObject()||{};
    let still=n(s,'Boss6Still'),ret=n(s,'Boss6Retreat');
    still=prior.X===hx&&prior.Y===hy?still+1:1;
    ret=prior.X!==undefined&&Math.max(Math.abs(hx-ex),Math.abs(hy-ey))>Math.max(Math.abs(prior.X-ex),Math.abs(prior.Y-ey))?ret+1:0;
    s.get('Boss6Still').setNumber(still);s.get('Boss6Retreat').setNumber(ret);s.get('Boss6PriorHero').fromJSObject({X:hx,Y:hy});
    const secretUsed=s.get('Boss6SecretUsed').getAsBoolean();
    const hp=s.get('Boss6HP').getAsNumber(),max=4;
    const cond=seaSpec?VaultarisSeaBossRules.special(seaSpec[4],{
      still,ret,dist:Math.max(Math.abs(hx-ex),Math.abs(hy-ey)),cols,rows,hx,hy,
      guarded:s.get('Boss6Guarded').getAsBoolean(),evades:n(s,'Boss6Evades'),defends:n(s,'Boss6Defends')
    }):k.secret==='hp'?max>0&&hp<=max*.25:k.secret==='guard'?n(s,'Boss6Defends')>=2:
      k.secret==='still'?still>=3:k.secret==='guardAdjacent'?s.get('Boss6Guarded').getAsBoolean()&&Math.max(Math.abs(hx-ex),Math.abs(hy-ey))<=1:
      k.secret==='evade'?n(s,'Boss6Evades')>=2:k.secret==='retreat'?ret>=2:k.secret==='breaks'?n(s,'Boss6Breaks')>=2:
      k.secret==='edge'?hx===0||hy===0||hx===cols-1||hy===rows-1:k.secret==='rotation'?s.get('Boss6AvoidedRotation').getAsBoolean():false;
    s.get('Boss6Pierce').setBoolean(false);s.get('Boss6ControlApplied').setBoolean(false);
    let index=0, type='Stay', dest=pos(), marked=[],attack=false,kind='',effect='';
    const saved=()=>s.get('Boss6Locked').toJSObject()||[];
    const writeLock=(arr)=>s.get('Boss6Locked').fromJSObject(arr);
    const secret=!pending&&!secretUsed&&cond;
    if(secret){
      s.get('Boss6SecretUsed').setBoolean(true);index=4;kind='specific';
      if(seaSpec){
        const responses={
          octopus:['targetX',true],cathedral:['cross2',false],admiral:['sail',false],
          bellhermit:['bellwave',true],diver:['pressure',true],voltqueen:['voltage',true],
          leviathan:['fault',false],goldangler:['lure',true],abysswhale:['breath',true],
          octopusfinal:['parting',true]
        };
        const [shape,delay]=responses[seaStyle];
        marked=cells(shape,ex,ey);
        if(delay&&marked.length){
          s.get('Boss6Sequence').fromJSObject([]);writeLock(marked);
          s.get('Boss6Pending').setBoolean(true);effect='lock';
        }else attack=marked.length>0;
      }
      else if(k.secret==='guard'){marked=cells('single',ex,ey);attack=true;s.get('Boss6Pierce').setBoolean(true);}
      else if(k.secret==='hp'){f.get('ShellHitsLeft').setNumber(1);effect='guard';s.get('Boss6ForcePower').setBoolean(true);}
      else if(k.secret==='still'){marked=[{X:hx,Y:hy}];pending=true;effect='lock';}
      else if(k.secret==='guardAdjacent'){marked=cells('adj',ex,ey);attack=true;}
      else if(k.secret==='retreat'){marked=cells('line',ex,ey);attack=true;}
      else if(k.secret==='breaks'){s.get('Boss6ForcePower').setBoolean(true);}
      else if(k.secret==='evade'){marked=cells('adj',ex,ey);pending=true;effect='lock';}
      else if(k.secret==='edge'){dest=move('side');type='Move';s.get('Boss6ForceVolley').setBoolean(true);}
      else if(k.secret==='rotation'){s.get('Boss6Reverse').setBoolean(true);s.get('Boss6ForcePower').setBoolean(true);}
      if(effect==='lock'){writeLock(marked);s.get('Boss6Pending').setBoolean(true);}
    } else if(pending){
      index=0;kind='release';marked=saved();attack=marked.length>0;
      const seq=s.get('Boss6Sequence').toJSObject()||[];
      if(seq.length){marked=seq[0];s.get('Boss6Sequence').fromJSObject(seq.slice(1));}
      if(k.style==='captain'&&s.get('Boss6Boarding').getAsBoolean()){
        const p=s.get('Boss6Dest').toJSObject();if(p&&!blocked(p.X,p.Y)&&!(p.X===hx&&p.Y===hy)&&Math.abs(p.X-ex)+Math.abs(p.Y-ey)<=1)dest=[p.X,p.Y];
        s.get('Boss6Boarding').setBoolean(false);
      }
      if(!(s.get('Boss6Sequence').getChildrenCount()>0)){s.get('Boss6Pending').setBoolean(false);writeLock([]);}
    } else {
      const force=s.get('Boss6ForcePower').getAsBoolean(),volley=s.get('Boss6ForceVolley').getAsBoolean();
      index=force?0:volley?2:turn%6;
      if(index>=4)index=3;
      s.get('Boss6ForcePower').setBoolean(false);s.get('Boss6ForceVolley').setBoolean(false);
      s.get('Boss6Turn').setNumber(turn+1);
      kind=index===0?'tell':'routine'+index;
      if(index===0){
        let shape=config[0],seq=[];
        if(shape==='rings'||shape==='rotation'){
          const reverse=s.get('Boss6Reverse').getAsBoolean();s.get('Boss6Reverse').setBoolean(false);
          if(shape==='rings')seq=['ring1','ring2','ring3'].map(z=>cells(z,ex,ey));
          else {
            const [a,b]=face(ex,ey);
            for(let j=0;j<3;j++){
              const dd=dirs[(dirs.findIndex(d=>d[0]===a&&d[1]===b)+(reverse?4-j:j))%4];
              const list=[];for(let l=1;l<=3;l++)for(let side=-1;side<=1;side++){const x=ex+dd[0]*l-dd[1]*side,y=ey+dd[1]*l+dd[0]*side;if(!blocked(x,y))list.push({X:x,Y:y});}seq.push(list);
            }
          }
        } else if(shape==='vortex')seq=[cells('diamond',ex,ey)];
        else seq=[cells(shape==='boarding'?'fan':shape,ex,ey)];
        if(shape==='boarding'){const d=move('toward');s.get('Boss6Dest').fromJSObject({X:d[0],Y:d[1]});s.get('Boss6Boarding').setBoolean(true);}
        marked=seq[0]||[];s.get('Boss6Sequence').fromJSObject(seq);s.get('Boss6Pending').setBoolean(true);writeLock(marked);
      } else if(index===1||index===2){
        const shape=config[index];
        if(shape==='guard'||shape==='guardStrike'){
          f.get('ShellHitsLeft').setNumber(1);s.get('Boss6Guarded').setBoolean(true);
          if(shape==='guardStrike')s.get('Boss6Counter').setBoolean(true);
        } else if(shape==='pull'){
          marked=cells('single',ex,ey);effect='pull';attack=true;
        } else {marked=cells(shape==='push'?'single':shape,ex,ey);attack=true;if(shape==='push')effect='push';}
      } else {
        const mode=config[3];if(k.style!=='mill'||turn%2===0){
          dest=move(mode);if(dest[0]!==ex||dest[1]!==ey)type='Move';
        }
      }
    }
    if(s.get('Boss6Counter').getAsBoolean()&&!pending&&!secret&&index!==2){
      marked=cells('single',ex,ey);attack=true;type='Stay';s.get('Boss6Counter').setBoolean(false);index=2;kind='routine2';
    }
    if(effect==='push'||effect==='pull'||(k.style==='brine'&&kind==='release')){
      s.get('Boss6Control').setString(effect==='push'?'push':'pull');
    }else s.get('Boss6Control').setString('');
    if(kind==='release'&&k.style==='brine')effect='pull';
    if(effect==='pull'||effect==='push')s.get('Boss6Control').setString(effect);
    if(attack&&marked.length)type='Attack';
    s.get('Boss6Last').setString(kind);s.get('Boss6Index').setNumber(index);
    s.get('EnemyActionType').setString(type);s.get('EnemyCommitX').setNumber(dest[0]);s.get('EnemyCommitY').setNumber(dest[1]);
    s.get('EnemyAttackId').setString(type==='Attack'?'melee_strike':'');
    s.get('EnemyAttackOX').setNumber(dest[0]);s.get('EnemyAttackOY').setNumber(dest[1]);
    s.get('EnemyAttackTX').setNumber(marked[0]?.X??-1);s.get('EnemyAttackTY').setNumber(marked[0]?.Y??-1);
    s.get('EnemyAttackName').setString(k.names[index]);s.get('CommittedEnemyAffectedCells').fromJSObject(marked);
    s.get('EnemyActionCommitted').setBoolean(true);s.get('BattleState').setString('RevealIntents');
    try{scene.getObjects('BattleInfoText')[0].getBehavior('Text').setText(k.names[index]+(kind==='tell'?' — charging':kind==='release'?' — release':''));}catch(e){}
    return true;
  }
  function discoverBattle(scene,discover){
    const s=scene.getVariables(),foe=scene.getObjects('EnemyToken')[0];if(!foe)return;
    const id=foe.getVariables().get('CombatId').getAsString();if(!get(id))return;
    if(s.get('BattleState').getAsString()==='RevealIntents'){
      const kind=s.get('Boss6Last').getAsString(),i=Math.round(s.get('Boss6Index').getAsNumber());
      if(kind&&i>=0&&i<5)discover(key(id,i));
    }
  }
  function recordResolution(scene){
    const s=scene.getVariables(),foe=scene.getObjects('EnemyToken')[0],hero=scene.getObjects('HeroToken')[0];
    if(!foe||!hero||!get(foe.getVariables().get('CombatId').getAsString()))return;
    if(s.get('Boss6Recorded').getAsBoolean())return;
    s.get('Boss6Recorded').setBoolean(true);
    const h=hero.getVariables(),x=Math.round(h.get('GX').getAsNumber()),y=Math.round(h.get('GY').getAsNumber());
    const cells=s.get('CommittedEnemyAffectedCells').toJSObject()||[];
    const hit=cells.some(c=>c.X===x&&c.Y===y), attacking=s.get('EnemyActionType').getAsString()==='Attack';
    if(attacking){
      const ev=hit?0:s.get('Boss6Evades').getAsNumber()+1;s.get('Boss6Evades').setNumber(ev);
      if(s.get('Boss6Last').getAsString()==='release'){

        if(hit)s.get('Boss6RotationHit').setBoolean(true);
        if(s.get('Boss6Sequence').getChildrenCount()===0){
          if(!s.get('Boss6RotationHit').getAsBoolean())s.get('Boss6AvoidedRotation').setBoolean(true);
          s.get('Boss6RotationHit').setBoolean(false);
          s.get('Boss6RotationMissed').setBoolean(false);
        }
      }
    }
    if(attacking)s.get('Boss6Defends').setNumber(hit&&h.get('Defended').getAsBoolean()?s.get('Boss6Defends').getAsNumber()+1:0);

  }
  function preResolve(scene){
    const s=scene.getVariables(),foe=scene.getObjects('EnemyToken')[0],hero=scene.getObjects('HeroToken')[0];
    if(!foe||!hero||!get(foe.getVariables().get('CombatId').getAsString())||s.get('Boss6ControlApplied').getAsBoolean())return;
    s.get('Boss6ControlApplied').setBoolean(true);
    const h=hero.getVariables(),x=Math.round(h.get('GX').getAsNumber()),y=Math.round(h.get('GY').getAsNumber());
    const cells=s.get('CommittedEnemyAffectedCells').toJSObject()||[],hit=cells.some(c=>c.X===x&&c.Y===y);
    const control=s.get('Boss6Control').getAsString();
    if(control&&hit){
      const f=foe.getVariables(),ex=Math.round(f.get('GX').getAsNumber()),ey=Math.round(f.get('GY').getAsNumber());
      const dx=Math.sign(x-ex),dy=Math.sign(y-ey),sign=control==='push'?1:-1;
      const cols=Math.round(s.get('BoardCols').getAsNumber()),rows=Math.round(s.get('BoardRows').getAsNumber());
      const tiles=scene.getObjects('Tile');
      const blocked=(a,b)=>!tiles.some(t=>{const v=t.getVariables();return Math.round(v.get('GX').getAsNumber())===a&&Math.round(v.get('GY').getAsNumber())===b&&!v.get('Blocked').getAsBoolean();})||(a===ex&&b===ey);
      if(VaultarisBuffs.returnControl(scene,dx*sign,dy*sign,1,(a,b)=>blocked(a,b)||(a===x&&b===y)))return;
      const d=VaultarisControl.destination(x,y,dx*sign,dy*sign,1,cols,rows,blocked);
      if(d){h.get('GX').setNumber(d.x);h.get('GY').setNumber(d.y);}
    }
  }
  function resetTurn(scene){const s=scene.getVariables();if(s.get('BattleState').getAsString()!=='AttackResolution')s.get('Boss6Recorded').setBoolean(false);}
  function almanac(scene,id,lines,start,x,y,lineHeight,original){
    let layer=scene.__bossAlmanac;
    const k=get(id);
    if(!k){
      if(layer)layer.visible=false;
      if(original.__bossHidden){original.hide(false);original.__bossHidden=false;}
      return;
    }
    if(!layer){layer=new PIXI.Container();layer.zIndex=99999;scene.getLayer('UI').getRendererObject().addChild(layer);scene.__bossAlmanac=layer;}
    layer.visible=true;original.hide(true);original.__bossHidden=true;
    const visible=lines.slice(start),styles=[];let special=false,hidden=false;
    for(const line of lines){
      if(line.startsWith('- ')){special=line.startsWith('- '+k.names[4]);hidden=false;}
      if(line.startsWith('Hidden behavior')){special=false;hidden=true;}
      styles.push(hidden?'hidden':special?'special':'normal');
    }
    const signature=visible.map((t,i)=>t+'|'+styles[start+i]).join('\n');
    if(layer.__signature!==signature){
      for(const child of layer.removeChildren())child.destroy();
      visible.forEach((line,i)=>{
        const type=styles[start+i],text=new PIXI.Text(line,{fontFamily:'VaultarisPixel, Georgia, serif',fontSize:24,fill:type==='special'?0xd6b5ff:type==='hidden'?0xa8a8a8:0xffe7ae});
        text.alpha=type==='hidden'?.4:1;text.y=i*lineHeight;layer.addChild(text);
      });
      layer.__signature=signature;
    }
    layer.position.set(x,y);
  }
  return {kits,get,key,view,detects,plan,discoverBattle,recordResolution,preResolve,resetTurn,almanac};
})();
