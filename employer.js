/* أدوات مجانية لأصحاب العمل: فحص الإعلان، مطابقة السيرة، أسئلة المقابلة، حساب عرض العمل، وبنك الرسائل.
   كل شيء بقواعد ثابتة داخل المتصفح: لا يُرسل أي نص إلى خادم، ولا يُحفظ بعد إغلاق الصفحة. */
const LANG_KEY = 'jobs:lang:v1';
let LANG = 'ar';
try { const v = localStorage.getItem(LANG_KEY); if (v === 'en' || v === 'ar') LANG = v; } catch { /* التخزين غير متاح */ }
/* ?lang=en|ar في الرابط يغلب المحفوظ: اللينك الإنجليزي يفتح إنجليزي لأي زائر جديد. */
try {
  const _q = new URLSearchParams(location.search).get('lang');
  if (_q === 'en' || _q === 'ar') { LANG = _q; try { localStorage.setItem(LANG_KEY, _q); } catch (e) {} }
} catch (e) {}

const el = (id) => document.getElementById(id);
const h = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
const tr = (k, ...a) => { const v = T[k]; const s = v ? (v[LANG] != null ? v[LANG] : v.ar) : k; return typeof s === 'function' ? s(...a) : s; };
const words = (s) => s.trim().split(/\s+/).filter(Boolean).length;
const fmt = (n) => new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(Math.round(n || 0));
const fmt2 = (n) => new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 }).format(n || 0);

function copyBtn(getText, labelKey) {
  const b = h('button', 'btn line', tr(labelKey)); b.type = 'button';
  b.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(getText());
      b.textContent = tr('copied'); setTimeout(() => { b.textContent = tr(labelKey); }, 1600);
    } catch { b.textContent = tr('copy_fail'); }
  });
  return b;
}

