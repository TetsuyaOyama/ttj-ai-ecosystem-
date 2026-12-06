from pathlib import Path
p = Path('/home/claude/site-work/v46/tests/test_v48.py'); s = p.read_text(encoding='utf-8')
i = s.index("            ok(p.evaluate(\"(()=>{var b=document.querySelector('.ttj-snum-cgall')")
j = s.index("\n", i)
new = "            ok(p.evaluate(\"(()=>{var g=document.getElementById('fg-cg');var b=document.querySelector('.ttj-hero-QuickWrap [data-snum-idx]');return !!g&&g.getBoundingClientRect().width>0&&getComputedStyle(b).display==='none'})()\"), '(c) %dpx: v49 で表紙の演出ボタン 6 つは狭い画面では隠し、CG への入口は主ボタン「まず CG を見る」に絞った（設計担当の決定）。主ボタンが見える' % vw)"
s = s[:i] + new + s[j:]
p.write_text(s, encoding='utf-8')
