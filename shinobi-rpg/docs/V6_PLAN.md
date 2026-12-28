# Kagenuma v6 — "true 3D" rebuild: working plan

Goal (user): graphics + animation at a level that impresses people who do this for a living. References: Shadow Tactics,
Ghost of Tsushima, Sekiro, AC Shadows (same Iga 1581 setting) + real photographs. Keep: story, bird's-eye view, strict 8-dir movement, English UI.

## Decisions
- Real PBR 3D in three.js/WebGL2. Bird's-eye 3/4 camera (pitch ~50deg, narrow FOV), dips lower + DOF for dialogue/cinematics.
- World scale: 10 map px = 1 m (tile 16 px = 1.6 m). Sim stays in px; speeds retuned to human values (jog 4.6 m/s, sprint 7.2, sneak 1.9).
- Actors get continuous facing `ang`; animation is skeletal, driven by sim state + time (anticipation / contact / recovery).
- Assets: ONLY CC0 (Poly Haven, ambientCG, Quaternius UAL1/2, MakeHuman, OpenGameArt CC0) + own Blender (bpy) models. List in CREDITS.md.
- Pipeline: tools/assets/*.py (bpy) -> glb + textures -> KTX2 -> www/assets. Renderer source in src3d/ -> esbuild -> www/js/r3d.js.
- APK: old signing key was lost with the old container -> new applicationId (com.kagenuma.shinobi3d), installs next to v5.1.
- WebView serves files over https://appassets.androidplatform.net style origin through shouldInterceptRequest (fetch/wasm work).

## Look per map
grove: moonlit cedar shrine, fireflies, lantern pools | cave: black wet rock, water glow | village: ashen dusk, embers, smoke
forest: late-autumn gold, sun shafts, momiji leaves | town: clear warm afternoon | pass: misty gorge, dark-green water, white falls
fortress: cold moon + torches | castle: candle-lit lacquer & tatami, crimson | spring: sakura morning

## Order
1 pipeline+textures 2 one hero + anims 3 terrain/veg/water 4 end-to-end rough on all 9 maps 5 polish loop 6 subagent critique 7 second pass 8 final + APK
