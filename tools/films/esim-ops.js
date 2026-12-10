const TAGE=['ESIM OPERATIONS',GREEN];
// ---------- 台本内の小さな部品（eo 接頭辞）----------
function eoNote(s,a=1){txt(s||'図は説明用のイメージ',1244,700,16,DIM,{al:'right',w:700,a})}
function eoFit(s,w,size,wt=900){while(size>16&&tw(s,size,wt)>w)size-=1;return size}
function eoT(s,px,py,w,size,col,o={}){txt(s,px,py,eoFit(s,w,size,o.w||900),col,Object.assign({w:900},o))}
// 機器（チップ＋アンテナ）。on=1 で金色
function eoDev(px,py,s,on,a=1){chip(px,py,s,{a,on});line(px,py-s/2,px,py-s/2-14,on?GOLD:DIM,3,{a});circ(px,py-s/2-17,4,on?GOLD:DIM,{a})}
function eoPhone(px,py,a=1,on=0,col=TEAL){rr(px-34,py-60,68,120,14,{fill:'rgba(8,16,30,.95)',stroke:on>.5?col:DIM,lw:3,a,glow:on>.5?col:null});rr(px-25,py-46,50,80,5,{fill:on>.5?'#10303a':'#111c30',a});circ(px,py+48,4,on>.5?col:DIM,{a})}
function eoWaves(px,py,t,col,a=1){for(let i=0;i<3;i++){const p=((t*.7)+i/3)%1;x.save();x.globalAlpha*=a*(1-p);x.strokeStyle=col;x.lineWidth=3;x.shadowColor=col;x.shadowBlur=8;x.beginPath();x.arc(px,py-70,14+p*40,-Math.PI*.85,-Math.PI*.15);x.stroke();x.restore()}}
function eoCross(px,py,s,col,a=1){line(px-s,py-s,px+s,py+s,col,6,{a,glow:col});line(px+s,py-s,px-s,py+s,col,6,{a,glow:col})}
// 錠。k=0 閉、1 開
function eoLock(px,py,k,a=1,hot=0){const c=k>.5?GREEN:(hot?RED:DIM);circ(px,py,48,'rgba(8,16,30,.97)',{a});circ(px,py,48,c,{stroke:1,lw:4,a,glow:(k>.5||hot)?c:null,blur:16});
  if(k>.5)check(px,py,38,GREEN,a);else{circ(px,py-8,8,c,{a});x.save();x.globalAlpha*=a;x.fillStyle=c;x.beginPath();x.moveTo(px-6,py-2);x.lineTo(px+6,py-2);x.lineTo(px+10,py+22);x.lineTo(px-10,py+22);x.closePath();x.fill();x.restore()}}
// 回る目盛りの列（リール）。pos は小数の行番号
function eoReel(px,py,w,h,items,pos,col,a=1){rr(px,py,w,h,16,{fill:'rgba(8,16,30,.96)',stroke:col,lw:3,a,glow:col,blur:12});
  x.save();x.beginPath();x.roundRect(px+3,py+3,w-6,h-6,13);x.clip();const rh=60,cy=py+h/2,b=Math.round(pos);
  for(let k=-3;k<=3;k++){const idx=b+k,yy=cy+(idx-pos)*rh,dist=Math.abs(idx-pos),s=items[((idx%4)+4)%4],al=a*clamp(1-dist*.45);if(al<=.02)continue;
    const sz=28+12*clamp(1-dist);txt(s,px+w/2,yy,eoFit(s,w-36,sz),dist<.5?INK:col,{w:900,a:al})}
  x.restore();line(px+14,cy-31,px+w-14,cy-31,col,2,{a:a*.5});line(px+14,cy+31,px+w-14,cy+31,col,2,{a:a*.5})}
function eoPos(u,K){let p=K[0][2];for(const k of K){if(u>=k[0])p=k[2]+(k[3]-k[2])*out(seg(u,k[0],k[1]))}return p}
// 板の道。f(i) で板ごとに落ち方、snap で 1 枚が折れる
function eoPlanks(x0,y,n,col,a,o={}){for(let i=0;i<n;i++){let dy=0,rot=0,al=1;if(o.f){const f=o.f(i);dy=f.dy;rot=f.rot;al=f.al}if(al<=.01)continue;const px=x0+i*58+25;
    if(o.snap&&o.snap.i===i&&o.snap.k>0){const k=o.snap.k;for(const s of[-1,1]){x.save();x.translate(px+s*(2+k*10),y+k*s*0+k*8);x.rotate(s*k*.5);rr(s<0?-25:0,-14,25,28,4,{fill:'#3a1a1c',stroke:RED,lw:2.5,a:a*al});x.restore()}continue}
    x.save();x.translate(px,y+dy);x.rotate(rot);rr(-25,-14,50,28,5,{fill:mix('#10202c',col,.28),stroke:col,lw:2.5,a:a*al,glow:o.glow?col:null,blur:10});x.restore()}}
