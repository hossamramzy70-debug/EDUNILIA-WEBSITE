/* Public AI Market catalog: shared by the store and the local assistant. Service facts match the approved published market. */
{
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
const keywords={
  "sheets": {
    "ar": [
      "اكسل",
      "اكسيل",
      "excel",
      "شيت",
      "شيتات",
      "جدول تقييمات",
      "ملف حضور",
      "شيت درجات",
      "شيت كنترول"
    ],
    "en": [
      "excel",
      "spreadsheet",
      "worksheet",
      "grade sheet",
      "attendance sheet"
    ]
  },
  "school": {
    "ar": [
      "اداره مدرسه",
      "اداره المدارس",
      "شؤون الطلاب",
      "شئون الطلاب",
      "نظام مدرسي",
      "برنامج مدرسه",
      "برنامج مدارس",
      "كنترول مدرسه",
      "منصه مدرسيه"
    ],
    "en": [
      "school management",
      "school system",
      "student affairs",
      "school software",
      "school platform"
    ]
  },
  "documents": {
    "ar": [
      "مذكره",
      "مذكرات",
      "ورقه عمل",
      "اوراق عمل",
      "نماذج تعليميه",
      "قوالب تعليميه",
      "ملف وورد",
      "word"
    ],
    "en": [
      "template",
      "educational documents",
      "workbook",
      "worksheet template",
      "word document",
      "worksheets"
    ]
  },
  "web": {
    "ar": [
      "موقع",
      "مواقع",
      "ويب سايت",
      "موقع الكتروني",
      "صفحه ويب",
      "موقع شركه",
      "موقع مدرسه",
      "موقع متجر"
    ],
    "en": [
      "website",
      "web site",
      "landing page",
      "web page",
      "company website",
      "school website"
    ]
  },
  "business": {
    "ar": [
      "تطبيق اعمال",
      "برنامج اداري",
      "برنامج محل",
      "اداره محل",
      "نظام اداره",
      "اداره طلبات",
      "برنامج شركه",
      "تطبيق شركه",
      "تطبيق محاسبه",
      "نظام مخزون",
      "داشبورد"
    ],
    "en": [
      "business app",
      "business software",
      "business application",
      "inventory system",
      "dashboard",
      "order management"
    ]
  },
  "social": {
    "ar": [
      "اعلان",
      "اعلانات",
      "بوست",
      "بوستات",
      "منشور",
      "منشورات",
      "تصميم اعلان",
      "سوشيال ميديا"
    ],
    "en": [
      "ad",
      "ads",
      "advertising",
      "social media post",
      "banner",
      "poster"
    ]
  },
  "brand": {
    "ar": [
      "لوجو",
      "لوجوهات",
      "شعار",
      "شعارات",
      "هويه بصريه",
      "براند",
      "براندنج"
    ],
    "en": [
      "logo",
      "brand identity",
      "branding",
      "visual identity"
    ]
  },
  "video": {
    "ar": [
      "فيديو",
      "فيديوهات",
      "فديو",
      "فديوهات",
      "فلم",
      "فيلم",
      "موشن",
      "فيديو اعلاني",
      "فيديو تعليمي",
      "ريلز"
    ],
    "en": [
      "video",
      "videos",
      "motion graphics",
      "promotional video",
      "educational video",
      "reels"
    ]
  }
};
window.EDU_MARKET_CATALOG=Object.freeze(catalog.map(item=>Object.freeze({...item,ar:Object.freeze(item.ar),en:Object.freeze(item.en),kw:Object.freeze({ar:Object.freeze(keywords[item.id].ar),en:Object.freeze(keywords[item.id].en)})})));
}
