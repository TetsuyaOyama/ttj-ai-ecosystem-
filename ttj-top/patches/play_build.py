"""再生ページ（ttj3d/play.html）の組み立て。apply.py の external モードから呼ばれる（config.PLAY が元の表）。
 出力（ttj3d/）：play.html／player.css／player.js／loader.js（TTJ3D のローダー。同じ元ファイル、表だけ再生ページ用）／scripts.js（共通部＋各演出の台本＋3D 専用の枠の定義）。
 演出の台本（script-*.js）が patches/data/ に無い演出、または config.SCENES に無い演出は「準備中」（一覧にだけ出る）。台本が増えたら、もう一度組み立てるだけでよい。"""
import os, json

def entries(config):
    sc = {s['id']: s for s in config.SCENES}
    out = []
    for e in config.PLAY:
        has = os.path.exists(os.path.join(config.DATA, e['script']))
        s = sc.get(e['id'])
        cfg = s['cfg'] if s else None
        if cfg and not os.path.exists(os.path.join(config.DATA, cfg)):
            cfg = None
        out.append(dict(id=e['id'], num=e['num'], title=e['title'], anchor=e.get('anchor', e['id']), script=e['script'], cfg=cfg, ready=bool(has and s)))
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
    for name, text in out.items():
        open(os.path.join(d, name), 'w', encoding='utf-8').write(text)
        print('[ttj3d/play] %s  %d bytes' % (name, len(text.encode('utf-8'))))
    print('[ttj3d/play] 再生できる演出: %s' % ', '.join(ready_ids(config)))
