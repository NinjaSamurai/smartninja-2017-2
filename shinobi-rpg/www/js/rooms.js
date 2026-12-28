'use strict';
/* ===== Behind the doors =====
   Who sits in the houses, what they are in the middle of, and what they say to somebody with ash on his sandals.
   The rooms themselves are MAPS.r_* (maps.js); their furniture is built by tools/assets/rooms.py.
   Everybody indoors sits on the floor: men cross-legged, women on their heels, and a guest who may have to leave in a hurry with one knee up. */
const RID = ['inn', 'shop', 'tea', 'smith', 'mag', 'home', 'drug', 'mask', 'store']; for (const r of RID) MARKS['r_' + r] = [];
const at_ = (X, Y, d, pose) => [X - .5, Y - .8125, d, pose];                                    // a place in the room, in tiles from its corner
const lives_in = (r, ...L) => { MAPS['r_' + r].npcs = L.map(n => { const q = n.at_; delete n.at_; return Object.assign(n, { x: q[0], y: q[1], dir: q[2] || 'down', pose: q[3] || null, seat: 0 }); }); };
Object.assign(PORTRAIT, { Cook: 'villager2', Traveller: 'woman2', "Shopkeeper's Wife": 'mother', Boy: 'child', 'Tea Girl': 'haru', 'Salt Carrier': 'villager', 'Old Soldier': 'ronin', Farmer: 'villager', Carpenter: 'villager2', Wife: 'woman2', Girl: 'child', Striker: 'villager', 'Mask Carver': 'hoshi', 'Hall Guard': 'gate_guard' });
Object.assign(NAMECOL, { Girl: '#e8c4b0', Wife: '#e0c0c8', 'Mask Carver': '#d8ccb0' });

/* ---------------------------------------------------------------- going in and coming out */
async function indoors(r) {
  const id = 'r_' + r, e = MAPS[id].exits[0]; Snd.sfx('slide'); await fadeOut(.26); await loadMap(id, 0, 0, 'up', (e.x + 1) * 16, (e.y - 1) * 16 + 13); G.busy = true; await fadeIn(.4);
  if (typeof MAPS[id].onEnter === 'function') await MAPS[id].onEnter();
}
/* a door on the street: what stands there now replaces what was only a sentence before */
const doorTo = (m, x, y, run, o) => { MAPS[m].events = MAPS[m].events.filter(e => !(e.type === 'door' && e.x === x && e.y === y && !e.cond)); MAPS[m].events.push(Object.assign({ type: 'door', x, y, run }, o)); };
doorTo('town', 6, 4, () => indoors('inn')); doorTo('town', 14, 4, () => indoors('shop')); doorTo('town', 28, 4, () => indoors('tea')); doorTo('town', 5, 10, () => indoors('smith')); doorTo('town', 30, 10, () => indoors('mag'));
const kuroHere = () => (G.party || []).some(c => c.kind === 'kuro' && !c.down);

/* ---------------------------------------------------------------- KAGENUMA: the storehouse */
doorTo('village', 29, 13, async () => { if (!F('gonbei')) { await say('The storehouse door has warped shut in the heat. The old man sits in its shadow, as if guarding it.'); return; } if (!F('storeIn')) { setF('storeIn'); await say('The door has warped in the heat. You put your shoulder to it, and it gives all at once.'); } await indoors('store'); });
const kuroHides = () => F('gonbei') && !F('kuroJoined');
lives_in('store',
  { id: 'kuroN', spr: 'kuro', as: 'Kuro', at_: at_(7.55, 3.75, 'left', 'lie'), alert: 1, up: .10, cond: kuroHides, talk: () => kuroInside() },
  { id: 'gonbeiN', spr: 'gonbei', as: 'Gonbei', at_: at_(5.6, 3.45, 'left', 'agura'), cond: () => skyNow('village') === 'night' && !F('end'), talk: () => gonbeiSupper() },
  { id: 'haruN', spr: 'haru', as: 'Haru', at_: at_(4.5, 2.45, 'down', 'seiza'), cond: () => lives('haru')() && skyNow('village') === 'night', talk: () => say('Haru', once('i_haruN') ? 'Tadashi talks to the frogs. I told him, they are not that bat. He says one has to start somewhere.' : 'It is strange, a roof that nobody asks money for. I keep putting twenty mon beside the pillow. The old man keeps putting them back in my sandal.') },
  { id: 'kotaN', spr: 'child', as: 'Kota', at_: at_(3.45, 3.5, 'right', 'agura'), cond: () => lives('kota')() && skyNow('village') === 'night', talk: () => say('Kota', once('i_kotaN') ? 'Grandfather says somebody used to hit that post with a stick, every night, when she thought everyone was asleep.' : 'He\'s not my real grandfather. He said so. He said it and then he gave me his fish.') },
  { id: 'prisN', spr: 'woman2', as: 'Prisoner', at_: at_(2.0, 2.6, 'right', 'seiza'), cond: () => lives('pris')() && skyNow('village') === 'night', talk: () => say('Prisoner', 'There are nine of us and one pot. In the cage there were nine of us and no pot. I think about that every evening, and then I eat.') });
