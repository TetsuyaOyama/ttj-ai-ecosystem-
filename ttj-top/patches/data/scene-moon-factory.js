/* scene-moon-factory.js — 演出 02「月面基地」の 3D 版（TTJ3D に登録）。時刻 t の純粋関数。
 世界は 1 つ（単位はメートル。x＝右、y＝上、z＝手前）。低い太陽が左（-x）から。影は地面へ「斜めに押しつぶした」同じ形（平面射影）を、ステンシルで 1 回だけ暗く塗る。
 形（着陸船・掘削車・運搬車・精錬炉・骨組み・工場棟・太陽電池・マスドライバー・ドーム）はすべて自作。実在の機体・施設・地図は写していない。人物は描かない。 */
(function(){
'use strict';
var T3=window.TTJ3D;if(!T3)return;
T3.register('moon-factory',{build:build});

function build(K){
var V3=THREE.Vector3,Qn=THREE.Quaternion,M4=THREE.Matrix4,Col=THREE.Color,PI=Math.PI;
var mob=!!K.mobile,ss=K.ss,sst=K.sstep,lerp=K.lerp,clamp=K.clamp;
var UP=new V3(0,1,0);
var scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(45,16/9,.3,150000);
/* ---- 時間割（2D 版と同じ秒） ---- */
var S={touch:3.6,ramp:[4.0,5.2],sweep:[5.6,9.4],digA:[9.8,14.4],digB:[15.9,20.8],ldA:[11.0,14.0],ldB:[16.6,19.8],dumpA:[16.4,17.6],dumpB:[22.2,23.0],furn:15.4,furnOff:21.8,beamOut:[18.2,18.8,19.4,20.0],
 lev:[20.4,22.8],foot:[22.4,24.4],unload:[23.8,24.8],clad0:27.4,solar:[32.6,33.8],cable:[33.6,34.4],lights:34.0,prod0:34.4,launch0:38.6,period:6.6,zoom:[40.0,44.0],end:44.7,still:46.2};
function hs(n){var h=Math.sin(n*127.1+311.7)*43758.5453;return h-Math.floor(h)}
function sm(x){return K.sstep(x)}
var SUN=new V3(-.83,.19,-.12).normalize(),EDIR=new V3(.36,.26,-.9).normalize();

/* ---------- 環境マップ（金属の映り込み。黒い空・低い太陽・暗い地面・青い地球） ---------- */
var ENV=(function(){
 var es=new THREE.Scene();
 es.add(new THREE.Mesh(new THREE.SphereGeometry(50,24,16),new THREE.MeshBasicMaterial({color:0x03050a,side:THREE.BackSide})));
 es.add(new THREE.Mesh(new THREE.SphereGeometry(48,24,8,0,PI*2,PI/2,PI/2),new THREE.MeshBasicMaterial({color:0x34312d,side:THREE.BackSide})));
 function ball(d,r,c){var b=new THREE.Mesh(new THREE.SphereGeometry(r,12,8),new THREE.MeshBasicMaterial({color:c}));b.position.copy(d).multiplyScalar(40);es.add(b)}
 ball(SUN,4.5,new Col(7,6.3,5.2));ball(EDIR,5,new Col(.18,.42,1.3));ball(new V3(.2,.9,.5),9,new Col(.12,.14,.2));ball(new V3(.9,.1,.4),4,new Col(.1,.9,.6));
 var pm=new THREE.PMREMGenerator(K.renderer),tx=pm.fromScene(es,.04).texture;pm.dispose();
 es.traverse(function(o){if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose()});return tx})();
function std(o,ei){var m=new THREE.MeshStandardMaterial(o);m.envMap=ENV;m.envMapIntensity=ei==null?1:ei;return m}
function bas(c,o){var p={color:c,fog:false};if(o)for(var k in o)p[k]=o[k];return new THREE.MeshBasicMaterial(p)}
var mHull=std({color:0xc4cbc8,metalness:.55,roughness:.4},.9),mHull2=std({color:0x8e9a96,metalness:.65,roughness:.44},.9),mFurn=std({color:0x23292c,metalness:.82,roughness:.5},.55),mDark=std({color:0x20282a,metalness:.8,roughness:.52},1),
 mFoil=std({color:0x9a8650,metalness:.85,roughness:.34},1.1),mSteel=std({color:0x6f7b7c,metalness:.85,roughness:.46},1),mAmb=bas(0xffc46a),mAcc=bas(0x1cff9a);
var UB=new THREE.BoxGeometry(1,1,1),UC=new THREE.CylinderGeometry(1,1,1,16),US=new THREE.SphereGeometry(1,20,12);
function box(w,h,d,mat,x,y,z,p){var m=new THREE.Mesh(UB,mat);m.scale.set(w,h,d);m.position.set(x||0,y||0,z||0);if(p)p.add(m);return m}
function cyl(r,h,mat,x,y,z,p,seg){var m=new THREE.Mesh(seg?new THREE.CylinderGeometry(1,1,1,seg):UC,mat);m.scale.set(r,h,r);m.position.set(x||0,y||0,z||0);if(p)p.add(m);return m}
function sph(r,mat,x,y,z,p){var m=new THREE.Mesh(US,mat);m.scale.set(r,r,r);m.position.set(x||0,y||0,z||0);if(p)p.add(m);return m}
function mesh(geo,mat,x,y,z,p){var m=new THREE.Mesh(geo,mat);m.position.set(x||0,y||0,z||0);if(p)p.add(m);return m}
function glow(c,s,o,p,x,y,z){var g=K.glowSprite(c,s,o);g.position.set(x||0,y||0,z||0);if(p)p.add(g);return g}
var _q=new Qn,_v1=new V3,_m=new M4,_m2=new M4,_c=new Col;
function setRod(m,A,B,w,w2){_v1.subVectors(B,A);var len=_v1.length();m.position.copy(A).addScaledVector(_v1,.5);m.scale.set(w,len,w2||w);_q.setFromUnitVectors(UP,_v1.multiplyScalar(1/(len||1)));m.quaternion.copy(_q)}
function ik2(L1,L2,tx,ty,sg,o){var d=Math.hypot(tx,ty)||1e-6,dd=clamp(d,Math.abs(L1-L2)+.05,L1+L2-.05),k=dd/d,X=tx*k,Y=ty*k,a=clamp((dd*dd+L1*L1-L2*L2)/(2*dd*L1),-1,1),ang=Math.atan2(Y,X)+sg*Math.acos(a);o.ex=Math.cos(ang)*L1;o.ey=Math.sin(ang)*L1;o.hx=X;o.hy=Y;return o}
function yawQ(q,y){q.setFromAxisAngle(UP,y)}

/* ---------- 影（平面射影＋ステンシル） ---------- */
var PM=new M4().set(1,-SUN.x/SUN.y,0,0, 0,0,0,.06, 0,-SUN.z/SUN.y,1,0, 0,0,0,1);
var shMat=new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.94,depthWrite:false,side:THREE.DoubleSide,fog:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,
 stencilWrite:true,stencilFunc:THREE.NotEqualStencilFunc,stencilRef:1,stencilZPass:THREE.ReplaceStencilOp});
shMat.color.setRGB(.004,.0046,.007);
var TW=[];
function cast(src,dyn){var tw;if(src.isInstancedMesh){tw=new THREE.InstancedMesh(src.geometry,shMat,src.count);tw.instanceMatrix.setUsage(THREE.DynamicDrawUsage)}else tw=new THREE.Mesh(src.geometry,shMat);
 tw.matrixAutoUpdate=false;tw.frustumCulled=false;tw.renderOrder=-1;scene.add(tw);TW.push({s:src,t:tw,dyn:!!dyn,done:false});return src}
function visChain(o){while(o){if(!o.visible)return false;o=o.parent}return true}
var _pw=new M4;
function updShadows(){
 for(var i=0;i<TW.length;i++){var w=TW[i],s=w.s;if(!visChain(s)){w.t.visible=false;continue}w.t.visible=true;if(!w.dyn&&w.done)continue;w.done=true;
  _pw.multiplyMatrices(PM,s.matrixWorld);
  if(s.isInstancedMesh){var a=s.instanceMatrix.array,n=s.count;for(var k=0;k<n;k++){_m.fromArray(a,k*16);_m2.multiplyMatrices(_pw,_m);w.t.setMatrixAt(k,_m2)}w.t.instanceMatrix.needsUpdate=true}
  else{w.t.matrix.copy(_pw);w.t.matrixWorld.copy(_pw)}}}

/* ---------- 光 ---------- */
var sunL=new THREE.DirectionalLight(0xfff0dc,1.6);sunL.position.copy(SUN).multiplyScalar(1000);scene.add(sunL);
var fillL=new THREE.DirectionalLight(0x9aa2b6,.24);fillL.position.set(.3,.55,1).multiplyScalar(1000);scene.add(fillL);
var hemi=new THREE.HemisphereLight(0x5c6474,0x28231e,.18);scene.add(hemi);
var furL=new THREE.PointLight(0xff7a2c,0,80,2),workL=new THREE.PointLight(0xffc780,0,46,2),arcL=new THREE.PointLight(0xa8e0ff,0,30,2);scene.add(furL);scene.add(workL);scene.add(arcL);

/* ---------- 空：星・太陽・地球 ---------- */
var stars1=K.starCloud({n:mob?900:2200,R0:90000,R1:96000,size:mob?1.5:1.7,seed:301}),stars2=K.starCloud({n:mob?80:260,R0:90000,R1:96000,size:mob?2.6:2.9,seed:302});scene.add(stars1);scene.add(stars2);
var sunSpr=glow(0xfff0d0,14000,.95,scene),sunHalo=glow(0xffb070,56000,.34,scene);
var L0=[.8,.25,.55],ET=K.planetTex('earth',7,mob?256:384,{sun:L0}),l0=new V3(L0[0],L0[1],L0[2]).normalize();
var ER=2500,ED=50000,earthG=new THREE.Group();scene.add(earthG);
var eMat=std({map:ET.map,roughnessMap:ET.roughnessMap,roughness:1,metalness:0,emissiveMap:ET.emissiveMap,emissive:0xffffff,emissiveIntensity:1.0,bumpMap:ET.bump||null,bumpScale:.3},.08);eMat.color.setRGB(1.55,1.55,1.55);
var earth=mesh(new THREE.SphereGeometry(ER,mob?48:72,mob?24:36),eMat,0,0,0,earthG);
var cloudMat=new THREE.MeshStandardMaterial({map:ET.cloudMap,transparent:true,depthWrite:false,roughness:1,metalness:0});cloudMat.color.setRGB(1.3,1.3,1.3);
var clouds=mesh(new THREE.SphereGeometry(ER*1.006,mob?48:72,mob?24:36),cloudMat,0,0,0,earthG);
var atmo=K.atmosphere(ER,0x5fb0ff,{thick:.1,opacity:1});atmo.sprite.material.color.setRGB(.5,1.1,2.4);scene.add(atmo.sprite);
var atmo2=K.atmosphere(ER,0x2f7cff,{thick:.26,opacity:.7});atmo2.sprite.material.color.setRGB(.22,.65,1.7);scene.add(atmo2.sprite);
var qa=new Qn,qb=new Qn;qa.setFromUnitVectors(l0,SUN);
var edNow=EDIR.clone();
function placeEarth(t){earthG.position.copy(camera.position).addScaledVector(edNow,ED);qb.setFromAxisAngle(SUN,t*.012);earthG.quaternion.copy(qb).multiply(qa);clouds.rotation.y=t*.006;atmo.center.copy(earthG.position);atmo2.center.copy(earthG.position)}

/* ---------- 地面 ---------- */
var BCx=250,BCz=-20,RMc=25000,TILE=48;
function zoneD(x,z){var dx=Math.max(-110-x,0,x-620),dz=Math.max(-160-z,0,z-80);return Math.sqrt(dx*dx+dz*dz)}
var craters=[];(function(){var r=K.mulberry32(4242),n=0,tr=0;while(n<(mob?44:84)&&tr++<3000){var R=8+Math.pow(r(),2.4)*150,x=-1000+r()*2600,z=-1000+r()*1300;if(zoneD(x,z)<R*1.5+40)continue;craters.push({x:x,z:z,R:R});n++}})();
function terrainH(x,z){
 var m=K.ss(30,240,zoneD(x,z)),h=0,i;
 if(m<=0)return 0;
 for(i=0;i<craters.length;i++){var c=craters[i],dx=x-c.x,dz=z-c.z,s=Math.sqrt(dx*dx+dz*dz)/c.R;if(s>2.3)continue;
  h+=-c.R*.15*Math.pow(Math.max(0,1-s*s),1.2)+c.R*.055*Math.exp(-(s-1)*(s-1)/.05)}
 var ddx=x-BCx,ddz=z-BCz,dist=Math.sqrt(ddx*ddx+ddz*ddz),far=K.ss(900,5200,dist);
 h+=(K.fbm3(x*.0016,.5,z*.0016,4)-.5)*(7+190*far)+(K.fbm3(x*.013,2,z*.013,3)-.5)*3.4;
 var cv=Math.max(0,dist-500);return h*m-cv*cv/(2*RMc)}
function axis(a0,a1,st,gr,lim){var arr=[],x;for(x=a0;x<=a1+.01;x+=st)arr.push(x);var s=st,xl=a0,xr=a1;while(xl>-lim){s*=gr;xl-=s;arr.unshift(xl)}s=st;while(xr<lim){s*=gr;xr+=s;arr.push(xr)}return arr}
var groundMesh=(function(){
 var xs=axis(-170,690,mob?8:5,1.2,9000),zs=axis(-270,175,mob?8:5,1.2,9000),nx=xs.length,nz=zs.length,pos=new Float32Array(nx*nz*3),uv=new Float32Array(nx*nz*2),col=new Float32Array(nx*nz*3),idx=[],i,j;
 for(j=0;j<nz;j++)for(i=0;i<nx;i++){var x=xs[i],z=zs[j],o=j*nx+i,v=K.fbm3(x*.004+3,1,z*.004,3),w=K.fbm3(x*.02,7,z*.02,2),f=.72+.62*v+.14*(w-.5);
  pos[o*3]=x;pos[o*3+1]=terrainH(x,z);pos[o*3+2]=z;uv[o*2]=x/TILE;uv[o*2+1]=z/TILE;col[o*3]=f*1.04;col[o*3+1]=f;col[o*3+2]=f*.95}
 for(j=0;j<nz-1;j++)for(i=0;i<nx-1;i++){var a=j*nx+i,b=a+1,c=a+nx,d=c+1;idx.push(a,c,b,b,c,d)}
 var g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('uv',new THREE.BufferAttribute(uv,2));g.setAttribute('color',new THREE.BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();
 /* 地面の肌理：継ぎ目なしの高さ場（ゆるい起伏＋小さなクレーター）から、色と凹凸を作る */
 var P=mob?512:1024,per=8,H=new Float32Array(P*P),r=K.mulberry32(77),k,N=mob?34:80;
 for(j=0;j<P;j++)for(i=0;i<P;i++)H[j*P+i]=K.pfbm2(i/P*per,j/P*per,per,5);
 for(k=0;k<N;k++){var cx=r()*P,cy=r()*P,R=P*(.004+.032*r()*r()),dp=.05+.2*R/(P*.036),rm=Math.ceil(R*1.5),dy,dx;
  for(dy=-rm;dy<=rm;dy++)for(dx=-rm;dx<=rm;dx++){var s=Math.sqrt(dx*dx+dy*dy)/R;if(s>1.5)continue;var hh=-dp*Math.pow(Math.max(0,1-s*s),1.3)+dp*.34*Math.exp(-(s-1)*(s-1)/.06),xx=((Math.round(cx)+dx)%P+P)%P,yy=((Math.round(cy)+dy)%P+P)%P;H[yy*P+xx]+=hh}}
 var cc=document.createElement('canvas'),bc=document.createElement('canvas');cc.width=cc.height=bc.width=bc.height=P;
 var cg=cc.getContext('2d'),bg=bc.getContext('2d'),ci=cg.createImageData(P,P),bi=bg.createImageData(P,P),cd=ci.data,bd=bi.data,SN=mob?5:7;
 for(j=0;j<P;j++)for(i=0;i<P;i++){var q=j*P+i,h=H[q],mo=K.pnoise2(i/P*14,j/P*14,14),gv=84+170*(h-.5)+22*(mo-.5),o4=q*4;gv=gv<8?8:gv>230?230:gv;
  cd[o4]=gv*1.03;cd[o4+1]=gv;cd[o4+2]=gv*.94;cd[o4+3]=255;
  var hx=H[j*P+((i+1)%P)]-H[j*P+((i+P-1)%P)],hy=H[((j+1)%P)*P+i]-H[((j+P-1)%P)*P+i],nx=-hx*SN,ny=hy*SN,nl=1/Math.sqrt(nx*nx+ny*ny+1);
  bd[o4]=(nx*nl*.5+.5)*255;bd[o4+1]=(ny*nl*.5+.5)*255;bd[o4+2]=(nl*.5+.5)*255;bd[o4+3]=255}
 cg.putImageData(ci,0,0);bg.putImageData(bi,0,0);
 var tm=new THREE.CanvasTexture(cc),tb=new THREE.CanvasTexture(bc);tm.encoding=THREE.sRGBEncoding;[tm,tb].forEach(function(t){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=mob?4:8});
 var m=std({map:tm,normalMap:tb,normalScale:new THREE.Vector2(1,1),roughness:.97,metalness:0,vertexColors:true},.04);
 var gm=new THREE.Mesh(g,m);gm.frustumCulled=false;scene.add(gm);return gm})();


/* ---------- 近景の細かい地面（カメラの足元だけに重ねる。色の濃淡＋小さな凹凸の法線） ---------- */
var DK=0;
var detDisc=(function(){
 var P=mob?192:256,TL2=5,H=new Float32Array(P*P),r=K.mulberry32(515),i,j,k;
 for(j=0;j<P;j++)for(i=0;i<P;i++)H[j*P+i]=K.pfbm2(i/P*10,j/P*10,10,4)*.8+K.pfbm2(i/P*40,j/P*40,40,2)*.35;
 for(k=0;k<(mob?60:130);k++){var cx=r()*P,cy=r()*P,R=2+r()*r()*7,dp=.05+.09*R/9,rm=Math.ceil(R*1.5),dy,dx;
  for(dy=-rm;dy<=rm;dy++)for(dx=-rm;dx<=rm;dx++){var q=Math.sqrt(dx*dx+dy*dy)/R;if(q>1.5)continue;var hh=-dp*Math.pow(Math.max(0,1-q*q),1.3)+dp*.4*Math.exp(-(q-1)*(q-1)/.07),xx=((Math.round(cx)+dx)%P+P)%P,yy=((Math.round(cy)+dy)%P+P)%P;H[yy*P+xx]+=hh}}
 var cc=document.createElement('canvas'),bc=document.createElement('canvas');cc.width=cc.height=bc.width=bc.height=P;
 var cg=cc.getContext('2d'),bg=bc.getContext('2d'),ci=cg.createImageData(P,P),bi=bg.createImageData(P,P),cd=ci.data,bd=bi.data,SN=4.5,mn=1e9,mx=-1e9;
 for(i=0;i<P*P;i++){if(H[i]<mn)mn=H[i];if(H[i]>mx)mx=H[i]}
 for(j=0;j<P;j++)for(i=0;i<P;i++){var q2=j*P+i,h=(H[q2]-mn)/(mx-mn),gv=92+66*(h-.45),o4=q2*4;cd[o4]=gv*1.03;cd[o4+1]=gv;cd[o4+2]=gv*.94;cd[o4+3]=255;
  var hx=H[j*P+((i+1)%P)]-H[j*P+((i+P-1)%P)],hy=H[((j+1)%P)*P+i]-H[((j+P-1)%P)*P+i],nx=-hx*SN,ny=hy*SN,nl=1/Math.sqrt(nx*nx+ny*ny+1);
  bd[o4]=(nx*nl*.5+.5)*255;bd[o4+1]=(ny*nl*.5+.5)*255;bd[o4+2]=(nl*.5+.5)*255;bd[o4+3]=255}
 cg.putImageData(ci,0,0);bg.putImageData(bi,0,0);
 var tm=new THREE.CanvasTexture(cc),tb=new THREE.CanvasTexture(bc);tm.encoding=THREE.sRGBEncoding;[tm,tb].forEach(function(t){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=mob?4:8});
 var NR=16,NS=48,RR=52,pos=[],nor=[],uv=[],col=[],idx=[];
 for(i=0;i<=NR;i++){var rr=RR*Math.pow(i/NR,1.6);for(j=0;j<=NS;j++){var a=j/NS*PI*2,x=Math.cos(a)*rr,z=Math.sin(a)*rr;pos.push(x,0,z);nor.push(0,1,0);uv.push(x/TL2,z/TL2);col.push(1,1,1,.42*(1-ss(.25,1,i/NR)))}}
 for(i=0;i<NR;i++)for(j=0;j<NS;j++){var a0=i*(NS+1)+j,b0=a0+1,c0=a0+NS+1,d0=c0+1;idx.push(a0,b0,c0,b0,d0,c0)}
 var g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setAttribute('color',new THREE.Float32BufferAttribute(col,4));g.setIndex(idx);
 var m=std({map:tm,normalMap:tb,normalScale:new THREE.Vector2(.8,.8),roughness:1,metalness:0,vertexColors:true,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1},.04);
 var mesh2=new THREE.Mesh(g,m);mesh2.frustumCulled=false;mesh2.renderOrder=-5;mesh2.position.y=.02;scene.add(mesh2);
 return {m:mesh2,mat:m,tm:tm,tb:tb,TL:TL2}})();
function updDetail(){var c=camera.position,d=detDisc;d.m.position.set(c.x,.02,c.z);d.m.visible=c.y<40;
 d.mat.opacity=1-ss(10,38,c.y);d.tm.offset.set(c.x/d.TL,c.z/d.TL);d.tb.offset.copy(d.tm.offset)}

/* ---------- 岩（小さな石。影つき） ---------- */
(function(){
 var geo=new THREE.IcosahedronGeometry(1,1),p=geo.attributes.position;
 for(var i=0;i<p.count;i++){var x=p.getX(i),y=p.getY(i),z=p.getZ(i),h=hs(Math.round(x*50)*3.1+Math.round(y*50)*7.7+Math.round(z*50)*11.3),f=.72+.5*h;p.setXYZ(i,x*f,y*f*.8,z*f)}geo.computeVertexNormals();
 var N=mob?150:360,im=new THREE.InstancedMesh(geo,std({color:0x57544e,roughness:1,metalness:0,flatShading:true},.05),N),r=K.mulberry32(909),n=0,tr=0,m=new M4,q=new Qn,sc=new V3,pp=new V3;
 function inBase(x,z){return (x>138&&x<250&&z>-60&&z<12)||((x-120)*(x-120)+(z-44)*(z-44)<34*34)||(x>230&&x<600&&z>-38&&z<-14)||(x>10&&x<150&&z>-138&&z<-52)||(x>-72&&x<-44&&z>-16&&z<4)}
 while(n<N&&tr++<9000){var x=-120+r()*760,z=-250+r()*430;if(inBase(x,z))continue;var s=.22+Math.pow(r(),3)*1.7;
  pp.set(x,terrainH(x,z)+s*.3,z);q.setFromAxisAngle(UP,r()*6.28);sc.set(s*(1+r()*.5),s*(.6+.5*r()),s*(1+r()*.5));m.compose(pp,q,sc);im.setMatrixAt(n++,m)}
 im.count=n;im.frustumCulled=false;scene.add(im);cast(im)})();

/* ---------- 粉塵・砂ぼこりの小さな雲（薄い灰色の円。通常の合成） ---------- */
var dustCol=new Col(.62,.6,.56);
function makePuffs(n,col){var a=[];for(var i=0;i<n;i++){var s=new THREE.Sprite(new THREE.SpriteMaterial({map:K.glowTexture(),color:col||0xa09c92,transparent:true,opacity:0,depthWrite:false,fog:false}));s.visible=false;scene.add(s);a.push(s)}return a}
function puff(s,x,y,z,size,op){if(op<.004||size<=0){s.visible=false;return}s.visible=true;s.position.set(x,y,z);s.scale.set(size,size,1);s.material.opacity=op>.9?.9:op}

/* ---------- 経路（位置と向きは、時刻の関数） ---------- */
function makeRoute(wp){
 var n=wp.length,cum=[0],i,own={};for(i=1;i<n;i++)cum.push(cum[i-1]+Math.hypot(wp[i][1]-wp[i-1][1],wp[i][2]-wp[i-1][2]));
 return function(t,out){
  out=out||own;if(t<wp[0][0]){out.vis=false;out.x=wp[0][1];out.z=wp[0][2];out.yaw=wp[0][3];out.v=0;out.d=0;return out}
  out.vis=true;
  if(t>=wp[n-1][0]){var L=wp[n-1];out.x=L[1];out.z=L[2];out.yaw=L[3];out.v=0;out.d=cum[n-1];return out}
  var j=0;while(j<n-2&&t>=wp[j+1][0])j++;
  var a=wp[j],b=wp[j+1],u=(t-a[0])/(b[0]-a[0]),e=u*u*(3-2*u),dy=Math.atan2(Math.sin(b[3]-a[3]),Math.cos(b[3]-a[3])),ye=sst(u/.55);
  out.x=lerp(a[1],b[1],e);out.z=lerp(a[2],b[2],e);out.yaw=a[3]+dy*ye;out.v=6*u*(1-u)/(b[0]-a[0])*(cum[j+1]-cum[j]);out.d=lerp(cum[j],cum[j+1],e);return out}}
/* わだち：経路を一定の間隔で標本にして、通った分だけ見せる（描く本数を時刻で決める） */
function makeTrail(route,t0,t1,off,wd){
 var pts=[],tt,o={},p,prev=null;
 for(tt=t0;tt<=t1;tt+=.1){route(tt,o);if(!o.vis)continue;if(o.v<.8)continue;pts.push({t:tt,x:o.x,z:o.z,yaw:o.yaw})}
 var n=pts.length,pos=new Float32Array((n+1)*4*2*3),ix=[],k,s;
 for(k=0;k<n;k++){p=pts[k];var c=Math.cos(p.yaw),sn=-Math.sin(p.yaw),px=-sn,pz=c; /* 進行方向 (c,sn)、横 (-sn,c) */
  for(s=0;s<2;s++){var sg=s?1:-1,cx=p.x+px*off*sg,cz=p.z+pz*off*sg,o3=(k*4+s*2)*3;
   pos[o3]=cx-px*wd;pos[o3+1]=.07;pos[o3+2]=cz-pz*wd;pos[o3+3]=cx+px*wd;pos[o3+4]=.07;pos[o3+5]=cz+pz*wd}}
 /* 各標本は 2 本 × 2 点。前の標本とつなぐ四角を、標本 k ごとに 2 つ */
 var index=[];for(k=1;k<n;k++){if(pts[k].t-pts[k-1].t>.25)continue;for(s=0;s<2;s++){var a=(k-1)*4+s*2,b=k*4+s*2;index.push(a,a+1,b,b,a+1,b+1)}}
 var g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setIndex(index);
 var m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:0x1b1a18,transparent:true,opacity:.5,depthWrite:false,fog:false,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));
 m.frustumCulled=false;m.renderOrder=-2;scene.add(m);
 var per=[];for(k=1;k<n;k++)per.push(pts[k].t);
 return function(t){var c=0;while(c<per.length&&per[c]<=t)c++;/* c 個の区間 */var cnt=0,kk;for(kk=1;kk<=c&&kk<n;kk++){if(pts[kk].t-pts[kk-1].t>.25)continue;cnt+=12}m.geometry.setDrawRange(0,cnt)}}

