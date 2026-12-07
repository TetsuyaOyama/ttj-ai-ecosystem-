const TAGP=['THE VETERAN\'S MAP',GOLD];
// 文字が幅に収まるよう、大きさを下げて描く
function pmFit(s,px,py,maxw,size,col,o={}){let z=size;while(z>12&&tw(s,z,o.w||700)>maxw)z-=1;txt(s,px,py,z,col,o)}
// 台帳の箱
function pmLedger(px,py,w,h,col,l1,l2,a=1){rr(px,py,w,h,12,{fill:'rgba(8,16,30,.95)',stroke:col,lw:3,a});pmFit(l1,px+w/2,py+h*.38,w-24,21,col,{w:900,a});pmFit(l2,px+w/2,py+h*.72,w-24,15,INK,{w:700,a})}

scene(6,'',TAGP,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);
  const C=[TEAL,BLUE,GOLD,GREEN];
  for(let i=0;i<4;i++){const k=out(seg(u,.7+i*.25,1.4+i*.25));rr(380,300+i*52,520,40,10,{fill:'rgba(8,16,30,.9)',stroke:C[i],lw:3,a:k})}
  for(let i=0;i<3;i++){const k=seg(u,2.4+i*.3,3+i*.3);circ(640,340+i*52+26,7+Math.sin(t*4+i)*1.5,RED,{glow:RED,a:k})}
  title('ベテランの地図','4つの面と、部門のつなぎ目',a,{y:170,size:84,k:'THE VETERAN\'S MAP'})},'deep');
cap(1,5.6,'網は正しいのに、請求が合わない。事故は、面と面のつなぎ目で起きる。その地図を描こう。');ev(.6,'ding');ev(2.6,'tick');

scene(12,'4つの面と、面をまたぐ場所',TAGP,(u,d,t)=>{bgPlant(t);
  const P=[['ユーザー面','利用者のデータそのものが流れる',TEAL],['制御面','接続や移動の手続き（シグナリング）',BLUE],['管理面','設定と監視（OSS）',GOLD],['業務面','受注・回線管理・請求（BSS）',GREEN]];
  P.forEach((p,i)=>{const a=out(seg(u,.4+i*.6,1+i*.6)),y=100+i*112;card(40,y,780,88,p[2],a,0);txt(p[0],70,y+44,28,p[2],{al:'left',w:900,a});txt(p[1],270,y+44,19,INK,{al:'left',w:700,a})});
  pill('各部門は、自分の面の中ではよく設計されている',430,590,GREEN,{a:seg(u,4,4.6),size:19});
  for(let i=0;i<3;i++){const k=seg(u,6+i*.5,6.6+i*.5),yy=100+i*112+88+12;if(k>0){const r=11+Math.sin(t*5+i)*2;circ(430,yy,r,RED,{glow:RED,a:k});txt('×',430,yy+1,16,INK,{w:900,a:k})}}
  const b=out(seg(u,6.2,7));card(860,100,380,330,RED,b,0);txt('課題も障害も',1050,140,24,RED,{w:900,a:b});txt('面をまたぐ場所で起きる',1050,174,24,RED,{w:900,a:b});
  const c=seg(u,8,8.6);rr(890,222,320,52,12,{fill:'rgba(8,16,30,.95)',stroke:GREEN,lw:2.5,a:c});txt('網の設定は正しい',1050,248,19,GREEN,{w:900,a:c});
  const e=seg(u,9,9.6);arrow(1050,282,1050,326,DIM,{a:e,lw:3});rr(890,334,320,52,12,{fill:'rgba(8,16,30,.95)',stroke:RED,lw:2.5,a:e});txt('請求の側が知らない',1050,360,19,RED,{w:900,a:e});
  pill('「どの面とどの面のあいだか」を、いつも先に見る',640,660,GOLD,{a:seg(u,10.4,11),size:19})},'cool');
cap(.5,5.8,'通信事業は、4つの面で考える。データの面、手続きの面、設定と監視の面、受注から請求までの業務の面だ。');cap(6,11.5,'各部門は、自分の面の中ではよく設計されている。ところが課題も障害も、面をまたぐ場所で起きる。');for(let i=0;i<4;i++)ev(.4+i*.6,'tick');ev(6.2,'alarm');

