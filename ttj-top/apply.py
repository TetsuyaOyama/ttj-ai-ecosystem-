#!/usr/bin/env python3
"""v46 を土台にした組み立て。
  python3 -I apply.py [--mode external|inline] [--out 出力先の index.html] [--pick 10,20]
base/index.html（利用者から届いた最新版。編集しない）に、patches/NN-*.py を名前順に当てる。
各パッチは apply(s: str) -> str を持つ。置き換えは必ず「置き換え前の文字列が 1 回だけ現れること」を assert する（helpers.rep）。
  external（既定）：out/index.html と out/ttj3d/*.js（3D の本体。近づいたときに読む）
  inline          ：index.html 1 ファイル（3D の本体も中に入る）
設定（版の印・ファイル表）は patches/config.py。"""
import importlib.util, os, sys, glob, argparse, hashlib
HERE = os.path.dirname(os.path.abspath(__file__))
def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--mode', default='external', choices=['external', 'inline'])
    ap.add_argument('--out', default=os.path.join(HERE, 'out', 'index.html'))
    ap.add_argument('--embed', action='store_true', help='config.EMBED_SCENES を True にして組み立てる（演出 01〜05 をトップに埋め込む旧版。--out は別の場所に）')
    ap.add_argument('--pick', default=None, help='この番号のパッチだけ当てる（カンマ区切り。例: 10 または 10,20）。省略＝全部')
    a = ap.parse_args()
    sys.path.insert(0, os.path.join(HERE, 'patches'))
    import config
    config.MODE = a.mode
    if a.embed: config.EMBED_SCENES = True
    s = open(os.path.join(HERE, 'base', 'index.html'), encoding='utf-8').read()
    base_md5 = hashlib.md5(s.encode('utf-8')).hexdigest()
    for p in sorted(glob.glob(os.path.join(HERE, 'patches', '[0-9][0-9]-*.py'))):
        name = os.path.basename(p)
        if a.pick and name[:2] not in a.pick.split(','): continue
        spec = importlib.util.spec_from_file_location(name[:-3].replace('-', '_'), p); m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
        before = len(s); s = m.apply(s); print(f'[patch] {name}: {before} -> {len(s)}')
    outdir = os.path.dirname(os.path.abspath(a.out)); os.makedirs(outdir, exist_ok=True)
    open(a.out, 'w', encoding='utf-8').write(s)
    print(f'[out] {a.out}  {len(s.encode("utf-8"))} bytes  mode={a.mode}  (base md5 {base_md5[:8]})')
    d = os.path.join(outdir, 'ttj3d')
    if a.mode == 'external':
        os.makedirs(d, exist_ok=True)
        for f in glob.glob(os.path.join(d, '*.js')): os.remove(f)
        for k, name, _ in config.FILES:
            t = config.src(k)
            open(os.path.join(d, name), 'w', encoding='utf-8').write(t)
            print(f'[ttj3d] {name}  {len(t.encode("utf-8"))} bytes')
        import play_build; play_build.write(config, d)   # 再生ページ（ttj3d/play.html ほか）
    else:
        import shutil
        if os.path.isdir(d): shutil.rmtree(d)
if __name__ == '__main__': main()
