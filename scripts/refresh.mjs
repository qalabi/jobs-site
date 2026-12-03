#!/usr/bin/env node
/**
 * refresh.mjs — يبني data.json لموقع الوظائف من المصادر المفتوحة.
 *
 * الفكرة:
 *  - المصادر التي لها واجهة API عامة تُسحب من جديد في كل تشغيل.
 *  - لوحات الشركات (greenhouse/smartrecruiters/ashby/lever/workable) لا تُسحب هنا،
 *    فتُنقل من data.json السابق كما هي، وتُحذف فقط إذا صار عمر الإعلان أكثر من 60 يوماً.
 *  - إذا فشل مصدر، لا يتوقف البناء: تُستعمل نسخته من التشغيل السابق، ويُسجَّل الفشل
 *    في data.json تحت sources حتى تعرض الصفحة أن هذا المصدر لم يُحدَّث اليوم.
 *
 * التشغيل: node scripts/refresh.mjs
 * المفاتيح (اختيارية، من متغيرات البيئة أو GitHub Secrets):
 *   ADZUNA_APP_ID, ADZUNA_APP_KEY, JOOBLE_KEY
 */

import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'data.json');
const UA = 'jobs-site-refresh/1.0';
const TIMEOUT_MS = 45000;
const CARRY_MAX_AGE_DAYS = 150;

const CARRY_SOURCES = ['greenhouse', 'smartrecruiters', 'ashby', 'lever', 'workable'];

const LABELS = {
  greenhouse: 'Greenhouse',
  smartrecruiters: 'SmartRecruiters',
  workable: 'Workable',
  ashby: 'Ashby',
  lever: 'Lever',
  wwr: 'We Work Remotely',
  remoteok: 'Remote OK',
  arbeitnow: 'Arbeitnow',
  himalayas: 'Himalayas',
  remotive: 'Remotive',
  jobicy: 'Jobicy',
  workingnomads: 'Working Nomads',
  adzuna: 'Adzuna',
  jooble: 'Jooble',
};

// ---------------------------------------------------------------- countries

const CC_AR = {
  AE: 'الإمارات', SA: 'السعودية', QA: 'قطر', KW: 'الكويت', BH: 'البحرين', OM: 'عُمان',
  EG: 'مصر', JO: 'الأردن', LB: 'لبنان', IQ: 'العراق', SY: 'سوريا', YE: 'اليمن', PS: 'فلسطين',
  MA: 'المغرب', TN: 'تونس', DZ: 'الجزائر', LY: 'ليبيا', SD: 'السودان', MR: 'موريتانيا',
  ID: 'إندونيسيا', MY: 'ماليزيا', CN: 'الصين', SG: 'سنغافورة', TH: 'تايلاند', VN: 'فيتنام',
  PH: 'الفلبين', IN: 'الهند', PK: 'باكستان', BD: 'بنغلاديش', HK: 'هونغ كونغ', TW: 'تايوان',
  JP: 'اليابان', KR: 'كوريا الجنوبية', LK: 'سريلانكا', NP: 'نيبال', KH: 'كمبوديا', MM: 'ميانمار',
  LA: 'لاوس', MN: 'منغوليا', BN: 'بروناي', KZ: 'كازاخستان', KG: 'قيرغيزستان', UZ: 'أوزبكستان',
  AZ: 'أذربيجان', GE: 'جورجيا', AM: 'أرمينيا',
  GB: 'المملكة المتحدة', DE: 'ألمانيا', FR: 'فرنسا', NL: 'هولندا', ES: 'إسبانيا', PT: 'البرتغال',
  IE: 'أيرلندا', IT: 'إيطاليا', PL: 'بولندا', CH: 'سويسرا', AT: 'النمسا', SE: 'السويد',
  DK: 'الدنمارك', NO: 'النرويج', FI: 'فنلندا', BE: 'بلجيكا', CZ: 'التشيك', RO: 'رومانيا',
  HU: 'المجر', GR: 'اليونان', TR: 'تركيا', UA: 'أوكرانيا', EE: 'إستونيا', LT: 'ليتوانيا',
  LV: 'لاتفيا', BG: 'بلغاريا', RS: 'صربيا', HR: 'كرواتيا', SI: 'سلوفينيا', SK: 'سلوفاكيا',
  IS: 'آيسلندا', LU: 'لوكسمبورغ', MT: 'مالطا', CY: 'قبرص', MD: 'مولدوفا', AL: 'ألبانيا',
  MK: 'مقدونيا الشمالية', BA: 'البوسنة والهرسك', ME: 'الجبل الأسود', BY: 'بيلاروسيا', RU: 'روسيا',
  AU: 'أستراليا', NZ: 'نيوزيلندا', CA: 'كندا', US: 'الولايات المتحدة',
  MX: 'المكسيك', BR: 'البرازيل', AR: 'الأرجنتين', CL: 'تشيلي', CO: 'كولومبيا', PE: 'بيرو',
  UY: 'أوروغواي', CR: 'كوستاريكا', DO: 'الدومينيكان', PA: 'بنما', BO: 'بوليفيا', PY: 'باراغواي',
  VE: 'فنزويلا', EC: 'الإكوادور', GT: 'غواتيمالا', HN: 'هندوراس', NI: 'نيكاراغوا', SV: 'السلفادور',
  TT: 'ترينيداد وتوباغو', JM: 'جامايكا', GY: 'غيانا', LC: 'سانت لوسيا', AG: 'أنتيغوا وبربودا',
  NG: 'نيجيريا', KE: 'كينيا', ZA: 'جنوب أفريقيا', GH: 'غانا', ET: 'إثيوبيا', UG: 'أوغندا',
  TZ: 'تنزانيا', SN: 'السنغال', CI: 'ساحل العاج', CM: 'الكاميرون', RW: 'رواندا', MZ: 'موزمبيق',
  MU: 'موريشيوس', IL: 'إسرائيل', IR: 'إيران',
};

