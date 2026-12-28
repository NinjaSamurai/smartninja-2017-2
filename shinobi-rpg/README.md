# KAGENUMA — Ashes of the Shinobi (影沼)

An offline story RPG set in Iga Province in 1580, the year before Oda Nobunaga's armies came.

**Play it on Android:** install `dist/Kagenuma3D.apk` (Android 5.0 or newer, about 93 MB). It asks for no permissions and needs no internet.
It updates versions 6.0 to 8.0 in place and keeps its saves. Version 5.1 (`dist/Kagenuma.apk`) is a separate app, so saves from it are not carried over.

**Play it in a browser:** browsers do not let a page opened from disk load its own files, so start a small local server:
```
cd www && python3 -m http.server 8000      # then open http://localhost:8000
```
WebGL 2 is required. Any phone or computer from about the last seven years has it.

## Story
The smoke reaches him before the news does.
Kagenuma Ren, nineteen, comes home from an errand to find the village burned by the Yatagarasu, the "three-legged crow" shinobi of Kuroda Gensai.
His parents are buried on the hill. His little brother Sota was carried off, and rumour says his head is on Kuroiwa's gate.
His sister Yuki's grave holds nothing but a name...

Five chapters and an epilogue: the burned village → Iga Forest → Ueno market town → Akame Falls → Kuroiwa fortress → Karasu-jō, the Crow Castle.
Two choices near the end change how the epilogue plays out.

## What is new in version 9
- **A reason to come back to Ueno.** After Kuroiwa falls an ox cart goes down to the town. The closed apothecary is open, and what he can make for Sota changes how the last chapter ends. It is an invitation, not a gate: the road up to the Crow Castle stays open.
- **Money has a use:** the smith can set any blade to Ren's hand and line any coat with mail, in two steps each.
- **Left undone:** the journal keeps one line for every place that still hides something. Whoever stays in one spot for a while after the fighting is over may see a small light there, once in a while.
- **Try again** right after a lost boss fight. Conversations that have been read once can be skipped, choices never are.
- **The difficulty is asked at the start** and can be changed at any time. Up to Normal, Ren turns towards the nearest enemy when he strikes. Hard leaves the aiming to you.
- **The wheel of arts** tells first and chooses second: one touch names an art and says what it does, the next one keeps it ready.
- **The title remembers** a completed journey and how it ended.
- Items that did nothing useful are gone, and some two dozen smaller faults in menus, saves and side quests are fixed.

## What is new in version 8
- **All sound rebuilt from recordings.** Version 7 still made its sound in code. Now swords, steps, animals, weather, rooms and every instrument are recordings (all public domain, listed in `SOUND_CREDITS.md`). The score is new: flute, biwa, shamisen, koto, low strings and drums.
- **Sound follows the place:** eleven kinds of ground under the feet, soft and hard; its own air for every map and every room, by day and by night; echo by the size of the space; a fight, a conversation or a menu pushes the rest back.
- **Open doors:** nine houses in the village and in Ueno can be entered, with people inside who have something to say.
- **Shops:** the first touch only selects and describes, the second asks, and nothing is bought without a yes.
- **Training points** announce themselves quietly while there are any, and every attribute has its own plus button.
- **Ruins** are easier to search, are marked, and after a while give a hint.
- **High quality in the forest** costs less again: the picture is drawn a little smaller and rebuilt over several frames.

## What is new in version 7
- **Faster picture:** the ground, the shadows of still things and the far trees are drawn once and reused. On the test machine a High frame now costs about a third of what it did in version 6.
- **New faces, hands and clothes** for the whole cast, with expressions that follow the words, blinking and eye movement. The scarf is a real cloth simulation that stays outside the body.
- **Calmer leaves and grass:** treetops move as one mass and hold still between frames.
- **A more open world:** a new valley with the Otogi pass road, roadside encounters, lookouts with a painted map of Iga, a stone Jizō road for quick travel, day and night, places you find by looking instead of by markers.
- **Riddles from the period:** the five-coloured rice, a cipher board, cat's-eye time-keeping, coins on a balance, a trail of folded papers.
- **The year 1580** in houses, clothes, coins, letters and food; short notes in the journal explain the true customs behind them.
- **Buttons with words:** the touch buttons say what they do, and the large one changes when something can be used.

## What is new in version 6
The whole picture was thrown out and rebuilt. Rules, story, maps, sound and music carry on from version 5.

- **A real 3D world** seen from the same bird's-eye view: physically based materials, one sun or moon with soft shadows, light shafts, wet stone, fog that hangs in the valleys.
- **Living nature:** wind that moves through grass, leaves, banners and clothes as one gust; needles, maple and bamboo built from leaf cards; streams with depth, foam and current; a waterfall.
- **Period architecture:** farmhouses with thatch, town houses with tiled and stone-weighted board roofs, a shrine, a fortress with plastered walls, a castle hall with painted screens.
- **Animated characters:** skinned bodies with cloth, hair, armour and weapons, turning and blending between movements; every named sword has its own model.
- **Film cameras in conversations:** over-the-shoulder shots and their reverses, focus on the speaker, and an establishing shot the first time you reach a place.
- **Ink and paper interface:** brush strokes, washi paper, ink portraits of all characters, a hand-drawn style map.

## Gameplay
- **Movement** in eight clean directions, with a push assist that lines you up with stones and crates.
- **Combat:** a stamina bar limits attacks, rolls, running and guarding. Guard, or **parry** just before a hit lands. Break an enemy's posture for a **deathblow**. A red 危 marks attacks that cannot be blocked.
- **Stealth:** enemies see, hear, grow suspicious and search. They take double damage when unaware, triple from behind. Tall grass hides you.
- **Enemies** take turns, flank, block, dodge, flee when hurt and call for help. Bosses have patterns and an enraged phase.
- **Companions:** Kuro, the family dog, and Tsubaki, a masked kunoichi who keeps a secret.
- **Side content:** five side quests, puzzle places, breakables, buried treasure, seven swords, armour, charms, techniques, skill training.
- Four difficulties, from Story to Hard. Large dialogue text, reduced flashes and blood can be set under Setup.

**Controls:** touch (floating stick on the left, buttons on the right), keyboard or gamepad.

| Key | Action |
|---|---|
| Arrows / WASD | move |
| Shift | run |
| F | sneak |
| Z | attack, talk, deathblow |
| X | guard (hold), parry (tap just before a hit), roll (tap with a direction) |
| C | throw shuriken |
| V | technique |
| R, Q or E | technique wheel |
| Esc / Tab | pause menu (Q / E change the page; *Quit to Title* is under Setup) |

Graphics (Low, Medium, High, Ultra) and lens look are under Setup. On touch devices the game starts on Medium and lowers the resolution by itself if the phone cannot keep up.

## Building
```
cd tools && npm install && node build3d.mjs        # src3d/ -> www/js/r3d.js
sudo apt-get install aapt apksigner android-sdk-platform-23 dalvik-exchange zipalign default-jdk-headless
android/build_apk.sh                                # -> dist/Kagenuma3D.apk
```
No Gradle or Android Studio is needed. The first build creates a signing key (`android/kagenuma3d.keystore`, not in git). Keep it: only an APK signed with the same key can update an installed one.

`tools/snd` holds the Python scripts that put the sounds and the music together (`sfx.py`, `beds.py`, `inst.py`, `score.py`, `pack.py`); `node tools/snd/check.mjs` checks that every sound the game asks for is there.

`tools/assets` holds the Python scripts that built the models, textures, maps and portraits. They need the downloaded sources listed in `CREDITS.md`, which are not in this repository.