scene(13,'1本の回線の情報は、1か所にない',TAGP,(u,d,t)=>{bgPlant(t);
  const T=[[60,'加入者データベース','4G：HSS ／ 5G：UDM・UDR',TEAL],[490,'ポリシーの装置','PCRF ／ PCF',TEAL],[920,'課金の装置','OCS ／ CHF',TEAL]];
  const B=[[60,'回線管理の台帳','BSS 側',GREEN],[490,'SIM の台帳','ICCID・IMSI・鍵の対応',GOLD],[920,'eSIM の管理サーバー','',BLUE]];
  const ys=[110,450];
  [T,B].forEach((row,r)=>row.forEach((c,i)=>{const a=out(seg(u,.8+(r*3+i)*.55,1.4+(r*3+i)*.55));const cx=c[0]+150,ey=r?450:210;line(640,330,cx,ey,c[3],2.5,{a:a*.8,dash:[8,8],off:-t*20})}));
  const k=out(seg(u,.2,.9));circ(640,330,64,GOLD,{glow:GOLD,a:k});circ(640,330,56,'#0a1526',{a:k});txt('1本の',640,316,19,GOLD,{w:900,a:k});txt('回線',640,342,19,GOLD,{w:900,a:k});
  [T,B].forEach((row,r)=>row.forEach((c,i)=>{const a=out(seg(u,.8+(r*3+i)*.55,1.4+(r*3+i)*.55));pmLedger(c[0],ys[r],300,100,c[3],c[1],c[2],a)}));
  txt('網の側',60,98,16,TEAL,{al:'left',w:900,a:seg(u,1,1.6)});txt('回線管理・SIM・eSIM の側',60,424,16,GOLD,{al:'left',w:900,a:seg(u,4,4.6)});
  for(let i=0;i<6;i++){const p=((t*.4)+i*.17)%1,r=i<3?0:1,c=(r?B:T)[i%3],cx=c[0]+150,ey=r?450:210;if(u>5){const q=[640+(cx-640)*p,330+(ey-330)*p];circ(q[0],q[1],4,GOLD,{glow:GOLD,a:.8})}}
  pill('それぞれが、同じ回線の情報を、一部ずつ持っている',640,622,GOLD,{a:seg(u,7,7.6),size:20});
  pill('置き場所と、それをつなぐ線を、変更のたびに確かめる',640,670,GREEN,{a:seg(u,9.6,10.2),size:18})},'warm');
cap(.5,6.5,'1本の回線の情報は、1か所にはない。加入者データベース、ポリシー、課金の装置に、それぞれ一部がある。');cap(6.8,12.5,'さらに、回線管理の台帳、SIM の台帳、eSIM の管理サーバーにも、同じ回線の情報がある。');for(let i=0;i<6;i++)ev(.8+i*.55,'tick');

scene(13,'台帳がずれると、収益か苦情に出る',TAGP,(u,d,t)=>{bgPlant(t);
  const x0=280,x1=1200,L=[[170,'網の側の台帳',TEAL],[250,'請求の側の台帳',GOLD]];
  L.forEach((l,i)=>{const a=seg(u,.3+i*.3,.9+i*.3);txt(l[1],60,l[0],19,l[2],{al:'left',w:900,a});line(x0,l[0],x1,l[0],DIM,2,{a:a*.6})});
  const cx=400;line(cx,120,cx,290,GREEN,2,{dash:[6,6],a:seg(u,.8,1.4)});txt('回線の変更',cx,106,16,GREEN,{w:900,a:seg(u,.8,1.4)});
  const nt=seg(u,1.4,2.2),bt=seg(u,3.2,6.2),bx=cx+20+bt*470;
  circ(cx+20,170,9,TEAL,{glow:TEAL,a:nt});if(nt>0)line(x0,170,cx+20,170,TEAL,5,{a:nt});if(nt>0)line(cx+20,170,x1,170,TEAL,5,{a:nt});
  if(u>2.2){rr(cx+20,126,bx-cx-20,164,6,{fill:'rgba(240,117,106,.12)',a:1});txt('ずれ',(cx+20+bx)/2,142,16,RED,{w:900,a:seg(u,2.6,3.2)})}
  line(x0,250,Math.min(bx,x1),250,DIM,5,{a:seg(u,2.2,2.6)});if(bt>0&&u<6.4)circ(bx,250,9,GOLD,{glow:GOLD});if(u>6.2)line(bx,250,x1,250,GOLD,5,{a:seg(u,6.2,6.6)});
  txt('書きこみの時点が、そろわない',900,200,18,RED,{w:900,a:seg(u,4,4.6)});
  const A=out(seg(u,7,7.8)),B=out(seg(u,8.4,9.2));
  card(60,340,570,170,GOLD,A,0);txt('使えるのに、請求されない',345,386,26,GOLD,{w:900,a:A});txt('収益の漏れになる',345,436,22,INK,{w:900,a:A});
  card(650,340,570,170,RED,B,0);txt('請求されるのに、使えない',935,386,26,RED,{w:900,a:B});txt('苦情になる',935,436,22,INK,{w:900,a:B});
  pill('どこか 1 つの装置の故障とは限らない。順序と時点がそろわないだけで起きる',640,572,GOLD,{a:seg(u,10,10.6),size:19});
  pill('だから、台帳どうしの突きあわせ（突合）が、運用の基本の仕事になる',640,636,GREEN,{a:seg(u,11.2,11.8),size:19})},'tense');
