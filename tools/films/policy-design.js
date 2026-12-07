const TAGD=['DESIGNING POLICY AND QOS',GOLD];
function pdFit(s,px,py,maxw,size,col,o={}){let z=size;while(z>12&&tw(s,z,o.w||700)>maxw)z-=1;txt(s,px,py,z,col,o)}
function pdNote(a=1){txt('ゲージ・グラフは説明用のイメージ',1244,700,14,DIM,{al:'right',w:700,a})}
function pdBox(px,py,w,h,col,l1,l2,a=1,ls=21){rr(px,py,w,h,12,{fill:'rgba(8,16,30,.95)',stroke:col,lw:3,a});if(l2){pdFit(l1,px+w/2,py+h*.36,w-20,ls,col,{w:900,a});pdFit(l2,px+w/2,py+h*.72,w-20,15,INK,{w:700,a})}else pdFit(l1,px+w/2,py+h/2,w-20,ls,col,{w:900,a})}
function pdBar(px,py,w,lv,col,a=1){rr(px,py,w,30,8,{fill:'#253044',a});if(lv>0)rr(px,py,Math.max(14,w*Math.min(1,lv)),30,8,{fill:col,a});rr(px,py,w,30,8,{stroke:DIM,lw:2,a})}

scene(6,'',TAGD,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);
  const B=[['商品の約束',GOLD],['網のルール',TEAL],['明細',GREEN]];
  B.forEach((b,i)=>{const k=out(seg(u,.7+i*.35,1.4+i*.35)),px=330+i*230;rr(px,430,170,70,12,{fill:'rgba(8,16,30,.95)',stroke:b[1],lw:3,a:k});txt(b[0],px+85,465,21,b[1],{w:900,a:k});if(i<2)arrow(px+174,465,px+226,465,DIM,{a:k,lw:3})});
  title('ポリシーとQoSの設計','だれに、どの品質を、どう数えるか',a,{y:200,size:78,k:'DESIGNING POLICY AND QOS'})},'deep');
cap(1,5.6,'商品の約束を、網のルールに落とす。その設計の判断を、順に見ていこう。');ev(.6,'ding');

scene(12,'設計の順序は、約束から明細へ',TAGD,(u,d,t)=>{bgPlant(t);
  const S=[['商品の約束','何を保証するか'],['識別の方法',''],['実行点',''],['数える場所',''],['超過時の動作',''],['説明できる明細','']];
  const C=[GOLD,TEAL,TEAL,TEAL,TEAL,GREEN];
  S.forEach((s,i)=>{const a=out(seg(u,.4+i*.5,1+i*.5)),px=50+i*202;pdBox(px,190,170,110,C[i],s[0],s[1],a,i===5?20:21);if(i<5)arrow(px+174,245,px+198,245,DIM,{a,lw:3,h:9})});
  const b=seg(u,4.2,5.6);if(b>0){const p=[[1135,306],[1135,360],[135,360],[135,306]];path(p,b,GOLD,4,{glow:GOLD});if(b>.98)arrow(135,340,135,310,GOLD,{lw:4})}
  txt('最後の「説明できる明細」から、逆に読む',640,396,22,GOLD,{w:900,a:seg(u,5.4,6)});
  txt('利用者に説明できない動作は、設計に入れてはいけない',640,446,24,GREEN,{w:900,a:seg(u,6.6,7.2)});
  pill('順序を入れ替えると、実装が先に決まり、約束があとから決まる',640,540,RED,{a:seg(u,8.8,9.4),size:21})},'warm');
cap(.5,6,'順序は、商品の約束、識別の方法、実行点、数える場所、超過時の動作、説明できる明細。');cap(6.3,11.5,'明細から逆に読む。説明できない動作は、設計に入れない。順序を入れ替えると、約束があとになる。');for(let i=0;i<6;i++)ev(.4+i*.5,'tick');ev(8.8,'no');

