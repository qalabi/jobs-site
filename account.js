/* الحساب الشخصي: تسجيل دخول، ملف، سيرة ذاتية خاصة، تفضيلات، مطابقة، وتقديمات.
   كل شيء اختياري: التصفح والمحفوظات يعملان بدون حساب. لا نرسل أي طلب وظيفة عنك. */
const SB_URL = 'https://looepytttvyowhtenmnp.supabase.co';
const SB_KEY = 'sb_publishable_plh7kOsXIUyhygzfOLwrGA_udznt6Df';
const BUCKET = 'docs';

const A = {
  ar: {
    btn: 'الحساب', btn_in: 'حسابي', back: 'رجوع للوظائف', seekers_btn: 'للباحثين عن شغل',
    seekers_lead: 'أنشئ حساباً وارفع سيرتك مرة واحدة، ونعرض لك الوظائف اللي تناسب دولتك وتخصصك. التصفح والمحفوظات تبقى بدون حساب زي ما هي.',
    seekers_intro: 'هذا ملف الباحث عن شغل: بياناتك وسيرتك في مكان واحد. الملف لا يظهر لأي شركة ولا لأي زائر، وسيرتك لا تُرسل مع أي تقديم تلقائياً — أنت اللي تنزّلها وترسلها بنفسك.',
    p_country: 'الدولة اللي أنت فيها', p_city: 'المدينة', p_notice: 'مدة الإشعار', p_country_none: 'اختر دولة',
    notice_opts: ['فوري', 'أسبوع', 'أسبوعان', 'شهر', 'شهران', '3 أشهر'],
    confirm_needed: 'أكّد بريدك من الرسالة اللي وصلتك، وبعدها تقدر ترفع سيرتك.',
    err_size: 'الملف أكبر من 5 ميجا. اضغطه أو ارفع نسخة أصغر.', err_type: 'المسموح PDF أو Word فقط.',
    err_unconfirmed: 'لازم تأكّد بريدك أولاً قبل رفع السيرة.',
    sign_in_title: 'ادخل لحسابك', sign_in_lead: 'الحساب يحفظ تفضيلاتك وسيرتك مرة واحدة، ويرتّب لك الوظائف على مقاسك. التصفح والمحفوظات شغّالين بدون حساب زي ما هم.',
    email: 'البريد الإلكتروني', password: 'كلمة السر', name: 'الاسم',
    sign_in: 'ادخل', sign_up: 'أنشئ حساباً', forgot: 'نسيت كلمة السر؟', browse: 'تصفح بدون حساب',
    sign_up_title: 'حساب جديد', sign_up_lead: 'بريد وكلمة سر فقط. تقدر تكمّل ملفك بعدين.',
    no_account: 'ما عندك حساب؟', have_account: 'عندك حساب؟',
    reset_sent: 'لو البريد مسجّل عندنا، وصلك رابط لتعيين كلمة سر جديدة.',
    confirm_sent: 'وصلتك رسالة تأكيد على بريدك. اضغط الرابط فيها، وبعدها ادخل بنفس البريد وكلمة السر.',
    err_creds: 'البريد أو كلمة السر غير صحيحة.', err_email: 'اكتب بريداً صحيحاً.', err_short: 'كلمة السر 6 أحرف على الأقل.',
    err_network: 'تعذّر الاتصال. جرّب مرة أخرى.', err_taken: 'هذا البريد مسجّل من قبل. جرّب الدخول.',
    saved_ok: 'تم الحفظ.', signout: 'اخرج من الحساب',
    tab_profile: 'ملفي', tab_prefs: 'تفضيلاتي', tab_apps: 'تقديماتي',
    p_lead: 'هذا الملف يخصك أنت. لا يظهر لأي شركة ولا لأي زائر، ولا يُرسل مع أي تقديم تلقائياً.',
    full_name: 'الاسم الكامل', headline: 'المسمى أو التخصص', years: 'سنوات الخبرة', skills: 'المهارات',
    skills_hint: 'اكتبها مفصولة بفاصلة، مثال: Excel، تحليل بيانات، تفاوض', quals: 'المؤهلات والشهادات',
    langs: 'اللغات', langs_hint: 'مثال: عربي (أم)، إنجليزي (متقدم)', adv: 'ما يميّزك',
    save: 'احفظ', saving: 'جارٍ الحفظ…',
    docs_title: 'السيرة الذاتية والشهادات', docs_hint: 'PDF أو Word فقط، حتى 5 ميجا. من الموبايل تقدر تختار ملفاً من جهازك.',
    docs_private: 'الملفات خاصة: أنت الوحيد الذي يقدر يفتحها. تُخزَّن في حسابك، ولا تُشارك مع أي شركة إلا لو نزّلتها أنت وأرسلتها بنفسك.',
    upload: 'ارفع ملفاً', uploading: 'جارٍ الرفع…', no_files: 'لا يوجد ملف مرفوع بعد.',
    download: 'نزّل', del: 'احذف', del_confirm: 'تحذف هذا الملف نهائياً؟',
    prefs_lead: 'تُستخدم لترتيب الوظائف لك فقط. لا تغيّر ما يعرضه الموقع للزوار.',
    pr_role: 'الوظيفة أو التخصص اللي تدور عليه', pr_countries: 'الدول المفضّلة', pr_countries_hint: 'أسماء أو رموز مفصولة بفاصلة، مثال: DE، Netherlands، Japan',
    pr_senior: 'المستوى', pr_type: 'نوع العقد', pr_salary: 'أقل راتب مقبول (سنوي، بعملة الإعلان)', pr_remote: 'أقبل العمل عن بُعد',
    sen_any: 'أي مستوى', sen_junior: 'مبتدئ', sen_mid: 'متوسط', sen_senior: 'خبير', sen_lead: 'قيادي',
    apps_lead: 'تسجّلها أنت بيدك بعد ما تقدّم على الإعلان. الموقع لا يرسل أي طلب، ولا يدّعي أنه أرسل.',
    no_apps: 'لا يوجد تقديم مسجّل بعد. افتح أي إعلان واضغط «سجّلت تقديمي».',
    st_applied: 'قدّمت', st_interview: 'مقابلة', st_rejected: 'رفض', st_offer: 'عرض عمل',
    apply_open: 'قدّم على الإعلان', prep: 'جهّز طلبي', applied_btn: 'سجّلت تقديمي', applied_done: 'مسجّل في تقديماتي',
    tone_label: 'نبرة الرسالة', tone_formal: 'رسمية', tone_friendly: 'ودّية', tone_direct: 'مباشرة',
    tone_src: 'الرسالة تُبنى من بيانات ملفك فقط، ولا نضيف خبرة لم تكتبها.',
    m_words: 'كلمات مشتركة مع سيرتك', k_empty: 'لا شيء هنا', aff_mark: 'رابط شريك',
    prep_title: 'جهّز طلبك', prep_lead: 'انسخ النص ده في رسالة التقديم، ونزّل سيرتك وارفعها في موقع الشركة. نحن لا نرسل شيئاً عنك.',
    copy: 'انسخ النص', copied: 'تم النسخ', cv_ready: 'سيرتك', cv_none: 'ما فيه سيرة مرفوعة. ارفعها من «ملفي» عشان تنزلها من هنا.',
    cover_hi: (n) => `تحية طيبة${n ? ' ' + n : ''}،`,
    cover_body: (t, c) => `أتقدّم لوظيفة ${t}${c ? ' في ' + c : ''}.`,
    cover_close: 'مرفق سيرتي الذاتية. شكراً لوقتكم.',
    rev_title: 'تقييمات الشركة', rev_rating_none: 'لا نعرض تقييماً رقمياً هنا لأننا لم نقرأه من مصدر مسموح لنا.',
    rev_emp: 'تقييمات الموظفين', rev_cust: 'تقييمات العملاء',
    rev_links_note: 'هذه روابط بحث خارجية عن الشركة على المواقع اللي يستخدمها الناس. لا ندّعي أن للشركة صفحة هناك.',
    rev_none: 'لا يوجد اسم شركة في هذا الإعلان، فلا يمكن البحث عن تقييمات.',
    rev_search: (c) => `ابحث عن «${c}»`,
    tips_title: 'قبل ما تعتمد على التقييمات',
    tips: ['اقرأ الأحدث أولاً: الشركة تتغير، وتقييم من 2019 لا يوصف 2026.', 'قلة التقييمات لا تعني شركة سيئة؛ قد تعني شركة صغيرة.', 'التقييم المنخفض كله في أسبوع واحد غالباً حملة، والتقييم العالي كله في أسبوع واحد إعلان.', 'قارن التقييم بوظيفتك أنت: تقييم مهندس لا يوصف مندوب مبيعات.', 'اسأل في المقابلة عن سبب ترك آخر شخص للوظيفة.'],
    why_title: 'لماذا ظهر لك هذا الإعلان', why_none: 'لا توجد تفضيلات محفوظة بعد، فترتيب الإعلانات كما هو.',
    m_title: 'عنوان الوظيفة', m_skills: 'مهاراتك', m_country: 'الدولة', m_type: 'نوع العقد', m_senior: 'المستوى', m_salary: 'الراتب', m_recent: 'حديث',
    m_years: 'سنوات خبرتك', m_lang: 'لغة الإعلان',
    del_account: 'احذف حسابي', del_account_note: 'يحذف ملفك وملفاتك وتقديماتك نهائياً. لا يمكن الرجوع.', del_account_confirm: 'متأكد؟ سيُحذف كل شيء نهائياً.',
    need_login: 'ادخل لحسابك عشان تحفظ تفضيلاتك وتقديماتك. المحفوظات على هذا الجهاز شغّالة بدون حساب.',
    loading: 'جارٍ التحميل…',
  },
  en: {
    btn: 'Account', btn_in: 'My account', back: 'Back to jobs', seekers_btn: 'For job seekers',
    seekers_lead: 'Create an account and upload your CV once, and we show you the listings that fit your country and your field. Browsing and saving stay account-free, exactly as now.',
    seekers_intro: 'This is the job seeker profile: your details and your CV in one place. It is not shown to any company or visitor, and your CV is never sent with any application automatically. You download it and send it yourself.',
    p_country: 'The country you are in', p_city: 'City', p_notice: 'Notice period', p_country_none: 'Choose a country',
    notice_opts: ['Immediately', 'One week', 'Two weeks', 'One month', 'Two months', 'Three months'],
    confirm_needed: 'Confirm your email from the message we sent, then you can upload your CV.',
    err_size: 'That file is over 5 MB. Compress it or upload a smaller copy.', err_type: 'PDF or Word only.',
    err_unconfirmed: 'Confirm your email first, then upload your CV.',
    sign_in_title: 'Sign in', sign_in_lead: 'An account keeps your preferences and CV in one place and ranks jobs for you. Browsing and saving work without an account, exactly as now.',
    email: 'Email', password: 'Password', name: 'Name',
    sign_in: 'Sign in', sign_up: 'Create account', forgot: 'Forgot password?', browse: 'Browse without an account',
    sign_up_title: 'New account', sign_up_lead: 'Email and password only. You can fill in your profile later.',
    no_account: 'No account yet?', have_account: 'Already have an account?',
    reset_sent: 'If that email is registered, a reset link is on its way.',
    confirm_sent: 'We sent a confirmation link to your email. Open it, then sign in with the same address and password.',
    err_creds: 'That email or password is not right.', err_email: 'Enter a valid email.', err_short: 'Password needs at least 6 characters.',
    err_network: 'Could not connect. Try again.', err_taken: 'That email is already registered. Try signing in.',
    saved_ok: 'Saved.', signout: 'Sign out',
    tab_profile: 'My profile', tab_prefs: 'Preferences', tab_apps: 'My applications',
    p_lead: 'This profile is yours. It is not shown to any company or visitor, and it is never sent with an application automatically.',
    full_name: 'Full name', headline: 'Title or field', years: 'Years of experience', skills: 'Skills',
    skills_hint: 'Separate with commas, e.g. Excel, data analysis, negotiation', quals: 'Qualifications and certificates',
    langs: 'Languages', langs_hint: 'e.g. Arabic (native), English (advanced)', adv: 'What sets you apart',
    save: 'Save', saving: 'Saving…',
    docs_title: 'CV and certificates', docs_hint: 'PDF or Word only, up to 5 MB. On a phone you can pick a file from your device.',
    docs_private: 'Private files: only you can open them. They sit in your account and are never shared with a company unless you download and send them yourself.',
    upload: 'Upload a file', uploading: 'Uploading…', no_files: 'No file uploaded yet.',
    download: 'Download', del: 'Delete', del_confirm: 'Delete this file permanently?',
    prefs_lead: 'Used only to rank jobs for you. It does not change what the site shows visitors.',
    pr_role: 'Role or field you want', pr_countries: 'Preferred countries', pr_countries_hint: 'Names or codes, comma separated, e.g. DE, Netherlands, Japan',
    pr_senior: 'Level', pr_type: 'Contract type', pr_salary: 'Lowest acceptable salary (yearly, in the ad\'s currency)', pr_remote: 'I accept remote work',
    sen_any: 'Any level', sen_junior: 'Junior', sen_mid: 'Mid', sen_senior: 'Senior', sen_lead: 'Lead',
    apps_lead: 'You record these yourself after you apply on the listing. The site sends nothing and never claims it did.',
    no_apps: 'Nothing recorded yet. Open any listing and tap "I applied".',
    st_applied: 'Applied', st_interview: 'Interview', st_rejected: 'Rejected', st_offer: 'Offer',
    apply_open: 'Apply on the listing', prep: 'Prepare my application', applied_btn: 'I applied', applied_done: 'Recorded',
    tone_label: 'Letter tone', tone_formal: 'Formal', tone_friendly: 'Friendly', tone_direct: 'Direct',
    tone_src: 'The letter is built only from your profile fields. We add no experience you did not write.',
    m_words: 'Words shared with your CV', k_empty: 'Nothing here', aff_mark: 'Partner link',
    prep_title: 'Prepare your application', prep_lead: 'Copy this into the application message, download your CV and upload it on the company site. We send nothing for you.',
    copy: 'Copy the text', copied: 'Copied', cv_ready: 'Your CV', cv_none: 'No CV uploaded. Add one under "My profile" to download it here.',
    cover_hi: (n) => `Hello${n ? ' ' + n : ''},`,
    cover_body: (t, c) => `I am applying for the ${t} role${c ? ' at ' + c : ''}.`,
    cover_close: 'My CV is attached. Thank you for your time.',
    rev_title: 'Company reviews', rev_rating_none: 'No numeric rating is shown here, because we have not read one from a source we are allowed to use.',
    rev_emp: 'Employee reviews', rev_cust: 'Customer reviews',
    rev_links_note: 'These are external search links for the company on the sites people actually use. We do not claim the company has a page there.',
    rev_none: 'This listing names no company, so there is nothing to search reviews for.',
    rev_search: (c) => `Search "${c}"`,
    tips_title: 'Before you lean on reviews',
    tips: ['Read the newest first: companies change, and a 2019 review does not describe 2026.', 'Few reviews does not mean a bad employer; it may just be a small one.', 'A pile of bad reviews in one week is usually a campaign, and so is a pile of glowing ones.', 'Compare with your own role: an engineer\'s review does not describe a sales job.', 'Ask in the interview why the last person left.'],
    why_title: 'Why this listing is here for you', why_none: 'No preferences saved yet, so listings are in their normal order.',
    m_title: 'Job title', m_skills: 'Your skills', m_country: 'Country', m_type: 'Contract type', m_senior: 'Level', m_salary: 'Salary', m_recent: 'Recent',
    m_years: 'Your years of experience', m_lang: 'Listing language',
    del_account: 'Delete my account', del_account_note: 'Deletes your profile, files and applications permanently. This cannot be undone.', del_account_confirm: 'Are you sure? Everything will be deleted permanently.',
    need_login: 'Sign in to keep preferences and applications. Saved jobs on this device work without an account.',
    loading: 'Loading…',
  },
};
const atr = (k, ...a) => { const v = (A[window.JOBS ? window.JOBS.LANG : 'ar'] || A.ar)[k]; return typeof v === 'function' ? v(...a) : (v == null ? k : v); };
const lang = () => (window.JOBS ? window.JOBS.LANG : 'ar');
const h = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
const esc = (s) => String(s == null ? '' : s);