// اسم الدولة كما تكتبه الواجهات بالإنجليزية -> رمز ISO
const NAME_CC = {
  'united arab emirates': 'AE', uae: 'AE', dubai: 'AE', 'abu dhabi': 'AE', emirates: 'AE',
  'saudi arabia': 'SA', ksa: 'SA', riyadh: 'SA', jeddah: 'SA', dammam: 'SA',
  qatar: 'QA', doha: 'QA', kuwait: 'KW', bahrain: 'BH', manama: 'BH', oman: 'OM', muscat: 'OM',
  egypt: 'EG', cairo: 'EG', alexandria: 'EG', jordan: 'JO', amman: 'JO', lebanon: 'LB', beirut: 'LB',
  iraq: 'IQ', baghdad: 'IQ', syria: 'SY', yemen: 'YE', palestine: 'PS',
  morocco: 'MA', casablanca: 'MA', tunisia: 'TN', tunis: 'TN', algeria: 'DZ', algiers: 'DZ',
  libya: 'LY', sudan: 'SD', 'saudi': 'SA',
  indonesia: 'ID', jakarta: 'ID', malaysia: 'MY', 'kuala lumpur': 'MY', china: 'CN',
  beijing: 'CN', shanghai: 'CN', shenzhen: 'CN', singapore: 'SG', thailand: 'TH', bangkok: 'TH',
  vietnam: 'VN', hanoi: 'VN', 'ho chi minh': 'VN', philippines: 'PH', manila: 'PH',
  india: 'IN', bangalore: 'IN', bengaluru: 'IN', mumbai: 'IN', delhi: 'IN', hyderabad: 'IN',
  pune: 'IN', chennai: 'IN', pakistan: 'PK', karachi: 'PK', lahore: 'PK', bangladesh: 'BD',
  'hong kong': 'HK', taiwan: 'TW', taipei: 'TW', japan: 'JP', tokyo: 'JP', korea: 'KR',
  seoul: 'KR', 'south korea': 'KR', 'sri lanka': 'LK', nepal: 'NP', cambodia: 'KH',
  myanmar: 'MM', kazakhstan: 'KZ', uzbekistan: 'UZ', azerbaijan: 'AZ', georgia: 'GE',
  armenia: 'AM', mongolia: 'MN', brunei: 'BN',
  uk: 'GB', 'united kingdom': 'GB', britain: 'GB', england: 'GB', scotland: 'GB', wales: 'GB',
  'northern ireland': 'GB', london: 'GB', manchester: 'GB', birmingham: 'GB', edinburgh: 'GB',
  leeds: 'GB', bristol: 'GB', glasgow: 'GB', liverpool: 'GB', cambridge: 'GB',
  germany: 'DE', berlin: 'DE', munich: 'DE', hamburg: 'DE', frankfurt: 'DE', cologne: 'DE',
  stuttgart: 'DE', düsseldorf: 'DE', dusseldorf: 'DE', 'baden-württemberg': 'DE', bavaria: 'DE',
  france: 'FR', paris: 'FR', lyon: 'FR', marseille: 'FR', toulouse: 'FR',
  netherlands: 'NL', amsterdam: 'NL', rotterdam: 'NL', utrecht: 'NL', 'the hague': 'NL',
  spain: 'ES', madrid: 'ES', barcelona: 'ES', valencia: 'ES', portugal: 'PT', lisbon: 'PT',
  porto: 'PT', ireland: 'IE', dublin: 'IE', italy: 'IT', milan: 'IT', rome: 'IT', turin: 'IT',
  poland: 'PL', warsaw: 'PL', krakow: 'PL', 'kraków': 'PL', wroclaw: 'PL', switzerland: 'CH',
  zurich: 'CH', geneva: 'CH', lausanne: 'CH', austria: 'AT', vienna: 'AT', sweden: 'SE',
  stockholm: 'SE', denmark: 'DK', copenhagen: 'DK', norway: 'NO', oslo: 'NO', finland: 'FI',
  helsinki: 'FI', belgium: 'BE', brussels: 'BE', czech: 'CZ', 'czech republic': 'CZ', prague: 'CZ',
  romania: 'RO', bucharest: 'RO', hungary: 'HU', budapest: 'HU', greece: 'GR', athens: 'GR',
  turkey: 'TR', istanbul: 'TR', ankara: 'TR', ukraine: 'UA', kyiv: 'UA', estonia: 'EE',
  tallinn: 'EE', lithuania: 'LT', vilnius: 'LT', latvia: 'LV', riga: 'LV', bulgaria: 'BG',
  sofia: 'BG', serbia: 'RS', belgrade: 'RS', croatia: 'HR', zagreb: 'HR', slovakia: 'SK',
  bratislava: 'SK', slovenia: 'SI', ljubljana: 'SI', iceland: 'IS', luxembourg: 'LU',
  malta: 'MT', cyprus: 'CY', moldova: 'MD', albania: 'AL', russia: 'RU', moscow: 'RU',
  belarus: 'BY',
  australia: 'AU', sydney: 'AU', melbourne: 'AU', brisbane: 'AU', perth: 'AU', adelaide: 'AU',
  'new zealand': 'NZ', auckland: 'NZ', wellington: 'NZ',
  canada: 'CA', toronto: 'CA', vancouver: 'CA', montreal: 'CA', ottawa: 'CA', calgary: 'CA',
  'united states': 'US', usa: 'US', 'u.s.': 'US', 'u.s.a.': 'US', america: 'US',
  mexico: 'MX', brazil: 'BR', 'são paulo': 'BR', 'sao paulo': 'BR', argentina: 'AR',
  chile: 'CL', colombia: 'CO', peru: 'PE', uruguay: 'UY', 'costa rica': 'CR',
  'dominican republic': 'DO', panama: 'PA', bolivia: 'BO', paraguay: 'PY', venezuela: 'VE',
  ecuador: 'EC', guatemala: 'GT', honduras: 'HN', nicaragua: 'NI', 'el salvador': 'SV',
  jamaica: 'JM', guyana: 'GY',
  nigeria: 'NG', lagos: 'NG', kenya: 'KE', nairobi: 'KE', 'south africa': 'ZA',
  'cape town': 'ZA', johannesburg: 'ZA', ghana: 'GH', accra: 'GH', ethiopia: 'ET',
  uganda: 'UG', tanzania: 'TZ', senegal: 'SN', 'ivory coast': 'CI', cameroon: 'CM',
  rwanda: 'RW', mozambique: 'MZ', mauritius: 'MU', israel: 'IL', 'tel aviv': 'IL',
  iran: 'IR',
};

