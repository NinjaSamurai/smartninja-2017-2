"""Every short sound in the game, built from recordings. A recipe returns a list of takes; the number after its name is its level against a sword clash (0 dB)."""
from lib import *
R = {}
def snd(name, rel, sr=48, kbps=72):
    def d(f): R[name] = (f, rel, sr, kbps); return f
    return d
rnd = np.random.default_rng(7)
MED = 'ZUU8/medieval-sound-effects-weapon-impacts/medieval_sfx_weapon_on_weapon_'; TEX = 'ZUU8/medieval-sound-effects-weapon-textures/medieval_sfx_textures_'
WA = 'ZUU11/fantasy-weapons-and-apparel-sfx-library/weapons-apparel/sfx/'; ACC = 'ZUU11/fantasy-accessory-sfx-library/accessory/sfx/'; KF = 'ET58/kenney/Audio/Foley Sounds/Audio/'; KR = 'ET58/kenney/Audio/RPG Audio/Audio/'
CD = 'CDDA/sound/CC-Sounds/'; MO = 'MOLEN/content/sounds/audio/'; SE = 'seseragi/v2/'; WOOSH = 'LAV/Micro Pack - Organic Wooshes/'; NG = 'npm_game-sound-effects/package/public/sounds/freesound/'; MA = 'npm_com.mavrodiev.asset-library/package/Sounds/'
TOWEL = 'ZUU12/40-wet-towel-clubpoundhitattack-sounds/wet_towel_on_body/wet_towel_on_body/wet_towel_on_body-%02d.flac'; FLOOR = 'ZUU12/12-wet-towel-hittingfallingpunching-floor-sounds/wet_towel_on_floor/wet_towel_on_floor/wet_towel_on_floor-%02d.flac'
BAM = 'ZUU12/swish-bamboo-stick-weapon-swhoshes/swoshes/swosh-%02d.flac'; ADV = 'ZUU9/voice-clip-pack-male-adventurer-rpg/RPG Male Adventurer/RPG Male Adventurer/'; YELL = 'ZUU11/male-gruntyelling-sounds/yelling sounds/yelling sounds/'
FEM = 'ZUU10/female-rpg-voice-starter-pack/RPG Voice Starter Pack/RPG Voice Starter Pack/Type %d/%s.wav'; DEEP = 'ZUU8/deep-bone-crackbreak-sfx/deep_breaks/Deep Break %d.wav'; WET = 'ZUU8/fleshy-bone-breaksnap-sfx/wet_breaks/Wet Break %d.wav'
BD = 'VSCO2/VSCO 1 Percussion/drums/bass/'; GI = 'VSCO2/VSCO 1 Percussion/drums/other/ethnic/giant/'; RUST = 'ZUU12/20-rustles-dry-leaves/qubodup-rustle/rustle/rustle%02d.flac'; BFH = 'LAV/75-cc0-breaking-falling-hit-sfx/bfh1_'; WM = 'LAV/100-CC0-wood-metal-SFX/'


def c(p, thr=-45, **k): return trim(load(p, **k), thr)          # one clean take
def at(x): return x[max(0, onset(x) - 48):]                    # cut to the attack
def few(x, s, r=.03): return fade(x[:int(s * SR)], .0005, r)
def j(st=.7): return rnd.uniform(-st, st)
def fast(x, ms=4): n = int(ms * SR / 1000); return np.sqrt(np.convolve(x ** 2, np.ones(n) / n, 'same')) + 1e-9
def solo(x, t60, hold=.03):
    """one blow stays one blow: nothing after the first stroke may be louder than its own decay"""
    e = fast(x); t = np.arange(len(x)) / SR; p = e[: int(hold * SR)].max(); cap = p * 10 ** (-3 * np.maximum(0, t - hold) / t60); g = np.minimum(1, cap / e); n = int(.003 * SR); return x * np.convolve(np.pad(g, n, 'edge'), np.hanning(2 * n + 1) / n, 'same')[n:-n]
def crest(x, t, ln, a=.02, b=.1): k = int(env(x).argmax() - t * SR); x = x[k:] if k > 0 else np.concatenate([np.zeros(-k), x]); return fade(x[: int(ln * SR)], a, b)   # the loudest moment comes after t seconds
def hum(x): return peq(hp(x, 90), 3200, 2, .8)


# ---------- blades ----------
@snd('swing', -8)
def _():
    K = takes(TEX + '1_of_2/Katana Swing.wav', -20, 8); S = takes(TEX + '2_of_2/Sabre Swing.wav', -16, 14)
    out = []
    for i in range(8):
        a = few(norm(hp(K[i % len(K)], 220, 3)), .34, .1); b = few(norm(hp(S[i + 4], 700, 2)), .3, .1); w = norm(hp(c(BAM % (3 + i * 3), -36), 350, 2)); w = few(w, .3, .1)
        pa, pb, pw = (env(x).argmax() / SR for x in (a, b, w)); m = max(pa, pb, pw); y = mix((a, -5, m - pa), (b, -9, m - pb), (pitch(w, j(1)), 0, m - pw)); y = shelf(peq(hp(y, 260), 2100, 6, .7), 7500, -2); out.append(crest(y, .06, .3, .025, .1))
    return out

@snd('swingHeavy', -5)
def _():
    K = takes(TEX + '2_of_2/Axe Swing.wav', -18, 6); out = []
    for i in range(6):
        a = norm(hp(K[i % len(K)], 130, 3)); w = norm(hp(pitch(c(BAM % (5 + i * 6), -40), -4 + j()), 180, 2)); g = few(norm(hp(c(KR + f'cloth{1 + i % 4}.ogg'), 300)), .3)
        pa, pw = env(a).argmax() / SR, env(w).argmax() / SR; m = max(pa, pw); y = peq(mix((few(a[max(0, int((pa - .2) * SR)):], .45, .15), -5, max(0, .2 - pa) if pa < .2 else 0), (few(w[max(0, int((pw - .2) * SR)):], .42, .15), 0, .2 - min(pw, .2)), (few(norm(bp(c(BAM % (9 + i * 5), -36), 800, 2600)), .34, .15), 1, .05), (g, -13, .1)), 1300, 5, .7); out.append(crest(y, .09, .44, .035, .16))
    return out

@snd('slash', -3)
def _():
    S = takes(TEX + '2_of_2/Katana Draw Fast.wav', -12, 4); out = []
    for i in range(4):
        d = norm(hp(S[i % len(S)], 500)); d = few(d, .5, .2); w = norm(hp(c(BAM % (2 + i * 7), -40), 400)); r = norm(hp(at(c(WA + f'sword-knife-clash-{(4, 9, 17, 11)[i]:02d}.wav')), 2500)); cl = few(norm(hp(c(CD + 'melee_hit_flesh/small_cutting/small_cutting_flesh_2.ogg'), 700)), .2)
        out.append(fade(mix((d, -3, 0), (few(pitch(w, 1.5), .4, .15), -2, .03), (cl, -10, .12), (decay(r, .8)[: int(.6 * SR)], -11, .08)), .004, .2)[: int(.75 * SR)])
    return out

def blades(n, off=0):
    T = takes(MED + '1_of_2/Norse Sword Katana Blade on Blade.wav', -12, 12) + takes(MED + '1_of_2/Sabre Katana Blade on Blade.wav', -12, 10) + takes(MED + '2_of_2/Spear Katana Blade on Blade.wav', -14, 6); T = [few(norm(at(hp(x, 180))), .6, .15) for x in T]
    T = [T[i] for i in rnd.permutation(len(T))]; return T[off:off + n]

@snd('clash', 0)
def _():
    B = blades(8); SC = takes(TEX + '2_of_2/Sabre Sheath Fast.wav', -14, 8); out = []
    for i, b in enumerate(B):
        s = norm(bp(SC[i % len(SC)], 700, 4500)); ring = decay(norm(bp(at(c(WA + f'sword-knife-clash-{(5, 7, 10, 11, 6, 17, 9, 4)[i]:02d}.wav', -60)), 900, 5000)), .8)[:int(.6 * SR)]; wood = few(norm(lp(at(c(BFH + f'wood_hit_{(1, 3)[i % 2]:02d}.ogg')), 900)), .12)
        y = mix((solo(shelf(peq(b, 1500, 5, .7), 4500, -9), .45), 0), (few(s, .2, .14), -7, .008), (pitch(ring, -3 + j()), -10, .001), (wood, -7)); out.append(fade(solo(lp(y, 9000), .9, .03), .0005, .22))
    return out
def _():
    B = blades(8); SC = takes(TEX + '2_of_2/Sabre Sheath Fast.wav', -14, 8); out = []
    for i, b in enumerate(B):
        s = norm(hp(SC[i % len(SC)], 900)); ring = decay(norm(hp(at(c(WA + f'sword-knife-clash-{(5, 7, 10, 11, 6, 17, 9, 4)[i]:02d}.wav', -60)), 1200)), 1.1)[:int(.8 * SR)]; wood = few(norm(lp(at(c(BFH + f'wood_hit_{1 + i % 3:02d}.ogg')), 900)), .15)
        out.append(fade(mix((peq(b, 1700, 3), 0), (few(s, .22, .15), -13, .012), (pitch(ring, -2 + j()), -5, .001), (wood, -8)), .0005, .25))
    return out