let sb = null, session = null, profile = null, myApps = [], myFiles = [], acctTab = 'profile', seekerMode = false;
const prefsOf = () => (profile && profile.prefs) || {};
function client() {
  if (!sb && window.supabase) sb = window.supabase.createClient(SB_URL, SB_KEY, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
  return sb;
}
function toast(text) {
  const t = document.getElementById('toast');
  t.textContent = text; t.hidden = false;
  clearTimeout(toast._t);
  toast._t = setTimeout(() => { t.hidden = true; }, 3800);
}

/* ---------------------------------------------------------- حالة الدخول */
async function refreshAuth() {
  try {
    const c = client();
    if (!c) return;
    const { data } = await c.auth.getSession();
    session = data.session || null;
    if (session) await loadAccount();
    else { profile = null; myApps = []; myFiles = []; }
  } catch (err) { console.warn('auth', err); }
}

async function loadAccount() {
  const c = client(); if (!c || !session) return;
  const uid = session.user.id;
  const [p, a, f] = await Promise.all([
    c.from('profiles').select('*').eq('id', uid).maybeSingle(),
    c.from('applications').select('*').order('created_at', { ascending: false }),
    c.storage.from(BUCKET).list(uid, { limit: 50, sortBy: { column: 'created_at', order: 'desc' } }),
  ]);
  profile = p.data || null;
  myApps = a.data || [];
  myFiles = (f.data || []).filter((x) => x.name && x.name !== '.emptyFolderPlaceholder');
}

function msg(host, text, kind) {
  const m = h('p', 'msg ' + (kind || 'err'), text || '');
  host.textContent = '';
  if (text) host.appendChild(m);
}

/* ---------------------------------------------------------- شاشة الحساب */
function accountHost() { return document.getElementById('view-account'); }

function renderAccount() {
  const host = accountHost(); if (!host) return;
  host.textContent = '';
  const tabBtn = document.getElementById('account-btn-label');
  if (tabBtn) tabBtn.textContent = session ? atr('btn_in') : atr('btn');
  if (!session) { renderAuth(host); return; }

  if (seekerMode) {
    host.appendChild(h('h2', '', atr('seekers_btn')));
    host.appendChild(h('p', 'lead', atr('seekers_intro')));
  }

  const tabs = h('div', 'acct-tabs');
  for (const [k, label] of [['profile', atr('tab_profile')], ['prefs', atr('tab_prefs')], ['apps', atr('tab_apps')]]) {
    const b = h('button', k === acctTab ? 'selected' : '', label);
    b.type = 'button';
    b.addEventListener('click', () => { acctTab = k; renderAccount(); });
    tabs.appendChild(b);
  }
  host.appendChild(tabs);

  if (acctTab === 'profile') host.appendChild(profilePanel());
  else if (acctTab === 'prefs') host.appendChild(prefsPanel());
  else host.appendChild(appsPanel());

  const out = h('div', 'actions');
  const signout = h('button', 'btn ghost', atr('signout')); signout.type = 'button';
  signout.addEventListener('click', async () => {
    await client().auth.signOut();
    session = null; profile = null; myApps = []; myFiles = [];
    renderAccount(); if (window.JOBS) window.JOBS.render();
  });
  out.appendChild(signout);
  const del = h('button', 'btn ghost', atr('del_account')); del.type = 'button';
  del.addEventListener('click', deleteAccount);
  out.appendChild(del);
  host.appendChild(out);
  host.appendChild(h('p', 'note', atr('del_account_note')));
}

function renderAuth(host) {
  const card = h('div', 'auth-card');
  let mode = 'in';
  const draw = () => {
    card.textContent = '';
    card.appendChild(h('h2', '', mode === 'in' ? atr('sign_in_title') : atr('sign_up_title')));
    card.appendChild(h('p', 'lead', seekerMode ? atr('seekers_lead') : (mode === 'in' ? atr('sign_in_lead') : atr('sign_up_lead'))));
    const msgHost = h('div'); card.appendChild(msgHost);

    const email = h('input'); email.type = 'email'; email.autocomplete = 'email'; email.dir = 'ltr'; email.required = true;
    const pass = h('input'); pass.type = 'password'; pass.autocomplete = mode === 'in' ? 'current-password' : 'new-password'; pass.dir = 'ltr'; pass.required = true;
    const f1 = h('label', 'field'); f1.append(h('span', '', atr('email')), email);
    const f2 = h('label', 'field'); f2.append(h('span', '', atr('password')), pass);
    if (mode === 'up') { pass.minLength = 6; f2.appendChild(h('span', 'hint', atr('err_short'))); }
    card.append(f1, f2);

    const go = h('button', 'btn accent', mode === 'in' ? atr('sign_in') : atr('sign_up'));
    go.type = 'button'; go.style.width = '100%';
    card.appendChild(go);

    const alt = h('div', 'auth-alt');
    if (mode === 'in') {
      const sw = h('button', 'linkbtn', atr('no_account') + ' ' + atr('sign_up')); sw.type = 'button';
      sw.addEventListener('click', () => { mode = 'up'; draw(); });
      const fg = h('button', 'linkbtn', atr('forgot')); fg.type = 'button';
      fg.addEventListener('click', async () => {
        if (!email.value.trim()) return msg(msgHost, atr('err_email'));
        const { error } = await client().auth.resetPasswordForEmail(email.value.trim(), { redirectTo: location.origin + location.pathname });
        msg(msgHost, error ? atr('err_network') : atr('reset_sent'), error ? 'err' : 'ok');
      });
      alt.append(sw, fg);
    } else {
      const sw = h('button', 'linkbtn', atr('have_account') + ' ' + atr('sign_in')); sw.type = 'button';
      sw.addEventListener('click', () => { mode = 'in'; draw(); });
      alt.append(sw);
    }
    const br = h('button', 'linkbtn', atr('browse')); br.type = 'button';
    br.addEventListener('click', () => window.JOBS && window.JOBS.switchView('jobs'));
    alt.appendChild(br);
    card.appendChild(alt);

    go.addEventListener('click', async () => {
      const e = email.value.trim(), p = pass.value;
      if (!e || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)) return msg(msgHost, atr('err_email'));
      if (p.length < 6) return msg(msgHost, atr('err_short'));
      go.disabled = true;
      const c = client();
      const res = mode === 'in'
        ? await c.auth.signInWithPassword({ email: e, password: p })
        : await c.auth.signUp({ email: e, password: p });
      go.disabled = false;
      if (res.error) {
        const t = res.error.message || '';
        return msg(msgHost, /already/i.test(t) ? atr('err_taken') : (/invalid|credentials/i.test(t) ? atr('err_creds') : atr('err_network')));
      }
      session = res.data.session || (await c.auth.getSession()).data.session || null;
      if (!session) return msg(msgHost, atr('confirm_sent'), 'ok');
      await loadAccount(); acctTab = 'profile'; renderAccount();
      if (window.JOBS) window.JOBS.render();
    });
  };
  draw();
  host.appendChild(card);
}

/* ---------------------------------------------------------- الملف */
function profilePanel() {
  const wrap = h('div');
  if (!seekerMode) wrap.appendChild(h('p', 'note', atr('p_lead')));
  const p = profile || {};
  const form = h('div', 'auth-card');
  const msgHost = h('div'); form.appendChild(msgHost);
  const mk = (key, label, opts = {}) => {
    const f = h('label', 'field');
    f.appendChild(h('span', '', label));
    const inp = opts.textarea ? h('textarea') : h('input');
    if (!opts.textarea) inp.type = opts.type || 'text';
    inp.value = p[key] == null ? '' : (Array.isArray(p[key]) ? p[key].join(', ') : p[key]);
    if (opts.hint) f.appendChild(h('span', 'hint', opts.hint));
    f.appendChild(inp);
    return { f, inp };
  };
  const g1 = h('div', 'grid2');
  const name = mk('full_name', atr('full_name')); const head = mk('headline', atr('headline'));
  const yrs = mk('years', atr('years'), { type: 'number' });
  g1.append(name.f, head.f);
  form.appendChild(g1);
  form.appendChild(yrs.f);

  /* الدولة والمدينة ومدة الإشعار: تُحفظ داخل prefs (JSONB) فلا تحتاج تعديل جدول. */
  const pr0 = (profile && profile.prefs) || {};
  const g2 = h('div', 'grid2');
  const ctryF = h('label', 'field'); ctryF.appendChild(h('span', '', atr('p_country')));
  const ctry = h('select');
  ctry.appendChild(new Option(atr('p_country_none'), ''));
  const fillCountries = () => {
    const D = window.JOBS && window.JOBS.DATA;
    if (!D || !D.country) return false;
    const cur = pr0.home_country || '';
    ctry.textContent = '';
    ctry.appendChild(new Option(atr('p_country_none'), ''));
    const rows = Object.entries(D.country).map(([cc, nm]) => [cc, nm]).sort((a, b) => a[1].localeCompare(b[1], lang() === 'en' ? 'en' : 'ar'));
    for (const [cc, nm] of rows) ctry.appendChild(new Option(nm, cc));
    ctry.value = cur;
    return true;
  };
  if (!fillCountries()) { let n = 0; const t = setInterval(() => { n += 1; if (fillCountries() || n > 30) clearInterval(t); }, 250); }
  ctryF.appendChild(ctry);
  const city = mk('city', atr('p_city'));
  city.inp.value = pr0.home_city || '';
  g2.append(ctryF, city.f);
  form.appendChild(g2);

  const noticeF = h('label', 'field'); noticeF.appendChild(h('span', '', atr('p_notice')));
  const notice = h('select');
  notice.appendChild(new Option('—', ''));
  for (const o of atr('notice_opts')) notice.appendChild(new Option(o, o));
  notice.value = pr0.notice || '';
  noticeF.appendChild(notice);
  form.appendChild(noticeF);
  const skills = mk('skills', atr('skills'), { hint: atr('skills_hint') }); form.appendChild(skills.f);
  const quals = mk('qualifications', atr('quals'), { textarea: true }); form.appendChild(quals.f);
  const langs = mk('languages', atr('langs'), { hint: atr('langs_hint') }); form.appendChild(langs.f);
  const adv = mk('advantages', atr('adv'), { textarea: true }); form.appendChild(adv.f);

  const save = h('button', 'btn accent', atr('save')); save.type = 'button';
  form.appendChild(save);
  save.addEventListener('click', async () => {
    save.disabled = true; save.textContent = atr('saving');
    const row = {
      id: session.user.id,
      full_name: name.inp.value.trim() || null,
      headline: head.inp.value.trim() || null,
      years: yrs.inp.value ? Number(yrs.inp.value) : null,
      skills: skills.inp.value.split(',').map((s) => s.trim()).filter(Boolean),
      qualifications: quals.inp.value.trim() || null,
      languages: langs.inp.value.split(',').map((s) => s.trim()).filter(Boolean),
      advantages: adv.inp.value.trim() || null,
      prefs: Object.assign({}, prefsOf(), {
        home_country: ctry.value || null,
        home_city: city.inp.value.trim() || null,
        notice: notice.value || null,
      }),
      updated_at: new Date().toISOString(),
    };
    const { error } = await client().from('profiles').upsert(row);
    save.disabled = false; save.textContent = atr('save');
    if (error) return msg(msgHost, atr('err_network'));
    profile = row; msg(msgHost, atr('saved_ok'), 'ok'); toast(atr('saved_ok'));
    if (window.JOBS) window.JOBS.render();
  });
  wrap.appendChild(form);
  wrap.appendChild(docsPanel());
  return wrap;
}

/* ---------------------------------------------------------- الملفات الخاصة */
function docsPanel() {
  const wrap = h('div', 'auth-card');
  wrap.style.marginTop = '16px';
  wrap.appendChild(h('h2', '', atr('docs_title')));
  wrap.appendChild(h('p', 'lead', atr('docs_hint')));
  wrap.appendChild(h('span', 'priv', '🔒 ' + atr('docs_private')));
  const listHost = h('div'); wrap.appendChild(listHost);
  const msgHost = h('div'); wrap.appendChild(msgHost);

  const confirmed = !!(session && (session.user.email_confirmed_at || session.user.confirmed_at));
  const input = h('input');
  input.type = 'file';
  input.accept = '.pdf,.doc,.docx';
  input.style.display = 'none';
  const pick = h('button', 'btn line', atr('upload')); pick.type = 'button';
  if (!confirmed) {
    pick.disabled = true;
    wrap.appendChild(h('p', 'msg err', atr('confirm_needed')));
  }
  pick.addEventListener('click', () => input.click());
  wrap.append(input, pick);

  input.addEventListener('change', async () => {
    const file = input.files && input.files[0];
    if (!file) return;
    if (!confirmed) { msg(msgHost, atr('err_unconfirmed')); return; }
    if (file.size > 5 * 1024 * 1024) { msg(msgHost, atr('err_size')); return; }
    if (!/\.(pdf|doc|docx)$/i.test(file.name)) { msg(msgHost, atr('err_type')); return; }
    pick.disabled = true; pick.textContent = atr('uploading');
    const safe = file.name.replace(/[^\w.\-]+/g, '_').slice(-60);
    const path = `${session.user.id}/${Date.now()}-${safe}`;
    const { error } = await client().storage.from(BUCKET).upload(path, file, { upsert: false, contentType: file.type || 'application/octet-stream' });
    pick.disabled = false; pick.textContent = atr('upload');
    input.value = '';
    if (error) { msg(msgHost, atr('err_network')); return; }
    await loadAccount(); drawFiles(listHost, msgHost); toast(atr('saved_ok'));
  });

  drawFiles(listHost, msgHost);
  return wrap;
}

function drawFiles(listHost, msgHost) {
  listHost.textContent = '';
  if (!myFiles.length) { listHost.appendChild(h('p', 'rev-none', atr('no_files'))); return; }
  for (const f of myFiles) {
    const row = h('div', 'file-row');
    const nm = f.name.replace(/^\d+-/, '');
    row.appendChild(h('span', 'fname', nm));
    const size = f.metadata && f.metadata.size ? Math.round(f.metadata.size / 1024) + ' KB' : '';
    row.appendChild(h('span', 'fmeta', size));
    const sp = h('span', 'spacer'); row.appendChild(sp);
    const dl = h('button', 'btn ghost', atr('download')); dl.type = 'button';
    dl.addEventListener('click', async () => {
      const { data, error } = await client().storage.from(BUCKET).createSignedUrl(`${session.user.id}/${f.name}`, 600);
      if (error) return msg(msgHost, atr('err_network'));
      window.open(data.signedUrl, '_blank', 'noopener');
    });
    const rm = h('button', 'btn ghost', atr('del')); rm.type = 'button';
    rm.addEventListener('click', async () => {
      if (!confirm(atr('del_confirm'))) return;
      const { error } = await client().storage.from(BUCKET).remove([`${session.user.id}/${f.name}`]);
      if (error) return msg(msgHost, atr('err_network'));
      await loadAccount(); drawFiles(listHost, msgHost);
    });
    row.append(dl, rm);
    listHost.appendChild(row);
  }
}

async function deleteAccount() {
  if (!confirm(atr('del_account_confirm'))) return;
  const c = client();
  for (const f of myFiles) await c.storage.from(BUCKET).remove([`${session.user.id}/${f.name}`]);
  const { error } = await c.rpc('delete_my_account');
  if (error) return toast(atr('err_network'));
  await c.auth.signOut();
  session = null; profile = null; myApps = []; myFiles = [];
  renderAccount(); if (window.JOBS) window.JOBS.render();
}

/* ---------------------------------------------------------- التفضيلات */
const SEN = [['', 'sen_any'], ['junior', 'sen_junior'], ['mid', 'sen_mid'], ['senior', 'sen_senior'], ['lead', 'sen_lead']];

