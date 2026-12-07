/* واجهة مستقلة بدون مكتبات: اختيار دولة، بحث بالكلمة والموقع، نوع العقد والتخصص، ومحفوظاتي.
   اللغة: عربي (افتراضي، RTL) وإنجليزي (LTR)، يُحفظ اختيار الزائر. تُترجم الواجهة فقط؛
   عناوين الوظائف ووصفها تبقى بلغة صاحب الإعلان. */
const LANG_KEY = 'jobs:lang:v1';

const I18N = {
  ar: {
    title: 'وظائف من كل العالم في مكان واحد', brand: 'وظائف', tab_jobs: 'الوظائف', tab_saved: 'محفوظاتي',
    h1: 'وظائف من كل العالم، في مكان واحد',
    intro: 'إعلانات حقيقية من مصادر مفتوحة ولوحات شركات حول العالم. اختر الدولة من القائمة: مصر أولاً، ثم بقية الدول العربية، ثم بقية العالم، أو ابحث في «كل العالم». كل إعلان فيه رابط مباشر إلى الأصل. يعجبك إعلان؟ اضغط «احفظ» وترجع له من «محفوظاتي».',
    pick_title: 'اختر الدولة', pick_search: 'ابحث عن دولة', pick_ph: 'مثال: مصر، الإمارات، ألمانيا',
    filter_title: 'تصفية', filter_btn: 'تصفية', how_it_works: 'كيف يعمل الموقع؟',
    kpi_jobs: 'إعلان', kpi_countries: 'دولة فيها إعلانات', kpi_sources: 'مصدر إعلانات', kpi_remote: 'عن بُعد', q_label: 'الوظيفة أو الشركة', q_ph: 'مثال: engineer، nurse، مبيعات',
    loc_label: 'المدينة أو الموقع', loc_ph: 'مثال: القاهرة، دبي، الرياض', type_label: 'نوع العقد', spec_label: 'التخصص',
    results: 'النتائج', apply: 'قدّم', verified_word: 'موثوق', verified_company_why: 'الشركة موثّقة: موقعها الرسمي على الدومين ده فيه إيميل تواصل بنفس الدومين، اتأكدنا منه. العلامة مش بتتشرى ومش بتتطلب.', reset: 'إعادة ضبط التصفية', src_title: 'من أين تأتي الإعلانات', about_src: 'عن المصادر',
    about_body: 'الموقع يعرض إعلانات من مصادر مفتوحة وواجهات عامة ولوحات شركات (Greenhouse وSmartRecruiters وAshby وLever وWorkable) تُنقل من آخر مسح كامل وتُحذف الإعلانات الأقدم من 150 يوماً، مع خلاصات العمل عن بُعد. قائمة الدول تُبنى من البيانات نفسها: تظهر الدولة إذا كان فيها إعلان واحد على الأقل، فلا قوائم فارغة. مفاتيح الواجهات محفوظة كأسرار في خدمة التحديث اليومي ولا تصل إلى متصفحك. لا نستخدم LinkedIn أو Indeed ولا نتجاوز شروط أي موقع، والصفحة لا ترسل أي طلب وظيفة: كل رابط ينقلك إلى الإعلان الأصلي.',
    badge_label: 'تحقّقنا من رابط التقديم', badge_why: 'ما الذي تحقّقنا منه',
    badge_body: (h) => `رابط التقديم في هذا الإعلان يفتح على نطاق الشركة نفسه (${h})، واسم الشركة يطابق هذا النطاق، والنطاق يعمل. هذا تحقّق من الرابط والاسم فقط، وليس شهادة بأن الشركة جيدة أو أن الإعلان ما زال مفتوحاً.`,
    no_title: 'إعلان بدون عنوان', snip_label: 'من الوصف:',
    src_mark_direct: 'من موقع الشركة', src_mark_feed: 'من مجمّع إعلانات', src_mark_ats: 'عبر نظام تقديم الشركة',
    src_mark_body: (s) => `هذا الإعلان وصلنا عبر ${s}. العلامة تخبرك من أين جاء الإعلان، لا أكثر.`,
    flag_text: 'راجع الإعلان قبل ما تقدم',
    flag_body: (r) => `لاحظنا في هذا الإعلان: ${r}. قد يكون طبيعياً، لكن راجعه بنفسك قبل أن ترسل أي بيانات.`,
    susp_company: 'الشركة غير مذكورة', susp_loc: 'لا يوجد موقع محدد', susp_mail: 'وسيلة تواصل على بريد مجاني', susp_title: 'العنوان محشوّ بكلمات لا علاقة لها بالوظيفة',
    details: 'التفاصيل', more_text: 'المزيد', less_text: 'أقل', match_chip: (n) => `تطابق ${n}%`,
    match_why: (w) => `كلمات من سيرتك: ${w}`,
    match_why_parts: (w) => `عوامل أخرى: ${w}`,
    tools_btn: 'أدوات مجانية',
    employer_btn: 'لأصحاب العمل',
    remote_label: 'العمل عن بُعد', level_label: 'مستوى الخبرة',
    level_note: 'المستوى مقروء من عنوان الإعلان نفسه: تدريب، مبتدئ، خبير. وما لا يقوله العنوان لا نخمّنه.',
    elig_label: 'يقبل متقدمين من خارج الدولة', elig_all: 'الكل', elig_sponsored: 'تأشيرة مذكورة', elig_relocation: 'دعم انتقال', elig_remote: 'عن بُعد من أي مكان', elig_unstated: 'غير مذكورة',
    elig_note: 'أغلب الإعلانات لا تذكر ذلك أصلاً، فالأرقام الصغيرة هي الواقع وليست خطأً. «غير مذكورة» لا تعني الرفض ولا القبول: تأكد من صفحة الإعلان.',
    tag_sponsored: 'تأشيرة مذكورة', tag_relocation: 'دعم انتقال', tag_remote: 'عن بُعد', tag_unstated: 'غير مذكورة',
    why_sponsored: (p) => `ذكر الإعلان: «${p}»`, why_relocation: (p) => `ذكر الإعلان: «${p}» (دعم انتقال، لا تأشيرة)`, why_remote: (p) => `الموقع في الإعلان: «${p}»`,
    dollar_title: 'وظائف عن بُعد بالدولار', visa_title: 'إعلانات تذكر التأشيرة',
    alerts_title: 'تنبيهاتي (في هذا المتصفح)',
    alerts_note: 'التنبيهات محفوظة في هذا المتصفح فقط: نقارنها بالإعلانات عند كل زيارة ونخبرك بالجديد. لا بريد، ولا رسائل، ولا نطلب رقمك.',
    alert_q: 'كلمة في الوظيفة', alert_q_ph: 'مثال: accountant، nurse', alert_country: 'الدولة', alert_spec: 'التخصص',
    alert_remote: 'عن بُعد فقط', alert_add: 'أضف تنبيهاً',
    places_title: 'صفحات الدول والتخصصات',
    places_note: 'لكل دولة صفحتها، ولكل تخصص صفحته: نفس الإعلانات، بروابطها الأصلية، في صفحة مستقلة تُشارَك بسهولة.',
    places_countries: 'صفحات الدول', places_specs: 'صفحات التخصصات',
    svc_link: 'خدماتنا', promote_link: 'روّج إعلانك', prov_nav: 'الحرفيون', post_btn: 'انشر وظيفة', aff_mark: 'رابط شريك', aff_note: 'هذا الرابط عبر شريك، ولا يغيّر شيئاً في الإعلان.',
    lang_btn: 'EN', seekers_btn: 'للباحثين عن شغل', match_label: 'مطابقة ملفك',
    match_filter: (n) => `وظائف تناسبك (${n})`,
    match_none: '<strong>لا شيء يطابق ملفك الآن</strong><p>ما فيه إعلان في هذه الدولة يطابق وظيفتك أو تخصصك في الوقت الحالي. جرّب دولة أخرى، أو أطفئ «وظائف تناسبك» لتشوف كل الإعلانات.</p>',
    all_world: 'كل العالم', all_specs: 'كل التخصصات', all_types: 'كل الأنواع',
    g_egypt: 'مصر', g_gulf: 'الخليج', g_levant: 'المشرق', g_na: 'شمال أفريقيا', g_horn: 'القرن الأفريقي', g_rest: 'بقية العالم', pick_lead: 'مصر أولاً، ثم بقية الدول العربية، ثم بقية العالم. تظهر فقط الدول التي فيها إعلانات.',
    less: 'أقل', more_n: (n) => `المزيد (${n})`,
    remote_many: 'عن بُعد، دول كثيرة', loc_unknown: 'موقع غير محدد', and_n_other: (a, n) => `${a} و${n} دول أخرى`,
    and2: (a, b) => `${a} و${b}`, remote_from: (x) => `عن بُعد — متاح من ${x}`, remote_from_n: (n) => `عن بُعد — متاح من ${n} دول`,
    sep: '، ', no_company: 'شركة غير مذكورة',
    fresh_mark: 'جديد', sal_unstated: 'غير معلن', salary_label: 'الراتب', fresh_label: 'تاريخ النشر',
    salary_all: 'أي راتب', salary_stated: 'راتب مذكور', salary_none: 'راتب غير معلن',
    fresh_all: 'أي تاريخ', fresh_only: 'خلال 7 أيام',
    scope_title: 'النطاق', scope_country: (c, n) => `في ${c} (${n})`, scope_remote: (n) => `عن بُعد (${n})`, scope_all: (n) => `كل العالم (${n})`,
    level_fix_title: 'المستوى حسب عنوان الإعلان', level_fix_note: 'إن كان العنوان لا يعكس المستوى، صحّحه هنا. التصحيح يبقى في هذا المتصفح.', level_fix_none: 'غير محدد', level_fix_saved: 'حُفظ التصحيح',
    f_type: 'نوع الوظيفة', f_dur: 'مدة العقد', f_dl: 'آخر موعد للتقديم', f_sal: 'الراتب', f_hrs: 'ساعات العمل', f_loc: 'الموقع', f_ben: 'المزايا',
    from_desc: 'من الوصف', reqs: 'المتطلبات', from_desc_quote: (s) => `من الوصف: ${s}`,
    source: (s) => `المصدر: ${s}`, posted: (d) => `نُشر ${d}`,
    remove: 'إزالة', saved_on: 'محفوظ', save: 'احفظ',
    aria_remove: (t) => `إزالة «${t}» من محفوظاتي`, aria_save: (t) => `احفظ «${t}» في محفوظاتي`,
    open_job: 'افتح الإعلان',
    empty_saved: '<strong>محفوظاتي فاضية</strong><p>اضغط «احفظ» على أي إعلان ويرجع لك هنا. المحفوظات تُخزَّن في هذا المتصفح على هذا الجهاز، فلا تحتاج حساباً ولا تسجيل دخول.</p>',
    go_jobs: 'روح للوظائف', none_saved: 'لا يوجد شيء محفوظ بعد.',
    saved_note: (n) => `${n} إعلان محفوظ على هذا الجهاز. الإعلانات المحفوظة تبقى هنا حتى لو اختفت من قائمة اليوم.`,
    saved_note_bad: (n) => `${n} إعلان محفوظ، لكن المتصفح رفض التخزين الدائم فستضيع المحفوظات عند إغلاق الصفحة.`,
    fact: (n, s) => `${n} إعلان من ${s} مصدراً مفتوحاً`, country_btn: (c) => `الدولة: ${c} · تغيير`,
    count_all: (c, n) => `الإعلانات في ${c}: ${n}`, count_part: (n, t, c) => `تطابق ${n} من ${t} إعلاناً في ${c}`,
    count_remote: (n) => `${n} إعلاناً عن بُعد من كل العالم`,
    remote_line: (n) => `وظائف عن بُعد لا تُحسب داخل عدد الدولة: ${n} إعلاناً، متاحة من أي مكان.`,
    remote_line_btn: 'اعرضها',
    no_results: '<strong>لا نتائج</strong><p>لا يوجد إعلان يطابق هذه التصفية. جرّب كلمة أو موقعاً آخر، أو أعد ضبط التصفية.</p>',
    show_more: (a, r) => `أظهر ${a} إعلاناً آخر (باقي ${r})`,
    src_unknown: 'مصدر مفتوح',
    refresh_failed: (l) => `لم يُحدَّث اليوم: ${l}. نعرض نسختها من آخر تحديث ناجح، وباقي المصادر محدَّثة.`,
    refresh_ok: 'كل المصادر تحدّثت في آخر تشغيل.',
    closing: (s) => `آخر تحديث للبيانات: ${s} بتوقيت جهازك. الأعداد كما وردت لحظة السحب، وقد تُغلق بعض الإعلانات أو تُحدَّث بعد ذلك. القائمة تعرض الدول التي فيها إعلانات فقط. الصفحة لا ترسل أي طلب وظيفة: كل رابط ينقلك إلى الإعلان الأصلي في نافذة جديدة.`,
    closing_short: 'الصفحة لا ترسل أي طلب وظيفة: كل رابط ينقلك إلى الإعلان الأصلي في نافذة جديدة.',
    load_fail: 'تعذّر تحميل البيانات. شغّل الصفحة من خادم محلي (python3 -m http.server) وليس بفتح الملف مباشرة.',
  },
  en: {
    title: 'Jobs from around the world, in one place', brand: 'Jobs', tab_jobs: 'Jobs', tab_saved: 'Saved',
    h1: 'Jobs from around the world, in one place',
    intro: 'Real listings from open sources and company job boards worldwide. Pick a country: Egypt first, then the rest of the Arab countries, then the rest of the world, or search across all countries. Every listing links straight to the original. Like one? Tap "Save" and come back to it under "Saved".',
    pick_title: 'Choose a country', pick_search: 'Search for a country', pick_ph: 'e.g. Egypt, UAE, Germany',
    filter_title: 'Filters', filter_btn: 'Filters', how_it_works: 'How the site works',
    kpi_jobs: 'listings', kpi_countries: 'countries with listings', kpi_sources: 'listing sources', kpi_remote: 'remote', q_label: 'Job title or company', q_ph: 'e.g. engineer, nurse, sales',
    loc_label: 'City or location', loc_ph: 'e.g. Cairo, Dubai, Riyadh', type_label: 'Contract type', spec_label: 'Category',
    results: 'Results', apply: 'Apply', verified_word: 'Verified', verified_company_why: 'Verified company: its own site on this domain publishes a contact email on the same domain, and we checked it. The mark cannot be bought or requested.', reset: 'Reset filters', src_title: 'Where the listings come from', about_src: 'About the sources',
    about_body: 'This site shows listings from open sources, public APIs and company job boards (Greenhouse, SmartRecruiters, Ashby, Lever, Workable) carried over from the last full scan with listings older than 150 days dropped, plus open remote-work feeds. The country list is built from the data itself: a country appears when it has at least one listing, so there are no empty lists. The API keys are kept as secrets in the daily refresh job and never reach your browser. We do not use LinkedIn or Indeed and do not bypass any site\'s terms. This page does not submit any application: every link takes you to the original listing.',
    badge_label: 'Apply link checked', badge_why: 'What we checked',
    badge_body: (h) => `The apply link in this listing opens on the company's own domain (${h}), the company name matches that domain, and the domain resolves. That is a check of the link and the name only, not a promise that the company is good or that the job is still open.`,
    no_title: 'Listing without a title', snip_label: 'From the description:',
    src_mark_direct: 'From the company site', src_mark_feed: 'From an aggregator feed', src_mark_ats: "Via the company's applicant system",
    src_mark_body: (s) => `This listing reached us through ${s}. The marker tells you where it came from, nothing more.`,
    flag_text: 'Check this listing before you apply',
    flag_body: (r) => `We noticed: ${r}. It may be fine, but read it yourself before you send anyone your details.`,
    susp_company: 'the company is not named', susp_loc: 'no location given', susp_mail: 'contact on a free email domain', susp_title: 'the title is stuffed with unrelated keywords',
    details: 'Details', match_chip: (n) => `${n}% match`,
    match_why: (w) => `Words from your CV: ${w}`,
    match_why_parts: (w) => `Other factors: ${w}`,
    tools_btn: 'Free tools',
    employer_btn: 'For employers',
    remote_label: 'Remote work', level_label: 'Experience level',
    level_note: 'The level is read from the job title itself: internship, junior, senior. What the title does not say, we do not guess.',
    elig_label: 'Accepts applicants from abroad', elig_all: 'All', elig_sponsored: 'Visa mentioned', elig_relocation: 'Relocation support', elig_remote: 'Remote, open anywhere', elig_unstated: 'Not stated',
    elig_note: 'Most listings do not say, so the small numbers are the data, not a bug. "Not stated" means neither a yes nor a no: check the listing page.',
    tag_sponsored: 'Visa mentioned', tag_relocation: 'Relocation support', tag_remote: 'Remote', tag_unstated: 'Not stated',
    why_sponsored: (p) => `The listing says: "${p}"`, why_relocation: (p) => `The listing says: "${p}" (relocation help, not a visa)`, why_remote: (p) => `Location in the listing: "${p}"`,
    dollar_title: 'Remote jobs paid in dollars', visa_title: 'Listings that mention a visa',
    alerts_title: 'My alerts (in this browser)',
    alerts_note: 'Alerts stay in this browser: we compare them with the listings on each visit and tell you what is new. No email, no messages, no phone number.',
    alert_q: 'Keyword', alert_q_ph: 'e.g. accountant, nurse', alert_country: 'Country', alert_spec: 'Specialty',
    alert_remote: 'Remote only', alert_add: 'Add alert',
    places_title: 'Country and specialty pages',
    places_note: 'Every country and every specialty has its own page: the same listings, with their original links, easy to share.',
    places_countries: 'Country pages', places_specs: 'Specialty pages',
    svc_link: 'Our services', promote_link: 'Promote a job', prov_nav: 'Tradespeople', post_btn: 'Post a job', aff_mark: 'Partner link', aff_note: 'This link goes through a partner; the listing itself is unchanged.',
    lang_btn: 'عربي', seekers_btn: 'For job seekers', match_label: 'Match my profile',
    match_filter: (n) => `Jobs that fit me (${n})`,
    match_none: '<strong>Nothing matches your profile right now</strong><p>No listing in this country fits your role or field at the moment. Try another country, or switch off "Jobs that fit me" to see every listing.</p>',
    all_world: 'All countries', all_specs: 'All categories', all_types: 'All types',
    g_egypt: 'Egypt', g_gulf: 'The Gulf', g_levant: 'The Levant', g_na: 'North Africa', g_horn: 'Horn of Africa', g_rest: 'Rest of the world', pick_lead: 'Egypt first, then the rest of the Arab countries, then the rest of the world. Only countries with listings are shown.',
    less: 'Less', more_n: (n) => `More (${n})`,
    remote_many: 'Remote, many countries', loc_unknown: 'Location not specified', and_n_other: (a, n) => `${a} and ${n} other countries`,
    and2: (a, b) => `${a} and ${b}`, remote_from: (x) => `Remote, available from ${x}`, remote_from_n: (n) => `Remote, available from ${n} countries`,
    sep: ', ', no_company: 'Company not stated',
    fresh_mark: 'New', sal_unstated: 'Not stated', salary_label: 'Salary', fresh_label: 'Posted',
    salary_all: 'Any salary', salary_stated: 'Salary stated', salary_none: 'No salary stated',
    fresh_all: 'Any date', fresh_only: 'Last 7 days',
    scope_title: 'Scope', scope_country: (c, n) => `In ${c} (${n})`, scope_remote: (n) => `Remote (${n})`, scope_all: (n) => `Worldwide (${n})`,
    level_fix_title: 'Level read from the title', level_fix_note: 'If the title does not reflect the level, correct it here. The correction stays in this browser.', level_fix_none: 'Not stated', level_fix_saved: 'Correction saved',
    f_type: 'Job type', f_dur: 'Contract length', f_dl: 'Application deadline', f_sal: 'Salary', f_hrs: 'Working hours', f_loc: 'Location', f_ben: 'Benefits',
    from_desc: 'from the description', reqs: 'Requirements', from_desc_quote: (s) => `From the description: ${s}`,
    source: (s) => `Source: ${s}`, posted: (d) => `Posted ${d}`,
    remove: 'Remove', saved_on: 'Saved', save: 'Save',
    aria_remove: (t) => `Remove "${t}" from saved`, aria_save: (t) => `Save "${t}"`,
    open_job: 'Open listing',
    empty_saved: '<strong>Nothing saved yet</strong><p>Tap "Save" on any listing and it shows up here. Saved jobs are stored in this browser on this device, so you need no account or sign-in.</p>',
    go_jobs: 'Go to jobs', none_saved: 'Nothing saved yet.',
    saved_note: (n) => `${n} saved on this device. Saved listings stay here even after they drop off today's list.`,
    saved_note_bad: (n) => `${n} saved, but the browser refused permanent storage, so they will be lost when you close the page.`,
    fact: (n, s) => `${n} listings from ${s} open sources`, country_btn: (c) => `Country: ${c} · Change`,
    count_all: (c, n) => `Listings in ${c}: ${n}`, count_part: (n, t, c) => `${n} of ${t} listings match in ${c}`,
    count_remote: (n) => `${n} remote listings from anywhere`,
    remote_line: (n) => `Remote listings are not counted in the country figure: ${n} of them, open from anywhere.`,
    remote_line_btn: 'Show them',
    no_results: '<strong>No results</strong><p>No listing matches these filters. Try another keyword or location, or reset the filters.</p>',
    show_more: (a, r) => `Show ${a} more (${r} left)`,
    src_unknown: 'Open source',
    refresh_failed: (l) => `Not refreshed today: ${l}. We show their copy from the last successful refresh; the other sources are up to date.`,
    refresh_ok: 'All sources were updated in the last run.',
    closing: (s) => `Data last updated: ${s} (your device time). Counts are as returned at fetch time; some listings may close or change afterwards. The list shows only countries that have listings. This page does not submit any application: every link opens the original listing in a new tab.`,
    closing_short: 'This page does not submit any application: every link opens the original listing in a new tab.',
    load_fail: 'Could not load the data. Run the page from a local server (python3 -m http.server), not by opening the file directly.',
  },
};

