#!/usr/bin/env python3
"""Check a Debenhams Group deck, then pack it into one self-contained .html file.

    python3 build.py <deck folder>                 check the rules, then write <deck folder>.html beside it
    python3 build.py <deck folder> out/name.html   the same, written to that path
    python3 build.py <deck folder> --look          the same, then open the file in headless Chrome: list any slide whose
                                                   content does not fit, and save a picture of every slide to <deck folder>-look/
    python3 build.py <deck folder> --check         check the rules only

The packed file holds the styles, the engine, the fonts, the logos and every local picture,
so it opens anywhere, offline, and can be emailed or put on a shared drive.

ERROR stops the build. WARN does not. FIT (from --look) means content runs off a slide.
The rule check needs no browser. It does not measure whether content fits: --look does, or open the
packed file with ?audit on the end of its address.
Needs Python 3.8 or later, standard library only. --look needs Chrome, Edge or Chromium installed.
"""
import base64
import html as htmllib
import json
import mimetypes
import os
import re
import shutil
import subprocess
import sys
import tempfile
from html.parser import HTMLParser
from urllib.request import pathname2url

HERE = os.path.dirname(os.path.abspath(__file__))
LAYOUTS = ['cover', 'agenda', 'section', 'brands', 'statement', 'facts', 'media', 'points', 'two', 'three', 'kpis', 'chart',
           'stats', 'table', 'roadmap', 'timeline', 'stack', 'phones', 'screens', 'brand', 'quote', 'asks', 'close']
TITLE_MAX = 42          # Antonio 96 on one line across the slide
TITLE_MAX_NARROW = 24   # l-stats: two phones sit beside the title
DISPLAY_MAX = 14        # big titles (cover, section, close): characters a line
DISPLAY_LINES = 2
SAY_MAX = 140           # statement and quote
# layout: (class or tag to count, most allowed, what to call it)
LIMITS = {
    'agenda': [('li', 6, 'rows')],
    'facts': [('li', 4, 'points'), ('fact', 3, 'facts')],
    'media': [('li', 3, 'points')],
    'points': [('point', 4, 'points')],
    'two': [('col', 2, 'columns'), ('li', 8, 'points (4 a side)')],
    'three': [('col', 3, 'columns')],
    'kpis': [('kpi', 8, 'figures')],
    'chart': [('bar', 8, 'bars')],
    'stats': [('stat', 5, 'rows'), ('phone', 2, 'phones')],
    'table': [('tr', 8, 'rows (7 and the header)'), ('th', 5, 'columns')],
    'roadmap': [('rm-row', 7, 'lanes (6 and the header)')],
    'timeline': [('li', 5, 'milestones')],
    'stack': [('layer', 5, 'layers')],
    'phones': [('phone', 4, 'phones')],
    'brand': [('kpi', 3, 'figures'), ('phone', 1, 'phone')],
    'asks': [('ask', 3, 'cards')],
}
PLACEHOLDER = re.compile(r"\b00[%MK]|£00|\b0\.0s\b|00\.00\.|\b00 Month\b|Month 2027|Name Surname|Initiative name|Owner name|Milestone name|"
                         r"What it measures|Label for the figure|Example data|Lead-in words|Workstream (one|two|three|four|five)\b|"
                         r"\b(First|Second|Third|Fourth) (priority|theme)\b|Section title|Title and image|Area or audience|Picture, \d+ x \d+")
# template wording that is fine to keep in a real deck
KEEP = {'where we are', 'where we are going', 'how we get there', 'what we need', 'decisions we need',
        'paul aspen, chief technology officer', '16 december 2026'}
LAYOUT_TITLES = {'four points', 'two columns', 'three columns', 'six numbers', 'platform layers', 'four screens'}
MIME = {'.woff2': 'font/woff2', '.woff': 'font/woff', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
        '.png': 'image/png', '.webp': 'image/webp', '.gif': 'image/gif', '.avif': 'image/avif'}
