"""83: v49 導入部の構成（SPEC-v49 提案 4（凡例）・7・8（説明）・11・12・15（第 6 部の導入）・22・24、食い違い 4・5・9・13・22）。
 並び：表紙 → CG → この報告の問い → 時間で選ぶ読み方 → 全22章の目次（答え 1 行つき）→ 第1部〜（章）→ 構想画・YouTube のカード・用語集（第22章の後ろ、「ほかの展示室へ」の前）。
 ・節の id（ttj-frontier・ttj-movie・ttj-movie-epic・ttj-glossary・ttj-series・ttj-toc など）と中身は変えない。動かすだけ。
   動かした先でも見た目が変わらないよう、<style> の中の「#front ＋空白」を「:is(#front,#ttj-after) ＋空白」にする。
 ・凡例（2 回出ていた）は「読み方」の 1 か所に、2 つの軸で。固定版の説明は「読み方」の末尾に 1 回（各章の長い定型文は 84 で印にする）。
 ・旧版の用語説明の折りたたみ：見出しを「旧版（2026年7月以前）の説明。現在の見解ではありません」。説明は消さない。
 ・導入部の見出し：和文を先・大きく、英字を後・小さく（章の中の英字ラベルは触らない）。"""
import json, re, sys, os
from helpers import rep, insert_before, insert_after
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from v49_answers import ANSWERS


def jp_en(jp, en):
    return '<span class="v49-jp">%s</span> <span class="v49-en">%s</span>' % (jp, en)


LEGEND2 = ('<div class="ttj-legend2" role="group" aria-label="印の読み方（2 つの軸）">'
           '<p class="ttj-legend2-h">印の読み方（2 つの軸）</p>'
           '<p><b>軸 A「主張の種類」</b>（本文では英字の札で示しています）<br>'
           '【事実】発表・論文・公式の統計で確かめたこと／【報道】報道や二次資料で確かめたこと（原文は未確認）／【予測】期限と判定条件を置いた見通し（PROJECTION・P1〜P6 を含む）／【見立て】本レポートの解釈・意見／【構想】まだ実現していない考え・物語・構想画</p>'
           '<p><b>軸 B「技術の段階」</b>（第5・6・11・12章の冒頭と、CG の名札で使っています）<br>'
           '【実機あり】同じ仕組みが、実際の機械や宇宙機ですでに使われている（この大きさのものは無い場合を含む）／【研究段階】実験や小さな試作まで／【構想】まだ実現していない考え／【可視化】本当は目に見えないものを、説明のために色や線で見せている</p>'
           '<p class="ttj-legend2-n">本文の英字の札は、次のように読んでください。FACT＝【事実】、REPORT＝【報道】、PROJECTION＝【予測】、「本レポートの見立て」「解釈」＝【見立て】。FORECAST（研究者や企業の予測・外挿）と OPINION（論者の意見）は出典つきの紹介で、本レポートの予測ではありません。RUMOR は出所が示されていない噂です。</p>'
           '</div>')

FIXED_NOTE = ('<p class="ttj-fixed-note">第1・4・6・8・10・11・13〜18章は、2026年7月に固定した版をもとにしている。'
              '新しい出典で書いた章は、第2・3・5・7・9・12章（2026年9月6日確認）と第19〜22章（2026年11月確認。第22章の出典の一部は2026年12月6日確認）である。</p>')


def courses(plan):
    by_no = {i + 1: f for i, f in enumerate(plan)}
    def ch(n, label):
        f = by_no[n]
        return '<a href="#ttj-report-section-%d" data-ttj-go="%s">第%d章（%s）</a>' % (f['old'], f['key'], n, label)
    def ch2(n):
        f = by_no[n]
        return '<a href="#ttj-report-section-%d" data-ttj-go="%s">第%d章</a>' % (f['old'], f['key'], n)
    four = ' → '.join([ch(2, '仕事を終えるAI'), ch(5, 'ロボット'), ch(7, '電力'), ch(12, '宇宙の現在')])
    return ('<div class="ttj-courses" id="ttj-courses"><h3 class="ttj-structure-h">時間で選ぶ読み方</h3><ul class="ttj-course-list">'
            '<li><b>5 分</b>：<a href="#cg-films">CG を 1 本（約 1 分）</a> → <a href="#ttj-start">この報告の問い</a> → <a href="#ttj-toc">22 章の「答え」の一覧</a></li>'
            '<li><b>30 分（いまの現在地）</b>：' + four + '</li>'
            '<li><b>90 分（測定と見立て）</b>：上の 4 章 → ' + ch(19, '加速の測定') + ' → ' + ch(18, '予測台帳') + '</li>'
            '<li><b>宇宙から入る</b>：<a href="#cg-films">CG 5 本</a> → ' + ch2(11) + ' → ' + ch2(13) + ' → ' + ch2(12) + '</li>'
            '<li><b>全部読む</b>：' + ch(1, '第1章から順に').replace('第1章（第1章から順に）', '第1章から順に') + '（約 3 時間。第20章だけで約 49 分）</li>'
            '</ul></div>')


