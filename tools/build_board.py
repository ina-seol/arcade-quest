#!/usr/bin/env python3
"""BOARD EDITION (레트로 아케이드 보드 버전) 생성.
index.html 과 같은 js/css/content 를 그대로 쓰고, window.AQ_EDITION='board' 만 켠다.
- board/index.html : <base href="../"> 로 루트 자원을 공유 (GitHub Pages: /arcade-quest/board/)
usage: python3 tools/build_board.py   (from project root)"""
import os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
html = open('index.html', encoding='utf-8').read()
html = html.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<base href="../">', 1)
html = html.replace('<title>ARCADE QUEST : GAME DEVELOPER CAMP</title>', '<title>ARCADE QUEST : GAME DEVELOPER CAMP · BOARD EDITION</title>', 1)
html = html.replace('<script src="js/pixelart.js"></script>', '<script>window.AQ_EDITION=\'board\';</script>\n<script src="js/pixelart.js"></script>', 1)
assert html.count("AQ_EDITION") == 1 and '<base href="../">' in html
os.makedirs('board', exist_ok=True)
open('board/index.html', 'w', encoding='utf-8').write(html)
print('board/index.html')
