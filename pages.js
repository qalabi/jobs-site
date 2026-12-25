/* صفحات الخدمات والترويج: الترجمة والتبديل بين العربية والإنجليزية،
   وبناء نص الطلب وإرساله إلى خدمة النماذج (Web3Forms) بالمفتاح العام. */
const LANG_KEY = 'jobs:lang:v1';
let LANG = 'ar';
let _stored = null;
try { const v = localStorage.getItem(LANG_KEY); if (v === 'en' || v === 'ar') { LANG = v; _stored = v; } } catch { /* التخزين غير متاح */ }
if (!_stored) { try { const d = document.documentElement.getAttribute('lang'); if (d === 'en' || d === 'ar') LANG = d; } catch (e) {} }
/* ?lang=en|ar في الرابط يغلب المحفوظ: اللينك الإنجليزي يفتح إنجليزي لأي زائر جديد. */
try {
  const _q = new URLSearchParams(location.search).get('lang');
  if (_q === 'en' || _q === 'ar') { LANG = _q; try { localStorage.setItem(LANG_KEY, _q); } catch (e) {} }
} catch (e) {}


const el = (id) => document.getElementById(id);
const tr = (k, ...a) => {
  const v = (T[LANG] || T.ar)[k];
  return typeof v === 'function' ? v(...a) : (v == null ? k : v);
};