const T = {
  title: { ar: 'أدوات مجانية لأصحاب العمل', en: 'Free tools for employers' },
  brand: { ar: 'قطاف', en: 'Qataf' },
  legal: { ar: '© 2026 Qataf — جميع الحقوق محفوظة. يُمنع نسخ الموقع أو تصميمه أو بياناته أو إعادة نشره دون إذن كتابي.', en: '© 2026 Qataf — All rights reserved. Copying this site, its design or its data, or republishing it without written permission, is not allowed.' },
  back: { ar: 'رجوع للوظائف', en: 'Back to jobs' },
  to_seekers: { ar: 'أدوات الباحثين عن شغل', en: 'Tools for job seekers' },
  h1: { ar: 'أدوات لأصحاب العمل، بلا حساب', en: 'Employer tools, no account' },
  intro: {
    ar: 'خمس أدوات تعمل في متصفحك ولا تُرسل ما تلصقه إلى أي مكان: فحص إعلان الوظيفة قبل نشره، ومقارنة سيرة المتقدم بكلمات الإعلان، ومجموعة أسئلة مقابلة للوظيفة، وحساب تكلفة عرض العمل، وبنك رسائل جاهزة للمتقدمين. القواعد ثابتة، لا ذكاء اصطناعي، والنص نفسه يعطي النتيجة نفسها كل مرة.',
    en: 'Five tools that run in your browser and send nothing you paste anywhere: check a job ad before you post it, compare an applicant CV with the ad, build an interview set for the role, work out what an offer really costs, and pick from ready messages to candidates. Fixed rules, no AI, and the same text always gives the same result.'
  },
  foot: {
    ar: 'لا شيء مما تلصقه هنا يُرسل إلى خادم. الصفحة تعمل بقواعد ثابتة في المتصفح، ولا تحفظ شيئاً بعد إغلاقها. الحساب والتقييم مساعدة للقراءة فقط، وليست حكماً على إعلان أو شخص.',
    en: 'Nothing you paste here is sent to a server. The page runs on fixed rules in the browser and keeps nothing after you close it. The score and checks are a reading aid, not a verdict on an ad or a person.'
  },
  t_ad: { ar: 'فحص الإعلان', en: 'Ad check' },
  t_match: { ar: 'مطابقة السيرة', en: 'CV match' },
  t_kit: { ar: 'أسئلة المقابلة', en: 'Interview kit' },
  t_offer: { ar: 'حساب العرض', en: 'Offer cost' },
  t_msg: { ar: 'بنك الرسائل', en: 'Message bank' },
  copied: { ar: 'تم النسخ', en: 'Copied' },
  copy: { ar: 'نسخ', en: 'Copy' },
  copy_fail: { ar: 'النسخ غير متاح', en: 'Copy unavailable' },
  copy_all: { ar: 'نسخ الكل', en: 'Copy all' },

  ad_lead: {
    ar: 'الصق إعلانك قبل نشره. تسعة فحوص تقول لك ما ينقص الإعلان وما يجعل المتقدم يمرّ عليه، مع عبارات قد تستبعد متقدمين بلا سبب، ودرجة من 100. لا يُرسل النص إلى أي مكان.',
    en: 'Paste your ad before you post it. Nine checks show what is missing and what makes a candidate scroll past, plus wording that may exclude people for no reason, and a score out of 100. The text is not sent anywhere.'
  },
  ad_ad: { ar: 'نص الإعلان', en: 'Ad text' },
  ad_ad_ph: { ar: 'الصق الإعلان هنا: المسمى، المهام، الشروط، الراتب، طريقة التقديم', en: 'Paste the ad here: title, duties, requirements, salary, how to apply' },
  ad_run: { ar: 'افحص الإعلان', en: 'Check the ad' },
  ad_sample: { ar: 'مثال', en: 'Example' },
  ad_empty: { ar: 'الصق نص الإعلان أولاً.', en: 'Paste the ad text first.' },
  ad_score: { ar: (s) => 'الدرجة: ' + s + ' من 100', en: (s) => 'Score: ' + s + ' of 100' },
  ad_words: { ar: (n) => n + ' كلمة', en: (n) => n + ' words' },
  ad_ok_head: { ar: 'موجود في الإعلان', en: 'Present in the ad' },
  ad_bad_head: { ar: 'ناقص أو ضعيف، وما تفعله', en: 'Missing or weak, and what to do' },
  ad_ex_head: { ar: 'عبارات قد تستبعد متقدمين', en: 'Wording that may exclude applicants' },
  ad_ex_none: { ar: 'لا شيء منها في النص.', en: 'None of it is in the text.' },
  ad_note: {
    ar: 'الفحص يقرأ النص فقط: لا يعرف سوقك ولا قانون بلدك ولا نوع الوظيفة. الإعلان القصير قد يكون مناسباً لوظيفة بسيطة، والدرجة ليست حكماً.',
    en: 'The check reads the text only: it does not know your market, your country law or the kind of job. A short ad can be right for a simple role, and the score is not a verdict.'
  },
  ad_report: { ar: 'نسخ التقرير', en: 'Copy report' },

  chk_title: { ar: 'المسمى الوظيفي واضح في أول سطر', en: 'A clear job title in the first line' },
  chk_title_f: { ar: 'اجعل أول سطر مسمى الوظيفة كما يُبحث عنه: «فني تكييف»، لا «مطلوب موظف».', en: 'Make the first line the title people search for: "AC technician", not "staff wanted".' },
  chk_salary: { ar: 'الراتب مذكور أو مذكور أنه يُناقش', en: 'Salary stated, or stated that it is discussed' },
  chk_salary_f: { ar: 'أضف راتباً أو نطاقاً، أو اكتب «الراتب حسب الخبرة» صراحةً. الإعلان بلا رقم يحصل على متقدمين أقل وأسوأ مطابقة.', en: 'Add a salary or a range, or say plainly "salary based on experience". An ad with no figure gets fewer and worse-matched applicants.' },
  chk_loc: { ar: 'مكان العمل مذكور', en: 'Work location stated' },
  chk_loc_f: { ar: 'اذكر المدينة أو «عن بُعد» أو «حضور هجين». «مكان العمل: يحدد لاحقاً» يوقف كثيرين.', en: 'Name the city, or say remote or hybrid. "Location to be decided" stops many people.' },
  chk_type: { ar: 'نوع الدوام والساعات', en: 'Work type and hours' },
  chk_type_f: { ar: 'اذكر دوام كامل أو جزئي، والورديات إن كانت، وعدد الساعات الأسبوعية.', en: 'State full or part time, shifts if any, and weekly hours.' },
  chk_exp: { ar: 'الخبرة المطلوبة محددة', en: 'Experience required is specific' },
  chk_exp_f: { ar: 'اكتب «سنتان» أو «بدون خبرة، ندرب». «خبرة مناسبة» تعني كل شيء ولا شيء.', en: 'Write "two years" or "no experience, we train". "Suitable experience" means everything and nothing.' },
  chk_apply: { ar: 'طريقة التقديم واضحة', en: 'How to apply is clear' },
  chk_apply_f: { ar: 'أضف إيميلاً أو رابطاً أو رقماً واحداً للتقديم، لا ثلاثة.', en: 'Add one email, link or number to apply to, not three.' },
  chk_duties: { ar: 'المهام مكتوبة كنقاط', en: 'Duties written as bullets' },
  chk_duties_f: { ar: 'اكتب ثلاث إلى ست نقاط لما يفعله الشخص فعلاً في يومه.', en: 'Write three to six bullets on what the person actually does in a day.' },
  chk_reqs: { ar: 'قسم المتطلبات موجود', en: 'A requirements section exists' },
  chk_reqs_f: { ar: 'أضف قسماً بعنوان «المتطلبات»: المؤهل، المهارات، اللغة، الرخصة إن لزمت.', en: 'Add a "Requirements" section: qualification, skills, language, licence if needed.' },
  chk_len: { ar: 'طول الإعلان مناسب', en: 'The ad length works' },
  chk_len_f: { ar: 'الإعلان قصير جداً أو طويل جداً. المستهدف 60 إلى 450 كلمة: وصف قصير ونقاط واضحة.', en: 'The ad is too short or too long. Aim for 60 to 450 words: a short description and clear bullets.' },

  ex_age: { ar: 'شرط عمر', en: 'An age condition' },
  ex_age_f: { ar: 'العمر ليس مهارة. اطلب سنوات الخبرة أو المهارة نفسها.', en: 'Age is not a skill. Ask for years of experience or the skill itself.' },
  ex_gender: { ar: 'شرط جنس', en: 'A gender condition' },
  ex_gender_f: { ar: 'احذفه إلا إذا كان القانون يفرضه فعلاً (مثل بعض أعمال العنابر)، وحينها اذكره كشرط نظامي بسبب واضح.', en: 'Remove it unless the law truly requires it (some facility work), and then state it as a legal requirement with the reason.' },
  ex_marital: { ar: 'حالة اجتماعية', en: 'Marital status' },
  ex_marital_f: { ar: 'لا علاقة لها بالعمل. احذفها.', en: 'It has nothing to do with the job. Remove it.' },
  ex_religion: { ar: 'إشارة إلى الدين أو المظهر الديني', en: 'A reference to religion or religious appearance' },
  ex_religion_f: { ar: 'احذفها. إن كان المطلوب لبساً معيناً اكتبه كلبس عمل لا كشرط ديني.', en: 'Remove it. If a certain dress is needed, state it as work dress, not a religious condition.' },
  ex_nationality: { ar: 'شرط جنسية', en: 'A nationality condition' },
  ex_nationality_f: { ar: 'إن كان مطلوباً قانوناً (تصريح عمل، كفالة) فاكتبه هكذا: «يشترط تصريح عمل ساري»، لا جنسية بعينها.', en: 'If the law requires it (work permit, sponsorship), write that: "a valid work permit is required", not a specific nationality.' },
  ex_health: { ar: 'شرط صحي أو بدني عام', en: 'A general health or body condition' },
  ex_health_f: { ar: 'اكتب القدرة الفعلية المطلوبة: «رفع 20 كجم»، «وقوف 6 ساعات»، بدل «لائق صحياً».', en: 'State the actual ability needed: "lift 20 kg", "stand 6 hours", instead of "medically fit".' },
  ex_look: { ar: 'شرط مظهر شخصي', en: 'A personal appearance condition' },
  ex_look_f: { ar: 'احذفه، أو حوّله إلى زي عمل محدد إن كان مطلوباً فعلاً.', en: 'Remove it, or turn it into a specific work uniform if one is truly required.' },
  ex_fix: { ar: 'البديل', en: 'Instead' },

  mt_lead: {
    ar: 'الصق الإعلان وسيرة المتقدم. الأداة تبحث عن الكلمات التي يطلبها الإعلان وترى أيها موجود في السيرة وأيها غائب، حتى تعرف إن كان يستحق مقابلة قبل أن تقرأ صفحتين. مقارنة كلمات، لا حكم على شخص.',
    en: 'Paste the ad and an applicant CV. The tool finds the words the ad asks for and shows which are in the CV and which are missing, so you can tell whether it is worth an interview before reading two pages. A word comparison, not a judgement of a person.'
  },
  mt_ad: { ar: 'الإعلان', en: 'The ad' },
  mt_ad_ph: { ar: 'الصق الإعلان', en: 'Paste the ad' },
  mt_cv: { ar: 'السيرة', en: 'The CV' },
  mt_cv_ph: { ar: 'الصق نص السيرة', en: 'Paste the CV text' },
  mt_extra: { ar: 'كلمات أخرى تهمك (اختياري، بينها فاصلة)', en: 'Other words that matter (optional, comma separated)' },
  mt_extra_ph: { ar: 'مثال: رخصة قيادة، CNC، محاسبة تكاليف', en: 'e.g. driving licence, CNC, cost accounting' },
  mt_run: { ar: 'قارن', en: 'Compare' },
  mt_empty: { ar: 'الصق الإعلان أولاً، والسيرة إن أردت المقارنة.', en: 'Paste the ad first, and the CV if you want the comparison.' },
  mt_count: { ar: (a, b) => b + ' من ' + a + ' كلمة موجودة في السيرة', en: (a, b) => b + ' of ' + a + ' words found in the CV' },
  mt_in: { ar: 'موجودة في السيرة', en: 'In the CV' },
  mt_out: { ar: 'غائبة عن السيرة', en: 'Missing from the CV' },
  mt_none: { ar: 'لم أجد كلمات مهارات معروفة في الإعلان. أضفها في خانة «كلمات أخرى تهمك».', en: 'No known skill words found in the ad. Add them in the "other words" field.' },
  mt_req: { ar: 'الإعلان يطلبها صراحةً', en: 'The ad asks for these explicitly' },
  mt_note: {
    ar: 'الكلمات الغائبة ليست دليلاً على ضعف المتقدم: قد يكون كتبها بصيغة أخرى أو أثبتها بعمله. استخدمها كسؤال في المقابلة، لا كرفض.',
    en: 'A missing word is not proof the applicant is weak: they may have written it differently or shown it in their work. Use it as an interview question, not a rejection.'
  },

  kit_lead: {
    ar: 'اختر نوع الوظيفة، وستحصل على أسئلة مقابلة مع ما تسمعه في الجواب الجيد وإشارات تحذير. مع قائمة بالأسئلة التي لا تُسأل أصلاً.',
    en: 'Pick the kind of role and get interview questions with what a good answer contains and the warning signs, plus the questions you should not ask at all.'
  },
  kit_count: { ar: (n, r) => n + ' سؤالاً في ' + r + ' مجالات', en: (n, r) => n + ' questions across ' + r + ' role types' },
  kit_good: { ar: 'الجواب الجيد', en: 'A good answer' },
  kit_red: { ar: 'إشارات تحذير', en: 'Warning signs' },
  kit_legal_head: { ar: 'أسئلة لا تُسأل', en: 'Questions not to ask' },
  kit_legal_note: {
    ar: 'هذه الأسئلة لا تتعلق بالقدرة على العمل، وقد تكون مخالفة للقانون في بلدك. اسأل عن القدرة نفسها: «تقدر تسافر أسبوعين في الشهر؟» بدل «عندك التزامات عائلية؟».',
    en: 'These do not bear on the ability to do the job and may break the law where you are. Ask about the ability itself: "can you travel two weeks a month?" instead of "do you have family commitments?".'
  },
  kit_copy_set: { ar: 'نسخ المجموعة', en: 'Copy the set' },
  kit_legal: {
    ar: ['العمر أو سنة الميلاد', 'الحالة الاجتماعية أو عدد الأطفال', 'الدين أو الممارسة الدينية', 'الجنسية أو الأصل', 'الحمل أو خطط الإنجاب', 'الإعاقة أو التاريخ المرضي', 'الانتماء السياسي أو النقابي', 'الراتب الحالي بالتفصيل (اسأل عن التوقع بدلاً منه)'],
    en: ['Age or date of birth', 'Marital status or number of children', 'Religion or religious practice', 'Nationality or ethnic origin', 'Pregnancy or plans to have children', 'Disability or medical history', 'Political or union membership', 'Detailed current salary (ask for the expectation instead)']
  },

  of_lead: {
    ar: 'أدخل أرقام العرض، وسترى التكلفة السنوية الحقيقية على صاحب العمل، وما يصل للموظف تقريباً، والأجر بالساعة. الحساب رياضي فقط: أنت تدخل نسب التأمينات والحصص، لأنها تختلف من بلد لبلد.',
    en: 'Enter the offer numbers and see the real yearly cost to the employer, roughly what the employee takes home, and the hourly rate. The maths only: you enter the insurance and contribution rates, because they differ by country.'
  },
  of_salary: { ar: 'الراتب الشهري', en: 'Monthly salary' },
  of_allow: { ar: 'بدلات شهرية (سكن، مواصلات)', en: 'Monthly allowances (housing, transport)' },
  of_cur: { ar: 'العملة', en: 'Currency' },
  of_emp_share: { ar: 'حصة صاحب العمل (%)', en: 'Employer contribution (%)' },
  of_ee_share: { ar: 'حصة الموظف (%)', en: 'Employee contribution (%)' },
  of_hours: { ar: 'ساعات العمل الأسبوعية', en: 'Weekly hours' },
  of_leave: { ar: 'أيام الإجازة السنوية', en: 'Annual leave days' },
  of_run: { ar: 'احسب', en: 'Calculate' },
  of_fill: { ar: 'املأ الراتب أولاً.', en: 'Fill in the salary first.' },
  of_gross_m: { ar: 'الإجمالي الشهري', en: 'Monthly gross' },
  of_gross_y: { ar: 'الإجمالي السنوي', en: 'Yearly gross' },
  of_cost_y: { ar: 'التكلفة السنوية على صاحب العمل', en: 'Yearly cost to the employer' },
  of_net_y: { ar: 'ما يصل للموظف تقريباً في السنة', en: 'Roughly what the employee receives a year' },
  of_day: { ar: 'الأجر اليومي التقديري', en: 'Approximate daily rate' },
  of_hour: { ar: 'الأجر بالساعة', en: 'Hourly rate' },
  of_cost_hour: { ar: 'تكلفة ساعة العمل الفعلية عليك', en: 'Your real cost per worked hour' },
  of_summary: { ar: 'ملخص العرض للنسخ', en: 'Offer summary to copy' },
  of_note: {
    ar: 'التكلفة السنوية = (الراتب + البدلات) × 12 × (1 + حصة صاحب العمل). وما يصل للموظف = الإجمالي × (1 − حصة الموظف). لا يشمل مكافآت أو نهاية خدمة أو ضرائب خاصة ببلدك.',
    en: 'Yearly cost = (salary + allowances) × 12 × (1 + employer share). Employee take = gross × (1 − employee share). It excludes bonuses, end-of-service pay and country-specific taxes.'
  },

  msg_lead: {
    ar: 'رسائل جاهزة للمتقدمين. غيّر ما بين الأقواس المربعة، ثم انسخها وأرسلها من بريدك أو واتساب. الصفحة لا ترسل شيئاً بنفسها.',
    en: 'Ready messages for candidates. Change what is in square brackets, then copy and send from your own mail or WhatsApp. The page sends nothing itself.'
  },
  msg_note: {
    ar: 'راجع الاسم والتاريخ والمكان قبل الإرسال. رسالة رفض قصيرة ومحترمة أفضل من الصمت، وهي تحفظ سمعة الشركة عند من ستقابله في وظيفة أخرى.',
    en: 'Check the name, date and place before sending. A short, respectful rejection is better than silence, and it protects how your company is seen by someone you may meet again for another role.'
  },
  msg_invite: { ar: 'دعوة لمقابلة', en: 'Interview invite' },
  msg_docs: { ar: 'طلب مستندات', en: 'Request documents' },
  msg_hold: { ar: 'قيد المراجعة', en: 'Shortlist hold' },
  msg_offer: { ar: 'عرض عمل', en: 'Job offer' },
  msg_reschedule: { ar: 'تغيير موعد', en: 'Reschedule' },
  msg_noshow: { ar: 'لم يحضر', en: 'No-show' },
  msg_reject: { ar: 'رفض بعد المقابلة', en: 'Rejection after interview' },
  msg_reject_pre: { ar: 'رفض قبل المقابلة', en: 'Rejection before interview' }
};

