const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
function boot(search){
 function el(id){let html='',value='';return {id,hidden:false,dataset:{},handlers:{},options:[],textContent:'',placeholder:'',setAttribute(){},focus(){},scrollIntoView(){},reportValidity(){this.invalid=true},querySelector(){return{focus(){}}},addEventListener(k,v){this.handlers[k]=v},get value(){return value},set value(v){value=v},get innerHTML(){return html},set innerHTML(s){html=s;this.options=[...s.matchAll(/<option value="([^"]*)"/g)].map(m=>({value:m[1]}));if(id==='market-service')value='';}};}
 const ids=['market-search','market-count','market-filters','market-items','market-service','market-error','market-request','market-name','market-org','market-details','market-form'];
 const els=Object.fromEntries(ids.map(id=>[id,el(id)]));let hook,redirected;
 const ctx={URL,URLSearchParams,Error,location:{search},document:{getElementById:id=>els[id],querySelectorAll:()=>[]},window:{EDU:{lang:'ar',esc:s=>String(s),ico:()=>'',onRender:f=>hook=f},EDU_ASSISTANT_FAQ:{approved:true,channel:{type:'link',href:'https://wa.me/123456789'}},location:{assign:url=>redirected=url}}};
 vm.runInNewContext(fs.readFileSync('components/market-data.js','utf8'),ctx);vm.runInNewContext(fs.readFileSync('components/market.js','utf8'),ctx);hook();return{ctx,els,hook,getRedirect:()=>redirected};}
for(const id of ['sheets','school','documents','web','business','social','brand','video']){
 const b=boot('?service='+id);assert.equal(b.els['market-service'].value,id);assert.equal([...b.els['market-items'].innerHTML.matchAll(/class="market-card"/g)].length,8);b.ctx.window.EDU.lang='en';b.hook();assert.equal(b.els['market-service'].value,id);
}
const invalid=boot('?service=invalid');assert.equal(invalid.els['market-service'].value,'');
const b=boot('?service=web');b.els['market-name'].value='عميل تجريبي';b.els['market-details'].value='موقع تعريفي';b.els['market-form'].handlers.submit({preventDefault(){}});const url=new URL(b.getRedirect());assert.ok(url.searchParams.get('text').includes('تصميم المواقع الإلكترونية'));assert.equal(url.origin,'https://wa.me');
console.log('PASS: eight valid service deep links, invalid service rejected, service selection preserved across language switch, original quote message generation.');