VOID = ('br', 'img', 'input', 'hr', 'meta', 'link', 'col', 'source')
DOTS = (chr(0xB7), chr(0x2022))  # middle dot, bullet


def is_local(u):
    return not re.match(r'^\s*(data:|https?:|//|#|blob:|about:|mailto:)', u)


def norm(s):
    return ' '.join(s.split())


def data_uri(path):
    ext = os.path.splitext(path)[1].lower()
    mime = MIME.get(ext) or mimetypes.guess_type(path)[0] or 'application/octet-stream'
    with open(path, 'rb') as f:
        return 'data:%s;base64,%s' % (mime, base64.b64encode(f.read()).decode('ascii'))


# ---------------------------------------------------------------- read the deck
class Deck(HTMLParser):
    """Walks the deck and collects, per slide, what the checks need."""

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.slides = []
        self.cur = None
        self.stack = []        # (tag, classes) open inside the current slide
        self.style_blocks = 0
        self.in_notes = 0
        self.in_code = 0       # inside <script> or <style>
        self.in_title = False
        self.doc_title = ''
        self.footer = ''

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        cls = (a.get('class') or '').split()
        if tag == 'body':
            self.footer = a.get('data-footer') or ''
        if tag == 'title':
            self.in_title = True
        if tag == 'style':
            self.style_blocks += 1
        if tag == 'section' and 'slide' in cls:  # slides never nest, so this always starts a new one
            self.cur = {'n': len(self.slides) + 1, 'cls': cls, 'layout': a.get('data-layout', ''), 'title': '', 'display': [''], 'say': '',
                        'text': [], 'notes': [], 'logos': [], 'imgs': [], 'styles': [], 'count': {}}
            self.slides.append(self.cur)
            self.stack, self.in_notes, self.in_code = [], 0, 0
            return
        if self.cur is None:
            return
        for key in set(cls) | {tag}:
            self.cur['count'][key] = self.cur['count'].get(key, 0) + 1
        if a.get('style'):
            self.cur['styles'].append(a['style'])
        if tag == 'br':
            if any('display' in c for _, c in self.stack):
                self.cur['display'].append('')
            return
        if tag == 'img':
            self.cur['imgs'].append(a.get('src') or '')
        if tag in VOID:
            return
        self.stack.append((tag, cls))
        if tag in ('script', 'style'):
            self.in_code += 1
        if 'notes' in cls:
            self.in_notes += 1
        if a.get('data-logo') is not None:
            self.cur['logos'].append(a['data-logo'])

    def handle_endtag(self, tag):
        if tag == 'title':
            self.in_title = False
        if self.cur is None or tag in VOID:
            return
        if tag == 'section':
            self.cur, self.stack, self.in_notes, self.in_code = None, [], 0, 0
            return
        tags = [t for t, _ in self.stack]
        if tag not in tags:
            return
        cut = len(tags) - 1 - tags[::-1].index(tag)  # close this tag and anything left open inside it
        for t, cls in self.stack[cut:]:
            if t in ('script', 'style'):
                self.in_code -= 1
            if 'notes' in cls:
                self.in_notes -= 1
        del self.stack[cut:]

    def handle_data(self, data):
        if self.in_title:
            self.doc_title += data
        if self.cur is None or self.in_code or not data.strip():
            return
        if self.in_notes:
            self.cur['notes'].append(data)
            return
        self.cur['text'].append(data)
        classes = [c for _, cl in self.stack for c in cl]
        if 'title' in classes:
            self.cur['title'] += data
        if 'display' in classes:
            self.cur['display'][-1] += data
        if 'say' in classes:
            self.cur['say'] += data


def template_text():
    """Every line of wording in the untouched template, to spot placeholders left in a deck."""
    p = os.path.join(HERE, 'template', 'index.html')
    if not os.path.isfile(p):
        return set()
    d = Deck()
    with open(p, encoding='utf8') as f:
        d.feed(f.read())
    return {norm(t).lower() for s in d.slides for t in s['text'] if len(norm(t).split()) >= 3} - KEEP


