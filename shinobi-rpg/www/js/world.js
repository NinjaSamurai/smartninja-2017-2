'use strict';
/* ===== The open country =====
   The clock, the painted map of Iga, roads between Jizō statues, things heard on the way, crow papers,
   the wind that turns toward a lead. What stands in the single places is written in places.js. */

/* ---------------------------------------------------------------- hours: six by day, six by night, and nothing ticks while you fight */
const HOUR_BEAST = ['Hare', 'Dragon', 'Snake', 'Horse', 'Sheep', 'Monkey', 'Rooster', 'Dog', 'Boar', 'Rat', 'Ox', 'Tiger'];
const HOUR_KAN = '卯辰巳午未申酉戌亥子丑寅';
const HOUR_SAY = ['sunrise', 'early morning', 'late morning', 'noon', 'early afternoon', 'late afternoon', 'sunset', 'evening', 'late evening', 'midnight', 'the dead of night', 'before dawn'];
const partOf = h => h === 0 || h === 11 ? 'dawn' : h < 6 ? 'day' : h < 8 ? 'dusk' : 'night';
const clockOn = () => F('townSeen') && !F('end');
const hour = () => G.flags.hr == null ? 2 : G.flags.hr;
const dayPart = () => clockOn() ? partOf(hour()) : 'day';
const isNight = () => dayPart() === 'night', isDark = () => dayPart() !== 'day';
const daysOut = () => (G.flags.day || 5) - 5;
/* places under the open sky follow the clock; the grove keeps its moon, the crows keep their lamps */
const SKY_MAPS = { village: 1, forest: 1, town: 1, pass: 1, otogi: 1 };
function skyNow(id) { if (MAPS[id] && MAPS[id].room) id = MAPS[id].of; if (!SKY_MAPS[id]) return null; if (id === 'village' && !F('townSeen')) return null; return dayPart(); }
function advance(n) { if (!clockOn()) return; let h = hour() + n; while (h > 11) { h -= 12; G.flags.day = (G.flags.day || 5) + 1; } G.flags.hr = h; }
function hoursTo(h) { return (h - hour() + 12) % 12 || 12; }
async function passTime(n, txt) {
  await fadeOut(.7); advance(n); if (n >= 4) { P.hp = Math.min(maxHP(), P.hp + maxHP() * .5); P.ki = maxKi(); }
  if (txt) { G.mode = G.mode; await wait(.2); } await reload(); await wait(.25); await fadeIn(.8); banner('Hour of the ' + HOUR_BEAST[hour()] + ', ' + HOUR_SAY[hour()], '#e8d8b0');
}
/* the same place again, an hour later: people have moved, the light has changed */
async function reload() { const p = G.pl; const x = p.x, y = p.y, d = p.dir; G.sameMap = 1; await loadMap(G.mapId, 0, 0, d, x, y); G.sameMap = 0; G.busy = true; G.banner = null; }
async function waitMenu(txt) {
  if (!clockOn()) { await say(txt || 'You sit for a while. Nothing comes up the road.'); return; }
  const o = [['An hour', 1], ['Two hours', 2]]; for (const [s, h] of [['Until sunrise', 0], ['Until noon', 3], ['Until sunset', 6], ['Until midnight', 9]]) if (hoursTo(h) > 2) o.push([s, hoursTo(h)]); o.push(['Get up', 0]);
  const c = await ask(null, (txt ? txt + ' ' : '') + 'It is the hour of the ' + HOUR_BEAST[hour()] + ', ' + HOUR_SAY[hour()] + '.', o.map(q => q[0])); if (o[c][1]) await passTime(o[c][1]);
}

