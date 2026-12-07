const TAGS=['SIGNALING STORM',RED];
function ssDev(px,py,s,col,a=1){rr(px-s*.5,py-s*.35,s,s*.7,s*.1,{fill:'rgba(8,16,30,.95)',stroke:col,lw:2.5,a});line(px,py-s*.35,px,py-s*.52,col,2.5,{a});circ(px,py-s*.55,s*.05,col,{a});circ(px,py,s*.12,col,{a:a*.8})}
function ssGauge(px,py,w,lv,col,a=1,lim=1){rr(px,py,w,30,8,{fill:'#253044',a});if(lv>0)rr(px,py,Math.max(14,w*Math.min(1,lv)),30,8,{fill:col,a,glow:lv>.85?col:null,blur:16});rr(px,py,w,30,8,{stroke:DIM,lw:2,a});if(lim)line(px+w,py-10,px+w,py+40,RED,3,{a})}
function ssHist(px,py,w,h,bins,vals,col,a=1,max=60){const bw=w/bins;line(px,py,px+w,py,DIM,2,{a});for(let i=0;i<bins;i++){const v=vals[i]||0;if(v>0)rr(px+i*bw+2,py-h*v/max,bw-4,h*v/max,2,{fill:col,a:a*.9})}}
function ssN(xx,yy,w,s,c,a){rr(xx-w/2,yy-30,w,60,10,{fill:'rgba(8,16,30,.95)',stroke:c,lw:2.5,a});txt(s,xx,yy,18,INK,{w:900,a})}
function ssNote(a=1){txt('グラフ・ゲージは説明用のイメージ',1244,700,14,DIM,{al:'right',w:700,a})}

scene(6,'',TAGS,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);for(let k=0;k<30;k++){const q=((t*.5)+rnd(k)*3)%1,gx=140+k*34+rnd(k+4)*10,sy=420+rnd(k+9)*40;const st=seg(u,1.4,3);ssDev(gx,sy+q*0,16,RED,a*st*.8)}
  const lv=seg(u,1.5,5);rr(140,520,1000,30,8,{fill:'#253044',a});rr(140,520,1000*lv,30,8,{fill:RED,a,glow:RED});title('制御信号の嵐','いっせいに戻る端末を、段で受ける',a,{y:190,size:84})},'tense');
cap(1,5.6,'たくさんの端末が、同じ瞬間に網へ戻ってくる。そのとき網の中で起きることと、受け止める設計の話だ。');ev(.6,'ding');ev(3,'alarm');

scene(13,'ユーザー面と制御面は、別の容量',TAGS,(u,d,t)=>{bgPlant(t);
  txt('端末・クルマ',915,92,16,DIM,{w:700,a:seg(u,.3,.9)});[720,850,980,1110].forEach((px,i)=>ssDev(px,140,46,TEAL,seg(u,.3+i*.2,.9+i*.2)));
  const L=['接続','切断','位置更新'];if(u>2){for(let k=0;k<4;k++)for(let j=0;j<2;j++){const q=((u*.55)+j*.5+k*.13)%1;if(q<.97){const yy=175+q*72;circ([720,850,980,1110][k],yy,6,GOLD,{glow:GOLD,a:.9});if(j===0&&k===1)pill(L[Math.floor(u*.55+k)%3],[720,850,980,1110][k]+62,yy,GOLD,{size:13})}}}
  const a=out(seg(u,.5,1.2));card(60,250,540,290,TEAL,a,0);txt('ユーザー面',90,290,28,TEAL,{al:'left',w:900,a});txt('流量と同時セッション数で測る',90,326,17,INK,{al:'left',w:700,a});ssGauge(90,370,480,.3+.02*Math.sin(t*2),TEAL,a,0);txt('データの量は小さい。余裕がある',90,440,18,GREEN,{al:'left',w:900,a:seg(u,2,2.6)});
  const b=out(seg(u,1,1.7));card(640,250,580,290,RED,b,0);txt('制御面',670,290,28,RED,{al:'left',w:900,a:b});txt('単位時間あたりに処理できる手続きの数で測る',670,326,17,INK,{al:'left',w:700,a:b});ssGauge(670,370,520,seg(u,2.5,8.5),RED,b,1);txt('手続きの上限',1190,424,14,RED,{al:'right',w:700,a:b});txt('先に、限界へ達する',670,440,18,RED,{al:'left',w:900,a:seg(u,8.6,9.2)});
  pill('接続・切断・位置更新をくり返す端末は、データが小さくても制御面を食う',640,610,GOLD,{a:seg(u,5,5.6),size:19});ssNote(1)},'tense');
