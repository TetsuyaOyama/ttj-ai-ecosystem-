// ---------- サーバーと施設の絵の部品（kit）：担当 D。機器 17 種と、構造の絵 ----------
// 機器は K.名前(px,py,o)。中心 (px,py)、s=1 でおよそ 100×100。o: s, a, col, on, label, sub, t（ほか機器ごとの o.*）
// 構造の絵は K.名前(px,py,w,h,…)。px,py は左上（oneLine と pipeFlow は下の説明）。部品の中に時計は無く、動きは o.t（通しの秒）と k（0〜1）で渡す。
(function(){
const DK='rgba(8,16,30,.95)';
function fit14(s,px,py,maxW,size,col,o={}){let z=size;const w=o.w||500,mn=o.min||14;while(z>mn&&tw(s,z,w)>maxW)z--;if(tw(s,z,w)>maxW){let n=s.length;while(n>1&&tw(s.slice(0,n)+'…',z,w)>maxW)n--;s=s.slice(0,n)+'…'}txt(s,px,py,z,col,o);return z}
function rgb(c){if(c[0]==='#')return[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)];const m=c.match(/[\d.]+/g);return[+m[0],+m[1],+m[2]]}
function rgba(c,a){const v=rgb(c);return'rgba('+Math.round(v[0])+','+Math.round(v[1])+','+Math.round(v[2])+','+a+')'}
function cmix(a,b,k){const A=rgb(a),B=rgb(b);k=clamp(k);return'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*k)).join(',')+')'}
// 温度の色：0 冷たい BLUE → .5 GOLD → 1 熱い RED
function ramp(v){v=clamp(v);return v<.3?cmix(BLUE,TEAL,v/.3):v<.62?cmix(TEAL,GOLD,(v-.3)/.32):cmix(GOLD,RED,(v-.62)/.38)}
function colOf(c,d){return typeof c==='number'?ramp(c):(c||d)}
let _c=TEAL,_L=2.8,_on=1;
function S(fill){if(fill!==null){x.fillStyle=fill||DK;x.fill()}x.save();x.shadowColor=_c;x.shadowBlur=10;x.lineWidth=_L;x.strokeStyle=_c;x.lineJoin='round';x.lineCap='round';x.stroke();x.restore()}
function D(a,w){x.save();x.globalAlpha*=(a??.6);x.strokeStyle=_c;x.lineWidth=_L*(w??.6);x.lineCap='round';x.lineJoin='round';x.stroke();x.restore()}
function F(col,a){x.save();x.globalAlpha*=a;x.fillStyle=col;x.fill();x.restore()}
function R(px,py,w,h,r){x.beginPath();x.roundRect(px,py,w,h,r)}
function P(pts,close){x.beginPath();x.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)x.lineTo(pts[i][0],pts[i][1]);if(close)x.closePath()}
function C(px,py,r){x.beginPath();x.arc(px,py,r,0,7)}
function dot(px,py,r,col,b){x.save();x.globalAlpha*=clamp(b);x.fillStyle=col;if(b>.3){x.shadowColor=col;x.shadowBlur=8}x.beginPath();x.arc(px,py,r,0,7);x.fill();x.restore()}
function thick(pts,w,col,a){x.save();x.globalAlpha*=(a??1);x.lineWidth=w;x.strokeStyle=col||_c;x.lineCap='round';x.lineJoin='round';P(pts);x.stroke();x.restore()}
// 金属のふた：暗い地に、斜めの光沢を重ねて、いまの path を塗り、縁を描く。tint は発熱などの色
function SM(x0,y0,x1,y1,tint,ta){x.fillStyle=DK;x.fill();const g=x.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,'rgba(220,230,246,.34)');g.addColorStop(.45,'rgba(150,168,198,.12)');g.addColorStop(1,'rgba(210,222,240,.26)');x.fillStyle=g;x.fill();if(tint){x.save();x.globalAlpha*=ta;x.fillStyle=tint;x.fill();x.restore()}S(null)}
function spin(o,rps){return o.t===undefined?0:o.t*rps*6.2832}
// ファンの羽根（中心 cx,cy、半径 r、角度 ang、枚数 n）。hub は中心の丸
function blades(cx,cy,r,ang,n,col,fa){x.save();x.translate(cx,cy);x.rotate(ang);for(let i=0;i<n;i++){x.save();x.rotate(i*6.2832/n);x.beginPath();x.moveTo(r*.26,-r*.04);x.quadraticCurveTo(r*.75,-r*.5,r*.97,-r*.2);x.quadraticCurveTo(r*.86,r*.34,r*.26,r*.2);x.closePath();x.fillStyle=rgba(col,fa);x.fill();x.lineWidth=Math.max(1,_L*.55);x.strokeStyle=col;x.globalAlpha*=.9;x.stroke();x.restore()}
 x.beginPath();x.arc(0,0,r*.27,0,7);x.fillStyle=DK;x.fill();x.lineWidth=_L*.8;x.strokeStyle=col;x.stroke();x.restore()}
function lvlCol(l){return l>.5?GREEN:l>.25?GOLD:RED}

// ---- 機器の共通の外枠：位置・倍率・色・濃さ・名前札（o.ly で名前の高さを変えられる）----
function dev(name,defCol,ly,body){K[name]=function(px,py,o={}){const s=o.s||1,a=o.a??1,on=o.on??1;_on=on;_L=2.8/Math.sqrt(s);_c=on>=1?(o.col||defCol):cmix('#66728a',o.col||defCol,on);
  x.save();x.globalAlpha*=a*(.5+.5*on);x.translate(px,py);x.scale(s,s);x.lineJoin='round';x.lineCap='round';body(o,s);x.restore();
  if(o.label){const y=py+(o.ly??ly)*s;fit14(o.label,px,y,Math.max(120,170*s),17,INK,{w:700,a});if(o.sub)fit14(o.sub,px,y+22,Math.max(120,170*s),14,DIM,{a})}}}

// CPU を上から：基板、まわりの端子、金属のふた（四すみと辺の切り欠き）、ふたの刻印
dev('cpuChip',BLUE,60,(o)=>{const h=clamp(o.hot||0),hc=ramp(.5+h*.5);
 R(-38,-38,76,76,5);S();R(-38,-38,76,76,5);F(_c,.08);
 for(let i=0;i<10;i++){const p=-31.5+i*7;for(const sd of[-1,1]){P([[p,sd*38],[p,sd*44]]);D(.75,.85);P([[sd*38,p],[sd*44,p]]);D(.75,.85)}}
 P([[-38,-38],[-24,-38],[-38,-24]],1);F(GOLD,.85);
 for(const [cx,cy] of[[-32,30],[-24,33],[32,-30],[24,-33],[32,30],[-32,-12]]){R(cx-2.4,cy-1.6,4.8,3.2,.8);F(_c,.35)}
 const lid=()=>{x.beginPath();x.moveTo(-23,-28);x.lineTo(-8,-28);x.lineTo(-6,-25);x.lineTo(6,-25);x.lineTo(8,-28);x.lineTo(23,-28);x.quadraticCurveTo(28,-28,28,-23);x.lineTo(28,-8);x.lineTo(25,-6);x.lineTo(25,6);x.lineTo(28,8);x.lineTo(28,23);x.quadraticCurveTo(28,28,23,28);x.lineTo(8,28);x.lineTo(6,25);x.lineTo(-6,25);x.lineTo(-8,28);x.lineTo(-23,28);x.quadraticCurveTo(-28,28,-28,23);x.lineTo(-28,8);x.lineTo(-25,6);x.lineTo(-25,-6);x.lineTo(-28,-8);x.lineTo(-28,-23);x.quadraticCurveTo(-28,-28,-23,-28);x.closePath()};
 lid();if(h>0){x.save();x.shadowColor=hc;x.shadowBlur=8+22*h;x.fillStyle=DK;x.fill();x.restore()}SM(-28,-28,28,28,h>0?hc:null,.15+.5*h);
 R(-18,-18,36,36,3);D(.5,.7);
 P([[-11,-8],[11,-8]]);D(.55,.9);P([[-11,-1],[4,-1]]);D(.4,.9);P([[-11,6],[8,6]]);D(.3,.9);C(-13,13,1.5);F(_c,.7)});

// 拡張カード：横長の基板に、冷却板のおおい（ファン 2 つ・ひれ）、金めっきの端子の歯、補助電源の口、金具
dev('gpuCard',GREEN,46,(o)=>{const ang=spin(o,_on>.5?1.6:0);
 R(-47,16,98,7,1);S();
 R(-47,-24,98,42,6);SM(-47,-24,51,18);
 R(-54,-26,6,48,1.5);SM(-54,-26,-48,22);for(let i=0;i<3;i++){R(-52.6,-18+i*10,3.2,6,.8);D(.6,.8)}
 for(const cx of[-22,20]){C(cx,-3,16.5);x.fillStyle=DK;x.fill();D(.8,.8);blades(cx,-3,15,ang+(cx>0?.4:0),7,_c,.22);C(cx,-3,16.5);D(.5,.7)}
 for(let i=0;i<3;i++){P([[39+i*4.4,-20],[39+i*4.4,14]]);D(.6,.9)}
 R(8,-31,24,8,1.5);S();for(let i=0;i<4;i++){dot(13+i*5.4,-27,1.2,_c,.7)}
 for(let i=0;i<17;i++){if(i===4)continue;R(-37+i*3.45,23,2,7,.4);F(GOLD,.92)}
 P([[-47,34],[-47,32]]);D(0,0)});

// メモリ：細長い基板にチップ、中央の小さな管理チップ、下に端子の列と切り欠き、両端の留め具の切り込み
dev('dimm',TEAL,36,(o)=>{x.translate(0,-2);
 x.beginPath();x.moveTo(-52,-14);x.lineTo(52,-14);x.lineTo(52,16);x.lineTo(-10.5,16);x.lineTo(-10.5,10);x.lineTo(-14,10);x.lineTo(-14,16);x.lineTo(-52,16);x.closePath();S();
 for(const sd of[-1,1]){x.beginPath();x.arc(sd*52,5,3.4,-1.5708,1.5708,sd<0);x.closePath();x.fillStyle=DK;x.fill();x.save();x.strokeStyle=_c;x.lineWidth=_L*.8;x.stroke();x.restore()}
 for(let i=0;i<4;i++){const cx=-46+i*10.6;R(cx,-10,8.4,16,1.2);x.fillStyle='rgba(8,16,30,1)';x.fill();D(.9,.8);C(cx+2,-7,.9);F(_c,.7)}
 for(let i=0;i<4;i++){const cx=6+i*10.6;R(cx,-10,8.4,16,1.2);x.fillStyle='rgba(8,16,30,1)';x.fill();D(.9,.8);C(cx+2,-7,.9);F(_c,.7)}
 R(-3,-6,6,8,1);F(GOLD,.5);D(.9,.8);
 P([[-46,9],[-8,9]]);D(.25,.7);P([[6,9],[50,9]]);D(.25,.7);
 for(let i=0;i<36;i++){const px=-49+i*2.75;if(px>-15&&px<-9.5)continue;P([[px,10.5],[px,15]]);x.save();x.strokeStyle=GOLD;x.globalAlpha*=.9;x.lineWidth=1.5;x.stroke();x.restore()}});

// 小型の記憶装置（M.2 形）：細長い板、片端の端子と切り欠き、制御チップと記憶チップ、反対端の取り付け穴
dev('nvme',GOLD,30,(o)=>{
 x.beginPath();x.moveTo(-50,-11);x.lineTo(44,-11);x.arc(44,0,11,-1.5708,1.5708);x.lineTo(-50,11);x.closePath();S();
 for(let i=0;i<9;i++){const py=-9+i*2.3;if(py>1&&py<4.2)continue;P([[-50,py],[-44,py]]);x.save();x.strokeStyle=GOLD;x.lineWidth=1.4;x.stroke();x.restore()}
 P([[-44,1.5],[-44,4.2]]);D(.5,.8);
 R(-37,-7,14,14,1.5);x.fillStyle='rgba(8,16,30,1)';x.fill();D(1,.8);C(-34,-4,1);F(_c,.8);
 R(-18,-8,22,16,1.5);x.fillStyle='rgba(8,16,30,1)';x.fill();D(1,.8);P([[-14,-3],[0,-3]]);D(.3,.8);
 R(8,-8,22,16,1.5);x.fillStyle='rgba(8,16,30,1)';x.fill();D(1,.8);P([[12,-3],[26,-3]]);D(.3,.8);
 C(44,0,4.4);x.fillStyle=DK;x.fill();D(.9,.9);C(44,0,1.8);F(_c,.6)});

// サーバーの電源ユニット：箱、ファンの格子、交流の差し込み口、取っ手、ランプ
dev('psu',GOLD,44,(o)=>{const ang=spin(o,_on>.5?1:0);
 R(-47,-26,88,52,4);SM(-47,-26,41,26);
 C(-20,0,21);x.fillStyle=DK;x.fill();D(.9,.8);blades(-20,0,18,ang,5,_c,.16);
 for(const r of[8,14.5,21]){C(-20,0,r);D(.4,.7)}
 for(let i=0;i<8;i++){const a=i*Math.PI/4+.39;P([[-20+Math.cos(a)*7,Math.sin(a)*7],[-20+Math.cos(a)*21,Math.sin(a)*21]]);D(.28,.7)}
 R(10,-4,26,16,2);x.fillStyle='rgba(8,16,30,1)';x.fill();D(.8,.9);for(const px of[17,23,29]){R(px-1.4,0,2.8,6,.5);F(_c,.7)}
 dot(33,-17,2.8,GREEN,_on);dot(25,-17,2.8,GOLD,_on*.35);P([[10,-17],[19,-17]]);D(.35,.8);
 R(41,-14,11,28,5);S();R(45,-8,3,16,1.5);D(.5,.8)});

