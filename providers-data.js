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
  { id: 'mover', ar: 'عامل نقل أثاث', en: 'Mover' },
  { id: 'blacksmith', ar: 'حداد', en: 'Blacksmith' },
  { id: 'mechanic', ar: 'ميكانيكي سيارات', en: 'Auto mechanic' },
  { id: 'tailor', ar: 'خياط', en: 'Tailor' },
  { id: 'mason', ar: 'بنّاء ومحارة', en: 'Mason / plasterer' },
  { id: 'aluminium', ar: 'فني ألمنيوم', en: 'Aluminium fitter' },
  { id: 'marble', ar: 'فني رخام', en: 'Marble fitter' },
  { id: 'kitchen', ar: 'تركيب مطابخ', en: 'Kitchen fitter' },
  { id: 'appliances', ar: 'صيانة أجهزة', en: 'Appliance repair' }
  ],

/* تصنيفات الخدمات المهنية: نفس الباب (خدمات)، تصنيف مختلف عن الحرف. */
PRO_TRADES: [
  { id: 'dev', ar: 'برمجة وتطوير', en: 'Web & software', pro: true },
  { id: 'design', ar: 'تصميم وجرافيك', en: 'Design', pro: true },
  { id: 'marketing', ar: 'تسويق', en: 'Marketing', pro: true },
  { id: 'content', ar: 'محتوى وسيو', en: 'Content & SEO', pro: true },
  { id: 'translation', ar: 'ترجمة', en: 'Translation', pro: true },
  { id: 'writing', ar: 'كتابة', en: 'Writing', pro: true },
  { id: 'video', ar: 'مونتاج وتصوير', en: 'Video & photo', pro: true },
  { id: 'social', ar: 'سوشيال ميديا', en: 'Social media', pro: true },
  { id: 'accounting', ar: 'محاسبة', en: 'Accounting', pro: true },
  { id: 'tutoring', ar: 'دروس خصوصية', en: 'Tutoring', pro: true },
  { id: 'va', ar: 'مساعد عن بعد', en: 'Virtual assistant', pro: true },
  { id: 'consulting', ar: 'استشارات', en: 'Consulting', pro: true }
  ],

/* البلدان: الدول العربية الأول، وبعدها بلاد فيها مصريين وعرب بيشتغلوا.
   البلد والمدينة بيتستخدموا في الفلترة وفي التسجيل. */
COUNTRIES: [
  { id: 'eg', ar: 'مصر', en: 'Egypt' },
  { id: 'sa', ar: 'السعودية', en: 'Saudi Arabia' },
  { id: 'ae', ar: 'الإمارات', en: 'United Arab Emirates' },
  { id: 'kw', ar: 'الكويت', en: 'Kuwait' },
  { id: 'qa', ar: 'قطر', en: 'Qatar' },
  { id: 'bh', ar: 'البحرين', en: 'Bahrain' },
  { id: 'om', ar: 'عُمان', en: 'Oman' },
  { id: 'jo', ar: 'الأردن', en: 'Jordan' },
  { id: 'lb', ar: 'لبنان', en: 'Lebanon' },
  { id: 'iq', ar: 'العراق', en: 'Iraq' },
  { id: 'ps', ar: 'فلسطين', en: 'Palestine' },
  { id: 'sy', ar: 'سوريا', en: 'Syria' },
  { id: 'ye', ar: 'اليمن', en: 'Yemen' },
  { id: 'sd', ar: 'السودان', en: 'Sudan' },
  { id: 'ly', ar: 'ليبيا', en: 'Libya' },
  { id: 'tn', ar: 'تونس', en: 'Tunisia' },
  { id: 'dz', ar: 'الجزائر', en: 'Algeria' },
  { id: 'ma', ar: 'المغرب', en: 'Morocco' },
  { id: 'tr', ar: 'تركيا', en: 'Türkiye' },
  { id: 'ca', ar: 'كندا', en: 'Canada' },
  { id: 'us', ar: 'الولايات المتحدة', en: 'United States' },
  { id: 'gb', ar: 'بريطانيا', en: 'United Kingdom' },
  { id: 'de', ar: 'ألمانيا', en: 'Germany' },
  { id: 'fr', ar: 'فرنسا', en: 'France' },
  { id: 'au', ar: 'أستراليا', en: 'Australia' },
  { id: 'my', ar: 'ماليزيا', en: 'Malaysia' },
  { id: 'ke', ar: 'كينيا', en: 'Kenya' }
  ],

