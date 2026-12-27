/* قطاف — طبقة اللغات للمسارات الحقيقية (/fr/ /de/ …).
   الصفحة مترجمة في الـHTML من البناء، والطبقة دي بتترجم أي نص عربي بيطلعه
   الجافاسكريبت بعد الرسم (نفس فكرة سكينة وترددات).
   المفتاح هو النص العربي، والقيمة جاية من window.QA_CAT المضمّن في الصفحة. */
(function () {
  'use strict';
  var L = window.QA_FIXED_LANG;
  if (!L || L === 'ar') return;
  var CAT = window.QA_CAT || {};
  var RTL = (L === 'ur');
  function setDir() {
    document.documentElement.setAttribute('lang', L);
    document.documentElement.setAttribute('dir', RTL ? 'rtl' : 'ltr');
  }
  var SKIP = {SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEMPLATE: 1, TEXTAREA: 1};
  var store = new Map();
  function norm(s) { return s.replace(/\s+/g, ' ').trim(); }
  var MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  function tr(text) {
    var k = norm(text);
    if (!k) return text;
    var v = CAT[k];
    if (v !== undefined) {
      var lead = /^\s*/.exec(text)[0], trail = /\s*$/.exec(text)[0];
      return lead + v + trail;
    }
    var m = /^(.*\S)\s*(\([\d,.\s]+\))$/.exec(k);
    if (m && CAT[m[1]] !== undefined) {
      var lead2 = /^\s*/.exec(text)[0], trail2 = /\s*$/.exec(text)[0];
      return lead2 + CAT[m[1]] + ' ' + m[2] + trail2;
    }
    var out = text, changed = false;
    for (var i = 0; i < MONTHS.length; i++) {
      if (out.indexOf(MONTHS[i]) > -1 && CAT[MONTHS[i]]) {
        out = out.split(MONTHS[i]).join(CAT[MONTHS[i]]);
        changed = true;
      }
    }
    return changed ? out : text;
  }
  function apply() {
    setDir();
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {acceptNode: function (n) {
      var p = n.parentNode && n.parentNode.nodeName;
      if (SKIP[p]) return NodeFilter.FILTER_REJECT;
      return n.nodeValue && norm(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    }});
    while (w.nextNode()) {
      var n = w.currentNode;
      if (!store.has(n)) store.set(n, n.nodeValue);
      var o = store.get(n);
      var v = tr(o);
      if (v !== o && n.nodeValue !== v) n.nodeValue = v;
    }
    ['placeholder', 'aria-label', 'title', 'alt'].forEach(function (a) {
      var els = document.querySelectorAll('[' + a + ']');
      for (var i = 0; i < els.length; i++) {
        var el = els[i];
        if (!el.__qa) el.__qa = {};
        if (!(a in el.__qa)) el.__qa[a] = el.getAttribute(a);
        var o = el.__qa[a];
        if (!o) continue;
        var v = tr(o);
        if (v !== o) el.setAttribute(a, v);
      }
    });
  }
  function boot() {
    apply();
    [60, 300, 900, 2000, 3500, 6000, 9000].forEach(function (t) { setTimeout(apply, t); });
    if (window.MutationObserver) {
      new MutationObserver(function () { apply(); }).observe(document.body, {childList: true, subtree: true});
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