async function kuroInside() {
  if (F('kuroJoined')) return; const k = npcById('kuroN'), O = [['Say his name', 0], ['Hold out your hand', 1], ['Sit down and wait', 2]];
  shot(7.1, 3.65, { d: 5.4, p: 11, y: 30, fy: .44, cut: 1, mv: { d: -.5, s: 12 } });
  await say('It is dark, and it smells of straw and burnt hair. Somebody has put down a bowl of water. It has not been touched.'); Snd.sfx('growl'); await say('Behind it, two amber eyes, very low to the ground.');
  for (;;) {
    const c = await ask(null, O.length === 3 ? 'He shows you his teeth. He does not know who you are yet. There is too much smoke on you.' : 'He is still showing you his teeth.', O.map(o => o[0])), v = O[c][1]; O.splice(c, 1);
    if (v === 0) { await say('Ren', 'Kuro.'); Snd.sfx('growl'); await say('The growl changes. It does not stop. Everybody who shouted that name four nights ago is dead.'); }
    else if (v === 1) { Snd.sfx('bark'); if (k) face(G.pl, k.px - G.pl.x, k.py - G.pl.y); await say('He snaps at the air, a finger short of you, and is sorry at once, and growls louder.'); }
    else break;
  }
  kneel(1.2); await wait(1.3); await say('You sit down on the boards where he can see both your hands, and look at something else. A beam. A coil of rope. It takes as long as it takes.'); await wait(.5); Snd.sfx('sniff');
  if (k) { k.mv = null; k.pose = k.pose0 = null; k.alert = 0; k.up = 0; await wait(.5); await Promise.race([new Promise(r => { k.mv = { x: G.pl.x + (k.px > G.pl.x ? 15 : -15), y: G.pl.y + 1, speed: 15, res: r }; }), wait(3.2)]); k.dir = k.px > G.pl.x ? 'left' : 'right'; k.pose = 'sit'; k.wag = 1; }
  await say('Then something cold and wet touches your wrist.'); await say('Ren', "It's me. It's only me."); Snd.sfx('whimper'); await say('He puts his whole face into your chest, and shakes, and does not make a sound.');
  await say('You tear a strip from your sleeve and bind his burned leg. He licks your wrist the whole time, as if you are the one who is hurt.'); await say('Ren', "You held the gate with him, didn't you? ...Come on, then. We're bringing Sota home.");
  rise(1.1); setF('kuroJoined'); Snd.sfx('bark'); G.party = G.party || []; G.party.push(mkCompanion('kuro', k ? k.px : G.pl.x + 14, k ? k.py : G.pl.y + 4)); if (k) k.hidden = true; shot(null); if (typeof R3 !== 'undefined') R3.snap = true;
  toast('Kuro joined you!', '#d8c890'); await say(`Kuro bites and pins enemies, growls at foes you have not spotted, and sniffs out buried things. When he sits and barks, stand beside him and press ${onTouch() ? 'the big button' : kn('ok')}.`);
}
MAPS.r_store.onEnter = async () => { if (kuroHides() && !F('kuroHeard')) { setF('kuroHeard'); Snd.sfx('growl'); await say('Something growls, at the back, on the right.'); } };
evt('r_store',
  { type: 'touch', x: 6, y: 4, label: 'Look', mx: 6.35, my: 4.9, run: () => postLook() },
  { type: 'touch', x: 1, y: 1, w: 1, h: 2, label: 'Look', run: async () => { if (once('storeRice')) { await say('Rice, still sealed with Father\'s knot. The crows burned the houses and never opened this door.'); await think('They did not come here to steal. Whatever they came for, it could be carried out over one shoulder.'); give('onigiri', 3); } else await say('Rice, still sealed with Father\'s knot. He tied every one of them himself, and complained about it every year.'); } },
  { type: 'touch', x: 4, y: 1, label: 'Look', mx: 4.8, my: 1.5, run: async () => { await say('Hoes, a rake, a saw with Father\'s teeth in the handle: he held it in his mouth when he needed both hands.'); if (!F('float')) await think('Sota\'s fishing rod is not here. It ought to be here.'); else await think('The rod that goes with the float ought to be here. He must have hidden it somewhere better.'); } },
  { type: 'touch', x: 4, y: 3, label: 'Warm hands', cond: () => !(skyNow('village') === 'night'), run: () => say(F('kuroJoined') ? 'A small fire, banked with ash so that it will last until evening. He keeps it in for you. He has not said so.' : 'A small fire, banked with ash. The old man must sit here at night, with a dog that will not come near him.') });
mark('r_store', 'glint', 6.35, 4.98, { cond: () => !F('postYuki') });
async function postLook() {
  const first = !F('postYuki'); setF('postYuki'); shot(6.42, 4.92, { d: 3.5, p: 6, y: 24, fy: 1.30, cut: 1, mv: { y: -12, d: -.5, s: 10 }, key: .6 });
  try { await say('The post beside the step is dented from the knee to the shoulder. Hundreds of blows, one over the other, all from the left.'); if (first) { await think('I lead with the right. Sota cannot reach that high.'); } await say('Above it hangs a lantern, on a hook that is newer than the post. The cord is tied with one of Father\'s knots.'); if (first) await think('Somebody practised here at night, when we were all asleep. ...And somebody else hung up a light for her, and never said a word.'); } finally { shot(null); if (typeof R3 !== 'undefined') R3.snap = true; }
}
async function gonbeiSupper() {
  const h = G.pl; if (G.flags.supperDay === hour() + 12 * daysOut() + 1) { await say('Gonbei', R.pick(['There is nothing left but the burnt part. The burnt part is the best part. Your mother would never admit it.', 'Sleep, Ren-sama. I will sit up. I sit up anyway.'])); return; }
  await say('Gonbei', 'Sit, Ren-sama. There is soup. There is always too much of it. I have cooked for forty-one hearths all my life; I do not know how one cooks for fewer.'); const c = await ask(null, 'He has already filled the bowl.', ['Eat with him', 'Not tonight']); if (c !== 0) return;
  G.flags.supperDay = hour() + 12 * daysOut() + 1; await fadeOut(.5); P.hp = maxHP(); P.ki = maxKi(); await wait(.5); await fadeIn(.6);
  if (once('i_sup1')) { Snd.sfx('gonbei', { v: .8 }); await say('He whistles while he stirs. Two notes up, and a long one down. When he notices that you are listening he stops, and scrapes the pot instead.'); await say('Ren', 'You taught us that.'); await say('Gonbei', 'I taught anybody who asked. ...A boy who whistles is a boy you can find in the dark.'); }
  else if (F('postYuki') && once('i_sup2')) { await say('Ren', 'Who hit that post?'); await say('Gonbei', 'What post?'); await say('He looks at it, all the same, before you have pointed.'); await say('Gonbei', 'Your father asked me not to see it. So I did not see it, every night, for two years. She was good, Ren-sama. She was better than... She was good.'); }
  else await say('Nobody says anything. It is the best meal you have had in days.');
}

