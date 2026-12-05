"""10: 3D の入口（ローダー data/ttj3d-loader.js。いつも入る）と、Three.js r128（MIT）。
 inline モード：three 本体を type="text/plain" で index.html に入れる（実行は TTJ3D.ensure() が最初に 3D を必要としたときだけ）。
 external モード：three 本体は ttj3d/three.r128.min.js に出し、近づいたときに <script src> で読む。"""
import config
from helpers import insert_before
ANCHOR = '<script data-src="themes/green/js/96-earth-launch.js">'
def apply(s):
    if not config.EMBED_SCENES:      # 埋め込みの演出を外すビルド（既定）。トップページに 3D のコードを入れない（config.py の EMBED_SCENES）
        return s
    js = config.read('ttj3d-loader.js')
    assert js.count('/*@TABLE@*/null') == 1
    js = js.replace('/*@TABLE@*/null', config.loader_table())
    return insert_before(s, ANCHOR, '<script id="ttj3d-loader">\n' + js + '\n</script>\n' + config.inline_tag('three'), label='10-loader')
