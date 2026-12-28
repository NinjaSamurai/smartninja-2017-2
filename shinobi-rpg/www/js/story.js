'use strict';
/* ===== Story, characters and events =====
   v5 rewrite: present tense, close on Ren, more subtext and three new turns —
   who opened Kagenuma's gate, who Gensai really is, and who pulled Yuki out of the river. */
const F = k => !!G.flags[k];
const setF = (k, v = true) => { G.flags[k] = v; };
const npcById = id => (G.map.npcs || []).find(n => n.id === id);
const withYuki = () => (G.party || []).some(c => c.kind === 'yuki' && !c.down);
const CHAPTERS = { 1: 'Chapter I — What the Fire Left', 2: 'Chapter II — A Town That Sells Everything', 3: 'Chapter III — Forty-Eight Waterfalls', 4: 'Chapter IV — The Boy on the Gate', 5: "Chapter V — The Crow's Nest", 6: 'Epilogue — A Camellia Falls Whole' };

function objective() {
  if (!F('looters')) return 'Get home. Find out what happened to Kagenuma.';
  if (!F('gonbei')) return 'Someone in the ruins is still alive. Find them.';
  if (!F('blade')) return 'Search the shrine room of the house, as Gonbei said. Then take the east road toward Ueno.';
  // from here on the order is yours: look from the end backwards, and give a lead, not an order
  if (F('end')) return 'Go home.';
  if (F('yukiJoined')) return 'Climb the Crow Castle. Bring Sota home.';
  if (curing()) return 'Sota is up at Karasu-jō, and the poppy has him. The apothecary of Ueno may know how to bring him back from it.';
  if (F('cure')) return 'Forty papers in your sleeve. Take them up the rear road of Kuroiwa, to Karasu-jō.';
  if (F('hanzaki')) return "Take Kuroiwa's rear road up to Karasu-jō, the Crow Castle.";
  if (F('heads')) return 'Get inside Kuroiwa. Its commander holds the key to the rear gate.';
  if (F('falls')) return 'Reach Kuroiwa at the top of the gorge. See the gate with your own eyes.';
  if (has('permit')) return "The pass is in your sleeve. Ueno's mountain gate, then Akame, then Kuroiwa.";
  if (has('war_fan') && F('sakichi')) return "Sota was taken past Akame Falls. Tōzō's war fan is worth a pass to Magistrate Mizuno in Ueno.";
  if (F('sakichi') || F('tozo')) return 'Sota was taken past Akame Falls. Find a way over the mountain: a pass, a path, or a lie.';
  return 'Someone saw which way they took Sota. Ueno hears everything, and the forest road has eyes.';
}
function journalNotes() {
  const n = [];
  if (F('gonbei')) n.push('Shinobi with a three-legged crow on their sleeves burned Kagenuma on the new moon. Father and Mother are buried on the hill. A tall man carried Sota off alive.');
  if (F('gonbei')) n.push("Yuki's grave is empty. All the fire gave back was her hairpin.");
  if (F('gonbei')) n.push('Kuro bites Gonbei. Kuro never bit anyone.');
  if (F('boxOpen')) n.push('The box was locked by the order we were born in. The feather goes first. Father had a son before me, and could write it down, and could not send it.');
  else if (F('blade')) n.push("Father's box has four slides. I am the lotus, Yuki is the camellia, Sota is the fish. I don't know who the feather is.");
  if (F('blade')) n.push("Father sent me to Ōmi on purpose. His letter names Kuroda Gensai — a boy from Kōka he taught everything except \"the one thing he came for.\"");
  if (F('tozo')) n.push("Tōzō swore the crows never had to climb our wall. \"Somebody opened it for them.\"");
  if (F('sakichi')) n.push('Sakichi says Sota was executed at Kuroiwa. A rumour is not a body.');
  if (F('sakichiAmbush')) n.push('Sakichi sold my name to the crows. The masked woman asked him about "a boy with a stitched left ear" — something only Sota, Yuki and I ever knew.');
  if (F('postYuki') && !F('yukiRevealed')) n.push("Somebody practised with a sword in our storehouse, at night, from the left. Somebody else hung up a lantern for her. The knot is Father's.");
  if (F('girlBlade') && !F('bladeGiven')) n.push('The smith of Ueno had a short sword waiting, ordered by Father in the spring for "somebody this tall." I am carrying it for her. I do not know where to.');
  if (F('ledgerSeen') && !F('heads')) n.push('The apothecary of Ueno sold camphor and salt "for a head that has to keep." He asked if it had a mark the family would know. The buyer did not know.');
  if (F('registerSeen') && !F('pp_mizuno')) n.push('In the land register of Ueno, Kagenuma is struck through in red. The red is older than the fire.');
  if (F('falls')) n.push('A masked woman who fights like Kōka saved me at Akame Falls. She calls herself Tsubaki: camellia.');
  if (F('read_yuki') && !F('yukiRevealed')) n.push('The camellia note is signed in Father\'s alphabet. "Yuki." The crows are very thorough.');
  if (F('ground')) n.push('The ground at our gate: someone waited, and lifted the bar, and set it down so that it would not make a noise. He drags a foot. Then he ran back, and Kuro bit him.');
  if (F('graveSeen') && !F('end')) n.push('There is a fresh grave behind our storehouse. It is empty.');
  if (F('akaneMet')) n.push("A voice behind a door on Otogi Pass asked how many children. Then: \"Only one?\"");
  if (F('campDone')) n.push('Tsubaki said my rice is "too hard, and all at once." Yuki used to say exactly that.');
  if (F('heads')) n.push("The boy on Kuroiwa's gate has two whole ears. It is not Sota.");
  if (F('prisFreed')) n.push('A prisoner saw an old man with a limp bargain with the crows a month before the fire: "Swear to me the children will be spared."');
  if (F('hanzaki')) n.push("Gensai's orders: Sota was moved to Karasu-jō. \"Find the girl.\" Hanzaki's last words: \"Ask who had the key.\"");
  if (F('cure')) n.push('The apothecary of Ueno made forty papers, each a little weaker than the one before. One every evening, in order, and Sota comes back from the poppy.');
  else if (F('cureAsked')) n.push('They gave Sota black poppy every night for a month. Tsubaki has seen what happens when it stops at once. The apothecary of Ueno may know a slower way.');
  if (F('kuroJoined')) n.push("Kuro, Father's dog, came out of the fire and follows me now.");
  if (F('yukiRevealed')) n.push('Tsubaki was Yuki. A Kōka woman named Akane pulled her from the river — a woman who knew Father long before Mother.');
  if (F('end')) n.push('Gensai was Father\'s first son. Gonbei lifted the bar on the gate. Both things are true, and I still have to live with them.');
  n.push('Each level grants 2 training points — spend them in the menu, under Training.');
  n.push('Pray at Jizō statues to rest, record your journey, sit a while, or walk from one of them to another.');
  if (F('blade')) n.push('When I do not know the way, I stand still. The wind leans toward it.' + (F('kuroJoined') ? ' Kuro leans toward other things.' : ''));
  if (F('sakichi')) n.push('Matchlock gunners need a breath to aim. Smoke or blinding powder spoils the shot.');
  return n;
}
/* what the alphabet said, once it has been read */
async function signRead(id) {
  if (id === 'yuki') { if (F('yukiRevealed')) { await think('Yu. Ki. She signed it. I had it in my sleeve the whole time.'); return; } await think('Yu. Ki.'); await wait(.5); await think('...No.'); await think('It is a cruel thing to sign with. Somebody knew her. Somebody wants me to hope.'); if (F('kuroJoined')) await say('Kuro has put his nose against the paper. His tail is going.'); }
  else if (id === 'sota') { await think('So. Ta. The second one is crooked. He was copying me, and I was copying Father.'); await think('He marked the well. He only ever marked things he had put something behind.'); }
  else if (id === 'tsubaki') await think('Tsu. Ba. Ki. She writes to somebody. It was never me.');
  else if (id === 'yamakawa') { await think('Ya, ma. Ka, wa. Mountain, river. The order of the night: one calls the mountain, one answers with the river.'); if (!F('h_sit')) await think('And for any other word? There has to be something for any other word.'); }
}
async function readDoc(id, sub) {
  if (id === 'alphabet') { const r = await UI.push(new CipherPuzzle(sub)); if (r) await signRead(r); return; }
  if (id === 'papers') { const L = papersHeld(); if (L.length) await UI.push(new PapersView(L)); return; }
  if (id === 'box') {
    if (F('boxOpen')) { await letter(BOX_LETTER); return; }
    const won = await UI.push(new BoxPuzzle()); if (!won) { if ((G.flags.boxTry || 0) >= 2 && !F('boxHint')) { setF('boxHint'); await think(F('postSeen') ? 'Thirteen notches on a post, older than mine. Somebody was measured in this house before I was.' : 'The lotus, the camellia, the fish. That is all of us. Who was the feather, Father? ...The house might still know.'); } return; }
    setF('boxOpen'); await say('The last slide goes home with a click so small that you feel it more than hear it. The bottom of the box comes away in your hand.'); await say('A letter, folded nine times. It was never sealed. It was never sent.'); await letter(BOX_LETTER);
    await wait(.3); await think('Feather. Lotus. Camellia. Fish.'); await think('It was never three of us. ...He had a son. Before me. And I know his name.'); return;
  }
  if (id === 'letter') await letter([
    `Ren. If you are reading this, I was right to send you to Ōmi — and I am sorry for the lie. There was no letter worth carrying. There was only you, and I needed you far away.`,
    `Years ago a boy from Kōka came to our gate. Twelve years old, sharp as a new blade, carrying a letter in a hand I had not seen in twelve years. His name was Kuroda Gensai.`,
    `I took him in. I taught him everything I am, except the one thing he came for. He has wanted it ever since. Now he serves Oda and flies a three-legged crow.`,
    `If he comes, it will not be for gold or scrolls. It will be for what I love — because I never gave him what he was owed. Protect Sota. Protect Yuki. Protect each other.`,
    `A camellia falls whole, never petal by petal. — Isshin`,
  ], { seal: '影' });
  else if (id === 'camellia') {
    await say('The strip of paper is written in a hurried, slanting hand:');
    await letter([`The head on the gate is not his. Trust nothing the crows show you — and no one the crows have touched.`]);
    await say('The brushwork rushes the long strokes, the way someone you used to know always did.');
    await say('No name. At the foot of the strip, two characters that are in no dictionary: metal beside black. Earth beside black.');
    if (has('alphabet') && !F('read_yuki')) await readDoc('alphabet', 'yuki'); else if (F('read_yuki') && !F('yukiRevealed')) await think('Yu. Ki. Somebody knew her. Somebody wants me to hope.');
  } else if (id === 'orders') {
    await letter([
      `Hanzaki — Move the boy to Karasu-jō at once. He takes the poppy well. In a month he will answer to the name I give him.`,
      `Display the decoy's head. Let Iga believe the Kagenuma line is finished. If the eldest comes, do not kill him. Bring him to me. I want to see our father's face when he understands.`,
      `And find the girl. She was seen near Akame. She must not reach the boy before I do.`,
    ], { seal: '烏', kao: 'gensai' });
    await think('"Our father"...?');
  }
}

const BOX_LETTER = [
  'Gensai. This is the ninth time I begin. Each time I write "student", and each time the brush stops.',
  'You were born in the first snow of a winter I was not there for. I learned it from a letter, and I burned the letter in front of you, because the house was full of people and I was a coward.',
  'I cut your height into the post, every year for thirteen years. Then I planed it away. The knife had gone too deep. It is still there.',
  'You asked me once what the one thing was that I would not teach you. It was not a technique.',
  'My son. There. It is written. Now I only have to be brave enough to send it. — Isshin',
];
function moveEntity(n, dir, speed = 3) {
  const [dx, dy] = DV[dir]; n.dir = dir;
  return new Promise(res => { n.mv = { x: n.px + dx * 16, y: n.py + dy * 16, speed: speed * 16, res }; });
}
async function walkNpc(n, dirs, speed) { for (const d of dirs) await moveEntity(n, d, speed); }