/* ---------------------------------------------------------------- UENO: the inn */
lives_in('inn',
  { id: 'keeper', spr: 'innkeep', as: 'Innkeeper', at_: at_(8.85, 5.02, 'down', 'seiza'), talk: () => innTalk() },
  { id: 'cook', spr: 'cook', as: 'Cook', at_: at_(6.62, 3.55, 'left', 'tatehiza'), cond: () => !F('cookGone') && !F('hanzaki'), talk: () => cookTalk() },
  { id: 'trav', spr: 'traveller', as: 'Traveller', at_: at_(5.0, 2.5, 'down', 'seiza'), cond: () => !isNight(), talk: async () => { await say('Traveller', once('i_trav') ? 'I walked to Ise and back to ask the goddess for a son. My husband wanted to know what she said. I told him, she asked about you.' : 'Two hundred thousand people on that road every year, they say, and every one of them stopped to tell me I was walking the wrong way.'); } },
  { id: 'haruI', spr: 'haru', as: 'Haru', at_: at_(3.45, 3.5, 'right', 'seiza'), cond: () => isNight() && F('haruPaid') && !lives('haru')(), talk: async () => { if (once('i_haru')) { await say('Haru', 'You see? I am using it. Your twenty mon. I have been warm on both sides since the hour of the Dog.'); await say('Haru', F('husbandHome') ? 'He is asleep upstairs. He holds on to the pillow like a rock in a river.' : 'If he comes down that mountain, he will come at night, and he will look for a light. So I sit where the light is.'); } else await say('Haru', 'Sit down. It is paid for.'); } },
  { id: 'luteI', spr: 'hoshi', as: 'Lute Priest', at_: at_(5.75, 4.62, 'up', 'agura'), cond: () => isNight() && !(G.meet && G.meet.q && G.meet.q.id === 'lute'), talk: () => luteTalk() });
async function innTalk() {
  if (once('i_inn')) { await say('Innkeeper', 'Sandals off at the step, please. Swords you may keep. Everybody does.'); }
  const c = await ask('Innkeeper', isNight() ? 'You are letting the night in. A room?' : 'The bath is hot, and the soup is honest. What can I do for you?', ['A room for the night', 'Who else is staying here?', 'Nothing, thank you']);
  if (c === 0) { await inn(20, 'Innkeeper'); return; } if (c !== 1) return;
  if (!F('cookGone') && !F('hanzaki')) { await say('Innkeeper', 'A lady back from Ise. A man who says he is a cook.' + (isNight() ? ' And our priest with his lute, whom I do not charge, because he makes people drink.' : '')); await say('Innkeeper', 'Three days, the cook. He has not once asked what there is for supper. I find that hard to forgive.'); }
  else if (F('cookGone')) await say('Innkeeper', 'Fewer than yesterday. The cook left without his sandals. I am keeping them. They are better than mine.'); else await say('Innkeeper', 'People who sleep with their bundles on. I used to sell nights. Now I sell a door between them and the road.');
}
async function cookTalk() {
  await smell('cook'); if (once('i_cook')) { await say('Cook', 'I am a cook. On my way to Nara.'); await say('You had not asked.'); }
  const c = await ask(null, 'His hands lie flat on his knees. There is not one burn on them.', ['Ask what he cooks', 'Ask how long he rests his rice', 'Leave him be']);
  if (c === 0) { await say('Cook', 'Fish. Rice. What people eat.'); await think('Every cook I ever met would still be talking.'); return; } if (c !== 1) return;
  await say('Cook', 'Rests it?'); await say('He hears it himself, one breath too late.'); await say('He puts his cup down in the exact middle of the tray, bows to the innkeeper, and goes. Nobody hears the door.'); setF('cookGone'); Snd.sfx('slide', { v: .5 }); await fadeOut(.35); await wait(.3); await fadeIn(.4);
  await say('His sandals are still standing at the step: new straw, and in the left one a cord dyed black.'); give('smokeball', 3); await think('He forgot his bundle as well. They wear our faces now. ...Or it was always our face, and they are only better paid.');
}
async function luteTalk() {
  if (once('i_lute')) { await say('Lute Priest', 'Sit by me, whoever walks like that. I am told there is a fire.'); }
  const c = await ask('Lute Priest', 'I have one story, and forty years of practice in it.', ['Ask him to play', 'Ask what he hears in Ueno', 'Let him rest']);
  if (c === 0) { shot(5.75, 4.4, { d: 5.4, p: 10, y: 150, fy: .62, cut: 1, mv: { y: 16, s: 16 } }); G.playing = 1; if (Snd.sfx) Snd.sfx('biwa'); try { await wait(1.6); await say('Lute Priest', '"The bell of Gion says it every morning: nothing here will keep. The flower on the sāla tree says it in white. Who is proud today is a dream you had in spring; who is strong today is dust in front of the wind."'); Snd.sfx('biwa2'); await wait(1.2); await say('Nobody in the room is chewing.'); await say('Lute Priest', 'Four hundred years old, and still they nod, and wipe their eyes, and go out in the morning and buy horses.'); } finally { G.playing = 0; shot(null); if (typeof R3 !== 'undefined') R3.snap = true; } }
  else if (c === 1) { if (!F('h_bell') && !RUMOURS.bell.done()) { await say('Lute Priest', 'On still nights, a bell, west of here, out of the forest. The priest hears it too. He thinks it is his conscience.'); hear('bell'); } else await say('Lute Priest', F('tsubakiJoined') ? 'You are two, tonight. One walks. The other one arrives.' : 'Somebody goes over this roof at night who weighs almost nothing. I have never heard sorrow with such good balance.'); }
}