/* ---------------------------------------------------------------- بيانات */
const AD_CHECKS = [
  { id: 'title', test: (t) => { const first = (t.split('\n').find((l) => l.trim()) || '').trim(); return first.length >= 4 && first.length <= 60 && !/^(مطلوب|وظيفة|فرصة|job|hiring|vacancy)[\s!.]*$/i.test(first); } },
  { id: 'salary', test: (t) => /(\d[\d.,\s]{2,})\s*(جنيه|ج\.?م|ريال|درهم|دينار|دولار|يورو|egp|sar|aed|qar|kwd|usd|eur)/i.test(t) || /(الراتب|الأجر|المرتب|salary|pay)[^\n]{0,40}\d/i.test(t) || /(يحدد|يُحدَّد|حسب الخبرة|قابل للتفاوض|negotiable|based on experience)/i.test(t) },
  { id: 'loc', test: (t) => /(عن بعد|عن بُعد|remote|من المنزل|هجين|hybrid|في الموقع|onsite|موقع العمل|المدينة|city|القاهرة|الرياض|دبي|جدة|الإسكندرية|الدوحة|الكويت|عمّان|بيروت|بغداد|الخرطوم|تونس|الدار البيضاء|cairo|riyadh|dubai|jeddah|alexandria|doha|kuwait|amman|beirut|baghdad|khartoum|tunis|casablanca)/i.test(t) },
  { id: 'type', test: (t) => /(دوام كامل|دوام جزئي|full[- ]?time|part[- ]?time|وردية|ورديات|shift|ساعات|hours|مؤقت|temporary|عقد|contract|مرن|flexible)/i.test(t) },
  { id: 'exp', test: (t) => /(بدون خبرة|لا يشترط الخبرة|ندرب|no experience|entry level|training provided)/i.test(t) || /(سنتان|سنتين|سنوات|سنين|أعوام|\d+\s*سنة|\d+\s*years?|years? of|one year|two years)/i.test(t) || /(خبرة|experience)[^\n]{0,30}\d/i.test(t) },
  { id: 'apply', test: (t) => /([\w.+-]+@[\w-]+\.[\w.]+|https?:\/\/|واتساب|whatsapp|\+?\d[\d\s().-]{7,})/i.test(t) },
  { id: 'duties', test: (t) => (t.match(/^[\s]*([-•–*]|\d+[.)])\s+/gm) || []).length >= 3 },
  { id: 'reqs', test: (t) => /(المتطلبات|الشروط|المؤهلات|requirements|qualifications|what you need|must have)/i.test(t) },
  { id: 'len', test: (t) => { const n = words(t); return n >= 60 && n <= 450; } }
];

