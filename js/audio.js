// Music: Ragnar Random, MintoDog. Effects: see CREDITS.txt. Every loop has spare music on both sides, so decoder delay cannot click.
const LOOP = {title: [7717, 4838400], w0: [7717, 3951360], w1: [7717, 6773760], w2: [7717, 3175200], w3: [7717, 4618473], w4: [7717, 3759596], w5: [7717, 2910486], boss: [7717, 3078982], boss2: [7717, 2381400], last: [7717, 5821200], king: [7717, 2701495], king3: [7717, 4776692]};
// [files, volume, speed, delay, longest]
const SFX = {
  swing: [[['z_swing1', 'z_swing2'], .3, 1.15, 0, .35], [['whoosh-2'], .25, 1.2]], cut: [[['impactPunch_heavy_000', 'impactPunch_heavy_001'], .55, 1.15], [['z_clash3'], .16, 1.4, 0, .2]], crit: [[['z_clash1', 'z_clash2'], .4, .95], [['impactPunch_heavy_000', 'impactPunch_heavy_001'], .8, .9]], clang: [[['z_clash1', 'z_clash2', 'z_clash3'], .26, 1.3, 0, .3], [['impactWood_medium_001'], .3, .8]],
  parry: [[['z_clash1', 'z_clash2', 'z_clash3'], .6, 1.05]], perfect: [[['z_clash1', 'z_clash2'], .85, .92], [['chime-2'], .45, 1.5], [['impactPunch_heavy_001'], .5, .8]], glint: [[['z_pling'], .3, 1.5, 0, .3]], danger: [[['z_nope'], .34, .8, 0, .35]], wind: [[['whoosh-5'], .22, .7]], dodge: [[['whoosh-5'], .7, 1]], close: [[['whoosh-2'], .7, .6], [['chime-2'], .4, 1.1]],
  block: [[['impactWood_medium_000', 'impactWood_medium_001'], .9, .8], [['z_clash3'], .2, .8, 0, .25]], shield: [[['impactPlank_medium_000'], 1, .7], [['z_low'], .3, 1]], hurt: [[['impactPunch_heavy_003'], 1, .9], [['impactSoft_heavy_001'], .7, .8]], charge: [[['z_giant2'], .6, .8], [['z_draw'], .3, .7]], boom: [[['explosionCrunch_000', 'explosionCrunch_001'], 1, .8], [['z_fire1'], .5, .9]],
  stun: [[['ground_slam-1', 'ground_slam-3'], .9, 1], [['z_solved'], .45, 1.25, .1, 1.4]], seq: [[['z_pling'], .34, 1]], fin: [[['z_cast1'], .5, .7], [['z_fire2'], .5, .8]], finhit: [[['explosionCrunch_000'], 1, .7], [['z_clash1'], .6, .7], [['ground_slam-2'], .9, .8]], foedie: [[['impactPunch_heavy_000'], .9, .6], [['z_stone'], .4, .8, .3], [['bell-3'], .4, .8, .2, 2]], bossdie: [[['explosionCrunch_000'], 1, .6], [['z_giant1'], .8, .55], [['ground_slam-2'], .9, .8, .3], [['z_castle'], .6, 1, 1]], die: [[['bell-3'], .8, .5], [['impactPunch_heavy_000'], 1, .6]],
  roar: [[['z_giant1', 'z_giant2'], .8, .7], [['roar-1', 'roar-2'], .55, .85]], zap: [[['thunder-1'], .5, 1.8, 0, .7]], flame: [[['z_fire1', 'z_fire2'], .7, .9]], dark: [[['portal-1', 'portal-2'], .5, .8, 0, 1]], slow: [[['z_frost1'], .6, .7]], heal: [[['z_heal'], .5, 1]], mana: [[['chime-2'], .3, 1.4]], revive: [[['z_learn'], .7, 1]],
  door: [[['doorOpen_1', 'doorOpen_2'], 1, .8], [['z_stone'], .4, .8]], loot: [[['z_chest'], .6, 1]], take: [[['z_levelup'], .6, 1], [['z_draw'], .3, 1]], tap: [[['z_ok'], .35, 1.1]], back: [[['z_move'], .35, .85]], no: [[['z_nope'], .35, 1]], win: [[['z_victory'], .8, 1, 0, 9]]
};
export const Snd = {
  ctx: null, music: 1, sfx: 1, track: null, last: {}, buf: {}, voices: 0,
  init() {
    if (this.ctx) { if (this.ctx.state !== 'running') this.ctx.resume().catch(() => { }); return; }
    try { const c = this.ctx = new (window.AudioContext || window.webkitAudioContext)(), cp = c.createDynamicsCompressor(); cp.threshold.value = -14; cp.ratio.value = 5; cp.connect(c.destination); this.mg = c.createGain(); this.sg = c.createGain(); this.lp = c.createBiquadFilter(); this.lp.type = 'lowpass'; this.lp.frequency.value = 20000; this.mg.connect(this.lp); this.lp.connect(cp); this.sg.connect(cp); this.vol(); c.resume().catch(() => { }); for (const k in SFX) for (const l of SFX[k]) for (const f of l[0]) this.load(f); const t = this.track; this.track = null; this.setTrack(t); } catch (e) { this.ctx = null; }
  },
  vol() { if (!this.ctx) return; this.mg.gain.value = this.music * .4; this.sg.gain.value = this.sfx * .8; },
  load(f) { return this.buf[f] ||= fetch('snd/' + f + '.mp3').then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(b => new Promise((y, n) => this.ctx.decodeAudioData(b, y, n))).then(b => this.buf[f].b = b).catch(() => { delete this.buf[f]; }); },
  play(k, p = 0, q = 1) {
    const c = this.ctx; if (!c || !this.sfx || c.state !== 'running' || !SFX[k]) return; const t = c.currentTime, gap = .035; if (t - (this.last[k] || 0) < gap || this.voices > 24) return; this.last[k] = t;
    for (const [fs, v, r, d = 0, cap] of SFX[k]) { const b = this.buf[fs[Math.random() * fs.length | 0]]?.b; if (!b) continue; const s = c.createBufferSource(), g = c.createGain(); s.buffer = b; s.playbackRate.value = k === 'seq' ? 2 ** ([0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24][Math.min(10, p * 2)] / 12) : q * r * (1 + Math.random() * .1 - .05); g.gain.setValueAtTime(v, t + d); const L = cap || 3; if (b.duration > L) { g.gain.setValueAtTime(v, t + d + L * .5); g.gain.linearRampToValueAtTime(0, t + d + L); } s.connect(g); g.connect(this.sg); this.voices++; s.onended = () => this.voices--; s.start(t + d); if (b.duration > L) s.stop(t + d + L); }
  },
  async setTrack(k) {
    if (this.track === k) return; this.track = k; const c = this.ctx; if (!c) return; const old = this.cur; this.cur = null; if (old) { old.g.gain.cancelScheduledValues(c.currentTime); old.g.gain.setTargetAtTime(0, c.currentTime, .25); old.s.stop(c.currentTime + 1.5); } if (!k) return;
    const f = 't_' + k; await this.load(f); const b = this.buf[f]?.b; if (!b || this.track !== k || this.cur) return; for (const o in this.buf) if (o.startsWith('t_') && o !== f) delete this.buf[o];
    const s = c.createBufferSource(), g = c.createGain(); s.buffer = b; s.loop = true; s.loopStart = LOOP[k][0] / 44100; s.loopEnd = (LOOP[k][0] + LOOP[k][1]) / 44100; s.connect(g); g.connect(this.mg); s.start(); this.cur = { s, g };
  },
  duck(t) { if (!this.ctx) return; const f = this.lp.frequency, n = this.ctx.currentTime; f.cancelScheduledValues(n); f.setValueAtTime(500, n); f.setValueAtTime(500, n + t); f.exponentialRampToValueAtTime(20000, n + t + .4); }
};
