"""80: トップページの YouTube の 2 つの節（#ttj-movie ＝「本文の前に、映像で見る」、#ttj-movie-epic ＝「地球離脱から、ダイソンスウォームまで」）を、
 大きな 16:9 の再生枠をやめて、小さな 1 行のカードにする（主役は「CG FILMS」の節。DESIGN-3D.md 第 15 節）。
 ・位置は動かさない。id（ttj-movie・ttj-movie-epic）は残す。YouTube へのリンク（別タブ）は残す。
 ・再生枠・再生ボタン・停止ボタン・状態の行（クリックで YouTube を埋め込んでいた要素）は消す。
   それらを探していた 93-ui-movie.js・93b-ui-movie-epic.js は、要素が無ければ何もしないようにする（JS エラー 0）。
 ・EMBED_SCENES の値には関係なく働く（トップ全体の整理）。"""
from helpers import rep, insert_before


def card(id_, label, title, note, href):
    return ('<div id="%s" class="ttj-movie-merged ttj-movie-compact">'
            '<div class="tmc-text"><span class="ttj-fold-label">%s</span>'
            '<h3 class="ttj-heading">%s</h3>'
            '<p class="tmc-note">%s</p></div>'
            '<a class="tmc-link" href="%s" target="_blank" rel="noopener">YouTubeで開く ↗</a></div>' % (id_, label, title, note, href))


CSS = r'''<style id="ttj-v48b-compact-movies">
#front .ttj-movie-compact{display:flex;align-items:center;justify-content:space-between;gap:18px;padding:14px 18px;margin:12px 0 0;border:1px solid var(--df-line,rgba(124,255,190,.18));border-radius:var(--df-radius-sm,4px);background:rgba(2,8,6,.35)}
#front .ttj-movie-compact .tmc-text{min-width:0}
#front .ttj-movie-compact .ttj-fold-label{display:block;margin:0 0 2px;font-size:12px;letter-spacing:.14em}
#front .ttj-movie-compact .ttj-heading{margin:0;font-size:clamp(15px,1.5vw,18px);line-height:1.5}
#front .ttj-movie-compact .tmc-note{margin:2px 0 0;font-size:13.5px;line-height:1.7;color:var(--df-text-2,#9ec2b0)}
#front .ttj-movie-compact .tmc-link{flex:none;display:inline-flex;align-items:center;min-height:44px;padding:0 16px;font-size:14px;color:var(--df-text,#e6fff2);text-decoration:none;border:1px solid var(--df-line-strong,rgba(124,255,190,.35));border-radius:var(--df-radius-sm,4px)}
#front .ttj-movie-compact .tmc-link:hover{background:var(--df-data-soft,rgba(0,255,133,.08))}
@media (max-width:700px){#front .ttj-movie-compact{flex-direction:column;align-items:flex-start;gap:8px;padding:12px 14px}}
</style>
'''

def cut(s, start, end_marker):
    """start から、start の後ろで最初に現れる end_marker の直前までを (i, j) で返す。"""
    assert s.count(start) == 1, start
    i = s.index(start)
    j = s.index(end_marker, i)
    return i, j


def apply(s):
    # ---- #ttj-movie ----
    i, j = cut(s, '<div id="ttj-movie" class="ttj-movie-merged">', '\n  </div>\n</div>\n<div class="ttj-rule"></div>')
    j += len('\n  </div>\n</div>')
    assert 'ttj-movie-screen' in s[i:j] and 'youtu.be/3sfJiLpAStc' in s[i:j]
    s = s[:i] + card('ttj-movie', 'おまけ映像', '本文の前に、映像で見る', 'AIと未来を主題としたTTJの映像作品（YouTube）。', 'https://youtu.be/3sfJiLpAStc') + s[j:]
    # ---- #ttj-movie-epic ----
    i, j = cut(s, '<div id="ttj-movie-epic" class="ttj-movie-merged">', '\n  </div>\n</div>\n')
    j += len('\n  </div>\n</div>')
    assert 'ttj-epic-screen' in s[i:j] and 'youtu.be/EOhdYILjhJM' in s[i:j] and 'Google Veo' in s[i:j]
    s = s[:i] + card('ttj-movie-epic', 'おまけ映像', '地球離脱から、ダイソンスウォームまで',
                     'AI生成（Google Veo）のクリップをつないだ短編（YouTube）。', 'https://youtu.be/EOhdYILjhJM') + s[j:]
    # ---- 動かしていた JS：要素が無ければ何もしない ----
    s = rep(s, "  const poster=play.querySelector('img');\n  function fallbackPoster(){const art=document.getElementById('ttj-img-hero');if(art&&poster.src!==art.src){poster.src=art.src;poster.alt='TTJの軌道上産業の構想画'}}\n  poster.addEventListener('error',fallbackPoster,{once:true});\n  if(poster.complete&&!poster.naturalWidth)fallbackPoster();\n  function reset(){mount.replaceChildren();mount.hidden=true;play.hidden=false;stop.hidden=true;status.textContent='再生ボタンを押すと、動画を読み込む。全画面表示にも対応している。'}\n  play.addEventListener('click',()=>{\n    if(mount.firstChild)return;\n    const frame=document.createElement('iframe');\n    frame.title='Ted Trading Japan G.K. - Movie (AI & Future)';",
            "  if(!panel||!play||!mount||!stop||!status)return;   /* 小さなカードにしたので、再生枠が無い */\n  const poster=play.querySelector('img');\n  function fallbackPoster(){const art=document.getElementById('ttj-img-hero');if(art&&poster.src!==art.src){poster.src=art.src;poster.alt='TTJの軌道上産業の構想画'}}\n  poster.addEventListener('error',fallbackPoster,{once:true});\n  if(poster.complete&&!poster.naturalWidth)fallbackPoster();\n  function reset(){mount.replaceChildren();mount.hidden=true;play.hidden=false;stop.hidden=true;status.textContent='再生ボタンを押すと、動画を読み込む。全画面表示にも対応している。'}\n  play.addEventListener('click',()=>{\n    if(mount.firstChild)return;\n    const frame=document.createElement('iframe');\n    frame.title='Ted Trading Japan G.K. - Movie (AI & Future)';",
            label='80-93')
    s = insert_before(s, '</body>', CSS, label='80-css')
    return s