// ファン：四角い枠、四すみのねじ穴、羽根（o.t で回る。o.rpm）、ハブ
dev('fan',TEAL,56,(o)=>{const rpm=o.rpm??1200,rps=Math.min(3,rpm/600),ang=spin(o,_on>.5?rps:0);
 R(-37,-37,74,74,10);S();R(-37,-37,74,74,10);F(_c,.05);
 for(const sx of[-1,1])for(const sy of[-1,1]){C(sx*29,sy*29,3.4);D(.6,.9)}
 C(0,0,31);x.fillStyle=DK;x.fill();D(.9,.8);
 if(rps>1.8){for(let i=0;i<3;i++){x.beginPath();x.arc(0,0,23,ang+i*2.09,ang+i*2.09+1.2);x.save();x.globalAlpha*=.18;x.lineWidth=14;x.strokeStyle=_c;x.stroke();x.restore()}}
 blades(0,0,30,ang,7,_c,rps>1.8?.1:.24)});

// 光トランシーバ：細長い金属の箱、後ろの金めっき端子、引き手、先の光の口（o.on で光る）
dev('optic',BLUE,32,(o)=>{x.translate(-2,5);const lit=_on>=.5,t=o.t;
 R(-48,-8,6,16,1);x.fillStyle=DK;x.fill();for(let i=0;i<6;i++){P([[-48,-6+i*2.4],[-43,-6+i*2.4]]);x.save();x.strokeStyle=GOLD;x.lineWidth=1.3;x.stroke();x.restore()}
 R(-42,-13,72,26,3);SM(-42,-13,30,13);
 for(let i=0;i<4;i++){P([[-30+i*4.5,-13],[-30+i*4.5,13]]);D(.4,.8)}
 R(-8,-8,24,16,2);D(.5,.7);P([[-4,-3],[12,-3]]);D(.3,.9);P([[-4,3],[6,3]]);D(.3,.9);
 R(30,-10,12,20,2);x.fillStyle='rgba(8,16,30,1)';x.fill();D(1,.9);
 for(const py of[-4.5,4.5]){C(36,py,2.6);x.fillStyle=lit?rgba(_c,.9):DK;x.save();if(lit){x.shadowColor=_c;x.shadowBlur=10}x.fill();x.restore();C(36,py,2.6);D(.8,.7)}
 x.beginPath();x.moveTo(-6,-13);x.lineTo(-6,-21);x.quadraticCurveTo(-6,-25,-2,-25);x.lineTo(22,-25);x.quadraticCurveTo(26,-25,26,-21);x.lineTo(26,-13);S(null);
 if(lit){for(const py of[-4.5,4.5]){const fl=t===undefined?1:.75+.25*Math.sin(t*9+py);const g=x.createLinearGradient(40,0,56,0);g.addColorStop(0,rgba(_c,.7*fl));g.addColorStop(1,rgba(_c,0));x.fillStyle=g;x.beginPath();x.moveTo(40,py-1.2);x.lineTo(58,py-6);x.lineTo(58,py+6);x.lineTo(40,py+1.2);x.closePath();x.fill()}}});

// ネットワークスイッチ（1U）：両端の取り付け耳、口が 2 段、右に上りの大きな口、ランプ（o.t でまたたく）
dev('switchBox',TEAL,34,(o)=>{const t=o.t;
 R(-54,-17,108,34,3);SM(-54,-17,54,17);
 for(const sx of[-1,1]){R(sx<0?-58:54,-12,4,24,1);D(.8,.8)}
 R(-50,-12,14,24,2);D(.4,.7);dot(-46,-6,1.8,GREEN,_on);dot(-46,0,1.8,GOLD,_on*.5);dot(-46,6,1.8,TEAL,_on);dot(-40,-6,1.8,GREEN,_on);
 const blink=(i)=>{const r=rnd(i*3.7+1);return _on*(t!==undefined?(Math.sin(t*(3+r*7)+r*30)>-.15?1:.18):.9)};
 for(let r=0;r<2;r++)for(let i=0;i<7;i++){const px=-31+i*8.2,py=-12+r*13;R(px,py,6.6,9,1);D(.8,.8);dot(px+3.3,py+4.5,1.5,rnd(i*5+r*11)>.7?GOLD:GREEN,blink(i+r*7))}
 for(let r=0;r<2;r++)for(let i=0;i<2;i++){const px=29+i*12.5,py=-12+r*13;R(px,py,10.5,9,1.5);S();dot(px+5.25,py+4.5,1.6,BLUE,blink(i+r*2+40))}});

// 無停電電源：背の高い箱、表示窓（残量の目盛）、ランプ、蓄電池の印、通気の溝
dev('upsBox',GREEN,62,(o)=>{const lv=clamp(o.level??.75);
 R(-29,-46,58,92,5);SM(-29,-46,29,46);
 R(-21,-38,42,24,2);x.fillStyle='rgba(6,20,26,1)';x.fill();D(.9,.8);
 for(let i=0;i<5;i++){R(-17+i*7.4,-32,5.4,12,1);F(lvlCol(lv),lv>i/5+.02?.9:.12)}
 dot(-14,-6,2.4,GREEN,_on);dot(-6,-6,2.4,GOLD,_on*.3);dot(2,-6,2.4,RED,o.alarm?1:.15);R(12,-9,9,6,1.5);D(.6,.8);
 R(-15,4,28,18,2);S();R(13,9,3.5,8,1);F(_c,.9);for(let i=0;i<3;i++){R(-12+i*8.2,7,6,12,1);F(_c,.55)}
 for(let i=0;i<5;i++){P([[-19,30+i*3.4],[19,30+i*3.4]]);D(.35,.7)}
 R(-24,46,9,3,1);F(_c,.8);R(15,46,9,3,1);F(_c,.8)});

// 蓄電池の棚：枠の中に段、各段に電池の箱（端子つき）。o.level 0〜1 の残量（色も変わる）
dev('battRack',GREEN,62,(o)=>{const lv=clamp(o.level??.8),lc=lvlCol(lv);
 R(-31,-46,62,92,4);S();R(-25,-42,50,5,1.5);D(.6,.8);R(-25,-42,50*lv,5,1.5);F(lc,.75);
 for(let r=0;r<4;r++){const y=-32+r*20;R(-26,y,52,17,2);D(.55,.8);
  for(let j=0;j<4;j++){const bx=-23.5+j*12.4;R(bx,y+3.2,10.4,11,1.5);x.fillStyle=DK;x.fill();D(.9,.8);
   const fh=11*lv;R(bx+.8,y+3.2+11-fh+.1,8.8,Math.max(0,fh-.2),1);F(lc,.5);R(bx+2,y+1.6,2.2,1.6,.4);F(_c,.9);R(bx+6.4,y+1.6,2.2,1.6,.4);F(_c,.5)}}
 R(-26,47,52,3,1);F(_c,.6)});

// 非常用発電機：ラジエータ、エンジン（頭が 3 つ）、発電機、排気の管とマフラー、台枠。o.on で振動の線
dev('genset',GOLD,54,(o)=>{const run=_on>.5,t=o.t,jx=run&&t!==undefined?Math.sin(t*53)*.9:0;x.translate(jx,0);
 R(-54,31,108,6,1.5);S();for(const fx of[-46,38]){R(fx,37,8,4,1);F(_c,.7)}
 R(-54,-14,13,42,2);S();for(let i=0;i<6;i++){P([[-52,-9+i*6.4],[-43,-9+i*6.4]]);D(.5,.8)}
 R(-36,-8,40,36,3);S();for(let i=0;i<3;i++){R(-32+i*12.4,-16,9.6,8,1.6);S()}
 R(-30,-1,27,17,2);D(.4,.7);P([[-27,6],[-8,6]]);D(.3,.9);
 R(4,-2,6,30,1.5);S();
 R(10,-8,40,36,7);SM(10,-8,50,28);for(let i=0;i<5;i++){P([[18+i*7,-8],[18+i*7,28]]);D(.3,.8)}
 R(23,-17,15,9,1.5);S();dot(30.5,-12.5,1.6,GOLD,_on);
 P([[-14,-16],[-14,-32]]);x.save();x.lineWidth=_L*2.6;x.strokeStyle=_c;x.lineCap='round';x.stroke();x.restore();
 R(-30,-46,42,14,7);SM(-30,-46,12,-32);P([[-24,-39],[6,-39]]);D(.35,.8);
 P([[12,-39],[26,-39],[26,-47]]);x.save();x.lineWidth=_L*2;x.strokeStyle=_c;x.stroke();x.restore();
 if(run){for(const sd of[-1,1]){for(let i=0;i<2;i++){x.beginPath();x.arc(sd<0?-40:56,10,6+i*5,sd<0?2.2:-.9,sd<0?4.1:.9);D(.6-i*.22,.9)}}
  if(t!==undefined)for(let i=0;i<4;i++){const p=(t*.5+i/4)%1;circ(26+Math.sin(p*5+i)*3,-52-p*20,2.5+p*6,'#fff',{a:(1-p)*.2})}}});

// 変圧器：油の入った本体、両脇の放熱のひだ、上に 3 本のがい管、窓に「2 つの巻線」の記号
dev('xfmr',BLUE,58,(o)=>{
 for(const sd of[-1,1])for(let i=0;i<4;i++){R(sd<0?-47+i*3.8:33+i*3.8,-6,2.8,36,1);x.fillStyle=DK;x.fill();D(.9,.8)}
 R(-32,-12,64,46,4);SM(-32,-12,32,34);
 for(const bx of[-17,0,17]){R(bx-3,-34,6,22,2);S();for(let j=0;j<3;j++){x.beginPath();x.ellipse(bx,-17-j*5,6.4,1.7,0,0,7);x.fillStyle=DK;x.fill();D(.9,.8)}C(bx,-37,2.6);F(_c,.95)}
 R(-22,-6,44,34,3);x.fillStyle='rgba(6,14,26,1)';x.fill();D(.5,.7);
 for(let i=0;i<3;i++){const cy=3+i*10;x.beginPath();x.arc(-9,cy,5,1.5708,4.712);D(1,1.1);x.beginPath();x.arc(9,cy,5,-1.5708,1.5708);D(1,1.1)}
 P([[-2.2,-3],[-2.2,26]]);D(.8,.9);P([[2.2,-3],[2.2,26]]);D(.8,.9);
 R(-30,34,60,4,1);F(_c,.7)});

// 遮断器の記号（単線結線図の調子）：下の端子、刃、上の接点、刃の先の「×」。o.open 0 閉じる〜1 開く。o.arc で開くときの火花
dev('breaker',RED,50,(o)=>{const op=clamp(o.open||0),ang=op*.56;
 R(-26,-40,52,80,8);x.fillStyle=rgba(_c,.05);x.fill();D(.25,.7);
 P([[0,40],[0,12]]);x.save();x.lineWidth=_L*1.4;x.strokeStyle=_c;x.stroke();x.restore();
 P([[0,-40],[0,-18]]);x.save();x.lineWidth=_L*1.4;x.strokeStyle=_c;x.stroke();x.restore();
 C(0,12,3.4);F(_c,1);P([[-6,-18],[6,-18]]);D(1,1.2);
 const bx=Math.sin(ang)*30,by=12-Math.cos(ang)*30;P([[0,12],[bx,by]]);x.save();x.lineWidth=_L*1.8;x.strokeStyle=_c;x.shadowColor=_c;x.shadowBlur=9;x.stroke();x.restore();
 const ux=Math.sin(ang),uy=-Math.cos(ang),px2=Math.cos(ang),py2=Math.sin(ang);const mx=bx-ux*7,my=by-uy*7;
 P([[mx-6,my-6],[mx+6,my+6]]);D(1,1.3);P([[mx-6,my+6],[mx+6,my-6]]);D(1,1.3);
 const ar=o.arc||0;if(ar>0&&op>.02&&op<.95){for(let i=0;i<5;i++){const a=i*1.26+.3;P([[0,-18],[Math.cos(a)*(9+ar*5)*(i%2?.7:1),-18+Math.sin(a)*(9+ar*5)]]);x.save();x.globalAlpha*=ar*.9;x.strokeStyle=GOLD2;x.lineWidth=_L*.9;x.shadowColor=GOLD;x.shadowBlur=10;x.stroke();x.restore()}}});

