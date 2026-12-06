/* scene-dyson.js — 演出 04「ダイソンスウォーム」（約 50 秒）。お手本（ダイソンスウォーム建造 CG）の S06〜S13 を短縮して TTJ3D に移植。
 時刻 t の純粋関数。段階：パネル製造 0–7（S06）／軌道へ 7–13（S07）／最初の一枚 13–19（S08）／指数的増殖 19–29（S09）／リング群 29–35（S10）／完成 35–40（S11）／送電 40–50（S12・S13）。
 短縮のしかた：場面の長さを詰め、「場面の開始から何秒」で決めていた動き（ヒーローパネルの組み上げ・飛び立ち、ラックのパネル、シャトル、パネルの誕生の窓、ビームの現れ方）は、
 短縮後の場面の長さに合わせて割合や秒を詰め直した。パネルは 2,600 枚（スマホは 1,000 枚）。色はお手本のまま（黄金のパネル、暖色の太陽）。 */
(function(){
'use strict';
var T3=window.TTJ3D;if(!T3||!T3.dyson)return;
var D=T3.dyson;
T3.register('dyson-swarm',{build:build});

var DEFS=[{id:'S08',dur:7},{id:'S09',dur:12},{id:'S10',dur:8},{id:'S11',dur:6},{id:'S12',dur:6},{id:'S13',dur:6}];
var CAMS={
 S08:{p0:[42,10,44],p1:[14,17,68],g0:[28,4,20],g1:[0,0,0],w:[24,90]},
 S09:{p0:[14,17,68],p1:[36,24,84],g0:[0,0,0],g1:[0,0,0],w:[90,100]},
 S10:{p0:[36,24,84],p1:[56,30,98],g0:[0,0,0],g1:[0,0,0],w:[100,104]},
 S11:{p0:[56,30,98],p1:[70,24,84],g0:[0,0,0],g1:[0,0,0],w:[104,100]},
 S12:{p0:[70,24,84],p1:[62,24,74],g0:[0,0,0],g1:[0,0,0],w:[100,92]},
 S13:{p0:[58,22,66],p1:[44,17,52],g0:[0,0,0],g1:[0,0,0],w:[92,84]}   /* 最後の静止のコマ：群れが画面の幅の 6 割以上を占めるまで寄る */
};
var CAPTURE_FINAL=99.0,PANELS_TOTAL=0.99*4.2127e22/260.76;   /* お手本のエネルギー収支のまま（取得率 99%、全体で約 1.6×10²⁰ 枚の換算） */

function build(K){
var V3=THREE.Vector3,Qn=THREE.Quaternion,M4=THREE.Matrix4,mob=!!K.mobile,L=D.lib(K),M=L.mat;
var ss=K.sstep,clamp=K.clamp,qbez=K.qbez,easeInOut=K.easeInOut,easeOut=K.easeOut,easeIn=K.easeIn,glow=K.glowSprite;
var B=D.bounds(DEFS),b8=B.get('S08'),b9=B.get('S09'),b10=B.get('S10'),b11=B.get('S11'),b12=B.get('S12');
var scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(55,16/9,.1,9000);
scene.background=new THREE.Color(0x010208);scene.environment=L.env;
D.addLights(scene);
var sunLight=new THREE.PointLight(0xffe6b0,1.9,280,1);scene.add(sunLight);
var stars=D.stars(K,scene,mob),sun=D.sun(K,scene,L,mob);
var rng=K.mulberry32(20261205),rr=function(a,b){return K.rr(rng,a,b)};

/* 太陽のそばの小さな惑星（水星・金星・地球・火星） */
function planet(r,mat,x,y,z){var m=new THREE.Mesh(new THREE.SphereGeometry(r,mob?20:32,mob?14:24),mat);m.position.set(x,y,z);scene.add(m);return m}
var mercurySmall=planet(1.6,new THREE.MeshStandardMaterial({map:L.mercuryTex,roughness:.95,metalness:.05}),24.6,3,17.2);
planet(1.15,new THREE.MeshStandardMaterial({color:0xcbb27a,roughness:.8}),-30.9,-4,36.8);
planet(1.25,new THREE.MeshStandardMaterial({color:0x2f66c0,roughness:.65,emissive:0x0a1c3d}),31,6,-53.7);
planet(.9,new THREE.MeshStandardMaterial({color:0xb5533c,roughness:.85}),-62.3,-8,-43.6);

/* ===== 最初の一枚：工場（演出 04）を離れた黄金のパネルが、太陽を背に位置につく。光の圧力のことを一言添える ===== */
var LAUNCH=new V3(34,6,25),heroMats=[];
function heroMat(base){var m=base.clone();m.transparent=true;heroMats.push(m);return m}
var hero=new THREE.Group();scene.add(hero);
(function(){
 var fm=heroMat(M.frame),cm=heroMat(M.face),hT=new THREE.Mesh(new THREE.BoxGeometry(5.4,.38,.18),fm),hB=hT.clone(),hL=new THREE.Mesh(new THREE.BoxGeometry(.38,3.66,.18),fm),hR=hL.clone(),hF=new THREE.Mesh(new THREE.BoxGeometry(4.65,2.9,.22),cm);
 hT.position.y=1.64;hB.position.y=-1.64;hL.position.x=-2.51;hR.position.x=2.51;hero.add(hT,hB,hL,hR,hF);
 [[2.51,1.64],[-2.51,1.64],[2.51,-1.64],[-2.51,-1.64]].forEach(function(p){var c=new THREE.Mesh(new THREE.SphereGeometry(.24,12,8),fm);c.position.set(p[0],p[1],0);hero.add(c)});
 var fac=glow(0xffe6b0,7,.9);fac.position.copy(LAUNCH);scene.add(fac);hero.userData.fac=fac;   /* 工場のあかり（小さく） */
})();
var heroEnd=LAUNCH.clone().normalize().multiplyScalar(23);heroEnd.y+=1.5;
var heroCtrl=LAUNCH.clone().lerp(heroEnd,.45).add(new V3(0,3.2,-7)),_hv=new V3,HERO_T=4.6;
var heroQ0=(function(){var d=new THREE.Object3D();d.position.copy(LAUNCH);d.lookAt(0,0,0);return d.quaternion.clone()})(),heroQ1=(function(){var d=new THREE.Object3D();d.position.copy(heroEnd);d.lookAt(0,0,0);return d.quaternion.clone()})();
function updateHero(t){
 var du=clamp((t-b8.start-.3)/HERO_T,0,1);
 qbez(_hv,LAUNCH,heroCtrl,heroEnd,easeOut(du));hero.position.copy(_hv);hero.quaternion.copy(heroQ0).slerp(heroQ1,ss(du));
 var op=1-ss((t-b8.start-HERO_T-.6)/1.2);for(var j=0;j<heroMats.length;j++)heroMats[j].opacity=op;hero.visible=op>.01;
 hero.userData.fac.material.opacity=.9*(1-ss((t-b8.start-3)/2))+.25;
}
/* ===== スウォーム本体：9 本の傾いたリングに、隙間つきで並ぶパネル（InstancedMesh 2 本）。誕生の窓は短縮後の場面に合わせて組み直す ===== */
var PANEL_N=mob?1000:2600;
var frameMesh=new THREE.InstancedMesh(new THREE.BoxGeometry(2.3,1.5,.07),M.frame,PANEL_N),faceMesh=new THREE.InstancedMesh(new THREE.BoxGeometry(2.02,1.22,.11),M.face,PANEL_N);
frameMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);faceMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
frameMesh.frustumCulled=false;faceMesh.frustumCulled=false;scene.add(frameMesh);scene.add(faceMesh);
var panels=[],panelOrder=[];
(function(){
 var rings=[],k,sumR=0;for(k=0;k<9;k++)sumR+=18+k*3.1;
 var dummy=new THREE.Object3D();
 for(k=0;k<9;k++){
  var R=18+k*3.1,count=Math.round(PANEL_N*R/sumR),axis=new V3(rr(-1,1),rr(-1,1),rr(-1,1)).normalize(),q=new Qn().setFromAxisAngle(axis,rr(0,1.05)),gaps=[],ng=2+Math.floor(rng()*2);
  for(var gi=0;gi<ng;gi++)gaps.push([rng()*Math.PI*2,rr(.35,.85)]);
  rings.push({R:R,count:count,q:q,gaps:gaps});
 }
 rings.forEach(function(ring){
  for(var i=0;i<ring.count;i++){
   var a=0,tries=0,inGap=false;
   do{a=rng()*Math.PI*2;tries++;inGap=false;for(var gi=0;gi<ring.gaps.length;gi++){var dd=Math.atan2(Math.sin(a-ring.gaps[gi][0]),Math.cos(a-ring.gaps[gi][0]));if(Math.abs(dd)<ring.gaps[gi][1]/2)inGap=true}}while(inGap&&tries<40);
   var Rj=ring.R+rr(-1.3,1.3),local=new V3(Rj*Math.cos(a),rr(-.5,.5),Rj*Math.sin(a)),slot=local.clone().applyQuaternion(ring.q),tangent=new V3(-Math.sin(a),0,Math.cos(a)).applyQuaternion(ring.q);
   dummy.position.copy(slot);dummy.up.copy(tangent);dummy.lookAt(0,0,0);
   var qFinal=dummy.quaternion.clone();qFinal.multiply(new Qn().setFromAxisAngle(new V3(rr(-1,1),rr(-1,1),rr(-1,1)).normalize(),rr(0,.07)));
   var ctrl=LAUNCH.clone().lerp(slot,.5).multiplyScalar(1.22);ctrl.x+=rr(-3,3);ctrl.y+=rr(-3,3);ctrl.z+=rr(-3,3);
   dummy.position.copy(LAUNCH);dummy.up.set(0,1,0);dummy.lookAt(ctrl);
   panels.push({slot:slot,qFinal:qFinal,qStart:dummy.quaternion.clone(),ctrl:ctrl,phase:rng()*Math.PI*2,birth:0,dur:3,jitter:(rng()-.5)*1.0,durJ:rr(3,5.2),launch:new V3(LAUNCH.x+rr(-1.2,1.2),LAUNCH.y+rr(-1.2,1.2),LAUNCH.z+rr(-1.2,1.2))});
  }
 });
 panelOrder=panels.map(function(_,i){return i});
 for(var i=panelOrder.length-1;i>0;i--){var j=Math.floor(rng()*(i+1)),tmp=panelOrder[i];panelOrder[i]=panelOrder[j];panelOrder[j]=tmp}
})();
var firstArrival=1e9;
(function layoutPanels(){   /* お手本：S07 の中ほどから S10 の終わり−0.5 秒の窓に、対数的に誕生させる。S11 の開始+2 秒までに全部が着く */
 var s0=b8.start+2.4,s1=b10.end-.5,arriveBy=b11.start+2,E4=Math.exp(4)-1;
 panelOrder.forEach(function(pi,rank){
  var g=(rank+.5)/panels.length,u=Math.log(1+g*E4)/4,p=panels[pi];
  p.birth=Math.min(s0+(s1-s0)*u+p.jitter,s1);p.dur=clamp(p.durJ,2.2,Math.max(2.6,arriveBy-p.birth));
  if(p.birth+p.dur<firstArrival)firstArrival=p.birth+p.dur;
 });
})();
var _col=new THREE.Color(),_m4=new M4,_q=new Qn,_v=new V3,_s=new V3,_zero=new M4().makeScale(.0001,.0001,.0001),stats={arrived:0,eff:0};
function updatePanels(t){
 var arrived=0,eff=0;
 for(var i=0;i<panels.length;i++){
  var p=panels[i];
  if(t<p.birth){frameMesh.setMatrixAt(i,_zero);faceMesh.setMatrixAt(i,_zero);continue}
  var u=(t-p.birth)/p.dur;
  if(u>=1){_v.copy(p.slot);_v.x+=Math.sin(t*.3+p.phase)*.045;_v.y+=Math.sin(t*.45+p.phase)*.03;_v.z+=Math.cos(t*.26+p.phase)*.045;_q.copy(p.qFinal);_s.set(1,1,1);arrived++;eff+=1}
  else{qbez(_v,p.launch,p.ctrl,p.slot,easeInOut(u));_q.copy(p.qStart).slerp(p.qFinal,ss(u*1.15));var sc=.55+.45*ss(u*2.5);_s.set(sc,sc,sc);eff+=easeInOut(u)}
  _m4.compose(_v,_q,_s);frameMesh.setMatrixAt(i,_m4);faceMesh.setMatrixAt(i,_m4);
  var hh=Math.pow(.5+.5*Math.sin(t*.9-(_v.x*.22+_v.z*.16)+p.phase*.15),6),hk=1+2.2*hh;_col.setRGB(hk,hk*.9,hk*.62);faceMesh.setColorAt(i,_col);
 }
 if(faceMesh.instanceColor)faceMesh.instanceColor.needsUpdate=true;
 frameMesh.instanceMatrix.needsUpdate=true;faceMesh.instanceMatrix.needsUpdate=true;
 stats.arrived=arrived;stats.eff=eff/panels.length;
}

/* ===== 送電ビーム（S12 で現れる）と送電ステーション ===== */
var beamGroup=new THREE.Group();scene.add(beamGroup);
var beamMat=new THREE.MeshBasicMaterial({color:0xe8f4ff,vertexColors:true,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}),beamGlowMat=new THREE.MeshBasicMaterial({color:0x4fe0c0,vertexColors:true,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}),planetGlowMat=new THREE.MeshBasicMaterial({color:0xffb85a,vertexColors:true,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}),beamPairs=[],beamPairs2=[],beamDots,beamPts,
 planetBeamMat=new THREE.MeshBasicMaterial({color:0xffe2a8,vertexColors:true,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}),stMat;
/* 送電の線（【可視化】）：細い線ではなく、見える太さの円柱（半径 r）で描く */
function fadeCyl(rEnd){
 var g=new THREE.CylinderGeometry(rEnd,1,1,6,1,true),pos=g.attributes.position,col=new Float32Array(pos.count*3),i;
 for(i=0;i<pos.count;i++){var k=pos.getY(i)>0?.06:1;col[i*3]=col[i*3+1]=col[i*3+2]=k}
 g.setAttribute('color',new THREE.BufferAttribute(col,3));return g;
}
function segs(pairs,r,mat,geo){
 var im=new THREE.InstancedMesh(geo||new THREE.CylinderGeometry(1,1,1,6,1,true),mat,pairs.length),d=new THREE.Object3D(),a=new V3,b=new V3,dv=new V3;
 pairs.forEach(function(p,i){a.set(p[0],p[1],p[2]);b.set(p[3],p[4],p[5]);dv.subVectors(b,a);var len=dv.length();d.position.copy(a).addScaledVector(dv,.5);d.quaternion.setFromUnitVectors(new V3(0,1,0),dv.normalize());d.scale.set(r,len,r);d.updateMatrix();im.setMatrixAt(i,d.matrix)});
 im.frustumCulled=false;return im;
}
(function(){
 var cand=panels.slice(),i;for(i=cand.length-1;i>0;i--){var j=Math.floor(rng()*(i+1)),tmp=cand[i];cand[i]=cand[j];cand[j]=tmp}
 var chosen=cand.slice(0,mob?20:32),pr=[],NS=mob?12:24;
 stMat=new THREE.MeshStandardMaterial({color:0x201404,emissive:0xffb84d,emissiveIntensity:0,metalness:.4,roughness:.4});
 var stations=new THREE.InstancedMesh(new THREE.OctahedronGeometry(.9),stMat,NS),dummy=new THREE.Object3D();
 chosen.forEach(function(p,idx){
  var end=p.slot.clone().multiplyScalar(1.26);end.x+=rr(-2,2);end.y+=rr(-2,2);end.z+=rr(-2,2);
  pr.push([p.slot.x,p.slot.y,p.slot.z,end.x,end.y,end.z]);
  if(idx<NS){dummy.position.copy(end);dummy.quaternion.identity();dummy.updateMatrix();stations.setMatrixAt(idx,dummy.matrix)}
 });
 beamGroup.add(segs(pr,mob?.14:.1,beamMat,fadeCyl(.6)));beamGroup.add(segs(pr,mob?.55:.42,beamGlowMat,fadeCyl(.5)));beamPairs=pr.slice();beamGroup.add(stations);stations.frustumCulled=false;
 var pp=[];[[31,6,-53.7],[-30.9,-4,36.8],[-62.3,-8,-43.6]].forEach(function(pl){var tg=new V3(pl[0],pl[1],pl[2]),st=tg.clone().normalize().multiplyScalar(34);pp.push([st.x,st.y,st.z,tg.x*.85,tg.y*.85,tg.z*.85])});
 beamGroup.add(segs(pp,.3,planetBeamMat,fadeCyl(.6)));beamGroup.add(segs(pp,.9,planetGlowMat,fadeCyl(.6)));beamPairs2=pp.slice();
 var NP=beamPairs.length*6+beamPairs2.length*14;beamDots=new Float32Array(NP*3);var bg=new THREE.BufferGeometry();bg.setAttribute('position',new THREE.BufferAttribute(beamDots,3));
 beamPts=new THREE.Points(bg,new THREE.PointsMaterial({color:0xfff4d0,size:mob?5:4.5,sizeAttenuation:false,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));beamPts.frustumCulled=false;beamGroup.add(beamPts);
 beamGroup.visible=false;
})();
var BEAM_FADE=3.2;
var anchors={hero:hero,ring:panels[panelOrder[40]].slot,swarm:panels[panelOrder[Math.min(panels.length-1,900)]].slot};
anchors.power=new V3().copy(panels[panelOrder[3]].slot).multiplyScalar(1.1);anchors.station=new V3().copy(panels[panelOrder[7]].slot).multiplyScalar(1.26);
(function(){var tg=new V3(-30.9,-4,36.8);anchors.planet=tg.clone().normalize().multiplyScalar(34).lerp(tg.multiplyScalar(.85),.5)})();
var project=D.projector(camera,anchors);
function beamU(t){return ss((t-b12.start)/BEAM_FADE)}
function updateBeams(t){var u=beamU(t);beamGroup.visible=u>0;beamMat.opacity=.95*u;beamGlowMat.opacity=.3*u;planetBeamMat.opacity=.95*u;planetGlowMat.opacity=.3*u;stMat.emissiveIntensity=1.4*u;
 if(u<=0)return;
 /* 根元から先へ流れる光の粒（送っている感じ）。t の関数 */
 var n=0,i,k,p,f;
 for(i=0;i<beamPairs.length;i++){p=beamPairs[i];for(k=0;k<6;k++){f=(t*.35+k/6+i*.137)%1;beamDots[n++]=p[0]+(p[3]-p[0])*f;beamDots[n++]=p[1]+(p[4]-p[1])*f;beamDots[n++]=p[2]+(p[5]-p[2])*f}}
 for(i=0;i<beamPairs2.length;i++){p=beamPairs2[i];for(k=0;k<14;k++){f=(t*.22+k/14+i*.21)%1;beamDots[n++]=p[0]+(p[3]-p[0])*f;beamDots[n++]=p[1]+(p[4]-p[1])*f;beamDots[n++]=p[2]+(p[5]-p[2])*f}}
 beamPts.geometry.attributes.position.needsUpdate=true;beamPts.material.opacity=.95*u}

/* ===== 更新（t の純粋関数） ===== */
function update(t,env){
 sun.update(t);
 mercurySmall.rotation.y=t*.01;
 var live=t>=b8.start+1;faceMesh.userData.t=t;frameMesh.visible=faceMesh.visible=live;
 if(live)updatePanels(t);else{stats.arrived=0;stats.eff=0}
 updateBeams(t);updateHero(t);
 D.camAt(camera,CAMS,B,t,env.aspect,55);
 stars.follow(camera.position);
}
/* 建造モニター（HUD の中身）：お手本の数式のまま。取得率は、パネルが飛んだ進み具合の平均から。稼働パネルは最初の 1 枚が着いてから */
function fadeWin(t,a,b,f){return ss((t-a)/f)*(1-ss((t-b)/f))}
function monitor(t){
 var rate=CAPTURE_FINAL*stats.eff,pf=ss((t-firstArrival)/.9),bu=beamU(t);
 return {rows:[
  {id:'rate',big:true,label:'太陽エネルギー取得率',text:rate<10?rate.toFixed(2):rate.toFixed(1),unit:'%',bar:rate/CAPTURE_FINAL,a:1,note:'想定の数字。太陽の光のうち、群れが受け止めている割合',na:fadeWin(t,.8,5,.6)},
  {id:'panel',label:'稼働パネル',text:D.fmtCount(stats.eff*PANELS_TOTAL),unit:'枚',a:pf,note:'想定の数字。太陽のまわりで働く、光を受ける板の数',na:fadeWin(t,firstArrival+.3,firstArrival+5,.6)}
 ],status:{text:'送電は構想（2023年の宇宙での実証は小さな規模）',a:bu}};
}
return {scene:scene,camera:camera,update:update,monitor:monitor,project:project,dispose:function(){}};
}
})();
