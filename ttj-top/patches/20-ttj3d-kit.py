"""20: 共通の 3D 土台（kit：data/ttj3d-kit.js）。inline のときだけ index.html に入る。external では ttj3d/kit.js。"""
import config
from helpers import insert_before
ANCHOR = '<script data-src="themes/green/js/96-earth-launch.js">'
def apply(s):
    return insert_before(s, ANCHOR, config.inline_tag('kit'), label='20-kit') if config.MODE == 'inline' else s
