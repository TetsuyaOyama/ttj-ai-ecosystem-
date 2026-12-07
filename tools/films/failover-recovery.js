const TAGF=['FAILOVER AND RECOVERY',BLUE];
function frFit(s,px,py,maxw,size,col,o={}){let z=size;while(z>12&&tw(s,z,o.w||700)>maxw)z-=1;txt(s,px,py,z,col,o)}
// 装置の箱。st=1 で止まった表示（灰色＋赤い×）
function frDev(px,py,w,h,col,label,a=1,st=0,sub=''){const c=st?DIM:col;rr(px,py,w,h,12,{fill:'rgba(8,16,30,.95)',stroke:c,lw:3,a});txt(label,px+w/2,py+(sub?h*.34:h/2),22,c,{w:900,a});if(sub)frFit(sub,px+w/2,py+h*.72,w-20,15,INK,{w:700,a:a*(st?.5:1)});if(st){line(px+w-46,py+h/2-16,px+w-18,py+h/2+16,RED,5,{a});line(px+w-18,py+h/2-16,px+w-46,py+h/2+16,RED,5,{a})}}
function frTok(px,py,a=1){circ(px,py,10,GOLD,{glow:GOLD,a})}
function frNote(a=1){txt('グラフは説明用のイメージ',1244,700,14,DIM,{al:'right',w:700,a})}

scene(6,'',TAGF,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);
  [450,580,710].forEach((px,i)=>{const k=out(seg(u,.7+i*.2,1.4+i*.2)),dn=i===1&&u>2.4&&u<4.4?1:0;rr(px,440,100,70,12,{stroke:dn?DIM:BLUE,lw:3,a:k,fill:dn?null:'rgba(127,168,245,.16)'});if(dn){line(px+30,455,px+70,495,RED,5,{a:k});line(px+70,455,px+30,495,RED,5,{a:k})}});
  const b=seg(u,4.4,5);if(b>0){arrow(630,540,630,520,GREEN,{lw:4,a:b})}
  title('冗長と復旧','倒れ方と、戻し方を設計する',a,{y:210,size:84,k:'FAILING AND COMING BACK'})},'deep');
cap(1,5.6,'1台が倒れても続く。それだけでは足りない。倒れ方と、戻し方まで、先に設計しておく。');ev(.6,'ding');ev(2.4,'dn');ev(4.4,'up');

scene(11,'「別の装置が受け持つ」と「状態が続く」は別',TAGF,(u,d,t)=>{bgPlant(t);
  const R=[[150,'状態が引き継がれる','状態が続く',GREEN],[400,'状態が引き継がれない','端末は再接続になる',RED]];
  R.forEach((r,i)=>{const y=r[0],a=out(seg(u,.4+i*.4,1+i*.4)),dn=u>3?1:0;
    frDev(60,y,180,90,TEAL,'端末',a);frDev(420,y,220,90,BLUE,'装置 A',a,dn);frDev(780,y,220,90,BLUE,'装置 B',a);
    if(u<3.2)arrow(240,y+45,420,y+45,DIM,{a,lw:3});
    if(i===0){if(u<3.2||u>4.8)frTok(530,y+66,a*(u<3.2?1:0));if(u>=3.2&&u<=4.8){const q=along([[530,y+66],[530,y+110],[890,y+110],[890,y+66]],ease(seg(u,3.2,4.8)));frTok(q[0],q[1])}if(u>4.8)frTok(890,y+66)}
    else{frTok(530,y+66,a*(1-seg(u,3.2,4)))}
    if(u>4.8){const p=[[150,y],[150,y-34],[890,y-34],[890,y]];path(p,seg(u,4.8,5.6),r[3],3.5,{glow:r[3]});if(seg(u,5.6,6)>0)txt(i?'再接続':'続く',520,y-52,18,r[3],{w:900,a:seg(u,5.6,6.2)})}
    txt(r[1],1120,y+32,19,r[3],{w:900,a:seg(u,6.4,7)});txt(r[2],1120,y+62,17,INK,{w:900,a:seg(u,6.8,7.4)})});
  pill('冗長の設計では、最初に「状態はどこにあるか」を問う',640,600,GOLD,{a:seg(u,8,8.6),size:21})},'cool');
cap(.5,6.5,'装置が冗長でも、状態が引き継がれなければ、利用者の側では再接続になる。');cap(6.8,10.5,'別の装置が受け持つことと、状態が続くことは、別の性質だ。');ev(3,'dn');ev(4.8,'tick');ev(5.6,'no');

