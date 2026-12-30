// Only on the website copy: notice a newer version and switch to it, but never in the middle of a run.
const mine = document.querySelector('meta[name=version]')?.content, KEEP = 'hollowkeep-files'; let busy = 0, ready = null;
const calm = () => document.querySelector('#fade.tap') || document.querySelector('#ui .logo'); // the title screens
const get = k => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch { return {}; } };
async function look() {
  if (busy || document.hidden) return; busy = 1;
  try {
    ready ||= await (await fetch('version.json', { cache: 'no-store' })).json(); const v = ready;
    if (v.v === mine) { localStorage.setItem(KEEP, JSON.stringify(v.f)); ready = null; }
    else if (sessionStorage.getItem('tried') !== v.v && calm()) { const had = get(KEEP), L = ['./', 'index.html', ...Object.keys(v.f).filter(f => had[f] !== v.f[f] && (had[f] || !f.startsWith('snd/')))]; await Promise.all(L.map(f => fetch(f, { cache: 'reload' }).then(r => { if (!r.ok) throw 0; return r.blob(); }))); if (calm()) { sessionStorage.setItem('tried', v.v); location.reload(); } }
    else if (sessionStorage.getItem('tried') === v.v) ready = null;
  } catch { ready = null; } busy = 0;
}
look(); document.addEventListener('visibilitychange', look); setInterval(look, 60000); setInterval(() => ready && look(), 1500);
