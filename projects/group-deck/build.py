#!/usr/bin/env python3
"""Check a Debenhams Group deck, then pack it into one self-contained .html file.

    python3 build.py <deck folder>                 check, then write <deck folder>.html beside it
    python3 build.py <deck folder> out/name.html   check, then write to that path
    python3 build.py <deck folder> --check         check only

The packed file holds the styles, the engine, the fonts, the logos and every local picture,
so it opens anywhere, offline, and can be emailed or put on a shared drive.

Checks (no browser needed): the house rules a deck must keep. ERROR stops the build, WARN does not.
Needs Python 3.8 or later, standard library only.
"""
import base64
import mimetypes
import os
import re
import sys
from html.parser import HTMLParser

LAYOUTS = ['cover', 'agenda', 'section', 'brands', 'statement', 'facts', 'media', 'points', 'two', 'three', 'kpis', 'chart',
           'stats', 'table', 'roadmap', 'timeline', 'stack', 'phones', 'screens', 'brand', 'quote', 'asks', 'close']
TITLE_MAX = 42          # Antonio 96 on one line across the slide
TITLE_MAX_NARROW = 24   # layouts with phones beside the title
DISPLAY_MAX = 20        # Antonio 200, per line
PLACEHOLDER = re.compile(r"\b00[%MK]|£00|\b0\.0s\b|00\.00\.|\b00 Month\b|Month 2027|Name Surname|Initiative name|Owner name|Milestone name|"
                         r"What the figure measures|What it measures|Label for the figure|Example data|Lead-in words|Workstream (one|two|three|four|five)\b|"
                         r"One line on what this part covers|Title in two lines|Section title|Area or audience|Picture, \d+ x \d+")
MIME = {'.woff2': 'font/woff2', '.woff': 'font/woff', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
        '.png': 'image/png', '.webp': 'image/webp', '.gif': 'image/gif', '.avif': 'image/avif'}


def is_local(u):
    return not re.match(r'^\s*(data:|https?:|//|#|blob:|about:|mailto:)', u)


def data_uri(path):
    ext = os.path.splitext(path)[1].lower()
    mime = MIME.get(ext) or mimetypes.guess_type(path)[0] or 'application/octet-stream'
    with open(path, 'rb') as f:
        return 'data:%s;base64,%s' % (mime, base64.b64encode(f.read()).decode('ascii'))


# ---------------------------------------------------------------- checks
class Deck(HTMLParser):
    """Walks the deck and collects, per slide, what the checks need."""

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.slides = []      # {n, cls, layout, title, display[], text[], logos[], imgs[], styles[]}
        self.cur = None
        self.depth = 0        # depth inside the current slide
        self.stack = []       # (tag, classes) inside the current slide
        self.style_blocks = 0
        self.in_ignored = 0   # inside <script>/<style>/<aside class="notes">
        self.footer = None

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        cls = (a.get('class') or '').split()
        if tag == 'body':
            self.footer = a.get('data-footer')
        if tag == 'style':
            self.style_blocks += 1
        if tag == 'section' and 'slide' in cls:  # slides never nest, so this always starts a new one
            self.in_ignored = 0
            self.cur = {'n': len(self.slides) + 1, 'cls': cls, 'layout': a.get('data-layout', ''), 'title': '', 'display': [''],
                        'text': [], 'logos': [], 'imgs': [], 'styles': []}
            self.slides.append(self.cur)
            self.depth = 0
            self.stack = []
            return
        if self.cur is None:
            return
        if tag == 'br':
            if any('display' in c for _, c in self.stack):
                self.cur['display'].append('')
            return
        if tag in ('img', 'input', 'hr', 'meta', 'link', 'col', 'source'):
            if tag == 'img':
                self.cur['imgs'].append(a.get('src') or '')
            if a.get('style'):
                self.cur['styles'].append(a['style'])
            return
        self.stack.append((tag, cls))
        if tag in ('script', 'style') or 'notes' in cls:
            self.in_ignored += 1
        if a.get('data-logo') is not None:
            self.cur['logos'].append(a['data-logo'])
        if a.get('style'):
            self.cur['styles'].append(a['style'])

    def handle_endtag(self, tag):
        if self.cur is None or tag in ('br', 'img', 'input', 'hr', 'meta', 'link', 'col', 'source'):
            return
        if tag == 'section':
            self.cur = None
            self.stack = []
            self.in_ignored = 0
            return
        tags = [t for t, _ in self.stack]
        if tag not in tags:
            return
        cut = len(tags) - 1 - tags[::-1].index(tag)  # close this tag and anything left open inside it
        for t, cls in self.stack[cut:]:
            if t in ('script', 'style') or 'notes' in cls:
                self.in_ignored -= 1
        del self.stack[cut:]

    def handle_data(self, data):
        if self.cur is None or self.in_ignored:
            return
        if not data.strip():
            return
        self.cur['text'].append(data)
        classes = [c for _, cl in self.stack for c in cl]
        if 'title' in classes:
            self.cur['title'] += data
        if 'display' in classes:
            self.cur['display'][-1] += data


