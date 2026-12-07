/* بيانات دليل الخدمات: تُقرأ في صفحة الدليل وفي لوحة المساعد بنفس الشكل.
   كل الملفات هنا أمثلة توضيحية موسومة «مثال»، بلا أسماء أو أرقام حقيقية. */
/* كل ملف فيه حقل اختياري verified: { at: 'YYYY-MM-DD', method: 'phone' | 'work' }
   يُكتب يدوياً من فريق الموقع بعد التحقق. ملف من غير الحقل = غير موثّق، ومفيش علامة تظهر. */
window.PROVIDERS_DATA = {
TRADES: [
  { id: 'plumber', ar: 'سباك', en: 'Plumber' },
  { id: 'electrician', ar: 'كهربائي', en: 'Electrician' },
  { id: 'cleaner', ar: 'عامل نظافة', en: 'Cleaner' },
  { id: 'housekeeper', ar: 'عامل منزلي', en: 'House worker' },
  { id: 'carpenter', ar: 'نجار', en: 'Carpenter' },
  { id: 'painter', ar: 'دهان', en: 'Painter' },
  { id: 'ac', ar: 'فني تكييف', en: 'AC technician' },
  { id: 'mover', ar: 'عامل نقل أثاث', en: 'Mover' }
  ],

CITIES: [
  { id: 'cairo', ar: 'القاهرة', en: 'Cairo' },
  { id: 'giza', ar: 'الجيزة', en: 'Giza' },
  { id: 'alex', ar: 'الإسكندرية', en: 'Alexandria' },
  { id: 'mansoura', ar: 'المنصورة', en: 'Mansoura' },
  { id: 'tanta', ar: 'طنطا', en: 'Tanta' },
  { id: 'assiut', ar: 'أسيوط', en: 'Assiut' }
  ],

PROVIDERS: [
  { id: 'p1', trade: 'plumber', city: 'cairo', area: { ar: 'المعادي', en: 'Maadi' }, price: 120, site: '',
    services: { ar: ['تسليك مواسير', 'تركيب سخانات'], en: ['Pipe unblocking', 'Water heater fitting'] }, avail: { ar: 'من السبت إلى الخميس، 9 صباحاً – 7 مساءً', en: 'Sat–Thu, 9am–7pm' } },
  { id: 'p2', trade: 'electrician', city: 'giza', area: { ar: 'الدقي', en: 'Dokki' }, price: 150, site: '',
    services: { ar: ['تركيب إضاءة', 'صيانة لوحات كهرباء'], en: ['Lighting installation', 'Fuse board repair'] }, avail: { ar: 'من السبت إلى الخميس، 10 صباحاً – 8 مساءً', en: 'Sat–Thu, 10am–8pm' } },
  { id: 'p3', trade: 'cleaner', city: 'cairo', area: { ar: 'مدينة نصر', en: 'Nasr City' }, price: 80, site: '',
    services: { ar: ['تنظيف شقق', 'تنظيف بعد النقل'], en: ['Flat cleaning', 'Move-out cleaning'] }, avail: { ar: 'يومياً ما عدا الجمعة، 8 صباحاً – 5 مساءً', en: 'Daily except Friday, 8am–5pm' } },
  { id: 'p4', trade: 'housekeeper', city: 'alex', area: { ar: 'سيدي جابر', en: 'Sidi Gaber' }, price: 100, site: '',
    services: { ar: ['مساعدة منزلية', 'إعداد طعام'], en: ['Household help', 'Meal preparation'] }, avail: { ar: 'من الأحد إلى الخميس، 9 صباحاً – 4 مساءً', en: 'Sun–Thu, 9am–4pm' } },
  { id: 'p5', trade: 'carpenter', city: 'mansoura', area: { ar: 'المنصورة', en: 'Mansoura' }, price: 140, site: '',
    services: { ar: ['تركيب مطابخ', 'إصلاح أثاث'], en: ['Kitchen fitting', 'Furniture repair'] }, avail: { ar: 'من السبت إلى الخميس، 9 صباحاً – 6 مساءً', en: 'Sat–Thu, 9am–6pm' } },
  { id: 'p6', trade: 'painter', city: 'tanta', area: { ar: 'طنطا', en: 'Tanta' }, price: 110, site: '',
    services: { ar: ['دهان شقق', 'معالجة رطوبة'], en: ['Flat painting', 'Damp treatment'] }, avail: { ar: 'من السبت إلى الخميس، 8 صباحاً – 6 مساءً', en: 'Sat–Thu, 8am–6pm' } },
  { id: 'p7', trade: 'ac', city: 'cairo', area: { ar: 'شبرا', en: 'Shubra' }, price: 200, site: 'example.com',
    services: { ar: ['صيانة تكييفات', 'تنظيف وحدات'], en: ['AC servicing', 'Unit cleaning'] }, avail: { ar: 'من السبت إلى الخميس، 9 صباحاً – 7 مساءً', en: 'Sat–Thu, 9am–7pm' } },
  { id: 'p8', trade: 'mover', city: 'assiut', area: { ar: 'أسيوط', en: 'Assiut' }, price: 130, site: '',
    services: { ar: ['نقل أثاث', 'فك وتركيب'], en: ['Furniture moving', 'Dismantle and refit'] }, avail: { ar: 'يومياً، 7 صباحاً – 6 مساءً', en: 'Daily, 7am–6pm' } }
  ]
};
