/* وظائف — تسجيل العضوية في القايمة المشتركة لمجموعة مسار.
   نفس الحساب اللي على وظائف هو نفسه على مدقّق ونطاق وحِصن، لأنهم كلهم على نفس مشروع الهوية.
   الملف ده بيسجّل صف واحد في masar_members لما المستخدم يكون داخل، عشان بوابة مسار تعرف مواقعها. */
(function () {
  'use strict';
  var SB = 'https://looepytttvyowhtenmnp.supabase.co';
  var KEY = 'sb_publishable_plh7kOsXIUyhygzfOLwrGA_udznt6Df';
  var SESSION_KEY = 'sb-looepytttvyowhtenmnp-auth-token';
  var SITE = 'jobs';

  function readSession() {
    try {
      var raw = localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      var o = JSON.parse(raw);
      if (o && o.currentSession) o = o.currentSession;
      var tok = o && (o.access_token || (o.session && o.session.access_token));
      var user = o && (o.user || (o.session && o.session.user));
      if (!tok || !user) return null;
      return { at: tok, user: user };
    } catch (e) { return null; }
  }

  function join(s) {
    var row = [{ user_id: s.user.id, site: SITE, email: s.user.email, opt_in: true, confirmed: !!s.user.email_confirmed_at }];
    return fetch(SB + '/rest/v1/masar_members?on_conflict=user_id,site', {
      method: 'POST',
      headers: { apikey: KEY, Authorization: 'Bearer ' + s.at, 'Content-Type': 'application/json', Prefer: 'resolution=merge-duplicates' },
      body: JSON.stringify(row)
    }).catch(function () {});
  }

  function boot() {
    var s = readSession();
    if (s) join(s);
    window.addEventListener('storage', function (e) { if (e.key === SESSION_KEY) { var n = readSession(); if (n) join(n); } });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