// 接続用／新プロファイルの 2 本の道（シーン 5・6 共通の舞台）
const EO_A=250,EO_B=470;
function eoSrv(a=1){rr(50,230,230,260,16,{fill:'rgba(8,16,30,.96)',stroke:BLUE,lw:3,a,glow:BLUE,blur:12});for(let i=0;i<3;i++)rr(80,258+i*34,170,24,6,{stroke:BLUE,lw:2,a:a*.7});circ(96,270,3,BLUE,{a});circ(96,304,3,BLUE,{a});circ(96,338,3,BLUE,{a});eoT('管理サーバー',165,420,200,30,BLUE,{a})}
function eoHop(p){return[1075+Math.sin(Math.PI*p)*80,EO_A+(EO_B-EO_A)*ease(p)]}
function eoLampTag(px,py,label,col,on,a=1){circ(px,py,10,mix('#2a3447',col,on),{a,glow:on>.5?col:null,blur:14});txt(label,px+20,py+1,28,on>.5?INK:DIM,{al:'left',w:900,a})}
function eoSteps(cur,cols,a=1){const L=['① 指示','② 切替','③ 確認','④ 戻す'];L.forEach((s,i)=>{const px=400+i*160,on=i<=cur;if(i<3)line(px+54,640,px+106,640,on&&i<cur?GOLD:DIM,3,{a:a*.6});pill(s,px,640,on?(cols[i]||GOLD):DIM,{size:26,a:a*(on?1:.45)})})}

// 1 題
scene(6,'',TAGE,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);
  eoDev(640,470,70,1,a);
  [[250,GOLD],[1030,TEAL]].forEach((m,k)=>{for(let i=0;i<4;i++){const an=i*Math.PI/2+t*.3*(k?-1:1),px=m[0]+Math.cos(an)*60,py=470+Math.sin(an)*60,b=seg(u,1.2+i*.2,1.8+i*.2);circ(px,py,12,m[1],{a:b,glow:m[1]})}circ(m[0],470,60,m[1],{stroke:1,lw:1.5,a:a*.4});txt(k?'回線':'プロファイル',m[0],560,30,m[1],{w:900,a:a*seg(u,2,2.8)})});
  line(320,470,590,470,DIM,2,{a:a*.5,dash:[4,8]});line(690,470,960,470,DIM,2,{a:a*.5,dash:[4,8]});
  title('eSIM と回線管理の運用','2 つの状態機械をそろえる',a,{y:190,size:80})},'deep');
cap(1,5.6,'eSIM の運用には、状態機械が 2 つある。この 2 つがずれたとき、利用者には何が見えるかの話だ。');ev(.6,'ding');

// 2 入口：「設定したのに使えない」。2 つの錠に、別々の鍵が届く
scene(11,'「設定したのに使えない」は、どちらの状態が足りないのか',TAGE,(u,d,t)=>{bgPlant(t);const a0=out(seg(u,.3,1));
  const op=ease(seg(u,9,10.2)),k1=seg(u,1.4,3),k2=seg(u,7,8.6),l1=k1>=1?1:0,l2=k2>=1?1:0;
  // 扉の奥
  rr(470,190,340,370,12,{fill:'rgba(92,195,199,'+(.16*op)+')',a:a0});if(op>0)txt('つながる',640,375,44,TEAL,{w:900,a:op,glow:TEAL});
  // 扉（2 枚）
  [-1,1].forEach(s=>{const ox=s*op*150;rr(s<0?470+ox:640+ox,190,170,370,s<0?[12,0,0,12]:[0,12,12,0],{fill:'#141d2c',stroke:op>.5?DIM:GOLD,lw:3,a:a0*(1-seg(u,10,10.8)*.6)})});
  if(op<1){const la=a0*(1-seg(u,9,9.5));txt('プロファイル',640,236,32,GOLD,{w:900,a:la});txt('回線',640,386,32,TEAL,{w:900,a:la});
    eoLock(640,300,l1,la);eoLock(640,456,l2,la,u>5&&!l2?(Math.sin(u*9)>0?1:.6):0);
    if(u>5&&!l2){const pz=.5+.5*Math.sin(u*7);circ(640,456,60+pz*8,RED,{stroke:1,lw:3,a:la*(.4+pz*.4),glow:RED})}}
  // 左：eSIM の管理サーバー　右：回線管理の台帳
  rr(50,240,250,120,14,{fill:'rgba(8,16,30,.96)',stroke:GOLD,lw:3,a:a0,glow:l1?GOLD:null});eoT('eSIM の管理サーバー',175,270,226,24,GOLD,{a:a0});txt(l1?'有効':'…',175,324,l1?44:36,l1?GREEN:DIM,{w:900,a:a0});
  rr(980,390,250,120,14,{fill:'rgba(8,16,30,.96)',stroke:TEAL,lw:3,a:a0,glow:l2?TEAL:null});eoT('回線管理の台帳',1105,420,226,24,TEAL,{a:a0});txt(l2?'開通':'未開通',1105,474,44,l2?GREEN:RED,{w:900,a:a0});
  // 鍵（別々の経路で、別々の時刻に届く）
  if(k1>0&&k1<1){const q=along([[300,300],[590,300]],ease(k1));keyIcon(q[0],q[1],46,GOLD)}
  if(k2>0&&k2<1){const q=along([[980,456],[690,456]],ease(k2));keyIcon(q[0],q[1],46,TEAL)}
  // 利用者のスマホ
  const ok=op>.5;eoPhone(130,520,a0,ok?1:0);if(ok)eoWaves(130,520,t,TEAL,1);
  if(u>3.6&&!ok){const b=seg(u,3.6,4.2)*(1-seg(u,9,9.6));rr(190,452,270,112,16,{fill:'rgba(8,16,30,.96)',stroke:RED,lw:3,a:b});txt('設定したのに',325,490,32,INK,{w:900,a:b});txt('使えない',325,534,32,RED,{w:900,a:b});eoCross(130,508,22,RED,b)}
  pill('どちらの状態が足りないか、すぐ切り分ける',640,640,GOLD,{a:seg(u,5.4,6)*(1-seg(u,8.8,9.4)),size:28});
  eoNote('図は説明用のイメージ')},'cool');
