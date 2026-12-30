// The Curse 9 skins. Not a new colour: each fighter turns into something else, with moving parts drawn around every frame.
import { PAL, behind, over, on } from './crowned.js';
import './themed.js';
import './dawn.js';
export const ROYAL = 17;
const P = {
  heir: 'a02018:1d1926 550f0a:100c16 300f0a:09070e cf4521:383046 df7e27:a86c18 f0d71e:ffd860 e3936b:3f4e60 f5dda6:6a8098 ad5b40:262f3e',
  maul: '327da3:2e262c 23346d:140f15 325690:201a20 4db0c8:42363c 73dddc:5e4a4e b5fff3:80625e bc3e5b:ff8a24 8f2742:d0400f 8e1f4b:92220a bc5050:2a1d20 e58064:4a3432',
  archer: '04303e:7f8cc4 044c4c:aebcec 1a7546:f6f8ff 481c28:9a6a20 5f2c36:cc9a3c 814946:f0cc70 f2f2f2:fff2b8 b2e1e8:ffd45a ffb580:fff0dc e58064:ecc4a0 bc5050:c89064 ac7759:ffe08a',
  mage: '1e1573:170f40 17094e:0b0726 6de6f2:ffa6f2 4178c2:a060f4 1e478a:3c2090 e9c129:f6f2ff 614414:9a90d0 e3936b:4a58d8 f5dda6:9cb8ff'
};
// what the moving light shows through: cracks in the rock, the robe, the hair, the gold
Object.assign(P, PAL);
const THRU = { heir: 'df7e27 f0d71e', maul: '327da3 23346d 325690 4db0c8 73dddc bc5050 e58064', archer: 'f2f2f2 b2e1e8 814946', mage: '1e1573 17094e 1e478a' };
const pal = {}; const map = ch => pal[ch] ||= new Map(P[ch].split('|')[0].trim().split(' ').map(s => s.split(':').map(h => parseInt(h, 16)))), mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
// colours after a | are for bare legs only: skin that can be reached from the hair in a few steps is her face and stays as it is
const HAIR = new Set([0x6e1c4a, 0xa82c62, 0xe2508a, 0x8a2ab0, 0xff7ae8]);
function dress(p, W, m) { const at = k => p[k * 4 + 3] ? p[k * 4] << 16 | p[k * 4 + 1] << 8 | p[k * 4 + 2] : -1, n = p.length / 4, face = new Uint8Array(n); let Q = []; for (let k = 0; k < n; k++) if (HAIR.has(at(k))) Q.push(k); for (let s = 0; s < 7; s++) { const N = []; for (const k of Q) for (const o of [1, -1, W, -W]) { const j = k + o; if (j >= 0 && j < n && !face[j] && m.has(at(j))) { face[j] = 1; N.push(j); } } Q = N; } for (let k = 0; k < n; k++) { const c = !face[k] && m.get(at(k)); if (c) { p[k * 4] = c >> 16; p[k * 4 + 1] = c >> 8 & 255; p[k * 4 + 2] = c & 255; } } }
export function recolour(t, ch) { const q = t.getContext('2d'), d = q.getImageData(0, 0, t.width, t.height), p = d.data, m = map(ch), legs = P[ch].split('|')[1]; if (legs) dress(p, t.width, new Map(legs.trim().split(' ').map(s => s.split(':').map(h => parseInt(h, 16))))); for (let k = 0; k < p.length; k += 4) { const c = p[k + 3] && m.get(p[k] << 16 | p[k + 1] << 8 | p[k + 2]); if (c) { p[k] = c >> 16; p[k + 1] = c >> 8 & 255; p[k + 2] = c & 255; } } q.putImageData(d, 0, 0); return t; }
const hash = (x, y) => { const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n); };
const crack = (x, y) => { const s = 7, X = Math.floor(x / s), Y = Math.floor(y / s); let a = 9e9, b = 9e9; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) { const u = (X + i + hash(X + i, Y + j)) * s - x, v = (Y + j + hash(Y + j + 40, X + i)) * s - y, d = Math.hypot(u, v); if (d < a) { b = a; a = d; } else if (d < b) b = d; } return b - a < .85; };
const masks = {}, tile = {};
function through(ch, src, at) {
  if (masks[ch]) return masks[ch]; const t = mk(src.width, src.height), q = t.getContext('2d'); q.drawImage(src, 0, 0); const d = q.getImageData(0, 0, t.width, t.height), p = d.data, S = new Set(THRU[ch].split(' ').map(h => parseInt(h, 16)));
  for (const f of new Set(at.f)) for (let y = 0; y < f[3]; y++) for (let x = 0; x < f[2]; x++) { const k = ((f[1] + y) * t.width + f[0] + x) * 4; if (p[k + 3] && (!S.has(p[k] << 16 | p[k + 1] << 8 | p[k + 2]) || ch === 'maul' && !crack(x - f[4] - f[8] + 99, y - f[5] - f[9] + 99))) p[k + 3] = 0; }
  q.putImageData(d, 0, 0); return masks[ch] = t;
}
const N = 128, tiles = {
  heir(q) { const g = q.createLinearGradient(0, 0, N, N); g.addColorStop(0, 'rgba(120,245,255,0)'); g.addColorStop(.42, 'rgba(120,245,255,0)'); g.addColorStop(.5, '#d8ffff'); g.addColorStop(.58, 'rgba(120,245,255,0)'); g.addColorStop(1, 'rgba(120,245,255,0)'); q.fillStyle = g; q.fillRect(0, 0, N, N); },
  maul(q) { q.fillStyle = '#e8480e'; q.fillRect(0, 0, N, N); for (let i = 0; i < 90; i++) { const x = hash(i, 1) * N, y = hash(i, 2) * N, r = 3 + hash(i, 3) * 7; q.fillStyle = ['#ff7a1a', '#ffb03a', '#ffe890', '#b02a08'][i % 4]; for (const a of [-N, 0, N]) for (const b of [-N, 0, N]) { q.beginPath(); q.arc(x + a, y + b, r, 0, 7); q.fill(); } } },
  archer(q) { const g = q.createLinearGradient(0, 0, 0, N); for (let i = 0; i <= 8; i++) g.addColorStop(i / 8, i % 2 ? 'rgba(255,255,255,.95)' : 'rgba(255,214,90,.15)'); q.fillStyle = g; q.fillRect(0, 0, N, N); },
  mage(q) { q.fillStyle = '#0c0730'; q.fillRect(0, 0, N, N); for (let i = 0; i < 26; i++) { const x = hash(i, 5) * N, y = hash(i, 6) * N, r = 10 + hash(i, 7) * 20, c = ['120,40,200', '40,60,210', '220,60,170', '30,130,200'][i % 4]; for (const a of [-N, 0, N]) for (const b of [-N, 0, N]) { const g = q.createRadialGradient(x + a, y + b, 0, x + a, y + b, r); g.addColorStop(0, `rgba(${c},.5)`); g.addColorStop(1, `rgba(${c},0)`); q.fillStyle = g; q.fillRect(x + a - r, y + b - r, r * 2, r * 2); } } for (let i = 0; i < 150; i++) { q.fillStyle = i % 5 ? '#c8d0ff' : '#fff'; const x = hash(i, 8) * N | 0, y = hash(i, 9) * N | 0; q.fillRect(x, y, 1, 1); if (i % 13 === 0) { q.fillRect(x - 1, y, 3, 1); q.fillRect(x, y - 1, 1, 3); } } }
};
const tileOf = ch => { if (!tile[ch]) { tile[ch] = mk(N, N); tiles[ch](tile[ch].getContext('2d')); } return tile[ch]; };
/* ---------- the parts, in whole pixels around the head (0, 0) ---------- */
let q = null; const px = (x, y, w, h, c) => { q.fillStyle = c; q.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
// a flame: narrow slices, swaying more towards the tip
const flame = (x, y, w, h, T, s, C) => { for (const [k, c] of [[1, C[0]], [.66, C[1]], [.34, C[2]]]) for (let i = 0; i < h * (.45 + k * .55); i++) { const u = i / h, W = w * k * Math.sin(Math.PI * Math.min(1, .28 + u * .72 / (.45 + k * .55))) , X = x + Math.sin(T * 7 + s + i * .5) * u * 2.6 - u * 2; if (W > .5) px(X - W / 2, y - i, Math.max(1, W), 1, c); } };
const feather = (x, y, a, l, w, c, e) => {  const cx = Math.cos(a), sy = Math.sin(a); for (let i = 0; i < l; i++) { const u = i / l, W = w * Math.sin(Math.PI * (.15 + u * .8)), X = x + cx * i, Y = y + sy * i; px(X - W / 2, Y, Math.max(1, W), 1.6, u > .72 ? e : c); } };
const back = {
  heir(T, v) { // a cape of ghost fire, torn at the hem
    const L = 35; for (let j = 0; j < L; j++) { const u = j / L, sway = Math.sin(T * 3.4 - j * .2) * 3.2 * u, l = -5 - u * (13 + v * 15) + sway, r = 4 - u * (4 + v * 9) + sway * .6, y = 6 + j * (1 - Math.max(0, v) * .25); if (u > .62) for (let x = l; x < r; x += 3) { if (hash(Math.round((x - l) / 3), 3) > (u - .62) * 2.3) px(x, y, 3, 1, u > .82 ? '#48d8f0' : '#1c6a90'); } else { px(l, y, r - l, 1, u < .3 ? '#10182a' : '#123452'); px(l + 3 + u * 3, y, 2, 1, '#1c5878'); } px(l - 1, y, 1.6, 1, u > .3 ? '#8cf4ff' : '#2c7c9c'); }
    for (let i = 0; i < 4; i++) flame(-13 - i * 3.4 - v * 11 + Math.sin(T * 3.4 - 7) * 3 + i * 2, 43 - v * 5, 4, 10 + (i % 2) * 4, T, i * 2, ['#186a94', '#48d8f0', '#d8ffff']);
  },
  maul(T) { // spines of black glass down the back
    for (const [x, y, dx, l] of [[-5, 8, -.75, 15], [-9, 13, -1, 13], [-11, 19, -1.25, 11], [1, 6, -.35, 13]]) for (let i = 0; i < l; i++) { const w = 6 * (1 - i / l) + 1; px(x + dx * i * .8 - w / 2, y - i, w, 1.4, '#1a1318'); px(x + dx * i * .8 - w / 2, y - i, 1, 1, i > l * .55 ? '#ffb84a' : '#e8500e'); } flame(-1, -3, 9, 15 + Math.sin(T * 5) * 2, T, 0, ['#b82a08', '#ff8a1e', '#ffe48a']); flame(-7, 1, 6, 11, T, 2, ['#b82a08', '#ff8a1e', '#ffe48a']); flame(3, 0, 6, 11, T, 4, ['#b82a08', '#ff8a1e', '#ffe48a']);
  },
  archer(T, v) { // two wings of light
    const f = Math.sin(T * 2.6) * 3 - v * 7; for (const [s, far] of [[1, 1], [-1, 0]]) { const K = far ? .78 : 1, joint = [s * 15 * K, -9 - f * .7], tip = [s * 35 * K, -21 - f * 1.8], at = u => u < .45 ? [s * 3 + (joint[0] - s * 3) * u / .45, 9 + (joint[1] - 9) * u / .45] : [joint[0] + (tip[0] - joint[0]) * (u - .45) / .55, joint[1] + (tip[1] - joint[1]) * (u - .45) / .55];
      for (const [n, l0, l1, w, A, B, E] of [[10, 17, 30, 4.4, far ? '#6c7cc4' : '#8c9ce0', far ? '#8090d4' : '#b4c2f4', '#ffcf5a'], [8, 9, 15, 4, far ? '#98a6e4' : '#d0daff', far ? '#a8b6ee' : '#eef2ff', far ? '#c4d0fa' : '#ffffff']]) for (let i = 0; i < n; i++) { const u = i / (n - 1), [x, y] = at(.08 + u * .92), a = Math.PI / 2 - s * (.12 + u * .95 - f * .02); feather(x, y - 1, a, (l0 + (l1 - l0) * Math.sin(u * 2.1)) * K, w, i % 2 ? A : B, E); }
      for (let u = 0; u <= 1; u += .03) { const [x, y] = at(u); px(x - 1.5, y - 2, 3.4 - u, 3, far ? '#c4cffa' : '#ffffff'); px(x - 1, y - 2, 2, 1, '#ffe08a'); } }
    for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283 + T * .4; px(Math.cos(a) * 15 - .5, -3 + Math.sin(a) * 15, 1.6, 1.6, '#ffe9a0'); } for (let a = 0; a < 6.283; a += .085) px(Math.cos(a) * 11.5, -3 + Math.sin(a) * 11.5, 1.5, 1.5, a % .7 < .35 ? '#fff6cc' : '#ffc83c');
  },
  mage(T) { // a crescent moon behind the head
    for (let y = -17; y <= 17; y++) for (let x = -17; x <= 17; x++) { const d = Math.hypot(x, y), e = Math.hypot(x - 7, y + 5); if (d < 17 && e > 14.5) px(x - 1, y - 2, 1, 1, d > 15.6 ? '#ffffff' : hash(x >> 1, y >> 1) > .75 ? '#c0b4ec' : '#e8e0ff'); } orbit(T, -1);
  }
};
function orbit(T, side) { for (const [r, sp, o, z, c, h, ring] of [[23, 1.15, 0, 3.4, '#ff8ad8', '#ffd8f4', 0], [27, .8, 2.3, 4.4, '#5aa0ff', '#d0e8ff', 1], [20, 1.5, 4.2, 2.6, '#ffd45a', '#fff4c8', 0]]) { const a = T * sp + o, d = Math.sin(a); if (d * side < 0) continue; for (let i = 1; i < 7; i++) { const b = a - i * .11; if (Math.sin(b) * side > 0) px(Math.cos(b) * r, 17 + Math.sin(b) * 7 + Math.cos(b) * 3, 1, 1, i < 3 ? h : c); } const x = Math.cos(a) * r, y = 17 + d * 7 + Math.cos(a) * 3, R = z * (1 + d * .18); for (let j = -Math.ceil(R); j <= R; j++) { const w = Math.sqrt(Math.max(0, R * R - j * j)); px(x - w, y + j, w * 2, 1, c); px(x - w, y + j, w * .8, 1, j < 0 ? h : c); } if (ring) { px(x - R - 3, y + 1, 3, 1, h); px(x + R, y - 1, 3, 1, h); px(x - R, y + 1, R * 2, 1, '#e8f4ff'); } } }
const front = {
  heir(T) { // horned crown, and what looks out from under it
    for (const s of [-1, 1]) for (let i = 0; i < 13; i++) { const x = s * (4.5 + Math.sin(i / 12 * 2.3) * 6.4) - .5, w = i < 5 ? 3 : i < 10 ? 2 : 1; px(x - w / 2, -4 - i, w + 1, 1.4, '#0a0810'); px(x - w / 2, -4 - i, w, 1, i > 8 ? '#ffe28a' : i > 4 ? '#c88a24' : '#5a4a30'); } px(-6, -6, 12, 4, '#0a0810'); px(-5, -5, 10, 2, '#e0a030'); px(-5, -5, 10, 1, '#fff0a8'); for (const x of [-4, 0, 3]) { px(x, -8, 2, 3, '#e0a030'); px(x, -8, 1, 2, '#fff0a8'); } px(0, -5, 1, 2, '#48f0ff'); flame(.5, -8, 5, 9 + Math.sin(T * 6) * 1.5, T, 1, ['#186a94', '#48d8f0', '#e8ffff']); px(0, 0, 2, 1.4, '#e8ffff'); px(3.4, 0, 2, 1.4, '#e8ffff'); for (let i = 1; i < 7; i++) px(-i * 1.6, 0 - Math.sin(T * 8 + i) * .6 - i * .3, 1.6, 1, i < 3 ? '#8cf4ff' : '#2c90b0');
  },
  maul(T) { // ram horns, a beard that burns
    for (const s of [-1, 1]) for (let i = 0; i < 20; i++) { const a = -1.9 + i * .24, r = 6.4 - i * .16, x = s * (6.5 + Math.cos(a) * r), y = -4 + Math.sin(a) * r, w = 4 - i * .15; px(x - w / 2, y - w / 2, w, w, '#0e090c'); if (i % 3) px(x - w / 2 + .5, y - w / 2 + .5, w - 1.2, w - 1.2, '#4a383c'); else px(x - w / 2 + .5, y - w / 2 + .5, w - 1.2, w - 1.2, '#ff7a1a'); } for (let i = 0; i < 5; i++) { const x = -2 + i * 2, l = 8 + (i === 2 ? 4 : 0) + Math.sin(T * 9 + i * 2) * 2; for (let j = 0; j < l; j++) px(x + Math.sin(T * 6 + j * .6 + i) * j * .13, 4 + j, 2, 1, j < l * .35 ? '#ffe48a' : j < l * .7 ? '#ff8a1e' : '#c83408'); } px(0, 0, 2, 2, '#fff6c0'); px(4, 0, 2, 2, '#fff6c0');
  },
  archer(T) { px(1, 1, 1.4, 1.4, '#fff'); for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283 + T * .9, r = 24 + Math.sin(T * 2 + i) * 4; const x = Math.cos(a) * r, y = 12 + Math.sin(a) * r * .8; px(x, y - 1, 1, 3, '#fff6cc'); px(x - 1, y, 3, 1, '#fff6cc'); } },
  mage(T) { px(-1, 0, 1.6, 1.6, '#fff'); px(2, 0, 1.6, 1.6, '#fff'); for (let i = -3; i < 4; i++) { const h = 7 - Math.abs(i) * 1.4 + Math.sin(T * 3 + i) * .8; px(i * 2 - .5, -5 - h, 1, h, i % 2 ? '#c0b4ec' : '#ffffff'); if (!(i % 2)) px(i * 2 - 1, -6 - h, 2, 2, '#ffd8f8'); } orbit(T, 1); }
};
export const EYES = { heir: ['90,235,255', 2, 1], maul: ['255,150,40', 2, 1], archer: ['255,225,140', 0, -3], mage: ['200,150,255', 1, 0], fist: ['255,170,60', 1, -2], blade: ['255,150,50', 1, 0] };
const BW = 180, BH = 170, OX = 90, OY = 130; let buf = null, tmp = null;
// how the head is turned in a frame (its 12th number): upright, on its right side, upside down, on its left side, looking back; 6 is a handstand, head upright and the body above it
const TURN = [[1, 0, 0, 1, 0, 0], [0, 1, -1, 0, 1, 0], [-1, 0, 0, -1, 1, 1], [0, -1, 1, 0, 0, 1], [-1, 0, 0, 1, 1, 0]];
/** the whole fighter, every layer, on one small canvas with his feet at OX, OY */
export function compose(ch, im, src, at, f, T, v = 0, arm = null) {
  buf ||= mk(BW, BH); tmp ||= mk(BW, BH); const b = buf.getContext('2d'), t = tmp.getContext('2d'); b.setTransform(1, 0, 0, 1, 0, 0); b.globalCompositeOperation = 'source-over'; b.clearRect(0, 0, BW, BH); b.imageSmoothingEnabled = t.imageSmoothingEnabled = false; const head = f[10], how = f[11] | 0, body = how === 4 ? 0 : how % 4, up = head && (f[9] < -17 || body), hx = OX + Math.round(f[8]), hy = OY + Math.round(f[9]), turn = k => b.setTransform(...TURN[k].map((n, i) => n + (i === 4 ? hx : i === 5 ? hy : 0))); q = b; if (up && back[ch]) { turn(body); back[ch](T, Math.max(-.3, Math.min(1, v))); b.setTransform(1, 0, 0, 1, 0, 0); }
  if (PAL[ch]) { on(b); if (up) { turn(body); behind[ch](T, v); b.setTransform(1, 0, 0, 1, 0, 0); b.clearRect(0, OY, BW, BH - OY); } b.drawImage(im, f[0], f[1], f[2], f[3], OX - f[4], OY - f[5], f[2], f[3]); if (head) { turn(how > 4 ? 0 : how); over[ch](T, v); b.setTransform(1, 0, 0, 1, 0, 0); if (how % 4 && how < 4) b.clearRect(0, OY, BW, BH - OY); if (arm) b.drawImage(arm, f[0], f[1], f[2], f[3], OX - f[4], OY - f[5], f[2], f[3]); } return buf; }
  b.drawImage(im, f[0], f[1], f[2], f[3], OX - f[4], OY - f[5], f[2], f[3]);
  if (src) { const m = through(ch, src, at), k = tileOf(ch), sx = ch === 'maul' ? T * 5 : ch === 'mage' ? T * 6 : ch === 'heir' ? T * 60 : 0, sy = ch === 'maul' ? -T * 9 : ch === 'archer' ? T * 26 : ch === 'mage' ? T * 3 : 0, X = -((sx % N) + N) % N, Y = -((sy % N) + N) % N; t.globalCompositeOperation = 'source-over'; t.clearRect(0, 0, BW, BH); t.drawImage(m, f[0], f[1], f[2], f[3], OX - f[4], OY - f[5], f[2], f[3]); t.globalCompositeOperation = 'source-atop'; for (let x = X; x < BW; x += N) for (let y = Y; y < BH; y += N) t.drawImage(k, x | 0, y | 0);
    b.globalAlpha = ch === 'maul' ? .78 + .22 * Math.sin(T * 3) : ch === 'mage' ? .92 : .85; b.drawImage(tmp, 0, 0); b.globalAlpha = 1; }
  if (head) { turn(how > 4 ? 0 : how); front[ch](T); b.setTransform(1, 0, 0, 1, 0, 0); if (how % 4 && how < 4) b.clearRect(0, OY, BW, BH - OY); } return buf;
}
export const ANCHOR = [OX, OY];