/* ---------- 部品：履帯の模様など ---------- */
var trackTex=K.canvasTex(64,32,function(g,w,h){g.fillStyle='#1a1d1c';g.fillRect(0,0,w,h);g.fillStyle='#3a4140';for(var i=0;i<8;i++)g.fillRect(i*8,2,5,h-4);g.fillStyle='#0b0d0c';g.fillRect(0,0,w,3);g.fillRect(0,h-3,w,3)},{repeat:true});
trackTex.repeat.set(2,1);
function trackMat(){var t=trackTex.clone();t.needsUpdate=true;t.repeat.set(2,1);return {map:t,m:std({map:t,color:0xffffff,metalness:.4,roughness:.8},.5)}}
var panelTex=K.canvasTex(128,256,function(g,w,h){var gr=g.createLinearGradient(0,0,w,h);gr.addColorStop(0,'#0e2147');gr.addColorStop(.5,'#1a3a73');gr.addColorStop(1,'#0c1d40');g.fillStyle=gr;g.fillRect(0,0,w,h);
 g.strokeStyle='rgba(140,185,250,.55)';g.lineWidth=1.2;for(var i=0;i<=4;i++){g.beginPath();g.moveTo(i*w/4,0);g.lineTo(i*w/4,h);g.stroke()}for(i=0;i<=8;i++){g.beginPath();g.moveTo(0,i*h/8);g.lineTo(w,i*h/8);g.stroke()}
 g.strokeStyle='rgba(215,232,255,.85)';g.lineWidth=3;g.strokeRect(1.5,1.5,w-3,h-3)});
var wallTex=K.canvasTex(128,128,function(g,w,h){g.fillStyle='#cfd6d3';g.fillRect(0,0,w,h);g.strokeStyle='rgba(40,56,52,.55)';g.lineWidth=3;g.strokeRect(1.5,1.5,w-3,h-3);g.fillStyle='rgba(0,255,133,.5)';g.fillRect(8,h-14,w*.3,3);g.strokeStyle='rgba(40,56,52,.25)';g.lineWidth=1;g.beginPath();g.moveTo(0,h/2);g.lineTo(w,h/2);g.stroke()});
var wallMat=std({map:wallTex,metalness:.35,roughness:.5},.7);