scene(13,'状態の置き場所ごとに、倒れたときの影響を見る',TAGF,(u,d,t)=>{bgPlant(t);
  const R=[['移動管理の装置','（MME／AMF）','端末の接続・移動の状態','引き継がれなければ、端末は再接続になる'],['出口の装置','','データ通信のセッションの状態','セッションが消え、端末は張り直す'],['加入者データベース','','回線ごとの契約データ','複製の遅れや衝突で、一部の回線が古い値で動く'],['DNS','','装置選びの情報','誤りや期限切れで、冗長の切替が働かない'],['端末','','「登録済み」という認識','網が忘れても端末が気づかないと、不整合が残る']];
  const C=[BLUE,TEAL,GOLD,GREEN,RED],ha=seg(u,.2,.8);txt('装置',70,92,16,DIM,{al:'left',w:900,a:ha});txt('持っている状態',380,92,16,GOLD,{al:'left',w:900,a:ha});txt('倒れると起きること',760,92,16,RED,{al:'left',w:900,a:ha});
  R.forEach((r,i)=>{const a=out(seg(u,.6+i*2.2,1.3+i*2.2)),y=112+i*100;card(40,y,1200,88,C[i],a,0);if(r[1]){txt(r[0],70,y+32,22,C[i],{al:'left',w:900,a});txt(r[1],70,y+62,16,INK,{al:'left',w:700,a})}else txt(r[0],70,y+44,22,C[i],{al:'left',w:900,a});frFit(r[2],370,y+44,350,18,INK,{al:'left',w:700,a});arrow(724,y+44,744,y+44,DIM,{a,lw:3,h:8});frFit(r[3],760,y+44,460,18,C[i]===RED?RED:INK,{al:'left',w:900,a})});
  pill('接続の状態を持つ装置が倒れると、その状態も消える',640,656,GOLD,{a:seg(u,11.8,12.4),size:19})},'warm');
cap(.5,7,'状態の置き場所ごとに、倒れたときの影響は違う。移動管理の装置、出口の装置、加入者データベース。');cap(7.3,12.5,'DNS は、切替が働かなくなる。端末は、網が忘れても気づかないと、不整合が残る。');for(let i=0;i<5;i++)ev(.6+i*2.2,'tick');

scene(11,'再起動した事実を、相手に伝える',TAGF,(u,d,t)=>{bgPlant(t);
  const P=[[110,'伝える手順がある',GREEN,true],[340,'伝える手順がない',RED,false]];
  P.forEach((p,i)=>{const y=p[0],a=out(seg(u,.3+i*.4,.9+i*.4));txt(p[1],60,y-26,19,p[2],{al:'left',w:900,a});
    frDev(60,y,230,100,BLUE,'再起動した装置',a);frDev(520,y,300,100,TEAL,'相手の装置',a,0,'');
    for(let k=0;k<4;k++){let al=1;if(i===0)al=1-seg(u,4+k*.35,4.5+k*.35);circ(560+k*60,y+72,9,GOLD,{glow:GOLD,a:a*al})}
    txt('古いセッション',670,y+24,15,INK,{w:700,a});
    if(i===0){arrow(290,y+50,520,y+50,GREEN,{a:seg(u,1.4,1.8),lw:3});if(u>1.6&&u<3.6)packet([[290,y+50],[520,y+50]],seg(u,1.6,3.6),'再起動した',GREEN,{size:14})}
    else{arrow(290,y+50,520,y+50,DIM,{a:seg(u,1.4,1.8)*.5,lw:3,dash:[6,8]});txt('×',405,y+50,34,RED,{w:900,a:seg(u,1.8,2.4)})}
    txt(i?'古い状態が、残り続ける':'相手が、古いセッションを掃除する',1030,y+50,20,p[2],{w:900,a:seg(u,i?5:5.4,i?5.6:6)})});
  txt('復旧の手順：TS 23.007',1244,700,14,DIM,{al:'right',w:700,a:seg(u,6,6.6)});
  pill('復旧の手順に、「再起動の事実を伝える」を入れておく',640,570,GOLD,{a:seg(u,7.4,8),size:21})},'cool');
cap(.5,6,'再起動した装置は、再起動した事実を相手に伝える。相手はそれを受けて、古いセッションを掃除する。');cap(6.3,10.5,'この手順がないと、古い状態が残り続ける。');ev(1.6,'whoosh');ev(4,'tick');ev(5,'no');

