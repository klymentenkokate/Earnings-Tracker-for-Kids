// Letter from Papá Noel (24 Dec 2026). An envelope above the kid's balance opens a letter; signing it pays the bonus once.
// NO letter text here: this file is public. The text lives in the household's private state (kid.letters[]), put there
// by an admin who opens a "#carta=<deflated base64url JSON>" link. Until the admin presses "Entregar", only admins see it
// and signing is a rehearsal (confetti, no money). The bonus is logged as type 'interest' + label, so it is never taxed.
(function () {
  const ART = 'letter/art/';
  const $ = id => document.getElementById(id);
  const cents = n => Math.round(n * 100);
  const eur = c => (c / 100).toFixed(2).replace('.', ',');
  const admin = () => isQuestAdmin();               // admin, or local mode
  const maySign = () => admin() || (currentMember && !isChampion());
  const visible = l => l.delivered || admin();
  const current = () => state && (state.letters || []).filter(visible).slice(-1)[0];
  let busy = false;

  function sums(l) {
    if (l.signed) return { saved: cents(l.signed.saved), bonus: cents(l.signed.bonus), total: cents(l.signed.total) };
    const saved = cents(state.balance), bonus = Math.round(saved * l.pct / 100);
    return { saved, bonus, total: saved + bonus };
  }
  function fmtText(t, l) {
    const s = sums(l);
    const v = { name: state.name, saved: eur(s.saved), bonus: eur(s.bonus), total: eur(s.total) };
    return esc(t).replace(/\{\{(\w+)\}\}/g, (m, k) => esc(v[k] ?? m)).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  }

  // ── envelope above the balance ──
  window.buildLetterIcon = function () {
    const box = $('letter-slot'); if (!box) return;
    const l = current();
    if (!l) { box.innerHTML = ''; return; }
    box.innerHTML = l.signed
      ? `<button class="lt-again" onclick="openLetter()">📜 Carta de Papá Noel · trato firmado</button>`
      : `<button class="lt-env" onclick="openLetter()" aria-label="Abrir la carta de Papá Noel">
          <svg viewBox="0 0 120 84" aria-hidden="true"><rect x="3" y="3" width="114" height="78" rx="8" fill="#fff8e7" stroke="#c9a66b" stroke-width="3"/>
          <path d="M5 78 46 42M115 78 74 42" stroke="#dcc08f" stroke-width="3" fill="none"/><path d="M5 7 60 50 115 7" fill="#fdeecb" stroke="#c9a66b" stroke-width="3" stroke-linejoin="round"/>
          <circle cx="60" cy="47" r="14" fill="#b3202c"/><path d="m60 38 2.6 5.8 6.3.6-4.8 4.2 1.4 6.2-5.5-3.3-5.5 3.3 1.4-6.2-4.8-4.2 6.3-.6z" fill="#ffd76a"/></svg>
          <span><strong>¡Tienes una carta!</strong><small>Del Polo Norte · toca para abrirla</small></span></button>`
        + (l.delivered ? '' : `<div class="lt-hidden">Solo tú la ves. ${esc(state.name)} todavía no.</div>`);
  };

  // ── the letter ──
  window.openLetter = function () {
    const l = current(); if (!l || !state) return;
    let ov = $('letter-overlay');
    if (!ov) {
      ov = document.createElement('div'); ov.id = 'letter-overlay'; ov.className = 'lt-overlay';
      ov.addEventListener('click', e => { if (e.target === ov) closeLetter(); });
      document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLetter(); });
      document.body.appendChild(ov);
    }
    const art = b => b.art && /^[a-z]+$/.test(b.art) ? `<img class="lt-art ${b.side === 'left' ? 'l' : 'r'} a-${b.art}" src="${ART}${b.art}.webp" alt="">` : '';
    const foot = l.signed
      ? `<div class="lt-stamp">Firmado por ${esc(state.name)}<br><small>${esc(l.signed.date.split('-').reverse().join('/'))}</small></div><button class="lt-later" onclick="closeLetter()">Cerrar</button>`
      : (maySign() ? `<button class="lt-sign" id="lt-sign" onclick="signLetter()">✍️ Yo, ${esc(state.name)}, firmo el trato</button>` : '')
        + `<button class="lt-later" onclick="closeLetter()">Cerrar sin firmar</button>`;
    const tools = admin() && !l.signed ? `<div class="lt-admin">${l.delivered
      ? `Entregada: ${esc(state.name)} ya puede verla y firmarla. <button onclick="deliverLetter(false)">Volver a esconderla</button>`
      : `Modo prueba: ${esc(state.name)} no la ve, y firmar aquí no cambia el saldo. <button onclick="deliverLetter(true)">Entregar a ${esc(state.name)}</button>`}</div>` : '';
    ov.innerHTML = `<div class="lt-paper" role="dialog" aria-modal="true" aria-label="Carta de Papá Noel">
      <button class="lt-x" onclick="closeLetter()" aria-label="Cerrar">✕</button>
      <div class="lt-head"><img class="lt-santa" src="${ART}santa.webp" alt=""><h2>${fmtText(l.title, l)}</h2><img class="lt-sleigh" src="${ART}sleigh.webp" alt=""></div>
      ${l.blocks.map(b => `<section>${art(b)}${b.text.map(t => `<p>${fmtText(t, l)}</p>`).join('')}</section>`).join('<div class="lt-star">★</div>')}
      <div class="lt-end"><div>${l.closing.map(t => `<p>${fmtText(t, l)}</p>`).join('')}<div class="lt-sig">${esc(l.from)}</div></div><img src="${ART}gifts.webp" alt=""></div>
      <div class="lt-foot">${foot}</div>${tools}</div>`;
    ov.classList.add('open'); ov.scrollTop = 0; document.body.style.overflow = 'hidden';
  };
  window.closeLetter = function () {
    if (busy) return;
    const ov = $('letter-overlay'); if (ov) ov.classList.remove('open');
    document.body.style.overflow = '';
  };

  // Get the newest cloud copy first, so a change (or a signature) made on another device is never lost or paid twice.
  async function refresh() {
    if (!syncConfig || !authSession) return true;      // local mode
    const kidId = state.id;
    if (!(await validateAuthSession())) return false;
    if (syncTimeout) { clearTimeout(syncTimeout); syncTimeout = null; await pushToCloud(); if (syncStatus === 'error') return false; }
    await pullFromCloud();
    if (syncStatus === 'error') return false;
    const k = appData.kids.find(x => x.id === kidId); if (!k) return false;
    appData.activeKidId = kidId; state = k; return true;
  }
  async function commit(prev) {                        // save now; undo everything if the cloud says no
    const kidId = state.id;
    save();
    if (!syncConfig || !authSession) return true;
    clearTimeout(syncTimeout); syncTimeout = null; await pushToCloud();
    if (syncStatus !== 'error') return true;
    appData = prev; state = appData.kids.find(x => x.id === kidId);
    localStorage.setItem(STORAGE_KEY_V4, JSON.stringify(appData));
    return false;
  }
  const NONET = 'No se ha podido guardar. Comprueba internet e inténtalo otra vez.';

  window.deliverLetter = async function (on) {
    if (busy || !admin()) return;
    const id = current().id; busy = true;
    try {
      if (!(await refresh())) { alert(NONET); return; }
      const l = state.letters.find(x => x.id === id), prev = JSON.parse(JSON.stringify(appData));
      if (!l.signed) l.delivered = on;
      if (!(await commit(prev))) { alert(NONET); return; }
    } finally { busy = false; }
    renderAll(); openLetter();
  };

  window.signLetter = async function () {
    if (busy || !maySign()) return;
    const l0 = current(); if (!l0 || l0.signed) return;
    const from = state.balance;
    if (!l0.delivered) {                               // rehearsal
      const s = sums(l0); closeLetter(); celebrate(from, s.total / 100, s.bonus, () => renderAll()); return;
    }
    if (isAdmin() && !confirm(`Has entrado como administrador. ¿Firmar de verdad? El dinero se añadirá al saldo de ${state.name}.`)) return;
    busy = true; const btn = $('lt-sign'); if (btn) { btn.disabled = true; btn.textContent = 'Firmando…'; }
    let ok = false, bonus = 0, before = from;
    try {
      if (!(await refresh())) alert(NONET);
      else {
        const l = (state.letters || []).find(x => x.id === l0.id);
        if (l && l.delivered && !l.signed) {
          const prev = JSON.parse(JSON.stringify(appData)), s = sums(l);
          before = state.balance; bonus = s.bonus; const b = s.bonus / 100;
          l.signed = { date: todayStr(), saved: s.saved / 100, bonus: b, total: s.total / 100, by: currentUserRef() };
          state.balance = +(state.balance + b).toFixed(4);
          state.interestApplied = +((state.interestApplied || 0) + b).toFixed(4);
          state.sessions.push({ id: uid(), type: 'interest', label: `🎅 Papá Noel +${l.pct}%`, date: todayStr(), minutes: 0, earned: b, manual: false, doneBy: currentUserRef() });
          ok = await commit(prev);
          if (ok) writeAuditLog('letter', `${state.name} firmó el trato de Papá Noel (+${fmtAmt(b)})`, prev); else alert(NONET);
        }
      }
    } catch (e) { console.error(e); alert(NONET); } finally { busy = false; }
    renderAll();
    if (ok) { closeLetter(); celebrate(before, state.balance, bonus); } else openLetter();
  };

  // ── fireworks + confetti + the balance counting up ──
  function celebrate(from, to, bonus, done) {
    const bal = $('balance-display'), card = bal.closest('.balance-card'), t0 = performance.now(), DUR = 7000;
    card.scrollIntoView({ block: 'center' }); card.classList.add('lt-glow');
    const tag = document.createElement('div'); tag.className = 'lt-plus'; tag.innerHTML = `+${eur(bonus)} €<small>¡Trato hecho! Feliz Navidad 🎅</small>`; document.body.appendChild(tag);
    const cv = document.createElement('canvas'); cv.className = 'lt-confetti'; document.body.appendChild(cv);
    const c = cv.getContext('2d'), W = cv.width = innerWidth, H = cv.height = innerHeight;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const COL = ['#e11d48', '#fbbf24', '#22c55e', '#38bdf8', '#a78bfa', '#fff3c4', '#f97316'], bits = [], R = Math.random;
    const pick = () => COL[R() * COL.length | 0];
    const burst = (x, y, n) => { const col = pick(); for (let i = 0; i < n; i++) { const a = R() * 6.283, v = 2 + R() * 7; bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: .07, d: .97, s: 2 + R() * 2.5, c: R() < .7 ? col : '#ffe9a8', life: 70 + R() * 40, dot: 1 }); } };
    const cannon = (x, dir) => { for (let i = 0; i < 70; i++) bits.push({ x, y: H, vx: dir * (2 + R() * W / 95), vy: -(9 + R() * H / 62), g: .24, d: .985, s: 6 + R() * 7, c: pick(), life: 330, r: R() * 6, vr: (R() - .5) * .35 }); };
    let next = 0, shots = 0, last = t0;
    if (!calm) { cannon(0, 1); cannon(W, -1); }
    (function frame(now) {
      const t = now - t0, step = Math.min(3, (now - last) / 16.7) || 1; last = now;
      const p = Math.min(1, Math.max(0, (t - 500) / 2400)), e = 1 - Math.pow(1 - p, 3);
      bal.textContent = fmtAmt(from + (to - from) * e);
      c.clearRect(0, 0, W, H);
      if (!calm && t < DUR - 2200 && t > next) { burst(W * (.12 + R() * .76), H * (.1 + R() * .4), 60); next = t + 330; if (++shots % 6 === 0) { cannon(0, 1); cannon(W, -1); } }
      for (let i = bits.length - 1; i >= 0; i--) {
        const b = bits[i]; b.vx *= Math.pow(b.d, step); b.vy = b.vy * Math.pow(b.d, step) + b.g * step; b.x += b.vx * step; b.y += b.vy * step; b.life -= step;
        if (b.life <= 0 || b.y > H + 30) { bits.splice(i, 1); continue; }
        c.globalAlpha = Math.min(1, b.life / 30); c.fillStyle = b.c;
        if (b.dot) { c.beginPath(); c.arc(b.x, b.y, b.s, 0, 7); c.fill(); }
        else { b.r += b.vr * step; c.save(); c.translate(b.x, b.y); c.rotate(b.r); c.scale(1, Math.cos(b.r * 2)); c.fillRect(-b.s / 2, -b.s / 3, b.s, b.s * .66); c.restore(); }
      }
      if (t < DUR) requestAnimationFrame(frame);
      else { cv.remove(); tag.remove(); card.classList.remove('lt-glow'); if (done) done(); }
    })(t0);
  }

  // ── admin puts a letter in the private state from a #carta= link ──
  async function unpack(s) {
    const bin = Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), ch => ch.charCodeAt(0));
    return JSON.parse(await new Response(new Blob([bin]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text());
  }
  async function importLetter() {
    const m = /^#carta=([\w-]+)$/.exec(location.hash); if (!m) return;
    let l; try { l = await unpack(m[1]); } catch (e) { alert('El enlace de la carta está incompleto.'); return; }
    if (!l || !l.id || !Array.isArray(l.blocks) || !Array.isArray(l.closing) || !(l.pct > 0 && l.pct <= 100)) return;
    const timer = setInterval(async () => {
      const ready = appData.kids.length && (syncConfig ? authSession && currentMember && syncStatus === 'ok' : true);
      if (!ready || busy) return;
      clearInterval(timer); history.replaceState(null, '', location.pathname + location.search);
      if (!admin()) { alert('Solo un administrador puede guardar la carta.'); return; }
      const k = appData.kids.find(x => x.name.trim().toLowerCase().startsWith(String(l.kid).toLowerCase())) || (appData.kids.length === 1 ? appData.kids[0] : null);
      if (!k) { alert(`No encuentro a ${l.kid} en este hogar. Cambia de hogar y abre el enlace otra vez.`); return; }
      const old = (k.letters || []).find(x => x.id === l.id);
      if (old && old.signed) { alert('Esta carta ya está firmada.'); return; }
      if (!confirm(`¿Guardar la carta de Papá Noel para ${k.name}? Solo tú la verás hasta que pulses «Entregar».`)) return;
      busy = true; let ok = false;
      try {
        state = k; appData.activeKidId = k.id;
        if (await refresh()) {
          const prev = JSON.parse(JSON.stringify(appData)), was = (state.letters || []).find(x => x.id === l.id);
          if (!(was && was.signed)) { delete l.signed; l.delivered = !!(was && was.delivered); state.letters = (state.letters || []).filter(x => x.id !== l.id).concat(l); ok = await commit(prev); }
        }
      } catch (e) { console.error(e); } finally { busy = false; }
      if (!ok) { alert(NONET); return; }
      switchToKid(state.id); openLetter();
    }, 400);
  }
  window.addEventListener('hashchange', importLetter);
  window.addEventListener('load', importLetter);
})();
