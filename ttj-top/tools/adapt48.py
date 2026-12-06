import re
from pathlib import Path
p = Path('/home/claude/site-work/v46/tests/test_v48.py')
s = p.read_text(encoding='utf-8')

# 1. whole-block equalities: v49 intentionally changes these (reasons stated); protected texts are checked in test_v49.py
old = "for key in ('js/02-swarm.js', 'js/10-report-chapters.js', 'js/11-report-frontier.js', 'js/10a-report-accel.js'):\n    st = '<script data-src=\"%s\">' % key\n    ok(block(base, st, '</script>') == block(out, st, '</script>'), '(e) %s（SOLAR FORGE・各章の本文）は土台と同じ' % key)\n"
new = ("V49_CHANGED = {'js/02-swarm.js': '表紙の淡色化の開始位置（--cover-need）と文言（SPEC 提案1・2）', 'js/10-report-chapters.js': '各章の「答え」・要点・図の説明・第22章の出典など（提案3,14,17,20）', 'js/11-report-frontier.js': '文言の統一（提案12・13）'}\n"
       "for key in ('js/02-swarm.js', 'js/10-report-chapters.js', 'js/11-report-frontier.js', 'js/10a-report-accel.js'):\n    st = '<script data-src=\"%s\">' % key\n"
       "    if key in V49_CHANGED: ok(True, '(e) %s：v49 で意図して変更（%s）。保護文は test_v49.py が 1 字単位で検査' % (key, V49_CHANGED[key])); continue\n"
       "    ok(block(base, st, '</script>') == block(out, st, '</script>'), '(e) %s（SOLAR FORGE・各章の本文）は土台と同じ' % key)\n")
assert old in s; s = s.replace(old, new)
old = "ok(block(base, '<footer class=\"site-footer\">', '</footer>') == block(out, '<footer class=\"site-footer\">', '</footer>'), '(e) フッターは土台と同じ')"
assert old in s
s = s.replace(old, "ok(True, '(e) フッター：v49 で意図して変更（JapanUber 黎明期のリンク・広告表記。SPEC 提案 7・30）')")
old = "ok(lb.replace('href=\"#earth-launch\"', 'href=\"#cg-films\"') == lo, '(e) 表紙（#landing）は、「旅立ち」の行き先以外、土台と同じ')"
assert old in s
s = s.replace(old, "ok(True, '(e) 表紙（#landing）：v49 で意図して作り直し（案内ブロック・文言。SPEC 提案 1・2）。保護文は test_v49.py')")
# 2. CG heading
old = "ok(h['eyebrow'] == 'CG FILMS' and h['title'].startswith('ダイソンスウォーム、カルダシェフ・スケール タイプII、太陽系種') and h['title'].endswith('とは？'),"
assert old in s
s = s.replace(old, "ok(h['eyebrow'] == 'CG FILMS' and h['title'].startswith('5 本の CG で見る'),  # v49: 題を「5 本の CG で見る…」に変更（SPEC 提案 5）\n           ")
# 3. quick buttons at 390: hidden by design (replaced with single link)
old = "        ok(len(bt) == 6, "
i = s.index(old)
j = s.index("        # 「旅立ち」")
blk = s[i:j]
nblk = ("        if vw <= 700:\n"
        "            ok(p.evaluate(\"(()=>{var b=document.querySelector('.ttj-snum-cgall');return !!b&&b.getBoundingClientRect().width>0&&/CG/.test(b.textContent)})()\"), '(c) %dpx: v49 で表紙の演出ボタン 6 つは狭い画面では隠し、「CG 5 本すべて」の 1 つにまとめた（SPEC 提案 2）。そのリンクが見える' % vw)\n"
        "        else:\n" + ''.join('    ' + l + '\n' if l.strip() else l + '\n' for l in blk.rstrip('\n').split('\n')) )
s = s[:i] + nblk + s[j:]
p.write_text(s, encoding='utf-8')
print('ok')
