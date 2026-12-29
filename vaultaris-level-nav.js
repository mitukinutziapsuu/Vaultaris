globalThis.VaultarisLevels = {
  update(scene, initialPage) {
    const ui=scene.getLayer('UI'), game=scene.getGame(), gv=game.getVariables();
    const W=ui.getCameraWidth(), H=ui.getCameraHeight(), L=ui.getCameraX()-W/2, T=ui.getCameraY()-H/2;
    const state=scene.__levelNav || (scene.__levelNav={page:initialPage,down:false,pressed:'',buttons:[],selected:0});
    if (!state.ready) {
      state.ready=true;
      for (const n of ['long_button','short_button','PanelStandard','PanelWide','PanelStrip','BtnTabPanel'])
        for(const o of scene.getObjects(n)) o.hide(true);
      for (const n of ['MenuBg','MenuDim']) for(const o of scene.getObjects(n)) {
        o.setPosition(L,T); o.setWidth(W); o.setHeight(H);
      }
      const template=initialPage===1?'LevelSlot1':'Slot11';
      for(let i=0;i<10;i++) {
        const name=initialPage===1?'LevelSlot'+(i+1):'Slot'+(i+11);
        const label=scene.getObjects(name)[0];
        const button=scene.createObject('long_button');
        button.setLayer('UI'); button.setZOrder(4);
        state.buttons.push({button,label});
      }
      for(let i=0;i<4;i++) {
        const button=scene.createObject('long_button'), label=scene.createObject(template);
        button.setLayer('UI'); button.setZOrder(4); label.setLayer('UI'); label.setZOrder(5);
        state.buttons.push({button,label});
      }
      const title=scene.getObjects(initialPage===1?'LevelsTitleText':'TitleText')[0];
      state.title=title;
      for(const n of ['BtnBackLevels','BtnBack','BtnPageNext','BtnStartAdventure','LevelPopupText','PanelStandard','PanelWide','PanelStrip','BtnTabPanel'])
        for(const o of scene.getObjects(n)) o.hide(true);
    }
    const title=state.title;
    if(title){ title.hide(false); title.setPosition(L+20,T+18); title.setWrapping(true); title.setWrappingWidth(W-40);
      title.setTextAlignment('center'); title.setCharacterSize(36); title.getBehavior('Text').setText('Adventure — Levels  ·  '+((state.page-1)*10+1)+'–'+state.page*10); title.setZOrder(6); }
    const listW=Math.min(560,Math.max(160,W*.52)), sideW=Math.min(220,Math.max(80,(W-listW-48)/2-12));
    const x=L+(W-listW)/2, gap=8, top=T+100, rowH=Math.max(20,Math.min(64,(H-198-9*gap)/10));
    const hits=[];
    const place=(i,tag,txt,xx,yy,w,h,enabled=true,disabledOpacity=90)=>{
      const {button,label}=state.buttons[i];
      button.hide(false);button.setPosition(xx,yy);button.setSize(w,h);button.setOpacity(enabled?255:disabledOpacity);
      VaultarisExportUi.buttonTexture(button,'assets/Buttons_batch2/Button_Long_Normal.png',scene);
      label.hide(false);label.setPosition(xx,yy+Math.max(2,(h-30)/2));label.setWrapping(true);label.setWrappingWidth(w);
      label.setTextAlignment('center');label.setCharacterSize(Math.min(30,h*.65));label.setOpacity(enabled?255:(disabledOpacity===90?100:disabledOpacity));
      label.getBehavior('Text').setText(txt);label.setZOrder(5);
      if(enabled) hits.push({tag,x:xx,y:yy,w,h});
    };
    const progression=gv.get('LevelProgression');
    for(let i=0;i<10;i++){
      const n=(state.page-1)*10+i+1, d= n<=progression.getChildrenCount()?progression.getChildAt(n-1):null;
      const unlocked=!!d && d.hasChild('IsUnlocked') && d.getChild('IsUnlocked').getAsBoolean();
      place(i,'level'+n,'Level '+n+(d?'':' · Unavailable'),x,top+i*(rowH+gap),listW,rowH,unlocked);
    }
    place(10,'back','< Back',x,T+48,Math.min(150,listW),42);
    const mid=top+4*(rowH+gap);
    if(state.page>1) place(11,'prev','< '+((state.page-2)*10+1)+'–'+((state.page-1)*10),x-sideW-10,mid,sideW,Math.min(64,rowH+10));
    else {state.buttons[11].button.hide(true);state.buttons[11].label.hide(true);}
    if(state.page<3) place(12,'next', (state.page*10+1)+'–'+((state.page+1)*10)+' >',x+listW+10,mid,sideW,Math.min(64,rowH+10));
    else {state.buttons[12].button.hide(true);state.buttons[12].label.hide(true);}
    const selected=state.selected && state.selected<=progression.getChildrenCount()?progression.getChildAt(state.selected-1):null;
    const canContinue=!!selected && selected.hasChild('IsUnlocked') && selected.getChild('IsUnlocked').getAsBoolean() && state.selected<=gv.get('LevelMapOrder').getChildrenCount();
    place(13,'continue','Continue Adventure',x,top+10*rowH+9*gap+12,listW,48,canContinue,51);
    const im=game.getInputManager(), touches=(im.getAllTouchIdentifiers()||[]).filter(t=>t!==1);
    let down=im.isMouseButtonPressed(0), mx=im.getMouseX(), my=im.getMouseY();
    if(touches.length){down=true;mx=im.getTouchX(touches[0]);my=im.getTouchY(touches[0]);}
    const p=[mx,my];ui.convertCoords(mx,my,0,p);
    const hit=hits.find(r=>p[0]>=r.x&&p[0]<=r.x+r.w&&p[1]>=r.y&&p[1]<=r.y+r.h)?.tag||'';
    if(down&&!state.down)state.pressed=hit;
    if(!down&&state.down&&hit&&hit===state.pressed){
      if(hit==='back') gdjs.evtTools.runtimeScene.replaceScene(scene,'CharacterMenu',false);
      else if(hit==='prev')state.page--;
      else if(hit==='next')state.page++;
      else if(hit==='continue' && canContinue){
        const sv=scene.getVariables();
        sv.get('SelectedLevelId').setString(selected.getChild('LevelId').getAsString());
        // Reuse the original Continue Adventure save and entry path on both pages.
        gdjs.LevelsListCode.userFunc0x5af7780(scene);
        gdjs.evtTools.runtimeScene.replaceScene(scene,'Adventure',false);
      } else if(hit.startsWith('level')){
        state.selected=Number(hit.slice(5));
        scene.getVariables().get('SelectedLevelId').setString(progression.getChildAt(state.selected-1).getChild('LevelId').getAsString());
      }
    }
    state.down=down;
    gdjs.evtsExt__VaultarisMusic__RequestMenuMusic.func(scene,null);
  }
};
