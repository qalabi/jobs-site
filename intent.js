/* نوع الحساب: بيتخزّن محليًا وبيتكتب في بيانات الحساب وقت التسجيل (account.js). */
(function () {
  var KEY = 'qataf_intent';
  var OPTS = [
    { id: 'seeker',     ar: 'باحث عن عمل',    to: '#results' },
    { id: 'company',    ar: 'شركة / صاحب عمل', to: 'post.html' },
    { id: 'craftsman',  ar: 'حرفي',           to: 'providers.html#register' },
    { id: 'freelancer', ar: 'فريلانسر',       to: 'freelance.html#register' }
  ];
  function get() { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } }
  function set(id) { try { localStorage.setItem(KEY, id); } catch (e) {} }
  function label(id) { var o = OPTS.filter(function (x) { return x.id === id; })[0]; return o ? o.ar : ''; }
  function hrefFor(id) { var o = OPTS.filter(function (x) { return x.id === id; })[0]; return o ? o.to : ''; }
  window.QATAF_INTENT = { KEY: KEY, OPTS: OPTS, get: get, set: set, label: label, hrefFor: hrefFor };
})();
