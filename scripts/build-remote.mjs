/* صفحة «وظائف عن بُعد» — بتتبني من data.json بعد كل تحديث، بـ١٢ لغة.
   الإعلانات اللي مكانها «أي مكان» (الكود ZZ) مكانش ليها صفحة، وهي الإعلانات اللي
   بتتجاب من أي دولة في العالم. الصفحة ثابتة (HTML جاهز) عشان تتقرا من جوجل،
   والفلاتر بتروح للرئيسية بنفس الحالة (?remote=1&spec=…).

   المخرجات: remote.html (عربي) · remote-en.html · <lang>/remote.html لكل لغة. */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const d = JSON.parse(fs.readFileSync(path.join(HERE, 'data.json'), 'utf8'));
const jobs = d.jobs;

const ANYWHERE = 'ZZ';
const LANGS = ['ar', 'en', 'de', 'es', 'fr', 'pt', 'ru', 'zh', 'hi', 'id', 'tr', 'ur'];
const SITE = 'https://qalabi.github.io/jobs-site';

/* أسماء التخصصات بالإنجليزي — نفس جدول app.js بالحرف، وباقي اللغات بتعرض العربي زي باقي الموقع */
const SPEC_EN = {
  'هندسة البرمجيات': 'Software engineering',
  'البيانات والذكاء الاصطناعي': 'Data and AI',
  'المبيعات وتطوير الأعمال': 'Sales and business development',
  'دعم العملاء': 'Customer support',
  'العمليات والإدارة': 'Operations and management',
  'الأمن السيبراني': 'Cybersecurity',
  'التسويق والمحتوى': 'Marketing and content',
  'إدارة المنتج': 'Product management',
  'المالية والمحاسبة': 'Finance and accounting',
  'التصميم': 'Design',
  'الموارد البشرية والتوظيف': 'HR and recruiting',
  'القانون والامتثال': 'Legal and compliance',
  'تخصصات أخرى': 'Other fields',
};

const CT_EN = { fulltime: 'Full time', parttime: 'Part time', contract: 'Contract', temporary: 'Temporary', internship: 'Internship', freelance: 'Freelance' };
const CT_AR = { fulltime: 'دوام كامل', parttime: 'دوام جزئي', contract: 'تعاقد', temporary: 'مؤقت', internship: 'تدريب', freelance: 'عمل حر' };

