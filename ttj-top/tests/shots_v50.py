#!/usr/bin/env python3
"""v50 の画面写真：館内図。python3 -I tests/shots_v50.py [--file out-v50/index.html] [--out /home/claude/site-out-shots/v50]"""
import argparse, time
from pathlib import Path
from playwright.sync_api import sync_playwright
HERE = Path(__file__).resolve().parent.parent
ap = argparse.ArgumentParser(); ap.add_argument('--file', default=str(HERE / 'out-v50' / 'index.html')); ap.add_argument('--out', default='/home/claude/site-out-shots/v50')
a = ap.parse_args(); IDX = Path(a.file).resolve(); OUT = Path(a.out); OUT.mkdir(parents=True, exist_ok=True)
for vw, vh in ((393, 659), (393, 745), (1280, 800)):
    with sync_playwright() as pw:
        b = pw.chromium.launch(); c = b.new_context(viewport={'width': vw, 'height': vh}, device_scale_factor=2 if vw < 700 else 1); p = c.new_page()
        errs = []; p.on('pageerror', lambda e: errs.append(str(e)[:200]))
        p.route('**/*', lambda r: r.continue_() if r.request.url.startswith(('file:', 'data:', 'blob:')) else r.abort())
        p.goto('file://' + str(IDX), wait_until='load', timeout=180000); time.sleep(4)
        p.click('#sn-menu-btn'); time.sleep(1.2)
        tag = '%dx%d' % (vw, vh)
        p.screenshot(path=str(OUT / ('%s-1-open.png' % tag)))
        p.click('.ship-cell[data-room=piping]'); time.sleep(.5)
        p.screenshot(path=str(OUT / ('%s-2-piping.png' % tag)))
        p.click('.ship-cell[data-room=blog]'); time.sleep(.5)
        p.screenshot(path=str(OUT / ('%s-3-airlock.png' % tag)))
        p.click('.ship-list summary'); time.sleep(.4)
        p.evaluate("document.getElementById('sn-overlay').scrollTo(0, 400)"); time.sleep(.3)
        p.screenshot(path=str(OUT / ('%s-4-list.png' % tag)))
        print(tag, 'errors:', errs)
        b.close()
