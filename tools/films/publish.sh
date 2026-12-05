#!/bin/bash
# アニメーション解説を公開する（ブランチ → コミット → push → プルリクエスト → squash マージ → main を同期）。
# 使い方: tools/films/publish.sh <ブランチ名> "<題名>" "<本文>"
# 事前に、作業用のブランチへ切りかえ、ビルドとつなぎ込みを済ませておく。
#
# 環境変数（どちらも任意）:
#   FILMS_FORBIDDEN_WORDS  公開ページに入っていてはいけない語を「|」で区切って渡す。
#                          語の一覧そのものが手がかりになるので、このリポジトリには書かない。
#   COMMIT_TRAILER         コミットの末尾に足す行（作業セッションの帰属表示など）。
#   PR_TRAILER             プルリクエストの本文の末尾に足す行。
set -e
cd "$(dirname "$0")/../.."
REPO_SLUG=$(git remote get-url origin | sed -E 's#(\.git)?$##; s#.*[:/]([^/]+/[^/]+)$#\1#')
python3 -I - <<'PY'
import subprocess,re,os
from html.parser import HTMLParser
class P(HTMLParser):
    def __init__(s):super().__init__();s.d={}
    def handle_starttag(s,t,a):
        if t in('div','section','script','footer'):s.d[t]=s.d.get(t,0)+1
    def handle_endtag(s,t):
        if t in s.d:s.d[t]-=1
words=[w for w in os.environ.get('FILMS_FORBIDDEN_WORDS','').split('|') if w]
for l in subprocess.run(['git','status','--porcelain'],capture_output=True,text=True).stdout.split('\n'):
    f=l[3:].strip()
    if l[:2].strip()=='D' or not f.endswith('.html') or not os.path.exists(f): continue
    h=open(f,encoding='utf-8').read();p=P();p.feed(h)
    bad={k:v for k,v in p.d.items() if v}
    film='canvas id="c"' in h
    ext=re.findall(r'(?:src|href)="(https?:[^"]+)"',h) if film else []
    names=[w for w in words if w in h] if film else []
    print(f,'unbalanced',bad,'external',ext,'forbidden',len(names))
    assert not bad and not ext and not names
PY
git add -A
git commit -q -m "$2${COMMIT_TRAILER:+

$COMMIT_TRAILER}"
git push -q -u origin "$1" 2>&1 | grep -v "^remote:" || true
N=$(gh api "repos/$REPO_SLUG/pulls" -f title="$2" -f head="$1" -f base=main -f body="$3${PR_TRAILER:+

$PR_TRAILER}" --jq '.number')
echo "PR $N merged: $(gh api -X PUT "repos/$REPO_SLUG/pulls/$N/merge" -f merge_method=squash --jq '.merged')"
git checkout -q main && git fetch -q --depth=50 origin main && git reset -q --hard origin/main && git log --oneline | head -1
