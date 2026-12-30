/* توسيع خريطة المكان — المنطق المشترك بين refresh.mjs وremap-countries.mjs.
   بيعدّل الطبقة المشتقة بس: m (الدول) و tg (وسوم نوع العمل).
   المشكلة: ١٠٦ نص موقع مختلف ما اتقريش، فـ١٠٠٧ إعلان طلعوا من غير دولة خالص
   (٦٥٦ منهم مدينة معروفة أو نوع عمل، و٣٢٠ عن بُعد من أي مكان، و٣١ من غير موقع).
   السكربت ده بيصلّح الطبقة المشتقة بس: m (الدول) و tg (وسوم نوع العمل).
   ما بيلمسش عنوان ولا وصف ولا شركة ولا مصدر ولا أي محتوى إعلان.
   شغّله بعد أي refresh؛ وهو idempotent (تشغيله مرتين بنفس النتيجة). */

/* كود وهمي للإعلانات المفتوحة من أي مكان: مش رمز ISO، ومش بيتحسب دولة. */
export const ANYWHERE = 'ZZ';

/* أسماء مدن زي ما المصادر بتكتبها بالحرف (بالأكسانت الأصلي). */
const CITY = {
  // ألمانيا
  'münchen': 'DE', 'muenchen': 'DE', 'nuremberg': 'DE', 'nürnberg': 'DE', 'leipzig': 'DE',
  'worms': 'DE', 'bonn': 'DE', 'augsburg': 'DE', 'ratingen': 'DE', 'eggenfelden': 'DE',
  'duisburg': 'DE', 'hoyerswerda': 'DE', 'bielefeld': 'DE', 'salzwedel': 'DE', 'detmold': 'DE',
  'bad friedrichshall': 'DE', 'wangen im allgäu': 'DE', 'stralsund': 'DE', 'kassel': 'DE',
  'aichach': 'DE', 'bayreuth': 'DE', 'mölln': 'DE', 'deutschlandweit': 'DE',
  // سويسرا
  'zürich': 'CH', 'zurich': 'CH', 'bern': 'CH', 'zug': 'CH', 'mägenwil': 'CH',
  'altendorf': 'CH', 'thun': 'CH', 'rotkreuz': 'CH', 'stans': 'CH', 'jona': 'CH',
  'rüthi': 'CH', 'frauenfeld': 'CH', 'st. gallen': 'CH', 'nyon': 'CH', 'basel': 'CH',
  // هولندا وبلجيكا
  'delft': 'NL', "'s-hertogenbosch": 'NL', 'assendelft': 'NL', 'heerhugowaard': 'NL',
  'assen': 'NL', 'zwolle': 'NL', 'den haag': 'NL', 'breda': 'NL', 'deventer': 'NL',
  'leiden': 'NL', 'gorinchem': 'NL', 'beverwijk': 'NL', 'waalwijk': 'NL', 'sliedrecht': 'NL',
  'oude meer': 'NL', 'almelo': 'NL', 'rijssen': 'NL', 'ypenburg': 'NL', 'reeuwijk': 'NL',
  'brussel': 'BE', 'brussels': 'BE',
  // فرنسا
  'schiltigheim': 'FR', 'bordeaux': 'FR', 'lille': 'FR', 'wissous': 'FR', 'nice': 'FR',
  'levallois-perret': 'FR', 'lannion': 'FR', 'bastia': 'FR',
  // أمريكا وبريطانيا والبرازيل وقيرغيزستان
  'cupertino': 'US', 'memphis': 'US', 'cleveland': 'US', 'montgomery': 'US',
  'lancaster': 'US', 'timberville': 'US',
  'reading': 'GB', 'staines': 'GB', 'stoke poges': 'GB', 'oxford': 'GB',
  'sao jose dos campos': 'BR', 'kyrgyzstan': 'KG',
};

/* نص معناه «من أي مكان» — مش دولة. */
const ANYWHERE_RE = /(anywhere|worldwide|world[- ]?wide|distributed|remote|global|any location|home ?based)/i;