function prefsPanel() {
  const wrap = h('div', 'auth-card');
  wrap.appendChild(h('p', 'lead', atr('prefs_lead')));
  const msgHost = h('div'); wrap.appendChild(msgHost);
  const pr = (profile && profile.prefs) || {};

  const roleF = h('label', 'field'); roleF.appendChild(h('span', '', atr('pr_role')));
  const role = h('input'); role.value = pr.role || ''; roleF.appendChild(role); wrap.appendChild(roleF);

  const cF = h('label', 'field'); cF.appendChild(h('span', '', atr('pr_countries')));
  const countries = h('input'); countries.value = (pr.countries || []).join(', '); countries.dir = 'ltr';
  cF.append(countries, h('span', 'hint', atr('pr_countries_hint'))); wrap.appendChild(cF);

  const g = h('div', 'grid2');
  const sF = h('label', 'field'); sF.appendChild(h('span', '', atr('pr_senior')));
  const sen = h('select');
  for (const [v, k] of SEN) { const o = h('option', '', atr(k)); o.value = v; if ((pr.seniority || '') === v) o.selected = true; sen.appendChild(o); }
  sF.appendChild(sen); g.appendChild(sF);

  const tF = h('label', 'field'); tF.appendChild(h('span', '', atr('pr_type')));
  const type = h('select');
  const anyT = h('option', '', atr('all_types')); anyT.value = ''; type.appendChild(anyT);
  for (const k of ['fulltime', 'parttime', 'contract', 'temporary', 'internship']) {
    const o = h('option', '', (window.JOBS ? (window.JOBS.LANG === 'en' ? { fulltime: 'Full-time', parttime: 'Part-time', contract: 'Contract', temporary: 'Temporary', internship: 'Internship' }[k] : { fulltime: 'دوام كامل', parttime: 'دوام جزئي', contract: 'عقد', temporary: 'مؤقت', internship: 'تدريب' }[k]) : k));
    o.value = k; if ((pr.type || '') === k) o.selected = true; type.appendChild(o);
  }
  tF.appendChild(type); g.appendChild(tF);
  wrap.appendChild(g);

  const salF = h('label', 'field'); salF.appendChild(h('span', '', atr('pr_salary')));
  const sal = h('input'); sal.type = 'number'; sal.value = pr.minSalary || ''; sal.dir = 'ltr';
  salF.appendChild(sal); wrap.appendChild(salF);

  const remF = h('label', 'field'); remF.appendChild(h('span', '', atr('pr_remote')));
  const rem = h('input'); rem.type = 'checkbox'; rem.style.minHeight = '0'; rem.style.width = '20px'; rem.style.height = '20px';
  rem.checked = !!pr.remote; remF.appendChild(rem); wrap.appendChild(remF);

  const save = h('button', 'btn accent', atr('save')); save.type = 'button'; wrap.appendChild(save);
  save.addEventListener('click', async () => {
    save.disabled = true; save.textContent = atr('saving');
    const prefs = Object.assign({}, prefsOf(), {
      role: role.value.trim() || null,
      countries: countries.value.split(',').map((s) => s.trim()).filter(Boolean),
      seniority: sen.value || null,
      type: type.value || null,
      minSalary: sal.value ? Number(sal.value) : null,
      remote: rem.checked,
    });
    const row = { id: session.user.id, prefs, updated_at: new Date().toISOString() };
    if (profile) Object.assign(row, {
      full_name: profile.full_name, headline: profile.headline, years: profile.years, skills: profile.skills,
      qualifications: profile.qualifications, languages: profile.languages, advantages: profile.advantages,
    });
    const { error } = await client().from('profiles').upsert(row);
    save.disabled = false; save.textContent = atr('save');
    if (error) return msg(msgHost, atr('err_network'));
    profile = Object.assign({}, profile || {}, row); msg(msgHost, atr('saved_ok'), 'ok'); toast(atr('saved_ok'));
    if (window.JOBS) window.JOBS.render();
  });
  return wrap;
}

/* ---------------------------------------------------------- التقديمات */
const STATUSES = () => [['applied', atr('st_applied')], ['interview', atr('st_interview')], ['offer', atr('st_offer')], ['rejected', atr('st_rejected')]];

function appsPanel() {
  const wrap = h('div');
  wrap.appendChild(h('p', 'note', atr('apps_lead')));
  if (!myApps.length) { wrap.appendChild(h('p', 'rev-none', atr('no_apps'))); return wrap; }
  const board = h('div', 'kanban');
  for (const [v, label] of STATUSES()) {
    const col = h('div', 'kcol');
    const head = h('div', 'kcol-head');
    head.appendChild(h('span', 'kcol-name', label));
    const items = myApps.filter((a) => (a.status || 'applied') === v);
    head.appendChild(h('span', 'kcount', String(items.length)));
    col.appendChild(head);
    if (!items.length) col.appendChild(h('p', 'kempty', atr('k_empty')));
    for (const a of items) {
      const card = h('div', 'kcard');
      card.appendChild(h('div', 'kt', a.title || '—'));
      if (a.company) card.appendChild(h('div', 'kc', a.company));
      const acts = h('div', 'kacts');
      const sel = h('select');
      for (const [sv, slabel] of STATUSES()) { const o = h('option', '', slabel); o.value = sv; if ((a.status || 'applied') === sv) o.selected = true; sel.appendChild(o); }
      sel.addEventListener('change', async () => {
        const { error } = await client().from('applications').update({ status: sel.value, updated_at: new Date().toISOString() }).eq('id', a.id);
        if (error) { toast(atr('err_network')); return; }
        a.status = sel.value; toast(atr('saved_ok')); renderAccount();
      });
      acts.appendChild(sel);
      if (a.url) { const l = h('a', '', atr('apply_open')); l.href = a.url; l.target = '_blank'; l.rel = 'noopener noreferrer'; acts.appendChild(l); }
      const rm = h('button', 'btn ghost', atr('del')); rm.type = 'button';
      rm.addEventListener('click', async () => {
        const { error } = await client().from('applications').delete().eq('id', a.id);
        if (error) return toast(atr('err_network'));
        myApps = myApps.filter((x) => x.id !== a.id); renderAccount();
      });
      acts.appendChild(rm);
      card.appendChild(acts);
      col.appendChild(card);
    }
    board.appendChild(col);
  }
  wrap.appendChild(board);
  return wrap;
}

function appliedFor(job) { return myApps.find((a) => a.job_key === job.url) || null; }

async function recordApplied(job, btn) {
  if (!session) { toast(atr('need_login')); return; }
  if (appliedFor(job)) { toast(atr('applied_done')); return; }
  const { data, error } = await client().from('applications').insert({
    user_id: session.user.id, job_key: job.url, title: job.t, company: job.c || null, url: job.url, status: 'applied',
  }).select().maybeSingle();
  if (error) return toast(atr('err_network'));
  myApps.unshift(data || { job_key: job.url, title: job.t, status: 'applied' });
  if (btn) { btn.textContent = atr('applied_done'); btn.disabled = true; }
  toast(atr('applied_done'));
}

function coverTone(job, tone) {
  const p = profile || {};
  const en = lang() === 'en';
  const name = (p.full_name || '').trim();
  const head = (p.headline || '').trim();
  const yrs = (p.years || '').trim();
  const sk = (p.skills || []).filter(Boolean).slice(0, 4);
  const adv = (p.advantages || '').trim();
  const rawTitle = (window.JOBS && window.JOBS.titleOf) ? window.JOBS.titleOf(job) : (job.t || '');
  const title = (rawTitle === 'إعلان بدون عنوان' || rawTitle === 'Listing without a title') ? '' : rawTitle;
  const comp = (job.c || '').trim();
  const skTxt = sk.join(en ? ', ' : '، ');
  const out = [];
  const push = (x) => { if (x) out.push(x); };
  const cap = (x) => (x ? x.charAt(0).toUpperCase() + x.slice(1) : x);

  if (en) {
    const about = [head ? `I work as ${head}` : '', yrs ? `${yrs} years of experience` : ''].filter(Boolean).join(', ');
    if (tone === 'friendly') {
      push(`Hi ${comp ? comp + ' team' : 'there'},`);
      push(`I saw your posting` + (title ? ` for the ${title} role` : '') + ` and wanted to apply.` + (about ? ` ${cap(about)}.` : ''));
      if (skTxt) push(`What I use most: ${skTxt}.`);
      push(adv);
      push('My CV is attached. Thanks for taking a look.');
    } else if (tone === 'direct') {
      push(`To ${comp || 'the hiring team'}: I am applying` + (title ? ` for the ${title} role` : ' for the advertised role') + '.');
      if (about) push(cap(about) + '.');
      if (skTxt) push(`Core skills: ${skTxt}.`);
      push(adv);
      push('CV attached.');
    } else {
      push(`Dear ${comp ? comp + ' hiring team' : 'Hiring Manager'},`);
      push(`I am writing to apply for ${title ? 'the ' + title + ' position' : 'the advertised position'}.` + (about ? ` ${cap(about)}.` : ''));
      if (skTxt) push(`My main skills are ${skTxt}.`);
      push(adv);
      push('My CV is attached for your review. Thank you for your time.');
    }
  } else {
    const about = [head ? `تخصصي ${head}` : '', yrs ? `لدي ${yrs} سنوات خبرة` : ''].filter(Boolean).join('، ');
    if (tone === 'friendly') {
      push(`مرحباً ${comp ? 'فريق ' + comp : 'فريق التوظيف'}،`);
      push(`رأيت إعلانكم` + (title ? ` لوظيفة ${title}` : '') + ` وأرغب في التقدّم.` + (about ? ` ${about}.` : ''));
      if (skTxt) push(`أكثر ما أستخدمه في عملي: ${skTxt}.`);
      push(adv);
      push('سيرتي الذاتية مرفقة. شكراً لوقتكم.');
    } else if (tone === 'direct') {
      push(`إلى ${comp || 'فريق التوظيف'}: أتقدّم` + (title ? ` لوظيفة ${title}` : ' للوظيفة المعلنة') + '.');
      if (about) push(about + '.');
      if (skTxt) push(`المهارات الأساسية: ${skTxt}.`);
      push(adv);
      push('السيرة الذاتية مرفقة.');
    } else {
      push(`السيد/ة المسؤول عن التوظيف${comp ? ' في ' + comp : ''}،`);
      push(`تحية طيبة،\nأتقدّم للوظيفة` + (title ? `: ${title}` : ' المعلنة') + '.' + (about ? ` ${about}.` : ''));
      if (skTxt) push(`أهم مهاراتي: ${skTxt}.`);
      push(adv);
      push('سيرتي الذاتية مرفقة. شكراً لوقتكم.');
    }
  }
  push(name);
  return out.join('\n\n');
}

function coverNote(job, tone) { return coverTone(job, tone || 'formal'); }