const US_STATES = new Set(('AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO ' +
  'MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY').split(' '));

const REGION_WORDS = {
  worldwide: [], anywhere: [], global: [], 'any location': [], international: [],
  'anywhere in the world': [], 'remote': [], 'fully remote': [],
  europe: ['GB', 'DE', 'FR', 'NL', 'ES', 'PT', 'IE', 'IT', 'PL', 'CH', 'AT', 'SE', 'DK', 'NO', 'FI', 'BE', 'CZ', 'RO', 'HU', 'GR', 'TR', 'UA', 'EE', 'LT', 'LV', 'BG', 'RS', 'HR', 'SI', 'SK', 'IS', 'LU', 'MT', 'CY', 'MD', 'AL', 'MK', 'BA', 'ME', 'BY', 'RU', 'GE', 'AM', 'AZ'],
  emea: ['AE', 'SA', 'QA', 'KW', 'BH', 'OM', 'EG', 'JO', 'LB', 'IQ', 'MA', 'TN', 'DZ', 'LY', 'ZA', 'NG', 'KE', 'GB', 'DE', 'FR', 'NL', 'ES', 'PT', 'IE', 'IT', 'PL', 'CH', 'AT', 'SE', 'DK', 'NO', 'FI', 'BE', 'CZ', 'RO', 'TR', 'IL'],
  asia: ['ID', 'MY', 'CN', 'SG', 'TH', 'VN', 'PH', 'IN', 'PK', 'BD', 'HK', 'TW', 'JP', 'KR', 'LK', 'NP', 'KH', 'MM', 'LA', 'MN', 'BN'],
  'north america': ['US', 'CA', 'MX'],
  americas: ['US', 'CA', 'MX', 'BR', 'AR', 'CL', 'CO', 'PE', 'UY', 'CR', 'DO', 'PA', 'BO', 'PY', 'VE', 'EC', 'GT', 'HN', 'NI', 'SV'],
  latam: ['MX', 'BR', 'AR', 'CL', 'CO', 'PE', 'UY', 'CR', 'DO', 'PA', 'BO', 'PY', 'VE', 'EC', 'GT', 'HN', 'NI', 'SV'],
  'latin america': ['MX', 'BR', 'AR', 'CL', 'CO', 'PE', 'UY', 'CR', 'DO', 'PA', 'BO', 'PY', 'VE', 'EC', 'GT', 'HN', 'NI', 'SV'],
  africa: ['EG', 'MA', 'TN', 'DZ', 'LY', 'ZA', 'NG', 'KE', 'GH', 'ET', 'UG', 'TZ', 'SN', 'CI', 'CM', 'RW', 'MZ', 'MU', 'SD'],
  oceania: ['AU', 'NZ'],
  mena: ['AE', 'SA', 'QA', 'KW', 'BH', 'OM', 'EG', 'JO', 'LB', 'IQ', 'MA', 'TN', 'DZ', 'LY', 'IL', 'TR'],
  'middle east': ['AE', 'SA', 'QA', 'KW', 'BH', 'OM', 'JO', 'LB', 'IQ', 'IL', 'TR'],
  gulf: ['AE', 'SA', 'QA', 'KW', 'BH', 'OM'],
};

