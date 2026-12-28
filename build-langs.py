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
