// اختبار تهنئة 2027: العد التنازلي، رسالة "أهلاً بـ 2027" بعد منتصف الليل، واختفاء القسم بعد 15 يناير.
const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const src=fs.readFileSync('components/season.js','utf8');
global.window={};require('../localization/strings.js');const I=window.EDU_I18N;
for(const k of ['ny_k','ny_merry','ny_t','ny_rib','ny_d','ny_cd','ny_days','ny_hours','ny_mins','ny_secs','ny_here','ny_b1','ny_b2','ny_sig'])for(const l of ['en','ar'])assert.ok(I[l][k],l+' '+k);
function run(iso){
 const el=()=>({hidden:false,textContent:''});const u={d:el(),h:el(),m:el(),s:el()},ol=el(),lab=el(),here=Object.assign(el(),{hidden:true});
 const cd={querySelector:q=>q==='ol'?ol:q==='.here'?here:q.startsWith('b[data-i18n')?lab:u[q.match(/data-u="(.)"/)[1]]};
 const sec={hidden:false,dataset:{until:'2027-01-15T00:00:00+02:00',target:'2027-01-01T00:00:00+02:00'},querySelector:()=>null};
 const D=class extends Date{static now(){return Date.parse(iso)}};
 vm.runInNewContext(src,{Date:D,setInterval:()=>1,clearInterval(){},matchMedia:()=>({matches:true}),window:{},
  document:{getElementById:id=>id==='new-year'?sec:cd,querySelector:()=>null}});
 return {sec,u,ol,here};}
let r=run('2026-12-26T20:00:00+02:00');assert.equal(r.sec.hidden,false);assert.equal(r.u.d.textContent,5);assert.equal(r.u.h.textContent,'04');assert.equal(r.here.hidden,true);
r=run('2027-01-01T00:00:01+02:00');assert.equal(r.sec.hidden,false);assert.equal(r.ol.hidden,true);assert.equal(r.here.hidden,false);
r=run('2027-01-15T00:00:00+02:00');assert.equal(r.sec.hidden,true);
const html=fs.readFileSync('index.html','utf8');assert.ok(html.includes('id="new-year"')&&html.includes('components/season.js'));
assert.ok(html.includes('themes/season-red.css')&&html.includes("classList.add('xmas')")&&html.includes("2027-01-15T00:00:00+02:00')){document"),'red theme until 15 Jan');
console.log('PASS: red season theme wired until 15 Jan 2027, greeting texts in both languages, countdown, "Welcome 2027" after midnight, section hides itself on 15 Jan 2027.');
