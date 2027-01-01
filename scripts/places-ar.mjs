/**
 * places-ar.mjs — أسماء الأماكن بالعربي.
 *
 * المكان في الإعلانات بييجي نص إنجليزي حر («Milan, Lombardy, it» · «US - Miami» ·
 * «Home based - EMEA»)، وعرضه كما هو على صفحة عربية بيكسر قاعدة «كل حاجة عربي إلا
 * أسماء الأعلام». هنا ترجمة الأماكن مرة واحدة، و`locAr` بتركّب منها مكان مقروء.
 *
 * مكان مش معروف = null، والبوابة (verify-job-pages) بتفشل عليه — مش بنخمّن.
 */
const C = {
  // مدن
  'new york': 'نيويورك', 'new york city': 'نيويورك', 'ny (hq)': 'نيويورك', 'ny': 'نيويورك',
  'san francisco': 'سان فرانسيسكو', 'los angeles': 'لوس أنجلوس', 'menlo park': 'مينلو بارك',
  'palo alto': 'بالو ألتو', 'bellevue': 'بلفيو', 'chicago': 'شيكاغو', 'denver': 'دنفر',
  'miami': 'ميامي', 'washington': 'واشنطن العاصمة', 'd.c.': 'واشنطن العاصمة', 'fairfield': 'فيرفيلد',
  'aurora': 'أورورا', 'lake zurich': 'ليك زوري', 'pasadena': 'باسادينا',
  'london': 'لندن', 'manchester': 'مانشستر', 'leeds': 'ليدز',
  'milan': 'ميلانو', 'milano': 'ميلانو', 'rome': 'روما',
  'paris': 'باريس', 'riga': 'ريغا', 'warsaw': 'وارسو',
  'toronto': 'تورونتو', 'calgary': 'كالغاري', 'mississauga': 'ميسيساغا',
  'jakarta': 'جاكرتا', 'makassar': 'ماكاسار', 'hanoi': 'هانوي',
  'dubai': 'دبي', 'abu dhabi': 'أبوظبي', 'sharjah': 'الشارقة',
  'melbourne': 'ملبورن', 'sydney': 'سيدني',
  // دول
  'united states': 'الولايات المتحدة', 'us': 'الولايات المتحدة', 'usa': 'الولايات المتحدة',
  'uk': 'المملكة المتحدة', 'united kingdom': 'المملكة المتحدة',
  'canada': 'كندا', 'italy': 'إيطاليا', 'united arab emirates': 'الإمارات العربية المتحدة',
  'latvia': 'لاتفيا', 'poland': 'بولندا', 'france': 'فرنسا', 'estonia': 'إستونيا',
  'singapore': 'سنغافورة', 'indonesia': 'إندونيسيا', 'vietnam': 'فيتنام',
  // ولايات ومناطق إدارية
  'california': 'كاليفورنيا', 'ca': 'كاليفورنيا', 'illinois': 'إلينوي', 'il': 'إلينوي',
  'washington state': 'واشنطن', 'wa': 'واشنطن', 'new jersey': 'نيوجيرسي', 'nj': 'نيوجيرسي',
  'florida': 'فلوريدا', 'fl': 'فلوريدا', 'colorado': 'كولورادو', 'co': 'كولورادو',
  'ontario': 'أونتاريو', 'on': 'أونتاريو', 'alberta': 'ألبرتا',
  'lombardy': 'لومباردي', 'south sulawesi': 'جنوب سولاويسي',
  'id': 'إندونيسيا', 'it': 'إيطاليا', 'vn': 'فيتنام',
  // مناطق
  'europe': 'أوروبا', 'north america': 'أمريكا الشمالية',
  'emea': 'أوروبا والشرق الأوسط وأفريقيا', 'apac': 'آسيا والمحيط الهادئ',
  'americas': 'الأمريكتان', 'worldwide': 'أي مكان',
  // صيغ العمل
  'remote': 'عن بُعد', 'hybrid': 'مزيج بين المكتب والمنزل', 'distributed': 'فريق موزّع',
};
const CITY = new Set(['new york', 'new york city', 'ny (hq)', 'san francisco', 'los angeles', 'menlo park',
  'palo alto', 'bellevue', 'chicago', 'denver', 'miami', 'washington', 'd.c.', 'fairfield', 'aurora',
  'lake zurich', 'pasadena', 'london', 'manchester', 'leeds', 'milan', 'milano', 'rome', 'paris', 'riga',
  'warsaw', 'toronto', 'calgary', 'mississauga', 'jakarta', 'makassar', 'hanoi', 'dubai', 'abu dhabi',
  'sharjah', 'melbourne', 'sydney']);