@snd('block', -5)
def _():
    T = takes(MED + '1_of_2/Axe Spear Haft on Haft.wav', -10, 4) + takes(MED + '1_of_2/Axe Katana Haft on Blade.wav', -8, 4); out = []
    for i, x in enumerate(T[:7]):
        x = few(norm(at(hp(x, 120))), .22, .1); x = solo(lp(x, 3400, 2), .16, .02); w = solo(few(norm(lp(at(c(BFH + f'wood_hit_{(1, 3)[i % 2]:02d}.ogg')), 1900)), .16, .08), .2, .015); l = few(norm(at(c(KR + 'dropLeather.ogg'))), .12, .08); kn = few(norm(bp(at(c(WM + f'wood_slam_{1 + i % 3:02d}.ogg')), 500, 2400)), .07, .05)
        out.append(solo(peq(mix((x, 0), (pitch(w, j(1.5)), -2), (kn, -7), (l, -13, .01)), 900, 4, .8), .3, .025))
    return out
def _():
    T = takes(MED + '1_of_2/Axe Spear Haft on Haft.wav', -10, 4) + takes(MED + '1_of_2/Axe Katana Haft on Blade.wav', -8, 4); out = []
    for i, x in enumerate(T[:7]):
        x = few(norm(at(hp(x, 120))), .3, .12); x = lp(x, 3000, 2); w = few(norm(lp(at(c(BFH + f'wood_hit_{1 + i % 3:02d}.ogg')), 1500)), .18, .08); l = few(norm(at(c(KR + 'dropLeather.ogg'))), .2, .1)
        out.append(peq(mix((x, 0), (pitch(w, j(1.5)), -3), (l, -11, .01)), 900, 4, .8))
    return out

@snd('parry', 3, kbps=96)
def _():
    B = blades(6, 8); out = []
    for i, b in enumerate(B):
        k = (4, 9, 17, 6, 11, 7)[i]; x = at(c(WA + f'sword-knife-clash-{k:02d}.wav', -60)); r = solo(norm(hp(x, 2200, 3)), 2.6, .012); st = (-1, 0, 1, 0, 2, 1)[i] * .5; r = pitch(r, st); r2 = pitch(r, -4.98); b = solo(b, .16, .01)   # the blade and its fourth below
        long = fade(warp(r[int(.03 * SR):], .5), .02, .3); long = decay(hp(long, 1700), 3.2)[: int(1.4 * SR)]; tick = few(hp(b, 2500), .03, .02); body = solo(few(norm(bp(b, 420, 2000)), .12, .08), .16, .01); low = decay(norm(bp(pitch(solo(norm(hp(x, 700)), 1.4, .012), -12), 650, 2300)), .7)[: int(.7 * SR)]   # the weight behind the ring
        y = mix((tick, 1), (b, -4), (body, -1), (fade(low, .0005, .3), -4), (decay(r, 2.6)[: int(1.4 * SR)], 0, .001), (decay(r2, 1.8)[: int(1.3 * SR)], -8, .002), (long, -3, .015)); out.append(fade(peq(y, 3400, 2, .7), .0005, .6))
    return out
def _():
    B = blades(6, 8); out = []
    for i, b in enumerate(B):
        k = (4, 9, 17, 6, 11, 7)[i]; x = at(c(WA + f'sword-knife-clash-{k:02d}.wav', -60)); r = norm(hp(x, 2200, 3)); st = (-1, 0, 1, 0, 2, 1)[i] * .5; r = pitch(r, st); r2 = pitch(r, -4.98)   # the blade and its fourth below
        long = fade(warp(r[int(.03 * SR):], .5), .02, .3); long = decay(hp(long, 1700), 3.2)[: int(1.4 * SR)]; tick = few(hp(b, 2500), .03, .02); body = few(norm(lp(hp(b, 250), 1500)), .16, .1)
        y = mix((tick, 2), (b, -3), (body, -7), (decay(r, 2.6)[: int(1.4 * SR)], 0, .001), (decay(r2, 1.8)[: int(1.3 * SR)], -8, .002), (long, -3, .015)); out.append(fade(peq(y, 3600, 3, .7), .0005, .6))
    return out

# ---------- bodies ----------
def flesh(i):
    P = ['small_cutting/small_cutting_flesh_2', 'small_stabbing/small_stabbing_flesh_1', 'small_stabbing/small_stabbing_flesh_4', 'small_bash/small_bash_flesh_3', 'small_bash/small_bash_flesh_4', 'default/unarmed_hit_flesh_4', 'default/unarmed_hit_flesh_3', 'big_stabbing/big_stabbing_flesh_2']
    x = norm(hp(c(CD + 'melee_hit_flesh/' + P[i % 8] + '.ogg'), 140)); return solo(few(norm(x[max(0, onset(x, .6) - 72):]), .3, .1), .4, .02)

@snd('hit', -2)
def _():
    B = blades(8, 3); return [fade(mix((few(hp(B[i], 3000), .035, .025), -13), (pitch(flesh(i), j(1.2)), 0), (few(norm(hp(at(c(TOWEL % (1 + i * 4))), 110)), .26, .12), -2, .004), (few(norm(hp(at(c(WET % (1 + i))), 900)), .16, .08), -12, .012)), .0005, .1) for i in range(8)]

@snd('hitArmor', -2)
def _():
    return [solo(fade(mix((solo(few(norm(at(c(KF + f'Plating/platesHit{1 + i}.ogg'))), .4, .2), .5, .02), 0), (few(norm(hp(at(c(TOWEL % (3 + i * 5))), 110)), .25, .1), -2, .003), (few(norm(lp(at(c(BFH + f'wood_hit_{(1, 3)[i % 2]:02d}.ogg')), 1800)), .12, .06), -5), (few(norm(bp(at(c(KF + f'Plating/platesHit{1 + (i + 2) % 6}.ogg')), 900, 3000)), .1, .06), -7, .004)), .0005, .15), .6, .03) for i in range(6)]
def _():
    return [fade(mix((few(norm(at(c(KF + f'Plating/platesHit{1 + i}.ogg'))), .4, .2), 0), (few(norm(hp(at(c(TOWEL % (3 + i * 5))), 110)), .25, .1), -2, .003), (few(norm(at(c(KR + f'beltHandle{1 + i % 2}.ogg'))), .25), -14, .05), (few(norm(lp(at(c(BFH + f'wood_hit_{1 + i % 3:02d}.ogg')), 1800)), .15), -5)), .0005, .15) for i in range(6)]

@snd('crit', 2)
def _():
    B = blades(5, 11); return [fade(mix((few(hp(B[i], 1800), .12, .1), -8), (flesh(i + 1), 1), (few(norm(hp(at(c(TOWEL % (2 + i * 6))), 80)), .3, .12), -1, .004), (few(norm(hp(at(c(DEEP % (1 + i))), 100)), .55, .2), -5, .018), (few(norm(lp(at(c(BD + 'bdrum_muted_ff_1.wav')), 500)), .4, .25), -5, .0)), .0005, .15) for i in range(5)]

@snd('deathblow', 4, kbps=80)
def _():
    D = takes(TEX + '2_of_2/Katana Draw Fast.wav', -12, 4); out = []   # the cut, then what it did
    for i in range(4):
        d = norm(hp(D[i % len(D)], 900)); d = d[max(0, onset(d, .55) - 96):]; cut = solo(few(d, .3, .2), .5, .02); air = crest(norm(bp(c(BAM % (6 + i * 6), -38), 600, 5000)), .012, .22, .002, .14); rip = few(norm(hp(at(c(f'LAV/Micro Pack - CaptSubtle - Melon/Rip and Tear {1 + i % 2}.wav')), 300)), .45, .25); st = few(norm(at(c(CD + f'melee_hit_flesh/big_stabbing/big_stabbing_flesh_{1 + i % 3}.ogg'))), .5, .2)
        out.append(fade(mix((cut, 1, 0), (air, -3, 0), (st, 0, .03), (rip, -2, .05), (few(norm(at(c(DEEP % (5 + i)))), .6, .2), -6, .055), (few(norm(at(lp(load(BD + 'bdrum_f_1.wav'), 700))), .8, .6), -8, .03), (few(norm(hp(at(c(KR + f'cloth{1 + i}.ogg')), 200)), .5, .2), -12, .5)), .0005, .3))
    return out
def _():
    D = takes(TEX + '2_of_2/Katana Draw Fast.wav', -12, 4); out = []
    for i in range(4):
        cut = few(norm(hp(D[i % len(D)], 700)), .35, .2); rip = few(norm(hp(at(c(f'LAV/Micro Pack - CaptSubtle - Melon/Rip and Tear {1 + i % 2}.wav')), 200)), .45, .25); st = few(norm(at(c(CD + f'melee_hit_flesh/big_stabbing/big_stabbing_flesh_{1 + i % 3}.ogg'))), .5, .2)
        out.append(fade(mix((cut, -5, 0), (st, 0, .1), (rip, -7, .12), (few(norm(at(c(DEEP % (5 + i)))), .6, .2), -5, .13), (few(norm(at(lp(load(BD + 'bdrum_f_1.wav'), 700))), .9, .6), -3, .1), (few(norm(hp(at(c(KR + f'cloth{1 + i}.ogg')), 200)), .5, .2), -12, .5)), .003, .3))
    return out