/* نصوص الواجهة: كل مفتاح لازم يكون موجود في كل لغة */
const S = {
  ar: {
    dir: 'rtl', lang: 'ar', out: 'remote.html',
    title: 'وظائف عن بُعد — متاحة من أي مكان في العالم | قطاف',
    desc: (a, t) => `${a} إعلان وظيفة عن بُعد متاح من أي مكان في العالم، مفلتر بالتخصص ونوع التعاقد، ومع كل إعلان شركته ومصدره ورابطه الأصلي. آخر تحديث ${t}.`,
    h1: 'وظائف عن بُعد — متاحة من أي مكان في العالم',
    count: (a, m, t) => `${a} إعلانًا مكانه في الإعلان «أي مكان» أو «عالمي» أو «موزّع»، من أصل ${m} إعلانًا عن بُعد في الموقع · آخر تحديث ${t}`,
    recon: (w, r, u, tot) => `الإعلانات دي مش بتتحسب جوه عدد أي دولة، لأن مكانها مش دولة واحدة. عدّاد الموقع كله: ${w} إعلانًا له دولة + ${r} عن بُعد من أي مكان + ${u} بلا موقع محدد = ${tot} إعلانًا.`,
    fSpec: 'فلتر بالتخصص', fCt: 'فلتر بنوع التعاقد', all: (n) => `كل الإعلانات (${n})`,
    where: 'الموقع في الإعلان:', noCompany: 'شركة غير مذكورة', noLoc: 'غير مذكور',
    foot: 'كل رابط بيوَدّي على الإعلان الأصلي عند المصدر. الموقع ما بيقدّمش طلبات ولا بيبعت سيرتك لأي جهة.',
    back: 'رجوع للوظائف', nav: 'صفحات قريبة',
    navItems: [['index.html', 'الوظائف كلها'], ['country.html', 'الوظائف حسب الدولة'], ['specialty.html', 'الوظائف حسب التخصص'], ['salaries.html', 'المرتبات'], ['visa.html', 'التأشيرات']],
    legal: '© 2026 قطاف — جميع الحقوق محفوظة.',
    spec: (s) => s, ct: CT_AR,
  },
  en: {
    dir: 'ltr', lang: 'en', out: 'remote-en.html',
    title: 'Remote jobs open from anywhere in the world | Qataf',
    desc: (a, t) => `${a} remote listings open from anywhere in the world, filtered by field and contract type, each with its company, source and original link. Last updated ${t}.`,
    h1: 'Remote jobs open from anywhere in the world',
    count: (a, m, t) => `${a} listings whose location says anywhere, worldwide or distributed, out of ${m} remote listings on the site · last updated ${t}`,
    recon: (w, r, u, tot) => `These are not counted inside any country figure, because their place is not one country. Site total: ${w} with a country + ${r} open from anywhere + ${u} with no stated place = ${tot} listings.`,
    fSpec: 'Filter by field', fCt: 'Filter by contract', all: (n) => `All listings (${n})`,
    where: 'Location in the listing:', noCompany: 'Company not named', noLoc: 'not stated',
    foot: 'Every link goes to the original listing at its source. The site submits nothing and never sends your CV anywhere.',
    back: 'Back to jobs', nav: 'Nearby pages',
    navItems: [['index-en.html', 'All jobs'], ['country-en.html', 'Jobs by country'], ['specialty-en.html', 'Jobs by field'], ['salaries-en.html', 'Salaries'], ['visa.html', 'Visas']],
    legal: '© 2026 Qataf — all rights reserved.',
    spec: (s) => SPEC_EN[s] || s, ct: CT_EN,
  },
  de: {
    dir: 'ltr', lang: 'de', out: 'de/remote.html',
    title: 'Remote-Jobs von überall auf der Welt | Qataf',
    desc: (a, t) => `${a} Remote-Stellen, die von überall auf der Welt offen sind, gefiltert nach Fachbereich und Vertragsart. Stand ${t}.`,
    h1: 'Remote-Jobs von überall auf der Welt',
    count: (a, m, t) => `${a} Stellen mit dem Ort „überall", „weltweit" oder „verteilt", von ${m} Remote-Stellen auf der Seite · Stand ${t}`,
    recon: (w, r, u, tot) => `Diese Stellen zählen in keiner Länderzahl mit, weil ihr Ort kein einzelnes Land ist. Gesamt: ${w} mit Land + ${r} von überall + ${u} ohne Ort = ${tot} Stellen.`,
    fSpec: 'Nach Fachbereich', fCt: 'Nach Vertragsart', all: (n) => `Alle Stellen (${n})`,
    where: 'Ort in der Anzeige:', noCompany: 'Firma nicht genannt', noLoc: 'nicht genannt',
    foot: 'Jeder Link führt zur Original-Anzeige bei der Quelle. Die Seite sendet nichts und schickt deinen Lebenslauf nirgendwohin.',
    back: 'Zurück zu den Jobs', nav: 'Nahe Seiten',
    navItems: [['de/index.html', 'Alle Jobs'], ['de/country.html', 'Jobs nach Land'], ['de/specialty.html', 'Jobs nach Fachbereich'], ['de/salaries.html', 'Gehälter'], ['visa.html', 'Visa']],
    legal: '© 2026 Qataf — alle Rechte vorbehalten.',
    spec: (s) => SPEC_EN[s] || s, ct: { fulltime: 'Vollzeit', parttime: 'Teilzeit', contract: 'Vertrag', temporary: 'Befristet', internship: 'Praktikum', freelance: 'Freiberuflich' },
  },
  es: {
    dir: 'ltr', lang: 'es', out: 'es/remote.html',
    title: 'Empleos remotos desde cualquier lugar del mundo | Qataf',
    desc: (a, t) => `${a} ofertas remotas abiertas desde cualquier lugar del mundo, filtradas por área y tipo de contrato. Actualizado ${t}.`,
    h1: 'Empleos remotos desde cualquier lugar del mundo',
    count: (a, m, t) => `${a} ofertas cuya ubicación dice «cualquier lugar», «mundial» o «distribuido», de ${m} ofertas remotas en el sitio · actualizado ${t}`,
    recon: (w, r, u, tot) => `Estas ofertas no cuentan en ningún país porque su lugar no es un solo país. Total del sitio: ${w} con país + ${r} desde cualquier lugar + ${u} sin ubicación = ${tot} ofertas.`,
    fSpec: 'Filtrar por área', fCt: 'Filtrar por contrato', all: (n) => `Todas las ofertas (${n})`,
    where: 'Ubicación en la oferta:', noCompany: 'Empresa no indicada', noLoc: 'no indicada',
    foot: 'Cada enlace lleva a la oferta original en su fuente. El sitio no envía nada ni manda tu currículum a ningún sitio.',
    back: 'Volver a empleos', nav: 'Páginas cercanas',
    navItems: [['es/index.html', 'Todos los empleos'], ['es/country.html', 'Empleos por país'], ['es/specialty.html', 'Empleos por área'], ['es/salaries.html', 'Salarios'], ['visa.html', 'Visados']],
    legal: '© 2026 Qataf — todos los derechos reservados.',
    spec: (s) => SPEC_EN[s] || s, ct: { fulltime: 'Jornada completa', parttime: 'Media jornada', contract: 'Contrato', temporary: 'Temporal', internship: 'Prácticas', freelance: 'Autónomo' },
  },
  fr: {
    dir: 'ltr', lang: 'fr', out: 'fr/remote.html',
    title: 'Emplois à distance depuis n’importe où dans le monde | Qataf',
    desc: (a, t) => `${a} offres à distance ouvertes depuis n’importe où dans le monde, filtrées par domaine et type de contrat. Mis à jour le ${t}.`,
    h1: 'Emplois à distance depuis n’importe où dans le monde',
    count: (a, m, t) => `${a} offres dont le lieu indique « n’importe où », « mondial » ou « distribué », sur ${m} offres à distance du site · mis à jour le ${t}`,
    recon: (w, r, u, tot) => `Ces offres ne comptent dans aucun pays, car leur lieu n’est pas un seul pays. Total du site : ${w} avec un pays + ${r} depuis n’importe où + ${u} sans lieu = ${tot} offres.`,
    fSpec: 'Par domaine', fCt: 'Par contrat', all: (n) => `Toutes les offres (${n})`,
    where: 'Lieu dans l’annonce :', noCompany: 'Entreprise non indiquée', noLoc: 'non indiqué',
    foot: 'Chaque lien mène à l’annonce d’origine chez sa source. Le site n’envoie rien et ne transmet jamais votre CV.',
    back: 'Retour aux emplois', nav: 'Pages proches',
    navItems: [['fr/index.html', 'Tous les emplois'], ['fr/country.html', 'Emplois par pays'], ['fr/specialty.html', 'Emplois par domaine'], ['fr/salaries.html', 'Salaires'], ['visa.html', 'Visas']],
    legal: '© 2026 Qataf — tous droits réservés.',
    spec: (s) => SPEC_EN[s] || s, ct: { fulltime: 'Temps plein', parttime: 'Temps partiel', contract: 'Contrat', temporary: 'Temporaire', internship: 'Stage', freelance: 'Indépendant' },
  },
  pt: {
    dir: 'ltr', lang: 'pt', out: 'pt/remote.html',
    title: 'Vagas remotas de qualquer lugar do mundo | Qataf',
    desc: (a, t) => `${a} vagas remotas abertas de qualquer lugar do mundo, filtradas por área e tipo de contrato. Atualizado em ${t}.`,
    h1: 'Vagas remotas de qualquer lugar do mundo',
    count: (a, m, t) => `${a} vagas cujo local diz «qualquer lugar», «mundial» ou «distribuído», de ${m} vagas remotas no site · atualizado em ${t}`,
    recon: (w, r, u, tot) => `Estas vagas não entram na contagem de nenhum país, porque o local não é um único país. Total do site: ${w} com país + ${r} de qualquer lugar + ${u} sem local = ${tot} vagas.`,
    fSpec: 'Por área', fCt: 'Por contrato', all: (n) => `Todas as vagas (${n})`,
    where: 'Local na vaga:', noCompany: 'Empresa não indicada', noLoc: 'não indicado',
    foot: 'Cada link leva à vaga original na fonte. O site não envia nada e nunca manda o seu currículo.',
    back: 'Voltar às vagas', nav: 'Páginas próximas',
    navItems: [['pt/index.html', 'Todas as vagas'], ['pt/country.html', 'Vagas por país'], ['pt/specialty.html', 'Vagas por área'], ['pt/salaries.html', 'Salários'], ['visa.html', 'Vistos']],
    legal: '© 2026 Qataf — todos os direitos reservados.',
    spec: (s) => SPEC_EN[s] || s, ct: { fulltime: 'Tempo integral', parttime: 'Meio período', contract: 'Contrato', temporary: 'Temporário', internship: 'Estágio', freelance: 'Autônomo' },
  },
  ru: {
    dir: 'ltr', lang: 'ru', out: 'ru/remote.html',
    title: 'Удалённая работа из любой точки мира | Qataf',
    desc: (a, t) => `${a} удалённых вакансий, открытых из любой точки мира, с фильтром по сфере и типу договора. Обновлено ${t}.`,
    h1: 'Удалённая работа из любой точки мира',
    count: (a, m, t) => `${a} вакансий с местом «в любом месте», «по всему миру» или «распределённо», из ${m} удалённых вакансий на сайте · обновлено ${t}`,
    recon: (w, r, u, tot) => `Эти вакансии не входят ни в одну страну, потому что их место — не одна страна. Всего на сайте: ${w} со страной + ${r} из любой точки + ${u} без места = ${tot} вакансий.`,
    fSpec: 'По сфере', fCt: 'По типу договора', all: (n) => `Все вакансии (${n})`,
    where: 'Место в объявлении:', noCompany: 'Компания не указана', noLoc: 'не указано',
    foot: 'Каждая ссылка ведёт на исходное объявление. Сайт ничего не отправляет и не передаёт ваше резюме.',
    back: 'К вакансиям', nav: 'Близкие страницы',
    navItems: [['ru/index.html', 'Все вакансии'], ['ru/country.html', 'Вакансии по странам'], ['ru/specialty.html', 'Вакансии по сферам'], ['ru/salaries.html', 'Зарплаты'], ['visa.html', 'Визы']],
    legal: '© 2026 Qataf — все права защищены.',
    spec: (s) => SPEC_EN[s] || s, ct: { fulltime: 'Полная занятость', parttime: 'Частичная занятость', contract: 'Договор', temporary: 'Временная', internship: 'Стажировка', freelance: 'Фриланс' },
  },
  zh: {
    dir: 'ltr', lang: 'zh', out: 'zh/remote.html',
    title: '可在世界任何地方远程办公的职位 | Qataf',
    desc: (a, t) => `${a} 个可在世界任何地方远程办公的职位，按领域和合同类型筛选。更新于 ${t}。`,
    h1: '可在世界任何地方远程办公的职位',
    count: (a, m, t) => `${a} 个地点写着“任何地方”“全球”或“分布式”的职位，网站共有 ${m} 个远程职位 · 更新于 ${t}`,
    recon: (w, r, u, tot) => `这些职位不计入任何国家，因为地点不是一个国家。网站总计：${w} 个有国家 + ${r} 个来自任何地方 + ${u} 个无地点 = ${tot} 个职位。`,
    fSpec: '按领域筛选', fCt: '按合同筛选', all: (n) => `全部职位（${n}）`,
    where: '职位中的地点：', noCompany: '未注明公司', noLoc: '未注明',
    foot: '每个链接都指向来源网站的原始职位。本站不提交任何申请，也不会发送你的简历。',
    back: '返回职位', nav: '相关页面',
    navItems: [['zh/index.html', '全部职位'], ['zh/country.html', '按国家'], ['zh/specialty.html', '按领域'], ['zh/salaries.html', '薪资'], ['visa.html', '签证']],
    legal: '© 2026 Qataf — 版权所有。',
    spec: (s) => SPEC_EN[s] || s, ct: { fulltime: '全职', parttime: '兼职', contract: '合同', temporary: '临时', internship: '实习', freelance: '自由职业' },
  },
  hi: {
    dir: 'ltr', lang: 'hi', out: 'hi/remote.html',
    title: 'दुनिया में कहीं से भी रिमोट नौकरियाँ | Qataf',
    desc: (a, t) => `${a} रिमोट नौकरियाँ जो दुनिया में कहीं से भी खुली हैं, क्षेत्र और अनुबंध के अनुसार. अद्यतन ${t}.`,
    h1: 'दुनिया में कहीं से भी रिमोट नौकरियाँ',
    count: (a, m, t) => `${a} नौकरियाँ जिनका स्थान «कहीं भी», «वैश्विक» या «वितरित» है, साइट की ${m} रिमोट नौकरियों में से · अद्यतन ${t}`,
    recon: (w, r, u, tot) => `ये नौकरियाँ किसी देश की गिनती में नहीं आतीं, क्योंकि इनका स्थान एक देश नहीं है. साइट कुल: ${w} देश के साथ + ${r} कहीं से भी + ${u} बिना स्थान = ${tot} नौकरियाँ.`,
    fSpec: 'क्षेत्र से छाँटें', fCt: 'अनुबंध से छाँटें', all: (n) => `सभी नौकरियाँ (${n})`,
    where: 'विज्ञापन में स्थान:', noCompany: 'कंपनी का नाम नहीं', noLoc: 'नहीं दिया',
    foot: 'हर लिंक स्रोत पर मूल विज्ञापन पर जाता है. साइट कुछ नहीं भेजती और आपका रिज़्यूमे कहीं नहीं भेजती.',
    back: 'नौकरियों पर वापस', nav: 'आसपास के पेज',
    navItems: [['hi/index.html', 'सभी नौकरियाँ'], ['hi/country.html', 'देश के अनुसार'], ['hi/specialty.html', 'क्षेत्र के अनुसार'], ['hi/salaries.html', 'वेतन'], ['visa.html', 'वीज़ा']],
    legal: '© 2026 Qataf — सर्वाधिकार सुरक्षित.',
    spec: (s) => SPEC_EN[s] || s, ct: { fulltime: 'पूर्णकालिक', parttime: 'अंशकालिक', contract: 'अनुबंध', temporary: 'अस्थायी', internship: 'इंटर्नशिप', freelance: 'फ्रीलांस' },
  },
  id: {
    dir: 'ltr', lang: 'id', out: 'id/remote.html',
    title: 'Lowongan remote dari mana saja di dunia | Qataf',
    desc: (a, t) => `${a} lowongan remote yang terbuka dari mana saja di dunia, disaring menurut bidang dan jenis kontrak. Diperbarui ${t}.`,
    h1: 'Lowongan remote dari mana saja di dunia',
    count: (a, m, t) => `${a} lowongan yang lokasinya «mana saja», «seluruh dunia», atau «tersebar», dari ${m} lowongan remote di situs · diperbarui ${t}`,
    recon: (w, r, u, tot) => `Lowongan ini tidak dihitung di negara mana pun, karena lokasinya bukan satu negara. Total situs: ${w} dengan negara + ${r} dari mana saja + ${u} tanpa lokasi = ${tot} lowongan.`,
    fSpec: 'Saring bidang', fCt: 'Saring kontrak', all: (n) => `Semua lowongan (${n})`,
    where: 'Lokasi di iklan:', noCompany: 'Perusahaan tidak disebut', noLoc: 'tidak disebut',
    foot: 'Setiap tautan menuju iklan asli di sumbernya. Situs ini tidak mengirim apa pun dan tidak pernah mengirim CV Anda.',
    back: 'Kembali ke lowongan', nav: 'Halaman terdekat',
    navItems: [['id/index.html', 'Semua lowongan'], ['id/country.html', 'Menurut negara'], ['id/specialty.html', 'Menurut bidang'], ['id/salaries.html', 'Gaji'], ['visa.html', 'Visa']],
    legal: '© 2026 Qataf — semua hak dilindungi.',
    spec: (s) => SPEC_EN[s] || s, ct: { fulltime: 'Penuh waktu', parttime: 'Paruh waktu', contract: 'Kontrak', temporary: 'Sementara', internship: 'Magang', freelance: 'Lepas' },
  },
  tr: {
    dir: 'ltr', lang: 'tr', out: 'tr/remote.html',
    title: 'Dünyanın her yerinden uzaktan işler | Qataf',
    desc: (a, t) => `${a} uzaktan ilan, dünyanın her yerinden açık; alan ve sözleşme türüne göre filtreli. Güncelleme ${t}.`,
    h1: 'Dünyanın her yerinden uzaktan işler',
    count: (a, m, t) => `${a} ilanın konumu «her yer», «dünya geneli» veya «dağıtık»; sitedeki ${m} uzaktan ilan arasından · güncelleme ${t}`,
    recon: (w, r, u, tot) => `Bu ilanlar hiçbir ülke sayısına girmez, çünkü konumları tek bir ülke değil. Site toplamı: ${w} ülkeli + ${r} her yerden + ${u} konumsuz = ${tot} ilan.`,
    fSpec: 'Alana göre', fCt: 'Sözleşmeye göre', all: (n) => `Tüm ilanlar (${n})`,
    where: 'İlandaki konum:', noCompany: 'Şirket belirtilmemiş', noLoc: 'belirtilmemiş',
    foot: 'Her bağlantı kaynağındaki orijinal ilana gider. Site hiçbir şey göndermez ve özgeçmişinizi hiçbir yere yollamaz.',
    back: 'İlanlara dön', nav: 'Yakın sayfalar',
    navItems: [['tr/index.html', 'Tüm ilanlar'], ['tr/country.html', 'Ülkeye göre'], ['tr/specialty.html', 'Alana göre'], ['tr/salaries.html', 'Maaşlar'], ['visa.html', 'Vizeler']],
    legal: '© 2026 Qataf — tüm hakları saklıdır.',
    spec: (s) => SPEC_EN[s] || s, ct: { fulltime: 'Tam zamanlı', parttime: 'Yarı zamanlı', contract: 'Sözleşmeli', temporary: 'Geçici', internship: 'Staj', freelance: 'Serbest' },
  },
  ur: {
    dir: 'rtl', lang: 'ur', out: 'ur/remote.html',
    title: 'دنیا میں کہیں سے بھی ریموٹ نوکریاں | Qataf',
    desc: (a, t) => `${a} ریموٹ نوکریاں جو دنیا میں کہیں سے بھی کھلی ہیں، شعبے اور معاہدے کے مطابق. تازہ کاری ${t}.`,
    h1: 'دنیا میں کہیں سے بھی ریموٹ نوکریاں',
    count: (a, m, t) => `${a} نوکریاں جن کا مقام «کہیں بھی»، «عالمی» یا «منتشر» ہے، سائٹ کی ${m} ریموٹ نوکریوں میں سے · تازہ کاری ${t}`,
    recon: (w, r, u, tot) => `یہ نوکریاں کسی ملک کی گنتی میں نہیں آتیں، کیونکہ ان کا مقام ایک ملک نہیں۔ سائٹ کا کل: ${w} ملک کے ساتھ + ${r} کہیں سے بھی + ${u} بغیر مقام = ${tot} نوکریاں۔`,
    fSpec: 'شعبے کے مطابق', fCt: 'معاہدے کے مطابق', all: (n) => `تمام نوکریاں (${n})`,
    where: 'اشتہار میں مقام:', noCompany: 'کمپنی کا نام نہیں', noLoc: 'درج نہیں',
    foot: 'ہر لنک اصل اشتہار کی طرف جاتا ہے۔ سائٹ کچھ نہیں بھیجتی اور آپ کا ریزیومے کہیں نہیں بھیجتی۔',
    back: 'نوکریوں پر واپس', nav: 'قریبی صفحات',
    navItems: [['ur/index.html', 'تمام نوکریاں'], ['ur/country.html', 'ملک کے مطابق'], ['ur/specialty.html', 'شعبے کے مطابق'], ['ur/salaries.html', 'تنخواہیں'], ['visa.html', 'ویزا']],
    legal: '© 2026 Qataf — جملہ حقوق محفوظ ہیں.',
    spec: (s) => SPEC_EN[s] || s, ct: { fulltime: 'مکمل وقت', parttime: 'جزوی وقت', contract: 'معاہدہ', temporary: 'عارضی', internship: 'انٹرنشپ', freelance: 'فری لانس' },
  },
};

