# KAGENUMA — Ashes of the Shinobi (影沼)

An offline story RPG set in Iga Province in 1581, the year Oda Nobunaga invaded.
**Play it:** install `dist/Kagenuma.apk` on Android (5.0+), or open `www/index.html` in any browser.
It needs no internet connection. All art, music and sound are generated in code, so there are no asset files.

## Story
The smoke reaches him before the news does.
Kagenuma Ren, nineteen, comes home from an errand his father invented to find the village burned by the Yatagarasu, the "three-legged crow" shinobi of Kuroda Gensai.
His parents are buried on the hill. His little brother Sota was carried off, and rumour says his head is on Kuroiwa's gate.
His sister Yuki's grave holds nothing but a name...

The v5 script is a full rewrite. It uses close, present-tense narration and Ren's inner voice (italic *thoughts*), keeps the subtext unsaid, and plants clues long before they pay off.
- Some clues go into the journal as you find them.
- Three turns are set up from Chapter I onward. Two choices near the end change how the epilogue plays out.

The route runs through five chapters and an epilogue: the burned village → Iga Forest → Ueno market town → Akame Falls → Kuroiwa fortress → Karasu-jō, the Crow Castle.

## What's new in v5
**HD-2D renderer (three.js / WebGL 2):**
- The game is still played from the classic 2D bird's-eye view, but the world is now real 3D under a fixed, slightly tilted camera:
  - extruded walls, roofs and trees
  - billboarded 16-bit sprites
  - dynamic shadow maps
  - point lights from torches and fires
- Post-processing:
  - bloom
  - tilt-shift depth of field
  - colour grading per area
  - vignette and film grain
  - a blurred, desaturated world behind the pause menu
- Effects:
  - animated water
  - GPU weather particles (rain, falling ash, petals, embers, fireflies)
  - fog
  - day/night lighting
- The quality setting (Low / Medium / High) adapts the game to the phone. You can switch back to the classic 2D renderer at any time.

**Strict 8-direction movement:** the analog input snaps to eight clean directions, with hysteresis so it doesn't jitter. A push-assist lines you up with stones and crates, so puzzles no longer fight the controls.

**Zelda-style pause screen:** seven animated tabs, switched with Q / E or the shoulder buttons.
- Items: a grid of skills, tools and consumables. Use an item there, or set it to T.
- Gear: compare stats before you equip.
- Relics.
- Training.
- Journal.
- Map: a live map showing chests, exits and your party.
- Setup: volume sliders, difficulty, text size, flashes, graphics and lens look, blood, screen shake, touch-control size and opacity.
- Works with both touch and keys.

**Dialogue:** pixel portraits and an animated name plate. Ren's thoughts are shown in their own style.

**Audio engine, rewritten:**
- 3D positional sound: HRTF panning on Medium/High quality. Waterfalls, rivers and fires are real sound sources in the world.
- Reverb for each area, built from procedural impulse responses (forest, canyon echoes, a cave with a 4-second tail, castle halls). It cross-fades as you move between areas.
- An adaptive score with calm, tension and combat layers. Stingers play when you're spotted, and a resolve cue plays when you get away.
- Strings and choir pads, physically modelled koto and shamisen, shakuhachi, taiko and temple bells.
- A mixer with ducking, a glue compressor and a limiter.
- The music goes muffled behind the pause menu, and a heartbeat plays at low health.

**Research-driven polish (v5.1):**
- Floating touch stick: it appears where your thumb lands and follows it if it drifts. Touch controls have adjustable size and opacity.
- Four difficulties, from Story (for the tale alone) to Hard.
- Optional large dialogue text and reduced flashing.
- Lens effects: Clean, Soft (the default) or Cinematic. This answers the common HD-2D complaint about too much bloom and blur.
- Stealth readability: guards make a soft "hm?" the moment they grow suspicious. A pale ghost marks where searching guards last saw you.
- Hit-stop tuned to typical action-game ranges, roughly 50–200 ms.

## Gameplay
- **Combat:**
  - A stamina bar limits attacks, rolls, running and guarding.
  - Guard, and **parry** just before a hit lands.
  - Break an enemy's posture for a **deathblow**.
  - Red 危 marks attacks that can't be blocked.
  - Combos, a charged spin, techniques and tools.
- **Stealth:**
  - Enemies have vision cones and an awareness meter.
  - They hear sounds and search for you.
  - They take double damage when unaware, triple from behind.
- **Enemy AI:**
  - Squads take turns attacking and flank you.
  - They block and dodge, flee when hurt, and call for help.
  - Bosses have attack patterns and an enraged phase.
- **Companions:**
  - **Kuro**, the family dog, joins in Chapter I. He pins enemies, marks hidden foes and digs up treasure.
  - **Tsubaki**, a masked kunoichi, joins in Chapter III. She fights, throws shuriken, heals you and keeps a secret.
- **Side content:** five side quests, puzzle dungeons, breakables and seven distinct swords.

**Controls:** keyboard, touch (floating stick on the left half, plus A/B/S/T/☸/忍 buttons) and gamepad.
- Keyboard:
  - Arrows/WASD: move.
  - Shift: run.
  - F: sneak.
  - Z: attack, talk or deathblow.
  - X: guard (hold), parry (tap just before a hit) or roll (tap plus a direction).
  - C: shuriken.
  - V: technique.
  - R, Q or E: technique wheel.
  - Esc / Tab: pause menu (Q / E switch tabs; **Quit to Title** is under Setup).

## Building
On Debian/Ubuntu (no Gradle or Android Studio needed):
```
sudo apt-get install aapt apksigner android-sdk-platform-23 dalvik-exchange zipalign default-jdk
android/build_apk.sh        # -> dist/Kagenuma.apk
```
The bundled three.js build (`www/vendor/three.bundle.js`) is rebuilt with `cd tools && npm install && node build-vendor.mjs`.
