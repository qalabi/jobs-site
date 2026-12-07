/* أدوات مجانية للباحثين عن شغل: فحص ATS، ماسح كلمات الوظيفة، مولّد عنوان LinkedIn،
   مكتبة أسئلة المقابلة، وتنسيق السيرة حسب الدولة.
   كل شيء بقواعد ثابتة داخل المتصفح: لا يُرسل أي نص إلى خادم، ولا يُحفظ بعد إغلاق الصفحة. */
const LANG_KEY = 'jobs:lang:v1';
let LANG = 'ar';
try { const v = localStorage.getItem(LANG_KEY); if (v === 'en' || v === 'ar') LANG = v; } catch { /* التخزين غير متاح */ }
const tr = (k, ...a) => { const v = (T[LANG] || T.ar)[k]; return typeof v === 'function' ? v(...a) : (v == null ? k : v); };
const el = (id) => document.getElementById(id);
const h = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };

const T = {
  ar: {
    all: 'الكل',
    title: 'أدوات مجانية للباحثين عن شغل', brand: 'وظائف', back: 'رجوع للوظائف', to_employers: 'أدوات أصحاب العمل',
    h1: 'أدوات مجانية، بلا حساب',
    intro: 'أربع أدوات تعمل في متصفحك ولا تُرسل ما تلصقه إلى أي مكان: فحص سيرتك كما يقرأها نظام التتبع، وماسح كلمات الوظيفة، ومولّد عنوان LinkedIn، ومكتبة أسئلة المقابلة، مع دليل تنسيق السيرة حسب الدولة. القواعد ثابتة، لا ذكاء اصطناعي، والنص نفسه يعطي النتيجة نفسها كل مرة.',
    foot_note: 'لا شيء مما تلصقه هنا يُرسل إلى خادم. الصفحة تعمل بقواعد ثابتة في المتصفح، ولا تحفظ شيئاً بعد إغلاقها.',
    t_ats: 'فحص ATS', t_kw: 'كلمات الوظيفة', t_hl: 'عنوان LinkedIn', t_q: 'أسئلة المقابلة', t_cv: 'تنسيق السيرة',
    ats_lead: 'الصق نص سيرتك، ويُقرأ كما يقرأه نظام التتبع: ثمانية فحوص ودرجة من 100، وكل فحص ناقص معه ما تفعله بالضبط. لا يُرسل النص إلى أي مكان.',
    ats_cv: 'نص السيرة', ats_cv_ph: 'الصق نص سيرتك هنا (من ملف PDF أو Word بالنسخ واللصق)',
    ats_run: 'افحص السيرة', ats_sample: 'جرّب مثالاً',
    ats_score: (n) => `الدرجة: ${n} من 100`, ats_words: (n) => `${n} كلمة`,
    ats_ok: 'سليم', ats_fix: 'يحتاج تعديلاً', ats_empty: 'الصق نصاً أولاً، ولو بضعة أسطر.',
    ats_note: 'الفحص يقيس ما تقيسه أنظمة التتبع عادةً: بيانات تواصل، عناوين أقسام معروفة، طول مناسب، نقاط، أرقام، تواريخ، بلا ضمير أول، وقائمة مهارات. لا يضمن قبولاً في أي نظام بعينه.',
    chk_email: 'بريد إلكتروني ورقم هاتف داخل النص', chk_email_h: 'اكتب بريدك ورقمك بصيغة نصية عادية، لا داخل صورة أو جدول.',
    chk_sections: 'عناوين أقسام قياسية', chk_sections_h: 'استخدم عناوين مثل: الخبرة العملية، التعليم، المهارات، الملخص (أو Experience / Education / Skills).',
    chk_len: 'الطول بين 250 و1000 كلمة', chk_len_h: 'السيرة القصيرة جداً لا تُقرأ، والطويلة تُختصر. صفحة إلى صفحتين.',
    chk_bullets: 'نقاط تحت كل وظيفة', chk_bullets_h: 'حوّل الفقرات إلى نقاط تبدأ بـ - أو •، ثلاث نقاط على الأقل لكل وظيفة.',
    chk_numbers: 'نتائج بأرقام', chk_numbers_h: 'أضف رقماً واحداً على الأقل: نسبة، عدد، مدة، مبلغ.',
    chk_dates: 'تواريخ على الوظائف', chk_dates_h: 'اكتب سنة البداية والنهاية لكل وظيفة (2019 – 2023).',
    chk_pronoun: 'بلا ضمير المتكلم', chk_pronoun_h: 'احذف «أنا» و«قمت بـ» و I و my. ابدأ بالفعل: «أدرت»، «قلّلت».',
    chk_skills: 'قائمة مهارات واضحة', chk_skills_h: 'أضف قسماً للمهارات بخمس مهارات على الأقل مفصولة بفواصل.',
    kw_lead: 'الصق الوصف الوظيفي وسيرتك: نستخرج المهارات المذكورة في الإعلان، ونقول أيها موجود في سيرتك وأيها ناقص. القواعد ثابتة والقاموس محلي.',
    kw_job: 'الوصف الوظيفي', kw_job_ph: 'الصق الإعلان كاملاً',
    kw_cv: 'نص سيرتك', kw_cv_ph: 'الصق نص سيرتك',
    kw_run: 'قارن', kw_empty: 'الصق الوصف الوظيفي أولاً.',
    kw_req: 'مطلوبة في الإعلان', kw_pref: 'مفضّلة أو مذكورة', kw_in: 'موجودة في سيرتك', kw_out: 'ناقصة',
    kw_count: (a, b) => `من ${a} مهارة مذكورة في الإعلان، عندك ${b}.`,
    kw_note: 'القاموس محلي ومحدود: لا يلتقط كل كلمة، ولا يحكم على مستواك. غياب كلمة من القائمة لا يعني أنها ليست مهمة.',
    hl_lead: 'اكتب دورك وأقوى مهارتين ونتيجة واحدة رقمية إن أمكن، ونعطيك خمس صيغ جاهزة لعنوان LinkedIn. الصيغ قوالب، لا تخترع شيئاً.',
    hl_role: 'الدور', hl_role_ph: 'مثال: مهندس برمجيات',
    hl_skills: 'مهارتان أو ثلاث', hl_skills_ph: 'مثال: React، TypeScript',
    hl_result: 'نتيجة واحدة', hl_result_ph: 'مثال: خدمة يستخدمها 40 مليون طلب يومياً',
    hl_run: 'اكتب العناوين', hl_copy: 'انسخ', hl_copied: 'تم النسخ',
    hl_need: 'اكتب الدور على الأقل.',
    q_lead: 'أسئلة مقابلات شائعة، مكتوبة هنا بأنفسنا وليست منقولة من أي موقع. ابحث بالكلمة أو بالتصنيف، وكل سؤال معه سطر واحد عن كيف تجيبه.',
    q_search: 'ابحث في الأسئلة', q_count: (n, c) => `${n} سؤالاً في ${c} أقسام`,
    q_hint: 'كيف تجيبه:',
    cv_lead: 'ما يتوقعه أصحاب العمل عادةً في كل سوق: الطول، الصورة، البيانات الشخصية، واللغة. هذه إرشادات عامة للسوق، وليست قاعدة صارمة، وقد تختلف من شركة لأخرى.',
    cv_pick: 'اختر الدولة',
    cv_len: 'الطول المعتاد', cv_photo: 'الصورة', cv_extra: 'بيانات ينتظرونها', cv_lang: 'اللغة', cv_tips: 'نقاط عملية',
    cats: { intro: 'تعريف بنفسك', star: 'أسئلة سلوكية', role: 'خبرة ومهارات', lead: 'إدارة وقيادة', money: 'راتب وعقد', gaps: 'فجوات في السيرة', ask: 'اسأل أنت' },
  },
  en: {
    all: 'All',
    title: 'Free job-seeker tools', brand: 'Jobs', back: 'Back to jobs', to_employers: 'Employer tools',
    h1: 'Free tools, no account',
    intro: 'Four tools that run in your browser and send nothing you paste anywhere: a check of your CV the way tracking software reads it, a job-ad keyword scanner, a LinkedIn headline writer, and an interview question library, plus a guide to CV format by country. Fixed rules, no AI, and the same text always gets the same result.',
    foot_note: 'Nothing you paste here is sent to a server. The page runs fixed rules in your browser and keeps nothing after you close it.',
    t_ats: 'ATS check', t_kw: 'Job keywords', t_hl: 'LinkedIn headline', t_q: 'Interview questions', t_cv: 'CV format',
    ats_lead: 'Paste your CV text and read it the way tracking software does: eight checks, a score out of 100, and the exact fix for each one that fails. Nothing is sent anywhere.',
    ats_cv: 'CV text', ats_cv_ph: 'Paste your CV text here (copy it out of your PDF or Word file)',
    ats_run: 'Check my CV', ats_sample: 'Try a sample',
    ats_score: (n) => `Score: ${n} out of 100`, ats_words: (n) => `${n} words`,
    ats_ok: 'Passes', ats_fix: 'Needs work', ats_empty: 'Paste some text first, even a few lines.',
    ats_note: 'The check measures what tracking software usually measures: contact details, standard section headings, sensible length, bullets, numbers, dates, no first person, and a clear skills list. It does not guarantee any particular system will accept you.',
    chk_email: 'Email and phone in the text', chk_email_h: 'Write your email and number as plain text, not inside an image or table.',
    chk_sections: 'Standard section headings', chk_sections_h: 'Use headings like Experience, Education, Skills, Summary.',
    chk_len: 'Length between 250 and 1000 words', chk_len_h: 'Too short and it is thin; too long and it gets skimmed. One to two pages.',
    chk_bullets: 'Bullets under each role', chk_bullets_h: 'Turn paragraphs into lines starting with - or •, at least three per role.',
    chk_numbers: 'Results with numbers', chk_numbers_h: 'Add at least one number: a percentage, a count, a duration, an amount.',
    chk_dates: 'Dates on your roles', chk_dates_h: 'Give a start and end year for every role (2019 – 2023).',
    chk_pronoun: 'No first person', chk_pronoun_h: 'Drop I, my and "responsible for". Start with the verb: led, cut, built.',
    chk_skills: 'A clear skills list', chk_skills_h: 'Add a skills section with at least five comma-separated skills.',
    kw_lead: 'Paste the job ad and your CV: we pull the skills the ad mentions and show which ones your CV has and which it is missing. Fixed rules, local dictionary.',
    kw_job: 'Job description', kw_job_ph: 'Paste the whole ad',
    kw_cv: 'Your CV text', kw_cv_ph: 'Paste your CV text',
    kw_run: 'Compare', kw_empty: 'Paste the job description first.',
    kw_req: 'Asked for in the ad', kw_pref: 'Preferred or mentioned', kw_in: 'In your CV', kw_out: 'Missing',
    kw_count: (a, b) => `Of ${a} skills the ad mentions, you have ${b}.`,
    kw_note: 'The dictionary is local and limited: it will not catch every word and says nothing about your level. A word missing from the list is not proof it does not matter.',
    hl_lead: 'Give your role, your two strongest skills and one result, and get five ready LinkedIn headlines. These are templates; they invent nothing.',
    hl_role: 'Role', hl_role_ph: 'e.g. Software engineer',
    hl_skills: 'Two or three skills', hl_skills_ph: 'e.g. React, TypeScript',
    hl_result: 'One result', hl_result_ph: 'e.g. a service handling 40M requests a day',
    hl_run: 'Write the headlines', hl_copy: 'Copy', hl_copied: 'Copied',
    hl_need: 'Add a role first.',
    q_lead: 'Common interview questions, written here rather than copied from any site. Search by word or category, and each question carries one line on how to answer it.',
    q_search: 'Search the questions', q_count: (n, c) => `${n} questions in ${c} categories`,
    q_hint: 'How to answer:',
    cv_lead: 'What employers usually expect in each market: length, photo, personal details and language. These are general market guides, not hard rules, and they vary by company.',
    cv_pick: 'Choose a country',
    cv_len: 'Usual length', cv_photo: 'Photo', cv_extra: 'Details they expect', cv_lang: 'Language', cv_tips: 'Practical points',
    cats: { intro: 'About you', star: 'Behavioural', role: 'Skills and experience', lead: 'Management and leadership', money: 'Pay and contract', gaps: 'Gaps and hard questions', ask: 'Questions to ask' },
  },
};