/* ===================== 1. 着陸船 ===================== */
var LAND=new V3(-58,0,-6);
var lander=(function(){
 var g=new THREE.Group();g.position.copy(LAND);scene.add(g);
 var desc=cyl(3.2,2.3,mFoil,0,3.0,0,g,8);cast(desc,true);
 var bell=mesh(new THREE.CylinderGeometry(.6,1.75,1.6,20),mDark,0,1.35,0,g);
 var hot=mesh(new THREE.CircleGeometry(1.6,20),bas(0xe8f6ff,{transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}),0,.58,0,g);hot.rotation.x=PI/2;
 var hab=cyl(2.5,2.8,mHull,0,5.45,0,g,14);cast(hab,true);
 var dome=mesh(new THREE.SphereGeometry(2.5,20,8,0,PI*2,0,PI/2),mHull,0,6.85,0,g);dome.scale.y=.55;
 for(var k=0;k<5;k++){var a=-.7+k*.35;box(.9,.5,.1,bas(k%2?0xcfffe6:0xffd58a),Math.sin(a)*2.52,5.6,Math.cos(a)*2.52,g).rotation.y=a}
 cyl(3.24,.14,mAcc,0,2.2,0,g,8);
 [-1,1].forEach(function(s){sph(1.15,mFoil,0,3.0,s*3.85,g);cyl(.18,2.4,mDark,0,3.0,s*3.2,g).rotation.x=PI/2});
 var mast=cyl(.07,2.2,mDark,0,8.2,0,g);var dish=mesh(new THREE.SphereGeometry(.9,14,6,0,PI*2,0,.9),mHull,0,9.25,0,g);dish.rotation.x=.4;
 var rampG=new THREE.Group();rampG.position.set(3.2,1.95,0);g.add(rampG);var ramp=box(4.4,.16,2.6,mHull2,2.2,0,0,rampG);box(4.2,.05,.2,mAcc,2.2,.1,1.0,rampG);box(4.2,.05,.2,mAcc,2.2,.1,-1.0,rampG);
 var legs=[],foot=[];
 for(k=0;k<4;k++){var a2=PI/4+k*PI/2,cx=Math.cos(a2),cz=Math.sin(a2),A=new V3(cx*2.5,3.5,cz*2.5),B=new V3(cx*5.5,.3,cz*5.5),C=new V3(cx*3.1,1.7,cz*3.1),m1=box(.3,1,.3,mDark,0,0,0,g),m2=box(.18,1,.18,mSteel,0,0,0,g);
  setRod(m1,A,B,.34);setRod(m2,C,new V3(cx*4.9,.9,cz*4.9),.2);cyl(.95,.28,mDark,cx*5.6,.15,cz*5.6,g)}
 var nav=[glow(0x2dff9a,2.4,1,g,0,7.6,2.2),glow(0xff4a4a,2.2,1,g,0,7.6,-2.2),glow(0xffffff,2.6,1,g,0,9.6,0)];
 var pl=K.plume({length:20,radius:2.6,colors:[0xf2f9ff,0x9ed3ff,0x5b8cff]});pl.group.position.set(0,.5,0);pl.group.rotation.z=PI/2;g.add(pl.group);
 var bloom=mesh(new THREE.PlaneGeometry(1,1),bas(0xcfe6ff,{map:K.glowTexture(),transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),0,.12,0,scene);bloom.rotation.x=-PI/2;bloom.position.set(LAND.x,.14,LAND.z);bloom.renderOrder=1;
 var dust=makePuffs(mob?34:64),dd=dust.map(function(s,i){return{a:hs(i*3.1)*6.283,v:7+hs(i*7.7)*40,ts:S.touch-1.6+hs(i*1.9)*2.0,h:hs(i*5.3),sz:3+hs(i*9.1)*4}});
 return {g:g,pl:pl,bell:bell,hot:hot,rampG:rampG,nav:nav,bloom:bloom,dust:dust,dd:dd}
})();
function updLander(t){
 var L=lander,alt=t<S.touch?44*Math.pow(1-clamp(t/S.touch,0,1),2.1):0;
 L.g.position.y=alt;L.g.rotation.y=.2;
 var pw=t<S.touch-.5?1:clamp(1-(t-(S.touch-.5))/.9,0,1);if(t<0)pw=1;
 var plen=Math.min(1,.18+alt/26);L.pl.update(t,pw*(.35+.65*plen),1);
 L.hot.material.opacity=pw*.9;
 var gl=clamp(1-alt/46,0,1)*pw;L.bloom.visible=gl>.01;L.bloom.material.opacity=.85*gl;var bs=18+26*gl;L.bloom.scale.set(bs,bs,1);
 L.rampG.rotation.z=lerp(PI/2,-.5,sm((t-S.ramp[0])/(S.ramp[1]-S.ramp[0])));
 L.nav[0].material.opacity=.5+.5*Math.sin(t*4);L.nav[1].material.opacity=.5+.5*Math.sin(t*4+1.6);L.nav[2].material.opacity=Math.sin(t*6)>.7?1:.12;
 var i;for(i=0;i<L.dust.length;i++){var d=L.dd[i],a=t-d.ts;if(a<=0||a>9){L.dust[i].visible=false;continue}
  var r=d.v*Math.pow(a,.82)*.55+4,h=.5+d.h*3.2*(1-Math.exp(-a*1.1))+d.h*.6*a*.3;
  puff(L.dust[i],LAND.x+Math.cos(d.a)*r,h,LAND.z+Math.sin(d.a)*r,d.sz+4.6*(1-Math.exp(-a*.8))+a*.5,.38*Math.exp(-a/3.2)*sst(a/.4))}
}
var workLP=new V3;

/* ===================== 2. 配置・経路 ===================== */
var SPOT={A:new V3(-1,0,12),B:new V3(46,0,3.5),C:new V3(22,0,-17)},EXS={A:new V3(-8,0,12),B:new V3(40,0,3.5)};
var FURN=new V3(88,0,-8),HOP=new V3(74.5,0,6),TRAY=new V3(101.5,0,-1),PILE=new V3(140,0,15),PAD=new V3(120,0,44),PADR=22;
var R_EX=makeRoute([[5.4,-52,-5,-.37],[9.4,-8,12,0],[14.4,-8,12,0],[14.7,-8,12,.175],[15.8,40,3.5,.175],[15.95,40,3.5,0]]);
var R_H1=makeRoute([[5.4,-52,-1,0],[8.6,-30,6,0],[10.4,-15.7,12,PI],[14.4,-15.7,12,PI],[14.9,-15.7,12,.15],[16.0,66.5,6,0],[16.35,66.5,6,PI],[17.7,66.5,6,PI],[18.2,66.5,6,.1],[20.0,101,6.5,0],[20.9,101,6.5,0],[23.6,134,17,0],[24.9,134,17,0],[25.2,134,17,PI],[29.5,40,22,PI]]);
var R_H2=makeRoute([[12.8,-52,-3,0],[15.4,32.6,3.5,PI],[19.9,32.6,3.5,PI],[20.4,32.6,3.5,.1],[22.0,66.5,6,0],[22.1,66.5,6,PI],[23.0,66.5,6,PI],[23.3,66.5,6,.1],[28,20,16,PI]]);
var R_LV=makeRoute([[20.4,92,64,.6],[22.8,148,26,.6],[23.2,148,26,-.3],[26.5,205,40,-.3]]);
var _r1={},_r2={};
function wheelDust(pool,route,t,life,vmin){for(var i=0;i<pool.length;i++){var u=t/life+i/pool.length,k=Math.floor(u),ph=u-k,age=ph*life,o=route(t-age,_r2);
 if(!o.vis||o.v<vmin){pool[i].visible=false;continue}var sd=i*9.1+k*5.3,sp=clamp(o.v/14,0,1);
 puff(pool[i],o.x+(hs(sd)-.5)*3,.4+age*.9+hs(sd+1)*.5,o.z+(hs(sd+2)-.5)*3,2.4+age*2.6,.26*sp*(1-ph)*(1-ph))}}
function Emitter(n,life,size,col){var pool=makePuffs(n,col);return {pool:pool,upd:function(t,on,x,y,z,spread,up,op){
 for(var i=0;i<n;i++){if(on<=.01){pool[i].visible=false;continue}var u=t/life+i/n,k=Math.floor(u),ph=u-k,sd=i*17.3+k*3.7,a=hs(sd)*6.283,r=(.3+hs(sd+1.1))*spread*ph;
  puff(pool[i],x+Math.cos(a)*r,y+up*ph*(1-.4*ph)*(.6+hs(sd+2.2)),z+Math.sin(a)*r,size*(.5+ph*1.4),op*on*(1-ph)*(1-ph))}}}}

/* ===================== 3. 掘削車 ===================== */
var exc=(function(){
 var g=new THREE.Group();scene.add(g);var tm=trackMat();
 cast(box(5.4,1,1.15,tm.m,0,.5,1.45,g),true);cast(box(5.4,1,1.15,tm.m,0,.5,-1.45,g),true);
 [-1,1].forEach(function(s){[-2.2,0,2.2].forEach(function(x){cyl(.5,1.22,mDark,x,.55,s*1.45,g,12).rotation.x=PI/2})});
 cast(box(4.6,.9,2.9,mHull2,0,1.3,0,g),true);
 var tur=new THREE.Group();tur.position.set(0,1.75,0);g.add(tur);
 cast(box(3.7,1.5,2.5,mHull,-.3,.78,0,tur),true);cast(box(1.6,1.4,1.8,mHull,1.25,1.0,0,tur),true);
 box(.06,.85,1.5,bas(0x9ff5dc),2.06,1.1,0,tur);box(3.0,.14,.2,mAcc,-.4,1.2,1.26,tur);box(1.4,.5,2.2,mDark,-1.9,1.6,0,tur);
 var beac=glow(0xffb55a,3.4,1,tur,-.6,2.2,.9);
 var boom=box(1,1,1,mHull,0,0,0,tur),stick=box(1,1,1,mDark,0,0,0,tur),bucket=new THREE.Group();tur.add(bucket);
 var bk=box(1.5,.2,1.7,mSteel,.6,-.15,0,bucket);box(.2,1.0,1.7,mSteel,-.1,.3,0,bucket);[-.85,.85].forEach(function(z){box(1.4,.9,.14,mSteel,.5,.2,z,bucket)});
 var jE=sph(.42,mDark,0,0,0,tur),jS=sph(.5,mDark,1.3,1.9,0,tur);
 var wl=glow(0xffc470,9,0,tur,2.4,.6,0);
 var P={ex:0,ey:0,hx:0,hy:0};
 return {g:g,tur:tur,boom:boom,stick:stick,bucket:bucket,jE:jE,tm:tm,wl:wl,beac:beac,P:P}
})();
var _A=new V3,_B=new V3;
function excCycle(t,tsA,dur){var fd=sm(Math.min((t-tsA)/.9,(tsA+dur-t)/.9)),p=(((t-tsA)/3.6)%1+1)%1,tx,ty,yaw,curl;
 if(p<.28){var u=p/.28;tx=lerp(7.2,5.0,u);ty=lerp(-2.8,-3.9,sm(Math.min(1,u*3)));yaw=0;curl=lerp(.3,-.9,u)}
 else if(p<.5){var u2=sm((p-.28)/.22);tx=lerp(5.0,3.6,u2);ty=lerp(-3.9,-.8,u2);yaw=PI*u2;curl=-.9}
 else if(p<.6){tx=3.6;ty=-.8;yaw=PI;curl=lerp(-.9,.9,(p-.5)/.1)}
 else if(p<.88){var u3=sm((p-.6)/.28);tx=lerp(3.6,7.2,u3);ty=lerp(-.8,-2.8,u3);yaw=PI*(1-u3);curl=lerp(.9,.3,u3)}
 else{tx=7.2;ty=-2.8;yaw=0;curl=.3}
 return {fd:fd,p:p,tx:lerp(6.2,tx,fd),ty:lerp(-1.4,ty,fd),yaw:yaw*fd,curl:lerp(.2,curl,fd),dig:fd*(p<.28?1:0),dump:fd*(p>=.5&&p<.62?1:0)}}
function updExc(t){
 var o=R_EX(t),e=exc;e.g.visible=o.vis;if(!o.vis)return null;
 e.g.position.set(o.x,0,o.z);yawQ(e.g.quaternion,o.yaw);e.tm.map.offset.x=-o.d/5.4*2;
 var c=null;if(t>=S.digA[0]&&t<S.digA[1])c=excCycle(t,S.digA[0],S.digA[1]-S.digA[0]);else if(t>=S.digB[0]&&t<S.digB[1])c=excCycle(t,S.digB[0],S.digB[1]-S.digB[0]);
 if(!c)c={fd:0,p:0,tx:6.2,ty:-1.4,yaw:0,curl:.2,dig:0,dump:0};
 e.tur.rotation.y=c.yaw;
 ik2(4.6,3.8,c.tx,c.ty,1,e.P);var S0x=1.3,S0y=1.9;
 _A.set(S0x,S0y,0);_B.set(S0x+e.P.ex,S0y+e.P.ey,0);setRod(e.boom,_A,_B,.55,.7);e.jE.position.copy(_B);
 _A.copy(_B);_B.set(S0x+e.P.hx,S0y+e.P.hy,0);setRod(e.stick,_A,_B,.38,.5);
 var sa=Math.atan2(e.P.hy-e.P.ey,e.P.hx-e.P.ex);e.bucket.position.copy(_B);e.bucket.rotation.z=sa-.5+c.curl;
 var on=c.fd>.3&&c.dig>0;e.wl.material.opacity=clamp((t-S.digA[0]+.5)/1.2,0,1)*(t<S.digB[1]?1:0)*(c.fd>.01?.85:0)*(.75+.25*Math.sin(t*9));e.beac.material.opacity=Math.sin(t*5)>0?1:.2;
 c.o=o;return c}

/* ===================== 4. 運搬車 ===================== */
function makeHauler(){
 var g=new THREE.Group();scene.add(g);var wheels=[];
 cast(box(7.6,.7,2.7,mDark,0,1.15,0,g),true);
 [-2.6,0,2.6].forEach(function(x){[-1,1].forEach(function(s){var w=cyl(.95,.9,mDark,x,.95,s*1.55,g,14);w.rotation.x=PI/2;wheels.push(w);cyl(.4,.95,mSteel,x,.95,s*1.55,g,10).rotation.x=PI/2})});
 cast(box(2.3,2.0,2.5,mHull,3.0,2.4,0,g),true);box(.06,1.0,2.1,bas(0x9ff5dc),4.17,2.7,0,g);box(1.2,.16,2.4,mAcc,3.0,3.45,0,g);
 var bedG=new THREE.Group();bedG.position.set(-3.7,1.6,0);g.add(bedG);
 var bed=box(6.0,1.3,2.8,mHull2,3.0,.65,0,bedG);cast(bed,true);box(5.6,.15,2.5,mDark,3.0,1.35,0,bedG);
 var heap=sph(1,std({color:0x7a766e,roughness:1,flatShading:true},.05),3.0,1.3,0,bedG);heap.scale.set(2.5,.01,1.15);
 var ing=[];for(var i=0;i<3;i++){var m=box(3.6,.34,.62,std({color:0x8c9390,metalness:.8,roughness:.4,emissive:0xff7a2a,emissiveIntensity:0},.8),3.0,1.5+i*.36,-.8+i*.8,bedG);m.visible=false;ing.push(m)}
 var head=glow(0xfff0d0,4,.9,g,4.3,2.7,.9),lamp=glow(0xffc470,16,0,g,5,.8,0);
 return {g:g,wheels:wheels,bedG:bedG,heap:heap,ing:ing,head:head,lamp:lamp}}
var h1=makeHauler(),h2=makeHauler();
function tiltOf(t,w){return w[0]>t||t>w[1]+.4?0:Math.min(sm((t-w[0])/.5),sm((w[1]+.4-t)/.4))*.62}
function loadA(t){return t<S.ldA[0]?0:(t<S.ldA[1]?(t-S.ldA[0])/(S.ldA[1]-S.ldA[0]):(t<S.dumpA[0]?1:(t<S.dumpA[1]?1-sm((t-S.dumpA[0]-.3)/(S.dumpA[1]-S.dumpA[0]-.3)):0)))}
function loadB(t){return t<S.ldB[0]?0:(t<S.ldB[1]?(t-S.ldB[0])/(S.ldB[1]-S.ldB[0]):(t<S.dumpB[0]?1:(t<S.dumpB[1]?1-sm((t-S.dumpB[0]-.2)/(S.dumpB[1]-S.dumpB[0]-.2)):0)))}
function updHauler(H,route,t,load,tilt,beams,hot){
 var o=route(t);H.g.visible=o.vis;if(!o.vis)return o;
 H.g.position.set(o.x,0,o.z);yawQ(H.g.quaternion,o.yaw);H.bedG.rotation.z=tilt;
 for(var i=0;i<H.wheels.length;i++)H.wheels[i].rotation.z=-o.d/.95;
 var hv=load>.02;H.heap.visible=hv;if(hv)H.heap.scale.set(2.6,.12+.95*load,1.2);
 for(i=0;i<3;i++){H.ing[i].visible=i<beams;H.ing[i].material.emissiveIntensity=hot*1.2}
 H.lamp.material.opacity=(t>8&&t<30?.5:.3)*(o.v>2?1:.5);return o}

/* ===================== 5. 精錬炉・投入口・インゴット ===================== */
var furnace=(function(){
 var g=new THREE.Group();g.position.copy(FURN);scene.add(g);
 cast(box(15,1.2,10.5,mDark,0,.6,0,g));
 var seamM=bas(0xff8a2a),drums=[],seams=[],i;
 for(i=0;i<4;i++){var d=cyl(3.1-.08*i,2.9,mFurn,0,2.65+i*3,0,g,20);cast(d);drums.push(d)}
 for(i=0;i<=4;i++)seams.push(cyl(3.2,.34,seamM,0,1.2+i*3,0,g,20));
 for(i=0;i<4;i++)for(var k=0;k<10;k++){var a=k*PI/5+.1+i*.08;box(.2,2.3,.34,seamM,Math.sin(a)*(3.08-.08*i),2.65+i*3,Math.cos(a)*(3.08-.08*i),g).rotation.y=a}
 var cap=cyl(1,2.1,mFurn,0,14.4,0,g,20);cap.geometry=new THREE.CylinderGeometry(1.1,3.0,2.1,20);cap.scale.set(1,1,1);cast(cap);
 var stack=cyl(.7,9,mDark,-.8,19,.8,g,10);cast(stack);var top=glow(0xff9a40,9,0,g,-.8,23.8,.8),topCore=glow(0xffffff,3.4,0,g,-.8,23.8,.8);
 var halo=[];for(i=0;i<5;i++)halo.push(glow(0xff7a28,8,0,g,0,1.2+i*3,3.6));
 var spout=box(3.4,.9,1.3,mDark,4.8,2.6,2.2,g),flow=box(.5,1,.5,bas(0xffa040),6.4,1.2,2.2,g);flow.visible=false;
 var flowGl=glow(0xffa040,5,0,g,6.4,.9,2.2);
 /* 投入口（運搬車が荷を空ける）と、炉の上へ運ぶ昇降路 */
 var hop=new THREE.Group();hop.position.copy(HOP);scene.add(hop);
 var fun=mesh(new THREE.CylinderGeometry(3.4,1.3,2.2,16,1,true),mHull2,0,3.4,0,hop);fun.material.side=THREE.DoubleSide;cast(fun);
 [[-2,-2],[2,-2],[-2,2],[2,2]].forEach(function(p){cyl(.22,2.3,mDark,p[0],1.15,p[1],hop,8)});
 var fill=sph(1,std({color:0x7a766e,roughness:1,flatShading:true},.05),0,4.1,0,hop);fill.scale.set(2.8,.01,2.8);
 var lift=box(1,1,1,mDark,0,0,0,scene);_A.set(HOP.x+1.5,1.3,HOP.z-.5);_B.set(FURN.x-2.6,14.4,FURN.z+1.2);setRod(lift,_A,_B,1.0,1.3);cast(lift);
 var rail=box(1,1,1,mAcc,0,0,0,scene);_A.set(HOP.x+1.5,1.6,HOP.z-1.2);_B.set(FURN.x-2.9,14.5,FURN.z+.4);setRod(rail,_A,_B,.14,.14);
 var chute=box(4.6,.5,1.6,mDark,9.4,.95,2.2,g);chute.rotation.z=-.3;
 var tray=box(13,.5,2.6,mDark,TRAY.x-FURN.x+.5,.25,TRAY.z-FURN.z,g);cast(tray);
 var ingots=[];for(i=0;i<4;i++){var m=box(3.2,.42,.78,std({color:0x8c9390,metalness:.8,roughness:.4,emissive:0xff7a2a,emissiveIntensity:0},.8),0,0,0,scene);m.visible=false;ingots.push(m)}
 return {g:g,seamM:seamM,halo:halo,top:top,topCore:topCore,flow:flow,flowGl:flowGl,fill:fill,ingots:ingots}
})();
function furnLit(t){if(t<S.furn)return 0;var up=clamp((t-S.furn)/1.3,0,1);return t<S.furnOff?up:lerp(1,.72,sm((t-S.furnOff)/2))*up}
function updFurnace(t){
 var F=furnace,f=furnLit(t),fl=f*(.88+.07*Math.sin(t*13)+.05*Math.sin(t*31+1)),ig=t-S.furn,flash=ig>0&&ig<1.8?Math.exp(-Math.pow((ig-.6)/.3,2)):0;
 F.seamM.color.setRGB(.12+.86*fl+flash*.14,.04+.31*fl+flash*.3,.015+.03*fl+flash*.14);if(f<=0)F.seamM.color.setRGB(.12,.1,.09);
 F.halo.forEach(function(h,i){h.material.opacity=(.17*fl+.2*flash)*(.7+.3*Math.sin(t*7+i))});
 F.top.material.opacity=fl*.9;F.topCore.material.opacity=fl*(.6+.4*Math.sin(t*20));
 furL.position.set(FURN.x+3,5,FURN.z+11);furL.intensity=fl*.8+flash*1.1;
 var pour=0;for(var i=0;i<4;i++){var tb=S.beamOut[i];if(t>=tb&&t<tb+.7)pour=Math.max(pour,sst((t-tb)/.12)*(1-sst((t-tb-.45)/.25)))}
 F.flow.visible=pour>.02;F.flow.scale.set(.5*pour+.1,2.2*pour+.1,.5*pour+.1);F.flowGl.material.opacity=pour*.9;
 var fill=t<S.dumpA[0]?0:t<S.dumpB[1]+.8?clamp((t-S.dumpA[0])/1.2,0,1)*(1-sm((t-S.dumpA[1]-1)/2.5))+clamp((t-S.dumpB[0])/.8,0,1)*.6*(1-sm((t-S.dumpB[1]-1)/2.2)):0;
 F.fill.scale.y=.01+.9*clamp(fill,0,1);F.fill.visible=fill>.02;
 /* インゴット：注ぎ口から皿へ滑り出る。熱い橙から冷えていく。20.2 秒に運び出される */
 for(i=0;i<4;i++){var m=F.ingots[i],tb2=S.beamOut[i],a=t-tb2,vis=a>=0&&t<20.2+(i>0?.2:0)+(i>2?.2:0);m.visible=vis;if(!vis)continue;
  var u=sm(a/.9);m.position.set(FURN.x+lerp(6.4,TRAY.x-FURN.x-2.4+i*3.4,u),lerp(1.6,.78,u),FURN.z+lerp(2.2,TRAY.z-FURN.z,u));m.rotation.z=lerp(-.25,0,u);
  m.material.emissiveIntensity=2.2*Math.exp(-a/2.6)}
 return f}
function pileCount(t){var n=0;if(t>=23.4)n++;if(t>=S.unload[0])n+=Math.round(3*clamp((t-S.unload[0])/(S.unload[1]-S.unload[0]),0,1));if(t>=25.0)n=Math.max(0,n-Math.floor((t-25.0)/.3));return n}
/* 積まれたインゴット（骨組みの手前）。数は pileCount */
var pile=[];(function(){for(var i=0;i<6;i++){var m=box(3.4,.4,.8,mSteel,PILE.x+((i%3)-1)*1.0,.2+Math.floor(i/3)*.42,PILE.z+((i%3)-1)*.4,scene);m.rotation.y=(i%3-1)*.15;m.visible=false;pile.push(m);cast(m,true)}})();

/* ===================== 6. 穴・盛り土・資源の光・点検機 ===================== */
var glowTex=K.glowTexture();
function ringTexture(){return K.canvasTex(128,128,function(g,w,h){var r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,255,255,0)');r.addColorStop(.72,'rgba(255,255,255,0)');r.addColorStop(.86,'rgba(255,255,255,.95)');r.addColorStop(.93,'rgba(255,255,255,.3)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,w,h)},{linear:true})}
var ringTex=ringTexture();
function flatDisc(tex,col,op,add,x,z,s,order){var m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:tex,color:col,transparent:true,opacity:op,depthWrite:false,fog:false,blending:add?THREE.AdditiveBlending:THREE.NormalBlending,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));
 m.rotation.x=-PI/2;m.position.set(x,.1,z);m.scale.set(s,s,1);m.renderOrder=order==null?1:order;scene.add(m);return m}
