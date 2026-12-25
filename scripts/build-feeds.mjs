/* build-feeds.mjs — يبني خلاصات RSS من data.json: الكل، عن بُعد، وكل دولة فيها ٣٠ إعلاناً فأكثر.
   لا يحتاج مفاتيح ولا شبكة. التشغيل: node scripts/build-feeds.mjs */
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const BASE = 'https://qalabi.github.io/jobs-site';
const MAX_ITEMS = 30, MIN_COUNTRY = 30;

const data = JSON.parse(readFileSync(join(ROOT, 'data.json'), 'utf8'));
const labels = data.country || {};
const built = new Date(data.generatedAt || Date.now());
const esc = (s) => String(s ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const pub = (j) => { const d = new Date(`${j.posted}T00:00:00Z`); return (isNaN(d) ? built : d); };

const jobs = [...data.jobs].filter((j) => j.t && j.url)
  .sort((a, b) => pub(b) - pub(a));

function item(j) {
  const bits = [j.c, j.loc, j.specAr, j.r ? 'عن بُعد' : '', j.sal ? `الراتب المذكور: ${j.sal}` : ''].filter(Boolean);
  const desc = `${bits.join(' · ')}\nالمصدر الأصلي للإعلان: ${j.url}`;
  return `<item><title>${esc(`${j.t} — ${j.c || ''}`.replace(/ — $/, ''))}</title>`
    + `<link>${esc(`${BASE}/index.html#job=${encodeURIComponent(j.url)}`)}</link>`
    + `<guid isPermaLink="false">${esc(j.k || j.url)}</guid>`
    + `<pubDate>${pub(j).toUTCString()}</pubDate>`
    + (j.specAr ? `<category>${esc(j.specAr)}</category>` : '')
    + `<description>${esc(desc)}</description></item>`;
}
function feed(file, title, about, list) {
  const items = list.slice(0, MAX_ITEMS).map(item).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>`
    + `<title>${esc(title)}</title><link>${BASE}/</link><description>${esc(about)}</description><language>ar</language>`
    + `<lastBuildDate>${built.toUTCString()}</lastBuildDate><atom:link href="${BASE}/feeds/${file}" rel="self" type="application/rss+xml"/>\n${items}\n</channel></rss>\n`;
  writeFileSync(join(ROOT, 'feeds', file), xml);
  return Math.min(list.length, MAX_ITEMS);
}

rmSync(join(ROOT, 'feeds'), { recursive: true, force: true });
mkdirSync(join(ROOT, 'feeds'), { recursive: true });
const rows = [];
rows.push(['all.xml', 'كل الوظائف (الأحدث)', feed('all.xml', 'Wazaef — أحدث الوظائف', 'أحدث الإعلانات من كل الدول، بروابطها الأصلية.', jobs)]);
rows.push(['remote.xml', 'وظائف عن بُعد', feed('remote.xml', 'Wazaef — وظائف عن بُعد', 'أحدث الإعلانات عن بُعد.', jobs.filter((j) => j.r))]);
const byC = {};
for (const j of jobs) for (const c of (j.m || [])) (byC[c] ||= []).push(j);
const countries = Object.entries(byC).filter(([, l]) => l.length >= MIN_COUNTRY).sort((a, b) => b[1].length - a[1].length);
for (const [cc, list] of countries) {
  const name = labels[cc] || cc;
  rows.push([`c-${cc}.xml`, `${name} (${list.length} إعلان)`, feed(`c-${cc}.xml`, `Wazaef — وظائف ${name}`, `أحدث إعلانات ${name}.`, list)]);
}
const li = rows.map(([f, n]) => `<li><a href="${f}">${esc(n)}</a> <code>${BASE}/feeds/${f}</code></li>`).join('\n');
writeFileSync(join(ROOT, 'feeds', 'index.html'), `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>خلاصات RSS للوظائف — Wazaef</title><meta name="description" content="اشترك في خلاصة RSS لوظائف دولة أو للوظائف عن بُعد، وتصلك الجديدة في أي قارئ أخبار.">
<link rel="alternate" type="application/rss+xml" title="Wazaef — أحدث الوظائف" href="all.xml">
<style>body{font:16px/1.7 system-ui,sans-serif;max-width:720px;margin:0 auto;padding:20px;color:#1a1d21;background:#fff}code{display:block;direction:ltr;text-align:left;font-size:12px;color:#5b6470;word-break:break-all}li{margin:0 0 12px}a{color:#0b6b4d}@media(prefers-color-scheme:dark){body{background:#0e1512;color:#f2efe6}code{color:#b4bdb7}a{color:#6fd1a0}}</style></head><body>
<h1>خلاصات RSS للوظائف</h1>
<p>انسخ رابط الخلاصة وأضفه في أي قارئ RSS، فتصلك الوظائف الجديدة بدون ما تفتح الموقع. تتجدد الخلاصات مع تحديث البيانات اليومي، وكل خلاصة فيها أحدث ${MAX_ITEMS} إعلاناً. الضغط على أي إعلان يفتحه في Wazaef، وفيه رابط الإعلان الأصلي.</p>
<p><a href="../">← العودة إلى Wazaef</a> · آخر تحديث: ${built.toISOString().slice(0, 10)}</p>
<ul>${li}</ul></body></html>
`);

/* النسخة الإنجليزية من صفحة الخلاصات — نفس القائمة بأسماء دول إنجليزية من Intl. */
const dnEn = new Intl.DisplayNames(['en'], { type: 'region' });
const rowsEn = rows.map(([f, n]) => {
  const m = /^c-([A-Z]{2})\.xml$/.exec(f);
  if (!m) {
    const map = { 'كل الوظائف (الأحدث)': 'All jobs (newest)', 'وظائف عن بُعد': 'Remote jobs' };
    return [f, map[n] || n];
  }
  const num = (n.match(/(\d+)/) || [])[1] || '0';
  return [f, `${dnEn.of(m[1]) || m[1]} (${num} listings)`];
});
const liEn = rowsEn.map(([f, n]) => `<li><a href="${f}">${esc(n)}</a> <code>${BASE}/feeds/${f}</code></li>`).join('\n');
writeFileSync(join(ROOT, 'feeds', 'index-en.html'), `<!doctype html><html lang="en" dir="ltr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Job RSS feeds — Qataf</title><meta name="description" content="Subscribe to an RSS feed for a country or for remote jobs and get new listings in any news reader.">
<link rel="alternate" type="application/rss+xml" title="Qataf — latest jobs" href="all.xml">
<link rel="canonical" href="${BASE}/feeds/index-en.html"><link rel="alternate" hreflang="ar" href="${BASE}/feeds/"><link rel="alternate" hreflang="en" href="${BASE}/feeds/index-en.html"><link rel="alternate" hreflang="x-default" href="${BASE}/feeds/">
<style>body{font:16px/1.7 system-ui,sans-serif;max-width:720px;margin:0 auto;padding:20px;color:#1a1d21;background:#fff}code{display:block;direction:ltr;text-align:left;font-size:12px;color:#5b6470;word-break:break-all}li{margin:0 0 12px}a{color:#0b6b4d}@media(prefers-color-scheme:dark){body{background:#0e1512;color:#f2efe6}code{color:#b4bdb7}a{color:#6fd1a0}}</style></head><body>
<h1>Job RSS feeds</h1>
<p>Copy a feed link into any RSS reader and new listings reach you without opening the site. The feeds refresh with the daily data update, and each feed holds the latest ${MAX_ITEMS} listings. Clicking a listing opens it on Qataf, with the link to the original advert.</p>
<p><a href="../">← Back to Qataf</a> · Last updated: ${built.toISOString().slice(0, 10)}</p>
<ul>${liEn}</ul></body></html>
`);
console.log(`feeds: ${rows.length} (items per feed ≤ ${MAX_ITEMS})`);
