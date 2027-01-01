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
 *   ADZUNA_APP_ID, ADZUNA_APP_KEY, JOOBLE_KEY, JOOBLE_KEYS
 */

import { readFileSync, writeFileSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { promises as dns } from 'node:dns';
import { dirname, join } from 'node:path';
import { applyPlaceMap } from './place-map.mjs';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import { buildIndex } from './build-index.mjs';
import { fromBoards, tokenOf, BOARDS } from './boards.mjs';

// نفس المصنِّف الذي تستعمله الصفحة (visa.js): قواعد واحدة وصارمة في الجهتين.
const { visaOf } = createRequire(import.meta.url)('../visa.js');

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'data.json');
// الوصف الكامل لا يُحشى في data.json (القائمة): يُكتب في 16 ملفاً، والصفحة تجلب ملفاً واحداً عند فتح إعلان.
const DESC_DIR = join(ROOT, 'desc');
const jobKey = (url) => createHash('sha1').update(String(url || '')).digest('hex').slice(0, 8);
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
  let t;
  // بعض المصادر ترسل التاريخ ثواني يونكس (10 أرقام) لا نصاً؛ بدون هذا تصبح كل تواريخها فارغة.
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
        category: pick('category'),
        jobTypes: [pick('type')].filter(Boolean),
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
      tagList: j.tags || [],
      smin: j.salary_min,
      smax: j.salary_max,
      apply: j.apply_url || '',
      remote: true,
      logo: j.company_logo || j.logo || '',
    }));
}

async function fromArbeitnow() {
  const out = [];
  for (let page = 1; page <= 6; page += 1) {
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
        tagList: j.tags || [],
        jobTypes: j.job_types || [],
        logo: j.company_logo || '',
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
  for (let i = 0; i < 12; i += 1) {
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
        category: (j.categories || [])[0] || '',
        tagList: j.categories || [],
        jobTypes: j.employmentType ? [].concat(j.employmentType) : [],
        seniority: (j.seniority || []).join(', '),
        expires: j.expiryDate,
        smin: j.minSalary,
        smax: j.maxSalary,
        cur: j.currency || j.salaryCurrency,
        remote: true,
        logo: j.companyLogo || '',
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
    category: j.category || '',
    tagList: j.tags || [],
    jobTypes: [j.job_type].filter(Boolean),
    salary: j.salary || '',
    remote: true,
    logo: j.company_logo || '',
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
    category: (j.jobIndustry || [])[0] || '',
    tagList: [].concat(j.jobIndustry || [], j.jobLevel || []),
    jobTypes: j.jobType ? [].concat(j.jobType) : [],
    seniority: [].concat(j.jobLevel || []).join(', '),
    smin: j.annualSalaryMin,
    smax: j.annualSalaryMax,
    cur: j.salaryCurrency,
    remote: true,
    logo: j.companyLogo || '',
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
    category: j.category_name || '',
    tagList: Array.isArray(j.tags) ? j.tags : String(j.tags || ''),
    remote: true,
  }));
}

// ---------------------------------------------------------------- Adzuna
// Adzuna تخدم 19 سوقاً، ولكل سوق مساره: /v1/api/jobs/{cc}/search/{page}.
// الحد المجاني (تجربة) 25 استدعاءً فقط؛ الخطة المدفوعة 500 يومياً و5000 شهرياً.
// لذلك الاستدعاءات محدودة بميزانية ADZUNA_MAX_CALLS، والافتراضي صفحة واحدة لكل سوق (19).
// إذا كانت الميزانية أقل من 19 تبدأ الدورة من سوق مختلفة كل يوم حتى تُغطّى الأسواق بعدل.
const ADZUNA_MARKETS = [
  { cc: 'at', cur: '€' }, { cc: 'au', cur: 'A$' }, { cc: 'be', cur: '€' }, { cc: 'br', cur: 'R$' },
  { cc: 'ca', cur: 'CA$' }, { cc: 'ch', cur: 'CHF' }, { cc: 'de', cur: '€' }, { cc: 'es', cur: '€' },
  { cc: 'fr', cur: '€' }, { cc: 'gb', cur: '£' }, { cc: 'in', cur: '₹' }, { cc: 'it', cur: '€' },
  { cc: 'mx', cur: 'MX$' }, { cc: 'nl', cur: '€' }, { cc: 'nz', cur: 'NZ$' }, { cc: 'pl', cur: 'zł' },
  { cc: 'sg', cur: 'S$' }, { cc: 'us', cur: '$' }, { cc: 'za', cur: 'R' },
];

const ADZUNA_BUDGET = Math.max(1, Number(process.env.ADZUNA_MAX_CALLS) || ADZUNA_MARKETS.length);

// رمز العملة كما يعلنه كل سوق (Adzuna لا يعيد رمزاً، بل أرقاماً فقط)
const CUR_ISO = {
  at: 'EUR', au: 'AUD', be: 'EUR', br: 'BRL', ca: 'CAD', ch: 'CHF', de: 'EUR', es: 'EUR',
  fr: 'EUR', gb: 'GBP', in: 'INR', it: 'EUR', mx: 'MXN', nl: 'EUR', nz: 'NZD', pl: 'PLN',
  sg: 'SGD', us: 'USD', za: 'ZAR',
};

function adzunaPlan() {
  const n = ADZUNA_MARKETS.length;
  const offset = Math.floor(Date.now() / 86400000) % n;
  const order = [...ADZUNA_MARKETS.slice(offset), ...ADZUNA_MARKETS.slice(0, offset)];
  const base = Math.floor(ADZUNA_BUDGET / n);
  const extra = ADZUNA_BUDGET % n;
  return order
    .map((m, i) => ({ ...m, pages: base + (i < extra ? 1 : 0) }))
    .filter((m) => m.pages > 0);
}

const money = (n) => Number(n).toLocaleString('en-US', { maximumFractionDigits: 0 });

function adzunaSalary(job, cur) {
  if (String(job.salary_is_predicted) === '1') return '';
  const lo = Number(job.salary_min);
  const hi = Number(job.salary_max);
  const okLo = Number.isFinite(lo) && lo > 0;
  const okHi = Number.isFinite(hi) && hi > 0;
  if (okLo && okHi && hi > lo) return `${cur}${money(lo)} - ${cur}${money(hi)} سنوياً`;
  if (okLo || okHi) return `${cur}${money(okLo ? lo : hi)} سنوياً`;
  return '';
}

async function fromAdzuna() {
  const appId = process.env.ADZUNA_APP_ID;
  const appKey = process.env.ADZUNA_APP_KEY;
  if (!appId || !appKey) throw new Error('لا يوجد ADZUNA_APP_ID / ADZUNA_APP_KEY');
  const out = [];
  let marketsOk = 0;
  let calls = 0;
  for (const market of adzunaPlan()) {
    let marketRows = 0;
    for (let page = 1; page <= market.pages; page += 1) {
      const url = `https://api.adzuna.com/v1/api/jobs/${market.cc}/search/${page}`
        + `?app_id=${encodeURIComponent(appId)}&app_key=${encodeURIComponent(appKey)}`
        + '&results_per_page=50&sort_by=date&content-type=application/json';
      let data;
      calls += 1;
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
          location: j.location?.display_name || '',
          url: j.redirect_url,
          date: day(j.created),
          description: j.description || '',
          tags: j.category?.label || '',
          category: j.category?.label || '',
          jobTypes: [j.contract_time, j.contract_type].filter(Boolean),
          smin: j.salary_min,
          smax: j.salary_max,
          cur: CUR_ISO[market.cc] || '',
          remote: /remote|home[- ]?based|anywhere/i.test(`${j.title} ${j.location?.display_name || ''}`),
          cc: market.cc.toUpperCase(),
          ct: j.contract_time === 'part_time' ? 'parttime'
            : j.contract_time === 'full_time' ? 'fulltime'
              : j.contract_type === 'contract' ? 'contract' : '',
          salary: adzunaSalary(j, market.cur),
        });
        marketRows += 1;
      }
    }
    if (marketRows) marketsOk += 1;
  }
  console.error(`adzuna: ${calls} استدعاء من ميزانية ${ADZUNA_BUDGET}`);
  COVERAGE.adzuna = [...new Set(out.map((r) => r.cc))].sort();
  if (!marketsOk) throw new Error('كل أسواق Adzuna رجعت خطأ (المفتاح أو الحد اليومي)');
  return out;
}