# ---------------------------------------------------------------- the rules
def check(html, base):
    errors, warns = [], []
    d = Deck()
    d.feed(html)
    tpl = template_text()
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
    for what, text in (('The <title>', d.doc_title), ('The footer line (data-footer)', d.footer)):
        if any(c in text for c in DOTS):
            errors.append('%s has a middle dot or bullet character. Use a comma instead.' % what)
    if norm(d.doc_title).lower() == 'group deck template':
        warns.append('The <title> is still "Group deck template". Give the deck its own short name: it shows in the browser tab, the all-slides view and the PDF file name.')
    if d.slides and 'l-cover' not in d.slides[0]['cls']:
        warns.append('Slide 01 is not a cover (l-cover).')
    hi_total = 0
    for s in d.slides:
        where = 'Slide %02d%s' % (s['n'], (' (' + s['layout'] + ')') if s['layout'] else '')
        ls = [c[2:] for c in s['cls'] if c.startswith('l-')]
        if not ls:
            errors.append('%s has no layout class. Use one of: %s.' % (where, ', '.join('l-' + x for x in LAYOUTS)))
        for l in ls:
            if l not in LAYOUTS:
                errors.append('%s uses an unknown layout "l-%s". Use one of: %s.' % (where, l, ', '.join('l-' + x for x in LAYOUTS)))
            for key, most, label in LIMITS.get(l, []):
                got = s['count'].get(key, 0)
                if got > most:
                    errors.append('%s has %d %s. This layout holds %d at most: cut some or split the slide.' % (where, got, label, most))
        text = ' '.join(s['text'])
        if any(c in text for c in DOTS) or any(c in ' '.join(s['notes']) for c in DOTS):
            errors.append('%s has a middle dot or bullet character in its text or notes. Separate with a comma, a new line or a gap instead.' % where)
        t = norm(s['title'])
        limit = TITLE_MAX_NARROW if 'l-stats' in s['cls'] else TITLE_MAX
        if len(t) > limit:
            errors.append('%s title is %d characters ("%s"). The limit for this layout is %d, on one line.' % (where, len(t), t, limit))
        if t.lower() in LAYOUT_TITLES:
            warns.append('%s title is still the layout\'s name ("%s"). Write the point the slide makes.' % (where, t))
        lines = [norm(x) for x in s['display'] if x.strip()]
        for line in lines:
            if len(line) > DISPLAY_MAX:
                errors.append('%s big title line "%s" is %d characters. The limit is %d a line: shorten it. A long title goes in the tag or on its own statement slide.' % (where, line, len(line), DISPLAY_MAX))
        if len(lines) > DISPLAY_LINES:
            errors.append('%s big title has %d lines. The limit is %d.' % (where, len(lines), DISPLAY_LINES))
        if len(norm(s['say'])) > SAY_MAX:
            errors.append('%s statement is %d characters. The limit is %d: one sentence.' % (where, len(norm(s['say'])), SAY_MAX))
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
            if re.search(r'font-family|font-weight|font-size|font:|(^|;)\s*color\s*:|background(-color|-image)?\s*:', st):
                errors.append('%s sets its own font, size or colour in a style attribute ("%s"). Use the template classes only.' % (where, st[:60]))
        left = [norm(x) for x in s['text'] if norm(x).lower() in tpl]
        m = PLACEHOLDER.search(text)
        if left or m:
            warns.append('%s still has template placeholder text ("%s").' % (where, (left[0] if left else m.group(0))[:70]))
        if 'l-brands' in s['cls'] and len(s['logos']) != 18:
            warns.append('%s: the brand wall should hold the group logo and all 17 brands (18 logos), found %d.' % (where, len(s['logos'])))
        his = s['count'].get('hi', 0)
        hi_total += his
        if his > 1:
            warns.append('%s has %d things marked hi. One thing a slide may carry the accent.' % (where, his))
    lights = sum(1 for s in d.slides if 'light' in s['cls'])
    if len(d.slides) >= 6 and lights * 2 > len(d.slides):
        warns.append('%d of %d slides are light. The deck is black first: keep light for dense tables and charts.' % (lights, len(d.slides)))
    return errors, warns, len(d.slides)


