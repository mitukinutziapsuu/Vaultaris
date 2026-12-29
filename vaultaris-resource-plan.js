// The export includes editor import sheets with no runtime instances. Exclude
// their exclusive frames from scene preloads, keeping frames shared by any
// runtime object. The original assets and object definitions remain intact.
(() => {
  // One shared menu background, kept separate from Adventure and Battle art.
  const menuFile = 'assets/Vaultaris_Cream_Dungeon.webp';
  const resources = gdjs.projectData.resources.resources;
  if (!resources.some(r=>r.name===menuFile))
    resources.push({name:menuFile,file:menuFile,kind:'image',metadata:'',smoothed:false,userAdded:false});
  const backgrounds=[...gdjs.projectData.objects.filter(o=>o.name==='MenuBg'),
    ...gdjs.projectData.layouts.flatMap(l=>l.objects.filter(o=>o.name==='MenuBg'))];
  for (const bg of backgrounds) for (const anim of bg.animations || [])
    for (const dir of anim.directions || []) for (const sprite of dir.sprites || []) sprite.image=menuFile;
  for (const layout of gdjs.projectData.layouts) {
    if (!layout.instances.some(o=>o.name==='MenuBg')) continue;
    if (!layout.usedResources.some(r=>r.name===menuFile)) layout.usedResources.push({name:menuFile});
  }
  // The imported NPC sheets are resources in the export. Bind them to real
  // looping animations instead of using the generic player sprite as a stand-in.
  const adventure = gdjs.projectData.layouts.find(layout => layout.name === 'Adventure');
  const npcObject = adventure?.objects.find(object => object.name === 'NpcToken');
  const portrait = adventure?.objects.find(object => object.name === 'NpcPortrait');
  if (npcObject && portrait) {
    const template = npcObject.animations[0];
    const resources = gdjs.projectData.resources.resources;
    for (const name of ['Deckhand','HarborKeeper','DeckTrainer','StoneMerchant','WanderingArtificer']) {
      const originals = resources.filter(r => r.name.includes('NPCs_' + name + '_Idle_frame_'))
        .sort((a,b) => a.name.localeCompare(b.name));
      if (originals.length !== 12) throw Error('Incomplete NPC idle animation: ' + name);
      const frames = originals.map((_,i) => {
        const file = 'assets/vaultaris-npc/' + name + '_Idle_' + String(i+1).padStart(2,'0') + '.png';
        const resource = {name:file,file,kind:'image',metadata:'',smoothed:false,userAdded:false};
        resources.push(resource);
        return resource;
      });
      const animation = JSON.parse(JSON.stringify(template));
      animation.name = name + '_Idle';
      animation.useMultipleDirections = false;
      animation.directions = [{looping:true, timeBetweenFrames:0.12, sprites:frames.map(r => ({
        image:r.name, points:[], originPoint:{name:'origine',x:0,y:0},
        centerPoint:{automatic:true,name:'centre',x:0,y:0},
        hasCustomCollisionMask:false, customCollisionMask:[]
      }))}];
      npcObject.animations.push(animation);
      portrait.animations.push(JSON.parse(JSON.stringify(animation)));
      for (const frame of frames) {
        if (!adventure.usedResources.some(r=>r.name===frame.name)) adventure.usedResources.push({name:frame.name});
      }
    }
  }
  const imports = {
    HeroSelect: ['AnimationPNGs_Batch2'],
    Adventure: ['Animation_batch3', 'Animations_batch4'],
  };
  const frames = object => (object.animations || []).flatMap(animation =>
    (animation.directions || []).flatMap(direction => (direction.sprites || []).map(frame => frame.image)));
  for (const layout of gdjs.projectData.layouts) {
    const names = imports[layout.name];
    if (names) {
      const unused = new Set(names.filter(name => !layout.instances.some(instance => instance.name === name)));
      const candidates = new Set(layout.objects.filter(object => unused.has(object.name)).flatMap(frames));
      for (const object of layout.objects) {
        if (!unused.has(object.name)) for (const frame of frames(object)) candidates.delete(frame);
      }
      layout.usedResources = layout.usedResources.filter(resource => !candidates.has(resource.name));
    }
    // Avoid starting large scene loads while the player is still in the menu.
    if (['Battle', 'Adventure', 'HeroSelect'].includes(layout.name)) layout.resourcesPreloading = 'on-demand';
  }
})();