// ---------------------------------------------------------------- helpers

const clean = (s) => (s || '')
  .replace(/<[^>]*>/g, ' ')
  .replace(/&nbsp;/g, ' ')
  .replace(/&amp;/g, '&')
  .replace(/&lt;/g, '<')
  .replace(/&gt;/g, '>')
  .replace(/&quot;/g, '"')
  .replace(/&#39;|&apos;/g, "'")
  .replace(/\s+/g, ' ')
  .trim();

const day = (d) => {
  if (!d) return null;
  const t = new Date(d);
  if (Number.isNaN(t.getTime())) return null;
  const iso = t.toISOString().slice(0, 10);
  return iso < '2000-01-01' ? null : iso;
};

function resolvePlace(location, hintRemote) {
  const raw = (location || '').toLowerCase();
  const ccs = new Set();
  let remote = hintRemote !== false;

  for (const [word, list] of Object.entries(REGION_WORDS)) {
    if (raw.includes(word)) {
      for (const cc of list) ccs.add(cc);
      if (!list.length) remote = true;
      break;
    }
  }

  for (const [name, cc] of Object.entries(NAME_CC)) {
    if (new RegExp(`(^|[^a-z])${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^a-z]|$)`).test(raw)) ccs.add(cc);
  }

  const usState = raw.match(/,\s*([a-z]{2})\s*(?:,|$)/);
  if (usState && US_STATES.has(usState[1].toUpperCase())) ccs.add('US');

  if (/\b(countries|country|worldwide|anywhere|global)\b/.test(raw)) remote = true;

  return { m: [...ccs], r: remote };
}

const SPEC_RULES = [
  ['الأمن السيبراني', /\b(security|cyber|soc analyst|infosec|penetration|threat|appsec|grc)\b/i],
  ['البيانات والذكاء الاصطناعي', /\b(data|machine learning|ml|ai|artificial intelligence|analytics|scientist|nlp|llm|business intelligence|bi developer|etl|warehouse)\b/i],
  ['هندسة البرمجيات', /\b(engineer|engineering|developer|software|frontend|front-end|backend|back-end|full[ -]?stack|devops|sre|programmer|qa|test automation|mobile|ios|android|php|java|python|react|node|golang|rust|ruby|wordpress|web|platform|architect|embedded|game)\b/i],
  ['إدارة المنتج', /\b(product manager|product owner|product lead|head of product|product design(er)?|product)\b/i],
  ['التصميم', /\b(designer|design|ux|ui|figma|graphic|illustrator|motion|brand design|creative)\b/i],
  ['الموارد البشرية والتوظيف', /\b(recruit|talent|human resources|\bhr\b|people partner|people ops|sourcer|hiring)\b/i],
  ['المالية والمحاسبة', /\b(finance|financial|accountant|accounting|audit|tax|controller|cfo|bookkeep|payroll|treasury|credit)\b/i],
  ['القانون والامتثال', /\b(legal|lawyer|counsel|compliance|paralegal|contract manager|regulatory)\b/i],
  ['دعم العملاء', /\b(customer support|customer service|support specialist|help desk|helpdesk|call cent|technical support|customer success|client support)\b/i],
  ['المبيعات وتطوير الأعمال', /\b(sales|account executive|business development|\bbd\b|partnership|revenue|sdr|bdr|commercial|key account|retail)\b/i],
  ['التسويق والمحتوى', /\b(marketing|content|seo|social media|copywrit|communications|\bpr\b|brand|growth|media buyer|advertis|community manager|editor)\b/i],
  ['العمليات والإدارة', /\b(operations|project manager|program manager|chief of staff|office manager|supply chain|logistics|procurement|admin|coordinator|manager|director|head of|lead)\b/i],
];

function specOf(title, extra = '') {
  const text = `${title || ''} ${extra || ''}`;
  for (const [name, re] of SPEC_RULES) if (re.test(text)) return name;
  return 'تخصصات أخرى';
}

function reqsFrom(description) {
  const text = (description || '')
    .replace(/<\/(p|li|div|h[1-6]|br)>/gi, '\n')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<li[^>]*>/gi, '\n- ')
    .replace(/<[^>]*>/g, ' ');
  const lines = text.split('\n').map(clean).filter(Boolean);
  const good = [];
  const wanted = /(experience|proficien|knowledge|ability|degree|years|skills|fluent|familiar|strong|must|require|understanding|excellent|background)/i;
  const bad = /(apply|equal opportunit|benefit|salary|compensation|about us|how to|click|visa|sponsor|we offer|perks)/i;
  for (const line of lines) {
    const l = line.replace(/^[-•*·]\s*/, '');
    if (l.length < 30 || l.length > 200) continue;
    if (bad.test(l)) continue;
    if (!wanted.test(l)) continue;
    if (good.some((g) => g.toLowerCase() === l.toLowerCase())) continue;
    good.push(l);
    if (good.length === 3) break;
  }
  return good;
}

