# 87: 作者の指示（2026-12-06）
#  (1) 非公開になった映像（おまけ映像「地球離脱から、ダイソンスウォームまで」）の行き先を、新しい動画へ。
#  (3) ハイヤーの講義室の名前をそろえる。
#  (2) 広告は「戻せるように、見えなくするだけ」。土台にもともとある一括スイッチを false にする。
#      戻すとき：このパッチの (2) の 2 行を外す（= スイッチが true に戻る）。広告の中身は 1 字も変えていない。
from helpers import rep

OLD = 'EOhdYILjhJM'
NEW = 'u1Mm9lV96VI'   # 2026-12-07 に作者が差し替え（その前は yX0aIRn-rfo）


def apply(s):
    # (1) 映像の行き先（カードのリンクと、使われていない埋め込みの行き先の 2 か所）
    s = rep(s, 'https://youtu.be/' + OLD + '"', 'https://youtu.be/' + NEW + '"', label='87-link')
    s = rep(s, 'youtube-nocookie.com/embed/' + OLD + '?', 'youtube-nocookie.com/embed/' + NEW + '?', label='87-embed')
    assert OLD not in s, '[87] 古い動画の id が残っている'
    # (2) 広告を一括で非表示（描画されないので、計測用の画像も読み込まれない）
    s = rep(s, 'const FOOTER_ADS_ENABLED = true;', 'const FOOTER_ADS_ENABLED = false;', label='87-footer-ads')
    s = rep(s, 'const ICE_ADS_ENABLED = true;', 'const ICE_ADS_ENABLED = false;', label='87-ice-ads')
    # (3) ハイヤーの講義室の名前を、ヘッダー・表紙と同じ「JapanUber黎明期」にそろえる（作者の指示）
    s = rep(s, '新時代旅客ドライバー（UVER）の仕事を新しいタブで開く', 'JapanUber黎明期を新しいタブで開く', count=2, label='87-hire-aria')
    s = rep(s, '新時代旅客ドライバー（UVER）の仕事 ↗', 'JapanUber黎明期 ↗', count=3, label='87-hire-name')
    assert 'UVER' not in s, '[87] UVER の表記が残っている'
    # (4) CG の節の「おまけ：映像版『7つのブレーキ』全編版」の 1 行を外す（作者の指示 2026-12-07 夜）
    a = s.find('<p class="cgf-bonus">')
    assert a >= 0 and s.count('<p class="cgf-bonus">') == 1, '[87] cgf-bonus の行が 1 つではない'
    b = s.index('</p>', a) + len('</p>')
    assert b - a < 900, '[87] cgf-bonus の行が長すぎる（閉じタグの取り違え）'
    s = s[:a] + s[b:]
    assert 'yX0aIRn-rfo' not in s, '[87] 外した動画の id が残っている'
    return s
