// Snow day on the tracker: falling snow, a winter sky and snow lying on the balance card. Only on DAYS (local date);
// after that this file does nothing. "?snow=1" shows it on any day, for testing.
(function () {
  const DAYS = ['2026-12-24'];
  const on = () => DAYS.includes(todayStr()) || /[?&]snow=1\b/.test(location.search);
  if (!on()) return;
  const cap = "url(\"data:image/svg+xml," + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 580 34' preserveAspectRatio='none'><path d='M4 20C10 6 40 9 70 7S130 2 170 5s70-3 110 0 80-3 120 0 80-2 110 2 58-1 66 13c2 8-8 11-15 6-8-5-14 6-24 5s-12-9-24-8-14 13-28 12-14-12-30-12-22 7-36 6-20-8-36-7-18 14-32 13-16-12-32-12-24 6-40 5-20-7-34-6-16 13-30 12-14-12-28-12-20 8-34 7-18-9-30-8-12 9-24 8S-2 30 4 20z' fill='#fff' stroke='#c3daee' stroke-width='1.5'/></svg>") + "\")";
  const css = document.createElement('style');
  css.textContent = `html.snow-day{--muted:#566b87}
html.snow-day body{background-color:#dcebf8;background-image:linear-gradient(180deg,#b4d1ec 0,#d3e5f5 420px,#edf5fc 1000px);}
html.snow-day .balance-card{position:relative}
html.snow-day .balance-card::before{content:'';position:absolute;left:-7px;right:-7px;top:-15px;height:30px;background:${cap} 0 0/100% 100% no-repeat;pointer-events:none}
html.snow-day #dashboard-screen .balance-card{margin-top:22px}
#snow{position:fixed;inset:0;width:100%;height:100%;z-index:90;pointer-events:none}`;
  document.head.appendChild(css); document.documentElement.classList.add('snow-day');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;   // calm version: sky and lying snow only

  const cv = document.createElement('canvas'); cv.id = 'snow'; document.body.appendChild(cv);
  const c = cv.getContext('2d'), R = Math.random; let W, H, F = [], last = 0, wind = 0;
  // two ready-made pictures (soft ball, six-armed crystal), so drawing stays cheap on a phone
  const pic = draw => { const p = document.createElement('canvas'); p.width = p.height = 64; const g = p.getContext('2d'); g.translate(32, 32); draw(g); return p; };
  const ball = pic(g => { const r = g.createRadialGradient(0, 0, 0, 0, 0, 30); r.addColorStop(0, '#fff'); r.addColorStop(.55, '#ffffffee'); r.addColorStop(.75, '#a9cbe888'); r.addColorStop(1, '#a9cbe800'); g.fillStyle = r; g.fillRect(-32, -32, 64, 64); });
  const star = pic(g => { g.lineCap = 'round'; for (const [col, w] of [['#8db8dd', 7], ['#fff', 3.6]]) { g.strokeStyle = col; g.lineWidth = w; for (let i = 0; i < 6; i++) { g.rotate(Math.PI / 3); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -26); g.moveTo(-7, -23); g.lineTo(0, -15); g.lineTo(7, -23); g.stroke(); } } });
  const flake = y => { const z = R(); return { x: R() * W, y, z, s: z > .8 ? 15 + R() * 11 : 5 + z * 9, p: z > .8 ? star : ball, v: 22 + z * 48, a: R() * 6.3, w: .4 + R() * .9, r: R() * 6.3, vr: (R() - .5) * 1.2 }; };
  function size() { const d = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0); const n = Math.min(130, Math.round(W * H / 7500)); F = F.slice(0, n); while (F.length < n) F.push(flake(R() * H)); }
  addEventListener('resize', size); size();
  requestAnimationFrame(function frame(t) {
    if (!on()) { cv.remove(); document.documentElement.classList.remove('snow-day'); return; }   // midnight
    const dt = Math.min(.05, (t - last) / 1000 || 0); last = t; wind = Math.sin(t / 5200) * 16;
    c.clearRect(0, 0, W, H);
    for (let i = 0; i < F.length; i++) {
      const f = F[i]; f.a += f.w * dt; f.r += f.vr * dt; f.y += f.v * dt; f.x += (wind * f.z + Math.sin(f.a) * 14) * dt;
      if (f.y > H + 20) { F[i] = flake(-20); continue; }
      if (f.x < -20) f.x = W + 19; else if (f.x > W + 20) f.x = -19;
      c.globalAlpha = .6 + f.z * .4;
      if (f.p === star) { c.save(); c.translate(f.x, f.y); c.rotate(f.r); c.drawImage(star, -f.s / 2, -f.s / 2, f.s, f.s); c.restore(); }
      else c.drawImage(ball, f.x - f.s / 2, f.y - f.s / 2, f.s, f.s);
    }
    requestAnimationFrame(frame);
  });
})();
