// The skins for taking the throne once, one per fighter. Drawn the way the fighters are: no outlines, two or three flat shades, few pixels.
export const WON = 18;
export const PAL = {
  heir2: 'a02018:5e6a82 550f0a:7a1a28 300f0a:2e1622 cf4521:98a6bc df7e27:c08a30 f0d71e:f4d468',
  archer2: '04303e:5c1e16 044c4c:a03c1a 1a7546:c47a2c 481c28:3c2018 5f2c36:54301e 814946:7c4a28 f2f2f2:f4e6cc b2e1e8:d4b088',
  maul2: '327da3:6a5140 23346d:1c2c2c 325690:33504c 4db0c8:947657 73dddc:cdbb98 b5fff3:f4ecd4 bc3e5b:dc9a3a 8f2742:a86420 8e1f4b:7a3a2a bc5050:b0604a e58064:e09468',
  mage2: '1e1573:e8dfcf 17094e:b8a490 1e478a:cdbba4 4178c2:c07828 6de6f2:f0c040 e9c129:e8dfcf 614414:b8a490',
  fist2: 'a84a16:b8781c e8742a:e0a830 ffa64a:f4cc58 ffd890:fff0b0 a89a9c:b8a890 d8ccc0:dccfb4 f4ecdc:f4ecd8 ffffff:ffffff 3a2030:6a3a14 6a3040:9a5c1c 8e4450:c88a2c b46060:ecc050 ffd75e:40c8c0 7c3c28:5c2c1c b0643e:8a4a2c d88e5a:b8744a',
  blade2: '7a3512:7a5a1c b9651a:b88a2c ee9f2a:e8b840 ffd25e:fcdc70 fff3b4:fff6c0 17162c:5a0c18 25274a:8e1420 3b4272:c4242c 5b679e:ec5048 6e1c4a:2a1a1c a82c62:4a2e2c e2508a:7a4c40 6a1a38:b8a890 9c2c4c:e4dccc cc4a64:ffffff 2e1a3c:100c14 4a2c5c:1e1822 6e4684:3a323e'
};
let q = null; export const on = c => { q = c; };
export const px = (x, y, w, h, c) => { q.fillStyle = c; q.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
export const rows = (x, y, s, C) => s.forEach((r, j) => [...r].forEach((k, i) => { if (C[k]) px(x + i, y + j, 1, 1, C[k]); }));
export const dots = (P, c) => P.forEach(([x, y, w = 1]) => px(x, y, w, 1, c));
// a flat shape that swings from the shoulders: T is time, v is how fast he runs
export const cloth = (P, c, T, v, h) => { let a = 99, b = -99; for (const p of P) { a = Math.min(a, p[1]); b = Math.max(b, p[1]); } for (let y = a; y < b; y++) { const X = [], u = Math.max(0, y - 6) / h, s = Math.sin(T * 2.4 - y * .13) * 1.5 * u - Math.max(0, v) * 7 * u; P.forEach((p, i) => { const r = P[(i + 1) % P.length], Y = y + .5; if ((p[1] <= Y) !== (r[1] <= Y)) X.push(p[0] + (Y - p[1]) / (r[1] - p[1]) * (r[0] - p[0])); }); X.sort((m, n) => m - n); for (let k = 0; k + 1 < X.length; k += 2) { const l = Math.round(X[k] + s); px(l, y, Math.round(X[k + 1] + s) - l, 1, c); } } };
const LEAF = { y: '#ecb43c', o: '#d8642a', r: '#a02c1c' };
export const behind = {
  heir2(T, v) { cloth([[-7, 4], [3, 4], [4, 33], [-3, 35], [-13, 34], [-16, 31], [-11, 14]], '#64131f', T, v, 30); cloth([[-8, 5], [-4, 5], [-8, 34], [-13, 34], [-16, 31], [-11, 14]], '#981f2c', T, v, 30); cloth([[-9, 9], [-8, 9], [-12, 33], [-14, 32]], '#c23a3c', T, v, 30); },
  maul2(T, v) { cloth([[-9, 6], [2, 6], [1, 28], [-5, 30], [-11, 27], [-12, 14]], '#33504c', T, v, 26); cloth([[-9, 9], [-7, 9], [-8, 28], [-11, 27], [-12, 15]], '#25403e', T, v, 26); },
  archer2() { },
  mage2() { for (let a = 2.75; a < 6.7; a += .05) px(Math.round(-1 + Math.cos(a) * 10), Math.round(-1 + Math.sin(a) * 10), 1, 1, '#f0c040'); for (const a of [3.14, 3.93, 4.71, 5.5, 6.28]) for (let r = 12; r < 14; r++) px(Math.round(-1 + Math.cos(a) * r), Math.round(-1 + Math.sin(a) * r), 1, 1, '#f0c040'); },
  // the sun stands behind his head
  fist2() { for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283, X = Math.cos(a), Y = Math.sin(a), n = i % 2 ? 3 : 5; for (let r = 11; r < 11 + n; r++) { const w = r < 13 ? 3 : 1; px(-1 + X * r - (w >> 1), -2 + Y * r - (w >> 1), w, w, r < 13 ? '#e0a830' : '#f4cc58'); } } for (let y = -11; y <= 11; y++) for (let x = -11; x <= 11; x++) { const d = Math.hypot(x, y); if (d < 10.6 && d > 8.4) px(x - 1, y - 2, 1, 1, d > 9.6 ? '#fce48c' : '#d89c28'); } },
  // two long coat tails
  blade2(T, v) { cloth([[-5, 10], [5, 10], [6, 27], [2, 32], [0, 24], [-5, 33], [-9, 28], [-7, 16]], '#5a0c18', T, v, 30); cloth([[-5, 10], [-2, 10], [-5, 32], [-9, 28], [-7, 16]], '#8e1420', T, v, 30); cloth([[-6, 14], [-5, 14], [-7, 30], [-9, 28]], '#e8b840', T, v, 30); }
};
export const over = {
  heir2(T, v) { rows(-5, -6, ['...ssss...', '.dssLLss..', '.dssLLsss.', '.dsssssss.', '.dgggGGGg.', '.dskkkkkk.', '.ddssssLs.', '.ddssksks.', '..ddssss..', '...ddss...'], { s: '#98a6bc', L: '#ccd6e4', d: '#5e6a82', g: '#c08a30', G: '#f4d468', k: '#2e1622' });
    const w = ([x, y, n = 1]) => [x + (y > -7 ? Math.round(Math.sin(T * 3 - y * .4) * .12 * (y + 9) - Math.max(0, v) * (y + 7) * .3) : 0), y, n]; dots([[-3, -9, 4], [-5, -8, 7], [-7, -7, 7], [-8, -6, 4], [-9, -5, 3], [-9, -4, 3], [-10, -3, 3], [-10, -2, 2], [-10, -1, 2]].map(w), '#c23a3c'); dots([[-5, -7, 4], [-7, -6, 3], [-8, -5, 2], [-8, -4, 2], [-9, -3, 2], [-9, -2]].map(w), '#981f2c'); },
  maul2() { rows(-11, 2, ['...ffff.......ff....', '..ffFFff.....fFFff...', 'fFFFfffff..ffFFffff.', 'fFFffffd....fffffffd', 'ffffdffd.....dffdfd.', 'dffd.dd.......dd.d..', '.dd.................'], { f: '#a8a49c', F: '#dcd8cc', d: '#74706c' }); rows(-8, -8, ['.b..........b.', 'bb..........bb', 'Bb...ssss...bB', 'bBb.ssLLss.bBb', '.bBsssLsssbBb.', '..bggggggggb..', '...dds........', '....ds........'], { s: '#7c8078', L: '#b4b8a8', d: '#54584f', b: '#cdbb98', B: '#f4ecd4', g: '#947657' }); },
  archer2() { const A = [[-2, -7, 2], [-3, -8, 2], [-4, -9, 2], [-5, -10, 2], [-5, -11], [-6, -12], [-6, -13], [-6, -9], [-7, -10], [-7, -11], [-3, -10], [-3, -11], [-3, -12]]; dots(A, '#b08a5c'); dots(A.map(([x, y, w = 1]) => [2 - x - w, y, w]), '#b08a5c'); dots([[-6, -13], [-7, -11], [-3, -12], [-5, -11], [7, -13], [8, -11], [4, -12], [6, -11]], '#e8d0a0'); rows(-5, -6, ['..yo..oy...', '.oryoyroy..', '.ro.....ro.'], LEAF); rows(-11, 3, ['....oy..', '..oroyo.', '.yorroo.', 'oyyoror.', '.ororyo.', '..rooy..', '...ro...'], LEAF); rows(4, 3, ['.oy..', 'oyor.', 'royoo', '.oroy', '..ro.'], LEAF); },
  mage2() { rows(-7, -7, ['.....www....', '...wwwwww...', '..dwwwwwww..', '..dwwwwgggg.', '..dwwwgkkkk.', '.ddwwwgffff.', '.ddwwwgefef.', '..ddwwgffff.', '..ddwwdgff..', '...ddwwdg...', '....dwwww...'], { w: '#e8dfcf', d: '#b8a490', g: '#f0c040', k: '#8a5038', f: '#f0b48c', e: '#5a3830' }); },
  fist2() { rows(-6, -8, ['....gGGGg...', '...wwwwwww..', '..wwWWWWwww.', '.gGGGbbGGGg.', '.dwwgggggww.', '.dwwkkkkkww.', '.dwwfefefww.', '.dww.....ww.', '.dww.....ww.', '.ddw.....wd.', '..dd.....dd.'], { w: '#e8dcc0', W: '#ffffff', d: '#b8a890', g: '#d89c28', G: '#fce48c', b: '#40c8c0', k: '#4a2416', f: '#8a4a2c', e: '#fff0b0' }); rows(-6, 4, ['.gGGGGGGGGg.', 'gbgGgbgGgbgg', '.gGgGgGgGg..', '...ggggg....'], { g: '#d89c28', G: '#fce48c', b: '#40c8c0' }); },
  blade2() { rows(-6, -9, ['..kkkkkk....', '..kKKkkkk...', '..kKKkkkk...', '..kKkkkkk...', '..rRRRrrr...', '..rRRrrrg...', 'kkKKKKkkkkk.', '.kkkkkkkkk..'], { k: '#17121c', K: '#443a4c', r: '#c4242c', R: '#ec5048', g: '#fcdc70' }); rows(-3, 4, ['wWWWWw', '.wWRw.', '..RR..'], { w: '#cfc4b4', W: '#ffffff', R: '#c4242c' }); dots([[-5, 5, 2], [-6, 6, 2], [4, 5, 2], [5, 6, 2]], '#fcdc70'); dots([[1, 10], [1, 12]], '#fcdc70'); }
};
