#!/usr/bin/env node
/**
 * backfill-desc.mjs — استرجاع وصف الإعلانات اللي اتضاع منها.
 *
 * المشكلة: إعلان «منقول» من تشغيل سابق بيوصل بدون حقل d (لأن d بيتشال بعد ما
 * يتحفظ في desc/)، فالشفرة القديمة كانت بتمسح مفتاح k كمان، والوصف يضيع نهائياً.
 *
 * السكربت ده: لأي إعلان بدون k، بيحسب المفتاح من الرابط (نفس قاعدة refresh.mjs)
 * وبيقرأ صفحة الإعلان نفسها وبيستخرج الوصف من JobPosting JSON-LD، وبيحفظه في desc/.
 * الإعلان اللي صفحته ميتة بيتسجّل في pruned.gone مع الرقم اللي رجع.
 *
 * التشغيل: node scripts/backfill-desc.mjs [--dry] [--limit N]
 */
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

const ROOT = process.cwd();
const DESC_DIR = join(ROOT, 'desc');
const DATA = join(ROOT, 'data.json');
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36';
const dry = process.argv.includes('--dry');
const limIdx = process.argv.indexOf('--limit');
const LIMIT = limIdx > -1 ? Number(process.argv[limIdx + 1]) : Infinity;
const CONC = 8;

const jobKey = (url) => createHash('sha1').update(String(url || '')).digest('hex').slice(0, 8);
const decode = (s) => String(s || '')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
  .replace(/&#39;|&apos;/g, "'").replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
const strip = (html) => decode(String(html || '')
  .replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ')
  .replace(/<\/(p|div|li|h[1-6]|tr|section)>/gi, '\n')
  .replace(/<br\s*\/?>/gi, '\n')
  .replace(/<li[^>]*>/gi, '• ')
  .replace(/<[^>]+>/g, ' '))
  .replace(/[ \t\u00a0]+/g, ' ')
  .replace(/\n{3,}/g, '\n\n')
  .trim();

/* الوصف من JSON-LD JobPosting، وإلا من <main>/<article>. */
function extract(html) {
  const blocks = [...String(html).matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)];
  for (const b of blocks) {
    let data;
    try { data = JSON.parse(b[1].trim()); } catch { continue; }
    const arr = Array.isArray(data) ? data : (data['@graph'] || [data]);
    for (const node of arr) {
      if (!node || typeof node !== 'object') continue;
      const type = String(node['@type'] || '');
      if (!/JobPosting/i.test(type)) continue;
      const text = strip(node.description || '');
      if (text.length >= 200) {
        return {
          text,
          title: node.title || '',
          company: node.hiringOrganization?.name || '',
          posted: (node.datePosted || '').slice(0, 10),
          validThrough: (node.validThrough || '').slice(0, 10),
          salary: node.baseSalary ? JSON.stringify(node.baseSalary).slice(0, 200) : '',
          employmentType: [].concat(node.employmentType || []).join(', '),
          location: node.jobLocation?.address
            ? [node.jobLocation.address.addressLocality, node.jobLocation.address.addressRegion, node.jobLocation.address.addressCountry?.name || node.jobLocation.address.addressCountry]
              .filter(Boolean).join(', ')
            : '',
        };
      }
    }
  }
  const m = String(html).match(/<(main|article)[^>]*>([\s\S]{400,}?)<\/\1>/i);
  if (m) {
    const text = strip(m[2]);
    if (text.length >= 300) return { text, title: '', company: '', posted: '', validThrough: '', salary: '', employmentType: '', location: '' };
  }
  return null;
}

async function fetchJob(job) {
  const res = await fetch(job.url, {
    headers: { 'user-agent': UA, accept: 'text/html,application/xhtml+xml', 'accept-language': 'en' },
    redirect: 'follow',
    signal: AbortSignal.timeout(30000),
  });
  if (!res.ok) return { job, status: res.status };
  const html = await res.text();
  return { job, status: res.status, got: extract(html), bytes: html.length };
}

const data = JSON.parse(readFileSync(DATA, 'utf8'));
const shards = {};
for (const f of readdirSync(DESC_DIR).filter((x) => x.endsWith('.json'))) {
  shards[f[0]] = JSON.parse(readFileSync(join(DESC_DIR, f), 'utf8'));
}
const haveDesc = (k) => Boolean(shards[k[0]] && shards[k[0]][k]);

const todo = [];
for (const job of data.jobs) {
  if (job.k && haveDesc(job.k)) continue;
  const k = job.k || jobKey(job.url);
  if (haveDesc(k)) { job.k = k; continue; }     // النص لسه في desc/ — نرجّع المفتاح بس
  todo.push({ job, k });
}
console.error(`بلا وصف: ${todo.length} (منهم ${data.jobs.filter((j) => !j.k).length} بلا مفتاح)`);
if (dry) process.exit(0);

const got = { ok: 0, dead: {}, thin: 0, err: {} };
let cursor = 0;
async function worker() {
  while (cursor < todo.length && got.ok + Object.values(got.dead).reduce((a, b) => a + b, 0) + got.thin < LIMIT * 10) {
    const item = todo[cursor++];
    if (!item) return;
    try {
      const r = await fetchJob(item.job);
      if (r.status !== 200) { got.dead[r.status] = (got.dead[r.status] || 0) + 1; item.job._st = r.status; continue; }
      if (!r.got) { got.thin += 1; item.job._st = 'thin'; continue; }
      const k = item.k;
      (shards[k[0]] = shards[k[0]] || {})[k] = r.got.text;
      item.job.k = k;
      delete item.job._st;
      // تصحيح حقول ناقصة من الـJSON-LD نفسه (مصدر الشركة، لا تخمين)
      if (r.got.company && !item.job.c) item.job.c = r.got.company;
      if (r.got.location && !item.job.loc) item.job.loc = r.got.location;
      if (r.got.posted && !item.job.posted) item.job.posted = r.got.posted;
      if (r.got.validThrough) item.job.vt = r.got.validThrough;
      if (r.got.employmentType && !item.job.ct) item.job.ct = r.got.employmentType.split(',')[0].trim().toLowerCase();
      got.ok += 1;
    } catch (err) {
      const k = err.name || 'err';
      got.err[k] = (got.err[k] || 0) + 1;
    }
    if ((got.ok + got.thin) % 25 === 0) console.error(`  … ${got.ok} وصف رجع`);
  }
}
await Promise.all(Array.from({ length: CONC }, worker));

console.error(`وصف رجع: ${got.ok} · صفحة قصيرة/بلا JSON-LD: ${got.thin} · صفحات ميتة: ${JSON.stringify(got.dead)} · أخطاء: ${JSON.stringify(got.err)}`);

let changed = 0;
for (const ch of Object.keys(shards).sort()) {
  const ordered = {};
  for (const k of Object.keys(shards[ch]).sort()) ordered[k] = shards[ch][k];
  const out = JSON.stringify(ordered);
  const p = join(DESC_DIR, `${ch}.json`);
  try { if (readFileSync(p, 'utf8') === out) continue; } catch { /* ملف جديد */ }
  writeFileSync(p, out);
  changed += 1;
}
const still = data.jobs.filter((j) => !j.k || !haveDesc(j.k)).length;
data.descriptions.count = data.jobs.filter((j) => j.k && haveDesc(j.k)).length;
if (!dry) writeFileSync(DATA, `${JSON.stringify(data)}\n`);
console.error(`ملفات وصف اتغيّرت: ${changed} · إعلانات بلا وصف الآن: ${still} · عدّاد الوصف: ${data.descriptions.count}`);