/* ---------------------------------------------------------- المطابقة */
function tokens(s) { return String(s || '').toLowerCase().split(/[^\p{L}\p{N}+#.]+/u).filter((w) => w.length > 2); }

function scoreFor(job) {
  const p = profile || {};
  const pr = p.prefs || {};
  const has = pr.role || (pr.countries || []).length || pr.seniority || pr.type || pr.minSalary || pr.remote || (p.skills || []).length;
  if (!session || !has) return null;
  const parts = [];
  const matched = [];
  const add = (pts, label) => { if (pts > 0) parts.push({ pts: Math.round(pts), label }); return pts; };
  let total = 0;

  const roleT = tokens(pr.role);
  const jobT = tokens(`${job.t} ${job.specAr || ''} ${window.JOBS ? window.JOBS.specLabel(job.specAr) : ''}`);
  if (roleT.length) {
    const hitW = roleT.filter((w) => jobT.includes(w));
    hitW.slice(0, 3).forEach((w) => matched.push(w));
    total += add(Math.min(35, (hitW.length / roleT.length) * 35), atr('m_title'));
  }
  const sk = (p.skills || []).map((s) => s.toLowerCase()).filter(Boolean);
  if (sk.length) {
    const hay = `${job.t} ${job.snip || ''} ${(job.reqs || []).join(' ')}`.toLowerCase();
    const hitW = sk.filter((s) => hay.includes(s));
    hitW.slice(0, 5).forEach((w) => { if (!matched.includes(w)) matched.push(w); });
    total += add(Math.min(30, (hitW.length / sk.length) * 30), atr('m_skills'));
  }
  const prefC = (pr.countries || []).map((x) => x.trim().toLowerCase()).filter(Boolean);
  if (prefC.length) {
    const codes = (job.m || []).map((c) => c.toLowerCase());
    const names = (job.m || []).map((c) => (window.JOBS ? window.JOBS.countryName(c) : c).toLowerCase());
    const hit = prefC.some((x) => codes.includes(x) || names.some((n) => n.includes(x) || x.includes(n)));
    total += add(hit ? 15 : 0, atr('m_country'));
  }
  if (pr.type) total += add(job.ct === pr.type ? 8 : 0, atr('m_type'));
  if (pr.seniority) {
    const t = (job.t || '').toLowerCase();
    const map = { junior: /junior|intern|trainee|entry/, mid: /(^|\s)mid|intermediate/, senior: /senior|sr\.?/, lead: /lead|head|principal|manager|director/ };
    const mine = map[pr.seniority];
    const jobLevel = Object.keys(map).find((k) => map[k].test(t)) || '';
    total += add(!jobLevel || jobLevel === pr.seniority ? 7 : 0, atr('m_senior'));
  }
  const yrs = Number(p.years) || 0;
  if (yrs) {
    const hay = `${job.snip || ''} ${(job.reqs || []).join(' ')}`;
    const m = hay.match(/(\d{1,2})\s*(?:\+|plus)?\s*(?:years|yrs|سنة|سنوات)/i);
    const need = m ? Number(m[1]) : 0;
    if (need) total += add(need <= yrs ? 10 : (need - yrs <= 1 ? 4 : 0), atr('m_years'));
  }
  const langs = (p.languages || []).map((x) => String(x).toLowerCase()).filter(Boolean);
  if (langs.length && job.lg) {
    const lg = String(job.lg).toLowerCase();
    const ar = (x) => x.includes('عرب') || x === 'ar' || x.includes('arabic');
    const en = (x) => x.includes('إنجليز') || x.includes('انجليز') || x === 'en' || x.includes('english');
    const hit = langs.some((x) => (lg === 'ar' && ar(x)) || (lg === 'en' && en(x)) || x.startsWith(lg) || lg.startsWith(x));
    total += add(hit ? 8 : 0, atr('m_lang'));
  }
  if (pr.minSalary && job.sal) {
    const n = Number(String(job.sal).replace(/[^\d]/g, ''));
    if (n) total += add(n >= pr.minSalary ? 5 : 0, atr('m_salary'));
  }
  if (job.posted) {
    const age = (Date.now() - new Date(job.posted).getTime()) / 86400000;
    total += add(age <= 14 ? 5 : 0, atr('m_recent'));
  }
  return { total: Math.max(0, Math.min(100, Math.round(total))), parts, matched };
}

/* ---------------------------------------------------------- نافذة الإعلان */
let sheetJob = null;


const DESC_CACHE = new Map();
const DESC_PENDING = new Map();
function loadDesc(job) {
  const k = job && job.k;
  if (!k) return Promise.resolve('');
  if (DESC_CACHE.has(k)) return Promise.resolve(DESC_CACHE.get(k));
  if (DESC_PENDING.has(k)) return DESC_PENDING.get(k);
  const pr = fetch('desc/' + k[0] + '.json', { cache: 'force-cache' })
    .then((r) => (r.ok ? r.json() : {}))
    .then((o) => {
      const v = (o && typeof o[k] === 'string') ? o[k] : '';
      DESC_CACHE.set(k, v);
      return v;
    })
    .catch(() => '');
  DESC_PENDING.set(k, pr);
  return pr;
}

function openJob(job) {
  sheetJob = job;
  const wrap = document.getElementById('sheet-wrap');
  const sheet = document.getElementById('sheet');
  if (!wrap || !sheet) return;
  sheet.textContent = '';

  const head = h('div', 'sheet-head');
  const title = h('h2', '', (window.JOBS && window.JOBS.titleOf) ? window.JOBS.titleOf(job) : job.t); title.id = 'sheet-title';
  const close = h('button', 'sheet-close', '✕'); close.type = 'button';
  close.setAttribute('aria-label', atr('back'));
  close.addEventListener('click', closeJob);
  head.append(title, close);
  sheet.appendChild(head);
  const compLine = h('p', 'sheet-company', `${job.c || atr('no_company')} · ${window.JOBS ? window.JOBS.placeText(job) : ''}`);
  if (window.JOBS && window.JOBS.companyVerified && window.JOBS.companyVerified(job)) {
    const why = document.documentElement.dir === 'ltr'
      ? 'Verified company: its own site on this domain publishes a contact email on the same domain, and we checked it.'
      : 'الشركة موثوقة: موقعها الرسمي على الدومين ده فيه إيميل تواصل بنفس الدومين، اتأكدنا منه.';
    const vb = h('span', 'mark verified');
    vb.innerHTML = (window.VERIFIED_ICON || '') + '<span class="mark-word">' + (document.documentElement.dir === 'ltr' ? 'Verified' : 'موثوق') + '</span>';
    vb.title = why;
    vb.setAttribute('role', 'img');
    vb.setAttribute('aria-label', why);
    compLine.appendChild(document.createTextNode(' '));
    compLine.appendChild(vb);
  }
  sheet.appendChild(compLine);

  const marks = h('div', 'marks');
  const affJ = (window.MONETIZE_API && window.MONETIZE_API.affiliateFor) ? window.MONETIZE_API.affiliateFor(job) : null;
  if (window.JOBS && window.JOBS.badgeOk(job)) { const b = h('span', 'mark trust', window.JOBS.tr('badge_label')); marks.appendChild(b); }
  const feed = window.JOBS ? window.JOBS.isFeed(job) : true;
  const ats = window.JOBS && window.JOBS.isAts ? window.JOBS.isAts(job) : false;
  marks.appendChild(h('span', 'mark ' + ((feed || ats) ? 'feed' : 'direct'),
    window.JOBS ? window.JOBS.tr(feed ? 'src_mark_feed' : (ats ? 'src_mark_ats' : 'src_mark_direct')) : ''));
  const sus = window.JOBS ? window.JOBS.suspicion(job) : [];
  if (sus.length) marks.appendChild(h('span', 'mark flag', window.JOBS.tr('flag_text')));
  const sc = scoreFor(job);
  if (sc && sc.total >= 45) marks.appendChild(h('span', 'mark match', window.JOBS.tr('match_chip', sc.total)));
  if (affJ) marks.appendChild(h('span', 'mark', atr('aff_mark')));
  sheet.appendChild(marks);

  /* الوصف الكامل: يُطلب مرة واحدة عند فتح الإعلان من desc/<أول حرف من k>.json */
  if (job.k) {
    const EN = document.documentElement.dir === 'ltr';
    const box = h('section', 'sheet-desc');
    box.appendChild(h('p', 'sheet-desc-note', EN ? 'Loading the full description…' : 'بحمّل الوصف الكامل…'));
    sheet.appendChild(box);
    loadDesc(job).then((txt) => {
      box.textContent = '';
      if (!txt) { box.remove(); return; }
      box.appendChild(h('h3', 'sheet-desc-h', EN ? 'About this job' : 'عن الوظيفة'));
      txt.split(/\n{2,}/).forEach((para) => {
        const line = para.trim();
        if (!line) return;
        box.appendChild(h('p', 'sheet-desc-p', line));
      });
      box.appendChild(h('p', 'sheet-desc-src', EN ? 'From the original posting. Read it there before you apply.' : 'من نص الإعلان الأصلي. راجعه هناك قبل التقديم.'));
    });
  }


  if (window.JOBS && window.JOBS.badgeOk(job)) {
    const d = h('details', 'why');
    d.appendChild(h('summary', '', window.JOBS.tr('badge_why')));
    d.appendChild(h('p', '', window.JOBS.tr('badge_body', window.JOBS.badgeHost(job))));
    sheet.appendChild(d);
  }
  const d2 = h('details', 'why');
  const srcName = (window.JOBS && window.JOBS.DATA && window.JOBS.DATA.labels[job.src]) || job.src || '';
  d2.appendChild(h('summary', '', window.JOBS ? window.JOBS.tr('source', srcName) : srcName));
  d2.appendChild(h('p', '', window.JOBS ? window.JOBS.tr('src_mark_body', srcName) : ''));
  sheet.appendChild(d2);
  if (sus.length) {
    const d3 = h('details', 'why');
    d3.appendChild(h('summary', '', window.JOBS.tr('flag_text')));
    d3.appendChild(h('p', '', window.JOBS.tr('flag_body', sus.join(window.JOBS.tr('sep')))));
    sheet.appendChild(d3);
  }
  if (sc && sc.parts.length) {
    const d4 = h('details', 'why');
    d4.appendChild(h('summary', '', atr('why_title')));
    d4.appendChild(h('p', '', sc.parts.map((x) => `${x.label} (+${x.pts})`).join(' · ')));
    if (sc.matched && sc.matched.length) d4.appendChild(h('p', 'note', `${atr('m_words')}: ${sc.matched.join(' · ')}`));
    sheet.appendChild(d4);
  }

  const fields = h('dl', 'fields');
  const row = (k, v) => {
    if (!v) return;
    const d = h('div');
    const dd = h('dd');
    if (window.JOBS && window.JOBS.numNode) dd.appendChild(window.JOBS.numNode(v)); else dd.textContent = v;
    d.append(h('dt', '', k), dd);
    fields.appendChild(d);
  };
  row(window.JOBS ? window.JOBS.tr('f_loc') : 'Location', window.JOBS ? window.JOBS.placeText(job) : '');
  const CTX = lang() === 'en'
    ? { fulltime: 'Full-time', parttime: 'Part-time', contract: 'Contract', temporary: 'Temporary', internship: 'Internship' }
    : { fulltime: 'دوام كامل', parttime: 'دوام جزئي', contract: 'عقد', temporary: 'مؤقت', internship: 'تدريب' };
  row(window.JOBS ? window.JOBS.tr('f_type') : 'Type', job.ct ? (CTX[job.ct] || job.ct) : '');
  row(window.JOBS ? window.JOBS.tr('f_sal') : 'Salary', job.sal || '');
  row(window.JOBS ? window.JOBS.tr('f_dl') : 'Deadline', job.dl ? (window.JOBS ? window.JOBS.fmtDate(job.dl) : '') : '');
  row(window.JOBS ? window.JOBS.tr('f_hrs') : 'Hours', job.hrs || '');
  sheet.appendChild(fields);

  const acts = h('div', 'sheet-actions');
  const apply = h('a', 'btn accent', atr('apply_open')); apply.href = affJ ? affJ.url : job.url; apply.target = '_blank'; apply.rel = 'noopener noreferrer';
  acts.appendChild(apply);
  const prep = h('button', 'btn line', atr('prep')); prep.type = 'button';
  acts.appendChild(prep);
  const done = h('button', 'btn line', appliedFor(job) ? atr('applied_done') : atr('applied_btn'));
  done.type = 'button'; done.disabled = !!appliedFor(job);
  done.addEventListener('click', () => recordApplied(job, done));
  acts.appendChild(done);
  sheet.appendChild(acts);

  const prepHost = h('div'); prepHost.hidden = true; sheet.appendChild(prepHost);
  prep.addEventListener('click', () => { prepHost.hidden = !prepHost.hidden; if (!prepHost.hidden) drawPrep(prepHost, job); });

  if (job.reqs && job.reqs.length) {
    sheet.appendChild(h('h3', '', window.JOBS ? window.JOBS.tr('reqs') : ''));
    const ul = h('ul', 'tips'); ul.dir = 'ltr'; ul.lang = 'en';
    for (const r of job.reqs) ul.appendChild(h('li', '', r));
    sheet.appendChild(ul);
  } else if (job.snip) {
    const p = h('p', 'snip', job.snip); p.dir = 'auto'; sheet.appendChild(p);
  }

  sheet.appendChild(reviewsBlock(job));

  wrap.hidden = false;
  document.body.style.overflow = 'hidden';
  close.focus();
  if (location.hash.indexOf('job=') < 0) history.replaceState(null, '', location.pathname + location.search + '#job=' + encodeURIComponent(job.url));
}

function closeJob() {
  const wrap = document.getElementById('sheet-wrap');
  if (wrap) wrap.hidden = true;
  document.body.style.overflow = '';
  sheetJob = null;
  if (location.hash.indexOf('job=') >= 0) history.replaceState(null, '', location.pathname + location.search);
}

function drawPrep(host, job) {
  host.textContent = '';
  const card = h('div', 'auth-card'); card.style.maxWidth = 'none'; card.style.marginTop = '10px';
  card.appendChild(h('h2', '', atr('prep_title')));
  card.appendChild(h('p', 'lead', atr('prep_lead')));

  let tone = 'formal';
  const ta = h('textarea'); ta.value = coverTone(job, tone); ta.dir = 'auto'; ta.style.width = '100%'; ta.style.minHeight = '150px';
  ta.style.padding = '10px 12px'; ta.style.border = '1px solid var(--line-2)'; ta.style.borderRadius = '10px'; ta.style.fontSize = '15px'; ta.style.lineHeight = '1.7';

  const toneWrap = h('div');
  toneWrap.appendChild(h('span', 'filter-label', atr('tone_label')));
  const chips = h('div', 'chips');
  const TONES = [['formal', 'tone_formal'], ['friendly', 'tone_friendly'], ['direct', 'tone_direct']];
  const btns = TONES.map(([v, k]) => {
    const b = h('button', 'btn chip' + (v === tone ? ' selected' : ''), atr(k)); b.type = 'button';
    b.addEventListener('click', () => {
      tone = v; ta.value = coverTone(job, v);
      btns.forEach((x) => x.classList.toggle('selected', x === b));
    });
    chips.appendChild(b); return b;
  });
  toneWrap.appendChild(chips);
  card.appendChild(toneWrap);

  card.appendChild(ta);
  card.appendChild(h('p', 'note', atr('tone_src')));

  const cp = h('button', 'btn line', atr('copy')); cp.type = 'button';
  cp.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(ta.value); cp.textContent = atr('copied'); }
    catch { ta.select(); document.execCommand('copy'); cp.textContent = atr('copied'); }
  });
  card.appendChild(cp);
  const cv = myFiles[0];
  if (cv) {
    const b = h('button', 'btn line', atr('cv_ready') + ': ' + cv.name.replace(/^\d+-/, '')); b.type = 'button';
    b.style.marginInlineStart = '8px';
    b.addEventListener('click', async () => {
      const { data, error } = await client().storage.from(BUCKET).createSignedUrl(`${session.user.id}/${cv.name}`, 600);
      if (!error) window.open(data.signedUrl, '_blank', 'noopener');
    });
    card.appendChild(b);
  } else {
    card.appendChild(h('p', 'note', atr('cv_none')));
  }
  host.appendChild(card);
}

/* ---------------------------------------------------------- التقييمات */
function reviewsBlock(job) {
  const wrap = h('div');
  wrap.appendChild(h('h3', '', atr('rev_title')));
  wrap.appendChild(h('p', 'rev-none', atr('rev_rating_none')));
  const c = (job.c || '').trim();
  if (!c) { wrap.appendChild(h('p', 'rev-none', atr('rev_none'))); return wrap; }
  const q = encodeURIComponent(c);
  const links = [
    ['emp', 'Indeed', `https://www.indeed.com/companies/search?q=${q}`],
    ['emp', 'Glassdoor', `https://www.google.com/search?q=site%3Aglassdoor.com+${q}+reviews`],
    ['cust', 'Trustpilot', `https://www.trustpilot.com/search?query=${q}`],
    ['cust', 'Google', `https://www.google.com/search?q=${q}+reviews`],
  ];
  const ul = h('ul', 'rev-links');
  for (const [kind, name, href] of links) {
    const li = h('li');
    li.appendChild(h('span', 'rev-kind', kind === 'emp' ? atr('rev_emp') : atr('rev_cust')));
    const a = h('a', '', name + ' — ' + atr('rev_search', c));
    a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer';
    li.appendChild(a);
    ul.appendChild(li);
  }
  wrap.appendChild(ul);
  wrap.appendChild(h('p', 'note', atr('rev_links_note')));
  wrap.appendChild(h('h3', '', atr('tips_title')));
  const tips = h('ul', 'tips');
  for (const t of atr('tips')) tips.appendChild(h('li', '', t));
  wrap.appendChild(tips);
  return wrap;
}

/* ---------------------------------------------------------- الربط والتشغيل */
function openFromHash() {
  const m = location.hash.match(/job=([^&]+)/);
  if (!m || !window.JOBS || !window.JOBS.DATA) return false;
  let url = '';
  try { url = decodeURIComponent(m[1]); } catch { return false; }
  const job = window.JOBS.DATA.jobs.find((j) => j.url === url);
  if (!job) return false;
  openJob(job);
  return true;
}

/* مطابقة ملف الباحث: دولة الملف + وظيفته/تخصصه، بلا إرسال أي شيء لأي جهة. */
function hasProfile() {
  if (!session || !profile) return false;
  const pr = prefsOf();
  return !!(pr.home_country || pr.role || (pr.countries || []).length);
}

function matchFilter(job) {
  const pr = prefsOf();
  const home = (pr.home_country || '').toLowerCase();
  const prefC = (pr.countries || []).map((x) => String(x).trim().toLowerCase()).filter(Boolean);
  const cc = (job.m || []).map((x) => x.toLowerCase());
  if (home) { if (!cc.includes(home)) return false; }
  else if (prefC.length) {
    const names = (job.m || []).map((c) => (window.JOBS ? window.JOBS.countryName(c) : c).toLowerCase());
    if (!prefC.some((x) => cc.includes(x) || names.some((n) => n.includes(x) || x.includes(n)))) return false;
  }
  const roleT = tokens(pr.role);
  if (roleT.length) {
    const hay = `${job.t} ${job.specAr || ''} ${window.JOBS ? window.JOBS.specLabel(job.specAr) : ''}`.toLowerCase();
    if (!roleT.some((w) => hay.includes(w))) return false;
  }
  return true;
}

function openSeekers() {
  seekerMode = true;
  acctTab = 'profile';
  refreshAuth().then(() => {
    renderAccount();
    if (window.JOBS) window.JOBS.switchView('account');
    window.scrollTo({ top: 0 });
    if (window.JOBS) window.JOBS.render();
  });
}

window.ACC = { openJob, closeJob, scoreFor, openSeekers, hasProfile, matchFilter, get session() { return session; }, get profile() { return profile; } };

function bootAccount() {
  const btn = document.getElementById('account-btn');
  if (btn) btn.addEventListener('click', () => {
    seekerMode = false;
    renderAccount();
    if (window.JOBS) window.JOBS.switchView('account');
    window.scrollTo({ top: 0 });
  });
  const seekBtn = document.getElementById('seekers-btn');
  if (seekBtn) seekBtn.addEventListener('click', () => { if (window.ACC) window.ACC.openSeekers(); });
  const langBtn = document.getElementById('lang-btn');
  if (langBtn) langBtn.addEventListener('click', () => {
    renderAccount();
    if (sheetJob) openJob(sheetJob);
    if (location.hash.indexOf('job=') < 0 && sheetJob) { /* يبقى مفتوحاً */ }
  });
  const wrap = document.getElementById('sheet-wrap');
  if (wrap) wrap.addEventListener('click', (e) => { if (e.target === wrap) closeJob(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && sheetJob) closeJob(); });
  window.addEventListener('hashchange', () => { if (!openFromHash() && !location.hash) closeJob(); });

  refreshAuth().then(() => {
    renderAccount();
    if (window.JOBS) window.JOBS.render();
    if (!openFromHash()) {
      let tries = 0;
      const t = setInterval(() => {
        tries += 1;
        if (openFromHash() || tries > 40) clearInterval(t);
      }, 250);
    }
  });
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootAccount);
else bootAccount();
/* الحساب الشخصي: تسجيل دخول، ملف، سيرة ذاتية خاصة، تفضيلات، مطابقة، وتقديمات.
   كل شيء اختياري: التصفح والمحفوظات يعملان بدون حساب. لا نرسل أي طلب وظيفة عنك. */
