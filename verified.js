/* الشركات الموثّقة: تُملأ يدوياً بعد تحقق فعلي، ولا تُمنح لأي شركة تلقائياً.
   الشرط الوحيد الآن: موقع الشركة على دومينها يعرض إيميل تواصل بنفس الدومين، ويتحقق منه فريق الموقع.
   مفتاح كل شركة هو الدومين (بدون www). القائمة الفاضية = مفيش أي علامة على الموقع. */
window.VERIFIED = {
  note: 'verified by a contact email published on the company own domain',
  companies: {
    'stripe.com': { at: '2026-12-08', method: 'domain_email', email: 'sales@stripe.com', source: 'https://stripe.com/contact', names: ['stripe'] },
    'brex.com': { at: '2026-12-08', method: 'domain_email', email: 'press@brex.com', source: 'https://www.brex.com/contact', names: ['brex'] }
  }
};

/* شكل العلامة: دائرة مصمتة بداخلها صح أبيض، تُرسم هنا مرة واحدة ويستخدمها كل مكان.
   شكل عام متعارف عليه، وليس نسخة من شعار أي منصة. */
window.VERIFIED_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="11.2" fill="currentColor"/><path d="M6.9 12.4l3.3 3.2 6.9-7.2" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
window.verifiedMarkHTML = function (why, word, small) {
  var w = word ? '<span class="mark-word">' + word + '</span>' : '';
  return window.VERIFIED_ICON + w;
};
/* الشركات الموثّقة: تُملأ يدوياً بعد تحقق فعلي، ولا تُمنح لأي شركة تلقائياً.
   الشرط الوحيد الآن: موقع الشركة على دومينها يعرض إيميل تواصل بنفس الدومين، ويتحقق منه فريق الموقع.
   مفتاح كل شركة هو الدومين (بدون www). القائمة الفاضية = مفيش أي علامة على الموقع. */
window.VERIFIED = {
  note: 'verified by a contact email published on the company own domain',
  companies: {
    'stripe.com': { at: '2026-12-08', method: 'domain_email', email: 'sales@stripe.com', source: 'https://stripe.com/contact', names: ['stripe'] },
    'brex.com': { at: '2026-12-08', method: 'domain_email', email: 'press@brex.com', source: 'https://www.brex.com/contact', names: ['brex'] }
  }
};