const remoteAll = jobs.filter((j) => j.r);
const anywhere = jobs.filter((j) => (j.m || []).includes(ANYWHERE));
const n = (x) => Number(x).toLocaleString('en-US');
const esc = (s) => String(s || '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const arDate = (iso) => { const t = new Date(iso); const p = (x) => String(x).padStart(2, '0'); return `${p(t.getUTCDate())}/${p(t.getUTCMonth() + 1)}/${t.getUTCFullYear()}`; };
const today = arDate(d.generatedAt);

const specCount = new Map();
for (const j of anywhere) specCount.set(j.specAr || 'تخصصات أخرى', (specCount.get(j.specAr || 'تخصصات أخرى') || 0) + 1);
const specs = [...specCount.entries()].sort((a, b) => b[1] - a[1]);

const ctCount = new Map();
for (const j of anywhere) if (j.ct) ctCount.set(j.ct, (ctCount.get(j.ct) || 0) + 1);
const cts = [...ctCount.entries()].sort((a, b) => b[1] - a[1]);

function page(code) {
  const t = S[code];
  if (!t) throw new Error('no strings for ' + code);
  const homeFor = code === 'ar' ? 'index.html' : code === 'en' ? 'index-en.html' : `${code}/index.html`;
  const card = (j) => `<li class="job">
  <a class="job-t" href="${esc(j.url || j.lg || '#')}" rel="nofollow noopener" target="_blank">${esc(j.t)}</a>
  <p class="job-m">${esc(j.c || t.noCompany)} · ${esc(t.spec(j.specAr || ''))}${j.ct && t.ct[j.ct] ? ' · ' + t.ct[j.ct] : ''}</p>
  <p class="job-l">${t.where} ${esc(j.loc || t.noLoc)}</p>
</li>`;
  const chips = (list, base) => list.map(([k, c]) => `<a class="chip" href="${base}${encodeURIComponent(k)}">${esc(k)} (${n(c)})</a>`).join(' ');
  const specChips = chips(specs.map(([k, c]) => [t.spec(k), c]), `${homeFor}?remote=1&spec=`);
  const ctChips = chips(cts.map(([k, c]) => [t.ct[k] || k, c]), `${homeFor}?remote=1&ct=`);
  const alts = LANGS.map((l) => {
    const href = l === 'ar' ? `${SITE}/remote.html` : l === 'en' ? `${SITE}/remote-en.html` : `${SITE}/${l}/remote.html`;
    return `<link rel="alternate" hreflang="${l}" href="${href}">`;
  }).join('');
  const canon = code === 'ar' ? `${SITE}/remote.html` : code === 'en' ? `${SITE}/remote-en.html` : `${SITE}/${code}/remote.html`;
  const navItems = t.navItems.map(([h, l]) => `<li><a href="${h}">${esc(l)}</a></li>`).join('');

  return `<!DOCTYPE html>
<html lang="${t.lang}" dir="${t.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.desc(n(anywhere.length), today))}">
<link rel="canonical" href="${canon}">
${alts}<link rel="alternate" hreflang="x-default" href="${SITE}/remote.html">
<link rel="stylesheet" href="${SITE}/brand/identity.css?v=26">
<link rel="stylesheet" href="${SITE}/style.css?v=103">
<style>
.page{max-width:64rem;margin:0 auto;padding:1.2rem}
.head h1{font-size:1.6rem;margin:.4rem 0}
.count{color:#5b6472;font-size:.95rem}
.chips{display:flex;flex-wrap:wrap;gap:.4rem;margin:1rem 0}
.chip{border:1px solid #dfe5ec;border-radius:999px;padding:.25rem .7rem;font-size:.9rem;text-decoration:none;color:inherit}
.jobs{list-style:none;padding:0;margin:1rem 0;display:grid;gap:.7rem}
.job{border:1px solid #e6e8ec;border-radius:12px;padding:.7rem .9rem}
.job-t{font-weight:600;text-decoration:none;color:inherit}
.job-m,.job-l{margin:.2rem 0 0;font-size:.88rem;color:#5b6472}
h2{font-size:1.05rem;margin:1.6rem 0 .4rem}
</style>
</head>
<body>
<main class="page">
  <nav class="topbar">
    <a class="brand" href="${SITE}/"><img class="brand-mark" src="${SITE}/brand/mark.svg" alt="" width="22" height="22"><span>Qataf</span></a>
    <a class="btn chip" href="${homeFor}">${esc(t.back)}</a>
  </nav>
  <header class="head">
    <h1>${esc(t.h1)}</h1>
    <p class="count">${esc(t.count(n(anywhere.length), n(remoteAll.length), today))}</p>
    <p class="count">${esc(t.recon(n(d.stats.withCountry), n(d.stats.remoteAnywhere), n(d.stats.unspecified), n(d.stats.total)))}</p>
  </header>

  <h2>${esc(t.fSpec)}</h2>
  <div class="chips">${specChips}</div>

  <h2>${esc(t.fCt)}</h2>
  <div class="chips">${ctChips}</div>

  <h2>${esc(t.all(n(anywhere.length)))}</h2>
  <ul class="jobs">
${anywhere.map(card).join('\n')}
  </ul>
  <p class="count">${esc(t.foot)}</p>
</main>
<div class="legal-notice" dir="auto" style="max-width:1100px;margin:26px auto 18px;padding:0 16px;font:400 12px/1.7 system-ui,-apple-system,'Segoe UI',Tahoma,sans-serif;color:#8a8f99;text-align:center;line-height:1.7">${esc(t.legal)}</div>
<nav class="relatednav" aria-label="${esc(t.nav)}" style="margin:2rem auto;max-width:60rem;padding:1rem 1.2rem;border-top:1px solid #dfe5ec"><h2 style="font-size:1.05rem;margin:0 0 .6rem">${esc(t.nav)}</h2><ul style="list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(15rem,1fr));gap:.3rem 1.2rem;font-size:.95rem">${navItems}</ul></nav>
</body>
</html>
`;
}

let written = 0;
for (const code of LANGS) {
  const t = S[code];
  const out = path.join(HERE, t.out);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, page(code));
  written++;
}
console.log(`remote pages: ${written} languages · ${anywhere.length} listings · ${specs.length} fields · ${cts.length} contract types`);
