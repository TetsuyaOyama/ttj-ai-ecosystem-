/* scene-mercury.js — 演出 03「水星解体」（約 40 秒）。お手本（ダイソンスウォーム建造 CG）の S01〜S05 を土台に、§13-4 の段階で作り直した。
 時刻 t の純粋関数。段階：接近 0–6／採掘と選鉱 6–15／荷にする 15–22／電磁射出 22–31／弧を描く荷 31–36／自己複製 36–40。
 光と地面：水星の日射は強く、太陽は低く、硬い光・長い影・黒い空。地面は法線マップつきの肌理（演出 02 と同じ作り方）で、機械の影は平面射影（ステンシル）で落とす。
 真空の描写：炎・煙・漂う砂ぼこりは描かない。蹴り上げた粒は放物線で落ちる。コイルの通電の光は【可視化】。
 地表では金属まで精錬しない。砕いて選り分けた岩を、同じ大きさの塊（荷）に固めて、電磁レールで撃ち出す（精錬は軌道の工場の太陽炉。演出 04）。 */
(function(){
'use strict';
var T3=window.TTJ3D;if(!T3||!T3.dyson)return;
var D=T3.dyson;
T3.register('mercury-dismantle',{build:build});

var DEFS=[{id:'S01',dur:3},{id:'S02',dur:3},{id:'S03',dur:9},{id:'S04',dur:7},{id:'S05',dur:9},{id:'S06',dur:5},{id:'S07',dur:4}];
var CAMS={
 S01:{p0:[655,18,140],p1:[722,16,112],g0:[712,-1,74],g1:[790,0,40],w:[70,80]},
 S02:{p0:[918,12,44],p1:[992,13,-2],g0:[968,6,-22],g1:[1036,10,-40],w:[75,75]},
 S03:{p0:[-1066,9,100],p1:[-964,10,8],g0:[-1020,3,44],g1:[-956,-1,-36],w:[70,80]},
 S04:{p0:[-906,8,22],p1:[-868,7,58],g0:[-905,3,0],g1:[-852,4.5,22],w:[44,50]},
 S05:{p0:[-846,5,-6],p1:[-824,6.5,-30],g0:[-760,7,-170],g1:[-660,9,-340],w:[60,60]},
 S06:{p0:[1090,30,40],p1:[1070,40,55],g0:[1112,52,-72],g1:[1112,52,-72],w:[110,120]},
 S07:{p0:[-902,9,86],p1:[-716,86,168],g0:[-858,6,34],g1:[-846,0,8],w:[80,200]}
};
var KW_SPD=2.2,MD_T=3.4,ROCK_RATE=2100,SHOT_RATE=52;   /* 掘り出し（t／秒）と、射出した荷の数（個／秒）。画面の表示用の想定 */

function build(K){
var V3=THREE.Vector3,mob=!!K.mobile,L=D.lib(K),M=L.mat,ss=K.sstep,clamp=K.clamp,qbez=K.qbez,qbezTan=K.qbezTan,easeInOut=K.easeInOut,easeOut=K.easeOut;
var B=D.bounds(DEFS),b3=B.get('S03'),b4=B.get('S04'),b5=B.get('S05'),b6=B.get('S06'),b7=B.get('S07');
var scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(55,16/9,.1,12000);
scene.background=new THREE.Color(0x000000);scene.environment=L.env;
var stars=D.stars(K,scene,mob),skySun=D.skySun(K,scene,mob);
var glow=K.glowSprite;
var S=new V3(.62,.17,-.76).normalize();   /* 地表の太陽の向き（地面から太陽へ）。低い太陽 */
var anchors={};

/* ===== A：水星へ向かう輸送船団（S01・S02）と、荷の弧（S06）。同じ水星の球 ===== */
var fleet=new THREE.Group();scene.add(fleet);
var SUNF=new V3(.93,.1,.2).normalize();    /* 遠景での太陽の向き：右手奥。水星は半分ほど照らされ、昼夜の境が見える */
var fleetSun=new THREE.DirectionalLight(0xfff2dc,2.7);fleetSun.position.copy(SUNF).multiplyScalar(1000);fleet.add(fleetSun);
fleet.add(new THREE.HemisphereLight(0x303a52,0x07080c,.16));
var MERC=new V3(1096,16,-78),MR=30;
var mercBig=new THREE.Mesh(new THREE.SphereGeometry(MR,mob?40:64,mob?28:44),new THREE.MeshStandardMaterial({map:L.mercuryTex,roughness:.96,metalness:.02,envMapIntensity:.05}));
mercBig.position.copy(MERC);fleet.add(mercBig);
var station=new THREE.Group();station.position.set(1036,10,-40);fleet.add(station);
(function(){
 station.add(new THREE.Mesh(new THREE.TorusGeometry(6,.5,10,40),M.gold));
 station.add(new THREE.Mesh(new THREE.SphereGeometry(1.3,16,12),M.dark));
 for(var i=0;i<4;i++){var sp=new THREE.Mesh(new THREE.BoxGeometry(11.4,.35,.35),M.dark);sp.rotation.z=i*Math.PI/4;station.add(sp)}
 [[7.5,0,0],[-7.5,0,0],[0,7.5,0],[0,-7.5,0]].forEach(function(p){var c=new THREE.Mesh(new THREE.BoxGeometry(1.8,1.3,1.5),M.hull);c.position.set(p[0],p[1],p[2]);station.add(c)});
 var bc=glow(0x66ccff,1.6,.85);bc.position.set(0,2.2,0);station.add(bc);station.userData.beacon=bc;
})();
var factoryDot=glow(0xffe6b0,14,0);fleet.add(factoryDot);   /* 弧の先の、小さな工場の光（次の演出への橋） */
var FA=new V3(700,-2,80),FC=new V3(880,12,26),FB=new V3(1014,10,-30),ships=[];
[{s:1.3,off:[0,0,0],lag:0},{s:1.0,off:[-15,3.5,11],lag:.016},{s:1.05,off:[-17,-3,-12],lag:.018},{s:.9,off:[-31,6,20],lag:.034},{s:.95,off:[-34,-6,-21],lag:.037},{s:.85,off:[-49,1,28],lag:.052},{s:.8,off:[-53,3,-30],lag:.057}]
 .slice(0,mob?5:7).forEach(function(d,i){var sh=D.makeShip(K,L,d.s);fleet.add(sh);ships.push({g:sh,off:new V3(d.off[0],d.off[1],d.off[2]),lag:d.lag,ph:i*1.37})});
var b1=B.get('S01'),b2=B.get('S02');
function fleetU(t){if(t<b1.end)return .42*easeInOut((t-b1.start)/b1.dur);if(t<b2.end)return .42+.58*easeOut((t-b2.start)/b2.dur);return 1}
var _fp=new V3,_ft=new V3,_fl=new V3;
function updateFleet(t,si){
 var U=fleetU(t),i,sv=si<=1;
 for(i=0;i<ships.length;i++){var sh=ships[i],uu=clamp(U-sh.lag,0,1);sh.g.visible=sv;if(!sv)continue;
  qbez(_fp,FA,FC,FB,uu);qbezTan(_ft,FA,FC,FB,uu);_fp.add(sh.off);_fp.y+=Math.sin(t*.5+sh.ph)*.3;
  sh.g.position.copy(_fp);_fl.copy(_fp).add(_ft);sh.g.lookAt(_fl);
  sh.g.userData.glow.material.opacity=.55+.3*Math.sin(t*1.3+sh.ph)}
 mercBig.rotation.y=t*.004;station.rotation.z=t*.05;station.userData.beacon.material.opacity=.4+.6*Math.max(0,Math.sin(t*2.2));
}
/* 荷の弧：水星の縁から立ち上がり、頂点でいちばん遅くなる（頂点の工場の光へ）。細い弧と、等間隔の荷 */
var ARC_A=new V3(MERC.x+24.7,MERC.y+16.8,MERC.z+6.7),ARC_C=new V3(MERC.x+84,MERC.y+64,MERC.z+4),ARC_B=new V3(MERC.x+58,MERC.y+70,MERC.z-6);
var arcN=mob?46:84,arcSlugs=new THREE.InstancedMesh(new THREE.BoxGeometry(1.5,1.5,2),new THREE.MeshBasicMaterial({color:0xfff0c8}),arcN),arcTrail;
arcSlugs.frustumCulled=false;fleet.add(arcSlugs);
var mini=station.clone();mini.scale.setScalar(.22);mini.position.copy(ARC_B);fleet.add(mini);factoryDot.position.copy(ARC_B);
(function(){
 var pts=[],i,v=new V3;for(i=0;i<=60;i++){qbez(v,ARC_A,ARC_C,ARC_B,i/60);pts.push(v.x,v.y,v.z)}
 var g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));
 arcTrail=new THREE.Line(g,new THREE.LineBasicMaterial({color:0x9fd0ff,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));arcTrail.frustumCulled=false;fleet.add(arcTrail);
})();
var _am=new THREE.Matrix4,_av=new V3,_aq=new THREE.Quaternion,_as=new V3;
function updateArc(t){
 var on=t>=b6.start-.2,fade=ss((t-b6.start)/.8);
 arcSlugs.visible=on;arcTrail.visible=on;factoryDot.visible=on;mini.visible=on;station.visible=!on;if(!on)return;mini.rotation.z=t*.12;
 var rate=.18,sc=mob?1.5:1.1;
 for(var i=0;i<arcN;i++){
  var u=(t*rate+i/arcN)%1,w=1-(1-u)*(1-u),born=ss((t-b6.start-i*.02)/.5);
  qbez(_av,ARC_A,ARC_C,ARC_B,w);_aq.identity();var s=(1.2+1.2*u)*born*(1-ss((u-.93)/.07))*sc;_as.set(s,s,s);_am.compose(_av,_aq,_as);arcSlugs.setMatrixAt(i,_am)}
 arcSlugs.instanceMatrix.needsUpdate=true;
 arcTrail.material.opacity=.55*fade;
 factoryDot.material.opacity=.95*ss((t-b6.start-1.5)/1.5);var fs=14+4*Math.sin(t*2.4);factoryDot.scale.set(fs,fs,1);
}
anchors.arc=new V3().copy(ARC_A).lerp(ARC_C,.5).lerp(ARC_B,.2);anchors.factorydot=ARC_B;

/* ===== B：水星の地表（S03〜S07）。y=0 が地面 ===== */
var surf=new THREE.Group();scene.add(surf);
var sunL=new THREE.DirectionalLight(0xfff1de,2.9);sunL.position.copy(S).multiplyScalar(1000);surf.add(sunL);
var fillL=new THREE.DirectionalLight(0x8190b0,.16);fillL.position.set(-.5*S.x,.5,-.5*S.z).multiplyScalar(1000);surf.add(fillL);
surf.add(new THREE.HemisphereLight(0x3a4358,0x1e1a16,.2));
var plantLight=new THREE.PointLight(0xff9a50,0,60,2);plantLight.position.set(-860,10,40);surf.add(plantLight);
var gnd=D.ground(K,surf,mob,-900,0,3600);
var sh=D.shadows(surf,S);
var rnd5=K.mulberry32(555);
(function(){ /* 散らばった岩 */
 var N=mob?36:70,rocks=new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1,0),M.rock,N),d=new THREE.Object3D(),i;
 for(i=0;i<N;i++){var a=rnd5()*Math.PI*2,rad=40+Math.pow(rnd5(),1.4)*300;d.position.set(-900+Math.cos(a)*rad,.2,Math.sin(a)*rad*.8);var s=.4+rnd5()*1.9;d.scale.set(s,s*(.6+rnd5()*.5),s);d.rotation.set(rnd5()*3,rnd5()*3,rnd5()*3);d.updateMatrix();rocks.setMatrixAt(i,d.matrix)}
 surf.add(rocks);sh.cast(rocks);
})();
/* 掘削ピット：段々に下がる縁（地面は y=0 の一枚なので、黒い底と、段の縁取りを重ねる） */
var PIT=new V3(-952,0,-38);
(function(){
 var mats=[0x4a463e,0x302d27,0x1d1b17,0x0e0d0b].map(function(c){return new THREE.MeshStandardMaterial({color:c,roughness:.94,metalness:.05,envMapIntensity:.1})});
 var W=4.5,i;
 var floor=new THREE.Mesh(new THREE.BoxGeometry(54,.4,54),new THREE.MeshStandardMaterial({color:0x050504,roughness:1,metalness:0}));floor.position.set(PIT.x,.1,PIT.z);surf.add(floor);
 for(i=0;i<4;i++){
  var a=27-i*W,yTop=.3;
  [-(a-W/2),a-W/2].forEach(function(o){var m=new THREE.Mesh(new THREE.BoxGeometry(a*2,.3,W),mats[i]);m.position.set(PIT.x,.15,PIT.z+o);surf.add(m)});
  [-(a-W/2),a-W/2].forEach(function(o){var m=new THREE.Mesh(new THREE.BoxGeometry(W,.3,(a-W)*2),mats[i]);m.position.set(PIT.x+o,.15,PIT.z);surf.add(m)});
  /* 段の縁：太陽側（+x と −z）の壁の影は内側へ長く伸び、反対側（−x と +z）の壁は光を受けて細く明るい */
  var shM=new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.62,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),
   liM=new THREE.MeshBasicMaterial({color:0xb9ab90,transparent:true,opacity:.55,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
  function strip(mat,w,d,x,z){var m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),mat);m.rotation.x=-Math.PI/2;m.position.set(PIT.x+x,.34,PIT.z+z);m.userData.noShadow=true;surf.add(m)}
  strip(shM,W*.95,a*2-W*2,a-W-W*.45,0);strip(shM,a*2-W*2,W*.95,0,-(a-W-W*.45));
  strip(liM,.55,a*2-W*2,-(a-W)+.3,0);strip(liM,a*2-W*2,.55,0,a-W-.3);
 }
})();
/* 掘削機：履帯・旋回部・2 節の腕・バケット */
var exc=[],excRoot=new THREE.Group();surf.add(excRoot);
function makeExcavator(px,pz,face,ph){
 var g=new THREE.Group();g.position.set(px,.4,pz);g.rotation.y=face;g.scale.setScalar(1.5);
 [-.78,.78].forEach(function(z){var tr=new THREE.Mesh(new THREE.BoxGeometry(2.7,.55,.72),M.dark);tr.position.set(0,.28,z);g.add(tr)});
 var base=new THREE.Mesh(new THREE.BoxGeometry(2.3,.5,1.9),M.hull);base.position.y=.8;g.add(base);
 var turret=new THREE.Group();turret.position.y=1.05;g.add(turret);
 var body=new THREE.Mesh(new THREE.BoxGeometry(2.1,.95,1.7),M.hull);body.position.y=.5;turret.add(body);
 var cab=new THREE.Mesh(new THREE.BoxGeometry(.85,.8,.85),M.gold);cab.position.set(.45,.55,-.42);turret.add(cab);
 var stripe=new THREE.Mesh(new THREE.BoxGeometry(2.12,.12,1.72),new THREE.MeshBasicMaterial({color:0x00ff85}));stripe.position.y=.2;turret.add(stripe);   /* 機械の差し色：緑 */
 var boomP=new THREE.Group();boomP.position.set(1,.75,.35);turret.add(boomP);
 var boom=new THREE.Mesh(new THREE.BoxGeometry(2.7,.34,.28),M.gold);boom.position.x=1.35;boomP.add(boom);
 var stickP=new THREE.Group();stickP.position.set(2.7,0,0);boomP.add(stickP);
 var stick=new THREE.Mesh(new THREE.BoxGeometry(2,.24,.22),M.gold);stick.position.x=1;stickP.add(stick);
 var bucket=new THREE.Mesh(new THREE.BoxGeometry(.75,.55,.7),M.dark);bucket.position.set(2.05,-.2,0);stickP.add(bucket);
 excRoot.add(g);sh.tree(g,true);exc.push({g:g,turret:turret,boom:boomP,stick:stickP,ph:ph});
}
[[-928,-22,2.55,0],[-934,-56,1.15,1.4],[-976,-18,-2.2,2.8],[-972,-60,-.9,4.1],[-918,-44,1.8,5.3],[-986,-40,-1.55,2.2]].slice(0,mob?4:6).forEach(function(a){makeExcavator(a[0],a[1],a[2],a[3])});
/* 蹴り上げた粒：放物線を描いて落ちる（空気が無いので、舞い上がらず、漂わない）。各掘削機のバケットから */
var grainN=mob?24:48,grains=new THREE.InstancedMesh(new THREE.DodecahedronGeometry(.16,0),M.rock,grainN),grainP=[];
grains.frustumCulled=false;surf.add(grains);
(function(){var r=K.mulberry32(909);for(var i=0;i<grainN;i++)grainP.push({e:i%exc.length,ph:r(),vx:(r()-.5)*5,vz:(r()-.5)*5,vy:3+r()*4,per:2.4+r()*1.3,sz:.6+r()*1.1})})();
var _gm=new THREE.Matrix4,_gq=new THREE.Quaternion,_gs=new V3,_gp=new V3,_ge=new THREE.Euler,G0=4.2;
function updateGrains(t){
 var ts=t*KW_SPD*.55;
 for(var i=0;i<grainN;i++){
  var p=grainP[i],e=exc[p.e],c=(ts/p.per+p.ph)%1,tau=c*p.per,y=e.g.position.y+2.6+p.vy*tau-.5*G0*tau*tau;
  if(y<.12){_gs.set(.0001,.0001,.0001);_gp.set(0,-9,0)}   /* 着地して止まる（見えなくする） */
  else{var gx=e.g.position.x+Math.cos(e.g.rotation.y)*3.2,gz=e.g.position.z-Math.sin(e.g.rotation.y)*3.2;_gp.set(gx+p.vx*tau,y,gz+p.vz*tau);_gs.set(p.sz,p.sz,p.sz)}
  _ge.set(tau*3,tau*2,0);_gq.setFromEuler(_ge);_gm.compose(_gp,_gq,_gs);grains.setMatrixAt(i,_gm)}
 grains.instanceMatrix.needsUpdate=true;
}
/* 太陽電池の畑（電源）：太陽のほうへ傾けた板の列。昼夜の境の近くを採掘場に選んだので、ここで電気を取る */
var SOLAR=new V3(-1032,0,56);
(function(){
 var R=mob?3:4,C=mob?5:7,N=R*C,pm=new THREE.MeshStandardMaterial({color:0x14213d,metalness:.7,roughness:.32,envMapIntensity:.9,emissive:0x0a1020,emissiveIntensity:.5}),
  panels=new THREE.InstancedMesh(new THREE.BoxGeometry(5.2,.14,3.1),pm,N),posts=new THREE.InstancedMesh(new THREE.BoxGeometry(.28,1,.28),M.dark,N),
  n=new V3(S.x*.6,1,S.z*.6).normalize(),q=new THREE.Quaternion().setFromUnitVectors(new V3(0,1,0),n),d=new THREE.Object3D(),k=0;
 for(var r=0;r<R;r++)for(var c=0;c<C;c++){
  var x=SOLAR.x+(c-(C-1)/2)*6.2,z=SOLAR.z+(r-(R-1)/2)*8;
  d.position.set(x,1.9,z);d.quaternion.copy(q);d.scale.set(1,1,1);d.updateMatrix();panels.setMatrixAt(k,d.matrix);
  d.position.set(x,.9,z);d.quaternion.identity();d.scale.set(1,1.8,1);d.updateMatrix();posts.setMatrixAt(k,d.matrix);k++}
 surf.add(panels);surf.add(posts);sh.cast(panels);sh.cast(posts);
 var hub=new THREE.Mesh(new THREE.BoxGeometry(2.6,1.8,2),M.hull);hub.position.set(SOLAR.x+(C/2)*6.2+3,.9,SOLAR.z);surf.add(hub);sh.cast(hub);
 var led=new THREE.Mesh(new THREE.BoxGeometry(.5,.18,.1),new THREE.MeshBasicMaterial({color:0x00ff85}));led.position.set(hub.position.x,1.3,hub.position.z+1.02);surf.add(led);
 var cg=new THREE.BufferGeometry();cg.setAttribute('position',new THREE.Float32BufferAttribute([hub.position.x,.5,hub.position.z,-960,.5,-4,-940,.5,-14],3));
 surf.add(new THREE.Line(cg,new THREE.LineBasicMaterial({color:0x15171a})));
 anchors.solar=new V3(SOLAR.x,3,SOLAR.z);
})();
/* 砕いて選り分ける設備：受け口、粉砕機、傾けた回転ふるい。ふるいを通らない大きな岩は脇に積む */
var CRUSH=new V3(-916,0,-4),sieve;
(function(){
 var g=new THREE.Group();g.position.copy(CRUSH);surf.add(g);
 function bx(w,h,d,mat,x,y,z){var m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);g.add(m);return m}
 bx(5.4,3.4,4.4,M.hull,0,1.9,0);bx(6.2,.5,5.2,M.dark,0,.25,0);
 var hop=new THREE.Mesh(new THREE.CylinderGeometry(3.1,1.6,2.2,4),M.dark);hop.rotation.y=Math.PI/4;hop.position.set(-.4,4.9,0);g.add(hop);
 bx(5.5,.16,.16,new THREE.MeshBasicMaterial({color:0x00ff85}),0,3.55,2.26);
 sieve=new THREE.Mesh(new THREE.CylinderGeometry(1.15,1.15,5.2,8),M.dark);sieve.rotation.z=Math.PI/2+.2;sieve.position.set(5.2,2.1,1.6);g.add(sieve);
 var band=new THREE.Mesh(new THREE.CylinderGeometry(1.18,1.18,.22,8),new THREE.MeshBasicMaterial({color:0x00ff85}));band.position.set(4.4,2.0,1.6);band.rotation.z=Math.PI/2+.2;g.add(band);sieve.userData.band=band;
 [[4,0,2],[7.2,0,0],[7.8,0,2]].forEach(function(p,i){var h=new THREE.Mesh(new THREE.DodecahedronGeometry(.7+i*.2,0),M.rock);h.position.set(p[0]+.6,.55,p[2]-2.4);g.add(h)});
 [[-2.4,-2],[2.4,-2],[-2.4,2],[2.4,2]].forEach(function(p){bx(.3,2.4,.3,M.dark,p[0],1.3,p[1])});
 sh.tree(g);anchors.crusher=new V3(CRUSH.x+2,5,CRUSH.z);
})();
/* 照明塔（作業灯。日なたでも灯る小さな光） */
[[-930,8],[-880,-18],[-972,6]].forEach(function(p){
 var pole=new THREE.Mesh(new THREE.CylinderGeometry(.14,.18,7.5,8),M.dark);pole.position.set(p[0],3.75,p[1]);surf.add(pole);sh.cast(pole);
 var head=glow(0xffe2b0,1.8,.6);head.position.set(p[0],7.6,p[1]);surf.add(head)});
