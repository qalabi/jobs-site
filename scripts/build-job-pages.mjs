#!/usr/bin/env node
/**
 * build-job-pages.mjs — يبني صفحة مستقلة لكل وظيفة مختارة.
 *
 * ليه: صفحة الإعلان في الموقع كانت `#job` داخل صفحة واحدة، فمفيش صفحة لمحرك بحث
 * ولا رابط يتشارك. هنا كل وظيفة تاخد صفحتها: عنوان عربي، ملخص عربي، حقائق،
 * وJobPosting schema كامل — ولينك «قدّم» على صاحب العمل مش على مجمّع.
 *
 * المدخلات: data/picked.json (الاختيار) · data/jobs-ar.json (العنوان والملخص العربي)
 * المخرجات: job/<k>/index.html · job/index.html · company/<slug>/index.html
 *           data/job-pages.json (سجل الصفحات لتنظيفها لو الوظيفة ماتت) · sitemap.xml
 *
 * التشغيل: node scripts/build-job-pages.mjs
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync, rmSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { locAr } from './places-ar.mjs';

const ROOT = process.cwd();
const SITE = 'https://qalabi.github.io/jobs-site';
const TZ = '+02:00';
const VALID_DAYS = 60;

const picked = JSON.parse(readFileSync(join(ROOT, 'data/picked.json'), 'utf8'));
const arabic = JSON.parse(readFileSync(join(ROOT, 'data/jobs-ar.json'), 'utf8'));
const data = JSON.parse(readFileSync(join(ROOT, 'data.json'), 'utf8'));
const live = new Set(data.jobs.map((j) => j.k));

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const addDays = (iso, n) => {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};
const fmtDate = (iso) => {
  const [y, m, d] = iso.split('-');
  return `${String(Number(d)).padStart(2, '0')}/${String(Number(m)).padStart(2, '0')}/${y}`;
};
/* الراتب كما ورد، بدون نقطة أو فاصلة زايدة في الآخر. مفيش إعادة تنسيق للأرقام:
   الرقم اللي في الإعلان هو الرقم اللي يظهر. */
const salText = (j) => String(j.sal || '').trim().replace(/[.,;\s]+$/, '');
/* مبلغ صغير (أقل من ١٠ آلاف) غالباً شهري أو أجر ساعة، والإعلان ما بيقولش الفترة.
   من غير توضيح، الزائر بيقارنه براتب سنوي — وده مقارنة غلط. */
function salaryPeriodNote(j) {
  const raw = salText(j);
  if (!raw) return '';
  const nums = [...raw.matchAll(/(\d[\d,.]*)\s*([kK])?/g)]
    .map((m) => Number(m[1].replace(/,/g, '')) * (m[2] ? 1000 : 1)).filter(Number.isFinite);
  if (!nums.length) return '';
  if (/hour|hourly|per hour|\/\s*h\b/i.test(raw)) return 'الأجر بالساعة كما ورد في الإعلان.';
  if (Math.min(...nums) < 10000) return 'المبلغ كما ورد في الإعلان من غير تحديد الفترة (شهرية أو سنوية).';
  return '';
}
const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const TYPE = {
  'full-time': 'FULL_TIME', fulltime: 'FULL_TIME', 'full time': 'FULL_TIME',
  'part-time': 'PART_TIME', 'part time': 'PART_TIME',
  contract: 'CONTRACTOR', contractor: 'CONTRACTOR',
  temporary: 'TEMPORARY', seasonal: 'TEMPORARY',
  internship: 'INTERN', intern: 'INTERN',
};
const TYPE_AR = {
  'full-time': 'دوام كامل', fulltime: 'دوام كامل', 'full time': 'دوام كامل',
  'part-time': 'دوام جزئي', 'part time': 'دوام جزئي',
  contract: 'تعاقد', contractor: 'تعاقد',
  temporary: 'مؤقت', seasonal: 'موسمي',
  internship: 'تدريب', intern: 'تدريب',
  hourly: 'بالساعة',
};
const typeKey = (j) => String(j.ct || '').trim().toLowerCase();