/* ---------------------------------------------------------------- بيانات */
const SKILLS = ['javascript','typescript','react','next.js','node.js','vue','angular','python','django','flask','java','spring','c#','.net','c++','go','rust','php','laravel','ruby','swift','kotlin','flutter','react native','sql','mysql','postgresql','oracle','mongodb','redis','elasticsearch','docker','kubernetes','aws','azure','gcp','terraform','ansible','linux','git','ci/cd','jenkins','github actions','rest api','graphql','microservices','machine learning','deep learning','nlp','computer vision','pytorch','tensorflow','pandas','numpy','excel','power bi','tableau','looker','data analysis','data engineering','etl','airflow','spark','hadoop','figma','sketch','adobe xd','photoshop','illustrator','ui design','ux design','user research','design systems','prototyping','accessibility','seo','google analytics','content marketing','social media','email marketing','copywriting','crm','salesforce','hubspot','account management','business development','negotiation','project management','agile','scrum','kanban','jira','product management','roadmap','stakeholder management','budgeting','forecasting','financial reporting','accounting','audit','tax','payroll','ifrs','recruiting','onboarding','hr policies','customer support','zendesk','call center','operations','logistics','supply chain','procurement','inventory','quality assurance','iso 9001','hse','safety','teaching','curriculum','nursing','patient care','pharmacy','clinical','medical coding','legal research','contracts','compliance','gdpr','cybersecurity','penetration testing','siem','networking','cisco','ccna','helpdesk','it support','arabic','english','french','german','spanish',
  'برمجة','تطوير ويب','قواعد بيانات','تحليل بيانات','تعلم آلي','تصميم واجهات','تجربة المستخدم','تصميم جرافيك','تسويق رقمي','تسويق','مبيعات','إدارة حسابات','تطوير أعمال','تفاوض','إدارة مشاريع','إدارة منتجات','محاسبة','تدقيق','ضرائب','رواتب','موارد بشرية','توظيف','خدمة عملاء','دعم فني','عمليات','لوجستيات','سلسلة توريد','مشتريات','مخزون','ضبط جودة','سلامة','تدريس','مناهج','تمريض','رعاية مرضى','صيدلة','قانون','عقود','امتثال','أمن سيبراني','شبكات','دعم تقني','العربية','الإنجليزية'];

const SKILL_LABEL = { sql:'SQL', aws:'AWS', gcp:'GCP', 'ci/cd':'CI/CD', 'rest api':'REST API', 'power bi':'Power BI', 'iso 9001':'ISO 9001', hse:'HSE', ifrs:'IFRS', 'github actions':'GitHub Actions', 'c#':'C#', '.net':'.NET', 'c++':'C++', 'next.js':'Next.js', 'node.js':'Node.js', 'react native':'React Native', 'ui design':'UI design', 'ux design':'UX design', nlp:'NLP', etl:'ETL', seo:'SEO', crm:'CRM', 'it support':'IT support', gdpr:'GDPR', siem:'SIEM', ccna:'CCNA', php:'PHP', html:'HTML', css:'CSS', 'google analytics':'Google Analytics', 'adobe xd':'Adobe XD' };
const dispSkill = (s) => SKILL_LABEL[s] || (/^[a-z]/.test(s) ? s.charAt(0).toUpperCase() + s.slice(1) : s);

const QUESTIONS = [
  ['intro', 'حدثني عن نفسك.', 'ثلاثون إلى ستين ثانية: من أنت الآن، ماذا تفعل، وأشهر نتيجة لك، ثم لماذا هذه الوظيفة.'],
  ['intro', 'لماذا تريد هذه الوظيفة؟', 'اربط شيئين محددين في الإعلان بشيء فعلته أنت. لا تمدح الشركة بكلام عام.'],
  ['intro', 'ماذا تعرف عن الشركة؟', 'اذكر منتجاً أو سوقاً أو خبراً حديثاً، وسؤالاً واحداً يظهر أنك قرأت.'],
  ['intro', 'لماذا تركت وظيفتك السابقة؟', 'حقيقة قصيرة بلا شكوى: ما كنت تبحث عنه ولم يكن متاحاً، وربطه بهذه الوظيفة.'],
  ['intro', 'ما الذي تبحث عنه في الوظيفة القادمة؟', 'ثلاثة معايير حقيقية: نوع العمل، حجم الفريق، أو مرحلة الشركة.'],
  ['star', 'حدثني عن وقت فشلت فيه.', 'اختر فشلاً حقيقياً وتعلّماً واضحاً. لا تقل «لا أفشل».'],
  ['star', 'وقت اختلفت مع مدير أو زميل.', 'اشرح الموقف بلا لوم، ثم كيف وصلتم لقرار، ثم النتيجة.'],
  ['star', 'وقت ضغط فيه الوقت والتسليم.', 'أظهر ترتيبك للأولويات وما تنازلت عنه، والنتيجة بالتاريخ.'],
  ['star', 'وقت أخذت فيه قراراً بلا معلومات كافية.', 'ما عرفته، وما افترضته، وكيف راجعت القرار بعدها.'],
  ['star', 'أصعب ملاحظة نقدية وصلتك.', 'اذكرها كما قيلت، وما فعلته بعدها، وما تغيّر فعلاً.'],
  ['star', 'وقت أخطأت وأنت تعرف ذلك.', 'أعلنت الخطأ، أصلحته، ومنعت تكراره. الصدق هنا أهم من القصة.'],
  ['star', 'وقت قُدت فيه تغييراً بلا سلطة رسمية.', 'كيف أقنعت الناس، ومن عارضك، وكيف تعاملت معه.'],
  ['star', 'وقت عملت تحت ضغط عميل غاضب.', 'ما قاله العميل، وما فعلته في أول عشر دقائق، والنتيجة.'],
  ['star', 'إنجاز تفتخر به.', 'اختر واحداً له رقم، واذكر دورك أنت لا دور الفريق كله.'],
  ['star', 'وقت تعلمت مهارة بسرعة لحاجة عمل.', 'كيف تعلمتها، وكم أخذت، وأين استخدمتها.'],
  ['role', 'ما أقوى مهارة عندك في هذا المجال؟', 'مهارة واحدة مع دليل: مشروع، رقم، أو شهادة، ثم مثال من العمل.'],
  ['role', 'أخبرني بمشروع تعتبره الأهم.', 'المشكلة، قرارك أنت، النتيجة بالرقم، وما كنت ستفعله مختلفاً.'],
  ['role', 'كيف تحل مشكلة لم تواجهها من قبل؟', 'اشرح خطواتك: أسأل، أبحث، أجرّب صغيراً، أقيس، ثم أوسّع.'],
  ['role', 'ما أضعف جانب فيك مهنياً؟', 'ضعف حقيقي مع خطة تحسين جارية، لا «أعمل كثيراً».'],
  ['role', 'كيف ترتّب أولوياتك حين يتساوى كل شيء؟', 'بمعيار واضح: أثر على العميل، أو موعد لا يتزحزح، أو تكلفة التأخير.'],
  ['role', 'كيف تتابع عملك وجودته؟', 'قواعد أو مراجعات تستخدمها فعلاً، وكيف تقيس الجودة.'],
  ['role', 'كيف تتعامل مع ملاحظات على شغلك؟', 'تسمع كاملاً، تسأل عن المثال، تعدّل، وتعود لتؤكد.'],
  ['role', 'ما الأدوات التي تجيدها في مجالك؟', 'ثلاث إلى خمس أدوات تستخدمها أسبوعياً، مع مثال استخدام.'],
  ['lead', 'كيف تدير فريقاً مختلف المهارات؟', 'كيف توزّع العمل، وكيف تتابع، وكيف تتعامل مع المقصّر.'],
  ['lead', 'كيف تتعامل مع موظف ضعيف الأداء؟', 'تحديد الفجوة، خطة واضحة بمواعيد، متابعة، ثم قرار.'],
  ['lead', 'كيف توازن بين تسليم سريع وجودة؟', 'ما تثبّته دائماً، وما تقبله مؤقتاً، وكيف تُبلغ صاحب القرار.'],
  ['lead', 'كيف تُقنع من هو أعلى منك بقرار مختلف؟', 'بيانات، خيارات، وتكلفة كل خيار، وطلب تجربة صغيرة.'],
  ['lead', 'كيف تبني فريقاً جديداً؟', 'أول ثلاثين يوماً: من يقابل من، وما يُقاس، وما يُترك.'],
  ['lead', 'كيف تتعامل مع خلاف بين شخصين في فريقك؟', 'تسمع منفرداً، تحدد المشكلة الحقيقية، وتتفق على سلوك قابل للقياس.'],
  ['money', 'ما توقعاتك للراتب؟', 'نطاق مبني على سوقك ومستواك، مع استعداد للتفاوض على الحزمة كاملة.'],
  ['money', 'هل عندك عروض أخرى؟', 'صادق وبلا مبالغة. إن لم يكن، قل إنك تبحث بجدية وتقارن.'],
  ['money', 'متى تقدر تبدأ؟', 'مدة إشعارك الحقيقية، وأي التزامات تحتاج ترتيبها.'],
  ['money', 'هل تقبل العمل عن بُعد أو الانتقال؟', 'جواب واضح مع حدودك: أيام الحضور، أو مدى الانتقال.'],
  ['money', 'كيف تتعامل مع ضغط ساعات طويلة؟', 'ما تقبله في مواسم الذروة، وما لا يمكن أن يستمر. بصراحة.'],
  ['gaps', 'ما هذه الفجوة في سيرتك؟', 'اذكر السبب بجملة، وما فعلته خلالها، وكيف عدت.'],
  ['gaps', 'لماذا تغيّرت وظائفك كثيراً؟', 'اربط كل انتقال بخطوة تعلّم أو مسؤولية أكبر، لا بالهروب.'],
  ['gaps', 'لماذا لم تكمل دراستك أو شهادتك؟', 'جواب مباشر، وما يعوّضه من خبرة أو شهادات عملية.'],
  ['gaps', 'هل تقبل راتباً أقل من المتوقع؟', 'لا تفاوض قبل معرفة النطاق. اسأل عن النطاق أولاً، ثم قرّر.'],
  ['gaps', 'هل عندك ما يمنعك من السفر أو الانتقال؟', 'اذكر القيود العملية بصراحة: تأشيرة، إشعار، التزام عائلي.'],
  ['ask', 'ما شكل النجاح في هذه الوظيفة بعد ستة أشهر؟', 'سؤال يكشف التوقعات الحقيقية.'],
  ['ask', 'كيف يُقاس أداء الفريق؟', 'سؤال يكشف إن كان هناك قياس أصلاً.'],
  ['ask', 'من سأعمل معه مباشرة، وكيف يعمل؟', 'سؤال يكشف أسلوب الإدارة قبل القبول.'],
  ['ask', 'ما أكبر مشكلة تواجه الفريق الآن؟', 'سؤال صريح، والجواب يقول الكثير.'],
  ['ask', 'كيف تبدو عملية التقديم والخطوات القادمة؟', 'سؤال ينهي المقابلة بوضوح.'],
  ['ask', 'هل هناك مجال للتطور أو التدريب؟', 'اسأل عن مثال حقيقي حدث لشخص في الفريق.'],
];