# ---------------------------------------------------------------- pack into one file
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
        p = os.path.join(base, href.group(1).split('?')[0])  # links may carry a ?v= version stamp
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
        p = os.path.join(base, src.split('?')[0])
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


# ---------------------------------------------------------------- look at it (headless Chrome)
def find_chrome():
    cands = [os.environ.get('CHROME_PATH'),
             '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
             '/Applications/Chromium.app/Contents/MacOS/Chromium',
             '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
             '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser',
             r'C:\Program Files\Google\Chrome\Application\chrome.exe',
             r'C:\Program Files (x86)\Google\Chrome\Application\chrome.exe',
             r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe']
    cands += [shutil.which(n) for n in ('google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser', 'microsoft-edge', 'chrome')]
    for c in cands:
        if c and os.path.isfile(c):
            return c
    return None


def look(packed, slides, outdir):
    """Fit audit + one PNG per slide. Returns the list of fit issues, or None if no browser could be run."""
    chrome = find_chrome()
    if not chrome:
        print('LOOK   No Chrome, Edge or Chromium found on this machine, so the slides were not looked at.')
        print('       Ask the person to open the file with ?audit on the end of its address and report what it lists.')
        return None
    url = 'file://' + pathname2url(os.path.abspath(packed))
    os.makedirs(outdir, exist_ok=True)
    with tempfile.TemporaryDirectory() as profile:
        flags = [chrome, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--no-default-browser-check',
                 '--force-prefers-reduced-motion', '--force-device-scale-factor=1', '--window-size=1920,1080', '--user-data-dir=' + profile]
        try:
            dom = subprocess.run(flags + ['--virtual-time-budget=8000', '--dump-dom', url + '?audit&clean'],
                                 capture_output=True, text=True, timeout=180).stdout
            m = re.search(r'data-audit="([^"]*)"', dom)
            if not m:
                print('LOOK   The browser opened the deck but the fit audit did not run. Open the file with ?audit to check by eye.')
                return None
            issues = json.loads(htmllib.unescape(m.group(1)))
            shots = 0
            for k in range(1, slides + 1):
                png = os.path.join(outdir, 'slide-%02d.png' % k)
                subprocess.run(flags + ['--virtual-time-budget=5000', '--screenshot=' + png, url + '?clean#%d' % k],
                               capture_output=True, text=True, timeout=180)
                shots += os.path.isfile(png)
        except (OSError, subprocess.SubprocessError, ValueError) as e:
            print('LOOK   Could not run the browser (%s). Open the file with ?audit to check by eye.' % e)
            return None
    for i in issues:
        print('FIT    Slide %02d (%s): %s' % (i.get('slide', 0), i.get('layout', ''), i.get('issue', '')))
    print('Looked at %d slides in the browser: %s. Pictures of %d slides are in %s' % (
        slides, ('%d fit %s' % (len(issues), 'issue' if len(issues) == 1 else 'issues')) if issues else 'every slide fits', shots, outdir))
    print('Now open each picture and look: the audit measures overflow, it cannot judge whether a slide reads well.')
    return issues


def main(argv):
    args = [a for a in argv if not a.startswith('--')]
    only_check, want_look = '--check' in argv, '--look' in argv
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
    print('Rules checked on %d slides (layouts, counts, titles, fonts and colours, dots, logos, pictures, placeholders): %d %s, %d %s.' % (
        n, len(errors), 'error' if len(errors) == 1 else 'errors', len(warns), 'warning' if len(warns) == 1 else 'warnings'))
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
    if want_look:
        issues = look(out, n, os.path.splitext(os.path.abspath(out))[0] + '-look')
        return 1 if issues else 0
    print('Fit is not checked yet. Run again with --look, or open the file with ?audit on the end of its address.')
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
