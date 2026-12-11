// ---------- 通信の絵の部品（kit）：アイコン 32 種と K.node（担当 A）----------
// どれも K.名前(px,py,o)。中心 (px,py)、s=1 でおよそ 96×96。o: s, a, col, on, label, sub （ほか、アイコンごとの o.*）
(function(){
const DK='rgba(8,16,30,.95)';
// 14px を下回らない 1 行の字。入らなければ末尾を「…」で切る
function fit14(s,px,py,maxW,size,col,o={}){let z=size;const w=o.w||500,mn=o.min||14;while(z>mn&&tw(s,z,w)>maxW)z--;if(tw(s,z,w)>maxW){let n=s.length;while(n>1&&tw(s.slice(0,n)+'…',z,w)>maxW)n--;s=s.slice(0,n)+'…'}txt(s,px,py,z,col,o);return z}
let _c=TEAL,_L=2.8,_on=1;                       // いま描いているアイコンの色・線の太さ・点灯（ファイルの中だけ）
function rgb(c){if(c[0]==='#')return[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)];const m=c.match(/[\d.]+/g);return[+m[0],+m[1],+m[2]]}
function rgba(c,a){const v=rgb(c);return'rgba('+v[0]+','+v[1]+','+v[2]+','+a+')'}
function cmix(a,b,k){const A=rgb(a),B=rgb(b);k=clamp(k);return'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*k)).join(',')+')'}
// 線の道具（すべて、いまの path に対して）
function S(fill){if(fill!==null){x.fillStyle=fill||DK;x.fill()}x.save();x.shadowColor=_c;x.shadowBlur=10;x.lineWidth=_L;x.strokeStyle=_c;x.lineJoin='round';x.lineCap='round';x.stroke();x.restore()}
function D(a,w){x.save();x.globalAlpha*=(a??.6);x.strokeStyle=_c;x.lineWidth=_L*(w??.6);x.lineCap='round';x.lineJoin='round';x.stroke();x.restore()}
function F(col,a){x.save();x.globalAlpha*=a;x.fillStyle=col;x.fill();x.restore()}
function R(px,py,w,h,r){x.beginPath();x.roundRect(px,py,w,h,r)}
function P(pts,close){x.beginPath();x.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)x.lineTo(pts[i][0],pts[i][1]);if(close)x.closePath()}
function C(px,py,r){x.beginPath();x.arc(px,py,r,0,7)}
function dot(px,py,r,col,b){x.save();x.globalAlpha*=clamp(b);x.fillStyle=col;if(b>.3){x.shadowColor=col;x.shadowBlur=8}x.beginPath();x.arc(px,py,r,0,7);x.fill();x.restore()}

// 共通の外枠：位置・倍率・色・濃さ・名前札
function ico(name,defCol,body){K[name]=function(px,py,o={}){const s=o.s||1,a=o.a??1,on=o.on??1;_on=on;_L=2.8/Math.sqrt(s);_c=on>=1?(o.col||defCol):cmix('#66728a',o.col||defCol,on);
  x.save();x.globalAlpha*=a*(.5+.5*on);x.translate(px,py);x.scale(s,s);x.lineJoin='round';x.lineCap='round';body(o,s);x.restore();
  if(o.label){fit14(o.label,px,py+62*s,Math.max(120,170*s),17,INK,{w:700,a});if(o.sub)fit14(o.sub,px,py+62*s+22,Math.max(120,170*s),14,DIM,{a})}}}

ico('phone',BLUE,(o)=>{R(-26,-46,52,92,10);S();R(-21,-31,42,65,3);F(_c,.09);D(.5,.5);
 C(0,-38.5,2.6);F(_c,.8);const nb=o.bars??4;
 P([[-14,-24],[2,-24]]);D(.45,.7);
 for(let i=0;i<4;i++){const h=9+i*8,bx=-17.5+i*9.5;R(bx,14-h,6.5,h,1.8);if(i<nb){x.save();x.shadowColor=_c;x.shadowBlur=6;F(_c,.95);x.restore()}else{F(_c,.2)}}
 P([[-7,40.5],[7,40.5]]);D(.7,.8)});