scene(13,'ルールは「どの通信を、どの品質で、どう課金するか」の組',TAGD,(u,d,t)=>{bgPlant(t);
  const a0=out(seg(u,.4,1)),a1=out(seg(u,1.6,2.2)),a2=out(seg(u,3.2,3.8));
  pdBox(60,110,320,130,TEAL,'契約の情報を持つ役','',a0,22);pdBox(480,110,320,130,BLUE,'決める役','4G：PCRF ／ 5G：PCF',a1,24);pdBox(900,110,320,130,GOLD,'実行する役','出口の装置  4G：PGW ／ 5G：SMF・UPF',a2,24);
  arrow(384,175,476,175,TEAL,{a:a1,lw:3});txt('読む',430,152,15,TEAL,{w:900,a:a1});arrow(804,175,896,175,GOLD,{a:a2,lw:3});txt('ルールを渡す',850,152,15,GOLD,{w:900,a:a2});
  const b=seg(u,4.6,5.2);txt('決める役は、契約の情報を読んで、ルールを組み立てる',640,284,20,INK,{w:700,a:b});
  const R=[['どの通信を','フィルタ',TEAL],['どの品質で','',BLUE],['どう課金するか','課金の区分',GOLD]];
  txt('ルール ＝',150,372,26,GOLD,{w:900,a:seg(u,5.8,6.4)});R.forEach((r,i)=>{const a=out(seg(u,6+i*.6,6.6+i*.6));pdBox(260+i*320,330,290,86,r[2],r[0],r[1],a,22);if(i<2)txt('＋',260+i*320+305,373,24,DIM,{w:900,a})});
  const c=out(seg(u,9.2,9.8));card(60,470,1160,120,GOLD,c,0);txt('品質を付ける単位',250,505,18,GOLD,{w:900,a:c});txt('4G：ベアラ　→　5G：QoS フロー',250,545,20,INK,{w:900,a:c});txt('合計上限（AMBR）',840,505,18,GOLD,{w:900,a:c});txt('4G：APN 単位・端末単位　→　5G：セッション単位',840,545,20,INK,{w:900,a:c});
  txt('PCC：TS 23.203（4G）・TS 23.503（5G）',1244,700,14,DIM,{al:'right',w:700,a:seg(u,10.4,11)})},'cool');
cap(.5,6,'決める役は契約の情報を読んで、ルールを組み立て、実行する役へ渡す。');cap(6.3,12.5,'ルールは、どの通信を、どの品質で、どう課金するかの組。品質を付ける単位は、4Gのベアラから5GのQoSフローに変わる。');ev(1.6,'tick');ev(3.2,'whoosh');for(let i=0;i<3;i++)ev(6+i*.6,'tick');ev(9.2,'ding');

scene(14,'速度制御は、複数の点で実装できる',TAGD,(u,d,t)=>{bgPlant(t);
  const M=[['契約上の上限','合計上限（AMBR）として設定する','',TEAL],['超過後の低速化','使用量を監視し、しきい値を越えたら','通知を受け、ルールを差し替える',GOLD],['時間帯や場所による切替','時間帯や、場所で切りかえる','',BLUE]];
  pill('商品の約束：速度を抑える',640,90,INK,{a:seg(u,.2,.8),size:21});
  M.forEach((m,i)=>{const a=out(seg(u,.8+i*.8,1.4+i*.8)),px=40+i*410;card(px,130,380,150,m[3],a,0);pdFit(m[0],px+190,170,350,23,m[3],{w:900,a});pdFit(m[1],px+190,216,350,16,INK,{w:700,a});if(m[2])pdFit(m[2],px+190,242,350,16,INK,{w:700,a});arrow(640,112,px+190,128,DIM,{a,lw:2,h:8})});
  const bx=190,bw=900,by=380,a2=seg(u,5,5.6);pdBar(bx,by,bw,seg(u,5.4,7.4)*.45,GOLD,a2);
  line(bx+bw*.75,by-16,bx+bw*.75,by+46,TEAL,3,{a:a2});txt('契約上の上限',bx+bw*.75,by-30,16,TEAL,{w:900,a:a2});
  line(bx+bw*.45,by-16,bx+bw*.45,by+46,GOLD,3,{a:a2});txt('超過後の低速化',bx+bw*.45,by+66,16,GOLD,{w:900,a:a2});
  txt('速度',130,by+15,18,INK,{w:900,a:a2});
  txt('1 つの約束を、複数の点で重ねると',640,502,21,RED,{w:900,a:seg(u,7.6,8.2)});txt('どちらが効いているのかが、見えなくなる',640,538,21,RED,{w:900,a:seg(u,8.2,8.8)});
  if(u>8.4)txt('？',bx+bw*.45+80,by+15,34,RED,{w:900,a:seg(u,8.4,9)});
  M.forEach((m,i)=>{const c=seg(u,10.4+i*.4,11+i*.4);if(c>0)check(40+i*410+350,160,28,GREEN,c)});
  pill('役割を分けて決める。約束がどの手段にあたるかで、実装する点が変わる',640,630,GREEN,{a:seg(u,11.4,12),size:19})},'cool');