cap(.5,6.3,'網の側と請求の側で、書きこむ時点がずれる。それだけで、台帳は食い違う。');cap(6.6,12.5,'結果は2通り。使えるのに請求されない収益の漏れか、請求されるのに使えない苦情だ。');ev(2.6,'tick');ev(7,'dn');ev(8.4,'alarm');ev(11.2,'ok');

scene(12,'探す範囲は、最初の問いで絞れる',TAGP,(u,d,t)=>{bgPlant(t);
  const a=out(seg(u,.4,1.1));
  card(60,100,540,90,TEAL,a,0);txt('「網は正しく動いている」',330,145,26,TEAL,{w:900,a});card(680,100,540,90,GOLD,a,0);txt('「請求が正しい」',950,145,26,GOLD,{w:900,a});
  txt('≠',640,145,36,RED,{w:900,a:seg(u,1.2,1.8)});txt('別の主張。それぞれ別の部門が持つ',640,214,19,INK,{w:700,a:seg(u,1.4,2)});
  const P=[['ユーザー面',TEAL],['制御面',BLUE],['管理面',GOLD],['業務面',GREEN]];
  P.forEach((p,i)=>{const k=out(seg(u,2.2+i*.3,2.8+i*.3)),px=80+i*290;rr(px,300,220,80,12,{fill:'rgba(8,16,30,.95)',stroke:p[1],lw:3,a:k});txt(p[0],px+110,340,24,p[1],{w:900,a:k})});
  if(u<6.2){const mm=seg(u,3.6,4.2);ring(300+Math.sin(u*1.6)*120,340,70,RED,mm*.9,3);txt('網の側の原因を探しても、見つからない',640,430,20,RED,{w:900,a:seg(u,4.6,5.2)})}
  else{const f=out(seg(u,6.2,7.2));ring(1115,340,70,GREEN,f,3);txt('業務面の設定のずれだった',1000,430,20,GREEN,{w:900,a:seg(u,7.4,8)})}
  pill('最初に聞く：「どの面とどの面のあいだか」',640,520,GOLD,{a:seg(u,8.6,9.2),size:21});
  pill('両方が正しいと言えるのは、面の境目で渡す情報が一致しているときだけ',640,586,GREEN,{a:seg(u,10,10.6),size:19})},'cool');
cap(.5,5.8,'「網は正しい」と「請求が正しい」は、別の主張だ。それぞれ別の部門が持っている。');cap(6,11.5,'網の側の原因を探しても見つからず、業務面のずれが原因だった。そんな事例は珍しくない。');ev(2.2,'tick');ev(4.6,'no');ev(7,'ok');

