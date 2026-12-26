'use strict';
/* ===== What stands in the single places =====
   Puzzles that lie in the open, people who keep hours, meetings on the road, places that change
   because somebody did something. Everything hangs on G.flags, so it is saved with the journey. */
const who = (m, id) => MAPS[m].npcs.find(n => n.id === id);
const evt = (m, ...L) => { MAPS[m].events = [...L, ...(MAPS[m].events || [])]; };
/* say something after, or before, what a person already says */
const andThen = (m, id, fn) => { const n = who(m, id), t = n.talk; n.talk = async () => { await t(); await fn(); }; };
const butFirst = (m, id, fn) => { const n = who(m, id), t = n.talk; n.talk = async () => { if (await fn() === true) return; await t(); }; };
const wearing = id => count(id) > 0 || P.eq.charm === id;
Object.assign(PORTRAIT, { Haru: 'woman', 'Hired Spearman': 'ashigaru', 'Lute Priest': 'monk_npc', 'Boy with a Gun': 'ashigaru', Mother: 'woman2', Surveyor: 'merchant', 'Crow Captain': 'crow2', Crow: 'crow', Burner: 'bandit', 'Shrine Maiden': 'woman', Clerk: 'innkeep', 'Kasaman Pilgrim': 'monk_npc', Grandmother: 'oldwoman', 'Old Man': 'gonbei', Headman: 'villager' });
Object.assign(NAMECOL, { Voice: '#d8b4c4', Haru: '#e8c4b0', Mother: '#e0c0c8' });
/* things the engine draws on the ground: rag, rice, paper, glint, hearth, mound ... */
const MARKS = { village: [], forest: [], town: [], pass: [], grove: [], cave: [], fortress: [], castle: [], otogi: [], spring: [] };
const mark = (m, k, x, y, o) => MARKS[m].push(Object.assign({ k, x, y }, o));
/* things besides chests and digs that must be found before a place wears its seal */
const PLACE_SECRETS = { village: ['boxOpen', 'wellCache', 'wayRidge', 'float'], forest: ['cache', 'wayBurners'], town: ['alphabet', 'pp_mizuno'], pass: ['fires', 'medicine', 'wayChimney'], grove: ['groveLanterns', 'pp_monk', 'wayMoss'], cave: ['wayChimney', 'husbandSaved'], fortress: ['vaultOpen', 'dogsFed', 'muster', 'pp_headman'], castle: ['pp_servant'], otogi: ['akaneMet', 'lookout'] };

/* ---------------------------------------------------------------- persimmon cloth: a way */
const RAG = 'A strip of persimmon cloth, tied at the height of a man\'s eyes. It is not old.';
async function wayThrough(o) {
  if (o.claws && !wearing('shuko')) { await say((F('ragSeen') ? '' : RAG + ' ') + 'Above it the rock is smooth and wet. A cat could do it. Or a man with iron hands.'); setF('ragSeen'); return; }
  if (!F(o.f)) { setF('ragSeen'); await say(o.txt); const c = await ask(null, o.q, [o.claws ? 'Climb' : 'Go through', 'Leave it']); if (c !== 0) return; setF(o.f); Snd.sfx('item'); banner('A way through', '#e8a860'); }
  if (o.claws) { await fadeOut(.35); Snd.sfx('stone'); await wait(.3); Snd.sfx('stone'); await wait(.25); await loadMap(o.to, o.tx, o.ty, o.dir); G.busy = true; await fadeIn(.4); if (G.map.onEnter) await G.map.onEnter(); } else await warp(o.to, o.tx, o.ty, o.dir);
}
const way = (m, x, y, o, rx, ry) => { evt(m, Object.assign({ type: 'touch', x, y, label: o.claws ? 'Climb' : 'Look', way: o.to, wayF: o.f, run: () => wayThrough(o) }, o.cond ? { cond: o.cond } : null)); mark(m, 'rag', rx, ry, o.cond ? { cond: o.cond } : null); };
{ const W = { f: 'wayBurners', to: 'pass', tx: 5, ty: 24, dir: 'right', txt: RAG + ' Behind it the bamboo leans the wrong way. Somebody passes through here, and often.', q: 'A path, no wider than one man with a load of charcoal. It goes round the town, not to it.' };
  way('forest', 37, 8, W, 36.72, 7.55); way('pass', 4, 24, Object.assign({}, W, { to: 'forest', tx: 36, ty: 8, dir: 'left', txt: RAG + ' The ferns behind it are trodden flat.', q: 'It smells of old charcoal. It will come out in the forest, on the wrong side of every guard.' }), 5.25, 23.55);
  const R = { f: 'wayRidge', to: 'otogi', claws: 1, tx: 1, ty: 21, dir: 'right', cond: () => F('gonbei'), txt: RAG + ' Over the graves the rock goes straight up. There are holds in it, cut small, and worn. Father\'s hands would fit them.', q: 'Up the ridge?' };
  way('village', 18, 1, R, 18.85, 2.0); way('otogi', 0, 21, Object.assign({}, R, { claws: 0, to: 'village', tx: 18, ty: 2, dir: 'down', cond: null, txt: 'The rock drops away. Far below: four wooden markers, and a roof that is no longer there.', q: 'It is easier going down.' }), .7, 20.5);
  const C = { f: 'wayChimney', to: 'pass', claws: 1, tx: 27, ty: 5, dir: 'left', txt: RAG + ' Here, in the dark. It hangs in a crack that goes up and up, and at the top there is a coin of daylight.', q: 'A chimney in the rock. Back against one side, claws in the other.' };
  way('cave', 19, 7, C, 18.62, 6.6); way('pass', 28, 5, Object.assign({}, C, { claws: 0, to: 'cave', tx: 18, ty: 7, txt: RAG + ' Behind the boulders the ground has a hole in it, and the hole is breathing.', q: 'Cold air, and somewhere below it, water. It goes down behind the falls.' }), 27.7, 4.5);
  const O = { f: 'wayMoss', to: 'otogi', tx: 18, ty: 26, dir: 'up', txt: RAG + ' The moss on the stones behind it is scuffed. Not by deer. Deer do not take steps.', q: 'It climbs, away from the shrine, toward the border.' };
  way('grove', 5, 17, O, 6.2, 16.6); }

/* ---------------------------------------------------------------- KAGENUMA */
evt('village',
  { type: 'touch', x: 17, y: 5, cond: () => F('gonbei'), run: async () => { setF('postSeen'); await say('A house post, burned to the height of your chest. Father cut our heights into it. Mine. Yuki\'s. Sota\'s, too low: he stood badly on purpose.'); await say('Beside them are thirteen more, older than yours and planed almost smooth. The knife had gone too deep. You can still read them with a thumb.'); await think('Thirteen years of somebody. Before me.'); } },
  { type: 'touch', x: 20, y: 10, cond: () => F('gonbei'), run: wellTouch },
  { type: 'touch', x: 21, y: 17, w: 3, label: 'Look', cond: () => F('gonbei') && !F('float'), run: async () => { setF('float'); Snd.sfx('water'); await say('A cork float, painted red, is wedged in the reeds. The line is still on it, and it is tied badly.'); await say('Above it, somebody has cut a seat into the bank. It is not where a fisherman would sit. It is exactly where you can watch a boy fish without being seen.'); await think('He knew. All those mornings. He sat here and got his knees wet, and never said a word.'); toast("Kept Sota's float", '#a0d8f0'); } },
  { type: 'touch', x: 27, y: 11, w: 1, label: 'Look', cond: () => F('heads') && !F('end'), run: async () => { const first = !F('graveSeen'); setF('graveSeen'); await say('Behind the storehouse, where nobody would look: a grave. Dug, and squared, and empty.'); if (first) { await say('Not for a child. You lie down beside it to measure, and stand up again quickly.'); await think('Three on the hill. Who is this one for?'); } } },
  // the ground at the gate
  { type: 'touch', x: 14, y: 19, label: 'Look closely', cond: groundOn, run: () => groundLook(0) }, { type: 'touch', x: 12, y: 20, label: 'Look closely', cond: groundOn, run: () => groundLook(1) }, { type: 'touch', x: 14, y: 18, label: 'Look closely', cond: groundOn, run: () => groundLook(2) }, { type: 'touch', x: 15, y: 17, label: 'Look closely', cond: groundOn, run: () => groundLook(3) });