/* ---------------- VILLAGE ---------------- */
Object.assign(MAPS.village, {
  digs: [[21, 8, 'onigiri', 3]],
  exits: [{ x: 31, y: 10, to: 'forest', tx: 1, ty: 13, dir: 'right', cond: () => F('gonbei') && F('blade'),
    blocked: async () => { if (F('gonbei')) await think('Gonbei said Father left something under the shrine room floor. Not yet. Search the house first.'); else await think('Not yet. Someone might still be alive here.'); } }],
  npcs: [
    { id: 'looter1', x: 12, y: 9, spr: 'looter', dir: 'down', cond: () => !F('looters'), talk: () => lootersScene() },
    { id: 'looter2', x: 14, y: 9, spr: 'bandit', dir: 'down', cond: () => !F('looters'), talk: () => lootersScene() },
    { id: 'gonbei', x: 28, y: 14, spr: 'gonbei', dir: 'left', poseIf: () => F('gonbei') ? null : 'sit', talk: () => gonbeiTalk() },
  ],
  events: [
    { type: 'step', x: 0, y: 14, w: 32, h: 1, cond: () => !F('looters'), run: () => lootersScene() },
    { type: 'touch', x: 12, y: 3, w: 6, h: 3, key: 1, mx: 15.5, my: 6.1, get label() { return F('gonbei') && !F('blade') ? 'Search' : 'Look'; }, run: () => homeSearch() },
    { type: 'touch', x: 4, y: 3, run: async () => { await say('A new grave under a plain wooden marker. "Kagenuma Isshin." The earth is still soft enough to take a handprint.'); await think('You told me to come back. I came back.'); } },
    { type: 'touch', x: 6, y: 3, run: () => say('"Kagenuma Chiyo." Someone has laid a sprig of wild chrysanthemum on the mound, and weighed it down with a stone so the wind can\'t take it.') },
    { type: 'touch', x: 8, y: 3, run: async () => { await say('A small marker: "Kagenuma Yuki, sixteen." No mound. The earth beneath it has never been turned.'); await say('Gonbei cut the letters. He writes our pond with two drops of water instead of three, as if it were frozen. Father teased him about it every winter.'); setF('markerRead'); if (F('gonbei')) await think('A grave with nothing in it but a name. ...Why does that feel like a door left open?'); } },
    { type: 'door', x: 29, y: 13, run: () => F('gonbei') && !F('kuroJoined') ? kuroScene(false) : say('The storehouse door has warped shut in the heat. Gonbei sleeps in its shadow, as if guarding it.') },
    { type: 'step', x: 30, y: 9, w: 1, h: 3, cond: () => F('gonbei') && F('blade') && !F('kuroJoined'), run: () => kuroScene(true) },
  ],
  touchTiles: { x: () => say(R.pick(['Charred beams, still warm at the heart. The smoke has soaked into everything, even the stones.', 'A rice pot split by the heat. Someone was cooking dinner when they came.', "Ash and broken roof tiles. A child's wooden top lies in the cinders, painted red and blackened."])),
    u: () => say('The village well. They threw a dead dog down it so no one could come back and live here. The crows are thorough.') },
});
// first sight of a place: a slow, low camera move while the narrator speaks, then back to the bird's eye
async function vista(x, y, o, txt) { if (typeof R3 !== 'undefined' && R3.ok) R3.dip = 1; shot(x, y, { p: 6, fy: 4, dof: 0, cut: 1, vista: 1, ...o }); await say(txt); shot(); if (typeof R3 !== 'undefined' && R3.ok) { R3.snap = true; R3.dip = 1; } }
// framed camera shot for a story beat: focus on tile (x, y); shot() hands the camera back
function shot(x, y, o) { if (typeof R3 === 'undefined' || !R3.ok) return; R3.camO = x == null ? null : { x: x * 1.6, z: y * 1.6, d: 9, p: 40, fy: .8, k: 1.6, ...o }; if (o && o.cut) R3.snap = true; }
// Ren acts in a scene: hold a clip at a moment; rise() lets them stand again
const kneel = (d = .9) => { G.pl.poseA = { c: 'kneel', a: .45, b: 2.3, d, t: 0 }; }, rise = (d = .9) => { G.pl.poseA = { c: 'kneel', a: 2.3, b: .45, d, t: 0, end: 1 }; };
// put a person beside Ren for a scene (tiles from Ren, kept inside the room)
function stage(id, dx, dy, o = {}) { const n = npcById(id); if (!n) return null; const p = G.pl; let x = p.x + dx * 16, y = p.y + dy * 16; if (o.box) { x = clamp(x, o.box[0] * 16 + 8, o.box[2] * 16 + 8); y = clamp(y, o.box[1] * 16 + 12, o.box[3] * 16 + 12); } n.px = x; n.py = y; n.x0 = Math.floor(x / 16); n.y0 = Math.floor(y / 16); n.hidden = false; n.pose = o.pose || null; n.dir = o.dir || (Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'left' : 'right') : dy > 0 ? 'up' : 'down'); if (o.face !== false) face(p, x - p.x, y - p.y); return n; }
/* companions take their marks for a scene: Yuki at (yx, yy) and Kuro at (kx, ky), in tiles from the person `id` */
function beside(id, yx, yy, kx, ky) { const n = npcById(id) || { px: G.pl.x, py: G.pl.y }; for (const c of G.party || []) { const dog = c.kind === 'kuro'; c.x = n.px + (dog ? kx : yx) * 16; c.y = n.py + (dog ? ky : yy) * 16; c.vx = c.vy = 0; face(c, n.px - c.x, n.py - c.y); } }
function rally() { for (const c of G.party || []) if (c.down) { c.down = false; c.hp = Math.max(c.hp || 1, Math.round((c.maxhp || 10) * .5)); c.t = 0; } }
async function lootersScene() {
  if (F('looters')) return;
  await say('Looter', 'Iga families sew their silver into the floorboards. Keep prying.');
  await say('Bandit', '...Company.');
  await say('Ren', 'That house belongs to Kagenuma Isshin.');
  await say('Looter', "Belonged. Fire doesn't read the name on the gate. Neither do I.");
  await say(`${onTouch() ? 'The big button' : kn('ok')} strikes; three taps make a combo. ${kn('cancel')} with a direction rolls, and holding it guards. An enemy that glints is about to swing: roll, or raise your guard at the last moment to parry.`);
  await battle(['looter', 'looter'], { replace: ['looter1', 'looter2'], intro: 'The looters draw their knives!' });
  setF('looters');
  await say(`Wounds do not close by themselves. ${kn('tech')} uses what you keep ready, and for now that is a rice ball. ${kn('wheel')} changes it, and time stands still while you choose.`);
  await think("Scavengers. Whoever did this didn't stay to steal.");
  await say('Ren', 'Father! Mother! ...Yuki! Sota!');
  await say('Nothing answers but the crows. Then, from somewhere near the old storehouse, someone coughs.');
}
async function gonbeiTalk() {
  if (!F('looters')) { await say('Gonbei', '...'); return; }
  if (!F('gonbei')) {
    Music.play('sorrow');
    await say('The old man does not get up. He looks at your sandals, not your face.');
    await say('Gonbei', "Ren-sama. You came back. ...I prayed to every god I know that you wouldn't.");
    await say('Ren', "Gonbei — you're bleeding. Who did this? Where is everyone?");
    await say('Gonbei', "New moon. Four nights ago. Not Oda's spearmen. Shinobi — thirty, maybe more. Black from hood to sandal, and on every sleeve...");
    await say('Gonbei', '...a crow. With three legs.');
    await say('Ren', 'Shinobi do not wear black.');
    await say('Gonbei', 'These did. They wanted to be seen.');
    await say('Gonbei', 'Your father met them at the gate. Your mother would not leave his side. I buried them on the hill, next to your grandfather. I did not know what else to do with my hands.');
    await say('Ren', 'Yuki. Sota.');
    await say('Gonbei', "The east wing burned first. Yuki-sama's room. I dug for three days, Ren-sama. This is all the fire gave back.");
    give('hairpin');
    await say("Yuki's camellia hairpin. The red lacquer has blistered black. Mother gave it to her the spring she turned twelve, and she has worn it every day since.");
    await think("Has worn. Had worn. ...I can't make the word fit.");
    await say('Gonbei', 'But Sota-sama — they took him. Alive. I lay in the ditch and watched a tall man carry him out over one shoulder like a sack of rice.');
    await say('Gonbei', 'He was laughing. He said, "Gensai-sama will be pleased with this one."');
    await say('Ren', 'Gensai.');
    await think("Father's student. The quiet one who left when I was six, and whose name nobody said again.");
    await say('Gonbei', 'Go east, to Ueno. A market town hears everything and sells all of it. Ask at the teahouse for a man called Sakichi.');
    await say('Gonbei', 'And the shrine room. Your father kept something under the floor. "For Ren," he said. "Only for Ren."');
    await say('Gonbei', "Kuro is under the storehouse — your father's dog. He came out of the fire burned to the skin and he won't let me near him.");
    await say('He touches the bandage on his forearm, absently.');
    await say('Gonbei', 'He bites me. Thirty years, and he never once bit me.');
    setF('gonbei');
    await say('Ren', 'Rest, Gonbei. I am going to bring Sota home.');
    await say('Gonbei', '...Yes. Bring him home.');
    await say('He says it like a man setting down something heavy he has carried a long way.');
    await say(`Face people and things and press ${onTouch() ? 'the big button' : kn('ok')} to talk or look closer. ${onTouch() ? 'Menu, in the corner, opens' : kn('menu') + ' opens'} everything else: items, gear, map and more.`);
    return;
  }
  const c = await ask('Gonbei', F('blade') ? 'Go, young master. I will keep the graves. Will you rest a while first?' : 'The shrine room was at the heart of the house. Look there.', ['Rest here', 'Talk', 'Leave']);
  if (c === 0) { await fadeOut(0.6); P.hp = maxHP(); P.ki = maxKi(); if (!F('dream1')) { setF('dream1'); await dreamScene(); } else await wait(0.6); await fadeIn(0.6); await say('Gonbei', 'Rice, and a little dried fish. It is all I have left to give.'); }
  else if (c === 1) {
    if (F('hanzaki')) { await say('Gonbei', "You've heard something on the road. I can see it."); await say('Gonbei', '...You look at me the way your father did. At the end.'); }
    else if (F('tozo')) await say('Gonbei', 'The gate? It was barred, Ren-sama. I barred it myself that night, as I have every night for thirty years. Your father trusted me with the key.');
    else await say('Gonbei', R.pick(['Your father used to say the shinobi who survives is the one who knows when to vanish.', 'Sota-sama snuck down to the pond to fish every morning. He thought nobody knew. Everybody knew.', "Oda's captains are counting rice in Ise. Before the leaves fall again, they say, they will come for all of Iga."]));
  }
}
async function homeSearch() {
  if (!F('gonbei')) { await say('The house you were born in is a black ribcage against the sky. You cannot make yourself go in. Not yet.'); return; }
  if (F('blade')) { await say('Nothing of the shrine room is left but ash and the scorched stone of the hearth.'); return; }
  await say('You pick your way to where the shrine room stood. The floor is charcoal, but the stone pit beneath it is cool. Father built it to survive exactly this.');
  await say("Oiled cloth. Inside: Father's short sword, a folded letter in his square hand, and Mother's sandalwood prayer beads. And, wrapped separately, a palm-sized box of camphor wood.");
  give('isshin_blade'); give('letter', 1, true); give('prayer_beads', 1, true); give('box', 1, true);
  toast("Obtained Father's Letter"); toast("Obtained Mother's Beads");
  setF('blade');
  await say('Ren', 'He never let me touch this blade. Not once.');
  await think('He wrapped it in oil and buried it. He knew. He knew they were coming, and he sent me away.');
  const c = await ask(null, 'Read the letter now?', ['Read', 'Later']);
  if (c === 0) await readDoc('letter');
  await think('Kuroda Gensai. ...What did you refuse him, Father?');
  await say('The box has no lid. Four slides, each with a carving: a lotus, a camellia, a fish, a feather in snow.');
  await think('Father was a careful man. He would not carve one too many. I am the lotus. I don\'t know who the feather is.');
  await say('Put on the blade and the beads in the menu, under Gear. They are far better than what you carry.');
  await say('An enemy who has not noticed you takes double harm, and triple from behind. Patience is a weapon.');
}

