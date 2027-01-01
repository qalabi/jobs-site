#!/usr/bin/env node
/**
 * clean-links.mjs — الروابط الداخلية تروح على صفحات نظيفة، مش على باراميتر.
 *
 * ليه: جوجل بيلاقي الروابط اللي إحنا بنوزّعها. لو وزّعنا `country.html?c=AE`،
 * بيلاقي ١٢٩ رابط بباراميتر ويسيب الصفحات النظيفة `/job/country/AE/`. الرابط
 * اللي بيتوزّع هو اللي بيتزحف.
 *
 * اللي بيعمله:
 *  ١) يضيف بلوك روابط ثابت (server-rendered) في `country.html` لكل صفحة دولة نظيفة،
 *     وفي `specialty.html` لكل صفحة تخصص.
 *  ٢) يحوّل روابط `index.html?remote=1&spec=<اسم>` في صفحات remote إلى `/job/spec/<slug>/`.
 *  البلوك بيتولّد من صفحات البناء نفسها، فما يبقاش فيه لينك لدولة أو تخصص مش موجود.
 *
 * التشغيل: node scripts/clean-links.mjs   (وبيتنادى في آخر build-job-pages)
 */
import { readFileSync, writeFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { CC_AR } from './places-ar.mjs';

const ROOT = process.cwd();
const START = '<!-- clean-links:start -->';
const END = '<!-- clean-links:end -->';
const specSlug = (sp) => Buffer.from(sp).toString('hex').slice(0, 24);
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const countries = existsSync(join(ROOT, 'job/country')) ? readdirSync(join(ROOT, 'job/country')).filter((d) => /^[A-Z]{2}$/.test(d)) : [];
const specs = existsSync(join(ROOT, 'job/spec')) ? readdirSync(join(ROOT, 'job/spec')).filter((d) => /^[a-f0-9]+$/.test(d)) : [];

/* اسم التخصص من صفحته: نقراه من العنوان h1 */
const specNames = new Map();
for (const s of specs) {
  const html = readFileSync(join(ROOT, 'job/spec', s, 'index.html'), 'utf8');
  const m = html.match(/<h1>([^<]+)<\/h1>/);
  specNames.set(s, m ? m[1].replace(/^وظائف\s*/, '').trim() : s);
}

function block({ title, items, hrefOf, labelOf, note }) {
  return `${START}
<section class="block" id="clean-links">
<h2>${esc(title)}</h2>
<p class="note">${esc(note)}</p>
<ul style="list-style:none;padding:0;display:flex;flex-wrap:wrap;gap:.4rem .9rem">
${items.map((x) => `<li><a href="${hrefOf(x)}">${esc(labelOf(x))}</a></li>`).join('\n')}
</ul>
</section>
${END}`;
}

function inject(file, html) {
  const p = join(ROOT, file);
  if (!existsSync(p)) return false;
  let s = readFileSync(p, 'utf8');
  const re = new RegExp(`${START}[\\s\\S]*?${END}`);
  if (re.test(s)) s = s.replace(re, html);
  else if (s.includes('</main>')) s = s.replace('</main>', `${html}\n</main>`);
  else return false;
  writeFileSync(p, s);
  return true;
}

let n = 0;
if (countries.length) {
  n += inject('country.html', block({
    title: 'صفحات الدول بالوظايف المختارة',
    items: countries.sort(),
    hrefOf: (cc) => `job/country/${cc}/`,
    labelOf: (cc) => `وظائف في ${CC_AR[cc] || cc}`,
    note: 'روابط مباشرة لصفحات الدول — كل واحدة فيها وظايف بإعلان كامل. (البلد اللي مالوش صفحة هنا معناه إن وظايفه لسه من غير إعلان كامل عندنا.)',
  })) ? 1 : 0;
}
if (specs.length) {
  n += inject('specialty.html', block({
    title: 'صفحات التخصصات بالوظايف المختارة',
    items: [...specNames.keys()].sort(),
    hrefOf: (s) => `job/spec/${s}/`,
    labelOf: (s) => `وظائف ${specNames.get(s)}`,
    note: 'روابط مباشرة لصفحات التخصصات — كل واحدة فيها وظايف بإعلان كامل ولينك تقديم على صاحب العمل.',
  })) ? 1 : 0;
}

/* روابط الباراميتر في صفحات remote → صفحات التخصص النظيفة */
const specByName = new Map([...specNames].map(([slug, name]) => [name.trim(), slug]));
let rew = 0;
for (const f of readdirSync(ROOT).filter((x) => /^remote(-en)?\.html$/.test(x) || /^(fr|es|de|pt|ru|zh|hi|id|tr|ur)\/remote\.html$/.test(x))) {
  const p = join(ROOT, f);
  let s = readFileSync(p, 'utf8');
  const before = s;
  s = s.replace(/href="(?:https:\/\/qalabi\.github\.io\/jobs-site\/)?index\.html\?remote=1(?:&amp;|&)spec=([^"&]+)[^"]*"/g, (m, enc) => {
    let name = enc;
    try { name = decodeURIComponent(enc); } catch { /* سايبه زي ما هو */ }
    const slug = specByName.get(name.trim());
    return slug ? `href="${'../'.repeat(f.includes('/') ? 1 : 0)}job/spec/${slug}/"` : m;
  });
  if (s !== before) { writeFileSync(p, s); rew += 1; }
}

console.log(`بلوكات روابط نظيفة: ${n} · صفحات remote اتعدّلت: ${rew} · دول ${countries.length} · تخصصات ${specs.length}`);