def vox(p, st=0, f=100): return hum(pitch(gate(trim(hp(load(p), f), -38, .01, .06), -36), st))
@snd('hurt', 0)
def _():
    V = ['hurt0', 'hurt1', 'hurt2', 'jump0', 'attack2', 'hurt0']; return [fade(mix((few(norm(at(c(f'ZUU11/punch/qubodupPunch/qubodupPunch/qubodupPunch{1 + i % 5:02d}.flac'))), .22, .1), -1), (few(norm(hp(at(c(TOWEL % (7 + i * 5))), 110)), .25, .12), -2), (norm(few(vox(ADV + V[i] + '.wav', (-.8, -.6, -.9, -.4, -1.2, .3)[i]), .5, .2)), -3, .03)), .0005, .1) for i in range(6)]

@snd('grunt', -8)
def _(): return [norm(few(vox(YELL + f + '.wav', s), .5, .15)) for f, s in (('2yell1', 0), ('3grunt1', 0), ('3grunt2', 0), ('3grunt3', -1), ('2yell10', -.5), ('1yell1', 0), ('1yell10', -1.5), ('3grunt4', 0))] + [norm(few(vox(f'ZUU12/15-vocal-male-strainhurtpainjump-sounds/slightscreams/slightscream-{k:02d}.flac', -1), .5, .15)) for k in (1, 3)]

@snd('gruntF', -8)
def _(): return [norm(vox(FEM % (t, n), s)) for t, n, s in ((1, 'damaged1', 0), (2, 'damaged2', 0), (3, 'damaged1', 0), (2, 'damaged3', 0))]

@snd('effort', -10)
def _(): return [norm(few(vox(ADV + n + '.wav', s), .5, .15)) for n, s in (('attack0', -.7), ('attack2', -.5), ('jump0', -.6), ('jump1', 0))]

@snd('effortF', -11)
def _(): return [norm(vox(FEM % (t, n), 0)) for t, n in ((2, 'attack1'), (2, 'attack2'), (2, 'attack3'), (2, 'jump1'))]

@snd('die', -6)
def _():
    T = takes('ZUU11/grunts-male-death-and-pain/death pain grunts.wav', -22, 9); return [norm(few(hum(gate(hp(x, 100), -36)), 1.1, .5)) for x in T[1:7]] + [norm(few(vox(ADV + 'death1.wav', -1), 1.3, .5))]

@snd('dieF', -6)
def _():
    T = takes('ZUU8/female-hurt-grunts-groans/female_hurt_grunts_groans_1.ogg', -24, 7); return [norm(few(hum(gate(hp(x, 140), -40)), 1., .4)) for x in T[:3]]

@snd('thud', -7)
def _():
    return [solo(fade(mix((few(norm(at(c(WA + f'boots-leather-jump-{1 + i % 3:02d}.wav'))), .4, .2), -4), (few(norm(at(c(FLOOR % (1 + i * 2)))), .4, .2), 0, .01), (few(norm(at(c('ZUU11/jump-landing-sound/jumpland.wav'))), .35, .2), -5, .02), (few(norm(hp(c(KR + f'cloth{1 + i % 4}.ogg'), 200)), .4, .2), -10, .06), (few(norm(bp(at(c(FLOOR % (2 + i * 2))), 350, 1600)), .14, .08), -5, .004)), .001, .15), .7, .04) for i in range(5)]

@snd('throw', -10)
def _():
    W = ['Whistle 2', 'Whistle 3', 'Slash', 'Swish 4', 'Swish 5', 'Classic Swish 1']; return [fade(mix((few(norm(hp(c(WOOSH + w + '.wav'), 500)), .3, .1), 0), (few(norm(hp(at(c(ACC + f'coinflip-{(1, 3)[i % 2]:02d}.wav')), 3000)), .12, .1), -15, .0)), .002, .08) for i, w in enumerate(W)]

@snd('starHit', -10)
def _(): return [few(mix((norm(at(c(KF + f'Swords/swordStone{1 + i}.ogg'))), -6), (few(norm(at(c(BFH + f'wood_hit_{1 + i % 3:02d}.ogg'))), .15), 0)), .3, .15) for i in range(4)]

@snd('roll', -12)
def _():
    S = 'ZUU11/fantasy-sound-effects-tinysized-sfx/tinysized/sfx-cc0/'; G = [c(KR + f'cloth{k}.ogg') for k in (1, 2, 3, 4)] + [c('ZUU10/202-more-sound-effects/MoreSounds/Cloth/Cloth_04.wav')]
    return [fade(mix((few(norm(hp(G[i], 160)), .45, .15), 0), (few(norm(hp(at(c(RUST % (2 + i))), 400)), .4, .2), -9, .05), (few(norm(at(c(MO + f'footstep/dirt-{1 + i % 4}.mp3'))), .3, .15), -5, .16)), .01, .12) for i in range(5)]

@snd('spin', -5)
def _(): return [fade(mix((few(norm(hp(pitch(c(WOOSH + f'Twirl {1 + i}.wav'), -3), 180)), .75, .25), 0), (few(norm(hp(pitch(c(BAM % (8 + i * 5), -40), -3), 200)), .4), -3, .02), (few(norm(hp(pitch(c(BAM % (10 + i * 5), -40), -2), 200)), .4), -5, .24)), .01, .2) for i in range(4)]

@snd('charge', -12)
def _():
    S = takes(TEX + '2_of_2/Katana Draw Slow.wav', -16, 3); return [fade(hp(warp(norm(x), np.linspace(.75, 1.2, int(.8 * SR))), 500), .1, .15) for x in S]

@snd('starDraw', -14)
def _(): return [few(norm(at(c(WA + f'arrow-feathers-{k:02d}.wav'))), .3) for k in (1, 3)]

# ---------- powder ----------
@snd('gun', 4, kbps=80)
def _():
    T = takes('ZUU10/gunshots/Black Powder.wav', -20, 6); H = ir(1.9, 4500, 500, .11, 5, ((.0, .3), (.13, .35), (.27, .2)), .9)[:, 0]; out = []
    for i in range(4):
        x = norm(at(hp(T[i], 45))); ig = few(norm(hp(c('ZUU12/flare-ignition/ignition.flac'), 2500)), .1, .04); b = few(norm(lp(at(c('LAV/25-CC0-bang-sfx/' + ('bang_02', 'cannon_02', 'bang_04', 'bang_01')[i] + '.ogg')), 1400)), .8, .4); e = sg.fftconvolve(x[:int(.4 * SR)], H); e = norm(lp(e, 2600)) * decayed(len(e), 1.9)
        out.append(fade(sat(mix((ig, -16, 0), (x, 0, .09), (b, -3, .09), (e, -5, .13)), 1.3)[: int(2.1 * SR)], .004, 1.2))
    return out
def decayed(n, t): return 10 ** (-3 * np.arange(n) / SR / t)

@snd('gunMatch', -9)
def _(): return [fade(mix((few(norm(hp(load('ANTUM/sounds/sounds_fuse.ogg', 1, .3 + i, 1.1 + i), 2500)), .7, .2), -8), (few(norm(at(c(ACC + f'keyhole-lockbox-turn-{1 + i:02d}.wav'))), .15), 0, .02)), .02, .15) for i in range(3)]

@snd('boom', 5, kbps=80)
def _():
    B = ['cannon_02', 'bang_03', 'cannon_01']; X = [c(CD + 'explosion/huge/explosion_huge_2.ogg'), c('ZUU9/cave-in/cave_in_-_starninjas_0.ogg'), c('ZUU9/cave-in/cave_in_-_starninjas_0.ogg')]
    D = [c(MA + 'Effects/Impacts/Rubble-Debris-Crash.ogg'), c('ZUU9/cave-in/cave_in_-_starninjas_0.ogg'), c(MA + 'Effects/Impacts/Rubble-Debris-Crash.ogg', a=.6)]
    return [fade(sat(mix((few(norm(at(c('LAV/25-CC0-bang-sfx/' + b + '.ogg'))), 1.2, .6), 0), (decay(few(norm(at(hp(X[i], 40))), 2.2, 1.4), 2.2, .15), -3, .01), (decay(few(norm(hp(D[i], 250)), 2.2, 1.4), 2.6, .5), -9, .18), (few(norm(at(c('CDDA/sound/CC-Sounds/explosion/small/explosion_small.ogg'))), .4, .2), -4)), 1.4), .001, .9)[: int(2.4 * SR)] for i, b in enumerate(B)]

@snd('smoke', -7)
def _(): return [fade(mix((few(norm(at(c('LAV/25-CC0-bang-sfx/bang_0%d.ogg' % (1 + i % 4)))), .25, .18), -5), (decay(few(norm(hp(c('ZUU12/flare-ignition/ignition.flac'), 400)), .9, .6), 1.1, .08), -4, .01), (few(norm(lp(c(f'ZUU12/steam-release-sounds/steam_hisses/steam hisses - Marker #{1 + i}.wav'), 7000)), 1.2, .9), -7, .04)), .001, .5) for i in range(4)]

@snd('poison', -9)
def _(): return [fade(mix((few(norm(bp(c(f'ZUU12/steam-release-sounds/steam_hisses/steam hisses - Marker #{1 + i}.wav'), 700, 5000)), .5, .3), -6), (few(vox(NG + f'gasp-{1 + i % 2}.mp3', -2), .5, .2), 0, .05)), .02, .2) for i in range(3)]

