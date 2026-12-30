/* فهرس التحميل السريع.
   الموقع كان بينزّل data.json كامل (حوالي 4.7 ميجا، 1.1 ميجا مضغوط) قبل ما يعرض
   أي إعلان. الملف ده بيطلّع ملفين من نفس البيانات:

   - idx.json: كل حقول data.json ما عدا الوظائف، وزوّد عليه counts (عدد الإعلانات
     لكل دولة) — حجمه كيلوبايتات.
   - c/<CC>.json: إعلانات كل دولة لوحدها، عشان الصفحة تفتح بإعلانات بلد الزائر بس.

   المنطق هنا نسخة من نفس منطق app.js (jobCountry) بالحرف: الدولة بتتقرأ من نص
   الموقع، وبعدها من رمز واحد في m. الوظائف عن بُعد مش في أي دولة.
   لو الملفات دي مش موجودة أو قديمة، الصفحة بترجع لـ data.json زي الأول. */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

let en = null;
let ar = null;
try { en = new Intl.DisplayNames(['en'], { type: 'region' }); } catch { /* مش متاح */ }
try { ar = new Intl.DisplayNames(['ar'], { type: 'region' }); } catch { /* مش متاح */ }

function ccIndex(country) {
  const out = [];
  for (const code of Object.keys(country || {})) {
    for (const nm of [en && en.of(code), ar && ar.of(code)]) {
      if (nm && String(nm).length > 1) out.push([String(nm).toLowerCase(), code, false]);
    }
    out.push([code.toLowerCase(), code, true]);
  }
  out.sort((a, b) => b[0].length - a[0].length);
  return out;
}

function jobCountry(job, idx) {
  let code = '';
  const loc = String(job.loc || '').toLowerCase();
  if (loc) {
    for (const [nm, c, isCode] of idx) {
      if (isCode) {
        if (new RegExp(`(^|[^a-z])${nm}([^a-z]|$)`).test(loc)) { code = c; break; }
      } else if (loc.includes(nm)) { code = c; break; }
    }
  }
  if (!code && (job.m || []).length === 1) code = job.m[0];
  return code;
}

/* نفس قاعدة التكرار اللي في app.js بالحرف (jobKey): الإعلان اللي ليه نفس
   العنوان + الشركة + المكان بيتحسب إعلان واحد. من غير كده الصفحة كانت بتقول
   10,673 قبل التحميل وبعدين 10,661 — رقمين مختلفين لنفس الحاجة. */
