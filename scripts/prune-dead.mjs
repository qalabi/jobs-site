#!/usr/bin/env node
/**
 * prune-dead.mjs — إزالة الإعلانات الميتة التي لا تستطيع اللوحة تأكيدها.
 *
 * ليه: إعلان على نطاق الشركة نفسها (careers.x.com/…?gh_jid=…) لا يطابق رمز لوحته،
 * فلا يُحدَّث ولا يُنظَّف، ويبقى معروضاً بعد ما صاحبُه يقفله. الزائر بيتقدّم على وظيفة
 * مقفولة ويفقد الثقة في كل وظيفة تانية.
 *
 * القاعدة: لا حذف بلا دليل. السكربت يفتح صفحة الإعلان بنفسه:
 *   404 أو 410 = صاحبه شاله → يتشال (pruned.gone)
 *   403 أو 429 أو أي رمز تاني = مش دليل → يبقى كما هو
 *
 * التشغيل: node scripts/prune-dead.mjs [--dry]
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { buildIndex } from './build-index.mjs';

const ROOT = process.cwd();
const DATA = join(ROOT, 'data.json');
const dry = process.argv.includes('--dry');
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36';
const CONC = 10;
const DEAD = new Set([404, 410]);

const data = JSON.parse(readFileSync(DATA, 'utf8'));

/* المرشحون: إعلان بلا وصف مخزّن — أي الإعلانات التي لا نستطيع تأكيدها من لوحتها. */
const cand = data.jobs.filter((j) => !j.k);
console.error(`مرشحون للفحص: ${cand.length}`);

async function probe(job) {
  try {
    const res = await fetch(job.url, {
      headers: { 'user-agent': UA, accept: 'text/html' },
      redirect: 'follow',
      signal: AbortSignal.timeout(25000),
    });
    try { await res.arrayBuffer(); } catch { /* الجسم مش مهم */ }
    return { job, status: res.status };
  } catch (err) {
    return { job, status: 0, err: err.name || 'err' };
  }
}

const results = [];
let i = 0;
async function worker() {
  while (i < cand.length) {
    const job = cand[i++];
    results.push(await probe(job));
  }
}
await Promise.all(Array.from({ length: CONC }, worker));

const dead = results.filter((r) => DEAD.has(r.status));
const byStatus = {};
for (const r of results) byStatus[r.status] = (byStatus[r.status] || 0) + 1;
console.error(`الرموز: ${JSON.stringify(byStatus)} · ميت: ${dead.length}`);

if (!dead.length) { console.error('لا شيء يُحذف'); process.exit(0); }
const deadUrls = new Set(dead.map((r) => r.job.url));
const before = data.jobs.length;
data.jobs = data.jobs.filter((j) => !deadUrls.has(j.url));

/* إعادة حساب ما يتغيّر بالحذف، بنفس شكل refresh.mjs */
const bySource = {}, byCountry = {}, byType = {};
for (const j of data.jobs) {
  bySource[j.src] = (bySource[j.src] || 0) + 1;
  for (const cc of j.m || []) byCountry[cc] = (byCountry[cc] || 0) + 1;
  const t = j.ct || 'unstated';
  byType[t] = (byType[t] || 0) + 1;
}
data.total = data.jobs.length;
data.stats = {
  ...data.stats,
  total: data.jobs.length,
  bySource,
  byCountry,
  byType,
  countries: Object.keys(byCountry).length,
  remote: data.jobs.filter((j) => j.r).length,
};
data.pruned.gone = (data.pruned.gone || 0) + dead.length;
data.pruned.before = before;
data.pruned.dropped = (data.pruned.dropped || 0) + dead.length;
data.pruned.rule = `${data.pruned.rule} dead-page: the posting's own URL answered 404 or 410 when re-checked, so the employer has taken it down; every other status (403, 429, timeouts) is not evidence and keeps the posting.`;

if (dry) { console.error('تجربة بلا كتابة'); process.exit(0); }
writeFileSync(DATA, `${JSON.stringify(data)}\n`);
console.error(`اتشال ${dead.length} · المتبقي ${data.jobs.length}`);
try { console.error(buildIndex(ROOT)); } catch (err) { console.error(`تعذّر بناء الفهرس: ${err.message}`); }
