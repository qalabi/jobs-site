/* تصنيف الأهلية الدولية، يُحسب وقت العرض من نص الإعلان نفسه ولا يُكتب في data.json.
   sponsored: النص يذكر صراحة رعاية تأشيرة أو تصريح عمل أو دعم انتقال.
   remote:    الوظيفة عن بُعد والإعلان يقول إنها مفتوحة من أي مكان، ولا قيد على الإقامة.
   unstated:  أي شيء آخر. غياب الذكر لا يُعدّ رعاية ولا رفضاً.
   يُرجع { status, phrase } و phrase هي العبارة المطابقة كما وردت في الإعلان. */
(function () {
  const POS = [
    /\bvisa\s+(sponsorship|support|assistance|provided|available|offered|relocation)\b/i,
    /\b(sponsor(?:s|ing|ed)?|provid(?:e|es|ing|ed)|offer(?:s|ing|ed)?|support(?:s|ing)?)\s+(?:a\s+|your\s+|work\s+|employment\s+)?(?:visas?|work\s+permits?|work\s+authori[sz]ation)\b/i,
    /\b(?:work\s+permits?|work\s+visas?)\s+(?:sponsorship|support|assistance|provided|sponsored|available|included)\b/i,
    /\b(?:sponsorship|visa)\s+(?:is\s+)?(?:available|provided|offered|included|possible)\b/i,
    /\bvisa\s+and\s+relocation\b|\brelocation\s+and\s+visa\b/i,
    /\brelocation\s+(?:assistance|support|package|bonus|allowance|stipend|budget|benefits?|help|services?|costs?\s+covered)\b/i,
    /\brelocation\s*:\s*[$€£]?\s*\d/i,
    /\b(?:relocation|relocating)\s+(?:is\s+)?(?:provided|offered|available|paid|covered|supported)\b/i,
    /\b(?:we\s+)?(?:will\s+)?(?:help|assist|support)s?\s+(?:you\s+)?(?:with\s+)?(?:your\s+)?(?:visa|relocation|relocating)\b/i,
    /\bvisum(?:sunterstützung|\s*sponsoring)?\b.{0,20}\b(?:übernehmen|unterstützen|bieten)\b|\b(?:umzugs|relocation)(?:hilfe|unterstützung|paket)\b|\bvisa-?unterstützung\b/i,
    /\b(?:parrainage|sponsoring)\s+(?:de\s+)?(?:visa|permis)\b|\baide\s+(?:à|a)\s+la\s+(?:relocalisation|mobilité)\b|\bprise\s+en\s+charge\s+(?:du|de\s+la)\s+(?:visa|relocalisation|mobilité)\b/i,
    /\b(?:patrocinio|apoyo|asistencia|ayuda)\s+(?:de|con|para|en)\s+(?:la\s+)?(?:visa|reubicaci[oó]n|relocalizaci[oó]n)\b|\bvisa\s+de\s+trabajo\s+patrocinada\b|\bapoyo\s+de\s+reubicaci[oó]n\b/i,
    /(?:كفالة|رعاية|توفير|استخراج)\s+(?:ال)?(?:تأشيرة|فيزا|إقامة|اقامة|تصريح\s+(?:ال)?عمل)|دعم\s+(?:ال)?(?:انتقال|سفر)|مساعدة\s+(?:في\s+)?(?:ال)?(?:تأشيرة|انتقال)|بدل\s+(?:ال)?(?:انتقال|سكن\s+للمغتربين)/,
  ];
  const NEG = /\b(?:no|not|cannot|can'?t|unable|without|never|don'?t|doesn'?t|do\s+not|does\s+not|won'?t|will\s+not|unfortunately|nicht|kein|keine|sin|sans|pas\s+de)\b|لا\s|بدون|غير\s|\bnot\s+(?:able|offer|provide)/i;
  /* قيود على المقيمين تُسقط وصف «مفتوحة من أي مكان». */
  const RESTRICT = /\bonly\b|(?:must|should|need\s+to)\s+(?:be\s+)?(?:located|based|reside|live|resident|legally|authori[sz]ed|eligible|have|hold|possess)|(?:work\s+permit|right\s+to\s+work|authori[sz]ed\s+to\s+work|eligible\s+to\s+work|legally\s+(?:able|entitled))\b|\b(?:citizens?|residents?)\s+(?:of|only)\b|\bin\s+possession\s+of\b|\bcurrently\s+(?:reside|live|based)\b|\bhybrid\b|\bon-?site\b|لا\s+يقبل|المقيمين\s+في/i;
  const TITLE_REGION = /\b(?:LATAM|EMEA|APAC|ANZ|DACH|NA|US|USA|U\.S\.|UK|EU|EST|PST|CET|Europe|European|Germany|German|French|France|Spanish|Spain|Italian|Portuguese|Brazil|Canada|Canadian|North America|Americas?|Japan|Japanese|India|Australia|Asia|Africa|Middle East|Nordics?|Benelux|East|West|North|South)\b/;
  const ANYWHERE = /\b(?:work|working|apply|hiring|open\s+to\s+(?:candidates|applicants)|candidates|applicants)\b[^.]{0,40}\b(?:from\s+anywhere\s+in\s+the\s+world|anywhere\s+in\s+the\s+world|world[\s-]?wide|from\s+any\s+country)\b|\bwork\s+from\s+anywhere\b(?!\s+in\s+(?!the\s+world))|\bfully\s+remote\s+world[\s-]?wide\b|من\s+أي\s+دولة\s+في\s+العالم/i;
  const ANYWHERE_LOC = /^\s*(?:anywhere(?:\s+in\s+the\s+world)?|world[\s-]?wide|global|remote\s*-?\s*(?:global|worldwide|anywhere))\s*$|\bremote\s*-?\s*(?:global|worldwide)\b|حول\s+العالم/i;

  function textOf(job) {
    return `${job.snip || ''} ${(job.reqs || []).join(' ')}`.replace(/\s+/g, ' ').trim();
  }
  function clip(text, start, end) {
    const a = Math.max(0, start - 30);
    const b = Math.min(text.length, end + 30);
    let t = text.slice(a, b).trim();
    if (a > 0) t = t.replace(/^\S*\s+/, '');
    if (b < text.length) t = t.replace(/\s+\S*$/, '');
    return (a > 0 ? '…' : '') + t + (b < text.length ? '…' : '');
  }
  function sponsored(text) {
    for (const re of POS) {
      const g = new RegExp(re.source, re.flags + 'g');
      let m;
      while ((m = g.exec(text))) {
        const before = text.slice(Math.max(0, m.index - 45), m.index);
        const after = text.slice(m.index + m[0].length, m.index + m[0].length + 25);
        if (NEG.test(before) || /^\s*(?:is\s+)?(?:not|n't)\b|^[^.]{0,12}\bnot\b/i.test(after)) continue;
        return { phrase: clip(text, m.index, m.index + m[0].length), exact: m[0].trim() };
      }
    }
    return null;
  }
  function openFromAnywhere(job, text) {
    if (!job.r) return null;
    const loc = String(job.loc || '');
    if (/\bonly\b|,|;/i.test(loc)) return null;                 // موقع مقيّد أو متعدد
    if (RESTRICT.test(text)) return null;
    if (TITLE_REGION.test(job.t || '')) return null;           // العنوان نفسه يحدد منطقة
    let m = ANYWHERE_LOC.exec(loc);
    if (m) return { phrase: loc.trim(), exact: m[0] };
    m = ANYWHERE.exec(text);
    if (m && !NEG.test(text.slice(Math.max(0, m.index - 25), m.index)) && !/^\s+in\s+(?!the\s+world)/i.test(text.slice(m.index + m[0].length, m.index + m[0].length + 8))) return { phrase: clip(text, m.index, m.index + m[0].length), exact: m[0] };
    return null;
  }
  const CACHE = new Map();
  function visaOf(job) {
    const key = job.url || job;
    if (CACHE.has(key)) return CACHE.get(key);
    const text = textOf(job);
    let out = { status: 'unstated', phrase: '' };
    const s = sponsored(text);
    if (s) out = { status: 'sponsored', phrase: s.phrase };
    else {
      const r = openFromAnywhere(job, text);
      if (r) out = { status: 'remote', phrase: r.phrase };
    }
    CACHE.set(key, out);
    return out;
  }
  const api = { visaOf, textOf };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else window.VISA = api;
})();