def check(html, base):
    errors, warns = [], []
    d = Deck()
    d.feed(html)
    logo_keys = set()
    lp = os.path.join(base, 'logos.css')
    if os.path.isfile(lp):
        with open(lp, encoding='utf8') as f:
            logo_keys = set(re.findall(r'data-logo="([a-z-]+)"\]', f.read()))
    for req in ('deck.css', 'deck.js', 'logos.css', 'fonts.css'):
        if not os.path.isfile(os.path.join(base, req)):
            errors.append('%s is missing from the deck folder. Copy the whole template folder, not only index.html.' % req)
    if not d.slides:
        errors.append('No slides found. Each slide is <section class="slide l-NAME"> inside <div class="deck-stage">.')
    if d.style_blocks:
        errors.append('The deck has its own <style> block. Decks use the template\'s layouts only: remove it and use a layout from the list.')
    if d.slides and 'l-cover' not in d.slides[0]['cls']:
        warns.append('Slide 01 is not a cover (l-cover).')
    for s in d.slides:
        where = 'Slide %02d%s' % (s['n'], (' (' + s['layout'] + ')') if s['layout'] else '')
        ls = [c[2:] for c in s['cls'] if c.startswith('l-')]
        if not ls:
            errors.append('%s has no layout class. Use one of: %s.' % (where, ', '.join('l-' + x for x in LAYOUTS)))
        for l in ls:
            if l not in LAYOUTS:
                errors.append('%s uses an unknown layout "l-%s". Use one of: %s.' % (where, l, ', '.join('l-' + x for x in LAYOUTS)))
        text = ' '.join(s['text'])
        if chr(0xB7) in text or chr(0x2022) in text:  # middle dot, bullet
            errors.append('%s has a middle dot or bullet character in its text. Separate with a comma, a new line or a gap instead.' % where)
        t = ' '.join(s['title'].split())
        limit = TITLE_MAX_NARROW if 'l-stats' in s['cls'] else TITLE_MAX
        if len(t) > limit:
            errors.append('%s title is %d characters ("%s"). The limit for this layout is %d, on one line.' % (where, len(t), t, limit))
        for line in s['display']:
            line = ' '.join(line.split())
            if len(line) > DISPLAY_MAX:
                errors.append('%s big title line "%s" is %d characters. The limit is %d a line: break it with <br> or shorten it.' % (where, line, len(line), DISPLAY_MAX))
        if len([x for x in s['display'] if x.strip()]) > 3:
            errors.append('%s big title has more than 3 lines.' % where)
        for k in s['logos']:
            if logo_keys and k not in logo_keys:
                errors.append('%s uses an unknown logo "%s". Logos: %s.' % (where, k, ', '.join(sorted(logo_keys))))
        for src in s['imgs']:
            if not src:
                errors.append('%s has an <img> with no src.' % where)
            elif is_local(src) and not os.path.isfile(os.path.join(base, src.split('?')[0])):
                errors.append('%s picture not found: %s' % (where, src))
            elif re.search(r'(^|/)img/(cover\.jpg|screens/(home|plp|pdp|bag)\.jpg)$', src):
                warns.append('%s still uses a template example picture (%s). Replace it with the real one or remove the slide.' % (where, src))
            elif not is_local(src) and not src.startswith('data:'):
                warns.append('%s picture is loaded from the web (%s). It will not show offline: save it into img/ and link it from there.' % (where, src[:60]))
        for st in s['styles']:
            if re.search(r'font-family|font-weight|font:|(^|;)\s*color\s*:|background(-color)?\s*:', st):
                errors.append('%s sets its own font or colour in a style attribute ("%s"). Use the template classes: Antonio Bold for titles and figures, Geologica Light and SemiBold for copy.' % (where, st[:60]))
        m = PLACEHOLDER.search(text)
        if m:
            warns.append('%s still has template placeholder text ("%s").' % (where, m.group(0)))
        if 'l-brands' in s['cls'] and len(s['logos']) != 18:
            warns.append('%s: the brand wall should hold the group logo and all 17 brands (18 logos), found %d.' % (where, len(s['logos'])))
    return errors, warns, len(d.slides)