/* الراتب في الـschema فقط لما نكون متأكدين إنه سنوي. غير كده يظهر كنص زي ما هو. */
function salaryNode(j) {
  const raw = String(j.sal || '');
  if (!raw) return null;
  if (/hour|hourly|\/\s*h|per hour|ساعة/i.test(raw)) return null;
  const nums = [...raw.matchAll(/(\d[\d,.]*)\s*([kK])?/g)]
    .map((m) => Number(m[1].replace(/,/g, '')) * (m[2] ? 1000 : 1))
    .filter((n) => Number.isFinite(n));
  if (!nums.length) return null;
  const min = Math.min(...nums);
  const max = Math.max(...nums);
  if (min < 10000) return null;                        // شهري أو أجرة ساعة: مش بنخمّن
  const cur = /£/.test(raw) ? 'GBP' : /€/.test(raw) ? 'EUR' : /\$/.test(raw) ? 'USD' : (j.cur || '');
  if (!/^[A-Z]{3}$/.test(cur)) return null;
  return {
    '@type': 'MonetaryAmount',
    currency: cur,
    value: { '@type': 'QuantitativeValue', minValue: min, maxValue: max, unitText: 'YEAR' },
  };
}

function locationNode(j) {
  const first = String(j.loc || '').split(/[;·,]/)[0].trim();
  const country = (j.m && j.m[0]) || '';
  const city = /^remote|عن بعد|عن بُعد/i.test(first) ? '' : first;
  if (!city && !country) return null;
  return {
    '@type': 'Place',
    address: {
      '@type': 'PostalAddress',
      ...(city ? { addressLocality: city } : {}),
      ...(country ? { addressCountry: country } : {}),
    },
  };
}

const CSS = `
:root{--pad:clamp(16px,4vw,40px)}
*{box-sizing:border-box}
body{margin:0;font-family:'IBM Plex Sans Arabic',system-ui,sans-serif;background:var(--canvas);color:var(--ink);line-height:1.75}
a{color:var(--accent);text-decoration:none}a:hover{text-decoration:underline}
.wrap{max-width:820px;margin:0 auto;padding:0 var(--pad)}
header.top{border-bottom:2px solid var(--id-ember);background:var(--card)}
header.top .wrap{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-top:10px;padding-bottom:10px}
.brand{font-weight:800;font-size:19px;color:var(--id-ink)}
.brand span{color:var(--id-ember)}
.top nav a{font-size:14px;color:var(--id-muted)}
main{padding:28px 0 40px}
.crumb{font-size:13px;color:var(--ink-3);margin-bottom:10px}
h1{font-size:clamp(23px,3.4vw,33px);line-height:1.3;margin:0 0 6px;letter-spacing:-.012em}
.sub{color:var(--id-muted);font-size:15px;margin:0 0 18px}
.sub b{color:var(--ink)}
.tags{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 22px;padding:0;list-style:none}
.tags li{background:var(--id-ember-soft);color:var(--warm);border:1px solid var(--line);border-radius:999px;padding:4px 12px;font-size:13px;font-weight:600}
.facts{width:100%;border-collapse:collapse;margin:0 0 26px;background:var(--card);border:1px solid var(--line);border-radius:14px;overflow:hidden}
.facts th,.facts td{text-align:right;padding:11px 14px;font-size:14.5px;border-bottom:1px solid var(--line-2);vertical-align:top}
.facts tr:last-child th,.facts tr:last-child td{border-bottom:0}
.facts th{color:var(--id-muted);font-weight:600;width:34%;background:var(--id-paper)}
h2{font-size:19px;margin:26px 0 10px}
p{margin:0 0 12px}
ul.reqs{margin:0 0 22px;padding-inline-start:20px}
ul.reqs li{margin-bottom:7px}
.cta{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin:26px 0 10px}
.btn{display:inline-block;background:var(--id-ink);color:#fff;border-radius:999px;padding:13px 26px;font-weight:700;font-size:15.5px}
.btn:hover{background:var(--id-ember);text-decoration:none}
.note{font-size:13px;color:var(--ink-3);margin:8px 0 0}
.rel{display:grid;gap:8px;margin:18px 0 0;padding:0;list-style:none}
.rel a{display:block;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:11px 14px;font-size:14.5px;color:var(--ink)}
.rel a:hover{border-color:var(--id-ember);text-decoration:none}
.rel small{display:block;color:var(--ink-3);font-size:12.5px}
footer{border-top:1px solid var(--line);padding:22px 0;color:var(--ink-3);font-size:13px;background:var(--card)}
.ltr{direction:ltr;unicode-bidi:isolate}
`;

