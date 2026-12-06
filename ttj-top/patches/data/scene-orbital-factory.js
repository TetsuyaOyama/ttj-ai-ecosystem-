/* scene-orbital-factory.js — 演出 04「軌道工場」（約 60 秒。新規。§13-5）。
 舞台：水星から数万 km の高い軌道。工場ステーションは、軸を常に太陽（+x）に向け、太陽に向かって「熱いもの → 日よけ → 冷やしたいもの」の順に一本の軸に並ぶ（考証チェック §3-2）。
   前面（日なた）：太陽炉、傾けた太陽電池の翼、荷の受け網。日よけ（多層の銀色の円盤）の縁より外の日なたに、集光鏡の船が斜めに浮かび、光を横から炉の受光窓へ折り曲げる。
   陰の中（日よけの後ろ）：回転する精錬棟（溶融電解の槽・酸素タンク）、刃先を太陽に向けた放熱板（光らせない。赤外線は【可視化】として、ごくうっすら）、薄膜ライン、磁場シールドの輪の船（制御区画を輪で囲む。精錬棟から離す）、基板と枠の成形、組み立てドック、出荷口。
 光と影：太陽は軸から数度ずらした平行光で、影は three の影マップ。日よけの陰に入ったものは、水星の照り返し（下からの弱い光）と、作業灯だけで見える。
 時刻 t の純粋関数。段階：荷を受ける 0–8／工場の全景 8–17／太陽炉 17–24／酸素と金属に分ける 24–32／ケイ素と薄膜 32–41／基板と枠、組み立て 41–50／検査と出荷 50–56／編隊で周回 56–60。
 大きさの対比：日よけは直径 400、輸送船は全長 8〜9、作業ドローンは 1.5 ほど（同じ単位）。炎は描かない。光の通り道・磁力線・放熱板の赤外線・コイルの通電は【可視化】。 */
