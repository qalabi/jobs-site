#!/usr/bin/env node
/**
 * slots.mjs — كام مكان فاضي وكام مرشح جاهز.
 *
 * السياسة (قرار المالك 1/1): العدد يفضل ثابت — الوظيفة اللي تقفل تتشال، واللي تتفتح
 * وعندها وصف كامل تاخد مكانها في نفس التشغيل. التجميد على التوسّع، مش على الحياة.
 *
 * السكربت بيقول للوكيل اللي بيشغّل الصيانة اليومية: عندك N مكان فاضي، ودي أفضل M
 * مرشح يستحقوا المكان (٤ من ٤ + لينك صاحب عمل + نافذة ٣٠ يوم + ليهم وصف).
 *
 * التشغيل: node scripts/slots.mjs
 */
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = process.cwd();
const data = JSON.parse(readFileSync(join(ROOT, 'data.json'), 'utf8'));
const picked = JSON.parse(readFileSync(join(ROOT, 'data/picked.json'), 'utf8'));
const ar = JSON.parse(readFileSync(join(ROOT, 'data/jobs-ar.json'), 'utf8'));
const desc = {};
for (const f of readdirSync(join(ROOT, 'desc'))) {
  if (f.endsWith('.json')) Object.assign(desc, JSON.parse(readFileSync(join(ROOT, 'desc', f), 'utf8')));
}
const live = new Map(data.jobs.map((j) => [j.k, j]));
const built = new Set(readdirSync(join(ROOT, 'job')).filter((d) => /^[a-f0-9]{8}$/.test(d)));

const dead = [...built].filter((k) => !live.has(k));
const missing = picked.filter((j) => live.has(j.k) && !ar[j.k]);
const now = new Date();
const age = (iso) => Math.round((now - new Date(`${iso}T00:00:00Z`)) / 86400000);
const agg = (u) => /jooble\.org|adzuna\.|indeed\.|linkedin\./.test(u || '');

const cand = data.jobs.filter((j) => j.k && !built.has(j.k) && !agg(j.url)
  && (desc[j.k] || '').trim().length >= 300 && (j.c || '').trim()
  && ((j.loc || '').trim() || j.r)
  && ((j.sal || '').trim() || j.ct || (j.jt || []).length)
  && j.posted && age(j.posted) <= 30 && j.src !== 'jooble');

console.log(`صفحات مبنية: ${built.size}`);
console.log(`وظايف قفلت وصفحاتها لسه موجودة (هتتشال في البناء): ${dead.length}${dead.length ? ` — ${dead.slice(0, 8).join(' ')}` : ''}`);
console.log(`وظايف مختارة ومفيش لها ترجمة عربية: ${missing.length}`);
console.log(`أماكن مطلوب ملؤها: ${dead.length + missing.length}`);
console.log(`مرشحون جاهزون (وصف كامل · لينك صاحب عمل · آخر ٣٠ يوم): ${cand.length}`);
const byCompany = {};
for (const j of cand) byCompany[j.c] = (byCompany[j.c] || 0) + 1;
console.log(`  على ${Object.keys(byCompany).length} شركة — أعلاها: ${Object.entries(byCompany).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([c, n]) => `${c} ${n}`).join(' · ')}`);
for (const j of cand.slice(0, 8)) {
  console.log(`  • ${j.k} | ${j.c} | ${j.t.slice(0, 52)} | ${(j.loc || '').slice(0, 26)} | ${j.sal || j.ct || ''}`);
}
