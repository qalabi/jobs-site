#!/usr/bin/env node
/**
 * pick-jobs.mjs — اختيار الوظائف التي تتبنى لها صفحة.
 *
 * القاعدة (قرار المالك 1/1): ٤ من ٤ — وصف كامل · شركة · مكان · راتب أو نوع توظيف —
 * ومنشورة آخر ٣٠ يوم، ورابطها على صاحب العمل مش على مجمّع.
 * التوزيع: سقف لكل شركة عشان الصفحات ما تبقاش كلها شركة واحدة، وأولوية للوظائف
 * اللي فيها راتب معلن عشان الصفحة تورّي رقم حقيقي.
 *
 * التشغيل: node scripts/pick-jobs.mjs --count 100 [--per-company 6]
 */
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = process.cwd();
const arg = (n, d) => {
  const i = process.argv.indexOf(`--${n}`);
  return i > -1 ? Number(process.argv[i + 1]) : d;
};
const COUNT = arg('count', 100);
const PER_COMPANY = arg('per-company', 6);
const MAX_AGE_DAYS = arg('days', 30);

const data = JSON.parse(readFileSync(join(ROOT, 'data.json'), 'utf8'));
const desc = {};
for (const f of readdirSync(join(ROOT, 'desc'))) {
  if (!f.endsWith('.json')) continue;
  Object.assign(desc, JSON.parse(readFileSync(join(ROOT, 'desc', f), 'utf8')));
}

const today = new Date('2027-01-01T00:00:00Z');
const ageDays = (iso) => Math.round((today - new Date(`${iso}T00:00:00Z`)) / 86400000);
const text = (j) => (desc[j.k] || '').trim();
const ok = (j) => Boolean(j.k) && text(j).length >= 300 && (j.c || '').trim() && ((j.loc || '').trim() || j.r)
  && Boolean((j.sal || '').trim() || j.ct || (j.jt || []).length)
  && (j.posted || '') && ageDays(j.posted) <= MAX_AGE_DAYS
  && j.src !== 'jooble' && (j.v || {}).kind !== 'aggregator';

const pool = data.jobs.filter(ok);
const score = (j) => ((j.sal || '').trim() ? 100 : 0) + (text(j).length > 1500 ? 20 : 0) + (ageDays(j.posted) <= 14 ? 10 : 0);

/* جولة أولى: الأفضل في كل شركة، ثم جولة ثانية لحد ما نوصل العدد. */
const byCompany = new Map();
for (const j of pool) {
  const c = j.c.trim();
  if (!byCompany.has(c)) byCompany.set(c, []);
  byCompany.get(c).push(j);
}
for (const list of byCompany.values()) list.sort((a, b) => score(b) - score(a));

const picked = [];
const per = new Map();
for (let round = 0; round < PER_COMPANY && picked.length < COUNT; round += 1) {
  for (const [c, list] of byCompany) {
    if (picked.length >= COUNT) break;
    if ((per.get(c) || 0) > round) continue;
    const next = list.find((j) => !picked.includes(j));
    if (!next) continue;
    picked.push(next);
    per.set(c, (per.get(c) || 0) + 1);
  }
}

const out = picked.map((j) => ({
  k: j.k,
  t: j.t,
  c: j.c,
  loc: j.loc || (j.r ? 'عن بُعد' : ''),
  ct: j.ct || (j.jt || [])[0] || '',
  sal: j.sal || '',
  cur: j.cur || '',
  posted: j.posted,
  url: j.url,
  spec: j.specAr || '',
  m: j.m || [],
  src: j.src,
  chars: text(j).length,
  text: text(j),
}));
writeFileSync(join(ROOT, 'data', 'picked.json'), `${JSON.stringify(out, null, 1)}\n`);
console.error(`اتختار ${out.length} من ${pool.length} مرشح · شركات ${new Set(out.map((j) => j.c)).size} · براتب ${out.filter((j) => j.sal).length}`);
