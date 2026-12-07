"""92: 配管溶接・ハイヤーの講座へのリンクを、同じサイト内のファイルから公開ショーケースの講座ページへ付け替える。
 付け替え先の土台は、base にすでにある発電講座の URL（…/showcase/power/）から読み取る（アカウント名は平文で書かない）。
 組み立て後の文字列に対して置き換えるので、最後に当たること。リンク以外の文言は変えない。
"""
import re
from helpers import rep


def _base(s):
    m = re.findall(r'https://[A-Za-z0-9._-]+\.github\.io/[A-Za-z0-9._-]+/showcase/', s)
    if not m or len(set(m)) != 1:
        raise Exception('発電講座の URL から土台を読み取れない: %r' % (set(m),))
    return m[0]


def apply(s):
    b = _base(s)
    for name, new in (('piping', b + 'piping/'), ('hire', b + 'hire/')):
        f = name + '.html'
        s = rep(s, 'href="%s"' % f, 'href="%s"' % new, count=4, label='92-href-' + name)
        s = rep(s, "window.open('%s'," % f, "window.open('%s'," % new, count=1, label='92-open-' + name)
        assert f not in s, '%s が残っている' % f
    return s
