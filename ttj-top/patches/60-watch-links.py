"""60: トップページの各演出の枠の操作列に、リンク「音と読み上げつきで見る ↗」（ttj3d/play.html?s=<id>、別タブ）を足す。
 既存のパッチ（30・40・50）は書き換えない。実行時に DOM へ足す小さなスクリプト（枠は後から作られるものがあるので、少し待って探す。枠が作り直されても足し直す）。
 宇宙コロニー（2D）には付けない。再生ページがある演出だけ（台本があるもの。patches/play_build.py の ready_ids）。inline のビルドでは再生ページが無いので、何もしない。"""
import json
import config
from helpers import insert_before
ANCHOR = '</body>'
BOX = {'earth-launch': '.el-actions', 'moon-factory': '.mf-actions'}      # それ以外（3D 専用の枠）は .t3-actions

JS = r'''(function(){
'use strict';
var ITEMS=/*@ITEMS@*/[];
var LABEL='音と読み上げつきで見る ↗',DIR='ttj3d/play.html?s=';
function add(){
 for(var i=0;i<ITEMS.length;i++){
  var it=ITEMS[i],box=document.querySelector(it.sel);
  if(!box||box.querySelector('.ttj-play-link'))continue;
  var a=document.createElement('a');a.className='df-btn ttj-play-link';a.href=DIR+encodeURIComponent(it.id);a.target='_blank';a.rel='noopener';
  a.textContent=LABEL;a.setAttribute('aria-label',LABEL.replace(' ↗','')+'（別のタブで開きます）');
  box.appendChild(a);
 }
}
var tmr=0;function soon(){clearTimeout(tmr);tmr=setTimeout(add,150)}
add();var n=0,iv=setInterval(function(){add();if(++n>40)clearInterval(iv)},500);
var area=document.getElementById('content-area')||document.body;
if(window.MutationObserver)new MutationObserver(soon).observe(area,{childList:true,subtree:true});
})();'''

def apply(s):
    if not config.EMBED_SCENES:      # 埋め込みの演出を外すビルド（既定）。トップページに 3D のコードを入れない（config.py の EMBED_SCENES）
        return s
    if config.MODE == 'inline':
        return s
    import play_build
    items = [dict(id=i, sel='#%s %s' % (i, BOX.get(i, '.t3-actions'))) for i in play_build.ready_ids(config)]
    js = JS.replace('/*@ITEMS@*/[]', json.dumps(items, ensure_ascii=False, separators=(',', ':')))
    assert '</script' not in js.lower()
    return insert_before(s, ANCHOR, '<script id="ttj-play-links">\n' + js + '\n</script>\n', label='60-links')
