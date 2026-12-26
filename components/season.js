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

/* ---------- snow: soft blue flakes in the greeting, white flakes over the hero ---------- */
if (reduce) return;
function snow(host, canvas, opts) {
  const c = canvas || host.insertBefore(Object.assign(document.createElement('canvas'), { className: 'snow' }), host.firstChild);
  c.setAttribute('aria-hidden', 'true');
  if (!canvas) c.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0';
  const x = c.getContext('2d'); if (!x) return;
  let w = 0, h = 0, flakes = [], run = false, raf = 0, seen = true;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  function size() {
    w = host.clientWidth; h = host.clientHeight; c.width = w * dpr; c.height = h * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(opts.max, w * h / opts.per));
    flakes = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, r: .8 + Math.random() * opts.r, v: .3 + Math.random() * .9, a: Math.random() * 6.28, o: .45 + Math.random() * .5 }));
  }
  function frame() {
    x.clearRect(0, 0, w, h);
    for (const f of flakes) {
      f.y += f.v; f.a += .01; f.x += Math.sin(f.a) * .45;
      if (f.y > h + 6) { f.y = -6; f.x = Math.random() * w; }
      x.beginPath(); x.arc(f.x, f.y, f.r, 0, 6.283); x.fillStyle = `rgba(${opts.rgb},${f.o})`; x.fill();
    }
    if (run) raf = requestAnimationFrame(frame);
  }
  const start = () => { if (!run) { run = true; raf = requestAnimationFrame(frame); } };
  const stop = () => { run = false; cancelAnimationFrame(raf); };
  size(); addEventListener('resize', () => { size(); if (!run) frame(); });
  if ('IntersectionObserver' in window) new IntersectionObserver(es => { seen = es[0].isIntersecting; seen ? start() : stop(); }).observe(host); else start();
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : seen && start());
}
snow(sec, sec.querySelector('canvas.snow'), { max: 140, per: 9000, r: 2.6, rgb: '150,196,222' });
const hero = document.querySelector('.hero');
if (hero) snow(hero, null, { max: 120, per: 9000, r: 2.4, rgb: '255,255,255' });
})();