var pits=[SPOT.A,SPOT.B].map(function(sp,i){
 var m=new THREE.Mesh(new THREE.CircleGeometry(1,28),new THREE.MeshBasicMaterial({color:0x040506,transparent:true,opacity:.9,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));m.rotation.x=-PI/2;m.position.set(sp.x,.09,sp.z);m.renderOrder=-3;m.visible=false;scene.add(m);
 var lip=new THREE.Mesh(new THREE.RingGeometry(.9,1.12,28),new THREE.MeshBasicMaterial({color:0xc8c2b4,transparent:true,opacity:.0,depthWrite:false,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2.5,polygonOffsetUnits:-2.5}));lip.rotation.x=-PI/2;lip.position.set(sp.x,.1,sp.z);lip.renderOrder=-3;scene.add(lip);
 var heap=sph(1,std({color:0x77736b,roughness:1,flatShading:true},.05),sp.x+1.5,.0,sp.z-4.2,scene);heap.scale.set(.01,.01,.01);cast(heap,true);
 var spot=flatDisc(ringTex,0x57ffd8,0,true,sp.x,sp.z,9,2);
 return {m:m,lip:lip,heap:heap,spot:spot,sp:sp}});
var spotC=flatDisc(ringTex,0x57ffd8,0,true,SPOT.C.x,SPOT.C.z,9,2);
function updPits(t){
 var tsc=function(x){return S.sweep[0]+(x+44)/(52+44)*(S.sweep[1]-S.sweep[0])},dig=[[S.digA[0],S.digA[1]],[S.digB[0],S.digB[1]]];
 pits.forEach(function(P,i){var u=clamp((t-dig[i][0])/(dig[i][1]-dig[i][0]),0,1),sc=tsc(P.sp.x),a=sm((t-sc)/.6)*(.7+.3*Math.sin(t*3+P.sp.x))*(t<dig[i][0]?1:1-sm((t-dig[i][0])/.5));
  P.spot.material.opacity=a;P.spot.scale.set(9+1.2*Math.sin(t*2),9+1.2*Math.sin(t*2),1);
  P.m.visible=u>0;P.m.scale.set(2.4+7.6*sm(u),1.8+3.2*sm(u),1);P.lip.material.opacity=.35*sm(u*4);P.lip.scale.set(2.4+7.6*sm(u),1.8+3.2*sm(u),1);
  var hu=sm(u);P.heap.scale.set(.01+2.6*hu,.01+1.1*hu,.01+2.2*hu);P.heap.position.y=.2*hu});
 spotC.material.opacity=sm((t-tsc(SPOT.C.x))/.6)*(.55+.3*Math.sin(t*3))*(1-sm((t-44)/1.5)*.0);spotC.scale.set(9,9,1)}
var insp=(function(){
 var g=new THREE.Group();scene.add(g);
 var body=cyl(1.1,.5,mHull,0,0,0,g,16);cast(body,true);var dm=mesh(new THREE.SphereGeometry(.8,14,6,0,PI*2,0,PI/2),mHull2,0,.2,0,g);
 var rots=[];[-1,1].forEach(function(s){[-1,1].forEach(function(u){var r=cyl(.7,.06,bas(0xa7fff0,{transparent:true,opacity:.5}),s*1.7,.2,u*1.7,g,16);rots.push(r);box(1.6,.1,.1,mDark,s*.85,.1,u*.85,g).rotation.y=s*u*.8})});
 var lamp=glow(0x7dffe2,3.2,1,g,0,-.4,0);
 var cone=mesh(new THREE.ConeGeometry(5.5,1,28,1,true),new THREE.MeshBasicMaterial({color:0x7dffe2,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false}),0,0,0,scene);
 var ring=flatDisc(ringTex,0xaaffee,0,true,0,0,13,2);
 return {g:g,rots:rots,lamp:lamp,cone:cone,ring:ring}})();
var KIN=[[4.9,-52,6,-4],[5.6,-44,9,2],[9.4,52,10,4],[10.4,24,11,0],[15,40,11,-2],[18,70,12,2],[21.2,120,13,10],[23,140,14,10],[30,152,16,12],[34,165,16,6],[39,190,16,0],[60,190,16,0]];
function inspPos(t,o){var n=KIN.length;if(t<KIN[0][0])return false;if(t>=KIN[n-1][0]){o.x=KIN[n-1][1];o.y=KIN[n-1][2];o.z=KIN[n-1][3];return true}
 for(var j=0;j<n-1;j++)if(t<KIN[j+1][0]){var a=KIN[j],b=KIN[j+1],e=sm((t-a[0])/(b[0]-a[0]));o.x=lerp(a[1],b[1],e);o.y=lerp(a[2],b[2],e);o.z=lerp(a[3],b[3],e);o.vx=(b[1]-a[1])/(b[0]-a[0])*6*e*(1-e);return true}}
var _ip={};
function updInsp(t){
 var I=insp,ok=inspPos(t,_ip);I.g.visible=ok;if(!ok){I.cone.visible=false;I.ring.visible=false;return null}
 var hy=_ip.y+Math.sin(t*1.7)*.25;I.g.position.set(_ip.x,hy,_ip.z);I.g.rotation.z=clamp((_ip.vx||0)*.02,-.3,.3);
 I.rots.forEach(function(r){r.visible=false})   /* 真空：回転翼は描かない */
 var sw=(t>=S.sweep[0]&&t<S.sweep[1]+.4)?Math.min(sm((t-S.sweep[0])/.4),sm((S.sweep[1]+.4-t)/.4)):0,lv=(t>21&&t<23.2)?Math.min(sm((t-21)/.4),sm((23.2-t)/.4)):0,sc=Math.max(sw,lv);
 I.cone.visible=sc>.01;I.ring.visible=sc>.01;
 if(sc>.01){I.cone.position.set(_ip.x,hy/2,_ip.z);I.cone.scale.set(1,hy,1);I.cone.material.opacity=.13*sc;I.ring.position.set(_ip.x,.1,_ip.z);I.ring.material.opacity=.8*sc;var rs=11+2*Math.sin(t*6);I.ring.scale.set(rs,rs,1)}
 I.lamp.material.opacity=.6+.4*Math.sin(t*5);
 return _ip}

/* ===================== 7. 発着場・整地車・標識灯 ===================== */
var padTex=K.canvasTex(512,512,function(g,w,h){var r=g.createRadialGradient(256,256,0,256,256,256);r.addColorStop(0,'#aeb0aa');r.addColorStop(.9,'#9d9f99');r.addColorStop(1,'#82847f');g.fillStyle=r;g.fillRect(0,0,w,h);
 g.strokeStyle='rgba(0,255,133,.7)';g.lineWidth=5;g.beginPath();g.arc(256,256,238,0,7);g.stroke();g.lineWidth=3;g.beginPath();g.arc(256,256,150,0,7);g.stroke();
 g.lineWidth=14;g.strokeStyle='rgba(215,255,235,.85)';g.beginPath();g.moveTo(206,196);g.lineTo(206,316);g.moveTo(306,196);g.lineTo(306,316);g.moveTo(206,256);g.lineTo(306,256);g.stroke();
 g.strokeStyle='rgba(30,40,36,.25)';g.lineWidth=2;for(var k=0;k<4;k++){g.beginPath();g.arc(256,256,60+k*40,0,7);g.stroke()}});
var pad=new THREE.Mesh(new THREE.CircleGeometry(1,64),std({map:padTex,roughness:.85,metalness:.1,polygonOffset:true,polygonOffsetFactor:-1.5,polygonOffsetUnits:-1.5,transparent:false},.2));
pad.rotation.x=-PI/2;pad.position.set(PAD.x,.045,PAD.z);pad.scale.set(.01,.01,1);pad.renderOrder=-4;scene.add(pad);
var NB=mob?20:28,beacons=new THREE.InstancedMesh(new THREE.CylinderGeometry(.28,.34,1.0,8),mAcc,NB),beacG=[];
(function(){var m=new M4,c=new Col(0,0,0);for(var i=0;i<NB;i++){var a=i/NB*PI*2;m.makeTranslation(PAD.x+Math.cos(a)*(PADR-1),.5,PAD.z+Math.sin(a)*(PADR-1));beacons.setMatrixAt(i,m);beacons.setColorAt(i,c);
 var gg=glow(0x00ff85,6,0,scene,PAD.x+Math.cos(a)*(PADR-1),1.2,PAD.z+Math.sin(a)*(PADR-1));beacG.push(gg)}beacons.frustumCulled=false;scene.add(beacons)})();
var lev=(function(){
 var g=new THREE.Group();scene.add(g);var wheels=[];
 cast(box(4.6,1.2,2.8,mHull,0,1.5,0,g),true);cast(box(1.7,1.3,2.0,mHull,-.7,2.65,0,g),true);box(.06,.8,1.7,bas(0x9ff5dc),.15,2.75,0,g);box(4.2,.14,.2,mAcc,0,1.4,1.42,g);
 [-1.5,1.6].forEach(function(x){[-1,1].forEach(function(s){var w=cyl(1.05,.95,mDark,x,1.05,s*1.6,g,14);w.rotation.x=PI/2;wheels.push(w);cyl(.45,1,mSteel,x,1.05,s*1.6,g,10).rotation.x=PI/2})});
 var blade=box(.35,1.3,4.2,mFoil,3.1,.95,0,g);cast(blade,true);box(.8,.3,.3,mDark,2.6,1.3,1.6,g);box(.8,.3,.3,mDark,2.6,1.3,-1.6,g);
 glow(0xffc470,3.6,1,g,2.0,2.3,.9);var lamp=glow(0xffc470,14,.4,g,3.4,.8,0);
 return {g:g,wheels:wheels,lamp:lamp}})();
function updLev(t){var o=R_LV(t),L=lev;L.g.visible=o.vis;if(!o.vis)return o;L.g.position.set(o.x,0,o.z);yawQ(L.g.quaternion,o.yaw);L.wheels.forEach(function(w){w.rotation.z=-o.d/1.05});return o}
function updPad(t){var u=sm((t-20.6)/2.9);pad.visible=u>.01;pad.scale.set(PADR*u+.01,PADR*u+.01,1);
 var c=new Col();for(var i=0;i<NB;i++){var on=sst((t-(S.lev[1]-.4+i*.075))/.3),fl=on*(.8+.2*Math.sin(t*5+i));c.setRGB(.05*fl+.03,1.0*fl+.07,.55*fl+.05);beacons.setColorAt(i,c);beacG[i].material.opacity=.85*on*(.75+.25*Math.sin(t*4+i*.7))}
 beacons.visible=t>S.lev[1]-.5;beacons.instanceColor.needsUpdate=true}

/* ===================== 8. 骨組み・建設ドローン・外板・窓・タンク ===================== */
var HXc=[157,175,194,213,232],HHc=[20,20,20,32,32],ZF=-12,ZB=-40,MEM=[];
function addMem(a,b,w,tp,k,bay,face){var A=new V3(a[0],a[1],a[2]),B=new V3(b[0],b[1],b[2]),d=new V3().subVectors(B,A);MEM.push({a:A,b:B,len:d.length(),w:w,tp:tp,k:k,bay:bay==null?-1:bay,face:face||'',q:new Qn().setFromUnitVectors(UP,d.clone().normalize())})}
(function(){var i,k,b,list=[],colT={};
 for(i=0;i<5;i++)[ZF,ZB].forEach(function(z,j){var tp=25.2+.42*(i*2+j);colT[i+'_'+j]=tp;addMem([HXc[i],0,z],[HXc[i],HHc[i],z],.9,tp,'c',-1,'')});
 function L(a,bb,w,kind,bay,face){list.push({a:a,b:bb,w:w,k:kind,bay:bay,face:face})}
 var lv=function(bb){return bb<3?[0,10,20]:[0,10.67,21.33,32]};
 for(b=0;b<4;b++){var xa=HXc[b],xb=HXc[b+1],h=lv(b);
  [ZF,ZB].forEach(function(z,fj){var fc=fj===0?'f':'k';
   for(k=1;k<h.length;k++)L([xa,h[k],z],[xb,h[k],z],.6,'b',b,fc);
   for(k=0;k<h.length-1;k++){if(fj===0){L([xa,h[k],z],[xb,h[k+1],z],.4,'r',b,fc);L([xb,h[k],z],[xa,h[k+1],z],.4,'r',b,fc)}
    else{var fl=(k+b)%2;L(fl?[xa,h[k],z]:[xb,h[k],z],fl?[xb,h[k+1],z]:[xa,h[k+1],z],.4,'r',b,fc)}}})}
 for(i=0;i<5;i++){var ys=i<3?[10,20]:[10.67,21.33,32];ys.forEach(function(y){L([HXc[i],y,ZF],[HXc[i],y,ZB],.55,'x',Math.min(i,3),'x')})}
 list.sort(function(p,q){return p.bay-q.bay||Math.min(p.a[1],p.b[1])-Math.min(q.a[1],q.b[1])});
 list.forEach(function(m,n){var bay=Math.max(0,Math.min(m.bay,3)),ct=Math.max(colT[bay+'_0'],colT[bay+'_1'],colT[(bay+1)+'_0'],colT[(bay+1)+'_1']);addMem(m.a,m.b,m.w,Math.max(26.2+n*.073,ct+.35),m.k,m.bay,m.face)})})();
var memMat=std({color:0x8e9b98,metalness:.75,roughness:.42},1.1),memIM=new THREE.InstancedMesh(UB,memMat,MEM.length);memIM.frustumCulled=false;scene.add(memIM);cast(memIM,true);
/* 基礎の板 */
var FOOT=[];(function(){var ft=[22.4,23.2,22.9,23.7,24.4];for(var i=0;i<5;i++)[ZF,ZB].forEach(function(z,j){FOOT.push({x:HXc[i],z:z,t:ft[i]+j*.15})})})();
var footIM=new THREE.InstancedMesh(UB,std({color:0x59635f,metalness:.6,roughness:.6},.8),FOOT.length);footIM.frustumCulled=false;scene.add(footIM);cast(footIM,true);
/* ドローン */
var NDR=6,TD=[[],[],[],[],[],[]],DRK=[];
(function(){var order=MEM.map(function(m,i){return i}).sort(function(a,b){return MEM[a].tp-MEM[b].tp}),offs=[new V3(-.4,1.0,.9),new V3(.4,1.2,1.1),new V3(0,.9,.8),new V3(-.6,1.1,1.0),new V3(.6,1.0,.9),new V3(0,1.3,1.2)];
 order.forEach(function(mi,k){TD[k%NDR].push(mi)});
 for(var d=0;d<NDR;d++){var kf=[{t:23.8,p:new V3(PILE.x-6+d*3,6+d,PILE.z+4)}];
  TD[d].forEach(function(mi){var m=MEM[mi];kf.push({t:m.tp-.6,p:m.a.clone().add(offs[d])});kf.push({t:m.tp+.55,p:m.b.clone().add(offs[d])})});
  var last=kf[kf.length-1];kf.push({t:last.t+2.2,p:new V3(185+d*12,.6,-4)});kf.push({t:200,p:new V3(185+d*12,.6,-4)});DRK.push(kf)}})();
var drones=[0,1,2,3,4,5].map(function(d){var g=new THREE.Group();scene.add(g);var rots=[];
 cast(cyl(.75,.3,mHull,0,0,0,g,14),true);box(1.6,.12,.2,mDark,0,.05,0,g);box(.2,.12,1.6,mDark,0,.05,0,g);
 /* 月には空気が無いので回転翼は無い：梁の上を這う／地面を走る組立ロボット。小さな車輪と作業灯の箱 */
 [[1,1],[1,-1],[-1,1],[-1,-1]].forEach(function(s){var w=cyl(.3,.34,mDark,s[0]*.85,-.12,s[1]*.7,g,10);w.rotation.z=PI/2});
 box(.9,.35,.9,mDark,0,.42,0,g);
 var beam=box(3.4,.28,.28,mSteel,0,-1.1,0,g);beam.visible=false;
 var lamp=glow(0x7dffd0,3.4,1,g,0,-.35,0),strobe=glow(0xffffff,2.6,1,g,0,.5,0),weld=glow(0xc8ecff,9,0,scene),weld2=glow(0xffffff,3.6,0,scene);
 return {g:g,rots:rots,beam:beam,lamp:lamp,strobe:strobe,weld:weld,weld2:weld2}});
function dronePos(d,t,o){var kf=DRK[d],n=kf.length,j=0;if(t<=kf[0].t){o.copy(kf[0].p);return o}while(j<n-2&&t>=kf[j+1].t)j++;var a=kf[j],b=kf[j+1],u=sm((t-a.t)/(b.t-a.t));o.lerpVectors(a.p,b.p,u);return o}
var _dp=new V3,_dq=new V3;
function updFrame(t){
 var i,m,g,u;
 for(i=0;i<MEM.length;i++){m=MEM[i];g=sst((t-(m.tp-.4))/.85);
  if(g<=.001){_m.makeScale(0,0,0)}else{_v1.copy(m.a).addScaledVector(_dq.subVectors(m.b,m.a),g*.5);_m.compose(_v1,m.q,_c1v.set(m.w,m.len*g,m.w))}
  memIM.setMatrixAt(i,_m)}
 memIM.instanceMatrix.needsUpdate=true;
 for(i=0;i<FOOT.length;i++){var f=FOOT[i];g=sst((t-f.t)/.5);if(g<=.001)_m.makeScale(0,0,0);else _m.compose(_v1.set(f.x,.28,f.z),_qI,_c1v.set(3.6*g,.56,3.6*g));footIM.setMatrixAt(i,_m)}
 footIM.instanceMatrix.needsUpdate=true;
 var act=-1,actT=-9,actPos=_ap;
 for(var d=0;d<NDR;d++){var D=drones[d];dronePos(d,t,_dp);
  if(t>=34){var ang=t*.33+d*2.1,pp=_v1.set(195+Math.cos(ang)*76,.6,-26+Math.sin(ang)*38);_dp.lerp(pp,sm((t-34)/1.5))}
  D.g.position.copy(_dp);D.g.visible=t>23.8&&t<60;D.rots.forEach(function(r,k){r.rotation.y=t*50+k});
  D.strobe.material.opacity=Math.sin(t*6+d*2)>.6?1:.1;D.lamp.material.opacity=.6+.4*Math.sin(t*4+d);
  /* 運んでいる梁と、溶接の閃光 */
  var carry=false,wf=0,wp=null,tk=TD[d];
  for(var k=0;k<tk.length;k++){var mm=MEM[tk[k]],ga=sst((t-(mm.tp-.4))/.85);if(t>mm.tp-2.0&&t<mm.tp-.35)carry=true;
   if(ga>.02&&ga<.995){wf=.55+.45*hs(Math.floor(t*30)+d*7);wp=_c2.copy(mm.a).addScaledVector(_dq.subVectors(mm.b,mm.a),ga);if(mm.tp>actT){actT=mm.tp;act=d;actPos.copy(wp)}}}
  D.beam.visible=carry;D.weld.visible=D.weld2.visible=wf>0;
  if(wf>0){D.weld.position.copy(wp);D.weld2.position.copy(wp);D.weld.material.opacity=.9*wf;D.weld2.material.opacity=wf}}
 if(act>=0){arcL.position.copy(actPos);arcL.position.y+=1.2;arcL.color.setHex(0xa8e0ff);arcL.intensity=10*(.6+.4*hs(Math.floor(t*30)))}else arcL.intensity=0}
var _c1v=new V3,_c2=new V3,_qI=new Qn,_ap=new V3;
/* 外板（前面・左右の端・後面・屋根） */
var PAN=[];
(function(){
 var Rn=[3,3,3,5],Hb=[20,20,20,32],o=0,b,c,r,col=function(i,z){var k=0;for(var q=0;q<MEM.length;q++)if(MEM[q].k==='c'&&MEM[q].a.x===HXc[i]&&MEM[q].a.z===z)k=MEM[q].tp;return k},fm=function(bb,fc){var k=0;for(var q=0;q<MEM.length;q++)if(MEM[q].bay===bb&&MEM[q].face===fc&&MEM[q].tp>k)k=MEM[q].tp;return k},bt=function(h){return 31.0};
 for(b=0;b<4;b++){var w=(HXc[b+1]-HXc[b])/2,ph=Hb[b]/Rn[b];for(c=0;c<2;c++)for(r=0;r<Rn[b];r++){var x0=HXc[b]+w*c;
  PAN.push({x:x0+w/2,y:(r+.5)*ph,z:ZF+.2,sx:w-.25,sy:ph-.25,sz:.4,t:Math.max(S.clad0+(o++)*.17,col(b,ZF)+.6,col(b+1,ZF)+.6,fm(b,'f')+.5,r===Rn[b]-1?30.2:0),b:b,c:c,r:r,face:'f'})}}
 for(c=0;c<2;c++)for(r=0;r<3;r++)PAN.push({x:HXc[0]-.2,y:(r+.5)*(20/3),z:ZF-14*(c+.5),sx:.4,sy:20/3-.25,sz:13.75,t:Math.max(S.clad0+(o++)*.17,col(0,ZF)+.6,col(0,ZB)+.6),face:'l',c:c,r:r});
 var zc=[[ZF-4.5,9],[ZF-14,10],[ZF-23.5,9]];
 for(c=0;c<3;c++)for(r=0;r<5;r++){if(c===1&&r===0)continue;PAN.push({x:HXc[4]+.2,y:(r+.5)*6.4,z:zc[c][0]-4.5+4.5,sx:.4,sy:6.15,sz:zc[c][1]-.25,t:Math.max(S.clad0+(o++)*.17,col(4,ZF)+.6,col(4,ZB)+.6),face:'r',c:c,r:r})}
 for(b=0;b<4;b++)for(r=0;r<Rn[b];r++){var w2=(HXc[b+1]-HXc[b]),ph2=Hb[b]/Rn[b];PAN.push({x:HXc[b]+w2/2,y:(r+.5)*ph2,z:ZB-.2,sx:w2-.25,sy:ph2-.25,sz:.4,t:Math.max(S.clad0+2+(o++)*.14,col(b,ZB)+.6,col(b+1,ZB)+.6,fm(b,'k')+.5),face:'k'})}
 for(b=0;b<4;b++){var w3=HXc[b+1]-HXc[b];PAN.push({x:HXc[b]+w3/2,y:Hb[b]+.25,z:(ZF+ZB)/2,sx:w3-.2,sy:.35,sz:(ZF-ZB)-.2,t:Math.max(31.0+b*.35,col(b,ZF)+1.2,fm(b,'f')+.8),face:'t'})}
})();
var panIM=new THREE.InstancedMesh(UB,wallMat,PAN.length);panIM.frustumCulled=false;scene.add(panIM);cast(panIM,true);
/* 窓 */
var WIN=[];(function(){PAN.forEach(function(p,i){
 if(p.face==='f'&&((p.r>=1&&(p.r+p.c+p.b)%2===0)||(p.r===0&&(p.c+p.b)%2===1))){[-.22,.22].forEach(function(k){WIN.push({x:p.x+k*p.sx,y:p.y,z:p.z+.26,w:p.sx*.34,h:p.sy*.36,ry:0,pi:i})})}
 if(p.face==='l'&&p.r>=1)WIN.push({x:p.x-.26,y:p.y,z:p.z,w:p.sz*.5,h:p.sy*.36,ry:-PI/2,pi:i});
 if(p.face==='r'&&p.r>=1&&(p.r+p.c)%2===0)WIN.push({x:p.x+.26,y:p.y,z:p.z,w:p.sz*.5,h:p.sy*.36,ry:PI/2,pi:i})});
 WIN.sort(function(a,b){return a.x-b.x})})();
var winIM=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({color:0xffffff,fog:false,side:THREE.DoubleSide}),WIN.length),
 winGl=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:glowTex,color:0xffffff,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false,side:THREE.DoubleSide}),WIN.length);
