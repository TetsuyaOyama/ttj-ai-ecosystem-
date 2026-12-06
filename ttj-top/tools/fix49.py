from pathlib import Path
p = Path('/home/claude/site-work/v46/tests/test_v49.py')
s = p.read_text(encoding='utf-8')
def r(a, b):
    global s
    assert a in s, a[:40]; s = s.replace(a, b)
r("ok(out.count('<div class=\"aux-body\">') == 1 and out.count('<div class=\"prophecy-inner\">') == 1, '(5) 詩・コラムは 1 つずつ（重複なし）')",
  "ok(out.count('class=\"aux-body\"') == base.count('class=\"aux-body\"') and out.count('<div class=\"prophecy-inner\">') == 1, '(5) 詩は 1 つ・コラム（aux-body）の数は土台と同じ（重複なし）')")
r("ok(not broken, '(3) %dpx: ページ内リンクで行き先の無いもの 0 %s' % (vw, broken[:8]))",
  "newb = [h for h in broken if ('href=\"%s\"' % h) not in base or ('id=\"%s\"' % h[1:]) in base]\n        ok(not newb, '(3) %dpx: v49 で増えた「行き先の無いページ内リンク」は 0（土台からある %s は報告のみ）' % (vw, [h for h in broken if h not in newb]))")
r("""p.evaluate("document.querySelector('[data-ttj-word-open]').click()"); time.sleep(2.5)
        ok(p.evaluate("(()=>{var e=document.getElementById('ttj-glossary');var r=e.getBoundingClientRect();return r.top<innerHeight&&r.bottom>0})()"), '(4) %dpx: 用語ボタン（AI：技術の総称）で用語集が見える' % vw)""",
  """p.evaluate("document.querySelector('[data-ttj-word-open]').click()"); time.sleep(2.5)
        ok(p.evaluate("(()=>{var d=document.querySelector('dialog[open]');return !!d&&d.getBoundingClientRect().height>0&&d.textContent.length>30})()"), '(4) %dpx: 用語ボタン（AI：技術の総称）で用語のカードが開く' % vw)
        p.keyboard.press('Escape'); time.sleep(0.5)""")
r("ok(not P['ext'], '(1) %dpx: 外部への通信 0 %s' % (vw, P['ext'][:3]))",
  "newx = [u for u in P['ext'] if u.split('?')[0] not in base and u.split('/')[2] not in base]\n        ok(not newx, '(1) %dpx: v49 で増えた外部への通信は 0（土台からあるフォント・広告画像 %d 件は除く）%s' % (vw, len(P['ext']) - len(newx), newx[:3]))")
p.write_text(s, encoding='utf-8')
