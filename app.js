/* نسخة مستقلة من الواجهة: نفس منطق الفلترة الموجود في src/App.tsx بدون أي مكتبات. */
const PAGE = 24;
const MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
const SAVED_KEY = 'jobs:saved:v1';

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
  adzuna: 'واجهة API بإسناد',
  jooble: 'واجهة API عامة',
};

const el = (id) => document.getElementById(id);
const num = (n) => n.toLocaleString('en-US');

let DATA = null;
const state = { query: '', region: 'all', country: 'all', spec: 'all', shown: PAGE, view: 'jobs' };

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

const isSaved = (job) => SAVED.some((j) => j.url === job.url);

function toggleSaved(job) {
  const i = SAVED.findIndex((j) => j.url === job.url);
  if (i >= 0) SAVED.splice(i, 1);
  else SAVED.unshift({ ...job, savedAt: new Date().toISOString() });
  persistSaved();
  render();
}

function removeSaved(url) {
  SAVED = SAVED.filter((j) => j.url !== url);
  persistSaved();
  render();
}

/* ---------------------------------------------------------- تنسيق */

function fmtDate(iso) {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  const day = d.getUTCDate();
  const month = MONTHS[d.getUTCMonth()];
  const year = d.getUTCFullYear();
  return year === new Date().getUTCFullYear() ? `${day} ${month}` : `${day} ${month} ${year}`;
}

function fmtStamp(iso) {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  const parts = new Intl.DateTimeFormat('ar-EG', {
    timeZone: 'Africa/Cairo', day: 'numeric', month: 'long', year: 'numeric',
    hour: '2-digit', minute: '2-digit', hour12: true,
  }).format(d);
  return parts;
}

function placeText(job) {
  const names = (job.m || []).map((cc) => DATA.country[cc]).filter(Boolean);
  if (!names.length) return job.r ? 'عن بُعد، دول كثيرة' : (job.loc || 'موقع غير محدد');
  if (!job.r) {
    if (names.length === 1) {
      const city = (job.loc || '').split(',')[0].trim();
      const bad = /hybrid|remote|office|onsite|on-site|\d/i.test(city);
      if (city && city.length <= 26 && !bad && city.toLowerCase() !== names[0]) return `${city}، ${names[0]}`;
      return names[0];
    }
    return names.length === 2 ? `${names[0]} و${names[1]}` : `${names[0]} و${names.length - 1} دول أخرى`;
  }
  if (names.length === 1) return `عن بُعد — متاح من ${names[0]}`;
  if (names.length <= 4) return `عن بُعد — متاح من ${names.join('، ')}`;
  return `عن بُعد — متاح من ${names.length} دول`;
}

const regionCount = (key) => {
  if (key === 'all') return DATA.jobs.length;
  if (key === 'remote') return DATA.jobs.filter((j) => !j.m.length).length;
  const region = DATA.regions.find((r) => r.key === key);
  if (!region) return 0;
  const set = new Set(region.ccs);
  return DATA.jobs.filter((j) => j.m.some((cc) => set.has(cc))).length;
};

function regionChips() {
  return [
    { key: 'all', label: 'كل المناطق', count: DATA.jobs.length },
    ...DATA.regions.map((r) => ({ key: r.key, label: r.ar, count: regionCount(r.key) })),
    { key: 'remote', label: 'عن بُعد، دول كثيرة', count: regionCount('remote') },
  ];
}

function countryChips(regionKey) {
  const region = DATA.regions.find((r) => r.key === regionKey);
  if (!region) return [];
  const counts = new Map();
  for (const j of DATA.jobs) for (const cc of j.m) if (region.ccs.includes(cc)) counts.set(cc, (counts.get(cc) || 0) + 1);
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([cc, n]) => ({ key: cc, label: DATA.country[cc] || cc, count: n }));
}

const specChips = () => {
  const counts = new Map();
  for (const j of DATA.jobs) counts.set(j.specAr, (counts.get(j.specAr) || 0) + 1);
  return [
    { key: 'all', label: 'كل التخصصات', count: DATA.jobs.length },
    ...[...counts.entries()].sort((a, b) => b[1] - a[1]).map(([name, n]) => ({ key: name, label: name, count: n })),
  ];
};

const openState = { region: false, country: false, spec: false };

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
    b.textContent = open ? 'أقل' : `المزيد (${hidden})`;
    b.addEventListener('click', () => { openState[which] = !openState[which]; render(); });
    host.appendChild(b);
  }
}

function filtered() {
  const q = state.query.trim().toLowerCase();
  const regionDef = DATA.regions.find((r) => r.key === state.region);
  const regionSet = regionDef ? new Set(regionDef.ccs) : null;
  return DATA.jobs.filter((job) => {
    if (state.region === 'remote') { if (job.m.length) return false; }
    else if (regionSet) { if (!job.m.some((cc) => regionSet.has(cc))) return false; }
    if (state.country !== 'all' && !job.m.includes(state.country)) return false;
    if (state.spec !== 'all' && job.specAr !== state.spec) return false;
    if (!q) return true;
    return `${job.t} ${job.c} ${job.loc} ${job.specAr} ${job.m.map((cc) => DATA.country[cc] || '').join(' ')}`.toLowerCase().includes(q);
  });
}