const SPEC_EN = {
  'هندسة البرمجيات': 'Software engineering', 'تخصصات أخرى': 'Other fields', 'المبيعات وتطوير الأعمال': 'Sales and business development',
  'البيانات والذكاء الاصطناعي': 'Data and AI', 'العمليات والإدارة': 'Operations and management', 'التسويق والمحتوى': 'Marketing and content',
  'المالية والمحاسبة': 'Finance and accounting', 'دعم العملاء': 'Customer support', 'إدارة المنتج': 'Product management',
  'الموارد البشرية والتوظيف': 'HR and recruiting', 'الأمن السيبراني': 'Cybersecurity', 'القانون والامتثال': 'Legal and compliance', 'التصميم': 'Design',
};
const CT = {
  ar: { fulltime: 'دوام كامل', parttime: 'دوام جزئي', contract: 'عقد', temporary: 'مؤقت', internship: 'تدريب' },
  en: { fulltime: 'Full-time', parttime: 'Part-time', contract: 'Contract', temporary: 'Temporary', internship: 'Internship' },
};
const SOURCE_DETAIL_EN = {
  greenhouse: 'Company boards', smartrecruiters: 'Two company boards', workable: 'Company boards', ashby: 'Five company boards', lever: 'Two company boards',
  wwr: 'RSS feed', remoteok: 'Public API', arbeitnow: 'Public API', himalayas: 'Public API', remotive: 'Public API', jobicy: 'Public API',
  workingnomads: 'Public API', adzuna: 'API with attribution, 19 markets', jooble: 'Public API, one key per country',
};

let LANG = 'ar';
try { const v = localStorage.getItem(LANG_KEY); if (v === 'en' || v === 'ar') LANG = v; } catch { /* التخزين غير متاح */ }
const tr = (key, ...args) => {
  const v = (I18N[LANG] || I18N.ar)[key];
  return typeof v === 'function' ? v(...args) : v;
};
const specLabel = (ar) => (LANG === 'en' ? (SPEC_EN[ar] || ar) : ar);

/* قيم مشتقة من الوصف يولّدها السكربت بالعربية؛ تُعرَّب هنا للإنجليزية دون المساس بالبيانات. */
function localizeDerived(kind, v) {
  if (!v || LANG === 'ar') return v;
  if (kind === 'sal') return v.replace(/\s*سنوياً/, ' per year');
  if (kind === 'hrs') {
    const m = v.match(/^(\d+) ساعة (أسبوعياً|يومياً|شهرياً)$/);
    if (m) return `${m[1]} hours per ${m[2] === 'أسبوعياً' ? 'week' : m[2] === 'يومياً' ? 'day' : 'month'}`;
    return v === 'ورديات' ? 'Shift work' : v;
  }
  if (kind === 'dur') {
    const m = v.match(/^(\d+) (سنة|شهراً)$/);
    if (m) return `${m[1]} ${m[2] === 'سنة' ? (m[1] === '1' ? 'year' : 'years') : (m[1] === '1' ? 'month' : 'months')}`;
  }
  return v;
}

const PAGE = 24;
/* عالمي: مصر أولاً، ثم بقية الدول العربية، ثم بقية العالم بترتيب عدد الإعلانات.
   تظهر فقط الدولة التي فيها إعلان واحد على الأقل. */
const ARAB = ['EG','SA','AE','KW','QA','BH','OM','YE','JO','LB','SY','PS','IQ','MA','DZ','TN','LY','SD','MR','SO','DJ','KM'];
const ARAB_GROUPS = [
  { key: 'g_egypt', ccs: ['EG'] },
  { key: 'g_gulf', ccs: ['SA','AE','KW','QA','BH','OM','YE'] },
  { key: 'g_levant', ccs: ['JO','LB','SY','PS','IQ'] },
  { key: 'g_na', ccs: ['MA','DZ','TN','LY','SD','MR'] },
  { key: 'g_horn', ccs: ['SO','DJ','KM'] },
];
const SAVED_KEY = 'jobs:saved:v1';
const COUNTRY_KEY = 'jobs:country:v1';

const SOURCE_DETAIL = {
  greenhouse: 'لوحات شركات',
  smartrecruiters: 'لوحات شركتين',
  workable: 'لوحات شركات',
  ashby: 'لوحات 5 شركات',
  lever: 'لوحات شركتين',
  wwr: 'خلاصة RSS',
  remoteok: 'واجهة API عامة',
  arbeitnow: 'واجهة API عامة',
  himalayas: 'واجهة API عامة',
  remotive: 'واجهة API عامة',
  jobicy: 'واجهة API عامة',
  workingnomads: 'واجهة API عامة',
  adzuna: 'واجهة API بإسناد، 19 سوقاً',
  jooble: 'واجهة API عامة، مفتاح لكل دولة',
};

const el = (id) => document.getElementById(id);
const num = (n) => n.toLocaleString('en-US');

let DATA = null;
const state = { query: '', loc: '', country: null, ct: 'all', spec: 'all', shown: PAGE, view: 'jobs', match: false, remote: false, level: '', special: '', salary: '', fresh: false, elig: '' };

function loadCountry() {
  try { return localStorage.getItem(COUNTRY_KEY); } catch { return null; }
}
function saveCountry(v) {
  try { localStorage.setItem(COUNTRY_KEY, v); } catch { /* التخزين غير متاح */ }
}

/* ---------------------------------------------------------- محفوظاتي */

function loadSaved() {
  try {
    const raw = localStorage.getItem(SAVED_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr.filter((j) => j && j.url) : [];
  } catch (err) {
    console.warn('تعذّر قراءة المحفوظات', err);
    return [];
  }
}

let SAVED = loadSaved();
let storageOk = true;

function persistSaved() {
  try {
    localStorage.setItem(SAVED_KEY, JSON.stringify(SAVED));
  } catch (err) {
    storageOk = false;
    console.warn('تعذّر حفظ المحفوظات', err);
  }
}

const savedKey = (j) => j.key || jobKey(j);
const isSaved = (job) => { const k = jobKey(job); return SAVED.some((j) => savedKey(j) === k); };

/* المحفوظات القديمة بلا مفتاح: نعطيها مفتاحاً، ونحدّث نسخة الإعلان من القائمة الحالية (رابط التقديم الجديد)
   إن وُجدت. ما لم نجده اليوم يبقى كما هو بنسخته المحفوظة: غيابه من التحديث لا يعني أنه أُغلق. */
function migrateSaved() {
  if (!DATA || !SAVED.length) return;
  const byKey = new Map(DATA.jobs.map((j) => [jobKey(j), j]));
  const seen = new Set();
  const next = [];
  let changed = false;
  for (const s of SAVED) {
    const key = savedKey(s);
    if (seen.has(key)) { changed = true; continue; }
    seen.add(key);
    const cur = byKey.get(key);
    if (!s.key || (cur && cur.url !== s.url)) changed = true;
    next.push(cur ? { ...cur, key, savedAt: s.savedAt } : { ...s, key });
  }
  SAVED = next;
  if (changed) persistSaved();
}

/* ---------------------------------------------------------- التحقّق من الإعلان */
const AGG = ['adzuna', 'jooble', 'remoteok', 'remotive', 'jobicy', 'himalayas', 'arbeitnow', 'workingnomads', 'wwr'];
const isFeed = (job) => AGG.includes(job.src) || !!(job.v && (job.v.kind === 'aggregator' || job.v.host === 'aggregator'));
const hostOf = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; } };

/* الشارة تظهر فقط إذا أثبت السكربت اليومي الشروط الثلاثة. لا شارة رمادية ولا تخمين. */
function badgeOk(job) { return !!(job.v && job.v.badge === true); }
function badgeHost(job) { return (job.v && job.v.host) || hostOf(job.url); }

const FREE_MAIL = /(gmail|yahoo|hotmail|outlook|live|icloud|protonmail|mail)\.(com|me|net|org)/i;
function suspicion(job) {
  const why = [];
  if (!job.c) why.push(tr('susp_company'));
  if (!job.loc && !job.r && !(job.m || []).length) why.push(tr('susp_loc'));
  const text = `${job.snip || ''} ${(job.reqs || []).join(' ')}`;
  if (FREE_MAIL.test(text)) why.push(tr('susp_mail'));
  const t = job.t || '';
  const bars = (t.match(/[|/·•]/g) || []).length;
  if (t.length > 90 || bars >= 3) why.push(tr('susp_title'));
  return why;
}

function toggleSaved(job) {
  const key = jobKey(job);
  const i = SAVED.findIndex((j) => savedKey(j) === key);
  if (i >= 0) SAVED.splice(i, 1);
  else SAVED.unshift({ ...job, key, savedAt: new Date().toISOString() });
  persistSaved();
  renderSavedCount();
  if (window.FEAT) window.FEAT.savedToast(job, i < 0);
  render();
}

function removeSaved(job) {
  const key = jobKey(job);
  SAVED = SAVED.filter((j) => savedKey(j) !== key);
  persistSaved();
  render();
}

/* ---------------------------------------------------------- تنسيق */

const LOCALE = () => (LANG === 'en' ? 'en-GB' : 'ar');

function fmtDate(iso) {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  const sameYear = d.getUTCFullYear() === new Date().getUTCFullYear();
  return new Intl.DateTimeFormat(LOCALE(), { timeZone: 'UTC', day: 'numeric', month: 'long', ...(sameYear ? {} : { year: 'numeric' }) }).format(d);
}

function fmtStamp(iso) {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return new Intl.DateTimeFormat(LOCALE(), {
    day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true,
  }).format(d);
}

/* رمز دولة من حرفين في آخر النص بعد فاصلة فقط يُعرض بحروف كبيرة: «Maadi, eg» تصير «Maadi, EG». للعرض فقط، لا للبيانات. */
const fmtLoc = (v) => String(v || '').replace(/(,\s*)([a-z]{2})$/, (m, c, cc) => c + cc.toUpperCase());


/* توثيق الشركة: علامة حقيقية فقط. تُقرأ من verified.js بعد تحقق فعلي من إيميل
   تواصل منشور على دومين الشركة نفسه. مفيش دومين موثّق = مفيش علامة. */
function hostKey(job) {
  try {
    const h = new URL(job.url || '').hostname.toLowerCase().replace(/^www\./, '');
    return h;
  } catch (e) { return ''; }
}
function companyVerified(job) {
  const list = (window.VERIFIED && window.VERIFIED.companies) || null;
  if (!list) return null;
  const host = hostKey(job);
  if (host && list[host]) return list[host];
  const name = String(job.c || '').trim().toLowerCase();
  if (!name) return null;
  for (const dom of Object.keys(list)) {
    const names = list[dom].names || [];
    if (names.indexOf(name) >= 0) return list[dom];
  }
  return null;
}

function cityOnly(job) {
  const city = (job.loc || '').split(',')[0].trim();
  if (city && city.length <= 26 && !/hybrid|remote|office|onsite|on-site/i.test(city)) return city;
  if (job.r) return tr('tag_remote');
  return fmtLoc(job.loc) || tr('loc_unknown');
}
function placeText(job) {
  const names = (job.m || []).map((cc) => countryName(cc)).filter(Boolean);
  if (!names.length) return job.r ? tr('remote_many') : (fmtLoc(job.loc) || tr('loc_unknown'));
  if (!job.r) {
    if (names.length === 1) {
      const city = (job.loc || '').split(',')[0].trim();
      const bad = /hybrid|remote|office|onsite|on-site|\d/i.test(city);
      const sameName = city && (city.toLowerCase() === names[0].toLowerCase() || city.toLowerCase() === enCountry(job.m[0]).toLowerCase());
      if (city && city.length <= 26 && !bad && !sameName) return `${city}${tr('sep')}${names[0]}`;
      return names[0];
    }
    return names.length === 2 ? tr('and2', names[0], names[1]) : tr('and_n_other', names[0], names.length - 1);
  }
  if (names.length === 1) return tr('remote_from', names[0]);
  if (names.length <= 4) return tr('remote_from', names.join(tr('sep')));
  return tr('remote_from_n', names.length);
}