const COUNTRIES = [
  { cc: 'AE', name: { ar: 'الإمارات', en: 'UAE' }, len: { ar: 'صفحتان عادةً', en: 'Usually two pages' },
    photo: { ar: 'شائعة، واختيارية', en: 'Common, optional' },
    extra: { ar: 'الجنسية، حالة التأشيرة، مدة الإشعار، المدينة الحالية', en: 'Nationality, visa status, notice period, current city' },
    lang: { ar: 'الإنجليزية أساساً؛ العربية ميزة في الوظائف الحكومية', en: 'English first; Arabic helps for government roles' },
    tips: { ar: ['ضع حالة التأشيرة ومدة الإشعار في أعلى الصفحة الأولى.', 'اذكر الدرجة العلمية وسنة التخرج بوضوح.', 'الخطاب القصير مقبول، ولا تحتاج صورة دائماً.'], en: ['Put visa status and notice period near the top of page one.', 'State your degree and graduation year clearly.', 'A short letter is fine, and a photo is not always needed.'] } },
  { cc: 'SA', name: { ar: 'السعودية', en: 'Saudi Arabia' }, len: { ar: 'صفحة إلى صفحتين', en: 'One to two pages' },
    photo: { ar: 'شائعة في القطاع الخاص', en: 'Common in the private sector' },
    extra: { ar: 'الجنسية، الحالة النظامية (نقل كفالة)، مدة الإشعار', en: 'Nationality, transferable sponsorship status, notice period' },
    lang: { ar: 'العربية أولاً في كثير من الشركات، والإنجليزية في الشركات الكبرى', en: 'Arabic first in many firms, English in larger ones' },
    tips: { ar: ['اذكر وضع الإقامة ونقل الكفالة بوضوح.', 'أضف المشاريع المحلية أو العملاء في السعودية.', 'الشهادات المهنية السعودية أو المعتمدة تُذكر بالاسم.'], en: ['State your iqama and transfer status plainly.', 'Add local projects or clients in Saudi Arabia.', 'Name any locally recognised certifications.'] } },
  { cc: 'QA', name: { ar: 'قطر', en: 'Qatar' }, len: { ar: 'صفحة إلى صفحتين', en: 'One to two pages' },
    photo: { ar: 'شائعة', en: 'Common' },
    extra: { ar: 'الجنسية، حالة الإقامة، مدة الإشعار، الحالة الاجتماعية إن طُلبت', en: 'Nationality, residency status, notice period, marital status if asked' },
    lang: { ar: 'الإنجليزية في القطاع الخاص، العربية في الحكومي', en: 'English in the private sector, Arabic in government' },
    tips: { ar: ['المؤهلات والشهادات في قسم واضح.', 'اذكر أي خبرة في الخليج بأسماء الشركات.', 'لا تبالغ في الطول: صفحتان تكفيان لعشر سنوات.'], en: ['Keep qualifications in a clear section.', 'Name your Gulf employers explicitly.', 'Do not pad: two pages covers ten years.'] } },
  { cc: 'KW', name: { ar: 'الكويت', en: 'Kuwait' }, len: { ar: 'صفحة إلى صفحتين', en: 'One to two pages' },
    photo: { ar: 'شائعة', en: 'Common' },
    extra: { ar: 'الجنسية، حالة الإقامة، مدة الإشعار، رخصة القيادة إن كانت مطلوبة', en: 'Nationality, residency status, notice period, driving licence if relevant' },
    lang: { ar: 'العربية والإنجليزية معاً مقبولان', en: 'Arabic and English both accepted' },
    tips: { ar: ['اذكر سنوات الخبرة الإجمالية في أول سطر.', 'أضف أسماء الجهات التي عملت معها.', 'الشهادات المعادلة تُذكر إن وُجدت.'], en: ['State total years of experience in the first line.', 'Name the organisations you worked with.', 'Mention equivalency of degrees if you have it.'] } },
  { cc: 'EG', name: { ar: 'مصر', en: 'Egypt' }, len: { ar: 'صفحة إلى صفحتين', en: 'One to two pages' },
    photo: { ar: 'اختيارية، وتقلّ في الشركات الدولية', en: 'Optional, less common at international firms' },
    extra: { ar: 'الموقف من التجنيد للذكور، المدينة، وسنة التخرج', en: 'Military service status for men, city, graduation year' },
    lang: { ar: 'العربية في الشركات المحلية، والإنجليزية في الدولية', en: 'Arabic locally, English at international firms' },
    tips: { ar: ['اذكر الموقف من التجنيد إن كان مطلوباً في الإعلان.', 'أضف الدورات والشهادات المحلية بأسمائها.', 'اكتب المسمى الوظيفي كما هو معروف في السوق، لا ترجمة حرفية.'], en: ['State military service status when the ad asks.', 'Name local courses and certificates as they are called.', 'Use the job title the market uses, not a literal translation.'] } },
  { cc: 'JO', name: { ar: 'الأردن', en: 'Jordan' }, len: { ar: 'صفحة إلى صفحتين', en: 'One to two pages' },
    photo: { ar: 'اختيارية', en: 'Optional' },
    extra: { ar: 'المدينة، سنة التخرج، اللغات', en: 'City, graduation year, languages' },
    lang: { ar: 'العربية محلياً، والإنجليزية في الشركات والمنظمات الدولية', en: 'Arabic locally, English at international firms and NGOs' },
    tips: { ar: ['اذكر خبرة العمل مع المنظمات الدولية إن وُجدت.', 'أضف اللغات بمستوى واضح.', 'المشاريع الجامعية تُفيد في أول وظيفة فقط.'], en: ['Name any work with international organisations.', 'Give your language levels plainly.', 'University projects only help for a first job.'] } },
  { cc: 'GB', name: { ar: 'المملكة المتحدة', en: 'UK' }, len: { ar: 'صفحتان', en: 'Two pages' },
    photo: { ar: 'غير معتادة، وتُستبعد غالباً', en: 'Unusual and often discouraged' },
    extra: { ar: 'لا تاريخ ميلاد ولا حالة اجتماعية؛ حق العمل إن سُئلت', en: 'No date of birth or marital status; right to work if asked' },
    lang: { ar: 'الإنجليزية', en: 'English' },
    tips: { ar: ['لا صورة ولا بيانات شخصية غير لازمة.', 'اذكر حق العمل أو التأشيرة في سطر واحد.', 'الملخص قصير والنتائج بأرقام أهم من المهام.'], en: ['No photo and no personal details you do not need.', 'One line on right to work or visa status.', 'Short summary, and numbers beat duties.'] } },
  { cc: 'IN', name: { ar: 'الهند', en: 'India' }, len: { ar: 'صفحتان إلى ثلاث', en: 'Two to three pages' },
    photo: { ar: 'شائعة في بعض القطاعات', en: 'Common in some sectors' },
    extra: { ar: 'سنوات الخبرة الإجمالية، المدينة الحالية، مدة الإشعار', en: 'Total years of experience, current city, notice period' },
    lang: { ar: 'الإنجليزية', en: 'English' },
    tips: { ar: ['اذكر سنوات الخبرة في أعلى السيرة.', 'أضف المشاريع التقنية أو العملاء بأسمائهم.', 'التفاصيل في المهارات أهم من الطول.'], en: ['Put total experience at the top.', 'Name technical projects or clients.', 'Depth in skills matters more than length.'] } },
];

/* ---------------------------------------------------------------- أدوات */
const words = (s) => (s.trim() ? s.trim().split(/\s+/).length : 0);
const has = (re, s) => re.test(s);

const CHECKS = [
  { id: 'email', test: (s) => has(/[\w.+-]+@[\w-]+\.[\w.]+/, s) && has(/(\+?\d[\d\s().-]{7,})/, s) },
  { id: 'sections', test: (s) => {
      const t = s.toLowerCase();
      const hits = ['experience','education','skills','summary','profile','الخبرة','الخبرات','التعليم','المهارات','الملخص','نبذة','الشهادات']
        .filter((k) => t.includes(k));
      return new Set(hits).size >= 3;
    } },
  { id: 'len', test: (s) => { const n = words(s); return n >= 250 && n <= 1000; } },
  { id: 'bullets', test: (s) => (s.match(/^[\s]*[-•–*]\s+/gm) || []).length >= 3 },
  { id: 'numbers', test: (s) => (s.match(/\d+\s*(%|percent|k\b|m\b|million|ألف|مليون|٪)|%\s*\d/gim) || []).length >= 1 || (s.match(/\b\d{2,}\b/g) || []).length >= 3 },
  { id: 'dates', test: (s) => (s.match(/(19|20)\d{2}/g) || []).length >= 2 },
  { id: 'pronoun', test: (s) => !has(/\b(I|my|me)\b/i, s) && !has(/(^|\s)أنا(\s|$)/, s) && !has(/قمت بـ/, s) },
  { id: 'skills', test: (s) => {
      const t = s.toLowerCase();
      const idx = Math.max(t.indexOf('skills'), t.indexOf('المهارات'));
      if (idx < 0) return false;
      const chunk = t.slice(idx, idx + 400);
      return chunk.split(/[,،\n]/).filter((x) => x.trim().length > 1).length >= 5;
    } },
];

const SAMPLE_AR = `سارة محمد
مهندسة برمجيات — القاهرة
sara@example.com | +20 100 000 0000

الملخص
مهندسة برمجيات بخبرة خمس سنوات في بناء تطبيقات ويب.

الخبرة العملية
شركة أ — مهندسة برمجيات (2021 - الآن)
- بنيت خدمة دفع تخدم 120 ألف مستخدم شهرياً.
- قلّلت زمن تحميل الصفحة 35% بعد إعادة كتابة الواجهة.
- قدت فريقاً من ثلاثة مطورين في مشروع الترحيل.

شركة ب — مطورة (2019 - 2021)
- أضفت لوحة تحكم للتقارير يستخدمها 40 عميلاً.
- كتبت اختبارات آلية خفّضت الأخطاء 20%.

المهارات
JavaScript، TypeScript، React، Node.js، SQL، Git

التعليم
بكالوريوس هندسة حاسبات، جامعة القاهرة، 2019`;

const SAMPLE_EN = `Sara Mohamed
Software engineer — Cairo
sara@example.com | +20 100 000 0000

Summary
Software engineer with five years building web applications.

Experience
Company A — Software engineer (2021 - present)
- Built a payments service used by 120,000 monthly users.
- Cut page load time 35% after rewriting the front end.
- Led three developers through a migration.

Company B — Developer (2019 - 2021)
- Added a reporting dashboard used by 40 clients.
- Wrote automated tests that cut defects 20%.

Skills
JavaScript, TypeScript, React, Node.js, SQL, Git

Education
BSc Computer Engineering, Cairo University, 2019`;

/* ---------------------------------------------------------------- رسم */
let TAB = 'ats';

