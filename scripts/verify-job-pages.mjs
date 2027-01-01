#!/usr/bin/env node
/**
 * verify-job-pages.mjs — بوابة صفحات الوظائف.
 *
 * الفحوص:
 *  ١) كل صفحة فيها JobPosting JSON-LD صالح، وفيه العنوان والتاريخ وvalidThrough مستقبلي
 *     والشركة والمكان ونوع التوظيف — من غيرهم الصفحة مش بتظهر في نتائج الوظائف.
 *  ٢) canonical بيشاور على الصفحة نفسها.
 *  ٣) لينك «قدّم» بيودّي على رابط الإعلان الأصلي عند صاحب العمل، مش على مجمّع.
 *  ٤) النص الظاهر عربي: مفيش كلمة لاتينية إلا أسماء الأعلام والمصطلحات التقنية المسموحة.
 *  ٥) مفيش صفحة لوظيفة مش موجودة في data.json، ومفيش صفحة بلا ترجمة.
 *
 * التشغيل: node scripts/verify-job-pages.mjs
 */
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = process.cwd();
const SITE = 'https://qalabi.github.io/jobs-site';
const data = JSON.parse(readFileSync(join(ROOT, 'data.json'), 'utf8'));
const live = new Map(data.jobs.map((j) => [j.k, j]));
const ar = JSON.parse(readFileSync(join(ROOT, 'data/jobs-ar.json'), 'utf8'));
const picked = new Map(JSON.parse(readFileSync(join(ROOT, 'data/picked.json'), 'utf8')).map((j) => [j.k, j]));

/* كلمات لاتينية مسموحة: أسماء الشركات والعلامات + مصطلحات تقنية معتمدة */
const allowed = new Set();
for (const j of data.jobs) for (const w of String(j.c || '').split(/\s+/)) allowed.add(w.toLowerCase());
for (const w of ['api', 'sdk', 'sql', 'python', 'rust', 'golang', 'javascript', 'bash', 'linux', 'ubuntu',
  'aws', 'azure', 'gcp', 'saas', 'b2b', 'b2c', 'ai', 'devops', 'crm', 'erp', 'hr', 'it', 'pr', 'ceo', 'cfo',
  'cto', 'qa', 'ux', 'ui', 'kpi', 'p&l', 'vat', 'tva', 'rpa', 'esg', 'mba', 'php', 'java', 'go', 'c', 'c++',
  'c#', '.net', 'node', 'react', 'vue', 'docker', 'kubernetes', 'git', 'gitlab', 'github', 'fin', 'maximo',
  'factor_', 'glovo', 'hop', 'juno', 'uplift', 'sme', 'amer', 'apac', 'emea', 'latam', 'us', 'uk', 'usa',
  'gcc', 'pif', 'snb', 'mt', 'docs', 'api.']) allowed.add(w);

const problems = [];
const warn = [];
const risky = [];

function visibleText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<head[\s\S]*?<\/head>/gi, ' ')
    .replace(/<[^>]+>/g, ' ');
}

const jobDirs = readdirSync(join(ROOT, 'job'))
  .filter((d) => /^[a-f0-9]{8}$/.test(d) && statSync(join(ROOT, 'job', d)).isDirectory());
let checked = 0;
let withSalary = 0;

