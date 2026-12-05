/* ttj3d-kit.js — 共通の 3D 土台 window.TTJ3D（Three.js r128 を使う。自作シェーダーなし）。
 すべての演出・章のアニメが1つの WebGL コンテキストを共有し、結果を各枠の 2D canvas に写す（ブリット）。
 描画は時刻 t の純粋関数。乱数は組み立て時だけ（種固定）。WebGL が無い・失敗したときは render() が false を返し、呼び側が 2D に戻る。 */
(function(){
'use strict';
var T3=window.TTJ3D;if(!T3||T3._kit)return;T3._kit=true;
var K={}, REG={}, VIEWS=[], BUILT=[];
var ST={ready:false,failed:false,lost:false,warned:false,q:1,ema:0,frameMs:0,lastBlitMs:0,builds:0,renderer:null,glc:null,size:[0,0],supported:null,buildMs:{},buildLog:[]};
T3.stats=ST; T3.K=K; T3._views=VIEWS; T3._built=BUILT;
function warn(m,e){T3._warn(m,e)}

/* ---------- 道具箱 K：数学 ---------- */
K.mulberry32=function(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
K.rr=function(rng,a,b){return a+rng()*(b-a)};
K.clamp=function(x,a,b){return x<a?a:x>b?b:x};
K.sstep=function(x){x=x<0?0:x>1?1:x;return x*x*(3-2*x)};
K.ss=function(a,b,x){return K.sstep((x-a)/(b-a))};
K.easeInOut=function(x){x=K.clamp(x,0,1);return x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2};
K.easeOut=function(x){x=K.clamp(x,0,1);return 1-Math.pow(1-x,3)};
K.easeIn=function(x){x=K.clamp(x,0,1);return x*x*x};
K.lerp=function(a,b,u){return a+(b-a)*u};
K.fadeWin=function(t,a,b,fi,fo){return K.clamp((t-a)/(fi||.001),0,1)*K.clamp((b-t)/(fo||.001),0,1)};
K.qbez=function(out,A,C,B,u){var w=1-u,a=w*w,b=2*w*u,c=u*u;return out.set(a*A.x+b*C.x+c*B.x,a*A.y+b*C.y+c*B.y,a*A.z+b*C.z+c*B.z)};
K.qbezTan=function(out,A,C,B,u){return out.set(2*(1-u)*(C.x-A.x)+2*u*(B.x-C.x),2*(1-u)*(C.y-A.y)+2*u*(B.y-C.y),2*(1-u)*(C.z-A.z)+2*u*(B.z-C.z))};
/* 値ノイズ（表のハッシュ。テクスチャの焼き込み用。速い） */
var NP=new Uint8Array(512),NV=new Float32Array(256);
(function(){var r=K.mulberry32(1337),i,j,t;for(i=0;i<256;i++){NP[i]=i;NV[i]=r()}for(i=255;i>0;i--){j=(r()*(i+1))|0;t=NP[i];NP[i]=NP[j];NP[j]=t}for(i=0;i<256;i++)NP[i+256]=NP[i]})();
function lat(x,y,z){return NV[NP[NP[NP[x&255]+(y&255)]+(z&255)]]}
K.noise3=function(x,y,z){
 var ix=Math.floor(x),iy=Math.floor(y),iz=Math.floor(z),fx=x-ix,fy=y-iy,fz=z-iz;
 fx=fx*fx*(3-2*fx);fy=fy*fy*(3-2*fy);fz=fz*fz*(3-2*fz);
 var a=lat(ix,iy,iz),b=lat(ix+1,iy,iz),c=lat(ix,iy+1,iz),d=lat(ix+1,iy+1,iz),e=lat(ix,iy,iz+1),f=lat(ix+1,iy,iz+1),g=lat(ix,iy+1,iz+1),h=lat(ix+1,iy+1,iz+1);
 var x1=a+(b-a)*fx,x2=c+(d-c)*fx,x3=e+(f-e)*fx,x4=g+(h-g)*fx,y1=x1+(x2-x1)*fy,y2=x3+(x4-x3)*fy;
 return y1+(y2-y1)*fz;
};
K.fbm3=function(x,y,z,oct){var s=0,a=.5,n=0;for(var i=0;i<oct;i++){s+=a*K.noise3(x,y,z);n+=a;a*=.5;x=x*2.03+5.2;y=y*2.03+1.3;z=z*2.03+9.1}return s/n};
/* 周期つき 2D ノイズ（地面のタイル用） */
function pl(ix,iy,p){return NV[NP[NP[(((ix%p)+p)%p)]+(((iy%p)+p)%p)]]}
K.pnoise2=function(x,y,p){
 var ix=Math.floor(x),iy=Math.floor(y),fx=x-ix,fy=y-iy;fx=fx*fx*(3-2*fx);fy=fy*fy*(3-2*fy);
 var a=pl(ix,iy,p),b=pl(ix+1,iy,p),c=pl(ix,iy+1,p),d=pl(ix+1,iy+1,p);
 return a+(b-a)*fx+(c-a)*fy+(a-b-c+d)*fx*fy;
};
K.pfbm2=function(x,y,p,oct){var s=0,a=.5,n=0;for(var i=0;i<oct;i++){s+=a*K.pnoise2(x,y,p);n+=a;a*=.5;x*=2;y*=2;p*=2}return s/n};

/* ---------- 道具箱 K：three を使うもの（ensure の後で使う） ---------- */
var glowTex=null,dotTex=null;
function mkc(w,h){var c=document.createElement('canvas');c.width=w;c.height=h;return c}
K.canvasTex=function(w,h,draw,opts){
 var c=mkc(w,h),g=c.getContext('2d');draw(g,w,h);
 var t=new THREE.CanvasTexture(c);opts=opts||{};
 if(!opts.linear)t.encoding=THREE.sRGBEncoding;
 if(opts.repeat){t.wrapS=t.wrapT=THREE.RepeatWrapping}
 t.anisotropy=opts.aniso||4;return t;
};
K.glowTexture=function(){
 if(glowTex)return glowTex;
 glowTex=K.canvasTex(128,128,function(g){var r=g.createRadialGradient(64,64,0,64,64,64);
  r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.22,'rgba(255,255,255,.55)');r.addColorStop(.55,'rgba(255,255,255,.13)');r.addColorStop(1,'rgba(255,255,255,0)');
  g.fillStyle=r;g.fillRect(0,0,128,128)},{linear:true});
 return glowTex;
};
K.dotTexture=function(){
 if(dotTex)return dotTex;
 dotTex=K.canvasTex(32,32,function(g){var r=g.createRadialGradient(16,16,0,16,16,16);r.addColorStop(0,'#fff');r.addColorStop(.45,'#fff');r.addColorStop(1,'#000');g.fillStyle='#000';g.fillRect(0,0,32,32);g.fillStyle=r;g.fillRect(0,0,32,32)},{linear:true});
 return dotTex;
};
K.glowSprite=function(color,scale,opacity){
 var s=new THREE.Sprite(new THREE.SpriteMaterial({map:K.glowTexture(),color:color,transparent:true,opacity:opacity==null?1:opacity,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));
 s.scale.set(scale,scale,1);s.userData.base=scale;return s;
};
/* 星：round な点（Points、不透明パスで最初に描く）。色は頂点色で少し散らす */
K.starCloud=function(o){
 o=o||{};var n=o.n||1200,r=K.mulberry32(o.seed||9000+n),R0=o.R0||1,R1=o.R1||1,pos=new Float32Array(n*3),col=new Float32Array(n*3);
 var pal=o.palette||[[.80,.86,1],[1,.95,.86],[.62,1,.82],[.7,.84,1]];
 for(var i=0;i<n;i++){var u=r()*2-1,th=r()*Math.PI*2,s=Math.sqrt(1-u*u),R=R0+r()*(R1-R0),p=pal[(r()*pal.length)|0],b=.35+.65*r()*r();
  pos[i*3]=R*s*Math.cos(th);pos[i*3+1]=R*u;pos[i*3+2]=R*s*Math.sin(th);col[i*3]=p[0]*b;col[i*3+1]=p[1]*b;col[i*3+2]=p[2]*b}
 var geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));geo.setAttribute('color',new THREE.BufferAttribute(col,3));
 var m=new THREE.PointsMaterial({size:o.size||1.6,sizeAttenuation:false,vertexColors:true,map:K.dotTexture(),alphaTest:.3,transparent:false,depthTest:false,depthWrite:false,fog:false});
 var pts=new THREE.Points(geo,m);pts.renderOrder=-5;pts.frustumCulled=false;return pts;
};
/* 環境マップ（PMREM）：金属の映り込み用の小さな別シーン。tint = {sun, fill, accent} の色 */
K.makeEnv=function(renderer,scene,tint){
 tint=tint||{};var es=new THREE.Scene();
 es.add(new THREE.Mesh(new THREE.SphereGeometry(50,24,16),new THREE.MeshBasicMaterial({color:tint.room||0x070b14,side:THREE.BackSide})));
 function ball(x,y,z,r,c){var b=new THREE.Mesh(new THREE.SphereGeometry(r,12,8),new THREE.MeshBasicMaterial({color:c}));b.position.set(x,y,z);es.add(b)}
 function slab(x,y,z,w,h,c,rx,ry){var b=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:c,side:THREE.DoubleSide}));b.position.set(x,y,z);b.lookAt(0,0,0);es.add(b)}
 ball(-26,18,22,7,tint.sun||0xfff1d6);               /* 太陽（暖色） */
 slab(-34,4,-8,26,10,tint.sunSoft||0xb9a98e);          /* 大きな面光源（太陽側の反射） */
 ball(0,-34,4,16,tint.fill||0x2c5f9e);                  /* 地球照り（下の青） */
 ball(30,6,-18,6,tint.accent||0x2fe6c8);               /* 緑の差し色 */
 slab(8,30,-20,40,4,0x4a5a72);
 var pm=new THREE.PMREMGenerator(renderer);var tex=pm.fromScene(es,.04).texture;pm.dispose();
 es.traverse(function(o){if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose()});
 if(scene)scene.environment=tex;return tex;
};
/* カメラ表（お手本どおり。p0/p1/g0/g1 は [x,y,z] か、t を受けて [x,y,z] を返す関数。fov0/fov1 は任意） */
var _v=null;
function pv(v,t){return typeof v==='function'?v(t):v}
K.camTable=function(camera,CAMS,bounds,t){
 var i=0;for(var k=0;k<bounds.length;k++)if(t>=bounds[k].start)i=k;
 var b=bounds[i],c=CAMS[b.id],u=K.sstep((t-b.start)/b.dur);if(c.lin)u=K.clamp((t-b.start)/b.dur,0,1);
 var p0=pv(c.p0,t),p1=pv(c.p1,t),g0=pv(c.g0,t),g1=pv(c.g1,t);
 camera.position.set(p0[0]+(p1[0]-p0[0])*u,p0[1]+(p1[1]-p0[1])*u,p0[2]+(p1[2]-p0[2])*u);
 camera.lookAt(g0[0]+(g1[0]-g0[0])*u,g0[1]+(g1[1]-g0[1])*u,g0[2]+(g1[2]-g0[2])*u);
 if(c.roll)camera.rotateZ(c.roll*(1-u)+(c.roll1==null?c.roll:c.roll1)*u);
 return i;
};
/* 縦長の画面では縦の画角を広げて、横幅が足りなくなるのを防ぐ */
K.fitFov=function(camera,base,aspect){
 var a=aspect<1.25?1.25/Math.max(.3,aspect):1,f=2*Math.atan(Math.tan(base*Math.PI/360)*a)*180/Math.PI;camera.fov=Math.min(f,aspect<.8?92:80);
};
/* 惑星のテクスチャ（手続き的。実在の地図・写真は使わない。大陸は自作のノイズ）。返り値はテクスチャの組 */
K.planetTex=function(kind,seed,w,o){
 o=o||{};w=w||1024;var h=w>>1,r=K.mulberry32(seed||1);
 if(kind==='moon'){
  var map=K.canvasTex(w,h,function(g){
   var im=g.createImageData(w,h),d=im.data,i,j,k,x,y,z,th,ph,n,m;
   for(j=0;j<h;j++){th=(j+.5)/h*Math.PI;for(i=0;i<w;i++){ph=(i+.5)/w*Math.PI*2;
    x=-Math.cos(ph)*Math.sin(th);y=Math.cos(th);z=Math.sin(ph)*Math.sin(th);
    n=K.fbm3(x*2.2+3,y*2.2+1,z*2.2+7,5);m=K.sstep((K.fbm3(x*1.1+9,y*1.1,z*1.1+2,3)-.52)/.12);
    var v=150+70*(n-.5)-m*52;k=(j*w+i)*4;d[k]=v*1.0;d[k+1]=v*.99;d[k+2]=v*.95;d[k+3]=255}}
   g.putImageData(im,0,0);
   var N=Math.round(w/5);for(i=0;i<N;i++){var cx=r()*w,cy=h*(.12+.76*r()),rad=(1.5+r()*r()*w/60),sq=1/Math.max(.35,Math.sin(cy/h*Math.PI));
    var gr=g.createRadialGradient(cx,cy,rad*.2,cx,cy,rad*1.15);gr.addColorStop(0,'rgba(40,38,36,.38)');gr.addColorStop(.7,'rgba(30,28,26,.22)');gr.addColorStop(.86,'rgba(235,232,222,.34)');gr.addColorStop(1,'rgba(235,232,222,0)');
    g.save();g.translate(cx,cy);g.scale(sq,1);g.translate(-cx,-cy);g.fillStyle=gr;g.beginPath();g.arc(cx,cy,rad*1.15,0,7);g.fill();g.restore()}
  });
  return {map:map};
 }
 if(kind==='ground'){ /* 継ぎ目のない地面（夜明けの平原） */
  var P=w,per=8,cv=mkc(P,P),g=cv.getContext('2d'),im=g.createImageData(P,P),d=im.data,bc=mkc(P,P),bg=bc.getContext('2d'),bi=bg.createImageData(P,P),bd=bi.data;
  for(var j=0;j<P;j++)for(var i=0;i<P;i++){
   var x=i/P*per,y=j/P*per,n1=K.pfbm2(x,y,per,5),n2=K.pfbm2(x*2+3,y*2+5,per*2,3),big=K.pfbm2(x*.5,y*.5,4,3),k=(j*P+i)*4;
   var gr=K.sstep((n2-.42)/.3),dry=K.sstep((big-.45)/.25);
   var rr=18+22*n1+20*dry-8*gr,gg=30+34*n1+10*dry+12*gr,bb=22+22*n1-2*dry;
   var line=Math.abs(n1-.5);if(line<.012){rr*=.55;gg*=.55;bb*=.55}
   d[k]=rr;d[k+1]=gg;d[k+2]=bb;d[k+3]=255;var hv=60+190*n1+30*K.pfbm2(x*8,y*8,per*8,2);bd[k]=bd[k+1]=bd[k+2]=Math.min(255,hv);bd[k+3]=255}
  g.putImageData(im,0,0);bg.putImageData(bi,0,0);
  var t1=new THREE.CanvasTexture(cv),t2=new THREE.CanvasTexture(bc);t1.encoding=THREE.sRGBEncoding;
  [t1,t2].forEach(function(t){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8});
  return {map:t1,bumpMap:t2};
 }
 return K.earthBake(seed,w,o).finish();
};
/* 地球の焼き込み（時間分割できる）。step(ms) で行ごとに進め、終わると result に {map, emissiveMap, roughnessMap, cloudMap, bump, sun} が入る。finish() は残りを一気に */
K.earthBake=function(seed,w,o){
 o=o||{};var h=w>>1,lerp=K.lerp,ssn=K.sstep,L0=o.sun||[.80,.25,.55],ll=Math.hypot(L0[0],L0[1],L0[2]);L0=[L0[0]/ll,L0[1]/ll,L0[2]/ll];
 var cv=[mkc(w,h),mkc(w,h),mkc(w,h),mkc(w,h)],gx=cv.map(function(c){return c.getContext('2d')}),im=gx.map(function(g){return g.createImageData(w,h)});
 var dC=im[0].data,dL=im[1].data,dR=im[2].data,dK=im[3].data,sd=(seed||1)*3.17,row=0,B={done:false,result:null};
 function doRow(j2){
  var th2=(j2+.5)/h*Math.PI,sy=Math.cos(th2),sn=Math.sin(th2),lat=Math.abs(sy);
  for(var i2=0;i2<w;i2++){
   var ph2=(i2+.5)/w*Math.PI*2,x2=-Math.cos(ph2)*sn,z2=Math.sin(ph2)*sn,k2=(j2*w+i2)*4,R,G,Bl;
   var f=K.fbm3(x2*1.5+sd,sy*1.5+2,z2*1.5+4,6)*.84+.10*K.noise3(x2*9+sd,sy*9,z2*9)+.06*K.noise3(x2*34+sd,sy*34,z2*34),land=ssn((f-.50)/.13);
   var micro=.88+.24*K.noise3(x2*70+3,sy*70,z2*70);
   if(land>0){
    var mo=K.fbm3(x2*2.4+11,sy*2.4,z2*2.4+3,4),m2=K.fbm3(x2*7+31,sy*7,z2*7+5,4),des=ssn((mo-.5)/.1)*ssn(1-Math.abs(lat-.36)*3.4),mt=ssn((f-.6)/.1)*(1-des*.6),ice=ssn((lat-.86)/.06);
    var gr=ssn((mo-.36)/.3);                                              /* 暗い緑 → オリーブ */
    R=lerp(40,96,gr);G=lerp(66,96,gr);Bl=lerp(40,56,gr);
    var oc=ssn((m2-.42)/.2);R=lerp(R,lerp(150,112,oc),ssn((mo-.44)/.25)*.8);G=lerp(G,lerp(122,86,oc),ssn((mo-.44)/.25)*.8);Bl=lerp(Bl,lerp(78,62,oc),ssn((mo-.44)/.25)*.8); /* 黄土・茶のまだら */
    R=lerp(R,206,des);G=lerp(G,174,des);Bl=lerp(Bl,120,des);
    R=lerp(R,116,mt);G=lerp(G,110,mt);Bl=lerp(Bl,102,mt);
    R=lerp(R,238,ice);G=lerp(G,242,ice);Bl=lerp(Bl,248,ice);R*=micro;G*=micro;Bl*=micro;
    R=R*land+4*(1-land);G=G*land+24*(1-land);Bl=Bl*land+70*(1-land)}
   else{var sh=ssn((f-.34)/.2),dp=ssn((.43-f)/.2);R=lerp(3,30,sh)-dp*2;G=lerp(20,104,sh)-dp*8;Bl=lerp(62,140,sh)-dp*14;
    var ice2=0;R=R*(1-ice2)+200*ice2;G=G*(1-ice2)+216*ice2;Bl=Bl*(1-ice2)+232*ice2}
   if(lat>.965&&land>.5){var ic=ssn((lat-.965-.02*K.noise3(x2*8,sy*8,z2*8))/.03);R=R*(1-ic)+232*ic;G=G*(1-ic)+240*ic;Bl=Bl*(1-ic)+248*ic}
   dC[k2]=R;dC[k2+1]=G;dC[k2+2]=Bl;dC[k2+3]=255;
   var rg=land>.5?(lat>.82?.55:.88):.5;dR[k2]=dR[k2+1]=dR[k2+2]=rg*255;dR[k2+3]=255;
   /* 雲：渦のある帯状の層と、細い筋雲。量は控えめ、極では薄く */
   var wx=x2+.22*(K.noise3(x2*3+sd,sy*3,z2*3)-.5),wz=z2+.22*(K.noise3(x2*3+9,sy*3+4,z2*3+sd)-.5);
   var cl=K.fbm3(wx*2.1+sd+20,sy*6.2+3,wz*2.1+8,6),ci=K.fbm3(wx*1.1+4,sy*15,wz*1.1+2,4);
   var ca=Math.max(ssn((cl-.575)/.11)*.85,ssn((ci-.60)/.10)*.38)*(1-ssn((lat-.76)/.14));dK[k2]=dK[k2+1]=dK[k2+2]=252;dK[k2+3]=ca*255;
   var df=x2*L0[0]+sy*L0[1]+z2*L0[2],night=ssn((.10-df)/.26);
   if(land>.5&&night>0&&lat<.8){var pop=ssn((K.fbm3(x2*5+sd,sy*5+9,z2*5,3)-.56)/.14),sp=ssn((K.noise3(x2*70,sy*70,z2*70)-.6)/.12);
    var lv=(pop*(.3+.7*sp)+.12*sp*ssn((K.fbm3(x2*3+1,sy*3,z2*3,2)-.5)/.1))*night*(1-ca*.85);dL[k2]=255*lv;dL[k2+1]=186*lv;dL[k2+2]=104*lv}
   dL[k2+3]=255;
  }}
 B.step=function(ms){var t0=performance.now();while(row<h&&performance.now()-t0<ms)doRow(row++);if(row>=h&&!B.done)build();return B.done};
 B.finish=function(){while(row<h)doRow(row++);if(!B.done)build();return B.result};
 function mk(c,srgb){var t=new THREE.CanvasTexture(c);if(srgb)t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return t}
 function build(){
  for(var q=0;q<4;q++)gx[q].putImageData(im[q],0,0);
  var bc=mkc(256,256),bgx=bc.getContext('2d'),bim=bgx.createImageData(256,256),bdd=bim.data;
  for(var bj=0;bj<256;bj++)for(var bi2=0;bi2<256;bi2++){var bv=K.pfbm2(bi2/256*8,bj/256*8,8,5)*255,bk=(bj*256+bi2)*4;bdd[bk]=bdd[bk+1]=bdd[bk+2]=bv;bdd[bk+3]=255}
  bgx.putImageData(bim,0,0);var bt=new THREE.CanvasTexture(bc);bt.wrapS=bt.wrapT=THREE.RepeatWrapping;bt.repeat.set(64,32);bt.anisotropy=4;
  B.result={map:mk(cv[0],true),emissiveMap:mk(cv[1],true),roughnessMap:mk(cv[2],false),cloudMap:mk(cv[3],true),bump:bt,sun:L0};B.done=true;
 }
 return B;
};
/* 大気：惑星の「地平の円」に合わせて向きを変えるリング状のグロー・スプライト（自作シェーダーなし）。update(camPos) で毎フレーム合わせる */
K.atmosphere=function(radius,color,o){
 o=o||{};var thick=o.thick||.13;
 var tex=K.canvasTex(256,256,function(g){var r=g.createRadialGradient(128,128,0,128,128,128),a=1/(1+thick),s=function(x){return Math.min(1,Math.max(0,x))};
  r.addColorStop(0,'rgba(255,255,255,0)');r.addColorStop(s(a-.06),'rgba(255,255,255,0)');r.addColorStop(s(a-.012),'rgba(255,255,255,.9)');r.addColorStop(s(a+.012),'rgba(255,255,255,.62)');
  r.addColorStop(s(a+(1-a)*.22),'rgba(255,255,255,.22)');r.addColorStop(s(a+(1-a)*.55),'rgba(255,255,255,.06)');r.addColorStop(1,'rgba(255,255,255,0)');
  g.fillStyle=r;g.fillRect(0,0,256,256)},{linear:true});
 var sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,color:color,transparent:true,opacity:o.opacity==null?1:o.opacity,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));
 var A={sprite:sp,radius:radius,center:new THREE.Vector3(),opacity:o.opacity==null?1:o.opacity,thick:thick};
 var dv=new THREE.Vector3(),sv=new THREE.Vector3();
 A.update=function(cam,sunDir,shift){
  dv.copy(cam).sub(A.center);var d=dv.length(),R=A.radius;if(d<=R*1.001){sp.visible=false;return}
  sp.visible=true;dv.multiplyScalar(1/d);
  var rho=R*Math.sqrt(1-(R/d)*(R/d)),off=R*R/d;             /* 地平の円の半径と、中心からの距離 */
  sp.position.copy(A.center).addScaledVector(dv,off);
  var sz=rho*2*(1+thick);sp.scale.set(sz,sz,1);
  if(sunDir&&shift){ /* 太陽側へ少しずらして、昼側の縁を厚く見せる */
   sv.copy(sunDir).addScaledVector(dv,-sunDir.dot(dv));sp.position.addScaledVector(sv,rho*shift)}
 };
 return A;
};
/* 噴射炎：加算合成の円錐を重ねる。ローカル座標で -X 方向へ伸びる（機体の後ろ）。update(t,power) で長さ・明るさを変える */
K.plume=function(o){
 o=o||{};var len=o.length||10,rad=o.radius||1,g=new THREE.Group(),cols=o.colors||[0xe8fbff,0x7fe4ff,0x2f9bff],NS=14,chain=[],layers=[];
 function cone(r,c,op){
  var geo=new THREE.CylinderGeometry(r,r*.03,1,18,1,true);geo.rotateZ(Math.PI/2);geo.translate(-.5,0,0); /* 底は原点、先は -X へ */
  var m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:op,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false}));
  m.userData={r:r,l:1,op:op};g.add(m);layers.push(m);return m}
 cone(rad*.34,cols[0],.7).userData.l=.5;cone(rad*.8,cols[2],.05).userData.l=.8;
 var c0=new THREE.Color(cols[0]),c1=new THREE.Color(cols[1]),c2=new THREE.Color(cols[2]);
 for(var i=0;i<NS;i++){var u=i/(NS-1),s=K.glowSprite(0xffffff,1,.8);s.material.color.copy(u<.4?c0.clone().lerp(c1,u/.4):c1.clone().lerp(c2,(u-.4)/.6));g.add(s);chain.push(s)}
 var gl2=K.glowSprite(0xffffff,rad*3,.95);g.add(gl2);g.visible=false;
 function update(t,power,scale){
  power=power<0?0:power;g.visible=power>.004;if(!g.visible)return;
  var fl=1+.06*Math.sin(t*53)+.04*Math.sin(t*31+1.3),sc=scale||1,pw=Math.min(1,power);
  for(var i=0;i<layers.length;i++){var m=layers[i],u=m.userData;m.scale.set(Math.max(.001,len*u.l*power*fl*sc),Math.max(.001,u.r*sc*(.5+.5*pw)),Math.max(.001,u.r*sc*(.5+.5*pw)));m.material.opacity=u.op*Math.min(1,power*1.4)}
  for(var k=0;k<NS;k++){var u2=k/(NS-1),sp=chain[k],sz=rad*sc*(5.6*Math.pow(1-u2,.8)+1.6)*(.55+.45*pw)*fl;sp.position.set(-u2*len*.9*power*sc,0,0);sp.scale.set(sz,sz,1);sp.material.opacity=.8*Math.pow(1-u2,1.0)*Math.min(1,power*1.5)}
  var w=rad*6*sc*fl*(.5+.5*pw);gl2.scale.set(w,w,1);gl2.material.opacity=Math.min(1,power*1.3);
 }
 return {group:g,update:update};
};
K.disposeTree=function(obj){
 obj.traverse(function(o){
  if(o.geometry&&o.geometry.dispose)o.geometry.dispose();
  var ms=o.material?(Array.isArray(o.material)?o.material:[o.material]):[];
  ms.forEach(function(m){['map','emissiveMap','roughnessMap','bumpMap','normalMap','alphaMap'].forEach(function(k){if(m[k]&&m[k].dispose&&m[k]!==glowTex&&m[k]!==dotTex)m[k].dispose()});m.dispose&&m.dispose()});
  if(o.dispose&&o.isInstancedMesh)o.dispose();
 });
};