async function get(url, opts = {}) {
  const res = await fetch(url, {
    ...opts,
    headers: { 'user-agent': UA, accept: '*/*', ...(opts.headers || {}) },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} ${url.slice(0, 90)}`);
  return res;
}

const getJson = async (url, opts) => (await get(url, opts)).json();
const getText = async (url, opts) => (await get(url, opts)).text();

// ---------------------------------------------------------------- sources

async function fromWwr() {
  const feeds = [
    'https://weworkremotely.com/categories/remote-programming-jobs.rss',
    'https://weworkremotely.com/categories/remote-design-jobs.rss',
    'https://weworkremotely.com/categories/remote-marketing-jobs.rss',
    'https://weworkremotely.com/categories/remote-customer-support-jobs.rss',
    'https://weworkremotely.com/categories/remote-sales-and-marketing-jobs.rss',
    'https://weworkremotely.com/categories/remote-management-and-finance-jobs.rss',
    'https://weworkremotely.com/categories/remote-devops-sysadmin-jobs.rss',
    'https://weworkremotely.com/remote-jobs.rss',
  ];
  const out = [];
  const seen = new Set();
  for (const feed of feeds) {
    let xml;
    try {
      xml = await getText(feed);
    } catch {
      continue;
    }
    for (const block of xml.split('<item>').slice(1)) {
      const pick = (tag) => {
        const m = block.match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`));
        return m ? clean(m[1].replace(/<!\[CDATA\[|\]\]>/g, '')) : '';
      };
      const link = pick('link');
      if (!link || seen.has(link)) continue;
      seen.add(link);
      const rawTitle = pick('title');
      const [company, ...rest] = rawTitle.split(':');
      const title = rest.length ? rest.join(':').trim() : rawTitle;
      const region = pick('region') || pick('country');
      out.push({
        title,
        company: rest.length ? company.trim() : '',
        location: region,
        url: link,
        date: day(pick('pubDate')),
        description: pick('description'),
        remote: true,
      });
    }
  }
  return out;
}

async function fromRemoteOk() {
  const data = await getJson('https://remoteok.com/api');
  return (Array.isArray(data) ? data : [])
    .filter((j) => j && j.position && j.url)
    .map((j) => ({
      title: j.position,
      company: j.company || '',
      location: j.location || '',
      url: j.url,
      date: day(j.date || j.epoch),
      description: j.description || '',
      tags: (j.tags || []).join(' '),
      remote: true,
    }));
}

