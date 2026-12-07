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