/* ---------------- FOREST ---------------- */
Object.assign(MAPS.forest, {
  digs: [[8, 11, 'tonic', 1], [34, 18, 'gold', 150]],
  spawnN: 7, noSpawn: [[15, 1, 13, 6], [5, 5, 9, 7]],
  exits: [
    { x: 0, y: 13, to: 'village', tx: 30, ty: 10, dir: 'left' },
    { x: 39, y: 13, to: 'town', tx: 1, ty: 13, dir: 'right' },
    { x: 8, y: 0, w: 2, to: 'grove', tx: 12, ty: 22, dir: 'up' },
  ],
  chests: { '17,3': { item: 'salve', n: 2 }, '25,3': { gold: 150 }, '33,7': { item: 'lost_charm', n: 1 }, '13,22': { item: 'hyorogan', n: 2 } },
  npcs: [
    { id: 'woodcutter', x: 16, y: 14, spr: 'villager', dir: 'up', talk: () => woodcutterTalk() },
    { id: 'pilgrim', x: 31, y: 19, spr: 'monk_npc', dir: 'left', talk: async () => {
      await say('Pilgrim', "Last autumn Oda's son marched into Iga, and the clans sent him home bleeding. His father has a long memory and a short temper.");
      await say('Pilgrim', 'Now there are men in black on every road, buying and selling. Even shinobi sell shinobi. I am walking to Kōya-san to pray. I suspect I am walking too slowly.');
    } },
    { id: 'herbwoman', x: 9, y: 9, spr: 'oldwoman', dir: 'down', talk: async () => {
      await say('Herb Gatherer', 'Mugwort for cuts, cork-tree bark for the belly, charcoal for poison. The mountain gives; I only carry. Will you buy?');
      await shop(['onigiri', 'salve', 'hyorogan'], 'Herb Gatherer');
    } },
    { id: 'tozo', x: 22, y: 2, spr: 'tozo', dir: 'down', cond: () => !F('tozo'), talk: () => tozoScene() },
    { id: 'tb1', x: 18, y: 3, spr: 'bandit', dir: 'down', cond: () => !F('tozo'), talk: () => tozoScene() },
    { id: 'tb2', x: 24, y: 3, spr: 'bandit', dir: 'down', cond: () => !F('tozo'), talk: () => tozoScene() },
  ],
  events: [{ type: 'step', x: 16, y: 4, w: 11, h: 2, cond: () => !F('tozo'), run: () => tozoScene() }],
});
async function tozoScene() {
  if (F('tozo')) return;
  await say('Tōzō', 'Look at this. A crow-chick in his father\'s blue, walking into my camp on purpose.');
  await say('Ren', 'Onibi Tōzō.');
  await say('Tōzō', "Famous, am I? ...You've got Iga ash on your sandals. Kagenuma? Hah. Your lot went up like dry straw.");
  await say('Ren', 'You were there.');
  await say('Tōzō', 'After. We picked the bones once the crows had eaten. They paid silver for us to watch the roads and forget their faces. Easiest money I ever—');
  await say('Tōzō', "Funny thing, though. Your village had an earth wall twice a man's height and a gate like a temple's. The crows didn't even have to climb it.");
  await say('Tōzō', 'Somebody opened it for them.');
  await say('Ren', '...You\'re lying.');
  await say('Tōzō', 'Boys. Shut his mouth.');
  await battle(['bandit', 'bandit'], { replace: ['tb1', 'tb2'], intro: "Tōzō's men rush you!" });
  await say('Tōzō', "Useless. Fine — I'll do it myself.");
  await say('Big foes leap. A red ring marks where they will land. Be somewhere else.');
  await battle(['tozo'], { boss: true, replace: ['tozo'], intro: 'Onibi Tōzō hefts his great nodachi!' });
  await say('Tōzō', "Wait — wait. The crows took a cart up into the mountains. Kuroiwa, past Akame Falls. A boy in the back, trussed like a deer. That's all I know. That's all, I swear—");
  await say('Tōzō', '...should have stayed... a charcoal burner...');
  setF('tozo');
  give('war_fan');
  await think('"Somebody opened it." A dying man\'s spite. That is all it was.');
  await say('Ren', "Kuroiwa. And Mizuno's bounty buys the Akame road.");
}

