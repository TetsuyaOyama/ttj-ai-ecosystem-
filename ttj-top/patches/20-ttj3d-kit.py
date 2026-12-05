"""20: 共通の 3D 土台（kit：data/ttj3d-kit.js）。inline のときだけ index.html に入る。external では ttj3d/kit.js。"""
import config
from helpers import insert_before
ANCHOR = '<script data-src="themes/green/js/96-earth-launch.js">'
def apply(s):
    if not config.EMBED_SCENES:      # 埋め込みの演出を外すビルド（既定）。トップページに 3D のコードを入れない（config.py の EMBED_SCENES）
        return s
    return insert_before(s, ANCHOR, config.inline_tag('kit'), label='20-kit') if config.MODE == 'inline' else s