// 冷却液の分配装置：箱、表示窓、ポンプ（羽根が回る）、熱交換器の板、冷たい管（BLUE）と熱い管（RED）の口
dev('cdu',BLUE,58,(o)=>{const ang=spin(o,_on>.5?.8:0);
 R(-40,-43,80,82,4);SM(-40,-43,40,39);
 R(-32,-37,34,13,2);x.fillStyle='rgba(6,20,26,1)';x.fill();D(.8,.8);P([[-28,-30],[-12,-30]]);D(.5,.9);dot(-5,-30.5,2,GREEN,_on);
 C(-14,6,19);x.fillStyle=DK;x.fill();D(1,.9);
 x.save();x.translate(-14,6);x.rotate(ang);for(let i=0;i<6;i++){x.rotate(1.0472);x.beginPath();x.moveTo(3,0);x.quadraticCurveTo(10,-4,16,-13);x.lineWidth=_L*.9;x.strokeStyle=_c;x.stroke()}x.restore();C(-14,6,3.2);F(_c,.9);
 R(13,-15,24,52,2);D(.9,.8);for(let i=0;i<6;i++){const px=16+i*3.6;P([[px,-12],[px,34]]);x.save();x.globalAlpha*=.8;x.strokeStyle=i%2?RED:BLUE;x.lineWidth=1.5;x.stroke();x.restore()}
 R(40,-8,12,8,1.5);x.fillStyle=BLUE;x.save();x.globalAlpha*=.85;x.fill();x.restore();S(null);R(40,24,12,8,1.5);x.fillStyle=RED;x.save();x.globalAlpha*=.85;x.fill();x.restore();S(null);
 R(-36,39,72,4,1);F(_c,.6)});

// 冷凍機（空冷）：横長の箱、凝縮器のひれ、制御盤、上に 2 つのファン（斜めから見る）、配管の口
dev('chiller',TEAL,46,(o)=>{const ang=spin(o,_on>.5?1.5:0);
 R(-52,-3,104,38,3);SM(-52,-3,52,35);
 for(let i=0;i<14;i++){P([[-46+i*3.9,3],[-46+i*3.9,29]]);D(.35,.8)}
 R(10,3,24,16,2);x.fillStyle='rgba(8,16,30,1)';x.fill();D(.8,.8);dot(16,11,2.2,GREEN,_on);dot(23,11,2.2,GOLD,_on*.4);dot(30,11,2.2,RED,.15);
 R(8,24,32,8,4);D(.7,.8);
 for(const cx of[-27,19]){P([[cx-19,-12],[cx-19,-3]]);D(1,1);P([[cx+19,-12],[cx+19,-3]]);D(1,1);x.beginPath();x.ellipse(cx,-3,19,7,0,0,3.1416);D(1,1);
  x.beginPath();x.ellipse(cx,-12,19,7,0,0,7);x.fillStyle=DK;x.fill();D(1,1);
  x.save();x.translate(cx,-12);x.scale(1,.37);blades(0,0,17,ang+cx,5,_c,.25);x.restore()}
 R(52,20,6,5,1);x.fillStyle=BLUE;x.fill();R(52,28,6,5,1);x.fillStyle=RED;x.fill()});

// 冷却塔：台形の塔、ルーバー、上のファン筒、下の水槽、立ちのぼる湯気（o.t）
dev('ctower',BLUE,58,(o)=>{const t=o.t,live=_on>.5;
 R(-40,32,80,9,2);S();
 x.beginPath();x.moveTo(-35,32);x.lineTo(-24,-24);x.lineTo(24,-24);x.lineTo(35,32);x.closePath();SM(-35,-24,35,32);
 for(let i=0;i<5;i++){const y=-12+i*9,hw=24+(y+24)/56*11;P([[-hw+1,y],[hw-1,y+4]]);D(.45,.8)}
 P([[-29,6],[-29,32]]);D(.2,.7);P([[29,6],[29,32]]);D(.2,.7);
 P([[-20,-24],[-20,-32]]);D(1,1);P([[20,-24],[20,-32]]);D(1,1);x.beginPath();x.ellipse(0,-24,20,6,0,0,3.1416);D(1,1);
 x.beginPath();x.ellipse(0,-32,20,6,0,0,7);x.fillStyle=DK;x.fill();D(1,1);
 x.save();x.translate(0,-32);x.scale(1,.3);blades(0,0,18,spin(o,live?1.2:0),6,_c,.25);x.restore();
 R(35,14,9,5,1);x.fillStyle=BLUE;x.fill();R(-44,14,9,5,1);x.fillStyle=RED;x.fill();
 if(live)for(let i=0;i<8;i++){const p=t===undefined?i/8:(t*.38+i/8)%1,xx=(rnd(i+3)-.5)*16+Math.sin(p*5+i)*7+p*6,yy=-38-p*44,r=5+p*13;circ(xx,yy,r,'#fff',{a:(1-p)*.3})}});

// 空調機：箱、表示窓、コイルとフィルタ、ファン、風の口。o.dir 'd' 下向き（既定）・'r' 横向き。風の矢印は o.t で流れる
dev('crah',TEAL,72,(o)=>{const dir=o.dir||'d',t=o.t,live=_on>.5,ang=spin(o,live?1.4:0);
 R(-30,-40,60,76,3);SM(-30,-40,30,36);
 R(-23,-34,24,10,2);x.fillStyle='rgba(6,20,26,1)';x.fill();D(.8,.8);dot(8,-29,2.2,GREEN,_on);dot(16,-29,2.2,GOLD,_on*.35);
 R(-23,-18,46,26,2);x.save();x.clip();for(let i=-6;i<12;i++){P([[-23+i*6,8],[-23+i*6+14,-18]]);D(.35,.8)}x.restore();R(-23,-18,46,26,2);D(.6,.8);
 C(0,22,11);x.fillStyle=DK;x.fill();D(.8,.8);blades(0,22,10,ang,5,_c,.25);
 const ph=t===undefined?.5:(t*.9)%1;
 if(dir==='d'){P([[-30,36],[-37,45],[37,45],[30,36]],1);S();for(let i=0;i<3;i++){const ax=-17+i*17;for(let j=0;j<2;j++){const p=(ph+j*.5)%1,yy=49+p*14;if(!live)continue;P([[ax-4,yy-3],[ax,yy+2],[ax+4,yy-3]]);x.save();x.globalAlpha*=(1-p)*.95;x.lineWidth=_L*1.1;x.strokeStyle=BLUE;x.shadowColor=BLUE;x.shadowBlur=6;x.stroke();x.restore()}}
  if(live){P([[-5,-56],[0,-50],[5,-56]]);x.save();x.lineWidth=_L;x.strokeStyle=RED;x.globalAlpha*=.8;x.stroke();x.restore();P([[0,-62],[0,-50]]);x.save();x.lineWidth=_L;x.strokeStyle=RED;x.globalAlpha*=.5;x.stroke();x.restore()}}
 else{for(let i=0;i<4;i++){P([[30,-4+i*8],[34,-4+i*8]]);D(.9,1)}for(let i=0;i<3;i++){const ay=-2+i*11;for(let j=0;j<2;j++){const p=(ph+j*.5)%1,xx=38+p*16;if(!live)continue;P([[xx-3,ay-4],[xx+2,ay],[xx-3,ay+4]]);x.save();x.globalAlpha*=(1-p)*.95;x.lineWidth=_L*1.1;x.strokeStyle=BLUE;x.shadowColor=BLUE;x.shadowBlur=6;x.stroke();x.restore()}}}});

// ======================= 構造の絵 =======================
function blink(t,i,on){const r=rnd(i*3.7+1);return on*(t!==undefined?(Math.sin(t*(2.5+r*6)+r*30)>-.15?1:.18):.9)}
function plate(px,py,w,h,col,a,fill){x.save();x.globalAlpha*=a;x.beginPath();x.roundRect(px,py,w,h,Math.min(8,h/2));x.fillStyle=fill||'rgba(8,16,30,.86)';x.fill();x.lineWidth=1.5;x.strokeStyle=rgba(col,.55);x.stroke();x.restore()}
function lay(rx,ry,rw,rh,fn){x.save();let lw=rw,lh=rh;if(rw>rh){x.translate(rx,ry+rh);x.rotate(-Math.PI/2);lw=rh;lh=rw}else x.translate(rx,ry);fn(lw,lh);x.restore()}