cap(.5,5,'eSIM のプロファイルは有効。それでも利用者には「使えない」と見える。');cap(5.2,10.5,'回線の台帳が未開通のあいだは、つながらない。どちらが足りないかを、先に切り分けたい。');
ev(2.9,'click');ev(3.8,'no');ev(5.4,'tick');ev(8.6,'ok');ev(9.2,'whoosh');

// 3 2 つのリール：別々に回って止まり、組ごとに札が出る
scene(14,'2 つの状態は別々に動き、組ごとに結果が決まる',TAGE,(u,d,t)=>{bgPlant(t);const a0=out(seg(u,.3,1));
  const PROF=['ダウンロード済み','有効','無効','削除'],LINE=['未開通','開通','中断','解約'];
  const pl=eoPos(u,[[1,2.4,0,5],[8.6,9.8,5,11]]),pr=eoPos(u,[[3.4,4.8,0,5],[6,7.2,5,11]]);
  txt('プロファイルの状態',340,196,32,GOLD,{w:900,a:a0});txt('eSIM の管理サーバー側で更新',340,230,26,DIM,{w:700,a:a0});
  txt('回線の状態',940,196,32,TEAL,{w:900,a:a0});txt('回線管理の台帳側で更新',940,230,26,DIM,{w:700,a:a0});
  eoReel(140,262,400,150,PROF,pl,GOLD,a0);eoReel(740,262,400,150,LINE,pr,TEAL,a0);txt('×',640,337,64,DIM,{w:900,a:a0});
  const V=[[2.5,3.4,'つながらない','請求なし',GOLD,0],[4.9,6,'つながる','請求が走る',GREEN,0],[7.3,8.5,'あってはならない組','突合で見つけて直す',RED,1],[9.9,14,'終わりの状態','記録は保持する',BLUE,0]];
  let cur=null,al=0;V.forEach(v=>{const w=v[1]>=14?seg(u,v[0],v[0]+.4):win(u,v[0],v[1],.3);if(w>al){al=w;cur=v}});
  rr(290,452,700,130,18,{fill:'rgba(8,16,30,.96)',stroke:cur?cur[4]:DIM,lw:cur&&cur[5]?5:3,a:a0,glow:cur?cur[4]:null,blur:22});
  if(cur){const sh=cur[5]?Math.sin(u*40)*3*al:0;txt(cur[2],640+sh,498,eoFit(cur[2],640,50),cur[4],{w:900,a:al});txt(cur[3],640+sh,550,32,INK,{w:700,a:al})}
  else txt('…',640,517,44,DIM,{w:900,a:a0});
  pill('あってはならない組は、先に決めておく',640,650,GOLD,{a:seg(u,11.4,12),size:28});
  eoNote('組み合わせは、この講座の整理から抜粋した例')},'road');
cap(.5,5.2,'2 つの状態は、別々の場所で更新される。片方が先に動く瞬間もある。');cap(5.4,9.4,'組み合わせで、つながるか、請求が走るかが決まる。');cap(9.6,13.6,'あってはならない組は先に決め、突合で見つけて直す。');
ev(2.4,'tick');ev(4.8,'tick');ev(5,'ok');ev(7.2,'tick');ev(7.4,'alarm');ev(9.8,'thud');

// 4 3 方式：起点が違う
scene(11,'3 つの方式は、操作の起点が違う',TAGE,(u,d,t)=>{bgPlant(t);
  const Y=[262,382,502],COL=[GOLD,TEAL,GREEN],NM=['機器向け','利用者向け','IoT 向け'],ID=['SGP.02','SGP.22','SGP.31／32'],S0=[1,3,5],DX=1150;
  Y.forEach((y,i)=>{const a=out(seg(u,.3+i*.3,.9+i*.3)),on=u>S0[i]+1.3;
    txt(NM[i],40,y-14,32,COL[i],{al:'left',w:900,a});txt(ID[i],40,y+26,26,DIM,{al:'left',w:700,a});
    const sx=i===1?900:i===0?330:330;line(sx+60,y,DX-50,y,COL[i],6,{a:a*.28});line(sx+60,y,DX-50,y,COL[i],2,{a:a*.8,dash:[10,8]});
    eoDev(DX,y+8,58,on?1:0,a);if(on)ring(DX,y+8,46+((u-S0[i]-1.3)*50)%30,COL[i],clamp(1-((u-S0[i]-1.3)*50%30)/30),2);
    const lit=u>S0[i]-.2&&u<S0[i]+1.6;
    if(i===0){rr(330,y-34,150,68,12,{fill:'rgba(8,16,30,.96)',stroke:COL[i],lw:lit?5:3,a,glow:lit?COL[i]:null});txt('SM-SR',405,y+1,30,COL[i],{w:900,a});lockIcon(500,y,34,COL[i],a*.9)}
    if(i===1){person(900,y-6,'',COL[i],a)}
    if(i===2){person(360,y-6,'',DIM,a*.4);rr(400,y-34,110,68,12,{fill:'rgba(8,16,30,.96)',stroke:COL[i],lw:lit?5:3,a,glow:lit?COL[i]:null});txt('eIM',455,y+1,30,COL[i],{w:900,a})}
    if(u>S0[i]-.2&&u<S0[i]+1.8)pill('起点',i===1?900:(i===0?405:455),y-62,COL[i],{size:22,a:seg(u,S0[i]-.2,S0[i]+.2)*(1-seg(u,S0[i]+1.4,S0[i]+1.8))});
    const p=seg(u,S0[i],S0[i]+1.3);if(p>0&&p<1){const st=i===1?[[960,y],[DX-50,y]]:[[i===0?480:510,y],[DX-50,y]];packet(st,p,'',COL[i])}});
  // 乗りかえようとして、握られた道が動かない
  const sw=seg(u,6.4,7.2),bk=seg(u,7.2,7.8),gA=Math.min(1,sw*3)*(1-seg(u,8.3,8.8));if(sw>0){const gy=168+42*ease(sw)-26*bk;rr(330,gy,150,68,12,{fill:'rgba(8,16,30,.97)',stroke:RED,lw:3,dash:[8,6],a:gA});txt('別の SM-SR',405,gy+34,22,RED,{w:900,a:gA});if(bk>0)eoCross(405,gy+34,28,RED,bk*gA);}
  if(bk>0)txt('乗りかえが難しい',760,212,30,RED,{w:900,a:seg(u,7.4,8)});
  // 手順書は方式ごとに分ける
  const sp=ease(seg(u,8.6,9.6));[0,1,2].forEach(i=>{const px=640+(i-1)*sp*220,py=588-(1-sp)*0;if(sp>0){rr(px-80,py-30,160,60,8,{fill:'rgba(8,16,30,.96)',stroke:COL[i],lw:3,a:sp});line(px-80,py-30,px-80,py+30,COL[i],8,{a:sp});txt('手順書',px+6,py+1,26,COL[i],{w:900,a:sp});}});
  pill('混ぜて使うなら、方式ごとに手順書を分ける',640,668,GREEN,{a:seg(u,9.4,10),size:26});eoNote('図は説明用のイメージ')},'cool');