/* ---------------- TOWN ---------------- */
function smithStock() {
  const s = ['shozoku', 'kusarigama', 'kusari', 'shuko'];
  if (F('falls')) s.push('masterwork', 'domaru', 'tigertooth');
  return s;
}
Object.assign(MAPS.town, {
  exits: [
    { x: 0, y: 13, to: 'forest', tx: 38, ty: 13, dir: 'left' },
    { x: 20, y: 0, w: 2, to: 'pass', tx: 17, ty: 32, dir: 'up', cond: () => has('permit'),
      blocked: async () => { await say('Gate Guard', "Halt. Nobody takes the Akame road without a pass. The council's orders, not mine. Take it up with Magistrate Mizuno."); } },
  ],
  onEnter: async () => { if (!F('townSeen')) { setF('townSeen'); G.flags.hr = 2; G.flags.day = 5; setF('ch', Math.max(2, G.flags.ch || 0)); await chapter('Chapter II', 'A Town That Sells Everything'); await vista(20, 10, { d: 30, p: 7, y: 13, fy: 2.6, mv: { y: -9, d: -4 } }, "Ueno never sleeps; it only lowers its voice. A hundred cooking fires, merchants shouting prices at each other, and hired spearmen on every corner, pretending not to listen."); } },
  npcs: [
    { id: 'g1', x: 19, y: 1, spr: 'gate_guard', dir: 'down', talk: async () => { if (has('permit')) await say('Gate Guard', "Papers are in order. Go on, and mind the gunmen in the gorge. Those are Lord Nobukatsu's, over the border from Ise. Nobody will tell you who let them in."); else await say('Gate Guard', "Mountain road's closed. A pass from the magistrate, or turn around."); } },
    { id: 'g2', x: 22, y: 1, spr: 'gate_guard', dir: 'down', talk: () => say('Gate Guard', 'Iga folk keep coming through, every one of them with a sad story. I stopped listening at forty.') },
    { id: 'child', x: 10, y: 7, spr: 'child', dir: 'down', wander: true, talk: () => say('Child', R.pick(["Mother says don't talk to men dressed in black. Are you a shinobi? You're a shinobi.", 'I saw a lady on the roof last night! She jumped all the way to the inn and didn\'t even make a sound!', "I ro ha ni ho he to... 'The colours are bright, but the flowers fall.' Grandmother says I must sing it until I can write it."])) },
    { id: 'refugee', x: 24, y: 12, spr: 'haru', as: 'Refugee', dir: 'left', talk: () => refugeeTalk() },
    { id: 'husband', x: 25, y: 13, spr: 'villager2', dir: 'up', cond: () => F('husbandHome'), talk: () => say('Tadashi', 'Nine days in that cave, eating moss and talking to a bat. When the wall burst I thought Oda had found me! Thank you, friend.') },
    { id: 'ronin', x: 34, y: 7, spr: 'ronin', dir: 'down', talk: async () => { await say('Drunk Rōnin', 'Seven years I served the Rokkaku. Now Oda hands farmers those cursed teppō and they shoot men like me from a hundred paces.'); await say('Drunk Rōnin', "Free lesson, from a man who learned it the hard way: a gunner needs one breath to aim. Throw smoke in that breath and he'll hit nothing but sky."); } },
    { id: 'merchant', x: 15, y: 13, spr: 'merchant', dir: 'down', talk: async () => { await say('Merchant', 'Crows? Five days back. Black-clad men with a covered cart, through the mountain gate before it even opened.'); await say('Merchant', 'The guards looked at their sandals. That tells you who pays them.'); } },
    { id: 'oldwoman', x: 7, y: 17, spr: 'oldwoman', dir: 'down', talk: () => kotaQuest() },
    { id: 'kota', x: 9, y: 17, spr: 'child', dir: 'left', cond: () => F('kota'), talk: () => say('Kota', 'Grandma says you found my charm in the bamboo! Were there tanuki? There were definitely tanuki.') },
    { id: 'priest', x: 6, y: 21, spr: 'priest', dir: 'down', talk: () => priestTalk() },
    { id: 'patrol', x: 27, y: 18, spr: 'ashigaru', dir: 'left', wander: true, talk: () => patrolTalk() },
    { id: 'woman2', x: 31, y: 12, spr: 'woman', as: 'Townswoman', dir: 'down', talk: () => say('Townswoman', "The teahouse? North side of the main street. Sakichi practically lives there. He'll tell you anything — for a price, and then he'll tell someone else what you asked.") },
  ],
  events: [
    { type: 'door', x: 6, y: 4, run: () => inn(20, 'Innkeeper') },
    { type: 'door', x: 14, y: 4, run: async () => { await say('Shopkeeper', 'Welcome, welcome! Provisions for the road? Everybody is leaving these days.'); await shop(['onigiri', 'salve', 'hyorogan', 'tonic', 'makibishi', 'horoku', 'smokeball'], 'Shopkeeper'); } },
    { type: 'door', x: 28, y: 4, run: () => sakichiTalk() },
    { type: 'door', x: 5, y: 10, run: () => smithTalk() },
    { type: 'door', x: 30, y: 10, run: () => magistrateTalk() },
    { type: 'door', x: 5, y: 16, run: () => say('Barred. Inside, a family argues in whispers about whether to stay or run.') },
    { type: 'door', x: 14, y: 16, run: () => say('A sign on the door: "Closed — gone to my brother in Nara. Do not wait up."') },
    { type: 'door', x: 28, y: 16, run: () => say('An old man peers through the shutters, sees the ash on your sandals, and slams them closed.') },
    { type: 'door', x: 34, y: 16, run: () => say('A cat sleeps on the step with the confidence of the only resident who is not afraid.') },
    { type: 'touch', x: 7, y: 24, run: () => say('A small shrine to the kami of the crossroads. Paper streamers stir, though there is no wind.') },
  ],
  touchTiles: { u: () => say('The town well. A woman drawing water nods to you, then looks quickly away.'), p: () => say('Rice, heavy and uncut, weeks late. Whoever planted it has gone.') },
});
async function sakichiTalk() {
  if (F('sakichi') && (F('tozo') || F('falls')) && !F('sakichiAmbush')) { await sakichiAmbush(); return; }
  if (!F('sakichi')) {
    await say('Sakichi', 'Sit. Tea is one mon. Truth is fifty. Lies are free, but you get what you pay for.');
    const c = await ask('Sakichi', 'So. What are you buying?', ['The three-legged crow (50 mon)', 'Just the tea']);
    if (c !== 0) { await say('Sakichi', 'Then drink slowly. It is the best thing in this room.'); return; }
    if (G.gold < 50) { await say('Sakichi', "Fifty mon, friend. The bandits in the forest carry plenty — I hear they're very generous when they're dead."); return; }
    G.gold -= 50; Snd.sfx('coin');
    await say('Sakichi', 'Yatagarasu. "The crows of the gods" — which tells you how modest they are. They belong to a man called Kuroda Gensai.');
    await say('Sakichi', 'He sells Iga to Oda one family at a time. Roads. Secrets. Weak gates. Children, when the price is right.');
    await say('Ren', 'They took a boy from Kagenuma. Fourteen years old. Where?');
    await say('Sakichi', '...Kagenuma.');
    await say('He sets his cup down very carefully, as if it might break.');
    if (F('heads')) { await say('Sakichi', "You're family. Then you know what hangs on the gate at Kuroiwa. I am sorry. I had it three days before you did, and I sold it twice."); await say('Ren', 'It isn\'t him.'); await say('He looks at you for a while, the way a man looks at a coin that has come up on its edge.'); await say('Sakichi', 'Now that, friend, I would have paid for.'); }
    else { await say('Sakichi', "You're family. ...Kuroiwa fortress, above Akame Falls. And I'm sorry — word came down three days ago. They executed him. The head's on the gate. That's how the crows write letters.");
    await think('No. A rumour is not a body.');
    await say('Ren', "I'll believe it when I see it."); }
    if (!has('permit') && !F('falls')) await say('Sakichi', "Then you need the mountain gate. The mountain gate needs Mizuno's seal. Mizuno needs Onibi Tōzō dead. See how it all connects? Ueno runs on favours.");
    if (F('tsubakiJoined')) { await say('He looks past you, at the mask in his doorway, and puts his cup down without a sound.'); await say('Sakichi', 'One more, on the house. ...No. I see you already have it.'); }
    else await say('Sakichi', "One more, on the house. You're not the only one asking about crows. A woman — masked, plum silks, pays in silver, never finishes her tea. The crows would very much like to meet her.");
    setF('sakichi');
    return;
  }
  if (await sakichiExtra()) return;
  if (!has('permit') && !F('falls') && !F('tozo')) await say('Sakichi', "Tōzō's camp is up the north trail in the forest. Bring Mizuno something with Tōzō's name on it — preferably still attached.");
  else if (!F('falls')) await say('Sakichi', 'The Akame pass is crawling with Oda gunners and crow scouts. They dip their stars in something. Do not let the first one land.');
  else if (!F('hanzaki')) await say('Sakichi', 'Kuroiwa belongs to a man called Hanzaki. The Iron Crow. Lamellar under his black, and he fights like a landslide — all at once, then nothing.');
  else if (!F('end')) await say('Sakichi', 'Karasu-jō... I know men who went up there to sell secrets. None of them came back down to spend the money.');
  else await say('Sakichi', "They say Gensai is dead. I didn't hear it from you, and you didn't hear it from me — and that one's free.");
}
async function magistrateTalk() {
  if (await mizunoExtra()) return;
  if (has('war_fan')) {
    await say('Mizuno', "Tōzō's war fan! So the demon of the forest road is truly dead. I had begun to suspect he was a tax.");
    await say('Mizuno', "You have my thanks, and the council's, should it ever agree on anything. Three hundred mon" + (has('permit') ? '. The pass you have already.' : ', and a pass for the mountain gate.'));
    takeItem('war_fan'); addGold(300); if (!has('permit')) give('permit');
    setF('ch', Math.max(3, G.flags.ch || 0));
    await say('Mizuno', "Whatever your business is up there, I would prefer to never know it. In writing, if possible.");
    return;
  }
  if (has('permit')) { await say('Mizuno', 'The mountain road is open to you. Please do try not to embarrass me.'); return; }
  await say('Mizuno', 'A pass for the mountain road? In this season? Out of the question.');
  await say('Mizuno', "...Unless. The bandit Onibi Tōzō robs the forest road and makes me look like a fool in front of the other nine. And in front of certain guests from Ise, whom you have not seen.");
  await say('Mizuno', 'Bring me proof of his death and you will have your pass, and a reward. His camp is up the trail north of the forest road.');
}
async function kotaQuest() {
  if (qst('kota') === 3 || F('kota')) { await say('Old Woman', "Kota hasn't let go of that charm since. He sleeps with it in his fist. Bless you."); return; }
  if (has('lost_charm')) {
    await say('Old Woman', "That's... Kota's charm! In the bamboo? Oh — oh, thank the Buddha.");
    takeItem('lost_charm'); setF('kota'); questStage('kota', 3);
    await say('Old Woman', 'I have nothing of value. Only this bell. My husband carried it against the shogun\'s men. He swore it rang whenever danger was near. It rang the day he died, so perhaps he was right.');
    await itemGet('kota_charm'); give('salve', 2);
    return;
  }
  await say('Old Woman', 'My grandson Kota dropped his charm when we fled through the forest. He cries for it every night, and pretends he isn\'t.');
  await say('Old Woman', "It must be in that bamboo east of the forest road... but my knees, and the wolves...");
  questStart('kota');
}
async function woodcutterTalk() {
  const q = qst('wolves');
  if (q === 3) { await say('Woodcutter', F('tozo') ? 'No bandits, no wolves. I almost miss the excitement. Almost.' : "The wolves are gone. Now if someone would only deal with Tōzō's bandits up north..."); return; }
  if (q === 2) {
    await say('Woodcutter', 'The howling stopped. I heard the whole thing from behind my woodpile. You fight like something out of a temple painting, friend.');
    await say('Woodcutter', 'My father took these fangs from the wolf that nearly killed him. They kept him lucky, then me. Your turn.');
    questStage('wolves', 3); await itemGet('fang_charm'); addGold(150); return;
  }
  if (q === 1) { await say('Woodcutter', 'Still hear them at night. ' + Math.min(6, G.flags.wolves || 0) + ' down, by my count. The rest roam the woods along the road.'); return; }
  await say('Woodcutter', F('tozo') ? "Tōzō's dead? Then the only thing left to fear on this road is the wolves." : "Careful. Onibi Tōzō and his bandits hold the old charcoal camp up the trail north. Mizuno in Ueno wants his head on a plate.");
  await say('Woodcutter', "The war has driven the deer out of the hills, and the wolves are starving. They took my neighbour's boy last week. Thin the pack — six of them, say — and I'll owe you.");
  questStart('wolves');
}
async function monkTalk() {
  const q = qst('shrine');
  if (q === 3) { await say('Wandering Monk', 'The Moon Shrine burns again. I can feel it from here, like warmth on the back of the neck. May its light find your brother.'); return; }
  if (F('groveLanterns') && q < 3) {
    if (!q) await say('Wandering Monk', 'You smell of temple smoke... and moonlight. You found the forgotten shrine.');
    await say('Wandering Monk', 'You lit its lanterns? Then its kami sleeps peacefully at last. I have prayed for that for twelve years and never once had the courage to walk there.');
    await say('Wandering Monk', 'Take my beads. Mountain crystal. They quicken the breath of whoever carries them.');
    questStage('shrine', 3); await itemGet('monk_beads'); return;
  }
  if (q === 1) { await say('Wandering Monk', 'The shrine lies in the northwest of the Iga Forest — follow the old path north from the Jizō clearing. Read the stone. The moon will tell you the order.'); return; }
  await say('Wandering Monk', "En no Gyōja trained beneath these falls nine hundred years ago. Now Oda's gunners hunt deer and men here with equal pleasure.");
  if (!F('monkGift')) { setF('monkGift'); give('onigiri', 3); toast('Received Onigiri ×3'); }
  await say('Wandering Monk', 'Before the war I kept a little shrine to the moon kami, hidden in the northwest of the Iga Forest. Its lanterns have been dark for twelve years. If your road passes it... light them for a coward.');
  questStart('shrine');
}
async function refugeeTalk() {
  const q = qst('husband');
  if (q === 3) { await say('Refugee', "Tadashi is home — thin as a rake and stubborn as ever. We're going south to my sister's. Thank you. Truly."); return; }
  if (q === 2) {
    await say('Refugee', "Tadashi? Tadashi is alive? He's at the gate — oh, I see him! I see him!");
    setF('husbandHome'); questStage('husband', 3);
    await say('Refugee', "He brought back nothing but the ox's bone charm, the fool. But he says it's yours now. Please — take it.");
    await itemGet('ox_charm'); return;
  }
  await say('Refugee', "We fled Kashiwara with nothing. Nobukatsu's men come over the ridge at night and burn whatever is closest.");
  await say('Refugee', 'My husband Tadashi went back for our ox. Ten days ago. A charcoal burner says he saw a man running from soldiers near Akame Falls...');
  if (q === 0) { await say('Ren', 'If I go that way, I will look for him.'); questStart('husband'); }
}
async function smithTalk() {
  setF('smithMet');
  const q = qst('moon');
  if (q !== 3 && count('iron_sand') >= 3) {
    await say('Blacksmith', "Is that... satetsu? Three portions of sacred iron sand, still in shrine paper. Where in the— no. Don't tell me. I'd only have to lie about it.");
    await say('Blacksmith', 'Come back tomorrow. No — stay. I will work through the night. A sword like this does not wait for morning.');
    takeItem('iron_sand', 3); questStage('moon', 3);
    await fadeOut(0.8); for (let i = 0; i < 5; i++) { Snd.sfx('block'); await wait(0.35); } Snd.sfx('bell'); await wait(0.6); await fadeIn(0.8);
    await say('Blacksmith', 'There. Fold after fold, until the steel remembered the moon. I name her Tsukikage — Moon Shadow. She is the best thing I will ever make, and I will never see her again.');
    await itemGet('moon_blade', 1, 'Equip it in the menu, under Gear.');
    return;
  }
  if (q === 0) {
    await say('Blacksmith', 'Blades, chain, claws. Iga steel, mostly.');
    await say('Blacksmith', 'You look at an anvil the way some men look at a shrine. Did you know the old Iga smiths forged their best swords from satetsu? Sacred iron sand.');
    await say('Blacksmith', 'Priests hid portions of it in shrines and secret places so the craft would outlive the wars. Bring me three, and I will forge you a blade worth a song.');
    questStart('moon');
  } else await say('Blacksmith', q === 1 ? 'Any luck with the iron sand? Old shrines, hidden caves, a lord\'s strongroom — that is where the priests hid it. (' + count('iron_sand') + '/3)' : 'Tsukikage treating you well? Good. Now — anything else?');
  await smithWork();
}
async function priestTalk() {
  if (!F('omamori')) {
    await say('Priest', 'You carry grief like a stone in your sleeve, traveler. Take this omamori.');
    await say('Priest', 'It cannot turn a blade. But it may steady the hand that holds one.');
    give('omamori'); setF('omamori'); return;
  }
  const c = await ask('Priest', 'May the kami watch your road.', ['Ask about camellias', 'Ask about the war', 'Ask about forgiveness', 'Farewell']);
  if (c === 0) { await say('Priest', 'Some warriors will not have a camellia in the garden. It does not wilt; it drops whole, all at once, like a head from the shoulders.'); await say('Priest', 'But Iga mothers plant it by their doors. For them it means a family that stays whole — even when it falls.'); }
  else if (c === 1) await say('Priest', 'Oda burned Mount Hiei nine years ago. Temples, monks, women, children. Three thousand, says one man who kept a diary. Four, says the next page. He will not hesitate over Iga.');
  else if (c === 2) { await say('Priest', 'Forgiveness is not a gift to the one who wronged you. It is putting down a blade you have been holding by the edge.'); await say('Priest', 'Whether you do it is your affair. But notice how your hand bleeds.'); }
}