winIM.frustumCulled=winGl.frustumCulled=false;winGl.renderOrder=2;scene.add(winIM);scene.add(winGl);
var _hc=new V3,doorGl=glow(0xffc070,26,0,scene,HXc[4]+1.2,3.8,-26),doorLight=mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({color:0xffb860,fog:false,transparent:true,opacity:0}),HXc[4]+.45,4.2,-26,scene);doorLight.rotation.y=PI/2;doorLight.scale.set(9.6,8.4,1);
var doorSpill=flatDisc(glowTex,0xffb860,0,true,HXc[4]+9,-26,34,2);

/* 製造棟のつくりこみ：配管・屋根の設備・搬出口のひさし・積み下ろし台・外部階段 */
var hallDet=(function(){
 var g=new THREE.Group();scene.add(g);var pipeM=std({color:0x7d8a88,metalness:.8,roughness:.38},1),unitM=std({color:0xaab3b1,metalness:.5,roughness:.5},.9),i;
 function add(m){cast(m);return m}
 [7,16].forEach(function(y){add(box(56,.5,.5,pipeM,185,y,ZF+.9,g))});
 [175,194].forEach(function(x){add(box(.6,17,.6,pipeM,x,8.5,ZF+1.0,g))});
 [[161,3],[168,3],[181,3],[188,3],[200,3],[207,3]].forEach(function(b){add(box(.35,.35,1.0,mDark,b[0],7,ZF+.55,g));add(box(.35,.35,1.0,mDark,b[0],16,ZF+.55,g))});
 /* 屋根の設備（20 m の棟 3 つ） */
 [[165,-20,5,2.2,3.4],[167,-33,3.6,1.8,3],[183,-17,4.4,2.4,3.6],[186,-34,6,2.4,4],[203,-26,7.5,2.6,5],[199,-15,3,1.6,3]].forEach(function(u){add(box(u[2],u[3],u[4],unitM,u[0],20.45+u[3]/2,u[1],g));
  [-1,1].forEach(function(sg){add(cyl(.55,1.2,mDark,u[0]+sg*u[2]*.28,20.45+u[3]+.6,u[1],g,10))})});
 add(box(60,.4,.4,pipeM,184,21.2,-26,g));[163,184,205].forEach(function(x){add(box(.3,.8,.3,mDark,x,20.8,-26,g))});
 /* 高い棟（32 m）の屋根：塔とアンテナ */
 add(box(7,3,7,unitM,222,33.9,-26,g));add(cyl(.35,12,mDark,226,38.5,-18,g,8));add(cyl(.25,9,mDark,219,37,-32,g,8));
 var bk=glow(0xff8a60,6,0,g,226,44.8,-18);
 /* 搬出口：ひさし・柱・台 */
 add(box(8.5,.4,12.5,mHull2,236.4,8.8,-26,g));[[233.2,-31.5],[233.2,-20.5],[239.6,-31.5],[239.6,-20.5]].forEach(function(p){add(cyl(.28,8.8,mDark,p[0],4.4,p[1],g,8))});
 add(box(9,.9,13,mDark,237.5,.45,-26,g));box(9,.12,.35,mAcc,237.5,.96,-32.2,g);box(9,.12,.35,mAcc,237.5,.96,-19.8,g);
 var canG=box(8,.12,11.5,bas(0xffc070),236.4,8.55,-26,g);
 /* 外部階段（左の端） */
 for(i=0;i<10;i++)add(box(1.6,.2,.9,pipeM,HXc[0]-1.6,2+i*1.6,ZF-3+i*.0-i*.9,g));
 add(box(.2,16.5,.2,pipeM,HXc[0]-2.5,8,ZF-3,g));
 g.visible=false;
 return {g:g,bk:bk,can:canG}})();