cap(.5,6.4,'データの量は、ユーザー面で測る。手続きの数は、制御面で測る。この2つは、別々の容量だ。');cap(6.7,12.5,'IoT端末やクルマは、データが小さくても、接続や切断や位置更新をくり返す。制御面だけが先に限界へ達する。');ev(2.5,'tick');ev(8.6,'alarm');

scene(12,'嵐は、端末の動きがそろうときに起きる',TAGS,(u,d,t)=>{bgPlant(t);
  const px=100,py=380,W=1080,N=54,tr=28,cur=seg(u,1,6.5)*N;axes(px,py,W,230,'時間','手続きの数',seg(u,.3,.9));
  line(px,py-110,px+W,py-110,RED,2,{dash:[10,8],a:seg(u,.8,1.4)});txt('処理できる数の上限',px+W,py-128,15,RED,{al:'right',w:700,a:seg(u,.8,1.4)});
  const bw=W/N;for(let i=0;i<Math.min(N,cur);i++){let h=20+rnd(i*3+1)*38;if(i>=tr&&i<tr+7)h=[200,225,190,150,110,85,65][i-tr];const over=h>110;rr(px+i*bw+2,py-h,bw-4,h,2,{fill:over?RED:TEAL,a:.9})}
  if(cur>tr){line(px+tr*bw,py+8,px+tr*bw,py-250,GOLD,2,{dash:[4,6],a:1});txt('きっかけ',px+tr*bw,py-262,16,GOLD,{w:900})}
  const T=[['復旧のあと','端末が、いっせいに再登録する'],['定時処理','毎時 0 分のような処理が、同期する'],['生存確認','アプリの生存確認が、重なる'],['ページング','呼び出しが、集中する'],['ローミング先の切りかえ','網が切りかわり、端末が移ってくる']];
  T.forEach((c,i)=>{const a=out(seg(u,6.4+i*.6,7+i*.6)),qx=40+i*244;card(qx,430,228,120,GOLD,a,0);txt(c[0],qx+114,462,i===4?17:20,GOLD,{w:900,a});const L2=c[1].length>14?[c[1].slice(0,c[1].indexOf('、')+1),c[1].slice(c[1].indexOf('、')+1)]:[c[1],''];txt(L2[0],qx+114,500,14,INK,{w:700,a});txt(L2[1],qx+114,522,14,INK,{w:700,a})});
  pill('どれも、特定の時刻やきっかけに、端末の動きがそろう',640,610,RED,{a:seg(u,10,10.6),size:20});ssNote(1)},'tense');
cap(.5,6,'ふだんの手続きは、ばらばらに来る。ところが、あるきっかけで動きがそろうと、上限を超える山ができる。');cap(6.3,11.5,'復旧のあとの再登録。定時処理。生存確認。ページング。ローミング先の切りかえ。どれも、動きがそろう点が共通だ。');ev(4.2,'alarm');for(let i=0;i<5;i++)ev(6.4+i*.6,'tick');

scene(13,'過負荷は、自己増殖する',TAGS,(u,d,t)=>{bgPlant(t);
  const Nn=[[330,200,'処理が遅れる'],[950,200,'応答が遅くなる'],[950,430,'タイムアウト'],[330,430,'同じ要求を再送']];const sub=['','','端末や隣の装置が','新しい負荷になる'];
  Nn.forEach((n,i)=>{const a=seg(u,.4+i*.5,1+i*.5);rr(n[0]-130,n[1]-45,260,90,12,{fill:'rgba(8,16,30,.95)',stroke:i===3?RED:GOLD,lw:3,a,glow:i===3&&u>7?RED:null});txt(n[2],n[0],n[1]-(i===2||i===3?12:0),22,INK,{w:900,a});if(i===2)txt('（端末や隣の装置）',n[0],n[1]+18,14,DIM,{w:700,a});if(i===3)txt('これが、新しい負荷になる',n[0],n[1]+18,14,DIM,{w:700,a})});
  const P=[[330,200],[950,200],[950,430],[330,430],[330,200]];for(let i=0;i<4;i++){const s=P[i],e=P[i+1],dx=Math.sign(e[0]-s[0]),dy=Math.sign(e[1]-s[1]);arrow(s[0]+dx*140+(dy?0:0),s[1]+dy*52,e[0]-dx*140,e[1]-dy*52,DIM,{lw:3,a:seg(u,1.5+i*.4,2+i*.4)})}
  const lap=Math.max(0,(u-2.6)/2.4),k=Math.floor(lap),f=lap-k;if(u>2.6&&u<12){const q=along([[470,200],[810,200],[950,252],[950,378],[810,430],[470,430],[330,378],[330,252],[470,200]],f);circ(q[0],q[1],7+Math.min(k,3)*3,RED,{glow:RED})}
  const lv=Math.min(1,.15+lap*.12);txt('負荷',640,285,16,DIM,{w:700,a:seg(u,2,2.6)});ssGauge(520,300,240,seg(u,2,2.6)*lv,RED,seg(u,2,2.6),0);
  const trig=seg(u,.6,1.2)*(1-seg(u,5.2,5.8));pill('最初のきっかけ',640,370,GOLD,{a:trig,size:16});if(u>5.8)txt('きっかけが終わっても、負荷は下がらない',640,370,17,RED,{w:900,a:seg(u,5.8,6.4)});
  pill('「容量に余裕を持つ」だけでは足りない。増幅を断つしくみを置く',640,590,GOLD,{a:seg(u,9.4,10),size:19});ssNote(seg(u,2,2.6))},'tense');
