/**
 * boards.mjs — سحب لوحات الشركات العامة (Greenhouse, Ashby, Lever, SmartRecruiters, Workable).
 *
 * قبل هذا الملف كانت إعلانات اللوحات تُنقل من تشغيل لآخر ولا تُسحب أبداً، فتجمّدت عند
 * تاريخ أول مسح (آخر إعلان فيها 2026-12-01) بينما اللوحات نفسها فيها أضعافها الآن.
 * هنا كل لوحة تُسحب طلباً واحداً (أشبي وأشجارها كذلك)، والوصف يأتي كاملاً معها،
 * فما يعود اليوم هو المعروض الآن فعلاً.
 *
 * لا مفاتيح ولا تسجيل: كلها واجهات عامة. فشل لوحة لا يفشل التشغيل:
 * ترجع في failed، ويحتفظ refresh.mjs بنسختها السابقة.
 */

const UA = 'jobs-site-refresh/1.0';
const TIMEOUT_MS = 20000;
const SR_LIMIT = 100;
const SR_MAX_PER_COMPANY = 800;
const SR_DETAIL_CONCURRENCY = 8;
const SR_DETAIL_BUDGET_MS = Number(process.env.SR_DETAIL_BUDGET_MS) || 90000;
const TOTAL_BUDGET = 9000; // سقف صحة: لا نضخّ آلافاً بلا داعٍ لو تغيّرت اللوحات

export const BOARDS = {
  greenhouse: [
    { t: 'adyen', n: 'Adyen' },
    { t: 'affirm', n: 'Affirm' },
    { t: 'byd', n: 'BYD' },
    { t: 'canonical', n: 'Canonical' },
    { t: 'careem', n: 'Careem' },
    { t: 'cloudflare', n: 'Cloudflare' },
    { t: 'deliveroo', n: 'Deliveroo' },
    { t: 'gitlab', n: 'GitLab' },
    { t: 'gocardless', n: 'GoCardless' },
    { t: 'hellofresh', n: 'HelloFresh' },
    { t: 'intercom', n: 'Intercom' },
    { t: 'reddit', n: 'Reddit' },
    { t: 'robinhood', n: 'Robinhood' },
    { t: 'tamara', n: 'Tamara' },
    { t: 'twilio', n: 'Twilio' },
    { t: 'wise', n: 'Wise' },
    { t: 'xendit', n: 'Xendit' },
  ],
  ashby: [
    { t: 'airwallex', n: 'Airwallex' },
    { t: 'linear', n: 'Linear' },
    { t: 'notion', n: 'Notion' },
    { t: 'openai', n: 'OpenAI' },
    { t: 'ramp', n: 'Ramp' },
  ],
  lever: [{ t: 'palantir', n: 'Palantir' }],
  smartrecruiters: [
    { t: 'DeliveryHero', n: 'Delivery Hero' },
    { t: 'Grab', n: 'Grab' },
  ],
  workable: [{ t: 'foodics', n: 'Foodics' }],
};

