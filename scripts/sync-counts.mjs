#!/usr/bin/env node
/**
 * sync-counts.mjs — الأرقام المكتوبة في نص الصفحات تتولّد من data.json.
 *
 * ليه: الصفحة الرئيسية كانت بتعرض ١٠٬٤٥٨ (من data.json) وجنبها ١٠٬٦١٩ (نص ثابت
 * متجمّد من ٣٠/١٢) — رقمين لنفس الحاجة على نفس الشاشة. والأسوأ: الرقم الثابت مكتوب
 * في ٢٦ ملف (١٢ لغة × صفحتين + صفحات أخرى)، فأي تحديث يدوي بيسيب الباقي قديم.
 *
 * الطريقة: نقرا آخر أرقام كتبناها من data/counts.json، نحسب الجديدة من data.json،
 * ونستبدل القديم بالجديد في السطور اللي فيها الرقم القديم فقط. وبعدها نتأكد إن
 * مفيش رقم قديم فاضل في أي ملف، وإن مجموع التفصيل يساوي الإجمالي.
 *
 * التشغيل: node scripts/sync-counts.mjs [--dry]
 */
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = process.cwd();
const DRY = process.argv.includes('--dry');
const data = JSON.parse(readFileSync(join(ROOT, 'data.json'), 'utf8'));
const jobs = data.jobs;

const mlist = (j) => {
  const m = j.m;
  if (Array.isArray(m)) return m;
  if (typeof m === 'string') { try { return JSON.parse(m.replace(/'/g, '"')); } catch { return []; } }
  return [];
};
const num = (n) => n.toLocaleString('en-US');
const hasCur = (s) => /[£€$]|\b(EUR|USD|GBP|AED|SAR|EGP|CAD|AUD)\b/.test(s || '');

const withCountry = jobs.filter((j) => mlist(j).length).length;
const remoteOnly = jobs.filter((j) => j.r && !mlist(j).length).length;
const noLoc = jobs.filter((j) => !mlist(j).length && !j.r).length;
const total = jobs.length;
const countries = new Set(jobs.flatMap(mlist)).size;
const countrySum = jobs.reduce((a, j) => a + mlist(j).length, 0);
const sal = jobs.filter((j) => (j.sal || '').trim());
const salCount = sal.length;
const salPct = Math.round((salCount / total) * 100);
const curCount = sal.filter((j) => hasCur(j.sal)).length;
const curPct = Math.round((curCount / salCount) * 100);

/* التفصيل لازم يساوي الإجمالي، وإلا الرقم في الصفحة بيكدب */
if (withCountry + remoteOnly + noLoc !== total) {
  console.error(`✗ التفصيل مش مطابق: ${withCountry} + ${remoteOnly} + ${noLoc} = ${withCountry + remoteOnly + noLoc} ≠ ${total}`);
  process.exit(1);
}

const next = {
  total, withCountry, remoteOnly, noLoc, countries, countrySum,
  salCount, salPct, curCount, curPct,
};
const prevPath = join(ROOT, 'data/counts.json');
const prev = existsSync(prevPath) ? JSON.parse(readFileSync(prevPath, 'utf8')) : {
  total: 10619, withCountry: 9833, remoteOnly: 298, noLoc: 488, countries: 124, countrySum: 19516,
  salCount: 2592, salPct: 24, curCount: 2446, curPct: 94,
};

const pairs = Object.keys(next)
  .filter((k) => prev[k] !== undefined && String(prev[k]) !== String(next[k]))
  .map((k) => [num(prev[k]), num(next[k])]);

if (!pairs.length) { console.log('كل الأرقام مطابقة — مفيش حاجة تتغيّر.'); process.exit(0); }

/* استبدال في حدود الرقم: ٢٩٨ ما تلمسش ٢٬٩٨٠ */
const tokenRe = (old) => new RegExp(`(?<![\\d,])${old.replace(/,/g, ',')}(?![\\d,])`, 'g');

const files = readdirSync(ROOT).filter((f) => f.endsWith('.html'))
  .concat(readdirSync(ROOT).filter((d) => /^[a-z]{2}$/.test(d) && existsSync(join(ROOT, d)))
    .flatMap((d) => readdirSync(join(ROOT, d)).filter((f) => f.endsWith('.html')).map((f) => `${d}/${f}`)));

let touched = 0;
let lines = 0;
const staleLeft = [];
for (const f of files) {
  const p = join(ROOT, f);
  const src = readFileSync(p, 'utf8');
  let changed = false;
  const out = src.split('\n').map((line) => {
    if (!pairs.some(([o]) => tokenRe(o).test(line))) return line;
    let l = line;
    for (const [o, n] of pairs) l = l.replace(tokenRe(o), n);
    if (l !== line) { changed = true; lines += 1; }
    return l;
  }).join('\n');
  if (changed) {
    touched += 1;
    if (!DRY) writeFileSync(p, out);
    for (const [o] of pairs) if (tokenRe(o).test(out)) staleLeft.push(`${f}: ${o}`);
  }
}

/* نسبة العملة ممكن تتغيّر لوحدها */
if (prev.curPct !== next.curPct) {
  for (const f of files) {
    const p = join(ROOT, f);
    const src = readFileSync(p, 'utf8');
    if (!src.includes(`${num(next.curCount)}`)) continue;
    const out = src.replace(new RegExp(`${prev.curPct}%`, 'g'), `${next.curPct}%`);
    if (out !== src) { if (!DRY) writeFileSync(p, out); touched += 1; }
  }
}

if (!DRY) writeFileSync(prevPath, `${JSON.stringify(next, null, 1)}\n`);
console.log(`اتغيّر: ${pairs.map(([o, n]) => `${o}→${n}`).join(' · ')}`);
console.log(`ملفات اتعدّلت: ${touched} · سطور: ${lines}${DRY ? ' (تجربة)' : ''}`);
console.log(`الإجمالي ${num(total)} = ${num(withCountry)} + ${num(remoteOnly)} + ${num(noLoc)} · دول ${countries} · براتب ${num(salCount)} (${salPct}%) · بعملة معروفة ${num(curCount)} (${curPct}%)`);
if (staleLeft.length) { console.log('✗ أرقام قديمة فاضلة:'); staleLeft.slice(0, 10).forEach((x) => console.log('  ', x)); process.exit(1); }
console.log('صفر رقم قديم فاضل.');
