// Almanac labels for the actions actually used by the sea combat planner.
globalThis.VaultarisSeaSkillTags=(()=>{
  const tags=(...values)=>[...new Set(values.filter(Boolean))];
  const effects=k=>[k.shield&&'Buff',k.prop&&'Props',k.debuff&&'Debuff',k.control&&'Control'].filter(Boolean);
  const moving=m=>m&&m!=='none';
  const boss={
    octopus:[['Attack','Special'],['Attack'],['Attack'],['Movement'],['Attack','Special']],
    cathedral:[['Attack','Special'],['Attack'],['Attack'],['Movement'],['Attack','Special']],
    admiral:[['Attack','Special'],['Attack'],['Attack'],['Movement'],['Attack','Special']],
    bellhermit:[['Attack','Special'],['Attack'],['Attack'],['Movement'],['Attack','Special']],
    diver:[['Attack','Special'],['Attack'],['Attack'],['Movement'],['Attack','Special']],
    voltqueen:[['Attack','Special'],['Attack'],['Attack'],['Movement'],['Attack','Special']],
    leviathan:[['Attack','Special'],['Attack'],['Attack'],['Movement'],['Attack','Special']],
    goldangler:[['Attack','Special'],['Attack'],['Attack'],['Movement'],['Attack','Special']],
    abysswhale:[['Attack','Special'],['Attack'],['Attack'],['Movement'],['Attack','Special']],
    octopusfinal:[['Attack','Special'],['Attack'],['Attack'],['Movement'],['Attack','Special']]
  };
  function bossTags(id,index){
    const base=boss[id.replace(/^boss_sea_/,'')]?.[index]||[];
    const name=globalThis.VaultarisBosses?.get(id)?.names[index];
    return tags(...base,hasProp(id.replace('boss_sea_','sea_'),name)&&'Props');
  }
  function hasProp(art,name){
    const p=globalThis.VaultarisSeaPropCatalog?.[art];
    const norm=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]/g,'').replace(/reversal$/,'');
    return !!p&&!!name&&norm(p.skill)===norm(name);
  }
  function creatureTags(id,kind){
    const k=VaultarisWaterKits[id];if(!k||!id.startsWith('enemy_sea_'))return [];
    const art=id.replace(/^enemy_sea_/,'sea_');
    const row=VaultarisSeaCreatures.rows[Number(k.shape.slice(4))];
    if(kind==='routine')return tags('Attack',moving(k.move)&&'Movement',hasProp(art,row?.[1])&&'Props');
    if(kind==='alternate')return k.alt?tags('Attack',hasProp(art,row?.[1]+' Reversal')&&'Props'):[];
    if(kind==='movement')return moving(k.move)?['Movement']:[];
    if(kind==='tell'||kind==='release'){
      const attack=!(k.prop||k.debuff||k.control)||k.attackAfter;
      return tags(attack&&'Attack',moving(k.cmove)&&'Movement','Special',...effects(k),
        hasProp(art,k.charge)&&'Props');
    }
    return [];
  }
  function skills(id){
    if(id.startsWith('boss_sea_')){
      const k=globalThis.VaultarisBosses?.get(id);
      return k?k.names.slice(0,5).map((name,i)=>({name,tags:bossTags(id,i)})):[];
    }
    const k=VaultarisWaterKits[id];if(!k||!id.startsWith('enemy_sea_'))return [];
    const row=VaultarisSeaCreatures.rows[Number(k.shape.slice(4))];
    const entries=[[row[1],'routine'],[k.charge,'release']];
    if(k.alt)entries.push([row[1]+' Reversal','alternate']);
    if(moving(k.move))entries.push([id.replace(/^enemy_sea_/,'').replace(/_/g,' ')+' Step','movement']);
    return entries.map(([name,kind])=>({name,tags:creatureTags(id,kind)}));
  }
  function label(values){return values.length?' ['+values.join(' · ')+']':'';}
  return {bossTags,creatureTags,skills,label};
})();
