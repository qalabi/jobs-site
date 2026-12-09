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
  /* مفيش ملفات حقيقية لسه: الدليل بيفضل فاضي لحد ما يوصل تسجيل حقيقي ويراجَع.
     ممنوع نضيف أمثلة بأسماء أو أسعار أو أرقام مخترعة. الشكل اللي بيتوقع هنا:
     { id, trade, city, area:{ar,en}, price, priceUnit:'hour'|'day', site, contact,
       services:{ar:[],en:[]}, avail:{ar,en}, verified?:{at,method} } */
  ]
};
