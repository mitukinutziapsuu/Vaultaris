/* Scene transitions for the exported game. Scene changes retain their original semantics. */
globalThis.VaultarisLoading = (() => {
  let active=null, installed=false;
  const paths=['assets/Loading/levels-1-10.jpg','assets/Loading/levels-11-20.jpg','assets/Loading/levels-21-30.jpg'];
  const tips=[
    'Movement and attacks resolve in separate phases. Lock movement first.',
    'A forced charge must be released when its next turn arrives.',
    'A full Parry charge can deflect an incoming hit.',
    'Observe enemy behaviors to reveal their mechanics in the Almanac.',
    'Step onto checkpoints to update your respawn location.',
    'A skill stone is consumed when you learn or limit break a skill.',
    'Watch the marked tiles before committing an action.',
    'The Skill Manager lets you equip learned skills in Skill 1 and Skill 2.',
    'Some enemies leave blocking props on the battlefield.',
    'An enemy with a lit Parry indicator can deflect your next hit.'
  ];
  const group=n=>Math.max(0,Math.min(2,Math.floor((n-1)/10)||0));
  const level=(game,target)=>{
    const v=game.getVariables();
    if(target==='LevelsPage2')return 11;
    return parseInt((v.get('CurrentLevelId').getAsString().match(/\d+/)||[1])[0],10)||1;
  };
  function install(){
    if(installed)return; installed=true;
    const original=gdjs.RuntimeScene.prototype.requestChange;
    const nativeLoad=gdjs.RuntimeGame.prototype._loadAssetsWithLoadingScreen;
    gdjs.RuntimeGame.prototype._loadAssetsWithLoadingScreen=async function(first,task,progress){
      if(!active?.sent)return nativeLoad.call(this,first,task,progress);
      // The transition overlay already owns the screen while GDevelop loads the scene.
      const wasPaused=this._paused;this.pause(true);
      try {
        await task(async (done,total)=>{
          const pct=total?Math.floor(100*done/total):100;
          progress?.(pct);active?.sceneProgress?.(pct/100);
        });
      } finally {this.pause(wasPaused);}
    };
    const step=gdjs.RuntimeScene.prototype.renderAndStep;
    gdjs.RuntimeScene.prototype.renderAndStep=function(...args){
      const changed=step.apply(this,args);
      if(active?.scene===this && active.prepared){
        const job=active;job.prepared=false;
        // Requests must be issued inside the frame that the scene stack consumes.
        original.call(this,job.type,job.target);job.poll();
        return true;
      }
      if(active?.scene===this && !active.sent && performance.now()>=active.due){
        const job=active;job.sent=true;
        VaultarisStreaming.prepare(this.getGame(),job.target,p=>job.progress?.(p)).then(()=>{
          job.prepared=true;
        }).catch(()=>{job.prepared=true;});
      }
      return changed;
    };
    const style=document.createElement('style');
    style.textContent=`
    @font-face{font-family:VaultarisFantasy;src:url("4ed887fa224fadf24f2c8d74bd2c51a675c8400c8f026df79858008de8b134b5-TinyRPG-FineFantasyStrategies.ttf") format("truetype");font-display:swap}
    #va-loading{position:fixed;inset:0;z-index:2147483000;opacity:0;pointer-events:auto;background:#101b24 center/cover no-repeat;display:flex;align-items:flex-end;justify-content:center;color:#fff3d3;font-family:VaultarisFantasy,Georgia,serif;transition:opacity 300ms ease;overflow:hidden}
    #va-loading .shade{position:absolute;inset:0;background:linear-gradient(transparent 38%,rgba(8,19,27,.42) 65%,rgba(8,19,27,.94))}
    #va-loading .content{position:relative;width:min(420px,72vw);margin-bottom:5vh;text-align:center;text-shadow:0 2px 4px #13202b}
    #va-loading .title{font-size:clamp(18px,2vw,26px);color:#ffe4a3;letter-spacing:.04em;margin-bottom:10px}
    #va-loading .tip{font-size:clamp(14px,1.6vw,23px);line-height:1.4;margin:8px 0 14px}
    #va-loading .track{height:8px;border:2px solid #cfad69;border-radius:5px;background:#182e38;overflow:hidden}
    #va-loading .fill{height:100%;width:0;background:linear-gradient(90deg,#318d9f,#a8f1e7);transition:width 150ms linear}
    #va-loading .percent{font-size:16px;margin-top:8px;color:#f5dfad}`;
    document.head.appendChild(style);
    for(const p of paths){const img=new Image();img.src=p;}
    gdjs.RuntimeScene.prototype.requestChange=function(type,target){
      const scene=this, game=scene.getGame(), C=gdjs.SceneChangeRequest;
      const from=scene.getName();
      const show=(from==='MainMenu' && ['CharacterSelect','Adventure'].includes(target)) ||
        (['CharacterMenu','CharacterSelect'].includes(from) && target==='Adventure') ||
        (target==='Battle'&&!VaultarisStreaming.ready(game,'Battle')) ||
        (['LevelsList','LevelsPage2'].includes(from) && target==='Adventure');
      if(!show)return original.call(scene,type,target);
      if(![C.REPLACE_SCENE,C.CLEAR_SCENES,C.PUSH_SCENE,C.POP_SCENE].includes(type))
        return original.call(scene,type,target);
      if(active){if(active.scene!==scene && active.sent)active.next={scene,type,target};return;}
      if(target && !game.hasScene(target))return original.call(scene,type,target);
      const n=level(game,target), el=document.createElement('div');
      el.id='va-loading';el.style.backgroundImage='url("'+paths[group(n)]+'")';
      el.innerHTML='<div class="shade"></div><div class="content"><div class="title">Loading</div><div class="tip"></div><div class="track" role="progressbar" aria-valuemin="0" aria-valuemax="100"><div class="fill"></div></div><div class="percent">0%</div></div>';
      el.querySelector('.tip').textContent=tips[Math.floor(Math.random()*tips.length)];
      document.body.appendChild(el);active={el,scene,type,target,due:performance.now()+320,sent:false};
      const fill=el.querySelector('.fill'), pct=el.querySelector('.percent'), bar=el.querySelector('.track');
      let progress=0;
      const setProgress=p=>{progress=Math.max(progress,Math.min(1,p));fill.style.width=(progress*100)+'%';pct.textContent=Math.round(progress*100)+'%';bar.setAttribute('aria-valuenow',Math.round(progress*100));};
      active.progress=p=>setProgress(.05+.65*p);
      active.sceneProgress=p=>setProgress(.70+.25*p);
      requestAnimationFrame(()=>requestAnimationFrame(()=>{el.style.opacity='1';}));
      active.poll=()=>{
        setProgress(.15);
        if(target){try{game.prioritizeLoadingOfScene(target);}catch{}}
        const start=performance.now();
        function poll(){
          const current=game.getSceneStack().getCurrentScene();
          const ready=current && current!==scene && (!target||current.getName()===target);
          let p=0;try{if(target)p=game.getSceneLoadingProgress(target)||0;}catch{}
          if(!ready && performance.now()-start<30000){setProgress(.15+.75*Math.max(0,Math.min(1,p)));requestAnimationFrame(poll);return;}
          setProgress(1);
          setTimeout(()=>{
            const canvas=document.querySelector('canvas');
            if(canvas && current){
              const adventure=current.getName()==='Adventure';
              const frames=adventure?[{transform:'translateY(-14%)'},{transform:'translateY(0)'}]:[{transform:'translateX(100%)'},{transform:'translateX(0)'}];
              canvas.animate(frames,{duration:420,easing:'cubic-bezier(.2,.7,.25,1)'});
            }
            el.style.opacity='0';
            setTimeout(()=>{const next=active?.next;el.remove();active=null;
              if(next && game.getSceneStack().getCurrentScene()===next.scene)next.scene.requestChange(next.type,next.target);},320);
          },120);
        }
        requestAnimationFrame(poll);
      };
    };
  }
  function startup(game){
    const el=document.createElement('div');el.id='va-loading';
    el.style.backgroundImage='url("'+paths[group(level(game))]+'")';
    el.innerHTML='<div class="shade"></div><div class="content"><div class="title">Loading</div><div class="tip"></div><div class="track" role="progressbar"><div class="fill"></div></div><div class="percent">Preparing assets…</div></div>';
    el.querySelector('.tip').textContent='Tip · '+tips[Math.floor(Math.random()*tips.length)];
    document.body.appendChild(el);requestAnimationFrame(()=>{el.style.opacity='1';});
    return ()=>{el.querySelector('.fill').style.width='100%';el.querySelector('.percent').textContent='100%';
      requestAnimationFrame(()=>{el.style.opacity='0';setTimeout(()=>el.remove(),320);});};
  }
  return {install,startup,group,paths};
})();
