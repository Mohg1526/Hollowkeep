// Rooms: everyone who types the same short code shares their five best climbs. Only the website copy can reach the database.
// The key below only says which database to use. What a player may read or write is decided by firestore.rules.
import { pack, unpack, clean } from './rivals.js';
const KEY = 'AIzaSyDM_eJOlwph7R5mthjLg9VrIW0Azdc9Ln0', PROJECT = 'hollowkeep-13412', T = globalThis.HK_NET || {};
const AUTH = T.auth || 'https://identitytoolkit.googleapis.com', TOKEN = T.token || 'https://securetoken.googleapis.com', DB = (T.db || 'https://firestore.googleapis.com') + `/v1/projects/${PROJECT}/databases/(default)/documents/rooms/`, SLOT = 'hollowkeep-net';
export const here = !!(globalThis.HK_NET || document.querySelector('meta[name=version]'));
const mem = { get() { try { return JSON.parse(localStorage.getItem(SLOT)) || {}; } catch { return {}; } }, set(o) { try { localStorage.setItem(SLOT, JSON.stringify({ ...mem.get(), ...o })); } catch { } } };
const ask = async (url, o = {}) => { const c = new AbortController(), t = setTimeout(() => c.abort(), 12000); try { const r = await fetch(url, { ...o, signal: c.signal, cache: 'no-store' }), d = await r.json().catch(() => ({})); if (!r.ok) { const e = new Error('net'); e.code = r.status; throw e; } return d; } finally { clearTimeout(t); } };
/** the same seven letters for the same player on every phone */
const short = id => { let a = 2166136261, b = 5381; for (const c of id) { a = Math.imul(a ^ c.charCodeAt(0), 16777619); b = Math.imul(b, 33) ^ c.charCodeAt(0); } return ((a >>> 0).toString(36).padStart(7, '0') + (b >>> 0).toString(36).padStart(7, '0')).replace(/(.)./g, '$1').slice(0, 7); };
let pass = null, till = 0, going = null; // nobody makes an account: the phone gets an id the first time and keeps it
const enter = () => going ||= (async () => { try {
  if (pass && Date.now() < till) return pass; const m = mem.get();
  if (m.r) try { const d = await ask(`${TOKEN}/v1/token?key=${KEY}`, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: `grant_type=refresh_token&refresh_token=${encodeURIComponent(m.r)}` }); till = Date.now() + (d.expires_in - 120) * 1000; mem.set({ r: d.refresh_token, id: d.user_id }); return pass = { t: d.id_token, id: d.user_id }; } catch (e) { if (e.code !== 400) throw e; }
  const d = await ask(`${AUTH}/v1/accounts:signUp?key=${KEY}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"returnSecureToken":true}' }); till = Date.now() + (d.expiresIn - 120) * 1000; mem.set({ r: d.refreshToken, id: d.localId, sent: '' }); return pass = { t: d.idToken, id: d.localId };
} finally { going = null; } })();
const call = async (path, method = 'GET', body) => { const p = await enter(); return ask(DB + path, { method, headers: { Authorization: 'Bearer ' + p.t, ...(body ? { 'Content-Type': 'application/json' } : {}) }, body: body && JSON.stringify(body) }); };
export const tidy = s => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 7), fits = s => /^[A-Z]{5}[0-9]{2}$/.test(s);
export const newRoom = () => { const q = s => s[crypto.getRandomValues(new Uint32Array(1))[0] % s.length], c = () => q('BDFGHKLMNPRSTVWZ'), v = () => q('AEIOU'); return c() + v() + c() + v() + c() + q('23456789') + q('23456789'); };
export const me = async () => short((await enter()).id);
/** everybody else in a room */
export async function look(room) {
  const mine = (await enter()).id, d = await call(`${room}/members?pageSize=50`), out = []; for (const x of d.documents || []) { const id = x.name.split('/').pop(), by = clean(x.fields?.name?.stringValue); if (id === mine || !by) continue; const u = short(id), got = unpack(x.fields?.runs?.stringValue || ''); out.push({ u, by, runs: (got?.runs || []).slice(0, 5).map(r => ({ ...r, u, by })) }); } return out;
}
/** put your name and five best in the room, if they changed since last time */
export async function send(room, name, past) { const id = (await enter()).id, runs = pack(short(id), name, past, [], 1), sig = room + name + runs; if (mem.get().sent === sig) return; await call(`${room}/members/${id}`, 'PATCH', { fields: { name: { stringValue: name }, runs: { stringValue: runs } } }); mem.set({ sent: sig }); }
export async function quit(room) { const id = (await enter()).id; await call(`${room}/members/${id}`, 'DELETE'); mem.set({ sent: '' }); }