async function fromArbeitnow() {
  const out = [];
  for (let page = 1; page <= 3; page += 1) {
    let data;
    try {
      data = await getJson(`https://www.arbeitnow.com/api/job-board-api?page=${page}`);
    } catch {
      break;
    }
    const rows = data?.data || [];
    if (!rows.length) break;
    for (const j of rows) {
      out.push({
        title: j.title,
        company: j.company_name || '',
        location: j.location || '',
        url: j.url,
        date: day(j.created_at),
        description: j.description || '',
        tags: (j.tags || []).join(' '),
        remote: Boolean(j.remote),
      });
    }
    if (!data?.links?.next) break;
  }
  return out;
}

async function fromHimalayas() {
  const out = [];
  let offset = 0;
  for (let i = 0; i < 6; i += 1) {
    let data;
    try {
      data = await getJson(`https://himalayas.app/jobs/api?limit=100&offset=${offset}`);
    } catch {
      break;
    }
    const rows = data?.jobs || [];
    if (!rows.length) break;
    for (const j of rows) {
      const link = j.applicationLink || j.guid
        || (j.companySlug && j.title ? `https://himalayas.app/companies/${j.companySlug}/jobs/${(j.title || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}` : '');
      if (!link) continue;
      const locs = (j.locationRestrictions || []).join(', ');
      out.push({
        title: j.title,
        company: j.companyName || '',
        location: locs || `${(j.locationRestrictions || []).length} countries`,
        url: link,
        date: day(j.pubDate),
        description: j.description || j.excerpt || '',
        tags: (j.categories || []).join(' '),
        remote: true,
      });
    }
    offset += rows.length;
    if (!data?.nextCursor && rows.length < 20) break;
  }
  return out;
}

async function fromRemotive() {
  const data = await getJson('https://remotive.com/api/remote-jobs?limit=300');
  return (data?.jobs || []).map((j) => ({
    title: j.title,
    company: j.company_name || '',
    location: j.candidate_required_location || '',
    url: j.url,
    date: day(j.publication_date),
    description: j.description || '',
    tags: (j.tags || []).join(' '),
    remote: true,
  }));
}

async function fromJobicy() {
  const data = await getJson('https://jobicy.com/api/v2/remote-jobs?count=100');
  return (data?.jobs || []).map((j) => ({
    title: j.jobTitle,
    company: j.companyName || '',
    location: j.jobGeo || '',
    url: j.url,
    date: day(j.pubDate),
    description: j.jobDescription || j.jobExcerpt || '',
    tags: [].concat(j.jobIndustry || [], j.jobLevel || []).join(' '),
    remote: true,
  }));
}

async function fromWorkingNomads() {
  const data = await getJson('https://www.workingnomads.com/api/exposed_jobs/');
  return (Array.isArray(data) ? data : []).map((j) => ({
    title: j.title,
    company: j.company_name || '',
    location: j.location || '',
    url: j.url,
    date: day(j.pub_date),
    description: j.description || '',
    tags: Array.isArray(j.tags) ? j.tags.join(' ') : String(j.tags || ''),
    remote: true,
  }));
}

// Adzuna: كل سوق له رمزه في المسار. المفتاح المجاني (25 استدعاء تجريبي) لا يكفي للتشغيل اليومي،
// لذلك عند الفشل نحتفظ بنسخة آخر تشغيل ناجح من data.json.
const ADZUNA_MARKETS = [
  { cc: 'gb', what: 'remote', pages: 2 },
  { cc: 'us', what: 'remote', pages: 2 },
  { cc: 'sg', what: 'remote', pages: 2 },
];

async function fromAdzuna() {
  const appId = process.env.ADZUNA_APP_ID;
  const appKey = process.env.ADZUNA_APP_KEY;
  if (!appId || !appKey) throw new Error('لا يوجد ADZUNA_APP_ID / ADZUNA_APP_KEY');
  const out = [];
  let marketsOk = 0;
  for (const market of ADZUNA_MARKETS) {
    let marketRows = 0;
    for (let page = 1; page <= market.pages; page += 1) {
      const url = `https://api.adzuna.com/v1/api/jobs/${market.cc}/search/${page}`
        + `?app_id=${encodeURIComponent(appId)}&app_key=${encodeURIComponent(appKey)}`
        + `&results_per_page=50&what=${encodeURIComponent(market.what)}&content-type=application/json`;
      let data;
      try {
        data = await getJson(url);
      } catch (err) {
        if (page === 1) console.error(`adzuna ${market.cc}: ${err.message}`);
        break;
      }
      for (const j of data?.results || []) {
        if (!j.redirect_url || !j.title) continue;
        out.push({
          title: j.title,
          company: j.company?.display_name || '',
          location: j.location?.display_name || market.cc.toUpperCase(),
          url: j.redirect_url,
          date: day(j.created),
          description: j.description || '',
          tags: j.category?.label || '',
          remote: true,
          cc: market.cc.toUpperCase(),
        });
        marketRows += 1;
      }
    }
    if (marketRows) marketsOk += 1;
  }
  if (!marketsOk) throw new Error('كل أسواق Adzuna رجعت خطأ (المفتاح أو الحد اليومي)');
  return out;
}

