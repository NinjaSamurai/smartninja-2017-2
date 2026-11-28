# KAGENUMA — Ashes of the Shinobi (影沼)

An offline story RPG set in Iga Province in 1581, the year Oda Nobunaga invaded.
**Play it:** install `dist/Kagenuma.apk` on Android (5.0+), or open `www/index.html` in any browser.
It needs no internet connection. All art, music and sound are generated in code, so there are no asset files.

## Story
Kagenuma Ren, a 19-year-old shinobi, comes home to find his village burned by the Yatagarasu,
the "three-legged crow" shinobi led by his father's former student, Kuroda Gensai.
His parents are dead. His little brother Sota was carried off, and rumor says he was executed.
His sister Yuki is believed to have died in the fire...

Five chapters and an epilogue, played as a real-time action RPG: the burned village → Iga Forest → Ueno market town → Akame Falls → Kuroiwa fortress → Karasu-jō, the Crow Castle.

## Features
**Engine:**
- Fixed 60 Hz simulation with momentum-based movement: you walk, run or sneak, and accelerate and slow down instead of starting and stopping instantly.
- Circle collision that slides you smoothly around corners and along walls.
- Characters push each other apart instead of overlapping.

**Combat:**
- A stamina bar limits attacks, rolls, running and guarding.
- Hold guard to block; press it just before a hit lands to **parry**.
- Enemies have a **posture** bar. Break it, or catch an unaware enemy from behind, and you can finish them with a **deathblow** or **assassination**.
- Red 危 marks attacks that can't be blocked.
- Combos alternate swing directions, and holding then releasing attack does a charged spin.

**Stealth:**
- Enemies have vision cones that see less in darkness, so torches matter at night.
- A "?" awareness meter fills before they fully notice you.
- They hear footsteps, fights, broken pots and bombs, and investigate sounds and search for you.

**Enemy AI:**
- They patrol, and squads take turns attacking: two engage while the rest circle and flank.
- They block and dodge your swings, flee when badly wounded, and whistle for help.
- Bosses have attack patterns and an enraged phase at half health.

**Companions:**
- **Kuro:** the family's dog, from Chapter I. He pins enemies, growls to mark foes you haven't spotted, and digs up buried treasure.
- **Tsubaki:** a masked kunoichi, from Chapter III. She fights, throws shuriken and heals you, and she's hiding a secret.

**Story:** five chapters plus an epilogue, including a memory dream, an ambush in Ueno, a campfire night, prisoners in Kuroiwa, and an unmasking at Crow Castle. There are also five side quests, puzzle dungeons, breakables and seven distinct swords.

**Graphics:**
- 16-bit sprites with run, guard, crouch, kneel and fall animations.
- Shadows cast by the sun by day and by nearby torches at night.
- Reflections in water, and rain with splashes and thunder.
- Footprints, blood and scorch marks left on the ground (blood can be turned off).
- Wind sway, clouds, light shafts and a color grade for each area.

**Audio:** all of it is synthesized live:
- Koto and shamisen use physically modelled plucked strings; there's also a breathy shakuhachi flute, taiko drums and temple bells.
- Music gains drums and shamisen when enemies are on your trail.
- Ambient soundscapes for each area, stereo-positioned effects, footsteps for each surface, and echo in caves and the castle.

**Controls:** keyboard, touch (analog stick plus A/B/S/T/☸/忍 buttons) and gamepad.
- Keyboard: arrows/WASD to move · Shift to run · F to sneak · Z attack/talk/deathblow · X to guard (hold), parry (tap just before a hit) or roll (tap plus a direction) · C shuriken · V technique · Q technique wheel · Esc menu (including **Quit to Title**).

## Building the APK
On Debian/Ubuntu (no Gradle or Android Studio needed):
```
sudo apt-get install aapt apksigner android-sdk-platform-23 dalvik-exchange zipalign default-jdk
android/build_apk.sh        # -> dist/Kagenuma.apk
```