const EXCLUDE = [
  { k: 'age', re: /(شباب فقط|مطلوب شباب|تحت\s*\d{2}\s*سنة|أعمارهم لا|young and dynamic|under\s*\d{2}|below\s*\d{2}|under the age)/i },
  { k: 'gender', re: /(رجال فقط|للرجال فقط|نساء فقط|للنساء فقط|men only|male only|women only|female only)/i },
  { k: 'marital', re: /(غير متزوج|غير متزوجة|عزباء|أعزب|single,|must be single|unmarried)/i },
  { k: 'religion', re: /(مسلم فقط|مسيحي فقط|بدون حجاب|muslim only|christian only|no hijab)/i },
  { k: 'nationality', re: /(مصري فقط|سعودي فقط|سوداني فقط|nationals only|citizens only|egyptians only)/i },
  { k: 'health', re: /(لائق صحياً|بصحة جيدة|بلا إعاقة|able[- ]bodied|medically fit|good health)/i },
  { k: 'look', re: /(حسن المظهر|جيد المظهر|good looking|presentable appearance|مظهر لائق)/i }
];

const SKILLS = ['excel','word','powerpoint','outlook','quickbooks','sap','odoo','erp','crm','salesforce','tally',
  'sql','python','java','javascript','php','html','css','react','node','docker','aws','git','linux','networking','ccna',
  'photoshop','illustrator','autocad','revit','solidworks','3d max','sketchup','figma','canva','premiere',
  'seo','google ads','meta ads','social media','content writing','copywriting','email marketing','google analytics',
  'accounting','bookkeeping','payroll','audit','ifrs','tax','vat','budgeting','financial reporting','cost accounting',
  'inventory','procurement','logistics','warehouse','supply chain','shipping','customs',
  'customer service','call center','telesales','negotiation','upselling','key account','lead generation',
  'recruitment','onboarding','hris','training','performance review','labor law',
  'project management','pmp','agile','scrum','kanban','ms project','risk management',
  'quality control','iso 9001','haccp','iso 22000','safety','hse','osha','first aid','fire safety',
  'maintenance','plc','cnc','welding','electrical','plumbing','hvac','ac repair','carpentry','painting','masonry','tiling',
  'driving license','forklift','heavy equipment','delivery','cooking','barista','housekeeping','cleaning','security guard',
  'nursing','pharmacy','patient care','medical coding','lab','radiology','teaching','curriculum','translation',
  'english','arabic','french','german','spanish','turkish',
  'مبيعات','خدمة عملاء','محاسبة','مخازن','مشتريات','لوجستيات','مخزون','تدقيق','ضرائب','رواتب','موارد بشرية','توظيف',
  'تسويق','تسويق رقمي','إعلانات','سوشيال ميديا','محتوى','تصميم','تصميم جرافيك','برمجة','قواعد بيانات','تحليل بيانات',
  'شبكات','دعم فني','صيانة','كهرباء','سباكة','تكييف','لحام','نجارة','دهان','مباني','بلاط','قيادة','رخصة قيادة','توصيل',
  'طبخ','باريستا','نظافة','أمن','تمريض','صيدلة','رعاية مرضى','تدريس','ترجمة','إنجليزية','عربية','إدارة مشاريع','جودة','سلامة'];
const SKILL_LABEL = { 'driving license': 'driving licence', 'ac repair': 'AC repair', 'customer service': 'customer service' };
const dispSkill = (s) => SKILL_LABEL[s] || (/^[a-z]/.test(s) ? s.charAt(0).toUpperCase() + s.slice(1) : s);