const getJson = async (url, opts = {}) => {
  const res = await fetch(url, {
    ...opts,
    headers: { 'user-agent': UA, accept: 'application/json', ...(opts.headers || {}) },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) { const e = new Error(`HTTP ${res.status}`); e.status = res.status; throw e; }
  return res.json();
};

const decodeHtml = (s) => String(s || '')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
  .replace(/&#39;|&apos;/g, "'").replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');

const day = (d) => {
  if (!d) return null;
  let t;
  if (typeof d === 'number' || /^\d{9,13}$/.test(String(d).trim())) {
    const n = Number(d);
    t = new Date(n > 1e12 ? n : n * 1000);
  } else {
    t = new Date(d);
  }
  if (Number.isNaN(t.getTime())) return null;
  const iso = t.toISOString().slice(0, 10);
  return iso < '2000-01-01' || iso > '2100-01-01' ? null : iso;
};

/* ---------------------------------------------------------- بلد الإعلان
   لوحات الشركات تكتب المدينة فقط ("San Francisco"، "Petaling Jaya, my"، "Hybrid")،
   وrefresh.mjs يستخرج الدولة من أسماء الدول. فنساعده هنا: رمز الدولة من اللوحة نفسها
   حين تعطيه (أشبي، سمارت ريكروترز، وركبول)، وإلا من رمز الدولة في آخر النص،
   وإلا من خريطة المدن الكبرى. لا تخمين لمدينة غير معروفة: تبقى بلا دولة. */
const ISO_CC = new Set(('AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ '
  + 'CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN '
  + 'GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY '
  + 'MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA '
  + 'RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG '
  + 'VI VN VU WF WS YE YT ZA ZM ZW').split(' '));

const CITY_CC = {
  'san francisco': 'US', 'new york': 'US', 'new york city': 'US', 'seattle': 'US', 'chicago': 'US', 'austin': 'US',
  'boston': 'US', 'denver': 'US', 'atlanta': 'US', 'los angeles': 'US', 'mountain view': 'US', 'palo alto': 'US',
  'washington': 'US', 'washington dc': 'US', 'dallas': 'US', 'houston': 'US', 'miami': 'US', 'phoenix': 'US',
  'san diego': 'US', 'san jose': 'US', 'sunnyvale': 'US', 'bellevue': 'US', 'redwood city': 'US', 'portland': 'US',
  'toronto': 'CA', 'vancouver': 'CA', 'montreal': 'CA', 'ottawa': 'CA', 'calgary': 'CA',
  'london': 'GB', 'manchester': 'GB', 'edinburgh': 'GB', 'dublin': 'IE', 'berlin': 'DE', 'munich': 'DE',
  'hamburg': 'DE', 'frankfurt': 'DE', 'cologne': 'DE', 'paris': 'FR', 'lyon': 'FR', 'amsterdam': 'NL',
  'rotterdam': 'NL', 'madrid': 'ES', 'barcelona': 'ES', 'valencia': 'ES', 'milan': 'IT', 'milano': 'IT',
  'rome': 'IT', 'lisbon': 'PT', 'porto': 'PT', 'warsaw': 'PL', 'krakow': 'PL', 'singapore': 'SG',
  'dubai': 'AE', 'abu dhabi': 'AE', 'riyadh': 'SA', 'jeddah': 'SA', 'dammam': 'SA', 'cairo': 'EG', 'maadi': 'EG',
  'alexandria': 'EG', 'amman': 'JO', 'beirut': 'LB', 'doha': 'QA', 'kuwait city': 'KW', 'manama': 'BH',
  'muscat': 'OM', 'istanbul': 'TR', 'ankara': 'TR', 'tel aviv': 'IL', 'bangalore': 'IN', 'bengaluru': 'IN',
  'hyderabad': 'IN', 'mumbai': 'IN', 'delhi': 'IN', 'new delhi': 'IN', 'gurgaon': 'IN', 'gurugram': 'IN',
  'pune': 'IN', 'chennai': 'IN', 'noida': 'IN', 'jakarta': 'ID', 'kuala lumpur': 'MY', 'petaling jaya': 'MY',
  'manila': 'PH', 'taguig': 'PH', 'pasig': 'PH', 'makati': 'PH', 'cebu': 'PH', 'bangkok': 'TH',
  'ho chi minh': 'VN', 'hcmc': 'VN', 'hanoi': 'VN', 'tokyo': 'JP', 'osaka': 'JP', 'seoul': 'KR', 'taipei': 'TW',
  'hong kong': 'HK', 'sydney': 'AU', 'melbourne': 'AU', 'brisbane': 'AU', 'perth': 'AU', 'auckland': 'NZ',
  'wellington': 'NZ', 'sao paulo': 'BR', 'mexico city': 'MX', 'bogota': 'CO', 'buenos aires': 'AR',
  'santiago': 'CL', 'lima': 'PE', 'cape town': 'ZA', 'johannesburg': 'ZA', 'nairobi': 'KE', 'lagos': 'NG',
  'accra': 'GH', 'neo irakleio': 'GR', 'athens': 'GR', 'zurich': 'CH', 'geneva': 'CH', 'vienna': 'AT',
  'brussels': 'BE', 'copenhagen': 'DK', 'stockholm': 'SE', 'oslo': 'NO', 'helsinki': 'FI', 'prague': 'CZ',
  'budapest': 'HU', 'bucharest': 'RO', 'sofia': 'BG', 'kyiv': 'UA', 'kiev': 'UA', 'tallinn': 'EE',
  'vilnius': 'LT', 'riga': 'LV', 'luxembourg': 'LU', 'dubai internet city': 'AE', 'sharjah': 'AE',
};

const EN_REGION = (() => { try { return new Intl.DisplayNames(['en'], { type: 'region' }); } catch { return null; } })();
const NAME_TO_CC = (() => {
  const m = new Map();
  if (!EN_REGION) return m;
  for (const cc of ISO_CC) {
    try {
      const nm = EN_REGION.of(cc);
      if (nm && nm.length > 2 && nm !== cc) m.set(nm.toLowerCase(), cc);
    } catch { /* رمز غير معروف */ }
  }
  return m;
})();

/** رمز الدولة من نص الموقع، أو '' إن لم يُعرف. */
export function ccOf(location, hint = '') {
  const raw = String(location || '').toLowerCase();
  const parts = raw.split(/[·;|/,]/).map((x) => x.trim()).filter(Boolean);
  // 1) رمز ISO في آخر أي جزء ("petaling jaya, my" / "maadi, eg")
  for (const part of parts) {
    const tok = part.match(/^([a-z]{2})$/);
    if (tok && ISO_CC.has(tok[1].toUpperCase())) return tok[1].toUpperCase();
  }
  // 2) اسم دولة صريح
  for (const part of parts) {
    const cc = NAME_TO_CC.get(part);
    if (cc) return cc;
  }
  for (const [nm, cc] of NAME_TO_CC) if (nm.length > 4 && raw.includes(nm)) return cc;
  // 3) بادئة/لاحقة "US - ..." أو "Remote (US)"
  const hintCc = String(hint || '').toUpperCase();
  if (hintCc && ISO_CC.has(hintCc)) return hintCc;
  const codeTok = raw.match(/\b(?:us|uk|uae)\b/);
  if (codeTok) return codeTok[0] === 'uk' ? 'GB' : codeTok[0] === 'uae' ? 'AE' : 'US';
  // 4) مدينة معروفة
  for (const part of parts) {
    const key = part.replace(/^(us|uk|uae|remote|hybrid|in-office|onsite|on-site)\s*[-–:]\s*/, '').trim();
    if (CITY_CC[key]) return CITY_CC[key];
  }
  return '';
}

/* الرمز/الشركة من رابط الإعلان، لمعرفة إعلانات أي لوحة تبقى عندما تفشل لوحة. */
export function tokenOf(src, url) {
  const u = String(url || '');
  const pats = {
    greenhouse: [/greenhouse\.io\/(?:embed\/job_app\?for=)?([\w.-]+)\/(?:jobs\/)?\d+/, /greenhouse\.io\/(?:embed\/job_app\?for=)?([\w.-]+)\/jobs/],
    ashby: [/ashbyhq\.com\/([\w.-]+)\//],
    lever: [/lever\.co\/([\w.-]+)\//],
    workable: [/workable\.com\/([\w.-]+)\/(?:j|jobs)\//],
    smartrecruiters: [/smartrecruiters\.com\/([\w.-]+)\/\d+/],
  }[src] || [];
  for (const re of pats) {
    const m = u.match(re);
    if (m) return m[1];
  }
  return '';
}

async function greenhouseBoard(board) {
  const d = await getJson(`https://boards-api.greenhouse.io/v1/boards/${board.t}/jobs?content=true`);
  return (d.jobs || []).map((j) => ({
    title: j.title,
    company: board.n,
    location: j.location?.name || '',
    url: j.absolute_url,
    date: day(j.first_published || j.updated_at),
    description: decodeHtml(j.content || ''),
    tags: (j.departments || []).map((x) => x.name).filter(Boolean).join(', '),
    jobTypes: (j.metadata || []).filter((m) => /employment|type/i.test(m.name || '')).map((m) => m.value).filter(Boolean),
    cc: ccOf(j.location?.name),
    remote: /remote|anywhere/i.test(`${j.location?.name || ''} ${j.title || ''}`),
  }));
}

async function ashbyBoard(board) {
  const d = await getJson(`https://api.ashbyhq.com/posting-api/job-board/${board.t}`);
  return (d.jobs || []).filter((j) => j.isListed !== false).map((j) => {
    const locs = [j.location, ...(j.secondaryLocations || []).map((x) => x.location)].filter(Boolean);
    return {
      title: j.title,
      company: board.n,
      location: [...new Set(locs)].join(' · '),
      url: j.jobUrl,
      date: day(j.publishedAt),
      description: j.descriptionPlain || decodeHtml(j.descriptionHtml || ''),
      tags: [j.department, j.team].filter(Boolean).join(', '),
      jobTypes: [j.employmentType].filter(Boolean),
      cc: ccOf(locs.join(' · '), j.address?.postalAddress?.addressCountry
        ? (NAME_TO_CC.get(String(j.address.postalAddress.addressCountry).toLowerCase()) || '') : ''),
      salary: j.compensation?.compensationTierSummary || '',
      remote: Boolean(j.isRemote) || /remote/i.test(String(j.workplaceType || '')),
    };
  });
}

async function leverBoard(board) {
  const d = await getJson(`https://api.lever.co/v0/postings/${board.t}?mode=json`);
  return (Array.isArray(d) ? d : []).map((j) => {
    const cats = j.categories || {};
    const locs = [].concat(cats.allLocations || [], cats.location ? [cats.location] : []);
    const text = [
      j.descriptionPlain || '',
      ...(j.lists || []).map((l) => `${l.text || ''}\n${decodeHtml(l.content || '')}`),
      j.additionalPlain || '',
    ].join('\n');
    return {
      title: j.text,
      company: board.n,
      location: [...new Set(locs)].join(' · '),
      url: j.hostedUrl,
      date: day(j.createdAt),
      description: text,
      tags: [cats.team, cats.department].filter(Boolean).join(', '),
      jobTypes: [cats.commitment].filter(Boolean),
      cc: ccOf(locs.join(' · ')),
      remote: /remote/i.test(`${cats.location || ''} ${j.workplaceType || ''}`),
    };
  });
}

async function smartrecruitersBoard(board) {
  const rows = [];
  const list = [];
  for (let offset = 0; offset < SR_MAX_PER_COMPANY; offset += SR_LIMIT) {
    const d = await getJson(`https://api.smartrecruiters.com/v1/companies/${board.t}/postings?limit=${SR_LIMIT}&offset=${offset}`);
    const batch = d.content || [];
    list.push(...batch);
    if (!batch.length || list.length >= (d.totalFound || 0)) break;
  }
  // الوصف لا يأتي في القائمة: طلب لكل إعلان، بتزامن صغير وبسقف وقت — الباقي يُنشر بلا وصف
  // بدل ما يوقف التشغيل كله.
  let i = 0;
  const deadline = Date.now() + SR_DETAIL_BUDGET_MS;
  const workers = Array.from({ length: SR_DETAIL_CONCURRENCY }, async () => {
    while (i < list.length && Date.now() < deadline) {
      const p = list[i]; i += 1;
      let desc = '';
      try {
        const det = await getJson(`https://api.smartrecruiters.com/v1/companies/${board.t}/postings/${p.id}`);
        desc = Object.values(det?.jobAd?.sections || {}).map((s) => decodeHtml(s?.text || '')).join('\n');
      } catch { /* إعلان بلا وصف أفضل من إعلان مفقود */ }
      rows.push({
        title: p.name,
        company: board.n,
        location: [p.location?.city, p.location?.region, p.location?.country].filter(Boolean).join(', '),
        url: `https://jobs.smartrecruiters.com/${board.t}/${p.id}`,
        date: day(p.releasedDate),
        description: desc,
        tags: [p.department?.label, p.function?.label].filter(Boolean).join(', '),
        jobTypes: [p.typeOfEmployment?.label].filter(Boolean),
        cc: (p.location?.country || '').toUpperCase() || ccOf([p.location?.city, p.location?.country].filter(Boolean).join(', ')),
        remote: Boolean(p.location?.remote),
      });
    }
  });
  await Promise.all(workers);
  return rows;
}

async function workableBoard(board) {
  const d = await getJson(`https://apply.workable.com/api/v1/widget/accounts/${board.t}?details=true`);
  return (d.jobs || []).map((j) => ({
    title: j.title,
    company: board.n,
    location: [j.city, j.country].filter(Boolean).join(', ') || j.location?.city || '',
    url: j.url || j.shortlink || '',
    date: day(j.created_at || j.published_on),
    description: decodeHtml(j.description || ''),
    tags: [j.department].filter(Boolean).join(', '),
    jobTypes: [j.type].filter(Boolean),
    cc: ccOf([j.city, j.country].filter(Boolean).join(', '), j.country_code || j.country),
    remote: Boolean(j.telecommuting),
  }));
}

const FETCH = {
  greenhouse: greenhouseBoard,
  ashby: ashbyBoard,
  lever: leverBoard,
  smartrecruiters: smartrecruitersBoard,
  workable: workableBoard,
};

/** يسحب كل لوحات مصدر واحد. يرجع { rows, ok, failed } حيث ok/failed رموز اللوحات. */
export async function fromBoards(src) {
  const lim = Number(process.env.BOARDS_LIMIT) || 0; // للاختبار المحلي فقط
  const all = BOARDS[src] || [];
  const boards = lim ? all.slice(0, lim) : all;
  const fetchBoard = FETCH[src];
  if (!fetchBoard) return { rows: [], ok: [], failed: [] };
  const rows = [];
  const ok = [];
  const failed = [];
  for (const board of boards) {
    try {
      const list = await fetchBoard(board);
      if (!list.length) { failed.push(board.t); console.error(`board ${src}/${board.t}: فارغة`); continue; }
      rows.push(...list.filter((r) => r.url && r.title));
      ok.push(board.t);
    } catch (err) {
      failed.push(board.t);
      console.error(`board ${src}/${board.t}: ${err.message}`);
    }
  }
  rows.sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
  const capped = rows.slice(0, TOTAL_BUDGET);
  console.error(`boards ${src}: ${ok.length} لوحة، ${capped.length} إعلان`);
  return { rows: capped, ok, failed };
}