scene(12,'沈黙の不通は、アラームが出ない',TAGF,(u,d,t)=>{bgPlant(t);
  const A=seg(u,.3,.9);card(300,100,680,76,GREEN,A,0);for(let i=0;i<3;i++)circ(350+i*44,138,11,GREEN,{glow:GREEN,a:A});txt('装置は正常に動いている。アラームも出ない',680,138,21,GREEN,{w:900,a:A});
  card(50,230,250,180,TEAL,out(seg(u,.8,1.4)),0);txt('端末',175,268,30,TEAL,{w:900,a:seg(u,.8,1.4)});txt('「網につながっている」',175,330,16,INK,{w:700,a:seg(u,2.4,3)});txt('と思っている',175,356,16,INK,{w:700,a:seg(u,2.4,3)});
  card(980,230,250,180,BLUE,out(seg(u,.8,1.4)),0);txt('網の側',1105,268,30,BLUE,{w:900,a:seg(u,.8,1.4)});txt('端末を呼べない',1105,336,18,RED,{w:900,a:seg(u,4.4,5)});
  const a1=seg(u,1.4,2);arrow(300,290,980,290,GREEN,{a:a1,lw:3});txt('発信：できる',640,262,19,GREEN,{w:900,a:a1});
  if(u>1.6){const q=(u*.45)%1;circ(300+q*680,290,7,GREEN,{glow:GREEN,a:a1})}
  const a2=seg(u,3,3.6);arrow(980,360,300,360,DIM,{a:a2,lw:3,dash:[8,8]});txt('着信：できない',640,396,19,RED,{w:900,a:seg(u,3.6,4.2)});
  if(u>3.2){const q=((u-3.2)*.35)%1*.5;circ(980-q*680,360,7,RED,{glow:RED,a:a2})}
  if(u>3.4)txt('×',640,360,40,RED,{w:900,a:seg(u,3.4,4)});
  pill('利用者の苦情が出るまで、気づけない',640,450,RED,{a:seg(u,5.4,6),size:21});
  const b=out(seg(u,7.2,7.9)),c=out(seg(u,8.8,9.5));
  card(50,500,580,110,GREEN,b,0);txt('網の側から、再登録を促すしくみ',340,535,22,GREEN,{w:900,a:b});txt('復旧の手順に、組み込む',340,574,18,INK,{w:700,a:b});
  card(650,500,580,110,GREEN,c,0);txt('着信の成功を、利用者の側から確かめる試験',940,535,20,GREEN,{w:900,a:c});txt('復旧の手順に、入れておく',940,574,18,INK,{w:700,a:c});
  txt('いずれも、復旧の手順に入れる',640,650,20,GOLD2,{w:900,a:seg(u,10,10.6)})},'tense');
cap(.5,6.5,'端末が再起動に気づかないと、発信はできるのに着信できない。網の側の監視では、見つけにくい。');cap(6.8,11.5,'網の側から再登録を促すしくみと、着信を利用者の側から確かめる試験を、復旧の手順に入れる。');ev(3.4,'no');ev(5.4,'alarm');ev(7.2,'ok');ev(8.8,'ok');

scene(11,'加入者データベースの冗長：2つの難しさ',TAGF,(u,d,t)=>{bgPlant(t);
  const a=seg(u,.2,.8);card(40,96,590,250,GOLD,a,0);card(650,96,590,250,RED,a,0);
  txt('複製の遅れ',335,128,24,GOLD,{w:900,a});txt('同時書き込みの衝突',945,128,24,RED,{w:900,a});
  const nw=u>1.8,old=u>=4.4?0:1;
  frDev(80,180,200,70,TEAL,'複製 1',a,0,nw?'新しい値':'旧い値');frDev(360,180,200,70,TEAL,'複製 2',a,0,u>=6.2?'新しい値':'旧い値');
  if(u>1&&u<2.4){arrow(180,130,180,176,GOLD,{a:seg(u,1,1.4),lw:3});txt('書く',210,152,15,GOLD,{al:'left',w:900,a:seg(u,1,1.4)})}
  if(u>3.2){arrow(460,260,460,310,RED,{a:seg(u,3.2,3.6),lw:3});txt('読む',490,286,15,RED,{al:'left',w:900,a:seg(u,3.2,3.6)});if(u<6.2)txt('古い値が返る',335,330,19,RED,{w:900,a:seg(u,3.8,4.4)});else txt('少し遅れて、そろう',335,330,17,GREEN,{w:900,a:seg(u,6.2,6.8)})}
  frDev(690,180,200,70,TEAL,'複製 1',a,0,u>2.4?'甲':'');frDev(990,180,200,70,TEAL,'複製 2',a,0,u>2.6?'乙':'');
  if(u>1.4){arrow(790,152,790,176,GOLD,{a:seg(u,1.4,1.8),lw:3});txt('甲',815,162,20,GOLD,{al:'left',w:900,a:seg(u,1.4,1.8)});arrow(1090,152,1090,176,TEAL,{a:seg(u,1.8,2.2),lw:3});txt('乙',1115,162,20,TEAL,{al:'left',w:900,a:seg(u,1.8,2.2)})}
  if(u>3.4){txt('2 か所から書くと、どちらが残るか',940,300,19,RED,{w:900,a:seg(u,3.4,4)});txt('？',940,240,36,RED,{w:900,a:seg(u,3.4,4)})}
  const b=seg(u,6.6,7.2);txt('5G は、処理の前段と、データの保管を分ける',640,396,22,GOLD,{w:900,a:b});
  const c=out(seg(u,7.2,7.8));frDev(300,430,300,90,BLUE,'UDM',c,0,'処理の前段');frDev(680,430,300,90,TEAL,'UDR',c,0,'データの保管');arrow(604,475,676,475,DIM,{a:c,lw:3});
  pill('役割を分けるので、冗長の設計も、別々に考える',640,590,GREEN,{a:seg(u,8.6,9.2),size:20})},'warm');