scene(14,'部門のつなぎ目と、典型的な事故',TAGP,(u,d,t)=>{bgPlant(t);
  const R=[['営業 → 受注','商品の定義が、網で実現できない','商品の約束を、網の機能に落とせるか'],['受注 → 開通','設定の順序が食い違う','各台帳に書く順序と、前提の依存'],['開通 → 課金','課金の開始時点が、使える時点とずれる','開始の基準を、どの時点に置くか'],['網の変更 → 課金','課金記録の形式が変わり、課金側が読めない','受入試験が変更の手順に入っているか'],['障害対応 → 請求','障害中の利用の扱いが決まっていない','障害時間の記録と、請求への反映の手順']];
  const ha=seg(u,.2,.8);txt('つなぎ目',70,92,16,DIM,{al:'left',w:900,a:ha});txt('典型的な事故',350,92,16,RED,{al:'left',w:900,a:ha});txt('先に確かめること',810,92,16,TEAL,{al:'left',w:900,a:ha});
  R.forEach((r,i)=>{const a=out(seg(u,.6+i*2.1,1.3+i*2.1)),y=112+i*100;card(40,y,1200,88,GOLD,a,0);txt(r[0],70,y+44,24,GOLD,{al:'left',w:900,a});pmFit(r[1],350,y+44,420,18,INK,{al:'left',w:700,a});arrow(780,y+44,800,y+44,DIM,{a,lw:3,h:8});pmFit(r[2],820,y+44,400,18,TEAL,{al:'left',w:900,a})});
  pill('事故は、部門が仕事を受け渡す場所に集まる。自分の持ち場は、どこにあたるか',640,656,GOLD,{a:seg(u,11.4,12),size:19})},'warm');
cap(.5,7,'事故は、部門が仕事を受け渡す場所に集まる。営業から受注、受注から開通、開通から課金。');cap(7.3,13.5,'網の変更から課金、障害対応から請求。つなぎ目ごとに、先に確かめることがある。');for(let i=0;i<5;i++)ev(.6+i*2.1,'tick');

scene(11,'どちらの部門の担当でもない場所',TAGP,(u,d,t)=>{bgPlant(t);
  const D=[['営業','商品を売る',GOLD],['網','機能を提供する',TEAL],['課金','記録を計算する',BLUE]];
  D.forEach((c,i)=>{const a=out(seg(u,.4+i*.5,1+i*.5)),px=100+i*400;card(px,110,280,120,c[2],a,0);txt(c[0],px+140,152,32,c[2],{w:900,a});txt(c[1],px+140,198,20,INK,{w:700,a})});
  const st=seg(u,2.6,3.2),fl=out(seg(u,7,7.8));
  for(let i=0;i<3;i++)arrow(240+i*400,236,640+(i-1)*70,350,DIM,{a:st,lw:2.5,dash:[6,6],off:-t*15});
  rr(440,360,400,120,16,{fill:fl>0?'rgba(143,211,166,.12)':null,stroke:fl>0?GREEN:RED,lw:3.5,a:st,dash:fl>0?null:[10,8]});
  if(fl<=0){txt('？',640,400,44,RED,{w:900,a:st});txt('前提が一致しているかを確かめる担当',640,452,19,RED,{w:900,a:st})}
  else{check(640,402,40,GREEN,fl);txt('前提が一致しているかを確かめる担当',640,452,19,GREEN,{w:900,a:fl})}
  pill('営業・網・課金。三者の前提は、だれが突きあわせる？',640,290,GOLD2,{a:seg(u,3.6,4.2),size:19});
  pill('つなぎ目の事故は、放置されやすい',640,540,RED,{a:seg(u,4.8,5.4),size:21});
  pill('決めておかないと、担当は不在になる',640,596,RED,{a:seg(u,5.8,6.4),size:21});
  pill('担当を、先に決めておく',640,650,GREEN,{a:seg(u,7.6,8.2),size:21})},'cool');
cap(.5,6.2,'営業は商品を売り、網は機能を提供し、課金は記録を計算する。三者の前提を確かめる担当は、いるだろうか。');cap(6.5,10.5,'決めておかないと、担当は不在になる。だから、先に決めておく。');ev(2.6,'tick');ev(5,'no');ev(7,'ok');