(function(){
'use strict';
var T3=window.TTJ3D;if(!T3||!T3.dyson)return;
var D=T3.dyson;
T3.register('orbital-factory',{build:build});

var DEFS=[{id:'A',dur:8},{id:'B',dur:9},{id:'C',dur:7},{id:'D',dur:8},{id:'E',dur:9},{id:'F',dur:9},{id:'G',dur:6},{id:'H',dur:4}];
var CAMS={
 A:{p0:[110,-400,760],p1:[360,-215,330],g0:[150,-230,0],g1:[245,-15,0],w:[900,300],wp:[560,330]},
 B:{p0:[470,170,610],p1:[-380,210,640],g0:[200,0,0],g1:[-300,0,0],w:[1000,1100],wp:[620,760]},
 C:{p0:[470,300,300],p1:[330,140,215],g0:[250,70,0],g1:[205,70,0],w:[300,220],wp:[200,170]},
 D:{p0:[-40,90,420],p1:[-170,130,320],g0:[-70,0,0],g1:[-100,10,0],w:[230,230],wp:[150,150]},
 E:{p0:[-170,80,340],p1:[-290,60,240],g0:[-220,0,0],g1:[-245,-4,0],w:[190,150],wp:[150,130]},
 F:{p0:[-420,90,430],p1:[-520,70,310],g0:[-500,0,0],g1:[-560,0,0],w:[230,190],wp:[130,120]},
 G:{p0:[-540,60,300],p1:[-720,70,330],g0:[-600,0,0],g1:[-760,0,-60],w:[260,320],wp:[180,240]},
 H:{p0:[-1730,180,1020],p1:[-1600,200,950],g0:[-250,-200,-100],g1:[-150,-210,-120],w:[1500,1700],wp:[1100,1300]}
};
var SUNDIR=[1,.06,.09];

function build(K){
var V3=THREE.Vector3,mob=!!K.mobile,L=D.lib(K),ss=K.sstep,clamp=K.clamp,qbez=K.qbez,easeInOut=K.easeInOut,easeOut=K.easeOut,glow=K.glowSprite,mulberry32=K.mulberry32;
var B=D.bounds(DEFS),bA=B.get('A'),bB=B.get('B'),bC=B.get('C'),bD=B.get('D'),bE=B.get('E'),bF=B.get('F'),bG=B.get('G'),bH=B.get('H');
var scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(55,16/9,.5,20000);
scene.background=new THREE.Color(0x000000);scene.environment=L.env;
var r=K.renderer;if(r){r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap}
var stars=D.stars(K,scene,mob),skySun=D.skySun(K,scene,mob),sdir=new V3(SUNDIR[0],SUNDIR[1],SUNDIR[2]).normalize();
var anchors={},ST=new THREE.Group();scene.add(ST);   /* ST：工場ステーションの組（軸が x。+x が太陽） */

/* ---------- 光：太陽（影つき）、水星の照り返し（下から。影なし）、半球光 ---------- */
var sunL=new THREE.DirectionalLight(0xfff3e0,3.0);sunL.position.copy(sdir).multiplyScalar(1400);sunL.castShadow=true;
sunL.shadow.mapSize.set(mob?1024:2048,mob?1024:2048);var sc=sunL.shadow.camera;sc.left=-330;sc.right=330;sc.top=330;sc.bottom=-330;sc.near=100;sc.far=2500;sunL.shadow.bias=-.0008;sunL.shadow.normalBias=.9;sunL.shadow.radius=2;
scene.add(sunL);scene.add(sunL.target);
var shineL=new THREE.DirectionalLight(0xa9b4c8,.85);shineL.position.set(-.2,-1,.25).multiplyScalar(1000);scene.add(shineL);
var rimL=new THREE.DirectionalLight(0x6f7f9c,.22);rimL.position.set(-.6,.5,.9).multiplyScalar(1000);scene.add(rimL);
scene.add(new THREE.HemisphereLight(0x39415a,0x0a0a0e,.3));

/* ---------- 素材 ---------- */
function std(color,metal,rough,envI,o){var m=new THREE.MeshStandardMaterial({color:color,metalness:metal,roughness:rough,envMapIntensity:envI});if(o)for(var k in o)m[k]=o[k];return m}
var foilTex=K.canvasTex(512,512,function(g){   /* 多層膜のしわ（凹凸）。三角形のしわを重ねる */
 g.fillStyle='#808080';g.fillRect(0,0,512,512);var rr=mulberry32(99),i;
 for(i=0;i<420;i++){var x=rr()*512,y=rr()*512,s=18+rr()*70,a=rr()*6.28;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*s,y+Math.sin(a)*s);g.lineTo(x+Math.cos(a+1.9)*s*.8,y+Math.sin(a+1.9)*s*.8);g.closePath();var v=100+rr()*60|0;g.fillStyle='rgba('+v+','+v+','+v+','+(.25+rr()*.3)+')';g.fill()}
 var gr=g.createLinearGradient(0,0,512,512);gr.addColorStop(0,'rgba(255,255,255,.10)');gr.addColorStop(1,'rgba(0,0,0,.14)');g.fillStyle=gr;g.fillRect(0,0,512,512)},{linear:true,repeat:true,aniso:4});
foilTex.repeat.set(2,2);
var MAT={
 silver:std(0xeef1f5,.92,.2,1.15,{bumpMap:foilTex,bumpScale:2.6}),
 foilBack:std(0x2a2620,.85,.45,.18,{bumpMap:foilTex,bumpScale:1.5}),
 gold:std(0xc9a24a,.9,.34,.5),goldD:std(0x8a6d2f,.8,.42,.35),
 hull:std(0x6a727c,.6,.5,.3),dark:std(0x3a4048,.7,.5,.25),white:std(0xdfe3e8,.35,.45,.35),
 rad:std(0x232830,.8,.5,.25),cell:null,green:new THREE.MeshBasicMaterial({color:0x00ff85}),
 tankS:std(0xcfd6dc,.85,.28,.5)
};
var cellTex=K.canvasTex(256,128,function(g){g.fillStyle='#10192e';g.fillRect(0,0,256,128);g.strokeStyle='rgba(120,160,220,.6)';g.lineWidth=1;var x,y;for(x=0;x<=256;x+=16){g.beginPath();g.moveTo(x+.5,0);g.lineTo(x+.5,128);g.stroke()}for(y=0;y<=128;y+=16){g.beginPath();g.moveTo(0,y+.5);g.lineTo(256,y+.5);g.stroke()}});
MAT.cell=std(0xffffff,.55,.35,.5,{map:cellTex});
function mk(parent,geo,mat,x,y,z){var m=new THREE.Mesh(geo,mat);m.position.set(x||0,y||0,z||0);parent.add(m);return m}
function boxM(parent,w,h,d,mat,x,y,z){return mk(parent,new THREE.BoxGeometry(w,h,d),mat,x,y,z)}
function cylX(parent,rt,rb,len,mat,x,y,z,seg){var g=new THREE.CylinderGeometry(rt,rb,len,seg||24);g.rotateZ(Math.PI/2);return mk(parent,g,mat,x,y,z)}   /* 軸が x の円柱 */
function lamp(parent,x,y,z,sz,col,op){var s=glow(col||0xffe6bd,sz||7,op==null?.85:op);s.position.set(x,y,z);parent.add(s);return s}
function strutBetween(parent,A,Bp,w,mat){var d=new V3().subVectors(Bp,A),len=d.length(),m=new THREE.Mesh(new THREE.BoxGeometry(w,len,w),mat);m.position.copy(A).addScaledVector(d,.5);m.quaternion.setFromUnitVectors(new V3(0,1,0),d.normalize());parent.add(m);return m}

/* ===== 水星（下）。太陽から照らされ、昼夜の境が見える ===== */
var MC=new V3(-100,-1900,0),MR=1100,merc=new THREE.Mesh(new THREE.SphereGeometry(MR,mob?48:80,mob?32:56),new THREE.MeshStandardMaterial({map:L.mercuryTex,roughness:.97,metalness:0,envMapIntensity:.03}));
var mercG=new THREE.Group();mercG.position.copy(MC);mercG.rotation.z=Math.PI/2;mercG.add(merc);merc.userData.noShadow=true;scene.add(mercG);
var coreL=new THREE.Object3D();

/* ===== 日よけ（多層の銀色の円盤）。x=120 を中心に 5 枚。縁の輪と放射状の骨 ===== */
var SHX=120,RS=200,shade=new THREE.Group();ST.add(shade);
(function(){
 for(var i=0;i<5;i++){var g=new THREE.CylinderGeometry(RS-i*4,RS-i*4,.9,mob?40:64);g.rotateZ(Math.PI/2);var m=mk(shade,g,i===0?MAT.silver:(i===4?MAT.foilBack:MAT.silver),SHX+10-i*4.5,0,0);if(i===0)m.userData.front=true}
 var rim=new THREE.Mesh(new THREE.TorusGeometry(RS+1.5,1.8,8,mob?48:96),MAT.hull);rim.rotation.y=Math.PI/2;rim.position.set(SHX+9,0,0);shade.add(rim);
 for(var k=0;k<12;k++){var a=k/12*Math.PI*2,sp=boxM(shade,2,2,RS*.98,MAT.dark,SHX-12,0,0);sp.geometry.translate(0,0,RS*.49);sp.rotation.x=a}
 /* 縁の四隅の灯り（機械の差し色：緑） */
 for(k=0;k<8;k++){var b=k/8*Math.PI*2;boxM(shade,2.4,2.4,6,MAT.green,SHX+9,Math.cos(b)*(RS+3),Math.sin(b)*(RS+3)).rotation.x=b}
})();
anchors.shade=new V3(SHX+10,95,120);

/* ===== 中心の導管と主軸のトラス（日よけの中心を貫く） ===== */
(function(){
 cylX(ST,5.5,5.5,1010,MAT.dark,-150,0,0,10);
 for(var x=-640;x<=300;x+=70){boxM(ST,1.4,1.4,16,MAT.hull,x,0,0);boxM(ST,1.4,16,1.4,MAT.hull,x,0,0)}
})();

/* ===== 前面（日なた）：太陽炉 ===== */
var FX=205,furn=new THREE.Group();furn.position.set(FX,0,0);ST.add(furn);
var winMat=new THREE.MeshBasicMaterial({color:0xffb060}),meltTex=K.canvasTex(128,128,function(g){var rr=mulberry32(7),i;g.fillStyle='#ff9a40';g.fillRect(0,0,128,128);for(i=0;i<90;i++){var x=rr()*128,y=rr()*128,s=6+rr()*18;g.beginPath();g.arc(x,y,s,0,7);g.fillStyle=rr()>.5?'rgba(255,245,200,'+(.18+rr()*.3)+')':'rgba(255,90,20,'+(.2+rr()*.3)+')';g.fill()}},{repeat:true});
winMat.map=meltTex;
var winGlow;
(function(){
 cylX(furn,24,26,62,MAT.goldD,0,0,0,24);cylX(furn,28,28,6,MAT.dark,-30,0,0,24);cylX(furn,28,28,6,MAT.dark,30,0,0,24);
 for(var i=-2;i<=2;i++)cylX(furn,27,27,2,MAT.hull,i*11,0,0,24);
 var ring=new THREE.Mesh(new THREE.TorusGeometry(15.5,2.6,8,28),MAT.silver);ring.rotation.x=Math.PI/2;ring.position.set(0,26,0);furn.add(ring);
 var disc=new THREE.Mesh(new THREE.CircleGeometry(14,28),winMat);disc.rotation.x=-Math.PI/2;disc.position.set(0,26.6,0);disc.userData.noShadow=true;furn.add(disc);
 winGlow=glow(0xfff0d0,70,0);winGlow.position.set(0,34,0);furn.add(winGlow);
 /* 受光窓の周りの放熱・遮光の羽根 */
 for(i=0;i<4;i++){var a=i/4*Math.PI*2+.4,f=boxM(furn,1,12,1,MAT.silver,Math.cos(a)*19,28,Math.sin(a)*19);}
 /* 荷の受け口（下）。導管で受け網につながる */
 var inl=new THREE.Mesh(new THREE.CylinderGeometry(9,9,60,14),MAT.hull);inl.position.set(0,-52,0);furn.add(inl);
 anchors.furnace=new V3(FX,36,0);
})();
/* 傾けた太陽電池の翼（太陽に正対させない）。日なたに */
(function(){
 [-1,1].forEach(function(sg){
  var w=new THREE.Group();w.position.set(FX-20,0,sg*34);w.rotation.y=-sg*.6;ST.add(w);
  var arm=boxM(w,3,3,40,MAT.dark,0,0,sg*20);
  var panel=new THREE.Mesh(new THREE.BoxGeometry(3,64,150),MAT.cell);panel.position.set(0,0,sg*100);w.add(panel);
  boxM(w,3.4,2,152,MAT.gold,0,32,sg*100);boxM(w,3.4,2,152,MAT.gold,0,-32,sg*100);
 });
 anchors.wing=new V3(FX-30,30,150);
})();
/* ===== 集光鏡の船（いわゆる「太陽熱の船」）：日よけの縁より外の日なたに、斜めに。光を横から炉の受光窓へ折り曲げる ===== */
var MIRC=new V3(FX,185,0),mirrorShip=new THREE.Group();mirrorShip.position.copy(MIRC);ST.add(mirrorShip);
(function(){
 var n=new V3(.7071,-.7071,0),q=new THREE.Quaternion().setFromUnitVectors(new V3(0,1,0),n);
 var dish=new THREE.Group();dish.quaternion.copy(q);mirrorShip.add(dish);
 var disc=new THREE.Mesh(new THREE.CylinderGeometry(86,86,1,mob?40:64),MAT.silver);dish.add(disc);
 var rimT=new THREE.Mesh(new THREE.TorusGeometry(86,1.6,8,mob?40:64),MAT.hull);rimT.rotation.x=Math.PI/2;dish.add(rimT);
 for(var k=0;k<8;k++){var rb=boxM(dish,1.6,1.6,170,MAT.dark,0,-2,0);rb.rotation.y=k/8*Math.PI;}
 /* 船体（鏡の裏側）：小さな本体、太陽電池、推進器（光るのは小さな灯りだけ） */
 var bus=new THREE.Group();bus.position.copy(n).multiplyScalar(-22);mirrorShip.add(bus);
 boxM(bus,14,10,12,MAT.white,0,0,0);boxM(bus,2,2,60,MAT.dark,0,0,0);boxM(bus,1,22,40,MAT.cell,0,0,-26);boxM(bus,1,22,40,MAT.cell,0,0,26);
 lamp(bus,-8,0,0,7,0x9fd0ff,.9);
 strutBetween(mirrorShip,new V3(0,0,0),bus.position,1.4,MAT.dark);
 anchors.mirror=new V3(MIRC.x+30,MIRC.y+30,0);
})();
/* 光の通り道（【可視化】）：太陽の光（平行）→ 鏡 → 受光窓。本当は真空で光の道筋は見えない */
var beamIn=[],beamOut,beamMatIn=new THREE.MeshBasicMaterial({color:0xfff2d0,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}),beamMatOut=new THREE.MeshBasicMaterial({color:0xffe0a0,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
(function(){
 var g=new THREE.Group();ST.add(g);g.userData.noShadow=true;
 for(var i=-2;i<=2;i++){var m=new THREE.Mesh(new THREE.BoxGeometry(520,1.2,1.2),beamMatIn);m.position.set(MIRC.x+290,MIRC.y,i*30);g.add(m);m.userData.noShadow=true}
 var c=new THREE.Mesh(new THREE.CylinderGeometry(70,12,150,28,1,true),beamMatOut);c.position.set(FX,MIRC.y-80,0);g.add(c);c.userData.noShadow=true;beamOut=c;
 var c2=new THREE.Mesh(new THREE.CylinderGeometry(24,10,150,20,1,true),new THREE.MeshBasicMaterial({color:0xfff6dc,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));c2.position.copy(c.position);g.add(c2);beamOut.userData.core=c2;
})();

/* ===== 荷の受け網（水星側＝下の側面）。荷は弧の頂点で遅くなり、網に受け止められて、導管で炉の側面の受け口へ ===== */
var NR=95,NETC=new V3(FX+25,-135,0),NETA=new V3(FX+25,-60,0);
(function(){
 var g=new THREE.Group();ST.add(g);
 var ring=new THREE.Mesh(new THREE.TorusGeometry(NR,4.5,10,48),MAT.silver);ring.rotation.x=Math.PI/2;ring.position.copy(NETC);g.add(ring);for(var q=0;q<12;q++){var qa=q/12*Math.PI*2;lamp(g,NETC.x+Math.cos(qa)*NR,NETC.y-3,NETC.z+Math.sin(qa)*NR,12,0xdfffee,.95)}
 var pts=[],i,j,a;
 for(i=0;i<36;i++){a=i/36*Math.PI*2;pts.push(NETA.x,NETA.y,NETA.z,NETC.x+Math.cos(a)*NR,NETC.y,NETC.z+Math.sin(a)*NR)}
 for(j=1;j<=7;j++){var f=j/7,rad=NR*f,yy=NETA.y+(NETC.y-NETA.y)*f;for(i=0;i<24;i++){var a0=i/24*Math.PI*2,a1=(i+1)/24*Math.PI*2;pts.push(NETC.x+Math.cos(a0)*rad,yy,NETC.z+Math.sin(a0)*rad,NETC.x+Math.cos(a1)*rad,yy,NETC.z+Math.sin(a1)*rad)}}
 var lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));
 var net=new THREE.LineSegments(lg,new THREE.LineBasicMaterial({color:0xdfffee,transparent:true,opacity:.95}));g.add(net);net.userData.noShadow=true;
 for(i=0;i<4;i++){a=i/4*Math.PI*2+.8;strutBetween(g,new V3(NETC.x+Math.cos(a)*NR,NETC.y,NETC.z+Math.sin(a)*NR),new V3(FX+Math.cos(a)*9,-30,Math.sin(a)*9),2.4,MAT.hull)}
 var cond=new THREE.Mesh(new THREE.CylinderGeometry(8,10,60,14),MAT.white);cond.position.set(NETC.x,-96,0);g.add(cond);
 boxM(g,1.4,2,20,MAT.green,NETC.x+NR,NETC.y,0);
 anchors.net=new V3(NETC.x+NR,NETC.y,0);
})();

/* ===== 陰の中（日よけの後ろ）：精錬棟＝ゆっくり回る筒（溶融電解の槽）、酸素タンク、放熱板 ===== */
var DRX=-92,drum=new THREE.Group();drum.position.set(DRX,0,0);ST.add(drum);
var winMats=[],drumWin=new THREE.MeshBasicMaterial({color:0xff7a22});
(function(){
 cylX(drum,58,58,150,MAT.hull,0,0,0,32);
 for(var k=-3;k<=3;k++)cylX(drum,59.2,59.2,3,MAT.dark,k*23,0,0,32);
 /* 窓（橙）。筒が回ると、窓が流れる */
 var NW=mob?36:60,wi=new THREE.InstancedMesh(new THREE.BoxGeometry(6,3.2,2.2),drumWin,NW),dm=new THREE.Object3D();
 for(var i=0;i<NW;i++){var ring=i%5,k2=Math.floor(i/5),a=(k2+ring*.37)/(NW/5)*Math.PI*2*1;var x=-48+ring*24;dm.position.set(x,Math.cos(a)*59.5,Math.sin(a)*59.5);dm.rotation.set(a+Math.PI/2*0,0,0);dm.lookAt(x,Math.cos(a)*100,Math.sin(a)*100);dm.updateMatrix();wi.setMatrixAt(i,dm.matrix)}
 drum.add(wi);wi.userData.noShadow=true;
 /* 固定の軸ハブ（回らない）と、筒の両端の蓋 */
 var hub=new THREE.Group();hub.position.set(DRX,0,0);ST.add(hub);
 cylX(hub,14,14,190,MAT.dark,0,0,0,14);
 anchors.drum=new V3(DRX+10,60,22);
})();
/* 酸素タンク（銀の球 4 つ）と配管。窓から取り出した酸素がタンクへ */
var o2dots=[];
(function(){
 var P=[[-40,100,0],[-40,-100,0],[-120,0,100],[-120,0,-100]];
 P.forEach(function(p){
  var s=new THREE.Mesh(new THREE.SphereGeometry(21,20,14),MAT.tankS);s.position.set(p[0],p[1],p[2]);ST.add(s);
  strutBetween(ST,new V3(DRX,0,0),new V3(p[0],p[1],p[2]),2.2,MAT.hull);
  boxM(ST,3,3,12,MAT.green,p[0],p[1]+(p[1]?Math.sign(p[1])*22:0),p[2]+(p[2]?Math.sign(p[2])*22:0));
 });
 var dg=new THREE.SphereGeometry(1.5,6,5),dmat=new THREE.MeshBasicMaterial({color:0xbfe7ff}),n=mob?16:28,im=new THREE.InstancedMesh(dg,dmat,n);im.frustumCulled=false;im.userData.noShadow=true;ST.add(im);
 o2dots={im:im,n:n,P:P};
 anchors.o2=new V3(-40,100,0);
})();
/* 放熱板：板の面が太陽光と平行（刃先を太陽に向ける）。暗い色のまま。赤外線は【可視化】として、ごくうっすら */
var radIR=[],radIRMat=new THREE.MeshBasicMaterial({color:0xff4a18,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false});
(function(){
 [-1,1].forEach(function(sg){
  strutBetween(ST,new V3(DRX,0,sg*58),new V3(DRX,0,sg*110),3,MAT.dark);
  for(var i=0;i<4;i++){
   var z=sg*(118+i*38),p=boxM(ST,200,1.2,32,MAT.rad,DRX-6,0,z);
   boxM(ST,200,1.8,1.6,MAT.hull,DRX-6,0,z-sg*17);
   var ir=new THREE.Mesh(new THREE.BoxGeometry(200,3.4,32),radIRMat);ir.position.set(DRX-6,0,z);ir.userData.noShadow=true;ST.add(ir);
  }
  boxM(ST,200,3,3,MAT.hull,DRX-6,0,sg*105);
 });
 anchors.radiator=new V3(DRX+94,2,150);
})();

/* ===== 薄膜ライン：ケイ素の塊（加熱の輪が走る）→ 真空の蒸着室 → 幅の広い帯が走って巻き取られる ===== */
var FLX=-250,film=new THREE.Group();film.position.set(FLX,0,0);ST.add(film);
var webTex=K.canvasTex(256,64,function(g){var gr=g.createLinearGradient(0,0,256,0);['#7ad7ff','#b58cff','#ff9ad0','#ffd78a','#8affc6','#7ad7ff'].forEach(function(c,i){gr.addColorStop(i/5,c)});g.fillStyle=gr;g.fillRect(0,0,256,64);g.fillStyle='rgba(255,255,255,.18)';for(var y=0;y<64;y+=8)g.fillRect(0,y,256,2)},{repeat:true}),
 webMat=new THREE.MeshStandardMaterial({map:webTex,metalness:.3,roughness:.25,envMapIntensity:.7,transparent:true,opacity:.85,side:THREE.DoubleSide,emissive:0x222233,emissiveMap:null}),
 mirMat=std(0xf2f5f8,.95,.12,1.2,{side:THREE.DoubleSide}),rollMat=std(0xd8dde2,.8,.3,.5);
var takeup,heater,srcGlow,ingot;
(function(){
 /* 筐体の枠 */
 [[-1,-1],[-1,1],[1,-1],[1,1]].forEach(function(c){boxM(film,2,2,126,MAT.hull,0,c[0]*30,0).position.set(0,c[0]*30,0);var b=boxM(film,150,2,2,MAT.hull,0,c[0]*30,c[1]*34)});
 boxM(film,2,64,2,MAT.hull,-72,0,34);boxM(film,2,64,2,MAT.hull,-72,0,-34);boxM(film,2,64,2,MAT.hull,72,0,34);boxM(film,2,64,2,MAT.hull,72,0,-34);
 /* ローラー 3 本と、帯（透明な薄膜＝干渉色、アルミの膜＝鏡） */
 [[-55,10],[0,10],[55,10]].forEach(function(p){var rl=new THREE.Mesh(new THREE.CylinderGeometry(8,8,52,16),rollMat);rl.rotation.x=Math.PI/2;rl.position.set(p[0],p[1],0);film.add(rl)});
 var w1=new THREE.Mesh(new THREE.PlaneGeometry(55,50),webMat);w1.rotation.x=Math.PI/2;w1.position.set(-27.5,18.2,0);film.add(w1);
 var w2=new THREE.Mesh(new THREE.PlaneGeometry(55,50),mirMat);w2.rotation.x=Math.PI/2;w2.position.set(27.5,18.2,0);film.add(w2);
 takeup=new THREE.Mesh(new THREE.CylinderGeometry(1,1,52,20),mirMat);takeup.rotation.x=Math.PI/2;takeup.position.set(66,12,0);film.add(takeup);
 /* 蒸着源：電子ビームが当たる点だけが光る（金属の蒸気そのものは光らない） */
 boxM(film,26,10,20,MAT.dark,-27,-12,0);srcGlow=glow(0xcfe8ff,13,.0);srcGlow.position.set(-27,-5,0);film.add(srcGlow);
 var vap=new THREE.Mesh(new THREE.CylinderGeometry(19,6,24,16,1,true),new THREE.MeshBasicMaterial({color:0x9fd0ff,transparent:true,opacity:.07,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));vap.position.set(-27,4,0);vap.userData.noShadow=true;film.add(vap);
 /* ケイ素の塊（銀色）と加熱の輪 */
 ingot=new THREE.Group();ingot.position.set(-42,-10,-48);film.add(ingot);
 var cy=new THREE.Mesh(new THREE.CylinderGeometry(12,12,56,8),std(0xdfe6ee,.95,.12,1.2));cy.rotation.z=Math.PI/2;ingot.add(cy);
 heater=new THREE.Mesh(new THREE.TorusGeometry(14.5,2,8,24),new THREE.MeshBasicMaterial({color:0xaee2ff}));heater.rotation.y=Math.PI/2;ingot.add(heater);heater.userData.noShadow=true;
 anchors.film=new V3(FLX,28,0);anchors.ingot=new V3(FLX-42,2,-48);
})();

/* ===== 磁場シールドの輪の船（いわゆる「電磁場シールドの船」）：制御区画（チップ倉庫・検査室）を輪で囲む。精錬棟から離す ===== */
var RGX=-385,ringShip=new THREE.Group();ringShip.position.set(RGX,0,0);ST.add(ringShip);
var fieldLines,fieldMat=new THREE.LineBasicMaterial({color:0x6fd0ff,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false});
(function(){
 cylX(ringShip,24,24,76,MAT.white,0,0,0,24);cylX(ringShip,26,26,4,MAT.dark,-38,0,0,24);cylX(ringShip,26,26,4,MAT.dark,38,0,0,24);
 for(var i=0;i<6;i++){var a=i/6*Math.PI*2;boxM(ringShip,2.4,2.4,6,MAT.green,0,Math.cos(a)*24.5,Math.sin(a)*24.5).rotation.x=a}
 var ring=new THREE.Mesh(new THREE.TorusGeometry(88,7,12,mob?40:64),std(0x555d68,.8,.45,.4));ring.rotation.y=Math.PI/2;ringShip.add(ring);
 var ring2=new THREE.Mesh(new THREE.TorusGeometry(88,2.2,8,mob?40:64),MAT.silver);ring2.rotation.y=Math.PI/2;ring2.position.x=0;ringShip.add(ring2);
 for(i=0;i<8;i++){var a2=i/8*Math.PI*2+.2;strutBetween(ringShip,new V3(0,Math.cos(a2)*24,Math.sin(a2)*24),new V3(0,Math.cos(a2)*82,Math.sin(a2)*82),1.8,MAT.hull)}
 /* 極低温の放熱板（暗い）と、小さな推進器の灯り */
 [-1,1].forEach(function(sg){boxM(ringShip,40,1,26,MAT.rad,sg*8,sg*100,0);boxM(ringShip,40,1,26,MAT.rad,0,0,sg*100);strutBetween(ringShip,new V3(0,sg*88,0),new V3(0,sg*100,0),1.6,MAT.hull);strutBetween(ringShip,new V3(0,0,sg*88),new V3(0,0,sg*100),1.6,MAT.hull);lamp(ringShip,6,sg*92,6,6,0x9fd0ff,.8)});
 /* 磁力線（【可視化】）：輪の電流がつくる磁場。ダイポールの線 r = a·sin²θ を、軸のまわりに回して並べる */
 var pts=[],M2=5;
 for(var m=0;m<M2;m++){var ph=m/M2*Math.PI*2+.3,sc2=1+.5*(m%2);
  var prev=null;for(var k=0;k<=40;k++){var th=.12+(Math.PI-.24)*k/40,rr=88*sc2*Math.pow(Math.sin(th),2)*1.0;
   var x=rr*Math.cos(th)*1.0,rad=rr*Math.sin(th);var py=Math.cos(ph)*rad,pz=Math.sin(ph)*rad;
   if(prev)pts.push(prev[0],prev[1],prev[2],x,py,pz);prev=[x,py,pz]}}
 var fg=new THREE.BufferGeometry();fg.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));
 fieldLines=new THREE.LineSegments(fg,fieldMat);fieldLines.userData.noShadow=true;ringShip.add(fieldLines);
 anchors.ring=new V3(RGX,86,40);
})();

/* ===== 基板と枠の成形：熱い橙から冷えて灰色になる梁と板 ===== */
var PRX=-470,press=new THREE.Group();press.position.set(PRX,0,0);ST.add(press);
var bars=[];
(function(){
 boxM(press,56,46,46,MAT.hull,0,0,0);boxM(press,58,3,48,MAT.green,0,22,0);boxM(press,10,40,40,MAT.dark,-30,0,0);
 for(var i=0;i<6;i++){
  var hot=new THREE.MeshStandardMaterial({color:0x4b5058,emissive:0xff5a10,emissiveIntensity:0,metalness:.6,roughness:.5,envMapIntensity:.4}),isFrame=i%2===0;
  var m=new THREE.Mesh(isFrame?new THREE.BoxGeometry(46,3.2,3.2):new THREE.BoxGeometry(22,1.4,16),hot);ST.add(m);bars.push({m:m,mat:hot,ph:i/6,frame:isFrame,z:(i-2.5)*7});
 }
 anchors.press=new V3(PRX,26,0);
})();
function updatePress(t){
 for(var i=0;i<bars.length;i++){var b=bars[i],u=(t*.1+b.ph)%1,x=PRX-30-u*50;b.m.position.set(x,(b.frame?1:-1)*6,b.z);b.mat.emissiveIntensity=2.4*Math.pow(Math.max(0,1-u/.55),1.5)}
}

/* ===== 組み立てドック：開いたトラス、ロボットの腕、黄金の一枚（お手本の組み立て）、補給の箱「地球から：電子部品」 ===== */
var DKX=-575,dock=new THREE.Group();dock.position.set(DKX,0,0);ST.add(dock);
var arms=[],PSC=14,hero=new THREE.Group(),heroMats=[];
function heroMat(base){var m=base.clone();m.transparent=true;heroMats.push(m);return m}
var hTop,hBot,hLeft,hRight,hFace,hCorners=[],trimMat=new THREE.MeshBasicMaterial({color:0x000000,transparent:true});
(function(){
 var Lx=118,H=54;
 [[-1,-1],[-1,1],[1,-1],[1,1]].forEach(function(c){boxM(dock,Lx,6,6,MAT.hull,0,c[0]*H,c[1]*H)});
 [-1,1].forEach(function(sx){[-1,1].forEach(function(sy){boxM(dock,6,6,H*2,MAT.hull,sx*Lx/2,sy*H,0);boxM(dock,6,H*2,6,MAT.hull,sx*Lx/2,0,sy*H);strutBetween(dock,new V3(sx*Lx/2,sy*H,-H),new V3(sx*Lx/2,-sy*H,H),3,MAT.dark)})});
 for(var i=-2;i<=2;i++){boxM(dock,4,4,H*2,MAT.dark,i*24,H,0);boxM(dock,4,H*2,4,MAT.dark,i*24,0,H)}
 [-1,1].forEach(function(sz){strutBetween(dock,new V3(-Lx/2,-H,sz*H),new V3(Lx/2,H,sz*H),3,MAT.dark);strutBetween(dock,new V3(-Lx/2,H,sz*H),new V3(Lx/2,-H,sz*H),3,MAT.dark)});
 /* 腕：根本から 2 節。組み立ての間、動く */
 [[-30,H,0,-1],[30,H,0,-1],[-30,-H,0,1],[30,-H,0,1],[0,0,-H,0]].forEach(function(p,i){
  var g=new THREE.Group();g.position.set(p[0],p[1],p[2]);dock.add(g);
  var l1=new THREE.Group();g.add(l1);var s1=boxM(l1,5.5,5.5,34,MAT.gold,0,0,0);s1.position.set(0,p[3]*-0,0);
  var l2=new THREE.Group();l2.position.set(0,0,0);g.add(l2);boxM(l2,4.5,4.5,30,MAT.white,0,0,0);boxM(l2,7,7,7,MAT.green,0,0,15);mk(l2,new THREE.SphereGeometry(4.2,10,8),MAT.hull,0,0,0);
  mk(g,new THREE.SphereGeometry(7,12,10),MAT.hull,0,0,0);arms.push({g:g,l1:l1,l2:l2,s1:s1,sy:p[3],ph:i*1.3,base:p});
 });
 /* 黄金の一枚（お手本と同じ作り）。中心に組み上がる */
 hero.position.set(0,0,0);hero.scale.setScalar(PSC);dock.add(hero);
 var fm=heroMat(L.mat.frame),cm=heroMat(L.mat.face);
 hTop=new THREE.Mesh(new THREE.BoxGeometry(5.4,.38,.18),fm);hBot=hTop.clone();hLeft=new THREE.Mesh(new THREE.BoxGeometry(.38,3.66,.18),fm);hRight=hLeft.clone();
 hFace=new THREE.Mesh(new THREE.BoxGeometry(4.65,2.9,.22),cm);hero.add(hTop,hBot,hLeft,hRight,hFace);
 [[0,1.64,5.5,.1],[0,-1.64,5.5,.1],[2.51,0,.1,3.7],[-2.51,0,.1,3.7]].forEach(function(b){var m=new THREE.Mesh(new THREE.BoxGeometry(b[2],b[3],.06),trimMat);m.position.set(b[0],b[1],-.1);hero.add(m)});
 [[2.51,1.64],[-2.51,1.64],[2.51,-1.64],[-2.51,-1.64]].forEach(function(p){var s=new THREE.Mesh(new THREE.SphereGeometry(.24,12,8),fm);s.position.set(p[0],p[1],0);hero.add(s);hCorners.push(s)});
 hero.quaternion.identity();   /* 面は +z（カメラ側）を向く */
 var shine=new THREE.Mesh(new THREE.PlaneGeometry(.8,3.4),new THREE.MeshBasicMaterial({color:0xfff0c0,transparent:true,opacity:.6,blending:THREE.AdditiveBlending,depthWrite:false}));shine.position.z=.2;shine.rotation.z=.35;shine.userData.noShadow=true;hero.add(shine);hero.userData.shine=shine;
 var scan=new THREE.Mesh(new THREE.BoxGeometry(.9,PSC*3.4,.8),new THREE.MeshBasicMaterial({color:0x7cffbe,transparent:true,opacity:.8,blending:THREE.AdditiveBlending,depthWrite:false}));scan.visible=false;scan.userData.noShadow=true;dock.add(scan);
 dock.userData.scan=scan;
 /* 補給の箱「地球から：電子部品」と、運んできた小さな輸送船 */
 var sup=new THREE.Group();sup.position.set(-30,-78,40);dock.add(sup);
 boxM(sup,16,12,12,MAT.white,0,0,0);boxM(sup,16.4,2,12.4,MAT.green,0,5,0);boxM(sup,16.4,2,12.4,MAT.green,0,-5,0);
 var ship=D.makeShip(K,L,1.1);ship.position.set(-48,-84,30);ship.rotation.y=.6;dock.add(ship);ship.userData.supply=true;
 anchors.dock=new V3(DKX,60,50);anchors.supply=new V3(DKX-30,-72,40);anchors.panel=new V3(DKX,34,0);
 /* 作業灯（陰の中に点々と） */
 var lp=[[-52,52,52],[52,52,-52],[-52,-52,52],[52,-52,-52],[0,0,52],[-56,0,-52],[56,0,52]];
 lp.forEach(function(p){lamp(dock,p[0],p[1],p[2],8,0xffecc8,.9)});
 var wl=new THREE.PointLight(0xffe4be,1.4,190,1.4);wl.position.set(0,30,60);dock.add(wl);var wl2=new THREE.PointLight(0xffe4be,1.1,160,1.4);wl2.position.set(0,-20,-60);dock.add(wl2);
})();
function updateDock(t){
 var scan=dock.userData.scan;
 /* 組み立て（組み立て 41.3→47.5）、検査（47.5→50.5）、移動・出荷（50.5→）。一枚のパネルの時刻表 */
 var lt=(t-(bF.start+.3))*1.35;
 var u1=easeOut((lt-.5)/2),u2=easeOut((lt-.9)/2),u3=easeOut((lt-1.3)/2),u4=easeOut((lt-1.7)/2);
 hTop.position.set(0,1.64+(1-u1)*4.5,0);hBot.position.set(0,-1.64-(1-u2)*4.5,0);hLeft.position.set(-2.51-(1-u3)*5,0,0);hRight.position.set(2.51+(1-u4)*5,0,0);
 var fs=Math.max(.001,easeOut((lt-2.8)/2.6));hFace.scale.set(fs,fs,1);
 for(var i=0;i<4;i++){var cs=Math.max(.001,easeOut((lt-4.6-i*.2)/.6));hCorners[i].scale.set(cs,cs,cs)}
 var tu=ss((lt-5.8)/1.8);trimMat.color.setRGB(tu,tu*.62,tu*.18);
 var out=clamp((t-(bG.start+1.4))/3.6,0,1);   /* 出荷：ドックから出口へ。畳んだ形から帆のように広がる */
 var fold=out<.25?1-.92*ss(out/.25):.08+.92*ss((out-.25)/.5);
 hero.position.set(-out*(DKX+700)*-1*0-out*105,0,out*0);
 hero.scale.set(PSC*fold,PSC*fold,PSC);
 var vis=t>=bF.start+.3&&out<1;hero.visible=vis;
 var op=1-ss((out-.8)/.2);for(var j=0;j<heroMats.length;j++)heroMats[j].opacity=op;trimMat.opacity=op*tu;
 /* 検査の光（【可視化】）：パネルの面を走る線 */
 var sc0=clamp((t-(bF.end-2.4))/5.6,0,1),sOn=sc0>0&&sc0<1&&out<.4;scan.visible=sOn;if(sOn){scan.position.set(hero.position.x+(Math.abs(((t*.7)%2)-1)-.5)*PSC*4.4,0,3)}
 /* 腕 */
 var work=ss((t-bF.start)/1.2)*(1-ss((t-bG.start-.5)/1.5));
 for(var k=0;k<arms.length;k++){var a=arms[k],ph=t*.9+a.ph,reach=.35+.65*work;
  var tx=(Math.sin(ph)*.5)*20*reach,ty=(Math.cos(ph*.8)*.5)*14*reach;
  /* 根本から中心へ向かって伸びる 2 節（見かけのためのやさしい近似） */
  var bx=a.base[0],by=a.base[1],bz=a.base[2],tg=new V3(tx*1.0,ty,0).sub(new V3(bx,by,bz));
  var len=tg.length();a.g.position.set(bx,by,bz);a.g.lookAt(bx+tg.x,by+tg.y,bz+tg.z);
  var l=Math.min(len,62);a.s1.scale.set(1,1,Math.max(.2,l/34));a.s1.position.set(0,0,l/2);a.l2.position.set(0,0,l);a.l2.rotation.set(Math.sin(ph)*.4,Math.cos(ph)*.5,0);a.l2.scale.set(1,1,Math.max(.4,.5+.5*reach));
 }
}

/* ===== 出荷口と、出ていくパネルの流れ（太陽のほうへ弧を描いて向かう） ===== */
var PORT=new V3(-700,0,0),PNL_N=mob?14:26,panels=new THREE.InstancedMesh(new THREE.BoxGeometry(5.4,3.2,.3),L.mat.frame,PNL_N),panelFace=new THREE.InstancedMesh(new THREE.BoxGeometry(4.6,2.7,.34),L.mat.face,PNL_N);
panels.frustumCulled=false;panelFace.frustumCulled=false;scene.add(panels);scene.add(panelFace);panels.userData.noShadow=panelFace.userData.noShadow=true;
(function(){
 var g=new THREE.Group();ST.add(g);
 var ring=new THREE.Mesh(new THREE.TorusGeometry(34,2.4,8,28),MAT.silver);ring.rotation.y=Math.PI/2;ring.position.copy(PORT);g.add(ring);
 for(var i=0;i<6;i++){var a=i/6*Math.PI*2;boxM(g,2.4,2.4,5,MAT.green,PORT.x,Math.cos(a)*34,Math.sin(a)*34).rotation.x=a;strutBetween(g,new V3(DKX-60,Math.cos(a)*40,Math.sin(a)*40),new V3(PORT.x,Math.cos(a)*34,Math.sin(a)*34),1.6,MAT.hull)}
 anchors.port=new V3(PORT.x,36,0);
})();
var PP0=new V3(-760,0,0),PPC=new V3(-1500,160,700),PP1=new V3(1000,300,900);
var _pm=new THREE.Matrix4,_pq=new THREE.Quaternion,_ps=new V3,_pv=new V3,_pt=new V3,_pz=new THREE.Matrix4().makeScale(.0001,.0001,.0001);
function updatePanels(t){
 var t0=bG.start+3.4,i;
 for(i=0;i<PNL_N;i++){
  var born=t0+i*(mob?.34:.2),u=(t-born)/16;
  if(u<0||u>1){panels.setMatrixAt(i,_pz);panelFace.setMatrixAt(i,_pz);continue}
  qbez(_pv,PP0,PPC,PP1,u);var open=ss(u/.06);var s=PSC*(.08+.92*open);
  _pq.identity();_ps.set(s,s,s);_pm.compose(_pv,_pq,_ps);panels.setMatrixAt(i,_pm);panelFace.setMatrixAt(i,_pm)}
 panels.instanceMatrix.needsUpdate=true;panelFace.instanceMatrix.needsUpdate=true;
}
anchors.stream=new V3().copy(PP0).lerp(PPC,.35);

/* ===== 輸送船・作業ドローン・作業灯：大きさの対比 ===== */
var drones=[],ships=[];
(function(){
 var shipPos=[[FX+55,-150,40,.5],[DKX-60,-88,-10,1.7],[FX-30,-190,-40,.2],[-300,92,60,1.1],[DRX+30,130,-150,0],[FX+110,40,80,.9]];
 shipPos.slice(0,mob?4:6).forEach(function(p,i){var s=D.makeShip(K,L,1.05);s.position.set(p[0],p[1],p[2]);s.rotation.y=p[3];ST.add(s);ships.push({g:s,base:new V3(p[0],p[1],p[2]),ph:i*1.9})});
 var dm=new THREE.MeshStandardMaterial({color:0xcfd5dc,metalness:.5,roughness:.4,envMapIntensity:.5});
 for(var i=0;i<(mob?12:28);i++){var g=new THREE.Group(),b=new THREE.Mesh(new THREE.BoxGeometry(1.6,1,1.6),dm);g.add(b);var l=lamp(g,0,.8,0,3.6,0xfff0d0,.95);ST.add(g);
  var zone=[[DKX,0,0,70],[FLX,0,0,70],[DRX,0,0,90],[FX,0,0,70],[RGX,0,0,95]][i%5];drones.push({g:g,c:zone,ph:i*2.3,w:(i%2?-1:1)*(.25+.05*(i%4)),y:(i*13%40)-20})}
})();
function updateDrones(t){
 for(var i=0;i<drones.length;i++){var d=drones[i],a=d.ph+t*d.w,c=d.c;d.g.position.set(c[0]+Math.sin(a*.7)*c[3]*.8,d.y+Math.sin(a*1.3)*14,Math.cos(a)*(c[3]+14));d.g.rotation.y=-a}
 for(i=0;i<ships.length;i++){var s=ships[i];s.g.position.set(s.base.x+Math.sin(t*.12+s.ph)*7,s.base.y+Math.sin(t*.2+s.ph)*3,s.base.z+Math.cos(t*.1+s.ph)*5);s.g.userData.glow.material.opacity=.5+.3*Math.sin(t*1.3+s.ph)}
}
/* 作業灯：陰の中に点々と（日よけの陰を読ませる） */
(function(){
 [[DRX-70,62,0],[DRX-70,-62,0],[DRX+40,0,62],[DRX-110,60,40],[FLX+50,28,36],[FLX-60,-28,-36],[FLX,30,-36],[RGX+60,40,0],[RGX-60,-40,0],[PRX,24,24],[PRX,-24,-24],[DKX-70,0,0],[-20,0,40]].forEach(function(p){lamp(ST,p[0],p[1],p[2],7,0xffe9c8,.8)});
 var pl=new THREE.PointLight(0xffe0b8,1.1,170,1.4);pl.position.set(DRX-40,0,80);ST.add(pl);var pl2=new THREE.PointLight(0xffe0b8,.9,150,1.4);pl2.position.set(FLX,0,70);ST.add(pl2);var pl3=new THREE.PointLight(0xdfe8ff,.9,170,1.4);pl3.position.set(RGX,0,95);ST.add(pl3);
 var pl4=new THREE.PointLight(0xff9a50,1.1,140,1.5);pl4.position.set(DRX,0,0);ST.add(pl4);drum.userData.fur=pl4;
})();

/* ===== 荷（弧の頂点で遅くなる）：水星の縁から立ち上がり、網に受け止められる ===== */
anchors.slugs=new V3(-250,-430,30);anchors.beam=new V3(FX+14,110,0);anchors.radiator2=new V3(DRX-30,2,-150);anchors.inspect=new V3(DKX-40,36,0);
var SL_N=mob?34:56,slugs=new THREE.InstancedMesh(new THREE.BoxGeometry(7,7,9),new THREE.MeshBasicMaterial({color:0xffe9b8}),SL_N);slugs.frustumCulled=false;slugs.userData.noShadow=true;scene.add(slugs);
var SA=new V3(-375,-844,55),SC=new V3(-180,-330,30),SE=NETC.clone();SE.y-=14;
(function(){var pts=[],v=new V3,i;for(i=0;i<=80;i++){qbez(v,SA,SC,SE,1-(1-i/80)*(1-i/80));pts.push(v.x,v.y,v.z)}var g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));var ln=new THREE.Line(g,new THREE.LineBasicMaterial({color:0xffd9a0,transparent:true,opacity:.28,blending:THREE.AdditiveBlending,depthWrite:false}));ln.userData.noShadow=true;ln.frustumCulled=false;scene.add(ln)})();
var _sm=new THREE.Matrix4,_sv=new V3,_sq=new THREE.Quaternion,_ss=new V3;
function updateSlugs(t){
 for(var i=0;i<SL_N;i++){
  var u=(t*.062+i/SL_N)%1,v=u/.88,s=1;
  if(u<.88){var w=1-(1-v)*(1-v);qbez(_sv,SA,SC,SE,w)}
  else{var q=(u-.88)/.12;_sv.copy(SE).lerp(new V3(NETC.x,-52,0),q);s=1-.7*ss(q)}
  var born=ss((t-i*.05+1)/1.0);s*=born;_ss.set(s,s,s);_sq.identity();_sm.compose(_sv,_sq,_ss);slugs.setMatrixAt(i,_sm)}
 slugs.instanceMatrix.needsUpdate=true;
}

