/* EDUNILIA website — rendering, language switch, demo dialog, gentle motion. */
{
const I = window.EDU_I18N, P = window.EDU_PRODUCTS, $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ico = (n, c = 'ico') => `<svg class="${c}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const safeUrl = u => { try { const x = new URL(u); return x.protocol === 'https:' ? x.href : ''; } catch (e) { return ''; } };
let lang = 'en';
try { lang = localStorage.getItem('edu-lang') || (navigator.language || '').startsWith('ar') && 'ar' || 'en'; } catch (e) {}
const t = k => (I[lang] && I[lang][k]) ?? I.en[k] ?? '';

const SECTORS = [['cap', 's1'], ['cloud', 's2'], ['code', 's3'], ['chip', 's4'], ['growth', 's5']];
const VALUES = [['people', 'v1'], ['bulb', 'v2'], ['leaf', 'v3'], ['nodes', 'v4'], ['layers', 'v5']];
const kedu = P.find(p => p.status === 'live');
const PLATFORMS = [
  { i: 'globe', k: 'dl_web', d: kedu ? kedu.name + ' ' + kedu.version : '', url: kedu && kedu.open },
  { i: 'install', k: 'dl_pwa', d: 'dl_pwa_d', url: kedu && kedu.open, how: true },
  { i: 'win', k: 'dl_win' }, { i: 'phone', k: 'dl_android' }, { i: 'tablet', k: 'dl_ios' }
];
const STATUS = { live: ['t-live', 'live'], dev: ['t-dev', 'dev'], soon: ['t-soon', 'soon'] };

function render() {
  const L = I[lang];
  document.documentElement.lang = lang; document.documentElement.dir = L.dir; document.title = L.title;
  for (const n of document.querySelectorAll('[data-i18n]')) n.textContent = t(n.dataset.i18n);
  for (const n of document.querySelectorAll('[data-i18n-label]')) n.setAttribute('aria-label', t(n.dataset.i18nLabel));
  $('lang').textContent = L.switch; $('lang').lang = lang === 'ar' ? 'en' : 'ar';

  $('sectors').innerHTML = SECTORS.map(([i, k]) => `<a class="sc" href="#products">${ico(i)}<b>${esc(t(k))}</b><p>${esc(t(k + 'd'))}</p></a>`).join('');
  $('values').innerHTML = VALUES.map(([i, k]) => `<div class="vl">${ico(i)}<div><b>${esc(t(k))}</b><span>${esc(t(k + 'd'))}</span></div></div>`).join('');

  if (kedu) {
    const url = safeUrl(kedu.open), [cls, lab] = STATUS[kedu.status];
    $('kedu').innerHTML = `<div class="art"><div class="screen" aria-hidden="true"><div class="bar"><i></i><i></i><i></i></div>
      <div class="kp"><div><b>V50</b>KEDU</div><div><b>AR</b>RTL</div><div><b>PWA</b>Web</div></div><div class="ln"></div></div></div>
      <div class="txt"><span class="tag ${cls}">${esc(t(lab))}</span><h3>${esc(kedu.name)}</h3><p>${esc(t(kedu.desc))}</p>
      <div class="meta"><span>${esc(kedu.version)}</span><span>${esc(kedu.updated)}</span>${kedu.platforms.map(p => `<span>${esc(p)}</span>`).join('')}</div>
      <div class="acts">${url ? `<a class="btn gold" href="${esc(url)}" target="_blank" rel="noopener">${esc(t('open_app'))}${ico('arrow', 'ico arrow')}</a>` : ''}
      <a class="btn line" href="#downloads">${esc(t('install'))}</a>
      <button class="btn line" type="button" data-demo data-p="${esc(kedu.name)}">${esc(t('subscribe'))}</button>
      <button class="btn line" type="button" data-demo data-p="${esc(kedu.name)}">${esc(t('watch_demo'))}</button></div></div>`;
  }
  $('cards').innerHTML = P.filter(p => p !== kedu).map(p => { const [cls, lab] = STATUS[p.status] || STATUS.soon;
    return `<div class="pc reveal"><img src="logos/edunilia-mark.webp" alt=""><b>${esc(p.name)}</b><p>${esc(t(p.desc))}</p><span class="tag ${cls}">${esc(t(lab))}</span></div>`; }).join('');

  $('plat').innerHTML = PLATFORMS.map(p => { const url = p.url && safeUrl(p.url);
    const body = p.how ? t(p.d) : p.d || t('dl_build');
    return `<div class="pl reveal">${ico(p.i)}<b>${esc(t(p.k))}</b><p>${esc(body)}</p>${url && !p.how ? `<a class="btn gold" href="${esc(url)}" target="_blank" rel="noopener">${esc(t('open_app'))}</a>` : ''}${!url ? `<span class="tag t-soon">${esc(t('soon'))}</span>` : ''}</div>`; }).join('');

  $('prodSel').innerHTML = P.map(p => `<option>${esc(p.name)}</option>`).join('');
  watch();
}

/* language */
$('lang').addEventListener('click', () => { lang = lang === 'ar' ? 'en' : 'ar'; try { localStorage.setItem('edu-lang', lang); } catch (e) {} render(); });

/* mobile menu */
const nav = $('nav'), burger = $('burger');
burger.addEventListener('click', () => { const o = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
nav.addEventListener('click', e => { if (e.target.closest('a')) { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); } });

/* demo dialog — preview only: nothing is sent or stored until the server exists */
const dlg = $('demo'), form = $('demoF'), st = $('demoS');
document.addEventListener('click', e => { const b = e.target.closest('[data-demo]'); if (!b) return; e.preventDefault();
  nav.classList.remove('open'); st.textContent = ''; if (b.dataset.p) $('prodSel').value = b.dataset.p;
  try { dlg.showModal(); } catch (x) { dlg.setAttribute('open', ''); } form.elements.name.focus(); });
$('demoX').addEventListener('click', () => dlg.close());
form.addEventListener('submit', e => { e.preventDefault();
  if (!form.elements.name.value.trim() || !form.elements.org.value.trim()) { st.style.color = '#B3261E'; st.textContent = t('f_err'); return; }
  st.style.color = ''; st.textContent = t('f_done'); });

/* reveal on scroll */
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const io = 'IntersectionObserver' in window && !reduce ? new IntersectionObserver(es => { for (const x of es) if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }, { rootMargin: '0px 0px -8% 0px' }) : null;
function watch() { for (const n of document.querySelectorAll('.reveal:not(.in)')) io ? io.observe(n) : n.classList.add('in'); }

/* light parallax on the hero picture */
const vis = $('vis'), hand = $('hand');
if (!reduce && matchMedia('(pointer:fine)').matches) {
  let raf = 0;
  document.querySelector('.hero').addEventListener('pointermove', e => { if (raf) return; raf = requestAnimationFrame(() => { raf = 0;
    const r = vis.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    vis.style.transform = `translate(${x * -8}px,${y * -6}px)`; hand.style.transform = `translate(${x * 10}px,${y * 8}px)`; }); });
}

render();
}
