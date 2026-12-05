/* scripts.js — 再生ページ（play.html）の台本の入口。組み立て（patches/play_build.py）が、このファイルの後ろに
   各演出の台本（script-*.js）と、3D 専用の枠の定義（cfg-*.js）を続けて 1 つにして、ttj3d/scripts.js に出す。

 文言を直すときは、各演出の script-*.js（字幕 subs と効果音のキュー cues）を触る。このファイルは共通の部分：
   TTJPLAY.define(id, def)   台本の登録（各 script-*.js の中身）
   TTJPLAY.moods             音楽の雰囲気（静かな和音のパッド）
   TTJPLAY.auto              台本が cues／mood を持たない演出（03〜05）の、段階の開始に結びつけた効果音と雰囲気

 def の項目（太字は必須）
   title    題（枠の cfg にあればそれを使う）          kicker  英字の見出し（例 'SCENE 02 / LUNAR BASE'）
   tagline  一言（一覧と題の横に出る）                 stretch 引き伸ばしの倍率（既定 1.6。シーンには t / stretch を渡す）
   stages   [[開始秒, 名前, 印?], …]（シーンの秒。cfg にあれば省略可）   end・still  シーンの終わり・静止の秒（同上）
   poster   再生前に出すコマ（シーンの秒）            keywords  [{at,dur,word,wordSub,sub}]（cfg にあれば省略可）
   subs     字幕 [{at, end, text, say?}]  at・end は再生ページの秒（シーンの秒 × stretch）。text の字数 ≤ (end − at) × 4.2
            say は、読み上げだけ読みを変えたいとき（かな書き等）
   cues     効果音 [{at, name}]（at は再生ページの秒）。または段階に結びつけて {stage:n, dt:秒, name}／{stageName:'射出', dt, name}
            （stageName は正規表現の文字列。'精錬|荷にする' のように |。dt はシーンの秒。段階の名や秒が変わっても追従する）
   mood     音楽の雰囲気の名前（TTJPLAY.moods のキー）
   stageBlip  false にすると、段階の変わり目の短い電子音を出さない（既定は出す） */