ico('tcu',TEAL,(o)=>{x.translate(-2,2);
 for(const ax of[-28,8]){P([[ax,-12],[ax,-29]]);x.save();x.lineWidth=_L*1.3;x.strokeStyle=_c;x.stroke();x.restore();R(ax-4.5,-37,9,8,2);S()}
 R(-46,-12,78,46,7);S();R(32,-4,12,30,2);S();
 for(let i=0;i<4;i++){P([[44,1+i*8],[50,1+i*8]]);D(.9,1)}
 R(-32,-3,34,28,3);D(.35,.6);chip(-15,11,25,{on:_on,blur:10});
 for(let i=0;i<3;i++){P([[11+i*6,8],[11+i*6,22]]);D(.4,.7)}
 dot(8,-5,2.1,GREEN,_on);dot(15,-5,2.1,TEAL,_on)});

ico('sim',GOLD,(o)=>{if(o.kind==='esim'){
  R(-44,-32,88,64,6);S();
  for(let i=0;i<5;i++){const yy=-10+i*5;for(const sd of[-1,1]){P([[sd*18,yy],[sd*25,yy]]);x.save();x.strokeStyle=GOLD;x.lineWidth=_L*.9;x.stroke();x.restore()}}
  for(let i=0;i<5;i++){const yy=-10+i*5,xe=-41+(i%2)*4;P([[-25,yy],[-30,yy],[-30-3,yy+(i-2)*2.5],[xe,yy+(i-2)*2.5]]);D(.4,.55);C(xe,yy+(i-2)*2.5,1.8);F(_c,.5);
   P([[25,yy],[30,yy],[33,yy+(2-i)*2.5],[-xe,yy+(2-i)*2.5]]);D(.4,.55);C(-xe,yy+(2-i)*2.5,1.8);F(_c,.5)}
  R(-18,-18,36,36,4);x.fillStyle='#0a1020';x.fill();x.save();x.strokeStyle=GOLD;x.lineWidth=_L;x.shadowColor=GOLD;x.shadowBlur=_on>.5?10:0;x.stroke();x.restore();
  C(-9.5,-9.5,2);F(GOLD,.9);P([[-6,3],[6,3]]);D(.6,.8);P([[-6,8],[2,8]]);D(.4,.8);
 }else{
  P([[-28,-40],[8,-40],[28,-20],[28,40],[-28,40]],1);S();
  P([[-19,-29],[-4,-29]]);D(.5,.8);P([[-19,-22],[-9,-22]]);D(.35,.8);chip(0,10,36,{on:_on,blur:10})}});

ico('server',TEAL,(o)=>{const ys=[-43,-13,17],lc=[GREEN,GREEN,GOLD];
 ys.forEach((y,i)=>{R(-42,y,84,26,5);S();const b=_on*(o.t!==undefined?.55+.45*Math.sin(o.t*5.2+i*2.3):1);dot(-30,y+13,3.3,lc[i],b);R(-18,y+8,34,10,2);D(.35,.6);for(let j=0;j<3;j++){P([[24+j*6,y+7],[24+j*6,y+19]]);D(.4,.7)}})});

ico('rack',TEAL,(o)=>{R(-27,-48,54,96,5);S();
 for(let i=0;i<8;i++){const y=-42+i*10.7;R(-22,y,44,7.5,2);D(.4,.6);P([[8,y+3.75],[18,y+3.75]]);D(.35,.7);
  const r=rnd(i*5+2),col=r>.8?GOLD:r>.4?GREEN:TEAL,b=_on*(o.t!==undefined?(Math.sin(o.t*(2+r*4)+r*20)>-.2?1:.25):1);dot(-16.5,y+3.75,1.9,col,b)}});

ico('db',BLUE,(o)=>{x.beginPath();x.moveTo(-32,-34);x.lineTo(-32,34);x.ellipse(0,34,32,11,0,Math.PI,0,true);x.lineTo(32,-34);x.ellipse(0,-34,32,11,0,0,Math.PI,true);x.closePath();S();
 x.beginPath();x.ellipse(0,-34,32,11,0,0,7);F(_c,.16);x.beginPath();x.ellipse(0,-34,32,11,0,0,7);D(.9,.8);
 for(const y of[-11,12]){x.beginPath();x.ellipse(0,y,32,11,0,.05,Math.PI-.05);D(.55,.8)}
 for(const y of[0,23]){dot(21,y,2.2,GREEN,_on)}});

