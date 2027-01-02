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
 *   403 أو 429 أو أي رمز تاني = مش دليل على الموت بحد ذاته
 *
 * ودليل تاني مسموح، لأن الـ403 كتير منه حماية بوتات مش إغلاق:
 *   الإعلان على نطاق الشركة بيحمل `gh_jid=<رقم>`، والرقم ده هو نفسه رقم الإعلان في
 *   لوحة Greenhouse العامة للشركة. فبنجيب اللوحة (JSON عام، مش بيتحجب) ونشوف الرقم
 *   موجود فيها ولا لأ:
 *     موجود    → الإعلان حيّ مهما كان رمز صفحته (بيتحفظ)
 *     مش موجود → الشركة شالته (pruned.boardGone) — دليل، مش شك
 *   ولو اللوحة نفسها ما اتجابتش أو اسم الشركة مش مطابق → مش دليل، يبقى كما هو.
 *   أي رمز غير 404/410 ومعاه لوحة مش متاحة = يبقى. مفيش حذف على الشك.
 *
 * التشغيل: node scripts/prune-dead.mjs [--dry]
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { buildIndex } from './build-index.mjs';
import { BOARDS } from './boards.mjs';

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

/* لوحة Greenhouse العامة: هل الإعلان لسه معروض عند الشركة؟ */
const GH_JID = /[?&]gh_jid=(\d+)/;
const norm = (x) => String(x || '').toLowerCase().replace(/[^a-z0-9]/g, '');
const hostOf = (u) => { try { return new URL(u).host.replace(/^www\./, ''); } catch { return ''; } };
const boardCache = new Map();

function tokenFor(job) {
  const host = hostOf(job.url);
  const labs = host.split('.');
  const byName = BOARDS.greenhouse.find((b) => norm(b.n) === norm(job.c));
  if (byName) return byName.t;
  return /^(careers|jobs|boards|apply)$/i.test(labs[0]) ? labs[1] : labs[0];
}

/* بنجيب اللوحة مرة لكل شركة، ونتأكد إنها هي نفسها: لازم لينك واحد على الأقل
   جوّاها يكون على نفس نطاق إعلاناتنا. غير كده التوكن غلط ومش دليل. */
async function boardOf(tok, host) {
  const key = `${tok}|${host}`;
  if (boardCache.has(key)) return boardCache.get(key);
  let out = null;
  try {
    const res = await fetch(`https://boards-api.greenhouse.io/v1/boards/${tok}/jobs?content=false`, {
      headers: { 'user-agent': UA, accept: 'application/json' },
      signal: AbortSignal.timeout(20000),
    });
    if (res.ok) {
      const body = await res.json();
      const jobs = Array.isArray(body.jobs) ? body.jobs : [];
      const hosts = new Set(jobs.map((x) => hostOf(x.absolute_url || '')).filter(Boolean));
      const nameOk = body.name && (norm(body.name).includes(norm(host.split('.')[0])) || norm(host).includes(norm(body.name)));
      if (hosts.has(host) || nameOk) out = { set: new Set(jobs.map((x) => String(x.id))), size: jobs.length };
    }
  } catch { /* اللوحة ما اتجابتش */ }
  boardCache.set(key, out);
  return out;
}

/* بيرجّع true = حيّ · false = متشال · null = مش دليل */
async function boardSaysLive(job) {
  const m = job.url.match(GH_JID);
  if (!m) return null;
  const board = await boardOf(tokenFor(job), hostOf(job.url));
  if (!board) return null;
  return board.set.has(m[1]);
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

/* الإعلانات اللي صفحتها مش ٤٠٤/٤١٠: نشوف لوحة شركتها */
const undecided = results.filter((r) => !DEAD.has(r.status));
const boardGone = [], boardLive = [];
for (const r of undecided) {
  const live = await boardSaysLive(r.job);
  if (live === false) boardGone.push(r);
  else if (live === true) boardLive.push(r);
}

const dead = [...results.filter((r) => DEAD.has(r.status)), ...boardGone];
const byStatus = {};
for (const r of results) byStatus[r.status] = (byStatus[r.status] || 0) + 1;
console.error(`الرموز: ${JSON.stringify(byStatus)} · ميت بصفحة: ${results.filter((r) => DEAD.has(r.status)).length} · متشال بلوحته: ${boardGone.length} · متأكد حيّ: ${boardLive.length} · مش دليل: ${undecided.length - boardGone.length - boardLive.length}`);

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
data.pruned.boardGone = (data.pruned.boardGone || 0) + boardGone.length;
data.pruned.before = before;
data.pruned.dropped = (data.pruned.dropped || 0) + dead.length;
data.pruned.rule = `${data.pruned.rule} board-gone: a posting whose URL carries gh_jid is checked against its employer's public Greenhouse board; if the id is not on the board the employer has closed it (${boardGone.length} this run). A resolvable board that still lists the id keeps the posting alive even when the page answers 403. Unreachable board or mismatched company name is not evidence. dead-page: the posting's own URL answered 404 or 410 when re-checked, so the employer has taken it down; every other status (403, 429, timeouts) is not evidence and keeps the posting.`;

if (dry) { console.error('تجربة بلا كتابة'); process.exit(0); }
writeFileSync(DATA, `${JSON.stringify(data)}\n`);
console.error(`اتشال ${dead.length} · المتبقي ${data.jobs.length}`);
try { console.error(buildIndex(ROOT)); } catch (err) { console.error(`تعذّر بناء الفهرس: ${err.message}`); }
