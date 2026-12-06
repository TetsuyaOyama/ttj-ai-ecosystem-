from pathlib import Path
p = Path('/home/claude/site-work/v46/tests/test_v49.py'); s = p.read_text(encoding='utf-8')
a = "        # (4) 用語ボタン・用語集リンク・映像リンク\n"
new = '''        # (8) 設計担当の決定：CG への入口の重複・名前・引き出しの第 22 章
        ok(p.evaluate("(()=>{var b=document.getElementById('launch-btn');return !b||b.getBoundingClientRect().width===0})()") and p.evaluate("!document.querySelector('.ttj-snum-cgall')") and p.evaluate("[].every.call(document.querySelectorAll('.ttj-hero-QuickWrap .ttj-snum-bar:not(.in-scene)'),function(b){return vw>700||getComputedStyle(b).display==='none'})".replace('vw>700', str(vw > 700).lower())), '(8) %dpx: 表紙の「CG を見る」（3 つ並び）と、スマホの「CG 5 本を順に見る」の帯は出ない' % vw)
        ok(p.evaluate("document.querySelector('.ttj-reading-dock .dk-rep').textContent.trim()") == '問いへ戻る' and '導入へ戻る' not in out, '(8) %dpx: 右下の浮きボタンは「問いへ戻る」' % vw)
        ok('はじめての方へ' in out and '営利目的ではありません' not in out.split('id="first-guide"')[1].split('</div></div>')[0], '(8) %dpx: 「はじめての方へ」から「営利目的ではありません」を外した' % vw)
        p.evaluate("document.querySelector('.ttj-reading-dock a[href=\\"#ttj-toc\\"]').click()"); time.sleep(1.5)
        ok(p.evaluate("!!document.querySelector('.ttj-chtoc-item[data-chtoc-key=\\"rsa-2026\\"]')"), '(8) %dpx: 目次の引き出しに第 22 章がある' % vw)
        p.evaluate("(()=>{var d=document.querySelector('dialog[open]');if(d)d.close()})()"); time.sleep(0.5)
'''
assert a in s; s = s.replace(a, new + a)
p.write_text(s, encoding='utf-8')