ico('cloud',BLUE,(o)=>{x.translate(2,2);x.scale(.84,.98);x.beginPath();x.moveTo(-34,26);x.bezierCurveTo(-56,26,-60,-2,-38,-4);x.bezierCurveTo(-42,-30,-6,-40,8,-24);x.bezierCurveTo(16,-46,52,-40,50,-8);x.bezierCurveTo(70,-4,66,26,44,26);x.closePath();S();
 x.beginPath();x.arc(-6,-4,22,Math.PI*1.1,Math.PI*1.55);D(.35,.8);P([[-22,14],[30,14]]);D(.2,.7)});

function paper(w0,w1,y0,y1,fold){P([[w0,y0],[w1-fold,y0],[w1,y0+fold],[w1,y1],[w0,y1]],1);S();P([[w1-fold,y0],[w1-fold,y0+fold],[w1,y0+fold]],1);F(_c,.28);D(.9,.7)}
ico('doc',GOLD2,(o)=>{paper(-30,30,-44,44,20);const n=o.lines??4;P([[-20,-26],[-6,-26]]);x.save();x.lineWidth=_L*1.3;x.strokeStyle=_c;x.stroke();x.restore();
 for(let i=0;i<n;i++){const y=-4+i*(n>4?9:12);P([[-20,y],[i===n-1?4:20,y]]);D(.55,.8)}});

ico('file',BLUE,(o)=>{paper(-26,26,-44,16,18);P([[-16,-24],[-4,-24]]);D(.5,.8);P([[-16,-14],[10,-14]]);D(.35,.8);P([[-16,-4],[10,-4]]);D(.35,.8);
 R(-34,14,52,26,6);x.fillStyle=rgba(_c,.92);x.fill();x.save();x.shadowColor=_c;x.shadowBlur=8;x.strokeStyle=_c;x.lineWidth=_L;x.stroke();x.restore();
 fit14(o.ext||'.dat',-8,28,46,16,'#08101e',{w:900});
 if(o.lock){C(27,30,14);x.fillStyle=DK;x.fill();x.save();x.strokeStyle=GOLD;x.lineWidth=_L*.8;x.stroke();x.restore();lockIcon(27,28,15,GOLD)}});

ico('mail',GOLD,(o)=>{R(-42,-28,84,58,7);S();P([[-39,-24],[0,6],[39,-24]]);D(.9,1);P([[-39,27],[-12,1]]);D(.4,.8);P([[39,27],[12,1]]);D(.4,.8);
 if(o.dot!==false&&o.dot!==undefined){C(40,-28,8);x.fillStyle=RED;x.save();x.shadowColor=RED;x.shadowBlur=8;x.fill();x.restore()}});

ico('shield',GREEN,(o)=>{const sh=()=>{x.beginPath();x.moveTo(0,-46);x.bezierCurveTo(12,-38,24,-34,36,-34);x.lineTo(36,-6);x.bezierCurveTo(36,22,18,38,0,46);x.bezierCurveTo(-18,38,-36,22,-36,-6);x.lineTo(-36,-34);x.bezierCurveTo(-24,-34,-12,-38,0,-46);x.closePath()};
 sh();S();sh();F(_c,.09);x.save();x.scale(.78,.78);x.translate(0,2);sh();D(.35,.9);x.restore();
 const m=o.mark||'check';if(m==='check'){P([[-15,0],[-4,12],[17,-14]]);x.save();x.lineWidth=_L*1.9;x.strokeStyle=_c;x.shadowColor=_c;x.shadowBlur=10;x.stroke();x.restore()}
 else if(m==='lock'){x.beginPath();x.arc(0,-3,8,Math.PI,0);x.save();x.lineWidth=_L*1.3;x.strokeStyle=_c;x.stroke();x.restore();R(-11,-3,22,19,3);F(_c,.95)}});

ico('cert',GOLD,(o)=>{R(-38,-44,76,62,5);S();P([[-26,-30],[10,-30]]);D(.55,1);P([[-26,-18],[-2,-18]]);D(.4,.9);P([[-26,-8],[-8,-8]]);D(.3,.9);
 for(const sd of[-1,1]){P([[sd*9,28],[sd*16,48],[sd*8,43],[sd*2,36]],1);x.fillStyle=DK;x.fill();D(1,.9)}
 C(0,18,15);x.fillStyle=DK;x.fill();S(null);C(0,18,9);D(.6,.8);P([[-4,18],[-1,22],[5,14]]);x.save();x.lineWidth=_L;x.strokeStyle=_c;x.stroke();x.restore()});