/* الدولة الفعلية للإعلان تُقرأ من نص الموقع (loc)، ثم من رمز واحد في m عند غياب النص.
   مصفوفة m عند بعض المصادر تعني «الدول التي بحثنا فيها»، لا مكان الوظيفة، فلا تصلح للعدّ.
   الوظائف عن بُعد ليست في أي دولة، ولها عدّها وسطرها المستقل. */
let CC_INDEX = null;
function ccIndex() {
  if (CC_INDEX) return CC_INDEX;
  let en = null, ar = null;
  try { en = new Intl.DisplayNames(['en'], { type: 'region' }); } catch { /* غير متاح */ }
  try { ar = new Intl.DisplayNames(['ar'], { type: 'region' }); } catch { /* غير متاح */ }
  const out = [];
  for (const code of Object.keys(DATA.country || {})) {
    for (const nm of [en && en.of(code), ar && ar.of(code)]) {
      if (nm && String(nm).length > 1) out.push([String(nm).toLowerCase(), code, false]);
    }
    out.push([code.toLowerCase(), code, true]);
  }
  out.sort((a, b) => b[0].length - a[0].length);
  CC_INDEX = out;
  return out;
}
const CC_CACHE = new Map();
function jobCountry(job) {
  if (CC_CACHE.has(job.url)) return CC_CACHE.get(job.url);
  let code = '';
  const loc = String(job.loc || '').toLowerCase();
  if (loc) {
    for (const [nm, c, isCode] of ccIndex()) {
      if (isCode) { if (new RegExp(`(^|[^a-z])${nm}([^a-z]|$)`).test(loc)) { code = c; break; } }
      else if (loc.includes(nm)) { code = c; break; }
    }
  }
  if (!code && (job.m || []).length === 1) code = job.m[0];
  CC_CACHE.set(job.url, code);
  return code;
}
const isRemote = (job) => !!job.r;
const inCountry = (job) => state.country === 'all' || (!job.r && jobCountry(job) === state.country);
const scoped = () => (state.remote ? DATA.jobs.filter(isRemote) : DATA.jobs.filter(inCountry));
const remoteCount = () => DATA.jobs.reduce((n, j) => n + (j.r ? 1 : 0), 0);

const specChips = (list) => {
  const counts = new Map();
  for (const j of list) counts.set(j.specAr, (counts.get(j.specAr) || 0) + 1);
  return [
    { key: 'all', label: tr('all_specs'), count: list.length },
    ...[...counts.entries()].sort((a, b) => b[1] - a[1]).map(([name, n]) => ({ key: name, label: specLabel(name), count: n })),
  ];
};

const typeChips = (list) => {
  const counts = new Map();
  for (const j of list) if (j.ct) counts.set(j.ct, (counts.get(j.ct) || 0) + 1);
  return [
    { key: 'all', label: tr('all_types'), count: list.length },
    ...[...counts.entries()].sort((a, b) => b[1] - a[1]).map(([k, n]) => ({ key: k, label: CT[LANG][k] || k, count: n })),
  ];
};

const openState = { spec: false, type: false };

function renderChips(host, items, value, initial, onPick, which) {
  const open = openState[which];
  let visible = open ? items : items.slice(0, initial);
  const selected = items.find((i) => i.key === value);
  if (!open && selected && !visible.some((i) => i.key === value)) visible = [...visible, selected];
  const hidden = items.length - visible.length;
  host.textContent = '';
  for (const item of visible) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn chip' + (item.key === value ? ' selected' : '');
    b.textContent = `${item.label} (${num(item.count)})`;
    b.addEventListener('click', () => onPick(item.key));
    host.appendChild(b);
  }
  if (hidden > 0 || open) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn ghost chip';
    b.textContent = open ? tr('less') : tr('more_n', hidden);
    b.addEventListener('click', () => { openState[which] = !openState[which]; render(); });
    host.appendChild(b);
  }
}

/* دمج الإعلانات المكررة: نفس العنوان ونفس الشركة ونفس الموقع = إعلان واحد.
   لا ندمج عنواناً وشركة فقط، لأن ذلك يخلط وظائف مختلفة في مدن مختلفة. */
/* مفتاح ثابت للإعلان: العنوان والشركة والموقع. روابط بعض المصادر (جووبل) تتغيّر في كل تحديث،
   فلا يصلح الرابط مفتاحاً للمحفوظات. */
const normKey = (v) => String(v || '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const jobKey = (j) => `${normKey(j.t)}|${normKey(j.c)}|${normKey(j.loc)}`;
function dedupeJobs(list) {
  const seen = new Set();
  const out = [];
  for (const j of list) {
    const key = jobKey(j);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(j);
  }
  return out;
}
/* الراتب: مذكور في الإعلان أو غير معلن. لا نقدّر رقماً من عندنا. */
const salState = (job) => (job.salq && job.sal ? 'stated' : 'none');
const isFresh = (job) => {
  if (!job.posted) return false;
  const t = Date.parse(job.posted);
  if (Number.isNaN(t)) return false;
  return (Date.now() - t) / 86400000 <= 7;
};

/* مستوى الخبرة مقروء من عنوان الإعلان نفسه، لا تخميناً. */
const LEVEL_RE = {
  intern: /(^|[^\p{L}])(intern|internship|trainee|متدرب|تدريب)([^\p{L}]|$)/iu,
  junior: /(^|[^\p{L}])(junior|jr\.?|entry|graduate|مبتدئ)([^\p{L}]|$)/iu,
  senior: /(^|[^\p{L}])(senior|sr\.?|lead|principal|head|chief|director|manager|خبير|مدير|أول)([^\p{L}]|$)/iu,
};
function levelOf(job) {
  const ov = (window.LEVEL_OVERRIDE || {})[job.url];
  if (ov) return ov === 'none' ? '' : ov;
  const t = job.t || '';
  if (LEVEL_RE.intern.test(t)) return 'intern';
  if (LEVEL_RE.junior.test(t)) return 'junior';
  if (LEVEL_RE.senior.test(t)) return 'senior';
  return '';
}
/* عمل عن بُعد وراتب مذكور بالدولار في نص الإعلان نفسه. */
function isDollar(job) {
  return !!job.r && !!job.salq && /(\$|\bUSD\b)/i.test(String(job.sal || ''));
}
/* التأشيرة مذكورة صراحة في نص الإعلان (visa.js). لا نستنتجها من غيابها. */
const eligOf = (job) => window.VISA.visaOf(job);
function isVisa(job) { return eligOf(job).status === 'sponsored'; }

function filtered(skipElig) {
  const q = state.query.trim().toLowerCase();
  const l = state.loc.trim().toLowerCase();
  return scoped().filter((job) => {
    if (state.match && window.ACC && window.ACC.matchFilter && !window.ACC.matchFilter(job)) return false;
    if (window.ASSIST && window.ASSIST.extraFilter && !window.ASSIST.extraFilter(job)) return false;
    if (state.ct !== 'all' && job.ct !== state.ct) return false;
    if (state.spec !== 'all' && job.specAr !== state.spec) return false;
    if (state.remote && !job.r) return false;
    if (state.level && levelOf(job) !== state.level) return false;
    if (state.special === 'dollar' && !isDollar(job)) return false;
    if (state.special === 'visa' && !isVisa(job)) return false;
    if (state.salary === 'stated' && salState(job) !== 'stated') return false;
    if (state.salary === 'none' && salState(job) === 'stated') return false;
    if (state.fresh && !isFresh(job)) return false;
    if (!skipElig && state.elig && eligOf(job).status !== state.elig) return false;
    if (l && !`${job.loc} ${placeText(job)}`.toLowerCase().includes(l)) return false;
    if (!q) return true;
    return `${job.t} ${job.c} ${job.specAr}`.toLowerCase().includes(q);
  });
}

/* ---------------------------------------------------------- اختيار الدولة */

let regionNames = null;
function enCountry(cc) {
  try {
    regionNames = regionNames || new Intl.DisplayNames(['en'], { type: 'region' });
    return regionNames.of(cc) || cc;
  } catch { return cc; }
}
const countryName = (cc) => {
  if (cc === 'all') return tr('all_world');
  return LANG === 'en' ? enCountry(cc) : (DATA.country[cc] || cc);
};

function countryCounts() {
  const counts = new Map();
  for (const j of DATA.jobs) {
    if (j.r) continue;
    const cc = jobCountry(j);
    if (cc) counts.set(cc, (counts.get(cc) || 0) + 1);
  }
  return counts;
}

function renderPicker() {
  const host = el('country-grid');
  host.textContent = '';
  const q = el('country-q').value.trim().toLowerCase();
  const counts = countryCounts();
  const has = (cc) => (counts.get(cc) || 0) > 0;
  const match = (cc) => {
    const name = countryName(cc);
    return !q || name.toLowerCase().includes(q) || enCountry(cc).toLowerCase().includes(q) || cc.toLowerCase().includes(q);
  };
  const chip = (cc) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn chip';
    b.textContent = `${countryName(cc)} (${num(counts.get(cc) || 0)})`;
    b.addEventListener('click', () => chooseCountry(cc));
    host.appendChild(b);
  };
  const label = (text) => {
    const head = document.createElement('p');
    head.className = 'group-label';
    head.textContent = text;
    host.appendChild(head);
  };
  if (!q || tr('all_world').toLowerCase().includes(q)) {
    const all = document.createElement('button');
    all.type = 'button';
    all.className = 'btn chip';
    all.textContent = `${tr('all_world')} (${num(DATA.jobs.length)})`;
    all.addEventListener('click', () => chooseCountry('all'));
    host.appendChild(all);
  }
  for (const g of ARAB_GROUPS) {
    const ccs = g.ccs.filter((cc) => has(cc) && match(cc));
    if (!ccs.length) continue;
    label(tr(g.key));
    for (const cc of ccs) chip(cc);
  }
  const rest = [...counts.keys()]
    .filter((cc) => !ARAB.includes(cc) && match(cc))
    .sort((a, b) => (counts.get(b) - counts.get(a)) || countryName(a).localeCompare(countryName(b), LANG === 'en' ? 'en' : 'ar'));
  if (rest.length) {
    label(tr('g_rest'));
    for (const cc of rest) chip(cc);
  }
}

function chooseCountry(cc) {
  state.country = cc;
  saveCountry(cc);
  state.query = ''; state.loc = ''; state.ct = 'all'; state.spec = 'all'; state.shown = PAGE;
  el('q').value = ''; el('loc').value = '';
  switchView('jobs');
  render();
  window.scrollTo({ top: 0 });
}