const T = {
  ar: { legal: '© 2026 Qataf — جميع الحقوق محفوظة. يُمنع نسخ الموقع أو تصميمه أو بياناته أو إعادة نشره دون إذن كتابي.',
    brand: 'قطاف',
    back: 'رجوع للوظائف',
    foot: 'الطلب بيتبعت من الصفحة على طول، ومفيش دفع على الموقع.',
    price_label: 'السعر',
    price_value: 'بالطلب',
    send: 'ابعت الطلب',
    copy: 'انسخ نص الطلب',
    copied: 'تم النسخ',
    need: 'اكتب اسمك ووسيلة تواصل واحدة على الأقل.',
    req_out: 'نص الطلب',
    mail_fail: 'لو الطلب ما وصلش، جرّب تاني أو انسخ النص من المربع.',
    sending: 'بنبعت...',
    sent: 'وصلنا طلبك، وهنرد على وسيلة التواصل اللي كتبتها.',
    fail: 'الطلب ما وصلش. جرّب تاني، أو انسخ النص من المربع.',
    f_name: 'اسمك',
    f_contact: 'بريدك أو رقم واتساب',
    f_details: 'تفاصيل قصيرة',
    tools_link: 'جرّب الأدوات المجانية أولاً',

    svc_title: 'خدمات للباحثين عن شغل',
    svc_h1: 'سيرتك أو موقعك، جاهز للتقديم',
    svc_intro: 'خدمتان بالطلب. نعمل عليهما ونسلّمك الناتج لتراجعه قبل أي استخدام. لا بوابة دفع في الموقع، والسعر بالطلب.',
    svc_s1: 'تجهيز السيرة الذاتية',
    svc_s1_body: 'نقرأ سيرتك ونعيد ترتيبها لتُقرأ بسرعة: أقسام قياسية، مهام مختصرة تبدأ بفعل، ومطابقة كلمات الإعلان الذي تقدّم عليه.',
    svc_s1_i1: 'فحص السيرة بثمانية معايير، نفس الفحص الموجود في صفحة الأدوات',
    svc_s1_i2: 'إعادة ترتيب الأقسام وصياغة المهام في سطر أو سطرين',
    svc_s1_i3: 'مطابقة كلمات إعلان وظيفة واحد تحدده أنت',
    svc_s1_i4: 'نسخة معدّلة جاهزة للإرسال، ونسخة PDF',
    svc_s1_note: 'لا نضيف خبرة أو شهادة أو مهارة لم تكتبها. أي معلومة ناقصة نسألك عنها قبل العمل.',
    svc_s2: 'موقع بسيط',
    svc_s2_body: 'صفحة واحدة تعرّف بك أو بمشروعك: من أنت، ما تقدمه، ووسيلة تواصل واضحة.',
    svc_s2_i1: 'صفحة واحدة بالعربية أو الإنجليزية',
    svc_s2_i2: 'تعمل على الموبايل',
    svc_s2_i3: 'تُنشر على رابط ثابت',
    svc_s2_i4: 'نرسل لك الرابط لتراجعه قبل النشر',
    svc_s2_note: 'بدون بوابة دفع وبدون حساب عندنا: الموقع يعرض معلوماتك ووسيلة تواصل فقط.',
    svc_form_title: 'اطلب الخدمة',
    svc_form_lead: 'اكتب طلبك ثم اضغط الزر: بنستلمه على طول، ونرد على وسيلة التواصل اللي تكتبها. مفيش دفع على الموقع.',
    svc_opt1: 'تجهيز السيرة الذاتية',
    svc_opt2: 'موقع بسيط',
    svc_opt3: 'لست متأكداً بعد',
    f_service: 'الخدمة',
    svc_reply: 'نرد على وسيلة التواصل التي تكتبها.',
    svc_subject_service: 'الخدمة',

    prm_title: 'روّج إعلانك',
    prm_h1: 'إعلانك في مقدمة القائمة',
    prm_intro: 'لو عندك وظيفة تريد أن يراها أكبر عدد من الباحثين، نضع إعلانك في مقدمة النتائج داخل دولته وتخصصه، بعلامة واضحة أنه إعلان مميّز، ورابطه يبقى إلى صفحتك الأصلية.',
    prm_i1: 'ظهور في مقدمة نتائج الدولة والتخصص',
    prm_i2: 'علامة «إعلان مميّز» حتى يعرف القارئ الفرق',
    prm_i3: 'الرابط يبقى إلى إعلانك الأصلي، ونحن لا نستلم أي طلب تقديم',
    prm_i4: 'المدة والسعر نتفق عليها في الرد',
    prm_note: 'لا نضمن عدد تقديمات ولا نتيجة توظيف. الأعداد المعروضة في الصفحة الرئيسية هي أعداد الإعلانات فقط، لا زوّار ولا تقديمات.',
    prm_form_title: 'اطلب الترويج',
    prm_form_lead: 'اكتب بيانات الإعلان ثم اضغط الزر: بنستلمها على طول، ونرد بالتفاصيل والسعر.',
    f_company: 'اسم الشركة',
    f_link: 'رابط الإعلان',
    f_country: 'الدولة أو المدينة',
    f_note: 'ملاحظات',
    prm_reply: 'نرد على وسيلة التواصل التي تكتبها بالتفاصيل والمدة والسعر.',
    prm_no_fake: 'لا نعرض أسماء عملاء ولا أرقاماً لم نتحقق منها.',
    prm_job: 'الإعلان'
  },
  en: { legal: '© 2026 Qataf — All rights reserved. Copying this site, its design or its data, or republishing it without written permission, is not allowed.',
    brand: 'Qataf',
    back: 'Back to jobs',
    foot: 'The page sends your request for you, and there is no payment on this site.',
    price_label: 'Price',
    price_value: 'On request',
    send: 'Send the request',
    copy: 'Copy the request text',
    copied: 'Copied',
    need: 'Write your name and one way to reach you.',
    req_out: 'Request text',
    mail_fail: 'If the request did not go through, try again or copy the text from the box.',
    sending: 'Sending...',
    sent: 'We received your request and reply on the contact you wrote.',
    fail: 'The request did not go through. Try again, or copy the text from the box.',
    f_name: 'Your name',
    f_contact: 'Your email or WhatsApp number',
    f_details: 'Short details',
    tools_link: 'Try the free tools first',

    svc_title: 'Services for job seekers',
    svc_h1: 'Your CV or your site, ready to send',
    svc_intro: 'Two services, both by request. We do the work and hand you the result to review before you use it. No payment gateway on this site, and the price is on request.',
    svc_s1: 'CV preparation',
    svc_s1_body: 'We read your CV and rebuild it so it reads fast: standard sections, short lines that start with a verb, and the words of the job ad you are targeting.',
    svc_s1_i1: 'A check against eight criteria, the same check as on the free tools page',
    svc_s1_i2: 'Sections reordered and duties rewritten in one or two lines',
    svc_s1_i3: 'Keyword alignment with one job ad you pick',
    svc_s1_i4: 'A revised file ready to send, plus a PDF',
    svc_s1_note: 'We add no experience, certificate or skill you did not write. Anything missing, we ask you first.',
    svc_s2: 'A simple website',
    svc_s2_body: 'One page that says who you are or what your project does, with a clear way to reach you.',
    svc_s2_i1: 'One page in Arabic or English',
    svc_s2_i2: 'Works on a phone',
    svc_s2_i3: 'Published on a fixed link',
    svc_s2_i4: 'You see the link and approve it before it goes live',
    svc_s2_note: 'No payment gateway and no account with us: the page shows your details and a way to contact you.',
    svc_form_title: 'Request a service',
    svc_form_lead: 'Write your request, then press the button: we receive it straight away and reply on the contact you write. We take no payment on this site.',
    svc_opt1: 'CV preparation',
    svc_opt2: 'A simple website',
    svc_opt3: 'Not sure yet',
    f_service: 'Service',
    svc_reply: 'We reply on the contact you write.',
    svc_subject_service: 'Service',

    prm_title: 'Promote a job',
    prm_h1: 'Your listing at the top of the list',
    prm_intro: 'If you have a role you want more job seekers to see, we put your listing at the front of the results for its country and category, with a clear label that it is a featured listing. The link stays on your own page.',
    prm_i1: 'Placement at the front of the results for its country and category',
    prm_i2: 'A "featured listing" label so readers know the difference',
    prm_i3: 'The link still opens your original ad, and we never receive applications',
    prm_i4: 'Duration and price are agreed in the reply',
    prm_note: 'We promise no number of applications and no hiring outcome. The counts on the home page are listing counts only, not visitors or applications.',
    prm_form_title: 'Request a feature',
    prm_form_lead: 'Write the listing details, then press the button: we receive them straight away and reply with the details and the price.',
    f_company: 'Company name',
    f_link: 'Listing link',
    f_country: 'Country or city',
    f_note: 'Notes',
    prm_reply: 'We reply on the contact you write with the details, the duration and the price.',
    prm_no_fake: 'We show no client names and no numbers we have not checked.',
    prm_job: 'Listing'
  }
};

