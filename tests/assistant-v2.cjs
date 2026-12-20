const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
class El{
 constructor(tag='div'){this.tagName=tag;this.children=[];this.attrs={};this.dataset={};this.handlers={};this._text='';this.value='';this.hidden=false;this.disabled=false;this.className='';this.classList={add:n=>this.className+=' '+n,remove:n=>this.className=this.className.replace(n,'')};}
 append(...els){for(const e of els){e.parent=this;this.children.push(e)}}
 get childElementCount(){return this.children.length}
 set textContent(t){this._text=t;this.children=[]}
 get textContent(){return this._text+this.children.map(c=>c.textContent).join('')}
 setAttribute(k,v){this.attrs[k]=v}
 getAttribute(k){return this.attrs[k]}
 addEventListener(k,h){this.handlers[k]=h}
 querySelector(s){if(s==='.ae-me')return this.children.find(x=>x.className.includes('ae-me'))||null;return null;}
 focus(){}
 remove(){if(this.parent)this.parent.children=this.parent.children.filter(x=>x!==this)}
}
function boot(lang='ar'){
 const ids=['askEdu','aePanel','aeLog','aeIn','aeOpen','aeGo','aeChips','aeL','aeT','aeS','aeX','aeReset','aeD','aeF'];const els={};
 const body=new El('body');body.insertAdjacentHTML=()=>{for(const id of ids)els[id]=new El();};
 let render; const E={lang,t:k=>k,onRender:f=>render=f,openDemo(){}};
 const window={EDU:E};const document={getElementById:id=>els[id]||null,createElement:t=>new El(t),body,head:new El('head'),documentElement:{dir:'rtl'}};
 const ctx=vm.createContext({window,document,matchMedia:()=>({matches:false}),setTimeout,clearTimeout,URL,AbortController,console});
 for(const file of ['components/assistant-faq.js','components/market-data.js','components/assistant.js'])vm.runInContext(fs.readFileSync(file,'utf8'),ctx,{filename:file});
 const a=window.EDU.assistant, log=els.aeLog;
 const recent=()=>log.children.slice(-3).map(x=>x.textContent).join(' ');
 const links=()=>log.children.flatMap(m=>m.children.flatMap(t=>t.children.filter(x=>x.tagName==='a').map(x=>x.href)));
 return {a,els,window,log,recent,links,render,E};
}
(async()=>{
 let b=boot();
 assert.equal(b.window.EDU_MARKET_CATALOG.length,8);
 assert.ok(b.els.aeChips.children.some(x=>x.textContent==='المتجر الرقمي'));
 const cases=[['عاوز شيت اكسل','sheets'],['محتاج نظام مدرسي','school'],['عايز ورقة عمل','documents'],['عاوز موقع لشركتي','web'],['عايز برنامج محل','business'],['عاوز تصميم اعلان','social'],['عاوز لوجو','brand'],['عايز فديو احترافي','video']];
 for(const [q,id] of cases){b.els.aeReset.handlers.click();await b.a.ask(q);assert.ok(b.links().includes('market.html?service='+id+'#market-request'),q+' failed '+b.recent())}
 await b.a.ask('بكام');
 assert.ok(b.recent().includes('مقدرش أقول أسعار'));
 assert.ok(b.links().includes('market.html?service=video#market-request'));
 assert.ok(b.links().includes(b.window.EDU_ASSISTANT_FAQ.channel.href));
 b.els.aeReset.handlers.click();await b.a.ask('عايز اطلب خدمة');assert.equal(b.log.children.at(-1).children[1].children.filter(x=>x.tagName==='button').length,8);
 // use actual button event, then confirm link
 await b.a.ask('تصميم الهوية البصرية','@service:brand');assert.ok(b.links().includes('market.html?service=brand#market-request'));
 await b.a.ask('ايه المطلوب');assert.ok(b.recent().includes('المواصفات المطلوبة'));
 await b.a.ask('كلمة المرور abcSECRET');assert.ok(!b.log.textContent.includes('abcSECRET'));assert.ok(b.recent().includes('تم إخفاء'));
 await b.a.ask('رقمي 01012345678');assert.ok(!b.log.textContent.includes('01012345678'));
 b.els.aeReset.handlers.click();await b.a.ask('مش عارف ادخل حساب ابني');assert.ok(b.recent().includes('إدارة مدرستك'));assert.ok(!b.links().some(x=>x.includes('?service=')));
 await b.a.ask('امتى التسليم');assert.ok(b.recent().includes('مقدرش أحدد مواعيد'));
 await b.a.ask('سؤال غير معروف عن الكواكب');assert.ok(b.recent().includes('مش لاقي إجابة معتمدة'));
 b.els.aeReset.handlers.click();assert.equal(b.log.children.filter(x=>x.className.includes('ae-me')).length,0);
 b.E.lang='en';b.render();await b.a.ask('I need a website');assert.ok(b.links().includes('market.html?service=web#market-request'));assert.ok(b.recent().includes('Website design'));
 await b.a.ask('how much');assert.ok(b.recent().includes('I can’t share prices'));
 console.log('PASS: all 8 service routes; quote follow-up, category menu, chosen service, next step, sensitive data redaction, login safety, delivery policy, unknown fallback, reset, English/Arabic.');
})().catch(e=>{console.error(e);process.exit(1)});
