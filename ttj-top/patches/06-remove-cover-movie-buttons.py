"""06: 表紙のボタン列から「映像で見る」（→#ttj-movie）と「CG解説で見る」（→dyson-full.html）の 2 つの <a> を外す。
 下の節 #ttj-movie・#ttj-series は残す（ここでは触らない）。"""
from helpers import rep
OLD = ('      <a class="df-btn ttj-movie-jump" href="#ttj-movie">映像で見る</a>\n'
       '      <a class="df-btn ttj-movie-jump" href="dyson-full.html" target="_blank" rel="noopener">CG解説で見る</a>\n')
def apply(s):
    return rep(s, OLD, '', label='06-buttons')