/* ---------------------------------------------------------------- UENO: provisions */
lives_in('shop',
  { id: 'shopk', spr: 'merchant', as: 'Shopkeeper', at_: at_(5.0, 3.78, 'down', 'agura'), talk: async () => { await say('Shopkeeper', once('i_shop') ? 'Welcome, welcome! Provisions for the road? Everybody is leaving these days.' : R.pick(['Back again! That is the best thing a customer can be.', 'Take your time. The road will still be there. More is the pity.', 'Rope, rice, sandals. If you find yourself needing sake cups, come and tell me. I would like to know that somebody does.'])); await shop(['onigiri', 'salve', 'hyorogan', 'tonic', 'makibishi', 'horoku', 'smokeball'], 'Shopkeeper'); if (homeFolk().length && !F('h_salt') && !F('homeSeen')) { await say('Shopkeeper', 'Oh, before you go. Nobody buys salt for a dead village. The old man from Kagenuma bought salt.'); hear('salt'); } } },
  { id: 'shopw', spr: 'shopwife', as: "Shopkeeper's Wife", at_: at_(8.3, 2.45, 'left', 'seiza'), at: { night: at_(8.3, 2.45, 'down', 'seiza') }, talk: async () => { await say("Shopkeeper's Wife", once('i_wife1') ? 'He counts the money. I count the boxes. When we go, we can carry one of the two.' : once('i_wife2') ? 'You can hear a war coming by what people stop buying. First it was mirrors. Then tea. This week nobody bought a toy.' : F('hanzaki') ? 'He wants to unpack. I said, not until somebody has bought a toy.' : F('heads') ? 'You came back down. People who buy that much rope usually don\'t.' : 'If you are going up the mountain, buy the salve. If you are not going up the mountain, may I ask which way you are going, and is there room.'); if (F('hanzaki') && !F('toy') && G.gold >= 8) { const c = await ask(null, 'On the shelf behind her stands a wooden top, red and yellow, with a great deal of dust on it.', ['Buy the top (8 mon)', 'Leave it']); if (c === 0) { G.gold -= 8; setF('toy'); Snd.sfx('coin'); await say("Shopkeeper's Wife", '...He owes me an apology. Unpack!'); await think('Sota is fourteen. He is going to be so insulted.'); } } } },
  { id: 'shopb', spr: 'boy', as: 'Boy', at_: at_(2.9, 2.35, 'right', 'agura'), at: { night: null }, talk: async () => { await say('Boy', once('i_boy') ? 'This is one good coin. This is four bad ones. Father says they are the same. I have been looking at them all day.' : F('alphabet') || has('alphabet') ? 'I put four bad ones in the box at the crossroads and nothing happened. I think it only works for sad people.' : 'At the crossroads shrine there is a box with a scale on it. Mother says you cannot cheat it, because it does not know what a coin is. It only knows what is heavy.'); } });

/* ---------------------------------------------------------------- UENO: the teahouse */
const teaAmb = () => !!G.teaAmb, teaOpen = () => !G.teaAmb; MAPS.r_tea.before = () => { G.teaAmb = F('sakichi') && (F('tozo') || F('falls')) && !F('sakichiAmbush') ? 1 : 0; };
MAPS.r_tea.lead = [5.5, 3]; MAPS.r_tea.stays = () => !F('yukiRevealed');                         // she waits in the doorway
lives_in('tea',
  { id: 'sakichi', spr: 'informant', as: 'Sakichi', at_: at_(5.5, 2.62, 'down', 'agura'), poseIf: () => G.teaAmb === 1 ? null : 'agura', talk: () => sakichiTalk() },
  { id: 'ts1', spr: 'crow', as: 'Crow Scout', at_: at_(4.86, 2.72, 'right'), cond: teaAmb }, { id: 'ts2', spr: 'crow', as: 'Crow Scout', at_: at_(6.16, 2.80, 'left'), cond: teaAmb },
  { id: 'teag', spr: 'teagirl', as: 'Tea Girl', at_: at_(8.35, 5.55, 'left'), cond: teaOpen, talk: () => teaGirl() },
  { id: 'salt', spr: 'porter2', as: 'Salt Carrier', at_: at_(7.6, 4.12, 'up', 'agura'), cond: () => teaOpen() && !isNight(), talk: async () => { await say('Salt Carrier', once('i_salt') ? 'Five days from the coast with sixty pounds of salt, and at the last gate a man in a new hat asks me what I am carrying. I said: my own fault.' : 'We are talking about whether he will come. He says yes. I say yes. We cannot agree about it at all.'); } },
  { id: 'osold', spr: 'ronin2', as: 'Old Soldier', at_: at_(7.6, 2.72, 'down', 'agura'), cond: teaOpen, talk: async () => { await say('Old Soldier', once('i_old1') ? 'Last autumn the son came. Nobukatsu. Eight thousand men, and he had not told his father. We sent him home on foot.' : once('i_old2') ? 'You know what a father says to a son after that? He wrote him a letter. I have seen a copy. I would rather have had the spears.' : 'Forty thousand, next time. I have been trying to picture it. I got as far as the noise.'); } });