ico('factory',BLUE,(o)=>{const t=o.t||0;
 R(26,-46,12,34,2);S();
 for(let i=0;i<3;i++){const p=(t*.3+i/3)%1;circ(32+p*10,-50-p*6,3+p*5,'#fff',{a:(1-p)*.2*(o.t!==undefined?1:0)})}
 const w=88/3;x.beginPath();x.moveTo(-44,40);x.lineTo(-44,-6);for(let i=0;i<3;i++){x.lineTo(-44+i*w,-26);x.lineTo(-44+(i+1)*w,-6)}x.lineTo(44,40);x.closePath();S();
 for(let i=0;i<3;i++){R(-34+i*22,10,13,12,2);x.save();x.shadowColor=GOLD2;x.shadowBlur=_on>.5?8:0;F(GOLD2,.2+.6*_on);x.restore()}
 R(-6,26,12,14,2);D(.6,.8)});

ico('office',BLUE,(o)=>{R(-46,-6,22,52,2);S();R(-24,-46,50,92,3);S();P([[0,-46],[0,-52]]);D(.8,1);
 for(let j=0;j<3;j++){const y=4+j*13;R(-41,y,12,8,1.5);F(GOLD2,.12+.3*rnd(j+3)*_on)}
 for(let j=0;j<6;j++)for(let i=0;i<3;i++){const lit=rnd(j*7+i*3+1)>.4;R(-18+i*14,-37+j*12.5,10,8,1.5);x.save();if(lit){x.shadowColor=GOLD2;x.shadowBlur=_on>.5?6:0}F(lit?GOLD2:_c,lit?.2+.65*_on:.14);x.restore()}
 R(-6,32,12,14,2);D(.7,.8)});

ico('globe',TEAL,(o)=>{x.translate(0,-3);x.save();x.rotate(-.3);const r=36,rot=o.rot??.45;C(0,0,r);S();C(0,0,r);F(_c,.07);
 x.save();C(0,0,r-.5);x.clip();
 if(o.rot===undefined){for(const rx of[13,27]){x.beginPath();x.ellipse(0,0,rx,r,0,0,7);D(.55,.8)}P([[0,-r],[0,r]]);D(.55,.8)}else for(let i=0;i<3;i++){const rx=Math.abs(Math.cos(rot+i*Math.PI/3))*r;x.beginPath();x.ellipse(0,0,Math.max(rx,.6),r,0,0,7);D(.55,.8)}
 for(const ly of[-22,0,22]){const hw=Math.sqrt(r*r-ly*ly);P([[-hw,ly],[hw,ly]]);D(.5,.8)}
 if(o.rot===undefined){x.beginPath();x.moveTo(-22,-14);x.bezierCurveTo(-14,-26,-2,-22,4,-12);x.bezierCurveTo(8,-4,-4,2,-10,10);x.bezierCurveTo(-16,2,-26,-2,-22,-14);x.closePath();F(_c,.2);
  x.beginPath();x.moveTo(12,6);x.bezierCurveTo(20,0,28,8,24,18);x.bezierCurveTo(20,26,10,20,12,6);x.closePath();F(_c,.2)}
 x.restore();x.restore();
 P([[0,34],[0,41]]);D(.9,1);P([[-15,43],[15,43]]);x.save();x.lineWidth=_L*1.4;x.strokeStyle=_c;x.stroke();x.restore()});

ico('sat',BLUE,(o)=>{x.rotate(-.5);x.scale(1.06,1.06);
 for(const sd of[-1,1]){const x0=sd*17,x1=sd*47;P([[x0,0],[sd*13,0]]);D(.9,1);
  R(Math.min(x0,x1)+(sd<0?0:0),-11,30,22,2);S();x.save();x.beginPath();x.roundRect(Math.min(x0,x1),-11,30,22,2);x.clip();x.beginPath();for(let i=1;i<3;i++){x.moveTo(Math.min(x0,x1)+i*10,-11);x.lineTo(Math.min(x0,x1)+i*10,11)}x.moveTo(Math.min(x0,x1),0);x.lineTo(Math.min(x0,x1)+30,0);D(.5,.7);x.restore()}
 R(-13,-14,26,28,4);S();R(-8,-8,16,16,2);D(.4,.7);
 P([[0,-14],[0,-27]]);D(.9,1);C(0,-29,3);F(_c,.95);
 P([[0,14],[0,19]]);D(.9,1);x.beginPath();x.arc(0,19,9,.1,Math.PI-.1);x.save();x.lineWidth=_L*1.2;x.strokeStyle=_c;x.stroke();x.restore();C(0,19,1.6);F(_c,.9)});

