/* EDUNILIA — shared shell for every page: header, footer, demo dialog, language, menu.
   Each page sets <body data-page="..."> and may register EDU.onRender(fn) to draw its own content. */
{
const I = window.EDU_I18N, P = window.EDU_PRODUCTS || [];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ico = (n, c = 'ico') => `<svg class="${c}" aria-hidden="true"><use href="icons/sprite.svg#i-${n}"/></svg>`;
const safeUrl = u => { try { const x = new URL(u, location.href); return x.protocol === 'https:' || x.origin === location.origin ? x.href : ''; } catch (e) { return ''; } };
let lang = 'en';
try { lang = localStorage.getItem('edu-lang') || ((navigator.language || '').startsWith('ar') ? 'ar' : 'en'); } catch (e) {}
const t = k => (I[lang] && I[lang][k]) ?? I.en[k] ?? '';
const hooks = [];
window.EDU = { esc, ico, safeUrl, t, get lang() { return lang; }, onRender: f => { hooks.push(f); } };

const page = document.body.dataset.page || 'home';
const NAV = [['index.html', 'nav_home', 'home'], ['schools.html', 'nav_solutions', 'schools'], ['index.html#products', 'nav_products', ''], ['market.html', 'nav_market', 'market'],
  ['sector.html', 'nav_sectors', 'sector'], ['index.html#about', 'nav_about', ''],
  ['#contact', 'nav_contact', ''], ['downloads.html', 'nav_downloads', 'downloads']];
const brand = `<a class="brand" href="index.html" aria-label="EDUNILIA Technology"><img src="logos/edunilia-mark.webp" alt="" width="58" height="41"><span><b>EDUNILIA <span>TECHNOLOGY</span></b><i>إيدونيليا للتكنولوجيا</i></span></a>`;

document.body.insertAdjacentHTML('afterbegin', `<header class="hd"><div class="wrap">${brand}
 <button class="burger" id="burger" aria-expanded="false" aria-controls="nav" data-i18n-label="menu">${ico('menu', '')}</button>
 <nav class="nav" id="nav">${NAV.map(([h, k, p]) => `<a href="${h}" data-i18n="${k}"${p === page ? ' aria-current="page"' : ''}></a>`).join('')}
 <button class="lang" id="lang" type="button"></button><button class="btn gold" type="button" data-demo data-i18n="cta_start"></button></nav></div></header>`);
document.body.insertAdjacentHTML('afterbegin', `<a class="skip" href="#main-content" data-i18n="skip"></a>`);
/* skip link: move focus without touching location.hash (sector.html redraws and scrolls on hashchange); href stays for no-JS */
document.querySelector('.skip').addEventListener('click', e => { const m = document.getElementById('main-content'); if (!m) return;
  e.preventDefault(); if (!m.hasAttribute('tabindex')) m.setAttribute('tabindex', '-1'); m.scrollIntoView(); m.focus({ preventScroll: true }); });

document.body.insertAdjacentHTML('beforeend', `<footer class="ft" id="contact"><div class="wrap">
 <div>${brand}<p data-i18n="foot_d"></p><p><a class="ft-wa" href="https://wa.me/201141480402" target="_blank" rel="noopener"><span data-i18n="foot_wa"></span> <bdi dir="ltr">+20 114 148 0402</bdi></a></p></div>
 <ul><li><a href="schools.html" data-i18n="nav_solutions"></a></li><li><a href="sector.html" data-i18n="nav_sectors"></a></li><li><a href="index.html#products" data-i18n="nav_products"></a></li><li><a href="downloads.html" data-i18n="nav_downloads"></a></li><li><a href="market.html" data-i18n="nav_market"></a></li></ul>
 <ul><li><a href="plans.html" data-i18n="nav_plans"></a></li><li><a href="index.html#about" data-i18n="nav_about"></a></li><li><a href="brand.html" data-i18n="nav_brand"></a></li><li><a href="#contact" data-demo data-i18n="b_demo"></a></li><li><a href="https://youtube.com/@edunilia.technology" target="_blank" rel="noopener noreferrer" aria-label="EDUNILIA Technology on YouTube — قناة إيدونيليا على يوتيوب">YouTube</a></li></ul>
 <small><span>© 2026 <span data-i18n="rights"></span></span><span data-i18n="preview"></span></small></div></footer>
<dialog id="demo" aria-labelledby="demoT"><form id="demoF" novalidate>
 <h3 id="demoT" data-i18n="demo_t"></h3><p class="d" data-i18n="demo_d"></p>
 <label><span data-i18n="f_name"></span><input name="name" autocomplete="name" required></label>
 <label><span data-i18n="f_org"></span><input name="org" autocomplete="organization" required></label>
 <label><span data-i18n="f_role"></span><input name="role" autocomplete="organization-title"></label>
 <label><span data-i18n="f_size"></span><input name="size" inputmode="numeric"></label>
 <label class="w"><span data-i18n="f_product"></span><select name="product" id="prodSel"></select></label>
 <label class="w"><span data-i18n="f_msg"></span><textarea name="msg" id="demoMsg"></textarea></label>
 <p class="note" data-i18n="f_note"></p><p class="st" id="demoS" role="status"></p>
 <div class="acts"><button class="btn gold" type="submit" data-i18n="f_send"></button><button class="btn line" type="button" id="demoX" data-i18n="f_close"></button></div>
</form></dialog>`);

const $ = id => document.getElementById(id);
function render() {
  const L = I[lang];
  document.documentElement.lang = lang; document.documentElement.dir = L.dir;
  const pt = document.body.dataset.title; document.title = (pt ? t(pt) + ' — ' : '') + L.title;
  $('lang').textContent = L.switch; $('lang').lang = lang === 'ar' ? 'en' : 'ar';
  $('prodSel').innerHTML = P.map(p => `<option>${esc(p.name)}</option>`).join('') + `<option>${esc(t('other'))}</option>`;
  for (const f of hooks) f();
  for (const n of document.querySelectorAll('[data-i18n]')) n.textContent = t(n.dataset.i18n);
  for (const n of document.querySelectorAll('[data-i18n-ph]')) n.placeholder = t(n.dataset.i18nPh);
  for (const n of document.querySelectorAll('[data-i18n-label]')) n.setAttribute('aria-label', t(n.dataset.i18nLabel));
  watch();
}
$('lang').addEventListener('click', () => { lang = lang === 'ar' ? 'en' : 'ar'; try { localStorage.setItem('edu-lang', lang); } catch (e) {} render(); });

const nav = $('nav'), burger = $('burger');
burger.addEventListener('click', () => burger.setAttribute('aria-expanded', nav.classList.toggle('open')));
nav.addEventListener('click', e => { if (e.target.closest('a')) { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); } });