const SB_URL = 'https://looepytttvyowhtenmnp.supabase.co';
const SB_KEY = 'sb_publishable_plh7kOsXIUyhygzfOLwrGA_udznt6Df';
const BUCKET = 'docs';

const A = {
  ar: {
    btn: 'الحساب', btn_in: 'حسابي', back: 'رجوع للوظائف', seekers_btn: 'للباحثين عن شغل',
    seekers_lead: 'أنشئ حساباً وارفع سيرتك مرة واحدة، ونعرض لك الوظائف اللي تناسب دولتك وتخصصك. التصفح والمحفوظات تبقى بدون حساب زي ما هي.',
    seekers_intro: 'هذا ملف الباحث عن شغل: بياناتك وسيرتك في مكان واحد. الملف لا يظهر لأي شركة ولا لأي زائر، وسيرتك لا تُرسل مع أي تقديم تلقائياً — أنت اللي تنزّلها وترسلها بنفسك.',
    p_country: 'الدولة اللي أنت فيها', p_city: 'المدينة', p_notice: 'مدة الإشعار', p_country_none: 'اختر دولة',
    notice_opts: ['فوري', 'أسبوع', 'أسبوعان', 'شهر', 'شهران', '3 أشهر'],
    confirm_needed: 'أكّد بريدك من الرسالة اللي وصلتك، وبعدها تقدر ترفع سيرتك.',
    err_size: 'الملف أكبر من 5 ميجا. اضغطه أو ارفع نسخة أصغر.', err_type: 'المسموح PDF أو Word فقط.',
    err_unconfirmed: 'لازم تأكّد بريدك أولاً قبل رفع السيرة.',
    sign_in_title: 'ادخل لحسابك', sign_in_lead: 'الحساب يحفظ تفضيلاتك وسيرتك مرة واحدة، ويرتّب لك الوظائف على مقاسك. التصفح والمحفوظات شغّالين بدون حساب زي ما هم.',
    email: 'البريد الإلكتروني', password: 'كلمة السر', name: 'الاسم',
    sign_in: 'ادخل', sign_up: 'أنشئ حساباً', forgot: 'نسيت كلمة السر؟', browse: 'تصفح بدون حساب',
    sign_up_title: 'حساب جديد', sign_up_lead: 'بريد وكلمة سر فقط. تقدر تكمّل ملفك بعدين.',
    no_account: 'ما عندك حساب؟', have_account: 'عندك حساب؟',
    reset_sent: 'لو البريد مسجّل عندنا، وصلك رابط لتعيين كلمة سر جديدة.',
    confirm_sent: 'وصلتك رسالة تأكيد على بريدك. اضغط الرابط فيها، وبعدها ادخل بنفس البريد وكلمة السر.',
    err_creds: 'البريد أو كلمة السر غير صحيحة.', err_email: 'اكتب بريداً صحيحاً.', err_short: 'كلمة السر 6 أحرف على الأقل.',
    err_network: 'تعذّر الاتصال. جرّب مرة أخرى.', err_taken: 'هذا البريد مسجّل من قبل. جرّب الدخول.',
    saved_ok: 'تم الحفظ.', signout: 'اخرج من الحساب',
    tab_profile: 'ملفي', tab_prefs: 'تفضيلاتي', tab_apps: 'تقديماتي',
    p_lead: 'هذا الملف يخصك أنت. لا يظهر لأي شركة ولا لأي زائر، ولا يُرسل مع أي تقديم تلقائياً.',
    full_name: 'الاسم الكامل', headline: 'المسمى أو التخصص', years: 'سنوات الخبرة', skills: 'المهارات',
    skills_hint: 'اكتبها مفصولة بفاصلة، مثال: Excel، تحليل بيانات، تفاوض', quals: 'المؤهلات والشهادات',
    langs: 'اللغات', langs_hint: 'مثال: عربي (أم)، إنجليزي (متقدم)', adv: 'ما يميّزك',
    save: 'احفظ', saving: 'جارٍ الحفظ…',
    docs_title: 'السيرة الذاتية والشهادات', docs_hint: 'PDF أو Word فقط، حتى 5 ميجا. من الموبايل تقدر تختار ملفاً من جهازك.',
    docs_private: 'الملفات خاصة: أنت الوحيد الذي يقدر يفتحها. تُخزَّن في حسابك، ولا تُشارك مع أي شركة إلا لو نزّلتها أنت وأرسلتها بنفسك.',
    upload: 'ارفع ملفاً', uploading: 'جارٍ الرفع…', no_files: 'لا يوجد ملف مرفوع بعد.',
    download: 'نزّل', del: 'احذف', del_confirm: 'تحذف هذا الملف نهائياً؟',
    prefs_lead: 'تُستخدم لترتيب الوظائف لك فقط. لا تغيّر ما يعرضه الموقع للزوار.',
    pr_role: 'الوظيفة أو التخصص اللي تدور عليه', pr_countries: 'الدول المفضّلة', pr_countries_hint: 'أسماء أو رموز مفصولة بفاصلة، مثال: DE، Netherlands، Japan',
    pr_senior: 'المستوى', pr_type: 'نوع العقد', pr_salary: 'أقل راتب مقبول (سنوي، بعملة الإعلان)', pr_remote: 'أقبل العمل عن بُعد',
    sen_any: 'أي مستوى', sen_junior: 'مبتدئ', sen_mid: 'متوسط', sen_senior: 'خبير', sen_lead: 'قيادي',
    apps_lead: 'تسجّلها أنت بيدك بعد ما تقدّم على الإعلان. الموقع لا يرسل أي طلب، ولا يدّعي أنه أرسل.',
    no_apps: 'لا يوجد تقديم مسجّل بعد. افتح أي إعلان واضغط «سجّلت تقديمي».',
    st_applied: 'قدّمت', st_interview: 'مقابلة', st_rejected: 'رفض', st_offer: 'عرض عمل',
    apply_open: 'قدّم على الإعلان', prep: 'جهّز طلبي', applied_btn: 'سجّلت تقديمي', applied_done: 'مسجّل في تقديماتي',
    tone_label: 'نبرة الرسالة', tone_formal: 'رسمية', tone_friendly: 'ودّية', tone_direct: 'مباشرة',
    tone_src: 'الرسالة تُبنى من بيانات ملفك فقط، ولا نضيف خبرة لم تكتبها.',
    m_words: 'كلمات مشتركة مع سيرتك', k_empty: 'لا شيء هنا', aff_mark: 'رابط شريك',
    prep_title: 'جهّز طلبك', prep_lead: 'انسخ النص ده في رسالة التقديم، ونزّل سيرتك وارفعها في موقع الشركة. نحن لا نرسل شيئاً عنك.',
    copy: 'انسخ النص', copied: 'تم النسخ', cv_ready: 'سيرتك', cv_none: 'ما فيه سيرة مرفوعة. ارفعها من «ملفي» عشان تنزلها من هنا.',
    cover_hi: (n) => `تحية طيبة${n ? ' ' + n : ''}،`,
    cover_body: (t, c) => `أتقدّم لوظيفة ${t}${c ? ' في ' + c : ''}.`,
    cover_close: 'مرفق سيرتي الذاتية. شكراً لوقتكم.',
    rev_title: 'تقييمات الشركة', rev_rating_none: 'لا نعرض تقييماً رقمياً هنا لأننا لم نقرأه من مصدر مسموح لنا.',
    rev_emp: 'تقييمات الموظفين', rev_cust: 'تقييمات العملاء',
    rev_links_note: 'هذه روابط بحث خارجية عن الشركة على المواقع اللي يستخدمها الناس. لا ندّعي أن للشركة صفحة هناك.',
    rev_none: 'لا يوجد اسم شركة في هذا الإعلان، فلا يمكن البحث عن تقييمات.',
    rev_search: (c) => `ابحث عن «${c}»`,
    tips_title: 'قبل ما تعتمد على التقييمات',
    tips: ['اقرأ الأحدث أولاً: الشركة تتغير، وتقييم من 2019 لا يوصف 2026.', 'قلة التقييمات لا تعني شركة سيئة؛ قد تعني شركة صغيرة.', 'التقييم المنخفض كله في أسبوع واحد غالباً حملة، والتقييم العالي كله في أسبوع واحد إعلان.', 'قارن التقييم بوظيفتك أنت: تقييم مهندس لا يوصف مندوب مبيعات.', 'اسأل في المقابلة عن سبب ترك آخر شخص للوظيفة.'],
    why_title: 'لماذا ظهر لك هذا الإعلان', why_none: 'لا توجد تفضيلات محفوظة بعد، فترتيب الإعلانات كما هو.',
    m_title: 'عنوان الوظيفة', m_skills: 'مهاراتك', m_country: 'الدولة', m_type: 'نوع العقد', m_senior: 'المستوى', m_salary: 'الراتب', m_recent: 'حديث',
    m_years: 'سنوات خبرتك', m_lang: 'لغة الإعلان',
    del_account: 'احذف حسابي', del_account_note: 'يحذف ملفك وملفاتك وتقديماتك نهائياً. لا يمكن الرجوع.', del_account_confirm: 'متأكد؟ سيُحذف كل شيء نهائياً.',
    need_login: 'ادخل لحسابك عشان تحفظ تفضيلاتك وتقديماتك. المحفوظات على هذا الجهاز شغّالة بدون حساب.',
    loading: 'جارٍ التحميل…',
  },
  en: {
    btn: 'Account', btn_in: 'My account', back: 'Back to jobs', seekers_btn: 'For job seekers',
    seekers_lead: 'Create an account and upload your CV once, and we show you the listings that fit your country and your field. Browsing and saving stay account-free, exactly as now.',
    seekers_intro: 'This is the job seeker profile: your details and your CV in one place. It is not shown to any company or visitor, and your CV is never sent with any application automatically. You download it and send it yourself.',
    p_country: 'The country you are in', p_city: 'City', p_notice: 'Notice period', p_country_none: 'Choose a country',
    notice_opts: ['Immediately', 'One week', 'Two weeks', 'One month', 'Two months', 'Three months'],
    confirm_needed: 'Confirm your email from the message we sent, then you can upload your CV.',
    err_size: 'That file is over 5 MB. Compress it or upload a smaller copy.', err_type: 'PDF or Word only.',
    err_unconfirmed: 'Confirm your email first, then upload your CV.',
    sign_in_title: 'Sign in', sign_in_lead: 'An account keeps your preferences and CV in one place and ranks jobs for you. Browsing and saving work without an account, exactly as now.',
    email: 'Email', password: 'Password', name: 'Name',
    sign_in: 'Sign in', sign_up: 'Create account', forgot: 'Forgot password?', browse: 'Browse without an account',
    sign_up_title: 'New account', sign_up_lead: 'Email and password only. You can fill in your profile later.',
    no_account: 'No account yet?', have_account: 'Already have an account?',
    reset_sent: 'If that email is registered, a reset link is on its way.',
    confirm_sent: 'We sent a confirmation link to your email. Open it, then sign in with the same address and password.',
    err_creds: 'That email or password is not right.', err_email: 'Enter a valid email.', err_short: 'Password needs at least 6 characters.',
    err_network: 'Could not connect. Try again.', err_taken: 'That email is already registered. Try signing in.',
    saved_ok: 'Saved.', signout: 'Sign out',
    tab_profile: 'My profile', tab_prefs: 'Preferences', tab_apps: 'My applications',
    p_lead: 'This profile is yours. It is not shown to any company or visitor, and it is never sent with an application automatically.',
    full_name: 'Full name', headline: 'Title or field', years: 'Years of experience', skills: 'Skills',
    skills_hint: 'Separate with commas, e.g. Excel, data analysis, negotiation', quals: 'Qualifications and certificates',
    langs: 'Languages', langs_hint: 'e.g. Arabic (native), English (advanced)', adv: 'What sets you apart',
    save: 'Save', saving: 'Saving…',
    docs_title: 'CV and certificates', docs_hint: 'PDF or Word only, up to 5 MB. On a phone you can pick a file from your device.',
    docs_private: 'Private files: only you can open them. They sit in your account and are never shared with a company unless you download and send them yourself.',
    upload: 'Upload a file', uploading: 'Uploading…', no_files: 'No file uploaded yet.',
    download: 'Download', del: 'Delete', del_confirm: 'Delete this file permanently?',
    prefs_lead: 'Used only to rank jobs for you. It does not change what the site shows visitors.',
    pr_role: 'Role or field you want', pr_countries: 'Preferred countries', pr_countries_hint: 'Names or codes, comma separated, e.g. DE, Netherlands, Japan',
    pr_senior: 'Level', pr_type: 'Contract type', pr_salary: 'Lowest acceptable salary (yearly, in the ad\'s currency)', pr_remote: 'I accept remote work',
    sen_any: 'Any level', sen_junior: 'Junior', sen_mid: 'Mid', sen_senior: 'Senior', sen_lead: 'Lead',
    apps_lead: 'You record these yourself after you apply on the listing. The site sends nothing and never claims it did.',
    no_apps: 'Nothing recorded yet. Open any listing and tap "I applied".',
    st_applied: 'Applied', st_interview: 'Interview', st_rejected: 'Rejected', st_offer: 'Offer',
    apply_open: 'Apply on the listing', prep: 'Prepare my application', applied_btn: 'I applied', applied_done: 'Recorded',
    tone_label: 'Letter tone', tone_formal: 'Formal', tone_friendly: 'Friendly', tone_direct: 'Direct',
    tone_src: 'The letter is built only from your profile fields. We add no experience you did not write.',
    m_words: 'Words shared with your CV', k_empty: 'Nothing here', aff_mark: 'Partner link',
    prep_title: 'Prepare your application', prep_lead: 'Copy this into the application message, download your CV and upload it on the company site. We send nothing for you.',
    copy: 'Copy the text', copied: 'Copied', cv_ready: 'Your CV', cv_none: 'No CV uploaded. Add one under "My profile" to download it here.',
    cover_hi: (n) => `Hello${n ? ' ' + n : ''},`,
    cover_body: (t, c) => `I am applying for the ${t} role${c ? ' at ' + c : ''}.`,
    cover_close: 'My CV is attached. Thank you for your time.',
    rev_title: 'Company reviews', rev_rating_none: 'No numeric rating is shown here, because we have not read one from a source we are allowed to use.',
    rev_emp: 'Employee reviews', rev_cust: 'Customer reviews',
    rev_links_note: 'These are external search links for the company on the sites people actually use. We do not claim the company has a page there.',
    rev_none: 'This listing names no company, so there is nothing to search reviews for.',
    rev_search: (c) => `Search "${c}"`,
    tips_title: 'Before you lean on reviews',
    tips: ['Read the newest first: companies change, and a 2019 review does not describe 2026.', 'Few reviews does not mean a bad employer; it may just be a small one.', 'A pile of bad reviews in one week is usually a campaign, and so is a pile of glowing ones.', 'Compare with your own role: an engineer\'s review does not describe a sales job.', 'Ask in the interview why the last person left.'],
    why_title: 'Why this listing is here for you', why_none: 'No preferences saved yet, so listings are in their normal order.',
    m_title: 'Job title', m_skills: 'Your skills', m_country: 'Country', m_type: 'Contract type', m_senior: 'Level', m_salary: 'Salary', m_recent: 'Recent',
    m_years: 'Your years of experience', m_lang: 'Listing language',
    del_account: 'Delete my account', del_account_note: 'Deletes your profile, files and applications permanently. This cannot be undone.', del_account_confirm: 'Are you sure? Everything will be deleted permanently.',
    need_login: 'Sign in to keep preferences and applications. Saved jobs on this device work without an account.',
    loading: 'Loading…',
  },
};
const atr = (k, ...a) => { const v = (A[window.JOBS ? window.JOBS.LANG : 'ar'] || A.ar)[k]; return typeof v === 'function' ? v(...a) : (v == null ? k : v); };
const lang = () => (window.JOBS ? window.JOBS.LANG : 'ar');
const h = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
const esc = (s) => String(s == null ? '' : s);

