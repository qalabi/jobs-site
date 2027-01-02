/* بابان + نوع الحساب: ملف مشترك بين الرئيسية ودليل الخدمات.
   بيتخزّن محليًا، وبيتكتب في بيانات الحساب وقت التسجيل من account.js. */
(function () {
  var KEY = 'qataf_intent';
  var OPTS = [
    { id: 'seeker',   ar: 'باحث عن عمل', en: 'Job seeker',       to: '#results' },
    { id: 'provider', ar: 'مقدّم خدمة',  en: 'Service provider', to: 'providers.html#register' },
    { id: 'employer', ar: 'صاحب عمل',    en: 'Employer',         to: 'post.html' },
    { id: 'client',   ar: 'عميل',        en: 'Client',           to: 'providers.html' }
  ];
  function get() { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } }
  function set(id) { try { localStorage.setItem(KEY, id); } catch (e) {} }
  function label(id) { var o = OPTS.filter(function (x) { return x.id === id; })[0]; return o ? o.ar : ''; }
  function hrefFor(id) { var o = OPTS.filter(function (x) { return x.id === id; })[0]; return o ? o.to : ''; }
  window.QATAF_INTENT = { KEY: KEY, OPTS: OPTS, get: get, set: set, label: label, hrefFor: hrefFor };

  function wire() {
    var cur = get();
    var nodes = document.querySelectorAll('[data-intent]');
    for (var i = 0; i < nodes.length; i++) {
      (function (b) {
        var id = b.getAttribute('data-intent');
        if (id === cur) b.classList.add('on');
        b.addEventListener('click', function () {
          set(id);
          var to = hrefFor(id);
          if (to === '#results') {
            var r = document.getElementById('results');
            if (r) r.scrollIntoView({ behavior: 'smooth' });
            return;
          }
          location.href = to;
        });
      })(nodes[i]);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire);
  else wire();
})();