cap(.5,6.4,'処理が遅れると、応答も遅れる。端末や隣の装置はタイムアウトして、同じ要求を再送する。');cap(6.7,12.5,'再送は新しい負荷になり、応答はさらに遅れる。きっかけが終わっても、この循環は止まらない。');for(let i=0;i<4;i++)ev(.4+i*.5,'tick');ev(7,'alarm');

scene(19,'守りは、段で置く',TAGS,(u,d,t)=>{bgPlant(t);
  const S=[['端末側',['網が拒否とともに返す','待ち時間（バックオフタイマ）','低優先度の表示'],'再試行する端末',['端末が従うことが前提。','従わない実装には効かない']],['無線側',['アクセス規制','4G：アクセスクラス規制と','拡張アクセス規制','5G：統一アクセス制御'],'基地局に入る前の要求',['緊急・優先の通信は','別枠で通す設計が要る']],['コア側（移動管理）',['MME／AMF の過負荷制御','（基地局へ受付の絞りを','指示）'],'コア網に届く手続き',['手続きが届いた後の段。','装置自身が重いと、','指示も遅れる']],['コア側（出口）',['APN／DNN 単位の','輻輳制御'],'特定の出口に集まる要求',['出口ごとに設計が必要。','他の出口の混雑は見えない']],['装置間',['GTP の制御面と','Diameter の過負荷通知'],'隣の装置への要求',['通知を受けた側が、','要求を減らす実装で','あることが前提']]];
  const CX=i=>30+i*248+118,keep=[.8,.62,.45,.32,.2];
  line(30,140,1250,140,DIM,2,{dash:[4,8],a:.5});txt('いっせいの要求',34,112,15,RED,{al:'left',w:900});
  for(let k=0;k<36;k++){const q=((u*.12)+k/36)%1,dx=30+q*1220;let alive=true;for(let j=0;j<5;j++){if(dx>CX(j)&&u>1+j*1.6&&rnd(k*7+j+Math.floor(u*.12+k/36))>keep[j]){alive=false;break}}
    if(alive)circ(dx,140+(rnd(k+3)-.5)*18,4,RED,{glow:RED,blur:8,a:.9})}
  S.forEach((s,i)=>{const a=out(seg(u,1+i*1.6,1.7+i*1.6)),px=30+i*248;card(px,175,236,465,GOLD,a,0);rr(CX(i)-14,126,28,28,6,{fill:'rgba(8,16,30,.95)',stroke:GREEN,lw:3,a});txt('✓',CX(i),141,16,GREEN,{w:900,a});txt(s[0],CX(i),208,s[0].length>6?19:22,GOLD,{w:900,a});s[1].forEach((l,k)=>txt(l,CX(i),248+k*22,14.5,INK,{w:700,a}));
    txt('効く相手',CX(i),370,13,DIM,{w:700,a});txt(s[2],CX(i),394,15,TEAL,{w:900,a});
    const b=seg(u,10+i*1.2,10.7+i*1.2);line(px+16,430,px+220,430,RED,1.5,{a:b,dash:[4,6]});txt('限界',CX(i),452,13,RED,{w:900,a:b});s[3].forEach((l,k)=>txt(l,CX(i),480+k*22,14.5,INK,{w:700,a:b}))});
  pill('どれか 1 つでは足りない。3か所に、段で置く',640,672,GOLD,{a:seg(u,16.4,17),size:19})},'road');