function tabsBar() {
  const host = el('tool-tabs');
  host.textContent = '';
  const items = [['ats', tr('t_ats')], ['kw', tr('t_kw')], ['hl', tr('t_hl')], ['q', tr('t_q')], ['cv', tr('t_cv')]];
  for (const [k, label] of items) {
    const b = h('button', 'tab' + (k === TAB ? ' selected' : ''), label);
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
  if (TAB === 'ats') host.appendChild(atsPanel());
  else if (TAB === 'kw') host.appendChild(kwPanel());
  else if (TAB === 'hl') host.appendChild(hlPanel());
  else if (TAB === 'q') host.appendChild(qPanel());
  else host.appendChild(cvPanel());
}

function atsPanel() {
  const wrap = h('div');
  wrap.appendChild(h('p', 'lead', tr('ats_lead')));
  const card = h('div', 'auth-card');
  const f = h('label', 'field'); f.appendChild(h('span', '', tr('ats_cv')));
  const ta = h('textarea'); ta.rows = 12; ta.placeholder = tr('ats_cv_ph');
  f.appendChild(ta); card.appendChild(f);
  const row = h('div', 'actions');
  const run = h('button', 'btn accent', tr('ats_run')); run.type = 'button';
  const sample = h('button', 'btn ghost', tr('ats_sample')); sample.type = 'button';
  row.append(run, sample); card.appendChild(row);
  const out = h('div'); card.appendChild(out);
  sample.addEventListener('click', () => { ta.value = LANG === 'en' ? SAMPLE_EN : SAMPLE_AR; run.click(); });
  run.addEventListener('click', () => {
    out.textContent = '';
    const text = ta.value;
    if (!text.trim()) { out.appendChild(h('p', 'msg err', tr('ats_empty'))); return; }
    const results = CHECKS.map((c) => ({ id: c.id, ok: !!c.test(text) }));
    const passed = results.filter((r) => r.ok).length;
    const score = Math.round((passed / results.length) * 100);
    const head = h('div', 'ats-head');
    head.appendChild(h('p', 'count', tr('ats_score', score)));
    head.appendChild(h('p', 'note', tr('ats_words', words(text))));
    out.appendChild(head);
    const bar = h('div', 'ats-bar'); const fill = h('div', 'ats-fill'); fill.style.width = score + '%';
    bar.appendChild(fill); out.appendChild(bar);
    const ul = h('ul', 'ats-list');
    for (const r of results) {
      const li = h('li', r.ok ? 'ok' : 'bad');
      li.appendChild(h('strong', '', (r.ok ? '✓ ' : '✗ ') + tr('chk_' + r.id)));
      if (!r.ok) {
        li.appendChild(h('span', '', tr('chk_' + r.id + '_h')));
      }
      ul.appendChild(li);
    }
    out.appendChild(ul);
    out.appendChild(h('p', 'note', tr('ats_note')));
  });
  wrap.appendChild(card);
  return wrap;
}

function kwPanel() {
  const wrap = h('div');
  wrap.appendChild(h('p', 'lead', tr('kw_lead')));
  const card = h('div', 'auth-card');
  const g = h('div', 'grid2');
  const mk = (label, ph) => {
    const f = h('label', 'field'); f.appendChild(h('span', '', label));
    const ta = h('textarea'); ta.rows = 9; ta.placeholder = ph; f.appendChild(ta); return { f, ta };
  };
  const job = mk(tr('kw_job'), tr('kw_job_ph'));
  const cv = mk(tr('kw_cv'), tr('kw_cv_ph'));
  g.append(job.f, cv.f); card.appendChild(g);
  const run = h('button', 'btn accent', tr('kw_run')); run.type = 'button'; card.appendChild(run);
  const out = h('div'); card.appendChild(out);
  run.addEventListener('click', () => {
    out.textContent = '';
    const jt = job.ta.value.trim();
    if (!jt) { out.appendChild(h('p', 'msg err', tr('kw_empty'))); return; }
    const ct = cv.ta.value.toLowerCase();
    const lower = jt.toLowerCase();
    const segs = lower.split(/\n+/);
    const required = new Set(); const preferred = new Set();
    for (const seg of segs) {
      const isReq = /required|must have|minimum|ضروري|مطلوب|أساسي|شروط|يشترط/.test(seg);
      const isPref = /preferred|nice to have|plus|bonus|يفضل|ميزة|مستحسن|advantage/.test(seg);
      for (const sk of SKILLS) {
        if (!seg.includes(sk)) continue;
        if (isReq) required.add(sk); else if (isPref) preferred.add(sk);
      }
    }
    const mentioned = new Set();
    for (const sk of SKILLS) if (lower.includes(sk)) mentioned.add(sk);
    const all = [...new Set([...required, ...preferred, ...mentioned])];
    if (!all.length) { out.appendChild(h('p', 'msg', tr('kw_note'))); return; }
    const inCv = all.filter((s) => ct.includes(s));
    const outCv = all.filter((s) => !ct.includes(s));
    out.appendChild(h('p', 'count', tr('kw_count', all.length, inCv.length)));
    const block = (title, list, cls) => {
      if (!list.length) return;
      const sec = h('div', 'kw-block');
      sec.appendChild(h('p', 'block-label', title));
      const chips = h('div', 'chips');
      for (const s of list) {
        const b = h('span', 'btn chip ' + cls, (required.has(s) ? '★ ' : '') + dispSkill(s));
        chips.appendChild(b);
      }
      sec.appendChild(chips);
      out.appendChild(sec);
    };
    block(tr('kw_in'), inCv, 'good');
    block(tr('kw_out'), outCv, 'miss');
    out.appendChild(h('p', 'note', tr('kw_note')));
  });
  wrap.appendChild(card);
  return wrap;
}

function hlPanel() {
  const wrap = h('div');
  wrap.appendChild(h('p', 'lead', tr('hl_lead')));
  const card = h('div', 'auth-card');
  const mk = (label, ph) => {
    const f = h('label', 'field'); f.appendChild(h('span', '', label));
    const i = h('input'); i.type = 'text'; i.placeholder = ph; f.appendChild(i); return { f, i };
  };
  const role = mk(tr('hl_role'), tr('hl_role_ph'));
  const sk = mk(tr('hl_skills'), tr('hl_skills_ph'));
  const res = mk(tr('hl_result'), tr('hl_result_ph'));
  card.append(role.f, sk.f, res.f);
  const run = h('button', 'btn accent', tr('hl_run')); run.type = 'button'; card.appendChild(run);
  const out = h('div'); card.appendChild(out);
  run.addEventListener('click', () => {
    out.textContent = '';
    const r = role.i.value.trim();
    if (!r) { out.appendChild(h('p', 'msg err', tr('hl_need'))); return; }
    const parts = sk.i.value.split(/[,،]/).map((x) => x.trim()).filter(Boolean);
    const s1 = parts[0] || ''; const s2 = parts[1] || ''; const result = res.i.value.trim();
    const list = [];
    if (s1 && s2) list.push(`${r} · ${s1} · ${s2}`);
    if (result) list.push(`${result} · ${r}`);
    if (s1 && s2 && result) list.push(`${r} | ${s1} & ${s2} — ${result}`);
    if (s1) list.push(`${r} focused on ${s1}${s2 ? ' and ' + s2 : ''}`);
    list.push(`${s1 || r}${s2 ? ' · ' + s2 : ''} · ${r}`);
    const seen = new Set();
    for (const text of list) {
      if (seen.has(text)) continue; seen.add(text);
      const row = h('div', 'hl-row');
      row.appendChild(h('p', 'hl-text', text));
      const b = h('button', 'btn line', tr('hl_copy')); b.type = 'button';
      b.addEventListener('click', async () => {
        try { await navigator.clipboard.writeText(text); b.textContent = tr('hl_copied'); setTimeout(() => { b.textContent = tr('hl_copy'); }, 1600); }
        catch { b.textContent = tr('hl_copy'); }
      });
      row.appendChild(b);
      out.appendChild(row);
    }
  });
  wrap.appendChild(card);
  return wrap;
}

function qPanel() {
  const wrap = h('div');
  wrap.appendChild(h('p', 'lead', tr('q_lead')));
  const cats = [...new Set(QUESTIONS.map((q) => q[0]))];
  wrap.appendChild(h('p', 'count', tr('q_count', QUESTIONS.length, cats.length)));
  const f = h('label', 'search'); f.appendChild(h('span', '', tr('q_search')));
  const q = h('input'); q.type = 'search'; f.appendChild(q); wrap.appendChild(f);
  const chips = h('div', 'chips'); wrap.appendChild(chips);
  const list = h('div', 'q-list'); wrap.appendChild(list);
  let cat = 'all';
  const drawChips = () => {
    chips.textContent = '';
    const items = [['all', tr('all') || 'الكل'], ...cats.map((c) => [c, tr('cats')[c] || c])];
    for (const [k, label] of items) {
      const b = h('button', 'btn chip' + (cat === k ? ' selected' : ''), label);
      b.type = 'button';
      b.addEventListener('click', () => { cat = k; drawChips(); drawList(); });
      chips.appendChild(b);
    }
  };
  const drawList = () => {
    list.textContent = '';
    const needle = q.value.trim().toLowerCase();
    const items = QUESTIONS.filter(([c, text, hint]) => (cat === 'all' || c === cat) && (!needle || text.toLowerCase().includes(needle) || hint.toLowerCase().includes(needle)));
    for (const [c, text, hint] of items) {
      const card = h('div', 'q-item');
      card.appendChild(h('p', 'q-cat', tr('cats')[c] || c));
      card.appendChild(h('h3', '', text));
      card.appendChild(h('p', 'note', tr('q_hint') + ' ' + hint));
      list.appendChild(card);
    }
    if (!items.length) list.appendChild(h('p', 'count', '—'));
  };
  q.addEventListener('input', drawList);
  drawChips(); drawList();
  return wrap;
}

function cvPanel() {
  const wrap = h('div');
  wrap.appendChild(h('p', 'lead', tr('cv_lead')));
  const chips = h('div', 'chips'); wrap.appendChild(chips);
  const body = h('div'); wrap.appendChild(body);
  let pick = 'AE';
  const draw = () => {
    chips.textContent = '';
    for (const c of COUNTRIES) {
      const b = h('button', 'btn chip' + (pick === c.cc ? ' selected' : ''), c.name[LANG] || c.name.ar);
      b.type = 'button';
      b.addEventListener('click', () => { pick = c.cc; draw(); });
      chips.appendChild(b);
    }
    body.textContent = '';
    const c = COUNTRIES.find((x) => x.cc === pick);
    const card = h('div', 'auth-card');
    card.appendChild(h('h2', '', c.name[LANG] || c.name.ar));
    const dl = h('dl', 'fields');
    const row = (k, v) => { const d = h('div'); d.appendChild(h('dt', '', k)); d.appendChild(h('dd', '', v)); dl.appendChild(d); };
    row(tr('cv_len'), c.len[LANG] || c.len.ar);
    row(tr('cv_photo'), c.photo[LANG] || c.photo.ar);
    row(tr('cv_extra'), c.extra[LANG] || c.extra.ar);
    row(tr('cv_lang'), c.lang[LANG] || c.lang.ar);
    card.appendChild(dl);
    card.appendChild(h('p', 'block-label', tr('cv_tips')));
    const ul = h('ul', 'tips');
    for (const t of (c.tips[LANG] || c.tips.ar)) ul.appendChild(h('li', '', t));
    card.appendChild(ul);
    body.appendChild(card);
  };
  draw();
  return wrap;
}

/* ---------------------------------------------------------------- تشغيل */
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
render();
/* أدوات مجانية للباحثين عن شغل: فحص ATS، ماسح كلمات الوظيفة، مولّد عنوان LinkedIn،
   مكتبة أسئلة المقابلة، وتنسيق السيرة حسب الدولة.
   كل شيء بقواعد ثابتة داخل المتصفح: لا يُرسل أي نص إلى خادم، ولا يُحفظ بعد إغلاق الصفحة. */
const LANG_KEY = 'jobs:lang:v1';
let LANG = 'ar';
try { const v = localStorage.getItem(LANG_KEY); if (v === 'en' || v === 'ar') LANG = v; } catch { /* التخزين غير متاح */ }
const tr = (k, ...a) => { const v = (T[LANG] || T.ar)[k]; return typeof v === 'function' ? v(...a) : (v == null ? k : v); };
const el = (id) => document.getElementById(id);
const h = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };

const T = {
  ar: {
    all: 'الكل',
    title: 'أدوات مجانية للباحثين عن شغل', brand: 'وظائف', back: 'رجوع للوظائف',
    h1: 'أدوات مجانية، بلا حساب',
    intro: 'أربع أدوات تعمل في متصفحك ولا تُرسل ما تلصقه إلى أي مكان: فحص سيرتك كما يقرأها نظام التتبع، وماسح كلمات الوظيفة، ومولّد عنوان LinkedIn، ومكتبة أسئلة المقابلة، مع دليل تنسيق السيرة حسب الدولة. القواعد ثابتة، لا ذكاء اصطناعي، والنص نفسه يعطي النتيجة نفسها كل مرة.',
    foot_note: 'لا شيء مما تلصقه هنا يُرسل إلى خادم. الصفحة تعمل بقواعد ثابتة في المتصفح، ولا تحفظ شيئاً بعد إغلاقها.',
    t_ats: 'فحص ATS', t_kw: 'كلمات الوظيفة', t_hl: 'عنوان LinkedIn', t_q: 'أسئلة المقابلة', t_cv: 'تنسيق السيرة',
    ats_lead: 'الصق نص سيرتك، ويُقرأ كما يقرأه نظام التتبع: ثمانية فحوص ودرجة من 100، وكل فحص ناقص معه ما تفعله بالضبط. لا يُرسل النص إلى أي مكان.',
    ats_cv: 'نص السيرة', ats_cv_ph: 'الصق نص سيرتك هنا (من ملف PDF أو Word بالنسخ واللصق)',
    ats_run: 'افحص السيرة', ats_sample: 'جرّب مثالاً',
    ats_score: (n) => `الدرجة: ${n} من 100`, ats_words: (n) => `${n} كلمة`,
    ats_ok: 'سليم', ats_fix: 'يحتاج تعديلاً', ats_empty: 'الصق نصاً أولاً، ولو بضعة أسطر.',
    ats_note: 'الفحص يقيس ما تقيسه أنظمة التتبع عادةً: بيانات تواصل، عناوين أقسام معروفة، طول مناسب، نقاط، أرقام، تواريخ، بلا ضمير أول، وقائمة مهارات. لا يضمن قبولاً في أي نظام بعينه.',
    chk_email: 'بريد إلكتروني ورقم هاتف داخل النص', chk_email_h: 'اكتب بريدك ورقمك بصيغة نصية عادية، لا داخل صورة أو جدول.',
    chk_sections: 'عناوين أقسام قياسية', chk_sections_h: 'استخدم عناوين مثل: الخبرة العملية، التعليم، المهارات، الملخص (أو Experience / Education / Skills).',
    chk_len: 'الطول بين 250 و1000 كلمة', chk_len_h: 'السيرة القصيرة جداً لا تُقرأ، والطويلة تُختصر. صفحة إلى صفحتين.',
    chk_bullets: 'نقاط تحت كل وظيفة', chk_bullets_h: 'حوّل الفقرات إلى نقاط تبدأ بـ - أو •، ثلاث نقاط على الأقل لكل وظيفة.',
    chk_numbers: 'نتائج بأرقام', chk_numbers_h: 'أضف رقماً واحداً على الأقل: نسبة، عدد، مدة، مبلغ.',
    chk_dates: 'تواريخ على الوظائف', chk_dates_h: 'اكتب سنة البداية والنهاية لكل وظيفة (2019 – 2023).',
    chk_pronoun: 'بلا ضمير المتكلم', chk_pronoun_h: 'احذف «أنا» و«قمت بـ» و I و my. ابدأ بالفعل: «أدرت»، «قلّلت».',
    chk_skills: 'قائمة مهارات واضحة', chk_skills_h: 'أضف قسماً للمهارات بخمس مهارات على الأقل مفصولة بفواصل.',
    kw_lead: 'الصق الوصف الوظيفي وسيرتك: نستخرج المهارات المذكورة في الإعلان، ونقول أيها موجود في سيرتك وأيها ناقص. القواعد ثابتة والقاموس محلي.',
    kw_job: 'الوصف الوظيفي', kw_job_ph: 'الصق الإعلان كاملاً',
    kw_cv: 'نص سيرتك', kw_cv_ph: 'الصق نص سيرتك',
    kw_run: 'قارن', kw_empty: 'الصق الوصف الوظيفي أولاً.',
    kw_req: 'مطلوبة في الإعلان', kw_pref: 'مفضّلة أو مذكورة', kw_in: 'موجودة في سيرتك', kw_out: 'ناقصة',
    kw_count: (a, b) => `من ${a} مهارة مذكورة في الإعلان، عندك ${b}.`,
    kw_note: 'القاموس محلي ومحدود: لا يلتقط كل كلمة، ولا يحكم على مستواك. غياب كلمة من القائمة لا يعني أنها ليست مهمة.',
    hl_lead: 'اكتب دورك وأقوى مهارتين ونتيجة واحدة رقمية إن أمكن، ونعطيك خمس صيغ جاهزة لعنوان LinkedIn. الصيغ قوالب، لا تخترع شيئاً.',
    hl_role: 'الدور', hl_role_ph: 'مثال: مهندس برمجيات',
    hl_skills: 'مهارتان أو ثلاث', hl_skills_ph: 'مثال: React، TypeScript',
    hl_result: 'نتيجة واحدة', hl_result_ph: 'مثال: خدمة يستخدمها 40 مليون طلب يومياً',
    hl_run: 'اكتب العناوين', hl_copy: 'انسخ', hl_copied: 'تم النسخ',
    hl_need: 'اكتب الدور على الأقل.',
    q_lead: 'أسئلة مقابلات شائعة، مكتوبة هنا بأنفسنا وليست منقولة من أي موقع. ابحث بالكلمة أو بالتصنيف، وكل سؤال معه سطر واحد عن كيف تجيبه.',
    q_search: 'ابحث في الأسئلة', q_count: (n, c) => `${n} سؤالاً في ${c} أقسام`,
    q_hint: 'كيف تجيبه:',
    cv_lead: 'ما يتوقعه أصحاب العمل عادةً في كل سوق: الطول، الصورة، البيانات الشخصية، واللغة. هذه إرشادات عامة للسوق، وليست قاعدة صارمة، وقد تختلف من شركة لأخرى.',
    cv_pick: 'اختر الدولة',
    cv_len: 'الطول المعتاد', cv_photo: 'الصورة', cv_extra: 'بيانات ينتظرونها', cv_lang: 'اللغة', cv_tips: 'نقاط عملية',
    cats: { intro: 'تعريف بنفسك', star: 'أسئلة سلوكية', role: 'خبرة ومهارات', lead: 'إدارة وقيادة', money: 'راتب وعقد', gaps: 'فجوات في السيرة', ask: 'اسأل أنت' },
  },
  en: {
    all: 'All',
    title: 'Free job-seeker tools', brand: 'Jobs', back: 'Back to jobs',
    h1: 'Free tools, no account',
    intro: 'Four tools that run in your browser and send nothing you paste anywhere: a check of your CV the way tracking software reads it, a job-ad keyword scanner, a LinkedIn headline writer, and an interview question library, plus a guide to CV format by country. Fixed rules, no AI, and the same text always gets the same result.',
    foot_note: 'Nothing you paste here is sent to a server. The page runs fixed rules in your browser and keeps nothing after you close it.',
    t_ats: 'ATS check', t_kw: 'Job keywords', t_hl: 'LinkedIn headline', t_q: 'Interview questions', t_cv: 'CV format',
    ats_lead: 'Paste your CV text and read it the way tracking software does: eight checks, a score out of 100, and the exact fix for each one that fails. Nothing is sent anywhere.',
    ats_cv: 'CV text', ats_cv_ph: 'Paste your CV text here (copy it out of your PDF or Word file)',
    ats_run: 'Check my CV', ats_sample: 'Try a sample',
    ats_score: (n) => `Score: ${n} out of 100`, ats_words: (n) => `${n} words`,
    ats_ok: 'Passes', ats_fix: 'Needs work', ats_empty: 'Paste some text first, even a few lines.',
    ats_note: 'The check measures what tracking software usually measures: contact details, standard section headings, sensible length, bullets, numbers, dates, no first person, and a clear skills list. It does not guarantee any particular system will accept you.',
    chk_email: 'Email and phone in the text', chk_email_h: 'Write your email and number as plain text, not inside an image or table.',
    chk_sections: 'Standard section headings', chk_sections_h: 'Use headings like Experience, Education, Skills, Summary.',
    chk_len: 'Length between 250 and 1000 words', chk_len_h: 'Too short and it is thin; too long and it gets skimmed. One to two pages.',
    chk_bullets: 'Bullets under each role', chk_bullets_h: 'Turn paragraphs into lines starting with - or •, at least three per role.',
    chk_numbers: 'Results with numbers', chk_numbers_h: 'Add at least one number: a percentage, a count, a duration, an amount.',
    chk_dates: 'Dates on your roles', chk_dates_h: 'Give a start and end year for every role (2019 – 2023).',
    chk_pronoun: 'No first person', chk_pronoun_h: 'Drop I, my and "responsible for". Start with the verb: led, cut, built.',
    chk_skills: 'A clear skills list', chk_skills_h: 'Add a skills section with at least five comma-separated skills.',
    kw_lead: 'Paste the job ad and your CV: we pull the skills the ad mentions and show which ones your CV has and which it is missing. Fixed rules, local dictionary.',
    kw_job: 'Job description', kw_job_ph: 'Paste the whole ad',
    kw_cv: 'Your CV text', kw_cv_ph: 'Paste your CV text',
    kw_run: 'Compare', kw_empty: 'Paste the job description first.',
    kw_req: 'Asked for in the ad', kw_pref: 'Preferred or mentioned', kw_in: 'In your CV', kw_out: 'Missing',
    kw_count: (a, b) => `Of ${a} skills the ad mentions, you have ${b}.`,
    kw_note: 'The dictionary is local and limited: it will not catch every word and says nothing about your level. A word missing from the list is not proof it does not matter.',
    hl_lead: 'Give your role, your two strongest skills and one result, and get five ready LinkedIn headlines. These are templates; they invent nothing.',
    hl_role: 'Role', hl_role_ph: 'e.g. Software engineer',
    hl_skills: 'Two or three skills', hl_skills_ph: 'e.g. React, TypeScript',
    hl_result: 'One result', hl_result_ph: 'e.g. a service handling 40M requests a day',
    hl_run: 'Write the headlines', hl_copy: 'Copy', hl_copied: 'Copied',
    hl_need: 'Add a role first.',
    q_lead: 'Common interview questions, written here rather than copied from any site. Search by word or category, and each question carries one line on how to answer it.',
    q_search: 'Search the questions', q_count: (n, c) => `${n} questions in ${c} categories`,
    q_hint: 'How to answer:',
    cv_lead: 'What employers usually expect in each market: length, photo, personal details and language. These are general market guides, not hard rules, and they vary by company.',
    cv_pick: 'Choose a country',
    cv_len: 'Usual length', cv_photo: 'Photo', cv_extra: 'Details they expect', cv_lang: 'Language', cv_tips: 'Practical points',
    cats: { intro: 'About you', star: 'Behavioural', role: 'Skills and experience', lead: 'Management and leadership', money: 'Pay and contract', gaps: 'Gaps and hard questions', ask: 'Questions to ask' },
  },
};

