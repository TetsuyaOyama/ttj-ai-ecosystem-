/* scene-earth-launch.js — 演出 01「地球離脱」の 3D 版（TTJ3D に登録）。時刻 t の純粋関数。
 世界は 2 つ：G（地表〜上昇。地表は t=9 まで）と O（宇宙港が原点。地球は真下）。ひとつの地球の球を、時刻で置き直して使う。
 形（旅客船・大型船・宇宙港・レール）はすべて自作。実在の機体・施設・地図は写していない。 */
(function(){
'use strict';
var T3=window.TTJ3D;if(!T3)return;
T3.register('earth-launch',{build:build});

function build(K){
var V3=THREE.Vector3,Qn=THREE.Quaternion,M4=THREE.Matrix4,Col=THREE.Color;
var mob=!!K.mobile,ss=K.ss,sst=K.sstep,lerp=K.lerp,clamp=K.clamp,PI=Math.PI;
var R=3000,ALT=190,DM=14000,RM=820;                 /* 地球の半径・宇宙港の高さ・月までの距離・月の半径（見た目用に圧縮） */
var UP=new V3(0,1,0),ZAX=new V3(0,0,1),domeTilt=new Qn;
var scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(50,16/9,.3,260000);
var ENV=K.makeEnv(K.renderer,scene,{});
function std(o,ei){var m=new THREE.MeshStandardMaterial(o);m.envMap=ENV;m.envMapIntensity=ei==null?1:ei;return m}
function basic(c,extra){var o={color:c,fog:false};if(extra)for(var k in extra)o[k]=extra[k];return new THREE.MeshBasicMaterial(o)}
var mHull=std({color:0xe6edf0,metalness:.78,roughness:.32},.85),mHull2=std({color:0xb7c3ca,metalness:.82,roughness:.36},.8),mDark=std({color:0x1b232a,metalness:.9,roughness:.42},1.0),
 mGray=std({color:0x8c98a0,metalness:.8,roughness:.4},1.1),mAcc=basic(0x1cff9a);
function mesh(geo,mat,x,y,z,parent){var m=new THREE.Mesh(geo,mat);m.position.set(x||0,y||0,z||0);if(parent)parent.add(m);return m}
var _x=new V3,_y=new V3,_z=new V3,_m=new M4;
function orient(o,fwd,up){_x.copy(fwd).normalize();_z.crossVectors(_x,up||UP);if(_z.lengthSq()<1e-6)_z.set(0,0,1);_z.normalize();_y.crossVectors(_z,_x);_m.makeBasis(_x,_y,_z);o.quaternion.setFromRotationMatrix(_m)}
function glow(c,s,o,parent,x,y,z){var g=K.glowSprite(c,s,o);g.position.set(x||0,y||0,z||0);if(parent)parent.add(g);return g}
function cylX(r1,r2,len,seg){var g=new THREE.CylinderGeometry(r1,r2,len,seg||20);g.rotateZ(-PI/2);return g} /* +X 側が r1 */
function cylZ(r,len,seg){var g=new THREE.CylinderGeometry(r,r,len,seg||20);g.rotateX(PI/2);return g}

/* ---------- 空・星・太陽 ---------- */
var SUN_G=new V3(.88,.14,.46).normalize(),SUN_O=new V3(-.84,.22,.49).normalize();
var skyTex=K.canvasTex(1024,512,function(g,w,h){
 var gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#010610');gr.addColorStop(.18,'#041632');gr.addColorStop(.34,'#0f3a66');gr.addColorStop(.43,'#2f7096');gr.addColorStop(.475,'#78acc0');gr.addColorStop(.5,'#a4c6cc');gr.addColorStop(.505,'#7fa3b4');gr.addColorStop(1,'#7fa3b4');
 g.fillStyle=gr;g.fillRect(0,0,w,h);
 var ph=Math.atan2(SUN_G.z,-SUN_G.x),u=((ph/(2*PI))%1+1)%1,cx=u*w,cy=(.5-Math.asin(SUN_G.y)/PI)*h;
 [[520,0,'255,200,140',.38],[240,0,'255,175,110',.7],[100,0,'255,235,200',1]].forEach(function(s){
  for(var o=-1;o<=1;o++){var rg=g.createRadialGradient(cx+o*w,cy,0,cx+o*w,cy,s[0]*.5);rg.addColorStop(0,'rgba('+s[2]+','+s[3]+')');rg.addColorStop(1,'rgba('+s[2]+',0)');g.fillStyle=rg;g.fillRect(0,0,w,h)}});
},{});
var dome=new THREE.Mesh(new THREE.SphereGeometry(100000,48,24),new THREE.MeshBasicMaterial({map:skyTex,side:THREE.BackSide,depthWrite:false,depthTest:false,fog:false,toneMapped:false}));
dome.renderOrder=-10;dome.frustumCulled=false;scene.add(dome);
var stars1=K.starCloud({n:mob?650:1500,R0:90000,R1:96000,size:mob?1.5:1.6,seed:101}),stars2=K.starCloud({n:mob?60:200,R0:90000,R1:96000,size:mob?2.6:2.8,seed:202});
scene.add(stars1);scene.add(stars2);
var sunSpr=glow(0xfff0d0,16000,1,scene),sunHalo=glow(0xffa860,52000,.42,scene);
scene.fog=new THREE.FogExp2(0x7fa3b4,0);

/* ---------- 光 ---------- */
var sunL=new THREE.DirectionalLight(0xfff1dc,2.6);scene.add(sunL);
var hemi=new THREE.HemisphereLight(0x55698c,0x1f4373,.30);scene.add(hemi);
var fillL=new THREE.DirectionalLight(0x5d86c8,.28);scene.add(fillL);

/* ---------- 地球・雲・大気・月 ---------- */
var L0=[.80,.25,.55];
var ET=K.planetTex('earth',7,mob?384:512,{sun:L0}),bake=K.earthBake(7,mob?1024:2048,{sun:L0}),l0=new V3(L0[0],L0[1],L0[2]).normalize();
var earthG=new THREE.Group();scene.add(earthG);
var eMat=std({map:ET.map,roughnessMap:ET.roughnessMap,roughness:1,metalness:0,emissiveMap:ET.emissiveMap,emissive:0xffffff,emissiveIntensity:1.1,bumpMap:ET.bump||null,bumpScale:.7},.10);
var earth=mesh(new THREE.SphereGeometry(R-.6,mob?144:192,mob?72:96),eMat,0,0,0,earthG);
var cloudMat=new THREE.MeshStandardMaterial({map:ET.cloudMap,transparent:true,depthWrite:false,roughness:1,metalness:0});cloudMat.color.setRGB(1.25,1.25,1.25);eMat.color.setRGB(1.5,1.5,1.5);
var clouds=mesh(new THREE.SphereGeometry(R+7,mob?80:160,mob?40:80),cloudMat,0,0,0,earthG);
/* 近景用の細かい濃淡：黒い半透明の殻に、細かく繰り返すノイズをアルファに（昼側の細部と海岸のぎざぎざをごまかす） */
var detTex=K.canvasTex(256,256,function(g,w,h){var im=g.createImageData(w,h),d=im.data;for(var j=0;j<h;j++)for(var i=0;i<w;i++){var v=K.pfbm2(i/w*8,j/h*8,8,5);v=K.sstep((v-.3)/.45);var k=(j*w+i)*4;d[k]=d[k+1]=d[k+2]=v*255;d[k+3]=255}g.putImageData(im,0,0)},{linear:true,repeat:true});
detTex.repeat.set(mob?48:96,mob?24:48);
var detail=mob?{material:{opacity:0},visible:false}:mesh(new THREE.SphereGeometry(R+1.6,mob?80:160,mob?40:80),new THREE.MeshBasicMaterial({color:0x02060c,alphaMap:detTex,transparent:true,opacity:.42,depthWrite:false,fog:false}),0,0,0,earthG);
var atmo=K.atmosphere(R,0x5fb0ff,{thick:.12,opacity:1});atmo.sprite.material.color.setRGB(.55,1.15,2.3);scene.add(atmo.sprite);
var atmo2=K.atmosphere(R,0x2f7cff,{thick:.30,opacity:.8});atmo2.sprite.material.color.setRGB(.25,.7,1.7);scene.add(atmo2.sprite);
var qa=new Qn,qb=new Qn;
function swapEarth(){var r=bake.result;if(!r)return;[ET.map,ET.emissiveMap,ET.roughnessMap,ET.cloudMap,ET.bump].forEach(function(t){t.dispose()});
 eMat.map=r.map;eMat.emissiveMap=r.emissiveMap;eMat.roughnessMap=r.roughnessMap;eMat.bumpMap=r.bump;cloudMat.map=r.cloudMap;eMat.needsUpdate=cloudMat.needsUpdate=true;bake=null}
function placeEarth(cx,cy,cz,sun,spin,cloudSpin){
 earthG.position.set(cx,cy,cz);qa.setFromUnitVectors(l0,sun);qb.setFromAxisAngle(sun,spin);earthG.quaternion.copy(qb).multiply(qa);
 clouds.rotation.y=cloudSpin;atmo.center.set(cx,cy,cz);atmo2.center.set(cx,cy,cz)}
var MT=K.planetTex('moon',3,mob?512:1024);
var moon=mesh(new THREE.SphereGeometry(RM,mob?72:160,mob?36:80),std({map:MT.map,roughness:.95,metalness:0},.05),0,0,0,scene);

/* ---------- 世界 G：地表（球面の一部）・レール・遠景 ---------- */
var gG=new THREE.Group();scene.add(gG);
var GT=K.planetTex('ground',11,mob?256:512),TILE=210;
GT.map.repeat.set(1,1);
var capGeo=new THREE.PlaneGeometry(5000,3600,mob?60:100,mob?44:72);capGeo.rotateX(-PI/2);capGeo.translate(1100,0,0);
(function(){var p=capGeo.attributes.position,uv=capGeo.attributes.uv;for(var i=0;i<p.count;i++){var x=p.getX(i),z=p.getZ(i);p.setY(i,Math.sqrt(Math.max(1,R*R-x*x-z*z))-R);uv.setXY(i,x/TILE,z/TILE)}capGeo.computeVertexNormals()})();
var capMat=std({map:GT.map,bumpMap:GT.bumpMap,bumpScale:1.6,roughness:.96,metalness:0,transparent:true},.1);
var cap=mesh(capGeo,capMat,0,0,0,gG);
function groundY(x,z){return Math.sqrt(Math.max(1,R*R-x*x-z*z))-R}
/* 遠くの山並み（霧でかすむ。大きさの対比と奥行き） */
(function(){var N=mob?26:60,geo=new THREE.ConeGeometry(1,1,12,3),im=new THREE.InstancedMesh(geo,std({color:0x1d262b,roughness:1,metalness:0},.05),N),r=K.mulberry32(77),m=new M4,q=new Qn,s=new V3,p=new V3;
 for(var i=0;i<N;i++){var x=-900+r()*4200,z=(r()<.5?-1:1)*(260+r()*1100),h=40+r()*r()*150,w=h*(1.3+r()*1.1);
  p.set(x,groundY(x,z)+h*.42,z);q.setFromAxisAngle(UP,r()*6);s.set(w,h,w*(.7+.5*r()));m.compose(p,q,s);im.setMatrixAt(i,m)}
 im.frustumCulled=false;gG.add(im)})();
/* レール：コイルの環（金属）・光る内環（加算）・脚・桁 */
var X0=-820,XE=80,SL=.006,NR=mob?44:66,RSP=(XE-X0)/(NR-1);
function cy(x){return 8+SL*(x-X0)}
var ringGeo=new THREE.TorusGeometry(6.3,.55,12,mob?28:44);ringGeo.rotateY(PI/2);
var rings=new THREE.InstancedMesh(ringGeo,std({color:0xaab6bd,metalness:.9,roughness:.32},1.2),NR);
var glowGeo=new THREE.TorusGeometry(5.7,.30,8,mob?28:44);glowGeo.rotateY(PI/2);
var glowRings=new THREE.InstancedMesh(glowGeo,new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}),NR);
var legs=new THREE.InstancedMesh(new THREE.BoxGeometry(.9,1,.9),mDark,NR*2);
(function(){var m=new M4,q=new Qn,s=new V3,p=new V3,c=new Col(0,0,0);
 for(var i=0;i<NR;i++){var x=X0+i*RSP,y=cy(x);p.set(x,y,0);s.set(1,1,1);m.compose(p,q,s);rings.setMatrixAt(i,m);glowRings.setMatrixAt(i,m);glowRings.setColorAt(i,c);
  for(var k=0;k<2;k++){var z=k?6.5:-6.5,hh=y-1;p.set(x,hh/2,z);s.set(1,hh,1);m.compose(p,q,s);legs.setMatrixAt(i*2+k,m)}}
 rings.frustumCulled=glowRings.frustumCulled=legs.frustumCulled=false;glowRings.renderOrder=3})();
gG.add(rings);gG.add(glowRings);gG.add(legs);
var beam=new THREE.Mesh(new THREE.BoxGeometry(XE-X0+40,.9,3.2),mGray);beam.position.set((XE+X0)/2+4,(cy(X0)+cy(XE))/2-2.3,0);beam.rotation.z=Math.atan(SL);gG.add(beam);
var railLights=[];for(var li=0;li<(mob?10:16);li++)railLights.push(glow(0x7dffe2,26,0,gG));
var muzzle=glow(0xbff6ff,70,0,gG,XE+8,cy(XE),0);
/* 発射場の建物と標識灯 */
(function(){var f=new THREE.Group();f.position.set(X0-60,0,-46);gG.add(f);
 mesh(new THREE.BoxGeometry(70,14,30),mGray,0,7,0,f);mesh(new THREE.BoxGeometry(26,24,22),mDark,-34,12,-2,f);mesh(new THREE.CylinderGeometry(7,7,18,18),mHull2,30,9,24,f);mesh(new THREE.CylinderGeometry(.7,.9,60,8),mDark,-20,30,20,f);
 var wl=basic(0xffd08a);for(var i=0;i<12;i++)mesh(new THREE.BoxGeometry(2.4,1,.2),wl,-28+i*5,9,15.2,f);
 f.userData.beacon=glow(0xff4a3a,10,1,f,-20,61,20);gG.userData.fac=f})();

/* ---------- 船：旅客船 ---------- */
function makePax(){
 var g=new THREE.Group(),pf=[[-6.4,0],[-6.2,.9],[-5.4,1.35],[-3,1.55],[1.5,1.55],[3.6,1.35],[5.2,.95],[6.4,.4],[7,0]],pts=pf.map(function(p){return new THREE.Vector2(p[1],p[0])});
 var bg=new THREE.LatheGeometry(pts,28);bg.rotateZ(-PI/2);mesh(bg,mHull,0,0,0,g);
 var sh=new THREE.Shape();sh.moveTo(1.6,0);sh.lineTo(-3.2,-5.6);sh.lineTo(-5.7,-5.6);sh.lineTo(-4.6,0);sh.lineTo(1.6,0);
 var wg=new THREE.ExtrudeGeometry(sh,{depth:.16,bevelEnabled:false});wg.rotateX(-PI/2);wg.translate(0,-.35,0);
 var w1=mesh(wg,mHull2,0,0,0,g),w2=mesh(wg,mHull2,0,0,0,g);w2.scale.z=-1;w1.rotation.x=.12;w2.rotation.x=-.12;
 var fs=new THREE.Shape();fs.moveTo(-3,0);fs.lineTo(-5.9,2.6);fs.lineTo(-6.3,2.6);fs.lineTo(-5.9,0);var fg=new THREE.ExtrudeGeometry(fs,{depth:.12,bevelEnabled:false});fg.translate(0,1.2,-.06);mesh(fg,mHull2,0,0,0,g);
 mesh(new THREE.BoxGeometry(1.4,.34,1.0),std({color:0x07141b,metalness:1,roughness:.08},1.6),4.3,.82,0,g);
 [-1,1].forEach(function(s){mesh(new THREE.BoxGeometry(5.6,.07,.1),mAcc,-.3,.5,s*1.5,g)});
 var eg=new THREE.CylinderGeometry(.5,.7,1.1,14);eg.rotateZ(PI/2);[-.7,0,.7].forEach(function(z,i){mesh(eg,mDark,-6.6,i===1?.3:-.2,z,g)});
 var wins=new THREE.InstancedMesh(new THREE.BoxGeometry(.38,.24,.08),new THREE.MeshBasicMaterial({color:0xffffff,fog:false}),18),mm=new M4,cc=new Col;
 for(var i=0;i<9;i++)for(var s=0;s<2;s++){mm.makeTranslation(-2.9+i*.72,.52,(s?1:-1)*1.45);wins.setMatrixAt(i*2+s,mm);cc.set(i%3===0?0xffd58a:0xcfffe6);wins.setColorAt(i*2+s,cc)}
 wins.frustumCulled=false;g.add(wins);
 var pl=K.plume({length:15,radius:.85,colors:[0xeafcff,0x6fe0ff,0x2d8cff]});pl.group.position.set(-7.1,0,0);g.add(pl.group);
 var navG=glow(0x2dff9a,2.2,1,g,-5.4,0,5.5),navR=glow(0xff4a4a,2,1,g,-5.4,0,-5.5),stb=glow(0xffffff,2.6,1,g,-6.1,2.7,0);
 var sled=new THREE.Group();mesh(new THREE.BoxGeometry(7,.5,2.6),mDark,-.5,-1.95,0,sled);mesh(new THREE.BoxGeometry(5,.12,.3),mAcc,-.5,-1.68,1.2,sled);mesh(new THREE.BoxGeometry(5,.12,.3),mAcc,-.5,-1.68,-1.2,sled);
 var sg1=glow(0x7dffe2,8,.6,sled,-3,-1.9,0),sg2=glow(0x7dffe2,7,.6,sled,2,-1.9,0);g.add(sled);
 var rcs=[];[[5.6,.4,1.1],[5.6,.4,-1.1],[5.6,-.4,0]].forEach(function(p){rcs.push(glow(0xf4fdff,2.2,0,g,p[0],p[1],p[2]))});
 g.userData={plume:pl,wins:wins,sled:sled,sg:[sg1,sg2],nav:[navG,navR,stb],rcs:rcs,winMat:wins.material};return g}
var pax=makePax();scene.add(pax);

/* ---------- 船：月行きの大型船（原点は尾部の接続面。+X が船首） ---------- */
function makeLiner(){
 var g=new THREE.Group(),band=std({color:0x2b3640,metalness:.9,roughness:.4},1),tank=std({color:0xe3eaee,metalness:.7,roughness:.34},1.2),truss=std({color:0x56626b,metalness:.85,roughness:.45},1);
 mesh(cylX(2.5,2.5,6.5,22),mHull2,-.25,0,0,g);mesh(new THREE.TorusGeometry(2.6,.45,10,28).rotateY(PI/2),mAcc,-3.4,0,0,g);
 mesh(cylX(7.4,7.4,6,32),mDark,6,0,0,g);mesh(cylX(7.9,7.9,.8,32),band,9.2,0,0,g);
 var bg=new THREE.CylinderGeometry(1.2,2.7,5.2,16);bg.rotateZ(-PI/2);[[0,4.4],[0,-4.4],[4.4,0],[-4.4,0]].forEach(function(p){mesh(bg,mDark,2.6,p[0],p[1],g)});
 /* 骨組みの背骨：4 本の縦材と、5.2 おきの枠 */
 var lg=new THREE.BoxGeometry(53,.6,.6);[[3.4,3.4],[3.4,-3.4],[-3.4,3.4],[-3.4,-3.4]].forEach(function(p){mesh(lg,truss,35.5,p[0],p[1],g)});
 var NF=11,vb=new THREE.InstancedMesh(new THREE.BoxGeometry(.4,6.8,.4),truss,NF*2),hb=new THREE.InstancedMesh(new THREE.BoxGeometry(.4,.4,6.8),truss,NF*2),mm0=new M4;
 for(var i=0;i<NF;i++){var x=10.3+i*5.2;[-3.4,3.4].forEach(function(z,k){mm0.makeTranslation(x,0,z);vb.setMatrixAt(i*2+k,mm0)});[-3.4,3.4].forEach(function(y,k){mm0.makeTranslation(x,y,0);hb.setMatrixAt(i*2+k,mm0)})}
 vb.frustumCulled=hb.frustumCulled=false;g.add(vb);g.add(hb);
 /* 推進剤の球形タンク 6 個 */
 var sg=new THREE.SphereGeometry(6,28,18);
 [16,30,44].forEach(function(x){[-1,1].forEach(function(s){mesh(sg,tank,x,s*8.4,0,g);mesh(new THREE.TorusGeometry(6.02,.18,6,40).rotateY(PI/2),mAcc,x,s*8.4,0,g);mesh(new THREE.CylinderGeometry(.5,.5,2.6,8),truss,x,s*3.6,0,g)})});
 /* 居住部（窓の列）と船首 */
 mesh(cylX(7.6,7.6,17,40),mHull,70,0,0,g);mesh(new THREE.TorusGeometry(7.65,.45,10,40).rotateY(PI/2),band,61.8,0,0,g);mesh(new THREE.TorusGeometry(7.65,.45,10,40).rotateY(PI/2),band,78.2,0,0,g);
 var cone=new THREE.CylinderGeometry(1.4,7.6,8,32);cone.rotateZ(-PI/2);mesh(cone,mHull,82.5,0,0,g);mesh(new THREE.SphereGeometry(1.4,12,8),mDark,87,0,0,g);
 mesh(new THREE.CylinderGeometry(.18,.18,7,6),truss,86,3.5,0,g);
 var dish=new THREE.SphereGeometry(3.6,20,8,0,PI*2,0,.95);dish.rotateX(-PI/2*0);mesh(dish,mHull2,56,8.3,0,g).rotation.z=0;
 /* 放熱板（V 字） */
 [-1,1].forEach(function(s){var pnl=mesh(new THREE.BoxGeometry(34,.22,15),std({color:0xc8d1d6,metalness:.7,roughness:.45},1),28,s*1.2,s*17,g);pnl.rotation.x=s*.28;mesh(new THREE.BoxGeometry(3,.5,.5),truss,28,0,s*9,g);mesh(new THREE.BoxGeometry(34,.3,.2),mAcc,28,s*3.2,s*24.4,g)});
 /* 窓（居住部に 5 列 × 両側 13） */
 var wins=new THREE.InstancedMesh(new THREE.BoxGeometry(.9,.55,.1),new THREE.MeshBasicMaterial({color:0xffffff,fog:false}),5*26),mm=new M4,cc=new Col,idx=0,ps=new V3,sc=new V3(1,1,1),ax=new V3(1,0,0);
 for(var r=0;r<5;r++)for(var k=0;k<26;k++){var beta=(k<13?0:PI)+(r-2)*.3*(k<13?1:-1),x2=64+(k%13)*1.1;
  ps.set(x2,Math.sin(beta)*7.66,Math.cos(beta)*7.66);mm.compose(ps,new Qn().setFromAxisAngle(ax,-beta),sc);wins.setMatrixAt(idx,mm);cc.set(k%4===0?0xffd58a:0xcfffe6);wins.setColorAt(idx,cc);idx++}
 wins.frustumCulled=false;g.add(wins);
 var pl=K.plume({length:95,radius:4.6,colors:[0xffffff,0x6ff4ff,0x1fd8b8]});pl.group.position.set(-1.2,0,0);g.add(pl.group);
 var nv=[glow(0x2dff9a,5,1,g,28,0,31),glow(0xff4a4a,5,1,g,28,0,-31),glow(0xffffff,5.5,1,g,87.5,0,0),glow(0xffffff,5,1,g,9,8.4,0)];
 g.userData={plume:pl,winMat:wins.material,nav:nv};return g}
var liner=makeLiner();scene.add(liner);

/* ---------- 宇宙港 ---------- */
var gO=new THREE.Group();scene.add(gO);
var stn=new THREE.Group();gO.add(stn);
var ringSpin=new THREE.Group();stn.add(ringSpin);
(function(){
 var c1=document.createElement('canvas'),c2=document.createElement('canvas');c1.width=c2.width=1024;c1.height=c2.height=128;
 var g1=c1.getContext('2d'),g2=c2.getContext('2d'),r=K.mulberry32(5);
 var gr=g1.createLinearGradient(0,0,0,128);gr.addColorStop(0,'#59636b');gr.addColorStop(.5,'#cfd8dc');gr.addColorStop(1,'#59636b');g1.fillStyle=gr;g1.fillRect(0,0,1024,128);
 g2.fillStyle='#000';g2.fillRect(0,0,1024,128);
 g1.strokeStyle='rgba(20,30,36,.55)';g1.lineWidth=2;for(var x=0;x<1024;x+=64){g1.beginPath();g1.moveTo(x,0);g1.lineTo(x,128);g1.stroke()}
 for(var y=0;y<128;y+=16){g1.fillStyle='rgba(20,30,36,.18)';g1.fillRect(0,y,1024,1)}
 [26,38,90,102].forEach(function(yy){g1.fillStyle='#10181d';g1.fillRect(0,yy-3,1024,8);
  for(var x=2;x<1024;x+=8){if(r()<.8){var warm=r()<.55;g2.fillStyle=warm?'rgb(255,208,130)':'rgb(170,255,215)';g2.fillRect(x,yy-2,5,5);g1.fillStyle=warm?'#ffe2a8':'#d8ffe8';g1.fillRect(x,yy-2,5,5)}}});
 var t1=new THREE.CanvasTexture(c1),t2=new THREE.CanvasTexture(c2);t1.encoding=t2.encoding=THREE.sRGBEncoding;t1.wrapS=t2.wrapS=THREE.RepeatWrapping;t1.repeat.set(6,1);t2.repeat.set(6,1);t1.anisotropy=8;
 var tg=new THREE.TorusGeometry(62,5.4,18,mob?72:128);
 var ringM=std({map:t1,emissiveMap:t2,emissive:0xffffff,emissiveIntensity:1.0,metalness:.55,roughness:.42},.9);
 mesh(tg,ringM,0,0,0,ringSpin);
 mesh(new THREE.TorusGeometry(62,.9,8,mob?64:110),mAcc,0,0,0,ringSpin).position.z=0;
 for(var i=0;i<4;i++){var a=i*PI/2+PI/4,sp=mesh(new THREE.CylinderGeometry(1.1,1.1,56,10),mGray,Math.cos(a)*34.5,Math.sin(a)*34.5,0,ringSpin);sp.rotation.z=a-PI/2}
 mesh(new THREE.TorusGeometry(15,1.2,10,32),mHull2,0,0,0,ringSpin);
})();
var hub=mesh(cylZ(6.5,118,28),mHull,0,0,11,stn);mesh(new THREE.CylinderGeometry(2.8,6.5,10,28).rotateX(PI/2),mHull2,0,0,75,stn);mesh(cylZ(2.8,8,16),mDark,0,0,80,stn);mesh(cylZ(8.3,16,28),mGray,0,0,-6,stn);mesh(cylZ(8.6,3,28),mDark,0,0,12,stn);mesh(cylZ(7.4,6,28),mDark,0,0,48,stn);
mesh(new THREE.CylinderGeometry(3,6.5,9,24).rotateX(-PI/2),mHull2,0,0,-49,stn);
var GZ=82;
mesh(cylX(2.8,2.8,80,18),mHull2,0,0,GZ,stn);
[-1,1].forEach(function(s){var px=s*40;mesh(cylX(3.9,3.9,5,24),mGray,px,0,GZ,stn);mesh(new THREE.TorusGeometry(3.9,.5,8,24).rotateY(PI/2),mAcc,s*42.5,0,GZ,stn);
 for(var k=0;k<4;k++){var a=k*PI/2+PI/4,arm=mesh(new THREE.BoxGeometry(6,.7,.9),mDark,s*37.6,Math.sin(a)*3.7,GZ+Math.cos(a)*3.7,stn);arm.rotation.x=-a}
 mesh(new THREE.BoxGeometry(2,12,2.2),mGray,s*34,0,GZ,stn);mesh(new THREE.BoxGeometry(2.4,.5,.5),mAcc,s*36,0,GZ+3,stn)});
var corW=new THREE.InstancedMesh(new THREE.BoxGeometry(1.6,.8,.16),new THREE.MeshBasicMaterial({color:0xffffff,fog:false}),21);
(function(){var m=new M4,c=new Col(0,0,0);for(var i=0;i<21;i++){m.makeTranslation(-30+i*3,.4,GZ+2.82);corW.setMatrixAt(i,m);corW.setColorAt(i,c)}corW.frustumCulled=false;stn.add(corW)})();
var pod=new THREE.Group();mesh(new THREE.BoxGeometry(3.6,1.3,1.6),mHull,0,0,0,pod);mesh(new THREE.BoxGeometry(3.7,.3,1.7),mAcc,0,.5,0,pod);pod.add(glow(0x9dffd8,16,1,pod,0,0,1.2));pod.visible=false;stn.add(pod);
/* 太陽電池パネル（InstancedMesh） */
var panelTex=K.canvasTex(256,256,function(g,w,h){var gr=g.createLinearGradient(0,0,w,h);gr.addColorStop(0,'#0c1c3d');gr.addColorStop(.5,'#16305f');gr.addColorStop(1,'#0b1a38');g.fillStyle=gr;g.fillRect(0,0,w,h);
 g.strokeStyle='rgba(120,170,240,.5)';g.lineWidth=1.4;for(var i=0;i<=8;i++){g.beginPath();g.moveTo(i*w/8,0);g.lineTo(i*w/8,h);g.stroke();g.beginPath();g.moveTo(0,i*h/8);g.lineTo(w,i*h/8);g.stroke()}
 g.strokeStyle='rgba(210,230,255,.8)';g.lineWidth=3;g.strokeRect(2,2,w-4,h-4)});
var NP=12,panels=new THREE.InstancedMesh(new THREE.BoxGeometry(17,.25,22),std({map:panelTex,color:0xffffff,metalness:.65,roughness:.32},1.3),NP);
(function(){var m=new M4,q=new Qn,p=new V3,s=new V3(1,1,1),a=Math.atan2(SUN_O.z,SUN_O.y);q.setFromAxisAngle(new V3(1,0,0),a);
 for(var i=0;i<NP;i++){var side=i<6?-1:1,k=i%6;p.set(side*(26+k*18.5),0,-40);m.compose(p,q,s);panels.setMatrixAt(i,m)}panels.frustumCulled=false;stn.add(panels)})();
[-1,1].forEach(function(s){mesh(cylX(.7,.7,126,8),mGray,s*(8+63),0,-40,stn);mesh(cylX(.35,.35,126,6),mDark,s*71,0,-28.5,stn)});
var strobes=[glow(0x2dff9a,6,1,stn,-44,0,GZ),glow(0x2dff9a,6,1,stn,44,0,GZ),glow(0xff4a4a,6,1,stn,-132,0,-40),glow(0x2dff9a,6,1,stn,132,0,-40),glow(0xffffff,6,1,stn,0,0,84),glow(0xffffff,5,1,stn,0,8.8,-6)];
/* ドローン（作業灯） */
var ND=6,drones=new THREE.InstancedMesh(new THREE.BoxGeometry(1.6,.8,1.2),mHull,ND),droneL=[];
for(var di=0;di<ND;di++)droneL.push(glow(di%2?0xff5a4a:0x6dffd0,5,1,gO));drones.frustumCulled=false;gO.add(drones);
/* 軌道の線（月まで）と「船の光」 */
var NPATH=96,pathLine,doneLine,pathPts=[],pathLen=[],pathTotal=1;
var pathGeo=new THREE.BufferGeometry();pathGeo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(NPATH*3),3));
var doneGeo=new THREE.BufferGeometry();doneGeo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(NPATH*3),3));
pathLine=new THREE.Line(pathGeo,new THREE.LineDashedMaterial({color:0x6dffc8,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,dashSize:150,gapSize:130,fog:false}));
doneLine=new THREE.Line(doneGeo,new THREE.LineBasicMaterial({color:0xb8ffe4,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));
pathLine.frustumCulled=doneLine.frustumCulled=false;pathLine.renderOrder=4;doneLine.renderOrder=4;gO.add(pathLine);gO.add(doneLine);
var beacon=glow(0xd8fff0,10,1,scene),beaconCore=glow(0xffffff,4,1,scene);

/* ---------- 経路・配置（縦横比に依存する部分） ---------- */
var AXIS=new V3,EC_O=new V3(0,-(R+ALT),0),MC=new V3(),P0=new V3(46.5,0,GZ),PC_=new V3(),PM=new V3(),FINAL={p:[0,0,1],g:[0,0,0]},lastAsp=-1,shipFinal=new V3();
function bez(out,u){return K.qbez(out,P0,PC_,PM,u)}
function layout(aspect){
 lastAsp=aspect;
 var w=ss(.55,1.5,aspect);AXIS.set(lerp(.24,.86,w),lerp(.95,.40,w),lerp(-.12,-.30,w)).normalize();
 MC.copy(EC_O).addScaledVector(AXIS,DM);
 var dir=new V3().subVectors(MC,P0).normalize();PM.copy(MC).addScaledVector(dir,-(RM+160));
 var L=PM.distanceTo(P0);PC_.set(P0.x+L*.46,P0.y+L*.02,P0.z-L*.03);
 var tmp=new V3,prev=new V3,acc=0,pa=pathGeo.attributes.position,k;pathPts=[];pathLen=[0];
 for(k=0;k<NPATH;k++){bez(tmp,k/(NPATH-1));pathPts.push(tmp.clone());pa.setXYZ(k,tmp.x,tmp.y,tmp.z);if(k){acc+=tmp.distanceTo(prev);pathLen.push(acc)}prev.copy(tmp)}
 pathTotal=acc;pa.needsUpdate=true;pathLine.computeLineDistances();
 /* 最後のコマ：地球・船・月が 1 枚に収まる位置 */
 K.fitFov(camera,50,aspect);
 shipAt(30,shipFinal,null);
 var minx=Math.min(EC_O.x-R,MC.x-RM,shipFinal.x),maxx=Math.max(EC_O.x+R,MC.x+RM,shipFinal.x),miny=Math.min(EC_O.y-R,MC.y-RM,shipFinal.y),maxy=Math.max(EC_O.y+R*.55,MC.y+RM,shipFinal.y);
 var cx=(minx+maxx)/2,cyy=(miny+maxy)/2,th=Math.tan(camera.fov*PI/360),D=Math.max((maxy-miny)/2/th,(maxx-minx)/2/(th*aspect))*1.16;
 FINAL.g=[cx,cyy,0];FINAL.p=[cx,cyy+D*.04,D];
}
/* 大型船の道のり（尾部の面の位置）：離岸ののち主エンジンで加速。d は P0 からの距離 */
function linerDist(t){var tau=Math.max(0,t-22);return 14*ss(0,3,tau)+85*Math.pow(Math.max(0,tau-2.6),2.4)}
function pathAt(d,out,tan){
 d=clamp(d,0,pathTotal);var i=1;while(i<NPATH-1&&pathLen[i]<d)i++;var a=pathLen[i-1],b=pathLen[i],u=(d-a)/Math.max(1e-6,b-a);
 out.copy(pathPts[i-1]).lerp(pathPts[i],u);if(tan)tan.subVectors(pathPts[i],pathPts[i-1]).normalize();return out}

/* ---------- 船の位置（t の純粋関数） ---------- */
function shipAt(t,out,fwd){ /* 大型船の原点（尾部）。fwd に向きを返す */
 var d=linerDist(t),tg=fwd||new V3;pathAt(d,out,tg);return out}
var GPAX=new V3;
function paxG(t,out){
 if(t<4.3){var q=Math.max(0,t)/4.3,x=X0+900*Math.pow(q,1.65);return out.set(x,cy(x),0)}
 if(t<5){var x2=XE+345*(t-4.3);return out.set(x2,cy(XE)+SL*(x2-XE)+groundY(x2,0),0)}
 var tau=t-5,x3=XE+241.5+345*tau+31.9*tau*tau,y5=cy(XE)+SL*241.5;return out.set(x3,groundY(x3,0)+y5+112*Math.pow(tau/4,2.2),0)}
var PAX_END=new V3(-50.2,0,GZ),PAX_A=new V3(-330,78,300),PAX_C=new V3(-180,12,112);
function paxO(t,out,fwd){
 var q=clamp((t-9)/4.2,0,1),u=1-Math.pow(1-q,2.4);K.qbez(out,PAX_A,PAX_C,PAX_END,u);K.qbezTan(fwd,PAX_A,PAX_C,PAX_END,Math.min(.999,u));fwd.normalize();
 var al=ss(.80,.97,u);fwd.lerp(new V3(1,0,0),al).normalize();return out}

/* ---------- カメラ表 ---------- */
var gp=new V3,gp2=new V3,tmpA=new V3,tmpB=new V3,tmpF=new V3,tmpU=new V3;
function gShip(t){paxG(t,gp);return gp}
function folG(off){return function(t){paxG(t,gp);return [gp.x+off[0],gp.y+off[1],gp.z+off[2]]}}
/* 船の座標系での追従カメラ。ahead=前、side=横（+z 側）、up=上。中心は船の中ほど */
function linerCtr(t,out,fwd){shipAt(t,out,fwd);out.addScaledVector(fwd,40);return out}
function folL(a,b,c){return function(t){var ctr=linerCtr(t,tmpA,tmpF);tmpU.crossVectors(UP,tmpF).normalize();var side=tmpU.z<0?tmpU.negate():tmpU;
  return [ctr.x+tmpF.x*a+side.x*b+UP.x*c,ctr.y+tmpF.y*a+side.y*b+UP.y*c,ctr.z+tmpF.z*a+side.z*b+UP.z*c]}}
function ctrL(t){var ctr=linerCtr(t,tmpB,tmpF);return [ctr.x,ctr.y,ctr.z]}
var BOUNDS=[{id:'A',start:0,dur:5},{id:'B1',start:5,dur:2},{id:'B2',start:7,dur:2},{id:'C',start:9,dur:5},{id:'D',start:14,dur:8},{id:'E',start:22,dur:5},{id:'F',start:27,dur:3}];
function fol2(off,look){return function(t){paxG(t,gp2);return [gp2.x+look[0],gp2.y+look[1],gp2.z+look[2]]}}
var CAMS={
 A:{p0:folG([-30,9,24]),p1:folG([-70,14,44]),g0:fol2(0,[12,1.5,0]),g1:fol2(0,[26,3,0])},
 B1:{p0:folG([-70,14,44]),p1:folG([-38,10,28]),g0:fol2(0,[24,3,0]),g1:fol2(0,[10,1,0])},
 B2:{p0:folG([-38,10,28]),p1:folG([-12,3,80]),g0:fol2(0,[10,1,0]),g1:fol2(0,[22,-24,0])},
 C:{p0:[150,34,400],p1:[-95,26,232],g0:[0,-70,50],g1:[-40,0,GZ]},
 D:{p0:[-95,26,232],p1:[58,22,218],g0:[-40,0,GZ],g1:[40,2,GZ]},
 E:{p0:folL(122,34,14),p1:folL(26,92,10),g0:ctrL,g1:ctrL},
 F:{p0:folL(26,92,10),p1:function(){return FINAL.p},g0:ctrL,g1:function(){return FINAL.g}}
};

/* ---------- 更新 ---------- */
var cc=new Col,mtx=new M4,pq=new Qn,pp=new V3,ps=new V3(1,1,1),fwdV=new V3,fwd2=new V3,ctr=new V3;
var lastWorld=-1;
function update(t,env){
 var T=Math.min(Math.max(t,0),30),inO=T>=9;
 if(bake){if(env.reduced)bake.finish();else bake.step(9);if(bake.done)swapEarth()}
 K.fitFov(camera,50,env.aspect);
 if(Math.abs(env.aspect-lastAsp)>.01)layout(env.aspect);
 gG.visible=!inO;gO.visible=inO;liner.visible=inO;
 /* 地球・太陽・光 */
 var sun=inO?SUN_O:SUN_G;
 sunL.position.copy(sun).multiplyScalar(1000);sunL.color.setHex(inO?0xfff3e2:0xffc890);sunL.intensity=inO?2.9:2.1;
 fillL.position.copy(sun).multiplyScalar(-1000);hemi.intensity=inO?.30:.42;
 if(inO)placeEarth(EC_O.x,EC_O.y,EC_O.z,SUN_O,(window.__ttjSpinO!=null?window.__ttjSpinO:3.6)+T*.0016,T*.010);
 else placeEarth(0,-R,0,SUN_G,(window.__ttjSpinG!=null?window.__ttjSpinG:2.0),T*.010);
 atmo.sprite.visible=atmo2.sprite.visible=true;
 moon.visible=inO;moon.position.copy(MC);moon.rotation.y=2.6;
 /* 地表・霧・空 */
 var fade=1-ss(6.3,8.4,T);cap.visible=fade>.01;capMat.opacity=fade;
 scene.fog.density=inO?0:.0017*(1-ss(5.8,8.0,T));
 var sky=inO?0:1-ss(5.0,7.6,T);dome.material.color.setScalar(sky);dome.visible=sky>.01;
 var starA=inO?1:ss(6.6,8.8,T)*.9;stars1.material.color.setScalar(starA);stars2.material.color.setScalar(starA);stars1.visible=stars2.visible=starA>.01;
 /* 船（旅客船） */
 var pl=pax.userData;
 if(!inO){
  paxG(T,pp);pax.position.copy(pp);var a=paxG(T-.03,tmpA),b=paxG(T+.03,tmpB);fwdV.subVectors(b,a);orient(pax,fwdV,UP);
  pl.sled.visible=T<4.45;pl.winMat.color.setScalar(.8);pl.plume.update(T,ss(4.55,5,T)*.7+ss(5,5.6,T)*.3,1);
  pl.rcs.forEach(function(s){s.material.opacity=0});
 }else{
  paxO(T,pp,fwdV);pax.position.copy(pp);orient(pax,fwdV,UP);pl.sled.visible=false;
  pl.winMat.color.setScalar(.85+.15*ss(14,16,T));pl.plume.update(T,.9*(1-ss(9,9.9,T)),1);
  var rc=T>9.6&&T<13.6?.9*Math.abs(Math.sin(T*9)>.2?1:.3):0;pl.rcs.forEach(function(s,i){s.material.opacity=rc*(.6+.4*Math.sin(T*11+i))});
 }
 pax.visible=true;
 pl.nav[0].material.opacity=.55+.45*Math.sin(T*5);pl.nav[1].material.opacity=.55+.45*Math.sin(T*5+1.6);pl.nav[2].material.opacity=Math.sin(T*7)>.82?1:.08;
 /* レール（世界 G） */
 if(!inO){
  var sx=gp.x,i;paxG(T,gp);sx=gp.x;
  for(i=0;i<NR;i++){var x=X0+i*RSP,d=x-sx,b2=d>=0?Math.exp(-d/70):Math.exp(d/16)*.9;b2=b2*(.15+.85*ss(-.2,1.0,T))+.05+.06*Math.sin(T*3+i*.5);if(T>4.6)b2*=1-ss(4.6,5.3,T)*.8;
   cc.setRGB(.10*b2,.62*b2,.52*b2);glowRings.setColorAt(i,cc)}
  glowRings.instanceColor.needsUpdate=true;
  var first=Math.max(0,Math.floor((sx-X0)/RSP));
  for(i=0;i<railLights.length;i++){var ri=Math.min(NR-1,first+i*1),rx=X0+ri*RSP,dd=rx-sx,bb=dd>=0?Math.exp(-dd/70):Math.exp(dd/16);
   railLights[i].position.set(rx,cy(rx),0);railLights[i].material.opacity=Math.min(1,bb*(i<railLights.length?1:0))*(T<4.8?1:1-ss(4.8,5.6,T))*.8}
  muzzle.material.opacity=.35+.65*K.fadeWin(T,4.2,5.4,.12,.9)*(.8+.2*Math.sin(T*40));
  var fac=gG.userData.fac;fac.userData.beacon.material.opacity=Math.sin(T*4)>0?1:.15;
 }
 /* 世界 O */
 if(inO){
  ringSpin.rotation.z=T*.045;
  /* ストロボ */
  strobes.forEach(function(s,i){s.material.opacity=i<2?(.5+.5*Math.sin(T*4+i)):(Math.sin(T*5+i*1.7)>.7?1:.12)});
  /* 回廊の窓：ポッドの進みに合わせて左から順に点く。ポッドは 15.4→20.6 秒で左端から右端へ */
  var pp1=ss(15.2,20.8,T),podX=lerp(-30,30,pp1);
  for(i=0;i<21;i++){var wx=-30+i*3,on=T>14.2?ss(wx-6,wx+2,podX*1+ (T<15.2?-40:0)):0;var pre=ss(14.4,15.2,T)*.25;var br=Math.max(pre,on*.95);cc.setRGB(br*1.0,br*.95,br*.7);if(i%3===0)cc.setRGB(br*1.0,br*.8,br*.45);else cc.setRGB(br*.82,br*1.0,br*.9);corW.setColorAt(i,cc)}
  corW.instanceColor.needsUpdate=true;
  pod.visible=T>15.1&&T<20.9;pod.position.set(podX,2.6,GZ+3.4);
  /* 大型船 */
  var d=linerDist(T);shipAt(T,pp,fwdV);liner.position.copy(pp);orient(liner,fwdV,UP);
  var lu=liner.userData;lu.winMat.color.setScalar(.25+.75*ss(15.6,21,T));
  var pw=ss(23.8,25.6,T);lu.plume.update(T,pw,1);
  lu.nav[0].material.opacity=.55+.45*Math.sin(T*4);lu.nav[1].material.opacity=.55+.45*Math.sin(T*4+1.6);lu.nav[2].material.opacity=Math.sin(T*6)>.8?1:.1;lu.nav[3].material.opacity=Math.sin(T*6+2)>.8?1:.1;
  /* ドローン */
  for(i=0;i<ND;i++){var ph=i*1.1,rr=22+i*9,w=.35+.05*i,ang=T*w+ph,px=Math.cos(ang)*rr*1.4,py=Math.sin(ang*1.3)*9+(i%2?6:-4),pz=GZ+Math.sin(ang)*rr*.9+8;
   if(i>=4){px=34+Math.cos(T*.5+i)*18;py=Math.sin(T*.7+i)*7;pz=GZ+10+Math.sin(T*.5+i)*14}
   pp.set(px,py,pz);pq.setFromAxisAngle(UP,ang);mtx.compose(pp,pq,ps);drones.setMatrixAt(i,mtx);droneL[i].position.set(px,py+.9,pz);droneL[i].material.opacity=Math.sin(T*3+i*2.1)>-.1?.95:.12}
  drones.instanceMatrix.needsUpdate=true;
  /* 軌道の線：t=24.5 から現れる。通過分は明るい実線 */
  var la=ss(24.5,27,T);pathLine.material.opacity=.42*la;doneLine.material.opacity=.9*la;
  var di=1;while(di<NPATH-1&&pathLen[di]<d)di++;var da=doneGeo.attributes.position,tmp=new V3;
  for(i=0;i<di;i++)da.setXYZ(i,pathPts[i].x,pathPts[i].y,pathPts[i].z);pathAt(d,tmp,null);da.setXYZ(di,tmp.x,tmp.y,tmp.z);da.needsUpdate=true;doneGeo.setDrawRange(0,di+1);
  /* 遠くから見たときの「船の光」（大きさは距離に比例） */
 }
 /* カメラ */
 if(!inO){var th0=Math.atan2(gp.x,gp.y+R+40);camera.up.set(Math.sin(th0),Math.cos(th0),0)}else camera.up.set(0,1,0);
 K.camTable(camera,CAMS,BOUNDS,T);
 if(!inO){var th1=Math.atan2(camera.position.x,camera.position.y+R);domeTilt.setFromAxisAngle(ZAX,-th1)}else domeTilt.identity();
 /* 画面の下の 2D の表示と重ならないよう、縦長では絵を少し上へ */
 if(T>=13.5&&T<22.6){var hh=env.h,sh=Math.round(hh*.11*ss(13.5,15,T)*(1-ss(21.5,22.6,T)));camera.setViewOffset(env.w,hh,0,sh,env.w,hh)}else camera.clearViewOffset();
 var dTar=camera.position.distanceTo(inO?(T<27?tmpB.set(0,0,GZ):ctr.set(FINAL.g[0],FINAL.g[1],FINAL.g[2])):gp);
 camera.near=clamp(T>=27?camera.position.distanceTo(liner.position)*.02:dTar/120,.3,90);camera.far=260000;
 /* 空・星・太陽は、カメラについて動く */
 dome.position.copy(camera.position);dome.quaternion.copy(domeTilt);stars1.position.copy(camera.position);stars2.position.copy(camera.position);
 sunSpr.position.copy(camera.position).addScaledVector(sun,80000);sunHalo.position.copy(sunSpr.position);
 sunSpr.material.opacity=inO?.9:(1-ss(6,8.4,T));sunHalo.material.opacity=inO?.26:.42*(1-ss(6,8.6,T));
 /* 大気（カメラ側の地平の円に合わせる） */
 if(!mob){var dsurf=camera.position.distanceTo(earthG.position)-R,dop=.42*(1-ss(700,2600,dsurf));detail.visible=dop>.01;detail.material.opacity=dop}
 atmo.update(camera.position,sun,.10);atmo2.update(camera.position,sun,.16);
 var aF=inO?1:ss(5.5,8,T);atmo.sprite.material.opacity=aF;atmo2.sprite.material.opacity=.8*aF;
 /* 遠景の「船の光」 */
 if(inO&&T>=22){var cp=camera.position,dist=cp.distanceTo(liner.position);var bs=ss(260,3200,dist)*dist*.034;beacon.visible=bs>.5;beacon.position.copy(liner.position).addScaledVector(fwdV,40);beacon.scale.set(bs,bs,1);beaconCore.visible=beacon.visible;beaconCore.position.copy(beacon.position);beaconCore.scale.set(bs*.38,bs*.38,1)}
 else{beacon.visible=false;beaconCore.visible=false}
}
layout(16/9);
return {scene:scene,camera:camera,update:update,finish:function(){if(bake){bake.finish();swapEarth()}},dispose:function(){}};
}
})();