cap(.5,8,'守りは、端末、無線、コアの3か所に分けて置く。端末は待たされ、無線は入口で絞り、コアは過負荷を指示する。');cap(8.3,16,'ただし、どの段にも限界がある。端末が従う前提、緊急の別枠、指示が遅れる恐れ、出口ごとの設計。');cap(16.3,18.5,'だから、どれか1つでは足りない。');for(let i=0;i<5;i++){ev(1+i*1.6,'tick');ev(10+i*1.2,'blip')}

scene(12,'段ごとの設定は、平時に決めておく',TAGS,(u,d,t)=>{bgPlant(t);
  const D=[['端末の担当','端末側の動き',TEAL],['無線の担当','アクセス規制',BLUE],['コアの担当','過負荷制御',GOLD]];const calm=seg(u,6.5,7.5);
  D.forEach((c,i)=>{const a=out(seg(u,.4+i*.5,1+i*.5)),px=60+i*400;card(px,110,360,260,c[2],a,0);txt(c[0],px+180,146,24,c[2],{w:900,a});txt(c[1],px+180,180,17,INK,{w:700,a});
    const cx=px+180,cy=290,ang=(1-calm)*(Math.sin(t*(2.2+i*1.1)+i*2)*1.1)+calm*(-.9+i*.55);circ(cx,cy,56,DIM,{stroke:1,lw:3,a});line(cx,cy,cx+Math.sin(ang)*48,cy-Math.cos(ang)*48,c[2],5,{a,glow:c[2]});circ(cx,cy,6,c[2],{a});
    if(calm>0)txt(['①','②','③'][i],cx+80,cy-60,28,GREEN,{w:900,a:calm})});
  if(u>2.6&&u<6.8)banner('設定が、打ち消し合う',RED,seg(u,2.6,3.2)*(1-seg(u,6,6.8)),430,28);
  txt('平時のうちに、どの段を、どの順で効かせるかを、部門をまたいで決める',640,470,22,GREEN,{w:900,a:seg(u,7.4,8)});
  pill('守りが働くと、利用者からは障害に見える',640,540,RED,{a:seg(u,8.6,9.2),size:19});pill('検知して、案内の窓口と共有する手順も、設計に含める',640,596,GOLD,{a:seg(u,9.6,10.2),size:19})},'cool');
cap(.5,6.5,'各段は、別々の部門が持っていることが多い。嵐の最中に、それぞれが設定を変えると、効果が打ち消し合う。');cap(6.8,11.5,'だから、どの段をどの順で効かせるかを、平時に決めておく。守りが働いたことは、案内の窓口とも共有する。');ev(2.6,'no');ev(7,'ok');ev(8.6,'tick');

scene(14,'拒否は安く、再試行は遅く、ばらけさせる',TAGS,(u,d,t)=>{bgPlant(t);
  const P=[['①　拒否は、安く返す',['拒否に重い処理が要ると、','守るための処理が負荷になる'],TEAL],['②　再試行は、遅く、ばらけさせる',['待ち時間に、乱数のゆらぎを持たせる'],GOLD],['③　緊急と優先は、別枠で通す',['緊急と優先の通信を、','別枠で通す'],GREEN]];
  const PX=[40,440,840],PW=[380,380,400];P.forEach((p,i)=>{const a=out(seg(u,.4+i*.5,1+i*.5));card(PX[i],100,PW[i],118,p[2],a,0);txt(p[0],PX[i]+20,134,i===1?19:21,p[2],{al:'left',w:900,a});p[1].forEach((l,k)=>txt(l,PX[i]+20,170+k*24,16,INK,{al:'left',w:700,a}))});
  const N=60,B=24,cu=seg(u,3.2,10)*B,cA=new Array(B).fill(0),cB=new Array(B).fill(0);for(let k=0;k<N;k++){if(8<=cu)cA[8]++;const jb=8+Math.floor(rnd(k*5+2)*14);if(jb<=cu)cB[jb]++}
  [[60,'ゆらぎなし：同じ時刻に戻ってくる',RED,cA],[680,'ゆらぎあり：戻る時刻がばらける',GREEN,cB]].forEach((c,i)=>{const a=seg(u,2,2.6);txt(c[1],c[0]+270,276,19,c[2],{w:900,a});ssHist(c[0],560,540,230,B,c[3],c[2],a,60);txt('拒否された端末が戻ってくる時刻',c[0]+270,590,14,DIM,{w:700,a});const rx=c[0]+8*(540/B);line(c[0]+8*(540/B)-2,560,c[0]+8*(540/B)-2,320,DIM,1.5,{dash:[4,6],a:a*.7});if(i===0)txt('拒否',rx-6,312,14,DIM,{al:'right',w:700,a})});
  ssNote(1)},'cool');