const COUNTRY = new Set(['united states', 'us', 'usa', 'uk', 'united kingdom', 'canada', 'italy',
  'united arab emirates', 'latvia', 'poland', 'france', 'estonia', 'singapore', 'indonesia', 'vietnam',
  'id', 'it', 'vn']);
const REMOTE = new Set(['remote', 'hybrid', 'distributed']);

const norm = (s) => String(s).trim().toLowerCase().replace(/\.+$/, '').replace(/\s+/g, ' ');

function piece(p) {
  const k = norm(p);
  if (C[k]) return { ar: C[k], kind: CITY.has(k) ? 'city' : COUNTRY.has(k) ? 'country' : REMOTE.has(k) ? 'remote' : 'region' };
  return null;
}

/** مكان الإعلان بالعربي، أو null لو فيه جزء مش معروف. */
export function locAr(loc) {
  const raw = String(loc || '').trim().replace(/^(remote|home based|homebased)\s+(?!-)/gi, 'Remote - ');
  if (!raw) return 'غير محدد في الإعلان';
  const groups = raw.split(/[;·]/).map((s) => s.trim()).filter(Boolean);
  const cities = [], countries = [], regions = [], remotes = [];
  let unknown = null;
  for (const g of groups) {
    const dash = g.split(/\s+-\s+|\s*–\s*/).map((s) => s.trim()).filter(Boolean);
    const parts = dash.length > 1 ? dash : g.split(',').map((s) => s.trim()).filter(Boolean);
    for (const p of parts) {
      const x = piece(p);
      if (!x) { unknown = p; continue; }
      const bucket = x.remote || x.kind === 'remote' ? remotes : x.kind === 'city' ? cities : x.kind === 'country' ? countries : regions;
      if (!bucket.includes(x.ar)) bucket.push(x.ar);
    }
  }
  if (unknown && !cities.length && !countries.length && !regions.length) return null;
  const uniq = (a) => [...new Set(a)];
  const cs = uniq(cities), co = uniq(countries), re = uniq(regions), rm = uniq(remotes);
  if (rm.length && cs.length === 1 && !co.length) return `عن بُعد من ${cs[0]}`;
  if (rm.length && !cs.length) {
    const place = co[0] || re[0] || '';
    return place ? `${rm[0]} من ${place}` : rm[0];
  }
  if (cs.length === 1 && co.length <= 1 && !rm.length) return co.length ? `${cs[0]}، ${co[0]}` : cs[0];
  const all = uniq([...cs, ...co, ...re, ...rm]);
  if (all.length > 3) return `عدة مواقع: ${all.slice(0, 3).join(' · ')} وغيرها`;
  if (all.length) return all.join(' · ');
  return null;
}

/** اسم الدولة بالعربي من رمزها (ISO-2) — لخريطة الموقع والوسوم. */
export const CC_AR = {
  US: 'الولايات المتحدة', GB: 'المملكة المتحدة', CA: 'كندا', IT: 'إيطاليا', AE: 'الإمارات العربية المتحدة',
  LV: 'لاتفيا', PL: 'بولندا', FR: 'فرنسا', EE: 'إستونيا', SG: 'سنغافورة', ID: 'إندونيسيا', VN: 'فيتنام',
  DE: 'ألمانيا', NL: 'هولندا', ES: 'إسبانيا', PT: 'البرتغال', IE: 'أيرلندا', AU: 'أستراليا', NZ: 'نيوزيلندا',
  BR: 'البرازيل', MX: 'المكسيك', IN: 'الهند', JP: 'اليابان', KR: 'كوريا الجنوبية', CN: 'الصين',
  SA: 'السعودية', EG: 'مصر', MA: 'المغرب', TN: 'تونس', DZ: 'الجزائر', JO: 'الأردن', KW: 'الكويت',
  QA: 'قطر', BH: 'البحرين', OM: 'عُمان', LB: 'لبنان', TR: 'تركيا', ZA: 'جنوب أفريقيا', NG: 'نيجيريا',
  KE: 'كينيا', CH: 'سويسرا', AT: 'النمسا', SE: 'السويد', DK: 'الدنمارك', NO: 'النرويج', FI: 'فنلندا',
  BE: 'بلجيكا', CZ: 'التشيك', RO: 'رومانيا', GR: 'اليونان', HU: 'المجر', UA: 'أوكرانيا', IL: 'إسرائيل',
};