/* ---------------------------------------------------------- الكروت */

function jobCard(job, options = {}) {
  const date = fmtDate(job.posted);
  const saved = isSaved(job);
  const card = document.createElement('article');
  card.className = 'card' + (saved ? ' is-saved' : '');

  const h = document.createElement('h3');
  h.className = 'card-title';
  h.textContent = job.t;
  card.appendChild(h);

  const meta = document.createElement('p');
  meta.className = 'card-meta';
  const emp = document.createElement('span');
  emp.className = 'employer';
  emp.textContent = job.c || 'شركة غير مذكورة';
  meta.appendChild(emp);
  meta.append(' · ', placeText(job), ' · ', job.specAr);
  card.appendChild(meta);

  const reqs = document.createElement('div');
  reqs.className = 'reqs';
  const label = document.createElement('span');
  label.className = 'req-label';
  label.textContent = 'المتطلبات';
  reqs.appendChild(label);
  if (job.reqs && job.reqs.length) {
    const ul = document.createElement('ul');
    ul.setAttribute('dir', 'ltr');
    ul.setAttribute('lang', 'en');
    for (const r of job.reqs) {
      const li = document.createElement('li');
      li.textContent = r;
      ul.appendChild(li);
    }
    reqs.appendChild(ul);
  } else {
    const p = document.createElement('p');
    p.className = 'req-empty';
    p.textContent = 'لم تُذكر في ملخص الإعلان. التفاصيل في الرابط.';
    reqs.appendChild(p);
  }
  card.appendChild(reqs);

  const foot = document.createElement('div');
  foot.className = 'card-foot';
  const src = document.createElement('span');
  src.textContent = `المصدر: ${DATA.labels[job.src] || job.src}`;
  foot.appendChild(src);
  if (date) {
    const d = document.createElement('span');
    d.textContent = `نُشر ${date}`;
    foot.appendChild(d);
  }

  const actions = document.createElement('div');
  actions.className = 'card-actions';

  if (options.savedView) {
    const rm = document.createElement('button');
    rm.type = 'button';
    rm.className = 'btn save on';
    rm.innerHTML = '<span class="ico" aria-hidden="true">★</span> إزالة';
    rm.setAttribute('aria-label', `إزالة «${job.t}» من محفوظاتي`);
    rm.addEventListener('click', () => removeSaved(job.url));
    actions.appendChild(rm);
  } else {
    const save = document.createElement('button');
    save.type = 'button';
    save.className = 'btn save' + (saved ? ' on' : '');
    save.setAttribute('aria-pressed', saved ? 'true' : 'false');
    save.innerHTML = saved
      ? '<span class="ico" aria-hidden="true">★</span> محفوظ'
      : '<span class="ico" aria-hidden="true">☆</span> احفظ';
    save.setAttribute('aria-label', saved ? `إزالة «${job.t}» من محفوظاتي` : `احفظ «${job.t}» في محفوظاتي`);
    save.addEventListener('click', () => toggleSaved(job));
    actions.appendChild(save);
  }

  const a = document.createElement('a');
  a.className = 'btn secondary open';
  a.href = job.url;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  a.textContent = 'افتح الإعلان';
  actions.appendChild(a);

  foot.appendChild(actions);
  card.appendChild(foot);
  return card;
}

function emptySaved() {
  const c = document.createElement('div');
  c.className = 'callout empty';
  c.innerHTML = '<strong>محفوظاتي فاضية</strong><p>اضغط «احفظ» على أي إعلان ويرجع لك هنا. المحفوظات تُخزَّن في هذا المتصفح على هذا الجهاز، فلا تحتاج حساباً ولا تسجيل دخول.</p>';
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'btn secondary';
  b.textContent = 'روح للوظائف';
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
    note.textContent = 'لا يوجد شيء محفوظ بعد.';
    list.appendChild(emptySaved());
    return;
  }
  note.textContent = storageOk
    ? `${num(SAVED.length)} إعلان محفوظ على هذا الجهاز. الإعلانات المحفوظة تبقى هنا حتى لو اختفت من قائمة اليوم.`
    : `${num(SAVED.length)} إعلان محفوظ، لكن المتصفح رفض التخزين الدائم فستضيع المحفوظات عند إغلاق الصفحة.`;
  for (const job of SAVED) list.appendChild(jobCard(job, { savedView: true }));
}