MAPS.r_tea.onEnter = async () => { if (G.teaAmb) { await sakichiAmbush(); return; } if (F('tsubakiJoined') && !F('yukiRevealed') && once('i_teaDoor')) { await say('Tsubaki does not come in. She stands in the doorway, where she can see the room and the street, and the room can see her.'); } if (once('i_tea')) await say('Steam, smoke, and four conversations that stop, and then go on about something else.'); };
async function teaGirl() {
  const c = await ask('Tea Girl', once('i_teag') ? 'Please don\'t sit on the red one, it wobbles. One mon a cup. The talking he charges for himself.' : 'One mon a cup.', ['A cup of tea (1 mon)', 'Ask about Sakichi', 'Nothing']);
  if (c === 0) { if (G.gold < 1) { await say('Tea Girl', 'Then this one was poured by mistake. I make about one mistake a day.'); } else { G.gold -= 1; Snd.sfx('coin'); } await wait(.3); Snd.sfx('heal'); P.hp = Math.min(maxHP(), P.hp + Math.round(maxHP() * .25)); P.ki = Math.min(maxKi(), P.ki + 4); await say('It is green, and bitter, and much too hot. You hold the cup until you can feel all your fingers.'); }
  else if (c === 1) await say('Tea Girl', F('sakichiAmbush') ? 'He paid for the cups. He never pays for anything. I think it frightened him more than the knife.' : 'He came in out of the rain eleven years ago and has not finished his tea yet. If I swept around him any longer he would be furniture.');
}

/* ---------------------------------------------------------------- UENO: the forge */
lives_in('smith',
  { id: 'smithN', spr: 'smith', as: 'Blacksmith', at_: at_(4.95, 2.98, 'down'), job: 'forge', at: { night: at_(7.7, 2.35, 'down', 'agura') }, talk: () => smithTalk() },
  { id: 'striker', spr: 'striker', as: 'Striker', at_: at_(1.75, 2.35, 'right', 'tatehiza'), at: { night: null }, talk: async () => { await say('Striker', once('i_strk') ? 'I do the bellows. Four years. Next year I may be allowed to hit something.' : 'He says steel has a colour when it is ready, between the persimmon and the moon. I said, which moon? He made me sweep.'); } });
MAPS.r_smith.stays = () => !F('yukiRevealed');
MAPS.r_smith.onEnter = async () => { if (F('tsubakiJoined') && !F('yukiRevealed') && once('i_smithDoor')) await say('Tsubaki says she will watch the street. She has not said that at any other door.'); if (!F('sawTag') && once('i_forge')) await say('Heat, like a hand on the chest. Behind the smith, blades hang in a row, and one of them has been hung a little apart.'); };
evt('r_smith', { type: 'touch', x: 7, y: 1, w: 3, label: 'Look', mx: 8.9, my: 1.6, run: () => girlBlade() }); mark('r_smith', 'glint', 8.9, 1.72, { cond: () => !F('girlBlade') });
async function girlBlade() {
  if (F('girlBlade')) { await say('An empty peg, and under it a tag he has not taken down.'); return; }
  const n = npcById('smithN'); if (n) { n.job = null; } setF('sawTag'); shot(8.9, 1.3, { d: 3.4, p: 10, y: 14, fy: 1.35, cut: 1, mv: { y: -8, s: 10 } }); await say('Behind the others, on a peg of its own, a short sword in a plain white scabbard. The tag says: "Kagenuma. Paid."'); shot(null);
  await say('Blacksmith', 'That one is not for sale. It was paid for in the spring.'); await say('Ren', 'By whom?'); await say('Blacksmith', 'Isshin of Kagenuma. He stood where you are standing and went red like a boy. "A short one," he says. "Light. For somebody this tall."'); await say('He holds out his hand, flat. It is the height of Yuki\'s chin.');
  await say('Blacksmith', '"She thinks I don\'t know," he says. "Don\'t write her name on it. I want to see her face."'); await think(F('postYuki') ? 'The post in the storehouse. The lantern, and his knot.' : 'Yuki. With a sword. ...Since when?');
  if (!F('yukiRevealed')) { await say('Blacksmith', 'The night before last there was a woman here. Masked. She asked whether she might hold it. She held it for as long as a breath, and put silver on the anvil, and said that it belonged to a dead girl.'); } else if (withYuki()) await say('Yuki has stopped behind you. She has been here before. He knows it, and looks at his hands.'); for (const c of G.party || []) if (c.kind === 'yuki') { c.x = G.pl.x - 19; c.y = G.pl.y + 5; c.vx = c.vy = 0; face(c, 1, -.2); face(G.pl, -1, .2); }
  await say('Blacksmith', 'I cannot sell it, and I cannot melt it. Take it with you.'); setF('girlBlade'); await itemGet('girl_blade', 1); if (n) n.job = 'forge';
  if (F('yukiRevealed') && withYuki()) { await bladeScene(); return; } await think(F('markerRead') ? 'There is a grave at home with nothing in it but a name. Now I have something to put there.' : 'Sixteen, in the spring. She never saw it.');
}
/* the last step of it, whenever the two of them stand face to face */
async function bladeScene() {
  if (F('bladeGiven') || !has('girl_blade')) return; setF('bladeGiven'); { const c = (G.party || []).find(c => c.kind === 'yuki') || npcById('yuki'), p = G.pl, q = c ? [c.px != null ? c.px : c.x, c.py != null ? c.py : c.y] : [p.x, p.y]; shot((p.x + q[0]) / 32, (p.y + q[1]) / 32, { d: 4.6, p: 8, y: 16, fy: 1.12, cut: 1, mv: { d: -.7, y: -8, s: 14 } }); } await say('You untie the white scabbard from your back and hold it out to her with both hands.'); await say('Ren', 'This is yours. It was paid for in the spring.'); await say('She reads the tag. She reads it for longer than there are words on it.');
  shot(null); if (typeof R3 !== 'undefined') R3.snap = true; await say('Yuki', 'He knew?'); await say('Ren', F('postYuki') ? 'He hung up the lantern.' : 'He told the smith you thought he didn\'t. He went red.'); await say('Yuki', 'I was so quiet.'); await say('Ren', 'You have never been quiet in your life, Yuki.'); await say('She does not cry. She tries the edge the way he always did, with the back of a fingernail, and puts it into her belt as if there had always been a place for it.');
  takeItem('girl_blade'); for (const c of G.party || []) if (c.kind === 'yuki') c.mul = 1; toast('Yuki carries her own blade now', '#e8c4b0');
}
ITEMS.girl_blade = { name: 'A Short Sword, Paid For', type: 'key', desc: 'Light, plain, white scabbard. Father ordered it in the spring for somebody who thought he did not know. The tag says "Kagenuma. Paid."' };

