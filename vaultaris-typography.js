/* Use the same pixel font for scene text and custom PIXI labels. */
globalThis.VaultarisTypography=(()=>{
  const file='4ed887fa224fadf24f2c8d74bd2c51a675c8400c8f026df79858008de8b134b5-TinyRPG-FineFantasyStrategies.ttf';
  let ready=Promise.resolve();
  function install(){
    const data=gdjs.projectData;
    const resource=data.resources.resources.find(r=>r.file===file);
    if(resource){
      const apply=objects=>{
        for(const o of objects||[]){
          if(o.type!=='TextObject::Text')continue;
          o.font=resource.name;
          if(o.content)o.content.font=resource.name;
        }
      };
      apply(data.objects);
      for(const layout of data.layouts)apply(layout.objects);
    }
    if(typeof FontFace!=='undefined'&&document.fonts){
      const face=new FontFace('VaultarisPixel','url("'+file+'")');
      document.fonts.add(face);
      ready=face.load().catch(()=>null);
    }
  }
  return {install,get ready(){return ready;}};
})();