function updHallDet(t){var u=sst((t-(S.lights-1.6))/.9),G=hallDet.g;G.visible=u>.01;G.scale.set(1,.05+.95*u,1);
 hallDet.bk.material.opacity=u*(Math.sin(t*3)>0?.9:.2);hallDet.can.material.opacity=1}
function updHall(t){
 var i,p,g,qy=new Qn,GK=1.7+clamp(camera.position.distanceTo(_hc.set(195,10,-26))/90,0,5);
 for(i=0;i<PAN.length;i++){p=PAN[i];g=sst((t-p.t)/.5);if(g<=.001)_m.makeScale(0,0,0);else _m.compose(_v1.set(p.x,p.y,p.z),_qI,_c1v.set(p.sx*(.6+.4*g)*(p.face==='l'||p.face==='r'?1/(.6+.4*g):1),p.sy*(.6+.4*g),p.sz*(p.face==='l'||p.face==='r'||p.face==='t'?(.6+.4*g):1)));panIM.setMatrixAt(i,_m)}
 panIM.instanceMatrix.needsUpdate=true;
 var c=new Col();
 for(i=0;i<WIN.length;i++){var w=WIN[i],pa=sst((t-PAN[w.pi].t-.3)/.4),lt=sst((t-(S.lights+(w.x-HXc[0])/(HXc[4]-HXc[0])*1.1+(hs(i*3.3)*.25)))/.25),br=hs(i*7.13+.5),fl=lt*(.86+.14*Math.sin(t*3+i*1.7))*(br<.14?.06:.45+.55*br)*(1+.5*DK);
  qy.setFromAxisAngle(UP,w.ry);
  if(pa<=.001)_m.makeScale(0,0,0);else _m.compose(_v1.set(w.x,w.y,w.z),qy,_c1v.set(w.w*pa,w.h*pa,1));winIM.setMatrixAt(i,_m);
  if(pa<=.001)_m.makeScale(0,0,0);else _m.compose(_v1.set(w.x,w.y,w.z+(w.ry===0?.1:0)+(w.ry<0?0:0)),qy,_c1v.set(w.w*GK*lt,w.h*GK*lt,1));winGl.setMatrixAt(i,_m);
  var warm=(i%3!==0);if(lt>0)c.setRGB(warm?1.0:.65,warm?.74:.95,warm?.38:.8).multiplyScalar(.2+.62*fl);else c.setRGB(.025,.055,.07);winIM.setColorAt(i,c);
  c.setRGB(warm?1.0:.45,warm?.62:.95,warm?.3:.7).multiplyScalar(.42*fl);winGl.setColorAt(i,c)}
 winIM.instanceMatrix.needsUpdate=winGl.instanceMatrix.needsUpdate=true;winIM.instanceColor.needsUpdate=winGl.instanceColor.needsUpdate=true;
 updHallDet(t);var dl=sst((t-(S.lights+.4))/.6);doorGl.material.opacity=.9*dl;doorLight.material.opacity=.95*dl*(.85+.15*Math.sin(t*9));doorSpill.material.opacity=.6*dl}
/* タンク */
var tanks=[[146,6.2,-66,6.2],[161,4.8,-67,4.8]].map(function(o){var g=new THREE.Group();g.position.set(o[0],0,o[2]);scene.add(g);var s=sph(o[3],std({color:0xdde4e2,metalness:.7,roughness:.34},1.1),0,o[1]+.8,0,g);cast(s,true);
 mesh(new THREE.TorusGeometry(o[3]*1.002,.28,8,40),mAcc,0,o[1]+.8,0,g).rotation.x=PI/2;[-1,1].forEach(function(sx){[-1,1].forEach(function(sz){cyl(.4,o[1]*.55,mDark,sx*o[3]*.5,o[1]*.28,sz*o[3]*.5,g,8)})});return {g:g,s:s,r:o[3],y:o[1]}});
function updTanks(t){tanks.forEach(function(k,i){var u=sm((t-(31.2+i*.3))/1.2);k.g.visible=u>.01;k.g.scale.set(1,.2+.8*u,1);k.g.scale.x=k.g.scale.z=.6+.4*u})}

/* ===================== 9. 太陽電池の畑・送電線 ===================== */
var NROW=10,NPP=8,RX0s=25,RDX=11,RZ0=-128,RPL=7.4,TILT=.87;
var solarIM=new THREE.InstancedMesh(UB,std({map:panelTex,color:0xffffff,metalness:.6,roughness:.3},1.4),NROW*NPP),postIM=new THREE.InstancedMesh(UB,mDark,NROW*NPP*2);
solarIM.frustumCulled=postIM.frustumCulled=false;scene.add(solarIM);scene.add(postIM);cast(solarIM,true);cast(postIM,true);
function updSolar(t){
 var j,i,u,q=new Qn,c=0;
 for(j=0;j<NROW;j++)for(i=0;i<NPP;i++){u=sst((t-(S.solar[0]+j*.1+i*.035))/.55);var x=RX0s+j*RDX,z=RZ0+i*RPL+RPL/2,idx=j*NPP+i;
  if(u<=.001){_m.makeScale(0,0,0);solarIM.setMatrixAt(idx,_m);postIM.setMatrixAt(idx*2,_m);postIM.setMatrixAt(idx*2+1,_m);continue}
  q.setFromAxisAngle(_zAx,TILT*u);_m.compose(_v1.set(x,.9+1.9*Math.sin(TILT)*u*.55+.35,z),q,_c1v.set(4.2,.14,6.9*u+.05));solarIM.setMatrixAt(idx,_m);
  _m.compose(_v1.set(x+.3,.55,z-2),_qI,_c1v.set(.22,1.0*u+.02,.22));postIM.setMatrixAt(idx*2,_m);_m.compose(_v1.set(x+.3,.55,z+2),_qI,_c1v.set(.22,1.0*u+.02,.22));postIM.setMatrixAt(idx*2+1,_m)}
 solarIM.instanceMatrix.needsUpdate=postIM.instanceMatrix.needsUpdate=true}
var _zAx=new V3(0,0,1);
/* 送電線：畑の列をつなぐ母線＋建物へ向かう電線（光が順に走る） */
var CAB=[];(function(){for(var j=0;j<NROW;j++)CAB.push({a:new V3(RX0s+j*RDX-5.5,.7,-64.5),b:new V3(RX0s+j*RDX+5.5,.7,-64.5)});
 var pts=[[RX0s+NROW*RDX-5,.7,-64.5],[140,1.2,-62],[148,3.2,-56],[153,5.5,-48],[157,7,-41],[HXc[0]-.2,9,-38]];
 for(var k=0;k<pts.length-1;k++)for(var s=0;s<3;s++){var f0=s/3,f1=(s+1)/3,a=new V3(pts[k][0],pts[k][1],pts[k][2]),b=new V3(pts[k+1][0],pts[k+1][1],pts[k+1][2]);CAB.push({a:a.clone().lerp(b,f0),b:a.clone().lerp(b,f1)})}})();
var cabIM=new THREE.InstancedMesh(UB,new THREE.MeshBasicMaterial({color:0xffffff,fog:false}),CAB.length);cabIM.frustumCulled=false;scene.add(cabIM);
var cabGl=[];(function(){CAB.forEach(function(c,i){if(i%2===0){var g=glow(0x37ffa8,6,0,scene);g.position.copy(c.a).lerp(c.b,.5);cabGl.push(g)}else cabGl.push(null);var d=new V3().subVectors(c.b,c.a),L=d.length(),mq=new Qn().setFromUnitVectors(new V3(1,0,0),d.normalize());
 _m.compose(_v1.copy(c.a).lerp(c.b,.5),mq,_c1v.set(L,.22,.22));cabIM.setMatrixAt(i,_m)})})();
[[133,-70],[147,-58],[154,-44]].forEach(function(p){cyl(.22,5.5,mDark,p[0],2.7,p[1],scene,8)});
function updCable(t){var n=CAB.length,c=new Col();for(var i=0;i<n;i++){var on=sst((t-(S.cable[0]+i/n*(S.cable[1]-S.cable[0])))/.3),pulse=.55+.45*Math.sin(t*5-i*.7),k=on*(t<S.cable[1]+.3?1:pulse);
  c.setRGB(.05+.2*k,.12+1.0*k,.07+.5*k);if(on<=0)c.setRGB(.03,.05,.045);cabIM.setColorAt(i,c);if(cabGl[i])cabGl[i].material.opacity=.7*on*pulse}
 cabIM.instanceColor.needsUpdate=true}

/* ===================== 10. 搬出口・コンベア・ロボットの腕・マスドライバー ===================== */
var RX0=262,RY0=5.0,RZ=-26,PHI=.18,RL=300,CP=Math.cos(PHI),SP=Math.sin(PHI),CX0=HXc[4]+1.5;
var NRG=mob?44:64,RSP=RL/(NRG-1);
var railG=new THREE.Group();railG.position.set(RX0,RY0,RZ);railG.rotation.z=PHI;scene.add(railG);
var ringGeo=new THREE.TorusGeometry(3.1,.38,10,mob?24:36);ringGeo.rotateY(PI/2);
var rings=new THREE.InstancedMesh(ringGeo,std({color:0xb2bdc0,metalness:.9,roughness:.3},1.3),NRG),
 gGeo=new THREE.TorusGeometry(2.75,.2,8,mob?24:36);gGeo.rotateY(PI/2);
var glRings=new THREE.InstancedMesh(gGeo,new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}),NRG),legs=new THREE.InstancedMesh(UB,mDark,Math.ceil(NRG/2));
rings.frustumCulled=glRings.frustumCulled=legs.frustumCulled=false;glRings.renderOrder=3;railG.add(rings);railG.add(glRings);scene.add(legs);cast(rings,true);cast(legs,true);
var beamR=box(1,.9,3.4,mSteel,0,-2.6,0,railG),beamL=box(1,.4,.4,mAcc,0,-2.05,1.5,railG),beamL2=box(1,.4,.4,mAcc,0,-2.05,-1.5,railG);cast(beamR,true);
var muzzle=glow(0xbff6ff,60,0,scene),trailS=[];for(var ti=0;ti<10;ti++)trailS.push(glow(0x7dffe2,8,0,scene));
function railLen(t){return RL*sm((t-29)/7.6)}
function updRail(t,sl){
 var len=railLen(t),i,x,u;
 for(i=0;i<NRG;i++){x=i*RSP;u=sst((len-x)/6+.0);if(u<=.001){_m.makeScale(0,0,0)}else _m.compose(_v1.set(x,0,0),_qI,_c1v.set(1,u,u));rings.setMatrixAt(i,_m);glRings.setMatrixAt(i,_m)}
 rings.instanceMatrix.needsUpdate=glRings.instanceMatrix.needsUpdate=true;
 for(i=0;i<legs.count;i++){var xx=i*2*RSP,uu=sst((len-xx)/6),top=RY0+xx*SP-3.0;if(uu<=.001)_m.makeScale(0,0,0);else _m.compose(_v1.set(RX0+xx*CP,top*.5*uu,RZ),_qI,_c1v.set(.9,top*uu,.9));legs.setMatrixAt(i,_m)}
 legs.instanceMatrix.needsUpdate=true;
 var bl=Math.max(.01,len);beamR.scale.x=bl;beamR.position.x=bl/2;beamL.scale.x=beamL2.scale.x=bl;beamL.position.x=beamL2.position.x=bl/2;
 /* コイルの光：橇のまわりが強く、後ろへ尾を引く。待機中は弱い光が走る */
 var c=new Col(),base=.14+.06*Math.sin(t*2)+.16*sst((t-41)/2);
 for(i=0;i<NRG;i++){x=i*RSP;var b=base+.06*Math.max(0,Math.sin(t*3-x*.05));
  if(sl){var d=x-sl.s;b+=sl.k*(d>=0?Math.exp(-d/16):Math.exp(d/46))*1.0}
  if(x>len)b=0;c.setRGB(.12*b,.95*b,.78*b);glRings.setColorAt(i,c)}
 glRings.instanceColor.needsUpdate=true;
 muzzle.position.set(RX0+RL*CP+4,RY0+RL*SP,RZ)}
/* 搬出口の腕 */
var arm=(function(){var g=new THREE.Group();g.position.set(240,0,-31);scene.add(g);cast(cyl(1.5,1.4,mDark,0,.7,0,g,14),true);
 var sh=new THREE.Group();sh.position.set(0,2.0,0);g.add(sh);cast(cyl(1.0,1.2,mHull,0,0,0,sh,14),true);
 var a1=box(1,1,1,mHull,0,0,0,sh),a2=box(1,1,1,mDark,0,0,0,sh),j2=sph(.5,mSteel,0,0,0,sh),grip=box(.5,.9,1.6,mFoil,0,0,0,sh),lamp=glow(0xa8ffd8,2,1,sh,0,0,0);
 return {g:g,sh:sh,a1:a1,a2:a2,j2:j2,grip:grip,P:{ex:0,ey:0,hx:0,hy:0},lamp:lamp}})();