// ---- K.board：サーバーの基板を上から見た図 ----
const PCOL={cpu:BLUE,dimm:TEAL,gpu:GREEN,nvme:GOLD,nic:BLUE,psu:GOLD,fan:TEAL,slot:DIM,bmc:GREEN,vrm:GOLD2,hs:DIM};
const PART={
cpu(rx,ry,rw,rh,st){R(rx,ry,rw,rh,4);S();const m=Math.min(rw,rh)*.14;R(rx+m*.45,ry+m*.45,rw-m*.9,rh-m*.9,3);D(.35,.7);
 for(let i=0;i<5;i++){const q=.2+i*.15;P([[rx+rw*q,ry],[rx+rw*q,ry+m*.45]]);D(.5,.8);P([[rx+rw*q,ry+rh],[rx+rw*q,ry+rh-m*.45]]);D(.5,.8)}
 const lx=rx+m,ly=ry+m,w2=rw-2*m,h2=rh-2*m;R(lx,ly,w2,h2,4);SM(lx,ly,lx+w2,ly+h2);R(lx+m*.7,ly+m*.7,w2-m*1.4,h2-m*1.4,2);D(.45,.7);
 P([[lx+m*1.3,ly+h2*.45],[lx+w2-m*1.3,ly+h2*.45]]);D(.3,.8);P([[lx+m*1.3,ly+h2*.58],[lx+w2*.6,ly+h2*.58]]);D(.25,.8);
 P([[rx,ry],[rx+m*1.2,ry],[rx,ry+m*1.2]],1);F(GOLD,.85)},
dimm(rx,ry,rw,rh,st){const n=st.n||1;lay(rx,ry,rw,rh,(lw,lh)=>{const sw=lw/n;for(let i=0;i<n;i++){const bx=i*sw+sw*.14,bw=sw*.72;R(bx,0,bw,lh,2);S();R(bx+bw*.14,lh*.05,bw*.72,lh*.9,1.5);D(.5,.7);
  for(let k=0;k<8;k++){const cy=lh*.1+k*lh*.1;R(bx+bw*.28,cy,bw*.44,lh*.075,1);x.fillStyle='rgba(8,16,30,1)';x.fill();D(.7,.7)}
  P([[bx+bw*.14,lh*.62],[bx+bw*.3,lh*.62]]);D(.8,1);R(bx+bw*.3,-2,bw*.4,4,1);F(_c,.8);R(bx+bw*.3,lh-2,bw*.4,4,1);F(_c,.8)}})},
nvme(rx,ry,rw,rh,st){lay(rx,ry,rw,rh,(lw,lh)=>{R(0,0,lw,lh,2);S();const n=3;for(let i=0;i<n;i++){R(lw*.2,lh*(.06+i*.3),lw*.6,lh*.25,1.5);x.fillStyle='rgba(8,16,30,1)';x.fill();D(.8,.8)}
  for(let i=0;i<7;i++){P([[lw*.2+i*lw*.1,lh],[lw*.2+i*lw*.1,lh-3]]);x.save();x.strokeStyle=GOLD;x.lineWidth=1.3;x.stroke();x.restore()}})},
nic(rx,ry,rw,rh,st){lay(rx,ry,rw,rh,(lw,lh)=>{R(0,0,lw,lh,3);S();R(lw*.1,lh*.04,lw*.8,lh*.22,2);S();R(lw*.16,lh*.07,lw*.28,lh*.14,1);D(.7,.8);R(lw*.56,lh*.07,lw*.28,lh*.14,1);D(.7,.8);
  R(lw*.14,lh*.34,lw*.72,lh*.3,2);SM(lw*.14,lh*.34,lw*.86,lh*.64);for(let i=0;i<5;i++){P([[lw*.2+i*lw*.15,lh*.37],[lw*.2+i*lw*.15,lh*.61]]);D(.4,.8)}
  for(let i=0;i<9;i++){P([[lw*.15+i*lw*.08,lh],[lw*.15+i*lw*.08,lh-3]]);x.save();x.strokeStyle=GOLD;x.lineWidth=1.3;x.stroke();x.restore()}})},
gpu(rx,ry,rw,rh,st){lay(rx,ry,rw,rh,(lw,lh)=>{R(0,0,lw,lh,4);SM(0,0,lw,lh);const n=Math.max(1,Math.min(3,Math.round(lh/lw/1.15))),side=Math.min(lw*.84,lh/n*.88),ang=spin(st,1.5);
  for(let i=0;i<n;i++){const cx=lw/2,cy=lh/n*(i+.5);C(cx,cy,side/2);x.fillStyle=DK;x.fill();D(.8,.8);blades(cx,cy,side/2-1,ang,7,_c,.2)}
  R(lw*.28,-4,lw*.4,5,1);F(_c,.8);for(let i=0;i<8;i++){P([[lw*.1+i*lw*.1,lh],[lw*.1+i*lw*.1,lh-3]]);x.save();x.strokeStyle=GOLD;x.lineWidth=1.3;x.stroke();x.restore()}})},
psu(rx,ry,rw,rh,st){R(rx,ry,rw,rh,4);SM(rx,ry,rx+rw,ry+rh);const r=Math.min(rw,rh)*.34,cx=rx+Math.min(rw*.3,rh*.5),cy=ry+rh/2;C(cx,cy,r);x.fillStyle=DK;x.fill();D(.8,.8);blades(cx,cy,r-1,spin(st,1),5,_c,.16);C(cx,cy,r*.6);D(.35,.7);
  for(let i=0;i<5;i++){P([[rx+rw*.62,ry+rh*(.2+i*.15)],[rx+rw*.92,ry+rh*(.2+i*.15)]]);D(.3,.8)}},
fan(rx,ry,rw,rh,st){const n=st.n||1;lay(rx,ry,rw,rh,(lw,lh)=>{const side=Math.min(lw,lh/n),ang=spin(st,1.6);for(let i=0;i<n;i++){const cy=lh/n*(i+.5),cx=lw/2;R(cx-side/2+1,cy-side/2+1,side-2,side-2,4);S();C(cx,cy,side*.4);x.fillStyle=DK;x.fill();D(.7,.8);blades(cx,cy,side*.39,ang+i*.7,7,_c,.2)}})},
slot(rx,ry,rw,rh,st){lay(rx,ry,rw,rh,(lw,lh)=>{R(0,0,lw,lh,1.5);S();R(lw*.3,lh*.03,lw*.4,lh*.94,1);D(.5,.8);P([[lw*.1,lh*.62],[lw*.9,lh*.62]]);x.save();x.strokeStyle=DK;x.lineWidth=2.4;x.stroke();x.restore();for(let i=0;i<12;i++){const yy=lh*(.06+i*.075);if(Math.abs(yy-lh*.62)<3)continue;P([[lw*.36,yy],[lw*.64,yy]]);D(.2,.7)}})},
bmc(rx,ry,rw,rh,st){R(rx,ry,rw,rh,2);S();const g=4;for(let i=0;i<g;i++)for(let j=0;j<g;j++){C(rx+rw*(.2+i*.2),ry+rh*(.2+j*.2),Math.min(rw,rh)*.035+.6);F(_c,.45)}C(rx+rw*.1,ry+rh*.1,1.6);F(_c,.9)},
vrm(rx,ry,rw,rh,st){const n=st.n||4,hor=rw>=rh,cs=hor?rw/n:rh/n;for(let i=0;i<n;i++){const cx=hor?rx+i*cs:rx,cy=hor?ry:ry+i*cs,w2=hor?cs:rw,h2=hor?rh:cs,m=Math.min(w2,h2)*.1;R(cx+m,cy+m,w2-2*m,h2-2*m,3);S();C(cx+w2/2,cy+h2/2,Math.min(w2,h2)*.28);D(.55,.8);}},
hs(rx,ry,rw,rh,st){lay(rx,ry,rw,rh,(lw,lh)=>{R(0,0,lw,lh,2);S();const n=Math.max(3,Math.floor(lw/6));for(let i=1;i<n;i++){P([[lw*i/n,lh*.06],[lw*i/n,lh*.94]]);D(.5,.8)}R(lw*.05,lh*.03,lw*.9,lh*.94,1);D(.2,.7)})}
};
K.board=function(px,py,w,h,cfg,o={}){const a=o.a??1,parts=cfg.parts||[],hl=o.hl&&o.hl.length?o.hl:null,heat=o.heat||null,t=o.t;
 x.save();x.globalAlpha*=a;
 x.beginPath();x.roundRect(px,py,w,h,10);x.fillStyle='#0b1f2b';x.fill();x.lineWidth=2.5;x.strokeStyle=rgba(GREEN,.5);x.shadowColor=GREEN;x.shadowBlur=8;x.stroke();x.shadowBlur=0;
 x.save();x.beginPath();x.rect(px+3,py+3,w-6,h-6);x.clip();x.lineWidth=1.4;x.strokeStyle=rgba(GREEN,.1);
 for(let i=0;i<26;i++){const sx=px+10+rnd(i*3+1)*(w-20),sy=py+10+rnd(i*3+2)*(h-20),hz=rnd(i*3+3)>.5,L=50+rnd(i+9)*170,j=(rnd(i+19)-.5)*40;x.beginPath();x.moveTo(sx,sy);if(hz){x.lineTo(sx+L*.5,sy);x.lineTo(sx+L*.5+Math.abs(j),sy+j);x.lineTo(sx+L,sy+j)}else{x.lineTo(sx,sy+L*.5);x.lineTo(sx+j,sy+L*.5+Math.abs(j));x.lineTo(sx+j,sy+L)}x.stroke()}x.restore();
 for(const [hx,hy] of[[10,10],[w-10,10],[10,h-10],[w-10,h-10]]){C(px+hx,py+hy,4.2);x.fillStyle=DK;x.fill();x.lineWidth=1.5;x.strokeStyle=rgba(GREEN,.5);x.stroke()}
 const L=clamp(w/300,1.6,2.6),rects=[];
 const order=parts.map((p,i)=>i);const isHl=p=>hl?hl.includes(p.label)||hl.includes(p.id):true;
 order.sort((i,j)=>(isHl(parts[i])?1:0)-(isHl(parts[j])?1:0));
 for(const i of order){const p=parts[i],rx=px+p.x*w,ry=py+p.y*h,rw=p.w*w,rh=p.h*h,key=p.id||p.label,h0=heat&&key!==undefined&&heat[key]!==undefined?heat[key]:null,on=isHl(p),base=p.col||PCOL[p.kind]||TEAL;
  rects[i]=[rx,ry,rw,rh];
  x.save();x.globalAlpha*=on?1:.32;_L=on&&hl?L*1.25:L;_c=h0!==null?cmix(base,ramp(h0),.75):base;_on=1;
  if(on&&hl){x.shadowColor=_c;x.shadowBlur=14}
  const f=PART[p.kind]||PART.hs;f(rx,ry,rw,rh,{n:p.n,t});
  if(h0!==null){x.beginPath();x.roundRect(rx,ry,rw,rh,4);x.save();x.shadowColor=ramp(h0);x.shadowBlur=10+26*h0;x.fillStyle=rgba(ramp(h0),.14+.42*h0);x.fill();x.restore();x.lineWidth=2.4;x.strokeStyle=rgba(ramp(h0),.9);x.stroke()}
  x.restore()}
 // 名前札：部品の中 → 下 → 上 の順に、ほかの札・部品と重ならない所へ
 const placed=[],ov=(A,B)=>Math.max(0,Math.min(A[0]+A[2],B[0]+B[2])-Math.max(A[0],B[0]))*Math.max(0,Math.min(A[1]+A[3],B[1]+B[3])-Math.max(A[1],B[1]));
 parts.forEach((p,i)=>{if(!p.label)return;const z=15,tw0=tw(p.label,z,700)+14,th=z+8,[rx,ry,rw,rh]=rects[i],cx=rx+rw/2,cy=ry+rh/2;
  const cands=[];if(tw0<=rw&&rh>=th+4)cands.push([cx-tw0/2,cy-th/2]);cands.push([cx-tw0/2,ry+rh+4],[cx-tw0/2,ry-th-4],[rx+rw-tw0,ry+rh+4],[rx,ry+rh+4],[rx+rw+4,cy-th/2],[rx-tw0-4,cy-th/2]);
  let best=null,bs=1e18;cands.forEach((c,ci)=>{const R0=[c[0],c[1],tw0,th];let sc=ci*.5;if(R0[0]<px+2||R0[0]+tw0>px+w-2||R0[1]<py+2||R0[1]+th>py+h-2)sc+=1e6;for(const q of placed)sc+=ov(R0,q)*20;rects.forEach((r,j)=>{if(j!==i&&r)sc+=ov(R0,r)});if(ci>0||!(tw0<=rw))sc+=ov(R0,rects[i])*.2;if(sc<bs){bs=sc;best=R0}});
  placed.push(best);const on=isHl(p);plate(best[0],best[1],best[2],best[3],on?GOLD:DIM,on?1:.5);txt(p.label,best[0]+tw0/2,best[1]+th/2+1,z,on?INK:DIM,{w:700,a:on?1:.6})});
 // 前面の向き
 if(o.front){const d=o.front===true?'l':o.front,hz=d==='l'||d==='r',sg=(d==='l'||d==='t')?-1:1,fx=hz?(sg<0?px:px+w):0,fy=hz?0:(sg<0?py:py+h);
  x.save();x.lineWidth=5;x.strokeStyle=BLUE;x.shadowColor=BLUE;x.shadowBlur=10;x.globalAlpha*=.9;x.beginPath();if(hz){x.moveTo(fx,py+8);x.lineTo(fx,py+h-8)}else{x.moveTo(px+8,fy);x.lineTo(px+w-8,fy)}x.stroke();x.restore();
  const ph=t===undefined?.5:(t*.6)%1,gb=x.globalAlpha;x.save();x.lineWidth=2;x.lineCap='round';
  for(let r=0;r<4;r++)for(let q=0;q<3;q++){const f=(ph+q/3)%1,al=Math.sin(f*3.1416)*.28;x.strokeStyle=cmix(BLUE,RED,f);x.globalAlpha=gb*al;x.beginPath();
   if(hz){const yy=py+h*(.16+r*.23),xx=px+f*w;const dx=-sg*-1;x.moveTo(xx-5*(-sg),yy-5);x.lineTo(xx,yy);x.lineTo(xx-5*(-sg),yy+5)}
   else{const xx=px+w*(.16+r*.23),yy=py+f*h;x.moveTo(xx-5,yy-5*(-sg));x.lineTo(xx,yy);x.lineTo(xx+5,yy-5*(-sg))}x.stroke()}x.restore();
  // 向きは、前面→背面（sg<0 のとき前面が左・上）
  const t1='前面（吸気）',t2='背面（排気）',w1=tw(t1,15,700)+22,w2=tw(t2,15,700)+22;
  if(hz){const a1=sg<0?[px-8-w1,py+h/2-14,w1,28]:[px+w+8,py+h/2-14,w1,28],a2=sg<0?[px+w+8,py+h/2-14,w2,28]:[px-8-w2,py+h/2-14,w2,28];
   plate(a1[0],a1[1],a1[2],a1[3],BLUE,1);txt(t1,a1[0]+a1[2]/2,a1[1]+15,15,BLUE,{w:700});plate(a2[0],a2[1],a2[2],a2[3],RED,1);txt(t2,a2[0]+a2[2]/2,a2[1]+15,15,RED,{w:700})}
  else{const a1=sg<0?[px+w/2-w1/2,py-36,w1,28]:[px+w/2-w1/2,py+h+8,w1,28],a2=sg<0?[px+w/2-w2/2,py+h+8,w2,28]:[px+w/2-w2/2,py-36,w2,28];
   plate(a1[0],a1[1],a1[2],a1[3],BLUE,1);txt(t1,a1[0]+a1[2]/2,a1[1]+15,15,BLUE,{w:700});plate(a2[0],a2[1],a2[2],a2[3],RED,1);txt(t2,a2[0]+a2[2]/2,a2[1]+15,15,RED,{w:700})}}
 x.restore();return{rects}};

// ---- K.chipDie：チップの中を上から ----
K.chipDie=function(px,py,s,o={}){const a=o.a??1,cols=(o.cores||[4,4])[0],rows=(o.cores||[4,4])[1],col=o.col||BLUE,H=s*(o.ar||.8),x0=px-s/2,y0=py-H/2;
 const ld=o.load,loadAt=i=>ld===undefined?.35:typeof ld==='function'?clamp(ld(i)):clamp(ld[i]??0);
 x.save();x.globalAlpha*=a;_L=2.6;_c=col;_on=1;
 R(x0-s*.06,y0-s*.06,s*1.12,H+s*.12,s*.04);S();
 for(let i=0;i<14;i++){const q=(i+.5)/14;P([[x0-s*.06+q*s*1.12,y0-s*.06],[x0-s*.06+q*s*1.12,y0-s*.09]]);D(.5,.8);P([[x0-s*.06+q*s*1.12,y0+H+s*.06],[x0-s*.06+q*s*1.12,y0+H+s*.09]]);D(.5,.8)}
 R(x0,y0,s,H,s*.02);S();
 const m=s*.03,ioH=o.io?Math.max(H*.11,26):0,cacheH=H*.1,top=Math.ceil(rows/2),bot=rows-top,areaH=H-2*m-ioH-(rows>1?cacheH+m:0),gx=m*.6;
 const ch=areaH/rows,cw=(s-2*m-(o.io?s*.06*2:0))/cols,cx0=x0+m+(o.io?s*.06:0);
 if(o.io){for(const sd of[0,1]){const bx=sd?x0+s-m-s*.05:x0+m;for(let i=0;i<rows*2;i++){R(bx,y0+m+ioH+i*(areaH/(rows*2))+2,s*.05,areaH/(rows*2)-4,1.5);D(.5,.8)}}
  R(x0+m,y0+H-m-ioH+3,s-2*m,ioH-5,2);D(.45,.8);fit14('入出力',x0+s/2,y0+H-m-ioH/2-1,s*.3,14,DIM,{w:700,min:14})}
 for(let r=0;r<rows;r++){const yy=y0+m+(r<top?r*ch:r*ch+cacheH+m);for(let c=0;c<cols;c++){const i=r*cols+c,l=loadAt(i),bx=cx0+c*cw+gx/2,by=yy+gx/2,bw=cw-gx,bh=ch-gx;
   R(bx,by,bw,bh,Math.min(bw,bh)*.12);x.fillStyle=DK;x.fill();x.save();x.globalAlpha*=.1+.72*l;x.shadowColor=col;x.shadowBlur=l>.7?16:0;x.fillStyle=col;x.fill();x.restore();
   x.save();x.globalAlpha*=.4+.6*l;x.lineWidth=2;x.strokeStyle=col;R(bx,by,bw,bh,Math.min(bw,bh)*.12);x.stroke();x.restore();
   R(bx+bw*.12,by+bh*.58,bw*.76,bh*.28,2);x.save();x.globalAlpha*=.5;x.lineWidth=1.2;x.strokeStyle=INK;x.stroke();x.restore();
   if(bw>=34&&bh>=30)txt(String(i+1),bx+bw/2,by+bh*.3,14,l>.55?'#08101e':INK,{w:700,a:.9})}}
 if(rows>1&&o.cache!==false){const cy=y0+m+top*ch+m*.5;R(x0+m,cy,s-2*m,cacheH,3);x.fillStyle=rgba(GOLD,.14);x.fill();D(.8,.8);x.save();x.lineWidth=2;x.strokeStyle=GOLD;x.globalAlpha*=.7;R(x0+m,cy,s-2*m,cacheH,3);x.stroke();x.restore();
  if(o.cache!==false&&typeof o.cache!=='undefined'||o.cache===undefined)fit14(typeof o.cache==='string'?o.cache:'共有キャッシュ',x0+s/2,cy+cacheH/2+1,s-4*m,15,GOLD2,{w:700,min:14})}
 x.restore();if(o.label)txt(o.label,px,y0+H+s*.09+22,17,INK,{w:700,a});if(o.sub)txt(o.sub,px,y0+H+s*.09+44,14,DIM,{a})};