cap(.5,6.5,'速度を抑える手段は、1つではない。契約上の上限、超過後の低速化、時間帯や場所による切替。');cap(6.8,13.5,'1つの約束を複数の点で重ねると、どちらが効いているのか見えなくなる。役割を分けて決める。');for(let i=0;i<3;i++)ev(.8+i*.8,'tick');ev(8,'no');ev(11.4,'ok');

scene(11,'ARP：混雑のときに、席を取り合う',TAGD,(u,d,t)=>{bgPlant(t);
  const SX=[250,450,650,850];
  SX.forEach((px,i)=>{const a=seg(u,.3+i*.15,.8+i*.15);rr(px,260,150,100,14,{fill:'rgba(8,16,30,.95)',stroke:u>3.4&&i===3?RED:DIM,lw:2.5,a});txt('席',px+75,345,15,DIM,{w:700,a})});
  const seat=(i)=>[SX[i]+75,300];
  const U=(px,py,c,l,a=1)=>{circ(px,py,30,c,{glow:c,a});txt(l,px,py,17,'#0a1526',{w:900,a})};
  [0,1,2].forEach(i=>{const k=seg(u,1+i*.4,1.6+i*.4);const p=seat(i);U(p[0],p[1]-100*(1-out(k)),TEAL,'一般',k)});
  const k4=seg(u,3.6,4.2),out4=seg(u,7,8);if(k4>0&&out4<1){const p=seat(3);U(p[0],p[1]-100*(1-out(k4))-out4*160,TEAL,'一般',k4*(1-out4))}
  if(out4>0&&out4<1)arrow(925,250,925,200,RED,{a:out4,lw:3});
  const ea=seg(u,5,6),sx=seg(u,6,7.2);if(ea>0){const px=1150+(seat(3)[0]-1150)*out(sx),py=300+Math.sin(0)*0;U(px,py,GOLD,'優先',ea);if(sx>0)ring(px,py,38,GOLD,.8,2)}
  txt('平時：席に余裕がある。ARP の差は見えない',640,200,21,DIM,{w:900,a:seg(u,1.4,2)*(1-seg(u,3.4,4))});
  if(u>3.4)banner('混雑',RED,seg(u,3.4,4)*(1-seg(u,9.2,9.8)),150,26);
  txt('緊急や優先のサービス',1150,368,16,GOLD,{w:900,a:ea*(1-seg(u,7.2,7.8))});
  txt('だれの席を先に確保し、だれの席を譲らせるか',640,450,22,GOLD,{w:900,a:seg(u,7.6,8.2)});
  txt('混雑のときに、初めて効く',640,490,22,INK,{w:900,a:seg(u,8.4,9)});
  pill('試験でも、混雑を作って確かめる',640,570,GREEN,{a:seg(u,9.4,10),size:21})},'tense');
cap(.5,4,'ふだんは、席に余裕がある。ARP の違いは、平時には効果が見えない。');cap(4.3,10.5,'混雑すると、だれの席を先に確保し、だれの席を譲らせるかが決まる。だから混雑を作って確かめる。');ev(3.4,'alarm');ev(6,'up');ev(7.2,'dn');ev(9.4,'ok');