/* 積荷（モジュール）：搬出口から出て、コンベアで橇のところへ。発射で加速して空へ */
function makeModule(){var g=new THREE.Group();scene.add(g);var mat=std({color:0xe9efed,metalness:.55,roughness:.36},1);
 var body=mesh(cylXg(1.35,5),mat,0,0,0,g);cast(body,true);var nose=mesh(new THREE.CylinderGeometry(.2,1.35,2.2,18),mat,3.5,0,0,g);nose.rotation.z=-PI/2;cast(nose,true);
 [-1.3,1.1].forEach(function(x){mesh(new THREE.TorusGeometry(1.38,.12,6,24),mAcc,x,0,0,g).rotation.y=PI/2});
 var sled=box(5.6,.4,2.6,mDark,0,-1.55,0,g);box(4.6,.1,.2,mAcc,0,-1.32,1.15,g);box(4.6,.1,.2,mAcc,0,-1.32,-1.15,g);
 var gl=glow(0x7dffe2,9,.0,g,-2.8,-1.3,0),gl2=glow(0xffffff,7,0,g,-3.2,0,0);return {g:g,gl:gl,gl2:gl2}}
function cylXg(r,len){var g=new THREE.CylinderGeometry(r,r,len,22);g.rotateZ(-PI/2);return g}
var NMOD=4,mods=[];for(var mi=0;mi<NMOD;mi++)mods.push(makeModule());
function nlf(t){var n=0;for(var k=0;k<4;k++)n+=sst((t-(S.launch0+S.period*k+1.4))/1.0);return n}
var _mp={x:0,y:0,z:0,rz:0,vis:false,st:0,s:0,tau:0};
function modulePos(m,t,o){
 var te=34.8+1.1*m,TL=S.launch0+S.period*m;o.vis=false;o.st=0;if(t<te){return o}
 if(t<TL){var ch=1-.3*(m-nlf(t)),c=Math.min(clamp(ch,0,1),sst((t-te)/2.6));if(ch<-.08){return o}
  o.vis=true;o.x=lerp(CX0,RX0,c);o.y=lerp(2.6,RY0,c);o.z=RZ;o.rz=PHI*sst((c-.6)/.4);o.st=c>.97?1:0;o.s=0;o.tau=t-TL;return o}
 var tau=t-TL;o.tau=tau;o.vis=true;
 if(tau<1.4){var s=RL*(tau/1.4)*(tau/1.4);o.x=RX0+s*CP;o.y=RY0+s*SP;o.z=RZ;o.rz=PHI;o.s=s;o.st=2;return o}
 var fs=RL+2*RL/1.4*(tau-1.4);o.x=RX0+fs*CP;o.y=RY0+fs*SP;o.z=RZ;o.rz=PHI;o.s=fs;o.st=3;if(tau>8)o.vis=false;return o}
var SLED={s:0,k:0};
function updProd(t){
 var best=null,bestT=-1,m;SLED.k=0;var cam={x:0,y:0,z:0,has:false},fl=0,flT=0;
 for(m=0;m<NMOD;m++){var o=modulePos(m,t,_mp),M=mods[m];M.g.visible=o.vis;if(!o.vis)continue;
  M.g.position.set(o.x,o.y,o.z);M.g.rotation.set(0,0,o.rz);
  var glo=o.st===2?1:(o.st===1?.25:0);M.gl.material.opacity=glo*.9;M.gl2.material.opacity=o.st===2?.9:0;
  if(o.st===2){SLED.s=o.s;SLED.k=1}
  if(o.st===1&&t>S.launch0+S.period*m-2.2&&SLED.k===0){SLED.s=0;SLED.k=.3}
  if(o.st===3){fl=1;flT=o.tau}}
 /* 射出後の光の尾 */
 var m0=-1;for(m=0;m<NMOD;m++){var tt=t-(S.launch0+S.period*m);if(tt>1.4&&tt<8)m0=m}
 if(m0>=0){var tau=t-(S.launch0+S.period*m0),fs=RL+2*RL/1.4*(tau-1.4),a=sst((tau-1.4)/.2)*(1-sst((tau-5.5)/2.5));
  for(var q=0;q<trailS.length;q++){var back=fs-q*(18+q*5);if(back<RL-2){trailS[q].visible=false;continue}trailS[q].visible=true;trailS[q].position.set(RX0+back*CP,RY0+back*SP,RZ);
   var sz=(10+q*3.5)*(1+(fs-RL)*.0006)*1,op=a*(1-q/trailS.length)*.85;trailS[q].scale.set(sz,sz,1);trailS[q].material.opacity=op}
  var mu=1-sst((tau-1.4)/.5);muzzle.material.opacity=Math.max(0,(1-sst((tau-1.4)/.9)))*(.7+.3*Math.sin(t*50))}
 else{for(var q2=0;q2<trailS.length;q2++)trailS[q2].visible=false;muzzle.material.opacity=0}
 /* 発射の瞬間：橇の光（点光源）。ふだんは溶接の光に使う */
 if(SLED.k>.5){arcL.position.set(RX0+SLED.s*CP,RY0+SLED.s*SP+3,RZ+4);arcL.color.setHex(0x7dffe2);arcL.intensity=3.2}
 /* 腕：出てくる積荷を持ち上げて載せる動き */
 var tgt=null;for(m=0;m<NMOD;m++){var te=34.8+1.1*m;if(t>te-.6&&t<te+1.9){modulePos(m,t,_mp);if(_mp.vis){tgt=_mp;break}}}
 var A=arm,hx,hy,yaw=0;
 if(tgt){var dx=tgt.x-240,dz=tgt.z+31;yaw=Math.atan2(-dz,dx);hx=Math.sqrt(dx*dx+dz*dz);hy=tgt.y+1.5-2.0}else{yaw=Math.atan2(-(-26+31),30);hx=Math.sqrt(30*30+25)*.2+3;hy=4.2}
 A.g.rotation.y=yaw;ik2(5.4,5.0,clamp(hx,3,10),hy,1,A.P);
 _A.set(0,0,0);_B.set(A.P.ex,A.P.ey,0);setRod(A.a1,_A,_B,.7,.9);A.j2.position.copy(_B);_A.copy(_B);_B.set(A.P.hx,A.P.hy,0);setRod(A.a2,_A,_B,.5,.6);A.grip.position.copy(_B);A.lamp.position.copy(_B);A.lamp.material.opacity=tgt?1:.3;
 return SLED}
var armTagPos=new V3;

/* コンベア（搬出口から橇まで、少しずつ上がる） */
(function(){var belt=box(1,1,1,std({color:0x2c3533,metalness:.6,roughness:.5},.8),0,0,0,scene);_A.set(CX0,.3,RZ);_B.set(RX0,2.9,RZ);setRod(belt,_A,_B,.6,3.3);cast(belt);
 [-1.5,1.5].forEach(function(z){var l=box(1,1,1,mAcc,0,0,0,scene);_A.set(CX0,.65,RZ+z);_B.set(RX0,3.25,RZ+z);setRod(l,_A,_B,.12,.14)});
 for(var i=0;i<6;i++){var x=CX0+(RX0-CX0)*(i/5),y=.3+2.6*(i/5);[-1.4,1.4].forEach(function(z){cast(cyl(.25,y,mDark,x,y/2,RZ+z,scene,8))})}})();

/* ===================== 11. 拡張：ドーム・工場棟・畑・遠景の基地・灯りの道 ===================== */
var domeTex=K.canvasTex(512,256,function(g,w,h){g.fillStyle='#c9d1ce';g.fillRect(0,0,w,h);g.strokeStyle='rgba(40,58,54,.7)';g.lineWidth=2;for(var i=0;i<=16;i++){g.beginPath();g.moveTo(i*w/16,0);g.lineTo(i*w/16,h);g.stroke()}for(i=0;i<=6;i++){g.beginPath();g.moveTo(0,i*h/6);g.lineTo(w,i*h/6);g.stroke()}
 g.fillStyle='rgba(10,30,28,.35)';for(i=0;i<16;i++)if(i%2)g.fillRect(i*w/16+2,h*.5,w/16-4,h*.17)},{repeat:true});
var domeEm=K.canvasTex(512,256,function(g,w,h){g.fillStyle='#000';g.fillRect(0,0,w,h);var r=K.mulberry32(5);for(var i=0;i<16;i++)if(i%2){g.fillStyle=r()<.5?'#ffd08a':'#aaffe0';g.fillRect(i*w/16+4,h*.52,w/16-8,h*.13)}g.fillStyle='#17ff94';g.fillRect(0,h*.86,w,5)},{repeat:true});
var domeMat=std({map:domeTex,emissiveMap:domeEm,emissive:0xffffff,emissiveIntensity:0,metalness:.45,roughness:.42},.8);
var facEm=K.canvasTex(256,128,function(g,w,h){g.fillStyle='#000';g.fillRect(0,0,w,h);var r=K.mulberry32(8);for(var y=0;y<4;y++)for(var x=0;x<10;x++)if(r()<.7){g.fillStyle=r()<.3?'#aaffe0':'#ffd08a';g.fillRect(8+x*24,14+y*28,13,9)}});
var annexMat=std({map:wallTex,emissiveMap:facEm,emissive:0xffffff,emissiveIntensity:0,metalness:.35,roughness:.5},.7);
var EXP=[],domeG=new THREE.SphereGeometry(1,28,12,0,PI*2,0,PI/2);
var DOMES=[[205,50,12],[238,74,9],[160,98,10],[62,68,8.5],[20,40,9],[-24,76,7.5],[286,46,8.5],[300,92,7]];
var domeMs=DOMES.map(function(d,i){var m=new THREE.Mesh(domeG,domeMat);m.position.set(d[0],0,d[1]);m.scale.set(d[2],d[2]*.62,d[2]);scene.add(m);cast(m,true);
 var rim=cyl(d[2]*1.02,.6,mDark,d[0],.3,d[1],scene,24);cast(rim,true);var ring=mesh(new THREE.TorusGeometry(d[2]*1.0,.18,6,32),mAcc,d[0],.7,d[1],scene);ring.rotation.x=PI/2;
 var pool=flatDisc(glowTex,i%2?0x7dffd8:0xffc070,0,true,d[0],d[1],d[2]*4.6,2);EXP.push({t0:40.5+i*.33,m:m,rim:rim,ring:ring,pool:pool,r:d[2],s0:m.scale.clone(),kind:'d'});return m});
var ANX=[[330,14,34,14,12,18],[366,-16,28,12,9,16],[322,-54,30,16,14,18],[410,40,36,16,10,20],[370,74,26,12,8,14],[262,112,30,14,9,16]];
var annexMs=ANX.map(function(a,i){var m=new THREE.Mesh(UB,annexMat);m.position.set(a[0],a[4]/2,a[1]);m.scale.set(a[2],a[4],a[3]);scene.add(m);cast(m,true);
 var pool=flatDisc(glowTex,0xffc070,0,true,a[0],a[1]+a[3]*.4,a[2]*1.6,2);EXP.push({t0:41.0+i*.3,m:m,pool:pool,s0:m.scale.clone(),kind:'a',y0:a[4]/2});return m});
/* 第 2 の畑 */
var NR2=6,NP2=10,solar2=new THREE.InstancedMesh(UB,solarIM.material,NR2*NP2);solar2.frustumCulled=false;scene.add(solar2);cast(solar2,true);
function updSolar2(t){var q=new Qn,j,i;for(j=0;j<NR2;j++)for(i=0;i<NP2;i++){var u=sst((t-(41.0+j*.16+i*.03))/.5),x=300+j*12,z=100+i*7.4,idx=j*NP2+i;
  if(u<=.001)_m.makeScale(0,0,0);else{q.setFromAxisAngle(_zAx,TILT);_m.compose(_v1.set(x,1.35,z),q,_c1v.set(4.2,.14,6.9*u+.05))}solar2.setMatrixAt(idx,_m)}solar2.instanceMatrix.needsUpdate=true}
/* 遠景の基地（箱・塔・ドームを、地平線へ向かって並べる） */
var FAR=[];(function(){var r=K.mulberry32(2024),n=0,tr=0,N=mob?26:56;while(n<N&&tr++<4000){var x=-200+r()*1200,z=-190-r()*620;if(r()<.3){x=470+r()*520;z=-150+r()*300}
 if(x>-60&&x<620&&z>-190)continue;var k=r(),type=k<.5?0:k<.62?1:2,d=Math.hypot(x-250,z+30);FAR.push({x:x,z:z,type:type,s:.8+r()*.9,d:d,rot:r()*PI,rr:r()});n++}
 FAR.sort(function(a,b){return a.d-b.d});FAR.forEach(function(f,i){f.t0=40.6+i*.075})})();
