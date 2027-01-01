/* واجهة مستقلة بدون مكتبات: اختيار دولة، بحث بالكلمة والموقع، نوع العقد والتخصص، ومحفوظاتي.
   اللغة: عربي (افتراضي، RTL) وإنجليزي (LTR)، يُحفظ اختيار الزائر. تُترجم الواجهة فقط؛
   عناوين الوظائف ووصفها تبقى بلغة صاحب الإعلان. */
const LANG_KEY = 'jobs:lang:v1';

const I18N = {
  ar: {
    legal: '© 2026 Qataf — جميع الحقوق محفوظة. يُمنع نسخ الموقع أو تصميمه أو بياناته أو إعادة نشره دون إذن كتابي.', nav_salaries: 'المرتبات', nav_cover: 'خطاب التقديم', nav_feeds: 'خلاصات الوظائف RSS', group_prefix: 'من مجموعة مسار —', group_account: 'حسابك في كل المواقع',
    title: 'قطاف — وظائف من كل العالم في مكان واحد', brand: 'قطاف', tab_jobs: 'الوظائف', tab_saved: 'محفوظاتي',
    h1: 'وظائف من كل العالم، في مكان واحد',
    intro: 'إعلانات حقيقية من مصادر مفتوحة ولوحات شركات حول العالم. اختر الدولة من القائمة: الدول العربية أولاً، ثم بقية العالم، أو ابحث في «كل العالم». كل إعلان فيه رابط مباشر إلى الأصل. يعجبك إعلان؟ اضغط «احفظ» وترجع له من «محفوظاتي».',
    pick_title: 'اختر الدولة', pick_search: 'ابحث عن دولة', pick_ph: 'مثال: كندا، الإمارات، ألمانيا',
    filter_title: 'تصفية', filter_btn: 'تصفية', how_it_works: 'كيف يعمل الموقع؟',
    kpi_jobs: 'إعلان في الموقع', kpi_countries: 'دولة في الموقع', kpi_sources: 'مصدر إعلانات', kpi_remote: 'عن بُعد في الموقع', q_label: 'الوظيفة أو الشركة', q_ph: 'مثال: engineer، nurse، مبيعات',
    loc_label: 'المدينة أو الموقع', loc_ph: 'مثال: تورونتو، دبي، الرياض', type_label: 'نوع العقد', spec_label: 'التخصص',
    results: 'النتائج', apply: 'قدّم', verified_word: 'موثوق', verified_company_why: 'الشركة موثّقة: موقعها الرسمي على هذا النطاق فيه بريد تواصل بالنطاق نفسه، وقد تحققنا منه. العلامة لا تُشترى ولا تُطلب.', reset: 'إعادة ضبط التصفية', src_title: 'من أين تأتي الإعلانات', about_src: 'عن المصادر',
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
    elig_label: 'أهلية التقديم من خارج البلد', elig_all: 'الكل', elig_sponsored: 'تأشيرة مذكورة', elig_relocation: 'دعم انتقال', elig_remote: 'عن بُعد من أي مكان', elig_unstated: 'أهلية غير مذكورة',
    elig_note: 'أغلب الإعلانات لا تذكر ذلك أصلاً، فالأرقام الصغيرة هي الواقع وليست خطأً. «غير مذكورة» لا تعني الرفض ولا القبول: تأكد من صفحة الإعلان.',
    tag_sponsored: 'تأشيرة مذكورة', tag_relocation: 'دعم انتقال', tag_remote: 'عن بُعد', tag_unstated: 'غير مذكورة',
    tag_hybrid: 'هجين', tag_office: 'من المكتب', tag_usonly: 'أمريكا فقط',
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
    g_gulf: 'الخليج', g_levant: 'المشرق', g_na: 'شمال أفريقيا', g_horn: 'القرن الأفريقي', g_rest: 'بقية العالم', pick_lead: 'الدول العربية أولاً، ثم بقية العالم. تظهر فقط الدول التي فيها إعلانات.',
    less: 'أقل', more_n: (n) => `المزيد (${n})`,
    remote_many: 'عن بُعد، دول متعددة', loc_unknown: 'موقع غير محدد', and_n_other: (a, n) => `${a} و${n} دولة أخرى`,
    and2: (a, b) => `${a} و${b}`, remote_from: (x) => `عن بُعد — متاح من ${x}`, remote_from_n: (n) => `عن بُعد — متاح من ${n} دولة`,
    sep: '، ', no_company: 'شركة غير مذكورة',
    fresh_mark: 'جديد', sal_unstated: 'غير معلن', salary_label: 'الراتب', fresh_label: 'تاريخ النشر',
    salary_all: 'أي راتب', salary_stated: 'راتب مذكور', salary_text: 'فيه نص راتب', salary_none: 'راتب غير معلن',
    salary_text_hint: 'الإعلان فيه كلام عن الراتب بس من غير رقم مقروء (مثل «تنافسي» أو «حسب الخبرة» أو «حسب الخبرة السابقة») — الرقم المقروء هو اللي في «راتب مذكور».',
    fresh_all: 'أي تاريخ', fresh_only: 'خلال 7 أيام',
    scope_title: 'النطاق', scope_country: (c, n) => `في ${c} (${n})`, scope_remote: (n) => `عن بُعد (${n})`, scope_all: (n) => `كل العالم (${n})`,
    level_fix_title: 'المستوى حسب عنوان الإعلان', level_fix_note: 'إن كان العنوان لا يعكس المستوى، صحّحه هنا. يبقى التصحيح في هذا المتصفح.', level_fix_none: 'غير محدد', level_fix_saved: 'حُفظ التصحيح',
    f_type: 'نوع الوظيفة', f_dur: 'مدة العقد', f_dl: 'آخر موعد للتقديم', f_sal: 'الراتب', f_hrs: 'ساعات العمل', f_loc: 'الموقع', f_ben: 'المزايا',
    from_desc: 'من الوصف', reqs: 'المتطلبات', from_desc_quote: (s) => `من الوصف: ${s}`,
    why_title: 'ما الذي يميّز هذه الصفحة',
    why_a: (j, s, c) => `${j} إعلان من ${s} مصدر في ${c} دولة، وكل إعلان برابطه الأصلي — لا إعلانات مكتوبة عندنا`,
    why_b: 'بدون تسجيل ولا حساب: المحفوظات والتنبيهات وملفك كله في متصفحك أنت',
    trust_local: 'بياناتك عندك — المحفوظات والسيرة على جهازك، والحساب اختياري.',
    jn_title: 'رحلتك إلى الوظيفة ليست إعلانًا واحدًا… بل خمس محطات',
    jn_lead: 'كل محطة عندها أدواتها جاهزة هنا، ومجانية.',
    jn1_t: 'أنت', jn1_d: 'نقاط قوتك وقيمك وطريقة شغلك.', jn1_a: 'أدوات السيرة والبروفايل',
    jn2_t: 'أوراقك', jn2_d: 'سيرة بأربع قوالب + بروفايل مهني + ملف أعمال.', jn2_a: 'مولّد السيرة',
    jn3_t: 'المقابلة', jn3_d: 'عدّاد لموعدك، خطة تجهيز، ومدرّب «عرّف نفسك في 30 ثانية».', jn3_a: 'أسئلة المقابلة',
    jn4_t: 'الوظيفة', jn4_d: (j, s2) => `${j} إعلان من ${s2} مصدر، مفلترة على بلدك.`, jn4_a: 'النتائج',
    jn5_t: 'أول 90 يوم', jn5_d: 'أدلة التعامل مع مديرك وفريقك.', jn5_a: 'دليل جديد',
    jn_cta: 'ابدأ من المحطة التي أنت فيها',
    why_c: 'تُفتح بإعلانات بلدك أولًا، ويُحمَّل باقي العالم في الخلفية — لا حاجة إلى انتظار كل البيانات',
    why_d: 'لا إعلان مخترع: كل إعلان يأتي من مصدر معلن ومكتوب بالاسم في آخر الصفحة',
    export_csv: 'نزّل النتائج (CSV)',
    export_empty: 'لا نتائج للتنزيل',
    loading: 'جارٍ إحضار الإعلانات…',
    source: (s) => `المصدر: ${s}`, posted: (d) => `نُشر ${d}`,
    remove: 'إزالة', saved_on: 'محفوظ', save: 'احفظ', mark_applied: 'قدّمت عليه', applied_on: 'قدّمت ✓', applied_chip: (d) => `قدّمت في ${d}`, aria_applied: (t) => `علّم إنك قدّمت على «${t}»`, aria_unapplied: (t) => `شيل علامة التقديم من «${t}»`,
    aria_remove: (t) => `إزالة «${t}» من محفوظاتي`, aria_save: (t) => `احفظ «${t}» في محفوظاتي`,
    open_job: 'افتح الإعلان',
    empty_saved: '<strong>محفوظاتي فاضية</strong><p>اضغط «احفظ» على أي إعلان ويرجع لك هنا. المحفوظات تُخزَّن في هذا المتصفح على هذا الجهاز، فلا تحتاج حساباً ولا تسجيل دخول.</p>',
    go_jobs: 'روح للوظائف', none_saved: 'لا يوجد شيء محفوظ بعد.',
    saved_note: (n) => `${n} إعلان محفوظ على هذا الجهاز. الإعلانات المحفوظة تبقى هنا حتى لو اختفت من قائمة اليوم.`,
    saved_note_bad: (n) => `${n} إعلان محفوظ، لكن المتصفح رفض التخزين الدائم فستضيع المحفوظات عند إغلاق الصفحة.`,
    fact: (n, s) => `${n} إعلان من ${s} مصدراً مفتوحاً`, country_btn: (c) => `الدولة: ${c} · تغيير`,
    count_all: (c, n) => `الإعلانات في ${c}: ${n}`, count_part: (n, t, c) => `تطابق ${n} من ${t} إعلاناً في ${c}`,
    count_remote: (n) => `${n} إعلاناً عن بُعد من كل العالم`,
    count_loading: (n, t) => `${n} إعلانًا ظاهرًا الآن — يجري إحضار الباقي (${t} إجمالًا)` ,
    show_reqs: 'المتطلبات — اعرضها',
    remote_line: (n) => `وظائف عن بُعد لا تُحسب داخل عدد الدولة: ${n} إعلاناً، متاحة من أي مكان.`,
    remote_line_btn: 'اعرضها',
    no_results: '<strong>لا نتائج</strong><p>لا يوجد إعلان يطابق هذه التصفية. جرّب كلمة أو موقعاً آخر، أو أعد ضبط التصفية.</p>',
    show_more: (a, r) => `أظهر ${a} إعلاناً آخر (باقي ${r})`,
    src_unknown: 'مصدر مفتوح',
    refresh_failed: (l) => `لم يُحدَّث اليوم: ${l}. نعرض نسختها من آخر تحديث ناجح، وباقي المصادر محدَّثة.`,
    refresh_ok: 'كل المصادر تحدّثت في آخر تشغيل.',
    closing: (s) => `آخر تحديث للبيانات: ${s} بتوقيت جهازك. الأعداد كما وردت لحظة السحب، وقد تُغلق بعض الإعلانات أو تُحدَّث بعد ذلك. القائمة تعرض الدول التي فيها إعلانات فقط. الصفحة لا ترسل أي طلب وظيفة: كل رابط ينقلك إلى الإعلان الأصلي في نافذة جديدة.`,
    closing_short: 'الصفحة لا ترسل أي طلب وظيفة: كل رابط ينقلك إلى الإعلان الأصلي في نافذة جديدة.',
    load_all: 'تحميل كل الإعلانات',
    load_all_hint: 'حُمّلت إعلانات هذه الدولة فقط. اضغط لتحميل الباقي.',
    load_fail: 'تعذّر تحميل البيانات. شغّل الصفحة من خادم محلي (python3 -m http.server) وليس بفتح الملف مباشرة.',
  },
  en: {
    legal: '© 2026 Qataf — All rights reserved. Copying this site, its design or its data, or republishing it without written permission, is not allowed.', nav_salaries: 'Salaries', nav_cover: 'Cover letter', nav_feeds: 'Job RSS feeds', group_prefix: 'From the Masar group —', group_account: 'your account across all sites',
    title: 'Qataf — jobs from around the world, in one place', brand: 'Qataf', tab_jobs: 'Jobs', tab_saved: 'Saved',
    h1: 'Jobs from around the world, in one place',
    intro: 'Real listings from open sources and company job boards worldwide. Pick a country: Arab countries first, then the rest of the world, or search across all countries. Every listing links straight to the original. Like one? Tap "Save" and come back to it under "Saved".',
    pick_title: 'Choose a country', pick_search: 'Search for a country', pick_ph: 'e.g. Canada, UAE, Germany',
    filter_title: 'Filters', filter_btn: 'Filters', how_it_works: 'How the site works',
    kpi_jobs: 'listings on the site', kpi_countries: 'countries on the site', kpi_sources: 'listing sources', kpi_remote: 'remote listings', q_label: 'Job title or company', q_ph: 'e.g. engineer, nurse, sales',
    loc_label: 'City or location', loc_ph: 'e.g. Toronto, Dubai, Riyadh', type_label: 'Contract type', spec_label: 'Category',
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
    details: 'Details', more_text: 'More', less_text: 'Less', match_chip: (n) => `${n}% match`,
    match_why: (w) => `Words from your CV: ${w}`,
    match_why_parts: (w) => `Other factors: ${w}`,
    tools_btn: 'Free tools',
    employer_btn: 'For employers',
    remote_label: 'Remote work', level_label: 'Experience level',
    level_note: 'The level is read from the job title itself: internship, junior, senior. What the title does not say, we do not guess.',
    elig_label: 'Eligibility to apply from abroad', elig_all: 'All', elig_sponsored: 'Visa mentioned', elig_relocation: 'Relocation support', elig_remote: 'Remote, open anywhere', elig_unstated: 'Eligibility not stated',
    elig_note: 'Most listings do not say, so the small numbers are the data, not a bug. "Not stated" means neither a yes nor a no: check the listing page.',
    tag_sponsored: 'Visa mentioned', tag_relocation: 'Relocation support', tag_remote: 'Remote', tag_unstated: 'Not stated',
    tag_hybrid: 'Hybrid', tag_office: 'In-office', tag_usonly: 'US only',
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
    g_gulf: 'The Gulf', g_levant: 'The Levant', g_na: 'North Africa', g_horn: 'Horn of Africa', g_rest: 'Rest of the world', pick_lead: 'Arab countries first, then the rest of the world. Only countries with listings are shown.',
    less: 'Less', more_n: (n) => `More (${n})`,
    remote_many: 'Remote, many countries', loc_unknown: 'Location not specified', and_n_other: (a, n) => `${a} and ${n} other countries`,
    and2: (a, b) => `${a} and ${b}`, remote_from: (x) => `Remote, available from ${x}`, remote_from_n: (n) => `Remote, available from ${n} countries`,
    sep: ', ', no_company: 'Company not stated',
    fresh_mark: 'New', sal_unstated: 'Not stated', salary_label: 'Salary', fresh_label: 'Posted',
    salary_all: 'Any salary', salary_stated: 'Salary stated', salary_text: 'Salary text given', salary_none: 'No salary stated',
    salary_text_hint: 'The listing mentions pay but without a readable figure (like “competitive” or “based on experience”). The readable figure is under “Salary stated”.',
    fresh_all: 'Any date', fresh_only: 'Last 7 days',
    scope_title: 'Scope', scope_country: (c, n) => `In ${c} (${n})`, scope_remote: (n) => `Remote (${n})`, scope_all: (n) => `Worldwide (${n})`,
    level_fix_title: 'Level read from the title', level_fix_note: 'If the title does not reflect the level, correct it here. The correction stays in this browser.', level_fix_none: 'Not stated', level_fix_saved: 'Correction saved',
    f_type: 'Job type', f_dur: 'Contract length', f_dl: 'Application deadline', f_sal: 'Salary', f_hrs: 'Working hours', f_loc: 'Location', f_ben: 'Benefits',
    from_desc: 'from the description', reqs: 'Requirements', from_desc_quote: (s) => `From the description: ${s}`,
    why_title: 'What makes this page different',
    why_a: (j, s, c) => `${j} listings from ${s} sources across ${c} countries, each linking to its original ad — not ads we wrote`,
    why_b: 'No sign-up, no account: your saved jobs, alerts and profile stay in your browser',
    trust_local: 'Your data stays with you — saves and your CV live on your device, and an account is optional.',
    jn_title: 'Your job search is not one ad… it is five stations',
    jn_lead: 'Every station has its tools ready here, and they are free.',
    jn1_t: 'You', jn1_d: 'Your strengths, your values and the way you work.', jn1_a: 'CV and profile tools',
    jn2_t: 'Your papers', jn2_d: 'A CV in four templates + a professional profile + a work file.', jn2_a: 'CV builder',
    jn3_t: 'The interview', jn3_d: 'A countdown to your date, a prep plan, and a "tell me about yourself in 30 seconds" coach.', jn3_a: 'Interview questions',
    jn4_t: 'The job', jn4_d: (j, s2) => `${j} listings from ${s2} sources, filtered to your country.`, jn4_a: 'Results',
    jn5_t: 'First 90 days', jn5_d: 'Guides for working with your manager and your team.', jn5_a: 'A new guide',
    jn_cta: 'Start from the station you are in',
    why_c: 'It opens with your own country first and loads the rest of the world in the background',
    why_d: 'No invented listings: every ad comes from a named source listed at the bottom of the page',
    export_csv: 'Download results (CSV)',
    export_empty: 'Nothing to download',
    loading: 'Fetching listings…',
    source: (s) => `Source: ${s}`, posted: (d) => `Posted ${d}`,
    remove: 'Remove', saved_on: 'Saved', save: 'Save', mark_applied: 'I applied', applied_on: 'Applied ✓', applied_chip: (d) => `Applied ${d}`, aria_applied: (t) => `Mark that you applied to "${t}"`, aria_unapplied: (t) => `Remove the applied mark from "${t}"`,
    aria_remove: (t) => `Remove "${t}" from saved`, aria_save: (t) => `Save "${t}"`,
    open_job: 'Open listing',
    empty_saved: '<strong>Nothing saved yet</strong><p>Tap "Save" on any listing and it shows up here. Saved jobs are stored in this browser on this device, so you need no account or sign-in.</p>',
    go_jobs: 'Go to jobs', none_saved: 'Nothing saved yet.',
    saved_note: (n) => `${n} saved on this device. Saved listings stay here even after they drop off today's list.`,
    saved_note_bad: (n) => `${n} saved, but the browser refused permanent storage, so they will be lost when you close the page.`,
    fact: (n, s) => `${n} listings from ${s} open sources`, country_btn: (c) => `Country: ${c} · Change`,
    count_all: (c, n) => `Listings in ${c}: ${n}`, count_part: (n, t, c) => `${n} of ${t} listings match in ${c}`,
    count_remote: (n) => `${n} remote listings from anywhere`,
    count_loading: (n, t) => `${n} listings shown now — loading the rest (${t} total)`,
    show_reqs: 'Requirements — show',
    remote_line: (n) => `Remote listings are not counted in the country figure: ${n} of them, open from anywhere.`,
    remote_line_btn: 'Show them',
    no_results: '<strong>No results</strong><p>No listing matches these filters. Try another keyword or location, or reset the filters.</p>',
    show_more: (a, r) => `Show ${a} more (${r} left)`,
    src_unknown: 'Open source',
    refresh_failed: (l) => `Not refreshed today: ${l}. We show their copy from the last successful refresh; the other sources are up to date.`,
    refresh_ok: 'All sources were updated in the last run.',
    closing: (s) => `Data last updated: ${s} (your device time). Counts are as returned at fetch time; some listings may close or change afterwards. The list shows only countries that have listings. This page does not submit any application: every link opens the original listing in a new tab.`,
    closing_short: 'This page does not submit any application: every link opens the original listing in a new tab.',
    load_all: 'Load all jobs',
    load_all_hint: 'Only this country is loaded. Load the rest.',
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
let _stored = null;
try { const v = localStorage.getItem(LANG_KEY); if (v === 'en' || v === 'ar') { LANG = v; _stored = v; } } catch { /* التخزين غير متاح */ }
/* لو مفيش تفضيل محفوظ، الصفحة نفسها تقرر: <html lang="en"> تفتح إنجليزي. */
if (!_stored) { try { const d = document.documentElement.getAttribute('lang'); if (d === 'en' || d === 'ar') LANG = d; } catch (e) {} }
/* ?lang=en|ar في الرابط يغلب المحفوظ: اللينك الإنجليزي يفتح إنجليزي لأي زائر جديد. */
try {
  const _q = new URLSearchParams(location.search).get('lang');
  if (_q === 'en' || _q === 'ar') { LANG = _q; try { localStorage.setItem(LANG_KEY, _q); } catch (e) {} }
} catch (e) {}

/* صفحة بلغة من المسار (/fr/ /de/ …): النصوص الثابتة مترجمة في الـHTML،
   وما نغيّرش لغة الصفحة من هنا. طبقة qa-lang.js هي اللي بتترجم الباقي. */
if (window.QA_FIXED_LANG && window.QA_FIXED_LANG !== 'ar' && window.QA_FIXED_LANG !== 'en') {
  LANG = 'ar';
}

const tr = (key, ...args) => {
  /* صفحة /xx/: الكتالوج الجاي من البناء بيغلب قاموس ar/en */
  const js = window.QA_JS_CAT;
  if (js && js[key] !== undefined) {
    const t = js[key];
    return args.length ? String(t).replace(/\{(\d+)\}/g, (m, i) => (args[+i] !== undefined ? args[+i] : m)) : t;
  }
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
/* عالمي: الدول العربية أولاً، ثم بقية العالم بترتيب عدد الإعلانات.
   تظهر فقط الدولة التي فيها إعلان واحد على الأقل. */
const ARAB = ['EG','SA','AE','KW','QA','BH','OM','YE','JO','LB','SY','PS','IQ','MA','DZ','TN','LY','SD','MR','SO','DJ','KM'];
const ARAB_GROUPS = [
  { key: 'g_gulf', ccs: ['SA','AE','KW','QA','BH','OM','YE'] },
  { key: 'g_levant', ccs: ['JO','LB','SY','PS','IQ'] },
  { key: 'g_na', ccs: ['DZ','MA','TN','EG','LY','SD','MR'] },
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

/* متابعة التقديم: الإعلان اللي قدّمت عليه بيتحفظ في «محفوظاتي» بتاريخ التقديم،
   فتقدر ترجع تعرف قدّمت على إيه وامتى. كله في هذا المتصفح، من غير حساب. */
const APPLIED_KEY = 'jobs:applied:v1';
function loadApplied(){ try { const raw = localStorage.getItem(APPLIED_KEY); const a = raw ? JSON.parse(raw) : []; return Array.isArray(a) ? a : []; } catch { return []; } }
let APPLIED = loadApplied();
function persistApplied(){ try { localStorage.setItem(APPLIED_KEY, JSON.stringify(APPLIED)); } catch {} }
const appliedAt = (job) => { const k = jobKey(job); const hit = APPLIED.find((j) => (j.key || jobKey(j)) === k); return hit ? hit.appliedAt : null; };
const isApplied = (job) => !!appliedAt(job);
function toggleApplied(job){
  const k = jobKey(job);
  const i = APPLIED.findIndex((j) => (j.key || jobKey(j)) === k);
  if (i >= 0) APPLIED.splice(i, 1);
  else {
    APPLIED.unshift({ key: k, appliedAt: new Date().toISOString() });
    if (!isSaved(job)) { SAVED.unshift({ ...job, key: k, savedAt: new Date().toISOString() }); persistSaved(); renderSavedCount(); }
  }
  persistApplied();
  render();
  try { if (document.getElementById('list')) renderSaved(); } catch (e) {}
}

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

const LOCALE = () => {
  const f = window.QA_FIXED_LANG;
  if (f && f !== 'ar' && f !== 'en') return f;
  return LANG === 'en' ? 'en-GB' : 'ar';
};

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
  const f = window.QA_FIXED_LANG;
  const h12 = !(f && f !== 'ar' && f !== 'en'); /* الفرنسية والألمانية وغيرها 24 ساعة */
  return new Intl.DateTimeFormat(LOCALE(), {
    day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: h12,
  }).format(d);
}

/* رمز دولة من حرفين في آخر النص بعد فاصلة فقط يُعرض بحروف كبيرة: «Oslo, no» تصير «Oslo, NO». للعرض فقط، لا للبيانات. */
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
/* إعلان داخلي (وظيفة للعاملين الحاليين) مش المفروض يظهر في أجندة عامة */
const INTERNAL_RE = /(^|[\s\-–—])(internal|employees only|staff only|internal only|internal posting)([\s\-–—]|$)/i;
function isInternalPosting(job) {
  const c = String(job.c || ''), t = String(job.t || '');
  if (/internal only|employees only|internal posting|staff only/i.test(t)) return true;
  return /[\-–—]\s*internal\s*$/i.test(c) || INTERNAL_RE.test(c);
}
/* العدد المعروض والمصدَّر من نفس المصفوفة — مفيش رقم مخزّن بيتعرض لوحده. */
const totalJobs = () => {
  try { return scoped().length; } catch (e) { return (typeof DATA !== 'undefined' && DATA && DATA.jobs) ? DATA.jobs.length : 0; }
};
/* أثناء التحميل الجزئي: العدد الكلي المعلن في first.json (نفس رقم الفهرس) */
/* الرقم المعلن يُستخدم فقط أثناء التحميل الجزئي كوعد بالباقي.
   وبعد ما البيانات تكتمل، العدد = طول المصفوفة المعروضة فعلًا، مش رقم مكتوب في أي ملف. */
const declaredTotal = () => {
  if (typeof DATA === 'undefined' || !DATA) return 0;
  if (DATA.partial && DATA.total) return DATA.total;
  return totalJobs();
};
const totalSources = () => {
  if (typeof DATA === 'undefined' || !DATA) return 0;
  /* عدد المصادر الحقيقي من إحصاء الملف نفسه، مش من الجزء المحمَّل */
  if (DATA.stats && DATA.stats.bySource) return Object.keys(DATA.stats.bySource).length;
  if (!DATA.jobs) return 0;
  const set = {};
  DATA.jobs.forEach((j) => { if (j && j.src) set[j.src] = 1; });
  return Object.keys(set).length;
};
const scoped = () => (state.remote ? DATA.jobs.filter(isRemote) : DATA.jobs.filter(inCountry)).filter((j) => !isInternalPosting(j));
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
    /* أعداد الفلاتر مخفية طول ما البيانات ناقصة — الرقم كان بيتحسب على الجزء المحمّل بس. */
    b.textContent = (DATA && DATA.partial) ? item.label : `${item.label} (${num(item.count)})`;
    b.addEventListener('click', () => { wantAll(); onPick(item.key); });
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
    const key = String(j.url || j.k || jobKey(j)).trim().toLowerCase();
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

/* لغة الإعلان: نصوص هولندية/ألمانية وسط واجهة عربية بتبان مكسورة،
   فبنعلّم لغة كل إعلان، وبنحط العربي والإنجليزي الأول. */
const LANG_WORDS = {
  nl: ['het','een','van','voor','met','zijn','wordt','wij','je','niet','aan','ook','bij','als','deze','onze','heeft','worden','tussen','naar'],
  de: ['und','der','die','das','mit','für','sich','werden','wir','nicht','auch','bei','eine','einen','ist','sind','als','auf','dem','des'],
  fr: ['les','des','pour','avec','vous','nous','est','une','dans','sur','plus','être','qui','que','pas','aux','votre','notre'],
  es: ['los','las','para','con','una','por','del','como','más','este','esta','sus','que','en','nuestro'],
  pt: ['os','as','para','com','uma','por','do','da','como','mais','este','esta','não','você','nosso'],
  it: ['gli','della','delle','per','con','una','che','non','sono','come','questo','questa','nostro'],
  pl: ['jest','się','oraz','dla','które','nie','na','do','będzie','pracę','firmą'],
  sv: ['och','att','för','med','som','är','det','vi','du','inte','på','har','tjänsten'],
  tr: ['ve','bir','için','ile','olarak','bu','da','de','gibi','daha','çok','ilan']
};
const LANG_NAME = {
  ar: ['عربي','Arabic'], en: ['إنجليزي','English'], nl: ['هولندي','Dutch'], de: ['ألماني','German'],
  fr: ['فرنسي','French'], es: ['إسباني','Spanish'], pt: ['برتغالي','Portuguese'], it: ['إيطالي','Italian'],
  pl: ['بولندي','Polish'], sv: ['سويدي','Swedish'], tr: ['تركي','Turkish']
};
function jobLang(job) {
  if (job._lang) return job._lang;
  const text = String(job.t || '') + ' ' + String(job.snip || '');
  let lang = 'en';
  if (/[\u0600-\u06FF]/.test(text)) lang = 'ar';
  else if (/[\u0400-\u04FF]/.test(text)) lang = 'ru';
  else {
    const words = text.toLowerCase().split(/[^a-zà-ÿąćęłńóśźżğışçöü]+/i).filter(Boolean);
    if (words.length >= 8) {
      let best = 'en', score = 0;
      for (const [lg, list] of Object.entries(LANG_WORDS)) {
        let sc = 0;
        for (const w of words) if (list.includes(w)) sc++;
        if (sc > score) { score = sc; best = lg; }
      }
      if (score >= 4) lang = best;
    }
  }
  job._lang = lang;
  return lang;
}
const langName = (lg) => { const n = LANG_NAME[lg]; return n ? n[LANG === 'en' ? 1 : 0] : lg.toUpperCase(); };
const langRank = (job) => { const l = jobLang(job); return l === 'ar' ? 0 : l === 'en' ? 1 : 2; };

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
    if (state.salary === 'text' && !job.sal) return false;
    if (state.salary === 'stated' && salState(job) !== 'stated') return false;
    if (state.salary === 'none' && salState(job) === 'stated') return false;
    if (state.fresh && !isFresh(job)) return false;
    if (!skipElig && state.elig && eligOf(job).status !== state.elig) return false;
    if (l && !`${job.loc} ${placeText(job)}`.toLowerCase().includes(l)) return false;
    if (!q) return true;
    return `${job.t} ${job.c} ${job.specAr}`.toLowerCase().includes(q);
  }).sort((a, b) => langRank(a) - langRank(b));   /* العربي والإنجليزي الأول — الفرز مستقر فترتيب كل مجموعة زي ما هو */
}