# ---------------------------------------------------------------- pack
def inline_urls(css, base, missing, count):
    def sub(m):
        u = m.group(2).strip()
        if not is_local(u):
            return m.group(0)
        p = os.path.normpath(os.path.join(base, u.split('?')[0].split('#')[0]))
        if not os.path.isfile(p):
            missing.append(u)
            return m.group(0)
        count[0] += 1
        return 'url("%s")' % data_uri(p)
    return re.sub(r'url\(\s*(["\']?)([^)"\']+)\1\s*\)', sub, css)


def pack(html, base):
    missing, count = [], [0]
    html = re.sub(r'<!--(?!\[if).*?-->', '', html, flags=re.S)  # authoring comments are not needed in the shared file

    def link(m):
        href = re.search(r'href=["\']([^"\']+)["\']', m.group(0))
        if not href or 'stylesheet' not in m.group(0) or not is_local(href.group(1)):
            return m.group(0)
        p = os.path.join(base, href.group(1))
        if not os.path.isfile(p):
            missing.append(href.group(1))
            return m.group(0)
        with open(p, encoding='utf8') as f:
            css = inline_urls(f.read(), os.path.dirname(p), missing, count)
        count[0] += 1
        return '<style>\n' + css + '\n</style>'
    html = re.sub(r'<link\b[^>]*>', link, html)

    def script(m):
        src = m.group(1)
        if not is_local(src):
            return m.group(0)
        p = os.path.join(base, src)
        if not os.path.isfile(p):
            missing.append(src)
            return m.group(0)
        with open(p, encoding='utf8') as f:
            js = f.read().replace('</script', '<\\/script')
        count[0] += 1
        return '<script>\n' + js + '\n</script>'
    html = re.sub(r'<script\b[^>]*\bsrc=["\']([^"\']+)["\'][^>]*>\s*</script>', script, html)

    def media(m):
        src = m.group(3)
        if not is_local(src):
            return m.group(0)
        p = os.path.normpath(os.path.join(base, src.split('?')[0]))
        if not os.path.isfile(p):
            missing.append(src)
            return m.group(0)
        count[0] += 1
        return m.group(1) + m.group(2) + data_uri(p) + m.group(2)
    html = re.sub(r'(<(?:img|source|video)\b[^>]*?\b(?:src|poster)=)(["\'])([^"\']+)\2', media, html)

    def style_attr(m):
        return m.group(1) + inline_urls(m.group(2), base, missing, count) + m.group(3)
    html = re.sub(r'(\bstyle=")([^"]*url\([^"]*)(")', style_attr, html)
    return html, missing, count[0]


def main(argv):
    args = [a for a in argv if not a.startswith('--')]
    only_check = '--check' in argv
    if not args:
        print(__doc__)
        return 2
    src = args[0]
    index = src if src.endswith('.html') else os.path.join(src, 'index.html')
    if not os.path.isfile(index):
        print('ERROR  No deck found at %s (expected a folder holding index.html).' % index)
        return 2
    base = os.path.dirname(os.path.abspath(index))
    with open(index, encoding='utf8') as f:
        html = f.read()

    errors, warns, n = check(html, base)
    for w in warns:
        print('WARN   ' + w)
    for e in errors:
        print('ERROR  ' + e)
    print('Checked %d slides: %d %s, %d %s.' % (n, len(errors), 'error' if len(errors) == 1 else 'errors', len(warns), 'warning' if len(warns) == 1 else 'warnings'))
    if errors:
        print('Not built. Fix the errors and run again.')
        return 1
    if only_check:
        return 0

    out = args[1] if len(args) > 1 else os.path.join(os.path.dirname(base), os.path.basename(base) + '.html')
    packed, missing, count = pack(html, base)
    if missing:
        for m in sorted(set(missing)):
            print('ERROR  File not found, so it could not be packed: ' + m)
        print('Not built.')
        return 1
    os.makedirs(os.path.dirname(os.path.abspath(out)) or '.', exist_ok=True)
    with open(out, 'w', encoding='utf8') as f:
        f.write(packed)
    mb = os.path.getsize(out) / 1e6
    print('Built %s (%.1f MB, %d files packed in).' % (out, mb, count))
    if mb > 20:
        print('WARN   Over 20 MB: too big for most email. Save the pictures smaller (JPEG, 1920 wide at most) and build again.')
    print('Open it in a browser. Add ?audit to the address to list any slide whose content does not fit.')
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