CITIES: [
  { id: 'cairo', country: 'eg', ar: 'القاهرة', en: 'Cairo' },
  { id: 'giza', country: 'eg', ar: 'الجيزة', en: 'Giza' },
  { id: 'alexandria', country: 'eg', ar: 'الإسكندرية', en: 'Alexandria' },
  { id: 'mansoura', country: 'eg', ar: 'المنصورة', en: 'Mansoura' },
  { id: 'assiut', country: 'eg', ar: 'أسيوط', en: 'Assiut' },
  { id: 'riyadh', country: 'sa', ar: 'الرياض', en: 'Riyadh' },
  { id: 'jeddah', country: 'sa', ar: 'جدة', en: 'Jeddah' },
  { id: 'dammam', country: 'sa', ar: 'الدمام', en: 'Dammam' },
  { id: 'makkah', country: 'sa', ar: 'مكة', en: 'Makkah' },
  { id: 'dubai', country: 'ae', ar: 'دبي', en: 'Dubai' },
  { id: 'abu-dhabi', country: 'ae', ar: 'أبوظبي', en: 'Abu Dhabi' },
  { id: 'sharjah', country: 'ae', ar: 'الشارقة', en: 'Sharjah' },
  { id: 'kuwait-city', country: 'kw', ar: 'مدينة الكويت', en: 'Kuwait City' },
  { id: 'doha', country: 'qa', ar: 'الدوحة', en: 'Doha' },
  { id: 'manama', country: 'bh', ar: 'المنامة', en: 'Manama' },
  { id: 'muscat', country: 'om', ar: 'مسقط', en: 'Muscat' },
  { id: 'amman', country: 'jo', ar: 'عمّان', en: 'Amman' },
  { id: 'beirut', country: 'lb', ar: 'بيروت', en: 'Beirut' },
  { id: 'baghdad', country: 'iq', ar: 'بغداد', en: 'Baghdad' },
  { id: 'gaza', country: 'ps', ar: 'غزة', en: 'Gaza' },
  { id: 'damascus', country: 'sy', ar: 'دمشق', en: 'Damascus' },
  { id: 'sanaa', country: 'ye', ar: 'صنعاء', en: "Sana'a" },
  { id: 'khartoum', country: 'sd', ar: 'الخرطوم', en: 'Khartoum' },
  { id: 'tripoli', country: 'ly', ar: 'طرابلس', en: 'Tripoli' },
  { id: 'tunis', country: 'tn', ar: 'تونس', en: 'Tunis' },
  { id: 'algiers', country: 'dz', ar: 'الجزائر', en: 'Algiers' },
  { id: 'casablanca', country: 'ma', ar: 'الدار البيضاء', en: 'Casablanca' },
  { id: 'istanbul', country: 'tr', ar: 'إسطنبول', en: 'Istanbul' },
  { id: 'toronto', country: 'ca', ar: 'تورونتو', en: 'Toronto' },
  { id: 'montreal', country: 'ca', ar: 'مونتريال', en: 'Montreal' },
  { id: 'new-york', country: 'us', ar: 'نيويورك', en: 'New York' },
  { id: 'london', country: 'gb', ar: 'لندن', en: 'London' },
  { id: 'berlin', country: 'de', ar: 'برلين', en: 'Berlin' },
  { id: 'paris', country: 'fr', ar: 'باريس', en: 'Paris' },
  { id: 'sydney', country: 'au', ar: 'سيدني', en: 'Sydney' },
  { id: 'kuala-lumpur', country: 'my', ar: 'كوالالمبور', en: 'Kuala Lumpur' },
  { id: 'nairobi', country: 'ke', ar: 'نيروبي', en: 'Nairobi' }
  ],

PROVIDERS: [
  /* مفيش ملفات حقيقية لسه: الدليل بيفضل فاضي لحد ما يوصل تسجيل حقيقي ويراجَع.
     ممنوع نضيف أمثلة بأسماء أو أسعار أو أرقام مخترعة. الشكل اللي بيتوقع هنا:
     { id, name, trade, country, city, area:{ar,en}, years, scope:{ar,en},
       price, priceUnit:'hour'|'day', site, contact, photos:[url],
       services:{ar:[],en:[]}, avail:{ar,en}, verified?:{at,method} } */
  ]
};
