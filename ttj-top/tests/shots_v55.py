#!/usr/bin/env python3
"""v55 の画面写真 7 枚＋一覧 sheet.jpg。python3 -I tests/shots_v55.py [--file out-v55/index.html] [--out /home/claude/site-out-shots/v55]"""
import argparse, time
from pathlib import Path
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw
HERE = Path(__file__).resolve().parent.parent
ap = argparse.ArgumentParser(); ap.add_argument('--file', default=str(HERE / 'out-v55' / 'index.html')); ap.add_argument('--out', default='/home/claude/site-out-shots/v55')
a = ap.parse_args(); IDX = Path(a.file).resolve(); OUT = Path(a.out); OUT.mkdir(parents=True, exist_ok=True)

def page(pw, vw, vh):
    b = pw.chromium.launch(); c = b.new_context(viewport={'width': vw, 'height': vh}, device_scale_factor=2 if vw < 700 else 1); p = c.new_page()
    p.route('**/*', lambda r: r.continue_() if r.request.url.startswith(('file:', 'data:', 'blob:')) else r.abort())
    p.goto('file://' + str(IDX), wait_until='load', timeout=180000); time.sleep(4)
    try: p.evaluate("document.getElementById('sw-skip').click()")
    except Exception: pass
    time.sleep(4)
    return b, p

shots = []
with sync_playwright() as pw:
    for vw, vh in ((393, 659), (393, 745), (393, 852), (1280, 800)):
        b, p = page(pw, vw, vh); f = OUT / ('1-cover-%dx%d.png' % (vw, vh)); p.screenshot(path=str(f)); shots.append((f, 'cover %dx%d' % (vw, vh))); b.close()
    for vw, vh in ((393, 745), (1280, 800)):
        b, p = page(pw, vw, vh); p.evaluate("document.getElementById('launch-btn').click()"); time.sleep(3); p.evaluate("scrollBy(0, document.getElementById('feature-film').getBoundingClientRect().top - 70)"); time.sleep(.8)
        f = OUT / ('2-film-%dx%d.png' % (vw, vh)); p.screenshot(path=str(f)); shots.append((f, 'film section %dx%d' % (vw, vh))); b.close()
    b, p = page(pw, 393, 745)
    p.evaluate("(()=>{var d=document.getElementById('ttj-frontier');d.open=true;var n=d.querySelector('.ttj-art-note');n.scrollIntoView({block:'end'})})()"); time.sleep(2)
    f = OUT / '3-fold-open-393x745.png'; p.screenshot(path=str(f)); shots.append((f, 'fold open 393x745')); b.close()

# 一覧：高さ 560 にそろえて横に並べ、2 段に分ける（横 2000px 以内）
H = 560; ims = []
for f, t in shots:
    im = Image.open(f).convert('RGB'); w = int(im.width * H / im.height); im = im.resize((w, H), Image.LANCZOS)
    cv = Image.new('RGB', (w, H + 22), (8, 12, 10)); cv.paste(im, (0, 22)); ImageDraw.Draw(cv).text((4, 4), t, fill=(255, 194, 71)); ims.append(cv)
rows, cur, cw = [], [], 0
for im in ims:
    if cw + im.width + 8 > 2000 and cur: rows.append(cur); cur, cw = [], 0
    cur.append(im); cw += im.width + 8
rows.append(cur)
Wd = 2000; Ht = sum(max(i.height for i in r) + 8 for r in rows)
sheet = Image.new('RGB', (Wd, Ht), (8, 12, 10)); y = 0
for r in rows:
    x = 0
    for im in r: sheet.paste(im, (x, y)); x += im.width + 8
    y += max(i.height for i in r) + 8
sheet.save(OUT / 'sheet.jpg', quality=85); print('saved', OUT, [str(f.name) for f, _ in shots], sheet.size, [len(r) for r in rows])