const normKey = (v) => String(v || '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const jobKey = (j) => `${normKey(j.t)}|${normKey(j.c)}|${normKey(j.loc)}`;
/* إعلانان بنفس العنوان والشركة والمكان بس برابطين مختلفين هما وظيفتين
   حقيقيتين (مطلوبان في مدينتين) — التكرار الحقيقي هو نفس الرابط. */
const dedupeKey = (j) => String(j.url || j.k || jobKey(j)).trim().toLowerCase();
function dedupeJobs(list) {
  const seen = new Set();
  const out = [];
  for (const j of list) {
    const key = dedupeKey(j);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(j);
  }
  return out;
}

export function buildIndex(ROOT = HERE) {
  const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'data.json'), 'utf8'));
  const rawJobs = Array.isArray(data.jobs) ? data.jobs : [];
  const jobs = dedupeJobs(rawJobs);
  if (jobs.length !== rawJobs.length) console.log(`اتشال ${rawJobs.length - jobs.length} إعلان مكرر قبل بناء الملفات`);
  /* العدد المعروض = صفوف data.json كلها (نفس stats.total). المكرر بيتشال من ملفات
     الشُعب بس عشان ما يظهرش مرتين، مش من العدّاد — العدّاد لازم يطابق data.json. */
  const idx = ccIndex(data.country);

  const counts = {};
  const groups = new Map();
  for (const job of jobs) {
    if (job.r) continue;
    const cc = jobCountry(job, idx);
    if (!cc) continue;
    counts[cc] = (counts[cc] || 0) + 1;
    if (!groups.has(cc)) groups.set(cc, []);
    groups.get(cc).push(job);
  }

  const fixedStats = { ...(data.stats || {}), total: rawJobs.length };
  const meta = { ...data, stats: fixedStats, counts, indexBuiltAt: data.generatedAt, total: rawJobs.length };
  delete meta.jobs;
  fs.writeFileSync(path.join(ROOT, 'idx.json'), JSON.stringify(meta));

  const dir = path.join(ROOT, 'c');
  fs.mkdirSync(dir, { recursive: true });
  for (const [cc, list] of groups) {
    fs.writeFileSync(path.join(dir, `${cc}.json`), JSON.stringify({ generatedAt: data.generatedAt, cc, jobs: list }));
  }

  /* all.json: كل الإعلانات بحقول الكارت + url، من غير reqs (27% من حجم data.json)
     ومن غير تكرار كائن v (15 قيمة مختلفة بس لكل 10,673 إعلان → كود رقمي).
     المتطلبات بتتحمّل عند الطلب من d/<أول حرفين من المفتاح>.json */
  const vcodes = [];
  const vmap = new Map();
  const slim = jobs.map((j) => {
    const o = { ...j };
    delete o.reqs;
    if (o.v) {
      const key = JSON.stringify(o.v);
      if (!vmap.has(key)) { vmap.set(key, vcodes.length); vcodes.push(o.v); }
      o.vc = vmap.get(key);
      delete o.v;
    }
    return o;
  });
  fs.writeFileSync(path.join(ROOT, 'all.json'), JSON.stringify({ ...data, stats: fixedStats, total: rawJobs.length, jobs: slim, vcodes, partial: false }));

  /* a/<n>.json: all.json مقسوم شرايح متتابعة بنفس حقول الكارت كاملة.
     الصفحة بتحمّل الأولى وتعرضها، وبعدها التانية وهكذا — فالبحث بيوسّع
     تدريجياً والكارت كامل من أول لحظة (مفيش إعلان ناقص حقل). */
  const CHUNK = 1500;
  const ordered = [...slim].sort((a, b) => String(b.posted || '').localeCompare(String(a.posted || '')));
  const adir = path.join(ROOT, 'a');
  fs.mkdirSync(adir, { recursive: true });
  const nChunks = Math.max(1, Math.ceil(ordered.length / CHUNK));
  for (let i = 0; i < nChunks; i++) {
    fs.writeFileSync(path.join(adir, `${i}.json`), JSON.stringify({ i, jobs: ordered.slice(i * CHUNK, (i + 1) * CHUNK) }));
  }
  fs.writeFileSync(path.join(adir, 'index.json'), JSON.stringify({ generatedAt: data.generatedAt, size: CHUNK, chunks: nChunks, total: rawJobs.length, vcodes }));
  for (const f of fs.readdirSync(adir)) {
    const m = /^(\d+)\.json$/.exec(f);
    if (m && Number(m[1]) >= nChunks) fs.unlinkSync(path.join(adir, f));
  }

  const ddir = path.join(ROOT, 'd');
  fs.mkdirSync(ddir, { recursive: true });
  const shards = new Map();
  for (const j of jobs) {
    const kk = String(j.k || '').slice(0, 2) || '__';
    if (!shards.has(kk)) shards.set(kk, {});
    if (j.reqs && j.reqs.length) shards.get(kk)[j.k || j.url] = j.reqs;
  }
  for (const [kk, m] of shards) fs.writeFileSync(path.join(ddir, `${kk}.json`), JSON.stringify(m));

  /* first.json: أحدث ٣٠٠ إعلان بس، بنفس حقول data.json كاملة، عشان الشاشة الأولى
     تعرض وظائف حقيقية في أقل من ثانية على شبكة موبايل. الباقي بينزل في الخلفية. */
  const byDate = [...jobs].sort((a, b) => String(b.posted || '').localeCompare(String(a.posted || '')));
  const first = byDate.slice(0, 300);
  fs.writeFileSync(path.join(ROOT, 'first.json'), JSON.stringify({ generatedAt: data.generatedAt, partial: true, first: first.length, total: rawJobs.length, jobs: first }));

  /* ملفات دول مالهاش إعلانات النهاردة تتشال، عشان مافيش ملفات قديمة معلّقة. */
  const keep = new Set([...groups.keys()].map((cc) => `${cc}.json`));
  for (const f of fs.readdirSync(dir)) {
    if (/^[A-Z]{2}\.json$/.test(f) && !keep.has(f)) fs.unlinkSync(path.join(dir, f));
  }

  const biggest = [...groups.entries()].sort((a, b) => b[1].length - a[1].length).slice(0, 5);
  return { summary: `idx.json + ${groups.size} ملف دولة · ${jobs.length} إعلان · أكبر الدول: ${biggest.map(([cc, l]) => `${cc} ${l.length}`).join(', ')}`, total: jobs.length };
}

/* لما يشتغل لوحده: node scripts/build-index.mjs */
if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))) {
  const r = buildIndex();
  console.log(r.summary || r);
}