cap(.5,5.8,'書いた直後に別の複製を読むと、古い値が返る。2か所から書くと、どちらが残るかが問題になる。');cap(6,10.5,'5G は前段の UDM と保管の UDR を分ける。冗長の設計も、前段と保管で別々に考える。');ev(1,'tick');ev(4,'no');ev(6.2,'ok');ev(7.2,'tick');

scene(10,'復旧のあとの波は、段階的に受ける',TAGF,(u,d,t)=>{bgPlant(t);
  const px=100,py=480,W=1080,H0=300,N=70,a=seg(u,.2,.8);axes(px,py,W,H0,'時間','再接続の数',a);
  const Y=v=>py-H0*v;line(px,Y(.5),px+W,Y(.5),RED,2,{dash:[10,8],a:seg(u,.6,1.2)});txt('処理できる上限',px+W,Y(.5)-14,15,RED,{al:'right',w:700,a:seg(u,.6,1.2)});
  const raw=[],acc=[];for(let i=0;i<=N;i++){const q=i/N,x=px+q*W;let v=q<.1?.04:.04+.96*Math.exp(-(q-.1)*7);raw.push([x,Y(v)]);let s=q<.1?.04:Math.min(.44,.14+Math.floor((q-.1)/.08)*.1);if(q>.72)s=Math.max(.04,.44-Math.floor((q-.72)/.07)*.14);acc.push([x,Y(s)])}
  path(raw,seg(u,1.4,3.4),RED,4,{glow:RED});txt('いっせいの再接続（絞らない）',px+.22*W,Y(.97),18,RED,{al:'left',w:900,a:seg(u,3.2,3.8)});
  path(acc,seg(u,4,8),GREEN,5,{glow:GREEN});txt('受付の率を絞って、段階的に受け入れる',px+.38*W,Y(.44)-44,19,GREEN,{w:900,a:seg(u,6,6.6)});
  pill('第02章の過負荷の守りと、復旧の手順をつなげておく',640,570,GOLD,{a:seg(u,8,8.6),size:19});frNote(1)},'tense');
cap(.5,5,'復旧のあとには、一斉の再接続という波が来る。そのまま受けると、上限を超える。');cap(5.3,9.5,'受付の率を絞って、段階的に受け入れる。過負荷の設計と、復旧の手順をつなげる。');ev(2,'alarm');ev(5,'tick');ev(8,'ok');