cap(.5,5.6,'原則は3つ。拒否は安く返す。拒否に重い処理が要ると、守るための処理が負荷になるからだ。');cap(5.9,10.5,'再試行は、遅く、ばらけさせる。待ち時間にゆらぎがないと、同じ時刻に、みんなが戻ってくる。');cap(10.8,13.5,'そして、緊急と優先の通信は、別枠で通す。');ev(3.2,'tick');ev(7,'ok');ev(10.8,'ok');

scene(14,'見積もりと原因値の落とし穴',TAGS,(u,d,t)=>{bgPlant(t);
  const px=70,py=470,W=540,H0=210;card(40,100,600,480,TEAL,seg(u,.2,.8),0);txt('容量は、平均ではなく、同時の最大で見積もる',340,138,19,TEAL,{w:900,a:seg(u,.4,1)});axes(px,py,W,H0,'時間','手続きの数',seg(u,.4,1));
  const Y=v=>py-H0*v,pts=[];for(let i=0;i<=54;i++){const q=i/54,xx=px+q*W;let v=.22;if(q>.3&&q<.52)v=.02;else if(q>=.52){const z=(q-.52)/.48;v=.22+.7*Math.exp(-z*7)}pts.push([xx,Y(v)+ (v>.1?(rnd(i)-.5)*5:0)])}
  line(px,Y(.3),px+W,Y(.3),GOLD,2,{dash:[10,8],a:seg(u,1.4,2)});txt('平均で見積もった容量',px+8,Y(.3)-12,14,GOLD,{al:'left',w:700,a:seg(u,1.4,2)});
  path(pts,seg(u,2,6.4),RED,4,{glow:RED});txt('停止中',px+.41*W,Y(.02)-14,15,DIM,{w:700,a:seg(u,3.6,4.2)});const pk=seg(u,5.4,6);txt('復旧の直後',px+.58*W,Y(.97)-12,17,RED,{w:900,a:pk});txt('停止中にたまった端末が、いっせいに戻る',340,520,16,INK,{w:700,a:seg(u,6.4,7)});txt('平均の見積もりは、この瞬間に足りない',340,552,16,RED,{w:900,a:seg(u,7,7.6)});
  const b=seg(u,7.6,8.2);card(680,100,570,480,GOLD,b,0);txt('拒否の原因値で、端末の次の動きが変わる',965,138,19,GOLD,{w:900,a:b});
  ssN(965,205,300,'拒否の原因値',GOLD,b);arrow(880,238,810,300,DIM,{a:seg(u,8.4,9),lw:3});arrow(1050,238,1120,300,DIM,{a:seg(u,8.4,9),lw:3});
  ssN(790,330,200,'すぐ再試行する値',RED,seg(u,8.6,9.2));ssN(1130,330,200,'長く待つ値',GREEN,seg(u,8.6,9.2));
  const lp=((t*1.3)%1);if(u>9.2){circ(790+Math.sin(lp*6.28)*50,430+Math.cos(lp*6.28)*50,6,RED,{glow:RED});ring(790,430,50,RED,.4,2);txt('すぐ戻ってくる',790,490,16,RED,{w:900,a:seg(u,9.2,9.8)});txt('守りが打ち消される',790,516,15,RED,{w:700,a:seg(u,9.8,10.4)});txt('間があく',1130,440,17,GREEN,{w:900,a:seg(u,9.8,10.4)});arrow(1060,400,1200,400,GREEN,{a:seg(u,9.8,10.4),lw:3})}
  pill('「とりあえず一時的な拒否」で統一しない。値ごとの端末の動きを確かめる',640,630,RED,{a:seg(u,11,11.6),size:18});txt('拒否の原因値と待ち時間：4G は TS 24.301、5G は TS 24.501',640,676,14,DIM,{w:700,a:seg(u,12,12.6)});ssNote(1)},'tense');
cap(.5,7.4,'容量は、同時に起きる最大で見積もる。いちばん重いのは、停止中にたまった端末が戻る、復旧の直後だ。');cap(7.7,13.5,'さらに、拒否の原因値で端末の動きが変わる。すぐ再試行する値を返すと、守りが打ち消されてしまう。');ev(5.4,'alarm');ev(8.6,'tick');ev(11,'no');

scene(14,'',TAGS,(u,d,t)=>{endcard(u,t,'いっせいの波は、段で受ける。','制御信号の嵐：きっかけを知り、増幅を断ち、平時に決めておく')},'bright');
cap(.8,6.5,'嵐は、起きる前の設計で、受け止め方が決まる。');ev(2,'big');