/* ---------------------------------------------------------- اختيار الدولة */

let regionNames = null;
function enCountry(cc) {
  try {
    regionNames = regionNames || new Intl.DisplayNames(['en'], { type: 'region' });
    return regionNames.of(cc) || cc;
  } catch { return cc; }
}
let fixedRegionNames = null, fixedRegionLang = null;
function fixedCountry(cc, lang) {
  try {
    if (!fixedRegionNames || fixedRegionLang !== lang) {
      fixedRegionLang = lang;
      fixedRegionNames = new Intl.DisplayNames([lang], { type: 'region' });
    }
    return fixedRegionNames.of(cc) || cc;
  } catch { return cc; }
}
const countryName = (cc) => {
  if (cc === 'all') return tr('all_world');
  const f = window.QA_FIXED_LANG;
  /* أسماء الدول أسماء معيارية في كل لغة (Inde · Alemania · Россия) — الفلتر لازم يتقرأ بلغة الصفحة */
  if (f && f !== 'ar' && f !== 'en') return fixedCountry(cc, f);
  return LANG === 'en' ? enCountry(cc) : (DATA.country[cc] || cc);
};

function countryCounts() {
  const counts = new Map();
  /* في التحميل التدريجي: الأعداد بتيجي من idx.json قبل ما الإعلانات كلها توصل. */
  if (DATA && DATA.counts && DATA.partial) {
    for (const [cc, n] of Object.entries(DATA.counts)) if (n) counts.set(cc, n);
    return counts;
  }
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
    all.textContent = `${tr('all_world')} (${num(totalJobs())})`;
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
  /* «كل العالم» محتاج الإعلانات كلها؛ في التحميل التدريجي بنجيبها الأول. */
  if (cc === 'all' && DATA && DATA.partial) {
    el('count').textContent = tr('loading');
    loadAll().then(() => pickCountry(cc)).catch(() => pickCountry(cc));
    return;
  }
  pickCountry(cc);
}