for (const k of jobDirs) {
  const path = join(ROOT, 'job', k, 'index.html');
  if (!existsSync(path)) { problems.push(`${k}: مجلد بلا index.html`); continue; }
  const html = readFileSync(path, 'utf8');
  checked += 1;

  const job = live.get(k);
  if (!job) { problems.push(`${k}: صفحة لوظيفة مش موجودة في data.json`); continue; }
  if (!ar[k]) problems.push(`${k}: بلا عنوان عربي`);

  const m = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  if (!m) { problems.push(`${k}: مفيش JSON-LD`); continue; }
  let ld;
  try { ld = JSON.parse(m[1]); } catch (e) { problems.push(`${k}: JSON-LD مش صالح (${e.message})`); continue; }
  if (ld['@type'] !== 'JobPosting') problems.push(`${k}: النوع ${ld['@type']} مش JobPosting`);
  for (const f of ['title', 'description', 'datePosted', 'validThrough', 'hiringOrganization']) {
    if (!ld[f]) problems.push(`${k}: ${f} ناقص في الـschema`);
  }
  if (!ld.jobLocation) problems.push(`${k}: jobLocation ناقص`);
  /* نوع التوظيف: مطلوب لما الإعلان بيقول نوعه، وممنوع نخمّنه لما ما بيقولش */
  const KNOWN = new Set(['full-time', 'fulltime', 'full time', 'part-time', 'part time', 'contract', 'contractor',
    'temporary', 'seasonal', 'internship', 'intern']);
  const ct = String((picked.get(k) || {}).ct || job.ct || '').trim().toLowerCase();
  const ctKnown = KNOWN.has(ct);
  if (ctKnown && !ld.employmentType) problems.push(`${k}: employmentType ناقص والإعلان بيقول نوعه (${job.ct})`);
  if (!ctKnown && ld.employmentType) problems.push(`${k}: employmentType مخمَّن (${ld.employmentType}) والإعلان ما قالش نوعه`);
  if (ld.datePosted && !/^\d{4}-\d{2}-\d{2}$/.test(ld.datePosted)) problems.push(`${k}: datePosted مش ISO`);
  if (ld.validThrough && new Date(ld.validThrough) <= new Date()) problems.push(`${k}: validThrough في الماضي (${ld.validThrough})`);
  if (ld.validThrough && ld.datePosted && new Date(ld.validThrough) <= new Date(ld.datePosted)) problems.push(`${k}: validThrough قبل datePosted`);
  if (ld.baseSalary) withSalary += 1;

  /* عملتين في حقل راتب واحد = رقم مستحيل، مش تنسيق */
  const syms = new Set((String(job.sal || '').match(/[£€$]|\b(EUR|USD|GBP)\b/g) || [])
    .map((x) => ({ '£': 'GBP', '€': 'EUR', '$': 'USD' }[x] || x)));
  if (syms.size > 1) problems.push(`${k}: عملتين في نفس حقل الراتب (${job.sal})`);
  /* الراتب المعروض نفسه: ممنوع ينتهي بنقطة أو فاصلة (بيفضل كده من نص المصدر) */
  const shown = (html.match(/<b class="ltr">([^<]+)<\/b>/) || [])[1] || '';
  if (/[.,؛]\s*$/.test(shown.trim())) problems.push(`${k}: الراتب المعروض بينتهي بعلامة ترقيم (${shown})`);
  /* التشكيل مقبول في «عن بُعد» بس (الضمة هنا بتفرّقها عن «بعد»)؛ غير كده خطر كسر الحروف */
  /* الشدّة (ّ) بتترسم بثبات، فمسموحة. الحركات (فتحة/ضمة/كسرة/سكون) هي اللي بتتكسر. */
  const bare = visibleText(html).replace(/بُعد/g, 'بعد').replace(/\u0651/g, '');
  if (/[\u064B-\u0650\u0652]/.test(bare)) warn.push(`${k}: حركات في النص (خطر كسر الحروف)`);

  const canon = (html.match(/<link rel="canonical" href="([^"]+)"/) || [])[1];
  if (canon !== `${SITE}/job/${k}/`) problems.push(`${k}: canonical غلط (${canon})`);

  const apply = (html.match(/<a class="btn" href="([^"]+)"/) || [])[1];
  if (!apply) problems.push(`${k}: مفيش زر تقديم`);
  else if (apply.replace(/&amp;/g, '&').replace(/&#39;/g, "'") !== job.url) problems.push(`${k}: لينك التقديم مش رابط الإعلان الأصلي (${apply})`);
  if (apply && /adzuna|jooble|indeed|linkedin/i.test(apply)) problems.push(`${k}: التقديم على مجمّع`);

  const text = visibleText(html);
  const latin = new Set();
  for (const w of text.match(/[A-Za-z][A-Za-z0-9&+#./'-]*/g) || []) {
    const lw = w.toLowerCase().replace(/[.,'’]+$/, '');
    if (lw.length < 2) continue;
    if (allowed.has(lw)) continue;
    latin.add(w);
  }
  if (latin.size) warn.push(`${k}: كلمات لاتينية في النص: ${[...latin].join(', ')}`);

  if ((text.match(/[\u0600-\u06FF]/g) || []).length < 200) warn.push(`${k}: نص عربي قليل (${(text.match(/[\u0600-\u06FF]/g) || []).length} حرف)`);
  /* «كلمة غير موصولة + في»: الحرف اللي بعدها ممكن يتلبس (المقر في ← المقرئ). تنبيه مش خطأ. */
  const risk = (text.match(/\S*[\u0627\u062F\u0630\u0631\u0632\u0648]\s+في\b/g) || []).length;
  if (risk) risky.push(`${k}: ${risk}`);
}

/* صفحات الشركات: لازم تعرض كل وظائف الشركة اللي عندنا، مش عيّنة */
const manifest = JSON.parse(readFileSync(join(ROOT, 'data/job-pages.json'), 'utf8'));
for (const c of manifest.companies) {
  const path = join(ROOT, 'company', c.slug, 'index.html');
  if (!existsSync(path)) { problems.push(`شركة ${c.name}: الصفحة مش موجودة`); continue; }
  const html = readFileSync(path, 'utf8');
  const links = (html.match(/href="\.\.\/\.\.\/job\/[a-f0-9]{8}\/"/g) || []).length;
  const expected = data.jobs.filter((j) => j.c === c.name && j.k && j.posted >= '2026-12-02' && jobDirs.includes(j.k)).length;
  if (links !== expected) problems.push(`شركة ${c.name}: الصفحة بتعرض ${links} من ${expected}`);
  const canon = (html.match(/<link rel="canonical" href="([^"]+)"/) || [])[1];
  if (canon !== `${SITE}/company/${c.slug}/`) problems.push(`شركة ${c.name}: canonical غلط`);
}

/* المانيفست اللي الشيبس بتقراه: لو ضاع أو قدم، الشيبس هترجع للباراميتر من غير ما حد ياخد باله */
{
  const p = join(ROOT, 'data/clean-links.json');
  if (!existsSync(p)) problems.push('data/clean-links.json مش موجود — الشيبس هتوزّع باراميتر');
  else {
    const m = JSON.parse(readFileSync(p, 'utf8'));
    const wantC = readdirSync(join(ROOT, 'job/country')).filter((d) => /^[A-Z]{2}$/.test(d)).sort();
    const wantS = readdirSync(join(ROOT, 'job/spec')).filter((d) => /^[a-f0-9]+$/.test(d)).sort();
    if (JSON.stringify([...(m.countries || [])].sort()) !== JSON.stringify(wantC)) problems.push('clean-links.json: قائمة الدول مش مطابقة لصفحات الدول');
    const gotS = Object.values(m.specs || {}).sort();
    if (JSON.stringify(gotS) !== JSON.stringify(wantS)) problems.push('clean-links.json: التخصصات مش مطابقة لصفحات التخصصات');
  }
}

const sm = readFileSync(join(ROOT, 'sitemap.xml'), 'utf8');
for (const k of jobDirs) if (!sm.includes(`${SITE}/job/${k}/`)) problems.push(`${k}: مش في خريطة الموقع`);
/* والاتجاه التاني: خريطة الموقع ما تنشرش رابط لصفحة مش موجودة أو مش عدّت البوابة */
const smJobs = [...sm.matchAll(/<loc>[^<]*\/job\/([a-f0-9]{8})\/<\/loc>/g)].map((m) => m[1]);
for (const k of new Set(smJobs)) {
  if (!jobDirs.includes(k)) problems.push(`خريطة الموقع فيها ${k} ومفيش صفحة له على القرص`);
}
const dupes = smJobs.length - new Set(smJobs).size;
if (dupes) problems.push(`خريطة الموقع فيها ${dupes} رابط وظيفة مكرر`);
if (!sm.includes(`${SITE}/job/</loc>`)) problems.push('صفحة /job/ مش في خريطة الموقع');

/* قاعدة: أي رابط داخلي بباراميتر (غير ?v= لنسخة الملف) بيتحذّر — الرابط اللي بنوزّعه هو اللي بيتزحف */
{
  const fsx = await import('node:fs');
  const files = fsx.readdirSync(ROOT).filter((f) => f.endsWith('.html'));
  let param = 0; const sample = [];
  for (const f of files) {
    const s = fsx.readFileSync(join(ROOT, f), 'utf8');
    for (const m of s.matchAll(/href="([^"]*\?[^"]*)"/g)) {
      const u = m[1];
      if (/[?&]v=\d+/.test(u) && !/[?&](c|s|spec|remote|lang)=/.test(u)) continue;
      param += 1;
      if (sample.length < 5) sample.push(`${f}: ${u.slice(0, 50)}`);
    }
  }
  if (param) console.log(`\nروابط بباراميتر في الصفحات الثابتة: ${param} — ${sample.join(' · ')}`);
}

console.log(`صفحات مفحوصة: ${checked} · براتب في الـschema: ${withSalary} · صفحات شركات: ${manifest.companies.length}`);
if (risky.length) console.log(`\n«كلمة + في» (خطر تلبيس الحرف في الحجم الصغير): ${risky.length} صفحة — ${risky.slice(0, 6).map((x) => x.split(':')[0]).join(' · ')}`);
if (warn.length) {
  console.log(`\nتنبيهات (${warn.length}):`);
  for (const w of warn.slice(0, 25)) console.log(`  • ${w}`);
}
if (problems.length) {
  console.log(`\nمشاكل (${problems.length}):`);
  for (const p of problems) console.log(`  ✗ ${p}`);
  process.exit(1);
}
console.log('\nصفر مشكلة.');
