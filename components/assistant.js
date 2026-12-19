/* EDUNILIA — «اسأل إيدونيليا»: مساعد آلي خفيف يرد من components/assistant-faq.js فقط.
   - كلام الزائر سؤال فقط: لا يُنفَّذ، لا يُحفظ، لا يُرسل لأي خادم، ويُعرض كنص (textContent) دائمًا.
   - لا أسعار ولا مواعيد ولا روابط خارج صفحات الموقع العامة، إلا قناة تواصل يعتمدها المالك.
   - لا رسالة «تم الإرسال» أبدًا: المساعد لا يرسل شيئًا. */
{
const F = window.EDU_ASSISTANT_FAQ, E = window.EDU;
if (F && E && !document.getElementById('askEdu')) {
const CH = Object.assign({ type: 'none' }, window.EDU_ASSISTANT_CHANNEL || F.channel || {}); /* EDU_ASSISTANT_CHANNEL: للاختبار فقط */
const lang = () => (E.lang === 'ar' ? 'ar' : 'en');
const R = () => F.replies[lang()], U = () => F.ui[lang()];

/* ---------- توحيد النص العربي والإنجليزي للمطابقة ---------- */
const norm = s => String(s || '').toLowerCase()
  .replace(/[\u0660-\u0669]/g, d => String(d.charCodeAt(0) - 0x660)).replace(/[\u06F0-\u06F9]/g, d => String(d.charCodeAt(0) - 0x6F0))
  .replace(/[\u064B-\u065F\u0670\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
  .replace(/[^\p{L}\p{N}\s']/gu, ' ').replace(/\s+/g, ' ').trim();
const toks = s => new Set(s.split(' ').flatMap(w => [w, w.replace(/^(وال|بال|فال|لل|ال|و|ب)(?=\p{L}{3})/u, ''), w.replace(/^([a-z]{3,})s$/, '$1')])); /* websites → website */
function hits(text, list) {
  const t = ' ' + text + ' ', tk = toks(text); let n = 0;
  for (const k0 of list || []) { const k = norm(k0); if (!k) continue; if (k.includes(' ') ? t.includes(' ' + k + ' ') || t.includes(k) : tk.has(k)) n += k.includes(' ') ? 2 : 1; }
  return n;
}
const intent = (text, name) => hits(text, [...F.intents[name].ar, ...F.intents[name].en]) > 0;
function bestEntry(text) {
  let best = null, score = 0;
  for (const e of F.entries) { const s = hits(text, [...e.kw.ar, ...e.kw.en]); if (s > score) { best = e; score = s; } }
  return best;
}
/* أرقام من 6 خانات فأكثر (إنجليزي أو عربي أو فارسي) أو بريد: تُخفى من فقاعة الزائر */
const D = '[0-9\u0660-\u0669\u06F0-\u06F9]';
const NUM = new RegExp(D + '[' + D.slice(1, -1) + '\\s\\-]{4,}' + D, 'g'), MAIL = /[^\s@]+@[^\s@]+\.[^\s@]+/g;
const hasPII = s => { NUM.lastIndex = 0; MAIL.lastIndex = 0; return NUM.test(s) || MAIL.test(s); };
const mask = s => s.replace(NUM, m => m.replace(new RegExp(D, 'g'), '•')).replace(MAIL, '•••@•••');
const SAFE_PAGE = /^(index|schools|sector|plans|downloads)\.html(#[a-z0-9-]+)?$/;

/* ---------- قناة التحويل لموظف ---------- */
let chState = null; /* null | 'ok' | 'down' */
async function channel() {
  if (CH.status === 'down') return 'down';
  if (CH.type === 'link') return /^https:\/\//.test(CH.href || '') ? 'link' : 'none';
  if (CH.type === 'endpoint') {
    if (chState) return chState === 'ok' ? 'endpoint' : 'down';
    if (!/^https:\/\//.test(CH.health || '')) return 'down';
    try { const c = new AbortController(), tm = setTimeout(() => c.abort(), 4000);
      const r = await fetch(CH.health, { method: 'GET', mode: 'cors', credentials: 'omit', cache: 'no-store', signal: c.signal }); clearTimeout(tm);
      chState = r.ok ? 'ok' : 'down'; } catch (e) { chState = 'down'; }
    return chState === 'ok' ? 'endpoint' : 'down';
  }
  return 'none';
}

/* ---------- الواجهة ---------- */
const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'themes/assistant.css'; document.head.append(css);
document.body.insertAdjacentHTML('beforeend', `<div class="ae" id="askEdu">
 <button class="ae-launch" id="aeOpen" type="button" aria-expanded="false" aria-controls="aePanel"><svg class="ico" aria-hidden="true" viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/></svg><span id="aeL"></span></button>
 <section class="ae-panel" id="aePanel" role="dialog" aria-modal="false" aria-labelledby="aeT" hidden>
  <header class="ae-hd"><img src="logos/edunilia-mark.webp" alt="" width="40" height="28"><div><b id="aeT"></b><small id="aeS"></small></div>
   <button class="ae-x" id="aeX" type="button"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></header>
  <p class="ae-draft" id="aeD" hidden></p>
  <div class="ae-log" id="aeLog" role="log" aria-live="polite"></div>
  <div class="ae-chips" id="aeChips"></div>
  <form class="ae-form" id="aeF" autocomplete="off"><input id="aeIn" dir="auto" maxlength="300" enterkeyhint="send" aria-describedby="aeS"><button class="ae-send" type="submit" id="aeGo"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 12l16-8-6 16-2-6z"/></svg></button></form>
 </section></div>`);
const $ = id => document.getElementById(id);
const panel = $('aePanel'), log = $('aeLog'), input = $('aeIn'), openB = $('aeOpen');

function bubble(who, text, extra) {
  const m = document.createElement('div'); m.className = 'ae-m ae-' + who;
  const sr = document.createElement('span'); sr.className = 'ae-sr'; sr.textContent = (who === 'me' ? U().you : U().bot) + ': ';
  const p = document.createElement('p'), body = document.createElement('bdi'); body.textContent = text; p.append(sr, body); m.append(p); /* bdi: النص ياخد اتجاهه من نفسه، مش من كلمة «أنت:» المخفية */
  if (extra) m.append(extra);
  log.append(m); log.scrollTop = log.scrollHeight; return m;
}
function linkRow(links) {
  const row = document.createElement('div'); row.className = 'ae-links';
  for (const [href, label] of links || []) { if (!SAFE_PAGE.test(href)) continue;
    const a = document.createElement('a'); a.href = href; a.textContent = label; row.append(a); }
  return row.childElementCount ? row : null;
}
async function channelLine() {
  const typing = bubble('bot', R().checking); typing.classList.add('ae-wait');
  const s = await channel(); typing.remove();
  if (s === 'link') { const row = document.createElement('div'); row.className = 'ae-links';
    const a = document.createElement('a'); a.href = CH.href; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.textContent = (CH.label && CH.label[lang()]) || CH.href; row.append(a);
    return bubble('bot', R().ch_link, row); }
  return bubble('bot', R()['ch_' + s]);
}
function demoBtn() {
  const row = document.createElement('div'); row.className = 'ae-links';
  const b = document.createElement('button'); b.type = 'button'; b.textContent = R().demo_btn;
  b.addEventListener('click', () => { close(false); E.openDemo && E.openDemo(); }); row.append(b); return row;
}
function answerEntry(e) { const L = e[lang()]; bubble('bot', L.a, linkRow(L.links)); }

let busy = false;
async function ask(raw, chip) {
  if (busy) return false; const q = String(raw || '').trim().slice(0, 300); if (!q && !chip) return false; busy = true; $('aeGo').disabled = true;
  try {
    if (chip) { bubble('me', q);
      if (chip === '@demo') { bubble('bot', R().demo, demoBtn()); await channelLine(); }
      else if (chip === '@human') await channelLine();
      else answerEntry(F.entries.find(e => e.id === chip));
      return; }
    const t = norm(q), pii = hasPII(q);
    if (pii || intent(t, 'sensitive')) { bubble('me', mask(q)); bubble('bot', pii ? R().sensitive : R().secret);
      if (intent(t, 'login')) bubble('bot', F.entries.find(e => e.id === 'my_school')[lang()].a); return; }
    bubble('me', q);
    if (intent(t, 'human')) { await channelLine(); return; }
    const isTime = intent(t, 'time'), isPrice = intent(t, 'price');
    if (isTime) bubble('bot', R().time);
    if (isPrice) { bubble('bot', R().price, linkRow([['plans.html', E.t('nav_plans')]])); await channelLine(); }
    if (isTime || isPrice) return;
    if (intent(t, 'login')) { answerEntry(F.entries.find(e => e.id === 'my_school')); return; }
    if (intent(t, 'demo')) { bubble('bot', R().demo, demoBtn()); await channelLine(); return; }
    const e = bestEntry(t);
    if (e) answerEntry(e); else { bubble('bot', R().unknown); await channelLine(); }
  } finally { busy = false; $('aeGo').disabled = false; }
  return true;
}

function chips() {
  const box = $('aeChips'); box.textContent = '';
  for (const [id, label] of F.chips[lang()]) { const b = document.createElement('button'); b.type = 'button'; b.textContent = label;
    b.addEventListener('click', () => ask(label, id)); box.append(b); }
}
function labels() {
  const u = U(); $('aeL').textContent = u.launch; $('aeT').textContent = u.title; $('aeS').textContent = u.sub;
  $('aeX').setAttribute('aria-label', u.close); $('aeGo').setAttribute('aria-label', u.send); input.placeholder = u.ph; input.setAttribute('aria-label', u.ph);
  const d = $('aeD'); d.hidden = !!F.approved; d.textContent = R().draft;
  panel.dir = document.documentElement.dir || 'ltr'; chips();
  if (!log.querySelector('.ae-me')) { log.textContent = ''; bubble('bot', R().greet); }
}
/* على الهاتف لا نفتح الكيبورد تلقائيًا حتى لا يغطي نصف الشاشة؛ التركيز على المحادثة نفسها */
function open() { panel.hidden = false; openB.setAttribute('aria-expanded', 'true'); document.getElementById('askEdu').classList.add('on');
  if (matchMedia('(pointer:fine)').matches) input.focus(); else { panel.tabIndex = -1; panel.focus(); } }
function close(focus = true) { panel.hidden = true; openB.setAttribute('aria-expanded', 'false'); document.getElementById('askEdu').classList.remove('on'); if (focus) openB.focus(); }
openB.addEventListener('click', () => (panel.hidden ? open() : close()));
$('aeX').addEventListener('click', () => close());
panel.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
$('aeF').addEventListener('submit', async e => { e.preventDefault(); if (busy) return; const v = input.value; input.value = ''; if ((await ask(v)) === false) input.value = v; }); /* ask يرجّع false بس لو الرسالة فاضية أو فيه رد شغال */

E.onRender(labels); labels();
window.EDU.assistant = { ask, open, close, norm }; /* للاختبار */
}
}
