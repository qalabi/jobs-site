#!/usr/bin/env node
/**
 * clean-harakat.mjs — يشيل الحركات من النص الظاهر للزائر ويسيب الشدة.
 *
 * ليه: الحركة (فتحة/ضمة/كسرة/سكون/تنوين) بتتكسر على الخط الصغير في الكروت والقوايم،
 * فالكلمة تطلع حروف مقطّعة. الشدة بتترسم بثبات فمسموحة.
 *
 * المرحلة ١ (ده الملف): العناوين والملخصات اللي بتظهر في الكروت والقوايم،
 * ونصوص الواجهة (أزرار، ليدات، شرائح، سطر الراتب). متطلبات الوظيفة (حقل r) متسيّبة
 * للمرحلة ٢ لأنها بتظهر في جسم الصفحة بخط أكبر.
 *
 * التشغيل: node scripts/clean-harakat.mjs [--dry]
 */
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';

const dry = process.argv.includes('--dry');
const HARAKA = /[\u064B-\u0650\u0652]/g; // تنوين + فتحة + ضمة + كسرة + سكون (الشدة 0651 مستثناة)
const strip = (s) => s.replace(HARAKA, '');
const countIn = (s) => (s.match(HARAKA) || []).length;

const report = [];

/* ١) ملفات JSON: نحقول الحقول المحددة بس */
function jsonFile(path, fields) {
  const raw = readFileSync(path, 'utf8');
  const data = JSON.parse(raw);
  let n = 0, vals = 0;
  const walk = (node) => {
    if (Array.isArray(node)) return node.forEach(walk);
    if (node && typeof node === 'object') {
      for (const [k, v] of Object.entries(node)) {
        if (typeof v === 'string' && fields.includes(k)) {
          const c = countIn(v);
          if (c) { n += c; vals += 1; if (!dry) node[k] = strip(v); }
        } else walk(v);
      }
    }
  };
  walk(data);
  if (n && !dry) writeFileSync(path, `${JSON.stringify(data)}\n`);
  report.push({ path, kind: 'json', chars: n, values: vals });
}

/* ٢) ملفات نصية: كل الحركات اللي فيها نص عربي ظاهر */
function textFile(path) {
  if (!existsSync(path)) return;
  const raw = readFileSync(path, 'utf8');
  const n = countIn(raw);
  if (!n) { report.push({ path, kind: 'text', chars: 0, values: 0 }); return; }
  if (!dry) writeFileSync(path, strip(raw));
  report.push({ path, kind: 'text', chars: n, values: n });
}

/* البيانات: العناوين والملخصات المعروضة + سطر الراتب/الساعات/المدة في الكارت */
jsonFile('data/jobs-ar.json', ['t', 's']);
jsonFile('data.json', ['sal', 'hrs', 'dur']);
for (const f of readdirSync('data').filter((x) => x.endsWith('.json')).map((x) => `data/${x}`)) {
  if (f === 'data/jobs-ar.json' || f === 'data/counts.json') continue;
  jsonFile(f, ['t', 's', 'locAr', 'label', 'ar', 'en', 'v', 'title', 'desc', 'name', 'note']);
}
jsonFile('data/counts.json', ['t', 's', 'ar', 'en', 'v', 'label']);

/* نصوص الواجهة والتوليد: كل ملفات السكربتات والواجهة */
for (const f of readdirSync('scripts').filter((x) => x.endsWith('.mjs')).map((x) => `scripts/${x}`)) textFile(f);
for (const f of [
  'app.js', 'employer.js', 'tools.js', 'features.js', 'places.js', 'providers.js', 'account.js',
  'index.html', 'index-en.html', 'country.html', 'country-en.html', 'specialty.html', 'remote.html',
  'salaries.html', 'saved.html', 'cover.html', 'cover-en.html', 'post.html', 'post-en.html', 'company.html',
]) textFile(f);

const changed = report.filter((r) => r.chars > 0);
console.log(`ملفات اتغيّرت: ${changed.length} · حركات اتشالت: ${changed.reduce((a, r) => a + r.chars, 0)}`);
for (const r of changed.sort((a, b) => b.chars - a.chars)) console.log(`  ${r.path}: ${r.chars}`);
if (dry) console.log('تجربة بلا كتابة');