/* ---------------------------------------------------------------- بيانات */
const SKILLS = ['javascript','typescript','react','next.js','node.js','vue','angular','python','django','flask','java','spring','c#','.net','c++','go','rust','php','laravel','ruby','swift','kotlin','flutter','react native','sql','mysql','postgresql','oracle','mongodb','redis','elasticsearch','docker','kubernetes','aws','azure','gcp','terraform','ansible','linux','git','ci/cd','jenkins','github actions','rest api','graphql','microservices','machine learning','deep learning','nlp','computer vision','pytorch','tensorflow','pandas','numpy','excel','power bi','tableau','looker','data analysis','data engineering','etl','airflow','spark','hadoop','figma','sketch','adobe xd','photoshop','illustrator','ui design','ux design','user research','design systems','prototyping','accessibility','seo','google analytics','content marketing','social media','email marketing','copywriting','crm','salesforce','hubspot','account management','business development','negotiation','project management','agile','scrum','kanban','jira','product management','roadmap','stakeholder management','budgeting','forecasting','financial reporting','accounting','audit','tax','payroll','ifrs','recruiting','onboarding','hr policies','customer support','zendesk','call center','operations','logistics','supply chain','procurement','inventory','quality assurance','iso 9001','hse','safety','teaching','curriculum','nursing','patient care','pharmacy','clinical','medical coding','legal research','contracts','compliance','gdpr','cybersecurity','penetration testing','siem','networking','cisco','ccna','helpdesk','it support','arabic','english','french','german','spanish',
  'برمجة','تطوير ويب','قواعد بيانات','تحليل بيانات','تعلم آلي','تصميم واجهات','تجربة المستخدم','تصميم جرافيك','تسويق رقمي','تسويق','مبيعات','إدارة حسابات','تطوير أعمال','تفاوض','إدارة مشاريع','إدارة منتجات','محاسبة','تدقيق','ضرائب','رواتب','موارد بشرية','توظيف','خدمة عملاء','دعم فني','عمليات','لوجستيات','سلسلة توريد','مشتريات','مخزون','ضبط جودة','سلامة','تدريس','مناهج','تمريض','رعاية مرضى','صيدلة','قانون','عقود','امتثال','أمن سيبراني','شبكات','دعم تقني','العربية','الإنجليزية'];

const SKILL_LABEL = { sql:'SQL', aws:'AWS', gcp:'GCP', 'ci/cd':'CI/CD', 'rest api':'REST API', 'power bi':'Power BI', 'iso 9001':'ISO 9001', hse:'HSE', ifrs:'IFRS', 'github actions':'GitHub Actions', 'c#':'C#', '.net':'.NET', 'c++':'C++', 'next.js':'Next.js', 'node.js':'Node.js', 'react native':'React Native', 'ui design':'UI design', 'ux design':'UX design', nlp:'NLP', etl:'ETL', seo:'SEO', crm:'CRM', 'it support':'IT support', gdpr:'GDPR', siem:'SIEM', ccna:'CCNA', php:'PHP', html:'HTML', css:'CSS', 'google analytics':'Google Analytics', 'adobe xd':'Adobe XD' };
const dispSkill = (s) => SKILL_LABEL[s] || (/^[a-z]/.test(s) ? s.charAt(0).toUpperCase() + s.slice(1) : s);

const QUESTIONS = [
  ['intro', 'حدثني عن نفسك.', 'ثلاثون إلى ستين ثانية: من أنت الآن، ماذا تفعل، وأشهر نتيجة لك، ثم لماذا هذه الوظيفة.'],
  ['intro', 'لماذا تريد هذه الوظيفة؟', 'اربط شيئين محددين في الإعلان بشيء فعلته أنت. لا تمدح الشركة بكلام عام.'],
  ['intro', 'ماذا تعرف عن الشركة؟', 'اذكر منتجاً أو سوقاً أو خبراً حديثاً، وسؤالاً واحداً يظهر أنك قرأت.'],
  ['intro', 'لماذا تركت وظيفتك السابقة؟', 'حقيقة قصيرة بلا شكوى: ما كنت تبحث عنه ولم يكن متاحاً، وربطه بهذه الوظيفة.'],
  ['intro', 'ما الذي تبحث عنه في الوظيفة القادمة؟', 'ثلاثة معايير حقيقية: نوع العمل، حجم الفريق، أو مرحلة الشركة.'],
  ['star', 'حدثني عن وقت فشلت فيه.', 'اختر فشلاً حقيقياً وتعلّماً واضحاً. لا تقل «لا أفشل».'],
  ['star', 'وقت اختلفت مع مدير أو زميل.', 'اشرح الموقف بلا لوم، ثم كيف وصلتم لقرار، ثم النتيجة.'],
  ['star', 'وقت ضغط فيه الوقت والتسليم.', 'أظهر ترتيبك للأولويات وما تنازلت عنه، والنتيجة بالتاريخ.'],
  ['star', 'وقت أخذت فيه قراراً بلا معلومات كافية.', 'ما عرفته، وما افترضته، وكيف راجعت القرار بعدها.'],
  ['star', 'أصعب ملاحظة نقدية وصلتك.', 'اذكرها كما قيلت، وما فعلته بعدها، وما تغيّر فعلاً.'],
  ['star', 'وقت أخطأت وأنت تعرف ذلك.', 'أعلنت الخطأ، أصلحته، ومنعت تكراره. الصدق هنا أهم من القصة.'],
  ['star', 'وقت قُدت فيه تغييراً بلا سلطة رسمية.', 'كيف أقنعت الناس، ومن عارضك، وكيف تعاملت معه.'],
  ['star', 'وقت عملت تحت ضغط عميل غاضب.', 'ما قاله العميل، وما فعلته في أول عشر دقائق، والنتيجة.'],
  ['star', 'إنجاز تفتخر به.', 'اختر واحداً له رقم، واذكر دورك أنت لا دور الفريق كله.'],
  ['star', 'وقت تعلمت مهارة بسرعة لحاجة عمل.', 'كيف تعلمتها، وكم أخذت، وأين استخدمتها.'],
  ['role', 'ما أقوى مهارة عندك في هذا المجال؟', 'مهارة واحدة مع دليل: مشروع، رقم، أو شهادة، ثم مثال من العمل.'],
  ['role', 'أخبرني بمشروع تعتبره الأهم.', 'المشكلة، قرارك أنت، النتيجة بالرقم، وما كنت ستفعله مختلفاً.'],
  ['role', 'كيف تحل مشكلة لم تواجهها من قبل؟', 'اشرح خطواتك: أسأل، أبحث، أجرّب صغيراً، أقيس، ثم أوسّع.'],
  ['role', 'ما أضعف جانب فيك مهنياً؟', 'ضعف حقيقي مع خطة تحسين جارية، لا «أعمل كثيراً».'],
  ['role', 'كيف ترتّب أولوياتك حين يتساوى كل شيء؟', 'بمعيار واضح: أثر على العميل، أو موعد لا يتزحزح، أو تكلفة التأخير.'],
  ['role', 'كيف تتابع عملك وجودته؟', 'قواعد أو مراجعات تستخدمها فعلاً، وكيف تقيس الجودة.'],
  ['role', 'كيف تتعامل مع ملاحظات على شغلك؟', 'تسمع كاملاً، تسأل عن المثال، تعدّل، وتعود لتؤكد.'],
  ['role', 'ما الأدوات التي تجيدها في مجالك؟', 'ثلاث إلى خمس أدوات تستخدمها أسبوعياً، مع مثال استخدام.'],
  ['lead', 'كيف تدير فريقاً مختلف المهارات؟', 'كيف توزّع العمل، وكيف تتابع، وكيف تتعامل مع المقصّر.'],
  ['lead', 'كيف تتعامل مع موظف ضعيف الأداء؟', 'تحديد الفجوة، خطة واضحة بمواعيد، متابعة، ثم قرار.'],
  ['lead', 'كيف توازن بين تسليم سريع وجودة؟', 'ما تثبّته دائماً، وما تقبله مؤقتاً، وكيف تُبلغ صاحب القرار.'],
  ['lead', 'كيف تُقنع من هو أعلى منك بقرار مختلف؟', 'بيانات، خيارات، وتكلفة كل خيار، وطلب تجربة صغيرة.'],
  ['lead', 'كيف تبني فريقاً جديداً؟', 'أول ثلاثين يوماً: من يقابل من، وما يُقاس، وما يُترك.'],
  ['lead', 'كيف تتعامل مع خلاف بين شخصين في فريقك؟', 'تسمع منفرداً، تحدد المشكلة الحقيقية، وتتفق على سلوك قابل للقياس.'],
  ['money', 'ما توقعاتك للراتب؟', 'نطاق مبني على سوقك ومستواك، مع استعداد للتفاوض على الحزمة كاملة.'],
  ['money', 'هل عندك عروض أخرى؟', 'صادق وبلا مبالغة. إن لم يكن، قل إنك تبحث بجدية وتقارن.'],
  ['money', 'متى تقدر تبدأ؟', 'مدة إشعارك الحقيقية، وأي التزامات تحتاج ترتيبها.'],
  ['money', 'هل تقبل العمل عن بُعد أو الانتقال؟', 'جواب واضح مع حدودك: أيام الحضور، أو مدى الانتقال.'],
  ['money', 'كيف تتعامل مع ضغط ساعات طويلة؟', 'ما تقبله في مواسم الذروة، وما لا يمكن أن يستمر. بصراحة.'],
  ['gaps', 'ما هذه الفجوة في سيرتك؟', 'اذكر السبب بجملة، وما فعلته خلالها، وكيف عدت.'],
  ['gaps', 'لماذا تغيّرت وظائفك كثيراً؟', 'اربط كل انتقال بخطوة تعلّم أو مسؤولية أكبر، لا بالهروب.'],
  ['gaps', 'لماذا لم تكمل دراستك أو شهادتك؟', 'جواب مباشر، وما يعوّضه من خبرة أو شهادات عملية.'],
  ['gaps', 'هل تقبل راتباً أقل من المتوقع؟', 'لا تفاوض قبل معرفة النطاق. اسأل عن النطاق أولاً، ثم قرّر.'],
  ['gaps', 'هل عندك ما يمنعك من السفر أو الانتقال؟', 'اذكر القيود العملية بصراحة: تأشيرة، إشعار، التزام عائلي.'],
  ['ask', 'ما شكل النجاح في هذه الوظيفة بعد ستة أشهر؟', 'سؤال يكشف التوقعات الحقيقية.'],
  ['ask', 'كيف يُقاس أداء الفريق؟', 'سؤال يكشف إن كان هناك قياس أصلاً.'],
  ['ask', 'من سأعمل معه مباشرة، وكيف يعمل؟', 'سؤال يكشف أسلوب الإدارة قبل القبول.'],
  ['ask', 'ما أكبر مشكلة تواجه الفريق الآن؟', 'سؤال صريح، والجواب يقول الكثير.'],
  ['ask', 'كيف تبدو عملية التقديم والخطوات القادمة؟', 'سؤال ينهي المقابلة بوضوح.'],
  ['ask', 'هل هناك مجال للتطور أو التدريب؟', 'اسأل عن مثال حقيقي حدث لشخص في الفريق.'],
];

