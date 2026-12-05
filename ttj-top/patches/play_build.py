"""再生ページ（ttj3d/play.html）の組み立て。apply.py の external モードから呼ばれる（config.PLAY が元の表）。
 出力（ttj3d/）：play.html／player.css／player.js／loader.js（TTJ3D のローダー。同じ元ファイル、表だけ再生ページ用）／scripts.js（共通部＋各演出の台本＋3D 専用の枠の定義）。
 演出の台本（script-*.js）が patches/data/ に無い演出、または config.SCENES に無い演出は「準備中」（一覧にだけ出る）。台本が増えたら、もう一度組み立てるだけでよい。"""
import os, json, shutil, subprocess

def entries(config):
    sc = {s['id']: s for s in config.SCENES}
    out = []
    for e in config.PLAY:
        has = os.path.exists(os.path.join(config.DATA, e['script']))
        s = sc.get(e['id'])
        cfg = s['cfg'] if s else None
        if cfg and not os.path.exists(os.path.join(config.DATA, cfg)):
            cfg = None
        out.append(dict(id=e['id'], num=e['num'], title=e['title'], anchor=(e.get('anchor', e['id']) if config.EMBED_SCENES else 'cg-films'), script=e['script'], cfg=cfg, ready=bool(has and s)))
    return out

def ready_ids(config):
    return [e['id'] for e in entries(config) if e['ready']]

def scripts_js(config):
    es = entries(config)
    parts = [config.read('scripts.js')]
    for e in es:
        if not e['ready']:
            continue
        if e['cfg']:
            parts.append("(function(){var TTJ3DHost={define:function(c){TTJPLAY.cfg[c.id]=c}};\n" + config.read(e['cfg']) + "\n})();")
        parts.append(config.read(e['script']))
    parts.append('TTJPLAY.order=' + json.dumps([dict(id=e['id'], num=e['num'], title=e['title'], anchor=e['anchor'], ready=e['ready']) for e in es], ensure_ascii=False, separators=(',', ':')) + ';')
    return '\n'.join(parts) + '\n'

def loader_js(config):
    t = json.loads(config.loader_table())
    t['mode'] = 'external'; t['dir'] = ''
    for s in t['scenes'].values():
        s['sel'] = '#ttj-play-none'       # 再生ページには演出の枠が無い（近づいたら先に読む仕組みは使わない）
    js = config.read('ttj3d-loader.js')
    assert js.count('/*@TABLE@*/null') == 1
    return js.replace('/*@TABLE@*/null', json.dumps(t, ensure_ascii=False, separators=(',', ':'))) + '\n'

def write(config, d):
    v = config.VERSION
    page = open(os.path.join(config.DATA, 'play.html'), encoding='utf-8').read()
    out = {
        'play.html': page.replace('@V@', v).rstrip('\n') + '\n',
        'player.css': config.read('player.css') + '\n',
        'player.js': config.read('player.js') + '\n',
        'loader.js': loader_js(config),
        'scripts.js': scripts_js(config),
    }
    pd = os.path.join(config.DATA, 'posters')
    if os.path.isdir(pd):                                     # ポスター画像（tools/make_posters.py で作る）
        os.makedirs(os.path.join(d, 'posters'), exist_ok=True)
        for f in sorted(os.listdir(pd)):
            shutil.copy(os.path.join(pd, f), os.path.join(d, 'posters', f))
            print('[ttj3d/play] posters/%s  %d bytes' % (f, os.path.getsize(os.path.join(pd, f))))
    for name, text in out.items():
        open(os.path.join(d, name), 'w', encoding='utf-8').write(text)
        print('[ttj3d/play] %s  %d bytes' % (name, len(text.encode('utf-8'))))
    print('[ttj3d/play] 再生できる演出: %s' % ', '.join(ready_ids(config)))

def cards(config):
    """トップページのカード用：台本（scripts.js を node で評価）から、各演出の題・一言・所要時間を取る。台本が無い演出は入れない。"""
    js = scripts_js(config)
    prog = ("var window=globalThis;" + js + ";var o=TTJPLAY.order.filter(function(e){return e.ready}).map(function(e){var d=TTJPLAY.scenes[e.id],c=TTJPLAY.cfg[e.id]||{},st=d.stretch||1.6,end=d.end||c.end;"
            "return {id:e.id,num:e.num,title:d.title||c.title||e.title,tagline:d.tagline||'',D:end*st,dur:TTJPLAY.durText(end*st)}});console.log(JSON.stringify(o))")
    r = subprocess.run(['node', '-e', prog], capture_output=True, text=True, timeout=60)
    assert r.returncode == 0, r.stderr[:300]
    return json.loads(r.stdout)