scene(14,'使用量を、二重に数える',TAGD,(u,d,t)=>{bgPlant(t);
  const bx=330,bw=600;
  const ph=u<7.4?0:1,uu=ph?u-7.4:u-.6,pol=ph?1:1.0,bil=ph?1.0:.72;
  const rP=ph?.55:1,rB=ph?1:.55,lvP=Math.min(1,seg(uu,0,5.2)*rP),lvB=Math.min(1,seg(uu,0,5.2)*rB);
  const a=seg(u,.2,.8);
  txt('ポリシー側の使用量',60,170,20,BLUE,{al:'left',w:900,a});pdBar(bx,155,bw,lvP*.95,BLUE,a);
  txt('課金側の使用量',60,290,20,GOLD,{al:'left',w:900,a});pdBar(bx,275,bw,lvB*.95,GOLD,a);
  const tx=bx+bw*.62;line(tx,130,tx,200,RED,3,{a});txt('低速化のしきい値',tx,116,16,RED,{w:900,a});
  const slow=lvP*.95>.62;circ(1060,170,18,slow?RED:'#253044',{glow:slow?RED:null,stroke:0,a});txt(slow?'低速':'通常',1060,212,17,slow?RED:DIM,{w:900,a});
    for(let k=0;k<6;k++){const q=((u*.5)+k/6)%1;circ(120+q*180,400-0,5,GREEN,{a:.7*a})}
  txt('同じ通信',210,430,16,GREEN,{w:700,a});arrow(300,400,330,330,DIM,{a:a*.6,lw:2,h:8});arrow(300,400,330,200,DIM,{a:a*.6,lw:2,h:8});
  if(ph===0&&u>4.8)pill('低速になったのに、請求が増えない',700,420,RED,{a:seg(u,4.8,5.4)*(1-seg(u,7,7.4)),size:21});
  if(ph===1&&u>11)pill('まだ低速でないのに、請求が増えた',700,420,RED,{a:seg(u,11,11.6),size:21});
  const g=seg(u,12.2,12.8);if(g>0){card(160,500,960,100,GREEN,g,0);txt('どちらの数を正とするかを、先に決める',640,535,24,GREEN,{w:900,a:g});txt('もう一方は、参考値とする',640,572,20,INK,{w:700,a:g})}
  pdNote(1)},'tense');
cap(.5,7.2,'低速化の判断をポリシー側の使用量で行い、請求を課金側で行うと、ずれが起きる。低速なのに請求が増えない。');cap(7.5,12,'逆に、まだ低速でないのに請求が増える。数え方の違いで値がずれるからだ。');cap(12.2,13.8,'どちらが正かを、先に決める。');ev(4.8,'no');ev(11,'no');ev(12.4,'ok');

scene(12,'3 つの部門の前提が、交わる場所',TAGD,(u,d,t)=>{bgPlant(t);
  const Cc=[[330,230,'商品の約束','営業の部門',GOLD,[330,150]],[250,360,'ポリシー','網の部門',BLUE,[200,395]],[410,360,'課金','請求の部門',TEAL,[462,395]]];
  Cc.forEach((c,i)=>{const a=out(seg(u,.4+i*.6,1+i*.6));circ(c[0],c[1],120,c[4],{stroke:1,lw:3.5,a,glow:c[4]});txt(c[2],c[5][0],c[5][1],22,c[4],{w:900,a});txt(c[3],c[5][0],c[5][1]+28,15,INK,{w:700,a})});
  const a=seg(u,2.4,3);pill('使用量の数え方',330,322,GOLD,{a,size:17});
  const b=out(seg(u,4,4.6));pill('利用者からの問い合わせ',930,150,INK,{a:b,size:20});
  const D=[['網',BLUE,810],['請求',TEAL,930],['営業',GOLD,1050]];
  D.forEach((c,i)=>{const e=out(seg(u,5+i*.5,5.6+i*.5));arrow(930,180,c[2],250,DIM,{a:e,lw:2.5,h:8});rr(c[2]-50,255,100,70,12,{fill:'rgba(8,16,30,.95)',stroke:c[1],lw:3,a:e});txt(c[0],c[2],282,20,c[1],{w:900,a:e});txt('？',c[2],308,22,RED,{w:900,a:e})});
  txt('使用量の数え方を、曖昧にすると',930,380,20,INK,{w:700,a:seg(u,7,7.6)});txt('どの部門も、答えられなくなる',930,426,24,RED,{w:900,a:seg(u,7.8,8.4)});
  pill('ポリシーは網、課金は請求、約束は営業が持つ。数え方は、3 部門の前提が交わる所',640,610,GOLD,{a:seg(u,9.6,10.2),size:19})},'warm');