let sb = null, session = null, profile = null, myApps = [], myFiles = [], acctTab = 'profile', seekerMode = false;
const prefsOf = () => (profile && profile.prefs) || {};
function client() {
  if (!sb && window.supabase) sb = window.supabase.createClient(SB_URL, SB_KEY, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
  return sb;
}
function toast(text) {
  const t = document.getElementById('toast');
  t.textContent = text; t.hidden = false;
  clearTimeout(toast._t);
  toast._t = setTimeout(() => { t.hidden = true; }, 3800);
}

/* ---------------------------------------------------------- حالة الدخول */
async function refreshAuth() {
  try {
    const c = client();
    if (!c) return;
    const { data } = await c.auth.getSession();
    session = data.session || null;
    if (session) await loadAccount();
    else { profile = null; myApps = []; myFiles = []; }
  } catch (err) { console.warn('auth', err); }
}

async function loadAccount() {
  const c = client(); if (!c || !session) return;
  const uid = session.user.id;
  const [p, a, f] = await Promise.all([
    c.from('profiles').select('*').eq('id', uid).maybeSingle(),
    c.from('applications').select('*').order('created_at', { ascending: false }),
    c.storage.from(BUCKET).list(uid, { limit: 50, sortBy: { column: 'created_at', order: 'desc' } }),
  ]);
  profile = p.data || null;
  myApps = a.data || [];
  myFiles = (f.data || []).filter((x) => x.name && x.name !== '.emptyFolderPlaceholder');
}

function msg(host, text, kind) {
  const m = h('p', 'msg ' + (kind || 'err'), text || '');
  host.textContent = '';
  if (text) host.appendChild(m);
}

/* ---------------------------------------------------------- شاشة الحساب */
function accountHost() { return document.getElementById('view-account'); }

function renderAccount() {
  const host = accountHost(); if (!host) return;
  host.textContent = '';
  const tabBtn = document.getElementById('account-btn-label');
  if (tabBtn) tabBtn.textContent = session ? atr('btn_in') : atr('btn');
  if (!session) { renderAuth(host); return; }

  if (seekerMode) {
    host.appendChild(h('h2', '', atr('seekers_btn')));
    host.appendChild(h('p', 'lead', atr('seekers_intro')));
  }

  const tabs = h('div', 'acct-tabs');
  for (const [k, label] of [['profile', atr('tab_profile')], ['prefs', atr('tab_prefs')], ['apps', atr('tab_apps')]]) {
    const b = h('button', k === acctTab ? 'selected' : '', label);
    b.type = 'button';
    b.addEventListener('click', () => { acctTab = k; renderAccount(); });
    tabs.appendChild(b);
  }
  host.appendChild(tabs);

  if (acctTab === 'profile') host.appendChild(profilePanel());
  else if (acctTab === 'prefs') host.appendChild(prefsPanel());
  else host.appendChild(appsPanel());

  const out = h('div', 'actions');
  const signout = h('button', 'btn ghost', atr('signout')); signout.type = 'button';
  signout.addEventListener('click', async () => {
    await client().auth.signOut();
    session = null; profile = null; myApps = []; myFiles = [];
    renderAccount(); if (window.JOBS) window.JOBS.render();
  });
  out.appendChild(signout);
  const del = h('button', 'btn ghost', atr('del_account')); del.type = 'button';
  del.addEventListener('click', deleteAccount);
  out.appendChild(del);
  host.appendChild(out);
  host.appendChild(h('p', 'note', atr('del_account_note')));
}

function renderAuth(host) {
  const card = h('div', 'auth-card');
  let mode = 'in';
  const draw = () => {
    card.textContent = '';
    card.appendChild(h('h2', '', mode === 'in' ? atr('sign_in_title') : atr('sign_up_title')));
    card.appendChild(h('p', 'lead', seekerMode ? atr('seekers_lead') : (mode === 'in' ? atr('sign_in_lead') : atr('sign_up_lead'))));
    const msgHost = h('div'); card.appendChild(msgHost);

    const email = h('input'); email.type = 'email'; email.autocomplete = 'email'; email.dir = 'ltr'; email.required = true;
    const pass = h('input'); pass.type = 'password'; pass.autocomplete = mode === 'in' ? 'current-password' : 'new-password'; pass.dir = 'ltr'; pass.required = true;
    const f1 = h('label', 'field'); f1.append(h('span', '', atr('email')), email);
    const f2 = h('label', 'field'); f2.append(h('span', '', atr('password')), pass);
    if (mode === 'up') { pass.minLength = 6; f2.appendChild(h('span', 'hint', atr('err_short'))); }
    card.append(f1, f2);

    const go = h('button', 'btn accent', mode === 'in' ? atr('sign_in') : atr('sign_up'));
    go.type = 'button'; go.style.width = '100%';
    card.appendChild(go);

    const alt = h('div', 'auth-alt');
    if (mode === 'in') {
      const sw = h('button', 'linkbtn', atr('no_account') + ' ' + atr('sign_up')); sw.type = 'button';
      sw.addEventListener('click', () => { mode = 'up'; draw(); });
      const fg = h('button', 'linkbtn', atr('forgot')); fg.type = 'button';
      fg.addEventListener('click', async () => {
        if (!email.value.trim()) return msg(msgHost, atr('err_email'));
        const { error } = await client().auth.resetPasswordForEmail(email.value.trim(), { redirectTo: location.origin + location.pathname });
        msg(msgHost, error ? atr('err_network') : atr('reset_sent'), error ? 'err' : 'ok');
      });
      alt.append(sw, fg);
    } else {
      const sw = h('button', 'linkbtn', atr('have_account') + ' ' + atr('sign_in')); sw.type = 'button';
      sw.addEventListener('click', () => { mode = 'in'; draw(); });
      alt.append(sw);
    }
    const br = h('button', 'linkbtn', atr('browse')); br.type = 'button';
    br.addEventListener('click', () => window.JOBS && window.JOBS.switchView('jobs'));
    alt.appendChild(br);
    card.appendChild(alt);

    go.addEventListener('click', async () => {
      const e = email.value.trim(), p = pass.value;
      if (!e || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)) return msg(msgHost, atr('err_email'));
      if (p.length < 6) return msg(msgHost, atr('err_short'));
      go.disabled = true;
      const c = client();
      const res = mode === 'in'
        ? await c.auth.signInWithPassword({ email: e, password: p })
        : await c.auth.signUp({ email: e, password: p });
      go.disabled = false;
      if (res.error) {
        const t = res.error.message || '';
        return msg(msgHost, /already/i.test(t) ? atr('err_taken') : (/invalid|credentials/i.test(t) ? atr('err_creds') : atr('err_network')));
      }
      session = res.data.session || (await c.auth.getSession()).data.session || null;
      if (!session) return msg(msgHost, atr('confirm_sent'), 'ok');
      await loadAccount(); acctTab = 'profile'; renderAccount();
      if (window.JOBS) window.JOBS.render();
    });
  };
  draw();
  host.appendChild(card);
}

/* ---------------------------------------------------------- الملف */
function profilePanel() {
  const wrap = h('div');
  if (!seekerMode) wrap.appendChild(h('p', 'note', atr('p_lead')));
  const p = profile || {};
  const form = h('div', 'auth-card');
  const msgHost = h('div'); form.appendChild(msgHost);
  const mk = (key, label, opts = {}) => {
    const f = h('label', 'field');
    f.appendChild(h('span', '', label));
    const inp = opts.textarea ? h('textarea') : h('input');
    if (!opts.textarea) inp.type = opts.type || 'text';
    inp.value = p[key] == null ? '' : (Array.isArray(p[key]) ? p[key].join(', ') : p[key]);
    if (opts.hint) f.appendChild(h('span', 'hint', opts.hint));
    f.appendChild(inp);
    return { f, inp };
  };
  const g1 = h('div', 'grid2');
  const name = mk('full_name', atr('full_name')); const head = mk('headline', atr('headline'));
  const yrs = mk('years', atr('years'), { type: 'number' });
  g1.append(name.f, head.f);
  form.appendChild(g1);
  form.appendChild(yrs.f);

  /* الدولة والمدينة ومدة الإشعار: تُحفظ داخل prefs (JSONB) فلا تحتاج تعديل جدول. */
  const pr0 = (profile && profile.prefs) || {};
  const g2 = h('div', 'grid2');
  const ctryF = h('label', 'field'); ctryF.appendChild(h('span', '', atr('p_country')));
  const ctry = h('select');
  ctry.appendChild(new Option(atr('p_country_none'), ''));
  const fillCountries = () => {
    const D = window.JOBS && window.JOBS.DATA;
    if (!D || !D.country) return false;
    const cur = pr0.home_country || '';
    ctry.textContent = '';
    ctry.appendChild(new Option(atr('p_country_none'), ''));
    const rows = Object.entries(D.country).map(([cc, nm]) => [cc, nm]).sort((a, b) => a[1].localeCompare(b[1], lang() === 'en' ? 'en' : 'ar'));
    for (const [cc, nm] of rows) ctry.appendChild(new Option(nm, cc));
    ctry.value = cur;
    return true;
  };
  if (!fillCountries()) { let n = 0; const t = setInterval(() => { n += 1; if (fillCountries() || n > 30) clearInterval(t); }, 250); }
  ctryF.appendChild(ctry);
  const city = mk('city', atr('p_city'));
  city.inp.value = pr0.home_city || '';
  g2.append(ctryF, city.f);
  form.appendChild(g2);

  const noticeF = h('label', 'field'); noticeF.appendChild(h('span', '', atr('p_notice')));
  const notice = h('select');
  notice.appendChild(new Option('—', ''));
  for (const o of atr('notice_opts')) notice.appendChild(new Option(o, o));
  notice.value = pr0.notice || '';
  noticeF.appendChild(notice);
  form.appendChild(noticeF);
  const skills = mk('skills', atr('skills'), { hint: atr('skills_hint') }); form.appendChild(skills.f);
  const quals = mk('qualifications', atr('quals'), { textarea: true }); form.appendChild(quals.f);
  const langs = mk('languages', atr('langs'), { hint: atr('langs_hint') }); form.appendChild(langs.f);
  const adv = mk('advantages', atr('adv'), { textarea: true }); form.appendChild(adv.f);

  const save = h('button', 'btn accent', atr('save')); save.type = 'button';
  form.appendChild(save);
  save.addEventListener('click', async () => {
    save.disabled = true; save.textContent = atr('saving');
    const row = {
      id: session.user.id,
      full_name: name.inp.value.trim() || null,
      headline: head.inp.value.trim() || null,
      years: yrs.inp.value ? Number(yrs.inp.value) : null,
      skills: skills.inp.value.split(',').map((s) => s.trim()).filter(Boolean),
      qualifications: quals.inp.value.trim() || null,
      languages: langs.inp.value.split(',').map((s) => s.trim()).filter(Boolean),
      advantages: adv.inp.value.trim() || null,
      prefs: Object.assign({}, prefsOf(), {
        home_country: ctry.value || null,
        home_city: city.inp.value.trim() || null,
        notice: notice.value || null,
      }),
      updated_at: new Date().toISOString(),
    };
    const { error } = await client().from('profiles').upsert(row);
    save.disabled = false; save.textContent = atr('save');
    if (error) return msg(msgHost, atr('err_network'));
    profile = row; msg(msgHost, atr('saved_ok'), 'ok'); toast(atr('saved_ok'));
    if (window.JOBS) window.JOBS.render();
  });
  wrap.appendChild(form);
  wrap.appendChild(docsPanel());
  return wrap;
}

/* ---------------------------------------------------------- الملفات الخاصة */
function docsPanel() {
  const wrap = h('div', 'auth-card');
  wrap.style.marginTop = '16px';
  wrap.appendChild(h('h2', '', atr('docs_title')));
  wrap.appendChild(h('p', 'lead', atr('docs_hint')));
  wrap.appendChild(h('span', 'priv', '🔒 ' + atr('docs_private')));
  const listHost = h('div'); wrap.appendChild(listHost);
  const msgHost = h('div'); wrap.appendChild(msgHost);

  const confirmed = !!(session && (session.user.email_confirmed_at || session.user.confirmed_at));
  const input = h('input');
  input.type = 'file';
  input.accept = '.pdf,.doc,.docx';
  input.style.display = 'none';
  const pick = h('button', 'btn line', atr('upload')); pick.type = 'button';
  if (!confirmed) {
    pick.disabled = true;
    wrap.appendChild(h('p', 'msg err', atr('confirm_needed')));
  }
  pick.addEventListener('click', () => input.click());
  wrap.append(input, pick);

  input.addEventListener('change', async () => {
    const file = input.files && input.files[0];
    if (!file) return;
    if (!confirmed) { msg(msgHost, atr('err_unconfirmed')); return; }
    if (file.size > 5 * 1024 * 1024) { msg(msgHost, atr('err_size')); return; }
    if (!/\.(pdf|doc|docx)$/i.test(file.name)) { msg(msgHost, atr('err_type')); return; }
    pick.disabled = true; pick.textContent = atr('uploading');
    const safe = file.name.replace(/[^\w.\-]+/g, '_').slice(-60);
    const path = `${session.user.id}/${Date.now()}-${safe}`;
    const { error } = await client().storage.from(BUCKET).upload(path, file, { upsert: false, contentType: file.type || 'application/octet-stream' });
    pick.disabled = false; pick.textContent = atr('upload');
    input.value = '';
    if (error) { msg(msgHost, atr('err_network')); return; }
    await loadAccount(); drawFiles(listHost, msgHost); toast(atr('saved_ok'));
  });

  drawFiles(listHost, msgHost);
  return wrap;
}

function drawFiles(listHost, msgHost) {
  listHost.textContent = '';
  if (!myFiles.length) { listHost.appendChild(h('p', 'rev-none', atr('no_files'))); return; }
  for (const f of myFiles) {
    const row = h('div', 'file-row');
    const nm = f.name.replace(/^\d+-/, '');
    row.appendChild(h('span', 'fname', nm));
    const size = f.metadata && f.metadata.size ? Math.round(f.metadata.size / 1024) + ' KB' : '';
    row.appendChild(h('span', 'fmeta', size));
    const sp = h('span', 'spacer'); row.appendChild(sp);
    const dl = h('button', 'btn ghost', atr('download')); dl.type = 'button';
    dl.addEventListener('click', async () => {
      const { data, error } = await client().storage.from(BUCKET).createSignedUrl(`${session.user.id}/${f.name}`, 600);
      if (error) return msg(msgHost, atr('err_network'));
      window.open(data.signedUrl, '_blank', 'noopener');
    });
    const rm = h('button', 'btn ghost', atr('del')); rm.type = 'button';
    rm.addEventListener('click', async () => {
      if (!confirm(atr('del_confirm'))) return;
      const { error } = await client().storage.from(BUCKET).remove([`${session.user.id}/${f.name}`]);
      if (error) return msg(msgHost, atr('err_network'));
      await loadAccount(); drawFiles(listHost, msgHost);
    });
    row.append(dl, rm);
    listHost.appendChild(row);
  }
}

async function deleteAccount() {
  if (!confirm(atr('del_account_confirm'))) return;
  const c = client();
  for (const f of myFiles) await c.storage.from(BUCKET).remove([`${session.user.id}/${f.name}`]);
  const { error } = await c.rpc('delete_my_account');
  if (error) return toast(atr('err_network'));
  await c.auth.signOut();
  session = null; profile = null; myApps = []; myFiles = [];
  renderAccount(); if (window.JOBS) window.JOBS.render();
}

/* ---------------------------------------------------------- التفضيلات */
const SEN = [['', 'sen_any'], ['junior', 'sen_junior'], ['mid', 'sen_mid'], ['senior', 'sen_senior'], ['lead', 'sen_lead']];