const ROLES = [
  { id: 'sales', name: { ar: 'مبيعات', en: 'Sales' }, qs: [
    ['حدثني عن آخر صفقة أغلقتها: من كان العميل، وما اعترض عليه، وكيف تعاملت معه؟', 'Tell me about the last deal you closed: who was the client, what did they object to, and how did you handle it?', 'رقم واضح، ودورك أنت لا دور الفريق.', 'A clear number, and their own part rather than the team\'s.', 'كلام عام بلا أرقام، أو لوم العميل.', 'Vague talk with no numbers, or blaming the client.'],
    ['كيف تبني قائمة عملاء جدد من الصفر؟', 'How do you build a new prospect list from nothing?', 'خطوات محددة: مصدر، تصفية، أول رسالة، متابعة.', 'Concrete steps: source, filter, first message, follow-up.', '«أنتظر اتصالات العملاء».', '"I wait for clients to call."'],
    ['العميل قال «غالي». ماذا تقول بعدها؟', 'The client says "too expensive". What do you say next?', 'يسأل عن المقارنة، ويشرح القيمة، ويقترح حزمة.', 'Asks what they compare it to, explains value, offers a package.', 'يخفض السعر فوراً.', 'Cuts the price immediately.'],
    ['ما أصعب اعتراض تواجهه في مجالك، وكيف ترد؟', 'What is the hardest objection in your field, and how do you answer it?', 'اعتراض حقيقي ورد جربه فعلاً.', 'A real objection and a reply they have actually used.', 'يقول إنه لا يواجه اعتراضات.', 'Claims they never face objections.'],
    ['كيف تتابع عميلاً لم يشترِ بعد؟', 'How do you follow up with a client who did not buy?', 'موعد محدد، سبب للتواصل، بلا إلحاح.', 'A set date, a reason to make contact, no pressure.', '«أتركه، لو عايز هيكلمني».', '"I leave it, they will call if they want."']
  ] },
  { id: 'support', name: { ar: 'خدمة عملاء', en: 'Customer service' }, qs: [
    ['عميل غاضب يصرخ في التليفون. أول عشرين ثانية؟', 'An angry customer is shouting down the phone. First twenty seconds?', 'يسمع كاملاً، يعتذر عن التجربة، ويحدد ما سيفعله الآن.', 'Listens fully, apologises for the experience, states what they will do now.', 'يقاطع، أو يقول «هذا ليس خطئي».', 'Interrupts, or says "that is not my fault".'],
    ['ماذا تفعل حين لا تعرف الجواب؟', 'What do you do when you do not know the answer?', 'يقول إنه سيتحقق، ويعطي موعداً، ويعود فعلاً.', 'Says they will check, gives a time, and comes back.', 'يخمّن جواباً.', 'Guesses an answer.'],
    ['كيف تتعامل مع عميل يطلب شيئاً لا تسمح به السياسة؟', 'How do you handle a request the policy does not allow?', 'يشرح السبب، ويقدم بديلاً ممكناً.', 'Explains the reason and offers what is possible.', '«ممنوع» وينهي المكالمة.', '"Not allowed" and ends the call.'],
    ['كيف توازن بين سرعة الرد والجواب الصحيح؟', 'How do you balance speed and getting it right?', 'يرد بجملة تأكيد سريعة، ثم يكمل بالتفاصيل.', 'Sends a quick holding reply, then follows with detail.', 'يترك الرسائل بلا رد حتى يعرف كل شيء.', 'Leaves messages unanswered until they know everything.'],
    ['عميل كتب تقييماً سيئاً. ما تفعله؟', 'A customer left a bad review. What do you do?', 'يتواصل مباشرة، يعتذر عن التجربة، ويصلح ما يمكن إصلاحه.', 'Reaches out directly, apologises for the experience, fixes what can be fixed.', 'يرد علناً بالتبرير.', 'Argues back in public.']
  ] },
  { id: 'trade', name: { ar: 'فني أو حرفي', en: 'Trade or technician' }, qs: [
    ['ما آخر عطل أصلحته وحدك؟ كيف شخّصته؟', 'What was the last fault you fixed alone, and how did you diagnose it?', 'خطوات تشخيص بالترتيب، وأداة استخدمها.', 'Ordered diagnostic steps and the tool used.', 'يصف الإصلاح بلا تشخيص.', 'Describes the repair without the diagnosis.'],
    ['لو لم تجد العطل بعد ساعة، ماذا تفعل؟', 'If you cannot find the fault after an hour, what do you do?', 'يبلغ، يشرح ما استبعده، ويطلب مساعدة أو وقتاً.', 'Reports in, says what they ruled out, asks for help or time.', 'يستمر بلا إبلاغ حتى ينتهي الوقت.', 'Keeps going silently until time runs out.'],
    ['كيف تتأكد أن الشغل سليم قبل أن تسلّمه؟', 'How do you check the work before handing it over?', 'فحص تشغيل، اختبار حمل، أو مراجعة قائمة.', 'A run test, a load test, or a checklist.', '«أعرف من الخبرة».', '"I just know from experience."'],
    ['ما الأدوات التي تجيدها، وما آخر شيء تعلمته؟', 'Which tools do you handle, and what did you learn most recently?', 'أدوات محددة ومهارة جديدة بتاريخ.', 'Specific tools and a new skill with a date.', 'أدوات عامة بلا مثال.', 'Generic tools with no example.'],
    ['حدثني عن مرة أخطأت فيها في شغل يدوي.', 'Tell me about a time you got a job wrong.', 'يقول الخطأ، وكيف أصلحه، وما غيّره بعدها.', 'Names the mistake, how it was fixed, and what changed after.', 'يقول إنه لا يخطئ.', 'Says they never get it wrong.']
  ] },
  { id: 'admin', name: { ar: 'إداري أو محاسبة', en: 'Admin or accounting' }, qs: [
    ['ما الملفات والتقارير التي كنت مسؤولاً عنها شهرياً؟', 'Which files and reports were you responsible for each month?', 'أسماء التقارير ومن يراجعها.', 'Names the reports and who reviewed them.', '«كنت أساعد في كل شيء».', '"I helped with everything."'],
    ['كيف تتأكد أن الأرقام صحيحة قبل التسليم؟', 'How do you make sure the numbers are right before handing them over?', 'مطابقة، مراجعة ثانية، أو قائمة تحقق.', 'A reconciliation, a second pass, or a checklist.', '«أراجعها بسرعة».', '"I check them quickly."'],
    ['لو طُلب منك مصروف بلا مستند، ماذا تفعل؟', 'If you were asked to pay an expense with no paperwork, what do you do?', 'يطلب المستند، أو يوثّق الموافقة كتابةً.', 'Asks for the document, or gets written approval.', 'يدفع ويسجل لاحقاً.', 'Pays and records it later.'],
    ['كيف ترتب أولوياتك حين يطلب منك ثلاثة أشخاص ثلاثة أشياء؟', 'Three people ask you for three things. How do you prioritise?', 'يسأل عن الموعد النهائي والأثر، ويُبلغ من سيتأخر.', 'Asks about deadlines and impact, and tells whoever waits.', 'يبدأ بالأقرب منه.', 'Starts with whoever asked last.'],
    ['أي برنامج تجيده فعلاً، وما الذي تعلمته وحدك؟', 'Which software do you really handle, and what did you learn on your own?', 'أمثلة استخدام حقيقية.', 'Real examples of use.', 'قائمة برامج بلا مثال.', 'A list of software with no example.']
  ] },
  { id: 'tech', name: { ar: 'تقني أو برمجة', en: 'Technical or software' }, qs: [
    ['ما آخر شيء بنيته، وما الجزء الذي كتبته أنت؟', 'What did you build last, and which part did you write yourself?', 'يحدد الجزء الخاص به بدقة.', 'Pins down their own part precisely.', '«عملنا فريق».', '"We worked as a team."'],
    ['كيف تشخّص مشكلة تظهر عند بعض المستخدمين فقط؟', 'How do you debug a problem only some users hit?', 'سجلات، عيّنة، إعادة إنتاج، ثم اختبار.', 'Logs, a sample, reproduction, then a test.', '«أعيد تشغيل السيرفر».', '"I restart the server."'],
    ['ما أسوأ خطأ وصل للإنتاج بسببك؟', 'What is the worst bug that reached production because of you?', 'يقول الخطأ، والسبب، وما غيّره بعده.', 'Names the bug, the cause, and what changed after.', 'يقول إن أخطاءه لا تصل للإنتاج.', 'Claims their bugs never ship.'],
    ['كيف تراجع شغل زميل؟', 'How do you review a colleague\'s work?', 'أسئلة وملاحظات محددة، لا إعادة كتابة.', 'Specific questions and notes, not a rewrite.', 'يعيد كتابة كل شيء.', 'Rewrites the whole thing.'],
    ['كيف تتعلم تقنية جديدة تحتاجها الأسبوع القادم؟', 'How do you learn a new technology you need next week?', 'مصدر، تجربة صغيرة، ثم استخدام حقيقي.', 'A source, a small trial, then real use.', '«أشاهد فيديوهات».', '"I watch videos."']
  ] },
  { id: 'lead', name: { ar: 'قيادة أو إدارة', en: 'Leadership' }, qs: [
    ['كيف تعرف أن أحد أفراد فريقك ضعيف الأداء قبل أن يتأخر العمل؟', 'How do you spot an underperformer before the work slips?', 'متابعة دورية، معايير واضحة، حديث مبكر.', 'Regular check-ins, clear standards, an early conversation.', 'ينتظر التقييم السنوي.', 'Waits for the yearly review.'],
    ['كيف تتعامل مع خلاف بين شخصين في فريقك؟', 'How do you handle a clash between two people on your team?', 'يسمع منفرداً، يحدد المشكلة الحقيقية، يتفق على سلوك.', 'Listens separately, finds the real problem, agrees on behaviour.', 'يجمعهم في اجتماع ويطلب «التعاون».', 'Puts them in a meeting and asks them to "cooperate".'],
    ['حدثني عن قرار أخذته وأخطأت فيه.', 'Tell me about a decision you got wrong.', 'يقول القرار، ومن تأثر، وما فعله بعدها.', 'Names the decision, who it hit, and what they did after.', 'قرار جماعي بلا مسؤول.', 'A group decision with no owner.'],
    ['كيف تقيس نجاح فريقك بعد ثلاثة أشهر؟', 'How do you measure your team\'s success after three months?', 'مقياسان أو ثلاثة لها رقم وموعد.', 'Two or three measures with a number and a date.', '«الفريق مرتاح».', '"The team is happy."'],
    ['كيف توصل قراراً غير محبوب لفريقك؟', 'How do you deliver an unpopular decision?', 'يقول السبب، ويعترف بالأثر، ويحدد ما يمكن تغييره.', 'Gives the reason, acknowledges the impact, says what can change.', '«هذا قرار الإدارة».', '"That is management\'s call."']
  ] }
];

