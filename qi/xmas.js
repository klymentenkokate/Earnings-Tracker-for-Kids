// KLAXON DE NAVIDAD (24 Dec 2026) - family team game on one screen, on top of the Klaxon Quiz look and sounds (qi.js).
// Two teams answer by holding up fingers after 3-2-1; the obvious wrong answer sets off the klaxon (-10), the truth is +10.
// One x2 snowflake per team, the last question counts double. No money. A child plays: questions are only about snow,
// songs, animals, lights and food - never about who brings the presents or whether anything at Christmas is real.
const XM_Q = [   // o = [right, trap, other, other]; the order on screen is shuffled
  { e: '❄️', q: '¿Cuántas puntas tiene normalmente un copo de nieve?', en: 'How many points does a snowflake normally have?',
    o: ['6', '8', '5', '12'],
    f: 'El agua se congela formando hexágonos, por eso los copos tienen seis lados o seis puntas. ¡Los copos de papel con ocho puntas están mal hechos!', fe: 'Water freezes in hexagons, so snowflakes have six sides or six arms.' },
  { e: '🌺', q: 'En la flor de Pascua, ¿qué son esas partes rojas tan grandes?', en: 'What are the big red parts of a poinsettia?',
    o: ['Hojas', 'Pétalos', 'Frutos', 'Raíces'],
    f: 'Son hojas que se vuelven rojas. Las flores de verdad son las bolitas amarillas diminutas del centro.', fe: 'They are leaves that turn red. The real flowers are the tiny yellow bits in the middle.' },
  { e: '🚀', q: '¿Qué canción tocaron unos astronautas en el espacio en diciembre de 1965?', en: 'Which song did astronauts play in space in December 1965?',
    o: ['Jingle Bells', 'Noche de Paz', 'Cumpleaños feliz', 'Estrellita, ¿dónde estás?'],
    f: 'La tocaron en la nave Gemini 6 con una armónica y unos cascabeles que habían llevado a escondidas. ¡Fue el primer concierto en el espacio!', fe: 'They played it aboard Gemini 6 on a harmonica and small bells they had smuggled on board.' },
  { e: '🦌', q: '¿De qué color brillan los ojos de un reno en invierno?', en: 'What colour do a reindeer\'s eyes shine in winter?',
    o: ['Azules', 'Dorados', 'Rojos', 'Verdes'],
    f: 'En verano brillan dorados, pero en invierno el fondo del ojo cambia a azul. Así ven mejor en la oscuridad del Ártico.', fe: 'They shine gold in summer, but the back of the eye turns blue in winter, which helps them see in the Arctic dark.' },
  { e: '🎸', q: '¿En qué idioma se escribió «Noche de Paz»?', en: 'In which language was "Silent Night" written?',
    o: ['Alemán', 'Inglés', 'Español', 'Latín'],
    f: 'Se cantó por primera vez en un pueblo de Austria el 24 de diciembre de 1818. ¡Y la acompañaron con una guitarra!', fe: 'It was first sung in an Austrian village on 24 December 1818, with a guitar.' },
  { e: '🍗', q: '¿Qué cenan muchas familias de Japón en Navidad?', en: 'What do many families in Japan eat at Christmas?',
    o: ['Pollo frito', 'Sushi', 'Pavo relleno', 'Sopa de fideos'],
    f: 'Es una costumbre desde los años 70. Mucha gente encarga su cubo de pollo frito con semanas de antelación.', fe: 'It has been a custom since the 1970s. Many people order their bucket of fried chicken weeks ahead.' },
  { e: '🏝️', q: 'En el mapa hay una isla que se llama Isla de Navidad. ¿Por qué animal es famosa?', en: 'There is an island called Christmas Island. Which animal is it famous for?',
    o: ['Cangrejos rojos', 'Renos', 'Pingüinos', 'Osos polares'],
    f: 'Está en el océano Índico y hace calor todo el año. Millones de cangrejos rojos cruzan la isla hacia el mar, y hasta hay puentes para ellos.', fe: 'It is in the warm Indian Ocean. Millions of red crabs march to the sea, and they even have their own bridges.' },
  { e: '💡', q: 'En 1882 alguien encendió el primer árbol con luces eléctricas. ¿Quién fue?', en: 'Who lit the first Christmas tree with electric lights, in 1882?',
    o: ['Edward Johnson', 'Thomas Edison', 'Nikola Tesla', 'Alexander Graham Bell'],
    f: 'Edward Johnson trabajaba con Edison. Puso 80 bombillas rojas, blancas y azules en su árbol, ¡y además el árbol giraba!', fe: 'Edward Johnson worked with Edison. He put 80 red, white and blue bulbs on a tree that also turned.' },
  { e: '🕷️', q: 'En Ucrania, ¿qué adorno del árbol de Navidad da buena suerte?', en: 'Which Christmas tree decoration brings good luck in Ukraine?',
    o: ['Una araña', 'Una campana', 'Una herradura', 'Un gato'],
    f: 'Se cuelgan arañitas y telarañas brillantes. Un cuento habla de una familia pobre que se despertó con el árbol cubierto de telarañas de plata.', fe: 'People hang sparkly little spiders and webs, after a folk tale about a tree covered in silver webs.' },
  { e: '⛄', q: 'En 2008 un pueblo hizo una mujer de nieve gigante llamada Olympia. ¿Cuánto medía?', en: 'In 2008 a town built a giant snowwoman called Olympia. How tall was she?',
    o: ['37 metros', '10 metros', '18 metros', '95 metros'],
    f: '¡Como un edificio de doce pisos! La hicieron en Bethel, en Estados Unidos. Tenía árboles por brazos y esquís por pestañas.', fe: 'As tall as a twelve-storey building! She had trees for arms and skis for eyelashes.' },
  { e: '🔔', q: '¿Cuántas veces dice «Christmas» la letra original de «Jingle Bells»?', en: 'How many times do the original words of "Jingle Bells" say "Christmas"?',
    o: ['Ninguna', 'Más de diez', 'Una', 'Cinco'],
    f: '¡Cantadla y comprobadlo! Solo habla de ir en trineo por la nieve, de cascabeles y de reírse mucho.', fe: 'Sing it and check! It is only about a sleigh ride, bells and laughing.' },
  { e: '🎁', q: 'En la canción «Los doce días de Navidad» el primer día llega 1 regalo, el segundo 1 + 2, el tercero 1 + 2 + 3… ¿Cuántos regalos hay en total?', en: 'In "The Twelve Days of Christmas", how many gifts are there in total after all twelve days?',
    o: ['364', '78', '144', '12'],
    f: '78 son solo los del último día. Si sumas los doce días salen 364: ¡casi uno para cada día del año!', fe: '78 is only the last day. Add up all twelve days and you get 364, almost one for each day of the year.' },
];
const XM_T = [{ n: 'Equipo Reno', e: '🦌' }, { n: 'Equipo Pingüino', e: '🐧' }];
let xm = null;