mark('village', 'bar', 14.55, 19.35, { cond: () => !F('end') }); for (const [x, y] of [[14, 19], [12, 20], [14, 18], [15, 17]]) mark('village', 'glint', x + .5, y + .5, { cond: groundOn });
mark('village', 'prints', 13.5, 19.6, { cond: groundOn }); mark('village', 'pit', 27.5, 11.45, { cond: () => F('heads') });
async function wellTouch() {
  if (F('read_sota') && !F('wellCache')) { setF('wellCache'); await say('Under the two signs, where the curb meets the ground, one stone is loose. Somebody small has hidden something behind it.'); Snd.sfx('item'); addGold(12); give('onigiri', 1); await think('Twelve mon and a rice ball wrapped in a leaf, gone hard as wood. He was saving up for a boat.'); return; }
  await say('The village well. They threw a dead dog down it so no one could come back and live here. The crows are thorough.');
  await say('Low on the curb, at the height of a child, somebody has scratched two small signs with a nail. They are in no dictionary. The second one is crooked.'); if (!F('wellSeen')) { setF('wellSeen'); if (has('alphabet')) await think('Metal beside yellow. Fire beside yellow. That is Father\'s alphabet.'); else await think('Those are Father\'s. He made us write them until our hands knew them. Mine never did.'); }
}
function groundOn() { return (F('tozo') || F('prisFreed') || F('h_osaka')) && !F('ground') && F('gonbei'); }
const GROUND = [
  'The bar of the gate. Oak, as thick as your thigh. It is not broken and it is not burned through. It lies on the inside, set down neatly against the post.',
  'Thirty pairs of sandals. They walk. Nobody runs until they are well through.',
  'One pair, from the direction of the storehouse. The left foot drags. They stop here for a long time. The heels have sunk.',
  'The same feet, running, back to the gate. Then a dog\'s, over them, twice.'];
async function groundLook(i) {
  setF('gr' + i); await say(GROUND[i]); if ([0, 1, 2, 3].some(k => !F('gr' + k))) return; await think('Four things. They did not all happen at once.');
  const ok = await UI.push(new OrderPuzzle({ title: 'The ground at the gate', kanji: '門', ask: 'What happened first?', order: [2, 0, 1, 3], rows: ['The bar is set down, neatly, on the inside.', 'Thirty pairs of sandals walk in.', 'One pair waits, and the heels sink.', 'The same feet run back. A dog is on them.'],
    wrong: q => q[0] === 3 || q.indexOf(3) < q.indexOf(1) ? 'No. Then the dog would have been here before anyone.' : q.indexOf(1) < q.indexOf(0) ? 'No. Nobody walks through a bar that thick.' : q.indexOf(0) < q.indexOf(2) ? 'No. The bar was set down gently. Whoever did it had time to think first.' : 'No. Something is still in the wrong place.' }));
  if (!ok) return; setF('ground'); await think('Somebody stood here for a long time and thought about it. Then he put the bar down, so that it would not make a noise.'); await think('One who drags a foot. ...Half the old men in Iga drag a foot.'); await say('Kuro, or the wind, makes a small sound behind you. You do not turn round.');
}
andThen('village', 'gonbei', async () => {
  if (!F('blade')) return; if (F('graveSeen') && !F('askGrave')) { setF('askGrave'); await say('Ren', 'There is a grave behind the storehouse.'); await say('Gonbei', 'Ground gets hard in winter. An old man digs early.'); return; }
  if (F('prisFreed') && !F('askKids')) { setF('askKids'); await say('Gonbei', 'They say you opened a cage at Kuroiwa. Were there children in it?'); await say('Ren', 'No. Not any more.'); await say('Gonbei', '...How many children?'); await say('He has asked it twice. He does not seem to know that.'); return; }
  if (homeFolk().length && !F('askFolk')) { setF('askFolk'); await say('Gonbei', 'They came up the road and asked if anyone lived here. I said no. They stayed anyway.'); await say('Gonbei', 'The little ones call me grandfather. I told them not to.'); }
});
/* the valley fills up again, one group for every one of them you helped */
function homeFolk() { const L = []; if (F('prisFreed')) L.push('pris'); if (F('haruPaid') && F('husbandHome')) L.push('haru'); if (F('kota') && F('hanzaki')) L.push('kota'); if (F('burnerHome')) L.push('burn'); return L; }
const lives = k => () => !F('end') && homeFolk().includes(k);
MAPS.village.npcs.push(
  { id: 'h1', x: 23, y: 18, spr: 'villager', dir: 'left', cond: lives('pris'), at: { night: [21, 13, 'right', 'sit'] }, talk: async () => { await say('Prisoner', 'We got as far as Ueno. The man at the inn wanted twenty mon each. Then somebody said there was a valley with nobody left in it.'); await say('Prisoner', 'We know how that sounds. We will go, if you say so.'); await say('Ren', 'There are four fields behind the pond. The top one floods.'); } },
  { id: 'h2', x: 25, y: 18, spr: 'woman2', dir: 'right', cond: lives('pris'), at: { night: null }, talk: () => say('Prisoner', 'I keep waking up to count the kegs. Then I hear the frogs, and I count those instead.') },
  { id: 'h3', x: 18, y: 13, spr: 'woman', dir: 'down', cond: lives('haru'), at: { night: null }, talk: () => say('Haru', 'South is far. You said your fields have nobody. ...You did not say it, exactly. You paid for a night, and I had time to think.') },
  { id: 'h4', x: 19, y: 13, spr: 'villager2', dir: 'left', cond: lives('haru'), at: { night: [21, 12, 'down', 'sit'] }, talk: () => say('Tadashi', 'I never found the ox. I heard it, though. In the gorge. Its eyes were red, I swear it. Haru says I was hungry.') },
  { id: 'h5', x: 19, y: 18, spr: 'child', dir: 'right', wander: true, cond: lives('kota'), at: { night: null }, talk: () => say('Kota', 'Is it true there is a big fish? The old man says there is. He said it and then he went and stood behind the shed for a while.') },
  { id: 'h6', x: 17, y: 19, spr: 'oldwoman', dir: 'right', cond: lives('kota'), at: { night: [22, 13, 'left', 'sit'] }, talk: () => say('Grandmother', 'I have buried two villages. I would like to try the other thing once.') });
mark('village', 'hearth', 21.5, 14.2, { cond: () => !F('end') && homeFolk().length > 0 }); mark('village', 'cloth', 24.4, 13.1, { cond: () => !F('end') && homeFolk().length > 1 });

/* ---------------------------------------------------------------- THE FOREST: rice of five colours */
const RICE = [[11, 12, 'red', [.80, .10, .06]], [11, 19, 'blue', [.10, .22, .62]], [24, 19, 'red', [.80, .10, .06]], [24, 22, 'blue', [.10, .22, .62]], [26, 22, 'yellow', [1.0, .66, .10]], [21, 12, 'black', [.03, .03, .035]]];
RICE.forEach(([x, y, c, col], i) => { mark('forest', 'rice', x + .5, y + .5, { c: col, cond: () => F('gonbei') && !(i === 4 && F('cache')) }); evt('forest', { type: 'touch', x, y, label: 'Look', cond: () => F('gonbei') && !(i === 4 && F('cache')), run: () => riceTouch(i, c) }); });
async function riceTouch(i, c) {
  setF('rice' + i); const n = [0, 1, 2, 3].filter(k => F('rice' + k)).length;
  if (i === 5) { await say('Black grains on a leaf, at the foot of the trail that goes up between the rocks.'); if (!F('riceB')) { setF('riceB'); await think('Black. The tortoise, winter, the north.'); } return; }
  if (i === 4) {
    if (n < 3) { await say('Yellow grains in the leaves. Somebody\'s lunch.'); return; }
    await say('Yellow. The emperor sits in yellow, in the middle, and thinks it is all about him. Here, then.'); Snd.sfx('grass'); await say('Under the leaves: a straw mat, and under the mat, a pack that has never been rained on.'); setF('cache'); Snd.sfx('chime'); addGold(150); await itemGet('crow_sandals', 1); await paperFound('merchant', 'Beneath them a folded sheet that smells of clove oil, the oil for swords.'); if (!F('kuroJoined')) return; await say('Kuro sniffs the sandals, sneezes, and looks at you as if you had brought home a skunk.'); return;
  }
  if (n === 1) { await say('A little heap of grains on a broad leaf. Raw rice, dyed ' + c + '. Good rice. The ants walk around it.'); await think('Somebody carried this here in a sleeve, and put it down as carefully as a cup.'); hear('rice'); }
  else await say(({ red: 'Red rice, on a leaf that points nowhere in particular.', blue: 'Blue rice. Not one grain has been touched.' })[c]);
  if (n === 3) await think('Red, blue, red, blue. It is not decoration. ...The four guardians. Every child has them over the bed. Blue dragon, red bird, white tiger, black tortoise. East. South. West. North.');
}
evt('forest', { type: 'step', x: 20, y: 9, w: 5, h: 2, cond: () => F('riceB') && !F('riceTrap'), run: async () => { setF('riceTrap'); await say('Bandit', 'Told you. Put down something pretty and they come and look.'); await say('Bandit', 'He came uphill for a handful of rice.'); await battle(['bandit', 'bandit'], { intro: 'Black: north, winter, and an ambush.' }); } });
andThen('forest', 'herbwoman', async () => { if (F('h_rice') || F('cache')) return; await say('Herb Gatherer', "Somebody is dyeing good rice and throwing it away. Birds won't touch it. Always blue on the east side of my path."); hear('rice'); });
butFirst('forest', 'woodcutter', async () => { await smell('woodcutter'); });
andThen('forest', 'woodcutter', async () => { if (F('h_rag') || F('wayBurners') || !qst('wolves')) return; await say('Woodcutter', "One more thing. Burners tie a rag where the path goes. Persimmon colour, eye height. Tōzō burned charcoal once, so he knows every rag in this wood. So do the crows, now."); hear('rag'); });
RUMOURS.rag.from = 'Woodcutter';
andThen('forest', 'pilgrim', async () => { if (!F('h_osaka')) { await say('Pilgrim', 'Osaka fell in the summer. Did you know? Ten years. And then one morning the gates stood open, from inside.'); hear('osaka'); } else if (!F('h_hut')) { await say('Pilgrim', 'If you go by the border road: there is an old woman up there who sells no tea and answers no greeting. But there are always fresh camellias by her door.'); hear('hut'); } });
/* Tōzō's men, afterwards */
MAPS.forest.npcs.push(
  { id: 'burn1', x: 18, y: 3, spr: 'bandit', dir: 'right', cond: () => F('campKiln'), at: { night: [18, 3, 'right', 'sit'] }, talk: async () => { await say('Burner', 'We were burners before him. It\'s worse money. You sleep, though.'); if (!F('burnerHome') && F('heads')) { const c = await ask('Burner', 'They say there is a valley west of here with nobody left in it. Is that true?', ['There is room', 'No']); if (c === 0) { setF('burnerHome'); await say('Burner', '...We helped them pick your floorboards, you know. After.'); await say('Ren', 'I know. The roof beams need cutting. You owe me a floor.'); } } else await shop(['gedoku', 'salve', 'makibishi'], 'Burner'); } },
  { id: 'burn2', x: 24, y: 3, spr: 'looter', dir: 'left', cond: () => F('campKiln'), at: { night: null }, talk: () => say('Burner', 'He was all right, before. He sang. You would not believe the voice on that man.') },
  { id: 'mushroom', x: 15, y: 17, spr: 'child', dir: 'down', cond: () => qst('wolves') === 3, at: { dusk: null, night: null }, talk: () => say('Child', 'I am allowed as far as the big tree now! Because of the wolves. Because there are no wolves.') });
