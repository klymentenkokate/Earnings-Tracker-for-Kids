// filmload.js - loads a whole film into memory before playing it, so weak Wi-Fi cannot stop it half way (25 Dec 2026).
// filmLoad(video, url, {autoplay}) shows the percentage on top of the video; filmPrefetch(url) starts early. If it cannot load, the film streams as before.
(() => {
  // tries count only while nothing arrives: every new piece resets them
  const jobs = new Map(), KEEP = 2, STALL = 6000, OFFER = 20000, TRIES = 6;
  function job(url) {
    if (jobs.has(url)) { const j = jobs.get(url); jobs.delete(url); jobs.set(url, j); return j; }
    const j = { pct: 0, on: new Set(), ctl: null, dead: false }; jobs.set(url, j);
    j.done = (async () => {
      let parts = [], got = 0, total = 0;
      for (let n = 0; n < TRIES && !j.dead; n++) {
        const ctl = j.ctl = new AbortController(); let dog;
        const feed = () => { clearTimeout(dog); dog = setTimeout(() => ctl.abort(), STALL); };
        try {
          feed();
          const r = await fetch(url, { signal: ctl.signal, headers: got ? { Range: `bytes=${got}-` } : {} });
          if (!r.ok) throw new Error('HTTP ' + r.status);
          if (got && r.status !== 206) { parts = []; got = 0; }
          if (!got) total = +r.headers.get('content-length') || 0;
          const rd = r.body.getReader();
          for (;;) { const { done, value } = await rd.read(); if (done) break; feed(); parts.push(value); got += value.length; n = -1; j.pct = total ? Math.min(99, Math.floor(got / total * 100)) : 0; j.on.forEach(f => f(j.pct)); }
          clearTimeout(dog);
          if (!total || got >= total) { j.pct = 100; return URL.createObjectURL(new Blob(parts, { type: 'video/mp4' })); }
        } catch (e) { clearTimeout(dog); if (j.dead) break; await new Promise(r => setTimeout(r, 700 * (n + 2))); }
      }
      throw new Error('film not loaded');
    })();
    j.done.catch(() => { if (jobs.get(url) === j) jobs.delete(url); });
    while (jobs.size > KEEP) { const [k, o] = jobs.entries().next().value; jobs.delete(k); drop(o); }
    return j;
  }
  function drop(o) { o.dead = true; o.ctl && o.ctl.abort(); o.done.then(u => setTimeout(() => URL.revokeObjectURL(u), 1000), () => {}); }
  function cover(v) {
    let w = v.parentNode;
    if (!w.classList.contains('film-wrap')) { w = document.createElement('div'); w.className = 'film-wrap'; w.style.cssText = 'position:relative;width:100%'; v.replaceWith(w); w.append(v); }
    let c = w.querySelector('.film-cover');
    if (!c) { c = document.createElement('div'); c.className = 'film-cover'; c.style.cssText = 'position:absolute;inset:0;display:flex;flex-direction:column;gap:12px;align-items:center;justify-content:center;color:#fff;background:rgba(8,10,18,.9);border-radius:14px;font-weight:800;text-align:center;z-index:2'; w.append(c); }
    c.innerHTML = '<div class="film-txt">Cargando vídeo…</div><div style="width:62%;height:10px;border-radius:9px;background:rgba(255,255,255,.2);overflow:hidden"><div class="film-bar" style="height:100%;width:0;background:#ffbe5c;transition:width .3s"></div></div>';
    return c;
  }
  window.filmPrefetch = url => { try { if (window.fetch && window.ReadableStream) job(url); } catch (e) {} };
  window.filmLoad = (v, url, o = {}) => {
    const go = src => { v.src = src; v.controls = true; if (o.autoplay) v.play().catch(() => {}); };
    if (!window.fetch || !window.ReadableStream || !window.AbortController) return go(url);
    v.removeAttribute('src'); v.load(); v.controls = false; v._film = url;
    const c = cover(v), mine = () => v._film === url && v.isConnected, j = job(url);
    const show = p => { const t = c.querySelector('.film-txt'), b = c.querySelector('.film-bar'); if (t && mine()) { t.textContent = `Cargando vídeo… ${p} %`; b.style.width = p + '%'; } };
    const end = src => { clearTimeout(slow); j.on.delete(show); if (!mine()) return; v._film = null; c.remove(); go(src); };
    const slow = setTimeout(() => { if (!mine()) return; const b = document.createElement('button'); b.textContent = 'Verlo ya (puede pararse)'; b.style.cssText = 'border:0;border-radius:99px;padding:8px 16px;font:inherit;font-size:.85rem;background:rgba(255,255,255,.18);color:#fff'; b.onclick = () => end(url); c.append(b); }, OFFER);
    j.on.add(show); show(j.pct); j.done.then(end, () => end(url));
  };
})();
