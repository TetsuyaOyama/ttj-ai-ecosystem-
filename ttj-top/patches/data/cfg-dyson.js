/* cfg-dyson.js — 3D 専用の枠の定義。演出 05「ダイソンスウォーム」（§13-6）。お手本の S08〜S13 が土台（S06・S07 は演出 04 へ）。 */
TTJ3DHost.define({
 key:'dyson',id:'dyson-swarm',scene:'dyson-swarm',global:'__dyson',hash:'#dyson-swarm',after:'#orbital-factory',
 kicker:'DYSON SWARM',title:'ダイソンスウォーム',
 stages:[[0,'最初の一枚','構想'],[7,'倍々に増える','構想'],[19,'リング群','構想'],[27,'完成','構想'],[33,'送電','構想']],end:45,still:46.5,doneName:'稼働中',
 aria:'ダイソンスウォームの建造の構想画（演出）',
 alt:'工場を離れた黄金のパネルが太陽に向いて位置につき、パネルが倍々に増えて太陽を囲む9本のリングになり、送電の線が伸びていく構想画。',
 desc:'工場を離れた最初の一枚が、太陽に向いて位置につく。薄い膜ほど太陽の光に強く押される。パネルは倍々に増えて9本のリングになり、太陽を囲む群れになる。集めた電力の送電は構想で、2023年の宇宙での無線送電の実証は、小さな規模にとどまる。',
 keywords:[
  {at:1.0,dur:4.4,word:'光に押される',sub:'薄い膜ほど、太陽の光に強く押される'},
  {at:8.6,dur:4.4,word:'倍々に増える',sub:'工場が工場を作り、パネルが増える。ある試算（2013年）では約31年（机上の計算）'},
  {at:35.0,dur:4.0,word:'ダイソンスウォーム',sub:'太陽を囲んで、光を受け止める発電所の群れ'},
  {at:39.4,dur:3.2,word:'カルダシェフ・スケール',wordSub:'タイプII',sub:'文明の発達度を、使えるエネルギーの量で測る物差し'},
  {at:42.4,dur:2.6,word:'太陽系種',sub:'ひとつの惑星ではなく、太陽系全体を営む存在'}],
 tags:[
  {id:'hero',at:.8,end:6.4,label:'最初の一枚',mark:'構想',dir:'ur'},
  {id:'ring',at:20,end:26.6,label:'リング群（9本）',mark:'構想',dir:'ur'},
  {id:'swarm',at:27.6,end:32.8,label:'太陽を囲む群れ',mark:'構想',dir:'ul'},
  {id:'power',at:34,end:40,label:'送電の線',mark:'可視化',dir:'ur'},
  {id:'station',at:36,end:41.5,label:'送電ステーション',mark:'構想',dir:'ul',m:0},
  {id:'planet',at:40.2,end:45,label:'惑星への送電',mark:'構想',dir:'dr'}],
 extraHtml:'<a class="t3-full" href="dyson-full.html" target="_blank" rel="noopener">ナレーション付きの全編（277秒）を別タブで見る</a>',
 toc:{title:'ダイソンスウォーム（演出）',order:1.4}
});
