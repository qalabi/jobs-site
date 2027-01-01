/* ميزات إضافية: تصفية «عن بُعد» ومستوى الخبرة، قسمان للوظائف بالدولار وللوظائف التي تذكر رعاية
   التأشيرة، تنبيهات محلية داخل المتصفح (بلا بريد ولا رسائل)، وروابط صفحات الدول والتخصصات.
   لا تُغيّر أي سلوك قائم: تُرسم داخل عناصر أضيفت في index.html فقط. */
(function () {
  const J = () => window.JOBS;
  const T = {
    ar: {
      remote_all: 'كل الوظائف', remote_only: 'عن بُعد فقط',
      lvl_all: 'كل المستويات', lvl_intern: 'تدريب', lvl_junior: 'مبتدئ', lvl_senior: 'خبير',
      dollar_title: 'وظائف عن بُعد بالدولار',
      dollar_note: (n) => `${n} إعلان عن بُعد، وراتبه مذكور بالدولار في نص الإعلان نفسه.`,
      dollar_empty: 'لا يوجد الآن إعلان عن بُعد براتب مذكور بالدولار.',
      visa_title: 'إعلانات تذكر التأشيرة',
      visa_note: (n) => `${n} إعلان يذكر التأشيرة أو رعايتها في وصفه أو متطلباته. هذا نقل لنص الإعلان، وليس وعداً بها: تأكد بنفسك قبل التقديم.`,
      visa_empty: 'لا يوجد الآن إعلان يذكر التأشيرة.',
      see_all: (n) => `شاهد الكل (${n})`,
      special_dollar: 'قسم: وظائف عن بُعد بالدولار', special_visa: 'قسم: إعلانات تذكر التأشيرة', special_clear: 'إلغاء القسم',
      alerts_title: 'تنبيهاتي (في هذا المتصفح)',
      alerts_note: 'التنبيهات محفوظة في هذا المتصفح فقط: نقارنها بالإعلانات عند كل زيارة ونخبرك بالجديد. لا بريد، ولا رسائل، ولا نطلب رقمك.',
      alert_q: 'كلمة في الوظيفة', alert_q_ph: 'مثال: accountant، nurse',
      alert_country: 'الدولة', alert_spec: 'التخصص', alert_any: 'أي دولة', alert_any_spec: 'أي تخصص',
      alert_remote: 'عن بُعد فقط', alert_add: 'أضف تنبيهاً',
      alert_need: 'اكتب كلمة أو اختر دولة أو تخصصاً أولاً.',
      alert_saved: 'أُضيف التنبيه. سنخبرك هنا بكل جديد يطابقه.',
      alert_none: 'لا يوجد تنبيه بعد. أضف واحداً من الأعلى، وارجع لاحقاً لترى الجديد.',
      alert_line: (n) => `${n} إعلان مطابق`, alert_new: (n) => `${n} جديد منذ آخر زيارة`,
      alert_open: 'اعرض المطابق', alert_del: 'احذف', alert_mark: 'علّم الكل كمقروء',
      places_title: 'صفحات الدول والتخصصات',
      places_note: 'لكل دولة صفحتها، ولكل تخصص صفحته: نفس الإعلانات، بروابطها الأصلية، في صفحة مستقلة تُشارَك بسهولة.',
      places_countries: 'صفحات الدول', places_specs: 'صفحات التخصصات',
      saved_toast: 'حُفظ في محفوظاتي', removed_toast: 'أُزيل من محفوظاتي', open_saved: 'افتح محفوظاتي',
      storage_warn: 'المتصفح يمنع التخزين هنا، فمحفوظاتي وتنبيهاتي لن تبقى بعد إغلاق الصفحة.',
    },
    en: {
      remote_all: 'All jobs', remote_only: 'Remote only',
      lvl_all: 'All levels', lvl_intern: 'Internship', lvl_junior: 'Junior', lvl_senior: 'Senior',
      dollar_title: 'Remote jobs paid in dollars',
      dollar_note: (n) => `${n} remote listings with the pay stated in dollars in the listing text itself.`,
      dollar_empty: 'No remote listing with dollar pay right now.',
      visa_title: 'Listings that mention a visa',
      visa_note: (n) => `${n} listings mention a visa or sponsorship in their description or requirements. This repeats what the listing says, it is not a promise: check it yourself before applying.`,
      visa_empty: 'No listing mentions a visa right now.',
      see_all: (n) => `See all (${n})`,
      special_dollar: 'Section: remote jobs paid in dollars', special_visa: 'Section: listings that mention a visa', special_clear: 'Clear section',
      alerts_title: 'My alerts (in this browser)',
      alerts_note: 'Alerts stay in this browser: we compare them with the listings on each visit and tell you what is new. No email, no messages, no phone number.',
      alert_q: 'Keyword', alert_q_ph: 'e.g. accountant, nurse',
      alert_country: 'Country', alert_spec: 'Specialty', alert_any: 'Any country', alert_any_spec: 'Any specialty',
      alert_remote: 'Remote only', alert_add: 'Add alert',
      alert_need: 'Type a keyword or pick a country or specialty first.',
      alert_saved: 'Alert added. New matching listings will show up here.',
      alert_none: 'No alerts yet. Add one above and come back to see what is new.',
      alert_line: (n) => `${n} matching listings`, alert_new: (n) => `${n} new since your last visit`,
      alert_open: 'Show matches', alert_del: 'Delete', alert_mark: 'Mark all as read',
      places_title: 'Country and specialty pages',
      places_note: 'Every country and every specialty has its own page: the same listings, with their original links, easy to share.',
      places_countries: 'Country pages', places_specs: 'Specialty pages',
      saved_toast: 'Saved to your list', removed_toast: 'Removed from your list', open_saved: 'Open my list',
      storage_warn: 'This browser blocks storage here, so your saved jobs and alerts will not survive closing the page.',
    },
  };
  const t = (k, ...a) => {
    const lang = (window.JOBS && window.JOBS.LANG) || 'ar';
    const v = (T[lang] || T.ar)[k];
    return typeof v === 'function' ? v(...a) : (v == null ? k : v);
  };
  const mk = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  const el = (id) => document.getElementById(id);

  /* ---------------------------------------------- تنبيهات المتصفح */
  const AK = 'jobs:alerts:v1';
  let storageOk = true;
  function loadAlerts() {
    try {
      const a = JSON.parse(localStorage.getItem(AK) || '[]');
      return Array.isArray(a) ? a.filter((x) => x && x.id) : [];
    } catch { return []; }
  }
  function saveAlerts() {
    try { localStorage.setItem(AK, JSON.stringify(ALERTS)); } catch { storageOk = false; }
  }
  let ALERTS = loadAlerts();

  function hits(a) {
    const D = J() && J().DATA;
    if (!D) return [];
    const q = (a.q || '').toLowerCase();
    return D.jobs.filter((j) =>
      (!a.country || J().jobCountry(j) === a.country) &&
      (!a.spec || j.specAr === a.spec) &&
      (!a.remote || j.r) &&
      (!q || `${j.t} ${j.c}`.toLowerCase().includes(q)));
  }
  function newCount(a) {
    const seen = new Set(a.seen || []);
    // يُعدّ الإعلان مرئياً إن طابق مفتاحه الثابت، أو رابطه في تنبيهات أُنشئت قبل المفتاح.
    return hits(a).filter((j) => !seen.has(J().jobKey(j)) && !seen.has(j.url)).length;
  }
  function describe(a) {
    const bits = [];
    if (a.q) bits.push(`«${a.q}»`);
    if (a.country) bits.push(J().countryName(a.country));
    if (a.spec) bits.push(J().specLabel(a.spec));
    if (a.remote) bits.push(t('remote_only'));
    return bits.join(' · ') || t('alert_any');
  }

  function renderAlerts() {
    const host = el('alert-list');
    if (!host) return;
    host.textContent = '';
    const newAll = ALERTS.reduce((n, a) => n + newCount(a), 0);
    const badge = el('alerts-new');
    if (badge) {
      badge.textContent = newAll ? t('alert_new', newAll) : '';
      badge.hidden = !newAll;
    }
    const warn = el('alerts-warn');
    if (warn) { warn.hidden = storageOk; warn.textContent = t('storage_warn'); }
    if (!ALERTS.length) {
      host.appendChild(mk('p', 'filter-note', t('alert_none')));
      return;
    }
    for (const a of ALERTS) {
      const n = hits(a).length;
      const fresh = newCount(a);
      const card = mk('div', 'alert-card');
      const top = mk('div', 'alert-top');
      top.appendChild(mk('strong', '', describe(a)));
      const num = mk('span', 'count');
      num.textContent = fresh ? `${t('alert_line', n)} · ${t('alert_new', fresh)}` : t('alert_line', n);
      top.appendChild(num);
      card.appendChild(top);
      const row = mk('div', 'alert-actions');
      const open = mk('button', 'btn line', t('alert_open'));
      open.type = 'button';
      open.addEventListener('click', () => {
        const s = J().state;
        s.country = a.country || 'all';
        s.spec = a.spec || 'all';
        s.remote = !!a.remote;
        s.query = a.q || '';
        s.level = ''; s.special = ''; s.shown = 24;
        const qi = el('q'); if (qi) qi.value = s.query;
        J().switchView('jobs');
        J().render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      row.appendChild(open);
      if (fresh) {
        const mark = mk('button', 'btn ghost', t('alert_mark'));
        mark.type = 'button';
        mark.addEventListener('click', () => {
          a.seen = [...new Set(hits(a).map((j) => J().jobKey(j)))].slice(0, 900);
          saveAlerts(); renderAlerts();
        });
        row.appendChild(mark);
      }
      const del = mk('button', 'btn ghost', t('alert_del'));
      del.type = 'button';
      del.addEventListener('click', () => {
        ALERTS = ALERTS.filter((x) => x.id !== a.id);
        saveAlerts(); renderAlerts();
      });
      row.appendChild(del);
      card.appendChild(row);
      host.appendChild(card);
    }
  }

  function fillAlertSelects() {
    const D = J() && J().DATA;
    const cs = el('alert-country');
    const ss = el('alert-spec');
    if (!D || !cs || !ss || cs.dataset.ready) return;
    cs.appendChild(new Option(t('alert_any'), ''));
    const cc = new Map();
    for (const j of D.jobs) {
      if (j.r) continue;
      const c = J().jobCountry(j);
      if (c) cc.set(c, (cc.get(c) || 0) + 1);
    }
    const countries = [...cc.entries()].sort((a, b) => b[1] - a[1]);
    for (const [code, n] of countries) cs.appendChild(new Option(`${(D.country || {})[code] || J().countryName(code)} (${n})`, code));
    ss.appendChild(new Option(t('alert_any_spec'), ''));
    const specs = new Map();
    for (const j of D.jobs) specs.set(j.specAr, (specs.get(j.specAr) || 0) + 1);
    for (const [s, n] of [...specs.entries()].sort((a, b) => b[1] - a[1])) ss.appendChild(new Option(`${J().specLabel(s)} (${n})`, s));
    cs.dataset.ready = '1';
  }

  /* ---------------------------------------------- الشرائح والأقسام */
  function chip(host, label, on, onClick) {
    const b = mk('button', 'btn chip' + (on ? ' selected' : ''), label);
    b.type = 'button';
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
    b.addEventListener('click', () => {
      /* فلتر = الزائر عايز نتايج: نكمّل تحميل باقي الإعلانات لو لسه ناقصة. */
      const J = window.JOBS; if (J && J.wantAll) { try { J.wantAll(); } catch (e) { /* مش مشكلة */ } }
      onClick();
    });
    host.appendChild(b);
    return b;
  }

  function renderKpis() {
    const host = el('kpis');
    const D = J() && J().DATA;
    if (!host || !D) return;
    /* الأرقام دي بتاعة الموقع كله، مش الصفحة المفلترة: من stats بتاعة idx.json
       (نفس اللي بيتحسب في scripts/refresh.mjs) عشان ما تتناقضش مع سطر النتائج. */
    const st = D.stats || {};
    /* عدد الدول = نفس قائمة الدولة اللي الزائر بيختار منها (counts)، مش byCountry
       اللي بيعدّ أزواج إعلان×دولة وبيطلع أكبر من الحقيقة. */
    const countries = Object.keys(D.counts || st.byCountry || {}).length;
    const remote = (typeof st.remote === 'number') ? st.remote : J().remoteCount();
    const tiles = [
      [num(st.total || D.jobs.length), J().tr('kpi_jobs')],
      [num(countries), J().tr('kpi_countries')],
      [num(Object.keys(st.bySource || {}).length), J().tr('kpi_sources')],
      [num(remote), J().tr('kpi_remote')],
    ];
    host.textContent = '';
    for (const [v, label] of tiles) {
      const box = mk('div', 'kpi');
      box.appendChild(mk('b', '', v));
      box.appendChild(mk('span', '', label));
      host.appendChild(box);
    }
  }

  function renderFilters() {
    const s = J().state;
    const rc = el('remote-chips');
    if (rc) {
      rc.textContent = '';
      chip(rc, t('remote_all'), !s.remote, () => { s.remote = false; s.shown = 24; J().render(); });
      chip(rc, t('remote_only'), s.remote, () => { s.remote = true; s.shown = 24; J().render(); });
    }
    const lc = el('level-chips');
    if (lc) {
      lc.textContent = '';
      const opts = [['', t('lvl_all')], ['intern', t('lvl_intern')], ['junior', t('lvl_junior')], ['senior', t('lvl_senior')]];
      for (const [k, label] of opts) {
        chip(lc, label, s.level === k, () => { s.level = k; s.shown = 24; J().render(); });
      }
    }
  }

  function scopeJobs() {
    const s = J().state;
    const D = J().DATA;
    if (!D) return [];
    if (s.remote) return D.jobs.filter((j) => j.r);
    if (s.country === 'all') return D.jobs;
    return D.jobs.filter((j) => !j.r && J().jobCountry(j) === s.country);
  }

  function renderScope() {
    const host = el('scope-chips');
    if (!host) return;
    const s = J().state;
    const D = J().DATA;
    host.textContent = '';
    const countryJobs = D.jobs.filter((j) => !j.r && J().jobCountry(j) === s.country);
    const allRemote = D.jobs.filter((j) => j.r);
    const opts = [];
    if (s.country !== 'all') opts.push([J().tr('scope_country', J().countryName(s.country), num(countryJobs.length)), !s.remote, () => { s.remote = false; s.shown = 24; J().render(); }]);
    opts.push([J().tr('scope_remote', num(allRemote.length)), s.remote, () => { s.remote = true; s.shown = 24; J().render(); }]);
    opts.push([J().tr('scope_all', num(D.jobs.length)), s.country === 'all' && !s.remote, () => { s.country = 'all'; s.remote = false; s.shown = 24; J().render(); }]);
    for (const [label, on, fn] of opts) chip(host, label, on, fn);
  }

  function renderMoreFilters() {
    const s = J().state;
    const base = scopeJobs();
    const sc = el('salary-chips');
    if (sc) {
      sc.textContent = '';
      /* الأعداد ما تظهرش غير لما البيانات كلها تكون وصلت: أول ما الصفحة تفتح
         بيوصل جزء من الإعلانات بس، فالرقم بيطلع أقل من الحقيقة ويخالف العدّاد فوق. */
      const ready = !(J().DATA && J().DATA.partial);
      const stated = ready ? base.filter((j) => J().salState(j) === 'stated').length : 0;
      const lab = (txt, n) => (ready ? `${txt} (${num(n)})` : txt);
      chip(sc, lab(J().tr('salary_all'), base.length), !s.salary, () => { s.salary = ''; s.shown = 24; J().render(); });
      chip(sc, lab(J().tr('salary_stated'), stated), s.salary === 'stated', () => { s.salary = 'stated'; s.shown = 24; J().render(); });
      /* «فيه نص راتب» مش نفس «راتب مذكور»: الأول نص مكتوب، والتاني رقم اتقرأ واتحسب. */
      const withText = ready ? base.filter((j) => j.sal).length : 0;
      const tx = chip(sc, lab(J().tr('salary_text'), withText), s.salary === 'text', () => { s.salary = 'text'; s.shown = 24; J().render(); });
      if (tx) tx.title = J().tr('salary_text_hint');
      chip(sc, lab(J().tr('salary_none'), base.length - stated), s.salary === 'none', () => { s.salary = 'none'; s.shown = 24; J().render(); });
    }
    const fc = el('fresh-chips');
    if (fc) {
      fc.textContent = '';
      const ready = !(J().DATA && J().DATA.partial);
      const fresh = ready ? base.filter((j) => J().isFresh(j)).length : 0;
      const lab = (txt, n) => (ready ? `${txt} (${num(n)})` : txt);
      chip(fc, lab(J().tr('fresh_all'), base.length), !s.fresh, () => { s.fresh = false; s.shown = 24; J().render(); });
      chip(fc, lab(J().tr('fresh_only'), fresh), s.fresh, () => { s.fresh = true; s.shown = 24; J().render(); });
    }
  }

  function renderSpecialBar() {
    const bar = el('special-bar');
    if (!bar) return;
    const s = J().state;
    bar.textContent = '';
    if (!s.special) { bar.hidden = true; return; }
    bar.hidden = false;
    const label = s.special === 'dollar' ? t('special_dollar') : t('special_visa');
    bar.appendChild(mk('span', 'mark', label));
    const b = mk('button', 'btn ghost chip', t('special_clear'));
    b.type = 'button';
    b.addEventListener('click', () => { s.special = ''; s.shown = 24; J().render(); });
    bar.appendChild(b);
  }

  function renderSpecial(key, listId, noteId, allBtnId) {
    const sec = el('sec-' + key);
    const list = el(listId);
    const note = el(noteId);
    const allBtn = el(allBtnId);
    if (!sec || !list) return;
    const D = J().DATA;
    const items = D.jobs.filter((j) => (key === 'dollar' ? J().isDollar(j) : J().isVisa(j)));
    sec.hidden = false;
    list.textContent = '';
    note.textContent = items.length ? t(key + '_note', items.length) : t(key + '_empty');
    allBtn.hidden = !items.length;
    allBtn.textContent = t('see_all', items.length);
    if (!items.length) return;
    for (const job of items.slice(0, 3)) list.appendChild(J().jobCard(job));
  }

  function renderPlaces() {
    const cHost = el('country-links');
    const sHost = el('spec-links');
    const D = J() && J().DATA;
    if (!cHost || !sHost || !D || cHost.dataset.ready) return;
    const counts = new Map();
    for (const j of D.jobs) {
      if (j.r) continue;
      const c = J().jobCountry(j);
      if (c) counts.set(c, (counts.get(c) || 0) + 1);
    }
    const countries = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 16);
    for (const [cc, n] of countries) {
      const a = mk('a', 'btn chip', `${(D.country || {})[cc] || J().countryName(cc)} (${n})`);
      /* صفحة الدولة النظيفة لو موجودة: الرابط اللي بنوزّعه هو اللي بيتزحف */
      a.href = (window.QA_CLEAN && window.QA_CLEAN.countries && window.QA_CLEAN.countries.includes(cc))
        ? `job/country/${cc}/` : `country.html?c=${encodeURIComponent(cc)}`;
      cHost.appendChild(a);
    }
    const specs = new Map();
    for (const j of D.jobs) specs.set(j.specAr, (specs.get(j.specAr) || 0) + 1);
    for (const [s, n] of [...specs.entries()].sort((a, b) => b[1] - a[1])) {
      const a = mk('a', 'btn chip', `${J().specLabel(s)} (${n})`);
      a.href = (window.QA_CLEAN && window.QA_CLEAN.specs && window.QA_CLEAN.specs[s])
        ? `job/spec/${window.QA_CLEAN.specs[s]}/` : `specialty.html?s=${encodeURIComponent(s)}`;
      sHost.appendChild(a);
    }
    cHost.dataset.ready = '1';
  }

  /* ---------------------------------------------- إشعار صغير */
  let toastTimer = null;
  function toast(text, actionLabel, onAction) {
    const node = el('toast');
    if (!node) return;
    node.textContent = '';
    node.appendChild(mk('span', '', text));
    if (actionLabel) {
      const b = mk('button', 'toast-btn', actionLabel);
      b.type = 'button';
      b.addEventListener('click', () => { node.hidden = true; if (onAction) onAction(); });
      node.appendChild(b);
    }
    node.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { node.hidden = true; }, 4200);
  }

  function renderRemoteLine() {
    const node = el('remote-line');
    if (!node) return;
    const s = J().state;
    const n = J().remoteCount();
    if (s.remote || s.country === 'all' || !n) { node.hidden = true; node.textContent = ''; return; }
    node.hidden = false;
    node.textContent = '';
    node.appendChild(mk('span', '', J().tr('remote_line', n) + ' '));
    const b = mk('button', 'btn ghost chip', J().tr('remote_line_btn'));
    b.type = 'button';
    b.addEventListener('click', () => { s.remote = true; s.shown = 24; J().render(); });
    node.appendChild(b);
  }

  function afterRender() {
    if (!J() || !J().DATA) return;
    renderKpis();
    renderFilters();
    renderScope();
    renderMoreFilters();
    renderRemoteLine();
    renderSpecialBar();
    renderSpecial('dollar', 'dollar-list', 'dollar-note', 'dollar-all');
    renderSpecial('visa', 'visa-list', 'visa-note', 'visa-all');
    fillAlertSelects();
    renderAlerts();
    renderPlaces();
  }

  document.addEventListener('DOMContentLoaded', () => {
    wrapSheet();
    const rail = el('rail');
    const rt = el('rail-toggle');
    const rc = el('rail-close');
    if (rt && rail) rt.addEventListener('click', () => rail.classList.toggle('open'));
    if (rc && rail) rc.addEventListener('click', () => rail.classList.remove('open'));
    const add = el('alert-add');
    if (add) add.addEventListener('click', () => {
      const q = (el('alert-q') || {}).value || '';
      const country = (el('alert-country') || {}).value || '';
      const spec = (el('alert-spec') || {}).value || '';
      const remote = !!(el('alert-remote') || {}).checked;
      if (!q.trim() && !country && !spec && !remote) { toast(t('alert_need')); return; }
      ALERTS.unshift({ id: 'a' + Date.now(), q: q.trim(), country, spec, remote, seen: [], at: new Date().toISOString() });
      saveAlerts();
      if (el('alert-q')) el('alert-q').value = '';
      if (el('alert-remote')) el('alert-remote').checked = false;
      toast(t('alert_saved'));
      renderAlerts();
    });
    for (const [id, key] of [['dollar-all', 'dollar'], ['visa-all', 'visa']]) {
      const b = el(id);
      if (b) b.addEventListener('click', () => {
        J().state.special = key;
        J().state.country = 'all';
        J().state.shown = 24;
        J().render();
        const target = el('count');
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  });

  const LVL_KEY = 'jobs:levels:v1';
  try {
    const raw = JSON.parse(localStorage.getItem(LVL_KEY) || '{}');
    window.LEVEL_OVERRIDE = (raw && typeof raw === 'object') ? raw : {};
  } catch { window.LEVEL_OVERRIDE = {}; }
  function saveLevels() {
    try { localStorage.setItem(LVL_KEY, JSON.stringify(window.LEVEL_OVERRIDE)); } catch { /* noop */ }
  }
  const LVL_LABEL = () => ({ intern: T[window.JOBS.LANG].lvl_intern, junior: T[window.JOBS.LANG].lvl_junior, senior: T[window.JOBS.LANG].lvl_senior });

  function addLevelFix(job) {
    const sheet = el('sheet');
    if (!sheet || sheet.querySelector('.level-fix')) return;
    const box = mk('div', 'level-fix');
    box.appendChild(mk('span', 'pfact-k', J().tr('level_fix_title')));
    const now = mk('span', 'lvl-now', '');
    const labels = LVL_LABEL();
    const paint = () => { const lv = J().levelOf(job); now.textContent = lv ? labels[lv] : J().tr('level_fix_none'); };
    paint();
    box.appendChild(now);
    const row = mk('div', 'chips');
    for (const key of ['intern', 'junior', 'senior', 'none']) {
      const b = mk('button', 'btn ghost chip', key === 'none' ? J().tr('level_fix_none') : labels[key]);
      b.type = 'button';
      b.addEventListener('click', () => {
        window.LEVEL_OVERRIDE[job.url] = key;
        saveLevels();
        paint();
        J().render();
      });
      row.appendChild(b);
    }
    box.appendChild(row);
    box.appendChild(mk('p', 'filter-note', J().tr('level_fix_note')));
    sheet.appendChild(box);
  }

  let sheetJob = null;
  function keepLevelFix() {
    const sheet = el('sheet');
    if (!sheet || !sheetJob) return;
    if (el('sheet-wrap') && el('sheet-wrap').hidden) return;
    if (!sheet.children.length || sheet.querySelector('.level-fix')) return;
    try { addLevelFix(sheetJob); } catch { /* noop */ }
  }

  function wrapSheet() {
    const ACC = window.ACC;
    if (!ACC || !ACC.openJob || ACC.__featWrapped) return;
    const orig = ACC.openJob;
    ACC.openJob = function (job) {
      sheetJob = job;
      orig.call(ACC, job);
      keepLevelFix();
      setTimeout(keepLevelFix, 60);
      setTimeout(keepLevelFix, 260);
    };
    const sheet = el('sheet');
    if (sheet && window.MutationObserver) {
      const mo = new MutationObserver(() => keepLevelFix());
      mo.observe(sheet, { childList: true });
    }
    ACC.__featWrapped = true;
  }

  window.FEAT = {
    afterRender,
    renderAlerts,
    savedToast(job, added) {
      toast(added ? t('saved_toast') : t('removed_toast'), t('open_saved'), () => J().switchView('saved'));
    },
  };
})();