function render() {
  el('fact').textContent = `${num(DATA.stats.total)} إعلان من ${Object.keys(DATA.stats.bySource).length} مصدراً مفتوحاً`;

  renderChips(el('region-chips'), regionChips(), state.region, 6, (v) => {
    state.region = v; state.country = 'all'; state.shown = PAGE; openState.country = false; render();
  }, 'region');

  const countries = countryChips(state.region);
  const countryBlock = el('country-block');
  if (countries.length > 1) {
    countryBlock.hidden = false;
    renderChips(el('country-chips'), [{ key: 'all', label: 'كل دول المنطقة', count: regionCount(state.region) }, ...countries],
      state.country, 9, (v) => { state.country = v; state.shown = PAGE; render(); }, 'country');
  } else {
    countryBlock.hidden = true;
  }

  renderChips(el('spec-chips'), specChips(), state.spec, 4, (v) => {
    state.spec = v; state.shown = PAGE; render();
  }, 'spec');

  const all = filtered();
  el('count').textContent = all.length === DATA.jobs.length
    ? `كل الإعلانات: ${num(all.length)}`
    : `تطابق ${num(all.length)} من ${num(DATA.jobs.length)} إعلاناً`;

  const list = el('list');
  list.textContent = '';
  if (!all.length) {
    const c = document.createElement('div');
    c.className = 'callout';
    c.innerHTML = '<strong>لا نتائج</strong><p>لا يوجد إعلان يطابق هذه التصفية في البيانات المسحوبة. جرّب منطقة أو تخصصاً آخر، أو أعد ضبط التصفية.</p>';
    list.appendChild(c);
  } else {
    for (const job of all.slice(0, state.shown)) list.appendChild(jobCard(job));
  }

  const remaining = all.length - Math.min(state.shown, all.length);
  const more = el('more');
  more.hidden = remaining <= 0;
  more.textContent = `أظهر ${Math.min(PAGE, remaining)} إعلاناً آخر (باقي ${num(remaining)})`;

  el('reset').hidden = !(state.region !== 'all' || state.country !== 'all' || state.spec !== 'all' || state.query);

  renderSavedCount();
  renderSaved();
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
    detail.textContent = SOURCE_DETAIL[key] || 'مصدر مفتوح';
    const val = document.createElement('span');
    val.className = 'src-count';
    val.textContent = num(n);
    li.append(name, detail, val);
    ul.appendChild(li);
  }

  const failed = (DATA.sources || []).filter((s) => s && s.ok === false);
  const note = el('refresh-note');
  if (failed.length) {
    note.textContent = `لم يُحدَّث اليوم: ${failed.map((s) => DATA.labels[s.src] || s.src).join('، ')}. نعرض نسختها من آخر تحديث ناجح، وباقي المصادر محدَّثة.`;
  } else {
    note.textContent = 'كل المصادر تحدّثت في آخر تشغيل.';
  }
}

function switchView(view) {
  state.view = view;
  el('view-jobs').hidden = view !== 'jobs';
  el('view-saved').hidden = view !== 'saved';
  el('tab-jobs').classList.toggle('selected', view === 'jobs');
  el('tab-saved').classList.toggle('selected', view === 'saved');
  el('tab-jobs').setAttribute('aria-selected', view === 'jobs' ? 'true' : 'false');
  el('tab-saved').setAttribute('aria-selected', view === 'saved' ? 'true' : 'false');
  if (view === 'saved') window.scrollTo({ top: 0, behavior: 'smooth' });
}

el('q').addEventListener('input', (e) => { state.query = e.target.value; state.shown = PAGE; render(); });
el('more').addEventListener('click', () => { state.shown += PAGE; render(); });
el('reset').addEventListener('click', () => {
  state.query = ''; state.region = 'all'; state.country = 'all'; state.spec = 'all'; state.shown = PAGE;
  el('q').value = '';
  render();
});
el('tab-jobs').addEventListener('click', () => switchView('jobs'));
el('tab-saved').addEventListener('click', () => switchView('saved'));

fetch('data.json')
  .then((r) => r.json())
  .then((d) => {
    DATA = d;
    const stamp = fmtStamp(d.generatedAt);
    el('closing').textContent = stamp
      ? `آخر تحديث للبيانات: ${stamp} بتوقيت القاهرة. الأعداد كما وردت لحظة السحب، وقد تُغلق بعض الإعلانات أو تُحدَّث بعد ذلك. بعض الأسواق أعدادها قليلة فعلاً في المصادر المفتوحة، ونعرضها كما هي بدل حشوها. الصفحة لا ترسل أي طلب وظيفة: كل رابط ينقلك إلى الإعلان الأصلي في نافذة جديدة.`
      : 'الصفحة لا ترسل أي طلب وظيفة: كل رابط ينقلك إلى الإعلان الأصلي في نافذة جديدة.';
    renderSources();
    render();
    switchView('jobs');
  })
  .catch((err) => {
    el('closing').textContent = 'تعذّر تحميل البيانات. شغّل الصفحة من خادم محلي (python3 -m http.server) وليس بفتح الملف مباشرة.';
    console.error(err);
  });