/* ---------------- PASS ---------------- */
Object.assign(MAPS.pass, {
  weather: 'rain', digs: [[9, 27, 'salve', 2], [26, 6, 'gold', 200]],
  spawnN: 8, noSpawn: [[15, 11, 12, 9], [5, 3, 10, 5], [3, 22, 8, 5]],
  exits: [
    { x: 17, y: 33, w: 2, to: 'town', tx: 20, ty: 1, dir: 'down' },
    { x: 17, y: 0, w: 2, to: 'fortress', tx: 16, ty: 30, dir: 'up' },
    { x: 26, y: 13, to: 'cave', tx: 14, ty: 20, dir: 'up' },
  ],
  chests: { '20,7': { item: 'tonic', n: 1 }, '14,20': { item: 'salve', n: 3 } },
  onEnter: async () => { if (!F('passSeen')) { setF('passSeen'); setF('ch', Math.max(3, G.flags.ch || 0)); await chapter('Chapter III', 'Forty-Eight Waterfalls'); await vista(28, 14, { d: 22, p: 9, y: -36, fy: 2.8, mv: { y: 9, d: -4 } }, 'The Akame gorge. Forty-eight waterfalls, the pilgrims say — and every one of them watched by someone.'); } },
  npcs: [
    { id: 'monk', x: 23, y: 24, spr: 'monk_npc', dir: 'left', talk: () => monkTalk() },
    { id: 'as1', x: 20, y: 14, spr: 'crow2', dir: 'down', cond: () => F('ambush') && !F('falls') },
    { id: 'as2', x: 21, y: 14, spr: 'crow', dir: 'down', cond: () => F('ambush') && !F('falls') },
    { id: 'as3', x: 21, y: 18, spr: 'crow2', dir: 'up', cond: () => F('ambush3') && !F('falls') },
    { id: 'masked', x: 25, y: 18, spr: 'yuki_mask', dir: 'left', cond: () => F('ambush3') && !F('falls') },
  ],
  events: [{ type: 'step', x: 20, y: 16, w: 2, h: 2, cond: () => !F('falls'), run: () => fallsScene() },
    { type: 'touch', x: 12, y: 5, run: () => passShrine() }, { type: 'touch', x: 7, y: 24, run: () => passShrine() }],
});
async function fallsScene() {
  if (F('falls')) return;
  await say("Akame's falls fill the gorge with a sound like a held breath. Spray hangs in the air. The bridge planks are black and slick under your feet.");
  setF('ambush'); Snd.sfx('slash');
  await wait(0.3);
  await say('Crow Assassin', 'Kagenuma Ren. Gensai-sama said the eldest might crawl out of his hole.');
  await say('Ren', 'Where is my brother?');
  await say('Crow Assassin', "On Kuroiwa's gate. What's left of him. Crows are thorough eaters.");
  if (!F('sakichi')) await think('No. They would say that. That is exactly what they would say.');
  await say('Ren', "You're going to tell me everything. The only question is how long it takes.");
  await battle(['assassin', 'scout'], { boss: true, replace: ['as1', 'as2'], intro: 'The Yatagarasu close in on the bridge!' });
  setF('ambush3');
  G.dir = 'down';
  Flash.go('#fff', 0.5);
  await say('Behind you, a third shadow drops off the cliff — blade already falling—');
  Snd.sfx('throw'); await wait(0.25); Snd.sfx('hit'); Flash.go('#c02020', 0.5);
  const a3 = npcById('as3'); a3.dir = 'left';
  await wait(0.4);
  await say('—and folds in half in midair, a throwing knife in his throat.');
  setF('as3down'); a3.hidden = true; Snd.sfx('die');
  const m = npcById('masked'); m.dir = 'left';
  G.dir = 'right';
  await say('On the rocks above the river stands a slight figure in dark plum. Her face is a pale, expressionless mask.');
  await say('Ren', 'Who are you? Why help me?');
  await say('Masked Woman', '...');
  await say('She drops from the rocks without a sound, lands beside you, and flicks the blood from her blade.');
  await say('Masked Woman', "They've marked you, Kagenuma. Alone, you die before you ever see Kuroiwa.");
  await say('Ren', 'You know my name.');
  await say('Masked Woman', "Everyone on this mountain knows your name. That's the problem.");
  await say('Ren', 'And yours?');
  await say('Masked Woman', '...Tsubaki.');
  if (F('kuroJoined')) await say('Kuro pads up and sniffs her fingers — and his tail begins to swing. Kuro, who bites Gonbei. Kuro, who growls at the wind.');
  await say('Tsubaki', "I hunt the same men you do. Our road runs the same way. Walk with me, or don't.");
  await say('She presses something into your palm: a fresh red camellia, a strip of paper knotted around its stem.');
  give('camellia');
  await say('Ren', 'Mother grew these under Yuki\'s window.');
  await say('Tsubaki', '...Plenty of mothers grow camellias.');
  await readDoc('camellia');
  await say('Ren', "Tsubaki. Camellia. That isn't a name. It's a message.");
  await say('Tsubaki', 'Then read it later. Kuroiwa is at the top of the pass, and the crows are already counting your steps.');
  Snd.sfx('smoke'); m.hidden = true;
  setF('falls'); setF('tsubakiJoined');
  G.party = G.party || []; G.party.push(mkCompanion('yuki', G.pl.x + 12, G.pl.y));
  toast('Tsubaki joined you!', '#f09aaa');
  await say('Tsubaki fights on her own terms: shuriken, quick cuts, and — when you are badly hurt — a field dressing whether you want one or not.');
}

/* ---------------- FORTRESS ---------------- */
Object.assign(MAPS.fortress, {
  digs: [[8, 28, 'horoku', 2]],
  spawnN: 9, noSpawn: [[1, 1, 32, 7], [0, 22, 34, 10]],
  exits: [
    { x: 15, y: 31, w: 4, to: 'pass', tx: 17, ty: 1, dir: 'down' },
    { x: 16, y: 0, w: 2, to: 'castle', tx: 14, ty: 38, dir: 'up', cond: () => F('hanzaki'),
      blocked: async () => { await say('The rear gate is barred from the far side. Somewhere in this keep is the man who holds its key.'); } },
  ],
  chests: { '12,17': { item: 'horoku', n: 2 }, '9,9': { item: 'kiyomitsu', n: 1 }, '24,9': { item: 'tonic', n: 1 }, '30,15': { item: 'iron_sand', n: 1 } },
  puzzles: [{ plates: [[20, 16], [24, 20]], gates: [[32, 17]], flag: 'vaultOpen', msg: 'With a heavy clank, a vault gate grinds open in the courtyard.' }],
  onEnter: async () => { if (!F('fortSeen')) { setF('fortSeen'); setF('ch', 4); await chapter('Chapter IV', 'The Boy on the Gate'); await vista(17, 22, { d: 14, p: -4, y: -5, fy: 4.6, mv: { fy: -1.9, p: 4.6, d: 2 } }, 'Kuroiwa, the black rock. Two walls, one gate, and behind them, high above the pines, the tower the crows fly home to.'); } },
  npcs: [
    { id: 'hanzaki', x: 16, y: 2, spr: 'hanzaki', dir: 'down', cond: () => !F('hanzaki'), talk: () => hanzakiScene() },
    { id: 'hg1', x: 13, y: 3, spr: 'samurai', dir: 'down', cond: () => !F('hanzaki') },
    { id: 'hg2', x: 20, y: 3, spr: 'samurai', dir: 'down', cond: () => !F('hanzaki') },
    { id: 'pris1', x: 23, y: 8, spr: 'villager', dir: 'down', cond: () => !F('prisFreed'), talk: () => prisonerTalk() },
    { id: 'pris2', x: 26, y: 8, spr: 'woman2', as: 'Prisoner', dir: 'down', cond: () => !F('prisFreed'), talk: () => prisonerTalk() },
  ],
  events: [
    { type: 'step', x: 0, y: 26, w: 34, h: 1, cond: () => !F('heads'), run: () => headsScene() },
    { type: 'step', x: 1, y: 6, w: 32, h: 1, cond: () => !F('hanzaki'), run: () => hanzakiScene() },
  ],
  touchTiles: { k: () => F('heads') ? say('When this is over, you will come back and bury every one of them. You promise them that, out loud.') : say('Pikes. Heads.'),
    H: () => say('A storehouse packed with rice bales and powder kegs, every one stamped with the Oda crest. Gensai is not the only one who profits here.'),
    O: () => say('A heavy stone weight for anchoring siege ropes. Two iron plates are set into the courtyard flagstones nearby... (Walk straight into a stone to push it.)') },
});
async function headsScene() {
  if (F('heads')) return;
  Music.stop();
  shot(17, 25.4, { d: 13.5, p: 6, fy: 1.7, y: 0, dof: 0, cut: 1, mv: { d: -1.6, s: 9 } });
  await say("Four pikes stand before Kuroiwa's gate. Four heads, blackened by sun and smoke. Crows lift lazily into the air as you come closer, then settle again, unhurried.");
  shot(13.5, 25.6, { d: 4.4, p: 4, fy: 1.45, y: -20, dof: .4, cut: 1, mv: { d: -.6, s: 7 }, key: 1 });
  await say('The smallest is a boy\'s. A paper tag flutters beneath it: "KAGENUMA SOTA — TRAITOR TO THE REALM."');
  shot();
  await say('Ren', '...Sota.');
  kneel(1.1);
  await say('Your knees stop working. The ground comes up to meet you.');
  await wait(0.8);
  await think("Look at him. You owe him that much. Look.");
  await say('...Something is wrong. You make yourself look again. Closer. At the left ear.');
  await think('He was seven. A fishhook at the pond. I stitched it by lamplight while he cried, and Yuki held the lamp, and we swore never to tell Father.');
  shot(13.5, 25.6, { d: 1.5, p: 2, fy: 1.80, y: 58, dof: .4, cut: 1, mv: { d: -.25, y: -8, s: 7 }, key: .6 });
  await say('This ear is whole. Unmarked. Unstitched.');
  shot();
  Music.play('dungeon');
  await say('Ren', "It's not him. ...It's not him.");
  rise(1.2);
  await think('The note on the camellia was right. Whoever you are — thank you.');
  await say('Ren', "Some other mother's son. Put up here so all of Iga believes the Kagenuma are finished. Gensai will answer for this boy too.");
  shot();
  setF('heads');
}
async function hanzakiScene() {
  if (F('hanzaki')) return;
  await say('Hanzaki', "So the head didn't fool you. Gensai said it wouldn't. He says your family has eyes like hawks.");
  await say('Hanzaki', "He'd know. He has the same ones.");
  await say('Hanzaki', 'I am Hanzaki. The Iron Crow. Eleven Iga men this year. You make a round dozen.');
  await say('Ren', 'Where is Sota?');
  await say('Hanzaki', "Karasu-jō. Learning to forget your name, a little more every day. Soon he'll hunt you himself — and he'll smile while he does it.");
  await say('Ren', 'Then my road goes through you.');
  await say('Hanzaki', 'Your father said the same thing, at his gate. Right before he noticed it was already open.');
  await battle(['hanzaki', 'guard', 'guard'], { boss: true, replace: ['hanzaki', 'hg1', 'hg2'], intro: 'Hanzaki, the Iron Crow, raises his great blade!' });
  await say('Hanzaki', 'Heh... you fight like Isshin... all heart... no sense...');
  await say('Hanzaki', 'You want to know... who let us in...? Ask... who had... the key...');
  setF('hanzaki'); setF('ch', 5);
  await say("Under Hanzaki's armour: an iron key, and a letter sealed with a three-legged crow.");
  give('orders');
  await readDoc('orders');
  await say('Ren', '"Find the girl."');
  await think('A woman the crows are afraid of. Who knew about the ear. Who leaves camellias, and knows how Mother grew them.');
  await think("Don't. Don't hope. Hope is how they get you.");
  if (await cupScene()) return;
  await say("Kuroiwa's rear gate stands open. Beyond it, the road climbs toward Karasu-jō.");
}