cap(.5,5.4,'機器向けはサーバーが主導し、SM-SR が機器への道を握る。利用者向けは、端末で操作する。');cap(5.6,8.6,'IoT 向けは、遠隔の管理役（eIM）が、利用者の代わりに操作する。');cap(8.8,10.8,'起点で、台帳の更新の契機と連絡先が変わる。');
ev(1.2,'tick');ev(3.2,'tick');ev(5.2,'tick');ev(7.3,'thud');ev(9,'ok');

// 5 切替の安全網：指示は接続用の道を通り、失敗したらその道で戻る
scene(14,'切替には、戻れる安全網が要る',TAGE,(u,d,t)=>{bgPlant(t);const a0=out(seg(u,.3,1));
  const hopTo=seg(u,4,4.9),hopBack=seg(u,8.4,9.3);
  const pos=hopBack>0?eoHop(1-hopBack):hopTo>0?eoHop(hopTo):eoHop(0),atA=pos[1]<(EO_A+EO_B)/2;
  const snap=seg(u,5.4,5.9);
  eoSrv(a0);
  line(280,EO_A,1000,EO_A,'rgba(147,160,181,.25)',2,{a:a0});line(280,EO_B,1000,EO_B,'rgba(147,160,181,.25)',2,{a:a0});
  eoPlanks(290,EO_A,12,GOLD,a0*(atA?1:.55),{glow:atA});eoPlanks(290,EO_B,12,TEAL,a0*(atA?.35:1),{glow:!atA&&snap<.5,snap:{i:6,k:snap}});
  txt('接続用（ブートストラップ）',640,200,30,GOLD,{w:900,a:a0});txt('新しいプロファイル',640,522,30,TEAL,{w:900,a:a0});
  eoDev(pos[0],pos[1],72,1,a0);
  // 鶏と卵
  const eg=seg(u,1.1,1.7)*(1-seg(u,3.4,3.9));txt('指示を届ける道が、まず要る',640,356,38,GOLD,{w:900,a:eg,glow:GOLD});
  const p1=seg(u,2,3.6);if(p1>0&&p1<1)packet([[280,EO_A],[1010,EO_A]],p1,'切替の指示',GOLD,{size:24});
  const bad=seg(u,5.4,6.2)*(1-seg(u,8.4,8.9));if(bad>0){eoCross(640,EO_B,26,RED,bad);txt('つながらない',640,386,40,RED,{w:900,a:bad,glow:RED})}
  const p2=seg(u,6.6,8.2);if(p2>0&&p2<1)packet([[280,EO_A],[1010,EO_A]],p2,'元へ戻す指示',GREEN,{size:24});
  if(hopBack>=1)txt('元へ戻れた',640,356,40,GREEN,{w:900,a:seg(u,9.2,9.8)*(1-seg(u,9.9,10.4)),glow:GREEN});
  // 接続用の道に、回線の状態と課金の扱いも載っている
  const lm=seg(u,10,10.6);if(lm>0){eoLampTag(450,300,'回線の状態',GREEN,1,lm);eoLampTag(740,300,'課金の扱い',GREEN,1,lm);txt('どちらも、設計に含める',640,392,32,GOLD,{w:900,a:seg(u,11,11.6)})}
  eoSteps(u<4?0:u<5.4?1:u<6.6?2:3,[GOLD,GREEN,RED,GREEN],seg(u,.8,1.4));eoNote('図は説明用のイメージ')},'tense');
