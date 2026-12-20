/* EDUNILIA AI Market — service enquiries only; no payment, stock or automated fulfilment. */
{
const E=window.EDU, $=id=>document.getElementById(id);
const copy={
 en:{hero:'Digital solutions, made for you.',lead:'Explore education tools, websites, business software and creative services. Tell us what you need and request a tailored quote.',browse:'Explore services',catalog:'Digital services',search:'Search services',filter:'Filter by category',all:'All',education:'Education',software:'Software',creative:'Creative',price:'Quote on request',select:'Request quote',none:'No matching services.',count:'services',request:'Request your project',requestLead:'Choose a service and describe your requirements. We’ll open WhatsApp with your prepared message; you review and send it yourself.',priceNote:'Each request is reviewed before a price, scope and delivery time are confirmed. No online payment is collected here.',service:'Service',choose:'Select a service',name:'Your name',org:'Organization (optional)',details:'What do you need?',detailPh:'Describe the deliverable, requirements and preferred deadline.',privacy:'Do not include student records, passwords or other sensitive information. Your details are not stored by this page.',send:'Open WhatsApp to send request',error:'The approved contact channel is currently unavailable.',greeting:'Hello EDUNILIA, I would like to request a quote.',other:'Custom request'},
 ar:{hero:'حلول رقمية مصممة خصيصًا لك',lead:'اكتشف خدمات التعليم وتطوير المواقع والأنظمة الذكية والتصميم. اختر ما تحتاجه واطلب عرض سعر مناسبًا لمشروعك.',browse:'استعرض الخدمات',catalog:'الخدمات الرقمية',search:'ابحث عن خدمة',filter:'التصفية حسب القسم',all:'الكل',education:'التعليم',software:'البرمجة',creative:'التصميم والمحتوى',price:'السعر عند الطلب',select:'اطلب عرض سعر',none:'لا توجد خدمات مطابقة.',count:'خدمة',request:'اطلب تنفيذ مشروعك',requestLead:'اختر الخدمة ووضّح احتياجاتك. سنفتح واتساب برسالة جاهزة لتراجعها وترسلها بنفسك.',priceNote:'تُراجع الطلبات قبل تأكيد السعر ونطاق العمل ومدة التنفيذ. لا يتم تحصيل مدفوعات أونلاين من هذه الصفحة.',service:'الخدمة',choose:'اختر الخدمة',name:'اسمك',org:'الجهة / المؤسسة (اختياري)',details:'تفاصيل المطلوب',detailPh:'وضّح المطلوب ومواصفاته والموعد المناسب للتسليم.',privacy:'لا تكتب بيانات الطلاب أو كلمات المرور أو أي بيانات حساسة. لا تخزّن هذه الصفحة تفاصيل طلبك.',send:'فتح واتساب لإرسال الطلب',error:'قناة التواصل المعتمدة غير متاحة حاليًا.',greeting:'مرحبًا إيدونيليا، أريد طلب عرض سعر.',other:'طلب مخصص'}
};
const catalog=[
 {id:'sheets',cat:'education',icon:'bars',ar:['ملفات Excel للمعلمين','جداول متابعة وتقييمات وتقارير وسجلات قابلة للتعديل حسب طبيعة العمل.'],en:['Excel tools for teachers','Custom editable trackers, assessments, reports and records.']},
 {id:'school',cat:'education',icon:'cap',ar:['أنظمة الإدارة المدرسية','حلول شؤون الطلاب والحضور والغياب والكنترول للمدارس والمؤسسات.'],en:['School management systems','Student affairs, attendance and examination workflows for schools.']},
 {id:'documents',cat:'education',icon:'book',ar:['قوالب ومستندات تعليمية','نماذج ومذكرات وأوراق عمل أصلية حسب احتياج المعلم أو المؤسسة.'],en:['Educational document templates','Original forms, workbooks and documents tailored to educators.']},
 {id:'web',cat:'software',icon:'globe',ar:['تصميم المواقع الإلكترونية','مواقع تعريفية للشركات والمدارس وصفحات خدمات متوافقة مع الهاتف.'],en:['Website design','Responsive business and school websites and service pages.']},
 {id:'business',cat:'software',icon:'code',ar:['تطوير تطبيقات الأعمال','أنظمة رقمية لإدارة العمل والتقارير والطلبات حسب متطلبات المشروع.'],en:['Business applications','Custom workflows, dashboards, reports and request management.']},
 {id:'social',cat:'creative',icon:'layers',ar:['تصميم الإعلانات','تصاميم رقمية للإعلانات والمنشورات والعروض التسويقية.'],en:['Advertising design','Digital advertising, social posts and promotional designs.']},
 {id:'brand',cat:'creative',icon:'bulb',ar:['تصميم الهوية البصرية','شعارات أصلية وعناصر هوية للأنشطة والشركات الجديدة.'],en:['Brand identity','Original logos and identity assets for businesses.']},
 {id:'video',cat:'creative',icon:'chip',ar:['فيديوهات إعلانية وتعليمية','طلب إنتاج فيديو تعريفي أو تعليمي وفق السيناريو والأصول المتاحة.'],en:['Promotional and educational video','Request a video based on an agreed script and available assets.']}
];
let active='all';
const L=()=>copy[E.lang]||copy.en;
const words=s=>String(s||'').toLocaleLowerCase().normalize('NFKC').trim();
function drawCatalog(){
 const l=L(), lang=E.lang==='ar'?'ar':'en', q=words($('market-search').value);
 const items=catalog.filter(x=>(active==='all'||x.cat===active)&&(!q||words(x.ar.join(' ')+' '+x.en.join(' ')+' '+l[x.cat]).includes(q)));
 $('market-count').textContent=items.length+' '+l.count;
 $('market-filters').innerHTML=['all','education','software','creative'].map(k=>'<button type="button" data-category="'+k+'" aria-pressed="'+(active===k)+'">'+E.esc(l[k])+'</button>').join('');
 $('market-items').innerHTML=items.length?items.map(x=>'<article class="market-card"><div class="market-icon">'+E.ico(x.icon)+'</div><h3>'+E.esc(x[lang][0])+'</h3><p>'+E.esc(x[lang][1])+'</p><div class="market-bottom"><span class="market-price">'+E.esc(l.price)+'</span><button class="btn line" type="button" data-service="'+x.id+'">'+E.esc(l.select)+'</button></div></article>').join(''):'<p class="market-empty">'+E.esc(l.none)+'</p>';
}
function render(){
 const l=L(), lang=E.lang==='ar'?'ar':'en';
 for(const n of document.querySelectorAll('[data-m]'))n.textContent=l[n.dataset.m]||'';
 for(const n of document.querySelectorAll('[data-m-ph]'))n.placeholder=l[n.dataset.mPh]||'';
 for(const n of document.querySelectorAll('[data-m-label]'))n.setAttribute('aria-label',l[n.dataset.mLabel]||'');
 const sel=$('market-service'), previous=sel.value;
 sel.innerHTML='<option value="">'+E.esc(l.choose)+'</option>'+catalog.map(x=>'<option value="'+x.id+'">'+E.esc(x[lang][0])+'</option>').join('')+'<option value="other">'+E.esc(l.other)+'</option>';
 if([...sel.options].some(o=>o.value===previous))sel.value=previous;
 $('market-error').hidden=true;
 drawCatalog();
}
$('market-search').addEventListener('input',drawCatalog);
$('market-filters').addEventListener('click',e=>{
 const b=e.target.closest('[data-category]');if(!b)return;
 active=b.dataset.category;drawCatalog();
 $('market-filters').querySelector('[data-category="'+active+'"]').focus();
});
$('market-items').addEventListener('click',e=>{
 const b=e.target.closest('[data-service]');if(!b)return;
 $('market-service').value=b.dataset.service;
 $('market-request').scrollIntoView({block:'start'});
 $('market-name').focus({preventScroll:true});
});
$('market-form').addEventListener('submit',e=>{
 e.preventDefault();
 const l=L(), lang=E.lang==='ar'?'ar':'en', channel=window.EDU_ASSISTANT_FAQ?.channel;
 const name=$('market-name').value.trim(), org=$('market-org').value.trim(), details=$('market-details').value.trim(), id=$('market-service').value;
 if(!name||!details){const field=!name?$('market-name'):$('market-details');field.value='';field.reportValidity();return;}
 const item=catalog.find(x=>x.id===id);
 if(!item&&id!=='other')return;
 try{
   const href=new URL(channel?.href||'');
   if(window.EDU_ASSISTANT_FAQ?.approved!==true||channel?.type!=='link'||channel.status==='down'||href.origin!=='https://wa.me'||!/^\/\d+\/?$/.test(href.pathname))throw Error('Channel unavailable');
   const lines=[l.greeting,l.service+': '+(item?item[lang][0]:l.other),l.name+': '+name];
   if(org)lines.push(l.org+': '+org);
   lines.push(l.details+': '+details);
   href.searchParams.set('text',lines.join('\n'));
   window.location.assign(href.href);
 }catch(err){$('market-error').textContent=l.error;$('market-error').hidden=false;}
});
E.onRender(render);
}