var farBox=new THREE.InstancedMesh(UB,annexMat,FAR.length),farTow=new THREE.InstancedMesh(UC,std({color:0x4b5654,metalness:.7,roughness:.45},.9),FAR.length),farDome=new THREE.InstancedMesh(domeG,domeMat,FAR.length);
[farBox,farTow,farDome].forEach(function(m){m.frustumCulled=false;scene.add(m);cast(m,true)});
var farPts=(function(){var n=FAR.length*4,pos=new Float32Array(n*3),col=new Float32Array(n*3),r=K.mulberry32(11),i,j;
 for(i=0;i<FAR.length;i++){var f=FAR[i];for(j=0;j<4;j++){var o=(i*4+j)*3,a=r()*6.28,rad=(f.type===1?3:12)*f.s*r();pos[o]=f.x+Math.cos(a)*rad;pos[o+1]=(f.type===1?(4+r()*20):(3+r()*9))*f.s;pos[o+2]=f.z+Math.sin(a)*rad}}
 var g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('color',new THREE.BufferAttribute(col,3));
 var p=new THREE.Points(g,new THREE.PointsMaterial({map:glowTex,size:mob?30:24,sizeAttenuation:true,vertexColors:true,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));p.frustumCulled=false;scene.add(p);return p})();
function updFar(t){
 var i,f,u,k=0,kb=0,kd=0,col=farPts.geometry.attributes.color.array,pal=[[1,.72,.38],[.55,1,.85],[.3,1,.6],[1,.55,.25]];
 for(i=0;i<FAR.length;i++){f=FAR[i];u=sm((t-f.t0)/.7);var lu=sst((t-f.t0-.5)/.5);
  if(f.type===0){if(u<.001)_m.makeScale(0,0,0);else{_q.setFromAxisAngle(UP,f.rot);_m.compose(_v1.set(f.x,7*f.s*u,f.z),_q,_c1v.set(26*f.s,14*f.s*u,18*f.s))}farBox.setMatrixAt(i,_m);_m.makeScale(0,0,0);farTow.setMatrixAt(i,_m);farDome.setMatrixAt(i,_m)}
  else if(f.type===1){if(u<.001)_m.makeScale(0,0,0);else _m.compose(_v1.set(f.x,7.5*f.s*u,f.z),_qI,_c1v.set(2.2*f.s,15*f.s*u,2.2*f.s));farTow.setMatrixAt(i,_m);_m.makeScale(0,0,0);farBox.setMatrixAt(i,_m);farDome.setMatrixAt(i,_m)}
  else{if(u<.001)_m.makeScale(0,0,0);else _m.compose(_v1.set(f.x,0,f.z),_qI,_c1v.set(11*f.s*u,7*f.s*u,11*f.s*u));farDome.setMatrixAt(i,_m);_m.makeScale(0,0,0);farBox.setMatrixAt(i,_m);farTow.setMatrixAt(i,_m)}
  for(var j=0;j<4;j++){var o=(i*4+j)*3,p=pal[(i+j)%4],b=lu*(.7+.3*Math.sin(t*2.3+i*1.7+j*2.9));col[o]=p[0]*b*1.3;col[o+1]=p[1]*b*1.3;col[o+2]=p[2]*b*1.3}}
 farBox.instanceMatrix.needsUpdate=farTow.instanceMatrix.needsUpdate=farDome.instanceMatrix.needsUpdate=true;farPts.geometry.attributes.color.needsUpdate=true}
/* 灯りの道（点線）：発着場から各施設へ */
var ROADS=[[[120,44],[205,50],[238,74],[286,46],[330,14]],[[205,50],[205,-8]],[[120,44],[62,68],[20,40],[-24,76]],[[205,50],[160,98]],[[238,74],[300,92]],[[286,46],[322,-30],[366,-16]],[[120,44],[100,10],[96,-1]]];
var BEADS=[];ROADS.forEach(function(rd,ri){var run=0;for(var k=0;k<rd.length-1;k++){var a=rd[k],b=rd[k+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.floor(L/6);for(var s=0;s<n;s++){var f=s/n;BEADS.push({x:lerp(a[0],b[0],f),z:lerp(a[1],b[1],f),yaw:Math.atan2(-(b[1]-a[1]),b[0]-a[0]),d:run+f*L,r:ri})}run+=L}});
var bdIM=new THREE.InstancedMesh(UB,new THREE.MeshBasicMaterial({color:0xffffff,fog:false}),BEADS.length),bdGl=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1).rotateX(-PI/2),new THREE.MeshBasicMaterial({map:glowTex,color:0xffffff,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),BEADS.length);
bdIM.setColorAt(0,new Col(0,0,0));bdGl.setColorAt(0,new Col(0,0,0));bdIM.frustumCulled=bdGl.frustumCulled=false;bdGl.renderOrder=1;scene.add(bdIM);scene.add(bdGl);
function updBeads(t){var c=new Col(),q=new Qn;for(var i=0;i<BEADS.length;i++){var b=BEADS[i],u=sst((t-(40.7+b.d*.012+b.r*.1))/.35),pl=.6+.4*Math.sin(t*3-b.d*.06);
  q.setFromAxisAngle(UP,b.yaw);if(u<=.001){_m.makeScale(0,0,0);bdIM.setMatrixAt(i,_m);bdGl.setMatrixAt(i,_m);continue}
  _m.compose(_v1.set(b.x,.14,b.z),q,_c1v.set(1.8,.14,.5));bdIM.setMatrixAt(i,_m);_m.compose(_v1.set(b.x,.12,b.z),q,_c1v.set(7,1,7));bdGl.setMatrixAt(i,_m);
  c.setRGB(.15,1.0,.55).multiplyScalar(u*pl);bdIM.setColorAt(i,c);c.setRGB(.05,.7,.4).multiplyScalar(u*pl*.9);bdGl.setColorAt(i,c)}
 bdIM.instanceMatrix.needsUpdate=bdGl.instanceMatrix.needsUpdate=true;bdIM.instanceColor.needsUpdate=bdGl.instanceColor.needsUpdate=true}

/* 街灯：道の脇に並ぶ。拡張が進むにつれ、発着場から外へ順に点く */
var LAMPS=[];BEADS.forEach(function(b,i){if(i%3===0)LAMPS.push({x:b.x,z:b.z+(i%6===0?2.4:-2.4),d:b.d,r:b.r})});
(function(){for(var i=0;i<16;i++){LAMPS.push({x:150+i*18,z:6,d:i*18,r:7});LAMPS.push({x:150+i*18,z:-52,d:i*18+30,r:8})}for(i=0;i<10;i++)LAMPS.push({x:260+i*30,z:-10,d:i*30,r:9})})();
var lampIM=new THREE.InstancedMesh(UB,mDark,LAMPS.length);lampIM.frustumCulled=false;scene.add(lampIM);
var lampPts=(function(){var n=LAMPS.length,pos=new Float32Array(n*3),col=new Float32Array(n*3);for(var i=0;i<n;i++){pos[i*3]=LAMPS[i].x;pos[i*3+1]=4.6;pos[i*3+2]=LAMPS[i].z}
 var g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('color',new THREE.BufferAttribute(col,3));
 var p=new THREE.Points(g,new THREE.PointsMaterial({map:glowTex,size:mob?6:4.5,sizeAttenuation:true,vertexColors:true,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));p.frustumCulled=false;scene.add(p);return p})();
function updLamps(t){var col=lampPts.geometry.attributes.color.array;for(var i=0;i<LAMPS.length;i++){var L=LAMPS[i],u=sst((t-(40.9+L.d*.011+L.r*.08))/.4),b=u*(.9+.1*Math.sin(t*2+i));col[i*3]=1.0*b;col[i*3+1]=.8*b;col[i*3+2]=.5*b;
  if(u<=.001)_m.makeScale(0,0,0);else _m.compose(_v1.set(L.x,2.1*u,L.z),_qI,_c1v.set(.22,4.2*u,.22));lampIM.setMatrixAt(i,_m)}
 lampIM.instanceMatrix.needsUpdate=true;
 lampPts.geometry.attributes.color.needsUpdate=true}
function updExpand(t){updLamps(t);
 var lt=sst((t-40.6)/2.4);domeMat.emissiveIntensity=1.6*lt;annexMat.emissiveIntensity=1.9*lt;
 for(var i=0;i<EXP.length;i++){var e=EXP[i],u=sm((t-e.t0)/.8);
  if(e.kind==='d'){e.m.visible=e.rim.visible=e.ring.visible=u>.001;e.m.scale.set(e.s0.x,e.s0.y*u+.001,e.s0.z);e.rim.scale.set(e.r*1.02*u+.01,.6,e.r*1.02*u+.01);e.ring.scale.set(u+.01,u+.01,u+.01)}
  else{e.m.visible=u>.001;e.m.scale.set(e.s0.x,e.s0.y*u+.001,e.s0.z);e.m.position.y=e.y0*u}
  e.pool.material.opacity=(e.kind==='d'?.55:.45)*sst((t-e.t0-.5)/.6)*lt}
 updSolar2(t);updFar(t);updBeads(t)}

/* ===================== 12. カメラ表・更新 ===================== */
var eDig=Emitter(mob?8:14,1.6,3.2),eHop=Emitter(mob?6:10,1.8,3.4),pH1=makePuffs(mob?5:8),pH2=makePuffs(mob?5:8),pLv=makePuffs(mob?5:8),pEx=makePuffs(mob?4:6);
function railPt(s,o){o=o||new V3();return o.set(RX0+s*CP,RY0+s*SP,RZ)}
function camPos7(t){var tau=t-S.launch0,s=RL*Math.pow(clamp(tau/1.4,0,1),2),P=railPt(s);return [P.x-20,Math.max(2.6,P.y-6),P.z+38]}
function gaze7(t){var tau=t-S.launch0,s=tau<1.4?RL*Math.pow(clamp(tau/1.4,0,1),2):RL+2*RL/1.4*(tau-1.4),P=railPt(s);return [P.x+(tau<1.4?3:0),P.y,P.z]}
function orbit4(t){var u=clamp((t-24.5)/7.9,0,1),a=lerp(-.9,.8,K.easeInOut(u)),R=86;return [195+R*Math.sin(a),lerp(9,30,sst(u)),-26+R*Math.cos(a)]}
var FINAL_P=[100,50,268],FINAL_G=[250,14,-46];
var CAMS={
 0:{p0:[-90,5,42],p1:[-82,4.6,28],g0:[-58,24,-6],g1:[-54,7,-6]},
 1:{p0:[-34,4.4,44],p1:[26,5,40],g0:[-6,3.5,10],g1:[30,3,6]},
 2:{p0:[110,1.7,22],p1:[101,2.1,20],g0:[89,9,-8],g1:[89,12.5,-8]},
 3:{p0:[84,40,98],p1:[100,33,92],g0:[120,0,40],g1:[120,0,40]},
 4:{p0:orbit4,p1:orbit4,g0:[195,13,-26],g1:[196,15,-26]},
 5:{p0:[30.5,3.2,-52],p1:[30.5,3.8,-74],g0:[44,2.6,-132],g1:[46,3.4,-132]},
 6:{p0:[246,4.6,40],p1:[243,5.6,16],g0:[232,6,-22],g1:[236,6,-24]},
 7:{p0:camPos7,p1:camPos7,g0:gaze7,g1:gaze7},
 8:{p0:camPos7(S.zoom[0]+.2),p1:FINAL_P,g0:gaze7(S.zoom[0]+.2),g1:FINAL_G}};
var BOUNDS=[{id:0,start:0,dur:4.8},{id:1,start:4.8,dur:10.2},{id:2,start:15,dur:6},{id:3,start:21,dur:3.5},{id:4,start:24.5,dur:7.9},{id:5,start:32.4,dur:2},{id:6,start:34.4,dur:2.8},{id:7,start:37.2,dur:3},{id:8,start:40.2,dur:4.5}];
var FOV=[46,46,40,44,46,46,44,46,50],PFOV=[52,56,58,60,58,60,58,56,60];
/* 縦長（幅が高さより狭い）用のカメラ表：主役を画面の中央〜やや下に大きく置く */
function exF(t){var o=R_EX(t);return [o.x,o.z]}
function camPos7p(t){var P=camPos7(t);var g=gaze7(t);return [g[0]-15,Math.max(2.6,g[1]-3),g[2]+25]}
function gaze7p(t){var g=gaze7(t);return [g[0]+12,g[1]+4,g[2]]}
var CAMP={
 0:{p0:[-86,5,34],p1:[-80,4.4,24],g0:[-58,22,-6],g1:[-56,6.5,-6]},
 1:{p0:function(t){var e=exF(t);return [e[0]-18,3.2,e[1]+14]},p1:function(t){var e=exF(t);return [e[0]-18,3.2,e[1]+14]},g0:function(t){var e=exF(t);return [e[0]+3,2.8,e[1]]},g1:function(t){var e=exF(t);return [e[0]+3,2.8,e[1]]}},
 2:{p0:[104,3.4,24],p1:[98,5,18],g0:[88,10.5,-8],g1:[88,12,-8]},
 3:{p0:[120,56,118],p1:[120,44,104],g0:[120,0,42],g1:[120,0,42]},
 4:{p0:[96,15,-2],p1:[108,17,-8],g0:[186,12,-26],g1:[188,12,-26]},
 5:{p0:[30.5,5,-58],p1:[30.5,6,-74],g0:[30.5,1.5,-116],g1:[31,1.5,-126]},
 6:{p0:[278,7,26],p1:[270,8,12],g0:[232,13,-24],g1:[234,13,-24]},
 7:{p0:camPos7p,p1:camPos7p,g0:gaze7p,g1:gaze7p},
 8:{p0:camPos7p(S.zoom[0]+.2),p1:[170,4.8,86],g0:gaze7p(S.zoom[0]+.2),g1:[206,24,-28],lift:16}};
function pv(v,t){return typeof v==='function'?v(t):v}
var _gp=new V3,_pp=new V3,_fw=new V3,_rt=new V3,_qe=new Qn;
function camAt(t,asp){
 var i=0,k;for(k=0;k<BOUNDS.length;k++)if(t>=BOUNDS[k].start)i=k;
 var b=BOUNDS[i],por=asp<1,c=(por?CAMP:CAMS)[b.id],u=sst((t-b.start)/b.dur),p0=pv(c.p0,t),p1=pv(c.p1,t),g0=pv(c.g0,t),g1=pv(c.g1,t);
 _pp.set(lerp(p0[0],p1[0],u),lerp(p0[1],p1[1],u),lerp(p0[2],p1[2],u));_gp.set(lerp(g0[0],g1[0],u),lerp(g0[1],g1[1],u),lerp(g0[2],g1[2],u));
 if(c.lift)_pp.y+=c.lift*Math.sin(PI*u);if(_pp.y<1.8)_pp.y=1.8;
 camera.position.copy(_pp);camera.lookAt(_gp);
 if(por){camera.fov=PFOV[i];
  /* 縦長では地球を、いまの向きの上 1/3 に置く（空の飾りなので向きは自由） */
  camera.updateMatrixWorld();_fw.set(0,0,-1).applyQuaternion(camera.quaternion);_rt.set(1,0,0).applyQuaternion(camera.quaternion);
  edNow.copy(_fw).applyQuaternion(_qe.setFromAxisAngle(_rt,PFOV[i]*.31*PI/180)).applyQuaternion(_qe.setFromAxisAngle(UP,-.1)).normalize()}
 else{camera.fov=FOV[i];edNow.copy(EDIR)}
 return i}
var tags=[];
function addTag(list,s,x,y,z,a){var v=_tv.set(x,y,z).project(camera);list.push({s:s,x:v.x,y:v.y,a:v.z<1?a:0})}
var _tv=new V3;
function winA(t,a,b){return Math.min(clamp((t-a)/.5,0,1),clamp((b-t)/.5,0,1))*.9}
function update(t,env){
 var asp=env.aspect,si=camAt(t,asp);
 camera.near=clamp(Math.min(camera.position.y,70)/55,.3,1.6);camera.far=150000;
 camera.updateProjectionMatrix();camera.updateMatrixWorld(true);
 placeEarth(t);updDetail();
 DK=sst((t-37.2)/5.5);sunL.intensity=1.6-.72*DK;fillL.intensity=.24-.1*DK;hemi.intensity=.18-.07*DK;
 stars1.position.copy(camera.position);stars2.position.copy(camera.position);
 sunSpr.position.copy(camera.position).addScaledVector(SUN,80000);sunHalo.position.copy(sunSpr.position);
 atmo.update(camera.position,SUN,.1);atmo2.update(camera.position,SUN,.16);
 /* 物 */
 updLander(t);
 var ex=updExc(t),ip=updInsp(t);
 workL.intensity=0;
 if(ex&&ex.fd>.05){workL.position.set(ex.o.x+5,3.5,ex.o.z+3);workL.intensity=11*ex.fd}
 var dA=t>=S.digA[0]&&t<S.digA[1],dB=t>=S.digB[0]&&t<S.digB[1],sp=dA?SPOT.A:SPOT.B;
 eDig.upd(t,ex&&ex.dig>.05?1:0,sp.x+(hs(Math.floor(t*3))-.5)*1.5,.6,sp.z,3.4,2.4,.34);
 updPits(t);
 var o1=updHauler(h1,R_H1,t,loadA(t),Math.max(tiltOf(t,S.dumpA),tiltOf(t,[S.unload[0],S.unload[1]])),(t>=20.3&&t<S.unload[0])?3:(t>=S.unload[0]&&t<S.unload[1]+.4?3-Math.round(3*clamp((t-S.unload[0])/(S.unload[1]-S.unload[0]),0,1)):0),clamp(1-(t-20.3)/4,0,1));
 var o2=updHauler(h2,R_H2,t,loadB(t),tiltOf(t,S.dumpB),0,0);
 var f=updFurnace(t);
 eHop.upd(t,(tiltOf(t,S.dumpA)>.25||tiltOf(t,S.dumpB)>.25)?1:0,HOP.x,3.8,HOP.z,2.6,3.4,.32);
 var np=pileCount(t);for(var pi=0;pi<pile.length;pi++){pile[pi].visible=pi<np}
 updLev(t);updPad(t);
 wheelDust(pH1,R_H1,t,1.6,3);wheelDust(pH2,R_H2,t,1.6,3);wheelDust(pLv,R_LV,t,1.7,3);wheelDust(pEx,R_EX,t,1.5,2);
 updFrame(t);updHall(t);updTanks(t);updSolar(t);updCable(t);
 var sl=updProd(t);updRail(t,sl);
 updExpand(t);
 /* 仮の光：炉・作業灯・溶接・射出の点光源はそれぞれの更新で設定済み */
 scene.updateMatrixWorld(true);updShadows();
 /* 機体の識別札 */
 tags.length=0;
 if(ip)addTag(tags,'UNIT-00',_ip.x,_ip.y+1.5,_ip.z,winA(t,6,9));
 if(ex)addTag(tags,'UNIT-01',ex.o.x+1,8.2,ex.o.z,winA(t,9.6,14.4));
 if(o1&&o1.vis)addTag(tags,'UNIT-02',o1.x,5.6,o1.z,winA(t,16.2,17.8));
 var ol=R_LV(t);addTag(tags,'UNIT-03',ol.x,5.2,ol.z,winA(t,21,22.6));
 addTag(tags,'UNIT-05',drones[0].g.position.x,drones[0].g.position.y+1.6,drones[0].g.position.z,winA(t,26.5,31));
}
return {scene:scene,camera:camera,update:update,finish:function(){},dispose:function(){},tags:tags};
}
})();