function head({ title, desc, canonical, jsonld, depth }) {
  const up = '../'.repeat(depth);
  return `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${canonical}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${canonical}">
<meta property="og:type" content="article">
<meta property="og:locale" content="ar_AR">
<meta property="og:site_name" content="Qataf">
<link rel="stylesheet" href="${up}brand/identity.css?v=26">
<style>${CSS}</style>
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld)}</script>` : ''}
</head>`;
}

const headerHtml = (depth) => {
  const up = '../'.repeat(depth);
  return `<header class="top"><div class="wrap">
<a class="brand" href="${up}">قطاف<span>.</span></a>
<nav><a href="${up}job/">كل الوظائف</a></nav>
</div></header>`;
};

const footerHtml = (depth) => {
  const up = '../'.repeat(depth);
  return `<footer><div class="wrap">
قطاف يجمع إعلانات وظائف منشورة على مواقع أصحاب العمل. التقديم دائماً على موقع الشركة، والبيانات المعروضة هي المعلنة في الإعلان وقت النشر.
</div></footer>`;
};

/* ---------------------------------------------------------------- صفحات الوظائف */
const pages = [];
const companies = new Map();
for (const job of picked) {
  const ar = arabic[job.k];
  if (!ar) { console.error(`بلا ترجمة: ${job.k} ${job.t}`); continue; }
  if (!live.has(job.k)) { console.error(`الوظيفة مش في data.json: ${job.k}`); continue; }

  const url = `${SITE}/job/${job.k}/`;
  const type = typeKey(job);
  const valid = addDays(job.posted, VALID_DAYS);
  const salary = salaryNode(job);
  const place = locationNode(job);
  const placeAr = locAr(job.loc) || 'غير محدد في الإعلان';
  const salNote = salaryPeriodNote(job);

  const jsonld = {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: ar.t,
    description: `<p>${esc(ar.s)}</p><ul>${ar.r.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`,
    datePosted: job.posted,
    validThrough: `${valid}T23:59:59${TZ}`,
    ...(TYPE[type] ? { employmentType: TYPE[type] } : {}),
    hiringOrganization: { '@type': 'Organization', name: job.c },
    ...(place ? { jobLocation: place } : {}),
    ...(salary ? { baseSalary: salary } : {}),
    directApply: true,
    url,
    inLanguage: 'ar',
    identifier: { '@type': 'PropertyValue', name: job.c, value: job.k },
  };

  const facts = [
    ['الشركة', `<span class="ltr">${esc(job.c)}</span>`],
    ['المكان', esc(placeAr)],
    ['نوع التوظيف', TYPE_AR[type] || 'غير مذكور في الإعلان'],
    ['الراتب المعلن', job.sal ? `<b class="ltr">${esc(salText(job))}</b>${salNote ? `<br><small class="muted">${esc(salNote)}</small>` : ''}` : 'غير معلن في الإعلان'],
    ['تاريخ النشر', fmtDate(job.posted)],
    ['آخر يوم متوقع للإعلان', fmtDate(valid)],
  ];

  const companyJobs = picked.filter((x) => x.c === job.c);
  if (!companies.has(job.c)) companies.set(job.c, []);
  companies.get(job.c).push(job);

  const related = picked
    .filter((x) => x.k !== job.k && (x.spec === job.spec || x.c === job.c))
    .slice(0, 4)
    .map((x) => `<li><a href="../${x.k}/">${esc(arabic[x.k].t)}<small><span class="ltr">${esc(x.c)}</span> · ${esc(locAr(x.loc) || '')}</small></a></li>`)
    .join('');

  const html = `${head({
    title: `${ar.t} — ${job.c} | قطاف`,
    desc: ar.s.slice(0, 155),
    canonical: url,
    jsonld,
    depth: 2,
  })}
<body>
${headerHtml(2)}
<main class="wrap">
<p class="crumb"><a href="../../">قطاف</a> › <a href="../">الوظائف</a> › ${esc(ar.t)}</p>
<h1>${esc(ar.t)}</h1>
<p class="sub"><b><span class="ltr">${esc(job.c)}</span></b> · ${esc(placeAr)}${job.spec ? ` · ${esc(job.spec)}` : ''}</p>
<ul class="tags">
${job.sal ? `<li>الراتب: <span class="ltr">${esc(salText(job))}</span></li>` : ''}
${TYPE_AR[type] ? `<li>${TYPE_AR[type]}</li>` : ''}
<li>نشر ${fmtDate(job.posted)}</li>
</ul>
<table class="facts"><tbody>
${facts.map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join('\n')}
</tbody></table>
<h2>عن الوظيفة</h2>
<p>${esc(ar.s)}</p>
<h2>المتطلبات الأساسية</h2>
<ul class="reqs">${ar.r.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
<div class="cta"><a class="btn" href="${esc(job.url)}" target="_blank" rel="nofollow noopener">قدّم على موقع الشركة ↗</a></div>
<p class="note">لينك التقديم يودّي على إعلان <span class="ltr">${esc(job.c)}</span> نفسه. قطاف ما بتستقبلش سير ذاتية وما بتتدخلش في الطلب. الإعلان نشر ${fmtDate(job.posted)}، ولو الشركة قفلته هنشيل الصفحة.</p>
<h2>وظائف قريبة</h2>
<ul class="rel">${related}</ul>
</main>
${footerHtml(2)}
</body>
</html>
`;

  const dir = join(ROOT, 'job', job.k);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), html);
  pages.push({ k: job.k, url, title: ar.t, company: job.c, spec: job.spec, loc: job.loc, locAr: placeAr, posted: job.posted, valid });
}

/* ---------------------------------------------------------------- صفحة كل الوظائف */
const list = pages
  .slice()
  .sort((a, b) => String(b.posted).localeCompare(String(a.posted)))
  .map((p) => `<li><a href="${p.k}/">${esc(p.title)}<small><span class="ltr">${esc(p.company)}</span> · ${esc(p.locAr || '')} · ${fmtDate(p.posted)}</small></a></li>`)
  .join('\n');
mkdirSync(join(ROOT, 'job'), { recursive: true });
writeFileSync(join(ROOT, 'job/index.html'), `${head({
  title: 'الوظائف المختارة | قطاف',
  desc: 'وظائف بإعلان كامل: وصف وشركة ومكان وراتب أو نوع توظيف، ولينك تقديم على موقع صاحب العمل.',
  canonical: `${SITE}/job/`,
  jsonld: null,
  depth: 1,
})}
<body>
${headerHtml(1)}
<main class="wrap">
<p class="crumb"><a href="../">قطاف</a> › الوظائف</p>
<h1>الوظائف المختارة</h1>
<p class="sub">${pages.length} وظيفة عندها وصف كامل وشركة ومكان وراتب أو نوع توظيف، ونُشرت خلال آخر ٣٠ يوماً. التقديم على موقع الشركة مباشرة.</p>
<ul class="rel">
${list}
</ul>
</main>
${footerHtml(1)}
</body>
</html>
`);

/* ---------------------------------------------------------------- صفحات الشركات */
/* شركة بتاخد صفحة لما كل وظايفها المرشحة عندها صفحة — يعني الصفحة تعرض كل حاجة عندنا،
   مش عيّنة. الشركات الكبيرة (٣٥٧ وظيفة) محتاجة ترجمة عناوين كاملة الأول. */
const pool = data.jobs.filter((j) => j.src !== 'jooble');
const built = new Set(pages.map((p) => p.k));
const companyPages = [];
for (const [name, list_] of companies) {
  const allQualified = pool.filter((j) => j.c === name && built.has(j.k) === true);
  const allForCompany = pool.filter((j) => j.c === name && j.posted >= '2026-12-02' && j.k);
  if (allForCompany.length !== allQualified.length) continue;   // مش كاملة: ما نبنيهاش
  const s = slug(name);
  const url = `${SITE}/company/${s}/`;
  const rows = list_
    .slice()
    .sort((a, b) => String(b.posted).localeCompare(String(a.posted)))
    .map((j) => {
      const ar = arabic[j.k];
      return `<li><a href="../../job/${j.k}/">${esc(ar.t)}<small>${esc(locAr(j.loc) || '')}${TYPE_AR[typeKey(j)] ? ` · ${TYPE_AR[typeKey(j)]}` : ''}${j.sal ? ` · <span class="ltr">${esc(salText(j))}</span>` : ''}</small></a></li>`;
    })
    .join('\n');
  const jsonld = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `وظائف ${name}`,
    url,
    inLanguage: 'ar',
    about: { '@type': 'Organization', name },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: list_.length,
      itemListElement: list_.map((j, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/job/${j.k}/`, name: arabic[j.k].t })),
    },
  };
  mkdirSync(join(ROOT, 'company', s), { recursive: true });
  writeFileSync(join(ROOT, 'company', s, 'index.html'), `${head({
    title: `وظائف ${name} | قطاف`,
    desc: `كل وظائف ${name} المتاحة عندنا الآن: ${list_.length} إعلاناً بإعلان كامل ولينك تقديم على موقع الشركة.`,
    canonical: url,
    jsonld,
    depth: 2,
  })}
<body>
${headerHtml(2)}
<main class="wrap">
<p class="crumb"><a href="../../">قطاف</a> › <a href="../">الوظائف</a> › <span class="ltr">${esc(name)}</span></p>
<h1>وظائف <span class="ltr">${esc(name)}</span></h1>
<p class="sub">${list_.length} وظيفة متاحة عندنا الآن. القائمة دي كل اللي عندنا لـ <span class="ltr">${esc(name)}</span>، مش عيّنة منها.</p>
<ul class="rel">
${rows}
</ul>
<p class="note">لو الوظيفة مش موجودة هنا، معناها إنها اتقفلت أو نشرت قبل آخر ٣٠ يوم. صفحة الشركة الرسمية فيها القائمة الكاملة.</p>
</main>
${footerHtml(2)}
</body>
</html>
`);
  companyPages.push({ name, slug: s, url, count: list_.length });
}

