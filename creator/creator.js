// Creador de contenido (28 Dec 2026): a video calendar at the bottom of the kid's main page. Every kid starts with an empty one.
// This file is public and holds no videos, texts, names or faces: they live in the household's private state (kid.creator).
// An admin can fill it from a "#creador=<deflated base64url JSON>" link; existing cards keep the day the kid chose,
// unless the link says replan: then its fixed days win and every other coming card closes up behind them, in the order it had, one a day.
(function () {
  const $ = id => document.getElementById(id);
  const TAGS = { pub: ['Publicado', '✅'], sched: ['Programado', '⏰'], voice: ['Narración hecha', '🎙️'], video: ['Vídeo creado', '🎬'], idea: ['Idea', '💡'] };
  const RANK = ['idea', 'video', 'voice', 'sched', 'pub'];
  const DOW = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'], MON = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  const WEEKS = 6, SECOND = '18:00';   // hour of the second video of a day
  let view = localStorage.getItem('creator-view') || (innerWidth < 640 ? 'grid' : 'cal'), shift = 0, drag = null, lastDrag = 0, openId = null, queue = Promise.resolve();

  // ── dates (plain yyyy-mm-dd, local time) ──
  const D = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d, 12); };
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const add = (s, n) => { const d = D(s); d.setDate(d.getDate() + n); return iso(d); };
  const nice = s => { const d = D(s); return `${DOW[(d.getDay() + 6) % 7]} ${d.getDate()} ${MON[d.getMonth()]}`; };
  const today = () => todayStr();

  // ── data ──
  const box = () => state.creator || (state.creator = { items: [] });
  const items = () => (state && state.creator && state.creator.items) || [];
  const byId = id => items().find(x => x.id === id);
  const mayEdit = () => can('createActivity');
  const tagOf = it => it.tag === 'sched' && !it.warn && new Date(`${it.date}T${it.time || '11:00'}`) <= new Date() ? 'pub' : TAGS[it.tag] ? it.tag : 'idea';
  const movable = it => mayEdit() && tagOf(it) !== 'pub';
  const hasVoice = it => RANK.indexOf(tagOf(it)) >= 2;
  function freeDay(list, skip) { let d = add(today(), 1); while (list.some(x => x.date === d && x !== skip)) d = add(d, 1); return d; }
  const onDay = (list, d, skip) => list.filter(x => x.date === d && x !== skip).sort((a, b) => (a.time || '').localeCompare(b.time || ''));
  // Where every card ends up when one is moved (only days after today). Nothing is changed here: put() writes it, so it can run twice safely.
  // mode 'two' = second video of that day (two at most); mode 'swap' = changes places, day and hour, with the card that was there.
  function plan(list, id, date, mode, otherId, time) {
    const it = list.find(x => x.id === id), out = []; if (!it || date <= today()) return out;
    const here = onDay(list, date, it), set = (x, d, t) => out.push({ id: x.id, date: d, time: t, warn: !!x.warn || (x.tag === 'sched' && (x.date !== d || (x.time || '11:00') !== t)) }), mine = time || it.time || '11:00';
    if (!here.length || (mode === 'two' && here.length < 2)) { set(it, date, here.length && (here[0].time || '11:00') === mine ? (mine === SECOND ? '11:00' : SECOND) : mine); return out; }
    const other = here.find(x => x.id === otherId) || here[0];
    if (it.date === date) { set(it, date, other.time || SECOND); set(other, date, it.time || '11:00'); return out; }
    const back = it.date > today() ? it.date : freeDay(list, other);
    set(it, date, other.time || mine); set(other, back, back === it.date ? mine : other.time || '11:00'); return out;
  }
  const put = (list, ps) => ps.forEach(p => { const x = list.find(y => y.id === p.id); if (x) { x.date = p.date; x.time = p.time; if (p.warn) x.warn = true; else delete x.warn; } });

  // Newest cloud copy first, then the change, so another device's work is not overwritten.
  async function refresh() {
    if (!syncConfig || !authSession) return true;
    const kidId = state.id;
    if (!(await validateAuthSession())) return false;
    if (syncTimeout) { clearTimeout(syncTimeout); syncTimeout = null; await pushToCloud(); if (syncStatus === 'error') return false; }
    await pullFromCloud(); if (syncStatus === 'error') return false;
    const k = appData.kids.find(x => x.id === kidId); if (!k) return false;
    appData.activeKidId = kidId; state = k; return true;
  }
  function change(fn) {
    if (!mayEdit()) return Promise.resolve();
    const kidId = state.id; fn(box()); build();
    return queue = queue.then(async () => {
      if (!state || state.id !== kidId) return;
      const mine = JSON.stringify(state.creator);
      if (syncConfig && authSession) { if (await refresh()) fn(box()); else if (state.id === kidId) state.creator = JSON.parse(mine); }
      if (state.id !== kidId) return;
      save(); build();
    }).catch(e => console.error('creator', e));
  }

  // ── pictures ──
  const okImg = s => /^creator\/img\/[\w-]+\.jpg$/.test(s || '') || /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(s || '');
  const okYt = s => /^[\w-]{11}$/.test(s || '');
  const ytId = s => { const m = /(?:v=|youtu\.be\/|shorts\/|live\/|^)([\w-]{11})(?:[?&#/]|$)/.exec((s || '').trim()); return m ? m[1] : ''; };
  function thumb(it) {
    const t = tagOf(it), yt = t === 'pub' && okYt(it.yt), own = okImg(it.pic) ? it.pic : '', film = okImg(it.img) ? it.img : '', base = own || film;
    const src = yt ? `https://i.ytimg.com/vi/${it.yt}/mqdefault.jpg` : base, face = state.creator && okImg(state.creator.face) && hasVoice(it) && !own && !yt;
    return `<span class="cr-th">${src ? `<img src="${src}" alt="" draggable="false" loading="lazy" ${yt && base ? `onerror="this.onerror=null;this.src='${base}'"` : ''}>` : `<span class="cr-emo">${esc(it.emoji || '💡')}</span>`}${face ? `<img class="cr-face" src="${state.creator.face}" alt="" draggable="false">` : ''}</span>`;
  }
  function card(it) {
    const t = tagOf(it), late = t !== 'pub' && it.date < today();
    return `<button type="button" class="cr-card t-${t}${movable(it) ? ' mov' : ''}${late ? ' late' : ''}" data-cr-id="${esc(it.id)}" title="${esc(it.title)}">${thumb(it)}<span class="cr-tag">${TAGS[t][1]} <i>${TAGS[t][0]}</i></span><span class="cr-ti">${esc(it.title)}</span><span class="cr-hr">${late ? '¡No salió! Muévelo' : esc(it.time || '')}</span>${it.warn ? '<span class="cr-warn" title="Cámbialo también en YouTube">⚠️ YouTube</span>' : ''}</button>`;
  }

  // shown over the lower half of a day with one video while a card is being moved
  const slot = (d, here) => d > today() && here.length === 1 ? '<span class="cr-second">+ 2.º vídeo</span>' : '';

  // ── the section ──
  function build() {
    const el = $('creator-slot'); if (!el || !state || (drag && drag.on)) return;
    const list = items(), T = today();
    if (!list.length) {
      el.innerHTML = `<div class="section cr cr-none"><div class="section-title">Creador de contenido</div><p>¿Haces vídeos? Aquí puedes planear qué sale cada día.</p>${mayEdit() ? '<button class="cr-btn main" onclick="creatorNew()">+ Mi primer vídeo</button>' : ''}</div>`; return;
    }
    const n = {}; list.forEach(x => n[tagOf(x)] = (n[tagOf(x)] || 0) + 1);
    let body;
    if (view === 'cal') {
      const start = add(T, -((D(T).getDay() + 6) % 7) - 7 + shift * 7), end = add(start, WEEKS * 7 - 1);
      body = `<div class="cal-nav"><button class="cal-nav-btn" onclick="creatorShift(-4)" aria-label="Antes">‹</button><div class="cal-month-label">${D(start).getDate()} ${MON[D(start).getMonth()]} – ${D(end).getDate()} ${MON[D(end).getMonth()]}</div><button class="cal-nav-btn" onclick="creatorShift(4)" aria-label="Después">›</button>${shift ? '<button class="cr-btn" onclick="creatorShift(0)">Hoy</button>' : ''}</div>
        <div class="cr-cal">${DOW.map(d => `<b class="cr-dow">${d}</b>`).join('')}${Array.from({ length: WEEKS * 7 }, (_, i) => {
          const d = add(start, i), here = onDay(list, d), c = D(d);
          return `<div class="cr-day${d < T ? ' past' : d === T ? ' today' : ' fut'}" ${d > T ? `data-cr-day="${d}"` : ''}><span class="cr-dn">${d === T ? 'Hoy ' : ''}${c.getDate()}${c.getDate() === 1 || !i ? ' ' + MON[c.getMonth()] : ''}</span>${here.map(card).join('')}${slot(d, here)}</div>`;
        }).join('')}</div>`;
    } else {
      const days = [...new Set(list.map(x => x.date))].sort(), last = days[days.length - 1] > T ? days[days.length - 1] : T;
      for (let d = add(T, 1), z = add(last, 2); d <= z && days.length < 400; d = add(d, 1)) if (!days.includes(d)) days.push(d);
      body = `<div class="cr-grid">${days.sort().map(d => { const here = onDay(list, d); return (here.length ? here : [null]).map((x, i) => `<div class="cr-day g${d < T ? ' past' : d === T ? ' today' : ' fut'}" ${d > T ? `data-cr-day="${d}"` : ''}><span class="cr-dn">${d === T ? 'Hoy · ' : ''}${nice(d)}${i ? ' · 2.º' : ''}</span>${x ? card(x) + slot(d, here) : '<span class="cr-free">Día libre</span>'}</div>`).join(''); }).join('')}</div>`;
    }
    el.innerHTML = `<div class="section cr"><div class="section-title">Creador de contenido</div>
      <div class="cr-top"><div class="cr-sw" role="group" aria-label="Vista"><button class="${view === 'cal' ? 'on' : ''}" onclick="creatorView('cal')">📅 Calendario</button><button class="${view === 'grid' ? 'on' : ''}" onclick="creatorView('grid')">🔲 Cuadrícula</button></div>${mayEdit() ? '<button class="cr-btn main" onclick="creatorNew()">+ Vídeo</button>' : ''}</div>
      <div class="cr-key">${Object.keys(TAGS).filter(k => n[k]).map(k => `<span class="t-${k}">${TAGS[k][1]} ${TAGS[k][0]} <b>${n[k]}</b></span>`).join('')}</div>${body}
      <p class="cr-help">${mayEdit() ? 'Mantén pulsada una tarjeta y arrástrala a otro día. Si ese día ya tiene vídeo, suéltala abajo para que sea el 2.º, o encima para cambiarlos. Tócala para abrirla.' : 'Toca una tarjeta para abrirla.'}</p></div>`;
  }
  window.buildCreator = build;
  window.creatorView = v => { view = v; localStorage.setItem('creator-view', v); build(); };
  window.creatorShift = n => { shift = n ? shift + n : 0; build(); };

  // ── hold and move ──
  // the day under the finger, and whether it would be the second video there or change places with a card
  function cell(x, y) {
    const e = document.elementFromPoint(x, y), day = e && e.closest('[data-cr-day]'); if (!day) return null;
    const c = e.closest('[data-cr-id]'), here = onDay(items(), day.dataset.crDay, byId(drag.id));
    return { day, other: c && c.dataset.crId, mode: here.length === 1 && byId(drag.id).date !== day.dataset.crDay && !c ? 'two' : here.length ? 'swap' : 'free' };
  }
  function begin() {
    drag.on = true; const r = drag.el.getBoundingClientRect(), g = drag.el.cloneNode(true);
    g.className += ' cr-ghost'; g.style.width = r.width + 'px'; drag.dx = drag.x - r.left; drag.dy = drag.y - r.top;
    document.body.appendChild(g); drag.ghost = g; drag.el.classList.add('lift'); const src = drag.el.closest('.cr-day'); src && src.classList.add('src'); document.body.classList.add('cr-dragging');
    if (navigator.vibrate) try { navigator.vibrate(25); } catch (e) {}
    move(); (function edge() { if (!drag || !drag.on) return; const v = drag.y < 70 ? -11 : drag.y > innerHeight - 70 ? 11 : 0; if (v) { scrollBy(0, v); move(); } requestAnimationFrame(edge); })();
  }
  function move() {
    drag.ghost.style.transform = `translate(${drag.x - drag.dx}px,${drag.y - drag.dy}px) rotate(2deg) scale(1.04)`;
    const c = cell(drag.x, drag.y), o = drag.over; if (o && (!c || c.day !== o.day || c.mode !== o.mode)) o.day.classList.remove('over', 'two', 'swap', 'free');
    if (c) c.day.classList.add('over', c.mode); drag.over = c;
  }
  function end(drop) {
    if (!drag) return; clearTimeout(drag.timer); const d = drag; drag = null; if (!d.on) return;
    lastDrag = Date.now(); d.ghost.remove(); d.el.classList.remove('lift'); document.body.classList.remove('cr-dragging'); d.over && d.over.day.classList.remove('over', 'two', 'swap', 'free'); document.querySelectorAll('.cr-day.src').forEach(x => x.classList.remove('src'));
    if (drop && d.over) moveTo(d.id, d.over.day.dataset.crDay, d.over.mode, d.over.other); else { build(); if (drop && d.out) toast('Solo puedes moverlo a un día que todavía no ha llegado.'); }
  }
  function moveTo(id, date, mode, other) {
    const it = byId(id); if (!it || !movable(it) || date <= today() || (it.date === date && (!other || other === id))) { build(); return; }
    const ps = plan(items(), id, date, mode, other), was = ps.map(p => { const x = byId(p.id); return { id: x.id, date: x.date, time: x.time, warn: !!x.warn }; }), yt = ps.some(p => byId(p.id).tag === 'sched');
    change(c => put(c.items, ps));
    toast(`${mode === 'two' ? `Segundo vídeo del ${nice(date)}, a las ${ps[0].time}.` : `Ahora sale el ${nice(date)}${ps.length > 1 ? `, a las ${ps[0].time}. Han cambiado de sitio` : ''}.`}${yt ? ' Cámbialo también en YouTube.' : ''}`, () => change(c => put(c.items, was)));
  }
  document.addEventListener('pointerdown', e => {
    const el = e.target.closest && e.target.closest('#creator-slot [data-cr-id]'); if (!el || e.button || drag) return;
    const it = byId(el.dataset.crId); if (!it || !movable(it)) return;
    drag = { id: it.id, el, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, pid: e.pointerId, touch: e.pointerType !== 'mouse' };
    if (drag.touch) drag.timer = setTimeout(() => drag && begin(), 260);
  });
  document.addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.pid) return; drag.x = e.clientX; drag.y = e.clientY;
    const far = Math.hypot(drag.x - drag.x0, drag.y - drag.y0);
    if (!drag.on) { if (drag.touch) { if (far > 10) end(false); } else if (far > 6) begin(); return; }
    if (far > 25) drag.out = true; move();
  });
  document.addEventListener('pointerup', e => drag && e.pointerId === drag.pid && end(true));
  document.addEventListener('pointercancel', e => drag && e.pointerId === drag.pid && end(false));
  document.addEventListener('touchmove', e => { if (drag && drag.on) e.preventDefault(); }, { passive: false });
  document.addEventListener('contextmenu', e => { if (e.target.closest && e.target.closest('#creator-slot [data-cr-id]') && (drag || Date.now() - lastDrag < 600)) e.preventDefault(); });
  document.addEventListener('click', e => { const el = e.target.closest && e.target.closest('#creator-slot [data-cr-id]'); if (el && Date.now() - lastDrag > 350) openCard(el.dataset.crId); });

  function toast(msg, undo) {
    const old = $('cr-toast'); if (old) old.remove(); const t = document.createElement('div'); t.id = 'cr-toast'; t.setAttribute('role', 'status'); t.textContent = msg;
    if (undo) { const b = document.createElement('button'); b.textContent = 'Deshacer'; b.onclick = () => { undo(); t.remove(); }; t.appendChild(b); }
    document.body.appendChild(t); setTimeout(() => t.remove(), 7000);
  }

  // ── one video ──
  function openCard(id) {
    const it = byId(id); if (!it) return; openId = id; if ($('cr-toast')) $('cr-toast').remove(); const t = tagOf(it), ed = mayEdit(), lock = !ed || t === 'pub', dis = ed ? '' : 'disabled';
    let ov = $('cr-modal'); if (!ov) { ov = document.createElement('div'); ov.id = 'cr-modal'; ov.className = 'modal-overlay'; ov.addEventListener('click', e => { if (e.target === ov) creatorClose(); }); document.body.appendChild(ov); }
    ov.innerHTML = `<div class="modal cr-box" role="dialog" aria-modal="true" aria-label="Vídeo"><button class="cr-x" onclick="creatorClose()" aria-label="Cerrar">✕</button>
      <div class="cr-pic">${thumb(it)}</div>
      <label class="cr-f">Título<input id="cr-title" value="${esc(it.title)}" maxlength="120" ${dis}></label>
      <div class="cr-f">Etiqueta<div class="cr-tags" id="cr-tags">${Object.keys(TAGS).map(k => `<button type="button" class="t-${k}${k === t ? ' on' : ''}" data-t="${k}" aria-pressed="${k === t}" ${dis} onclick="creatorTag('${k}')">${TAGS[k][1]} ${TAGS[k][0]}</button>`).join('')}</div></div>
      <div class="cr-two"><label class="cr-f">Día<input type="date" id="cr-date" value="${it.date}" ${t === 'pub' ? `max="${today()}"` : it.date > today() ? `min="${add(today(), 1)}"` : ''} ${lock ? 'disabled' : ''} onchange="creatorDay()"></label><label class="cr-f">Hora<input type="time" id="cr-time" value="${esc(it.time || (t === 'pub' ? '' : '11:00'))}" ${lock ? 'disabled' : ''}></label></div>
      <div class="cr-ask" id="cr-ask" hidden></div>
      ${it.warn ? `<div class="cr-note">⚠️ Has cambiado un vídeo programado. YouTube no lo sabe: cámbialo también allí.${ed ? '<button type="button" class="cr-btn" onclick="creatorDone()">Ya lo he cambiado</button>' : ''}</div>` : ''}
      <div class="cr-f">Texto para grabar<div class="cr-text" id="cr-text">${it.text ? esc(it.text) : '<em>Todavía no hay texto.</em>'}</div></div>
      <textarea id="cr-edit" rows="10" hidden></textarea>
      <div class="cr-row">${it.text ? '<button type="button" class="cr-btn" onclick="creatorRead(true)">🔎 Leer en grande</button>' : ''}${ed ? '<button type="button" class="cr-btn" id="cr-eb" onclick="creatorEdit()">✏️ Escribir</button>' : ''}${t === 'pub' && okYt(it.yt) ? `<a class="cr-btn" href="https://www.youtube.com/watch?v=${it.yt}" target="_blank" rel="noopener">▶️ Ver en YouTube</a>` : ''}</div>
      ${ed ? `<details class="cr-more"><summary>Más opciones</summary><label class="cr-f">Enlace de YouTube<input id="cr-yt" value="${okYt(it.yt) ? 'https://youtu.be/' + it.yt : ''}" placeholder="https://youtu.be/…"></label><label class="cr-btn cr-up">🖼️ Cambiar imagen<input type="file" accept="image/*" onchange="creatorPic(this)"></label><button type="button" class="cr-btn del" onclick="creatorDelete()">🗑️ Borrar vídeo</button></details>
      <div class="modal-actions"><button class="btn-cancel-settings" onclick="creatorClose()">Cancelar</button><button class="btn-save-settings" onclick="creatorSave()">Guardar</button></div>` : ''}</div>`;
    ov.classList.add('open'); ov.firstChild.scrollTop = 0; document.body.style.overflow = 'hidden';
  }
  window.creatorClose = () => { const o = $('cr-modal'); if (o) o.classList.remove('open'); creatorRead(false); document.body.style.overflow = ''; openId = null; };
  window.creatorTag = k => {
    document.querySelectorAll('#cr-tags button').forEach(b => { const on = b.dataset.t === k; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    const it = byId(openId), d = $('cr-date'), was = tagOf(it) === 'pub', pub = k === 'pub'; d.disabled = pub && was; $('cr-time').disabled = pub;
    if (pub) { d.min = ''; d.max = today(); if (d.value > today()) d.value = today(); } else { d.max = ''; d.min = was || it.date > today() ? add(today(), 1) : ''; if (!was && d.value !== it.date && !(d.value > today())) d.value = it.date; }
    creatorDay();
  };
  // the day picked already has a video: second of the day, or change places?
  window.creatorDay = () => {
    const it = byId(openId), a = $('cr-ask'), d = $('cr-date').value, on = document.querySelector('#cr-tags .on'), here = it && d > today() && d !== it.date && !(on && on.dataset.t === 'pub') ? onDay(items(), d, it) : [];
    a.hidden = !here.length; if (!here.length) { a.innerHTML = ''; return; }
    a.innerHTML = here.length > 1 ? `Ese día ya tiene dos vídeos. Este cambiará de sitio con «${esc(here[0].title)}».` : `Ese día ya sale «${esc(here[0].title)}».<label><input type="radio" name="cr-mode" value="two" checked> Ponerlo como 2.º vídeo del día</label><label><input type="radio" name="cr-mode" value="swap"> Cambiarlos de sitio</label>`;
  };
  window.creatorEdit = () => { const a = $('cr-edit'); a.hidden = false; a.value = byId(openId).text || ''; $('cr-text').hidden = true; $('cr-eb').hidden = true; a.focus(); };
  window.creatorRead = on => {
    let r = $('cr-read'); if (!on) { if (r) r.remove(); return; }
    r = document.createElement('div'); r.id = 'cr-read'; r.innerHTML = `<button class="cr-x" onclick="creatorRead(false)" aria-label="Cerrar">✕</button><div>${esc(byId(openId).text).split('\n').filter(x => x.trim()).map(x => `<p>${x}</p>`).join('')}</div>`; document.body.appendChild(r);
  };
  document.addEventListener('keydown', e => { if (e.key !== 'Escape' || !openId) return; if ($('cr-read')) creatorRead(false); else creatorClose(); });
  window.creatorDone = () => { const id = openId; change(c => { const x = c.items.find(y => y.id === id); if (x) delete x.warn; }); openCard(id); };
  window.creatorSave = () => {
    const id = openId, it = byId(id); if (!it) return;
    const title = $('cr-title').value.trim() || it.title, on = document.querySelector('#cr-tags .on'), sel = on ? on.dataset.t : it.tag, tag = sel === tagOf(it) ? it.tag : sel, date = $('cr-date').value, time = $('cr-time').value || '11:00', ed = $('cr-edit'), text = ed.hidden ? null : ed.value.trim(), raw = $('cr-yt').value.trim(), yt = ytId(raw);
    if (raw && !yt) { alert('Ese enlace de YouTube no funciona. Cópialo otra vez.'); return; }
    if (!date || (tag !== 'pub' && date !== it.date && !(date > today()))) { alert('Elige un día que todavía no ha llegado.'); return; }
    if (tag === 'pub' && date > today()) { alert('Ese día todavía no ha llegado. Usa «Programado».'); return; }
    const m = document.querySelector('input[name="cr-mode"]:checked'), ps = tag !== 'pub' && date !== it.date ? plan(items(), id, date, m ? m.value : 'swap', null, time) : [];
    change(c => { const x = c.items.find(y => y.id === id); if (!x) return; if (tag !== 'pub') { if (x.tag === 'sched' && tag === 'sched' && (x.time || '11:00') !== time) x.warn = true; x.time = time; put(c.items, ps); } else if (x.tag !== 'pub') x.date = date; x.title = title; if (x.tag !== tag) delete x.warn; x.tag = tag; if (text !== null) x.text = text; if (yt) x.yt = yt; else delete x.yt; });
    creatorClose();
  };
  window.creatorDelete = () => { const id = openId; if (!confirm('¿Borrar este vídeo del calendario?')) return; change(c => { c.items = c.items.filter(x => x.id !== id); }); creatorClose(); };
  window.creatorNew = () => { const id = uid(); change(c => { if (!c.items.some(x => x.id === id)) c.items.push({ id, title: 'Vídeo nuevo', tag: 'idea', date: freeDay(c.items), time: '11:00', text: '' }); }); openCard(id); $('cr-title').select(); };
  window.creatorPic = async inp => {
    const f = inp.files[0], id = openId; if (!f) return;
    try { const b = await createImageBitmap(f), cv = document.createElement('canvas'); cv.width = 320; cv.height = 180; const k = Math.max(320 / b.width, 180 / b.height); cv.getContext('2d').drawImage(b, (320 - b.width * k) / 2, (180 - b.height * k) / 2, b.width * k, b.height * k); const pic = cv.toDataURL('image/jpeg', .72); change(c => { const x = c.items.find(y => y.id === id); if (x) x.pic = pic; }); document.querySelector('.cr-pic').innerHTML = thumb(byId(id)); }
    catch (e) { alert('No he podido abrir esa imagen.'); }
  };

  // a video fixed on YouTube keeps its day; a third one there goes to the next free day (two a day is fine)
  function clear(list, it) { if (it.date > today()) onDay(list, it.date, list.find(y => y.id === it.id)).filter(y => y.tag !== 'sched').slice(1).forEach(y => { y.date = freeDay(list); }); }

  // ── an admin fills the calendar from a private link ──
  async function importLink() {
    const m = /^#creador=([\w-]+)$/.exec(location.hash); if (!m) return; let p;
    try { const bin = Uint8Array.from(atob(m[1].replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)); p = JSON.parse(await new Response(new Blob([bin]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text()); } catch (e) { alert('El enlace del calendario está incompleto.'); return; }
    if (!p || !Array.isArray(p.items) || !p.kid) return;
    const timer = setInterval(async () => {
      if (!(appData.kids.length && (syncConfig ? authSession && currentMember && syncStatus === 'ok' : true))) return;
      clearInterval(timer); history.replaceState(null, '', location.pathname + location.search);
      if (!isQuestAdmin()) { alert('Solo un administrador puede guardar el calendario.'); return; }
      const k = appData.kids.find(x => x.name.trim().toLowerCase().startsWith(String(p.kid).toLowerCase())) || (appData.kids.length === 1 ? appData.kids[0] : null);
      if (!k) { alert('No encuentro a ese niño en este hogar. Cambia de hogar y abre el enlace otra vez.'); return; }
      if (!confirm(`¿Guardar ${p.items.length} vídeos en el calendario de ${k.name}?${p.replan ? ' Se cambiarán las fechas al nuevo plan.' : ''}`)) return;
      state = k; appData.activeKidId = k.id;
      await change(c => {
        if (okImg(p.face)) c.face = p.face;
        p.items.forEach(n => {
          const x = c.items.find(y => y.id === n.id); if (!x) { const busy = n.date > today() && c.items.some(y => y.date === n.date); c.items.push({ ...n, date: busy && n.tag !== 'sched' ? freeDay(c.items) : n.date }); if (busy && n.tag === 'sched') clear(c.items, n); return; }
          ['title', 'text', 'img', 'pic', 'yt', 'emoji'].forEach(f => { if (n[f]) x[f] = n[f]; });
          if (n.tag === 'pub') { x.tag = 'pub'; x.date = n.date; x.time = n.time; delete x.warn; return; }   // published: the real day always wins
          if (RANK.indexOf(n.tag) > RANK.indexOf(x.tag)) { x.tag = n.tag; if (n.tag === 'sched') { x.date = n.date; x.time = n.time; delete x.warn; clear(c.items, x); } }
        });
        if (p.replan) {
          const fixed = new Set(p.items.filter(n => n.fix).map(n => n.id)), t = today();
          p.items.filter(n => n.fix && n.tag !== 'pub').forEach(n => { const x = c.items.find(y => y.id === n.id); x.date = n.date; x.time = n.time; delete x.warn; });
          const stay = c.items.filter(x => fixed.has(x.id) || x.date <= t || x.tag === 'sched' || x.tag === 'pub'), rest = c.items.filter(x => !stay.includes(x)).sort((x, y) => (x.date + (x.time || '')).localeCompare(y.date + (y.time || '')));
          rest.forEach(x => { x.date = freeDay(stay); x.time = '11:00'; stay.push(x); });
        }
      });
      clearTimeout(syncTimeout); syncTimeout = null; if (syncConfig && authSession) await pushToCloud();
      if (syncStatus === 'error') { alert('No se ha podido guardar. Comprueba internet y abre el enlace otra vez.'); return; }
      switchToKid(state.id); setTimeout(() => $('creator-slot').scrollIntoView({ behavior: 'smooth' }), 400);
    }, 400);
  }
  window.addEventListener('hashchange', importLink); importLink();
  setInterval(() => { if (state && items().length && !drag && !openId && document.visibilityState === 'visible') build(); }, 300000);   // "Programado" becomes "Publicado" by itself
})();
