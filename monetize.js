/* QFORM — نقطة استقبال طلبات المواقع.
   كل طلب بيتحفظ في شيت عند صاحب المواقع، وبيوصله بريد من حسابه هو نفسه.
   مفيش وسيط بريد تالت طرف، فمفيش سبام. */
var QFORM = (function () {
  var URL = 'https://script.google.com/macros/s/AKfycbw3fU9VHVd9YzD7nPCxQSh5SZqvLqXXOEkNzSjlmUiDmdhr5C62ba9LsJzamLESYcUy/exec';
  var T = 'qf-2026-9c41d7b2';
  function send(site, form, fields) {
    var f = {}, k;
    fields = fields || {};
    for (k in fields) {
      if (!Object.prototype.hasOwnProperty.call(fields, k)) continue;
      if (k === 'access_key' || k === 'from_name' || k === 'subject') continue;
      f[k] = fields[k];
    }
    var name = form || fields.subject || 'طلب جديد';
    return fetch(URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ t: T, site: site, form: name, fields: f })
    }).then(function (r) {
      if (!r.ok) return bad(r.status);
      return r.json().then(function (j) {
        var ok = !!(j && j.ok);
        return { ok: ok, status: r.status, json: function () { return Promise.resolve({ success: ok }); } };
      }, function () {
        /* رد مش JSON = ما اتأكدناوش إن الطلب وصل: مفيش «تم» من غير {"ok":true} */
        return { ok: false, status: r.status, json: function () { return Promise.resolve({ success: false }); } };
      });
    }).catch(function () { return bad(0); });
  }
  function bad(status) {
    return { ok: false, status: status, json: function () { return Promise.resolve({ success: false }); } };
  }
  return { send: send };
})();

/* ------------------------------------------------------------------
   إعدادات الربح في موقع الوظائف.
   كل شيء هنا مطفأ في الأصل: لا روابط شريك ولا إعلانات، حتى نضيف
   بيانات حقيقية من برنامج شريك حقيقي أو حساب AdSense باسم صاحب الموقع.
   لا يوجد في هذا الملف أي رابط وهمي ولا أي رقم حساب مزيف.

   لتشغيل الروابط التابعة لاحقاً:
     1) ضع في partners برنامجاً واحداً على الأقل: { id, name, param, value }.
     2) اربط مصدر الإعلان بالشريك في bySource، مثال: { adzuna: 'adzuna-aff' }.
     3) حوّل enabled إلى true. بعدها فقط يظهر رابط الشريك في بطاقة الإعلان،
        مع علامة تقول إن الرابط رابط شريك.

   لتشغيل AdSense لاحقاً (بعد موافقة صاحب الموقع وبحسابه):
     1) ضع client = 'ca-pub-...' ووحدة العرض في slots.
     2) حوّل enabled إلى true. قبل ذلك لا يُحمّل أي سكربت من جوجل إطلاقاً.
   ------------------------------------------------------------------ */
const MONETIZE = {
  affiliates: {
    enabled: false,
    partners: [],
    bySource: {}
  },
  adsense: {
    enabled: false,
    client: '',
    slots: { home: '' }
  },
  requests: {
    // مفتاح Web3Forms العام؛ عنوان الاستلام في حساب الخدمة، لا في هذا الملف.
    key: '8169150d-bd31-4844-a226-1fa0f63580bf',
    subjects: {
      services: 'طلب خدمة من موقع الوظائف',
      promote: 'طلب ترويج إعلان',
      provider: 'طلب نشر خدمة'
    }
  }
};
window.MONETIZE = MONETIZE;

function affiliateEnabled() {
  return !!(MONETIZE.affiliates.enabled && MONETIZE.affiliates.partners.length);
}

function affiliateFor(job) {
  if (!affiliateEnabled() || !job) return null;
  const id = MONETIZE.affiliates.bySource[job.src];
  const partner = id ? MONETIZE.affiliates.partners.find((p) => p.id === id) : null;
  if (!partner) return null;
  const raw = job.url || '';
  if (!/^https?:\/\//i.test(raw)) return null;
  try {
    const u = new URL(raw);
    if (partner.param && partner.value) u.searchParams.set(partner.param, partner.value);
    return { url: u.toString(), partner };
  } catch {
    return null;
  }
}

function partnerCards() {
  if (!affiliateEnabled()) return [];
  return MONETIZE.affiliates.partners.filter((p) => /^https?:\/\//i.test(p.url || ''));
}

function adsenseEnabled() {
  return !!(MONETIZE.adsense.enabled && MONETIZE.adsense.client);
}

function mountAds(host, slotKey) {
  if (!host) return false;
  if (!adsenseEnabled()) { host.hidden = true; return false; }
  const slot = MONETIZE.adsense.slots[slotKey] || '';
  if (!slot) { host.hidden = true; return false; }
  host.hidden = false;
  host.textContent = '';
  const ins = document.createElement('ins');
  ins.className = 'adsbygoogle';
  ins.style.display = 'block';
  ins.dataset.adClient = MONETIZE.adsense.client;
  ins.dataset.adSlot = slot;
  host.appendChild(ins);
  if (!document.querySelector('script[data-adsense]')) {
    const s = document.createElement('script');
    s.async = true;
    s.dataset.adsense = '1';
    s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + encodeURIComponent(MONETIZE.adsense.client);
    s.crossOrigin = 'anonymous';
    document.head.appendChild(s);
  }
  try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch { /* لا شيء */ }
  return true;
}

/* يبعت الطلب لخدمة النماذج بالمفتاح العام؛ مفيش بريد شخصي في الصفحة. */
async function requestSend(kind, lines) {
  const subject = (MONETIZE.requests.subjects[kind] || '') + ' — ' + location.hostname;
  const res = await QFORM.send('jobs-site', null, {
      access_key: MONETIZE.requests.key,
      from_name: 'قطاف',
      subject: subject,
      message: lines.join('\n')
    });
  let data = null;
  try { data = await res.json(); } catch { data = null; }
  if (!res.ok || !data || data.success !== true) throw new Error('request failed');
  return true;
}

window.MONETIZE_API = {
  affiliateEnabled,
  affiliateFor,
  partnerCards,
  adsenseEnabled,
  mountAds,
  requestSend
};