function xmShow(html, cls = '') {
  qiShow(html, 'xm ' + cls);
  const l = document.querySelector('#lights'); if (l) { const d = document.createElement('div'); d.className = 'xm-lights'; d.innerHTML = l.innerHTML; qiRoot().appendChild(d); }
}
function xmasCard() {   // button above the balance, 24 Dec - 6 Jan
  const d = todayStr(); return d >= '2026-12-24' && d <= '2027-01-06' ? `<button class="xm-open" onclick="openXmas()"><span>📢</span><span><strong>Klaxon de Navidad</strong><small>Juego en equipos para toda la familia</small></span><span>▶</span></button>` : '';
}
function openXmas() {
  xm = null;
  const saved = (state.xmNames || []); const names = [0, 1, 2, 3, 4, 5].map(i => saved[i] ?? (i ? '' : state.name || ''));
  const col = t => `<div class="xm-team t${t}"><div class="xm-tn">${XM_T[t].e} ${XM_T[t].n}</div>${[0, 1, 2].map(j => `<input maxlength="14" value="${qiE(names[t * 3 + j])}" placeholder="Nombre" aria-label="${XM_T[t].n}, jugador ${j + 1}">`).join('')}</div>`;
  xmShow(`<div class="qi-card"><div class="qi-logo">📢 KLAXON DE NAVIDAD</div>
    <div class="xm-teams">${col(0)}${col(1)}</div>
    <button class="qi-btn ghost" onclick="xmMix()">🎲 Mezclar equipos</button>
    <div class="qi-rules"><div><b>+10</b> respuesta correcta</div><div class="neg"><b>−10</b> la respuesta obvia 📢</div><div><b>❄️ ×2</b> una vez por equipo</div></div>
    <div class="qi-hint">Cada equipo habla en secreto. A la de tres, los capitanes enseñan 1, 2, 3 o 4 dedos.</div>
    <button class="qi-btn big" onclick="xmStart()">¡Empezar! ▶</button></div>`);
}
const xmInputs = () => [...document.querySelectorAll('.xm-team input')];
function xmMix() { const i = xmInputs(), v = shuffle(i.map(x => x.value)); i.forEach((x, k) => { x.value = v[k]; }); qiSound('pop'); }
function xmStart() {
  const v = xmInputs().map(x => x.value.trim()); state.xmNames = v; save();
  const last = XM_Q.length - 1;
  xm = { teams: [0, 1].map(t => ({ names: v.slice(t * 3, t * 3 + 3).filter(Boolean), score: 0, joker: true })), qs: shuffle(XM_Q.slice(0, last)).concat(XM_Q[last]), n: -1 };
  document.documentElement.requestFullscreen?.().catch(() => {});
  xmNext();
}
const xmHead = () => `<div class="xm-head"><span class="t0">🦌 ${xm.teams[0].score}</span><small>${xm.n + 1} de ${xm.qs.length}</small><span class="t1">${xm.teams[1].score} 🐧</span></div>`;
function xmNext() {
  if (++xm.n >= xm.qs.length) return xmFinal();
  const q = xm.qs[xm.n]; xm.opts = shuffle([0, 1, 2, 3]); xm.pick = [null, null]; xm.x2 = [false, false];
  qiSound('pop'); xmQuestion(q);
}
function xmQuestion(q) {
  const last = xm.n === xm.qs.length - 1;
  const cap = t => { const a = xm.teams[t].names; return a.length ? qiE(a[xm.n % a.length]) : XM_T[t].n; };
  xmShow(`<div>${xmHead()}${last ? '<div class="xm-last">¡Última pregunta! Vale doble</div>' : ''}
    <div class="qi-q">${q.e} ${qiE(q.q)}</div><div class="qi-qes">${qiE(q.en)}</div>
    <div class="xm-opts">${xm.opts.map((o, i) => `<div><b>${i + 1}</b>${qiE(q.o[o])}</div>`).join('')}</div>
    <div class="xm-act" id="xm-act"><div class="qi-hint">Capitanes: 🦌 <b>${cap(0)}</b> contra 🐧 <b>${cap(1)}</b></div>
      <button class="qi-btn big" onclick="xmCount()">3, 2, 1… ¡dedos! ✋</button></div></div>`);
}
function xmCount() {
  let s = 3; const g = xm, n = xm.n;
  (function step() {
    const b = document.getElementById('xm-act'); if (!b || xm !== g || xm.n !== n) return;
    if (s > 0) { b.innerHTML = `<div class="qi-count">${s--}</div>`; qiSound('tick'); setTimeout(step, 850); }
    else { qiSound('chime'); xmPicks(); }
  })();
}
function xmPicks() {
  const b = document.getElementById('xm-act'); if (!b) return; const last = xm.n === xm.qs.length - 1;
  b.innerHTML = '<div class="xm-rows">' + [0, 1].map(t => `<div class="xm-row t${t}"><span>${XM_T[t].e}</span>${[0, 1, 2, 3].map(i => `<button class="${xm.pick[t] === i ? 'on' : ''}" onclick="xmPick(${t},${i})" aria-label="${XM_T[t].n}: respuesta ${i + 1}">${i + 1}</button>`).join('')}
    ${!last && xm.teams[t].joker ? `<button class="x2 ${xm.x2[t] ? 'on' : ''}" onclick="xmX2(${t})">❄️×2</button>` : ''}</div>`).join('')
    + `</div><button class="qi-btn big" ${xm.pick.includes(null) ? 'disabled' : ''} onclick="xmReveal()">¿Suena el klaxon? 📢</button>`;
  if (window.twemoji) twemoji.parse(b, { folder: 'svg', ext: '.svg' });
}
function xmPick(t, i) { xm.pick[t] = i; qiSound('pop'); xmPicks(); }
function xmX2(t) { xm.x2[t] = !xm.x2[t]; qiSound('pop'); xmPicks(); }
function xmReveal() {
  if (xm.done === xm.n) return; xm.done = xm.n;
  const g = xm, q = xm.qs[xm.n], last = xm.n === xm.qs.length - 1;
  xm.delta = [0, 1].map(t => { const o = xm.opts[xm.pick[t]], m = (last ? 2 : 1) * (xm.x2[t] ? 2 : 1); if (xm.x2[t]) xm.teams[t].joker = false; const d = (o === 0 ? 10 : o === 1 ? -10 : 0) * m; xm.teams[t].score += d; return d; });
  const hit = [0, 1].filter(t => xm.delta[t] < 0);
  if (!hit.length) return xmTruth();
  qiSound('klaxon');
  xmShow(`<div><div class="qi-klax-top">📢 KLAXON!</div><div class="qi-trap">${qiE(q.o[1])}</div>
    <div class="xm-hit">${hit.map(t => `${XM_T[t].e} ${XM_T[t].n} <b>−${-xm.delta[t]}</b>`).join('<br>')}</div>
    <button class="qi-btn big white" onclick="xmTruth()">¿Y la verdad? →</button></div>`, 'klax');
}
function xmTruth() {
  const q = xm.qs[xm.n]; qiSound('fanfare');
  xmShow(`<div>${xmHead()}<div class="qi-ans">${q.e} ${qiE(q.o[0])}</div>
    <div class="qi-fact">${qiE(q.f)}<div class="qi-fact-es">${qiE(q.fe)}</div></div>
    <div class="xm-deltas">${[0, 1].map(t => `<span class="t${t}">${XM_T[t].e} ${xm.delta[t] > 0 ? '+' : xm.delta[t] < 0 ? '−' : ''}${Math.abs(xm.delta[t])}</span>`).join('')}</div>
    <button class="qi-btn big" onclick="xmNext()">${xm.n === xm.qs.length - 1 ? 'Resultado final 🏆' : 'Siguiente →'}</button></div>`, 'truth');
}
function xmFinal() {
  const [a, b] = xm.teams.map(t => t.score), w = a === b ? -1 : a > b ? 0 : 1; qiSound('fanfare');
  const mail = (state.letters || []).some(l => l.delivered && !l.signed);
  const who = w < 0 ? '' : xm.teams[w].names.map(qiE).join(', ');
  xmShow(`<div><div class="qi-logo">${w < 0 ? '🤝 ¡Empate!' : `🏆 ${XM_T[w].n} ${XM_T[w].e}`}</div>
    ${who ? `<div class="qi-sub">¡Bravo, ${who}!</div>` : ''}<div class="xm-deltas big"><span class="t0">🦌 ${a}</span><span class="t1">🐧 ${b}</span></div>
    <div class="qi-hint">${w < 0 ? 'Toca abrazo de toda la familia.' : 'El otro equipo elige el próximo villancico… ¡y lo cantáis todos!'}</div>
    ${mail ? `<button class="qi-btn big" onclick="qiClose();openLetter()">💌 ¡Ha llegado una carta!</button>` : ''}
    <div class="qi-row"><button class="qi-btn ${mail ? 'ghost' : 'big'}" onclick="openXmas()">Otra partida 🎲</button><button class="qi-btn ghost" onclick="qiClose()">Salir</button></div></div>`);
  const r = document.createElement('div'); r.className = 'xm-rain'; r.setAttribute('aria-hidden', 'true');
  r.innerHTML = Array.from({ length: 60 }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${['#FFD43B', '#ff6b6b', '#51cf66', '#74c0fc', '#fff'][i % 5]};animation-delay:${(Math.random() * 4).toFixed(2)}s;animation-duration:${(3 + Math.random() * 3).toFixed(2)}s"></i>`).join(''); qiRoot().appendChild(r);
}
(function () {
  const s = document.createElement('style'); s.textContent = `
  .xm-open{display:flex;align-items:center;gap:16px;width:100%;max-width:580px;margin:0 auto 16px;padding:13px 20px;border:0;border-radius:20px;background:#14532d;color:#fff;font-family:'Nunito',sans-serif;text-align:left;cursor:pointer;box-shadow:0 5px 0 #0b3520}
  .xm-open:hover{background:#196838}.xm-open span:first-child{font-size:2.1rem}.xm-open span:nth-child(2){flex:1}.xm-open strong{display:block;font:400 1.25rem 'Fredoka One',cursive;color:#FFD43B}.xm-open small{font-weight:700;font-size:.84rem}
  #qi-root.xm{background:#12284c;padding-top:76px;align-items:safe center}#qi-root.xm.truth{background:#14532d}#qi-root.xm.klax{background:#E03131}
  #qi-root.xm>.xm-lights{position:absolute;top:0;left:0;right:0;max-width:none;height:66px;display:block;overflow:hidden;pointer-events:none}
  #qi-root.xm .qi-x{top:auto;bottom:14px}
  .xm .qi-logo{font-size:clamp(32px,5.2vw,84px)}.xm .qi-q{font-size:clamp(24px,3.5vw,58px);padding:2.4vh 3vw}.xm .qi-qes{font-size:clamp(15px,1.6vw,26px)}
  .xm .qi-trap{font-size:clamp(46px,9vw,150px)}.xm .qi-ans{font-size:clamp(36px,6vw,100px)}.xm .qi-card{display:flex;flex-direction:column;align-items:center;gap:min(2vh,16px)}
  .xm-teams{display:grid;grid-template-columns:1fr 1fr;gap:16px;width:100%;max-width:820px}
  .xm-team{display:flex;flex-direction:column;gap:8px;padding:14px;border-radius:20px;background:#a61e2b}.xm-team.t1{background:#1864ab}
  .xm-tn{font-weight:900;font-size:clamp(17px,2vw,30px)}.xm-team input{width:100%;min-width:0;border:0;border-radius:12px;padding:10px 12px;font:800 clamp(16px,1.6vw,24px) 'Nunito',sans-serif;color:#12284c;text-align:center}
  .xm-head{display:flex;align-items:center;justify-content:center;gap:18px;font-weight:900;font-size:clamp(20px,2.4vw,38px)}.xm-head small{font-size:.65em;opacity:.85}
  .xm-head span,.xm-deltas span{padding:4px 18px;border-radius:50px;background:#a61e2b;white-space:nowrap}.xm-head .t1,.xm-deltas .t1{background:#1864ab}
  .xm-last{font-weight:900;color:#FFD43B;font-size:clamp(18px,2vw,32px)}
  .xm-opts{display:grid;grid-template-columns:1fr 1fr;gap:12px;width:100%;max-width:1100px}
  .xm-opts div{display:flex;align-items:center;gap:14px;padding:12px 16px;border-radius:18px;background:#ffffff1f;font-weight:800;font-size:clamp(17px,2.2vw,36px);line-height:1.15;text-align:left}
  .xm-opts b{flex:none;display:grid;place-items:center;width:1.7em;height:1.7em;border-radius:50%;background:#FFD43B;color:#12284c}
  .xm-act{display:flex;flex-direction:column;align-items:center;gap:12px;min-height:150px;justify-content:center}
  .xm-rows{display:flex;flex-wrap:wrap;gap:12px;justify-content:center}
  @media(min-width:900px) and (max-height:820px){#qi-root.xm{padding-top:66px;padding-bottom:8px}#qi-root.xm>div{gap:10px}.xm .qi-q{font-size:clamp(22px,2.7vw,40px);padding:1.8vh 3vw}.xm-opts div{padding:8px 16px;font-size:clamp(17px,1.9vw,28px)}.xm-act{min-height:135px}}
  .xm-row{display:flex;align-items:center;gap:8px;padding:8px 12px;border-radius:18px;background:#a61e2b;font-size:clamp(20px,2.2vw,34px)}.xm-row.t1{background:#1864ab}
  .xm-row button{min-width:46px;height:46px;border:0;border-radius:12px;background:#ffffff38;color:#fff;font:900 20px 'Nunito',sans-serif;cursor:pointer}.xm-row button.on{background:#FFD43B;color:#12284c}.xm-row .x2{padding:0 10px;font-size:16px}
  .xm-hit,.xm-deltas{font-weight:900;font-size:clamp(22px,3vw,48px)}.xm-deltas{display:flex;gap:16px}.xm-deltas.big{font-size:clamp(30px,5vw,80px)}
  .xm button:focus-visible,.xm-open:focus-visible{outline:3px solid #74c0fc;outline-offset:2px}
  #qi-root>.xm-rain{position:fixed;inset:0;max-width:none;display:block;overflow:hidden;pointer-events:none}.xm-rain i{position:absolute;top:-20px;width:11px;height:16px;border-radius:2px;animation:xmFall 4s linear infinite}
  @keyframes xmFall{to{transform:translateY(110vh) rotate(720deg)}}@media(prefers-reduced-motion:reduce){.xm-rain{display:none!important}}
  @media(max-width:560px){.xm .qi-btn.big{padding:13px 22px}.xm-opts{gap:8px}.xm-opts div{padding:9px 10px;gap:9px}.xm-row{gap:6px;padding:7px 9px}.xm-row button{min-width:42px}}`;
  document.head.appendChild(s);
})();