// ---------------------------------------------------------------- Jooble
// كل مفتاح يخدم نطاق دولته (uk.jooble.org وde.jooble.org ...)، والحد 100 طلب يومياً لكل مفتاح
// ويتجدد منتصف الليل UTC. نستخدم 8 طلبات لكل مفتاح. المفاتيح تُمرَّر كأسرار:
//   JOOBLE_KEY  = مفتاح jooble.org (الولايات المتحدة)
//   JOOBLE_KEYS = {"uk":"KEY","de":"KEY",...}  (الحرف uk يقابل GB)
// مفتاح الولايات المتحدة يُستعمل أيضاً مع باراميتر location لدول بلا مفتاح خاص (يعمل عملياً، لكن Jooble لا تضمنه).
const JOOBLE_KEYWORDS = ['', 'developer', 'data analyst', 'designer', 'sales', 'accountant', 'customer support', 'nurse'];
const JOOBLE_EXTRA_KEYWORDS = ['', 'engineer'];
// كلمات بحث إضافية للأسواق التي نستخدم فيها استعلامات عربية أو محلية.
const JOOBLE_PRIORITY = {
  EG: { keywords: ['', 'engineer', 'مهندس'], cap: 60 },
  SA: { keywords: ['', 'engineer', 'مهندس'], cap: 60 },
  AE: { keywords: ['', 'engineer', 'sales'], cap: 60 },
};

const JOOBLE_LOCATION = { US: 'United States', SG: 'Singapore', SA: 'Saudi Arabia', EG: 'Egypt', AE: 'United Arab Emirates', QA: 'Qatar', KW: 'Kuwait', BH: 'Bahrain', OM: 'Oman', JO: 'Jordan', LB: 'Lebanon', IQ: 'Iraq', MA: 'Morocco', DZ: 'Algeria', TN: 'Tunisia', LY: 'Libya', SD: 'Sudan', YE: 'Yemen', PS: 'Palestine', IN: 'India', BR: 'Brazil', PL: 'Poland', ES: 'Spain', ZA: 'South Africa', NZ: 'New Zealand', AT: 'Austria', CH: 'Switzerland', IE: 'Ireland', JP: 'Japan', KR: 'South Korea', TR: 'Turkey', SE: 'Sweden', PT: 'Portugal', MY: 'Malaysia', PH: 'Philippines' };

const joobleCc = (host) => (host === 'uk' ? 'GB' : host.toUpperCase());

function joobleTargets() {
  const own = [];
  if (process.env.JOOBLE_KEY) own.push({ cc: 'US', host: 'jooble.org', key: process.env.JOOBLE_KEY, location: '', keywords: JOOBLE_KEYWORDS });
  if (process.env.JOOBLE_KEYS) {
    try {
      for (const [host, key] of Object.entries(JSON.parse(process.env.JOOBLE_KEYS))) {
        if (key) own.push({ cc: joobleCc(host), host: `${host.toLowerCase()}.jooble.org`, key, location: '', keywords: JOOBLE_KEYWORDS });
      }
    } catch (err) {
      console.error(`JOOBLE_KEYS غير صالح: ${err.message}`);
    }
  }
  const have = new Set(own.map((t) => t.cc));
  const us = own.find((t) => t.cc === 'US');
  const viaUs = [];
  if (us) {
    for (const [cc, location] of Object.entries(JOOBLE_LOCATION)) {
      if (!have.has(cc)) viaUs.push({ cc, host: us.host, key: us.key, location, keywords: JOOBLE_PRIORITY[cc]?.keywords || JOOBLE_EXTRA_KEYWORDS, cap: JOOBLE_PRIORITY[cc]?.cap, viaUs: true });
    }
  }
  return [...own, ...viaUs];
}

async function fromJooble() {
  const targets = joobleTargets();
  if (!targets.length) throw new Error('لا يوجد JOOBLE_KEY');
  const out = [];
  const perCountry = {};
  let requests = 0;
  for (const target of targets) {
    const mine = [];
    const seen = new Set();
    for (const keywords of target.keywords) {
      let data;
      requests += 1;
      try {
        const res = await get(`https://${target.host}/api/${encodeURIComponent(target.key)}`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ keywords, location: target.location, page: '1', ResultOnPage: '100' }),
        });
        data = await res.json();
      } catch {
        continue;
      }
      for (const j of data?.jobs || []) {
        if (!j.link || !j.title) continue;
        if (seen.has(j.link)) continue;
        seen.add(j.link);
        mine.push({
          title: j.title,
          company: j.company || '',
          location: j.location || '',
          url: j.link,
          date: day(j.updated),
          description: j.snippet || '',
          tags: j.source || '',
          srcName: j.source || '',
          jobTypes: [j.type].filter(Boolean),
          updated: j.updated,
          remote: /remote/i.test(`${j.title} ${j.location || ''}`),
          cc: target.cc,
          ct: detectType(`${j.title} ${j.type || ''}`),
          salary: j.salary || '',
        });
      }
    }
    // سقف لكل دولة حتى لا تأكل الدول الأولى الميزانية كلها
    const picked = mine.slice(0, target.cap || (target.viaUs ? 40 : 100));
    if (picked.length) perCountry[target.cc] = (perCountry[target.cc] || 0) + picked.length;
    out.push(...picked);
  }
  console.error(`jooble: ${requests} طلب، ${Object.keys(perCountry).length} دولة`);
  COVERAGE.jooble = Object.keys(perCountry).sort();
  COVERAGE.joobleRequests = requests;
  if (!out.length) throw new Error('لم يرجع Jooble أي إعلان');
  return out;
}

/* الموقع للدول العربية: تُستبعد الإعلانات التي لا تخص أي دولة عربية من الملف نفسه. */
const ARAB_CC = new Set(['EG','SA','AE','KW','QA','BH','OM','YE','JO','LB','SY','PS','IQ','MA','DZ','TN','LY','SD','MR','SO','DJ','KM']);
const ARAB_ONLY = process.env.ARAB_ONLY === '1'; // النطاق عالمي افتراضياً؛ ARAB_ONLY=1 يعيد نسخة الدول العربية

const COVERAGE = { adzuna: [], jooble: [] };

