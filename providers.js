/* دليل الخدمات: عمال ومهنيون يعرضون خدماتهم (سباك، كهربائي، نظافة...).
   كل الملفات المعروضة هنا أمثلة توضيحية موسومة «مثال»، ولا تحتوي أسماء
   أو أرقاما أو مواقع حقيقية. تستبدل بملفات حقيقية بعد مراجعة الطلبات. */

const W3F_KEY = '5540ae43-bff3-4137-b36d-840a585f30c6';

/* الصفحة بتشتغل لوضعين: دليل الحرفيين (الافتراضي) أو صفحة الفريلانس.
   نفس الكود ونفس نماذج التسجيل، والفرق في التصنيفات والنصوص. */
const KIND = window.PROV_KIND === 'freelance' ? 'freelance' : 'trades';
const { CITIES } = window.PROVIDERS_DATA;
const TRADES = KIND === 'freelance'
  ? (window.PROVIDERS_DATA.FREELANCE || [])
  : (window.PROVIDERS_DATA.TRADES || []);
const PROVIDERS = KIND === 'freelance'
  ? (window.PROVIDERS_DATA.FREELANCERS || [])
  : (window.PROVIDERS_DATA.PROVIDERS || []);
const COUNTRIES = window.PROVIDERS_DATA.COUNTRIES || [];

/* نفس نقطة استقبال طلبات الموقع: التسجيل بيروح لنفس الشيت اللي بتوصل عليه
   إعلانات الوظائف، مش نظام جديد. */
const QFORM_URL = 'https://script.google.com/macros/s/AKfycbw3fU9VHVd9YzD7nPCxQSh5SZqvLqXXOEkNzSjlmUiDmdhr5C62ba9LsJzamLESYcUy/exec';
const QFORM_T = 'qf-2026-9c41d7b2';
function qformSend(form, fields) {
  return fetch(QFORM_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ t: QFORM_T, site: 'jobs-site', form: form, fields: fields })
  }).then(function (r) {
    if (!r.ok) return false;
    return r.json().then(function (j) { return !!(j && j.ok); }, function () { return true; });
  }).catch(function () { return false; });
}

const P = {
  ar: {
    title: 'الحرفيون — مهن مهارية وحرفية ودليل حرفيين',
    nav: 'الحرفيون',
    back_dir: 'رجوع للدليل',
    back: 'رجوع للوظائف',
    h1: 'الحرفيون — مهن مهارية وحرفية',
    intro: 'سباك، كهربائي، عامل نظافة، نجار، أو أي عامل خدمة: هنا يعرض كل واحد خدماته وسعره وطريقة الوصول إليه، وأنت تختار وتتواصل معه مباشرة. الموقع لا ينسّق ولا يستلم أي مبلغ.',
    sample_banner: 'كل الملفات المعروضة الآن أمثلة توضيحية: لا أسماء حقيقية ولا أرقام ولا مواقع. تستبدل بملفات حقيقية بعد المراجعة.',
    filter_trade: 'الخدمة',
    filter_city: 'المدينة',
    all: 'الكل',
    search: 'ابحث في الخدمات أو المدن',
    count: (n, t) => `${n} من ${t} ملف`,
    none: 'لا يوجد ملف مطابق. جرّب خدمة أو مدينة أخرى.',
    per_hour: 'لكل ساعة',
    sample_badge: 'مثال',
    open: 'افتح الملف',
    services: 'الخدمات',
    name_label: 'الاسم',
    details_title: 'بيانات الملف',
    city_label: 'المدينة',
    area_label: 'الحي',
    name_sample: 'اسم صاحب الخدمة (مثال)',
    trade: 'الخدمة',
    city: 'المدينة أو الحي',
    price: 'السعر بالساعة',
    site: 'موقعه',
    contact: 'التواصل',
    contact_sample: '0100 000 0000 (رقم مثال)',
    no_site: 'لا يوجد',
    profile_note: 'هذا ملف مثال لعرض شكل الصفحة. لا يمثل شخصا حقيقيا، ولا يستخدم للتواصل.',
    profile_cta: 'اعرض خدمتك أنت',
    about_service: 'عن الخدمة',
    intro_line: (trade, area, city, services, price) => `${trade} يعمل في ${area}، ${city}. الخدمات المعلنة: ${services}. الأجر المعلن ${price} في الساعة.`,
    svc_title: 'الخدمات والسعر',
    svc_note: 'السعر المعلن أجر ساعة، وكل خدمة تحسب عليه. التفاصيل بينك وبين صاحب الخدمة.',
    avail_title: 'أوقات العمل',
    avail_unknown: 'أوقات العمل غير مذكورة في هذا الملف.',
    price_label: 'أجر الساعة',
    next_title: 'الخطوة التالية', browse_more: 'تصفح بقية الحرفيين',
    contact_note: 'في الملفات الحقيقية يظهر هنا رقم صاحب الخدمة وزر للاتصال به. هذا ملف مثال، والرقم المعروض مثال.',
    no_pay: 'لا يوجد دفع على هذه الصفحة: الاتفاق بينك وبين صاحب الخدمة مباشرة.',
    f_avail: 'أوقات العمل (اختياري)',
    register_title: 'سجّل خدمتك',
    register_lead: 'اكتب بياناتك وخدماتك وسعرك، ونراجع الطلب قبل النشر. النشر مجاني في الفترة الحالية، ولا نطلب دفعا على الصفحة.',
    f_name: 'اسمك',
    f_contact: 'رقم الهاتف أو واتساب',
    f_trade: 'الخدمة',
    f_city: 'المدينة والحي',
    f_services: 'خدماتك (حتى ثلاث خدمات، كل واحدة في سطر)',
    f_price: 'سعرك بالساعة', f_currency: 'العملة (اختياري)',
    f_site: 'موقعك إن وجد (اختياري)',
    f_note: 'أي تفاصيل أخرى',
    submit: 'أرسل الطلب',
    sending: 'جار الإرسال...',
    ok: 'وصلنا طلبك. نراجعه ونرد عليك قبل النشر.',
    fail: 'لم يصل الطلب. جرّب مرة أخرى، أو انسخ نص الطلب.',
    fail_link: 'انسخ نص الطلب',
    copied: 'تم النسخ',
    pick_trade: 'اختر خدمة',
    need: 'اكتب اسمك والصنعة والبلد والمدينة ونطاق شغلك (أو خدماتك).',
    rules: 'لا نعرض أرقاما أو أسماء لم نتحقق منها، ولا نعرض أسماء عملاء.',
    no_pay: 'لا يوجد دفع على الصفحة: الاتفاق بينك وبين صاحب الخدمة مباشرة.',
    email_subject: 'طلب نشر خدمة'
  },
  en: {
    title: 'Tradespeople — skilled trades and directory',
    nav: 'Tradespeople',
    back_dir: 'Back to the directory',
    back: 'Back to jobs',
    h1: 'Tradespeople — skilled trades',
    intro: 'A plumber, electrician, cleaner, carpenter or any service worker lists what they do, their rate and how to reach them. You pick and contact them directly. The site takes no cut and no payment.',
    sample_banner: 'Every profile here is a sample: no real names, numbers or websites. Real profiles replace them after review.',
    filter_trade: 'Service',
    filter_city: 'City',
    all: 'All',
    search: 'Search services or cities',
    count: (n, t) => `${n} of ${t} profiles`,
    none: 'No profile matches. Try another service or city.',
    per_hour: 'per hour',
    sample_badge: 'Sample',
    open: 'Open profile',
    services: 'Services',
    name_label: 'Name',
    details_title: 'Profile details',
    city_label: 'City',
    area_label: 'Area',
    name_sample: 'Provider name (sample)',
    trade: 'Service',
    city: 'City or area',
    price: 'Hourly rate',
    site: 'Website',
    contact: 'Contact',
    contact_sample: '0100 000 0000 (sample number)',
    no_site: 'None',
    profile_note: 'This is a sample profile showing the page layout. It is not a real person and must not be used for contact.',
    profile_cta: 'List your own service',
    register_title: 'List your service',
    register_lead: 'Write your details, services and rate, and we review the request before publishing. Listing is free at the moment, and nothing is charged on this page.',
    f_name: 'Your name',
    f_contact: 'Phone or WhatsApp',
    f_trade: 'Service',
    f_city: 'City and area',
    f_services: 'Your services (up to three, one per line)',
    f_price: 'Your hourly rate', f_currency: 'Currency (optional)',
    f_site: 'Your website, if any (optional)',
    f_note: 'Anything else',
    submit: 'Send the request',
    sending: 'Sending...',
    ok: 'We received your request. We review it and reply before publishing.',
    fail: 'The request did not go through. Try again, or copy the request text.',
    fail_link: 'Copy the request text',
    copied: 'Copied',
    pick_trade: 'Choose a service',
    need: 'Write your name, trade, country, city and where you work (or your services).',
    rules: 'We show no numbers or names we have not checked, and no client names.',
    no_pay: 'No payment on this page: you and the provider agree directly.',
    email_subject: 'Service listing request'
  }
};