scene(11,'計画作業：寄せてから止める。戻し方は先に書く',TAGF,(u,d,t)=>{bgPlant(t);
  const S=[['戻し手順を','作業の前に、先に書く',GOLD],['状態の置き場所を','設計側と確かめる',GOLD],['流量を','別の装置へ寄せる',TEAL],['それから','止める',RED]];
  const ha=seg(u,.2,.8);txt('作業の前に',335,100,18,GOLD,{w:900,a:ha});txt('作業',955,100,18,TEAL,{w:900,a:ha});line(40,114,630,114,GOLD,2,{a:ha*.7});line(660,114,1240,114,TEAL,2,{a:ha*.7});
  S.forEach((s,i)=>{const a=out(seg(u,.5+i*.8,1.2+i*.8)),px=40+i*308;card(px,130,276,120,s[2],a,0);txt(s[0],px+138,172,19,s[2],{w:900,a});frFit(s[1],px+138,210,250,20,INK,{w:900,a});if(i<3)arrow(px+278,190,px+306,190,DIM,{a,lw:3,h:9})});
  const b=out(seg(u,4.4,5)),e=seg(u,5.2,5.8);frDev(140,330,360,90,BLUE,'運用部門',b,0,'計画作業と復旧作業を担う');frDev(780,330,360,90,GOLD,'網の設計部門',b,0,'設計の前提を持つ');
  arrow(510,375,770,375,GREEN,{a:e,lw:3});arrow(770,375,510,375,GREEN,{a:e,lw:3});txt('作業の前に確かめる',640,345,17,GREEN,{w:900,a:e});
  txt('「どの装置を止めると、どの状態が消えるか」',640,470,22,INK,{w:900,a:seg(u,6.2,6.8)});txt('運用の手順書に、書かれていないことがある',640,508,20,RED,{w:900,a:seg(u,6.8,7.4)});
  pill('繁忙期には、作業を凍結する',640,590,RED,{a:seg(u,8.6,9.2),size:21})},'warm');
cap(.5,5.5,'計画作業では、流量を別の装置へ寄せてから止める。戻し手順は、作業の前に先に書く。');cap(5.8,10.5,'どの装置を止めると、どの状態が消えるか。手順書にないことがある。設計側と確かめる。');for(let i=0;i<4;i++)ev(.5+i*.8,'tick');ev(8.6,'no');

scene(13,'冗長にしても、同時に倒れる原因がある',TAGF,(u,d,t)=>{bgPlant(t);
  const X=[150,500,850],S=[['証明書の期限',RED],['設定の一斉配布',RED],['時刻',RED],['名前解決',RED]];
  const a0=seg(u,.2,.8);txt('同じ役の、束にした装置',640,76,17,BLUE,{w:900,a:a0});
  const hit=u>5.4&&u<8.4?1:0,roll=u>=9&&u<11.6;
  X.forEach((px,i)=>{const st=hit?1:0;frDev(px,100,280,80,BLUE,'装置 '+'ABC'[i],a0,st)});
  if(roll){const k=Math.floor((u-9)/.9)%3;rr(X[k],100,280,80,12,{stroke:GOLD,lw:4,a:1,glow:GOLD})}
  X.forEach(px=>line(px+140,180,px+140,215,DIM,2.5,{a:a0}));line(290,215,990,215,DIM,2.5,{a:a0});line(640,215,640,250,DIM,2.5,{a:a0});
  S.forEach((s,i)=>{const a=out(seg(u,1.6+i*.6,2.2+i*.6)),px=70+i*295,flash=i===0&&hit;card(px,250,265,84,flash?RED:GOLD,a,0);txt(s[0],px+132,292,23,flash?RED:GOLD,{w:900,a});});
  txt('冗長な装置どうしが、共有しているもの',640,372,17,GOLD2,{w:700,a:seg(u,4,4.6)});
  if(hit)txt('同時に倒れる。束にした意味がなくなる',640,414,22,RED,{w:900,a:seg(u,5.6,6.2)});
  if(u>=8.6)txt('更新や配布は、一斉ではなく、段階的に',640,414,22,GREEN,{w:900,a:seg(u,8.6,9.2)});
  const T=['状態は、引き継がれるか','復旧後に、端末は正しく戻るか','共有物は、同時に止まらないか'];
  T.forEach((s,i)=>{const a=out(seg(u,10.6+i*.5,11.2+i*.5)),px=40+i*410;card(px,470,390,80,GREEN,a,0);frFit(s,px+195,510,360,20,GREEN,{w:900,a})});
  pill('1 台止めて動くだけでは足りない。3つを、別々に確かめる',640,610,GOLD,{a:seg(u,12.2,12.8),size:19})},'tense');
cap(.5,5.5,'冗長にしても、同時に倒れる原因がある。証明書の期限、設定の一斉配布、時刻、名前解決。');cap(5.8,10.5,'共有物が見つかったら、更新や配布を、一斉ではなく段階的にする。');cap(10.8,13,'試験は、状態、復旧後の端末、共有物を、別々に確かめる。');ev(5.4,'alarm');ev(9,'tick');ev(10.6,'ok');

scene(14,'',TAGF,(u,d,t)=>{endcard(u,t,'倒れ方を知り、戻し方を先に書く。','冗長と復旧：状態、再起動の通知、復旧の波、共有物')},'bright');
cap(.8,6.5,'冗長が正しく動いても、状態が失われれば、利用者には障害に見える。');ev(2,'big');