cap(.5,4,'切替の指示を届ける回線が、まず要る。そこで、最初から入っている接続用のプロファイルを使う。');cap(4.2,9.8,'新しいプロファイルでつながらなければ、元へ戻す。戻す手順を、用意しておく。');cap(10,13.6,'接続用の側の、回線の状態と課金の扱いも、設計に含める。');
ev(2,'whoosh');ev(4.2,'click');ev(5.6,'no');ev(6.8,'whoosh');ev(8.8,'ok');ev(10.2,'tick');

// 6 見せ場：接続用の道を消すと、戻す指示の通り道がなくなる
scene(14,'つまずき：指示を届ける道を、消してしまう',TAGE,(u,d,t)=>{bgPlant(t);const a0=out(seg(u,.3,1));
  const fall=i=>{const k=u-(1.9+i*.1);if(k<0)return{dy:0,rot:0,al:1};return{dy:520*k*k,rot:k*(i%2?1.3:-1.1),al:1-seg(k,.5,1)}};
  const back=u>=9.8,aA=back?seg(u,9.8,10.6):1;
  const snap=seg(u,3.8,4.3);
  eoSrv(a0);line(280,EO_A,1000,EO_A,'rgba(147,160,181,.25)',2,{a:a0});line(280,EO_B,1000,EO_B,'rgba(147,160,181,.25)',2,{a:a0});
  eoPlanks(290,EO_A,12,GOLD,a0*aA,{f:back?null:fall,glow:!back&&u<1.9});eoPlanks(290,EO_B,12,TEAL,a0,{glow:snap<.5,snap:{i:6,k:snap}});
  const gone=u>2.8&&u<9.8;txt('接続用',640,200,30,GOLD,{w:900,a:a0*(back?aA:1-seg(u,2.2,2.8))});txt('新しいプロファイル',640,522,30,TEAL,{w:900,a:a0});
  // 機器は新プロファイル側にいる。つながらなくなると揺れる
  const shk=seg(u,3.9,4.2)*(1-seg(u,7.4,8))*Math.sin(u*40)*4;eoDev(1075+shk,EO_B,72,snap>.5?0:1,a0);
  // 灯
  if(!gone){const lm=back?aA:1-seg(u,1.7,2.2),bad=back?seg(u,10.8,11.2):0;eoLampTag(450,300,bad>.5?'使えない状態':'回線の状態',bad>.5?RED:GREEN,1,a0*lm);eoLampTag(790,300,'課金の扱い',GREEN,1,a0*lm)}
  // 消す
  const rm=seg(u,1.2,1.8)*(1-seg(u,3,3.4));if(rm>0){txt('切替のあとで、消す',640,336,38,RED,{w:900,a:rm,glow:RED})}
  // つながらない
  const bad=seg(u,3.9,4.5);if(bad>0){eoCross(640,EO_B,26,RED,bad*(1-seg(u,9.4,9.8)));if(u<9.6)txt('つながらない',640,386,38,RED,{w:900,a:bad*(1-seg(u,6.4,6.8)),glow:RED})}
  // 戻す指示が、道のないところで落ちる
  const p=seg(u,4.9,6.4);if(p>0&&p<1){let px=280+Math.min(p*1.6,1)*150,py=EO_A;const fk=Math.max(0,p-.6)/.4;py+=700*fk*fk*.6;circ(px,py,10,GREEN,{glow:GREEN,blur:22,a:1-fk*.6});pill('元へ戻す指示',px,py-34,GREEN,{size:22,a:1-fk*.6})}
  if(u>5.8&&u<9.4)txt('戻す手段がない',640,356,42,RED,{w:900,a:seg(u,5.8,6.4)*(1-seg(u,8.8,9.4)),glow:RED});
  // 現地に人を出す
  const wk=seg(u,7.4,9.4);if(wk>0&&wk<1){txt('現地に人を出すことになる',640,568,34,RED,{w:900,a:Math.min(seg(u,7.4,7.9),1-seg(u,9,9.4))});const pxw=140+wk*880;person(pxw,652,'',INK,Math.min(seg(u,7.4,7.9),1-seg(u,9.1,9.4)));line(60,676,1220,676,DIM,2,{a:.3,dash:[3,9]})}
  // 板が戻ったあとも、使えない状態なら届かない
  if(back){const br=seg(u,10.8,11.3);if(br>0){rr(690,EO_A-60,22,120,6,{fill:RED,a:br,glow:RED});txt('使えない状態にしても、指示は届かない',640,356,34,RED,{w:900,a:seg(u,11.4,12),glow:RED})}
    const q=seg(u,11.3,12.4);if(q>0&&q<1){const go=q<.6?q/.6:1,px=q<.6?280+(670-280)*ease(go):670-(q-.6)/.4*220;circ(px,EO_A,10,GREEN,{glow:GREEN,blur:22,a:1-seg(q,.8,1)});pill('戻す指示',px,EO_A-34,GREEN,{size:22,a:1-seg(q,.8,1)})}}
  pill('接続用を残す期間と、戻す手順を、先に書く',640,668,GOLD,{a:seg(u,12.4,13),size:26});eoNote('図は説明用のイメージ')},'tense');
cap(.5,4.6,'つまずきやすい点。切替のあとで、接続用のプロファイルを消してしまう設計は危険だ。');cap(4.8,9.6,'新しいプロファイルでつながらないとき、戻す手段がない。現地に人を出すことになる。');cap(9.8,13.8,'消さなくても、使えない状態にすれば、指示は届かない。');
ev(1.9,'drop');ev(2.4,'drop');ev(3.9,'no');ev(5.9,'buzz');ev(7.5,'alarm');ev(10.9,'no');ev(12.5,'ok');

