/* Fill the cover-letter fields from an uploaded CV. Fixed rules, no AI, nothing leaves the page. */
(function () {
  var LANG = 'ar';
  try { if (localStorage.getItem('jobs:lang:v1') === 'en') LANG = 'en'; } catch (e) {}
  function T(a, b) { return LANG === 'en' ? b : a; }

  var inp = document.getElementById('cvfile');
  if (!inp) return;
  var msg = document.getElementById('cvmsg'), lab = document.getElementById('cvlabel');
  if (lab) lab.textContent = T('ارفع سيرتك الذاتية (PDF أو نص) وهنملأ الخانات', 'Upload your CV (PDF or text) and we will fill the fields');
  function say(t) { if (msg) msg.textContent = t; }

  var HEADINGS = /^(الخبرة|الخبرات|خبرة العمل|التعليم|المؤهل|المؤهلات|الشهادات|المهارات|مهارات|اللغات|الملف الشخصي|نبذة|الملخص|المشاريع|الدورات|الاهتمامات|الوظائف|experience|work experience|education|qualifications|skills|languages|profile|summary|projects|courses|interests|employment)(?=[\\s:،,.\\-–]|$)/i;
  var HEAD_SPLIT = /(الخبرة|الخبرات|خبرة العمل|التعليم|المؤهل|المؤهلات|الشهادات|المهارات|مهارات|اللغات|الملف الشخصي|نبذة|الملخص|المشاريع|الدورات|الاهتمامات|الوظائف|Experience|Education|Qualifications|Skills|Languages|Profile|Summary|Projects|Courses|Interests|Employment)/g;
  var TITLES = ['محاسب', 'مهندس', 'مطور', 'مبرمج', 'مدير', 'أخصائي', 'اخصائي', 'فني', 'منسق', 'مسؤول', 'باحث', 'مصمم', 'معلم', 'مدرس', 'طبيب', 'ممرض', 'مندوب', 'سكرتير', 'محلل', 'مستشار', 'مساعد', 'رئيس', 'عامل', 'سائق', 'بائع', 'كاشير', 'مدخل بيانات',
    'Accountant', 'Engineer', 'Developer', 'Designer', 'Manager', 'Specialist', 'Analyst', 'Consultant', 'Teacher', 'Nurse', 'Sales', 'Coordinator', 'Officer', 'Supervisor', 'Technician', 'Clerk', 'Driver', 'Cashier', 'Administrator', 'Assistant'];
  var EMAIL = /[\w.+-]+@[\w-]+\.[\w.-]+/;
  var PHONE = /(?:\+|00)?\d[\d\s\-()]{6,}\d/;

  function clean(s) { return (s || '').replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, '').replace(/\s+/g, ' ').trim(); }

  // The PDF reader can return one flat line. Rebuild section lines around known headings.
  function segment(t) {
    var s = clean(t).replace(HEAD_SPLIT, '\n$1');
    s = s.replace(/((?:19|20)\d{2}\s*[-–—]\s*(?:(?:19|20)\d{2}|حتى الآن|present|now|الآن))/gi, '\n$1');
    return s.split(/\n+/).map(clean).filter(Boolean);
  }

  function findTitle(text) {
    var SEN = '(?:(?:Senior|Junior|Chief|Head|Lead|Principal|Deputy|أول|رئيس|كبير|مساعد|أقدم)\\s+)?';
    for (var i = 0; i < TITLES.length; i++) {
      var k = TITLES[i];
      var re = new RegExp('(?:^|[\\s،,|/])(' + SEN + k + '(?:\\s+[\\u0600-\\u06FF\\w]{2,15}(?:\\s+[\\u0600-\\u06FF\\w]{2,15})?)?)(?=[\\s،,|/]|$)', 'i');
      var m = text.match(re);
      if (m) return clean(m[1]).replace(/[،,.\-]+$/, '');
    }
    return '';
  }

  function yearsOf(text, lines) {
    var m = text.match(/(\d{1,2})\s*\+?\s*(?:years?|yrs?|سنة|سنوات|سنين)/i);
    if (m) return String(Math.min(50, parseInt(m[1], 10)));
    var src = (lines && expLines(lines).length) ? expLines(lines).join(' ') : text;
    var ys = (src.match(/(?:19|20)\d{2}/g) || []).map(Number).filter(function (y) { return y >= 1970 && y <= 2035; });
    if (ys.length >= 2) {
      var lo = Math.min.apply(null, ys), hi = Math.max.apply(null, ys);
      var d = hi - lo;
      if (d > 0 && d < 50) return String(d);
    }
    return '';
  }

  function expLines(lines) {
    var out = [], seen = false;
    for (var i = 0; i < lines.length; i++) {
      var L = lines[i];
      if (/^(التعليم|المؤهل|المؤهلات|الشهادات|education|qualifications)(?=[\\s:،,.\\-–]|$)/i.test(L)) break;
      if (/^(الخبرة|الخبرات|خبرة العمل|experience|work experience|employment)(?=[\\s:،,.\\-–]|$)/i.test(L)) { seen = true; continue; }
      if (/(?:19|20)\d{2}/.test(L)) out.push(L);
    }
    return out;
  }
  function companyOf(lines) {
    var exp = expLines(lines), best = '', bestYear = 0;
    for (var i = 0; i < exp.length; i++) {
      var L = exp[i];
      var yr = Math.max.apply(null, (L.match(/(?:19|20)\d{2}/g) || ['0']).map(Number));
      var m = L.match(/(?:في|بشركة|لشركة|at|with|for)\s+(?:شركة\s+|company\s+)?([^،,|·]{3,40})/i);
      if (m && yr >= bestYear) { bestYear = yr; best = clean(m[1]); }
    }
    if (best) {
      best = best.replace(/\s*(?:19|20)\d{2}[\s\S]*$/, '').replace(/\s+(?:من|to|until|حتى)\s+[\s\S]*$/i, '').trim();
      var CUT = TITLES.concat(['General', 'Senior', 'Junior', 'Chief', 'Head', 'Lead', 'Assistant', 'Deputy', 'مسؤول', 'مسئول', 'أول', 'رئيس']);
      var cutAt = -1;
      for (var j = 0; j < CUT.length; j++) {
        var at = best.indexOf(CUT[j]);
        if (at > 1 && (cutAt < 0 || at < cutAt)) cutAt = at;
      }
      if (cutAt > 1) best = best.slice(0, cutAt).trim();
      return best.replace(/[،,.\-]+$/, '');
    }
    var m2 = clean(lines.join(' ')).match(/(?:شركة|company)\s+([^،,|·]{3,40})/i);
    return m2 ? clean(m2[1]) : '';
  }

  function skillsOf(lines, flat) {
    var idx = -1;
    for (var i = 0; i < lines.length; i++) { if (/^(المهارات|مهارات|skills)(?=[\\s:،,.\\-–]|$)/i.test(lines[i])) { idx = i; break; } }
    var raw = '';
    if (idx >= 0) {
      raw = lines[idx].replace(/^(المهارات|مهارات|skills)\s*[:\-–]?\s*/i, '');
      if (!raw && lines[idx + 1]) raw = lines[idx + 1];
    } else {
      var m = flat.match(/(?:المهارات|skills)\s*[:\-–]?\s*([^.]{3,80})/i);
      if (m) raw = m[1];
    }
    if (!raw) return '';
    // cut anything after a heading word that leaked in
    raw = raw.split(HEADINGS)[0];
    var parts = raw.split(/[،,؛;\/|]+/).map(clean).filter(function (x) { return x.length > 1; });
    return parts.slice(0, 3).join(', ').slice(0, 90);
  }

  function extract(t) {
    var flat = clean(t);
    var lines = segment(t);
    var out = { name: '', title: '', company: '', years: '', skills: '', note: '' };

    // name + title: everything before the first contact detail or heading
    var head = flat.split(EMAIL)[0].split(PHONE)[0];
    var cut = head.search(/(الخبرة|التعليم|المهارات|اللغات|Experience|Education|Skills|Languages)/i);
    if (cut > 0) head = head.slice(0, cut);
    head = clean(head).replace(/[|•·]+/g, ' ').trim();
    var tt = findTitle(head);
    var namePart = head;
    if (tt) {
      var at = head.indexOf(tt);
      if (at > 0) { namePart = head.slice(0, at); out.title = tt; }
      else { out.title = tt; namePart = head.replace(tt, ''); }
    }
    namePart = clean(namePart).replace(/^[\s،,.\-]+|[\s،,.\-]+$/g, '');
    var words = namePart.split(' ').filter(Boolean);
    if (words.length >= 2 && words.length <= 5 && namePart.length >= 5 && namePart.length <= 40 && !/\d/.test(namePart)) {
      out.name = namePart;
    }
    if (!out.title) {
      // second line is often the job title
      for (var i = 1; i < Math.min(lines.length, 3); i++) {
        var c = lines[i];
        if (c && c.length <= 40 && !EMAIL.test(c) && !PHONE.test(c)) { out.title = c; break; }
      }
    }
    out.years = yearsOf(flat, lines);
    out.company = companyOf(lines);
    out.skills = skillsOf(lines, flat);
    return out;
  }



  var flagged = [];
  window.CVFLAGS = {
    active: function () { return flagged.length > 0; },
    reset: function () { flagged.forEach(function (i) { try { delete i.dataset.cvflag; } catch (e) {} }); flagged = []; }
  };
  function flag(input, hintId) {
    input.dataset.cvflag = '1';
    if (flagged.indexOf(input) < 0) flagged.push(input);
    var done = function () {
      input.removeEventListener('input', done);
      var h = document.getElementById(hintId);
      if (h && h.parentNode) h.parentNode.removeChild(h);
      delete input.dataset.cvflag;
      var i = flagged.indexOf(input);
      if (i >= 0) flagged.splice(i, 1);
      var form = document.getElementById('f');
      if (form) form.dispatchEvent(new Event('input', { bubbles: true }));
    };
    input.addEventListener('input', done);
  }

  function looksGarbled(t) {
    if (!t) return false;
    if (/[\uFB50-\uFEFF]/.test(t)) return true;
    if (/(^|\s)\S{20,}(\s|$)/.test(t)) return true;
    return false;
  }
  function reviewHint(input, isPdf, garbled, label) {
    if (!input || !input.parentNode) return;
    var id = 'cvh-' + (input.id || label);
    var old = document.getElementById(id);
    if (old) old.parentNode.removeChild(old);
    if (!isPdf) return;
    var d = document.createElement('div');
    d.id = id;
    d.style.cssText = 'font-size:12px;color:#8a6d3b;margin-top:4px';
    d.textContent = T('راجع ' + label + ' من الملف' + (garbled ? ' — النص المستخرج فيه حروف مقلوبة أو ملزوقة' : ' — النص جاي من PDF فممكن يكون فيه حروف مقلوبة'),
      'Check the ' + label + ' against the file' + (garbled ? ' — the extracted text has flipped or joined letters' : ' — it came from a PDF, so letters may be flipped'));
    var okBtn = document.createElement('button');
    okBtn.type = 'button';
    okBtn.textContent = T('راجعته ✓', 'Checked ✓');
    okBtn.style.cssText = 'margin-inline-start:8px;font-size:12px;padding:2px 8px;border:1px solid #d8cdb9;background:#fff;border-radius:6px;cursor:pointer';
    d.appendChild(okBtn);
    input.parentNode.insertBefore(d, input.nextSibling);
    flag(input, id);
    okBtn.addEventListener('click', function () {
      var h = document.getElementById(id);
      if (h && h.parentNode) h.parentNode.removeChild(h);
      delete input.dataset.cvflag;
      var i = flagged.indexOf(input);
      if (i >= 0) flagged.splice(i, 1);
      var form = document.getElementById('f');
      if (form) form.dispatchEvent(new Event('input', { bubbles: true }));
    });
  }

  function fill(boxes, val, i) {
    if (!boxes[i] || boxes[i].value || !val) return false;
    boxes[i].value = val;
    boxes[i].dispatchEvent(new Event('input', { bubbles: true }));
    return true;
  }

  inp.addEventListener('change', function () {
    var f = inp.files && inp.files[0];
    if (!f) return;
    if (!window.MQReader) { say(T('القارئ مش متحمّل، حدّث الصفحة وجرب تاني.', 'The reader did not load. Refresh and try again.')); return; }
    if (window.CVFLAGS) window.CVFLAGS.reset();
    say(T('بنقرا الملف…', 'Reading the file…'));
    MQReader.read(f).then(function (res) {
      if (!res || res.needsOcr || res.kind === 'image') { say(T('ده ملف صورة، محتاج تحويله نص (OCR). ارفع PDF أو نص.', 'That is an image file and needs text conversion (OCR). Upload a PDF or text file.')); return; }
      var t = res.text || '';
      if (!t.trim()) { say(T('الملف فاضي أو مش مقروء.', 'The file is empty or unreadable.')); return; }
      var d = extract(t);
      var boxes = document.querySelectorAll('#f input, #f textarea');
      var filled = [], missed = [];
      if (fill(boxes, d.name, 0)) filled.push(T('الاسم', 'name')); else if (!(boxes[0] && boxes[0].value) && !d.name) missed.push(T('الاسم', 'name'));
      if (fill(boxes, d.title, 1)) filled.push(T('المسمى', 'title')); else if (!(boxes[1] && boxes[1].value) && !d.title) missed.push(T('المسمى', 'title'));
      if (fill(boxes, d.company, 2)) filled.push(T('الشركة', 'company')); else if (!(boxes[2] && boxes[2].value) && !d.company) missed.push(T('الشركة', 'company'));
      if (fill(boxes, d.years, 3)) filled.push(T('سنوات الخبرة', 'years')); else if (!(boxes[3] && boxes[3].value) && !d.years) missed.push(T('سنوات الخبرة', 'years'));
      if (fill(boxes, d.skills, 4)) filled.push(T('المهارات', 'skills')); else if (!(boxes[4] && boxes[4].value) && !d.skills) missed.push(T('المهارات', 'skills'));
      var isPdf = /\.pdf$/i.test(f.name || '') || f.type === 'application/pdf';
      var garbled = looksGarbled(t);
      if (d.company) reviewHint(boxes[2], isPdf, garbled, T('اسم الشركة', 'company name'));
      if (d.title) reviewHint(boxes[1], isPdf, garbled, T('المسمى', 'job title'));
      if (window.CVFLAGS && window.CVFLAGS.active()) {
        var form0 = document.getElementById('f');
        if (form0) form0.dispatchEvent(new Event('input', { bubbles: true }));
      }
      var out = '';
      if (filled.length) out = T('اتعبّى: ' + filled.join('، ') + '.', 'Filled: ' + filled.join(', ') + '.');
      if (missed.length) out += (out ? ' ' : '') + T('مقدرتش أطلّع ' + missed.join('، ') + ' من الملف ده — اكتبها بنفسك، مش هخمّن.', 'Could not read ' + missed.join(', ') + ' from this file. Type them in yourself — I will not guess.');
      if (!filled.length && !missed.length) out = T('الخانات كانت مليانة أصلًا، سيبتها زي ما هي.', 'The fields were already filled, so I left them alone.');
      say(out);
    }).catch(function () { say(T('حصلت مشكلة في قراءة الملف.', 'Something went wrong reading the file.')); });
  });
})();