# ---------- awareness ----------
def crack(i, big=0):  # otsuzumi: dry, hard, high
    a = few(norm(at(hp(c('VCSL/Idiophones/Struck Idiophones/Slapstick/slapstick_rr%d.wav' % (1 + i % 2)), 700))), .12, .08); r = few(norm(at(c(GI + f'EthnicLargeStick_rimshot_{1 + i % 2}.wav'))), .25, .15); b = few(norm(at(c(GI + 'hand/EthnicLargeHand_hit_ff_1.wav'))), .3, .2)
    return mix((a, -5), (pitch(r, 3), 0), (pitch(b, 7), -7))
@snd('alert', -3)
def _(): return [fade(mix((norm(few(vox(YELL + f + '.wav', s), .45, .15)), 0), (crack(i), -9)), .002, .1) for i, (f, s) in enumerate((('1yell10', 1), ('2yell10', 1), ('3yell10', 0), ('1yell1', .5), ('yell10', 0)))]

@snd('peril', 1)
def _():   # steel dragged along steel towards you, over a blade that already rings: nothing in the score sounds like it
    out = []
    for i in range(2):
        a = at(c(WA + f'sword-knife-clash-{(5, 10)[i]:02d}.wav', -60)); r = decay(norm(hp(a, 1300)), .9)[: int(.75 * SR)]; low = pitch(r, -8.5); beat = pitch(r, -8.05); sc = norm(bp(c(WA + f'sword-thermos-scrape-{(2, 4)[i]:02d}.wav', -30), 900, 6500)); n = int(.62 * SR); sc = np.resize(sc, 2 * n); sc = warp(sc, np.linspace(.62, 1.7, n)); sc = sc / np.maximum(env(sc), env(sc).max() * .2) ** .7; sc = norm(sc * np.linspace(.12, 1, n) ** 1.6); edge = few(norm(hp(a, 2500)), .03, .02)
        out.append(fade(mix((lp(edge, 7000), -3), (lp(low, 5000), 0), (lp(beat, 5000), -3), (lp(r, 6000), -13), (fade(lp(sc, 4200), .01, .025), -2, .0), (few(norm(lp(at(c(KF + 'Plating/platesHit2.ogg')), 700)), .16, .1), -5)), .0005, .1))
    return out
def _():
    n = hp(rnd.standard_normal(int(.5 * SR)), 300); w = norm(bp(n, 900, 4200)) * np.linspace(0, 1, len(n)) ** 2.2; w = warp(w, np.linspace(.6, 1.5, int(.42 * SR))); ring = decay(norm(hp(at(c(WA + 'sword-knife-clash-05.wav')), 1800)), .5)[:int(.5 * SR)]
    return [fade(mix((crack(0), 0), (crack(1), -5, .075), (few(norm(at(hp(lp(load(BD + 'bdrum_muted_fff_1.wav'), 1200), 110))), .35, .25), -4), (few(w, .4, .03), -13, .05), (pitch(ring, -7), -15, .01)), .0005, .12)]

@snd('huh', -9)
def _():
    out = []
    for i, (f, s) in enumerate(((ADV + 'jump1.wav', -2), (ADV + 'jump0.wav', -3), (YELL + '3grunt3.wav', -2), (YELL + '3grunt1.wav', -2), (YELL + '3grunt5.wav', -1))): x = norm(few(vox(f, s), .4, .15)); out.append(lp(fade(warp(x, np.linspace(.86, 1.16, int(len(x) * .98))), .02, .1), 3500))
    return out

@snd('whistle', -3)
def _(): return [norm(hp(c(f'SS14/Resources/Audio/Voice/Human/whistle_{k}.ogg'), 700)) for k in (1, 2, 3)]

# ---------- animals ----------
@snd('bark', -7)
def _(): return [norm(few(at(x), .5, .2)) for x in dogs('bark')]
@snd('growl', -8)
def _(): return [norm(few(x, 1.3, .4)) for x in dogs('growl')]
@snd('whimper', -10)
def _(): return dogs('whine')
@snd('sniff', -14)
def _():
    B = [norm(hp(load('ESC50/audio/3-112557-B-23.wav', 1, a, b), 500)) for a, b in ((.08, .42), (.52, .9), (1., 1.36), (1.44, 1.82))]; out = []   # short nose breaths, small and quick
    for i in range(4):
        L = []; t = 0
        for k in range(rnd.integers(4, 6)): b = few(pitch(B[(i + k) % 4], 5 + 2 * (k % 2)), .13, .06); L.append((fade(b, .02, .05), -4 * (k % 2) + j(1.5), t)); t += rnd.uniform(.13, .2) + (.2 if k == 2 else 0)
        out.append(fade(lp(mix(*L), 6000), .01, .05))
    return out
@snd('boar', -7)
def _(): return [norm(few(pitch(hp(x, 60), -4), 1., .3)) for x in pigs()]
@snd('wolf', -12)
def _(): return [fade(norm(hp(c(NG + 'wolf-1.mp3') if os.path.exists(SRC + '/' + NG + 'wolf-1.mp3') else c('ANTUM/sounds/sounds_wolf_howl.ogg'), 150)), .05, .6)]

def cat(item, grade=4):
    takes.__globals__['CAT'] or takes('ZUU10/gunshots/Black Powder.wav'); return [e for e in takes.__globals__['CAT'].values() if e['item'] == item and e['grade'] >= grade]
def dogs(k):
    V = 'SS14/Resources/Audio/Voice/Vulpkanin/'; A = 'LAV/angerdog/angerdog5.ogg'; W = 'ZUU11/dog-sounds/dog/Dog/Sad Dog.wav'
    if k == 'bark':
        out = []
        for e in cat('dog: bark'):
            for y in split(trim(hp(load(e['path']), 120), -35))[:2]:
                if .12 < len(y) / SR < .7: out.append(y)
        return sorted(out, key=lambda y: abs(np.log(centroid(y) / 900)))[:6]
    if k == 'growl': return [fade(hp(load(p, 1, a, b), 55), .06, .3) for p, a, b in ((V + 'dog_growl2.ogg', .03, 1.5), (V + 'dog_growl3.ogg', .03, 1.33), (A, 1.55, 3.), (A, 2.55, 3.9))]
    return [norm(fade(hp(gate(load(p, 1, a, b), -30), 260), .04, .12)) for p, a, b in ((W, .78, 1.66), (W, 1.7, 2.78), (W, 2.98, 3.68), (V + 'dog_whine.ogg', .03, .6))]
def pigs(): return [few(trim(load(e['path']), -30), 1.) for e in cat('boar (pig)')[:4]]
def centroid(x): X = np.abs(np.fft.rfft(x)) ** 2; f = np.fft.rfftfreq(len(x), 1 / SR); return (X * f).sum() / X.sum()
def split(x, gap=.09, thr=-24):
    e = env(x); on = e > e.max() * db(thr); g = int(gap * SR); k = np.nonzero(on)[0]; out = []; s = k[0]; p = k[0]
    for q in k[1:]:
        if q - p > g: out.append((s, p)); s = q
        p = q
    out.append((s, p)); return [fade(x[max(0, a - 300): b + int(.05 * SR)], .003, .04) for a, b in out]

# ---------- things ----------
@snd('slide', -10)
def _():   # paper and light wood on a wooden runner, and the post it meets
    x = clean(hp(load('SS14/Resources/Audio/Effects/paperdoor_openclose.ogg'), 140), 1.6); h = len(x) // 2; P = [trim(norm(x[:h]), -26), trim(norm(x[h:]), -26)]; out = []
    for i, (p, st) in enumerate(((0, 0), (1, 0), (0, -2), (1, -1.5))):
        y = few(pitch(P[p], st), .62, .16); y = shelf(lp(y, 5200), 2600, -5); n = len(y); run = norm(lp(hp(few(pitch(c('ZUU8/various-sound-effects/sounds_8/drawer_open.wav'), -3 - i % 2), .6, .2), 140), 1500)); w = solo(few(norm(lp(at(c(BFH + f'wood_hit_{(1, 3)[i % 2]:02d}.ogg')), 1700)), .16, .1), .22, .015)
        out.append(fade(mix((y, -3), (run, -9, .01), (w, -1, n / SR - .1)), .03, .12))
    return out