cap(.5,5,'ポリシーは網の部門、課金は請求の部門、商品の約束は営業の部門が持つ。');cap(5.3,11.5,'使用量の数え方は、3部門の前提が交わる場所。ここが曖昧だと、問い合わせに、どの部門も答えられない。');ev(.4,'tick');ev(1,'tick');ev(1.6,'tick');ev(5,'no');

scene(12,'自社の網だけでは、制御できない条件',TAGD,(u,d,t)=>{bgPlant(t);
  const K=[['ローミング先','品質の設定が、引き継がれない','ことがある'],['暗号化','特定の通信を無料にする扱いの','見分けが、難しくなる'],['専用ベアラ','対応しない端末が、','ある']];
  K.forEach((k,i)=>{const a=out(seg(u,.4+i*.6,1+i*.6)),px=40+i*410;card(px,96,380,140,GOLD,a,0);txt(k[0],px+190,132,24,GOLD,{w:900,a});pdFit(k[1],px+190,176,350,17,INK,{w:700,a});pdFit(k[2],px+190,204,350,17,INK,{w:700,a})});
  txt('ローミングや暗号化は、自社の網だけでは制御できない',640,276,19,RED,{w:900,a:seg(u,2.6,3.2)});
  const A=out(seg(u,3.6,4.2)),B=out(seg(u,7,7.6));
  card(40,310,580,250,GREEN,A,0);txt('約束の側で、先に分ける',330,344,24,GREEN,{w:900,a:A});
  rr(80,390,230,100,12,{fill:'rgba(143,211,166,.1)',stroke:GREEN,lw:3,a:A});txt('できること',195,440,22,GREEN,{w:900,a:A});rr(330,390,250,100,12,{fill:'rgba(8,16,30,.95)',stroke:DIM,lw:3,a:A});txt('できないこと',455,440,22,DIM,{w:900,a:A});
  txt('すっきり、説明できる',330,528,19,INK,{w:900,a:seg(u,5.4,6)});
  card(660,310,580,250,RED,B,0);txt('実装で、無理に合わせる',950,344,24,RED,{w:900,a:B});
  for(let i=0;i<5;i++){const e=out(seg(u,7.8+i*.45,8.3+i*.45));rr(700+(i%3)*170,385+Math.floor(i/3)*60,150,48,8,{fill:'rgba(8,16,30,.95)',stroke:RED,lw:2.5,a:e});txt('例外の処理',775+(i%3)*170,409+Math.floor(i/3)*60,17,RED,{w:900,a:e})}
  txt('説明できない動作が、残る',950,528,19,RED,{w:900,a:seg(u,10.4,11)})},'cool');
cap(.5,6,'ローミングや暗号化のように、自社の網だけでは制御できない条件がある。');cap(6.3,11.5,'約束の側で、できることとできないことを先に分ける。無理に合わせると、説明できない動作が残る。');for(let i=0;i<3;i++)ev(.4+i*.6,'tick');ev(3.6,'ok');ev(10.4,'no');

scene(14,'',TAGD,(u,d,t)=>{endcard(u,t,'約束から、逆に読んで設計する。','ポリシーとQoSの設計：説明できる明細から、実装を決める')},'bright');
cap(.8,6.5,'説明できない動作は、設計に入れない。それが、この章の設計の判断だ。');ev(2,'big');