mark('forest', 'kiln', 21.5, 2.6, { cond: () => F('campKiln') });

/* ---------------------------------------------------------------- THE GROVE */
evt('grove', { type: 'touch', x: 13, y: 10, cond: () => F('groveLanterns') && !F('pp_monk'), run: async () => { await say('With the lanterns burning, the stele throws four shadows. One of them falls on a flat stone that does not quite lie flat.'); await paperFound('monk', 'Under it, wrapped in a priest\'s sash, a sheet printed with crows.'); await think('Twelve years. The monk said the lanterns have been dark for twelve years.'); } });
MAPS.grove.npcs = [...(MAPS.grove.npcs || []), { id: 'monkhome', x: 15, y: 11, spr: 'monk_npc', dir: 'left', cond: () => F('groveLanterns') && qst('shrine') === 3 && isNight(), talk: async () => { await say('Wandering Monk', 'I walked here in the dark, with my eyes shut for the last part. ...They are smaller than I remember.'); await monkPaper(); } }];
async function monkPaper() {
  if (!F('pp_monk') || F('shown_monk')) return; const c = await ask(null, 'You have the sheet from under the stele in your sleeve.', ['Show it', 'Say nothing']); if (c !== 0) return; setF('shown_monk');
  await say('He looks at it for as long as it takes to read it twelve times.'); await say('Wandering Monk', 'A young man came who had not slept. He wanted an oath against his own father. I told him to eat something. He put silver on the step.'); await say('Wandering Monk', 'I told myself that a brush is not a knife. I have had twelve years to look at the difference.'); if (!F('yukiRevealed')) await think('Against his own father. Whose hand am I holding?');
}

/* ---------------------------------------------------------------- UENO */
Object.assign(who('town', 'merchant'), { at: { dusk: [18, 5, 'up'], night: null } }); Object.assign(who('town', 'ronin'), { at: { dusk: [26, 5, 'right'], night: [30, 19, 'down', 'sit'] } }); Object.assign(who('town', 'child'), { at: { dusk: [6, 7, 'up'], night: null } });
Object.assign(who('town', 'refugee'), { at: { night: [15, 17, 'down', 'sit'] } }); Object.assign(who('town', 'husband'), { at: { night: [16, 17, 'left', 'sit'] } }); Object.assign(who('town', 'oldwoman'), { at: { night: null } }); Object.assign(who('town', 'kota'), { at: { night: null } }); Object.assign(who('town', 'woman2'), { at: { night: null } }); Object.assign(who('town', 'priest'), { at: { night: [6, 21, 'down', 'sit'] } });
{ const gone = (id, f) => { const n = who('town', id), c = n.cond; n.cond = () => (!c || c()) && !f(); }; gone('refugee', () => lives('haru')()); gone('husband', () => lives('haru')()); gone('oldwoman', () => lives('kota')()); gone('kota', () => lives('kota')()); }
MAPS.town.npcs.push({ id: 'patrol2', x: 24, y: 7, spr: 'crow', dir: 'left', wander: true, cond: () => isNight() && !F('hanzaki'), talk: async () => { await smell('patrol2'); if (has('crow_sandals')) await say('He looks at your feet. Then he looks away, the way you look away from a colleague.'); else await say('A man of the watch, in the watch\'s hat. His sandals are tied with black cord.'); } },
  { id: 'clerk', x: 8, y: 22, spr: 'innkeep', dir: 'left', cond: () => F('clerkOn') }, { id: 'sleeve', x: 6, y: 22, spr: 'crow', dir: 'right', cond: () => F('clerkOn') && hour() === 4 },
  { id: 'rooflady', x: 8, y: 3, z: 1, spr: 'yuki_mask', dir: 'right', cond: () => !!G.roofLady });
mark('town', 'bench', 31.5, 5.35); mark('town', 'slip', 31.5, 11.5, { cond: () => !F('slip') && !F('pp_mizuno') }); mark('town', 'offer', 5.5, 23.3); mark('town', 'jizo', 8.1, 23.2);
evt('town',
  { type: 'touch', x: 3, y: 24, w: 4, label: 'Offer', run: () => offering() }, { type: 'touch', x: 7, y: 24, w: 3, label: 'Pray', run: () => shrine() },
  { type: 'touch', x: 31, y: 5, label: 'Sit', run: () => waitMenu(F('benchSat') ? null : (setF('benchSat'), 'The bench outside the teahouse. Somebody has carved a tally into it: days waited, not cups drunk.')) },
  { type: 'touch', x: 31, y: 11, label: 'Pick up', cond: () => !F('slip') && !F('pp_mizuno'), run: async () => { setF('slip'); Snd.sfx('page'); await letter(['At the crossroads. Persimmon seed, after the needle.']); await think('Dropped beside the magistrate\'s step, by somebody who was not paying attention. Persimmon seed. After the needle. That is a time, or a very bad poem.'); } },
  { type: 'door', x: 34, y: 16, run: catTouch }, { type: 'door', x: 5, y: 16, cond: isNight, run: async () => { await say('Child', '(through the shutter) She\'s on the roof again. Don\'t look. If you look, she goes.'); hear('lady'); } },
  { type: 'step', x: 5, y: 19, w: 5, h: 5, cond: () => F('slip') && !F('pp_mizuno') && (hour() === 4 || hour() === 2) && clockOn() && G.flags.clerkAt !== hour() + 12 * daysOut(), run: rendezvous },
  { type: 'step', x: 17, y: 7, w: 8, h: 6, cond: () => isNight() && !F('roofLady') && !F('falls'), run: roofLady });