CSS = r'''<style id="ttj-v49-structure">
:is(#front,#ttj-after) .v49-jp{font-family:var(--df-font-sans,system-ui,sans-serif);font-size:15px;font-weight:600;letter-spacing:.06em;text-transform:none;color:var(--df-text,#e6fff2)}
:is(#front,#ttj-after) .v49-en{font-size:11px;letter-spacing:.14em;color:var(--df-sun,#7cffbe)}
:is(#front,#ttj-after) .ttj-ask-no .v49-jp{font-size:14.5px}
.ttj-legend2{margin:12px 0 0;padding:10px 14px;border:1px solid var(--df-line);border-radius:var(--df-radius-sm,4px);background:rgba(6,19,13,.45)}
.ttj-legend2 p{margin:0 0 8px;font-size:13.5px;line-height:1.85;color:var(--df-text-2,#9ec2b0)}
.ttj-legend2 p b{color:var(--df-text,#e6fff2)}
.ttj-legend2 .ttj-legend2-h{font-family:var(--df-font-mono);font-size:12px;letter-spacing:.12em;color:var(--df-sun,#7cffbe)}
.ttj-legend2 .ttj-legend2-n{margin-bottom:0;font-size:12.5px;color:var(--df-text-dim)}
.ttj-fixed-note{margin:12px 0 0;font-size:13.5px;line-height:1.85;color:var(--df-text-2,#9ec2b0)}
#ttj-start .ttj-howto-more{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);gap:18px;margin:18px 0 0;align-items:start}
@media (max-width:900px){#ttj-start .ttj-howto-more{grid-template-columns:minmax(0,1fr)}}
#ttj-start .ttj-ledger-moved{margin:0;padding:10px 14px;border:1px solid var(--df-line);border-radius:var(--df-radius-sm,4px)}
#ttj-start .ttj-ledger-moved .ttj-ledger{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px}
.ttj-legend2{margin:0}
#ttj-start .ttj-ledger-moved .ttj-ledger{margin:0 0 8px}
.ttj-courses{margin:0 0 clamp(18px,3vw,30px);padding:14px 18px;border:1px solid var(--df-line);border-radius:var(--df-radius-sm,4px);background:var(--df-panel,rgba(6,19,13,.65))}
.ttj-course-list{list-style:none;margin:0;padding:0}
.ttj-course-list li{margin:0;padding:8px 0;border-bottom:1px solid var(--df-line);font-size:14.5px;line-height:1.85;color:var(--df-text-2,#9ec2b0)}
.ttj-course-list li:last-child{border-bottom:0}
.ttj-course-list b{display:inline-block;min-width:8.5em;color:var(--df-text,#e6fff2)}
.ttj-course-list a{color:var(--df-sun,#7cffbe)}
@media (max-width:640px){.ttj-course-list b{display:block;min-width:0}}
:is(#front,#ttj-after) .ttj-toc-group a .ttj-toc-ans{grid-column:2/3;grid-row:2;display:block;margin-top:-2px;font-family:var(--df-font-sans,system-ui,sans-serif);font-size:12.5px;line-height:1.7;color:var(--df-text-dim);word-break:auto-phrase}
:is(#front,#ttj-after) .ttj-toc-group a:hover .ttj-toc-ans{color:var(--df-text-2)}
:is(#front,#ttj-after) .ttj-toc-group a::after{grid-row:1;grid-column:3}
#ttj-after{margin:clamp(36px,6vw,64px) 0 0}
#ttj-after .ttj-after-tools{margin:0 0 10px;display:flex;flex-wrap:wrap;gap:0 18px}
#ttj-after .ttj-after-tools .df-link{min-height:44px}
</style>
'''