ico('gear',GOLD,(o)=>{const rot=o.rot||0,n=8,R1=31,R2=40;x.beginPath();for(let i=0;i<n;i++){const a=rot+i*Math.PI*2/n;for(const [da,r] of[[-.3,R1],[-.17,R2],[.17,R2],[.3,R1]]){const px=Math.cos(a+da)*r,py=Math.sin(a+da)*r;(i===0&&da===-.3)?x.moveTo(px,py):x.lineTo(px,py)}}x.closePath();S();
 C(0,0,22);D(.3,.7);C(0,0,12.5);S(DK);C(0,0,3);F(_c,.9)});

ico('clock',BLUE,(o)=>{const h=o.h??10.17;C(0,0,40);S();C(0,0,40);F(_c,.06);
 x.beginPath();for(let i=0;i<12;i++){const a=i*Math.PI/6,r1=i%3===0?30:34;x.moveTo(Math.cos(a)*r1,Math.sin(a)*r1);x.lineTo(Math.cos(a)*38,Math.sin(a)*38)}D(.8,.8);
 const ha=(h%12)/12*Math.PI*2-Math.PI/2,ma=(h%1)*Math.PI*2-Math.PI/2;
 P([[0,0],[Math.cos(ha)*20,Math.sin(ha)*20]]);x.save();x.lineWidth=_L*1.7;x.strokeStyle=_c;x.shadowColor=_c;x.shadowBlur=8;x.stroke();x.restore();
 P([[0,0],[Math.cos(ma)*30,Math.sin(ma)*30]]);x.save();x.lineWidth=_L*1.05;x.strokeStyle=_c;x.stroke();x.restore();C(0,0,3.6);F(_c,1)});

ico('loupe',TEAL,(o)=>{x.save();x.translate(-9,-9);x.rotate(Math.PI/4);R(25,-6,30,12,6);S();x.restore();
 C(-9,-9,27);x.fillStyle='rgba(8,16,30,.9)';x.fill();C(-9,-9,27);F(_c,.1);C(-9,-9,27);x.save();x.lineWidth=_L*1.5;x.strokeStyle=_c;x.shadowColor=_c;x.shadowBlur=10;x.stroke();x.restore();
 x.beginPath();x.arc(-9,-9,19,Math.PI*1.1,Math.PI*1.45);D(.55,1.2)});

ico('warn',GOLD,(o)=>{x.beginPath();x.moveTo(0,-40);x.lineTo(43,32);x.lineTo(-43,32);x.closePath();x.lineJoin='round';x.save();x.lineWidth=_L*1.2;x.fillStyle=DK;x.fill();x.strokeStyle=_c;x.shadowColor=_c;x.shadowBlur=10;x.stroke();x.restore();
 P([[0,-14],[0,6]]);x.save();x.lineWidth=_L*1.9;x.strokeStyle=_c;x.lineCap='round';x.shadowColor=_c;x.shadowBlur=8;x.stroke();x.restore();C(0,19,3.5);F(_c,1)});

