/* صفحات الدول والتخصصات: صفحة واحدة تُبنى من data.json حسب ?c= (دولة) أو ?s= (تخصص).
   تعرض نفس الإعلانات مع المصدر والتاريخ في كل إعلان، وتُحفظ المحفوظات في نفس مفتاح الصفحة الرئيسية. */
(function () {
  const LANG_KEY = 'jobs:lang:v1';
  const SAVED_KEY = 'jobs:saved:v1';
  let LANG = 'ar';
  try { const v = localStorage.getItem(LANG_KEY); if (v === 'en' || v === 'ar') LANG = v; } catch { /* noop */ }

  const SPEC_EN = {};
  const T = {
    ar: {
      brand: 'وظائف', back: 'رجوع للوظائف', dir: 'rtl', langBtn: 'EN',
      country_page: 'وظائف', spec_page: 'وظائف تخصص',
      count: (n, name) => `${n} إعلان في ${name}`,
      count_none: (name) => `لا يوجد إعلان في ${name} الآن.`,
      lead: 'هذه الصفحة تعرض الإعلانات من نفس المصادر المفتوحة ولوحات الشركات، ومع كل إعلان مصدره وتاريخ نشره ورابطه الأصلي. الصفحة لا ترسل أي طلب وظيفة.',
      remote: 'عن بُعد', unknown_place: 'موقع غير مذكور', no_company: 'شركة غير مذكورة', no_title: 'إعلان بدون عنوان',
      source: (s) => `المصدر: ${s}`, posted: (d) => `نُشر ${d}`,
      open: 'افتح الإعلان', save: 'احفظ', saved: 'محفوظ', more: (n) => `المزيد (${n})`,
      missing: 'لم نجد هذه الصفحة. ارجع للصفحة الرئيسية واختر دولة أو تخصصاً.',
      spec_of: 'التخصص', country_of: 'الدولة',
      all_country: 'كل إعلانات هذه الدولة', all_spec: 'كل إعلانات هذا التخصص',
      foot: 'الصفحة لا تنسّق مع أصحاب العمل ولا تستلم أي مبلغ. كل رابط ينقلك إلى الإعلان الأصلي.',
      updated: (d) => `آخر تحديث للبيانات: ${d}`,
    },
    en: {
      brand: 'Jobs', back: 'Back to jobs', dir: 'ltr', langBtn: 'عربي',
      country_page: 'Jobs in', spec_page: 'Jobs in field',
      count: (n, name) => `${n} listings in ${name}`,
      count_none: (name) => `No listings in ${name} right now.`,
      lead: 'This page shows listings from the same open sources and company boards. Every listing carries its source, its posting date and its original link. The page never submits a job application.',
      remote: 'Remote', unknown_place: 'Location not stated', no_company: 'Company not stated', no_title: 'Untitled listing',
      source: (s) => `Source: ${s}`, posted: (d) => `Posted ${d}`,
      open: 'Open listing', save: 'Save', saved: 'Saved', more: (n) => `More (${n})`,
      missing: 'We could not find this page. Go back to the home page and pick a country or a specialty.',
      spec_of: 'Specialty', country_of: 'Country',
      all_country: 'All listings in this country', all_spec: 'All listings in this specialty',
      foot: 'This page does not coordinate with employers and takes no payment. Every link opens the original listing.',
      updated: (d) => `Data last updated: ${d}`,
    },
  };
  const t = (k, ...a) => {
    const v = (T[LANG] || T.ar)[k];
    return typeof v === 'function' ? v(...a) : (v == null ? k : v);
  };
  const el = (id) => document.getElementById(id);
  const mk = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const num = (n) => Number(n || 0).toLocaleString('en-US');
  const PAGE = 40;
  let shown = PAGE;

  const params = new URLSearchParams(location.search);
  const isSpec = /specialty\.html$/.test(location.pathname) || params.has('s');
  const specAr = params.get('s') || '';
  const cc = (params.get('c') || '').toUpperCase();

  function loadSaved() {
    try { const a = JSON.parse(localStorage.getItem(SAVED_KEY) || '[]'); return Array.isArray(a) ? a.filter((x) => x && x.url) : []; } catch { return []; }
  }
  let SAVED = loadSaved();
  function persist() { try { localStorage.setItem(SAVED_KEY, JSON.stringify(SAVED)); } catch { /* noop */ } }
  const isSaved = (j) => SAVED.some((x) => x.url === j.url);

  function fmtDate(iso) {
    if (!iso) return '';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    return new Intl.DateTimeFormat(LANG === 'en' ? 'en-GB' : 'ar', { timeZone: 'UTC', day: 'numeric', month: 'long', year: 'numeric' }).format(d);
  }

  function titleOf(job) {
    const ok = (v) => /[\p{L}\p{N}]/u.test(String(v || ''));
    if (ok(job.t)) return job.t;
    if (ok(job.c)) return job.specAr ? `${job.c} — ${job.specAr}` : job.c;
    const line = String(job.snip || '').split(/[.!?·|]/)[0].trim();
    if (ok(line)) return line.slice(0, 90);
    try { return new URL(job.url).hostname.replace(/^www\./, ''); } catch { return job.src || ''; }
  }

  function card(job, labels) {
    const art = mk('article', 'card');
    const top = mk('div', 'card-top');
    const topText = mk('div', 'card-top-text');
    const meta = mk('p', 'card-meta');
    meta.textContent = `${job.c || t('no_company')} · ${LANG === 'en' ? (SPEC_EN[job.specAr] || job.specAr) : job.specAr}`;
    const h = mk('h3', 'card-title', titleOf(job));
    topText.append(meta, h);
    top.appendChild(topText);
    art.appendChild(top);

    const dl = mk('dl', 'fields');
    const row = (k, v) => { if (!v) return; const d = mk('div'); d.appendChild(mk('dt', '', k)); d.appendChild(mk('dd', '', v)); dl.appendChild(d); };
    row(LANG === 'en' ? 'Location' : 'الموقع', job.r ? t('remote') : (job.loc || t('unknown_place')));
    art.appendChild(dl);

    const foot = mk('div', 'card-foot');
    foot.appendChild(mk('span', '', t('source', (labels && labels[job.src]) || job.src || '')));
    const date = fmtDate(job.posted);
    if (date) foot.appendChild(mk('span', '', t('posted', date)));

    const actions = mk('div', 'card-actions');
    const sv = mk('button', 'btn save' + (isSaved(job) ? ' on' : ''), isSaved(job) ? `★ ${t('saved')}` : `☆ ${t('save')}`);
    sv.type = 'button';
    sv.addEventListener('click', () => {
      const i = SAVED.findIndex((x) => x.url === job.url);
      if (i >= 0) SAVED.splice(i, 1); else SAVED.unshift({ ...job, savedAt: new Date().toISOString() });
      persist();
      sv.className = 'btn save' + (isSaved(job) ? ' on' : '');
      sv.textContent = isSaved(job) ? `★ ${t('saved')}` : `☆ ${t('save')}`;
    });
    actions.appendChild(sv);
    const a = mk('a', 'btn secondary open', t('open'));
    a.href = job.url; a.target = '_blank'; a.rel = 'noopener noreferrer';
    actions.appendChild(a);
    foot.appendChild(actions);
    art.appendChild(foot);
    return art;
  }

  function applyStatic(DATA) {
    document.documentElement.lang = LANG;
    document.documentElement.dir = LANG === 'en' ? 'ltr' : 'rtl';
    const back = el('back-btn');
    if (back) back.textContent = t('back');
    const lb = el('lang-btn');
    if (lb) { lb.textContent = t('langBtn'); lb.lang = LANG === 'en' ? 'ar' : 'en'; }
    el('place-lead').textContent = t('lead');
    el('place-foot').textContent = t('foot');
    if (DATA) el('place-updated').textContent = t('updated', fmtDate(DATA.generatedAt));
  }

  function render(DATA) {
    const labels = (DATA && DATA.labels) || {};
    const all = (DATA && DATA.jobs) || [];
    let list = [];
    let name = '';
    if (isSpec) {
      list = all.filter((j) => j.specAr === specAr);
      name = LANG === 'en' ? (SPEC_EN[specAr] || specAr) : specAr;
      document.title = `${t('spec_page')} ${name} — ${t('brand')}`;
    } else {
      list = all.filter((j) => (j.m || []).includes(cc));
      name = countryName(cc, DATA);
      document.title = `${t('country_page')} ${name} — ${t('brand')}`;
    }
    el('place-h1').textContent = name || t('missing');
    el('place-count').textContent = list.length ? t('count', num(list.length), name) : t('count_none', name);
    const host = el('place-list');
    host.textContent = '';
    if (!list.length) {
      const box = mk('div', 'callout');
      box.appendChild(mk('p', '', t('missing')));
      const a = mk('a', 'btn line', t('back'));
      a.href = 'index.html';
      box.appendChild(a);
      host.appendChild(box);
      el('place-more').hidden = true;
      return;
    }
    list.sort((a, b) => String(b.posted || '').localeCompare(String(a.posted || '')));
    for (const job of list.slice(0, shown)) host.appendChild(card(job, labels));
    const more = el('place-more');
    const rest = list.length - Math.min(shown, list.length);
    more.hidden = rest <= 0;
    more.textContent = t('more', num(Math.min(PAGE, rest)));
  }

  const CC_NAMES = { EG: 'مصر', SA: 'السعودية', AE: 'الإمارات', QA: 'قطر', KW: 'الكويت', BH: 'البحرين', OM: 'عُمان', JO: 'الأردن', LB: 'لبنان', PS: 'فلسطين', SY: 'سوريا', IQ: 'العراق', YE: 'اليمن', SD: 'السودان', LY: 'ليبيا', TN: 'تونس', DZ: 'الجزائر', MA: 'المغرب', MR: 'موريتانيا', SO: 'الصومال', DJ: 'جيبوتي', KM: 'جزر القمر' };
  const CC_EN = { EG: 'Egypt', SA: 'Saudi Arabia', AE: 'United Arab Emirates', QA: 'Qatar', KW: 'Kuwait', BH: 'Bahrain', OM: 'Oman', JO: 'Jordan', LB: 'Lebanon', PS: 'Palestine', SY: 'Syria', IQ: 'Iraq', YE: 'Yemen', SD: 'Sudan', LY: 'Libya', TN: 'Tunisia', DZ: 'Algeria', MA: 'Morocco', MR: 'Mauritania', SO: 'Somalia', DJ: 'Djibouti', KM: 'Comoros' };
  function countryName(code, DATA) {
    if (LANG === 'en') return CC_EN[code] || code;
    const labels = (DATA && DATA.country) || {};
    return labels[code] || CC_NAMES[code] || code;
  }

  el('lang-btn').addEventListener('click', () => {
    LANG = LANG === 'en' ? 'ar' : 'en';
    try { localStorage.setItem(LANG_KEY, LANG); } catch { /* noop */ }
    if (DATA) { applyStatic(DATA); render(DATA); }
  });
  el('place-more').addEventListener('click', () => { shown += PAGE; render(DATA); });

  let DATA = null;
  fetch('data.json')
    .then((r) => r.json())
    .then((d) => { DATA = d; applyStatic(d); render(d); })
    .catch((err) => {
      el('place-count').textContent = t('missing');
      console.error(err);
    });
})();