// ---- K.rackElev：ラックの正面図 ----
const UCOL={server:TEAL,gpu:GREEN,switch:BLUE,pdu:GOLD,blank:DIM,storage:GOLD2};
function unitBody(kind,x0,y0,w,h,c,t,i,on){
 R(x0,y0,w,h,Math.min(3,h/3));_c=c;S();const ear=Math.min(8,w*.04);P([[x0+ear,y0+1],[x0+ear,y0+h-1]]);D(.35,.7);P([[x0+w-ear,y0+1],[x0+w-ear,y0+h-1]]);D(.35,.7);
 const iw=w-ear*2-6,ix=x0+ear+3;
 if(kind==='blank'){for(let k=0;k<4;k++){P([[ix+iw*(.1+k*.22),y0+h*.5],[ix+iw*(.2+k*.22),y0+h*.5]]);D(.18,.8)}return}
 if(kind==='switch'){const n=Math.max(8,Math.min(24,Math.floor(iw/16))),rh=Math.min(h*.5,12);for(let k=0;k<n;k++){const bx=ix+iw*.04+k*(iw*.82/n);R(bx,y0+h/2-rh/2,Math.max(3,iw*.82/n-3),rh,1);D(.75,.8);dot(bx+(iw*.82/n-3)/2,y0+h/2,Math.min(1.4,h*.12),k%5===0?GOLD:GREEN,blink(t,i*40+k,on))}return}
 if(kind==='pdu'){const n=Math.max(6,Math.min(16,Math.floor(iw/26)));for(let k=0;k<n;k++){const bx=ix+iw*.06+k*(iw*.7/n);R(bx,y0+h*.28,Math.max(4,iw*.7/n-4),h*.44,1.5);D(.7,.8)}R(ix+iw*.8,y0+h*.22,iw*.15,h*.56,2);x.fillStyle=rgba(GOLD,.15);x.fill();D(.8,.8);return}
 if(kind==='storage'){const rowsN=h>=22?2:1,n=Math.max(6,Math.min(12,Math.floor(iw/34))),bh=(h-6)/rowsN;for(let r=0;r<rowsN;r++)for(let k=0;k<n;k++){const bx=ix+iw*.03+k*(iw*.94/n);R(bx,y0+3+r*bh+1,iw*.94/n-3,bh-2,1);D(.7,.8);dot(bx+3.4,y0+3+r*bh+bh-3.4,Math.min(1.5,bh*.12),k%4===0?GOLD:GREEN,blink(t,i*40+k+r*12,on))}return}
 if(kind==='gpu'){const nf=Math.max(2,Math.min(8,Math.round(iw*.7/(h*.8)))),ang=t===undefined?0:t*8;const rr0=Math.min(h*.42,iw*.7/nf/2-2);for(let k=0;k<nf;k++){const cx=ix+iw*.05+iw*.7*(k+.5)/nf,cy=y0+h/2;C(cx,cy,rr0);x.fillStyle=DK;x.fill();D(.8,.8);if(rr0>7)blades(cx,cy,rr0-1,ang+k,5,c,.2)}
  for(let k=0;k<3;k++){R(ix+iw*.78+k*iw*.07,y0+h*.2,iw*.05,h*.6,1);D(.6,.8)}return}
 // server
 const bays=Math.max(4,Math.min(8,Math.floor(iw*.5/22)));for(let k=0;k<bays;k++){const bx=ix+iw*.03+k*(iw*.5/bays);R(bx,y0+h*.2,iw*.5/bays-3,h*.6,1);D(.7,.8)}
 for(let k=0;k<5;k++){P([[ix+iw*.58+k*iw*.05,y0+h*.28],[ix+iw*.58+k*iw*.05,y0+h*.72]]);D(.28,.8)}
 R(ix+iw*.88,y0+h*.28,Math.min(h*.45,8),Math.min(h*.45,8),2);D(.7,.8);dot(ix+iw*.84,y0+h*.5,Math.min(1.8,h*.16),GREEN,blink(t,i*40,on))}
K.rackElev=function(px,py,w,h,units,o={}){const a=o.a??1,t=o.t,hl=o.hl&&o.hl.length?o.hl:null,sum=units.reduce((s,u)=>s+u.u,0),N=Math.max(1,o.u||sum),rl=26,pad=7,innerH=h-2*pad,uh=innerH/N,ix=px+rl+6,iw=w-rl-6-8;
 x.save();x.globalAlpha*=a;_L=2.4;
 x.beginPath();x.roundRect(px+rl,py,w-rl,h,5);x.fillStyle='rgba(8,16,30,.9)';x.fill();x.lineWidth=3;x.strokeStyle=rgba(DIM,.7);x.stroke();
 // U の目盛
 const bot=py+h-pad;x.lineWidth=1.2;for(let u=0;u<=N;u++){const yy=bot-u*uh;x.strokeStyle=rgba(DIM,u%5===0?.7:.35);x.beginPath();x.moveTo(px+rl-(u%5===0?10:5),yy);x.lineTo(px+rl-1,yy);x.stroke();
  if(u>0&&u%5===0&&uh*5>=18)txt(String(u),px+rl-14,yy+uh*.5*0-0,14,DIM,{al:'right',w:600,a:.9,bl:'middle'})}
 for(let u=0;u<N;u+=1){if(uh>=7)for(const rx of[ix-3,ix+iw+3]){circ(rx,bot-(u+.5)*uh,1.1,rgba(DIM,.5).replace('rgba','rgba'),{a:.5})}}
 let cum=0;const lab=[];
 units.forEach((u,i)=>{const y1=bot-cum*uh,y0=bot-(cum+u.u)*uh,on=u.on===undefined?1:u.on,isHl=hl?hl.includes(i):true,kind=u.kind||'server',c=u.col||UCOL[kind]||TEAL;
  x.save();x.globalAlpha*=(isHl?1:.38)*(.5+.5*on);if(hl&&isHl){x.shadowColor=GOLD;x.shadowBlur=16}
  unitBody(kind,ix,y0+1,iw,y1-y0-2,hl&&isHl?GOLD:c,t,i,on);x.restore();
  if(u.label)lab.push({y:(y0+y1)/2,s:u.label,c:hl&&isHl?GOLD:c,dim:!isHl,i});cum+=u.u});
 // 名前（右がわ）。ならべて、近いものは下へずらす
 const lx=px+w+14,mw=o.labW||Math.min(240,1250-lx);lab.sort((A,B)=>A.y-B.y);
 {const gap=19;lab.forEach(L=>L.yy=L.y);for(let i=1;i<lab.length;i++)lab[i].yy=Math.max(lab[i].yy,lab[i-1].yy+gap);const lim=py+h;if(lab.length&&lab[lab.length-1].yy>lim){lab[lab.length-1].yy=lim;for(let i=lab.length-2;i>=0;i--)lab[i].yy=Math.min(lab[i].yy,lab[i+1].yy-gap)}}
 for(const L of lab){line(px+w+2,L.y,px+w+10,L.yy,rgba(L.c,.5),1.5,{a:L.dim?.4:1});fit14(L.s,lx,L.yy,mw,15,L.dim?DIM:INK,{al:'left',w:700,a:L.dim?.55:1,min:14})}
 x.restore();
 if(o.kw!==undefined){const s=typeof o.kw==='number'?o.kw+' kW':o.kw;pill(s,px+rl+(w-rl)/2,py-22,GOLD,{size:16,a})}};

// ---- K.air：風の粒が流れる帯 ----
K.air=function(px,py,w,h,t,o={}){const a=o.a??1,dir=o.dir||'r',hz=dir==='r'||dir==='l',L=hz?w:h,cr=hz?h:w,c0=colOf(o.from,BLUE),c1=colOf(o.to,RED),n=o.n||Math.max(6,Math.round(L*cr/1800)),sp=o.speed||90,tt=t||0;
 x.save();x.globalAlpha*=a;const g0=x.globalAlpha;
 const g=hz?x.createLinearGradient(px,0,px+w,0):x.createLinearGradient(0,py,0,py+h);const fw=dir==='r'||dir==='d';g.addColorStop(0,rgba(fw?c0:c1,.07));g.addColorStop(1,rgba(fw?c1:c0,.07));x.fillStyle=g;x.fillRect(px,py,w,h);
 x.setLineDash([3,7]);x.lineWidth=1.4;x.strokeStyle=rgba(DIM,.3);x.beginPath();if(hz){x.moveTo(px,py+.5);x.lineTo(px+w,py+.5);x.moveTo(px,py+h-.5);x.lineTo(px+w,py+h-.5)}else{x.moveTo(px+.5,py);x.lineTo(px+.5,py+h);x.moveTo(px+w-.5,py);x.lineTo(px+w-.5,py+h)}x.stroke();x.setLineDash([]);
 const sg=(dir==='r'||dir==='d')?1:-1;x.lineCap='round';x.lineJoin='round';
 for(let i=0;i<n;i++){const p=((tt*sp/L)+rnd(i*5+2))%1,lane=.08+.84*rnd(i*2+1),wob=Math.sin(p*12.57+i*1.7)*cr*.035,al=Math.pow(Math.sin(p*3.1416),.6)*.9;
  const along=sg>0?p*L:(1-p)*L,lat=lane*cr+wob,cx=hz?px+along:px+lat,cy=hz?py+lat:py+along,col=cmix(c0,c1,fw?p:1-p===0?0:p);
  const dx=hz?sg:0,dy=hz?0:sg,sz=Math.min(6,cr*.2+2);
  x.globalAlpha=g0*al;x.strokeStyle=col;x.lineWidth=2;x.shadowColor=col;x.shadowBlur=6;
  x.beginPath();x.moveTo(cx-dx*sz*2.2,cy-dy*sz*2.2);x.lineTo(cx-dx*sz*.4,cy-dy*sz*.4);x.globalAlpha=g0*al*.5;x.stroke();
  x.globalAlpha=g0*al;x.beginPath();x.moveTo(cx-dx*sz-dy*sz*.8,cy-dy*sz-dx*sz*.8);x.lineTo(cx,cy);x.lineTo(cx-dx*sz+dy*sz*.8,cy-dy*sz+dx*sz*.8);x.stroke()}
 x.restore()};

// ---- K.pipeFlow：配管（二重線）と、中を流れる液の粒 ----
function plen(pts){let L=0;for(let i=0;i<pts.length-1;i++)L+=Math.hypot(pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1]);return L}
K.pipeFlow=function(pts,t,o={}){const a=o.a??1,lw=o.lw||14,tp=o.temp||[0,1],rev=!!o.rev,sp=o.speed||70,L=plen(pts),tt=t||0;
 const tv=s=>clamp(rev?tp[1]+(tp[0]-tp[1])*s:tp[0]+(tp[1]-tp[0])*s);
 x.save();x.globalAlpha*=a;x.lineJoin='round';x.lineCap='butt';
 x.lineWidth=lw+7;x.strokeStyle='rgba(147,160,181,.85)';P(pts);x.stroke();
 x.lineWidth=lw+1;x.strokeStyle='rgb(8,16,30)';P(pts);x.stroke();
 const N=Math.max(2,Math.ceil(L/7));x.lineCap='butt';x.lineWidth=lw-3;
 let prev=along(pts,0);for(let i=1;i<=N;i++){const q=along(pts,i/N);x.strokeStyle=rgba(ramp(tv((i-.5)/N)),.36);x.beginPath();x.moveTo(prev[0],prev[1]);x.lineTo(q[0],q[1]);x.stroke();prev=q}
 x.lineCap='round';const n=Math.max(2,Math.round(L/(lw*2.1))),ps=L/n;
 for(let j=0;j<n;j++){let d=(tt*sp+j*ps)%L;if(rev)d=L-d;const s=d/L,q=along(pts,s),col=ramp(tv(s));x.save();x.shadowColor=col;x.shadowBlur=8;x.beginPath();x.arc(q[0],q[1],lw*.25,0,7);x.fillStyle=col;x.fill();x.restore()}
 x.restore()};