ico('firewall',RED,(o)=>{const k=o.k??1,rows=6,bh=12.5,t=o.t||0;
 if(o.flame!==false&&k>.8){const fa=seg(k,.8,1);for(const [fx,fs,i] of[[-26,.8,0],[0,1.05,1],[26,.8,2]]){const fl=1+.14*Math.sin(t*9+i*2);x.save();x.globalAlpha*=fa*.9;x.translate(fx,-27);x.scale(fs,fs*fl);x.beginPath();x.moveTo(-8,0);x.bezierCurveTo(-12,-9,-3,-13,-2,-24);x.bezierCurveTo(5,-15,11,-10,8,0);x.closePath();x.fillStyle=RED;x.shadowColor=RED;x.shadowBlur=10;x.fill();x.shadowBlur=0;x.scale(.55,.55);x.translate(0,-2);x.beginPath();x.moveTo(-8,0);x.bezierCurveTo(-12,-9,-3,-13,-2,-24);x.bezierCurveTo(5,-15,11,-10,8,0);x.closePath();x.fillStyle=GOLD;x.fill();x.restore()}}
 for(let i=0;i<rows;i++){const y=44-(i+1)*bh,odd=i%2;for(let j=0;j<5;j++){const bx=(odd?-55:-44)+j*22;let x0=Math.max(bx,-44),x1=Math.min(bx+21,44);if(x1-x0<5)continue;
  const p=clamp(k*(rows+1.2)-i-j*.12);if(p<=0)continue;x.save();x.globalAlpha*=clamp(p*2);x.translate(0,-(1-out(p))*12);R(x0,y+.6,x1-x0,bh-1.6,2);x.fillStyle=rgba(_c,.16);x.fill();x.fillStyle='rgba(8,16,30,.5)';x.fill();x.shadowColor=_c;x.shadowBlur=6;x.lineWidth=_L*.8;x.strokeStyle=_c;x.stroke();x.restore()}}});

ico('safe',GOLD,(o)=>{R(-40,-38,80,78,6);S();R(-33,-31,66,64,3);D(.4,.7);R(-31,40,14,7,2);F(_c,.9);R(17,40,14,7,2);F(_c,.9);
 for(const y of[-20,16]){R(-43,y,5,10,1.5);F(_c,.9)}
 C(-6,1,19);x.fillStyle=DK;x.fill();D(.9,1);C(-6,1,10);D(.6,.9);
 x.beginPath();for(let i=0;i<12;i++){const a=i*Math.PI/6;x.moveTo(-6+Math.cos(a)*15,1+Math.sin(a)*15);x.lineTo(-6+Math.cos(a)*18,1+Math.sin(a)*18)}D(.6,.8);
 const ang=o.dial??.9;P([[-6,1],[-6+Math.cos(ang)*9,1+Math.sin(ang)*9]]);x.save();x.lineWidth=_L*1.3;x.strokeStyle=_c;x.stroke();x.restore();C(-6,1,2.4);F(_c,1);
 P([[24,-10],[24,12]]);x.save();x.lineWidth=_L*2;x.strokeStyle=_c;x.shadowColor=_c;x.shadowBlur=8;x.stroke();x.restore()});

ico('router',TEAL,(o)=>{x.translate(0,4);
 for(const sd of[-1,1]){P([[sd*28,8],[sd*35,-34]]);x.save();x.lineWidth=_L*1.5;x.strokeStyle=_c;x.stroke();x.restore();C(sd*35,-36,3.4);F(_c,1)}
 R(-44,6,88,30,6);S();
 [GREEN,GREEN,GOLD,TEAL].forEach((c,i)=>{dot(-31+i*12,21,2.9,c,_on*(o.t!==undefined?.55+.45*Math.sin(o.t*4+i*1.9):1))});
 for(let i=0;i<3;i++){R(18+i*8,15,6,10,1.2);D(.7,.8)}
 for(const r of[12,22]){x.beginPath();x.arc(0,0,r,-2.2,-.94);D(.55-r/60,1.1)}});

ico('laptop',BLUE,(o)=>{x.translate(0,6);R(-34,-38,68,48,4);S();R(-29,-33,58,38,2);F(_c,.09);D(.4,.6);P([[-17,-25],[-9,-18],[-17,-11]]);x.save();x.lineWidth=_L*1.4;x.strokeStyle=_c;x.shadowColor=_c;x.shadowBlur=6;x.stroke();x.restore();P([[-3,-9],[10,-9]]);x.save();x.lineWidth=_L*1.4;x.strokeStyle=_c;x.stroke();x.restore();
 x.beginPath();x.moveTo(-40,10);x.lineTo(40,10);x.lineTo(46,22);x.quadraticCurveTo(46,25,43,25);x.lineTo(-43,25);x.quadraticCurveTo(-46,25,-46,22);x.closePath();S();P([[-8,16],[8,16]]);D(.6,1)});

