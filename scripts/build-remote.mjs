/* صفحة «وظائف عن بُعد» — بتتبني من data.json بعد كل تحديث.
   الإعلانات اللي مكانها «أي مكان» (الكود ZZ) مكانش ليها صفحة، وهي الإعلانات اللي
   بتتجاب من أي دولة في العالم. الصفحة ثابتة (HTML جاهز) عشان تتقرا من جوجل،
   والفلاتر بتروح للرئيسية بنفس الحالة (?remote=1&spec=…). */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const d = JSON.parse(fs.readFileSync(path.join(HERE, 'data.json'), 'utf8'));
const jobs = d.jobs;

const ANYWHERE = 'ZZ';
const CT = { fulltime: 'دوام كامل', parttime: 'دوام جزئي', contract: 'تعاقد', temporary: 'مؤقت', internship: 'تدريب', freelance: 'عمل حر' };

const remoteAll = jobs.filter((j) => j.r);
const anywhere = jobs.filter((j) => (j.m || []).includes(ANYWHERE));
const n = (x) => Number(x).toLocaleString('en-US');

const specCount = new Map();
for (const j of anywhere) specCount.set(j.specAr || 'تخصصات أخرى', (specCount.get(j.specAr || 'تخصصات أخرى') || 0) + 1);
const specs = [...specCount.entries()].sort((a, b) => b[1] - a[1]);

const ctCount = new Map();
for (const j of anywhere) if (j.ct) ctCount.set(j.ct, (ctCount.get(j.ct) || 0) + 1);
const cts = [...ctCount.entries()].sort((a, b) => b[1] - a[1]);

const arDate = (iso) => { const t = new Date(iso); const p = (x) => String(x).padStart(2, '0'); return `${p(t.getUTCDate())}/${p(t.getUTCMonth() + 1)}/${t.getUTCFullYear()}`; };
const esc = (s) => String(s || '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const card = (j) => `<li class="job">
  <a class="job-t" href="${esc(j.url || j.lg || '#')}" rel="nofollow noopener" target="_blank">${esc(j.t)}</a>
  <p class="job-m">${esc(j.c || 'شركة غير مذكورة')} · ${esc(j.specAr || '')}${j.ct && CT[j.ct] ? ' · ' + CT[j.ct] : ''}</p>
  <p class="job-l">الموقع في الإعلان: ${esc(j.loc || 'غير مذكور')}</p>
</li>`;

const chips = (list, base) => list.map(([k, c]) => `<a class="chip" href="${base}${encodeURIComponent(k)}">${esc(k)} (${n(c)})</a>`).join(' ');

const html = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>وظائف عن بُعد — متاحة من أي مكان في العالم | Qataf</title>
<meta name="description" content="${n(anywhere.length)} إعلان وظيفة عن بُعد متاح من أي مكان في العالم، مفلتر بالتخصص ونوع التعاقد، ومع كل إعلان شركته ومصدره ورابطه الأصلي. آخر تحديث ${arDate(d.generatedAt)}.">
<link rel="canonical" href="https://qalabi.github.io/jobs-site/remote.html">
<link rel="stylesheet" href="brand/identity.css?v=26">
<link rel="stylesheet" href="style.css?v=8">
<style>
.page{max-width:64rem;margin:0 auto;padding:1.2rem}
.head h1{font-size:1.6rem;margin:.4rem 0}
.count{color:#5b6472;font-size:.95rem}
.chips{display:flex;flex-wrap:wrap;gap:.4rem;margin:1rem 0}
.chip{border:1px solid #dfe5ec;border-radius:999px;padding:.25rem .7rem;font-size:.9rem;text-decoration:none;color:inherit}
.jobs{list-style:none;padding:0;margin:1rem 0;display:grid;gap:.7rem}
.job{border:1px solid #e6e8ec;border-radius:12px;padding:.7rem .9rem}
.job-t{font-weight:600;text-decoration:none;color:inherit}
.job-m,.job-l{margin:.2rem 0 0;font-size:.88rem;color:#5b6472}
h2{font-size:1.05rem;margin:1.6rem 0 .4rem}
</style>
</head>
<body>
<main class="page">
  <nav class="topbar">
    <a class="brand" href="https://qalabi.github.io/jobs-site/"><img class="brand-mark" src="brand/mark.svg" alt="" width="22" height="22"><span>Qataf</span></a>
    <a class="btn chip" href="https://qalabi.github.io/jobs-site/">رجوع للوظائف</a>
  </nav>
  <header class="head">
    <h1>وظائف عن بُعد — متاحة من أي مكان في العالم</h1>
    <p class="count">${n(anywhere.length)} إعلانًا مكانه في الإعلان «أي مكان» أو «عالمي» أو «موزّع»، من أصل ${n(remoteAll.length)} إعلانًا عن بُعد في الموقع · آخر تحديث ${arDate(d.generatedAt)}</p>
    <p class="count">الإعلانات دي مش بتتحسب جوه عدد أي دولة، لأن مكانها مش دولة واحدة. عدّاد الموقع كله: ${n(d.stats.withCountry)} إعلانًا له دولة + ${n(d.stats.remoteAnywhere)} عن بُعد من أي مكان + ${n(d.stats.unspecified)} بلا موقع محدد = ${n(d.stats.total)} إعلانًا.</p>
  </header>

  <h2>فلتر بالتخصص</h2>
  <div class="chips">${chips(specs, 'index.html?remote=1&spec=')}</div>

  <h2>فلتر بنوع التعاقد</h2>
  <div class="chips">${chips(cts.map(([k, c]) => [CT[k] || k, c]), 'index.html?remote=1&ct=')}</div>

  <h2>كل الإعلانات (${n(anywhere.length)})</h2>
  <ul class="jobs">
${anywhere.map(card).join('\n')}
  </ul>
  <p class="count">كل رابط بيوَدّي على الإعلان الأصلي عند المصدر. الموقع ما بيقدّمش طلبات ولا بيبعت سيرتك لأي جهة.</p>
</main>
<div class="legal-notice" dir="auto" style="max-width:1100px;margin:26px auto 18px;padding:0 16px;font:400 12px/1.7 system-ui,-apple-system,'Segoe UI',Tahoma,sans-serif;color:#8a8f99;text-align:center;line-height:1.7">© 2026 Qataf — جميع الحقوق محفوظة.</div>
<nav class="relatednav" aria-label="صفحات قريبة" style="margin:2rem auto;max-width:60rem;padding:1rem 1.2rem;border-top:1px solid #dfe5ec"><h2 style="font-size:1.05rem;margin:0 0 .6rem">صفحات قريبة</h2><ul style="list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(15rem,1fr));gap:.3rem 1.2rem;font-size:.95rem"><li><a href="index.html">الوظائف كلها</a></li><li><a href="country.html">الوظائف حسب الدولة</a></li><li><a href="specialty.html">الوظائف حسب التخصص</a></li><li><a href="salaries.html">المرتبات</a></li><li><a href="visa.html">التأشيرات</a></li></ul></nav>
</body>
</html>
`;

fs.writeFileSync(path.join(HERE, 'remote.html'), html);
console.log(`remote.html: ${anywhere.length} إعلانًا عن بُعد من أي مكان · ${specs.length} تخصص · ${cts.length} نوع تعاقد`);