/* ---------- 本体 ---------- */
function mobileNow(){return Math.min(window.innerWidth||800,window.innerHeight||800)<700}
T3.ensure=function(){
 if(ST.failed||ST.lost)return false;
 if(ST.ready)return true;
 try{
  if(!T3.supported())throw new Error('WebGL なし');
  if(!window.THREE){var el=document.getElementById('ttj3d-three-src');if(!el)throw new Error('three 本体なし');
   var s=document.createElement('script');s.text=el.textContent;document.head.appendChild(s);document.head.removeChild(s)}
  if(!window.THREE||!THREE.WebGLRenderer)throw new Error('three の初期化に失敗');
  K.mobile=mobileNow();
  var r=new THREE.WebGLRenderer({antialias:!K.mobile,alpha:false,powerPreference:'high-performance',preserveDrawingBuffer:false});
  r.setPixelRatio(1);r.outputEncoding=THREE.sRGBEncoding;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.15;r.setClearColor(0x000000,1);
  r.domElement.addEventListener('webglcontextlost',function(e){e.preventDefault();ST.lost=true;warn('WebGL コンテキストが失われました。2D に戻します')},false);
  ST.renderer=r;ST.glc=r.domElement;K.renderer=r;ST.ready=true;
  return true;
 }catch(e){ST.failed=true;warn('3D を使えません。2D の絵に戻します',e);return false}
};
T3.register=function(id,def){REG[id]=def};
T3.settle=function(){VIEWS.forEach(function(v){try{if(v.inst&&v.inst.finish)v.inst.finish()}catch(_){}})};
function dropBuilt(v){try{if(v.inst){if(v.inst.dispose)v.inst.dispose();if(v.inst.scene)K.disposeTree(v.inst.scene)}}catch(_){}v.inst=null;var i=BUILT.indexOf(v);if(i>=0)BUILT.splice(i,1)}
T3.attach=function(cv,id,opts){
 if(!T3.ensure())return null;var def=REG[id];if(!def){warn('未登録の演出: '+id);return null}
 var ctx=cv.getContext('2d');if(!ctx)return null;
 var v={id:id,cv:cv,ctx:ctx,inst:null,dead:false,lastCall:0,opts:opts||{}};
 v.render=function(t){
  if(v.dead||ST.failed||ST.lost||!T3.ensure())return false;
  try{
   if(T3._test.failRender)throw new Error('検査用の失敗');
   var t0=performance.now();
   if(!v.inst){
    if(T3._test.failBuild)throw new Error('検査用の組み立て失敗');
    K.mobile=mobileNow();
    while(BUILT.length>=(K.mobile?2:(T3.maxHeld||3)))dropBuilt(BUILT[0]);   /* 同時に持つ演出の数：スマホは 2、PC は T3.maxHeld（既定 3）。組み直し 0.4〜0.7 秒の演出 01・02 を、01→02→03 と見て戻るときに作り直さないため */
    var tb=performance.now();v.inst=def.build(K);ST.builds++;ST.buildMs[id]=Math.round(performance.now()-tb);ST.buildLog.push([id,ST.buildMs[id]]);BUILT.push(v);
   }else{var bi=BUILT.indexOf(v);if(bi>=0&&bi!==BUILT.length-1){BUILT.splice(bi,1);BUILT.push(v)}}
   var cw=cv.width,ch=cv.height;if(cw<2||ch<2)return false;
   /* 内部の解像度：枠のバッファ × 品質 q。画素数に上限（PC 約 2.1M、スマホ約 0.8M） */
   var cap=K.mobile?800000:2100000,sc=Math.min(1,Math.sqrt(cap/(cw*ch)))*(v.opts.fixedQ||ST.q),rw=Math.max(2,Math.round(cw*sc)),rh=Math.max(2,Math.round(ch*sc));
   if(ST.size[0]!==rw||ST.size[1]!==rh){ST.renderer.setSize(rw,rh,false);ST.size=[rw,rh]}
   var env={mobile:K.mobile,q:ST.q,w:rw,h:rh,aspect:cw/ch,reduced:!!v.opts.reduce,id:id};
   var cam=v.inst.camera;cam.aspect=cw/ch;
   v.inst.update(t,env);cam.updateProjectionMatrix();
   ST.renderer.render(v.inst.scene,v.inst.camera);
   ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
   ctx.drawImage(ST.glc,0,0,rw,rh,0,0,cw,ch);
   var now=performance.now();ST.lastBlitMs=now-t0;
   /* 品質の自動調整（連続して描かれているときだけ。単発のシークでは動かさない） */
   if(v.lastCall&&now-v.lastCall<200){var dt=now-v.lastCall;ST.ema=ST.ema?ST.ema*.9+dt*.1:dt;ST.frameMs=ST.ema;
    if(!v.opts.fixedQ){if(ST.ema>27&&ST.q>.55)ST.q=Math.max(.55,ST.q-.04);else if(ST.ema<19&&ST.q<1)ST.q=Math.min(1,ST.q+.01)}}
   v.lastCall=now;return true;
  }catch(e){warn('3D の描画で例外。2D に戻します',e);v.dead=true;dropBuilt(v);return false}
 };
 v.dispose=function(){v.dead=true;dropBuilt(v);var i=VIEWS.indexOf(v);if(i>=0)VIEWS.splice(i,1)};
 VIEWS.push(v);return v;
};
})();