MAPS.town.touchTiles.t = null; delete MAPS.town.touchTiles.t;
async function offering() {
  setF('gridSeen'); await say('An offering box with two slots, and over it a small beam scale, green with age. Words are cut into the lid.');
  if (has('alphabet')) { await say('The drawer stands open. There was one thing in it, and you have it.'); return; }
  if (G.gold < 4) { await think('Four roads, four mon. I do not even have that.'); return; }
  if (!await UI.push(new CoinPuzzle())) return; G.gold -= 4; await say('Somewhere inside the box a latch lets go. A drawer slides out, as smoothly as if it had been waiting.');
  await itemGet('alphabet', 1); await think('Father\'s hand. His grid: seven parts, seven colours. He made us write in it until our hands knew it. Mine never did. Yuki\'s did.'); await think('He must have left it here for whoever could count.'); if (!F('poem')) { await say('The squares are empty. All forty-nine of them.'); await think('"If you know the song, you know the squares." What song?'); }
}
async function catTouch() {
  const h = hour(); await say('A cat sits on the step with the confidence of the only resident who is not afraid. It looks at you.'); await UI.push(new CatEyes(h));
  if (!F('catSeen')) { setF('catSeen'); await say('Old Man', '(from inside) Don\'t mind him. Round at sunrise and at sunset. At noon you could sew with it. I have not looked at the sky in ten years.'); }
}
async function rendezvous() {
  const h = hour(); G.flags.clerkAt = h + 12 * daysOut(); setF('clerkOn'); await wait(.2);
  if (h === 2) { await say('Mizuno\'s clerk stands at the shrine, alone. He sees you, buys a stick of incense he clearly does not want, and leaves.'); G.flags.clerkOn = 0; await think('Right shape. Wrong side of noon.'); return; }
  const c = who('town', 'clerk'), s = who('town', 'sleeve'); await say('Mizuno\'s clerk, and a man whose face does not match his sleeves. A purse goes one way. A sheet of paper goes the other.'); await say('Clerk', 'He says this is the last one. He says he has not slept.'); await say('Then they see you.'); Snd.sfx('alert'); walkNpc(c, ['right', 'right', 'right', 'up', 'up', 'up'], 5); walkNpc(s, ['left', 'up', 'up', 'up', 'up'], 6); await wait(.9); await say('They run in two directions. The paper falls between them, face down, and does not blow away. It is heavier than paper should be.'); G.flags.clerkOn = 0;
  await paperFound('mizuno');
}
async function roofLady() {
  setF('roofLady'); G.roofLady = 1; await wait(.1); shot(8.4, 3.6, { d: 17, p: 26, fy: 3.4, y: 10, dof: 0, cut: 1, vista: 1, mv: { d: -2.4, s: 4 } }); await wait(1.9); await say('On the roof of the inn, against the sky, somebody is sitting very still.'); G.roofLady = 0; Snd.sfx('step'); await wait(.9); shot(); await say('A tile clicks. Then it is only a roof.'); await think('She was looking at me. ...No. She was looking for something, and I was in the way.'); if (!F('h_lady')) hear('lady');
}
/* the gate: a pass, or the right sandals and a closed mouth */
MAPS.town.exits.find(e => e.to === 'pass').cond = () => has('permit') || F('gateSilent');
MAPS.town.exits.find(e => e.to === 'pass').blocked = async () => {
  if (!has('crow_sandals')) { await say('Gate Guard', "Halt. Nobody takes the Akame road without a pass. The council's orders, not mine. Take it up with Magistrate Mizuno."); return; }
  const now = hour() + 12 * daysOut(); if (G.flags.gateNo === now) { await say('Gate Guard', 'I still remember your voice. Come back when I have forgotten it.'); return; }
  await say('The guard looks at your feet.'); const c = await ask('Gate Guard', '...', ['Say nothing', 'Explain yourself']);
  if (c === 1) { G.flags.gateNo = now; await say('Ren', 'I have business at Akame. For the—'); await say('Gate Guard', 'Yours don\'t explain.'); await say('He looks at your face for the first time, and is sorry he did.'); await say('Gate Guard', 'Come back in an hour. I have a bad memory. I am paid for it.'); return; }
  setF('gateSilent'); await say('He does not look at your face. He lifts the bar, and then he studies the sky for a long time. He never saw you.'); await warp('pass', 17, 32, 'up');
};
/* what people in Ueno have heard */
butFirst('town', 'merchant', async () => {
  await smell('merchant'); if (F('pp_merchant') && !F('shown_merchant')) { const c = await ask(null, 'You have his paper in your sleeve.', ['Show it', 'Say nothing']); if (c === 0) { setF('shown_merchant'); await say('He looks at it the way one looks at a snake in a rice jar.'); await say('Merchant', 'What do you want for it?'); await say('Ren', 'Nothing.'); await say('Merchant', 'That is the most expensive answer I have ever had. ...Take these. Take them. I will sleep better if you owe me something.'); give('salve', 3); give('hyorogan', 2); give('smokeball', 3); return true; } }
});
andThen('town', 'merchant', async () => { if (!F('h_cart')) { await say('Merchant', 'And that cart was light going up. It was heavy coming down. Four worn coins for a good one, and smile while you say it: that is trade. That cart was not trade.'); hear('cart'); } });
andThen('town', 'ronin', async () => { if (isNight() && !F('h_sit')) { await say('Drunk Rōnin', 'We had passwords. Oh, we had beautiful passwords. "Call mountain. If he answers river, he\'s a friend. Or a fool." So we taught ours to sit down on every other word. Any other word. Down you sat. You should have seen the ones who stayed standing.'); hear('sit'); } else if (!F('h_dead12') && F('townSeen')) { await say('Drunk Rōnin', 'There\'s a monk at Akame who gives rice to strangers. Ask him what he did. He never tells you. I like that in a man.'); hear('dead12'); } });
andThen('town', 'woman2', async () => { if (!F('h_sold')) { await say('Townswoman', 'And Mizuno keeps two account books. Everyone knows. His clerk reads the wrong one aloud.'); hear('sold'); } });
{ const n = who('town', 'patrol'); n.at = { night: [24, 19, 'left'] }; }
async function patrolTalk() {
  if (F('hanzaki')) { await say('Hired Spearman', 'Half of us walked off on the day the tower stopped answering. I stayed. I had already unpacked.'); return; }
  if (!F('h_lights') && G.flags.patrolN) { await say('Hired Spearman', 'Up on the plateau there are four fires, some nights. Never in the order you\'d light them. I told the captain. He told me I had seen three.'); hear('lights'); return; }
  G.flags.patrolN = (G.flags.patrolN || 0) + 1; await say('Hired Spearman', R.pick(['Move along.', 'The council pays me to stand here. It has ten heads, and they have never yet agreed on which way I should face.', 'They say Lord Nobunaga will send forty thousand men into Iga before the leaves fall. I say they say a lot.']));
}
/* the child sings; the song is the key to an alphabet */
who('town', 'child').talk = async () => {
  const n = G.flags.childN = (G.flags.childN || 0) + 1;
  if (n % 4 === 1) await say('Child', "Mother says don't talk to men dressed in black. Are you a shinobi? You're a shinobi."); else if (n % 4 === 2) { await say('Child', "I ro ha ni ho he to... 'The colours are bright, but the flowers fall.' Every letter is in it once! Grandmother says I must sing it until I can write it."); if (!F('poem')) { setF('poem'); if (has('alphabet')) { await think('Every letter, once. Forty-seven of them, and one left over. ...Forty-nine squares.'); toast("Father's alphabet is filled in", '#d8c890'); } else await think('Father made us write it until our hands knew it. In squares.'); } }
  else if (n % 4 === 3) { await say('Child', 'There was a lady on the roof last night! She looked at the smith\'s house for a long time and then she cried. She didn\'t make a sound!'); hear('lady'); } else { await say('Child', 'Did you see the star with the broom? It\'s got a tail like a dog!'); hear('comet'); }
};
andThen('town', 'priest', async () => { if (!F('h_bell') && !F('groveLanterns')) { await say('Priest', 'On still nights I hear a bell from the forest. There is no temple in the forest.'); hear('bell'); } else if (isNight() && !F('priestNight')) { setF('priestNight'); await say('Priest', 'You came at night. People who come in the daytime ask me how to forgive. People who come at night ask me whether they have to.'); await say('Priest', 'You do not have to. But you will be the one who carries it to the well every morning.'); } });
andThen('town', 'kota', async () => { if (!F('h_fish')) { await say('Kota', 'There\'s a really big fish in the pond at Kagenuma. A boy told me. He had a sewn-up ear.'); await think('...When? When did you meet him?'); await say('Kota', 'Summer! He said nobody knows about it.'); hear('fish'); } });
/* Haru: the inn is twenty mon, and she has nineteen */
butFirst('town', 'refugee', async () => {
  if (!isNight() || F('haruPaid')) { if (F('haruPaid') && !F('haruThanks')) { setF('haruThanks'); await say('Haru', 'Ren-san. I asked the innkeeper your name. ...I slept. I had forgotten that it is a thing you do on purpose.'); } if (F('gonbei') && F('haruPaid') && !F('h_grave') && !F('graveSeen')) { await say('Haru', 'We came through your valley. Your Gonbei digs well, for a man with one good arm. He dug one more than you have dead.'); hear('grave'); } return; }
  await say('Refugee', 'The inn is twenty mon. I counted ours. We have nineteen.'); if (G.gold < 20) { await think('So do I, near enough.'); return true; } const c = await ask('Refugee', 'It is all right. The eaves are dry.', ['Give her twenty mon', 'Wish her a dry night']); if (c === 0) { G.gold -= 20; Snd.sfx('coin'); setF('haruPaid'); await say('Haru', 'Haru. My name is Haru. If somebody pays for my bed, he should know whose bed it was.'); } return true;
});
/* Sakichi, Mizuno: afterwards */
async function sakichiExtra() {
  await smell('sakichi'); if (F('pp_sakichi') && !F('shown_sakichi')) { const c = await ask(null, 'You have his paper in your sleeve.', ['Show it', 'Say nothing']); if (c === 0) { setF('shown_sakichi'); await say('Sakichi', '...You read the last line.'); await say('Ren', 'I read the last line.'); await say('Sakichi', 'I have never in my life not sold something. It was a very strange feeling. Sit down. Free ones. True ones, God help me.'); let n = 0; for (const k of ['hut', 'lights', 'sit', 'dead12', 'bell', 'rag']) if (n < 2 && !F('h_' + k) && !RUMOURS[k].done()) { await say('Sakichi', RUMOURS[k].t); hear(k); n++; } return true; } }
  const L = Object.keys(RUMOURS).filter(k => RUMOURS[k].at && !F('h_' + k) && !RUMOURS[k].done() && k !== 'grave' && k !== 'fish'); if (!L.length || !F('sakichi')) return false; const c = await ask('Sakichi', 'Tea is still one mon. For five I say something while you drink it.', ['Tea and talk (5 mon)', 'About the road', 'Leave']); if (c === 2) return true; if (c === 1) return false; if (G.gold < 5) { await say('Sakichi', 'Then look at the tea. It is instructive.'); return true; } G.gold -= 5; Snd.sfx('coin'); const k = R.pick(L); await say('Sakichi', RUMOURS[k].t); hear(k); return true;
}
async function mizunoExtra() {
  await smell('mizuno'); if (F('hanzaki') && !F('shown_mizuno')) { await say('Clerk', 'The magistrate is ill. He is... he is burning some old books. For the warmth.'); if (!F('pp_mizuno')) return true; }
  if (F('pp_mizuno') && !F('shown_mizuno')) { const c = await ask(null, 'You have his paper in your sleeve.', ['Show it', 'Say nothing']); if (c === 0) { setF('shown_mizuno'); await say('He reads his own handwriting. All of it. Forty-one hearths.'); await say('Mizuno', 'It was a list. One makes lists. Nobody tells you what they are for.'); await say('Ren', 'You knew the hour we barred the gate.'); if (!has('permit')) { await say('He takes a sheet, and a seal, and writes you a pass. He does not look up.'); give('permit'); setF('ch', Math.max(3, G.flags.ch || 0)); } else { await say('He pushes a purse across the table. You leave it where it is. When you are at the door you hear him begin to count it, and stop.'); } return true; } }
  if (F('falls') && !has('permit') && !has('war_fan') && !F('mizFalls')) { setF('mizFalls'); await say('Mizuno', 'You have been up there without a pass. I can smell the falls on you. ...Bring me the fan anyway. I pay for what I am ashamed of.'); return true; } return false;
}