/* demo / subscription dialog — preview only: nothing is sent or stored until the server exists */
const dlg = $('demo'), form = $('demoF'), st = $('demoS');
document.addEventListener('click', e => { const b = e.target.closest('[data-demo]'); if (!b) return; e.preventDefault();
  nav.classList.remove('open'); st.textContent = ''; if (b.dataset.p) $('prodSel').value = b.dataset.p; if (b.dataset.msg != null) $('demoMsg').value = b.dataset.msg;
  try { dlg.showModal(); } catch (x) { dlg.setAttribute('open', ''); } form.elements.name.focus(); });
window.EDU.openDemo = (p, msg) => { const b = document.createElement('button'); b.dataset.demo = ''; if (p) b.dataset.p = p; if (msg != null) b.dataset.msg = msg; b.hidden = true; document.body.append(b); b.click(); b.remove(); };
$('demoX').addEventListener('click', () => dlg.close());
form.addEventListener('submit', e => { e.preventDefault();
  if (!form.elements.name.value.trim() || !form.elements.org.value.trim()) { st.style.color = '#B3261E'; st.textContent = t('f_err'); return; }
  st.style.color = ''; st.textContent = t('f_done'); });

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const io = 'IntersectionObserver' in window && !reduce ? new IntersectionObserver(es => { for (const x of es) if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }, { rootMargin: '0px 0px -8% 0px' }) : null;
function watch() { for (const n of document.querySelectorAll('.reveal:not(.in)')) io ? io.observe(n) : n.classList.add('in'); }
window.EDU.render = render;
document.addEventListener('DOMContentLoaded', render);
if (document.readyState !== 'loading') setTimeout(render);
}