// ---- K.oneLine：電力の系統の単線結線図 ----
const OK={grid:GOLD,xfmr:BLUE,swgr:TEAL,ups:GREEN,batt:GREEN,gen:GOLD,ats:TEAL,pdu:BLUE,rack:TEAL,psu:GOLD,vrm:GOLD2,chip:BLUE};
const OHW={batt:22,rack:16,chip:16};
function sineP(cx,cy,w,amp,ph){x.beginPath();for(let i=0;i<=20;i++){const u=i/20,px=cx-w/2+u*w,py=cy-Math.sin(u*6.2832+(ph||0))*amp;i?x.lineTo(px,py):x.moveTo(px,py)}}
function glyphAC(cx,cy,sc){sineP(cx,cy,10*sc,3*sc);D(1,1)}
function glyphDC(cx,cy,sc){P([[cx-5*sc,cy-2*sc],[cx+5*sc,cy-2*sc]]);D(1,1);P([[cx-5*sc,cy+2*sc],[cx+5*sc,cy+2*sc]]);D(1,1)}
function osym(kind,cx,cy,col,lit,rot,sel,ss){ss=ss||1;
 const c=cmix('#5b6678',col,lit);x.save();x.translate(cx,cy);x.scale(ss,ss);_c=c;_L=2.7/Math.sqrt(ss);x.globalAlpha*=.6+.4*lit;
 if(rot)x.rotate(rot);
 const box=(w,h)=>{R(-w/2,-h/2,w,h,3);x.fillStyle=DK;x.fill();S(null)};
 switch(kind){
 case'grid':C(0,0,20);x.fillStyle=DK;x.fill();S(null);sineP(0,0,22,6.5);D(1,1.1);break;
 case'xfmr':for(const sx of[-8.5,8.5]){C(sx,0,13.5);x.fillStyle=DK;x.fill();S(null)}break;
 case'swgr':{R(-21,-19,42,38,3);x.fillStyle=DK;x.fill();x.save();x.setLineDash([5,4]);S(null);x.restore();
  P([[-21,0],[-9,0]]);S(null);P([[9,0],[21,0]]);S(null);C(-9,0,2.4);F(c,1);P([[-9,0],[9,-.01]]);x.save();x.lineWidth=3.4;x.strokeStyle=c;x.shadowColor=c;x.shadowBlur=8;x.stroke();x.restore();
  P([[3,-6],[11,6]]);D(1,1.1);P([[3,6],[11,-6]]);D(1,1.1);break}
 case'ups':{box(48,34);P([[0,-17],[0,17]]);D(.7,.9);for(const sd of[-1,1]){P([[sd*12-10*sd*0-11,15],[sd*12+11,-15]]);x.save();x.translate(0,0);D(.6,.9);x.restore()}
  glyphAC(-14,-8,.9);glyphDC(-5,8,.9);glyphDC(5,-8,.9);glyphAC(14,8,.9);break}
 case'batt':{for(let i=0;i<4;i++){const px=-12+i*8,long=i%2===0,hh=long?12:7;P([[px,-hh],[px,hh]]);x.save();x.lineWidth=long?4:2.6;x.strokeStyle=c;x.shadowColor=c;x.shadowBlur=6;x.stroke();x.restore()}P([[-22,0],[-12,0]]);D(1,1);P([[12,0],[22,0]]);D(1,1);
  P([[-17,-9],[-17,-3]]);D(.9,.8);P([[-20,-6],[-14,-6]]);D(.9,.8);break}
 case'gen':C(0,0,19.5);x.fillStyle=DK;x.fill();S(null);break;
 case'ats':{R(-21,-20,42,40,3);x.fillStyle=DK;x.fill();x.save();x.setLineDash([5,4]);S(null);x.restore();const Px=9.8,Ax=-7.2,By=13.9;
  P([[21,0],[Px,0]]);S(null);P([[-21,0],[Ax,0]]);S(null);P([[0,By],[0,20]]);S(null);C(Ax,0,2.2);F(c,1);C(0,By,2.2);F(c,1);C(Px,0,2.6);F(c,1);
  const ang=Math.PI-(sel||0)*(Math.PI-2.18);const bx=Px+Math.cos(ang)*17,by=Math.sin(ang)*17;P([[Px,0],[bx,by]]);x.save();x.lineWidth=3.4;x.strokeStyle=c;x.shadowColor=c;x.shadowBlur=8;x.stroke();x.restore();break}
 case'pdu':{box(40,34);P([[-14,-6],[14,-6]]);x.save();x.lineWidth=3.6;x.strokeStyle=c;x.stroke();x.restore();for(const q of[-10,0,10]){P([[q,-6],[q,10]]);D(1,1);C(q,11,2);F(c,1)}break}
 case'rack':{R(-14,-22,28,44,2);x.fillStyle=DK;x.fill();S(null);for(let i=0;i<5;i++){P([[-9,-15+i*7.5],[9,-15+i*7.5]]);D(.6,.9)}dot(7,-15+7.5*0,0,c,0);break}
 case'psu':{box(40,30);P([[-20,15],[20,-15]]);D(.7,.9);glyphAC(-9,-6,.9);glyphDC(9,7,.9);break}
 case'vrm':{box(40,30);P([[-20,15],[20,-15]]);D(.7,.9);glyphDC(-9,-6,.9);glyphDC(9,7,.9);break}
 case'chip':{R(-12,-12,24,24,2);x.fillStyle=DK;x.fill();S(null);for(let i=0;i<3;i++){const q=-6+i*6;P([[q,-12],[q,-17]]);D(1,1);P([[q,12],[q,17]]);D(1,1);P([[-12,q],[-17,q]]);D(1,1);P([[12,q],[17,q]]);D(1,1)}R(-5,-5,10,10,1);D(.7,.9);break}
 default:box(36,30)}
 x.restore();
 if(kind==='gen'){x.save();x.globalAlpha*=.6+.4*lit;txt('G',cx,cy-3*ss,20*ss<14?14:20*ss,c,{w:700});x.translate(cx,cy+10*ss);x.scale(ss,ss);_c=c;_L=2;sineP(0,0,13,2.6);D(1,1);x.restore()}}
function flowDots(pts,f,t,col,sp){const L=plen(pts);if(f<=0||L<1)return;const lim=L*f,gap=26,off=((t||0)*(sp||60))%gap;x.save();x.shadowColor=col;x.shadowBlur=8;x.fillStyle='#fff';
 for(let d=off;d<lim;d+=gap){const q=along(pts,d/L);x.globalAlpha*=1;x.beginPath();x.arc(q[0],q[1],2.8,0,7);x.fillStyle=col;x.fill();x.beginPath();x.arc(q[0],q[1],1.2,0,7);x.fillStyle='#fff';x.fill()}x.restore()}
K.oneLine=function(px,py,w,items,o={}){const a=o.a??1,n=items.length;if(!n)return{pos:()=>[px,py]};const rows=o.rows||1,per=Math.ceil(n/rows),sw=w/per,t=o.t,rg=o.rowGap||200,live=o.live,BR=Array.isArray(o.branch)?o.branch:(o.branch?[o.branch]:[]);
 const pos=i=>[px+sw*(i%per+.5),py+Math.floor(i/per)*rg],ss=o.s||clamp(sw/118,.62,1);
 const hw=i=>(OHW[items[i].kind]||22)*ss,kk=o.k??1,p=kk*n,brAt=i=>BR.find(b=>b.at===i);
 const litI=i=>{const it=items[i];if(it.off)return 0;const b=brAt(i);if(b&&(b.live||0)>0)return 1;if(live)return i===0?1:clamp(live[i-1]??1);return clamp((p-i)/.35)};
 const segF=i=>live?clamp(live[i]??1):clamp((p-i-.35)/.65);
 x.save();x.globalAlpha*=a;
 const segPts=[];for(let i=0;i<n-1;i++){const A=pos(i),B=pos(i+1);let pts;
  if(Math.floor(i/per)===Math.floor((i+1)/per))pts=[[A[0]+hw(i)+2,A[1]],[B[0]-hw(i+1)-2,B[1]]];
  else{const xr=px+w-12,xl=px+12,ym=(A[1]+B[1])/2;pts=[[A[0]+hw(i)+2,A[1]],[xr,A[1]],[xr,ym],[xl,ym],[xl,B[1]],[B[0]-hw(i+1)-2,B[1]]]}
  segPts.push(pts)}
 const dcRe=/直流|DC/;
 segPts.forEach((pts,i)=>{const f=segF(i),col=dcRe.test(items[i].v||'')?TEAL:(o.col||GOLD);path(pts,1,'rgba(147,160,181,.5)',3,{});if(f>0){path(pts,f,col,3.6,{glow:col});flowDots(pts,f,t,col)}});
 // 枝（蓄電池や発電機。下へ出して、本線の記号につなぐ）
 const bposAll=BR.map(br=>{const A=pos(br.at),dy=br.dy||115,bi=br.items||[],bpos=bi.map((it,j)=>[A[0],A[1]+dy*(j+1)]),yy=A[1]+(items[br.at].kind==='ats'?20:22)*ss,bl=clamp(br.live||0),yEnd=bpos.length?bpos[bpos.length-1][1]-22*ss:yy+10;
  const drop=[[A[0],yy],[A[0],yEnd]];path(drop,1,'rgba(147,160,181,.5)',3,{});
  if(bl>0){const col=dcRe.test(br.v||(bi[0]&&bi[0].v)||'')?TEAL:(o.col||GOLD);path(drop,bl,col,3.6,{glow:col});flowDots(br.rev?drop:drop.slice().reverse(),bl,t,col)}
  bi.forEach((it,j)=>{osym(it.kind,bpos[j][0],bpos[j][1],it.col||OK[it.kind]||GREEN,it.off?0:bl,Math.PI/2,0,ss)});return bpos});
 // 本線の記号
 items.forEach((it,i)=>{const q=pos(i),c=it.col||OK[it.kind]||TEAL,l=litI(i),b=brAt(i),sel=it.sel!==undefined?it.sel:(b&&(b.live||0)>.5?1:0);osym(it.kind,q[0],q[1],c,l,0,sel,ss)});
 // 字
 items.forEach((it,i)=>{const q=pos(i),l=litI(i),hasBr=!!brAt(i);
  if(it.label)fit14(it.label,q[0],q[1]-(26+20*ss),sw-10,17,l>.3?INK:DIM,{w:700,min:14,a:.55+.45*l});
  if(it.note){if(hasBr)fit14(it.note,q[0]+10,q[1]+(22+20)*ss+4,sw*.5-12,14,DIM,{al:'left',min:14});else fit14(it.note,q[0],q[1]+(18+20*ss),sw-10,14,DIM,{min:14})}});
 segPts.forEach((pts,i)=>{const v=items[i].v;if(!v)return;const f=segF(i),col=dcRe.test(v)?TEAL:(o.col||GOLD),wrap=pts.length>2;
  if(wrap){const yy=pts[2][1]-14;fit14(v,pts[1][0]-10,yy,sw*.8,15,f>.5?col:DIM,{al:'right',w:700,min:14})}
  else{const mx=(pts[0][0]+pts[1][0])/2,gap=pts[1][0]-pts[0][0]-4,c2=v.split(' ').pop(),vv=tw(v,14,700)<=gap?v:(tw(c2,14,700)<=gap?c2:null);if(vv)fit14(vv,mx,pts[0][1]-15,gap,15,f>.5?col:DIM,{w:700,min:14,a:.6+.4*f})}});
 BR.forEach((br,bi_)=>{const A=pos(br.at),bi=br.items||[],bl=clamp(br.live||0),bpos=bposAll[bi_],lw=bl>.3?INK:DIM;
  if(br.label)fit14(br.label,A[0]-12,A[1]+(br.dy||115)*.5,sw*.45,15,lw,{al:'right',w:700,min:14});
  bi.forEach((it,j)=>{const q=bpos[j];if(it.label)fit14(it.label,q[0]+30,q[1]-9,sw*.5-4,17,lw,{al:'left',w:700,min:14});if(it.note)fit14(it.note,q[0]+30,q[1]+13,sw*.5-4,14,DIM,{al:'left',min:14})})});
 x.restore();return{pos}};

// ---- K.gantt：時間の帯の図 ----
K.gantt=function(px,py,w,h,rows,k,o={}){const a=o.a??1,tr=o.tr||[0,1],labW=o.labW||150,x0=px+labW,x1=px+w-10,topH=o.fmt?34:12,axH=o.ticks?30:10,aH=h-topH-axH,rh=aH/Math.max(1,rows.length),X=v=>x0+(v-tr[0])/(tr[1]-tr[0])*(x1-x0),tn=tr[0]+clamp(k)*(tr[1]-tr[0]),xn=X(tn),by=py+topH,bh=Math.min(rh*.66,46);
 x.save();x.globalAlpha*=a;
 x.beginPath();x.roundRect(px,py,w,h,8);x.fillStyle='rgba(8,16,30,.55)';x.fill();
 (o.ticks||[]).forEach(([tv,s])=>{const xx=X(tv);x.save();x.setLineDash([2,6]);x.lineWidth=1.3;x.strokeStyle=rgba(DIM,.38);x.beginPath();x.moveTo(xx,by);x.lineTo(xx,by+aH);x.stroke();x.restore();txt(s,xx,by+aH+16,14,DIM,{w:600})});
 rows.forEach((r,i)=>{const cy=by+rh*(i+.5);line(px+8,by+rh*(i+1),x1+4,by+rh*(i+1),'rgba(147,160,181,.16)',1.2);if(i===0)line(px+8,by,x1+4,by,'rgba(147,160,181,.16)',1.2);
  fit14(r.name,x0-12,cy,labW-18,16,INK,{al:'right',w:700,min:14});
  (r.segs||[]).forEach(sg=>{const xa=X(sg[0]),xb=X(sg[1]),col=sg[2]||TEAL,ww=xb-xa;
   x.save();x.beginPath();x.roundRect(xa+1,cy-bh/2,ww-2,bh,6);x.setLineDash([5,5]);x.lineWidth=1.6;x.strokeStyle=rgba(col,.35);x.stroke();x.restore();
   if(xn>xa){x.save();x.beginPath();x.rect(x0-2,by-2,Math.min(xn,xb+2)-x0+2,aH+4);x.clip();x.beginPath();x.roundRect(xa+1,cy-bh/2,ww-2,bh,6);x.fillStyle=DK;x.fill();x.save();x.shadowColor=col;x.shadowBlur=10;x.fillStyle=rgba(col,.3);x.fill();x.restore();x.lineWidth=2.6;x.strokeStyle=col;x.stroke();x.restore()}
   if(sg[3]&&ww>=34){const cover=clamp((xn-xa)/ww);fit14(sg[3],(xa+xb)/2,cy+1,ww-12,16,INK,{w:700,a:cover>.55?1:.3})}})});
 if(o.fmt){pill(o.fmt(tn),clamp(xn,x0+30,x1-30),py+17,GOLD,{size:15})}
 x.save();x.lineWidth=2.6;x.strokeStyle=GOLD2;x.shadowColor=GOLD;x.shadowBlur=12;x.beginPath();x.moveTo(xn,by-4);x.lineTo(xn,by+aH);x.stroke();x.restore();
 x.save();x.fillStyle=GOLD2;x.beginPath();x.moveTo(xn-6,by-9);x.lineTo(xn+6,by-9);x.lineTo(xn,by-1);x.closePath();x.fill();x.restore();
 x.restore();return{X,xNow:xn,rowY:i=>by+rh*(i+.5)}};