Object.assign(P.ar, {
  trades_title: 'الصنعات',
  trades_lead: 'اختار صنعة وتشوف اللي بيعرضها، أو سجّل صنعتك إنت. كل صنعة ليها لينكها الخاص.',
  trade_count: (n) => (n === 1 ? 'حرفي واحد' : n + ' حرفي'),
  trade_empty: 'لا يوجد مسجل بعد',
  filter_country: 'البلد',
  f_country: 'البلد',
  f_area: 'المنطقة أو الحي (اختياري)',
  f_years: 'سنوات الخبرة',
  f_scope: 'نطاق عملك (المدن أو المناطق اللي بتشتغل فيها)',
  f_photo: 'لينك صورة من شغلك',
  photos_hint: 'ارفع صورك على درايف أو أي مكان عام والصق اللينك هنا (لحد ٣ صور). الصور بتراجع مع الطلب قبل النشر.',
  pick_country: 'اختر البلد',
  pick_city: 'اختر المدينة',
  sent_ok: 'وصلنا طلبك، واتحفظ في نفس مكان طلبات الوظائف. هنراجعه ونرد عليك قبل النشر، ولحد ساعتها ملفك ظاهر تحت كمسودة على جهازك بس.',
  sent_fail: 'الطلب ما لم يصل. أعد المحاولة، أو انسخ نص الطلب وأرسله إلينا.',
  see_draft: 'اعرض ملفك كما سيظهر',
  years_line: (n) => n + ' سنة خبرة',
  photos_line: (n) => (n === 1 ? 'صورة واحدة من الشغل' : n + ' صور من الشغل'),
  years_label: 'سنوات الخبرة',
  scope_label: 'نطاق العمل',
  photos_label: 'صور من الشغل',
  contact_hidden: 'يظهر التواصل بعد مراجعة الطلب.',
  draft_note: 'هذه مسودة على جهازك، وليست ملفا منشورا: لا يراها أحد غيرك، وتبقى في هذا المتصفح.',
  profile_real_note: 'روجع هذا الملف قبل النشر. والبيانات مكتوبة من صاحب العمل، والسعر والاتفاق بينك وبينه مباشرة.',
  trade_page_note: (t) => 'هذه صفحة صنعة ' + t + ': كل ما يعرض فيها في الدليل.',
  empty_title: 'الدليل فارغ حتى الآن',
  empty_body: 'لا يوجد حرفي مسجل هنا حتى الآن. لا أسماء ولا أسعار ولا أرقام على الصفحة، ولن نضع أمثلة مخترعة لملء المكان. سجّل خدمتك أدناه، وستظهر للناس بعد مراجعتها.',
  empty_cta: 'سجّل خدمتك',
  filter_area: 'المنطقة اللي محتاج فيها الخدمة',
  area_ph: 'اكتب الحي أو المنطقة (اختياري)',
  area_note: 'لما تكتب منطقتك، اللي بيشتغل فيها يظهر الأول.',
  drafts_title: 'مسودات محفوظة على جهازك',
  drafts_note: 'هذه ملفات كتبتها في هذا المتصفح، ومحفوظة على جهازك فقط، وغير منشورة للناس ولا يراها أحد غيرك.',
  draft_badge: 'مسودة على جهازك',
  draft_del: 'احذف',
  saved_local: 'لا يرسل التسجيل إلى خادم بعد: حفظت بياناتك على جهازك فقط، وظهرت أدناه كمسودة لترى شكل ملفك. زر النسخ يأخذ نسخة ترسلها بنفسك.',
  req_title: 'تحتاج من يعمل؟',
  req_lead: 'اكتب ما العمل الذي تحتاجه وأين، ويحفظ الطلب على جهازك ويظهر أدناه. وهو غير منشور للناس بعد.',
  req_need: 'العمل الذي تحتاجه',
  req_when: 'متى (اختياري)',
  req_submit: 'احفظ الطلب',
  req_list_title: 'طلبات محفوظة على جهازك',
  req_none: 'لا طلبات محفوظة.',
  req_saved: 'حفظ الطلب على جهازك.',
  local_only: 'على جهازك بس'
});
Object.assign(P.en, {
  trades_title: 'Trades',
  trades_lead: 'Pick a trade to see who lists it, or list your own. Every trade has its own link.',
  trade_count: (n) => (n === 1 ? '1 tradesperson' : n + ' tradespeople'),
  trade_empty: 'Nobody listed yet',
  filter_country: 'Country',
  f_country: 'Country',
  f_area: 'Area or neighbourhood (optional)',
  f_years: 'Years of experience',
  f_scope: 'Where you work (cities or areas)',
  f_photo: 'Link to a photo of your work',
  photos_hint: 'Upload your photos to Drive or any public place and paste the link here (up to 3). Photos are reviewed with the request before publishing.',
  pick_country: 'Choose the country',
  pick_city: 'Choose the city',
  sent_ok: 'We received your request, and it is saved in the same place as job posts. We review it and reply before publishing; until then your profile shows below as a draft on your device only.',
  sent_fail: 'The request did not go through. Try again, or copy the text and send it to us.',
  see_draft: 'See how your profile looks',
  years_line: (n) => n + ' years of experience',
  photos_line: (n) => (n === 1 ? '1 work photo' : n + ' work photos'),
  years_label: 'Years of experience',
  scope_label: 'Where they work',
  photos_label: 'Work photos',
  contact_hidden: 'Contact details appear once the request is reviewed.',
  draft_note: 'This is a draft on your device, not a published profile: nobody else sees it, and it stays in this browser.',
  profile_real_note: 'This profile was reviewed before publishing. The details come from the tradesperson, and the price and the agreement are between you and them.',
  trade_page_note: (t) => 'This is the ' + t + ' page: everyone listing that trade in the directory.',
  empty_title: 'The directory is empty',
  empty_body: 'No tradesperson is listed here yet. There are no names, rates or numbers on this page, and we will not fill the space with invented examples. List your service below and it appears once we review it.',
  empty_cta: 'List your service',
  filter_area: 'The area you need the work in',
  area_ph: 'Type the neighbourhood or area (optional)',
  area_note: 'When you type your area, people who work there show first.',
  drafts_title: 'Drafts saved on your device',
  drafts_note: 'These are profiles you typed in this browser. They are saved on your device only, not published, and nobody else sees them.',
  draft_badge: 'Draft on your device',
  draft_del: 'Delete',
  saved_local: 'This is not sent to a server yet: your details were saved on your device only and shown below as a draft so you can see how your card looks. The copy button gives you the text to send yourself.',
  req_title: 'Need someone to do the work?',
  req_lead: 'Write what you need done and where. The request is saved on your device and listed below. It is not published yet.',
  req_need: 'The work you need',
  req_when: 'When (optional)',
  req_submit: 'Save the request',
  req_list_title: 'Requests saved on your device',
  req_none: 'No saved requests.',
  req_saved: 'The request was saved on your device.',
  local_only: 'on your device only'
});