/* ===== 陰の中の灯り：暗い陰を、小さな光の対比で見せる（作業灯・通路の窓の列・緑の表示灯・炉の橙の窓・蒸着の点・検査灯）。固定の位置 ===== */
(function(){
 var rng=K.mulberry32(77),dotTex=K.canvasTex(32,32,function(g){var r=g.createRadialGradient(16,16,0,16,16,16);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.35,'rgba(255,255,255,.7)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,32,32)},{linear:true});
 function pts(list,col,size,op){var geo=new THREE.BufferGeometry(),arr=new Float32Array(list.length*3),i;for(i=0;i<list.length;i++){arr[i*3]=list[i][0];arr[i*3+1]=list[i][1];arr[i*3+2]=list[i][2]}
  geo.setAttribute('position',new THREE.BufferAttribute(arr,3));var p=new THREE.Points(geo,new THREE.PointsMaterial({color:col,size:size,map:dotTex,transparent:true,opacity:op,blending:THREE.AdditiveBlending,depthWrite:false,sizeAttenuation:true}));p.frustumCulled=false;p.userData.noShadow=true;ST.add(p);return p}
 var work=[],win=[],grn=[],org=[],blu=[],i,k;
 /* 作業灯：棟のまわりにまばらに */
 for(i=0;i<(mob?40:90);i++){var ax=-90-rng()*600,a=rng()*Math.PI*2,r=45+rng()*70;work.push([ax,Math.cos(a)*r,Math.sin(a)*r])}
 /* 精錬棟の通路の窓：円筒の面に、帯のように並ぶ */
 for(k=0;k<3;k++)for(i=0;i<22;i++){var aa=i/22*Math.PI*2;win.push([DRX-34+k*34,Math.cos(aa)*59,Math.sin(aa)*59])}
 /* 薄膜ライン・成形・ドックの通路の窓 */
 for(i=0;i<16;i++){win.push([FLX-60+i*8,34,26]);win.push([FLX-60+i*8,34,-26]);win.push([PRX-30+i*3.6,24,24])}
 for(i=0;i<12;i++){win.push([DKX-50+i*9,H0()+4,56]);win.push([DKX-50+i*9,-H0()-4,-56])}
 function H0(){return 54}
 /* 緑の表示灯：構造物の縁に */
 for(i=0;i<30;i++){grn.push([-140-i*20,(i%2?1:-1)*(38+(i*7)%20),(i%3-1)*30])}
 /* 炉と精錬の橙の窓、溶けた金属の流れ */
 for(i=0;i<14;i++){org.push([DRX+(i%7)*9-27,Math.cos(i)*60,Math.sin(i)*60]);org.push([FLX+(i-7)*3,0,-10])}
 for(i=0;i<10;i++)org.push([FLX-40+i*8,-8,0]);
 /* 蒸着の青白い点（電子ビームの点）と検査灯 */
 for(i=0;i<5;i++)blu.push([FLX-20+i*10,0,0]);blu.push([DKX+30,30,40]);blu.push([DKX-20,-30,40]);
 pts(work,0xfff0d0,mob?7:6,.9);pts(win,0xffd9a0,mob?5:4,.8);pts(grn,0x59ff9a,mob?8:7,.95);pts(org,0xff8a2a,mob?9:8,.95);pts(blu,0xcfe9ff,mob?16:14,1);
})();
/* ===== 軌道に沿って増える工場（最後の引き）：同じ形の小さな複製を、水星の軌道に沿って並べる ===== */
var minis=new THREE.Group();scene.add(minis);minis.visible=false;var BANDSRC=[];
(function(){
 var proto=new THREE.Group();
 var d=new THREE.Mesh(new THREE.CylinderGeometry(190,190,4,28),MAT.silver);d.rotation.z=Math.PI/2;d.position.x=120;proto.add(d);
 var ax=new THREE.Mesh(new THREE.CylinderGeometry(7,7,900,6),MAT.hull);ax.rotation.z=Math.PI/2;ax.position.x=-250;proto.add(ax);
 var dr=new THREE.Mesh(new THREE.CylinderGeometry(52,52,140,10),MAT.hull);dr.rotation.z=Math.PI/2;dr.position.x=-90;proto.add(dr);
 var rg=new THREE.Mesh(new THREE.TorusGeometry(85,7,6,20),MAT.hull);rg.rotation.y=Math.PI/2;rg.position.x=-385;proto.add(rg);
 var dk=new THREE.Mesh(new THREE.BoxGeometry(120,100,100),MAT.dark);dk.position.x=-575;proto.add(dk);
 [[-90,0,60],[-385,0,0],[-575,0,70],[-250,0,40]].forEach(function(p){var l=glow(0xffe0b0,70,.95);l.position.set(p[0],p[1],p[2]);proto.add(l)});
 proto.traverse(function(o){o.userData.noShadow=true});
 var cfg=[1.3,2.4,3.5,4.6,5.7];var R=MC.distanceTo(new V3(0,0,0)),a0=Math.atan2(0-MC.y,0-MC.x);
 cfg.forEach(function(k,i){
  var a=a0-k*.2,p=new V3(MC.x+Math.cos(a)*R,MC.y+Math.sin(a)*R,-380-170*i),g=proto.clone(true);g.scale.setScalar(.8);g.position.copy(p);minis.add(g);BANDSRC.push(p.clone().add(new V3(-560,0,0)));
 });
})();
/* 編隊の最後：各工場の出荷口から太陽へ、光の点の帯（板の流れ）。t の関数 */
var BAND_N=mob?90:150,bandPos=new Float32Array(BAND_N*3),bandGeo=new THREE.BufferGeometry();
bandGeo.setAttribute('position',new THREE.BufferAttribute(bandPos,3));
var band=new THREE.Points(bandGeo,new THREE.PointsMaterial({color:0xffd27a,size:mob?3.2:3.6,sizeAttenuation:false,transparent:true,opacity:.95,blending:THREE.AdditiveBlending,depthWrite:false}));
band.frustumCulled=false;band.userData.noShadow=true;minis.add(band);
function updateBand(t){
 BANDSRC.push(new V3(PORT.x,0,0));
 for(var i=0;i<BAND_N;i++){var src=BANDSRC[i%BANDSRC.length],u=((t*.06+i/BAND_N*5.37)%1),x=src.x+u*4600,y=src.y+260*ss(u*2.2)+((i*7)%11-5)*6,z=src.z+(((i*13)%9)-4)*6;
  bandPos[i*3]=x;bandPos[i*3+1]=y;bandPos[i*3+2]=z}
 BANDSRC.pop();bandGeo.attributes.position.needsUpdate=true;
}
anchors.minis=new V3().set(MC.x+Math.cos(Math.atan2(-MC.y,-MC.x)+.4)*MC.distanceTo(new V3(0,0,0)),MC.y+Math.sin(Math.atan2(-MC.y,-MC.x)+.4)*MC.distanceTo(new V3(0,0,0)),120);

/* 影を落とす・受けるメッシュの指定（光る面・光の柱・水星・遠景の複製は除く） */
ST.traverse(function(o){if(o.isMesh&&!o.userData.noShadow&&o.material&&!o.material.isMeshBasicMaterial&&!(o.material.blending===THREE.AdditiveBlending)){o.castShadow=true;o.receiveShadow=true}});
ships.forEach(function(s){s.g.traverse(function(o){if(o.isMesh&&!o.material.isMeshBasicMaterial){o.castShadow=true;o.receiveShadow=true}})});
shade.children.forEach(function(o){if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});

/* ===== 更新（t の純粋関数） ===== */
var project=D.projector(camera,anchors),_cw=new V3;
function fadeWin(t,a,b,f){return ss((t-a)/f)*(1-ss((t-b)/f))}
function update(t,env){
 var si=B.indexAt(t);
 D.camAt(camera,CAMS,B,t,env.aspect,55);camera.updateMatrixWorld();
 /* 光：影のカメラが工場を覆うように。太陽の向きは軸から数度ずらし、日よけの陰が後ろの機器を覆う */
 sunL.target.position.set(-150,0,0);sunL.position.copy(sdir).multiplyScalar(1400).add(sunL.target.position);
 merc.rotation.y=t*.003;
 /* 太陽炉：段階 C で受光窓が白熱し、光の通り道が現れる。以降は静かに点いたまま */
 var fon=ss((t-bC.start+.5)/1.2);
 var pulse=.92+.08*Math.sin(t*3.1);
 winMat.color.setRGB(1,.62+.3*fon,.34+.4*fon);winGlow.material.opacity=(.05+.75*fon)*pulse;var wg=40+50*fon;winGlow.scale.set(wg,wg,1);
 meltTex.offset.x=t*.02;meltTex.offset.y=t*.013;
 var beam=fon*(.2+.8*(ss((t-bC.start)/1.2)))*(1-.55*ss((t-bD.start)/1.5));
 beamMatIn.opacity=.16*beam+.03*ss((t-bB.start)/2)*(1-ss((t-bC.start)/1));beamMatOut.opacity=.12*beam;beamOut.userData.core.material.opacity=.3*beam;
 /* 精錬棟：回る（ゆっくり）。窓の橙は段階 D で強く */
 drum.rotation.x=t*.22;var don=.35+.65*ss((t-bD.start+.5)/1.2);drumWin.color.setRGB(1*(.55+.45*don),.36*don+.12,.1*don);drum.userData.fur.intensity=1.1*don;
 /* 酸素の粒：筒 → タンクへ（段階 D から） */
 var od=o2dots,o2on=ss((t-bD.start)/1.2);
 for(var i=0;i<od.n;i++){var P=od.P[i%4],u=(t*.28+i/od.n*3)%1;_sv.set(DRX+(P[0]-DRX)*u,P[1]*u*(1),P[2]*u);_sv.x=DRX+(P[0]-DRX)*u;var sc2=o2on*(.4+.6*Math.sin(u*Math.PI));_ss.set(sc2,sc2,sc2);_sq.identity();_sm.compose(_sv,_sq,_ss);od.im.setMatrixAt(i,_sm)}
 od.im.instanceMatrix.needsUpdate=true;
 /* 放熱板の赤外線（【可視化】）：段階 D でごくうっすら。色は赤みを帯びた暗色 */
 radIRMat.opacity=.2*ss((t-bD.start)/1.5)*(1-ss((t-bE.start-1)/1.5))*(.85+.15*Math.sin(t*2));
 /* 薄膜ライン：帯が走り、蒸着源が光り、巻き取りロールが太る。ケイ素の塊の加熱の輪が往復 */
 var eon=ss((t-bE.start+1)/1.5);webTex.offset.x=-t*.08*eon;
 srcGlow.material.opacity=.9*eon*(.85+.15*Math.sin(t*5));var tu=10+16*clamp((t-bE.start)/(bF.end-bE.start),0,1);takeup.scale.set(tu,1,tu);
 heater.position.x=Math.sin(t*.8)*20;heater.material.color.setRGB(.7,.9,1);ingot.rotation.x=t*.4;
 /* 磁力線（【可視化】）：全景（B）で現れ、検査の段階まで薄く残る */
 fieldMat.opacity=.42*(ss((t-bB.start-4)/1.5)*(1-ss((t-bG.start)/2))+.6*ss((t-bG.start+8)/1)*0);
 updatePress(t);updateDock(t);updatePanels(t);updateDrones(t);updateSlugs(t);
 minis.visible=si>=7;if(minis.visible)updateBand(t);
 /* 光と影のカメラ・太陽の光芒 */
 camera.getWorldDirection(_cw);skySun.place(camera.position,sdir,6000,si===7?2.4:1,t,_cw.dot(sdir)>-.1);
 stars.follow(camera.position);
}
function monitor(t){
 var recv=Math.floor(clamp(t-bA.start-1.8,0,1e9)*3.4),o2=clamp((t-bD.start)*184,0,1e9),pn=Math.floor(clamp(t-bG.start-3.4,0,1e9)*5);
 return {rows:[
  {id:'recv',big:true,label:'受け取った荷（累計・想定）',text:D.fmtNum(recv*12),unit:'t',bar:0,a:ss((t-bA.start-1.4)/.8),note:'数字は説明のための想定。実測ではありません',na:fadeWin(t,bA.start+2,bA.start+7,.6)},
  {id:'o2',label:'取り出した酸素（累計・想定）',text:D.fmtNum(o2),unit:'t',a:ss((t-bD.start-.6)/.8),note:'岩の中の酸素を取り出す方法が研究されている',na:fadeWin(t,bD.start+1,bD.start+6,.6)},
  {id:'panel',label:'出荷したパネル（累計・想定）',text:D.fmtNum(pn),unit:'枚',a:ss((t-bG.start-3.2)/.8),note:'組み上がったパネルを、太陽のまわりの持ち場へ送り出す想定',na:fadeWin(t,bG.start+3.6,bG.start+7.5,.6)}
 ]};
}
function dispose(){var rr=K.renderer;if(rr){rr.shadowMap.enabled=false}}
return {scene:scene,camera:camera,update:update,monitor:monitor,project:project,dispose:dispose};
}
})();
