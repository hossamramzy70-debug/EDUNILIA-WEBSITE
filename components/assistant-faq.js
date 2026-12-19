/* EDUNILIA — «اسأل إيدونيليا» : ملف الأسئلة والأجوبة المعتمد.
   المساعد يرد من هذا الملف فقط. لا أسعار، لا مواعيد، لا روابط مدارس خاصة، لا بيانات تواصل غير معتمدة.
   approved: true = اعتمده حسام (2026-12-19). أي تعديل في الإجابات يحتاج اعتمادًا جديدًا.
   channel = قناة التحويل لموظف بشري. تبقى type:'none' حتى يعتمد حسام قناة رسمية.
     { type: 'none' }                                              لا توجد قناة: المساعد يقول بصراحة إن التحويل غير متاح
     { type: 'link', href: 'https://…', label: {ar,en} }          رابط معتمد يفتحه الزائر بنفسه (المساعد لا يرسل شيئًا)
     { type: 'endpoint', health: 'https://…/health' }             خدمة خلفية مستقبلية؛ لو لم ترد يظهر «القناة متعطلة»
     status: 'down'                                                علامة يدوية لتعطيل أي قناة مؤقتًا
   الروابط المسموحة في الإجابات: صفحات الموقع العامة فقط (index / schools / sector / plans / downloads). */