/* ---------------- CASTLE ---------------- */
Object.assign(MAPS.castle, {
  spawnN: 9, noSpawn: [[7, 1, 16, 10], [8, 33, 14, 7]],
  exits: [{ x: 14, y: 39, w: 2, to: 'fortress', tx: 16, ty: 1, dir: 'down' }],
  chests: { '8,28': { item: 'nightsilk', n: 1 }, '5,17': { item: 'tonic', n: 2 }, '24,17': { item: 'karasu_giri', n: 1 } },
  onEnter: async () => { if (!F('castleSeen')) { setF('castleSeen'); await chapter('Chapter V', "The Crow's Nest"); await vista(15, 33.6, { d: 16, p: -8.5, fy: 6.4, y: 0, mv: { fy: -2.7, p: 5, d: -2 } }, 'Karasu-jō squats on its crag like a carrion bird: black walls, black tiles. The gate stands open, and somebody has lit the lamps, all the way in, as if for a guest.'); } },
  npcs: [
    { id: 'yukimask', x: 15, y: 17, spr: 'yuki_mask', dir: 'down', cond: () => F('yukiAppear') && !F('yukiRevealed') },
    { id: 'gensai', x: 14, y: 3, spr: 'gensai', dir: 'down', cond: () => !F('end') },
    { id: 'sota', x: 15, y: 5, spr: 'sota', dir: 'down', cond: () => !F('end') },
  ],
  events: [
    { type: 'step', x: 5, y: 20, w: 20, h: 1, cond: () => !F('yukiRevealed'), run: () => yukiScene() },
    { type: 'step', x: 8, y: 9, w: 14, h: 1, cond: () => !F('end'), run: () => finalScene() },
  ],
});
async function yukiScene() {
  if (F('yukiRevealed')) return;
  setF('yukiAppear');
  const y = npcById('yukimask'), comp = (G.party || []).find(c => c.kind === 'yuki');
  if (comp) { y.px = clamp(comp.x, 6 * 16, 24 * 16); y.py = Math.min(comp.y, 19 * 16 + 13); y.x0 = Math.floor(y.px / 16); G.party = G.party.filter(c => c.kind !== 'yuki'); }
  else { Snd.sfx('smoke'); Flash.go('#fff', 0.4); }
  y.dir = 'down'; G.dir = 'up';
  if (comp) {
    await say('Halfway up the hall, Tsubaki stops walking. She stands very still, her back to you.');
    await say('Ren', 'Tsubaki?');
    await say('Tsubaki', 'Before we climb those stairs, there is something I should have told you at Akame. And at the fire. And every single night since.');
  } else {
    await say('Smoke blooms in the hall. When it thins, the masked woman is standing in front of you.');
    await say('Ren', "Twice now you've saved my life without a word. Who are you?");
  }
  Music.stop();
  const cu = { d: 3.1, p: 3, fy: 1.24, y: Math.atan2(G.pl.x - y.px, G.pl.y - y.py) * 57.3 + (y.px < G.pl.x ? -44 : 44), dof: .6, cut: 1 };
  shot(y.px / 16, y.py / 16, { ...cu, mv: { d: -.35, s: 6 } });
  y.toRen = 1; y.touch = { d: 1.5 };
  await say('Slowly, she unties the mask.');
  await wait(.25);
  if (typeof R3 !== 'undefined') R3.dip = 1;
  y.spr = 'yuki';
  y.touch = { d: 1.3, off: 1 };
  Music.play('reunion');
  await wait(1.5);
  shot();
  await say('Yuki', '...Ren-niisan.');
  await say('Ren', 'Yuki. No. You — Gonbei found your hairpin in the ashes. I stood at your grave—');
  await say('Yuki', "I dropped it running. I was in the garden when the torches came over the wall. I saw Father fall at the gate. And I ran. I didn't stop for two days.");
  await say('Yuki', 'A Kōka woman found me in the river reeds, half drowned. She looked at my face and asked one question: "Isshin\'s girl?"');
  if (F('akaneMet')) { await say('Ren', 'The voice on the pass. Behind the door.'); await say('Yuki', 'She said you have his step, and none of his patience.'); }
  await say('Yuki', 'Her name is Akane. She knew Father, niisan — long before Mother. Everything I had been stealing from watching you and Father train, she sharpened in three nights. Then she gave me a mask.');
  if (comp) await say('Ren', "You walked beside me for days. You sat across the fire while I talked about you. Why didn't you SAY something?");
  if (comp && F('read_yuki')) { await say('Yuki', 'I did. I signed it.'); await say('Ren', 'I read it. I thought someone was using your name to break me.'); await say('Yuki', '...You always did do your homework at the wrong moment, niisan.'); }
  else if (comp && has('camellia')) { await say('Yuki', 'I did. Two marks, at the foot of the strip.'); await say('Ren', 'That was a name?'); await say('Yuki', "Father's alphabet. You never did do your homework, niisan."); }
  else await say('Ren', "Why didn't you come to me? I buried you, Yuki. I said goodbye to an empty hole in the ground.");
  await say('Yuki', "Because if I failed — if Gensai took me too — you would have lost me twice. I couldn't do that to you. Not again.");
  await say('Yuki', 'And the crows were watching you. If they knew I lived, they would have used me to bait you, or you to bait me.');
  if (F('campDone')) await say('Ren', '"Too hard, and all at once." You said it at the fire. I should have known right then.');
  if (F('kuroJoined')) await say('Ren', "That's why Kuro never growled at you. He knew from the first breath.");
  await say('You hold out the scorched hairpin. Her hands are shaking as she slides it back into her hair.');
  takeItem('hairpin');
  await say('Yuki', 'Sota is above us. Gensai has been feeding him poppy and stories — that Father sold him, that we abandoned him. He may not know our faces.');
  if (F('cure')) await say('Ren', 'I have forty papers here that say he will.');
  await say('Yuki', 'And Akane made me promise something before I left her. I still don\'t know if I can keep it.');
  await say('Ren', 'What promise?');
  await say('Yuki', "Upstairs. You'll understand when you see him.");
  await say('Ren', 'Then we remind Sota who he is. Together.');
  await say('Yuki', 'A camellia falls whole—');
  await say('Ren', '—never petal by petal.');
  setF('yukiRevealed'); setF('yukiJoined'); setF('tsubakiJoined'); y.hidden = true;
  G.party = G.party || []; G.party.push(mkCompanion('yuki', y.px, y.py));
  P.skills.push('camellia'); P.hp = maxHP(); P.ki = maxKi(); give('horoku', 3, true);
  Snd.sfx('level');
  P.active = 'camellia';
  await bladeScene();
  await say('Yuki', 'And take these — Kōka hōroku. Karasu-jō is old, and its walls are cracked in places. A bomb opens more than one kind of door.');
  await say(`Ren and Yuki learned Tsubaki-otoshi — the Falling Camellia. One perfect cut that strikes every foe in sight. (It waits under ${kn('tech')}.)`);
  Music.play('dungeon');
}
async function finalScene() {
  if (F('end')) return;
  Music.stop();
  await say('Gensai', "Isshin's children. Both of you, walking in through my front door. I sent forty men to find you, girl. I should have simply waited.");
  await say('Yuki', "Sota! Sota, it's us!");
  await say('Sota', "...I don't know you.");
  await say('Gensai', "Of course he doesn't. Tell them, Sota. Tell them what your family did.");
  await say('Sota', 'My brother was away on some lord\'s errand. My sister ran. Father sold me to pay his debts. Sensei is the only one who came for me.');
  await say('Ren', 'Father died at the gate with his sword in his hand.');
  await say('Gensai', 'He did. At a gate someone had already opened for me.');
  { const n = npcById('gensai'); if (n) n.poseA = { c: 'arms', a: .1, b: 1.1, d: 1.1 }; }
  await say('He folds his arms and waits, gently, the way a teacher waits for a slow student.');
  { const n = npcById('gensai'); if (n) n.poseA = null; }
  await say('Gensai', 'Ask your old man Gonbei who lifted the bar. Ask him what I promised in return.');
  await say('Gensai', 'I promised him the children would live. And look — I kept my word. Here you all are.');
  await think("\"He bites me. Thirty years, and he never once bit me.\" ...Oh, Gonbei.");
  await say('Ren', 'Why? Father took you in. He taught you everything he knew!');
  await say('Gensai', 'Everything except his name.');
  await say('Gensai', 'My mother was a Kōka woman named Akane. Isshin loved her for one summer, then went home to Iga and his clan seat, and never came back. I was born that winter.');
  await say('Gensai', 'When I was twelve she sent me to his gate with a letter. He read it, burned it in front of me, and called me "student." For thirteen years I called him sensei, and watched him call you "son."');
  await say('Gensai', 'He was my father before he was yours, Ren.');
  await say('Yuki', '...I know.');
  await say('For the first time, Gensai is silent.');
  await say('Yuki', 'Akane pulled me out of the river. She told me everything. And she asked me to tell you something, if I ever got close enough.');
  await say('Gensai', 'My mother is a closed door.');
  await say('Yuki', 'Your mother is dying in a hut above Kōka. She said: "Tell Gensai I named him for a peaceful man. Tell him it is not too late to become one."');
  await say('Something moves behind his eyes — and is put away, carefully, like a blade back in its sheath.');
  await say('Gensai', 'Too late was a long time ago. Sota — show your brother what I have taught you.');
  await battle(['sota'], { boss: true, replace: ['sota'], restore: true, music: 'boss', keepMusic: true, intro: 'Sota draws his blade. His eyes are empty.',
    endWhen: B => B.enemies[0].hp < B.enemies[0].maxhp * 0.5 });
  Music.play('reunion');
  await fadeOut(.3); rally(); G.ents = G.ents.filter(e => e.id !== 'sota' && !e.dead); if (typeof R3 !== 'undefined') R3.snap = true;
  G.pl.x = clamp(G.pl.x, 11 * 16, 18 * 16); G.pl.y = clamp(G.pl.y, 8 * 16, 11 * 16); stage('sota', .3, -1.5, { box: [10, 6, 19, 11] }); beside('sota', -1.7, .5, 1.5, 1.0); await fadeIn(.4);
  await say('Sota staggers back, chest heaving. You lower your blade.');
  await say('Ren', 'Sota. Look at me. Touch your left ear.');
  await say('Sota', '...?');
  await say('Ren', "You tore it on a fishhook at the Kagenuma pond. You cried the whole time I stitched it, and you made me swear never to tell Father you'd gone fishing instead of training.");
  await say('Ren', 'I kept that promise. Seven years. I am keeping it right now.');
  await say('Sota', '...Nii... san?');
  await say('Yuki', 'I held the lamp. You bit my sleeve so you wouldn\'t scream. Remember?');
  await say('Sota', "Yuki-neesan... the fire — he said you were — he said everyone—");
  if (F('kuroJoined')) { Snd.sfx('whimper'); await say("Kuro pads forward and pushes his grey muzzle into Sota's palm."); await say('Sota', '...Kuro? You lived? He said there was nothing left. He said there was nothing to go home to...'); }
  await say("The blade slips out of Sota's fingers. He is crying the way he did at seven: furious about it.");
  Music.stop();
  await say('Gensai', 'Touching. Isshin ruined me the same way. He gave me just enough love to know exactly what I was missing.');
  await say('Gensai', 'No matter. I will begin again — with all three of you.');
  await say('Ren', 'Yuki. Get Sota behind you.');
  await say('Yuki', 'Together, niisan.');
  await battle(['gensai'], { boss: true, replace: ['gensai'], music: 'boss', intro: 'Kuroda Gensai, master of the Yatagarasu, draws his black blade!' });
  await fadeOut(.3); rally(); G.ents = G.ents.filter(e => !e.dead); G.pl.x = clamp(G.pl.x, 11 * 16, 18 * 16); G.pl.y = clamp(G.pl.y, 8 * 16, 11 * 16);
  stage('gensai', -.25, -1.35, { pose: 'kneel', box: [10, 6, 19, 11] }); if (npcById('sota') && !npcById('sota').hidden) { stage('sota', 2.0, -1.0, { box: [10, 5, 20, 11], face: false, dir: 'left' }); } await fadeIn(.5);
  await say("Gensai sinks to one knee. His black blade skids away across the floor.");
  await say('Gensai', 'So... the camellia... falls whole...');
  if (F('akaneMet')) { await say('Ren', "Your mother asks if you've eaten."); await say('He opens his mouth, and there is nothing in it. No answer. It is the only time you will ever see that.'); }
  const c = await ask(null, 'He is dying. He is your brother.', F('boxOpen') ? ['Take his hand', 'Turn away', "Read him Father's letter"] : ['Take his hand', 'Turn away'], { two: 1 });
  if (c === 2) {
    setF('gensaiHand'); setF('letterRead'); kneel(1.2); await wait(.6);
    await say('You read it to him. All of it. Your voice holds until "My son".');
    await say('Gensai', '...Again. Only... the last part.');
    await say('You read it again. You are still reading when you notice that you are reading to no one.');
  } else if (c === 0) {
    setF('gensaiHand'); kneel(1.2);
    await say('His hand is cold, and very much like Father\'s.');
    await say('Gensai', '...Brother. So this is... what it feels like...');
    await say('Gensai', 'Tell her... I was not alone...');
  } else {
    await say('You turn your back. Behind you, he laughs once, softly.');
    await say('Gensai', '...Good. You learned it after all... the lesson he taught me...');
  }
  { const g = npcById('gensai'); if (g) g.pose = 'dead'; } await wait(.6);
  await say("Kuroda Gensai — Isshin's first son — is dead.");
  if (F('gensaiHand')) { rise(1.2); await wait(1.0); }
  { // the three of them on the floor, a little way off from the dead man
    await fadeOut(.6); const n = npcById('sota') || {}, d = npcById('gensai'), X = d && d.px > 14.5 * 16 ? 11.2 : 18.2; n.hidden = false; n.px = X * 16; n.py = 7.9 * 16; n.x0 = Math.floor(X); n.y0 = 7; n.pose = 'seiza'; n.dir = 'down';
    G.pl.x = (X + .82) * 16; G.pl.y = 8.05 * 16; G.pl.vx = G.pl.vy = 0; face(G.pl, -1, -.10); kneel(.1); for (const c of G.party || []) { const dog = c.kind === 'kuro'; c.x = (X + (dog ? .75 : -.92)) * 16; c.y = (dog ? 7.0 : 7.95) * 16; c.vx = c.vy = 0; face(c, n.px - c.x, n.py - c.y); }
    shot(X, 7.95, { d: 5.3, p: 7, fy: .74, y: -12, dof: .4, cut: 1, key: 1, mv: { d: -.7, s: 16 } }); await fadeIn(.7);
  }
  await say("Sota's hands have begun to shake. He looks at them as if they belonged to somebody else.");
  await say('Yuki', 'It is the hour when they used to bring him the cup.');
  if (F('cure')) { takeItem('twists'); await say('You unfold the first of forty papers. He swallows it, and makes the face he made when he was seven.'); await say('Sota', 'That is disgusting, niisan.'); await say('Nobody has said anything better to you in a month.'); }
  else { await say('Ren', 'Then we hold them.'); await say('Yuki takes the left one. You take the right.'); }
  shot(); rise(1.1); { const n = npcById('sota'); if (n) n.pose = null; } await wait(.5);
  setF('end');
  await say('Ren', "It's over. Let's go home.");
  await epilogue();
}