// ---- K.wave：電圧の波形（計測器の画面）----
K.wave=function(px,py,w,h,t,o={}){const a=o.a??1,col=o.col||GREEN,cyc=o.cycles||4,sag=o.sag,cut=o.cut,sagTo=o.sagTo??.45,cy=py+h/2,A=h*.36,tt=t||0;
 const sbox=(u,r,e)=>r?clamp((u-r[0])/e+.5,0,1)*clamp((r[1]-u)/e+.5,0,1):0;
 x.save();x.globalAlpha*=a;
 x.beginPath();x.roundRect(px,py,w,h,8);x.fillStyle='rgba(3,11,14,.96)';x.fill();x.lineWidth=3;x.strokeStyle=rgba(DIM,.55);x.stroke();
 x.save();x.beginPath();x.rect(px+2,py+2,w-4,h-4);x.clip();
 x.lineWidth=1;for(let i=1;i<10;i++){x.strokeStyle=rgba(col,i===5?.26:.09);x.beginPath();x.moveTo(px+w*i/10,py);x.lineTo(px+w*i/10,py+h);x.stroke()}
 for(let j=1;j<6;j++){x.strokeStyle=rgba(col,j===3?.26:.09);x.beginPath();x.moveTo(px,py+h*j/6);x.lineTo(px+w,py+h*j/6);x.stroke()}
 x.strokeStyle=rgba(col,.4);x.lineWidth=1.2;x.beginPath();for(let i=0;i<50;i++){const xx=px+w*i/50;x.moveTo(xx,cy-3);x.lineTo(xx,cy+3)}x.stroke();
 x.setLineDash([4,6]);x.strokeStyle=rgba(col,.4);x.lineWidth=1.3;x.beginPath();x.moveTo(px,cy-A);x.lineTo(px+w,cy-A);x.moveTo(px,cy+A);x.lineTo(px+w,cy+A);x.stroke();x.setLineDash([]);
 const N=Math.max(80,Math.round(w*1.2)),ph=tt*6.2832*.45;
 const draw=(lw,al,blur)=>{x.save();x.lineWidth=lw;x.globalAlpha*=al;x.strokeStyle=col;x.lineJoin='round';if(blur){x.shadowColor=col;x.shadowBlur=blur}x.beginPath();for(let i=0;i<=N;i++){const u=i/N,f=(1-(1-sagTo)*sbox(u,sag,.03))*(1-sbox(u,cut,.012)),yy=cy-A*f*Math.sin(u*cyc*6.2832-ph);i?x.lineTo(px+u*w,yy):x.moveTo(px,yy)}x.stroke();x.restore()};
 draw(7,.14,0);draw(2.8,1,14);x.restore();
 if(o.label)fit14(o.label,px+14,py+20,w*.6,16,INK,{al:'left',w:700,min:14});
 if(o.val)txt(o.val,px+w-14,py+20,16,col,{al:'right',w:700});
 x.restore()};

// ---- K.fabric：スパインとリーフの網 ----
K.fabric=function(px,py,w,h,cfg,o={}){const a=o.a??1,ns=cfg.spines||2,nl=cfg.leaves||4,hosts=cfg.hosts||4,t=o.t,lm=o.rowLabels===false?6:78,X0=px+lm,Wr=w-lm-8,nh=Math.min(hosts,6);
 const ys=[py+h*.13,py+h*.5,py+h*.87],bw=clamp(Math.min(Wr/ns*.55,Wr/nl*.62),46,96),bh=Math.min(34,h*.11);
 const sx=i=>X0+(i+.5)*Wr/ns,lx=j=>X0+(j+.5)*Wr/nl,step=Math.min(Wr/nl*.8/nh,26),hx=(j,k)=>lx(j)+(k-(nh-1)/2)*step;
 const P0=(ty,i)=>{if(ty==='s')return[sx(i),ys[0]];if(ty==='l')return[lx(i),ys[1]];const j=Math.min(nl-1,Math.floor(i/hosts)),kk=Math.min(nh-1,i%hosts);return[hx(j,kk),ys[2]]};
 const down=(o.down||[]),isDown=(ty,i)=>down.some(d=>d[0]===ty&&d[1]===i);
 const path0=o.path||null,kp=o.k??1,onPath=(ty,i)=>{if(!path0)return false;const ix=path0.findIndex(q=>q[0]===ty&&q[1]===i);return ix>=0&&ix<=kp*(path0.length-1)+1e-6};
 x.save();x.globalAlpha*=a;
 if(o.rowLabels!==false){['スパイン','リーフ','サーバー'].forEach((s,i)=>txt(s,px+6,ys[i],15,DIM,{al:'left',w:700}))}
 for(let i=0;i<ns;i++)for(let j=0;j<nl;j++){const dn=isDown('s',i);x.save();if(dn){x.setLineDash([4,6])}x.lineWidth=1.6;x.strokeStyle=dn?rgba(RED,.3):'rgba(147,160,181,.34)';x.beginPath();x.moveTo(sx(i),ys[0]+bh/2);x.lineTo(lx(j),ys[1]-bh/2);x.stroke();x.restore()}
 for(let j=0;j<nl;j++)for(let k=0;k<nh;k++){const dn=isDown('l',j);x.save();x.lineWidth=1.3;if(dn)x.setLineDash([3,5]);x.strokeStyle=dn?rgba(RED,.28):'rgba(147,160,181,.3)';x.beginPath();x.moveTo(lx(j),ys[1]+bh/2);x.lineTo(hx(j,k),ys[2]-7);x.stroke();x.restore()}
 if(path0){const pts=path0.map(q=>P0(q[0],q[1]));path(pts,kp,GOLD,4.2,{glow:GOLD});if(t!==undefined)flowDots(pts,kp,t,GOLD2,110)}
 const node=(ty,i,label)=>{const p=P0(ty,i),dn=isDown(ty,i),hl=onPath(ty,i),c=ty==='s'?BLUE:TEAL;x.save();if(dn)x.globalAlpha*=.5;
  if(ty==='h'){const hw2=clamp(step-3,8,18)/2;R(p[0]-hw2,p[1]-7,hw2*2,14,2);x.fillStyle=DK;x.fill();x.lineWidth=hl?3:2;x.strokeStyle=hl?GOLD:(dn?DIM:TEAL);if(hl){x.shadowColor=GOLD;x.shadowBlur=10}x.stroke();x.shadowBlur=0;dot(p[0]-4,p[1],1.5,dn?DIM:GREEN,t===undefined?.9:blink(t,i+7,1))}
  else{R(p[0]-bw/2,p[1]-bh/2,bw,bh,4);x.fillStyle=DK;x.fill();x.lineWidth=hl?3.4:2.4;x.strokeStyle=hl?GOLD:(dn?DIM:c);if(hl){x.shadowColor=GOLD;x.shadowBlur=12}x.stroke();x.shadowBlur=0;
   for(let q=0;q<6;q++)R(p[0]-bw/2+5+q*(bw-10)/6,p[1]+bh/2-8,(bw-10)/6-2,4,.8),F(hl?GOLD:c,.5);
   txt(label,p[0],p[1]-3,15,dn?DIM:INK,{w:700})}
  x.restore();
  if(dn){line(p[0]-11,p[1]-11,p[0]+11,p[1]+11,RED,3,{glow:RED});line(p[0]+11,p[1]-11,p[0]-11,p[1]+11,RED,3,{glow:RED})}};
 for(let i=0;i<ns;i++)node('s',i,'S'+(i+1));for(let j=0;j<nl;j++)node('l',j,'L'+(j+1));
 for(let j=0;j<nl;j++){for(let k=0;k<nh;k++)node('h',j*hosts+k,'');if(hosts>nh)txt('…',lx(j)+(nh/2)*step+8,ys[2],16,DIM,{w:700})}
 x.restore();return{pos:P0}};

// ---- K.stackBar：積み上げの棒 1 本 ----
K.stackBar=function(px,py,w,h,items,o={}){const a=o.a??1,k=o.k??1,hz=!!o.horizontal,sum=items.reduce((s,q)=>s+q.v,0)||1,n=items.length,cols=[TEAL,GOLD,BLUE,GREEN,RED,GOLD2],pct=q=>{const v=q.v/sum*100;return(v<10&&v!==Math.round(v)?v.toFixed(1):Math.round(v))+'%'};
 x.save();x.globalAlpha*=a;
 const topPad=o.total?36:0;
 if(!hz){const bw=o.bw||Math.min(72,w*.32),H=h-topPad,x0=px,yb=py+h;let acc=0;const lab=[];
  x.save();x.beginPath();x.roundRect(x0,py+topPad,bw,H,4);x.lineWidth=2;x.strokeStyle=rgba(DIM,.6);x.stroke();x.restore();
  items.forEach((q,i)=>{const full=q.v/sum*H,g=clamp(k*n-i),hh=full*g,y1=yb-acc,c=q.col||cols[i%6];acc+=full;
   if(hh>.5){x.save();x.beginPath();x.rect(x0,y1-hh,bw,hh);x.fillStyle=rgba(c,.3);x.fill();x.shadowColor=c;x.shadowBlur=8;x.lineWidth=2.4;x.strokeStyle=c;x.stroke();x.restore()}
   lab.push({y:y1-full/2,q,c,g})});
  let ly=1e9;lab.sort((A,B)=>B.y-A.y);const lx=x0+bw+22,mw=w-bw-26;
  for(const L of lab){if(L.g<.5)continue;const yy=Math.min(L.y,ly-22);ly=yy;line(x0+bw+2,L.y,x0+bw+16,yy,rgba(L.c,.6),1.6);fit14(L.q.name+'  '+(L.q.val||pct(L.q)),lx,yy,mw,16,INK,{al:'left',w:700,min:14,a:L.g})}
  if(o.total)pill(o.total,x0+bw/2+Math.max(0,tw(o.total,16,700)/2+13-bw/2)*0,py+16,GOLD,{size:16,a:clamp(k*3)})}
 else{const bh=o.bw||Math.min(54,h*.5),y0=py+topPad,x0=px;let acc=0;const lab=[];
  x.save();x.beginPath();x.roundRect(x0,y0,w,bh,4);x.lineWidth=2;x.strokeStyle=rgba(DIM,.6);x.stroke();x.restore();
  items.forEach((q,i)=>{const full=q.v/sum*w,g=clamp(k*n-i),ww=full*g,c=q.col||cols[i%6],xa=x0+acc;acc+=full;
   if(ww>.5){x.save();x.beginPath();x.rect(xa,y0,ww,bh);x.fillStyle=rgba(c,.3);x.fill();x.shadowColor=c;x.shadowBlur=8;x.lineWidth=2.4;x.strokeStyle=c;x.stroke();x.restore()}
   lab.push({xc:xa+full/2,q,c,g,s:q.name+'  '+(q.val||pct(q))})});
  const placed=[];for(const L of lab){const wl=tw(L.s,16,700)+12;let l=0;for(;l<5;l++){const x0l=L.xc-wl/2,x1l=L.xc+wl/2;const clash=placed.some(q=>(q.l===l&&x0l<q.x1+6&&x1l>q.x0-6)||(q.l<l&&L.xc>q.x0-4&&L.xc<q.x1+4)||(q.l>l&&q.xc>x0l-4&&q.xc<x1l+4));if(!clash)break}
   L.l=Math.min(l,5);placed.push({l:L.l,x0:L.xc-wl/2,x1:L.xc+wl/2,xc:L.xc})}
  if(lab.some(L=>L.l>=3)){lab.forEach((L,i)=>{if(L.g<.5)return;const yy=y0+bh+24+i*24;R(x0,yy-7,14,14,3);x.fillStyle=rgba(L.c,.5);x.fill();x.lineWidth=2;x.strokeStyle=L.c;x.stroke();txt(L.s,x0+24,yy,16,INK,{al:'left',w:700,a:L.g})})}
  else for(const L of lab){if(L.g<.5)continue;const yy=y0+bh+22+L.l*24;line(L.xc,y0+bh+2,L.xc,yy-10,rgba(L.c,.6),1.6);txt(L.s,L.xc,yy,16,INK,{w:700,a:L.g})}
  if(o.total)pill(o.total,x0+w/2,py+16,GOLD,{size:16,a:clamp(k*3)})}
 x.restore()};

