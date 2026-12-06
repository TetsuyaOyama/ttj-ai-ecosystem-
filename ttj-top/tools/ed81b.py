from pathlib import Path
p = Path('/home/claude/site-work/v46/patches/81-cover.py')
L = p.read_text(encoding='utf-8').split('\n')
out = []
for l in L:
    if l.startswith('.ttj-snum-cgall{display:none}'):
        out.append('#cover .land-cta-row #launch-btn{display:none}   /* v49：CG への入口は主ボタンと CG 01〜05 に絞る（要素と行き先は残す） */'); continue
    if '.ttj-hero-QuickWrap .ttj-snum-bar:not(.in-scene){padding:0;border:0;background:none}' in l:
        out.append('  .ttj-hero-QuickWrap .ttj-snum-bar:not(.in-scene){display:none}'); continue
    if '>:not(.ttj-snum-cgall){display:none}' in l or l.strip().startswith('.ttj-hero-QuickWrap .ttj-snum-cgall{'): continue
    out.append(l)
p.write_text('\n'.join(out), encoding='utf-8')