/* ---------------- EPILOGUE ---------------- */
Object.assign(MAPS.spring, {
  noFollower: true,
  npcs: [
    { id: 'e_yuki', x: 6, y: 4, spr: 'yuki', dir: 'up' },
    { id: 'e_sota', x: 7, y: 4, spr: 'sota', dir: 'up' },
    { id: 'e_gonbei', x: 9, y: 5, spr: 'gonbei', dir: 'left', cond: () => !F('exiled') },
    { id: 'e_kuro', x: 8, y: 4, spr: 'kuro', dir: 'left', cond: () => F('kuroJoined') },
  ],
});
async function epilogue() {
  await fadeOut(1.5);
  setF('ch', 6);
  await narrate([F('boxOpen') ? 'They bury Kuroda Gensai at Karasu-jō. Ren cuts the stone himself. It says "Kagenuma Gensai", and under it, small, the number of a year when it snowed early.' : 'They bury Kuroda Gensai under a nameless stone at Karasu-jō. Without him, the Yatagarasu scatter like crows before a storm.',
    F('motherTold') ? 'The boy from Kuroiwa\'s gate has a name on his marker: Tarokichi. His mother walks up every month, fast, because he was afraid of the dark.' : "They bury the boy from Kuroiwa's gate too, with prayers. No one ever learns his name, so Sota gives him one.",
    'On the way home nobody mentions Gonbei until the last ridge. "He taught me to whistle," Yuki says. "Me too." After a while she says, "I keep trying to hear if it was a different whistle."',
    F('cure') ? 'Every evening Yuki unfolds a paper, and every evening Sota says the same word about it. The fortieth is only licorice. He eats that one slowly, and asks whether there were ever any more.' + (F('cureDebt') ? ' The first money he earns in his life goes to an apothecary in Ueno.' : '') : 'There is nothing to give him when it gets dark. The fourth night is the worst one, and none of them will ever speak of it. They hold on to him until it is light. On the twelfth morning he asks if there is rice.',
    ...(paperFate() === 'burned' ? ['No one in Ueno ever learns whose names the crows were carrying. When the armies come, three of those men bar their own doors from the inside, and hold them.'] : paperFate() === 'kept' ? ['Ren lays the crow papers before the council of Ueno, one beside the other. The council is silent for a long time. Two of the ten get up and leave.'] : []),
    ...(homeFolk().length > 1 ? ['When they come down into the valley there is smoke over four roofs, and somebody has mended the gate. Nobody asks them who they are. A child asks whether they fish.'] : []),
    'Spring comes late to the valley of Kagenuma that year.']);
  await chapter('Epilogue', 'A Camellia Falls Whole');
  await loadMap('spring', 5, 4, 'up');
  G.busy = true;
  await fadeIn(1.5);
  await say('Gonbei', 'Isshin-sama... Chiyo-sama... They came home. All three of them.');
  await say('He does not look at you. He has not looked at you since you came down the valley road.');
  await say('Gonbei', 'Ren-sama. He told you. I can see it on you.');
  await say('Gonbei', 'He came to me in the summer. He swore on his mother\'s life that no child would be harmed — that he only wanted to speak to Isshin alone, at night, away from the clan. I believed him because I wanted to live in a world where that was true.');
  await say('Gonbei', 'I lifted the bar. When I saw the torches I tried to drop it again.');
  await say('He holds up his bandaged arm.');
  { const g = npcById('e_gonbei'); if (g) g.pose = 'kneel'; }
  await say('Gonbei', "I've been digging graves ever since. I dug one for myself behind the storehouse. I only need you to tell me to lie down in it.");
  if (F('pp_servant') && !F('ppb_servant')) { await say('You take a sheet of paper out of your sleeve, folded very small, and hold it out to him. He does not unfold it.'); await say('Gonbei', 'I know what it says. I have been reciting it.'); }
  if (F('graveSeen')) await say('Ren', 'I know. I lay down next to it.');
  const c = await ask(null, 'Gonbei kneels in the new grass, waiting.', ['Forgive him', 'Send him away'], { two: 1 });
  if (c === 0) {
    setF('forgave');
    await say('Ren', 'Father trusted you for thirty years. He was wrong about you once. You were wrong about Gensai once.');
    await say('Ren', 'Get up, Gonbei. The fields need planting, and none of us knows how.');
    await say('Gonbei weeps without making a sound. Sota, who does not understand, helps him to his feet anyway.');
    { const g = npcById('e_gonbei'); if (g) g.pose = null; }
    await say('Yuki', '...The priest in Ueno says forgiveness is putting down a blade you\'ve been holding by the edge.');
    await say('Ren', 'It still cuts on the way down.');
  } else {
    await say('Ren', "Live. Somewhere far away, where I will never have to see you. That is the only mercy I have.");
    const g = npcById('e_gonbei');
    await say('Gonbei bows until his forehead touches the earth. Then he takes the valley road south, and does not look back.');
    if (g) g.pose = null;
    if (g) { await Promise.race([walkNpc(g, ['right', 'right', 'down', 'down', 'down', 'down', 'down', 'down'], 2.5), wait(6)]); g.hidden = true; }
    setF('exiled');
    if (F('kuroJoined')) await say('Kuro watches him go. He does not bark.');
  }
  if (F('toy')) await say('A red and yellow top is still spinning on the veranda. There is nobody near it, and Sota is looking very hard at the pond.');
  await say('Yuki', "We should take my marker down, niisan. It's bad luck, keeping a grave for the living.");
  await say('Ren', 'Leave it a while. I want to remember what it felt like to lose you. So I never let it happen again.');
  await say('Sota', 'Niisan... will the soldiers come back?');
  await say('Ren', "Oda's armies will come to Iga. Maybe this autumn. Maybe the next.");
  await say('Ren', "But they won't find the Kagenuma scattered. Not anymore.");
  if (F('kuroJoined')) await say('Kuro, his burned leg long healed, falls asleep in the sun between Sota and the graves.');
  shot(6.2, 2.9, { d: 9.5, p: 9, y: 14, fy: 1.1, dof: .3, k: .8 });
  await say('Yuki lays red camellias on the graves — and, after a moment, one more, set a little apart from the others, for a brother none of them grew up with. They do not shed their petals one by one. When they fall, they fall whole.');
  await wait(1.0);
  await fadeOut(2.0);
  Music.play('ending');
  const akane = F('gensaiHand')
    ? 'Yuki carries word to a hut above Kōka. The old woman listens, nods, and asks only whether her son was alone at the end. "No," Yuki tells her. "His brother held his hand."'
    : 'Yuki carries word to a hut above Kōka. The old woman listens, and asks only whether her son was alone at the end. "No," Yuki tells her — which is almost true.';
  await narrate([akane + (F('akaneTonic') ? ' On her sill stands a small tonic jar. There is a camellia in it, and it has been watered.' : ''), ...(F('letterRead') ? ['Then Yuki gives her the letter from the box. The old woman holds it for a long time before she says that she cannot see well enough to read. She says it twice. Yuki reads it to her.'] : []), "In the autumn of 1581, Oda Nobunaga's armies pour into Iga from every side. The valleys burn, and the old clans are broken.", 'But some families slip away into the mountains and survive, carrying their arts to every corner of Japan.', 'Among them, it is said, are two brothers and a sister who never again let one another fall alone.', 'A camellia falls whole. Never petal by petal.'], { title: '影 沼' });
  G.banner = null; shot(10, 8, { d: 21, p: 3, y: 93, fy: 3.6, dof: 0, cut: 1, vista: 1, mv: { d: 7, y: -7, p: 1.5, s: 46 } });
  await fadeIn(2.5);
  await credits([['Kagenuma', 'Ashes of the Shinobi'], ['Made for this game', 'Story, code, music, sound', 'Houses, trees, armour, ink portraits'], ['Given freely (CC0)', 'Surfaces and plants: Poly Haven', 'Movement: Quaternius', 'Bodies: MakeHuman', 'Animals: OpenGameArt'], ['Letters (SIL OFL)', 'Spectral', 'Shippori Mincho', 'Yuji Boku'], ['Thank you for playing.', 'A camellia falls whole.']]);
  await fadeOut(2.5);
  recordEnding();
  leaveGame();
}

/* ---------------- New game / prologue ---------------- */
async function prologue() {
  await narrate([
    'The smoke reaches him before the news does.',
    'Iga Province, late autumn in the eighth year of Tenshō — 1580. For a hundred years and more the small families of Iga have answered to no lord but one another. Now the warlord Oda Nobunaga\'s armies wait at the borders like wolves around a fold.',
    'Kagenuma Ren, nineteen, runs the last ridge home with a sealed letter sewn into his collar and his father\'s orders in his head: deliver it, come straight back, tell no one.',
    'Below, in the valley where he was born, there are no lanterns. Only an orange smear where the village used to be — and crows, turning slowly over it, like ash that refuses to settle.',
  ]);
  await chapter('Chapter I', 'What the Fire Left');
  setF('ch', 1);
  await loadMap('village', 13, 21, 'up');
  G.busy = true;
  shot(14, 15, { d: 13, p: 4, y: 5, fy: 2.1, dof: 0, cut: 1, vista: 1, mv: { d: -3, y: -7, s: 7 } });
  await fadeIn(1.6);
  await wait(4.2);
  shot();
  await say('Ren', '...No.');
  await think('Four nights. I was gone four nights.');
  await say(onTouch() ? 'Your left thumb walks. Push it all the way out to run.' : Input.padOn ? 'The stick walks, and the right trigger runs.' : 'The arrow keys walk, and Shift runs.');
}