ico('operator',TEAL,(o)=>{C(0,-18,16);S();
 x.beginPath();x.moveTo(-34,40);x.bezierCurveTo(-34,14,-20,6,0,6);x.bezierCurveTo(20,6,34,14,34,40);S(null);
 x.beginPath();x.arc(0,-18,21,Math.PI*1.02,Math.PI*1.98);x.save();x.lineWidth=_L*1.4;x.strokeStyle=_c;x.stroke();x.restore();
 for(const sd of[-1,1]){R(sd*22-4.5,-24,9,15,3.5);x.fillStyle=_c;x.save();x.shadowColor=_c;x.shadowBlur=8;x.fill();x.restore()}
 x.beginPath();x.moveTo(-22,-10);x.bezierCurveTo(-24,2,-16,2,-9,-2);D(.9,1.1);C(-8,-2,3.2);F(_c,1);
 P([[-44,43],[44,43]]);D(.35,.8)});

ico('cell',TEAL,(o)=>{
 P([[-16,46],[0,-24],[16,46]]);S(null);
 x.beginPath();for(const y of[34,18,2]){const hw=16*(y+24)/70;x.moveTo(-hw,y);x.lineTo(hw,y)}x.moveTo(-14.5,40);x.lineTo(9,20);x.lineTo(-8,6);x.lineTo(4,-12);D(.6,.8);
 P([[-24,46],[24,46]]);x.save();x.lineWidth=_L*1.6;x.strokeStyle=_c;x.stroke();x.restore();
 for(const [px,rt] of[[-17,-.4],[0,0],[17,.4]]){x.save();x.translate(px,-36+Math.abs(px)*.18);x.rotate(rt);R(-5,-14,10,28,3);x.fillStyle=DK;x.fill();x.fillStyle=rgba(_c,.5);x.fill();x.shadowColor=_c;x.shadowBlur=10;x.lineWidth=_L;x.strokeStyle=_c;x.stroke();x.restore()}
 dot(0,-24,3,GOLD2,_on)});

ico('battery',GREEN,(o)=>{const v=clamp(o.v??1),fc=v>=.5?cmix(GOLD,GREEN,(v-.5)/.5):v>=.25?cmix(RED,GOLD,(v-.25)/.25):RED;
 R(-44,-21,80,42,8);x.save();const cc=_c;_c=o.col||cmix(INK,DIM,.35);if(_on<1)_c=cc;S();_c=cc;x.restore();R(36,-8,8,16,2.5);F(o.col||cmix(INK,DIM,.35),.9);
 if(v>.01){x.save();R(-38,-15,Math.max(8,68*v),30,4);x.fillStyle=fc;x.shadowColor=fc;x.shadowBlur=10;x.fill();x.restore();x.beginPath();for(const f of[.2,.4,.6,.8])if(68*f<68*v-3){x.moveTo(-38+68*f,-15);x.lineTo(-38+68*f,15)}x.save();x.strokeStyle='rgba(8,16,30,.85)';x.lineWidth=_L*.9;x.stroke();x.restore()}});

ico('invoice',GOLD,(o)=>{P([[-30,-44],[30,-44],[30,40],[20,46],[10,40],[0,46],[-10,40],[-20,46],[-30,40]],1);S();
 C(0,-25,13);D(.9,.9);txt('¥',0,-24,18,_c,{w:900});
 for(let i=0;i<3;i++){const y=-2+i*10;P([[-21,y],[-3,y]]);D(.45,.8);P([[10,y],[21,y]]);D(.45,.8)}
 P([[-21,31],[21,31]]);x.save();x.lineWidth=_L*1.5;x.strokeStyle=_c;x.stroke();x.restore()});

ico('truck',GOLD,(o)=>{x.translate(0,-3);R(-48,-26,58,46,3);S();P([[-38,-14],[0,-14]]);D(.3,.8);P([[-38,-5],[-12,-5]]);D(.3,.8);
 P([[12,-12],[30,-12],[44,4],[48,4],[48,20],[12,20]],1);S();P([[17,-7],[28,-7],[37,3],[17,3]],1);F(_c,.22);D(.6,.8);
 for(const wx of[-28,30]){C(wx,23,10);x.fillStyle='#0a1020';x.fill();x.save();x.lineWidth=_L*1.2;x.strokeStyle=_c;x.shadowColor=_c;x.shadowBlur=8;x.stroke();x.restore();C(wx,23,3.5);F(_c,.9)}
 C(47,12,2.4);F(GOLD2,.95)});

