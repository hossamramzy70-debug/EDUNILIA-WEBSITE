/* EDUNILIA — محتوى القطاعات والحلول والتحميل والباقات. كل نص له نسخة عربي (ar) وإنجليزي (en).
   عدّل هنا مباشرة؛ التصميم لا يتغير. لا تضع رابط تحميل إلا إذا كان معتمدًا وشغالًا. */
window.EDU_CATALOG = {
  sectors: [
    { id: 'edtech', icon: 'cap', key: 's1', products: ['kedu', 'school', 'family', 'teacher', 'student', 'info'],
      ar: { long: 'منظومات تشغيل المدارس والإدارات التعليمية: من تسجيل الطالب حتى تقرير آخر العام، بالعربي أولًا وعلى أي جهاز.',
            caps: ['شؤون الطلاب والقيد', 'الحضور والغياب والسلوك', 'التقييمات والدرجات والتقارير', 'بوابة ولي الأمر والإعلانات الذكية'] },
      en: { long: 'Operating systems for schools and education administrations: from enrolling a student to the end-of-year report, Arabic first, on any device.',
            caps: ['Student affairs and enrollment', 'Attendance, absence and behavior', 'Assessments, grades and reports', 'Parent portal and smart announcements'] } },
    { id: 'cloud', icon: 'cloud', key: 's2', products: ['kedu', 'cloud', '360'],
      ar: { long: 'منصات ويب آمنة تشتغل من المتصفح ومن الموبايل كتطبيق، بنسخ احتياطي وصلاحيات لكل مستخدم.',
            caps: ['تطبيقات ويب قابلة للتثبيت (PWA)', 'صلاحيات حسب الدور', 'نسخ احتياطي واستعادة', 'لوحات متابعة لحظية'] },
      en: { long: 'Secure web platforms that run in the browser and install on phones as apps, with backups and per-user permissions.',
            caps: ['Installable web apps (PWA)', 'Role-based permissions', 'Backup and restore', 'Live dashboards'] } },
    { id: 'software', icon: 'code', key: 's3', products: ['business'],
      ar: { long: 'برمجيات مفصّلة على طريقة شغل مؤسستك بدل ما تغيّر شغلك عشان البرنامج.',
            caps: ['تحليل طريقة العمل الحالية', 'نماذج وتقارير مخصصة', 'ربط مع جداول وأنظمة قائمة', 'دعم وتطوير مستمر'] },
      en: { long: 'Software shaped around how your institution works, instead of changing your work to fit a program.',
            caps: ['Mapping your current workflow', 'Custom forms and reports', 'Connecting existing sheets and systems', 'Ongoing support and updates'] } },
    { id: 'ai', icon: 'chip', key: 's4', products: ['ai', 'info'],
      ar: { long: 'مساعد ذكي ومؤشرات من بياناتك أنت، بدون ما بيانات الأطفال تخرج لأي خدمة خارجية.',
            caps: ['مؤشرات وتنبيهات تلقائية', 'تقارير بلغة بسيطة', 'بحث سريع في البيانات', 'حماية البيانات الحساسة'] },
      en: { long: 'An assistant and insights from your own data, without children’s data leaving to outside services.',
            caps: ['Automatic indicators and alerts', 'Plain-language reports', 'Fast search across records', 'Protection for sensitive data'] } },
    { id: 'transform', icon: 'growth', key: 's5', products: ['360', 'master', 'finance', 'business'],
      ar: { long: 'نقل الشغل الورقي والملفات المتفرقة لنظام رقمي واحد واضح، خطوة بخطوة ومن غير ما الشغل يقف.',
            caps: ['حصر الأوراق والنماذج الحالية', 'نقل البيانات القديمة', 'تدريب الفريق', 'متابعة بعد التشغيل'] },
      en: { long: 'Moving paper and scattered files into one clear digital system, step by step, without stopping the work.',
            caps: ['Inventory of current paper forms', 'Migrating old data', 'Team training', 'Follow-up after launch'] } }
  ],
  /* وظائف KEDU SCHOOL OS — available: متاحة فعلًا في V50، planned: مخطط لها */
  schoolFeatures: [
    ['users', 'available', 'شؤون الطلاب والقيد', 'Student affairs and enrollment'],
    ['bars', 'available', 'الحضور والغياب والسلوك', 'Attendance, absence and behavior'],
    ['book', 'available', 'التقييمات والدرجات والاختبارات', 'Assessments, grades and tests'],
    ['growth', 'available', 'التقارير والإحصاءات', 'Reports and statistics'],
    ['people', 'available', 'بوابة أولياء الأمور', 'Parent portal'],
    ['bulb', 'available', 'الإعلانات الذكية والإشعارات', 'Smart announcements and notifications'],
    ['layers', 'available', 'المصروفات والأقساط والإيصالات', 'Fees, installments and receipts'],
    ['nodes', 'available', 'الطلبات والشكاوى والمخازن والعهد', 'Requests, complaints, stores and custody'],
    ['install', 'available', 'التقديم والقبول أونلاين', 'Online applications and admissions'],
    ['people', 'planned', 'شؤون العاملين', 'Staff affairs'],
    ['globe', 'planned', 'النقل المدرسي', 'School transport'],
    ['book', 'planned', 'منصة المناهج والفيديوهات', 'Curriculum and video platform']
  ],
  schoolTypes: [['حكومية', 'Public'], ['خاصة', 'Private'], ['لغات', 'Language schools'], ['تعليم فني', 'Technical education'], ['متعددة المراحل', 'Multi-stage'], ['إدارات تعليمية', 'Education administrations']],
  /* مركز التحميل: status live = رابط معتمد شغال، soon = لم يصدر بعد */
  downloads: [
    { product: 'KEDU SCHOOL OS', platform: 'web', icon: 'globe', status: 'live', version: 'V50', date: '2026-12-09',
      url: 'https://script.google.com/macros/s/AKfycbzEf1pow4c1F109Y1fI1pieYa5sN5JFNfG8bqhN-qS2dZJcUS55Y7al0HRiK9_1zd_gVA/exec',
      ar: { guide: 'افتح الرابط وادخل باسم المستخدم وكلمة المرور اللي من إدارة المدرسة.', req: 'أي متصفح حديث + إنترنت' },
      en: { guide: 'Open the link and sign in with the username and password from your school admin.', req: 'Any modern browser + internet' } },
    { product: 'KEDU SCHOOL OS', platform: 'pwa', icon: 'install', status: 'live', version: 'V50', date: '2026-12-09',
      url: 'https://script.google.com/macros/s/AKfycbzEf1pow4c1F109Y1fI1pieYa5sN5JFNfG8bqhN-qS2dZJcUS55Y7al0HRiK9_1zd_gVA/exec',
      ar: { guide: 'افتح الرابط من Chrome أو Edge، ومن القائمة اختار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».', req: 'Chrome أو Edge على الكمبيوتر أو أندرويد' },
      en: { guide: 'Open the link in Chrome or Edge and choose “Install app” or “Add to Home screen”.', req: 'Chrome or Edge on desktop or Android' } },
    { product: 'KEDU SCHOOL OS', platform: 'windows', icon: 'win', status: 'live', version: 'V50', date: '2026-12-10', url: 'downloads/KEDU-V50-Setup.exe', file: true,
      ar: { guide: 'نزّل الملف وشغّله. لو ويندوز ظهرلك «Windows protected your PC» دوس «More info» وبعدين «Run anyway» (لأن البرنامج لسه من غير شهادة توقيع). هيتعمل اختصار KEDU على سطح المكتب.', req: 'ويندوز 10 أو أحدث (64 بت) + إنترنت' },
      en: { guide: 'Download and run the file. If Windows shows “Windows protected your PC”, choose “More info” then “Run anyway” (the app is not code-signed yet). A KEDU shortcut is added to the desktop.', req: 'Windows 10 or later (64-bit) + internet' } },
    { product: 'KEDU SCHOOL OS', platform: 'android', icon: 'phone', status: 'live', version: 'V50', date: '2026-12-10', url: 'downloads/KEDU-V50.apk', file: true,
      ar: { guide: 'نزّل الملف، وافتحه من «التنزيلات»، ووافق على «تثبيت التطبيقات من هذا المصدر» لما الموبايل يسألك، وبعدين «تثبيت». التطبيق بيفتح KEDU الرسمي بنفس الحساب والبيانات.', req: 'أندرويد 7 أو أحدث + إنترنت' },
      en: { guide: 'Download the file, open it from Downloads, allow installing from this source when asked, then tap Install. The app opens the official KEDU with the same account and data.', req: 'Android 7 or later + internet' } },
    { product: 'KEDU SCHOOL OS', platform: 'ios', icon: 'phone', status: 'soon', ar: { req: 'iOS 15 أو أحدث' }, en: { req: 'iOS 15 or later' } },
    { product: 'KEDU SCHOOL OS', platform: 'ipad', icon: 'tablet', status: 'soon', ar: { req: 'iPadOS 15 أو أحدث' }, en: { req: 'iPadOS 15 or later' } }
  ],
  changelog: [
    { product: 'KEDU SCHOOL OS', version: 'V50', date: '2026-12-09',
      ar: 'وضع فاتح وداكن، مساعد ذكي، مصروفات وأقساط، حسابات، طلبات وشكاوى، مخازن وعهد، تقديم أونلاين، إعلانات شاشة الدخول.',
      en: 'Light and dark modes, assistant, fees and installments, accounts, requests and complaints, stores and custody, online applications, login-screen announcements.' }
  ],
  /* الباقات — الأسعار لا تُعرض إلا بعد اعتماد المالك (price: null) */
  plans: [
    { id: 'standard', name: 'STANDARD', price: null, ar: ['مدرسة واحدة', 'شؤون الطلاب والحضور والدرجات', 'بوابة ولي الأمر', 'دعم بالبريد'], en: ['One school', 'Student affairs, attendance, grades', 'Parent portal', 'Email support'] },
    { id: 'professional', name: 'PROFESSIONAL', price: null, ar: ['كل مزايا Standard', 'المصروفات والأقساط والحسابات', 'الإعلانات الذكية والإشعارات', 'تدريب الفريق'], en: ['Everything in Standard', 'Fees, installments and accounts', 'Smart announcements and notifications', 'Team training'] },
    { id: 'enterprise', name: 'ENTERPRISE', price: null, ar: ['عدة فروع أو إدارة تعليمية', 'لوحة مركزية لكل الفروع', 'صلاحيات متقدمة ونسخ احتياطي', 'دعم أولوية'], en: ['Several branches or an administration', 'Central dashboard for all branches', 'Advanced permissions and backups', 'Priority support'] },
    { id: 'custom', name: 'CUSTOM SOLUTIONS', price: null, ar: ['تطوير حسب الطلب', 'ربط بأنظمة قائمة', 'نقل البيانات القديمة', 'عقد دعم مخصص'], en: ['Built to order', 'Integration with existing systems', 'Migrating old data', 'Tailored support contract'] }
  ],
  services: [['att', 'الحضور والغياب', 'Attendance'], ['grades', 'الدرجات والتقارير', 'Grades and reports'], ['parents', 'بوابة ولي الأمر', 'Parent portal'],
    ['fees', 'المصروفات والأقساط', 'Fees and installments'], ['accounts', 'الحسابات', 'Accounts'], ['ads', 'الإعلانات الذكية', 'Smart announcements'],
    ['stores', 'المخازن والعهد', 'Stores and custody'], ['apply', 'التقديم أونلاين', 'Online applications'], ['training', 'تدريب الفريق', 'Team training'], ['migrate', 'نقل البيانات القديمة', 'Data migration']]
};