const SAMPLE_AD_AR = `مطلوب فني تكييف
شركة التبريد الحديثة — المدينة (مثال)
دوام كامل، 8 ساعات يومياً، 6 أيام في الأسبوع
الراتب: 2,500 دولار شهرياً + بدل مواصلات 150 دولار
المهام:
- تركيب وصيانة وحدات التكييف المنفصلة والمركزية
- تشخيص الأعطال وتحديد القطع المطلوبة
- تنظيف الوحدات الدورية والتعامل مع العملاء في الموقع
- تسليم الشغل مع تقرير بسيط لما تم
المتطلبات:
- خبرة سنتان على الأقل في التكييف
- رخصة قيادة سارية
- القدرة على رفع 20 كجم والوقوف 6 ساعات
للتقديم: أرسل اسمك وخبرتك على hr@example.com`;

const SAMPLE_AD_EN = `AC Technician wanted
Modern Cooling — example city
Full time, 8 hours a day, 6 days a week
Salary: 2,500 USD a month plus 150 USD transport
Duties:
- Install and service split and central AC units
- Diagnose faults and identify the parts needed
- Clean units on a schedule and deal with customers on site
- Hand over the job with a short report
Requirements:
- Two years of AC experience
- A valid driving licence
- Able to lift 20 kg and stand for 6 hours
To apply: send your name and experience to hr@example.com`;

const MSGS = [
  { id: 'invite', body: {
    ar: `السلام عليكم [الاسم]، معك [اسمك] من [الشركة].\nوصلتنا سيرتك لوظيفة [الوظيفة]، ويسعدنا نقابلك.\nالموعد المقترح: [اليوم] الساعة [الوقت]، في [المكان أو الرابط].\nالمقابلة حوالي [المدة]، ومحتاجين [المستندات إن وجدت].\nلو الموعد مش مناسب، ابعتلي وقتين يناسبوك.\n[رقم للتواصل]`,
    en: `Hello [name], this is [your name] from [company].\nWe have your CV for the [role] position and would like to meet you.\nProposed time: [day] at [time], at [place or link].\nThe interview takes about [duration], and please bring [documents if any].\nIf that does not suit you, send me two times that do.\n[contact number]`
  } },
  { id: 'docs', body: {
    ar: `أهلاً [الاسم]،\nقبل المقابلة محتاجين منك: [المستندات].\nابعتهم على [الإيميل] قبل [التاريخ].\nلو فيه مستند مش متاح دلوقتي، قولّي وأنا أشوف البديل.\n[اسمك] — [الشركة]`,
    en: `Hello [name],\nBefore the interview we need: [documents].\nPlease send them to [email] by [date].\nIf something is not available yet, tell me and we will find another way.\n[your name] — [company]`
  } },
  { id: 'hold', body: {
    ar: `شكراً [الاسم]،\nسيرتك وصلت وبنراجعها لوظيفة [الوظيفة].\nهنرد عليك قبل [التاريخ]، سواء بالقبول أو بالرفض، ومش هنسيبك من غير رد.\nلو عندك أي سؤال في الوقت ده، ابعتلي.\n[اسمك] — [الشركة]`,
    en: `Thank you [name],\nYour CV arrived and we are reviewing it for the [role] position.\nYou will hear from us by [date], whether it is a yes or a no, and we will not leave you without an answer.\nIf you have a question in the meantime, write to me.\n[your name] — [company]`
  } },
  { id: 'offer', body: {
    ar: `أهلاً [الاسم]،\nيسعدنا نعرض عليك وظيفة [الوظيفة] في [الشركة].\nالراتب: [المبلغ] شهرياً، بالإضافة إلى [البدلات].\nالبداية: [التاريخ]. مكان العمل: [المكان أو عن بعد].\nساعات العمل: [الساعات]، والإجازة السنوية [الأيام] يوماً.\nالعرض مفتوح لحد [التاريخ]. لو موافق، ردّ بجملة تأكيد وابعت [المستندات].\n[اسمك] — [الشركة]`,
    en: `Hello [name],\nWe are glad to offer you the [role] position at [company].\nSalary: [amount] a month, plus [allowances].\nStart date: [date]. Location: [place or remote].\nHours: [hours], and [days] days of annual leave.\nThe offer is open until [date]. If you accept, reply to confirm and send [documents].\n[your name] — [company]`
  } },
  { id: 'reschedule', body: {
    ar: `أهلاً [الاسم]،\nبنعتذر، محتاجين نأجل مقابلة [اليوم] الساعة [الوقت].\nالموعد الجديد المقترح: [اليوم الجديد] الساعة [الوقت]، نفس المكان.\nلو مش مناسب، ابعتلي بديلك وأنا أظبطه.\n[اسمك] — [الشركة]`,
    en: `Hello [name],\nApologies, we need to move the interview on [day] at [time].\nProposed new time: [new day] at [time], same place.\nIf that does not work, send me an alternative and I will arrange it.\n[your name] — [company]`
  } },
  { id: 'noshow', body: {
    ar: `أهلاً [الاسم]،\nكان معادك النهاردة الساعة [الوقت] ومحصلناش.\nلو لسه مهتم بالوظيفة، ابعتلي موعدين مناسبين قبل [التاريخ] وأنا أحجز واحد.\nلو مش مهتم، قولّي وأنا أقفل الملف، وشكراً لوقتك.\n[اسمك] — [الشركة]`,
    en: `Hello [name],\nYou were due today at [time] and we did not see you.\nIf you are still interested, send me two suitable times before [date] and I will book one.\nIf you are not, tell me and I will close the file. Thank you for your time.\n[your name] — [company]`
  } },
  { id: 'reject_pre', body: {
    ar: `شكراً [الاسم] على تقديمك لوظيفة [الوظيفة].\nبعد المراجعة، اخترنا مرشحاً أقرب لاحتياج الإعلان في هذه المرة.\nهنحتفظ بسيرتك، ولو فتحت وظيفة قريبة من خبرتك هنتواصل معاك.\nأتمنى لك التوفيق.\n[اسمك] — [الشركة]`,
    en: `Thank you [name] for applying for the [role] position.\nAfter review, we chose a candidate closer to what the ad asked for this time.\nWe will keep your CV, and if a role near your experience opens we will get in touch.\nBest of luck.\n[your name] — [company]`
  } },
  { id: 'reject', body: {
    ar: `شكراً [الاسم] على وقتك في مقابلة [اليوم].\nبعد المراجعة، اخترنا شخصاً آخر هذه المرة. السبب الأساسي: [السبب بجملة واحدة صادقة].\nلو تحب، أقدر أقولك نقطة واحدة تفيدك في التقديم القادم.\nأتمنى لك التوفيق، ويسعدنا نراجعك تاني لوظيفة [وظيفة أخرى].\n[اسمك] — [الشركة]`,
    en: `Thank you [name] for your time at the interview on [day].\nAfter review, we went with someone else this time. The main reason: [one honest sentence].\nIf you like, I can tell you one thing that would help your next application.\nBest of luck, and we would gladly consider you for [another role].\n[your name] — [company]`
  } }
];