/* نصوص صفحة الفريلانس: نفس القاموس، بس الكلمات تتغيّر. */
if (KIND === 'freelance') {
  Object.assign(P.ar, {
    title: 'الفريلانس — مستقلون بتصنيفاتهم | قطاف',
    nav: 'الفريلانس',
    h1: 'الفريلانس',
    intro: 'برمجة، تصميم، ترجمة، كتابة، تسويق، مونتاج: كل مستقل يعرض تصنيفه وكفاءاته وسعره وطريقة الوصول إليه، وأنت تختار وتتواصل معه مباشرة. الموقع لا ينسّق ولا يستلم أي مبلغ.',
    trades_title: 'التصنيفات',
    filter_trade: 'التصنيف',
    search: 'ابحث في التصنيفات أو المدن',
    trades_lead: 'اختار تصنيف وتشوف اللي بيعرضه، أو سجّل كفاءاتك إنت.',
    trade_count: (n) => (n === 1 ? 'مستقل واحد' : n + ' مستقل'),
    trade_empty: 'لا يوجد مسجل بعد',
    register_title: 'سجّل كفريلانسر',
    register_lead: 'اكتب تصنيفك وكفاءاتك وسعرك، ونراجع الطلب قبل النشر. النشر مجاني في الفترة الحالية، ولا نطلب دفعا على الصفحة.',
    f_trade: 'تصنيفك',
    f_services: 'كفاءاتك (حتى ثلاث، كل واحدة في سطر)',
    empty_title: 'صفحة الفريلانس فارغة حتى الآن',
    empty_body: 'مفيش فريلانسر مسجّل هنا لسه. مفيش أسماء ولا أسعار مخترعة على الصفحة. سجّل كفاءاتك تحت، وتظهر للناس بعد مراجعتها.',
    empty_cta: 'سجّل كفريلانسر',
    req_title: 'محتاج فريلانسر يعمل شغل؟',
    email_subject: 'طلب نشر فريلانسر'
  });
  Object.assign(P.en, {
    title: 'Freelance — independents by category | Qataf',
    nav: 'Freelance',
    h1: 'Freelance',
    intro: 'Development, design, translation, writing, marketing, video: every independent lists their category, skills and rate, and you contact them directly. The site takes no cut and no payment.',
    trades_title: 'Categories',
    filter_trade: 'Category',
    search: 'Search categories or cities',
    trades_lead: 'Pick a category to see who lists it, or list your own skills.',
    register_title: 'List yourself as a freelancer',
    register_lead: 'Write your category, skills and rate; we review before publishing. Listing is free for now and there is no payment on this page.',
    f_trade: 'Your category',
    empty_title: 'The freelance page is empty so far',
    empty_body: 'No freelancer is listed yet. There are no invented names or rates on this page. List your skills below and it appears once we review it.',
    empty_cta: 'List yourself as a freelancer',
    req_title: 'Need a freelancer?',
    email_subject: 'Freelancer listing request'
  });
}

const pt = (k, ...a) => {
  const v = (P[LANG] || P.ar)[k];
  return typeof v === 'function' ? v(...a) : (v == null ? k : v);
};
const el2 = (id) => document.getElementById(id);
const mk = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
const tradeOf = (id) => TRADES.find((t) => t.id === id) || null;
const cityOf = (id) => CITIES.find((c) => c.id === id) || null;
const nameOf = (item) => (item ? (item[LANG] || item.ar) : '');
const money = (n, currency) => [new Intl.NumberFormat('en-US').format(n), currency].filter(Boolean).join(' ');

const countryOf = (id) => COUNTRIES.find((c) => c.id === id) || null;

let pstate = { trade: 'all', country: 'all', city: 'all', q: '', area: '' };
try {
  const usp = new URLSearchParams(location.search);
  if (usp.get('trade') && TRADES.some((t) => t.id === usp.get('trade'))) pstate.trade = usp.get('trade');
  if (usp.get('country') && COUNTRIES.some((c) => c.id === usp.get('country'))) pstate.country = usp.get('country');
  if (usp.get('city') && CITIES.some((c) => c.id === usp.get('city'))) pstate.city = usp.get('city');
} catch (e) {}

/* مسودات المتصفح: ملف الحرفي وطلبات الشغل بتتحفظ على جهاز الزائر بس،
   لحد ما يبقى في سيرفر بيستقبل التسجيلات. مفيش بيانات مخترعة بتتحط هنا. */
const LS_DRAFTS = KIND === 'freelance' ? 'freelance-drafts' : 'hiraf-drafts';
const LS_REQS = 'hiraf-requests';
function lsRead(k){ try { return JSON.parse(localStorage.getItem(k) || '[]'); } catch(e){ return []; } }
function lsWrite(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }
function allProviders(){ return PROVIDERS.concat(lsRead(LS_DRAFTS).map(x => Object.assign({ local: true }, x))); }


/* علامة التوثيق للحرفي: تمنح يدويا فقط بعد التحقق من رقمه أو من شغله.
   لا يستطيع الزائر منحها لنفسه: تكتب في بيانات الدليل (providers-data.js) من فريق الموقع. */
function verifiedMark(p, small) {
  if (!p || !p.verified || !p.verified.at) return null;
  const b = mk('span', 'mark verified' + (small ? ' small' : ''));
  const why = LANG === 'en'
    ? 'Checked by the site team on ' + p.verified.at + ': ' + (p.verified.method === 'phone' ? 'the number was called' : 'the work was seen') + '. This mark is set by the team, never by the visitor.'
    : 'اتأكدنا منه بنفسنا بتاريخ ' + p.verified.at + ': ' + (p.verified.method === 'phone' ? 'اتصلنا بالرقم' : 'شوفنا الشغل') + '. العلامة يضعها فريق الموقع، لا الزائر.';
  b.innerHTML = (window.VERIFIED_ICON || '') + (small ? '' : '<span class="mark-word">' + (LANG === 'en' ? 'Verified' : 'موثوق') + '</span>');
  b.title = why;
  b.setAttribute('role', 'img');
  b.setAttribute('aria-label', why);
  return b;
}