const COUNTRIES = [
  { cc: 'AE', name: { ar: 'الإمارات', en: 'UAE' }, len: { ar: 'صفحتان عادةً', en: 'Usually two pages' },
    photo: { ar: 'شائعة، واختيارية', en: 'Common, optional' },
    extra: { ar: 'الجنسية، حالة التأشيرة، مدة الإشعار، المدينة الحالية', en: 'Nationality, visa status, notice period, current city' },
    lang: { ar: 'الإنجليزية أساساً؛ العربية ميزة في الوظائف الحكومية', en: 'English first; Arabic helps for government roles' },
    tips: { ar: ['ضع حالة التأشيرة ومدة الإشعار في أعلى الصفحة الأولى.', 'اذكر الدرجة العلمية وسنة التخرج بوضوح.', 'الخطاب القصير مقبول، ولا تحتاج صورة دائماً.'], en: ['Put visa status and notice period near the top of page one.', 'State your degree and graduation year clearly.', 'A short letter is fine, and a photo is not always needed.'] } },
  { cc: 'SA', name: { ar: 'السعودية', en: 'Saudi Arabia' }, len: { ar: 'صفحة إلى صفحتين', en: 'One to two pages' },
    photo: { ar: 'شائعة في القطاع الخاص', en: 'Common in the private sector' },
    extra: { ar: 'الجنسية، الحالة النظامية (نقل كفالة)، مدة الإشعار', en: 'Nationality, transferable sponsorship status, notice period' },
    lang: { ar: 'العربية أولاً في كثير من الشركات، والإنجليزية في الشركات الكبرى', en: 'Arabic first in many firms, English in larger ones' },
    tips: { ar: ['اذكر وضع الإقامة ونقل الكفالة بوضوح.', 'أضف المشاريع المحلية أو العملاء في السعودية.', 'الشهادات المهنية السعودية أو المعتمدة تُذكر بالاسم.'], en: ['State your iqama and transfer status plainly.', 'Add local projects or clients in Saudi Arabia.', 'Name any locally recognised certifications.'] } },
  { cc: 'QA', name: { ar: 'قطر', en: 'Qatar' }, len: { ar: 'صفحة إلى صفحتين', en: 'One to two pages' },
    photo: { ar: 'شائعة', en: 'Common' },
    extra: { ar: 'الجنسية، حالة الإقامة، مدة الإشعار، الحالة الاجتماعية إن طُلبت', en: 'Nationality, residency status, notice period, marital status if asked' },
    lang: { ar: 'الإنجليزية في القطاع الخاص، العربية في الحكومي', en: 'English in the private sector, Arabic in government' },
    tips: { ar: ['المؤهلات والشهادات في قسم واضح.', 'اذكر أي خبرة في الخليج بأسماء الشركات.', 'لا تبالغ في الطول: صفحتان تكفيان لعشر سنوات.'], en: ['Keep qualifications in a clear section.', 'Name your Gulf employers explicitly.', 'Do not pad: two pages covers ten years.'] } },
  { cc: 'KW', name: { ar: 'الكويت', en: 'Kuwait' }, len: { ar: 'صفحة إلى صفحتين', en: 'One to two pages' },
    photo: { ar: 'شائعة', en: 'Common' },
    extra: { ar: 'الجنسية، حالة الإقامة، مدة الإشعار، رخصة القيادة إن كانت مطلوبة', en: 'Nationality, residency status, notice period, driving licence if relevant' },
    lang: { ar: 'العربية والإنجليزية معاً مقبولان', en: 'Arabic and English both accepted' },
    tips: { ar: ['اذكر سنوات الخبرة الإجمالية في أول سطر.', 'أضف أسماء الجهات التي عملت معها.', 'الشهادات المعادلة تُذكر إن وُجدت.'], en: ['State total years of experience in the first line.', 'Name the organisations you worked with.', 'Mention equivalency of degrees if you have it.'] } },
  { cc: 'EG', name: { ar: 'مصر', en: 'Egypt' }, len: { ar: 'صفحة إلى صفحتين', en: 'One to two pages' },
    photo: { ar: 'اختيارية، وتقلّ في الشركات الدولية', en: 'Optional, less common at international firms' },
    extra: { ar: 'الموقف من التجنيد للذكور، المدينة، وسنة التخرج', en: 'Military service status for men, city, graduation year' },
    lang: { ar: 'العربية في الشركات المحلية، والإنجليزية في الدولية', en: 'Arabic locally, English at international firms' },
    tips: { ar: ['اذكر الموقف من التجنيد إن كان مطلوباً في الإعلان.', 'أضف الدورات والشهادات المحلية بأسمائها.', 'اكتب المسمى الوظيفي كما هو معروف في السوق، لا ترجمة حرفية.'], en: ['State military service status when the ad asks.', 'Name local courses and certificates as they are called.', 'Use the job title the market uses, not a literal translation.'] } },
  { cc: 'JO', name: { ar: 'الأردن', en: 'Jordan' }, len: { ar: 'صفحة إلى صفحتين', en: 'One to two pages' },
    photo: { ar: 'اختيارية', en: 'Optional' },
    extra: { ar: 'المدينة، سنة التخرج، اللغات', en: 'City, graduation year, languages' },
    lang: { ar: 'العربية محلياً، والإنجليزية في الشركات والمنظمات الدولية', en: 'Arabic locally, English at international firms and NGOs' },
    tips: { ar: ['اذكر خبرة العمل مع المنظمات الدولية إن وُجدت.', 'أضف اللغات بمستوى واضح.', 'المشاريع الجامعية تُفيد في أول وظيفة فقط.'], en: ['Name any work with international organisations.', 'Give your language levels plainly.', 'University projects only help for a first job.'] } },
  { cc: 'GB', name: { ar: 'المملكة المتحدة', en: 'UK' }, len: { ar: 'صفحتان', en: 'Two pages' },
    photo: { ar: 'غير معتادة، وتُستبعد غالباً', en: 'Unusual and often discouraged' },
    extra: { ar: 'لا تاريخ ميلاد ولا حالة اجتماعية؛ حق العمل إن سُئلت', en: 'No date of birth or marital status; right to work if asked' },
    lang: { ar: 'الإنجليزية', en: 'English' },
    tips: { ar: ['لا صورة ولا بيانات شخصية غير لازمة.', 'اذكر حق العمل أو التأشيرة في سطر واحد.', 'الملخص قصير والنتائج بأرقام أهم من المهام.'], en: ['No photo and no personal details you do not need.', 'One line on right to work or visa status.', 'Short summary, and numbers beat duties.'] } },
  { cc: 'IN', name: { ar: 'الهند', en: 'India' }, len: { ar: 'صفحتان إلى ثلاث', en: 'Two to three pages' },
    photo: { ar: 'شائعة في بعض القطاعات', en: 'Common in some sectors' },
    extra: { ar: 'سنوات الخبرة الإجمالية، المدينة الحالية، مدة الإشعار', en: 'Total years of experience, current city, notice period' },
    lang: { ar: 'الإنجليزية', en: 'English' },
    tips: { ar: ['اذكر سنوات الخبرة في أعلى السيرة.', 'أضف المشاريع التقنية أو العملاء بأسمائهم.', 'التفاصيل في المهارات أهم من الطول.'], en: ['Put total experience at the top.', 'Name technical projects or clients.', 'Depth in skills matters more than length.'] } },
];

/* ---------------------------------------------------------------- أدوات */
const words = (s) => (s.trim() ? s.trim().split(/\s+/).length : 0);
const has = (re, s) => re.test(s);

const CHECKS = [
  { id: 'email', test: (s) => has(/[\w.+-]+@[\w-]+\.[\w.]+/, s) && has(/(\+?\d[\d\s().-]{7,})/, s) },
  { id: 'sections', test: (s) => {
      const t = s.toLowerCase();
      const hits = ['experience','education','skills','summary','profile','الخبرة','الخبرات','التعليم','المهارات','الملخص','نبذة','الشهادات']
        .filter((k) => t.includes(k));
      return new Set(hits).size >= 3;
    } },
  { id: 'len', test: (s) => { const n = words(s); return n >= 250 && n <= 1000; } },
  { id: 'bullets', test: (s) => (s.match(/^[\s]*[-•–*]\s+/gm) || []).length >= 3 },
  { id: 'numbers', test: (s) => (s.match(/\d+\s*(%|percent|k\b|m\b|million|ألف|مليون|٪)|%\s*\d/gim) || []).length >= 1 || (s.match(/\b\d{2,}\b/g) || []).length >= 3 },
  { id: 'dates', test: (s) => (s.match(/(19|20)\d{2}/g) || []).length >= 2 },
  { id: 'pronoun', test: (s) => !has(/\b(I|my|me)\b/i, s) && !has(/(^|\s)أنا(\s|$)/, s) && !has(/قمت بـ/, s) },
  { id: 'skills', test: (s) => {
      const t = s.toLowerCase();
      const idx = Math.max(t.indexOf('skills'), t.indexOf('المهارات'));
      if (idx < 0) return false;
      const chunk = t.slice(idx, idx + 400);
      return chunk.split(/[,،\n]/).filter((x) => x.trim().length > 1).length >= 5;
    } },
];

const SAMPLE_AR = `سارة محمد
مهندسة برمجيات — القاهرة
sara@example.com | +20 100 000 0000

الملخص
مهندسة برمجيات بخبرة خمس سنوات في بناء تطبيقات ويب.

الخبرة العملية
شركة أ — مهندسة برمجيات (2021 - الآن)
- بنيت خدمة دفع تخدم 120 ألف مستخدم شهرياً.
- قلّلت زمن تحميل الصفحة 35% بعد إعادة كتابة الواجهة.
- قدت فريقاً من ثلاثة مطورين في مشروع الترحيل.

شركة ب — مطورة (2019 - 2021)
- أضفت لوحة تحكم للتقارير يستخدمها 40 عميلاً.
- كتبت اختبارات آلية خفّضت الأخطاء 20%.

المهارات
JavaScript، TypeScript، React، Node.js، SQL، Git

التعليم
بكالوريوس هندسة حاسبات، جامعة القاهرة، 2019`;

const SAMPLE_EN = `Sara Mohamed
Software engineer — Cairo
sara@example.com | +20 100 000 0000

Summary
Software engineer with five years building web applications.

Experience
Company A — Software engineer (2021 - present)
- Built a payments service used by 120,000 monthly users.
- Cut page load time 35% after rewriting the front end.
- Led three developers through a migration.

Company B — Developer (2019 - 2021)
- Added a reporting dashboard used by 40 clients.
- Wrote automated tests that cut defects 20%.

Skills
JavaScript, TypeScript, React, Node.js, SQL, Git

Education
BSc Computer Engineering, Cairo University, 2019`;

/* ---------------------------------------------------------------- رسم */
let TAB = 'ats';

