/* ==========================================================================
   المساعد — لوحة بجانب النتائج
   1) بحث بالكلام يقود تصفية الموقع نفسها (بدون نموذج لغوي وبدون مفتاح).
   2) بانى سيرة ذاتية محفوظة على جهاز الزائر، بمعاينة وطباعة PDF.
   3) خطاب تقديم من السيرة + الإعلان، بزر نسخ، وزر «قدّم» يفتح الإعلان الأصلي.

   لا اتصال بأي جهة خارجية، ولا إرسال بيانات، ولا إرسال طلبات توظيف نيابة عن أحد.
   ========================================================================== */
(function () {
  'use strict';
  var J = window.JOBS;
  if (!J) return;

  var CV_KEY = 'jobs:cv:v1';
  var isEn = function () { return document.documentElement.dir === 'ltr'; };

  /* ------------------------------------------------------------ النصوص */
  var S = {
    ar: {
      title: 'المساعد', open: 'المساعد', close: 'إغلاق',
      tab_search: 'بحث', tab_cv: 'سيرتي',
      hello: 'اكتب طلبك في سطر واحد، وأنا أضبط البحث على الموقع: «وظائف برمجة عن بُعد»، «مبيعات خبير في السعودية»، «تصميم براتب مذكور».',
      ph: 'مثال: وظائف برمجة عن بُعد',
      send: 'ابحث', reset: 'ابدأ من جديد',
      understood: 'فهمت', found: 'إعلان مطابق', nores: 'مفيش إعلان مطابق بالشروط دي. جرّب تشيل شرط أو تغيّر الدولة.',
      top: 'أعلى النتائج', refine: 'عدّل', apply: 'قدّم', letter: 'خطاب التقديم',
      copy: 'نسخ الخطاب', copied: 'تم النسخ', clear: 'مسح',
      filters_none: 'كل الوظائف', and: ' · ',
      cv_note: 'سيرتك تبقى في متصفحك على جهازك فقط. مش بتترفع لأي مكان ومش بتتبعت لحد.',
      cv_lang: 'لغة السيرة', cv_print: 'طباعة / PDF', cv_clear: 'مسح السيرة',
      f_name: 'الاسم', f_role: 'المسمى الوظيفي', f_email: 'البريد', f_phone: 'الهاتف', f_city: 'المدينة',
      f_summary: 'نبذة', f_skills: 'المهارات (افصل بفاصلة)', f_langs: 'اللغات (افصل بفاصلة)',
      f_exp: 'الخبرة', f_edu: 'التعليم',
      add_exp: 'أضف خبرة', add_edu: 'أضف تعليماً',
      x_role: 'الوظيفة', x_org: 'جهة العمل', x_period: 'الفترة', x_desc: 'ماذا فعلت فيها',
      x_degree: 'الشهادة', x_school: 'الجهة', x_year: 'الفترة',
      remove: 'حذف', preview: 'المعاينة',
      cv_empty: 'املأ الحقول وهتظهر السيرة هنا مباشرة.',
      cv_h: 'السيرة الذاتية', cv_exp: 'الخبرة العملية', cv_edu: 'التعليم', cv_skills: 'المهارات', cv_langs: 'اللغات',
      cv_saved: 'محفوظة على جهازك', cv_needs: 'اكتب الاسم أولاً.',
      letter_need_cv: 'املأ سيرتك أولاً عشان أكتب الخطاب منها.',
      letter_title: 'خطاب تقديم', letter_copy: 'نسخ', letter_close: 'إغلاق الخطاب',
      letter_src: 'مكتوب من سيرتك ومن نص الإعلان. راجعه قبل ما تبعته.',
      note_no_send: 'الموقع مش بيقدّم بدل عنك: زر «قدّم» بيفتح الإعلان الأصلي في تاب جديد، والخطاب جاهز للنسخ.',
      mode_jobs: 'بدور على وظيفة', mode_workers: 'بدور على عامل', remote_word: 'عن بُعد',
      jobs_word: 'إعلان',
      whello: 'اكتب مين محتاجه: «محتاج سباك في دبي»، «كهربائي في تورونتو»، وأنا أدوّر في دليل الحرفيين.',
      wph: 'مثال: محتاج سباك في دبي',
      worker_found: 'حرفي مطابق', worker_none: 'مفيش حرفي مطابق للشروط دي. جرّب خدمة تانية أو مدينة تانية.',
      worker_any: 'كل الخدمات', worker_all: 'كل الحرفيين', workers_tab: 'بحث عن عامل',
      worker_note: 'الملفات في الدليل أمثلة توضيحية موسومة «مثال»، بلا أسماء أو أرقام حقيقية.',
      w_all_trades: 'كل الخدمات', w_all_cities: 'كل المدن'
    },
    en: {
      title: 'Assistant', open: 'Assistant', close: 'Close',
      tab_search: 'Search', tab_cv: 'My CV',
      hello: 'Type your request in one line and I will set the site filters: "remote software jobs", "senior sales in Saudi Arabia", "design jobs with a stated salary".',
      ph: 'e.g. remote software jobs',
      send: 'Search', reset: 'Start over',
      understood: 'Understood', found: 'matching listings', nores: 'No listing matches all of that. Drop one condition or change the country.',
      top: 'Top results', refine: 'Narrow down', apply: 'Apply', letter: 'Cover letter',
      copy: 'Copy letter', copied: 'Copied', clear: 'Clear',
      filters_none: 'All jobs', and: ' · ',
      cv_note: 'Your CV stays in this browser on your device. It is not uploaded and not sent anywhere.',
      cv_lang: 'CV language', cv_print: 'Print / PDF', cv_clear: 'Clear CV',
      f_name: 'Name', f_role: 'Headline', f_email: 'Email', f_phone: 'Phone', f_city: 'City',
      f_summary: 'Summary', f_skills: 'Skills (comma separated)', f_langs: 'Languages (comma separated)',
      f_exp: 'Experience', f_edu: 'Education',
      add_exp: 'Add experience', add_edu: 'Add education',
      x_role: 'Role', x_org: 'Organisation', x_period: 'Period', x_desc: 'What you did',
      x_degree: 'Degree', x_school: 'Institution', x_year: 'Period',
      remove: 'Remove', preview: 'Preview',
      cv_empty: 'Fill the fields and your CV appears here.',
      cv_h: 'Curriculum Vitae', cv_exp: 'Experience', cv_edu: 'Education', cv_skills: 'Skills', cv_langs: 'Languages',
      cv_saved: 'Saved on your device', cv_needs: 'Add your name first.',
      letter_need_cv: 'Fill your CV first so I can write the letter from it.',
      letter_title: 'Cover letter', letter_copy: 'Copy', letter_close: 'Close letter',
      letter_src: 'Written from your CV and the listing text. Read it before you send it.',
      note_no_send: 'This site never applies for you: Apply opens the original posting in a new tab and the letter is ready to paste.',
      mode_jobs: 'Find a job', mode_workers: 'Find a worker', remote_word: 'Remote',
      jobs_word: 'listings',
      whello: 'Say what you need: "need a plumber in Dubai", "electrician in Toronto", and I search the trades directory.',
      wph: 'e.g. need a plumber in Dubai',
      worker_found: 'matching tradespeople', worker_none: 'No tradesperson matches that. Try another trade or city.',
      worker_any: 'All trades', worker_all: 'All tradespeople', workers_tab: 'Find a worker',
      worker_note: 'Directory entries are illustrative examples marked "example", with no real names or numbers.',
      w_all_trades: 'All trades', w_all_cities: 'All cities'
    }
  };
  function t(k) { var v = (S[isEn() ? 'en' : 'ar'])[k]; return v == null ? k : v; }

  /* ------------------------------------------------------------ أدوات نص */
  var AR_D = /[\u064B-\u0652\u0670\u0640]/g;
  function norm(s) {
    return String(s || '')
      .replace(AR_D, '')
      .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
      .replace(/[٠-٩]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); })
      .replace(/[۰-۹]/g, function (d) { return String(d.charCodeAt(0) - 0x06F0); })
      .toLowerCase()
      .replace(/\s+/g, ' ')
      .trim();
  }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function num(n) { return Number(n || 0).toLocaleString('en-US'); }

  /* ------------------------------------------------------------ الفهرس */
  var IDX = null;
  function index() {
    if (IDX) return IDX;
    var d = J.DATA || {};
    var dn = null;
    try { dn = new Intl.DisplayNames(['en'], { type: 'region' }); } catch (e) { dn = null; }
    var countries = [];
    Object.keys(d.country || {}).forEach(function (code) {
      var names = [norm(d.country[code])];
      if (dn) { try { var e = dn.of(code); if (e) names.push(norm(e)); } catch (err) { /* لا اسم إنجليزي */ } }
      countries.push({ code: code, names: names.filter(Boolean) });
    });
    var alias = {
      EG: ['مصر', 'egypt', 'masr', 'cairo', 'القاهره', 'الجيزه', 'اسكندريه', 'alexandria'],
      SA: ['السعوديه', 'saudi', 'ksa', 'رياض', 'riyadh', 'جده', 'jeddah', 'dammam', 'الدمام', 'مكه'],
      AE: ['الامارات', 'uae', 'emirates', 'دبي', 'dubai', 'ابوظبي', 'abu dhabi', 'الشارقه', 'sharjah'],
      QA: ['قطر', 'qatar', 'دوحه', 'doha'],
      KW: ['الكويت', 'kuwait'],
      BH: ['البحرين', 'bahrain'],
      OM: ['عمان', 'oman', 'مسقط', 'muscat'],
      JO: ['الاردن', 'jordan', 'عمّان', 'amman'],
      MA: ['المغرب', 'morocco', 'الدار البيضاء', 'casablanca'],
      DZ: ['الجزائر', 'algeria'],
      TN: ['تونس', 'tunisia'],
      IQ: ['العراق', 'iraq', 'بغداد', 'baghdad'],
      LB: ['لبنان', 'lebanon', 'بيروت', 'beirut'],
      TR: ['تركيا', 'turkey', 'turkiye', 'اسطنبول', 'istanbul'],
      US: ['امريكا', 'usa', 'united states', 'america', 'نيويورك', 'new york'],
      GB: ['بريطانيا', 'uk', 'united kingdom', 'england', 'london', 'لندن'],
      DE: ['المانيا', 'germany', 'berlin', 'برلين', 'munich', 'ميونخ'],
      FR: ['فرنسا', 'france', 'paris', 'باريس'],
      CA: ['كندا', 'canada', 'toronto', 'تورونتو'],
      NL: ['هولندا', 'netherlands', 'amsterdam', 'امستردام'],
      ES: ['اسبانيا', 'spain', 'madrid', 'مدريد'],
      IT: ['ايطاليا', 'italy', 'milan', 'ميلانو'],
      SE: ['السويد', 'sweden', 'stockholm'],
      PL: ['بولندا', 'poland', 'warsaw'],
      IN: ['الهند', 'india', 'bangalore', 'بنغالور'],
      PK: ['باكستان', 'pakistan'],
      ID: ['اندونيسيا', 'indonesia', 'jakarta'],
      MY: ['ماليزيا', 'malaysia', 'kuala lumpur'],
      SG: ['سنغافوره', 'singapore'],
      JP: ['اليابان', 'japan', 'tokyo', 'طوكيو'],
      KR: ['كوريا', 'korea', 'seoul'],
      CN: ['الصين', 'china', 'shanghai'],
      AU: ['استراليا', 'australia', 'sydney'],
      BR: ['البرازيل', 'brazil'],
      ZA: ['جنوب افريقيا', 'south africa'],
      NG: ['نيجيريا', 'nigeria', 'lagos'],
      KE: ['كينيا', 'kenya', 'nairobi'],
      RU: ['روسيا', 'russia', 'moscow']
    };
    Object.keys(alias).forEach(function (code) {
      var hit = countries.filter(function (c) { return c.code === code; })[0];
      if (hit) alias[code].forEach(function (a) { var n = norm(a); if (n && hit.names.indexOf(n) < 0) hit.names.push(n); });
    });
    countries.sort(function (a, b) { return b.names[0].length - a.names[0].length; });

    var specs = [];
    Object.keys(d.country || {}).forEach(function () {});
    (d.jobs || []).forEach(function (j) {
      if (j.specAr && specs.indexOf(j.specAr) < 0) specs.push(j.specAr);
    });
    IDX = { countries: countries, specs: specs };
    return IDX;
  }

  var SPEC_HINT = [
    ['هندسه البرمجيات', ['برمجه', 'مبرمج', 'مطور', 'مطورين', 'software', 'developer', 'engineer', 'engineering', 'frontend', 'backend', 'fullstack', 'full stack', 'programmer', 'web dev']],
    ['البيانات والذكاء الاصطناعي', ['بيانات', 'داتا', 'ذكاء اصطناعي', 'data', 'analyst', 'analytics', 'machine learning', 'ml', 'ai', 'scientist']],
    ['التصميم', ['تصميم', 'مصمم', 'design', 'designer', 'ui', 'ux', 'graphic']],
    ['التسويق والمحتوى', ['تسويق', 'ماركتنج', 'محتوي', 'marketing', 'content', 'seo', 'social media', 'copywriter']],
    ['المبيعات وتطوير الأعمال', ['مبيعات', 'بيع', 'sales', 'account executive', 'business development', 'bd']],
    ['الماليه والمحاسبه', ['محاسبه', 'محاسب', 'ماليه', 'finance', 'accountant', 'accounting', 'audit', 'bookkeep']],
    ['دعم العملاء', ['دعم', 'خدمه العملاء', 'customer support', 'support', 'helpdesk', 'call center']],
    ['الموارد البشريه والتوظيف', ['موارد بشريه', 'توظيف', 'hr', 'recruit', 'talent', 'people ops']],
    ['الامن السيبراني', ['امن سيبراني', 'سيكيورتي', 'cyber', 'security', 'soc', 'pentest']],
    ['القانون والامتثال', ['قانون', 'محامي', 'legal', 'compliance', 'lawyer', 'paralegal']],
    ['اداره المنتج', ['منتج', 'product manager', 'product owner', 'product']],
    ['العمليات والاداره', ['عمليات', 'اداره', 'operations', 'ops', 'manager', 'management', 'logistics', 'supply chain']]
  ];
  var SPEC_AR = {
    'هندسه البرمجيات': 'هندسة البرمجيات', 'البيانات والذكاء الاصطناعي': 'البيانات والذكاء الاصطناعي', 'التصميم': 'التصميم',
    'التسويق والمحتوى': 'التسويق والمحتوى', 'المبيعات وتطوير الأعمال': 'المبيعات وتطوير الأعمال', 'الماليه والمحاسبه': 'المالية والمحاسبة',
    'دعم العملاء': 'دعم العملاء', 'الموارد البشريه والتوظيف': 'الموارد البشرية والتوظيف', 'الامن السيبراني': 'الأمن السيبراني',
    'القانون والامتثال': 'القانون والامتثال', 'اداره المنتج': 'إدارة المنتج', 'العمليات والاداره': 'العمليات والإدارة',
    'تخصصات اخري': 'تخصصات أخرى'
  };

  var STOP = ('في من على عن مع الي الى او و ثم لكن كل ايضا هو هي ان انا انت نحن هم كان يكون ' +
    'وظائف وظيفه شغل عمل فرص فرصه ابحث ابحثي دور دوري عايز عاوز اريد ابغى محتاج محتاجه نفسي ابحث عن ' +
    'a an the in on at of for to and or with jobs job work works role roles position positions opening openings ' +
    'i want need looking find search show me any some best top new fresh remote please').split(/\s+/);

  function tokens(s) {
    return norm(s).split(/[^a-z0-9\u0600-\u06FF]+/).filter(function (w) { return w.length > 1; });
  }

  /* ------------------------------------------------------------ تحليل الطلب */
  function parse(text, base) {
    var f = {
      q: base.q || '', country: base.country || null, remote: base.remote || false,
      level: base.level || '', spec: base.spec || '', ct: base.ct || '',
      salary: base.salary || '', fresh: base.fresh || false, minSal: base.minSal || 0,
      hits: []
    };
    var s = norm(text);
    var rest = ' ' + s + ' ';
    function take(re) { var m = rest.match(re); if (m) { rest = rest.replace(m[0], ' '); return m; } return null; }

    if (/(^|\s)(من جديد|جديد من الاول|امسح|مسح الكل|reset|start over|clear all)(\s|$)/.test(s)) return null;

    /* دولة */
    var idx = index();
    for (var i = 0; i < idx.countries.length; i++) {
      var c = idx.countries[i];
      for (var n = 0; n < c.names.length; n++) {
        var nm = c.names[n];
        if (!nm) continue;
        var re = new RegExp('(^|[^a-z0-9\\u0600-\\u06ff])' + nm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '([^a-z0-9\\u0600-\\u06ff]|$)');
        if (re.test(rest)) {
          f.country = c.code; f.hits.push(J.countryName(c.code));
          rest = rest.replace(re, ' ');
          i = idx.countries.length; break;
        }
      }
    }
    if (!f.country && /(^|\s)(كل العالم|اي مكان|اي دوله|anywhere|worldwide|all countries|global)(\s|$)/.test(rest)) {
      f.country = 'all'; f.hits.push(isEn() ? 'worldwide' : 'كل العالم');
      rest = rest.replace(/(كل العالم|اي مكان|اي دوله|anywhere|worldwide|all countries|global)/g, ' ');
    }

    /* عن بُعد */
    if (/(^|\s)(عن بعد|اونلاين|من المنزل|ريموت|remote|work from home|wfh|home office)(\s|$)/.test(rest)) {
      f.remote = true; f.hits.push(isEn() ? 'remote' : 'عن بُعد');
      rest = rest.replace(/(عن بعد|اونلاين|من المنزل|ريموت|remote|work from home|wfh|home office)/g, ' ');
    }

    /* مستوى الخبرة */
    var lv = take(/(^|\s)(تدريب|متدرب|internship|intern|trainee)(\s|$)/);
    if (lv) { f.level = 'intern'; f.hits.push(isEn() ? 'internship' : 'تدريب'); }
    else if ((lv = take(/(^|\s)(مبتدئ|junior|jr|entry level|entry)(\s|$)/))) { f.level = 'junior'; f.hits.push(isEn() ? 'junior' : 'مبتدئ'); }
    else if ((lv = take(/(^|\s)(خبير|سينيور|senior|lead|principal|مدير|manager|head)(\s|$)/))) { f.level = 'senior'; f.hits.push(isEn() ? 'senior' : 'خبير'); }

    /* نوع العقد */
    var ct = take(/(^|\s)(دوام كامل|full time|full-time|fulltime)(\s|$)/);
    if (ct) { f.ct = 'fulltime'; f.hits.push(isEn() ? 'full-time' : 'دوام كامل'); }
    else if ((ct = take(/(^|\s)(دوام جزئي|part time|part-time|parttime)(\s|$)/))) { f.ct = 'parttime'; f.hits.push(isEn() ? 'part-time' : 'دوام جزئي'); }
    else if ((ct = take(/(^|\s)(عقد|contract|freelance)(\s|$)/))) { f.ct = 'contract'; f.hits.push(isEn() ? 'contract' : 'عقد'); }
    else if ((ct = take(/(^|\s)(مؤقت|temporary|temp)(\s|$)/))) { f.ct = 'temporary'; f.hits.push(isEn() ? 'temporary' : 'مؤقت'); }

    /* الراتب */
    var sal = take(/(^|\s)(براتب مذكور|براتب|راتب مذكور|مرتب|salary stated|with salary|paid)(\s|$)/);
    if (sal) { f.salary = 'stated'; f.hits.push(isEn() ? 'salary stated' : 'راتب مذكور'); }
    var mnum = rest.match(/(?:اكتر من|اكثر من|فوق|علي الاقل|at least|above|over|min)\s*([0-9][0-9,\.]*)/) ||
      rest.match(/([0-9][0-9,\.]*)\s*(?:دولار|جنيه|ريال|درهم|\$|usd|egp|sar|aed)/);
    if (mnum) {
      var v = parseInt(String(mnum[1]).replace(/[,\.]/g, ''), 10);
      if (v >= 300) { f.minSal = v; f.salary = 'stated'; f.hits.push((isEn() ? 'from ' : 'من ') + num(v)); rest = rest.replace(mnum[0], ' '); }
    }

    /* حديث */
    if (/(^|\s)(جديد|حديث|اخر 3 ايام|اخر اسبوع|this week|new|fresh|latest)(\s|$)/.test(rest)) {
      f.fresh = true; f.hits.push(isEn() ? 'recent' : 'حديث');
      rest = rest.replace(/(جديد|حديث|اخر 3 ايام|اخر اسبوع|this week|new|fresh|latest)/g, ' ');
    }

    /* التخصص */
    var specHit = null;
    for (var k = 0; k < SPEC_HINT.length; k++) {
      var key = SPEC_HINT[k][0], words = SPEC_HINT[k][1];
      for (var w = 0; w < words.length; w++) {
        var wn = norm(words[w]);
        if (new RegExp('(^|[^a-z0-9\\u0600-\\u06ff])' + wn + '([^a-z0-9\\u0600-\\u06ff]|$)').test(rest)) { specHit = SPEC_AR[key] || key; break; }
      }
      if (specHit) break;
    }
    if (specHit) { f.spec = specHit; f.hits.push(isEn() ? (J.specLabel ? J.specLabel(specHit) : specHit) : specHit); rest = rest.replace(/\S+/g, function (x) { return x; }); }

    /* الكلمات الباقية = استعلام */
    var cand = tokens(rest).filter(function (w) { return STOP.indexOf(w) < 0 && w.length > 1; });
    if (cand.length) {
      var best = cand[0], bestN = -1;
      for (var ci = 0; ci < cand.length; ci++) {
        var probe = norm(cand[ci]);
        var hits = (J.DATA.jobs || []).filter(function (j) {
          return (j.t || '').toLowerCase().indexOf(probe) >= 0;
        }).length;
        if (hits > bestN) { bestN = hits; best = cand[ci]; }
      }
      f.q = best;
      if (bestN > 0) f.hits.push('«' + best + '»');
    }
    return f;
  }

  /* ------------------------------------------------------------ الحالة */
  var chat = { filters: { q: '', country: null, remote: false, level: '', spec: '', ct: '', salary: '', fresh: false, minSal: 0 } };
  var cv = loadCV();

  function loadCV() {
    var empty = { lang: 'ar', name: '', role: '', email: '', phone: '', city: '', summary: '', skills: '', langs: '', exp: [], edu: [] };
    try {
      var raw = localStorage.getItem(CV_KEY);
      if (!raw) return empty;
      var v = JSON.parse(raw);
      return Object.assign(empty, v || {});
    } catch (e) { return empty; }
  }
  var saveTimer = null;
  function saveCV() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      try { localStorage.setItem(CV_KEY, JSON.stringify(cv)); } catch (e) { /* التخزين غير متاح */ }
    }, 250);
  }

  /* الفلتر الإضافي: حد أدنى للراتب السنوي المذكور. يُستدعى من filtered() في app.js. */
  function salaryMax(job) {
    if (!job.sal) return 0;
    var nums = String(job.sal).match(/[0-9][0-9,\.]*/g);
    if (!nums) return 0;
    var mx = 0;
    nums.forEach(function (x) {
      var v = parseFloat(String(x).replace(/,/g, ''));
      if (v > mx) mx = v;
    });
    if (mx > 0 && mx < 1000) mx = 0; /* أجر بالساعة أو بالشهر: لا نقارنه بحد سنوي */
    return mx;
  }
  function extraFilter(job) {
    var f = chat.filters;
    if (!f.minSal) return true;
    var mx = salaryMax(job);
    return mx >= f.minSal;
  }
  var MODE_KEY = 'jobs:mode:v1';
  var mode = 'jobs';
  try { var savedMode = localStorage.getItem(MODE_KEY); if (savedMode === 'workers' || savedMode === 'jobs') mode = savedMode; } catch (e) {}

  window.ASSIST = {
    extraFilter: extraFilter,
    setMode: function (m) { setMode(m); },
    get mode() { return mode; }
  };

  function applyToSite(f) {
    var st = J.state;
    st.query = f.q || '';
    st.country = f.country || 'all';
    st.remote = !!f.remote;
    st.level = f.level || '';
    st.spec = f.spec || 'all';
    st.ct = f.ct || 'all';
    st.salary = f.salary || '';
    st.fresh = !!f.fresh;
    st.elig = '';
    st.shown = 24;
    var q = document.getElementById('q');
    if (q) q.value = st.query;
    J.render();
  }

  /* ------------------------------------------------------------ الواجهة */
  var root, listEl, form, input, cvWrap, chatWrap, toggleBtn, overlay;

  function build() {
    var shell = document.querySelector('.shell');
    if (!shell) return false;

    root = el('aside', 'assist');
    root.id = 'assist';
    root.setAttribute('aria-label', t('title'));

    var head = el('div', 'assist-head');
    var h = el('div', 'assist-title');
    h.appendChild(el('span', 'assist-dot'));
    h.appendChild(el('strong', '', t('title')));
    var close = el('button', 'btn ghost chip assist-close', '✕');
    close.type = 'button';
    close.setAttribute('aria-label', t('close'));
    close.addEventListener('click', function () { setOpen(false); });
    head.appendChild(h);
    head.appendChild(close);

    var tabs = el('div', 'assist-tabs');
    var b1 = el('button', 'assist-tab selected', t('tab_search'));
    var b2 = el('button', 'assist-tab', t('tab_cv'));
    b1.type = 'button'; b2.type = 'button';
    tabs.appendChild(b1); tabs.appendChild(b2);

    chatWrap = el('div', 'assist-pane');
    listEl = el('div', 'assist-log');
    var hello = el('div', 'assist-msg bot', t('hello'));
    helloEl = hello;
    listEl.appendChild(hello);

    form = el('form', 'assist-form');
    input = el('input', 'assist-input');
    input.type = 'text';
    input.placeholder = t('ph');
    input.setAttribute('aria-label', t('ph'));
    input.autocomplete = 'off';
    var send = el('button', 'assist-send', t('send'));
    send.type = 'submit';
    var reset = el('button', 'assist-reset', t('reset'));
    reset.type = 'button';
    reset.addEventListener('click', function () {
      chat.filters = { q: '', country: null, remote: false, level: '', spec: '', ct: '', salary: '', fresh: false, minSal: 0 };
      applyToSite(chat.filters);
      addMsg('bot', t('reset') + ' — ' + t('filters_none'));
    });
    form.appendChild(input); form.appendChild(send);
    chatWrap.appendChild(listEl);
    chatWrap.appendChild(form);
    chatWrap.appendChild(reset);

    cvWrap = el('div', 'assist-pane hidden');
    buildCV(cvWrap);

    var body = el('div', 'assist-body');
    body.appendChild(chatWrap);
    body.appendChild(cvWrap);

    root.appendChild(head);
    root.appendChild(tabs);
    root.appendChild(body);

    b1.addEventListener('click', function () { tab(0); });
    b2.addEventListener('click', function () { tab(1); });
    function tab(i) {
      b1.classList.toggle('selected', i === 0);
      b2.classList.toggle('selected', i === 1);
      chatWrap.classList.toggle('hidden', i !== 0);
      cvWrap.classList.toggle('hidden', i !== 1);
      if (i === 1) renderCV();
    }

    shell.insertBefore(root, shell.firstChild);
    shell.classList.add('has-assist');

    overlay = el('div', 'assist-scrim');
    overlay.addEventListener('click', function () { setOpen(false); });
    document.body.appendChild(overlay);

    /* زر الفتح بجانب زر «تصفية» */
    var feedHead = document.querySelector('.feed-head');
    toggleBtn = el('button', 'btn chip assist-toggle', t('open'));
    toggleBtn.type = 'button';
    toggleBtn.setAttribute('aria-expanded', 'false');
    toggleBtn.addEventListener('click', function () { setOpen(!root.classList.contains('open')); });
    if (feedHead) {
      var railBtn = feedHead.querySelector('.rail-toggle');
      if (railBtn && railBtn.parentNode) railBtn.parentNode.insertBefore(toggleBtn, railBtn);
      else feedHead.appendChild(toggleBtn);
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = input.value.trim();
      if (!v) return;
      input.value = '';
      addMsg('user', v);
      run(v);
    });

    return true;
  }

  function setOpen(on) {
    var sh = document.querySelector('.shell');
    if (sh) sh.classList.toggle('assist-open', on);
    root.classList.toggle('open', on);
    document.body.classList.toggle('assist-open', on);
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', on ? 'true' : 'false');
    try { localStorage.setItem('jobs:assist:open', on ? '1' : '0'); } catch (e) {}
    if (on && window.innerWidth >= 1200) root.classList.add('open');
    if (on) setTimeout(function () { if (input && !cvWrap.classList.contains('hidden')) input.focus(); }, 60);
  }

  function addMsg(who, text) {
    var m = el('div', 'assist-msg ' + who);
    m.textContent = text;
    listEl.appendChild(m);
    listEl.scrollTop = listEl.scrollHeight;
    return m;
  }

  function chipsRow(items) {
    var row = el('div', 'assist-chips');
    items.forEach(function (it) {
      var b = el('button', 'btn chip', it.label);
      b.type = 'button';
      b.addEventListener('click', function () {
        addMsg('user', it.label);
        run(it.label);
      });
      row.appendChild(b);
    });
    return row;
  }

  function run(text) {
    var nt = norm(text || '').toLowerCase();
    if (workerIntent(text)) { setMode('workers'); runWorkers(text); return; }
    if (mode === 'workers' && !JOBW.test(nt)) { runWorkers(text); return; }
    if (mode === 'workers') setMode('jobs');
    var f = parse(text, chat.filters);
    if (!f) {
      chat.filters = { q: '', country: null, remote: false, level: '', spec: '', ct: '', salary: '', fresh: false, minSal: 0 };
      applyToSite(chat.filters);
      addMsg('bot', t('reset') + ' — ' + t('filters_none'));
      return;
    }
    chat.filters = f;
    applyToSite(f);
    var all = (J.filtered ? J.filtered() : []);
    var relaxed = '';
    if (!all.length) {
      var tries = [
        { label: isEn() ? 'keyword dropped' : 'بدون كلمة البحث', f: Object.assign({}, f, { q: '' }) },
        { label: isEn() ? 'specialty dropped' : 'بدون التخصص', f: Object.assign({}, f, { q: '', spec: '' }) },
        { label: isEn() ? 'country dropped' : 'بدون الدولة', f: Object.assign({}, f, { q: '', spec: '', country: null }) }
      ];
      for (var ti = 0; ti < tries.length; ti++) {
        chat.filters = tries[ti].f;
        applyToSite(tries[ti].f);
        all = (J.filtered ? J.filtered() : []);
        if (all.length) { f = tries[ti].f; relaxed = tries[ti].label; break; }
      }
    }
    var box = el('div', 'assist-msg bot');

    var line = el('div', 'assist-understood');
    line.appendChild(el('span', 'assist-k', t('understood') + ': '));
    line.appendChild(el('span', '', (f.hits.length ? f.hits.join(' · ') : t('filters_none')) + (relaxed ? ' · ' + relaxed : '')));
    box.appendChild(line);

    if (!all.length) {
      box.appendChild(el('p', 'assist-none', t('nores')));
      listEl.appendChild(box);
      listEl.scrollTop = listEl.scrollHeight;
      return;
    }

    var cnt = el('p', 'assist-count');
    cnt.appendChild(el('strong', '', num(all.length)));
    cnt.appendChild(document.createTextNode(' ' + t('found')));
    box.appendChild(cnt);

    var top = all.slice(0, 4);
    var wrap = el('div', 'assist-results');
    top.forEach(function (job) { wrap.appendChild(resultRow(job)); });
    box.appendChild(wrap);

    /* عدّل: ما الذي ينقص ليقترح الخطوة التالية */
    var next = [];
    if (!f.remote) next.push({ label: isEn() ? 'Remote' : 'عن بُعد', go: isEn() ? 'remote' : 'عن بُعد' });
    if (!f.level) next.push({ label: isEn() ? 'Senior' : 'خبير', go: isEn() ? 'senior' : 'خبير' });
    if (!f.salary) next.push({ label: isEn() ? 'Salary stated' : 'راتب مذكور', go: isEn() ? 'salary stated' : 'راتب مذكور' });
    if (f.country) {
      var specCount = {};
      all.forEach(function (j) { if (j.specAr) specCount[j.specAr] = (specCount[j.specAr] || 0) + 1; });
      var bestSpec = Object.keys(specCount).sort(function (a, b) { return specCount[b] - specCount[a]; })[0];
      if (bestSpec && bestSpec !== f.spec) next.unshift({ label: (J.specLabel ? J.specLabel(bestSpec) : bestSpec), go: (J.specLabel ? J.specLabel(bestSpec) : bestSpec) });
    }
    if (next.length) {
      var r = el('div', 'assist-refine');
      r.appendChild(el('span', 'assist-k', t('refine') + ': '));
      r.appendChild(chipsRow(next.slice(0, 4)));
      box.appendChild(r);
    }

    listEl.appendChild(box);
    listEl.scrollTop = listEl.scrollHeight;
  }

  function resultRow(job) {
    var row = el('div', 'assist-hit');
    var title = el('a', 'assist-hit-t', J.titleOf(job));
    title.href = job.url;
    title.target = '_blank';
    title.rel = 'noopener noreferrer';
    row.appendChild(title);
    var meta = el('div', 'assist-hit-m');
    var bits = [job.c];
    var ctm = (J.CT && job.ct) ? (J.CT[isEn() ? 'en' : 'ar'] || {})[job.ct] : '';
    if (ctm) bits.push(ctm);
    if (job.r) bits.push(t('remote_word'));
    if (job.sal) bits.push(job.sal);
    meta.textContent = bits.filter(Boolean).join(' · ');
    row.appendChild(meta);
    var acts = el('div', 'assist-hit-a');
    var ap = el('a', 'btn chip', t('apply') + ' ↗');
    ap.href = job.url;
    ap.target = '_blank';
    ap.rel = 'noopener noreferrer';
    var lt = el('button', 'btn chip', t('letter'));
    lt.type = 'button';
    lt.addEventListener('click', function () { showLetter(row, job); });
    acts.appendChild(ap);
    acts.appendChild(lt);
    row.appendChild(acts);
    return row;
  }


  /* ------------------------------------------------------------ بحث العمال */
  var JOBW = /(وظيف|وظايف|شغل|توظيف|job|vacanc|hiring|employ|career|راتب|salary)/;
  var WORKW = /(عامل|عمال|حرفي|حرفيين|سباك|كهربا|نجار|نقاش|دهان|تكييف|نقل عفش|نظاف|منزل|plumber|electric|clean|carpenter|paint|technician|mover|worker|handyman|maid)/;
  var wState = { trade: '', city: '' };
  var helloEl = null;

  function PD() { return window.PROVIDERS_DATA || null; }
  function tradeOf(id) { var d = PD(); if (!d) return null; for (var i = 0; i < d.TRADES.length; i++) if (d.TRADES[i].id === id) return d.TRADES[i]; return null; }
  function cityOf(id) { var d = PD(); if (!d) return null; for (var i = 0; i < d.CITIES.length; i++) if (d.CITIES[i].id === id) return d.CITIES[i]; return null; }
  function tx(o) { return o ? (isEn() ? o.en : o.ar) : ''; }

  function workerIntent(text) {
    var n = norm(text || '').toLowerCase();
    if (!n) return false;
    if (JOBW.test(n)) return false;
    return WORKW.test(n);
  }
  function workerList() {
    var d = PD();
    if (!d) return [];
    return d.PROVIDERS.filter(function (p) {
      if (wState.trade && p.trade !== wState.trade) return false;
      if (wState.city && p.city !== wState.city) return false;
      return true;
    });
  }
  function workerSummary() {
    var parts = [];
    var tr = tradeOf(wState.trade); if (tr) parts.push(tx(tr));
    var ci = cityOf(wState.city); if (ci) parts.push(tx(ci));
    return parts.join(t('and'));
  }
  function workerRow(p) {
    var row = el('div', 'assist-hit');
    var tr = tradeOf(p.trade), ci = cityOf(p.city);
    var title = el('a', 'assist-hit-t', tx(tr) + ' · ' + tx(p.area));
    title.href = 'provider.html?id=' + encodeURIComponent(p.id);
    row.appendChild(title);
    var meta = el('div', 'assist-hit-m');
    meta.textContent = [tx(ci), (p.price ? num(p.price) + (' ' + (p.currency || '') + (isEn() ? ' / hour' : ' / ساعة')) : ''), tx(p.avail)].filter(Boolean).join(' · ');
    row.appendChild(meta);
    var acts = el('div', 'assist-hit-a');
    var open = el('a', 'btn chip', isEn() ? 'Profile ↗' : 'الملف ↗');
    open.href = 'provider.html?id=' + encodeURIComponent(p.id);
    acts.appendChild(open);
    row.appendChild(acts);
    return row;
  }

  function renderWorkers() {
    var d = PD();
    if (!d) return;
    var tBox = document.getElementById('workers-trades');
    var cBox = document.getElementById('workers-cities');
    var listBox = document.getElementById('workers-list');
    var cntEl = document.getElementById('workers-count');
    var allBox = document.getElementById('workers-all');
    var noteEl = document.getElementById('workers-note');
    if (noteEl) noteEl.textContent = t('worker_note');
    if (allBox) allBox.textContent = t('worker_all');
    if (!tBox || !cBox || !listBox) return;

    tBox.innerHTML = '';
    var allT = el('button', 'btn chip' + (wState.trade ? '' : ' selected'), t('w_all_trades'));
    allT.type = 'button';
    allT.addEventListener('click', function () { wState.trade = ''; renderWorkers(); });
    tBox.appendChild(allT);
    d.TRADES.forEach(function (tr) {
      var b = el('button', 'btn chip' + (wState.trade === tr.id ? ' selected' : ''), tx(tr));
      b.type = 'button';
      b.addEventListener('click', function () { wState.trade = tr.id; renderWorkers(); });
      tBox.appendChild(b);
    });

    cBox.innerHTML = '';
    var allC = el('button', 'btn chip' + (wState.city ? '' : ' selected'), t('w_all_cities'));
    allC.type = 'button';
    allC.addEventListener('click', function () { wState.city = ''; renderWorkers(); });
    cBox.appendChild(allC);
    d.CITIES.forEach(function (ci) {
      var b = el('button', 'btn chip' + (wState.city === ci.id ? ' selected' : ''), tx(ci));
      b.type = 'button';
      b.addEventListener('click', function () { wState.city = ci.id; renderWorkers(); });
      cBox.appendChild(b);
    });

    var rows = workerList();
    listBox.innerHTML = '';
    var grid = el('div', 'workers-grid');
    rows.forEach(function (p) {
      var card = el('article', 'wcard');
      var top = el('div', 'wcard-top');
      var av = el('div', 'wcard-av', tx(tradeOf(p.trade)).slice(0, 1));
      top.appendChild(av);
      var h3 = el('h3', '', tx(tradeOf(p.trade)));
      top.appendChild(h3);
      card.appendChild(top);
      card.appendChild(el('p', 'wcard-meta', [tx(cityOf(p.city)), tx(p.area)].filter(Boolean).join(' · ')));
      if (p.price) card.appendChild(el('p', 'wcard-price', num(p.price) + (' ' + (p.currency || '') + (isEn() ? ' / hour' : ' / ساعة'))));
      card.appendChild(el('p', 'wcard-meta', (isEn() ? 'Available: ' : 'المتاح: ') + tx(p.avail)));
      var svc = el('p', 'wcard-meta', (p.services ? (isEn() ? p.services.en : p.services.ar).join(' · ') : ''));
      card.appendChild(svc);
      card.appendChild(el('span', 'wcard-badge', isEn() ? 'Example profile' : 'ملف مثال'));
      var a = el('a', 'btn secondary', isEn() ? 'Open profile' : 'افتح الملف');
      a.href = 'provider.html?id=' + encodeURIComponent(p.id);
      card.appendChild(a);
      grid.appendChild(card);
    });
    listBox.appendChild(grid);
    if (cntEl) cntEl.textContent = num(rows.length) + ' ' + t('worker_found');
  }

  function runWorkers(text) {
    var n = norm(text || '').toLowerCase();
    var d = PD();
    if (d) {
      d.TRADES.forEach(function (tr) {
        if (n.indexOf(norm(tr.ar)) >= 0 || n.indexOf(String(tr.en).toLowerCase()) >= 0) wState.trade = tr.id;
      });
      d.CITIES.forEach(function (ci) {
        if (n.indexOf(norm(ci.ar)) >= 0 || n.indexOf(String(ci.en).toLowerCase()) >= 0) wState.city = ci.id;
      });
    }
    renderWorkers();
    var rows = workerList();
    var box = el('div', 'assist-msg bot');
    var line = el('div', 'assist-understood');
    line.appendChild(el('span', 'assist-k', t('understood') + ': '));
    line.appendChild(el('span', '', workerSummary() || t('worker_any')));
    box.appendChild(line);
    if (!rows.length) {
      box.appendChild(el('p', 'assist-none', t('worker_none')));
    } else {
      var cnt = el('p', 'assist-count');
      cnt.appendChild(el('strong', '', num(rows.length)));
      cnt.appendChild(document.createTextNode(' ' + t('worker_found')));
      box.appendChild(cnt);
      var wrap = el('div', 'assist-results');
      rows.slice(0, 4).forEach(function (p) { wrap.appendChild(workerRow(p)); });
      box.appendChild(wrap);
      var all = el('a', 'btn chip', t('worker_all') + ' ↗');
      all.href = 'providers.html';
      all.style.marginTop = '8px';
      box.appendChild(all);
    }
    listEl.appendChild(box);
    listEl.scrollTop = listEl.scrollHeight;
  }

  function setMode(m) {
    mode = (m === 'workers') ? 'workers' : 'jobs';
    try { localStorage.setItem(MODE_KEY, mode); } catch (e) {}
    var mj = document.getElementById('mode-jobs');
    var mw = document.getElementById('mode-workers');
    if (mj) { mj.textContent = t('mode_jobs'); mj.classList.toggle('selected', mode === 'jobs'); }
    if (mw) { mw.textContent = t('mode_workers'); mw.classList.toggle('selected', mode === 'workers'); }
    var sr = document.getElementById('sec-results');
    var sw = document.getElementById('sec-workers');
    if (sr) sr.classList.toggle('workers-mode', mode === 'workers');
    if (sw) sw.hidden = mode !== 'workers';
    document.body.classList.toggle('workers-mode', mode === 'workers');
    if (input) input.placeholder = mode === 'workers' ? t('wph') : t('ph');
    if (helloEl) helloEl.textContent = mode === 'workers' ? t('whello') : t('hello');
    if (mode === 'workers') renderWorkers();
    else if (J.render) { try { J.render(); } catch (e) {} }
  }

  /* ------------------------------------------------------------ الخطاب */
  function cvReady() { return !!(cv.name && (cv.summary || cv.skills || cv.exp.length)); }

  function letterFor(job) {
    var en = cv.lang === 'en';
    var role = job.t || '';
    var comp = job.c || '';
    var who = cv.name || '';
    var line1 = en
      ? 'Dear ' + (comp ? comp + ' hiring team' : 'Hiring Manager') + ','
      : 'إلى ' + (comp ? 'فريق التوظيف في ' + comp : 'المسؤول عن التوظيف') + '،';
    var line2 = en
      ? 'I am writing to apply for the ' + role + ' role' + (comp ? ' at ' + comp : '') + '.'
      : 'أتقدم لوظيفة ' + role + (comp ? ' في ' + comp : '') + '.';
    var sum = (cv.summary || '').trim();
    var skills = (cv.skills || '').split(/[,،]/).map(function (x) { return x.trim(); }).filter(Boolean);
    var reqs = (job.reqs || []).slice(0, 2).map(function (r) { return String(r).replace(/\s+/g, ' ').trim(); }).filter(Boolean);
    var body = [];
    if (sum) body.push(sum);
    if (skills.length) body.push(en
      ? 'What I bring: ' + skills.slice(0, 5).join(', ') + '.'
      : 'أهم ما عندي: ' + skills.slice(0, 5).join('، ') + '.');
    if (reqs.length) {
      body.push(en
        ? 'From the listing: ' + reqs.join(' ').slice(0, 320)
        : 'من نص الإعلان: ' + reqs.join(' ').slice(0, 320));
    }
    var close = en
      ? 'My CV is attached. Thank you for your time.'
      : 'سيرتي الذاتية مرفقة. شكراً لوقتكم.';
    var sign = who ? '\n\n' + who + (cv.phone ? ' · ' + cv.phone : '') + (cv.email ? ' · ' + cv.email : '') : '';
    return [line1, '', line2, ''].concat(body.join('\n\n')).join('\n') + '\n\n' + close + sign;
  }

  function showLetter(host, job) {
    if (!cvReady()) { addMsg('bot', t('letter_need_cv')); return; }
    var old = host.querySelector('.assist-letter');
    if (old) { old.remove(); return; }
    var box = el('div', 'assist-letter');
    var ta = el('textarea', 'assist-letter-t');
    ta.readOnly = true;
    ta.rows = 8;
    ta.value = letterFor(job);
    var bar = el('div', 'assist-letter-b');
    var cp = el('button', 'btn chip', t('copy'));
    cp.type = 'button';
    cp.addEventListener('click', function () {
      var done = function () { cp.textContent = t('copied'); setTimeout(function () { cp.textContent = t('copy'); }, 1600); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(ta.value).then(done, function () { ta.select(); document.execCommand('copy'); done(); });
      } else { ta.select(); document.execCommand('copy'); done(); }
    });
    var cl = el('button', 'btn chip', t('letter_close'));
    cl.type = 'button';
    cl.addEventListener('click', function () { box.remove(); });
    bar.appendChild(cp); bar.appendChild(cl);
    box.appendChild(el('p', 'assist-note', t('letter_src')));
    box.appendChild(ta);
    box.appendChild(bar);
    host.appendChild(box);
  }

  /* ------------------------------------------------------------ السيرة */
  function buildCV(host) {
    host.textContent = '';
    var note = el('p', 'assist-note', t('cv_note'));
    host.appendChild(note);

    var bar = el('div', 'assist-cvbar');
    var langSel = el('select', 'assist-select');
    langSel.setAttribute('aria-label', (document.documentElement.lang === 'en') ? 'CV language' : 'لغة السيرة الذاتية');
    var o1 = el('option', '', isEn() ? 'Arabic CV' : 'سيرة عربية'); o1.value = 'ar';
    var o2 = el('option', '', isEn() ? 'English CV' : 'سيرة إنجليزية'); o2.value = 'en';
    langSel.appendChild(o1); langSel.appendChild(o2);
    langSel.value = cv.lang || 'ar';
    langSel.addEventListener('change', function () { cv.lang = langSel.value; saveCV(); renderCV(); });
    var pr = el('button', 'btn chip', t('cv_print'));
    pr.type = 'button';
    pr.addEventListener('click', printCV);
    var clr = el('button', 'btn ghost chip', t('cv_clear'));
    clr.type = 'button';
    clr.addEventListener('click', function () {
      if (!window.confirm(isEn() ? 'Clear the saved CV from this device?' : 'أمسح السيرة المحفوظة من الجهاز؟')) return;
      cv = { lang: langSel.value, name: '', role: '', email: '', phone: '', city: '', summary: '', skills: '', langs: '', exp: [], edu: [] };
      try { localStorage.removeItem(CV_KEY); } catch (e) {}
      buildCV(host); renderCV();
    });
    bar.appendChild(langSel); bar.appendChild(pr); bar.appendChild(clr);
    host.appendChild(bar);

    var formEl = el('div', 'cv-form');
    function field(key, label, type) {
      var l = el('label', 'cv-f');
      l.appendChild(el('span', '', label));
      var i = type === 'area' ? el('textarea', 'cv-in') : el('input', 'cv-in');
      if (type !== 'area') i.type = 'text';
      if (type === 'area') i.rows = 3;
      i.value = cv[key] || '';
      if (key === 'email' || key === 'phone') { i.dir = 'ltr'; i.style.textAlign = 'left'; }
      i.addEventListener('input', function () { cv[key] = i.value; saveCV(); renderCV(); });
      l.appendChild(i);
      formEl.appendChild(l);
      return i;
    }
    field('name', t('f_name'));
    field('role', t('f_role'));
    var two = el('div', 'cv-two');
    var e1 = field('email', t('f_email')); two.appendChild(e1.parentNode);
    var e2 = field('phone', t('f_phone')); two.appendChild(e2.parentNode);
    formEl.appendChild(two);
    field('city', t('f_city'));
    field('summary', t('f_summary'), 'area');
    field('skills', t('f_skills'));
    field('langs', t('f_langs'));

    /* خبرة */
    formEl.appendChild(el('h4', 'cv-h', t('f_exp')));
    var expWrap = el('div', 'cv-list');
    function expRow(item, i) {
      var box = el('div', 'cv-item');
      function mini(k, ph) {
        var inp = el('input', 'cv-in');
        inp.type = 'text'; inp.placeholder = ph; inp.value = item[k] || '';
        inp.addEventListener('input', function () { item[k] = inp.value; saveCV(); renderCV(); });
        return inp;
      }
      function miniA(k, ph) {
        var ta = el('textarea', 'cv-in'); ta.rows = 2; ta.placeholder = ph; ta.value = item[k] || '';
        ta.addEventListener('input', function () { item[k] = ta.value; saveCV(); renderCV(); });
        return ta;
      }
      box.appendChild(mini('role', t('x_role')));
      box.appendChild(mini('org', t('x_org')));
      box.appendChild(mini('period', t('x_period')));
      box.appendChild(miniA('desc', t('x_desc')));
      var rm = el('button', 'btn ghost chip', t('remove'));
      rm.type = 'button';
      rm.addEventListener('click', function () { cv.exp.splice(i, 1); saveCV(); buildCV(host); renderCV(); });
      box.appendChild(rm);
      return box;
    }
    cv.exp.forEach(function (it, i) { expWrap.appendChild(expRow(it, i)); });
    formEl.appendChild(expWrap);
    var addExp = el('button', 'btn chip', t('add_exp'));
    addExp.type = 'button';
    addExp.addEventListener('click', function () { cv.exp.push({ role: '', org: '', period: '', desc: '' }); saveCV(); buildCV(host); renderCV(); });
    formEl.appendChild(addExp);

    /* تعليم */
    formEl.appendChild(el('h4', 'cv-h', t('f_edu')));
    var eduWrap = el('div', 'cv-list');
    function eduRow(item, i) {
      var box = el('div', 'cv-item');
      ['degree', 'school', 'year'].forEach(function (k) {
        var inp = el('input', 'cv-in'); inp.type = 'text';
        inp.placeholder = k === 'degree' ? t('x_degree') : k === 'school' ? t('x_school') : t('x_year');
        inp.value = item[k] || '';
        inp.addEventListener('input', function () { item[k] = inp.value; saveCV(); renderCV(); });
        box.appendChild(inp);
      });
      var rm = el('button', 'btn ghost chip', t('remove'));
      rm.type = 'button';
      rm.addEventListener('click', function () { cv.edu.splice(i, 1); saveCV(); buildCV(host); renderCV(); });
      box.appendChild(rm);
      return box;
    }
    cv.edu.forEach(function (it, i) { eduWrap.appendChild(eduRow(it, i)); });
    formEl.appendChild(eduWrap);
    var addEdu = el('button', 'btn chip', t('add_edu'));
    addEdu.type = 'button';
    addEdu.addEventListener('click', function () { cv.edu.push({ degree: '', school: '', year: '' }); saveCV(); buildCV(host); renderCV(); });
    formEl.appendChild(addEdu);

    host.appendChild(formEl);

    var prev = el('div', 'cv-preview');
    prev.id = 'cv-preview';
    host.appendChild(prev);

    var printBtn2 = el('button', 'btn secondary cv-print2', t('cv_print'));
    printBtn2.type = 'button';
    printBtn2.addEventListener('click', printCV);
    host.appendChild(printBtn2);

    renderCV();
  }

  function cvHTML() {
    var en = cv.lang === 'en';
    var h = [];
    h.push('<div class="cvp" dir="' + (en ? 'ltr' : 'rtl') + '">');
    h.push('<header class="cvp-h"><h1>' + esc(cv.name || (en ? 'Your name' : 'اسمك')) + '</h1>');
    if (cv.role) h.push('<p class="cvp-role">' + esc(cv.role) + '</p>');
    var contact = [cv.city, cv.phone, cv.email].filter(Boolean).map(esc).join(' · ');
    if (contact) h.push('<p class="cvp-c">' + contact + '</p>');
    h.push('</header>');
    if (cv.summary) h.push('<section><h2>' + (en ? 'Summary' : 'نبذة') + '</h2><p>' + esc(cv.summary) + '</p></section>');
    if (cv.exp.length) {
      h.push('<section><h2>' + t('cv_exp') + '</h2>');
      cv.exp.forEach(function (x) {
        if (!(x.role || x.org || x.desc)) return;
        h.push('<div class="cvp-job"><p class="cvp-t">' + esc(x.role || '') + (x.org ? ' — ' + esc(x.org) : '') + '</p>');
        if (x.period) h.push('<p class="cvp-p">' + esc(x.period) + '</p>');
        if (x.desc) h.push('<p>' + esc(x.desc) + '</p>');
        h.push('</div>');
      });
      h.push('</section>');
    }
    if (cv.edu.length) {
      h.push('<section><h2>' + t('cv_edu') + '</h2>');
      cv.edu.forEach(function (x) {
        if (!(x.degree || x.school)) return;
        h.push('<p class="cvp-t">' + esc(x.degree || '') + (x.school ? ' — ' + esc(x.school) : '') + (x.year ? ' <span class="cvp-p">' + esc(x.year) + '</span>' : '') + '</p>');
      });
      h.push('</section>');
    }
    if (cv.skills) h.push('<section><h2>' + t('cv_skills') + '</h2><p>' + esc(cv.skills) + '</p></section>');
    if (cv.langs) h.push('<section><h2>' + t('cv_langs') + '</h2><p>' + esc(cv.langs) + '</p></section>');
    h.push('</div>');
    return h.join('');
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function renderCV() {
    var prev = document.getElementById('cv-preview');
    if (!prev) return;
    prev.innerHTML = cvHTML();
    var print = document.getElementById('cv-print');
    if (print) print.innerHTML = cvHTML();
  }

  function printCV() {
    if (!cv.name) { addMsg('bot', t('cv_needs')); return; }
    var print = document.getElementById('cv-print');
    if (!print) {
      print = el('div');
      print.id = 'cv-print';
      document.body.appendChild(print);
    }
    print.innerHTML = cvHTML();
    window.print();
  }

  /* ------------------------------------------------------------ تشغيل */
  function start() {
    if (!build()) return;
    var print = el('div');
    print.id = 'cv-print';
    document.body.appendChild(print);
    renderCV();
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && root.classList.contains('open')) setOpen(false);
    });
    var mj = document.getElementById('mode-jobs');
    var mw = document.getElementById('mode-workers');
    if (mj) mj.addEventListener('click', function () { setMode('jobs'); });
    if (mw) mw.addEventListener('click', function () { setMode('workers'); });
    setMode(mode);
    var OPEN_KEY = 'jobs:assist:open';
    var pref = null;
    try { pref = localStorage.getItem(OPEN_KEY); } catch (e) {}
    if (pref === '1') setOpen(true);   /* مفتوحش اللوحة لوحدها: بتاخد 330px من النتايج على الشاشات الكبيرة */
    var lb = document.getElementById('lang-btn');
    if (lb) lb.addEventListener('click', function () { setTimeout(rebuildStrings, 0); });
  }

  /* إعادة بناء النصوص عند تبديل اللغة (الموقع يعيد الرسم بنفسه) */
  function rebuildStrings() {
    if (!root) return;
    var open = root.classList.contains('open');
    var tabsSel = root.querySelector('.assist-tab.selected');
    var wasCv = tabsSel && tabsSel.textContent === (S.ar.tab_cv) || (tabsSel && /My CV|سيرتي/.test(tabsSel.textContent));
    root.remove();
    if (overlay) overlay.remove();
    if (toggleBtn) toggleBtn.remove();
    build();
    setMode(mode);
    if (open) setOpen(true);
    if (wasCv) {
      var b2 = root.querySelectorAll('.assist-tab')[1];
      if (b2) b2.click();
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
