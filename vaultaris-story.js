// Story dialogue is deliberately limited to what each speaker knows.
globalThis.VaultarisStory = {
  npcs: [
    {id:'deckhand', name:'Deckhand', animation:'Deckhand_Idle', mapId:'level_11_tutorial',
      gx:5, gy:5, radius:1.6,
      once:[{id:'deckhand_father',text:'Your father? I sailed with him once. Brave fellow. When the sea turned ugly, he was always the last one aboard.'}],
      repeat:['Watch your footing on the wet planks. Ask if you need a hand.']},
    {id:'harbor_keeper', name:'Harbor Keeper', animation:'HarborKeeper_Idle', mapId:'waterdeck_12',
      gx:4, gy:27, radius:1.6,
      once:[{id:'keeper_ledger',text:'The ledger says your father held off the Great Octopus while the fleet escaped. He was declared dead after they returned.'},
        {id:'keeper_gold',text:'His death insurance was paid to your mother in gold. She kept asking whether anyone had seen him after the fleet fled.'}],
      repeat:['I can tell you what the ledger says. I wish it said more.']},
    {id:'deck_trainer', name:'Deck Trainer', animation:'DeckTrainer_Idle', mapId:'waterdeck_14',
      gx:4, gy:27, radius:1.6,
      once:[{id:'trainer_stance',text:'That stance… your mother taught you, didn’t she? She trained here. I have never seen anyone shoot faster.'},
        {id:'trainer_departure',text:'She took passage to the outer islands. She told me she would come back when her work was done.'}],
      repeat:['Keep your feet steady. Your mother would have noticed that little step.']},
    {id:'stone_merchant', name:'Stone Merchant', animation:'StoneMerchant_Idle', mapId:'waterdeck_16',
      gx:4, gy:29, radius:1.6,
      once:[{id:'merchant_supplies',text:'Your mother spent some of the insurance gold here on expedition supplies. She counted every coin twice.'},
        {id:'merchant_memory',text:'She was grieving, but she knew exactly what she needed. I hope she found what she was looking for.'}],
      repeat:['A good stone is worth carrying. Have a look in Skillstones when you’re ready.']},
    {id:'wandering_artificer', name:'Wandering Artificer', animation:'WanderingArtificer_Idle', mapId:'waterdeck_18',
      gx:4, gy:31, radius:1.6,
      once:[{id:'artificer_gear',text:'I reinforced her gun before she left. She asked whether an object could hold on to someone’s resentment.'},
        {id:'artificer_answer',text:'I told her old things carry marks of use. She looked at me as though she had hoped I meant something else.'}],
      repeat:['Fine work takes time. Your mother knew that better than most.']}
  ]
};