/* ---------------------------------------------------------------- خريطة الموقع */
const smPath = join(ROOT, 'sitemap.xml');
let sm = readFileSync(smPath, 'utf8');
const block = [
  ...pages.map((p) => `  <url><loc>${p.url}</loc><lastmod>${p.posted}T09:00:00${TZ}</lastmod></url>`),
  `  <url><loc>${SITE}/job/</loc></url>`,
  ...companyPages.map((c) => `  <url><loc>${c.url}</loc></url>`),
].join('\n');
const marker = /<!-- job-pages:start -->[\s\S]*?<!-- job-pages:end -->/;
const wrapped = `<!-- job-pages:start -->\n${block}\n  <!-- job-pages:end -->`;
sm = marker.test(sm) ? sm.replace(marker, wrapped) : sm.replace('</urlset>', `${wrapped}\n</urlset>`);
writeFileSync(smPath, sm);

writeFileSync(join(ROOT, 'data/job-pages.json'), `${JSON.stringify({ builtAt: new Date().toISOString(), pages, companies: companyPages }, null, 1)}\n`);

/* صفحات قديمة لوظائف ماتت أو قفلت: تتشال.
   وظيفة منتهية على صفحة حيّة أسوأ من صفحة مش موجودة — الزائر بيتقدّم على وظيفة مقفولة.
   البناء بيعمل مصالحة كاملة: اللي مش في قائمة اليوم بيتشال، مش بيفضل نسخة قديمة. */
const keep = new Set(pages.map((p) => p.k));
let removed = 0;
for (const d of readdirSync(join(ROOT, 'job'))) {
  if (!statSync(join(ROOT, 'job', d)).isDirectory()) continue;
  if (keep.has(d)) continue;
  rmSync(join(ROOT, 'job', d), { recursive: true, force: true });
  removed += 1;
}
/* صفحة شركة اتشالت (مش كاملة أو الشركة خرجت): تتشال هي كمان */
const keepCo = new Set(companyPages.map((c) => c.slug));
for (const d of existsSync(join(ROOT, 'company')) ? readdirSync(join(ROOT, 'company')) : []) {
  if (!statSync(join(ROOT, 'company', d)).isDirectory()) continue;
  if (keepCo.has(d)) continue;
  rmSync(join(ROOT, 'company', d), { recursive: true, force: true });
  removed += 1;
}
if (removed) console.error(`اتشال ${removed} صفحة قديمة (وظيفة قفلت أو شركة مش كاملة)`);
console.error(`صفحات وظائف: ${pages.length} · شركات: ${companyPages.length} (${companyPages.map((c) => `${c.name} ${c.count}`).join(' · ')}) · خريطة الموقع: ${(sm.match(/<loc>/g) || []).length} رابط`);