/* ---------------------------------------------------------------- AKAME: four fires, a medicine box, a road that waits */
evt('pass',
  { type: 'step', x: 17, y: 2, w: 2, cond: () => !F('firesSeen') && F('falls'), run: async () => { setF('firesSeen'); await vista(18, -3, { d: 20, p: -3, y: 4, fy: 5, mv: { y: -4, d: -3 } }, 'From the notch you can see the tower of Kuroiwa, a black tooth with four windows. A light in the third. The first. The fourth. The second. Then nothing, for a hundred breaths. Then again.'); await think('Third, first, fourth, second. It is asking somebody something. And nobody down here is answering.'); hear('lights'); } },
  { type: 'touch', x: 15, y: 5, label: 'Look', cond: () => F('falls') && !F('medicine'), run: async () => { if (!F('stripSeen')) { setF('stripSeen'); await say('A dead camellia lies on a flat stone, as if somebody had put it down and meant to come back. Under it, a strip of paper with three signs.'); await think(has('alphabet') ? 'Father\'s alphabet again. Water, earth, earth.' : 'The same signs as on the note she gave me. Two halves that do not belong together.'); return; } if (!F('read_tsubaki')) { await say('The strip under the camellia. Water beside yellow. Earth, plain. Earth beside black.'); if (has('alphabet')) await readDoc('alphabet', 'tsubaki'); if (!F('read_tsubaki')) return; } await say('Tsu. Ba. Ki. So this one is meant for whoever knows her name. You lift the flat stone.'); setF('medicine'); Snd.sfx('item'); give('tonic', 2); give('salve', 3); await say('A medicine box, Kōka work, and a note in an old woman\'s hand: "For when you will not listen. — A."'); } });
mark('pass', 'camstone', 15.5, 5.6, { cond: () => F('falls') && !F('medicine') });
MAPS.pass.lanternPuzzle = { order: [[21, 4], [10, 4], [25, 4], [14, 4]], gates: [], flag: 'fires', msg: 'Four lights stand on the plateau. High above, the tower goes dark, satisfied.', onSolve: async () => { G.ents = G.ents.filter(e => e.id !== 'scout' || inCombat(e)); await think('All is well, says the mountain. ...Their scouts will sleep tonight.'); } };
MAPS.pass.exits.find(e => e.to === 'fortress').cond = () => F('falls');
MAPS.pass.exits.find(e => e.to === 'fortress').blocked = async () => { await think('Two crows on the road above. They are not looking at me. They are looking down at the bridge, waiting for somebody to cross it.'); await think('...Good. I want one of them alive.'); };
MAPS.pass.touchTiles = Object.assign(MAPS.pass.touchTiles || {}, {});
butFirst('pass', 'monk', async () => { await smell('monk'); if (F('pp_monk') && !F('shown_monk')) { await monkPaper(); return F('shown_monk'); } });
{ const n = who('pass', 'monk'); n.cond = () => !(F('groveLanterns') && qst('shrine') === 3 && isNight()); }

/* ---------------------------------------------------------------- KUROIWA */
mark('fortress', 'hearth', 9.5, 24.1, { cond: () => musterOn() }); mark('fortress', 'slip', 28.5, 20.25, { cond: () => !F('orderSeen'), h: 1.1 });
const musterOn = () => has('crow_sandals') && F('heads') && !F('muster') && !F('hanzaki'); const MUST = [[7, 23, 'right'], [8, 25, 'up'], [11, 25, 'up'], [12, 23, 'left']];
MUST.forEach(([x, y, d], i) => MAPS.fortress.npcs.push({ id: 'mu' + i, x, y, spr: i % 2 ? 'crow2' : 'crow', dir: d, seat: 0, cond: musterOn, talk: () => muster() })); MAPS.fortress.npcs.push({ id: 'mucap', x: 9, y: 23, spr: 'crow2', dir: 'down', cond: musterOn, talk: () => muster() });
async function muster() {
  const crows = ['mu0', 'mu1', 'mu2', 'mu3'].map(id => who('fortress', id)), pose = q => { for (const n of crows) n.pose = q; };
  if (!F('musterSaw')) { setF('musterSaw'); await say('Four crows round a fire, and one with a list. He is not looking up. He says a word, and they move.'); await say('Crow Captain', 'Yama.'); await say('Crow', 'Kawa.'); await say('Crow Captain', 'Umi.'); pose('sit'); await wait(.9); await say('Nobody answers. All four sit down.'); pose(null); }
  const c = await ask('Crow Captain', 'Six on the list. I count five. Are you the sixth?', ['Stand in the ring', 'Walk on']); if (c !== 0) return;
  const W = [['Yama', 0], ['Kawa', 1], ['Umi', 1], ['Yama', 0], ['Tsubaki', 1]], time = F('fires') ? 5 : 3.4; let i = 0; face(G.pl, 9.5 * 16 - G.pl.x, 23.4 * 16 - G.pl.y);
  for (const [w, a] of W) {
    if (w === 'Tsubaki' && withYuki()) await say('Beside you, she has sat down a heartbeat before the word.'); const r = await UI.push(new WordCall({ who: 'Crow Captain', word: w, opts: ['Kawa', 'Sit down'], time })); if (a) { pose('sit'); if (r === 1) kneel(.35); await wait(.8); }
    if (r !== a) { pose(null); G.pl.poseA = G.pl.pose = null; G.pl.poseT = 0; await say(a ? 'Everybody is sitting. You are not.' : r < 0 ? 'It is quiet. It goes on being quiet.' : 'You are sitting. Nobody else is.'); await say('Five heads turn.'); setF('musterLost', (G.flags.musterLost || 0) + 1); await battle(['shinobi', 'scout', 'scout'], { intro: 'The ring closes!' }); setF('muster', 2); return; }
    pose(null); if (a) { G.pl.poseA = G.pl.pose = null; G.pl.poseT = 0; await wait(.25); } i++;
  }
  setF('muster'); Snd.sfx('chime'); await say('Crow Captain', 'Six. Good. Half of you, off the walls tonight. The tower is quiet.'); await say('Crow', 'The old man from the valley was here again. He wants to give the purse back.'); await say('Crow Captain', 'And?'); await say('Crow', 'We let him hold it out for a while.'); await think('Give it back.'); await fadeOut(.4); await wait(.3); await fadeIn(.4); G.ents = G.ents.filter((e, k) => k % 2 || inCombat(e));
}
evt('fortress',
  { type: 'touch', x: 4, y: 19, label: 'Look inside', run: async () => { if (F('dogsFed')) { await say('Two trays of cold ash. The bell lies where it fell.'); return; } setF('traySeen'); await say('The kennel-master\'s hut. Two flat trays of ash on the table, a line of powdered incense drawn in each, and a string that runs over both of them to a small iron bell.'); if (!await UI.push(new TrayPuzzle())) return; setF('dogsFed'); G.ents = G.ents.filter((e, k) => e.id !== 'dog' && (k % 2 || inCombat(e))); await say('The hounds go to their bowls at the same moment as the guards go to the gate. For the length of one meal, the yard belongs to nobody.'); await say('There is a crate under the table.'); give('horoku', 2); } },
  { type: 'touch', x: 28, y: 19, label: 'Read', run: async () => { if (!F('orderSeen')) { setF('orderSeen'); await say('Rice bales to the ceiling, powder kegs, the Oda crest on every one. Nailed to the post, the order of the night: four signs, two and two.'); } else await say('The order of the night. Tree beside white. Fire beside white. Then: body beside blue, person beside blue.'); if (has('alphabet') && !F('read_yamakawa')) await readDoc('alphabet', 'yamakawa'); else if (!has('alphabet')) await think('Father\'s signs. On a crow\'s wall. ...He taught somebody else, before us.'); } },
  { type: 'touch', x: 27, y: 2, label: 'Search', cond: () => F('hanzaki') && !F('pp_headman'), run: async () => { await say("Hanzaki's desk. A receipt from a ship at Sakai: black paste, one jar, nine pieces of silver. The seal on it is Oda's."); await think('Nine pieces of silver. That is what it costs to make a boy forget his name.'); await paperFound('headman', 'Under the receipts, a sheet printed with crows.'); } });