/* ---------------------------------------------------------------- things I have heard */
const RUMOURS = {
  rice: { from: 'Herb gatherer', t: "Somebody dyes good rice and throws it away in the forest. Birds won't touch it. Always blue on the east side of her path.", at: ['forest', 12, 16, 7], done: () => F('cache'), end: 'It was a road sign. Crows can read.' },
  rag: { from: 'Woodcutter', t: 'Charcoal burners tie a persimmon rag where a path goes through.', at: ['forest', 36, 8, 2.5], done: () => F('wayBurners'), end: 'There is a way round Ueno. It comes out above the lower gorge.' },
  lady: { from: 'Child, Ueno', t: 'A lady on the roof at night. She looked at the smith\'s house for a long time and then she cried.', at: ['town', 7, 4, 4], done: () => F('roofLady') || F('yukiRevealed'), end: () => F('yukiRevealed') ? 'It was Yuki. She was looking for me.' : 'I saw her. Then I saw a roof.' },
  bell: { from: 'Priest, Ueno', t: 'On still nights he hears a bell from the forest. There is no temple in the forest.', at: ['grove', 13, 6, 5], done: () => F('groveLanterns'), end: 'The Moon Shrine. It was waiting for somebody to light the way.' },
  dead12: { from: 'Drunk rōnin', t: 'A monk at Akame gives rice to strangers, and never tells them what he did.', at: ['pass', 23, 24, 3], done: () => F('pp_monk'), end: 'He wrote an oath for a young man who had not slept in days. It was good handwriting.' },
  cart: { from: 'Merchant', t: "The crows' cart was light going up the mountain, and heavy coming down.", at: ['fortress', 28, 19, 5], done: () => F('orderSeen') || F('hanzaki'), end: 'Rice and powder, stamped with somebody else\'s crest.' },
  cat: { from: 'Innkeeper', t: "The old man's cat in the south street keeps better time than the temple.", at: ['town', 34, 16, 2], done: () => F('pp_mizuno'), end: 'It does.' },
  lights: { from: 'Hired spearman', t: 'Four fires on the high plateau. Never in the order you would light them.', at: ['pass', 18, 4, 8], done: () => F('fires'), end: 'Third, first, fourth, second. It means: all is well.' },
  sit: { from: 'Drunk rōnin', t: '"Call mountain. If he answers river, he\'s a friend. Or a fool. So we taught ours to sit down on every other word."', at: ['fortress', 9, 24, 4], done: () => F('muster'), end: 'I was the sixth man for as long as it takes to sit down three times.' },
  fish: { from: 'Kota', t: 'There is a big fish in the pond at Kagenuma. A boy with a sewn-up ear told him.', at: ['village', 22, 16, 3], done: () => F('float'), end: 'The fish is still there. So was the float.' },
  sold: { from: 'Townswoman', t: 'Mizuno keeps two account books. His clerk reads the wrong one aloud.', at: ['town', 31, 11, 3], done: () => F('pp_mizuno'), end: 'The second book is one page long, and printed with crows.' },
  hut: { from: 'Pilgrim', t: 'On the border an old woman sells no tea and answers no greeting. But there are fresh camellias by her door.', at: ['otogi', 10, 8, 4], done: () => F('akaneMet'), end: 'She answered.' },
  grave: { from: 'Haru', t: "Gonbei digs well, for a man with one good arm. He dug one more than you have dead.", at: ['village', 27, 8, 2], done: () => F('graveSeen'), end: 'It is his size.' },
  comet: { from: 'Everyone', t: 'A star with a broom in the evening sky. The priest says it is sweeping. The rōnin says it is Oda\'s luck. The child says it has a tail like Kuro.', done: () => F('end'), end: 'It went away by itself. They do.' },
  osaka: { from: 'Pilgrim', t: 'Osaka fell in the summer. Ten years, and then one morning the gates stood open from inside.', done: () => F('ground'), end: 'So did ours.' },
  salt: { from: 'Shopkeeper', t: 'Nobody buys salt for a dead village. The old man from Kagenuma bought salt.', at: ['village', 28, 14, 4], done: () => F('homeSeen'), end: 'He was feeding people.' },
};
function hear(id) { if (F('h_' + id) || RUMOURS[id].done()) return; setF('h_' + id, ++G.flags.hn || (G.flags.hn = 1)); Snd.sfx('page'); toast('Noted in the journal', '#d8c890'); }
const heard = () => Object.keys(RUMOURS).filter(k => F('h_' + k)).sort((a, b) => G.flags['h_' + b] - G.flags['h_' + a]);

/* ---------------------------------------------------------------- margin notes: small true things, written down when they are met */
const TRUE = [
  ['gonbei', 'The month without gods', 'In the tenth month every god in Japan leaves home for a meeting at Izumo. Kagenuma burned on the first night of it.'],
  ['gonbei', 'What a shinobi wears', 'Brown, persimmon, dark blue. Black belongs to the theatre, and the theatre came later.'],
  ['townSeen', 'Hours that breathe', 'The day has six hours and so has the night. In winter the hours of the night are longer. They are counted backwards: nine, eight, seven, six, five, four.'],
  ['h_rice', 'Rice the birds refuse', 'Dyed rice, blue, yellow, red, black or purple, dropped where a road forks. The key changed every time, so that only friends could read it.'],
  ['poem', 'The song with every letter', 'The iroha is a poem that uses each sound of the language once. Children learned to write by it. So did spies.'],
  ['alphabet', 'Forty-nine signs from fourteen pieces', 'Seven parts, seven colours. Put side by side they make characters no dictionary has. The great manual of 1676 mentions this alphabet and refuses to print it.'],
  ['gridSeen', 'Four bad for one good', 'Worn coins passed at four to one good Ming coin. Oda painted that same coin on his banners.'],
  ['catSeen', "The cat's clock", 'Round at six. An egg at five and seven. A persimmon seed at four and eight. A needle at nine, which is noon.'],
  ['falls', 'Red eyes', 'Akame means red eye. The saint En no Gyōja was praying under the falls, they say, when Fudō rode out of the water on an ox with red eyes.'],
  ['heads', 'A head is a guest', 'Before it was shown, a taken head was washed, its hair combed, its wounds powdered and its name tied on. The women of the castle did it.'],
  ['traySeen', 'Burning time', 'Temples measured the night with a line of powdered incense laid in ash. Some lines changed their scent with the hour.'],
  ['ppAny', 'Written on crows', 'A serious promise was written on the back of a printed sheet from Kumano, whose letters are made of crows. Break it, and you cough blood. Some men burned the sheet and swallowed the ash.'],
  ['sakichi', 'The third leg', 'The oldest books that mention the guide-crow Yatagarasu do not count its legs. The third one was added later.'],
  ['otogiSeen', 'Ten and twelve', 'Iga and Kōka were never enemies. Ten men from one side and twelve from the other met on the border to settle things.'],
  ['glimpse', 'Six hundred and fifty castles', 'A man can walk across Iga in a day and a half. He will pass more than six hundred and fifty small forts. Every neighbour kept a wall against every neighbour.'],
  ['tozo', 'Sold from inside', "In 1579 a man of Iga invited Oda's son in. In 1581 it was men of Kōka and Iga who showed his father's army the way."],
  ['hanzaki', 'Black paste', 'Poppy was a rare and expensive import in 1580. It came through ports like Sakai, together with the guns.'],
  ['h_osaka', 'The silent siege', 'Three months before Kagenuma burned, the fortress-temple of Osaka gave itself up to Oda after ten years. Half the masterless men on the roads came from there.'],
  ['h_comet', 'The broom star', 'A comet hung in the evening sky of the late autumn of 1580. On the far side of the world, on an island in a cold sea, another man was also staying up to measure it.'],
  ['castleSeen', 'Both sides of the wall', 'Iga men hired out by contract, and to anyone. Shinobi stood on both sides of the same siege more than once.'],
  ['smithMet', 'Three or four stars', 'A man carried one throwing star, or three or four. They are heavy, and iron is money.'],
  ['hideMet', 'Lunch with thorns', 'The first caltrops were dried water-chestnut husks: four thorns, always one up, and something to eat inside.'],
];
const trueSeen = () => TRUE.filter(q => q[0] === 'alphabet' ? has('alphabet') : q[0] === 'ppAny' ? papersHeld().length || F('ppBurn') : q[0] === 'hideMet' ? F('hideMet') || has('makibishi') : F(q[0]));

