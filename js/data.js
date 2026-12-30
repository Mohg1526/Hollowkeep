// Fighters, loot, heirs. Frame numbers point into art/atlas.json.
// A move: [animation, wind-up frames, follow-through frames, answer, damage x, reach, extra]
// answer: U = overhead blow, swipe up. D = rising blow, swipe down. R = sweep or thrust, swipe right. x = cannot be parried, dodge it.
const n = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const mv = (a, w, h, d, k = 1, r = 46, o = {}) => ({ a, w, h, d, k, r, ...o });
// A string is a list of [move, wind-up seconds, flag]. Flag f = a fake that never lands. c = he powers up: hit him before he finishes.
export const FOES = {
  skeleton: { name: 'Rattlebones', t: 1, hp: 300, dmg: 15, po: 62, mv: { s: mv('a1', n(0, 5), [6, 7], 'R'), u: mv('a2', n(0, 5), [6, 7], 'D'), b: mv('a3', [0, 0, 1, 2], [3, 4, 5], 'x', .8, 34) }, st: [[['s', 1.05]], [['u', 1]], [['s', .95], ['u', .75]], [['b', 1.1]], [['u', .95], ['s', .7], ['b', .95]]] },
  brigand: { name: 'Cutpurse Vale', t: 1, hp: 290, dmg: 14, po: 60, mv: { o: mv('a1', [0, 1], [2, 3], 'U'), s: mv('a2', [0, 1], [2, 3], 'R'), u: mv('a3', [0, 1], [2, 3], 'D') }, st: [[['o', .95]], [['s', .9]], [['o', .85], ['s', .65]], [['s', .8], ['u', .65]], [['o', .7, 'f'], ['u', .75]], [['o', .85], ['s', .6], ['u', .6]]] },
  captain: { name: 'Captain Orsk', t: 1, hp: 340, dmg: 17, po: 70, mv: { s: mv('a1', [0, 1], [2, 3], 'R', 1, 54), u: mv('a2', [0, 1], [2, 3], 'D', 1, 54), o: mv('a3', [0, 1, 2], [3, 4], 'U', 1.25, 52) }, st: [[['s', 1.1]], [['o', 1.3]], [['s', 1], ['u', .8]], [['u', .9], ['o', 1.05]], [['s', .9], ['u', .7], ['o', 1.1]]] },
  oni: { name: 'The Red Mask', t: 2, hp: 540, dmg: 17, po: 78, mv: { u: mv('a1', [0, 1], [2, 3], 'D'), o: mv('a2', [0, 1], [2, 3], 'U'), x: mv('walk', [2, 2, 3, 3], [4, 5, 6], 'x', .9, 22, { fast: 1 }) }, st: [[['u', .7], ['o', .5]], [['o', .7], ['u', .5]], [['u', .65], ['o', .5], ['x', .75]], [['o', .55, 'f'], ['o', .6]], [['u', .65], ['o', .46], ['u', .46], ['o', .5]], [['x', .85], ['u', .55]]] },
  knight: { name: 'The Ashen Knight', t: 2, hp: 620, dmg: 21, po: 92, mv: { u: mv('a1', [0, 1, 2], [3, 4, 5, 6], 'D'), o: mv('a2', [0, 1, 2], [3, 4, 5, 6], 'U', 1.2, 50), x: mv('a2', [0, 0, 1, 2], [3, 4, 5, 6], 'x', 1.4, 50) }, st: [[['u', .85], ['o', .75]], [['o', 1.25]], [['o', .7, 'f'], ['u', .7]], [['u', .8], ['u', .6], ['o', .95]], [['x', 1.2]], [['c', 2.2, 'c']]] },
  huntress: { name: 'The Thorn Huntress', t: 2, hp: 520, dmg: 16, po: 76, mv: { u: mv('a1', [0, 1, 2], [3, 4], 'D', 1, 50), o: mv('a2', [0, 1, 2], [3, 4], 'U', 1, 50), t: mv('a3', [0, 1], [2, 2, 2], 'R', 1.1, 52) }, st: [[['u', .75], ['o', .55]], [['t', .75], ['t', .5]], [['u', .7], ['o', .5], ['t', .6]], [['t', .5, 'f'], ['u', .65]], [['o', .6, 'f'], ['t', .55]], [['t', .7], ['u', .5], ['o', .5], ['t', .5]]] },
  mercenary: { name: 'Bram of Four Blades', t: 2, hp: 600, dmg: 19, po: 86, mv: { s: mv('a1', [0, 1], [2, 3], 'R'), o: mv('a2', [0, 1], [2, 3], 'U', 1.2, 54), t: mv('a3', [0, 1], [2, 3], 'R', 1, 58), m: mv('a4', [0, 1], [2, 3], 'x', 1.5, 54) }, st: [[['s', .8], ['o', .75]], [['t', .7], ['t', .5]], [['m', 1.15]], [['o', .6, 'f'], ['t', .6]], [['s', .75], ['t', .55], ['m', .95]], [['o', .7, 'f'], ['m', .8]]] },
  ronin: { name: 'The Wandering Ronin', t: 2, hp: 540, dmg: 22, po: 80, mv: { u: mv('a1', [0, 1, 2, 3], [4, 5], 'D', 1, 50), s: mv('a2', [0, 1, 2, 3], [4, 5], 'R', 1.1, 52) }, st: [[['u', 1.35]], [['u', .6], ['s', .5]], [['u', 1.1], ['s', .95]], [['s', .55, 'f'], ['s', 1]], [['u', .6], ['s', .48], ['u', .95]]] },
  giantblade: { name: 'Dao the Mountain', t: 3, hp: 1050, dmg: 28, po: 112, mv: { o: mv('a1', [0, 1, 2, 3], [4, 5, 6], 'U', 1.2, 52), u: mv('a2', [0, 1, 2], [3, 4, 5], 'D', 1, 50), s: mv('a3', n(0, 5), [6, 7, 8], 'R', 1, 50), x: mv('a1', [0, 1, 2, 3], [4, 5, 6], 'x', 1.5, 52) }, st: [[['o', 1.05], ['u', .65]], [['o', .95], ['u', .6], ['s', .8]], [['o', .7, 'f'], ['s', .75]], [['x', 1.1], ['u', .6]], [['o', 1.3], ['u', .5], ['s', .7], ['x', .9]], [['c', 2.3, 'c']]] },
  storm: { name: 'Stormbrand', t: 3, hp: 900, dmg: 23, po: 104, mv: { s: mv('a1', [0, 1, 2, 3], [4, 5, 6], 'R', 1, 48), u: mv('a2', [0, 1], [2, 3, 4, 5], 'D', 1, 52), o: mv('a3', [0, 1, 2, 3], [4, 5, 6, 7], 'U', 1.2, 54), x: mv('idle', [0, 2, 4], [5, 6, 7], 'x', 1.2, 0, { fx: 'bolt' }) }, st: [[['s', .7], ['u', .5], ['o', .65]], [['x', .9], ['s', .6]], [['s', .5, 'f'], ['x', .7]], [['o', .7], ['x', .7], ['x', .55]], [['s', .6], ['u', .45], ['o', .55], ['x', .7]], [['c', 2, 'c']]] },
  king: { name: 'The Drowned King', t: 3, hp: 980, dmg: 24, po: 108, mv: { s: mv('a1', [0, 1], [2, 3], 'R', 1, 52), u: mv('a2', [0, 1], [2, 3], 'D', 1, 58), o: mv('a3', [0, 1], [2, 3], 'U', 1.2, 54) }, st: [[['s', .7], ['u', .5], ['o', .6]], [['o', 1.3]], [['s', .55, 'f'], ['s', .5, 'f'], ['o', .6]], [['s', .65], ['u', .45], ['s', .5], ['u', .45]], [['u', .5, 'f'], ['o', .55], ['s', .6]], [['o', .7], ['o', .5], ['u', .6]]] },
  warlock: { name: 'Nocturne', t: 3, hp: 860, dmg: 24, po: 100, mv: { u: mv('a1', [0, 1, 2], [3, 4, 5, 6, 7], 'D', 1, 58), o: mv('a2', [0, 1, 2, 3], [4, 5, 6, 7], 'U', 1, 60), x: mv('idle', [0, 2, 4], [5, 6, 7], 'x', 1.1, 0, { fx: 'dark' }) }, st: [[['u', .8], ['o', .65]], [['x', .85], ['x', .65]], [['o', .6, 'f'], ['x', .7]], [['u', .7], ['x', .65], ['o', .7]], [['c', 2, 'c']], [['o', .7], ['u', .55], ['o', .55], ['x', .7]]] },
  butcher: { name: 'The Ember Butcher', boss: 1, t: 1, hp: 760, dmg: 21, po: 104, home: 116, big: 1, mv: { o: mv('a1', n(1, 8), n(9, 14), 'U', 1, 72), u: mv('a1', [12, 11, 11], [9, 8, 7, 6], 'D', 1, 72), x: mv('idle', [0, 2, 4], [5, 0], 'x', 1.1, 0, { fx: 'pillar' }) },
    st: [[['o', 1.2]], [['o', 1.05], ['u', .8]], [['x', 1.1]], [['o', .85, 'f'], ['o', .9]]], st2: [[['o', .95], ['u', .65], ['o', .85]], [['x', .9], ['x', .7]], [['o', .7, 'f'], ['u', .7]], [['c', 2.2, 'c']], [['o', .9], ['u', .6], ['x', .85]]] },
  gorak: { name: 'Gorak the Chained', boss: 1, t: 2, hp: 1350, dmg: 25, po: 124, home: 114, big: 1, idle: ['a1', [0, 15, 14, 15], 3], mv: { s: mv('a1', [0, 1, 2, 3], [4, 5, 6], 'R', 1, 66), o: mv('a1', [6, 7, 8, 9], [10, 11, 12, 13, 14], 'U', 1.2, 62), u: mv('a1', [13, 12, 12], [11, 10, 9], 'D', 1, 62), x: mv('a1', [0, 15, 15], [0, 0], 'x', 1.2, 30, { fast: 1 }) },
    st: [[['s', .95], ['o', .8]], [['s', 1.25]], [['x', 1.05]], [['s', .85], ['o', .7], ['u', .7]], [['s', .6, 'f'], ['x', .8]]], st2: [[['s', .75], ['o', .6], ['u', .55], ['s', .7]], [['x', .85], ['s', .65]], [['o', .65, 'f'], ['s', .6]], [['c', 2.1, 'c']], [['x', .8], ['x', .6], ['o', .7]]] },
  hollow: { name: 'The Hollow King', boss: 1, t: 3, hp: 2300, dmg: 27, po: 140, home: 114, big: 1, fly: 1, mv: { o: mv('idle', [0, 1, 2, 3], [4, 5], 'U', 1, 0, { ghost: 1 }), u: mv('idle', [0, 1, 2, 3], [4, 5], 'D', 1, 0, { ghost: 1 }), s: mv('idle', [0, 1, 2, 3], [4, 5], 'R', 1, 0, { ghost: 1 }), x: mv('a1', n(0, 6), [7, 8, 9, 10], 'x', 1.3, 74), d: mv('idle', [0, 2, 4], [5, 0], 'x', 1, 0, { fx: 'dark' }) },
    st: [[['o', .8], ['s', .6]], [['u', .8], ['o', .6]], [['x', 1.15]], [['s', .75], ['u', .55], ['o', .55]], [['d', .85], ['s', .65]], [['o', .55, 'f'], ['x', .9]]], st2: [[['o', .65], ['u', .5], ['s', .5], ['o', .5]], [['x', .9], ['d', .7]], [['s', .5, 'f'], ['u', .55], ['s', .5]], [['c', 2, 'c']], [['d', .7], ['o', .55], ['d', .6], ['s', .55]]] },
  // the other boss each boss floor can hold
  cinder: { name: 'Mother Cinder', boss: 1, sc: 1.35, t: 1, hp: 700, dmg: 19, po: 96, aura: '255,120,40', mv: { s: mv('a1', [0, 2, 4, 6], n(0, 7), 'R', 1, 60, { wa: 'idle' }), o: mv('idle', [0, 2, 4, 6], [5, 0], 'U', 1, 0, { ghost: 1, ic: 'SW_ember', gc: ['#ffb02e', '255,140,50'] }), x: mv('idle', [0, 3, 6], [5, 0], 'x', 1, 0, { fx: 'pillar' }) },
    st: [[['s', 1.15]], [['o', 1.05], ['s', .8]], [['x', 1.05]], [['x', .95], ['x', .75]], [['s', .8, 'f'], ['o', .85]]], st2: [[['x', .85], ['x', .65], ['s', .75]], [['o', .85], ['o', .65], ['s', .7]], [['c', 2.2, 'c']], [['s', .7, 'f'], ['x', .75]], [['s', .85], ['o', .65], ['x', .8]]] },
  witch: { name: 'Vesna, Bone Witch', boss: 1, sc: 1.35, t: 2, hp: 1180, dmg: 23, po: 116, aura: '170,90,255', mv: { s: mv('a1', [1, 2, 3, 4, 5, 6], [7, 8, 9, 10, 11, 12], 'R', 1, 0), o: mv('a1', [1, 2, 3, 4], [5, 6, 7], 'U', 1, 0, { ghost: 1, ic: 'SW_leech', gc: ['#dc8cff', '200,80,255'] }), u: mv('a1', [1, 2, 3, 4], [5, 6, 7], 'D', 1, 0, { ghost: 1, ic: 'SW_leech', gc: ['#dc8cff', '200,80,255'] }), x: mv('idle', [0, 3, 6], [7, 8], 'x', 1.1, 0, { fx: 'dark' }) },
    st: [[['o', .9], ['s', .75]], [['u', .85], ['o', .7]], [['x', 1]], [['s', .65, 'f'], ['s', .8]], [['s', .85], ['x', .75]]], st2: [[['o', .7], ['u', .58], ['o', .55], ['s', .65]], [['x', .8], ['x', .6], ['u', .65]], [['c', 2, 'c']], [['u', .55, 'f'], ['o', .6], ['x', .7]], [['s', .7], ['u', .55], ['s', .6]]] },
  firstking: { name: 'Aldous, the First King', boss: 1, sc: 1.35, t: 3, hp: 2050, dmg: 25, po: 136, aura: '255,215,120', mv: { u: mv('a1', [0, 1, 2], [3, 4, 5], 'D', 1, 50), s: mv('a2', [0, 1, 2], [3, 4, 5], 'R', 1, 56), o: mv('idle', [0, 1, 2, 3], [4, 5], 'U', 1.1, 0, { ghost: 1, ic: 'SW_royal', gc: ['#ffe08a', '255,215,120'] }), x: mv('a1', [0, 0, 1, 2], [3, 4, 5], 'x', 1.4, 40), b: mv('idle', [0, 2, 4], [5, 0], 'x', 1, 0, { fx: 'bolt' }) },
    st: [[['s', .75], ['u', .6]], [['o', .8], ['s', .6]], [['x', 1.05]], [['u', .7], ['s', .55], ['u', .5]], [['s', .55, 'f'], ['o', .6]], [['b', .85], ['s', .6]]], st2: [[['s', .6], ['u', .48], ['s', .48], ['o', .55]], [['b', .75], ['b', .6], ['x', .75]], [['u', .5, 'f'], ['s', .5, 'f'], ['o', .6]], [['c', 2, 'c']], [['o', .6], ['o', .5], ['u', .5], ['s', .5]], [['x', .8], ['u', .5], ['s', .5]]] },
  // and the third
  pyre: { name: 'Skarn, the Pyre Beast', boss: 1, sc: 1.45, t: 1, hp: 730, dmg: 20, po: 100, aura: '255,70,40', mv: { s: mv('a1', [0, 1, 1, 2], [3, 3], 'R', 1, 52), o: mv('a1', [0, 1, 2], [3, 3], 'U', 1, 0, { ghost: 1, ic: 'SW_ember', gc: ['#ff8a2a', '255,110,40'] }), x: mv('a2', [0, 1, 1, 2, 2], [3, 3], 'x', 1.05, 0, { fx: 'pillar' }), r: mv('a2', [1, 2, 3], [2, 3, 3], 'x', 1.2, 36, { fast: 1 }) },
    st: [[['s', 1.15]], [['s', 1], ['o', .85]], [['x', 1.1]], [['r', 1.1], ['s', .8]], [['o', .85, 'f'], ['s', .85]]], st2: [[['r', .9], ['r', .7], ['s', .7]], [['s', .8], ['o', .65], ['s', .65]], [['c', 2.2, 'c']], [['x', .85], ['o', .7]], [['s', .7, 'f'], ['x', .75]]] },
  mare: { name: 'The Drowned Mare', boss: 1, t: 2, hp: 1260, dmg: 24, po: 120, home: 116, big: 1, aura: '70,190,255', mv: { s: mv('a1', [0, 1, 2, 3], [0, 1, 2, 3], 'R', 1.1, 56, { wa: 'idle' }), o: mv('a2', [0, 1, 2, 3], [0, 1, 3], 'U', 1.1, 60, { ha: 'a1' }), u: mv('a2', [0, 0, 1], [1, 0], 'D', 1, 0, { ghost: 1, ic: 'SW_frost', gc: ['#6fe0ff', '90,210,255'] }), x: mv('a1', [0, 1, 2, 3], [0, 1, 2, 3], 'x', 1.25, 34, { fast: 1 }) },
    st: [[['s', .95]], [['o', .95], ['s', .75]], [['x', 1.05]], [['u', .85], ['o', .7]], [['s', .6, 'f'], ['x', .8]]], st2: [[['s', .75], ['s', .6], ['o', .65]], [['x', .85], ['x', .62], ['s', .65]], [['u', .65], ['o', .6], ['u', .55]], [['c', 2.1, 'c']], [['o', .6, 'f'], ['s', .6], ['x', .7]]] },
  warden: { name: 'Mourn, the Last Warden', boss: 1, sc: 1.05, fly: 1, t: 3, hp: 2120, dmg: 26, po: 138, home: 110, aura: '90,215,255', mv: { o: mv('a1', [0, 1, 1], [2, 3], 'U', 1, 0, { ghost: 1, ic: 'SW_reap', gc: ['#8fe8ff', '110,220,255'] }), u: mv('a1', [0, 1, 1], [2, 3], 'D', 1, 0, { ghost: 1, ic: 'SW_reap', gc: ['#8fe8ff', '110,220,255'] }), s: mv('gone', [0, 1, 2, 3], [3, 4, 5], 'R', 1.1, 52, { ha: 'come' }), x: mv('gone', [1, 2, 3], [3, 4, 5], 'x', 1.3, 38, { ha: 'come' }), d: mv('a1', [1, 2, 3], [2, 3], 'x', 1, 0, { fx: 'dark' }) },
    st: [[['s', .8], ['o', .65]], [['u', .8], ['s', .6]], [['x', 1.1]], [['o', .7], ['u', .55], ['o', .55]], [['d', .85], ['s', .65]], [['o', .55, 'f'], ['x', .85]]], st2: [[['s', .62], ['o', .5], ['s', .5], ['u', .5]], [['x', .85], ['x', .62], ['s', .6]], [['u', .5, 'f'], ['o', .5, 'f'], ['s', .6]], [['c', 2, 'c']], [['d', .72], ['d', .58], ['o', .55]], [['s', .55], ['x', .65], ['s', .52]]] },
  // your own last heir, still walking the halls with the sword he fell with
  wraith: { name: 'A fallen heir', t: 9, hp: 560, dmg: 18, po: 84, home: 100, aura: '120,220,255', mv: { o: mv('combo', [1, 2, 3], [4, 5, 6, 7], 'U', 1.1, 46), s: mv('combo', [17, 17, 8], [9, 10, 11], 'R', 1, 46), u: mv('combo', [18, 19, 21], [0, 1, 2], 'D', 1, 44, { ha: 'up' }), x: mv('combo', [12, 12, 13], [14, 15, 16], 'x', 1.3, 44) },
    st: [[['o', .85], ['s', .65]], [['s', .75], ['u', .6]], [['o', .6, 'f'], ['s', .65]], [['x', 1]], [['u', .75], ['o', .6], ['s', .6]], [['x', .85], ['u', .6]]] }
};
export const BOSSES = { 3: ['butcher', 'cinder', 'pyre'], 6: ['gorak', 'witch', 'mare'], 10: ['hollow', 'firstking', 'warden'] }, TOP = 10;
export const MODS = { swift: ['Swift', 'Attacks faster'], brute: ['Brutal', 'Hits much harder'], stone: ['Stoneblood', 'Hard to break'], leech: ['Bloodfed', 'Heals when it hurts you'] };
export const zone = d => { const k = (d - 1) % TOP; return k < 3 ? 0 : k < 6 ? 1 : k < 9 ? 2 : 3; };
export const ZONES = ['The drowned hall', 'The bone chapel', 'The burning hall', 'The hollow throne'];
// Swords: d damage, s seconds per swing
export const SWORDS = {
  heir: { n: 'Family blade', i: 'SW_heir', d: 12, s: .2, t: 'Each hit in one opening lands harder than the last.' },
  rapier: { n: 'Duelist\'s rapier', i: 'SW_rapier', d: 13, s: .17, t: 'Right after a parry you can stab between his blows.' },
  cleaver: { n: 'Butcher\'s cleaver', i: 'SW_cleaver', d: 18, s: .3, t: 'Swipe and keep holding to wind up a huge blow. Let go to strike.' },
  ember: { n: 'Emberfang', i: 'SW_ember', d: 11, s: .2, t: 'Cuts burn. Every 5th cut explodes.' },
  storm: { n: 'Stormneedle', i: 'SW_storm', d: 11.5, s: .19, t: 'Hits and parries charge it. Every 5th calls lightning.' },
  leech: { n: 'Thirsting edge', i: 'SW_leech', d: 11, s: .2, t: 'Lost health can be won back: strike fast after you are hurt.' },
  glass: { n: 'Glass edge', i: 'SW_glass', d: 14, s: .19, t: 'Each perfect parry sharpens it, up to +100%. Getting hurt blunts it. You take 25% more.' },
  frost: { n: 'Winterbite', i: 'SW_frost', d: 11, s: .2, t: 'Cuts chill them. Five cuts freeze them solid, but they must thaw before you can chill them again.' },
  echo: { n: 'Echo blade', i: 'SW_echo', d: 11, s: .2, t: 'Every parry strikes back. Swipe from afar to throw a blade of light.' },
  royal: { n: 'Kingsbane', i: 'SW_royal', d: 12, s: .21, t: 'Perfect parries earn crowns. Each one makes your next finisher 40% stronger.' },
  // the Mauler's hammers
  quartz: { ch: 'maul', n: 'Crystal maul', i: 'SW_quartz', d: 11.5, s: .3, t: 'A full swing bursts crystals out of the ground. They hit almost twice as hard as other hammers\' bursts.' },
  forge: { ch: 'maul', as: 'ember', n: 'Forge hammer', i: 'SW_forge', d: 10, s: .3, t: 'Swings set them on fire. A full one makes the ground erupt and burns far hotter.' },
  thunder: { ch: 'maul', as: 'storm', n: 'Thunder drum', i: 'SW_thunder', d: 10, s: .28, t: 'A full swing booms like a drum. Every 3rd wound-up swing calls lightning.' },
  quake: { ch: 'maul', n: 'Earthshaker', i: 'SW_quake', d: 13, s: .36, t: 'Slow to wind up. A full swing throws up stone and smashes a big chunk of their guard.' },
  gavel: { ch: 'maul', n: 'Judge\'s gavel', i: 'SW_gavel', d: 9.5, s: .22, t: 'Light. Winds up much faster. A full swing brings a giant one down on them.' },
  anvil: { ch: 'maul', as: 'leech', n: 'Soul anvil', i: 'SW_anvil', d: 10, s: .3, t: 'Smashing through a blow heals you, more the longer you wound up. A full swing lets the souls out.' },
  // the Archer's bows
  yew: { ch: 'archer', n: 'Yew bow', i: 'SW_yew', d: 14, s: .22, t: 'The last arrow of a full quiver hits for triple. Fill it up again to ready the next one.' },
  thorn: { ch: 'archer', n: 'Briarwood', i: 'SW_thorn', d: 12.5, s: .22, t: 'Every 4th arrow roots them in vines and leaves them open.' },
  flint: { ch: 'archer', as: 'ember', n: 'Firebird', i: 'SW_flint', d: 10, s: .22, t: 'Arrows set them on fire, and keep feeding the flames.' },
  fan: { ch: 'archer', n: 'Threefold bow', i: 'SW_fan', d: 11, s: .26, t: 'Shoots three arrows at once.' },
  siege: { ch: 'archer', n: 'Siege bow', i: 'SW_siege', d: 15, s: .3, t: 'Swipe and keep holding to draw it all the way. Let go to fire a wall breaker.' },
  huntress: { ch: 'archer', as: 'rapier', n: 'Moonhunter', i: 'SW_huntress', d: 12, s: .2, t: 'Carries 8 arrows, and a perfect parry gives back 2.' },
  // the Mage's staves
  tide: { ch: 'mage', n: 'Tidecaller', i: 'SW_tide', d: 10, s: .22, t: 'Swipe up, down and sideways in any order: three different elements in a row make a great wave.' },
  sun: { ch: 'mage', as: 'ember', n: 'Sunstaff', i: 'SW_sun', d: 11, s: .22, t: 'Up swipes burn twice as hot. Every 4th one explodes.' },
  rime: { ch: 'mage', as: 'frost', n: 'Icebloom', i: 'SW_rime', d: 10.5, s: .22, t: 'Down swipes chill deeper. Three in a row freeze them solid.' },
  rod: { ch: 'mage', as: 'storm', n: 'Thunder rod', i: 'SW_rod', d: 12, s: .21, t: 'Sideways swipes charge it. Every 4th calls lightning.' },
  blood: { ch: 'mage', as: 'leech', n: 'Heartstone', i: 'SW_blood', d: 11, s: .22, t: 'Every 3rd hit gives you back 3 health.' },
  reap: { ch: 'mage', n: 'Soul reaper', i: 'SW_reap', d: 12, s: .25, t: 'After you cast a spell, your next 5 hits do double.' }
};
// What each fighter starts with, and what they call it
export const START = { heir: 'heir', maul: 'quartz', archer: 'yew', mage: 'tide' }, ARM = { heir: ['sword', 'A sword', 'swords'], maul: ['hammer', 'A hammer', 'hammers'], archer: ['bow', 'A bow', 'bows'], mage: ['staff', 'A staff', 'staves'] };
export const armsOf = ch => Object.keys(SWORDS).filter(k => (SWORDS[k].ch || 'heir') === ch);
/** the same find, made for another fighter's hands */
export const fits = (id, ch) => { const L = armsOf(ch); if (L.includes(id)) return id; const o = armsOf(SWORDS[id]?.ch || 'heir').indexOf(id); return o < 1 ? L[0] : L[1 + o % (L.length - 1)]; };
// Two finishers for every weapon: name, seconds it lasts, second the big blow lands. The moves themselves are in finish.js.
export const FIN = {
  heir: [['Oathkeeper', 1.2, .78], ['Four Winds', 1.3, .86]], rapier: [['Hundred Needles', 1.3, .97], ['The Last Word', 1.25, .8]], cleaver: [['Guillotine', 1.25, .76], ['Carve', 1.4, .98]], ember: [['Firestorm', 1.15, .73], ['Phoenix Rise', 1.25, .44]], storm: [['Skyfall', 1.2, .84], ['Thunderstep', 1.25, .94]],
  leech: [['Red Harvest', 1.3, .92], ['Impale', 1.25, .94]], glass: [['Shatter', 1.15, .84], ['Hall of Mirrors', 1.1, .7]], frost: [['Winter Grave', 1.2, .66], ['Stillness', 1.2, .74]], echo: [['Thrice Told', 1.3, .95], ['Bell Toll', 1.25, .9]], royal: [['Judgement', 1.25, .82], ['Crownfall', 1.3, .94]],
  quartz: [['Geode', 1.3, .82], ['Mountain Heart', 1.45, 1]], forge: [['Hammerfall', 1.25, .8], ['White Heat', 1.45, 1.04]], thunder: [['Thunderclap', 1.25, .8], ['Drum Roll', 1.45, 1.08]], quake: [['Landslide', 1.4, .96], ['Aftershock', 1.4, .74]], gavel: [['Case Closed', 1.2, .8], ['Order! Order!', 1.4, 1.04]], anvil: [['Soul Splitter', 1.35, .9], ['Last Toll', 1.45, 1.02]],
  yew: [['The Long Goodbye', 1.2, .8], ['Last Light', 1.35, .84]], thorn: [['Briar Crown', 1.3, .86], ['Overgrown', 1.35, .9]], flint: [['Burning Sky', 1.4, .98], ['Firebird Rising', 1.35, .84]], fan: [['Full Quiver', 1.4, 1], ['Threefold Fall', 1.25, .82]], siege: [['Wall Breaker', 1.35, .92], ['The Sky Falls', 1.4, 1.02]], huntress: [['Silver Rain', 1.4, 1], ['Moonshot', 1.35, .92]],
  tide: [['Tidefall', 1.5, .98], ['Undertow', 1.35, .82]], sun: [['High Noon', 1.5, .98], ['Sunburst', 1.35, .9]], rime: [['Glacier', 1.3, .7], ['First Snow', 1.4, .96]], rod: [['Skybreaker', 1.35, .9], ['Chain Lightning', 1.35, 1]], blood: [['Red Tide', 1.35, .82], ['Heartstopper', 1.3, .86]], reap: [['Harvest', 1.25, .74], ['Last Rites', 1.35, .96]]
};
// The colours a sword throws: sparks, light, the sweep of the blade
export const HUE = {
  heir: [['#ffffff', '#cfe0f5', '#8fa6c4'], '200,225,255', '#eaf4ff'], rapier: [['#ffffff', '#fff2c0', '#ffcf4a'], '255,240,200', '#ffffff'], cleaver: [['#ffffff', '#e2483a', '#8f1f24'], '255,120,100', '#ffd9cf'], ember: [['#fff3a8', '#ffb02e', '#e8431c'], '255,140,50', '#ffb04a'], storm: [['#ffffff', '#ffe75a', '#8fd0ff'], '255,235,120', '#fff08a'],
  leech: [['#ff3b5c', '#d06bff', '#6b3596'], '200,80,255', '#dc8cff'], glass: [['#ffffff', '#d8f8ff', '#96def0'], '190,245,255', '#d8f8ff'], frost: [['#ffffff', '#9be8ff', '#3f9be0'], '120,210,255', '#9be8ff'], echo: [['#fff2b0', '#ffd766', '#e8a52a'], '255,205,90', '#ffe08a'], royal: [['#ffffff', '#ffcf3f', '#b48cff'], '255,235,170', '#fff0b8'],
  quartz: [['#e6fff8', '#7ff0c8', '#ff9ad0'], '150,255,220', '#c8fff0'], forge: [['#fff3a8', '#ffb02e', '#e8431c'], '255,140,50', '#ffb04a'], thunder: [['#ffffff', '#ffe75a', '#6a8af0'], '255,235,120', '#fff08a'], quake: [['#e8e0d0', '#b8a890', '#7ab84a'], '225,215,190', '#e8e0d0'], gavel: [['#fff6d0', '#ffd87a', '#c8923a'], '255,225,140', '#ffe9a8'], anvil: [['#f4dcff', '#c87aff', '#6a3ca0'], '200,120,255', '#dca0ff'],
  yew: [['#fffbe0', '#ffe58a', '#d99a3a'], '255,230,150', '#fff1a0'], thorn: [['#f0ffc0', '#a8f05a', '#3f9a3a'], '160,240,90', '#c8f07a'], flint: [['#fff3a8', '#ffb02e', '#e8431c'], '255,140,50', '#ffb04a'], fan: [['#ffffff', '#ffe9a0', '#e8a52a'], '255,235,160', '#fff2c0'], siege: [['#ffffff', '#d0dcf0', '#8fa2c4'], '210,225,255', '#e8eef8'], huntress: [['#ffffff', '#e2ccff', '#8a6ad0'], '200,170,255', '#e2ccff'],
  tide: [['#e8ffff', '#6de6f2', '#3f7ac8'], '110,220,255', '#8ff0ff'], sun: [['#fff3a8', '#ffb02e', '#e8581c'], '255,170,60', '#ffc83a'], rime: [['#ffffff', '#c8f0ff', '#5aa8e0'], '170,225,255', '#c8f0ff'], rod: [['#ffffff', '#ffe75a', '#a070e0'], '215,180,255', '#ffe75a'], blood: [['#ffc0c8', '#ff4a60', '#9a1830'], '255,70,90', '#ff6a7a'], reap: [['#f0fff0', '#9cf0b8', '#2f8a70'], '130,240,180', '#b8ffcc']
};
export const RINGS = {
  heart: { n: 'Ruby heart', i: 'I_Ruby', t: 'Every fight you win gives you 3 more health for the rest of the climb.' }, stone: { n: 'Whetstone', i: 'I_Rock05', t: 'Weapon damage +18%.' }, cat: { n: 'Cat\'s eye', i: 'I_Opal', t: 'The first blow of every attack comes slower.' },
  iron: { n: 'Iron fist', i: 'W_Fist005', t: 'Parries and dodges break guards 25% faster.' }, feather: { n: 'Raven feather', i: 'I_Feather01', t: 'Perfect dodges do not use up a dodge.', one: 1 }, riposte: { n: 'Riposte ring', i: 'Ac_Ring02', t: 'A perfect parry on their last blow leaves them open much longer.' },
  blood: { n: 'Bloodstone', i: 'I_Agate', t: 'Finishers heal you 10.' }, cinder: { n: 'Cinder charm', i: 'S_Fire03', t: 'Parrying sets the enemy on fire.' }, coil: { n: 'Storm coil', i: 'S_Thunder06', t: 'Perfect dodges strike them with lightning.' },
  axe: { n: 'Headsman\'s knot', i: 'W_Axe010', t: 'Any hit finishes them off once they are below a tenth of their health.', one: 1 }, glassh: { n: 'Hourglass', i: 'I_Clock', t: 'Dodges come back 60% faster.' }, choir: { n: 'Choir bell', i: 'Ac_Medal01', t: 'Magic fills 35% faster.' },
  buckler: { n: 'Heavy buckler', i: 'E_Metal06', t: 'Your shield slowly repairs itself.' }, thorn: { n: 'Thorned mail', i: 'S_Poison08', t: 'Blocking hurts the attacker.' }, clover: { n: 'Clover', i: 'I_Clover', t: '1 in 10 hits on you simply miss.' },
  rage: { n: 'Last breath', i: 'S_Buff14', t: 'Below a third of your health, +50% damage.' }, phoenix: { n: 'Phoenix plume', i: 'I_Feather02', t: 'Once, get back up with 40 health instead of dying.', one: 1 }, crown: { n: 'Flawless crown', i: 'S_Holy08', t: 'The first hit you would take in every fight does nothing.', one: 1 }, tinder: { n: 'Dry tinder', i: 'I_Torch02', t: 'Burning enemies do 20% less damage.', one: 1 }
};
export const SPELLS = {
  flame: { n: 'Pillar of flame', i: 'S_Fire04', t: 'Burns hard and keeps burning.' }, bolt: { n: 'Thunderbolt', i: 'S_Thunder02', t: 'Interrupts anything and stuns for a moment.' }, grasp: { n: 'Dark grasp', i: 'S_Shadow05', t: 'Drains life. Heals you 14.' }, bomb: { n: 'Guardbreaker', i: 'S_Fire06', t: 'Smashes a big chunk of their guard.' }, slow: { n: 'Held breath', i: 'S_Wind04', t: 'Slows the enemy for 4 seconds.' }
};
// What each fighter can start a climb with: only good things, nobody shares, and each has an outfit of its own (its place in the list).
// The first three are there from the start. Beating the bosses on floors 3, 6 and 10 adds the fourth, fifth and sixth: more to pick from, not stronger.
export const STARTS = { heir: ['iron', 'fencer', 'breaker', 'unyield', 'shrewd', 'venge'], maul: ['giant', 'eager', 'braced', 'shard', 'echoing', 'demol'], archer: ['prepared', 'nimblef', 'keeneye', 'wary', 'ambush', 'forager'], mage: ['enduring', 'radiant', 'kindled', 'frostborn', 'learned', 'warded'] };
export const TRAITS = {
  none: { n: 'No quirks', t: 'Steady hands, plain weapon.' },
  iron: { n: 'Ironclad', t: 'Shield +50.', shield: 50 }, fencer: { n: 'Fencer', t: 'Perfect parries are easier to land.', win: .04 }, breaker: { n: 'Breaker', t: 'Finishers do 50% more damage.', fin: .5 },
  unyield: { n: 'Unyielding', t: 'Below a third of your health, you take 40% less damage.', tough: .6 }, shrewd: { n: 'Shrewd', t: 'Picks from 4 rewards instead of 3.', more: 1 }, venge: { n: 'Vengeful', t: 'After you get hurt, your next hit does triple damage.', venge: 1 },
  giant: { n: 'Giant', t: '+15 health.', max: 15 }, eager: { n: 'Eager', t: 'Winds up 15% faster.', quick: .85 }, braced: { n: 'Braced', t: 'While wound up, a hit does only half its damage.', brace: .5 },
  shard: { n: 'Shatterer', t: 'What a full swing sets off, half a wind-up sets off too.', half: 1 }, echoing: { n: 'Relentless', t: 'After a full swing, the next one starts half wound up.', echo: 1 }, demol: { n: 'Demolisher', t: 'Broken enemies stay down 2 seconds longer.', down: 2 },
  prepared: { n: 'Prepared', t: 'Carries 3 more arrows.', quiver: 3 }, nimblef: { n: 'Nimble', t: 'Every parry gives an arrow back, not only perfect ones.', fletch: 1 }, keeneye: { n: 'Hawkeyed', t: '20% chance to hit for double.', crit: .2 },
  wary: { n: 'Wary', t: 'One more dodge.', pips: 1 }, ambush: { n: 'Ambusher', t: 'The first arrow in every fight does three times the damage.', first: 3 }, forager: { n: 'Forager', t: 'Carries one more flask.', flask: 1 },
  enduring: { n: 'Enduring', t: 'Heals 6 health after every fight.', mend: 6 }, radiant: { n: 'Radiant', t: 'Starts every fight with a spell ready.', ready: 1 }, kindled: { n: 'Kindled', t: 'Your fire burns 60% hotter.', fire: .6 },
  frostborn: { n: 'Frostborn', t: 'Down swipes chill twice as deep.', cold: 1 }, learned: { n: 'Learned', t: 'Your first spell starts at level 2.', splv: 1 }, warded: { n: 'Warded', t: 'Has a shield. Hold to block with a wall of ice.', shield: 60 },
  // only for climbs begun before every fighter had starts of their own
  stout: { n: 'Stout', t: '+30 health, but one less dodge.', max: 30, pips: -1 }, reckless: { n: 'Reckless', t: '+25% damage, but takes 20% more.', dmg: .25, take: .2 }, duelist: { n: 'Duelist', t: 'Easier perfect parries, but no shield.', win: .05, shield: -999 },
  bookish: { n: 'Bookish', t: 'Starts with a spell, but hits 12% softer.', dmg: -.12, spell: 1 }, pious: { n: 'Pious', t: 'One extra flask, but 15 less health.', flask: 1, max: -15 }, lucky: { n: 'Lucky', t: '15% chance to hit double, but a weak shield.', crit: .15, shield: -40 }, stubborn: { n: 'Stubborn', t: 'Gets back up once, but carries no flasks.', revive: 1, flask: -9 },
  nimble: { n: 'Nimble', t: 'Dodges come back twice as fast, but 15 less health.', regen: 1, max: -15 }, greedy: { n: 'Greedy', t: 'Picks from 4 rewards, but 20 less health.', max: -20, more: 1 }, hothead: { n: 'Hothead', t: 'Starts with a Cinder charm, but one less flask.', ring: 'cinder', flask: -1 }, stoneskin: { n: 'Stoneskinned', t: 'Shield +60, but swings slower.', shield: 60, slow: .05 }
};
export const NAMES = {
  heir: 'Aldric Brannon Cedric Edda Garrick Gwen Hedda Isolde Maren Osric Roland Rowan Tamsin Ulric Bertram Elke', maul: 'Torvald Grimar Halvard Orm Ketil Bjarke Ulf Eskil Ragnar Sten Hakon Leif Gunnar Sigurd Arvid Frode',
  archer: 'Aelion Faelar Sylwen Ithiel Nimri Thalas Elowen Caelis Liriel Arannis Myrra Vaelin Eirwen Saelith Orlen Wren', mage: 'Morwenna Ondine Marisol Nerida Cordelia Thessaly Oriane Sabine Pelagia Isaura Celestine Vivienne Lorelei Melusine Delphine Coralie'
};
// The outfits. The Swordsman's turn his reds to another colour; the others swap exact colours.
export const LOOKS = [['Crimson', 0], ['Cobalt', 215], ['Verdant', 110], ['Violet', 265], ['Ash', -1], ['Gold', 32]];
export const SKINS = {
  maul: ['327da3 23346d 325690 4db0c8 73dddc b5fff3 bc3e5b 8f2742 8e1f4b', 'a83a2e 4a1a22 7a2430 d8603a f0a050 ffe0a0 e8e0d8 a89c98 8a7c80', '3a8a4a 1e3a2c 2a5e40 5ab45a 9ad86a e4ffb0 d8923a 9a5a1e 7a4416', '7a4ab0 2e1c4c 503080 a070d8 cfa0f0 f4e0ff 3a3440 201c28 181420', 'b8a070 4a3c2c 80683f d8c088 f0dca8 fff8dc 7a4a2a 4a2a18 3a2012', '4a4a58 1c1c26 32323e 6a6a7c a0a0b4 ffd45a f0c04a a87820 8a5c14'],
  archer: ['04303e 044c4c 1a7546 481c28 5f2c36 814946 f2f2f2 b2e1e8', '1a2a5a 2a4488 5a8ad0 481c28 5f2c36 814946 f6dc8a cc9c4a', '3e0a1a 6e1428 b83a3a 2a2028 3e3038 5e4a52 3a3040 241c28', '8494b0 b4c4da e8eef6 34384e 4a5270 6a7696 cfdcf4 8ca2ca', '1a1428 2c2244 5e3c92 241a2c 382a44 54425e e0bcf4 a47cd4', '5a2a10 8e4618 d49030 34200f 54361e 765030 d0582c 8e341a'],
  mage: ['1e1573 17094e 6de6f2 1e478a 4178c2 e9c129 614414', 'dcd4e6 9a8eb4 ffd45a b08a3a e4c678 ffe98a 9a6a1e', '8e1c1c 520c14 ffb84a a83a1a e4682a ffe07a 7a3a10', '7cb4e0 4a7ab4 ffffff 8ec6e8 c4eafa d4e2f6 5a6a8e', '14583e 0a3428 b8f07a 1e7a52 4ab070 e9c129 614414', '2e1a40 1a0c28 d98cff 5a2c86 8e52c6 c8ccd8 484858']
};
// Looks that are earned, one goal each. Colours only: they never change how a fight goes. m is the cloth from dark to light, a the trim, glow a light around them.
export const GOALS = [
  { id: 'clean', n: 'Not a scratch', t: 'Beat a boss without being hit.', l: 'Ivory', m: ['5a4a5c', 'a894a0', 'e6d8cc', 'fffaf0'], a: ['8a5a1e', 'e0a83c', 'ffe9a0'] },
  { id: 'five', n: 'Clockwork', t: 'Land 5 perfect parries in one fight.', l: 'Brass', m: ['2e1a14', '6e4426', 'b8803a', 'f0c878'], a: ['1c4a4e', '3a9a94', 'a6f0dc'] },
  { id: 'kin', n: 'Laid to rest', t: 'Beat the ghost of your own last heir.', l: 'Wraith', m: ['1c3a5a', '3c7aa6', '86c8e6', 'e0faff'], a: ['3a5a7a', '8ab8d0', 'ffffff'], glow: '130,215,255' },
  { id: 'pair', n: 'Better together', t: 'Have two item combos going at once.', l: 'Rose', m: ['4a1230', '962a5a', 'e0608c', 'ffb8cc'], a: ['3a5a2a', '7aa848', 'd8f09a'] },
  { id: 'dry', n: 'Bone dry', t: 'Take the throne without drinking a flask.', l: 'Bone', m: ['241c1c', '5c4c44', 'a89480', 'e8dcc0'], a: ['5a1016', 'a82028', 'f05a4a'] },
  { id: 'first', n: 'The old ways', t: 'Take the throne with the weapon you started with.', l: 'Verdigris', m: ['10302e', '24605a', '4ca08c', '9ee0c0'], a: ['5a2e18', 'b0622c', 'f0a860'] },
  { id: 'fast', n: 'Before the candles burn', t: 'Take the throne with under 5 minutes of fighting.', l: 'Quicksilver', m: ['22283a', '5a6684', 'a4b2cc', 'f4f8ff'], a: ['2a3a7a', '5a84e0', 'c0e0ff'] },
  { id: 'storm', n: 'Eye of the storm', t: 'Parry every blow of a boss Onslaught. Curse 2 or higher.', l: 'Tempest', m: ['12141e', '262c40', '465270', '8694b8'], a: ['a07a10', 'ffd83a', 'fff8c0'], glow: '255,220,80' },
  { id: 'nine', n: 'Clean sweep', t: 'Beat all nine bosses, over any number of climbs.', l: 'Bloodmoon', m: ['12080c', '2c1018', '54182a', '8c2a3e'], a: ['8a1020', 'f0283c', 'ff9a8a'], glow: '255,50,60' },
  { id: 'deep', n: 'Past the top', t: 'Reach floor 15.', l: 'Starlit', m: ['100c2a', '241c58', '443a96', '8a80e0'], a: ['6a5ab0', 'd0c0ff', 'ffffff'], glow: '170,150,255' },
  { id: 'four', n: 'Whole family', t: 'Take the throne with all four fighters.', l: 'Royal', m: ['2a0c38', '581c74', '9038b0', 'd888ec'], a: ['9a641a', 'ffcc4a', 'fff4b8'], glow: '255,205,90' },
  { id: 'true', n: 'The true heir', t: 'Take the throne at Curse 9.', l: 'Ascended', m: ['0a080c', '1a161e', '342c38', '5c5060'], a: ['b06a10', 'ffc83a', 'fffad0'], glow: '255,170,40' }
];
// The opening, one line per picture. The second number is how long it stays up.
export const INTRO = [['One night a year, the sea gives back a castle.', 6], ['Inside waits a king who will not die.', 5.6], ['Every year, one of your family goes in.', 6.4], ['None of them ever came out.', 3.4], ['Tonight it is your turn.', 6.6]];
// What the last goal turns each of them into (drawn in royal.js).
export const ASCENDED = { heir: ['The Hollow King', '90,235,255'], maul: ['Mountainheart', '255,120,30'], archer: ['Seraph', '255,225,140'], mage: ['Nightfall', '190,130,255'] };
// What each of them wears for taking the throne once (drawn in crowned.js).
export const CROWNED = { heir: 'Knight-Captain', maul: 'High Chief', archer: 'Autumn Stag', mage: 'Oracle' };
// How it ends for each of them: what the hall looks like after, and the lines that go with it.
export const ENDS = {
  heir: { h: 'The throne is taken', l: ['The hall is quiet. The crown is still warm.', 'It fits. It was always going to fit.', 'Next year, when the castle rises, another heir will come.'] },
  maul: { h: 'The throne is rubble', l: ['So this is what they all died for.', 'It is only a chair.', 'No more kings.'] },
  archer: { h: 'The throne is empty', l: ['One arrow left.', 'Let the wall wear it.', 'Nobody ever came here for the chair.'] },
  mage: { h: 'The tide is coming in', l: ['The sea lent this castle out, one night a year.', 'Tonight it asks for it back.', 'Sleep now. All of you.'] }
};
// What each fighter's first six skins are called, in the order of the starts they came with.
export const SKIN_NAMES = { heir: LOOKS.map(l => l[0]), maul: ['Glacier', 'Ember', 'Forest', 'Dusk', 'Sandstone', 'Iron'], archer: ['Woodland', 'Skyline', 'Crimson', 'Silver', 'Twilight', 'Autumn'], mage: ['Tide', 'Pearl', 'Flame', 'Frost', 'Grove', 'Nightshade'] };
// Two things that make something new together. Each side lists what counts: sword:x or a trinket.
export const COMBOS = {
  wildfire: { n: 'Wildfire', t: 'Breaking a guard sets off a huge blast.', a: ['sword:ember', 'cinder'], b: ['sword:storm', 'coil'] },
  steam: { n: 'Scalding frost', t: 'Burning a chilled enemy stops their attack, once every 8 seconds.', a: ['sword:frost'], b: ['cinder', 'tinder', 'sword:ember'] },
  oath: { n: 'Blood oath', t: 'Once a fight, below a third of your health, you drain 20 of theirs.', a: ['blood', 'sword:leech'], b: ['rage'] },
  block: { n: 'The block', t: 'After a finisher, their guard is already half broken.', a: ['axe'], b: ['glassh'] },
  ghost: { n: 'Untouchable', t: 'Every 3rd perfect dodge leaves them wide open.', a: ['feather', 'coil'], b: ['crown', 'clover'] },
  bramble: { n: 'Wall of thorns', t: 'Blocking wears down their guard too.', a: ['thorn'], b: ['buckler', 'iron'] },
  mass: { n: 'Dark mass', t: 'Casting a spell gives back a dodge and 6 health.', a: ['choir'], b: ['heart', 'phoenix'] },
  keen: { n: 'Keen eye', t: 'Every perfect parry makes you 1% stronger for the rest of the climb, up to 30%.', a: ['cat'], b: ['riposte', 'stone', 'sword:rapier'] }
};
// Something odd about the fight behind a door
export const TWISTS = {
  dark: { n: 'Lights out', t: 'You only see the flash' }, duo: { n: 'Two at once', t: 'They take turns' }, fire: { n: 'Burning floor', t: 'Win before it spreads' }, bow: { n: 'Hidden archer', t: 'Arrows from the dark' }, blood: { n: 'Blood duel', t: 'You both hit almost twice as hard' }
};
// Doors with no enemy behind them
export const ROOMS = {
  chest: { n: 'Cursed chest', t: 'Great power, with a catch', i: 'I_Chest01' }, dice: { n: 'The gambler', t: 'Bet your blood', i: 'I_GoldCoin' }, smith: { n: 'The blacksmith', t: 'Two weapons in one', i: 'W_Mace001' }
};
// Each win opens the next curse. A curse brings all the ones before it along.
export const CURSES = [
  { n: 'Surging', t: 'Enemies power up far more often, and faster.' },
  { n: 'Onslaught', t: 'Bosses learn a five-hit storm. Parry it all to break them.' },
  { n: 'Cold hearths', t: 'No door offers rest any more.' },
  { n: 'Fury', t: 'Enemies close to death attack faster.' },
  { n: 'Marked doors', t: 'Every fight after the first has a twist.' },
  { n: 'Mending guard', t: 'Their guard heals if you leave it alone.' },
  { n: 'Restless dead', t: 'Once per fight, a fallen enemy gets back up. Not bosses.' },
  { n: 'Bitter flasks', t: 'Flasks heal a third less.' },
  { n: 'The true king', t: 'The last boss rises for one more fight.' }
];
export const CATCHES = {
  frail: { n: 'Frailty', t: '30 less health.' }, wind: { n: 'Heavy lungs', t: 'One less dodge.' }, thirst: { n: 'Bitter flasks', t: 'Flasks heal only half.' }, marked: { n: 'Marked', t: 'You take 15% more damage.' }, dull: { n: 'Brittle shield', t: 'Your shield is gone.' }
};
// Who climbs. Different, never stronger.
export const CHARS = {
  heir: { n: 'Swordsman', t: 'Reads the blow, parries it, then strikes. Carries swords.', need: '' }, maul: { n: 'Mauler', t: 'Hold at any time to wind up his hammer, then swipe against a blow to smash right through it. Each one he smashes winds him up further, so fast enemies make him stronger. Hard to stop once he is wound up. No shield. Carries hammers.', need: 'Beat the boss on floor 3' },
  archer: { n: 'Archer', t: 'Fights from afar. Every shot costs an arrow, and she only has a few. They hit hard, harder still when the enemy is open. Her parries break guards fast, and her finishers are strong. Only a perfect parry gives one back. Carries bows.', need: 'Beat the floor 6 boss as the Mauler' }, mage: { n: 'Mage', t: 'Swipe up to burn, down to chill, sideways to strike. Spells charge twice as fast. Frail, no shield. Carries staves.', need: 'Beat the last boss on floor 10' }
};
export const REWARD = { sword: ['A sword', 'W_Sword005'], ring: ['A trinket', 'Ac_Ring01'], magic: ['A spell', 'W_Book06'], rest: ['Rest: heal 40, +1 flask', 'P_Red07'] };

for (const k in FOES) FOES[k].id = k;