function prefsPanel() {
  const wrap = h('div', 'auth-card');
  wrap.appendChild(h('p', 'lead', atr('prefs_lead')));
  const msgHost = h('div'); wrap.appendChild(msgHost);
  const pr = (profile && profile.prefs) || {};

  const roleF = h('label', 'field'); roleF.appendChild(h('span', '', atr('pr_role')));
  const role = h('input'); role.value = pr.role || ''; roleF.appendChild(role); wrap.appendChild(roleF);

  const cF = h('label', 'field'); cF.appendChild(h('span', '', atr('pr_countries')));
  const countries = h('input'); countries.value = (pr.countries || []).join(', '); countries.dir = 'ltr';
  cF.append(countries, h('span', 'hint', atr('pr_countries_hint'))); wrap.appendChild(cF);

  const g = h('div', 'grid2');
  const sF = h('label', 'field'); sF.appendChild(h('span', '', atr('pr_senior')));
  const sen = h('select');
  for (const [v, k] of SEN) { const o = h('option', '', atr(k)); o.value = v; if ((pr.seniority || '') === v) o.selected = true; sen.appendChild(o); }
  sF.appendChild(sen); g.appendChild(sF);

  const tF = h('label', 'field'); tF.appendChild(h('span', '', atr('pr_type')));
  const type = h('select');
  const anyT = h('option', '', atr('all_types')); anyT.value = ''; type.appendChild(anyT);
  for (const k of ['fulltime', 'parttime', 'contract', 'temporary', 'internship']) {
    const o = h('option', '', (window.JOBS ? (window.JOBS.LANG === 'en' ? { fulltime: 'Full-time', parttime: 'Part-time', contract: 'Contract', temporary: 'Temporary', internship: 'Internship' }[k] : { fulltime: 'دوام كامل', parttime: 'دوام جزئي', contract: 'عقد', temporary: 'مؤقت', internship: 'تدريب' }[k]) : k));
    o.value = k; if ((pr.type || '') === k) o.selected = true; type.appendChild(o);
  }
  tF.appendChild(type); g.appendChild(tF);
  wrap.appendChild(g);

  const salF = h('label', 'field'); salF.appendChild(h('span', '', atr('pr_salary')));
  const sal = h('input'); sal.type = 'number'; sal.value = pr.minSalary || ''; sal.dir = 'ltr';
  salF.appendChild(sal); wrap.appendChild(salF);

  const remF = h('label', 'field'); remF.appendChild(h('span', '', atr('pr_remote')));
  const rem = h('input'); rem.type = 'checkbox'; rem.style.minHeight = '0'; rem.style.width = '20px'; rem.style.height = '20px';
  rem.checked = !!pr.remote; remF.appendChild(rem); wrap.appendChild(remF);

  const save = h('button', 'btn accent', atr('save')); save.type = 'button'; wrap.appendChild(save);
  save.addEventListener('click', async () => {
    save.disabled = true; save.textContent = atr('saving');
    const prefs = Object.assign({}, prefsOf(), {
      role: role.value.trim() || null,
      countries: countries.value.split(',').map((s) => s.trim()).filter(Boolean),
      seniority: sen.value || null,
      type: type.value || null,
      minSalary: sal.value ? Number(sal.value) : null,
      remote: rem.checked,
    });
    const row = { id: session.user.id, prefs, updated_at: new Date().toISOString() };
    if (profile) Object.assign(row, {
      full_name: profile.full_name, headline: profile.headline, years: profile.years, skills: profile.skills,
      qualifications: profile.qualifications, languages: profile.languages, advantages: profile.advantages,
    });
    const { error } = await client().from('profiles').upsert(row);
    save.disabled = false; save.textContent = atr('save');
    if (error) return msg(msgHost, atr('err_network'));
    profile = Object.assign({}, profile || {}, row); msg(msgHost, atr('saved_ok'), 'ok'); toast(atr('saved_ok'));
    if (window.JOBS) window.JOBS.render();
  });
  return wrap;
}

/* ---------------------------------------------------------- التقديمات */
const STATUSES = () => [['applied', atr('st_applied')], ['interview', atr('st_interview')], ['offer', atr('st_offer')], ['rejected', atr('st_rejected')]];

function appsPanel() {
  const wrap = h('div');
  wrap.appendChild(h('p', 'note', atr('apps_lead')));
  if (!myApps.length) { wrap.appendChild(h('p', 'rev-none', atr('no_apps'))); return wrap; }
  const board = h('div', 'kanban');
  for (const [v, label] of STATUSES()) {
    const col = h('div', 'kcol');
    const head = h('div', 'kcol-head');
    head.appendChild(h('span', 'kcol-name', label));
    const items = myApps.filter((a) => (a.status || 'applied') === v);
    head.appendChild(h('span', 'kcount', String(items.length)));
    col.appendChild(head);
    if (!items.length) col.appendChild(h('p', 'kempty', atr('k_empty')));
    for (const a of items) {
      const card = h('div', 'kcard');
      card.appendChild(h('div', 'kt', a.title || '—'));
      if (a.company) card.appendChild(h('div', 'kc', a.company));
      const acts = h('div', 'kacts');
      const sel = h('select');
      for (const [sv, slabel] of STATUSES()) { const o = h('option', '', slabel); o.value = sv; if ((a.status || 'applied') === sv) o.selected = true; sel.appendChild(o); }
      sel.addEventListener('change', async () => {
        const { error } = await client().from('applications').update({ status: sel.value, updated_at: new Date().toISOString() }).eq('id', a.id);
        if (error) { toast(atr('err_network')); return; }
        a.status = sel.value; toast(atr('saved_ok')); renderAccount();
      });
      acts.appendChild(sel);
      if (a.url) { const l = h('a', '', atr('apply_open')); l.href = a.url; l.target = '_blank'; l.rel = 'noopener noreferrer'; acts.appendChild(l); }
      const rm = h('button', 'btn ghost', atr('del')); rm.type = 'button';
      rm.addEventListener('click', async () => {
        const { error } = await client().from('applications').delete().eq('id', a.id);
        if (error) return toast(atr('err_network'));
        myApps = myApps.filter((x) => x.id !== a.id); renderAccount();
      });
      acts.appendChild(rm);
      card.appendChild(acts);
      col.appendChild(card);
    }
    board.appendChild(col);
  }
  wrap.appendChild(board);
  return wrap;
}

function appliedFor(job) { return myApps.find((a) => a.job_key === job.url) || null; }

async function recordApplied(job, btn) {
  if (!session) { toast(atr('need_login')); return; }
  if (appliedFor(job)) { toast(atr('applied_done')); return; }
  const { data, error } = await client().from('applications').insert({
    user_id: session.user.id, job_key: job.url, title: job.t, company: job.c || null, url: job.url, status: 'applied',
  }).select().maybeSingle();
  if (error) return toast(atr('err_network'));
  myApps.unshift(data || { job_key: job.url, title: job.t, status: 'applied' });
  if (btn) { btn.textContent = atr('applied_done'); btn.disabled = true; }
  toast(atr('applied_done'));
}

function coverTone(job, tone) {
  const p = profile || {};
  const en = lang() === 'en';
  const name = (p.full_name || '').trim();
  const head = (p.headline || '').trim();
  const yrs = (p.years || '').trim();
  const sk = (p.skills || []).filter(Boolean).slice(0, 4);
  const adv = (p.advantages || '').trim();
  const rawTitle = (window.JOBS && window.JOBS.titleOf) ? window.JOBS.titleOf(job) : (job.t || '');
  const title = (rawTitle === 'إعلان بدون عنوان' || rawTitle === 'Listing without a title') ? '' : rawTitle;
  const comp = (job.c || '').trim();
  const skTxt = sk.join(en ? ', ' : '، ');
  const out = [];
  const push = (x) => { if (x) out.push(x); };
  const cap = (x) => (x ? x.charAt(0).toUpperCase() + x.slice(1) : x);

  if (en) {
    const about = [head ? `I work as ${head}` : '', yrs ? `${yrs} years of experience` : ''].filter(Boolean).join(', ');
    if (tone === 'friendly') {
      push(`Hi ${comp ? comp + ' team' : 'there'},`);
      push(`I saw your posting` + (title ? ` for the ${title} role` : '') + ` and wanted to apply.` + (about ? ` ${cap(about)}.` : ''));
      if (skTxt) push(`What I use most: ${skTxt}.`);
      push(adv);
      push('My CV is attached. Thanks for taking a look.');
    } else if (tone === 'direct') {
      push(`To ${comp || 'the hiring team'}: I am applying` + (title ? ` for the ${title} role` : ' for the advertised role') + '.');
      if (about) push(cap(about) + '.');
      if (skTxt) push(`Core skills: ${skTxt}.`);
      push(adv);
      push('CV attached.');
    } else {
      push(`Dear ${comp ? comp + ' hiring team' : 'Hiring Manager'},`);
      push(`I am writing to apply for ${title ? 'the ' + title + ' position' : 'the advertised position'}.` + (about ? ` ${cap(about)}.` : ''));
      if (skTxt) push(`My main skills are ${skTxt}.`);
      push(adv);
      push('My CV is attached for your review. Thank you for your time.');
    }
  } else {
    const about = [head ? `تخصصي ${head}` : '', yrs ? `لدي ${yrs} سنوات خبرة` : ''].filter(Boolean).join('، ');
    if (tone === 'friendly') {
      push(`مرحباً ${comp ? 'فريق ' + comp : 'فريق التوظيف'}،`);
      push(`رأيت إعلانكم` + (title ? ` لوظيفة ${title}` : '') + ` وأرغب في التقدّم.` + (about ? ` ${about}.` : ''));
      if (skTxt) push(`أكثر ما أستخدمه في عملي: ${skTxt}.`);
      push(adv);
      push('سيرتي الذاتية مرفقة. شكراً لوقتكم.');
    } else if (tone === 'direct') {
      push(`إلى ${comp || 'فريق التوظيف'}: أتقدّم` + (title ? ` لوظيفة ${title}` : ' للوظيفة المعلنة') + '.');
      if (about) push(about + '.');
      if (skTxt) push(`المهارات الأساسية: ${skTxt}.`);
      push(adv);
      push('السيرة الذاتية مرفقة.');
    } else {
      push(`السيد/ة المسؤول عن التوظيف${comp ? ' في ' + comp : ''}،`);
      push(`تحية طيبة،\nأتقدّم للوظيفة` + (title ? `: ${title}` : ' المعلنة') + '.' + (about ? ` ${about}.` : ''));
      if (skTxt) push(`أهم مهاراتي: ${skTxt}.`);
      push(adv);
      push('سيرتي الذاتية مرفقة. شكراً لوقتكم.');
    }
  }
  push(name);
  return out.join('\n\n');
}

function coverNote(job, tone) { return coverTone(job, tone || 'formal'); }