function tradeCount(id) { return PROVIDERS.filter((x) => x.trade === id).length; }

function renderList(root) {
  root.textContent = '';
  const bb = document.getElementById('back-btn');
  if (bb) bb.textContent = pt('back');
  const bn = document.querySelector('.topbar .brand span[data-i18n]');
  if (bn) bn.textContent = LANG === 'en' ? 'Jobs' : 'الوظائف';

  const head = mk('header', 'head');
  head.appendChild(mk('h1', '', pt('h1')));
  head.appendChild(mk('p', 'intro', pt('intro')));
  root.appendChild(head);

  /* الصنعات: كل صنعة ليها لينكها وفلترها */
  const tSec = mk('section', 'block');
  tSec.appendChild(mk('h2', 'block-label', pt('trades_title')));
  tSec.appendChild(mk('p', 'note', pt('trades_lead')));
  const tgrid = mk('div', 'trade-grid');
  for (const t of TRADES) {
    const a = mk('a', 'trade-tile' + (pstate.trade === t.id ? ' on' : ''));
    a.href = 'providers.html?trade=' + encodeURIComponent(t.id);
    a.appendChild(mk('b', '', t[LANG] || t.ar));
    const n = tradeCount(t.id);
    a.appendChild(mk('span', '', n ? pt('trade_count', n) : pt('trade_empty')));
    tgrid.appendChild(a);
  }
  tSec.appendChild(tgrid);
  root.appendChild(tSec);

  if (!allProviders().length) {
    const box = mk('div', 'prov-panel');
    box.style.margin = '0 0 18px';
    box.appendChild(mk('h2', '', pt('empty_title')));
    box.appendChild(mk('p', '', pt('empty_body')));
    const cta = mk('a', 'btn accent', pt('empty_cta'));
    cta.href = '#register';
    box.appendChild(cta);
    root.appendChild(box);
  }

  const filters = mk('section', 'block');
  const panel = mk('div', 'prov-panel');

  const tradeWrap = mk('div', 'filter');
  tradeWrap.appendChild(mk('span', 'filter-label', pt('filter_trade')));
  const tradeChips = mk('div', 'chips');
  const tradeBtn = (id, label) => {
    const b = mk('button', 'btn chip' + (pstate.trade === id ? ' selected' : ''), label);
    b.type = 'button';
    b.addEventListener('click', () => { pstate.trade = id; render(); });
    return b;
  };
  tradeChips.appendChild(tradeBtn('all', pt('all')));
  for (const t of TRADES) tradeChips.appendChild(tradeBtn(t.id, t[LANG] || t.ar));
  tradeWrap.appendChild(tradeChips);
  filters.appendChild(tradeWrap);

  /* البلد والمدينة: المدينة بتتغير حسب البلد المختار */
  const locRow = mk('div', 'loc-row');
  const countryWrap = mk('label', 'field');
  countryWrap.appendChild(mk('span', '', pt('filter_country')));
  const countrySel = mk('select');
  countrySel.appendChild(new Option(pt('all'), 'all'));
  for (const c of COUNTRIES) countrySel.appendChild(new Option(c[LANG] || c.ar, c.id));
  countrySel.value = pstate.country;
  countrySel.addEventListener('change', () => {
    pstate.country = countrySel.value;
    const cc = CITIES.find((x) => x.id === pstate.city);
    if (cc && pstate.country !== 'all' && cc.country !== pstate.country) pstate.city = 'all';
    render();
  });
  countryWrap.appendChild(countrySel);
  locRow.appendChild(countryWrap);

  const cityWrap = mk('label', 'field');
  cityWrap.appendChild(mk('span', '', pt('filter_city')));
  const citySel = mk('select');
  citySel.appendChild(new Option(pt('all'), 'all'));
  for (const c of CITIES.filter((x) => pstate.country === 'all' || x.country === pstate.country)) {
    citySel.appendChild(new Option(c[LANG] || c.ar, c.id));
  }
  citySel.value = pstate.city;
  citySel.addEventListener('change', () => { pstate.city = citySel.value; drawGrid(); });
  cityWrap.appendChild(citySel);
  locRow.appendChild(cityWrap);

  const areaWrap = mk('label', 'field');
  areaWrap.appendChild(mk('span', '', pt('filter_area')));
  const areaIn = mk('input');
  areaIn.type = 'text';
  areaIn.dir = 'auto';
  areaIn.placeholder = pt('area_ph');
  areaIn.value = pstate.area;
  areaIn.addEventListener('input', () => { pstate.area = areaIn.value; drawGrid(); });
  areaWrap.appendChild(areaIn);
  locRow.appendChild(areaWrap);
  panel.appendChild(locRow);

  const search = mk('label', 'search');
  search.appendChild(mk('span', '', pt('search')));
  const q = mk('input');
  q.type = 'search';
  q.value = pstate.q;
  q.autocomplete = 'off';
  q.addEventListener('input', () => { pstate.q = q.value; drawGrid(); });
  search.appendChild(q);
  panel.appendChild(search);
  panel.appendChild(mk('p', 'note', pt('area_note')));
  filters.appendChild(panel);
  root.appendChild(filters);

  const results = mk('section', 'block');
  if (lsRead(LS_DRAFTS).length) {
    results.appendChild(mk('h2', '', pt('drafts_title')));
    results.appendChild(mk('p', 'note', pt('drafts_note')));
  }
  const count = mk('p', 'count');
  const grid = mk('div', 'prov-grid');
  results.append(count, grid);
  root.appendChild(results);

  function matches(p) {
    if (pstate.trade !== 'all' && p.trade !== pstate.trade) return false;
    if (pstate.country !== 'all' && p.country !== pstate.country) return false;
    if (pstate.city !== 'all' && p.city !== pstate.city) return false;
    const t = pstate.q.trim().toLowerCase();
    if (!t) return true;
    const svcs = (p.services && (p.services[LANG] || p.services.ar)) || [];
    const hay = [p.name, nameOf(tradeOf(p.trade)), nameOf(countryOf(p.country)), nameOf(cityOf(p.city)), nameOf(p.area), nameOf(p.scope)]
      .concat(svcs).join(' ').toLowerCase();
    return hay.indexOf(t) >= 0;
  }

  function areaScore(p) {
    const want = pstate.area.trim().toLowerCase();
    if (!want) return 0;
    const a = nameOf(p.area).toLowerCase();
    if (a && (a.indexOf(want) >= 0 || want.indexOf(a) >= 0)) return 2;
    if (pstate.city !== 'all' && p.city === pstate.city) return 1;
    return 0;
  }

  function drawGrid() {
    grid.textContent = '';
    const all = allProviders();
    const list = all.filter(matches).sort((a, b) => areaScore(b) - areaScore(a));
    count.textContent = all.length ? pt('count', list.length, all.length) : '';
    if (!all.length) return;
    if (!list.length) { grid.appendChild(mk('p', 'rev-none', pt('none'))); return; }
    for (const p of list) {
      const card = mk('article', 'prov-card');
      const top = mk('div', 'prov-top');
      const badge = p.local ? pt('draft_badge') : (p.sample ? pt('sample_badge') : '');
      if (badge) top.appendChild(mk('span', 'prov-badge', badge));
      const h3 = mk('h3', '', p.name || nameOf(tradeOf(p.trade)));
      top.appendChild(h3);
      const vm = verifiedMark(p, true);
      if (vm) top.appendChild(vm);
      card.appendChild(top);
      const bits = [nameOf(tradeOf(p.trade)), nameOf(countryOf(p.country)), nameOf(cityOf(p.city)), nameOf(p.area)].filter(Boolean);
      if (bits.length) card.appendChild(mk('p', 'prov-meta', bits.join(' · ')));
      if (p.years) card.appendChild(mk('p', 'prov-meta', pt('years_line', p.years)));
      const chips = mk('div', 'chips');
      const svcs = ((p.services && (p.services[LANG] || p.services.ar)) || []).slice(0, 4);
      for (const sv of svcs) chips.appendChild(mk('span', 'chip', sv));
      if (svcs.length) card.appendChild(chips);
      if (p.photos && p.photos.length) card.appendChild(mk('p', 'prov-meta', pt('photos_line', p.photos.length)));
      if (p.price) card.appendChild(mk('p', 'prov-price', money(p.price, p.currency) + ' ' + pt('per_hour')));
      if (p.local) {
        const del = mk('button', 'btn line', pt('draft_del'));
        del.type = 'button';
        del.addEventListener('click', () => {
          lsWrite(LS_DRAFTS, lsRead(LS_DRAFTS).filter((x) => x.id !== p.id));
          render();
        });
        card.appendChild(del);
      } else {
        const link = mk('a', 'btn line', pt('open'));
        link.href = 'provider.html?id=' + encodeURIComponent(p.id);
        card.appendChild(link);
      }
      grid.appendChild(card);
    }
  }
  drawGrid();

  root.appendChild(registerBlock());
  root.appendChild(requestsBlock());
}


