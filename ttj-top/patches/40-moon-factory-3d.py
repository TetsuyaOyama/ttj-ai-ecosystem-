"""40: 演出 02「月面基地」の 3D 化。
 (1) シーン本体（data/scene-moon-factory.js）を TTJ3D に登録する <script> を、97-moon-factory.js の直前に置く。
 (2) 97-moon-factory.js の Scene() の draw() だけを差し替える（3D で描けなければ、従来の 2D の draw2d() に戻る）。
 既存の 2D の描画・HUD・IO・静止表示・seek・replay・もう一度見る・演出を飛ばす は、そのまま。
 3D のときは、2D 用の星・地球・遠景の焼き込みと、フレーム時間による解像度の自動調整（adapt）を止める（TTJ3D の品質調整に任せる）。"""
import config
from helpers import rep, insert_before
ANCHOR = '<script data-src="themes/green/js/97-moon-factory.js">'

DRAW3D = r'''  var use3d=false,view3d=null,tried3d=false;
  try{use3d=!!(window.TTJ3D&&TTJ3D.supported())}catch(_){use3d=false}
  /* 3D のコマの上に、機体の識別札（UNIT-nn）を 2D で重ねる。位置は 3D 側が計算した画面座標（-1〜1） */
  function overlay3d(t){var tg=view3d&&view3d.inst&&view3d.inst.tags;if(!tg||!tg.length)return;
    cx.setTransform(1,0,0,1,0,0);cx.globalCompositeOperation='source-over';
    for(var i=0;i<tg.length;i++){var o=tg[i];if(!(o.a>.02))continue;var x=(o.x*.5+.5)*W,y=(.5-o.y*.5)*H,d=DPR*.95;
      if(x<W*.04||x>W*.86||y<H*.2||y>H*.92)continue;
      cx.save();cx.globalAlpha=Math.min(1,o.a);cx.font='500 '+Math.round(11*d)+'px ui-monospace,Menlo,monospace';cx.strokeStyle='rgba(124,255,190,.7)';cx.fillStyle='rgba(124,255,190,.95)';cx.lineWidth=Math.max(1,d*.9);
      var w=cx.measureText(o.s).width,sg=(x+32*d+w>W*.97)?-1:1;cx.beginPath();cx.moveTo(x,y);cx.lineTo(x+16*d*sg,y-16*d);cx.lineTo(x+(26*d+w)*sg,y-16*d);cx.stroke();
      if(sg>0)cx.fillText(o.s,x+21*d,y-20*d);else cx.fillText(o.s,x-21*d-w,y-20*d);
      cx.fillStyle='rgba(124,255,190,'+(.5+.5*Math.sin(t*6))+')';cx.fillRect(x-2*d,y-2*d,4*d,4*d);cx.restore()}}
  var asked3d=false;
  function skip2d(){return use3d&&TTJ3D.state('moon-factory')==='ready'}   /* 3D で描くと決まったあとは、2D 用の焼き込みをしない */
  function try3d(){
    if(view3d||!use3d)return;
    var st=TTJ3D.state('moon-factory');
    if(st==='idle'||st==='loading'){if(!asked3d){asked3d=true;TTJ3D.load('moon-factory',function(){if(!dead&&use3d)draw()})}return}   /* 読み込み中は 2D のまま。読めたら次のコマから 3D */
    if(st==='failed'){use3d=false;bgKey='';return}
    try{if(TTJ3D.ensure())view3d=TTJ3D.attach(cv,'moon-factory',{reduce:REDUCE,mobile:mobile})}catch(e){view3d=null}
    if(!view3d){use3d=false;bgKey=''}}
  function draw(){
    if(use3d){
      try3d();
      if(view3d){var ok=false;try{ok=view3d.render(T)}catch(e){ok=false}
        if(ok){overlay3d(T);hudUpdate(T);root.dataset.gl='3d';return}
        try{view3d.dispose()}catch(_){}view3d=null;use3d=false;bgKey=''}}
    root.dataset.gl='2d';ensureEarth2d();bakeBg();draw2d()}
'''

def apply(s):
    if not config.EMBED_SCENES:      # 埋め込みの演出を外すビルド（既定）。トップページに 3D のコードを入れない（config.py の EMBED_SCENES）
        return s
    if config.MODE == 'inline':
        s = insert_before(s, ANCHOR, config.inline_tag('moon-factory'), label='40-scene')
    s = rep(s, '  function draw(){\n    var t=T,cm=cam(t),i2,q,mob=vw<700;LP.length=0;', DRAW3D + '  function draw2d(){\n    var t=T,cm=cam(t),i2,q,mob=vw<700;LP.length=0;', label='40-draw')
    s = rep(s, '  function ensureEarth(){if(!earth)earth=bakeEarth(mobile?72:110);', '  function ensureEarth(){if(!skip2d())ensureEarth2d()}\n  function ensureEarth2d(){if(!earth)earth=bakeEarth(mobile?72:110);', label='40-earth')
    s = rep(s, '  function bakeBg(){var key2=W+\'x\'+H;if(key2===bgKey)return;', '  function bakeBg(){if(skip2d())return;var key2=W+\'x\'+H;if(key2===bgKey)return;', label='40-bakebg')
    s = rep(s, 'if(!NOADAPT){ema=ema*.9+dt*1000*.1;emaN++;', 'if(!NOADAPT&&!skip2d()){ema=ema*.9+dt*1000*.1;emaN++;', label='40-adapt')
    s = rep(s, '    destroy:function(){dead=true;if(raf)cancelAnimationFrame(raf);io.disconnect();ro.disconnect()}}}', '    destroy:function(){dead=true;if(raf)cancelAnimationFrame(raf);io.disconnect();ro.disconnect();if(view3d){try{view3d.dispose()}catch(_){}view3d=null}}}}', label='40-destroy')
    return s