mark('fortress', 'desk', 27.5, 2.6, { cond: () => true });
MAPS.fortress.touchTiles.k = async () => {
  if (!F('heads')) { await say('Pikes. Heads.'); return; } if (!F('hanzaki')) { await say('When this is over, you will come back and bury every one of them. You promise them that, out loud.'); return; }
  const [dx, dy] = DV[G.pl.dir], x = Math.floor((G.pl.x + dx * 13) / 16), y = Math.floor((G.pl.y - 4 + dy * 12) / 16); if (F('bk_' + x)) { await say('An empty pike.'); return; } kneel(.8); await wait(.8); setF('bk_' + x); await say(x === 13 ? 'He weighs almost nothing. Somebody combed his hair before they put him here.' : 'You close his eyes. It takes two tries.'); rise(.7); await wait(.7);
  if ([10, 13, 20, 23].every(k => F('bk_' + k))) { setF('buried'); await fadeOut(.8); await wait(.6); await fadeIn(.8); await say('Four mounds outside the wall, under the first pines. It takes until your hands bleed. Nobody shoots at you. On the wall, somebody takes off his helmet.'); if (F('motherMet')) await say('On the smallest one you put a name.'); }
};
for (const [k, x] of [[10, 5.5], [13, 6.8], [20, 8.1], [23, 9.4]]) mark('fortress', 'mound', x, 27.3, { cond: () => F('buried'), s: k === 13 ? .72 : 1 });

/* ---------------------------------------------------------------- KARASU-JŌ: boards that hold their tongue */
const QUIET = ['12,24', '12,23', '13,23', '14,23', '15,23', '16,23', '16,22']; for (const q of QUIET) { const [x, y] = q.split(',').map(Number); mark('castle', 'nails', x + .5, y + .5); }
async function boardSong(tx, ty) {
  if (ty < 22 || ty > 24 || tx < 12 || tx > 17) { if (ty < 22 && Lead.brd) { if (!Lead.brdN && !F('brdQuiet')) { setF('brdQuiet'); run(async () => { await say(withYuki() ? 'Not one board has spoken.' : 'You have crossed without a sound.'); if (withYuki() && !F('yukiRevealed')) await say('Tsubaki', 'Somebody used to make me do that with a cup of water on my head.'); }); G.ents = G.ents.filter((e, i) => !(i % 2) || inCombat(e)); } Lead.brd = 0; Lead.brdN = 0; } return; }
  Lead.brd = 1; if (QUIET.includes(tx + ',' + ty) || F('brdQuiet') && F('yukiRevealed')) return; Lead.brdN = (Lead.brdN || 0) + 1; Snd.sfx('wood'); Snd.sfx('chime', { v: .4 }); makeNoise(tx * 16 + 8, ty * 16 + 8, 150, 'step'); fxAdd('parry', { x: tx * 16 + 8, y: ty * 16 + 10, life: .4 });
  if (!F('brdSaid')) { setF('brdSaid'); run(async () => { await say('The board sings. One clear, small note, like a bird that has been stepped on.'); if (withYuki()) await say('Tsubaki', 'Nobody lights the way for a guest he likes.'); await think('Nailed loose, on purpose. Some of them. The others have two dark nail heads.'); }); return; }
  if (Lead.brdN === 4) { Lead.brdN = 5; run(async () => { await say('The fourth note is still hanging in the air when two shadows let go of the beams.'); await battle(['shadow', 'shadow'], { intro: 'They were waiting for the song.' }); }); }
}
evt('castle', { type: 'touch', x: 5, y: 17, label: 'Open', cond: () => F('chest_castle_5_17') && !F('pp_servant'), run: () => paperFound('servant', 'The false bottom of the chest gives under your thumb. A sheet printed with crows, folded very small, by somebody who did not want to see it again.') },
  { type: 'step', x: 13, y: 30, w: 4, h: 1, cond: () => P.eq.charm === 'kota_charm' && !F('bellRang'), run: async () => { setF('bellRang'); Snd.sfx('bell'); await say('The bell at your belt rings, once. You are standing quite still.'); } });