/* طلبات الشغل: ناس محتاجة حد يشتغل. بتتحفظ على جهازهم وبس، ومفيش نشر تلقائي. */
function requestsBlock() {
  const section = mk('section', 'block');
  section.id = 'requests';
  const card = mk('div', 'req-card');
  card.appendChild(mk('h2', '', pt('req_title')));
  card.appendChild(mk('p', 'lead', pt('req_lead')));

  const form = mk('form', 'prov-form');
  form.noValidate = true;
  const field = (label, node) => { const f = mk('label', 'field'); f.appendChild(mk('span', '', label)); f.appendChild(node); return f; };
  const grid = mk('div', 'grid2');
  const trade = mk('select'); trade.name = 'trade';
  trade.appendChild(new Option(pt('pick_trade'), ''));
  for (const t of TRADES) trade.appendChild(new Option(t[LANG] || t.ar, t[LANG] || t.ar));
  const where = mk('input'); where.name = 'where'; where.dir = 'auto'; where.required = true;
  grid.append(field(pt('f_trade'), trade), field(pt('filter_area'), where));
  form.appendChild(grid);

  const need = mk('textarea'); need.name = 'need'; need.rows = 3; need.dir = 'auto'; need.required = true;
  form.appendChild(field(pt('req_need'), need));

  const when = mk('input'); when.name = 'when'; when.dir = 'auto';
  form.appendChild(field(pt('req_when'), when));

  const msg = mk('p', 'msg err'); msg.hidden = true; form.appendChild(msg);
  const actions = mk('div', 'actions');
  const send = mk('button', 'btn accent', pt('req_submit')); send.type = 'submit';
  actions.appendChild(send); form.appendChild(actions);
  form.appendChild(mk('p', 'note', pt('no_pay')));

  const list = mk('div', 'prov-grid');
  const drawReqs = () => {
    list.textContent = '';
    const rows = lsRead(LS_REQS);
    if (!rows.length) { list.appendChild(mk('p', 'rev-none', pt('req_none'))); return; }
    for (const r of rows) {
      const c = mk('article', 'prov-card');
      const top = mk('div', 'prov-top');
      top.appendChild(mk('span', 'prov-badge', pt('local_only')));
      top.appendChild(mk('h3', '', r.trade || pt('req_title')));
      c.appendChild(top);
      if (r.where) c.appendChild(mk('p', 'prov-meta', r.where));
      c.appendChild(mk('p', '', r.need));
      if (r.when) c.appendChild(mk('p', 'prov-meta', r.when));
      const del = mk('button', 'btn line', pt('draft_del')); del.type = 'button';
      del.addEventListener('click', () => { lsWrite(LS_REQS, lsRead(LS_REQS).filter((x) => x.id !== r.id)); drawReqs(); });
      c.appendChild(del);
      list.appendChild(c);
    }
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!where.value.trim() || !need.value.trim()) { msg.hidden = false; msg.textContent = pt('need'); return; }
    msg.hidden = false; msg.className = 'msg ok'; msg.textContent = pt('req_saved');
    const rows = lsRead(LS_REQS);
    rows.push({ id: 'r' + Date.now(), trade: trade.value, where: where.value.trim(), need: need.value.trim(), when: when.value.trim() });
    lsWrite(LS_REQS, rows);
    need.value = ''; when.value = '';
    drawReqs();
  });

  card.appendChild(form);
  card.appendChild(mk('h3', '', pt('req_list_title')));
  card.appendChild(list);
  drawReqs();
  section.appendChild(card);
  return section;
}

