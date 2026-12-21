/* EDUNILIA — «اسأل إيدونيليا» V2: approved FAQ plus public market catalog; local guided service enquiries.
   - كلام الزائر سؤال فقط: لا يُنفَّذ، لا يُحفظ، لا يُرسل لأي خادم، ويُعرض كنص (textContent) دائمًا.
   - لا أسعار ولا مواعيد ولا روابط خارج صفحات الموقع العامة، إلا قناة تواصل يعتمدها المالك.
   - لا رسالة «تم الإرسال» أبدًا: المساعد لا يرسل شيئًا. */
{
const F = window.EDU_ASSISTANT_FAQ, E = window.EDU, C = window.EDU_MARKET_CATALOG || [];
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
const SAFE_PAGE = /^(index|schools|sector|plans|downloads|market)\.html(#[a-z0-9-]+)?$/;
const safePage = href => SAFE_PAGE.test(href) || C.some(x=>href==='market.html?service='+x.id+'#market-request');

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
const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'themes/assistant.css?v=2'; document.head.append(css);
document.body.insertAdjacentHTML('beforeend', `<div class="ae" id="askEdu">
 <button class="ae-launch" id="aeOpen" type="button" aria-expanded="false" aria-controls="aePanel"><svg class="ico" aria-hidden="true" viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/></svg><span id="aeL"></span></button>
 <section class="ae-panel" id="aePanel" role="dialog" aria-modal="false" aria-labelledby="aeT" hidden>
  <header class="ae-hd"><img src="logos/edunilia-mark.webp" alt="" width="40" height="28"><div><b id="aeT"></b><small id="aeS"></small></div>
   <button class="ae-x" id="aeReset" type="button"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 10a8 8 0 1 1 2 7M4 4v6h6"/></svg></button><button class="ae-x" id="aeX" type="button"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></header>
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
  for (const [href, label] of links || []) { if (!safePage(href)) continue;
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
function answerEntry(e) { if(!e)return; const L = e[lang()]; bubble('bot', L.a, linkRow(L.links)); }
/* Market helper: published service facts only; no collection of names, contact details, payment or promises. */
const sales={
 ar:{market:'المتجر الرقمي',order:'ساعدني أختار خدمة',prompt:'اختار الخدمة اللي محتاجها من المتجر، أو اكتبها بكلامك.',choose:'اختر الخدمة الأنسب',quote:'جهّز طلب عرض سعر',browse:'استعرض المتجر',start:'الخطوة الجاية: افتح طلب عرض السعر، اختار التفاصيل المطلوبة وراجعها قبل فتح واتساب. فريق الشركة هو اللي بيؤكد السعر والمدة.',multi:'في أكتر من خدمة ممكن تناسب طلبك. اختر واحدة عشان نجهز طلب مناسب:',pick:'اختر الخدمة لتجهيز الطلب.',reset:'بدء محادثة جديدة',privacy:'تم إخفاء الرسالة لحماية بياناتك.',hello:'أقدر كمان أساعدك تختار خدمة من المتجر وتفتح نموذج طلبها. لا يُرسل أي شيء من المحادثة تلقائيًا.',sub:'مساعد آلي لخدمات الشركة',details:'اكتب المواصفات المطلوبة داخل نموذج الخدمة، بدون بيانات حساسة. السعر ومدة التنفيذ يُحددان بعد مراجعة الفريق.'},
 en:{market:'Digital market',order:'Help me choose a service',prompt:'Choose the service you need below, or describe it in your own words.',choose:'Choose a service',quote:'Prepare a quote request',browse:'Browse the market',start:'Next, open the quote request, describe what you need and review it before opening WhatsApp. The team confirms the price and delivery time.',multi:'More than one service might fit your request. Choose one to prepare the right request:',pick:'Choose a service to prepare your request.',reset:'Start a new conversation',privacy:'Message hidden to protect your data.',hello:'I can also help you choose a market service and open its request form. Nothing is sent automatically from the chat.',sub:'Automated company assistant',details:'Describe the requirements in the service form without sensitive data. The team will confirm the price and delivery time.'}
};
const S=()=>sales[lang()];
let selectedService=null;
const serviceLink=x=>'market.html?service='+x.id+'#market-request';
const selected=()=>C.find(x=>x.id===selectedService)||null;
const serviceKeywords=(t,x)=>hits(t,[...x.kw.ar,...x.kw.en]);
function matches(t){
  const scored=C.map(x=>({x,n:serviceKeywords(t,x)})).filter(y=>y.n>0).sort((a,b)=>b.n-a.n);
  if(scored.length===0)return [];
  return scored.filter(v=>v.n===scored[0].n).map(v=>v.x);
}
const isMarket=t=>hits(t,['المتجر الرقمي','متجر','خدمات المتجر','اي ماركت','market','digital market','ai market','shop services'])>0;
const isOrder=t=>hits(t,['اطلب خدمه','طلب خدمه','عايز اطلب','عاوز اطلب','اريد طلب','جهز الطلب','جهز طلبي','اطلب تنفيذ','كيف اطلب','ازاي اطلب','طلب مشروع','request service','place an order','order service','request project','get a quote','prepare a request'])>0;
const isFollow=t=>hits(t,['ايه المطلوب','محتاج ايه','ازاي ابدا','ابدأ ازاي','اعمل ايه','التفاصيل','الخطوه الجايه','what next','what do you need','how to start','requirements','next step'])>0;
function serviceRow(items){
  const row=document.createElement('div');row.className='ae-links ae-service-options';
  for(const x of items){const b=document.createElement('button');b.type='button';b.textContent=x[lang()][0];b.addEventListener('click',()=>{if(!busy)ask(x[lang()][0],'@service:'+x.id);});row.append(b);}
  const a=document.createElement('a');a.href='market.html';a.textContent=S().browse;row.append(a);return row;
}
function showMarket(items=C,text=S().prompt){selectedService=null;bubble('bot',text,serviceRow(items));}
function showService(x,details=false){
  if(!x)return showMarket();
  selectedService=x.id;
  const l=x[lang()];
  bubble('bot',l[0]+' — '+l[1]+'\n\n'+(details?S().details:S().start),linkRow([[serviceLink(x),S().quote],['market.html',S().browse]]));
}
function greet(){log.textContent='';bubble('bot',R().greet);if(C.length)bubble('bot',S().hello,linkRow([['market.html',S().browse]]));}


let busy = false;
async function ask(raw, chip) {
  if (busy) return false; const q = String(raw || '').trim().slice(0, 300); if (!q && !chip) return false; busy = true; $('aeGo').disabled = true; $('aeReset').disabled=true;
  try {
    if (chip) { bubble('me', q);
      if (chip === '@market' || chip === '@order') showMarket();
      else if (chip.startsWith('@service:')) { const item=C.find(x=>x.id===chip.slice(9)); if(item)showService(item); }
      else if (chip === '@demo') { bubble('bot', R().demo, demoBtn()); await channelLine(); }
      else if (chip === '@human') await channelLine();
      else {selectedService=null;answerEntry(F.entries.find(e => e.id === chip));}
      return; }
    const t = norm(q), pii = hasPII(q);
    if (pii || intent(t, 'sensitive')) { bubble('me', intent(t,'sensitive') ? S().privacy : mask(q)); bubble('bot', pii ? R().sensitive : R().secret);
      if (intent(t, 'login')) bubble('bot', F.entries.find(e => e.id === 'my_school')[lang()].a); return; }
    bubble('me', q);
    if (intent(t, 'human')) { await channelLine(); return; }
    const fit=matches(t), account=F.entries.find(e=>e.id==='my_school');
    const accountWords=account?[...account.kw.ar,...account.kw.en]:[];
    const vagueAccount=new Set(['مدرستي','المدرسه بتاعتي','my school']);
    const accountQuery=hits(t,accountWords.filter(k=>!vagueAccount.has(k)))>0||(!fit.length&&hits(t,accountWords)>0);
    if(intent(t,'login')||accountQuery){selectedService=null;answerEntry(account);return;}
    const context=fit.length===1?fit[0]:(fit.length===0?selected():null);
    const isTime = intent(t, 'time'), isPrice = intent(t, 'price') || (!!selected()&&/^(كام|بكام|بكم|كم|how much)$/.test(t));
    if(isTime)bubble('bot',R().time);
    if(isPrice){
      bubble('bot',R().price,linkRow(context?[[serviceLink(context),S().quote]]:[['plans.html',E.t('nav_plans')],['market.html',S().browse]]));
      if(context)selectedService=context.id;else if(fit.length>1)showMarket(fit,S().multi);
      await channelLine();
    }
    if(isTime||isPrice){if(isTime&&!isPrice&&context)bubble('bot',S().details,linkRow([[serviceLink(context),S().quote]]));return;}
    if(intent(t,'demo')){bubble('bot',R().demo,demoBtn());await channelLine();return;}
    if(fit.length===1){showService(fit[0]);return;}
    if(fit.length>1){showMarket(fit,S().multi);return;}
    if(C.length&&isMarket(t)){showMarket();return;}
    if(C.length&&isOrder(t)){if(context)showService(context,true);else showMarket(C,S().pick);return;}
    if(context&&isFollow(t)){showService(context,true);return;}
    const e=bestEntry(t);
    if(e){selectedService=null;answerEntry(e);}else{bubble('bot',R().unknown,linkRow([['market.html',S().browse]]));await channelLine();}
  } finally { busy = false; $('aeGo').disabled = false; $('aeReset').disabled=false; }
  return true;
}

function chips() {
  const box = $('aeChips'); box.textContent = '';
  for (const [id, label] of [...(C.length?[['@market',S().market],['@order',S().order]]:[]),...F.chips[lang()]]) { const b = document.createElement('button'); b.type = 'button'; b.textContent = label;
    b.addEventListener('click', () => ask(label, id)); box.append(b); }
}
function labels() {
  const u = U(); $('aeL').textContent = u.launch; $('aeT').textContent = u.title; $('aeS').textContent = C.length?S().sub:u.sub;
  $('aeX').setAttribute('aria-label', u.close); $('aeReset').setAttribute('aria-label',S().reset); $('aeReset').title=S().reset; $('aeGo').setAttribute('aria-label', u.send); input.placeholder = u.ph; input.setAttribute('aria-label', u.ph);
  const d = $('aeD'); d.hidden = !!F.approved; d.textContent = R().draft;
  panel.dir = document.documentElement.dir || 'ltr'; chips();
  if (!log.querySelector('.ae-me')) greet();
}
/* على الهاتف لا نفتح الكيبورد تلقائيًا حتى لا يغطي نصف الشاشة؛ التركيز على المحادثة نفسها */
function open() { panel.hidden = false; openB.setAttribute('aria-expanded', 'true'); document.getElementById('askEdu').classList.add('on');
  if (matchMedia('(pointer:fine)').matches) input.focus(); else { panel.tabIndex = -1; panel.focus(); } }
function close(focus = true) { panel.hidden = true; openB.setAttribute('aria-expanded', 'false'); document.getElementById('askEdu').classList.remove('on'); if (focus) openB.focus(); }
openB.addEventListener('click', () => (panel.hidden ? open() : close()));
$('aeX').addEventListener('click', () => close());
$('aeReset').addEventListener('click',()=>{if(!busy){selectedService=null;input.value='';greet();if(matchMedia('(pointer:fine)').matches)input.focus();}});
panel.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
$('aeF').addEventListener('submit', async e => { e.preventDefault(); if (busy) return; const v = input.value; input.value = ''; if ((await ask(v)) === false) input.value = v; }); /* ask يرجّع false بس لو الرسالة فاضية أو فيه رد شغال */

E.onRender(labels); labels();
window.EDU.assistant = { ask, open, close, norm }; /* للاختبار */
}
}