function pickCountry(cc) {
  state.country = cc;
  saveCountry(cc);
  if (cc === 'all' && DATA && DATA.partial) loadAll().catch(() => {});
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

/* المتطلبات مش في all.json (27% من حجم البيانات) — بتتحمّل من شارد صغير عند الطلب. */
const REQ_SHARDS = new Map();
function loadReqs(job){
  const kk = String(job.k || '').slice(0, 2) || '__';
  if (!REQ_SHARDS.has(kk)) REQ_SHARDS.set(kk, getJSON(`d/${kk}.json`).catch(() => ({})));
  return REQ_SHARDS.get(kk).then((m) => { job.reqs = m[job.k] || m[job.url] || []; return job.reqs; });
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
  /* وسوم نوع العمل: الإعلان نفسه بيقول هجين/من المكتب/أمريكا فقط، والزائر لازم يشوفها */
  const workTags = Array.isArray(job.tg) ? job.tg : [];
  for (const [code, key, cls] of [['hyb', 'tag_hybrid', 'hybrid'], ['off', 'tag_office', 'office'], ['uso', 'tag_usonly', 'usonly']]) {
    if (!workTags.includes(code)) continue;
    const wm = document.createElement('span');
    wm.className = `mark ${cls}`;
    wm.textContent = tr(key);
    marks.appendChild(wm);
  }
  if (isFresh(job)) {
    const fr = document.createElement('span');
    fr.className = 'mark fresh';
    fr.textContent = tr('fresh_mark');
    marks.appendChild(fr);
  }
  if (jobLang(job) !== 'ar') {
    const lg = document.createElement('span');
    lg.className = 'mark lang';
    lg.textContent = langName(jobLang(job));
    marks.appendChild(lg);
  }
  if (isApplied(job)) {
    const apMark = document.createElement('span');
    apMark.className = 'mark applied';
    const at = appliedAt(job);
    apMark.textContent = at ? tr('applied_chip', fmtDate(at)) : tr('applied_on');
    marks.appendChild(apMark);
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
  if (job.reqs === undefined) {
    const box = document.createElement('div');
    box.className = 'reqs';
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn ghost chip';
    b.textContent = tr('show_reqs');
    b.addEventListener('click', () => {
      b.disabled = true; b.textContent = tr('loading');
      loadReqs(job)
        .then(() => { const fresh = jobCard(job, options); card.replaceWith(fresh); })
        .catch(() => { b.disabled = false; b.textContent = tr('show_reqs'); });
    });
    box.appendChild(b);
    card.appendChild(box);
  } else if (job.reqs && job.reqs.length) {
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

  /* زر «قدّمت» + تاريخ التقديم — متابعة التقديم زي «My Jobs» عند المواقع الكبيرة */
  const done = isApplied(job);
  const ap = document.createElement('button');
  ap.type = 'button';
  ap.className = 'btn save' + (done ? ' on' : '');
  ap.setAttribute('aria-pressed', done ? 'true' : 'false');
  ap.innerHTML = done
    ? `<span class="ico" aria-hidden="true">✓</span> ${tr('applied_on')}`
    : `<span class="ico" aria-hidden="true">✓</span> ${tr('mark_applied')}`;
  ap.setAttribute('aria-label', done ? tr('aria_unapplied', job.t) : tr('aria_applied', job.t));
  ap.addEventListener('click', () => toggleApplied(job));
  actions.appendChild(ap);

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
    b.addEventListener('click', () => { wantAll(); state.elig = key; state.shown = PAGE; render(); });
    host.appendChild(b);
  }
}

function render() {
  if (!DATA) return;
  /* أثناء التحميل الجزئي نعرض العدد المعلن الكامل، مش عدد الجزء اللي وصل */
  el('fact').textContent = tr('fact', num(declaredTotal()), num(totalSources()));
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
      b.addEventListener('click', () => { wantAll(); state.match = !state.match; state.shown = PAGE; render(); });
      host.appendChild(b);
    }
  }

  if (state.country !== null) {
    const base = scoped();
    renderChips(el('type-chips'), typeChips(base), state.ct, 6, (v) => { state.ct = v; state.shown = PAGE; render(); }, 'type');
    renderChips(el('spec-chips'), specChips(base), state.spec, 4, (v) => { state.spec = v; state.shown = PAGE; render(); }, 'spec');

    renderElig(filtered(true));
    const all = filtered();
    /* وطول ما الملف الكامل ما وصلش، الرقم المعروض هو اللي على الشاشة فعلًا + سطر صريح
       إن الباقي بينزل. ممنوع نعرض إجمالي النتايج مش مغطّياهم. */
    el('count').textContent = DATA.partial
      ? tr('count_loading', num(all.length), num(declaredTotal()))
      : (state.remote
        ? tr('count_remote', num(all.length))
        : (all.length === base.length
          ? tr('count_all', countryName(state.country), num(all.length))
          : tr('count_part', num(all.length), num(base.length), countryName(state.country))));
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
    if (LANG === 'ar') arOnDemand(all.slice(0, state.shown));
    const remaining = all.length - Math.min(state.shown, all.length);
    const more = el('more');
    more.hidden = remaining <= 0;
    more.textContent = tr('show_more', Math.min(PAGE, remaining), num(remaining));
    el('reset').hidden = !(state.ct !== 'all' || state.spec !== 'all' || state.query || state.loc || state.elig);
  }

  renderSavedCount();
  renderSaved();
  renderWhy();
  renderJourney();
  if (window.FEAT) window.FEAT.afterRender();
}