anchors.pit=new V3(PIT.x,3,PIT.z);
/* 荷にする設備：塔 3 本（橙に光るすき間＝炉）と、プレス・成形の列。同じ大きさの塊が出てくる。4 本目の塔は、自己複製の最初の 1 つ */
var plantGlow=[],plantDrones=[],PLANT=new V3(-856,0,30),plantRotY=-.45,tower4=null;
(function(){
 var plant=new THREE.Group();plant.position.copy(PLANT);plant.rotation.y=plantRotY;surf.add(plant);
 function pbox(w,h,d,mat,x,y,z){var m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);plant.add(m);return m}
 pbox(30,.6,18,new THREE.MeshStandardMaterial({color:0x2a2d32,metalness:.5,roughness:.65,envMapIntensity:.3}),0,.3,0);
 var towerMat=new THREE.MeshStandardMaterial({color:0x7a7064,metalness:.55,roughness:.55,envMapIntensity:.4});
 [-9,0,9].forEach(function(x){
  pbox(5.6,8.2,5.6,towerMat,x,4.7,0);pbox(6.2,.5,6.2,M.dark,x,9,0);
  var gm=new THREE.MeshStandardMaterial({color:0x1a0d02,emissive:0xff6a1a,emissiveIntensity:1.2,roughness:.6});plantGlow.push(gm);
  [2.2,4.2,6.2].forEach(function(y){pbox(3.6,.45,.1,gm,x,y,2.83)});
  var ch=new THREE.Mesh(new THREE.CylinderGeometry(.55,.75,5.5,10),M.dark);ch.position.set(x+1.6,11.4,-1.6);plant.add(ch)});
 var pipe=new THREE.Mesh(new THREE.CylinderGeometry(.32,.32,19,8),M.dark);pipe.rotation.z=Math.PI/2;pipe.position.set(0,7.6,-2.4);plant.add(pipe);
 [-9,0,9].forEach(function(x){pbox(5,1.6,3.2,M.hull,x,1.4,6.2);pbox(5.05,.14,3.25,new THREE.MeshBasicMaterial({color:0x00ff85}),x,2.25,6.2)});
 var fx=17;
 [[-2.6,-2.6],[2.6,-2.6],[-2.6,2.6],[2.6,2.6]].forEach(function(p){pbox(.4,8.2,.4,M.dark,fx+p[0],4.7,p[1])});
 pbox(5.8,.4,.4,M.dark,fx,8.8,-2.6);pbox(5.8,.4,.4,M.dark,fx,8.8,2.6);pbox(.4,.4,5.8,M.dark,fx-2.6,8.8,0);pbox(.4,.4,5.8,M.dark,fx+2.6,8.8,0);pbox(5.8,.35,5.8,M.hull,fx,4.4,0);
 var sk=new THREE.Group();sk.position.set(fx,0,0);plant.add(sk);
 var sgm=new THREE.MeshStandardMaterial({color:0x1a0d02,emissive:0xff6a1a,emissiveIntensity:1.2,roughness:.6});plantGlow.push(sgm);
 var wall=new THREE.Mesh(new THREE.BoxGeometry(5.6,8.2,5.6),towerMat);wall.position.y=4.7;sk.add(wall);
 [2.2,4.2,6.2].forEach(function(y){var s=new THREE.Mesh(new THREE.BoxGeometry(3.6,.45,.1),sgm);s.position.set(0,y,2.83);sk.add(s)});
 tower4=sk;sk.visible=false;
 for(var di=0;di<2;di++){var dl=glow(0xffd9a0,.9,.8);plant.add(dl);plantDrones.push({s:dl,cx:fx,cy:9.6+di*.8,cz:0,r:4.6+di*.7,w:di?-.5:.42,ph:di*2.4})}
 plant.updateMatrixWorld(true);sh.tree(plant,false);
 anchors.plant=plant.localToWorld(new V3(0,12,0));anchors.press=plant.localToWorld(new V3(0,3,6.2));
})();
/* 岩のコンベア（ふるい → 塔） */
var convRocks=[],CA=new V3(-912,1.1,-2),CB=new V3(-866,1.3,22);
(function(){
 var dir=CB.clone().sub(CA),len=dir.length();
 var belt=new THREE.Mesh(new THREE.BoxGeometry(len,.25,1.3),new THREE.MeshStandardMaterial({color:0x2c2f33,metalness:.6,roughness:.6,envMapIntensity:.3}));
 belt.position.copy(CA).lerp(CB,.5);belt.position.y-=.35;belt.lookAt(CB.x,belt.position.y,CB.z);belt.rotateY(Math.PI/2);surf.add(belt);
 for(var i=0;i<7;i++){var s=i/7,leg=new THREE.Mesh(new THREE.BoxGeometry(.25,1,1.1),M.dark);leg.position.set(CA.x+dir.x*s,.5,CA.z+dir.z*s);surf.add(leg)}
 var rm=new THREE.MeshStandardMaterial({color:0x77726a,roughness:.9,metalness:.1});
 for(var j=0;j<12;j++){var rock=new THREE.Mesh(new THREE.BoxGeometry(.95,.5,.7),rm);surf.add(rock);convRocks.push(rock)}
})();
/* 荷のベルト（塔の出口 → レールの始まり）：同じ大きさの塊が等間隔で流れ、レールの手前に積まれる */
var RA=new V3(-826,1.2,-40),RDIR=new V3(.5,0,-.866).normalize(),RLEN=mob?380:520,RB=new V3();
function railPos(s,out){return out.copy(RA).addScaledVector(RDIR,s).setY(RA.y+s*.03)}
railPos(RLEN,RB);
var slugBelt=[],slugPile=[],SB0=new V3(-838,1.0,12),SB1=new V3(-832,1.0,-30);
var slugMat=new THREE.MeshStandardMaterial({color:0x6a665d,metalness:.55,roughness:.5,envMapIntensity:.6});
(function(){
 var dir=SB1.clone().sub(SB0),len=dir.length(),belt=new THREE.Mesh(new THREE.BoxGeometry(1.5,.22,len),new THREE.MeshStandardMaterial({color:0x2c2f33,metalness:.6,roughness:.6,envMapIntensity:.3}));
 belt.position.copy(SB0).lerp(SB1,.5);belt.position.y-=.3;belt.lookAt(SB1.x,belt.position.y,SB1.z);surf.add(belt);sh.cast(belt);
 for(var i=0;i<8;i++){var m=new THREE.Mesh(new THREE.BoxGeometry(1.1,1.1,1.5),slugMat);surf.add(m);slugBelt.push(m);sh.cast(m,true)}
 for(var k=0;k<12;k++){var p=new THREE.Mesh(new THREE.BoxGeometry(1.1,1.1,1.5),slugMat);p.position.set(SB1.x-4-(k%4)*1.3,.55+Math.floor(k/4)*1.12,-26-Math.floor(k/4)*0);p.position.z=-24-(k%4)*1.7;p.visible=false;surf.add(p);slugPile.push(p);sh.cast(p,true)}
 anchors.pellets=new V3(SB1.x-4,3,-26);
})();
function updateSlugs(t){
 var ts=t*KW_SPD,i,on=t>=b4.start-1;
 for(i=0;i<slugBelt.length;i++){var u=(ts*.05+i/slugBelt.length)%1,m=slugBelt[i];m.visible=on;m.position.lerpVectors(SB0,SB1,u);m.position.y=1.15;m.lookAt(SB1.x,1.15,SB1.z)}
 var n=Math.floor(clamp((t-b4.start-2)*1.2,0,slugPile.length));for(i=0;i<slugPile.length;i++)slugPile[i].visible=i<n;
}
/* 電磁レール：2 本のレールと支柱、コイルの列。コイルの通電の光（【可視化】）が、荷のそりの後を追って走る。火花・炎は出さない */
var coilN=mob?36:64,coilDark,coilGlow,sleds=[],slugGl=[],MD_LEN=RLEN;
(function(){
 var q=new THREE.Quaternion(),rd=new V3(RDIR.x,.03,RDIR.z).normalize(),d=new THREE.Object3D(),i;
 d.position.set(0,0,0);d.lookAt(rd);q.copy(d.quaternion);
 var rl=new THREE.Mesh(new THREE.BoxGeometry(.3,.3,MD_LEN),M.gold),mid=railPos(MD_LEN/2,new V3);
 var side=new V3(-rd.z,0,rd.x).normalize();
 [-.6,.6].forEach(function(off){var r=rl.clone();r.position.copy(mid).addScaledVector(side,off);r.quaternion.copy(q);surf.add(r);sh.cast(r)});
 var bed=new THREE.Mesh(new THREE.BoxGeometry(1.8,.3,MD_LEN),M.dark);bed.position.copy(mid);bed.position.y-=.35;bed.quaternion.copy(q);surf.add(bed);
 var NP=Math.floor(MD_LEN/14),posts=new THREE.InstancedMesh(new THREE.BoxGeometry(.5,1,.5),M.dark,NP),v=new V3;
 for(i=0;i<NP;i++){railPos(8+i*14,v);d.position.set(v.x,(v.y-.4)/2,v.z);d.quaternion.identity();d.scale.set(1,Math.max(.1,v.y-.4),1);d.updateMatrix();posts.setMatrixAt(i,d.matrix)}
 surf.add(posts);sh.cast(posts);
 coilDark=new THREE.InstancedMesh(new THREE.TorusGeometry(1.25,.16,6,14),new THREE.MeshStandardMaterial({color:0x3b4249,metalness:.7,roughness:.45,envMapIntensity:.7}),coilN);
 coilGlow=new THREE.InstancedMesh(new THREE.TorusGeometry(1.3,.2,6,14),new THREE.MeshBasicMaterial({color:0x7fd8ff,transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false}),coilN);
 coilDark.frustumCulled=false;coilGlow.frustumCulled=false;
 var sp=Math.min(14,MD_LEN*.7/coilN);d.scale.set(1,1,1);
 for(i=0;i<coilN;i++){railPos(10+i*sp,v);d.position.set(v.x,v.y+.3,v.z);d.quaternion.copy(q);d.updateMatrix();coilDark.setMatrixAt(i,d.matrix)}
 coilDark.userData.sp=sp;coilDark.userData.q=q.clone();
 surf.add(coilDark);surf.add(coilGlow);sh.cast(coilDark);
 for(var k=0;k<3;k++){
  var sg=new THREE.Group();sg.add(new THREE.Mesh(new THREE.BoxGeometry(1.7,.4,1.4),M.dark));
  var pl=new THREE.Mesh(new THREE.BoxGeometry(1.1,1.1,1.5),slugMat);pl.position.y=.75;sg.add(pl);surf.add(sg);sleds.push({g:sg,off:k/3});
  var gl=glow(0xcfe6ff,2,0);surf.add(gl);slugGl.push(gl)}
 anchors.rail=railPos(60,new V3).add(new V3(0,3.5,0));anchors.coil=railPos(10+sp*9,new V3).add(new V3(0,2.8,0));
})();
var STN=new V3().copy(RB).add(new V3(RDIR.x*500,380,RDIR.z*500));
var _mv=new V3,_mc=new V3,_cd=new V3,_cm=new THREE.Matrix4,_cs=new V3,_cp=new V3;
var flashGlow=glow(0xcfe6ff,4,0);surf.add(flashGlow);
function updateMassDriver(t,camPos){
 var sp=coilDark.userData.sp,heads=[],flash=0,k,i;
 for(k=0;k<sleds.length;k++){
  var sd=sleds[k],u=((t/MD_T+sd.off)%1),gl=slugGl[k];
  if(u<.55){var s=u/.55,sPos=s*s*MD_LEN;railPos(sPos,_mv);sd.g.position.copy(_mv);sd.g.position.y+=.5;sd.g.lookAt(_mc.copy(_mv).addScaledVector(RDIR,10));sd.g.visible=true;gl.visible=false;heads.push(sPos)}
  else{var v=(u-.55)/.45;sd.g.visible=false;gl.visible=v<.97;
   _mc.copy(RB).addScaledVector(RDIR,70);_mc.y+=40;qbez(_mv,RB,_mc,STN,easeOut(v));
   gl.position.copy(_mv);var dist=_cd.copy(_mv).sub(camPos).length(),gs=Math.max(1.6,dist*.012);gl.scale.set(gs,gs,1);gl.material.opacity=.9*(1-v*.6)}
  var fd=(u-.55)/.04;flash=Math.max(flash,Math.exp(-fd*fd))}
 var cq=coilDark.userData.q;
 for(i=0;i<coilN;i++){
  var cs=10+i*sp,p=0;
  for(k=0;k<heads.length;k++){var dd=(cs-heads[k]+22)/16;if(cs<heads[k]+34&&dd>-.2)p=Math.max(p,Math.exp(-dd*dd))}
  var sc=p>.02?(.6+.55*p):.0001;
  railPos(cs,_cp);_cp.y+=.3;_cs.set(sc,sc,sc);_cm.compose(_cp,cq,_cs);coilGlow.setMatrixAt(i,_cm)}
 coilGlow.instanceMatrix.needsUpdate=true;
 var md=_cd.copy(RB).sub(camPos).length();
 flashGlow.position.copy(RB);flashGlow.position.y+=1;var fs=Math.max(8,md*.04)*(.4+.8*flash);flashGlow.scale.set(fs,fs,1);flashGlow.material.opacity=Math.min(.8,flash*.7);
}

