#!/usr/bin/env python3
"""開発用：python3 -I tools/snap.py <index.html> <幅> <高さ> <scrollY> <出力png> [js]  （動きを減らす設定で撮る）"""
import sys, time
from pathlib import Path
from playwright.sync_api import sync_playwright
f, w, h, y, out = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4]), sys.argv[5]
js = sys.argv[6] if len(sys.argv) > 6 else ''
with sync_playwright() as pw:
    b = pw.chromium.launch(); c = b.new_context(viewport={'width': w, 'height': h}, reduced_motion='reduce'); p = c.new_page()
    errs = []; p.on('pageerror', lambda e: errs.append(str(e)[:200]))
    p.route('**/*', lambda r: r.continue_() if r.request.url.startswith(('file:', 'data:', 'blob:')) else r.abort())
    p.goto('file://' + str(Path(f).resolve()), wait_until='load', timeout=180000); time.sleep(3)
    if js: p.evaluate('()=>{' + js + '}'); time.sleep(1.2)
    p.evaluate('scrollTo(0,%d)' % y); time.sleep(1.5)
    p.screenshot(path=out, timeout=120000); print(out, errs); b.close()