/* مناطق بتتفتح لأكتر من دولة (نفس فكرة REGION_WORDS في refresh.mjs). */
const APAC = ['ID', 'MY', 'CN', 'SG', 'TH', 'VN', 'PH', 'IN', 'PK', 'BD', 'HK', 'TW', 'JP', 'KR', 'LK', 'NP', 'KH', 'MM', 'LA', 'MN', 'BN', 'AU', 'NZ'];
const EUROPE = ['GB', 'DE', 'FR', 'NL', 'ES', 'PT', 'IE', 'IT', 'PL', 'CH', 'AT', 'SE', 'DK', 'NO', 'FI', 'BE', 'CZ', 'RO', 'HU', 'GR', 'TR', 'UA', 'EE', 'LT', 'LV', 'BG', 'RS', 'HR', 'SI', 'SK', 'IS', 'LU', 'MT', 'CY', 'MD', 'AL', 'MK', 'BA', 'ME', 'BY', 'RU', 'GE', 'AM', 'AZ'];

function classify(loc) {
  const raw = String(loc || '').toLowerCase().trim();
  const ccs = new Set();
  const tags = new Set();
  if (!raw) return { m: [], tags: ['uns'] };

  if (/\bhybrid\b/.test(raw)) tags.add('hyb');
  if (/\bin[- ]?office\b|\bonsite\b|\bon-site\b|\boffice only\b/.test(raw)) tags.add('off');
  if (/^\s*us[\s-]*only\b|\bus only\b/.test(raw)) { ccs.add('US'); tags.add('uso'); }
  if (/\bus[\s-]*remote\b|\bnyc\b/.test(raw)) { ccs.add('US'); tags.add('rem'); }
  if (/\bapac\b/.test(raw)) for (const c of APAC) ccs.add(c);

  if (/remote \(europe\)/.test(raw)) { for (const c of EUROPE) ccs.add(c); tags.add('rem'); }

  // مدن معروفة
  for (const [city, cc] of Object.entries(CITY)) {
    if (raw === city || raw.startsWith(city + ',') || raw.startsWith(city + ' ')) { ccs.add(cc); break; }
  }

  // «من أي مكان» بياخد الأولوية على المدينة: الإعلان مفتوح للكل
  if (ANYWHERE_RE.test(raw) && !ccs.size) {
    tags.add('rem');
    return { m: [ANYWHERE], tags: [...tags] };
  }

  if (!ccs.size) {
    // نوع عمل بس (Hybrid / In-Office) أو نص مش مكان (توقيت، اسم شركة) → غير محدد
    tags.add('uns');
    return { m: [], tags: [...tags] };
  }
  return { m: [...ccs], tags: [...tags] };
}

export function applyPlaceMap(d) {
  let fixed = 0, anywhere = 0, uns = 0, tagged = 0;
  for (const j of d.jobs) {
    const had = (j.m || []).length > 0;
    const before = JSON.stringify(j.m || []);
    const { m, tags } = classify(j.loc);
    if (!had) {
      if (m.length) { j.m = m; fixed++; if (m[0] === ANYWHERE) anywhere++; else if (m.length) fixed += 0; }
      else uns++;
    } else {
      // الإعلان له دولة أصلًا: نضيف وسوم نوع العمل بس، وما نكتبش «غير محدد» على حد عنده دولة
      const mode = tags.filter((t) => t !== 'uns');
      if (mode.length) { j.tg = mode; tagged++; } else delete j.tg;
      continue;
    }
    if (tags.length) j.tg = tags; else delete j.tg;
    if (JSON.stringify(j.m || []) === before && !had && !(j.m || []).length) { /* سايب زي ما هو */ }
  }

  // إعادة حساب الأعداد من الإعلانات نفسها
  const byCountry = {};
  let withCountry = 0, remoteAnywhere = 0, unspecified = 0;
  for (const j of d.jobs) {
    const m = (j.m || []).filter((c) => c !== ANYWHERE);
    if (m.includes(ANYWHERE)) { /* مش هيتحصل */ }
    if ((j.m || []).includes(ANYWHERE)) { remoteAnywhere++; continue; }
    if (!m.length) { unspecified++; continue; }
    withCountry++;
    for (const cc of m) byCountry[cc] = (byCountry[cc] || 0) + 1;
  }

  d.stats = {
    ...d.stats,
    total: d.jobs.length,
    byCountry,
    withCountry,
    remoteAnywhere,
    unspecified,
    countries: Object.keys(byCountry).length,
    countryAppearances: Object.values(byCountry).reduce((a, b) => a + b, 0),
  };

  return ({
    total: d.jobs.length, withCountry, remoteAnywhere, unspecified,
    sum: withCountry + remoteAnywhere + unspecified,
    countries: Object.keys(byCountry).length,
    countryAppearances: d.stats.countryAppearances,
    filledFromEmpty: fixed, tagged,
  });

}