/* ---------------- MOON SHRINE GROVE ---------------- */
Object.assign(MAPS.grove, {
  digs: [[16, 20, 'hyorogan', 2]],
  exits: [{ x: 12, y: 23, w: 2, to: 'forest', tx: 8, ty: 1, dir: 'down' }],
  chests: { '13,5': { item: 'iron_sand', n: 1 } },
  puzzles: [{ plates: [[11, 16], [15, 16]], gates: [[12, 14], [13, 14], [14, 14]], flag: 'grovePlates', msg: 'The bamboo gate swings open.' }],
  lanternPuzzle: { order: [[17, 12], [17, 8], [9, 8], [9, 12]], gates: [[9, 6], [10, 6], [11, 6], [12, 6], [13, 6], [14, 6], [15, 6], [16, 6], [17, 6]], flag: 'groveLanterns',
    msg: "The shrine's iron bars slide away.", onSolve: async () => { if (qst('shrine') === 1) questStage('shrine', 2); await say('Moonlight seems to pool on the shrine roof. Somewhere far off, a bell rings once, and the insects fall silent to listen.'); } },
  onEnter: async () => { if (!F('groveSeen')) { setF('groveSeen'); await vista(13, 8, { d: 15, p: 10, y: -10, fy: 2, mv: { y: 9, d: -2 } }, 'A hidden glade, silent except for insects. Moss-furred lanterns peer through the bamboo. Someone built a shrine here, long ago, and then everyone forgot.'); } },
  events: [
    { type: 'touch', x: 13, y: 10, run: async () => { await say('Words are carved into the stone stele:'); await say('"She is born in the east, climbs to the heavens, sinks into the west, and sleeps beneath the earth. Light the road she walks."'); await say('Four stone lanterns stand at the corners of the courtyard.'); } },
  ],
  touchTiles: {
    r: () => say('"Only weight opens the way." Two iron plates are sunk into the earth nearby. (Walk straight into a stone to push it. If a stone sticks, leave the grove and return.)'),
    O: () => say('A great mossy stone. It might move if you put your shoulder into it — straight on.'),
  },
});

/* ---------------- CAVE BEHIND THE FALLS ---------------- */
Object.assign(MAPS.cave, {
  exits: [{ x: 14, y: 21, w: 2, to: 'pass', tx: 25, ty: 13, dir: 'left' }],
  chests: { '12,1': { item: 'iron_sand', n: 1 }, '6,14': { item: 'horoku', n: 3 }, '25,18': { gold: 180 } },
  puzzles: [{ plates: [[8, 4]], gates: [[10, 3], [11, 3], [12, 3], [13, 3], [14, 3]], flag: 'cavePlate', msg: 'The iron bars rumble upward.' }],
  onEnter: async () => { if (!F('caveSeen')) { setF('caveSeen'); await vista(13, 15, { d: 15, p: 16, y: 12, fy: 1.6, haze: 1.6, mv: { y: -12, d: -2 } }, 'The roar of the falls drops to a dull thunder behind you. Cold air, wet stone — and footprints in the mud, fresh ones.'); } },
  npcs: [{ id: 'tadashi', x: 23, y: 16, spr: 'villager2', dir: 'down', cond: () => !F('husbandSaved'), talk: () => husbandScene() }],
  touchTiles: {
    K: () => say(`The rock is riddled with cracks. A hōroku bomb would bring it down. (Ready a bomb on the wheel of arts with ${kn('wheel')}, then press ${kn('tech')}.)`),
    O: () => say('A boulder. It looks like it could be pushed, if you line up with it.'),
  },
});
async function husbandScene() {
  await say('Man', "D-don't hurt me! I'm just a farmer! I don't even like oxen!");
  await say('Ren', "Are you Tadashi, from Kashiwara? Your wife is in Ueno. She thinks you're dead.");
  await say('Tadashi', 'Haru is alive? Thank the Buddha... Oda spearmen chased me up the gorge. I hid in here and the rocks came down behind me. Nine days.');
  await say('Tadashi', "I'll find my way to Ueno. Tell her... no. I'll tell her myself. Thank you, stranger!");
  setF('husbandSaved'); if (qst('husband') >= 1 && qst('husband') < 3) questStage('husband', 2); else if (!qst('husband')) { G.flags.q_husband = 2; banner('Side quest: The Missing Husband — tell his wife in Ueno.', '#f0d070'); }
  await fadeOut(0.4); await fadeIn(0.4);
}

/* ---------------- COMPANION & INTERLUDE SCENES ---------------- */
async function kuroScene(chasing) {
  if (F('kuroJoined')) return;
  Snd.sfx('whimper');
  if (chasing) await say('Behind you, something limps out of the ash: a black-and-tan dog, one hind leg dragging, fur singed down to raw skin.');
  else await say('You crouch by the storehouse. In the dark under the floor: two amber eyes, and a low, frightened growl.');
  await say('Ren', "Kuro. Kuro, it's me. It's only me.");
  Snd.sfx('whimper');
  await say('The growl stops. Kuro crawls out on his belly and presses his face into your chest, shaking all over.');
  await say('You tear a strip from your sleeve and bind his burned leg. He licks your wrist the whole time, as if you are the one who is hurt.');
  await say('Ren', "You held the gate with him, didn't you? ...Come on, then. We're bringing Sota home.");
  setF('kuroJoined'); Snd.sfx('bark');
  G.party = G.party || []; G.party.push(mkCompanion('kuro', G.pl.x + 10, G.pl.y + 6));
  toast('Kuro joined you!', '#d8c890');
  await say(`Kuro bites and pins enemies, growls at foes you have not spotted, and sniffs out buried things. When he sits and barks, stand beside him and press ${onTouch() ? 'the big button' : kn('ok')}.`);
}
async function dreamScene() {
  Music.play('camp');
  await narrate([
    'Ren sleeps, and the dead walk into his dreams as if they never left.',
    '"Again," Father says. "Slower. A blade is not fast because the hand is fast. It is fast because the heart is still." The bamboo poles creak in the evening wind.',
    'Yuki laughs on the veranda, mud to her elbows, planting camellias with Mother. "Ren-niisan cooks rice the way he swings a sword," she calls. "Too hard, and all at once."',
    'Sota, seven, sobbing, his torn ear bleeding into a cloth while Ren stitches and Yuki holds the lamp. "Don\'t tell Father I went fishing. Promise. Promise, niisan."',
    'And at the gate, in the dark, Father speaks to someone you cannot see. "You were always welcome here," he says. "Just not as that."',
  ], { title: '夢' });
  Music.play(G.map.music);
}
async function sakichiAmbush() {
  setF('sakichiAmbush');
  if (!G.map.room) await say('The teahouse door hangs from one hinge.'); else { shot(5.5, 3.2, { d: 9.5, p: 9, y: 12, fy: 1.0, cut: 1, mv: { d: -3.2, y: -10, s: 9 } }); await say('Nobody is talking. The cups are still on the tables, and they are still steaming.'); }
  await say("Two men in black have Sakichi pinned to the wall. One draws a blade across his cheek — slowly, the way you'd sign your name.");
  await say('Crow Scout', 'You talked to the wrong customer, old man.'); shot(null);
  await battle(['scout', 'scout'], { replace: ['ts1', 'ts2'], intro: 'Crow scouts turn on you!' });
  if (G.teaAmb) G.teaAmb = 2;
  await say('Sakichi', 'Heh. My face was never my fortune anyway.');
  await say('Sakichi', 'I owe you the truth, so here it is. After you left, I sold the crows your name. "The Kagenuma boy is alive and asking questions." They pay better than you, and they pay first.');
  await say('Ren', '...');
  await say('Sakichi', "Don't look at me like that. Everyone in this town sells something. I just have a better stall.");
  if (F('tsubakiJoined')) await say('Sakichi', "Your friend won't come in. No. I would not either.");
  await say('Sakichi', 'So — something I never sold anyone. The masked woman, the night she came, asked me one question. "Have you heard of a boy with a stitched left ear?" Then she left silver and walked out.');
  await think('Only three people ever knew about that ear. Sota. Me. And Yuki, who held the lamp.');
  await say('Ren', 'Who is she, Sakichi?');
  await say('Sakichi', "If I knew, I'd have sold it. Take these — smoke balls, a trader's best friend. Now go, before more of them come and I have to sell you again.");
  give('smokeball', 3);
  await paperFound('sakichi', 'Wedged under his cup, where the tea has not reached it, is a folded sheet. He watches you see it. He does not say anything, which must cost him a great deal.');
}
async function campScene() {
  setF('campDone');
  await fadeOut(0.8); Music.play('camp');
  await narrate(['Night comes down over Akame. Rain drums on the leaves. In the lee of the old Jizō, Ren builds a small fire — and for the first time since the smoke, he is not alone beside one.'], { title: '焚火' });
  await fadeIn(0.8);
  await say('Ren', 'You fight like Kōka. But you knew about the head on the gate before anyone did. Who are you, Tsubaki?');
  await say('Tsubaki', 'Someone who owes the Kagenuma a debt. That is enough.');
  await say('You hand her a bowl of rice. She eats one mouthful, and something in her shoulders gives way.');
  await say('Tsubaki', '...Too hard, and all at once.');
  await say('Ren', 'What did you say?');
  await say('Tsubaki', "It's what everyone says about everyone's rice. Eat.");
  await think("That's what Yuki used to say. Word for word.");
  await say('Ren', "My sister would have liked you. She was always begging Father to teach her shuriken. He never would.");
  await say('Tsubaki', '...Was she a good sister?');
  await say('Ren', "The best. I wasn't there when the fire came. I keep thinking, if I had been—");
  await say('Tsubaki', 'Then you would be dead too, and nobody would be climbing this mountain for your brother.');
  await say('She turns from the fire. Her shoulders are shaking. The cold, perhaps.');
  if (F('kuroJoined')) await say('Kuro, who growls at every stranger, curls up against her knee and falls asleep.');
  await say('Tsubaki', "Sleep, Ren. I'll keep watch. I'm good at watching.");
  await fadeOut(0.6); P.hp = maxHP(); P.ki = maxKi(); if (clockOn()) { advance(hoursTo(0)); await reload(); } await wait(0.8); Music.play(G.map.music); await fadeIn(0.6);
}
async function prisonerTalk() {
  if (F('prisFreed')) return;
  await say('Prisoner', "You're not one of them! Please — the key's on the guard's belt— no, you've already cut the rope. Thank the gods.");
  await say('Prisoner', 'We\'re from Shimagahara. They kept us to haul powder. There was a boy here — Iga, maybe fourteen. They made him drink black tea every night.');
  await say('Prisoner', 'He screamed for his brother the first two nights. On the third he stopped. Just stared at the wall. Then they took him up the mountain road.');
  await say('Prisoner', 'And a month ago — an old man came up from the valley. Grey topknot, a limp. He shouted at the commander about a promise. "Swear to me the children will be spared." They laughed and gave him a purse.');
  if (withYuki()) await say("Tsubaki says nothing. Her hand tightens on her blade until her knuckles go white.");
  await think('A grey topknot. A limp. ...Half the old men in Iga look like that.');
  await say('Ren', "Go. Take the road down and don't stop until you reach Ueno.");
  await say('Prisoner', 'Take these — stolen from the storeroom. May the kami guard you, both of you.');
  give('salve', 2); setF('prisFreed');
  await fadeOut(0.3); await fadeIn(0.3);
}
async function passShrine() {
  if (F('tsubakiJoined') && !F('campDone')) await campScene();
  await shrine();
}