function registerBlock() {
  const section = mk('section', 'block');
  section.id = 'register';
  const card = mk('div', 'req-card');
  card.appendChild(mk('h2', '', pt('register_title')));
  card.appendChild(mk('p', 'lead', pt('register_lead')));

  const form = mk('form', 'prov-form');
  form.noValidate = true;
  const field = (label, node) => { const f = mk('label', 'field'); f.appendChild(mk('span', '', label)); f.appendChild(node); return f; };

  const gridA = mk('div', 'grid2');
  const name = mk('input'); name.name = 'name'; name.autocomplete = 'name'; name.dir = 'auto';
  const contact = mk('input'); contact.name = 'contact'; contact.dir = 'ltr'; contact.placeholder = 'واتساب / هاتف (اختياري)';
  gridA.append(field(pt('f_name'), name), field(pt('f_contact'), contact));
  form.appendChild(gridA);

  const gridB = mk('div', 'grid2');
  const trade = mk('select'); trade.name = 'trade';
  trade.appendChild(new Option(pt('pick_trade'), ''));
  for (const t of TRADES) trade.appendChild(new Option(t[LANG] || t.ar, t.id));
  const years = mk('input'); years.name = 'years'; years.type = 'number'; years.min = '0'; years.max = '60'; years.inputMode = 'numeric';
  gridB.append(field(pt('f_trade'), trade), field(pt('f_years'), years));
  form.appendChild(gridB);

  const gridC = mk('div', 'grid2');
  const country = mk('select'); country.name = 'country';
  country.appendChild(new Option(pt('pick_country'), ''));
  for (const c of COUNTRIES) country.appendChild(new Option(c[LANG] || c.ar, c.id));
  const city = mk('select'); city.name = 'city';
  const fillCities = () => {
    const keep = city.value;
    city.textContent = '';
    city.appendChild(new Option(pt('pick_city'), ''));
    for (const c of CITIES.filter((x) => !country.value || x.country === country.value)) city.appendChild(new Option(c[LANG] || c.ar, c.id));
    if (keep) city.value = keep;
  };
  fillCities();
  country.addEventListener('change', fillCities);
  gridC.append(field(pt('f_country'), country), field(pt('f_city'), city));
  form.appendChild(gridC);

  const area = mk('input'); area.name = 'area'; area.dir = 'auto'; area.placeholder = pt('area_ph');
  form.appendChild(field(pt('f_area'), area));

  const scope = mk('textarea'); scope.name = 'scope'; scope.rows = 2; scope.dir = 'auto';
  form.appendChild(field(pt('f_scope'), scope));

  const services = mk('textarea'); services.name = 'services'; services.rows = 3; services.dir = 'auto';
  form.appendChild(field(pt('f_services'), services));

  const gridD = mk('div', 'grid2');
  const price = mk('input'); price.name = 'price'; price.type = 'number'; price.min = '0'; price.inputMode = 'numeric';
  const currency = mk('select'); currency.name = 'currency';
  currency.appendChild(new Option('', ''));
  for (const code of ['EGP','SAR','AED','KWD','QAR','BHD','OMR','JOD','USD','EUR','GBP','CAD','AUD','TRY','MAD','TND','DZD','LYD','SDG','IQD']) currency.appendChild(new Option(code, code));
  gridD.append(field(pt('f_price'), price), field(pt('f_currency'), currency));
  form.appendChild(gridD);

  const photoInputs = [];
  const phWrap = mk('div', 'grid2');
  for (let i = 0; i < 3; i++) {
    const pi = mk('input'); pi.type = 'url'; pi.dir = 'ltr'; pi.placeholder = 'https://...';
    photoInputs.push(pi);
    phWrap.appendChild(field(pt('f_photo') + ' ' + (i + 1), pi));
  }
  form.appendChild(phWrap);
  form.appendChild(mk('p', 'note', pt('photos_hint')));

  const avail = mk('input'); avail.name = 'avail'; avail.dir = 'auto';
  form.appendChild(field(pt('f_avail'), avail));

  const note = mk('textarea'); note.name = 'note'; note.rows = 2; note.dir = 'auto';
  form.appendChild(field(pt('f_note'), note));

  const msg = mk('p', 'msg err');
  msg.hidden = true;
  form.appendChild(msg);

  const actions = mk('div', 'actions');
  const send = mk('button', 'btn accent', pt('submit'));
  send.type = 'submit';
  actions.appendChild(send);
  form.appendChild(actions);

  form.appendChild(mk('p', 'note', pt('rules')));
  form.appendChild(mk('p', 'note', pt('no_pay')));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const tradeId = trade.value;
    const cityId = city.value;
    const tObj = TRADES.find((t) => t.id === tradeId) || null;
    const cObj = COUNTRIES.find((c) => c.id === country.value) || null;
    const ctObj = CITIES.find((c) => c.id === cityId) || null;
    if (!name.value.trim() || !tradeId || !country.value || !cityId || !(scope.value.trim() || services.value.trim())) {
      msg.hidden = false; msg.className = 'msg err'; msg.textContent = pt('need'); return;
    }
    msg.hidden = true;
    send.disabled = true;
    const label = send.textContent;
    send.textContent = pt('sending');
    const photos = photoInputs.map((x) => x.value.trim()).filter(Boolean);
    const payload = {
      'الاسم': name.value.trim(),
      [KIND === 'freelance' ? 'التصنيف' : 'الصنعة']: tObj ? (tObj.ar) : tradeId,
      'البلد': cObj ? cObj.ar : country.value,
      'المدينة': ctObj ? ctObj.ar : cityId,
      'المنطقة': area.value.trim(),
      'سنوات الخبرة': years.value.trim(),
      'نطاق العمل': scope.value.trim(),
      'الخدمات': services.value.trim(),
      'السعر بالساعة': price.value.trim(),
      'العملة': currency.value,
      'التواصل': contact.value.trim(),
      'أوقات العمل': avail.value.trim(),
      'صور من الشغل': photos.join(' | '),
      'ملاحظات': note.value.trim()
    };
    const ok = await qformSend(KIND === 'freelance' ? 'تسجيل فريلانسر' : 'تسجيل حرفي', payload);
    send.disabled = false;
    send.textContent = label;
    const svcLines = services.value.split('\n').map((x) => x.trim()).filter(Boolean);
    const draft = {
      id: 'd' + Date.now(),
      name: name.value.trim(),
      trade: tradeId,
      country: country.value,
      city: cityId,
      area: { ar: area.value.trim(), en: area.value.trim() },
      years: Number(years.value) || 0,
      scope: { ar: scope.value.trim(), en: scope.value.trim() },
      price: price.value.trim() ? Number(price.value) : 0,
      currency: currency.value,
      services: { ar: svcLines, en: svcLines },
      photos: photos,
      contact: contact.value.trim(),
      avail: { ar: avail.value.trim(), en: avail.value.trim() }
    };
    const list = lsRead(LS_DRAFTS);
    list.push(draft);
    lsWrite(LS_DRAFTS, list);

    form.textContent = '';
    const done = mk('p', 'msg ' + (ok ? 'ok' : 'err'), ok ? pt('sent_ok') : pt('sent_fail'));
    form.appendChild(done);
    if (!ok) {
      const copy = mk('button', '', pt('fail_link'));
      copy.type = 'button';
      copy.addEventListener('click', async () => {
        const text = Object.keys(payload).filter((k) => payload[k]).map((k) => k + ': ' + payload[k]).join('\n');
        try { await navigator.clipboard.writeText(text); copy.textContent = pt('copied'); } catch (err) { copy.textContent = pt('fail_link'); }
      });
      form.appendChild(copy);
    }
    const see = mk('a', 'btn line', pt('see_draft'));
    see.href = 'provider.html?id=' + encodeURIComponent(draft.id);
    form.appendChild(see);
  });

  card.appendChild(form);
  section.appendChild(card);
  return section;
}

