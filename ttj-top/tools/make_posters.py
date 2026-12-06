#!/usr/bin/env python3
"""ポスター画像（トップページのカード・再生ページの一覧）を作り直す。
  python3 -I apply.py                                 # まず out/ を組み立てる（再生ページが要る）
  python3 -I tools/make_posters.py [--ttj3d out/ttj3d] [--dest patches/data/posters] [--only earth-launch,...]
各演出の静止のコマ（台本の still。HUD・名札なしの絵だけ）を、再生ページの 3D の canvas から撮り、16:9・幅 960 の WebP にして dest に書く。
書いたら、もう一度 python3 -I apply.py（out/ttj3d/posters/ にコピーされる）。画像は 1 枚 40〜80KB が目安（超えたら品質を自動で下げる）。
ヘッドレスのソフトウェア描画で撮る（遅い。1 枚ずつ）。外部へは出ない。"""
import argparse, base64, io, sys, time
from pathlib import Path
from playwright.sync_api import sync_playwright
from PIL import Image
HERE = Path(__file__).resolve().parent.parent
ap = argparse.ArgumentParser()
ap.add_argument('--ttj3d', default=str(HERE/'out'/'ttj3d')); ap.add_argument('--dest', default=str(HERE/'patches'/'data'/'posters'))
ap.add_argument('--only', default='')
a = ap.parse_args()
IDS = ['earth-launch', 'moon-factory', 'mercury-dismantle', 'orbital-factory', 'dyson-swarm']
if a.only: IDS = [x for x in a.only.split(',') if x]
dest = Path(a.dest); dest.mkdir(parents=True, exist_ok=True)
play = Path(a.ttj3d).resolve() / 'play.html'
with sync_playwright() as pw:
    for sid in IDS:
        b = pw.chromium.launch(); p = b.new_context(viewport={'width': 1280, 'height': 800}, device_scale_factor=1).new_page()
        p.route('**/*', lambda r: r.continue_() if r.request.url.startswith(('file:', 'data:', 'blob:')) else r.abort())
        p.goto('file://%s?s=%s' % (play, sid), wait_until='load')
        p.wait_for_function("window.__play&&window.__play.mode==='gl'", timeout=180000, polling=300)
        url = p.evaluate("""()=>{var P=__play,S=P.S;var T=S.poster!=null?S.poster:S.still;P.view.render(T);P.view.render(T);return document.getElementById('c').toDataURL('image/png')}""")
        still = p.evaluate("__play.S.poster!=null?__play.S.poster:__play.S.still")
        b.close()
        im = Image.open(io.BytesIO(base64.b64decode(url.split(',', 1)[1]))).convert('RGB').resize((960, 540), Image.LANCZOS)
        q = 80
        while True:
            buf = io.BytesIO(); im.save(buf, 'WEBP', quality=q, method=6)
            if len(buf.getvalue()) <= 80 * 1024 or q <= 40: break
            q -= 6
        (dest / (sid + '.webp')).write_bytes(buf.getvalue())
        print('%s  still=%s  q=%d  %d bytes' % (sid, still, q, len(buf.getvalue()))); sys.stdout.flush()