/* ---------------------------------------------------------------- UENO: the magistrate's hall */
MAPS.r_mag.lead = [5.5, 3.2];
lives_in('mag',
  { id: 'mizuno', spr: 'magistrate', as: 'Mizuno', at_: at_(5.5, 2.72, 'down', 'agura'), cond: () => !(F('hanzaki') && !F('shown_mizuno') && !F('pp_mizuno')), talk: () => magistrateTalk() },
  { id: 'clerkI', spr: 'clerk', as: 'Clerk', at_: at_(9.98, 3.5, 'left', 'seiza'), cond: () => !F('clerkOn'), at: { night: null }, talk: () => clerkTalk() },
  { id: 'hallg', spr: 'gate_guard', as: 'Hall Guard', at_: at_(3.3, 7.45, 'right'), talk: () => say('Hall Guard', once('i_hallg') ? 'Petitions on the left. Gifts on the right. The right-hand side is quicker.' : 'I am not here to stop anybody. I am here so that people know there is something to stop them from.') },
  { id: 'farmer', spr: 'farmer', as: 'Farmer', at_: at_(5.5, 5.35, 'up', 'seiza'), bow: 1, at: { night: null }, cond: () => !F('hanzaki'), talk: async () => { await say('Farmer', once('i_farm1') ? 'Please don\'t talk to me, sir. I am being ignored, and I have waited since sunrise for my turn.' : once('i_farm2') ? 'The soldiers\' horses ate the seed rice. I have come to ask if I may still owe the tax on it. ...I mean, if I may not. I have practised, and it still comes out like that.' : 'My knees went at the hour of the Snake. The rest of me is very hopeful.'); } });
async function clerkPays() { if (!F('hanzaki') || !has('war_fan')) return false; await say('Clerk', 'That fan is in my book. Onibi Tōzō, forest road, three hundred mon, to be paid on proof.'); await say('Clerk', 'He will not come out. But it was written down, and I have the key to the chest. Please take it. It would be the first line in here that is true.'); takeItem('war_fan'); addGold(300); return true; }
async function clerkTalk() {
  if (await clerkPays()) return;
  if (F('shown_mizuno')) { await say('Clerk', 'He sleeps now. I don\'t. I only ever wrote down what I was told. ...That is a terrible sentence, isn\'t it. I heard it as I said it.'); return; }
  await smell('mizuno'); await say(once('i_clerk') ? 'He closes the book he is writing in, and opens a different one.' : 'Again the other book.'); await say('Clerk', F('hanzaki') ? 'The magistrate is ill. He is burning some old papers. For the warmth.' : 'The magistrate\'s accounts are open to anybody. This is them. These are the ones that are open.'); if (!F('h_sold') && !F('pp_mizuno')) { hear('sold'); }
}
evt('r_mag', { type: 'touch', x: 1, y: 1, w: 1, label: 'Look', mx: 1.75, my: 1.6, run: async () => {
  await say('Land registers, one for every valley, with their names on the spine. Kagenuma is thinner than the others.'); setF('registerSeen'); await letter(['Kagenuma. Forty-one hearths.', '— struck through, in red —']);
  if (once('i_reg')) { await say('The red has faded a little, the way it does after a few weeks by a window.'); await think('We burned at the new moon. He crossed us out before that.'); if (npcById('clerkI') && visibleNpc(npcById('clerkI'))) await say('Clerk', 'Those are not... Please. Those are only the old ones.'); } } });

/* ---------------------------------------------------------------- UENO: the family that cannot decide */
const famGone = () => G.flags.famSaid === 1 && clockOn() && daysOut() > (G.flags.famDay || 0), famIn = () => !famGone();
const homeDoor = async () => {
  if (famGone()) { if (!F('famLeft')) await say('The bar is off. It is leaning beside the door, wiped clean.'); await indoors('home'); return; } if (F('famMet')) { await indoors('home'); return; }
  await say('Barred. Inside, a family argues in whispers about whether to stay or run.'); if (!kuroHere()) return;
  Snd.sfx('sniff'); await say('Kuro puts his nose to the crack under the door and breathes out. The whispering stops.'); await say('A Small Voice', 'There\'s a dog.'); await say('A Man\'s Voice', 'There is no dog.'); await say('A Small Voice', 'There is, and he\'s sad.'); await say('Something small drags aside a bar that is much too heavy for it.'); setF('famMet'); await indoors('home');
};
doorTo('town', 5, 16, homeDoor); { const q = MAPS.town.events.find(e => e.type === 'door' && e.x === 5 && e.y === 16 && e.cond); if (q) q.cond = () => isNight() && !F('famMet') && !famGone(); }
lives_in('home',
  { id: 'carp', spr: 'carpenter', as: 'Carpenter', at_: at_(4.62, 3.45, 'left', 'agura'), cond: famIn, talk: () => famTalk('carp') },
  { id: 'wifeN', spr: 'woman2', as: 'Wife', at_: at_(3.5, 2.48, 'down', 'seiza'), cond: famIn, talk: () => famTalk('wife') },
  { id: 'girlN', spr: 'girl', as: 'Girl', at_: at_(3.1, 4.55, 'right'), cond: famIn, at: { night: at_(2.42, 3.5, 'right', 'seiza') }, talk: () => famTalk('girl') });