/* ---------------------------------------------------------------- MEETINGS ON THE ROAD */
const SPOT = { forest: [[15, 17, 'right'], [29, 14, 'left']], pass: [[25, 25, 'left'], [14, 11, 'right']] };
const MEET = {
  forest: [
    { id: 'lute', spr: 'monk_npc', talk: async () => { await say('Lute Priest', 'Feet of a young man, tired. Stop a moment. They tell me there is something in the sky. What does it look like?'); const c = await ask('Lute Priest', 'I ask everyone. I collect the answers.', ['A star with a broom', 'There is nothing there']); if (c === 0) { await say('Ren', 'A white star with a broom behind it. As long as my hand.'); await say('Lute Priest', 'Pointing up, or down?'); await say('Ren', '...Away from the sun.'); await say('Lute Priest', 'You looked twice. Most people look once and go in. Here is one for you. "The bell of the Gion temple tolls into every man\'s heart to warn him." I leave out the rest. It is not cheerful.'); hear('comet'); } else await say('Lute Priest', 'Everyone lies to me about that. So it must be large.'); setF('m_lute'); } },
    { id: 'kasa', spr: 'monk_npc', n: 3, cond: () => has('crow_sandals'), talk: async () => { await say('Three pilgrims. Hats, staves, bells. White leggings with real dust on them.'); if (!F('kasaLook')) { setF('kasaLook'); await think('And sandals tied with black cord.'); } const c = await ask('Kasaman Pilgrim', 'Peace on your road, brother.', ['Greet them, and pass', 'Ask where they walked from']); setF('m_kasa'); if (c === 0) { await say('They look at your feet. You look at theirs. Everybody is very polite.'); return; } await say('Ren', 'Where have you walked from?'); await say('Kasaman Pilgrim', 'From Ise.'); await say('Ren', 'The dust on your leggings is red. Ise is grey.'); await battle(['scout', 'shinobi', 'scout'], { intro: 'The staves come apart in the middle!' }); addGold(120); } },
    { id: 'miko', spr: 'woman', cond: () => F('sakichi') || papersHeld().length > 0, talk: async () => { await say('Shrine Maiden', 'Paper from Kumano? Three mon. The crows are the letters, count them if you like. You write on the back. You sign. You mean it.'); await say('Ren', 'And if I do not?'); await say('Shrine Maiden', 'Break it, and somebody coughs blood.'); await say('She ties up her bundle.'); await say('Shrine Maiden', 'It isn\'t always the one who signed.'); setF('m_miko'); } },
    { id: 'wounded', spr: 'looter', pose: 'sit', cond: () => F('gonbei'), talk: async () => { await say('Looter', 'Don\'t. Please. You already did it once.'); await say('It is one of the men who were prying up your floor. He has walked this far with one hand on his side.'); const c = await ask('Looter', 'There was a fourth mark on that post of yours. We argued whether it was worth prying. ...Why would a man plane off his own children?', count('salve') ? ['Give him a salve', 'Leave him'] : ['Leave him']); if (count('salve') && c === 0) { takeItem('salve'); await say('Looter', '...I put a cup back, you know. On the shelf. It wasn\'t broken. I don\'t know why I did that.'); setF('looterFed'); } setF('m_wounded'); } },
  ],
  pass: [
    { id: 'boy', spr: 'ashigaru', cond: () => !F('hanzaki'), talk: async () => { await say('Boy with a Gun', 'Halt! I\'ll — is this still Ise?'); await say('Ren', 'No.'); await say('He is perhaps sixteen. The gun is longer than he is, and the match is out.'); const c = await ask('Boy with a Gun', 'They said to hold the ridge. Nobody said which ridge.', count('onigiri') ? ['Give him an onigiri', 'Take the gun away', 'Walk on'] : ['Take the gun away', 'Walk on']); const k = count('onigiri') ? c : c + 1; if (k === 0) { takeItem('onigiri'); setF('boyFed'); await say('He eats it in two bites, and then, ashamed, picks the grains off his sleeve one by one.'); await say('Boy with a Gun', 'If they put me on the wall. I\'ll aim high. I\'m not good anyway.'); } else if (k === 1) { await say('He lets go of it as if it had been hot the whole time. Then he runs, uphill, which is not the way home.'); addGold(60); } setF('m_boy'); } },
    { id: 'mother', spr: 'woman2', cond: () => F('townSeen'), talk: async () => { await say('A woman with a covered basket. She walks like someone who has decided not to stop.'); await say('Mother', 'Is this the road to the gate with the heads?'); if (F('heads')) { await say('Mother', 'I have brought his hair. From when he was small. I thought, if I show them it is the same hair, they will let me have the rest.'); const c = await ask(null, 'The smallest head at Kuroiwa had very fine, very black hair.', ['Tell her', 'Say nothing']); if (c === 0) { await say('Ren', 'They put my brother\'s name on him. He is not my brother. I looked at him for a long time. Somebody had combed his hair.'); await say('Mother', '...Tarokichi. His name is Tarokichi. He was afraid of the dark, so I walked fast.'); setF('motherTold'); await say('Ren', 'I will bring him down. I have promised it already. I did not know his name.'); } else await say('She nods, as if you had answered, and goes on up the hill.'); } else { await say('Ren', 'There is nothing up there that you should see.'); await say('Mother', 'That is what they said about the war.'); } setF('motherMet'); setF('m_mother', F('heads') ? 2 : 0); if (F('heads')) G.meet = null; } },
    { id: 'survey', spr: 'merchant', cond: () => F('heads'), talk: async () => { await say('A man with a folding table, a brush, and very clean hands. He is drawing the valley.'); await say('Surveyor', 'Lovely country. So many small castles. I have marked six hundred, and I have not finished the south.'); await say('Ren', 'Who is it for?'); await say('Surveyor', 'Oh, it is only a map.'); await say('He bows. It is a good bow.'); setF('m_survey'); } },
    { id: 'fire', spr: null, cond: () => isNight() && !F('falls'), fire: 1, talk: async () => { await say('A small fire, still burning. One bowl beside it, still warm.'); await say('Rice. Somebody has eaten all of it except the hard part at the bottom, which has been scraped off neatly and left on a leaf.'); await think('Whoever it was, she was taught not to waste anything. And to be gone.'); setF('m_fire'); } },
  ],
};
for (const m in MEET) { for (let i = 0; i < 3; i++) MAPS[m].npcs.push({ id: 'meet' + i, x: 1, y: 1, spr: 'monk_npc', dir: 'down', cond: () => G.meet && G.meet.map === m && i < (G.meet.q.fire ? 0 : G.meet.q.n || 1), talk: async () => { const q = G.meet.q; await q.talk(); if (q.n) { const c = G.meet; await fadeOut(.3); if (G.meet === c) G.meet = null; await fadeIn(.3); } } }); mark(m, 'hearth', 0, 0, { cond: () => G.meet && G.meet.map === m && G.meet.q.fire, pos: () => [G.meet.x + .5, G.meet.y + .5] }); }
for (const m of ['forest', 'pass']) SPOT[m].forEach(([x, y], i) => evt(m, { type: 'touch', x, y, label: 'Look', cond: () => G.meet && G.meet.map === m && G.meet.q.fire && G.meet.x === x && G.meet.y === y, run: () => G.meet.q.talk() }));
function roadMeet(m) {
  G.meet = null; const L = MEET[m.id]; if (!L || !F('meet_' + m.id)) { if (L) setF('meet_' + m.id); return; } if (Math.random() > .7) return; const q = L.find(q => (!F('m_' + q.id) || G.flags['m_' + q.id] === 0) && (!q.cond || q.cond())); if (!q) return;
  const S = SPOT[m.id].map(s => [s, Math.hypot(s[0] * 16 - G.pl.x, s[1] * 16 - G.pl.y)]).filter(s => s[1] > 110).map(s => s[0]); if (!S.length) return; const [x, y, d] = R.pick(S); G.meet = { map: m.id, q, x, y }; for (let i = 0; i < 3; i++) { const n = m.npcs.find(n => n.id === 'meet' + i); n.x0 = x + (i === 1 ? 1 : 0); n.y0 = y + (i === 2 ? 1 : 0); n.dir = n.dirN = d; n.spr = q.spr || 'monk_npc'; n.pose = q.pose || null; }
}

/* ---------------------------------------------------------------- TALK BY THE FIRE */
const Y = (...a) => a, TALKS = [
  { id: 'f1', at: ['forest'], c: () => withYuki() && F('tozo') && !F('yukiRevealed'), l: [['Ren', 'He said he should have stayed a charcoal burner.'], ['Tsubaki', 'Everybody is something harmless first.'], ['Ren', 'What were you?'], ['Tsubaki', 'Loud.']] },
  { id: 'f2', at: ['forest', 'otogi'], c: () => withYuki() && !F('yukiRevealed'), l: [['', 'Tsubaki counts under her breath.'], ['Ren', 'What are you counting?'], ['Tsubaki', 'Lanterns. My brother was afraid of... somebody\'s brother was afraid of the dark. You count, and by ten it is only dark.']] },
  { id: 'f3', at: ['pass', 'passTop'], c: () => withYuki() && F('campDone') && !F('yukiRevealed'), l: [['Tsubaki', 'You lead with your shoulder.'], ['Ren', 'My father said that.'], ['Tsubaki', 'Then he said it to a wall.']] },
  { id: 'f4', at: null, c: () => withYuki() && F('kuroJoined') && !F('yukiRevealed'), l: [['', 'Kuro brings her a stick. He has not brought anyone a stick since the fire.'], ['Ren', 'He likes you.'], ['Tsubaki', 'He has no taste. He likes rice cooked by you.']] },
  { id: 'f5', at: ['passTop', 'pass'], c: () => withYuki() && F('falls') && !F('heads'), l: [['Tsubaki', 'If it is his head.'], ['Ren', 'It isn\'t.'], ['Tsubaki', 'You can\'t know that.'], ['Ren', '...No. I can\'t.']] },
  { id: 'f6', at: null, c: () => withYuki() && F('heads') && !F('yukiRevealed'), l: [['Ren', 'Whose son was he?'], ['Tsubaki', 'I asked. Nobody missed one. That is the part I can\'t...'], ['', 'She does not finish.']] },
  { id: 'f7', at: null, c: () => withYuki() && F('orderSeen') && !F('yukiRevealed'), l: [['Tsubaki', 'Somebody in a clean room bought all that powder.'], ['Ren', 'Father used to say the shortest war is the one you are paid for twice.']] },
  { id: 'f8', at: ['otogi'], c: () => withYuki() && F('akaneMet') && !F('yukiRevealed'), l: [['Ren', 'You did not come to the door.'], ['Tsubaki', 'She knows my walk.'], ['Ren', 'Who is she?'], ['Tsubaki', 'Somebody who asks if you have eaten when she means something else.']] },
  { id: 'f9', at: ['castle'], c: () => withYuki() && F('hanzaki') && !F('yukiRevealed'), l: [['Tsubaki', 'If he does not know you.'], ['Ren', 'He will.'], ['Tsubaki', 'If he doesn\'t. Talk about something stupid. Not Father. Not home. Something only an idiot would remember.']] },
  { id: 'f10', at: null, c: () => withYuki() && F('yukiRevealed'), l: [['Yuki', 'Do you still cook it like that?'], ['Ren', 'Like what?'], ['Yuki', 'Nobody corrected you for two weeks, and you still...'], ['Ren', 'You could have cooked.'], ['Yuki', 'I was in disguise.']] },
  { id: 'f11', at: null, c: () => withYuki() && F('yukiRevealed') && F('roofLady'), l: [['Yuki', 'You looked up. In Ueno. I nearly came down.'], ['Ren', 'I thought you were a tile.'], ['Yuki', 'I have been called worse this month.']] },
  { id: 'f12', at: null, c: () => F('kuroJoined'), l: [['', 'Kuro sleeps with his back against yours. Every time the wind shifts, his ear goes up toward the valley, and comes down again.']] },
];
function talkAt(k) { return TALKS.find(t => !F('t_' + t.id) && (!t.at || t.at.includes(k)) && t.c()); }
async function fireTalk(q) { setF('t_' + q.id); G.campfire = { x: G.pl.x + 18, y: G.pl.y + 6 }; await fadeOut(.5); if (clockOn() && dayPart() === 'day') G.flags.hr = 7; advance(1); await reload(); Music.play('camp'); for (const c of G.party || []) { c.x = G.pl.x + (c.kind === 'kuro' ? -16 : 34); c.y = G.pl.y + (c.kind === 'kuro' ? 8 : 4); face(c, G.campfire.x - c.x, G.campfire.y - c.y); } face(G.pl, 18, 6); G.pl.poseA = { c: 'kneel', a: .45, b: 2.3, d: .1, t: 0 }; await fadeIn(.7); await wait(.6); for (const [n, s] of q.l) await (n ? say(n, s) : say(s)); await wait(.4); await fadeOut(.6); G.campfire = null; G.pl.poseA = G.pl.pose = null; G.pl.poseT = 0; P.hp = maxHP(); P.ki = maxKi(); Music.play(G.map.music); await fadeIn(.6); }

