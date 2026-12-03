/* واجهة مستقلة بدون مكتبات: اختيار دولة، بحث بالكلمة والموقع، نوع العقد والتخصص، ومحفوظاتي. */
const PAGE = 24;
const MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
const SAVED_KEY = 'jobs:saved:v1';
const COUNTRY_KEY = 'jobs:country:v1';
const CT_AR = { fulltime: 'دوام كامل', parttime: 'دوام جزئي', contract: 'عقد', temporary: 'مؤقت', internship: 'تدريب' };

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
const state = { query: '', loc: '', country: null, ct: 'all', spec: 'all', shown: PAGE, view: 'jobs' };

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
  const parts = new Intl.DateTimeFormat('ar', {
    day: 'numeric', month: 'long', year: 'numeric',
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

const inCountry = (job) => state.country === 'all' || job.m.includes(state.country);
const scoped = () => DATA.jobs.filter(inCountry);

const specChips = (list) => {
  const counts = new Map();
  for (const j of list) counts.set(j.specAr, (counts.get(j.specAr) || 0) + 1);
  return [
    { key: 'all', label: 'كل التخصصات', count: list.length },
    ...[...counts.entries()].sort((a, b) => b[1] - a[1]).map(([name, n]) => ({ key: name, label: name, count: n })),
  ];
};

const typeChips = (list) => {
  const counts = new Map();
  for (const j of list) if (j.ct) counts.set(j.ct, (counts.get(j.ct) || 0) + 1);
  return [
    { key: 'all', label: 'كل الأنواع', count: list.length },
    ...[...counts.entries()].sort((a, b) => b[1] - a[1]).map(([k, n]) => ({ key: k, label: CT_AR[k] || k, count: n })),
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
    b.textContent = open ? 'أقل' : `المزيد (${hidden})`;
    b.addEventListener('click', () => { openState[which] = !openState[which]; render(); });
    host.appendChild(b);
  }
}

function filtered() {
  const q = state.query.trim().toLowerCase();
  const l = state.loc.trim().toLowerCase();
  return scoped().filter((job) => {
    if (state.ct !== 'all' && job.ct !== state.ct) return false;
    if (state.spec !== 'all' && job.specAr !== state.spec) return false;
    if (l && !`${job.loc} ${placeText(job)}`.toLowerCase().includes(l)) return false;
    if (!q) return true;
    return `${job.t} ${job.c} ${job.specAr}`.toLowerCase().includes(q);
  });
}

/* ---------------------------------------------------------- اختيار الدولة */

const countryName = (cc) => (cc === 'all' ? 'كل العالم' : (DATA.country[cc] || cc));

function countryCounts() {
  const counts = new Map();
  for (const j of DATA.jobs) for (const cc of j.m) counts.set(cc, (counts.get(cc) || 0) + 1);
  return counts;
}

function renderPicker() {
  const host = el('country-grid');
  host.textContent = '';
  const q = el('country-q').value.trim().toLowerCase();
  const counts = countryCounts();
  const items = Object.keys(DATA.country)
    .map((cc) => ({ cc, name: DATA.country[cc], n: counts.get(cc) || 0 }))
    .filter((i) => !q || i.name.toLowerCase().includes(q) || i.cc.toLowerCase().includes(q) || (EN_NAMES[i.cc] || '').toLowerCase().includes(q))
    .sort((a, b) => b.n - a.n || a.name.localeCompare(b.name, 'ar'));
  const all = [{ cc: 'all', name: 'كل العالم', n: DATA.jobs.length }, ...items];
  for (const item of all) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn chip' + (item.n === 0 ? ' ghost' : '');
    b.textContent = `${item.name} (${num(item.n)})`;
    b.addEventListener('click', () => chooseCountry(item.cc));
    host.appendChild(b);
  }
}

const EN_NAMES = new Proxy({}, { get: (_, cc) => { try { return new Intl.DisplayNames(['en'], { type: 'region' }).of(String(cc)); } catch { return ''; } } });

function chooseCountry(cc) {
  state.country = cc;
  saveCountry(cc);
  state.query = ''; state.loc = ''; state.ct = 'all'; state.spec = 'all'; state.shown = PAGE;
  el('q').value = ''; el('loc').value = '';
  switchView('jobs');
  render();
  window.scrollTo({ top: 0 });
}

function coverageNote(list) {
  const note = el('coverage-note');
  if (state.country === 'all') { note.hidden = true; return; }
  const name = countryName(state.country);
  const direct = list.some((j) => j.src === 'adzuna' || j.src === 'jooble');
  if (!list.length) {
    note.textContent = `لا يوجد لدينا مصدر ولا مفتاح يغطي ${name} حالياً، فالقائمة فارغة لغياب التغطية وليس لغياب الوظائف هناك. جرّب «كل العالم».`;
    note.hidden = false;
  } else if (!direct) {
    note.textContent = `لا توجد تغطية مباشرة (Adzuna أو Jooble) لـ ${name} بعد، والنتائج وظائف عن بُعد وإعلانات الشركات المتاحة منها فقط.`;
    note.hidden = false;
  } else {
    note.hidden = true;
  }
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
  const name = (job.c || '').trim();
  const tile = document.createElement('span');
  tile.className = 'logo';
  tile.setAttribute('aria-hidden', 'true');
  const hue = hueOf(name.toLowerCase() || job.t);
  tile.style.background = `hsl(${hue} 55% 92%)`;
  tile.style.color = `hsl(${hue} 55% 28%)`;
  const m = name.match(/[\p{L}\p{N}]/u);
  if (m) {
    tile.textContent = m[0].toUpperCase();
  } else {
    tile.classList.add('neutral');
    tile.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v16M14 10h5a1 1 0 0 1 1 1v10M3 21h18M8 8h2M8 12h2M8 16h2"/></svg>';
  }
  if (job.lg && /^https:\/\//.test(job.lg)) {
    const img = document.createElement('img');
    img.alt = '';
    img.width = 44;
    img.height = 44;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.referrerPolicy = 'no-referrer';
    img.addEventListener('error', () => img.remove());
    img.src = job.lg;
    tile.appendChild(img);
  }
  return tile;
}

/* ---------------------------------------------------------- الكروت */

function jobCard(job, options = {}) {
  const date = fmtDate(job.posted);
  const saved = isSaved(job);
  const card = document.createElement('article');
  card.className = 'card' + (saved ? ' is-saved' : '');

  const top = document.createElement('div');
  top.className = 'card-top';
  top.appendChild(logoTile(job));
  const topText = document.createElement('div');
  topText.className = 'card-top-text';
  const h = document.createElement('h3');
  h.className = 'card-title';
  h.textContent = job.t;
  const meta = document.createElement('p');
  meta.className = 'card-meta';
  const emp = document.createElement('span');
  emp.className = 'employer';
  emp.textContent = job.c || 'شركة غير مذكورة';
  meta.appendChild(emp);
  meta.append(' · ', job.specAr);
  topText.append(meta, h);
  top.appendChild(topText);
  card.appendChild(top);

  const dl = document.createElement('dl');
  dl.className = 'fields';
  const row = (k, v, note) => {
    if (!v) return;
    const d = document.createElement('div');
    const dt = document.createElement('dt'); dt.textContent = k;
    const dd = document.createElement('dd'); dd.textContent = v;
    if (note) { const n = document.createElement('span'); n.className = 'src-note'; n.textContent = ` (${note})`; dd.appendChild(n); }
    d.append(dt, dd); dl.appendChild(d);
  };
  row('نوع الوظيفة', CT_AR[job.ct]);
  row('مدة العقد', job.dur, 'من الوصف');
  row('آخر موعد للتقديم', job.dl, 'من الوصف');
  row('الراتب', job.sal, job.salq ? 'من الوصف' : '');
  row('ساعات العمل', job.hrs, 'من الوصف');
  row('الموقع', placeText(job));
  card.appendChild(dl);

  if (job.reqs && job.reqs.length) {
    const reqs = document.createElement('div');
    reqs.className = 'reqs';
    const label = document.createElement('span');
    label.className = 'req-label';
    label.textContent = 'المتطلبات';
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
  } else if (job.snip) {
    const p = document.createElement('p');
    p.className = 'snip';
    p.dir = 'auto';
    p.textContent = `من الوصف: «${job.snip}»`;
    card.appendChild(p);
  }

  const foot = document.createElement('div');
  foot.className = 'card-foot';
  const src = document.createElement('span');
  src.textContent = `المصدر: ${DATA.labels[job.src] || job.src}`;
  foot.appendChild(src);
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
  const btn = el('country-btn');
  btn.hidden = state.country === null;
  if (state.country !== null) btn.textContent = `الدولة: ${countryName(state.country)} · تغيير`;

  if (state.country !== null) {
    const base = scoped();
    renderChips(el('type-chips'), typeChips(base), state.ct, 6, (v) => { state.ct = v; state.shown = PAGE; render(); }, 'type');
    renderChips(el('spec-chips'), specChips(base), state.spec, 4, (v) => { state.spec = v; state.shown = PAGE; render(); }, 'spec');

    const all = filtered();
    el('count').textContent = all.length === base.length
      ? `الإعلانات في ${countryName(state.country)}: ${num(all.length)}`
      : `تطابق ${num(all.length)} من ${num(base.length)} إعلاناً في ${countryName(state.country)}`;
    coverageNote(base);

    const list = el('list');
    list.textContent = '';
    if (!all.length && base.length) {
      const c = document.createElement('div');
      c.className = 'callout';
      c.innerHTML = '<strong>لا نتائج</strong><p>لا يوجد إعلان يطابق هذه التصفية. جرّب كلمة أو موقعاً آخر، أو أعد ضبط التصفية.</p>';
      list.appendChild(c);
    } else {
      for (const job of all.slice(0, state.shown)) list.appendChild(jobCard(job));
    }
    const remaining = all.length - Math.min(state.shown, all.length);
    const more = el('more');
    more.hidden = remaining <= 0;
    more.textContent = `أظهر ${Math.min(PAGE, remaining)} إعلاناً آخر (باقي ${num(remaining)})`;
    el('reset').hidden = !(state.ct !== 'all' || state.spec !== 'all' || state.query || state.loc);
  }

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
  const picking = view === 'jobs' && state.country === null;
  el('view-picker').hidden = !picking;
  el('view-jobs').hidden = view !== 'jobs' || picking;
  el('view-saved').hidden = view !== 'saved';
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
  state.query = ''; state.loc = ''; state.ct = 'all'; state.spec = 'all'; state.shown = PAGE;
  el('q').value = ''; el('loc').value = '';
  render();
});
el('country-btn').addEventListener('click', () => { state.country = null; switchView('jobs'); render(); });
el('tab-jobs').addEventListener('click', () => switchView('jobs'));
el('tab-saved').addEventListener('click', () => switchView('saved'));

fetch('data.json')
  .then((r) => r.json())
  .then((d) => {
    DATA = d;
    const stamp = fmtStamp(d.generatedAt);
    el('closing').textContent = stamp
      ? `آخر تحديث للبيانات: ${stamp} بتوقيت جهازك. الأعداد كما وردت لحظة السحب، وقد تُغلق بعض الإعلانات أو تُحدَّث بعد ذلك. الدول التي لا يغطيها مصدر مباشر نقول ذلك صراحة بدل عرض قائمة فارغة. الصفحة لا ترسل أي طلب وظيفة: كل رابط ينقلك إلى الإعلان الأصلي في نافذة جديدة.`
      : 'الصفحة لا ترسل أي طلب وظيفة: كل رابط ينقلك إلى الإعلان الأصلي في نافذة جديدة.';
    renderSources();
    const remembered = loadCountry();
    state.country = remembered && (remembered === 'all' || DATA.country[remembered]) ? remembered : null;
    render();
    switchView('jobs');
  })
  .catch((err) => {
    el('closing').textContent = 'تعذّر تحميل البيانات. شغّل الصفحة من خادم محلي (python3 -m http.server) وليس بفتح الملف مباشرة.';
    console.error(err);
  });