/* ---------------------------------------------------------------- crow papers */
const PAPERS = {
  tozo: { who: 'Onibi Tōzō', kao: 'tozo', t: ['I see no one on the road.'], n: "The thumbprint is a burner's. There are no lines left on it." },
  merchant: { who: 'The merchant', t: ['Forty bales a month, no questions, fair price.', 'The price is not fair. I signed.'] },
  sakichi: { who: 'Sakichi', t: ['Names, as they come.'], n: 'Under it, in another ink: "Not the woman\'s."' },
  mizuno: { who: 'Magistrate Mizuno', t: ['Kagenuma. Forty-one hearths.', 'Gate barred at the hour of the Boar by an old servant.'], n: 'It is a very good hand. He was proud of the list.' },
  monk: { who: 'No name', worn: 1, t: ['I will take from him what he loves until he says my name.'], n: "The name is scraped out. Dated twelve years ago. It is a clerk's hand, very steady: somebody wrote it down for him." },
  headman: { who: 'The headman of Shimagahara', t: ['Thirty people, to carry.', 'In return the village stands.'], n: 'Somebody has written beneath it: "It does not."' },
  servant: { who: 'An old servant', kao: 'gensai', t: ['No child will be harmed, on my mother\'s life.', 'Then I will lift it. The gate of Kagenuma.'], n: 'He has written the pond in our name with two drops of water instead of three. As if it were frozen.' },
};
const PAPER_IDS = Object.keys(PAPERS), papersHeld = () => PAPER_IDS.filter(k => F('pp_' + k) && !F('ppb_' + k));
async function paperFound(id, before) {
  if (F('pp_' + id)) return; if (before) await say(before); const first = !papersHeld().length && !F('ppBurn'); setF('pp_' + id); if (!has('papers')) give('papers', 1, true); Snd.sfx('item');
  await UI.push(new PapersView([id]));
  if (first) await think('A promise, on paper printed with crows. Somebody signed it with his own blood. ...Gensai does not buy people. He collects them.');
  if (id === 'servant') { if (F('markerRead')) await think('Two drops.'); await say('You fold it very small.'); }
}
/* the rule nobody states */
async function smell(id) { if (!F('kuroJoined') || F('sm_' + id) || !(G.party || []).some(c => c.kind === 'kuro' && !c.down)) return; setF('sm_' + id); Snd.sfx('growl'); await say('Kuro growls. Once, very low, at nothing you can see.'); }
async function burnPapers() {
  const L = papersHeld(); if (!L.length) { await say(GENERIC_LOOK.t); return; }
  const c = await ask(null, 'The fire is close enough to feel. You have ' + (L.length === 1 ? 'one crow paper' : L.length + ' crow papers') + ' in your sleeve.', ['Burn ' + (L.length === 1 ? 'it' : 'them'), 'Keep ' + (L.length === 1 ? 'it' : 'them')], { two: 1 });
  if (c !== 0) { await think('Not yet. Somebody may have to look at this one day.'); return; }
  for (const k of L) setF('ppb_' + k); setF('ppBurn'); takeItem('papers'); Snd.sfx('fire'); await say('The crows go first. They curl up, one letter at a time, and lift.'); await think('Whoever signed it will feel lighter tomorrow, and not know why.');
}
const paperFate = () => { const b = PAPER_IDS.filter(k => F('ppb_' + k)).length, h = papersHeld().length; return b + h < 4 ? null : b > h ? 'burned' : 'kept'; };