// 7 CMP：一度に大量の操作は、網の書きこみで上限になる
scene(12,'回線管理基盤（CMP）の API の要点',TAGE,(u,d,t)=>{bgPlant(t);const a0=out(seg(u,.3,1));
  const valve=ease(seg(u,5,5.8)),lvl=u<1.2?.12:u<4.6?.12+.84*ease(seg(u,1.2,4.6)):.96-.42*ease(seg(u,5.4,8))+(u>8?Math.sin(u*2)*.01:0);
  // 大量の回線
  for(let r=0;r<3;r++)for(let c=0;c<4;c++){const k=r*4+c;chip(86+c*52,360+r*52,34,{a:a0,on:u>1&&(k<12)?1:0,glow:false})}
  txt('大量の回線',160,310,32,GOLD,{w:900,a:a0});
  // 入口の管と弁
  const th=30-valve*20;rr(250,300-th/2+20,200,th,th/2,{fill:'rgba(217,184,74,.14)',stroke:GOLD,lw:2,a:a0});
  if(u>1.2)for(let k=0;k<16;k++){const q=((u*(.55-valve*.3))+k/16)%1;if(valve>.6&&k%3)continue;circ(256+q*190,320+(rnd(k)-.5)*(th-8),5,GOLD,{a:a0*seg(u,1.2,1.8)*(valve>.2&&k%2?.3:1)})}
  const wh=u*3*(1-valve*.9)*(valve>0?1:0);if(valve>0){circ(350,262,28,'rgba(8,16,30,.96)',{});circ(350,262,28,GOLD,{stroke:1,lw:3,glow:GOLD});for(let i=0;i<4;i++){const an=wh+i*Math.PI/2;line(350,262,350+Math.cos(an)*24,262+Math.sin(an)*24,GOLD,3)}line(350,290,350,305,GOLD,4)}
  // タンク（CMP）
  const TY=240,TH=290;rr(450,TY,280,TH,14,{fill:'rgba(8,16,30,.96)',stroke:lvl>.9?RED:TEAL,lw:4,a:a0,glow:lvl>.9?RED:TEAL,blur:16});
  x.save();x.beginPath();x.roundRect(454,TY+4,272,TH-8,11);x.clip();const wy=TY+TH-4-(TH-8)*lvl;x.fillStyle=lvl>.9?'rgba(240,117,106,.5)':'rgba(92,195,199,.4)';x.fillRect(454,wy,272,TH);line(454,wy,726,wy,lvl>.9?RED:TEAL,3);x.restore();
  txt('CMP',590,TY+34,34,INK,{w:900,a:a0});
  // 出口の管：網の書きこみ（幅は一定）
  rr(730,468,240,28,14,{fill:'rgba(92,195,199,.1)',stroke:TEAL,lw:2,a:a0});for(let k=0;k<5;k++){const q=((u*.5)+k/5)%1;circ(740+q*220,482,5,TEAL,{a:a0})}
  line(850,430,850,456,RED,4,{a:a0});line(850,508,850,534,RED,4,{a:a0});const lb=seg(u,3.6,4.2);txt('網の書きこみの上限',850,404,26,RED,{w:900,a:lb});
  rr(980,410,250,150,16,{fill:'rgba(8,16,30,.96)',stroke:GREEN,lw:3,a:a0,glow:GREEN,blur:12});txt('網',1105,470,44,GREEN,{w:900,a:a0});txt('プロビジョニング',1105,520,26,DIM,{w:700,a:a0});
  const vp=seg(u,5.2,5.8);if(vp>0)pill('流量を制限する',350,196,GOLD,{size:26,a:vp});
  // 完了通知が戻る
  if(u>6.6){for(let k=0;k<3;k++){const q=seg(u,6.8+k*.5,8.4+k*.5);if(q>0&&q<1){const pt=along([[1090,566],[1090,616],[160,616],[160,500]],ease(q));rr(pt[0]-20,pt[1]-14,40,28,5,{fill:'#1c2431',stroke:TEAL,lw:2.5,glow:TEAL});x.save();x.strokeStyle=TEAL;x.lineWidth=2;x.beginPath();x.moveTo(pt[0]-20,pt[1]-14);x.lineTo(pt[0],pt[1]+2);x.lineTo(pt[0]+20,pt[1]-14);x.stroke();x.restore()}}
    pill('非同期の完了通知',620,574,TEAL,{size:26,a:seg(u,6.8,7.4)*(1-seg(u,9,9.4))})}
  // ずれを検出
  const dt=seg(u,9.6,10.2);if(dt>0){const bl=Math.sin(u*10)>0?1:.5;rr(760,590,150,54,10,{fill:'rgba(8,16,30,.96)',stroke:GOLD,lw:3,a:dt});txt('台帳',835,617,28,GOLD,{w:900,a:dt});txt('≠',935,617,44,RED,{w:900,a:dt*bl});rr(960,590,150,54,10,{fill:'rgba(8,16,30,.96)',stroke:GREEN,lw:3,a:dt});txt('網',1035,617,28,GREEN,{w:900,a:dt});pill('状態のずれを検出する',470,636,RED,{size:26,a:dt})}
  eoNote('量や速さは説明用のイメージ')},'road');
cap(.5,5.2,'顧客が大量の回線を一度に操作すると、網の書きこみ性能が上限になる。');cap(5.4,11.5,'設計の要点は 3 つ。流量を制限する。非同期の完了通知を返す。状態のずれを検出する。');
ev(1.4,'tick');ev(4.2,'alarm');ev(5.4,'ok');ev(7,'tick');ev(7.7,'tick');ev(9.7,'no');

