// Past heirs you can text to a friend. A code is plain text: who sent it, their best climbs, and the best of what others sent them.
// Codes come from outside, so everything in one is checked against the game's own lists before it is used.
import { SWORDS, CHARS, TRAITS, fits, TOP } from './data.js';
const own = (o, k) => typeof k === 'string' && Object.hasOwn(o, k), num = (v, a, b) => /^\d{1,6}$/.test(v) && +v >= a && +v <= b;
export const clean = s => String(s ?? '').normalize('NFC').replace(/[^\p{L}\p{N} ._'’-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 14).trim();
export const newId = () => Array.from({ length: 7 }, () => 'abcdefghijkmnpqrstuvwxyz23456789'[Math.random() * 32 | 0]).join('');
/** keep the newest thirty, and never lose the five best */
export const keep = L => { const top = [...L].sort((a, b) => floor(b) - floor(a) || b.won - a.won || a.time - b.time).slice(0, 5); return L.filter((p, i) => i < 30 || top.includes(p)); };
const floor = p => Math.max(1, Math.min(99, p.won && p.d === p.won + 1 ? p.won : p.d)), rank = (a, b) => b.d - a.d || b.won - a.won || a.time - b.time;
/** one of your own past heirs, in the shape that travels */
export const mine = (p, id, me) => ({ u: id, by: me, g: p.g, n: clean(p.n), ch: p.ch, look: p.look, tr: p.tr, sw: p.sword.id, sw2: p.sword.id2 || '', lv: Math.min(99, p.sword.lv || 0), d: floor(p), won: p.won || 0, cu: p.cu || 0, k: p.kills || 0, time: Math.min(999999, p.time || 0) });
export function valid(r) { return !!r && /^[a-z0-9]{7}$/.test(r.u) && !!r.by && clean(r.by) === r.by && !!r.n && clean(r.n) === r.n && own(CHARS, r.ch) && own(TRAITS, r.tr) && own(SWORDS, r.sw) && (!r.sw2 || own(SWORDS, r.sw2)) && fits(r.sw, r.ch) === r.sw && (!r.sw2 || fits(r.sw2, r.ch) === r.sw2 && r.sw2 !== r.sw) && [[r.g, 0, 99999], [r.look, 0, 19], [r.lv, 0, 99], [r.d, 1, 99], [r.won, 0, TOP], [r.cu, 0, 9], [r.k, 0, 9999], [r.time, 0, 999999]].every(([v, a, b]) => num(String(v), a, b)); }
const sum = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return (h >>> 0).toString(36).padStart(7, '0').slice(-6); };
const b64 = s => btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''), un64 = s => new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)));
const F_ = ['g', 'n', 'ch', 'look', 'tr', 'sw', 'sw2', 'lv', 'd', 'won', 'cu', 'k', 'time'], N_ = ['g', 'look', 'lv', 'd', 'won', 'cu', 'k', 'time'];
/** your five best, the one who went in last, and up to two from each friend */
export function pack(id, me, past, pals, five) {
  const M = past.map(p => { try { return mine(p, id, me); } catch { return null; } }).filter(valid), best = [...M].sort(rank).slice(0, 5); if (!five && M[0] && !best.includes(M[0])) best.push(M[0]); if (!best.length) return '';
  const got = {}, more = [...pals].filter(r => valid(r) && r.u !== id).sort(rank).filter(r => (got[r.u] = (got[r.u] || 0) + 1) <= 2).slice(0, 10), L = [...best, ...more], U = [...new Set(L.map(r => r.u))];
  const body = b64([U.map(u => u + ',' + L.find(r => r.u === u).by).join(';'), ...L.map(r => [U.indexOf(r.u), ...F_.map(k => r[k])].join('|'))].join('\n')); return `HK1~${body}~${sum(body)}`;
}
/** what a pasted message holds, or null when there is no whole code in it */
export function unpack(text) {
  try {
    const m = String(text).slice(0, 20000).replace(/\s+/g, '').match(/HK1~([\w-]{8,12000})~([0-9a-z]{6})/); if (!m || sum(m[1]) !== m[2]) return null;
    const [a, ...L] = un64(m[1]).split('\n'), U = a.split(';').map(x => x.split(',')), out = L.slice(0, 40).map(l => { const v = l.split('|'), q = U[+v[0]], r = { u: q?.[0], by: q?.[1] }; F_.forEach((k, i) => { r[k] = N_.includes(k) ? (/^\d+$/.test(v[i + 1]) ? +v[i + 1] : -1) : v[i + 1]; }); return r; }).filter(valid); return out.length ? { from: out[0].by, u: U[0][0], runs: out } : null;
  } catch { return null; }
}
const same = (a, b) => a.u === b.u && a.g === b.g && a.ch === b.ch;
/** put new ones with the ones you have: six a person at most, the best kept, names brought up to date */
export function merge(pals, got, id) {
  const P = pals.filter(valid), fresh = []; for (const r of got.runs) { if (r.u === id) continue; const i = P.findIndex(p => same(p, r)); if (i < 0) { P.push(r); fresh.push(r); } else P[i] = r; }
  const nm = got.runs.find(r => r.u === got.u)?.by; for (const p of P) if (p.u === got.u && nm) p.by = nm;
  const n = {}; const keep = P.sort(rank).filter(r => (n[r.u] = (n[r.u] || 0) + 1) <= 6).slice(0, 60); return { pals: keep, fresh: fresh.filter(r => keep.includes(r)) };
}
/** the shape the tower's ghosts have */
export const spirit = r => ({ name: r.by, sword: { id: r.sw, lv: r.lv }, look: r.look, ch: r.ch, depth: r.d, pal: r.u, won: r.won, key: r.u + r.g + r.ch });
/** a friend's heir who holds the stairs on this floor, if one got about this far: two in a climb at most, and never the same one twice */
export const near = (pals, d, met = []) => { if (d < 4 || met.length > 1) return null; const L = pals.filter(r => valid(r) && !met.includes(r.u + r.g + r.ch) && Math.abs(Math.min(19, Math.max(4, r.d)) - d) <= 2); return L.length ? spirit(L[Math.random() * L.length | 0]) : null; };
/** how much tougher or softer a rival is than a plain ghost on your own floor */
export const grit = (r, d) => Math.max(.82, Math.min(1.3, 1 + .03 * (r - d)));