function applyStatic() {
  const root = document.documentElement;
  root.lang = LANG;
  root.dir = LANG === 'en' ? 'ltr' : 'rtl';
  const titleKey = document.body.dataset.titleKey;
  if (titleKey) document.title = tr(titleKey);
  document.querySelectorAll('[data-i18n]').forEach((n) => { n.textContent = tr(n.dataset.i18n); });
  document.querySelectorAll('[data-i18n-ph]').forEach((n) => { n.placeholder = tr(n.dataset.i18nPh); });
  const lb = el('lang-btn');
  if (lb) { lb.textContent = LANG === 'en' ? 'عربي' : 'EN'; lb.lang = LANG === 'en' ? 'ar' : 'en'; }
}

/* ------------------------------------------------------- الطلب بالبريد */
const FIELD_ORDER = {
  services: [['name', 'f_name'], ['contact', 'f_contact'], ['service', 'svc_subject_service'], ['details', 'f_details']],
  promote: [['name', 'f_name'], ['contact', 'f_contact'], ['company', 'f_company'], ['link', 'f_link'], ['country', 'f_country'], ['note', 'f_note']]
};

function buildText(form, kind) {
  const lines = [];
  for (const [name, labelKey] of (FIELD_ORDER[kind] || [])) {
    const node = form.querySelector('[name="' + name + '"]');
    if (!node) continue;
    let v = (node.value || '').trim();
    if (!v) continue;
    if (node.tagName === 'SELECT') {
      const opt = node.options[node.selectedIndex];
      v = opt ? (opt.textContent || v).trim() : v;
    }
    lines.push(tr(labelKey) + ': ' + v);
  }
  return lines;
}

function wireForm(form) {
  const kind = form.dataset.request;
  const out = el('req-out');
  const area = el('req-text');
  const msg = el('req-msg');
  const copyBtn = el('req-copy');
  let lastLines = [];

  const fail = (text) => { if (msg) { msg.hidden = !text; msg.textContent = text || ''; } };

  const sendBtn = form.querySelector('button[type="submit"]');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = (form.querySelector('[name="name"]') || {}).value || '';
    const contact = (form.querySelector('[name="contact"]') || {}).value || '';
    if (!name.trim() || !contact.trim()) { fail(tr('need')); return; }
    fail('');
    lastLines = buildText(form, kind);
    if (area) area.value = lastLines.join('\n');
    if (out) out.hidden = false;
    if (!(window.MONETIZE_API && window.MONETIZE_API.requestSend)) { fail(tr('fail')); return; }
    const label = sendBtn ? sendBtn.textContent : '';
    if (sendBtn) { sendBtn.disabled = true; sendBtn.textContent = tr('sending'); }
    try {
      await window.MONETIZE_API.requestSend(kind, lastLines);
      if (sendBtn) { sendBtn.disabled = true; sendBtn.textContent = tr('sent'); }
      fail(tr('sent'));
    } catch {
      if (sendBtn) { sendBtn.disabled = false; sendBtn.textContent = label; }
      fail(tr('fail'));
    }
  });

  if (copyBtn) copyBtn.addEventListener('click', async () => {
    if (!lastLines.length) {
      const name = (form.querySelector('[name="name"]') || {}).value || '';
      const contact = (form.querySelector('[name="contact"]') || {}).value || '';
      if (!name.trim() || !contact.trim()) { fail(tr('need')); return; }
      fail('');
      lastLines = buildText(form, kind);
      if (area) area.value = lastLines.join('\n');
      if (out) out.hidden = false;
    }
    const text = lastLines.join('\n');
    try { await navigator.clipboard.writeText(text); copyBtn.textContent = tr('copied'); }
    catch {
      if (area) { area.select(); document.execCommand('copy'); copyBtn.textContent = tr('copied'); }
    }
    setTimeout(() => { copyBtn.textContent = tr('copy'); }, 1800);
  });
}

applyStatic();
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', applyStatic);

document.querySelectorAll('form[data-request]').forEach(wireForm);
const lb = el('lang-btn');
if (lb) lb.addEventListener('click', () => {
  LANG = LANG === 'en' ? 'ar' : 'en';
  try { localStorage.setItem(LANG_KEY, LANG); } catch { /* ignore */ }
  applyStatic();
});