function renderProfile(root, id) {
  root.textContent = '';
  const pub = PROVIDERS.find((x) => x.id === id) || null;
  const draftP = pub ? null : (lsRead(LS_DRAFTS).find((x) => x.id === id) || null);
  const p = pub || draftP;
  const isDraft = !!draftP;

  const head = mk('header', 'head');
  const h1 = mk('h1', '', p ? `${nameOf(tradeOf(p.trade))} — ${nameOf(p.area)}` : pt('h1'));
  if (p) {
    const vm = verifiedMark(p);
    if (vm) h1.appendChild(document.createTextNode(' ')), h1.appendChild(vm);
  }
  head.appendChild(h1);
  if (p) {
    const hbits = [nameOf(tradeOf(p.trade)), nameOf(countryOf(p.country)), nameOf(cityOf(p.city)), nameOf(p.area)].filter(Boolean);
    head.appendChild(mk('p', 'count', hbits.join(' · ')));
  }
  root.appendChild(head);

  if (!p) {
    const box = mk('div', 'callout warn');
    box.appendChild(mk('p', '', pt('none')));
    const back = mk('a', 'btn line', pt('back_dir'));
    back.href = 'providers.html';
    box.appendChild(back);
    root.appendChild(box);
    return;
  }

  if (p.sample) root.appendChild(mk('p', 'callout warn', pt('profile_note')));
  else if (isDraft) root.appendChild(mk('p', 'callout warn', pt('draft_note')));
  else root.appendChild(mk('p', 'note', pt('profile_real_note')));

  const hero = mk('div', 'prov-hero');
  const main = mk('div', 'prov-hero-main');
  const heroBadge = isDraft ? pt('draft_badge') : (p.sample ? pt('sample_badge') : '');
  if (heroBadge) main.appendChild(mk('span', 'prov-badge', heroBadge));
  main.appendChild(mk('h2', '', p.name || nameOf(tradeOf(p.trade))));
  const hbits2 = [nameOf(tradeOf(p.trade)), nameOf(cityOf(p.city)), nameOf(p.area)].filter(Boolean);
  main.appendChild(mk('p', 'prov-meta', hbits2.join(' · ')));
  if (p.years) main.appendChild(mk('p', 'prov-meta', pt('years_line', p.years)));
  const side = mk('div', 'prov-hero-side');
  const price = mk('div', 'prov-price-big');
  price.appendChild(mk('strong', '', money(p.price, p.currency)));
  price.appendChild(mk('span', '', pt('per_hour')));
  side.appendChild(price);
  const cta = mk('a', 'btn accent', pt('profile_cta'));
  cta.href = 'providers.html#register';
  side.appendChild(cta);
  hero.append(main, side);
  root.appendChild(hero);

  /* الأفاتار والمعرض: كل ما يختاره الزائر يبقى في متصفحه على جهازه فقط.
     لا يرفع لأي مكان ولا يظهر لأي زائر آخر، فهو معاينة لملفه لا ملف منشور. */
  const ICONS = {
    wrench: 'M14.7 6.3a4 4 0 0 0 5 5l-9.4 9.4a2 2 0 0 1-2.8 0l-2.2-2.2a2 2 0 0 1 0-2.8z',
    bolt: 'M13 2 4 14h6l-1 8 9-12h-6z',
    broom: 'M4 20l7-7M9 9l6 6M14 4l6 6-4 4-6-6z',
    saw: 'M3 17l14-14 4 4-14 14zM7 13l4 4',
    roller: 'M4 4h12v4H4zM16 6h4v6h-8v3M12 15v5',
    snow: 'M12 2v20M4 7l16 10M20 7L4 17',
    truck: 'M2 7h11v8H2zM13 10h5l3 3v2h-8zM6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4M17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4',
    hat: 'M3 17h18M6 17a6 6 0 0 1 12 0M10 11V7h4v4'
  };
  function iconSvg(name, size) {
    const d = ICONS[name] || ICONS.wrench;
    const s = size || 24;
    return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>';
  }
  const PROF_KEY = 'jobs:provider:' + p.id;
  let local = {};
  try { local = JSON.parse(localStorage.getItem(PROF_KEY) || '{}') || {}; } catch (e) {}
  const saveLocal = () => { try { localStorage.setItem(PROF_KEY, JSON.stringify(local)); } catch (e) {} };

  if (!p || p.sample || isDraft) {
  const pv = mk('section', 'block pv-block');
  pv.appendChild(mk('h2', 'block-label', LANG === 'en' ? 'Your profile preview' : 'معاينة ملفك'));
  pv.appendChild(mk('p', 'pv-note', LANG === 'en'
    ? 'What you pick here is stored in this browser on your device only. Nothing is uploaded and nobody else sees it: this is a preview of your profile, not a published one.'
    : 'ما تختاره هنا يحفظ في المتصفح على جهازك فقط. لا يرفع شيء ولا يراه أحد غيرك: هذه معاينة لملفك، وليست ملفا منشورا.'));

  const avWrap = mk('div', 'pv-avrow');
  const av = mk('div', 'pv-avatar');
  function drawAvatar() {
    av.textContent = '';
    if (local.photo) {
      const im = document.createElement('img');
      im.src = local.photo; im.alt = '';
      av.appendChild(im);
    } else if (local.icon) {
      av.innerHTML = iconSvg(local.icon, 40);
    } else {
      av.classList.add('pv-default');
      av.textContent = (nameOf(tradeOf(p.trade)) || '•').slice(0, 1);
    }
  }
  drawAvatar();
  const avTools = mk('div', 'pv-avtools');
  const emojiRow = mk('div', 'pv-emojis');
  [['wrench', 'سباك'], ['bolt', 'كهربائي'], ['broom', 'نظافة'], ['saw', 'نجار'], ['roller', 'دهان'], ['snow', 'تكييف'], ['truck', 'نقل'], ['hat', 'عامل']].forEach((it) => {
    const b = mk('button', 'pv-emoji');
    b.type = 'button';
    b.innerHTML = iconSvg(it[0], 22);
    b.title = it[1];
    b.setAttribute('aria-label', (LANG === 'en' ? 'Avatar icon: ' : 'أيقونة الصورة: ') + it[1]);
    b.classList.toggle('on', local.icon === it[0]);
    b.addEventListener('click', () => {
      local.icon = it[0];
      delete local.photo;
      saveLocal();
      drawAvatar();
      emojiRow.querySelectorAll('.pv-emoji').forEach((x) => x.classList.remove('on'));
      b.classList.add('on');
    });
    emojiRow.appendChild(b);
  });
  const photoBtn = mk('label', 'btn chip pv-photobtn', LANG === 'en' ? 'Photo from device' : 'صورة من جهازك');
  const photoIn = document.createElement('input');
  photoIn.type = 'file'; photoIn.accept = 'image/*'; photoIn.className = 'pv-file';
  photoIn.addEventListener('change', () => {
    const f = photoIn.files && photoIn.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => { local.photo = String(r.result); delete local.emoji; saveLocal(); drawAvatar(); };
    r.readAsDataURL(f);
  });
  photoBtn.appendChild(photoIn);
  avTools.appendChild(emojiRow);
  avTools.appendChild(photoBtn);
  avWrap.append(av, avTools);
  pv.appendChild(avWrap);

  /* معرض الأعمال */
  pv.appendChild(mk('h2', 'block-label', LANG === 'en' ? 'Work gallery' : 'معرض شغلك'));
  pv.appendChild(mk('p', 'pv-note', LANG === 'en'
    ? 'Add up to six photos of your work with a one-line caption each. They stay in this browser.'
    : 'أضف حتى ست صور من عملك، وكل صورة بوصف في سطر. وتبقى في هذا المتصفح.'));
  if (!Array.isArray(local.gallery)) local.gallery = [];
  const gal = mk('div', 'pv-gallery');
  function drawGallery() {
    gal.textContent = '';
    local.gallery.forEach((it, i) => {
      const card = mk('figure', 'pv-shot');
      const im = document.createElement('img');
      im.src = it.src; im.alt = it.cap || '';
      card.appendChild(im);
      const cap = document.createElement('input');
      cap.type = 'text'; cap.className = 'pv-cap'; cap.value = it.cap || '';
      cap.placeholder = LANG === 'en' ? 'One line about this photo' : 'سطر واحد عن الصورة';
      cap.addEventListener('input', () => { local.gallery[i].cap = cap.value; saveLocal(); });
      card.appendChild(cap);
      const rm = mk('button', 'btn ghost chip pv-rm', LANG === 'en' ? 'Remove' : 'حذف');
      rm.type = 'button';
      rm.addEventListener('click', () => { local.gallery.splice(i, 1); saveLocal(); drawGallery(); });
      card.appendChild(rm);
      gal.appendChild(card);
    });
    if (!local.gallery.length) {
      gal.appendChild(mk('p', 'pv-empty', LANG === 'en' ? 'No photos yet.' : 'لا صور بعد.'));
    }
    addBtn.hidden = local.gallery.length >= 6;
  }
  const addBtn = mk('label', 'btn secondary pv-add', LANG === 'en' ? 'Add a work photo' : 'ضيف صورة من شغلك');
  const addIn = document.createElement('input');
  addIn.type = 'file'; addIn.accept = 'image/*'; addIn.className = 'pv-file';
  addIn.addEventListener('change', () => {
    const f = addIn.files && addIn.files[0];
    if (!f || local.gallery.length >= 6) return;
    const r = new FileReader();
    r.onload = () => { local.gallery.push({ src: String(r.result), cap: '' }); saveLocal(); drawGallery(); addIn.value = ''; };
    r.readAsDataURL(f);
  });
  addBtn.appendChild(addIn);
  pv.appendChild(gal);
  pv.appendChild(addBtn);
  drawGallery();
  root.appendChild(pv);
  }

  const svcArr = (p.services && (p.services[LANG] || p.services.ar)) || [];
  const svcNames = svcArr.join(LANG === 'en' ? ', ' : '، ');
  const body = mk('section', 'block prov-body');
  const mainCol = mk('div', 'prov-body-main');

  mainCol.appendChild(mk('h2', 'block-label', pt('about_service')));
  mainCol.appendChild(mk('p', 'prov-intro', pt('intro_line', nameOf(tradeOf(p.trade)), nameOf(p.area), nameOf(cityOf(p.city)), svcNames, money(p.price, p.currency))));

  mainCol.appendChild(mk('h2', 'block-label', pt('svc_title')));
  const svcList = mk('ul', 'prov-svc');
  for (const sv of svcArr) {
    const li = mk('li');
    li.appendChild(mk('span', 'svc-name', sv));
    li.appendChild(mk('span', 'svc-price', `${money(p.price, p.currency)} ${pt('per_hour')}`));
    svcList.appendChild(li);
  }
  mainCol.appendChild(svcList);
  mainCol.appendChild(mk('p', 'prov-small', pt('svc_note')));

  mainCol.appendChild(mk('h2', 'block-label', pt('avail_title')));
  mainCol.appendChild(mk('p', 'prov-avail', p.avail ? nameOf(p.avail) : pt('avail_unknown')));

  if (p.photos && p.photos.length) {
    mainCol.appendChild(mk('h2', 'block-label', pt('photos_label')));
    const gal2 = mk('div', 'prov-photos');
    for (const src of p.photos) {
      const im = document.createElement('img');
      im.src = src; im.alt = ''; im.loading = 'lazy';
      im.addEventListener('error', () => { im.remove(); });
      gal2.appendChild(im);
    }
    mainCol.appendChild(gal2);
  }
  mainCol.appendChild(mk('h2', 'block-label', pt('details_title')));
  const facts = mk('div', 'prov-facts');
  const fact = (k, v) => {
    const d = mk('div', 'pfact');
    d.appendChild(mk('span', 'pfact-k', k));
    d.appendChild(mk('span', 'pfact-v', v));
    facts.appendChild(d);
  };
  fact(pt('name_label'), p.name || pt('name_sample'));
  fact(pt('trade'), nameOf(tradeOf(p.trade)));
  fact(pt('filter_country'), nameOf(countryOf(p.country)) || pt('no_site'));
  fact(pt('city_label'), nameOf(cityOf(p.city)));
  if (nameOf(p.area)) fact(pt('area_label'), nameOf(p.area));
  if (p.years) fact(pt('years_label'), String(p.years));
  if (nameOf(p.scope)) fact(pt('scope_label'), nameOf(p.scope));
  if (p.price) fact(pt('price'), `${money(p.price, p.currency)} ${pt('per_hour')}`);
  if (p.site) fact(pt('site'), p.site);
  fact(pt('contact'), p.contact || pt('contact_hidden'));
  mainCol.appendChild(facts);

  const sideCol = mk('aside', 'prov-side');
  const ctaCard = mk('div', 'prov-cta-card');
  ctaCard.appendChild(mk('span', 'pfact-k', pt('contact')));
  const cnum = p.contact || '';
  ctaCard.appendChild(mk('strong', 'prov-contact-num', cnum || pt('contact_hidden')));
  if (cnum) {
    const digits = cnum.replace(/[^0-9]/g, '');
    if (digits.length >= 7) {
      const wa = mk('a', 'btn line', LANG === 'en' ? 'WhatsApp' : 'واتساب');
      wa.href = 'https://wa.me/' + digits;
      wa.target = '_blank';
      wa.rel = 'noopener';
      ctaCard.appendChild(wa);
    }
  }
  if (p.sample) ctaCard.appendChild(mk('p', 'prov-small', pt('contact_note')));
  ctaCard.appendChild(mk('span', 'pfact-k', pt('next_title')));
  const browse = mk('a', 'btn line', pt('browse_more'));
  browse.href = 'providers.html';
  ctaCard.appendChild(browse);
  sideCol.appendChild(ctaCard);

  body.append(mainCol, sideCol);
  root.appendChild(body);

  const actions = mk('div', 'prov-actions');
  const back = mk('a', 'btn ghost', pt('back_dir'));
  back.href = 'providers.html';
  actions.appendChild(back);
  root.appendChild(actions);
}

function render() {
  const root = el2('prov-root');
  if (!root) return;
  const page = document.body.dataset.page || 'list';
  if (page === 'provider') {
    const id = new URLSearchParams(location.search).get('id') || '';
    document.title = pt('title');
    renderProfile(root, id);
  } else {
    const tr = pstate.trade !== 'all' ? tradeOf(pstate.trade) : null;
    document.title = tr
      ? (LANG === 'en' ? tr.en + ' — trades directory' : tr.ar + ' — دليل الحرفيين')
      : pt('title');
    renderList(root);
  }
  const lb = el2('lang-btn');
  if (lb) { lb.textContent = LANG === 'en' ? 'عربي' : 'EN'; lb.lang = LANG === 'en' ? 'ar' : 'en'; }
  const back = el2('back-btn');
  if (back) back.textContent = pt('back');
  const foot = el2('prov-foot');
  if (foot) foot.textContent = pt('no_pay');
}

render();
const langBtn = el2('lang-btn');
if (langBtn) langBtn.addEventListener('click', () => setTimeout(render, 0));
