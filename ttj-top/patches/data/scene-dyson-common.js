/* scene-dyson-common.js — 演出 03「水星解体」と 04「ダイソンスウォーム」が共有する部品（TTJ3D.dyson）。
 お手本（ダイソンスウォーム建造 CG。ttj の元の CG）の自作コードのうち、2 つの演出で共通のもの：
 手続き的テクスチャ、金色・金属の素材、環境マップ、光の組、星、太陽、輸送船、場面の時刻表、カメラ、数字の整形。
 素材とテクスチャは 1 回だけ作って 2 つのシーンで使い回す（組み立てを軽くする。dispose されても次に使うとき GPU に再送される）。 */
(function(){
'use strict';
var T3=window.TTJ3D;if(!T3||T3.dyson)return;
var D=T3.dyson={},LIB=null;

/* ---------- 時刻表（場面ごとの開始・長さ） ---------- */
D.bounds=function(defs){
 var B=[],tot=0;
 defs.forEach(function(d){B.push({id:d.id,start:tot,dur:d.dur,end:tot+d.dur});tot+=d.dur});
 B.total=tot;
 B.get=function(id){for(var i=0;i<B.length;i++)if(B[i].id===id)return B[i];return null};
 B.indexAt=function(t){for(var i=0;i<B.length;i++)if(t<B[i].end)return i;return B.length-1};
 return B;
};

/* ---------- カメラ：お手本どおり場面ごとに p0→p1・g0→g1 を smoothstep で補間（縦の画角は 55° のまま）。
 縦長の画面では横の幅が足りなくなるので、各場面の「主役の横幅 w（世界の長さ。[始め,終わり]）」が注視点の距離で収まるように、注視点から手前へ引く（最大 2.4 倍）。
 16:9 ではほとんど引かない（お手本どおり）。w が無い場面は引かない ---------- */
var _p=null,_g=null;
D.camAt=function(camera,CAMS,B,t,aspect,baseFov){
 var i=B.indexAt(t),b=B[i],c=CAMS[b.id],u=T3.K.sstep((t-b.start)/b.dur);
 if(!_p){_p=new THREE.Vector3();_g=new THREE.Vector3()}
 _p.set(c.p0[0]+(c.p1[0]-c.p0[0])*u,c.p0[1]+(c.p1[1]-c.p0[1])*u,c.p0[2]+(c.p1[2]-c.p0[2])*u);
 _g.set(c.g0[0]+(c.g1[0]-c.g0[0])*u,c.g0[1]+(c.g1[1]-c.g0[1])*u,c.g0[2]+(c.g1[2]-c.g0[2])*u);
 camera.fov=baseFov||55;
 if(c.w){
  var cw=(aspect<1&&c.wp)?c.wp:c.w,w=cw[0]+(cw[1]-cw[0])*u,d=_p.distanceTo(_g),hf=2*Math.atan(Math.tan(camera.fov*Math.PI/360)*aspect),cov=2*d*Math.tan(hf/2),k=T3.K.clamp(w/Math.max(1e-3,cov),1,2.4);
  if(k>1.001)_p.sub(_g).multiplyScalar(k).add(_g);
 }
 camera.position.copy(_p);camera.lookAt(_g);
 return i;
};

/* ---------- 数字の整形（お手本のまま） ---------- */
var SUP={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
D.fmtNum=function(n){return String(Math.floor(n)).replace(/\B(?=(\d{3})+(?!\d))/g,',')};
D.fmtCount=function(n){
 if(n<100000)return D.fmtNum(n);
 var e=Math.floor(Math.log10(n)),m=n/Math.pow(10,e);
 return m.toFixed(2)+'×10'+String(e).split('').map(function(d){return SUP[d]}).join('');
};

/* ---------- 共有の部品（three が読み込まれてから） ---------- */
D.lib=function(K){
 if(LIB)return LIB;
 var L=LIB={};
 var mulberry32=K.mulberry32;
 /* テクスチャ（お手本の手続き的な絵。K.canvasTex は sRGB で作る） */
 L.sunTex=K.canvasTex(256,256,function(g){
  g.fillStyle='#ffdc96';g.fillRect(0,0,256,256);
  var r2=mulberry32(42),i,x,y,rad;
  for(i=0;i<260;i++){x=r2()*256;y=r2()*256;rad=4+r2()*22;g.beginPath();g.arc(x,y,rad,0,7);g.fillStyle='rgba(255,140,40,'+(.03+r2()*.07)+')';g.fill()}
  for(i=0;i<160;i++){x=r2()*256;y=r2()*256;rad=2+r2()*9;g.beginPath();g.arc(x,y,rad,0,7);g.fillStyle='rgba(255,255,230,'+(.05+r2()*.09)+')';g.fill()}
 });
 L.mercuryTex=K.canvasTex(512,256,function(g){
  g.fillStyle='#83878c';g.fillRect(0,0,512,256);
  var r2=mulberry32(77),i,x,y,rad;
  for(i=0;i<420;i++){x=r2()*512;y=r2()*256;rad=3+r2()*26;g.beginPath();g.arc(x,y,rad,0,7);g.fillStyle='rgba('+(r2()>.5?'255,255,255':'20,22,26')+','+(.03+r2()*.08)+')';g.fill()}
  for(i=0;i<380;i++){var cx=r2()*512,cy=r2()*256,cr=1.5+r2()*6;
   g.beginPath();g.arc(cx,cy,cr,0,7);g.strokeStyle='rgba(30,32,36,'+(.12+r2()*.2)+')';g.lineWidth=1.2;g.stroke();
   g.beginPath();g.arc(cx-cr*.25,cy-cr*.25,cr*.7,3.4,5.4);g.strokeStyle='rgba(230,233,238,'+(.10+r2()*.14)+')';g.stroke()}
 });
 L.groundTex=K.canvasTex(512,512,function(g){
  g.fillStyle='#585c60';g.fillRect(0,0,512,512);
  var r2=mulberry32(1234),i,x,y,rad;
  for(i=0;i<900;i++){x=r2()*512;y=r2()*512;rad=2+r2()*20;g.beginPath();g.arc(x,y,rad,0,7);g.fillStyle='rgba('+(r2()>.5?'235,238,242':'18,20,24')+','+(.03+r2()*.07)+')';g.fill()}
  for(i=0;i<500;i++){var cx=r2()*512,cy=r2()*512,cr=1+r2()*5;g.beginPath();g.arc(cx,cy,cr,0,7);g.strokeStyle='rgba(28,30,34,'+(.05+r2()*.09)+')';g.lineWidth=1;g.stroke()}
 },{repeat:true,aniso:8});
 L.groundTex.repeat.set(24,24);
 L.faceTex=K.canvasTex(128,80,function(g){
  var gr=g.createLinearGradient(0,0,128,80);gr.addColorStop(0,'#5a4118');gr.addColorStop(.5,'#3b2a10');gr.addColorStop(1,'#4c3714');
  g.fillStyle=gr;g.fillRect(0,0,128,80);
  g.strokeStyle='rgba(255,214,130,0.6)';g.lineWidth=1;var x,y;
  for(x=0;x<=128;x+=16){g.beginPath();g.moveTo(x+.5,0);g.lineTo(x+.5,80);g.stroke()}
  for(y=0;y<=80;y+=16){g.beginPath();g.moveTo(0,y+.5);g.lineTo(128,y+.5);g.stroke()}
  g.strokeStyle='rgba(255,232,170,0.7)';g.strokeRect(1.5,1.5,125,77);
 });
 /* 素材（お手本の値。金色の枠・暗い金属・船体・岩・インゴット） */
 var S=THREE.MeshStandardMaterial;
 L.mat={
  frame:new S({color:0xf2c35c,metalness:.8,roughness:.32,emissive:0x5a3c08,envMapIntensity:1.1}),
  face:new S({map:L.faceTex,metalness:.05,roughness:.55,emissive:0x5a4222,emissiveMap:L.faceTex,envMapIntensity:.35}),
  dark:new S({color:0x454b54,metalness:.7,roughness:.5,envMapIntensity:.6}),
  gold:new S({color:0x8a6d2f,metalness:.8,roughness:.42,emissive:0x1c1204,envMapIntensity:.8}),
  hull:new S({color:0x596068,metalness:.65,roughness:.5,envMapIntensity:.5}),
  rock:new S({color:0x55524c,metalness:.1,roughness:.95,envMapIntensity:.15}),
  ingot:new S({color:0x9a8f7a,metalness:.85,roughness:.35,envMapIntensity:.7})
 };
 /* 環境マップ：金属が金色に見えるよう、暖色の光源を置いた小さな別シーン（お手本のまま）を PMREM に */
 var es=new THREE.Scene();
 es.add(new THREE.Mesh(new THREE.SphereGeometry(50,16,12),new THREE.MeshBasicMaterial({color:0x11141f,side:THREE.BackSide})));
 function ball(x,y,z,r,c){var b=new THREE.Mesh(new THREE.SphereGeometry(r,12,8),new THREE.MeshBasicMaterial({color:c}));b.position.set(x,y,z);es.add(b)}
 ball(20,12,14,7,0xffe9bb);ball(-24,6,-10,9,0x5a6f9e);ball(0,-26,6,8,0x8a6a34);
 var pm=new THREE.PMREMGenerator(K.renderer);L.env=pm.fromScene(es,.04).texture;pm.dispose();
 es.traverse(function(o){if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose()});
 return L;
};

/* 光の組（環境光・半球光・補助の平行光。お手本のまま） */
D.addLights=function(scene){
 scene.add(new THREE.AmbientLight(0x8899bb,.22));
 scene.add(new THREE.HemisphereLight(0xbfd0ff,0x201409,.2));
 var f=new THREE.DirectionalLight(0xa8c0e8,.35);f.position.set(60,30,80);scene.add(f);
};

/* 星：お手本は半径 2600〜3500 の球殻に 1500＋260 点。カメラについて動かす（どこへ行っても縁が見えない）。mob なら半分以下 */
D.stars=function(K,scene,mob){
 var a=K.starCloud({n:mob?600:1500,R0:2600,R1:3500,size:mob?1.5:1.6,seed:10500,palette:[[.80,.85,1],[.86,.9,1],[1,.96,.88]]}),
     b=K.starCloud({n:mob?100:260,R0:2600,R1:3500,size:mob?2.6:2.8,seed:10760,palette:[[.9,.94,1],[1,.97,.9]]});
 scene.add(a);scene.add(b);
 return {follow:function(p){a.position.copy(p);b.position.copy(p)}};
};

/* 太陽：本体（手続き的な模様）＋大小のグロー。原点に置く */
D.sun=function(K,scene,L,mob){
 var m=new THREE.Mesh(new THREE.SphereGeometry(9,mob?32:48,mob?20:32),new THREE.MeshBasicMaterial({color:new THREE.Color(3.2,2.9,2.4)}));scene.add(m);
 var gs=[K.glowSprite(0xffffff,36,1),K.glowSprite(0xffffff,64,.9),K.glowSprite(0xffe2a8,120,.7),K.glowSprite(0xffb060,230,.36),K.glowSprite(0xff9040,480,.14)],base=[36,64,120,230,480];
 gs.forEach(function(g){scene.add(g)});
 return {mesh:m,g1:gs[0],g2:gs[4],update:function(t){m.rotation.y=t*.005;var p=1+.03*Math.sin(t*.8)+.015*Math.sin(t*2.3);for(var i=0;i<gs.length;i++)gs[i].scale.set(base[i]*p,base[i]*p,1)}};
};

/* 輸送船（箱・タンク・コンテナ。炎ではなく、エンジンの柔らかい光だけ） */
D.makeShip=function(K,L,scale){
 var M=L.mat,g=new THREE.Group(),B=THREE.BoxGeometry;
 function box(w,h,d,mat,x,y,z){var m=new THREE.Mesh(new B(w,h,d),mat);m.position.set(x,y,z);g.add(m);return m}
 box(7.2,1.7,2.0,M.hull,0,0,0);
 box(1.8,1.3,1.6,M.dark,4.4,.1,0);
 box(1.2,.9,1.4,M.gold,3.3,1.25,0);
 box(.1,.3,1.0,new THREE.MeshBasicMaterial({color:0xbfe0ff}),3.95,1.3,0);
 var cols=[0x8a6d2f,0x4c5866,0x6e4a2f,0x54604f],i;
 for(i=0;i<4;i++)box(1.5,1.15,1.7,new THREE.MeshStandardMaterial({color:cols[i],metalness:.4,roughness:.6,envMapIntensity:.4}),-2.7+i*1.7,1.35,0);
 [-1.3,1.3].forEach(function(z){var tk=new THREE.Mesh(new THREE.CylinderGeometry(.55,.55,5.6,10),M.dark);tk.rotation.z=Math.PI/2;tk.position.set(-.6,-.25,z);g.add(tk)});
 box(1.1,1.5,1.8,M.dark,-4.15,0,0);
 var glow=K.glowSprite(0x9fd0ff,3.0,.8);glow.position.set(-5.3,0,0);g.add(glow);
 box(.12,1.6,.12,M.dark,2.2,1.9,0);
 var nav=K.glowSprite(0xffffff,.7,.9);nav.position.set(2.2,2.8,0);g.add(nav);
 g.scale.setScalar(scale);g.userData.glow=glow;
 return g;
};

/* ===== §13 で足した部品 ===== */
/* 空の太陽：白熱した芯＋幾重かのグロー。角度（度）で大きさを決め、カメラについて動かす（地平線の上の太陽、遠景の太陽）。まぶしさで周りが飛ぶくらいに */
D.skySun=function(K,scene,mob){
 var g=new THREE.Group(),sp=[],defs=[[0xffffff,2.6,1],[0xffffff,5,.9],[0xfff0d0,11,.75],[0xffd890,26,.5],[0xffa850,60,.26],[0xff9040,130,.10]];
 defs.forEach(function(d){var s=K.glowSprite(d[0],1,d[2]);s.userData.deg=d[1];s.userData.op=d[2];g.add(s);sp.push(s)});
 g.visible=false;scene.add(g);
 var DEG=Math.PI/180;
 return {g:g,place:function(camPos,dir,dist,k,t,on){
  g.visible=on!==false;if(!g.visible)return;
  g.position.copy(camPos).addScaledVector(dir,dist);
  var pulse=1+.025*Math.sin(t*1.3)+.012*Math.sin(t*3.1);
  for(var i=0;i<sp.length;i++){var s=sp[i],sz=dist*s.userData.deg*k*pulse*DEG;s.scale.set(sz,sz,1)}
 }};
};
/* 地面の肌理：継ぎ目なしの高さ場（ゆるい起伏＋クレーター）から色と法線を作る。演出 02（月面基地）と同じ作り方 */
D.regolithTex=function(K,mob,o){
 o=o||{};var P=o.P||(mob?256:512),per=o.per||8,H=new Float32Array(P*P),r=K.mulberry32(o.seed||77),N=o.craters||(mob?24:60),i,j,k;
 for(j=0;j<P;j++)for(i=0;i<P;i++)H[j*P+i]=K.pfbm2(i/P*per,j/P*per,per,5)*.8+(o.fine?K.pfbm2(i/P*per*4,j/P*per*4,per*4,2)*.35:0);
 for(k=0;k<N;k++){var cx=r()*P,cy=r()*P,R=P*(o.rmin||.004)+P*(o.rmax||.034)*r()*r(),dp=.05+.2*R/(P*.036),rm=Math.ceil(R*1.5),dy,dx;
  for(dy=-rm;dy<=rm;dy++)for(dx=-rm;dx<=rm;dx++){var s=Math.sqrt(dx*dx+dy*dy)/R;if(s>1.5)continue;var hh=-dp*Math.pow(Math.max(0,1-s*s),1.3)+dp*.34*Math.exp(-(s-1)*(s-1)/.06),xx=((Math.round(cx)+dx)%P+P)%P,yy=((Math.round(cy)+dy)%P+P)%P;H[yy*P+xx]+=hh}}
 var cc=document.createElement('canvas'),bc=document.createElement('canvas');cc.width=cc.height=bc.width=bc.height=P;
 var cg=cc.getContext('2d'),bg=bc.getContext('2d'),ci=cg.createImageData(P,P),bi=bg.createImageData(P,P),cd=ci.data,bd=bi.data,SN=o.sn||(mob?5:7),tint=o.tint||[1.03,1,.94],base=o.base||84,amp=o.amp||170;
 for(j=0;j<P;j++)for(i=0;i<P;i++){var q=j*P+i,h=H[q],mo=K.pnoise2(i/P*14,j/P*14,14),gv=base+amp*(h-.5)+22*(mo-.5),o4=q*4;gv=gv<8?8:gv>230?230:gv;
  cd[o4]=gv*tint[0];cd[o4+1]=gv*tint[1];cd[o4+2]=gv*tint[2];cd[o4+3]=255;
  var hx=H[j*P+((i+1)%P)]-H[j*P+((i+P-1)%P)],hy=H[((j+1)%P)*P+i]-H[((j+P-1)%P)*P+i],nx=-hx*SN,ny=hy*SN,nl=1/Math.sqrt(nx*nx+ny*ny+1);
  bd[o4]=(nx*nl*.5+.5)*255;bd[o4+1]=(ny*nl*.5+.5)*255;bd[o4+2]=(nl*.5+.5)*255;bd[o4+3]=255}
 cg.putImageData(ci,0,0);bg.putImageData(bi,0,0);
 var tm=new THREE.CanvasTexture(cc),tb=new THREE.CanvasTexture(bc);tm.encoding=THREE.sRGBEncoding;[tm,tb].forEach(function(t){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=mob?4:8});
 return {map:tm,normal:tb};
};
/* 水星の地面：y=0 の大きな円盤（広い肌理）＋カメラの足元に重ねる細かい肌理の円盤。cx,cz は円盤の中心 */
D.ground=function(K,scene,mob,cx,cz,R){
 var A=D.regolithTex(K,mob,{seed:77,per:8,base:70,amp:150,tint:[1.03,1,.95]}),B=D.regolithTex(K,mob,{seed:515,P:mob?192:256,per:10,craters:mob?40:90,rmin:.01,rmax:.05,fine:true,base:78,amp:120,sn:4.5,tint:[1.03,1,.95]});
 var TL=70,g=new THREE.CircleGeometry(R,mob?48:72);g.rotateX(-Math.PI/2);var uv=g.attributes.uv,pos=g.attributes.position;
 for(var i=0;i<uv.count;i++)uv.setXY(i,(pos.getX(i)+cx)/TL,(pos.getZ(i)+cz)/TL);
 var m1=new THREE.MeshStandardMaterial({map:A.map,normalMap:A.normal,normalScale:new THREE.Vector2(1.1,1.1),roughness:.98,metalness:0,envMapIntensity:.04});
 var big=new THREE.Mesh(g,m1);big.position.set(cx,0,cz);big.frustumCulled=false;scene.add(big);
 var NR=14,NS=40,RR=70,P2=[],N2=[],U2=[],C2=[],I2=[],TL2=7;
 for(i=0;i<=NR;i++){var rr=RR*Math.pow(i/NR,1.6);for(var j=0;j<=NS;j++){var a=j/NS*Math.PI*2,x=Math.cos(a)*rr,z=Math.sin(a)*rr;P2.push(x,0,z);N2.push(0,1,0);U2.push(x/TL2,z/TL2);C2.push(1,1,1,.5*(1-K.sstep((i/NR-.3)/.7)))}}
 for(i=0;i<NR;i++)for(j=0;j<NS;j++){var a0=i*(NS+1)+j,b0=a0+1,c0=a0+NS+1,d0=c0+1;I2.push(a0,b0,c0,b0,d0,c0)}
 var g2=new THREE.BufferGeometry();g2.setAttribute('position',new THREE.Float32BufferAttribute(P2,3));g2.setAttribute('normal',new THREE.Float32BufferAttribute(N2,3));g2.setAttribute('uv',new THREE.Float32BufferAttribute(U2,2));g2.setAttribute('color',new THREE.Float32BufferAttribute(C2,4));g2.setIndex(I2);
 var m2=new THREE.MeshStandardMaterial({map:B.map,normalMap:B.normal,normalScale:new THREE.Vector2(.9,.9),roughness:1,metalness:0,vertexColors:true,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,envMapIntensity:.04});
 var det=new THREE.Mesh(g2,m2);det.frustumCulled=false;det.renderOrder=-5;det.position.y=.03;scene.add(det);
 return {big:big,det:det,follow:function(c){det.position.set(c.x,.03,c.z);det.visible=c.y<60}};
};
/* 影：地面（y=0）への平面射影＋ステンシル（二重に濃くならない）。演出 02 と同じ方式。S は太陽の向き（単位ベクトル。地面から太陽へ） */
D.shadows=function(scene,S){
 var PM=new THREE.Matrix4().set(1,-S.x/S.y,0,0, 0,0,0,.06, 0,-S.z/S.y,1,0, 0,0,0,1);
 var mat=new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.93,depthWrite:false,side:THREE.DoubleSide,fog:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,
  stencilWrite:true,stencilFunc:THREE.NotEqualStencilFunc,stencilRef:1,stencilZPass:THREE.ReplaceStencilOp});
 mat.color.setRGB(.004,.0046,.007);
 var TW=[],m=new THREE.Matrix4(),m2=new THREE.Matrix4(),pw=new THREE.Matrix4();
 function visChain(o){while(o){if(!o.visible)return false;o=o.parent}return true}
 function cast(src,dyn){
  var tw;if(src.isInstancedMesh){tw=new THREE.InstancedMesh(src.geometry,mat,src.count);tw.instanceMatrix.setUsage(THREE.DynamicDrawUsage)}else tw=new THREE.Mesh(src.geometry,mat);
  tw.matrixAutoUpdate=false;tw.frustumCulled=false;tw.renderOrder=-1;scene.add(tw);TW.push({s:src,t:tw,dyn:!!dyn,done:false});return src;
 }
 return {cast:cast,
  tree:function(g,dyn){g.traverse(function(o){if(o.isMesh&&o.material&&!o.material.isMeshBasicMaterial)cast(o,dyn)})},
  update:function(){
   for(var i=0;i<TW.length;i++){var w=TW[i],s=w.s;if(!visChain(s)){w.t.visible=false;continue}w.t.visible=true;if(!w.dyn&&w.done)continue;w.done=true;
    pw.multiplyMatrices(PM,s.matrixWorld);
    if(s.isInstancedMesh){var a=s.instanceMatrix.array,n=s.count;for(var k=0;k<n;k++){m.fromArray(a,k*16);m2.multiplyMatrices(pw,m);w.t.setMatrixAt(k,m2)}w.t.instanceMatrix.needsUpdate=true}
    else{w.t.matrix.copy(pw);w.t.matrixWorld.copy(pw)}}
  }};
};
/* 名札の位置：シーンが持つ「名前→3D の位置」から、画面の座標（0〜1。左上が原点）を返す。host3d が名札の表示に使う */
D.projector=function(camera,anchors){
 var v=new THREE.Vector3();
 return function(id){
  var a=anchors[id];if(!a)return null;
  if(a.isObject3D){a.updateWorldMatrix(true,false);v.setFromMatrixPosition(a.matrixWorld)}else v.copy(a);
  v.project(camera);
  return {x:v.x*.5+.5,y:-v.y*.5+.5,on:v.z>-1&&v.z<1&&Math.abs(v.x)<1.4&&Math.abs(v.y)<1.4};
 };
};
})();