// 8 国をまたぐ機器と、製造ラインの試験
scene(13,'国をまたぐ機器と、製造ラインの試験',TAGE,(u,d,t)=>{bgPlant(t);const a0=out(seg(u,.3,1)),dim=1-.7*seg(u,6.8,7.4),u2=u-7;
  // 上段：国をまたぐ
  x.save();x.globalAlpha*=a0*dim;
  txt('国をまたぐ機器',60,196,32,GOLD,{al:'left',w:900});
  line(640,215,640,370,GOLD,3,{dash:[6,8],a:.6});
  tower(170,330,110,'',{col:RED});txt('元の網',170,362,26,RED,{w:900});tower(1110,330,110,'',{col:GREEN,on:seg(u,4,4.6)});txt('現地の網',1110,362,26,GREEN,{w:900});
  const mv=ease(seg(u,1.2,3.6)),dx=330+mv*570,snap=seg(u,3.6,4),DY=285;
  if(snap<=0)line(205,DY,dx-35,DY,RED,Math.max(2,9-mv*8),{dash:[10,6],glow:RED,a:seg(u,.8,1.4)});
  else if(snap<1){line(205,DY,205+90*(1-snap),DY,RED,3,{a:1-snap});line(dx-35,DY,dx-35-50*snap,DY+70*snap,RED,3,{a:1-snap})}
  if(u>1&&u<4.4)txt('恒久的なローミングの制約',430,240,26,RED,{w:900,a:seg(u,1,1.6)*(1-seg(u,3.8,4.4))});
  eoDev(dx,DY,64,1,1);
  const lk=seg(u,4,4.8);if(lk>0)path([[dx+35,DY],[1070,DY]],lk,GREEN,5,{glow:GREEN});
  [['番号',700],['出口',830],['請求の主体',970]].forEach((g,i)=>{const f=seg(u,4.6+i*.4,5.1+i*.4);pill(g[0],g[1],352,f>.5?GREEN:RED,{size:26,a:seg(u,4.2,4.8)})});
  txt('変わる',835,402,30,GOLD,{w:900,a:seg(u,5.8,6.4)});
  x.restore();
  // 下段：製造ラインの試験
  x.save();x.globalAlpha*=a0*(.25+.75*seg(u,6.8,7.4));
  txt('製造ラインの試験',60,448,32,TEAL,{al:'left',w:900});
  const by=610;line(60,by,1220,by,'rgba(147,160,181,.5)',3);for(let k=0;k<30;k++){const bx=((k*40+u*50)%1160)+60;line(bx,by+10,bx+14,by+10,'rgba(147,160,181,.3)',3)}
  rr(330,484,280,110,12,{fill:'rgba(92,195,199,.08)',stroke:TEAL,lw:3,dash:[8,6]});txt('試験中',470,462,32,TEAL,{w:900});
  line(800,470,800,620,GOLD,3,{dash:[6,8]});txt('進む契機',800,448,28,GOLD,{w:900});
  const dv=u2<1.2?80+ease(seg(u2,0,1.2))*(450-80):u2<4.2?450:u2<5.4?450+ease(seg(u2,4.2,5.4))*(980-450):980,mOn=u2>5.1,DYB=by-50;
  circ(1050,530,56,'rgba(8,16,30,.96)',{});circ(1050,530,56,mOn?GOLD:DIM,{stroke:1,lw:4,glow:mOn?GOLD:null,blur:14});for(let i=0;i<12;i++){const q=i/12*Math.PI*2;line(1050+Math.cos(q)*44,530+Math.sin(q)*44,1050+Math.cos(q)*52,530+Math.sin(q)*52,mOn?GOLD:DIM,2)}
  const ang=-1.2+(mOn?(u2-5.1)*4:0);line(1050,530,1050+Math.cos(ang)*38,530+Math.sin(ang)*38,mOn?GOLD2:DIM,5);circ(1050,530,6,mOn?GOLD2:DIM,{});txt('課金の開始',1050,646,26,mOn?GOLD:DIM,{w:900});
  if(mOn)for(let i=0;i<3;i++){const p=((u2*.7)+i/3)%1;circ(1050+(i-1)*22,462-p*40,7,GOLD,{a:1-p,glow:GOLD,blur:10})}
  eoDev(dv,DYB,56,1,1);
  if(u2>1.2&&u2<4.5){for(let k=0;k<7;k++){const q=((u2*.8)+k/7)%1,px=dv+30+q*(790-dv-30),py=DYB+(rnd(k)-.5)*22;circ(px,py,5,TEAL,{a:(1-seg(q,.7,1))*.9,glow:TEAL,blur:8})}}
  x.restore();
  if(u>7.6&&u2<5.2)txt('試験の通信は、ここまで',800,666,26,TEAL,{w:900,a:seg(u,7.6,8.2)*(1-seg(u2,4.8,5.2))});
  eoNote('図は説明用のイメージ')},'warm');
cap(.5,3.8,'国をまたぐ機器は、恒久的なローミングの制約から、現地のプロファイルへ切りかえる。');cap(4,6.6,'番号、出口、請求の主体が変わる。商務と請求の切り替えも、同じ手順に入れる。');cap(7.2,12.6,'製造ラインの試験の通信は、課金の開始と切り分ける。進む契機を、決めておく。');
ev(1.4,'whoosh');ev(3.7,'thud');ev(4.8,'ok');ev(5,'tick');ev(5.4,'tick');ev(5.8,'tick');ev(8.4,'tick');ev(12.1,'ok');