const SOURCES = [
  { key: 'wwr', fn: fromWwr, cap: 260 },
  { key: 'remoteok', fn: fromRemoteOk, cap: 120 },
  { key: 'arbeitnow', fn: fromArbeitnow, cap: 600 },
  { key: 'himalayas', fn: fromHimalayas, cap: 400 },
  { key: 'remotive', fn: fromRemotive, cap: 200 },
  { key: 'jobicy', fn: fromJobicy, cap: 100 },
  { key: 'workingnomads', fn: fromWorkingNomads, cap: 120 },
  { key: 'adzuna', fn: fromAdzuna, cap: 1000 },
  { key: 'jooble', fn: fromJooble, cap: 3000 },
];

// ---------------------------------------------------------------- build

// ---------------------------------------------------------------- حقول الإعلان
// الحقول الستة: نوع الوظيفة، مدة العقد، آخر موعد، الراتب، ساعات العمل، الموقع.
// المصادر تعطي بعضها فقط. لا نقدّر شيئاً: إما قيمة من المصدر، أو مقتبسة حرفياً من الوصف، أو غائبة.

const CT_AR = {
  fulltime: 'دوام كامل',
  parttime: 'دوام جزئي',
  contract: 'عقد',
  temporary: 'مؤقت',
  internship: 'تدريب',
};

function detectType(text) {
  const t = text || '';
  if (/\bintern(ship)?\b|\btrainee\b|\bgraduate (program|scheme)\b/i.test(t)) return 'internship';
  if (/\bpart[- ]time\b/i.test(t)) return 'parttime';
  if (/\b(permanent|full[- ]time)\b/i.test(t)) return 'fulltime';
  if (/\b(temporary|temp\b|seasonal|fixed[- ]term)\b/i.test(t)) return 'temporary';
  if (/\b(contract|contractor|freelance)\b/i.test(t)) return 'contract';
  return '';
}

const MONEY = '(?:[$£€₹]\\s?\\d[\\d,.]*(?:\\s?k)?(?:\\s?[-–]\\s?[$£€₹]?\\s?\\d[\\d,.]*(?:\\s?k)?)?|\\d[\\d,.]*(?:\\s?k)?\\s?(?:USD|EUR|GBP|AED|SAR|EGP|CAD|AUD|SGD|CHF|INR|PLN|BRL|MXN|ZAR)(?:\\s?[-–]\\s?\\d[\\d,.]*(?:\\s?k)?\\s?(?:USD|EUR|GBP|AED|SAR|EGP|CAD|AUD|SGD|CHF|INR|PLN|BRL|MXN|ZAR))?)';

function salaryFromText(desc) {
  const text = clean(desc);
  const re = new RegExp(`\\b(?:salary|pay range|pay rate|compensation|remuneration|hourly rate|راتب|الأجر)\\b[^.]{0,90}?(${MONEY})`, 'i');
  const m = text.match(re);
  if (!m) return '';
  const value = m[1].replace(/\s+/g, ' ').trim();
  return value.length <= 40 ? value : '';
}

function hoursFromText(desc) {
  const text = clean(desc);
  const m = text.match(/\b(\d{1,2})\s*(?:hours?|hrs?)\s*(?:per|a|\/|each)\s*(week|day|month)\b/i)
    || text.match(/\b(\d{1,2})[- ]hour\s+(week|day|month)\b/i);
  if (m) {
    const unit = m[2].toLowerCase();
    const word = unit === 'week' ? 'أسبوعياً' : unit === 'day' ? 'يومياً' : 'شهرياً';
    return `${m[1]} ساعة ${word}`;
  }
  if (/\bshift (work|pattern|rotation)s?\b|\brotating shifts?\b/i.test(text)) return 'ورديات';
  return '';
}