function tabsBar() {
  const host = el('tool-tabs');
  host.textContent = '';
  const items = [['ats', tr('t_ats')], ['kw', tr('t_kw')], ['hl', tr('t_hl')], ['q', tr('t_q')], ['cv', tr('t_cv')]];
  for (const [k, label] of items) {
    const b = h('button', 'tab' + (k === TAB ? ' selected' : ''), label);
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
  if (TAB === 'ats') host.appendChild(atsPanel());
  else if (TAB === 'kw') host.appendChild(kwPanel());
  else if (TAB === 'hl') host.appendChild(hlPanel());
  else if (TAB === 'q') host.appendChild(qPanel());
  else host.appendChild(cvPanel());
}

function atsPanel() {
  const wrap = h('div');
  wrap.appendChild(h('p', 'lead', tr('ats_lead')));
  const card = h('div', 'auth-card');
  const f = h('label', 'field'); f.appendChild(h('span', '', tr('ats_cv')));
  const ta = h('textarea'); ta.rows = 12; ta.placeholder = tr('ats_cv_ph');
  f.appendChild(ta); card.appendChild(f);
  const row = h('div', 'actions');
  const run = h('button', 'btn accent', tr('ats_run')); run.type = 'button';
  const sample = h('button', 'btn ghost', tr('ats_sample')); sample.type = 'button';
  row.append(run, sample); card.appendChild(row);
  const out = h('div'); card.appendChild(out);
  sample.addEventListener('click', () => { ta.value = LANG === 'en' ? SAMPLE_EN : SAMPLE_AR; run.click(); });
  run.addEventListener('click', () => {
    out.textContent = '';
    const text = ta.value;
    if (!text.trim()) { out.appendChild(h('p', 'msg err', tr('ats_empty'))); return; }
    const results = CHECKS.map((c) => ({ id: c.id, ok: !!c.test(text) }));
    const passed = results.filter((r) => r.ok).length;
    const score = Math.round((passed / results.length) * 100);
    const head = h('div', 'ats-head');
    head.appendChild(h('p', 'count', tr('ats_score', score)));
    head.appendChild(h('p', 'note', tr('ats_words', words(text))));
    out.appendChild(head);
    const bar = h('div', 'ats-bar'); const fill = h('div', 'ats-fill'); fill.style.width = score + '%';
    bar.appendChild(fill); out.appendChild(bar);
    const ul = h('ul', 'ats-list');
    for (const r of results) {
      const li = h('li', r.ok ? 'ok' : 'bad');
      li.appendChild(h('strong', '', (r.ok ? '✓ ' : '✗ ') + tr('chk_' + r.id)));
      if (!r.ok) {
        li.appendChild(h('span', '', tr('chk_' + r.id + '_h')));
      }
      ul.appendChild(li);
    }
    out.appendChild(ul);
    out.appendChild(h('p', 'note', tr('ats_note')));
  });
  wrap.appendChild(card);
  return wrap;
}

function kwPanel() {
  const wrap = h('div');
  wrap.appendChild(h('p', 'lead', tr('kw_lead')));
  const card = h('div', 'auth-card');
  const g = h('div', 'grid2');
  const mk = (label, ph) => {
    const f = h('label', 'field'); f.appendChild(h('span', '', label));
    const ta = h('textarea'); ta.rows = 9; ta.placeholder = ph; f.appendChild(ta); return { f, ta };
  };
  const job = mk(tr('kw_job'), tr('kw_job_ph'));
  const cv = mk(tr('kw_cv'), tr('kw_cv_ph'));
  g.append(job.f, cv.f); card.appendChild(g);
  const run = h('button', 'btn accent', tr('kw_run')); run.type = 'button'; card.appendChild(run);
  const out = h('div'); card.appendChild(out);
  run.addEventListener('click', () => {
    out.textContent = '';
    const jt = job.ta.value.trim();
    if (!jt) { out.appendChild(h('p', 'msg err', tr('kw_empty'))); return; }
    const ct = cv.ta.value.toLowerCase();
    const lower = jt.toLowerCase();
    const segs = lower.split(/\n+/);
    const required = new Set(); const preferred = new Set();
    for (const seg of segs) {
      const isReq = /required|must have|minimum|ضروري|مطلوب|أساسي|شروط|يشترط/.test(seg);
      const isPref = /preferred|nice to have|plus|bonus|يفضل|ميزة|مستحسن|advantage/.test(seg);
      for (const sk of SKILLS) {
        if (!seg.includes(sk)) continue;
        if (isReq) required.add(sk); else if (isPref) preferred.add(sk);
      }
    }
    const mentioned = new Set();
    for (const sk of SKILLS) if (lower.includes(sk)) mentioned.add(sk);
    const all = [...new Set([...required, ...preferred, ...mentioned])];
    if (!all.length) { out.appendChild(h('p', 'msg', tr('kw_note'))); return; }
    const inCv = all.filter((s) => ct.includes(s));
    const outCv = all.filter((s) => !ct.includes(s));
    out.appendChild(h('p', 'count', tr('kw_count', all.length, inCv.length)));
    const block = (title, list, cls) => {
      if (!list.length) return;
      const sec = h('div', 'kw-block');
      sec.appendChild(h('p', 'block-label', title));
      const chips = h('div', 'chips');
      for (const s of list) {
        const b = h('span', 'btn chip ' + cls, (required.has(s) ? '★ ' : '') + dispSkill(s));
        chips.appendChild(b);
      }
      sec.appendChild(chips);
      out.appendChild(sec);
    };
    block(tr('kw_in'), inCv, 'good');
    block(tr('kw_out'), outCv, 'miss');
    out.appendChild(h('p', 'note', tr('kw_note')));
  });
  wrap.appendChild(card);
  return wrap;
}

function hlPanel() {
  const wrap = h('div');
  wrap.appendChild(h('p', 'lead', tr('hl_lead')));
  const card = h('div', 'auth-card');
  const mk = (label, ph) => {
    const f = h('label', 'field'); f.appendChild(h('span', '', label));
    const i = h('input'); i.type = 'text'; i.placeholder = ph; f.appendChild(i); return { f, i };
  };
  const role = mk(tr('hl_role'), tr('hl_role_ph'));
  const sk = mk(tr('hl_skills'), tr('hl_skills_ph'));
  const res = mk(tr('hl_result'), tr('hl_result_ph'));
  card.append(role.f, sk.f, res.f);
  const run = h('button', 'btn accent', tr('hl_run')); run.type = 'button'; card.appendChild(run);
  const out = h('div'); card.appendChild(out);
  run.addEventListener('click', () => {
    out.textContent = '';
    const r = role.i.value.trim();
    if (!r) { out.appendChild(h('p', 'msg err', tr('hl_need'))); return; }
    const parts = sk.i.value.split(/[,،]/).map((x) => x.trim()).filter(Boolean);
    const s1 = parts[0] || ''; const s2 = parts[1] || ''; const result = res.i.value.trim();
    const list = [];
    if (s1 && s2) list.push(`${r} · ${s1} · ${s2}`);
    if (result) list.push(`${result} · ${r}`);
    if (s1 && s2 && result) list.push(`${r} | ${s1} & ${s2} — ${result}`);
    if (s1) list.push(`${r} focused on ${s1}${s2 ? ' and ' + s2 : ''}`);
    list.push(`${s1 || r}${s2 ? ' · ' + s2 : ''} · ${r}`);
    const seen = new Set();
    for (const text of list) {
      if (seen.has(text)) continue; seen.add(text);
      const row = h('div', 'hl-row');
      row.appendChild(h('p', 'hl-text', text));
      const b = h('button', 'btn line', tr('hl_copy')); b.type = 'button';
      b.addEventListener('click', async () => {
        try { await navigator.clipboard.writeText(text); b.textContent = tr('hl_copied'); setTimeout(() => { b.textContent = tr('hl_copy'); }, 1600); }
        catch { b.textContent = tr('hl_copy'); }
      });
      row.appendChild(b);
      out.appendChild(row);
    }
  });
  wrap.appendChild(card);
  return wrap;
}

function qPanel() {
  const wrap = h('div');
  wrap.appendChild(h('p', 'lead', tr('q_lead')));
  const cats = [...new Set(QUESTIONS.map((q) => q[0]))];
  wrap.appendChild(h('p', 'count', tr('q_count', QUESTIONS.length, cats.length)));
  const f = h('label', 'search'); f.appendChild(h('span', '', tr('q_search')));
  const q = h('input'); q.type = 'search'; f.appendChild(q); wrap.appendChild(f);
  const chips = h('div', 'chips'); wrap.appendChild(chips);
  const list = h('div', 'q-list'); wrap.appendChild(list);
  let cat = 'all';
  const drawChips = () => {
    chips.textContent = '';
    const items = [['all', tr('all') || 'الكل'], ...cats.map((c) => [c, tr('cats')[c] || c])];
    for (const [k, label] of items) {
      const b = h('button', 'btn chip' + (cat === k ? ' selected' : ''), label);
      b.type = 'button';
      b.addEventListener('click', () => { cat = k; drawChips(); drawList(); });
      chips.appendChild(b);
    }
  };
  const drawList = () => {
    list.textContent = '';
    const needle = q.value.trim().toLowerCase();
    const items = QUESTIONS.filter(([c, text, hint]) => (cat === 'all' || c === cat) && (!needle || text.toLowerCase().includes(needle) || hint.toLowerCase().includes(needle)));
    for (const [c, text, hint] of items) {
      const card = h('div', 'q-item');
      card.appendChild(h('p', 'q-cat', tr('cats')[c] || c));
      card.appendChild(h('h3', '', text));
      card.appendChild(h('p', 'note', tr('q_hint') + ' ' + hint));
      list.appendChild(card);
    }
    if (!items.length) list.appendChild(h('p', 'count', '—'));
  };
  q.addEventListener('input', drawList);
  drawChips(); drawList();
  return wrap;
}

function cvPanel() {
  const wrap = h('div');
  wrap.appendChild(h('p', 'lead', tr('cv_lead')));
  const chips = h('div', 'chips'); wrap.appendChild(chips);
  const body = h('div'); wrap.appendChild(body);
  let pick = 'AE';
  const draw = () => {
    chips.textContent = '';
    for (const c of COUNTRIES) {
      const b = h('button', 'btn chip' + (pick === c.cc ? ' selected' : ''), c.name[LANG] || c.name.ar);
      b.type = 'button';
      b.addEventListener('click', () => { pick = c.cc; draw(); });
      chips.appendChild(b);
    }
    body.textContent = '';
    const c = COUNTRIES.find((x) => x.cc === pick);
    const card = h('div', 'auth-card');
    card.appendChild(h('h2', '', c.name[LANG] || c.name.ar));
    const dl = h('dl', 'fields');
    const row = (k, v) => { const d = h('div'); d.appendChild(h('dt', '', k)); d.appendChild(h('dd', '', v)); dl.appendChild(d); };
    row(tr('cv_len'), c.len[LANG] || c.len.ar);
    row(tr('cv_photo'), c.photo[LANG] || c.photo.ar);
    row(tr('cv_extra'), c.extra[LANG] || c.extra.ar);
    row(tr('cv_lang'), c.lang[LANG] || c.lang.ar);
    card.appendChild(dl);
    card.appendChild(h('p', 'block-label', tr('cv_tips')));
    const ul = h('ul', 'tips');
    for (const t of (c.tips[LANG] || c.tips.ar)) ul.appendChild(h('li', '', t));
    card.appendChild(ul);
    body.appendChild(card);
  };
  draw();
  return wrap;
}

/* ---------------------------------------------------------------- تشغيل */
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
render();
