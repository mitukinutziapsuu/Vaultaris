/* Conversations for the Octopus during the voyage. The first line on each
   floor is a story beat. The rest are optional and never reveal future events. */
globalThis.VaultarisOctopusDialogue=(()=>{
  const story={
    22:'My arms can hold you above the water. You only need to trust the surface a little.',
    23:'Those sails belonged to people who feared me. I remember trying to reach them.',
    24:'The bells used to guide ships home. I could hear them even under the waves.',
    25:'The deep water hurt the people I carried. I wish I had known how to help sooner.',
    26:'Keep clear of the bright reef. Its currents can sting even me.',
    27:'I used to shelter beneath these stones during storms. They were here long before us.',
    28:'A light in the dark can look like a friend. Please watch where it leads.',
    29:'I am afraid of what waits on that island. I still want you to find your mother.'
  };
  const local={
    22:[
      'The water is calmer here. I asked politely. I cannot promise it listened.',
      'That coral makes a fine hiding place for little fish. I have tried. I am less little.',
      'Put your feet where I point. Yes, that is an arm. No, the other one.',
      'I used to think ships were enormous. Then I tried carrying one. They are mostly noise.',
      'There is a sandbar ahead. It moves when the tide changes. Rather rude of it.',
      'The striped fish follow me for scraps. Today they are following you. You are popular!',
      'I can feel the reef through the water. It is like walking on a very complicated rug.',
      'You need not hold your breath when I carry you. I do enough of that for both of us.',
      'I tried waving to a crab with all my arms. It waved one claw. I think I lost.',
      'Some shells sound like the sea to you. To me they sound like an empty room.',
      'The tide is bringing us in. For once my feet and the sea agree.',
      'If you see a pearl, leave it be. Someone may still be growing it.'
    ],
    23:[
      'That torn sail looks familiar. I used to watch it from below.',
      'I thought a waving flag meant hello. I learned to look for the arrows first.',
      'The wrecks are quiet now. The people were not. I still remember them.',
      'I can read the current around a hull. Reading the writing on it is much harder.',
      'A sailor once called me a monster. Another asked if I could move his anchor. I liked him.',
      'That mast is still standing. Perhaps it has not heard the ship is gone.',
      'I never asked anyone to kneel. I wish they had looked at the water instead.',
      'Those ropes catch on my arms. I have accidentally worn more knots than I care to admit.',
      'I can show you where the fleet turned. They were very quick once they wanted to leave.',
      'The gulls steal from ships too. Somehow they get away with it.',
      'I carried people past these wrecks. I tried to keep their heads above the waves.',
      'That plank has been drifting for ages. I wonder if it thinks it is still a boat.'
    ],
    24:[
      'Hear that bell? I used to answer it with a tap. They stopped ringing after a while.',
      'The sound travels farther underwater. A bell is a very loud neighbor down here.',
      'I tried ringing that one with a shell. The shell has retired.',
      'A little bell used to mean the harbor was safe. I wish I could hear that one again.',
      'The echo comes back twice here. I like to imagine someone is answering.',
      'Do not stand under the broken bell. I would hate to introduce you to it personally.',
      'The coral grows around the metal. Even the sea keeps old things company.',
      'I can feel a bell through the tips of my arms. That is eight ears for one sound.',
      'There was a keeper who polished every bell. I hope they found a quieter job.',
      'A fish lives inside that bell. It has the best doorbell in the sea.',
      'The bells once guided me through a storm. I remember which note meant home.',
      'You can hear the small bells after the big ones stop. They are shy, like me.'
    ],
    25:[
      'The water gets heavier below us. I will keep you near the surface.',
      'I took someone down there to hide. I did not know how badly the depth would hurt them.',
      'My arms can feel a change in pressure before my eyes can see it.',
      'That trench is deep enough to keep a secret. I would rather it kept the cold.',
      'I thought deeper meant safer. I have had a long time to think about that mistake.',
      'The little pale fish have very large eyes. I understand wanting a better look.',
      'We can rest in this current. It does most of the swimming for me.',
      'A bubble escaped from my arm once. I spent a whole morning trying to find it.',
      'There is a shelf below us. The sea drops away very quickly after that.',
      'I do not mind the dark. I do mind not being able to see whether you are all right.',
      'If the water feels cold, tell me. I can turn toward the warmer shallows.',
      'That low rumble is the trench. No, it is not my stomach. This time.'
    ],
    26:[
      'The bright coral can sting. I will steer around it, even if it looks pretty.',
      'I used to touch the blue tips to see them glow. I stopped after the third lesson.',
      'Those little flashes are beautiful from here. From up close they are a terrible idea.',
      'The fish know which branches to avoid. I wish they would teach a class.',
      'That current is warm. The next one may make your toes curl.',
      'I can carry you around the reef. I have excellent experience with going around things.',
      'A tiny crab lives among those sparks. I admire its confidence from a distance.',
      'The water tastes of metal here. That is a good sign to keep our arms in.',
      'I thought the glow was a greeting. It was a warning. I am better at greetings now.',
      'The coral looks like a garden someone forgot to water. The sea disagrees.',
      'Do not let the little lights distract you. They distracted me for a whole afternoon.',
      'If I twitch, it is the current. Mostly. I still remember that blue branch.'
    ],
    27:[
      'Those stones make a good shelter in storms. I used to sleep beneath the largest.',
      'That arch has a passage underneath. I can feel the current going through it.',
      'The stone looks asleep. I would prefer it stayed that way.',
      'I once got one arm stuck in a crack. Seven arms are plenty until you need the eighth.',
      'The little fish hide behind the pillars when the surf comes in.',
      'That shelf catches the waves before they reach us. A very good neighbor.',
      'The rock has grown smooth on this side. The other side has opinions about my skin.',
      'I have a favorite hollow here. It is too small now. I miss being that small.',
      'If the arch hums, it is the water passing through. I tried humming back.',
      'I once mistook a stone for a sleeping crab. The crab was insulted.',
      'The island has not moved in all the years I have known it. I have checked.',
      'A good rock never asks why you are hiding. I appreciate that.'
    ],
    28:[
      'A light in the dark can be a friend. It can also have a very large mouth.',
      'That glow moves against the current. Let us leave it to its business.',
      'I followed a little light once. It led me to a very hungry fish.',
      'Some lights blink in pairs. I prefer the ones that do not blink at all.',
      'I can guide you past the dark channel. Stay close enough that I can see you.',
      'The bright fish are lovely. Their dinner guests are less lovely.',
      'I tried making a lantern out of a shell. The shell was not interested.',
      'There is a warm light near the trench. I do not think it is a fireplace.',
      'The little lights make the water look like a night sky. A night sky with teeth.',
      'I know a safe current through here. It does not glitter, which is a good sign.',
      'That flash was farther away than it looked. The dark makes judging distance difficult.',
      'I like your footsteps better than those lights. I know exactly who they belong to.'
    ],
    29:[
      'The island is close now. I wish the voyage could last a little longer.',
      'I am afraid of what waits there. I will still help you get to your mother.',
      'You have gotten better at standing on my arms. I have gotten better at holding still.',
      'The waves sound different near the island. I miss the small ones already.',
      'I used to travel alone. It is strange how quiet that sounds to me now.',
      'When you find her, will you tell her about the fish that followed us?',
      'I hope she likes the sea. I have a few good stories about it now.',
      'You never did ask which of my arms is my favorite. They all insist it is them.',
      'I am trying not to look worried. Having this many arms makes that difficult.',
      'The shore is near. You can hold on a little longer if you like.',
      'I thought you might stop being angry with me one day. I am glad I waited.',
      'If you need a friend on that island, remember you have one out here.'
    ]
  };
  const shared=[
    'Did you see that fish? It looked at me as if I owed it money.',
    'I have eight arms and still manage to drop things.',
    'The sea is salty. I have been investigating for years.',
    'A crab borrowed a shell from me once. I am still waiting for the return.',
    'I waved at you earlier. That was the whole wave. Sorry it was so big.',
    'The small fish like hiding beneath me. You can hide there too, if you need to.',
    'I can keep you dry. Mostly. Please do not ask the waves for their opinion.',
    'I tried counting the fish. They kept swimming past twice.',
    'A gull landed on my head once. I was a very good island for three minutes.',
    'That bubble was not me. I would tell you if it was.',
    'I like the sound of your footsteps. It means you are still here.',
    'Do you ever wonder where the waves go after the shore? I do.',
    'If you need a lift, just say so. I am already holding you up, but still.',
    'The fish tell terrible jokes. Mostly they just open and close their mouths.',
    'I can feel the tide turning. It has much better timing than I do.',
    'I found a lovely shell. I put it back. It looked busy being a shell.',
    'You can tell me if you are scared. I get scared too.',
    'I tried waving with one arm. The others took it personally.'
  ];
  function line(floor,index,visit=0){
    const pool=[...local[floor],...shared];
    return pool[(Math.abs(index)+Math.max(0,visit)*7)%pool.length];
  }
  return {story,local,shared,line};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=globalThis.VaultarisOctopusDialogue;