window.EDU_ASSISTANT_FAQ = {
  version: 'approved-2026-12-19',
  approved: true, /* اعتمده حسام رمزي 2026-12-19 */
  /* اعتمدها حسام 2026-12-19: واتساب الشركة (نفس رقم استفسارات KEDU). الزائر يفتح واتساب ويبعت بنفسه؛ المساعد لا يرسل شيئًا. */
  channel: { type: 'link', href: 'https://wa.me/201141480402?text=%D9%85%D8%B1%D8%AD%D8%A8%D9%8B%D8%A7%20%D8%A5%D9%8A%D8%AF%D9%88%D9%86%D9%8A%D9%84%D9%8A%D8%A7%D8%8C%20%D8%B9%D9%86%D8%AF%D9%8A%20%D8%A7%D8%B3%D8%AA%D9%81%D8%B3%D8%A7%D8%B1%20%D8%B9%D9%86%20%D8%AE%D8%AF%D9%85%D8%A7%D8%AA%D9%83%D9%85',
             label: { ar: 'كلّمنا على واتساب', en: 'Chat with us on WhatsApp' } },

  /* الترتيب مهم: عند التعادل يفوز الأسبق، فالإجابات المحددة قبل العامة */
  entries: [
    { id: 'web_apps',
      kw: { ar: ['موقع', 'مواقع', 'ويب سايت', 'تطبيق', 'تطبيقات', 'ابلكيشن', 'برنامج', 'برامج', 'برمجه', 'تصميم', 'سيستم', 'نظام'],
            en: ['website', 'web site', 'web app', 'app', 'apps', 'application', 'software', 'design', 'develop', 'system', 'pwa'] },
      ar: { a: 'بنصمم مواقع ومنصات ويب آمنة بتشتغل من المتصفح، وممكن تتثبت على الموبايل كتطبيق، بصلاحيات لكل مستخدم ونسخ احتياطي. وكمان برمجيات مفصّلة على طريقة شغل مؤسستك: تحليل طريقة العمل، ونماذج وتقارير مخصصة، وربط بالجداول والأنظمة الموجودة، ودعم مستمر.',
            links: [['sector.html#cloud', 'المنصات الرقمية'], ['sector.html#software', 'تطوير البرمجيات']] },
      en: { a: 'We build secure web platforms that run in the browser and can install on phones as apps, with per-user permissions and backups — and custom software shaped around how your institution works: workflow mapping, custom forms and reports, connecting existing sheets and systems, and ongoing support.',
            links: [['sector.html#cloud', 'Cloud & digital platforms'], ['sector.html#software', 'Software development']] } },

    { id: 'my_school',
      kw: { ar: ['حساب ابني', 'حساب بنتي', 'ابني', 'بنتي', 'ولادي', 'غياب ابني', 'غيابه', 'درجاته', 'رقم جلوس', 'نتيجه', 'باسوورد المدرسه', 'مدرستي', 'المدرسه بتاعتي', 'مش عارف ادخل', 'نسيت'],
            en: ['my child', 'my son', 'my daughter', 'my kid', 'my school', 'result', 'cannot log in', "can't log in", 'forgot'] },
      ar: { a: 'المساعد ده للرد على أسئلة خدمات الشركة بس، ومبيوصلش لأي بيانات طلاب أو حسابات. لأي حاجة تخص حساب ابنك أو مدرستك، كلّم إدارة مدرستك مباشرة.' },
      en: { a: 'This assistant only answers questions about the company’s services and has no access to any student data or accounts. For anything about your child’s account or your school, please contact your school administration directly.' } },

    { id: 'schools',
      kw: { ar: ['مدرسه', 'مدارس', 'تعليم', 'تعليمي', 'طلاب', 'شئون الطلاب', 'شؤون الطلاب', 'نظام غياب', 'حضور وغياب', 'درجات', 'كنترول', 'ولي الامر', 'اداره تعليميه', 'kedu', 'كيدو'],
            en: ['school', 'schools', 'education', 'edtech', 'students', 'attendance', 'grades', 'parent portal', 'kedu'] },
      ar: { a: 'للمدارس عندنا KEDU SCHOOL OS، متاح دلوقتي (V50): شؤون الطلاب والقيد، والحضور والغياب والسلوك، والتقييمات والدرجات، والتقارير، وبوابة أولياء الأمور، والإعلانات الذكية، والمصروفات، والتقديم أونلاين. مناسب للمدارس الحكومية والخاصة واللغات والتعليم الفني والإدارات التعليمية.',
            links: [['schools.html', 'حلول المدارس']] },
      en: { a: 'For schools we offer KEDU SCHOOL OS, available now (V50): student affairs and enrollment, attendance and behavior, assessments and grades, reports, a parent portal, smart announcements, fees, and online admissions. It fits public, private, language and technical schools and education administrations.',
            links: [['schools.html', 'Solutions for schools']] } },

    { id: 'business',
      kw: { ar: ['شركات', 'شركتي', 'مؤسسه', 'مؤسسات', 'بيزنس', 'تحول رقمي', 'ورقي', 'اوراق', 'ذكاء اصطناعي', 'بيانات', 'تقارير'],
            en: ['business', 'company solutions', 'companies', 'enterprise', 'transformation', 'paper', 'ai', 'data', 'reports', 'dashboard'] },
      ar: { a: 'للشركات والمؤسسات: بننقل الشغل الورقي والملفات المتفرقة لنظام رقمي واحد خطوة بخطوة من غير ما الشغل يقف، وبنعمل برمجيات مخصصة، ومؤشرات وتقارير بلغة بسيطة من بياناتك.',
            links: [['sector.html#transform', 'التحول الرقمي'], ['sector.html#ai', 'الذكاء الاصطناعي والبيانات']] },
      en: { a: 'For businesses and institutions: we move paper and scattered files into one clear digital system step by step without stopping the work, build custom software, and give you indicators and plain-language reports from your own data.',
            links: [['sector.html#transform', 'Business transformation'], ['sector.html#ai', 'AI & data']] } },

    { id: 'downloads',
      kw: { ar: ['تحميل', 'نزل', 'انزل', 'اندرويد', 'ويندوز', 'ايفون', 'ايباد', 'موبايل'],
            en: ['download', 'install', 'android', 'windows', 'iphone', 'ipad', 'mobile'] },
      ar: { a: 'KEDU SCHOOL OS متاح على الويب، وكتطبيق قابل للتثبيت، وويندوز، وأندرويد. نسخة آيفون وآيباد لسه جاية. الدخول بيكون بالحساب اللي من إدارة مدرستك.',
            links: [['downloads.html', 'مركز التحميل']] },
      en: { a: 'KEDU SCHOOL OS is available on the web, as an installable app, on Windows and on Android. iPhone and iPad versions are coming. You sign in with the account your school gives you.',
            links: [['downloads.html', 'Download Center']] } },

    { id: 'bot',
      kw: { ar: ['انت مين', 'انت روبوت', 'انت بني ادم', 'بوت', 'روبوت', 'ذكاء اصطناعي انت'],
            en: ['are you a bot', 'are you human', 'are you real', 'robot', 'bot', 'who am i talking'] },
      ar: { a: 'أنا مساعد آلي لإيدونيليا، مش موظف. بجاوب من قائمة أسئلة وأجوبة معتمدة بس، ومبحفظش كلامك ولا ببعته لحد.' },
      en: { a: 'I’m EDUNILIA’s automated assistant, not a person. I answer only from an approved list of questions and answers, and I don’t store or send what you type.' } },

    { id: 'languages',
      kw: { ar: ['عربي', 'انجليزي', 'لغه', 'لغات'], en: ['arabic', 'english', 'language'] },
      ar: { a: 'الموقع والمساعد بالعربي والإنجليزي. تقدر تغيّر اللغة من زر اللغة فوق.' },
      en: { a: 'The site and this assistant work in Arabic and English. Use the language button at the top to switch.' } },
    { id: 'about',
      kw: { ar: ['مين انتم', 'مين حضرتكم', 'ايه هي ايدونيليا', 'ايدونيليا', 'الشركه', 'شركه', 'بتعملوا ايه', 'نبذه'],
            en: ['who are you', 'about', 'edunilia', 'company', 'what do you do'] },
      ar: { a: 'إيدونيليا للتكنولوجيا شركة بتصمم وتطور مواقع وتطبيقات وحلول رقمية للمدارس والمؤسسات والشركات، والإنسان في قلب كل حل. شعارنا: نمكّن الابتكار — الإنسان • التكنولوجيا • النمو.',
            links: [['index.html#about', 'عن الشركة']] },
      en: { a: 'EDUNILIA Technology designs and builds websites, apps and digital solutions for schools, institutions and businesses, with people at the center. Empowering Innovation — People • Technology • Growth.',
            links: [['index.html#about', 'About us']] } },

    { id: 'services',
      kw: { ar: ['خدمات', 'خدماتكم', 'بتقدموا', 'تقدموا ايه', 'مجالات', 'قطاعات', 'كل الحلول'],
            en: ['services', 'offer', 'sectors', 'all solutions', 'what can you build'] },
      ar: { a: 'بنشتغل في 5 مجالات: التكنولوجيا التعليمية، والمنصات الرقمية والحلول السحابية، وتطوير البرمجيات، والذكاء الاصطناعي والبيانات، والتحول الرقمي للمؤسسات.',
            links: [['sector.html', 'تفاصيل القطاعات']] },
      en: { a: 'We work in five areas: EdTech solutions, cloud and digital platforms, software development, AI and data solutions, and business transformation.',
            links: [['sector.html', 'Explore the sectors']] } }
  ],

  /* ردود ثابتة لحالات خاصة — لا تحتوي أسعارًا أو مواعيد أو بيانات تواصل */
  replies: {
    ar: {
      greet: 'أهلًا! أنا مساعد إيدونيليا الآلي. بجاوب من أسئلة وأجوبة معتمدة عن خدماتنا. متكتبش أي بيانات شخصية أو كلمات سر.',
      draft: 'نسخة اختبار — الإجابات مسودة تنتظر الاعتماد.',
      price: 'مقدرش أقول أسعار. السعر بيتحدد لكل مؤسسة بعد ما نفهم احتياجها، ولسه مفيش قائمة أسعار معتمدة منشورة.',
      time: 'مقدرش أحدد مواعيد أو مدد تنفيذ من هنا، لأنها بتختلف حسب كل مشروع وبتتحدد بعد الاتفاق.',
      demo: 'تقدر تطلب عرض توضيحي من زر «اطلب عرضًا تجريبيًا» في الموقع. النموذج حاليًا نسخة معاينة ولسه مبيبعتش الطلبات، ده هيتفعّل بعد ربط الخادم.',
      demo_btn: 'افتح نموذج طلب العرض',
      unknown: 'مش لاقي إجابة معتمدة للسؤال ده. أقدر أجاوبك عن: خدماتنا، تصميم المواقع والتطبيقات، حلول المدارس، حلول الشركات، وإزاي تطلب عرض توضيحي.',
      sensitive: 'من فضلك متكتبش بيانات شخصية أو أرقام قومية أو كلمات سر هنا. المساعد مبيحفظش ولا بيبعت أي حاجة، وأخفيت الأرقام من رسالتك.',
      secret: 'من فضلك متكتبش كلمات سر أو أرقام قومية هنا. المساعد مبيحفظش ولا بيبعت أي حاجة.',
      ch_none: 'التحويل لموظف مش متاح دلوقتي، لأن قناة التواصل الرسمية لسه ما اتعتمدتش.',
      ch_down: 'قناة التواصل مش شغالة دلوقتي، فالتحويل لموظف مش متاح. جرّب تاني بعدين.',
      ch_link: 'تقدر تكلّمنا من قناة التواصل المعتمدة. الرابط بيفتح برّه الموقع، وانت اللي بتبعت الرسالة بنفسك.',
      ch_endpoint: 'قناة التواصل شغالة، بس الإرسال من الشات لسه ما اتفعّلش في النسخة دي.',
      checking: 'بتأكد من قناة التواصل…'
    },
    en: {
      greet: 'Hi! I’m EDUNILIA’s automated assistant. I answer from approved questions and answers about our services. Please don’t type personal data or passwords.',
      draft: 'Test version — answers are a draft awaiting approval.',
      price: 'I can’t share prices. Pricing is set for each institution after understanding its needs, and no approved price list is published yet.',
      time: 'I can’t give dates or delivery times here; they depend on each project and are agreed later.',
      demo: 'You can request a demo with the “Request a demo” button on the site. The form is a preview for now and doesn’t send requests yet; that comes once the server is connected.',
      demo_btn: 'Open the demo request form',
      unknown: 'I don’t have an approved answer for that. I can help with: our services, website and app design, school solutions, business solutions, and how to request a demo.',
      sensitive: 'Please don’t type personal data, ID numbers or passwords here. This assistant doesn’t store or send anything, and I’ve hidden the numbers from your message.',
      secret: 'Please don’t type passwords or ID numbers here. This assistant doesn’t store or send anything.',
      ch_none: 'Talking to a person isn’t available right now, because an official contact channel hasn’t been approved yet.',
      ch_down: 'The contact channel isn’t working right now, so talking to a person isn’t available. Please try again later.',
      ch_link: 'You can reach us through our approved contact channel. The link opens outside this site, and you send the message yourself.',
      ch_endpoint: 'The contact channel is up, but sending from this chat isn’t enabled in this version yet.',
      checking: 'Checking the contact channel…'
    }
  },

  /* أزرار الاختصار في بداية المحادثة */
  chips: {
    ar: [['services', 'خدماتنا'], ['web_apps', 'مواقع وتطبيقات'], ['schools', 'حلول المدارس'], ['business', 'حلول الشركات'], ['@demo', 'اطلب عرض توضيحي'], ['@human', 'كلّم موظف']],
    en: [['services', 'Our services'], ['web_apps', 'Websites & apps'], ['schools', 'School solutions'], ['business', 'Business solutions'], ['@demo', 'Request a demo'], ['@human', 'Talk to a person']]
  },

  ui: {
    ar: { launch: 'اسأل إيدونيليا', title: 'اسأل إيدونيليا', sub: 'مساعد آلي', ph: 'اكتب سؤالك…', send: 'إرسال', close: 'إغلاق المحادثة', you: 'أنت', bot: 'المساعد' },
    en: { launch: 'Ask EDUNILIA', title: 'Ask EDUNILIA', sub: 'Automated assistant', ph: 'Type your question…', send: 'Send', close: 'Close chat', you: 'You', bot: 'Assistant' }
  },

  /* كلمات تحديد النية (بعد توحيد الحروف) */
  intents: {
    sensitive: { ar: ['كلمه السر', 'كلمه المرور', 'باسورد', 'باسوورد', 'الرقم القومي', 'رقم قومي'], en: ['password', 'national id', 'passcode'] },
    time: { ar: ['كام يوم', 'كام شهر', 'كام اسبوع', 'مده', 'امتي', 'ميعاد', 'موعد', 'تسليم', 'هتخلصوا', 'وقت التنفيذ'], en: ['how long', 'when', 'timeline', 'deadline', 'delivery date', 'how many days', 'weeks'] },
    price: { ar: ['سعر', 'اسعار', 'الاسعار', 'السعر', 'بكام', 'كام سعر', 'سعره كام', 'تكلفه', 'يتكلف', 'هيتكلف', 'تتكلف', 'هتتكلف', 'تكلفته', 'مجاني', 'مجانا', 'ببلاش', 'الاشتراك كام', 'تمنه', 'تمنها', 'الباقه', 'التكلفه', 'تكاليف', 'فلوس', 'عرض سعر', 'بكم', 'ثمن', 'خصم', 'جنيه', 'دولار', 'الاشتراك بكام'], en: ['price', 'prices', 'pricing', 'cost', 'costs', 'how much', 'quote', 'fee', 'fees', 'discount', 'cheap', 'budget', 'free', 'subscription fee'] },
    human: { ar: ['موظف', 'بني ادم', 'انسان', 'اكلم حد', 'عايز اكلم', 'تواصل', 'رقمكم', 'رقم تليفون', 'واتساب', 'واتس', 'تليفون', 'ايميل', 'خدمه العملاء', 'مسئول', 'مسؤول'], en: ['human', 'person', 'agent', 'representative', 'contact', 'call', 'whatsapp', 'email', 'phone', 'talk to someone', 'support team'] },
    login: { ar: ['ادخل', 'دخول', 'اسجل دخول', 'تسجيل الدخول', 'نسيت'], en: ['log in', 'login', 'log into', 'sign in', 'forgot'] },
    demo: { ar: ['ديمو', 'عرض توضيحي', 'عرض تجريبي', 'عرضا تجريبيا', 'تجربه', 'اجرب', 'نجرب'], en: ['demo', 'trial', 'walkthrough', 'presentation', 'try it'] }
  }
};