/* ---------------------------------------------------------- المطابقة */
function tokens(s) { return String(s || '').toLowerCase().split(/[^\p{L}\p{N}+#.]+/u).filter((w) => w.length > 2); }

function scoreFor(job) {
  const p = profile || {};
  const pr = p.prefs || {};
  const has = pr.role || (pr.countries || []).length || pr.seniority || pr.type || pr.minSalary || pr.remote || (p.skills || []).length;
  if (!session || !has) return null;
  const parts = [];
  const matched = [];
  const add = (pts, label) => { if (pts > 0) parts.push({ pts: Math.round(pts), label }); return pts; };
  let total = 0;

  const roleT = tokens(pr.role);
  const jobT = tokens(`${job.t} ${job.specAr || ''} ${window.JOBS ? window.JOBS.specLabel(job.specAr) : ''}`);
  if (roleT.length) {
    const hitW = roleT.filter((w) => jobT.includes(w));
    hitW.slice(0, 3).forEach((w) => matched.push(w));
    total += add(Math.min(35, (hitW.length / roleT.length) * 35), atr('m_title'));
  }
  const sk = (p.skills || []).map((s) => s.toLowerCase()).filter(Boolean);
  if (sk.length) {
    const hay = `${job.t} ${job.snip || ''} ${(job.reqs || []).join(' ')}`.toLowerCase();
    const hitW = sk.filter((s) => hay.includes(s));
    hitW.slice(0, 5).forEach((w) => { if (!matched.includes(w)) matched.push(w); });
    total += add(Math.min(30, (hitW.length / sk.length) * 30), atr('m_skills'));
  }
  const prefC = (pr.countries || []).map((x) => x.trim().toLowerCase()).filter(Boolean);
  if (prefC.length) {
    const codes = (job.m || []).map((c) => c.toLowerCase());
    const names = (job.m || []).map((c) => (window.JOBS ? window.JOBS.countryName(c) : c).toLowerCase());
    const hit = prefC.some((x) => codes.includes(x) || names.some((n) => n.includes(x) || x.includes(n)));
    total += add(hit ? 15 : 0, atr('m_country'));
  }
  if (pr.type) total += add(job.ct === pr.type ? 8 : 0, atr('m_type'));
  if (pr.seniority) {
    const t = (job.t || '').toLowerCase();
    const map = { junior: /junior|intern|trainee|entry/, mid: /(^|\s)mid|intermediate/, senior: /senior|sr\.?/, lead: /lead|head|principal|manager|director/ };
    const mine = map[pr.seniority];
    const jobLevel = Object.keys(map).find((k) => map[k].test(t)) || '';
    total += add(!jobLevel || jobLevel === pr.seniority ? 7 : 0, atr('m_senior'));
  }
  const yrs = Number(p.years) || 0;
  if (yrs) {
    const hay = `${job.snip || ''} ${(job.reqs || []).join(' ')}`;
    const m = hay.match(/(\d{1,2})\s*(?:\+|plus)?\s*(?:years|yrs|سنة|سنوات)/i);
    const need = m ? Number(m[1]) : 0;
    if (need) total += add(need <= yrs ? 10 : (need - yrs <= 1 ? 4 : 0), atr('m_years'));
  }
  const langs = (p.languages || []).map((x) => String(x).toLowerCase()).filter(Boolean);
  if (langs.length && job.lg) {
    const lg = String(job.lg).toLowerCase();
    const ar = (x) => x.includes('عرب') || x === 'ar' || x.includes('arabic');
    const en = (x) => x.includes('إنجليز') || x.includes('انجليز') || x === 'en' || x.includes('english');
    const hit = langs.some((x) => (lg === 'ar' && ar(x)) || (lg === 'en' && en(x)) || x.startsWith(lg) || lg.startsWith(x));
    total += add(hit ? 8 : 0, atr('m_lang'));
  }
  if (pr.minSalary && job.sal) {
    const n = Number(String(job.sal).replace(/[^\d]/g, ''));
    if (n) total += add(n >= pr.minSalary ? 5 : 0, atr('m_salary'));
  }
  if (job.posted) {
    const age = (Date.now() - new Date(job.posted).getTime()) / 86400000;
    total += add(age <= 14 ? 5 : 0, atr('m_recent'));
  }
  return { total: Math.max(0, Math.min(100, Math.round(total))), parts, matched };
}

/* ---------------------------------------------------------- نافذة الإعلان */
let sheetJob = null;


const DESC_CACHE = new Map();
const DESC_PENDING = new Map();
function loadDesc(job) {
  const k = job && job.k;
  if (!k) return Promise.resolve('');
  if (DESC_CACHE.has(k)) return Promise.resolve(DESC_CACHE.get(k));
  if (DESC_PENDING.has(k)) return DESC_PENDING.get(k);
  const pr = fetch('desc/' + k[0] + '.json', { cache: 'force-cache' })
    .then((r) => (r.ok ? r.json() : {}))
    .then((o) => {
      const v = (o && typeof o[k] === 'string') ? o[k] : '';
      DESC_CACHE.set(k, v);
      return v;
    })
    .catch(() => '');
  DESC_PENDING.set(k, pr);
  return pr;
}

function openJob(job) {
  sheetJob = job;
  const wrap = document.getElementById('sheet-wrap');
  const sheet = document.getElementById('sheet');
  if (!wrap || !sheet) return;
  sheet.textContent = '';

  const head = h('div', 'sheet-head');
  const title = h('h2', '', (window.JOBS && window.JOBS.titleOf) ? window.JOBS.titleOf(job) : job.t); title.id = 'sheet-title';
  const close = h('button', 'sheet-close', '✕'); close.type = 'button';
  close.setAttribute('aria-label', atr('back'));
  close.addEventListener('click', closeJob);
  head.append(title, close);
  sheet.appendChild(head);
  const compLine = h('p', 'sheet-company', `${job.c || atr('no_company')} · ${window.JOBS ? window.JOBS.placeText(job) : ''}`);
  if (window.JOBS && window.JOBS.companyVerified && window.JOBS.companyVerified(job)) {
    const vb = h('span', 'mark verified', '✓ ' + (document.documentElement.dir === 'ltr' ? 'Verified' : 'موثّق'));
    vb.title = document.documentElement.dir === 'ltr'
      ? 'Verified company: its own site on this domain publishes a contact email on the same domain, and we checked it.'
      : 'الشركة موثّقة: موقعها الرسمي على الدومين ده فيه إيميل تواصل بنفس الدومين، اتأكدنا منه.';
    compLine.appendChild(document.createTextNode(' '));
    compLine.appendChild(vb);
  }
  sheet.appendChild(compLine);

  const marks = h('div', 'marks');
  const affJ = (window.MONETIZE_API && window.MONETIZE_API.affiliateFor) ? window.MONETIZE_API.affiliateFor(job) : null;
  if (window.JOBS && window.JOBS.badgeOk(job)) { const b = h('span', 'mark trust', window.JOBS.tr('badge_label')); marks.appendChild(b); }
  const feed = window.JOBS ? window.JOBS.isFeed(job) : true;
  const ats = window.JOBS && window.JOBS.isAts ? window.JOBS.isAts(job) : false;
  marks.appendChild(h('span', 'mark ' + ((feed || ats) ? 'feed' : 'direct'),
    window.JOBS ? window.JOBS.tr(feed ? 'src_mark_feed' : (ats ? 'src_mark_ats' : 'src_mark_direct')) : ''));
  const sus = window.JOBS ? window.JOBS.suspicion(job) : [];
  if (sus.length) marks.appendChild(h('span', 'mark flag', window.JOBS.tr('flag_text')));
  const sc = scoreFor(job);
  if (sc && sc.total >= 45) marks.appendChild(h('span', 'mark match', window.JOBS.tr('match_chip', sc.total)));
  if (affJ) marks.appendChild(h('span', 'mark', atr('aff_mark')));
  sheet.appendChild(marks);

  /* الوصف الكامل: يُطلب مرة واحدة عند فتح الإعلان من desc/<أول حرف من k>.json */
  if (job.k) {
    const EN = document.documentElement.dir === 'ltr';
    const box = h('section', 'sheet-desc');
    box.appendChild(h('p', 'sheet-desc-note', EN ? 'Loading the full description…' : 'بحمّل الوصف الكامل…'));
    sheet.appendChild(box);
    loadDesc(job).then((txt) => {
      box.textContent = '';
      if (!txt) { box.remove(); return; }
      box.appendChild(h('h3', 'sheet-desc-h', EN ? 'About this job' : 'عن الوظيفة'));
      txt.split(/\n{2,}/).forEach((para) => {
        const line = para.trim();
        if (!line) return;
        box.appendChild(h('p', 'sheet-desc-p', line));
      });
      box.appendChild(h('p', 'sheet-desc-src', EN ? 'From the original posting. Read it there before you apply.' : 'من نص الإعلان الأصلي. راجعه هناك قبل التقديم.'));
    });
  }


  if (window.JOBS && window.JOBS.badgeOk(job)) {
    const d = h('details', 'why');
    d.appendChild(h('summary', '', window.JOBS.tr('badge_why')));
    d.appendChild(h('p', '', window.JOBS.tr('badge_body', window.JOBS.badgeHost(job))));
    sheet.appendChild(d);
  }
  const d2 = h('details', 'why');
  const srcName = (window.JOBS && window.JOBS.DATA && window.JOBS.DATA.labels[job.src]) || job.src || '';
  d2.appendChild(h('summary', '', window.JOBS ? window.JOBS.tr('source', srcName) : srcName));
  d2.appendChild(h('p', '', window.JOBS ? window.JOBS.tr('src_mark_body', srcName) : ''));
  sheet.appendChild(d2);
  if (sus.length) {
    const d3 = h('details', 'why');
    d3.appendChild(h('summary', '', window.JOBS.tr('flag_text')));
    d3.appendChild(h('p', '', window.JOBS.tr('flag_body', sus.join(window.JOBS.tr('sep')))));
    sheet.appendChild(d3);
  }
  if (sc && sc.parts.length) {
    const d4 = h('details', 'why');
    d4.appendChild(h('summary', '', atr('why_title')));
    d4.appendChild(h('p', '', sc.parts.map((x) => `${x.label} (+${x.pts})`).join(' · ')));
    if (sc.matched && sc.matched.length) d4.appendChild(h('p', 'note', `${atr('m_words')}: ${sc.matched.join(' · ')}`));
    sheet.appendChild(d4);
  }

  const fields = h('dl', 'fields');
  const row = (k, v) => {
    if (!v) return;
    const d = h('div');
    const dd = h('dd');
    if (window.JOBS && window.JOBS.numNode) dd.appendChild(window.JOBS.numNode(v)); else dd.textContent = v;
    d.append(h('dt', '', k), dd);
    fields.appendChild(d);
  };
  row(window.JOBS ? window.JOBS.tr('f_loc') : 'Location', window.JOBS ? window.JOBS.placeText(job) : '');
  const CTX = lang() === 'en'
    ? { fulltime: 'Full-time', parttime: 'Part-time', contract: 'Contract', temporary: 'Temporary', internship: 'Internship' }
    : { fulltime: 'دوام كامل', parttime: 'دوام جزئي', contract: 'عقد', temporary: 'مؤقت', internship: 'تدريب' };
  row(window.JOBS ? window.JOBS.tr('f_type') : 'Type', job.ct ? (CTX[job.ct] || job.ct) : '');
  row(window.JOBS ? window.JOBS.tr('f_sal') : 'Salary', job.sal || '');
  row(window.JOBS ? window.JOBS.tr('f_dl') : 'Deadline', job.dl ? (window.JOBS ? window.JOBS.fmtDate(job.dl) : '') : '');
  row(window.JOBS ? window.JOBS.tr('f_hrs') : 'Hours', job.hrs || '');
  sheet.appendChild(fields);

  const acts = h('div', 'sheet-actions');
  const apply = h('a', 'btn accent', atr('apply_open')); apply.href = affJ ? affJ.url : job.url; apply.target = '_blank'; apply.rel = 'noopener noreferrer';
  acts.appendChild(apply);
  const prep = h('button', 'btn line', atr('prep')); prep.type = 'button';
  acts.appendChild(prep);
  const done = h('button', 'btn line', appliedFor(job) ? atr('applied_done') : atr('applied_btn'));
  done.type = 'button'; done.disabled = !!appliedFor(job);
  done.addEventListener('click', () => recordApplied(job, done));
  acts.appendChild(done);
  sheet.appendChild(acts);

  const prepHost = h('div'); prepHost.hidden = true; sheet.appendChild(prepHost);
  prep.addEventListener('click', () => { prepHost.hidden = !prepHost.hidden; if (!prepHost.hidden) drawPrep(prepHost, job); });

  if (job.reqs && job.reqs.length) {
    sheet.appendChild(h('h3', '', window.JOBS ? window.JOBS.tr('reqs') : ''));
    const ul = h('ul', 'tips'); ul.dir = 'ltr'; ul.lang = 'en';
    for (const r of job.reqs) ul.appendChild(h('li', '', r));
    sheet.appendChild(ul);
  } else if (job.snip) {
    const p = h('p', 'snip', job.snip); p.dir = 'auto'; sheet.appendChild(p);
  }

  sheet.appendChild(reviewsBlock(job));

  wrap.hidden = false;
  document.body.style.overflow = 'hidden';
  close.focus();
  if (location.hash.indexOf('job=') < 0) history.replaceState(null, '', location.pathname + location.search + '#job=' + encodeURIComponent(job.url));
}

function closeJob() {
  const wrap = document.getElementById('sheet-wrap');
  if (wrap) wrap.hidden = true;
  document.body.style.overflow = '';
  sheetJob = null;
  if (location.hash.indexOf('job=') >= 0) history.replaceState(null, '', location.pathname + location.search);
}

function drawPrep(host, job) {
  host.textContent = '';
  const card = h('div', 'auth-card'); card.style.maxWidth = 'none'; card.style.marginTop = '10px';
  card.appendChild(h('h2', '', atr('prep_title')));
  card.appendChild(h('p', 'lead', atr('prep_lead')));

  let tone = 'formal';
  const ta = h('textarea'); ta.value = coverTone(job, tone); ta.dir = 'auto'; ta.style.width = '100%'; ta.style.minHeight = '150px';
  ta.style.padding = '10px 12px'; ta.style.border = '1px solid var(--line-2)'; ta.style.borderRadius = '10px'; ta.style.fontSize = '15px'; ta.style.lineHeight = '1.7';

  const toneWrap = h('div');
  toneWrap.appendChild(h('span', 'filter-label', atr('tone_label')));
  const chips = h('div', 'chips');
  const TONES = [['formal', 'tone_formal'], ['friendly', 'tone_friendly'], ['direct', 'tone_direct']];
  const btns = TONES.map(([v, k]) => {
    const b = h('button', 'btn chip' + (v === tone ? ' selected' : ''), atr(k)); b.type = 'button';
    b.addEventListener('click', () => {
      tone = v; ta.value = coverTone(job, v);
      btns.forEach((x) => x.classList.toggle('selected', x === b));
    });
    chips.appendChild(b); return b;
  });
  toneWrap.appendChild(chips);
  card.appendChild(toneWrap);

  card.appendChild(ta);
  card.appendChild(h('p', 'note', atr('tone_src')));

  const cp = h('button', 'btn line', atr('copy')); cp.type = 'button';
  cp.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(ta.value); cp.textContent = atr('copied'); }
    catch { ta.select(); document.execCommand('copy'); cp.textContent = atr('copied'); }
  });
  card.appendChild(cp);
  const cv = myFiles[0];
  if (cv) {
    const b = h('button', 'btn line', atr('cv_ready') + ': ' + cv.name.replace(/^\d+-/, '')); b.type = 'button';
    b.style.marginInlineStart = '8px';
    b.addEventListener('click', async () => {
      const { data, error } = await client().storage.from(BUCKET).createSignedUrl(`${session.user.id}/${cv.name}`, 600);
      if (!error) window.open(data.signedUrl, '_blank', 'noopener');
    });
    card.appendChild(b);
  } else {
    card.appendChild(h('p', 'note', atr('cv_none')));
  }
  host.appendChild(card);
}

/* ---------------------------------------------------------- التقييمات */
function reviewsBlock(job) {
  const wrap = h('div');
  wrap.appendChild(h('h3', '', atr('rev_title')));
  wrap.appendChild(h('p', 'rev-none', atr('rev_rating_none')));
  const c = (job.c || '').trim();
  if (!c) { wrap.appendChild(h('p', 'rev-none', atr('rev_none'))); return wrap; }
  const q = encodeURIComponent(c);
  const links = [
    ['emp', 'Indeed', `https://www.indeed.com/companies/search?q=${q}`],
    ['emp', 'Glassdoor', `https://www.google.com/search?q=site%3Aglassdoor.com+${q}+reviews`],
    ['cust', 'Trustpilot', `https://www.trustpilot.com/search?query=${q}`],
    ['cust', 'Google', `https://www.google.com/search?q=${q}+reviews`],
  ];
  const ul = h('ul', 'rev-links');
  for (const [kind, name, href] of links) {
    const li = h('li');
    li.appendChild(h('span', 'rev-kind', kind === 'emp' ? atr('rev_emp') : atr('rev_cust')));
    const a = h('a', '', name + ' — ' + atr('rev_search', c));
    a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer';
    li.appendChild(a);
    ul.appendChild(li);
  }
  wrap.appendChild(ul);
  wrap.appendChild(h('p', 'note', atr('rev_links_note')));
  wrap.appendChild(h('h3', '', atr('tips_title')));
  const tips = h('ul', 'tips');
  for (const t of atr('tips')) tips.appendChild(h('li', '', t));
  wrap.appendChild(tips);
  return wrap;
}

/* ---------------------------------------------------------- الربط والتشغيل */
function openFromHash() {
  const m = location.hash.match(/job=([^&]+)/);
  if (!m || !window.JOBS || !window.JOBS.DATA) return false;
  let url = '';
  try { url = decodeURIComponent(m[1]); } catch { return false; }
  const job = window.JOBS.DATA.jobs.find((j) => j.url === url);
  if (!job) return false;
  openJob(job);
  return true;
}

/* مطابقة ملف الباحث: دولة الملف + وظيفته/تخصصه، بلا إرسال أي شيء لأي جهة. */
function hasProfile() {
  if (!session || !profile) return false;
  const pr = prefsOf();
  return !!(pr.home_country || pr.role || (pr.countries || []).length);
}

function matchFilter(job) {
  const pr = prefsOf();
  const home = (pr.home_country || '').toLowerCase();
  const prefC = (pr.countries || []).map((x) => String(x).trim().toLowerCase()).filter(Boolean);
  const cc = (job.m || []).map((x) => x.toLowerCase());
  if (home) { if (!cc.includes(home)) return false; }
  else if (prefC.length) {
    const names = (job.m || []).map((c) => (window.JOBS ? window.JOBS.countryName(c) : c).toLowerCase());
    if (!prefC.some((x) => cc.includes(x) || names.some((n) => n.includes(x) || x.includes(n)))) return false;
  }
  const roleT = tokens(pr.role);
  if (roleT.length) {
    const hay = `${job.t} ${job.specAr || ''} ${window.JOBS ? window.JOBS.specLabel(job.specAr) : ''}`.toLowerCase();
    if (!roleT.some((w) => hay.includes(w))) return false;
  }
  return true;
}

function openSeekers() {
  seekerMode = true;
  acctTab = 'profile';
  refreshAuth().then(() => {
    renderAccount();
    if (window.JOBS) window.JOBS.switchView('account');
    window.scrollTo({ top: 0 });
    if (window.JOBS) window.JOBS.render();
  });
}

window.ACC = { openJob, closeJob, scoreFor, openSeekers, hasProfile, matchFilter, get session() { return session; }, get profile() { return profile; } };

function bootAccount() {
  const btn = document.getElementById('account-btn');
  if (btn) btn.addEventListener('click', () => {
    seekerMode = false;
    renderAccount();
    if (window.JOBS) window.JOBS.switchView('account');
    window.scrollTo({ top: 0 });
  });
  const seekBtn = document.getElementById('seekers-btn');
  if (seekBtn) seekBtn.addEventListener('click', () => { if (window.ACC) window.ACC.openSeekers(); });
  const langBtn = document.getElementById('lang-btn');
  if (langBtn) langBtn.addEventListener('click', () => {
    renderAccount();
    if (sheetJob) openJob(sheetJob);
    if (location.hash.indexOf('job=') < 0 && sheetJob) { /* يبقى مفتوحاً */ }
  });
  const wrap = document.getElementById('sheet-wrap');
  if (wrap) wrap.addEventListener('click', (e) => { if (e.target === wrap) closeJob(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && sheetJob) closeJob(); });
  window.addEventListener('hashchange', () => { if (!openFromHash() && !location.hash) closeJob(); });

  refreshAuth().then(() => {
    renderAccount();
    if (window.JOBS) window.JOBS.render();
    if (!openFromHash()) {
      let tries = 0;
      const t = setInterval(() => {
        tries += 1;
        if (openFromHash() || tries > 40) clearInterval(t);
      }, 250);
    }
  });
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootAccount);
else bootAccount();
