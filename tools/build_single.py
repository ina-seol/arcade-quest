#!/usr/bin/env python3
"""Build dist/ArcadeQuest_offline.html — one self-contained file (CSS, JS, content, images, fallback fonts).
Excluded on purpose: MakeCode runtime game previews (games/, ~25MB) and external MakeCode/docs links (need internet).
usage: python3 tools/build_single.py   (from project root)"""
import re, base64, os, json, glob
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
import sys
BOARD = '--board' in sys.argv
html = open('index.html', encoding='utf-8').read()
if BOARD:
    html = html.replace('<title>ARCADE QUEST : GAME DEVELOPER CAMP</title>', '<title>ARCADE QUEST : GAME DEVELOPER CAMP · BOARD EDITION</title>', 1)
def b64(path, mime): return 'data:%s;base64,%s' % (mime, base64.b64encode(open(path, 'rb').read()).decode())
def css(path):
    s = open(path, encoding='utf-8').read()
    return re.sub(r"url\('\.\./assets/fonts/([\w\-]+\.woff2)'\)", lambda m: "url('%s')" % b64('assets/fonts/' + m.group(1), 'font/woff2'), s)
html = re.sub(r'<link rel="stylesheet" href="(css/[\w]+\.css)">', lambda m: '<style>\n%s\n</style>' % css(m.group(1)), html)
imgs = {os.path.basename(f)[:-4]: b64(f, 'image/png') for f in glob.glob('assets/images/sim/*.png')}
gal = {os.path.basename(f)[:-4]: b64(f, 'image/png') for f in glob.glob('assets/images/gallery/*.png')}
bgs = {os.path.basename(f)[:-4]: b64(f, 'image/png') for f in glob.glob('assets/backgrounds/*.png')}
pre = '<script>' + ("window.AQ_EDITION='board';" if BOARD else '') + 'window.AQ_SINGLE=true;window.AQ_SIMIMG=%s;window.AQ_GALLERY=%s;window.AQ_BG=%s;</script>\n' % (json.dumps(imgs), json.dumps(gal), json.dumps(bgs))
def js(m):
    return '<script>\n%s\n</script>' % open(m.group(1), encoding='utf-8').read().replace('</script', '<\\/script')
html = html.replace('<script src="js/pixelart.js"></script>', pre + '<script src="js/pixelart.js"></script>', 1)
html = re.sub(r'<script src="([\w/\.]+\.js)"></script>', js, html)
os.makedirs('dist', exist_ok=True)
OUT = 'dist/ArcadeQuest_board_offline.html' if BOARD else 'dist/ArcadeQuest_offline.html'
open(OUT, 'w', encoding='utf-8').write(html)
print(OUT, round(len(html.encode()) / 1024 / 1024, 2), 'MB')
