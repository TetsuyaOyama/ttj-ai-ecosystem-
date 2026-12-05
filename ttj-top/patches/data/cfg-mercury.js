/* cfg-mercury.js — 3D 専用の枠の定義（index.html に残す。演出本体は外部ファイル）。§13-4 の段階。印（実機あり／研究段階／構想／可視化）は §13-2。 */
TTJ3DHost.define({
 key:'mercury',id:'mercury-dismantle',scene:'mercury-dismantle',global:'__mercury',hash:'#mercury-dismantle',after:'#moon-factory',skipHref:'#orbital-factory',
 kicker:'MERCURY DISMANTLING',title:'水星解体',
 stages:[[0,'接近'],[6,'採掘と選鉱','構想'],[15,'荷にする','構想'],[22,'電磁射出','構想'],[31,'弧を描く荷','構想'],[36,'自己複製','構想']],end:40,still:39.9,doneName:'稼働中',
 aria:'水星解体の構想画（演出）',
 alt:'水星に向かう輸送船団から始まり、昼夜の境に近い地表で岩を掘って砕き、同じ大きさの荷に固め、電磁レールで撃ち出す。荷は細い弧を描いて軌道の工場へ上がり、地表では設備が増えていく構想画。',
 desc:'輸送船団が水星に着き、昼夜の境に近い地表で岩を掘って砕き、同じ大きさの荷に固めて、電磁レール（電気の力で撃ち出すレール）で宇宙へ撃ち出す。荷は細い弧を描いて、軌道の工場へ。地表では、設備が自分と同じ設備を増やしていく構想。',
 keywords:[
  {at:2.4,dur:3.4,word:'水星解体',sub:'ある試算（2013年）では約31年。机上の計算で、実際にできるとは限らない'},
  {at:9.6,dur:4.2,word:'マグネシウムとケイ素',sub:'水星の鉄の大半は核にある。表面の岩は、マグネシウムとケイ素が主役'},
  {at:23.2,dur:4.2,word:'マスドライバー',sub:'火薬ではなく電気の力で荷を撃ち出すレール。原理と小型の試作は1970年代'},
  {at:36.6,dur:3.2,word:'自己複製工場',sub:'機械が機械を作る、という構想'}],
 tags:[
  {id:'solar',at:6.6,end:10.6,label:'太陽電池の畑',mark:'構想',dir:'ur',m:0},
  {id:'pit',at:10,end:14.6,label:'採掘場',mark:'構想',dir:'ur'},
  {id:'crusher',at:11.4,end:14.9,label:'砕いて選り分け',mark:'構想',dir:'ul'},
  {id:'plant',at:15.8,end:21.4,label:'荷にする設備',mark:'構想',dir:'ul'},
  {id:'pellets',at:18,end:21.6,label:'同じ大きさの塊',mark:'構想',dir:'ur'},
  {id:'rail',at:22.6,end:30.2,label:'電磁レール',mark:'構想',dir:'ur'},
  {id:'coil',at:24.2,end:30.2,label:'コイルの通電',mark:'可視化',dir:'ul',m:0},
  {id:'arc',at:31.8,end:35.6,label:'荷の弧',mark:'構想',dir:'ul'},
  {id:'factorydot',at:33,end:35.9,label:'軌道の工場',mark:'構想',dir:'dr'},
  {id:'rep',at:36.8,end:40,label:'増える設備',mark:'構想',dir:'ur'}],
 toc:{title:'水星解体（演出）',order:1.2}
});