/* سطر «إيه اللي بيميّزنا» بأرقام حقيقية من البيانات نفسها، مش شعارات. */
function renderJourney() {
  const host = el('jn4-d');
  if (!host || !DATA) return;
  const stats = DATA.stats || {};
  const total = declaredTotal();
  const sources = stats.bySource ? Object.keys(stats.bySource).length : (DATA.sources || []).length;
  host.textContent = tr('jn4_d', num(total), num(sources));
}

function renderWhy() {
  const host = el('why-list');
  if (!host || !DATA) return;
  const stats = DATA.stats || {};
  const total = totalJobs();
  const sources = stats.bySource ? Object.keys(stats.bySource).length : (DATA.sources || []).length;
  const countries = DATA.partial && DATA.counts ? Object.keys(DATA.counts).length : Object.keys(stats.byCountry || DATA.counts || {}).length;
  const items = [
    tr('why_a', num(total), num(sources), num(countries)),
    tr('why_b'),
    tr('why_c'),
    tr('why_d'),
  ];
  host.textContent = '';
  for (const text of items) {
    const li = document.createElement('li');
    li.textContent = text;
    host.appendChild(li);
  }
  const box = el('why');
  if (box) box.hidden = false;
}

/* تصدير النتائج الحالية (كل المصفّى، مش المعروض بس) لملف CSV يفتح في Excel. */
function csvCell(v) {
  const s = String(v == null ? '' : v).replace(/\s+/g, ' ').trim();
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

async function exportCSV() {
  if (!DATA) return;
  /* لو الصفحة لسه محمّلة جزء من البيانات (first.json) لازم نستنى التحميل الكامل
     الأول، وإلا الملف بيطلع ناقص. الزرار بيتقفل أثناء الانتظار عشان مايتداسش مرتين. */
  if (DATA.partial) {
    const btn = exportBtn;
    if (btn && btn.dataset.busy === '1') return;
    const label = btn ? btn.textContent : '';
    if (btn) { btn.dataset.busy = '1'; btn.disabled = true; btn.textContent = LANG === 'en' ? 'Loading all jobs…' : 'بنجهّز كل الوظائف…'; }
    try {
      await loadAll();
    } catch (e) {
      if (btn) { btn.disabled = false; btn.textContent = label; delete btn.dataset.busy; }
      el('count').textContent = LANG === 'en' ? 'Could not load all jobs. Try again.' : 'تعذّر تحميل كل الوظائف. أعد المحاولة.';
      return;
    }
    if (btn) { btn.disabled = false; btn.textContent = label; delete btn.dataset.busy; }
  }
  const rows = filtered();
  if (!rows.length) { el('count').textContent = tr('export_empty'); return; }
  const head = LANG === 'en'
    ? ['Title', 'Company', 'Location', 'Country', 'Remote', 'Contract', 'Specialty', 'Salary', 'Posted', 'Source', 'Link']
    : ['العنوان', 'الشركة', 'الموقع', 'الدولة', 'عن بُعد', 'نوع العقد', 'التخصص', 'الراتب', 'تاريخ النشر', 'المصدر', 'الرابط'];
  const lines = [head.map(csvCell).join(',')];
  for (const job of rows) {
    const cc = job.r ? '' : jobCountry(job);
    lines.push([
      titleOf(job), job.c || '', job.loc || '', cc ? countryName(cc) : '', job.r ? '1' : '',
      job.ct ? (CT[LANG][job.ct] || job.ct) : '', specLabel(job.specAr) || '', job.salq && job.sal ? job.sal : '',
      job.posted || '', DATA.labels && DATA.labels[job.src] ? DATA.labels[job.src] : job.src || '', job.url || '',
    ].map(csvCell).join(','));
  }
  const blob = new Blob(['\ufeff' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `jobs-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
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
    detail.textContent = tr((LANG === 'en' ? SOURCE_DETAIL_EN[key] : SOURCE_DETAIL[key]) || tr('src_unknown'));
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
  document.body.classList.toggle('acct-view', view === 'account');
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
  /* محفوظاتي تُرسم من المتصفح نفسه، فتعرض المحفوظات قبل وصول أي بيانات. */
  if (view === 'saved') { renderSavedCount(); renderSaved(); }
  /* الرابط يعكس الصفحة المفتوحة، فتقدر تحفظ رابط محفوظاتي أو تفتحه من رابط مباشر. */
  if (view === 'jobs' || view === 'saved') {
    try { history.replaceState(null, '', view === 'saved' ? '#saved' : '#jobs'); } catch { /* بلا تاريخ */ }
  }
  if (view === 'saved') window.scrollTo({ top: 0, behavior: 'smooth' });
}

el('q').addEventListener('input', (e) => { state.query = e.target.value; state.shown = PAGE; wantAll(); render(); });
el('loc').addEventListener('input', (e) => { state.loc = e.target.value; state.shown = PAGE; wantAll(); render(); });
el('country-q').addEventListener('input', renderPicker);
el('more').addEventListener('click', () => { state.shown += PAGE; render(); });
const exportBtn = el('export-csv');
if (exportBtn) exportBtn.addEventListener('click', exportCSV);
el('reset').addEventListener('click', () => {
  state.query = ''; state.loc = ''; state.ct = 'all'; state.spec = 'all'; state.shown = PAGE; state.match = false; state.remote = false; state.level = ''; state.special = ''; state.salary = ''; state.fresh = false; state.elig = '';
  el('q').value = ''; el('loc').value = '';
  render();
});
el('country-btn').addEventListener('click', () => { state.country = null; wantAll(); switchView('jobs'); render(); });
el('tab-jobs').addEventListener('click', () => switchView('jobs'));
el('tab-saved').addEventListener('click', () => switchView('saved'));
window.addEventListener('hashchange', () => { if (location.hash === '#saved') switchView('saved'); });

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
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', applyStatic);


/* ---------------------------------------------------------- التحميل التدريجي
   قبل كده: الصفحة كانت بتستنى data.json كامل (4.7 ميجا، 1.1 ميجا مضغوط) قبل ما
   تعرض أي إعلان. دلوقتي: idx.json صغير (بيانات الوصف وأعداد الدول) ← ملف
   الدولة المختارة بس (c/AE.json، حوالي 9 كيلوبايت مضغوط) ← والباقي بينزل في
   الخلفية ويدخل من غير ما الزائر يعمل حاجة. لو الملفات دي مش موجودة (تحديث فشل)
   بترجع لـ data.json زي الأول. */
/* صفحات /xx/ بتحمّل ملفات البيانات من جذر الموقع، مش من مجلد اللغة */
const QA_BASE = (window.QA_FIXED_LANG && window.QA_FIXED_LANG !== 'ar' && window.QA_FIXED_LANG !== 'en') ? '/jobs-site/' : '';
const QA_URL = (u) => (/^https?:|^\//.test(u) ? u : QA_BASE + u);
const getJSON = (url) => fetch(QA_URL(url), { cache: 'no-store' }).then((r) => {
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r.json();
});


/* ---------- النسخة العربية من نصوص الإعلانات (مخزّنة، مش ترجمة لحظية) ---------- */
let AR_MAP = null, AR_PROMISE = null;
function loadAr() {
  if (AR_MAP) return Promise.resolve(AR_MAP);
  if (!AR_PROMISE) {
    AR_PROMISE = fetch(QA_URL('ar.json'), { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : {}))
      .then((m) => { AR_MAP = m || {}; return AR_MAP; })
      .catch(() => { AR_MAP = {}; return AR_MAP; });
  }
  return AR_PROMISE;
}
function arKey(j) {
  /* المفتاح من النص الأصلي نفسه، عشان يفضل ثابت مهما اتحمّلت الملفات بالترتيب. */
  if (!j._ak) j._ak = (j.t || '') + '\u0001' + (j.c || '') + '\u0001' + (j.loc || '');
  return j._ak;
}
function applyAr(jobs) {
  if (LANG !== 'ar' || !AR_MAP) return jobs;
  for (const j of jobs) {
    const a = AR_MAP[arKey(j)] || AR_OD[arKey(j)];
    if (!a) continue;
    if (a.t) j.t = a.t;
    if (a.snip) j.snip = a.snip;
  }
  return jobs;
}
/* ---------- ترجمة عند الطلب: الكروت الظاهرة بس، وتتخزّن عشان ما تتكررش ---------- */
const AR_OD_KEY = 'jobs:ar:od:v1';
let AR_OD = {};
try { AR_OD = JSON.parse(localStorage.getItem(AR_OD_KEY) || '{}') || {}; } catch (e) { AR_OD = {}; }
let AR_OD_BUSY = false;
function arOdSave() { try { localStorage.setItem(AR_OD_KEY, JSON.stringify(AR_OD)); } catch (e) {} }
function arTr(text) {
  const q = encodeURIComponent(String(text || '').slice(0, 460));
  if (!q) return Promise.resolve('');
  return fetch('https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=ar&dt=t&q=' + q)
    .then((r) => (r.ok ? r.json() : null))
    .then((d) => (d && d[0] ? d[0].map((s) => (s && s[0]) || '').join('').trim() : ''))
    .catch(() => '');
}
function arOnDemand(jobs) {
  if (LANG !== 'ar' || AR_OD_BUSY || !AR_MAP) return;
  const need = [];
  for (const j of jobs) {
    const k = arKey(j);
    if (AR_MAP[k] || AR_OD[k] || !j.t) continue;
    need.push(j);
    if (need.length >= 30) break;
  }
  if (!need.length) return;
  AR_OD_BUSY = true;
  (async () => {
    let ok = 0;
    for (const j of need) {
      try {
        const t = await arTr(j.t);
        if (t && t !== j.t) {
          const s = j.snip ? await arTr(cleanSnip(j.snip).slice(0, 380)) : '';
          AR_OD[arKey(j)] = { t: t, snip: s || '' };
          ok++;
          arOdSave();
        }
      } catch (e) { /* عنصر واحد فشل ما يوقفش الباقي */ }
      await new Promise((r) => setTimeout(r, 350));
    }
    AR_OD_BUSY = false;
    if (ok && LANG === 'ar' && DATA && DATA.jobs) { applyAr(DATA.jobs); render(); }
  })();
}
/* بنترجم العناوين اللي ظاهرة فعلاً في الصفحة، مش أول الشريحة في الترتيب */
function arOnDemandFromDom() {
  if (LANG !== 'ar' || AR_OD_BUSY || !AR_MAP || typeof DATA === 'undefined' || !DATA || !DATA.jobs) return;
  const seen = {};
  for (const e of document.querySelectorAll('.card-title')) {
    const t = (e.textContent || '').trim();
    if (t && !/[\u0600-\u06FF]/.test(t)) seen[t] = 1;
  }
  const titles = Object.keys(seen);
  if (!titles.length) return;
  const jobs = [];
  for (const j of DATA.jobs) {
    if (j && j.t && seen[j.t] && !AR_MAP[arKey(j)] && !AR_OD[arKey(j)]) jobs.push(j);
    if (jobs.length >= 12) break;
  }
  if (jobs.length) arOnDemand(jobs);
}
/* الكروت بتزيد تدريجيًا بعد أول رسم، فبنعيد المحاولة كل شوية بدل مرة واحدة */
if (LANG === 'ar') {
  let odTicks = 0;
  const odTimer = setInterval(() => {
    odTicks++;
    try { if (typeof DATA !== 'undefined' && DATA && DATA.jobs) arOnDemandFromDom(); } catch (e) {}
    if (odTicks >= 30) clearInterval(odTimer);
  }, 4000);
}
if (LANG === 'ar') {
  loadAr().then(() => {
    try {
      if (typeof DATA !== 'undefined' && DATA && DATA.jobs && DATA.jobs.length) {
        applyAr(DATA.jobs);
        render();
      }
    } catch (e) { /* أول رسم لسه ما جاش */ }
  });
}

function adopt(d) {
  const before = (d.jobs || []).length;
  d.jobs = dedupeJobs(d.jobs || []);
  d.dupRemoved = before - d.jobs.length;
  if (d.stats && !d.partial) d.stats.total = d.jobs.length;
  if (LANG === 'ar') applyAr(d.jobs);
  return d;
}

function hydrate(d) {
  DATA = adopt(d);
  migrateSaved();
  renderClosing();
  renderSources();
}

let QS = null;
try { QS = new URLSearchParams(location.search); } catch { QS = new URLSearchParams(''); }

function qsCountry() {
  const c = (QS.get('c') || '').toUpperCase();
  if (c === 'ALL') return 'all';
  return c && DATA.country[c] ? c : '';
}

function initialCountry() {
  const fromUrl = qsCountry();
  if (fromUrl) return fromUrl;
  const remembered = loadCountry();
  if (remembered && (remembered === 'all' || DATA.country[remembered])) return remembered;
  const counts = countryCounts();
  return 'all';
}

/* #saved يفتح محفوظاتي مباشرة، فتقدر تحفظ الرابط أو تشاركه. */
const START_VIEW = (() => { try { return location.hash === '#saved' ? 'saved' : 'jobs'; } catch { return 'jobs'; } })();

function startWith(cc) {
  state.country = cc;
  if (QS.get('remote') === '1') state.remote = true;
  const sp = QS.get('spec');
  if (sp) state.spec = sp;
  const ct = QS.get('ct');
  if (ct) state.ct = ct;
  render();
  switchView(START_VIEW === 'saved' ? 'saved' : 'jobs');
}

let FULL = null;
/* all.json مقسوم شرايح (a/0.json، a/1.json …). بنحمّل شريحة شريحة ونضيفها
   للقايمة: أول شريحة بتوصل بسرعة والباقي بيكمل في الخلفية، والبحث بيوسّع
   مع كل شريحة. كل شريحة فيها حقول الكارت كاملة، فمفيش إعلان ناقص حقل.
   لو الشرايح مش موجودة أو حصل خطأ، بنرجع لـ all.json زي الأول. */
function loadChunks() {
  return getJSON('a/index.json').then((meta) => {
    const V = meta.vcodes || [];
    const n = meta.chunks || 0;
    if (!n) throw new Error('no chunks');
    const next = (i) => {
      if (i >= n) return Promise.resolve();
      return getJSON(`a/${i}.json`).then((part) => {
        const add = (part.jobs || []).map((j) => { if (j.vc != null) j.v = V[j.vc]; return j; });
        const last = i === n - 1;
        DATA = adopt({ ...DATA, partial: !last, jobs: DATA.jobs.concat(add) });
        if (state.view === 'jobs' || state.view === 'saved') { render(); switchView(state.view); }
        return next(i + 1);
      });
    };
    return next(0);
  });
}

function loadAll() {
  if (!DATA || !DATA.partial) return Promise.resolve();
  if (!FULL) {
    FULL = loadChunks().catch(() => getJSON('all.json').then((d) => {
      /* v اتشال من الملف واتحول لـvc (كود رقمي) — نرجّعه كائن زي الأول. */
      if (Array.isArray(d.vcodes)) { const V = d.vcodes; (d.jobs || []).forEach((j) => { if (j.vc != null) j.v = V[j.vc]; }); }
      d.partial = false;
      hydrate(d);
      if (state.view === 'jobs' || state.view === 'saved') { render(); switchView(state.view); }
    })).catch((err) => { FULL = null; throw err; });
  }
  /* بعد ما يوصل الملف الكامل لازم العدّادات تُرسم من جديد — أول رسم بيحصل على
     first.json (٣٠٠ إعلان) فالأرقام تفضل ٣٠٠ لو ما أعدناش الرسم. */
  return FULL.then(function () {
    try { if (state.view === 'jobs' || state.view === 'saved') { render(); switchView(state.view); } } catch (e) {}
  });
}

/* على شبكة موفّرة (3G/2G/Save-Data) بنعرض زر «تحميل كل الإعلانات» بدل ما نسحب
   ميجابايتات من غير إذن. لكن أول ما الزائر يبحث أو يفلتر، هو قال إنه عايز
   نتايج — ساعتها بنكمّل التحميل. التصفح العادي لوحده ما بينزّلش حاجة. */
const wantAll = () => { if (DATA && DATA.partial) loadAll().catch(() => {}); };

function showLoadAllBtn() {
  if (document.getElementById('loadAllBtn')) return;
  const anchor = el('count');
  if (!anchor || !anchor.parentNode) return;
  const b = document.createElement('button');
  b.id = 'loadAllBtn';
  b.type = 'button';
  b.className = 'load-all';
  b.textContent = tr('load_all');
  b.title = tr('load_all_hint');
  b.addEventListener('click', () => {
    b.disabled = true;
    b.textContent = tr('loading');
    loadAll().then(() => b.remove()).catch(() => { b.disabled = false; b.textContent = tr('load_all'); });
  });
  anchor.parentNode.insertBefore(b, anchor.nextSibling);
}

/* ملف كل الإعلانات ١٫١ ميجا مضغوط. قبل كده كان بيتحمّل لكل زائر بعد ٦٠٠ مللي،
   فبيزاحم أول قراءة وبيستهلك بيانات على الشبكات البطيئة. دلوقتي: بعد ما الصفحة
   تخلص تحميل وبعد وقفة، ولو الشبكة موفّرة للبيانات أو بطيئة بنسيب القرار للزائر. */
function loadRestInBackground() {
  const conn = (typeof navigator !== 'undefined' && navigator.connection) || {};
  const et = String(conn.effectiveType || '');
  const metered = conn.saveData === true || et === 'slow-2g' || et === '2g' || et === '3g';
  if (metered) { showLoadAllBtn(); return; }
  const go = () => { loadAll().catch(() => { showLoadAllBtn(); }); };
  const later = () => {
    if (typeof requestIdleCallback === 'function') requestIdleCallback(go, { timeout: 8000 });
    else setTimeout(go, 2500);
  };
  if (document.readyState === 'complete') setTimeout(later, 1500);
  else window.addEventListener('load', () => setTimeout(later, 1500), { once: true });
}

el('count').textContent = tr('loading');

getJSON('idx.json?d=' + new Date().toISOString().slice(0, 10))
  .then((meta) => {
    meta.partial = true;
    meta.jobs = [];
    hydrate(meta);
    /* idx.json بيكتب الإجمالي وقت بنائه؛ ملف التشنكات (a/index.json) هو اللي بيتحمّل
       فعلًا. نقرا رقمه في الخلفية ونصحّح الرقم المعلن عشان ما يبقاش عندنا رقمان. */
    getJSON('a/index.json').then((ix) => {
      if (ix && ix.total && DATA && DATA.total !== ix.total) { DATA.total = ix.total; render(); }
    }).catch(() => {});
    const cc = initialCountry();
    if (!cc || cc === 'all') {
      /* من يفتح محفوظاتي لا ينتظر تنزيل ملف كل الإعلانات. */
      if (START_VIEW === 'saved') { startWith('all'); loadAll().catch(() => {}); return; }
      /* مفتاح رجوع: ?nofirst=1 يرجّع السلوك القديم (انتظار data.json كامل). */
      if (QS.get('nofirst') === '1') return loadAll().then(() => startWith('all'));
      /* أول رسم من first.json (أحدث ٣٠٠ إعلان، ~٦٥ ك.ب مضغوط)، والباقي في الخلفية. */
      return getJSON('first.json')
        .then((d) => {
          DATA.jobs = adopt({ jobs: d.jobs || [] }).jobs;
          startWith('all');
          loadRestInBackground();
        })
        .catch(() => loadAll().then(() => startWith('all')));
    }
    return getJSON(`c/${cc}.json`)
      .then((d) => {
        DATA.jobs = adopt({ jobs: d.jobs || [] }).jobs;
        startWith(cc);
        loadRestInBackground();
      })
      .catch(() => loadAll().then(() => startWith(cc)));
  })
  .catch(() => getJSON('data.json').then((d) => {
    d.partial = false;
    hydrate(d);
    startWith(initialCountry());
  }))
  .catch((err) => {
    el('closing').textContent = tr('load_fail');
    console.error(err);
  });

/* تكشف الواجهة ما يحتاجه ملف الحساب، دون تغيير أي سلوك قائم. */
window.JOBS = { wantAll, get DATA() { return DATA; }, jobKey, state, render, switchView, jobCard, placeText, isSaved, toggleSaved, numNode, cleanSnip, titleOf, hasWord, levelOf, isDollar, isVisa, jobCountry, remoteCount, salState, isFresh, dedupeJobs, filtered, specLabel, CT, companyVerified, isAts: (job) => !!(job.v && job.v.kind === 'ats'),
  countryName, fmtDate, specLabel, get LANG() { return LANG; }, tr, suspicion, isFeed, badgeOk, badgeHost, hostOf };
