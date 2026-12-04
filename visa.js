/* تصنيف الأهلية الدولية، يُحسب وقت العرض من نص الإعلان نفسه ولا يُكتب في data.json.
   sponsored:  النص يذكر صراحة رعاية تأشيرة أو تصريح عمل.
   relocation: دعم انتقال فقط، بلا كلمة عن التأشيرة.
   remote:    الوظيفة عن بُعد والإعلان يقول إنها مفتوحة من أي مكان، ولا قيد على الإقامة.
   unstated:  أي شيء آخر. غياب الذكر لا يُعدّ رعاية ولا رفضاً.
   يُرجع { status, phrase } و phrase هي العبارة المطابقة كما وردت في الإعلان. */
(function () {
  /* تأشيرة أو كفالة مذكورة فعلاً. */
  const VISA = [
    /\bvisa\s+(sponsorship|support|assistance|provided|available|offered)\b/i,
    /\b(sponsor(?:s|ing|ed)?|provid(?:e|es|ing|ed)|offer(?:s|ing|ed)?|support(?:s|ing)?)\s+(?:a\s+|your\s+|work\s+|employment\s+)?(?:visas?(?!\s+transfers?)|work\s+permits?|work\s+authori[sz]ation)\b/i,
    /\b(?:work\s+permits?|work\s+visas?)\s+(?:sponsorship|support|assistance|provided|sponsored|available|included)\b/i,
    /\b(?:sponsorship|visa)\s+(?:is\s+)?(?:available|provided|offered|included|possible)\b/i,
    /\bvisa\s+and\s+relocation\b|\brelocation\s+and\s+visa\b/i,
    /\b(?:we\s+)?(?:will\s+)?(?:help|assist|support)s?\s+(?:you\s+)?(?:with\s+)?(?:your\s+)?visa\b/i,
    /\bvisum(?:sunterstützung|\s*sponsoring)?\b.{0,20}\b(?:übernehmen|unterstützen|bieten)\b|\bvisa-?unterstützung\b/i,
    /\b(?:parrainage|sponsoring)\s+(?:de\s+)?(?:visa|permis)\b|\bprise\s+en\s+charge\s+(?:du|de\s+la)\s+visa\b/i,
    /\b(?:patrocinio|apoyo|asistencia|ayuda)\s+(?:de|con|para|en)\s+(?:la\s+)?visa\b|\bvisa\s+de\s+trabajo\s+patrocinada\b/i,
    /(?:كفالة|رعاية|توفير|استخراج)\s+(?:ال)?(?:تأشيرة|فيزا|إقامة|اقامة|تصريح\s+(?:ال)?عمل)|مساعدة\s+(?:في\s+)?(?:ال)?تأشيرة/,
  ];
  /* دعم انتقال فقط، بلا كلمة عن التأشيرة. */
  const RELO = [
    /\brelocation\s+(?:assistance|support|package|bonus|allowance|stipend|budget|benefits?|help|services?|costs?\s+covered)\b/i,
    /\brelocation\s*:\s*[$€£]?\s*\d[\d,.]*/i,
    /\b(?:relocation|relocating)\s+(?:is\s+)?(?:provided|offered|available|paid|covered|supported)\b/i,
    /\b(?:we\s+)?(?:will\s+)?(?:help|assist|support)s?\s+(?:you\s+)?(?:with\s+)?(?:your\s+)?(?:relocation|relocating)\b/i,
    /\b(?:umzugs|relocation)(?:hilfe|unterstützung|paket)\b/i,
    /\baide\s+(?:à|a)\s+la\s+(?:relocalisation|mobilité)\b|\bprise\s+en\s+charge\s+de\s+la\s+(?:relocalisation|mobilité)\b/i,
    /\b(?:apoyo|asistencia|ayuda)\s+(?:de|con|para|en)\s+(?:la\s+)?(?:reubicaci[oó]n|relocalizaci[oó]n)\b|\bapoyo\s+de\s+reubicaci[oó]n\b/i,
    /دعم\s+(?:ال)?(?:انتقال|سفر)|مساعدة\s+(?:في\s+)?(?:ال)?انتقال|بدل\s+(?:ال)?(?:انتقال|سكن\s+للمغتربين)/,
  ];
  const NEG = /\b(?:no|not|cannot|can'?t|unable|without|never|don'?t|doesn'?t|do\s+not|does\s+not|won'?t|will\s+not|unfortunately|nicht|kein|keine|sin|sans|pas\s+de)\b|لا\s|بدون|غير\s|\bnot\s+(?:able|offer|provide)/i;
  const BEFORE_REQ = /\beligib(?:le|ility)\b|\brequires?d?\b|\bmust\b|\bneeds?\b/i;
  const AFTER_NEG = /\b(?:not|no|never|cannot|unable)\b|n't\b/i;
  /* قيود على المقيمين تُسقط وصف «مفتوحة من أي مكان». */
  const RESTRICT = /(?:must|should|need\s+to)\s+(?:be\s+)?(?:located|based|reside|live|resident|legally\s+(?:able|authori[sz]ed|entitled)|authori[sz]ed\s+to\s+work|eligible\s+to\s+work)|(?:work\s+permit\s+(?:from|for|in)|right\s+to\s+work\s+in|authori[sz]ed\s+to\s+work\s+in|eligible\s+to\s+work\s+in|legally\s+(?:able|entitled)\s+to\s+work)\b|\b(?:citizens?|residents?)\s+(?:of|only)\b|\bin\s+possession\s+of\s+a\s+work\s+permit|\bcurrently\s+(?:reside|live|based)\b|(?:only|exclusively)\s+(?:open|available|accepting|hiring)|\bopen\s+only\b|لا\s+يقبل|المقيمين\s+في/i;
  const TITLE_REGION = /\b(?:LATAM|EMEA|APAC|ANZ|DACH|NA|US|USA|U\.S\.|UK|EU|EST|PST|CET|Europe|European|Germany|German|French|France|Spanish|Spain|Italian|Portuguese|Brazil|Canada|Canadian|North America|Americas?|Japan|Japanese|India|Australia|Asia|Africa|Middle East|Nordics?|Benelux|East|West|North|South)\b/;
  const ANYWHERE = /\b(?:work|working|apply|hiring|open\s+to\s+(?:candidates|applicants)|candidates|applicants)\b[^.]{0,40}\b(?:from\s+anywhere\s+in\s+the\s+world|anywhere\s+in\s+the\s+world|world[\s-]?wide|from\s+any\s+country)\b|\bwork\s+from\s+anywhere\b(?!\s+in\s+(?!the\s+world))|\bfully\s+remote\s+world[\s-]?wide\b|من\s+أي\s+دولة\s+في\s+العالم/i;
  const ANYWHERE_LOC = /^\s*(?:anywhere(?:\s+in\s+the\s+world)?|world[\s-]?wide|global|remote\s*-?\s*(?:global|worldwide|anywhere))\s*$|\bremote\s*-?\s*(?:global|worldwide)\b|حول\s+العالم/i;

  function textOf(job) {
    return `${job.snip || ''} ${(job.reqs || []).join(' ')}`.replace(/\s+/g, ' ').trim();
  }
  const short = (t) => { t = String(t).replace(/\s+/g, ' ').trim(); return t.length > 60 ? t.slice(0, 57).trimEnd() + '…' : t; };
  function clip(text, start, end) {
    const a = Math.max(0, start - 30);
    const b = Math.min(text.length, end + 30);
    let t = text.slice(a, b).trim();
    if (a > 0) t = t.replace(/^\S*\s+/, '');
    if (b < text.length) t = t.replace(/\s+\S*$/, '');
    return (a > 0 ? '…' : '') + t + (b < text.length ? '…' : '');
  }
  function offered(text, list) {
    for (const re of list) {
      const g = new RegExp(re.source, re.flags + 'g');
      let m;
      while ((m = g.exec(text))) {
        const before = text.slice(Math.max(0, m.index - 45), m.index);
        const tail = text.slice(m.index + m[0].length, m.index + m[0].length + 90);
        const after = tail.split(/[.!?\n]/)[0];
        if (NEG.test(before) || BEFORE_REQ.test(before) || AFTER_NEG.test(after)) continue;
        return { phrase: short(m[0]), exact: m[0].trim() };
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
    if (m) return { phrase: short(loc), exact: m[0] };
    m = ANYWHERE.exec(text);
    if (m && !NEG.test(text.slice(Math.max(0, m.index - 25), m.index)) && !/^\s+in\s+(?!the\s+world)/i.test(text.slice(m.index + m[0].length, m.index + m[0].length + 8))) return { phrase: short(m[0]), exact: m[0] };
    return null;
  }
  const CACHE = new Map();
  function visaOf(job) {
    if (job.vs === 'sponsored' || job.vs === 'relocation' || job.vs === 'remote' || job.vs === 'unstated') return { status: job.vs, phrase: job.vp || '' };
    const key = job.url || job;
    if (CACHE.has(key)) return CACHE.get(key);
    const text = textOf(job);
    let out = { status: 'unstated', phrase: '' };
    const s = offered(text, VISA);
    const rl = s ? null : offered(text, RELO);
    if (s) out = { status: 'sponsored', phrase: s.phrase };
    else if (rl) out = { status: 'relocation', phrase: rl.phrase };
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