/* ---------------------------------------------------------------- الأدوات */
function adPanel() {
  const wrap = h('div');
  wrap.appendChild(h('p', 'lead', tr('ad_lead')));
  const card = h('div', 'auth-card wide');
  const f = h('label', 'field'); f.appendChild(h('span', '', tr('ad_ad')));
  const ta = h('textarea'); ta.rows = 12; ta.placeholder = tr('ad_ad_ph'); f.appendChild(ta); card.appendChild(f);
  const row = h('div', 'actions');
  const run = h('button', 'btn accent', tr('ad_run')); run.type = 'button';
  const sample = h('button', 'btn ghost', tr('ad_sample')); sample.type = 'button';
  row.append(run, sample); card.appendChild(row);
  const out = h('div'); card.appendChild(out);
  let report = '';
  sample.addEventListener('click', () => { ta.value = LANG === 'en' ? SAMPLE_AD_EN : SAMPLE_AD_AR; run.click(); });
  run.addEventListener('click', () => {
    out.textContent = '';
    const t = ta.value;
    if (!t.trim()) { out.appendChild(h('p', 'msg err', tr('ad_empty'))); return; }
    const res = AD_CHECKS.map((c) => ({ id: c.id, ok: !!c.test(t) }));
    const score = Math.round((res.filter((r) => r.ok).length / res.length) * 100);
    const head = h('div', 'ats-head');
    head.appendChild(h('p', 'count', tr('ad_score', score)));
    head.appendChild(h('p', 'note', tr('ad_words', words(t))));
    out.appendChild(head);
    const bar = h('div', 'ats-bar'); const fill = h('div', 'ats-fill'); fill.style.width = score + '%';
    bar.appendChild(fill); out.appendChild(bar);
    const lines = [tr('ad_score', score), ''];
    const ul = h('ul', 'ats-list');
    for (const r of res) {
      const li = h('li', r.ok ? 'ok' : 'bad');
      li.appendChild(h('strong', '', (r.ok ? '✓ ' : '✗ ') + tr('chk_' + r.id)));
      if (!r.ok) li.appendChild(h('span', '', tr('chk_' + r.id + '_f')));
      ul.appendChild(li);
      lines.push((r.ok ? '✓ ' : '✗ ') + tr('chk_' + r.id) + (r.ok ? '' : ': ' + tr('chk_' + r.id + '_f')));
    }
    out.appendChild(ul);
    const found = EXCLUDE.filter((x) => x.re.test(t));
    out.appendChild(h('p', 'block-label', tr('ad_ex_head')));
    if (!found.length) { out.appendChild(h('p', 'note', tr('ad_ex_none'))); lines.push('', tr('ad_ex_head') + ': ' + tr('ad_ex_none')); }
    else {
      const ul2 = h('ul', 'ats-list');
      lines.push('', tr('ad_ex_head') + ':');
      for (const x of found) {
        const li = h('li', 'bad');
        li.appendChild(h('strong', '', tr('ex_' + x.k)));
        li.appendChild(h('span', '', tr('ex_fix') + ': ' + tr('ex_' + x.k + '_f')));
        ul2.appendChild(li);
        lines.push('! ' + tr('ex_' + x.k) + ' — ' + tr('ex_' + x.k + '_f'));
      }
      out.appendChild(ul2);
    }
    out.appendChild(h('p', 'note', tr('ad_note')));
    report = lines.join('\n');
    out.appendChild(copyBtn(() => report, 'ad_report'));
  });
  wrap.appendChild(card);
  return wrap;
}

function matchPanel() {
  const wrap = h('div');
  wrap.appendChild(h('p', 'lead', tr('mt_lead')));
  const card = h('div', 'auth-card wide');
  const g = h('div', 'grid2');
  const mk = (label, ph, rows) => {
    const f = h('label', 'field'); f.appendChild(h('span', '', label));
    const ta = h('textarea'); ta.rows = rows; ta.placeholder = ph; f.appendChild(ta); return { f, ta };
  };
  const ad = mk(tr('mt_ad'), tr('mt_ad_ph'), 9);
  const cv = mk(tr('mt_cv'), tr('mt_cv_ph'), 9);
  g.append(ad.f, cv.f); card.appendChild(g);
  const ex = h('label', 'field'); ex.appendChild(h('span', '', tr('mt_extra')));
  const exi = h('input'); exi.type = 'text'; exi.placeholder = tr('mt_extra_ph'); ex.appendChild(exi); card.appendChild(ex);
  const run = h('button', 'btn accent', tr('mt_run')); run.type = 'button'; card.appendChild(run);
  const out = h('div'); card.appendChild(out);
  run.addEventListener('click', () => {
    out.textContent = '';
    const jt = ad.ta.value.trim();
    if (!jt) { out.appendChild(h('p', 'msg err', tr('mt_empty'))); return; }
    const lower = jt.toLowerCase();
    const ct = cv.ta.value.toLowerCase();
    const req = new Set(); const terms = new Set();
    for (const line of lower.split(/\n+/)) {
      const isReq = /(مطلوب|يشترط|أساسي|شروط|required|must|minimum)/.test(line);
      for (const sk of SKILLS) if (line.includes(sk)) { terms.add(sk); if (isReq) req.add(sk); }
    }
    for (const x of exi.value.split(/[,،]/)) { const s = x.trim().toLowerCase(); if (s) terms.add(s); }
    const all = [...terms];
    if (!all.length) { out.appendChild(h('p', 'msg', tr('mt_none'))); return; }
    const inside = all.filter((s) => ct.includes(s));
    const missing = all.filter((s) => !ct.includes(s));
    out.appendChild(h('p', 'count', tr('mt_count', all.length, inside.length)));
    const block = (title, list, cls) => {
      if (!list.length) return;
      const sec = h('div', 'kw-block');
      sec.appendChild(h('p', 'block-label', title));
      const chips = h('div', 'chips');
      for (const s of list) chips.appendChild(h('span', 'btn chip ' + cls, (req.has(s) ? '★ ' : '') + dispSkill(s)));
      sec.appendChild(chips); out.appendChild(sec);
    };
    block(tr('mt_in'), inside, 'good');
    block(tr('mt_out'), missing, 'miss');
    if (req.size) out.appendChild(h('p', 'note', '★ ' + tr('mt_req')));
    out.appendChild(h('p', 'note', tr('mt_note')));
  });
  wrap.appendChild(card);
  return wrap;
}

function kitPanel() {
  const wrap = h('div');
  wrap.appendChild(h('p', 'lead', tr('kit_lead')));
  const chips = h('div', 'chips'); wrap.appendChild(chips);
  const body = h('div'); wrap.appendChild(body);
  let pick = ROLES[0].id;
  const draw = () => {
    chips.textContent = '';
    for (const r of ROLES) {
      const b = h('button', 'btn chip' + (pick === r.id ? ' selected' : ''), r.name[LANG] || r.name.ar);
      b.type = 'button';
      b.addEventListener('click', () => { pick = r.id; draw(); });
      chips.appendChild(b);
    }
    body.textContent = '';
    const role = ROLES.find((r) => r.id === pick);
    const lines = [role.name[LANG] || role.name.ar, ''];
    const list = h('div', 'q-list');
    for (const [qa, qe, ga, ge, ra, re] of role.qs) {
      const q = LANG === 'en' ? qe : qa;
      const good = LANG === 'en' ? ge : ga;
      const red = LANG === 'en' ? re : ra;
      const item = h('div', 'q-item');
      item.appendChild(h('p', 'q-cat', tr('kit_good') + ': ' + good));
      item.appendChild(h('h3', '', q));
      item.appendChild(h('p', 'note', tr('kit_red') + ': ' + red));
      item.appendChild(copyBtn(() => q, 'copy'));
      list.appendChild(item);
      lines.push('• ' + q, '  ' + tr('kit_good') + ': ' + good, '  ' + tr('kit_red') + ': ' + red);
    }
    body.appendChild(list);
    body.appendChild(copyBtn(() => lines.join('\n'), 'kit_copy_set'));
    const legal = h('div', 'auth-card wide');
    legal.appendChild(h('h2', '', tr('kit_legal_head')));
    legal.appendChild(h('p', 'lead', tr('kit_legal_note')));
    const ul = h('ul', 'tips');
    for (const x of tr('kit_legal')) ul.appendChild(h('li', '', x));
    legal.appendChild(ul);
    body.appendChild(legal);
  };
  draw();
  return wrap;
}