// ---- K.thermo：温度計 ----
K.thermo=function(px,py,h,v,o={}){const a=o.a??1,vv=clamp(v),col=ramp(vv),tubeH=h-30,top=py,bot=py+tubeH,lvl=bot-(tubeH-6)*vv;
 x.save();x.globalAlpha*=a;
 x.beginPath();x.roundRect(px-8,top,16,tubeH+8,8);x.fillStyle=DK;x.fill();x.lineWidth=2.6;x.strokeStyle=rgba(INK,.75);x.stroke();
 x.beginPath();x.arc(px,py+h-16,17,0,7);x.fillStyle=DK;x.fill();x.stroke();
 x.save();x.shadowColor=col;x.shadowBlur=14;x.fillStyle=col;x.beginPath();x.arc(px,py+h-16,12,0,7);x.fill();x.beginPath();x.roundRect(px-4,lvl,8,py+h-16-lvl,2);x.fill();x.restore();
 for(let i=0;i<=5;i++){const yy=bot-(tubeH-6)*i/5;line(px+10,yy,px+(i%5===0?19:15),yy,rgba(INK,.55),1.6);if(o.ticks&&o.ticks[i]!==undefined)txt(o.ticks[i],px-14,yy,14,DIM,{al:'right',w:600})}
 if(o.val)txt(o.val,px+26,Math.max(top+12,lvl),19,col,{al:'left',w:800,glow:col,blur:10});
 x.restore();if(o.label)txt(o.label,px,py+h+18,17,INK,{w:700,a})};

// ---- K.heatSink：発熱体から熱が逃げる断面図 ----
K.heatSink=function(px,py,w,h,t,o={}){const a=o.a??1,tt=t||0,cx=px+w/2,chipW=w*.28,chipTop=py+h*.86,chipBot=py+h*.97,plateTop=py+h*.7,plateBot=chipTop-1,liq=!!o.liquid;
 x.save();x.globalAlpha*=a;
 const gl=x.createRadialGradient(cx,chipTop,4,cx,chipTop,h*.55);gl.addColorStop(0,'rgba(240,117,106,.28)');gl.addColorStop(1,'rgba(240,117,106,0)');x.fillStyle=gl;x.fillRect(px,py,w,h);
 R(cx-chipW/2,chipTop,chipW,chipBot-chipTop,3);_c=RED;_L=2.8;x.save();x.shadowColor=RED;x.shadowBlur=16;x.fillStyle='rgba(240,117,106,.35)';x.fill();x.restore();S(null);
 R(cx-w*.2,chipBot,w*.4,py+h-chipBot,2);_c=GREEN;_L=2.2;S();
 let info={chipX:cx,chipTop,plateTop};
 if(!liq){
  const pw=w*.9,px0=cx-pw/2;R(px0,plateTop,pw,plateBot-plateTop,3);_c=DIM;_L=2.6;SM(px0,plateTop,px0+pw,plateBot);
  const nf=Math.max(5,Math.round(pw/30)),fw=Math.min(8,pw/nf*.3),ftop=py+h*.08;
  for(let i=0;i<nf;i++){const fx=px0+pw*(i+.5)/nf;R(fx-fw/2,ftop,fw,plateTop-ftop+2,2);x.fillStyle=DK;x.fill();x.save();x.fillStyle='rgba(180,196,220,.16)';x.fill();x.restore();_c=DIM;S(null)}
  const np=64;x.save();x.lineCap='round';
  for(let i=0;i<np;i++){const p=((tt*.28)+rnd(i*3+1))%1,lane=rnd(i*3+2),fi=Math.min(nf-1,Math.floor(lane*nf)),fx=px0+pw*(fi+.5)/nf,sx=cx+(lane-.5)*chipW*.9,ease0=clamp(p*2.6),yy=chipTop-p*(chipTop-ftop+18),xx=sx+(fx-sx)*ease0,col=ramp(1-p*.62);
   x.globalAlpha*=Math.min(1,p*8)*(1-Math.pow(p,2.5))*.95;x.fillStyle=col;x.shadowColor=col;x.shadowBlur=8;x.beginPath();x.arc(xx,yy,3.8-p*1.5,0,7);x.fill()}x.restore();
  const ay=ftop-8;x.save();x.lineWidth=2;x.strokeStyle=rgba(BLUE,.0);x.restore();
  info.finTop=ftop;info.finX=i=>px0+pw*(i+.5)/nf;info.nFins=nf}
 else{
  const pw=w*.84,px0=cx-pw/2,top=py+h*.4;R(px0,top,pw,plateBot-top,4);_c=DIM;_L=2.6;SM(px0,top,px0+pw,plateBot);
  const yA=top+(plateBot-top)*.22,yB=top+(plateBot-top)*.5,yC=top+(plateBot-top)*.78,xL=px0+pw*.1,xR=px0+pw*.9,yIn=py+h*.16;
  K.pipeFlow([[px+w*.02,yIn],[xL,yIn],[xL,yA],[xR,yA],[xR,yB],[xL,yB],[xL,yC],[xR,yC],[px+w*.985,yC]],tt,{temp:[.02,.78],lw:Math.max(9,Math.min(14,h*.045)),speed:60});
  for(let i=0;i<20;i++){const p=((tt*.3)+rnd(i+2))%1,xx=cx+(rnd(i*2+7)-.5)*chipW*.8,yy=chipTop-p*(chipTop-yC)*1.0;x.save();x.globalAlpha*=(1-p)*.9*Math.min(1,p*6);x.fillStyle=ramp(1-p*.5);x.shadowColor=RED;x.shadowBlur=7;x.beginPath();x.arc(xx,yy,3,0,7);x.fill();x.restore()}
  info.inX=px+w*.02;info.inY=yIn;info.outX=px+w*.985;info.outY=yC}
 x.restore();return info};

// ---- K.hall：機械室を上から見た図 ----
K.hall=function(px,py,w,h,cfg,o={}){const a=o.a??1,rows=cfg.rows||2,per=cfg.racks||8,nc=cfg.crah||2,t=o.t,ct=clamp(o.contain===true?1:(o.contain||0));
 x.save();x.globalAlpha*=a;
 x.beginPath();x.roundRect(px,py,w,h,10);x.fillStyle='rgba(8,16,30,.7)';x.fill();x.lineWidth=2.4;x.strokeStyle=rgba(DIM,.55);x.stroke();
 const cW=Math.min(66,w*.1),fx0=px+cW+30,fx1=px+w-14,fy0=py+12,fy1=py+h-12,Hh=fy1-fy0,ah=Hh/((rows+1)+.9*rows),rd=ah*.9,Wf=fx1-fx0,rw=Wf/per;
 const aY=k=>fy0+k*(ah+rd),rY=r=>fy0+(r+1)*ah+r*rd;
 // 空調機
 const cH=Math.min(86,h/nc*.72);
 for(let i=0;i<nc;i++){const cy=py+h*(i+.5)/nc,cx=px+10;R(cx,cy-cH/2,cW,cH,5);_c=TEAL;_L=2.6;S();R(cx+4,cy-cH/2+4,cW-8,cH-8,3);x.save();x.beginPath();x.rect(cx+4,cy-cH/2+4,cW-8,cH-8);x.clip();for(let q=-4;q<14;q++){P([[cx+4+q*7,cy+cH/2-4],[cx+4+q*7+cH*.5,cy-cH/2+4]]);D(.2,.7)}x.restore();
  if(cW>=56)txt('空調機',cx+cW/2,cy,14,INK,{w:700});
  const ph=t===undefined?.5:(t*.5)%1;for(const dy of[-.28,.28]){const yy=cy+cH*dy;for(let j=0;j<2;j++){const p=(ph+j*.5)%1,xx=cx+cW+4+p*20;P([[xx-3,yy-4],[xx+2,yy],[xx-3,yy+4]]);x.save();x.globalAlpha*=(1-p)*.9;x.lineWidth=2;x.strokeStyle=BLUE;x.stroke();x.restore()}}}
 // 通路
 for(let k=0;k<=rows;k++){const cold=k%2===0,c=cold?BLUE:RED;x.fillStyle=rgba(c,.1);x.fillRect(fx0,aY(k),Wf,ah);
  x.save();x.setLineDash([3,6]);x.lineWidth=1.3;x.strokeStyle=rgba(c,.4);x.strokeRect(fx0,aY(k),Wf,ah);x.restore();
  K.air(fx0,aY(k)+2,Wf,ah-4,t,{dir:cold?'r':'l',from:cold?BLUE:RED,to:cold?TEAL:RED,n:Math.round(Wf/70),speed:cold?80:70,a:.9})}
 // ラック
 for(let r=0;r<rows;r++){const up=r%2===0,y0=rY(r);
  for(let i=0;i<per;i++){const rx=fx0+i*rw+2;R(rx,y0,rw-4,rd,2);x.fillStyle='rgba(12,22,38,.98)';x.fill();x.lineWidth=2;x.strokeStyle=rgba(DIM,.85);x.stroke();
   const fy=up?y0+1.5:y0+rd-1.5;P([[rx+3,fy],[rx+rw-7,fy]]);x.save();x.lineWidth=3;x.strokeStyle=BLUE;x.shadowColor=BLUE;x.shadowBlur=6;x.stroke();x.restore();
   const by=up?y0+rd-1.5:y0+1.5;P([[rx+3,by],[rx+rw-7,by]]);x.save();x.lineWidth=2;x.strokeStyle=rgba(RED,.7);x.stroke();x.restore();
   P([[rx+rw*.5-2,y0+rd*.3],[rx+rw*.5-2,y0+rd*.7]]);D(.0,.1);
   // ラックを通りぬける風（冷→熱）
   const ph=t===undefined?.5:(t*.7+rnd(r*31+i)*1)%1;const f=up?ph:1-ph,yy=y0+rd*f;x.save();x.globalAlpha*=Math.sin(ph*3.1416)*.9;x.lineWidth=2;x.lineCap='round';x.strokeStyle=cmix(BLUE,RED,ph);x.shadowColor=x.strokeStyle;x.shadowBlur=6;const dd=up?1:-1;x.beginPath();x.moveTo(rx+rw/2-6*0-4,yy-dd*5);x.lineTo(rx+rw/2-4,yy);x.lineTo(rx+rw/2+(-4)+0,yy);x.moveTo(rx+rw/2-4-4,yy-dd*3);x.lineTo(rx+rw/2-4,yy+dd*3);x.moveTo(rx+rw/2-4+4,yy-dd*3);x.lineTo(rx+rw/2-4,yy+dd*3);x.stroke();x.restore()}}
 // 通路のふた（コンテインメント）と、熱い空気の回りこみ
 for(let k=0;k<=rows;k+=2){if(ct>0){const yy=aY(k);x.save();x.globalAlpha*=ct;x.beginPath();x.rect(fx0-2,yy-1,Wf+4,ah+2);x.clip();x.lineWidth=1.3;x.strokeStyle=rgba(BLUE,.4);for(let q=-ah;q<Wf+ah;q+=12){x.beginPath();x.moveTo(fx0+q,yy+ah);x.lineTo(fx0+q+ah,yy);x.stroke()}x.restore();
   x.save();x.globalAlpha*=ct;x.lineWidth=3.4;x.strokeStyle=BLUE;x.shadowColor=BLUE;x.shadowBlur=12;x.strokeRect(fx0-2,yy-1,Wf+4,ah+2);x.beginPath();x.moveTo(fx1+2,yy-1);x.lineTo(fx1+2,yy+ah+1);x.stroke();x.restore()}}
 if(ct<1){const al=(1-ct)*.6,ph=t===undefined?.5:(t*.5)%1;for(let k=1;k<=rows;k+=2){const r1=k-1,r2=k;/* 熱い通路 k の両わきの列の上を越えて、冷たい通路へ */
   for(const side of[-1,1]){const rr_=k+side;if(rr_<0||rr_>rows)continue;const ya=aY(k)+ah/2,yb=aY(rr_)+ah/2,ym=(ya+yb)/2;for(const fxp of[.3,.7]){const xx=fx0+Wf*fxp;x.save();x.globalAlpha*=al*(.55+.45*Math.sin(ph*6.28+fxp*5));x.setLineDash([5,5]);x.lineWidth=2;x.strokeStyle=RED;x.shadowColor=RED;x.shadowBlur=6;x.beginPath();x.moveTo(xx,ya);x.bezierCurveTo(xx+24,ya+(ym-ya)*.9,xx+24,yb-(yb-ym)*.9,xx,yb);x.stroke();x.setLineDash([]);const ang=Math.atan2(yb-ym,-24*0);x.beginPath();x.moveTo(xx-5,yb-side*0*0-(yb>ya?7:-7));x.lineTo(xx,yb);x.lineTo(xx+5,yb-(yb>ya?7:-7));x.stroke();x.restore()}}}}
 if(o.labels!==false){const cp=(s,col,yy)=>{const wd=tw(s,15,700)+16;plate(fx0+8,yy-14,wd,28,col,1);txt(s,fx0+8+wd/2,yy+1,15,col,{w:700})};cp('冷たい通路',BLUE,aY(0)+ah/2);if(rows>=1)cp('熱い通路',RED,aY(1)+ah/2)}
 x.restore();return{aisleY:aY,rowY:rY,rackH:rd,aisleH:ah,x0:fx0,x1:fx1}};
})();
