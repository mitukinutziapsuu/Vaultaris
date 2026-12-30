/* Keep exported text-based event targets aligned with their visible panels. */
globalThis.VaultarisButtonAudit=(()=>{
  const menus=['MainMenu','HeroSelect','Hub','IdleResults','Settings','CharacterSelect',
    'CharacterMenu','SkillManager','InsightStatus','AFKFarming','Almanac'];
  const aliases={Back:'BtnBack',Market:'BtnMarket',AttackMgr:'BtnAttackMgr',Equip:'BtnEquip',
    Buy:'BtnBuy',Confirm:'BtnConfirm',Cancel:'BtnCancel',ChangeWeapon:'BtnChangeWeapon',
    TutResetConfirm:'BtnResetTutConfirm',TutResetCancel:'BtnResetTutCancel'};
  function rectHit(panel,scene){
    if(!panel||panel.isHidden())return false;
    const input=scene.getGame().getInputManager(),layer=scene.getLayer(panel.getLayer());
    const p=layer.convertCoords(input.getCursorX(),input.getCursorY());
    return p[0]>=panel.getX()&&p[0]<=panel.getX()+panel.getWidth()&&
      p[1]>=panel.getY()&&p[1]<=panel.getY()+panel.getHeight();
  }
  function fit(label,panel){
    const w=panel.getWidth(),h=panel.getHeight();
    if(w<=0||h<=0)return;
    const max=Math.max(12,Math.min(42,Math.floor(h*.62)));
    const min=12,pad=Math.max(6,w*.045),text=label.getBehavior('Text').getText();
    // Reserve a small inset and allow long skill names to use two lines.
    label.setWrappingWidth(w-2*pad);label.setWrapping(true);
    label.setTextAlignment('center');
    label.setVerticalTextAlignment('top');
    // Measure the actual rendered glyph bounds at each candidate size.
    const key=[text,w,h,label.getFontName?.()||''].join('|');
    let best=label.__vaFitCache?.key===key?label.__vaFitCache.size:0;
    if(!best){
      let lo=min,hi=max;best=min;
      while(lo<=hi){
        const size=(lo+hi)>>1;label.setCharacterSize(size);
        if(label.getHeight()<=h*.86){best=size;lo=size+1;}
        else hi=size-1;
      }
      label.setCharacterSize(best);
      label.__vaFitCache={key,size:best,width:label.getWidth(),height:label.getHeight()};
    }
    label.setCharacterSize(best);
    const measured=label.__vaFitCache;
    label.setPosition(panel.getX()+(w-measured.width)/2,panel.getY()+(h-measured.height)/2+best*.08);
    return {text,size:best};
  }
  function fitRect(label,x,y,w,h){
    return fit(label,{getX:()=>x,getY:()=>y,getWidth:()=>w,getHeight:()=>h});
  }
  function before(scene){
    // Generated layout events use the original text anchors to place panels.
    // Restore those anchors before the events run, then fit again afterward.
    for(const [o,s] of scene.__vaButtonLabels||[]){
      o.setPosition(s.x,s.y);o.setCharacterSize(s.size);o.setTextAlignment(s.align);
      o.setVerticalTextAlignment(s.vertical);
      o.setWrappingWidth(s.wrapWidth);o.setWrapping(s.wrap);
    }
    scene.__vaButtonLabels=new Map();
  }
  function panelsOnly(scene){
    for(const panel of [...scene.getObjects('long_button'),...scene.getObjects('short_button')]){
      panel.__vaButtonScene=scene;
      if(!panel.__vaOriginalCursor){
        panel.__vaOriginalCursor=panel.cursorOnObject.bind(panel);
        panel.cursorOnObject=function(){return rectHit(this,this.__vaButtonScene);};
      }
    }
  }
  function after(scene){
    panelsOnly(scene);
    const panels=[...scene.getObjects('long_button'),...scene.getObjects('short_button')];
    for(const panel of panels){
      if(panel.isHidden())continue;
      const target=panel.getVariables().get('Target').getAsString();
      if(!target||target.startsWith('Slot'))continue;
      const name=aliases[target]||target;
      const label=scene.getObjects(name).find(o=>!o.isHidden()&&typeof o.setCharacterSize==='function');
      if(!label||!label.getBehavior('Text'))continue;
      const saved=scene.__vaButtonLabels ||= new Map();
      if(saved.has(label))continue;
      saved.set(label,{x:label.getX(),y:label.getY(),size:label.getCharacterSize(),
        align:label.getTextAlignment?.()||'left',vertical:label.getVerticalTextAlignment?.()||'top',
        wrap:label.isWrapping(),wrapWidth:label.getWrappingWidth()});
      if(!label.__vaOriginalCursor){
        label.__vaOriginalCursor=label.cursorOnObject.bind(label);
        label.cursorOnObject=function(){
          return this.__vaButtonPanel&&!this.isHidden()?rectHit(this.__vaButtonPanel,this.__vaButtonScene):false;
        };
      }
      label.__vaButtonPanel=panel;
      label.__vaButtonScene=scene;
      fit(label,panel);
    }
  }
  function install(){
    for(const name of menus){
      const code=gdjs[name+'Code'];
      if(!code||typeof code.func!=='function')continue;
      const original=code.func;
      code.func=function(scene){before(scene);const result=original.call(this,scene);after(scene);return result;};
    }
    for(const name of ['Battle','Adventure','LevelsList','LevelsPage2']){
      const code=gdjs[name+'Code'];if(!code||typeof code.func!=='function')continue;
      const original=code.func;
      const fitLabels=name==='Battle'||name==='Adventure';
      code.func=function(scene){
        if(fitLabels)before(scene);
        const result=original.call(this,scene);
        if(fitLabels)after(scene);else panelsOnly(scene);
        return result;
      };
    }
  }
  return {install,before,after,fit,fitRect,rectHit,panelsOnly};
})();