/* ===== C：自己複製（S07）：工場が工場を増やす。複製の工場は、母から光の粒が運ばれたあと、地面からせり上がる ===== */
var reps=[],repGlow=new THREE.MeshStandardMaterial({color:0x1a0d02,emissive:0xff6a1a,emissiveIntensity:1.3,roughness:.6}),
 repTower=new THREE.MeshStandardMaterial({color:0x7a7064,metalness:.55,roughness:.55,envMapIntensity:.4}),repBase=new THREE.MeshStandardMaterial({color:0x2a2d32,metalness:.5,roughness:.65,envMapIntensity:.3});
var repLinks;
(function(){
 var NREP=mob?9:15,r=K.mulberry32(2024),t0=b7.start+.5,t1=b7.end-.7;
 var births=[0,.12,.17,.30,.33,.38,.43,.52,.56,.60,.66,.70,.76,.82,.88].slice(0,NREP).map(function(f){return t0+(t1-t0)*f});
 var pts=[{x:PLANT.x+15,z:PLANT.z+7}],linkPos=new Float32Array(NREP*6);
 for(var k=0;k<NREP;k++){
  var par=k<2?0:(1+Math.floor(r()*k)),pp=pts[par],x=0,z=0,ok,tries=0;
  do{var a=-.4+r()*2.5,rad=34+r()*44;x=pp.x+Math.cos(a)*rad;z=pp.z+Math.sin(a)*rad;ok=x>-1000&&x<-730&&z>-12&&z<150&&Math.hypot(x-PIT.x,z-PIT.z)>46&&Math.hypot(x-PLANT.x,z-PLANT.z)>40&&!(z<10&&x>-940&&x<-800)&&Math.hypot(x-SOLAR.x,z-SOLAR.z)>40;
   for(var q=1;q<pts.length&&ok;q++)if(Math.hypot(x-pts[q].x,z-pts[q].z)<30)ok=false;tries++}while(!ok&&tries<80);
  if(k<3){var fx=[[-884,64],[-826,70],[-922,46]][k];x=fx[0];z=fx[1]}
  pts.push({x:x,z:z});
  var g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=r()*6.28;var sc=.75+r()*.35;
  var pl=new THREE.Mesh(new THREE.BoxGeometry(15,.5,10),repBase);pl.position.y=.25;g.add(pl);
  var th=6+r()*3,tw=new THREE.Mesh(new THREE.BoxGeometry(5.6,th,5.6),repTower);tw.position.set(-3,th/2+.5,0);g.add(tw);
  var cap=new THREE.Mesh(new THREE.BoxGeometry(6.2,.5,6.2),M.dark);cap.position.set(-3,th+.7,0);g.add(cap);
  [.28,.5,.72].forEach(function(f){var s=new THREE.Mesh(new THREE.BoxGeometry(3.6,.45,.1),repGlow);s.position.set(-3,th*f+.5,2.83);g.add(s)});
  var tw2=new THREE.Mesh(new THREE.BoxGeometry(4.2,4.4,4.2),repTower);tw2.position.set(3.6,2.7,0);g.add(tw2);
  var fl=glow(0xffc98a,16,0);fl.position.set(-3,th*.6,3);g.add(fl);
  var spark=glow(0xffd9a0,2.6,0);surf.add(spark);
  reps.push({g:g,sc:sc,birth:births[k],fl:fl,spark:spark,from:new V3(pp.x,5,pp.z),to:new V3(x,3,z)});
  surf.add(g);g.visible=false;sh.tree(g,true);
  linkPos[k*6]=pp.x;linkPos[k*6+1]=.5;linkPos[k*6+2]=pp.z;linkPos[k*6+3]=x;linkPos[k*6+4]=.5;linkPos[k*6+5]=z;
 }
 var lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.BufferAttribute(linkPos,3));
 repLinks=new THREE.LineSegments(lg,new THREE.LineBasicMaterial({color:0xffb86a,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));
 repLinks.frustumCulled=false;surf.add(repLinks);
 anchors.rep=new V3(-884,9,64);
})();
var _rs=new V3;
function updateReps(t){
 var i,u4=easeOut((t-(b7.start+.1))/1.0);tower4.visible=u4>.01;tower4.scale.set(1,Math.max(.001,u4),1);
 for(i=0;i<reps.length;i++){
  var p=reps[i],u=easeOut((t-p.birth)/1.0),sa=(t-(p.birth-.8))/.8;
  p.g.visible=u>.005;if(p.g.visible){var gs=p.sc;p.g.scale.set(gs,gs*Math.max(.001,u),gs)}
  var sv=sa>0&&sa<1;p.spark.visible=sv;
  if(sv){_rs.copy(p.from).lerp(p.to,sa);_rs.y+=Math.sin(sa*Math.PI)*9;p.spark.position.copy(_rs);p.spark.material.opacity=.9*Math.sin(sa*Math.PI)}
  var fa=clamp((t-p.birth)/.25,0,1)*clamp(1-(t-p.birth-.25)/1.1,0,1);p.fl.visible=fa>.01;p.fl.material.opacity=fa*.8;
 }
 repLinks.material.opacity=.2*ss((t-b7.start)/1.2);repLinks.visible=repLinks.material.opacity>.01;
}