MAPS.r_home.onEnter = async () => { if (famGone()) { if (once('famLeft')) await famLetter(); return; } if (F('famMet') && !F('famSaid')) await famScene(); };
async function famScene() {
  await say('Carpenter', 'Shut it. Shut it, shut it. ...You are from the valley. I can smell it on you.'); await say('Wife', 'Give the man some room, he has only just come in.'); await say('Carpenter', 'My brother says Yamato. My wife says the mountains. My mother was born under this roof, and she says it leaks, and she will die under it.'); await say('Wife', 'He asks everybody. Yesterday he asked a crow. A real one.');
  await say('Carpenter', 'You have seen it. You know what it looks like when it comes. So tell me what to do.'); const c = await ask(null, 'All three of them are looking at you.', ['"Go. Now, while it is only talk."', '"Stay. And know who holds the key."', '"I don\'t know."'], { two: 1 });
  G.flags.famSaid = c + 1; G.flags.famDay = daysOut();
  if (c === 0) { await say('Ren', 'Go. Don\'t wait until you can see it. We had a gate too.'); await say('He breathes out. He looks almost angry.'); await say('Carpenter', 'It took you one breath.'); await say('Ren', 'It took me four nights.'); }
  else if (c === 1) { await say('Ren', 'Stay together, then. Bar it from the inside, and know who holds the key.'); await say('Carpenter', 'I hold the key.'); await say('Ren', 'Good. Don\'t let anybody be kind enough to hold it for you.'); }
  else { await say('Ren', 'I don\'t know. Nobody told us, either.'); await say('Wife', 'That is the first honest thing anybody has said in this room for a week.'); }
  if (kuroHere()) { await say('The girl has not been listening. She is tying a white thread to Kuro\'s collar, with a great many knots.'); await say('Girl', 'So that people know he belongs to somebody.'); setF('kuroThread'); }
}
async function famTalk(k) {
  const s = G.flags.famSaid; if (!s) { await famScene(); return; }
  if (k === 'girl') { if (isNight() && !F('h_lady') && !RUMOURS.lady.done()) { await say('Girl', "She's on the roof again. Don't look. If you look, she goes."); hear('lady'); return; } await say('Girl', once('i_girl') ? 'I packed the cat from the south street but he unpacked himself.' : kuroHere() ? 'He\'s less sad than before. It\'s the thread.' : 'Where\'s the dog?'); return; }
  if (k === 'wife') { await say('Wife', s === 1 ? 'We go before it is light. I have washed the bowls. I don\'t know why. One washes the bowls.' : s === 2 ? 'He has hung the key round his neck and he touches it in his sleep. I have not slept so well in weeks.' : 'He has stopped asking people. He just sits there and does his own not knowing. It is much quieter.'); return; }
  await say('Carpenter', s === 1 ? 'Tomorrow. My mother says she is coming too. She says somebody has to complain about the food.' : s === 2 ? 'I am putting a second bar on. And a third. When I run out of door I will start on the wall.' : 'I build houses. That is all I know. You start at the corner that is still standing.');
}
async function famLetter() {
  await say('Three bowls, washed, upside down on a cloth. The ash in the hearth has been smoothed over, the way one does it when one is coming back.'); await letter(['For the one with the dog.', 'We went before it was light.', 'There is rice under the third board. It was for us, but Mother says a guest is a guest.', 'The thread is so that people know.']); give('hyorogan', 3); give('onigiri', 3); await think('One family. ...One.');
}

/* ---------------------------------------------------------------- UENO: the closed apothecary */
doorTo('town', 14, 16, async () => {
  if (drugBack()) { if (once('i_drugsign')) await say('The sign is gone. Where it hung there is a square of cleaner wood, and the shutters stand open.'); setF('drugIn'); await indoors('drug'); return; }
  if (F('drugIn')) { await indoors('drug'); return; } await say('A sign on the door: "Closed — gone to my brother in Nara. Do not wait up."'); if (!kuroHere()) return;
  await say('Kuro sits down in front of the third board from the left and looks at you as if you were slow.'); const c = await ask(null, 'The board hangs on a single nail.', ['Push it aside', 'Leave it']); if (c !== 0) return; setF('drugIn'); Snd.sfx('wood'); await indoors('drug'); });
