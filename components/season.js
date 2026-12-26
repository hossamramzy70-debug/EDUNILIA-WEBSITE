/* EDUNILIA — New Year 2027 greeting: snow, countdown, and auto-hide after the season ends.
   The section shows until its data-until date (15 Jan 2027, after Coptic Christmas), then hides itself:
   no second publish is needed to take it down. Snow is off for people who ask for reduced motion. */
(() => {
const sec = document.getElementById('new-year');
if (!sec) return;
const now = () => Date.now();
const until = Date.parse(sec.dataset.until), target = Date.parse(sec.dataset.target);
if (until && now() >= until) { sec.hidden = true; return; }

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- countdown to midnight, 1 Jan 2027 (Cairo time) ---------- */
const cd = document.getElementById('ny-cd');
const u = k => cd.querySelector(`[data-u="${k}"]`);
const pad = n => String(n).padStart(2, '0');
let timer;
function tick() {
  const left = target - now();
  if (!(left > 0)) {
    cd.querySelector('ol').hidden = true; cd.querySelector('b[data-i18n="ny_cd"]').hidden = true;
    cd.querySelector('.here').hidden = false; clearInterval(timer); return;
  }
  const s = Math.floor(left / 1000);
  u('d').textContent = Math.floor(s / 86400); u('h').textContent = pad(Math.floor(s / 3600) % 24);
  u('m').textContent = pad(Math.floor(s / 60) % 60); u('s').textContent = pad(s % 60);
}
tick(); timer = setInterval(tick, 1000);

/* ---------- falling stars: gold, white and a few red stars over the greeting and the hero ---------- */
if (reduce) return;
function star(x, cx, cy, r, rot) {
  x.beginPath();
  for (let i = 0; i < 10; i++) { const a = rot + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; x.lineTo(cx + Math.sin(a) * rr, cy - Math.cos(a) * rr); }
  x.closePath();
}
function snow(host, canvas, opts) {
  const c = canvas || host.insertBefore(Object.assign(document.createElement('canvas'), { className: 'snow' }), host.firstChild);
  c.setAttribute('aria-hidden', 'true');
  if (!canvas) c.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0';
  const x = c.getContext('2d'); if (!x) return;
  let w = 0, h = 0, flakes = [], run = false, raf = 0, seen = true;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const pick = () => { const r = Math.random(); let acc = 0; for (const [col, p] of opts.colors) { acc += p; if (r < acc) return col; } return opts.colors[0][0]; };
  function size() {
    w = host.clientWidth; h = host.clientHeight; c.width = w * dpr; c.height = h * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(opts.max, w * h / opts.per));
    /* random mix of sizes: many small, some medium, a few big stars */
    const sz = () => { const k = Math.random(); return opts.r * (k < .55 ? 1.4 + Math.random() * 1.8 : k < .87 ? 3.6 + Math.random() * 2.6 : 7 + Math.random() * 6); };
    flakes = Array.from({ length: n }, () => { const r = sz(); return { x: Math.random() * w, y: Math.random() * h, r, v: .3 + Math.random() * .5 + r * .06,
      a: Math.random() * 6.28, rot: Math.random() * 6.28, vr: (Math.random() - .5) * .04, o: .55 + Math.random() * .45, tw: Math.random() * 6.28, c: pick() }; });
  }
  function frame() {
    x.clearRect(0, 0, w, h);
    for (const f of flakes) {
      f.y += f.v; f.a += .01; f.x += Math.sin(f.a) * .45; f.rot += f.vr; f.tw += .05;
      if (f.y > h + f.r + 4) { f.y = -f.r - 4; f.x = Math.random() * w; }
      const o = f.o * (.7 + .3 * Math.sin(f.tw));
      x.fillStyle = `rgba(${f.c},${o})`; x.shadowColor = `rgba(${f.c},.9)`; x.shadowBlur = f.r * 2.2;
      star(x, f.x, f.y, f.r, f.rot); x.fill();
    }
    x.shadowBlur = 0;
    if (run) raf = requestAnimationFrame(frame);
  }
  const start = () => { if (!run) { run = true; raf = requestAnimationFrame(frame); } };
  const stop = () => { run = false; cancelAnimationFrame(raf); };
  size(); addEventListener('resize', () => { size(); if (!run) frame(); });
  if ('IntersectionObserver' in window) new IntersectionObserver(es => { seen = es[0].isIntersecting; seen ? start() : stop(); }).observe(host); else start();
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : seen && start());
}
snow(sec, sec.querySelector('canvas.snow'), { max: 110, per: 10000, r: 1, colors: [['255,215,120', .5], ['255,248,230', .32], ['255,80,95', .18]] });
const hero = document.querySelector('.hero');
if (hero) snow(hero, null, { max: 80, per: 13000, r: .85, colors: [['255,255,255', .55], ['255,215,120', .3], ['255,90,105', .15]] });
})();