ico('wrench',GOLD,(o)=>{x.rotate(.785);x.scale(1.12,1.12);const th=.42;
 x.beginPath();x.moveTo(7,-30-Math.sqrt(289-49));x.arc(0,-30,17,-Math.PI/2+th,1.21);x.lineTo(6,30);x.arc(0,38,10,-.927,4.069);x.lineTo(-6,-14.1);x.arc(0,-30,17,1.93,3*Math.PI/2-th);x.lineTo(-7,-36);x.lineTo(7,-36);x.closePath();S();
 C(0,38,3.5);D(.9,.9);P([[0,-8],[0,22]]);D(.3,.8)});

ico('eye',TEAL,(o)=>{const lk=clamp(o.look??0,-1,1)*9;x.beginPath();x.moveTo(-44,0);x.quadraticCurveTo(0,-48,44,0);x.quadraticCurveTo(0,48,-44,0);x.closePath();S();
 x.save();x.clip();C(lk,0,16);x.fillStyle=DK;x.fill();C(lk,0,16);F(_c,.14);C(lk,0,16);D(1,1.2);C(lk,0,7);x.save();x.shadowColor=_c;x.shadowBlur=10;F(_c,1);x.restore();C(lk-5,-5,2.4);F('#fff',.9);x.restore();
 });

ico('bell',GOLD,(o)=>{const ring=clamp(o.ring??0),ang=ring*.38*Math.sin((o.t||0)*17);x.translate(0,2);
 if(ring>0)for(const sd of[-1,1])for(let i=0;i<2;i++){x.beginPath();x.arc(0,-6,44+i*8,sd>0?-.5:Math.PI-.5+.0,sd>0?.5:Math.PI+.5);x.save();x.globalAlpha*=ring*(i?.4:.75)*.8;D(1,.9);x.restore()}
 x.save();x.translate(0,-40);x.rotate(ang);x.translate(0,40);
 C(0,-41,4);S();x.beginPath();x.moveTo(0,-36);x.bezierCurveTo(-21,-36,-26,-18,-26,0);x.bezierCurveTo(-26,13,-33,21,-38,28);x.lineTo(38,28);x.bezierCurveTo(33,21,26,13,26,0);x.bezierCurveTo(26,-18,21,-36,0,-36);x.closePath();S();
 x.beginPath();x.arc(0,-6,18,Math.PI*1.05,Math.PI*1.3);D(.45,1.2);P([[-38,28],[38,28]]);x.save();x.lineWidth=_L*1.5;x.strokeStyle=_c;x.stroke();x.restore();
 C(0,35,6.5);S(_c);x.restore()});

// ---------- K.node：網の装置の箱（中心 (px,py)、幅 w、高さ h）----------
K.node=function(px,py,w,h,label,o={}){const col=o.col||TEAL,a=(o.a??1)*(1-.62*clamp(o.dim||0)),x0=px-w/2,y0=py-h/2;
 x.save();x.globalAlpha*=a;
 if(o.hit>0&&o.hit<1){const g=6+26*o.hit;rr(x0-g,y0-g,w+2*g,h+2*g,12+g,{stroke:col,lw:3*(1-o.hit)+1,a:(1-o.hit)*.85,glow:col,blur:16})}
 rr(x0,y0,w,h,12,{fill:'rgba(8,16,30,.93)',stroke:col,lw:2.5,glow:col,blur:12});
 x.save();x.beginPath();x.roundRect(x0,y0,w,h,12);x.clip();x.fillStyle=col;x.globalAlpha*=.9;x.fillRect(x0,y0,w,5);x.restore();
 const sz=h<56?17:20;let lx=px,al='center',mw=w-28;
 if(o.icon&&K[o.icon]){const is=Math.min((h-18)/96,.62),iw=96*is,lx2=x0+12+iw+12,mw2=w-(lx2-x0)-16;
  if(tw(label,14,700)<=mw2){K[o.icon](x0+12+iw/2,py+2,{s:is,col:o.icol||col});lx=lx2;mw=mw2;al='left'}}   // 名前が入らないときは、アイコンを外して字に幅を回す
 const ly=o.sub?py-7:py+3;fit14(label,lx,ly+1,mw,sz,INK,{w:700,al});if(o.sub)fit14(o.sub,lx,py+16,mw,14,DIM,{al});
 if(o.led){const lc=o.led;circ(x0+w-14,y0+16,4.6,lc,{glow:lc,blur:12})}
 x.restore()};
})();
