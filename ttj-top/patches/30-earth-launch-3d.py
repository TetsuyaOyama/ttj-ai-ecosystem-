"""30: 演出 01「地球離脱」の 3D 化。
 (1) シーン本体（data/scene-earth-launch.js）を TTJ3D に登録する <script> を、96-earth-launch.js の直前に置く。
 (2) 96-earth-launch.js の Scene() の render() だけを差し替える（3D で描けなければ、従来の 2D の draw(T) に戻る）。
 既存の 2D の描画・HUD・IO・静止表示・seek・replay は、そのまま。"""
import config
from helpers import rep, insert_before
ANCHOR = '<script data-src="themes/green/js/96-earth-launch.js">'

OVERLAY = r'''
 /* ---- 3D のコマの上に、2D の文字を重ねる（速度表示・出発案内板・縁の暗がり）。2D 版 draw() の同じ部分と同じ見た目 ---- */
 var use3d=false,view3d=null,tried3d=false;
 try{use3d=!!(window.TTJ3D&&TTJ3D.supported())}catch(_){use3d=false}
 function overlay3d(T){
 var Tm=Math.min(T,30),U=Math.min(W,H);
 ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
 function txt(s,x,y,size,color,align,alpha){
 ctx.save();ctx.globalAlpha=alpha==null?1:c01(alpha);
 ctx.font='700 '+Math.max(9,Math.round(size))+'px ui-monospace,Menlo,Consolas,monospace';
 ctx.fillStyle=color;ctx.textAlign=align||'left';ctx.textBaseline='middle';
 ctx.fillText(s,x,y);ctx.restore();
 }
 var vg=ctx.createRadialGradient(W*.5,H*.5,Math.min(W,H)*.40,W*.5,H*.5,Math.hypot(W,H)*.62);
 vg.addColorStop(0,'rgba(2,8,6,0)');vg.addColorStop(1,'rgba(2,8,6,.40)');
 ctx.fillStyle=vg;ctx.fillRect(0,0,W,H);
 if(Tm<9.2){
 var vel=Tm<4.3?3.2*Math.pow(c01(Tm/4.3),1.65):lerp(3.2,7.4,ss(4.3,9,Tm));
 var va=1-ss(8.8,9.2,Tm);
 txt('VEL '+vel.toFixed(2)+' km/s',W*.045,H*.775,U*.034,'#C9FFE4','left',va);
 txt(Tm<4.3?'ACCEL 3.0 G — MASS DRIVER / TRACK 07':'MAIN ENGINE — ASCENT',W*.045,H*.775+U*.052,U*.022,'rgba(124,255,190,.75)','left',va);
 }
 var bA=ss(14.5,15.5,Tm)*(1-ss(21,21.8,Tm));
 if(bA>0){
 var land=W>H,pw=land?W*.40:W*.88,bx=land?W*.565:W*.06,by=H*.585,bh=U*.315,rh=bh/4.4;
 ctx.save();ctx.globalAlpha=bA;
 ctx.fillStyle='rgba(2,12,8,.85)';ctx.fillRect(bx,by,pw,bh);
 ctx.strokeStyle='#1F5C44';ctx.lineWidth=Math.max(1,DPR);ctx.strokeRect(bx,by,pw,bh);
 txt('DEPARTURES — ORBITAL PORT',bx+pw*.045,by+rh*.55,U*.025,'#7CFFBE','left',bA);
 ctx.fillStyle='rgba(124,255,190,.35)';ctx.fillRect(bx+pw*.045,by+rh*1.05,pw*.91,1);
 var rows=[
 ['MOON LINE','GATE 3',Tm<18.5?'BOARDING 搭乗中':'FINAL CALL まもなく出発',1],
 ['MARS CARGO','GATE 7','LOADING 積込中',0],
 ['COLONY SHUTTLE','GATE 1','ON TIME 定刻',0]];
 for(var ri=0;ri<3;ri++){
 var ry=by+rh*(1.55+ri),rw=rows[ri];
 if(rw[3]){ctx.fillStyle='rgba(0,255,133,.12)';ctx.fillRect(bx+pw*.02,ry-rh*.42,pw*.96,rh*.84);}
 txt(rw[0],bx+pw*.045,ry,U*.024,'#C9FFE4','left',bA);
 txt(rw[1],bx+pw*.345,ry,U*.024,'rgba(201,255,228,.75)','left',bA);
 var stA=rw[3]&&Tm>=18.5?.55+.45*Math.sin(T*6):1;
 txt(rw[2],bx+pw*.955,ry,U*.024,rw[3]?'#C8FF3D':'rgba(201,255,228,.6)','right',bA*stA);
 }
 ctx.restore();
 }
 }
 var asked3d=false;
 function try3d(){
 if(view3d||!use3d)return;
 var st=TTJ3D.state('earth-launch');
 if(st==='idle'||st==='loading'){if(!asked3d){asked3d=true;TTJ3D.load('earth-launch',function(){if(!dead&&use3d)render()})}return}   /* 読み込み中は 2D のまま。読めたら次のコマから 3D */
 if(st==='failed'){use3d=false;return}
 try{if(TTJ3D.ensure())view3d=TTJ3D.attach(cv,'earth-launch',{reduce:REDUCE,mobile:mobile})}catch(e){view3d=null}
 if(!view3d)use3d=false;
 }
 function render(){
 if(use3d){
 try3d();
 if(view3d){
 var ok=false;try{ok=view3d.render(T)}catch(e){ok=false}
 if(ok){overlay3d(T);hudUpdate(T);root.dataset.gl='3d';return}
 try{view3d.dispose()}catch(_){}view3d=null;use3d=false;
 }
 }
 root.dataset.gl='2d';
 draw(T);
 }
'''

def apply(s):
    if not config.EMBED_SCENES:      # 埋め込みの演出を外すビルド（既定）。トップページに 3D のコードを入れない（config.py の EMBED_SCENES）
        return s
    if config.MODE == 'inline':
        s = insert_before(s, ANCHOR, config.inline_tag('earth-launch'), label='30-scene')
    # 土台の 2D 版でも、幅 1280 で「GATE 3」と「FINAL CALL まもなく出発」が重なる。列の位置だけを直す（文言は変えない）
    s = rep(s, "txt(rw[1],bx+pw*.47,ry,U*.024,'rgba(201,255,228,.75)','left',bA);", "txt(rw[1],bx+pw*.345,ry,U*.024,'rgba(201,255,228,.75)','left',bA);", label='30-board-2d')
    s = rep(s, ' function render(){draw(T)}\n', OVERLAY.lstrip('\n'), label='30-render')
    s = rep(s, ' destroy:function(){\n dead=true;stop();io.disconnect();if(ro)ro.disconnect();else window.removeEventListener(\'resize\',onResize);\n document.removeEventListener(\'visibilitychange\',onVis);\n }\n };\n}\n\nfunction sceneHTML',
            ' destroy:function(){\n dead=true;stop();io.disconnect();if(ro)ro.disconnect();else window.removeEventListener(\'resize\',onResize);\n document.removeEventListener(\'visibilitychange\',onVis);\n if(view3d){try{view3d.dispose()}catch(_){}view3d=null}\n }\n };\n}\n\nfunction sceneHTML', label='30-destroy')
    return s