const CUR = ['EGP', 'SAR', 'AED', 'QAR', 'KWD', 'USD', 'EUR'];

function offerPanel() {
  const wrap = h('div');
  wrap.appendChild(h('p', 'lead', tr('of_lead')));
  const card = h('div', 'auth-card wide');
  const g = h('div', 'grid2');
  const num = (label, val) => {
    const f = h('label', 'field'); f.appendChild(h('span', '', label));
    const i = h('input'); i.type = 'number'; i.min = '0'; i.step = 'any'; i.value = val == null ? '' : String(val);
    f.appendChild(i); return { f, i };
  };
  const sal = num(tr('of_salary'), 9000);
  const alw = num(tr('of_allow'), 500);
  const empS = num(tr('of_emp_share'), 0);
  const eeS = num(tr('of_ee_share'), 0);
  const hrs = num(tr('of_hours'), 48);
  const lv = num(tr('of_leave'), 21);
  const curF = h('label', 'field'); curF.appendChild(h('span', '', tr('of_cur')));
  const cur = h('select');
  for (const c of CUR) { const o = h('option', '', c); o.value = c; cur.appendChild(o); }
  curF.appendChild(cur);
  g.append(sal.f, alw.f, curF, empS.f, eeS.f, hrs.f, lv.f);
  card.appendChild(g);
  const run = h('button', 'btn accent', tr('of_run')); run.type = 'button'; card.appendChild(run);
  const out = h('div'); card.appendChild(out);
  run.addEventListener('click', () => {
    out.textContent = '';
    const s = parseFloat(sal.i.value), a = parseFloat(alw.i.value) || 0;
    if (!isFinite(s) || s <= 0) { out.appendChild(h('p', 'msg err', tr('of_fill'))); return; }
    const emp = (parseFloat(empS.i.value) || 0) / 100;
    const ee = (parseFloat(eeS.i.value) || 0) / 100;
    const wh = parseFloat(hrs.i.value) || 48;
    const leave = parseFloat(lv.i.value) || 0;
    const c = cur.value;
    const grossM = s + a;
    const grossY = grossM * 12;
    const costY = grossY * (1 + emp);
    const netY = grossY * (1 - ee);
    const dayRate = grossM / 30;
    const hourRate = grossM / (wh * 4.33);
    const workDays = 365 - leave - 52;
    const costHour = costY / (workDays * (wh / 5));
    const dl = h('dl', 'fields');
    const row = (k, v) => { const d = h('div'); d.appendChild(h('dt', '', k)); d.appendChild(h('dd', '', v)); dl.appendChild(d); };
    row(tr('of_gross_m'), fmt(grossM) + ' ' + c);
    row(tr('of_gross_y'), fmt(grossY) + ' ' + c);
    row(tr('of_cost_y'), fmt(costY) + ' ' + c);
    row(tr('of_net_y'), fmt(netY) + ' ' + c);
    row(tr('of_day'), fmt2(dayRate) + ' ' + c);
    row(tr('of_hour'), fmt2(hourRate) + ' ' + c);
    row(tr('of_cost_hour'), fmt2(costHour) + ' ' + c);
    out.appendChild(dl);
    out.appendChild(h('p', 'block-label', tr('of_summary')));
    const sum = [
      tr('of_gross_m') + ': ' + fmt(grossM) + ' ' + c,
      tr('of_gross_y') + ': ' + fmt(grossY) + ' ' + c,
      tr('of_cost_y') + ': ' + fmt(costY) + ' ' + c,
      tr('of_net_y') + ': ' + fmt(netY) + ' ' + c,
      tr('of_hour') + ': ' + fmt2(hourRate) + ' ' + c
    ].join('\n');
    const ta = h('textarea'); ta.rows = 6; ta.value = sum; out.appendChild(ta);
    out.appendChild(copyBtn(() => sum, 'copy'));
    out.appendChild(h('p', 'note', tr('of_note')));
  });
  wrap.appendChild(card);
  return wrap;
}

function msgPanel() {
  const wrap = h('div');
  wrap.appendChild(h('p', 'lead', tr('msg_lead')));
  const chips = h('div', 'chips'); wrap.appendChild(chips);
  const card = h('div', 'auth-card wide');
  const f = h('label', 'field'); f.appendChild(h('span', '', tr('t_msg')));
  const ta = h('textarea'); ta.rows = 12; f.appendChild(ta); card.appendChild(f);
  card.appendChild(copyBtn(() => ta.value, 'copy'));
  card.appendChild(h('p', 'note', tr('msg_note')));
  wrap.appendChild(card);
  let pick = MSGS[0].id;
  const draw = () => {
    chips.textContent = '';
    for (const m of MSGS) {
      const b = h('button', 'btn chip' + (pick === m.id ? ' selected' : ''), tr('msg_' + m.id));
      b.type = 'button';
      b.addEventListener('click', () => { pick = m.id; draw(); ta.value = (MSGS.find((x) => x.id === pick).body[LANG] || MSGS.find((x) => x.id === pick).body.ar); });
      chips.appendChild(b);
    }
  };
  draw();
  ta.value = MSGS[0].body[LANG] || MSGS[0].body.ar;
  return wrap;
}

/* ---------------------------------------------------------------- تشغيل */
let TAB = 'ad';
const TABS = [['ad', 't_ad'], ['match', 't_match'], ['kit', 't_kit'], ['offer', 't_offer'], ['msg', 't_msg']];

function tabsBar() {
  const host = el('tool-tabs');
  if (!host) return;
  host.textContent = '';
  for (const [k, key] of TABS) {
    const b = h('button', 'tab' + (k === TAB ? ' selected' : ''), tr(key));
    b.type = 'button';
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-selected', k === TAB ? 'true' : 'false');
    b.addEventListener('click', () => { TAB = k; render(); });
    host.appendChild(b);
  }
}

function render() {
  tabsBar();
  const host = el('tool-body');
  host.textContent = '';
  if (TAB === 'ad') host.appendChild(adPanel());
  else if (TAB === 'match') host.appendChild(matchPanel());
  else if (TAB === 'kit') host.appendChild(kitPanel());
  else if (TAB === 'offer') host.appendChild(offerPanel());
  else host.appendChild(msgPanel());
}

function applyStatic() {
  const root = document.documentElement;
  root.lang = LANG; root.dir = LANG === 'en' ? 'ltr' : 'rtl';
  document.title = tr('title');
  document.querySelectorAll('[data-i18n]').forEach((n) => { n.textContent = tr(n.dataset.i18n); });
  const lb = el('lang-btn');
  if (lb) { lb.textContent = LANG === 'en' ? 'عربي' : 'EN'; lb.lang = LANG === 'en' ? 'ar' : 'en'; }
}
el('lang-btn').addEventListener('click', () => {
  LANG = LANG === 'en' ? 'ar' : 'en';
  try { localStorage.setItem(LANG_KEY, LANG); } catch { /* ignore */ }
  applyStatic(); render();
});
applyStatic();
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', applyStatic);

render();
