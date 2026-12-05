"""組み立ての設定（ここ 1 か所）。演出ファイルを足す・外すときは、FILES と SCENES だけを直す。
  VERSION : 外部ファイルの ?v= の値（キャッシュ対策）。ttj3d/ の中身を変えたら、ここを 1 つ上げる。
  FILES   : 3D のコードの 1 ファイル 1 行。(キー, 出力ファイル名, patches/data/ の元ファイル)。読み込み順＝この並び。
  SCENES  : 演出ごとの、読み込むファイルのキー（three と kit は全演出の前に必ず読む）。cfg は、枠（host3d）の定義で、index.html に残す。
MODE は apply.py が external / inline のどちらかに設定する。"""
import os
VERSION = '48a'
# EMBED_SCENES：False（既定）＝演出 01〜05 の無音の埋め込み枠をトップページに置かない。トップは「CG で見る」の節（patches/70-cg-films.py）から再生ページ（ttj3d/play.html）へ送る。
#               True ＝これまでどおり（埋め込みの演出つき。3D のコード・host3d・cfg をトップに入れる。tests/test_v47.py・test_3d_*.py はこちら用）。
EMBED_SCENES = False
FILES = [
    ('three',        'three.r128.min.js', 'three.r128.min.js'),
    ('kit',          'kit.js',            'ttj3d-kit.js'),
    ('earth-launch', 'earth-launch.js',   'scene-earth-launch.js'),
    ('moon-factory', 'moon-factory.js',   'scene-moon-factory.js'),
    ('dyson-common', 'dyson-common.js',   'scene-dyson-common.js'),
    ('mercury',      'mercury.js',        'scene-mercury.js'),
    ('orbital-factory', 'orbital-factory.js', 'scene-orbital-factory.js'),
    ('dyson',        'dyson.js',          'scene-dyson.js'),
]
BASE_FILES = ['three', 'kit']
SCENES = [
    # id（TTJ3D の登録名）, 読み込むファイル, 枠の選択子（近づいたら読み込む目印）, 枠の定義（3D 専用の枠だけ）
    dict(id='earth-launch',      files=['earth-launch'],            sel='#earth-launch',      cfg=None),
    dict(id='moon-factory',      files=['moon-factory'],            sel='#moon-factory',      cfg=None),
    dict(id='mercury-dismantle', files=['dyson-common', 'mercury'], sel='#mercury-dismantle', cfg='cfg-mercury.js'),
    dict(id='orbital-factory',   files=['dyson-common', 'orbital-factory'], sel='#orbital-factory', cfg='cfg-orbital-factory.js'),
    dict(id='dyson-swarm',       files=['dyson-common', 'dyson'],   sel='#dyson-swarm',       cfg='cfg-dyson.js'),
]
# 再生ページ（ttj3d/play.html。patches/play_build.py）：演出の並び。script ＝ 台本（patches/data/ にあれば再生できる。無ければ「準備中」）。
# 演出を足す・台本ができたときは、ここに 1 行（台本のファイルを置いて、もう一度組み立てる）。cfg と読み込むファイルは SCENES から取る。
PLAY = [
    dict(id='earth-launch',      num='01', title='地球離脱',         script='script-earth-launch.js'),
    dict(id='moon-factory',      num='02', title='月面基地',         script='script-moon-factory.js'),
    dict(id='mercury-dismantle', num='03', title='水星解体',         script='script-mercury.js'),
    dict(id='orbital-factory',   num='04', title='軌道工場',         script='script-orbital-factory.js'),
    dict(id='dyson-swarm',       num='05', title='ダイソンスウォーム', script='script-dyson.js'),
]
MODE = 'external'
DATA = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'data')

def src(key):
    for k, name, data in FILES:
        if k == key:
            t = open(os.path.join(DATA, data), encoding='utf-8').read()
            return t
    raise KeyError(key)
def filename(key):
    return [n for k, n, d in FILES if k == key][0]
def read(name):
    t = open(os.path.join(DATA, name), encoding='utf-8').read()
    assert '</script' not in t.lower() and '<!--' not in t, name
    return t.rstrip('\n')
def inline_tag(key):
    """inline モードのときの <script>。external のときは空（ファイルは apply.py が ttj3d/ に書く）。"""
    if MODE != 'inline':
        return ''
    t = src(key)
    assert '</script' not in t.lower() and '<!--' not in t, key
    if key == 'three':
        assert 'SPDX-License-Identifier: MIT' in t[:300]
        return '<script type="text/plain" id="ttj3d-three-src" data-src="vendor/three.r128.min.js">' + t.rstrip('\n') + '</script>\n'
    return '<script id="ttj3d-f-%s">\n' % key + t.rstrip('\n') + '\n</script>\n'
def loader_table():
    import json
    return json.dumps(dict(mode=MODE, v=VERSION, dir='ttj3d/', files={k: n for k, n, d in FILES}, base=BASE_FILES,
                           scenes={s['id']: dict(files=s['files'], sel=s['sel']) for s in SCENES}), ensure_ascii=False, separators=(',', ':'))
