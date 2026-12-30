// Finishers for the 24 weapons that came last. Same rules as finish.js: tr is where he moves, cu what happens on the way, hit the killing blow.
const pi = Math.PI, R = Math.random, seq = (n, t0, dt, fn) => Array.from({ length: n }, (_, i) => [t0 + i * dt, X => fn(X, i)]), dim = [.05, X => X.dim()];
// ways of standing and striking that a few of them share
const DRAW = (t, h, x = -86) => [[0, 'a2', 0, 3, x, x, 0, 0], [.16, 'a2', 4, 7, x, x - 2, 0, 0], [t, 'a2', 8, 10, x - 2, x - 6, 0, 0], [h, 'a2', 11, 11, x - 6, x - 6, 0, 0]], SKY = (t, x = -84) => [[0, 'a3', 0, 3, x, x, 0, 0], [.18, 'a3', 4, 6, x, x, 0, 0], [t, 'a3', 7, 9, x, x, 0, 0], [t + .4, 'a3', 10, 11, x, x, 0, 0]], AIM = (t, x = -78) => [[0, 'sp', 0, 1, x, x, 0, 0], [.14, 'sp', 2, 8, x, x, 0, 0], [t, 'sp', 9, 12, x, x + 8, 0, 0], [t + .4, 'sp', 14, 15, x - 8, x - 8, 0, 0]];
const RAISE = (h, x = -66) => [[0, 'a1', 0, 1, x, x, 0, 0], [.14, 'a1', 4, 5, x, x, 0, 0], [.32, 'a1', 5, 5, x, x, 0, -7], [h, 'a1', 4, 4, x, x - 2, 0, 0]], CHANT = (h, x = -72) => [[0, 'sp', 0, 3, x, x, 0, 0], [.24, 'sp', 4, 10, x, x, 0, 0], [h - .12, 'sp', 11, 11, x, x, 0, 0], [h, 'sp', 12, 17, x, x, 0, 0], [h + .38, 'idle', 0, 0, x, x, 0, 0]];
const SMASH = (h, x = -46) => [[0, 'a2', 0, 2, x, x + 2, 0, 0], [h - .34, 'air', 2, 2, x + 2, x + 8, 0, -58, { e: 'out', ghost: 1 }], [h - .14, 'a3', 6, 7, x + 8, x + 10, -58, 0, { e: 'in', ghost: 1 }], [h, 'a3', 7, 9, x + 10, x + 10, 0, 0]];
const PALM = (h, x = -50) => [[0, 'sp', 0, 2, x, x + 2, 0, 0], [.4, 'defend', 11, 12, x + 2, x, 0, 0], [h - .08, 'sp', 3, 5, x, x + 10, 0, 0, { ghost: 1 }], [h + .2, 'sp', 6, 7, x + 10, x + 6, 0, 0]], THROW = (n, h, x = -58) => [[0, 'sp', 0, 1, x, x, 0, 0], ...Array.from({ length: n }, (_, i) => [.14 + i * .1, 'sp', 1 + i % 2, 2, x, x, 0, 0]), [.16 + n * .1, 'defend', 2, 2, x, x - 4, 0, 0], [h, 'sp', 4, 4, x - 4, x - 4, 0, 0]];
const YS = [-14, 8, -2, 14, -18, 3, -8, 12, -4, 6], AT = [[-5, -6], [4, 9], [-7, 14], [2, -15], [7, 1], [-2, 4], [-8, -12], [6, -8], [0, 20], [-3, -21]];
export const MORE = {
  /* ---------- Swordsman ---------- */
  saw: [{ // drives it in and drags it all the way down
    tr: [[0, 'combo', 1, 2, -48, -46, 0, 0], [.22, 'combo', 3, 3, -36, -30, -34, -34, { ghost: 1 }], [.36, 'air', 5, 5, -28, -27, -34, 4], [.98, 'combo', 11, 14, -30, -48, 0, 0, { e: 'out', ghost: 1 }]],
    cu: [[.3, X => { X.cut(0, -20, 1.2, 70, 7); X.tap(-20, .7); }], ...seq(7, .4, .075, (X, i) => { X.fan(12, -4, -18 + i * 6, -2.4, 1.3); X.tap(-18 + i * 6, .8 + i * .07); X.kick(3); X.snd('clang', 1.3 + i * .08); })], hit: X => { for (let i = 0; i < 6; i++) X.cut(i * 7 - 18, 0, 1.3, 130 - i * 8, 5); X.cres(-14, 0, pi, 52, 16); X.fan(60, 0, 0, pi, 2); X.kick(12); X.snd('crit', .6); }
  }, { // a saw wheel rolls through them, and comes back
    tr: [[0, 'combo', 1, 2, -60, -60, 0, 0], [.24, 'combo', 3, 5, -58, -54, 0, 0], [.6, 'defend', 2, 4, -56, -56, 0, 0], [1.02, 'combo', 14, 17, -50, -54, 0, 0]],
    cu: [dim, [.26, X => { X.prop('wheel', .42, -48, -18, 74, -18, { s: 1, f: .95, e: 'in' }); X.snd('swing', .7); }], ...seq(3, .44, .06, (X, i) => { X.tap(8, .9 + i * .1); X.fan(12, 0, 12, 0, 1.4); }), [.72, X => { X.prop('wheel', .5, 74, -34, -10, -34, { s: 1.35, f: .6, e: 'in' }); X.snd('clang', .8); }], ...seq(3, .84, .06, X => { X.tap(-4, 1.2); X.fan(12, 6, -6, pi, 1.4); })], hit: X => { X.prop('wheel', .3, -10, -34, -16, -34, { s: 1.6 }); X.cut(0, 0, 0, 180, 13); X.cut(0, 0, 1.57, 120, 8); X.fan(60, 0, 0, pi, 2); X.kick(13); X.snd('crit', .7); }
  }],
  dawn: [{ // cuts the sun up over the horizon
    tr: [[0, 'combo', 8, 9, -48, -44, 0, 0], [.4, 'combo', 1, 1, -44, -44, 0, 0], [.76, 'up', 0, 0, -34, -30, 0, -34, { e: 'out', ghost: 1 }], [1.06, 'up', 1, 2, -30, -36, -34, 0]],
    cu: [dim, [.2, X => { X.prop('sun', 1.1, 0, 20, 0, -74, { s: 1.5, f: .7, back: 1 }); X.snd('mana', 1.2); }], [.5, X => X.rays(.5, 0, -30)], [.84, X => X.cres(-8, 10, -1, 44)]], hit: X => { X.cut(0, 0, -1.2, 190, 13); X.rays(.6, 0, -34); X.lift(1.1); X.wht(.4); X.ring(0, 90); X.fan(40, 0, 0, -1.5, 1.9); X.snd('perfect', .9); X.kick(10); }
  }, { // night comes down with the moon behind it
    tr: [[0, 'combo', 1, 2, -48, -46, 0, 0], [.2, 'jup', 0, 2, -46, -40, 0, -52, { e: 'out', ghost: 1 }], [.5, 'combo', 3, 3, -40, -38, -52, -56], [.76, 'combo', 3, 3, -38, -30, -56, 0, { e: 'in', ghost: 1 }], [.88, 'combo', 4, 7, -32, -34, 0, 0]],
    cu: [dim, [.3, X => { X.prop('moon', .8, -36, -60, -36, -84, { s: 1.8, back: 1, lit: '150,110,255' }); X.snd('dark', 1.1); }], [.7, X => X.glint(-30, -50)]], hit: X => { X.prop('moon', .4, 0, -34, 0, -34, { s: 2, back: 1, lit: '150,110,255' }); X.cut(0, 0, 1.4, 200, 15, '#8a5ae8'); X.cres(-10, 0, 1.2, 70, 20); X.fx('dark', 0, 1.7); X.ring(0, 90); X.crack(); X.kick(12); X.snd('dark', .8); }
  }],
  rib: [{ // ribs close on them, then he breaks the lot
    tr: [[0, 'combo', 2, 2, -52, -52, 0, 0], [.14, 'up', 0, 0, -52, -52, 0, -2], [.56, 'jup', 0, 2, -50, -38, 0, -60, { e: 'out', ghost: 1 }], [.72, 'combo', 3, 3, -36, -32, -60, 0, { e: 'in', ghost: 1 }], [.82, 'combo', 4, 7, -32, -34, 0, 0]],
    cu: [dim, [.16, X => { X.prop('ribs', .7, 0, -30, 0, -30, { s: X.k ** .7, lit: 0 }); X.dust(0, 16); X.snd('door', 1.2); }], [.44, X => { X.tap(0, .6); X.kick(6); }]], hit: X => { X.cut(0, 0, 1.4, 170, 14); X.shards(40); X.ring(0, 84); X.crack(); X.dust(0, 30); X.kick(13); X.snd('block', .5); X.snd('boom', 1.1); }
  }, { // buries them under their own stone
    tr: [[0, 'combo', 8, 11, -44, -40, 0, 0], [.22, 'combo', 12, 14, -40, -36, 0, 0], [.44, 'up', 0, 0, -44, -50, 0, -4], [.88, 'defend', 2, 7, -50, -52, 0, 0]],
    cu: [[.1, X => { X.cres(-6, 0, .2, 40, 12); X.tap(0, .7); }], [.3, X => { X.cres(-6, -4, pi, 42, 12); X.tap(0, .6); }], [.5, X => { X.dim(); X.shade(.46, 40); X.snd('wind', .6); }], [.78, X => X.prop('stone', .8, 0, -220, 0, 0, { s: 1.7 * X.k ** .6, f: .23, e: 'in' })]], hit: X => { X.ring(0, 110); X.ring(0, 60); X.crack(); X.dust(0, 60); X.kick(15); X.snd('boom', .7); X.snd('door', .8); }
  }],
  chain: [{ // winds it round them and pulls
    tr: [[0, 'combo', 1, 2, -62, -62, 0, 0], [.2, 'combo', 3, 5, -62, -60, 0, 0], [.4, 'combo', 1, 1, -60, -66, 0, 0], [.9, 'combo', 14, 17, -62, -74, 0, 0, { e: 'out', ghost: 1 }]],
    cu: [[.22, X => { X.lash(.2); X.tap(0, 1); X.snd('swing', 1.3); }], [.36, X => { X.bind(.72); X.snd('clang', .9); }], ...seq(3, .5, .14, (X, i) => { X.tap(6 - i * 8, .8 + i * .1); X.kick(3 + i); X.splinter(.12); })], hit: X => { for (const y of [-18, -4, 10, 22]) X.cut(0, y, .06, 120, 6); X.ring(0, 70); X.push(-18); X.fan(50, 0, 0, pi, 1.8); X.kick(12); X.snd('crit', .6); X.snd('clang', .6); }
  }, { // spins until the sea gets up
    tr: [[0, 'combo', 1, 2, -54, -52, 0, 0], ...Array.from({ length: 5 }, (_, i) => [.16 + i * .14, 'combo', i % 2 ? 14 : 10, i % 2 ? 15 : 11, -46, -44, 0, 0, { m: i % 2, ghost: 1 }]), [.86, 'combo', 3, 3, -44, -38, 0, -20], [.96, 'combo', 4, 7, -36, -38, 0, 0]],
    cu: [[.14, X => { X.twister(.84); X.snd('wind', .7); }], ...seq(5, .2, .14, (X, i) => { X.lash(.13, YS[i], 1.6); X.tap(YS[i], .9 + i * .1); X.snd('swing', 1 + i * .1); })], hit: X => { X.lash(.3, 0, 1.4); X.cres(-10, 0, .2, 70, 20); X.cres(-10, 0, pi, 60, 14); X.lift(1.2); X.ring(0, 96); X.fan(60, 0, 10, -1.57, 1.8); X.kick(11); X.snd('boom', 1.2); }
  }],
  /* ---------- Mauler ---------- */
  anchor: [{ // up by the hook, and overboard
    tr: [[0, 'a1', 1, 2, -48, -46, 0, 0], [.18, 'a1', 3, 6, -42, -46, 0, 0], [.42, 'sp', 2, 2, -48, -56, 0, 0], [.88, 'a3', 6, 8, -56, -52, 0, 0], [1.1, 'a3', 9, 9, -52, -52, 0, 0]],
    cu: [[.22, X => { X.cres(-4, 0, .1, 44, 14); X.tap(0, .7); X.snd('clang', .7); }], [.44, X => { X.lift(1.25); X.prop('anchor', .5, 0, -10, 0, -120, { s: .8, f: .9, rope: 1 }); X.snd('wind', .7); }], [.88, X => X.prop('anchor', .7, 0, -200, 0, 4, { s: 1.35 * X.k ** .6, f: .2, e: 'in', rope: 1 })]], hit: X => { X.crack(); X.ring(0, 110); X.ring(0, 60); X.fan(60, 0, 18, -1.57, 2.1); X.dust(0, 40); X.kick(15); X.snd('boom', .7); X.snd('clang', .5); }
  }, { // three turns with the whole weight of it
    tr: [[0, 'a1', 0, 1, -50, -48, 0, 0], ...[0, 1, 2].map(i => [.14 + i * .2, 'a1', 3, 6, -40 + i * 2, -40 + i * 2, 0, 0, { ghost: 1 }]), [.76, 'a2', 3, 6, -34, -36, 0, 0, { ghost: 1 }]],
    cu: seq(3, .2, .2, (X, i) => { X.cres(-6, 4 - i * 6, .05, 44 + i * 6, 12 + i * 2); X.tap(4 - i * 6, .8 - i * .08); X.kick(4 + i * 2); X.push(5); X.snd('swing', .8 - i * .06); }), hit: X => { X.cut(4, 0, .3, 200, 15); X.prop('anchor', .35, -18, -10, 26, -16, { s: 1.1, rot: -1.2, f: .5 }); X.ring(0, 90); X.push(34); X.shards(16); X.kick(14); X.snd('clang', .5); X.snd('boom', .9); }
  }],
  bell: [{ // three tolls over their head, then the bell comes down
    tr: [[0, 'a2', 0, 2, -52, -52, 0, 0], [.2, 'sp', 2, 2, -52, -52, 0, -2], [.9, 'a3', 6, 8, -50, -48, 0, 0], [1.14, 'a3', 9, 9, -48, -48, 0, 0]],
    cu: [dim, [.14, X => X.prop('bell', .78, 0, -94, 0, -94, { s: 1.2, f: .1, at: p => ({ a: Math.sin(p * 19) * .4 }) })], ...seq(3, .28, .22, (X, i) => { X.pulse(30 + i * 14); X.tap(-10 + i * 8, .7); X.snd('perfect', .6 - i * .05); X.kick(3 + i); }), [.92, X => X.prop('bell', .5, 0, -100, 0, -44 * X.k, { s: 1.7 * X.k ** .7, f: .24, e: 'in', at: () => ({ a: 0 }) })]], hit: X => { X.pulse(100); X.ring(0, 120); X.ring(0, 70); X.crack(); X.dust(0, 40); X.wht(.35); X.kick(15); X.snd('perfect', .4); X.snd('boom', .8); }
  }, { // rings them like one
    tr: [[0, 'a1', 1, 2, -44, -42, 0, 0], ...[0, 1, 2].map(i => [.14 + i * .2, i % 2 ? 'a2' : 'a1', 3, 5, -36, -40, 0, 0]), [.74, 'a2', 2, 6, -36, -34, 0, 0, { ghost: 1 }]],
    cu: seq(3, .2, .2, (X, i) => { X.cut(0, i * 9 - 9, i % 2 ? 1.2 : .1, 90, 8); X.tap(i * 9 - 9, .9 - i * .1); X.pulse(24 + i * 12); X.snd('perfect', .9 - i * .12); }), hit: X => { X.cut(0, 0, .9, 180, 14); for (const r of [34, 60, 92]) X.pulse(r); X.splinter(.3); X.push(26); X.wht(.35); X.kick(13); X.snd('perfect', .5); X.snd('block', .5); }
  }],
  icemaul: [{ // walks a line of ice at them in a snowstorm
    tr: [[0, 'a2', 0, 2, -60, -60, 0, 0], [.3, 'a3', 6, 8, -60, -58, 0, 0], [.54, 'a3', 9, 9, -58, -58, 0, 0]],
    cu: [[.05, X => { X.snow(1.2); X.snd('wind', .7); }], [.38, X => { X.ring(-40, 40); X.kick(7); X.snd('shield', .8); }], ...seq(4, .48, .1, (X, i) => { X.spike(-40 + i * 10, 20 + i * 12, 6 + i, -.1); X.snd('cut', 1.6 - i * .15); X.kick(2); })], hit: X => { for (const [x, h, a] of [[-24, 54, -.3], [-9, 84, -.1], [6, 104, .04], [21, 70, .24], [34, 40, .45]]) X.spike(x, h, 10, a); X.ice(.6); X.ring(0, 100); X.wht(.35); X.kick(13); X.snd('shield', .7); }
  }, { // locks them in a block and goes straight through it
    tr: [[0, 'a1', 3, 6, -42, -44, 0, 0], [.3, 'sp', 1, 2, -46, -50, 0, 0], [.7, 'roll', 1, 4, -52, 40, 0, 0, { ghost: 1 }], [.98, 'a1', 1, 2, 42, 42, 0, 0, { m: 1 }], [1.15, 'a1', 5, 6, 42, 42, 0, 0, { m: 1 }]],
    cu: [[.06, X => { X.cres(-4, 0, .1, 42, 12); X.tap(0, .9); }], [.2, X => { X.ice(.72); X.snd('shield', 1.3); }], [.55, X => X.splinter(.3)], [.7, X => X.snd('swing', .6)]], hit: X => { X.shards(54); X.cut(0, 4, 0, 200, 12); X.push(20); X.ring(0, 80); X.wht(.4); X.kick(13); X.snd('shield', .8); X.snd('boom', 1.3); }
  }],
  drakemaul: [{ // the skull opens and burns everything in front of it
    tr: [[0, 'sp', 0, 1, -60, -60, 0, 0], [.2, 'sp', 2, 3, -60, -60, 0, -3], [.9, 'a2', 5, 6, -60, -64, 0, 0]],
    cu: [dim, [.14, X => { X.prop('skull', 1.15, -66, -30, -56, -56, { s: 1.15, f: .3, at: p => ({ open: p < .5 ? 0 : 1 }) }); X.snd('roar', .7); }], [.62, X => { X.breath(.7, -30, -46); X.snd('flame', .7); }], ...seq(4, .68, .09, (X, i) => { X.tap(YS[i], .8 + i * .1); X.fan(12, 0, 0, 0, 1.4); })], hit: X => { X.fx('bomb', 0, 2.3); X.fx('pillar', -16, 1.1); X.fx('pillar', 18, 1.1); X.ring(0, 100); X.fan(60, 0, 0, 0, 2); X.push(24); X.kick(14); X.snd('boom', .8); X.snd('roar', .9); }
  }, { // jaws out of the floor
    tr: SMASH(.6, -52),
    cu: [[.05, X => X.snd('charge', .8)], [.6, X => { X.crack(); X.dust(0, 24); X.kick(8); X.fan(20, 0, 20, -1.57, 1.5); X.prop('skull', .7, -8, 50, -8, -26, { s: 1.35 * X.k ** .7, f: .3, rot: -pi / 2, at: p => ({ open: p < .32 ? 1.3 : 0 }) }); X.snd('roar', .8); }]], hit: X => { X.cut(-4, 0, 0, 150, 13); X.cut(-4, 6, .1, 120, 8); X.fan(60, 0, 0, -1.57, 1.9); X.fx('pillar', 0, 1.4); X.ring(0, 80); X.kick(14); X.snd('block', .5); X.snd('crit', .6); }
  }],
  /* ---------- Archer ---------- */
  harp: [{ // four notes and the chord
    tr: [[0, 'a2', 0, 3, -84, -84, 0, 0], ...[0, 1, 2, 3].map(i => [.18 + i * .18, 'a2', 7, 9, -84, -86, 0, 0]), [.9, 'a2', 4, 7, -86, -88, 0, 0], [1.02, 'a2', 8, 11, -88, -94, 0, 0]],
    cu: [...seq(4, .2, .18, (X, i) => { X.arrow(-46, 0, 0, [12, 2, -8, -18][i], .08, 1.1); X.tap([12, 2, -8, -18][i], .8 + i * .2); X.snd('seq', .8 + i * .2); X.prop('note', .8, -40 + i * 18, -60, -30 + i * 18, -96, { s: 2, f: 1, lit: 0 }); X.pulse(18 + i * 7); })], hit: X => { for (let i = 0; i < 5; i++) X.cut(0, i * 9 - 18, 0, 230, 4); X.pulse(80); X.pulse(50); for (let i = 0; i < 6; i++) X.prop('note', .9, i * 14 - 35, -50, i * 26 - 65, -104 - i % 2 * 14, { s: 2 + i % 2, f: 1, lit: 0 }); X.wht(.35); X.push(22); X.kick(11); X.snd('perfect', 1); X.snd('perfect', .75); }
  }, { // plays them to sleep, and one quiet arrow
    tr: [[0, 'idle', 0, 6, -80, -80, 0, 0], [.6, 'sp', 2, 8, -80, -80, 0, 0], [.9, 'sp', 9, 12, -80, -74, 0, 0], [1.24, 'sp', 14, 15, -84, -84, 0, 0]],
    cu: [dim, ...seq(5, .1, .12, (X, i) => { X.prop('note', 1, -60, -40, -10 + i * 6, -70 - i % 3 * 14, { s: 2, f: 1, lit: i ? 0 : undefined }); X.snd('seq', 1.6 - i * .16); }), [.6, X => { X.snow(.6); X.snd('slow', 1.2); }], [.86, X => X.glint(-36, -26)]], hit: X => { X.cut(0, 0, 0, 260, 5); X.rays(.6, 0, 0); X.beam(.5, 26); X.ring(0, 70); X.fan(36, 4, 0, 0, 1.6); X.kick(8); X.snd('perfect', .6); }
  }],
  skybow: [{ // shoots the sky, and the sky answers
    tr: SKY(.34),
    cu: [[.34, X => { X.arrow(-60, -40, -10, -230, .14, 2); X.snd('swing', .8); }], [.46, X => { X.prop('cloud', .95, 0, -112, 0, -98, { s: 1.3, lit: '120,120,255' }); X.shade(.6, 44); X.snd('boom', .6); }], ...seq(3, .62, .11, (X, i) => { X.fx('bolt', [-20, 20, -8][i], 1); X.tap(YS[i], 1 + i * .1); X.wht(.18); X.snd('zap', 1 + i * .15); })], hit: X => { for (const x of [-26, -12, 0, 13, 27]) X.fx('bolt', x, x ? 1.2 : 1.9); X.crack(); X.ring(0, 110); X.wht(.5); X.kick(14); X.snd('zap', .6); X.snd('boom', .9); }
  }, { // rides in with his own arrow
    tr: [[0, 'a2', 0, 3, -84, -84, 0, 0], [.18, 'a2', 4, 7, -84, -86, 0, 0], [.6, 'a2', 8, 9, -86, -88, 0, 0], [.72, 'air', 2, 4, -80, 46, -20, -20, { ghost: 1 }], [.84, 'jdn', 1, 2, 46, 52, -20, 0, { e: 'in' }], [1.02, 'a2', 11, 14, 52, 52, 0, 0]],
    cu: [dim, [.24, X => { X.zig(-46, -220, -46, -30); X.snd('zap', 1.4); }], [.6, X => { X.arrow(-46, 0, 0, 0, .06, 1.6); X.tap(0, .9); X.snd('swing', 1.1); }], [.72, X => { X.zig(-80, -36, 50, -36); X.zig(-80, -20, 50, -24); X.snd('zap', 1.1); }]], hit: X => { X.fx('bolt', 0, 1.9); X.cut(0, 0, 0, 240, 11); for (let i = 0; i < 5; i++) X.zig(0, -26, Math.cos(i * 1.26) * 60, -26 + Math.sin(i * 1.26) * 46); X.wht(.45); X.push(-14); X.kick(12); X.snd('zap', .7); }
  }],
  crow: [{ // every crow in the keep
    tr: [[0, 'a3', 0, 3, -84, -84, 0, 0], [.2, 'a3', 4, 6, -84, -84, 0, 0], [.4, 'a3', 7, 9, -84, -84, 0, 0], [.8, 'a3', 10, 11, -84, -84, 0, 0]],
    cu: [dim, [.36, X => { X.arrow(-60, -40, -20, -200, .12, 1.6); X.snd('swing', .9); }], ...seq(12, .44, .05, (X, i) => { X.crow(i); if (i % 2) X.tap(YS[i % 10], 1.1 + i * .04); if (i % 4 === 0) X.snd('wind', 1.6); })], hit: X => { for (let i = 0; i < 9; i++) X.crow(i + 3); X.fx('dark', 0, 2); X.pulse(64); X.fan(50, 0, 0, -1.57, 1.9); X.kick(11); X.snd('dark', 1); X.snd('crit', .7); }
  }, { // he is only feathers, then he is behind them
    tr: [[0, 'a2', 0, 2, -80, -80, 0, 0], [.26, 'jup', 2, 2, -80, -80, 0, 0, { hide: 1 }], [.6, 'a2', 4, 7, 50, 50, 0, 0, { m: 1 }], [.86, 'a2', 8, 11, 50, 56, 0, 0, { m: 1 }]],
    cu: [dim, [.24, X => { X.fan(40, -80, 0, -1.57, 1.4); X.crow(1); X.crow(4); X.crow(7); X.snd('dodge', .7); }], [.58, X => { X.fan(24, 50, 0, -1.57, 1.1); X.crow(2); X.snd('wind', 1.5); }], [.74, X => X.glint(30, -26)]], hit: X => { X.cut(0, 0, 0, 230, 8); X.cut(0, -4, .5, 110, 5); X.fx('dark', -6, 1.6); X.crow(0); X.crow(5); X.push(-20); X.fan(40, 0, 0, pi, 1.8); X.kick(10); X.snd('crit', .8); }
  }],
  icebow: [{ // a hailstorm with an iceberg at the end of it
    tr: SKY(.3),
    cu: [[.05, X => X.snow(1.3)], [.3, X => { X.arrow(-60, -40, -10, -220, .14, 1.8); X.snd('swing', 1); }], ...seq(7, .5, .065, (X, i) => { X.fall([-20, 16, -6, 22, -14, 8, 0][i], 8); X.tap(YS[i], 1.3 + i * .05); if (i % 2) X.snd('cut', 1.7); })], hit: X => { X.fall(0, 30, 1); X.shards(40); X.ice(.5); for (const [x, h, a] of [[-20, 40, -.3], [0, 60, 0], [20, 44, .3]]) X.spike(x, h, 8, a); X.ring(0, 100); X.wht(.35); X.kick(13); X.snd('shield', .7); }
  }, { // freezes them where they stand, and one shot
    tr: AIM(.86),
    cu: [dim, [.16, X => { X.snd('slow', .9); X.ring(0, 50); }], ...seq(4, .24, .09, (X, i) => { X.spike([-24, 22, -12, 12][i], 18 + i * 8, 5, [-.3, .3, -.15, .15][i]); X.snd('cut', 1.6 - i * .1); }), [.6, X => { X.ice(.34); X.snd('shield', 1.4); }], [.76, X => X.glint(-44, -22)]], hit: X => { X.cut(0, 0, 0, 260, 9); X.shards(50); X.push(26); X.fan(50, 4, 0, 0, 2); X.wht(.4); X.kick(12); X.snd('shield', .9); X.snd('crit', .8); }
  }],
  /* ---------- Mage ---------- */
  globe: [{ // the planets line up
    tr: RAISE(1),
    cu: [dim, [.2, X => X.snd('mana', .9)], ...seq(4, .3, .12, (X, i) => { X.prop('planet', .8 - i * .1, -110 + i * 6, -120, -84 + i * 25, -92 + i * 18, { s: 1.1 + i * .15, f: .4, i, lit: i % 2 ? 0 : undefined }); X.snd('seq', .8 + i * .15); }), [.86, X => X.cut(-34, -34, .72, 170, 4)]], hit: X => { X.cut(-10, -10, .72, 260, 14); X.beam(.4, 26); X.pulse(80); X.ring(0, 100); X.shards(24); X.wht(.45); X.kick(13); X.snd('boom', .9); X.snd('perfect', .8); }
  }, { // a star grows, and goes
    tr: RAISE(1.04),
    cu: [dim, [.2, X => { X.prop('sun', .84, 0, -100, 0, -60 * X.k, { s: 1, f: 1, at: p => ({}) }); X.rays(.8, 0, -50); X.snd('mana', .7); }], [.5, X => { X.prop('sun', .54, 0, -80, 0, -48 * X.k, { s: 1.7, f: 1 }); X.snd('charge', .9); }], ...seq(3, .6, .13, (X, i) => { X.tap(-10 + i * 6, 1); X.shards(5); }), [.92, X => X.wht(.2)]], hit: X => { X.fx('bomb', 0, 2.5); X.rays(.6, 0, 0); X.pulse(110); X.pulse(70); X.ring(0, 120); X.shards(36); X.wht(.6); X.crack(); X.kick(15); X.snd('boom', .7); }
  }],
  bloom: [{ // buds open one by one, then the great one
    tr: CHANT(1.02),
    cu: [[.05, X => X.snd('heal', .7)], ...seq(6, .22, .11, (X, i) => { const x = [-26, 24, -12, 14, -30, 30][i], y = [-10, -18, -46, -56, -38, -40][i]; X.spike(x, -y, 2.4, 0); X.prop('flower', .9, x, y, x, y, { s: .6, a: i }); X.tap(YS[i], 1 + i * .07); X.snd('heal', 1 + i * .1); })], hit: X => { X.prop('flower', .6, 0, -34 * X.k, 0, -34 * X.k, { s: 2.5 * X.k ** .5, at: p => ({ e: Math.min(1, p * 5), a: p }) }); X.fan(70, 0, 0, -1.57, 2); X.pulse(80); X.ring(0, 90); X.lift(1); X.wht(.3); X.kick(11); X.snd('heal', .6); X.snd('boom', 1.2); }
  }, { // a wind full of petals, every one of them sharp
    tr: [[0, 'sp', 16, 20, -70, -70, 0, 0], [.3, 'sp', 21, 21, -70, -70, 0, 0], [.6, 'a2', 5, 5, -72, -72, 0, 0], [.92, 'a2', 10, 13, -78, -74, 0, 0]],
    cu: [[.1, X => { X.twister(.86); X.snd('wind', .9); }], [.14, X => X.petals(44, .9)], ...seq(7, .26, .09, (X, i) => { X.cut(0, YS[i], i * .8, 70, 3); X.tap(YS[i], 1.2 + i * .05); })], hit: X => { X.cres(-8, 0, .2, 70, 18); X.cres(-8, 0, pi, 60, 12); X.petals(50, .5, 1); X.fan(60, 0, 0, 0, 2); X.lift(.9); X.ring(0, 80); X.kick(10); X.snd('wind', .6); X.snd('crit', .8); }
  }],
  hourstaff: [{ // everything he will do, he has already done
    tr: [[0, 'a1', 0, 5, -66, -66, 0, 0], [.3, 'heal', 3, 8, -66, -66, 0, -4], [.92, 'a2', 10, 13, -78, -74, 0, 0]],
    cu: [dim, [.1, X => { X.prop('hour', 1.1, 0, -88, 0, -88, { s: 1.2, f: .1, back: 1, at: p => ({ fill: 1 - Math.min(1, p * 1.1) }) }); X.snd('slow', .7); }], ...seq(6, .34, .09, (X, i) => { X.glint([-24, 22, -14, 26, -20, 6][i], [-14, 12, 16, -18, 2, -24][i]); X.cut(YS[i] * .4, YS[i], i * .9, 90, 2); X.snd('block', 1.8); })], hit: X => { for (let i = 0; i < 7; i++) X.cut(YS[i] * .4, YS[i], i * .9, 110, 6); X.shards(26); X.pulse(80); X.fan(60, 0, -20, 1.57, 1.4); X.wht(.5); X.kick(13); X.snd('crit', .6); X.snd('perfect', .6); }
  }, { // turns the glass over on their head
    tr: RAISE(.96, -68),
    cu: [[.18, X => { X.prop('hour', .85, 0, -92, 0, -92, { s: 1.25, f: .1, rot: pi, spin: 1, at: () => ({ fill: 1 }) }); X.snd('mana', .8); }], [.44, X => { X.sand(.6); X.snd('wind', .7); }], ...seq(4, .5, .11, (X, i) => X.tap(-16 + i * 9, .8 + i * .06))], hit: X => { X.beam(.5, 34); X.dust(0, 70); X.fan(70, 0, 10, -1.57, 1.8); X.ring(0, 110); X.crack(); X.shards(16); X.kick(13); X.snd('boom', .8); }
  }],
  lantern: [{ // the light goes out, and something moves
    tr: [[0, 'a1', 0, 5, -66, -66, 0, 0], [.46, 'a1', 5, 5, -66, -66, 0, 0], [.82, 'a2', 2, 4, -46, -42, 0, 0, { ghost: 1 }], [1.1, 'a2', 5, 5, -52, -56, 0, 0]],
    cu: [dim, [.1, X => { X.prop('lantern', .42, 0, -90, 0, -86, { s: 1.2, f: 1, lit: '110,255,160' }); X.snd('mana', .7); }], [.5, X => { X.night(.44); X.snd('dark', .6); }], [.66, X => X.glint(-12, -30)], [.78, X => X.glint(14, -30)]], hit: X => { X.prop('lantern', .5, 0, -86, 0, -92, { s: 1.3, lit: '110,255,160' }); X.cres(-12, 0, .2, 80, 24); X.cut(0, 0, .3, 190, 10); X.pulse(70); X.wht(.5); X.fan(50, 0, 0, 0, 1.8); X.kick(12); X.snd('dark', .8); X.snd('crit', .7); }
  }, { // the dead come and get them
    tr: RAISE(1.04),
    cu: [dim, [.14, X => { X.prop('lantern', 1.1, -26, -84, -22, -90, { s: .9, f: 1, lit: '110,255,160' }); X.snd('dark', .7); }], ...seq(6, .3, .11, (X, i) => { X.ghost(i); X.tap(YS[i], .7 + i * .05); X.snd('dark', 1.5 - i * .08); })], hit: X => { for (let i = 0; i < 6; i++) X.ghost(i, 1); X.beam(.5, 30); X.fx('dark', 0, 1.8); X.pulse(80); X.lift(.9); X.ring(0, 90); X.kick(12); X.snd('dark', .6); X.snd('perfect', .5); }
  }],
  /* ---------- Monk ---------- */
  jadefist: [{ // the mountain comes up under them
    tr: [[0, 'a3', 0, 1, -48, -46, 0, 0], [.18, 'jup', 0, 2, -46, -40, 0, -56, { e: 'out', ghost: 1 }], [.42, 'jdn', 0, 2, -40, -40, -56, 0, { e: 'in', ghost: 1 }], [.54, 'a3', 7, 7, -40, -44, 0, 0], [.84, 'defend', 9, 10, -46, -46, 0, 0]],
    cu: [[.54, X => { X.crack(); X.ring(-40, 40); X.kick(6); X.snd('boom', 1.1); }], [.64, X => X.prop('jade', .7, -20, 2, -20, 2, { s: .9, h: 34, lit: 0 })], [.74, X => X.prop('jade', .6, 20, 2, 20, 2, { s: .9, h: 40, lit: 0 })]], hit: X => { X.prop('jade', .6, 0, 2, 0, 2, { s: 1.4 * X.k ** .6, h: 74 }); X.prop('jade', .5, -34, 2, -34, 2, { s: .7, h: 40, lit: 0 }); X.prop('jade', .5, 34, 2, 34, 2, { s: .7, h: 40, lit: 0 }); X.lift(1.5); X.shards(26); X.ring(0, 90); X.kick(13); X.snd('shield', .7); X.snd('boom', .9); }
  }, { // through the temple gate
    tr: PALM(1),
    cu: [dim, [.16, X => { X.prop('gate', 1.15, 0, 2, 0, 2, { s: 1.15 * X.k ** .6, back: 1, f: .1 }); X.dust(-34, 12); X.dust(34, 12); X.kick(4); X.snd('door', .8); }], ...seq(4, .42, .12, (X, i) => { X.fist(-6, YS[i]); X.tap(YS[i], .9 + i * .08); })], hit: X => { X.power('jadefist', { k: 2, dx: -36, l: .6 }); X.push(38); X.beam(.4, 40); X.pulse(70); X.fan(50, 0, 0, 0, 2); X.wht(.35); X.kick(13); X.snd('perfect', .6); X.snd('shield', .8); }
  }],
  windfist: [{ // stands still in the middle of it
    tr: [[0, 'defend', 9, 10, -50, -50, 0, 0], [.5, 'defend', 11, 12, -50, -50, 0, 0], [.96, 'sp', 3, 5, -46, -36, 0, 0, { ghost: 1 }], [1.22, 'sp', 6, 7, -36, -40, 0, 0]],
    cu: [[.1, X => { X.twister(.96); X.lift(.6); X.snd('wind', .6); }], ...seq(6, .3, .1, (X, i) => { X.cres(0, YS[i], i * 1.1, 34, 6); X.tap(YS[i], 1 + i * .06); X.lift(.35); X.snd('wind', 1.3 + i * .06); })], hit: X => { X.power('windfist', { k: 2.1, dx: -44, l: .6 }); X.twister(.3); X.push(36); X.ring(0, 100); X.fan(60, 0, 0, 0, 2.1); X.kick(12); X.snd('wind', .5); X.snd('boom', 1.2); }
  }, { // three turns in the air
    tr: [[0, 'a3', 0, 1, -48, -44, 0, 0], ...[0, 1, 2].map(i => [.18 + i * .2, 'a3', 3, 5, -36 + i * 3, -32 + i * 3, -14 - i * 14, -26 - i * 14, { r0: 0, r1: 2 * pi, ghost: 1 }]), [.8, 'a3', 5, 5, -26, -20, -56, -60], [.92, 'a3', 6, 7, -20, -34, -60, 0, { e: 'in' }], [1.12, 'a3', 7, 7, -34, -36, 0, 0]],
    cu: seq(3, .26, .2, (X, i) => { X.cres(-4, 6 - i * 10, .1 + i * .3, 42 + i * 4, 11); X.tap(6 - i * 10, 1 + i * .12); X.lift(.55 + i * .15); X.snd('wind', 1 + i * .2); }), hit: X => { X.cres(-6, 0, 1.3, 68, 20); X.cut(0, 0, 1.4, 170, 10); X.ring(0, 96); X.dust(0, 40); X.crack(); X.kick(13); X.snd('boom', .9); X.snd('wind', .7); }
  }],
  lionfist: [{ // roars them off their feet
    tr: PALM(.88, -54),
    cu: [dim, [.2, X => { X.rays(.5, -44, -10); X.snd('charge', .9); }], [.5, X => { X.prop('lion', .85, -66, -52, -38, -46, { s: 1.25, f: .5 }); X.snd('roar', 1.2); }], [.7, X => { X.tap(0, .7); X.kick(5); }]], hit: X => { for (const r of [50, 80, 116]) X.pulse(r); X.ring(0, 120); X.fan(70, 0, 0, 0, 2.2); X.push(40); X.wht(.4); X.dust(0, 40); X.kick(15); X.snd('roar', .7); X.snd('boom', 1); }
  }, { // both claws, from above
    tr: [[0, 'sp', 0, 2, -64, -66, 0, 0], [.34, 'jup', 0, 2, -64, -34, 0, -78, { e: 'out', ghost: 1 }], [.66, 'a3', 5, 6, -34, -18, -78, -6, { e: 'in', ghost: 1 }], [.86, 'a3', 7, 7, -20, -40, 0, 0, { e: 'out' }]],
    cu: [[.05, X => X.snd('roar', 1.4)], [.34, X => X.dust(-64, 14)], [.6, X => X.prop('lion', .4, -40, -100, -14, -42, { s: 1.2, f: .7, e: 'in', rot: .5 })], [.7, X => { for (let i = 0; i < 3; i++) X.cut(i * 9 - 14, 0, 1.1, 100, 4); X.tap(0, .8); }]], hit: X => { for (let i = 0; i < 4; i++) { X.cut(i * 10 - 16, 0, 1.1, 150, 7); X.cut(i * 10 - 14, 0, 2.04, 150, 7); } X.fan(50, 0, 0, -1.57, 1.8); X.crack(); X.ring(0, 80); X.kick(13); X.snd('crit', .7); X.snd('roar', 1); }
  }],
  shadefist: [{ // he has more hands than he should
    tr: [[0, 'defend', 9, 10, -46, -46, 0, 0], ...Array.from({ length: 7 }, (_, i) => [.24 + i * .09, i % 2 ? 'a2' : 'a1', 1, 2, -36, -33, 0, 0]), [.9, 'sp', 0, 2, -40, -44, 0, 0], [1.02, 'sp', 3, 5, -40, -34, 0, 0, { ghost: 1 }], [1.26, 'sp', 6, 7, -34, -38, 0, 0]],
    cu: [dim, ...seq(9, .24, .075, (X, i) => { const a = i * 2.2; X.prop('hand', .24, Math.cos(a) * 60, -34 + Math.sin(a) * 50, Math.cos(a) * 10, -34 + Math.sin(a) * 10, { s: 2, f: .7, rot: a - pi / 2, lit: i % 3 ? 0 : '110,60,190' }); X.tap(YS[i], .9 + i * .05); X.snd('dark', 1.7); })], hit: X => { X.power('shadefist', { k: 2.1, dx: -40, l: .6 }); for (let i = 0; i < 8; i++) { const a = i * pi / 4; X.prop('hand', .4, Math.cos(a) * 14, -34 + Math.sin(a) * 14, Math.cos(a) * 54, -34 + Math.sin(a) * 48, { s: 2, f: 1, rot: a + pi / 2, lit: 0 }); } X.fx('dark', 0, 2); X.pulse(80); X.kick(13); X.snd('dark', .7); X.snd('crit', .7); }
  }, { // pulled down into his shadow, and spat out again
    tr: [[0, 'defend', 2, 3, -48, -48, 0, 0], [.3, 'defend', 11, 12, -48, -50, 0, 0], [.86, 'a3', 2, 4, -40, -30, 0, -20, { e: 'out', ghost: 1 }], [1.1, 'a3', 5, 7, -30, -40, -20, 0]],
    cu: [dim, [.12, X => { X.shade(.9, 54); X.snd('dark', .5); }], ...seq(5, .3, .1, (X, i) => { const x = [-26, 24, -10, 12, 0][i]; X.prop('hand', .6, x, 26, x, -4 - i * 9, { s: 2.4, f: .3, rot: x * .012, lit: i % 2 ? 0 : '110,60,190' }); X.tap(18 - i * 7, .7); X.snd('dark', 1.3 - i * .1); })], hit: X => { X.fx('dark', 0, 2.2); X.fx('dark', -20, 1.4); X.fx('dark', 20, 1.4); X.lift(1.7); X.beam(.4, 30); X.ring(0, 100); X.crack(); X.fan(50, 0, 20, -1.57, 2); X.kick(13); X.snd('dark', .6); X.snd('boom', 1); }
  }],
  /* ---------- Bladekeeper ---------- */
  iceknife: [{ // plants ten needles and lets them grow
    tr: THROW(4, 1),
    cu: [...seq(8, .14, .05, (X, i) => { X.toss(-44, -8, ...AT[i], .86 - i * .05); X.tap(AT[i][1], 1.3 + i * .04); }), [.62, X => { X.dim(); X.snow(.7); X.snd('slow', .9); }], [.7, X => X.ice(.32)]], hit: X => { for (let i = 0; i < 8; i++) { const a = i * pi / 4 + .2; X.cut(Math.cos(a) * 26, Math.sin(a) * 26, a, 66, 9); } X.shards(44); X.ring(0, 80); X.wht(.4); X.kick(12); X.snd('shield', .8); X.snd('crit', 1); }
  }, { // one needle, right at the end of a slide
    tr: [[0, 'run', 0, 3, -84, -70, 0, 0], [.22, 'roll', 1, 4, -70, 44, 0, 0, { ghost: 1 }], [.5, 'defend', 0, 1, 46, 48, 0, 0, { m: 1 }], [.8, 'a1', 1, 1, 44, 34, 0, 0, { m: 1, ghost: 1 }], [1, 'a1', 0, 0, 40, 44, 0, 0, { m: 1 }]],
    cu: [...seq(3, .28, .06, (X, i) => X.spike(-26 + i * 22, 18, 5, -.2)), [.34, X => { X.cut(0, 14, 0, 130, 5); X.tap(14, 1.2); X.snd('shield', 1.6); }], [.5, X => { X.ice(.36); X.snd('slow', 1.3); }]], hit: X => { X.cut(6, 0, 0, 190, 6); X.splinter(.12); X.shards(40); X.push(-20); X.fan(40, 0, 0, pi, 1.8); X.wht(.35); X.kick(10); X.snd('shield', 1); }
  }],
  flyknife: [{ // wrapped up in wings, and out comes the end
    tr: [[0, 'sp', 0, 2, -58, -58, 0, 0], [.4, 'defend', 0, 1, -58, -58, 0, 0], [.96, 'sp', 3, 4, -58, -60, 0, 0]],
    cu: [dim, [.12, X => { X.flock(26, .5, 'fly', { from: -58, fy: -6, gap: .016, s: 2 }); X.snd('wind', 1.4); }], ...seq(6, .36, .08, (X, i) => { X.tap(YS[i], 1.2 + i * .07); X.snd('cut', 1.5); }), [.84, X => X.splinter(.2)]], hit: X => { X.flock(40, .7, 'fly', { out: 1, gap: 0, s: 2 }); X.wings(); X.pulse(80); X.beam(.4, 28); X.ring(0, 80); X.wht(.35); X.kick(11); X.snd('perfect', 1); X.snd('crit', .8); }
  }, { // left, right, above: all of them her
    tr: [[0, 'sp', 0, 1, -60, -60, 0, 0], ...[[-60, 46, 0], [46, -50, 1], [-50, 40, 0], [40, -56, 1]].map(([a, b, m], i) => [.14 + i * .17, 'a1', 1, 1, a, b, -[0, 14, 28, 10][i], -[14, 28, 10, 0][i], { m, ghost: 1, e: 'io' }]), [.84, 'defend', 2, 2, -56, -58, 0, 0]],
    cu: [...seq(4, .22, .17, (X, i) => { X.cut(0, YS[i], [.2, -.3, .5, -.1][i], 120, 5); X.tap(YS[i], 1 + i * .12); X.flock(5, .4, 'fly', { out: 1, gap: 0, s: 1 }); X.snd('dodge', 1.2 + i * .1); }), [.84, X => X.glint(-58, -30)]], hit: X => { for (let i = 0; i < 6; i++) X.cut(0, 0, i * pi / 6 + .2, 130, 5, ['#ff9ad8', '#8adcff', '#c87aff'][i % 3]); X.flock(18, .6, 'fly', { out: 1, gap: 0, s: 2 }); X.ring(0, 84); X.shards(20); X.kick(11); X.snd('crit', .7); }
  }],
  chainknife: [{ // pulls, pulls, and they come
    tr: [[0, 'sp', 0, 2, -72, -72, 0, 0], [.22, 'sp', 2, 2, -72, -72, 0, 0], [.4, 'defend', 0, 0, -72, -76, 0, 0], [.6, 'defend', 0, 0, -74, -80, 0, 0], [.9, 'a1', 1, 1, -60, -26, 0, 0, { ghost: 1, e: 'in' }], [1.06, 'a1', 4, 4, -34, -44, 0, 0]],
    cu: [[.18, X => { X.lash(.8, -4, .5, ['#ffffff', '#c0c8d8', '#6a7288']); X.lash(.8, 10, .5, ['#ffffff', '#c0c8d8', '#6a7288']); X.tap(0, 1); X.snd('clang', 1.2); }], ...seq(3, .4, .18, (X, i) => { X.push(-10 - i * 4); X.tap(4 - i * 6, .9); X.kick(3 + i); X.snd('clang', 1 - i * .1); })], hit: X => { X.cut(-4, 0, .5, 170, 10); X.cut(-4, 0, -.5, 170, 10); X.push(30); X.fan(50, 0, 0, 0, 2); X.pulse(56); X.kick(12); X.snd('crit', .7); X.snd('clang', .7); }
  }, { // swings round them on her own chain
    tr: [[0, 'sp', 0, 2, -64, -64, 0, 0], [.2, 'air', 2, 2, -60, 56, 0, 0, { arc: 66, ghost: 1 }], [.48, 'a1', 1, 1, 56, -56, 0, 0, { m: 1, ghost: 1, e: 'io' }], [.72, 'defend', 0, 1, -58, -62, 0, 0], [.94, 'sp', 3, 4, -62, -64, 0, 0]],
    cu: [[.14, X => { X.lash(.3, -10, .4, ['#ffffff', '#c0c8d8', '#6a7288']); X.snd('clang', 1.3); }], [.36, X => { X.cres(0, -26, pi / 2, 36, 8); X.tap(-14, 1.1); X.snd('swing', 1.2); }], [.56, X => { X.bind(.46, ['#ffffff', '#c0c8d8', '#6a7288'], 2); X.cut(0, 4, 0, 130, 5); X.tap(4, 1); X.snd('clang', .9); }], [.8, X => X.wire(.2, -62, 5)]], hit: X => { for (const y of [-20, -7, 6, 19]) { X.cut(0, y, .1, 130, 5); X.cut(0, y, -.1, 130, 4); } X.ring(0, 80); X.fan(50, 0, 0, pi, 1.8); X.push(-16); X.kick(12); X.snd('crit', .6); X.snd('clang', .6); }
  }],
  glassknife: [{ // a church window behind them, for a moment
    tr: THROW(3, 1, -60),
    cu: [dim, [.16, X => { X.prop('window', .86, 0, 2, 0, 2, { s: 1.35 * X.k ** .5, back: 1, f: .1, lit: '200,240,255' }); X.snd('perfect', 1.1); }], ...seq(6, .3, .08, (X, i) => { X.toss(-44, -8, ...AT[i], .5 - i * .06); X.tap(AT[i][1], 1.4 + i * .05); X.snd('glint', 1.2 + i * .08); }), [.82, X => X.splinter(.18)]], hit: X => { X.panes(60); X.shards(20); X.pulse(70); X.wht(.45); X.ring(0, 90); X.kick(12); X.snd('shield', 1.2); X.snd('shield', .8); X.snd('crit', 1); }
  }, { // nobody sees her move
    tr: [[0, 'defend', 0, 1, -58, -58, 0, 0], [.24, 'a1', 1, 1, -58, 50, 0, 0, { ghost: 1, e: 'in' }], [.4, 'defend', 2, 2, 52, 54, 0, 0], [.9, 'sp', 4, 4, 54, 54, 0, 0]],
    cu: [dim, [.28, X => { X.cut(0, 0, 0, 180, 3); X.snd('swing', 1.6); }], ...seq(12, .46, .036, (X, i) => { X.cut(YS[i % 10] * .5, YS[(i * 3) % 10], i * 1.9, 60, 2.4); if (i % 3 === 0) X.tap(YS[i % 10], 1.6); if (i % 2) X.snd('glint', 1.4 + i * .05); })], hit: X => { X.panes(34); for (let i = 0; i < 9; i++) X.cut(YS[i] * .6, YS[(i * 7) % 10], i * .7, 90, 4); X.fan(50, 0, 0, -1.57, 1.8); X.pulse(60); X.wht(.3); X.kick(11); X.snd('shield', 1); X.snd('crit', .7); }
  }]
};
