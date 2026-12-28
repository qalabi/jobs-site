#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""بناء نسخ اللغات لقطاف (jobs-site).

المصدر: صفحات العربية (index.html, post.html, ...) + i18n/keys.json + i18n/cat.json
الناتج: dist/ — العربي في الجذر، الإنجليزي في *-en.html زي ما هو،
        وكل لغة موجودة في الكتالوج في مسار حقيقي /fr/ /de/ ...

قواعد:
  - <html lang dir> مكتوب في الملف (مش بعد الجافاسكريبت)
  - canonical self-referencing
  - hreflang متبادل للغات المتاحة بس (العربي + الإنجليزي + اللي في الكتالوج) + x-default = العربي
  - ?lang=xx يتحوّل لمسار اللغة
  - السايت ماب فيه بدائل اللغات

لما تخلص لغة جديدة: ضيفها في i18n/cat.json وابنِ تاني — الـhreflang بيتوسّع لوحده.
"""
import glob
import json
import os
import re
import shutil

ROOT = os.path.dirname(os.path.abspath(__file__))
DIST = os.path.join(ROOT, 'dist')
BASE = 'https://qalabi.github.io/jobs-site'
ALL_LANGS = ['ar', 'en', 'fr', 'es', 'de', 'pt', 'ru', 'zh', 'hi', 'id', 'tr', 'ur']
RTL = {'ar', 'ur'}
KEEP = {'.git', 'dist', 'i18n', 'node_modules'}

cat = json.load(open(os.path.join(ROOT, 'i18n', 'cat.json'), encoding='utf-8'))
try:
    cat_js = json.load(open(os.path.join(ROOT, 'i18n', 'cat-js.json'), encoding='utf-8'))
except Exception:
    cat_js = {}
try:
    js_ar = json.load(open(os.path.join(ROOT, 'i18n', 'js-ar.json'), encoding='utf-8'))
except Exception:
    js_ar = {}


def js_catalogue(lang):
    have = cat_js.get(lang, {})
    html = cat.get(lang, {})
    out = {}
    for k, v in js_ar.items():
        if k in have:
            out[k] = have[k]
        elif not v.get('args'):
            tr_ = html.get(re.sub(r'\s+', ' ', v.get('t', '')).strip())
            if tr_:
                out[k] = tr_
    return out
AVAILABLE = ['ar', 'en'] + [l for l in ALL_LANGS if l not in ('ar', 'en') and l in cat and cat[l]]


def pages():
    out = []
    for f in sorted(glob.glob(os.path.join(ROOT, '*.html'))):
        b = os.path.basename(f)
        if b.endswith('-en.html') or b == '404.html' or b == '404-en.html':
            continue
        out.append(b)
    return out


PAGES = pages()


def url(page, lang):
    stem = page[:-5] if page.endswith('.html') else page
    if lang == 'ar':
        return BASE + '/' if stem == 'index' else BASE + '/' + page
    if lang == 'en':
        return BASE + '/' + ('index-en.html' if stem == 'index' else stem + '-en.html')
    return BASE + '/' + lang + '/' + ('' if stem == 'index' else page)


def out_path(page, lang):
    stem = page[:-5]
    if lang == 'ar':
        return page
    if lang == 'en':
        return ('index' if stem == 'index' else stem) + '-en.html'
    return lang + '/' + page


def tr(text, lang):
    if lang in ('ar', 'en') or not text:
        return text
    key = re.sub(r'\s+', ' ', text).strip()
    if not key:
        return text
    v = cat.get(lang, {}).get(key)
    if v is None:
        return text
    lead = re.match(r'^\s*', text).group(0)
    trail = re.search(r'\s*$', text).group(0)
    return lead + v + trail


TOK = re.compile(r'(<script[\s\S]*?</script\s*>|<style[\s\S]*?</style\s*>|<!--[\s\S]*?-->|<[^>]+>)', re.I)
ATTRS = ('placeholder', 'aria-label', 'title', 'alt')
ASSET = re.compile(r'(?P<a>\b(?:href|src)=")(?P<u>(?:brand|img|desc|feeds|data)/[^"]*|[A-Za-z0-9_.-]+\.(?:css|js|json|svg|jpg|webp|png|webmanifest)(?:\?[^"]*)?)(?P<b>")')


def alts_js(page):
    return '{' + ','.join('"%s":"%s"' % (l, url(page, l)) for l in AVAILABLE) + '}'


EARLY = """<script>window.QA_ALTS=%(alts)s;window.QA_THIS='%(lang)s';
(function(){var q=null;try{q=new URLSearchParams(location.search).get('lang')}catch(e){}
if(q&&window.QA_ALTS[q]&&q!==window.QA_THIS){var u=window.QA_ALTS[q];var s=location.search.replace(/([?&])lang=[^&]*/,'').replace(/^[?&]/,'');location.replace(u+(s?'?'+s:'')+location.hash);}})();</script>"""


def fix_tag(tag, lang, page):
    if lang not in ('ar', 'en'):
        tag = ASSET.sub(lambda m: m.group('a') + '/jobs-site/' + m.group('u') + m.group('b'), tag)
        for p in PAGES:
            tag = tag.replace('href="%s"' % p, 'href="%s"' % url(p, lang))
        for p in PAGES:
            stem = p[:-5]
            if stem != 'index':
                tag = tag.replace('href="%s-en.html"' % stem, 'href="%s"' % url(p, 'en'))
    tag = tag.replace('href="index.html"', 'href="%s"' % url('index.html', lang))
    for p in PAGES:
        if p.endswith('index.html'):
            continue
        tag = tag.replace('href="%s"' % p, 'href="%s"' % url(p, lang))
    if lang not in ('ar', 'en'):
        for a in ATTRS:
            pat = re.compile(r'(\b%s=")([^"]*)"' % re.escape(a))

            def rep(m):
                return m.group(1) + tr(m.group(2), lang).replace('"', '&quot;') + '"'
            tag = pat.sub(rep, tag)
    return tag


def head_block(page, lang):
    out = ['<link rel="canonical" href="%s">' % url(page, lang)]
    for l in AVAILABLE:
        out.append('<link rel="alternate" hreflang="%s" href="%s">' % (l, url(page, l)))
    out.append('<link rel="alternate" hreflang="x-default" href="%s">' % url(page, 'ar'))
    return ''.join(out)




_ARDESC = {}


def _ar_desc(page):
    if page not in _ARDESC:
        h = open(os.path.join(ROOT, page), encoding='utf-8').read()
        m = re.search(r'<meta name="description" content="([^"]*)"', h)
        _ARDESC[page] = m.group(1) if m else ''
    return _ARDESC[page]



ATTR_TX = {"مثال: Germany، البرازيل، Japan": {"fr": "ex. Allemagne, Brésil, Japon", "es": "p. ej. Alemania, Brasil, Japón", "de": "z. B. Deutschland, Brasilien, Japan", "pt": "ex.: Alemanha, Brasil, Japão", "ru": "напр. Германия, Бразилия, Япония", "zh": "例如：德国、巴西、日本", "hi": "जैसे: जर्मनी, ब्राज़ील, जापान", "id": "mis. Jerman, Brasil, Jepang", "tr": "örn. Almanya, Brezilya, Japonya", "ur": "مثلاً: جرمنی، برازیل، جاپان"}, "مثال: engineer، nurse، مبيعات": {"fr": "ex. ingénieur, infirmier, ventes", "es": "p. ej. ingeniero, enfermero, ventas", "de": "z. B. Ingenieur, Pflegekraft, Vertrieb", "pt": "ex.: engenheiro, enfermeiro, vendas", "ru": "напр. инженер, медсестра, продажи", "zh": "例如：工程师、护士、销售", "hi": "जैसे: इंजीनियर, नर्स, बिक्री", "id": "mis. insinyur, perawat, penjualan", "tr": "örn. mühendis, hemşire, satış", "ur": "مثلاً: انجینئر، نرس، سیلز"}, "مثال: Berlin، Toronto": {"fr": "ex. Berlin, Toronto", "es": "p. ej. Berlín, Toronto", "de": "z. B. Berlin, Toronto", "pt": "ex.: Berlim, Toronto", "ru": "напр. Берлин, Торонто", "zh": "例如：柏林、多伦多", "hi": "जैसे: बर्लिन, टोरंटो", "id": "mis. Berlin, Toronto", "tr": "örn. Berlin, Toronto", "ur": "مثلاً: برلن، ٹورنٹو"}, "مثال: accountant، nurse": {"fr": "ex. comptable, infirmier", "es": "p. ej. contable, enfermero", "de": "z. B. Buchhalter, Pflegekraft", "pt": "ex.: contador, enfermeiro", "ru": "напр. бухгалтер, медсестра", "zh": "例如：会计、护士", "hi": "जैसे: अकाउंटेंट, नर्स", "id": "mis. akuntan, perawat", "tr": "örn. muhasebeci, hemşire", "ur": "مثلاً: اکاؤنٹنٹ، نرس"}, "Account / الحساب": {"fr": "Compte", "es": "Cuenta", "de": "Konto", "pt": "Conta", "ru": "Аккаунт", "zh": "账户", "hi": "खाता", "id": "Akun", "tr": "Hesap", "ur": "اکاؤنٹ"}, "إغلاق": {"fr": "Fermer", "es": "Cerrar", "de": "Schließen", "pt": "Fechar", "ru": "Закрыть", "zh": "关闭", "hi": "बंद करें", "id": "Tutup", "tr": "Kapat", "ur": "بند کریں"}, "نوع البحث": {"fr": "Type de recherche", "es": "Tipo de búsqueda", "de": "Suchtyp", "pt": "Tipo de busca", "ru": "Тип поиска", "zh": "搜索类型", "hi": "खोज का प्रकार", "id": "Jenis pencarian", "tr": "Arama türü", "ur": "تلاش کی قسم"}, "كندا / السعودية / ألمانيا...": {"fr": "Canada / Arabie saoudite / Allemagne…", "es": "Canadá / Arabia Saudita / Alemania…", "de": "Kanada / Saudi-Arabien / Deutschland…", "pt": "Canadá / Arábia Saudita / Alemanha…", "ru": "Канада / Саудовская Аравия / Германия…", "zh": "加拿大 / 沙特阿拉伯 / 德国…", "hi": "कनाडा / सऊदी अरब / जर्मनी…", "id": "Kanada / Arab Saudi / Jerman…", "tr": "Kanada / Suudi Arabistan / Almanya…", "ur": "کینیڈا / سعودی عرب / جرمنی…"}, "مثال: 15,000 جنيه / $800": {"fr": "ex. 15 000 EGP / 800 $", "es": "p. ej. 15.000 EGP / $800", "de": "z. B. 15.000 EGP / 800 $", "pt": "ex.: 15.000 EGP / US$ 800", "ru": "напр. 15 000 EGP / 800 $", "zh": "例如：15,000 EGP / 800 美元", "hi": "जैसे: 15,000 EGP / $800", "id": "mis. 15.000 EGP / $800", "tr": "örn. 15.000 EGP / 800 $", "ur": "مثلاً: 15,000 EGP / 800 ڈالر"}, "المهام، المتطلبات، والخبرة المطلوبة": {"fr": "Missions, exigences et expérience demandée", "es": "Tareas, requisitos y experiencia requerida", "de": "Aufgaben, Anforderungen und nötige Erfahrung", "pt": "Tarefas, requisitos e experiência exigida", "ru": "Обязанности, требования и нужный опыт", "zh": "职责、要求和所需经验", "hi": "काम, आवश्यकताएँ और ज़रूरी अनुभव", "id": "Tugas, persyaratan, dan pengalaman yang dibutuhkan", "tr": "Görevler, gereksinimler ve gereken deneyim", "ur": "ذمہ داریاں، تقاضے اور مطلوبہ تجربہ"}, "jobs@company.com أو رابط النموذج": {"fr": "jobs@company.com ou le lien du formulaire", "es": "jobs@company.com o el enlace del formulario", "de": "jobs@company.com oder der Formularlink", "pt": "jobs@company.com ou o link do formulário", "ru": "jobs@company.com или ссылка на форму", "zh": "jobs@company.com 或表单链接", "hi": "jobs@company.com या फ़ॉर्म लिंक", "id": "jobs@company.com atau tautan formulir", "tr": "jobs@company.com veya form bağlantısı", "ur": "jobs@company.com یا فارم کا لنک"}, "واتساب أو بريد": {"fr": "WhatsApp ou e-mail", "es": "WhatsApp o correo", "de": "WhatsApp oder E-Mail", "pt": "WhatsApp ou e-mail", "ru": "WhatsApp или почта", "zh": "WhatsApp 或电子邮件", "hi": "WhatsApp या ईमेल", "id": "WhatsApp atau email", "tr": "WhatsApp veya e-posta", "ur": "واٹس ایپ یا ای میل"}, "الخطاب": {"fr": "Lettre de motivation", "es": "Carta de presentación", "de": "Anschreiben", "pt": "Carta de apresentação", "ru": "Сопроводительное письмо", "zh": "求职信", "hi": "कवर लेटर", "id": "Surat lamaran", "tr": "Ön yazı", "ur": "کور لیٹر"}}


def localize_attrs(html, lang):
    for ar, table in ATTR_TX.items():
        v = table.get(lang)
        if v:
            html = html.replace('"%s"' % ar, '"%s"' % v)
    return html

def localize_meta(html, lang, page):
    if lang in ('ar', 'en'):
        return html
    table = cat.get(lang, {})
    ar = _ar_desc(page)
    def sub(m):
        v = table.get(m.group(2)) or table.get(ar) or m.group(2)
        return m.group(1) + v + m.group(3)
    LOC = {'fr':'fr_FR','es':'es_ES','de':'de_DE','pt':'pt_BR','ru':'ru_RU','zh':'zh_CN','hi':'hi_IN','id':'id_ID','tr':'tr_TR','ur':'ur_PK'}
    if lang in LOC:
        html = re.sub(r'<meta property="og:locale" content="[^"]*">',
                      '<meta property="og:locale" content="%s">' % LOC[lang], html)
        html = re.sub(r'<meta property="og:site_name" content="[^"]*">',
                      '<meta property="og:site_name" content="Qataf">', html)
    html = html.replace('"inLanguage": "ar"', '"inLanguage": "%s"' % lang)
    if ar:
        html = re.sub(r'"description": "[^"]*"', lambda m: '"description": "%s"' % table.get(ar, ar).replace('"', '\\"'), html, count=1)
    for pat in (r'(<meta name="description" content=")([^"]*)(")',
                r'(<meta property="og:description" content=")([^"]*)(")',
                r'(<meta property="og:title" content=")([^"]*)(")'):
        html = re.sub(pat, sub, html)
    return html

def render(page, lang):
    stem = page[:-5]
    src = os.path.join(ROOT, page if lang == 'ar' else ('index-en.html' if stem == 'index' else stem + '-en.html'))
    html = open(src, encoding='utf-8').read()

    # الترجمة للغات اللي مصدرها العربي
    if lang not in ('ar', 'en'):
        parts = TOK.split(html)
        for i, tok in enumerate(parts):
            if not tok or tok.startswith('<!--'):
                continue
            if tok.startswith('<'):
                parts[i] = fix_tag(tok, lang, page)
            else:
                parts[i] = tr(tok, lang)
        html = ''.join(parts)
    else:
        parts = TOK.split(html)
        for i, tok in enumerate(parts):
            if tok and tok.startswith('<') and not tok.startswith('<!--'):
                parts[i] = fix_tag(tok, lang, page)
        html = ''.join(parts)

    html = re.sub(r'<link rel="canonical"[^>]*>', '', html)
    html = re.sub(r'<link rel="alternate" hreflang="[^"]*"[^>]*>', '', html)
    if '<meta charset="utf-8">' in html:
        html = html.replace('<meta charset="utf-8">', '<meta charset="utf-8">' + head_block(page, lang), 1)
    else:
        html = html.replace('</head>', head_block(page, lang) + '</head>', 1)

    def fix_html_tag(mm):
        tag = mm.group(0)
        tag = re.sub(r'\blang="[^"]*"', 'lang="%s"' % lang, tag)
        tag = re.sub(r'\bdir="[^"]*"', 'dir="%s"' % ('rtl' if lang in RTL else 'ltr'), tag)
        return tag
    html = re.sub(r'<html\b[^>]*>', fix_html_tag, html, count=1)
    html = localize_meta(html, lang, page)
    html = localize_attrs(html, lang)

    extra = EARLY % {'alts': alts_js(page), 'lang': lang}
    if lang not in ('ar', 'en'):
        cat_js = json.dumps(cat.get(lang, {}), ensure_ascii=False, separators=(',', ':'))
        jsc = json.dumps(js_catalogue(lang), ensure_ascii=False, separators=(',', ':'))
        extra += ("<script>window.QA_FIXED_LANG='%s';window.QA_CAT=%s;window.QA_JS_CAT=%s;</script>"
                  "<script src=\"/jobs-site/qa-lang.js?v=2\" defer></script>") % (lang, cat_js, jsc)
    html = html.replace('</head>', extra + '</head>', 1)
    return html


def sitemap():
    out = ['<?xml version="1.0" encoding="UTF-8"?>',
           '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">']
    for page in PAGES:
        for lang in AVAILABLE:
            out.append('  <url><loc>%s</loc>' % url(page, lang))
            for l in AVAILABLE:
                out.append('    <xhtml:link rel="alternate" hreflang="%s" href="%s"/>' % (l, url(page, l)))
            out.append('    <xhtml:link rel="alternate" hreflang="x-default" href="%s"/>' % url(page, 'ar'))
            out.append('  </url>')
    out.append('</urlset>')
    return '\n'.join(out) + '\n'


def main():
    if os.path.isdir(DIST):
        shutil.rmtree(DIST)
    shutil.copytree(ROOT, DIST, ignore=shutil.ignore_patterns(*KEEP))
    for page in PAGES:
        for lang in AVAILABLE:
            dest = os.path.join(DIST, out_path(page, lang))
            os.makedirs(os.path.dirname(dest) or DIST, exist_ok=True)
            open(dest, 'w', encoding='utf-8').write(render(page, lang))
    open(os.path.join(DIST, 'sitemap.xml'), 'w', encoding='utf-8').write(sitemap())
    print('langs:', ','.join(AVAILABLE), '| pages:', len(PAGES), '| files:',
          sum(len(f) for _, _, f in os.walk(DIST)))


if __name__ == '__main__':
    main()
