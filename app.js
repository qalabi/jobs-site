/* نسخة مستقلة من الواجهة: نفس منطق الفلترة الموجود في src/App.tsx بدون أي مكتبات. */
const PAGE = 24;
const MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

const SOURCE_DETAIL = {
  greenhouse: 'لوحات 19 شركة',
  smartrecruiters: 'لوحات شركتين',
  workable: 'لوحات 4 شركات',
  ashby: 'لوحات 5 شركات',
  lever: 'لوحات شركتين',
  wwr: 'خلاصة RSS',
  remoteok: 'واجهة API عامة',
  arbeitnow: 'واجهة API عامة',
  himalayas: 'واجهة API عامة',
  remotive: 'واجهة API عامة',
  jobicy: 'واجهة API عامة',
  workingnomads: 'واجهة API عامة',
};

const el = (id) => document.getElementById(id);
const num = (n) => n.toLocaleString('en-US');

let DATA = null;
const state = { query: '', region: 'all', country: 'all', spec: 'all', shown: PAGE };

function fmtDate(iso) {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  const day = d.getUTCDate();
  const month = MONTHS[d.getUTCMonth()];
  const year = d.getUTCFullYear();
  return year === 2026 ? `${day} ${month}` : `${day} ${month} ${year}`;
}

function placeText(job) {
  const names = job.m.map((cc) => DATA.country[cc]).filter(Boolean);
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

function jobCard(job) {
  const date = fmtDate(job.posted);
  const card = document.createElement('article');
  card.className = 'card';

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
  if (job.reqs.length) {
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
  const a = document.createElement('a');
  a.className = 'btn secondary open';
  a.href = job.url;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  a.textContent = 'افتح الإعلان';
  foot.appendChild(a);
  card.appendChild(foot);
  return card;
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
}

el('q').addEventListener('input', (e) => { state.query = e.target.value; state.shown = PAGE; render(); });
el('more').addEventListener('click', () => { state.shown += PAGE; render(); });
el('reset').addEventListener('click', () => {
  state.query = ''; state.region = 'all'; state.country = 'all'; state.spec = 'all'; state.shown = PAGE;
  el('q').value = '';
  render();
});

fetch('data.json')
  .then((r) => r.json())
  .then((d) => {
    DATA = d;
    el('closing').textContent = `سُحبت البيانات من المصادر أعلاه في 1 ديسمبر 2026، 22:07 بتوقيت القاهرة. الأعداد كما وردت لحظة السحب، وقد تُغلق بعض الإعلانات أو تُحدَّث بعد ذلك. بعض الأسواق أعدادها قليلة فعلاً في المصادر المفتوحة، ونعرضها كما هي بدل حشوها. الصفحة لا ترسل أي طلب وظيفة: كل رابط ينقلك إلى الإعلان الأصلي في نافذة جديدة.`;
    renderSources();
    render();
  })
  .catch((err) => {
    el('closing').textContent = 'تعذّر تحميل البيانات. شغّل الصفحة من خادم محلي (python3 -m http.server) وليس بفتح الملف مباشرة.';
    console.error(err);
  });