// Jooble: مفتاح واحد لكل نطاق. مفتاح jooble.org يعطي الفهرس العالمي (معظمه أمريكا)،
// ولكل دولة نطاقها ومفتاحها المستقل، لذلك لا تُسحب هنا إلا الأسواق التي يغطيها هذا المفتاح.
const JOOBLE_QUERIES = [
  { keywords: 'remote', location: 'United States' },
  { keywords: 'remote', location: 'United Kingdom' },
  { keywords: 'remote', location: 'Germany' },
  { keywords: 'remote', location: 'Canada' },
  { keywords: 'remote', location: 'United Arab Emirates' },
  { keywords: 'remote', location: 'Saudi Arabia' },
  { keywords: 'remote', location: 'Singapore' },
  { keywords: 'developer', location: 'United Kingdom' },
  { keywords: 'accountant', location: 'Canada' },
  { keywords: 'sales', location: 'Australia' },
];

async function fromJooble() {
  const key = process.env.JOOBLE_KEY;
  if (!key) throw new Error('لا يوجد JOOBLE_KEY');
  const out = [];
  for (const q of JOOBLE_QUERIES) {
    let data;
    try {
      const res = await get(`https://jooble.org/api/${encodeURIComponent(key)}`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ ...q, page: '1', ResultOnPage: '100' }),
      });
      data = await res.json();
    } catch {
      continue;
    }
    for (const j of data?.jobs || []) {
      if (!j.link || !j.title) continue;
      out.push({
        title: j.title,
        company: j.company || '',
        location: j.location || '',
        url: j.link,
        date: day(j.updated),
        description: j.snippet || '',
        tags: j.type || '',
        remote: true,
      });
    }
  }
  if (!out.length) throw new Error('لم يرجع Jooble أي إعلان');
  return out;
}

const SOURCES = [
  { key: 'wwr', fn: fromWwr, cap: 260 },
  { key: 'remoteok', fn: fromRemoteOk, cap: 120 },
  { key: 'arbeitnow', fn: fromArbeitnow, cap: 300 },
  { key: 'himalayas', fn: fromHimalayas, cap: 200 },
  { key: 'remotive', fn: fromRemotive, cap: 200 },
  { key: 'jobicy', fn: fromJobicy, cap: 100 },
  { key: 'workingnomads', fn: fromWorkingNomads, cap: 120 },
  { key: 'adzuna', fn: fromAdzuna, cap: 400 },
  { key: 'jooble', fn: fromJooble, cap: 300 },
];

// ---------------------------------------------------------------- build

function normalize(raw, src) {
  const { m, r } = resolvePlace(raw.location, raw.remote);
  if (raw.cc && !m.length) m.push(raw.cc);
  const title = clean(raw.title).slice(0, 180);
  if (!title) return null;
  const reqs = reqsFrom(raw.description);
  return {
    t: title,
    c: clean(raw.company).slice(0, 90),
    loc: clean(raw.location).slice(0, 120),
    m: [...new Set(m)],
    r,
    specAr: specOf(title, raw.tags),
    reqs,
    url: raw.url,
    src,
    posted: raw.date,
  };
}

const ageDays = (iso) => {
  if (!iso) return 0;
  const t = new Date(iso).getTime();
  if (Number.isNaN(t)) return 0;
  return (Date.now() - t) / 86400000;
};

