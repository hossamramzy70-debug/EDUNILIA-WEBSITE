/* Temporary, homepage-only EDUNILIA celebration. Cairo time: Dec 26, 2026–Jan 8, 2027.
   No network requests, analytics, cookies, or changes to existing site workflows. */
(() => {
  'use strict';
  const START = Date.parse('2026-12-26T00:00:00+02:00');
  const END = Date.parse('2027-01-09T00:00:00+02:00');
  const NEW_YEAR = Date.parse('2027-01-01T00:00:00+02:00');
  const main = document.querySelector('body[data-page="home"] main');
  if (!main || Date.now() < START || Date.now() >= END) return;
  try { if (sessionStorage.getItem('edu-ny27-dismissed') === '1') return; } catch (_) {}

  const style = document.createElement('style');
  style.id = 'edu-ny27-style';
  style.textContent = `
#edu-ny27, #edu-ny27 * {box-sizing:border-box}
#edu-ny27 {isolation:isolate;position:relative;overflow:hidden;color:#f8faff;background:radial-gradient(ellipse at 78% 56%,#126775aa,transparent 56%),radial-gradient(ellipse at 15% 4%,#193a66,transparent 55%),linear-gradient(120deg,#07162e,#102a46 56%,#06474c);border-bottom:1px solid #dbbc78; font-family:Montserrat,Cairo,sans-serif}
#edu-ny27 [hidden]{display:none!important}
#edu-ny27 .ny-wrap{position:relative;max-width:1260px;margin:auto;display:grid;grid-template-columns:1fr 1.08fr;align-items:center;gap:16px;padding:45px 32px 22px;min-height:450px;z-index:2}
#edu-ny27 .ny-copy{position:relative;z-index:2;min-width:0;padding:12px 0}
#edu-ny27 .ny-eyebrow{display:inline-flex;align-items:center;gap:8px;margin:0 0 12px;padding:6px 12px;font-size:11px;font-weight:700;letter-spacing:.13em;color:#f8d991;border:1px solid #d6ae6360;background:#102d4260;border-radius:40px}
#edu-ny27 .ny-eyebrow::before{content:'✦';font-size:14px;color:#fbe1a6}
#edu-ny27 .ny-head{font:800 clamp(28px,3.5vw,49px)/1.24 Cairo,Montserrat,sans-serif;margin:0;color:#fff}
#edu-ny27 .ny-year{display:block;width:max-content;max-width:100%;margin:1px 0 5px;direction:ltr;font:800 clamp(78px,12vw,144px)/.94 Montserrat,sans-serif;letter-spacing:-.065em;color:#f6dfa3;background:linear-gradient(175deg,#fff8d5 5%,#f8d788 34%,#b88038 54%,#ffe5a3 78%,#e1b96c);background-clip:text;-webkit-background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 6px 30px #daba6340)}
#edu-ny27 .ny-sub{font:500 16px/1.75 Cairo,Montserrat,sans-serif;margin:17px 0;color:#d7e8f3;max-width:34em}
#edu-ny27 .ny-count{color:#b7dce4;font-size:12px;letter-spacing:.025em;font-weight:600;margin:0 0 17px}
#edu-ny27 .ny-clock{display:flex;direction:ltr;flex-wrap:wrap;gap:6px;margin:5px 0 20px}
[dir=rtl] #edu-ny27 .ny-clock{justify-content:flex-end}
#edu-ny27 .ny-clock span{display:grid;place-items:center;min-width:62px;padding:7px 7px 5px;border:1px solid #91becb40;border-radius:12px;background:#061c3280;line-height:1.1}
#edu-ny27 .ny-clock strong{font:700 20px/1.25 Montserrat,sans-serif;color:#fff}
#edu-ny27 .ny-clock small{font:600 10px/1.5 Cairo,Montserrat,sans-serif;color:#b9dae4}
#edu-ny27 .ny-controls{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
#edu-ny27 button{font:700 13px/1.4 Cairo,Montserrat,sans-serif;cursor:pointer;min-height:44px;border-radius:24px;padding:11px 16px}
#edu-ny27 button:focus-visible{outline:3px solid #fff;outline-offset:4px}
#edu-ny27 .ny-gift{color:#132a37;border:1px solid #ffe4ac;background:linear-gradient(135deg,#fff2c7,#d8ae5f);box-shadow:0 6px 24px #ecca6d30}
#edu-ny27 .ny-motion{color:#cfe9ef;background:#0f2e4866;border:1px solid #a3d3df60}
#edu-ny27 .ny-close{position:absolute;inset-block-start:12px;inset-inline-end:14px;z-index:5;min-width:44px;background:#071c31b0;border:1px solid #9ec7d255;color:#eeffff;font-size:20px;line-height:1;padding:7px}
#edu-ny27 .ny-message{margin:14px 0 0;padding:10px 13px;border-inline-start:3px solid #dcb669;color:#fff6d7;background:#132e49cc;border-radius:8px;font:700 14px/1.7 Cairo,Montserrat,sans-serif}
#edu-ny27 .ny-art{width:100%;min-width:0;filter:drop-shadow(0 24px 35px #010b2077);overflow:visible;position:relative;z-index:1;direction:ltr}
#edu-ny27 .ny-art svg{display:block;width:100%;height:auto;overflow:visible}
#edu-ny27 .ny-star{animation:ny27twinkle 3.2s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
#edu-ny27 .ny-star:nth-child(2n){animation-delay:-1.4s}
#edu-ny27 .ny-star:nth-child(3n){animation-delay:-2.4s}
#edu-ny27 .ny-snow{pointer-events:none;position:absolute;inset:0;z-index:1;overflow:hidden}
#edu-ny27 .ny-flake{position:absolute;display:block;top:-24px;left:var(--x);color:#fff;line-height:1;opacity:var(--o);font-size:var(--s);animation:ny27fall var(--t) linear infinite;animation-delay:var(--d);text-shadow:0 0 9px #a3ddff80}
#edu-ny27 .ny-garland{height:11px;position:absolute;inset:0 0 auto;z-index:4;background:repeating-linear-gradient(90deg,#0e2030 0 15px,#2c645d 16px 24px);box-shadow:0 4px 20px #0b1724}
#edu-ny27 .ny-lights{display:flex;position:absolute;inset:4px 0 auto;justify-content:space-around;z-index:4;pointer-events:none}
#edu-ny27 .ny-lights i{display:block;width:8px;height:17px;border-radius:45%;background:var(--light);box-shadow:0 0 13px 3px var(--light);transform:rotate(var(--r));animation:ny27twinkle 3s ease-in-out infinite;animation-delay:var(--d)}
#edu-ny27 .ny-sparkles{position:absolute;pointer-events:none;z-index:4;inset:0;overflow:hidden}
#edu-ny27 .ny-sparkles i{position:absolute;left:var(--x);top:var(--y);color:var(--c);font-style:normal;animation:ny27burst 1.3s cubic-bezier(.11,.5,.35,1) forwards;font-size:var(--s)}
@keyframes ny27fall{0%{transform:translate3d(0,-6vh,0) rotate(0deg)}100%{transform:translate3d(var(--w),660px,0) rotate(170deg)}}
@keyframes ny27twinkle{0%,100%{opacity:1}50%{opacity:.48}}
@keyframes ny27burst{0%{opacity:0;transform:scale(.2)}25%{opacity:1}100%{opacity:0;transform:translate(var(--dx),var(--dy)) rotate(70deg) scale(.8)}}
#edu-ny27.ny-paused .ny-flake,#edu-ny27.ny-paused .ny-star,#edu-ny27.ny-paused .ny-lights i{animation-play-state:paused}
#edu-ny27.ny-paused .ny-sparkles{display:none}
@media(max-width:820px){#edu-ny27 .ny-wrap{grid-template-columns:1fr 1fr;padding:46px 20px 20px;min-height:360px}#edu-ny27 .ny-year{font-size:clamp(60px,13vw,105px)}}
@media(max-width:620px){#edu-ny27 .ny-wrap{grid-template-columns:1fr;gap:0;padding:44px 18px 5px;text-align:center;min-height:auto}#edu-ny27 .ny-copy{padding:0}#edu-ny27 .ny-eyebrow{margin-bottom:8px}#edu-ny27 .ny-year{font-size:clamp(85px,25vw,130px);margin:2px auto}#edu-ny27 .ny-sub{font-size:14px;margin:10px auto}#edu-ny27 .ny-head{font-size:30px}#edu-ny27 .ny-count{margin:0}[dir=rtl] #edu-ny27 .ny-clock,#edu-ny27 .ny-clock{justify-content:center;margin:5px 0 14px}#edu-ny27 .ny-clock span{min-width:54px}#edu-ny27 .ny-controls{justify-content:center;gap:7px}#edu-ny27 .ny-art{max-width:340px;margin:-6px auto 0}#edu-ny27 button{padding-inline:12px}#edu-ny27 .ny-lights i:nth-child(2n){display:none}}
@media(prefers-reduced-motion:reduce){#edu-ny27 *,#edu-ny27 *::before,#edu-ny27 *::after{animation:none!important}}
`;
  document.head.append(style);

  const tree = (x,y,s,opacity=1) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${opacity}"><path d="M-8 86H8V120H-8Z" fill="#6d4f42"/><path d="M0 0L-49 62-33 57-70 106Q0 126 70 106L33 57 49 62Z" fill="#154c53"/><path d="M0 0-49 62Q-16 55 0 61L49 62Z" fill="#b7dce0" opacity=".45"/><path d="M-40 77-70 106Q-26 96 0 106Q27 96 70 106L41 77Z" fill="#e1f7ff" opacity=".44"/></g>`;
  const gift = (x,y,w,h,c,r,angle=0) => `<g transform="translate(${x} ${y}) rotate(${angle} ${w/2} ${h/2})"><rect width="${w}" height="${h}" rx="5" fill="${c}" stroke="#f7e0a755"/><rect x="-4" y="-3" width="${w+8}" height="${h*.25}" rx="4" fill="${c}" stroke="#ffeead80"/><path d="M${w/2-5} -3H${w/2+5}V${h}H${w/2-5}Z" fill="${r}"/><path d="M0 ${h*.49}H${w}V${h*.62}H0Z" fill="${r}" opacity=".85"/><path d="M${w/2} -2Q${w/2-30} -26 ${w/2-25} -9Q${w/2-21} 0 ${w/2} -2Q${w/2+30} -26 ${w/2+25} -9Q${w/2+21} 0 ${w/2} -2" fill="none" stroke="${r}" stroke-width="4" stroke-linecap="round"/></g>`;
  const baubles = [[350,108,6],[330,151,9],[377,157,7],[304,190,8],[354,208,10],[398,212,8],[285,250,9],[325,267,6],[379,265,11],[418,251,7],[267,308,10],[311,324,9],[355,303,7],[409,327,11],[443,307,8]];
  const sparks = [[91,51],[174,104],[253,50],[466,38],[560,101],[632,55],[645,170],[94,179],[145,235],[574,234],[492,139],[224,159]];
  const star = (x,y,r) => `<g class="ny-star" transform="translate(${x} ${y})"><path d="M0 -${r} Q2 -2 ${r} 0 Q2 2 0 ${r} Q-2 2 -${r} 0 Q-2 -2 0 -${r}Z" fill="#ffeab1"/><circle r="1.6" fill="white"/></g>`;
  const art = `<svg viewBox="0 0 700 485" role="presentation" aria-hidden="true"><defs>
  <radialGradient id="ny27-a"><stop stop-color="#4eb5b9" stop-opacity=".52"/><stop offset="1" stop-color="#0b3e5e" stop-opacity="0"/></radialGradient>
  <linearGradient id="ny27-snow" x2="0" y2="1"><stop stop-color="#f3fdff"/><stop offset="1" stop-color="#75acba"/></linearGradient>
  <linearGradient id="ny27-green" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#6ce0be"/><stop offset=".35" stop-color="#168f77"/><stop offset="1" stop-color="#073d48"/></linearGradient>
  <linearGradient id="ny27-gold" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff7cc"/><stop offset=".5" stop-color="#eac16d"/><stop offset="1" stop-color="#9a592c"/></linearGradient>
  <radialGradient id="ny27-ball"><stop offset=".08" stop-color="#fff7d5"/><stop offset=".55" stop-color="#d9ae56"/><stop offset="1" stop-color="#96632f"/></radialGradient>
  <radialGradient id="ny27-red"><stop stop-color="#ffd2c7"/><stop offset=".4" stop-color="#e8656b"/><stop offset="1" stop-color="#9a254c"/></radialGradient>
  <radialGradient id="ny27-blue"><stop stop-color="#ddffff"/><stop offset=".4" stop-color="#7ac9e3"/><stop offset="1" stop-color="#356c96"/></radialGradient>
  <filter id="ny27-glow"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  </defs>
  <ellipse cx="350" cy="210" rx="345" ry="220" fill="url(#ny27-a)"/>
  <g fill="none" stroke="#acdfe3" opacity=".21"><circle cx="351" cy="205" r="183" stroke-dasharray="2 8"/><circle cx="351" cy="205" r="205"/><path d="M41 263H113V217H163 M540 192H590V141H670 M491 69H554V44"/></g>
  ${sparks.map(([x,y],i)=>star(x,y,4+i%3*2)).join('')}
  ${tree(91,230,1.17,.58)}${tree(162,258,.9,.53)}${tree(585,225,1.3,.67)}${tree(646,275,.78,.57)}
  <path d="M24 405Q100 376 177 397Q255 378 310 405Q404 379 490 399Q588 377 679 404Q610 474 356 473Q101 473 24 405Z" fill="url(#ny27-snow)"/>
  <ellipse cx="354" cy="421" rx="151" ry="25" fill="#437f91" opacity=".32"/>
  <path d="M338 344H369V419H338Z" fill="#6e4432" stroke="#b78857" stroke-width="2"/>
  <g fill="url(#ny27-green)" stroke="#7be3c1" stroke-opacity=".34" stroke-width="1.4">
  <path d="M351 242Q315 319 237 354Q272 367 306 359L281 377Q316 388 352 375Q391 388 425 376L401 361Q440 368 475 350Q396 314 351 242Z"/>
  <path d="M351 184Q312 250 263 291Q282 304 314 298L294 318Q324 329 351 318Q386 331 411 315L394 298Q424 305 447 290Q395 250 351 184Z"/>
  <path d="M351 129Q318 189 293 222Q312 237 335 229L320 245Q351 255 379 243L367 229Q391 236 411 221Q377 186 351 129Z"/>
  <path d="M351 62Q328 114 305 154Q330 167 351 156Q371 165 397 155Z"/>
  </g>
  <g stroke="#caf8ef" stroke-width="6" opacity=".32" fill="none" stroke-linecap="round"><path d="M309 154Q351 169 393 154"/><path d="M298 222Q355 244 407 221"/><path d="M269 291Q348 321 441 289"/><path d="M244 353Q347 391 469 350"/></g>
  <path d="M328 126Q433 153 349 183Q262 211 375 237Q473 265 331 282Q233 301 421 345" fill="none" stroke="#4c452e" stroke-width="10" opacity=".4"/>
  <path d="M328 126Q433 153 349 183Q262 211 375 237Q473 265 331 282Q233 301 421 345" fill="none" stroke="url(#ny27-gold)" stroke-width="6" stroke-linecap="round"/>
  ${baubles.map(([x,y,r],i)=>`<g><circle cx="${x}" cy="${y}" r="${r+2}" fill="#132f40" opacity=".3"/><rect x="${x-2.5}" y="${y-r-3}" width="5" height="5" rx="1" fill="#f7df9b"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#ny27-${['ball','red','blue'][i%3]})"/><circle class="ny-star" cx="${x-r*.32}" cy="${y-r*.32}" r="1.7" fill="#fff4de"/></g>`).join('')}
  <g fill="#fff3b0" filter="url(#ny27-glow)">${[[348,99],[323,140],[368,138],[337,180],[388,183],[310,225],[358,237],[396,233],[296,283],[370,288],[435,293],[274,338],[347,344],[397,351]].map(([x,y],i)=>`<circle class="ny-star" cx="${x}" cy="${y}" r="${2.2+i%3*.35}"/>`).join('')}</g>
  <path d="M351 25L361 47 385 49 367 66 372 89 351 77 329 89 334 66 317 49 341 47Z" fill="url(#ny27-gold)" stroke="#fff1b5" stroke-width="2" filter="url(#ny27-glow)"/>
  ${gift(244,367,66,55,'#c54958','#f5d890',-7)}${gift(303,387,64,53,'#0b7884','#f4d68e',1)}${gift(390,369,83,65,'#183e66','#f1cf82',4)}${gift(446,402,54,37,'#c95a60','#fff0c9',-6)}
  <g transform="translate(167 365)">
   <ellipse cx="24" cy="66" rx="37" ry="9" fill="#578f9e" opacity=".4"/>
   <circle cx="24" cy="45" r="27" fill="url(#ny27-snow)" stroke="#d9f4ff"/><circle cx="24" cy="8" r="21" fill="#f3fcff" stroke="#b5dce5"/>
   <path d="M4 25Q25 35 44 24L42 35Q25 42 6 34Z" fill="#b83f54"/><path d="M37 32L42 54 49 48 45 30Z" fill="#b83f54"/>
   <path d="M3 -10H45V0H3Z" fill="#102c43"/><rect x="11" y="-27" width="26" height="20" rx="3" fill="#183d58"/><rect x="11" y="-14" width="26" height="6" fill="#d6b36e"/>
   <circle cx="17" cy="6" r="2.2" fill="#143444"/><circle cx="30" cy="6" r="2.2" fill="#143444"/><path d="M24 10L39 14 24 16Z" fill="#e89a4b"/><circle cx="24" cy="45" r="2.5" fill="#32647b"/><circle cx="24" cy="57" r="2.5" fill="#32647b"/>
  </g>
  <g transform="translate(525 375)"><ellipse cx="25" cy="60" rx="30" ry="7" fill="#578f9e" opacity=".4"/><ellipse cx="9" cy="13" rx="10" ry="10" fill="#b38151"/><ellipse cx="41" cy="13" rx="10" ry="10" fill="#b38151"/><ellipse cx="25" cy="38" rx="22" ry="26" fill="#c08d59"/><circle cx="25" cy="17" r="22" fill="#e1b77b"/><ellipse cx="25" cy="24" rx="12" ry="8" fill="#f5d7a7"/><circle cx="18" cy="15" r="2.3" fill="#332635"/><circle cx="32" cy="15" r="2.3" fill="#332635"/><ellipse cx="25" cy="22" rx="3" ry="2.3" fill="#332635"/><path d="M25 30L5 22 7 39 25 34 43 39 45 22Z" fill="#b73e54"/><circle cx="25" cy="31" r="4" fill="#d65c66"/></g>
  </svg>`;

  const section = document.createElement('section');
  section.id = 'edu-ny27';
  section.setAttribute('aria-labelledby','ny27-title');
  section.innerHTML = `<div class="ny-garland" aria-hidden="true"></div><div class="ny-lights" aria-hidden="true"></div><div class="ny-snow" aria-hidden="true"></div><div class="ny-wrap"><div class="ny-copy"><p class="ny-eyebrow" data-ny="eyebrow"></p><h2 class="ny-head" id="ny27-title" data-ny="title"></h2><span class="ny-year" aria-hidden="true">2027</span><p class="ny-sub" data-ny="sub"></p><p class="ny-count" data-ny="count"></p><div class="ny-clock">${['days','hours','mins','secs'].map(p=>`<span><strong data-unit="${p}">00</strong><small data-ny="${p}"></small></span>`).join('')}</div><div class="ny-controls"><button type="button" class="ny-gift" data-ny="gift" aria-expanded="false" aria-controls="ny27-message"></button><button type="button" class="ny-motion" data-ny="pause" aria-pressed="false"></button></div><p id="ny27-message" class="ny-message" role="status" hidden></p></div><div class="ny-art">${art}</div></div><button type="button" class="ny-close" aria-label="Close seasonal decoration">×</button><div class="ny-sparkles" aria-hidden="true"></div>`;
  main.prepend(section);

  const L = {
    ar:{eyebrow:'إيدونيليا • موسم الاحتفالات',title:'عام جديد… وبداية مبهرة!',sub:'نتمنى لكم ولأحبائكم أعيادًا سعيدة وعامًا مليئًا بالنجاح والابتكار. كل عام وأنتم بخير!',count:'العد التنازلي لاستقبال 2027',days:'يوم',hours:'ساعة',mins:'دقيقة',secs:'ثانية',gift:'🎁 افتح مفاجأة العام الجديد',pause:'إيقاف الحركة',resume:'استئناف الحركة',close:'إغلاق زينة الاحتفال',message:'نتمنى أن يحمل لكم 2027 فرصًا جديدة وأحلامًا تتحقق. أعياد سعيدة من فريق إيدونيليا!',arrived:'مرحبًا بعام 2027!'},
    en:{eyebrow:'EDUNILIA • FESTIVE SEASON',title:'A bright new beginning!',sub:'Wishing you and your loved ones a joyful holiday season and a year of success, discovery and innovation.',count:'Countdown to 2027',days:'DAYS',hours:'HRS',mins:'MINS',secs:'SECS',gift:'🎁 Open a New Year surprise',pause:'Pause effects',resume:'Resume effects',close:'Close festive decoration',message:'May 2027 bring new opportunities and dreams come true. Happy holidays from the EDUNILIA team!',arrived:'Welcome, 2027!'}
  };
  const $ = s => section.querySelector(s);
  const motion = $('.ny-motion'), giftBtn = $('.ny-gift'), message = $('.ny-message');
  let paused = matchMedia('(prefers-reduced-motion: reduce)').matches, opened=false, timer;
  const lang = () => document.documentElement.lang.startsWith('ar') ? 'ar' : 'en';
  const drawText = () => {
    const t=L[lang()];
    section.querySelectorAll('[data-ny]').forEach(n=>n.textContent=t[n.dataset.ny]);
    motion.textContent=paused?t.resume:t.pause;
    motion.setAttribute('aria-pressed',String(paused));
    $('.ny-close').setAttribute('aria-label',t.close);
    message.textContent=opened?t.message:'';
    if(Date.now()>=NEW_YEAR){$('.ny-count').textContent=t.arrived;$('.ny-clock').hidden=true;}
    section.classList.toggle('ny-paused',paused);
  };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  if(reduce.matches) motion.hidden=true;
  const snow=$('.ny-snow');
  for(let i=0;i<40;i++){
    const el=document.createElement('i');
    el.className='ny-flake';el.textContent=i%5===0?'❄':'•';
    el.style.cssText=`--x:${(i*37%100)}%;--o:${.25+(i%5)*.12};--s:${7+i%6*3}px;--t:${8+i%9}s;--d:-${(i*3)%17}s;--w:${i%2?'-':'+'}${16+i%5*14}px`;
    snow.append(el);
  }
  for(let i=0;i<28;i++){
    const el=document.createElement('i');
    el.style.cssText=`--light:${['#f3cf86','#80e4dc','#f29aa6','#a4dcff'][i%4]};--r:${i%2?10:-10}deg;--d:-${i%7*.4}s`;
    $('.ny-lights').append(el);
  }
  const remove = (remember=false) => {
    if(remember) try {sessionStorage.setItem('edu-ny27-dismissed','1');}catch(_){}
    clearInterval(timer);section.remove();style.remove();
    if(remember) main.focus({preventScroll:true});
  };
  const tick = () => {
    const now=Date.now();
    if(now>=END){remove();return;}
    const s=Math.max(0,Math.floor((NEW_YEAR-now)/1000));
    const values={days:Math.floor(s/86400),hours:Math.floor(s/3600)%24,mins:Math.floor(s/60)%60,secs:s%60};
    for(const k of Object.keys(values)) $('[data-unit="'+k+'"]').textContent=String(values[k]).padStart(2,'0');
    if(now>=NEW_YEAR){$('.ny-count').textContent=L[lang()].arrived;$('.ny-clock').hidden=true;}
  };
  motion.addEventListener('click',()=>{paused=!paused;drawText();});
  giftBtn.addEventListener('click',()=>{
    opened=!opened;message.hidden=!opened;giftBtn.setAttribute('aria-expanded',String(opened));drawText();
    if(!opened||paused||reduce.matches)return;
    const layer=$('.ny-sparkles');
    layer.replaceChildren();
    for(let i=0;i<23;i++){const f=document.createElement('i');f.textContent=i%2?'✦':'✧';f.style.cssText=`--x:${18+i*13%65}%;--y:${22+i*17%48}%;--c:${['#ffe39c','#e7faff','#92f2db'][i%3]};--s:${15+i%4*6}px;--dx:${i%2?65:-65}px;--dy:-${25+i%6*14}px`;layer.append(f);}
    setTimeout(()=>layer.replaceChildren(),1500);
  });
  $('.ny-close').addEventListener('click',()=>remove(true));
  if(window.EDU?.onRender) window.EDU.onRender(()=>{if(section.isConnected)drawText();});
  drawText();tick();timer=setInterval(tick,1000);
})();