/* ---------------------------------------------------------------- OTOGI PASS: the border, the lookout, a voice behind a door */
Object.assign(MAPS.otogi, {
  weather: null, digs: [[24, 14, 'hyorogan', 2], [7, 17, 'gold', 120]], chests: { '26,9': { item: 'tonic', n: 1 } }, noSpawn: [[5, 3, 13, 11], [22, 5, 7, 6], [0, 18, 6, 6]],
  exits: [{ x: 16, y: 0, w: 2, to: 'otogi', tx: 16, ty: 2, dir: 'down', cond: () => false, blocked: () => say('The road goes down into Kōka. A rope of straw hangs across it, with folded paper on it: not a wall, only a question. It is not your side.') }, { x: 18, y: 27, w: 2, to: 'grove', tx: 6, ty: 17, dir: 'right' }, { x: 33, y: 19, h: 2, to: 'pass', tx: 9, ty: 5, dir: 'right' }],
  npcs: [], events: [], touchTiles: { j: null },
  onEnter: async () => { setF('wayMoss'); if (!F('otogiSeen')) { setF('otogiSeen'); await vista(17, 10, { d: 27, p: 8, y: 12, fy: 2.4, mv: { y: -9, d: -4 } }, 'Otogi, the pass of the honoured meal. A holy man was fed here once, they say, and nobody can agree on the century. Behind you is Iga. In front of you is not.'); } },
}); delete MAPS.otogi.touchTiles.j;
evt('otogi',
  { type: 'step', x: 23, y: 7, w: 5, h: 2, cond: () => !F('lookout'), run: lookout }, { type: 'touch', x: 10, y: 14, label: 'Read', run: async () => { await say('The border stone. On one side ten notches, on the other twelve. Rain has made them the same depth.'); await think('Ten men of Iga and twelve of Kōka met here when somebody had to be right. Father came every spring. He said the food was terrible and nobody ever died of it.'); } },
  { type: 'door', x: 10, y: 7, run: akaneDoor });
mark('otogi', 'bowl', 11.35, 8.25); mark('otogi', 'bench', 12.6, 8.35); mark('otogi', 'smoke', 8.5, 4.6, { h: 4.2 });
way('otogi', 32, 18, { f: 'wayBorder', to: 'pass', tx: 9, ty: 5, dir: 'right', cond: () => false, txt: '', q: '' }, 0, 0); MARKS.otogi.pop(); MAPS.otogi.events.shift();
way('pass', 7, 5, { f: 'wayBorder', to: 'otogi', tx: 32, ty: 19, dir: 'left', txt: RAG + ' Behind it a deer track goes along the shoulder of the mountain, toward the north-west.', q: 'It will come out on the border.' }, 8.3, 4.5);
async function lookout() {
  setF('lookout'); setF('glimpse'); for (const k of Object.keys(IGA)) if (!F('seen_' + k)) setF('glimpsed_' + k); await vista(25, 6.4, { d: 30, p: 2, y: 128, fy: 5.5, mv: { y: 46, d: 3, s: 9 } }, 'The trees stop. All of Iga lies in front of you, no bigger than a tray.');
  await say('Ren', 'The smoke that is not morning mist: home. The square of brown roofs: Ueno. The white thread: Akame.'); await say('Ren', 'And above it, like something the mountain coughed up, two black roofs, one behind the other.'); toast('The painted map is wider now', '#d8c890'); if (withYuki() && !F('yukiRevealed')) await say('Tsubaki', 'From here you could cover it with one hand.');
}
async function akaneDoor() {
  if (F('end')) { await say('The door is open. The bowl on the step has been washed.'); return; } if (F('akaneMet')) { await say('You knock. The coughing stops, politely, until you have gone.'); return; }
  if (withYuki() && !F('yukiRevealed')) await say('Tsubaki has stopped at the six Jizō. She is reading them, one after the other, as if they had something written on them. She does not come nearer.');
  await say('Camellias in a cracked bowl by the door. Inside, somebody coughs, and waits for it to be over.'); await say('Voice', 'Not a crow. Crows don\'t knock.'); await say('Voice', '...You walk with your weight on the left. There was a man who did that.'); await say('Ren', 'Many men do.'); await say('Voice', 'One did it up this path every day for a summer.');
  await say('Voice', 'Is it cold where you come from? They say a village burned.'); await say('Ren', 'It was warm enough.'); await say('Nothing, for a while.'); await say('Voice', 'Children?');
  if (F('yukiRevealed')) { await say('Ren', 'One taken. One found.'); await say('Voice', '...Good. Then she kept her feet dry.'); } else { await say('Ren', 'One taken. One dead.'); await say('The coughing begins again. It sounds, for a moment, like something else.'); await say('Voice', 'Only one? ...Then go. Go quickly.'); }
  await say('Voice', 'And boy. If you meet someone proud up there, who has everything, ask him if he\'s eaten.'); setF('akaneMet'); setF('h_hut', G.flags.h_hut || (G.flags.hn = (G.flags.hn || 0) + 1));
  if (count('tonic')) { const c = await ask(null, 'You have a jar of ginseng tonic. There is a flat place on the step.', ['Leave it on the step', 'Go']); if (c === 0) { takeItem('tonic'); setF('akaneTonic'); Snd.sfx('block'); await say('You are at the border stone when you hear the door. It opens, and it closes.'); } }
}

/* ---------------------------------------------------------------- hooks from world.js */
function placeEnter(m, part) {
  if (m.id === 'forest' && F('tozo') && !F('campKiln') && G.flags.tozoDay !== (G.flags.day || 5) * 12 + hour()) { if (G.flags.tozoDay != null || !clockOn()) setF('campKiln'); }
  if (F('tozo') && G.flags.tozoDay == null) G.flags.tozoDay = (G.flags.day || 5) * 12 + hour();
  if (!G.sameMap && (m.id === 'forest' || m.id === 'pass') && clockOn()) roadMeet(m); else if (!G.sameMap) G.meet = null; G.flags.clerkOn = 0; G.roofLady = 0; Lead.brd = Lead.brdN = 0; Lead.d = Lead.kd = null; Lead.t = 0; Lead.cd = 2;
  if (m.id === 'fortress') { m.spawnN = 9 - (F('dogsFed') ? 4 : 0) - (G.flags.muster === true ? 2 : 0); } if (m.id === 'pass') m.spawnN = F('fires') ? 6 : 8; if (m.id === 'castle') m.spawnN = F('brdQuiet') ? 7 : 9;
  m.enc0 = m.enc0 || m.enc; m.enc = m.id === 'fortress' && F('dogsFed') ? 'fortressQ' : m.id === 'pass' && F('fires') ? 'passQ' : m.id === 'forest' && qst('wolves') >= 2 ? 'forestQ' : m.id === 'otogi' && isNight() ? 'pass' : m.enc0;
}
Object.assign(ENC, { fortressQ: [['guard'], ['guard', 'shinobi'], ['sniper', 'guard'], ['shinobi', 'shinobi']], passQ: [['ashigaru'], ['ashigaru', 'ashigaru'], ['boar'], ['gunner', 'ashigaru']], forestQ: [['bandit'], ['bandit', 'bandit'], ['ronin']] });
function placeTile(id, tx, ty) { if (id === 'castle') boardSong(tx, ty); if (id === 'village' && !F('homeSeen') && homeFolk().length && !F('end') && ty < 20) { setF('homeSeen'); run(async () => { await say('Smoke, over the storehouse. Your hand is on the sword before you understand that it is the wrong kind of smoke.'); await say('Somebody is cooking.'); }); } if (id === 'village' && F('gonbei') && ty < 5 && tx > 6 && tx < 10) setF('markerRead'); if (id === 'village' && F('blade') && !F('boxOpen') && !has('box') && !G.busy && !F('end')) run(async () => { await say('Something catches the light in the ash of the house. You were kneeling right beside it, the last time.'); await itemGet('box', 1); }); }