def _():
    x = hp(load('SS14/Resources/Audio/Effects/paperdoor_openclose.ogg'), 120); s = split(x, .12, -28); w = [few(norm(at(c(BFH + f'wood_hit_{k:02d}.ogg'))), .15) for k in (1, 3)]
    a, b = norm(x[: len(x) // 2]), norm(x[len(x) // 2:]); d = [norm(hp(c(KR + f'doorOpen_{k}.ogg'), 200)) for k in (1, 2)]
    return [fade(mix((trim(a, -34), 0), (w[0], -9, len(trim(a, -34)) / SR - .1), (few(d[0], .5), -16)), .01, .1), fade(mix((trim(b, -34), 0), (w[1], -7, len(trim(b, -34)) / SR - .12)), .01, .1), fade(mix((pitch(trim(a, -34), -1.5), 0), (w[1], -8, .5)), .01, .1)]
@snd('snap', -11)
def _():   # a bite that takes hold: jaws, cloth, no speech
    B = dogs('bark'); return [fade(mix((few(pitch(lp(norm(at(B[i % len(B)])), 2600), -3), .13, .08), -3), (few(norm(hp(at(c(WET % (2 + i))), 700)), .07, .05), -4, .035), (few(norm(hp(c(KR + f'cloth{1 + i}.ogg'), 300)), .28, .15), -5, .05)), .002, .1) for i in range(4)]
@snd('door', -9)
def _(): return [few(norm(hp(c(p), 70)), 1., .3) for p in (KR + 'doorOpen_1.ogg', KR + 'doorOpen_2.ogg', MA + 'Effects/Doors/Door-Creak-Short.ogg', KR + 'doorClose_4.ogg')]
@snd('gate', -4, kbps=80)
def _():
    return [fade(mix((few(norm(c(f'ZUU11/chain-winch-sounds/winch/winch - Marker #{k}.wav')), 1.8, .4), -7), (few(norm(hp(pitch(c(KR + f'creak{1 + i}.ogg'), -7), 80)), 1.2, .3), -4, .25), (few(norm(at(c(ACC.replace('accessory/sfx/', 'accessory/sfx/') + 'keyhole-lockbox-unlock-02.wav'))), .5), -9), (few(norm(pitch(at(c(KR + 'doorClose_4.ogg')), -5)), .8, .4), 0, 1.35)), .005, .4) for i, k in enumerate((2, 5, 7))]
@snd('push', -9)
def _(): return [fade(mix((few(norm(hp(c(KF + f'Rocks/stoneDrag{1 + i % 4}.ogg'), 70)), .75, .15), 0), (few(norm(at(c(KF + f'Rocks/stoneHit{1 + i % 4}.ogg'))), .3, .2), -8, .5)), .03, .15) for i in range(4)]
@snd('stone', -11)
def _(): return [fade(mix((few(norm(at(c(KF + f'Rocks/{p}.ogg'))), .3, .15), 0), (few(norm(hp(c(KF + f'Rocks/stoneDrag{1 + i}.ogg'), 200)), .4, .2), -9, .06), (few(norm(at(c(KF + 'Rocks/rockHit1.ogg'))), .2), -9, .24)), .001, .12) for i, p in enumerate(('stoneHit4', 'stonesHit1', 'stonesHit2', 'stoneHit2'))]
@snd('break', -5)
def _():
    P = [NG + f'porcelain-{k}.mp3' for k in (1, 2, 4)] + ['LAV/100-CC0-SFX/dishes_01.ogg', 'LAV/100-CC0-SFX/dishes_03.ogg']; return [fade(mix((few(norm(lp(at(pitch(c(p), -3)), 6500)), .6, .25), 0), (few(norm(hp(at(c(BFH + f'rock_breaking_{1 + i % 3:02d}.ogg')), 300)), .4, .2), -7), (few(norm(lp(at(c(BFH + 'wood_hit_02.ogg')), 700)), .15), -13)), .0005, .2) for i, p in enumerate(P)]
@snd('breakWood', -5)
def _(): return [fade(mix((few(norm(at(c(WM + f'wood_breaking_{1 + i % 2:02d}.ogg'))), .6, .25), -2), (few(norm(at(c(f'ZUU12/35-wooden-crackshitsdestructions/independent_nu_ljudbank-wood_crack_hit_destruction/wood_impact/crack{1 + i:02d}.mp3.flac'))), .7, .3), 0), (few(norm(at(c(WM + f'wood_falling_{1 + i:02d}.ogg'))), .5, .2), -7, .22)), .0005, .2) for i in range(4)]
@snd('cut', -11)
def _(): return [fade(mix((few(norm(hp(c(BAM % (12 + i * 4), -34), 800)), .2, .08), -5), (few(norm(hp(at(c(RUST % (1 + i * 3))), 700)), .3, .15), 0, .04)), .004, .1) for i in range(6)]
@snd('grass', -13)
def _(): return [few(norm(hp(at(c(RUST % k)), 350)), .55, .25) for k in (1, 3, 5, 8)]
@snd('water', -11)
def _(): return [few(norm(hp(c(p), 120)), .9, .4) for p in ('LAV/40-cc0-water-splash-slime-sfx/splash_02.ogg', 'LAV/40-cc0-water-splash-slime-sfx/splash_03.ogg', MO + 'footstep/water-deep-1.mp3', 'LAV/40-cc0-water-splash-slime-sfx/splash_04.ogg')]
@snd('wood', -8)
def _(): return [few(norm(at(c(p))), .4, .2) for p in (BFH + 'wood_hit_01.ogg', BFH + 'wood_hit_03.ogg', WM + 'wood_slam_01.ogg', WM + 'wood_slam_04.ogg', BFH + 'wood_hit_02.ogg')]
@snd('woodslide', -8)
def _(): return [fade(mix((few(norm(hp(c('ZUU8/various-sound-effects/sounds_8/drawer_open.wav'), 120)), .5, .15), -3), (few(norm(at(c(BFH + f'wood_hit_{k:02d}.ogg'))), .25), 0, .3)), .02, .1) for k in (1, 3)]
@snd('chirp', -4)
def _():
    T = takes(SE + 'oldKyoto/uguisbari-46193-2.m4a', -14, 8) + takes(SE + 'oldKyoto/uguisbari-46193-1.m4a', -14, 4); return [norm(few(hp(gate(x, -30), 500), .6, .15)) for x in T[:8]]
@snd('tile', -11)
def _(): return [few(norm(hp(at(c(NG + f'porcelain-{k}.mp3')), 500)), .25, .12) for k in (1, 3)]
@snd('fire', -9)
def _():
    F = load(SE + 'fire/campfire-350757.m4a'); I = norm(hp(c('ZUU12/flare-ignition/ignition.flac'), 200)); return [fade(mix((few(I, 1., .5), -3), (norm(F[int((3 + 7 * i) * SR): int((5 + 7 * i) * SR)]), -4, .15)), .02, .9)[: int(1.8 * SR)] for i in range(3)]
@snd('lantern', -13)
def _():
    F = load('HUSH/audio/fire-crackle.mp3'); return [fade(mix((few(norm(hp(c('ZUU12/flare-ignition/ignition.flac'), 500)), .4, .25), -5, .1), (few(norm(at(c(ACC + f'coinflip-{(1, 3, 1)[i]:02d}.wav'))), .1), -12), (norm(F[int((5 + 5 * i) * SR): int((5.8 + 5 * i) * SR)]), -10, .2)), .003, .4) for i in range(3)]
@snd('bell', -2, 32, 72)
def _():
    B = [load(SE + 'bells/montbell-bonsh-von-japan-397352.m4a'), load(SE + 'bells/temple-bell-002-668647.m4a')]; return [fade(few(norm(at(gate(hp(x, 60), -48))), 8.5, 4), .001, 4) for x in B]
@snd('bellSmall', -9)
def _(): return [few(norm(hp(at(load(p)), 300)), 2.6, 1.6) for p in (SE + 'furin/furin-japanese-wind-chime-501168-1.m4a', 'VCSL/Idiophones/Struck Idiophones/Hand Bells, Nepalese/HB_1.wav', SE + 'shrine/japan-kashiwa-shrine-ringing-small-bells-364846-2.m4a')]
@snd('suzu', -10)
def _(): return [few(norm(hp(load(SE + f'shrine/japan-kashiwa-shrine-ringing-small-bells-364846-{k}.m4a'), 600)), 3.5, 1.2) for k in (1, 2)]
@snd('coin', -12)
def _(): return [fade(lp(mix((few(norm(at(c(ACC + f'coins-shake-{1 + i % 4:02d}.wav'))), .5, .2), -3), (few(norm(at(c(BFH + f'wood_hit_{1 + i % 3:02d}.ogg'))), .1), -6, .02)), 9000), .001, .15) for i in range(5)]
@snd('buy', -10)
def _(): return [fade(lp(mix(*[(few(norm(at(c(ACC + f'coinflip-{(1, 3)[k % 2]:02d}.wav'))), .2, .12), -4 - k, .13 * k + j(.015)) for k in range(4)], *[(few(norm(at(c(BFH + 'wood_hit_01.ogg'))), .08), -7, .13 * k + .01) for k in range(4)], (few(norm(hp(c('ZUU9/various-paper-sound-effects/sounds_6/WAV/Paper Sound - 1.wav'), 300)), .5), -3, .55)), 9500), .001, .2)]
@snd('cantbuy', -12)
def _(): return [lp(few(mix((norm(at(c(ACC + 'coinflip-03.wav'))), 0), (few(norm(at(c(BFH + 'wood_hit_02.ogg'))), .12), 0, .1)), .4, .2), 8000)]
@snd('heartbeat', -10)
def _():
    f = few(norm(at(lp(c(GI + 'hand/EthnicLargeHand_hit_mp_1.wav'), 420))), .3, .2); g = pitch(f, -2); b = few(norm(at(lp(load(BD + 'bdrum_muted_ff_1.wav'), 160))), .25, .18); return [fade(sat(mix((f, 0), (b, -2), (g, -3, .24), (b, -6, .24)), 2), .002, .15)]
@snd('thunder', -4, 24, 64)
def _():
    P = ['HUSH/audio/thunder-near-01.mp3', 'HUSH/audio/thunder-near-03.mp3', 'HUSH/audio/thunder-02.mp3', 'HUSH/audio/thunder-03.mp3']; return [fade(few(norm(at(hp(load(p), 30))), 7.5, 4), .02, 4) for p in P]
@snd('gust', -17, 32, 56)
def _():
    G = [(SE + 'leaves/leaves-362253-1.m4a', 0, 6), (SE + 'leaves/leaves-rustling-edited-443065.m4a', 0, 6.5), (SE + 'leaves/rustling-leaves-437356.m4a', 0, 6.5), (SE + 'leaves/leaves-362253-2.m4a', 0, 6)]; out = []
    for i, (p, a, b) in enumerate(G):
        x = load(p, 1, a, b); w = load(SE + 'wind/wind-2-390740.m4a', 1, 4 + 7 * i, 4 + 7 * i + len(x) / SR); n = min(len(x), len(w)); x = x[:n]; w = w[:n]; sl = sg.sosfiltfilt(sg.butter(1, 1.2 / (SR / 2), output='sos'), np.abs(x)).clip(np.abs(x).mean() * .2); x = x * (np.abs(x).mean() / sl) ** .8   # one long breath, no bursts
        out.append(lp(mix((norm(hp(x, 250)), -2), (norm(hp(w, 90)), -4)), 5200) * np.sin(np.pi * np.linspace(0, 1, n)) ** 2)
    return out
def _():
    G = [(SE + 'leaves/leaves-362253-1.m4a', 0, 5), (SE + 'leaves/leaves-rustling-edited-443065.m4a', 0, 5.5), (SE + 'leaves/rustling-leaves-437356.m4a', 0, 6), (SE + 'leaves/leaves-362253-2.m4a', 0, 5)]; out = []
    for i, (p, a, b) in enumerate(G): x = load(p, 1, a, b); n = len(x); w = load(SE + 'wind/wind-2-390740.m4a', 1, 4 + 7 * i, 4 + 7 * i + n / SR)[:n]; x = x[:len(w)]; n = len(x); out.append(mix((norm(hp(x, 250)), 0), (norm(hp(w, 90)), -7)) * np.sin(np.pi * np.linspace(0, 1, n)) ** 1.3)
    return out
@snd('anvil', -6)
def _(): return [few(norm(mix((norm(at(load(f'VCSL/Idiophones/Struck Idiophones/Anvil/Anvil_Hit{h}_v{v}_rr1_Mid.wav'))), 0), (few(norm(lp(at(c(BFH + 'wood_hit_01.ogg')), 800)), .15), -6))), 1.1, .7) for h, v in ((1, 3), (2, 3), (3, 3), (1, 2), (3, 2))]
@snd('quench', -12)
def _(): return [fade(few(norm(lp(c('ZUU12/steam-release-sounds/steam_hisses/steam hisses - Marker #2.wav'), 6000)), 1.6, 1.2), .03, 1.)]

# ---------- interface: paper, wood, brush, cloth, coin ----------
FL = 'ZUU9/10-book-page-flips/book_flips_-_starninjas/book_flip.%d.ogg'; PS = 'ZUU9/various-paper-sound-effects/sounds_6/WAV/Paper Sound - %d.wav'; BK = 'LAV/bb - Books, Paper, Writing (Jan 2021)/'
def brush(a, b, i=2): return norm(hp(load(BK + f'Fine Felt Tip Scribbles {i}.wav', 1, a, b), 500))
@snd('cursor', -18)
def _(): return [lp(few(norm(at(hp(c(PS % k), 700))), .07, .05), 6000) for k in (1, 2, 3, 4)]
def tok(i, st=0): return few(norm(at(pitch(c('VCSL/Idiophones/Struck Idiophones/Woodblock/wood_click3_vl1.wav'), st))), .16, .12)
@snd('ok', -13)
def _(): return [fade(mix((tok(0, -7 + k), 0), (few(norm(hp(at(c(PS % (1 + k))), 500)), .12), -9, .01)), .0005, .08) for k in (0, 1, 2)]
@snd('cancel', -15)
def _(): return [fade(few(norm(hp(c(PS % k), 350)), .3, .15), .01, .1) for k in (1, 2, 3)]
@snd('buzz', -13)
def _():
    w = few(norm(lp(at(c(BFH + 'wood_hit_03.ogg')), 900)), .1, .08); u = few(norm(bp(at(c(BFH + 'wood_hit_01.ogg')), 500, 2200)), .06, .04); return [mix((w, 0), (u, -3), (pitch(w, -2), -2, .11), (pitch(u, -2), -5, .11)), mix((pitch(w, -1), 0), (pitch(u, -1), -3), (pitch(w, -3), -2, .12), (pitch(u, -3), -5, .12))]
@snd('menuOpen', -12)
def _(): return [fade(mix((few(norm(hp(c('ZUU8/opening-and-closing-a-map-sounds/snd_use_map.wav' if k else FL % 10), 300)), .55, .25), 0), (tok(0, -9), -8)), .003, .2) for k in (0, 1)]
@snd('menuClose', -14)
def _(): return [fade(mix((few(norm(hp(c('ZUU8/opening-and-closing-a-map-sounds/snd_close_map.wav' if k else FL % 1), 300)), .45, .2), 0), (tok(0, -11), -7, .22)), .003, .15) for k in (0, 1)]
@snd('page', -13)
def _(): return [few(norm(hp(c(FL % k), 250)), .7, .3) for k in (1, 2, 3, 4, 10)]
@snd('tab', -15)
def _(): return [fade(mix((few(norm(hp(at(c(FL % k)), 600)), .16, .1), 0), (tok(0, -4), -10)), .002, .08) for k in (5, 6, 7)]
@snd('wheel', -13)
def _(): return [fade(mix((few(norm(hp(c(KR + 'cloth2.ogg'), 300)), .3), 0), (tok(0, -5), -6, .04)), .003, .1)]
@snd('equip', -9)
def _():
    S = takes(TEX + '1_of_2/Katana Sheath Fast.wav', -14, 3); return [few(norm(hp(x, 250)), .7, .25) for x in S]
@snd('equipCloth', -11)
def _(): return [fade(mix((few(norm(hp(c(KR + 'cloth1.ogg'), 150)), .6, .2), 0), (few(norm(c(KR + f'handleSmallLeather{k}.ogg')), .3), -7, .2)), .01, .15) for k in ('', '2')]
@snd('equipArmor', -10)
def _(): return [few(norm(c('ZUU12/rpg-sound-pack/rpg_sound_pack/RPG Sound Pack/inventory/armor-light.wav')), .7, .3), few(norm(c(KF + 'Plating/platesSlide2.ogg')), .6, .3)]
@snd('equipCharm', -12)
def _(): return [fade(mix((few(norm(hp(at(load('VCSL/Idiophones/Struck Idiophones/Hand Bells, Nepalese/HB_2.wav')), 800)), .9, .6), -7), (few(norm(hp(c(KR + 'cloth4.ogg'), 200)), .35), 0)), .002, .4)]
@snd('item', -10)
def _(): return [fade(mix((few(norm(hp(c(KR + f'cloth{k}.ogg'), 180)), .4), 0), (few(norm(at(c(p))), .3), -4, .16)), .005, .15) for k, p in ((1, KR + 'handleSmallLeather.ogg'), (3, BFH + 'wood_hit_01.ogg'), (2, KR + 'dropLeather.ogg'))]
@snd('pickup', -14)
def _(): return [few(norm(at(c(p))), .25, .12) for p in (KR + 'handleSmallLeather.ogg', KR + 'handleSmallLeather2.ogg', KR + 'cloth4.ogg', KR + 'beltHandle1.ogg')]
@snd('heal', -10)
def _():
    out = []
    for i, k in enumerate((1, 2, 3)): out.append(fade(mix((few(norm(hp(c(KR + f'cloth{k}.ogg'), 200)), .5), 0), (few(norm(lp(at(c(NG + 'porcelain-1.mp3')), 5000)), .15), -9, .12), (sigh(i), -5, .35)), .005, .2))
    return out
def sigh(i, f=0):
    p, a, b = (('ZUU10/breathing-tired/breathing tired.wav', .08, .62), ('ESC50/audio/2-54961-A-23.wav', .55, 1.7), ('ZUU10/breathing-tired/breathing tired.wav', 1.26, 1.85))[i % 3]; return fade(norm(lp(hp(load(p, 1, a, b), 300), 5200)), .06, .3)
@snd('train', -8)
def _(): return [fade(mix((few(norm(hp(c(BAM % (4 + i * 5), -36), 300)), .25), -6), (few(norm(at(c(WM + f'wood_slam_{1 + i:02d}.ogg'))), .3), 0, .16), (few(norm(vox(ADV + ('attack0', 'attack2', 'jump0')[i] + '.wav', -.7)), .35), -9, .1)), .003, .15) for i in range(3)]
@snd('pointadd', -14)
def _(): return [fade(mix((few(brush(.15 + k * .5, .4 + k * .5), .22, .1), 0), (tok(0, -7 + 2 * k), -5, .1)), .01, .08) for k in range(4)]
@snd('save', -10)
def _(): return [fade(mix((few(brush(.1, .7), .55, .1), -2), (few(brush(1.1, 1.5), .35, .1), -3, .55), (few(norm(lp(at(c(BFH + 'wood_hit_03.ogg')), 1500)), .25), 0, 1.0), (few(norm(hp(c(PS % 2), 300)), .4), -9, 1.12)), .01, .2)]
@snd('inspect', -13)
def _(): return [few(norm(hp(c(KR + f'cloth{k}.ogg'), 200)), .4, .15) for k in (2, 3, 4)]
@snd('ask', -12)
def _(): return [fade(mix((tok(0, -5), 0), (few(norm(hp(c(PS % 3), 350)), .4), -4, .06)), .001, .15)]
@snd('brush', -22, 32, 56)
def _():   # single strokes of a soft brush: the hair on the paper, not the point of a pen
    out = []
    for f, st in (('Thicc Tip Writing 1', -3), ('Fine Felt Tip Scribbles 2', -4), ('Thicc Tip Writing 2', -3), ('Fine Felt Writing 1', -5)):
        x = hp(load(BK + f + '.wav'), 260); S_ = [q for q in split(x, .03, -15) if .07 < len(q) / SR < .3]; S_ = sorted(S_, key=lambda q: np.abs(np.log(len(q) / SR / .16)))[:4]
        for q in S_: q = pitch(q, st); e = env(q); q = q * (np.percentile(e, 70) / np.maximum(e, np.percentile(e, 30))) ** .6; q = lp(lp(q, 3600), 4200); n = len(q); p = c(PS % (1 + len(out) % 4)); p = np.resize(lp(hp(p, 300), 2600), n); out.append(norm(fade(mix((norm(q), 0), (norm(p) * np.sin(np.pi * np.linspace(0, 1, n)), -9)), .025, min(.09, n / SR * .5)), -6))
    return out

# ---------- people between the words ----------
@snd('gasp', -12)
def _(): return [norm(few(vox(NG + f'gasp-{k}.mp3', s), .8, .2)) for k, s in ((1, 0), (2, 0))]
@snd('sigh', -14)
def _(): return [sigh(k) for k in range(3)]
@snd('cough', -11)
def _():
    return [norm(fade(hp(load(p, 1, a, b), 120), .005, .1)) for p, a, b in (('ZUU10/old-man-cough/old-man-cough.flac', .03, 1.05), ('ZUU10/old-man-cough/old-man-cough.flac', 2.42, 3.1), ('SS14/Resources/Audio/Voice/Human/male_cough_1.ogg', .08, .7))]
@snd('chuckle', -13)
def _(): return [norm(fade(hp(load(p, 1, a, b), 120), .01, .1)) for p, a, b in (('EONES/public/sonidos/risa.mp3', .03, .95), ('ESC50/audio/4-164243-A-26.wav', .02, 1.5))]
@snd('giggle', -14)
def _(): return [norm(fade(hp(load('ZUU8/group-giggling/group_giggling.ogg', 1, 1.9, 4.9), 200), .1, .4))]
# ---------- steps ----------
def steps(name, rel, soft, hard):
    snd(name + 'S', rel - 9, 48, 56)(lambda: [soft(i) for i in range(6)]); snd(name + 'H', rel, 48, 56)(lambda: [hard(i) for i in range(6)])
TS = 'ZUU11/fantasy-sound-effects-tinysized-sfx/tinysized/sfx-cc0/'
def press(i, soft=1): x = few(norm(at(c('ZUU11/footsteps-leather-cloth-armor/footsteps/footsteps/' + f'step_cloth{1 + i % 4}.ogg', -34))), .2, .1); return hp(x, 110)
def rust(i): L = [1, 3, 4, 6, 7, 9, 10, 12, 13, 15, 16, 18]; x = hp(load(RUST % L[i % 12]), 300); k = onset(x, .4); return norm(x[max(0, k - 500):])
def st(*l): return fade(mix(*l), .003, .06)
def sand(i): return norm(hp(at(c('ZUU11/fantozzis-footsteps-grasssand-stone/Fantozzi-footsteps/Fantozzi-footsteps/flac/Fantozzi-Sand%s%d.flac' % ('LR'[i % 2], 1 + i // 2 % 3))), 180))
def rock(i): return norm(hp(at(c('ZUU11/fantozzis-footsteps-grasssand-stone/Fantozzi-footsteps/Fantozzi-footsteps/flac/Fantozzi-Stone%s%d.flac' % ('LR'[i % 2], 1 + i // 2 % 3))), 140))
def soil(): 
    out = []
    for f in ('soil-steps-01', 'mud-steps-02', 'mud-steps-04'): out += split(trim(hp(load(TS + f + '.wav'), 90), -36), .07, -20)
    return [norm(few(x, .3, .12)) for x in out if len(x) > .08 * SR]
def grass_():
    return [norm(hp(x, 160)) for x in takes(MA + 'Effects/Footsteps/Footsteps-Grass-Boots.ogg', -20, 6)]
_c = {}
def memo(k, f):
    if k not in _c: _c[k] = f()
    return _c[k]
G_ = lambda i: (lambda L: L[i % len(L)])(memo('g', grass_)); D_ = lambda i: (lambda L: L[i % len(L)])(memo('d', soil))
steps('leaves', -7.5, lambda i: st((few(lp(rust(i), 7000), .2, .12), 0), (press(i), -6)), lambda i: st((few(rust(i + 5), .3, .16), 0), (few(norm(hp(at(c(MO + f'footstep/leaves-{1 + i % 2}.mp3')), 200)), .3, .12), -3), (press(i), -5)))
steps('grass', -12, lambda i: st((few(lp(G_(i), 5000), .24, .12), 0), (press(i), -5)), lambda i: st((few(G_(i), .32, .14), 0), (few(rust(i * 2), .2, .1), -13), (press(i), -7)))
steps('dirt', -11, lambda i: st((few(lp(sand(i), 2000), .17, .1), -2), (press(i), 0)), lambda i: st((few(lp(sand(i), 3800), .22, .12), -2), (few(lp(D_(i), 2600), .22, .1), 0), (press(i), -2)))
steps('gravel', -8, lambda i: st((few(norm(at(c(CD + f'plmove/walk_t_gravel_{2 + i}.ogg'))), .3, .15), 0)), lambda i: st((few(norm(at(c(CD + f'plmove/walk_t_gravel_{4 + i}.ogg'))), .4, .16), 0), (few(sand(i), .25), -4)))
steps('ash', -11, lambda i: st((few(lp(sand(i), 2200), .24, .14), 0), (few(rust(i), .12, .08), -15, .02)), lambda i: st((few(lp(sand(i), 3000), .28, .16), 0), (few(norm(hp(at(c(WM + f'wood_cracking_{1 + i % 4:02d}.ogg')), 1500)), .12), -14, .03), (few(lp(D_(i), 1800), .2), -4)))
def grit(i): return few(hp(sand(i + 1), 2600), .11, .08)
def knock(i, a, b): return few(norm(bp(at(c(BFH + f'wood_hit_{(1, 3)[i % 2]:02d}.ogg')), a, b)), .06, .045)
steps('stone', -10, lambda i: st((few(lp(rock(i), 5000), .14, .09), 0), (grit(i), -6, .004), (press(i), -8)), lambda i: st((solo(few(lp(rock(i), 8000), .22, .12), .3, .02), 0), (grit(i), -7, .006), (knock(i, 900, 2600), -9), (press(i), -8)))
def boards(i): return norm(hp(memo('b', lambda: takes(MA + 'Effects/Footsteps/Footsteps-Floorboards.ogg', -14, 24))[i], 70))
def plank(i): x = shelf(boards(i), 260, -7, False); return solo(norm(x[max(0, onset(x, .45) - 72):]), .35, .025)
steps('wood', -12, lambda i: st((few(lp(plank(12 + i), 2600), .24, .14), 0), (knock(i, 350, 1100), -9), (press(i), -7)), lambda i: st((few(plank(i), .3, .16), 0), (knock(i, 400, 1500), -1), (press(i), -9)))
def reed(i): x = bp(rust(i + 2), 1700, 6500); n = min(len(x), int(.2 * SR)); return norm(x[:n] * np.sin(np.pi * np.linspace(0, 1, n)) ** .7)   # rush matting gives way
steps('tatami', -12, lambda i: st((reed(i), 0), (lp(press(i), 1200), -4)), lambda i: st((reed(i), 0), (lp(press(i), 1500), 0), (few(lp(boards(3 + i), 420), .2), -5)))
steps('carpet', -16, lambda i: st((lp(press(i), 1800), 0)), lambda i: st((lp(press(i), 2400), 0), (few(lp(boards(5 + i), 300), .2), -7)))
def plunge(x, t=.045): e = env(x, .02) if 0 else np.sqrt(np.convolve(x ** 2, np.ones(960) / 960, 'same')); return fade(x[max(0, int(e.argmax()) - int(t * SR)):], .012, .02)   # the foot goes in at once, the drops come after
steps('water', -9, lambda i: st((few(norm(hp(at(pitch(c(MO + f'footstep/water-{1 + i % 4}.mp3'), (0, 0, 0, 0, -2.5, 2)[i])), 200)), .35, .2), 0), (few(norm(hp(at(c(MO + f'footstep/water-deep-{1 + (i * 3 + 1) % 4}.mp3')), 400)), .3, .2), -9 if i < 4 else -5, .03)), lambda i: st((few(norm(plunge(hp(pitch(c(MO + f'footstep/water-deep-{1 + i % 4}.mp3'), (0, 0, 0, 0, 2, -2)[i]), 150))), .5, .25), 0), (few(norm(plunge(c(MO + f'footstep/water-{1 + (i * 3 + 1) % 4}.mp3'), .02)), .4, .2), -4)))
steps('mud', -10, lambda i: st((few(norm(hp(at(c(f'LAV/25-CC0-mud-sfx/mud_{1 + i:02d}.ogg')), 120)), .25, .12), 0)), lambda i: st((few(norm(hp(at(c(f'LAV/25-CC0-mud-sfx/mud_{5 + i:02d}.ogg')), 120)), .32, .14), 0), (press(i), -5)))

# ---------- the world between the player's sounds: single voices for the ambience ----------
def clean(x, amt=2.2, win=1024):
    """spectral gate: the quietest part of the recording is its noise, take that away"""
    f, t, Z = sg.stft(np.pad(x, win), SR, nperseg=win, noverlap=win * 3 // 4); M = np.abs(Z); n = np.percentile(M, 25, axis=1, keepdims=True) * amt; g = np.clip(1 - (n / np.maximum(M, 1e-9)) ** 2, 0, 1); from scipy.ndimage import uniform_filter; g = uniform_filter(g, (3, 5)); _, y = sg.istft(Z * g, SR, nperseg=win, noverlap=win * 3 // 4); return y[win:win + len(x)]
def call(p, a, b, f, far=0, am=2.2): x = clean(hp(load(p, 1, max(0, a - .25), b + .25), f, 3), am); x = x[int(min(a, .25) * SR):][:int((b - a) * SR)]; return norm(fade(lp(x, 5500) if far else x, .02, .08))
JP = 'MOLEN/content/sounds/audio/street/crow-japan-'; WD = 'MOLEN/content/sounds/audio/world/'; UG = 'seseragi/v2/uguisu/japanese-bush-warbler-uguisu-in-a-city-a-524526-'
@snd('crow', -11, 32, 56)
def _(): return [call(JP + '1.mp3', a, b, 520, 0, 1.7) for a, b in ((.5, 1.5), (1.95, 2.8), (4.2, 5.1), (6.3, 7.5))] + [call(JP + '2.mp3', 1.5, 2.65, 420, 0, 1.7), call(JP + '2.mp3', 3.5, 4.2, 420, 0, 1.7)]
@snd('owl', -14, 24, 48)
def _(): return [norm(fade(hp(load('ANTUM/sounds/sounds_owl_hoot.ogg'), 180), .03, .2)), call(NG + 'owl-2.mp3', .05, 2.45, 200)]
@snd('birds', -16, 48, 56)
def _(): B = 'seseragi/v2/birds/'; return [call('ESC50/audio/2-122616-A-14.wav', .02, 1.45, 1500), call('ESC50/audio/2-122616-A-14.wav', 2.45, 4.6, 1500), call('ESC50/audio/3-181132-A-14.wav', .4, 1.5, 1800), call('ESC50/audio/3-181132-A-14.wav', 3.1, 4.6, 1800), call(B + 'forest-bird-2-462136.m4a', 14.2, 16.4, 1300), call(B + 'forest-bird-2-462136.m4a', 23.4, 25., 1300), call(WD + 'birds-asia-272176.mp3', 2.6, 5.4, 900, 0, 2.6)]
@snd('uguisu', -15)
def _(): return [call(UG + f'{k}.m4a', a, b, 1000, 0, 2.6) for k, a, b in ((1, .02, .75), (2, .02, 1.), (3, .02, 1.4), (4, .02, .95))]
@snd('rooster', -16, 32, 56)
def _(): return [call(NG + 'rooster-2.mp3', .02, 2.8, 300)]
@snd('hen', -18, 32, 48)
def _(): return [call('ESC50/audio/3-187549-B-6.wav', a, b, 420, 0, 2.4) for a, b in ((.05, 1.05), (1.45, 2.15), (4.05, 4.95))]
@snd('horse', -14, 32, 48)
def _(): return [norm(fade(hp(load('ANTUM/sounds/sounds_horse_snort_01.ogg', 1, .15, 1.6), 90), .05, .2)), norm(fade(hp(c('ANTUM/sounds/sounds_horse_snort_02.ogg'), 90), .02, .1))]
@snd('drip', -15, 48, 48)
def _(): return [norm(few(hp(at(c(p)), 250), .5, .3)) for p in (TS + 'water-drop-01.wav', TS + 'water-drop-02.wav', TS + 'water-drop-03.wav', MA + 'Effects/Interior/Drip-Single.ogg')]
@snd('creak', -17, 32, 48)
def _(): return [norm(fade(lp(hp(pitch(load(p, 1, a, b), s), 120), 3800), .05, .2)) for p, a, b, s in (('ZUU9/tree-creaking/tree_creak.flac', .15, 2., -2), ('ESC50/audio/3-103401-A-33.wav', 2., 2.6, -5), (KR + 'creak1.ogg', 0, .7, -6), (KR + 'creak2.ogg', 0, .8, -7), ('ESC50/audio/2-91912-A-33.wav', 3.4, 4.1, -4))]
@snd('cricket', -20)
def _(): return [call('HUSH/audio/crickets-single.mp3', a, b, 3200, 0, 2.) for a, b in ((.1, 3.6), (4.4, 7.8))]
@snd('knockb', -13, 32, 48)   # bamboo trough tipping back on its stone
def _(): return [few(norm(at(hp(load('seseragi/v2/shishiOdoshi/bamboo-knock-588244.m4a'), 120))), 1.6, 1.)]
@snd('cup', -17)
def _(): return [few(norm(lp(hp(at(c(NG + f'porcelain-{k}.mp3')), 400), 7000)), .22, .12) for k in (1, 3)] + [few(norm(lp(at(c(BFH + 'wood_hit_03.ogg')), 1600)), .15)]
@snd('pour', -16)
def _(): return [norm(fade(hp(load('ZUU6/teapot-sounds/pour_tea.wav', 1, a, a + 2.6), 220), .1, .5)) for a in (.4, 2.4)]
@snd('hammer', -9)   # smith: heavy, light, light
def _():
    A = [norm(at(load(f'VCSL/Idiophones/Struck Idiophones/Anvil/Anvil_Hit{h}_v{v}_rr1_Mid.wav'))) for h, v in ((1, 3), (2, 2), (3, 2))]; return [fade(mix((few(A[0], .9, .5), 0), (few(A[1], .8, .5), -6, .62), (few(A[2], .9, .6), -7, .98)), .0005, .4)]
@snd('bellows', -17, 24, 40)
def _(): return [fade(mix((norm(lp(hp(load('ESC50/audio/2-54961-A-23.wav', 1, .55, 1.9), 150), 1300) * np.sin(np.pi * np.linspace(0, 1, int(1.35 * SR)))), 0), (norm(few(lp(c(KR + 'creak3.ogg'), 1500), .3)), -14, .05)), .05, .2)]
@snd('grindstone', -18, 32, 48)
def _(): x = hp(load('ZUU2/' + [d for d in os.listdir(SRC + '/ZUU2') if d.startswith('general-household')][0] + '/sharpeningknives01.wav', 1, 40, 47), 300); return [norm(fade(lp(x, 6500), .1, .4))]
@snd('pestle', -18, 32, 48)
def _(): S_ = [norm(few(lp(hp(at(c(KF + f'Rocks/stoneDrag{k}.ogg')), 300), 2600), .34, .12)) for k in (1, 2, 3)]; return [fade(mix(*[(S_[i % 3], -2 * (i % 2), .46 * i) for i in range(6)]), .02, .1)]
@snd('upstairs', -18, 24, 40)
def _(): return [fade(mix(*[(few(lp(boards(6 + i), 260), .3, .15), 0, .55 * i) for i in range(n)]), .005, .1) for n in (4, 3)]
@snd('armour', -15)
def _(): return [few(norm(hp(c(KF + p), 250)), .7, .2) for p in ('Plating/platesslide1.ogg', 'Plating/platesSlide3.ogg')] + [few(norm(c(KR + 'beltHandle2.ogg')), .4, .15)]
@snd('shutter', -14, 32, 48)
def _(): return [fade(mix((few(norm(lp(hp(at(c(KR + f'doorClose_{k}.ogg')), 90), 2200)), .4, .2), 0), (few(norm(lp(at(c(BFH + 'wood_hit_01.ogg')), 900)), .2), -6, .31)), .002, .15) for k in (1, 4)]
@snd('rocks', -14, 32, 48)
def _(): return [fade(mix(*[(few(norm(at(c(KF + f'Rocks/{p}.ogg'))), .3, .1), -2 * i, t) for i, (p, t) in enumerate((('stonesHit1', 0), ('rockHit1', .19), ('stonesHit2', .3), ('stoneHit4', .52)))]), .001, .1)]
@snd('clappers', -12)   # night watch
def _(): return [fade(mix((few(norm(at(c('VCSL/Idiophones/Struck Idiophones/Claves/' + CL()))), .25, .18), 0), (few(norm(at(c('VCSL/Idiophones/Struck Idiophones/Claves/' + CL()))), .25, .18), -2, .74)), .0005, .15)]
def CL(): return sorted(p for p in os.listdir(SRC + '/VCSL/Idiophones/Struck Idiophones/Claves') if p.endswith('.wav'))[0]
@snd('dogfar', -20, 24, 40)
def _(): D = dogs('bark'); return [fade(lp(mix((norm(D[0]), 0), (norm(D[4]), -1, .42), (norm(D[0]), -3, 1.5)), 1800), .01, .1)]
@snd('straw', -17)
def _(): return [few(norm(hp(lp(rust(i), 5000), 250)), .5, .25) for i in (2, 7, 11)]