scene(14,'変更を出す前の、ベテランの問い 4 つ',TAGP,(u,d,t)=>{bgPlant(t);
  const Q=[['どの台帳に、どの順で、だれが書くか','書き手が複数だと、順序は暗黙の約束になりやすい',TEAL],['途中で失敗したら、戻せるか','戻せない手順は、失敗する前提で手当てを用意する',GOLD],['数が 100 倍になっても、成り立つか','試験の規模で動いた設計が、本番の規模で崩れることがある',BLUE],['相手の事業者や端末は、同じ前提で動いているか','自社の中で閉じた確認では、答えられない',GREEN]];
  Q.forEach((q,i)=>{const a=out(seg(u,.6+i*2.4,1.3+i*2.4)),px=50+(i%2)*600,py=100+Math.floor(i/2)*200;card(px,py,580,170,q[2],a);txt(String(i+1),px+40,py+46,40,q[2],{w:900,a});pmFit(q[0],px+80,py+50,480,23,q[2],{al:'left',w:900,a});pmFit(q[1],px+30,py+112,530,17,INK,{al:'left',w:700,a})});
  const a=seg(u,10.6,11.2);rr(160,520,960,90,16,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:3,a,glow:GOLD});txt('判断の目安',250,565,19,GOLD,{w:900,a});pmFit('1 つでも答えられない変更は、先に設計を見直す',720,565,780,25,INK,{w:900,a});
  txt('答えられない問いが、事故の起きる場所を指している',640,650,19,GOLD2,{w:700,a:seg(u,12.2,12.8)})},'warm');
cap(.5,7,'変更を出す前に、4つ自問する。だれが、どの順で書くか。失敗したら戻せるか。');cap(7.3,13.5,'100倍の数でも成り立つか。相手も同じ前提か。1つでも答えられなければ、設計を見直す。');for(let i=0;i<4;i++)ev(.6+i*2.4,'tick');ev(10.6,'ding');

scene(12,'「一致している」の意味を、先に決める',TAGP,(u,d,t)=>{bgPlant(t);
  const x0=300,x1=1200,cx=400,wend=700,lane=[[170,'台帳 A',TEAL,430],[250,'台帳 B',BLUE,560],[330,'台帳 C',GOLD,1000]];
  rr(cx,126,wend-cx,244,8,{fill:'rgba(143,211,166,.12)',a:seg(u,.4,1)});txt('ずれてよい時間',(cx+wend)/2,114,17,GREEN,{w:900,a:seg(u,.4,1)});
  line(cx,126,cx,376,GREEN,2,{dash:[6,6],a:seg(u,.4,1)});txt('値の変更',cx,396,15,GREEN,{w:700,a:seg(u,.4,1)});
  const cur=x0+seg(u,1,8)*(x1-x0);
  lane.forEach((l,i)=>{const a=seg(u,.2+i*.2,.8+i*.2);txt(l[1],60,l[0],19,l[2],{al:'left',w:900,a});const sw=l[3];line(x0,l[0],Math.min(cur,sw),l[0],DIM,6,{a});if(cur>sw)line(sw,l[0],cur,l[0],l[2],6,{a});if(cur>sw)circ(sw,l[0],8,l[2],{glow:l[2]})});
  if(cur>wend){const k=seg(u,3.4,4)*(1-seg(u,6.2,6.6));if(k>0){ring(wend,330,18+Math.sin(t*6)*3,RED,k,3);txt('ここで検出',wend+100,300,17,RED,{w:900,a:k})}}
  if(u>6.6)txt('直った',1000,364,16,GREEN,{w:900,a:seg(u,6.6,7.2)});
  const A=out(seg(u,8.6,9.3)),B=out(seg(u,9.4,10.1));
  card(60,430,570,90,GREEN,A,0);txt('先に決める ①　ずれてよい時間の長さ',345,475,21,GREEN,{w:900,a:A});
  card(650,430,570,90,GREEN,B,0);txt('先に決める ②　残ったずれの、検出と直し方',935,475,21,GREEN,{w:900,a:B});
  pill('決めずに突合を始めると、毎回の差分が正常か異常か、判断できない',640,590,RED,{a:seg(u,10.6,11.2),size:19})},'cool');
cap(.5,6.5,'台帳が一致しているとは、全部が同じ時点で同じ値を持つ、という意味ではない。書きこみには時間差がある。');cap(6.8,11.5,'だから、ずれてよい時間と、残ったずれを検出して直す手順を、先に決める。');ev(3.6,'alarm');ev(7.6,'ok');ev(9,'tick');

scene(14,'',TAGP,(u,d,t)=>{endcard(u,t,'面と面のあいだを、先に見る。','ベテランの地図：台帳は突きあわせ、つなぎ目には担当を置く')},'bright');
cap(.8,6.5,'網は正しいのに、請求が合わない。その答えは、面の境目に落ちている。');ev(2,'big');