def apply(s):
    # ================= 提案 24：導入部の見出し（和文を先に） =================
    s = rep(s, '<p class="ttj-reading-eyebrow">THE QUESTION / 本レポートの問い</p>', '<p class="ttj-reading-eyebrow">' + jp_en('本レポートの問い', 'THE QUESTION') + '</p>', label='83-eb1')
    s = rep(s, '<p class="ttj-ask-no">01 / WHY</p>', '<p class="ttj-ask-no">01 ' + jp_en('なぜ問うか', 'WHY') + '</p>', label='83-no1')
    s = rep(s, '<p class="ttj-ask-no">02 / WHAT</p>', '<p class="ttj-ask-no">02 ' + jp_en('何を示すか', 'WHAT') + '</p>', label='83-no2')
    s = rep(s, '<p class="ttj-ask-no">03 / HOW</p>', '<p class="ttj-ask-no">03 ' + jp_en('どう読むか', 'HOW') + '</p>', label='83-no3')
    s = rep(s, '<p class="ttj-reading-eyebrow">STRUCTURE / 構成</p>', '<p class="ttj-reading-eyebrow">' + jp_en('構成', 'STRUCTURE') + '</p>', label='83-eb2')
    s = rep(s, '<p class="ttj-reading-eyebrow">FLOOR GUIDE / 6部22章の目次</p>', '<p class="ttj-reading-eyebrow">' + jp_en('6部22章の目次', 'FLOOR GUIDE') + '</p>', label='83-eb3')

    # ================= 「読み方」（#ttj-start の 03）：文の修正・凡例・固定版の説明・改訂日の表 =================
    i0 = s.index('<section id="ttj-start"'); i1 = s.index('</section>', i0) + len('</section>')
    sec = s[i0:i1]
    sec = rep(sec, '主張の確度は、下の三つの区分で書き分けている（<strong>出典を付けたブロック</strong>／<strong>「本レポートの見立て」「解釈」と明記した段落</strong>／<strong>PROJECTION</strong>）。ほかの12章は、第1章の「確度の地図」（観測事実から文明規模の構想までの五つの層）でも区別している。',
              '主張の確度は、下の二つの軸の印で書き分けている。段落・囲みは「主張の種類」で分け、本文では英字の札（<strong>FACT</strong>・<strong>REPORT</strong>・<strong>PROJECTION</strong> など）と、「本レポートの見立て」「解釈」の明記で示す。第5・6・11・12章の冒頭と CG の名札には、「技術の段階」の印を付ける。2026年7月固定版をもとにした12の章（第1・4・6・8・10・11・13〜18章）は、第1章の「確度の地図」の五つの層でも区別している。', label='83-how-p')
    old_leg = ('<ul class="ttj-badge-legend" aria-label="本文の書き分け"><li><span class="ttj-badge b-fact">出典ブロック</span>発表・研究で確かめた内容</li>'
               '<li><span class="ttj-badge b-interp">見立て・解釈</span>「本レポートの見立て」「解釈」と明記した、本レポートの考え</li>'
               '<li><span class="ttj-badge b-proj">PROJECTION</span>期限と判定条件を置いた主観的な予測</li></ul>')
    sec = rep(sec, old_leg, '', label='83-legend')
    # 改訂日の表（report-head から移す）
    j0 = s.index('<dl class="ttj-ledger"'); j1 = s.index('</dl>', j0) + 5
    ledger = s[j0:j1]
    k0 = s.index('<p class="ttj-flow-archive">', j1); k1 = s.index('</p>', k0) + 4
    archive = s[k0:k1]
    assert k0 == j1, '改訂日の表と注記が隣り合っていない'
    ledger_orig = ledger
    ledger = rep(ledger, '<dt>ほかの12章</dt>', '<dt>第1・4・6・8・10・11・13〜18章</dt>', label='83-ledger-dt')
    sec = rep(sec, '<p class="ttj-ask-note">', '<div class="ttj-howto-more" id="ttj-howto-more">' + LEGEND2 + '<div class="ttj-ledger-moved">' + FIXED_NOTE + ledger + archive + '</div></div><p class="ttj-ask-note">', label='83-how-end')
    s = s[:i0] + sec + s[i1:]
    # report-head から表と注記を外す（中身は上へ移した）
    s = rep(s, ledger_orig + archive, '', label='83-ledger-cut')

    # ================= 提案 7・12：時間で選ぶ読み方（「22の章を、6つの部屋でたどる」の冒頭） =================
    plan = json.loads(re.search(r'const ttjCoursePlan=(\[.*?\]);\n', s).group(1))
    s = rep(s, '</header>\n<div class="ttj-structure-steps">', '</header>\n' + courses(plan) + '\n<div class="ttj-structure-steps">', label='83-courses')
    # 食 13：六つの部屋の第 6 室の名前を本文の題にそろえる
    s = rep(s, '<small>06</small><strong>加速の測定・2100年の分岐</strong>', '<small>06</small><strong>加速の測定・7つのブレーキと2100年の分岐</strong>', label='83-room6')
    s = rep(s, "6: 'ROOM 06 — 第6部 加速の測定・2100年の分岐'", "6: 'ROOM 06 — 第6部 加速の測定・7つのブレーキと2100年の分岐'", label='83-room6-js')

    # ================= 提案 3：目次に「答え」1 行（#ttj-toc） ＋ 凡例の重複を消す ＋ 映像の呼び名 =================
    t0 = s.index('<nav id="ttj-toc"'); t1 = s.index('</nav>', t0) + 6
    toc = s[t0:t1]
    toc = rep(toc, old_leg, '', label='83-toc-legend')
    for no, key, text, _ex in ANSWERS:
        m = re.search(r'(<a href="#ttj-report-section-\d+" data-ttj-go="%s">.*?)(</a>)' % re.escape(key), toc, flags=re.S)
        assert m, '目次にない章: ' + key
        toc = toc[:m.end(1)] + '<span class="ttj-toc-ans">答え：' + text + '</span>' + toc[m.end(1):]
    toc = rep(toc, '<span class="ttj-toc-parttitle">映画集</span>', '<span class="ttj-toc-parttitle">映像（YouTube）</span>', label='83-toc-mv')
    toc = rep(toc, '<span>マスドライバーから月面基地、ダイソンスウォームまで（壮大編）</span>', '<span>映像：電磁レールからダイソンスウォームまで（AI生成）</span>', label='83-toc-epic')
    toc = rep(toc, '<p class="ttj-toc-partlead">本編を締めくくる四つの章。測定と外挿、最速シナリオの検証、7つのブレーキと10の分岐マップ、暗号の噂の検証。</p>',
              '<p class="ttj-toc-partlead">本編を締めくくる四つの章。測定と外挿、最速シナリオの検証、7つのブレーキと10の分岐マップ、暗号の噂の検証。第20章は、ある動画が描く「最速の筋書き」を一次資料と照合する章、第21章はその筋書きを年代順に並べた地図である。年と数字の多くは動画の設定であり、本レポートの予測ではない。</p>', label='83-toc-p6')
    s = s[:t0] + toc + s[t1:]
    # 提案 15：第 6 部の導入（章の区切りに出る文）
    s = rep(s, '"num": 6, "title": "加速の測定・7つのブレーキと2100年の分岐", "intro": "本編を締めくくる四つの章である。測定された事実と外挿の区別、2026〜2100年最速シナリオの検証（一次資料との照合）、7つのブレーキと10の分岐マップ、そして2026年11月の暗号をめぐる速報の検証を扱う。"',
              '"num": 6, "title": "加速の測定・7つのブレーキと2100年の分岐", "intro": "本編を締めくくる四つの章である。測定された事実と外挿の区別、2026〜2100年最速シナリオの検証（一次資料との照合）、7つのブレーキと10の分岐マップ、そして2026年11月の暗号をめぐる速報の検証を扱う。第20章は、ある動画が描く「最速の筋書き」を一次資料と照合する章、第21章はその筋書きを年代順に並べた地図である。年と数字の多くは動画の設定であり、本レポートの予測ではない。"', label='83-p6-js')

    # ================= 提案 11：旧版の用語説明 =================
    s = rep(s, '<summary>旧版の説明を参照する</summary>', '<summary>旧版（2026年7月以前）の説明。現在の見解ではありません</summary>', count=18, label='83-old-terms')

    # ================= 提案 12：構想画・YouTube のカード・用語集を、第 22 章の後ろへ =================
    a0 = s.index('<details id="ttj-frontier"')
    a1 = s.index('\n</div>\n<div id="lib-overlay"', a0)
    moved = s[a0:a1]
    assert moved.count('<details id="ttj-frontier"') == 1 and moved.count('id="ttj-glossary"') == 1 and moved.count('id="ttj-movie-epic"') == 1 and moved.count('id="ttj-movie"') == 1
    s = s[:a0] + s[a1:]
    after = ('<section id="ttj-after" class="ttj-after" aria-label="構想画・映像・用語集">'
             '<p class="ttj-after-tools"><button type="button" class="df-link ttj-art-tag" data-ttj-art="hero">構想画を拡大 ↗</button></p>\n'
             + moved + '\n</section>\n  ')
    s = insert_before(s, '<div class="pr-box" id="god-gate"', after, label='83-after')
    # 動かした先でも同じ見た目：<style> の中の「#front ＋空白」だけを置き換える
    def fix_style(m):
        return m.group(0).replace('#front ', ':is(#front,#ttj-after) ')
    n_before = s.count('#front ')
    s = re.sub(r'<style[^>]*>.*?</style>', fix_style, s, flags=re.S)
    print('[83] <style> の「#front 」→ :is(#front,#ttj-after) ：', n_before - s.count('#front '), '件')
    s = insert_before(s, '</body>', CSS, label='83-css')
    return s