Object.defineProperty(MAPS.r_drug, 'lead', { get: () => drugBack() ? [3.05, 3.2] : [3.4, 4.4] });
MAPS.r_drug.onEnter = async () => { if (drugBack()) { if (once('i_drug2')) await say('Something bitter is simmering. A board has been lifted out of the floor. At the low table a man with cobwebs in his hair is grinding roots, as if he had only been out of the room for a moment.'); return; } if (once('i_drug')) await say('Cold, and dry, and bitter at the back of the throat. Somebody left here quickly, and before that somebody else was looking for him.'); };
evt('r_drug',
  { type: 'touch', x: 2, y: 3, w: 2, label: 'Read', mx: 3.4, my: 3.6, cond: () => !drugBack(), run: async () => {
    const first = !F('ledgerSeen'); await say('The day book lies open under a mortar, where a man would put it who wanted it found.'); Snd.sfx('page');
    await letter(['Third day after the new moon.', 'Camphor, salt, white lead, black for the teeth. "For a head," he says, "that has to keep until the end of the month." A small one.', 'I asked if there was any mark the family would look for. He did not know. He said: does it matter?', 'They also want poppy, by the jar. I told them nobody in Iga sells it by the jar.', 'I am going to my brother. What is worth having, I have put where nobody ever puts a hand.']); setF('ledgerSeen');
    if (!first) return; if (F('heads')) { await think('He asked the right question. They had no answer to it. ...That is how I knew.'); } else { await think('A small one.'); await say('You read the third line again. You do not know yet why it is the third line that will not leave you alone.'); } } },
  { type: 'touch', x: 1, y: 1, w: 4, label: 'Look', mx: 3, my: 1.6, run: async () => {
    if (drugBack()) { await say('A hundred small drawers. He watches your hand, and says nothing, and moves the ladder a little to the left.'); return; }
    if (F('drugDrawer')) { await say('A hundred small drawers. You could stand here for a week and still not know what is wrong with you.'); return; } await say('A hundred small drawers with brass pulls. Peony, licorice, cork-tree bark: forty years of one man\'s fingers have polished them like coins. The pull marked "newt" is still green.');
    const c = await ask(null, 'You could try one, before somebody hears you.', ['Peony root', 'Licorice', 'Dried newt', 'Cork-tree bark']); Snd.sfx('wood', { v: .6 }); if (c !== 2) { await say('Empty. He took whatever anybody would ask for.'); return; } setF('drugDrawer'); await say(F('ledgerSeen') ? 'Where nobody ever puts a hand. There are no newts in it.' : 'There are no newts in it.'); give('tonic', 2); give('hyorogan', 2); } });
mark('r_drug', 'glint', 3.45, 3.75, { cond: () => !F('ledgerSeen') && !drugBack() });

/* ---------------------------------------------------------------- UENO: the house of the cat */
MAPS.town.events = MAPS.town.events.filter(e => !(e.type === 'door' && e.x === 34 && e.y === 16));
doorTo('town', 34, 16, async () => { if (!F('catSeen')) { await catTouch(); await say('A Voice Inside', 'Well? In, or out. One of you is letting the warm go.'); return; } const c = await ask(null, 'The cat has not moved. Behind it the door stands open, by the width of one cat.', ['Step over it and go in', 'Look the cat in the eye']); if (c === 1) { await catTouch(); return; } await indoors('mask'); });
doorTo('town', 28, 16, () => say(F('famSaid') ? 'The old man peers through the shutters again. This time he looks at the ash on your sandals for a while before he closes them.' : 'An old man peers through the shutters, sees the ash on your sandals, and slams them closed.'));
lives_in('mask', { id: 'carver', spr: 'carver', as: 'Mask Carver', at_: at_(3.5, 2.72, 'down', 'agura'), bow: .7, talk: () => carverTalk() });
MAPS.r_mask.onEnter = async () => { if (once('i_mask')) { await say('Faces. The whole wall is faces, and every one of them has just stopped talking.'); await say('Mask Carver', 'Mind the shavings. I know where every one of them is.'); await say('He does not look up. It is his thumbs that are looking.'); } if (F('tsubakiJoined') && !F('yukiRevealed') && !F('maskString')) { setF('maskString'); await say('Tsubaki stops on the threshold. The old man lifts his head.'); await say('Mask Carver', 'Leave the left cord as it is, whoever you are. It is supposed to be a little loose. It lets one breathe when one is crying.'); await say('She stands quite still. Then she bows, very low, to a man who cannot see it.'); } };
async function carverTalk() {
  const c = await ask('Mask Carver', once('i_carv') ? 'Sit. If you have come to buy, I have nothing. If you have come to talk, I have nothing else.' : 'Well?', ['About the masks', 'About the empty nail', 'About the cat', 'Go']);
  if (c === 0) { await say('Mask Carver', 'I cut a face so that it is nothing. Then somebody puts it on, and lowers his head, and it weeps. He lifts it, and it laughs. The wood does neither.'); await say('Mask Carver', 'People think a mask is for hiding. It is for being looked at without having to help.'); setF('maskTalk'); }
  else if (c === 1) {
    await say('Between two of the faces there is a nail with nothing on it. Under it the wall has kept its colour, in the shape of a face.');
    if (F('yukiRevealed') && withYuki()) { await say('Mask Carver', 'Has she stopped needing it?'); await say('Yuki', '...Not every day.'); await say('Mask Carver', 'Then keep it. The nail is patient. I made it as well.'); return; }
    await say('Mask Carver', 'The last one I finished before my eyes went. The only one I never saw. A woman from over the border took it, years ago, not young, with a stride on her like a post-rider.'); await say('Mask Carver', 'I asked who it was for. She said she would know when she met her. She said: somebody who has to be able to cry without anybody seeing it.');
    if (once('i_nail')) await think(F('tsubakiJoined') ? 'Pale. No expression at all. I have been walking beside it for days, and I never once asked what it was for.' : F('sakichi') ? 'A masked woman, Sakichi said. Plum silk. Pays in silver.' : 'Over the border. Kōka.'); }
  else if (c === 2) await say('Mask Carver', R.pick(['He is nobody\'s. I am told the temple sets its bell by him, and is ashamed of it.', 'He comes when I eat and goes when I talk. I have had worse apprentices.', 'Ten years ago they told me, soon you will not know day from night. So I asked for a cat. He opens his eyes for me.'])); 
}
lives_in('drug', { id: 'druggist', spr: 'druggist', as: 'Apothecary', at_: at_(3.0, 2.72, 'down', 'seiza'), cond: drugBack, talk: () => drugTalk() });
