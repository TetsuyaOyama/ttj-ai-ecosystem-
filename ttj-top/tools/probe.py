#!/usr/bin/env python3
"""開発用：ページを開いて JS 式を評価し、結果を JSON で出す。
python3 -I tools/probe.py <index.html> <幅> '<JS 式（関数本体の return を含む）>' [待ち秒]"""
import sys, json, time
from pathlib import Path
from playwright.sync_api import sync_playwright
f, w, js = sys.argv[1], int(sys.argv[2]), sys.argv[3]
wait = float(sys.argv[4]) if len(sys.argv) > 4 else 3
with sync_playwright() as pw:
    b = pw.chromium.launch(); c = b.new_context(viewport={'width': w, 'height': 800}); p = c.new_page()
    errs = []
    p.on('pageerror', lambda e: errs.append(str(e)[:200]))
    p.route('**/*', lambda r: r.continue_() if r.request.url.startswith(('file:', 'data:', 'blob:')) else r.abort())
    p.goto('file://' + str(Path(f).resolve()), wait_until='load', timeout=180000); time.sleep(wait)
    r = p.evaluate('()=>{' + js + '}')
    print(json.dumps(r, ensure_ascii=False, indent=1)[:6000])
    print('ERRS', errs)
    b.close()