/* ---------------------------------------------------------------- Iga, painted: a scroll of 300 x 170 */
const IGA = {
  village: { x: 41, y: 122, n: 'Kagenuma', s: 'home' }, grove: { x: 74, y: 62, n: 'Moon Shrine' }, forest: { x: 107, y: 117, n: 'Iga Forest' }, town: { x: 168, y: 110, n: 'Ueno' },
  pass: { x: 210, y: 77, n: 'Akame' }, cave: { x: 247, y: 92, n: 'Cave', m: 1 }, fortress: { x: 222, y: 41, n: 'Kuroiwa' }, castle: { x: 262, y: 25, n: 'Karasu-jō' }, otogi: { x: 122, y: 30, n: 'Otogi Pass' },
};
const ROADS = [
  ['village', 'forest'], ['forest', 'town'], ['forest', 'grove'], ['town', 'pass'], ['pass', 'cave'], ['pass', 'fortress', null, 'falls'], ['fortress', 'castle', null, 'hanzaki'],
  ['forest', 'pass', 'wayBurners'], ['village', 'otogi', 'wayRidge'], ['grove', 'otogi', 'wayMoss'], ['otogi', 'pass', 'wayBorder'],
];
const JIZO = {
  village: { map: 'village', at: [11, 19], n: 'Kagenuma' }, forest: { map: 'forest', at: [8, 9], n: 'the forest clearing' }, town: { map: 'town', at: [6, 22], n: 'the crossroads shrine, Ueno' },
  pass: { map: 'pass', at: [7, 25], n: 'the lower gorge, Akame' }, passTop: { map: 'pass', at: [12, 6], n: 'the high plateau, Akame' }, otogi: { map: 'otogi', at: [12, 13], n: 'the six Jizō, Otogi' }, castle: { map: 'castle', at: [12, 35], n: 'below Karasu-jō' },
};
const JIZO_OF = { village: 'village', forest: 'forest', otogi: 'otogi', castle: 'castle' };
function jizoHere() { if (G.mapId === 'pass') return G.pl.y < 14 * 16 ? 'passTop' : 'pass'; if (G.mapId === 'town') return 'town'; return JIZO_OF[G.mapId]; }
const known = id => F('seen_' + id) || F('glimpsed_' + id);
const igaPos = id => MAPS[id] && MAPS[id].room ? IGA[MAPS[id].of] : IGA[id] || (id === 'spring' ? IGA.village : null);
/* what is hidden on a map, so that a finished place can wear a red seal */
function secretsOf(id) { const m = parseMap(id), o = []; for (const k in m.chests) o.push('chest_' + id + '_' + k.replace(',', '_')); for (const d of m.digs || []) o.push('dig_' + id + '_' + d[0] + '_' + d[1]); for (const s of (typeof PLACE_SECRETS !== 'undefined' && PLACE_SECRETS[id]) || []) o.push(s); return o; }
const complete = id => { const s = secretsOf(id); return s.length > 0 && s.every(F); };
/* where the story points now: [map, x, y] */
function leadTo() {
  if (F('end')) return ['village']; if (F('yukiJoined')) return ['castle', 14, 4]; if (curing()) return G.mapId === 'fortress' && !cartDown() ? ['fortress', ...CART.fortress.man] : ['town', 14, 16]; if (F('hanzaki')) return F('cure') && G.mapId === 'town' && cartDown() ? ['town', ...CART.town.man] : ['castle', 14, 20]; if (F('heads')) return ['fortress', 16, 4]; if (F('falls')) return ['fortress', 16, 25];
  if (!F('looters')) return ['village', 13, 10]; if (!F('gonbei')) return ['village', 28, 14]; if (!F('blade')) return ['village', 15, 6]; if (!F('townSeen')) return ['town', 28, 5];
  if (!F('sakichi') && !F('tozo')) return ['town', 28, 5]; if (canCross()) return ['pass', 20, 16]; if (has('war_fan')) return ['town', 30, 11]; if (!F('tozo')) return ['forest', 21, 4]; return ['town', 30, 11];
}
const canCross = () => has('permit') || F('gateSilent') || F('wayBurners');
const roadOpen = r => !r[2] || F(r[2]);
/* next map on the way from a to b along roads that are known and open */
function nextHop(a, b) { if (a === b) return null; const from = { [a]: null }, q = [a]; while (q.length) { const c = q.shift(); for (const r of ROADS) { if (!roadOpen(r)) continue; if (c === 'town' && r[1] === 'pass' && !has('permit') && !F('gateSilent')) continue; const n = r[0] === c ? r[1] : r[1] === c ? r[0] : null; if (n && !(n in from)) { from[n] = c; q.push(n); } } } if (!(b in from)) return null; let c = b; while (from[c] !== a) c = from[c]; return c; }
/* the point in this map the wind should lean to: a pencilled note if one was chosen, else the story */
function leadPoint() {
  const n = G.flags.follow && RUMOURS[G.flags.follow]; let t = n && n.at && !n.done() ? n.at : leadTo(); if (!t) return null;
  if (G.map.room) { const d = G.map.door, e = G.map.exits[0]; if (t[0] === G.map.of && t[1] != null && Math.hypot(t[1] - d[0], t[2] - d[1]) < 1.5) return G.map.lead ? [G.map.lead[0] * 16, G.map.lead[1] * 16] : null; return [(e.x + 1) * 16, (e.y + .5) * 16]; }
  if (t[0] !== G.mapId) { const h = nextHop(G.mapId, t[0]); if (!h) return null; const e = G.map.exits.find(e => e.to === h) || (G.map.events || []).find(e => e.way === h && (!e.cond || e.cond())); return e ? [(e.x + (e.w || 1) / 2) * 16, (e.y + .5) * 16] : null; }
  return t[1] == null ? null : [(t[1] + .5) * 16, (t[2] + .5) * 16];
}
/* the nearest thing nobody has found yet */
function nearSecret(r) {
  let b = null, bd = r; const p = G.pl, id = G.mapId, t = (x, y, k) => { if (F(k)) return; const d = Math.hypot((x + .5) * 16 - p.x, (y + .5) * 16 - p.y); if (d < bd) { bd = d; b = [(x + .5) * 16, (y + .5) * 16]; } };
  for (const k in G.map.chests || {}) { const [x, y] = k.split(',').map(Number); t(x, y, 'chest_' + id + '_' + x + '_' + y); } for (const d of G.map.digs || []) t(d[0], d[1], 'dig_' + id + '_' + d[0] + '_' + d[1]);
  for (const e of G.map.events || []) if (e.way && !F(e.wayF) && (!e.cond || e.cond())) t(e.x, e.y, e.wayF); return b;
}

