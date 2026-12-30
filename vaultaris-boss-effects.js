/* Transparent animated boss sprites and telegraphs. Uses the project's imported frame art. */
globalThis.VaultarisBossEffects=(()=>{
  const prefixes={bellbackwarden:'BellbackWarden',keelbreaker:'Keelbreaker',ledgermatron:'LedgerMatron',reefwarden:'ReefWarden',belltitan:'BellTitan',brinemaster:'BrineMaster',pearlsovereign:'PearlSovereign',stormkeel:'StormKeel',blacktidecaptain:'BlacktideCaptain',departuretidemill:'DepartureTidemill'};
  const colors={bell:0xe9bc68,ram:0xf18c59,ink:0xe66686,coral:0x69cfac,titan:0xd7a353,brine:0x54d9dd,pearl:0xf0c4fb,storm:0x81acff,captain:0xed745e,mill:0xe5c476};
  const cache=new WeakMap(),bound=new WeakSet();
  function frames(scene,id,mode){
    const game=scene.getGame(),p=prefixes[id.slice(5)];if(!p)return null;
    let map=cache.get(game);if(!map){map=new Map();cache.set(game,map);}
    const key=p+'|'+mode;
    if(!map.has(key)){
      const re=new RegExp('_'+mode+'_frame_(\\d+)\\.png$','i');
      const found=new Map();
      const rs=gdjs.projectData.resources.resources.filter(r=>r.name.toLowerCase().includes(p.toLowerCase())).sort((a,b)=>Number(!a.name.includes('Level_'))-Number(!b.name.includes('Level_')));
      for(const r of rs){const m=r.name.match(re);if(m&&!found.has(+m[1]))found.set(+m[1],r.name);}
      const names=[...found].sort((a,b)=>a[0]-b[0]).map(v=>v[1]);
      const item={names,ready:false};map.set(key,item);
      const im=game.getImageManager();
      if(names.length)Promise.all(names.map(n=>im.loadResource(n))).then(()=>item.ready=true).catch(()=>{});
    }
    const item=map.get(key);if(!item.ready)return null;
    const im=game.getImageManager(),tx=item.names.map(n=>im.getPIXITexture(n));
    return tx.every(t=>t&&t.valid&&t!==im.getInvalidPIXITexture())?tx:null;
  }
  function sprites(scene,objects,battle){
    const layer=scene.getLayer('').getRendererObject(),now=performance.now();
    const alive=new Set();
    for(const o of objects){
      const v=o.getVariables(),id=v.get(battle?'CombatId':'EnemyId').getAsString();
      if(!VaultarisBosses.get(id)||id.startsWith('boss_sea_'))continue;
      const sv=scene.getVariables(),state=sv.get('BattleState').getAsString(),phase=sv.get('PresPhase').getAsString();
      let mode='Idle';
      if(battle&&state==='PresAttack')mode=phase==='strike'?'Attack':'TelegraphAttack';
      else if(battle&&state==='PresMove')mode='RunSide';
      else if(battle&&sv.get('Boss6Pending').getAsBoolean())mode='TelegraphAttack';
      else if(!battle&&v.get('State').getAsString()==='Alerted')mode='TelegraphAttack';
      const generated=battle?VaultarisAnimatedArt.boss(scene,o,id):null;
      const moving=!battle||VaultarisActionArt.move(scene,'enemy');
      const locomotion=generated?null:VaultarisAnimatedArt.motion(scene,o,id.slice(5),
        battle&&!moving?0:undefined,battle&&!moving?0:undefined,moving);
      const tx=generated?[generated]:locomotion?[locomotion.texture]:(frames(scene,id,mode)||frames(scene,id,'Idle'));
      const uid=o.getUniqueId();alive.add(uid);
      scene.__bossSprites ||= new Map();
      let sp=scene.__bossSprites.get(uid);
      if(!tx){if(sp)sp.visible=false;continue;}
      if(!sp){sp=new PIXI.Sprite(tx[0]);sp.zIndex=9000;layer.addChild(sp);scene.__bossSprites.set(uid,sp);}
      sp.zIndex=battle?9000:o.getZOrder()+.1;
      sp.visible=true;sp.texture=tx[Math.floor(now/90)%tx.length];
      VaultarisAnimatedArt.place(sp,o,!!locomotion?.flip);
      sp.alpha=o.getOpacity&&o.getOpacity()>0?o.getOpacity()/255:(sp.__baseAlpha||255)/255;
      if(o.getOpacity&&o.getOpacity()>0){sp.__baseAlpha=o.getOpacity();o.setOpacity(0);}
      else if(sp.__baseAlpha)sp.alpha=sp.__baseAlpha/255;
    }
    if(scene.__bossSprites)for(const [id,sp] of scene.__bossSprites)if(!alive.has(id)){sp.destroy();scene.__bossSprites.delete(id);}
  }
  function effects(scene){
    const sv=scene.getVariables(),foe=scene.getObjects('EnemyToken')[0];
    let g=scene.__bossFx;
    if(!g){g=new PIXI.Graphics();g.zIndex=8999;scene.getLayer('').getRendererObject().addChild(g);scene.__bossFx=g;}
    g.clear();if(!foe)return;
    const id=foe.getVariables().get('CombatId').getAsString(),k=VaultarisBosses.get(id);if(!k)return;
    const state=sv.get('BattleState').getAsString(),pending=sv.get('Boss6Pending').getAsBoolean();
    const active=pending||['RevealIntents','PresAttack','PresMove','AttackResolution'].includes(state);
    const seaColors={sea_octopus:0x68dbd7,sea_cathedral:0xff83b9,sea_admiral:0xeab66f,
      sea_bellhermit:0xe9d887,sea_diver:0x66a5ff,sea_voltqueen:0xc2a3ff,
      sea_leviathan:0xc79a71,sea_goldangler:0xffce57,sea_abysswhale:0x83d2f2,sea_octopusfinal:0x9fe4d8};
    const col=colors[k.style]||seaColors[k.style]||0x66dfdd,t=performance.now()/1000,pulse=(Math.sin(t*5)+1)/2;
    const tiles=scene.getObjects('Tile'),cells=sv.get('CommittedEnemyAffectedCells').toJSObject()||[];
    if(active)for(const c of cells){
      const tile=tiles.find(o=>{const v=o.getVariables();return Math.round(v.get('GX').getAsNumber())===c.X&&Math.round(v.get('GY').getAsNumber())===c.Y;});
      if(!tile)continue;
      const x=tile.getX(),y=tile.getY(),w=tile.getWidth(),h=tile.getHeight(),cx=x+w/2,cy=y+h/2,r=Math.min(w,h)*(.21+.10*pulse);
      g.lineStyle(2,col,.55+.35*pulse);g.drawRect(x+3,y+3,w-6,h-6);
      const sides={bell:12,ram:4,ink:4,coral:6,titan:8,brine:24,pearl:4,storm:3,captain:4,mill:8}[k.style]||8;
      g.lineStyle(2,col,.55);g.moveTo(cx+r,cy);
      for(let j=1;j<=sides;j++){const a=j*2*Math.PI/sides+t*.35;g.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r);}
      for(let j=0;j<4;j++){const a=j*Math.PI/2+t*.6;g.beginFill(col,.35+.35*pulse);g.drawRect(cx+Math.cos(a)*r-2,cy+Math.sin(a)*r-2,4,4);g.endFill();}
      if(k.style.startsWith('sea_')){
        const mode=k.style.slice(4),q=r*.7;
        g.lineStyle(2,col,.8);
        const line=(a,b,c,d)=>{g.moveTo(cx+a*q,cy+b*q);g.lineTo(cx+c*q,cy+d*q);};
        if(mode==='octopus'||mode==='octopusfinal'){
          for(let i=0;i<3;i++)g.drawArc?.(cx,cy,q*(i+1)/3,t+i*2,t+i*2+1.6);
          for(let i=0;i<3;i++){const a=t+i*2.1;line(0,0,Math.cos(a),Math.sin(a));}
        }else if(mode==='cathedral'){
          line(-1,1,0,-1);line(0,-1,1,1);line(-1,.3,1,.3);
        }else if(mode==='admiral'){
          line(-1,-.7,0,0);line(0,0,-1,.7);line(0,-.7,1,0);line(1,0,0,.7);
        }else if(mode==='bellhermit'){
          g.drawCircle(cx,cy,q*.55);line(0,-1,0,1);
        }else if(mode==='diver'){
          line(-1,0,1,0);line(0,-1,0,1);g.drawCircle(cx,cy,q*.35);
        }else if(mode==='voltqueen'){
          line(-1,-1,0,0);line(0,0,-.3,.1);line(-.3,.1,1,1);
        }else if(mode==='leviathan'){
          line(-1,-.3,-.2,.3);line(-.2,.3,.2,-.5);line(.2,-.5,1,.2);
        }else if(mode==='goldangler'){
          g.drawCircle(cx,cy,q*.7);line(0,-1,0,-.6);
        }else if(mode==='abysswhale'){
          for(const y of [-.5,0,.5]){line(-1,y,0,y+.2);line(0,y+.2,1,y);}
        }
      }
    }
    // Floating transparent insignia identify the boss and its remaining endurance.
    const x=foe.getX()+foe.getWidth()/2,y=foe.getY()+foe.getHeight()*.12-9;
    for(let i=0;i<4;i++){g.beginFill(i<sv.get('Boss6HP').getAsNumber()?col:0x36313b,.9);g.drawRect(x-19+i*10,y,8,4);g.endFill();}
    if(foe.getVariables().get('ShellHitsLeft').getAsNumber()>0){
      g.lineStyle(2,col,.7+.3*pulse);g.drawCircle(x,y-12,6+2*pulse);
      g.moveTo(x-5,y-12);g.lineTo(x,y-6);g.lineTo(x+5,y-12);
    }
  }
  function adventure(scene){
    VaultarisAnimatedArt.heroMotion(scene,false);
    const objs=scene.getObjects('EnemyBatch4');sprites(scene,objs,false);
    if(!bound.has(scene.getGame())){
      const game=scene.getGame();bound.add(game);
      window.addEventListener('pointerup',event=>{
        if(!(event.target instanceof HTMLCanvasElement))return;
        const sc=game.getSceneStack().getCurrentScene();if(!sc||sc.getName()!=='Adventure')return;
        const b=event.target.getBoundingClientRect(),gx=(event.clientX-b.left)*game.getGameResolutionWidth()/b.width,gy=(event.clientY-b.top)*game.getGameResolutionHeight()/b.height;
        const p=sc.getLayer('').convertCoords(gx,gy);
        for(const o of sc.getObjects('EnemyBatch4')){
          const id=o.getVariables().get('EnemyId').getAsString();
          if(VaultarisBosses.get(id)&&p[0]>=o.getX()&&p[0]<=o.getX()+o.getWidth()&&p[1]>=o.getY()&&p[1]<=o.getY()+o.getHeight()){
            sc.__bossNotice={id,until:performance.now()+6500,detail:true};break;
          }
        }
      },true);
    }
    const now=performance.now();scene.__bossNotices ||= new Set();
    for(const o of objs){
      const v=o.getVariables(),id=v.get('EnemyId').getAsString(),k=VaultarisBosses.get(id);
      if(k&&v.get('State').getAsString()==='Alerted'&&!scene.__bossNotices.has(o.getUniqueId())){
        scene.__bossNotices.add(o.getUniqueId());scene.__bossNotice={until:now+3200,id};
      }
    }
    let box=scene.__bossPopup;
    if(!scene.__bossNotice||now>scene.__bossNotice.until){if(box)box.visible=false;return;}
    const k=VaultarisBosses.get(scene.__bossNotice.id);
    if(!box){
      box=new PIXI.Container();box.zIndex=99999;const bg=new PIXI.Graphics();
      const txt=new PIXI.Text('',{fontFamily:'VaultarisPixel, Georgia, serif',fontSize:19,fill:0xffe5ab,wordWrap:true,wordWrapWidth:470});
      box.addChild(bg,txt);scene.getLayer('UI').getRendererObject().addChild(box);scene.__bossPopup=box;
    }
    const [bg,txt]=box.children;txt.text=scene.__bossNotice.detail?k.trigger+'\n'+[0,1,2,3,5,...(scene.getGame().getVariables().get('DiscoveredBehaviors').toJSObject().includes(VaultarisBosses.key(scene.__bossNotice.id,4))?[4]:[])].map(i=>k.names[i]+' — '+k.quips[i]).join('\n'):k.trigger;txt.position.set(16,13);
    bg.clear();bg.lineStyle(2,0xd5ae69,1);bg.beginFill(0x183036,.96);bg.drawRoundedRect(0,0,504,txt.height+26,8);bg.endFill();
    box.position.set(14,80);box.visible=true;
  }
  function battle(scene){sprites(scene,scene.getObjects('EnemyToken'),true);effects(scene);VaultarisAnimatedArt.hero(scene);VaultarisAnimatedArt.heroMotion(scene,true);VaultarisBosses.resetTurn(scene);}
  return {battle,adventure};
})();