(function(){
'use strict';
var P=window.TTJPLAY=window.TTJPLAY||{};
P.scenes=P.scenes||{};P.cfg=P.cfg||{};P.order=P.order||[];
P.define=function(id,def){P.scenes[id]=def};

/* ---- 音楽の雰囲気：和音（4 声）の進行。段階が変わるたびに次の和音へ。arp は、和音の音を高くして静かに鳴らす順番（-1 は休み） ---- */
P.moods={
 ascent:{prog:[[110,164.8,220,329.6],[98,146.8,196,293.7],[87.3,130.8,196,261.6],[110,164.8,246.9,329.6],[130.8,196,261.6,392],[98,146.8,220,329.6]],arp:[0,2,1,3,2,-1,3,1],step:.75,pulse:0},
 lunar:{prog:[[73.4,110,146.8,220],[65.4,98,130.8,196],[87.3,130.8,174.6,261.6],[73.4,110,174.6,220],[58.3,87.3,130.8,196],[98,146.8,196,293.7],[73.4,110,164.8,220],[110,164.8,220,329.6],[130.8,196,261.6,392]],arp:[0,-1,2,1,-1,3,2,-1],step:1,pulse:0},
 forge:{prog:[[55,82.4,110,164.8],[49,73.4,98,146.8],[55,82.4,123.5,164.8],[65.4,98,130.8,196],[55,82.4,110,174.6],[73.4,110,146.8,220]],arp:[0,-1,-1,2,-1,1,-1,-1],step:1,pulse:1.5},
 orbit:{prog:[[98,146.8,196,293.7],[110,164.8,220,329.6],[87.3,130.8,174.6,261.6],[98,146.8,220,293.7],[110,164.8,246.9,329.6],[87.3,130.8,196,261.6],[98,146.8,196,329.6],[130.8,196,261.6,392]],arp:[0,2,3,1,2,-1,1,3],step:.75,pulse:0},
 solar:{prog:[[98,146.8,246.9,392],[110,164.8,261.6,392],[130.8,196,329.6,392],[98,146.8,196,293.7],[146.8,220,293.7,440],[130.8,196,261.6,392]],arp:[0,1,2,3,2,1,-1,3],step:.75,pulse:0}
};

/* ---- 演出 03〜05：効果音と雰囲気を、段階の開始に結びつける（台本の側に cues／mood が無いとき、これを使う） ----
   台本の段階の名前（stageName。正規表現の文字列）か、番号（stage）で指定。見つからない段階の分は黙って捨てる */
P.auto={
 'mercury-dismantle':{mood:'forge',cues:[
  {stageName:'接近',dt:.3,name:'swell'},{stageName:'接近',dt:3.2,name:'whoosh'},
  {stageName:'掘削|採掘',dt:.4,name:'rumble'},{stageName:'掘削|採掘',dt:4,name:'thud'},
  {stageName:'精錬|荷にする',dt:.4,name:'ignite'},{stageName:'精錬|荷にする',dt:3.5,name:'hum'},
  {stageName:'電磁射出',dt:.2,name:'rail'},{stageName:'電磁射出',dt:3.4,name:'launch'},{stageName:'電磁射出',dt:5.5,name:'launch'},
  {stageName:'弧',dt:.5,name:'whoosh'},
  {stageName:'自己複製',dt:.6,name:'up'},{stageName:'自己複製',dt:3,name:'chime'}]},
 'orbital-factory':{mood:'orbit',cues:[
  {stageName:'荷を受ける',dt:.3,name:'swell'},{stageName:'荷を受ける',dt:5.2,name:'dock'},
  {stageName:'全景',dt:.6,name:'ping'},
  {stageName:'太陽炉',dt:.5,name:'beam'},{stageName:'太陽炉',dt:3,name:'power'},
  {stageName:'酸素',dt:.5,name:'hum'},{stageName:'酸素',dt:4,name:'ping'},
  {stageName:'ケイ素|薄膜',dt:.5,name:'hiss'},{stageName:'ケイ素|薄膜',dt:5,name:'up'},
  {stageName:'組み立て|基板',dt:.8,name:'lock'},{stageName:'組み立て|基板',dt:4,name:'clang'},
  {stageName:'検査|出荷',dt:.4,name:'beam'},{stageName:'検査|出荷',dt:3.2,name:'launch'},
  {stageName:'編隊',dt:.4,name:'swell'},{stageName:'編隊',dt:2.6,name:'chime'}]},
 'dyson-swarm':{mood:'solar',cues:[
  {stageName:'パネル製造',dt:.4,name:'power'},{stageName:'軌道へ',dt:.6,name:'launch'},
  {stageName:'最初の一枚',dt:.4,name:'swell'},{stageName:'最初の一枚',dt:3.5,name:'ding'},
  {stageName:'増殖|増える',dt:.4,name:'up'},{stageName:'増殖|増える',dt:3.4,name:'up'},{stageName:'増殖|増える',dt:6.2,name:'up'},
  {stageName:'リング',dt:.4,name:'rail'},{stageName:'リング',dt:3.2,name:'ping'},
  {stageName:'完成',dt:.3,name:'chime'},
  {stageName:'送電',dt:.4,name:'beam'},{stageName:'送電',dt:4.2,name:'big'}]}
};

/* 読み上げの読みかえ（字幕の表示は変えない）。字幕ごとに say を書けば、そちらが優先 */
P.say=[['「',''],['」',''],['km','キロメートル'],['Ⅱ','ツー'],[/(^|[^A-Za-z])II(?![A-Za-z])/g,'$1ツー'],['CG','シージー'],['AI','エーアイ']];

/* 所要時間の言い方：60 秒未満は 5 秒単位、以上は「1分10秒」（5 秒単位に丸める） */
P.durText=function(sec){
 var s=Math.max(5,Math.round(sec/5)*5),m=Math.floor(s/60),r=s%60;
 return '約'+(m?m+'分'+(r?r+'秒':''):r+'秒');
};
})();