/* ===== 更新（t の純粋関数） ===== */
function updateSurface(t){
 var ts=t*KW_SPD,i;
 for(i=0;i<exc.length;i++){var e=exc[i];e.turret.rotation.y=Math.sin(ts*.10+e.ph)*.55;e.boom.rotation.z=-.42+Math.sin(ts*.32+e.ph)*.17;e.stick.rotation.z=.75+Math.sin(ts*.32+e.ph+.9)*.24}
 for(i=0;i<convRocks.length;i++){var u=(ts*.045+i/convRocks.length)%1;convRocks[i].position.lerpVectors(CA,CB,u);convRocks[i].position.y+=Math.sin(u*Math.PI)*.15}
 var fur=ss((t-b4.start+1)/1.5)*.9+.3;
 for(i=0;i<plantGlow.length;i++)plantGlow[i].emissiveIntensity=(1.0+.25*Math.sin(ts*.7+i*1.3))*fur;
 plantLight.intensity=(.6+.15*Math.sin(ts*.7))*fur;
 for(i=0;i<plantDrones.length;i++){var d=plantDrones[i],a=d.ph+ts*d.w;d.s.position.set(d.cx+Math.cos(a)*d.r,d.cy+Math.sin(ts*.6+d.ph)*.4,d.cz+Math.sin(a)*d.r)}
 sieve.rotation.x=ts*1.4;sieve.userData.band.rotation.x=ts*1.4;
 repGlow.emissiveIntensity=1.3+.3*Math.sin(ts*.9);
}
var project=D.projector(camera,anchors),si=0;
function update(t,env){
 si=B.indexAt(t);
 var farView=si<=1||si===5;
 fleet.visible=farView;surf.visible=!farView;
 camera.far=12000;
 D.camAt(camera,CAMS,B,t,env.aspect,55);
 camera.updateMatrixWorld();
 if(fleet.visible){updateFleet(t,si);updateArc(t)}
 if(farView){
  camera.getWorldDirection(_fp);skySun.place(camera.position,SUNF,3500,si===5?1.2:1.7,t,_fp.dot(SUNF)>-.1);
 }else{
  gnd.follow(camera.position);
  updateSurface(t);updateGrains(t);updateSlugs(t);updateMassDriver(t,camera.position);updateReps(t);
  surf.updateMatrixWorld(true);sh.update();
  camera.getWorldDirection(_fp);skySun.place(camera.position,S,4000,1.5,t,_fp.dot(S)>.1);
 }
 stars.follow(camera.position);
}
function fadeWin(t,a,b,f){return ss((t-a)/f)*(1-ss((t-b)/f))}
function monitor(t){
 var rock=clamp((t-b3.start)*ROCK_RATE,0,(B.total-b3.start)*ROCK_RATE),shots=Math.floor(Math.max(0,t-b5.start-.6)*SHOT_RATE);
 return {rows:[
  {id:'rock',big:true,label:'掘り出した岩（累計・想定）',text:D.fmtNum(rock),unit:'t',bar:0,a:fadeWin(t,b3.start,B.total+3,.8),note:'数字は説明のための想定。実測ではありません',na:fadeWin(t,b3.start+.3,b3.start+5,.6)},
  {id:'shot',label:'射出した荷（累計・想定）',text:D.fmtNum(shots),unit:'個',a:ss((t-b5.start-.4)/.8),note:'同じ大きさの塊を、電磁レールで撃ち出す想定',na:fadeWin(t,b5.start+.8,b5.start+5.5,.6)}
 ]};
}
return {scene:scene,camera:camera,update:update,monitor:monitor,project:project,dispose:function(){}};
}
})();