async function main() {
  const base = existsSync(OUT) ? JSON.parse(readFileSync(OUT, 'utf8')) : {};
  const prev = Array.isArray(base.jobs) ? base.jobs : [];
  const baseBySource = new Map();
  for (const job of prev) {
    if (!baseBySource.has(job.src)) baseBySource.set(job.src, []);
    baseBySource.get(job.src).push(job);
  }

  const collected = new Map(); // src -> jobs
  const status = [];

  // لوحات الشركات: تُنقل كما هي (لا واجهة سحب عامة هنا)
  for (const src of CARRY_SOURCES) {
    const kept = (baseBySource.get(src) || []).filter((j) => ageDays(j.posted) <= CARRY_MAX_AGE_DAYS);
    collected.set(src, kept);
    status.push({ src, ok: true, carried: true, count: kept.length, note: 'نُقلت من التشغيل السابق' });
  }

  for (const source of SOURCES) {
    const fallback = baseBySource.get(source.key) || [];
    try {
      const raw = await source.fn();
      const jobs = raw.map((row) => normalize(row, source.key)).filter(Boolean).slice(0, source.cap);
      if (!jobs.length) throw new Error('لم يرجع أي إعلان');
      collected.set(source.key, jobs);
      status.push({ src: source.key, ok: true, count: jobs.length });
      console.error(`${source.key}: ${jobs.length}`);
    } catch (err) {
      collected.set(source.key, fallback);
      status.push({
        src: source.key,
        ok: false,
        count: fallback.length,
        note: String(err.message || err).slice(0, 200),
      });
      console.error(`${source.key}: فشل — ${err.message} (استُخدمت ${fallback.length} نسخة سابقة)`);
    }
  }

  // دمج + إزالة التكرار
  const seenUrl = new Set();
  const seenName = new Set();
  const jobs = [];
  for (const [src, list] of collected) {
    for (const job of list) {
      if (!job || !job.url) continue;
      const urlKey = job.url.split('#')[0].replace(/\/$/, '').toLowerCase();
      const nameKey = `${(job.t || '').toLowerCase()}|${(job.c || '').toLowerCase()}|${(job.loc || '').toLowerCase()}`;
      if (seenUrl.has(urlKey)) continue;
      if (job.c && seenName.has(nameKey)) continue;
      seenUrl.add(urlKey);
      if (job.c) seenName.add(nameKey);
      jobs.push({ ...job, src });
    }
  }

  jobs.sort((a, b) => String(b.posted || '').localeCompare(String(a.posted || '')) || a.t.localeCompare(b.t));
  jobs.forEach((job, i) => { job.n = i + 1; });

  const bySource = {};
  const byCountry = {};
  for (const job of jobs) {
    bySource[job.src] = (bySource[job.src] || 0) + 1;
    for (const cc of job.m) byCountry[cc] = (byCountry[cc] || 0) + 1;
  }

  const country = { ...(base.country || {}) };
  for (const [cc, ar] of Object.entries(CC_AR)) if (!country[cc]) country[cc] = ar;
  for (const cc of Object.keys(byCountry)) if (!country[cc]) country[cc] = cc;

  const regions = base.regions && base.regions.length ? base.regions : [
    { key: 'gulf', ar: 'الخليج', ccs: ['SA', 'AE', 'QA', 'KW', 'BH', 'OM'] },
    { key: 'mena', ar: 'الشرق الأوسط وأفريقيا', ccs: ['EG', 'JO', 'LB', 'IQ', 'MA', 'TN', 'DZ', 'LY', 'IL', 'NG', 'KE', 'ZA'] },
    { key: 'europe', ar: 'أوروبا', ccs: ['GB', 'DE', 'FR', 'NL', 'ES', 'PT', 'IE', 'IT', 'PL', 'CH', 'AT', 'SE', 'DK', 'NO', 'FI', 'BE', 'TR'] },
    { key: 'asia', ar: 'آسيا', ccs: ['ID', 'MY', 'CN', 'SG', 'TH', 'VN', 'PH', 'IN', 'PK', 'BD', 'HK', 'TW', 'JP', 'KR'] },
    { key: 'northamerica', ar: 'الولايات المتحدة', ccs: ['US'] },
    { key: 'canada', ar: 'كندا', ccs: ['CA'] },
    { key: 'anz', ar: 'أستراليا ونيوزيلندا', ccs: ['AU', 'NZ'] },
    { key: 'latam', ar: 'أمريكا اللاتينية', ccs: ['MX', 'BR', 'AR', 'CL', 'CO', 'PE', 'UY', 'CR', 'DO', 'PA'] },
  ];

  const out = {
    generatedAt: new Date().toISOString(),
    total: jobs.length,
    country,
    regions,
    labels: LABELS,
    stats: { total: jobs.length, bySource, byCountry },
    sources: status,
    jobs,
  };

  writeFileSync(OUT, `${JSON.stringify(out)}\n`);
  console.error(`تم: ${jobs.length} إعلان من ${Object.keys(bySource).length} مصدراً`);

  const failed = status.filter((s) => !s.ok);
  if (failed.length === status.length) process.exit(1);
}

main().catch((err) => {
  console.error('فشل البناء:', err);
  process.exit(1);
});