// 9 3 つの台帳を鎖でつなぎ、突合で、ずれを見つけて直す
scene(13,'台帳は 3 つ。突合で、そろえる',TAGE,(u,d,t)=>{bgPlant(t);const a0=out(seg(u,.3,1));
  const X=[230,640,1050],COLS=[BLUE,GOLD,TEAL],NM=['チップ','プロファイル','回線（契約）'];
  X.forEach((px,i)=>{const a=out(seg(u,.4+i*.4,1+i*.4));
    if(i===0)chip(px,300,76,{a});if(i===1){rr(px-46,262,92,76,10,{fill:'#10202c',stroke:GOLD,lw:3,a,glow:GOLD,blur:12});chip(px,298,36,{a:a*.9})}
    if(i===2){rr(px-36,258,72,86,8,{fill:'#10202c',stroke:TEAL,lw:3,a,glow:TEAL,blur:12});for(let k=0;k<4;k++)line(px-20,276+k*16,px+20,276+k*16,TEAL,3,{a:a*.8})}
    txt(NM[i],px,372,32,COLS[i],{w:900,a});if(i<2)txt(i?'ICCID・IMSI':'EID',px,214,28,DIM,{w:900,a});
    line(px,386,px,442,DIM,2,{a:a*.5,dash:[3,7]});
    const bk=i===1?(u>8.6?'#1d3a2a':'#10202c'):'#10202c';rr(px-90,442,180,88,12,{fill:bk,stroke:COLS[i],lw:3,a,glow:null});txt('台帳',px,470,26,COLS[i],{w:900,a});
    const tg=i===1?(u<9.2?'有効':'削除'):i===2?'解約':'';if(tg)txt(tg,px,508,30,i===2?INK:(u<5?INK:u<9.2?RED:GREEN),{w:900,a})});
  // 鎖（EID → プロファイル → 回線）
  const fixed=seg(u,9.2,9.8),bad=seg(u,5,5.6)*(1-fixed);
  [[300,570,'有効なプロファイル'],[710,980,'開通した回線']].forEach((l,i)=>{const dr=seg(u,1.8+i*.5,2.6+i*.5),r=i===1?bad:0,col=r>.5?RED:(i===1&&u>9.8?GREEN:GOLD);line(l[0],300,l[0]+(l[1]-l[0])*dr,300,col,5,{glow:col});
    for(let k=0;k<4;k++){if(dr>(k+.5)/4)circ(l[0]+(l[1]-l[0])*(k+.5)/4,300,12,col,{stroke:1,lw:4,a:1})}
    txt(l[2],(l[0]+l[1])/2,262,26,r>.5?RED:DIM,{w:900,a:seg(u,2.6,3.2)})});
  // 突合の走査線
  const sw=seg(u,3.2,6.2);if(sw>0&&sw<1){const sx=150+sw*980;line(sx,236,sx,556,TEAL,3,{glow:TEAL,a:.9});pill('突合',sx,222,TEAL,{size:22})}
  if(u>3.9)check(435,340,24,GREEN,seg(u,3.9,4.3));if((u>4.9&&u<5)||u>=9.8)check(845,340,24,GREEN,u>=9.8?seg(u,9.8,10.2):1);
  if(bad>0){eoCross(845,300,16,RED,bad);txt('状態のずれ',845,336,32,RED,{w:900,a:bad,glow:RED})}
  // 正の印は、先に決めた側（図では回線の台帳）に押される
  const sp=seg(u,6.8,7.4);if(sp>0){const sc=1+(1-out(sp))*1.2;x.save();x.translate(1120,452);x.scale(sc,sc);circ(0,0,34,'rgba(8,16,30,.96)',{});circ(0,0,34,GOLD,{stroke:1,lw:5,glow:GOLD});txt('正',0,2,38,GOLD,{w:900});x.restore()}
  if(u>=7.8&&u<9.9){const g=seg(u,7.8,9.1);arrow(958,500,958-(224*ease(g)),500,GOLD,{lw:5,glow:1,h:14})}
  // 直した記録を残す
  const lg=seg(u,10.2,10.8);if(lg>0){rr(300,590,680,56,12,{fill:'rgba(8,16,30,.96)',stroke:GREEN,lw:3,a:lg,glow:GREEN,blur:12});txt('直した記録',380,618,28,GREEN,{al:'left',w:900,a:lg});line(520,618,520+(seg(u,10.8,12)*420),618,GREEN,4,{a:lg})}
  eoNote('正の側は台帳ごとに先に決める。図は例')},'cool');
cap(.5,5.4,'1 つの機器は、チップ、プロファイル、回線の 3 層で、別々の台帳に載る。');cap(5.6,9.4,'突合は、3 つを結んで確かめる。ずれたら、まず、どちらが正かを決める。');cap(9.6,12.6,'正の側は、台帳ごとに先に決めておく。直したら、その記録を残す。');
ev(3.9,'ok');ev(5,'no');ev(7,'big');ev(9.2,'ok');ev(10.4,'tick');

// 10 しめ
scene(14,'',TAGE,(u,d,t)=>{endcard(u,t,'2 つの状態を、組で見る。','eSIM と回線管理の運用：あってはならない組を決め、戻れる切替にする')},'bright');
cap(.8,6.5,'状態の組を決め、戻る道を残し、ずれたら正を決める。運用はそこで決まる。');ev(2,'big');