/* نص الوصف كما ورد، بعد إزالة علامات تنصيص أو مسافات زائدة في أوله وآخره. */
function cleanSnip(text) {
  let s = String(text || '').replace(/^[\s"'\u201c\u201d\u00ab\u00bb\u2018\u2019]+/, '').replace(/[\s"'\u201c\u201d\u00ab\u00bb]+$/, '').trim();
  if (s.length > 240) {
    let cut = s.slice(0, 240);
    const space = cut.lastIndexOf(' ');
    if (space > 160) cut = cut.slice(0, space);
    s = cut.replace(/[\s,;:.\u2013\u2014-]+$/, '') + '\u2026';
  }
  return s;
}

/* عنوان بلا حروف ولا أرقام (مثل «,») ليس عنواناً: نقول ذلك بدل عرض رمز غريب. */
const hasWord = (t) => /[\p{L}\p{N}]/u.test(String(t || ''));
/* لا نعرض إعلاناً بعنوان «بدون عنوان»: إن لم يكن في الإعلان عنوان مقروء نبنيه من الشركة
   والتخصص، ثم من أول سطر في الوصف، ثم من نطاق الرابط. */
function titleOf(job) {
  if (hasWord(job.t)) return job.t;
  const company = hasWord(job.c) ? job.c : '';
  const spec = job.specAr ? specLabel(job.specAr) : '';
  if (company) return spec ? `${company} — ${spec}` : company;
  const line = cleanSnip(job.snip || '').split(/[.!?·|]/)[0].trim();
  if (hasWord(line)) return line.slice(0, 90);
  return hostOf(job.url) || (job.src || '');
}

/* ---------------------------------------------------------- شعار الشركة */

function hueOf(name) {
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.codePointAt(0)) % 360;
  return h;
}

/* المونوغرام يظهر أولاً دائماً. الصورة (إن وفّر المصدر شعاراً حقيقياً) تُحمَّل كسولاً فوقه
   بمقاس ثابت، وإن فشلت تُزال فيبقى المونوغرام. لا نخمّن أي شعار. */
function logoTile(job) {
  /* شعار الشركة الحقيقي فقط. لا شعار متاح = لا مربع ولا حرف بديل. */
  if (!job.lg || !/^https:\/\//.test(job.lg)) return null;
  const tile = document.createElement('span');
  tile.className = 'logo real';
  tile.setAttribute('aria-hidden', 'true');
  const img = document.createElement('img');
  img.alt = '';
  img.width = 44;
  img.height = 44;
  img.loading = 'lazy';
  img.decoding = 'async';
  img.referrerPolicy = 'no-referrer';
  img.addEventListener('error', () => tile.remove());
  img.src = job.lg;
  tile.appendChild(img);
  return tile;
}

/* الأرقام والنطاقات (راتب، نسبة، مدى) تُعزل LTR حتى لا يقلب اتجاه الصفحة ترتيبها. */
const NUM_LTR = /[€$£₹¥₪]\s?\d|\d\s?[-–—]\s?[€$£₹¥₪]?\d|\d\s?%|\d[\d,.]*\s?(k|K)\b/;
function numNode(text, tag) {
  const n = document.createElement(tag || 'bdi');
  if (NUM_LTR.test(text)) { n.dir = 'ltr'; n.style.unicodeBidi = 'isolate'; }
  n.textContent = text;
  return n;
}

/* ---------------------------------------------------------- الكروت */

/* يقلّم نص المتطلبات أو الوصف، ويظهر زر «المزيد» فقط إذا كان النص مقصوصاً فعلاً. */
function clampBlock(card, block, isLong, anchor) {
  if (!block || !isLong) return;
  block.classList.add('clamp');
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'btn ghost chip clamp-more';
  btn.textContent = tr('more_text');
  btn.setAttribute('aria-expanded', 'false');
  btn.addEventListener('click', () => {
    const open = block.classList.toggle('open');
    btn.textContent = open ? tr('less_text') : tr('more_text');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  card.insertBefore(btn, anchor || null);
}

function jobCard(job, options = {}) {
  const date = fmtDate(job.posted);
  const saved = isSaved(job);
  const card = document.createElement('article');
  card.className = 'card' + (saved ? ' is-saved' : '');

  const top = document.createElement('div');
  top.className = 'card-top';
  const tile = logoTile(job);
  if (tile) top.appendChild(tile);
  const topText = document.createElement('div');
  topText.className = 'card-top-text';
  const h = document.createElement('h3');
  h.className = 'card-title';
  h.textContent = titleOf(job);
  const meta = document.createElement('p');
  meta.className = 'card-meta';
  const emp = document.createElement('span');
  emp.className = 'employer';
  emp.textContent = job.c || tr('no_company');
  meta.appendChild(emp);
  const vmark = companyVerified(job);
  if (vmark) {
    const vb = document.createElement('span');
    vb.className = 'mark verified';
    vb.innerHTML = window.VERIFIED_ICON || '';
    vb.title = tr('verified_company_why');
    vb.setAttribute('role', 'img');
    vb.setAttribute('aria-label', tr('verified_word'));
    meta.appendChild(vb);
  }
  meta.append(' · ', specLabel(job.specAr));
  topText.append(meta, h);
  top.appendChild(topText);
  card.appendChild(top);

  const marks = document.createElement('div');
  marks.className = 'marks';
  if (badgeOk(job)) {
    const b = document.createElement('span');
    b.className = 'mark trust';
    b.textContent = tr('badge_label');
    marks.appendChild(b);
  }
  if (job.ct && CT[LANG][job.ct]) {
    const ctMark = document.createElement('span');
    ctMark.className = 'mark type';
    ctMark.textContent = CT[LANG][job.ct];
    marks.appendChild(ctMark);
  }
  if (job.r) {
    const rmMark = document.createElement('span');
    rmMark.className = 'mark remote';
    rmMark.textContent = tr('tag_remote');
    marks.appendChild(rmMark);
  }
  if (isFresh(job)) {
    const fr = document.createElement('span');
    fr.className = 'mark fresh';
    fr.textContent = tr('fresh_mark');
    marks.appendChild(fr);
  }
  const sus = suspicion(job);
  if (sus.length) {
    const f = document.createElement('span');
    f.className = 'mark flag';
    f.textContent = tr('flag_text');
    marks.appendChild(f);
  }
  let whyLine = null;
  if (window.ACC && window.ACC.scoreFor) {
    const sc = window.ACC.scoreFor(job);
    if (sc) {
      const m = document.createElement('span');
      m.className = 'mark match';
      m.textContent = tr('match_chip', sc.total);
      marks.appendChild(m);
      const whyTxt = (sc.matched && sc.matched.length)
        ? tr('match_why', sc.matched.slice(0, 5).join(' · '))
        : (sc.parts && sc.parts.length ? tr('match_why_parts', sc.parts.map((x) => x.label).join(' · ')) : '');
      if (whyTxt) {
        whyLine = document.createElement('p');
        whyLine.className = 'match-why';
        whyLine.textContent = whyTxt;
      }
    }
  }
  const ev = eligOf(job);
  const et = document.createElement('span');
  et.className = 'mark elig-' + ev.status;
  et.textContent = tr('tag_' + ev.status);
  marks.appendChild(et);
  if (ev.status !== 'unstated' && !whyLine) {
    whyLine = document.createElement('p');
    whyLine.className = 'match-why elig-why';
    whyLine.textContent = tr('why_' + ev.status, ev.phrase);
    whyLine.setAttribute('dir', 'auto');
  }
  card.appendChild(marks);
  if (whyLine) card.appendChild(whyLine);

  const dl = document.createElement('dl');
  dl.className = 'fields';
  const row = (k, v, note) => {
    if (!v) return;
    const d = document.createElement('div');
    const dt = document.createElement('dt'); dt.textContent = k;
    const dd = document.createElement('dd'); dd.appendChild(numNode(v));
    if (note) { const n = document.createElement('span'); n.className = 'src-note'; n.textContent = ` (${note})`; dd.appendChild(n); }
    d.append(dt, dd); dl.appendChild(d);
  };
  const fd = tr('from_desc');
  row(tr('f_type'), CT[LANG][job.ct]);
  row(tr('f_dur'), localizeDerived('dur', job.dur), fd);
  row(tr('f_dl'), fmtDate(job.dl) ? new Intl.DateTimeFormat(LOCALE(), { timeZone: 'UTC', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(job.dl)) : '', fd);
  if (salState(job) === 'stated') row(tr('f_sal'), localizeDerived('sal', job.sal), job.salq ? fd : '');
  else row(tr('f_sal'), tr('sal_unstated'));
  row(tr('f_hrs'), localizeDerived('hrs', job.hrs), fd);
  const benRaw = Array.isArray(job.benefits) ? job.benefits.filter(Boolean).join(tr('sep')) : (job.benefits || '');
  if (benRaw) row(tr('f_ben'), benRaw);
  card.appendChild(dl);

  let clampTarget = null;
  if (job.reqs && job.reqs.length) {
    const reqs = document.createElement('div');
    reqs.className = 'reqs';
    const label = document.createElement('span');
    label.className = 'req-label';
    label.textContent = tr('reqs');
    reqs.appendChild(label);
    const ul = document.createElement('ul');
    ul.setAttribute('dir', 'ltr');
    ul.setAttribute('lang', 'en');
    for (const r of job.reqs) {
      const li = document.createElement('li');
      li.textContent = r;
      ul.appendChild(li);
    }
    reqs.appendChild(ul);
    card.appendChild(reqs);
    clampTarget = { block: reqs, long: (job.reqs || []).length > 4 || (job.reqs || []).join(' ').length > 260 };
  } else if (job.snip) {
    const p = document.createElement('p');
    p.className = 'snip';
    const lab = document.createElement('span');
    lab.textContent = tr('snip_label') + ' ';
    const body = document.createElement('bdi');
    body.dir = 'auto';
    body.textContent = cleanSnip(job.snip);
    p.append(lab, body);
    card.appendChild(p);
    clampTarget = { block: p, long: (job.snip || '').length > 260 };
  }

  const foot = document.createElement('div');
  foot.className = 'card-foot';
  if (job.src === 'adzuna') {
    const at = document.createElement('a');
    at.className = 'attrib';
    at.href = 'https://www.adzuna.com';
    at.target = '_blank';
    at.rel = 'noopener noreferrer';
    at.textContent = 'Jobs by Adzuna';
    foot.appendChild(at);
  }
  if (date) {
    const d = document.createElement('span');
    d.textContent = tr('posted', date);
    foot.appendChild(d);
  }

  const actions = document.createElement('div');
  actions.className = 'card-actions';

  if (options.savedView) {
    const rm = document.createElement('button');
    rm.type = 'button';
    rm.className = 'btn save on';
    rm.innerHTML = `<span class="ico" aria-hidden="true">★</span> ${tr('remove')}`;
    rm.setAttribute('aria-label', tr('aria_remove', job.t));
    rm.addEventListener('click', () => removeSaved(job));
    actions.appendChild(rm);
  } else {
    const save = document.createElement('button');
    save.type = 'button';
    save.className = 'btn save' + (saved ? ' on' : '');
    save.setAttribute('aria-pressed', saved ? 'true' : 'false');
    save.innerHTML = saved
      ? `<span class="ico" aria-hidden="true">★</span> ${tr('saved_on')}`
      : `<span class="ico" aria-hidden="true">☆</span> ${tr('save')}`;
    save.setAttribute('aria-label', saved ? tr('aria_remove', job.t) : tr('aria_save', job.t));
    save.addEventListener('click', () => toggleSaved(job));
    actions.appendChild(save);
  }

  const aff = (window.MONETIZE_API && window.MONETIZE_API.affiliateFor) ? window.MONETIZE_API.affiliateFor(job) : null;
  if (aff) {
    const am = document.createElement('span');
    am.className = 'mark';
    am.textContent = tr('aff_mark');
    marks.appendChild(am);
  }
  if (window.ACC && window.ACC.openJob) {
    const det = document.createElement('button');
    det.type = 'button';
    det.className = 'btn line';
    det.textContent = tr('details');
    det.addEventListener('click', () => window.ACC.openJob(job));
    actions.appendChild(det);
  }

  const a = document.createElement('a');
  a.className = 'btn secondary open apply';
  a.href = (aff && aff.url) ? aff.url : job.url;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  a.textContent = tr('apply') + ' ↗';
  a.setAttribute('aria-label', tr('apply') + ' — ' + titleOf(job));
  actions.appendChild(a);

  foot.appendChild(actions);
  card.appendChild(foot);
  if (clampTarget) clampBlock(card, clampTarget.block, clampTarget.long, foot);
  return card;
}

function emptySaved() {
  const c = document.createElement('div');
  c.className = 'callout empty';
  c.innerHTML = tr('empty_saved');
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'btn secondary';
  b.textContent = tr('go_jobs');
  b.addEventListener('click', () => switchView('jobs'));
  c.appendChild(b);
  return c;
}

/* ---------------------------------------------------------- الرسم */

function renderSavedCount() {
  el('saved-count').textContent = num(SAVED.length);
  el('tab-saved').classList.toggle('has-saved', SAVED.length > 0);
}

function renderSaved() {
  const list = el('saved-list');
  list.textContent = '';
  const note = el('saved-note');
  if (!SAVED.length) {
    note.textContent = tr('none_saved');
    list.appendChild(emptySaved());
    return;
  }
  note.textContent = storageOk ? tr('saved_note', num(SAVED.length)) : tr('saved_note_bad', num(SAVED.length));
  for (const job of SAVED) list.appendChild(jobCard(job, { savedView: true }));
}

function renderElig(pool) {
  const host = el('elig-chips');
  if (!host) return;
  const n = { sponsored: 0, relocation: 0, remote: 0, unstated: 0 };
  for (const j of pool) n[eligOf(j).status]++;
  host.textContent = '';
  const opts = [['', tr('elig_all'), pool.length], ['sponsored', tr('elig_sponsored'), n.sponsored], ['relocation', tr('elig_relocation'), n.relocation], ['remote', tr('elig_remote'), n.remote], ['unstated', tr('elig_unstated'), n.unstated]];
  for (const [key, label, count] of opts) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn chip' + (state.elig === key ? ' selected' : '');
    b.setAttribute('aria-pressed', state.elig === key ? 'true' : 'false');
    b.textContent = `${label} (${num(count)})`;
    b.addEventListener('click', () => { state.elig = key; state.shown = PAGE; render(); });
    host.appendChild(b);
  }
}

function render() {
  if (!DATA) return;
  el('fact').textContent = tr('fact', num(DATA.stats.total), Object.keys(DATA.stats.bySource).length);
  const btn = el('country-btn');
  btn.hidden = state.country === null;
  if (state.country !== null) btn.textContent = tr('country_btn', countryName(state.country));

  const mf = el('match-filter');
  if (mf) {
    const ok = !!(window.ACC && window.ACC.hasProfile && window.ACC.hasProfile());
    mf.hidden = !ok;
    if (ok) {
      const n = scoped().filter((j) => window.ACC.matchFilter(j)).length;
      const host = el('match-chips');
      host.textContent = '';
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn chip' + (state.match ? ' selected' : '');
      b.textContent = tr('match_filter', num(n));
      b.setAttribute('aria-pressed', state.match ? 'true' : 'false');
      b.addEventListener('click', () => { state.match = !state.match; state.shown = PAGE; render(); });
      host.appendChild(b);
    }
  }

  if (state.country !== null) {
    const base = scoped();
    renderChips(el('type-chips'), typeChips(base), state.ct, 6, (v) => { state.ct = v; state.shown = PAGE; render(); }, 'type');
    renderChips(el('spec-chips'), specChips(base), state.spec, 4, (v) => { state.spec = v; state.shown = PAGE; render(); }, 'spec');

    renderElig(filtered(true));
    const all = filtered();
    el('count').textContent = state.remote
      ? tr('count_remote', num(all.length))
      : (all.length === base.length
        ? tr('count_all', countryName(state.country), num(all.length))
        : tr('count_part', num(all.length), num(base.length), countryName(state.country)));
    el('coverage-note').hidden = true;

    const list = el('list');
    list.textContent = '';
    if (!all.length && base.length) {
      const c = document.createElement('div');
      c.className = 'callout';
      c.innerHTML = state.match ? tr('match_none') : tr('no_results');
      list.appendChild(c);
    } else {
      for (const job of all.slice(0, state.shown)) list.appendChild(jobCard(job));
    }
    const remaining = all.length - Math.min(state.shown, all.length);
    const more = el('more');
    more.hidden = remaining <= 0;
    more.textContent = tr('show_more', Math.min(PAGE, remaining), num(remaining));
    el('reset').hidden = !(state.ct !== 'all' || state.spec !== 'all' || state.query || state.loc || state.elig);
  }

  renderSavedCount();
  renderSaved();
  if (window.FEAT) window.FEAT.afterRender();
}

function renderSources() {
  const ul = el('sources');
  ul.textContent = '';
  for (const [key, n] of Object.entries(DATA.stats.bySource).sort((a, b) => b[1] - a[1])) {
    const li = document.createElement('li');
    const name = document.createElement('span');
    name.textContent = DATA.labels[key] || key;
    const detail = document.createElement('span');
    detail.className = 'src-detail';
    detail.textContent = (LANG === 'en' ? SOURCE_DETAIL_EN[key] : SOURCE_DETAIL[key]) || tr('src_unknown');
    const val = document.createElement('span');
    val.className = 'src-count';
    val.textContent = num(n);
    li.append(name, detail, val);
    ul.appendChild(li);
  }

  const failed = (DATA.sources || []).filter((s) => s && s.ok === false);
  const note = el('refresh-note');
  if (failed.length) {
    note.textContent = tr('refresh_failed', failed.map((x) => DATA.labels[x.src] || x.src).join(tr('sep')));
  } else {
    note.textContent = tr('refresh_ok');
  }
}

function switchView(view) {
  state.view = view;
  const picking = view === 'jobs' && state.country === null;
  el('view-picker').hidden = !picking;
  el('view-jobs').hidden = view !== 'jobs' || picking;
  el('view-saved').hidden = view !== 'saved';
  const av = el('view-account'); if (av) av.hidden = view !== 'account';
  const ab = el('account-btn'); if (ab) ab.classList.toggle('selected', view === 'account');
  el('tab-jobs').classList.toggle('selected', view === 'jobs');
  el('tab-saved').classList.toggle('selected', view === 'saved');
  el('tab-jobs').setAttribute('aria-selected', view === 'jobs' ? 'true' : 'false');
  el('tab-saved').setAttribute('aria-selected', view === 'saved' ? 'true' : 'false');
  if (picking) renderPicker();
  if (view === 'saved') window.scrollTo({ top: 0, behavior: 'smooth' });
}

el('q').addEventListener('input', (e) => { state.query = e.target.value; state.shown = PAGE; render(); });
el('loc').addEventListener('input', (e) => { state.loc = e.target.value; state.shown = PAGE; render(); });
el('country-q').addEventListener('input', renderPicker);
el('more').addEventListener('click', () => { state.shown += PAGE; render(); });
el('reset').addEventListener('click', () => {
  state.query = ''; state.loc = ''; state.ct = 'all'; state.spec = 'all'; state.shown = PAGE; state.match = false; state.remote = false; state.level = ''; state.special = ''; state.salary = ''; state.fresh = false; state.elig = '';
  el('q').value = ''; el('loc').value = '';
  render();
});
el('country-btn').addEventListener('click', () => { state.country = null; switchView('jobs'); render(); });
el('tab-jobs').addEventListener('click', () => switchView('jobs'));
el('tab-saved').addEventListener('click', () => switchView('saved'));

function applyStatic() {
  const root = document.documentElement;
  root.lang = LANG;
  root.dir = LANG === 'en' ? 'ltr' : 'rtl';
  document.title = tr('title');
  document.querySelectorAll('[data-i18n]').forEach((n) => { n.textContent = tr(n.dataset.i18n); });
  document.querySelectorAll('[data-i18n-html]').forEach((n) => { n.innerHTML = tr(n.dataset.i18nHtml); });
  document.querySelectorAll('[data-i18n-ph]').forEach((n) => { n.placeholder = tr(n.dataset.i18nPh); });
  el('lang-btn').textContent = tr('lang_btn');
  el('lang-btn').lang = LANG === 'en' ? 'ar' : 'en';
}

function renderClosing() {
  if (!DATA) return;
  const stamp = fmtStamp(DATA.generatedAt);
  el('closing').textContent = stamp ? tr('closing', stamp) : tr('closing_short');
  if (window.MONETIZE_API) {
    const pc = el('partner-cards');
    if (pc) {
      const partners = window.MONETIZE_API.partnerCards();
      pc.textContent = '';
      if (partners.length) {
        for (const partner of partners) {
          const link = document.createElement('a');
          link.className = 'btn chip';
          link.href = partner.url;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          link.textContent = partner.name || tr('aff_mark');
          pc.appendChild(link);
        }
        pc.hidden = false;
      } else {
        pc.hidden = true;
      }
      const pb = el('partner-block');
      if (pb) pb.hidden = !partners.length;
    }
    window.MONETIZE_API.mountAds(el('ad-slot'), 'home');
  }
}

function setLang(next) {
  LANG = next;
  try { localStorage.setItem(LANG_KEY, LANG); } catch { /* التخزين غير متاح */ }
  applyStatic();
  if (DATA) {
    renderClosing();
    renderSources();
    render();
    switchView(state.view);
  }
}

el('lang-btn').addEventListener('click', () => setLang(LANG === 'en' ? 'ar' : 'en'));
applyStatic();

fetch('data.json')
  .then((r) => r.json())
  .then((d) => {
    const before = (d.jobs || []).length;
    d.jobs = dedupeJobs(d.jobs || []);
    d.dupRemoved = before - d.jobs.length;
    if (d.stats) d.stats.total = d.jobs.length;
    DATA = d;
    migrateSaved();
    renderClosing();
    renderSources();
    const remembered = loadCountry();
    const counts = countryCounts();
    const fallback = (counts.get('EG') || 0) > 0 ? 'EG' : 'all';
    state.country = remembered && (remembered === 'all' || DATA.country[remembered]) ? remembered : fallback;
    /* روابط قابلة للمشاركة: ?c=EG&remote=1&spec=… */
    try {
      const qs = new URLSearchParams(location.search);
      const c = (qs.get('c') || '').toUpperCase();
      if (c === 'ALL') state.country = 'all';
      else if (c && DATA.country[c]) state.country = c;
      if (qs.get('remote') === '1') state.remote = true;
      const sp = qs.get('spec');
      if (sp) state.spec = sp;
    } catch { /* لا معاملات */ }
    render();
    switchView('jobs');
  })
  .catch((err) => {
    el('closing').textContent = tr('load_fail');
    console.error(err);
  });

/* تكشف الواجهة ما يحتاجه ملف الحساب، دون تغيير أي سلوك قائم. */
window.JOBS = { get DATA() { return DATA; }, jobKey, state, render, switchView, jobCard, placeText, isSaved, toggleSaved, numNode, cleanSnip, titleOf, hasWord, levelOf, isDollar, isVisa, jobCountry, remoteCount, salState, isFresh, dedupeJobs, filtered, specLabel, CT, companyVerified, isAts: (job) => !!(job.v && job.v.kind === 'ats'),
  countryName, fmtDate, specLabel, get LANG() { return LANG; }, tr, suspicion, isFeed, badgeOk, badgeHost, hostOf };
/* واجهة مستقلة بدون مكتبات: اختيار دولة، بحث بالكلمة والموقع، نوع العقد والتخصص، ومحفوظاتي.
   اللغة: عربي (افتراضي، RTL) وإنجليزي (LTR)، يُحفظ اختيار الزائر. تُترجم الواجهة فقط؛
   عناوين الوظائف ووصفها تبقى بلغة صاحب الإعلان. */
const LANG_KEY = 'jobs:lang:v1';

const I18N = {
  ar: {
    title: 'وظائف من كل العالم في مكان واحد', brand: 'وظائف', tab_jobs: 'الوظائف', tab_saved: 'محفوظاتي',
    h1: 'وظائف من كل العالم، في مكان واحد',
    intro: 'إعلانات حقيقية من مصادر مفتوحة ولوحات شركات حول العالم. اختر الدولة من القائمة: مصر أولاً، ثم بقية الدول العربية، ثم بقية العالم، أو ابحث في «كل العالم». كل إعلان فيه رابط مباشر إلى الأصل. يعجبك إعلان؟ اضغط «احفظ» وترجع له من «محفوظاتي».',
    pick_title: 'اختر الدولة', pick_search: 'ابحث عن دولة', pick_ph: 'مثال: مصر، الإمارات، ألمانيا',
    filter_title: 'تصفية', filter_btn: 'تصفية', how_it_works: 'كيف يعمل الموقع؟',
    kpi_jobs: 'إعلان', kpi_countries: 'دولة فيها إعلانات', kpi_sources: 'مصدر إعلانات', kpi_remote: 'عن بُعد', q_label: 'الوظيفة أو الشركة', q_ph: 'مثال: engineer، nurse، مبيعات',
    loc_label: 'المدينة أو الموقع', loc_ph: 'مثال: القاهرة، دبي، الرياض', type_label: 'نوع العقد', spec_label: 'التخصص',
    results: 'النتائج', apply: 'قدّم', verified_word: 'موثّق', verified_company_why: 'الشركة موثّقة: موقعها الرسمي على الدومين ده فيه إيميل تواصل بنفس الدومين، اتأكدنا منه. العلامة مش بتتشرى ومش بتتطلب.', reset: 'إعادة ضبط التصفية', src_title: 'من أين تأتي الإعلانات', about_src: 'عن المصادر',
    about_body: 'الموقع يعرض إعلانات من مصادر مفتوحة وواجهات عامة ولوحات شركات (Greenhouse وSmartRecruiters وAshby وLever وWorkable) تُنقل من آخر مسح كامل وتُحذف الإعلانات الأقدم من 150 يوماً، مع خلاصات العمل عن بُعد. قائمة الدول تُبنى من البيانات نفسها: تظهر الدولة إذا كان فيها إعلان واحد على الأقل، فلا قوائم فارغة. مفاتيح الواجهات محفوظة كأسرار في خدمة التحديث اليومي ولا تصل إلى متصفحك. لا نستخدم LinkedIn أو Indeed ولا نتجاوز شروط أي موقع، والصفحة لا ترسل أي طلب وظيفة: كل رابط ينقلك إلى الإعلان الأصلي.',
    badge_label: 'تحقّقنا من رابط التقديم', badge_why: 'ما الذي تحقّقنا منه',
    badge_body: (h) => `رابط التقديم في هذا الإعلان يفتح على نطاق الشركة نفسه (${h})، واسم الشركة يطابق هذا النطاق، والنطاق يعمل. هذا تحقّق من الرابط والاسم فقط، وليس شهادة بأن الشركة جيدة أو أن الإعلان ما زال مفتوحاً.`,
    no_title: 'إعلان بدون عنوان', snip_label: 'من الوصف:',
    src_mark_direct: 'من موقع الشركة', src_mark_feed: 'من مجمّع إعلانات', src_mark_ats: 'عبر نظام تقديم الشركة',
    src_mark_body: (s) => `هذا الإعلان وصلنا عبر ${s}. العلامة تخبرك من أين جاء الإعلان، لا أكثر.`,
    flag_text: 'راجع الإعلان قبل ما تقدم',
    flag_body: (r) => `لاحظنا في هذا الإعلان: ${r}. قد يكون طبيعياً، لكن راجعه بنفسك قبل أن ترسل أي بيانات.`,
    susp_company: 'الشركة غير مذكورة', susp_loc: 'لا يوجد موقع محدد', susp_mail: 'وسيلة تواصل على بريد مجاني', susp_title: 'العنوان محشوّ بكلمات لا علاقة لها بالوظيفة',
    details: 'التفاصيل', more_text: 'المزيد', less_text: 'أقل', match_chip: (n) => `تطابق ${n}%`,
    match_why: (w) => `كلمات من سيرتك: ${w}`,
    match_why_parts: (w) => `عوامل أخرى: ${w}`,
    tools_btn: 'أدوات مجانية',
    remote_label: 'العمل عن بُعد', level_label: 'مستوى الخبرة',
    level_note: 'المستوى مقروء من عنوان الإعلان نفسه: تدريب، مبتدئ، خبير. وما لا يقوله العنوان لا نخمّنه.',
    elig_label: 'يقبل متقدمين من خارج الدولة', elig_all: 'الكل', elig_sponsored: 'تأشيرة مذكورة', elig_relocation: 'دعم انتقال', elig_remote: 'عن بُعد من أي مكان', elig_unstated: 'غير مذكورة',
    elig_note: 'أغلب الإعلانات لا تذكر ذلك أصلاً، فالأرقام الصغيرة هي الواقع وليست خطأً. «غير مذكورة» لا تعني الرفض ولا القبول: تأكد من صفحة الإعلان.',
    tag_sponsored: 'تأشيرة مذكورة', tag_relocation: 'دعم انتقال', tag_remote: 'عن بُعد', tag_unstated: 'غير مذكورة',
    why_sponsored: (p) => `ذكر الإعلان: «${p}»`, why_relocation: (p) => `ذكر الإعلان: «${p}» (دعم انتقال، لا تأشيرة)`, why_remote: (p) => `الموقع في الإعلان: «${p}»`,
    dollar_title: 'وظائف عن بُعد بالدولار', visa_title: 'إعلانات تذكر التأشيرة',
    alerts_title: 'تنبيهاتي (في هذا المتصفح)',
    alerts_note: 'التنبيهات محفوظة في هذا المتصفح فقط: نقارنها بالإعلانات عند كل زيارة ونخبرك بالجديد. لا بريد، ولا رسائل، ولا نطلب رقمك.',
    alert_q: 'كلمة في الوظيفة', alert_q_ph: 'مثال: accountant، nurse', alert_country: 'الدولة', alert_spec: 'التخصص',
    alert_remote: 'عن بُعد فقط', alert_add: 'أضف تنبيهاً',
    places_title: 'صفحات الدول والتخصصات',
    places_note: 'لكل دولة صفحتها، ولكل تخصص صفحته: نفس الإعلانات، بروابطها الأصلية، في صفحة مستقلة تُشارَك بسهولة.',
    places_countries: 'صفحات الدول', places_specs: 'صفحات التخصصات',
    svc_link: 'خدماتنا', promote_link: 'روّج إعلانك', prov_nav: 'الحرفيون', post_btn: 'انشر وظيفة', aff_mark: 'رابط شريك', aff_note: 'هذا الرابط عبر شريك، ولا يغيّر شيئاً في الإعلان.',
    lang_btn: 'EN', seekers_btn: 'للباحثين عن شغل', match_label: 'مطابقة ملفك',
    match_filter: (n) => `وظائف تناسبك (${n})`,
    match_none: '<strong>لا شيء يطابق ملفك الآن</strong><p>ما فيه إعلان في هذه الدولة يطابق وظيفتك أو تخصصك في الوقت الحالي. جرّب دولة أخرى، أو أطفئ «وظائف تناسبك» لتشوف كل الإعلانات.</p>',
    all_world: 'كل العالم', all_specs: 'كل التخصصات', all_types: 'كل الأنواع',
    g_egypt: 'مصر', g_gulf: 'الخليج', g_levant: 'المشرق', g_na: 'شمال أفريقيا', g_horn: 'القرن الأفريقي', g_rest: 'بقية العالم', pick_lead: 'مصر أولاً، ثم بقية الدول العربية، ثم بقية العالم. تظهر فقط الدول التي فيها إعلانات.',
    less: 'أقل', more_n: (n) => `المزيد (${n})`,
    remote_many: 'عن بُعد، دول كثيرة', loc_unknown: 'موقع غير محدد', and_n_other: (a, n) => `${a} و${n} دول أخرى`,
    and2: (a, b) => `${a} و${b}`, remote_from: (x) => `عن بُعد — متاح من ${x}`, remote_from_n: (n) => `عن بُعد — متاح من ${n} دول`,
    sep: '، ', no_company: 'شركة غير مذكورة',
    fresh_mark: 'جديد', sal_unstated: 'غير معلن', salary_label: 'الراتب', fresh_label: 'تاريخ النشر',
    salary_all: 'أي راتب', salary_stated: 'راتب مذكور', salary_none: 'راتب غير معلن',
    fresh_all: 'أي تاريخ', fresh_only: 'خلال 7 أيام',
    scope_title: 'النطاق', scope_country: (c, n) => `في ${c} (${n})`, scope_remote: (n) => `عن بُعد (${n})`, scope_all: (n) => `كل العالم (${n})`,
    level_fix_title: 'المستوى حسب عنوان الإعلان', level_fix_note: 'إن كان العنوان لا يعكس المستوى، صحّحه هنا. التصحيح يبقى في هذا المتصفح.', level_fix_none: 'غير محدد', level_fix_saved: 'حُفظ التصحيح',
    f_type: 'نوع الوظيفة', f_dur: 'مدة العقد', f_dl: 'آخر موعد للتقديم', f_sal: 'الراتب', f_hrs: 'ساعات العمل', f_loc: 'الموقع', f_ben: 'المزايا',
    from_desc: 'من الوصف', reqs: 'المتطلبات', from_desc_quote: (s) => `من الوصف: ${s}`,
    source: (s) => `المصدر: ${s}`, posted: (d) => `نُشر ${d}`,
    remove: 'إزالة', saved_on: 'محفوظ', save: 'احفظ',
    aria_remove: (t) => `إزالة «${t}» من محفوظاتي`, aria_save: (t) => `احفظ «${t}» في محفوظاتي`,
    open_job: 'افتح الإعلان',
    empty_saved: '<strong>محفوظاتي فاضية</strong><p>اضغط «احفظ» على أي إعلان ويرجع لك هنا. المحفوظات تُخزَّن في هذا المتصفح على هذا الجهاز، فلا تحتاج حساباً ولا تسجيل دخول.</p>',
    go_jobs: 'روح للوظائف', none_saved: 'لا يوجد شيء محفوظ بعد.',
    saved_note: (n) => `${n} إعلان محفوظ على هذا الجهاز. الإعلانات المحفوظة تبقى هنا حتى لو اختفت من قائمة اليوم.`,
    saved_note_bad: (n) => `${n} إعلان محفوظ، لكن المتصفح رفض التخزين الدائم فستضيع المحفوظات عند إغلاق الصفحة.`,
    fact: (n, s) => `${n} إعلان من ${s} مصدراً مفتوحاً`, country_btn: (c) => `الدولة: ${c} · تغيير`,
    count_all: (c, n) => `الإعلانات في ${c}: ${n}`, count_part: (n, t, c) => `تطابق ${n} من ${t} إعلاناً في ${c}`,
    count_remote: (n) => `${n} إعلاناً عن بُعد من كل العالم`,
    remote_line: (n) => `وظائف عن بُعد لا تُحسب داخل عدد الدولة: ${n} إعلاناً، متاحة من أي مكان.`,
    remote_line_btn: 'اعرضها',
    no_results: '<strong>لا نتائج</strong><p>لا يوجد إعلان يطابق هذه التصفية. جرّب كلمة أو موقعاً آخر، أو أعد ضبط التصفية.</p>',
    show_more: (a, r) => `أظهر ${a} إعلاناً آخر (باقي ${r})`,
    src_unknown: 'مصدر مفتوح',
    refresh_failed: (l) => `لم يُحدَّث اليوم: ${l}. نعرض نسختها من آخر تحديث ناجح، وباقي المصادر محدَّثة.`,
    refresh_ok: 'كل المصادر تحدّثت في آخر تشغيل.',
    closing: (s) => `آخر تحديث للبيانات: ${s} بتوقيت جهازك. الأعداد كما وردت لحظة السحب، وقد تُغلق بعض الإعلانات أو تُحدَّث بعد ذلك. القائمة تعرض الدول التي فيها إعلانات فقط. الصفحة لا ترسل أي طلب وظيفة: كل رابط ينقلك إلى الإعلان الأصلي في نافذة جديدة.`,
    closing_short: 'الصفحة لا ترسل أي طلب وظيفة: كل رابط ينقلك إلى الإعلان الأصلي في نافذة جديدة.',
    load_fail: 'تعذّر تحميل البيانات. شغّل الصفحة من خادم محلي (python3 -m http.server) وليس بفتح الملف مباشرة.',
  },
  en: {
    title: 'Jobs from around the world, in one place', brand: 'Jobs', tab_jobs: 'Jobs', tab_saved: 'Saved',
    h1: 'Jobs from around the world, in one place',
    intro: 'Real listings from open sources and company job boards worldwide. Pick a country: Egypt first, then the rest of the Arab countries, then the rest of the world, or search across all countries. Every listing links straight to the original. Like one? Tap "Save" and come back to it under "Saved".',
    pick_title: 'Choose a country', pick_search: 'Search for a country', pick_ph: 'e.g. Egypt, UAE, Germany',
    filter_title: 'Filters', filter_btn: 'Filters', how_it_works: 'How the site works',
    kpi_jobs: 'listings', kpi_countries: 'countries with listings', kpi_sources: 'listing sources', kpi_remote: 'remote', q_label: 'Job title or company', q_ph: 'e.g. engineer, nurse, sales',
    loc_label: 'City or location', loc_ph: 'e.g. Cairo, Dubai, Riyadh', type_label: 'Contract type', spec_label: 'Category',
    results: 'Results', apply: 'Apply', verified_word: 'Verified', verified_company_why: 'Verified company: its own site on this domain publishes a contact email on the same domain, and we checked it. The mark cannot be bought or requested.', reset: 'Reset filters', src_title: 'Where the listings come from', about_src: 'About the sources',
    about_body: 'This site shows listings from open sources, public APIs and company job boards (Greenhouse, SmartRecruiters, Ashby, Lever, Workable) carried over from the last full scan with listings older than 150 days dropped, plus open remote-work feeds. The country list is built from the data itself: a country appears when it has at least one listing, so there are no empty lists. The API keys are kept as secrets in the daily refresh job and never reach your browser. We do not use LinkedIn or Indeed and do not bypass any site\'s terms. This page does not submit any application: every link takes you to the original listing.',
    badge_label: 'Apply link checked', badge_why: 'What we checked',
    badge_body: (h) => `The apply link in this listing opens on the company's own domain (${h}), the company name matches that domain, and the domain resolves. That is a check of the link and the name only, not a promise that the company is good or that the job is still open.`,
    no_title: 'Listing without a title', snip_label: 'From the description:',
    src_mark_direct: 'From the company site', src_mark_feed: 'From an aggregator feed', src_mark_ats: "Via the company's applicant system",
    src_mark_body: (s) => `This listing reached us through ${s}. The marker tells you where it came from, nothing more.`,
    flag_text: 'Check this listing before you apply',
    flag_body: (r) => `We noticed: ${r}. It may be fine, but read it yourself before you send anyone your details.`,
    susp_company: 'the company is not named', susp_loc: 'no location given', susp_mail: 'contact on a free email domain', susp_title: 'the title is stuffed with unrelated keywords',
    details: 'Details', match_chip: (n) => `${n}% match`,
    match_why: (w) => `Words from your CV: ${w}`,
    match_why_parts: (w) => `Other factors: ${w}`,
    tools_btn: 'Free tools',
    remote_label: 'Remote work', level_label: 'Experience level',
    level_note: 'The level is read from the job title itself: internship, junior, senior. What the title does not say, we do not guess.',
    elig_label: 'Accepts applicants from abroad', elig_all: 'All', elig_sponsored: 'Visa mentioned', elig_relocation: 'Relocation support', elig_remote: 'Remote, open anywhere', elig_unstated: 'Not stated',
    elig_note: 'Most listings do not say, so the small numbers are the data, not a bug. "Not stated" means neither a yes nor a no: check the listing page.',
    tag_sponsored: 'Visa mentioned', tag_relocation: 'Relocation support', tag_remote: 'Remote', tag_unstated: 'Not stated',
    why_sponsored: (p) => `The listing says: "${p}"`, why_relocation: (p) => `The listing says: "${p}" (relocation help, not a visa)`, why_remote: (p) => `Location in the listing: "${p}"`,
    dollar_title: 'Remote jobs paid in dollars', visa_title: 'Listings that mention a visa',
    alerts_title: 'My alerts (in this browser)',
    alerts_note: 'Alerts stay in this browser: we compare them with the listings on each visit and tell you what is new. No email, no messages, no phone number.',
    alert_q: 'Keyword', alert_q_ph: 'e.g. accountant, nurse', alert_country: 'Country', alert_spec: 'Specialty',
    alert_remote: 'Remote only', alert_add: 'Add alert',
    places_title: 'Country and specialty pages',
    places_note: 'Every country and every specialty has its own page: the same listings, with their original links, easy to share.',
    places_countries: 'Country pages', places_specs: 'Specialty pages',
    svc_link: 'Our services', promote_link: 'Promote a job', prov_nav: 'Tradespeople', post_btn: 'Post a job', aff_mark: 'Partner link', aff_note: 'This link goes through a partner; the listing itself is unchanged.',
    lang_btn: 'عربي', seekers_btn: 'For job seekers', match_label: 'Match my profile',
    match_filter: (n) => `Jobs that fit me (${n})`,
    match_none: '<strong>Nothing matches your profile right now</strong><p>No listing in this country fits your role or field at the moment. Try another country, or switch off "Jobs that fit me" to see every listing.</p>',
    all_world: 'All countries', all_specs: 'All categories', all_types: 'All types',
    g_egypt: 'Egypt', g_gulf: 'The Gulf', g_levant: 'The Levant', g_na: 'North Africa', g_horn: 'Horn of Africa', g_rest: 'Rest of the world', pick_lead: 'Egypt first, then the rest of the Arab countries, then the rest of the world. Only countries with listings are shown.',
    less: 'Less', more_n: (n) => `More (${n})`,
    remote_many: 'Remote, many countries', loc_unknown: 'Location not specified', and_n_other: (a, n) => `${a} and ${n} other countries`,
    and2: (a, b) => `${a} and ${b}`, remote_from: (x) => `Remote, available from ${x}`, remote_from_n: (n) => `Remote, available from ${n} countries`,
    sep: ', ', no_company: 'Company not stated',
    fresh_mark: 'New', sal_unstated: 'Not stated', salary_label: 'Salary', fresh_label: 'Posted',
    salary_all: 'Any salary', salary_stated: 'Salary stated', salary_none: 'No salary stated',
    fresh_all: 'Any date', fresh_only: 'Last 7 days',
    scope_title: 'Scope', scope_country: (c, n) => `In ${c} (${n})`, scope_remote: (n) => `Remote (${n})`, scope_all: (n) => `Worldwide (${n})`,
    level_fix_title: 'Level read from the title', level_fix_note: 'If the title does not reflect the level, correct it here. The correction stays in this browser.', level_fix_none: 'Not stated', level_fix_saved: 'Correction saved',
    f_type: 'Job type', f_dur: 'Contract length', f_dl: 'Application deadline', f_sal: 'Salary', f_hrs: 'Working hours', f_loc: 'Location', f_ben: 'Benefits',
    from_desc: 'from the description', reqs: 'Requirements', from_desc_quote: (s) => `From the description: ${s}`,
    source: (s) => `Source: ${s}`, posted: (d) => `Posted ${d}`,
    remove: 'Remove', saved_on: 'Saved', save: 'Save',
    aria_remove: (t) => `Remove "${t}" from saved`, aria_save: (t) => `Save "${t}"`,
    open_job: 'Open listing',
    empty_saved: '<strong>Nothing saved yet</strong><p>Tap "Save" on any listing and it shows up here. Saved jobs are stored in this browser on this device, so you need no account or sign-in.</p>',
    go_jobs: 'Go to jobs', none_saved: 'Nothing saved yet.',
    saved_note: (n) => `${n} saved on this device. Saved listings stay here even after they drop off today's list.`,
    saved_note_bad: (n) => `${n} saved, but the browser refused permanent storage, so they will be lost when you close the page.`,
    fact: (n, s) => `${n} listings from ${s} open sources`, country_btn: (c) => `Country: ${c} · Change`,
    count_all: (c, n) => `Listings in ${c}: ${n}`, count_part: (n, t, c) => `${n} of ${t} listings match in ${c}`,
    count_remote: (n) => `${n} remote listings from anywhere`,
    remote_line: (n) => `Remote listings are not counted in the country figure: ${n} of them, open from anywhere.`,
    remote_line_btn: 'Show them',
    no_results: '<strong>No results</strong><p>No listing matches these filters. Try another keyword or location, or reset the filters.</p>',
    show_more: (a, r) => `Show ${a} more (${r} left)`,
    src_unknown: 'Open source',
    refresh_failed: (l) => `Not refreshed today: ${l}. We show their copy from the last successful refresh; the other sources are up to date.`,
    refresh_ok: 'All sources were updated in the last run.',
    closing: (s) => `Data last updated: ${s} (your device time). Counts are as returned at fetch time; some listings may close or change afterwards. The list shows only countries that have listings. This page does not submit any application: every link opens the original listing in a new tab.`,
    closing_short: 'This page does not submit any application: every link opens the original listing in a new tab.',
    load_fail: 'Could not load the data. Run the page from a local server (python3 -m http.server), not by opening the file directly.',
  },
};

const SPEC_EN = {
  'هندسة البرمجيات': 'Software engineering', 'تخصصات أخرى': 'Other fields', 'المبيعات وتطوير الأعمال': 'Sales and business development',
  'البيانات والذكاء الاصطناعي': 'Data and AI', 'العمليات والإدارة': 'Operations and management', 'التسويق والمحتوى': 'Marketing and content',
  'المالية والمحاسبة': 'Finance and accounting', 'دعم العملاء': 'Customer support', 'إدارة المنتج': 'Product management',
  'الموارد البشرية والتوظيف': 'HR and recruiting', 'الأمن السيبراني': 'Cybersecurity', 'القانون والامتثال': 'Legal and compliance', 'التصميم': 'Design',
};
const CT = {
  ar: { fulltime: 'دوام كامل', parttime: 'دوام جزئي', contract: 'عقد', temporary: 'مؤقت', internship: 'تدريب' },
  en: { fulltime: 'Full-time', parttime: 'Part-time', contract: 'Contract', temporary: 'Temporary', internship: 'Internship' },
};
const SOURCE_DETAIL_EN = {
  greenhouse: 'Company boards', smartrecruiters: 'Two company boards', workable: 'Company boards', ashby: 'Five company boards', lever: 'Two company boards',
  wwr: 'RSS feed', remoteok: 'Public API', arbeitnow: 'Public API', himalayas: 'Public API', remotive: 'Public API', jobicy: 'Public API',
  workingnomads: 'Public API', adzuna: 'API with attribution, 19 markets', jooble: 'Public API, one key per country',
};

let LANG = 'ar';
try { const v = localStorage.getItem(LANG_KEY); if (v === 'en' || v === 'ar') LANG = v; } catch { /* التخزين غير متاح */ }
const tr = (key, ...args) => {
  const v = (I18N[LANG] || I18N.ar)[key];
  return typeof v === 'function' ? v(...args) : v;
};
const specLabel = (ar) => (LANG === 'en' ? (SPEC_EN[ar] || ar) : ar);

/* قيم مشتقة من الوصف يولّدها السكربت بالعربية؛ تُعرَّب هنا للإنجليزية دون المساس بالبيانات. */
function localizeDerived(kind, v) {
  if (!v || LANG === 'ar') return v;
  if (kind === 'sal') return v.replace(/\s*سنوياً/, ' per year');
  if (kind === 'hrs') {
    const m = v.match(/^(\d+) ساعة (أسبوعياً|يومياً|شهرياً)$/);
    if (m) return `${m[1]} hours per ${m[2] === 'أسبوعياً' ? 'week' : m[2] === 'يومياً' ? 'day' : 'month'}`;
    return v === 'ورديات' ? 'Shift work' : v;
  }
  if (kind === 'dur') {
    const m = v.match(/^(\d+) (سنة|شهراً)$/);
    if (m) return `${m[1]} ${m[2] === 'سنة' ? (m[1] === '1' ? 'year' : 'years') : (m[1] === '1' ? 'month' : 'months')}`;
  }
  return v;
}

const PAGE = 24;
/* عالمي: مصر أولاً، ثم بقية الدول العربية، ثم بقية العالم بترتيب عدد الإعلانات.
   تظهر فقط الدولة التي فيها إعلان واحد على الأقل. */
const ARAB = ['EG','SA','AE','KW','QA','BH','OM','YE','JO','LB','SY','PS','IQ','MA','DZ','TN','LY','SD','MR','SO','DJ','KM'];
const ARAB_GROUPS = [
  { key: 'g_egypt', ccs: ['EG'] },
  { key: 'g_gulf', ccs: ['SA','AE','KW','QA','BH','OM','YE'] },
  { key: 'g_levant', ccs: ['JO','LB','SY','PS','IQ'] },
  { key: 'g_na', ccs: ['MA','DZ','TN','LY','SD','MR'] },
  { key: 'g_horn', ccs: ['SO','DJ','KM'] },
];
const SAVED_KEY = 'jobs:saved:v1';
const COUNTRY_KEY = 'jobs:country:v1';

const SOURCE_DETAIL = {
  greenhouse: 'لوحات شركات',
  smartrecruiters: 'لوحات شركتين',
  workable: 'لوحات شركات',
  ashby: 'لوحات 5 شركات',
  lever: 'لوحات شركتين',
  wwr: 'خلاصة RSS',
  remoteok: 'واجهة API عامة',
  arbeitnow: 'واجهة API عامة',
  himalayas: 'واجهة API عامة',
  remotive: 'واجهة API عامة',
  jobicy: 'واجهة API عامة',
  workingnomads: 'واجهة API عامة',
  adzuna: 'واجهة API بإسناد، 19 سوقاً',
  jooble: 'واجهة API عامة، مفتاح لكل دولة',
};

const el = (id) => document.getElementById(id);
const num = (n) => n.toLocaleString('en-US');

let DATA = null;
const state = { query: '', loc: '', country: null, ct: 'all', spec: 'all', shown: PAGE, view: 'jobs', match: false, remote: false, level: '', special: '', salary: '', fresh: false, elig: '' };

function loadCountry() {
  try { return localStorage.getItem(COUNTRY_KEY); } catch { return null; }
}
function saveCountry(v) {
  try { localStorage.setItem(COUNTRY_KEY, v); } catch { /* التخزين غير متاح */ }
}

/* ---------------------------------------------------------- محفوظاتي */

function loadSaved() {
  try {
    const raw = localStorage.getItem(SAVED_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr.filter((j) => j && j.url) : [];
  } catch (err) {
    console.warn('تعذّر قراءة المحفوظات', err);
    return [];
  }
}

let SAVED = loadSaved();
let storageOk = true;

function persistSaved() {
  try {
    localStorage.setItem(SAVED_KEY, JSON.stringify(SAVED));
  } catch (err) {
    storageOk = false;
    console.warn('تعذّر حفظ المحفوظات', err);
  }
}

const savedKey = (j) => j.key || jobKey(j);
const isSaved = (job) => { const k = jobKey(job); return SAVED.some((j) => savedKey(j) === k); };

/* المحفوظات القديمة بلا مفتاح: نعطيها مفتاحاً، ونحدّث نسخة الإعلان من القائمة الحالية (رابط التقديم الجديد)
   إن وُجدت. ما لم نجده اليوم يبقى كما هو بنسخته المحفوظة: غيابه من التحديث لا يعني أنه أُغلق. */
function migrateSaved() {
  if (!DATA || !SAVED.length) return;
  const byKey = new Map(DATA.jobs.map((j) => [jobKey(j), j]));
  const seen = new Set();
  const next = [];
  let changed = false;
  for (const s of SAVED) {
    const key = savedKey(s);
    if (seen.has(key)) { changed = true; continue; }
    seen.add(key);
    const cur = byKey.get(key);
    if (!s.key || (cur && cur.url !== s.url)) changed = true;
    next.push(cur ? { ...cur, key, savedAt: s.savedAt } : { ...s, key });
  }
  SAVED = next;
  if (changed) persistSaved();
}

/* ---------------------------------------------------------- التحقّق من الإعلان */
const AGG = ['adzuna', 'jooble', 'remoteok', 'remotive', 'jobicy', 'himalayas', 'arbeitnow', 'workingnomads', 'wwr'];
const isFeed = (job) => AGG.includes(job.src) || !!(job.v && (job.v.kind === 'aggregator' || job.v.host === 'aggregator'));
const hostOf = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; } };

/* الشارة تظهر فقط إذا أثبت السكربت اليومي الشروط الثلاثة. لا شارة رمادية ولا تخمين. */
function badgeOk(job) { return !!(job.v && job.v.badge === true); }
function badgeHost(job) { return (job.v && job.v.host) || hostOf(job.url); }

const FREE_MAIL = /(gmail|yahoo|hotmail|outlook|live|icloud|protonmail|mail)\.(com|me|net|org)/i;
function suspicion(job) {
  const why = [];
  if (!job.c) why.push(tr('susp_company'));
  if (!job.loc && !job.r && !(job.m || []).length) why.push(tr('susp_loc'));
  const text = `${job.snip || ''} ${(job.reqs || []).join(' ')}`;
  if (FREE_MAIL.test(text)) why.push(tr('susp_mail'));
  const t = job.t || '';
  const bars = (t.match(/[|/·•]/g) || []).length;
  if (t.length > 90 || bars >= 3) why.push(tr('susp_title'));
  return why;
}

function toggleSaved(job) {
  const key = jobKey(job);
  const i = SAVED.findIndex((j) => savedKey(j) === key);
  if (i >= 0) SAVED.splice(i, 1);
  else SAVED.unshift({ ...job, key, savedAt: new Date().toISOString() });
  persistSaved();
  renderSavedCount();
  if (window.FEAT) window.FEAT.savedToast(job, i < 0);
  render();
}

function removeSaved(job) {
  const key = jobKey(job);
  SAVED = SAVED.filter((j) => savedKey(j) !== key);
  persistSaved();
  render();
}

/* ---------------------------------------------------------- تنسيق */

const LOCALE = () => (LANG === 'en' ? 'en-GB' : 'ar');

function fmtDate(iso) {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  const sameYear = d.getUTCFullYear() === new Date().getUTCFullYear();
  return new Intl.DateTimeFormat(LOCALE(), { timeZone: 'UTC', day: 'numeric', month: 'long', ...(sameYear ? {} : { year: 'numeric' }) }).format(d);
}

function fmtStamp(iso) {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return new Intl.DateTimeFormat(LOCALE(), {
    day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true,
  }).format(d);
}

/* رمز دولة من حرفين في آخر النص بعد فاصلة فقط يُعرض بحروف كبيرة: «Maadi, eg» تصير «Maadi, EG». للعرض فقط، لا للبيانات. */
const fmtLoc = (v) => String(v || '').replace(/(,\s*)([a-z]{2})$/, (m, c, cc) => c + cc.toUpperCase());


/* توثيق الشركة: علامة حقيقية فقط. تُقرأ من verified.js بعد تحقق فعلي من إيميل
   تواصل منشور على دومين الشركة نفسه. مفيش دومين موثّق = مفيش علامة. */
function hostKey(job) {
  try {
    const h = new URL(job.url || '').hostname.toLowerCase().replace(/^www\./, '');
    return h;
  } catch (e) { return ''; }
}
function companyVerified(job) {
  const list = (window.VERIFIED && window.VERIFIED.companies) || null;
  if (!list) return null;
  const host = hostKey(job);
  if (host && list[host]) return list[host];
  const name = String(job.c || '').trim().toLowerCase();
  if (!name) return null;
  for (const dom of Object.keys(list)) {
    const names = list[dom].names || [];
    if (names.indexOf(name) >= 0) return list[dom];
  }
  return null;
}

function cityOnly(job) {
  const city = (job.loc || '').split(',')[0].trim();
  if (city && city.length <= 26 && !/hybrid|remote|office|onsite|on-site/i.test(city)) return city;
  if (job.r) return tr('tag_remote');
  return fmtLoc(job.loc) || tr('loc_unknown');
}
function placeText(job) {
  const names = (job.m || []).map((cc) => countryName(cc)).filter(Boolean);
  if (!names.length) return job.r ? tr('remote_many') : (fmtLoc(job.loc) || tr('loc_unknown'));
  if (!job.r) {
    if (names.length === 1) {
      const city = (job.loc || '').split(',')[0].trim();
      const bad = /hybrid|remote|office|onsite|on-site|\d/i.test(city);
      const sameName = city && (city.toLowerCase() === names[0].toLowerCase() || city.toLowerCase() === enCountry(job.m[0]).toLowerCase());
      if (city && city.length <= 26 && !bad && !sameName) return `${city}${tr('sep')}${names[0]}`;
      return names[0];
    }
    return names.length === 2 ? tr('and2', names[0], names[1]) : tr('and_n_other', names[0], names.length - 1);
  }
  if (names.length === 1) return tr('remote_from', names[0]);
  if (names.length <= 4) return tr('remote_from', names.join(tr('sep')));
  return tr('remote_from_n', names.length);
}

/* الدولة الفعلية للإعلان تُقرأ من نص الموقع (loc)، ثم من رمز واحد في m عند غياب النص.
   مصفوفة m عند بعض المصادر تعني «الدول التي بحثنا فيها»، لا مكان الوظيفة، فلا تصلح للعدّ.
   الوظائف عن بُعد ليست في أي دولة، ولها عدّها وسطرها المستقل. */
let CC_INDEX = null;
function ccIndex() {
  if (CC_INDEX) return CC_INDEX;
  let en = null, ar = null;
  try { en = new Intl.DisplayNames(['en'], { type: 'region' }); } catch { /* غير متاح */ }
  try { ar = new Intl.DisplayNames(['ar'], { type: 'region' }); } catch { /* غير متاح */ }
  const out = [];
  for (const code of Object.keys(DATA.country || {})) {
    for (const nm of [en && en.of(code), ar && ar.of(code)]) {
      if (nm && String(nm).length > 1) out.push([String(nm).toLowerCase(), code, false]);
    }
    out.push([code.toLowerCase(), code, true]);
  }
  out.sort((a, b) => b[0].length - a[0].length);
  CC_INDEX = out;
  return out;
}
const CC_CACHE = new Map();
function jobCountry(job) {
  if (CC_CACHE.has(job.url)) return CC_CACHE.get(job.url);
  let code = '';
  const loc = String(job.loc || '').toLowerCase();
  if (loc) {
    for (const [nm, c, isCode] of ccIndex()) {
      if (isCode) { if (new RegExp(`(^|[^a-z])${nm}([^a-z]|$)`).test(loc)) { code = c; break; } }
      else if (loc.includes(nm)) { code = c; break; }
    }
  }
  if (!code && (job.m || []).length === 1) code = job.m[0];
  CC_CACHE.set(job.url, code);
  return code;
}
const isRemote = (job) => !!job.r;
const inCountry = (job) => state.country === 'all' || (!job.r && jobCountry(job) === state.country);
const scoped = () => (state.remote ? DATA.jobs.filter(isRemote) : DATA.jobs.filter(inCountry));
const remoteCount = () => DATA.jobs.reduce((n, j) => n + (j.r ? 1 : 0), 0);

const specChips = (list) => {
  const counts = new Map();
  for (const j of list) counts.set(j.specAr, (counts.get(j.specAr) || 0) + 1);
  return [
    { key: 'all', label: tr('all_specs'), count: list.length },
    ...[...counts.entries()].sort((a, b) => b[1] - a[1]).map(([name, n]) => ({ key: name, label: specLabel(name), count: n })),
  ];
};

const typeChips = (list) => {
  const counts = new Map();
  for (const j of list) if (j.ct) counts.set(j.ct, (counts.get(j.ct) || 0) + 1);
  return [
    { key: 'all', label: tr('all_types'), count: list.length },
    ...[...counts.entries()].sort((a, b) => b[1] - a[1]).map(([k, n]) => ({ key: k, label: CT[LANG][k] || k, count: n })),
  ];
};

const openState = { spec: false, type: false };

function renderChips(host, items, value, initial, onPick, which) {
  const open = openState[which];
  let visible = open ? items : items.slice(0, initial);
  const selected = items.find((i) => i.key === value);
  if (!open && selected && !visible.some((i) => i.key === value)) visible = [...visible, selected];
  const hidden = items.length - visible.length;
  host.textContent = '';
  for (const item of visible) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn chip' + (item.key === value ? ' selected' : '');
    b.textContent = `${item.label} (${num(item.count)})`;
    b.addEventListener('click', () => onPick(item.key));
    host.appendChild(b);
  }
  if (hidden > 0 || open) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn ghost chip';
    b.textContent = open ? tr('less') : tr('more_n', hidden);
    b.addEventListener('click', () => { openState[which] = !openState[which]; render(); });
    host.appendChild(b);
  }
}

/* دمج الإعلانات المكررة: نفس العنوان ونفس الشركة ونفس الموقع = إعلان واحد.
   لا ندمج عنواناً وشركة فقط، لأن ذلك يخلط وظائف مختلفة في مدن مختلفة. */
/* مفتاح ثابت للإعلان: العنوان والشركة والموقع. روابط بعض المصادر (جووبل) تتغيّر في كل تحديث،
   فلا يصلح الرابط مفتاحاً للمحفوظات. */
const normKey = (v) => String(v || '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const jobKey = (j) => `${normKey(j.t)}|${normKey(j.c)}|${normKey(j.loc)}`;
function dedupeJobs(list) {
  const seen = new Set();
  const out = [];
  for (const j of list) {
    const key = jobKey(j);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(j);
  }
  return out;
}
/* الراتب: مذكور في الإعلان أو غير معلن. لا نقدّر رقماً من عندنا. */
const salState = (job) => (job.salq && job.sal ? 'stated' : 'none');
const isFresh = (job) => {
  if (!job.posted) return false;
  const t = Date.parse(job.posted);
  if (Number.isNaN(t)) return false;
  return (Date.now() - t) / 86400000 <= 7;
};

/* مستوى الخبرة مقروء من عنوان الإعلان نفسه، لا تخميناً. */
const LEVEL_RE = {
  intern: /(^|[^\p{L}])(intern|internship|trainee|متدرب|تدريب)([^\p{L}]|$)/iu,
  junior: /(^|[^\p{L}])(junior|jr\.?|entry|graduate|مبتدئ)([^\p{L}]|$)/iu,
  senior: /(^|[^\p{L}])(senior|sr\.?|lead|principal|head|chief|director|manager|خبير|مدير|أول)([^\p{L}]|$)/iu,
};
function levelOf(job) {
  const ov = (window.LEVEL_OVERRIDE || {})[job.url];
  if (ov) return ov === 'none' ? '' : ov;
  const t = job.t || '';
  if (LEVEL_RE.intern.test(t)) return 'intern';
  if (LEVEL_RE.junior.test(t)) return 'junior';
  if (LEVEL_RE.senior.test(t)) return 'senior';
  return '';
}
/* عمل عن بُعد وراتب مذكور بالدولار في نص الإعلان نفسه. */
function isDollar(job) {
  return !!job.r && !!job.salq && /(\$|\bUSD\b)/i.test(String(job.sal || ''));
}
/* التأشيرة مذكورة صراحة في نص الإعلان (visa.js). لا نستنتجها من غيابها. */
const eligOf = (job) => window.VISA.visaOf(job);
function isVisa(job) { return eligOf(job).status === 'sponsored'; }

function filtered(skipElig) {
  const q = state.query.trim().toLowerCase();
  const l = state.loc.trim().toLowerCase();
  return scoped().filter((job) => {
    if (state.match && window.ACC && window.ACC.matchFilter && !window.ACC.matchFilter(job)) return false;
    if (window.ASSIST && window.ASSIST.extraFilter && !window.ASSIST.extraFilter(job)) return false;
    if (state.ct !== 'all' && job.ct !== state.ct) return false;
    if (state.spec !== 'all' && job.specAr !== state.spec) return false;
    if (state.remote && !job.r) return false;
    if (state.level && levelOf(job) !== state.level) return false;
    if (state.special === 'dollar' && !isDollar(job)) return false;
    if (state.special === 'visa' && !isVisa(job)) return false;
    if (state.salary === 'stated' && salState(job) !== 'stated') return false;
    if (state.salary === 'none' && salState(job) === 'stated') return false;
    if (state.fresh && !isFresh(job)) return false;
    if (!skipElig && state.elig && eligOf(job).status !== state.elig) return false;
    if (l && !`${job.loc} ${placeText(job)}`.toLowerCase().includes(l)) return false;
    if (!q) return true;
    return `${job.t} ${job.c} ${job.specAr}`.toLowerCase().includes(q);
  });
}

/* ---------------------------------------------------------- اختيار الدولة */

let regionNames = null;
function enCountry(cc) {
  try {
    regionNames = regionNames || new Intl.DisplayNames(['en'], { type: 'region' });
    return regionNames.of(cc) || cc;
  } catch { return cc; }
}
const countryName = (cc) => {
  if (cc === 'all') return tr('all_world');
  return LANG === 'en' ? enCountry(cc) : (DATA.country[cc] || cc);
};

function countryCounts() {
  const counts = new Map();
  for (const j of DATA.jobs) {
    if (j.r) continue;
    const cc = jobCountry(j);
    if (cc) counts.set(cc, (counts.get(cc) || 0) + 1);
  }
  return counts;
}

function renderPicker() {
  const host = el('country-grid');
  host.textContent = '';
  const q = el('country-q').value.trim().toLowerCase();
  const counts = countryCounts();
  const has = (cc) => (counts.get(cc) || 0) > 0;
  const match = (cc) => {
    const name = countryName(cc);
    return !q || name.toLowerCase().includes(q) || enCountry(cc).toLowerCase().includes(q) || cc.toLowerCase().includes(q);
  };
  const chip = (cc) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn chip';
    b.textContent = `${countryName(cc)} (${num(counts.get(cc) || 0)})`;
    b.addEventListener('click', () => chooseCountry(cc));
    host.appendChild(b);
  };
  const label = (text) => {
    const head = document.createElement('p');
    head.className = 'group-label';
    head.textContent = text;
    host.appendChild(head);
  };
  if (!q || tr('all_world').toLowerCase().includes(q)) {
    const all = document.createElement('button');
    all.type = 'button';
    all.className = 'btn chip';
    all.textContent = `${tr('all_world')} (${num(DATA.jobs.length)})`;
    all.addEventListener('click', () => chooseCountry('all'));
    host.appendChild(all);
  }
  for (const g of ARAB_GROUPS) {
    const ccs = g.ccs.filter((cc) => has(cc) && match(cc));
    if (!ccs.length) continue;
    label(tr(g.key));
    for (const cc of ccs) chip(cc);
  }
  const rest = [...counts.keys()]
    .filter((cc) => !ARAB.includes(cc) && match(cc))
    .sort((a, b) => (counts.get(b) - counts.get(a)) || countryName(a).localeCompare(countryName(b), LANG === 'en' ? 'en' : 'ar'));
  if (rest.length) {
    label(tr('g_rest'));
    for (const cc of rest) chip(cc);
  }
}

function chooseCountry(cc) {
  state.country = cc;
  saveCountry(cc);
  state.query = ''; state.loc = ''; state.ct = 'all'; state.spec = 'all'; state.shown = PAGE;
  el('q').value = ''; el('loc').value = '';
  switchView('jobs');
  render();
  window.scrollTo({ top: 0 });
}

/* نص الوصف كما ورد، بعد إزالة علامات تنصيص أو مسافات زائدة في أوله وآخره. */
function cleanSnip(text) {
  let s = String(text || '').replace(/^[\s"'\u201c\u201d\u00ab\u00bb\u2018\u2019]+/, '').replace(/[\s"'\u201c\u201d\u00ab\u00bb]+$/, '').trim();
  if (s.length > 240) {
    let cut = s.slice(0, 240);
    const space = cut.lastIndexOf(' ');
    if (space > 160) cut = cut.slice(0, space);
    s = cut.replace(/[\s,;:.\u2013\u2014-]+$/, '') + '\u2026';
  }
  return s;
}

/* عنوان بلا حروف ولا أرقام (مثل «,») ليس عنواناً: نقول ذلك بدل عرض رمز غريب. */
const hasWord = (t) => /[\p{L}\p{N}]/u.test(String(t || ''));
/* لا نعرض إعلاناً بعنوان «بدون عنوان»: إن لم يكن في الإعلان عنوان مقروء نبنيه من الشركة
   والتخصص، ثم من أول سطر في الوصف، ثم من نطاق الرابط. */
function titleOf(job) {
  if (hasWord(job.t)) return job.t;
  const company = hasWord(job.c) ? job.c : '';
  const spec = job.specAr ? specLabel(job.specAr) : '';
  if (company) return spec ? `${company} — ${spec}` : company;
  const line = cleanSnip(job.snip || '').split(/[.!?·|]/)[0].trim();
  if (hasWord(line)) return line.slice(0, 90);
  return hostOf(job.url) || (job.src || '');
}

/* ---------------------------------------------------------- شعار الشركة */

function hueOf(name) {
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.codePointAt(0)) % 360;
  return h;
}

/* المونوغرام يظهر أولاً دائماً. الصورة (إن وفّر المصدر شعاراً حقيقياً) تُحمَّل كسولاً فوقه
   بمقاس ثابت، وإن فشلت تُزال فيبقى المونوغرام. لا نخمّن أي شعار. */
function logoTile(job) {
  /* شعار الشركة الحقيقي فقط. لا شعار متاح = لا مربع ولا حرف بديل. */
  if (!job.lg || !/^https:\/\//.test(job.lg)) return null;
  const tile = document.createElement('span');
  tile.className = 'logo real';
  tile.setAttribute('aria-hidden', 'true');
  const img = document.createElement('img');
  img.alt = '';
  img.width = 44;
  img.height = 44;
  img.loading = 'lazy';
  img.decoding = 'async';
  img.referrerPolicy = 'no-referrer';
  img.addEventListener('error', () => tile.remove());
  img.src = job.lg;
  tile.appendChild(img);
  return tile;
}

/* الأرقام والنطاقات (راتب، نسبة، مدى) تُعزل LTR حتى لا يقلب اتجاه الصفحة ترتيبها. */
const NUM_LTR = /[€$£₹¥₪]\s?\d|\d\s?[-–—]\s?[€$£₹¥₪]?\d|\d\s?%|\d[\d,.]*\s?(k|K)\b/;
function numNode(text, tag) {
  const n = document.createElement(tag || 'bdi');
  if (NUM_LTR.test(text)) { n.dir = 'ltr'; n.style.unicodeBidi = 'isolate'; }
  n.textContent = text;
  return n;
}

/* ---------------------------------------------------------- الكروت */

/* يقلّم نص المتطلبات أو الوصف، ويظهر زر «المزيد» فقط إذا كان النص مقصوصاً فعلاً. */
function clampBlock(card, block, isLong, anchor) {
  if (!block || !isLong) return;
  block.classList.add('clamp');
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'btn ghost chip clamp-more';
  btn.textContent = tr('more_text');
  btn.setAttribute('aria-expanded', 'false');
  btn.addEventListener('click', () => {
    const open = block.classList.toggle('open');
    btn.textContent = open ? tr('less_text') : tr('more_text');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  card.insertBefore(btn, anchor || null);
}

function jobCard(job, options = {}) {
  const date = fmtDate(job.posted);
  const saved = isSaved(job);
  const card = document.createElement('article');
  card.className = 'card' + (saved ? ' is-saved' : '');

  const top = document.createElement('div');
  top.className = 'card-top';
  const tile = logoTile(job);
  if (tile) top.appendChild(tile);
  const topText = document.createElement('div');
  topText.className = 'card-top-text';
  const h = document.createElement('h3');
  h.className = 'card-title';
  h.textContent = titleOf(job);
  const meta = document.createElement('p');
  meta.className = 'card-meta';
  const emp = document.createElement('span');
  emp.className = 'employer';
  emp.textContent = job.c || tr('no_company');
  meta.appendChild(emp);
  const vmark = companyVerified(job);
  if (vmark) {
    const vb = document.createElement('span');
    vb.className = 'mark verified';
    vb.textContent = '✓ ' + tr('verified_word');
    vb.title = tr('verified_company_why');
    meta.appendChild(vb);
  }
  meta.append(' · ', specLabel(job.specAr));
  topText.append(meta, h);
  top.appendChild(topText);
  card.appendChild(top);

  const marks = document.createElement('div');
  marks.className = 'marks';
  if (badgeOk(job)) {
    const b = document.createElement('span');
    b.className = 'mark trust';
    b.textContent = tr('badge_label');
    marks.appendChild(b);
  }
  if (job.ct && CT[LANG][job.ct]) {
    const ctMark = document.createElement('span');
    ctMark.className = 'mark type';
    ctMark.textContent = CT[LANG][job.ct];
    marks.appendChild(ctMark);
  }
  if (job.r) {
    const rmMark = document.createElement('span');
    rmMark.className = 'mark remote';
    rmMark.textContent = tr('tag_remote');
    marks.appendChild(rmMark);
  }
  if (isFresh(job)) {
    const fr = document.createElement('span');
    fr.className = 'mark fresh';
    fr.textContent = tr('fresh_mark');
    marks.appendChild(fr);
  }
  const sus = suspicion(job);
  if (sus.length) {
    const f = document.createElement('span');
    f.className = 'mark flag';
    f.textContent = tr('flag_text');
    marks.appendChild(f);
  }
  let whyLine = null;
  if (window.ACC && window.ACC.scoreFor) {
    const sc = window.ACC.scoreFor(job);
    if (sc) {
      const m = document.createElement('span');
      m.className = 'mark match';
      m.textContent = tr('match_chip', sc.total);
      marks.appendChild(m);
      const whyTxt = (sc.matched && sc.matched.length)
        ? tr('match_why', sc.matched.slice(0, 5).join(' · '))
        : (sc.parts && sc.parts.length ? tr('match_why_parts', sc.parts.map((x) => x.label).join(' · ')) : '');
      if (whyTxt) {
        whyLine = document.createElement('p');
        whyLine.className = 'match-why';
        whyLine.textContent = whyTxt;
      }
    }
  }
  const ev = eligOf(job);
  const et = document.createElement('span');
  et.className = 'mark elig-' + ev.status;
  et.textContent = tr('tag_' + ev.status);
  marks.appendChild(et);
  if (ev.status !== 'unstated' && !whyLine) {
    whyLine = document.createElement('p');
    whyLine.className = 'match-why elig-why';
    whyLine.textContent = tr('why_' + ev.status, ev.phrase);
    whyLine.setAttribute('dir', 'auto');
  }
  card.appendChild(marks);
  if (whyLine) card.appendChild(whyLine);

  const dl = document.createElement('dl');
  dl.className = 'fields';
  const row = (k, v, note) => {
    if (!v) return;
    const d = document.createElement('div');
    const dt = document.createElement('dt'); dt.textContent = k;
    const dd = document.createElement('dd'); dd.appendChild(numNode(v));
    if (note) { const n = document.createElement('span'); n.className = 'src-note'; n.textContent = ` (${note})`; dd.appendChild(n); }
    d.append(dt, dd); dl.appendChild(d);
  };
  const fd = tr('from_desc');
  row(tr('f_type'), CT[LANG][job.ct]);
  row(tr('f_dur'), localizeDerived('dur', job.dur), fd);
  row(tr('f_dl'), fmtDate(job.dl) ? new Intl.DateTimeFormat(LOCALE(), { timeZone: 'UTC', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(job.dl)) : '', fd);
  if (salState(job) === 'stated') row(tr('f_sal'), localizeDerived('sal', job.sal), job.salq ? fd : '');
  else row(tr('f_sal'), tr('sal_unstated'));
  row(tr('f_hrs'), localizeDerived('hrs', job.hrs), fd);
  const benRaw = Array.isArray(job.benefits) ? job.benefits.filter(Boolean).join(tr('sep')) : (job.benefits || '');
  if (benRaw) row(tr('f_ben'), benRaw);
  card.appendChild(dl);

  let clampTarget = null;
  if (job.reqs && job.reqs.length) {
    const reqs = document.createElement('div');
    reqs.className = 'reqs';
    const label = document.createElement('span');
    label.className = 'req-label';
    label.textContent = tr('reqs');
    reqs.appendChild(label);
    const ul = document.createElement('ul');
    ul.setAttribute('dir', 'ltr');
    ul.setAttribute('lang', 'en');
    for (const r of job.reqs) {
      const li = document.createElement('li');
      li.textContent = r;
      ul.appendChild(li);
    }
    reqs.appendChild(ul);
    card.appendChild(reqs);
    clampTarget = { block: reqs, long: (job.reqs || []).length > 4 || (job.reqs || []).join(' ').length > 260 };
  } else if (job.snip) {
    const p = document.createElement('p');
    p.className = 'snip';
    const lab = document.createElement('span');
    lab.textContent = tr('snip_label') + ' ';
    const body = document.createElement('bdi');
    body.dir = 'auto';
    body.textContent = cleanSnip(job.snip);
    p.append(lab, body);
    card.appendChild(p);
    clampTarget = { block: p, long: (job.snip || '').length > 260 };
  }

  const foot = document.createElement('div');
  foot.className = 'card-foot';
  if (job.src === 'adzuna') {
    const at = document.createElement('a');
    at.className = 'attrib';
    at.href = 'https://www.adzuna.com';
    at.target = '_blank';
    at.rel = 'noopener noreferrer';
    at.textContent = 'Jobs by Adzuna';
    foot.appendChild(at);
  }
  if (date) {
    const d = document.createElement('span');
    d.textContent = tr('posted', date);
    foot.appendChild(d);
  }

  const actions = document.createElement('div');
  actions.className = 'card-actions';

  if (options.savedView) {
    const rm = document.createElement('button');
    rm.type = 'button';
    rm.className = 'btn save on';
    rm.innerHTML = `<span class="ico" aria-hidden="true">★</span> ${tr('remove')}`;
    rm.setAttribute('aria-label', tr('aria_remove', job.t));
    rm.addEventListener('click', () => removeSaved(job));
    actions.appendChild(rm);
  } else {
    const save = document.createElement('button');
    save.type = 'button';
    save.className = 'btn save' + (saved ? ' on' : '');
    save.setAttribute('aria-pressed', saved ? 'true' : 'false');
    save.innerHTML = saved
      ? `<span class="ico" aria-hidden="true">★</span> ${tr('saved_on')}`
      : `<span class="ico" aria-hidden="true">☆</span> ${tr('save')}`;
    save.setAttribute('aria-label', saved ? tr('aria_remove', job.t) : tr('aria_save', job.t));
    save.addEventListener('click', () => toggleSaved(job));
    actions.appendChild(save);
  }

  const aff = (window.MONETIZE_API && window.MONETIZE_API.affiliateFor) ? window.MONETIZE_API.affiliateFor(job) : null;
  if (aff) {
    const am = document.createElement('span');
    am.className = 'mark';
    am.textContent = tr('aff_mark');
    marks.appendChild(am);
  }
  if (window.ACC && window.ACC.openJob) {
    const det = document.createElement('button');
    det.type = 'button';
    det.className = 'btn line';
    det.textContent = tr('details');
    det.addEventListener('click', () => window.ACC.openJob(job));
    actions.appendChild(det);
  }

  const a = document.createElement('a');
  a.className = 'btn secondary open apply';
  a.href = (aff && aff.url) ? aff.url : job.url;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  a.textContent = tr('apply') + ' ↗';
  a.setAttribute('aria-label', tr('apply') + ' — ' + titleOf(job));
  actions.appendChild(a);

  foot.appendChild(actions);
  card.appendChild(foot);
  if (clampTarget) clampBlock(card, clampTarget.block, clampTarget.long, foot);
  return card;
}

function emptySaved() {
  const c = document.createElement('div');
  c.className = 'callout empty';
  c.innerHTML = tr('empty_saved');
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'btn secondary';
  b.textContent = tr('go_jobs');
  b.addEventListener('click', () => switchView('jobs'));
  c.appendChild(b);
  return c;
}

/* ---------------------------------------------------------- الرسم */

function renderSavedCount() {
  el('saved-count').textContent = num(SAVED.length);
  el('tab-saved').classList.toggle('has-saved', SAVED.length > 0);
}

function renderSaved() {
  const list = el('saved-list');
  list.textContent = '';
  const note = el('saved-note');
  if (!SAVED.length) {
    note.textContent = tr('none_saved');
    list.appendChild(emptySaved());
    return;
  }
  note.textContent = storageOk ? tr('saved_note', num(SAVED.length)) : tr('saved_note_bad', num(SAVED.length));
  for (const job of SAVED) list.appendChild(jobCard(job, { savedView: true }));
}

function renderElig(pool) {
  const host = el('elig-chips');
  if (!host) return;
  const n = { sponsored: 0, relocation: 0, remote: 0, unstated: 0 };
  for (const j of pool) n[eligOf(j).status]++;
  host.textContent = '';
  const opts = [['', tr('elig_all'), pool.length], ['sponsored', tr('elig_sponsored'), n.sponsored], ['relocation', tr('elig_relocation'), n.relocation], ['remote', tr('elig_remote'), n.remote], ['unstated', tr('elig_unstated'), n.unstated]];
  for (const [key, label, count] of opts) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn chip' + (state.elig === key ? ' selected' : '');
    b.setAttribute('aria-pressed', state.elig === key ? 'true' : 'false');
    b.textContent = `${label} (${num(count)})`;
    b.addEventListener('click', () => { state.elig = key; state.shown = PAGE; render(); });
    host.appendChild(b);
  }
}

function render() {
  if (!DATA) return;
  el('fact').textContent = tr('fact', num(DATA.stats.total), Object.keys(DATA.stats.bySource).length);
  const btn = el('country-btn');
  btn.hidden = state.country === null;
  if (state.country !== null) btn.textContent = tr('country_btn', countryName(state.country));

  const mf = el('match-filter');
  if (mf) {
    const ok = !!(window.ACC && window.ACC.hasProfile && window.ACC.hasProfile());
    mf.hidden = !ok;
    if (ok) {
      const n = scoped().filter((j) => window.ACC.matchFilter(j)).length;
      const host = el('match-chips');
      host.textContent = '';
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn chip' + (state.match ? ' selected' : '');
      b.textContent = tr('match_filter', num(n));
      b.setAttribute('aria-pressed', state.match ? 'true' : 'false');
      b.addEventListener('click', () => { state.match = !state.match; state.shown = PAGE; render(); });
      host.appendChild(b);
    }
  }

  if (state.country !== null) {
    const base = scoped();
    renderChips(el('type-chips'), typeChips(base), state.ct, 6, (v) => { state.ct = v; state.shown = PAGE; render(); }, 'type');
    renderChips(el('spec-chips'), specChips(base), state.spec, 4, (v) => { state.spec = v; state.shown = PAGE; render(); }, 'spec');

    renderElig(filtered(true));
    const all = filtered();
    el('count').textContent = state.remote
      ? tr('count_remote', num(all.length))
      : (all.length === base.length
        ? tr('count_all', countryName(state.country), num(all.length))
        : tr('count_part', num(all.length), num(base.length), countryName(state.country)));
    el('coverage-note').hidden = true;

    const list = el('list');
    list.textContent = '';
    if (!all.length && base.length) {
      const c = document.createElement('div');
      c.className = 'callout';
      c.innerHTML = state.match ? tr('match_none') : tr('no_results');
      list.appendChild(c);
    } else {
      for (const job of all.slice(0, state.shown)) list.appendChild(jobCard(job));
    }
    const remaining = all.length - Math.min(state.shown, all.length);
    const more = el('more');
    more.hidden = remaining <= 0;
    more.textContent = tr('show_more', Math.min(PAGE, remaining), num(remaining));
    el('reset').hidden = !(state.ct !== 'all' || state.spec !== 'all' || state.query || state.loc || state.elig);
  }

  renderSavedCount();
  renderSaved();
  if (window.FEAT) window.FEAT.afterRender();
}

function renderSources() {
  const ul = el('sources');
  ul.textContent = '';
  for (const [key, n] of Object.entries(DATA.stats.bySource).sort((a, b) => b[1] - a[1])) {
    const li = document.createElement('li');
    const name = document.createElement('span');
    name.textContent = DATA.labels[key] || key;
    const detail = document.createElement('span');
    detail.className = 'src-detail';
    detail.textContent = (LANG === 'en' ? SOURCE_DETAIL_EN[key] : SOURCE_DETAIL[key]) || tr('src_unknown');
    const val = document.createElement('span');
    val.className = 'src-count';
    val.textContent = num(n);
    li.append(name, detail, val);
    ul.appendChild(li);
  }

  const failed = (DATA.sources || []).filter((s) => s && s.ok === false);
  const note = el('refresh-note');
  if (failed.length) {
    note.textContent = tr('refresh_failed', failed.map((x) => DATA.labels[x.src] || x.src).join(tr('sep')));
  } else {
    note.textContent = tr('refresh_ok');
  }
}

function switchView(view) {
  state.view = view;
  const picking = view === 'jobs' && state.country === null;
  el('view-picker').hidden = !picking;
  el('view-jobs').hidden = view !== 'jobs' || picking;
  el('view-saved').hidden = view !== 'saved';
  const av = el('view-account'); if (av) av.hidden = view !== 'account';
  const ab = el('account-btn'); if (ab) ab.classList.toggle('selected', view === 'account');
  el('tab-jobs').classList.toggle('selected', view === 'jobs');
  el('tab-saved').classList.toggle('selected', view === 'saved');
  el('tab-jobs').setAttribute('aria-selected', view === 'jobs' ? 'true' : 'false');
  el('tab-saved').setAttribute('aria-selected', view === 'saved' ? 'true' : 'false');
  if (picking) renderPicker();
  if (view === 'saved') window.scrollTo({ top: 0, behavior: 'smooth' });
}

el('q').addEventListener('input', (e) => { state.query = e.target.value; state.shown = PAGE; render(); });
el('loc').addEventListener('input', (e) => { state.loc = e.target.value; state.shown = PAGE; render(); });
el('country-q').addEventListener('input', renderPicker);
el('more').addEventListener('click', () => { state.shown += PAGE; render(); });
el('reset').addEventListener('click', () => {
  state.query = ''; state.loc = ''; state.ct = 'all'; state.spec = 'all'; state.shown = PAGE; state.match = false; state.remote = false; state.level = ''; state.special = ''; state.salary = ''; state.fresh = false; state.elig = '';
  el('q').value = ''; el('loc').value = '';
  render();
});
el('country-btn').addEventListener('click', () => { state.country = null; switchView('jobs'); render(); });
el('tab-jobs').addEventListener('click', () => switchView('jobs'));
el('tab-saved').addEventListener('click', () => switchView('saved'));

function applyStatic() {
  const root = document.documentElement;
  root.lang = LANG;
  root.dir = LANG === 'en' ? 'ltr' : 'rtl';
  document.title = tr('title');
  document.querySelectorAll('[data-i18n]').forEach((n) => { n.textContent = tr(n.dataset.i18n); });
  document.querySelectorAll('[data-i18n-html]').forEach((n) => { n.innerHTML = tr(n.dataset.i18nHtml); });
  document.querySelectorAll('[data-i18n-ph]').forEach((n) => { n.placeholder = tr(n.dataset.i18nPh); });
  el('lang-btn').textContent = tr('lang_btn');
  el('lang-btn').lang = LANG === 'en' ? 'ar' : 'en';
}

function renderClosing() {
  if (!DATA) return;
  const stamp = fmtStamp(DATA.generatedAt);
  el('closing').textContent = stamp ? tr('closing', stamp) : tr('closing_short');
  if (window.MONETIZE_API) {
    const pc = el('partner-cards');
    if (pc) {
      const partners = window.MONETIZE_API.partnerCards();
      pc.textContent = '';
      if (partners.length) {
        for (const partner of partners) {
          const link = document.createElement('a');
          link.className = 'btn chip';
          link.href = partner.url;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          link.textContent = partner.name || tr('aff_mark');
          pc.appendChild(link);
        }
        pc.hidden = false;
      } else {
        pc.hidden = true;
      }
      const pb = el('partner-block');
      if (pb) pb.hidden = !partners.length;
    }
    window.MONETIZE_API.mountAds(el('ad-slot'), 'home');
  }
}

function setLang(next) {
  LANG = next;
  try { localStorage.setItem(LANG_KEY, LANG); } catch { /* التخزين غير متاح */ }
  applyStatic();
  if (DATA) {
    renderClosing();
    renderSources();
    render();
    switchView(state.view);
  }
}

el('lang-btn').addEventListener('click', () => setLang(LANG === 'en' ? 'ar' : 'en'));
applyStatic();

fetch('data.json')
  .then((r) => r.json())
  .then((d) => {
    const before = (d.jobs || []).length;
    d.jobs = dedupeJobs(d.jobs || []);
    d.dupRemoved = before - d.jobs.length;
    if (d.stats) d.stats.total = d.jobs.length;
    DATA = d;
    migrateSaved();
    renderClosing();
    renderSources();
    const remembered = loadCountry();
    const counts = countryCounts();
    const fallback = (counts.get('EG') || 0) > 0 ? 'EG' : 'all';
    state.country = remembered && (remembered === 'all' || DATA.country[remembered]) ? remembered : fallback;
    /* روابط قابلة للمشاركة: ?c=EG&remote=1&spec=… */
    try {
      const qs = new URLSearchParams(location.search);
      const c = (qs.get('c') || '').toUpperCase();
      if (c === 'ALL') state.country = 'all';
      else if (c && DATA.country[c]) state.country = c;
      if (qs.get('remote') === '1') state.remote = true;
      const sp = qs.get('spec');
      if (sp) state.spec = sp;
    } catch { /* لا معاملات */ }
    render();
    switchView('jobs');
  })
  .catch((err) => {
    el('closing').textContent = tr('load_fail');
    console.error(err);
  });

/* تكشف الواجهة ما يحتاجه ملف الحساب، دون تغيير أي سلوك قائم. */
window.JOBS = { get DATA() { return DATA; }, jobKey, state, render, switchView, jobCard, placeText, isSaved, toggleSaved, numNode, cleanSnip, titleOf, hasWord, levelOf, isDollar, isVisa, jobCountry, remoteCount, salState, isFresh, dedupeJobs, filtered, specLabel, CT, companyVerified, isAts: (job) => !!(job.v && job.v.kind === 'ats'),
  countryName, fmtDate, specLabel, get LANG() { return LANG; }, tr, suspicion, isFeed, badgeOk, badgeHost, hostOf };