/* drawing the scroll. Returns the hit boxes of the places */
function drawIga(x, y, w, h, o = {}) {
  const s = Math.min(w / 300, h / 170), ox = x + (w - 300 * s) / 2, oy = y + (h - 170 * s) / 2, X = v => ox + v * s, Y = v => oy + v * s, zones = [], t = o.t || 0, bg = Skin.uiArt('iga');
  if (bg) ctx.drawImage(bg, ox - 2, oy - 2, 300 * s + 4, 170 * s + 4); else paperSheet(ox, oy, 300 * s, 170 * s);
  if (bg) { ctx.save(); ctx.fillStyle = 'rgba(236,222,186,.94)'; ctx.fillRect(X(9), Y(9), 15 * s, 43 * s); ctx.strokeStyle = '#a3352a'; ctx.lineWidth = .9 * s; ctx.strokeRect(X(9), Y(9), 15 * s, 43 * s); ctx.lineWidth = .35 * s; ctx.strokeRect(X(10.4), Y(10.4), 12.2 * s, 40.2 * s); [...'伊賀国'].forEach((c, i) => text(c, X(16.5), Y(11.6 + i * 12.6), { size: 11.4 * s, fam: 'b', align: 'center', color: '#241616', shadow: false }));
    for (const [n, x, y, v] of [['近江', 196, 6, 0], ['伊勢', 285, 84, 1], ['大和', 226, 148, 0], ['山城', 8, 66, 1]]) { ctx.fillStyle = 'rgba(236,222,186,.72)'; ctx.fillRect(X(x - 5.2), Y(y - .8), (v ? 10.4 : 19.8) * s, (v ? 19.4 : 10) * s); [...n].forEach((c, i) => text(c, X(x + (v ? 0 : i * 9.4)), Y(y + (v ? i * 9.4 : 0)), { size: 7.6 * s, fam: 'b', align: 'center', color: 'rgba(60,40,30,.78)', shadow: false }));
      const L = { 近江: 'Ōmi', 伊勢: 'Ise', 大和: 'Yamato', 山城: 'Yamashiro' }[n], fs = Math.max(8.4, 6.6 * s); ctx.font = font(fs, 0, 1); const lw = ctx.measureText(L).width + 5, lx0 = Math.max(X(2.5), X(x + (v ? 0 : 4.7)) - lw / 2), ly0 = Y(y + (v ? 19 : 9)); ctx.fillStyle = 'rgba(236,222,186,.72)'; ctx.fillRect(lx0, ly0, lw, fs * 1.18); text(L, lx0 + lw / 2, ly0 + .2, { size: fs, italic: true, align: 'center', color: 'rgba(60,40,30,.9)', shadow: false }); }
    { const fs = Math.max(9, 7.4 * s); ctx.fillStyle = 'rgba(236,222,186,.94)'; ctx.fillRect(X(9), Y(52), 15 * s, fs * 1.3); text('Iga', X(16.5), Y(52) + .6, { size: fs, fam: 'm', align: 'center', color: '#8c2a20', shadow: false }); } ctx.restore(); }
  // roads: walked ones are ink, others wait
  for (const r of ROADS) { const a = IGA[r[0]], b = IGA[r[1]], walked = r[2] ? F(r[2]) : F('seen_' + r[0]) && F('seen_' + r[1]); if (!walked && (r[2] || !(F('seen_' + r[0]) || F('seen_' + r[1])))) continue; const sd = seeded(Math.round(a.x * 7 + b.y * 13)), mx = (a.x + b.x) / 2 + (sd() - .5) * 26, my = (a.y + b.y) / 2 + (sd() - .5) * 20; ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = walked ? (r[2] ? 'rgba(150,52,30,.80)' : 'rgba(44,28,22,.72)') : 'rgba(44,28,22,.26)'; ctx.lineWidth = (r[2] ? 1.1 : 1.7) * s; ctx.setLineDash(r[2] ? [.2 * s, 3 * s] : walked ? [] : [2.4 * s, 3.4 * s]); ctx.beginPath(); ctx.moveTo(X(a.x), Y(a.y + 5)); ctx.quadraticCurveTo(X(mx), Y(my + 4), X(b.x), Y(b.y + 5)); ctx.stroke(); ctx.restore(); }
  for (const id in IGA) {
    const q = IGA[id], seen = F('seen_' + id), gl = F('glimpsed_' + id); if (!seen && !gl) { if (!q.m) { const g = ctx.createRadialGradient(X(q.x), Y(q.y), 0, X(q.x), Y(q.y), 25 * s); g.addColorStop(0, 'rgba(232,220,192,.92)'); g.addColorStop(.55, 'rgba(232,220,192,.72)'); g.addColorStop(1, 'rgba(232,220,192,0)'); ctx.fillStyle = g; ctx.fillRect(X(q.x - 26), Y(q.y - 26), 52 * s, 52 * s); } continue; }
    const S = (q.m ? 24 : 40) * s, art = Skin.uiArt('v_' + id), on = o.sel === id; if (art) { ctx.save(); ctx.globalAlpha *= seen ? 1 : .42; ctx.drawImage(art, X(q.x) - S / 2, Y(q.y) - S * .56, S, S); ctx.restore(); }
    if (seen) { ctx.save(); const nm = q.n, fs = Math.max(8, 7.2 * s); ctx.font = font(fs, 0, 0, 'm'); const ww = ctx.measureText(nm).width; if (bg) { const ph = fs * 1.36, pw = ww + fs * 1.1, x0 = X(q.x) - pw / 2, y0 = Y(q.y) + S * .36 - fs * .14, r_ = ph / 2; ctx.beginPath(); ctx.moveTo(x0 + r_, y0); ctx.arcTo(x0 + pw, y0, x0 + pw, y0 + ph, r_); ctx.arcTo(x0 + pw, y0 + ph, x0, y0 + ph, r_); ctx.arcTo(x0, y0 + ph, x0, y0, r_); ctx.arcTo(x0, y0, x0 + pw, y0, r_); ctx.closePath(); ctx.fillStyle = on ? 'rgba(246,226,196,.97)' : 'rgba(240,227,194,.92)'; ctx.fill(); ctx.strokeStyle = on ? '#a3352a' : 'rgba(60,36,26,.62)'; ctx.lineWidth = (on ? .9 : .5) * s; ctx.stroke(); } text(nm, X(q.x), Y(q.y) + S * .36, { size: fs, fam: 'm', align: 'center', color: on ? '#9a2a1c' : '#2a1c1c', shadow: false }); if (complete(id)) { const cx = X(q.x) + ww / 2 + 9 * s, cy = Y(q.y) + S * .36 + fs * .6; inkSeal(null, cx, cy, 9 * s, '#a92e24'); uiCheck(cx, cy, 4.6 * s, '#f6ead0'); } ctx.restore(); }
    zones.push([id, X(q.x) - 17 * s, Y(q.y) - 19 * s, 34 * s, 38 * s]);
  }
  // pencil: circles as large as the person who told you could know
  for (const k of heard()) { const r = RUMOURS[k]; if (!r.at || r.done() || !igaPos(r.at[0])) continue; if (!known(r.at[0]) && r.at[0] !== 'otogi') continue; const q = igaPos(r.at[0]), on = G.flags.follow === k, i = heard().indexOf(k); ctx.save(); ctx.strokeStyle = on ? 'rgba(168,46,36,.95)' : 'rgba(60,56,66,.55)'; ctx.lineWidth = (on ? 1.2 : .8) * s; ctx.beginPath(); for (let a = 0; a <= 32; a++) { const v = a / 30 * 6.283, rr = (13 + (i % 3) * 1.6 + Math.sin(v * 3 + i) * .8) * s; const px = X(q.x) + Math.cos(v) * rr * 1.25, py = Y(q.y) + Math.sin(v) * rr; a ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); ctx.restore(); }
  for (const k in JIZO) { if (!F('prayed_' + k)) continue; const j = JIZO[k], q = IGA[j.map], dx = k === 'passTop' ? 13 : -15, dy = k === 'passTop' ? -9 : 9, cx = X(q.x + dx), cy = Y(q.y + dy); ctx.save(); ctx.fillStyle = '#4a4644'; ctx.beginPath(); ctx.arc(cx, cy - 2.6 * s, 1.9 * s, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(cx, cy + 1.6 * s, 2.5 * s, 3.4 * s, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#b8352a'; ctx.beginPath(); ctx.moveTo(cx - 2.3 * s, cy - .9 * s); ctx.lineTo(cx + 2.3 * s, cy - .9 * s); ctx.lineTo(cx, cy + 3 * s); ctx.fill(); if (o.travel) { const on = o.sel === k; ctx.strokeStyle = on ? '#b8352a' : 'rgba(40,24,18,.4)'; ctx.lineWidth = (on ? 1.2 : .7) * s; ctx.beginPath(); ctx.arc(cx, cy, (6 + (on ? Math.sin(t * 5) * .6 : 0)) * s, 0, 7); ctx.stroke(); zones.push(['j:' + k, cx - 8 * s, cy - 8 * s, 16 * s, 16 * s]); } ctx.restore(); }
  { const q = igaPos(G.mapId); if (q) { const px = X(q.x), py = Y(q.y) - 21 * s + Math.sin(t * 4) * 1.2; ctx.fillStyle = '#1c1214'; ctx.beginPath(); ctx.moveTo(px, py + 6.5 * s); ctx.lineTo(px - 4 * s, py - 1.5 * s); ctx.lineTo(px + 4 * s, py - 1.5 * s); ctx.fill(); ctx.fillStyle = '#d2402e'; ctx.beginPath(); ctx.moveTo(px, py + 5 * s); ctx.lineTo(px - 2.9 * s, py - .7 * s); ctx.lineTo(px + 2.9 * s, py - .7 * s); ctx.fill(); } }
  return zones;
}
/* the road the Jizō walk: from one statue you have prayed at to another */
const travelOk = () => !G.inFight && !(F('yukiAppear') && !F('yukiRevealed')) && !G.ents.some(e => !e.dead && inCombat(e));
class JizoRoad extends Puzzle {
  constructor(from) { super(null); this.from = from; this.L = Object.keys(JIZO).filter(k => F('prayed_' + k) && k !== from); this.fid = 'j:' + this.L[0]; this.armed = null; }
  tap(lx, ly) {
    if (this.t < .35) return; const z = this.zones.filter(z => z.id.startsWith('j:')).map(z => [z, Math.hypot(z.x + z.w / 2 - lx, z.y + z.h / 2 - ly)]).sort((a, b) => a[1] - b[1])[0];
    if (!z || z[1] > 19) { super.tap(lx, ly); return; } if (this.armed === z[0].id) { z[0].fn(); return; } this.fid = this.armed = z[0].id; Snd.sfx('inspect');
  }
  draw() {
    this.zones = []; ctx.save(); const w = Math.min(VW - 16, 452), h = w * 170 / 300, y = Math.max(8, (VH - h) / 2 - 6), x = (VW - w) / 2, k = easeOut(this.t / .3); ctx.globalAlpha = k; ctx.fillStyle = 'rgba(6,5,8,.66)'; ctx.fillRect(-OX, -OY, VW + 2 * OX, VH + 2 * OY); this.box = [x, y, w, h]; if (onTouch()) this.xy = [x + w - 7, y + 6];
    const sel = (this.fid || '').slice(2), Z = drawIga(x, y, w, h, { travel: 1, sel: onTouch() && !this.armed ? null : sel, t: this.t }); for (const [id, a, b, c, d] of Z) if (id.startsWith('j:') && id.slice(2) !== this.from) this.zone(id, a, b, c, d, () => { Snd.sfx('ok'); this.finish(id.slice(2)); }, { pad: 5 });
    const j = JIZO[sel], tp = onTouch(); if (j) { const s = tp && !this.armed ? 'Tap a statue to see where the road goes' : 'To ' + j.n + (clockOn() ? ', two hours' : '') + (tp ? '   ·   tap again to walk' : ''); ctx.font = font(12, 0, 0, 'm'); const ww = ctx.measureText(s).width; inkStroke('stroke', VW / 2 - ww / 2 - 26, VH - 30, ww + 70, 26, INK, .85); text(s, VW / 2, VH - 25, { size: 12, fam: 'm', align: 'center', color: '#f1e2bf' }); } this.hand(); ctx.restore();
  }
}
async function jizoTravel(from) {
  if (!travelOk()) { await say('Not now.'); return; } const to = await UI.push(new JizoRoad(from)); if (!to) return; const j = JIZO[to];
  if (!F('jizoRoad')) { setF('jizoRoad'); await think('Children are supposed to walk with him. I am nineteen. He does not seem to mind.'); }
  await fadeOut(.6); Snd.sfx('bell'); advance(j.map === G.mapId ? 2 : 1); await wait(.5); await loadMap(j.map, j.at[0], j.at[1], 'down'); G.busy = true; await fadeIn(.7); if (G.map.onEnter) await G.map.onEnter();
}
/* every Jizō: rest, walk, sit, write */
async function shrine() {
  const k = jizoHere(), first = !F('prayed_' + k);
  if (first) await say(G.mapId === 'pass' && k === 'pass' && F('yukiRevealed') ? 'A stone Jizō. Its bib is new: plum silk, torn along one edge.' : 'A stone Jizō, guardian of travelers and lost children. Someone has tied a fresh red bib around its neck.');
  if (k) setF('prayed_' + k); P.hp = maxHP(); P.ki = maxKi(); Snd.sfx('heal'); toast('HP and Ki fully restored', '#a0e0a0'); if (first) await say('You kneel and pray. A calm settles over you.');
  for (;;) {
    const many = Object.keys(JIZO).filter(q => F('prayed_' + q)).length > 1, o = ['Record your journey']; if (many) o.push('Walk the Jizō road'); if (clockOn() || talkAt(k)) o.push('Sit a while'); o.push('Go on'); const c = o[await ask(null, 'The stone face is worn almost smooth. It is still smiling.', o)];
    if (c === 'Record your journey') { saveGame(); toast('Your journey has been recorded.'); Snd.sfx('ok'); } else if (c === 'Walk the Jizō road') { await jizoTravel(k); return; } else if (c === 'Sit a while') { const q = talkAt(k); if (q) { await fireTalk(q); return; } await waitMenu('The wind goes round the statue and comes back.'); return; } else return;
  }
}

/* ---------------------------------------------------------------- called by the game */
/* before the people of a map are put in their places */
function worldEnter(m) {
  if (!m.room) { if (!G.sameMap && G.lastMap && G.lastMap !== m.id) advance(1); G.lastMap = m.id; }      // stepping indoors takes no time
  if (m.dark0 == null) m.dark0 = m.dark || 0; const k = skyNow(m.id); m.sky = m.room ? null : k; m.dark = m.room ? (k === 'night' ? .5 : .25) : k === 'night' ? Math.max(.62, m.dark0) : k === 'dusk' || k === 'dawn' ? Math.max(.22, m.dark0 * .8) : k === 'day' && m.id === 'village' ? .1 : m.dark0; m.parts0 = m.parts0 || m.parts; m.parts = m.parts0;
  if (m.before) m.before(); const part = k || 'day'; for (const n of m.npcs) if (n.at) { const q = n.at[part]; n.off = q === null; const [x, y, d, pose] = q || [n.x, n.y, n.dir0]; n.x0 = x; n.y0 = y; n.dir = d || n.dir0; n.dirN = d || n.dir0; if (n.pose0 === undefined) n.pose0 = n.pose || null; if (!n.poseIf) n.pose = q ? pose || null : n.pose0; }
  if (typeof placeEnter === 'function') placeEnter(m, part);
}
/* each new tile Ren stands on */
function worldTile(tx, ty) {
  const id = G.mapId; for (const k in G.map.chests || {}) { const f = 'cs_' + id + '_' + k.replace(',', '_'); if (F(f)) continue; const [x, y] = k.split(',').map(Number); if (Math.hypot(x - tx, y - ty) < 7) setF(f); }
  if (typeof placeTile === 'function') placeTile(id, tx, ty);
}
/* when the way forward has not been found for a while, Ren remembers what was said, and the wind helps without being asked */
const Nudge = { o: '', t: 0, n: 0, s: null, st: 0 };
const NUDGES = [
  [() => !F('looters'), 'village', 'Voices. Up the path, between the burned houses.'],
  [() => !F('gonbei'), 'village', 'Somebody coughed. East, past the well, where the old storehouse still stands.'],
  [() => !F('blade'), 'village', 'Our own house. The widest ruin, straight up from the gate. The shrine room was in the middle, where the smoke is thin and white.'],
  [() => F('blade') && !F('kuroJoined'), 'village', 'Gonbei said Kuro is under the storehouse. East, by the pond.'],
];
const WAYN = (dx, dy) => { const a = Math.round(Math.atan2(dy, dx) / (Math.PI / 4)); return ['east', 'south-east', 'south', 'south-west', 'west', 'north-west', 'north', 'north-east'][(a + 8) % 8]; };
function nudgeText() {
  for (const [c, m, t] of NUDGES) if (m === G.mapId && c()) return [t, m === 'village' && !F('kuroJoined') ? 38 : 60];
  if (!(SKY_MAPS[G.mapId] || G.mapId === 'grove')) return null; const q = leadPoint(); if (!q) return null; const dx = q[0] - G.pl.x, dy = q[1] - G.pl.y; if (Math.hypot(dx, dy) < 60) return null;
  return [objective().split(/(?<=\.) /)[0] + ' The wind goes ' + WAYN(dx, dy) + '.', 170];
}
function nudgeTick(dt) {
  const N = Nudge, o = objective() + G.mapId; if (N.s && (N.st += dt) > 9) N.s = null; if (N.o !== o) { N.o = o; N.t = 0; N.n = 0; N.s = null; } if (G.busy || G.inFight || UI.stack.length || OPT.wind === 2 || G.ents.some(e => !e.dead && inCombat(e))) return; N.t += dt;
  const q = N.t > 30 ? nudgeText() : null; if (!q || N.t < q[1] * (N.n ? 1.6 : 1)) return; N.t = 0; N.n++; N.s = q[0]; N.st = 0; Snd.sfx('suzu', { v: .3, pan: .1 }); Lead.cd = 0; Lead.t = 3; const l = leadPoint(); if (l) { const dx = l[0] - G.pl.x, dy = l[1] - G.pl.y, d = Math.hypot(dx, dy); if (d > 20) { Lead.d = [dx / d, dy / d]; Lead.on = 5; Lead.cd = 11; if (typeof Amb !== 'undefined' && Amb.gust) Amb.gust(); } }
}
/* the remembered line: small, at the bottom, in the way of nothing */
function drawNudge() { const N = Nudge; if (!N.s || G.busy || UI.stack.length || G.inFight) return; const a = clamp(Math.min(N.st * 1.6, (9 - N.st) * 1.4), 0, 1), L = wrap(N.s, 250, 11.5, false, true), y0 = VH - 22 - L.length * 15, w = Math.max(...L.map(l => (ctx.font = font(11.5, 0, 1), ctx.measureText(l).width))); ctx.save(); ctx.globalAlpha = a; inkStroke('stroke', VW / 2 - w / 2 - 30, y0 - 9, w + 86, L.length * 15 + 18, INK, .74, .2 + N.st * 1.4); L.forEach((l, i) => text(l, VW / 2, y0 + i * 15, { size: 11.5, italic: true, align: 'center', color: '#c8d6f4' })); ctx.restore(); }
/* a small light over what the story needs, seen from a distance, gone when the hand is on it */
function drawKeys() {
  if (G.busy || G.inFight || UI.stack.length || typeof R3 === 'undefined' || !R3.toScreen) return; const p = G.pl;
  for (const e of G.map.events || []) { if (!e.key || (e.cond && !e.cond()) || e.label === 'Look') continue; const x = (e.mx != null ? e.mx : e.x + (e.w || 1) / 2) * 16, y = (e.my != null ? e.my : e.y + .6) * 16, d = Math.hypot(x - p.x, y - p.y); if (d > 210 || d < 60 && interactTarget()) continue; const [sx, sy] = R3.toScreen(x, y, 1.75 + Math.sin(G.time * 2.2) * .07), a = clamp((210 - d) / 50, 0, 1); ctx.save(); ctx.globalAlpha = a; inkImg('wash', sx - 15, sy - 15, 30, 30, INK, .8); inkImg('enso', sx - 11, sy - 11, 22, 22, VERM2, .95); text('探', sx, sy - 7.6, { size: 11, fam: 'b', align: 'center', color: '#fff0d2' }); inkStroke('stroke2', sx - 19, sy + 10.4, 44, 12.6, INK, .8); text('Search', sx, sy + 11.6, { size: 9.5, align: 'center', color: BONE }); ctx.restore(); }
}
/* stand still, and something in the wood knows */
const Lead = { t: 0, on: 0, cd: 0, d: null, kd: null };
function worldTick(dt) {
  const p = G.pl, L = Lead; L.cd = Math.max(0, L.cd - dt); const still = !G.busy && !G.inFight && p.state === 'normal' && Math.hypot(p.vx, p.vy) < 3 && !UI.stack.length && !G.ents.some(e => !e.dead && inCombat(e)); L.t = still ? L.t + dt : 0;
  if (G.flags.artAsk && G.flags.artAsk.length && !G.busy && !G.inFight && !UI.stack.length && !G.ents.some(e => !e.dead && inCombat(e))) { const id = G.flags.artAsk.shift(), k = SKILLS[id]; run(async () => {
    Fresh.clear(id); if (P.active === id) { await say('A new art: ' + k.name + '. ' + k.desc + ' It costs ' + k.ki + ' Ki, and it is ready on ' + kn('tech') + '.'); return; }
    const c = await ask(null, 'A new art: ' + k.name + '. ' + k.desc + ' It costs ' + k.ki + ' Ki.', ['Keep it ready on ' + kn('tech'), 'Later, from the wheel']); if (c === 0) { P.active = id; Snd.sfx('equip'); } }); return; }
  if (G.flags.trainAsk && P.pts > 0 && !G.busy && !G.inFight && !UI.stack.length && !G.ents.some(e => !e.dead && inCombat(e))) { delete G.flags.trainAsk; run(async () => { const c = await ask(null, 'You have learned something from this. Training points are spent by hand, in the menu, under Training.', ['Spend them now', 'Later']); if (c === 0) await openMenu('train'); }); }
  if (L.on > 0) { L.on -= dt; if (L.on <= 0) L.d = null; }
  if (still && L.t > 2.6 && L.cd <= 0 && OPT.wind !== 2) {
    L.cd = 11; const q = SKY_MAPS[G.mapId] || G.mapId === 'grove' ? leadPoint() : null; if (q) { const dx = q[0] - p.x, dy = q[1] - p.y, l = Math.hypot(dx, dy); if (l > 20) { L.d = [dx / l, dy / l]; L.on = 5; if (typeof Amb !== 'undefined' && Amb.gust) Amb.gust(); if (!F('windSaid') && F('blade')) { setF('windSaid'); run(() => think("Father used to say: when you don't know, stop. Something in the wood always does.")); } } }
    const k = (G.party || []).find(c => c.kind === 'kuro' && !c.down), s = k && !G.digFound ? nearSecret(400) : null; if (s && Math.hypot(s[0] - p.x, s[1] - p.y) > 40) { const dx = s[0] - p.x, dy = s[1] - p.y, l = Math.hypot(dx, dy); L.kd = { x: p.x + dx / l * Math.min(62, l), y: p.y + dy / l * Math.min(62, l), t: 4.2, dx, dy }; Snd.sfx('sniff', { x: k.x, y: k.y }); }
  }
  nudgeTick(dt);
  if (L.kd && ((L.kd.t -= dt) <= 0 || !still)) L.kd = null; if (typeof placeTick === 'function') placeTick(dt);
}