function deadlineFromText(desc) {
  const text = clean(desc);
  const m = text.match(/\b(?:deadline|apply by|applications? (?:close|closed)|closing date|last date|آخر موعد|الموعد النهائي)\b[^.]{0,40}?(\d{4}-\d{2}-\d{2}|\d{1,2}\s+(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?,?\s+\d{4}|\d{1,2}\/\d{1,2}\/\d{2,4})/i);
  if (!m) return '';
  const d = new Date(m[1]);
  if (Number.isNaN(d.getTime())) return '';
  const iso = d.toISOString().slice(0, 10);
  const today = new Date().toISOString().slice(0, 10);
  if (iso < today || iso > '2030-01-01') return '';
  return iso;
}

function durationFromText(desc) {
  const text = clean(desc);
  const m = text.match(/\b(\d{1,2})[- ](months?|years?)\s+(?:contract|fixed[- ]term|maternity|cover|assignment)\b/i);
  if (!m) return '';
  return /year/i.test(m[2]) ? `${m[1]} سنة` : `${m[1]} شهراً`;
}

// أقصى طول محفوظ للوصف الكامل. الوصف يُنظَّف من HTML ويُقصّ هنا فقط إن كان أطول من الحد.
const D_MAX = Math.max(500, Number(process.env.D_MAX) || 4000);
const listOf = (v, max = 12, len = 40) => (Array.isArray(v) ? v : String(v || '').split(/[,;|]/))
  .map((x) => clean(x).slice(0, len)).filter(Boolean).slice(0, max);

const DESC_LEN = new Map(); // أطول وصف لكل مصدر، للسجل فقط
function normalize(raw, src) {
  const { m, r } = resolvePlace(raw.location, raw.remote);
  if (raw.cc && !m.length) m.push(raw.cc);
  const title = clean(raw.title).slice(0, 180);
  if (!title) return null;
  const desc = raw.description || '';
  const reqs = reqsFrom(desc);
  const ct = raw.ct || detectType(`${title} ${desc}`.slice(0, 4000));
  const providerSalary = clean(raw.salary || '').slice(0, 40);
  const descSalary = providerSalary ? '' : salaryFromText(desc);
  // التصنيف يجري هنا على أطول وصف أعاده المصدر، ولا يُخزَّن منه إلا الحكم وعبارة قصيرة.
  const full = clean(clean(desc)); // مرّتان: بعض المصادر ترسل HTML مُهرَّباً (&lt;p&gt;) فيظهر بعد فك الترميز
  DESC_LEN.set(src, Math.max(DESC_LEN.get(src) || 0, full.length));
  const vis = visaOf({ t: title, loc: clean(raw.location), r, snip: full, reqs: [] });
  // كل ما يعطيه المصدر ويُحفظ كما هو (لا تقدير ولا توليد).
  const numOr0 = (v) => { const n = Number(v); return Number.isFinite(n) && n > 0 ? Math.round(n) : 0; };
  const isoCur = (v) => { const s = String(v || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 3); return s.length === 3 ? s : ''; };
  const extra = {};
  if (raw.category) extra.cat = clean(raw.category).slice(0, 60);
  const tg = listOf(raw.tagList, 12, 40);
  if (tg.length) extra.tg = tg;
  const jt = listOf(raw.jobTypes, 6, 40);
  if (jt.length) extra.jt = jt;
  if (raw.seniority) extra.sen = clean(raw.seniority).slice(0, 30);
  if (numOr0(raw.smin)) extra.smin = numOr0(raw.smin);
  if (numOr0(raw.smax)) extra.smax = numOr0(raw.smax);
  if (isoCur(raw.cur)) extra.cur = isoCur(raw.cur);
  const exp = day(raw.expires);
  if (exp) extra.exp = exp;
  const upd = day(raw.updated);
  if (upd) extra.upd = upd;
  if (/^https?:\/\/[^\s"'<>]{5,300}$/.test(raw.apply || '')) extra.ap = raw.apply;
  if (raw.srcName) extra.ag = clean(raw.srcName).slice(0, 40);
  if (full) extra.d = full.length > D_MAX ? `${full.slice(0, D_MAX).replace(/\s+\S*$/, '')}…` : full;
  return {
    t: title,
    c: clean(raw.company).slice(0, 90),
    loc: clean(raw.location).slice(0, 120),
    m: [...new Set(m)],
    r,
    specAr: specOf(title, raw.tags),
    reqs,
    ct: ct || '',
    sal: providerSalary || descSalary,
    salq: !providerSalary && Boolean(descSalary),
    hrs: hoursFromText(desc),
    dl: deadlineFromText(desc),
    dur: durationFromText(desc),
    snip: reqs.length ? '' : full.slice(0, 280),
    lg: /^https:\/\/[^\s"'<>]{5,300}$/.test(raw.logo || '') ? raw.logo : '',
    url: raw.url,
    k: jobKey(raw.url),
    src,
    posted: raw.date,
    vs: vis.status,
    ...(vis.phrase ? { vp: vis.phrase.slice(0, 60) } : {}),
    ...extra,
  };
}

const ageDays = (iso) => {
  if (!iso) return 0;
  const t = new Date(iso).getTime();
  if (Number.isNaN(t)) return 0;
  return (Date.now() - t) / 86400000;
};


/* ---------------------------------------------------------- التحقّق من رابط التقديم
   الشارة لا تُمنح إلا بإثبات ثلاثة أشياء: رابط التقديم على نطاق الشركة نفسها،
   والاسم يطابق النطاق، والنطاق يعمل. ما لا يمكن التحقق منه لا شارة له إطلاقاً. */
const AGG_HOST = /(^|\.)(adzuna|jooble|remoteok|remotive|jobicy|himalayas|arbeitnow|workingnomads|weworkremotely)\./i;
const ATS_HOST = /(^|\.)(greenhouse\.io|lever\.co|ashbyhq\.com|workable\.com|smartrecruiters\.com|recruitee\.com|bamboohr\.com|teamtailor\.com|personio\.(de|com)|jobvite\.com|icims\.com|myworkdayjobs\.com)\b/i;
const AGG_SRC = new Set(['adzuna', 'jooble', 'remoteok', 'remotive', 'jobicy', 'himalayas', 'arbeitnow', 'workingnomads', 'wwr']);
const LEGAL = /\b(ltd|limited|llc|inc|incorporated|corp|corporation|company|co|gmbh|ag|sa|sas|sarl|srl|spa|bv|nv|plc|oy|ab|as|pte|pvt|kg|ug|holding|group)\b/g;

function hostOf(u) {
  try { return new URL(u).hostname.toLowerCase().replace(/^www\./, ''); } catch { return ''; }
}
function nameKey(name) {
  return String(name || '').toLowerCase().replace(LEGAL, ' ').replace(/[^a-z0-9\u0600-\u06ff]/g, '');
}
function domainKey(host) {
  const parts = host.split('.');
  const tld2 = /^(co|com|org|net|ac|gov|edu)\.[a-z]{2}$/.test(parts.slice(-2).join('.'));
  const core = tld2 ? parts.slice(0, -2) : parts.slice(0, -1);
  return core.join('').replace(/[^a-z0-9]/g, '');
}
const dnsCache = new Map();
async function resolves(host) {
  if (dnsCache.has(host)) return dnsCache.get(host);
  let ok = false;
  try {
    const r = await Promise.race([
      dns.resolve4(host),
      new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 3500)),
    ]);
    ok = Array.isArray(r) && r.length > 0;
  } catch { ok = false; }
  dnsCache.set(host, ok);
  return ok;
}

async function verifyJobs(list) {
  const hosts = new Set();
  for (const j of list) {
    const h = hostOf(j.url);
    if (!h || AGG_HOST.test(h) || AGG_SRC.has(j.src)) continue;
    hosts.add(h);
  }
  const cap = Number(process.env.VERIFY_MAX_HOSTS) || 600;
  const queue = [...hosts].slice(0, cap);
  let i = 0;
  const workers = Array.from({ length: 20 }, async () => {
    while (i < queue.length) { const h = queue[i++]; await resolves(h); }
  });
  await Promise.all(workers);

  let badged = 0;
  for (const j of list) {
    const host = hostOf(j.url);
    if (!host) continue;
    const agg = AGG_HOST.test(host) || AGG_SRC.has(j.src);
    const ats = !agg && ATS_HOST.test(host);
    const nk = nameKey(j.c);
    const dk = domainKey(host);
    const match = !agg && !ats && nk.length >= 4 && dk.length >= 4 && (dk.includes(nk) || nk.includes(dk));
    const dnsOk = !agg && !ats && (dnsCache.get(host) || false);
    const badge = !agg && !ats && match && dnsOk;
    j.v = { kind: agg ? 'aggregator' : (ats ? 'ats' : 'employer'), host: agg ? 'aggregator' : host, dns: dnsOk, match, badge };
    if (badge) badged += 1;
  }
  console.error(`التحقّق: ${queue.length} نطاقاً، ${badged} إعلاناً بشارة`);
}


/* ---------------------------------------------------------- لوحات الشركات: وصف كامل للتصنيف فقط
   واجهات عامة بلا مفاتيح. طلب واحد لكل إعلان (أشبي: طلب واحد لكل لوحة)، تزامن صغير، مهلة قصيرة.
   فشل طلب لا يفشل التشغيل: يبقى الإعلان بحكمه السابق أو «غير مذكورة». إذا رفض مصدر الطلبات
   (429/403 أو فشل متتابع) نتوقف عنه في هذا التشغيل. لا يُخزَّن من الوصف شيء سوى vs و vp. */
const ATS_TIMEOUT_MS = 12000;
const ATS_CONCURRENCY = 5;

// دلائل الحالة من لوحة الشركة نفسها، تُستعمل في حذف المنتهي داخل main
const ATS_GONE = new Set(); // اللوحة رجعت 404 أو الإعلان اختفى منها
const ATS_LIVE = new Set(); // الإعلان ما زال منشوراً وأعاد وصفه اليوم
const ATS_BUDGET_MS = Number(process.env.ATS_BUDGET_MS) || 3 * 60 * 1000;
const ATS_MAX_CONSEC_FAIL = 6;
const decodeHtml = (s) => String(s || '')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
  .replace(/&#39;|&apos;/g, "'").replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');

async function atsFetch(url, manual = false) {
  const res = await fetch(url, {
    headers: { 'user-agent': UA, accept: 'application/json' },
    signal: AbortSignal.timeout(ATS_TIMEOUT_MS),
    redirect: manual ? 'manual' : 'follow',
  });
  if (manual) return res;
  if (!res.ok) { const e = new Error(`HTTP ${res.status}`); e.status = res.status; throw e; }
  return res.json();
}

const ATS = {
  greenhouse: async (job) => {
    const m = job.url.match(/greenhouse\.io\/([^/?#]+)\/jobs\/(\d+)/);
    if (!m) return null; // رابط على موقع الشركة (gh_jid): لوحة التوظيف غير معروفة
    const d = await atsFetch(`https://boards-api.greenhouse.io/v1/boards/${m[1]}/jobs/${m[2]}`);
    return decodeHtml(d.content);
  },
  smartrecruiters: async (job) => {
    const m = job.url.match(/smartrecruiters\.com\/([^/?#]+)\/(\d+)/);
    if (!m) return null;
    const d = await atsFetch(`https://api.smartrecruiters.com/v1/companies/${m[1]}/postings/${m[2]}`);
    return Object.values(d?.jobAd?.sections || {}).map((s) => s?.text || '').join(' ');
  },
  lever: async (job) => {
    const m = job.url.match(/lever\.co\/([^/?#]+)\/([0-9a-f-]{36})/i);
    if (!m) return null;
    const d = await atsFetch(`https://api.lever.co/v0/postings/${m[1]}/${m[2]}`);
    return [d.descriptionPlain, ...(d.lists || []).map((l) => `${l.text || ''} ${l.content || ''}`), d.additionalPlain].join(' ');
  },
  workable: async (job) => {
    const m = job.url.match(/workable\.com\/j\/([A-Za-z0-9]+)/);
    if (!m) return null;
    const res = await atsFetch(`https://apply.workable.com/j/${m[1]}`, true);
    const acc = (res.headers.get('location') || '').match(/workable\.com\/([^/?#]+)\/j\//) || (res.headers.get('location') || '').match(/^\/([^/?#]+)\/j\//);
    if (res.status === 429 || res.status === 403) { const e = new Error(`HTTP ${res.status}`); e.status = res.status; throw e; }
    if (!acc || acc[1] === 'api') return null;
    const d = await atsFetch(`https://apply.workable.com/api/v2/accounts/${acc[1]}/jobs/${m[1]}`);
    return `${d.description || ''} ${d.requirements || ''} ${d.benefits || ''}`;
  },
};

async function enrichCarried(jobs) {
  const stats = {};
  const deadline = Date.now() + ATS_BUDGET_MS;
  for (const src of CARRY_SOURCES) {
    const list = jobs.filter((j) => j.src === src && !j.d);
    const st = { listings: list.length, fetched: 0, failed: 0, gone: 0, skipped: 0, longest: 0, blocked: '' };
    stats[src] = st;
    console.error(`ats ${src}: بدء (${list.length})`);
    const apply = (job, text) => {
      const full = clean(clean(text));
      if (!full) { st.skipped += 1; return; }
      st.fetched += 1;
      st.longest = Math.max(st.longest, full.length);
      ATS_LIVE.add(job.url);
      job.d = full.length > D_MAX ? `${full.slice(0, D_MAX).replace(/\s+\S*$/, '')}…` : full;
      // الحقول المشتقة من الوصف لم تكن تُحسب لإعلانات لوحات الشركات، فكانت بلا راتب ولا نوع ولا مقتطف.
      if (!job.ct) job.ct = detectType(`${job.t || ''} ${full}`.slice(0, 4000)) || '';
      if (!job.sal) { const s = salaryFromText(full); if (s) { job.sal = s; job.salq = true; } }
      if (!job.hrs) job.hrs = hoursFromText(full);
      if (!job.dl) job.dl = deadlineFromText(full);
      if (!job.dur) job.dur = durationFromText(full);
      if (!job.reqs || !job.reqs.length) job.reqs = reqsFrom(full);
      if (!job.snip && !(job.reqs || []).length) job.snip = full.slice(0, 280);
      const v = visaOf({ t: job.t, loc: job.loc, r: job.r, snip: full, reqs: [] });
      job.vs = v.status;
      if (v.phrase) job.vp = v.phrase.slice(0, 60); else delete job.vp;
    };
    try {
      if (src === 'ashby') {
        // لوحة أشبي كاملة بطلب واحد، ثم نطابق بمعرّف الإعلان.
        const boards = new Map();
        for (const job of list) {
          const m = job.url.match(/ashbyhq\.com\/([^/?#]+)\/([0-9a-f-]{36})/i);
          if (!m) { st.skipped += 1; continue; }
          if (!boards.has(m[1])) boards.set(m[1], []);
          boards.get(m[1]).push([m[2].toLowerCase(), job]);
        }
        let consec = 0;
        for (const [board, items] of boards) {
          if (st.blocked || Date.now() > deadline) { st.skipped += items.length; continue; }
          try {
            const d = await atsFetch(`https://api.ashbyhq.com/posting-api/job-board/${board}`);
            consec = 0;
            const byId = new Map((d.jobs || []).map((x) => [String(x.id).toLowerCase(), x.descriptionPlain || x.descriptionHtml || '']));
            for (const [id, job] of items) {
              if (byId.has(id)) apply(job, byId.get(id)); else { st.gone += 1; ATS_GONE.add(job.url); }
            }
          } catch (err) {
            st.failed += items.length;
            if (err.status === 429 || err.status === 403) st.blocked = `HTTP ${err.status}`;
            else if (err.status !== 404 && (consec += 1) >= ATS_MAX_CONSEC_FAIL) st.blocked = 'فشل متتابع';
            console.error(`ashby ${board}: ${err.message}`);
          }
        }
      } else {
        let next = 0;
        let consec = 0;
        const worker = async () => {
          while (!st.blocked && Date.now() < deadline) {
            const job = list[next]; next += 1;
            if (!job) return;
            try {
              const text = await ATS[src](job);
              consec = 0;
              if (text == null) st.skipped += 1; else apply(job, text);
            } catch (err) {
              if (err.status === 404) { st.gone += 1; ATS_GONE.add(job.url); continue; }
              st.failed += 1;
              if (err.status === 429 || err.status === 403) st.blocked = `HTTP ${err.status}`;
              else if ((consec += 1) >= ATS_MAX_CONSEC_FAIL) st.blocked = 'فشل متتابع';
              console.error(`${src}: ${err.message}`);
            }
          }
        };
        await Promise.all(Array.from({ length: ATS_CONCURRENCY }, worker));
      }
    } catch (err) {
      console.error(`${src}: ${err.message}`);
    }
    console.error(`ats ${src}: انتهى، fetched=${st.fetched} failed=${st.failed} blocked=${st.blocked || '-'}`);
  }
  return stats;
}

/* ------------------------------------------------ تضارب موقع الإعلان مع نصّه
   بعض إعلانات المصادر المجمِّعة (Jooble خصوصاً) تُوسم بدولة البحث ونصّها من دولة أخرى:
   وظائف تجزئة أمريكية بأجر بالساعة بالدولار تظهر على صفحات مصر والبرتغال وبولندا.
   القاعدة من داخل الإعلان نفسه، لا من الحدس:
   1) أجر بالدولار بالساعة أو الأسبوع في بلد لا يتعامل بهذا الأسلوب = دليل واحد كافٍ
      (يُستثنى بلدان الدولار نفسها: US, CA, AU, NZ, SG, HK وأمريكا اللاتينية الدولارية).
   2) أو علامة أمريكية حصرية واحدة (401k، SSN، E-Verify، CDL-A، USPS)، أو علامتان أمريكيتان (W-2، تصريح عمل أمريكي...).
   يُشترط أن يكون للإعلان دولة واحدة فقط، ومصدره مجمِّع. */
const US_WAGE = /(?<![A-Za-z])\$\s?\d[\d,.]*(?:\s*(?:-|–|to)\s*\$?\s?\d[\d,.]*)?\s*(?:per\s+(?:hour|week)|(?:\/|an?\s+)h(?:ou)?r\b|\/wk\b|weekly)/i;
const US_MARKERS = [
  /\b401\s?\(k\)/i,
  /\bW-?2\b/,
  /\bSSN\b|social security number/i,
  /\bE-Verify\b/i,
  /\bUSPS\b|United States Postal Service/i,
  /\b(?:US|U\.S\.)\s+(?:citizen|work authori[sz]ation|residen)/i,
];
// بلدان تتعامل بالدولار وتكتب أجرها بالساعة عادةً: لا تُحذف إعلاناتها بهذه القاعدة
const DOLLAR_COUNTRIES = new Set(['US', 'CA', 'AU', 'NZ', 'SG', 'HK', 'PR', 'EC', 'SV', 'PA']);
// علامات أمريكية حصرية: وجود واحدة منها في إعلان لبلد آخر دليل كافٍ
const US_DECISIVE = [
  /\b401\s?\(k\)/i,
  /\bSSN\b|social security number/i,
  /\bE-Verify\b/i,
  /\bCDL-?A\b/i,
  /\bUSPS\b|United States Postal Service/i,
];
function mislabelled(job) {
  if (!AGG_SRC.has(job.src)) return false;
  const m = job.m || [];
  if (m.length !== 1) return false;
  if (DOLLAR_COUNTRIES.has(m[0])) return false;
  const text = `${job.t || ''} ${job.snip || ''} ${job.sal || ''}`;
  if (US_WAGE.test(text)) return true;
  if (US_DECISIVE.some((re) => re.test(text))) return true;
  let hits = 0;
  for (const re of US_MARKERS) if (re.test(text)) hits += 1;
  return hits >= 2;
}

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

  // لوحات الشركات: تُسحب اليوم من واجهات اللوحات العامة (scripts/boards.mjs).
  // ما تعرضه اللوحة الآن هو المعروض؛ وإعلان لوحة سُحبت بنجاح ولم يعد فيها = صاحبه حذفه.
  // لوحة فشل سحبها = إعلاناتها السابقة تبقى كما هي (الغياب ليس دليلاً).
  for (const src of CARRY_SOURCES) {
    const kept = (baseBySource.get(src) || []).filter((j) => ageDays(j.posted) <= CARRY_MAX_AGE_DAYS);
    let res = { rows: [], ok: [], failed: [] };
    try {
      res = await fromBoards(src);
    } catch (err) {
      console.error(`boards ${src}: ${err.message}`);
    }
    const fresh = res.rows.map((row) => normalize(row, src)).filter(Boolean);
    if (!fresh.length) {
      collected.set(src, kept);
      status.push({ src, ok: false, carried: true, count: kept.length, note: 'تعذّر سحب اللوحات اليوم، نسخة سابقة' });
      continue;
    }
    for (const job of fresh) ATS_LIVE.add(job.url);
    const okBoards = new Set(res.ok.map((t) => String(t).toLowerCase()));
    // لوحة نجحت اليوم: نعرف إعلاناتها بالرمز، أو باسم الشركة لما الرابط على نطاق الشركة نفسها
    // (HelloFresh مثلاً: careers.hellofresh.com/global/en/job/8497670?gh_jid=…). من غير الاسم
    // كانت إعلاناتها تُحفظ للأبد ولا تُحدَّث ولا تُنظَّف، فتفقد وصفها وتتحول لأشباح.
    const nameOf = (t) => {
      const b = (BOARDS[src] || []).find((x) => String(x.t).toLowerCase() === String(t).toLowerCase());
      return b ? String(b.n).trim().toLowerCase() : '';
    };
    const okNames = new Set(res.ok.map((t) => nameOf(t)).filter(Boolean));
    const norm = (u) => String(u || '').split('#')[0].replace(/\/$/, '').toLowerCase();
    const freshUrls = new Set(fresh.map((j) => norm(j.url)));
    const stale = kept.filter((j) => {
      const tk = tokenOf(src, j.url).toLowerCase();
      if (tk) return !okBoards.has(tk); // لوحة فشلت أو رابط غير معروف: يبقى
      const nm = String(j.c || '').trim().toLowerCase();
      if (nm && okNames.has(nm)) return !freshUrls.has(norm(j.url)); // اللوحة سُحبت والإعلان مش فيها = صاحبه شاله
      return true;
    });
    const seenUrl = new Set();
    const seenName = new Set();
    const merged = [];
    for (const job of [...fresh, ...stale]) {
      const u = job.url.split('#')[0].replace(/\/$/, '').toLowerCase();
      const nk = `${(job.t || '').toLowerCase()}|${(job.c || '').toLowerCase()}|${(job.loc || '').toLowerCase()}`;
      if (seenUrl.has(u)) continue;
      if (job.c && seenName.has(nk)) continue;
      seenUrl.add(u);
      if (job.c) seenName.add(nk);
      merged.push(job);
    }
    collected.set(src, merged);
    status.push({
      src,
      ok: true,
      count: merged.length,
      boards: res.ok.length,
      note: res.failed.length ? `${res.ok.length} لوحة سُحبت اليوم، ${res.failed.length} تعذّرت` : `${res.ok.length} لوحة سُحبت اليوم`,
    });
  }

  for (const source of SOURCES.filter((x) => !(ARAB_ONLY && x.key === 'adzuna'))) {
    const fallback = baseBySource.get(source.key) || [];
    try {
      const raw = await source.fn();
      const jobs = raw.map((row) => normalize(row, source.key)).filter(Boolean).slice(0, source.cap);
      if (!jobs.length) throw new Error('لم يرجع أي إعلان');
      if (source.key === 'jooble') {
        // يوم سيئ لجووبل (طلبات مرفوضة أو مخنوقة) لا يُنقص الموقع: نُكمل بإعلانات التشغيل السابق التي
        // لا تزال أصغر من 150 يوماً، الأحدث أولاً، حتى نصل إلى عدد التشغيل السابق بعد إزالة التكرار.
        // روابط جووبل تتغيّر في كل طلب، فالمطابقة بنفس مفتاح الدمج: العنوان|الشركة|الموقع، لا بالرابط.
        const keyOf = (j) => (j.c ? `${(j.t || '').toLowerCase()}|${(j.c || '').toLowerCase()}|${(j.loc || '').toLowerCase()}` : `url:${j.url}`);
        const have = new Set(jobs.map(keyOf));
        const target = fallback.length; // التشغيل السابق، محفوظ بعد إزالة التكرار
        const missing = target - have.size;
        if (missing > 0) {
          const topUp = [];
          for (const j of [...fallback].sort((x, y) => String(y.posted || '').localeCompare(String(x.posted || '')))) {
            if (topUp.length >= missing) break;
            const k = keyOf(j);
            if (have.has(k) || ageDays(j.posted) > CARRY_MAX_AGE_DAYS) continue;
            have.add(k);
            topUp.push(j);
          }
          jobs.push(...topUp);
          console.error(`jooble: ${jobs.length - topUp.length} جديد + ${topUp.length} منقول من التشغيل السابق (الهدف ${target})`);
        }
      }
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
  let jobs = [];
  for (const [src, list] of collected) {
    for (const job of list) {
      if (!job || !job.url) continue;
      const urlKey = job.url.split('#')[0].replace(/\/$/, '').toLowerCase();
      const nameKey = `${(job.t || '').toLowerCase()}|${(job.c || '').toLowerCase()}|${(job.loc || '').toLowerCase()}`;
      if (seenUrl.has(urlKey)) continue;
      if (job.c && seenName.has(nameKey)) continue;
      seenUrl.add(urlKey);
      if (job.c) seenName.add(nameKey);
      if (ARAB_ONLY && !(job.m || []).some((cc) => ARAB_CC.has(cc))) continue;
      jobs.push({ ...job, src });
    }
  }

  const atsStats = await enrichCarried(jobs);

  // إعلانات منقولة من التشغيل السابق ولا وصف كاملاً لها: تُصنَّف مما خُزّن لها فقط.
  for (const job of jobs) {
    if (job.vs) continue;
    const v = visaOf({ t: job.t, loc: job.loc, r: job.r, snip: job.snip, reqs: job.reqs });
    job.vs = v.status;
    if (v.phrase) job.vp = v.phrase.slice(0, 60);
  }
  console.error('أطول وصف أعاده كل مصدر (حرف):', JSON.stringify(Object.fromEntries(DESC_LEN)));
  for (const [src, st] of Object.entries(atsStats)) {
    const b = { sponsored: 0, relocation: 0, remote: 0, unstated: 0 };
    for (const j of jobs) if (j.src === src) b[j.vs] += 1;
    console.error(`ats ${src}: ${JSON.stringify({ ...st, buckets: b })}`);
  }

  /* ---------------------------------------------------------- حذف المنتهي
     لا يُحذف إعلان إلا بدليل من حقول المصدر نفسه:
     1) لوحة الشركة (greenhouse/smartrecruiters/ashby/lever/workable) رجعت 404 أو اختفى الإعلان
        من اللوحة = صاحب العمل حذفه = منتهٍ، يُحذف مهما كان عمره.
     2) إعلان لوحة شركة لم نتأكد اليوم أنه ما زال منشوراً (فشل الطلب أو حُجب) وعمره أكثر من
        STALE_UNVERIFIED_DAYS (60 يوماً) = لا دليل أنه مفتوح، يُحذف.
     3) أي إعلان لوحة شركة عمره أكثر من CARRY_MAX_AGE_DAYS (150 يوماً) يُحذف حتى لو تأكد.
     4) إعلان أعاد المصدر له تاريخ انتهاء صريح (exp) وانتهى، أو آخر موعد (dl) وقع = يُحذف.
     ما أعاده مصدر سحب اليوم يبقى مفتوحاً ما لم ينقضِ تاريخ انتهاء صريح. */
  const STALE_UNVERIFIED_DAYS = Math.max(7, Number(process.env.STALE_DAYS) || 60);
  // إعلان مصدر تجميع لا يمكن تأكيده على لوحة الشركة نفسها: يبقى 90 يوماً كحد أقصى.
  const AGG_MAX_AGE_DAYS = Math.max(7, Number(process.env.AGG_DAYS) || 90);
  // مصدر لوحة يُعتبر «مُختبَراً كاملاً» فقط إذا لم يتعثّر في هذا التشغيل: لا حجب ولا فشل ولا تخطٍّ.
  // إذا تعثّر (429/403 أو نفد وقت الفحص) لا نحذف منه بالعمر القصير، لأن الغياب ليس دليلاً.
  const fullyChecked = new Set(Object.entries(atsStats)
    .filter(([, st]) => !st.blocked && !st.failed && !st.skipped)
    .map(([src]) => src));
  const todayIso = new Date().toISOString().slice(0, 10);
  const pruned = { before: jobs.length, gone: 0, expired: 0, stale: 0, old: 0, mislabelled: 0, mislabelledBy: {}, dropped: 0 };
  jobs = jobs.filter((job) => {
    if (CARRY_SOURCES.includes(job.src)) {
      const age = ageDays(job.posted);
      if (ATS_GONE.has(job.url)) { pruned.gone += 1; return false; }
      if (ATS_LIVE.has(job.url)) return true; // مؤكد منشور على لوحة الشركة: يبقى مهما كان عمره
      if (age > CARRY_MAX_AGE_DAYS) { pruned.stale += 1; return false; }
      if (fullyChecked.has(job.src) && age > STALE_UNVERIFIED_DAYS) { pruned.stale += 1; return false; }
    } else {
      // مصدر تجميع: لا يوجد ما يؤكد الإعلان على لوحة الشركة، فلا يبقى أكثر من 90 يوماً
      if (ageDays(job.posted) > AGG_MAX_AGE_DAYS) { pruned.old += 1; return false; }
      if (mislabelled(job)) {
        pruned.mislabelled += 1;
        const cc = (job.m || ['?'])[0];
        pruned.mislabelledBy[cc] = (pruned.mislabelledBy[cc] || 0) + 1;
        return false;
      }
    }
    if (job.exp && job.exp < todayIso) { pruned.expired += 1; return false; }
    if (job.dl && job.dl < todayIso) { pruned.expired += 1; return false; }
    return true;
  });
  pruned.dropped = pruned.before - jobs.length;
  console.error(`الحذف: ${pruned.dropped} من ${pruned.before} (منتهي ${pruned.expired}، محذوف من اللوحة ${pruned.gone}، قديم بلا تأكيد ${pruned.stale}، قديم من مصدر تجميع ${pruned.old}، دولة مخالفة لنص الإعلان ${pruned.mislabelled})`);
  for (const s of status) {
    const after = jobs.filter((j) => j.src === s.src).length;
    s.after = after;
    s.dropped = Math.max(0, (s.count || 0) - after);
  }

  jobs.sort((a, b) => String(b.posted || '').localeCompare(String(a.posted || '')) || a.t.localeCompare(b.t));
  jobs.forEach((job, i) => { job.n = i + 1; });

  await verifyJobs(jobs);

  const bySource = {};
  const byCountry = {};
  const byType = {};
  for (const job of jobs) {
    bySource[job.src] = (bySource[job.src] || 0) + 1;
    for (const cc of job.m) byCountry[cc] = (byCountry[cc] || 0) + 1;
    if (job.ct) byType[job.ct] = (byType[job.ct] || 0) + 1;
  }

  const country = { ...(base.country || {}) };
  for (const [cc, ar] of Object.entries(CC_AR)) if (!country[cc]) country[cc] = ar;
  for (const cc of Object.keys(byCountry)) if (!country[cc]) country[cc] = cc;

  const regionsRaw = base.regions && base.regions.length ? base.regions : [
    { key: 'gulf', ar: 'الخليج', ccs: ['SA', 'AE', 'QA', 'KW', 'BH', 'OM'] },
    { key: 'mena', ar: 'الشرق الأوسط وأفريقيا', ccs: ['JO', 'LB', 'IQ', 'MA', 'TN', 'DZ', 'EG', 'LY', 'IL', 'NG', 'KE', 'ZA'] },
    { key: 'europe', ar: 'أوروبا', ccs: ['GB', 'DE', 'FR', 'NL', 'ES', 'PT', 'IE', 'IT', 'PL', 'CH', 'AT', 'SE', 'DK', 'NO', 'FI', 'BE', 'TR'] },
    { key: 'asia', ar: 'آسيا', ccs: ['ID', 'MY', 'CN', 'SG', 'TH', 'VN', 'PH', 'IN', 'PK', 'BD', 'HK', 'TW', 'JP', 'KR'] },
    { key: 'northamerica', ar: 'الولايات المتحدة', ccs: ['US'] },
    { key: 'canada', ar: 'كندا', ccs: ['CA'] },
    { key: 'anz', ar: 'أستراليا ونيوزيلندا', ccs: ['AU', 'NZ'] },
    { key: 'latam', ar: 'أمريكا اللاتينية', ccs: ['MX', 'BR', 'AR', 'CL', 'CO', 'PE', 'UY', 'CR', 'DO', 'PA'] },
  ];
  // ترتيب المناطق بعدد الإعلانات الحالي، لا بترتيب ثابت يفضّل منطقة على أخرى.
  const regions = regionsRaw
    .map((r) => ({ ...r, n: jobs.filter((j) => j.m.some((cc) => r.ccs.includes(cc))).length }))
    .sort((a, b) => b.n - a.n)
    .map(({ n, ...r }) => r);

  // ---------------------------------------------------------- فصل الوصف الكامل
  // الإعلان المنقول من تشغيل سابق يوصل بدون d (لأن d بيتشال بعد ما يتحفظ في desc/).
  // قبل أي مسح، نقرا الشظايا الموجودة ونرجّع النص لمفتاحه: من غيره كان الوصف يضيع نهائياً
  // (باج حقيقي: 374 إعلاناً بلا وصف ولا مفتاح في تشغيل 1/1).
  const shardDesc = {};
  for (const ch of '0123456789abcdef') {
    try {
      Object.assign(shardDesc, JSON.parse(readFileSync(join(DESC_DIR, `${ch}.json`), 'utf8')));
    } catch { /* أول تشغيل أو شظية ناقصة */ }
  }
  const shards = {};
  let descCount = 0;
  let descRestored = 0;
  for (const job of jobs) {
    if (!job.d) {
      const k = job.k || jobKey(job.url);
      if (shardDesc[k]) { job.d = shardDesc[k]; job.k = k; descRestored += 1; }
    }
    if (!job.d) { delete job.k; continue; }
    if (!job.k) job.k = jobKey(job.url);
    const ch = job.k[0];
    (shards[ch] = shards[ch] || {})[job.k] = job.d;
    delete job.d;
    descCount += 1;
  }
  if (descRestored) console.error(`الوصف: ${descRestored} إعلاناً استُرجع نصه من الشظايا`);
  mkdirSync(DESC_DIR, { recursive: true });
  for (const ch of '0123456789abcdef') {
    // مفاتيح مرتّبة: ملف الوصف ما تتغيّرش بايتاته لمجرد اختلاف ترتيب الإعلانات،
    // فما يتضخّمش تاريخ المستودع بمئات الميجابايت كل شهر.
    const part = shards[ch] || {};
    const ordered = {};
    for (const k of Object.keys(part).sort()) ordered[k] = part[k];
    writeFileSync(join(DESC_DIR, `${ch}.json`), JSON.stringify(ordered));
  }
  console.error(`الوصف: ${descCount} إعلاناً في ${Object.keys(shards).length} ملف من desc/`);

  const out = {
    generatedAt: new Date().toISOString(),
    total: jobs.length,
    country,
    regions,
    labels: LABELS,
    stats: { total: jobs.length, bySource, byCountry, byType, countries: Object.keys(byCountry).length, remote: jobs.filter((j) => j.r).length },
    pruned: {
      rule: 'gone: company board returned 404 or the posting left the board. stale: carried board posting not confirmed live today and older than 60 days, or older than 150 days. old: aggregator posting older than 90 days with no way to confirm it on the company board. mislabelled: aggregator posting with a single country label whose own text contradicts it, either a dollar hourly or weekly wage in a country that does not pay that way (US, CA, AU, NZ, SG, HK and dollarised economies excluded) or one exclusive US marker (401k, SSN, E-Verify, CDL-A, USPS) or two or more US markers (W-2, US work authorisation). expired: source gave an expiry date that passed, or a stated deadline that passed. A posting confirmed live on the company board is kept at any age.',
      ...pruned,
    },
    descriptions: { dir: 'desc/', shard: 'first hex character of job.k', key: 'job.k', count: descCount },
    coverage: COVERAGE,
    sources: status,
    jobs,
  };

  // توسيع خريطة المكان: الإعلان اللي مكانه مدينة معروفة أو «عن بُعد من أي مكان»
  // بياخد دولته بدل ما يفضل من غير دولة. الطبقة المشتقة بس (m و tg و stats).
  try { applyPlaceMap(out); } catch (err) { console.error(`تعذّر توسيع خريطة المكان: ${err.message}`); }

  writeFileSync(OUT, `${JSON.stringify(out)}\n`);

  // فهرس التحميل السريع: idx.json + c/<CC>.json، عشان الصفحة تفتح بإعلانات بلد الزائر بس
  // بدل ما تستنى الملف الكامل. لو فشل، الصفحة بترجع لـ data.json زي الأول.
  try {
    console.error(buildIndex(ROOT));
  } catch (err) {
    // الفهرس ما ينفعش يبقى قديم والبيانات جديدة: نشيله، والصفحة ترجع لـ data.json كامل.
    console.error(`تعذّر بناء الفهرس: ${err.message}`);
    try {
      rmSync(join(ROOT, 'idx.json'), { force: true });
      rmSync(join(ROOT, 'c'), { recursive: true, force: true });
    } catch (e) { console.error(`تعذّر حذف الفهرس: ${e.message}`); }
  }

  // داخل GitHub Actions فقط: جهّز ملفات الوصف للالتزام. خطوة الحفظ في refresh.yml تعمل git add data.json
  // ثم git commit، فتدخل معها كل الملفات المُجهّزة. (تعديل refresh.yml نفسه يحتاج رمزاً بصلاحية workflow.)
  if (process.env.GITHUB_ACTIONS) {
    try {
      execSync('git add -A -- desc idx.json c', { stdio: 'inherit', cwd: ROOT });
    } catch (err) {
      console.error(`تعذّر تجهيز desc/ للالتزام: ${err.message}`);
    }
  }
  // بناء خلاصات RSS من data.json وتجهيزها للالتزام في نفس الخطوة.
  // (بدل تعديل refresh.yml نفسه، لأن رمز النشر ما عندوش صلاحية workflow.)
  try {
    await import('./build-feeds.mjs');
    if (process.env.GITHUB_ACTIONS) {
      execSync('git add -A -- feeds', { stdio: 'inherit', cwd: ROOT });
    }
  } catch (err) {
    console.error(`تعذّر بناء الفيدز: ${err.message}`);
  }

  // بناء فهرس التحميل (idx.json · a/ · first.json · all.json · c/ · d/) من نفس data.json
  // وتجهيزه للالتزام في نفس الخطوة — عشان كل الملفات تطلع بنفس الرقم ومفيش فهرس قديم.
  try {
    const { buildIndex } = await import('./build-index.mjs');
    const built = buildIndex();
    console.log(built.summary || built);
    /* data.json بيتكتب قبل إزالة التكرار، فبنصحّح رقمه لرقم الفهرس النهائي
       عشان كل الملفات تقول نفس الرقم. */
    try {
      const dj = JSON.parse(readFileSync(join(ROOT, 'data.json'), 'utf8'));
      if (built && typeof built.total === 'number') {
        dj.total = built.total;
        if (dj.stats) dj.stats.total = built.total;
        writeFileSync(join(ROOT, 'data.json'), JSON.stringify(dj));
      }
    } catch (e) { console.error(`تعذّر تصحيح رقم data.json: ${e.message}`); }
    if (process.env.GITHUB_ACTIONS) {
      execSync('git add -A -- idx.json first.json all.json a c d', { stdio: 'inherit', cwd: ROOT });
    }
  } catch (err) {
    console.error(`تعذّر بناء الفهرس: ${err.message}`);
  }

  console.error(`تم: ${jobs.length} إعلان من ${Object.keys(bySource).length} مصدراً`);

  const failed = status.filter((s) => !s.ok);
  if (failed.length === status.length) process.exit(1);
}

main().catch((err) => {
  console.error('فشل البناء:', err);
  process.exit(1);
});
